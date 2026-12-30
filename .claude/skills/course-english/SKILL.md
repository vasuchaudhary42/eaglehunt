---
name: course-english
description: The English course in EagleHunt (web/courses/english), "English for your career" - 144 lessons of about 20 minutes in 24 units, each unit ending with its unit test, talk and mission (story, sentence pattern, words, sound, a paragraph read aloud, speaking), the weekly talk partner (a prompt for ChatGPT or Claude and the report that comes back), the word check for recordings (POST /api/speech on Workers AI), the mistake bank and word reviews saved in english.p, the week file contract (js/weeks/wNN.js), the engine both the page and check.js use (js/engine.js), the page layout (Home with one Continue, one Review queue, Library as reference, Practice, Progress, Settings) and what the check enforces. Load before writing or changing a lesson, an exercise type, the session flow, the read-aloud tool, the talk-partner prompt or report format, or the speech route.
---

# The English course

Started 2026-12-17. The plan the owner approved is in `~/.claude/plans/memoized-dazzling-dongarra.md`; the screen designs are on a design canvas (link in that plan). This skill is the working contract.

## The layout (2026-12-21, branch `feat/english-clear`)

The rule: every page clear and not cluttered, one thing to do next, nothing dated. The learner studies on irregular days, so nothing is ever "missed" and no wording says "today", "tomorrow" or "before tomorrow". Words: a **lesson** (was "day"), a **unit** (was "week"), a **unit test** (was "checkpoint"), **Home** (was Today), **Settings** (was More), "You know this" (was the known badge). Stored ids keep their old names (`d.001`, `c.w01`, `m.w01`, `t.c01`, the `w` of a log entry): never rename them.

- **One sequence** (`nextThing()` in `app.js`): a half-done session first (`resumeCur`, any later day); before lesson 1 the first check and the starting voice-diary take; then lessons in order; after a unit's sixth lesson its end: the unit test, the voice diary after units 8, 16 and 24, the unit talk, the mission (`unitEnd(w)`). Only the just-finished unit's open end comes before the next lesson; older open ends never block. Each optional part has a Skip (`SKIP_KEY`, saved `sk.*`): skipped parts stay open on their own pages. `thingInfo(x)` gives kick, title and line; `nextBtn(x)` the button; `seqActs()` the actions.
- **Home** (`viewHome`): the Continue card (hero), two tiles (Review with its count; "Only 10 minutes?" = the `short` session, or a review with no lesson), a quiet "All lessons" link. Nothing else. Desktop: one column, 720 px.
- **One review queue**: `dueAll()` / `dueCount()` = `EN.warmup` with no cap, mistakes and words merged. The same count shows on Home, Practice and the done screen. `startReview()` runs `REV_RUN` (20) at a time as the session kind `rev` (screens `warm`, `done`), logged `{ slug: 'rev', k: 'review' }`, never saved to `english.cur`.
- **Practice**: Review card, the open mistakes once per answer (deduped by answer text), Speaking (mock interview, talk partner, voice diary), one Games row.
- **Lessons are hidden, not deleted (the owner, 2026-12-24: "For now we hide the Lesson but make like we remember for future").** They overlap with Speaking and Grammar, and the owner saw one rated about 5 out of 10 (too long, answers shown, one rule repeated in every part). All 144 lessons, their pages (`#day/<n>`), their checks and the saved progress stay. The switch is `LESSONS` in `js/app.js`; with it off, Home leads with the next Speaking unit, `#path` goes to the Library, and Lessons are out of the Library, Search and Progress. **To bring them back:** set it to true, put the English card in `registry.js` (blurb, `progress`) and the `progress.total` line in `check.js` back to lessons, bump `VERSION`. **Before that, rebuild them** in the shape of the Lesson 25 example (Start button; Read, Rule, Check, Say it; one part on screen at a time; home and work examples): `docs/lesson-25-example.html`. The owner has not yet rated that example.
- **Speaking units you act out (2026-12-24, "Decide best for me").** The owner asked how interactive a Speaking page was: 4 of 10. The new shape is Try (three openings and the reply each gets), Learn (one part at a time, pick the better sentence), Build (his own facts in the gaps, saved as the note `a.<unit id>`), Talk (the other person speaks, he answers aloud, a stuck turn comes back), Repeat (all of it without help, timed, recorded if he wants). **All 49 units have one** (v39). Content, keyed by unit id: `js/acts.js` (the first 7, and the format in its header), then `acts-life.js`, `acts-calls.js`, `acts-work.js`, `acts-story.js`, `acts-interview.js`; page: `actUI()` in `app.js`; rules in `check.js`. `check.js` fails for a unit without an act, or an act in two files. The old page is kept under "More on this". Home and the book page suggest acted-out units first, in the order of `js/acts-list.js` (v40): the one order for Home, the list page (`viewSpeaking`), the unit numbers and "Next unit". Its groups replace the parts of the speaking book in `books.js` when the page loads, and its short line per unit says what he will be able to do. A weaker option that is correct English has a `w` starting "Both are correct. But": the page then does not mark it wrong. A plain-sentence `say` in a talk is an example answer, and the page says so; keep it neutral, because it may not be true for him. No stage notes in a spoken `they` line. Keep the words simple, give a home set beside the work set where it fits, make each reply fit whatever he typed, and have a second reader check new acts before they go live. Finishing Repeat, or the old practice, marks the unit done. **Say it again** (v41, "Decide the best on behalf of me"): finishing Repeat starts the 1, 3, 7, 14, 30 day schedule on the unit's own record `b.<id>` (`v`, `n`, `l`; mastered = `r` with `l`). A due unit shows as one row on Home and Practice (`sayAgain`, `againRow`), opens `#unit/<id>/again` at Talk with his own facts, and a stuck turn brings it back the next day. It is kept out of the word review and its count.
- **Library** (reference only, no day plans, no "today" buttons): search, then the parts as tiles (`CATS()`): Lessons `#path`, Grammar, Words, the three books, Read aloud, Lists. A "Why this" box is one line (`why1()`: first sentence, the rest behind "More").
- **Lessons** `#path`: 24 units as folding rows inside three stages; each unit lists its six lessons and its end (test, diary, talk, mission). `#day/<n>` is the whole lesson on one page with numbered sections, drill answers hidden behind "Show answers", and "Go deeper" links from `PLAN.RELATED` (pattern id to `t:<grammar topic> l:<list> u:<book unit>`; sound id to a Sounds unit). `check.js` proves every link leads somewhere.
- **Progress** (`progressHead()`): honest tiles (lessons done, units done = lessons and test, words started, review answers, diary takes, interview questions), the last four weeks as a Monday-first 7-column calendar from the log minutes, a bar per part, badges actually earned. No points, levels or daily goal.
- **Settings** (`viewSettings`, header gear): voice (novelty macOS voices filtered in `audio.js` `NOVELTY`), word check, answer sound, vibration and word tiles (`sfx`, `haptic`, `tiles`; see The expert review), My facts, dark mode, a link to all courses.
- **Removed**: `#write` with no number (redirects to `#path`), the day plans of grammar, words and reading (redirect), "open" pills, the header day number, XP.

## Who it is for, and what it promises

