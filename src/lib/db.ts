import { getCloudflareContext } from "@opennextjs/cloudflare";

export type Lead = {
  id: number;
  createdAt: string;
  name: string;
  email: string;
  country: string;
  region: string;
  offer: string;
  quoteAmount: string;
  note: string;
  page: string;
};

export type PageStat = {
  page: string;
  views: number;
  ctaClicks: number;
  reservations: number;
};

export class StoreUnavailable extends Error {
  constructor() {
    super(
      "This form is not saving reservations yet. The database has not been connected. Please try again later.",
    );
    this.name = "StoreUnavailable";
  }
}

/** The methods this app uses from the D1 binding. */
interface WaitlistDatabase {
  prepare(query: string): WaitlistStatement;
}

interface WaitlistStatement {
  bind(...values: unknown[]): WaitlistStatement;
  first<T>(columnName?: string): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

declare global {
  interface CloudflareEnv {
    DB: WaitlistDatabase;
  }
}

type SqlRow = Record<string, unknown>;

export async function getDatabase(): Promise<WaitlistDatabase> {
  let env: CloudflareEnv;
  try {
    ({ env } = await getCloudflareContext({ async: true }));
  } catch {
    throw new StoreUnavailable();
  }
  if (!env.DB) throw new StoreUnavailable();
  return env.DB;
}

/** True when the Worker has the D1 binding from wrangler.jsonc. */
export async function storeConfigured() {
  try {
    await getDatabase();
    return true;
  } catch (error) {
    if (error instanceof StoreUnavailable) return false;
    throw error;
  }
}

function num(value: unknown) {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function str(value: unknown) {
  if (value instanceof Date) return value.toISOString();
  if (value == null) return "";
  return String(value);
}

export async function insertLead(input: Omit<Lead, "id" | "createdAt">) {
  const db = await getDatabase();
  const row = await db
    .prepare(
      `INSERT INTO leads (name, email, country, region, offer, quote_amount, note, page)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       RETURNING id`,
    )
    .bind(
      input.name,
      input.email,
      input.country,
      input.region,
      input.offer,
      input.quoteAmount,
      input.note,
      input.page,
    )
    .first<{ id: number }>();
  return num(row?.id);
}

export async function listLeads(): Promise<Lead[]> {
  const db = await getDatabase();
  const { results } = await db
    .prepare(
      `SELECT id, created_at, name, email, country, region, offer, quote_amount, note, page
       FROM leads
       ORDER BY id DESC`,
    )
    .all<SqlRow>();
  return results.map((row) => ({
    id: num(row.id),
    createdAt: str(row.created_at),
    name: str(row.name),
    email: str(row.email),
    country: str(row.country),
    region: str(row.region),
    offer: str(row.offer),
    quoteAmount: str(row.quote_amount),
    note: str(row.note),
    page: str(row.page),
  }));
}

export async function insertEvent(page: string, event: "view" | "cta_click", detail = "") {
  const db = await getDatabase();
  await db
    .prepare(`INSERT INTO events (page, event, detail) VALUES (?, ?, ?)`)
    .bind(page, event, detail)
    .run();
}

export async function getPageStats(pages: readonly string[]): Promise<PageStat[]> {
  const db = await getDatabase();
  const eventRows = await db
    .prepare(`SELECT page, event, COUNT(*) AS n FROM events GROUP BY page, event`)
    .all<SqlRow>();
  const leadRows = await db.prepare(`SELECT page, COUNT(*) AS n FROM leads GROUP BY page`).all<SqlRow>();

  const views = new Map<string, number>();
  const clicks = new Map<string, number>();
  const reservations = new Map<string, number>();

  for (const row of eventRows.results) {
    const page = str(row.page);
    const count = num(row.n);
    if (str(row.event) === "view") views.set(page, count);
    if (str(row.event) === "cta_click") clicks.set(page, count);
  }
  for (const row of leadRows.results) {
    reservations.set(str(row.page), num(row.n));
  }

  return pages.map((page) => ({
    page,
    views: views.get(page) ?? 0,
    ctaClicks: clicks.get(page) ?? 0,
    reservations: reservations.get(page) ?? 0,
  }));
}

export function leadsToCsv(leads: Lead[]) {
  const header = [
    "id",
    "created_at",
    "name",
    "email",
    "country",
    "region",
    "offer",
    "quote_amount",
    "note",
    "page",
  ];
  const lines = leads.map((lead) =>
    [
      lead.id,
      lead.createdAt,
      lead.name,
      lead.email,
      lead.country,
      lead.region,
      lead.offer,
      lead.quoteAmount,
      lead.note,
      lead.page,
    ]
      .map(csvCell)
      .join(","),
  );
  return `\uFEFF${header.join(",")}\n${lines.join("\n")}\n`;
}

function csvCell(value: string | number) {
  const text = String(value);
  if (/[",\n\r]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}
