import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import { verifyWebhook, WEBHOOK_TOLERANCE_SECONDS, WebhookVerificationError } from "../src/index.ts";

interface Vector {
  name: string;
  secretPrefix?: string;
  secret: string;
  body: string;
  headers: Record<string, string>;
  now: number;
  valid: boolean;
  error?: string;
}

// The Go SDK's vectors (testdata/webhook-vectors.json in costnative-go), copied here
// unchanged: the Python client and the n8n trigger verify the same cases. A case's secret is its
// secretPrefix and secret joined, as the file never holds a whole whsec_ secret (its _comment says why).
const vectors = JSON.parse(readFileSync(new URL("./webhook-vectors.json", import.meta.url), "utf8")) as {
  toleranceSeconds: number;
  cases: Vector[];
};
for (const c of vectors.cases) c.secret = (c.secretPrefix ?? "") + c.secret;
const SECRET = `whsec_${Buffer.alloc(32, 1).toString("base64")}`;
const at = (seconds: number) => new Date(seconds * 1000);
const SIGNED_AT = 1795000000;
/** Verifies `body` as a delivery Costnative signed with `secret` at {@link SIGNED_AT}. */
const verifySigned = (body: string, secret: string) => {
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const signature = createHmac("sha256", key).update(`msg.${SIGNED_AT}.${body}`).digest("base64");
  const headers = { "webhook-id": "msg", "webhook-timestamp": String(SIGNED_AT), "webhook-signature": `v1,${signature}` };
  return verifyWebhook(body, headers, secret, { now: at(SIGNED_AT) });
};
const refusal = (call: Promise<unknown>) =>
  call.then(
    () => assert.fail("verified"),
    (error: unknown) => {
      assert.ok(error instanceof WebhookVerificationError, String(error));
      return error.code;
    },
  );
const libraryForm = () => {
  const found = vectors.cases.find((c) => c.name === "a secret in the library form, keyed by its decoded bytes");
  assert.ok(found);
  return found;
};

describe("verifyWebhook", () => {
  it("accepts or refuses each shared vector as it states", async () => {
    assert.equal(vectors.toleranceSeconds, WEBHOOK_TOLERANCE_SECONDS);
    for (const c of vectors.cases) {
      const call = verifyWebhook(new TextEncoder().encode(c.body), c.headers, c.secret, { now: at(c.now) });
      if (c.valid) {
        assert.equal(typeof (await call), "object", c.name);
      } else {
        assert.equal(await refusal(call), c.error, c.name);
      }
    }
  });

  it("returns the delivery's envelope, from a string body and a Headers object alike", async () => {
    const c = libraryForm();
    const event = await verifyWebhook(c.body, new Headers(c.headers), c.secret, { now: at(c.now) });
    assert.equal(event.type, "budget_alert");
    assert.equal(event.deliveryId, c.headers["webhook-id"]);
    assert.equal(event.data.budgetId, "bud_7Lm2Qx9Rt4Vw6Yz8Ab1Cd3");
    assert.equal(event.notificationChannelId, "app_3hT8kQ2mN5pR7vX9zB1cD4");
  });

  it("reads a repeated header as its first value, as Node gives it", async () => {
    const c = libraryForm();
    const headers = { ...c.headers, "webhook-signature": [c.headers["webhook-signature"] ?? "", "v1,AAAA"] };
    const event = await verifyWebhook(c.body, headers, c.secret, { now: at(c.now) });
    assert.equal(event.type, "budget_alert");
  });

  it("refuses a signature that is not base64 or not a whole HMAC", async () => {
    const c = libraryForm();
    const headers = { ...c.headers, "webhook-signature": "v1,!!!! v1,AAAA" };
    assert.equal(await refusal(verifyWebhook(c.body, headers, c.secret, { now: at(c.now) })), "signature_mismatch");
  });

  it("returns the event id a delivery carries", async () => {
    const body = '{"type":"budget_alert","deliveryId":"delivery-1","eventId":"evt_fioMX0Gdg0um4nHE2LMPlQ","data":{}}';
    const event = await verifySigned(body, SECRET);
    assert.equal(event.eventId, "evt_fioMX0Gdg0um4nHE2LMPlQ");
  });

  it("returns the links an event carries", async () => {
    const body =
      '{"type":"budget_alert","isTest":true,"data":{},"links":{"console":"https://app.costnative.com/budgets/bud_1",' +
      '"api":"https://api.costnative.com/v1/budgets/bud_1"}}';
    const event = await verifySigned(body, SECRET);
    assert.deepEqual(event.links, {
      console: "https://app.costnative.com/budgets/bud_1",
      api: "https://api.costnative.com/v1/budgets/bud_1",
    });
    assert.equal(event.isTest, true);
  });

  it("refuses a signed body that is no event", async () => {
    for (const body of ["[]", "null", "not json"]) {
      assert.equal(await refusal(verifySigned(body, SECRET)), "invalid_body", body);
    }
  });

  it("checks the timestamp against the current time by default", async () => {
    const headers = { "webhook-id": "msg", "webhook-timestamp": "1", "webhook-signature": "v1,AAAA" };
    assert.equal(await refusal(verifyWebhook("{}", headers, SECRET)), "timestamp_out_of_tolerance");
  });
});

describe("a webhook secret", () => {
  const withKey = (bytes: number) => `whsec_${Buffer.alloc(bytes, 7).toString("base64")}`;
  const accepts = async (secret: string) => {
    await verifySigned("{}", secret);
  };

  it("is whsec_ and the padded base64 of 24 to 64 bytes", async () => {
    for (const bytes of [24, 32, 64]) {
      await accepts(withKey(bytes));
    }
  });

  it("in any other form is refused as the wrong secret, not as a wrong signature", async () => {
    const whole = withKey(32);
    const others = {
      "too short": withKey(23),
      "too long": withKey(65),
      "no prefix": whole.slice("whsec_".length),
      "only the prefix": "whsec_",
      "no padding": whole.replace(/=+$/, ""),
      "url-safe": `whsec_${Buffer.alloc(32, 0xff).toString("base64").replaceAll("/", "_")}`,
      "a line break behind it": `${whole}\n`,
      "text of one's own": "my receiver's own secret",
      "nothing": "",
    };
    for (const [name, secret] of Object.entries(others)) {
      assert.equal(await refusal(accepts(secret)), "invalid_secret", name);
    }
  });
});
