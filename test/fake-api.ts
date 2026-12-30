// A scripted stand-in for the API: each request gets the next reply, and every request is kept.
import { type RequestListener, type Server, createServer } from "node:http";

import type { Seams } from "../src/client.ts";
import { OPERATIONS } from "../src/contract.ts";
import { Costnative } from "../src/index.ts";
import type { CallResult, ClientOptions } from "../src/index.ts";

export const BASE_URL = "https://api.costnative.test";
export const TOKEN = "cf_test_token";
export const NOW = Date.parse("2026-10-19T12:00:00Z");

/** A real server on this machine, for what a stubbed fetch cannot show. */
export async function listen(handler: RequestListener): Promise<{ server: Server; url: string }> {
  const server = createServer(handler);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (address === null || typeof address === "string") {
    throw new Error("the server listens on no port");
  }
  return { server, url: `http://127.0.0.1:${address.port}` };
}

type Reply = Response | Error | ((request: Request, init?: RequestInit) => Promise<Response>);

export function json(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...headers } });
}

export function problem(
  status: number,
  code: string,
  fields: Record<string, unknown> = {},
  headers: Record<string, string> = {},
): Response {
  const body = { type: "about:blank", title: "Problem", status, code, isRetryable: false, ...fields };
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/problem+json; charset=utf-8", "X-Request-Id": "req_1", ...headers },
  });
}

export const unavailable = () => problem(503, "service_unavailable");
export const rateLimited = (retryAfter: string) => problem(429, "rate_limited", {}, { "Retry-After": retryAfter });
export const noContent = () => new Response(null, { status: 204 });

/** One page of a list, of items that are only their ids. */
export function page(ids: string[], next: string | null, more: Record<string, unknown> = {}): Response {
  return json(200, { links: { self: BASE_URL, next }, data: ids.map((id) => ({ id })), ...more });
}

type UntypedCall = (path: string, init?: object) => Promise<CallResult<unknown>>;

/** The client's methods for any path, one the contract does not have included. */
export const untyped = (client: Costnative) =>
  client as unknown as Record<"GET" | "PUT" | "POST" | "PATCH" | "DELETE", UntypedCall>;

/** The rules of the calls `things` makes, and of the paths under it, as the contract's own table states them. */
const THINGS = {
  "POST /v1/things": { idempotent: true },
  "DELETE /v1/things/{thingId}": { answersNothing: true },
  "DELETE /v1/things/{thingId}/members/{memberId}": { answersNothing: true },
} as const;

/**
 * One call of each kind on a resource the contract does not have. Whether a call is sent again depends on
 * its method and headers alone, so the tests of it name no operation a new contract could rename.
 */
export function things(client: Costnative, init: { signal?: AbortSignal; timeoutMs?: number } = {}) {
  const { GET, PUT, POST, PATCH, DELETE } = untyped(client);
  const one = "/v1/things/{thingId}";
  const at = (header: Record<string, string> = {}) => ({ ...init, params: { path: { thingId: "thg_1" }, header } });
  const ifMatch = { "If-Match": '"1"' };
  const body = { name: "a" };
  return {
    read: () => GET(one, at()),
    readWithoutId: () => GET(one, { ...init, params: { path: { thingId: "" } } }),
    create: () => POST("/v1/things", { ...init, params: { header: { "Idempotency-Key": "key_1" } }, body }),
    action: () => POST(`${one}/run`, at()),
    replace: () => PUT(one, { ...at(), body }),
    update: () => PATCH(one, { ...at(), body }),
    updateIfMatch: () => PATCH(one, { ...at(ifMatch), body }),
    delete: () => DELETE(one, at()),
    deleteIfMatch: () => DELETE(one, at(ifMatch)),
    deleteWithEmptyIfMatch: () => DELETE(one, at({ "If-Match": "" })),
  };
}

/** The client with its seams replaced, by the second argument, which stands in no type a program sees. */
export const seamed = (options: ClientOptions, seams: Seams) =>
  new (Costnative as unknown as new (options: ClientOptions, seams: Seams) => Costnative)(options, seams);

export class FakeApi {
  readonly requests: Request[] = [];
  readonly sleeps: number[] = [];
  readonly #replies: Reply[];

  constructor(...replies: Reply[]) {
    this.#replies = replies;
  }

  readonly fetch = async (request: Request, init?: RequestInit): Promise<Response> => {
    this.requests.push(request);
    const reply = this.#replies.shift();
    if (reply === undefined) {
      throw new Error(`no reply scripted for ${request.method} ${request.url}`);
    }
    if (reply instanceof Error) {
      throw reply;
    }
    if (typeof reply === "function") {
      return reply(request, init);
    }
    // A fresh response rather than a clone: cancelling one side of a cloned body waits for the
    // other side, which a scripted reply never reads.
    const body = await reply.clone().arrayBuffer();
    return new Response(body.byteLength > 0 ? body : null, { status: reply.status, headers: reply.headers });
  };

  client(options: Partial<ClientOptions> = {}): Costnative {
    return seamed(
      { apiToken: TOKEN, baseUrl: BASE_URL, fetch: this.fetch, ...options },
      {
        sleep: async (ms) => {
          this.sleeps.push(ms);
        },
        now: () => NOW,
        operations: { ...OPERATIONS, ...THINGS },
      },
    );
  }
}
