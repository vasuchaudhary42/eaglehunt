# api

The EagleHunt API, live at `/api/*` on the same address as the site.

| File | Does |
|---|---|
| `app.mjs` | All routes: plain `Request` -> `Response`, takes `db.query(text, params)`. Runs on any host |
| `accounts.mjs` | Register, sign in, sessions, MPINs, the limits on guessing, and the admin's user list |
| `http.mjs` | The error type and the text checks both files use |
| `worker.mjs` | Cloudflare entry: Neon driver, secrets `DATABASE_URL` and `ACCESS_KEY` from the dashboard |
| `test.mjs` | Tests against a local PostgreSQL. It empties the tables, so it refuses any other host |

Run the tests: create a local database, apply every `db/migrations/*.up.sql` in order, then
`TEST_DATABASE_URL=postgres://you@127.0.0.1:5432/eaglehunt_test npm run test:api`.

Routes and the sync rule: `docs/ECOSYSTEM.md`, sections 5 and 6.
