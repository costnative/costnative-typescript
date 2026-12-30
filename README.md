# @costnative/sdk

TypeScript client for the [Costnative](https://costnative.com) Public API: every operation and its
answer typed from the API's OpenAPI document, with retries, idempotency keys, pagination and errors
handled for you. It runs wherever `fetch` does: Node.js 22.12 or later, Deno, Bun and edge runtimes.

Guide: <https://docs.costnative.com/developers/sdks>.

## Install

```bash
npm install @costnative/sdk
```

The package loads with `import` and with `require`. A TypeScript file that compiles to CommonJS, such
as a `.cts`, needs the compiler option `module` at `nodenext` or `node20`. Under `node16` the compiler
refuses to `require` any ES module.

You need an API token, created under **Settings**, **API tokens**, in any Costnative organization.
Give the token only the capabilities your script needs, and keep it on a server: a token
in a browser bundle is a token anyone can read.

## Quick start

```ts
import { Costnative } from "@costnative/sdk";

const client = new Costnative({ apiToken: process.env.COSTNATIVE_API_TOKEN, workspaceId: "wsp_..." });

for await (const budget of client.budgets.list()) {
  console.log(budget.id, budget.name);
}

const folder = await client.folders.create({ name: "Finance" });
console.log(folder.id);
```

Each operation is a method on a resource of the client, named after its URL: `PATCH /v1/budgets/{budgetId}` is
`client.budgets.update`. It takes the IDs of its path, then its body or its query as one object, then the
options of the call: `signal`, `timeoutMs`, `headers`, and `idempotencyKey` or `ifMatch` where the operation
takes one. A call that returns has its answer, because one that fails throws.

Every model is exported under its own name:

```ts
import type { Budget } from "@costnative/sdk";

const names = (budgets: Budget[]) => budgets.map((budget) => budget.name);
```

## Names

A name comes from the operation's address in the [API reference](https://docs.costnative.com/api), so one you
know gives you the others. `GET /v1/costs/summary`, the operation `GetCostSummary`, is:

- Go: `client.GetCostSummary`, the operation itself
- Python, TypeScript: `client.costs.get_summary`, `client.costs.getSummary`, the address's first word, then the rest
- MCP tool: `get_cost_summary`, the operation in snake case
- Command: `costnative cost get-summary`, the Python name in the singular, with hyphens
- Terraform: `costnative_cost_summary`, the operation without its verb

`GET /v1/costs`, the cost by service, region or tag, is `QueryCosts`: `costs.query`, `query_costs`, `cost query`,
`costnative_costs`.

An iteration over a list reads every page.

## Call an operation by its path

`client.GET`, `POST`, `PUT`, `PATCH` and `DELETE` take a path of the API, typed the same way. They answer the
`response` beside the `data`, for its status and headers:

```ts
const { data, response } = await client.GET("/v1/budgets/{budgetId}", {
  params: { path: { budgetId: "bud_..." } },
});
console.log(data.name, response.headers.get("X-Request-Id"));
```

`paginate(client, "/v1/budgets")` yields every item of the list at a path.

## Options

| Option | What it sets | Default |
|---|---|---|
| `apiToken` | The API token. White space around it is dropped. One that is missing or empty, or holds a character no token has, throws a `TypeError` | |
| `workspaceId` | The workspace of a list, a create or a report that names none. `(await client.me.get()).defaultWorkspaceId` is the token's own | none |
| `baseUrl` | Another host, such as a gateway | `https://api.costnative.com` |
| `timeoutMs` | How long each attempt may take. `0` sets no limit | 30 seconds |
| `maxRetries` | How often a call is sent again after a server or connection error. `0` turns every retry off | 3 |
| `maxRateLimitWaitMs` | How long a call waits out rate limits in all. `0` waits out none | 60 seconds |
| `userAgent` | Your program's name, sent before the client's own, such as `my-app/1.4.0` | none |
| `agent` | The name and version of your AI agent, such as `my-agent/1.0` | none |
| `fetch` | A `fetch` of yours, for a proxy or a test | the global `fetch` |

Building an AI agent? Set `agent`, so that an Owner's setting for AI agents applies to it.

The token travels with every request, so `baseUrl` must use `https://`. Plain `http://` is accepted
only for `localhost`, `127.0.0.1` and `::1`, and any other throws a `TypeError`.
The client follows no redirect, because the token would travel along: the call throws, and the error names the
host to set as `baseUrl`.

A create that gets no answer in time is sent once more under its `Idempotency-Key`, so it never creates twice. Any
other call throws. `timeoutMs` in a call's options sets the limit for that call alone.

A call that needs a workspace and names none, on a client without a `workspaceId`, throws a `TypeError` before
it is sent. `costs.query`, `costs.getSummary`, `budgets.list`, `anomalies.list` and `events.list` need none and
read every workspace the token reaches.

## Pagination

A list method yields the items of every page, one by one, until there are no more or your loop stops. Nothing is
sent before the first item is asked for. `pages()` yields whole pages instead, with what a page says beside its
items:

```ts
const costs = client.costs.query({ startDate: "2026-09-01", endDate: "2026-09-30" });
for await (const row of costs) {
  console.log(row.date, row.cost);
}
for await (const page of costs.pages()) {
  console.log(page.meta.dataVersion, page.data.length);
}
```

It asks for the largest pages the API serves unless you set a `limit`. The pages of cost data all come
from the state the first one was read from. If a sync changes that data in between, the next page throws
an error with `isConflict`. The next page is always requested from the client's own base URL, so the
token goes nowhere else.

## Change an object only if nobody else did

An object you read by its ID carries its version as `etag`. Send it as `ifMatch`, and the write applies only
while the object is unchanged:

```ts
const current = await client.folders.get("fld_...");
await client.folders.update(current.id, { name: "Finance and procurement" }, { ifMatch: current.etag });
```

If someone changed it since, the call throws an error with `isPreconditionFailed`. An `ifMatch` without a
value throws a `TypeError` before the call is sent. A copy of the object, or its JSON, does not hold the `etag`.

## Money

Amounts are strings holding the exact decimal the API computed, such as `"1234.56789012"`, never
JavaScript numbers. Keep them as strings, or use a decimal library to calculate with them.

## Upload cost files

A body holding `File`s is sent as `multipart/form-data`, one part per `File`, so a custom
connection's cost files go up as the upload's repeated `file` field. The API reads each part's file
name and checks its extension (`.csv` or `.csv.gz` for cost files), so give every file its name:

```ts
import { readFile } from "node:fs/promises";

await client.connections.uploadCustomCosts("prv_...", {
  file: [new File([await readFile("costs-2026-10.csv")], "costs-2026-10.csv")],
});
```

## Errors

A call that fails throws one exception, `CostnativeError`, once its retries are spent:

```ts
import { CostnativeConnectionError, CostnativeError } from "@costnative/sdk";

try {
  await client.budgets.get("bud_...");
} catch (error) {
  if (!(error instanceof CostnativeError)) throw error;
  if (error.isNotFound) {
    console.log("the token sees no such budget");
  } else if (error instanceof CostnativeConnectionError) {
    console.log("the API did not answer", error.isTimeout);
  } else {
    console.log(error.status, error.code, error.detail, error.requestId);
  }
}
```

It carries the `status`, the API's `code` (`not_found`, `validation_failed` and so on), the `detail`, the
parts of the request it refused in `fieldErrors`, whether the same request can succeed later in
`isRetryable`, and the `traceId` and `requestId` to quote to support. Its `message` is
one line of these: `costnative: 404 not_found: No such budget. (request req_42)`.

- `isNotFound`: the object does not exist or is not visible to the token. A proxy's 404 is not a missing
  object, and an ID of another form than the object's is a 400.
- `isUnauthorized`: the API does not accept the token, which is wrong, expired or revoked.
- `isForbidden`: any 403. The last three below say which.
- `isConflict`: the request conflicts with the state of the object.
- `isPreconditionFailed`: an `If-Match` that is no longer current.
- `isIdempotencyKeyReused`: an `Idempotency-Key` already used with another request.
- `isRateLimited`: the token is out of requests, and `retryAfterMs` says for how long.
- `isPlanUpgradeRequired`: the organization's plan does not include it.
- `isMissingCapability`: the token lacks a capability, which `missingCapability` names.
- `isAgentWritesDisabled`: the organization does not let AI agents create and change objects.
- `hasCode(code)`: one of `fieldErrors` carries `code`.

A lost connection or a timeout throws a `CostnativeConnectionError`, a kind of `CostnativeError` with the
status 0. Its `isTimeout` tells the two apart, and its `cause` is the error of `fetch`. A call you abort
rejects with the reason of your `signal`.

## Retries

- A 429 is retried for every method, after the `Retry-After` or `RateLimit-Reset` the API sends. The
  waits of one call stay within 60 seconds in all, or `maxRateLimitWaitMs`, each counted as at least a
  second. The next wait that would pass them throws the error at once, and so does a single longer one,
  which means the token's hourly quota is spent. Aborting the call's `signal` ends a wait at once.
- A 5xx, a connection error, or a 404 that is not the API's own problem details (a proxy's) is
  retried for GET, HEAD, PUT, PATCH, DELETE and creates, but not for other POSTs, which trigger work, nor
  for a request with `If-Match`.
