---
name: eaglehunt
description: How the EagleHunt repo is organised and how to add a new course to it - the course registry, the one-page-per-course rule, the shared core folder, the offline cache, the root check, and the step-by-step recipe (scope, syllabus, contract, model file, pilot, agent run, release) with the cost rules learned on the DSA run. Load before changing web/index.html, web/courses/registry.js, web/core/, web/sw.js or tools/check.js, or when asked to build a new course.
---

# EagleHunt: the repo and how to add a course

The product's name is Interview Hunt (2026-12-30); this skill, the repo and the address keep the old name. The theme lives in `web/core/style.css` (`--deck` top bar, `--lead` the one card to do next, `--p1` actions, `--accent` what is due); a course adds an `icon` (a 24 by 24 line path) to its registry entry. The mark is `web/core/icons/mark.svg`; the PNG icons are drawn from it with `rsvg-convert`.

## 1. How the pieces fit

- `web/courses/registry.js` defines `COURSES`, one entry per course:

  ```js
  {
    id: 'sql',                                   // folder name under courses/
    title: 'SQL for interviews',
    blurb: 'One or two plain sentences for the home page.',
    path: 'courses/sql/',                        // relative to web/
    colour: '#2f7d6d',                           // the stripe on the home card
    progress: { key: 'sql.p', total: 120, done: v => …, label: 'problems solved' },   // optional
    logs: ['sql.log'], review: '#today',         // saved { hist: [{ d, t }] } lists for "Your last 7 days"; the page with the due reviews
    due: unit => true,                           // optional: which records of progress.key count as reviews
    links: [['Today', '#today']],                // short links on the home card
    files: ['index.html', 'js/data.js', …],      // every file the course serves, relative to path
  }
  ```

- `web/index.html` (home) draws one card per entry and reads the progress from `localStorage[progress.key]`.
- `web/sw.js` caches the core files plus every `path + file` in the registry. The list and a fingerprint of each file are written into it by `node tools/stamp.js`. One missing or old file makes the whole offline cache fail to install, which is why the check below exists.
- `tools/check.js` checks for every course: the folder and `check.js` exist; every listed file exists; every script a course page loads is listed; every `.html`/`.js`/`.css` file in the folder is listed. Then it runs `web/courses/<id>/check.js`.

## 2. Rules for a course folder

