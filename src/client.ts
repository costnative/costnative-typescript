import createOpenApiClient, {
  type HeadersOptions,
  type ParamsOption,
  type RequestBodyOption,
  defaultBodySerializer,
} from "openapi-fetch";

import { OPERATIONS, type OperationRules } from "./contract.ts";
import { CostnativeError, connectionError, errorFromResponse } from "./errors.ts";
import { type Fetch, MAX_RETRY_WAIT_MS, type RetryOptions, retryingFetch } from "./retry.ts";
import type { paths } from "./schema.ts";
import { VERSION } from "./version.ts";

export const DEFAULT_BASE_URL = "https://api.costnative.com";

type Verb = "get" | "put" | "post" | "patch" | "delete";
type Success = 200 | 201 | 202 | 203 | 204 | 205 | 206;

/** Every path of the API that answers `Method`. */
export type PathWith<Method extends Verb> = {
  [Path in keyof paths]: paths[Path] extends Record<Method, { responses: unknown }> ? Path : never;
}[keyof paths];

type OperationAt<Path extends keyof paths, Method extends Verb> =
  paths[Path] extends Record<Method, infer Operation> ? Operation : never;

type BodyOf<Reply> = Reply extends { content: infer Content } ? Content[keyof Content] : undefined;

/** The body a success of an operation answers: a union where it answers several, undefined where it answers none. */
export type AnswerOf<Operation> = Operation extends { responses: infer Replies }
  ? { [Status in keyof Replies & Success]: BodyOf<Replies[Status]> }[keyof Replies & Success]
  : never;

/** What a call returns. One that fails throws a `CostnativeError` instead. */
export interface CallResult<Answer> {
  data: Answer;
  /** The response `data` was read from, for its status and headers, such as the `ETag`. */
  response: Response;
}

/** What a call takes: the operation's parameters and body, and options of the request. */
export type CallInit<Operation> = ParamsOption<Operation> &
  RequestBodyOption<Operation> & {
    /** Ends the call, its waits between retries included. */
    signal?: AbortSignal;
    /** Milliseconds each attempt of this call may take, in place of the client's `timeoutMs`. 0 sets no limit. */
    timeoutMs?: number;
    /** Headers to send beside the client's own. */
    headers?: HeadersOptions;
  };

/** The last argument of a call, which may be left out where the operation needs nothing. */
export type InitArgument<Init> = Record<never, never> extends Init ? [init?: Init] : [init: Init];

type Call<Method extends Verb> = <Path extends PathWith<Method>>(
  path: Path,
  ...init: InitArgument<CallInit<OperationAt<Path, Method>>>
) => Promise<CallResult<AnswerOf<OperationAt<Path, Method>>>>;

export interface ClientOptions {
  /**
   * The API token, sent as a bearer token without the white space around it. A missing or empty one, or one that
   * holds a character no token has, throws a `TypeError`.
   */
  apiToken: string | undefined;
  /** The workspace of a list, a create or a report whose call names none. */
  workspaceId?: string;
  /** https, or plain http to localhost, 127.0.0.1 or ::1 only; any other throws a `TypeError`. */
  baseUrl?: string;
  /**
   * Milliseconds each attempt of a call may take, 30 seconds unless set and 0 for no limit. A create that gets
   * no answer within them is sent once more under its Idempotency-Key, which answers what the first attempt
   * created; any other call throws. A negative number, or one past 2147483647, throws a `TypeError`.
   */
  timeoutMs?: number;
  /**
   * Retries of a server or connection error after the first attempt, 3 unless set. 0 turns every retry
   * off, the waits for a rate limit included.
   */
  maxRetries?: number;
  /**
   * The longest a call waits out rate limits in all, 60 seconds unless set. A wait that would pass it
   * throws the 429 at once, whose `retryAfterMs` says how long to wait. 0 waits out none.
   */
  maxRateLimitWaitMs?: number;
  /** Names your program in the User-Agent, such as `my-app/1.4.0`, before the client's own name. */
  userAgent?: string;
  /**
   * Names the AI agent the requests come from, by its name and version, such as `my-agent/1.0`. An organization's
   * setting for AI agents applies to what it writes.
   */
  agent?: string;
  /** Replaces the global fetch, as a stub does in a test. */
  fetch?: Fetch;
}

