// Time lines for the tense patterns of the daily lessons, keyed by the day's pattern id. The pattern step shows one
// under the sentence blocks: an action as a point, a span, a habit (dots) or a link to now (EN.anim.time).
// Positions run from -4 (far past) through 0 (now) to 4 (far future). Rules: EN.checkAnim (2 to 5 frames, 1 to 4 marks,
// 2 labels at most). Every sentence uses only what is taught by that day, and comes from that day's story.
(function (root) {
  'use strict';
  const T = {
    // Week 1, day 5: present simple
    'he-works': { kind: 'time', frames: [
      { tab: 'Every day', say: 'He fixes two or three bugs a day.', note: 'A habit: it happens again and again, before now, now and after now. After he or she, the verb takes -s: fixes.', marks: [{ k: 'many', from: -4, to: 4, label: 'every day' }] },
      { tab: 'Always true', say: 'Kavita manages the backend team.', note: 'A fact about her job. It was true last month and it is true next month: manages.', marks: [{ k: 'span', from: -4, to: 4, label: 'true for a long time' }] },
      { tab: 'Evenings', say: 'Every evening he updates the status of his tasks.', note: 'Words like "every evening" say it is a habit. The plain verb fits, with -s for he: updates.', marks: [{ k: 'many', from: -3, to: 3, label: 'every evening' }] },
    ] },
    // Week 2, day 11: "I work" or "I'm working"
    'now-or-always': { kind: 'time', frames: [
      { tab: 'Usually', say: 'Vikram usually works on the search page.', note: 'His normal job, true week after week. The dots are his usual days: works.', marks: [{ k: 'many', from: -4, to: 4, label: 'usually' }] },
      { tab: 'This week', say: 'Currently he is working on the payment page with Kavita.', note: 'Going on around now, for a short time, and then it stops: is working.', marks: [{ k: 'span', from: -1, to: 1, label: 'this week only' }] },
      { tab: 'Both', say: 'He usually works on search. Currently he is working on the payment page.', note: 'The dots are his normal weeks; the bar is this week. The two forms sit side by side.', marks: [{ k: 'many', from: -4, to: 4 }, { k: 'span', from: -1, to: 1, label: 'right now' }] },
    ] },
    // Week 2, day 12: know, need, want
    'know-not-ing': { kind: 'time', frames: [
      { tab: 'Doing', say: "This week I'm working on the payment form with Kavita.", note: 'An action going on now: am working. It has a start and an end.', marks: [{ k: 'span', from: -1, to: 1, label: 'working on it' }] },
      { tab: 'Knowing', say: 'I know the reason for two of them.', note: 'know is a state, not an action. Even right now, say "I know", never "I am knowing".', marks: [{ k: 'span', from: -2, to: 3, label: 'I know' }] },
      { tab: 'Needing', say: 'I need thirty minutes with Varsha.', note: 'need, want, have and understand work the same way: the plain verb, even about now.', marks: [{ k: 'span', from: -1, to: 2, label: 'I need it' }] },
    ] },
    // Week 4, day 19: the past with -ed
    'past-ed': { kind: 'time', frames: [
      { tab: 'Yesterday', say: 'Yesterday Tarun changed the value in the config file.', note: 'A finished action at a past time. It is over, and the time is over: changed.', marks: [{ k: 'point', at: -2, label: 'yesterday' }] },
      { tab: 'Afternoon', say: 'I tested the payment page the whole afternoon.', note: 'A past action can take time too. It still ended before now, so the verb takes -ed.', marks: [{ k: 'span', from: -3, to: -2, label: 'the whole afternoon' }] },
      { tab: 'In order', say: 'We deployed the fix to the test server at five.', note: 'A finished action with a clock time. Then: "I closed the third bug." Tell finished actions in the order they happened.', marks: [{ k: 'point', at: -3, label: 'deployed at five' }, { k: 'point', at: -2, label: 'closed the bug' }] },
    ] },
    // Week 4, day 20: was, were
    'was-were': { kind: 'time', frames: [
      { tab: 'Was', say: 'The reason was only a wrong value in a config file.', note: 'How something was at a past time. Tarun changed the value, so this is over: was.', marks: [{ k: 'span', from: -4, to: -2, label: 'until Monday' }] },
      { tab: 'Were', say: 'Were you worried?', note: 'A feeling at a past time, over now. "you" takes were, and it comes first to ask.', marks: [{ k: 'span', from: -3, to: -2, label: 'before the fix' }] },
      { tab: 'Then, now', say: 'The fix was small.', note: 'Looking back from the review: was. The same thing about now takes is: "The fix is small."', marks: [{ k: 'point', at: -2, label: 'Monday' }] },
    ] },
    // Week 4, day 21: went, found, sent
    'past-forms-1': { kind: 'time', frames: [
      { tab: 'Went', say: "Last Wednesday I went to Tarun's desk.", note: 'The same finished point on the line. Only the form is new: go becomes went.', marks: [{ k: 'point', at: -3, label: 'last Wednesday' }] },
      { tab: 'Found', say: 'We read the config together and found the cause.', note: 'Two finished actions: read, then found. Each verb has its own past form, so learn them in pairs.', marks: [{ k: 'point', at: -2, label: 'read' }, { k: 'point', at: -1, label: 'found' }] },
    ] },
    // Week 4, day 23: didn't + the plain verb
    'did-not': { kind: 'time', frames: [
      { tab: 'Did', say: 'I changed the Pay button on Thursday evening.', note: 'A finished action at a finished time. The verb shows the past: changed.', marks: [{ k: 'point', at: -2, label: 'Thursday evening' }] },
      { tab: "Didn't", say: "I didn't run the full tests.", note: 'The same evening, but no test run: the bar is empty. "didn\'t" shows the past, so the verb is plain: run.', marks: [{ k: 'span', from: -2, to: -1, label: 'no tests' }] },
      { tab: 'Both', say: 'Then I left at seven.', note: 'What happened takes the past form: changed, left. What did not happen takes "didn\'t" and the plain verb.', marks: [{ k: 'point', at: -3, label: 'changed' }, { k: 'point', at: -1, label: 'left at seven' }] },
    ] },
    // Week 4, day 24: did-questions
    'did-ask': { kind: 'time', frames: [
      { tab: 'Did...?', say: 'Did anyone review it?', note: 'Asking if something happened in a finished time. "Did" comes first, and the verb is plain: review.', marks: [{ k: 'span', from: -3, to: -1, label: 'before the demo' }] },
      { tab: 'When...?', say: 'When did you push it?', note: 'Asking for the point on the line. Question word, then did, then you, then the plain verb: push.', marks: [{ k: 'point', at: -2, label: 'when?' }] },
      { tab: 'What...?', say: 'What did Sam see?', note: 'Asking what happened at a point we know. The answer brings the past form back: he saw a blank page.', marks: [{ k: 'point', at: -1, label: 'the demo' }] },
    ] },
    // Week 7, day 37: will or going to
    'will-going': { kind: 'time', frames: [
      { tab: 'Planned', say: "We're going to add it in April.", note: 'going to: the plan was made before now. The arrow runs from that plan to April.', marks: [{ k: 'point', at: -1, label: 'plan made' }, { k: 'link', from: -1, to: 3 }, { k: 'point', at: 3, label: 'April' }] },
      { tab: 'Decided now', say: "I'll send them this evening.", note: "I'll: decided as you speak, with no plan before. Use it for offers and promises.", marks: [{ k: 'point', at: 0, label: 'I decide' }, { k: 'point', at: 1, label: 'this evening' }] },
    ] },
    // Week 7, day 39: "I'm meeting" for fixed plans
    'plan-ing': { kind: 'time', frames: [
      { tab: 'In the diary', say: "I'm calling Zoya at eleven today.", note: 'Already arranged, with a time: I am calling. The plan is fixed, and the call is ahead.', marks: [{ k: 'point', at: -1, label: 'arranged' }, { k: 'link', from: -1, to: 1 }, { k: 'point', at: 1, label: 'eleven today' }] },
      { tab: 'A date', say: "We're releasing to production on the twenty-eighth.", note: 'A plan with a date and other people in it: the same form, are releasing.', marks: [{ k: 'point', at: -2, label: 'agreed' }, { k: 'link', from: -2, to: 3 }, { k: 'point', at: 3, label: 'the 28th' }] },
      { tab: 'Not planned', say: "I'll send you an invite.", note: 'No arrangement, only a decision as you speak: will.', marks: [{ k: 'point', at: 1, label: 'decided now' }] },
    ] },
    // Week 8, day 48: the whole first stage in one introduction
    'stage-story': { kind: 'time', frames: [
      { tab: 'Joined', say: 'I joined this team two months ago.', note: 'One finished moment: joined. "ago" counts back from now.', marks: [{ k: 'point', at: -3, label: 'two months ago' }] },
      { tab: 'Usually', say: 'I work on the search page.', note: 'My normal job, true week after week: the plain verb.', marks: [{ k: 'many', from: -2, to: 4, label: 'my job' }] },
      { tab: 'Right now', say: 'Right now I am checking the new filters.', note: 'Going on around now: am checking.', marks: [{ k: 'span', from: -1, to: 1, label: 'right now' }] },
      { tab: 'Next month', say: "Next month I'm going to build the map view.", note: 'A plan made already: going to. Four times, four forms, one short introduction.', marks: [{ k: 'link', from: 0, to: 3 }, { k: 'point', at: 3, label: 'next month' }] },
    ] },
    // Week 9, day 49: have done or did
    'have-or-did': { kind: 'time', frames: [
      { tab: 'Done, so', say: "I've built the search page.", note: 'Done before now, and the result is here now. No time is said, so: have built.', marks: [{ k: 'point', at: -3, label: 'built it' }, { k: 'link', from: -3, to: 0, label: 'still here' }] },
      { tab: 'When', say: 'I fixed three bugs there in my first month.', note: 'Say when, and the link to now breaks. A finished time takes the plain past: fixed.', marks: [{ k: 'point', at: -3, label: 'my first month' }] },
      { tab: 'Ask', say: 'What have you built here, Vikram?', note: 'Asking about life up to now, with no time named: What have you built?', marks: [{ k: 'span', from: -4, to: 0, label: 'up to now' }] },
    ] },
    // Week 9, day 50: ever, never, already, yet, just
    'have-ask': { kind: 'time', frames: [
      { tab: 'Ever', say: 'Have you ever built a map view?', note: '"ever" means at any time in your life up to now. The bar runs from the far past to now.', marks: [{ k: 'span', from: -4, to: 0, label: 'any time up to now' }] },
      { tab: 'Just', say: "I've just begun work on ours.", note: '"just" puts the point very close to now.', marks: [{ k: 'point', at: -1, label: 'just now' }, { k: 'link', from: -1, to: 0 }] },
      { tab: 'Already', say: "I've already read its guide twice.", note: 'Two readings, both before now, and sooner than you might expect: already.', marks: [{ k: 'point', at: -3, label: 'once' }, { k: 'point', at: -1, label: 'twice' }, { k: 'link', from: -1, to: 0 }] },
    ] },
    // Week 9, day 51: for and since
    'for-since': { kind: 'time', frames: [
      { tab: 'For', say: "I've worked in software for four years.", note: 'for + a length of time. The bar runs up to now, so: have worked.', marks: [{ k: 'span', from: -4, to: 0, label: 'four years' }] },
      { tab: 'Since', say: "I've been here since January.", note: 'since + the start point. Count from January up to now.', marks: [{ k: 'point', at: -2, label: 'January' }, { k: 'span', from: -2, to: 0 }] },
      { tab: 'A moment', say: 'I joined in January.', note: 'Only the start, as one finished moment: joined. No bar, so no "have".', marks: [{ k: 'point', at: -2, label: 'January' }] },
    ] },
    // Week 9, day 53: have been doing
    'been-doing': { kind: 'time', frames: [
      { tab: 'Waiting', say: "I've been waiting for the access since nine.", note: 'Started in the past and still going on: have been waiting. The bar touches now.', marks: [{ k: 'point', at: -2, label: 'nine' }, { k: 'span', from: -2, to: 0, label: 'still waiting' }] },
      { tab: 'Lately', say: "Lately I've been working on the map view.", note: 'An activity of the last weeks, not finished yet: have been working.', marks: [{ k: 'span', from: -3, to: 0, label: 'lately' }] },
      { tab: 'A state', say: "I've known Vivian for ten years.", note: 'know is a state, so it never takes -ing: have known, not have been knowing.', marks: [{ k: 'span', from: -4, to: 0, label: 'ten years' }] },
    ] },
    // Week 9, day 54: done, or been doing?
    'been-doing-mix': { kind: 'time', frames: [
      { tab: 'How many', say: "I've read four of the documents.", note: 'A number of things finished: have read. Count the dots.', marks: [{ k: 'many', from: -3, to: 0, label: 'four done' }] },
      { tab: 'How long', say: "I've been reading documents all week.", note: 'A length of time spent: have been reading. Measure the bar.', marks: [{ k: 'span', from: -3, to: 0, label: 'all week' }] },
    ] },
    // Week 10, day 55: was doing when
    'was-doing': { kind: 'time', frames: [
      { tab: 'Going on', say: 'I was testing the map view.', note: 'Going on at a past moment: was testing. It started before that moment and went on after it.', marks: [{ k: 'span', from: -4, to: -1, label: 'testing' }] },
      { tab: 'Then', say: 'I was moving the map when the list changed.', note: 'The long action is the bar; the short one breaks into it: was moving, then changed.', marks: [{ k: 'span', from: -3, to: -1, label: 'moving the map' }, { k: 'point', at: -2, label: 'the list changed' }] },
      { tab: 'While', say: 'While he was zooming in slowly, nothing went wrong.', note: '"while" opens the long action. The plain past tells what did or did not happen in it.', marks: [{ k: 'span', from: -3, to: -1, label: 'zooming in' }] },
    ] },
    // Week 10, day 56: what were you doing?
    'was-doing-mix': { kind: 'time', frames: [
      { tab: 'Ask', say: 'What were you doing when the list changed?', note: 'Ask about the bar around a past moment: What were you doing?', marks: [{ k: 'span', from: -3, to: -1, label: 'what were you doing' }, { k: 'point', at: -2, label: 'list changed' }] },
      { tab: 'Answer', say: 'I was dragging it with one finger.', note: 'Answer with the same form: was dragging. The short event can stay unsaid.', marks: [{ k: 'span', from: -3, to: -1, label: 'dragging' }] },
    ] },
    // Week 16, day 95: four times in one answer
    'stage2-time': { kind: 'time', frames: [
      { tab: 'Joined', say: 'I joined the team in January.', note: 'A finished moment with a time: joined.', marks: [{ k: 'point', at: -4, label: 'January' }] },
      { tab: 'Since April', say: "I've been building the map view since April.", note: 'Started in April and still going on: have been building.', marks: [{ k: 'span', from: -3, to: 0, label: 'since April' }] },
      { tab: 'While', say: 'While we were testing it, Vidya found a bug.', note: 'A bar in the past, and a point inside it: were testing, found.', marks: [{ k: 'span', from: -3, to: -1, label: 'testing' }, { k: 'point', at: -2, label: 'found a bug' }] },
      { tab: 'Was added', say: 'The cache was added in May.', note: 'A finished action, told from the thing it happened to: was added.', marks: [{ k: 'point', at: -1, label: 'May' }] },
    ] },
    // Week 20, day 115: had done
    'story-had': { kind: 'time', frames: [
      { tab: 'Two pasts', say: 'By the time I looked, she had already written a report.', note: 'Two past moments. The earlier one takes had: had written. The later one is plain: looked.', marks: [{ k: 'point', at: -3, label: 'had written' }, { k: 'link', from: -3, to: -1 }, { k: 'point', at: -1, label: 'I looked' }] },
      { tab: 'Before', say: 'I had practised it three times on the bus.', note: 'Practice before another past moment, the interview: had practised.', marks: [{ k: 'many', from: -4, to: -2, label: 'practised' }, { k: 'point', at: -1, label: 'the interview' }] },
      { tab: 'In order', say: 'Vidya wrote a report, and then I looked.', note: 'Told in order with "and then", the plain past is enough. had helps when you tell it backwards.', marks: [{ k: 'point', at: -3, label: 'wrote' }, { k: 'point', at: -1, label: 'looked' }] },
    ] },
    // Week 20, day 116: had you, hadn't
    'story-had-mix': { kind: 'time', frames: [
      { tab: 'Had', say: 'We had tested the map view for a week.', note: 'A week of tests before the release night: had tested.', marks: [{ k: 'span', from: -4, to: -2, label: 'a week of tests' }, { k: 'point', at: -1, label: 'release night' }] },
      { tab: "Hadn't", say: "We hadn't tested it on old phone browsers.", note: 'Something missing before that night: hadn\'t tested. It explains what went wrong.', marks: [{ k: 'point', at: -1, label: 'release night' }] },
      { tab: 'Ask', say: 'Had you planned the roll-back before that night?', note: 'Ask about the time before a past moment: Had you planned?', marks: [{ k: 'point', at: -3, label: 'a plan?' }, { k: 'link', from: -3, to: -1 }, { k: 'point', at: -1, label: 'that night' }] },
    ] },
    // Week 20, day 119: used to
    'used-to': { kind: 'time', frames: [
      { tab: 'Used to', say: 'At the agency I used to build small sites alone.', note: 'A past habit that has stopped. The dots end before now: used to build.', marks: [{ k: 'many', from: -4, to: -2, label: 'at the agency' }] },
      { tab: 'Now', say: 'Now I work on one big product with a team.', note: 'The habit of today takes the plain verb: I work.', marks: [{ k: 'many', from: -1, to: 4, label: 'now' }] },
      { tab: 'Then and now', say: "I didn't use to write tests, but now I do.", note: 'No dots back then, dots now. "didn\'t use to" has no -d.', marks: [{ k: 'span', from: -4, to: -2, label: 'no tests then' }, { k: 'many', from: -1, to: 4, label: 'tests now' }] },
    ] },
  };
  if (typeof module !== 'undefined') module.exports = T; else root.EN = Object.assign(root.EN || {}, { TIMELINES: T });
})(typeof self !== 'undefined' ? self : globalThis);
