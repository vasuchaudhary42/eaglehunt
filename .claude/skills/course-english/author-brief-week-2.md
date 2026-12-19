# Brief: write two days of week 2 of the English course

You are a lesson author for "English for your career", a daily English course inside a personal study site.
You write TWO days of week 2. Two other authors write the other four days at the same time.

## The learner

A software developer in India. He understands English well. He repeats a small set of mistakes
(question word order, missing a/an/the, verb forms, Indian English habits such as "discuss about",
"I am having a doubt", "explain me"). He wants clear, correct English for stand-ups, meetings and interviews.
He is NOT a beginner: never explain what a noun is, never write childish sentences. Every sentence in
the course is one a working developer could really say or hear at work.

## Read these first (do not skip)

1. `/Users/vasu/Downloads/dsa-handbook-app/.claude/skills/course-english/SKILL.md` : the contract.
2. `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/weeks/w01.js` : week 1, written by hand.
   **This is the quality and the exact shape you copy.** Read at least days 5 and 6 in full (they are the
   closest to your days), and day 1 for a pair sound (`hear` items).
3. `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js` : `validate`, `norm`, `check`,
   `checkWriting` show exactly how answers are compared.
4. `sounds.js` in this folder: the two sound definitions of week 2 (already written; do not change them).

## What you deliver

One file: `/private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/w02/part-<your part>.js`

```js
module.exports = [ day, day ];   // your two days, in order, plain data only
```

Each `day` has exactly the shape of a day in `w01.js`:
`{ n, title, story, pattern, words[5], sound, write, speak }`. No functions, no comments needed.
Do not write any other file in the repo. Do not touch git.

## Check your work (required)

```
sh /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/w02/trypart.sh <absolute path of your part file>
```

It runs the real course check on your two days (numbered 7 and 8 inside the tool, whatever their real
numbers). Every line that starts with `FAIL` and mentions day 7, day 8 or one of your words is yours to fix.
Repeat until the last line is `english: all good.` Never weaken content to pass: fix the content.

The check cannot judge English. After it passes, do a **blind review pass yourself**: read every item
as the learner, answer it without looking at the answer, and ask:
- Is there exactly one right answer? If a second natural answer exists, add it to `answers`, or change
  the item so that only one fits. (For `fix`: would a careful person fix it another correct way?)
- Is the "wrong" sentence really wrong, and the "right" one natural, the way a good speaker says it?
- Is every example something a developer would say at work?
- Are the stressed syllables right? (No dictionary is installed: be careful and use only words whose
  stress you are sure of. `stress` is the index in `syl`. `syl` joined must spell the word exactly.)
- For a `hear` pair: the two words must be real words that differ only in the one sound.

## The story so far (week 1)

Vikram Verma is a new web developer at a software company in Vadodara. The team builds a travel app;
Vikram writes the code for the search page. People: **Vivian West** (his manager; often with clients),
**Kavita** (lead of the backend team, an excellent engineer; has a meeting with every developer on Monday),
**Vidya** (tester; friendly; reports every bug), **Waseem** (designer), **Varsha** (architect; owner of the
design). Every Wednesday there is a review. Stories are told in the present tense ("Vikram asks", "says Vidya").

Week 2 is Vikram's second week: **his daily work and the stand-up** (a short team meeting every morning
at 9:30, led by Kavita, where each person says what they are working on and what blocks them).

## The six days of week 2 (yours are marked in your task message)

