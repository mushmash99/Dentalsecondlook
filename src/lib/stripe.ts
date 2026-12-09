import { stripeSecret, type CheckoutOfferId, checkoutOffers } from "@/lib/checkout";

const toleranceSeconds = 300;

export type CheckoutSession = {
  id: string;
  url: string | null;
  payment_status: string;
  customer_email: string | null;
  client_reference_id: string | null;
  metadata: { orderId?: string } | null;
  customer_details?: { email?: string | null } | null;
};

export async function createCheckoutSession(input: {
  orderId: string;
  offer: CheckoutOfferId;
  email: string;
  origin: string;
}) {
  const offer = checkoutOffers[input.offer];
  const body = new URLSearchParams();
  body.set("mode", "payment");
  body.set("customer_email", input.email);
  body.set("client_reference_id", input.orderId);
  body.set("metadata[orderId]", input.orderId);
  body.set("payment_intent_data[metadata][orderId]", input.orderId);
  body.set("success_url", `${input.origin}/order/success?session_id={CHECKOUT_SESSION_ID}`);
  body.set("cancel_url", `${input.origin}/order?offer=${input.offer}`);
  body.set("line_items[0][quantity]", "1");
  body.set("line_items[0][price_data][currency]", "usd");
  body.set("line_items[0][price_data][unit_amount]", String(offer.amountCents));
  body.set("line_items[0][price_data][product_data][name]", offer.productName);

  const payload = await stripeForm("POST", "https://api.stripe.com/v1/checkout/sessions", body);
  return payload as CheckoutSession;
}

export async function retrieveCheckoutSession(sessionId: string) {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  const payload = await stripeForm("GET", `https://api.stripe.com/v1/checkout/sessions/${sessionId}`);
  return payload as CheckoutSession;
}

async function stripeForm(method: "GET" | "POST", url: string, body?: URLSearchParams) {
  const secret = stripeSecret();
  if (!secret) throw new Error("Checkout is not configured.");
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${secret}`,
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body,
  });
  const payload = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
  if (!response.ok) {
    throw new Error(payload?.error?.message || "Stripe request failed.");
  }
  return payload;
}

export async function verifyStripeSignature(payload: string, header: string | null, secret: string) {
  if (!header || !secret) return false;
  let timestamp = "";
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const splitAt = part.indexOf("=");
    if (splitAt === -1) continue;
    const key = part.slice(0, splitAt).trim();
    const value = part.slice(splitAt + 1).trim();
    if (key === "t") timestamp = value;
    if (key === "v1" && value) signatures.push(value);
  }
  const seconds = Number(timestamp);
  if (!Number.isFinite(seconds) || signatures.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - seconds) > toleranceSeconds) return false;

  const expected = (await hmacHex(secret, `${timestamp}.${payload}`)).toLowerCase();
  return signatures.some((signature) => safeEqual(signature.toLowerCase(), expected));
}

async function hmacHex(secret: string, message: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function safeEqual(left: string, right: string) {
  const a = new TextEncoder().encode(left);
  const b = new TextEncoder().encode(right);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) diff |= a[index] ^ b[index];
  return diff === 0;
}
