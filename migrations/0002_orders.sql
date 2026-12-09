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
);
