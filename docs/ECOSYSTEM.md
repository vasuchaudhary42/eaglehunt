# EagleHunt: design

Updated 2026-12-14.

## 1. What it is

A personal study space for interview preparation, for the owner and one friend. You name a subject, AI builds a full course, and you study from the website or the phone apps, with one progress record.

Today: one course, **data structures and algorithms** (19 topics, 323 problems, each explained, tested and animated). Later: more courses, an API with PostgreSQL, and Android and iOS apps.

## 2. The parts

| Part | What it is | Why this choice |
|---|---|---|
| **Web app** | Static HTML, CSS and JavaScript. Courses, players, progress on the device | Already built. No build step. Works offline |
| **Mobile apps** | The same web app inside a native shell (Capacitor), for Android and iOS | The 323 animations are JavaScript. Rewriting them in Swift and Kotlin would be months of work for no gain. One codebase serves three platforms |
| **API** | A small Node.js service: profiles, progress sync, reviews, stats | Same language as the web app; the owner already runs Node in production |
| **Database** | PostgreSQL | The owner's choice; holds learner data only |
| **Hosting** | One small server running the API, PostgreSQL and the web app, with HTTPS | Cheapest way to run all of it in one place; full control |

Course content never goes into the database. It stays as files in git, reviewed and checked like code, and ships inside the web app and the mobile apps. The database holds only what a learner did.

## 3. Repository layout

```
eaglehunt/
├── web/                      Served to browsers as-is, and copied into the mobile apps
│   ├── index.html            Home: courses and progress
│   ├── manifest.webmanifest  App name and icons
│   ├── sw.js                 Offline cache (core + every file in the registry)
│   ├── core/                 Shared look, fonts, icons; later store.js, sync.js, review.js
│   └── courses/
│       ├── registry.js       The list of courses and the files each serves
│       └── dsa/              The DSA course (page, content, check.js)
├── api/                      Node.js API (later)
│   ├── src/                  routes/, services/, db.js
│   └── test/
├── db/
│   └── migrations/           Numbered SQL files: 00001_profiles.up.sql / .down.sql
├── mobile/                   Capacitor project (later): android/, ios/, capacitor.config.json
├── infra/                    Hosting (later): docker-compose.yml, Caddyfile, backup and deploy scripts
├── tools/check.js            Checks every course and the registry
├── .github/workflows/        Publishes web/ to GitHub Pages until the server exists
├── docs/ECOSYSTEM.md         This file
├── .claude/skills/           eaglehunt (repo and recipes), dsa-course (DSA contract)
└── CLAUDE.md
```

Why this shape:

- **`web/` is the only folder ever served.** Server code, scripts and notes stay private even when the server serves the whole site.
- **`web/` has no build step.** Caddy serves it directly, GitHub Pages publishes it directly, and Capacitor copies it directly into the apps.
- **Courses stay self-contained** under `web/courses/<id>/`: one folder and one registry line per new course.
- **`api/`, `db/`, `mobile/`, `infra/`** each hold one concern, so a change to the server never touches course content, and the reverse.
- **One repo for everything.** For two users and one developer, one place to search, one history, one check command.

## 4. Mobile apps

- **Approach**: Capacitor wraps `web/` into real Android and iOS apps. The apps work offline because all content ships inside them.
- **Native extras worth adding**: daily review reminders (local notifications), keep-the-screen-awake during a timed round, share a problem.
- **Data on the phone**: progress is kept on the device and synced to the API. iOS may clear web storage when the phone is short of space, so on the phone the important data goes through Capacitor's Preferences store, and the server copy is the backup.
- **Getting the apps onto two phones** (no public store listing needed):
  - Android: install the APK file directly, or Google Play's internal testing (one-time $25 account).
  - iOS: TestFlight needs an Apple Developer account (about $99 a year). Without it, Xcode can install on your own iPhone, but the build expires after 7 days.
- **Until then**: the website can already be installed on both phones from the browser (Add to Home Screen), offline included.
- **Risk**: Apple can reject apps that are only a website in a frame. This only matters for a public App Store listing, not for TestFlight. Native reminders and offline content help either way.

## 5. Hosting

Recommendation: **one server with 2 GB of memory, in an India region**, running three containers with Docker Compose.

| Container | Job |
|---|---|
| `caddy` | HTTPS certificates (automatic), serves `web/`, passes `/api/*` to the API |
| `api` | The Node.js service |
| `postgres` | PostgreSQL 16 with its data on a persistent volume |

