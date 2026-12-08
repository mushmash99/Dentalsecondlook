import { insertLead, StoreUnavailable } from "@/lib/db";
import { clientKey, rateLimit, readJson, sameOrigin } from "@/lib/http";
import { parseReservation } from "@/lib/leads";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "That request was rejected." }, { status: 403 });
  }
  if (!rateLimit(`lead:${clientKey(request)}`, 8, 60 * 60 * 1000)) {
    return Response.json({ error: "Too many reservations from this network. Try again later." }, { status: 429 });
  }

  const parsed = parseReservation(await readJson(request));
  if (parsed === "honeypot") return Response.json({ ok: true });
  if (typeof parsed === "string") return Response.json({ error: parsed }, { status: 400 });

  try {
    await insertLead({
      name: parsed.name,
      email: parsed.email,
      country: parsed.country,
      region: parsed.region,
      offer: parsed.offer,
      quoteAmount: parsed.quoteAmount,
      note: parsed.note,
      page: parsed.page,
    });
  } catch (error) {
    if (error instanceof StoreUnavailable) {
      return Response.json({ error: error.message }, { status: 503 });
    }
    console.error(error);
    return Response.json({ error: "We could not save your reservation. Please try again." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
