# Author brief: "Use it" tasks (build, upgrade, role-play) for the daily lessons

You write the new long exercise types for some weeks of "English for your career". Read first:
`.claude/skills/course-english/SKILL.md` (who the learner is, the rules for all content, the pitfalls), then each of
your weeks' file `web/courses/english/js/weeks/wNN.js` in full: its story (six days, one paragraph a day), its
patterns and its speaking tasks. Your items belong to that story and its people.

Do NOT edit any file in `web/`. You write one part file per week, and the editor joins them.

## Where the items go

A day gets a `use` list, shown as the step "Use it" right after the drills (pattern, drills, use it, words, ...).
- **Days 1 to 5 of every week: one `build` or `upgrade` item each** (a second is allowed where time allows).
  Mix the two: at least two of each per week. Day 6 may have one too.
- **One `role` item per week**, on the day whose story and pattern it fits best (often a mix day, 2, 4 or 6).
- **Time.** The whole session with a full warm-up must stay under 30 minutes (`EN.dayTime`). Budget: build 12 s +
  20 s a step; upgrade 50 s; role 25 s + 35 s a turn. The tool prints each day's minutes; some later days have only
  about two minutes left, so a three-turn role-play may need a day with more room, or two turns.

## The grammar budget

An item on day n uses only patterns taught on days 1 to n (see each day's `pattern.name` in the week files and the
plan in `js/plan.js`), plus plain everyday forms already used in earlier stories. A week 3 item has no past tense
(week 4); a week 6 item has no "will" (week 7); nothing before week 9 has "I have done"; nothing before week 20 has
"had done". When the model line needs a form not yet taught, choose another sentence.

## The three types

### build: grow a sentence one block at a time
```js
{ t: 'build', start: 'I fixed it.', why: 'One block at a time: what, which one, when.', steps: [
  { add: 'the bug', answers: ['I fixed the bug.'], bad: ['I fixed bug.'] },
  { add: 'login', answers: ['I fixed the login bug.'], bad: ['I fixed the bug of login.'] },
  { add: 'yesterday', answers: ['I fixed the login bug yesterday.', 'Yesterday I fixed the login bug.'], bad: ['I have fixed the login bug yesterday.'] },
] }
```
- The learner sees the sentence so far in an edit box and works the block in, then types or edits the whole sentence.
- `start`: 3 to 6 words. 2 to 4 steps (3 is best). The last sentence at most about 16 words.
- `add` is the literal words that must appear in the new sentence (compared after `EN.norm`: case and punctuation
  ignored, "I'm" = "I am", 0 to 20 = words). Every answer holds it, and grows the sentence.
- `answers`: EVERY natural order a good speaker would type (a time phrase at the start or the end; "also" in its
  places). The first answer is the model. Each answer: a capital and an end mark.
- `bad`: one or more forms a learner really produces at that step (the day's mistake: the missing "a", the wrong
  preposition, the -s, "since two years"). They must not be in answers; the check proves they are refused.
- The build should practise the day's pattern: the block that is added is where the mistake lives.

### upgrade: the same message, said the professional way
```js
{ t: 'upgrade', ask: 'To Kavita, your team lead, on the team chat', plain: 'Send me the access today.',
  answers: ['Could you give me access to the service today, please?', 'Could you please give me access today?', 'Can I get access to the service today, please?'],
  need: [{ label: 'Ask with "could you" or "can I"', any: ['could you', 'can you', 'can i', 'could i', 'would you'] }, { label: 'Say what you need: access', any: ['access'] }],
  avoid: [{ label: 'Not "kindly do the needful": say what you need', any: ['do the needful', 'kindly'] }],
  bad: ['Kindly do the needful and give access today.', 'Give me access today.'],
  why: 'A request to a colleague is a question with "could you", and it names the thing you need.' }
```
- `plain` is a real sentence an Indian developer might say or write: too direct, rude, vague, or an Indian English
  habit ("do the needful", "revert back", "prepone", "I have a doubt", "kindly", "myself Vikram", "itself", "only").
  Call a habit a habit: it is understood in India, but it confuses people outside.
- `ask`: who, and where (on chat, in an email, in a meeting, in an interview), in plain words.
- `answers`: 3 or more good versions. A typed answer equal to one of them is right.
- `need` (1 to 3 checks) and `avoid` (1 to 3) let OTHER good answers pass: a text is right when it holds every need,
  hits no avoid, is not the plain sentence, and has at least 40 per cent of the first answer's words (and 3 or more). Make `need` broad
  (several ways of asking politely, several words for the thing) and `avoid` narrow.
