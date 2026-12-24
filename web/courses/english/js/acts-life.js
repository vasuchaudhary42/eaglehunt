/* Life outside work: phone calls, shops, the doctor, thanks, opinions, stories. Speaking units to act out: the format is explained at the top of acts.js. */
(function (root) {
  'use strict';
  const ACTS = {
    'sp-phone': {
      scene: 'Your parcel is late. You call the courier company. Joseph answers: "Good morning. How can I help?"', ask: 'What do you say first?',
      try: [
        { s: 'Hello, Vikram this side.', r: 'Sorry, who\'s calling?', w: '"This side" is an Indian habit. On the phone, say "This is Vikram".' },
        { s: 'Hi, this is Vikram. My parcel hasn\'t come yet.', r: 'OK, Vikram. Do you have the order number?', w: 'He knows your name and your problem. He can start to help.', ok: 1 },
        { s: 'I have a problem with my order.', r: 'I see. Who is calling, please? And what is the problem?', w: 'This is correct English, but he has to ask for everything. Say your name and the exact problem.' },
      ],
      learn: [
        { j: 'Your name and the reason', o: ['Hi, this is Vikram. I\'m calling about my parcel.', 'Hi, I am Vikram speaking. It\'s about my parcel.'], a: 0, w: '"I am Vikram speaking" mixes two sentences. Say "This is Vikram", or just "Vikram speaking".' },
        { j: 'A number', o: ['It\'s triple four, double two, nine.', 'It\'s four four four, two two nine.'], a: 1, w: 'Both are correct. But "triple" can confuse people in some countries. Single numbers in small groups are clear everywhere.' },
        { j: 'A letter they may not hear', o: ['It\'s V for Victor.', 'It\'s V, not B.'], a: 0, w: 'Both are correct. But V and B sound almost the same on the phone. A word makes the letter clear.' },
        { j: 'A good time', o: ['Any time is fine.', 'Tuesday morning is good for me.'], a: 1, w: 'Both are correct. But with "any time", you may wait at home all day.' },
        { j: 'Say it back', o: ['OK, OK. Bye.', 'So that\'s Tuesday morning. Thank you.'], a: 1, w: 'Say the day and time again before you hang up. If something is wrong, you will both hear it.' },
      ],
      jobs: ['Your name and the reason', 'The number', 'A good time', 'Say it back'],
      sets: [
        { name: 'A late parcel', who: 'Joseph', lines: ['Hi, this is {0}. I\'m calling about my parcel. It {1}.', 'It\'s {2}.', '{3} is good for me.', 'So that\'s {3}. Thank you for your help.'], ex: ['Vikram', 'hasn\'t come yet', 'four eight two, one three seven', 'Tuesday morning'],
          talk: [
            { they: 'Good morning, Swift Couriers. How can I help?', cue: 'Say your name, and what is wrong.', say: 0 },
            { they: 'I\'m sorry about that. What\'s the order number, please?', cue: 'Say the number in small groups.', say: 1 },
            { they: 'Sorry, the line is bad. Could you say that again?', cue: 'A surprise! Say the number again, slowly.', say: 'Sure. It\'s {2}.' },
            { they: 'Got it, thank you. I\'ll send someone to you. What day and time are good for you?', cue: 'Give a day and a time.', say: 2 },
            { they: 'OK, that\'s booked for you.', cue: 'Say the day and time back, and thank him.', say: 3 },
          ] },
        { name: 'At the dentist', who: 'Lakshmi', lines: ['Hi, this is {0}. I\'m calling because {1}.', 'It\'s {2}.', '{3} is good for me.', 'So that\'s {3}. Thank you for your help.'], ex: ['Vikram', 'I need a check-up', 'nine eight two two, zero one four, seven three six', 'Saturday at ten'],
          talk: [
            { they: 'Hello, City Dental. How can I help?', cue: 'Say your name, and why you want to see the dentist.', say: 0 },
            { they: 'OK, I can help with that. What\'s your phone number, please?', cue: 'Say the number in small groups.', say: 1 },
            { they: 'Sorry, the line is bad. Could you say that again?', cue: 'A surprise! Say the number again, slowly.', say: 'Sure. It\'s {2}.' },
            { they: 'Got it, thank you. What day and time are good for you?', cue: 'Give a day and a time.', say: 2 },
            { they: 'OK, that\'s booked for you.', cue: 'Say the day and time back, and thank her.', say: 3 },
          ] },
      ],
      checks: ['I said "This is" and my name.', 'I said the number in small groups.', 'I said the day and time back.'], time: '20 to 30 seconds', use: 'Use it on your next call to a shop, a clinic or a delivery company.',
    },
    'sp-eating-travel': {
      scene: 'You are in a busy café in London. You want a coffee to drink outside. The woman at the counter says: "Next, please!"', ask: 'What do you say?',
      try: [
        { s: 'I want one coffee.', r: 'OK. What kind? For here, or to take away?', w: 'This is correct English, but "I want" can sound rude to a stranger. Say "Can I have".' },
        { s: 'One cappuccino, parcel please.', r: 'Sorry, a parcel?', w: 'Using "parcel" for food is an Indian habit. Say "to take away".' },
        { s: 'Can I have a cappuccino to take away, please?', r: 'Sure! Anything else?', w: 'It is polite, and she knows everything she needs.', ok: 1 },
      ],
      learn: [
        { j: 'Ask for what you want', o: ['Can I have the tomato soup, please?', 'Give me the tomato soup.'], a: 0, w: 'Both are correct. But "Give me" can sound like an order. "Can I have" works in any shop or restaurant.' },
        { j: 'Check one thing', o: ['Is it veg or non-veg?', 'Does it have any meat in it?'], a: 1, w: '"Non-veg" is an Indian word. People in other countries may not know it. Ask about the exact food: meat, fish or egg.' },
        { j: 'Something is wrong', o: ['This is wrong. Take it back.', 'Sorry, I think there\'s a mistake. I ordered the tomato soup.'], a: 1, w: 'Both are correct. But "I think there\'s a mistake" blames nobody, and it says what you ordered.' },
        { j: 'Something nice, then one more request', o: ['That was lovely, thank you. Could I have the bill, please?', 'The food was too good. Could I have the bill, please?'], a: 0, w: 'Using "too good" as praise is an Indian habit. "Too" means more than you want. Say "really good" or "lovely".' },
      ],
      sets: [
        { name: 'At a restaurant', who: 'Daniel', lines: ['Can I have {0}, please?', 'Does it have any {1} in it?', 'Sorry, I think there\'s a mistake. I ordered {0}.', 'It was {2}, thank you. Could I have the bill, please?'], ex: ['the tomato soup', 'meat', 'lovely'],
          talk: [
            { they: 'Hello! What would you like?', cue: 'Ask for one thing.', say: 0 },
            { they: 'Of course. Do you have any questions about it?', cue: 'Check what is in it.', say: 1 },
            { they: 'I asked in the kitchen, and no, there\'s none at all. Here\'s your food. One fish pie!', cue: 'He comes back later with the wrong food. Say what you ordered.', say: 2 },
            { they: 'Oh, I\'m so sorry! I\'ll change it now. Can I get you a drink while you wait?', cue: 'A surprise! Ask for something simple.', say: 'Just some water, please.' },
            { they: 'Hello again! How was everything?', cue: 'You have finished eating. Say something nice, and ask for the bill.', say: 3 },
          ] },
        { name: 'At a hotel', who: 'Emma', lines: ['Can I check in, please? The name is {0}.', 'Does the price include {1}?', 'Sorry, I think there\'s a mistake. I booked {2}.', 'It\'s {3}, thank you. Could I have {4}, please?'], ex: ['Vikram Verma', 'breakfast', 'a double room for two nights', 'lovely', 'the wifi password'],
          talk: [
            { they: 'Good evening, and welcome!', cue: 'Ask to check in, and give your name.', say: 0 },
            { they: 'Thank you. Yes, I have your booking. Do you have any questions about it?', cue: 'Ask if something is in the price.', say: 1 },
            { they: 'Yes, it does. Here\'s your key. It\'s a single room with no window, for one night.', cue: 'This is not what you booked. Say what you booked.', say: 2 },
            { they: 'I\'m so sorry! You\'re right. Here\'s the key to the right room. Do you need any help with your bags?', cue: 'A surprise! Say no politely.', say: 'No, thank you. I can manage.' },
            { they: 'Hello again, it\'s Emma from the front desk. How is your room?', cue: 'You are in your room, and she calls you. Say something nice, and ask for one thing.', say: 3 },
          ] },
      ],
      checks: ['I asked with "Can I have" or "Could I have".', 'I said "I think there\'s a mistake".', 'I said "please" and "thank you".'], time: '15 to 30 seconds', use: 'Use "Can I have" the next time you order food or a coffee.',
    },
    'sp-services': {
      scene: 'You are at the doctor\'s. Your throat hurts. Dr Asha says: "Hello. What can I do for you?"', ask: 'What do you tell her?',
      try: [
        { s: 'I\'ve had a sore throat for three days. It hurts when I eat.', r: 'I see. Let me have a look.', w: 'She knows what is wrong, how long, and how bad it is.', ok: 1 },
        { s: 'I\'m not feeling well, doctor.', r: 'I\'m sorry to hear that. What is wrong?', w: 'This is correct English, but she does not know anything yet. Name the problem.' },
        { s: 'My throat is paining since three days.', r: 'Your throat hurts? For three days?', w: '"Is paining since three days" is an Indian habit. Say "My throat has been hurting for three days".' },
      ],
      learn: [
        { j: 'What, and for how long', o: ['I am having a cough since one week.', 'I\'ve had a cough for a week.'], a: 1, w: 'It started before and it is still here, so say "I\'ve had". For a length of time, say "for": "for a week".' },
        { j: 'How bad it is', o: ['It wakes me up at night.', 'It\'s very bad.'], a: 0, w: 'Both are correct. But "very bad" is different for everyone. Say what it does to you.' },
        { j: 'What you tried', o: ['I\'ve taken some medicine.', 'I\'ve tried cough syrup, but that hasn\'t helped.'], a: 1, w: 'Both are correct. But the name, and what happened, help the doctor to choose the next step.' },
        { j: 'What comes next', o: ['What should I do if it doesn\'t get better?', 'What I should do if it doesn\'t get better?'], a: 0, w: 'In a question, "should" comes before "I": "What should I do?"' },
      ],
      sets: [
        { name: 'At the doctor\'s', who: 'Dr Asha', lines: ['I\'ve had {0} for {1}.', 'It {2}.', 'I\'ve tried {3}, but that hasn\'t helped.', 'What should I do if {4}?'], ex: ['a bad cough', 'a week', 'wakes me up at night', 'cough syrup', 'it doesn\'t get better'],
          talk: [
            { they: 'Hello. What can I do for you?', cue: 'Say what is wrong, and for how long.', say: 0 },
            { they: 'I\'m sorry to hear that. How bad is it?', cue: 'Say what it does to you.', say: 1 },
            { they: 'I see. What have you tried so far?', cue: 'Name one thing, and say it did not help.', say: 2 },
            { they: 'OK. Take these tablets twice a day, after food.', cue: 'Ask what to do if there is a problem.', say: 3 },
            { they: 'Just call me, and I\'ll help you. Do you have my number?', cue: 'A surprise! Say no, and ask for it.', say: 'No, I don\'t. Could you write it down for me, please?' },
          ] },
        { name: 'To your landlord', who: 'Ramesh', lines: ['I\'ve had a problem with {0} for {1}.', 'It {2}.', 'I\'ve tried {3}, but that hasn\'t helped.', 'What should I do if {4}?'], ex: ['the water heater', 'three days', 'turns itself off every ten minutes', 'turning it off and on', 'nobody comes'],
          talk: [
            { they: 'Hello. Is everything all right in the flat?', cue: 'Say what is wrong, and for how long.', say: 0 },
            { they: 'Oh, I didn\'t know. What happens, exactly?', cue: 'Say exactly what happens.', say: 1 },
            { they: 'I see. What have you tried so far?', cue: 'Name one thing, and say it did not help.', say: 2 },
            { they: 'OK. I\'ll send someone to look at it this week.', cue: 'Ask what to do if there is a problem.', say: 3 },
            { they: 'Then call me, and I\'ll come myself. Is it OK if I give your number to the repair person?', cue: 'A surprise! Agree, and ask for a call first.', say: 'Yes, that\'s fine. Please ask them to call me first.' },
          ] },
      ],
      checks: ['I said "I\'ve had", and "for" with the time.', 'I said what the problem does.', 'I asked what to do next.'], time: '15 to 30 seconds', use: 'Use it the next time you see a doctor or call someone to repair something.',
    },
    'sp-thanks-sorry': {
      scene: 'You are meeting your friend Meera for lunch. You are ten minutes late. She is already at the table.', ask: 'What do you say?',
      try: [
        { s: 'Extremely sorry for the inconvenience caused.', r: '(She laughs.) You sound like my bank!', w: 'This is correct English, but it is for a formal letter. It is too big for a friend and ten minutes.' },
        { s: 'Sorry I\'m late. Thanks for waiting.', r: 'No problem! Sit down. I\'m hungry!', w: 'One short sorry and one thank you. That is the right size.', ok: 1 },
        { s: 'Sorry, sorry, sorry! I\'m so, so sorry!', r: 'It\'s OK! Really, it\'s fine. Please sit down.', w: 'This is correct English, but one "sorry" is enough for ten minutes. Now she has to make you feel better.' },
      ],
      learn: [
        { j: 'Say something nice', o: ['I really like your new sofa. How much did it cost?', 'I really like your new sofa. The colour is lovely.'], a: 1, w: 'Both are correct. But many people find a question about the price too personal. One nice detail is better.' },
        { j: 'Thank them', o: ['Thanks for watering my plants. It really helped.', 'Thank you so much for everything.'], a: 0, w: 'Both are correct. But a thank you sounds more real when you name the exact thing.' },
        { j: 'Answer a thank you', o: ['Mention not.', 'You\'re welcome. Any time.'], a: 1, w: '"Mention not" is an Indian habit. Say "You\'re welcome", "No problem" or "Any time".' },
        { j: 'Say sorry', o: ['I\'m sorry I forgot your birthday.', 'I\'m sorry if you felt bad.'], a: 0, w: 'Both are correct. But "if you felt bad" can sound as if you did nothing wrong. Say what you did.' },
        { j: 'Say what you will change', o: ['Next time, I\'ll put it in my phone.', 'It won\'t happen again.'], a: 0, w: 'Both are correct. But one real step is easier to believe than a promise.' },
      ],
      sets: [
        { name: 'With a neighbour', who: 'Anita', lines: ['I really like {0}.', 'Thanks for {1}. It really helped.', 'You\'re welcome. Any time.', 'I\'m sorry I {2}.', 'Next time, I\'ll {3}.'], ex: ['your new sofa', 'watering my plants', 'forgot your birthday', 'put it in my phone'] },
        { name: 'At work', who: 'Yuki', lines: ['I really liked {0}.', 'Thanks for {1}. It really helped.', 'You\'re welcome. Any time.', 'I\'m sorry I {2}.', 'Next time, I\'ll {3}.'], ex: ['your talk yesterday', 'checking my report', 'missed your call', 'send you a message'] },
      ],
      talk: [
        { they: 'Hi! It\'s good to see you.', cue: 'Say something nice about one thing.', say: 0 },
        { they: 'Oh, thank you! That\'s nice to hear.', cue: 'Now thank her for one exact thing.', say: 1 },
        { they: 'I was happy to do it. And thank you for helping me last week.', cue: 'Answer her thank you.', say: 2 },
        { they: 'You look a little worried. Is something wrong?', cue: 'Say sorry for one thing. Do not use "if".', say: 3 },
        { they: 'Thanks for telling me. Don\'t worry about it.', cue: 'Say what you will do next time.', say: 4 },
        { they: 'That\'s kind of you. By the way, your English is really good!', cue: 'A surprise! Say thank you. Do not say "No, no".', say: 'Thank you! I practise every day.' },
      ],
      checks: ['I thanked her for one exact thing.', 'I said sorry once, with no "if".', 'I said "You\'re welcome", not "Mention not".'], time: '20 to 30 seconds', use: 'Thank one person at home today, and name the exact thing they did.',
    },
    'sp-opinion': {
      scene: 'You and your friends are planning a holiday in May. Most people want Goa. You want the hills. Meera asks: "What do you think?"', ask: 'What do you say?',
      try: [
        { s: 'According to me, the hills are best.', r: 'Hmm. Why?', w: 'Use "according to" for other people, not for yourself. Say "I think". And give a reason, so that she does not have to ask.' },
        { s: 'Anything is fine.', r: 'Great, so it\'s Goa!', w: 'This is polite and correct. But you had an idea, and nobody heard it.' },
        { s: 'I think we should go to the hills. Goa is very hot in May.', r: 'That\'s true. I didn\'t think of that.', w: 'Your idea and one reason. Now the others can think about it.', ok: 1 },
      ],
      learn: [
        { j: 'Your idea', o: ['I think we should go by train.', 'I am thinking we should go by train.'], a: 0, w: 'Both are correct. But "I am thinking" can sound as if you are not sure yet. "I think" is clearer.' },
        { j: 'Your reason', o: ['It\'s better, and everyone knows that.', 'It\'s cheaper, and we can sleep on the way.'], a: 1, w: 'Both are correct. But "better" does not say why, and "everyone knows that" can sound rude.' },
        { j: 'When someone does not agree', o: ['I am not agree with you.', 'That\'s a good point, but I still think we should go by train.'], a: 1, w: '"I am not agree" is wrong. Say "I don\'t agree". It is softer to start with "That\'s a good point".' },
        { j: 'Bring in someone else', o: ['Rohan, what do you think?', 'So, it\'s decided.'], a: 0, w: 'Both are correct. But a question with a name lets a quiet person speak.' },
      ],
      sets: [
        { name: 'Planning a trip', who: 'Meera', lines: ['I think we should {0}.', 'It\'s {1}, and {2}.', 'That\'s a good point, but I still think we should {0}.', '{3}, what do you think?'], ex: ['go by train', 'cheaper', 'we can sleep on the way', 'Rohan'] },
        { name: 'At work', who: 'Emma', lines: ['I think we should {0}.', 'It\'s {1}, and {2}.', 'That\'s a good point, but I still think we should {0}.', '{3}, what do you think?'], ex: ['start the meeting at ten', 'easier for people with children', 'we can answer our emails first', 'Daniel'] },
      ],
      talk: [
        { they: 'OK, everyone, we need to decide today. Any ideas?', cue: 'Say your idea.', say: 0 },
        { they: 'Interesting. Why do you say that?', cue: 'Give your reason.', say: 1 },
        { they: 'I see. But some people may not like it.', cue: 'Say that it is a good point. Then say your idea again.', say: 2 },
        { they: 'OK. And if most people want something else?', cue: 'A surprise! Show that you can change.', say: 'Then I\'m happy to go with the group.' },
        { they: 'That\'s fair. Let\'s hear from someone else.', cue: 'Ask one person, by name.', say: 3 },
      ],
      checks: ['I said "I think", not "According to me".', 'I gave a reason.', 'I asked someone else, by name.'], time: '15 to 30 seconds', use: 'Use it the next time your family or friends choose a film, a place or a restaurant.',
    },
    'sp-tell-story': {
      scene: 'It is Monday morning. Your friend Daniel asks: "How was your weekend?" You went to the beach, and it rained a lot.', ask: 'How do you start?',
      try: [
        { s: 'Fun, but very wet! We went to the beach on Saturday.', r: 'Oh no! Did it rain?', w: 'It is short, and it makes him want to hear more.', ok: 1 },
        { s: 'It was good. Nothing much.', r: 'OK, nice. (He goes back to his coffee.)', w: 'This is correct English, but your story is lost. Give him one small piece of it.' },
        { s: 'We went to the beach and enjoyed a lot.', r: 'Nice. What did you enjoy?', w: '"Enjoyed" needs a word like "it" after it. Say "We really enjoyed it". And the best part, the rain, is missing.' },
      ],
      learn: [
        { j: 'When, who and where', o: ['On Saturday, my brother and I had gone to the beach.', 'On Saturday, my brother and I went to the beach.'], a: 1, w: 'For one finished event in the past, use the simple past: "we went".' },
        { j: 'The moment it changed', o: ['We were having lunch when it started to rain.', 'After that, it rained.'], a: 0, w: 'Both are correct. But "We were having lunch when" puts the listener there with you.' },
        { j: 'What you did', o: ['So we ran to a tea stall and waited there.', 'So we managed somehow.'], a: 0, w: 'Both are correct. But "managed somehow" hides the best part. Say what you did.' },
        { j: 'The end, and a question', o: ['So, yes. That\'s it.', 'In the end, it was the best part of the day. How was your weekend?'], a: 1, w: 'Both are correct. But a clear end and a question give the other person something to say.' },
      ],
      sets: [
        { name: 'Your weekend', who: 'Daniel', lines: ['{0}, {1} and I {2}.', 'We were {3} when {4}.', 'So we {5}.', 'In the end, {6}. How was your weekend?'], ex: ['On Saturday', 'my brother', 'went to the beach', 'having lunch', 'it started to rain', 'ran to a tea stall and waited there', 'it was the best part of the day'],
          talk: [
            { they: 'Hi! What did you do at the weekend?', cue: 'Say when, who and where.', say: 0 },
            { they: 'Oh, yes? Tell me more.', cue: 'Say what you were doing, and what happened.', say: 1 },
            { they: 'Really? And then?', cue: 'Say what you did.', say: 2 },
            { they: 'What a story! Did you take any photos?', cue: 'A surprise! Give a short, honest answer.', say: 'No, I completely forgot!' },
            { they: 'Ha! I always forget too. So, how did it end?', cue: 'Say how it ended. Then ask about his weekend.', say: 3 },
          ] },
        { name: 'A travel story', who: 'Priya', lines: ['{0}, {1} and I {2}.', 'We were {3} when {4}.', 'So we {5}.', 'In the end, {6}. Has anything like that ever happened to you?'], ex: ['Last year', 'my sister', 'took the night train to Mumbai', 'sleeping', 'the train stopped for three hours', 'shared our food with the people near us', 'we made three new friends'],
          talk: [
            { they: 'I love travel stories. Do you have one?', cue: 'Say when, who and where.', say: 0 },
            { they: 'Oh, yes? Tell me more.', cue: 'Say what you were doing, and what happened.', say: 1 },
            { they: 'Really? And then?', cue: 'Say what you did.', say: 2 },
            { they: 'What a story! Did you take any photos?', cue: 'A surprise! Give a short, honest answer.', say: 'No, I completely forgot!' },
            { they: 'Ha! I always forget too. So, how did it end?', cue: 'Say how it ended. Then ask her a question.', say: 3 },
          ] },
      ],
      checks: ['I said "we went", not "we had gone".', 'I said "We were ... when ...".', 'I ended with a question.'], time: '20 to 40 seconds', use: 'Tell one small story when someone asks about your weekend.',
    },
  };
  if (root.EN) Object.assign(root.EN.ACTS, ACTS);
  if (typeof module !== 'undefined') module.exports = ACTS;
})(typeof self !== 'undefined' ? self : globalThis);
