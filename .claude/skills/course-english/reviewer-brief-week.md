# Brief: review, edit and finish one week of Stage 1

You are the independent reviewer and editor of one week (six days) of "English for your career". Three
authors wrote two days each, in parallel, to the same outline. Your job: make the six days one excellent
week, rate it honestly, raise everything below 9, add the week's checkpoint, and prove it with the check.

Read first, in this order:
1. `/Users/vasu/Downloads/dsa-handbook-app/.claude/skills/course-english/reviewer-brief.md` : how to rate
   (Correct, Natural, Useful, Teachable, Clear, out of 10) and the bar: fix anything below 9, aim for 10.
2. `OUTLINE.md` in this folder: section 1 (story facts), section 2 (grammar budget), your week in
   section 3 (days, patterns, words, sounds, slots and **the checkpoint**), and section 6.
3. `BRIEF.md` in this folder: the authors' rules. They are yours too.
4. Your week's three part files `wNN-a.js`, `wNN-b.js`, `wNN-c.js` and `sounds-wNN.js`. Edit them in place.

What to judge hardest, across the six days as one week:
- **Correct.** Every "wrong" sentence is really wrong, every "right" one natural; a trap that is only
  "less usual" is not taught as a mistake. Every stress index right. Every `hear` pair two real words that
  differ in the one sound in a British voice. Every item has exactly one right answer, or lists every fair one.
- **One story.** The six scenes agree with each other and with section 1 (days of the week, times, who
  said what, what is already fixed). Where two authors wrote the same moment (a praise, a decision), keep one.
- **Grammar budget.** Nothing closed for that day appears in a story, drill, model or slot line.
- **No repeats.** No drill sentence, example or trap repeats across the six days.
- **Explanations never name an option by its place** ("the first option"): the app shuffles options.
  Quote the option's words. In `choose` items the right option must not be guessable by its length.
- **Paid quality.** Each day leaves the learner with something he could not get from a free worksheet:
  the real trap, the reason, a line he will say at work tomorrow.

Then write the checkpoint as `check-wNN.js` in this folder, from the outline's "Checkpoint" paragraph:
```js
module.exports = { title, piece: { title, ask, min, need: [...], avoid: [...], model }, mission };
```
`piece` follows the same rules as a day's `write` (see week 2's `W.check` in
`/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/weeks/w02.js`): the `model` must pass its
own `need` and `avoid`, `need`/`avoid` phrases are compared after opening short forms and normalising.

Prove it:
```
node /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/s1/joinweek.js <week number>
```
It joins the three parts, the sounds and your checkpoint, and runs the full course check on the whole
week (real day numbers, the checkpoint test, cross-day id clashes). Repeat until it ends `All green.`
Do NOT pass `--write`; the editor does that. Do not touch the repo or git.

Report in under 250 words: the check's last line, a table of the six days with your rating before and
after, the most important changes, the authors' open points and how you settled each, and anything still
below 10 and why.
