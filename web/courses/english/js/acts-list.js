/* The Speaking units in the order the learner meets them, everywhere: Home, the list page, "Next unit", the unit numbers.
   Each group: name, note (first sentence shown, the rest behind "More"), units [id, what you will be able to do].
   The content of a unit stays in books.js and the acts files; check.js fails if a unit is missing here or listed twice. */
(function (root) {
  'use strict';
  const LIST = [
    { name: 'Start here', note: 'The seven you will use most. They work at a party, in the morning meeting and in an interview.', units: [
      ['sp-introduce', 'Say who you are, and ask a question back'],
      ['sp-small-talk', 'Start a short chat, and end it politely'],
      ['sp-standup', 'Say what is done, what is next and what you need'],
      ['sp-ask-help', 'Say what you tried, and ask one clear question'],
      ['sp-explain-bug', 'Say what is wrong so that anyone can help'],
      ['sp-estimate', 'Say how long it will take, and warn people early'],
      ['sp-about-you', 'Answer the first question of most interviews'],
    ] },
    { name: 'Everyday life', note: 'English away from the desk. Phone calls, food, doctors, friends and stories.', units: [
      ['sp-phone', 'Say why you are calling, and give a number clearly'],
      ['sp-eating-travel', 'Order food, check in, and fix a mistake politely'],
      ['sp-services', 'Say what is wrong, for how long, and ask what to do'],
      ['sp-thanks-sorry', 'Thank people, say sorry and say something nice'],
      ['sp-opinion', 'Say what you think, and why'],
      ['sp-tell-story', 'Tell a short story that people want to hear'],
    ] },
    { name: 'Meetings and calls', note: 'The moments of a call, in the order you meet them. You can use one of them in your next meeting.', units: [
      ['sp-join-start', 'Check the sound, and say what the call is for'],
      ['sp-interrupt', 'Get in politely, and finish your point'],
      ['sp-not-caught', 'Ask again for only the part you missed'],
      ['sp-buy-time', 'Take a moment, and say what you know'],
      ['sp-summarise', 'Say who will do what, and by when'],
      ['sp-client-call', 'Be honest about a date, and offer something'],
    ] },
    { name: 'Daily work', note: 'The harder talks at work. First the ones that come up often, then the ones about your future.', units: [
      ['sp-say-no', 'Say no clearly, and offer another way'],
      ['sp-disagree', 'Say your worry, and stay friendly'],
      ['sp-bad-news', 'Say what happened first, then what you are doing'],
      ['sp-handover', 'Say what to do while you are away'],
      ['sp-review-give', 'Say what is good, and what has to change'],
      ['sp-review-take', 'Listen, say it back, and say what you will change'],
      ['sp-give-feedback', 'Say what you saw, and ask for one change'],
      ['sp-one-to-one', 'Bring good news, a problem and a question'],
      ['sp-ask-raise', 'Give one result, then ask in one sentence'],
      ['sp-demo', 'Start with the problem, and show where to look'],
    ] },
    { name: 'Interviews: your story', note: 'Questions about you that come up in many interviews. Prepare your own answers once, and use them again.', units: [
      ['sp-project', 'Say the problem, your part and the result'],
      ['sp-why-leave', 'Give a true reason, and blame nobody'],
      ['sp-why-us', 'Name one real thing you know about them'],
      ['sp-five-years', 'Name the work you want, not a title'],
      ['sp-strengths', 'Name one strength, and tell a short story'],
      ['sp-why-hire', 'Start with what they need, then your proof'],
      ['sp-weakness', 'Name a real one, and what you do now'],
      ['sp-hard-problem', 'Say what you tried, what you found and how it ended'],
      ['sp-conflict-failure', 'Be fair to the other person, and own your mistake'],
      ['sp-leadership', 'Show how you started something and helped others join'],
    ] },
    { name: 'Interviews: the hard moments', note: 'The moments you cannot prepare word for word. They go from the first hello to pay and your own questions.', units: [
      ['sp-open-close', 'Start warmly, and ask what happens next'],
      ['sp-clarify', 'Ask politely, and say the question back'],
      ['sp-dont-know', 'Be honest, and say your best guess'],
      ['sp-explain-tech', 'Use a comparison from daily life'],
      ['sp-think-aloud', 'Say your plan before you write code'],
      ['sp-system-design', 'Ask first, start simple, and say what it costs'],
      ['sp-design-deep', 'Lead the talk, do the numbers and name the risk'],
      ['sp-salary', 'Ask for their range, then give yours'],
      ['sp-offer-senior', 'Ask for one exact change, politely'],
      ['sp-your-questions', 'Ask about something they said'],
    ] },
  ];
  if (root.EN) root.EN.ACT_LIST = LIST;
  if (typeof module !== 'undefined') module.exports = LIST;
})(typeof self !== 'undefined' ? self : globalThis);
