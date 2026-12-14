# Study ecosystem: design and plan

Status: proposal, not built. Written 2026-12-14.

## 1. What this repo becomes

One personal study space. You name a subject, AI builds a full course for it, and you study from one app with one profile and one progress record.

Planned courses, in order:

1. **DSA** (exists: 19 topics, 323 problems, all tested and animated)
2. **English grammar**
3. **Communication** (interviews, meetings, writing at work)
4. **System design**
5. **SQL**

Every course must reach the same bar as DSA. That bar is written down in section 4, so "high quality" means something checkable, not a feeling.

## 2. Principles

1. **Content is files, learner data is the database.** Courses live in the repo as plain files, reviewed in git. Only profiles and progress go to the database.
2. **No build step.** Plain HTML, CSS and JavaScript, served as files. It keeps working on GitHub Pages, offline and from `file://`.
3. **One shared core, one folder per course.** What every course needs (profile, progress, reviews, player, quiz) is written once. A course adds only its content and the few views its subject needs.
4. **Every claim is checked by a script where a script can check it.** Code runs against a slow correct version. SQL runs against a real database. Grammar answers come from an answer key that a second agent solves blind.
5. **Plain, simple English** for a reader whose first language is not English.
6. **Own words.** Never copy text from LeetCode, textbooks, blogs or other courses.
7. **AI writes, a second AI reviews, a script checks, you approve.** No content reaches `main` without all four.

## 3. Repository layout

```
/
├── index.html                  Home: profile picker, Today, list of courses
├── core/                       Shared by every course
│   ├── shell.js                Router, header, profile switcher, theme
│   ├── store.js                Progress on the device + sync to the database
│   ├── review.js               Spaced repetition (3 / 10 / 30 / 90 days)
│   ├── player.js               Step-by-step player (Play, Step, Predict, Edit input)
│   ├── render.js               Panels: array, list, grid, tree, graph, table, timeline, text diff
│   ├── units.js                The unit types (section 5) and how each is shown
│   ├── quiz.js                 Quizzes and the "which method fits?" chooser
│   └── style.css               One look for all courses
├── courses/
│   ├── dsa/
│   │   ├── course.json         The course manifest (section 6)
│   │   ├── index.html          Loads core + this course only
│   │   ├── data.js             Topics, strategies, glossary
│   │   ├── units/*.js          One file per batch, as js/problems today
│   │   ├── extra.js            DSA-only parts: the animation library, code runner
│   │   └── check.js            DSA-only checks, called by tools/check.js
│   ├── grammar/                Same shape
│   ├── communication/
│   ├── system-design/
│   └── sql/
├── tools/
│   ├── check.js                Runs the shared checks, then each course's check.js
│   └── new-course.md           The step-by-step recipe for building a course (section 8)
├── db/
│   └── schema.sql              The tables (section 7)
├── docs/
│   └── ECOSYSTEM.md            This file
├── .claude/skills/
│   ├── study-ecosystem/        How the repo works; load before any change
│   └── course-<id>/            One per course: its contract and writing rules
├── CLAUDE.md
└── sw.js                       Offline cache for every course
```

**Why each course is its own page.** All scripts of one page share one global scope. If every course loaded on one page, two courses could clash on a name and break both. One page per course keeps each course isolated and fast to load. The home page and the header link them together, so it still feels like one app.

## 4. The quality bar (learned from DSA)

What made the DSA course good, turned into rules every course must meet:

| DSA has | Every course must have |
|---|---|
| Strategy cards: how to recognise a problem type | **Method cards**: when to use a rule, pattern or design choice |
| A page per problem: statement, 3 hints, solution, traps, follow-up | **A page per unit** with the same five parts where they apply |
| Code tested against a slow correct version on random inputs | **A machine check** for every answer that can be checked by a machine |
| An animation that runs the real code step by step | **A worked example shown step by step** (a query running, a sentence being fixed, a design growing) |
| Predict mode | **Predict before reveal** in every worked example |
| Strategy maps | **A map of the course**: every unit tied to one method card |
| Interview mode: timed, topic hidden | **Practice under real conditions**: timed, method hidden |
| Plain English, banned-word list | Same writing rules, checked by the script |
| An author and a reviewer per file | Same, plus a reviewer who solves blind |

