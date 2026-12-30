import { connectionError, isEdgeNotFound, retryAfterMs } from "./errors.ts";

export type Fetch = (input: Request, init?: RequestInit) => Promise<Response>;

export interface RetryOptions {
  maxRetries: number;
  /**
   * The longest a call waits out rate limits in all, and the longest single wait a server error may ask
   * for. At 0 no wait the API asks for is waited out.
   */
  maxRateLimitWaitMs: number;
  /** Waits `ms`, and rejects with the signal's reason once the call is aborted. */
  sleep: (ms: number, signal: AbortSignal) => Promise<void>;
  now: () => number;
}

const BASE_DELAY_MS = 1_000;
const MAX_DELAY_MS = 30_000;
/**
 * `maxRateLimitWaitMs` unless set: one per-minute window, the longest a per-minute refusal takes to
 * clear. A single longer Retry-After means the token's hourly quota is spent, and the 429 is thrown at
 * once rather than held for most of an hour.
 */
export const MAX_RETRY_WAIT_MS = 60_000;
/**
 * Whether a request is safe to resend after a lost response or a 5xx. A POST triggers, so
 * resending one the server may have run could run it twice unless it carries an Idempotency-Key,
 * and a request with If-Match the server applied would be refused by its own now stale precondition.
 * A PATCH sets the fields it names to the same values again, so it is resent as a PUT is.
 * An unconditional DELETE is resent, and when the first attempt removed the object before its
 * answer was lost, the resend's not-found is reported as the API answered it: a success made up
 * here would also be reported for an id that never existed or that the token cannot see.
 */
function retryable(request: Request): boolean {
  if (request.headers.has("If-Match")) {
    return false;
  }
  if (["GET", "HEAD", "PUT", "PATCH", "DELETE"].includes(request.method)) {
    return true;
  }
  return request.method === "POST" && request.headers.has("Idempotency-Key");
}

/**
 * A 429 is retried for every method: the rate limiter refuses a request before any endpoint runs
 * it. A 404 without problem details is the proxy's, not the API's, and is retried as a 5xx is.
 */
function shouldRetry(request: Request, response: Response): boolean {
  const failed = response.status >= 500 || isEdgeNotFound(response);
  return response.status === 429 || (failed && retryable(request));
}

function backoffMs(step: number): number {
  const delay = Math.min(BASE_DELAY_MS * 2 ** step, MAX_DELAY_MS);
  return delay + Math.random() * (delay / 4);
}

/**
 * A fetch that resends what the API turned away for now, as the Go and Python clients do. A 429 is
 * resent while the waits it asks for stay within `maxRateLimitWaitMs` in all, whatever their count:
 * under contention the API's limiter frees one slot at a time and answers each refusal with about a
 * second, so a count would give up while the budget refills. Each wait counts at least a second,
 * which ends a 429 that asks for none, as an intermediary's Retry-After: 0 does.
 * Server and connection errors keep their count of `maxRetries`, and 0 turns every retry off, rate
 * limits included. Each attempt may take `timeoutMs`, 0 for no limit. One that got no answer ends the call with a `CostnativeConnectionError`, and
 * one the caller aborted with the reason of its signal.
 */
export function retryingFetch(inner: Fetch, options: RetryOptions): (input: Request, timeoutMs: number) => Promise<Response> {
  // Below 0, so that a wait of no length is past it too.
  const longestWait = options.maxRateLimitWaitMs > 0 ? options.maxRateLimitWaitMs : -1;
  return async (request, timeoutMs) => {
    let retries = 0;
    // The waits the API did not ask for: the backoff's exponent, so a server error after rate
    // limits backs off from its first step.
    let backoffs = 0;
    let rateLimitedMs = 0;
    let ranOut = false;
    for (;;) {
      const timeout = timeoutMs > 0 ? AbortSignal.timeout(timeoutMs) : undefined;
      let response: Response | undefined;
      try {
        response = await inner(request.clone(), { signal: timeout ? AbortSignal.any([request.signal, timeout]) : request.signal });
      } catch (error) {
        if (request.signal.aborted) {
          throw error;
        }
        const timedOut = timeout?.aborted ?? false;
        // After a timeout three more tries would make the caller wait four times the limit. A create is worth
        // one: the first may have made an object nobody then knows, and the same key answers with it.
        if (retries >= options.maxRetries || !retryable(request) || (timedOut && (ranOut || request.method !== "POST"))) {
          throw connectionError(error, timedOut);
        }
        ranOut ||= timedOut;
      }
      const limited = response?.status === 429 ? response : undefined;
      if (
        response !== undefined &&
        (!shouldRetry(request, response) || options.maxRetries <= 0 || (!limited && retries >= options.maxRetries))
      ) {
        return response;
      }
      const asked = response && retryAfterMs(response.headers, options.now());
      const delay = asked ?? backoffMs(backoffs++);
      if (limited) {
        const counted = Math.max(delay, 1_000);
        if (rateLimitedMs + counted > longestWait) {
          return limited;
        }
        rateLimitedMs += counted;
      } else {
        retries++;
        if (response !== undefined && asked !== undefined && asked > longestWait) {
          return response;
        }
      }
      await response?.body?.cancel();
      await options.sleep(delay, request.signal);
    }
  };
}
