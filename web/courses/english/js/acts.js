/* The interactive part of a Speaking unit: Try, Learn, Build, Talk, Repeat (viewAct in app.js).
   The order here is the order Home suggests them in: everyday talk first.
   One act, keyed by the unit's id in books.js:
     scene, ask     where the learner is, and the question
     try            three openings: s what you say, r the reply, w why; ok on the one that works
     learn          j the job of a sentence, o two versions, a the better one, w why
     jobs           a label for each built line, when they are not the same as learn's
     sets           name, who (the other person), lines with gaps {0} {1}, ex (an example for each gap)
     talk           they, cue, say: a line number, a list of line numbers, or a sentence of its own
     checks, time, use   the end: three honest ticks, how long it takes, where to use it */
(function (root) {
  'use strict';
  const ACTS = {
    'sp-introduce': {
      scene: 'You are at a party. You know only Rohan, whose house it is. A woman is standing next to you.', ask: 'How do you start?',
      try: [
        { s: 'Myself Vikram.', r: 'Sorry? Oh, your name is Vikram?', w: '"Myself Vikram" is an Indian habit. Say "I\'m Vikram".' },
        { s: 'Hi, I\'m Vikram. I work with Rohan. How do you know him?', r: 'Hi Vikram, I\'m Emma. We went to college together.', w: 'Your name, one fact and a question. Now she can answer easily.', ok: 1 },
        { s: 'Hello. What is your good name?', r: 'My good name? Er, I\'m Emma.', w: '"Good name" is an Indian habit. People from other countries may not know it. Start with your own name.' },
      ],
      learn: [
        { j: 'Your name', o: ['Hi, I\'m Vikram.', 'Hi, myself Vikram.'], a: 0, w: 'Use "I\'m" and your name. Say the name slowly.' },
        { j: 'One fact', o: ['I am basically from Nagpur, staying in Pune since 2015.', 'I work with Rohan.'], a: 1, w: 'One short fact that fits the place is enough. Also, "staying in Pune since 2015" is an Indian habit. Say "I\'ve lived in Pune since 2015".' },
        { j: 'A question', o: ['How do you know Rohan?', 'Do you know Rohan?'], a: 0, w: 'Both are correct. But "how" gives them something to tell you. "Do you" can end with just "yes".' },
        { j: 'Their name', o: ['Nice.', 'Good to meet you, Emma.'], a: 1, w: 'It sounds warm. Saying the name also helps you remember it.' },
      ],
      sets: [
        { name: 'At a party', who: 'Emma', lines: ['Hi, I\'m {0}.', 'I {1}.', 'How do you know {2}?', 'Good to meet you, Emma.'], ex: ['Vikram', 'work with Rohan', 'Rohan'],
          talk: [
            { they: 'Hi! I don\'t think we\'ve met.', cue: 'Say your name and one fact.', say: [0, 1] },
            { they: 'Nice! I\'m Emma.', cue: 'Ask how she knows the person whose party it is.', say: 2 },
            { they: 'We were at college together. Sorry, what was your name again?', cue: 'A surprise! Say your name again.', say: 'It\'s {0}.' },
            { they: 'Got it. Well, I\'m going to get some food. See you later!', cue: 'Say something warm, with her name.', say: 3 },
          ] },
        { name: 'At work', who: 'Daniel', lines: ['Hi, I\'m {0}.', 'I {1}.', 'How long have you been {2}?', 'Good to meet you, Daniel.'], ex: ['Vikram', 'work on the app team', 'in this office'],
          talk: [
            { they: 'Hi! I don\'t think we\'ve met.', cue: 'Say your name and one fact.', say: [0, 1] },
            { they: 'Oh, nice. I\'m Daniel. I\'m new here.', cue: 'Ask him a question.', say: 2 },
            { they: 'Only two weeks. Sorry, what was your name again?', cue: 'A surprise! Say your name again.', say: 'It\'s {0}.' },
            { they: 'Thanks. I have a meeting now. See you around!', cue: 'Say something warm, with his name.', say: 3 },
          ] },
      ],
      checks: ['I said "I\'m" and my name.', 'I gave one short fact.', 'I asked a question.'], time: '10 to 20 seconds', use: 'Use it with the next new person you meet.',
    },
    'sp-small-talk': {
      scene: 'You are making coffee at work. Daniel, from the London office, walks in and says: "Hi! How are you?"', ask: 'What do you say?',
      try: [
        { s: 'I\'m fine.', r: 'Good. (He looks at his phone.)', w: 'This is correct English, but it ends the chat.' },
        { s: 'Good, thanks. Are you married?', r: 'Er, yes. Why?', w: 'This is too personal for a first chat. Ask about the city, the food or the weekend.' },
        { s: 'Good, thanks. Busy week! How do you like Pune?', r: 'I love it! The food is great. The traffic, not so much.', w: 'A short answer, one detail and a question. Now he can talk.', ok: 1 },
      ],
      learn: [
        { j: 'Answer, with one detail', o: ['Good, thanks. I was at my sister\'s on Sunday.', 'Fine.'], a: 0, w: 'The detail gives them something to ask about.' },
        { j: 'Ask an open question', o: ['Did you have a good weekend?', 'What did you do at the weekend?'], a: 1, w: 'Both are correct. But "what" gets a story, and "did you" can get just "yes".' },
        { j: 'Show interest', o: ['Okay.', 'Oh, nice. What was it like?'], a: 1, w: 'A short question about their answer keeps the talk going.' },
        { j: 'Leave politely', o: ['Anyway, I\'d better go. Good talking to you.', 'Okay, bye.'], a: 0, w: 'Both are correct. But "Okay, bye" can sound sudden after a chat. "Anyway" shows that you are about to go, and the last sentence is friendly.' },
      ],
      sets: [
        { name: 'At work', who: 'Daniel', lines: ['Good, thanks. {0}.', 'What did you do {1}?', 'Oh, nice. What was it like?', 'Anyway, I\'d better {2}. Good talking to you.'], ex: ['I was at my sister\'s on Sunday', 'at the weekend', 'get back to work'] },
        { name: 'With a neighbour', who: 'Anita', lines: ['Good, thanks. {0}.', 'What did you do {1}?', 'Oh, nice. What was it like?', 'Anyway, I\'d better {2}. Good talking to you.'], ex: ['We were at my sister\'s on Sunday', 'in the holidays', 'go and make dinner'] },
      ],
      talk: [
        { they: 'Hi! How are you?', cue: 'Answer, and add one detail.', say: 0 },
        { they: 'Ah, I see. I\'m good, thanks.', cue: 'Ask an open question.', say: 1 },
        { they: 'I tried a new restaurant with my family.', cue: 'Show interest. Ask one more question.', say: 2 },
        { they: 'Really good, but very spicy! Do you like spicy food?', cue: 'A surprise! Give a short answer.', say: 'Yes, but not too spicy!' },
        { they: 'Ha! I\'ll remember that.', cue: 'Leave politely. Give a reason.', say: 3 },
      ],
      checks: ['I gave one detail, not just "fine".', 'I asked a "what" or "how" question.', 'I gave a reason before I left.'], time: '15 to 25 seconds', use: 'Try it with a colleague or a neighbour this week.',
    },
    'sp-standup': {
      scene: 'It is the morning meeting. Everyone gets 30 seconds. Emma says: "You\'re first."', ask: 'What do you say?',
      try: [
        { s: 'I am working on the same ticket only.', r: 'OK. So what is new?', w: 'She does not hear what changed. Also, "only" at the end like this is an Indian habit. Say "I\'m still on the same ticket".' },
        { s: 'Yesterday I finished the search page. It\'s live now.', r: 'Great, thanks. And today?', w: 'One finished thing, and where it is now. She has nothing to ask about it.', ok: 1 },
        { s: 'I had some meetings, and then I looked into some issues.', r: 'OK. Did you finish anything?', w: 'She cannot hear any result. Name one thing you finished.' },
      ],
      learn: [
        { j: 'What you finished', o: ['Yesterday I have finished the report page.', 'Yesterday I finished the report page.'], a: 1, w: 'With "yesterday", use the simple past: "I finished".' },
        { j: 'Where it is now', o: ['It\'s ready for testing.', 'It\'s almost done.'], a: 0, w: '"Almost done" can mean an hour or a week. Say where it is.' },
        { j: 'What you are doing today', o: ['Today I\'m adding the download button.', 'Today I will try to do some work on it.'], a: 0, w: 'Name one thing that people will be able to see.' },
        { j: 'What you need', o: ['I\'m blocked.', 'I need the new design. Yuki, can you help me today?'], a: 1, w: '"I\'m blocked" is correct, but it is not enough alone. Say what you need, who can help, and when.' },
      ],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['Yesterday I finished {0}.', 'It\'s {1}.', 'Today I\'m {2}.', 'I need {3}. {4}, can you help me today?'], ex: ['the report page', 'ready for testing', 'adding the download button', 'the new design', 'Yuki'] },
        { name: 'At home, before a trip', who: 'Meera', lines: ['Yesterday I finished {0}.', 'It\'s {1}.', 'Today I\'m {2}.', 'I need {3}. {4}, can you send it to me today?'], ex: ['the packing', 'all by the door', 'booking the taxi', 'your ticket', 'Meera'] },
      ],
      talk: [
        { they: 'Good morning! What did you finish yesterday?', cue: 'Name one finished thing.', say: 0 },
        { they: 'Good. Where is it now?', cue: 'Say where it is.', say: 1 },
        { they: 'And what are you doing today?', cue: 'Name one thing.', say: 2 },
        { they: 'Do you need anything?', cue: 'Say what you need, and who can help.', say: 3 },
        { they: 'OK. What time do you need it?', cue: 'A surprise! Give a time.', say: 'By four o\'clock, please.' },
      ],
      checks: ['I said "Yesterday I finished", not "Yesterday I have finished".', 'I said where it is now.', 'I said what I need, and from whom.'], time: '15 to 30 seconds', use: 'Use it in your next morning meeting.',
    },
    'sp-ask-help': {
      scene: 'You are stuck. Photos will not upload from an iPhone. Yuki knows this system best, but she is busy.', ask: 'What do you say to her?',
      try: [
        { s: 'Hi Yuki, are you free?', r: 'Not really. What is it about?', w: 'She does not know the topic or how long it will take. So she has to ask you.' },
        { s: 'Yuki, do you have ten minutes? It\'s about the photo upload.', r: 'I have a call at half past. Go ahead.', w: 'She knows the time and the topic, so it is easy to say yes.', ok: 1 },
        { s: 'Sorry to disturb you. I have a doubt.', r: 'A doubt about what?', w: 'She still does not know the topic. Also, say "a question". Outside India, "a doubt" often means you think something is wrong.' },
      ],
      learn: [
        { j: 'Time and topic', o: ['Do you have ten minutes? It\'s about the photo upload.', 'Can you help me with something?'], a: 0, w: 'Both are correct. But a busy person wants to know how long it will take, and what it is about.' },
        { j: 'What you want to do', o: ['Actually, it is not happening since morning.', 'I\'m trying to upload large photos from an iPhone.'], a: 1, w: 'One short sentence about your goal is enough. Also, "it is not happening since morning" is an Indian habit. Say "It hasn\'t worked since this morning".' },
        { j: 'What you tried', o: ['I\'ve tried everything.', 'I\'ve tried a smaller photo, but it still fails.'], a: 1, w: 'Name one thing you tried, and say what happened.' },
        { j: 'Your question', o: ['Is there a size limit somewhere?', 'Please tell me what to do.'], a: 0, w: 'Ask one exact question. She can answer it quickly.' },
      ],
      sets: [
        { name: 'At work', who: 'Yuki', lines: ['Do you have {0} minutes? It\'s about {1}.', 'I\'m trying to {2}.', 'I\'ve tried {3}, but {4}.', 'My question is: {5}?'], ex: ['ten', 'the login page', 'make the login page faster', 'a smaller image', 'it\'s still slow', 'should I look at the server next'] },
        { name: 'At home', who: 'Rohan', lines: ['Do you have {0} minutes? It\'s about {1}.', 'I\'m trying to {2}.', 'I\'ve tried {3}, but {4}.', 'My question is: {5}?'], ex: ['five', 'my wifi', 'connect my new phone', 'turning the router off and on', 'it still doesn\'t connect', 'should I call the company'] },
      ],
      talk: [
        { they: 'Hi! I\'m in the middle of something. What is it?', cue: 'Ask for time, and say the topic.', say: 0 },
        { they: 'OK, just let me finish this. Right, what are you trying to do?', cue: 'Say what you want to do.', say: 1 },
        { they: 'I see. What have you tried so far?', cue: 'Say what you tried, and what happened.', say: 2 },
        { they: 'OK. So what is your question?', cue: 'Ask your exact question.', say: 3 },
        { they: 'Let me check. Can I tell you after lunch?', cue: 'A surprise! Agree, and say thank you.', say: 'Sure, after lunch is fine. Thanks for your help.' },
      ],
      checks: ['I said how many minutes I need, and the topic.', 'I named one thing I tried.', 'I asked one exact question.'], time: '15 to 30 seconds', use: 'Use it the next time you are stuck. Start with the time and the topic.',
    },
    'sp-explain-bug': {
      scene: 'The payment page has a problem. Daniel can fix it, but he has not seen it.', ask: 'What do you tell him?',
      try: [
        { s: 'When I pay by card, I get an error. UPI is fine.', r: 'OK, so it\'s only cards. Let me look.', w: 'He knows what fails and what still works. He can start now.', ok: 1 },
        { s: 'The payment is not working.', r: 'Not working how? For everyone?', w: 'He has to ask you many questions before he can start.' },
        { s: 'Actually, some users are facing some issue.', r: 'Which users? What issue?', w: 'You said "some" twice. He still knows nothing.' },
      ],
      learn: [
        { j: 'What happens', o: ['The total is coming wrong.', 'The total shows zero.'], a: 1, w: 'Say exactly what you see. "Is coming wrong" is an Indian habit.' },
        { j: 'What should happen', o: ['It should show 500 rupees.', 'It should be proper.'], a: 0, w: 'Give the right result, so he can compare.' },
        { j: 'When it happens', o: ['It happens when I use a coupon.', 'It happens sometimes.'], a: 0, w: 'Now he can try it himself and see it.' },
        { j: 'What you think', o: ['It\'s a server problem.', 'I think it\'s the new update, but I\'m not sure.'], a: 1, w: 'If you are guessing, say "I think". A wrong fact can cost him hours.' },
      ],
      sets: [
        { name: 'At work', who: 'Daniel', lines: ['{0}.', 'It should {1}.', 'It happens when {2}.', 'I think it\'s {3}, but I\'m not sure.'], ex: ['The total shows zero', 'show 500 rupees', 'I use a coupon', 'the new update'] },
        { name: 'At home, to a repair person', who: 'Ramesh', lines: ['{0}.', 'It should {1}.', 'It happens when {2}.', 'I think it\'s {3}, but I\'m not sure.'], ex: ['The fridge makes a loud noise', 'be quiet', 'I close the door', 'the fan'] },
      ],
      talk: [
        { they: 'Hi. What\'s the problem?', cue: 'Say exactly what happens.', say: 0 },
        { they: 'OK. And what should it do?', cue: 'Say the right result.', say: 1 },
        { they: 'When does it happen?', cue: 'Say when it happens.', say: 2 },
        { they: 'I see. Do you know why?', cue: 'Say what you think. Show that it is a guess.', say: 3 },
        { they: 'Thanks, that helps. When did it start?', cue: 'A surprise! Give a day.', say: 'It started yesterday morning.' },
      ],
      checks: ['I said exactly what happens.', 'I said what should happen.', 'I said "I think" for my guess.'], time: '15 to 25 seconds', use: 'Use it the next time something breaks, at work or at home.',
    },
    'sp-estimate': {
      scene: 'Emma needs a new page for a customer. You need about four days. She asks: "How long will it take?"', ask: 'What do you say?',
      try: [
        { s: 'I will try to do it by Friday.', r: 'So, is that a yes?', w: '"I will try" is not a promise. She cannot plan with it.' },
        { s: 'Two-three days.', r: 'Two days, or three?', w: '"Two-three days" is an Indian habit. Say "two or three days". And here it is too short: you need about four.' },
        { s: 'Three to five days, if the design doesn\'t change.', r: 'Good. I can plan with that.', w: 'You gave a range, and the one thing that can change it.', ok: 1 },
      ],
      learn: [
        { j: 'Give a range', o: ['Three to five days.', 'It will be done soon.'], a: 0, w: '"Soon" means something different to everyone.' },
        { j: 'Say what can change it', o: ['If everything goes well.', 'If the design doesn\'t change.'], a: 1, w: 'Name the one real thing that can change the date.' },
        { j: 'If you are late, say the new day', o: ['There is a small delay.', 'It will be two days late: Wednesday, not Monday.'], a: 1, w: 'Give the new day. Let them decide if the delay is small.' },
        { j: 'Offer a choice', o: ['I can give you the first part on Monday, or all of it on Wednesday.', 'Sorry, sorry. What can I do?'], a: 0, w: 'A choice helps them more than a long apology.' },
      ],
      jobs: ['How long', 'The new day', 'A choice'],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['It will take {0} days, if {1}.', 'It will be {2} late: {3}, not {4}.', 'I can give you {5} on {4}, or all of it on {3}.'], ex: ['three to five', 'the design doesn\'t change', 'two days', 'Wednesday', 'Monday', 'the first part'] },
        { name: 'At home', who: 'Priya', lines: ['It will take {0} days, if {1}.', 'It will be {2} late: {3}, not {4}.', 'I can give you {5} on {4}, or all of it on {3}.'], ex: ['two to three', 'the painter comes on time', 'one day', 'Sunday', 'Saturday', 'one room'] },
      ],
      talk: [
        { they: 'How long will it take?', cue: 'Give a range, and say what can change it.', say: 0 },
        { they: 'It\'s me again, a few days later. Are we on time?', cue: 'You are late. Say the new day. Use its name, like Wednesday.', say: 1 },
        { they: 'Oh no. I need something before that. What can we do?', cue: 'Offer a choice.', say: 2 },
        { they: 'OK, the first part will help. Are you sure about the day for the rest?', cue: 'A surprise! Be honest, and promise to tell her early.', say: 'Yes. If anything changes, I\'ll tell you the same day.' },
      ],
      checks: ['I gave a range, not "soon".', 'I said the new day.', 'I offered a choice.'], time: '15 to 30 seconds', use: 'Use it the next time someone asks you "When?"',
    },
    'sp-about-you': {
      scene: 'You are in a job interview. Emma smiles and says: "Tell me about yourself."', ask: 'How do you start?',
      try: [
        { s: 'I\'m a senior developer. I look after the payment system at my company.', r: 'Interesting. How big is it?', w: 'She hears your job at once, and she has a question to ask.', ok: 1 },
        { s: 'Myself Vikram, I\'m basically from Nagpur.', r: 'OK. And what do you do?', w: 'She wants to hear about your work first. "Myself Vikram" is an Indian habit. Say "I\'m Vikram".' },
        { s: 'As you can see in my CV, I have nine years of experience.', r: 'Yes, I saw that. Tell me more.', w: 'Do not send her back to the CV. Tell her about your work now.' },
      ],
      learn: [
        { j: 'What you do now', o: ['I am having nine years of experience.', 'I\'m a senior developer at a travel company.'], a: 1, w: 'Start with your job today. And for a fact, say "I have", not "I am having".' },
        { j: 'How big it is', o: ['It is a very big system.', 'About 9,000 people use it every day.'], a: 1, w: 'A number says more than "very big".' },
        { j: 'Work you are proud of', o: ['I made booking faster, from eight seconds to two.', 'I worked on many projects.'], a: 0, w: 'One result is easier to remember than a list.' },
        { j: 'What you want next', o: ['I want to work on a bigger product, so I applied here.', 'That\'s all about me.'], a: 0, w: 'End with a reason for this job. Then stop.' },
      ],
      sets: [
        { name: 'Interview', who: 'Emma', lines: ['I\'m {0} at {1}.', 'I look after {2}. {3} use it.', 'I\'m proud of one thing: I {4}.', 'Next, I want to {5}, so I applied here.'], ex: ['a senior developer', 'a travel company', 'the booking system', 'About 9,000 people a day', 'made booking faster, from eight seconds to two', 'work on a bigger product'] },
      ],
      talk: [
        { they: 'Thanks for coming. Tell me about yourself. What do you do now?', cue: 'Say your job and your company.', say: 0 },
        { they: 'And what do you look after there?', cue: 'Name one thing, and say how big it is.', say: 1 },
        { they: 'What work are you proud of?', cue: 'Give one result.', say: 2 },
        { they: 'Nice. What was the hardest part?', cue: 'A surprise! Name one problem. Keep it short.', say: 'The hardest part was finding the real problem. I checked one step at a time until I found it.' },
        { they: 'Good. And why did you apply here?', cue: 'Say what you want next.', say: 3 },
      ],
      checks: ['I started with my job today.', 'I gave one number.', 'I ended with what I want next, and stopped.'], time: '20 to 45 seconds', use: 'Say it once a day until your next interview. The full 90-second answer is under "More on this".',
    },
  };
  if (root.EN) root.EN.ACTS = ACTS;
  if (typeof module !== 'undefined') module.exports = ACTS;
})(typeof self !== 'undefined' ? self : globalThis);