- The owner: a software developer in India. Understands English well; makes the same few mistakes again and again (question word order, missing a/the, verb forms), and wants clear speech for work and interviews.
- 20 to 25 minutes a day, never more than 30. 24 weeks, 6 numbered days a week (144 days); day 7 is a checkpoint with no day number.
- **Promise only what is real.** About 60 to 70 hours buys: 72 sentence patterns right in prepared speech, about 700 work words in use, 144 paragraphs read aloud, a script for about 25 work situations. It does not buy a native accent or fluency on any topic. Never write a claim beyond this in the course.
- A machine cannot score each sound. The page shows what a machine understood, the pace and the pauses, and says so.
- Plain English, British spelling, no Hindi (repo rules 6 and 7). Stories and examples are our own words.

## Files

| File | What it is |
|---|---|
| `index.html` | The page and its CSS. Loads `core/review.js`, then `js/engine.js`, `plan.js`, `audio.js`, `anim.js`, `app.js`. Week files are loaded by `app.js`, not by script tags |
| `js/engine.js` | Every rule that needs no page: text compare, the item checker and validator, content index, reading score, pace, pauses, progress, mistake bank, warm-up, talk-partner prompt and report reader. The page and `check.js` use the same code |
| `js/plan.js` | `STAGES`, the 24 `WEEKS` (situation, 3 patterns, sounds, talk opener, `ready` = days written), `TALKS`, `dayOf`, `weekOf` |
| `js/weeks/wNN.js` | One week of lessons. Calls `EN.addWeek(n, W)` |
| `js/diag.js` | The first check ("day 0"): 22 pattern items tagged `p: [week, index]`, 6 word items, 8 sound pairs with a `name`, 6 stress items, one paragraph. Never reorder a list: ids `g0.e01`... are saved |
| `js/grammar.js` | The grammar course, built from `content/english/grammar/` by `node tools/build-grammar.js` (never edited by hand): 60 topics in 8 groups and the glossary. See "The grammar course" |
| `js/audio.js` | Browser voices, recording, takes in IndexedDB, loudness analysis, the word check, the camera mirror |
| `js/anim.js` | The sentence-block animation, the mouth picture, the word-stress beats |
| `js/app.js` | The views and the session |
| `check.js` | The course check |
| `web/core/review.js` | Shared review dates (`INTERVALS` 1, 3, 7, 14, 30; `start`, `review`, `isDue`). DSA and Python still carry their own copy |

## A day

`full`: warm-up (if anything is due), story, pattern, drills, use it (if the day has `use`), words, sound, read aloud, write, speak, done. `short`: warm-up, read aloud, speak. `review` (when the next day is not written yet): warm-up, read aloud. `check` (the day-7 checkpoint, offered on Today once days 1 to 6 of a week are done): a test built by `EN.checkItems` (drills k02, k05, k09 of every day and one review item for the first two words of every day), the week's first paragraph again, the longer written piece. `diag`: the first check.

**The owner's decision, 2026-12-18:** not everything has to fit in the daily session. Grammar and writing are also open at any time from their own tabs: `#grammar` (all 72 patterns with their "many say / say" pair from `plan.js` `FIX`, and a lesson page `#grammar/d/<day>` for every written day: animation, points, the 10 drills) and `#write` (every writing task up to the current day, and each finished week's longer piece). The Path is reached from Today and More.

**The owner's request, 2026-12-19:** both ways of seeing a day are kept. The step-by-step session is one; the other is `#day/<n>`, the whole lesson of a written day on one page (story, pattern, the ten drills with answers, the five word cards, the sound, the writing task and the speaking task with their model answers). `#path` is the day-by-day plan: all 144 days under their weeks, a written day linking to its page, an unwritten day showing its pattern and sound from `plan.js`. A new part of a day must be added to `viewDay` too.

One paragraph drives the day: the pattern, the five words, the sound and the speaking task all come out of it. Each pattern runs two days; each sound point three.

## Week file contract (`js/weeks/wNN.js`)

Copy the shape of `w01.js` exactly. **Never change an id that is in use**: progress, the mistake bank and sync save them.

```
W = { n, sounds: { '<id>': { name, lead, a: { key, label, mouth, how, feel, words[4] }, b: { ... } } }, days: [ day x 6 ] }
day = { n, title, use?, story, pattern, words[5], sound, write, speak }   // use: 1 to 3 build / upgrade / role items
write   = { title, ask, min, need[{ label, any | start (+ n) | re }], avoid[{ label, any }], model }
W.check = { title, piece (a write task), mission }      // needed once a week has six days
story   = { title, names[], text[], questions[2] }
pattern = { id, name, short, from, wrong, right, inText[], points[], anim, predict, drills[10] }
word    = { id, w, forms?, pos, syl[], stress, means, ex[2], with[3], trap { wrong, right, note }, quiz, review[2] }
sound   = { id, part, tip, inText[], pairs[6-8], say[3] }   // the sound's kind is set by its definition in W.sounds: pair (a, b), stress (words), line (lines)
speak   = { title, intro, frames | ask, secs, checklist[3], model }
```

