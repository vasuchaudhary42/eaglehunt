# Brief 2: every algorithm page above 9 (js/famous.js)

Read first: `.claude/skills/dsa-course/SKILL.md` sections 2, 3, 3f, 4; `plan/algo-brief.md` (its rules stay); the marks and faults of the last blind review (files named in your task); the scale. The next reviewers mark every page again without your report. A page passes at 9 or more. Do not write for the marks: write what a developer needs in the last week before an interview.

Page order: when, why it works, cost, steps, animation, code, other versions, common bug (with the changed line), interview, mix-ups, practice, recall card.

## Fields to add to every entry of yours
- `key` (26 words at most): the whole trick in one sentence, the one to remember weeks later. A reason, not a definition.
- `pw: { 88: 'only the merge step', ... }`: one short line (14 words at most) for every number in `ps`: what this problem trains here, or what is different. `ps` stands in the order to solve them, easy first. Drop problems that do not train this algorithm.
- `go: [1979, 1071, 914, 149]` (optional): the order to solve `ps` and `ext` together; without it `ps` comes first, then `ext`.
- `ext: [[384, 'Shuffle an Array', 'Medium', 'shuffle-an-array', 'the algorithm itself']]`: only when `ps` has fewer than 3 that truly train it. Real LeetCode problems that are not in our course (check BANK in js/data.js), with the exact number, title, level and slug. Look each one up with WebSearch; never guess, never open leetcode.com by a tool. 2 at most. Together 3 to 5 problems.
- `more: [{ n: 'Recursive version', p: 'when to write this one (40 words at most)', code: [...], fn: 'name', uses, call, tests, brute, gen }]`: the other version(s) an interviewer expects. At most 2, only when a normal interview asks for it. The check runs it against the slow answer; `call`, `tests`, `brute`, `gen` come from the shown code unless you give your own (needed when the shown animation comes from js/algos.js). 45 lines of 92 characters at most; keep comments short (they wrap on a phone).
- `bug: { swap: ['exact text of the shown code', 'the wrong text'], in: <input>, d: 'the input in words the reader understands', gives: '...', right: '...' }`: the common bug as a change of the shown code. The check runs both. Add `call` (and `fn`) when the animation comes from js/algos.js. `gives` can be 'never ends' or 'an error'. swap[0] must stand once in the code. Give one to every page where a small change shows the bug; `trap` then says the same bug in words (what and why).
- `first` (25 words at most, optional): the question a good candidate asks before coding (touching ends? repeated values? may I change the input?). Only a question whose answer changes the code.
- `uses: ['Heap']` or `['DSU']` when the shown code needs the helper and the animation does not name it; the copy button then takes the helper along.

## What must become better
1. **Code.** First the version one writes in an interview. No claim on the page that the shown code does not keep (random pivot, O(V + E), any letters, "works modulo m"). Test big inputs and equal values.
2. **Why it works.** A beginner must be able to repeat it. Say the one fact that never stops being true and why a step keeps it. A tiny example with numbers helps more than another sentence.
3. **Animation.** The first example must show the key moment, and our own numbers, not the LeetCode sample. The player asks at most 3 questions, the first three with different answers (`DSA.questions`): so put `ask` at the real decisions, with an answer that needs the idea, not a sum. If the animation is one of a problem page (js/problems, js/algos.js), do not change it there; write an `own` version when it is not good enough.
4. **Phone.** The picture gets about 370 pixels of height and 300 of width. Few panels, short labels, no table wider than 6 cells of text; drop a panel that repeats another.
5. **Length.** Nothing twice. Text limits stay (idea 60 words, why 45, steps 3 to 5).

## How to work
Edit only your own entries in `web/courses/dsa/js/famous.js` and your own `OWN.*` blocks; others edit theirs in the same file at the same time. So never write the whole file from an old copy: change it with small scripts that read the file, replace one exact text that occurs once, and write at once. Do not touch any other file of the repo, do not commit, do not use a browser. Ids never change. Check: `node web/courses/dsa/check.js --file js/famous.js --runs 100` (also with --seed 3 and 8) and look only at your ids. Run many short commands at the same time where they do not depend on each other; keep each script under a minute.
Before you finish, read each of your pages once as a new reader (text, code, frame notes) and mark it with the scale. Fix what is under 9. Report: entries done, what you added, faults you proved, what you could not bring to 9 and why. Short.
