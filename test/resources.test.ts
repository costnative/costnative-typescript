import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { Costnative, CostnativeError } from "../src/index.ts";
import type { Folder, FolderPage } from "../src/index.ts";
import { BASE_URL, FakeApi, TOKEN, json, noContent, page, problem, unavailable } from "./fake-api.ts";

const folder = (id: string) => ({ id, name: "Platform" });

const sent = async (request: Request | undefined) => {
  assert.ok(request);
  const text = await request.text();
  return {
    call: `${request.method} ${request.url.replace(BASE_URL, "")}`,
    body: text === "" ? undefined : (JSON.parse(text) as unknown),
    header: (name: string) => request.headers.get(name),
  };
};

describe("a read", () => {
  it("answers the object with its version", async () => {
    const api = new FakeApi(json(200, folder("fld_1"), { ETag: '"3"' }));
    const read: Folder & { readonly etag?: string } = await api.client().folders.get("fld_1");
    assert.equal(read.name, "Platform");
    assert.equal(read.etag, '"3"');
    assert.equal((await sent(api.requests[0])).call, "GET /v1/folders/fld_1");
  });

  it("keeps the version out of what is copied or written as JSON", async () => {
    const api = new FakeApi(json(200, folder("fld_1"), { ETag: '"3"' }));
    const read = await api.client().folders.get("fld_1");
    assert.deepEqual(JSON.parse(JSON.stringify(read)), folder("fld_1"));
    assert.deepEqual({ ...read }, folder("fld_1"));
  });

  it("has no version where the answer carries none", async () => {
    const api = new FakeApi(json(200, folder("fld_1")));
    assert.equal((await api.client().folders.get("fld_1")).etag, undefined);
  });

  it("refuses an empty ID before anything is sent", async () => {
    const api = new FakeApi();
    await assert.rejects(api.client().folders.get(""), /it needs a folderId/);
    assert.equal(api.requests.length, 0);
  });

  it("throws what the API refused", async () => {
    const api = new FakeApi(problem(404, "not_found"));
    await assert.rejects(api.client().folders.get("fld_1"), (error) => error instanceof CostnativeError && error.isNotFound);
  });

  it("ends with its signal, and takes a header of its own", async () => {
    const api = new FakeApi(json(200, folder("fld_1")));
    await api.client().folders.get("fld_1", { headers: { "X-Trace": "a" }, timeoutMs: 5_000 });
    assert.equal(api.requests[0]?.headers.get("X-Trace"), "a");
    const aborted = new FakeApi((request) => {
      request.signal.throwIfAborted();
      return Promise.resolve(json(200, {}));
    });
    await assert.rejects(aborted.client().folders.get("fld_1", { signal: AbortSignal.abort() }), { name: "AbortError" });
  });
});

describe("a list", () => {
  it("yields the items of every page, in the client's workspace", async () => {
    const api = new FakeApi(page(["fld_1", "fld_2"], `${BASE_URL}/v1/folders?page=2`), page(["fld_3"], null));
    const ids: string[] = [];
    for await (const item of api.client({ workspaceId: "wsp_1" }).folders.list({ search: "a" })) {
      ids.push(item.id);
    }
    assert.deepEqual(ids, ["fld_1", "fld_2", "fld_3"]);
    const first = new URL(api.requests[0]?.url ?? "");
    assert.equal(first.searchParams.get("workspaceId"), "wsp_1");
    assert.equal(first.searchParams.get("search"), "a");
    assert.equal(first.searchParams.get("limit"), "100");
  });

  it("sends nothing before the first item is asked for", async () => {
    const api = new FakeApi();
    api.client({ workspaceId: "wsp_1" }).folders.list();
    await Promise.resolve();
    assert.equal(api.requests.length, 0);
  });

  it("yields whole pages, and starts over each time it is read", async () => {
    const api = new FakeApi(page(["fld_1"], null), page(["fld_1"], null));
    const list = api.client({ workspaceId: "wsp_1" }).folders.list();
    for (const _ of [1, 2]) {
      const pages: FolderPage[] = [];
      for await (const one of list.pages()) {
        pages.push(one);
      }
      assert.deepEqual(pages.map(({ data }) => data.length), [1]);
    }
    assert.equal(api.requests.length, 2);
  });

  it("fails on the page that fails", async () => {
    const api = new FakeApi(page(["fld_1"], `${BASE_URL}/v1/folders?page=2`), problem(409, "cost_data_changed"));
    const seen: string[] = [];
    await assert.rejects(async () => {
      for await (const { id } of api.client({ workspaceId: "wsp_1" }).folders.list()) {
        seen.push(id);
      }
    }, CostnativeError);
    assert.deepEqual(seen, ["fld_1"]);
  });
});