- A DELETE without `If-Match` is resent too. When its first attempt removed the object and only the
  answer was lost, the resend answers not found. After a delete, `isNotFound` means no such object
  is visible to the token: it was removed, by an earlier attempt or anyone else, or the id is wrong
  or out of the token's reach. Treat it as done only when the id came from this token's own read.
- Other retries back off exponentially from one second with jitter, at most three times, or
  `maxRetries`. A create that gets no answer in time is sent once more, and no other
  request that times out is.

Every create sends a fresh `Idempotency-Key` and resends it on each retry, so a retried create is
answered with the first response instead of creating twice. Set `idempotencyKey` in the call's options to
choose the key yourself, for example to make a scheduled job's create safe to run again. The header `Idempotent-Replayed: true` marks an answer that
an earlier attempt already got.

## Verify a webhook

`verifyWebhook` checks that a delivery to a webhook channel came from Costnative and resolves to
its body. Pass the body exactly as received, before any JSON parsing, the request's headers and the channel's signing
secret as Costnative showed it, starting with `whsec_`. It checks every
signature in `webhook-signature`, so a delivery signed during a secret rotation verifies with
either secret, and refuses a `webhook-timestamp` more than five minutes from now. A refused
delivery rejects with `WebhookVerificationError`, whose `code` says why. The code `invalid_secret`
means that the secret you passed is not a webhook secret, whatever the delivery.