/** A call's arguments as the client reads them, whatever the operation. */
interface AnyInit {
  params?: { path?: Record<string, unknown>; query?: Record<string, unknown>; header?: Record<string, unknown> };
  body?: unknown;
  headers?: HeadersOptions;
  signal?: AbortSignal;
  timeoutMs?: number;
}

interface AnyOperation {
  parameters: NonNullable<AnyInit["params"]>;
  requestBody?: { content: { "application/json": unknown } };
}

const WORKSPACE = "workspaceId";
const IDEMPOTENCY_KEY = "Idempotency-Key";
const IF_MATCH = "if-match";

/**
 * The call with what the client adds to it: a create's Idempotency-Key and the client's workspace. A call
 * that would reach another route, as one without an ID does, that names no workspace where one is needed, or
 * whose If-Match is empty or stands outside params.header is refused before it is sent.
 */
function prepare(
  rules: OperationRules,
  method: string,
  path: string,
  init: AnyInit,
  workspace: string | undefined,
): AnyInit {
  const refuse = (reason: string) => new TypeError(`costnative: refusing ${method} ${path}: ${reason}`);
  const { path: ids = {}, query = {}, header = {} } = init.params ?? {};

  // The URL and the server remove a whole . or .. segment before routing, so a member id of .. would delete
  // the team; escaping cannot hold it, because an encoded dot is decoded before dot segments are removed.
  if (Object.values(ids).some((id) => id === "." || id === "..")) {
    throw refuse("an ID of . or .. would send the request to another route");
  }
  // The path without the ID is another route too: GET /v1/budgets/ lists, and its page would be typed as a budget.
  for (const [, name = ""] of path.matchAll(/\{(\w+)\}/g)) {
    if (ids[name] === undefined || ids[name] === null || ids[name] === "") {
      throw refuse(`it needs a ${name}`);
    }
  }
  // Left out silently, the write would apply whatever the version, which its caller asked it not to.
  if (Object.entries(header).some(([name, value]) => name.toLowerCase() === IF_MATCH && !value)) {
    throw refuse("its If-Match is empty: read the object by its ID for an ETag, or leave If-Match out");
  }

  // Sent as given, a key would be replaced by a fresh one, or make an action one that is sent again, and an
  // empty If-Match would go out.
  const { headers: plain = {} } = init;
  const names = plain instanceof Headers || Array.isArray(plain) ? [...plain].map(([name]) => name) : Object.keys(plain);
  for (const name of [IDEMPOTENCY_KEY, "If-Match"]) {
    if (names.some((given) => given?.toLowerCase() === name.toLowerCase())) {
      throw refuse(`pass ${name} in params.header, where the operation takes one`);
    }
  }

  // On an action it would make a call that is sent again, and in another spelling a fresh key would replace it.
  const keys = Object.keys(header).filter((name) => name.toLowerCase() === IDEMPOTENCY_KEY.toLowerCase());
  if (keys.some((name) => !rules.idempotent || name !== IDEMPOTENCY_KEY)) {
    throw refuse(rules.idempotent ? `spell its key ${IDEMPOTENCY_KEY}` : `it takes no ${IDEMPOTENCY_KEY}`);
  }
  if (rules.files && !(init.body instanceof FormData)) {
    const files = (init.body as Record<string, unknown> | undefined)?.[rules.files];
    if (!Array.isArray(files) || files.length === 0) {
      throw refuse("an upload needs at least one file");
    }
    if (files.some((file: Partial<File> | undefined) => !file?.name)) {
      throw refuse("each file of an upload needs its name, such as costs.csv");
    }
  }
  const prepared = { ...init, params: { ...init.params, query, header: { ...header } } };
  if (rules.idempotent && !header[IDEMPOTENCY_KEY]) {
    // A fresh key for every create, so a retry is answered with the first response instead of creating twice.
    prepared.params.header[IDEMPOTENCY_KEY] = crypto.randomUUID();
  }
  if (rules.workspace) {
    const named = rules.workspace === "query" ? query : ((init.body ?? {}) as Record<string, unknown>);
    const id = named[WORKSPACE] || workspace;
    if (!id && rules.needsWorkspace) {
      throw refuse("it is for one workspace: name its workspaceId, or give the client one");
    }
    const filled = id ? { ...named, [WORKSPACE]: id } : named;
    if (rules.workspace === "query") {
      prepared.params.query = filled;
    } else {
      prepared.body = filled;
    }
  }
  return prepared;
}

