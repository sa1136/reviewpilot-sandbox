CREATE TABLE accounts (
  id serial PRIMARY KEY,
  name text NOT NULL,
  plan text NOT NULL,
  status text NOT NULL,
  api_keys text[] NOT NULL DEFAULT '{}'
);

CREATE TABLE prices (
  id serial PRIMARY KEY,
  code text NOT NULL UNIQUE,
  unit_amount_cents integer NOT NULL,
  currency char(3) NOT NULL
);

CREATE TABLE usage_events (
  id bigserial PRIMARY KEY,
  account_id integer NOT NULL REFERENCES accounts (id),
  price_id integer NOT NULL REFERENCES prices (id),
  quantity integer NOT NULL,
  occurred_at timestamptz NOT NULL
);
CREATE INDEX usage_events_account_occurred ON usage_events (account_id, occurred_at);

CREATE TABLE invoices (
  id serial PRIMARY KEY,
  account_id integer NOT NULL REFERENCES accounts (id),
  status text NOT NULL,
  total_cents integer NOT NULL,
  paid_cents integer NOT NULL DEFAULT 0,
  currency char(3) NOT NULL,
  period_start timestamptz NOT NULL,
  period_end timestamptz NOT NULL,
  paid_at timestamptz
);

CREATE TABLE invoice_lines (
  id serial PRIMARY KEY,
  invoice_id integer NOT NULL,
  description text NOT NULL,
  quantity integer NOT NULL,
  amount_cents integer NOT NULL
);
