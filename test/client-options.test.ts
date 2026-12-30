import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { inspect } from "node:util";

import { type ClientOptions, CostnativeConnectionError, CostnativeError, DEFAULT_BASE_URL, VERSION, paginate } from "../src/index.ts";
import { BASE_URL, FakeApi, json, listen, page, things } from "./fake-api.ts";

interface Reply {
  status?: number;
  headers?: Record<string, string>;
  problem?: unknown;
  text?: string;
  json?: unknown;
  html?: string;
  empty?: boolean;
  cut?: boolean;
  lost?: boolean;
  timeout?: boolean;
}

interface Failure {
  status?: number;
  code?: string;
  detail?: string;
  fieldErrors?: unknown[];
  traceId?: string | null;
  requestId?: string | null;
  isRetryable?: boolean;
  retryAfterSeconds?: number | null;
  is?: string[];
  missingCapability?: string | null;
  hasCode?: string;
  message?: string;
  connection?: { timeout: boolean };
}

// The Go client's table (testdata/client-options.json in costnative-go), copied here unchanged: the three
// clients take the same options, resend the same calls and fail with the same errors.
const table = JSON.parse(readFileSync(new URL("./client-options.json", import.meta.url), "utf8")) as {
  options: { name: string; typescript: string | null; default?: unknown; defaultSeconds?: number }[];
  construct: { name: string; token?: string; baseUrl?: string; timeoutSeconds?: number; refused?: boolean; url?: string; authorization?: string }[];
  userAgent: { name: string; userAgent: string | null; prefix: string }[];
  agents: { name: string; userAgent?: string; agent: string | null }[];
  calls: {
    name: string;
    send: keyof ReturnType<typeof things>;
    maxRetries?: number;
    maxRateLimitWaitSeconds?: number;
    timeoutSeconds?: number;
    callTimeoutSeconds?: number;
    limitSeconds?: number;
    replies: Reply[];
    attempts: number;
    waits: (number | null)[];
    failure?: Failure;
    refused?: boolean;
  }[];
  redirects: { name: string; send: "read" | "create"; status: number; to: "path" | "port" | "host"; detail: string }[];
  lists: { name: string; links: string[]; requests: number; detail: string }[];
};

const TESTS = {
  notFound: "isNotFound",
  conflict: "isConflict",
  preconditionFailed: "isPreconditionFailed",
  rateLimited: "isRateLimited",
  missingCapability: "isMissingCapability",
  planUpgradeRequired: "isPlanUpgradeRequired",
  idempotencyKeyReused: "isIdempotencyKeyReused",
  unauthorized: "isUnauthorized",
  forbidden: "isForbidden",
  agentWritesDisabled: "isAgentWritesDisabled",
} as const;

const milliseconds = (seconds: number | undefined) => (seconds === undefined ? undefined : seconds * 1_000);

function scripted(reply: Reply) {
  if (reply.lost) {
    return new TypeError("fetch failed");
  }
  if (reply.timeout) {
    return (_request: Request, init?: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        // Holds the process open as a real fetch's socket does; the client's own timeout does not.
        const socket = setInterval(() => undefined, 60_000);
        init?.signal?.addEventListener("abort", () => {
          clearInterval(socket);
          reject(init.signal?.reason);
        });
      });
  }
  const { status = 200, headers = {}, problem, text } = reply;
  if (status === 204) {
    return new Response(null, { status, headers });
  }
  if (problem !== undefined) {
    return json(status, problem, { "Content-Type": "application/problem+json", ...headers });
  }
  if (reply.cut) {
    const body = new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('{"id":'));
      },
      pull(controller) {
        controller.error(new TypeError("terminated"));
      },
    });
    return () => Promise.resolve(new Response(body, { status, headers }));
  }
  if (reply.json !== undefined) {
    return json(status, reply.json, headers);
  }
  if (reply.html !== undefined || reply.empty) {
    return new Response(reply.html ?? "", { status, headers: { "Content-Type": "text/html", ...headers } });
  }
  if (text !== undefined || status >= 400) {
    return new Response(text ?? "", { status, headers: { "Content-Type": "text/plain", ...headers } });
  }
  return json(status, { id: "thg_1" }, headers);
}

function check(error: unknown, want: Failure) {
  assert.ok(error instanceof CostnativeError, String(error));
  if (want.connection) {
    assert.ok(error instanceof CostnativeConnectionError, String(error));
    assert.equal(error.isTimeout, want.connection.timeout);
    return;
  }
  const got = {
    status: error.status,
    code: error.code,
    detail: error.detail,
    fieldErrors: error.fieldErrors,
    traceId: error.traceId ?? null,
    requestId: error.requestId ?? null,
    isRetryable: error.isRetryable,
    retryAfterSeconds: error.retryAfterMs === undefined ? null : error.retryAfterMs / 1_000,
    missingCapability: error.missingCapability ?? null,
    message: error.message,
  };
  const { is, hasCode, connection: _, ...fields } = want;
  assert.deepEqual({ ...got, ...fields }, got);
  if (is) {
    const passed = Object.entries(TESTS).filter(([, test]) => error[test]);
    assert.deepEqual(passed.map(([name]) => name).sort(), [...is].sort());
  }
  if (hasCode !== undefined) {
    assert.ok(error.hasCode(hasCode), hasCode);
    assert.equal(error.hasCode(`${hasCode} no more`), false);
  }
}