- `avoid` with `any` matches a phrase anywhere, so it must be a phrase no correct sentence contains. A question-shaped
  mistake goes in `begins` (fails only when a sentence starts with it). Test each avoid against right sentences.
- `bad`: 2 or more weak answers that must be refused (the habit kept, still rude, the key fact missing).
- The upgrade should use the day's pattern where it fits (a "could you" request in week 3, a past report in week 4,
  "I have done" in week 9) and the week's situation.

### role: one side of a short scene
```js
{ t: 'role', title: 'The access is late', who: 'Kavita, your team lead',
  scene: 'Monday stand-up. You are waiting for access to the auth service, and Kavita asks about your bugs.',
  turns: [
    { they: 'Vikram, how are the three bugs going?', ask: 'Say you know the reason for two of them.',
      need: [{ label: 'Say you know the reason', any: ['i know the reason', 'i know why', 'i know what causes'] }, { label: 'Say how many: two', any: ['two'] }],
      model: 'I know the reason for two of them.', bad: ['I am knowing the reason for two.', 'Two.'] },
    { they: 'And the third one?', ask: 'Say you do not understand it yet, and that you need access to the auth service.',
      need: [{ label: 'Say you do not understand it yet', any: ['i do not understand', 'i am not sure'] }, { label: 'Ask for access', any: ['access'] }],
      avoid: [{ label: 'Say "I do not understand", not "I am not understanding"', any: ['not understanding'] }],
      model: "I don't understand the third one yet. I need access to the auth service.", bad: ["I'm not understanding it.", 'Access is needed.'] },
  ],
  end: 'OK. I will ask Varsha to give you access today.',
  why: 'A clear stand-up answer: what you know, what you do not, and what you need.' }
```
- 2 to 4 turns. The app says `they` aloud with the device voice, so write it as ordinary spoken English (no stars,
  no bars, at most 40 words, numbers as a person would say them). `end` (optional) is their closing line.
- `ask` tells the learner what to say, in plain words, without giving the words away.
- Each turn has `answers` (a short fixed reply) or `need` (free reply). The learner may SAY the line: a machine then
  writes it down without punctuation and may mishear a word, so `need` checks key words, not exact phrases.
- `model`: the line shown after the learner answers. It must pass its own checks (the tool proves it).
- `bad`: one or more weak lines per turn that must be refused.
- The scene is the week's situation, with the week's people, using the week's patterns (and only what is taught).

## Rules for all items
- Plain English, short sentences, British spelling, no Hindi, never the em dash (use a colon or a full stop).
- `why` and `ask`: plain words, no grammar terms (no "auxiliary", "participle", "gerund", "infinitive", "clause",
  "modal", "tense"...), sentences of 28 words at most.
- Never name an answer by its place ("the second one").
- Never teach as wrong what good speakers say. "I'd", "can't", "Hi"/"Hello" both fine; British and American both fine.
- Realistic work: tickets, stand-ups, code review, a client call, an email to a manager, an interview. Paid-course
  quality: each item should feel like something the learner will really say next month.
- Keep the story's facts: names, days, numbers, who did what. Read the whole week first.

## How to write and check

1. Write `<parts folder>/wNN.js` for each of your weeks:
   ```js
   module.exports = { 49: [ { t: 'upgrade', ... } ], 50: [ ... ], ... };   // day number: list of items
   ```
2. Run `node /Users/vasu/Downloads/eh-exercise-types/.claude/skills/course-english/build/adduse.js <absolute path of the part file>`
   until it prints "clean" for your days (it runs the real course check on a throwaway copy). Never pass `--write`.
3. A blind pass: for every item, write two or three answers a learner would really give (good ones in other words,
   and wrong ones) and test them:
   ```
   node -e "const EN=require('/Users/vasu/Downloads/eh-exercise-types/web/courses/english/js/engine.js'); const it=require('<part>')[49][0]; console.log(EN.check(it, 'my answer'), EN.checkLine(it, 'my answer'))"
   ```
   (for a build use `EN.checkStep(it, stepIndex, text)`; for a role turn `EN.checkLine(it.turns[k], text)`).
   A good answer refused means `need` is too narrow or an answer is missing; a wrong one accepted means a `need` or
   `avoid` is missing. Fix both.
4. Rate each week out of 10, honestly (realism, tie to the story and pattern, accepted answers, the grammar budget,
   natural English), and improve anything under 9.

## Report (your final message)
Per week: the day and type of each item with its first answer or title (one line each), the minutes of the longest
day, your rating with one line of reason, and anything you were unsure of (a second right answer you could not
decide, a pattern you were not sure was taught yet).
