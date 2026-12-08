import { cookies } from "next/headers";
import {
  SESSION_COOKIE,
  adminConfigured,
  passwordsMatch,
  sessionCookieOptions,
  signSession,
} from "@/lib/auth";
import { clientKey, rateLimit, readJson, sameOrigin } from "@/lib/http";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "That request was rejected." }, { status: 403 });
  }
  if (!rateLimit(`login:${clientKey(request)}`, 10, 15 * 60 * 1000)) {
    return Response.json({ error: "Too many attempts. Wait a few minutes." }, { status: 429 });
  }
  if (!adminConfigured()) {
    return Response.json(
      { error: "Set ADMIN_PASSWORD in the environment before using this page." },
      { status: 503 },
    );
  }

  const body = await readJson(request);
  const password = body && typeof body === "object" && typeof (body as { password?: unknown }).password === "string"
    ? (body as { password: string }).password
    : "";

  if (!passwordsMatch(password)) {
    return Response.json({ error: "That password does not match." }, { status: 401 });
  }

  const jar = await cookies();
  jar.set(SESSION_COOKIE, signSession(), sessionCookieOptions);
  return Response.json({ ok: true });
}
