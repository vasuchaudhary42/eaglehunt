# db

PostgreSQL migrations in `migrations/`, as numbered pairs: `00001_init.up.sql` and `00001_init.down.sql`.
Every file is safe to run twice (`IF NOT EXISTS`, `ON CONFLICT DO NOTHING`, `DROP ... IF EXISTS`).

Apply one (the owner runs this; the connection string is a secret):

    psql "<Neon connection string>" -v ON_ERROR_STOP=1 -f db/migrations/00001_init.up.sql

The tables and why each exists: `docs/ECOSYSTEM.md`, section 5.
