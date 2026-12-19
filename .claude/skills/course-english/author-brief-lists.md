# Brief: reference lists for "English for your career"

You are writing **reference lists** for an English course inside a personal study site. The learner is an Indian software developer, about 28, who understands English but wants to speak and write it with full confidence. He asked for "a list of content like the verb list" and said: "after this I do not need to check any content from any other place". So each list must be complete enough for daily professional life, correct in every cell, and organised so that it can be learned by heart, a few rows a day. He asked for best-in-industry quality and a reason behind every piece of content. Take the time you need.

## What you deliver

One JavaScript file (path in your task) exporting an array of lists:

```js
module.exports = [
  { id: 'irregular-verbs', name: 'Irregular verbs: the three forms',
    about: 'Why this list matters, in one or two plain sentences (45 words at most).',
    how: 'How to learn it: what to say aloud, what to cover, how many a day (45 words at most).',
    cols: ['Base', 'Past', 'Third form', 'Example'],
    groups: [
      { name: 'All three forms the same', note: 'Optional: the pattern or a warning, 40 words at most.',
        rows: [['put', 'put', 'put', 'I have put the file on the shared drive.'], ...] },
      ...
    ],
    quiz: { show: 0, ask: 2, q: 'Third form of "{0}":' } },
  ...
];
```

Rules:
- `cols`: 2 to 4 columns. Every row has exactly that many cells, each a non-empty string of 110 letters at most. Where an example sentence helps, make it the last column: natural, short, from working life or daily life in India today, with the item used correctly.
- `groups`: the reason for the list's order. Group by the pattern that helps memory (same vowel change, same preposition, same function), never alphabetically, and order groups and rows from the most used to the least. A group has 2 or more rows; a list has 12 or more rows. Give a `note` wherever a pattern or a typical Indian-English mistake should be pointed out.
- `quiz` (optional, use it wherever a row can be tested by typing one cell): `show` is the column shown, `ask` the column to type, `q` the question with `{0}` for the shown cell. The answer is compared loosely (case and punctuation ignored). A cell written `a / b` accepts either; text in round brackets in the asked cell is ignored. The asked cell must hold 1 to 4 words per alternative, so do not point `ask` at an example sentence.
- Plain English everywhere, British spelling with the American form noted where it matters, no Hindi and no Devanagari letters.
- Our own words: do not copy tables or example sentences from a book or a website.
- Pronunciation cells: syllables joined by `-`, the strong one in CAPITALS (`de-VEL-op`). Give a pronunciation only when you are certain; a wrong one is worse than none.
- Correctness is everything in a reference list. Check every row. If a form has a British and an American variant (learnt / learned, got / gotten), write the British one first and the other after ` / `.

## Check your work

```
node /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/lists/trylists.js /abs/path/to/your-file.js
```

Run it until the last line says "all good". It checks only the shape. Then read every row once more for correctness, fix, and re-run.

## Your report

Under 200 words: the file path, the tool's last line, rows per list, and the points you were unsure about.