A course is not done until `node tools/check.js` is green, the self-test page shows 0 errors, and you have read a sample.

## 5. Unit types

A **unit** is one thing you study or practise. Every course is built from these few types, so the core can show, track and review them all the same way.

| Type | Used for | Parts | How it is checked |
|---|---|---|---|
| `problem` | DSA, SQL | statement, hints, solution, traps, follow-up, worked example | solution run against a slow version or a reference query |
| `lesson` | every course | idea, rules, examples, common mistakes | reviewer; examples run where possible |
| `drill` | grammar, SQL, communication | short questions with one right answer (choose, fill in, fix the sentence) | answer key; a reviewer solves blind and must match |
| `case` | system design, communication | a scenario, guided questions, a model answer, a rubric | rubric; reviewer scores the model answer against it |
| `card` | every course | front and back, for fast recall | reviewer |
| `quiz` | every topic | questions with one right and several wrong answers | answer key; answers shuffled |

Every unit carries: `id`, `course`, `topic`, `method` (the method card it trains), `level` (easy, medium, hard), `priority` (top, must know, common) and `minutes`.

## 6. The course manifest

Each course has a `course.json` the home page reads:

```json
{
  "id": "sql",
  "title": "SQL for interviews",
  "colour": "#2f7d6d",
  "topics": ["select", "joins", "group-by", "window-functions", "..."],
  "unitTypes": ["lesson", "problem", "drill", "quiz", "card"],
  "practice": { "label": "Timed query round", "minutes": { "easy": 8, "medium": 15, "hard": 25 } },
  "files": ["data.js", "extra.js", "units/joins-1.js", "..."]
}
```

`sw.js` and the checks read the file list from the manifests, so adding a course never needs edits in several places.

## 7. Database: what to store

For you and one friend. No passwords. A profile is a name you pick on a device. One shared invite code, typed once per device, keeps strangers out.

Host: Supabase free tier (hosted PostgreSQL with a ready API, nothing to run). The app works without it: it writes to the device first and sends changes when online.

| Table | Columns | What you get from it |
|---|---|---|
| `profiles` | id, name, colour, target interview date, daily goal, created | Countdown and daily target |
| `unit_progress` | profile, course, unit id, status (new, tried, done), first done date, review stage, next review date, times done, last minutes, hints used, solution seen, confidence 1–3, updated | Review list; honest view of what you did alone |
| `attempts` | profile, course, unit id, date, minutes, result (alone, with hints, saw solution, gave up), mode (study, practice) | Speed and success trend per topic |
| `practice_rounds` | profile, course, unit id, method chosen, method right, solved, seconds, date | Which methods you mistake under time pressure |
| `answers` | profile, course, unit id, question id, right, date | Weak rules in grammar, weak ideas in quizzes |
| `notes` | profile, course, unit id, text, updated | Your own mistake log |
| `daily_activity` | profile, date, units done, reviews done, minutes | Streak; on pace for the target date |
| `invite` | one row: the code's hash | The door key |

Every table has `course`, so a new course needs no new table. Existing DSA progress on your device uploads into your profile the first time you sign in.

## 8. How a new course is built

This is the recipe you start with a sentence such as "build the SQL course". Each step ends with something you can look at.

