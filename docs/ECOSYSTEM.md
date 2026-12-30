# EagleHunt: design

Updated 2026-12-30. Rule: everything runs on free plans, for the owner and the users who register.

## 1. What it is

A personal study space for interview preparation. You name a subject, AI builds a full course, and you study from the website or your phone, with one progress record.

Today: three courses, **data structures and algorithms** (19 topics, 345 problems, each explained, tested and animated), **Python for JavaScript developers** (21 chapters of notes in two tracks, added 2026-12-16 from the owner's own notes) and **English for your career** (144 speaking lessons in 24 units, started 2026-12-17; all 144 lessons (three stages) are written, with three books: Sounds, Speaking and Writing). Later: more courses, progress saved in PostgreSQL, and the app on Android and iOS.

## 2. The parts, all free

| Part | Choice | Why |
|---|---|---|
| **Web app** | Static HTML, CSS and JavaScript in `web/` | Already built. No build step. Works offline |
| **Hosting** | A Cloudflare Worker serving `web/` as static assets, free plan | Live at https://eaglehunt.vasuchaudhary42.workers.dev. Free HTTPS, works with a private GitHub repo, deploys on every push to `main` |
| **API** | The same Worker answers `/api/*`, free plan | No server to run or pay for; same address as the site, so no cross-site setup |
| **Database** | Neon PostgreSQL, free plan | Real PostgreSQL. Its compute sleeps when idle and wakes on the next request; the data stays |
| **Android** | The website installed from Chrome; later, if wanted, a Capacitor APK installed directly | No store account needed |
| **iPhone** | The website installed from Safari (Add to Home Screen) | Free. Works offline. Native apps on iPhone need a paid Apple account, so they are left out |

Costs nothing: no card for Cloudflare or Neon on the free plans, and the free `*.workers.dev` address replaces a paid domain. Static files cost no Worker requests; only `/api/*` calls count.

Free plans have limits. The data here is tiny (a few MB after years of use), and the request counts are far below the limits. The limits and terms can change: check them when you sign up.

## 3. Repository layout

```
eaglehunt/
├── web/                      The site, served as-is (the Worker's static assets)
│   ├── index.html            Home: courses and progress
│   ├── manifest.webmanifest  App name and icons, so phones can install it
│   ├── sw.js                 Offline cache (core + every file in the registry)
│   ├── core/                 Shared look, fonts, icons, sync.js (progress across devices); later review.js
│   └── courses/
│       ├── registry.js       The list of courses and the files each serves
│       ├── dsa/              The DSA course (page, content, check.js)
│       ├── python/           The Python course (page, notes/*.md, md.js renderer, check.js)
│       └── english/          The English course (page, js/engine.js rules, js/weeks/wNN.js lessons, check.js)
├── api/                      The API: app.mjs (plain Request -> Response), worker.mjs (Cloudflare + Neon), test.mjs, dev-server.mjs (local run)
├── db/migrations/            PostgreSQL migrations: numbered up/down SQL files
├── wrangler.jsonc            The Worker: web/ as static files, /api/* to api/worker.mjs
├── package.json              The Neon driver; wrangler and postgres for local runs and tests
├── mobile/                   (optional, later) Capacitor project for an Android APK
├── tools/check.js            Checks every course and the registry; also the Cloudflare build command
├── tools/setup-push.mjs      One-time reminder set-up: table, keys stored as Worker secrets
├── docs/ECOSYSTEM.md         This file
├── .claude/skills/           eaglehunt (repo and recipes), dsa-course (DSA contract), course-python (Python notes), course-english (English lessons)
└── CLAUDE.md
```

Why this shape:

- **Only `web/` is served.** API code, migrations and notes are never public.
- **`web/` has no build step.** Cloudflare publishes it as it is; a Capacitor app would copy it as it is.
- **The API logic in `api/` uses only standard `Request` and `Response`.** It runs on Cloudflare today and on any Node.js server later, so you are not locked in.
- **Courses stay self-contained** under `web/courses/<id>/`: one folder and one registry line per new course.

## 4. Phones

- **Install the website itself** (free, both phones): the home page shows an **Install** button where the browser offers one (Chrome, Edge, Android), and the Add to Home Screen steps on iPhone. Installed, it runs full screen and offline.
- **Daily reminder** (removed from the pages on 2026-12-30 at the owner's request; the server part is still there, unused; built 2026-12-16): one notification at a time you pick, only on days with reviews due; tapping it opens Today. The Worker's schedule runs every 30 minutes (`wrangler.jsonc` triggers) and sends Web Push (`api/push.mjs`: RFC 8291 encryption, RFC 8292 VAPID signing, WebCrypto only, checked byte for byte against the RFC's worked example). One-time set-up: `tools/setup-push.mjs`. On iPhone, reminders work only in the installed app (iOS 16.4+).
- **No Android APK**: decided 2026-12-16. The installed website already has full screen, offline use and notifications on Android, so an APK adds a build toolchain and nothing for the user. Revisit only if something the installed site cannot do is needed.
- **No iPhone native app**: TestFlight and the App Store need a paid Apple Developer account.
- **Data on the phone**: kept on the device and synced. iOS may clear a web app's storage when space is short; the server copy is the backup, and the app asks the browser to keep its storage (`navigator.storage.persist`).

## 5. Database

**Accounts since 2026-12-30** (the owner's decision; from 2026-12-26 until then there was one user and no login). Anyone may register with name, phone, email and a 4-digit MPIN. The admin (the owner) adds users on `/admin.html`; the server makes their MPIN and shows it once. Sign-in is phone or email plus MPIN. Every row of study data belongs to one profile, and every query carries the id of the signed-in learner.

- **The MPIN is never stored as text.** `profiles.mpin_hash` is an HMAC-SHA-256 with `ACCESS_KEY`, a secret that lives only on Cloudflare. **Never change `ACCESS_KEY`**: every MPIN would stop working. Nobody can look an MPIN up; the admin can only make a new one, which signs that user out everywhere.
- **Four digits are few**, so guessing is limited on the server: 5 wrong tries lock the account for 15 minutes, 10 for an hour, 15 for a day. One network address gets 60 sign-in tries and 10 new accounts an hour. MPINs such as 1111 and 1234 are refused.
- **A session** is a random token kept by the browser; the table holds only its SHA-256.
- **Blocked, not deleted**: a blocked user cannot sign in, and the data stays.
- **Phone and email are not verified**: a code by SMS costs money.
- **The admin's own MPIN** is set with a one-time link from `bash db/apply.sh`; `bash db/apply.sh --admin` makes a new link when it is forgotten.

Every table carries `course`, so a new course needs no new table.

| Table | Holds | Used for |
|---|---|---|
| `profiles` | name, phone, email, role (user or admin), blocked or not, who added it, the protected MPIN, target interview date, daily goal | sign-in, the admin page, countdown, daily target |
| `sessions` (00005) | per signed-in device: the token's fingerprint, last used, end date | staying signed in |
| `auth_limits` (00005) | wrong tries per account and per network address (as a fingerprint) | stops MPIN guessing |
| `unit_progress` | per unit: status (open, started, solved), first done, next review, and `state`: the device's full record (review stage, hints used, solution seen, confidence ...) | spaced reviews; what you did alone |
| `attempts` | per try: date, minutes, result (alone, with hints, saw solution, gave up), mode | speed and success per topic |
| `practice_rounds` | timed rounds: method chosen, right or not, solved, seconds | methods you mistake under time pressure |
| `answers` | quiz, drill and predict answers: right or not | weak ideas |
| `notes` | your text per unit | mistake log |
| `push_subscriptions` (00002) | per device with reminders on: push address and keys, local hour, time-zone offset, last day checked | the daily reminder |
| `daily_activity` (a view) | per day: units done, reviews, minutes, rounds, answers; worked out from the three event tables, so it never disagrees with them | streak, on pace or not |

Columns that are queried (status, dates) are real columns; the rest of a unit's record is `state` (JSON), so the app can add a field without a migration. Every row also has `changed_at`, the server's clock, which a pull reads; `updated_at` is the device's clock, which decides the newer change.

Migrations are numbered up/down pairs (`00001_init`), run with `psql` from your laptop, and every file is safe to run twice (`IF NOT EXISTS`, `ON CONFLICT DO NOTHING`).

**Backups**: Neon keeps a short restore window on the free plan. For your own copy, the API gets an export route, and the home page's Export button saves everything as one JSON file.

## 6. API

| Route | Does |
|---|---|
| `GET /api/health` | no sign-in needed: whether the secret and the database are set up |
| `POST /api/register`, `POST /api/login`, `POST /api/logout` | a new account; sign in with phone or email and MPIN; end this session |
| `POST /api/setup` | the admin account, with the one-time code from `db/apply.sh` |
| `POST /api/mpin` | change the own MPIN (the old one is needed) |
| `GET /api/sessions`, `POST /api/sessions/<id>/end` | the own signed-in devices; sign one out |
| `GET, POST /api/admin/users`, `GET, PATCH /api/admin/users/<id>`, `POST /api/admin/users/<id>/mpin` | admin only: figures, list, filter and search; add; one user with the ids of finished units (never notes or answers); edit or block; make a new MPIN |
| `GET /api/me`, `PATCH /api/me` | the profile, its goal and target date |
| `GET /api/sync?since=…` | everything changed since the last sync |
| `POST /api/sync` | the device's changes |
| `GET /api/vocab?v=` | every English word (`vocab_sets`, `vocab_words`), or `same` when `v` is the newest version; see `db/README.md` |
| `GET /api/export` | all your data as JSON |
| `GET /api/push/key`, `POST /api/push/subscribe`, `POST /api/push/unsubscribe`, `POST /api/push/test` | the daily reminder: the server's public key, turn on or off for this device, send a test now |
| `POST /api/speech` | the English course's word check: a recording (base64) in, the words a speech model heard out, with a time for each word. Nothing is stored. It uses Cloudflare Workers AI (`ai` binding in `wrangler.jsonc`, model `@cf/openai/whisper-large-v3-turbo`) on the free daily allowance: 10,000 units a day, about 47 a minute of audio; over that it answers 429 and the page says so |

Every route except health, register, login, setup and vocab needs a session, sent as `Authorization: Bearer <token>`. A pull re-reads 2 minutes before `since`, so a row saved during the last pull is not missed; merging is safe to repeat.

**In the app** (`web/core/sync.js`): each course's registry entry names the saved keys to sync (`sync.state`: one record per unit; `sync.events`: a list that only grows) and how to turn them into rows. Pages call `EH.sync.touched(key)` after saving. The home page shows the sync state; `/account.html` has the name, MPIN, devices, Export and Sign out. `web/core/account.js` keeps the token and knows whose data is in the browser: signing out sends what is left and clears it, and data that could not be sent is set aside until that learner signs in again. A device's very first sync sends its units with time 0, so where both sides have a unit the online copy wins. Event ids are made from the event's content, so resending never duplicates. Settings (theme, filters) stay per device.

**Study features (DSA, phase 4)** are computed on the device from synced data, so they work offline: spaced reviews (a solved problem returns after 1, 3, 7, 14, 30 days; five clean reviews = mastered; needing help restarts at 1 day), Today (reviews due, then new problems up to a daily goal; streak), Readiness (share of core problems held; weak spots = reviews needing help or overdue, or wrong technique in interview mode), and the mistake log (a note per problem). The solve and review log syncs as `attempts`, notes as `notes`.

**Sync rule**: the app always writes to the device first, so it works offline and never waits for the database to wake up. In the background it sends changes and fetches the server's. When both changed the same unit, the newer change wins. Attempts, answers and practice rounds are only ever added, so they never conflict.

## 7. The quality bar for courses

DSA is the reference. The full table and the step-by-step recipe for a new course are in `.claude/skills/eaglehunt/SKILL.md`. In short, every course needs method cards, a page per unit (statement in our own words, three hints, solution, traps, follow-up), a worked example shown step by step with a "predict first" question, timed practice with the method hidden, and a machine check for every answer a machine can check.

## 8. Plan

| Phase | Work | Who | Size |
|---|---|---|---|
| 0 | Repo layout, new private GitHub repo | done | |
| 1 | Cloudflare Worker connected to the repo, serving `web/` | done 2026-12-15 | |
| 2 | Neon project, first migration, the API in the same Worker, with the access key | code done 2026-12-15 (11 API tests pass on local PostgreSQL); you create Neon, run the migration, set two secrets | |
| 3 | Web app: `core/sync.js`, access key prompt, first upload of existing progress | done 2026-12-15 (two-device test in Chrome) | |
| 4 | Spaced reviews, Today, Readiness, Weak spots, Mistake log | done 2026-12-16, worked out on the device (no server routes needed), tested on two devices | |
| 5 | Phones: install card, daily reminder (Web Push, every-30-minute schedule); no APK, by decision | done 2026-12-16 (16 API tests); you run `tools/setup-push.mjs` once | |
| 6+ | New courses, one at a time, by the recipe | me and agents | per course: two sessions plus one agent run |

Each phase works on its own: after phase 1 the site is live, after phase 3 your progress follows you across devices.

## 9. If free stops being enough

Move the same code to one small server (Docker Compose with Caddy, Node.js and PostgreSQL, about $5–12 a month). The API logic in `api/` runs on Node.js unchanged, and a `pg_dump` from Neon restores into the new database.
