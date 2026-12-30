/**
 * How far `webhook-timestamp` may be from now, either way, before a delivery is refused as a
 * replay: the five minutes the Standard Webhooks libraries hold to.
 */
export const WEBHOOK_TOLERANCE_SECONDS = 300;

const ID_HEADER = "webhook-id";
const TIMESTAMP_HEADER = "webhook-timestamp";
const SIGNATURE_HEADER = "webhook-signature";
const SECRET_PREFIX = "whsec_";
const SIGNATURE_V1 = "v1,";
// The form the Standard Webhooks libraries decode a secret from: standard base64 with its padding.
const PADDED_BASE64 = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
const MIN_KEY_BYTES = 24;
const MAX_KEY_BYTES = 64;
const WHOLE_SECONDS = /^-?[0-9]+$/;

/** Why {@link verifyWebhook} refused a delivery. */
export type WebhookVerificationErrorCode =
  /** The secret is not a webhook secret: `whsec_` and the padded base64 of 24 to 64 bytes. */
  | "invalid_secret"
  /** The request carries no `webhook-signature`. */
  | "missing_signature"
  /** `webhook-signature` came without `webhook-id` or `webhook-timestamp`. */
  | "missing_header"
  /** `webhook-timestamp` is not whole Unix seconds. */
  | "invalid_timestamp"
  /** `webhook-timestamp` is more than the tolerance from now. */
  | "timestamp_out_of_tolerance"
  /** No signature matches the secret, or the body was changed. */
  | "signature_mismatch"
  /** The signature matched, but the body is not a JSON object. */
  | "invalid_body";

/** A delivery {@link verifyWebhook} refused; `code` says why. */
export class WebhookVerificationError extends Error {
  readonly code: WebhookVerificationErrorCode;

  constructor(code: WebhookVerificationErrorCode, message: string) {
    super(`costnative webhook: ${message}`);
    this.name = "WebhookVerificationError";
    this.code = code;
  }
}

/**
 * Where a delivery's event opens: `console`, its page in the Costnative console, and `api`, the
 * Public API route that reads its object, `null` where no route does.
 */
export interface WebhookLinks {
  console: string;
  api: string | null;
}

/**
 * The body of a webhook delivery. `data` holds the event's own fields, which depend on
 * `type`, as the webhooks page documents for each type.
 */
export interface WebhookEvent {
  type: string;
  schemaVersion: number;
  subject: string;
  content: string;
  htmlContent: string;
  timestamp: string;
  notificationChannelId: string;
  deliveryId: string | null;
  /** The stored event, which every delivery of it carries; null for a test send and a scheduled report. */
  eventId: string | null;
  occurredAt: string;
  /** True for a test send, which no event caused, such as a channel test. */
  isTest: boolean;
  data: Record<string, unknown>;
  links: WebhookLinks;
}

/** The request headers: a `Headers`, or a plain object such as Node's `IncomingHttpHeaders`. */
export type WebhookHeaders = Headers | Record<string, string | string[] | undefined>;

export interface VerifyWebhookOptions {
  /** The receiver's clock; the current time unless given. */
  now?: Date;
}

/**
 * Checks that a webhook delivery came from Costnative and returns its body.
 *
 * Pass the request body exactly as received, before any JSON parsing, the request's headers, and
 * the webhook's signing secret as Costnative showed it. Every signature `webhook-signature`
 * carries is checked, so a delivery signed during a secret rotation verifies with either secret,
 * and one whose `webhook-timestamp` is more than {@link WEBHOOK_TOLERANCE_SECONDS} from now is
 * refused.
 *
 * @throws {WebhookVerificationError} the delivery is not one Costnative signed with this secret.
 */
