import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import pg from "pg";

const DIR = join(import.meta.dirname, "migrations");
const NO_TRANSACTION = "-- migrate: no-transaction";

/** Apply db/migrations/*.sql in name order. Each file runs in its own transaction, unless its
 * first line is `-- migrate: no-transaction` (needed for CREATE INDEX CONCURRENTLY). */
export async function migrate(url: string): Promise<void> {
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  await client.query("CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())");
  const done = new Set((await client.query("SELECT name FROM schema_migrations")).rows.map((r) => r.name));
  for (const name of readdirSync(DIR).filter((f) => f.endsWith(".sql")).sort()) {
    if (done.has(name)) continue;
    const sql = readFileSync(join(DIR, name), "utf8");
    if (sql.startsWith(NO_TRANSACTION)) {
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [name]);
    } else {
      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [name]);
        await client.query("COMMIT");
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      }
    }
    console.log("applied", name);
  }
  await client.end();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await migrate(process.env.BILLING_DATABASE_URL!);
}
