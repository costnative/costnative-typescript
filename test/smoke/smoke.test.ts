// Against a running API: COSTNATIVE_SMOKE_BASE_URL and a COSTNATIVE_SMOKE_API_TOKEN that may create
// workspaces, folders and connections, manage alerts and read costs. It imports the built package, as
// an application would, and works in a workspace of its own named after the run.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { before, describe, it } from "node:test";

import { Costnative, CostnativeError } from "@costnative/sdk";

const baseUrl = process.env.COSTNATIVE_SMOKE_BASE_URL ?? "";
const token = process.env.COSTNATIVE_SMOKE_API_TOKEN ?? "";
// Four days back keeps the day inside every plan's history and apart from the Python smoke's.
const costDay = new Date(Date.now() - 4 * 86_400_000).toISOString().slice(0, 10);
const amount = "98.76543219";

describe("against the API", { skip: !(baseUrl && token) && "COSTNATIVE_SMOKE_BASE_URL and COSTNATIVE_SMOKE_API_TOKEN are not set" }, () => {
  let client: Costnative;
  let workspaceId: string;
  let currency: string;
  const name = `SDK smoke typescript ${randomUUID().slice(0, 8)}`;

  before(async () => {
    const organization = new Costnative({ apiToken: token, baseUrl });
    const { value: first } = await organization.workspaces.list({ limit: 1 })[Symbol.asyncIterator]().next();
    assert.ok(first, "the organization has a workspace");
    currency = first.currency;
    workspaceId = (await organization.workspaces.create({ name, currency })).id;
    client = new Costnative({ apiToken: token, baseUrl, workspaceId, userAgent: "costnative-smoke/1" });
  });

  it("pages workspaces by links.next", async () => {
    const ids: string[] = [];
    for await (const workspace of client.workspaces.list({ limit: 1 })) {
      ids.push(workspace.id);
    }

    assert.ok(ids.length >= 2, "one workspace a page, so at least two pages");
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.includes(workspaceId));
  });

  it("creates once when a create is sent twice under one key", async () => {
    const key = randomUUID();
    // By its path, which answers the status and the headers too.
    const create = () => client.POST("/v1/folders", { body: { name }, params: { header: { "Idempotency-Key": key } } });

    const first = await create();
    const second = await create();

    assert.deepEqual([first.response.status, second.response.status], [201, 201]);
    assert.equal(first.data.id, second.data.id);
    assert.equal(second.response.headers.get("Idempotent-Replayed"), "true");
    const names: string[] = [];
    for await (const folder of client.folders.list()) {
      names.push(folder.name);
    }
    assert.equal(names.filter((folder) => folder === name).length, 1);
  });

  it("reads costs back as exact decimal strings", async () => {
    const connection = await client.connections.create({ provider: "custom", name, credentials: {} });
    // A read that names a workspace covers the connections enabled in it, and a new one is enabled in none.
    await client.workspaceConnections.create({ workspaceId, connectionId: connection.id });
    const submitted = await client.connections.submitCustomCosts(connection.id, {
      costs: [
        {
          chargePeriodStart: costDay,
          chargeCategory: "Usage",
          serviceName: "sdk-smoke",
          billedCost: amount,
          billingCurrency: currency,
          lineItemId: name,
        },
      ],
    });
    assert.deepEqual([submitted.acceptedRowCount, submitted.rejectedRowCount], [1, 0]);

    // Scoped to this connection, because a workspace can hold seeded ones with costs of their own on costDay.
    const amounts: string[] = [];
    const query = { startDate: costDay, endDate: costDay, connectionIds: [connection.id] };
    for await (const row of client.costs.query(query)) {
      amounts.push(row.cost);
    }

    assert.ok(amounts.length > 0 && amounts.every((value) => typeof value === "string"), String(amounts));
    // Summed in hundred-millionths, the API's precision, so no float rounding enters the check.
    const units = amounts.reduce((sum, value) => sum + toUnits(value), 0n);
    assert.equal(units, toUnits(amount));
  });

  it("throws the typed not-found error for a missing folder", async () => {
    const error = await client.folders.get("fld_AAAAAAAAAAAAAAAAAAAAAA").catch((caught: unknown) => caught);

    assert.ok(error instanceof CostnativeError && error.isNotFound, String(error));
    assert.equal(error.code, "not_found");
  });

  it("throws the typed not-found error for a folder deleted twice", async () => {
    // The answer a resent DELETE meets when its first attempt removed the object. A name of its own,
    // because the create-once case counts the folders of the run's name.
    const created = await client.folders.create({ name: `${name} delete` });
    const remove = () => client.folders.delete(created.id);
    await remove();

    const error = await remove().catch((caught: unknown) => caught);

    assert.ok(error instanceof CostnativeError && error.isNotFound, String(error));
    assert.equal(error.code, "not_found");
  });

  it("names the field a refused command refused", async () => {
    // The command validator refuses a tag coverage above 100 percent under the detail "One or more
    // validation errors occurred", so only the field says what to change.
    const error = await client.costAlerts
      .create({ name, type: "tagCoverage", threshold: { percent: 101 } })
      .catch((caught: unknown) => caught);

    assert.ok(error instanceof CostnativeError, String(error));
    assert.ok(error.fieldErrors.some((entry) => entry.field === "threshold"), String(error));
    assert.match(error.message, /threshold: /);
  });
});

function toUnits(value: string): bigint {
  const [whole = "0", fraction = ""] = value.replace(/^-/, "").split(".");
  const units = BigInt(whole) * 100_000_000n + BigInt(fraction.padEnd(8, "0").slice(0, 8));
  return value.startsWith("-") ? -units : units;
}