| Step | Who | Result | You approve? |
|---|---|---|---|
| 1. Scope | me | Goal, level, interview focus, what is out of scope | yes |
| 2. Syllabus | me | Topics, method cards, the unit list with priorities (like BANK for DSA) | yes |
| 3. Contract | me | The course skill: unit shapes, writing rules, what the check enforces | no |
| 4. Checks | me | The course's `check.js`, tried on a hand-written unit | no |
| 5. Model file | me | One full topic, written by hand to the bar | yes: this is the quality you will get |
| 6. Pilot | 1 agent | One more file; its report fixes the contract | no |
| 7. Authoring | agents | All files, one author each, one reviewer per two files | no |
| 8. Integration | me | Check on three seeds, self-test in the browser, sample read | no |
| 9. Release | me | Pull request; you merge | yes |

Lessons from the DSA run that the recipe fixes:

- **The batch list lives in the repo** (`courses/<id>/plan/batches.json`), not in a temporary folder. The DSA list was lost when the temporary folder was cleared.
- **Agents are started in waves of about 10**, with a checkpoint commit after each wave. A paused run then never repeats finished work. The DSA run re-ran finished calls once and spent about 1.8 million tokens for nothing.
- **The reviewer prompt names the files only.** It must not depend on anything outside the repo.
- **Cost is stated before a run**: number of agents, and a rough token figure.

## 9. What each planned course looks like

| Course | Unit mix | Worked example shows | Machine check | Practice mode |
|---|---|---|---|---|
| English grammar | lessons, many drills, cards | a sentence fixed one change at a time, with the rule for each change | answer keys; blind reviewer must match every key | 10 timed sentences, rule hidden |
| Communication | lessons, cases, cards | a weak answer improved step by step (STAR structure, filler removed, clear ask) | rubric per case; reviewer scores the model answer | a prompt and a timer; you write or speak, then compare with the model answer and the rubric |
| System design | lessons, cases, cards, quizzes | a design growing: one box, then cache, queue, shards, with the numbers that force each step | back-of-envelope numbers recomputed by the script; reviewer checks trade-offs | 45 minutes on a case, method hidden, then the model design |
| SQL | lessons, problems, drills | the query running: each clause filtering or grouping the rows of real tables | every query runs on SQLite in the browser (sql.js) against sample data; result compared with a slow reference | timed query round |

## 10. Plan

### Phase 0: reshape the repo (no new content)

1. Move the shared parts of the DSA page into `core/` and the DSA content into `courses/dsa/`.
2. Old addresses keep working: `index.html#p-two-sum` redirects to `courses/dsa/#p-two-sum`. Progress keys stay the same.
3. Home page: course list and the Today block.
4. `tools/check.js` runs the shared checks, then each course's checks.
5. Course manifests; `sw.js` reads them.
6. Write `CLAUDE.md`, the `study-ecosystem` skill and `tools/new-course.md`.

Check: the DSA course passes exactly as today, and every old link still works.

### Phase 1: profiles and database

1. `db/schema.sql`, Supabase project, invite code.
2. Profile picker and switcher.
3. `core/store.js`: device first, sync when online; first upload of existing progress.
4. Spaced reviews and the Today screen.
5. Readiness, Weak spots and Mistake log views.

Check: two devices, one offline for a while, same progress afterwards.

### Phase 2 onwards: one course at a time

Grammar first (simplest unit types, proves the recipe on a new subject), then SQL, communication, system design. Each one follows section 8.

### Rough size

| Work | Size |
|---|---|
| Phase 0 | one to two sessions, no agents |
| Phase 1 | two to three sessions, no agents |
| One new course | two sessions of mine, plus one agent run (about 40 to 60 agents) |

## 11. Open decisions

1. **Repo name.** `dsa` no longer fits. Renaming it on GitHub (for example to `study`) changes the site address from `.../dsa/` to `.../study/`; GitHub redirects the repo but not the Pages site, so old bookmarks break. Rename now, while the only users are you and one friend, or keep the name.
2. **Invite code**: yes or no.
3. **Course order** after DSA: grammar, SQL, communication, system design is my suggestion.
4. **Communication practice**: written answers only, or also recording your voice in the browser and playing it back (stays on the device, not uploaded).
