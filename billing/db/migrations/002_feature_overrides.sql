CREATE TABLE feature_overrides (
  account_id integer NOT NULL REFERENCES accounts (id),
  feature text NOT NULL,
  enabled boolean NOT NULL,
  PRIMARY KEY (account_id, feature)
);
