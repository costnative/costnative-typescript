import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

import {
  CONTRACT_SHA256,
  CostnativeConnectionError,
  CostnativeError,
  VERSION,
  Costnative,
} from "../src/index.ts";
import { serializeBody } from "../src/client.ts";
import { OPERATIONS } from "../src/contract.ts";
import { FakeApi, TOKEN, json, noContent, problem, things, untyped } from "./fake-api.ts";

// The floor run (clients.sh test-floor) compiles the suite and src/ to .js beside
// each other, so a path the compiler cannot rewrite takes this file's own extension.
const PACKAGE_ENTRY = new URL(`../src/index.${import.meta.url.endsWith(".ts") ? "ts" : "js"}`, import.meta.url).href;

/** Runs this Node with `args`, killing it after `timeoutMs`; the output is stdout and stderr. */
function runNode(args: string[], timeoutMs: number): Promise<{ timedOut: boolean; output: string }> {
  return new Promise((resolve) => {
    execFile(process.execPath, args, { timeout: timeoutMs }, (error, stdout, stderr) => {
      resolve({ timedOut: error?.killed === true, output: stdout + stderr });
    });
  });
}

const UPLOAD = "/v1/connections/{connectionId}/custom-cost-uploads";
const folder = () => json(201, { id: "fld_1", name: "Finance" });
const newFolder = { workspaceId: "wsp_1", name: "Finance" };
const caught = (call: Promise<unknown>) => call.then(() => assert.fail("the call returned"), (error: unknown) => error);

/** A call of an operation, whichever it is, with an id for each its path names. */
async function call(client: Costnative, operation: string, init: { body?: object } = {}): Promise<unknown> {
  const [method = "", path = ""] = operation.split(" ");
  const ids = Object.fromEntries([...path.matchAll(/\{(\w+)\}/g)].map(([, name = ""]) => [name, "id_1"]));
  const files = OPERATIONS[operation]?.files;
  const body = files ? { body: { ...init.body, [files]: [new File(["a"], "a.csv")] } } : {};
  return untyped(client)[method as "GET"](path, { params: { path: ids }, ...init, ...body });
}

