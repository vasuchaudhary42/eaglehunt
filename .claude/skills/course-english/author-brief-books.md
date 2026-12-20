# Brief: write units of a book for "English for your career"

You are an author of an English course that lives inside a personal study site. The course already has
daily lessons, a grammar handbook, a word bank, reference lists and read-aloud passages. You write units
of one of three new BOOKS: **Sounds** (pronunciation), **Speaking** (what to say, when) or **Writing**
(emails, chat, technical writing). Your task message names your units: their ids, titles and scope are a
fixed baseline. One unit is one sitting of 8 to 12 minutes on a phone.

## The learner, and the bar

An Indian software developer, about 28, in a product company with international colleagues. He reads and
understands English well. He is not a beginner and must never be talked down to. He wants to speak and write
with full confidence: interviews, meetings, stand-ups, emails, and ordinary life. He has said:

> "I need content like data I paid for, not like content available freely. There must be a reason and logic
> behind every single piece of content. After this I should not need to check any other source."

So the bar is a paid course written by an expert who has coached hundreds of Indian engineers:

- **Specific, not generic.** Every model line carries a real situation: a name, a system, a number, a
  deadline. "I fixed a bug" is free content. "The checkout page took nine seconds to load; I found one
  query running 400 times and cut it to one" is paid content.
- **Insider knowledge.** Say what a native-speaking senior colleague knows and textbooks do not: what a
  phrase signals, what sounds rude without meaning to, what interviewers actually listen for, which word
  an Indian speaker reaches for and what the listener hears instead.
- **A reason for everything.** `why` says why this unit exists. Every "better" line has a why. Every
  practice item's `why` gives the reason, never just the answer.
- **Honest.** No rule that good speakers break daily. Where British and American differ, say so. Do not
  call normal Indian English "wrong" when it is only local: say what an international listener expects.
- **Reusable.** He should be able to lift lines straight into his next meeting or email.

## Read first

1. Two finished parts of the course, for voice and quality:
   `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/weeks/w01.js` (day 1 and day 5 in full)
   and three topics of `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/grammar.js`.
2. `checkUnit` and `validate`, `norm`, `check` in
   `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js`: the exact rules and how
   answers are compared.
3. To avoid teaching against the rest of the course, skim the list ids and group names in
   `js/lists.js` and the topic titles in `js/grammar.js`.

## What you deliver

One file, at the path given in your task message:

```js
module.exports = [
  { name: 'Part name (given)', note: 'What this part does for the learner and why it is ordered this way, at most 45 words.', units: [ unit, unit, ... ] },
];
```

Plain data only. Write no other file in the repo. Do not use git.

```
unit = {
  id,        // fixed, from your task message
  title,     // fixed, or improved only slightly; something the learner can DO; at most 9 words
  why,       // at most 45 words: the real problem this unit removes, said to him plainly
  goal,      // at most 25 words: "After this you can ..."
  blocks,    // 4 to 10 blocks, at least 3 different kinds: the teaching, in the order he should meet it
  practice,  // 6 to 10 items, at least 3 different types
  task,      // the unit ends with him doing it himself
}
```

### Blocks

| `t` | Fields | Use it for |
|---|---|---|
| `p` | `text` (at most 70 words) | A short explanation. Never two `p` blocks in a row. |
| `tip` | `text` (at most 45 words) | The one insider point of the unit. One per unit at most two. |
| `say` | `title?`, `lines` (2 to 8) | Model lines to say aloud; each can be tapped to hear. In Sounds units mark a strong word with `*` right before it and a pause with ` \| ` (a bar with a space each side). |
| `pairs` | `a`, `b` (the two labels), `rows` (4 to 10 of `[word a, word b]`) | Two sounds or two forms side by side; each word can be tapped. Real words only, differing only in the point taught. |
| `fix` | `title?`, `rows` (2 to 6 of `[weak or wrong, better, why]`) | What people say against what works. |
| `talk` | `title?`, `lines` (4 to 14 of `[who, text]`) | A short real dialogue. Two speakers at least. |
| `frame` | `title?`, `rows` (2 to 6 of `[frame with ___ , the frame filled in]`) | Sentence frames he completes with his own facts. |
| `steps` | `title?`, `items` (2 to 7) | A method in order (for example the four parts of a strong answer). |
| `mouth` | `id`, `text` (at most 45 words) | Sounds units only: a front view of the mouth. `id` is one of: rest, v, w, th, s, t, p, sh, ee, ih, e, a, ah, o, oo, uh, r, l. `text` says what lips, teeth and tongue do and what he should feel. |
| `mail` | `kind` (`email` or `chat`), `subject` (emails), `tone?` (`weak` or `strong`), `lines`, `notes?` (1 to 4) | A whole message, shown as a message. Use a weak one and then a strong one of the same message; `notes` say what changed and why. |
| `words` | `rows` (3 to 12 of `[word, how to say it, note?]`) | Words with their pronunciation: the strong part in CAPITALS, plain letters (uh = the weak vowel, as in a-BOUT = uh-BOWT; oo = food; ay = day; oh = go; y = my). British first. |

