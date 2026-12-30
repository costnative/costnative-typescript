import type { CallResult, PathClient } from "./client.ts";
import { type AnyPage, type PageRead, pagesOf } from "./paginate.ts";
import type { operations } from "./schema.ts";

/** What every call takes beside what it sends. */
export interface RequestOptions {
  /** Ends the call, its waits between retries included. */
  signal?: AbortSignal;
  /** Milliseconds each attempt may take, in place of the client's `timeoutMs`. 0 sets no limit. */
  timeoutMs?: number;
  /** Headers to send beside the client's own. */
  headers?: Record<string, string>;
}

export interface CreateOptions extends RequestOptions {
  /** Names this call, so that running it again answers what the first run created. Each call has its own unless set. */
  idempotencyKey?: string;
}

export interface VersionOptions extends RequestOptions {
  /** The `etag` of the object. The call then applies only while it is unchanged. Given without a value, the call is refused. */
  ifMatch?: string | undefined;
}

/** An object with the version it was read at, for `ifMatch`. A copy or the JSON of it does not hold the version. */
export type Versioned<Answer> = Answer & { readonly etag?: string };

/** The query of an operation. */
export type Query<Id extends keyof operations> = NonNullable<operations[Id]["parameters"]["query"]>;

/** A list, read as it is looped over: nothing is sent before its first item is asked for, and each loop reads it anew. */
export class List<Page extends AnyPage> implements AsyncIterable<Page["data"][number]> {
  readonly #read: () => AsyncGenerator<Page, void, undefined>;

  constructor(read: () => AsyncGenerator<Page, void, undefined>) {
    this.#read = read;
  }

  /** The list page by page, for what a page says beside its items. */
  pages(): AsyncGenerator<Page, void, undefined> {
    return this.#read();
  }

  async *[Symbol.asyncIterator](): AsyncGenerator<Page["data"][number], void, undefined> {
    for await (const page of this.#read()) {
      yield* page.data as Page["data"][number][];
    }
  }
}

interface Sent {
  ids?: Record<string, string>;
  query?: object;
  body?: object;
  options?: (CreateOptions & VersionOptions) | undefined;
}

type Verb = keyof PathClient;
type AnyCall = (path: string, init: object) => Promise<CallResult<unknown>>;

function initOf({ ids = {}, query = {}, body, options = {} }: Sent): object {
  const { idempotencyKey, ...rest } = options;
  const header: Record<string, unknown> = {};
  if (idempotencyKey !== undefined) {
    header["Idempotency-Key"] = idempotencyKey;
  }
  // Read from what the caller wrote: a version it names and does not have is refused, never left out.
  if ("ifMatch" in rest) {
    header["If-Match"] = rest.ifMatch;
    delete rest.ifMatch;
  }
  return { ...rest, params: { path: ids, query, header }, ...(body && { body }) };
}

/** The calls of one resource, which the generated classes name. The underscores keep its own apart from every name of an operation. */
export class Resource {
  readonly #client: PathClient;

  constructor(client: PathClient) {
    this.#client = client;
  }

  // The generated methods hold a caller to each operation, which no code generic over all of them can restate.
  #call(verb: Verb, path: string, sent: Sent): Promise<CallResult<unknown>> {
    return (this.#client[verb] as unknown as AnyCall)(path, initOf(sent));
  }

  protected async _send<Answer>(verb: Verb, path: string, sent: Sent): Promise<Answer> {
    return (await this.#call(verb, path, sent)).data as Answer;
  }

  protected async _sendVersioned<Answer extends object>(verb: Verb, path: string, sent: Sent): Promise<Versioned<Answer>> {
    const { data, response } = await this.#call(verb, path, sent);
    const value = response.headers.get("ETag") ?? undefined;
    // Not enumerable, or an object that is read, changed and sent back would carry a field the API refuses.
    return Object.defineProperty(data as Answer, "etag", { value, enumerable: false }) as Versioned<Answer>;
  }

  protected _list<Page extends AnyPage>(path: string, { query, ...sent }: Sent): List<Page> {
    const read: PageRead<Page> = async (next) => (await this.#call("GET", path, { ...sent, query: next })).data as Page;
    return new List(() => pagesOf(path, read, { ...query }));
  }
}
