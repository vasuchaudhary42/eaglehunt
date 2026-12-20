# Brief: the second audit ("would you pay for this?")

You audit one part of "English for your career", an English course inside a personal study site
(repo `/Users/vasu/Downloads/dsa-handbook-app`, course folder `web/courses/english`). The learner is an
Indian software developer, about 28, who understands English and wants to speak and write with full
confidence. He studies on his phone and has told us: "I need content like data I paid for, not like content
available freely. Recheck every content and the reason behind it. If any content needs improvement, improve
it: only where it actually does, not just because I am asking. Remove, add or update anything."

Every part was already reviewed once, unit by unit, by a reviewer who rated it 9 or above. So this is NOT a
second copy-edit. You look for what a unit-by-unit review cannot see, and for what it missed:

1. **Wrong facts.** A meaning, form, pronunciation, stress, usage claim or rule that is not right in
   standard British English. This is the most important class: the learner will trust every line and has
   said he will never check it elsewhere. If you cannot stand behind a line, fix or remove it.
2. **Indian English leaking into model sentences.** "reach by ten", "revert back", "do the needful",
   "mail" for email, "doubt" for question, "out of station", "pass out" for graduate, "prepone", "today
   morning", "discuss about", stative verbs in -ing, missing articles. A model sentence must be one a good
   international speaker would say. (Where a line TEACHES against such a habit, it must be marked wrong.)
3. **Paid-quality test, item by item.** Would a professional pay for this item? Fail it when it is filler,
   when the example could be about anyone (no real situation in it), when two neighbours teach the same
   thing, when the explanation is vaguer than a dictionary, when a warning for Indian speakers is missing
   where a real trap exists. Fix by rewriting the item so that it carries a real working situation, or
   replace it, or remove it.
4. **Reason and order.** Every unit must have a reason the learner can read, and its items must be in an
   order that has a reason (most useful first, or easy to hard, or grouped by what they share). Where the
   order is arbitrary, reorder ONLY if your task says ids do not depend on position.
5. **Consistency across the course.** One spelling system for pronunciation (capitals = the strong
   syllable; uh = weak vowel; British, r not sounded after a vowel is fine either way but be consistent
   inside a unit); British spelling; the same word explained the same way wherever it appears; no
   contradiction with the grammar handbook (`js/grammar.js`) or the reference lists (`js/lists.js`).
6. **Gaps.** Something a learner would clearly expect in this unit and not find. Add it if the format
   and limits allow.

## How to work

- Read your whole part, every item. Do not sample.
- Keep a change log as you go (file named in your task): one line per change: `unit | item | what was wrong | what it is now`.
- Change only what is actually wrong, weak or missing. Do not rewrite for taste. Leave good items alone:
  "no change needed" is a valid and honest result for most items.
- Keep the format exactly; never rename an id; follow the limits the check tool enforces.
- Plain, warm, exact English. No Hindi. Never the em dash. Everything in our own words.
- Run the check tool named in your task until it passes.

## Your report (under 300 words)

How many items you read and how many you changed, by class (1 to 6 above); the five most important
changes with before and after; an honest rating out of 10 for the part before and after, by the paid-quality
test; what still holds it below 10; anything you saw that needs the editor (a format limit, a contradiction
with another part).
