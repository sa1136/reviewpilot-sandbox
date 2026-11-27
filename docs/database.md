# Production database notes

Postgres 16. Sizes from `pg_stat_user_tables` on 2026-11-01.

## api database

| Table | Rows (approx.) | Notes |
|---|---|---|
| merchants | 40k | |
| customers | 9.1M | |
| orders | 22M | about 15k a day; large merchants have 100k+ orders |
| order_items | 70M | |
| payments | 20M | |
| events | 810M | audit trail, 90 day retention; ids issued so far: about 1.93 billion |

Peak write rate on `events`: about 2,500 inserts a second.

## billing database

| Table | Rows (approx.) | Notes |
|---|---|---|
| accounts | 61k | about 58k active |
| prices | 300 | |
| usage_events | 1.1B | one row per metered API call batch |
| invoices | 9M | |
| invoice_lines | 60M | |
