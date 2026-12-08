import {
  isCountry,
  isOfferId,
  offers,
  quoteBands,
  trackedPages,
  type Country,
  type OfferId,
  type QuoteBand,
  type TrackedPage,
} from "@/config/site";

export type ReservationInput = {
  name: string;
  email: string;
  country: Country;
  region: string;
  offer: OfferId;
  quoteAmount: QuoteBand;
  note: string;
  page: TrackedPage;
};

export type TrackInput = {
  page: TrackedPage;
  event: "view" | "cta_click";
  detail: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseReservation(body: unknown): ReservationInput | "honeypot" | string {
  if (!body || typeof body !== "object") return "The form could not be read.";
  const record = body as Record<string, unknown>;
  if (typeof record.website === "string" && record.website.trim()) return "honeypot";

  const name = clean(record.name, 80);
  if (name.length < 2) return "Enter your name.";

  const email = clean(record.email, 120).toLowerCase();
  if (!emailPattern.test(email)) return "Enter a valid email address.";

  const country = clean(record.country, 60);
  if (!isCountry(country)) return "Choose the country you live in.";

  const region = clean(record.region, 80);

  const offer = clean(record.offer, 40);
  if (!isOfferId(offer)) return "Choose a review.";

  const quoteAmount = clean(record.quoteAmount, 40);
  if (!isListed(quoteAmount, quoteBands)) return "Choose an approximate quote amount.";

  const note = clean(record.note, 600);
  const page = clean(record.page, 40) || offers[offer].path;
  if (!isListed(page, trackedPages)) return "That page is not part of this test.";

  return { name, email, country, region, offer, quoteAmount, note, page };
}

export function parseTrack(body: unknown): TrackInput | string {
  if (!body || typeof body !== "object") return "The event could not be read.";
  const record = body as Record<string, unknown>;
  const page = clean(record.page, 40);
  const event = clean(record.event, 20);
  const detail = clean(record.detail, 80);
  if (!isListed(page, trackedPages)) return "Unknown page.";
  if (event !== "view" && event !== "cta_click") return "Unknown event.";
  if (detail && !isListed(detail, trackedPages)) return "Unknown detail.";
  return { page, event, detail };
}

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isListed<T extends string>(value: string, list: readonly T[]): value is T {
  return (list as readonly string[]).includes(value);
}
