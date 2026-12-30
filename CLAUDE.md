# Interview Hunt

The product is called **Interview Hunt** since 2026-12-30 (before: EagleHunt). The web address, the Worker, the repo, the skill and the saved keys (`eh.*`) keep the old name on purpose: changing them would cut off installed apps and saved progress.

A personal study space for interview preparation. AI writes the courses; the owner studies from them on the web and on the phone (installed from the browser). Today it holds three courses: DSA (19 topics, 337 problems, each explained, tested and animated), Python (21 chapters of notes in two tracks) and English for your career (144 lessons in 24 units; all are written; plus the Sounds, Speaking and Writing books). More courses are added later, each in its own folder, built the same way.

The web app is static (no build step, works offline) and lives in `web/`. Everything runs on free plans: a Cloudflare Worker serves `web/` as static assets at https://eaglehunt.vasuchaudhary42.workers.dev (deployed on every push to `main`), the same Worker runs the API (`api/`) at `/api/*`, Neon holds PostgreSQL. Design: `docs/ECOSYSTEM.md`.

## Layout

| Path | Holds |
|---|---|
| `web/` | Everything served to browsers and packed into the apps. The only folder ever served |
| `web/index.html` | Home: the list of courses with progress. Also sends old DSA links (`#p-…`, `#t-…`) to the DSA course |
| `web/courses/registry.js` | The list of courses and every file each one serves. Home, `sw.js` and the checks read it |
| `web/courses/<id>/` | One course: its own `index.html`, its content, its `check.js`. DSA's rules: `dsa-course` skill; Python's: `course-python` skill; English's: `course-english` skill |
| `web/core/` | Shared by every course: `style.css`, `fonts/`, `icons/`, `heat.js` (the activity calendar on the Progress pages), `push.js` (only switches the old daily reminder off; the owner removed it on 2026-12-30), `sync.js` (progress across devices; a course opts in with a `sync` entry in the registry and calls `EH.sync.touched(key)` after saving) |
| `web/login.html`, `web/account.html`, `web/admin.html` | Sign in and create an account; the learner's own page (name, MPIN, devices, export, sign out); the admin's page to add, edit and block users |
| `web/core/course.css` | The frame of a course page (top bar, phone tabs, overview, path), used by DSA and Python |
| `web/core/pages.css`, `web/core/shell.js` | The look, top bar and MPIN boxes of home and those three pages |
| `web/core/account.js` | Who is signed in, and whose data is in this browser. Loaded before `sync.js` on every page |
| `web/sw.js` | Offline cache: the core files plus every file in the registry, each with a fingerprint, so a browser takes a new version only as a whole |
| `api/app.mjs` | The API: plain Request -> Response, takes `db.query(text, params)`, so it runs on any host |
| `api/accounts.mjs` | Accounts: register, sign in, sessions, 4-digit MPINs, limits on guessing, the admin's user list |
| `api/push.mjs` | Web Push (RFC 8291 encryption, RFC 8292 VAPID) with WebCrypto only; the daily reminder used it (removed from the pages on 2026-12-30) |
| `api/worker.mjs`, `wrangler.jsonc` | The Cloudflare Worker: `web/` as static files, `/api/*` to the API with Neon. Also the every-30-minute schedule for reminders. Secrets `DATABASE_URL`, `ACCESS_KEY`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` live on Cloudflare only (never change `ACCESS_KEY`: every MPIN is protected with it) (`tools/setup-push.mjs` makes the VAPID pair) |
| `api/dev-server.mjs` | Local run of the site and API on a local PostgreSQL; `localhost` and `127.0.0.1` act as two devices. `npm run dev:hot` adds `--hot`: pages reload when a file under `web/` changes, and the offline cache is switched off |
| `api/test.mjs` | API tests against a local PostgreSQL (`TEST_DATABASE_URL=... npm run test:api`); refuses any non-local host |
| `db/migrations/` | PostgreSQL migrations, `NNNNN_name.up.sql` / `.down.sql` |
| `mobile/` | No app is built: the installed website is the phone app (see its README) |
| `tools/check.js` | Runs every course's check plus the registry check |
| `docs/ECOSYSTEM.md` | The design: parts, layout, free hosting, database, API, plan |

## Rules

1. No build step. Plain HTML, CSS and JavaScript.
2. Each course is its own page and loads only its own scripts, so courses cannot break each other.
3. Run `node tools/check.js` before every commit. It must end with "All green." After an API or migration change, also run `api/test.mjs` on a local database.
4. A new file a course serves goes into its registry entry; the check fails otherwise.
5. Any change to a served file needs a `VERSION` bump in `web/sw.js`, then `node tools/stamp.js` (it writes the fingerprint of every offline file into `sw.js`; the check fails when it was forgotten).
6. Plain, simple English. Short sentences, common words. No Hindi.
7. Content in our own words. Never copy from LeetCode, books or other courses.
8. The code or answer shown to the learner is the one the check ran.
9. Never push to `main` or merge without asking: that publishes the site. Feature branches may be pushed.
10. Course content never goes into the database; it stays in files. The database holds only what a learner did.
11. Database migrations are numbered up/down pairs in `db/migrations/`, and every one must be safe to run twice.
12. Stay on free plans. Anything that would cost money is the owner's decision, asked first.
13. Secrets (the Neon connection string, the access key) never go into the repo, chat or a command line Claude runs. The owner sets them in the Cloudflare dashboard.
14. One theme: every colour, the type and the corners come from the variables in `web/core/style.css` (the note at its top says what each is for). No page sets its own colours, gradients or shadows.

Load the `eaglehunt` skill before changing the repo structure or adding a course; load the course's own skill (`dsa-course`, `course-python`, `course-english`) before changing its content.