export async function verifyWebhook(
  body: string | Uint8Array,
  headers: WebhookHeaders,
  secret: string,
  options: VerifyWebhookOptions = {},
): Promise<WebhookEvent> {
  const raw = typeof body === "string" ? new TextEncoder().encode(body) : body;
  const header = reader(headers);
  await verifySignature(raw, header, secret, options.now ?? new Date());
  let event: unknown;
  try {
    event = JSON.parse(new TextDecoder().decode(raw));
  } catch (error) {
    throw new WebhookVerificationError("invalid_body", `the body is not a webhook event: ${String(error)}`);
  }
  if (typeof event !== "object" || event === null || Array.isArray(event)) {
    throw new WebhookVerificationError("invalid_body", "the body is not a webhook event");
  }
  return event as WebhookEvent;
}

/** The key `webhook-signature` is signed with: the bytes the secret holds. */
function signingKey(secret: string): Uint8Array {
  const key = secret.startsWith(SECRET_PREFIX) ? base64Bytes(secret.slice(SECRET_PREFIX.length)) : undefined;
  if (key === undefined || key.length < MIN_KEY_BYTES || key.length > MAX_KEY_BYTES) {
    // A mistyped secret would otherwise read as a delivery someone forged.
    throw new WebhookVerificationError(
      "invalid_secret",
      "not a webhook secret; pass it as Costnative showed it, whsec_ and the padded base64 of 24 to 64 bytes",
    );
  }
  return key;
}

async function verifySignature(body: Uint8Array, header: (name: string) => string, secret: string, now: Date) {
  const key = signingKey(secret);
  const signatures = header(SIGNATURE_HEADER);
  if (signatures === "") {
    throw new WebhookVerificationError("missing_signature", "the request carries no webhook-signature");
  }

  const id = header(ID_HEADER);
  const timestamp = header(TIMESTAMP_HEADER);
  if (id === "" || timestamp === "") {
    throw new WebhookVerificationError("missing_header", "webhook-signature came without webhook-id or webhook-timestamp");
  }
  // Unix seconds are 64 bits, as the other clients read them; a longer number is no timestamp.
  if (!WHOLE_SECONDS.test(timestamp) || BigInt.asIntN(64, BigInt(timestamp)) !== BigInt(timestamp)) {
    throw new WebhookVerificationError("invalid_timestamp", "webhook-timestamp is not whole Unix seconds");
  }
  if (Math.abs(now.getTime() / 1000 - Number(timestamp)) > WEBHOOK_TOLERANCE_SECONDS) {
    throw new WebhookVerificationError("timestamp_out_of_tolerance", "webhook-timestamp is too far from now");
  }

  const expected = await hmac(key, concat(new TextEncoder().encode(`${id}.${timestamp}.`), body));
  for (const entry of signatures.split(/\s+/)) {
    if (!entry.startsWith(SIGNATURE_V1)) {
      continue;
    }
    const actual = base64Bytes(entry.slice(SIGNATURE_V1.length));
    if (actual !== undefined && equal(actual, expected)) {
      return;
    }
  }
  throw new WebhookVerificationError("signature_mismatch", "no signature matches the secret");
}

/** A case-insensitive header lookup over either header form; a repeated header reads as its first value. */
function reader(headers: WebhookHeaders): (name: string) => string {
  if (headers instanceof Headers) {
    return (name) => headers.get(name) ?? "";
  }
  const lowered = new Map(Object.entries(headers).map(([name, value]) => [name.toLowerCase(), value]));
  return (name) => {
    const value = lowered.get(name);
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
}

async function hmac(key: Uint8Array, message: Uint8Array): Promise<Uint8Array> {
  const imported = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", imported, message));
}

function concat(first: Uint8Array, second: Uint8Array): Uint8Array {
  const joined = new Uint8Array(first.length + second.length);
  joined.set(first);
  joined.set(second, first.length);
  return joined;
}

function base64Bytes(encoded: string): Uint8Array | undefined {
  if (!PADDED_BASE64.test(encoded)) {
    return undefined;
  }
  return Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
}

/** Compares in time that depends on the length alone, which is public: an HMAC's is fixed. */
function equal(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let difference = 0;
  for (let i = 0; i < a.length; i++) {
    difference |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return difference === 0;
}
