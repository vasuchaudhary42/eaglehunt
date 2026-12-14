# db

PostgreSQL migrations (not written yet), in `migrations/`, as numbered pairs:
`00001_profiles.up.sql` and `00001_profiles.down.sql`. Every file must be safe to run twice
(`IF NOT EXISTS`, `ON CONFLICT DO NOTHING`). The tables are listed in `docs/ECOSYSTEM.md`, section 6.