- **Story text** is a list of sentences. `*word` is said stronger (shown bold in the read-aloud step); ` | ` is a short pause; the end of a sentence is a long pause. `names` are lined up but not scored in the word check, because machines mishear names. Length (check.js `LENGTH`): 60 to 100 words in weeks 1 to 8, 90 to 140 in weeks 9 to 16, 110 to 170 in weeks 17 to 24.
- A paragraph must hold its day's five words, its pattern at least three times (`pattern.inText` quotes them) and its sound at least eight times (`sound.inText` lists them). The check reads these lists against the text.
- **Pattern**: starts from the mistake (`wrong`, `right`). `anim` is `{ kind: 'frames', labels: { role: caption }, frames: [{ tab, blocks: [[role, text]], end?, say, note }] }`; a role appears once in a frame and is the block's identity, so a block slides when its place changes. Roles with a colour: `who`, `verb`, `small`, `what`, `neg`, `ask`. `predict` is asked before the animation shows frame `show`.
- **Drills**: ten, each `{ k: 'k01'..., t, ... , why }`. Mix the types; end with the hardest. Every drill is a new sentence, not one from the story.
- **Words**: words the learner half knows, chosen for the trap (article, preposition, stress, a wrong Indian English habit). `quiz` is asked on the card; `review` items are asked on later days and must be new sentences.
- **Sound**: a pair sound has sides `a` and `b` with a mouth picture and `hear` pairs. A sound def with `kind: 'stress'` has `lead`, `how`, `feel` and example `words[{ w, syl, stress }]`; its `pairs` are `stress` items on words from the paragraph, and not all with the strong part first.
- **Write**: `EN.checkWriting` checks only the shape: sentence count, capitals, end marks, a capital "I", then `need` (phrases compared after `EN.norm`, so write them opened: `i am a`) and `avoid`. The model answer must pass its own checks. The text is the note `t.<day id>` (`t.c01` for a week's piece) and is logged as `k: 'write'`.
- **Speak**: `frames` (lines of text with `{ slot, ph, w }` inputs and `{ pick, options }` choices; a slot is saved as My line `l.<slot>`) or `ask` (questions with a yes and a no frame).

### Item types

| `t` | Fields | Checked by |
|---|---|---|
| `choose` | `q` (may hold `___`), `options[2-4]`, `answer` | index |
| `hear` | `say`, `options[2]`, `answer` | index; the spoken word must be the answer option |
| `stress` | `w`, `syl[]`, `answer`, `q?` | index; the syllables must spell the word (spaces are ignored, so `per cent` is `['per', 'cent']`). `q` is a line shown above the item: use it when the answer depends on a contrast the learner must be told |
| `fill` | `q` with one `___`, `answers[]` | text compare |
| `dictate` | `say` (12 words at most), `answers?` | text compare |
| `fix` | `wrong`, `answers[]`, `err?` | text compare; the wrong sentence is never accepted. The heading is "Write it the standard way"; `err: true` makes it "Fix this sentence" (for a real error, not a habit) |
| `order` | `tiles[]` (lower case except I and names), `end?`, `answers[]`, `also?[]` | text compare; `also` lists other right orders, and a clause-swapped order ("If it rains, I stay" / "I stay if it rains") is accepted by `EN.clauseSwaps` |
| `place` | `words[]`, `gap`, `word`, `options?` | gap and word |
| `match` | `left[]`, `right[]` (pair i with i) | pairs |
| `say`, `recall` | `text`; `said`, `better`, `kind` | the learner's own judgement |
| `build` | `start`, `steps[2-4]` of `{ add, answers[], bad[] }`, `why` | each step typed whole: one of its answers, not the sentence before (`EN.checkStep`) |
| `upgrade` | `ask`, `plain`, `answers[3+]`, `need?`, `avoid?`, `bad[2+]`, `why` | `EN.checkLine`: an answer, or every need, no avoid, not the plain sentence, 40 per cent of the first answer's words |
| `role` | `title`, `scene`, `who`, `turns[2-4]` of `{ they, ask, answers? or need?, avoid?, model, bad[] }`, `end?`, `why` | `EN.checkLine` per turn; the app says `they` aloud; the learner types or records (transcribed into the box) |

`choose`, `fill`, `fix`, `order` and `place` need a `why` (or `yes` and `no`). Text compare (`EN.norm`) ignores case and punctuation, opens short forms ("I'm" = "I am") and reads 0 to 20 as words, so list an answer once, not in both forms.

Item ids are given by `addWeek`: `d001.q1` (story question), `d001.pr` (predict), `d001.k01` (drill), `d001.s01` (sound pair), `d001.y1` (say), `w.<word>.q`, `w.<word>.r1`. A talk report's mistake is `r.<talk>.m01`.

## Use it: build, upgrade, role-play (added 2026-12-20)

The plan's long exercise types, as the session step "Use it" after the drills (`SCREEN.use`; ids `d001.u1`... by position, so add at the end only). `validate` proves every answer and model passes its own checker and every `bad` line is refused; a build answer must hold its `add` block and grow the sentence. check.js also requires a build or upgrade on days 1 to 5 of every week and a role-play in every week. Time: `EN.itemSecs` (build 12 + 20 a step, upgrade 50, role 25 + 35 a turn), counted in `dayTime`. A wrong build or upgrade joins the mistake bank; a role-play does not (too long for the warm-up). `#day/<n>` shows them as worked examples with a "Do these tasks" runner.
- Written to `author-brief-use.md` by four authors (six weeks each) into part files, joined by `build/adduse.js <part> [--write]`, which inserts `use: [...]` right after a day's `title:` line (an additive insertion, so branches editing other parts of a week merge cleanly). Without `--write` it runs the real check on a throwaway copy.
- Free lines are checked by key words (`need`), never by exact wording: a spoken line arrives through a machine with no punctuation.
- Counts on 2026-12-21: 77 builds (204 steps), 83 upgrades, 24 role-plays (71 turns); every week rated 9 by its author after a blind pass, then re-read by the editor (avoid lists that refused correct English were fixed on days 37, 139, 142). The longest session is now 29.6 minutes (days 110, 128, 138), so those days have no room left.
- `EN.norm` also opens short forms typed without the apostrophe (dont, didnt, cant, ive...) and reads "12%" as "12 percent". Numbers above 20 stay digits, so "thirty" and "30" differ: keep big numbers out of a build's block, or list both.

## Testing out of a pattern (added 2026-12-20)

`EN.knownDays(DIAG.errors, miss)`: pattern i of week w is taught on days 2i+1 and 2i+2 of that week (`EN.patternDays`); when every first-check item naming it (`p: [w, i]`) was right, its two days are "known". The pattern step then shows "You showed you know this" with Practise it / Skip (to "use it", else the words); a skip is saved as `sk: true` on the day. Nothing is hidden: `#path` and the Grammar page mark the days "known", `#day/<n>` says so. A two-way choice can be guessed, which is why it is a choice and not an automatic skip.

## Time lines (added 2026-12-20)

`js/timelines.js` (`EN.TIMELINES`, keyed by a day's `pattern.id`) holds a time line for every tense pattern day (present simple and continuous, know/need, past, will/going to, I'm meeting, have done, ever/just, for/since, have been doing, was doing, had done, used to). The pattern step, `#day/<n>` and `#grammar/d/<n>` show it under the sentence blocks. `EN.anim.time` draws it in: a point drops onto the line, a span grows, a link is drawn as an arrow to its moment, a habit ticks in; tap the picture to replay; reduced motion shows the end state. check.js requires the tense ids listed in its `TENSES` and runs `EN.checkAnim`. The same renderer serves the grammar course's `kind: 'time'` animations.

## The grammar course

**The owner's request, 2026-12-23:** "I want solid grammer course not like just basic ai course. It must be better then any other paid course or expert course." It replaced the grammar handbook (45 topics on one template: 8 rules, 12 recognition questions). It is a course of its own, open at any time from the Grammar tab, apart from the 144 lessons; lessons link into it ("Go deeper").

- **Sources and build.** One file a topic in `content/english/grammar/<id>.js`; `_index.js` holds the 8 groups, the order of topics, the names of topics not written yet (`coming`) and the glossary (`terms`). `node tools/build-grammar.js` writes the served `js/grammar.js` (`EN.GRAMMAR = { groups, terms }`). Never edit `grammar.js`; the check fails while it is out of date.
- **Contract.** `content/english/grammar/README.md` is binding and `EN.checkTopic2` (engine.js) enforces it: `v: 2`, `id`, `name` (the school name a learner searches for), `title` (the plain one), `level`, `needs`, `hook` (30 words), `use`, `when` ("When to use it": `yes`, 2 to 7 uses each with `name`, `r` and examples; `words` that often come with it; `no`, what takes another form, each with the topic `t` that owns it; a use lives here, not in `rules`), `anim`, `form` (3 to 13 rows), `rules` (3 to 14, `more: true` folds under "More detail"), `vs` (contrast tables), `say` (how it sounds), `traps` (`habit: true` for an Indian-English habit, never called wrong English), `practice` (16 to 30 items of ten types, each with `stage` 1 understand, 2 form, 3 use, and a `why`), `tasks` (1 or 2, write or speak, about the learner's own work), `probe` (the items of the gap check), `see`. Read the README for fields added since.
- **Everything is shown; the simple view is a choice (2026-12-24).** Hiding all but eight topics by default was tried the same day and the owner did not want it ("Why you remove everything", "Pull all content"). It stays as a switch in Settings, "Show only the 8 basic topics" (`english.set` `simple`, off by default; `CORE`, `coreLeft`, `viewSimple` in app.js). Never hide or remove content without showing him what would go first.
- **Taught in steps (2026-12-24).** Every topic has `steps` (README, "Steps"): one question a step, a table with every case, the usual mistake, three quick checks; then everyday sentences, a talk, mistakes, practice tied to the steps (`step: n`), tasks, and a closed Advanced part. `when` and `form` serve only the one-page sheet. check.js fails when a sentence is right in one topic and marked wrong in another.
- **Ids are saved.** `h.<id>` is the topic, `gr.<id>.NN` a practice item by position. Never rename a topic; never remove or reorder an item: rewrite it in place, add at the end.
- **Levels.** `core` (every working day), `next`, `polish`. The path (`EN.grPath`) is every core topic in syllabus order, then next, then polish, without topics that are practised or known from the gap check.
- **Glossary.** A grammar term in a line of explanation is one from `_index.js` `terms`; `EN.termParts` finds it and the page explains it on a tap (`rich()` in app.js; the punctuation beside a term is tied to it). Examples are never marked up. `#grammar/terms` lists them all.
- **Pages.** `#grammar` (the hero: gap check, continue, or next on the path; levels; live search that also finds a sentence "the way it is often said"; the groups), `#grammar/t/<id>` (hook, when to use it, picture, form, rules, compare, sound, mistakes, practice, tasks, see also), `/t/<id>/p` (a run of about ten in stage order, `EN.grRun`), `/t/<id>/m<n>`, `/t/<id>/task`, `/t/<id>/rules`, `#grammar/check[/<level>]` (one probe a topic, a second one after a right `choose`), `#grammar/sheet` (every topic's hook, the names of its uses and its form table, for print), `#grammar/terms[/<term>]`, `#grammar/g/<n>` (group review), `#grammar/mix`, `#grammar/d/<lesson>` (a lesson's pattern), `#grammar/l/<list>`.
- **A topic's state** (`EN.grStatus`): new, started, practised, strong (four in five of all items right at the last try), review (a mistake is due). Practised needs a real score: ten answers (or all) with six in ten of them right (`GR_PASS`); once reached it is kept. Fewer right is `low`: the topic stays open and the result screen says so.
- **Saved.** `english.p` `h.<id>`: `{ s, d, a, k, tk, sd }` (`sd`: one mark per step of a topic taught in steps, `EN.grSteps`; `#grammar/t/<id>/s<n>` opens step n; `a`: one mark per practice item, `1` right at the last try, `0` wrong, `-` not answered; `k`: right, items; `tk`: tasks done); `hr.g<n>`: best score of a group review; `sk.gram`: gap check skipped. `english.notes` `g.gram`: the gap check result `{ d, k: { topic: 1 | 0 }, p: { level: date } }`; `ht.<id>.<n>`: a written task. This device only: `english.gap` (a gap check in progress). A wrong answer is also the mistake `x.gr.<id>.NN`.
- **Spoken text.** Every example goes through `EN.sayable`: a note in brackets and a "Written:" label are not spoken, capitals of stress are lower-cased (abbreviations in `GR_ABBR` stay), "a bug: uh-BUG" speaks the phrase only. A line with a sound hint inside a sentence, or a note alone, gives nothing to say and is shown as text.
- **The form table** is three columns; where its first or middle cells are long lists (`formWide`), each row is stacked so a phone does not show a word a line.
- **Go deeper.** `PLAN.RELATED.pattern[<pattern id>]` is a short list (four at most, the most useful first) of `t:<topic>`, `l:<list>`, `u:<book unit>`; `RELATED.sound[<sound id>]` names the Sounds unit first and may add a topic. check.js proves every id exists and that every pattern has links. A new topic is linked from the lessons that teach its point.
- **Marking.** `EN.norm` opens short forms. "I'd" opens only where the next word settles it: "had" before "better" or a third form, "would" before a plain verb; before a verb whose plain and third forms are the same (put, come, read) it stays as typed. "should've" opens to "should have" except before "to" or a thing. A need or avoid phrase that ends in "I'd" is looked for in the text as typed.
- It teaches standard international English. A sentence good speakers say is never marked wrong; where British and American usage differ, both are accepted.

## What is saved

| Key | Synced to | Holds |
|---|---|---|
| `english.p` | `progress` | `d.001` a lesson; `c.w01` a finished unit test (`k`: right, total); `sk.<what>` a part of the sequence the learner skipped (`sk.diag`, `sk.v8`, `sk.c03` a unit test, `sk.t03` a talk, `sk.m03` a mission; see The layout); `w.<word>` a word under review; `x.<item id>` a mistake-bank item (`m` times missed, `f` flagged). The same record shape as DSA |
| `english.notes` | `notes` | `l.<slot>` My lines; `r.<talk>` a pasted talk report; `f.<item id>` "I think my answer is right" with the answer given; `t.<day id>` and `t.cNN` the learner's writing; `g.base` the first check's result as JSON |
| `english.log` | `attempts` | `{ slug, k: day, short, review, read, speak or talk, mins, ... }`; a `read` entry carries understood %, pace, pauses, missed words |
| `english.ans` | `answers` | every answer: `{ id, k: type, ok, src }` |
| `english.cur`, `english.set`, `english.own` | this device only | the session in progress (kept across days; a review or a 10-minute session never replaces a half-done lesson or unit test); voice settings; the learner's own text |
| IndexedDB `english` | this device only | recordings (`<day>.read`, `<day>.read.first`, `<day>.speak`) |

- The newest finished day keeps `n` = the next day, so the daily reminder always has one thing due; older days are `r: true`.
- Words review after 1, 3, 7, 14 and 30 days. A mistake-bank item leaves after three right answers (gaps 1, 3, 7 days).
- The warm-up takes up to 12: missed items first, but words keep up to five places.
- A flagged item leaves the bank, is not asked again in "once more", and its note is for Claude to read and fix (widen the answers, or correct the item).

## The word check

- Level 1: every drill is checked exactly, offline.
- Level 2: `POST /api/speech` (see `api/app.mjs`) turns a recording into text on Workers AI. The model is told the language and never the text being read, so it cannot guess from it. The page scores the text against the paragraph (`EN.scoreReading`), and with word times finds whether there was a gap at each pause mark (`EN.pausesAtMarks`).
- The page sends the browser's own recording; if the server answers 422 it sends a 16 kHz WAV instead. Limit 1.3 MB per upload.
- Without sync, a desktop browser's own recognition listens while recording; a phone shows pace and pauses only.
- Pace and pauses are measured from the loudness of the recording (`EN.voiced`), with or without the server.
- Free allowance: 10,000 units a day; a minute of audio is about 47. Over it the server answers 429 and the page says the check is back tomorrow.
- Local test without Cloudflare: `FAKE_SPEECH="text" ... node api/dev-server.mjs` (it reads only WAV, which exercises the fallback).

## The talk partner

Once a week (and once before the course, talk `base`) the learner copies a prompt from `#talk/<id>` into ChatGPT or Claude, talks for ten minutes in voice mode and says "report". The report format is fixed in three places that must change together: `EN.partnerPrompt`, `EN.parseReport`, and the self-tests in `check.js`. Pasted back, each mistake becomes a `recall` card in the mistake bank, and the report is saved as note `r.<talk>`.

Progress has "Send your results to Claude": readings, the mistake bank, flags, My lines and every report as text. **Read it before writing the next stage**, and shape the drills around what it shows.

## check.js

It fails unless: the plan and the week files agree; every writing task's model passes its own checks; a week of six days has a checkpoint with 20 or more test items; the first check's items are valid and name a real pattern; every day has every part; every item passes `EN.validate` (its own answer is accepted, a wrong sentence is not, tiles can build the answer); a paragraph is in its length range and holds its words, pattern lines and sound words; ids are unique and valid unit ids; no session runs past 30 minutes (`EN.dayTime`); explanations use plain words and short sentences; there is no Devanagari; the engine's self-tests pass; every script parses; the registry lists every file and syncs the four keys.

Not yet in the check (planned with the pronouncing dictionary, to be downloaded only with the owner's yes): the stressed syllable of every word and that the two words of a sound pair differ by one sound. Until then these are checked by hand, so be careful with them.

## Adding a week

Week 1 was written by hand. Week 2 (2026-12-19) was written by three authors in parallel, one per pattern (two days each), from one brief, then read and edited by hand. That brief is kept beside this file as `author-brief-week-2.md`: copy it for the next week and change the story so far, the table of six days and the used word ids and slots. What made it work:
- The outline is fixed before anyone writes: per day the scene, the pattern id and its mistake, the five words with their traps, the sound and its part. The week's sound definitions are written first, by hand.
- Each author writes one plain data file (two days) and checks it alone, in a throwaway copy of `web/` where its days stand in as the week's first two, until the check is clean. Then a blind pass: answer every item without looking.
- Their reports list what they were unsure of (a stress, a pair, a second right answer). Read those first.
- The animation has one more block role since week 2: `when` (a time phrase). Mouth pictures: `v`, `w`, `th`, `s` (s and z), `t` (t and d).
- Speaking slots of week 2 start with `su-`; together they are the learner's stand-up update.

1. Write `js/weeks/wNN.js` to the contract. Set that week's `ready` in `js/plan.js` to the number of days written.
2. Add the file to the registry `files`.
3. Bump `VERSION` in `web/sw.js`, then run `node tools/stamp.js`.
4. `node tools/check.js` must end "All green."
5. Run the new days in a browser at phone width: story audio, the animation and its predict question, every drill type, a wrong answer returning in the next warm-up.

## Pitfalls found writing Stages 2 and 3

- Write numbers and dates in words in `story.text` ("the third of July", "one point eight seconds"): the paragraph is scored against speech, and "3" never matches "third". Speak models may keep digits; they are only shown.
- A slot reused on a later day (day 95, 96, 114, 132, 144) holds exactly what the learner typed after the earlier frame. Rebuild the new frame around that fragment (a slot typed after "By the time I ___" has no "I" in it).
- Do not teach as wrong what good speakers say: "check into", ", no?", "I don't know what is the reason", "percent up on last year", "decreased by 40 to 12". Indian habits that are understood are called habits, not errors.
- A word card's `trap.wrong` is shown struck through, so it must be a sentence a good speaker never says. The 2026-12-20 polish replaced traps that were only less usual or a matter of clarity ("She is my senior", "forgot my laptop at home", "deployed in production", "12 am", "an alternative for", "steady on zero", "candidature", "My requirement is"): keep the clarity point in the note or a "which is clearer" `choose`, and strike a real slip. A `fix` must accept every common correct repair ("will probably not", "hometown", "due to", British and American spellings).
- `avoid` entries must not fail correct English: test each against right sentences ("then after lunch", "I will revert the commit", "What is your native language?").
- `EN.norm` opens "'s" as "has" before been, got and had, and opens "needn't". It does not open "I'd": list both forms.
- Keep story facts in one place across a week (ticket numbers, who approved what, the date of a scene); the reviewers found clashes in almost every week.
- A story question without a kind makes the session time NaN; the time check then fails.

## Not built yet

All 24 weeks are written (Stages 2 and 3 joined 2026-12-20); the build, upgrade and role-play types, testing out, the tense time lines, the voice diary, weekly missions, the mock interview and shadow-and-record were added 2026-12-21. Nothing from the plan is left to build.

## Added 2026-12-19: word bank, lists, passages, day plans, games, wide screens

Owner's rules for all content (2026-12-19): fix the baseline first, then fill it; every category shows BOTH a day-by-day plan and the whole content; every part is rated out of 10 by an independent reviewer and raised to 9 or above before it ships (`reviewer-brief.md`); a reason stands behind every item; the page must work on a phone and on a wide screen.

| File | What |
|---|---|
| `db/vocab.json` | The word bank (`EN.BANK_DATA.lists`): eight lists in a fixed order (`EN.BANK_LISTS`: phrases, work, global, people, strong, life, reading, slang), each of sets of 6 to 40 words. Built from the owner's vocabulary sheet (1,103 rows), rewritten by six authors (`author-brief-word-bank.md`). |
| `js/lists.js` | Reference lists (`EN.LISTS`): verb forms, prepositions, sounds, spelling. Tables in groups; an optional `quiz` makes one typed question a row (`author-brief-lists.md`). |
| `js/passages.js` | Read-aloud passages (`EN.PASSAGES`): six collections of ten, 150 to 280 words each, each with `focus`, `tip` and `hard` words (`author-brief-passages.md`). |

- **Word bank.** A word's id is `EN.bankSlug(w.w)`; its unit is `w.<id>`, the same as a lesson word, so it returns in the warm-up. Its two review items are made at load by `EN.bankItems` (pick the meaning among two neighbours of its set; then fill the gap in example 1, or rebuild it from tiles for a phrase of three or more words, or fix the `wrong` sentence in the `global` list) and get the ids `w.<id>.r1`, `.r2`. Never change a live word's text. A word that a day lesson already teaches is shown with "Taught in the lesson of day N" and is not registered twice. Rules: `EN.checkBankSet`.
- **Routes.** `#words` (today card, due review, the eight lists), `#words/s/<set>` (every word, and "Learn the next 8 words": read, then two questions a word, then the words start their reviews), `#words/plan` (now redirects to `#words`). `#grammar/plan` (now redirects to `#grammar`; it was one topic a day, a mixed review day `#grammar/r/<n>` after each group, saved as `hr.g<n>`), `#grammar/mix` (15 mixed questions), `#grammar/l/<list>` (the whole table and ten rows a day; progress `q.<list>`, `k: [rows learnt, rows]`; quiz items `ls.<list>.<row>`). `#read/p/<passage>` (logged under `p.<id>`), `#read/plan` (now redirects to `#read`). `#play`, `#play/<sprint|pairs|rush|forms>` (best score `g.<game>`, `k: [best, plays]`).
- **Animations.** A grammar topic may carry `anim`: the sentence builder (`kind: 'frames'`) or the time line (`kind: 'time'`, `EN.anim.time`); `EN.anim.draw` picks. Rules: `EN.checkAnim`.
- **Wide screens.** From 960 px the six tabs become a side bar, the page widens to 920 px and `.lst.days` and `.bwl` run in two columns (the media query at the end of the page's style block).
- New log kinds: `words`, `list`, `game`.
- **Sources of the generated files.** `grammar.js`, `bank.js`, `lists.js` and `passages.js` were assembled by the scripts kept in `build/` from per-author part files that lived in a session scratch folder and are gone. The served files are now the source: edit them directly, and use the scripts only as a record of the order and the editor's fixes.
- **Counts on 2026-12-19 (the current counts are under "The expert review" at the end):** 40 grammar topics (480 questions, 40 animations), 1,241 bank words in 56 sets, 21 lists (2,545 rows, 1,256 of them quizzed), 60 passages. Every part was rated by a reviewer and raised to 9 or above.

## Added 2026-12-20: the app shell, points, the books, the second audit, Stage 1 tooling

Owner's request (2026-12-19): the content must feel like a paid course, every item with a reason; the product must be easy to understand, well arranged, modern, animated and engaging; improve only what really needs it.

**The shell** (superseded on 2026-12-21 by The layout, below; kept as history). Four tabs: Today, Library, Practice, Progress (`TABS()` in `app.js`; from 960 px a side bar). Every part has a colour and an icon (`data-c` on a card: lesson, grammar, words, lists, sounds, speaking, writing, read, play, talk) and the category tiles, rings and bars come from one style block (`.hero`, `.ring`, `.step`, `.cat`, `.bar2`). Pages rise in (`view.in`), rings and bars fill after a paint (`wake()`), a finished step celebrates (`celebrate()`, `toast()`); all of it stops under reduced motion. A sub-page gets a back link from the map in `route()`.
- Routes added: `#library`, `#lists` (the lists moved out of the Grammar page), `#practice`, `#book/<id>`, `#unit/<id>`, `#flash/<set>` (flashcards of a word set), `#find/<q>` (search across lessons, grammar, words, lists, passages, units).
- (Removed 2026-12-21.) **Today** was `planToday()`: the core steps of the day (lesson or review, word set, the day's book unit, a passage, the week's talk) with minutes, then "If you have more time". The book of the day follows `FOCUS` (Sunday first). Never a dead end: when the next lesson is not written, the plan still fills.
- (Removed 2026-12-21; `english.xp` is left on devices but nothing reads or writes it.) **Points** were device-only, in `localStorage['english.xp']` `{ total, days: { date: points }, goal }`: `XP_FOR` per log kind (a day 100, a unit 60...), 10 a right answer and 3 a wrong one; a level is `LEVEL` = 600 points; the daily goal (100 to 400) is changed on Progress. Seeded from the log on a new device. Progress shows the level, the four-week map, a bar per part and 12 badges (`progressHead()`).
- **Answer options are shuffled**, in a fixed order per question (`EN.shuffle(options, id)` in the Runner). So a `why` must never name an option by its place ("the third option"): quote its words.

**The books** (`js/books.js`, `EN.BOOKS`): Sounds (34 units), Speaking (49; 44 before the expert review), Writing (29): 112 units, 971 practice items. `book = { id, name, tag, about, parts: [{ name, note, units }] }`; `unit = { id, title, why, goal, blocks, practice, task }`. Block kinds `p, tip, say, pairs, fix, talk, frame, steps, mouth, mail, words`; practice types `choose, fill, fix, order, place, hear, stress, dictate`; task `{ kind: 'speak' | 'write', ask, secs | min, checklist[3], model }`. All limits are in `EN.checkUnit` (engine.js); check.js runs it on every unit and proves every practice item accepts its own answer.
- Saved: a unit's practice as `b.<unit id>` in `english.p` (`k: [best, of]`); its items `bk.<unit id>.NN` (by position: add items at the end only, never change a unit id); a written task as note `u.<unit id>`. Log kinds `unit` and `write`.
- Text the device voice reads when tapped (say lines, talk lines, pairs, the middle column of fix rows) must be ordinary spelling: no capitals or stars inside a word. Stress goes in a `words` block or a `stress` item.
- Made by nine authors from `author-brief-books.md`, each part then rated and raised by an independent reviewer (all units 9 or above). The served `books.js` is now the source; `build/build-books.js` shows how the parts were joined (`BOOKS=sounds,speaking` to build only some). `build/trybook.js` checks one part file.
- Mouth pictures now: rest, v, w, th, s, t, p, sh, ee, ih, e, a, ah, o, oo, uh, r, l (`EN.MOUTH_IDS`; check.js fails if one has no drawing in `anim.js`). Week sounds must use these too.

**Sound kinds in a week** (check.js): `pair` (a, b; 6 or more items, 4 or more `hear`, the hear answers balanced), `stress` (words; 4 or more `stress` items on words or phrases of the paragraph; a phrase item asks "Tap the strongest word"), and `line` (new, for tune, short forms, weak words, sentence stress, pauses): `lines` of 3 to 5 `{ text, end?: 'up'|'down', note? }` with `*strong`, `~weak` and ` | `; `inText` 5 or more phrases; 6 or more `choose`, `hear` or `stress` items. Drawn by `EN.anim.line`. Up to two items of another type may sit in any kind.

**The second audit** (2026-12-19, `audit-brief.md`): every existing part re-read for wrong facts, Indian English in model lines, exam-only words, reason and order. Word bank 1,275 words, each set with a `why` shown on its page; grammar 7 facts fixed; lists 2,554 rows; passages one respelling key. Audited bank built by `build/build-bank-audited.js`.

**Stage 1 (weeks 3 to 8)** is written to `stage-1-outline.md` (story, people, calendar, grammar budget, per day the scene, pattern, words, sound part, slots, checkpoint; its section 6 lists what the plan got wrong, now fixed: was / were in week 4, 40 verbs as 20 a day, week 3's split). Authors write two days each to `author-brief-stage-1.md` and check them with `build/tryweek.js <week> <part file>`; then a reviewer per week; then the editor joins the parts, adds the checkpoint from the outline and sets `ready`.

**Stage 1 shipped (2026-12-20).** Weeks 3 to 8 are live (days 13 to 48). Per week: three authors, then one reviewer-editor (`reviewer-brief-week.md`) who makes the six days one story, settles the authors' doubts, writes the checkpoint `check-wNN.js` and proves the week; then `build/joinweek.js <weeks> [--write]` (parts folder in `PARTS`) joins the part files, sounds and checkpoint, runs the real check on a throwaway copy with those weeks at `ready` 6, and with `--write` writes `js/weeks/wNN.js`, the plan and the registry. Reviews raised every day from 6 to 8 to 9 to 10.

What the reviews kept finding, so check it first next time:
- **Writing `avoid` lists that flag correct English.** `any` matches a phrase anywhere, so "when you are" failed "Tell me when you are free", "are there in" failed "How many bugs are there in the app?", "on march" failed "on March 3", "myself and" failed "I introduced myself and asked". A question-shaped mistake goes in `begins` (fails only when a sentence starts with it); anything else must be a phrase no correct sentence can contain. Weeks 1 and 2 were fixed the same way.
- **Story facts across days** written by different authors (who said a praise, which weekday, a meeting time). The reviewer reads all six days as one story against the outline's calendar.
- **Traps that are only less usual** ("comments about", "my joining date", "deploy on the server") taught as mistakes. Mark wrong only what a good speaker never says.
- **Voice:** an Indian English device voice is the default (owner, 2026-12-23: most of his work talk is with Indian colleagues), set once per device in `audio.js` (`inDefault`), so a later choice in Settings sticks. Sound practice (`pickVoice(model)`) never uses an Indian device voice, because some say v and w the same way. There are no recorded human voices: free human recordings cover single words only and almost none are Indian English, and paying a speaker is the owner's call.
- **Phrase `hear` pairs** the British voice cannot really separate ("I check" / "I'll check"): use a `choose` item instead.
- Class names: a new style must not reuse an old class (`.wk` is a word card; the tune's weak word is `.wq`).

**Today keeps the promise of 20 to 30 minutes.** On a lesson day the lesson alone is the core (it has its own words, sound and read-aloud); the book of the day, new words and a passage go under "If you have more time". With no lesson, words, the book of the day and a passage are the core.

## Added 2026-12-20: Confidence, trained (voice diary, weekly missions, mock interview, shadow and record)

The plan's "Confidence, trained" section, built on branch `feat/english-confidence`. Content in `js/confidence.js` (`EN.CONFIDENCE = { DIARY, MISSION_WHY, MISSIONS, INTERVIEW }`), styles in `css/confidence.css` (both in the registry), views in their own section of `app.js` ("Confidence, trained", just above routing). The only hook-ins elsewhere: `readTool` (the `rEcho` button and `echo` mode), Today (`confSteps`: the week's mission card after the talk card, the diary and a Stage 3 interview step under "more time"), Practice ("Speaking under pressure"), Progress (`confProgress`), the checkpoint and first-check done screens, `myResults` (`confResults`), `XP_FOR` (mission 40, diary 60, interview 50) and the route maps.

| Part | Route | Saved |
|---|---|---|
| Voice diary | `#diary`, `#diary/<v0\|v8\|v16\|v24>` | audio in IndexedDB `diary.<id>` (meta: a 36-bar `wave`); numbers only in the note `v.<id>` as JSON `{ d, secs, speak, long, p, wpm, u, w }`; log `k: 'diary'` |
| Weekly mission | `#mission`, `#mission/<week>` | the note `m.wNN` (the learner's line, or "Done."); log `k: 'mission'` |
| Mock interview | `#interview`, `#interview/<id>` | `P['iv.<id>']` (`k: [ticked, of]`, `c`: runs); takes `iv.<id>.a` / `.f` on the device; log `k: 'interview'` |

- **Diary.** The same one-minute talk ("Tell me about yourself and your work"), 60 s ring, auto stop at 90 s. A point opens when its week's checkpoint is done or its last day is done; `v0` is always open. Pace needs words: from the machine's transcript, or from text the learner types. "Understood" is honest only one way: the learner corrects the transcript into what he said, and `EN.scoreReading` compares; until then it shows "-". Long pauses are pauses of a second or more (`EN.voiced`). Another device shows the numbers without the sound.
- **Missions.** 24, one per week, tied to the week's situation and patterns: `{ week, title, task, lines[2-3], why, easier, ph }`. They replace the old one-line `W.check.mission` on the checkpoint screen (the week files keep theirs as a fallback).
- **Mock interview.** 56 questions in 5 groups (`hr` 12, `star` 12, `tech` 11, `design` 7, `offer` 14; 44 in 4 groups before the 2026-12-22 expert review): `{ id, g, q, aim, follow[1-2 of { q, model }], frame[2-4 with ___], pat[[week, index]], lines?[My lines slots], model, check[3-4], secs }`. One follow-up is picked at random. Every model answer is spoken by one persona, Neha Kulkarni (backend developer with over five years of experience, Pune fintech since 2023, services company 2021 to 2023, CTC twenty-four lakhs = twenty-one fixed and three variable, asking thirty-two to thirty-six fixed, seven stories): keep her facts consistent when adding questions. `pat` links to the first lesson of that pattern (`#day/<n>`). `lines` shows the learner's own saved My lines as hints.
- **Shadow and record** (read-aloud step and every `#read` page): records while the device voice says one line, keeps recording a moment after, then plays the voice's line and the learner's take one after the other. Earphones keep the voice out of the take.
- **check.js** checks the file: the four diary points, 24 missions in week order, 40 or more questions with 6 or more a group, word limits, unique ids, real plan patterns, known My lines slots (read from the week files), no Devanagari, no em or en dash, a list of American spellings, and the Indian English habits the course corrects.
- Written by five authors from one brief (missions; hr; star; tech; offer), each rated 9 or above by its author, then an independent reviewer rated and raised every item. The brief and part files lived in a session scratch folder; the served `confidence.js` is now the source.
- Gotcha found while building: a view that keeps `mine = alive` for later async checks must take it as `alive + 1` when it is set before `paint()` (paint bumps `alive`), or the first draw is skipped.

## The expert review (2026-12-22 and 23, branch `feat/english-expert-review`)

Owner's bar: best-in-industry content, or he takes a paid course. Ten reviewers (four-unit blocks of lessons, grammar and lists, books and passages, interview and words, the app) worked in two rounds, the second blind to the first, then one integration pass closed the cross-file items. What the course holds now, and the decisions that bind every later edit:

**Counts (from `node tools/check.js`).** 144 lessons, 6,277 exercise items, 720 lesson words, the longest session about 30 minutes. Grammar course 60 topics in steps, about 2,450 practice items. Word bank 1,288 words in 57 sets. Lists 21 with 2,554 rows (14 lists quizzed). Passages 62 (the interviews collection has 12). Books 112 units: Sounds 34, Speaking 49, Writing 29; 971 practice items. Interview 56 questions in 5 groups (hr 12, star 12, tech 11, design 7, offer 14). Go deeper 262 links.

**One respelling key, everywhere** (lessons, lists, bank, books, passages; shown by `PR_KEY` in `app.js`). CAPITALS = the strong part. `uh` = the weak vowel of "about". `UR` = the vowel of "work". `U` = the vowel of "cup". `uu` = the vowel of "good". `dh` = the buzzing th of "this"; `th` = the quiet th of "think". No r after a vowel (FAY-vuh, DASH-bawd, KAH); `EER` and `AIR` are the vowels of "here" and "care", and an r before a vowel is a real r (KWEER-ee, tuh-MOR-oh). A weak ending always shows its vowel: `-shuhn`, `-zhuhn`, `-buhl`, `-kuhl`, `-suhn`, `-uhnt`, never `-shn`, `-bl`, `-kl`. The last sound of "happy" is `-ee` (JUR-nee), a short i inside a word is `i`, never `ih`. An American or a wrong form quoted on purpose may break the key ("American: YOO-zerz", "not IN-for-may-shun"). Two demonstrations stay as they are because their point is the missing vowel: WOOD-nt and SAM-n-VIDya. A word card's "de-VEL-op" style (real spelling cut into parts, the strong one in capitals) is a different thing and is fine.

**Spelling decisions.** "per cent", two words, in everything the learner reads (British); `EN.norm` reads "percent", "per cent" and "12%" as the same, so `any` lists and answers may keep either. "percentage" for the word with no number. "email", never "mail" or "e-mail", for the message (`EN.norm` reads "e-mail" as "email"); "mail" stays only where an item teaches the habit ("trail mail", the `mail (for email)` word, weak example emails in the Writing book).

**Word classes** (`EN.POS`, explained on a tap by `EN.POS_HELP`): noun, verb, adjective, adverb, preposition, conjunction, phrase, phrasal verb. No other label ("describing word", "time word").

**Engine fields added in the review.**
- A bank word: `opts` (two or three wrong options of its own for the first question; without it the wrong options are neighbours' meanings, which is guessable when the neighbours are off topic: every word of the `global` list now has its own), `orders` and `also` (other right orders of a tile item, other right words of a gap).
- An `order` item: `also`; clause-swapped orders are accepted automatically.
- An `avoid` entry: `q: true` looks only at sentences that end with a question mark ("How to fix it?" is the slip, "I know how to fix it." is not); `begins` still looks only at how a sentence starts.
- A `stress` item: `q`. A `fix` item: `err: true`.
- The global-list question reads: Outside India, "X" may sound odd or be misread. What do you say instead?

**Settings added** (`english.set`, this device only): `sfx` (a soft sound on a right or wrong answer, default on, never while recording), `haptic` (a vibration on a wrong answer where the phone allows it), `tiles` (tap word tiles in place of typing wherever a fix or upgrade answer can be built from tiles; default on for a phone).

**Content added.** Grammar topics `ought-need`, `if-mixed`, `get-done`, `report-verbs`, `try-stop`, linked from the lessons that use them in `PLAN.RELATED`. Speaking units for "Why should we hire you?", five years, a leadership story, the system design round and the senior job-switch offer (`sp-offer-senior`). Interview groups: `design` (7) and the senior offer questions. Bank set `work-offers` (fixed pay, joining bonus, competing offer, counter-offer, notice buyout, vest, vesting, cliff) and the words rage bait, crash out, glazing, structured output, chunking. Review shorthand (nit, non-blocking, LGTM, PTAL, WIP, ack) is a words block in `wr-review`, linked from unit 12's "how about" lessons.

**Pay facts, one set per persona. Check them before writing any new offer item.**
- Vikram Verma (the lesson story, unit 24): CTC eleven lakhs, offered thirteen (eleven and a half fixed, one and a half variable), hoped for fifteen, accepted fourteen with a pay review after six months.
- Tarun, and "you" in unit 24's job-switch items: current thirty (twenty-six fixed, four variable), looking for around forty, offered thirty-eight by a product company in Bengaluru (twenty-eight fixed, six variable, four a year in stock = sixteen over four years), a competing offer at forty, ninety days' notice, joining bonus three.
- Neha (`confidence.js`): twenty-four (twenty-one fixed, three variable), asks thirty-two to thirty-six fixed, offered thirty-two (twenty-eight fixed, four variable), joining bonus three, RSUs sixteen over four years, a competing offer at thirty-three fixed.
- Joseph (`sp-salary`, and its frame and task model): thirty-two (twenty-eight fixed, four variable), looking at forty to forty-five fixed in Bengaluru, sixty days' notice (resign 1 October, last day 29 November).
- Rohit (`sp-offer-senior`; he was renamed from Vikram so that the lesson hero does not earn two salaries) and the speaker of passage `iv-12`: offered forty-eight fixed, a written offer at fifty-two, joining bonus three to seven, stock twenty over four years with a one-year cliff, ninety days' notice. Passage `iv-10` asks forty-five to fifty fixed.
- `wr-offer`: the Emma thread is thirty-eight offered, forty-four competing, forty-three asked and accepted; Arjun's task is thirty-two to thirty-six.

**The review method, to repeat on any new content.**
- Test every `avoid` list and every "wrong" check against a corpus of about 200 correct, natural work sentences on the same topic. Any refusal of correct English is a bug. This one technique found more faults than any other.
- Read the item as the learner: can the right option be picked by length, by holding a number, or by being the only grammatical one? Then rebalance.
- A second reviewer who has not seen the first one's report or rating.
- Never mark as wrong what educated speakers say; an Indian habit that is understood is called a habit, with the standard form beside it.
- No dated pressure ("this week", "today") outside a story scene.
- After a sweep that touches story text, run the check: a paragraph has a word range and a point a sentence limit, and both moved when "percent" became "per cent".

## The Words page (2026-12-27, v45)

The owner's design: a list where a list helps, one word at a time only to revise, nothing by day, no basic words, compact and plain.
- **The words are in the database, none in the app** (owner: "no hard code"). Tables `vocab_sets` and `vocab_words`, first filled from `db/vocab.json`; after that the database is the source (`db/README.md` says how to add, change or hide one). `GET /api/vocab` sends them all; `js/vocab.js` keeps a copy on the device (cache `eh-data`, which `sw.js` must never delete), opens with it and refreshes behind; `EN.setVocab` builds the sets, the lists (`EN.VOCAB`) and the questions, and may run again. A row with only a word and a meaning must work: `check.js` tests that.
- **Four tabs**: `#words` All words (the default: every word shown, search, topic, status, level), `#words/mine` My words (the button adds 5 new ones from different topics, again and again), `#words/revise` (5 old ones, weakest first, the owner's own sentence with the word missing), `#words/progress`. `#words/w/<id>` opens one word; `#words/phrases` and links to old sets lead to `#words`.
- **What the learner does is in `english.p` and `english.notes`**, so sync saves it: `w.<id>` (`kn` known without learning, `g` its number in My words, `x` times forgotten), `my.<id>` an added word, `rm.<id>` a removed one (holds its old `w.<id>`), note `sn.<id>` the own sentence. `my.` and `rm.` carry no `s`. After a sync a deleted unit is `{}`: test a field, never the key alone. "Learnt" is `v >= 3`, `r` or `kn`; one step up a day at most.
- **Styles** are in `css/words.css`. Class names must not repeat one of `index.html` (`.wr`, `.wd`, `.quiet` did, and broke the rows).
- **Too simple is a fault**: "responsible", "temporary", "whether" and "suggest" were rejected by the owner.

**Saving.** Learners sign in (since 2026-12-30), and the live site saves by itself; recordings are kept per learner in the browser. A localhost copy saves into the live database only after "Save this browser online" is pressed once in that browser (`eh.online`), so tests on a local copy never touch the real progress: **never press it in a test**, and point tests at a local database. Library and Words show a red bar until then (`savedHtml`).

**No Home page** (2026-12-26, the owner: "there is nothing at Home"). Library is the first page: the next speaking unit, Say it again and due reviews as rows, then the parts of the course. `#home` and `#today` open it. Tabs: Library, Practice, Progress.
