// Grammar topic "joining". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "joining",
  name: "Conjunctions and linkers",
  title: "and, but, so, because, although, however",
  level: "core",
  hook: "One link needs one joining word. Say \"although\" or \"but\", and \"because\" or \"so\", never both. A comma alone joins nothing.",
  use: "For putting two ideas in one sentence and showing the link: one more point, a contrast, a reason, a result or a choice.",
  glance: {
    cols: [
      "The link",
      "Joining word",
      "Example"
    ],
    rows: [
      [
        "One more point",
        "and, also, too",
        "It's cheap *and* clean."
      ],
      [
        "A contrast",
        "but, although",
        "It's old, *but* it works."
      ],
      [
        "A contrast + noun",
        "despite",
        "*Despite* the heat, we walked."
      ],
      [
        "A reason",
        "because",
        "I left *because* I was tired."
      ],
      [
        "A reason + noun",
        "because of",
        "I left *because of* the noise."
      ],
      [
        "A result",
        "so",
        "I was tired, *so* I left."
      ],
      [
        "A choice",
        "or, either ... or",
        "*Either* call *or* text me."
      ],
      [
        "Two sides",
        "while",
        "I cook, *while* he cleans."
      ]
    ]
  },
  steps: [
    {
      name: "Which joining word do I need?",
      say: [
        "Ask what the second idea does. Does it add something, surprise us, give a reason, give a result or give a choice? Each link has its own word."
      ],
      tables: [
        {
          cols: [
            "The second idea is",
            "Say",
            "Example"
          ],
          rows: [
            [
              "one more thing",
              "*and*",
              "I washed the plates *and* cleaned the kitchen."
            ],
            [
              "a contrast, a surprise",
              "*but*",
              "The room is small, *but* it gets a lot of light."
            ],
            [
              "a reason: why?",
              "*because*",
              "She is happy *because* she passed the exam."
            ],
            [
              "a result: what then?",
              "*so*",
              "The lift was broken, *so* we took the stairs."
            ],
            [
              "a choice",
              "*or*",
              "Shall we eat in *or* go out?"
            ],
            [
              "a warning: if not, then ...",
              "*or*",
              "Take a coat, *or* you will be cold."
            ],
            [
              "what you want to do",
              "*to* + verb",
              "I went out *to* buy milk."
            ]
          ],
          note: "\"Because\" looks back to the reason. \"So\" looks forward to the result."
        }
      ],
      not: {
        wrong: "I went to the bank for open an account.",
        right: "I went to the bank to open an account."
      },
      to: [
        "purpose"
      ],
      try: [
        {
          q: "I was hungry, ___ I made a sandwich.",
          options: [
            "because",
            "so",
            "but"
          ],
          answer: 1,
          why: "The sandwich is the result of being hungry: so."
        },
        {
          q: "The film was long, ___ I enjoyed it.",
          options: [
            "but",
            "because",
            "or"
          ],
          answer: 0,
          why: "A long film can be boring, so enjoying it is a small surprise: but."
        },
        {
          q: "He took a day off ___ his son was ill.",
          options: [
            "so",
            "or",
            "because"
          ],
          answer: 2,
          why: "His son's illness is the reason for the day off: because."
        }
      ]
    },
    {
      name: "Can I use although and but together?",
      say: [
        "No. One link needs *one* joining word. If you start with \"although\", leave out \"but\". If you start with \"because\", \"as\" or \"since\", leave out \"so\"."
      ],
      tables: [
        {
          title: "Keep one of the two",
          cols: [
            "Word at the front",
            "Word in the middle"
          ],
          rows: [
            [
              "*Although* he is rich, he lives simply.",
              "He is rich, *but* he lives simply."
            ],
            [
              "*Because* it was late, we took a cab.",
              "It was late, *so* we took a cab."
            ],
            [
              "*As* the shop was shut, I came back.",
              "The shop was shut, *so* I came back."
            ]
          ],
          note: "In speech, the second column is more common."
        }
      ],
      not: {
        wrong: "Although he is rich, but he lives simply.",
        right: "Although he is rich, he lives simply."
      },
      try: [
        {
          q: "Because I missed the bus, ___.",
          options: [
            "so I walked",
            "I walked"
          ],
          answer: 1,
          why: "\"Because\" already makes the link, so there is no \"so\"."
        },
        {
          q: "___ she was tired, but she cooked for everyone.",
          options: [
            "Although",
            "(nothing)"
          ],
          answer: 1,
          why: "\"But\" is already there. With \"although\" too, there would be two words for one link."
        },
        {
          q: "Which sentence is right?",
          options: [
            "Although the soup was cold, I ate it.",
            "Although the soup was cold, but I ate it.",
            "Although the soup was cold, so I ate it."
          ],
          answer: 0,
          why: "\"Although\" does the whole job alone."
        }
      ]
    },
    {
      name: "Do I say because or because of?",
      say: [
        "Look at what comes next. If it is a full sentence, with a person or thing and a verb, say *because*. If it is only a noun, say *because of*."
      ],
      tables: [
        {
          cols: [
            "because + a full sentence",
            "because of + a noun"
          ],
          rows: [
            [
              "We stayed in *because* it was hot.",
              "We stayed in *because of* the heat."
            ],
            [
              "I woke up *because* the dog barked.",
              "I woke up *because of* the dog."
            ],
            [
              "He is late *because* the roads are full.",
              "He is late *because of* the traffic."
            ]
          ],
          note: "\"Due to\" works like \"because of\": only a noun follows. The flight was late due to fog."
        }
      ],
      not: {
        wrong: "We are late because of the car broke down.",
        right: "We are late because the car broke down."
      },
      try: [
        {
          q: "I could not sleep ___ the noise.",
          options: [
            "because",
            "because of"
          ],
          answer: 1,
          why: "\"The noise\" is only a noun, with no verb after it: because of."
        },
        {
          q: "I could not sleep ___ the baby was crying.",
          options: [
            "because",
            "because of",
            "due to"
          ],
          answer: 0,
          why: "\"The baby was crying\" is a full sentence: because."
        },
        {
          q: "The match was stopped due to ___.",
          options: [
            "it was raining",
            "rain"
          ],
          answer: 1,
          why: "\"Due to\" takes a noun, like \"because of\"."
        }
      ]
    },
    {
      name: "When do I say although, though or even though?",
      say: [
        "All three mean \"but\", and all three go before a full sentence. *Even though* is the strongest: the fact is true, and the result is a real surprise. \"Even\" alone cannot join."
      ],
      tables: [
        {
          cols: [
            "Word",
            "How it feels",
            "Example"
          ],
          rows: [
            [
              "*although*",
              "a little formal",
              "*Although* the flat is old, it is comfortable."
            ],
            [
              "*though*",
              "everyday",
              "I like her, *though* we often disagree."
            ],
            [
              "*even though*",
              "strong surprise",
              "He came to work *even though* he had a fever."
            ],
            [
              "*though*, at the end",
              "only in speech",
              "The food was great. It was expensive, *though*."
            ]
          ]
        }
      ],
      not: {
        wrong: "Even I told him twice, he forgot.",
        right: "Even though I told him twice, he forgot."
      },
      try: [
        {
          q: "___ she is only six, she can read well.",
          options: [
            "Even",
            "Even though",
            "But"
          ],
          answer: 1,
          why: "\"Even\" cannot join two sentences. The joining word is \"even though\"."
        },
        {
          q: "\"Nice phone. A bit heavy, ___.\"",
          options: [
            "though",
            "although"
          ],
          answer: 0,
          why: "Only \"though\" can stand at the end of a sentence."
        },
        {
          q: "\"He went to work even though he was ill.\" Was he ill?",
          options: [
            "No",
            "We do not know",
            "Yes"
          ],
          answer: 2,
          why: "\"Even though\" brings in something true. The surprise is that he still went."
        }
      ]
    },
    {
      name: "How do I use despite and in spite of?",
      say: [
        "They mean \"although\", but only a *noun* or an *-ing* word comes after them. \"In spite of\" has \"of\". \"Despite\" never does."
      ],
      tables: [
        {
          cols: [
            "although + a full sentence",
            "despite, in spite of + a noun or -ing"
          ],
          rows: [
            [
              "*Although* it rained, we had fun.",
              "*Despite* the rain, we had fun."
            ],
            [
              "*Although* he has a bad knee, he plays tennis.",
              "*In spite of* his bad knee, he plays tennis."
            ],
            [
              "*Although* I was tired, I finished the book.",
              "*Despite* being tired, I finished the book."
            ]
          ],
          note: "In speech, \"but\" and \"even though\" are more common than \"despite\"."
        }
      ],
      not: {
        wrong: "Despite of the cold, she went swimming.",
        right: "Despite the cold, she went swimming."
      },
      try: [
        {
          q: "___ the high price, people buy it.",
          options: [
            "Despite of",
            "Although",
            "Despite"
          ],
          answer: 2,
          why: "\"The high price\" is only a noun, so not \"although\". And \"despite\" takes no \"of\"."
        },
        {
          q: "Despite ___ early, we missed the bus.",
          options: [
            "leaving",
            "we left",
            "left"
          ],
          answer: 0,
          why: "After \"despite\" the verb takes -ing."
        },
        {
          q: "___ of the crowd, we found a table.",
          options: [
            "Despite",
            "In spite"
          ],
          answer: 1,
          why: "The form with \"of\" is \"in spite of\"."
        }
      ]
    },
    {
      name: "Where do also, too and as well go?",
      say: [
        "All three add one more point. *Also* goes before the main verb, but after am, is, are or can. *Too* and *as well* go at the end. After \"not\", say *either*."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Place",
            "Example"
          ],
          rows: [
            [
              "*also*",
              "before the main verb",
              "He *also* plays the guitar."
            ],
            [
              "*also*",
              "after am, is, are, can, have",
              "She is *also* a teacher."
            ],
            [
              "*too*",
              "at the end",
              "I'm coming *too*."
            ],
            [
              "*as well*",
              "at the end",
              "Bring your brother *as well*."
            ],
            [
              "*either*",
              "at the end, with \"not\"",
              "I don't smoke, and I don't drink *either*."
            ]
          ]
        }
      ],
      not: {
        wrong: "He plays also the guitar.",
        right: "He also plays the guitar."
      },
      to: [
        "also-only"
      ],
      try: [
        {
          q: "I ___.",
          options: [
            "bought also some fruit",
            "also bought some fruit"
          ],
          answer: 1,
          why: "\"Also\" goes before the main verb, \"bought\"."
        },
        {
          q: "I haven't eaten, and my wife hasn't eaten ___.",
          options: [
            "either",
            "too",
            "also"
          ],
          answer: 0,
          why: "In a sentence with \"not\", the word at the end is \"either\"."
        },
        {
          q: "My mother can swim. My father can swim ___.",
          options: [
            "also well",
            "as well"
          ],
          answer: 1,
          why: "\"As well\" goes at the end and means \"too\"."
        }
      ]
    },
    {
      name: "How do I join a pair: both, either, neither?",
      say: [
        "These words work in pairs, one before each thing. *Both ... and* means the two. *Either ... or* means one of the two. *Neither ... nor* means not one and not the other, so do not add \"not\"."
      ],
      tables: [
        {
          cols: [
            "Pair",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "*both ... and*",
              "the two",
              "*Both* my mother *and* my aunt are doctors."
            ],
            [
              "*either ... or*",
              "one of the two",
              "You can pay *either* by card *or* in cash."
            ],
            [
              "*neither ... nor*",
              "not one, not the other",
              "*Neither* the fan *nor* the light is working."
            ]
          ]
        }
      ],
      not: {
        wrong: "Neither the shop nor the bank is not open.",
        right: "Neither the shop nor the bank is open."
      },
      try: [
        {
          q: "He speaks neither Hindi ___ English.",
          options: [
            "nor",
            "and"
          ],
          answer: 0,
          why: "\"Neither\" always goes with \"nor\"."
        },
        {
          q: "We can meet either today ___ tomorrow.",
          options: [
            "and",
            "nor",
            "or"
          ],
          answer: 2,
          why: "\"Either\" gives a choice, so its partner is \"or\"."
        },
        {
          q: "Neither Ravi nor his wife ___.",
          options: [
            "doesn't drive",
            "drives"
          ],
          answer: 1,
          why: "\"Neither\" already means \"not\", so the verb has no \"not\"."
        }
      ]
    },
    {
      name: "How do I compare two people or things?",
      say: [
        "To put two sides next to each other in one sentence, say *while* or *whereas*. \"Whereas\" is more formal. To start a new sentence, say *On the other hand*. Always keep \"the\"."
      ],
      tables: [
        {
          cols: [
            "Where",
            "Say",
            "Example"
          ],
          rows: [
            [
              "in one sentence",
              "*while*",
              "I get up early, *while* my wife sleeps till eight."
            ],
            [
              "in one sentence, formal",
              "*whereas*",
              "Delhi is dry, *whereas* Mumbai is humid."
            ],
            [
              "a new sentence",
              "*On the other hand,*",
              "A car is quicker. *On the other hand*, parking is a problem."
            ]
          ],
          note: "In speech, a simple \"but\" is enough: I like tea, but he likes coffee."
        }
      ],
      not: {
        wrong: "On other hand, the train is cheaper.",
        right: "On the other hand, the train is cheaper."
      },
      try: [
        {
          q: "My son loves maths, ___ my daughter loves art.",
          options: [
            "whereas",
            "despite",
            "because of"
          ],
          answer: 0,
          why: "Two sides in one sentence: whereas. The other two need only a noun after them."
        },
        {
          q: "The flat is far from my office. ___, the rent is low.",
          options: [
            "On other hand",
            "On the other hand",
            "In other hand"
          ],
          answer: 1,
          why: "The phrase has \"on\" and \"the\"."
        },
        {
          q: "\"I drink tea, while he drinks coffee.\" What does \"while\" show here?",
          options: [
            "a reason",
            "a result",
            "a difference"
          ],
          answer: 2,
          why: "It puts two people side by side: their habits are different."
        }
      ]
    },
    {
      name: "What about commas, However and Therefore?",
      say: [
        "A comma *cannot* join two full sentences. Use a full stop, or add a joining word. *However* and *Therefore* are not joining words: they start a new sentence, and a comma comes after them."
      ],
      tables: [
        {
          cols: [
            "Joins inside a sentence",
            "Starts a new sentence"
          ],
          rows: [
            [
              "It is cheap, *but* it breaks easily.",
              "It is cheap. *However*, it breaks easily."
            ],
            [
              "I was ill, *so* I stayed in bed.",
              "I was ill. *Therefore*, I stayed in bed."
            ],
            [
              "The road was closed, *so* we turned back.",
              "The road was closed. *As a result*, we turned back."
            ],
            [
              "The hotel is clean *and* has a pool.",
              "The hotel is clean. *In addition*, it has a pool."
            ]
          ],
          note: "Say the left side. The right side is for formal writing."
        }
      ],
      not: {
        wrong: "It was raining, we took an umbrella.",
        right: "It was raining, so we took an umbrella."
      },
      to: [
        "writing"
      ],
      try: [
        {
          q: "Which one is right in a letter?",
          options: [
            "The room was clean, however it was noisy.",
            "The room was clean. However, it was noisy."
          ],
          answer: 1,
          why: "\"However\" starts a new sentence, so a full stop comes before it."
        },
        {
          q: "Which one is right?",
          options: [
            "I called you, you did not answer.",
            "I called you, but you did not answer."
          ],
          answer: 1,
          why: "Two full sentences need a joining word. A comma alone is not enough."
        },
        {
          q: "You are chatting with a friend. Which sounds natural?",
          options: [
            "I was sleepy, so I had some coffee.",
            "I was sleepy. Therefore, I had some coffee."
          ],
          answer: 0,
          why: "\"Therefore\" is correct but formal. In a chat, people say \"so\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I'm tired, so I'm going to bed.",
        "The milk's finished, but there's some curd.",
        "Wash your hands and sit down.",
        "I'm not hungry, though."
      ]
    },
    {
      name: "On the way",
      ex: [
        "I'm late because of the traffic.",
        "Take a cab, or you'll miss the train.",
        "We can go either by bus or by metro.",
        "It's far, but the road is good."
      ]
    },
    {
      name: "Shops and doctor",
      ex: [
        "I like it, but it's a bit expensive.",
        "I'll take the blue one as well.",
        "I came because my back hurts.",
        "Neither size fits me."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm free today, so I can help.",
        "I couldn't join because I was travelling.",
        "I'll check the logs and call you.",
        "It works, but it's slow."
      ]
    }
  ],
  talk: {
    title: "A short talk: choosing a flat",
    lines: [
      [
        "Meera",
        "I like this flat, *but* the kitchen is tiny."
      ],
      [
        "Joseph",
        "It is, *though* the balcony is lovely. Is it near the metro?"
      ],
      [
        "Meera",
        "Five minutes. The other one is cheaper *because* it is far from everything."
      ],
      [
        "Joseph",
        "*So* we save on rent *and* spend it on cabs."
      ],
      [
        "Meera",
        "Exactly. *Even though* this one costs more, I prefer it."
      ],
      [
        "Joseph",
        "*Both* the bedrooms *and* the hall get good light *as well*."
      ],
      [
        "Meera",
        "Let's decide today, *or* someone else will take it."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Adding one more point",
        r: "Say \"and\" inside the sentence. In a report, start a new sentence with \"In addition,\".",
        ex: [
          "I fixed the bug and added a test.",
          "I fixed the bug. In addition, I added a test."
        ]
      },
      {
        name: "A contrast, or a surprise",
        r: "Say \"but\", or put \"although\" at the head of one half. \"even though\" is stronger, and \"However,\" starts a new sentence.",
        ex: [
          "The fix is ready, but it is not tested.",
          "Although the deadline was tight, we delivered on time.",
          "The fix works. However, it needs more testing."
        ]
      },
      {
        name: "Giving a reason",
        r: "Say \"because\" before a full sentence, and \"because of\" before a noun.",
        ex: [
          "We were late because the build failed.",
          "We were late because of the build failure."
        ]
      },
      {
        name: "Giving a result",
        r: "Say \"so\" inside the sentence. In a report, start a new sentence with \"Therefore,\" or \"As a result,\".",
        ex: [
          "The tests passed, so we released it.",
          "The disk filled up. As a result, the backup failed."
        ]
      },
      {
        name: "Comparing two options",
        r: "Say \"while\" or \"whereas\" inside one sentence. In a new sentence, say \"On the other hand,\".",
        ex: [
          "The old service is in Java, whereas the new one is in Go.",
          "A queue is safer. On the other hand, it adds one more component."
        ]
      },
      {
        name: "Talk and chat, or a report",
        r: "In speech and chat, say \"and\", \"but\", \"so\" and \"also\". Keep \"however\", \"therefore\", \"moreover\" and \"hence\" for reports and formal email, where they are at home.",
        ex: [
          "Stand-up: The build is green, so I will merge today.",
          "Report: All tests passed. Therefore, the release can go ahead.",
          "Chat: Also, the staging data is two weeks old."
        ]
      },
      {
        name: "Moving your talk along",
        r: "In speech, \"so\" opens a new point and \"anyway\" goes back to the main point. \"actually\" corrects or surprises, so do not start every sentence with it.",
        ex: [
          "So, yesterday I finished the migration.",
          "Anyway, the fix is in review now.",
          "\"Is the bug in the app?\" \"Actually, it is in the API.\""
        ]
      }
    ],
    no: [
      {
        name: "Why you do something: a purpose",
        ex: "I called to ask about the invoice.",
        t: "purpose"
      },
      {
        name: "One action timed against another",
        ex: "I'll merge it as soon as the tests pass.",
        t: "time-clauses"
      },
      {
        name: "A condition",
        ex: "If the build fails, I will tell you.",
        t: "if"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      what: "first idea",
      small: "linking word",
      verb: "second idea"
    },
    frames: [
      {
        tab: "but",
        blocks: [
          [
            "what",
            "the fix works,"
          ],
          [
            "small",
            "but"
          ],
          [
            "verb",
            "it is slow"
          ]
        ],
        end: ".",
        say: "The fix works, but it is slow.",
        note: "\"but\" stands between two full sentences, with a comma before it."
      },
      {
        tab: "although",
        blocks: [
          [
            "small",
            "although"
          ],
          [
            "what",
            "the fix works,"
          ],
          [
            "verb",
            "it is slow"
          ]
        ],
        end: ".",
        say: "Although the fix works, it is slow.",
        note: "\"although\" goes to the front and \"but\" goes away. One link needs one linking word. Many keep both."
      },
      {
        tab: "However",
        blocks: [
          [
            "what",
            "the fix works."
          ],
          [
            "small",
            "However,"
          ],
          [
            "verb",
            "it is slow"
          ]
        ],
        end: ".",
        say: "The fix works. However, it is slow.",
        note: "\"However\" cannot join. It starts a new sentence: a full stop before it, a comma after it."
      },
      {
        tab: "so",
        blocks: [
          [
            "what",
            "the disk was full,"
          ],
          [
            "small",
            "so"
          ],
          [
            "verb",
            "the backup failed"
          ]
        ],
        end: ".",
        say: "The disk was full, so the backup failed.",
        note: "A new pair. The reason comes first, then \"so\" and the result."
      },
      {
        tab: "because",
        blocks: [
          [
            "small",
            "because"
          ],
          [
            "what",
            "the disk was full,"
          ],
          [
            "verb",
            "the backup failed"
          ]
        ],
        end: ".",
        say: "Because the disk was full, the backup failed.",
        note: "\"because\" goes to the front and \"so\" goes away, just as \"but\" did. Never both."
      }
    ]
  },
  form: [
    [
      "add a point",
      "and · In addition, (new sentence)",
      "I fixed the bug and added a test."
    ],
    [
      "contrast, inside one sentence",
      "but · although, though, even though",
      "Although it was late, we finished."
    ],
    [
      "contrast, in a new sentence",
      "However, · On the other hand,",
      "The fix works. However, it is slow."
    ],
    [
      "two sides compared",
      "while, whereas",
      "The API is fast, whereas the app is slow."
    ],
    [
      "contrast + a noun or -ing",
      "despite, in spite of",
      "Despite the delay, we released on Friday."
    ],
    [
      "reason + a full sentence",
      "because, as, since",
      "We are late because the build failed."
    ],
    [
      "reason + a noun",
      "because of, due to",
      "We are late because of the outage."
    ],
    [
      "result, inside one sentence",
      "so",
      "The server was down, so we waited."
    ],
    [
      "result, in a new sentence",
      "Therefore, · As a result, · That is why",
      "Two tests failed. As a result, we stopped the release."
    ],
    [
      "a choice, and pairs",
      "or · either ... or · both ... and · neither ... nor",
      "We can either wait or roll back."
    ],
    [
      "purpose (the Purpose topic)",
      "to + plain verb · so that + full sentence",
      "I called to ask about the invoice."
    ]
  ],
  rules: [
    {
      r: "\"Even though\" is for a fact. \"Even if\" is for something that may or may not happen.",
      ex: [
        "Even though it is raining, we are going out. (it is raining)",
        "Even if it rains, we will go out. (maybe it will rain)"
      ],
      more: true
    },
    {
      r: "For a strong result, say \"so\" + a describing word + \"that\", or \"such\" + a noun + \"that\". Before one thing you can count, \"such\" needs \"a\" or \"an\".",
      ex: [
        "The tea was so hot that I could not drink it.",
        "It was such a hot day that we stayed inside.",
        "They are such kind people."
      ],
      not: "It was so hot day that we stayed inside.",
      more: true
    },
    {
      r: "After \"despite\" you can use a full sentence only if you add \"the fact that\". \"Even though\" is shorter and better.",
      ex: [
        "Despite the fact that he apologised, she is still angry.",
        "Even though he apologised, she is still angry."
      ],
      more: true
    },
    {
      r: "\"Not only ... but also\" makes the second point stronger. If \"not only\" opens the sentence, the helper verb comes before the person.",
      ex: [
        "She not only sings but also writes songs.",
        "Not only does she sing, but she also writes songs."
      ],
      more: true
    },
    {
      r: "Careful writers keep \"due to\" after \"be\" and use \"because of\" with other verbs. Today both are common after any verb. \"due to the fact that\" is heavy: \"because\" says it in one word.",
      ex: [
        "The delay was due to a network issue.",
        "We were delayed because of a network issue.",
        "Because the vendor was late, we moved the date."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "even though, or even if?",
      cols: [
        "even though: it is a fact",
        "even if: it may or may not happen"
      ],
      rows: [
        [
          "Even though the deadline is tight, we will deliver.",
          "Even if the deadline moves, we will deliver.",
          "The deadline is tight today. Nobody knows whether it will move."
        ],
        [
          "Even though QA found two bugs, we went live.",
          "Even if QA finds a bug, we will go live.",
          "QA found them: past and real. The second is only a possible case."
        ]
      ],
      tip: "The test: can you add \"and that is true\"? Then say \"even though\"."
    }
  ],
  say: [
    {
      r: "In connected speech \"and\" is weak, \"uhn\" or only \"n\", and \"but\" is \"buht\". \"because\" is \"bi-KOZ\", and often \"bi-kuhz\". Giving these small words full weight sounds like reading aloud.",
      ex: [
        "I fixed it and tested it.",
        "It is slow but stable.",
        "We waited because the server was down."
      ]
    },
    {
      r: "The strong part comes second in \"although\" (awl-DHOH), \"despite\" (di-SPYT), \"whereas\" (wair-AZ) and \"however\" (how-EV-uh). \"therefore\" is the odd one: DHAIR-faw, strong at the front.",
      ex: [
        "Although it was late, we finished.",
        "Two tests failed. Therefore, we stopped."
      ]
    },
    {
      r: "A comma is a short pause. Pause after an opening half, and after \"However\" or \"As a result\". Do not pause after \"but\" or \"so\": the pause comes before them.",
      ex: [
        "Although it was late, we finished.",
        "The fix works. However, it is slow.",
        "The fix works, but it is slow."
      ]
    },
    {
      r: "With \"whereas\", \"while\" and \"but\", stress the two things you compare, not the linking word.",
      ex: [
        "The OLD service is in Java, whereas the NEW one is in Go."
      ]
    },
    {
      r: "A final \"though\" is light and low. The voice falls on the word before it.",
      ex: [
        "It is heavy, though.",
        "Nice demo. A bit long, though."
      ]
    }
  ],
  traps: [
    {
      wrong: "Although it was raining, but we went out.",
      right: "Although it was raining, we went out.",
      note: "\"Although\" and \"but\" do the same job. Keep one of them. (Step 2)",
      habit: true
    },
    {
      wrong: "Because I was sick, so I did not come.",
      right: "I was sick, so I did not come.",
      note: "\"Because\" and \"so\" mark the same link. Keep \"because\", or keep \"so\". (Step 2)",
      habit: true
    },
    {
      wrong: "The match was cancelled because of it rained.",
      right: "The match was cancelled because it rained.",
      note: "A full sentence takes \"because\". Only a noun takes \"because of\": because of the rain. (Step 3)"
    },
    {
      wrong: "Even he is my cousin, I hardly know him.",
      right: "Even though he is my cousin, I hardly know him.",
      note: "\"Even\" alone cannot join two sentences. Say \"even though\". (Step 4)",
      habit: true
    },
    {
      wrong: "Despite of his age, he runs every day.",
      right: "Despite his age, he runs every day.",
      note: "\"Despite\" has no \"of\". The form with \"of\" is \"in spite of\". (Step 5)",
      habit: true
    },
    {
      wrong: "I don't eat meat, and my wife doesn't also.",
      right: "I don't eat meat, and my wife doesn't either.",
      note: "With \"not\", the word at the end is \"either\". (Step 6)",
      habit: true
    },
    {
      wrong: "On other hand, the bus is slow.",
      right: "On the other hand, the bus is slow.",
      note: "The phrase always has \"the\". (Step 8)",
      habit: true
    },
    {
      wrong: "The hotel was full, we went to another one.",
      right: "The hotel was full, so we went to another one.",
      note: "A comma cannot join two full sentences. Add \"so\", or use a full stop. (Step 9)"
    },
    {
      wrong: "\"Where do you live?\" \"Actually, I live in Pune.\"",
      right: "\"Where do you live?\" \"I live in Pune.\"",
      note: "\"Actually\" tells people that a correction or a surprise is coming. For a plain answer, leave it out.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "The shop is tiny, ___ it has everything.",
      options: [
        "but",
        "so",
        "because"
      ],
      answer: 0,
      why: "A tiny shop with everything in it is a surprise, so: but."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "We missed the start of the film ___ the traffic.",
      options: [
        "so",
        "because",
        "because of"
      ],
      answer: 2,
      why: "\"The traffic\" is a noun, not a full sentence, so: because of."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Although the exam was hard, but Anita passed it.",
      answers: [
        "Although the exam was hard, Anita passed it.",
        "The exam was hard, but Anita passed it.",
        "Though the exam was hard, Anita passed it.",
        "Even though the exam was hard, Anita passed it.",
        "Anita passed it although the exam was hard.",
        "Anita passed it even though the exam was hard.",
        "Anita passed it though the exam was hard.",
        "Anita passed the exam although it was hard.",
        "Anita passed the exam even though it was hard.",
        "Although the exam was hard, Anita still passed it.",
        "Although it was hard, Anita passed the exam.",
        "Even though it was hard, Anita passed the exam.",
        "The exam was hard, yet Anita passed it.",
        "The exam was hard, but Anita still passed it.",
        "The exam was hard. However, Anita passed it."
      ],
      why: "\"Although\" and \"but\" do the same job. Keep only one."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "I went to the market ___ buy vegetables.",
      answers: [
        "to",
        "in order to",
        "so as to"
      ],
      why: "What you want to do takes \"to\" + the plain verb."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "she",
        "speaks",
        "Tamil",
        "as well"
      ],
      answers: [
        "She speaks Tamil as well."
      ],
      why: "\"As well\" adds a point and goes at the end, like \"too\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "We stayed at home because of it was raining.",
      answers: [
        "We stayed at home because it was raining.",
        "We stayed at home because of the rain.",
        "We stayed at home as it was raining.",
        "We stayed at home since it was raining.",
        "Because it was raining, we stayed at home.",
        "As it was raining, we stayed at home.",
        "Since it was raining, we stayed at home.",
        "Because of the rain, we stayed at home.",
        "It was raining, so we stayed at home.",
        "We stayed at home due to the rain."
      ],
      why: "\"It was raining\" is a full sentence, so it takes \"because\", not \"because of\"."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "It",
        "was",
        "a",
        "lovely",
        "evening."
      ],
      gap: 2,
      word: "such",
      options: [
        "so",
        "such"
      ],
      why: "Before a noun (\"a lovely evening\") the word is \"such\". \"So\" goes before the describing word alone: the evening was so lovely."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "Which one is right?",
      options: [
        "I also called her brother.",
        "I called also her brother.",
        "I have called also her brother."
      ],
      answer: 0,
      why: "\"Also\" goes before the main verb (also called), or after a helper verb (have also called)."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "Which one is right in an email to a landlord?",
      options: [
        "The flat is nice, however the rent is too high.",
        "The flat is nice however, the rent is too high.",
        "The flat is nice. However, the rent is too high."
      ],
      answer: 2,
      why: "\"However\" starts a new sentence and takes a comma after it."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Because the bus was late, so I took a cab.",
      answers: [
        "The bus was late, so I took a cab.",
        "Because the bus was late, I took a cab.",
        "I took a cab because the bus was late.",
        "As the bus was late, I took a cab.",
        "Since the bus was late, I took a cab.",
        "I took a cab as the bus was late.",
        "I took a cab since the bus was late.",
        "The bus was late. That's why I took a cab.",
        "The bus was late. Therefore, I took a cab."
      ],
      why: "One link, one joining word. Keep \"because\" or keep \"so\", not both."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "neither",
        "my",
        "brother",
        "nor",
        "my",
        "sister",
        "eats",
        "meat"
      ],
      answers: [
        "Neither my brother nor my sister eats meat.",
        "Neither my sister nor my brother eats meat."
      ],
      why: "\"Neither\" comes before one and \"nor\" before the other. There is no \"not\"."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Even though it was so long journey, but nobody complained.",
      answers: [
        "Even though it was such a long journey, nobody complained.",
        "Even though the journey was so long, nobody complained.",
        "Even though it was so long a journey, nobody complained.",
        "Nobody complained even though it was such a long journey.",
        "Nobody complained even though the journey was so long.",
        "Although it was such a long journey, nobody complained.",
        "Although the journey was so long, nobody complained.",
        "Although it was so long a journey, nobody complained.",
        "Nobody complained although it was such a long journey.",
        "Nobody complained although the journey was so long.",
        "Though it was such a long journey, nobody complained.",
        "Though the journey was so long, nobody complained.",
        "Though it was so long a journey, nobody complained.",
        "Nobody complained though it was such a long journey.",
        "Nobody complained though the journey was so long.",
        "It was such a long journey, but nobody complained.",
        "The journey was so long, but nobody complained.",
        "Even though it was a long journey, nobody complained.",
        "Even though it was a very long journey, nobody complained."
      ],
      why: "Before a noun say \"such a long journey\". After \"even though\" there is no \"but\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"Even though it was raining, Farhan went for a run.\" Was it raining?",
      options: [
        "Yes, it was",
        "No, it was not",
        "We cannot tell"
      ],
      answer: 0,
      why: "\"Even though\" brings in a fact: it was raining. The surprise is that he still went."
    },
    {
      t: "choose",
      stage: 1,
      q: "\"Even if it rains, we will go to the beach.\" What do we know about the rain?",
      options: [
        "It is raining now",
        "It will not rain",
        "It may or may not rain"
      ],
      answer: 2,
      why: "\"Even if\" is about something that may or may not happen. For a fact, say \"even though\"."
    },
    {
      t: "match",
      stage: 1,
      step: 9,
      left: [
        "However,",
        "Therefore,",
        "whereas",
        "despite",
        "In addition,"
      ],
      right: [
        "a contrast, in a new sentence",
        "a result, in a new sentence",
        "two sides, inside one sentence",
        "a contrast, before a noun",
        "one more point"
      ],
      why: "Each word has one job and one place. Those with a capital and a comma start a new sentence."
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "In which one are two full sentences joined only by a comma?",
      options: [
        "The lift broke, so we used the stairs.",
        "The lift broke, we used the stairs.",
        "When the lift broke, we used the stairs."
      ],
      answer: 1,
      why: "\"The lift broke, we used the stairs\" has no joining word. Add \"so\", or use a full stop."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "___ the heavy rain, nobody left the match. (a contrast)",
      answers: [
        "Despite",
        "In spite of",
        "Even with",
        "Even in",
        "Notwithstanding"
      ],
      why: "Only a noun follows (\"the heavy rain\"), so \"despite\" or \"in spite of\". \"Although\" would need a full sentence."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Despite of the heavy traffic, we caught the train.",
      answers: [
        "Despite the heavy traffic, we caught the train.",
        "In spite of the heavy traffic, we caught the train.",
        "We caught the train despite the heavy traffic.",
        "We caught the train in spite of the heavy traffic.",
        "Although the traffic was heavy, we caught the train.",
        "Even though the traffic was heavy, we caught the train.",
        "Though the traffic was heavy, we caught the train.",
        "The traffic was heavy, but we caught the train."
      ],
      why: "\"Despite\" takes no \"of\". The form with \"of\" is \"in spite of\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "My brother loves cricket, ___ my sister loves football.",
      options: [
        "however",
        "whereas",
        "despite"
      ],
      answer: 1,
      why: "\"Whereas\" sets two sides in one sentence. \"However\" cannot join after a comma, and \"despite\" needs a noun."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Our flight was delayed ___ fog.",
      answers: [
        "because of",
        "due to",
        "owing to",
        "on account of",
        "as a result of",
        "by"
      ],
      why: "Only a noun follows, so \"because of\" or \"due to\"."
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "The",
        "new",
        "flat",
        "is",
        "big.",
        "It",
        "is",
        "noisy,"
      ],
      gap: 8,
      word: "though",
      options: [
        "though",
        "although",
        "despite"
      ],
      why: "In speech, \"though\" can end a sentence, and then it means \"but\". \"Although\" and \"despite\" cannot stand at the end."
    },
    {
      t: "dictate",
      stage: 2,
      step: 4,
      say: "It's a bit expensive, though.",
      why: "The voice falls on \"expensive\", and the final \"though\" is light. It means: but it is a bit expensive."
    },
    {
      t: "dictate",
      stage: 2,
      step: 3,
      say: "I was late because of the rain.",
      why: "\"Because of\" is said as one quick group: bi-KOZ-uhv. Listen for the \"of\" before the noun."
    },
    {
      t: "say",
      stage: 2,
      step: 4,
      text: "Although it was late, the children weren't sleepy."
    },
    {
      t: "say",
      stage: 2,
      step: 8,
      text: "My sister loves cooking, while I love eating."
    },
    {
      t: "build",
      stage: 3,
      step: 9,
      start: "We moved to a new flat.",
      steps: [
        {
          add: "because the rent was too high",
          answers: [
            "We moved to a new flat because the rent was too high.",
            "Because the rent was too high, we moved to a new flat."
          ],
          bad: [
            "We moved to a new flat because of the rent was too high.",
            "Because the rent was too high, so we moved to a new flat."
          ]
        },
        {
          add: "However, it is far from my office",
          answers: [
            "We moved to a new flat because the rent was too high. However, it is far from my office.",
            "Because the rent was too high, we moved to a new flat. However, it is far from my office."
          ],
          bad: [
            "We moved to a new flat because the rent was too high, but however it is far from my office.",
            "Although we moved to a new flat because the rent was too high, however it is far from my office."
          ]
        }
      ],
      why: "\"Because\" joins inside the sentence. \"However\" needs a sentence of its own."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Stand-up. Say this as one clear sentence, with one linking word.",
      plain: "Because the staging server was down so I could not test the fix.",
      answers: [
        "I could not test the fix because the staging server was down.",
        "The staging server was down, so I could not test the fix.",
        "Because the staging server was down, I could not test the fix."
      ],
      need: [
        {
          label: "Link the reason and the result",
          any: [
            "because",
            "so",
            "as",
            "since",
            "because of",
            "due to",
            "that is why",
            "which is why"
          ]
        },
        {
          label: "One linking word for one link: \"because\" or \"so\", not both",
          re: "^(?!.*\\b(because|as|since)\\b.*\\bso (i|we) (could not|was not|were not|did not|was unable|had to)\\b)"
        }
      ],
      avoid: [
        {
          label: "\"because of\" and \"due to\" take a noun, not a full sentence",
          any: [
            "because of the staging server was",
            "because of staging was",
            "due to the staging server was",
            "due to staging was",
            "because of the server was",
            "due to the server was"
          ]
        }
      ],
      bad: [
        "Because the staging server was down, so I could not test the fix.",
        "As the staging server was down so I could not test the fix.",
        "I could not test the fix because of the staging server was down."
      ],
      why: "The reason and the result need one link between them. In speech, the reason first and then \"so\" is the most common order.",
      step: 2
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An incident report for a client. Make it formal: two sentences, the second starting with a linker.",
      plain: "The disk got full so the nightly backup failed.",
      answers: [
        "The disk was full. As a result, the nightly backup failed.",
        "The disk became full. Therefore, the nightly backup failed.",
        "The disk filled up. Consequently, the nightly backup failed."
      ],
      need: [
        {
          label: "Start the second sentence with \"As a result,\" or \"Therefore,\"",
          begins: [
            "as a result",
            "therefore",
            "consequently",
            "as a consequence",
            "for this reason",
            "because of this",
            "hence",
            "thus"
          ]
        },
        {
          label: "Keep both facts: the disk and the backup",
          re: "\\bdisk\\b.*\\bbackup\\b"
        }
      ],
      avoid: [
        {
          label: "No \"so\" after the formal linker",
          any: [
            "as a result so",
            "therefore so",
            "consequently so",
            "hence so"
          ]
        }
      ],
      bad: [
        "The disk was full so nightly backup failed.",
        "The disk got full, as a result so the nightly backup failed.",
        "The disk was full, due to which the nightly backup failed."
      ],
      why: "In a report the result gets its own sentence: a full stop, the linker, a comma. No \"so\" follows it.",
      step: 9
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Even he was ill, he went to the wedding.",
      answers: [
        "Even though he was ill, he went to the wedding.",
        "Although he was ill, he went to the wedding.",
        "Though he was ill, he went to the wedding.",
        "He went to the wedding even though he was ill.",
        "He went to the wedding although he was ill.",
        "He went to the wedding though he was ill.",
        "He was ill, but he went to the wedding.",
        "He was ill, but he still went to the wedding.",
        "Even though he was ill, he still went to the wedding.",
        "Despite being ill, he went to the wedding.",
        "In spite of being ill, he went to the wedding."
      ],
      why: "\"Even\" alone cannot join two sentences. Say \"even though\" for a fact that makes the result a surprise."
    },
    {
      t: "choose",
      stage: 3,
      q: "Pick the best line for a status email.",
      options: [
        "The migration is done, however two reports fail because of the date format changed.",
        "The migration is done. However, two reports fail because the date format changed.",
        "The migration is done, but however two reports fail due to the date format changed."
      ],
      answer: 1,
      why: "A full stop before \"However\", and \"because\" before a full sentence. \"because of\" would need a noun: because of the new date format.",
      step: 9
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "I forgot my umbrella, ___ I got wet. (the result)",
      answers: [
        "so",
        "and so",
        "and"
      ],
      why: "Getting wet is the result: so."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "Hurry up, ___ we will miss the train.",
      options: [
        "so",
        "or",
        "but"
      ],
      answer: 1,
      why: "You have two choices: hurry, or miss the train."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "As I was tired, so I went to bed early.",
      answers: [
        "As I was tired, I went to bed early.",
        "I was tired, so I went to bed early.",
        "Because I was tired, I went to bed early.",
        "Since I was tired, I went to bed early.",
        "I went to bed early because I was tired.",
        "I went to bed early as I was tired.",
        "I went to bed early since I was tired."
      ],
      why: "\"As\" already gives the reason, so there is no \"so\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "Despite ___ late, she got a good seat.",
      options: [
        "she arrived",
        "arriving",
        "arrived"
      ],
      answer: 1,
      why: "After \"despite\" the verb takes -ing: arriving."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "we",
        "went",
        "out",
        "in",
        "spite",
        "of",
        "the",
        "cold"
      ],
      answers: [
        "We went out in spite of the cold."
      ],
      why: "Three words, always in this order: in spite of. Then the noun.",
      also: [
        "In spite of the cold we went out."
      ]
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "My mother likes this song, and I like it ___. (the same for me)",
      answers: [
        "too",
        "as well",
        "also"
      ],
      why: "To add yourself, put \"too\" or \"as well\" at the end."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I don't like coffee, and my wife doesn't like it also.",
      answers: [
        "I don't like coffee, and my wife doesn't like it either.",
        "I don't like coffee, and my wife doesn't either.",
        "I don't like coffee, and neither does my wife.",
        "I don't like coffee, nor does my wife.",
        "I don't like coffee, and nor does my wife.",
        "My wife and I don't like coffee.",
        "Neither my wife nor I like coffee.",
        "Neither I nor my wife likes coffee.",
        "Neither I nor my wife like coffee."
      ],
      why: "In a sentence with \"not\", the word at the end is \"either\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "We can ___ cook at home or order something.",
      answers: [
        "either"
      ],
      why: "\"Or\" gives a choice of two. Its partner is \"either\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Neither my phone nor my laptop is not working.",
      answers: [
        "Neither my phone nor my laptop is working.",
        "Neither my phone nor my laptop are working.",
        "Neither my laptop nor my phone is working.",
        "My phone and my laptop are not working.",
        "Both my phone and my laptop are not working."
      ],
      why: "\"Neither ... nor\" already means \"not\", so do not add another one."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "___ my uncle and my aunt are teachers.",
      options: [
        "Either",
        "Neither",
        "Both"
      ],
      answer: 2,
      why: "The word \"and\" joins the two, so its partner is \"both\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "The bus is cheap. On other hand, it is very slow.",
      answers: [
        "The bus is cheap. On the other hand, it is very slow.",
        "The bus is cheap, but it is very slow.",
        "The bus is cheap. However, it is very slow.",
        "Although the bus is cheap, it is very slow."
      ],
      why: "The phrase always has \"the\": on the other hand."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The new shop is cheap. On the other ___, it's far away.",
      answers: [
        "hand"
      ],
      why: "The full phrase is \"on the other hand\". It brings in the other side."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your last trip or your last weekend. Use one contrast, one reason and one result, each with its own joining word.",
      min: 5,
      checklist: [
        "One joining word for each link: no \"although ... but\", no \"because ... so\"",
        "\"Because\" before a full sentence, and \"because of\" before a noun",
        "No two full sentences joined only by a comma"
      ],
      model: "Last weekend we went to Lonavala because my cousins were visiting. It rained all day, but the children loved it. We wanted to see the fort, so we left early on Sunday. Even though the road was wet, the drive was easy. We came home late because of the traffic, and everyone slept in the car."
    },
    {
      kind: "speak",
      ask: "Compare two tools, libraries or approaches your team has discussed. Give one strong point of each, then say which you chose and why.",
      secs: 45,
      checklist: [
        "\"whereas\" or \"while\" to set the two sides inside one sentence",
        "\"On the other hand\" (with \"the\") or \"but\" for the second side",
        "One clear reason with \"because\", or one result with \"so\""
      ],
      model: "We compared two ways to send booking emails. A direct call is simple, whereas a queue needs one more service. On the other hand, the queue keeps the page fast even if the mail provider is slow. We chose the queue because users were tapping the button twice. It took a week longer, but the double bookings have stopped."
    }
  ],
  probe: [
    3,
    6,
    9
  ],
  see: [
    "t:purpose",
    "t:time-clauses",
    "t:if",
    "t:also-only",
    "t:writing",
    "l:linking-words",
    "u:wr-punctuation",
    "u:sp-opinion"
  ],
  advPractice: [
    7,
    12,
    14
  ]
};