describe("a create", () => {
  it("sends the body in the client's workspace, under one key for all its attempts", async () => {
    const api = new FakeApi(unavailable(), json(201, folder("fld_1"), { ETag: '"1"' }));
    const created = await api.client({ workspaceId: "wsp_1" }).folders.create({ name: "Platform" });
    assert.equal(created.etag, '"1"');
    const [first, second] = await Promise.all(api.requests.map(sent));
    assert.deepEqual(first?.body, { name: "Platform", workspaceId: "wsp_1" });
    assert.ok(first?.header("Idempotency-Key"));
    assert.equal(first?.header("Idempotency-Key"), second?.header("Idempotency-Key"));
  });

  it("sends the key it is given", async () => {
    const api = new FakeApi(json(201, folder("fld_1")));
    await api.client().folders.create({ name: "Platform", workspaceId: "wsp_2" }, { idempotencyKey: "key_1" });
    assert.equal(api.requests[0]?.headers.get("Idempotency-Key"), "key_1");
  });

  it("is refused without a workspace", async () => {
    await assert.rejects(new FakeApi().client().folders.create({ name: "Platform" }), /it is for one workspace/);
  });
});

describe("a change", () => {
  it("applies to the version it names", async () => {
    const api = new FakeApi(json(200, folder("fld_1"), { ETag: '"4"' }), noContent());
    const { folders } = api.client();
    const updated = await folders.update("fld_1", { name: "Platform" }, { ifMatch: '"3"' });
    assert.equal(updated.etag, '"4"');
    assert.equal(await folders.delete("fld_1", { ifMatch: updated.etag }), undefined);
    const [change, removal] = await Promise.all(api.requests.map(sent));
    assert.deepEqual([change?.call, change?.body, change?.header("If-Match")], ["PATCH /v1/folders/fld_1", { name: "Platform" }, '"3"']);
    assert.deepEqual([removal?.call, removal?.header("If-Match")], ["DELETE /v1/folders/fld_1", '"4"']);
  });

  it("is refused where the version it names is missing", async () => {
    const api = new FakeApi();
    await assert.rejects(api.client().folders.delete("fld_1", { ifMatch: undefined }), /If-Match/);
    assert.equal(api.requests.length, 0);
  });
});

describe("an upload", () => {
  it("sends each file under its name", async () => {
    const api = new FakeApi(json(202, { id: "ccu_1" }));
    await api.client().connections.uploadCustomCosts("prv_1", { file: [new File(["a,b"], "costs.csv")] });
    const [request] = api.requests;
    assert.match(request?.headers.get("Content-Type") ?? "", /^multipart\/form-data/);
    const files = (await request?.formData())?.getAll("file") as File[];
    assert.deepEqual(files.map(({ name }) => name), ["costs.csv"]);
  });
});

describe("the client", () => {
  it("answers a path too, beside its named calls", async () => {
    const api = new FakeApi(json(200, folder("fld_1"), { ETag: '"3"' }));
    const { data, response } = await api.client().GET("/v1/folders/{folderId}", { params: { path: { folderId: "fld_1" } } });
    assert.equal(data.name, "Platform");
    assert.equal(response.headers.get("ETag"), '"3"');
  });

  it("refuses a missing token", () => {
    assert.throws(() => new Costnative({ apiToken: undefined }), /an API token is needed/);
    assert.ok(new Costnative({ apiToken: TOKEN }).folders);
  });
});
