# billing

TypeScript service: plans and entitlements, usage, invoices. Postgres 16 (its own database),
Prisma client. Schema changes are plain SQL files in `db/migrations`, applied by `npm run
migrate` in the deploy pipeline before the new containers start. Each file runs in its own
transaction unless it starts with `-- migrate: no-transaction`.

- API: `src/api` (Express)
- Monthly invoicing: a queue worker calls `closeAccountMonth` once per account
- Weekly usage digest: `sendUsageDigests`, Mondays 08:00 UTC (cron)
- `src/consumers`: reads the api's `payments` Redis stream (consumer group `billing`)

Invoice lines are only ever created together with their invoice (nested create).
