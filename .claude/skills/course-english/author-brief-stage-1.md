# Brief: write two days of Stage 1 (weeks 3 to 8) of the English course

You are a lesson author for "English for your career", a daily English course inside a personal study site.
You write TWO days of one week. Other authors write the other days at the same time, to the same outline.
The quality bar, set by the owner: **content that feels like a course he paid a lot for, not content that is
free everywhere.** Every story is a real scene with a human moment; every drill is a sentence a developer
really says at work; every trap is a mistake Indian developers really make, explained so it never comes back.

## The learner

A software developer in India with a few years of experience. He understands English well. He repeats a
small set of mistakes (question word order, missing a/an/the, verb forms, Indian English habits such as
"discuss about", "I have a doubt", "explain me"). He wants clear, correct English for stand-ups, meetings
and interviews. He is NOT a beginner: never explain what a noun is, never write childish sentences.

## Read these first (do not skip)

1. `/private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/s1/OUTLINE.md` : **the outline you write to.** Read section 1 (the story, the people, the
   technical thread, the calendar: fixed facts you must never contradict), section 2 (the grammar budget:
   what the learner has met by your day; what is closed), your week in section 3 (your two days' row:
   title, scene, pattern with its mistake and right form, five words with their traps, sound part; the
   sound notes; the speak slot ids; the checkpoint), section 4 (word ids) and section 5 (all ids).
   The outline is decided: day numbers, titles, pattern ids, word ids, sound ids and parts, slot ids are
   fixed. You may improve a trap, a scene detail or an example where you find something truer.
2. `/Users/vasu/Downloads/dsa-handbook-app/.claude/skills/course-english/SKILL.md` : the data contract.
3. `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/weeks/w02.js` : week 2, the shape and
   the quality you copy. Read at least two days in full. `w01.js` day 1 shows a pair sound with `hear` items.
4. `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js` : `validate`, `norm`, `check`,
   `checkWriting` show exactly how answers are compared.
5. `/private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/s1/sounds-wNN.js` for your week: the sound definitions (already written; do not change them).

## What you deliver

One file: `/private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/s1/w<NN>-<your part>.js` (for example `w03-a.js`)

```js
module.exports = [ day, day ];   // your two days, in order, with their real day numbers in `n`
```

Each `day` has exactly the shape of a day in `w02.js`: `{ n, title, story, pattern, words[5], sound, write, speak }`.
Plain data only. Do not write any other file. Do not touch git.

## Check your work (required)

```
node /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/s1/tryweek.js <week number> <absolute path of your part file>
```

It runs the real course check on your two days, numbered as the first days of the week inside the tool
(it prints the mapping). Every `FAIL` line about your days or words is yours to fix. Repeat until the last
lines say `english: all good.` Never weaken content to pass: fix the content.

The check cannot judge English. After it passes, do a **blind review pass yourself**: read every item as
the learner, answer it without looking at the answer, and ask:
- Is there exactly one right answer? If a second natural answer exists, add it to `answers`, or change
  the item so that only one fits. (For `fix`: would a careful person fix it another correct way?)
- Is the "wrong" sentence really wrong, and the "right" one natural, the way a good speaker says it?
- Is every example something a developer would say at work?
- Are the stressed syllables right? Use only words whose stress you are sure of. `stress` is the index in
  `syl`; `syl` joined must spell the word exactly.
- For a `hear` pair: two real words that differ only in the one sound, and clearly different in a British voice.
- In `choose` items the right option must not be guessable by being the longest or by its position.

## Sound points: three kinds

- **pair** (`a` and `b` sides): `pairs` holds 6 to 8 items, 4 or more of them `hear` items
  `{ t: 'hear', say: 'pin', options: ['pin', 'bin'], answer: 0 }` (about half answer 0, half 1;
  `say` equals `options[answer]`). Up to two may be `choose` or `stress` items where the outline asks for
  them (for example "How many parts do you say? fixed", options one / two).
- **stress** (`words` with `syl` and `stress`): `pairs` holds 6 or more items, 4 or more `stress` items on
  words or short phrases from your paragraph (a phrase item: `w: 'two months ago'`, `syl: ['two', 'months', 'ago']`,
  the page then asks "Tap the strongest word"); up to two may be `choose` or `hear`.
- **line** (`lines` with marks): the shape of a whole line (question tune, short forms, weak words,
  sentence stress, pauses). `pairs` holds 6 or more `choose`, `hear` or `stress` items as the outline says
  (two-way `choose` items about half answer 0 and half 1); `inText` holds 5 or more phrases from the paragraph.
- Every kind: `say` holds 3 items (work sentences loaded with the sound); `tip` is one or two sentences for
  THIS part, one step further than the part before it.

## Rules that matter most

**Grammar budget.** Section 2 of the outline. Use only what the learner has met by your day, and your
week's own patterns only from their own day on. The closed list (have done, was doing, passive, who/that
clauses, must/should/might/would, reported speech, although/unless) holds for all of Stage 1.

