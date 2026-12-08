import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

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

type Sql = NeonQueryFunction<false, false>;

const globalForStore = globalThis as unknown as {
  __dslSql?: Sql;
  __dslSchema?: Promise<void>;
};

/** Neon’s pooled URL is DATABASE_URL. POSTGRES_URL is accepted if that is empty. The neon() client uses HTTPS, which Cloudflare Workers can call. */
export function databaseUrl() {
  return process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
}

export function storeConfigured() {
  return databaseUrl().length > 0;
}

function sqlClient() {
  const url = databaseUrl();
  if (!url) return null;
  if (!globalForStore.__dslSql) globalForStore.__dslSql = neon(url);
  return globalForStore.__dslSql;
}

async function ready() {
  const sql = sqlClient();
  if (!sql) throw new StoreUnavailable();
  if (!globalForStore.__dslSchema) {
    globalForStore.__dslSchema = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS leads (
          id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          created_at timestamptz NOT NULL DEFAULT now(),
          name text NOT NULL,
          email text NOT NULL,
          country text NOT NULL,
          region text NOT NULL DEFAULT '',
          offer text NOT NULL,
          quote_amount text NOT NULL,
          note text NOT NULL DEFAULT '',
          page text NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS events (
          id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          created_at timestamptz NOT NULL DEFAULT now(),
          page text NOT NULL,
          event text NOT NULL,
          detail text NOT NULL DEFAULT ''
        )
      `;
    })().catch((error: unknown) => {
      globalForStore.__dslSchema = undefined;
      throw error;
    });
  }
  await globalForStore.__dslSchema;
  return sql;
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
  const sql = await ready();
  const rows = await sql`
    INSERT INTO leads (name, email, country, region, offer, quote_amount, note, page)
    VALUES (
      ${input.name},
      ${input.email},
      ${input.country},
      ${input.region},
      ${input.offer},
      ${input.quoteAmount},
      ${input.note},
      ${input.page}
    )
    RETURNING id
  `;
  return num(rows[0]?.id);
}

export async function listLeads(): Promise<Lead[]> {
  const sql = await ready();
  const rows = await sql`
    SELECT id, created_at, name, email, country, region, offer, quote_amount, note, page
    FROM leads
    ORDER BY id DESC
  `;
  return rows.map((row) => ({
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
  const sql = await ready();
  await sql`
    INSERT INTO events (page, event, detail)
    VALUES (${page}, ${event}, ${detail})
  `;
}

export async function getPageStats(pages: readonly string[]): Promise<PageStat[]> {
  const sql = await ready();
  const eventRows = await sql`SELECT page, event, COUNT(*) AS n FROM events GROUP BY page, event`;
  const leadRows = await sql`SELECT page, COUNT(*) AS n FROM leads GROUP BY page`;

  const views = new Map<string, number>();
  const clicks = new Map<string, number>();
  const reservations = new Map<string, number>();

  for (const row of eventRows) {
    const page = str(row.page);
    const count = num(row.n);
    if (str(row.event) === "view") views.set(page, count);
    if (str(row.event) === "cta_click") clicks.set(page, count);
  }
  for (const row of leadRows) {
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
