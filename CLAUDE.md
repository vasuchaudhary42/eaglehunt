# EagleHunt

A personal study space for interview preparation. AI writes the courses; the owner and one friend study from them. Today it holds one course, DSA (19 topics, 323 problems, each explained, tested and animated). More courses are added later, each in its own folder, built the same way.

Static site, no build step, no dependencies, works offline. Served by GitHub Pages from `main`.

## Layout

| Path | Holds |
|---|---|
| `index.html` | Home: the list of courses with progress. Also sends old DSA links (`#p-…`, `#t-…`) to the DSA course |
| `courses/registry.js` | The list of courses and every file each one serves. Home, `sw.js` and the checks read it |
| `courses/<id>/` | One course: its own `index.html`, its content, its `check.js` |
| `courses/dsa/` | The DSA course. Its rules are in the `dsa-course` skill |
| `core/` | Shared by every course: `style.css` (the look), `fonts/`, `icons/` |
| `sw.js` | Offline cache: the core files plus every file in the registry |
| `tools/check.js` | Runs every course's check plus the registry check |
| `docs/ECOSYSTEM.md` | The design: how courses are structured and built |

## Rules

1. No build step. Plain HTML, CSS and JavaScript.
2. Each course is its own page and loads only its own scripts, so courses cannot break each other.
3. Run `node tools/check.js` before every commit. It must end with "All green."
4. A new file a course serves goes into its registry entry; the check fails otherwise.
5. Any change to a served file needs a `VERSION` bump in `sw.js`.
6. Plain, simple English. Short sentences, common words. No Hindi.
7. Content in our own words. Never copy from LeetCode, books or other courses.
8. The code or answer shown to the learner is the one the check ran.
9. Never push to `main` or merge without asking: that publishes the site. Feature branches may be pushed.

Load the `eaglehunt` skill before changing the repo structure or adding a course; load the course's own skill (`dsa-course`) before changing its content.
