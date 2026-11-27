SET LOCAL lock_timeout = '5s';

CREATE TABLE tax_rates (
  account_id integer PRIMARY KEY REFERENCES accounts (id),
  basis_points integer NOT NULL CHECK (basis_points BETWEEN 0 AND 10000)
);

ALTER TABLE invoices ADD COLUMN tax_cents integer NOT NULL DEFAULT 0;
