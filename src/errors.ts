const PROBLEM_MEDIA_TYPE = "application/problem+json";

/** One entry of an error's `fieldErrors`. */
export interface FieldError {
  /**
   * The field, parameter or header of the request that was refused, such as `items[1].model`, or null
   * when it is no single one.
   */
  field: string | null;
  /** Why, for a person to read. */
  reason: string;
  /** A more exact code for this refusal, such as `gcp_access_pending`. */
  code?: string;
  /**
   * The values of this refusal by name, such as `capability` for the capability a token lacks or `max`
   * for the most a budget allows. The `code` says which there are.
   */
  params?: Readonly<Record<string, string>>;
}

export function isProblem(response: Response): boolean {
  const mediaType = (response.headers.get("Content-Type") ?? "").split(";")[0] ?? "";
  return mediaType.trim().toLowerCase() === PROBLEM_MEDIA_TYPE;
}

/**
 * A 404 without problem details: the proxy in front of the API answers it for a backend it has no
 * route to yet, as while a container is recreated. It says nothing about the object.
 */
export function isEdgeNotFound(response: Response): boolean {
  return response.status === 404 && !isProblem(response);
}

/**
 * How many milliseconds a response asks to wait: its Retry-After, in seconds or as an HTTP date, or
 * else the RateLimit-Reset seconds the API sends beside it.
 */
export function retryAfterMs(headers: Headers, now: number): number | undefined {
  const value = (headers.get("Retry-After") || headers.get("RateLimit-Reset"))?.trim();
  if (!value) {
    return undefined;
  }
  if (/^[+-]?\d+$/.test(value)) {
    return Math.max(Number(value) * 1_000, 0);
  }
  // Only a value with an HTTP date's clock time reaches Date.parse. V8 reads loose strings such as
  // "1.5", "1,5", "1/5" or "Jan 1" as past dates, which would resend at once, where the Go and
  // Python clients refuse them and back off. Every RFC 9110 date form carries hh:mm:ss.
  if (!/\b\d{2}:\d{2}:\d{2}\b/.test(value)) {
    return undefined;
  }
  const at = Date.parse(value);
  return Number.isNaN(at) ? undefined : Math.max(at - now, 0);
}

/** What an error says beside its status. */
export interface CostnativeErrorDetails {
  code?: string;
  detail?: string;
  fieldErrors?: FieldError[];
  traceId?: string;
  requestId?: string;
  isRetryable?: boolean;
  retryAfterMs?: number;
  title?: string;
}

/**
 * The detail, then each field error the detail does not already state. A refused command's detail
 * is only "One or more validation errors occurred", so the fields are what says what to change. A
 * single refusal's detail is its one entry's reason, so the field is put in front of it; a missing
 * capability's names its entry, which has no field, in another case.
 */
function said({ detail = "", fieldErrors = [], title = "" }: CostnativeErrorDetails): string {
  const parts = detail ? [detail] : [];
  const refused: string[] = [];
  for (const entry of fieldErrors) {
    if (entry.field && entry.reason && entry.reason.toLowerCase() === detail.toLowerCase()) {
      refused.push(entry.field);
    } else if (entry.reason && !detail.toLowerCase().includes(entry.reason.toLowerCase())) {
      parts.push(entry.field ? `${entry.field}: ${entry.reason}` : entry.reason);
    }
  }
  if (refused.length > 0) {
    parts[0] = `${refused.join(", ")}: ${detail}`;
  }
  return parts.join("; ") || title;
}

/** One line in the words of all three clients: the status, the code, what went wrong, and the id to quote to support. */
function describe(status: number, details: CostnativeErrorDetails): string {
  const { code, requestId, traceId, retryAfterMs: wait } = details;
  const text = said(details);
  const answered = `costnative: ${[status, code].filter(Boolean).join(" ")}${text && `: ${text}`}`;
  const quota = status === 429 && wait ? `; retry in ${Math.ceil(wait / 1_000)}s` : "";
  const quoted = requestId ? ` (request ${requestId})` : traceId ? ` (trace ${traceId})` : "";
  return answered + quota + quoted;
}

/**
 * A call that failed, thrown once its retries are spent: the API answered with an error, or did not
 * answer at all, which is a {@link CostnativeConnectionError}.
 */
export class CostnativeError extends Error {
  override readonly name: string = "CostnativeError";
  /** The HTTP status, 0 when no answer arrived. */
  readonly status: number;
  /**
   * The machine-readable kind of error, such as `not_found` or `validation_failed`. Empty when
   * something in front of the API answered instead of it, as a proxy's 502 does.
   */
  readonly code: string;
  /** What went wrong. */
  readonly detail: string;
  /** The parts of the request the API refused. */
  readonly fieldErrors: readonly FieldError[];
  /** Names this request to support, as `requestId` does. */
  readonly traceId: string | undefined;
  /** The X-Request-Id to quote to support. */
  readonly requestId: string | undefined;
  /** Whether the same request can succeed later. */
  readonly isRetryable: boolean;
  /** How many milliseconds the API asked to wait after a 429, undefined for any other error. */
  readonly retryAfterMs: number | undefined;

  constructor(status: number, details: CostnativeErrorDetails = {}, message?: string, options?: ErrorOptions) {
    super(message ?? describe(status, details), options);
    this.status = status;
    this.code = details.code ?? "";
    this.detail = details.detail ?? "";
    this.fieldErrors = details.fieldErrors ?? [];
    this.traceId = details.traceId;
    this.requestId = details.requestId;
    this.isRetryable = details.isRetryable ?? false;
    this.retryAfterMs = details.retryAfterMs;
  }

