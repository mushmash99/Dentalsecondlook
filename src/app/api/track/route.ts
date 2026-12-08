import { insertEvent, storeConfigured } from "@/lib/db";
import { clientKey, rateLimit, readJson, sameOrigin } from "@/lib/http";
import { parseTrack } from "@/lib/leads";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Rejected." }, { status: 403 });
  }
  if (!rateLimit(`track:${clientKey(request)}`, 600, 10 * 60 * 1000)) {
    return Response.json({ ok: true });
  }

  const parsed = parseTrack(await readJson(request));
  if (typeof parsed === "string") return Response.json({ error: parsed }, { status: 400 });
  if (!(await storeConfigured())) return Response.json({ ok: true, stored: false });

  try {
    await insertEvent(parsed.page, parsed.event, parsed.detail);
  } catch (error) {
    console.error(error);
  }
  return Response.json({ ok: true });
}
