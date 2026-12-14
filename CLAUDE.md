# EagleHunt

A personal study space for interview preparation. AI writes the courses; the owner and one friend study from them on the web and, later, on Android and iOS. Today it holds one course, DSA (19 topics, 323 problems, each explained, tested and animated). More courses are added later, each in its own folder, built the same way.

The web app is static (no build step, works offline) and lives in `web/`. Planned: a Node.js API with PostgreSQL, and Capacitor apps that pack `web/`. Design: `docs/ECOSYSTEM.md`.

## Layout

| Path | Holds |
|---|---|
| `web/` | Everything served to browsers and packed into the apps. The only folder ever served |
| `web/index.html` | Home: the list of courses with progress. Also sends old DSA links (`#p-…`, `#t-…`) to the DSA course |
| `web/courses/registry.js` | The list of courses and every file each one serves. Home, `sw.js` and the checks read it |
| `web/courses/<id>/` | One course: its own `index.html`, its content, its `check.js`. DSA's rules: `dsa-course` skill |
| `web/core/` | Shared by every course: `style.css`, `fonts/`, `icons/` |
| `web/sw.js` | Offline cache: the core files plus every file in the registry |
| `api/`, `db/migrations/`, `mobile/`, `infra/` | Not built yet: the API, PostgreSQL migrations, the Capacitor apps, hosting |
| `tools/check.js` | Runs every course's check plus the registry check |
| `.github/workflows/pages.yml` | Publishes `web/` to GitHub Pages after the checks pass |
| `docs/ECOSYSTEM.md` | The design: parts, layout, hosting, database, API, plan |

## Rules

1. No build step. Plain HTML, CSS and JavaScript.
2. Each course is its own page and loads only its own scripts, so courses cannot break each other.
3. Run `node tools/check.js` before every commit. It must end with "All green."
4. A new file a course serves goes into its registry entry; the check fails otherwise.
5. Any change to a served file needs a `VERSION` bump in `web/sw.js`.
6. Plain, simple English. Short sentences, common words. No Hindi.
7. Content in our own words. Never copy from LeetCode, books or other courses.
8. The code or answer shown to the learner is the one the check ran.
9. Never push to `main` or merge without asking: that publishes the site. Feature branches may be pushed.
10. Course content never goes into the database; it stays in files. The database holds only what a learner did.
11. Database migrations are numbered up/down pairs in `db/migrations/`, and every one must be safe to run twice.

Load the `eaglehunt` skill before changing the repo structure or adding a course; load the course's own skill (`dsa-course`) before changing its content.
