/* The rest of daily work. Speaking units to act out: the format is explained at the top of acts.js. */
(function (root) {
  'use strict';
  const ACTS = {
    'sp-say-no': {
      scene: 'Emma, your manager, wants the new report page by Friday. You are busy with the login page until Thursday.', ask: 'What do you tell her?',
      try: [
        { s: 'I\'ll try.', r: 'Great, thanks! I\'ll tell the client.', w: 'She heard a yes. On Friday she may get a bad surprise.' },
        { s: 'No, I\'m too busy.', r: 'Oh. So what do I tell the client?', w: 'This is correct English, but it can sound cold. It also gives her nothing to work with.' },
        { s: 'I can\'t finish it by Friday. I can do it by Tuesday.', r: 'Tuesday? OK, I\'ll ask the client.', w: 'A clear no, and then what you can do. Now she can plan.', ok: 1 },
      ],
      learn: [
        { j: 'Show that you understand', o: ['I can see why you need it.', 'It\'s not possible.'], a: 0, w: 'Both are correct. But "It\'s not possible" sounds hard as your first sentence. Show first that you heard the need.' },
        { j: 'Say no', o: ['I\'ll try my best.', 'I can\'t do it by Friday.'], a: 1, w: 'Both are correct. But people often hear "I\'ll try my best" as a yes. If you can\'t do it, say "I can\'t".' },
        { j: 'Give the reason', o: ['I\'m working on the login page until Thursday.', 'I have some other work.'], a: 0, w: 'Both are correct. But a real reason, with a day, is easier to accept than "some other work".' },
        { j: 'Say what you can do', o: ['Let me see.', 'I can do it by Tuesday. Would that help?'], a: 1, w: 'Both are correct. But "Let me see" leaves them waiting. An offer and a question give them a choice.' },
      ],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['I can see why you need {0}.', 'I can\'t do it {1}.', 'I\'m {2}.', 'I can {3}. Would that help?'], ex: ['the report page', 'by Friday', 'working on the login page until Thursday', 'do it by Tuesday'] },
        { name: 'To a relative', who: 'Ramesh', lines: ['I know you need {0}.', 'I can\'t do it {1}.', 'I\'m {2}.', 'I can {3}. Would that help?'], ex: ['a lift to the airport', 'on Sunday morning', 'taking my daughter to an exam', 'book a taxi for you'] },
      ],
      talk: [
        { they: 'Hi. Did you see my message? It\'s quite important.', cue: 'Show that you understand. Say what they need.', say: 0 },
        { they: 'OK. So, can you do it?', cue: 'Say no clearly.', say: 1 },
        { they: 'Oh. Why not?', cue: 'Give the real reason.', say: 2 },
        { they: 'I see. So what can we do?', cue: 'Say what you can do. Then ask if it helps.', say: 3 },
        { they: 'Maybe. But are you sure you can\'t do it the way I asked?', cue: 'A surprise! Say no again, kindly.', say: 'Yes, I\'m sure. I\'m sorry, but I really can\'t this time.' },
      ],
      checks: ['I said "I can\'t", not "I\'ll try".', 'I gave one real reason.', 'I offered something I can do.'], time: '15 to 25 seconds', use: 'Use it the next time you want to say "I\'ll try" but you mean no.',
    },
    'sp-disagree': {
      scene: 'Daniel wants to launch the new app on Friday. You think Friday is risky, because nobody works at the weekend. He asks: "What do you think?"', ask: 'What do you say?',
      try: [
        { s: 'I like the plan. But who can fix a problem on Saturday?', r: 'Hmm, good point. I hadn\'t thought of that.', w: 'You said something good, and then one real worry. He can think about it calmly.', ok: 1 },
        { s: 'With due respect, this is a wrong decision.', r: 'Wow. OK. Tell me why.', w: 'The usual phrase is "with all due respect", but it often sounds rude too. Leave it out, and say your worry.' },
        { s: 'Fine, as you like.', r: 'Great! So we all agree.', w: 'He thinks that you agree. Now nobody knows about the risk.' },
      ],
      learn: [
        { j: 'Say their idea back', o: ['No, no, listen to me.', 'So you want to launch on Friday. Is that right?'], a: 1, w: 'Both are correct. But "No, no" can sound like a fight. When people feel heard, they often listen better too.' },
        { j: 'Say what you agree with', o: ['I am agree with you.', 'I agree that we should launch soon.'], a: 1, w: '"I am agree" is wrong. "Agree" is a verb, so say "I agree".' },
        { j: 'Say your worry', o: ['My worry is that nobody works at the weekend.', 'It will never work.'], a: 0, w: 'Both are correct. But "It will never work" can start a fight. One real worry starts a talk.' },
        { j: 'Offer a small step', o: ['Could we try it with ten people first?', 'Let\'s forget it.'], a: 0, w: 'Both are correct. But with a small test, you can both see who is right.' },
      ],
      sets: [
        { name: 'At work', who: 'Daniel', lines: ['So you want to {0}. Is that right?', 'I agree that {1}.', 'My worry is that {2}.', 'Could we {3} first?'], ex: ['launch on Friday', 'we should launch soon', 'nobody works at the weekend', 'try it with ten people'] },
        { name: 'At home, about a trip', who: 'Priya', lines: ['So you want to {0}. Is that right?', 'I agree that {1}.', 'My worry is that {2}.', 'Could we {3} first?'], ex: ['drive to Goa', 'the car is cheaper', 'the drive is ten hours each way', 'look at the trains'] },
      ],
      talk: [
        { they: 'So, that\'s my idea. What do you think?', cue: 'Say the idea back, and check it.', say: 0 },
        { they: 'Yes, that\'s it. Do you agree?', cue: 'Say what you agree with.', say: 1 },
        { they: 'Good. But you don\'t look sure. What is it?', cue: 'Say one real worry.', say: 2 },
        { they: 'Hmm. So what should we do?', cue: 'Offer a small first step.', say: 3 },
        { they: 'No, I still want to do it my way.', cue: 'A surprise! Say that you see it differently, but you will help.', say: 'I see it differently, but OK. Let\'s do it your way, and I\'ll help.' },
      ],
      checks: ['I said their idea back first.', 'I said one thing I agree with.', 'I gave one real worry, not "It will never work".'], time: '15 to 30 seconds', use: 'Use it this week when you don\'t agree with a plan, big or small.',
    },
    'sp-bad-news': {
      scene: 'The payment page stopped working at 10:40. Nobody can pay. You call Emma, your manager.', ask: 'What do you say first?',
      try: [
        { s: 'There\'s a small issue, but don\'t worry.', r: 'What issue? Now I\'m worried.', w: '"Don\'t worry" can make people worry. And this is not small. Say what happened.' },
        { s: 'Bad news. The payment page has been down since 10:40.', r: 'OK, thanks for calling. What are we doing about it?', w: 'She knows what is broken, and since when. She can think about the next step.', ok: 1 },
        { s: 'So, this morning we updated the server, and after that we checked, and then...', r: 'Wait. Is something broken?', w: 'The long story comes before the news. Say what is broken first.' },
      ],
      learn: [
        { j: 'What happened', o: ['The payment page is down since 10:40.', 'The payment page has been down since 10:40.'], a: 1, w: 'It started in the past and is still true. With "since", say "has been", not "is".' },
        { j: 'What it means', o: ['Nobody can pay at the moment.', 'There is a big impact.'], a: 0, w: 'Both are correct. But "a big impact" can mean anything. Say what people can\'t do.' },
        { j: 'What you are doing', o: ['We are doing the needful.', 'Yuki is putting the old version back.'], a: 1, w: '"Doing the needful" is an Indian habit. Say "We\'re working on it", or better, say who is doing what.' },
        { j: 'When you will call again', o: ['I\'ll call you again in half an hour.', 'I\'ll keep you posted.'], a: 0, w: 'Both are correct. But with a time, she doesn\'t have to wait and wonder.' },
      ],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['I have some bad news. {0}.', 'It means that {1}.', 'Right now, {2}.', 'I\'ll call you again {3}.'], ex: ['The payment page has been down since 10:40', 'nobody can pay', 'Yuki is putting the old version back', 'in half an hour'] },
        { name: 'At home', who: 'Meera', lines: ['I have some bad news. {0}.', 'It means that {1}.', 'Right now, {2}.', 'I\'ll call you again {3}.'], ex: ['My train has been cancelled', 'I can\'t be home tonight', 'I\'m looking for a bus', 'in an hour'] },
      ],
      talk: [
        { they: 'Hi! Is everything OK?', cue: 'Say the bad news at once.', say: 0 },
        { they: 'Oh no. So what does that mean?', cue: 'Say what it changes for people.', say: 1 },
        { they: 'I see. What\'s happening now?', cue: 'Say what you, or someone else, is doing.', say: 2 },
        { they: 'OK. How long will it take?', cue: 'A surprise! You don\'t know. Say so.', say: 'I don\'t know yet, and I don\'t want to guess.' },
        { they: 'That\'s fair. When will I hear from you?', cue: 'Say when you will call.', say: 3 },
      ],
      checks: ['I said the bad news first.', 'I said what is happening now.', 'I said when I will call again.'], time: '15 to 25 seconds', use: 'Use it for any bad news this week, even a small one, like "I\'ll be late".',
    },
    'sp-handover': {
      scene: 'You are going away next week. Rohan will look after your work. He asks: "What do I need to know?"', ask: 'How do you start?',
      try: [
        { s: 'I\'m away from Monday to Friday. Please watch one thing: the night report.', r: 'Got it. What do I do if it fails?', w: 'He knows the days, and the one thing that matters most. Now he asks a useful question.', ok: 1 },
        { s: 'Don\'t worry, everything is in the document.', r: 'It\'s 20 pages. Which part matters?', w: 'A document helps, but it does not tell him what matters most. Say that yourself.' },
        { s: 'Nothing much. I\'ll be out of station next week.', r: 'Out of what, sorry?', w: '"Out of station" is an Indian habit. Say "I\'ll be away". And tell him what to watch.' },
      ],
      learn: [
        { j: 'Your dates', o: ['I\'m on leave for some days.', 'I\'m away from Monday, and I\'m back on the 29th.'], a: 1, w: 'Both are correct. But "some days" does not help him plan. Give the first day, and the day you are back.' },
        { j: 'What you are handing over', o: ['I\'ve finished the search page, but not the report page.', 'The work is going on.'], a: 0, w: 'Both are correct. But "going on" does not tell him what is finished and what is not.' },
        { j: 'What to do', o: ['Please take care of everything.', 'Please check the night report every morning.'], a: 1, w: 'Both are correct. But nobody can do "everything". Ask for one clear thing.' },
        { j: 'If something goes wrong', o: ['If anything goes wrong, call Yuki.', 'If anything will go wrong, call Yuki.'], a: 0, w: '"If anything will go wrong" is wrong. Here, use the simple present after "if", even for the future: "if anything goes wrong".' },
      ],
      sets: [
        { name: 'At work', who: 'Rohan', lines: ['I\'m away {0}, and I\'m back {1}.', 'I\'ve finished {2}, but not {3}.', 'Please {4}.', 'If anything goes wrong, call {5}.'], ex: ['from Monday', 'on the 29th', 'the search page', 'the report page', 'check the night report every morning', 'Yuki'],
          talk: [
            { they: 'Right, I\'m ready. When are you away?', cue: 'Say both days: when you go, and when you are back.', say: 0 },
            { they: 'OK. And what\'s finished, and what isn\'t?', cue: 'Say what is finished, and what is not.', say: 1 },
            { they: 'Good to know. What do you need me to do?', cue: 'Ask for one clear thing.', say: 2 },
            { they: 'Sure, I can do that. And if there\'s a problem?', cue: 'Say who to call.', say: 3 },
            { they: 'Got it. Can I message you too?', cue: 'A surprise! Say yes, but be honest.', say: 'Yes, of course. But I may be slow to reply.' },
          ] },
        { name: 'Keys with a neighbour', who: 'Anita', lines: ['I\'m away {0}, and I\'m back {1}.', 'This key is for {2}.', 'Please {3}.', 'If anything goes wrong, call {4}.'], ex: ['from Friday', 'on Tuesday night', 'the front door', 'water the plants on Sunday', 'my sister'],
          talk: [
            { they: 'Hi, come in! When are you going?', cue: 'Say both days: when you go, and when you are back.', say: 0 },
            { they: 'OK. And what\'s this key for?', cue: 'Say what it opens.', say: 1 },
            { they: 'Right. What would you like me to do?', cue: 'Ask for one clear thing.', say: 2 },
            { they: 'Sure, I can do that. And if there\'s a problem?', cue: 'Say who to call.', say: 3 },
            { they: 'Got it. Can I message you too?', cue: 'A surprise! Say yes, but be honest.', say: 'Yes, of course. But I may be slow to reply.' },
          ] },
      ],
      checks: ['I said when I go and when I\'m back.', 'I asked for one clear thing.', 'I said who to call.'], time: '15 to 30 seconds', use: 'Use it before your next day off, or when you leave your keys with someone.',
    },
    'sp-review-give': {
      scene: 'You are on a call with Rohan. You are looking at his code together. It is good, but the page breaks if the list is empty.', ask: 'How do you start?',
      try: [
        { s: 'Why did you do it like this?', r: 'Er... is it wrong?', w: 'This is correct English, but "Why did you" can sound like blame. Say "What\'s the reason for this?"' },
        { s: 'Your code is having many mistakes.', r: 'Oh. Which ones?', w: 'He feels bad, and he still doesn\'t know what to fix. Also, say "has", not "is having".' },
        { s: 'The names are really clear. I have two points.', r: 'Thanks! OK, what\'s the first one?', w: 'One real good thing, and then how many points you have. He is ready to listen.', ok: 1 },
      ],
      learn: [
        { j: 'Say what is good', o: ['I like how clear the names are.', 'Good job.'], a: 0, w: 'Both are correct. But "Good job" does not say what is good. Name one thing.' },
        { j: 'Say what has to change', o: ['You should be more careful.', 'One thing has to change: the page breaks if the list is empty.'], a: 1, w: 'Both are correct. But "be more careful" is about the person. Talk about the work, and say what breaks.' },
        { j: 'Make a suggestion', o: ['Do one thing, change this name.', 'I\'d suggest a shorter name here, but it\'s up to you.'], a: 1, w: 'Starting with "Do one thing" is an Indian habit. Say "I\'d suggest". "It\'s up to you" shows that he can choose.' },
        { j: 'Say what happens next', o: ['Once that\'s fixed, I\'m happy with it.', 'OK, that\'s it.'], a: 0, w: 'Both are correct. But "Once that\'s fixed" tells him what is left before you say yes.' },
      ],
      sets: [
        { name: 'At work', who: 'Rohan', lines: ['I like {0}.', 'One thing has to change: {1}.', 'I\'d suggest {2}, but it\'s up to you.', 'Once that\'s fixed, I\'m happy with it.'], ex: ['how clear the names are', 'the page breaks if the list is empty', 'a shorter name here'] },
        { name: 'A friend\'s CV', who: 'Arjun', lines: ['I like {0}.', 'One thing has to change: {1}.', 'I\'d suggest {2}, but it\'s up to you.', 'Once that\'s fixed, you can send it.'], ex: ['how short it is', 'your phone number is missing', 'a bigger font'] },
      ],
      talk: [
        { they: 'Thanks for looking at this. What do you think?', cue: 'Name one good thing.', say: 0 },
        { they: 'Oh, thank you! Is there anything I have to change?', cue: 'Say the one thing that has to change.', say: 1 },
        { they: 'I see. I\'ll fix that. Anything else?', cue: 'Make a suggestion. Let him choose.', say: 2 },
        { they: 'OK, I\'ll think about it. Be honest, is it bad?', cue: 'A surprise! Be kind, and be honest.', say: 'Not at all. It\'s good, and this will make it better.' },
        { they: 'That\'s good to hear. So what happens next?', cue: 'Say what is left to do.', say: 3 },
      ],
      checks: ['I named one good thing first.', 'I said what has to change, and what is only a suggestion.', 'I talked about the work, not about the person.'], time: '15 to 30 seconds', use: 'Use it the next time someone asks you to look at their work.',
    },
    'sp-review-take': {
      scene: 'Emma, your manager, says: "Your updates are too long. I can\'t find the main point."', ask: 'What do you say first?',
      try: [
        { s: 'But you asked me for all the details.', r: 'Well, yes, but... never mind.', w: 'It may be true. But a "but" in the first second sounds like an excuse, so she stops talking.' },
        { s: 'So the main point is hard to find. Is that right?', r: 'Yes, exactly. It gets lost.', w: 'You said it back, and you did not defend yourself. She knows that you heard her.', ok: 1 },
        { s: 'Sorry, sorry, sorry. It won\'t happen again.', r: 'It\'s fine, really. But do you see what I mean?', w: 'Three sorries do not show that you understood. Say the problem back instead.' },
      ],
      learn: [
        { j: 'Say it back', o: ['So my updates are too long. Is that right?', 'Everyone writes like this.'], a: 0, w: 'Both are correct. But "Everyone writes like this" is a defence. Check first that you understood.' },
        { j: 'Ask for an example', o: ['When did I do that?', 'Can you give me an example?'], a: 1, w: 'Both are correct. But "When did I do that?" can sound angry. "Can you give me an example?" sounds open.' },
        { j: 'Say thank you', o: ['Thanks for telling me.', 'OK, OK, I got it.'], a: 0, w: 'Both are correct. But "OK, OK" sounds as if you want the talk to end. Thank them once, even if it hurts.' },
        { j: 'Say what you will change', o: ['I\'ll improve myself.', 'From tomorrow, I\'ll put the main point first.'], a: 1, w: 'Both are correct. But "I\'ll improve myself" does not say how. Name one change that people can see, and when it starts.' },
      ],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['So {0}. Is that right?', 'Can you give me an example?', 'Thanks for telling me.', '{1}, I\'ll {2}.'], ex: ['my updates are too long', 'From tomorrow', 'put the main point first'] },
        { name: 'At home', who: 'Priya', lines: ['So {0}. Is that right?', 'Can you give me an example?', 'Thanks for telling me.', '{1}, I\'ll {2}.'], ex: ['I\'m on my phone too much', 'From tonight', 'leave my phone in the other room at dinner'] },
      ],
      talk: [
        { they: 'So that\'s the problem, as I see it. Do you know what I mean?', cue: 'Say the problem back, and check it.', say: 0 },
        { they: 'Yes, that\'s it. I\'ve noticed it a few times.', cue: 'Ask for an example.', say: 1 },
        { they: 'Well, yesterday was a good example. I hope you don\'t mind me saying this.', cue: 'Say thank you, once.', say: 2 },
        { they: 'That\'s OK. So what could you do differently?', cue: 'Name one change, and when it starts.', say: 3 },
        { they: 'That sounds good. Can I help in any way?', cue: 'A surprise! Say yes, and ask for one thing.', say: 'Yes, please. If it happens again, just tell me.' },
      ],
      checks: ['I didn\'t start with "but".', 'I said the problem back in my own words.', 'I named one change, and when it starts.'], time: '15 to 25 seconds', use: 'Use it the next time someone tells you about a problem, at work or at home.',
    },
    'sp-give-feedback': {
      scene: 'Arjun is new in your team. On Tuesday he joined a customer call fifteen minutes late. Now you are alone with him.', ask: 'How do you start?',
      try: [
        { s: 'Can we talk about Tuesday\'s call? It\'ll take two minutes.', r: 'Sure. What about it?', w: 'He knows the topic and the time. He is ready to listen.', ok: 1 },
        { s: 'You\'re always late.', r: 'Always? I was on time all last week!', w: 'Now he will argue about "always". Talk about one day.' },
        { s: 'You\'re not serious about your work.', r: 'What? Yes, I am!', w: 'This is about him as a person, so he defends himself. Talk about what happened.' },
      ],
      learn: [
        { j: 'Name the topic', o: ['We need to talk.', 'Can we talk about Tuesday\'s call?'], a: 1, w: 'Both are correct. But "We need to talk" can scare people. Name the topic.' },
        { j: 'Say what you saw', o: ['I noticed that you joined fifteen minutes late.', 'You were very careless.'], a: 0, w: 'Both are correct. But he can argue with "careless". He can\'t argue with fifteen minutes.' },
        { j: 'Say what it caused', o: ['It was very bad.', 'Because of that, the customer had to wait.'], a: 1, w: 'Both are correct. But "very bad" does not tell him why it matters.' },
        { j: 'Ask for a change', o: ['Next time, could you message me if you\'re late?', 'Kindly be on time.'], a: 0, w: 'Both are correct. But "Kindly" sounds like a notice on a wall. "Could you" is friendlier when you speak.' },
      ],
      sets: [
        { name: 'At work', who: 'Arjun', lines: ['Can we talk about {0}?', 'I noticed that {1}.', 'Because of that, {2}.', 'Next time, could you {3}?'], ex: ['Tuesday\'s call', 'you joined fifteen minutes late', 'the customer had to wait', 'message me if you\'re late'] },
        { name: 'With a neighbour', who: 'Joseph', lines: ['Can we talk about {0}?', 'I noticed that {1}.', 'Because of that, {2}.', 'Next time, could you {3}?'], ex: ['the parking', 'your car was in front of my gate this morning', 'I was late for work', 'leave some space for my car'] },
      ],
      talk: [
        { they: 'Hi! Were you looking for me?', cue: 'Name the topic. Ask if you can talk.', say: 0 },
        { they: 'Sure. What about it?', cue: 'Say what you saw. Only the facts.', say: 1 },
        { they: 'Oh, right. Was that a problem?', cue: 'Say what it caused.', say: 2 },
        { they: 'I\'m sorry, I didn\'t know that. What should I do?', cue: 'Ask for one change.', say: 3 },
        { they: 'Yes, I can do that. Are you angry with me?', cue: 'A surprise! Be kind.', say: 'No, not at all. I just wanted to tell you myself.' },
      ],
      checks: ['I talked about one event, and didn\'t say "always".', 'I said what happened, not what kind of person they are.', 'I asked for one change.'], time: '15 to 25 seconds', use: 'Use it once this week, for one small thing. Do it in private.',
    },
    'sp-one-to-one': {
      scene: 'Once a week, you have half an hour alone with Emma, your manager. She says: "Hi! How are things?"', ask: 'What do you say?',
      try: [
        { s: 'All good. Nothing from my side.', r: 'OK, great. See you next week, then.', w: 'The meeting is over, and you got nothing from it. Bring something to talk about.' },
        { s: 'Honestly, there are too many problems here.', r: 'Oh dear. Where do we start?', w: 'This is correct English, but it is too much at once. Bring one problem, and say what would help.' },
        { s: 'Good, thanks. I have three things today. Can I start?', r: 'Yes, please. What\'s the first one?', w: 'She knows that you have a plan. Now you lead the talk.', ok: 1 },
      ],
      learn: [
        { j: 'Your list', o: ['I want to discuss about three things.', 'I have three things today.'], a: 1, w: '"Discuss about" is wrong. Say "discuss three things", or just "I have three things today".' },
        { j: 'Good news', o: ['The search page is live.', 'I did a lot of work.'], a: 0, w: 'Both are correct. But one result is something she can remember, and tell other people.' },
        { j: 'A problem, and what would help', o: ['Everything takes too much time here.', 'My work waits three days for a review. Could we ask Rohan to help?'], a: 1, w: 'Both are correct. But "everything" is hard to fix. One problem and one idea are easy to act on.' },
        { j: 'A question about your future', o: ['What should I learn to lead a project?', 'When will I get a promotion?'], a: 0, w: 'Both are correct. But "What should I learn" gets an answer that you can start working on.' },
      ],
      sets: [
        { name: 'With your manager', who: 'Emma', lines: ['I have three things today: good news, a problem and a question.', 'The good news is that {0}.', 'The problem is that {1}. Could we {2}?', 'My question is: what should I learn to {3}?'], ex: ['the search page is live', 'my work waits three days for a review', 'ask Rohan to help', 'lead a project'],
          talk: [
            { they: 'Hi! So, what\'s on your list today?', cue: 'Say how many things you have.', say: 0 },
            { they: 'Perfect. Let\'s start with the good news.', cue: 'Give one result.', say: 1 },
            { they: 'That\'s nice to hear. And the problem?', cue: 'Name one problem, and what would help.', say: 2 },
            { they: 'Let me see what I can do. And what\'s your question?', cue: 'Ask what you should learn.', say: 3 },
            { they: 'Good question. What do you think you need?', cue: 'A surprise! Say what you need, and ask for a small start.', say: 'I think I need more practice. Is there something small I can start with?' },
          ] },
        { name: 'With your child\'s teacher', who: 'Lakshmi', lines: ['I have three things today: good news, a problem and a question.', 'The good news is that {0}.', 'The problem is that {1}. Could we {2}?', 'My question is: what can I do to {3}?'], ex: ['my daughter reads every night now', 'she\'s afraid of maths', 'give her easier homework for a while', 'help her at home'],
          talk: [
            { they: 'Hello, please sit down. What would you like to talk about?', cue: 'Say how many things you have.', say: 0 },
            { they: 'Lovely. Let\'s start with the good news.', cue: 'Give one result.', say: 1 },
            { they: 'That\'s nice to hear. And the problem?', cue: 'Name one problem, and what would help.', say: 2 },
            { they: 'Let me see what I can do. And what\'s your question?', cue: 'Ask what you can do.', say: 3 },
            { they: 'Good question. How much time do you have in the evening?', cue: 'A surprise! Give an honest answer.', say: 'About half an hour, after dinner.' },
          ] },
      ],
      checks: ['I said how many things I had.', 'I gave one piece of good news.', 'I said the problem, and what would help.'], time: '20 to 35 seconds', use: 'Before your next meeting with your manager, write down your three things.',
    },
    'sp-ask-raise': {
      scene: 'You asked Emma, your manager, for a meeting about your pay. She says: "So, what did you want to talk about?"', ask: 'How do you start?',
      try: [
        { s: 'Actually, my rent has gone up a lot this year.', r: 'Oh, I\'m sorry. That must be hard.', w: 'She is sorry for you, but this does not help her say yes. Talk about your work.' },
        { s: 'I\'d like to talk about my salary. I do a lot more than last year.', r: 'OK. Tell me what has changed.', w: 'You named the topic, and then your work. She wants to hear the facts.', ok: 1 },
        { s: 'I\'m expecting a good hike this time.', r: 'A hike? Oh, you mean a pay rise.', w: 'In India, "a hike" often means more pay. For many other people, it is a long walk. Say "a pay rise" or "a raise".' },
      ],
      learn: [
        { j: 'Name the topic', o: ['I\'d like to talk about my salary.', 'I just wanted to ask one small thing.'], a: 0, w: 'Both are correct. But your pay is not a small thing. Say the topic plainly.' },
        { j: 'Give a result', o: ['I worked very hard this year.', 'This year I made the app twice as fast.'], a: 1, w: 'Both are correct. But many people work hard. A result is something she can show to her own boss.' },
        { j: 'Say what more you do now', o: ['I am here since five years.', 'I also train two new people now.'], a: 1, w: '"I am here since five years" is wrong. Say "I\'ve been here for five years". And new work is a better reason than years.' },
        { j: 'Ask, and then stop', o: ['I\'d like a 15 per cent pay rise.', 'I\'d like a 15 per cent pay rise, but I understand if it\'s difficult.'], a: 0, w: 'Both are correct. But the extra words make it easy to say no. Ask, stop, and wait.' },
      ],
      sets: [
        { name: 'A pay rise', who: 'Emma', lines: ['I\'d like to talk about my {0}.', 'This year I {1}.', 'I also {2}.', 'I\'d like {3}.'], ex: ['salary', 'made the app twice as fast', 'train two new people now', 'a 15 per cent pay rise'] },
        { name: 'A bigger role', who: 'Daniel', lines: ['I\'d like to talk about my {0}.', 'This year I {1}.', 'I also {2}.', 'I\'d like {3}.'], ex: ['role', 'led two big projects', 'run the Monday meeting now', 'to be a team lead from April'] },
      ],
      talk: [
        { they: 'Come in, have a seat. What did you want to talk about?', cue: 'Name the topic plainly.', say: 0 },
        { they: 'OK. Tell me about your year.', cue: 'Give one result.', say: 1 },
        { they: 'Right. Is there anything else?', cue: 'Say what more you do now.', say: 2 },
        { they: 'I see. So what are you asking for?', cue: 'Ask in one sentence. Then stop.', say: 3 },
        { they: 'Hmm. I can\'t say yes today.', cue: 'A surprise! Stay calm. Ask what would help, and when you can talk again.', say: 'I understand. What would help you say yes? And when can we talk again?' },
      ],
      checks: ['I gave one result, not "I worked hard".', 'I asked in one sentence.', 'I stopped after I asked.'], time: '15 to 25 seconds', use: 'Say it aloud three times this week, with your real number. Then ask for the meeting.',
    },
    'sp-demo': {
      scene: 'You are going to show the new search page to Emma and ten other people. Your screen is ready. She says: "Go ahead."', ask: 'How do you start?',
      try: [
        { s: 'It used to take four minutes to find an old order. Now watch this.', r: 'Four minutes, yes, I hated that! Show us.', w: 'You started with their problem. Now they want to see the answer.', ok: 1 },
        { s: 'So, this is the home page, and this is the menu.', r: 'Mm-hm. (She looks at her phone.)', w: 'They don\'t know yet why they should watch. Start with the problem.' },
        { s: 'Myself and my team worked on this for three weeks.', r: 'OK. And what does it do?', w: 'They want to know how it helps them. Also, say "My team and I", not "Myself and my team".' },
      ],
      learn: [
        { j: 'The problem', o: ['We have made some improvements.', 'The problem was this: old orders were hard to find.'], a: 1, w: 'Both are correct. But when people hear a problem they know, they want to see the answer.' },
        { j: 'What you will show', o: ['I\'ll show you two things, and then take questions.', 'I\'ll show you everything.'], a: 0, w: 'Both are correct. But with a number, people know how much is coming. That makes it easier to listen.' },
        { j: 'Where to look', o: ['As you can see here.', 'Now watch the box at the top.'], a: 1, w: 'Both are correct. But "here" can be anywhere on a screen. Name the place before you click.' },
        { j: 'Before and now', o: ['Before, it took four minutes. Now it takes ten seconds.', 'Now it\'s very fast.'], a: 0, w: 'Both are correct. But two numbers show how much time people save. "Very fast" does not.' },
      ],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['The problem was this: {0}.', 'I\'ll show you {1}, and then take questions.', 'Now watch {2}.', 'Before, it took {3}. Now it takes {4}.'], ex: ['old orders were hard to find', 'two things', 'the box at the top', 'four minutes', 'ten seconds'],
          talk: [
            { they: 'We can all see your screen. So, what is this about?', cue: 'Say the problem first.', say: 0 },
            { they: 'Right. And what are you going to show us?', cue: 'Say how many things. Say when they can ask questions.', say: 1 },
            { they: 'Great. Where should we look?', cue: 'Name the place on the screen.', say: 2 },
            { they: 'Oh, nice! And how long does it take now?', cue: 'Say the time before, and the time now.', say: 3 },
            { they: 'Very good. Will it work on old phones too?', cue: 'A surprise! You don\'t know. Say so, and promise to check.', say: 'I\'m not sure. I\'ll check and tell you today.' },
          ] },
        { name: 'At home, with a phone app', who: 'Lakshmi', lines: ['The problem was this: {0}.', 'I\'ll show you {1}, and then you can try.', 'Now watch {2}.', 'Before, it took {3}. Now it takes {4}.'], ex: ['you had to stand in a queue to pay the bill', 'two steps', 'the green button', 'an hour', 'one minute'],
          talk: [
            { they: 'OK, I have my glasses on. What is this about?', cue: 'Say the problem first.', say: 0 },
            { they: 'Yes, I know! So what do I do now?', cue: 'Say how many things you will show her.', say: 1 },
            { they: 'All right. Where do I look?', cue: 'Name the place on the screen.', say: 2 },
            { they: 'Oh, I see it! And how long does it take?', cue: 'Say the time before, and the time now.', say: 3 },
            { they: 'Wonderful. What if the internet stops in the middle?', cue: 'A surprise! You don\'t know. Say so, and promise to check.', say: 'I\'m not sure. I\'ll check and tell you today.' },
          ] },
      ],
      checks: ['I started with the problem.', 'I said where to look.', 'I gave the time before and the time now.'], time: '15 to 30 seconds', use: 'Use it the next time you show someone something new, on any screen.',
    },
  };
  if (root.EN) Object.assign(root.EN.ACTS, ACTS);
  if (typeof module !== 'undefined') module.exports = ACTS;
})(typeof self !== 'undefined' ? self : globalThis);
