import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "dsl_admin";
const FOURTEEN_DAYS = 60 * 60 * 24 * 14;

function secret() {
  return process.env.ADMIN_PASSWORD ?? "";
}

export function adminConfigured() {
  return secret().length >= 8;
}

export function passwordsMatch(input: string) {
  const expected = secret();
  const left = Buffer.from(input);
  const right = Buffer.from(expected);
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

export function signSession() {
  const expires = Date.now() + FOURTEEN_DAYS * 1000;
  const payload = `v1.${expires}`;
  const signature = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function sessionTokenValid(token: string | undefined) {
  if (!token || !adminConfigured()) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [version, expiresText, signature] = parts;
  if (version !== "v1" || !expiresText || !signature) return false;
  const payload = `${version}.${expiresText}`;
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url");
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return false;
  const expires = Number(expiresText);
  return Number.isFinite(expires) && expires > Date.now();
}

export async function hasAdminSession() {
  const jar = await cookies();
  return sessionTokenValid(jar.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: FOURTEEN_DAYS,
};
