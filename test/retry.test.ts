import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import { describe, it } from "node:test";

import { sleepUnlessAborted } from "../src/client.ts";
import { Costnative, CostnativeConnectionError, CostnativeError } from "../src/index.ts";
import { FakeApi, json, noContent, problem, rateLimited, seamed, things, unavailable } from "./fake-api.ts";

const found = () => json(200, { id: "thg_1" });
const read = (api: FakeApi) => things(api.client()).read();
const act = (api: FakeApi) => things(api.client()).action();
const remove = (api: FakeApi) => things(api.client()).delete();
const caught = (call: Promise<unknown>) => call.then(() => undefined, (error: unknown) => error);
// A real fetch holds its socket open while it waits; the ref'd timer stands in for it, as the client's own
// timeout does not keep the process alive.
const hang = (_request: Request, init?: RequestInit) =>
  new Promise<Response>((_resolve, reject) => {
    const socket = setInterval(() => undefined, 60_000);
    init?.signal?.addEventListener("abort", () => {
      clearInterval(socket);
      reject(init.signal?.reason);
    });
  });

describe("retries", () => {
  it("resend a rate-limited trigger after the wait the API names", async () => {
    const api = new FakeApi(problem(429, "rate_limited", {}, { "Retry-After": "7" }), found());

    await act(api);

    assert.equal(api.requests.length, 2);
    assert.deepEqual(api.sleeps, [7_000]);
  });

  it("use RateLimit-Reset when Retry-After is missing", async () => {
    const api = new FakeApi(problem(429, "rate_limited", {}, { "RateLimit-Reset": "12" }), found());

    await read(api);

    assert.deepEqual(api.sleeps, [12_000]);
  });

  it("wait until a Retry-After HTTP date", async () => {
    const api = new FakeApi(
      problem(429, "rate_limited", {}, { "Retry-After": "Mon, 19 Oct 2026 12:00:30 GMT" }),
      found(),
    );

    await read(api);

    assert.deepEqual(api.sleeps, [30_000]);
  });

  it("throw at once rather than wait over a minute", async () => {
    const api = new FakeApi(problem(429, "rate_limited", {}, { "Retry-After": "3600" }));

    const error = await caught(read(api));

    assert.ok(error instanceof CostnativeError && error.isRateLimited);
    assert.equal(api.requests.length, 1);
    assert.deepEqual(api.sleeps, []);
  });

  it("wait the Retry-After a server error asks for", async () => {
    const api = new FakeApi(problem(503, "service_unavailable", {}, { "Retry-After": "5" }), found());

    await read(api);

    assert.equal(api.requests.length, 2);
    assert.deepEqual(api.sleeps, [5_000]);
  });

  it("throw at once when a server error asks for over a minute", async () => {
    const api = new FakeApi(problem(503, "service_unavailable", {}, { "Retry-After": "3600" }), found());

    const error = await caught(read(api));

    assert.ok(error instanceof CostnativeError);
    assert.equal(error.status, 503);
    assert.equal(api.requests.length, 1);
    assert.deepEqual(api.sleeps, []);
  });

  it("wait a server error's Retry-After of exactly a minute", async () => {
    const api = new FakeApi(problem(503, "service_unavailable", {}, { "Retry-After": "60" }), found());

    await read(api);

    assert.equal(api.requests.length, 2);
    assert.deepEqual(api.sleeps, [60_000]);
  });

  it("resend a read after a server error with growing backoff", async () => {
    const api = new FakeApi(unavailable(), unavailable(), unavailable(), found());

    await read(api);

    assert.equal(api.sleeps.length, 3);
    api.sleeps.forEach((delay, attempt) => {
      const base = 1_000 * 2 ** attempt;
      assert.ok(delay >= base && delay <= base * 1.25, `attempt ${attempt} waited ${delay}`);
    });
  });

  it("stop after three and throw the last status", async () => {
    const api = new FakeApi(unavailable(), unavailable(), unavailable(), problem(502, "bad_gateway"));

    const error = await caught(read(api));

    assert.ok(error instanceof CostnativeError);
    assert.equal(error.status, 502);
    assert.equal(api.requests.length, 4);
  });

  it("do not resend a trigger after a server error", async () => {
    const api = new FakeApi(unavailable());

    assert.ok((await caught(act(api))) instanceof CostnativeError);
    assert.equal(api.requests.length, 1);
  });

  it("resend a create under the same key and with the same body", async () => {
    const api = new FakeApi(unavailable(), json(201, { id: "fld_1" }));

    await api.client().POST("/v1/folders", { body: { workspaceId: "wsp_1", name: "Finance" } });

    const keys = api.requests.map((request) => request.headers.get("Idempotency-Key"));
    assert.equal(keys.length, 2);
    assert.match(keys[0] ?? "", /^[0-9a-f-]{36}$/);
    assert.equal(keys[1], keys[0]);
    assert.equal(await api.requests[1]?.text(), JSON.stringify({ workspaceId: "wsp_1", name: "Finance" }));
  });

  it("resend a read, and only a read, after a lost connection", async () => {
    const api = new FakeApi(new TypeError("fetch failed"), found());
    await read(api);
    assert.equal(api.requests.length, 2);

    const trigger = new FakeApi(new TypeError("fetch failed"));
    const error = await caught(act(trigger));
    assert.ok(error instanceof CostnativeConnectionError && !error.isTimeout, String(error));
    assert.equal(trigger.requests.length, 1);
  });

  it("do not resend an attempt that timed out", async () => {
    const api = new FakeApi(hang);

    const error = await caught(things(api.client({ timeoutMs: 20 })).read());

    assert.ok(error instanceof CostnativeConnectionError && error.isTimeout, String(error));
    assert.ok(error.cause instanceof DOMException && error.cause.name === "TimeoutError", String(error.cause));
    assert.equal(api.requests.length, 1);
  });

  it("report an answer that breaks off as a lost connection, and the caller's abort as the abort", async () => {
    const breaksOff = (reason: () => unknown) => async () =>
      new Response(new ReadableStream({ pull: (controller) => controller.error(reason()) }), { status: 200 });

    const lost = await caught(read(new FakeApi(breaksOff(() => new TypeError("terminated")))));
    assert.ok(lost instanceof CostnativeConnectionError && !lost.isTimeout, String(lost));

    const late = await caught(read(new FakeApi(breaksOff(() => new DOMException("late", "TimeoutError")))));
    assert.ok(late instanceof CostnativeConnectionError && late.isTimeout, String(late));

    const caller = new AbortController();
    const abort = () => {
      caller.abort(new Error("caller gave up"));
      return caller.signal.reason;
    };
    const aborted = await caught(things(new FakeApi(breaksOff(abort)).client(), { signal: caller.signal }).read());
    assert.equal(aborted, caller.signal.reason);
  });

  it("resend after a proxy's plain 404, which is not a missing object", async () => {
    const edge = () => new Response("404 page not found", { status: 404, headers: { "Content-Type": "text/plain" } });
    const api = new FakeApi(edge(), edge(), edge(), edge());

    const error = await caught(read(api));

    assert.equal(api.requests.length, 4);
    assert.ok(error instanceof CostnativeError && !error.isNotFound);
  });

  it("do not resend the API's own 404", async () => {
    const api = new FakeApi(problem(404, "not_found"));

    await caught(read(api));

    assert.equal(api.requests.length, 1);
  });

  it("do not resend the API's 404 whatever its code, and read only not_found as missing", async () => {
    const calls = {
      GET: (api: FakeApi) => things(api.client()).read(),
      PUT: (api: FakeApi) => things(api.client()).replace(),
      DELETE: (api: FakeApi) => things(api.client()).delete(),
    };
    for (const [method, call] of Object.entries(calls)) {
      // The API's 404 for something other than a missing object, such as a path it does not serve.
      const api = new FakeApi(problem(404, "operation_not_found"));

      const error = await caught(call(api));

      assert.deepEqual(api.requests.map((request) => request.method), [method]);
      assert.ok(error instanceof CostnativeError, `${method}: ${String(error)}`);
      assert.equal(error.code, "operation_not_found", method);
      assert.equal(error.isNotFound, false, method);
    }
  });

  it("report not found when a resent DELETE finds the object already gone", async () => {
    const failures = { "a 503": unavailable, "a lost connection": () => new TypeError("fetch failed") };
    for (const [first, failure] of Object.entries(failures)) {
      const api = new FakeApi(failure(), problem(404, "not_found"));

      const error = await caught(remove(api));

      assert.ok(error instanceof CostnativeError && error.isNotFound, `${first}: ${String(error)}`);
      assert.equal(api.requests.length, 2, first);
    }
  });

  it("do not resend a DELETE the API answered not found", async () => {
    const api = new FakeApi(problem(404, "not_found"), noContent());

    const error = await caught(remove(api));

    assert.ok(error instanceof CostnativeError && error.isNotFound, String(error));
    assert.equal(api.requests.length, 1);
  });

  it("resend an unconditional PUT and a DELETE after a server error or a lost connection", async () => {
    const calls = {
      PUT: (api: FakeApi) => things(api.client()).replace(),
      DELETE: (api: FakeApi) => things(api.client()).delete(),
    };
    for (const [method, call] of Object.entries(calls)) {
      for (const failure of [unavailable, () => new TypeError("fetch failed")]) {
        const api = new FakeApi(failure(), method === "DELETE" ? noContent() : found());

        const { response } = await call(api);

        assert.equal(response.status, method === "DELETE" ? 204 : 200, method);
        assert.equal(api.requests.length, 2, method);
      }
    }
  });

  it("wait nothing on a negative or past Retry-After and back off on one it cannot read", async () => {
    const cases: [string, number, number][] = [
      ["-5", 0, 0],
      ["Mon, 19 Oct 2026 11:59:00 GMT", 0, 0],
      ["soon", 1_000, 1_250],
      // A signed whole number is seconds. Anything else that is not an HTTP date backs off, though
      // Date.parse reads each of these as a date in 2000, 2001 or early 2026, all in the past.
      ["+5", 5_000, 5_000],
      ["1.5", 1_000, 1_250],
      ["0.5", 1_000, 1_250],
      ["2.", 1_000, 1_250],
      ["1,5", 1_000, 1_250],
      ["1 5", 1_000, 1_250],
      ["1/5", 1_000, 1_250],
      ["1.5.2026", 1_000, 1_250],
      ["Jan 1", 1_000, 1_250],
      // A clock time lets a value reach Date.parse, which still refuses a month it does not know.
      ["Mon, 19 Foo 2026 12:00:30 GMT", 1_000, 1_250],
    ];
    for (const [value, low, high] of cases) {
      const api = new FakeApi(problem(429, "rate_limited", {}, { "Retry-After": value }), found());

      await read(api);

      assert.equal(api.sleeps.length, 1, value);
      const [delay = Number.NaN] = api.sleeps;
      assert.ok(delay >= low && delay <= high, `${value} waited ${delay}`);
    }
  });

  it("send once with maxRetries 0", async () => {
    const api = new FakeApi(unavailable(), unavailable(), unavailable(), unavailable());

    const error = await caught(things(api.client({ maxRetries: 0 })).read());

    assert.ok(error instanceof CostnativeError);
    assert.equal(api.requests.length, 1);
    assert.deepEqual(api.sleeps, []);
  });

  it("cap the backoff at thirty seconds", async () => {
    const api = new FakeApi(...Array.from({ length: 7 }, unavailable), found());

    await things(api.client({ maxRetries: 7 })).read();

    assert.equal(api.sleeps.length, 7);
    api.sleeps.forEach((delay, attempt) => {
      const base = Math.min(1_000 * 2 ** attempt, 30_000);
      assert.ok(delay >= base && delay <= base * 1.25, `attempt ${attempt} waited ${delay}`);
    });
  });

  it("do not resend a call the caller aborted", async () => {
    const controller = new AbortController();
    const api = new FakeApi((request, init) => {
      const reply = hang(request, init);
      controller.abort();
      return reply;
    }, found());

    const error = await caught(things(api.client({ timeoutMs: 1_000 }), { signal: controller.signal }).read());

    assert.ok(error instanceof DOMException && error.name === "AbortError", String(error));
    assert.equal(api.requests.length, 1);
  });

  it("wait out nine short rate limits", async () => {
    const api = new FakeApi(...Array.from({ length: 9 }, () => rateLimited("1")), found());

    await read(api);

    assert.equal(api.requests.length, 10);
    assert.deepEqual(api.sleeps, Array.from({ length: 9 }, () => 1_000));
  });

  it("get every one of ten calls contending for the last slots through", async () => {
    // The Public API's limiter is a sliding log that answers a refusal with the time until its oldest
    // hit leaves the window, at least a second, and records only the hits it allows. One request per
    // 100 ms stands for the token's budget, with the Retry-After and every wait scaled 1:10, so ten
    // calls race for one slot as Terraform's ten workers do.
    const windowMs = 100;
    let hits: number[] = [];
    const slidingLog = async () => {
      const now = performance.now();
      hits = hits.filter((hit) => now - hit < windowMs);
      const [oldest] = hits;
      if (oldest !== undefined) {
        const seconds = Math.max(Math.ceil(((oldest + windowMs - now) * 10) / 1_000), 1);
        return rateLimited(String(seconds));
      }
      hits.push(now);
      return found();
    };
    const waits = new Map<AbortSignal | undefined, number>();
    const client = seamed(
      { apiToken: "cf_test_token", baseUrl: "https://api.costnative.test", fetch: slidingLog },
      {
        sleep: (ms, signal) => {
          waits.set(signal, (waits.get(signal) ?? 0) + ms);
          return new Promise((resolve) => setTimeout(resolve, ms / 10));
        },
        now: Date.now,
      },
    );

    const start = performance.now();
    const outcomes = await Promise.all(
      Array.from({ length: 10 }, () => caught(things(client).read())),
    );

    const failed = outcomes.filter((outcome) => outcome !== undefined);
    assert.equal(failed.length, 0, `${failed.length} of 10 calls failed: ${String(failed[0])}`);
    assert.ok(Math.max(...waits.values()) <= 15_000, `waits ${[...waits.values()].join(", ")}`);
    assert.ok(performance.now() - start < 5_000);
  });

  it("back off a server error after rate limits from the first step", async () => {
    const api = new FakeApi(...Array.from({ length: 9 }, () => rateLimited("0")), unavailable(), found());

    await read(api);

    assert.equal(api.sleeps.length, 10, String(api.sleeps));
    assert.deepEqual(api.sleeps.slice(0, 9), Array.from({ length: 9 }, () => 0));
    const [, , , , , , , , , backoff = Number.NaN] = api.sleeps;
    assert.ok(backoff >= 1_000 && backoff <= 1_250, `backed off ${backoff}`);
  });

  it("wait out rate limits for a minute in all", async () => {
    const cases: [string, Response[], number, number[]][] = [
      ["eight 7s waits, then the ninth answer", Array.from({ length: 9 }, () => rateLimited("7")), 9, Array(8).fill(7_000)],
      ["40s, then 30s is thrown without waiting", [rateLimited("40"), rateLimited("30")], 2, [40_000]],
      ["a zero wait counts a second", Array.from({ length: 61 }, () => rateLimited("0")), 61, Array(60).fill(0)],
    ];
    for (const [name, replies, requests, sleeps] of cases) {
      const api = new FakeApi(...replies);

      const error = await caught(read(api));

      assert.ok(error instanceof CostnativeError && error.isRateLimited, `${name}: ${String(error)}`);
      assert.equal(api.requests.length, requests, name);
      assert.deepEqual(api.sleeps, sleeps, name);
    }
  });

  it("wait out a rate limit of exactly a minute", async () => {
    const api = new FakeApi(rateLimited("60"), found());

    await read(api);

    assert.deepEqual(api.sleeps, [60_000]);
  });

  it("spend none of a server error's three retries on a rate limit", async () => {
    const api = new FakeApi(unavailable(), rateLimited("0"), unavailable(), unavailable(), unavailable(), found());

    const error = await caught(read(api));

    assert.ok(error instanceof CostnativeError && error.status === 503, String(error));
    assert.equal(api.requests.length, 5);
  });

  it("send a rate-limited call once with maxRetries 0", async () => {
    const api = new FakeApi(rateLimited("1"), found());

    const error = await caught(things(api.client({ maxRetries: 0 })).read());

    assert.ok(error instanceof CostnativeError && error.isRateLimited, String(error));
    assert.equal(api.requests.length, 1);
    assert.deepEqual(api.sleeps, []);
  });

  it("stop waiting out a rate limit the moment the caller aborts", async () => {
    // Through Costnative, so the real sleep is the one that must listen to the caller's signal.
    const controller = new AbortController();
    const requests: Request[] = [];
    const client = new Costnative({
      apiToken: "cf_test_token",
      baseUrl: "https://api.costnative.test",
      fetch: async (request) => {
        requests.push(request);
        if (requests.length === 1) {
          setTimeout(() => controller.abort(), 10);
          return rateLimited("60");
        }
        return found();
      },
    });

    const start = performance.now();
    const error = await caught(things(client, { signal: controller.signal }).read());

    assert.ok(error instanceof DOMException && error.name === "AbortError", String(error));
    assert.equal(requests.length, 1);
    assert.ok(performance.now() - start < 1_000, `aborted after ${performance.now() - start} ms`);
  });

  it("arm no wait for a call already aborted when it would wait", async () => {
    const controller = new AbortController();
    const requests: Request[] = [];
    const client = new Costnative({
      apiToken: "cf_test_token",
      baseUrl: "https://api.costnative.test",
      fetch: async (request) => {
        requests.push(request);
        controller.abort(new Error("caller gave up"));
        return rateLimited("60");
      },
    });
    const realSetTimeout = globalThis.setTimeout;
    let minuteTimers = 0;
    globalThis.setTimeout = ((handler: () => void, ms?: number) => {
      if (ms === 60_000) {
        minuteTimers++;
      }
      return realSetTimeout(handler, ms);
    }) as typeof setTimeout;

    let error: unknown;
    try {
      error = await caught(things(client, { signal: controller.signal }).read());
    } finally {
      globalThis.setTimeout = realSetTimeout;
    }

    assert.ok(error instanceof Error && error.message === "caller gave up", String(error));
    assert.equal(requests.length, 1);
    assert.equal(minuteTimers, 0);
  });

  it("leave no abort listener after a wait and no timer after an abort", async () => {
    const timers = () => process.getActiveResourcesInfo().filter((resource) => resource === "Timeout").length;
    const waited = new AbortController();
    await sleepUnlessAborted(1, waited.signal);
    assert.equal(getEventListeners(waited.signal, "abort").length, 0);

    const before = timers();
    const aborted = new AbortController();
    const wait = sleepUnlessAborted(60_000, aborted.signal);
    assert.equal(timers(), before + 1);
    aborted.abort(new Error("caller gave up"));
    await assert.rejects(wait, /caller gave up/);
    assert.equal(timers(), before);
  });
});
