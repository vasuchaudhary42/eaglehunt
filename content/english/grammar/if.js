// Grammar topic "if". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "if",
  name: "Conditionals: if clauses (zero, first, second, third)",
  title: "if, unless, in case, as long as",
  level: "core",
  needs: [
    "future",
    "past"
  ],
  hook: "Possible: if I go, I will. Imagined: if I went, I would. Too late: if I had gone, I would have. No \"will\" or \"would\" after \"if\".",
  use: "For saying that one thing depends on another: plans, advice, rules, dreams, and things you wish had gone another way.",
  glance: {
    cols: [
      "You mean",
      "After if",
      "The other half"
    ],
    rows: [
      [
        "It may happen",
        "If it *rains*,",
        "I'*ll stay* at home."
      ],
      [
        "Always true",
        "If you *mix* blue and yellow,",
        "you *get* green."
      ],
      [
        "Do this",
        "If you *need* help,",
        "*call* me."
      ],
      [
        "Only imagined",
        "If I *had* a garden,",
        "I'*d grow* roses."
      ],
      [
        "Advice",
        "If I *were* you,",
        "I'*d say* sorry."
      ],
      [
        "Too late, the past",
        "If I *had seen* you,",
        "I'*d have stopped*."
      ]
    ]
  },
  steps: [
    {
      name: "Which kind of if sentence do I need?",
      say: [
        "Ask yourself one thing: how real is it? It can happen, you are only imagining it, or it is too late to change. The verbs tell the listener which one you mean."
      ],
      tables: [
        {
          cols: [
            "How real is it?",
            "Say",
            "What it tells us"
          ],
          rows: [
            [
              "It can happen",
              "If I *get* the visa, I *will* go.",
              "I may get it. I am waiting."
            ],
            [
              "Only imagined",
              "If I *got* the visa, I *would* go.",
              "I do not expect to get it."
            ],
            [
              "Too late",
              "If I *had got* the visa, I *would have* gone.",
              "I did not get it, and I did not go."
            ]
          ],
          note: "For an imagined case, \"got\" is a past form, but it is not about the past. It only shows that this is not real."
        }
      ],
      tip: "More real: if I get, I will. Less real: one step back, if I got, I would. Past and lost: one more step back, if I had got, I would have.",
      try: [
        {
          q: "\"If I had a sister, I would tell her everything.\" Does the speaker have a sister?",
          options: [
            "Yes",
            "No",
            "Maybe"
          ],
          answer: 1,
          why: "\"Had\" with \"would\" shows that it is only imagined."
        },
        {
          q: "\"If I find your keys, I will call you.\" What does the speaker think?",
          options: [
            "It can happen",
            "It is too late"
          ],
          answer: 0,
          why: "\"Find\" with \"will\" is for something that may really happen."
        },
        {
          q: "\"If he had asked me, I would have helped.\" What happened?",
          options: [
            "He asked, and I helped",
            "He may ask me later",
            "He did not ask, and I did not help"
          ],
          answer: 2,
          why: "\"Had asked\" and \"would have helped\" describe a past that did not happen."
        }
      ]
    },
    {
      name: "Where does will go?",
      say: [
        "Only in the other half, *not* after \"if\". After \"if\", use the present, even when you mean tomorrow. He, she and it take *-s*, and \"not\" is don't or doesn't."
      ],
      tables: [
        {
          cols: [
            "After if: the present",
            "The other half: will, can, might"
          ],
          rows: [
            [
              "If I *finish* early,",
              "I *will* pick you up."
            ],
            [
              "If she *calls*,",
              "I'*ll* tell her."
            ],
            [
              "If the bus *doesn't* come,",
              "we *can* walk."
            ],
            [
              "If they *don't* agree,",
              "we *won't* go."
            ],
            [
              "If you *are* free tomorrow,",
              "we *might* see a film."
            ]
          ]
        },
        {
          title: "You can turn it round",
          cols: [
            "Which half is first",
            "Example"
          ],
          rows: [
            [
              "The \"if\" half: put a comma after it",
              "If it is hot, we will swim."
            ],
            [
              "The other half: no comma",
              "We will swim if it is hot."
            ]
          ]
        }
      ],
      not: {
        wrong: "If you will come early, we will eat together.",
        right: "If you come early, we will eat together."
      },
      to: [
        "future"
      ],
      try: [
        {
          q: "If it ___ tomorrow, we will stay in.",
          options: [
            "will snow",
            "snows",
            "would snow"
          ],
          answer: 1,
          why: "After \"if\" comes the present, even with \"tomorrow\"."
        },
        {
          q: "If she ___ the answer, she'll ask her teacher.",
          options: [
            "doesn't know",
            "won't know",
            "don't know"
          ],
          answer: 0,
          why: "After \"if\" comes the present, and \"she\" takes \"doesn't\"."
        },
        {
          q: "We'll be late if we ___ now.",
          options: [
            "won't leave",
            "don't leave"
          ],
          answer: 1,
          why: "The \"if\" half comes second here, but the rule is the same: no \"will\"."
        }
      ]
    },
    {
      name: "How do I give a rule or an instruction?",
      say: [
        "For what is always true, use the present in *both* halves. For an instruction, use the present after \"if\", and then the plain verb: call, take, stay."
      ],
      tables: [
        {
          cols: [
            "You want to say",
            "After if",
            "The other half"
          ],
          rows: [
            [
              "Always true",
              "If I *drink* coffee at night,",
              "I *don't sleep*."
            ],
            [
              "Always true",
              "If the door *is* open,",
              "the alarm *rings*."
            ],
            [
              "An instruction",
              "If your tooth *hurts*,",
              "*see* a dentist."
            ],
            [
              "An instruction, with not",
              "If the milk *smells* bad,",
              "*don't drink* it."
            ]
          ],
          note: "For something always true, \"when\" is right too: When the door is open, the alarm rings."
        }
      ],
      not: {
        wrong: "If you will need anything, call me.",
        right: "If you need anything, call me."
      },
      to: [
        "imperative"
      ],
      try: [
        {
          q: "If plants do not get water, they ___.",
          options: [
            "die",
            "would die",
            "died"
          ],
          answer: 0,
          why: "This is always true, so the present goes in both halves."
        },
        {
          q: "If the baby wakes up, ___ me.",
          options: [
            "calling",
            "call"
          ],
          answer: 1,
          why: "An instruction takes the plain verb: call."
        },
        {
          q: "If you ___ lost, ask a policeman.",
          options: [
            "will get",
            "would get",
            "get"
          ],
          answer: 2,
          why: "After \"if\" comes the present, with no \"will\"."
        }
      ]
    },
    {
      name: "Do I say if or when?",
      say: [
        "Say *if* when it may not happen. Say *when* if it is sure to happen. After both, use the present for the future, not \"will\"."
      ],
      tables: [
        {
          cols: [
            "if: maybe",
            "when: sure"
          ],
          rows: [
            [
              "*If* I see Ravi, I'll tell him. (I may not see him)",
              "*When* I see Ravi tonight, I'll tell him. (we are meeting)"
            ],
            [
              "*If* it stops raining, we'll go out. (maybe it will not)",
              "*When* it stops raining, we'll go out. (it will stop)"
            ],
            [
              "*If* I get a rise, I'll buy a bike. (no news yet)",
              "*When* I get my salary, I'll pay you. (it always comes)"
            ]
          ]
        }
      ],
      not: {
        wrong: "I'll call you when I will land.",
        right: "I'll call you when I land."
      },
      to: [
        "time-clauses"
      ],
      try: [
        {
          q: "It is ten at night. \"___ I wake up tomorrow, I'll water the plants.\"",
          options: [
            "If",
            "When"
          ],
          answer: 1,
          why: "You are sure to wake up, so \"when\". \"If\" would sound strange and sad."
        },
        {
          q: "\"___ I win the lottery, I'll buy you a car.\"",
          options: [
            "If",
            "When"
          ],
          answer: 0,
          why: "Nobody can be sure of winning, so \"if\"."
        },
        {
          q: "We'll start dinner when your father ___.",
          options: [
            "will come",
            "comes",
            "would come"
          ],
          answer: 1,
          why: "After \"when\", as after \"if\", the present means the future."
        }
      ]
    },
    {
      name: "How do I talk about something I only imagine?",
      say: [
        "Use a *past* form after \"if\", and *would* + the plain verb in the other half. The time is now or the future, not the past. \"Would\" is the same for every person: I would, she would, they would."
      ],
      tables: [
        {
          cols: [
            "The real situation",
            "What you imagine"
          ],
          rows: [
            [
              "I don't have a scooter.",
              "If I *had* a scooter, I'*d ride* to work."
            ],
            [
              "She doesn't live near us.",
              "If she *lived* near us, we'*d meet* every day."
            ],
            [
              "I can't swim.",
              "If I *could* swim, I *would go* in the sea."
            ],
            [
              "It is far.",
              "If it *weren't* so far, I *would walk*."
            ]
          ],
          note: "\"I would\" is \"I'd\" in speech. Use \"could\" when you mean \"would be able to\": If I had a car, I could take you."
        }
      ],
      not: {
        wrong: "If I would have a car, I would drive you home.",
        right: "If I had a car, I would drive you home."
      },
      try: [
        {
          q: "I don't know his address. If I ___ it, I'd send him a card.",
          options: [
            "know",
            "knew",
            "would know"
          ],
          answer: 1,
          why: "Not real now, so the past form: knew. \"Would\" stays in the other half."
        },
        {
          q: "If we had more space, we ___ a dog.",
          options: [
            "would get",
            "will get",
            "got"
          ],
          answer: 0,
          why: "The case is imagined: would + the plain verb."
        },
        {
          q: "\"If I lived in Goa, I would swim every day.\" When is this about?",
          options: [
            "Last year",
            "Now, in my imagination"
          ],
          answer: 1,
          why: "The past form only shows that it is not real. The speaker does not live in Goa now."
        }
      ]
    },
    {
      name: "How do I give advice with if?",
      say: [
        "Say *If I were you, I would* + the plain verb. It means \"This is my advice\". Use \"were\", not \"am\": you can never be the other person, so it is not real."
      ],
      tables: [
        {
          cols: [
            "The problem",
            "Your advice"
          ],
          rows: [
            [
              "My back hurts.",
              "If I *were* you, I *would* rest today."
            ],
            [
              "He never answers my calls.",
              "If I *were* you, I'*d* talk to his wife."
            ],
            [
              "This sofa costs a lakh!",
              "If I *were* you, I *wouldn't* buy it."
            ]
          ],
          note: "In casual speech, people also say \"If I was you\". \"If I were you\" is right everywhere."
        }
      ],
      not: {
        wrong: "If I am you, I will take the job.",
        right: "If I were you, I would take the job."
      },
      to: [
        "ought-need"
      ],
      try: [
        {
          q: "If I ___ you, I would tell her the truth.",
          options: [
            "am",
            "were",
            "will be"
          ],
          answer: 1,
          why: "I am not you, so this is not real: were."
        },
        {
          q: "If I were you, I ___ alone at night.",
          options: [
            "won't go",
            "don't go",
            "wouldn't go"
          ],
          answer: 2,
          why: "After \"If I were you\" comes \"would\" or \"wouldn't\"."
        },
        {
          q: "Your friend says, \"If I were you, I'd wait.\" What does the friend mean?",
          options: [
            "I think you should wait",
            "I am waiting for you"
          ],
          answer: 0,
          why: "It is a kind way to give advice."
        }
      ]
    },
    {
      name: "How do I talk about a past I cannot change?",
      say: [
        "Use *had* + the third form after \"if\". In the other half, use *would have* + the third form. Both halves say the opposite of what happened."
      ],
      tables: [
        {
          cols: [
            "What happened",
            "What you say now"
          ],
          rows: [
            [
              "I didn't know, so I didn't come.",
              "If I *had known*, I *would have come*."
            ],
            [
              "She ate too much and felt ill.",
              "If she *hadn't eaten* so much, she *wouldn't have felt* ill."
            ],
            [
              "We took the wrong road and missed the show.",
              "If we *had taken* the other road, we *wouldn't have missed* the show."
            ]
          ],
          note: "Less sure? Say \"might have\" or \"could have\": We might have won. You may hear \"If I would have known\" in casual American speech. Do not copy it: say \"If I had known\"."
        }
      ],
      not: {
        wrong: "If you have called me, I would have come.",
        right: "If you had called me, I would have come."
      },
      to: [
        "if-mixed",
        "verbs3"
      ],
      try: [
        {
          q: "If I ___ your message, I would have replied.",
          options: [
            "have seen",
            "see",
            "had seen"
          ],
          answer: 2,
          why: "After \"if\", a past that did not happen takes \"had\" + the third form."
        },
        {
          q: "If they had left on time, they ___ the train.",
          options: [
            "would have caught",
            "had caught",
            "will catch"
          ],
          answer: 0,
          why: "The train is already gone, so: would have + the third form."
        },
        {
          q: "\"If it hadn't rained, we would have played.\" Did they play?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "It rained, and they did not play. Each half is the opposite of what happened."
        }
      ]
    },
    {
      name: "How do I ask a question with if?",
      say: [
        "Only the *other half* becomes a question. Put \"will\" or \"would\" before the person there. The \"if\" half does not change. *What if* is a quick way to ask."
      ],
      tables: [
        {
          cols: [
            "You ask about",
            "Question"
          ],
          rows: [
            [
              "Something that may happen",
              "What *will you do* if the hotel is full?"
            ],
            [
              "Something you imagine",
              "What *would you do* if you lost your job?"
            ],
            [
              "A lost past",
              "What *would you have done* if I hadn't come?"
            ],
            [
              "A quick question",
              "*What if* the shop is closed?"
            ]
          ],
          note: "Answer in the same form. \"What would you do?\" \"I would call the police.\""
        }
      ],
      not: {
        wrong: "What you will do if the hotel is full?",
        right: "What will you do if the hotel is full?"
      },
      try: [
        {
          q: "Where ___ if you had a month of holiday?",
          options: [
            "you would go",
            "would you go",
            "you will go"
          ],
          answer: 1,
          why: "In a question, \"would\" comes before the person."
        },
        {
          q: "\"What would you do if you saw a snake?\" \"I ___ away.\"",
          options: [
            "would run",
            "will run",
            "ran"
          ],
          answer: 0,
          why: "Keep the form of the question in your answer: would."
        },
        {
          q: "What if he ___?",
          options: [
            "will say no",
            "says no"
          ],
          answer: 1,
          why: "After \"what if\", as after \"if\", there is no \"will\"."
        }
      ]
    },
    {
      name: "What does unless mean?",
      say: [
        "*Unless* means \"if not\". It already has the \"not\" inside it, so do not add another one. After it, use the present, not \"will\"."
      ],
      tables: [
        {
          cols: [
            "With if ... not",
            "With unless"
          ],
          rows: [
            [
              "If you *don't* hurry, we'll be late.",
              "*Unless* you hurry, we'll be late."
            ],
            [
              "I won't go if you *don't* come.",
              "I won't go *unless* you come."
            ],
            [
              "Don't call me if it *isn't* important.",
              "Don't call me *unless* it's important."
            ]
          ],
          note: "If you are not sure, \"if ... not\" is always safe."
        }
      ],
      not: {
        wrong: "Unless you don't tell me, I can't help.",
        right: "Unless you tell me, I can't help."
      },
      try: [
        {
          q: "You can't get in unless you ___ a ticket.",
          options: [
            "don't have",
            "have",
            "will have"
          ],
          answer: 1,
          why: "\"Unless\" already means \"if not\", so the verb has no \"not\" and no \"will\"."
        },
        {
          q: "\"I'll cook unless you want to eat out.\" What will the speaker do if you say nothing?",
          options: [
            "Cook",
            "Eat out"
          ],
          answer: 0,
          why: "Cooking is the plan. Only your wish to eat out changes it."
        },
        {
          q: "The baby needs a song every night. She won't sleep ___ you sing to her.",
          options: [
            "if",
            "unless"
          ],
          answer: 1,
          why: "It means \"if you don't sing to her\": unless."
        }
      ]
    },
    {
      name: "When do I say in case and as long as?",
      say: [
        "*In case* means: do it now, to be ready for what may happen. *As long as* means \"only if\": it gives your condition for a yes. After both, use the present."
      ],
      tables: [
        {
          cols: [
            "You mean",
            "Say"
          ],
          rows: [
            [
              "Get ready now for a problem",
              "Take some cash *in case* the card machine doesn't work."
            ],
            [
              "Act only if it happens",
              "Use cash *if* the card machine doesn't work."
            ],
            [
              "Yes, but only if",
              "You can have a dog *as long as* you walk it every day."
            ]
          ],
          note: "\"In case of\" + a noun is for notices: In case of fire, use the stairs."
        }
      ],
      not: {
        wrong: "In case if you get hungry, take some fruit.",
        right: "Take some fruit in case you get hungry."
      },
      try: [
        {
          q: "I'll write down the address ___ I forget it.",
          options: [
            "in case",
            "as long as",
            "in case of"
          ],
          answer: 0,
          why: "You write it now, to be ready for a problem later. \"In case of\" takes only a noun."
        },
        {
          q: "You can use my laptop ___ you are careful with it.",
          options: [
            "in case",
            "as long as"
          ],
          answer: 1,
          why: "Being careful is the condition for the yes: as long as."
        },
        {
          q: "I'll leave the light on in case she ___ home late.",
          options: [
            "will come",
            "would come",
            "comes"
          ],
          answer: 2,
          why: "After \"in case\" comes the present, not \"will\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "If you're hungry, there's some rice in the fridge.",
        "If you see my glasses, tell me.",
        "I'll wash the car if it's sunny.",
        "What if the guests come early?"
      ]
    },
    {
      name: "On the phone",
      ex: [
        "If he calls, tell him I'm out.",
        "If I don't answer, leave a message.",
        "I'll call you back if I can.",
        "If I'd known, I'd have called you earlier."
      ]
    },
    {
      name: "Travel, shops and doctor",
      ex: [
        "If the fever doesn't go, come back on Friday.",
        "If it doesn't fit, can I return it?",
        "Unless we leave now, we'll miss it.",
        "If I had more time, I'd stay longer."
      ]
    },
    {
      name: "At work",
      ex: [
        "If you're busy, we can talk later.",
        "If I were you, I'd ask the manager.",
        "Call me if anything breaks.",
        "If we'd started earlier, we'd have finished."
      ]
    }
  ],
  talk: {
    title: "A short talk: a day trip",
    lines: [
      [
        "Kavita",
        "*If* it'*s* sunny on Sunday, *shall* we go to the lake?"
      ],
      [
        "Arjun",
        "Yes! But *what if* it *rains*?"
      ],
      [
        "Kavita",
        "*If* it *rains*, we'*ll see* a film. Bring a jacket *in case* it *gets* cold."
      ],
      [
        "Arjun",
        "*If* I *had* a bigger car, I'*d take* your parents too."
      ],
      [
        "Kavita",
        "*If I were you*, I'*d ask* Ravi. He has a van."
      ],
      [
        "Arjun",
        "Good idea. *If* you'*d told* me yesterday, I'*d have asked* him at lunch."
      ],
      [
        "Kavita",
        "Call him now. He'll say yes *unless* he *has* guests."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "What always happens, and instructions",
        r: "Use the present in both halves. For an instruction, use the present and then the plain verb.",
        ex: [
          "If you push to main, the pipeline runs.",
          "If a file is larger than 10 MB, the upload fails.",
          "If you see this error, restart the service."
        ]
      },
      {
        name: "A plan with a risk",
        r: "For something that may happen, use the present after \"if\", and \"will\", \"can\" or \"might\" in the other half.",
        ex: [
          "If it rains, I will work from home.",
          "If the client agrees, we can start on Monday.",
          "If we add a cache, it will be faster."
        ]
      },
      {
        name: "An imagined case, and advice",
        r: "For what is not real now, use the past after \"if\" and \"would\" in the other half. For advice, say \"If I were you, I would ...\".",
        ex: [
          "If we had two more developers, we would finish by June.",
          "What would you do if the database went down?",
          "If I were you, I would ask for the deadline in writing."
        ]
      },
      {
        name: "A review after an incident",
        r: "For a past that did not happen, use \"had\" + third form after \"if\" and \"would have\" + third form in the other half.",
        ex: [
          "If we had taken a backup, we would not have lost the data.",
          "If I had seen your message, I would have called you."
        ]
      },
      {
        name: "A real chance, or only an idea",
        r: "The present and \"will\" show that you think it can happen. The past and \"would\" show that you are only imagining, or being careful.",
        ex: [
          "If we get the budget, we will hire two testers.",
          "If we got the budget, we would hire two testers."
        ]
      },
      {
        name: "A condition for a yes or a no",
        r: "\"as long as\" and \"provided that\" mean \"only if\". \"unless\" means \"if not\".",
        ex: [
          "You can work from home as long as you join the stand-up.",
          "We will sign, provided that the price stays the same.",
          "I will not merge it unless you approve."
        ]
      },
      {
        name: "Being ready for what may happen",
        r: "Say \"in case\": you act now, to be ready. \"in case of\" + noun is for notices.",
        ex: [
          "Take your charger in case the meeting runs long.",
          "Keep the old build in case we need to roll back.",
          "In case of fire, use the stairs."
        ]
      }
    ],
    no: [
      {
        name: "It is sure to happen",
        ex: "When the build finishes, I will tell you.",
        t: "time-clauses"
      },
      {
        name: "A past cause with a result now",
        ex: "If we had tested it, we would be live now.",
        t: "if-mixed"
      },
      {
        name: "\"if\" that means \"whether\"",
        ex: "I am not sure if the client will agree.",
        t: "indirect-q"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      ask: "if",
      what: "the if half",
      who: "who",
      small: "will, would",
      verb: "action"
    },
    frames: [
      {
        tab: "Always",
        blocks: [
          [
            "ask",
            "if"
          ],
          [
            "what",
            "the test fails,"
          ],
          [
            "who",
            "we"
          ],
          [
            "verb",
            "roll back"
          ]
        ],
        end: ".",
        say: "If the test fails, we roll back.",
        note: "A rule: it happens every time. Both halves are in the present."
      },
      {
        tab: "Possible",
        blocks: [
          [
            "ask",
            "if"
          ],
          [
            "what",
            "the test fails,"
          ],
          [
            "who",
            "we"
          ],
          [
            "small",
            "will"
          ],
          [
            "verb",
            "roll back"
          ]
        ],
        end: ".",
        say: "If the test fails, we will roll back.",
        note: "One real case, today. \"will\" comes into the main half only. Never \"if the test will fail\"."
      },
      {
        tab: "Not real",
        blocks: [
          [
            "ask",
            "if"
          ],
          [
            "what",
            "the test failed,"
          ],
          [
            "who",
            "we"
          ],
          [
            "small",
            "would"
          ],
          [
            "verb",
            "roll back"
          ]
        ],
        end: ".",
        say: "If the test failed, we would roll back.",
        note: "Only imagined. Both halves step back: \"failed\" and \"would\". The past form does not mean past time here."
      },
      {
        tab: "Too late",
        blocks: [
          [
            "ask",
            "if"
          ],
          [
            "what",
            "the test had failed,"
          ],
          [
            "who",
            "we"
          ],
          [
            "small",
            "would have"
          ],
          [
            "verb",
            "rolled back"
          ]
        ],
        end: ".",
        say: "If the test had failed, we would have rolled back.",
        note: "A past that did not happen. One more step back: \"had failed\" and \"would have rolled back\"."
      },
      {
        tab: "Turn it",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "small",
            "will"
          ],
          [
            "verb",
            "roll back"
          ],
          [
            "ask",
            "if"
          ],
          [
            "what",
            "the test fails"
          ]
        ],
        end: ".",
        say: "We will roll back if the test fails.",
        note: "The halves can change places in every one of these. With the \"if\" half second, there is no comma."
      }
    ]
  },
  form: [
    [
      "always true (zero conditional)",
      "if + present, present",
      "If a test fails, the build stops."
    ],
    [
      "an instruction",
      "if + present, plain verb",
      "If the page hangs, clear the cache."
    ],
    [
      "possible (first conditional)",
      "if + present, will / can / might",
      "If we add a cache, it will be faster."
    ],
    [
      "not real now (second conditional)",
      "if + past, would / could + plain verb",
      "If I had more time, I would rewrite it."
    ],
    [
      "advice",
      "If I were you, I would + plain verb",
      "If I were you, I would ask for more time."
    ],
    [
      "a past that did not happen (third conditional)",
      "if + had + third form, would have + third form",
      "If we had tested it, we would have found the bug."
    ],
    [
      "if not",
      "unless + present",
      "We will release on Friday unless QA finds a bug."
    ],
    [
      "only if",
      "as long as / provided (that) + present",
      "You can merge as long as the tests pass."
    ],
    [
      "to be ready for it",
      "in case + present",
      "Keep the old build in case we need to roll back."
    ],
    [
      "formal email",
      "Should you + plain verb",
      "Should you have any questions, please contact me."
    ],
    [
      "short forms",
      "if so, if not, if possible, if needed",
      "Is it failing on staging? If so, send me the logs."
    ]
  ],
  rules: [
    {
      r: "\"will\" and \"would\" are right after \"if\" in two cases. When \"if\" means \"whether\": I do not know if she will join. And in a polite request.",
      ex: [
        "I am not sure if the client will agree.",
        "I would be grateful if you would confirm by Friday.",
        "If you would like a demo, let me know."
      ],
      more: true
    },
    {
      r: "Formal writing can drop \"if\" and start with a helper verb. \"Should you need\" means \"If you need\". \"Had we known\" means \"If we had known\". \"Were we to\" means \"If we\".",
      ex: [
        "Should you need any help, please contact me.",
        "Had we known, we would have waited.",
        "Were we to rewrite it, the work would take six months."
      ],
      more: true
    },
    {
      r: "\"Provided that\" and \"provided\" mean \"as long as\", but are more formal. After them comes the present, not \"will\".",
      ex: [
        "We will rent the flat, provided that the price stays the same.",
        "You may use the hall provided you leave it clean."
      ],
      more: true
    },
    {
      r: "Short forms save words when the condition is clear: \"if so\", \"if not\", \"if possible\", \"if needed\", \"if in doubt\".",
      ex: [
        "Is the build green? If so, merge it. If not, tell me.",
        "If possible, send the report today.",
        "I can join the call if needed."
      ],
      more: true
    },
    {
      r: "\"Suppose\" also opens an imagined case. It takes the place of \"if\", so never use both. \"Even if\" means that the result does not change.",
      ex: [
        "Suppose you lost your passport. What would you do?",
        "Even if they pay me double, I will not go."
      ],
      not: "If suppose you lost your passport, what would you do?",
      more: true
    }
  ],
  vs: [
    {
      title: "will or would: how real is it for you?",
      cols: [
        "if + present, will: it can happen",
        "if + past, would: I am imagining"
      ],
      rows: [
        [
          "If we get the budget, we will hire two testers.",
          "If we got the budget, we would hire two testers.",
          "The budget is being discussed. Nobody expects the budget."
        ],
        [
          "If you offer me the role, I will join in June.",
          "If you offered me the role, I would join in June.",
          "A real negotiation. A more careful, distant tone."
        ],
        [
          "What will you do if the database goes down?",
          "What would you do if the database went down?",
          "A plan for tonight. An interview question about an imagined case."
        ]
      ],
      tip: "Answer in the form of the question. To \"What would you do if ...?\", start with \"I would\"."
    }
  ],
  say: [
    {
      r: "In speech the helper verbs shrink: \"I will\" is \"I'll\", \"I would\" is \"I'd\", and \"I had\" is also \"I'd\". After \"'d\", a third form means \"had\"; a plain verb means \"would\".",
      ex: [
        "If I'd known, I'd have told you.",
        "If I had time, I'd help."
      ]
    },
    {
      r: "\"would have\" is said \"would've\": WUUD-uhv. It sounds like \"would of\", but the word is always \"have\".",
      ex: [
        "We would have caught it on staging.",
        "I would have called you."
      ]
    },
    {
      r: "Keep \"won't\" (WOHNT, the vowel of \"go\") apart from \"want\" (WONT). They carry opposite news.",
      ex: [
        "If it fails, we won't release.",
        "If it passes, we want to release."
      ]
    },
    {
      r: "An if half at the front ends with a short pause, where the comma is. In \"If I were you\", \"were\" is weak and \"you\" is strong.",
      ex: [
        "If the test fails, we roll back.",
        "If I were you, I would wait."
      ]
    },
    {
      r: "\"unless\" is strong at the end: uhn-LES.",
      ex: [
        "Unless the client objects, we go live on Monday."
      ]
    }
  ],
  traps: [
    {
      wrong: "If it will rain, we will stay at home.",
      right: "If it rains, we will stay at home.",
      note: "After \"if\", the present already means the future. \"Will\" goes only in the other half. (Step 2)",
      habit: true
    },
    {
      wrong: "If he come late, start without him.",
      right: "If he comes late, start without him.",
      note: "After \"if\", the normal rule holds: he, she and it take -s. (Step 2)"
    },
    {
      wrong: "When I will reach home, I will call you.",
      right: "When I reach home, I will call you.",
      note: "After \"when\", as after \"if\", use the present. (Step 4)",
      habit: true
    },
    {
      wrong: "If I would be rich, I would travel the world.",
      right: "If I were rich, I would travel the world.",
      note: "One \"would\" is enough, and it goes in the other half. (Step 5)",
      habit: true
    },
    {
      wrong: "If I am you, I will not go there.",
      right: "If I were you, I would not go there.",
      note: "I can never be you, so it is not real: \"were\" and \"would\". (Step 6)",
      habit: true
    },
    {
      wrong: "If I would have known, I would have told you.",
      right: "If I had known, I would have told you.",
      note: "After \"if\", say \"had known\". \"If I would have\" is heard in casual American speech, but do not copy it. (Step 7)",
      habit: true
    },
    {
      wrong: "If suppose the car breaks down, what will we do?",
      right: "If the car breaks down, what will we do?",
      note: "\"If\" and \"suppose\" do the same job. Keep one of them. (Step 8)",
      habit: true
    },
    {
      wrong: "Unless you don't pay today, you will lose the room.",
      right: "Unless you pay today, you will lose the room.",
      note: "\"Unless\" already means \"if not\". A second \"not\" says the opposite of what you mean. (Step 9)",
      habit: true
    },
    {
      wrong: "In case if you get lost, call me.",
      right: "If you get lost, call me.",
      note: "\"In case\" and \"if\" are two different joining words. Choose one: here, \"if\". (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "If the car ___ again, we will call the mechanic.",
      options: [
        "will stop",
        "stops",
        "would stop"
      ],
      answer: 1,
      why: "After \"if\" comes the present, not \"will\". The \"will\" is in the other half."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "If I will get time, I will call you tonight.",
      answers: [
        "If I get time, I will call you tonight.",
        "I will call you tonight if I get time.",
        "If I get the time, I will call you tonight.",
        "I will call you tonight if I get the time.",
        "If I get some time, I will call you tonight.",
        "I will call you tonight if I get some time.",
        "If I have time, I will call you tonight.",
        "I will call you tonight if I have time.",
        "If I have the time, I will call you tonight.",
        "I will call you tonight if I have the time.",
        "If I have some time, I will call you tonight.",
        "I will call you tonight if I have some time.",
        "If I find time, I will call you tonight.",
        "I will call you tonight if I find time.",
        "If I find the time, I will call you tonight.",
        "I will call you tonight if I find the time.",
        "If I find some time, I will call you tonight.",
        "I will call you tonight if I find some time.",
        "If I get time, I can call you tonight."
      ],
      why: "This is a condition, so there is no \"will\" after \"if\": if I get time."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I'll make some tea when the film ___. (end)",
      answers: [
        "ends",
        "has ended",
        "is over"
      ],
      why: "After \"when\", as after \"if\", the present means the future: when the film ends."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "If you leave ice in the sun, it ___. It happens every time.",
      options: [
        "melts",
        "would melt",
        "melted"
      ],
      answer: 0,
      why: "What is always true takes the present in both halves."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "we",
        "will",
        "go",
        "to",
        "the",
        "beach",
        "if",
        "the",
        "weather",
        "is",
        "good"
      ],
      answers: [
        "We will go to the beach if the weather is good.",
        "If the weather is good, we will go to the beach."
      ],
      why: "\"Will\" goes with \"go\". After \"if\" comes the present: is."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "My flight is booked for tomorrow. \"___ I land, I'll call you.\"",
      options: [
        "If",
        "Unless",
        "When"
      ],
      answer: 2,
      why: "The plane is sure to land, so: when. \"If\" is for what may or may not happen."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Unless you do not hurry, we will miss the train.",
      answers: [
        "Unless you hurry, we will miss the train.",
        "If you do not hurry, we will miss the train.",
        "We will miss the train unless you hurry.",
        "We will miss the train if you do not hurry.",
        "Unless you hurry up, we will miss the train.",
        "If you do not hurry up, we will miss the train."
      ],
      why: "\"Unless\" means \"if not\". Use \"unless\" with no \"not\", or \"if\" with \"not\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "If I ___ you, I would see a doctor.",
      answers: [
        "were",
        "was"
      ],
      why: "Advice takes \"If I were you\". In casual speech people also say \"If I was you\"."
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "If",
        "we",
        "had",
        "a",
        "bigger",
        "car,",
        "we",
        "take",
        "everyone."
      ],
      gap: 7,
      word: "would",
      options: [
        "would",
        "will"
      ],
      why: "The bigger car is not real now: the past form after \"if\", and \"would\" before the plain verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "If we have left earlier, we would have caught the train.",
      answers: [
        "If we had left earlier, we would have caught the train.",
        "We would have caught the train if we had left earlier.",
        "Had we left earlier, we would have caught the train.",
        "If we had left earlier, we could have caught the train.",
        "We could have caught the train if we had left earlier.",
        "Had we left earlier, we could have caught the train.",
        "If we had left earlier, we might have caught the train.",
        "We might have caught the train if we had left earlier.",
        "Had we left earlier, we might have caught the train."
      ],
      why: "After \"if\" say \"had left\". \"Would have\" goes only in the other half."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "Take a jacket ___ it gets cold in the evening.",
      options: [
        "in case",
        "unless",
        "as long as"
      ],
      answer: 0,
      why: "You get ready now for something that may happen: in case."
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "When my wife will come home, we will eat if the food will be ready.",
      answers: [
        "When my wife comes home, we will eat if the food is ready.",
        "When my wife gets home, we will eat if the food is ready.",
        "When my wife is home, we will eat if the food is ready.",
        "Once my wife comes home, we will eat if the food is ready.",
        "As soon as my wife comes home, we will eat if the food is ready.",
        "We will eat when my wife comes home if the food is ready.",
        "If the food is ready, we will eat when my wife comes home.",
        "When my wife comes home, we will eat if the food is ready by then."
      ],
      why: "After \"when\" and after \"if\" the present means the future. Only the middle part keeps \"will\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"If I had a spare room, I would let you stay.\" Does the speaker have a spare room?",
      options: [
        "Yes",
        "No",
        "Maybe"
      ],
      answer: 1,
      why: "The past form after \"if\", with \"would\", is for a case that is not real now. There is no spare room."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"If we had booked early, we would have got good seats.\" What really happened?",
      options: [
        "They booked late, and the seats were bad",
        "They booked early, and the seats were good",
        "They booked early, but the seats were bad"
      ],
      answer: 0,
      why: "\"Had booked\" and \"would have got\" describe a past that did not happen. The real past is the opposite of each half."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "Who thinks the job is less likely?",
      options: [
        "Asha: \"If I get the job, I will move to Pune.\"",
        "Rohan: \"If I got the job, I would move to Pune.\"",
        "Both think the same"
      ],
      answer: 1,
      why: "\"Got\" and \"would\" show that Rohan is only imagining it. Asha uses \"get\" and \"will\": for her it can happen."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "If you touch fire, it burns you.",
        "If the rain stops, we will go out.",
        "If I had wings, I would fly.",
        "If you had run, you would have caught the bus."
      ],
      right: [
        "always true",
        "possible today",
        "not real now",
        "a past that did not happen"
      ],
      why: "Read the two verb forms together. Each pair of forms has one meaning."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "If I ___ her number, I would call her. But I have no idea. (know)",
      answers: [
        "knew"
      ],
      why: "Not real now: the past form after \"if\". Here \"knew\" is about now, not the past."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "If I would know the answer, I would tell you.",
      answers: [
        "If I knew the answer, I would tell you.",
        "I would tell you if I knew the answer."
      ],
      why: "One \"would\" is enough, in the other half. After \"if\", take the past form: knew."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "You can go out with your friends ___ you come home by nine.",
      options: [
        "in case",
        "unless",
        "as long as"
      ],
      answer: 2,
      why: "Coming home by nine is the condition for a yes: \"as long as\" means \"only if\"."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "In case if you need any help, call me.",
      answers: [
        "If you need any help, call me.",
        "In case you need any help, call me.",
        "Call me if you need any help.",
        "Call me in case you need any help.",
        "If you need help, call me.",
        "Call me if you need help."
      ],
      why: "\"in case\" and \"if\" are two joining words. One is enough: here, \"if\" is the clear choice.",
      step: 10
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "if",
        "you",
        "had",
        "asked",
        "me",
        "I",
        "would",
        "have",
        "said",
        "yes"
      ],
      answers: [
        "If you had asked me, I would have said yes."
      ],
      why: "A past that did not happen: \"had asked\" after \"if\", and \"would have said\" in the other half.",
      also: [
        "I would have said yes if you had asked me."
      ]
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "Children",
        "cannot",
        "swim",
        "here",
        "an",
        "adult",
        "is",
        "with",
        "them."
      ],
      gap: 4,
      word: "unless",
      options: [
        "unless",
        "if",
        "in case"
      ],
      why: "It means \"if an adult is not with them\". \"Unless\" holds that \"not\"."
    },
    {
      t: "fill",
      stage: 2,
      q: "___ you have any questions, please contact me. (formal: one word, not \"If\")",
      answers: [
        "Should"
      ],
      why: "\"Should you have\" is the formal form of \"If you have\". It is common in the last line of a business email."
    },
    {
      t: "choose",
      stage: 2,
      q: "Which closing line is right?",
      options: [
        "If you have any questions, let me know.",
        "If you will have any questions, let me know.",
        "If you would have any questions, let me know."
      ],
      answer: 0,
      why: "The if half takes the present. The main half is an instruction: let me know.",
      step: 3
    },
    {
      t: "dictate",
      stage: 2,
      say: "If I'd known, I'd have told you.",
      answers: [
        "If I had known, I would have told you.",
        "If I had known, I'd have told you.",
        "If I'd known, I would have told you.",
        "If I'd known, I would've told you.",
        "If I had known, I would've told you."
      ],
      why: "The first \"I'd\" is \"I had\", before the third form \"known\". The second is \"I would\", before \"have\".",
      step: 7
    },
    {
      t: "say",
      stage: 2,
      step: 6,
      text: "If I were you, I'd see a doctor."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Interview. \"What would you do if a release failed on a Friday night?\" Answer in the form of the question.",
      plain: "If release will fail, I will do rollback.",
      answers: [
        "If a release failed, I would roll back first and then look for the cause.",
        "I would roll back first. If the rollback failed too, I'd call the on-call lead.",
        "If that happened, I would roll back and inform the team."
      ],
      need: [
        {
          label: "Answer with \"I would\" or \"I'd\"",
          any: [
            "i would",
            "i'd"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"will\" or \"would\" in the if half: if a release failed, if that happened",
          any: [
            "if release will",
            "if the release will",
            "if a release will",
            "if it will fail",
            "if that will happen",
            "if release would",
            "if the release would",
            "if a release would",
            "if it would fail",
            "if that would happen"
          ]
        }
      ],
      bad: [
        "If the release will fail, I would roll back.",
        "If a release would fail, I would roll back first.",
        "I will roll back the release."
      ],
      why: "The question is about an imagined case, so the answer keeps \"would\". The if half takes the past: if a release failed.",
      step: 8
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "If we have taken a map, we will not get lost yesterday.",
      answers: [
        "If we had taken a map, we would not have got lost yesterday.",
        "If we had taken a map, we would not have gotten lost yesterday.",
        "We would not have got lost yesterday if we had taken a map.",
        "We would not have gotten lost yesterday if we had taken a map.",
        "Had we taken a map, we would not have got lost yesterday.",
        "If we had taken a map, we might not have got lost yesterday."
      ],
      why: "Yesterday is over, so both halves are about the past: \"had taken\" and \"would not have got lost\"."
    },
    {
      t: "build",
      stage: 3,
      step: 9,
      start: "We will eat outside.",
      steps: [
        {
          add: "if the evening is cool",
          answers: [
            "We will eat outside if the evening is cool.",
            "If the evening is cool, we will eat outside."
          ],
          bad: [
            "We will eat outside if the evening will be cool.",
            "We will eat outside if the evening would be cool."
          ]
        },
        {
          add: "unless your parents feel tired",
          answers: [
            "We will eat outside if the evening is cool, unless your parents feel tired.",
            "If the evening is cool, we will eat outside, unless your parents feel tired.",
            "Unless your parents feel tired, we will eat outside if the evening is cool."
          ],
          bad: [
            "We will eat outside if the evening is cool, unless your parents do not feel tired.",
            "We will eat outside if the evening is cool, unless your parents will feel tired."
          ]
        }
      ],
      why: "After \"if\" and \"unless\" comes the present. \"Unless\" brings its own \"not\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "If suppose the train is late, what will we do?",
      answers: [
        "If the train is late, what will we do?",
        "Suppose the train is late. What will we do?",
        "Supposing the train is late, what will we do?",
        "What will we do if the train is late?",
        "If the train is late, what shall we do?",
        "Suppose the train is late. What shall we do?",
        "Supposing the train is late, what shall we do?",
        "What shall we do if the train is late?",
        "If the train is late, what should we do?",
        "Suppose the train is late. What should we do?",
        "Supposing the train is late, what should we do?",
        "What should we do if the train is late?",
        "If the train is late, what can we do?",
        "Suppose the train is late. What can we do?",
        "Supposing the train is late, what can we do?",
        "What can we do if the train is late?",
        "If the train is late, what do we do?",
        "Suppose the train is late. What do we do?",
        "Supposing the train is late, what do we do?",
        "What do we do if the train is late?"
      ],
      why: "\"If\" and \"suppose\" do the same job. Keep one of them."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"If I won a crore, I would stop working.\" What does the speaker think?",
      options: [
        "I may win it soon",
        "It is only a dream",
        "I won it last year"
      ],
      answer: 1,
      why: "\"Won\" with \"would\" is for an imagined case. \"If I win, I will\" would show a real hope."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "If she ___ late again, we will start without her. (be)",
      answers: [
        "is"
      ],
      why: "After \"if\" comes the present, and \"she\" takes \"is\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "If he don't come, I will go alone.",
      answers: [
        "If he doesn't come, I will go alone.",
        "I will go alone if he doesn't come."
      ],
      why: "After \"if\", use the normal present: he doesn't."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "If you ___ ill, stay at home. (feel)",
      answers: [
        "feel",
        "are feeling"
      ],
      why: "An instruction: the present after \"if\", then the plain verb."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "give",
        "her",
        "some",
        "milk",
        "if",
        "the",
        "baby",
        "cries"
      ],
      answers: [
        "Give her some milk if the baby cries.",
        "If the baby cries, give her some milk."
      ],
      why: "The instruction takes the plain verb \"give\". After \"if\" comes the present, with -s for the baby."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "If I am you, I will not buy that phone.",
      answers: [
        "If I were you, I would not buy that phone.",
        "If I was you, I would not buy that phone.",
        "I would not buy that phone if I were you.",
        "I would not buy that phone if I was you."
      ],
      why: "I can never be you, so it is not real: \"were\" and \"would\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "\"I have a bad cough.\" \"If I were you, I ___ go to work today.\" (say no)",
      answers: [
        "wouldn't",
        "would not"
      ],
      why: "After \"If I were you\" comes \"would\" or \"wouldn't\"."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "what",
        "would",
        "you",
        "do",
        "if",
        "you",
        "lost",
        "your",
        "phone"
      ],
      answers: [
        "What would you do if you lost your phone?"
      ],
      why: "Only the other half is a question: \"would\" before \"you\". The \"if\" half keeps its order.",
      also: [
        "If you lost your phone, what would you do?"
      ],
      end: "?"
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "What ___ if the flight is cancelled?",
      options: [
        "we will do",
        "will we do",
        "we do"
      ],
      answer: 1,
      why: "In a question, \"will\" comes before the person."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I won't go to the party ___ you come with me. (one word: if not)",
      answers: [
        "unless"
      ],
      why: "It means \"if you don't come with me\": unless."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "You can borrow my bike as long as you will bring it back tonight.",
      answers: [
        "You can borrow my bike as long as you bring it back tonight.",
        "You can borrow my bike if you bring it back tonight.",
        "You can borrow my bike provided you bring it back tonight.",
        "You can borrow my bike provided that you bring it back tonight.",
        "You can borrow my bike so long as you bring it back tonight.",
        "As long as you bring it back tonight, you can borrow my bike."
      ],
      why: "After \"as long as\", as after \"if\", the present means the future."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Speak about three things: what you will do this weekend if the weather is good, what you would do if you had a year of holiday, and one thing you would have done differently last year.",
      secs: 60,
      checklist: [
        "The weekend: \"If the weather is ..., I will ...\"",
        "The dream: \"If I had ..., I would ...\"",
        "Last year: \"If I had ..., I would have ...\", with no \"would\" after \"if\""
      ],
      model: "If the weather is good this weekend, I'll take my kids to the zoo. If it rains, we'll stay at home and cook something nice. If I had a year of holiday, I would travel across India by train, and I'd learn to play the guitar. Last year I hurt my back. If I had gone to the doctor sooner, I would have got better much faster."
    },
    {
      kind: "speak",
      ask: "Answer aloud: \"What would you do if you disagreed with your manager about a deadline?\" Then say one thing you would have done differently in your last project.",
      secs: 60,
      checklist: [
        "The imagined case: \"If I disagreed, I would ...\"",
        "The last project: \"If I had ..., I would have ...\"",
        "No \"will\" or \"would\" in any if half"
      ],
      model: "If I disagreed with my manager about a deadline, I would first check my own estimate. Then I would show the tasks and the risks, and I'd offer two options: a smaller release on time, or the full one a week later. If she still wanted the first date, I would commit to it and report progress every day. In my last project, if I had raised the risk in the first week, we would have had time to cut the scope."
    }
  ],
  probe: [
    2,
    10,
    18
  ],
  see: [
    "t:if-mixed",
    "t:time-clauses",
    "t:modal-have",
    "t:had-done",
    "t:requests",
    "t:indirect-q",
    "u:sp-system-design",
    "u:sp-say-no",
    "u:sp-salary"
  ],
  advPractice: [
    23
  ]
};