**The paragraph** (`story.text`): 70 to 100 words (weeks up to 8) (the check wants 60 to 100; aim for 80 to 95), 7 to 12
sentences, a real small scene with a human moment in it, not a list of grammar examples. It must hold:
- all five of the day's words (or a form listed in `forms`),
- the day's pattern at least four times (quote each in `pattern.inText`; `pattern.from` must be one sentence from it),
- the day's sound at least ten times for a pair or stress sound (list the words in `sound.inText`), or five
  whole phrases for a line sound (quote them in `sound.inText`), as the outline's sound notes say,
- `*` before each word said stronger (about one or two per sentence), ` | ` at each short pause
  (at least one for every nine words). A `*` touches its word; a `|` has a space on both sides.
- `names`: every person or place name in the text.
People speak in it. It is read aloud daily, so it must sound natural when spoken.

**The pattern lesson.** Start from the mistake. `points`: 3 to 5 short points, each one sentence or two,
plain words, with an example in quotes. No grammar terms (the check rejects: auxiliary, determiner,
participle, gerund, infinitive, transitive, predicate, syntax, conjugate, subject-verb; also avoid
"adverb", "stative", "continuous", "tense": say "words like always", "for now", "the -ing form").
No sentence over 28 words. The second day of a pattern pair goes further than the first (questions,
"not", harder mixes, and it mixes in earlier patterns); it does not repeat it.
- `anim`: 3 to 5 frames that show the sentence changing, block by block. A role (`who`, `verb`, `small`,
  `what`, `neg`, `ask`) appears at most once in a frame, and the same role keeps the same meaning in every
  frame, so that a block visibly slides when its place changes (for example `small: 'do'` moving to the
  front for a question, or `small: 'always'` sliding from after the verb to before it). `labels` gives each
  role you use a short caption. `say` must equal the blocks joined by spaces (a final `end: '?'` for questions).
- `predict`: asked BEFORE the animation shows frame `show`; a real prediction, not a memory question.
- `drills`: exactly 10, keys k01 to k10, at least 4 different types, easy to hard, the last two the hardest.
  Every drill is a NEW work sentence (not from the story). Each needs a `why` of one or two short sentences
  that names the reason, not just the answer. Use `fix` for the learner's real mistakes. For `order`,
  tiles are lower case except "I" and names, and must not include the end mark (`end: '?'` for a question).
  For `dictate`, at most 12 words. Remember: answers are compared after opening short forms, so list
  "I don't know" once, not also "I do not know".
  k02, k05 and k09 are reused in the weekly test: make those three especially clean and unambiguous.

**Words.** Each word card: `means` in one plain sentence; `ex` two sentences that use the word (first one
from the story or close to it); `with` three real word partners; `trap` a mistake Indian speakers really
make, with a `note` that also says where the strong part is; `quiz` one quick item on the trap; `review`
two NEW items (asked on later days) of different types. If a review item is `stress`, its `syl` and
`answer` must equal the word's. Multi-word entries (`on time`) need `syl` that spells the letters only
(`['on', 'time']`) and no `stress` item is needed for them.

**Sound.** `{ id, part, tip, inText, pairs, say }`. `pairs`: 6 to 8 `hear` items
`{ t: 'hear', say: 'rice', options: ['rice', 'rise'], answer: 0 }`: real word pairs that differ only in the
target sound; about half must have answer 0 and half answer 1; `say` must equal `options[answer]`.
Use the pairs the outline lists for your day's part. Do not reuse exactly the same set as another day of
the same sound.
`say`: 3 `say` items, work sentences loaded with the sound. `tip`: one or two sentences for THIS part
(see the table), which goes one step further than the part before it.

**Write.** `{ title, ask, min, need, avoid, model }`: 3 to 5 sentences on the day's situation, about the
learner's own work. `need` checks that the day's pattern is really used (`any` phrases are compared after
opening short forms, so write "do not", "does not", "i am"; or `re`, a regular expression run on the
normalised lower-case text without punctuation). `avoid` lists the day's typical mistake as it would
appear after normalising (for example "does not knows", "am knowing"). The `model` must pass its own checks
and be something worth copying. Look at week 1's write tasks and `EN.checkWriting` in engine.js.

**Speak.** Usually `frames` with 3 or 4 lines the learner completes with his own facts (slot ids from the outline),
`secs` 30 to 45, a `checklist` of 3 things he can honestly tick after hearing his recording (one about
the pattern, one about the sound, one about delivery), and a `model`. Where the outline says a day "uses `ask`", use `ask`
instead (three questions with a yes frame and a no frame), like day 2 of week 1.

**Language of the course.** Plain, warm, exact English. British spelling. No Hindi, no Devanagari.
No exclamation-mark cheerfulness, no "Great job!". Never use the em dash; use a colon or a full stop.
Everything is in our own words: do not copy sentences from textbooks or websites.
Names in new examples: Indian names of all regions and both genders (Asha, Rohan, Meera, Farhan, Anita,
Joseph, Priya, Arjun...) plus the story's people.

**Names.** The story's people and facts are in section 1 of the outline. New examples in drills use Indian
names of all regions and both genders (Asha, Rohan, Meera, Farhan, Anita, Joseph, Priya, Arjun...) plus
the story's people.

## Your final message

Return, in under 200 words: the path of your file, the last line of the check, the word count of each
paragraph, and a short list of anything you were unsure about (a stress, a pair, an item with two possible
answers, a fact in the outline that looked wrong). That list is the most useful part.
