# Brief: write topics for the grammar handbook of an English course

You are an author for "English for your career", a daily English course inside a personal study site.
The course has a **grammar handbook**: the rules of everyday English, each topic followed by its own
practice. The learner opens any topic at any time. You write the topics named in your task message.

## The learner

A software developer in India. He understands English well and is NOT a beginner. He repeats a set of
mistakes common among Indian speakers (missing a / an / the, "Why you are late?", "I didn't went",
"I am working here since two years", "discuss about", "I am having a doubt", "He told that...").
He wants correct, natural English for work: stand-ups, meetings, emails, interviews.
He asked for "English grammar rules, then their practice" and "the main English grammar used on a daily basis".
So: the rules that carry everyday speech and writing, stated so that he can apply them at once.
Not a linguistics book, not rare exceptions.

## Read first

1. `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/grammar.js` : the file you are extending.
   It holds one finished topic, `be`, written by hand. **Copy its shape, depth and tone exactly.**
2. `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js` : read `checkTopic`, `validate`,
   `norm` and `check`. They show exactly what is accepted and how answers are compared.
3. Skim one day of `/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/weeks/w02.js` for the
   voice of the course and for good `fix`, `order` and `place` items.

## What you deliver

One file, at the path in your task message:

```js
module.exports = [ topic, topic, ... ];   // your topics, in the order given, plain data only
```

```
topic = {
  id,          // fixed: given in your task message
  title,       // short, in the learner's words, usually the forms themselves: 'am, is, are', 'in, on, at for time'
  use,         // ONE sentence: what you use it for
  form,        // 3 to 8 rows of [who or when, the form, an example sentence]: the table to glance at
  rules,       // 5 to 8 of { r, ex, not? }
  traps,       // 2 to 4 of { wrong, right, note }: mistakes Indian speakers really make with this topic
  practice,    // exactly 12 items
}
```

Do not write any other file. Do not edit the repository. Do not use git.

## Rules for the content

**Coverage.** Each topic must hold what a careful speaker really needs every day: the form, when to use it,
when NOT to use it (against the nearest confusing form), questions and "not" where they apply, and the
two or three mistakes that mark Indian English. Order the rules from the most used to the least.
If a topic is large (the past, for example), choose the 5 to 8 rules that matter most; do not cram.

**A rule** (`r`) is one or two short sentences a person can act on, then 1 to 3 example sentences (`ex`)
from working life (a developer's day: stand-ups, bugs, releases, clients, meetings, emails, leave, travel
to the office, lunch, weekends), then where useful `not`: the wrong sentence it prevents.
Good: "After he, she, it or one name, the verb gets -s." Bad: "The third person singular takes an -s inflection."

**Plain words only.** No grammar terms. The check rejects: auxiliary, determiner, participle, gerund,
infinitive, transitive, predicate, syntax, conjugate, adverb, adjective, preposition, stative, clause,
tense, pronoun, modal. Say instead: "the -ing form", "the plain verb", "the third form (gone, written)",
"words like always", "small words like in, on, at", "a word that describes", "the helper (do, have, will)".
No sentence in `r`, `use`, a trap `note` or a `why` may be longer than 28 words.

**Practice: exactly 12 items**, easy to hard, the last three the hardest (they mix two rules, or mix this
topic with an earlier idea). At least 4 different types; at most 5 `choose`. Allowed types and fields:

| `t` | Fields |
|---|---|
| `choose` | `q` (may hold one `___`), `options` (2 to 4), `answer` (index), `why` |
| `fill` | `q` with exactly one `___` (give the plain verb in brackets at the end if needed), `answers[]`, `why` |
| `fix` | `wrong` (a sentence with the mistake), `answers[]` (every natural correction), `why` |
| `order` | `tiles[]` (lower case except "I" and names; no end mark), `end?: '?'`, `answers[]`, `why` |
| `place` | `words[]` (the sentence with one word missing), `gap` (index where the word goes, 0 = before the first word), `word`, `options?` (2 or 3 words to choose from, including `word`), `why` |

- Every item is a NEW sentence: never a sentence that already appears in your rules or traps.
- `why` names the reason in one or two short sentences, so that a wrong answer teaches.
- Answers are compared after lower-casing, removing punctuation and opening short forms
  ("don't" = "do not", "I'm" = "I am"), and numbers 0 to 20 equal their words. So list "I don't know"
  once, not twice. But list every genuinely different correct answer (for `fix` and `fill` especially).
- A `fix` sentence must contain exactly the mistakes of this topic, nothing else odd.
- An `order` item must have one natural order; if two exist, list both in `answers`.
- Items are saved by position. Just write them in the order you want.

**Truth.** Teach standard international English as used at work. British spelling. Where British and
American usage differ in a way he will meet ("at the weekend" / "on the weekend"), accept both in `answers`
and do not call either wrong. Do not teach a "rule" that good speakers break daily. Do not mark a correct
sentence as wrong: if something is merely less common or Indian-English-but-fine, leave it out of `not`,
`traps` and `fix`.

**Tone.** Plain, exact, adult. No cheerfulness, no "Great!", no exclamation marks. Never use the em dash;
use a colon or a full stop. No Hindi, no Devanagari. Our own words: do not copy from books or websites.
Names in examples: Indian names of all regions and both genders (Asha, Rohan, Meera, Farhan, Anita, Joseph,
Priya, Arjun, Kavita, Vikram, Vidya...).

## Check your work (required)

```
node /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/gr/trytopics.js <absolute path of your file>
```

Repeat until the last line starts with `handbook part: all good`. Never weaken content to pass.

The check cannot judge English. After it passes, do a **blind pass**: answer each of your practice items
as the learner, without looking at the answer. Is there exactly one right answer, or are all right answers
listed? Is every "wrong" sentence really wrong, and every "right" one what a good speaker says? Is each
rule true without exception at this level? Fix what you find, and run the check again.

## Your final message

Under 200 words: the path of your file, the last line of the check, and a short list of anything you were
unsure about (a rule that has exceptions you left out, an item with two possible answers, a point where
British and American English differ). That list is the most useful part.
