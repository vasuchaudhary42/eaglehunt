# The grammar course: topic contract

The English course's grammar is a course of its own: 60 topics in 8 groups, each a complete lesson on one point of grammar, for a working software engineer in India who speaks and writes English at work every day. It is open at any time from the Grammar tab and is separate from the 144 daily lessons; those link into it ("Go deeper").

- `_index.js`: the groups, the order of topics in each group, the names of topics not written yet ("coming") and the glossary of grammar terms.
- `<id>.js`: one topic, `module.exports = { ... }`.
- `node tools/build-grammar.js` builds the served file `web/courses/english/js/grammar.js`. Never edit that file. The English check fails while it is out of date.
- `node tools/check.js` must end with "All green."

## Ids are saved: never change them

The topic id is saved in progress (`h.<id>`), and each practice item by its position (`gr.<id>.01`, `.02` ...), so a learner's review queue points at it. Never rename a topic, and never remove or reorder a practice item: rewrite an item in place (it should still test the same point, or the closest one), and add new items at the end. Show order is set by `stage`, not by position.

## A topic (`v: 2`)

```js
{
  v: 2,
  id: 'present',                       // never changes
  name: 'Present simple tense',        // the standard school name a learner searches for
  title: 'I work, he works',           // the plain title
  level: 'core',                       // core: needed every working day. next: builds on core. polish: senior speech and writing
  needs: ['be'],                       // optional: topics to read first ("Before this")
  hook: 'One line to remember the whole topic (30 words at most).',
  use: 'When you use it at work, in one or two short sentences.',
  when: { yes: [{ name, r, ex: [1 to 4] }], words?, no?: [{ name, ex, t: topicId }] },  // "When to use it", 2 to 7 uses; no: what takes another form. A use lives here, not in rules
  pick: [{ title, cols: [2 to 5], rows: [[...] x 2 to 7], note? }],  // "Which word to use", 1 to 4 small tables: who or what takes which word
  pickName: 'do or does, have or has', // names the tables' section and its button after the words themselves
  daily: [{ name, ex: [2 to 5] }],     // "Everyday sentences", 2 to 5 groups: home, shops, travel, friends and work. Plain text, no sound
  adv: { when: [6], form: [11], vs: [2], traps: [], practice: [10] },   // positions (1 = first) that daily speaking does not need: folded under "Advanced"
  inPick: [1, 2],                      // form rows the `pick` tables already show: left out of the page, kept on the one-page sheet
  anim: { kind: 'frames' | 'time', ... }, // optional but expected wherever a picture helps (anim.js, EN.checkAnim)
  form: [['who or when', 'the form', 'an example'], ...],   // 3 to 13 rows
  rules: [{ r, ex: [1 to 4], not?, more?: true }, ...],     // 3 to 14, most useful first; more: true folds under "More detail"
  vs: [{ title, cols: ['first form', 'second form'], rows: [['first', 'second', 'what changes'], ...], tip? }],  // optional, 1 to 3
  say: [{ r, ex: [1 to 4] }],          // optional, 1 to 6: how the form sounds (weak forms, contractions, endings, stress)
  traps: [{ wrong, right, note, habit?: true }, ...],       // 2 to 8; habit: a common Indian-English habit
  practice: [item, ...],               // 16 to 30, each with stage 1, 2 or 3 and a why
  tasks: [{ kind: 'write' | 'speak', ask, min | secs, checklist: [3], model }],   // 1 or 2, about the learner's own work
  probe: [3, 11],                      // 1 to 3 practice numbers (1 = first item) that best show whether the topic is known
  see: ['t:doing', 'l:irregular-verbs', 'u:sp-standup'],   // optional links: topic, list, book unit
}
```

### Basic and advanced

Done for `present` only, as the model; the owner looks at it before the other topics follow. A topic without `adv` keeps the older layout.

The owner's request, 2026-12-23: the basic, daily-speaking part of each topic is on the page in full, and what is not necessary to learn is in one folded "Advanced" part. A rule with `more: true`, the positions in `adv`, and the sound section (`say`) are advanced. Questions listed in `adv.practice` come only after every basic one. New content has no tap-to-hear: he reads English well.

### Practice

- Types: `choose`, `fill`, `fix`, `order`, `place`, `match`, `build`, `upgrade`, `dictate`, `say` (shapes and checks in `js/engine.js`, `validate`). At least 5 types; at most 40% `choose`.
- `stage: 1`, understand (at least 3): concept questions that show the learner has the idea, not the form. "She has worked here since 2022. Does she still work here?"
- `stage: 2`, form: getting the form right, one point at a time.
- `stage: 3`, use (at least 4): the point in a realistic work sentence, mixed with its neighbours, or produced: `upgrade`, `build`, `fix` inside a longer message, `dictate` for what is hard to hear.
- Every item has a `why` that teaches (except `say`, which the learner checks themselves).
- Accept every answer a good speaker would give, British and American. A `fix` lists all its correct versions. An `upgrade` keeps `need` and `avoid` lists tested against correct sentences, so no right answer is refused.
- No answer can be guessed from length, from being the only option with a number, or from matching the question's wording.

### Language

- Plain English and short sentences (28 words at most). Explain with plain words first; a grammar term may follow, and only one from the glossary in `_index.js` (the page explains it on a tap).
- British spelling, American forms noted where they differ. Never a long dash. No Hindi or Devanagari.
- Examples come from a software engineer's working day: stand-ups, tickets, releases, reviews, clients, interviews, chat, email. Names are varied and Indian (Asha, Rohan, Meera, Farhan, Joseph, Kavita ...).
- A form good speakers use is never marked wrong. An Indian-English habit is called a habit (`habit: true`), with the standard form and what an international listener hears; it is never called "not English".
