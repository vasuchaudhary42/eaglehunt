# Strategy cards: how to review one

A strategy card stands on its topic page. The learner reads it before solving the problems under it, and again as revision. A developer with basic JavaScript must understand it without having seen the problems.

## The file
`node tools/dsa-cards.js out <folder>` writes one JSON file per topic: the topic, its `cards`, and for each card `problems` (what is under it, only for you to read) and `code` (the tested template shown on the card, only for you to read). Edit the text fields of the cards. Do not change the order of the cards, because `STRAT` stores their places; a new card goes at the end. One card teaches one method: when the steps need labels such as "Zigzag:" and "Lines:", think about splitting it. `node tools/dsa-cards.js check <folder>/<topic>.json` checks the form.

## The fields
- `n`: the name, a few plain words. Lessons quote names, so keep a name unless it is misleading, and report a change.
- `when`: how to recognise it in a problem text. Signals first ("sorted array, find a pair"), not only names of problems.
- `idea`: what we do and **why it is right**. 2 to 4 short sentences. This is the heart of the card.
- `ex`: one small input, the main steps with real values, and the output. Run it as code; every number must be true.
- `cx`: time and space, with the reason in a few words. Say what n (or V, E, k) is when it is not clear.
- `trap`: a mistake that really gives a wrong answer, a crash or a slow program. Prove it by running it. Say what happens.
- `steps`: 3 to 6 steps, enough to write the code from memory. Words first; short code pieces are fine when they are clearer. They must agree with `code` when there is one.

## Rules
Plain, simple English, short sentences (at most 28 words), common words. No Hindi. Our own words. Explain a hard word in the same sentence. No "simply", "just", "obviously", "trivial". Cards stay short: a field is at most about 60 words. Never use "he" or "she" for a player or a person; use "they" or "the other player".

## Marks out of 10
- 9 or 10: a reader who does not know the method can recognise it, knows why it works, and can write it from the steps.
- 8: one field is thin or unclear. 7 or less: a wrong fact, no reason, or only a list of problem names.
Give the mark before and after, honestly. A card you did not change keeps its mark. Say plainly what stays weak.

## Also report, do not change
- A problem that stands under the wrong card, with the better card.
- A card without problems, when a problem of the course fits it.
- A fault in the template code, the animation or the map of the topic.
