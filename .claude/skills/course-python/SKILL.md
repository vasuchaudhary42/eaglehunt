---
name: course-python
description: The Python course in EagleHunt (web/courses/python) - two tracks of markdown chapters (Python for JavaScript developers; Python for AI), the chapter list in js/data.js, the in-house markdown renderer and highlighter js/md.js, progress and spaced reviews per chapter, the notes box, sync keys, and what check.js enforces. Load before changing anything under web/courses/python or adding a chapter.
---

# The Python course

Added 2026-12-16 from the owner's own notes (`~/Downloads/python`). It is a reading course: it does not yet meet the full DSA bar (no machine-checked exercises, no step-by-step worked examples). See "Next steps".

## Files

| File | What it is |
|---|---|
| `index.html` | The page: Overview, Today, My notes, and a reader per chapter (`#c/<id>`, a heading inside it `#c/<id>/<heading-id>`) |
| `js/data.js` | `TRACKS` with their `chapters`: `id` (the unit id: never change one in use), `file`, `n`, `d`, `hrs` |
| `js/md.js` | `MD.render(text, { link, idPrefix })` and `MD.highlight(code, lang)`. No dependencies; the page and check.js use the same code |
| `notes/*.md` | One chapter each, served as-is and fetched by the page. Kept close to the owner's originals |
| `check.js` | The course check (below) |

The originals' `README.md` and `00-start-here.md` are not included: they described a module list that does not match the files. The Overview page replaces them.

## Tracks

- **Python for JavaScript developers** (`core`): files 01 and 02-core-syntax through 14.
- **Python for AI** (`ai`): 02-python-fundamentals, 03-data-structures-deep-dive, 04-numpy … 08-complete-ai-project. It relies on the setup chapter of the first track.
- The two tracks overlap (syntax, data structures, pandas). That is how the notes were written; both stay.

## Links inside notes

`./<file>.md` opens that chapter; `#anchor` is a heading in the same chapter, with GitHub-style ids (lowercase, punctuation dropped, spaces to `-`, repeats get `-1`, `-2`). A link to a file that is not a chapter opens the Overview, and check.js prints a note about it.

## Progress, reviews, notes

- `python.p`: `{ chapterId: { s, d, r, v, n, l } }`, the same shape as DSA's `dsa.p`, status `solved` on the server. Ticking "I have read this chapter" sets the first review for the next day. The intervals are [1, 3, 7, 14, 30] days, and five good reviews means mastered. "Needed to reread" restarts at 1 day.
- `python.log`: read and review events, which go to `attempts`.
- `python.notes`: the notes box under each chapter, which goes to `notes`.
- `python.last`: the last chapter opened. It is used for "Continue reading" and is not synced.
- No Today page since 2026-12-30: due reviews stand on top of Learn (`reviewsDue()`), only when there are some; `#today` opens Learn.

## check.js

It fails when any of these is wrong:
- a chapter and its note are not paired one to one;
- the registry's `files` or `progress.total` does not match;
- a unit id is invalid or used twice;
- a code fence is not closed, or markdown is left unrendered;
- a link points to a heading that does not exist;
- there is Devanagari text.

It also parses every `python` block with `python3 -I`. A block that does not parse is only reported, because three blocks are deliberate error examples. With `--strict`, such a block fails the check. Label a block that is not Python with its real language (`bash`, `text`).

## Adding or changing a chapter

1. Put the `.md` in `notes/`.
2. Add it to a track in `js/data.js` with a new unique id.
3. Add `notes/<file>` to the registry `files`, and bump `progress.total`.
4. Bump `VERSION` in `web/sw.js`, then run `node tools/stamp.js`.
5. Run `node tools/check.js`.

## Next steps (not built)

- Run the code in the browser (Pyodide, about 10 MB, loaded from a CDN, with numpy and pandas but no torch). That would make machine-checked exercises possible.
- Per-chapter quizzes ("predict the output"), saved to `answers`.
- Write it to the DSA bar with the recipe in the `eaglehunt` skill.
