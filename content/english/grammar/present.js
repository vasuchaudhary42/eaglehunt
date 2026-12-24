// Grammar topic "present". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: 'present',
  name: 'Present simple tense',
  title: 'I work, he works',
  level: 'core',
  needs: [ 'be' ],
  hook: "Use it for habits and facts. I, you, we and they: work, do, have. He, she and it: works, does, has.",
  use: "For what you do every day, what is always true, what you like, need or have, and what a timetable says.",
  glance: {
    cols: ['You want to', 'I, you, we, they', 'he, she, it'],
    rows: [
      ['Say it', 'I work.', 'She work*s*.'],
      ['Say no', "I *don't* work.", "She *doesn't* work."],
      ['Ask', '*Do* you work?', '*Does* she work?'],
      ['Answer', "Yes, I *do*. No, I *don't*.", "Yes, she *does*. No, she *doesn't*."],
      ['Use have', 'I *have* a car.', 'She *has* a car.'],
    ],
  },
  steps: [
    {
      name: 'When do I use this tense?',
      say: ['Use it for what is usual or always true. It is not about this moment: "I work in Pune" is true today, last month and next month.'],
      tables: [{
        cols: ['Use it for', 'Example'],
        rows: [
          ['Something you do again and again', 'I *get* up at seven.'],
          ['Something always true, or true for a long time', 'My sister *lives* in Delhi.'],
          ['What you like, think, know, need or have', 'I *need* some help.'],
          ['A timetable, even for tomorrow', 'The train *leaves* at six tomorrow.'],
          ['The future after when, if, until, as soon as', "I'll call you when I *get* home."],
        ],
      }],
      not: { wrong: "I'll call you when I will get home.", right: "I'll call you when I get home." },
      try: { q: '"My father drinks tea." Is he drinking tea now?', options: ['Yes, right now', 'We do not know: it is his habit', 'No, he stopped'], answer: 1, why: 'This tense tells you what he usually does, not what he is doing at this moment.' },
    },
    {
      name: 'When do I add -s to the verb?',
      say: ['Add -s after he, she and it. After I, you, we and they, the verb stays as it is.'],
      tables: [
        {
          cols: ['Who', 'Verb', 'Example'],
          rows: [
            ['I', 'work', 'I work in Pune.'],
            ['You', 'work', 'You work hard.'],
            ['We', 'work', 'We work together.'],
            ['They', 'work', 'They work at night.'],
            ['He', 'work*s*', 'He works from home.'],
            ['She', 'work*s*', 'She works in a bank.'],
            ['It', 'work*s*', 'It works well.'],
          ],
        },
        {
          title: 'A name or a thing? Change it to he, she, it or they first',
          cols: ['Who', 'Same as', 'Example'],
          rows: [
            ['Rohan, my father', 'he', 'My father cook*s* on Sundays.'],
            ['Asha, my mother', 'she', 'Asha speak*s* Tamil.'],
            ['The shop, my phone', 'it', 'The shop open*s* at nine.'],
            ['Everyone, nobody, one of my friends', 'he or she', 'Everyone know*s* him.'],
            ['My parents, Asha and Rohan, people', 'they', 'My parents live in Jaipur.'],
          ],
        },
      ],
      not: { wrong: 'My sister live in Delhi.', right: 'My sister lives in Delhi.' },
      try: { q: 'One of my friends ___ in Dubai.', options: ['live', 'lives'], answer: 1, why: '"One of my friends" is one person, so the verb takes -s.' },
    },
    {
      name: 'How do I spell the -s?',
      say: ['Most verbs only add -s. A few need a small change.'],
      tables: [{
        cols: ['The verb', 'What to do', 'Examples'],
        rows: [
          ['Most verbs', 'add -s', 'eat, eat*s*. play, play*s*. buy, buy*s*.'],
          ['Ends in s, sh, ch, x, z or o', 'add -es', 'wash, wash*es*. watch, watch*es*. fix, fix*es*. go, go*es*. do, do*es*.'],
          ['Ends in a consonant + y', 'change y to -ies', 'study, stud*ies*. try, tr*ies*. carry, carr*ies*.'],
          ['have', 'has', 'I have, she *has*.'],
        ],
        note: 'A consonant is any letter except a, e, i, o and u. So "play" and "buy" only take -s.',
      }],
      not: { wrong: 'She studys at night.', right: 'She studies at night.' },
      try: { q: 'He ___ TV after dinner.', options: ['watches', 'watchs', 'watch'], answer: 0, why: '"Watch" ends in ch, so it takes -es.' },
    },
    {
      name: "How do I say no? don't or doesn't",
      say: ["Put *don't* or *doesn't* before the verb. The verb after it never has -s, because \"doesn't\" already has it."],
      tables: [{
        cols: ['Who', 'Use', 'Example'],
        rows: [
          ['I, you, we, they', "*don't*", "I *don't* drink coffee."],
          ['he, she, it', "*doesn't*", "He *doesn't* eat meat."],
        ],
        note: "Don't = do not. Doesn't = does not. In speech, use the short forms.",
      }],
      not: { wrong: "She doesn't likes tea.", right: "She doesn't like tea." },
      try: { q: 'My phone ___ here.', options: ["don't work", "doesn't works", "doesn't work"], answer: 2, why: 'My phone is "it", so use "doesn\'t". After it, the verb has no -s.' },
    },
    {
      name: 'How do I ask a question? do or does',
      say: ['Put *Do* or *Does* first, then the person, then the verb. The verb has no -s, because "does" already has it.'],
      tables: [{
        cols: ['Who', 'Use', 'Question', 'Short answer'],
        rows: [
          ['I, you, we, they', '*Do*', '*Do* you live near here?', "Yes, I *do*. / No, I *don't*."],
          ['he, she, it', '*Does*', '*Does* this bus go to the station?', "Yes, it *does*. / No, it *doesn't*."],
        ],
        note: 'A bare "No" can sound rude. "No, I don\'t" is polite and short.',
      }],
      not: { wrong: 'Does she works on Sundays?', right: 'Does she work on Sundays?' },
      try: { q: '___ your brother speak Hindi?', options: ['Do', 'Does', 'Is'], answer: 1, why: 'Your brother is "he", and "speak" is an action, so use "Does".' },
    },
    {
      name: 'How do I ask with where, what, when, why and how?',
      say: ['Put the question word first. The rest is the same: do or does, then the person, then the verb.'],
      tables: [
        {
          cols: ['Question word', 'do or does', 'Who', 'Verb'],
          rows: [
            ['Where', '*do*', 'you', 'live?'],
            ['What', '*do*', 'you', 'do?'],
            ['What time', '*does*', 'the shop', 'open?'],
            ['How much', '*does*', 'it', 'cost?'],
            ['Why', "*doesn't*", 'it', 'work?'],
          ],
          note: '"What do you do?" asks about your job. The first "do" makes the question, and the second "do" is the action.',
        },
        {
          title: 'One exception: asking who or what does the action',
          cols: ['Question', 'Why there is no do or does'],
          rows: [
            ['Who *wants* tea?', '"Who" is the person who wants it. The verb keeps its -s.'],
            ['Who *knows* the password?', '"Who" is the person who knows it.'],
            ['What *happens* next?', '"What" is the thing that happens.'],
          ],
        },
      ],
      not: { wrong: 'Where you live?', right: 'Where do you live?' },
      try: { q: 'Which question is right?', options: ['What time the train leaves?', 'What time does the train leaves?', 'What time does the train leave?'], answer: 2, why: 'The question word, then "does", then the train, then the verb with no -s.' },
    },
    {
      name: 'have or has?',
      say: ["Say *has* only after he, she or it in a plain sentence. After do, does, don't and doesn't, it is always *have*."],
      tables: [{
        cols: ['Who', 'Say it', 'Say no', 'Ask'],
        rows: [
          ['I, you, we, they', 'I *have* a car.', "I don't *have* a car.", 'Do you *have* a car?'],
          ['he, she, it', 'She *has* a car.', "She doesn't *have* a car.", 'Does she *have* a car?'],
        ],
        note: 'We also use "have" for breakfast, lunch, a bath, a cold, a meeting and a question: "He has lunch at one."',
      }],
      not: { wrong: 'Does he has a bike?', right: 'Does he have a bike?' },
      try: { q: "She ___ a fever today. She doesn't ___ a cough.", options: ['has / has', 'has / have', 'have / have'], answer: 1, why: '"She has" in a plain sentence. After "doesn\'t", always "have".' },
    },
    {
      name: 'do and does, or am, is and are?',
      say: ['Look at the word that comes next. With an action, or a verb like know and agree, use do or does. With how, who or where someone is, use am, is or are.'],
      tables: [{
        cols: ['What comes next', 'Use', 'Question', 'No'],
        rows: [
          ['A verb: work, like, know, agree', 'do, does', '*Do* you agree?', "I *don't* agree."],
          ['How someone is: ready, busy, late', 'am, is, are', '*Are* you ready?', "I'*m not* ready."],
          ['Who someone is: a doctor, my boss', 'am, is, are', '*Is* he a doctor?', "He *isn't* a doctor."],
          ['Where someone is: at home, here', 'am, is, are', '*Is* she at home?', "She *isn't* at home."],
        ],
        note: 'Never use both together in this tense: not "Are you agree?" and not "Do you ready?"',
      }],
      not: { wrong: 'Are you know him?', right: 'Do you know him?' },
      try: { q: '___ you hungry?', options: ['Do', 'Are', 'Does'], answer: 1, why: '"Hungry" says how someone is. It is not a verb, so use "are".' },
    },
    {
      name: 'Where do I put always, usually and never?',
      say: ['These words go *before* the verb. With am, is and are, they go *after* it.'],
      tables: [
        {
          cols: ['Word', 'How often', 'Example'],
          rows: [
            ['always', 'every time', 'I *always* lock the door.'],
            ['usually', 'most times', 'She *usually* takes the metro.'],
            ['often', 'many times', 'We *often* eat out.'],
            ['sometimes', 'some times', 'He *sometimes* works late.'],
            ['never', 'not at any time', 'I *never* skip breakfast.'],
          ],
          note: 'With am, is and are: "He is *often* late." "I am *never* late."',
        },
      ],
      tip: 'Longer phrases go at the end: "I walk every day." "We meet twice a week." "She works from home on Fridays."',
      not: { wrong: 'I take usually the metro.', right: 'I usually take the metro.' },
      try: { q: 'Which sentence is right?', options: ['He is always late.', 'He always is late.', 'Always he is late.'], answer: 0, why: 'With am, is and are, the word comes after: is always.' },
    },
    {
      name: 'When should I use another tense?',
      say: ['Ask yourself: is it usual, or is it only now? If it is happening now, or only for these days, use am, is or are with -ing.'],
      tables: [
        {
          title: 'Usual, or only now?',
          cols: ['Usual: I work', 'Now, or these days: I am working'],
          rows: [
            ['I *work* in Pune.', "I'*m working* in Delhi this month."],
            ['She *cooks* every day.', "She'*s cooking* now. Call her later."],
            ['What *do* you *do*? (your job)', 'What *are* you *doing*? (this minute)'],
          ],
        },
        {
          title: 'Finished, or from the past until now?',
          cols: ['What you mean', 'Say'],
          rows: [
            ['Finished, at a past time', 'I *worked* late yesterday.'],
            ['From the past until now', 'I *have worked* here since 2021.'],
          ],
        },
      ],
      tip: 'Some verbs stay simple even for right now: know, understand, like, love, want, need, agree, and think for an opinion. Say "I need help", not "I am needing help".',
      not: { wrong: 'I am working here since 2021.', right: 'I have worked here since 2021.' },
      to: ['doing', 'past', 'have-done'],
      try: { q: '"Where is Asha?" "She ___ to a client."', options: ['talks', 'is talking'], answer: 1, why: 'It is happening now, so use "is" with -ing.' },
    },
  ],
  daily: [
    { name: 'About you', ex: ['I live with my parents.', 'I have two brothers.', "I don't eat meat.", 'I speak three languages.'] },
    { name: 'Your day', ex: ['I get up at seven.', 'My wife works from home.', 'We have dinner at nine.', "I don't watch much TV."] },
    { name: 'Out and about', ex: ['How much does this cost?', 'Does this bus stop at the hospital?', 'Do you have a smaller size?', 'What time does the bank close?'] },
    { name: 'At work', ex: ['I have a question.', "It doesn't work on my phone.", 'Who has the password?', "Rohan doesn't have access."] },
  ],
  talk: {
    title: 'A short talk: two neighbours meet',
    lines: [
      ['Ravi', 'Hi. *Do* you *live* on this floor?'],
      ['Meera', 'Yes, I *do*. I *live* in 302. What *do* you *do*?'],
      ['Ravi', 'I *work* for a bank. My wife *teaches* maths.'],
      ['Meera', 'Nice. *Does* she *work* near here?'],
      ['Ravi', "No, she *doesn't*. Her school is far, so she *leaves* at seven."],
      ['Meera', 'How *does* she *get* there?'],
      ['Ravi', 'She usually *takes* the metro. *Do* you *have* a car?'],
      ['Meera', "No, I *don't*. I never *drive* in this traffic!"],
    ],
  },
  when: {
    yes: [
      {
        name: 'Habits and routines',
        r: 'What you do again and again: every day, every sprint, usually, never.',
        ex: [ 'I start work at ten.', 'We release every second Thursday.', 'She never misses a stand-up.' ]
      },
      {
        name: 'Facts, and how a system works',
        r: 'What is always true, or true for a long time: your job, your team, what the code does.',
        ex: [ 'I work for a travel company.', 'This function returns a list.', 'The error message says "access denied".' ]
      },
      {
        name: 'What you think, know, need or have',
        r: 'These verbs name a state, not an action, so they stay in this form even for right now.',
        ex: [ 'I think the client is right.', 'We need more time.', 'I have a question.' ]
      },
      {
        name: 'Timetables and fixed schedules',
        r: 'A meeting, a release, a flight: the time is fixed, so this form works even for tomorrow.',
        ex: [ 'The stand-up starts at ten tomorrow.', 'The release goes out on Friday.', 'My flight leaves at 6.40.' ]
      },
      {
        name: 'The future after when, if, until, as soon as',
        r: 'After these words use this form, not "will". "will" comes once, in the other half.',
        ex: [
          "I'll call you when the build finishes.",
          "If the test fails, I'll roll back.",
          "We won't merge until Asha approves it."
        ]
      },
      {
        name: 'Steps, demos and documents',
        r: 'To explain what happens, one step after another.',
        ex: [ 'You click Deploy, and it opens the log.', 'First the user logs in. Then the app loads the dashboard.' ]
      }
    ],
    words: 'always, usually, often, sometimes, never, every day, on Fridays, twice a week.',
    no: [
      { name: 'Happening now, or only for a while', ex: "I'm fixing a bug right now.", t: 'doing' },
      { name: 'Finished, at a past time', ex: 'I fixed it yesterday.', t: 'past' },
      { name: 'From the past until now', ex: 'I have worked here for two years.', t: 'have-done' }
    ]
  },
  anim: {
    kind: 'frames',
    labels: { ask: 'question word', who: 'doer', small: 'do, does', neg: 'not', verb: 'action', what: 'the rest' },
    frames: [
      {
        tab: 'I',
        blocks: [ [ 'who', 'I' ], [ 'verb', 'work' ], [ 'what', 'from home' ] ],
        end: '.',
        say: 'I work from home.',
        note: 'A habit or a fact: the plain verb, with nothing before it.'
      },
      {
        tab: 'She',
        blocks: [ [ 'who', 'she' ], [ 'verb', 'works' ], [ 'what', 'from home' ] ],
        end: '.',
        say: 'She works from home.',
        note: 'After he, she, it, or one person or thing, the verb gets -s. Many leave it out: "She work from home".'
      },
      {
        tab: 'Say no',
        blocks: [ [ 'who', 'she' ], [ 'small', 'does' ], [ 'neg', 'not' ], [ 'verb', 'work' ], [ 'what', 'from home' ] ],
        end: '.',
        say: "She doesn't work from home.",
        note: `"does" and "not" come in before the verb. "does" has taken the -s, so the verb is plain. Not "doesn't works".`
      },
      {
        tab: 'Ask it',
        blocks: [ [ 'small', 'does' ], [ 'who', 'she' ], [ 'verb', 'work' ], [ 'what', 'from home' ] ],
        end: '?',
        say: 'Does she work from home?',
        note: '"not" goes out and "does" moves to the front. The -s is still on "does": not "Does she works".'
      },
      {
        tab: 'Where...?',
        blocks: [ [ 'ask', 'where' ], [ 'small', 'does' ], [ 'who', 'she' ], [ 'verb', 'work' ] ],
        end: '?',
        say: 'Where does she work?',
        note: 'A question word goes first, and "does" stays after it. Many leave "does" out: "Where she works?"'
      }
    ]
  },
  form: [
    [ 'I, you, we, they', 'the plain verb', 'I work from home on Fridays.' ],
    [ 'he, she, it, one person or thing', 'verb + s', 'Meera works in the Pune office.' ],
    [ 'after s, sh, ch, x, z and o', 'verb + es', 'fixes, pushes, watches, goes, does' ],
    [ 'a consonant + y (r, l, p + y)', 'y becomes ies', 'try, tries; reply, replies. But: play, plays.' ],
    [ 'have', 'has', "Rohan has two monitors. (British speech also: he's got)" ],
    [ 'not', "don't / doesn't + plain verb", "I don't use that tool. It doesn't work." ],
    [ 'question', 'do / does + doer + plain verb', 'Do you test on mobile? Does it work?' ],
    [ 'question word', 'where, when, why, how + do / does', 'Where does Farhan sit?' ],
    [ 'who or what is the doer', 'no do or does; the verb keeps its -s', 'Who knows the password?' ],
    [ 'short answer', "Yes / No + doer + do, does, don't, doesn't", '"Does it work?" "Yes, it does."' ],
    [ 'always, never', 'before the verb, after am / is / are', 'She always replies. She is always on time.' ],
    [
      'usually, sometimes, often',
      'there too, or at the start or the end',
      'Sometimes I work late. I work late sometimes.'
    ],
    [ 'every day, twice a week', 'at the end, or at the start', 'We meet the client twice a week.' ]
  ],
  rules: [
    {
      r: "Usually, normally, sometimes and often can also start a sentence, or end it. Always and never do not start an ordinary statement. Longer phrases such as \"every day\" go at the end or the start.",
      ex: [
        "Sometimes I work late.",
        "Usually we release on Thursday.",
        "I push my code every day.",
        "Twice a week we meet the client."
      ],
      not: "I every day push my code.",
      more: true
    },
    {
      r: "After \"don't\" or \"doesn't\" comes \"always\". \"usually\" and \"often\" go before it or after it, and \"sometimes\" goes before it.",
      ex: [
        "It doesn't always fail.",
        "I don't usually work on Sundays.",
        "It sometimes doesn't start."
      ],
      more: true
    },
    {
      r: "With \"who\" at the start, look for the doer. If another person does the action, \"do\" comes back.",
      ex: [
        "Who reports to you? (who is the doer)",
        "Who do you report to? (you are the doer)"
      ],
      more: true
    },
    {
      r: "A team, a company or a department is one unit: \"the team has\" is always right. British speakers also say \"the team have\". At work, \"the data shows\" is normal; \"the data show\" is formal, scientific style.",
      ex: [
        "Our team has a new lead.",
        "The company pays on the last working day.",
        "The data shows a drop in sign-ups."
      ],
      more: true
    },
    {
      r: "Use it to give steps, or to explain how something works: in a demo, a walkthrough or a document.",
      ex: [
        "You click Deploy, and it opens the log.",
        "First the user logs in. Then the app loads the dashboard."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "A state, or an action? think, see, have",
      cols: [
        "A state: this form",
        "An action: -ing is right"
      ],
      rows: [
        [
          "I think we should wait.",
          "I'm thinking about the design.",
          "My opinion. My mind at work on something."
        ],
        [
          "I see what you mean.",
          "I'm seeing the client at four.",
          "\"See\" as understand. \"See\" as meet."
        ],
        [
          "I have a question.",
          "I'm having lunch.",
          "What is mine. An activity."
        ],
        [
          "I have access to the repo.",
          "I'm having trouble with the VPN.",
          "\"Having trouble\" and \"having problems\" are activities too."
        ]
      ],
      tip: "Test: are you in the middle of doing it? Lunch or a meeting, yes: -ing. An opinion, or a thing you own, no: this form. In casual talk you will hear \"I'm thinking we could try X\" for an idea that is still forming."
    }
  ],
  say: [
    {
      r: 'After p, t, k and f sounds, the -s is a quiet "s". It adds no beat: "works" is one beat.',
      ex: [ 'She works late. (WURKS)', 'He tests it and ships it.', 'It stops and starts.' ]
    },
    {
      r: 'After most other sounds it buzzes like "z". Still no extra beat.',
      ex: [ 'He plays cricket on Sundays. (PLAYZ)', 'She runs the stand-up. (RUNZ)', 'It sends an alert and saves the log.' ]
    },
    {
      r: 'After s, z, sh, ch, x and j sounds, the ending is one more beat: "iz".',
      ex: [
        'He fixes it and pushes it. (FIK-siz, PUSH-iz)',
        'She manages the releases. (MAN-i-jiz)',
        'It crashes when the user closes the tab.'
      ]
    },
    {
      r: 'Never swallow the ending. "She work late" is the first slip a listener hears. Slow down for the hard ones: tests, asks, costs.',
      ex: [ 'He asks good questions.', 'It costs six dollars a month.', 'She tests every build.' ]
    },
    {
      r: `Three forms change their vowel: "does" is "DUZ", "says" is "SEZ", and "doesn't" is "DUZ-uhnt".`,
      ex: [ 'She says it works. (SEZ)', 'Does he know? (DUZ)', "It doesn't matter." ]
    },
    {
      r: 'In a question, "do" and "does" are quick and weak, and the main verb is strong. In a short answer they are strong.',
      ex: [ 'Do you USE it?', 'Where does she SIT?', '"Does it work?" "Yes, it DOES."' ]
    }
  ],
  traps: [
    {
      wrong: 'She work from home on Fridays.',
      right: 'She works from home on Fridays.',
      note: 'Leaving out the -s is a very common slip. An international listener hears it in every sentence, so fix it first.'
    },
    {
      wrong: "He don't know the password.",
      right: "He doesn't know the password.",
      note: `After he, she, it, or one person or thing, the helper is "doesn't", not "don't".`
    },
    {
      wrong: 'Does she works on Saturdays?',
      right: 'Does she work on Saturdays?',
      note: '"does" already carries the -s, so the verb stays plain.'
    },
    {
      wrong: 'Why you come late every day?',
      right: 'Why do you come late every day?',
      note: 'A question needs "do" or "does" before the doer, also after why, where and when. Without it, a listener hears a statement and waits for more.'
    },
    {
      wrong: 'I am having a doubt.',
      right: 'I have a question.',
      note: 'What you own or hold takes "have", not "am having". Outside India, a "doubt" means you think something may be wrong, so say "question".',
      habit: true
    },
    {
      wrong: 'I am thinking this is a database issue.',
      right: 'I think this is a database issue.',
      note: `An opinion is a state: "I think". "I'm thinking about it" is right when you are still working it out.`,
      habit: true
    },
    {
      wrong: 'I will call you when the build will finish.',
      right: 'I will call you when the build finishes.',
      note: 'After when, if and as soon as, the future takes this form. "will" comes only once, in the main half.',
      habit: true
    },
    {
      wrong: 'I work in this company since 2021.',
      right: 'I have worked at this company since 2021.',
      note: 'This form has no link to the past. With "since" or "for" up to now, use "have worked" or "have been working".',
      habit: true
    }
  ],
  practice: [
    {
      t: 'choose',
      stage: 2,
      q: 'Vidya ___ the release notes every Friday.',
      options: [ 'write', 'writes', 'is writing' ],
      answer: 1,
      why: 'One person and a habit ("every Friday"), so the plain verb with -s: writes.'
    },
    {
      t: 'fill',
      stage: 2,
      q: 'Joseph ___ lunch at his desk most days. (have)',
      answers: [ 'has' ],
      why: 'After one person, "have" becomes "has".'
    },
    {
      t: 'fix',
      stage: 2,
      wrong: "She don't use the staging server.",
      answers: [ "She doesn't use the staging server." ],
      why: `After she, the helper is "doesn't".`
    },
    {
      t: 'order',
      stage: 2,
      tiles: [ 'does', 'the', 'client', 'pay', 'on', 'time' ],
      end: '?',
      answers: [ 'Does the client pay on time?' ],
      why: 'A question starts with "does", then the doer, then the plain verb.'
    },
    {
      t: 'place',
      stage: 2,
      words: [ 'Arjun', 'misses', 'a', 'deadline.' ],
      gap: 1,
      word: 'never',
      why: '"never" goes right before the verb: never misses. It cannot start a statement.'
    },
    {
      t: 'choose',
      stage: 2,
      q: 'Which one is right?',
      options: [ 'I am knowing the client well.', 'I know the client well.' ],
      answer: 1,
      why: '"know" names a state, not an action, so it takes no -ing.'
    },
    {
      t: 'fix',
      stage: 2,
      wrong: 'This page crash every time I log in.',
      answers: [ 'This page crashes every time I log in.', 'This page is crashing every time I log in.' ],
      why: '"This page" is "it", so the verb gets -s. After sh the ending is -es: crashes.'
    },
    {
      t: 'fill',
      stage: 2,
      q: 'Does Meera ___ access to the repo? (have)',
      answers: [ 'have' ],
      why: 'After "does" the verb stays plain: have, not has.'
    },
    {
      t: 'fix',
      stage: 2,
      wrong: 'Why you work on Sundays?',
      answers: [ 'Why do you work on Sundays?', 'Why are you working on Sundays?' ],
      why: 'A question needs "do" before "you", also after "why".'
    },
    {
      t: 'order',
      stage: 2,
      tiles: [ 'he', "doesn't", 'always', 'reply', 'to', 'emails' ],
      answers: [ "He doesn't always reply to emails." ],
      why: `"doesn't" comes first, then "always", then the plain verb: doesn't always reply.`
    },
    {
      t: 'choose',
      stage: 3,
      q: 'Rohan usually ___ on the backend, but this week he ___ the mobile team.',
      options: [ 'works / is helping', 'is working / helps', 'works / helps', 'work / is helping' ],
      answer: 0,
      why: 'What is usual takes the plain verb with -s: works. What is only for this week takes is + -ing.'
    },
    {
      t: 'fix',
      stage: 3,
      wrong: 'She is not understanding why the test fail.',
      answers: [
        "She doesn't understand why the test fails.",
        "She doesn't understand why the test is failing.",
        "She doesn't understand why the tests fail.",
        "She doesn't understand why the tests are failing.",
        "She doesn't understand why the test failed.",
        "She doesn't understand why the test has failed.",
        "She can't understand why the test fails.",
        "She can't understand why the test is failing.",
        "She can't understand why the test failed."
      ],
      why: `"understand" names a state, so it takes no -ing and "not" needs "doesn't". "the test" is "it", so: fails.`
    },
    {
      t: 'choose',
      stage: 1,
      q: '"Meera works in the Pune office." Is she in the office at this moment?',
      options: [
        'Yes, she is at her desk right now.',
        'We cannot tell: it says where her job is.',
        'No, she has already gone home today.'
      ],
      answer: 1,
      why: 'The plain form gives a standing fact. It says nothing about this moment. For that you need "is working".'
    },
    {
      t: 'choose',
      stage: 1,
      q: '"The release goes out this Friday at six." What kind of event is this?',
      options: [
        'A habit: it happens every Friday.',
        'One future event, fixed on a schedule.',
        'Something that is in progress now.'
      ],
      answer: 1,
      why: '"This Friday" is one day in the future. A fixed schedule takes the plain form, even for the future.'
    },
    {
      t: 'match',
      stage: 1,
      left: [ 'I work from home.', "I'm working from home.", 'The demo starts at four.', 'You click Save, and it closes.' ],
      right: [ 'my normal arrangement', 'only today, or these days', 'a fixed time on a schedule', 'the steps of how it works' ],
      why: 'The plain form covers what is usual, what a schedule says and how things work. Only "today, or these days" needs am + -ing.'
    },
    {
      t: 'choose',
      stage: 1,
      q: 'A new colleague asks: "What do you do?" What does she want to know?',
      options: [ 'What my job is, in general.', 'What I am busy with this minute.', 'What I did before I joined.' ],
      answer: 0,
      why: '"What do you do?" asks about your job. "What are you doing?" asks about this moment.'
    },
    {
      t: 'fix',
      stage: 2,
      wrong: 'Who does know the admin password?',
      answers: [ 'Who knows the admin password?' ],
      why: '"Who" is the doer here, so there is no "does", and the verb keeps its -s: knows.'
    },
    {
      t: 'choose',
      stage: 2,
      q: 'People ___ that one of the servers ___ every night.',
      options: [ 'say / restarts', 'says / restarts', 'say / restart', 'says / restart' ],
      answer: 0,
      why: '"People" is more than one: say. "One of the servers" is one server: restarts.'
    },
    {
      t: 'fill',
      stage: 2,
      q: '"Does the API return JSON?" "Yes, it ___."',
      answers: [ 'does' ],
      why: 'A short answer repeats the helper from the question, not the main verb: "Yes, it does."'
    },
    {
      t: 'choose',
      stage: 2,
      q: 'Three of these are natural. Which one is not?',
      options: [ 'Sometimes I work late.', 'I sometimes work late.', 'I work sometimes late.', 'I work late sometimes.' ],
      answer: 2,
      why: '"sometimes" can go at the start, before the verb or at the end. It cannot stand between "work" and "late".'
    },
    {
      t: 'place',
      stage: 2,
      words: [ 'The', 'staging', 'server', 'is', 'slow', 'on', 'Mondays.' ],
      gap: 4,
      word: 'always',
      why: 'With am, is or are, the how-often word comes after it: is always slow.'
    },
    {
      t: 'fix',
      stage: 2,
      wrong: 'I am thinking the client is right about this.',
      answers: [ 'I think the client is right about this.', 'I think that the client is right about this.' ],
      why: 'An opinion is a state, so "I think", with no -ing. "I am thinking about it" means you are still working it out.'
    },
    {
      t: 'match',
      stage: 2,
      left: [ 'works, tests, stops', 'plays, runs, sends', 'fixes, pushes, changes' ],
      right: [ 'a quiet "s"', 'a buzzing "z"', 'one more beat: "iz"' ],
      why: 'After p, t, k and f the ending is "s". After s, z, sh, ch, x and j it is "iz", one more beat. After other sounds it is "z".'
    },
    {
      t: 'fix',
      stage: 3,
      wrong: 'I will message you as soon as the build will finish.',
      answers: [
        'I will message you as soon as the build finishes.',
        'I will message you as soon as the build has finished.',
        'As soon as the build finishes, I will message you.',
        'As soon as the build has finished, I will message you.'
      ],
      why: 'After "as soon as", the future takes the plain form: finishes. "will" stays only in the main half.'
    },
    {
      t: 'dictate',
      stage: 3,
      say: 'The release goes out on Friday at six.',
      why: 'A schedule takes the plain form, even for the future. Listen for the "z" at the end of "goes".'
    },
    {
      t: 'dictate',
      stage: 3,
      say: 'She tests it, fixes it and pushes the change.',
      why: 'Three endings to hear: "tests" has an "s", and "fixes" and "pushes" have one more beat, "iz".'
    },
    { t: 'say', stage: 3, text: 'Rohan writes the code, Asha reviews it, and Meera fixes the tests.' },
    {
      t: 'build',
      stage: 3,
      start: 'Kavita owns the release.',
      steps: [
        {
          add: 'usually',
          answers: [ 'Kavita usually owns the release.', 'Usually Kavita owns the release.', 'Kavita owns the release usually.' ],
          bad: [ 'Kavita owns usually the release.', 'Kavita usually own the release.' ]
        },
        {
          add: "doesn't",
          answers: [
            "Kavita doesn't usually own the release.",
            "Kavita usually doesn't own the release.",
            "Usually Kavita doesn't own the release.",
            "Kavita doesn't own the release usually."
          ],
          bad: [
            "Kavita doesn't usually owns the release.",
            "Kavita usually doesn't owns the release.",
            "Kavita don't usually own the release."
          ]
        },
        {
          add: 'why',
          answers: [
            "Why doesn't Kavita usually own the release?",
            'Why does Kavita not usually own the release?',
            'Why does Kavita usually not own the release?',
            "Why doesn't Kavita own the release usually?",
            'Why does Kavita not own the release usually?'
          ],
          bad: [ "Why Kavita doesn't usually own the release?", "Why doesn't Kavita usually owns the release?" ]
        }
      ],
      why: `Each block has its place. "usually" goes before the verb, "doesn't" takes the -s away, and in a question "doesn't" moves before the doer.`
    },
    {
      t: 'upgrade',
      stage: 3,
      ask: 'To a new teammate who asks: "How does your team release?"',
      plain: 'We are releasing every Thursday and Asha is checking the build always.',
      answers: [
        'We release every Thursday, and Asha always checks the build.',
        'We release every Thursday. Asha always checks the build first.',
        'We release on Thursdays, and Asha always checks the build.'
      ],
      need: [
        {
          label: 'The habit in the plain form: "we release"',
          any: [
            'we release',
            'we usually release',
            'we always release',
            'we normally release',
            'team releases',
            'release goes out',
            'releases go out'
          ]
        },
        {
          label: 'A verb with its -s for what Asha does: "checks"',
          any: [ 'checks', 'tests', 'reviews', 'approves', 'verifies', 'signs off' ]
        }
      ],
      avoid: [
        {
          label: 'A habit takes no -ing: not "are releasing every", not "is checking"',
          any: [ 'are releasing every', 'releasing every thursday', 'is checking the build', 'is always checking' ]
        },
        {
          label: '"always" goes before the verb, not at the end',
          any: [ 'checks the build always', 'check the build always', 'checking the build always', 'checks it always' ]
        }
      ],
      bad: [
        'We are releasing every Thursday and Asha always checks the build.',
        'We release every Thursday and Asha checks the build always.'
      ],
      why: 'A routine takes the plain form: we release, Asha checks. In -ing it sounds like a short-term change. "always" goes before the verb.'
    },
    {
      t: 'upgrade',
      stage: 3,
      ask: 'In a demo, to a client. Explain what happens when the user clicks Deploy.',
      plain: 'Once you will click on Deploy, the log will get opened.',
      answers: [
        'When you click Deploy, the log opens.',
        'You click Deploy, and it opens the log.',
        'Once you click Deploy, the log opens.',
        'When you click Deploy, it opens the log.'
      ],
      need: [
        {
          label: '"click" in the plain form',
          any: [
            'click deploy',
            'click on deploy',
            'clicks deploy',
            'clicks on deploy',
            'click the deploy button',
            'clicks the deploy button'
          ]
        },
        {
          label: 'What the system does next: "the log opens"',
          any: [ 'opens', 'will open', 'appears', 'will appear', 'comes up', 'loads', 'shows', 'is shown' ]
        }
      ],
      avoid: [
        {
          label: 'No "will" after when or once',
          any: [ 'you will click', 'i will click', 'we will click', 'user will click' ]
        },
        {
          label: '"opens", not "gets opened"',
          any: [ 'get opened', 'gets opened', 'will get open', 'is getting opened' ]
        }
      ],
      bad: [ 'Once you will click on Deploy, the log opens.', 'When you click Deploy, the log will get opened.' ],
      why: 'Steps in a demo take the plain form: you click, it opens. After "when" or "once" there is no "will", and "opens" is simpler than "gets opened".'
    }
  ],
  tasks: [
    {
      kind: 'write',
      ask: "Write six sentences about your team's working week. Say who does what, when things happen, and one thing your team never does.",
      min: 6,
      checklist: [
        'Every verb after he, she or one name has its -s: Asha leads, the build takes',
        `One sentence with "don't" or "doesn't" and a plain verb`,
        'A how-often word in its place: usually, never, every Friday'
      ],
      model: "Our team has six people, and Asha leads it. We start every day with a stand-up at ten. Rohan and I work on the backend, and Meera tests every build before it goes out. We usually release on Thursday evening. The client sends feedback on Friday, and one of us replies the same day. We never deploy on a Friday, and nobody works at the weekend unless the system is down. Our lead doesn't like surprises, so everyone updates the board before they leave."
    },
    {
      kind: 'speak',
      ask: 'Describe a typical working day in 30 seconds: when you start, what you do first, who you work with, and when you finish. Say every -s ending.',
      secs: 30,
      checklist: [
        'I used the plain form for every habit, with no -ing',
        'I said the -s on verbs after he, she and one name',
        'I used two how-often words, such as usually and never'
      ],
      model: 'I usually start at nine thirty. First I check my email and the overnight alerts. Our stand-up starts at ten, and it takes about fifteen minutes. After that I write code until lunch. My lead reviews my pull requests in the afternoon, and she always gives clear comments. Sometimes I join a client call at four. I normally finish at about six thirty, and I never take my laptop home on Fridays.'
    }
  ],
  probe: [ 7, 9, 12 ],
  see: [
    't:doing',
    't:agree',
    't:ask',
    't:not',
    't:time-clauses',
    't:imperative',
    'l:state-verbs',
    'l:endings-s-ed',
    'u:sn-ending-s',
    'u:sp-demo'
  ],
  advPractice: [10, 15, 20, 23, 28, 30],
};