- Its own `index.html` that links `../../core/fonts/fonts.css`, `../../core/style.css`, `../../manifest.webmanifest`, the icons under `../../core/icons/`, registers `../../sw.js`, and has the brand link `../../index.html` in its header.
- It loads only its own scripts. All scripts on one page share one global scope, so keeping courses on separate pages is what stops two courses from clashing on a name.
- Local storage keys start with the course id (`dsa.p`, `sql.p`). Never reuse another course's keys.
- A `check.js` that exits 0 only when everything is right and accepts `--seed`, `--runs` and `--file`.
- Its own skill, `.claude/skills/course-<id>/SKILL.md` (DSA's is `dsa-course`): the content contract, the writing rules and what its check enforces.
- Use the classes in `web/core/style.css` (card, chip, lede, muted, tables, the step player) so every course looks the same. Add course-only styles in the course page.

## 3. The quality bar

DSA is the reference. A new course matches it:

| DSA has | A new course needs |
|---|---|
| Strategy cards | Method cards: when to use a rule, pattern or design choice |
| A page per problem: short statement, 3 hints, solution, traps, follow-up | A page per unit with the same parts where they fit |
| Code run against a slow, clearly correct version on random inputs | A machine check for every answer a machine can check |
| An animation of the real code | A worked example shown step by step |
| Predict mode | A "predict before you see it" question in each worked example |
| Interview mode, topic hidden, timed | Timed practice with the method hidden |
| An author and a reviewer per file | The same; the reviewer solves blind first |

Plain, simple English throughout; content in our own words.

## 4. Recipe: building a new course

Start when the owner names a subject. Each step ends with something to look at.

| Step | Who | Result | Owner approves |
|---|---|---|---|
| 1. Scope | me | Goal, level, interview focus, what is out | yes |
| 2. Syllabus | me | Topics, method cards, the full unit list with priorities | yes |
| 3. Contract | me | The course skill and the unit shape | no |
| 4. Check | me | `web/courses/<id>/check.js`, tried on one hand-written unit | no |
| 5. Model file | me | One complete topic written by hand to the bar | yes: this is the quality the agents copy |
| 6. Pilot | 1 agent | One more file; its report fixes the contract | no |
| 7. Authoring | agents | One author per file (at most 8 units), one reviewer per two files | no |
| 8. Integration | me | Check on three seeds, browser self-test, read a sample | no |
| 9. Release | me | Branch pushed; the owner merges | yes |

Cost rules, learned the hard way on the DSA run:

- **State the cost before a run**: number of agents and a rough token figure. Ask before starting it.
- **The batch list lives in the repo** (`web/courses/<id>/plan/batches.json`), never in a temporary folder. The DSA list was lost when the temporary folder was cleared.
- **Waves of about 10 agents**, with a checkpoint commit after each wave. A resumed DSA run re-ran finished calls and spent about 1.8 million tokens for nothing.
- **Prompts point at repo files only**, so any agent can be re-run later.
- **Check files already on disk before resuming** anything; finish small gaps by hand.

## 5. Not built yet (see docs/ECOSYSTEM.md)

Everything stays on free plans; anything that costs money is the owner's decision.

- Hosting: live at https://eaglehunt.vasuchaudhary42.workers.dev, a Cloudflare Worker serving `web/` as static assets, deployed on every push to `main` (build command `node tools/check.js`). Cloudflare redirects `*.html` to clean URLs; `web/sw.js` handles that.
- API (built 2026-12-15): `api/app.mjs` (plain `Request` -> `Response`, takes `db.query(text, params)`), run by `api/worker.mjs` in the same Worker at `/api/*` (`wrangler.jsonc`: `run_worker_first`, so static files never run the Worker). Since 2026-12-30 learners have accounts (`api/accounts.mjs`, `web/core/account.js`; design in `docs/ECOSYSTEM.md` section 5): the session token goes as `Authorization: Bearer`, and every query takes the signed-in learner's id. A new course page loads `core/account.js` before `core/sync.js`; its storage keys must match `DATA` in `account.js`, or they stay behind when another learner signs in. Tests: `api/test.mjs` on a local PostgreSQL. Pass JSON to SQL as `$n::text::jsonb` (postgres.js double-encodes a bare `::jsonb` parameter).
- Sync (built 2026-12-15): `web/core/sync.js`. A new course that saves progress adds a `sync` entry to its registry record (see DSA's: `state` adapters with rows/fromServer/empty/apply, `events` adapters with list/row/add) and calls `EH.sync.touched(key)` after every save of a synced key, and reloads its in-memory copy on the `eh:changed` and `storage` events. Unit ids must match `^[a-z0-9][a-z0-9._-]{0,119}$`.
- Database: Neon PostgreSQL; migrations in `db/migrations/` (`00001_init`), safe to run twice. Course content never goes into the database.
- Spaced reviews and a "Today" list across all courses.
- Shared JavaScript in `web/core/` (store, sync, review, player). It is written once a second course or the sync needs it, by moving the matching parts out of `web/courses/dsa/index.html`, not before. `core/review.js` (review dates: `EH.review`) exists since 2026-12-17 and the English course uses it; DSA and Python still carry their own copy and move to it when next touched.
- Speech to text (built 2026-12-17): `POST /api/speech` in `api/app.mjs`, on Workers AI through the `ai` binding in `wrangler.jsonc` (free daily allowance; over it the route answers 429, it never bills). Only the English course's word check uses it. Locally, `FAKE_SPEECH="text"` on `api/dev-server.mjs` stands in for the model.
