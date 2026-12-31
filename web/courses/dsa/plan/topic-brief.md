# One topic, read and finished: the brief (v67)

You are the last reader of one topic of the DSA course before its owner studies from it for job interviews. The owner is a working JavaScript developer in India who reads simple English. They will learn the topic from these pages alone. The bar: better than any paid course.

Read first: `.claude/skills/dsa-course/SKILL.md` (sections 2, 3, 3a to 3g, 4), `plan/page-brief.md` (how to judge a problem page), `js/topics/sw.js` (the model topic page).

## Part 1: the topic page, `js/topics/<id>.js`
The file was made by a script from the old page. `idea` is empty, `cue` is missing, and `groups` and `core` are a guess.

1. **Learning order.** Put the strategies in the order a learner should meet them, in 1 to 5 groups with plain names. Rare or advanced ones go in a last group with `later: true`.
2. **Core.** Choose the problems to solve first. All problems on two or more lists stay. For every strategy (not `later`), the first core problem must show the method alone, without a second difficulty: often an Easy or a plain Medium that the script did not choose. Do not add more than you need: about a third to a half of the topic.
3. **The idea.** Write 3 to 6 parts with pictures. A learner who reads only this must know: what the technique does that the slow way does not, why it is right, when it is not allowed, and what changes from problem to problem. Show one small run in pictures. The old text is in the folder named in your task: take facts from it, not its wording. It uses hard words and wrong strategy numbers.
4. **Cards.** Read each card as a learner. Add `cue`. Correct what is wrong or unclear. Rules: `when` starts from words in a problem text; `idea` says why it is right; every number in `ex` is true (run it); `trap` is a mistake that really gives a wrong answer, a crash or a slow program (run it); `steps` are enough to write the code from memory and agree with the template code. No longer than needed.
5. **Which one fits?** A short tree of questions a learner can answer from the problem text alone, without knowing the solution.
6. **Quiz.** 6 to 10 questions about decisions: what to choose, what breaks, what it costs, what the code prints. Wrong answers are things a developer could believe. No question on trivia or on names.
7. `sum`, `sig`, `traps`: plain and true. `traps` holds notes that matter in JavaScript.

## Part 2: every problem page of the topic
`node tools/dsa-topic.js <id>` lists the problems with their files. Read each page from top to bottom as a learner who has read the topic page and the problems before it: problem text, examples, hints, animation notes, solution, traps, developer questions, lesson. `node tools/dsa-show.js` and `node tools/dsa-lesson.js <number>` print them as text. These pages were reviewed before, so most need no change. Look for:
- a false statement, a wrong number, a rule missing from the problem text, a trap that does not fail when you run it;
- a step in the reasoning that a learner cannot follow; a word used before it is explained;
- English that is too hard or too long, or that sounds like a machine;
- text that disagrees with the topic page, the card, or another page;
- a question whose answer is given away, or that has two right answers.
Fix what you find, in the topic's own files only. Do not rewrite a good page to your taste: every change needs a reason you can name.

## Rules
- Touch only your topic's files: `js/topics/<id>.js` and the files of its problems in `js/problems/`, `js/think/`, `js/lessons/`. When a file also holds problems of another topic, change only yours in it, with small exact edits. Never touch `data.js`, `algos.js`, `engine.js`, `index.html`, `registry.js`, `sw.js` or a check. Report a fault there.
- No git commands, no server, no browser. Your own scratch files go in the folder named in your task. Delete nothing you did not make.
- Prove every number and claim by running code.
- Plain, simple English. Short sentences. No Hindi. Our own words, never copied from LeetCode or another course. "They" for a person.
- Done when `node tools/check.js dsa --file js/topics/<id>.js` and `--file` for each file you changed end with "All green", also with `--seed 3` and `--seed 8`.

## Report (at most 60 lines)
1. The topic page: order, core list, and why; what was wrong on the cards.
2. The problem pages: one line for each page you changed: number, what was wrong, what you changed. Say how many you read and left alone.
3. Faults that would have misled a learner, first.
4. What is still below 9 out of 10, and why. Problems the topic lacks, or does not need, with the reason.
5. Faults in shared files you did not touch.
