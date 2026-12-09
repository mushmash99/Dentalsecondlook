import { markOrderPaid, markOrderRefunded } from "@/lib/orders";
import { verifyStripeSignature } from "@/lib/stripe";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  if (!secret) {
    return Response.json({ error: "Webhook secret is not configured." }, { status: 500 });
  }

  const payload = await request.text();
  const valid = await verifyStripeSignature(payload, request.headers.get("stripe-signature"), secret);
  if (!valid) return Response.json({ error: "Invalid signature." }, { status: 400 });

  let event: { type?: string; data?: { object?: Record<string, unknown> } };
  try {
    event = JSON.parse(payload) as typeof event;
  } catch {
    return Response.json({ error: "The event could not be read." }, { status: 400 });
  }

  const object = event.data?.object ?? {};
  try {
    if (event.type === "checkout.session.completed" && object.payment_status === "paid") {
      const orderId = metadataOrderId(object) || text(object.client_reference_id);
      if (orderId) await markOrderPaid(orderId, text(object.id));
    }
    if (event.type === "charge.refunded") {
      const orderId = metadataOrderId(object);
      if (orderId) await markOrderRefunded(orderId);
    }
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The order could not be updated." }, { status: 500 });
  }

  return Response.json({ received: true });
}

function metadataOrderId(object: Record<string, unknown>) {
  const metadata = object.metadata;
  if (!metadata || typeof metadata !== "object") return "";
  const orderId = (metadata as { orderId?: unknown }).orderId;
  return typeof orderId === "string" ? orderId : "";
}

function text(value: unknown) {
  return typeof value === "string" ? value : "";
}