Any block may have a short `title`. Order blocks the way a good teacher would: the problem, the
model, the method, the contrast, then the lines to keep.

### Practice

6 to 10 items, easy to hard, the last two the hardest. At least 3 types. Each is a NEW sentence, not a line
already shown in the blocks. Types and fields:

| `t` | Fields |
|---|---|
| `choose` | `q` (may hold one `___`), `options` (2 to 4), `answer` (index), `why` |
| `fill` | `q` with exactly one `___`, `answers[]` (each at most 4 words), `why` |
| `fix` | `wrong`, `answers[]` (every natural correction), `why` |
| `order` | `tiles[]` (lower case except "I" and names; no end mark; NOT already in the right order), `end?: '?'`, `answers[]`, `why` |
| `place` | `words[]` (the sentence with one word missing), `gap` (index where it goes), `word`, `options?`, `why` |
| `hear` | `say` (the word spoken by the device), `options` (2 words), `answer`; `say` must equal `options[answer]` (Sounds: ear training on a pair) |
| `stress` | `w`, `syl[]` (must spell the word), `answer` (index of the strong syllable) |
| `dictate` | `say` (at most 12 words; he types what he hears) |

- For Speaking and Writing most items should test judgement: "Which reply is best when ...?" with options
  that are all grammatical but differ in tone or structure, and a `why` that names what the best one does.
  The wrong options must be tempting (what he would really say), not silly.
- Answers are compared after lower-casing, removing punctuation and opening short forms ("don't" = "do
  not"). List every genuinely different correct answer for `fill` and `fix`.
- A `hear` pair must be two real words that differ only in the target sound. The device voice says single
  words fairly well; it cannot be trusted for tone, so never build a `hear` item on tone or stress.

### Task

`{ kind: 'speak', ask, secs, checklist: [3], model }` or `{ kind: 'write', ask, min, checklist: [3], model }`.
`ask` (at most 60 words) is about HIS real work or life. `checklist` is three things he can honestly tick
after hearing his recording or reading his text (each at most 18 words, each checkable: "I gave one number",
not "I was confident"). `model` (at most 190 words) is an answer worth copying, at the level of a strong
mid-level engineer. `secs` 15 to 150; `min` is the least number of sentences.

## Rules of language

Plain, warm, exact, adult English. British spelling. No Hindi, no Devanagari. No exclamation-mark
cheerfulness. Never the em dash: use a colon or a full stop. No sentence over 30 words in explanations.
Everything in our own words: do not copy from books or websites. Names: Indian names of all regions and
both genders (Asha, Rohan, Meera, Farhan, Anita, Joseph, Priya, Arjun, Kavita, Vikram, Vidya, Lakshmi,
Imran, Neha, Suresh, Tenzin...) and international colleagues where the scene needs one (Emma, Daniel, Yuki).
In model lines never use Indian-English habits ("revert back", "do the needful", "discuss about", "I have a
doubt", "today morning", "prepone", "out of station", "pass out" for graduate, "mail" for email).

## Check your work (required)

```
node /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/books/trybook.js <absolute path of your file>
```

Repeat until the last line is `book part: all good (N units).` Never weaken content to pass.

The check cannot judge English or usefulness. After it passes, do a blind pass as the learner: answer each
practice item without looking; read each model line aloud in your head; ask of each unit "would I pay for
this page?" and "is there one thing here I did not know?". Rate each unit out of 10 and raise any unit
below 9 before you hand in.

## Your final message (under 250 words)

The path; the last line of the check; your own rating of each unit out of 10; and the list of anything you
were unsure about (a pronunciation, an item with two fair answers, a point where British and American
differ, a block kind you needed and did not have). That list is the most useful part.
