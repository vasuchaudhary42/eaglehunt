# Brief: read-aloud passages for "English for your career"

You are writing **passages to read aloud** for an English course inside a personal study site. The learner is an Indian software developer, about 28, who understands English but wants to speak it with full confidence. Every day he reads one passage aloud, records it, and the app shows him which words a machine understood, his pace and his pauses. He asked for "multiple big paragraphs to read loudly", for best-in-industry quality, and for a reason behind every piece of content. He said: "Please help me to become a completely confident man." Take the time you need.

## What you deliver

One JavaScript file (path in your task) exporting an array of collections:

```js
module.exports = [
  { id: 'work-stories', name: 'Stories from working life',
    about: 'Why this collection exists and what it trains, 40 words at most.',
    passages: [
      { id: 'ws-01', title: 'The first stand-up',
        focus: 'What this passage trains and why (30 words at most): for example "Past tense endings: -ed said as t, d or id. Indian speakers often drop them."',
        tip: 'How to read it (30 words at most): where to pause, what to stress, what pace.',
        text: ['First paragraph.', 'Second paragraph.', 'Third paragraph.'],
        hard: [{ w: 'colleague', pr: 'KOL-eeg' }, { w: 'schedule', pr: 'SHED-yool' }] },
      ...
    ] },
];
```

Rules for a passage:
- **150 to 280 words** in 2 to 5 paragraphs. Order the passages of a collection from shorter and easier to longer and harder.
- **Written to be spoken.** Natural modern English with rhythm: a mix of short and long sentences, no sentence over 30 words, contractions where a speaker would use them. Read it aloud in your head: it must sound good.
- **Every passage has a training purpose**, stated in `focus`: a sound (v and w, th, s / z / sh, r, long and short vowels), word endings (-s, -ed), word stress in long words, sentence stress, linking, pausing, question tone, numbers and dates, or delivering a kind of talk (an introduction, an explanation, a story, a persuasive point). The text must be visibly loaded with that feature, without becoming a tongue-twister or losing sense.
- **Worth reading.** Each one is a small complete piece: a scene with a turn, an explanation that teaches something true, an answer that would win an interview, a short speech that lifts the reader. The learner should want to read it again. Content about work, technology, growth, courage, habit, communication, India and the world. Positive in spirit, never preachy, never childish.
- **Original.** Write every word yourself. Do not quote or adapt speeches, books, songs or articles.
- `hard`: 4 to 8 words from the text that Indian speakers often say unclearly or stress wrongly, each with `pr` (syllables joined by `-`, the strong one in CAPITALS). The word must appear in the text exactly as written in `w`. Give only pronunciations you are certain of (standard British, understood everywhere).
- Plain English a B1 to B2 learner understands; British spelling; no Hindi and no Devanagari letters. Indian names and places are welcome (Meera, Farhan, Asha, Rohan, Kavita, Joseph, Priya, Vikram; Pune, Kochi, Bengaluru, Jaipur).
- Facts must be true. Do not invent statistics, quotations or events about real people or companies.

## Check your work

```
node /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/pass/trypass.js /abs/path/to/your-file.js
```

Run it until the last line says "all good". It checks only shape and length. Then read each passage aloud in your head once more: fix anything stiff, any sentence you stumble on, any place where the training feature is thin, and re-run.

## Your report

Under 200 words: the file path, the tool's last line, the titles, and the points you were unsure about (especially any `pr`).