| Day | Title | Story scene | Pattern (id) | Five words (id = the word; see notes) | Sound |
|---|---|---|---|---|---|
| 7 | Ask with do and does | Monday. Before his first stand-up Vikram asks Vidya how it works: "Do you speak every day? Does Kavita ask questions? What does she ask?" | `do-ask`: questions with do / does. Mistake: "You work here? Does she knows?" Right: "Do you work here? Does she know?" (does takes the -s, the verb loses it) | explain (trap: "explain me" -> "explain it to me"), attend ("attend to the meeting" -> "attend the meeting"), discuss ("discuss about" -> "discuss it"), task ("many works" -> "many tasks / a lot of work"), minute ("a five minutes call" -> "a five-minute call"; said MIN-it) | `s-z` part 1: train the ear, s or z |
| 8 | Say what you don't know | Tuesday. Vikram cannot run the deploy script. He tells Kavita plainly: "I don't have access. It doesn't work on my machine. I don't understand this error." She does not mind; she helps. | `do-not`: don't / doesn't. Mistake: "He don't know. It doesn't works. I not have access." Right: "He doesn't know. It doesn't work. I don't have access." | access ("access for the server" -> "access to the server"; AC-cess), permission ("take permission" -> "ask for / get permission"), error ("getting error" -> "getting an error"), machine (ma-CHINE; "on my machine" not "in my machine"), environment (en-VI-ron-ment; "the test environment"; "in production" has no "the") | `s-z` part 2: which verbs end in s (after p, t, k, f) and which in z |
| 9 | Say how often | Wednesday. Vikram now sees the team's habits: Kavita always starts on time; Vidya usually speaks first; Waseem is often late; the stand-up never takes more than ten minutes. | `always-order`: always / usually / often / sometimes / never go before the main verb, but after am / is / are. Mistake: "I go always by bus. She always is late." Right: "I always go by bus. She is always late." | usually (said "YOO-zhu-ly", three parts are fine: u-su-ally is hard; pick a clear syl split), sometimes ("sometime" vs "sometimes"; position at the start or before the verb), on time (id `on-time`; "on time" = not late, "in time" = early enough), late ("late by ten minutes" -> "ten minutes late"; "lately" means "recently"), schedule (noun and verb; "as per schedule" -> "on schedule") | `s-z` part 3: the extra part after s, sh, ch, x: fix-es, finish-es, watch-es; mixed in sentences |
| 10 | Ask about habits | Thursday. Vidya asks Vikram about his own habits: "Do you usually test your own code? How often do you push? Do you ever work on Sunday?" He answers with never, hardly ever, every day, twice a week. | `always-mix`: the same words in questions and with "not", and time phrases at the end: "Do you usually...?", "How often do you...?", "I don't usually...", "every day / twice a week" go at the end. Mistake: "Do usually you test? I every day push." Right: "Do you usually test? I push every day." | never ("I don't never" -> "I never"; "never" needs no "not"), hardly ("I work hardly" does not mean hard: "hardly" = almost not; "hardly ever"), think ("I am thinking it is right" -> "I think it is right"), both ("both are not ready" -> "neither is ready"; "both of them"), through ("go through the code"; said "throo"; not "though") | `th` part 1: train the ear, th or t (three / tree, thin / tin, thank / tank, both / boat, through / true) |
| 11 | Say what is different this week | Friday. Vikram usually works on the search page. This week he is working on the payment page with Kavita, because another developer is on leave. | `now-or-always`: "I work" (always, every day) or "I am working" (now, this week, for a short time). Mistake: "I am working here every day. Now I write the report." Right: "I work here every day. Right now I am writing the report." | currently ("presently I work" -> "currently I am working"; CUR-rent-ly), temporary (TEM-po-ra-ry; "a temporary fix"), together ("we both together did" -> "we did it together"; to-GETH-er), another ("another bugs" -> "another bug"; one word), instead ("instead to test" -> "instead of testing"; in-STEAD) | `th` part 2: the th with voice, th or d (they / day, then / den, there / dare, those / doze, breathe / breed) |
| 12 | Give your stand-up update | Saturday is off; this is the next Monday. Vikram gives his own update at the stand-up, clearly, in six or seven sentences: what he is working on, what he knows, what he does not understand yet, what he needs, what he wants to finish by Thursday. Kavita says: "Clear update. Thank you." | `know-not-ing`: know, understand, need, want, like, have (= own), believe never take -ing. Mistake: "I am knowing the answer. I am not understanding. I am having two tasks." Right: "I know the answer. I don't understand. I have two tasks." | know ("I am knowing"; "know about"), need ("I am needing access" -> "I need access"; "need to do"), want ("I want that you check" -> "I want you to check"), understand ("I am not understanding" -> "I don't understand"; un-der-STAND), by (id `by`; "I will finish it till Thursday" -> "by Thursday"; "by" = not later than) | `th` part 3: both th sounds in whole sentences |

Notes on the table:
- The word list is fixed (other authors must not reuse your words, and you must not use theirs as "words").
  You may adjust a trap if you find a better, truer one, but keep the word and its id.
- Pattern ids, sound ids and parts, day numbers and day titles are fixed.
- Word ids already used in week 1 (never reuse): developer, manager, review, advice, welcome, nervous,
  introduce, colleague, available, client, designer, architect, expert, owner, responsible, problem,
  message, question, reply, excellent, update, status, report, finish, enjoy, describe, feature, agree,
  carefully, family.
