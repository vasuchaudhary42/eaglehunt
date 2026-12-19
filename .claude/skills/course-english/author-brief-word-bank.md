# Brief: the word bank of "English for your career"

You are writing part of the **word bank** of an English course inside a personal study site (EagleHunt). The learner is an Indian software developer, about 28, who understands English well but wants to speak and write it like a confident professional. He studies on his phone. He said the course's current words are "too basic" and gave us his own vocabulary sheet (1,103 entries in 8 lists) as the list to build from. Your job is to turn your share of that sheet into finished, checked word-bank entries of the best quality you can produce. He asked for "best-in-industry, superb content". Take the time you need.

## Your source

Your rows are in the JSON file named in your task. Each row has `w` (word or phrase), `m` (a short meaning), `e` (one example), and sometimes `group` (the set it belongs to), `level` or `why`. The sheet was a quick first draft. Treat it as the **list of what to cover**, not as finished text:

- Keep every useful entry. Rewrite the meaning and the example wherever you can make them clearer, more exact or more natural.
- Many examples are fragments ("An astute observation.") or have small errors ("The allure of the city life."). Every example you deliver is a full, natural, correct sentence.
- You MAY drop an entry that is wrong, too rare to be worth learning, or a near-duplicate, and you MAY add a clearly missing, high-value word to a set (up to about one in ten). Say what you dropped and added in your report.
- An entry such as "downtime / uptime" or "Exactly. / Absolutely." holds two items: split it into two entries, or keep the more useful one and mention the other in `note`.
- No Hindi anywhere, and no Devanagari letters (the repository's rule). Everything is explained in plain English.

## What you deliver

One JavaScript file (path in your task) that exports an array of **sets**:

```js
module.exports = [
  { id: 'home', list: 'life', name: 'Home', words: [
    { w: 'errand', pos: 'noun', m: 'a short trip to do a small job, such as going to the bank',
      ex: ['I have to run a few errands before lunch.', 'She was out on an errand when you called.'],
      f: 'errands', pr: 'ERR-und' },
    ...
  ] },
  ...
];
```

Write it with single quotes, one entry per line or two, like the sample.

**A set** is 6 to 40 words that belong together (a theme). `id`: small letters, digits and `-`, unique. `list`: the list id given in your task. `name`: a short plain title ("Kitchen and food"). Use the sheet's `group` as the set where there is one; where the task says "group them yourself", make sets of about 15 to 30 by meaning, with titles a learner understands at once. Inside a set, order the words from the most useful to the least.

**An entry:**

| Field | Rule |
|---|---|
| `w` | The word or phrase as a dictionary would list it: small letters unless it is a name or a full spoken phrase ("Give me a second."). No "a / b" pairs. |
| `pos` | `noun`, `verb`, `adjective`, `adverb` or `phrase` (anything of two or more words that is not a simple verb, and every fixed expression). |
| `m` | The meaning in plain English, 16 words at most, with easier words than the word itself. It must be exact enough to tell this word from its neighbours (glance / gaze / stare must not get the same meaning). It must not use the word itself. No two entries of a set may have the same meaning text. |
| `ex` | Exactly **two** example sentences. Full sentences, natural, the way a good speaker would really say them, 4 to 20 words each. Example 1 is from working life or daily life in India today (names such as Meera, Farhan, Asha, Rohan, Kavita, Joseph, Priya, Vikram; places such as Pune, Kochi, Bengaluru). Example 2 shows the word in a different situation or with a different partner word, so that together they show how the word is really used (its usual partner words matter: "run an errand", "hold a grudge", "raise a concern"). |
| `f` | The exact form of the word that appears in **example 1**, when it is not `w` itself ("errands", "glanced", "looking into"). The app blanks this out of example 1 and asks the learner to type it, so it must appear there exactly once, and it must be the only natural answer for that gap. Leave `f` out when `w` itself appears. |
| `also` | Optional list of other answers that are equally right in that gap. Better: rewrite example 1 so that only the word fits. |
| `note` | Optional, 24 words at most: a usage warning the learner needs ("Informal.", "Usually negative.", "Takes 'about': concerned about.", "British: queue. American: line.", "Not the same as 'economical'."). Use it wherever an Indian speaker typically misuses the word. |
| `pr` | Optional: how to say it, syllables joined by `-`, the strong syllable in CAPITALS: `de-VEL-op`, `KAT-uh-gree`. Give it ONLY for words whose stress or sound Indian speakers often get wrong, and ONLY when you are certain. A wrong `pr` is worse than none. |

**Extra fields by list:**

- `work`: `lv`, one of `Easy`, `Medium`, `Hard` (from the sheet's `level`; correct it if it is clearly off). The examples sound like a senior engineer in a stand-up, a design review or an incident call.
- `slang`: `use`, one of `ok` (fine at work), `casual` (friends only), `avoid` (do not say at work). The learner needs these to **understand** younger colleagues, so the meaning must be current and exact; `note` can say where it comes from or what to say at work instead.
- `global` (Indian English to global English): `w` is the Indian form ("prepone"), `say` is what to say instead ("bring forward"), `m` is why (16 words at most: "Used only in India; others may not know it."), `wrong` is a natural full sentence that uses the Indian form, and `ex[0]` is **that same sentence corrected** (the app shows `wrong` and asks the learner to type the corrected sentence, so `ex[0]` must be the one obvious correction; put other equally right corrections in `alt: [...]`). `ex[1]` is a second sentence with the global form. Be fair: these forms are normal in India; say so in the set's tone, and never call them "wrong English". `f` is not used.
- `phrases`: `w` is the phrase as spoken, with its capital and end mark ("Give me a second."); a frame may end with "..." ("Could you walk me through ...?"). `m` says what the phrase does ("buys you a moment before you answer"). `f` is the part of the phrase that appears in example 1 (for a frame, the words before the "..."). Example 1 should be 4 to 12 words long, because the app asks the learner to rebuild it from word tiles.

## Quality bar

- **Exact meanings.** Check each word against what a good learner's dictionary says. For near-synonyms in one set, make the difference visible in the meanings and the examples.
- **Natural examples.** Read each one aloud. If a native-level speaker would not say it, rewrite it. No textbook sentences ("The boy is astute."), no explaining the word inside the example.
- **Our own words.** Do not copy dictionary definitions or example sentences from any dictionary or website. Write them yourself.
- **Simple language around the word.** The meaning and the rest of the example must be easier than the word being taught.
- **British spelling** (prioritise, colour), as taught in India; mention the American form in `note` only where it matters.
- No offensive, sexual or cruel examples. Slang entries stay clean; leave out any slang term that is vulgar or demeaning.

## Check your work

Run this on your file until its last line says "all good":

```
node /private/tmp/claude-501/-Users-vasu-www-madeeasy-core-admin-me/ef7490aa-a905-43b7-ba58-d67798b1a81f/scratchpad/vocab/trybank.js /abs/path/to/your-file.js
```

It checks the shape, the lengths, that `f` appears in example 1, that no meaning repeats in a set and that no word appears twice. It cannot check English. So after it passes, do a **blind pass**: go through your file gap by gap and ask "with only this sentence and the meaning, is this the one word I would type?" and "could a careful learner pick the wrong meaning among its neighbours?". Fix what fails, and re-run the tool.

## Your report

Finish with a short report (under 200 words): the file path, the tool's last line, the count of sets and words, what you dropped or added, and a list of the points you were unsure about (meanings that were hard to pin down, `pr` you left out, usage that differs between British, American and Indian English). Be honest about doubt: an editor reads it.
