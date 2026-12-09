import { getDatabase } from "@/lib/db";

export type OrderStatus = "pending" | "paid" | "refunded";

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  offer: string;
  amountCents: number;
  currency: string;
  name: string;
  email: string;
  country: string;
  quoteAmount: string;
  notes: string;
  fileKeys: string[];
  stripeSessionId: string;
  paidAt: string;
};

const createOrdersTable = `
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'refunded')),
  offer TEXT NOT NULL,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'usd',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  country TEXT NOT NULL,
  quote_amount TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  file_keys TEXT NOT NULL DEFAULT '[]',
  stripe_session_id TEXT,
  paid_at TEXT
)
`;

let ready: Promise<void> | undefined;

async function ensureOrders() {
  if (!ready) {
    ready = (async () => {
      const db = await getDatabase();
      await db.prepare(createOrdersTable).run();
    })().catch((error: unknown) => {
      ready = undefined;
      throw error;
    });
  }
  await ready;
}

function keys(value: unknown) {
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

function text(value: unknown) {
  return value == null ? "" : String(value);
}

function rowToOrder(row: Record<string, unknown>): Order {
  const status = text(row.status);
  return {
    id: text(row.id),
    createdAt: text(row.created_at),
    status: status === "paid" || status === "refunded" ? status : "pending",
    offer: text(row.offer),
    amountCents: Number(row.amount_cents) || 0,
    currency: text(row.currency) || "usd",
    name: text(row.name),
    email: text(row.email),
    country: text(row.country),
    quoteAmount: text(row.quote_amount),
    notes: text(row.notes),
    fileKeys: keys(row.file_keys),
    stripeSessionId: text(row.stripe_session_id),
    paidAt: text(row.paid_at),
  };
}

export async function insertOrder(input: {
  id: string;
  offer: string;
  amountCents: number;
  name: string;
  email: string;
  country: string;
  quoteAmount: string;
  notes: string;
  fileKeys: string[];
}) {
  await ensureOrders();
  const db = await getDatabase();
  await db
    .prepare(
      `INSERT INTO orders (id, status, offer, amount_cents, currency, name, email, country, quote_amount, notes, file_keys)
       VALUES (?, 'pending', ?, ?, 'usd', ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      input.id,
      input.offer,
      input.amountCents,
      input.name,
      input.email,
      input.country,
      input.quoteAmount,
      input.notes,
      JSON.stringify(input.fileKeys),
    )
    .run();
}

export async function attachStripeSession(id: string, sessionId: string) {
  await ensureOrders();
  const db = await getDatabase();
  await db.prepare(`UPDATE orders SET stripe_session_id = ? WHERE id = ?`).bind(sessionId, id).run();
}

export async function markOrderPaid(id: string, sessionId = "") {
  await ensureOrders();
  const db = await getDatabase();
  const paidAt = new Date().toISOString();
  await db
    .prepare(
      `UPDATE orders
       SET status = 'paid',
           paid_at = COALESCE(paid_at, ?),
           stripe_session_id = COALESCE(NULLIF(?, ''), stripe_session_id)
       WHERE id = ? AND status = 'pending'`,
    )
    .bind(paidAt, sessionId, id)
    .run();
}

export async function markOrderRefunded(id: string) {
  await ensureOrders();
  const db = await getDatabase();
  await db.prepare(`UPDATE orders SET status = 'refunded' WHERE id = ?`).bind(id).run();
}

export async function listOrders(): Promise<Order[]> {
  await ensureOrders();
  const db = await getDatabase();
  const { results } = await db
    .prepare(
      `SELECT id, created_at, status, offer, amount_cents, currency, name, email, country, quote_amount, notes, file_keys, stripe_session_id, paid_at
       FROM orders
       ORDER BY created_at DESC, id DESC`,
    )
    .all<Record<string, unknown>>();
  return results.map(rowToOrder);
}

export async function orderOwnsFile(key: string) {
  const orders = await listOrders();
  return orders.some((order) => order.fileKeys.includes(key));
}

export function ordersToCsv(orders: Order[]) {
  const header = [
    "id",
    "created_at",
    "status",
    "offer",
    "amount_cents",
    "currency",
    "name",
    "email",
    "country",
    "quote_amount",
    "notes",
    "file_keys",
    "stripe_session_id",
    "paid_at",
  ];
  const lines = orders.map((order) =>
    [
      order.id,
      order.createdAt,
      order.status,
      order.offer,
      order.amountCents,
      order.currency,
      order.name,
      order.email,
      order.country,
      order.quoteAmount,
      order.notes,
      order.fileKeys.join(" "),
      order.stripeSessionId,
      order.paidAt,
    ]
      .map(csvCell)
      .join(","),
  );
  return `\uFEFF${header.join(",")}\n${lines.join("\n")}\n`;
}

function csvCell(value: string | number) {
  const textValue = String(value);
  if (/[",\n\r]/.test(textValue)) return `"${textValue.replaceAll('"', '""')}"`;
  return textValue;
}
