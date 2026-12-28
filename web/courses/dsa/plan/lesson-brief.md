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

## What reviewers had to fix in the first 66 lessons. Do not repeat it
- A `why` of a wrong gap line that was false or did not name the real failure. Run the wrong line, look at what it gives, then write the reason.
- A question whose answer was visible in the picture on screen, was the only sensible form ("no" against two "yes"), or had two answers that can be defended.
- A yes/no question with one "No" against two "Yes" (or the reverse). The check refuses it. Ask for the reason or the result instead.
- A word, pointer or counter that appears in a picture before it was explained. Show each variable of the code in the pictures from the first moment it matters, with the same name as in the code.
- A step taken as known ("a piece is one total minus an earlier one"). If the method stands on it, it gets its own picture.
- An example that never reaches the hard case. Choose the input of the pictures so that the hard case happens; when it is not example 1, say so in the label.
- A proof by a clever image that needs help itself. Prefer a small argument the reader can repeat.
- A wrong gap line that only rare inputs catch. Run the check with seeds 1 to 60: `node web/courses/dsa/check.js --file <file>.js --seeds 60` must be green (one process; do not start 60 of them).
- When an earlier idea is faster and the page's answer only saves memory, use `best.tag`.

## Pictures for lists, trees, graphs, tables and classes
- Linked list: `CH`; tree: `TR(label, buildTree(lv), cls, lab)`; graph: `GR`; DP table or board: `G`; stack or queue: `L` with its kind. Finished examples: a graph in 287 (`tp-3.js`), a class with its own `pic` in 303 (`prefix-1.js`), tables in 560 (`prefix-2.js`).
- Keep them small: at most 7 nodes in a list, 9 in a tree or graph, 7 columns in a table. A phone is 375 px wide: a graph is drawn about 300 px wide there, so a text on an arrow has at most 4 characters when arrows stand side by side ("+5", "no"), and a text in a circle at most 4.
- Recursion: show which call is open and what it gives back, not only the visited node. DP: first say in words what one cell means, then show from which cells one cell gets its value and why these are enough.

## Rules
- Plain English, short sentences, common words. Our own words; nothing copied from LeetCode or a course. No Hindi.
- Touch only your own lesson file. Do not edit the check, the engine, the problem files, the registry or `index.js`. No git commands. If a problem page has a mistake, report it.
- A lesson file is one IIFE; small helper functions for its pictures stand at the top. Names inside it cannot clash with other files.
- Check: `node web/courses/dsa/check.js --file <problem file>.js`. It must be green. Then read each lesson with `node tools/dsa-lesson.js <num>` from top to bottom as a learner, and fix what is unclear, wrong or repeated.
- Report in a few lines: the lessons done, anything you are unsure of, faults found on a page. No long summary.

## For the reviewer
You did not write these lessons. Read as a learner who has only the problem statement.
1. Before you open a lesson, solve the problem in your head and name its hard point in one sentence. Then read the lesson with `node tools/dsa-lesson.js <num>`. Do the pictures really explain that point? Would you be able to write the code after them?
2. Answer every question before you read its answer. Fix it when two answers can be defended, when the right one can be guessed from its form, or when the picture on screen gives it away.
3. Check facts: every value, index and count in a note or picture, every cost, every "why". Work it out; run code when in doubt.
4. Look for: a first idea nobody would write, a reason that is only a description, a word not explained, a sentence repeated from another part, a gap whose wrong line is silly or whose answer stands in a twin line nearby, a `why` that does not name the real cause.
5. A yes/no problem has exactly one wrong value in `hand.wrong`.
6. Fix what you find directly in the lesson file. Do not rewrite what is already good. Run the check with seeds 1, 7 and 42 (`--seed`), and read the changed lessons once more.
7. Report: one line per problem with your mark out of 10 before and after, and what you changed. Say plainly what is still weak.
8. Run the check with `--seeds 60` (one process; never several seed runs side by side, the computer is shared) once. A wrong line that only rare inputs catch must go, or the problem gets a typed test that always catches it.
