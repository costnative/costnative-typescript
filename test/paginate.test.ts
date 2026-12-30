import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { OPERATIONS } from "../src/contract.ts";
import { CostnativeError, paginate } from "../src/index.ts";
import { BASE_URL, FakeApi, json, page } from "./fake-api.ts";

const GATEWAY_URL = "https://gateway.example/costnative";
// Each next link names the next page by its query; the path in it is the server's view of itself.
const NEXT_LINKS: Record<string, (number: number) => string> = {
  "on another host": (number) => `http://internal-host:8080/v1/folders?workspaceId=wsp_1&page=${number}&limit=1`,
  "on the gateway's host without the prefix": (number) =>
    `https://gateway.example/v1/folders?workspaceId=wsp_1&page=${number}&limit=1`,
  "carrying the prefix": (number) => `${GATEWAY_URL}/v1/folders?workspaceId=wsp_1&page=${number}&limit=1`,
  "under another path": (number) => `https://gateway.example/elsewhere/v1/folders?workspaceId=wsp_1&page=${number}&limit=1`,
};

async function folderIds(api: FakeApi, limit = 2, baseUrl = BASE_URL): Promise<string[]> {
  const client = api.client({ baseUrl });
  const ids: string[] = [];
  for await (const folder of paginate(client, "/v1/folders", { params: { query: { workspaceId: "wsp_1", limit } } })) {
    ids.push(folder.id);
  }
  return ids;
}

