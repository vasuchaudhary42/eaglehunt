# The strategy page of a topic: the brief (v69)

The owner approved the Arrays and strings page (2026-12-31) and wants the other topics the same way. They are a JavaScript developer who prepares for interviews and reads simple English. **`js/topics/arrays.js` is the model: read all ten `strat` cards of it before you write.** Read also sections 3 (panels), 3g and 4 of `.claude/skills/dsa-course/SKILL.md`.

## What the learner sees, for one strategy at a time
Name; "In interviews" (`aka`); "Use it when" (`when`); the task with input and output; the first idea (code) beside **the strategy in steps** and why it works; pictures ("See it"); "Watch it run" (animation, code hidden); **"Your turn"**: a code box where they write the code from the steps and run it; "Show the code" (closed) with cost and common bug (`trap`); the problems, each with a Hint (`pw`) and, inside it, the key lines (`keys`).
So the steps must be enough to write the code **without seeing it**: every start value, every exact condition, what is returned.

## What you write: new fields in `show` of every card
| Field | Rule |
|---|---|
| `num` | The main problem: a problem of this card, usually the first of `go`, the one that shows the strategy alone. Its tested page code IS the code of the card. |
| `task` | At most 25 words. The task of problem `num`, in our own words. Rewrite it when the old task was another one. |
| `fn` | The name in the tested code of `num`. `first` uses the same function name and the same parameter names. |
| `aka` | The name an interviewer uses, at most 60 characters ("Floyd's tortoise and hare"). Real names only. |
| `steps` | 3 to 5 steps, at most 34 words each, for exactly the tested code: same variable names, same order. Code in backticks. |
| `why` | At most 32 words: why it is right, not what it does. |
| `play` | The input of the animation, in the shape of the presets. Small: it must fit a phone, at most 80 steps. It must give `tests[0]`. Choose one that shows the point and where the first idea is slow or wrong. |
| `args` or nothing or `run` | How the learner's code is called. Plain arguments: `args: d => [d.a, d.k]` (and `mut: true` when the answer is the changed first argument). The problem has its own `call` (trees, lists, classes): write neither. It has no `call` and needs conversion: `run: (f, d) => ...` returning the same JSON as the animation's answer; it may use only `DSA` and `f`. |
| `given` | Only when the learner cannot know it: at most 30 words shown above the code box. "A node has `val`, `left` and `right`. A missing child is `null`." or "`Heap` is ready: `new Heap((a, b) => a - b)`, `push`, `pop`, `peek`, `size`." Check the field names in the tested code. |
| `draw` | `() => [...]`, 1 to 5 pictures of `tests[0]` that show the moments that matter, with the panel helpers. A short label says what to see. Trees with `TR`, graphs with `GR`, lists with `CH`. When `pics` already draws the input tree, do not draw the same tree again without new information. |
| `pw` | For every OTHER problem of the card, at most 45 words: a hint, what changes against the main problem. It must be enough to start, and it does not hold code. |
| `keys` | For every OTHER problem: ranges of lines of its tested code, `{ 48: [[2, 8]] }`. Only the lines where the strategy stands; every variable must be introduced inside them; no lone `}` at the ends that belongs to something not shown. |
| `first` | Stays when it fits the main problem. It runs on `tests`. What most people write first: slow, much memory, or wrong (`gives`). |
| `best` | Only `{ say }` now: the cost, then the one reason. Remove `lines`. (Only a card WITHOUT any problem keeps `best.lines`, and has no `num`, `play`, `args`, `pw`, `keys`; it keeps `tests`, gets everything else, and `anim` stays or is null.) |
| `tests` | 3 or more, `tests[0]` = the example shown. With `call`, `in` and `out` as before. `in` must describe the same input as `play`. |
Update `n`, `cue`, `when`, `idea`, `ex`, `steps`, `trap`, `go`, `anim` only where they now disagree with the new main problem or are wrong. **`trap`**: the mistake must really give the result it names with the tested code of `num`: change that line, run it, see it.
`n` is the thing to do ("Shrink the borders"), at most five words. `cue` is what stands in the problem text.
Groups (`groups[].n`, `hint`) become the families of a tree at the top of the page: at most 5, a short name and a hint of a few words.

## Tools (run from `web/courses/dsa`)
- `node <scratch>/work/code.js 121 169`: tested code with line numbers, how it is called, presets.
- `node check.js --file js/topics/<id>.js`: must end "All green", also with `--seed 3` and `--seed 8`. The new rules start for a card as soon as it has `steps`. It runs the tested code on your `play`, the examples and 60 random inputs, and the first idea on `tests`.

## Rules
- Change only `js/topics/<id>.js` of your topics. Another author works on every other file at the same time. No git, no server, no browser, no shared files. Never read `.output` files.
- Scratch files only in your own folder.
- Do not remove `idea`, `which`, `quiz`, `traps`, `sig`: they stay in the file (not shown).
- A problem that fits its strategy badly: do not move it, report it (number, better card or a new card, reason).
- Plain, simple English, short sentences, common words, no Hindi, no em dash in a sentence. "They" for a person. Our own words, never copied.
- Prove every number and claim by running code. When the check is green, do a blind pass: hide the code, write the program from your steps alone, run it against the answers. If you needed something that the steps do not say, fix the steps.

## Report (at most 30 lines)
Cards done; problems that fit badly; shared faults you saw (not fixed); steps where the blind pass failed first; anything you are unsure of.