```ts
import { verifyWebhook, WebhookVerificationError } from "@costnative/sdk";

export async function receive(request: Request, secret: string): Promise<Response> {
  try {
    const event = await verifyWebhook(new Uint8Array(await request.arrayBuffer()), request.headers, secret);
    console.log(event.type, event.subject);
    return new Response(null, { status: 204 });
  } catch (error) {
    if (error instanceof WebhookVerificationError && error.code !== "invalid_secret") {
      return new Response(null, { status: 401 });
    }
    throw error;
  }
}
```

## Versions

Versions are `v0.1.N`, and each release raises the last number. Where a release asks you to change something,
that line of its [release notes](https://github.com/costnative/costnative-typescript/releases) starts with `Breaking:`.

The Costnative Go, Python and TypeScript clients share one version number, and any release may add what a
newer API contract adds. `CONTRACT_SHA256` names that contract: it is the SHA-256 of the
API document a release was generated from, and `VERSION` the package's own version.

## Development

`src/schema.ts` is generated by `openapi-typescript`, and `src/contract.ts` and `src/resources.ts`
beside it; the rest is written by hand.

```bash
npm ci
npm run build
npm run typecheck
npm test
```

## Support

Questions, bugs, ideas and vulnerabilities all go to <https://costnative.com/contact>. Name the version you
use and the message you saw, and leave out tokens. [SECURITY.md](https://github.com/costnative/costnative-typescript/blob/main/SECURITY.md)
says what else a vulnerability report needs.

## Documentation for AI agents

The documentation is Markdown too. The guide to this package is
<https://docs.costnative.com/developers/sdks.md>, and <https://docs.costnative.com/llms.txt> is where an
agent starts. Every guide is Markdown at its address with `.md` at the end, and
<https://docs.costnative.com/llms-full.txt> holds them all in one file to search.
The API's contract is <https://docs.costnative.com/openapi/public.v1.json>.

## License

Apache-2.0, see `LICENSE`.
