import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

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

type SqlValue = string | number | bigint | null | Uint8Array;

const globalForDb = globalThis as unknown as { __fairplanDb?: DatabaseSync };

function databasePath() {
  const dir = process.env.DATA_DIR
    ? path.resolve(process.env.DATA_DIR)
    : path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, "fairplan.sqlite");
}

export function getDb() {
  if (!globalForDb.__fairplanDb) {
    const db = new DatabaseSync(databasePath());
    db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA busy_timeout = 3000;
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY,
        created_at TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        country TEXT NOT NULL,
        region TEXT NOT NULL DEFAULT '',
        offer TEXT NOT NULL,
        quote_amount TEXT NOT NULL,
        note TEXT NOT NULL DEFAULT '',
        page TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY,
        created_at TEXT NOT NULL,
        page TEXT NOT NULL,
        event TEXT NOT NULL,
        detail TEXT NOT NULL DEFAULT ''
      );
    `);
    globalForDb.__fairplanDb = db;
  }
  return globalForDb.__fairplanDb;
}

function num(value: SqlValue | undefined) {
  if (typeof value === "bigint") return Number(value);
  if (typeof value === "number") return value;
  return 0;
}

function str(value: SqlValue | undefined) {
  return value == null ? "" : String(value);
}

export function insertLead(input: Omit<Lead, "id" | "createdAt">) {
  const result = getDb()
    .prepare(
      `INSERT INTO leads (created_at, name, email, country, region, offer, quote_amount, note, page)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      new Date().toISOString(),
      input.name,
      input.email,
      input.country,
      input.region,
      input.offer,
      input.quoteAmount,
      input.note,
      input.page,
    );
  return num(result.lastInsertRowid);
}

export function listLeads(): Lead[] {
  const rows = getDb()
    .prepare(
      `SELECT id, created_at, name, email, country, region, offer, quote_amount, note, page
       FROM leads ORDER BY id DESC`,
    )
    .all();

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

export function insertEvent(page: string, event: "view" | "cta_click", detail = "") {
  getDb()
    .prepare(`INSERT INTO events (created_at, page, event, detail) VALUES (?, ?, ?, ?)`)
    .run(new Date().toISOString(), page, event, detail);
}

export function getPageStats(pages: readonly string[]): PageStat[] {
  const eventRows = getDb()
    .prepare(`SELECT page, event, COUNT(*) AS n FROM events GROUP BY page, event`)
    .all();
  const leadRows = getDb().prepare(`SELECT page, COUNT(*) AS n FROM leads GROUP BY page`).all();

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
