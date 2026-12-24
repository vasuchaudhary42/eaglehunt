/* Interviews: your story. Speaking units to act out: the format is explained at the top of acts.js. */
(function (root) {
  'use strict';
  const ACTS = {
    'sp-project': {
      scene: 'You are in a job interview. Daniel says: "Tell me about a project you worked on."', ask: 'How do you start?',
      try: [
        { s: 'We used React, Node and MongoDB.', r: 'OK. And what was it for?', w: 'He hears the tools, but not the project. Start with the problem. The tools can wait.' },
        { s: 'Many people left our payment page without paying. I helped to fix that.', r: 'Interesting. What was going wrong?', w: 'He knows the problem at once, and he wants to hear more.', ok: 1 },
        { s: 'It was a very big project with many parts.', r: 'I see. What did it do?', w: 'This is correct English, but he still does not know what the project was for.' },
      ],
      learn: [
        { j: 'The problem', o: ['I worked on our payment page. The problem was that many people stopped halfway.', 'I worked on a very challenging project.'], a: 0, w: 'Both are correct. But "challenging" is only your opinion. Tell him the problem, and he can see it himself.' },
        { j: 'Your part', o: ['We built the whole page together.', 'There were five of us, and I built the card part.'], a: 1, w: 'Both are correct. But with only "we", he cannot hear what you did. Say the size of the team, and then say "I".' },
        { j: 'One choice, and why', o: ['We discussed about it many times.', 'I chose to fix one page first, because we had only six weeks.'], a: 1, w: '"Discussed about it" is a mistake. Say "we discussed it". Here, name your choice and your reason.' },
        { j: 'The result', o: ['In the end, eight people in ten finished, up from six.', 'In the end, it improved a lot.'], a: 0, w: 'Both are correct. But "a lot" can mean anything. A number is easy to remember.' },
      ],
      sets: [
        { name: 'A project at work', who: 'Daniel', lines: ['I worked on {0}. The problem was that {1}.', '{2}, and I {3}.', 'I chose to {4}, because {5}.', 'In the end, {6}.'], ex: ['our payment page', 'many people stopped halfway', 'There were five of us', 'built the card part', 'fix one page first', 'we had only six weeks', 'eight people in ten finished, up from six'],
          talk: [
            { they: 'Tell me about a project you worked on.', cue: 'Name the project and the problem.', say: 0 },
            { they: 'I see. And what was your part in it?', cue: 'Say how many people, and what you did.', say: 1 },
            { they: 'OK. Tell me about one choice you made.', cue: 'Name the choice, and give your reason.', say: 2 },
            { they: 'Right. And how did it end?', cue: 'Give the result, with a number.', say: 3 },
            { they: 'Thanks. What would you do differently next time?', cue: 'A surprise! Name one thing.', say: 'I\'d ask for opinions earlier. Other people often notice something I missed.' },
          ] },
        { name: 'A project outside work', who: 'Daniel', lines: ['I worked on {0}. The problem was that {1}.', '{2}, and I {3}.', 'I chose to {4}, because {5}.', 'In the end, {6}.'], ex: ['a small app for our building', 'complaints got lost in the group chat', 'There were two of us', 'built the app', 'start with one simple form', 'many people don\'t like new apps', 'about 80 families used it'],
          talk: [
            { they: 'Tell me about something you\'ve made outside work.', cue: 'Name the project and the problem.', say: 0 },
            { they: 'I see. And what was your part in it?', cue: 'Say how many people, and what you did.', say: 1 },
            { they: 'OK. Tell me about one choice you made.', cue: 'Name the choice, and give your reason.', say: 2 },
            { they: 'Right. And how did it end?', cue: 'Give the result, with a number.', say: 3 },
            { they: 'Thanks. What did you learn from it?', cue: 'A surprise! Name one thing.', say: 'I learned to ask people first. It saves a lot of time.' },
          ] },
      ],
      checks: ['I started with the problem, not the tools.', 'I said "I" for my own part.', 'I gave one number.'], time: '25 to 45 seconds', use: 'Choose one project today, and use these four sentences in your next interview.',
    },
    'sp-why-leave': {
      scene: 'You are in a job interview. Anita asks: "Why do you want to leave your job?"', ask: 'What do you say?',
      try: [
        { s: 'My manager is very difficult, and there is too much politics.', r: 'Oh. I\'m sorry to hear that.', w: 'It may be true. But she hears only your side, and she may think you will talk about her team like this too.' },
        { s: 'I\'m looking for a better opportunity.', r: 'Better in what way?', w: 'This is correct English, but it does not tell her the reason. She has to ask again.' },
        { s: 'I\'ve learned a lot there. Now I want to build something new.', r: 'That makes sense. What would you like to build?', w: 'You said something good about your job, and then what you want. Nobody is blamed.', ok: 1 },
      ],
      learn: [
        { j: 'One good thing', o: ['I\'ve been there for four years, and I\'ve learned how to run a big app.', 'I am working there since four years.'], a: 0, w: '"I am working there since four years" is a mistake. Say "I\'ve been working there for four years". Then add one good thing.' },
        { j: 'One plain fact', o: ['My manager never listens.', 'Now the app is finished, and I mostly do small fixes.'], a: 1, w: 'Both are correct. But the sentence about the manager blames a person. Talk about the work.' },
        { j: 'What you want', o: ['I want to build something new.', 'I want growth.'], a: 0, w: 'Both are correct. But "growth" can mean money, a title or new skills. Say what you want to do.' },
        { j: 'Why this company', o: ['I\'m applying to many companies.', 'I saw that you\'re starting a new product, and that\'s why I\'m interested.'], a: 1, w: 'Both are correct. But she wants to know why you chose her company. Name one real thing.' },
      ],
      sets: [
        { name: 'You want to leave', who: 'Anita', lines: ['I\'ve been there for {0}, and I\'ve learned {1}.', 'Now {2}.', 'I want to {3}.', 'I saw that {4}, and that\'s why I\'m interested.'], ex: ['four years', 'how to run a big app', 'the app is finished, and I mostly do small fixes', 'build something new', 'you\'re starting a new product'],
          talk: [
            { they: 'How long have you been in your job, and what have you learned there?', cue: 'Say how long, and one good thing.', say: 0 },
            { they: 'I see. So why do you want to leave?', cue: 'Give one fact about the work. Blame nobody.', say: 1 },
            { they: 'OK. And what will you miss?', cue: 'A surprise! Say something kind.', say: 'The people. We help each other a lot.' },
            { they: 'That\'s nice. What do you want to do next?', cue: 'Say what you want to do.', say: 2 },
            { they: 'And why us?', cue: 'Name one real thing about this company.', say: 3 },
          ] },
        { name: 'You lost your job', who: 'Anita', lines: ['I was there for {0}, and I learned {1}.', '{2}.', 'Now I want to {3}.', 'I saw that {4}, and that\'s why I\'m interested.'], ex: ['three years', 'how to work with customers', 'The company closed my team in March', 'work on one product for a long time', 'your product is growing'],
          talk: [
            { they: 'Tell me about your last job. How long were you there, and what did you learn?', cue: 'Say how long, and one good thing.', say: 0 },
            { they: 'I see. And why did it end?', cue: 'Say what happened, in one calm sentence.', say: 1 },
            { they: 'Thank you for telling me. What do you miss?', cue: 'A surprise! Say something kind.', say: 'The people. We helped each other a lot.' },
            { they: 'That\'s nice. What do you want to do next?', cue: 'Say what you want to do.', say: 2 },
            { they: 'And why us?', cue: 'Name one real thing about this company.', say: 3 },
          ] },
      ],
      checks: ['I said one good thing about the job.', 'I did not blame anyone.', 'I said what I want next, and stopped.'], time: '20 to 35 seconds', use: 'Practise it before your next interview, because this question comes up often.',
    },
    'sp-why-us': {
      scene: 'You are in a job interview. Yuki asks: "Why do you want to work here?"', ask: 'What do you say?',
      try: [
        { s: 'I use your app every week. It\'s so simple that my parents use it too.', r: 'Oh, that\'s good to hear! What do they use it for?', w: 'This is a real detail. She can hear that you know the product.', ok: 1 },
        { s: 'Because you have a very good work culture.', r: 'Thank you. What have you heard about it?', w: 'This is correct English, but people can say it about any company. Name one real thing you know.' },
        { s: 'I want to grow in my career.', r: 'Sure. But why with us?', w: 'This is correct English, but it is true for every job. She asked about this one.' },
      ],
      learn: [
        { j: 'One thing you noticed', o: ['It is a very reputed company.', 'I use your travel app, and I noticed that it now works without the internet.'], a: 1, w: 'Outside India, people do not often say "a reputed company". They say "a well-known company". Better still, name one thing you noticed.' },
        { j: 'Your own work', o: ['I\'ve worked on a delivery app for two years.', 'I\'m perfect for this role.'], a: 0, w: 'Both are correct. But "perfect" is your opinion. Give a fact, and let her decide.' },
        { j: 'What you can give, and learn', o: ['I will get to learn many things here.', 'I can help with slow pages, and I\'d like to learn how you test new ideas.'], a: 1, w: 'Both are correct. But if you talk only about learning, she does not hear how you can help. Say both.' },
      ],
      sets: [
        { name: 'You use their product', who: 'Yuki', lines: ['I use {0}, and I noticed that {1}.', 'I\'ve worked on {2} for {3}.', 'I can help with {4}, and I\'d like to learn {5}.'], ex: ['your travel app', 'it now works without the internet', 'a delivery app', 'two years', 'slow pages', 'how you test new ideas'] },
        { name: 'You only read about them', who: 'Yuki', lines: ['I read about {0}, and I noticed that {1}.', 'I\'ve worked on {2} for {3}.', 'I can help with {4}, and I\'d like to learn {5}.'], ex: ['your work with schools', 'you\'re now in 300 small towns', 'a training app', 'three years', 'apps for cheap phones', 'how teachers use your product'] },
      ],
      talk: [
        { they: 'So, why do you want to work here?', cue: 'Name one real thing you noticed about them.', say: 0 },
        { they: 'I\'m glad you looked at that. And what kind of work have you done?', cue: 'Say what you have worked on, and for how long.', say: 1 },
        { they: 'OK. Are you talking to other companies too?', cue: 'A surprise! Be honest, and stay positive.', say: 'I\'m looking at a few. But I\'m really interested in this one.' },
        { they: 'Thanks for being honest. What can you help us with, and what do you want to learn?', cue: 'Say what you can give, and what you want to learn.', say: 2 },
      ],
      checks: ['I named one real thing about the company.', 'I gave one fact about my own work.', 'I said how I can help, not only what I can learn.'], time: '20 to 35 seconds', use: 'Before your next interview, use the company\'s product or read about it for ten minutes, and find your first sentence.',
    },
    'sp-five-years': {
      scene: 'You are in a job interview. Joseph asks: "Where do you see yourself in five years?"', ask: 'What do you say?',
      try: [
        { s: 'In your chair!', r: 'Ha. So you want my job?', w: 'This is an old joke, and some people do not like it. Give a real answer.' },
        { s: 'I\'d like to lead the design of a big product.', r: 'Good. What kind of product?', w: 'You named the kind of work you want. Now he has something to ask about.', ok: 1 },
        { s: 'I haven\'t really thought about it.', r: 'OK. Well, what do you enjoy?', w: 'It is honest and correct. But he may think you have no plan. Name some work you would like to do more.' },
      ],
      learn: [
        { j: 'The work you want', o: ['After five years I will be a manager.', 'In five years, I\'d like to lead the design of a big product.'], a: 1, w: 'When you count from today, say "in five years", not "after five years". And a kind of work sounds better here than a title.' },
        { j: 'Why you want it', o: ['I enjoy building things more than managing people.', 'I want to reach a high position.'], a: 0, w: 'Both are correct. But what you enjoy tells him more about you than a high position does.' },
        { j: 'How this job helps', o: ['This job will help me, because your product is much bigger than ours.', 'This job is good for my career.'], a: 0, w: 'Both are correct. But he wants to know why it is good for you. Give one reason.' },
        { j: 'How long you want to stay', o: ['I will never leave this company.', 'I\'d like to stay for at least three years and grow here.'], a: 1, w: 'Both are correct. But nobody can really promise "never". Say something you mean.' },
      ],
      sets: [
        { name: 'You want to build', who: 'Joseph', lines: ['In five years, I\'d like to {0}.', 'I enjoy {1} more than {2}.', 'This job will help me, because {3}.', 'I\'d like to stay for {4} and grow here.'], ex: ['lead the design of a big product', 'building things', 'managing people', 'your product is much bigger than ours', 'at least three years'] },
        { name: 'You want to lead people', who: 'Joseph', lines: ['In five years, I\'d like to {0}.', 'I enjoy {1} more than {2}.', 'This job will help me, because {3}.', 'I\'d like to stay for {4} and grow here.'], ex: ['lead a small team', 'teaching people', 'working alone', 'you have many new people to train', 'a long time'] },
      ],
      talk: [
        { they: 'Where do you see yourself in five years?', cue: 'Name the kind of work you want.', say: 0 },
        { they: 'OK. Why do you want that?', cue: 'Say what you enjoy more.', say: 1 },
        { they: 'I see. And how does this job fit in?', cue: 'Give one reason why this job helps.', say: 2 },
        { they: 'And what if your plan changes?', cue: 'A surprise! Be honest and calm.', say: 'That can happen. I\'d talk to my manager about it early.' },
        { they: 'That\'s fair. How long would you like to stay with us?', cue: 'Say how long, and that you want to grow.', say: 3 },
      ],
      checks: ['I said "in five years", not "after five years".', 'I named a kind of work, not only a title.', 'I said how this job helps.'], time: '20 to 30 seconds', use: 'Use it in your next interview, or when your manager asks about your plans.',
    },
    'sp-strengths': {
      scene: 'You are in a job interview. Lakshmi asks: "What are your strengths?"', ask: 'What do you say?',
      try: [
        { s: 'I\'m hardworking, honest and a quick learner.', r: 'Good. Can you give me an example?', w: 'This is correct English, but many people say the same three things. Choose one strength and prove it.' },
        { s: 'I think I\'m a little bit good at fixing bugs.', r: 'Only a little?', w: '"I think" and "a little bit" make you sound unsure. Say "I\'m good at fixing bugs".' },
        { s: 'I\'m good at fixing slow pages. Last year I made our home page three times faster.', r: 'Three times? How did you do that?', w: 'One strength and one fact. It does not sound proud, because it is something you did.', ok: 1 },
      ],
      learn: [
        { j: 'One strength', o: ['I\'m good at fixing slow pages.', 'I have a positive attitude.'], a: 0, w: 'Both are correct. But she cannot check an attitude. Name something you can do.' },
        { j: 'A short story', o: ['I always give my hundred per cent.', 'Last year, our home page took six seconds to open, so I found the slow part and fixed it.'], a: 1, w: 'The usual phrase is "I give a hundred per cent", without "my". But a real example says much more.' },
        { j: 'What happened', o: ['After that, everything was fine.', 'After that, it opened in two seconds.'], a: 1, w: 'Both are correct. But "fine" is hard to picture. A number is clear.' },
        { j: 'What people ask you for', o: ['People often ask me to look at slow pages.', 'I\'m the best developer in my team.'], a: 0, w: 'Both are correct. But "the best" can sound proud. What people ask you for is a fact.' },
      ],
      sets: [
        { name: 'Good at fixing things', who: 'Lakshmi', lines: ['I\'m good at {0}.', '{1}, {2}, so I {3}.', 'After that, {4}.', 'People often ask me to {5}.'], ex: ['fixing slow pages', 'Last year', 'our home page took six seconds to open', 'found the slow part and fixed it', 'it opened in two seconds', 'look at slow pages'] },
        { name: 'Good with people', who: 'Lakshmi', lines: ['I\'m good at {0}.', '{1}, {2}, so I {3}.', 'After that, {4}.', 'People often ask me to {5}.'], ex: ['explaining things in simple words', 'Last month', 'a new colleague was finding our app hard to understand', 'sat with her for half an hour every day', 'she could fix bugs on her own', 'help new people'] },
      ],
      talk: [
        { they: 'What are you good at?', cue: 'Name one thing you can do.', say: 0 },
        { they: 'OK. Can you give me an example?', cue: 'Say when it was, what was wrong, and what you did.', say: 1 },
        { they: 'And what happened then?', cue: 'Give the result.', say: 2 },
        { they: 'I see. What do people at work ask you for?', cue: 'Say what they often ask you to do.', say: 3 },
        { they: 'Good. And can you tell me one more strength?', cue: 'A surprise! Name one more. Keep it short.', say: 'I write things down, so other people can find them later.' },
      ],
      checks: ['I named one strength, not a list.', 'I told one short story.', 'I did not say "I think" or "a little bit".'], time: '25 to 40 seconds', use: 'Use it in your next interview. Choose a strength that the job needs.',
    },
    'sp-why-hire': {
      scene: 'It is the end of a job interview. Daniel told you that their app is slow. Now he asks: "Why should we hire you?"', ask: 'What do you say?',
      try: [
        { s: 'You said your app is slow. I fixed the same problem at my company.', r: 'Really? How did you do it?', w: 'You started with his problem, and you have solved one like it.', ok: 1 },
        { s: 'I\'m hardworking, sincere and always on time.', r: 'Good. And what else?', w: 'This is correct English, but other people will say it too. Talk about his problem.' },
        { s: 'That\'s for you to decide.', r: 'Of course. But I\'d like to hear from you.', w: 'It is true, but you lose your chance to speak. Give him one good reason.' },
      ],
      learn: [
        { j: 'What they need', o: ['I really need this job.', 'You need someone who can make the app faster.'], a: 1, w: 'Both are correct. But he is thinking about what his team needs. Start there.' },
        { j: 'Your proof', o: ['I have nine years of experience.', 'I cut the loading time from six seconds to two.'], a: 1, w: 'Both are correct. But he can see the years in your CV. Tell him one thing you did.' },
        { j: 'Your first month', o: ['In my first month, I\'d find the three slowest pages.', 'I\'ll do whatever you tell me.'], a: 0, w: 'Both are correct. But "whatever you tell me" sounds as if you will only wait for orders. Name one first step.' },
      ],
      sets: [
        { name: 'You have done it before', who: 'Daniel', lines: ['You need someone who can {0}.', 'I\'ve done that {1}. I {2}.', 'In my first month, I\'d {3}.'], ex: ['make the app faster', 'in my current job', 'cut the loading time from six seconds to two', 'find the three slowest pages'],
          talk: [
            { they: 'We\'re talking to other good people too. So why should we hire you?', cue: 'Say what they need.', say: 0 },
            { they: 'Yes, that matters to us. What have you done that\'s similar?', cue: 'Say where you did it, and one result.', say: 1 },
            { they: 'OK. And are you better than the other people?', cue: 'A surprise! Do not judge people you have not met.', say: 'I haven\'t met them, so I can\'t say. But I know this kind of work well.' },
            { they: 'Fair enough. What would you do first here?', cue: 'Name one thing for your first month.', say: 2 },
          ] },
        { name: 'You are missing one skill', who: 'Daniel', lines: ['You need {0}, and I\'m still new to that.', 'I can learn on the job. I {1} in {2}.', 'In my first month, I\'d {3}.'], ex: ['experience with phone apps', 'learned our payment system', 'three weeks', 'fix a few small bugs to learn the app'],
          talk: [
            { they: 'Nobody has every skill we asked for. What about you?', cue: 'Be honest. Name the skill you are missing.', say: 0 },
            { they: 'Thanks for being honest. So why should we hire you?', cue: 'Say what you learned, and how fast.', say: 1 },
            { they: 'OK. But some people already have that skill. Why not choose them?', cue: 'A surprise! Stay calm, and do not judge them.', say: 'I can\'t speak for them. But I know the rest of this work well, and I learn quickly.' },
            { they: 'Fair enough. What would you do first here?', cue: 'Name one thing for your first month.', say: 2 },
          ] },
      ],
      checks: ['I started with what they need.', 'I gave one real result.', 'I named one first step.'], time: '15 to 30 seconds', use: 'Use it near the end of your next interview. Listen for what they need before they ask.',
    },
    'sp-weakness': {
      scene: 'You are in a job interview. Meera asks: "What is your weakness?"', ask: 'What do you say?',
      try: [
        { s: 'I work too hard.', r: 'Hmm. And a real one?', w: 'This is correct English, but it is not really a weakness. She has heard it many times.' },
        { s: 'I don\'t have any weaknesses.', r: 'None at all?', w: 'This is hard to believe. She wants to see that you know yourself.' },
        { s: 'I used to promise dates that were too early. Now I check with my team first.', r: 'That\'s a good habit. When did you start?', w: 'It is real, and you changed something. She can trust that.', ok: 1 },
      ],
      learn: [
        { j: 'A real weakness', o: ['I\'m a perfectionist.', 'I used to ask for help too late.'], a: 1, w: 'Both are correct. But "perfectionist" is a very common answer, and it can sound as if you are hiding something. Choose a small, real one.' },
        { j: 'What it cost', o: ['Once, it cost us four days. That was my fault.', 'It created some issues.'], a: 0, w: 'Both are correct. But "some issues" is not clear. Say what it cost, and that it was your fault.' },
        { j: 'What you do now', o: ['I\'m trying to improve.', 'Now I ask for help after two hours.'], a: 1, w: 'Both are correct. But "trying" does not show any change. Say what you do now.' },
        { j: 'How it is going', o: ['It\'s still not easy, but I haven\'t lost a day since then.', 'Now I\'m perfect at it.'], a: 0, w: 'Both are correct. But "perfect" is hard to believe. A small, honest result is better.' },
      ],
      sets: [
        { name: 'Asking for help', who: 'Meera', lines: ['I\'ve had to work on one thing. I used to {0}.', 'Once, it cost us {1}. That was my fault.', 'Now I {2}.', 'It\'s still not easy, but {3}.'], ex: ['ask for help too late', 'four days', 'ask for help after two hours', 'I haven\'t lost a day since then'] },
        { name: 'Speaking in meetings', who: 'Meera', lines: ['I\'ve had to work on one thing. I used to {0}.', 'Once, it cost us {1}. That was my fault.', 'Now I {2}.', 'It\'s still not easy, but {3}.'], ex: ['stay quiet in meetings', 'a week, because I didn\'t speak up about a problem', 'say at least one thing in every meeting', 'people ask me for my opinion more often'] },
      ],
      talk: [
        { they: 'What is one thing you\'re not so good at?', cue: 'Name one real weakness.', say: 0 },
        { they: 'I see. Was it ever a problem for your team?', cue: 'Say what it cost, and that it was your fault.', say: 1 },
        { they: 'Did someone tell you, or did you see it yourself?', cue: 'A surprise! Answer honestly.', say: 'A bit of both. Someone mentioned it, and then I saw it too.' },
        { they: 'OK. So what do you do now?', cue: 'Name one habit.', say: 2 },
        { they: 'And how is that going?', cue: 'Be honest. Give one small result.', say: 3 },
      ],
      checks: ['I named a real weakness.', 'I said what it cost.', 'I said what I do now, not "I\'m trying".'], time: '20 to 35 seconds', use: 'Use it in your next interview. Do not choose the main skill of the job as your weakness.',
    },
    'sp-hard-problem': {
      scene: 'You are in a job interview. Emma says: "Tell me about a hard problem you solved."', ask: 'How do you start?',
      try: [
        { s: 'First, let me explain our whole system.', r: 'Er, OK. Will it take long?', w: 'She asked about a problem. Start there, and explain the system only if she asks.' },
        { s: 'Our app was losing 300 orders a day, and I had to find out why.', r: 'That\'s a lot. What did you do?', w: 'She knows the problem, how big it was, and your job. She wants the rest of the story.', ok: 1 },
        { s: 'We faced many problems in that project.', r: 'I\'m sure. Can you tell me about one?', w: 'This is correct English, but there is no story yet. Choose one problem.' },
      ],
      learn: [
        { j: 'What went wrong', o: ['Last October, our app started losing about 300 orders a day.', 'It was a very complex issue.'], a: 0, w: 'Both are correct. But "complex" gives her no picture. Say what happened.' },
        { j: 'What you tried first', o: ['I knew the answer at once.', 'First, I thought it was the new update, but I was wrong.'], a: 1, w: 'Both are correct. But then the problem does not sound hard. It is fine to say that your first idea was wrong.' },
        { j: 'What you found', o: ['Then we did the analysis and found the issue.', 'Then I compared good orders with bad ones, and I found that the bank was too slow.'], a: 1, w: 'Both are correct. But "did the analysis" hides your work. Say what you did and what you found.' },
        { j: 'How it ended', o: ['In the end, I gave the bank more time to answer, and we stopped losing orders.', 'In the end, the issue got resolved.'], a: 0, w: 'Both are correct. But "got resolved" does not say who did it. Say "I", and give the result.' },
      ],
      sets: [
        { name: 'Something broke', who: 'Emma', lines: ['{0}, {1}. I had to find out why.', 'First, I thought it was {2}, but I was wrong.', 'Then I {3}, and I found that {4}.', 'In the end, I {5}, and {6}.'], ex: ['Last October', 'our app started losing about 300 orders a day', 'the new update', 'compared good orders with bad ones', 'the bank was too slow', 'gave the bank more time to answer', 'we stopped losing orders'],
          talk: [
            { they: 'Tell me about a hard problem you solved.', cue: 'Say when it was, and what went wrong.', say: 0 },
            { they: 'I see. What did you think it was?', cue: 'Say your first idea. It was wrong.', say: 1 },
            { they: 'That happens. So what did you do next?', cue: 'Say what you did, and what you found.', say: 2 },
            { they: 'OK. Did anyone help you?', cue: 'A surprise! Be fair to your team.', say: 'Yes. I talked it through with a colleague.' },
            { they: 'Good. And how did it end?', cue: 'Say what you did, and the result.', say: 3 },
          ] },
        { name: 'Not enough time', who: 'Emma', lines: ['{0}, {1}. I had to find a way.', 'First, I tried {2}, but it didn\'t work.', 'Then I {3}, and I found that {4}.', 'In the end, I {5}, and {6}.'], ex: ['Last summer', 'two people left our team before a big launch', 'working longer hours', 'made a list of all the work', 'a third of it could wait', 'asked the customer to wait for that part', 'we finished the rest on time'],
          talk: [
            { they: 'Tell me about a time when you didn\'t have enough people or time.', cue: 'Say when it was, and what went wrong.', say: 0 },
            { they: 'That sounds hard. What did you try first?', cue: 'Say what you tried. It did not work.', say: 1 },
            { they: 'That happens. So what did you do next?', cue: 'Say what you did, and what you found.', say: 2 },
            { they: 'OK. Did anyone help you?', cue: 'A surprise! Be fair to your team.', say: 'Yes. I talked it through with a colleague.' },
            { they: 'Good. And how did it end?', cue: 'Say what you did, and the result.', say: 3 },
          ] },
      ],
      checks: ['I started with the problem, not the system.', 'I said one thing that did not work.', 'I said "I" for the things I did.'], time: '30 to 50 seconds', use: 'Choose one real problem this week, and tell it to a friend before your next interview.',
    },
    'sp-conflict-failure': {
      scene: 'You are in a job interview. Anita says: "Tell me about a time you disagreed with someone at work."', ask: 'How do you start?',
      try: [
        { s: 'A colleague wanted to launch early, and I could see why. But I was worried about the tests.', r: 'I see. So what did you do?', w: 'You were fair to your colleague, and then you gave your own view.', ok: 1 },
        { s: 'One guy in my team never listens to anyone.', r: 'Oh. What would he say about you?', w: 'Now the story is about a bad person, not about work. Talk about what you disagreed on.' },
        { s: 'I never disagree with anyone.', r: 'Never? Not even once?', w: 'This is hard to believe. She wants to know what you do when it happens.' },
      ],
      learn: [
        { j: 'A disagreement: their reason', o: ['They had a good reason: a customer was waiting.', 'They didn\'t understand the problem.'], a: 0, w: 'Both are correct. But the sentence about not understanding puts the other person down. Give their reason, and you sound fair.' },
        { j: 'A disagreement: how it ended', o: ['In the end, I was right.', 'In the end, we launched on Monday for a few customers only.'], a: 1, w: 'Both are correct. But "I was right" sounds like a fight you won. Say what you decided.' },
        { j: 'A mistake: say it clearly', o: ['Some customer records got deleted.', 'I deleted some customer records by accident.'], a: 1, w: 'Both are correct. But "got deleted" hides who did it. Say "I", and she will trust you more.' },
        { j: 'A mistake: what you do now', o: ['Now I always make a copy first.', 'I\'ll be more careful next time.'], a: 0, w: 'Both are correct. But "more careful" is only a promise. Name one thing you do now.' },
      ],
      jobs: ['What happened', 'The reason, or the cost', 'What you did', 'How it is now'],
      sets: [
        { name: 'A disagreement', who: 'Anita', lines: ['I disagreed with {0} about {1}.', 'They wanted to {2}, and they had a good reason: {3}.', 'I wanted to {4}, so I {5}.', 'In the end, {6}.'], ex: ['a colleague', 'a launch date', 'launch on Monday', 'a customer was waiting', 'test for one more week', 'showed them two bugs', 'we launched on Monday for a few customers only'],
          talk: [
            { they: 'Tell me about a time you disagreed with someone at work.', cue: 'Say who it was, and what it was about.', say: 0 },
            { they: 'OK. What did the other person want?', cue: 'Say what they wanted, and their good reason.', say: 1 },
            { they: 'I see. And what did you do?', cue: 'Say what you wanted, and what you did.', say: 2 },
            { they: 'And how did it end?', cue: 'Say what you decided. You do not have to win.', say: 3 },
            { they: 'Was it difficult to work together after that?', cue: 'A surprise! Answer calmly.', say: 'No, it was fine. We disagreed about the work. It wasn\'t personal.' },
          ] },
        { name: 'A mistake', who: 'Anita', lines: ['{0}, I {1}.', 'It cost us {2}, and that was my fault.', 'I told {3}, and then I {4}.', 'Now I always {5}.'], ex: ['Last year', 'deleted some customer records by accident', 'about two hours', 'my team at once', 'put the records back', 'make a copy first'],
          talk: [
            { they: 'Tell me about a mistake you made at work.', cue: 'Say when it was, and what you did. Use "I".', say: 0 },
            { they: 'Oh. How bad was it?', cue: 'Say what it cost, and that it was your fault.', say: 1 },
            { they: 'And what did you do?', cue: 'Say who you told, and what you did next.', say: 2 },
            { they: 'How did you feel at that moment?', cue: 'A surprise! Be honest.', say: 'Terrible! But I knew I had to tell someone.' },
            { they: 'I understand. And what do you do differently now?', cue: 'Name one thing you always do.', say: 3 },
          ] },
      ],
      checks: ['I did not blame anyone.', 'I gave their reason, or I said "I" with my mistake.', 'I said how it ended, or what I do now.'], time: '20 to 40 seconds', use: 'Prepare one disagreement and one mistake before your next interview.',
    },
    'sp-leadership': {
      scene: 'You are in a job interview. You have never been a manager. Priya says: "Tell me about a time you led something."', ask: 'How do you start?',
      try: [
        { s: 'I\'ve never been a manager, so I don\'t have an example.', r: 'That\'s OK. It can be something small.', w: 'You do not need to be a manager to lead. Think of a time when people joined your idea.' },
        { s: 'We did a big project, and we finished it on time.', r: 'Good. And what did you do?', w: 'This is correct English, but she hears only "we". She wants to know what you did.' },
        { s: 'Our updates were always late, so I made a plan and asked two people to join me.', r: 'Nice. What was the plan?', w: 'You saw a problem, you started, and other people joined. That is leading.', ok: 1 },
      ],
      learn: [
        { j: 'The problem', o: ['There were so many issues.', 'Every app update took two weeks, and nobody was working on that.'], a: 1, w: 'Both are correct. But "many issues" gives her no picture. Name one problem.' },
        { j: 'What you started', o: ['I started it. I wrote a short plan and shared it.', 'I haven\'t got a chance to lead till now.'], a: 0, w: '"I haven\'t got a chance" usually means "there is no hope". Say "I haven\'t had a chance to lead yet". Better still, name something you started.' },
        { j: 'Someone who was not sure', o: ['One colleague was worried about new bugs, so we tried it on a small part first.', 'I told everyone what to do.'], a: 0, w: 'Both are correct. But giving orders is only a small part of leading. Show that you listened.' },
        { j: 'How it ended', o: ['In the end, everyone was happy.', 'In the end, an update took only two days.'], a: 1, w: 'Both are correct. But "happy" is hard to check. Give a clear result.' },
      ],
      sets: [
        { name: 'At work', who: 'Priya', lines: ['{0}, and nobody was working on that.', 'I started it. I {1}.', '{2}, so we {3}.', 'In the end, {4}.'], ex: ['Every app update took two weeks', 'wrote a short plan and shared it', 'One colleague was worried about new bugs', 'tried it on a small part first', 'an update took only two days'],
          talk: [
            { they: 'Tell me about a time you led something at work.', cue: 'Name the problem.', say: 0 },
            { they: 'I see. And what was your role?', cue: 'Say that you started it, and what you did.', say: 1 },
            { they: 'OK. What did other people think?', cue: 'Name one person\'s worry, and what you did about it.', say: 2 },
            { they: 'And how did it end?', cue: 'Give the result.', say: 3 },
            { they: 'Thanks. Would you do it again?', cue: 'A surprise! Answer, and add one thing you learned.', say: 'Yes, I would. But I\'d talk to people even earlier.' },
          ] },
        { name: 'Outside work', who: 'Priya', lines: ['{0}, and nobody was doing anything about it.', 'I started it. I {1}.', '{2}, so we {3}.', 'In the end, {4}.'], ex: ['Our street had no lights', 'spoke to every family on the street', 'One neighbour was worried about the cost', 'got prices from three companies', 'we had six new lights in two months'],
          talk: [
            { they: 'Tell me about something you led outside work.', cue: 'Name the problem.', say: 0 },
            { they: 'I see. And what was your role?', cue: 'Say that you started it, and what you did.', say: 1 },
            { they: 'OK. What did other people think?', cue: 'Name one person\'s worry, and what you did about it.', say: 2 },
            { they: 'And how did it end?', cue: 'Give the result.', say: 3 },
            { they: 'Thanks. Would you do it again?', cue: 'A surprise! Answer, and add one thing you learned.', say: 'Yes, I would. But I\'d talk to people even earlier.' },
          ] },
      ],
      checks: ['I named one problem.', 'I said what I started.', 'I said how I helped someone who was not sure.'], time: '25 to 40 seconds', use: 'Use it in your next interview. A small story from home or work is enough.',
    },
  };
  if (root.EN) Object.assign(root.EN.ACTS, ACTS);
  if (typeof module !== 'undefined') module.exports = ACTS;
})(typeof self !== 'undefined' ? self : globalThis);