Where:

| Option | Rough cost | Notes |
|---|---|---|
| AWS Lightsail, Mumbai, 2 GB | about $10–12 a month | Recommended. Fixed price, snapshots, close to India, and you already know AWS |
| DigitalOcean, Bangalore, 2 GB | about $12 a month | Similar |
| Hetzner, Europe, 2–4 GB | about €4–6 a month | Cheapest. Slower from India, which matters little because the app works from the device and syncs in the background |

Prices change; check them before you buy. Why not a free managed database: Supabase's free tier pauses a project after a week without use, and splitting the API and database across two free services adds parts that can fail.

Also needed:

- **A domain**, for example `eaglehunt.in` or `.app` (check that it is free). HTTPS and the mobile apps need a stable name.
- **Backups**: a nightly `pg_dump` copied to an S3 bucket (cents a month), plus a weekly server snapshot. Test a restore once.
- **Deploy**: `infra/deploy.sh` runs `node tools/check.js`, pulls the repo on the server, applies new migrations, and restarts the API. Later this can run from GitHub Actions on every merge to `main`.
- **Until the server exists**: GitHub Pages publishes `web/` through a workflow.

## 6. Database

For the owner and one friend. No passwords: a profile is picked by name, and one shared invite code, typed once per device, keeps strangers out. The API then gives that device a token.

Every table carries `course`, so a new course needs no new table.

| Table | Holds | Used for |
|---|---|---|
| `profiles` | name, colour, target interview date, daily goal | countdown, daily target |
| `devices` | profile, token hash, device name, last seen | which phone or browser is signed in |
| `unit_progress` | per unit: status, first done, review stage, next review, times done, last minutes, hints used, solution seen, confidence, updated | spaced reviews; what you did alone |
| `attempts` | per try: date, minutes, result (alone, with hints, saw solution, gave up), mode | speed and success per topic |
| `practice_rounds` | timed rounds: method chosen, right or not, solved, seconds | methods you mistake under time pressure |
| `answers` | quiz, drill and predict answers: right or not | weak ideas |
| `notes` | your text per unit | mistake log |
| `daily_activity` | per day: units done, reviews, minutes | streak, on pace or not |

Migrations follow one rule: every file can run twice without harm (`CREATE TABLE IF NOT EXISTS`, `ADD COLUMN IF NOT EXISTS`, `ON CONFLICT DO NOTHING`).

## 7. API

| Route | Does |
|---|---|
| `POST /api/join` | invite code + profile (new or existing) → device token |
| `GET /api/profiles` | profiles to pick from (needs the invite code) |
| `GET /api/me`, `PATCH /api/me` | the profile, its goal and target date |
| `GET /api/sync?since=…` | everything changed since the last sync |
| `POST /api/sync` | the device's changes |
| `GET /api/today` | reviews due and next new units, across courses |
| `GET /api/stats` | readiness, weak spots, streak |

**Sync rule**: the app always writes to the device first, so it works offline. In the background it sends changes and fetches the server's. When both changed the same unit, the newer change wins. Attempts, answers and practice rounds are only ever added, so they never conflict.

## 8. The quality bar for courses

DSA is the reference. The full table and the step-by-step recipe for a new course are in `.claude/skills/eaglehunt/SKILL.md`. In short, every course needs method cards, a page per unit (statement in our own words, three hints, solution, traps, follow-up), a worked example shown step by step with a "predict first" question, timed practice with the method hidden, and a machine check for every answer a machine can check.

## 9. Plan

| Phase | Work | Size |
|---|---|---|
| 0 | Repo layout (`web/`, `api/`, `db/`, `mobile/`, `infra/`), new GitHub repo, Pages from `web/` | done in this change, except creating the GitHub repo |
| 1 | Server, domain, Docker Compose, Caddy, PostgreSQL, backups | half a day; you buy the server and domain |
| 2 | Migrations and the API: join, profiles, sync | one to two sessions |
| 3 | Web app: profile picker, `core/sync.js`, first upload of existing progress | one session |
| 4 | Spaced reviews, Today, Readiness, Weak spots, Mistake log | one to two sessions |
| 5 | Mobile: Capacitor shell, Preferences storage, review reminders, Android APK, iOS via TestFlight | one to two sessions, plus the store accounts |
| 6+ | New courses, one at a time, by the recipe | per course: two sessions plus one agent run |

Each phase ends usable on its own: after phase 3 the website syncs across devices; after phase 5 the phones do too.
