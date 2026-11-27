CREATE TABLE invoice_payments (
  payment_id bigint PRIMARY KEY,
  invoice_id integer NOT NULL REFERENCES invoices (id),
  amount_cents integer NOT NULL
);
CREATE INDEX invoice_payments_invoice_id ON invoice_payments (invoice_id);