/** The body of a success. It reads the response, whose status and headers are left to the caller. */
async function answer(
  { answersNothing }: OperationRules,
  response: Response,
  signal: AbortSignal | undefined,
): Promise<unknown> {
  let body: string;
  try {
    body = await response.text();
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }
    throw connectionError(error, error instanceof Error && error.name === "TimeoutError");
  }
  // An operation that answers nothing answers 204, and no other does. Any other success is not the API's: a
  // proxy's page would pass for a deletion that never ran.
  if (answersNothing && response.status === 204) {
    return undefined;
  }
  try {
    if (answersNothing) {
      throw new Error("the API answers this operation with nothing");
    }
    // An empty body fails here too: typed as the object, it would break the caller far from the cause.
    return JSON.parse(body);
  } catch (cause) {
    const details = {
      detail: "the answer is not one this client can read",
      requestId: response.headers.get("X-Request-Id") ?? undefined,
    };
    throw new CostnativeError(response.status, details, undefined, { cause });
  }
}

/**
 * Waits `ms`, or rejects with the signal's reason as soon as the caller aborts, at once when it
 * already has: a rate limit can hold a call for a minute, which an abort must not sit out. Whichever
 * comes first removes the other's timer or listener.
 */
export function sleepUnlessAborted(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }
    const abort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve();
    }, ms);
    signal.addEventListener("abort", abort, { once: true });
  });
}

const holdsBlob = (value: unknown) => value instanceof Blob || (Array.isArray(value) && value.some((item) => item instanceof Blob));

/**
 * Sends a body holding a Blob, or an array of them, as multipart/form-data: one part per Blob under its
 * property's name, any other property as a text part. openapi-fetch sends every body but a FormData as
 * JSON, so without this the custom-cost upload, whose generated type holds Files, would reach the API as
 * JSON it cannot read. A File's part carries its name, which the upload endpoint reads; a nameless Blob
 * goes up as "blob". Any other body is serialized as openapi-fetch would.
 */
export function serializeBody(body: unknown): unknown {
  if (typeof body !== "object" || body === null || !Object.values(body).some(holdsBlob)) {
    return defaultBodySerializer(body);
  }
  const form = new FormData();
  for (const [name, value] of Object.entries(body)) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item instanceof Blob) {
        form.append(name, item);
      } else if (item !== undefined && item !== null) {
        form.append(name, String(item));
      }
    }
  }
  return form;
}

/**
 * The token without the white space around it, as a file or a secret written with `echo` ends in a line break.
 * The refusal never quotes it: `Headers` would, and the error reaches a log.
 */
function checkedToken(given: string | undefined): string {
  const token = given?.trim();
  if (!token) {
    throw new TypeError("costnative: an API token is needed; create one in Costnative and pass it as apiToken");
  }
  if (!/^[!-~]+$/.test(token)) {
    throw new TypeError("costnative: the API token holds a character no token has; copy it again");
  }
  return token;
}

/** The longest a timer holds. A longer one fires at once, and every attempt would end before it began. */
const LONGEST_TIMEOUT_MS = 2 ** 31 - 1;

function checkedTimeout(ms: number): number {
  if (!Number.isInteger(ms) || ms < 0 || ms > LONGEST_TIMEOUT_MS) {
    throw new TypeError(
      `costnative: a timeoutMs of ${ms} is none: give whole milliseconds up to ${LONGEST_TIMEOUT_MS}, or 0 for no limit`,
    );
  }
  return ms;
}

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Refuses a base URL that would send the token in clear: the Go client's rule, which the Terraform
 * provider and the MCP server apply to the same setting.
 */
