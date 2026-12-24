/* Interviews: the hard moments. Speaking units to act out: the format is explained at the top of acts.js. */
(function (root) {
  'use strict';
  const ACTS = {
    'sp-open-close': {
      scene: 'Your video interview is about to start. Daniel comes on the screen and says: "Hi, I\'m Daniel. Can you hear me OK?"', ask: 'What do you say?',
      try: [
        { s: 'Good morning sir, myself Vikram.', r: 'Er, hi. So, can you hear me?', w: '"Myself Vikram" is an Indian habit. Say "I\'m Vikram". And he still does not know if you can hear him.' },
        { s: 'Yes.', r: 'Good. So, er, shall we start?', w: 'This is correct English, but it sounds cold. Add his name and a few friendly words.' },
        { s: 'Hi Daniel. Yes, I can hear you fine. How\'s your day going?', r: 'Good, thanks! I\'m just having my first coffee.', w: 'You used his name, answered him and asked something back. Now you are both relaxed.', ok: 1 },
      ],
      learn: [
        { j: 'Say hello, with the first name', o: ['Good morning sir. Yes, you are audible.', 'Hi Daniel. Yes, I can hear you fine.'], a: 1, w: 'Both are correct. But "you are audible" sounds stiff, and many international teams use first names, not "sir".' },
        { j: 'Answer, and ask back', o: ['Good, thanks. It\'s a quiet day here. How\'s your day going?', 'I\'m fine.'], a: 0, w: 'Both are correct. But "I\'m fine" ends the small talk. A question back keeps it friendly.' },
        { j: 'Say thanks, and name one thing', o: ['Thanks, Daniel. I enjoyed talking about your new app.', 'Thank you for giving me your valuable time today.'], a: 0, w: 'Both are correct. But many people say "your valuable time", so it is easy to forget. One real thing from the talk is not.' },
        { j: 'Ask what comes next', o: ['So, am I selected?', 'What happens next, and when will I hear from you?'], a: 1, w: 'Both are correct. But he often cannot decide alone, so "am I selected?" is hard to answer.' },
      ],
      sets: [
        { name: 'On a video call', who: 'Daniel', lines: ['Hi Daniel. Yes, I can hear you fine. Good to meet you.', 'Good, thanks. {0}. How\'s your day going?', 'Thanks, Daniel. I enjoyed talking about {1}.', 'I\'d really like to {2}. What happens next, and when will I hear from you?'], ex: ['It\'s a quiet day here', 'your new app', 'work with this team'],
          talk: [
            { they: 'Hi, I\'m Daniel. Can you hear me OK?', cue: 'Say hello with his first name, and answer him.', say: 0 },
            { they: 'Good to meet you too. How are you today?', cue: 'Answer, and ask him back.', say: 1 },
            { they: 'Not bad, thanks. So, let\'s start with your, your... Sorry, did you lose me?', cue: 'A surprise! The picture stopped for a second. Tell him it is fine now.', say: 'You froze for a second, but I can hear you now.' },
            { they: 'Well, that\'s everything from me. Thanks for coming.', cue: 'It is an hour later. Thank him, and name one thing you enjoyed.', say: 2 },
            { they: 'I enjoyed it too. Is there anything else you\'d like to ask?', cue: 'Say you want the job. Ask what comes next.', say: 3 },
          ] },
        { name: 'In their office', who: 'Emma', lines: ['Hi Emma. Good to meet you.', 'Good, thanks. {0}. How\'s your day going?', 'Thanks, Emma. I enjoyed talking about {1}.', 'I\'d really like to {2}. What happens next, and when will I hear from you?'], ex: ['The metro was quick', 'your plans for the app', 'work here'],
          talk: [
            { they: 'Hello, I\'m Emma. Welcome to our office.', cue: 'Say hello with her first name.', say: 0 },
            { they: 'Good to meet you too. How was your journey?', cue: 'Answer, and ask her back.', say: 1 },
            { they: 'It\'s going well, thanks. Would you like something to drink?', cue: 'A surprise! Say what you would like.', say: 'Some water would be great, thank you.' },
            { they: 'Well, that\'s everything from me. Thanks for coming.', cue: 'It is an hour later. Thank her, and name one thing you enjoyed.', say: 2 },
            { they: 'I enjoyed it too. Is there anything else you\'d like to ask?', cue: 'Say you want the job. Ask what comes next.', say: 3 },
          ] },
      ],
      checks: ['I used the first name, not "sir" or "ma\'am".', 'I asked a question back.', 'I asked what happens next.'], time: '20 to 35 seconds', use: 'Use the first two sentences on your next video call, and all four in your next interview.',
    },
    'sp-clarify': {
      scene: 'You are in an interview. Daniel speaks fast. You heard the start of his question, but not the end.', ask: 'What do you say?',
      try: [
        { s: 'Can you repeat again?', r: 'Sure. All of it?', w: '"Repeat" already means "say again". Say "Could you say that again?" And tell him which part you missed.' },
        { s: 'Sorry, I missed the last part. Could you say it again?', r: 'Of course. How would you make the list load faster?', w: 'He knows which part to say again. It also shows that you were listening.', ok: 1 },
        { s: 'Yes, yes. I understand.', r: 'Great. So, what\'s your answer?', w: 'Now you have to answer a question that you did not hear.' },
      ],
      learn: [
        { j: 'Say which part you missed', o: ['What?', 'Sorry, I missed the last part. Could you say it again?'], a: 1, w: '"What?" alone can sound rude, even when you say it softly.' },
        { j: 'Ask them to slow down', o: ['I\'m finding it hard to understand your accent.', 'Could you slow down a little? I don\'t want to miss anything.'], a: 1, w: 'Both are correct. But talking about the accent can sound like blame. Ask for what you need, and give a kind reason.' },
        { j: 'Ask what a word means', o: ['What do you mean by offline mode?', 'I don\'t know that word.'], a: 0, w: 'Both are correct. But a question with the word in it gets you an answer at once.' },
        { j: 'Say it back, to check', o: ['So you want me to explain offline mode. Is that right?', 'OK, OK. Got it.'], a: 0, w: 'Both are correct. But if you say it back, they can correct you before you start.' },
      ],
      sets: [
        { name: 'Interview', who: 'Daniel', lines: ['Sorry, I missed {0}. Could you say it again?', 'Could you slow down a little? {1}.', 'What do you mean by {2}?', 'Yes, thanks. So you want me to {3}. Is that right?'], ex: ['the last part', 'I don\'t want to miss anything', 'offline mode', 'explain how the app works with no internet'],
          talk: [
            { they: 'OK, the next question is a long one. It\'s about our app, the people who use it, and what you\'d do first.', cue: 'You missed something. Say which part.', say: 0 },
            { they: 'Of course. Let me read it all again. There are three parts, and the first part is quite long, so...', cue: 'He is still too fast. Ask him to slow down.', say: 1 },
            { they: 'Sorry, I do talk fast! I\'ll go slowly. Stop me if any word is new to you.', cue: 'One word is new. Ask what he means.', say: 2 },
            { they: 'Good question. Here, look at this example on the screen. Does that help?', cue: 'Say the question back, to check it.', say: 3 },
            { they: 'Yes, that\'s it. Would you like a minute to think?', cue: 'A surprise! Say what you want.', say: 'Yes, please. Just a minute.' },
          ] },
        { name: 'On the phone, with a clinic', who: 'Asha', lines: ['Sorry, I missed {0}. Could you say it again?', 'Could you slow down a little? {1}.', 'What do you mean by {2}?', 'Yes, thanks. So you want me to {3}. Is that right?'], ex: ['the floor number', 'I\'m writing it down', 'a fasting test', 'come in the morning, before I eat'],
          talk: [
            { they: 'Hello, this is the clinic. Your blood test is next week, in the morning, on the second floor.', cue: 'You missed something. Say which part.', say: 0 },
            { they: 'Of course. It\'s next week, in the morning, on the second floor. And please bring your card, your old report and your doctor\'s letter.', cue: 'She is too fast. Ask her to slow down.', say: 1 },
            { they: 'Oh, sorry! I\'ll go slowly. And please ask me if any word is new to you.', cue: 'One word is new. Ask what she means.', say: 2 },
            { they: 'Many people ask me that. I\'ll send you a short note about it. Is the rest clear?', cue: 'Say it back, to check it.', say: 3 },
            { they: 'Yes, that\'s right. Will someone come with you?', cue: 'A surprise! Give a short answer.', say: 'No, I\'ll come on my own.' },
          ] },
      ],
      checks: ['I said which part I missed.', 'I gave a reason when I asked them to slow down.', 'I said it back at the end.'], time: '20 to 30 seconds', use: 'Use it on your next call, when you miss a word or a sentence.',
    },
    'sp-dont-know': {
      scene: 'You are in an interview. Meera asks you about a tool that you have never used.', ask: 'What do you say?',
      try: [
        { s: 'I haven\'t used it, but I\'ve used something close to it. Can I start from there?', r: 'Of course. What have you used?', w: 'You were honest, and you gave her something to talk about.', ok: 1 },
        { s: 'I don\'t know.', r: 'OK. Next question, then.', w: 'This is honest and correct. But it stops there, so she learns nothing about you.' },
        { s: 'Yes, I know it. It basically manages everything.', r: 'Everything? Can you give me an example?', w: 'She can hear that you are guessing. Now she may not trust your other answers.' },
      ],
      learn: [
        { j: 'Be honest', o: ['Sorry, sorry. I should know this. I\'m so sorry.', 'I haven\'t built an app like that myself.'], a: 1, w: 'You did nothing wrong, so you do not need to say sorry. Just say calmly what you have not done.' },
        { j: 'Say what you do know', o: ['What I do know is how an app saves data on a phone.', 'I have some idea about it.'], a: 0, w: 'Both are correct. But "some idea" tells her nothing. Name the thing you know.' },
        { j: 'Guess, and say it is a guess', o: ['It definitely keeps a copy on the phone.', 'My guess is that it keeps a copy on the phone.'], a: 1, w: 'Both are correct. But "definitely" sounds bad if you are wrong. "My guess is" is honest. Then give your reason.' },
        { j: 'Say how you would check', o: ['To be sure, I\'d build a small one and test it.', 'I\'d check it somewhere.'], a: 0, w: 'Both are correct. But "somewhere" is not a plan. Say what you would really do.' },
      ],
      sets: [
        { name: 'Interview', who: 'Meera', lines: ['I haven\'t {0} myself.', 'What I do know is {1}.', 'My guess is that {2}, because {3}.', 'To be sure, I\'d {4}.'], ex: ['built an app that works with no internet', 'how an app saves data on a phone', 'it keeps a copy on the phone', 'I can still read old messages on a plane', 'build a small one and test it'],
          talk: [
            { they: 'Let\'s talk about something that isn\'t on your CV. Have you done anything like this before?', cue: 'Be honest. Say what you haven\'t done.', say: 0 },
            { they: 'That\'s fine. What do you know that\'s close to it?', cue: 'Name one thing you do know.', say: 1 },
            { they: 'OK. So how do you think this one works?', cue: 'Guess, and give a reason.', say: 2 },
            { they: 'I see. How would you find out?', cue: 'Say how you would check.', say: 3 },
            { they: 'And what if your guess is wrong?', cue: 'A surprise! Stay calm.', say: 'Then I\'d say so, and use what I learned.' },
          ] },
        { name: 'With a neighbour', who: 'Ramesh', lines: ['I haven\'t {0} myself.', 'What I do know is {1}.', 'My guess is that {2}, because {3}.', 'To be sure, I\'d {4}.'], ex: ['changed the name on an electricity bill', 'how I did it for my gas bill', 'you\'ll need the papers for the flat', 'the gas company asked me for mine', 'call the office first'],
          talk: [
            { they: 'Hello! I need to do something, and I don\'t know how. Have you done this before?', cue: 'Be honest. Say what you haven\'t done.', say: 0 },
            { they: 'Oh, that\'s all right. Do you know anything about it?', cue: 'Name one thing you do know.', say: 1 },
            { they: 'I see. So how do you think this one works?', cue: 'Guess, and give a reason.', say: 2 },
            { they: 'Hmm, maybe. How can I find out?', cue: 'Say how you would check.', say: 3 },
            { they: 'Good idea. Could you help me with it?', cue: 'A surprise! Agree, and give a time.', say: 'Sure. Is tomorrow evening OK?' },
          ] },
      ],
      checks: ['I was honest, and I did not say sorry many times.', 'I named one thing I do know.', 'I said "my guess is", and I gave a reason.'], time: '20 to 35 seconds', use: 'Use it the next time someone asks you something you do not know, at work or at home.',
    },
    'sp-explain-tech': {
      scene: 'You are at dinner with your family. Your aunt Lakshmi asks: "What is the cloud? Everyone talks about it."', ask: 'How do you explain it?',
      try: [
        { s: 'It\'s basically storage on remote servers.', r: 'Servers? Like in a restaurant?', w: 'You explained one hard word with more hard words. Use words she knows.' },
        { s: 'It\'s like a bank locker for your photos. They\'re not only on your phone.', r: 'Ah! So if I lose my phone, they\'re safe?', w: 'She knows what a bank locker is, so she understands quickly.', ok: 1 },
        { s: 'It\'s very technical. You won\'t understand.', r: 'Oh. All right, then.', w: 'It may hurt her, and the talk ends. Most ideas have a simple version.' },
      ],
      learn: [
        { j: 'Say what it does, in one line', o: ['The cloud keeps your photos on a computer somewhere else.', 'First, let me give you some background on how computers store photos.'], a: 0, w: 'Both are correct. But people want the answer first. Give the background only if they ask.' },
        { j: 'Compare it with something they know', o: ['It\'s like a data centre.', 'It\'s like a bank locker.'], a: 1, w: 'Choose something from daily life. A data centre is one more thing to explain.' },
        { j: 'Give one example', o: ['For example, it has many, many uses.', 'For example, if you lose your phone, your photos are still there.'], a: 1, w: '"Many uses" is not an example. Show one thing that happens in real life.' },
        { j: 'Say one bad side', o: ['Just one thing: you need the internet to see them.', 'It has no bad side at all.'], a: 0, w: 'Almost everything has a bad side. People trust you more when you say it.' },
      ],
      sets: [
        { name: 'At home', who: 'Lakshmi', lines: ['Put simply, {0}.', 'It\'s like {1}.', 'For example, {2}.', 'Just one thing: {3}.'], ex: ['the cloud keeps your photos on a computer somewhere else', 'a bank locker', 'if you lose your phone, your photos are still there', 'you need the internet to see them'],
          talk: [
            { they: 'You work with computers. What is this thing that everyone talks about?', cue: 'Say what it does, in one line.', say: 0 },
            { they: 'Hmm. Is it like something I know?', cue: 'Compare it with something from daily life.', say: 1 },
            { they: 'Oh, I think I see. Can you give me an example?', cue: 'Give one example.', say: 2 },
            { they: 'I see. Is there anything bad about it?', cue: 'Say one bad side.', say: 3 },
            { they: 'OK. Can you show me on your phone?', cue: 'A surprise! Agree, and say when.', say: 'Sure. Let\'s look at it after dinner.' },
          ] },
        { name: 'Interview', who: 'Emma', lines: ['Put simply, {0}.', 'It\'s like {1}.', 'For example, {2}.', 'Just one thing: {3}.'], ex: ['an index helps a database find things without reading everything', 'the list of words at the back of a book', 'finding a customer by email took us four seconds, and now it takes less than one', 'it makes saving new data a little slower'],
          talk: [
            { they: 'Pick one idea from your work. Explain it to me as if I\'m not a developer.', cue: 'Say what it does, in one line.', say: 0 },
            { they: 'OK. Can you compare it with something from daily life?', cue: 'Compare it with something she knows.', say: 1 },
            { they: 'That helps. How does it help in real life?', cue: 'Give one example.', say: 2 },
            { they: 'I see. Does it have a bad side?', cue: 'Say one bad side.', say: 3 },
            { they: 'Good. And when would you not use it?', cue: 'A surprise! Give a short answer.', say: 'When a simpler way works just as well.' },
          ] },
      ],
      checks: ['I used no hard words that I did not explain.', 'I compared it with something from daily life.', 'I said one bad side.'], time: '20 to 35 seconds', use: 'Explain one thing from your work to someone at home this week.',
    },
    'sp-think-aloud': {
      scene: 'You are in a coding round. Yuki says: "Here is a list of names. Find the names that are there more than once."', ask: 'What do you do first?',
      try: [
        { s: 'So if Asha is there twice, I give you Asha. Can the list be empty?', r: 'Yes to both. Good question.', w: 'You checked the problem with an example, and you asked a useful question.', ok: 1 },
        { s: 'OK. (You type for two minutes and say nothing.)', r: 'Er, are you still there?', w: 'She cannot see what you are thinking. Tell her your plan before you type.' },
        { s: 'This is easy. I\'ve done it before.', r: 'Oh. Then let me give you a different one.', w: 'It is honest, but it does not show how you think. Say the problem back first.' },
      ],
      learn: [
        { j: 'Say the problem back', o: ['First, let me check I understand. You want the names that are there more than once.', 'OK, understood.'], a: 0, w: 'Both are correct. But if you say it back, she can correct you before you write any code.' },
        { j: 'Start with a simple way', o: ['Give me some time. I want to find the perfect way.', 'I\'d start simple: compare each name with all the others.'], a: 1, w: 'Both are correct. But a simple plan gives you both something to talk about. You can make it better later.' },
        { j: 'Say how you would make it better', o: ['Now I\'m writing a loop that goes from zero to the end of the list.', 'That\'s slow for a long list, so I\'d remember the names I\'ve seen.'], a: 1, w: 'Both are correct. But she can read your code. She cannot see why you are writing it, so say that.' },
        { j: 'Test it aloud', o: ['Let me test it with an empty list first.', 'I think it\'s done.'], a: 0, w: 'Both are correct. But test before you say that it is done. It is better if you find the bug yourself.' },
      ],
      sets: [
        { name: 'A list of names', who: 'Yuki', lines: ['First, let me check I understand. You want {0}.', 'I\'d start simple: {1}.', 'That\'s {2}, so I\'d {3}.', 'Let me test it with {4} first.'], ex: ['the names that are there more than once', 'compare each name with all the others', 'slow for a long list', 'remember the names I\'ve seen', 'an empty list'] },
        { name: 'The price of some tickets', who: 'Joseph', lines: ['First, let me check I understand. You want {0}.', 'I\'d start simple: {1}.', 'That\'s {2}, so I\'d {3}.', 'Let me test it with {4} first.'], ex: ['the total price of an order', 'add the price of each kind of ticket', 'wrong if someone buys two of the same kind', 'multiply each price by how many they buy', 'two tickets at 100 rupees'] },
      ],
      talk: [
        { they: 'The problem is on your screen. Read it, and tell me what you think.', cue: 'Say the problem back.', say: 0 },
        { they: 'Yes, that\'s it. How would you begin?', cue: 'Start with a simple way.', say: 1 },
        { they: 'OK. Do you see any problem with that?', cue: 'Name the problem, and make it better.', say: 2 },
        { they: 'Hmm, you\'ve gone quiet. Are you stuck?', cue: 'A surprise! You are writing the code now. Say what you are doing.', say: 'No, I\'m just checking one line. Give me a few seconds.' },
        { they: 'Sure, take your time. So, is it ready now?', cue: 'Test it before you say yes.', say: 3 },
      ],
      checks: ['I said the problem back first.', 'I started with a simple way.', 'I tested it before I said it was done.'], time: '20 to 40 seconds', use: 'Solve one small coding problem this week, and say every step aloud.',
    },
    'sp-system-design': {
      scene: 'You are in a design round. Daniel says: "Design an app for booking cinema tickets."', ask: 'What do you say first?',
      try: [
        { s: 'It depends.', r: 'On what?', w: 'This is true, but do not stop there. Say what it depends on.' },
        { s: 'I\'ll use many small services, because they can grow.', r: 'OK. But how many people will use it?', w: 'You chose before you knew how big it is. Ask first.' },
        { s: 'Can I ask two things first? How many people will use it? And can they choose their seats?', r: 'Sure. About 10,000 a day, and yes, they can.', w: 'Two short questions, and now you know what to build.', ok: 1 },
      ],
      learn: [
        { j: 'Ask before you start', o: ['Before I start, how many people will use it in a day?', 'Before I start, which database do you want me to use?'], a: 0, w: 'Both are correct. But the database is usually your choice to make. Ask him about the people who will use it.' },
        { j: 'Say what you will assume', o: ['Can I assume 10,000 people a day? Is that OK? Are you sure?', 'I\'ll assume 10,000 people a day. Tell me if that\'s wrong.'], a: 1, w: 'Both are correct. But too many questions make you sound unsure. Say it, and let him correct you.' },
        { j: 'Give the simple version', o: ['The simple version is one app, one server and one database.', 'I have a perfect design that can handle any number of people.'], a: 0, w: 'No design can handle any number. Start small. Then talk about what to add.' },
        { j: 'Choose, and say the cost', o: ['We can hold the seat, or not hold it. Both are fine.', 'I\'d hold the seat for ten minutes. The cost is that nobody else can buy it in that time.'], a: 1, w: '"Both are fine" is not a choice. Pick one, and say what you lose.' },
      ],
      sets: [
        { name: 'A ticket app', who: 'Daniel', lines: ['Before I start, {0}?', 'I\'ll assume {1}. Tell me if that\'s wrong.', 'The simple version is {2}.', 'I\'d {3}. The cost is that {4}.'], ex: ['how many people will use it in a day', '10,000 people a day', 'one app, one server and one database', 'hold a seat for ten minutes while someone pays', 'nobody else can buy it in that time'],
          talk: [
            { they: 'I\'d like you to design an app. There\'s no single right answer.', cue: 'Ask one question before you start.', say: 0 },
            { they: 'Good question. We don\'t know yet. Can you work with a guess?', cue: 'Say what you will assume.', say: 1 },
            { they: 'OK, let\'s go with that. What would you build first?', cue: 'Give the simple version.', say: 2 },
            { they: 'All right. Now pick one hard part. What would you do there?', cue: 'Choose one way, and say what it costs.', say: 3 },
            { they: 'I see. And what if ten times more people come?', cue: 'A surprise! Say what you would do first.', say: 'Then I\'d find the slowest part, and fix that first.' },
          ] },
        { name: 'At home, planning a party', who: 'Priya', lines: ['Before I start, {0}?', 'I\'ll assume {1}. Tell me if that\'s wrong.', 'The simple version is {2}.', 'I\'d {3}. The cost is that {4}.'], ex: ['how many people are coming', 'about thirty people', 'dinner at home, with some music', 'order the food from a restaurant', 'we\'ll spend a little more'],
          talk: [
            { they: 'It\'s Dad\'s birthday next month. Can you plan the party?', cue: 'Ask one question before you start.', say: 0 },
            { they: 'I don\'t know yet. Can you work with a guess?', cue: 'Say what you will assume.', say: 1 },
            { they: 'OK, let\'s go with that. So what\'s the plan?', cue: 'Give the simple version.', say: 2 },
            { they: 'All right. What\'s the hardest part, and what would you do about it?', cue: 'Choose one way, and say what it costs.', say: 3 },
            { they: 'I see. And what if ten more people come?', cue: 'A surprise! Keep it light.', say: 'Then I\'ll need your help!' },
          ] },
      ],
      checks: ['I asked a question before I started.', 'I began with the simple version.', 'I chose one way, and said what it costs.'], time: '25 to 40 seconds', use: 'Use it in your next design talk, or the next time you plan something at home.',
    },
    'sp-design-deep': {
      scene: 'You are in a long design round. Emma says: "Design a photo app. We have 45 minutes."', ask: 'How do you start?',
      try: [
        { s: 'OK. So what should I do first?', r: 'That\'s up to you. It\'s your design.', w: 'She wants to see you lead. Tell her your plan.' },
        { s: 'I\'ll take five minutes on what it must do. Then the design, and then what can go wrong.', r: 'Sounds good. Go ahead.', w: 'She knows your plan and your time. You are leading now.', ok: 1 },
        { s: 'OK, let me start drawing.', r: 'Wait. What exactly are you going to build?', w: 'You are drawing before you both agree on what the app must do.' },
      ],
      learn: [
        { j: 'Agree on what it must do', o: ['I\'ll build everything: photos, videos, chat, payments, all of it.', 'It must save and share photos. It doesn\'t need photo editing yet.'], a: 1, w: 'You cannot design everything in 45 minutes. Say what can wait.' },
        { j: 'Do the numbers aloud', o: ['Say 10,000 people each add ten photos a day. That\'s 100,000 photos a day.', 'There will be a lot of photos every day.'], a: 0, w: 'Both are correct. But "a lot" does not help you choose. A simple number does, even if it is a guess.' },
        { j: 'Name the risk, and what you would do', o: ['The risk here is too many uploads at once, so I\'d put them in a queue.', 'I don\'t see any risk in this design.'], a: 0, w: 'Every design has a weak point. It is better if you name it before she does.' },
        { j: 'Sum up', o: ['So, yes, that\'s it. I think I\'ve said everything.', 'To sum up, I chose a simple design, and I left out photo editing.'], a: 1, w: 'Both are correct. But a short summary helps her remember your choices.' },
      ],
      sets: [
        { name: 'A photo app', who: 'Emma', lines: ['Let\'s agree on this first: it must {0}. It doesn\'t need {1} yet.', 'Say {2}. That\'s {3}.', 'The risk here is {4}, so I\'d {5}.', 'To sum up, I chose {6}, and I left out {1}.'], ex: ['save and share photos', 'photo editing', '10,000 people each add ten photos a day', '100,000 photos a day', 'too many uploads at once', 'put them in a queue', 'a simple design that can grow'],
          talk: [
            { they: 'We have 45 minutes, and I\'d like you to lead. Where do you want to start?', cue: 'Say what it must do, and what can wait.', say: 0 },
            { they: 'That\'s fine with me. How big will it be?', cue: 'Do the numbers aloud.', say: 1 },
            { they: 'OK, I follow you. What could go wrong?', cue: 'Name one risk, and what you would do.', say: 2 },
            { they: 'I see. We only have ten minutes left. What would you like to do?', cue: 'A surprise! Choose how to use the time.', say: 'I\'d like to talk about what happens if a server stops. Then I\'ll sum up.' },
            { they: 'Thanks, that was useful. And now, can you sum up?', cue: 'Say what you chose, and what you left out.', say: 3 },
          ] },
        { name: 'At a building meeting, about a water tank', who: 'Anita', lines: ['Let\'s agree on this first: it must {0}. It doesn\'t need {1} yet.', 'Say {2}. That\'s {3}.', 'The risk here is {4}, so I\'d {5}.', 'To sum up, I chose {6}, and I left out {1}.'], ex: ['hold water for a full day', 'a new pump', '40 flats use 500 litres a day each', '20,000 litres a day', 'a long power cut', 'keep the old tank full too', 'one big tank on the roof'],
          talk: [
            { they: 'Thanks for helping us with the plan. We have half an hour. Where do you want to start?', cue: 'Say what it must do, and what can wait.', say: 0 },
            { they: 'That\'s fine with me. How big should it be?', cue: 'Do the numbers aloud.', say: 1 },
            { they: 'OK, I follow you. What could go wrong?', cue: 'Name one risk, and what you would do.', say: 2 },
            { they: 'I see. Some people are asking about the price. What do we tell them?', cue: 'A surprise! Do not guess. Say what you will do.', say: 'Let\'s not guess today. I\'ll find out and send everyone a message.' },
            { they: 'Good. Our time is nearly over. Can you sum up?', cue: 'Say what you chose, and what you left out.', say: 3 },
          ] },
      ],
      checks: ['I said what can wait.', 'I did one sum aloud.', 'I named one risk, and what I would do.'], time: '30 to 50 seconds', use: 'Pick an app on your phone this week, and say these four parts about it aloud.',
    },
    'sp-salary': {
      scene: 'Priya, from a new company, calls you about a job. She asks: "What salary are you looking for?"', ask: 'What do you say?',
      try: [
        { s: 'Can I ask what range you have in mind for this role?', r: 'Sure. Let me check it for you.', w: 'It is polite, and it is a normal question. You can hear her range before you give your own.', ok: 1 },
        { s: 'As per company standards.', r: 'So any figure is fine with you?', w: 'Now the company decides for you. If you want to know their range, ask for it.' },
        { s: 'I need a good salary, because my rent has gone up.', r: 'I see. But what figure do you have in mind?', w: 'Your rent is not a reason for the company. Talk about the job.' },
      ],
      learn: [
        { j: 'Ask for their range', o: ['How much money will you give me for this job?', 'What range do you have in mind for this role?'], a: 1, w: 'Both are correct. But "How much money will you give me?" sounds too direct here. Asking about the range is polite and normal.' },
        { j: 'Give your range', o: ['I\'m looking for 30 to 35 lakhs a year, not counting the bonus.', 'My expected CTC is 35 LPA.'], a: 0, w: 'Both are correct. But people from other countries may not know "CTC" and "LPA", and your figure should say if the bonus is in it.' },
        { j: 'Give a reason from the job', o: ['I think that\'s fair, because I have a home loan and two children.', 'I think that\'s fair, because I\'d look after two teams.'], a: 1, w: 'Both are correct. But the company pays for the work, not for your costs.' },
        { j: 'Say when you can start', o: ['I can join tomorrow itself, no problem.', 'My notice period is sixty days, so I can start in March.'], a: 1, w: 'Promise only what you can do. Also, "tomorrow itself" is an Indian habit. Say "I can start tomorrow".' },
      ],
      jobs: ['Ask for their figure', 'Give your figure', 'Give a reason', 'Say when'],
      sets: [
        { name: 'A call about a job', who: 'Priya', lines: ['What range do you have in mind for this role?', 'I\'m looking for {0} a year, not counting the bonus.', 'I think that\'s fair, because {1}.', 'My notice period is {2}, so I can start {3}.'], ex: ['30 to 35 lakhs', 'I\'d look after two teams', 'sixty days', 'in March'],
          talk: [
            { they: 'I\'m glad you like the job. Can we talk about salary?', cue: 'Ask for their range first.', say: 0 },
            { they: 'It depends on the person, to be honest. What are you looking for?', cue: 'Give your range.', say: 1 },
            { they: 'OK, I\'ve written that down. Can you tell me why?', cue: 'Give a reason from the job.', say: 2 },
            { they: 'I understand. And what do you earn now?', cue: 'A surprise! You do not want to say it. Be polite and firm.', say: 'I\'d rather talk about this role, if that\'s all right.' },
            { they: 'That\'s fine. When could you start?', cue: 'Say your notice period, and when you can start.', say: 3 },
          ] },
        { name: 'Renting a flat', who: 'Joseph', lines: ['What rent do you have in mind for this flat?', 'I\'m looking to pay {0} a month, not counting electricity.', 'I think that\'s fair, because {1}.', 'My notice period is {2}, so I can take the flat {3}.'], ex: ['about 25,000 rupees', 'I\'d like to stay for three years', 'one month', 'in March'],
          talk: [
            { they: 'I\'m glad you like the flat. Can we talk about the rent?', cue: 'Ask for his figure first.', say: 0 },
            { they: 'I\'m still thinking about it, to be honest. What would you like to pay?', cue: 'Give your figure.', say: 1 },
            { they: 'I see. Can you tell me why?', cue: 'Give a reason.', say: 2 },
            { they: 'I understand. And what do you pay now?', cue: 'A surprise! You do not want to say it. Be polite and firm.', say: 'I\'d rather talk about this flat, if that\'s all right.' },
            { they: 'That\'s fine. When could you move in?', cue: 'Say your notice period, and when you can take the flat.', say: 3 },
          ] },
      ],
      checks: ['I asked for their figure first.', 'I gave one reason that was not about my costs.', 'I said when, and it is a promise I can keep.'], time: '20 to 35 seconds', use: 'Say it aloud with your own figures before your next call about a job.',
    },
    'sp-offer-senior': {
      scene: 'You have an offer letter from a company you like. But the fixed pay is lower than you hoped. Priya calls: "Are you happy with the offer?"', ask: 'What do you say?',
      try: [
        { s: 'Another company is paying more, so you have to match it.', r: 'Well, I can\'t promise that.', w: '"You have to" sounds like an order. Say what you would like, politely.' },
        { s: 'Kindly revise the offer and revert.', r: 'Sorry, what would you like me to change?', w: 'Name the change you want. Also, "revert" for "reply" is an Indian habit. Say "get back to me".' },
        { s: 'Thank you, I\'d really like to join. Can we talk about the fixed pay?', r: 'Of course. What do you have in mind?', w: 'She knows that you want the job, and which part you want to talk about.', ok: 1 },
      ],
      learn: [
        { j: 'Say you want to join', o: ['Yes, thank you. I\'d really like to join this team.', 'Yes, thank you. I have other offers too.'], a: 0, w: 'Both are correct. But good news first can make her want to help. And never talk about offers that you do not have.' },
        { j: 'Ask for one exact change', o: ['Could the fixed pay go from 48 to 52 lakhs?', 'Is there any chance that the salary is a little bit negotiable?'], a: 0, w: 'Both are correct. But she can take an exact figure to her manager. "A little bit negotiable" can just get "not really".' },
        { j: 'Offer another way', o: ['If that\'s not possible, I won\'t join.', 'If that\'s not possible, a bigger joining bonus would help too.'], a: 1, w: 'Both are correct. But "I won\'t join" can end the talk. A second way makes it easier for her to help.' },
        { j: 'Ask for it in writing, and give a day', o: ['OK, let me see.', 'Could you send me the final letter? I\'ll give you my answer within two days.'], a: 1, w: 'Both are correct. But "let me see" does not tell her what happens next. Ask for the letter, and say when you will answer.' },
      ],
      sets: [
        { name: 'A job offer', who: 'Priya', lines: ['Yes, thank you. I\'d really like to {0}.', 'Could {1} go from {2} to {3}?', 'If that\'s not possible, {4} would help too.', 'Could you send me the final letter? I\'ll give you my answer {5}.'], ex: ['join this team', 'the fixed pay', '48 lakhs', '52 lakhs', 'a bigger joining bonus', 'within two days'],
          talk: [
            { they: 'Hi! Did you get our offer letter?', cue: 'Thank her, and say you want to join.', say: 0 },
            { they: 'That\'s great to hear! Is there anything you\'d like to change?', cue: 'Ask for one exact change.', say: 1 },
            { they: 'I can\'t promise that. I\'ll have to ask my manager.', cue: 'Offer another way.', say: 2 },
            { they: 'OK, I\'ll ask about both. What if your company offers you more money to stay?', cue: 'A surprise! Be honest and calm.', say: 'I\'d listen to them, but this is the job I want.' },
            { they: 'Good to know. I\'ll talk to my manager today.', cue: 'Ask for it in writing, and say when you will answer.', say: 3 },
          ] },
        { name: 'At home, with a carpenter', who: 'Ramesh', lines: ['Yes, thank you. I\'d really like to {0}.', 'Could {1} go from {2} to {3}?', 'If that\'s not possible, {4} would help too.', 'Could you send me the final price in a message? I\'ll give you my answer {5}.'], ex: ['work with you', 'the price', '90,000 rupees', '80,000 rupees', 'free delivery', 'by Sunday'],
          talk: [
            { they: 'Hello! Did you get my message about the price?', cue: 'Thank him, and say you want to work with him.', say: 0 },
            { they: 'I\'m happy to hear that. Is there anything you\'d like to change?', cue: 'Ask for one exact change.', say: 1 },
            { they: 'That\'s not easy for me. I\'ll have to think about it.', cue: 'Offer another way.', say: 2 },
            { they: 'OK, I\'ll think about both. Are you talking to anyone else?', cue: 'A surprise! Be honest and calm.', say: 'I may ask one more person. But I really like your work.' },
            { they: 'Thank you. I\'ll look at my numbers tonight.', cue: 'Ask for it in writing, and say when you will answer.', say: 3 },
          ] },
      ],
      checks: ['I started with the good news.', 'I asked for one exact change.', 'I said when I will answer.'], time: '20 to 35 seconds', use: 'Practise it with your own figures before you answer your next offer, or the next time you agree a price.',
    },
    'sp-your-questions': {
      scene: 'The interview is nearly over. Daniel says: "Do you have any questions for us?"', ask: 'What do you say?',
      try: [
        { s: 'No, you\'ve covered everything.', r: 'OK. Well, thanks for coming.', w: 'This is polite and correct. But he may think you are not very interested.' },
        { s: 'Yes. You said the app changes every day. How do you keep it safe?', r: 'Good question! We try each change with a few people first.', w: 'You used something he said, so he knows that you listened.', ok: 1 },
        { s: 'How many leaves will I get?', r: 'Er, the HR team can tell you that.', w: 'It is a fair question, but ask HR. Also, "leaves" for days off is an Indian habit. Say "days of leave".' },
      ],
      learn: [
        { j: 'Start from something they said', o: ['What does your company do, exactly?', 'You said the app is ten years old. What\'s hard to change?'], a: 1, w: 'Both are correct. But the website can tell you what the company does. Ask what only he can tell you.' },
        { j: 'Ask about the job', o: ['What should a new person do in the first three months?', 'After how many months will I get a promotion?'], a: 0, w: 'Both are correct. But asking about a promotion so early can sound impatient. First ask what they need.' },
        { j: 'Ask about the answer', o: ['OK. My next question is about the office.', 'That\'s good to know. What\'s the hardest part of that?'], a: 1, w: 'Both are correct. But a question about his answer shows that you listened.' },
        { j: 'Close', o: ['Thanks, that\'s very clear. I\'m even more interested now.', 'So, how did I do? Did I give the right answers?'], a: 0, w: 'Both are correct. But he usually cannot give you a result on the spot. End with thanks and interest.' },
      ],
      sets: [
        { name: 'Interview', who: 'Daniel', lines: ['Yes. You said {0}. {1}?', 'What should a new person {2} in the first {3}?', 'That\'s good to know. What\'s the hardest part of that?', 'Thanks, that\'s very clear. I\'m even more interested in {4} now.'], ex: ['the app is ten years old', 'What\'s hard to change', 'do', 'three months', 'the job'],
          talk: [
            { they: 'That\'s all from me. Do you have any questions for us?', cue: 'Start from something he said.', say: 0 },
            { they: 'Good question! I could talk about that all day. I\'ll send you something to read about it. What else would you like to know?', cue: 'Ask about the job.', say: 1 },
            { they: 'The main thing is to get to know the team, and to start looking after one small part of the app.', cue: 'Ask about his answer.', say: 2 },
            { they: 'Learning how everything fits together, I think. Now one more from me. What do you need from us to do well?', cue: 'A surprise! Name one or two things.', say: 'Clear goals, and someone I can ask when I\'m new.' },
            { they: 'We can do that. Well, thanks for coming today.', cue: 'Thank him, and say you are interested.', say: 3 },
          ] },
        { name: 'At a school, for your child', who: 'Asha', lines: ['Yes. You said {0}. {1}?', 'What should a new child {2} in the first {3}?', 'That\'s good to know. What\'s the hardest part of that?', 'Thanks, that\'s very clear. I\'m even more interested in {4} now.'], ex: ['the children read every day', 'Who chooses the books', 'learn', 'three months', 'the school'],
          talk: [
            { they: 'So, that\'s our school. Do you have any questions?', cue: 'Start from something she said.', say: 0 },
            { they: 'Good question! The class teacher can tell you more about that. You can talk to her before you go. What else would you like to know?', cue: 'Ask about a new child.', say: 1 },
            { they: 'The main thing is to feel at home here, and to make a friend or two.', cue: 'Ask about her answer.', say: 2 },
            { they: 'The first few mornings, I think. How does your child feel about a new school?', cue: 'A surprise! Give a short answer.', say: 'A little nervous, but excited too.' },
            { they: 'That\'s normal. Well, thanks for coming today.', cue: 'Thank her, and say you are interested.', say: 3 },
          ] },
      ],
      checks: ['I started from something they said.', 'I asked about their answer.', 'I did not ask for my result.'], time: '20 to 35 seconds', use: 'Prepare two questions before your next interview, or before any visit where you will need to ask things.',
    },
  };
  if (root.EN) Object.assign(root.EN.ACTS, ACTS);
  if (typeof module !== 'undefined') module.exports = ACTS;
})(typeof self !== 'undefined' ? self : globalThis);
