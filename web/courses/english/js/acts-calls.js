/* Meetings and calls. Speaking units to act out: the format is explained at the top of acts.js. */
(function (root) {
  'use strict';
  const ACTS = {
    'sp-join-start': {
      scene: 'You are leading a video call. Emma has just joined. Yuki is late.', ask: 'How do you start?',
      try: [
        { s: 'Hello, hello. Am I audible?', r: 'Er, yes. I can hear you.', w: '"Am I audible?" is common on calls in India, but it sounds formal elsewhere. Say "Can you hear me OK?"' },
        { s: 'Shall we wait, or shall we start?', r: 'I don\'t know. It\'s up to you.', w: 'This is correct English. But you are leading, so decide, and tell her.' },
        { s: 'Hi Emma. Can you hear me OK?', r: 'Yes, loud and clear. Hi!', w: 'You used her name, and you checked the sound. Now you can both begin.', ok: 1 },
      ],
      learn: [
        { j: 'Say hello and check the sound', o: ['Hi Emma. Can you hear me OK?', 'Hello, is my voice coming?'], a: 0, w: '"Is my voice coming?" is an Indian habit. Say "Can you hear me OK?"' },
        { j: 'Someone is late', o: ['Let\'s wait for Yuki.', 'Let\'s give Yuki two more minutes.'], a: 1, w: 'Both are correct. But with a time limit, everyone knows when you will start.' },
        { j: 'Start, and say the goal', o: ['OK, let\'s start. We need to discuss about the release.', 'OK, let\'s start. We need to choose a release day.'], a: 1, w: 'Do not use "about" after "discuss". Say "discuss the release". Even better, say what you need to decide.' },
        { j: 'Say how long you have', o: ['We have about twenty minutes.', 'It won\'t take long.'], a: 0, w: 'Both are correct. But a number helps people plan their time.' },
      ],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['Hi Emma. Can you hear me OK?', 'Let\'s give {0} two more minutes.', 'OK, let\'s start. We need to {1}.', 'We have about {2}.'], ex: ['Yuki', 'choose a release day', 'twenty minutes'] },
        { name: 'A family video call', who: 'Priya', lines: ['Hi Priya. Can you hear me OK?', 'Let\'s give {0} two more minutes.', 'OK, let\'s start. We need to {1}.', 'We have about {2}.'], ex: ['Rohan', 'choose a gift for Mum and Dad', 'fifteen minutes'] },
      ],
      talk: [
        { they: 'Hello? Is anyone there?', cue: 'Say hello, with her name. Check the sound.', say: 0 },
        { they: 'Yes, loud and clear. Are we waiting for anyone?', cue: 'Someone is late. Give a time limit.', say: 1 },
        { they: 'Sure. (You both wait.) OK, that\'s two minutes.', cue: 'Start, and say what you need to do.', say: 2 },
        { they: 'Right. How long do we have?', cue: 'Say how long.', say: 3 },
        { they: 'OK. I may have to leave a little early. Is that all right?', cue: 'A surprise! Say yes, and say what you will do first.', say: 'That\'s fine. Let\'s do the important part first.' },
      ],
      checks: ['I said her name and checked the sound.', 'I gave a time limit for waiting.', 'I said what we need to do.'], time: '15 to 25 seconds', use: 'Use it to start your next call, at work or with your family.',
    },
    'sp-interrupt': {
      scene: 'Emma is explaining a plan to the team. You see a problem with the date, but she does not stop talking.', ask: 'How do you get in?',
      try: [
        { s: 'Emma, can I come in here? One quick point.', r: 'Sure, go ahead.', w: 'You used her name, asked politely, and said it would be short.', ok: 1 },
        { s: 'One second, one second, one second.', r: 'Oh. Is something wrong?', w: 'Saying it again and again can sound impatient. Say her name once, and ask.' },
        { s: 'No, no. Actually...', r: 'No? You don\'t like the plan?', w: '"No, no" sounds like you disagree with everything. You only have one point about the date.' },
      ],
      learn: [
        { j: 'Get in', o: ['Excuse me, excuse me.', 'Emma, can I add something here?'], a: 1, w: 'Both are correct. But said twice, "excuse me" can sound annoyed. A name and a polite question sound friendly.' },
        { j: 'Make your point', o: ['I\'m worried about the date. March is our busiest month.', 'I think there could be some problems with this plan.'], a: 0, w: 'Both are correct. But one clear worry and one reason are easier to answer.' },
        { j: 'Keep your turn', o: ['Can I just finish this point?', 'Let me complete.'], a: 0, w: '"Complete" needs something after it, like "complete my point". "Can I just finish?" is more natural, and it is polite.' },
        { j: 'Give the turn back', o: ['OK, continue.', 'That\'s all from me. Please go on.'], a: 1, w: 'Both are correct. But "OK, continue" can sound like an order.' },
      ],
      sets: [
        { name: 'In a meeting', who: 'Emma', lines: ['Emma, can I add something here?', 'I\'m worried about {0}. {1}.', 'Can I just finish this point? I think we should {2}.', 'That\'s all from me. Please go on.'], ex: ['the date', 'March is our busiest month', 'wait until April'],
          talk: [
            { they: 'So, this is the plan for the new app. First we tell the customers, and then we...', cue: 'Get in. Use her name.', say: 0 },
            { they: 'Sure, go ahead.', cue: 'Say what worries you, and why.', say: 1 },
            { they: 'I know, but the plan is almost ready, and we...', cue: 'She is cutting in. Keep your turn, and say what you suggest.', say: 2 },
            { they: 'Sorry. Yes, I see. And I...', cue: 'A surprise! You both start to speak at the same time. Let her go first.', say: 'Sorry, go ahead.' },
            { they: 'Thanks. I just wanted to say that I\'ll think about it. Anything else?', cue: 'Give the turn back.', say: 3 },
          ] },
        { name: 'Planning a trip with friends', who: 'Rohan', lines: ['Rohan, can I add something here?', 'I\'m worried about {0}. {1}.', 'Can I just finish this point? I think we should {2}.', 'That\'s all from me. Go on.'], ex: ['the drive', 'It takes nine hours', 'take the train'],
          talk: [
            { they: 'So, this is my plan for the trip. We leave early on Saturday, and then we...', cue: 'Get in. Use his name.', say: 0 },
            { they: 'Yes, of course.', cue: 'Say what worries you, and why.', say: 1 },
            { they: 'I see, but the plan is almost ready, and we...', cue: 'He is cutting in. Keep your turn, and say what you suggest.', say: 2 },
            { they: 'Oh, sorry. OK. And I...', cue: 'A surprise! You both start to speak at the same time. Let him go first.', say: 'Sorry, go ahead.' },
            { they: 'I just wanted to say, let\'s ask the others too. Anything else?', cue: 'Give the turn back.', say: 3 },
          ] },
      ],
      checks: ['I used the person\'s name to get in.', 'I gave one worry and one reason.', 'I kept my turn politely.'], time: '15 to 25 seconds', use: 'Use it once this week, when you have something to say and nobody stops talking.',
    },
    'sp-not-caught': {
      scene: 'You are on a call. Daniel speaks fast and says: "...will send it by Friday." You did not hear the name.', ask: 'What do you say?',
      try: [
        { s: 'Can you repeat again?', r: 'Which part? All of it?', w: '"Repeat" already means "say again", so leave out "again". He also needs to know which part you missed.' },
        { s: 'Sorry, I didn\'t catch the name. Who will send it?', r: 'Marta. She\'s in our London office.', w: 'You asked for one small part. He can answer with one word.', ok: 1 },
        { s: 'Yes, yes, OK.', r: 'Great. Let\'s move on, then.', w: 'He thinks you heard everything. Ask now, because it gets harder later.' },
      ],
      learn: [
        { j: 'Say what you missed', o: ['Sorry, I didn\'t catch the name.', 'I didn\'t get you.'], a: 0, w: '"I didn\'t get you" is an Indian habit. Say "I didn\'t catch that" or, better, name the part you missed.' },
        { j: 'Check a date or a number', o: ['What? Thirteenth?', 'Was that the 13th or the 30th?'], a: 1, w: 'Both are correct. But "What?" can sound rude. Give two choices. If they sound alike, add "one three, or three zero?"' },
        { j: 'Check the meaning', o: ['What is the meaning of "ready"?', 'When you say "ready", do you mean checked by the team?'], a: 1, w: 'Both are correct. But if you say your guess, he can just say yes or no.' },
        { j: 'Say it back', o: ['So you need the report by the 30th. Is that right?', 'OK, understood.'], a: 0, w: 'Both are correct. But if you say it back, he can correct a mistake.' },
      ],
      sets: [
        { name: 'At work', who: 'Daniel', lines: ['Sorry, I didn\'t catch {0}.', 'Was that {1} or {2}?', 'When you say "ready", do you mean {3}?', 'So you need {4} by {2}. Is that right?'], ex: ['the name', 'the 13th', 'the 30th', 'checked by the team', 'the report for Marta'],
          talk: [
            { they: 'Hi. We need something from you. It\'s for... (the line is bad) ...and that\'s all.', cue: 'You missed a part. Say which part.', say: 0 },
            { they: 'Sorry, it\'s a bad line. I\'ve put it in the chat. And we need it by... (the line is bad again).', cue: 'You are not sure about the day. Give two choices.', say: 1 },
            { they: 'The second one. And it has to be ready by then.', cue: 'Check what he means by "ready".', say: 2 },
            { they: 'Yes, exactly. If you have any questions, call Ms Kessler.', cue: 'A surprise! You need to write down the name. Ask how to spell it.', say: 'Could you spell that for me, please?' },
            { they: 'Sure. K, E, double S, L, E, R. Is everything clear now?', cue: 'Say back what he needs, and when.', say: 3 },
          ] },
        { name: 'A call to your bank', who: 'Lakshmi', lines: ['Sorry, I didn\'t catch {0}.', 'Was that {1} or {2}?', 'When you say "the original", do you mean {3}?', 'So I need to bring {4} by {2}. Is that right?'], ex: ['the last part', 'Tuesday', 'Thursday', 'my real ID card, not a copy', 'my ID card and a photo'],
          talk: [
            { they: 'Thanks for calling. For your new bank card, please bring us... (the line is bad).', cue: 'You missed a part. Say which part.', say: 0 },
            { they: 'No problem. I\'ll send you the list by text. And please come in by... (the line is bad again).', cue: 'You are not sure about the day. Give two choices.', say: 1 },
            { they: 'The second one. And please bring the original.', cue: 'Check what she means by "the original".', say: 2 },
            { they: 'Yes, that\'s right. When you come in, ask for Mr Kurien.', cue: 'A surprise! You need to write down the name. Ask how to spell it.', say: 'Could you spell that for me, please?' },
            { they: 'Of course. K, U, R, I, E, N. Is everything clear now?', cue: 'Say back what you need to bring, and when.', say: 3 },
          ] },
      ],
      checks: ['I said which part I missed.', 'I gave two choices for the day.', 'I said it all back at the end.'], time: '15 to 30 seconds', use: 'Use it the next time you miss a name or a number on a call.',
    },
    'sp-buy-time': {
      scene: 'Some customers got the same email twice. Emma asks: "How many people got it?" You know a little, but not the exact number.', ask: 'What do you say?',
      try: [
        { s: 'Umm, actually, basically...', r: 'Yes?', w: 'These words fill the time, but they say nothing. A short silence is better.' },
        { s: 'I will check and revert.', r: 'Revert what?', w: '"Revert" for "reply" is an Indian habit. Say "I\'ll check and tell you by three".' },
        { s: 'Let me think for a second. About 300, but I need to check.', r: 'OK, that helps. Tell me when you know.', w: 'You took a moment, said what you know, and were honest about the rest.', ok: 1 },
      ],
      learn: [
        { j: 'Ask for a moment', o: ['Wait, wait.', 'Give me a second. I\'m looking at the list.'], a: 1, w: 'Both are correct. But "Wait, wait" can sound like an order. Ask for a second, and say what you are doing.' },
        { j: 'Say what you know', o: ['I know it was only on Monday.', 'I don\'t know everything yet.'], a: 0, w: 'Both are correct. But start with the part you know. It already helps her.' },
        { j: 'Say what you are not sure about', o: ['It is around 300, I think so.', 'I\'m not sure about the exact number.'], a: 1, w: '"I think so" is an answer to a question. In a sentence, say "I think it\'s around 300".' },
        { j: 'Promise a time', o: ['I\'ll check and message you by three o\'clock.', 'I\'ll let you know soon.'], a: 0, w: 'Both are correct. But with a time, she does not have to ask you again.' },
      ],
      sets: [
        { name: 'At work', who: 'Emma', lines: ['Give me a second. I\'m {0}.', 'I know {1}.', 'I\'m not sure about {2}.', 'I\'ll check and message you by {3}.'], ex: ['looking at the list', 'it was only on Monday', 'the exact number', 'three o\'clock'],
          talk: [
            { they: 'Hi. Those emails that went out twice: how bad was it?', cue: 'Ask for a moment. Say what you are doing.', say: 0 },
            { they: 'Sure, take your time.', cue: 'Say one thing you know.', say: 1 },
            { they: 'OK. And what don\'t we know yet?', cue: 'Say what you are not sure about.', say: 2 },
            { they: 'I see. When can you tell me?', cue: 'Promise a time.', say: 3 },
            { they: 'Thanks. And could it happen again?', cue: 'A surprise! You do not know. Say so, and promise to check.', say: 'I don\'t want to guess. I\'ll check that too.' },
          ] },
        { name: 'At home', who: 'Meera', lines: ['Give me a second. I\'m {0}.', 'I know {1}.', 'I\'m not sure about {2}.', 'I\'ll check and message you by {3}.'], ex: ['looking at my messages', 'they\'ve changed the tyres', 'the brakes', 'six o\'clock'],
          talk: [
            { they: 'Hi. What\'s happening with the car? Is it still at the garage?', cue: 'Ask for a moment. Say what you are doing.', say: 0 },
            { they: 'OK, no hurry.', cue: 'Say one thing you know.', say: 1 },
            { they: 'All right. Is there anything you\'re not sure about?', cue: 'Say what you are not sure about.', say: 2 },
            { they: 'I see. When can you tell me?', cue: 'Promise a time.', say: 3 },
            { they: 'Thanks. And are they open on Sunday?', cue: 'A surprise! You do not know. Say so, and promise to check.', say: 'I don\'t want to guess. I\'ll check that too.' },
          ] },
      ],
      checks: ['I did not say "umm, actually, basically".', 'I said one thing I know.', 'I promised a time.'], time: '15 to 25 seconds', use: 'Use it the next time someone asks you something and you need a moment.',
    },
    'sp-summarise': {
      scene: 'A meeting is ending. Nobody has said who will do what. Daniel says: "OK, I think that\'s everything."', ask: 'What do you say?',
      try: [
        { s: 'Before we go, can I quickly say what we agreed?', r: 'Yes, please do.', w: 'It is short and polite. You can say it even if it is not your meeting.', ok: 1 },
        { s: 'Any doubts?', r: 'Doubts? No, I think it\'s a good plan.', w: '"Doubts" for "questions" is an Indian habit. Say "Any questions?" But still, nobody has said who will do what.' },
        { s: 'Great. So we\'re all on the same page.', r: 'Yes. I think so.', w: 'This is correct English. But nobody has checked it. Say the plan aloud.' },
      ],
      learn: [
        { j: 'What you agreed', o: ['Before we go, let me check. We had a good talk about the new page.', 'Before we go, let me check. We agreed to start on Monday.'], a: 1, w: 'Both are correct. But people need to hear what you decided, not what you talked about.' },
        { j: 'Who does what, and by when', o: ['Yuki will call the customer by Friday.', 'Someone should call the customer.'], a: 0, w: 'Both are correct. But "someone" often means that nobody does it. Give a name and a day.' },
        { j: 'Your own part', o: ['I\'ll test the page till Thursday.', 'I\'ll test the page by Thursday.'], a: 1, w: 'Both are correct. But "till Thursday" means you keep testing up to Thursday. "By Thursday" means it will be finished on Thursday or before.' },
        { j: 'What is still open', o: ['We still need to agree on the price. Have I missed anything?', 'We\'ll see about the price. Thanks, everyone.'], a: 0, w: 'Both are correct. But say clearly what is open, and give people a chance to add something.' },
      ],
      sets: [
        { name: 'At work', who: 'Daniel', lines: ['Before we go, let me check. We agreed to {0}.', '{1} will {2} by {3}.', 'I\'ll {4} by {5}.', 'We still need to agree on {6}. Have I missed anything?'], ex: ['start on Monday', 'Yuki', 'call the customer', 'Friday', 'test the page', 'Thursday', 'the price'],
          talk: [
            { they: 'OK, I think that\'s everything. Thanks, everyone.', cue: 'Stop them politely. Say what you agreed.', say: 0 },
            { they: 'Yes, that\'s right. And who is doing what?', cue: 'Name one person, one job and a day.', say: 1 },
            { they: 'Good. And what about you?', cue: 'Say your own job, and the day.', say: 2 },
            { they: 'Great. Is anything still open?', cue: 'Say what is open. Then ask if you missed anything.', say: 3 },
            { they: 'Just one thing. Who will write all this down?', cue: 'A surprise! Offer to do it.', say: 'I will. I\'ll send it to everyone today.' },
          ] },
        { name: 'Planning a family party', who: 'Priya', lines: ['Before we go, let me check. We agreed to {0}.', '{1} will {2} by {3}.', 'I\'ll {4} by {5}.', 'We still need to agree on {6}. Have I missed anything?'], ex: ['have the party at home', 'Rohan', 'order the food', 'Friday', 'invite the neighbours', 'Sunday', 'the gift'],
          talk: [
            { they: 'OK, that\'s the party, then. I have to go and cook now.', cue: 'Stop her politely. Say what you agreed.', say: 0 },
            { they: 'Yes, that\'s right. And who is helping us?', cue: 'Name one person, one job and a day.', say: 1 },
            { they: 'Good. And what about you?', cue: 'Say your own job, and the day.', say: 2 },
            { they: 'Lovely. Is anything still open?', cue: 'Say what is open. Then ask if you missed anything.', say: 3 },
            { they: 'Just one thing. Who will tell the rest of the family?', cue: 'A surprise! Offer to do it.', say: 'I will. I\'ll send everyone a message today.' },
          ] },
      ],
      checks: ['I said what we agreed.', 'I gave a name and a day.', 'I said "by" with the day, not "till".'], time: '20 to 35 seconds', use: 'Use it in the last two minutes of your next meeting.',
    },
    'sp-client-call': {
      scene: 'Joseph is a customer. He wants a new page by the 20th. You are not sure you can finish it. He asks: "Can you promise the 20th?"', ask: 'What do you say?',
      try: [
        { s: 'Yes, yes, no problem.', r: 'Great! I\'ll tell my boss it\'s the 20th.', w: 'He heard a promise. But you are not sure, so do not say yes yet.' },
        { s: 'I can\'t promise that today. I\'ll tell you on Thursday.', r: 'OK. Thursday is fine.', w: 'You were honest, and he knows when he will get an answer.', ok: 1 },
        { s: 'We will try our best.', r: 'So, is that a yes?', w: 'This is correct English. But he cannot plan with it. Tell him when you will know.' },
      ],
      learn: [
        { j: 'Show that you understand', o: ['I see. So you need it by the 20th.', 'Yes, yes. By the 20th.'], a: 0, w: 'Both are correct. But here, "yes, yes" can sound like a promise. "I see" only shows that you are listening.' },
        { j: 'Give the good news', o: ['The work is going well.', 'The good news is that the first part is ready.'], a: 1, w: 'Both are correct. But it is better to name one thing that is finished.' },
        { j: 'Say what you can\'t promise', o: ['I can\'t promise that yet. I\'ll know on Thursday.', 'It is not possible.'], a: 0, w: 'Both are correct. But "It is not possible" is a hard no, and you do not know yet. Say when you will know.' },
        { j: 'Offer something', o: ['Please adjust a little.', 'What I can do is show you the first part tomorrow.'], a: 1, w: '"Please adjust" is an Indian habit. Say "Could you be a little flexible?" But first, offer something you can really do.' },
      ],
      sets: [
        { name: 'With a customer', who: 'Joseph', lines: ['I see. So you need it {0}.', 'The good news is that {1}.', 'I can\'t promise that yet. I\'ll know {2}.', 'What I can do is {3}.'], ex: ['by the 20th', 'the first part is ready', 'on Thursday', 'show you the first part tomorrow'],
          talk: [
            { they: 'Hi. I\'m calling about the new page. My boss asks me about it every day.', cue: 'Show that you understand. Say when he needs it.', say: 0 },
            { they: 'Yes, we really do. How is it going?', cue: 'Give one piece of good news.', say: 1 },
            { they: 'OK. So can you promise that we\'ll have it on time?', cue: 'Do not say yes. Say when you will know.', say: 2 },
            { they: 'Hmm. I need something for my boss before that.', cue: 'Offer one thing you can really do.', say: 3 },
            { they: 'OK, that would help. Oh, and can we add one more page?', cue: 'A surprise! Do not say yes or no. Say you will ask.', say: 'Let me ask the team first. Then I\'ll call you.' },
          ] },
        { name: 'Helping a neighbour', who: 'Anita', lines: ['I see. So you need it {0}.', 'The good news is that {1}.', 'I can\'t promise that yet. I\'ll know {2}.', 'What I can do is {3}.'], ex: ['by Saturday', 'I\'ve found the problem', 'tomorrow evening', 'lend you my old laptop'],
          talk: [
            { they: 'Hi! Thanks for looking at our laptop. My son has an exam soon.', cue: 'Show that you understand. Say when she needs it.', say: 0 },
            { they: 'Yes, if possible. How is it going?', cue: 'Give one piece of good news.', say: 1 },
            { they: 'Oh, good. So will it be ready in time?', cue: 'Do not say yes. Say when you will know.', say: 2 },
            { they: 'I see. But he has to study tonight. What can we do?', cue: 'Offer one thing you can really do.', say: 3 },
            { they: 'That\'s so kind of you. Could you look at my phone too?', cue: 'A surprise! Do not promise a day. Say what comes first.', say: 'Let me finish the laptop first. Then I\'ll look at it.' },
          ] },
      ],
      checks: ['I showed that I understand what they need.', 'I did not promise a day I am not sure of.', 'I offered one thing I can do.'], time: '20 to 30 seconds', use: 'Use it the next time someone wants a date and you are not sure.',
    },
  };
  if (root.EN) Object.assign(root.EN.ACTS, ACTS);
  if (typeof module !== 'undefined') module.exports = ACTS;
})(typeof self !== 'undefined' ? self : globalThis);