describe("requests", () => {
  it("carry the token and the package version", async () => {
    const api = new FakeApi(folder());
    await api.client().POST("/v1/folders", { body: newFolder });

    assert.equal(api.requests[0]?.headers.get("Authorization"), `Bearer ${TOKEN}`);
    assert.equal(api.requests[0]?.headers.get("User-Agent"), `costnative-typescript/${VERSION}`);
  });

  it("give each create of the contract its own idempotency key, and no other call one", async () => {
    const kinds = { created: 0, others: 0 };
    for (const [operation, { idempotent, answersNothing }] of Object.entries(OPERATIONS)) {
      const reply = answersNothing ? noContent : folder;
      const api = new FakeApi(reply(), reply());
      const client = api.client({ workspaceId: "wsp_1" });
      await call(client, operation);
      await call(client, operation);

      const keys = api.requests.map((request) => request.headers.get("Idempotency-Key"));
      if (idempotent) {
        assert.match(keys[0] ?? "", /^[0-9a-f-]{36}$/, operation);
        assert.notEqual(keys[0], keys[1], operation);
      } else {
        assert.deepEqual(keys, [null, null], operation);
      }
      kinds[idempotent ? "created" : "others"]++;
    }
    assert.ok(kinds.created > 0 && kinds.others > 0, JSON.stringify(kinds));
  });

  it("send a caller's idempotency key unchanged", async () => {
    const api = new FakeApi(folder());
    await api.client().POST("/v1/folders", {
      body: newFolder,
      params: { header: { "Idempotency-Key": "nightly-run" } },
    });

    assert.equal(api.requests[0]?.headers.get("Idempotency-Key"), "nightly-run");
  });

  it("send no field the caller left out, so the API applies its default", async () => {
    const api = new FakeApi(folder());
    await api.client().POST("/v1/folders", { body: newFolder });

    assert.equal(api.requests[0]?.headers.get("Content-Type"), "application/json");
    assert.equal(await api.requests[0]?.text(), JSON.stringify(newFolder));
  });

  it("drop every slash that ends the base URL, and no other", async () => {
    const api = new FakeApi(folder());
    await api.client({ baseUrl: "https://gateway.example/a//b///" }).POST("/v1/folders", { body: newFolder });

    assert.equal(api.requests[0]?.url, "https://gateway.example/a//b/v1/folders");
  });

  it("accept a base URL with a long run of slashes in linear time", () => {
    const started = performance.now();
    new FakeApi().client({ baseUrl: `https://gateway.example${"/".repeat(200_000)}a` });

    assert.ok(performance.now() - started < 1_000);
  });

  // An ETag the caller did not get would otherwise be left out, and the write would apply to any version.
  it("are refused with an If-Match that is empty", async () => {
    const empty = [null, undefined, ""].flatMap((etag) => [{ "If-Match": etag }, { "if-match": etag }]);
    for (const header of empty) {
      const api = new FakeApi(noContent());
      const init = { params: { path: { thingId: "thg_1" }, header } };

      await assert.rejects(untyped(api.client()).DELETE("/v1/things/{thingId}", init), {
        name: "TypeError",
        message: /refusing DELETE \/v1\/things\/\{thingId\}: its If-Match is empty/,
      });
      assert.equal(api.requests.length, 0);
    }
  });

  // Sent as given they would escape the client's rules: a key would be replaced by a fresh one, or make an
  // action one that is sent again.
  it("are refused with a key or an If-Match among their plain headers", async () => {
    const named = ["Idempotency-Key", "idempotency-key", "If-Match"].flatMap((name) => [
      { [name]: "1" },
      new Headers({ [name]: "1" }),
      [[name, "1"]],
    ]);
    for (const headers of named) {
      const api = new FakeApi(noContent());

      await assert.rejects(untyped(api.client()).POST("/v1/things", { headers, body: {} }), {
        name: "TypeError",
        message: /refusing POST \/v1\/things: pass (Idempotency-Key|If-Match) in params\.header/,
      });
      assert.equal(api.requests.length, 0);
    }
  });

  it("send any other plain header as given", async () => {
    const api = new FakeApi(folder());
    await untyped(api.client()).DELETE("/v1/things", { headers: { "X-Trace": "1" } });
    assert.equal(api.requests[0]?.headers.get("X-Trace"), "1");
  });

  it("bound each attempt at 30 seconds unless timeoutMs is set", async (t) => {
    const timers: AbortController[] = [];
    const timeout = t.mock.method(AbortSignal, "timeout", () => {
      const timer = new AbortController();
      timers.push(timer);
      return timer.signal;
    });
    const signals: (AbortSignal | null | undefined)[] = [];
    const reply = async (_request: Request, init?: RequestInit) => {
      signals.push(init?.signal);
      return folder();
    };
    const api = new FakeApi(reply, reply);
    await things(api.client()).read();
    await things(api.client({ timeoutMs: 120_000 })).read();

    assert.deepEqual(
      timeout.mock.calls.map((call) => call.arguments),
      [[30_000], [120_000]],
    );
    // The timeout only bounds the attempt if the fetch gets a signal that aborts when it fires.
    assert.deepEqual(
      signals.map((signal) => signal?.aborted),
      [false, false],
    );
    for (const timer of timers) {
      timer.abort();
    }
    assert.deepEqual(
      signals.map((signal) => signal?.aborted),
      [true, true],
    );
  });
});

// The token travels with every request, so the base URL must use https, but to this machine.
// The shared table (client-options.test.ts) holds the rule; these are the spellings of a URL it leaves out.
describe("the base URL", () => {
  for (const baseUrl of [
    "http://api.costnative.com",
    "http://10.0.0.5:8080",
    "http://[::2]:8080",
    "HTTP://api.costnative.com",
    "http://localhost.evil.example",
    "http://127.0.0.2",
    "ftp://api.costnative.com",
    "api.costnative.com",
    "https://",
  ]) {
    it(`is refused before any request when it would send the token in clear: ${baseUrl}`, () => {
      const api = new FakeApi(folder());
      assert.throws(() => api.client({ baseUrl }), {
        name: "TypeError",
        message: /must use https|is not a URL/,
      });
      assert.equal(api.requests.length, 0);
    });
  }

  for (const baseUrl of [
    "https://api.costnative.com",
    "HTTPS://api.costnative.com",
    "https://10.0.0.5:8443/costnative",
    "http://localhost:8080",
    "http://LOCALHOST:8080",
    "http://127.0.0.1",
    "http://[::1]:8080",
  ]) {
    it(`is accepted with https or plain http to this machine: ${baseUrl}`, async () => {
      const api = new FakeApi(folder());
      await api.client({ baseUrl }).POST("/v1/folders", { body: newFolder });

      assert.equal(api.requests[0]?.headers.get("Authorization"), `Bearer ${TOKEN}`);
    });
  }
});