function checkBaseUrl(baseUrl: string): void {
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch (cause) {
    throw new TypeError(`costnative: base URL ${JSON.stringify(baseUrl)} is not a URL; write it as https://<host>`, {
      cause,
    });
  }
  if (url.protocol === "https:" || (url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname))) {
    return;
  }
  throw new TypeError(
    `costnative: base URL ${JSON.stringify(baseUrl)} must use https, because the API token travels with every request; plain http is allowed only for localhost, 127.0.0.1 and ::1`,
  );
}

/** A loop, because `/\/+$/` takes quadratic time on a long run of slashes the text does not end with. */
function withoutTrailingSlashes(text: string): string {
  let end = text.length;
  while (text[end - 1] === "/") {
    end -= 1;
  }
  return text.slice(0, end);
}

/** What a test replaces: the sleep and the clock, and the operations it makes up beside the contract's. */
export type Seams = Pick<RetryOptions, "sleep" | "now"> & { operations?: typeof OPERATIONS };

/** The calls by path, beside which the generated `Costnative` names each one. */
export class PathClient {
  /** Calls a path by its method, for what the named calls leave out, such as the status and the headers of an answer. */
  readonly GET: Call<"get">;
  readonly PUT: Call<"put">;
  readonly POST: Call<"post">;
  readonly PATCH: Call<"patch">;
  readonly DELETE: Call<"delete">;

  constructor(options: ClientOptions);
  // The one signature above is all a program sees.
  constructor(options: ClientOptions, { operations = OPERATIONS, ...seams }: Seams = { sleep: sleepUnlessAborted, now: Date.now }) {
    const { workspaceId, baseUrl = DEFAULT_BASE_URL, userAgent, agent } = options;
    const token = checkedToken(options.apiToken);
    checkBaseUrl(baseUrl);
    // Called through a wrapper: a browser's fetch throws when called detached from the window.
    const inner: Fetch = options.fetch ?? ((input, init) => globalThis.fetch(input, init));
    const send = retryingFetch(inner, {
      maxRetries: options.maxRetries ?? 3,
      maxRateLimitWaitMs: options.maxRateLimitWaitMs ?? MAX_RETRY_WAIT_MS,
      ...seams,
    });
    const defaultTimeoutMs = checkedTimeout(options.timeoutMs ?? 30_000);
    const sender = createOpenApiClient<Record<string, Record<Verb, AnyOperation>>>({
      baseUrl: withoutTrailingSlashes(baseUrl),
      headers: {
        Authorization: `Bearer ${token}`,
        "User-Agent": [userAgent, `costnative-typescript/${VERSION}`].filter(Boolean).join(" "),
        Accept: "application/json",
        ...(agent && { "Agent-Client": agent }),
      },
      bodySerializer: serializeBody,
    });
    // Around the fetch rather than on what openapi-fetch returns, which has read an error's body by then.
    const settled = (timeoutMs: number) => async (request: Request) => {
      const response = await send(request, timeoutMs);
      if (!response.ok) {
        throw await errorFromResponse(response, seams.now());
      }
      return response;
    };
    const call =
      (method: Verb) =>
      async (path: string, { timeoutMs = defaultTimeoutMs, ...init }: AnyInit = {}): Promise<CallResult<unknown>> => {
        const rules = operations[`${method.toUpperCase()} ${path}`] ?? {};
        const { response } = await sender.request(method, path, {
          ...prepare(rules, method.toUpperCase(), path, init, workspaceId),
          fetch: settled(checkedTimeout(timeoutMs)),
          // fetch would follow a redirect with the token on it, and turn a create into a read of its target.
          redirect: "manual",
          parseAs: "stream",
        });
        return { data: await answer(rules, response, init.signal), response };
      };
    // The contract's types hold a caller to each operation, which no code generic over all of them can restate.
    this.GET = call("get") as unknown as Call<"get">;
    this.PUT = call("put") as unknown as Call<"put">;
    this.POST = call("post") as unknown as Call<"post">;
    this.PATCH = call("patch") as unknown as Call<"patch">;
    this.DELETE = call("delete") as unknown as Call<"delete">;
  }
}