- Speak slots already used (never reuse): name, job, company, city, team-a, team-b, team-role, team-name,
  my-part, lead, role, team, q-about, do-1, do-for, mgr-does, tester-does, mon, mgr-has, opinion.
  Name your new slots `su-...` (stand-up), for example `su-working-on`. Slots become the learner's saved
  "My lines": by day 12 they should add up to his own real stand-up update.

## Rules that matter most

**Grammar budget.** Use only what the learner has met: am / is / are, a / an / the, the present simple
(week 1), and week 2's own patterns up to your day (in the order of the table). Stories and drills stay in
the present. No past tense (it is week 4), no "will" (week 7), no "have done" (week 9). "can" is fine.
For days 7 to 10 avoid "am / is / are + -ing" in drills (it is taught on day 11); a story may use it lightly only on days 11 and 12.

**The paragraph** (`story.text`): 70 to 100 words (the check wants 60 to 100; aim for 80 to 95), 7 to 12
sentences, a real small scene with a human moment in it, not a list of grammar examples. It must hold:
- all five of the day's words (or a form listed in `forms`),
- the day's pattern at least four times (quote each in `pattern.inText`; `pattern.from` must be one sentence from it),
- the day's sound at least ten times (list the words in `sound.inText`; for `s-z` these are words that
  end in the -s ending, for `th` words with th).
- `*` before each word said stronger (about one or two per sentence), ` | ` at each short pause
  (at least one for every nine words). A `*` touches its word; a `|` has a space on both sides.
- `names`: every person or place name in the text.
People speak in it. It is read aloud daily, so it must sound natural when spoken.

**The pattern lesson.** Start from the mistake. `points`: 3 to 5 short points, each one sentence or two,
plain words, with an example in quotes. No grammar terms (the check rejects: auxiliary, determiner,
participle, gerund, infinitive, transitive, predicate, syntax, conjugate, subject-verb; also avoid
"adverb", "stative", "continuous", "tense": say "words like always", "for now", "the -ing form").
No sentence over 28 words. The second day of a pattern pair goes further than the first (questions,
"not", harder mixes, and it mixes in week 1 patterns); it does not repeat it.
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
Good s / z pairs: rice / rise, price / prize, bus / buzz, ice / eyes, peace / peas, place / plays, race / raise,
loose / lose, once / ones, pence / pens, niece / knees, hiss / his. Good th pairs: three / tree, thin / tin,
thank / tank, both / boat, through / true, thought / taught, bath / bat, they / day, then / den, there / dare,
those / doze, breathe / breed, than / Dan. Do not reuse exactly the same set as another day of the same sound:
part 1 takes the first half of each list, part 2 the second half, part 3 a mix.
`say`: 3 `say` items, work sentences loaded with the sound. `tip`: one or two sentences for THIS part
(see the table), which goes one step further than the part before it.

**Write.** `{ title, ask, min, need, avoid, model }`: 3 to 5 sentences on the day's situation, about the
learner's own work. `need` checks that the day's pattern is really used (`any` phrases are compared after
opening short forms, so write "do not", "does not", "i am"; or `re`, a regular expression run on the
normalised lower-case text without punctuation). `avoid` lists the day's typical mistake as it would
appear after normalising (for example "does not knows", "am knowing"). The `model` must pass its own checks
and be something worth copying. Look at week 1's write tasks and `EN.checkWriting` in engine.js.

**Speak.** Usually `frames` with 3 or 4 lines the learner completes with his own facts (slots `su-...`),
`secs` 30 to 45, a `checklist` of 3 things he can honestly tick after hearing his recording (one about
the pattern, one about the sound, one about delivery), and a `model`. Day 10 should use `ask` instead
(three questions with a yes frame and a no frame), like day 2 of week 1.

**Language of the course.** Plain, warm, exact English. British spelling. No Hindi, no Devanagari.
No exclamation-mark cheerfulness, no "Great job!". Never use the em dash; use a colon or a full stop.
Everything is in our own words: do not copy sentences from textbooks or websites.
Names in new examples: Indian names of all regions and both genders (Asha, Rohan, Meera, Farhan, Anita,
Joseph, Priya, Arjun...) plus the story's people.

## Your final message

Return, in under 200 words: the path of your file, the last line of the check, the word count of each
paragraph, and a short list of anything you were unsure about (a stress, a pair, an item with two possible
answers, a rule in this brief that was unclear or wrong). That list is the most useful part.
