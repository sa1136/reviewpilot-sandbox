# api

FastAPI + SQLAlchemy 2.0 (sync sessions), Postgres 16. Migrations: Alembic in `alembic/`.

Deploys run `alembic upgrade head` against the primary, then roll the API pods (8 pods).
The nightly finance job calls `app.admin.reports.merchant_revenue_csv` at 02:00 UTC.
