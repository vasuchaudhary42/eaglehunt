# Brief: full lessons

For the writer and the reviewer of lessons (`js/lessons/*.js`). Read in this order:
1. `.claude/skills/dsa-course/SKILL.md`, sections 3 (panels), 3d, 3e and 4.
2. The two models: `web/courses/dsa/js/lessons/arrays-1.js` (73) and `tp-1.js` (42).
3. `node tools/dsa-lesson.js <num> --data` for each of your problems: task, code, examples, idea, traps, and the lesson as text.

The reader is a working developer who reads English as a second language. After the lesson the reader must be able to write the code without help, because each step had a reason. The bar is: better than any paid course.

## What makes a lesson good
- **One thread.** Hand answer, then the first idea, then its fault, then the sentence we keep (`learn`), then the key idea, then the code. Each part must answer a question that the part before it raised. Before writing, say to yourself in one sentence what the hard point of this problem is. The pictures must be about that point.
- **An honest first idea.** What a developer writes in the first five minutes. Use `fails` when the natural first idea is wrong, `slow` when it is right but slow, `extra` when only memory is worse. One idea is enough for an easy problem. Never invent a silly idea to fill the part. When the page's code is already the natural first idea, show the usual wrong version of it.
- **Pictures that show the reason, not the run.** The Playground already plays the code. `see` explains why the method is allowed: what is ruled out, what stays true, what one move settles. One change per picture. All values must be true for the example: work them out with the code, do not guess.
- **Questions with a real thought behind them.** A wrong answer is a mistake people make. The right answer is not always the longest, and does not repeat words of the note before.
- **Wrong outputs by hand** come from a real misreading of the task, and `why` names it.
- **Build it.** Use `blocks` only when the code has whole steps that can change place; otherwise `gaps` on the lines where the idea lives (the condition, the update, the move), never on boring lines. A gap must not be solvable by looking at a twin line in the shown code when that is the whole point.
- **Say it** is spoken language: idea, reason, cost.
- Do not repeat one sentence in several parts.

## Rules
- Plain English, short sentences, common words. Our own words; nothing copied from LeetCode or a course. No Hindi.
- Touch only your own lesson file. Do not edit the check, the engine, the problem files, the registry or `index.js`. No git commands. If a problem page has a mistake, report it.
- A lesson file is one IIFE; small helper functions for its pictures stand at the top. Names inside it cannot clash with other files.
- Check: `node web/courses/dsa/check.js --file <problem file>.js`. It must be green. Then read each lesson with `node tools/dsa-lesson.js <num>` from top to bottom as a learner, and fix what is unclear, wrong or repeated.
- Report in a few lines: the lessons done, anything you are unsure of, faults found on a page. No long summary.