// A whole . or .. path segment would reach the parent route, so removing a team member by .. would
// delete the team: such an ID is refused before any request, in any position.
describe("an ID that is a dot segment", () => {
  const MEMBER = "/v1/things/{thingId}/members/{memberId}";
  const remove = (api: FakeApi, thingId: string, memberId: string) =>
    untyped(api.client()).DELETE(MEMBER, { params: { path: { thingId, memberId } } });

  for (const [thingId, memberId] of [["thg_1", ".."], [".", "mbr_1"], ["..", "mbr_1"], ["thg_1", "."]] as const) {
    it(`is refused before any request: ${thingId} and ${memberId}`, async () => {
      const api = new FakeApi(noContent());
      await assert.rejects(remove(api, thingId, memberId), { name: "TypeError", message: /refusing DELETE \/v1\// });
      assert.equal(api.requests.length, 0);
    });
  }

  for (const [memberId, escaped] of [
    ["...", "..."],
    ["a..b", "a..b"],
    ["%2E%2E", "%252E%252E"],
  ] as const) {
    it(`is not an ID that only holds dots, which is sent in its one segment: ${memberId}`, async () => {
      const api = new FakeApi(noContent());
      await remove(api, "thg_1", memberId);

      assert.equal(new URL(api.requests[0]?.url ?? "").pathname, `/v1/things/thg_1/members/${escaped}`);
    });
  }
});

// The path without the ID is another route: GET /v1/budgets/ lists, and its answer would be typed as a budget.
describe("an ID that is missing", () => {
  for (const thingId of ["", null, undefined]) {
    it(`is refused before any request: ${JSON.stringify(thingId)}`, async () => {
      const api = new FakeApi(noContent());
      await assert.rejects(untyped(api.client()).DELETE("/v1/things/{thingId}", { params: { path: { thingId } } }), {
        name: "TypeError",
        message: "costnative: refusing DELETE /v1/things/{thingId}: it needs a thingId",
      });
      assert.equal(api.requests.length, 0);
    });
  }

  it("is refused where the call names no ID at all", async () => {
    const api = new FakeApi(noContent());
    await assert.rejects(untyped(api.client()).DELETE("/v1/things/{thingId}"), /it needs a thingId/);
    assert.equal(api.requests.length, 0);
  });
});

describe("a redirect", () => {
  // A browser and an edge runtime show nothing of a redirect they were told not to follow.
  it("that the runtime hides is an error all the same", async () => {
    const hidden = Object.defineProperties(new Response(null), {
      status: { value: 0 },
      ok: { value: false },
      type: { value: "opaqueredirect" },
    });
    const error = await caught(things(new FakeApi(() => Promise.resolve(hidden)).client()).read());

    assert.ok(error instanceof CostnativeError && !(error instanceof CostnativeConnectionError), String(error));
    assert.deepEqual([error.status, error.detail], [0, "the server redirects, which this client does not follow"]);
  });

  it("without a readable Location says only that it is one", async () => {
    for (const headers of [{}, { Location: "https://[" }]) {
      const error = await caught(things(new FakeApi(new Response(null, { status: 302, headers })).client()).read());

      assert.ok(error instanceof CostnativeError);
      assert.deepEqual([error.status, error.detail], [302, "the server redirects, which this client does not follow"]);
    }
  });
});

describe("the client's workspace", () => {
  const inBody = async (request: Request | undefined) => ((await request?.json()) as { workspaceId?: unknown }).workspaceId;
  const inQuery = (request: Request | undefined) => new URL(request?.url ?? "").searchParams.get("workspaceId");

  it("goes with every call of the contract that names none and is for one, and with no other", async () => {
    for (const [operation, { workspace, answersNothing }] of Object.entries(OPERATIONS)) {
      const api = new FakeApi(answersNothing ? noContent() : folder());
      await call(api.client({ workspaceId: "wsp_1" }), operation, operation.startsWith("GET ") ? {} : { body: { name: "a" } });

      assert.equal(inQuery(api.requests[0]), workspace === "query" ? "wsp_1" : null, operation);
      if (workspace === "body") {
        assert.deepEqual(await api.requests[0]?.json(), { name: "a", workspaceId: "wsp_1" }, operation);
      }
    }
  });

  it("gives way to the one a call names", async () => {
    const api = new FakeApi(json(200, { links: {}, data: [] }), folder());
    const client = api.client({ workspaceId: "wsp_1" });
    await client.GET("/v1/folders", { params: { query: { workspaceId: "wsp_2" } } });
    await client.POST("/v1/folders", { body: { workspaceId: "wsp_2", name: "Finance" } });

    assert.equal(inQuery(api.requests[0]), "wsp_2");
    assert.equal(await inBody(api.requests[1]), "wsp_2");
  });

  it("is not sent with an object's id, which names its workspace", async () => {
    const api = new FakeApi(json(200, { id: "fld_1" }));
    await api.client({ workspaceId: "wsp_1" }).GET("/v1/folders/{folderId}", { params: { path: { folderId: "fld_1" } } });

    assert.equal(new URL(api.requests[0]?.url ?? "").search, "");
  });

  it("is asked for before the call is sent where neither names one", async () => {
    const needing = Object.entries(OPERATIONS).filter(([, rules]) => rules.needsWorkspace);
    assert.ok(needing.length > 0);
    for (const [operation] of needing) {
      const api = new FakeApi(noContent());
      await assert.rejects(call(api.client(), operation, operation.startsWith("GET ") ? {} : { body: { name: "a" } }), {
        name: "TypeError",
        message: /name its workspaceId, or give the client one/,
      });
      assert.equal(api.requests.length, 0, operation);
    }
  });
});

describe("an answer", () => {
  it("is typed as the success it is", async () => {
    const api = new FakeApi(folder(), json(200, { links: {}, data: [{ id: "fld_1", name: "Finance" }] }), noContent());
    const client = api.client();

    // The compiler holds each of these: an answer that could be missing would need a check first.
    const { data: created } = await client.POST("/v1/folders", { body: newFolder });
    const name: string = created.name;
    const { data: list } = await client.GET("/v1/folders", { params: { query: { workspaceId: "wsp_1" } } });
    const names: string[] = list.data.map((item) => item.name);
    const { data: nothing } = await client.DELETE("/v1/folders/{folderId}", { params: { path: { folderId: "fld_1" } } });
    const none: undefined = nothing;

    assert.deepEqual([name, names, none], ["Finance", ["Finance"], undefined]);
  });

  it("keeps an amount the exact decimal string the API sent", async () => {
    const amounts = ["123456789012.12345678", "0.10000001", "-0.5"];
    const { data } = await things(new FakeApi(json(200, amounts)).client()).read();

    assert.deepEqual(data, amounts);
  });

  it("the client cannot read is an error with the request's id", async () => {
    const api = new FakeApi(new Response("<html>", { status: 200, headers: { "X-Request-Id": "req_1" } }));

    const error = await caught(things(api.client()).read());

    assert.ok(error instanceof CostnativeError && !(error instanceof CostnativeConnectionError), String(error));
    assert.deepEqual([error.status, error.requestId, error.detail], [200, "req_1", "the answer is not one this client can read"]);
    assert.ok(error.cause instanceof SyntaxError);
  });
});

// The upload endpoint takes only multipart/form-data, one file part per file; openapi-fetch would
// send any other body as JSON, which it cannot read. It accepts a part by its filename (.csv or
// .csv.gz), so each part keeps its file's name: a nameless Blob would go up as "blob" and be refused.
describe("a file upload", () => {
  const upload = (client: Costnative, file: File[]) =>
    client.POST(UPLOAD, { params: { path: { connectionId: "con_1" } }, body: { file } });
  const files = () => [
    new File(["date,cost\n2026-10-01,1.50\n"], "costs-2026-10-01.csv"),
    new File(["date,cost\n2026-10-02,2.25\n"], "costs-2026-10-02.csv.gz"),
  ];
  // Each part as the server reads it: its field name, its filename (none for a text part) and its content.
  const parts = async (request: Request | undefined) =>
    Promise.all(
      [...((await request?.clone().formData())?.entries() ?? [])].map(async ([name, value]) =>
        typeof value === "string" ? [name, value] : [name, value.name, await value.text()],
      ),
    );

  it("sends each file as its own part of a multipart form, under its name", async () => {
    const api = new FakeApi(json(202, {}));
    await upload(api.client(), files());

    assert.match(api.requests[0]?.headers.get("Content-Type") ?? "", /^multipart\/form-data; boundary=/);
    assert.deepEqual(await parts(api.requests[0]), [
      ["file", "costs-2026-10-01.csv", "date,cost\n2026-10-01,1.50\n"],
      ["file", "costs-2026-10-02.csv.gz", "date,cost\n2026-10-02,2.25\n"],
    ]);
  });

  it("sends the same parts under the same names again when the first attempt is rate limited", async () => {
    const api = new FakeApi(problem(429, "rate_limited", {}, { "Retry-After": "1" }), json(202, {}));
    await upload(api.client(), files());

    assert.equal(api.requests.length, 2);
    const expected = [
      ["file", "costs-2026-10-01.csv", "date,cost\n2026-10-01,1.50\n"],
      ["file", "costs-2026-10-02.csv.gz", "date,cost\n2026-10-02,2.25\n"],
    ];
    assert.deepEqual(await parts(api.requests[0]), expected);
    assert.deepEqual(await parts(api.requests[1]), expected);
  });

  it("sends a file whose name is not .csv under that name, for the API to name it in its refusal", async () => {
    const api = new FakeApi(json(202, {}));
    await upload(api.client(), [new File(["<Invoice/>"], "invoice-2026-10.xml")]);

    assert.deepEqual(await parts(api.requests[0]), [["file", "invoice-2026-10.xml", "<Invoice/>"]]);
  });

  for (const [name, file] of [
    ["no file", []],
    ["a file without a name", [new File(["a"], "costs.csv"), new File(["b"], "")]],
  ] as const) {
    it(`refuses ${name} before it is sent`, async () => {
      const api = new FakeApi();
      await assert.rejects(upload(api.client(), [...file]), { name: "TypeError", message: /custom-cost-uploads: .*file/ });
      assert.equal(api.requests.length, 0);
    });
  }

  it("types each file as a File, which carries the name the API reads", async () => {
    const api = new FakeApi();
    const nameless = api.client().POST(UPLOAD, {
      params: { path: { connectionId: "con_1" } },
      // @ts-expect-error a Blob has no name, so its part would go up as "blob", which the API refuses
      body: { file: [new Blob(["date,cost\n"])] },
    });

    await assert.rejects(nameless, { name: "TypeError", message: /each file of an upload needs its name/ });
    assert.equal(api.requests.length, 0);
  });

  it("sends a form the caller built unchanged", async () => {
    const form = new FormData();
    form.append("file", new Blob(["date,cost\n"]), "costs.csv");
    const api = new FakeApi(json(202, {}));
    await untyped(api.client()).POST(UPLOAD, { params: { path: { connectionId: "con_1" } }, body: form });

    assert.match(api.requests[0]?.headers.get("Content-Type") ?? "", /^multipart\/form-data; boundary=/);
    assert.deepEqual(await parts(api.requests[0]), [["file", "costs.csv", "date,cost\n"]]);
  });

  it("sends a body's other values beside its files as text parts, and leaves out the absent ones", async () => {
    const form = serializeBody({ file: [new File(["a"], "a.csv"), new File(["b"], "b.csv")], note: "October", count: 2, none: null, left: undefined });

    assert.ok(form instanceof FormData);
    assert.deepEqual(await parts(new Request("https://api.costnative.test", { method: "POST", body: form })), [
      ["file", "a.csv", "a"],
      ["file", "b.csv", "b"],
      ["note", "October"],
      ["count", "2"],
    ]);
  });

  it("sends a body that holds no file as JSON", () => {
    assert.equal(serializeBody({ file: [], note: "October" }), JSON.stringify({ file: [], note: "October" }));
    assert.equal(serializeBody(["a"]), JSON.stringify(["a"]));
  });

  // Each case runs in its own process, because what it proves is that the process can end: a body
  // that holds it open shows only as a process that never exits.
  for (const [name, fetch, body] of [
    ["fails before reading it", "async () => { throw new TypeError('fetch failed'); }", "{ file: [new File(['a'], 'a.csv'), new File(['b'], 'b.csv')] }"],
    ["answers without reading it", "async () => new Response('{}', { status: 202 })", "{ file: [new File(['a'], 'a.csv')] }"],
    ["fails before reading a form the caller built", "async () => { throw new TypeError('fetch failed'); }", "form"],
  ] as const) {
    it(`lets the process exit when the fetch ${name}`, async () => {
      const script = `
        const { Costnative } = await import(process.argv[1]);
        const form = new FormData();
        form.append("file", new Blob(["a"]), "costs.csv");
        const client = new Costnative({ apiToken: "t", maxRetries: 0, fetch: ${fetch} });
        const sent = client.POST("/v1/things", { body: ${body} });
        console.log(await sent.then(() => "sent", (error) => error.message));`;
      const child = await runNode(["--input-type=module", "-e", script, PACKAGE_ENTRY], 20_000);

      assert.equal(child.timedOut, false, `the process was still running after 20 seconds:\n${child.output}`);
      assert.match(child.output, /^(sent|costnative: the API did not answer: fetch failed)\n$/);
    });
  }
});

describe("errors", () => {
  // The shared table (client-options.test.ts) holds every field and test of an error; these are the bodies
  // it leaves out.
  it("isNotFound is true only for the not_found code", async () => {
    const problemType = { "Content-Type": "application/problem+json" };
    const cases = {
      "no code": () => new Response(JSON.stringify({ title: "x", status: 404 }), { status: 404, headers: problemType }),
      "a body that does not parse": () => new Response('{"status": 404, "code": "not_fo', { status: 404, headers: problemType }),
      "another server's JSON": () => json(404, { code: "not_found" }),
    };
    for (const [name, reply] of Object.entries(cases)) {
      const error = await caught(things(new FakeApi(reply()).client({ maxRetries: 0 })).read());

      assert.ok(error instanceof CostnativeError, `${name}: ${String(error)}`);
      assert.deepEqual([error.status, error.code, error.isNotFound], [404, "", false], name);
    }
  });

  // The API's problems as each source writes them: the command validator's generic detail beside
  // the fields it refused, the endpoint validator's fields with no detail, and the refusals whose
  // detail already states their one entry.
  for (const [name, response, want] of [
    [
      "command validator",
      () =>
        problem(400, "validation_failed", {
          detail: "One or more validation errors occurred",
          errors: [
            { field: "minAmount", reason: "'min Amount' must be greater than 0." },
            { field: "filter", reason: "Unknown field 'cost.provider' at position 1" },
          ],
        }),
      "One or more validation errors occurred; minAmount: 'min Amount' must be greater than 0.; " +
        "filter: Unknown field 'cost.provider' at position 1",
    ],
    [
      "endpoint validator",
      () =>
        problem(400, "validation_failed", {
          errors: [
            { field: "currency", reason: "'Currency' must be 3 characters in length." },
            { field: null, reason: "Exactly one of amount and amountByMonth is required." },
          ],
        }),
      "currency: 'Currency' must be 3 characters in length.; Exactly one of amount and amountByMonth is required.",
    ],
    [
      "one handler failure",
      () =>
        problem(400, "validation_failed", {
          detail: "Unknown channel",
          errors: [{ field: "channelIds", reason: "Unknown channel" }],
        }),
      "channelIds: Unknown channel",
    ],
    [
      "one reason on two fields",
      () =>
        problem(400, "validation_failed", {
          detail: "Pick one",
          errors: [
            { field: "start", reason: "Pick one" },
            { field: "range", reason: "pick one" },
            { field: "end", reason: "Too late" },
          ],
        }),
      "start, range: Pick one; end: Too late",
    ],
    [
      "detail that says more than its entry",
      () =>
        problem(400, "validation_failed", {
          detail: "Not saved: unknown channel",
          errors: [{ field: "channelIds", reason: "Unknown channel" }],
        }),
      "Not saved: unknown channel",
    ],
    [
      "missing capability",
      () =>
        problem(403, "forbidden", {
          detail: "API token lacks capability: manageTeam",
          errors: [{ field: null, reason: "manageTeam", code: "missing_capability" }],
        }),
      "API token lacks capability: manageTeam",
    ],
    ["no detail or errors", () => problem(400, "validation_failed"), "Problem"],
  ] as const) {
    it(`name the field errors the detail leaves out: ${name}`, async () => {
      const sent = response();
      const error = await caught(things(new FakeApi(sent).client()).create());

      assert.ok(error instanceof CostnativeError);
      const request = error.requestId ? ` (request ${error.requestId})` : "";
      assert.equal(error.message, `costnative: ${sent.status} ${error.code}: ${want}${request}`);
    });
  }

  for (const [name, entry] of [
    ["params", { reason: "The token lacks a capability.", params: { capability: "manageTeam" } }],
    ["the reason of an older API", { reason: "manageTeam" }],
    ["the reason beside other params", { reason: "manageTeam", params: { addedLater: "x" } }],
    ["the reason beside params of another shape", { reason: "manageTeam", params: "manageTeam" }],
  ] as const) {
    it(`name the missing capability from ${name}`, async () => {
      const refused = problem(403, "forbidden", { errors: [{ field: null, code: "missing_capability", ...entry }] });
      const error = await caught(things(new FakeApi(refused).client()).create());

      assert.ok(error instanceof CostnativeError);
      assert.equal(error.missingCapability, "manageTeam");
    });
  }

  it("carry the values of a refusal, and none where it has none", async () => {
    const params = { limit: "maxConnections", allowed: "3" };
    const refused = problem(422, "limit_exceeded", {
      errors: [
        { field: null, reason: "Too many.", code: "plan_limit_reached", params },
        { field: "name", reason: "Taken." },
      ],
    });
    const error = await caught(things(new FakeApi(refused).client()).create());

    assert.ok(error instanceof CostnativeError);
    assert.deepEqual(error.fieldErrors[0]?.params, params);
    assert.deepEqual(error.fieldErrors[1], { field: "name", reason: "Taken." });
  });

  // A proxy's page or a truncated answer under the problem media type.
  for (const [name, body] of [
    ["empty", ""],
    ["html", "<html>"],
    ["a list", "[]"],
    ["fields of other types", JSON.stringify({ code: 7, detail: null, errors: "none", isRetryable: "yes", traceId: {} })],
  ] as const) {
    it(`report an unreadable problem body by its status: ${name}`, async () => {
      const headers = { "Content-Type": "application/problem+json", "X-Request-Id": "req_1" };

      const error = await caught(things(new FakeApi(new Response(body, { status: 403, headers })).client()).read());

      assert.ok(error instanceof CostnativeError);
      assert.deepEqual(
        [error.status, error.code, error.fieldErrors, error.traceId, error.requestId, error.isRetryable],
        [403, "", [], undefined, "req_1", false],
      );
      assert.match(error.message, /^costnative: 403/);
    });
  }

  it("report a call that got no answer as a CostnativeError that keeps fetch's own", async () => {
    // As Node's fetch fails: "fetch failed", and what happened in its cause.
    const failure = new TypeError("fetch failed", { cause: new Error("connect ECONNREFUSED 127.0.0.1:1") });

    const error = await caught(things(new FakeApi(failure).client({ maxRetries: 0 })).read());

    assert.ok(error instanceof CostnativeConnectionError && error instanceof CostnativeError);
    assert.equal(error.name, "CostnativeConnectionError");
    assert.deepEqual([error.status, error.code, error.isTimeout, error.cause], [0, "", false, failure]);
    assert.equal(error.message, "costnative: the API did not answer: connect ECONNREFUSED 127.0.0.1:1");
  });
});

describe("the package", () => {
  it("names the document it was generated from", () => {
    assert.match(CONTRACT_SHA256, /^[0-9a-f]{64}$/);
  });

  it("reports the version package.json carries, which the release stamps into both", async () => {
    const manifest: unknown = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
    assert.ok(typeof manifest === "object" && manifest !== null && "version" in manifest);
    assert.equal(manifest.version, VERSION);
  });
});

it("refuses an Idempotency-Key the operation does not take, or takes under another spelling", async () => {
  const api = new FakeApi();
  const client = api.client();
  const sync = { params: { path: { connectionId: "con_1" }, header: { "Idempotency-Key": "k" } } };
  const create = { params: { header: { "idempotency-key": "k" } }, body: { name: "n" } };
  for (const [path, init] of [
    ["/v1/connections/{connectionId}/syncs", sync],
    ["/v1/teams", create],
  ] as const) {
    // Both are what a caller without types can write.
    await assert.rejects((client.POST as (path: string, init: unknown) => Promise<unknown>)(path, init), {
      name: "TypeError",
      message: /Idempotency-Key/,
    });
  }
  assert.equal(api.requests.length, 0);
});
