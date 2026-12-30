import type { AnswerOf, CallInit, CallResult, InitArgument, PathWith } from "./client.ts";
import { OPERATIONS } from "./contract.ts";
import { CostnativeError } from "./errors.ts";
import type { Costnative } from "./resources.ts";
import type { paths } from "./schema.ts";

/** One page as every list answers it. */
interface Page<Item> {
  links: { next?: string | null };
  data: Item[];
}

type PageOf<Path extends PathWith<"get">> = Extract<AnswerOf<paths[Path]["get"]>, Page<unknown>>;

/** The path of every operation that answers a list page by page. */
export type ListPath = {
  [Path in PathWith<"get">]: [PageOf<Path>] extends [never] ? never : Path;
}[PathWith<"get">];

/** One item of the list at a path. */
export type ListItem<Path extends ListPath> = PageOf<Path>["data"][number];

/** What `client.GET` takes for the path. */
export type ListInit<Path extends ListPath> = CallInit<paths[Path]["get"]>;

const DATA_VERSION = "dataVersion";

/** A page of any list. */
export type AnyPage = Page<unknown> & { meta?: object };

/** Reads the page a query names. */
export type PageRead<Page> = (query: Record<string, unknown>) => Promise<Page>;

/** The query of the page after this one, undefined after the last one. */
function nextQuery(page: AnyPage, pinsData: boolean): URLSearchParams | undefined {
  // An empty page ends the list even when it links on, so a wrong link cannot keep it going.
  if (!page.links.next || page.data.length === 0) {
    return undefined;
  }
  const query = new URL(page.links.next).searchParams;
  const version = (page.meta as Record<string, unknown> | undefined)?.[DATA_VERSION];
  // The API's links carry the version only once a request sent it. Without it, a sync that lands between
  // two pages moves the rows, so that one repeats or is skipped.
  if (pinsData && typeof version === "string" && !query.has(DATA_VERSION)) {
    query.set(DATA_VERSION, version);
  }
  return query;
}

/** The pages of the list at a path, as `paginate` describes. */
export async function* pagesOf<One extends AnyPage>(
  path: string,
  read: PageRead<One>,
  asked: Record<string, unknown>,
): AsyncGenerator<One, void, undefined> {
  const { largestPage, pinsData = false } = OPERATIONS[`GET ${path}`] ?? {};
  let query = { ...asked };
  if (largestPage !== undefined) {
    query.limit ??= largestPage;
  }
  const followed = new Set<string>();
  while (true) {
    const page = await read(query);
    yield page;
    const next = nextQuery(page, pinsData);
    if (next === undefined) {
      return;
    }
    if (followed.has(next.toString())) {
      throw new CostnativeError(200, { detail: "the list links to a page it already answered, so it has no end" });
    }
    followed.add(next.toString());
    query = Object.fromEntries([...new Set(next.keys())].map((name) => [name, next.getAll(name)]));
  }
}

/**
 * Every item of the list at a path, following `links.next` page by page, for a path called without its name:
 *
 * ```ts
 * for await (const workspace of paginate(client, "/v1/workspaces")) { ... }
 * ```
 *
 * It asks for the largest pages the API serves unless the query names a `limit`, and reads every page of
 * cost data from the state the first one was read from. The next page is requested on the client's own
 * base URL with the link's query, so the token goes nowhere the client was not pointed.
 */
export async function* paginate<Path extends ListPath>(
  client: Costnative,
  path: Path,
  ...[init]: InitArgument<ListInit<Path>>
): AsyncGenerator<ListItem<Path>, void, undefined> {
  // GET's own types depend on the literal path, which is generic here; the signature above holds a
  // caller to the same ones.
  const read = client.GET as unknown as (path: Path, init: object) => Promise<CallResult<Page<ListItem<Path>>>>;
  const { params, ...options }: { params?: { query?: Record<string, unknown> } } = init ?? {};
  const pages = pagesOf(path, async (query) => (await read(path, { ...options, params: { ...params, query } })).data, {
    ...params?.query,
  });
  for await (const page of pages) {
    yield* page.data;
  }
}
