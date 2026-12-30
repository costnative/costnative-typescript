// The two functions the docs show for sending one call's usage, from a provider's recorded answer to
// the item the API receives.
//
// The usage fields are the providers' own: OpenAI's input figure includes the tokens read from and
// written to the cache, Anthropic's leaves both out, and either of Anthropic's two can be null.
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { Costnative } from "../src/index.ts";
import { FakeApi, json } from "./fake-api.ts";

type OpenAiAnswer = {
  model: string;
  usage: {
    input_tokens: number;
    input_tokens_details: { cached_tokens: number; cache_write_tokens?: number };
    output_tokens: number;
  };
};

async function sendOpenAiUsage(client: Costnative, { model, usage }: OpenAiAnswer, customerId: string) {
  const { cached_tokens: read, cache_write_tokens: written = 0 } = usage.input_tokens_details;
  const item = {
    usedAt: new Date().toISOString(),
    modelProvider: "openai",
    model,
    // OpenAI's input figure includes the tokens read from and written to the cache.
    inputTokens: usage.input_tokens - read - written,
    outputTokens: usage.output_tokens,
    cacheReadTokens: read,
    cacheWriteTokens: written,
    customerId,
  };
  await client.aiUsage.send({ items: [item] });
}

type AnthropicAnswer = {
  model: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
    cache_read_input_tokens: number | null;
    cache_creation_input_tokens: number | null;
  };
};

async function sendAnthropicUsage(client: Costnative, { model, usage }: AnthropicAnswer, customerId: string) {
  const item = {
    usedAt: new Date().toISOString(),
    modelProvider: "anthropic",
    model,
    inputTokens: usage.input_tokens,
    outputTokens: usage.output_tokens,
    cacheReadTokens: usage.cache_read_input_tokens ?? 0,
    cacheWriteTokens: usage.cache_creation_input_tokens ?? 0,
    customerId,
  };
  await client.aiUsage.send({ items: [item] });
}

const openAiAnswer = {
  id: "resp_1",
  object: "response",
  created_at: 1797984000,
  model: "gpt-5.6-sol",
  usage: {
    input_tokens: 12000,
    input_tokens_details: { cached_tokens: 4000, cache_write_tokens: 7000 },
    output_tokens: 350,
    output_tokens_details: { reasoning_tokens: 120 },
    total_tokens: 12350,
  },
};

const anthropicAnswer = {
  id: "msg_1",
  type: "message",
  model: "claude-sonnet-4-5-20250929",
  usage: {
    input_tokens: 1000,
    cache_creation_input_tokens: 7000,
    cache_read_input_tokens: 4000,
    output_tokens: 350,
  },
};

/** The one item the API received, whose instant is checked here because each call takes its own. */
async function sent(send: (client: Costnative) => Promise<void>): Promise<Record<string, unknown>> {
  const api = new FakeApi(json(200, { countedItemCount: 1, tooOldItemCount: 0, tooFarAheadItemCount: 0, pastDayLimitItemCount: 0 }));
  const before = Date.now();
  await send(api.client());

  const request = api.requests[0];
  assert.ok(request);
  assert.equal(new URL(request.url).pathname, "/v1/ai-usage");
  const { items } = (await request.json()) as { items: [{ usedAt: string }] };
  const { usedAt, ...item } = items[0];
  assert.equal(items.length, 1);
  assert.ok(Date.parse(usedAt) >= before && Date.parse(usedAt) <= Date.now());
  return item;
}

describe("the usage of one call, as the docs send it", () => {
  it("leaves the cache out of OpenAI's input figure, which counts it", async () => {
    assert.deepEqual(await sent((client) => sendOpenAiUsage(client, openAiAnswer, "acc_42")), {
      modelProvider: "openai",
      model: "gpt-5.6-sol",
      inputTokens: 1000,
      outputTokens: 350,
      cacheReadTokens: 4000,
      cacheWriteTokens: 7000,
      customerId: "acc_42",
    });
  });

  it("sends no cache writes for an OpenAI answer that leaves them out", async () => {
    const usage = { ...openAiAnswer.usage, input_tokens_details: { cached_tokens: 4000 } };

    const item = await sent((client) => sendOpenAiUsage(client, { ...openAiAnswer, usage }, "acc_42"));

    assert.deepEqual([item.inputTokens, item.cacheReadTokens, item.cacheWriteTokens], [8000, 4000, 0]);
  });

  it("takes Anthropic's figures as they are, which state the cache beside the input", async () => {
    assert.deepEqual(await sent((client) => sendAnthropicUsage(client, anthropicAnswer, "acc_42")), {
      modelProvider: "anthropic",
      model: "claude-sonnet-4-5-20250929",
      inputTokens: 1000,
      outputTokens: 350,
      cacheReadTokens: 4000,
      cacheWriteTokens: 7000,
      customerId: "acc_42",
    });
  });

  it("sends zeros for an Anthropic answer without a cache", async () => {
    const usage = { ...anthropicAnswer.usage, cache_read_input_tokens: null, cache_creation_input_tokens: null };

    const item = await sent((client) => sendAnthropicUsage(client, { ...anthropicAnswer, usage }, "acc_42"));

    assert.deepEqual([item.inputTokens, item.cacheReadTokens, item.cacheWriteTokens], [1000, 0, 0]);
  });
});