  /**
   * The object does not exist or is not visible to the token: a 404 with the code `not_found`. Another
   * 404 the API answers is its own answer but says nothing about the object, and neither does a proxy's.
   */
  get isNotFound(): boolean {
    return this.status === 404 && this.code === "not_found";
  }

  /** The API does not accept the token: it is wrong, expired or revoked. */
  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  /**
   * The API knows the token and refuses it the request. `isMissingCapability`, `isPlanUpgradeRequired` and
   * `isAgentWritesDisabled` say which refusal it is.
   */
  get isForbidden(): boolean {
    return this.status === 403;
  }

  /** The write came from an AI agent, and an Owner of the organization has to let AI agents write. */
  get isAgentWritesDisabled(): boolean {
    return this.status === 403 && this.code === "agent_writes_disabled";
  }

  /** The request conflicts with the state of the object. */
  get isConflict(): boolean {
    return this.status === 409;
  }

  /** The `If-Match` is no longer the object's version: read it again before you retry. */
  get isPreconditionFailed(): boolean {
    return this.status === 412;
  }

  /** The token is out of requests, and `retryAfterMs` says for how long. */
  get isRateLimited(): boolean {
    return this.status === 429;
  }

  /** The `Idempotency-Key` was already used with another request. */
  get isIdempotencyKeyReused(): boolean {
    return this.code === "idempotency_key_reused";
  }

  /** The organization's plan does not include it. */
  get isPlanUpgradeRequired(): boolean {
    return this.status === 403 && this.code === "plan_upgrade_required";
  }

  /** The token lacks a capability, which `missingCapability` names. */
  get isMissingCapability(): boolean {
    return this.missingCapability !== undefined;
  }

  /** The capability a 403 says the token lacks, undefined for any other error. */
  get missingCapability(): string | undefined {
    const first = this.fieldErrors[0];
    if (this.status !== 403 || first?.code !== "missing_capability") {
      return undefined;
    }
    // An API older than the params names the capability in the reason, and nothing else there.
    return first.params?.capability || first.reason;
  }

  /** Whether one of `fieldErrors` carries `code`. */
  hasCode(code: string): boolean {
    return this.fieldErrors.some((entry) => entry.code === code);
  }
}

/**
 * A call that got no answer: the connection was lost or refused, or an attempt ran out of time. `cause`
 * is the error of `fetch`. The API may still have run the call.
 */
export class CostnativeConnectionError extends CostnativeError {
  override readonly name: string = "CostnativeConnectionError";
  /** Whether the attempt ran out of its `timeoutMs`. */
  readonly isTimeout: boolean;

  constructor(detail: string, options: ErrorOptions & { isTimeout: boolean }) {
    super(0, { detail }, `costnative: the API did not answer: ${detail}`, options);
    this.isTimeout = options.isTimeout;
  }
}

/** The error `cause` is when nothing but the connection or the time an attempt may take ended the call. */
export function connectionError(cause: unknown, isTimeout: boolean): CostnativeConnectionError {
  // fetch says only "fetch failed" and names the reason, such as a refused connection, in its cause.
  const reason = cause instanceof Error && cause.cause instanceof Error ? cause.cause : cause;
  const said = reason instanceof Error ? reason.message || (cause instanceof Error && cause.message) : String(reason);
  return new CostnativeConnectionError(isTimeout ? "the attempt ran out of time" : said || "the connection was lost", {
    cause,
    isTimeout,
  });
}

/**
 * Where a redirect points, by its origin alone, since the rest of an address can hold a secret. Undefined for
 * an answer that is no redirect. A browser hides everything about one, its status included.
 */
function redirected(response: Response): string | undefined {
  if (response.type !== "opaqueredirect" && (response.status < 300 || response.status >= 400)) {
    return undefined;
  }
  const here = response.url || undefined;
  const location = response.headers.get("Location");
  const to = location !== null && URL.canParse(location, here) ? new URL(location, here).origin : undefined;
  return to === undefined || (here !== undefined && to === new URL(here).origin)
    ? "the server redirects, which this client does not follow"
    : `the server redirects to ${to}; set it as the base URL`;
}

/** The error an answer holds. It reads the response's body. */
export async function errorFromResponse(response: Response, now: number): Promise<CostnativeError> {
  // An answer that breaks off is still the API's: its status says more than a lost connection would.
  const body = await response.text().catch(() => "");
  const known = isProblem(response) ? record(body) : undefined;
  return new CostnativeError(response.status, {
    code: text(known?.code),
    // A body without problem details, a proxy's plain page, is all there is to say what went wrong.
    detail: redirected(response) ?? (known ? text(known.detail) : body.trim()),
    fieldErrors: Array.isArray(known?.errors) ? known.errors.filter(isRecord).map(fieldError) : [],
    traceId: text(known?.traceId),
    requestId: response.headers.get("X-Request-Id") ?? undefined,
    isRetryable: known?.isRetryable === true || isEdgeNotFound(response),
    retryAfterMs: response.status === 429 ? retryAfterMs(response.headers, now) : undefined,
    title: text(known?.title),
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function record(body: string): Record<string, unknown> | undefined {
  try {
    const value: unknown = JSON.parse(body);
    return isRecord(value) ? value : undefined;
  } catch {
    // Not JSON: the caller keeps the text itself.
    return undefined;
  }
}

function text(value: unknown): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

function texts(values: Record<string, unknown>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(values).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
  );
}

function fieldError(entry: Record<string, unknown>): FieldError {
  const code = text(entry.code);
  const params = isRecord(entry.params) ? texts(entry.params) : undefined;
  return {
    field: text(entry.field) ?? null,
    reason: text(entry.reason) ?? "",
    ...(code && { code }),
    ...(params && { params }),
  };
}
