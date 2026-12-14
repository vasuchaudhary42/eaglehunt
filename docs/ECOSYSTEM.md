# EagleHunt: design

Updated 2026-12-14.

## 1. What it is

A personal study space for interview preparation, for the owner and one friend. You name a subject, AI builds a full course for it, and you study from one app.

Today it holds one course: **data structures and algorithms** (19 topics, 323 problems, each explained, tested and animated). Other courses come later, one at a time, each in its own folder and built to the same bar.

## 2. Principles

1. **Content is files.** Courses live in the repo, reviewed in git. Only learner data will ever go to a database.
2. **No build step.** Plain HTML, CSS and JavaScript; works on GitHub Pages, offline and from `file://`.
3. **One page per course.** All scripts on a page share one global scope, so separate pages stop courses from breaking each other.
4. **Shared things live once, in `core/`.** Shared code moves there only when a second course needs it.
5. **Every answer a machine can check is checked** by `node tools/check.js`.
6. **Plain, simple English, in our own words.**
7. **AI writes, a second AI reviews, a script checks, the owner approves.**

## 3. Layout (built)

```
/
├── index.html            Home: one card per course, with progress
├── manifest.webmanifest  App name and icons (EagleHunt)
├── sw.js                 Offline cache: core files + every file in the registry
├── courses/
│   ├── registry.js       COURSES: id, title, blurb, path, colour, progress, files
│   └── dsa/              The DSA course
│       ├── index.html    Topics, problem pages, Playground, Interview mode
│       ├── js/           Data, renderer, animations, one file per problem batch
│       ├── labs/         Three older practice labs; the other 15 redirect into topic pages
│       └── check.js      DSA checks
├── core/
│   ├── style.css         The shared look
│   ├── fonts/
│   └── icons/
├── tools/check.js        Registry check, then each course's check.js
├── docs/ECOSYSTEM.md     This file
├── .claude/skills/
│   ├── eaglehunt/        The repo and the recipe for a new course
│   └── dsa-course/       The DSA content contract
└── CLAUDE.md
```

Adding a course means: a new folder under `courses/`, one entry in `courses/registry.js`, and a course skill. Home page, offline cache and checks pick it up from the registry with no other edits.

Old links keep working: `index.html#p-two-sum` (and `#t-…`, `#bank`, `#maps`, `#interview`, `#glossary`, `#cheat`) redirect to the DSA course. Progress stays: browser storage belongs to the domain, not the path.

## 4. The quality bar

DSA is the reference. The full table and the build recipe are in `.claude/skills/eaglehunt/SKILL.md`. In short, a course needs:

- method cards (how to recognise when a method applies) and a map tying every unit to one;
- a page per unit: short statement in our own words, three hints, solution, traps, follow-up;
- a worked example shown step by step, with a "predict before you see it" question;
- timed practice with the method hidden;
- a machine check for every answer a machine can check, and a blind reviewer for the rest.

## 5. Later: profiles and a database

Not built. For the owner and one friend, no passwords.

- A "Who is studying?" profile picker; one shared invite code per device keeps strangers out.
- Supabase free tier (hosted PostgreSQL). The app writes to the device first and syncs when online.
- Every table carries a `course` column, so a new course needs no new table.

| Table | Holds | Used for |
|---|---|---|
| `profiles` | name, colour, target interview date, daily goal | countdown, daily target |
| `unit_progress` | per unit: status, first done, review stage, next review, times done, last minutes, hints used, solution seen, confidence | spaced reviews; what you did alone |
| `attempts` | per try: date, minutes, result, mode | speed and success per topic |
| `practice_rounds` | timed rounds: method chosen, right or not, solved, seconds | methods you mistake under time pressure |
| `answers` | quiz and drill answers: right or not | weak ideas |
| `notes` | your text per unit | mistake log |
| `daily_activity` | per day: units done, reviews, minutes | streak, on pace or not |

Screens this enables: Today (reviews due, next new units), Readiness per topic, Weak spots, Mistake log.

## 6. Plan

| Phase | Work | State |
|---|---|---|
| 0 | Repo reshaped: `courses/`, `core/`, registry, home page, root check, skills | done |
| 1 | Profiles, database, spaced reviews, Today | later, when asked |
| 2+ | A new course, following the recipe in the `eaglehunt` skill | when the owner names a subject |