describe("paginate", () => {
  it("reads every page by following links.next", async () => {
    const api = new FakeApi(
      page(["fld_1", "fld_2"], `${BASE_URL}/v1/folders?workspaceId=wsp_1&page=2&limit=2`),
      page(["fld_3", "fld_4"], `${BASE_URL}/v1/folders?workspaceId=wsp_1&page=3&limit=2`),
      page(["fld_5"], null),
    );

    assert.deepEqual(await folderIds(api), ["fld_1", "fld_2", "fld_3", "fld_4", "fld_5"]);
    assert.equal(api.requests[0]?.url, `${BASE_URL}/v1/folders?workspaceId=wsp_1&limit=2`);
    assert.equal(api.requests[2]?.url, `${BASE_URL}/v1/folders?workspaceId=wsp_1&page=3&limit=2`);
  });

  it("reads a link naming another host from the client's own", async () => {
    const api = new FakeApi(
      page(["fld_1"], "http://internal-host:8080/v1/folders?workspaceId=wsp_1&page=2&limit=1"),
      page(["fld_2"], null),
    );

    await folderIds(api, 1);

    assert.equal(api.requests[1]?.url, `${BASE_URL}/v1/folders?workspaceId=wsp_1&page=2&limit=1`);
    assert.equal(api.requests[1]?.headers.get("Authorization"), api.requests[0]?.headers.get("Authorization"));
  });

  it("keeps a base URL's path prefix for every page", async () => {
    for (const base of [GATEWAY_URL, `${GATEWAY_URL}/`]) {
      for (const [name, link] of Object.entries(NEXT_LINKS)) {
        const api = new FakeApi(
          page(["fld_1"], link(2)),
          page(["fld_2"], link(3)),
          page(["fld_3"], null),
        );

        assert.deepEqual(await folderIds(api, 1, base), ["fld_1", "fld_2", "fld_3"], `${base}, link ${name}`);
        assert.deepEqual(
          api.requests.slice(1).map((request) => request.url),
          [
            `${GATEWAY_URL}/v1/folders?workspaceId=wsp_1&page=2&limit=1`,
            `${GATEWAY_URL}/v1/folders?workspaceId=wsp_1&page=3&limit=1`,
          ],
          `${base}, link ${name}`,
        );
      }
    }
  });

  it("needs no init where the list needs no argument, and asks for the largest pages", async () => {
    const api = new FakeApi(page(["wsp_1"], `${BASE_URL}/v1/workspaces?page=2&limit=100`), page(["wsp_2"], null));

    const ids: string[] = [];
    for await (const workspace of paginate(api.client(), "/v1/workspaces")) {
      ids.push(workspace.id);
    }

    assert.deepEqual(ids, ["wsp_1", "wsp_2"]);
    const largest = OPERATIONS["GET /v1/workspaces"]?.largestPage;
    assert.ok(largest !== undefined && largest > 1);
    assert.deepEqual(
      api.requests.map((request) => request.url),
      [`${BASE_URL}/v1/workspaces?limit=${largest}`, `${BASE_URL}/v1/workspaces?page=2&limit=100`],
    );
  });

  it("sends every value of a parameter the next link repeats", async () => {
    const api = new FakeApi(page(["wsp_1"], `${BASE_URL}/v1/workspaces?page=2&tag=a%26b&tag=c%20d`), page([], null));

    for await (const _ of paginate(api.client(), "/v1/workspaces")) {
      // Only the requests matter.
    }

    const { searchParams } = new URL(api.requests[1]?.url ?? "");
    assert.deepEqual([searchParams.get("page"), searchParams.getAll("tag")], ["2", ["a&b", "c d"]]);
  });

  // The API's links carry the data version only once a request sent it, so without this a sync that lands
  // between two pages would repeat a row or skip one.
  it("reads every page of cost data from the state of the first, with the call's other options", async () => {
    const meta = { meta: { dataVersion: "v7" } };
    const next = (number: number, version = "") => `${BASE_URL}/v1/costs?page=${number}${version}`;
    const api = new FakeApi(
      page(["a"], next(2), meta),
      page(["b"], next(3, "&dataVersion=v7"), { meta: { dataVersion: "v8" } }),
      page(["c"], null, meta),
    );

    const query = { startDate: "2026-09-01", endDate: "2026-09-30" };
    let rows = 0;
    for await (const _ of paginate(api.client(), "/v1/costs", { params: { query }, headers: { "X-Trace": "t1" } })) {
      rows++;
    }

    assert.equal(rows, 3);
    assert.deepEqual(
      api.requests.map((request) => new URL(request.url).searchParams.get("dataVersion")),
      [null, "v7", "v7"],
    );
    assert.deepEqual(
      api.requests.map((request) => request.headers.get("X-Trace")),
      ["t1", "t1", "t1"],
    );
  });

  it("asks a list that keeps no state for none, whatever its page says", async () => {
    const api = new FakeApi(page(["a"], `${BASE_URL}/v1/workspaces?page=2`, { meta: { dataVersion: "v7" } }), page([], null));

    for await (const _ of paginate(api.client(), "/v1/workspaces")) {
      // Only the requests matter.
    }

    assert.equal(api.requests[1]?.url, `${BASE_URL}/v1/workspaces?page=2`);
  });

  it("is refused by the compiler for a path that is no list, a missing query and an unknown parameter", () => {
    const client = new FakeApi().client();
    // A generator does nothing until it is read, so these calls only have to be typed.
    // @ts-expect-error one workspace is not a list
    paginate(client, "/v1/workspaces/{workspaceId}", { params: { path: { workspaceId: "wsp_1" } } });
    // @ts-expect-error no such path
    paginate(client, "/v1/nothing");
    // @ts-expect-error a connection's uploads are read by its id
    paginate(client, "/v1/connections/{connectionId}/custom-cost-uploads");
    // @ts-expect-error no such parameter
    paginate(client, "/v1/workspaces", { params: { query: { size: 1 } } });
    // @ts-expect-error no such option
    paginate(client, "/v1/workspaces", { querySerializer: () => "" });
  });

  it("stops at a page without a next link or without items", async () => {
    const last = new FakeApi(json(200, { links: { self: BASE_URL }, data: [{ id: "fld_1" }] }));
    assert.deepEqual(await folderIds(last), ["fld_1"]);

    const empty = new FakeApi(page([], `${BASE_URL}/v1/folders?page=2`));
    assert.deepEqual(await folderIds(empty), []);
    assert.equal(empty.requests.length, 1);
  });

  it("fails on a list whose links have no end", async () => {
    const again = () => page(["fld_1"], `${BASE_URL}/v1/folders?workspaceId=wsp_1&page=2&limit=2`);
    const api = new FakeApi(again(), again(), again());

    await assert.rejects(folderIds(api), /a page it already answered/);
    assert.equal(api.requests.length, 2);
  });

  it("throws an error a later page answers", async () => {
    const api = new FakeApi(
      page(["fld_1"], `${BASE_URL}/v1/folders?workspaceId=wsp_1&page=2&limit=2`),
      json(403, { message: "forbidden" }),
    );

    await assert.rejects(folderIds(api), (error) => error instanceof CostnativeError && error.status === 403);
  });
});
