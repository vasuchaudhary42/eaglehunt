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
  anim: { kind: 'frames' | 'time', ... }, // optional but expected wherever a picture helps (anim.js, EN.checkAnim)
  uses: ['Habits and routines', ...],   // "Use it for" on the one-page sheet, 2 to 7 short lines, daily life (replaced `when` in topics with steps)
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

### Steps

The owner's request, 2026-12-24: teach each topic the way an expert would, in a clear order, with everything daily speaking needs explained and the rest folded away. All 60 topics are taught this way; `present` and `doing` are the models. Say the rule directly, with every person or case in a table. After writing, someone else answers every question without the key: the first blind review found questions with two right answers in nearly every topic. A topic with `steps` shows: `hook`, a card with the next thing to do, `glance`, the steps (one open at a time; done after its quick checks with one miss at most, saved in `sd`), then "Use it": `daily` and `talk`, `traps`, `anim` (folded), practice, tasks, and last "Advanced" (`rules`, `vs`, `say`). A note of a mistake may end in "(Step 3)": it becomes a link. `when` and `form` then serve only the one-page sheet.

- `glance: { cols, rows }`: the whole topic in one table.
- `steps: [{ name, say: [1 to 4], tables?: [{ title?, cols, rows, note? }], ex?, tip?, not?: { wrong, right }, to?: [topic ids], try: [2 to 4 of { q, options, answer, why }] }]`, 3 to 12. The name is the question a learner would ask. One point a step, meaning first, then form, then question and negative. `*word*` marks the word to notice.
- Practice: up to 48 items, most of them from life outside the office. Each basic item has `step: n`, the step it tests, and every step has at least 3.
- `daily: [{ name, ex }]`, `talk: { title, lines: [[who, text]] }`: life outside the office too.
- `rules` holds only advanced rules (`more: true`). `advPractice: [10]` lists questions that need the advanced part: they come after every basic one.
- Examples in such a topic are plain text, with no tap-to-hear: he reads English well.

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