describe("the options and errors the three clients share", () => {
  it("name every option of this client", () => {
    const options: Required<{ [Name in keyof ClientOptions]: true }> = {
      apiToken: true,
      workspaceId: true,
      agent: true,
      baseUrl: true,
      timeoutMs: true,
      maxRetries: true,
      maxRateLimitWaitMs: true,
      userAgent: true,
      fetch: true,
    };
    const named = table.options.flatMap(({ typescript }) => typescript ?? []);
    assert.deepEqual(named.sort(), Object.keys(options).sort());
    assert.equal(table.options.find(({ typescript }) => typescript === "baseUrl")?.default, DEFAULT_BASE_URL);
  });

  for (const { name, refused, url, authorization, timeoutSeconds, token, ...options } of table.construct) {
    it(`make a client: ${name}`, async () => {
      const api = new FakeApi(json(200, {}));
      const given = { ...(token !== undefined && { apiToken: token }), timeoutMs: milliseconds(timeoutSeconds) };
      const make = () => api.client({ baseUrl: undefined, ...given, ...options });
      if (refused) {
        assert.throws(make, (error: unknown) => {
          assert.ok(error instanceof TypeError);
          const secret = token?.trim();
          assert.ok(!secret || !inspect(error).includes(secret), "the error quotes the token");
          return true;
        });
        return;
      }
      await things(make()).read();
      assert.equal(api.requests[0]?.url, url);
      if (authorization !== undefined) {
        assert.equal(api.requests[0]?.headers.get("Authorization"), authorization);
      }
    });
  }

  it("refuse a token that is missing, as an unset environment variable is", () => {
    assert.throws(() => new FakeApi().client({ apiToken: undefined }), { name: "TypeError", message: /an API token is needed/ });
  });

  it("refuse a timeout no timer can hold, whose attempt would end at once", () => {
    for (const timeoutMs of [2 ** 31, Number.POSITIVE_INFINITY, Number.NaN, 1.5]) {
      assert.throws(() => new FakeApi().client({ timeoutMs }), { name: "TypeError", message: /0 for no limit/ });
    }
  });

  for (const { name, userAgent, prefix } of table.userAgent) {
    it(`name the caller: ${name}`, async () => {
      const api = new FakeApi(json(200, {}));
      await things(api.client({ userAgent: userAgent ?? undefined })).read();
      assert.equal(api.requests[0]?.headers.get("User-Agent"), `${prefix}costnative-typescript/${VERSION}`);
    });
  }

  for (const { name, userAgent, agent } of table.agents) {
    it(`mark an agent: ${name}`, async () => {
      const api = new FakeApi(json(200, {}));
      await things(api.client({ userAgent, agent: agent ?? undefined })).read();
      assert.equal(api.requests[0]?.headers.get("Agent-Client"), agent);
    });
  }

  for (const { name, send, replies, attempts, waits, failure, refused, limitSeconds, ...options } of table.calls) {
    it(`send a call: ${name}`, async (t) => {
      const limits = t.mock.method(AbortSignal, "timeout");
      const api = new FakeApi(...replies.map(scripted));
      const client = api.client({
        timeoutMs: replies.some((reply) => reply.timeout) ? 20 : milliseconds(options.timeoutSeconds),
        maxRetries: options.maxRetries,
        maxRateLimitWaitMs: milliseconds(options.maxRateLimitWaitSeconds),
      });

      const error: unknown = await things(client, { timeoutMs: milliseconds(options.callTimeoutSeconds) })[send]().then(() => undefined, (reason: unknown) => reason);

      assert.equal(api.requests.length, attempts);
      assert.ok(new Set(api.requests.map(({ headers }) => headers.get("Idempotency-Key"))).size <= 1, "one call, several keys");
      if (limitSeconds !== undefined) {
        const want = limitSeconds === 0 ? [] : api.requests.map(() => limitSeconds * 1_000);
        assert.deepEqual(limits.mock.calls.map((call) => call.arguments[0]), want);
      }
      assert.equal(api.sleeps.length, waits.length);
      waits.forEach((want, index) => {
        if (want !== null) {
          assert.equal(api.sleeps[index], want * 1_000);
        }
      });
      if (refused) {
        assert.ok(error instanceof TypeError, String(error));
      } else if (failure) {
        check(error, failure);
      } else {
        assert.equal(error, undefined);
      }
    });
  }

  for (const { name, links, requests, detail } of table.lists) {
    it(`fail on ${name}`, async () => {
      const answers = Array.from({ length: 10 }, (_, index) => page(["fld_1"], `${BASE_URL}/v1/folders${links[index % links.length]}`));
      const api = new FakeApi(...answers);
      const read = async () => {
        for await (const _ of paginate(api.client({ workspaceId: "wsp_1" }), "/v1/folders")) {
          // Only how it ends matters.
        }
      };
      const error: unknown = await read().catch((reason: unknown) => reason);

      check(error, { status: 200, detail });
      assert.equal(api.requests.length, requests);
    });
  }

  for (const { name, send, status, to, detail } of table.redirects) {
    it(`follow no redirect: ${name}`, async () => {
      const asked = { api: 0, target: 0 };
      const target = await listen((_request, response) => {
        asked.target++;
        response.end("{}");
      });
      const origin = { path: "", port: target.url, host: target.url.replace("127.0.0.1", "localhost") }[to];
      const api = await listen((_request, response) => {
        asked.api++;
        response.writeHead(status, { Location: `${origin}/elsewhere` });
        response.end();
      });
      try {
        const client = new FakeApi().client({ baseUrl: api.url, fetch: globalThis.fetch });
        const error: unknown = await things(client)[send]().then(() => undefined, (reason: unknown) => reason);

        check(error, { status, detail: detail.replace("{target}", origin) });
        assert.deepEqual(asked, { api: 1, target: 0 });
      } finally {
        api.server.close();
        target.server.close();
      }
    });
  }
});
