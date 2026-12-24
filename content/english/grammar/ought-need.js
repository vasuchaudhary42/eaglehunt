// Grammar topic "ought-need". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Home of: a sure guess about now (must be, can't be, might be; "mustn't be" is only noted), should and ought to for what you
// expect, ought to, needn't and don't need to, need + -ing. must have, can't have, needn't have: modal-have.js.
module.exports = {
  v: 2,
  id: "ought-need",
  name: "Modal verbs: ought to, needn't, must be, can't be",
  title: "must be, can't be, ought to, needn't, needs fixing",
  level: "next",
  needs: [
    "must"
  ],
  hook: "Sure from the signs: \"She must be at home.\" Sure it is not so: \"She can't be at home.\" Expected: \"should\". No need: \"needn't\". Work to do: \"needs cleaning\".",
  use: "To guess from what you see, to say what you expect, to say that there is no need, and to say what needs work.",
  glance: {
    cols: [
      "What you mean",
      "Say",
      "Example"
    ],
    rows: [
      [
        "I am sure, from the signs",
        "*must be*",
        "He *must be* tired."
      ],
      [
        "I am sure it is not so",
        "*can't be*",
        "That *can't be* true."
      ],
      [
        "Perhaps",
        "*might be*",
        "She *might be* asleep."
      ],
      [
        "I expect it",
        "*should*",
        "The bus *should* come soon."
      ],
      [
        "The right thing to do",
        "*ought to*, *should*",
        "You *ought to* tell her."
      ],
      [
        "No need",
        "*don't need to*, *needn't*",
        "You *needn't* wait."
      ],
      [
        "Work to do",
        "*needs* + -ing",
        "The car *needs washing*."
      ]
    ]
  },
  steps: [
    {
      name: "How do I say I'm sure? must be",
      say: [
        "You did not see it, but the signs tell you. Say *must be*. This \"must\" is not a rule. It means \"I am sure that it is so\". It is the same for every person."
      ],
      tables: [
        {
          cols: [
            "What you see",
            "What you say"
          ],
          rows: [
            [
              "The lights are on.",
              "They *must be* at home."
            ],
            [
              "You haven't eaten all day.",
              "You *must be* hungry."
            ],
            [
              "She is wearing a white coat.",
              "She *must be* a doctor."
            ],
            [
              "His phone is off.",
              "He *must be* on a plane."
            ]
          ]
        },
        {
          title: "The same word, two meanings",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "You *must be* here by nine.",
              "A rule"
            ],
            [
              "It's late. She *must be* in bed.",
              "A sure guess"
            ]
          ],
          note: "For a guess about the past, say \"must have\": \"He must have left.\""
        }
      ],
      not: {
        wrong: "He's yawning. He must tired.",
        right: "He's yawning. He must be tired."
      },
      to: [
        "modal-have"
      ],
      try: [
        {
          q: "\"It must be the wind.\" Did the speaker see what made the noise?",
          options: [
            "Yes",
            "No, but the speaker is sure"
          ],
          answer: 1,
          why: "\"Must be\" is a guess from signs. If you saw it, say \"It is the wind\"."
        },
        {
          q: "You have worked for twelve hours. You ___ tired.",
          options: [
            "must be",
            "must",
            "must to be"
          ],
          answer: 0,
          why: "\"Tired\" needs the verb \"be\", and after \"must\" there is no \"to\"."
        },
        {
          q: "Which one is a guess?",
          options: [
            "You must be quiet in the library.",
            "There is a queue outside. The food must be good."
          ],
          answer: 1,
          why: "The queue is the sign, and the good food is the guess. The other one is a rule."
        }
      ]
    },
    {
      name: "How do I say I'm sure it is not? can't be",
      say: [
        "Say *can't be*. It means: I know the facts, and this is impossible. *Mustn't be* is mostly a rule: it is forbidden. Some native speakers also use it for a guess, but *can't be* is clear everywhere."
      ],
      tables: [
        {
          cols: [
            "What you know",
            "What you say"
          ],
          rows: [
            [
              "He went to bed at four this morning.",
              "He *can't be* awake yet."
            ],
            [
              "We bought milk this morning.",
              "The milk *can't be* finished."
            ],
            [
              "He is only twelve.",
              "He *can't be* the driver."
            ]
          ]
        },
        {
          title: "Two different words for no",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "You *mustn't be* late.",
              "A rule: do not be late."
            ],
            [
              "He *can't be* late. His bag is here.",
              "A sure guess: he is not late."
            ]
          ]
        }
      ],
      not: {
        wrong: "This can't her house. Hers is blue.",
        right: "This can't be her house. Hers is blue."
      },
      try: [
        {
          q: "The bill says 9,000 rupees for two teas. That ___ right!",
          options: [
            "must be",
            "can't be"
          ],
          answer: 1,
          why: "You are sure that it is wrong: can't be."
        },
        {
          q: "\"That can't be Kabir.\" What does the speaker think?",
          options: [
            "It is not Kabir.",
            "Kabir is not allowed to be there.",
            "Perhaps it is Kabir."
          ],
          answer: 0,
          why: "\"Can't be\" is a sure no about who it is."
        },
        {
          q: "\"You mustn't be late for the exam.\" What is this?",
          options: [
            "A guess",
            "A rule"
          ],
          answer: 1,
          why: "It tells you what to do: do not be late. A sure guess would be \"You can't be late\"."
        }
      ]
    },
    {
      name: "What if I'm not sure? might be",
      say: [
        "Say *might be*, *may be* or *could be*. All three mean perhaps. Do not say \"can be\" about one case. To ask, say *Do you think* or *Could it be*."
      ],
      tables: [
        {
          title: "How sure are you?",
          cols: [
            "How sure",
            "Say"
          ],
          rows: [
            [
              "I know: I checked",
              "It *is* the battery."
            ],
            [
              "Sure, from the signs",
              "It *must be* the battery."
            ],
            [
              "Perhaps",
              "It *might be* the battery."
            ],
            [
              "Perhaps not",
              "It *might not be* the battery."
            ],
            [
              "Sure: no",
              "It *can't be* the battery."
            ]
          ],
          note: "Asking: \"Do you think it's the battery?\" \"Could it be the battery?\""
        }
      ],
      not: {
        wrong: "I don't know where he is. He can be upstairs.",
        right: "I don't know where he is. He might be upstairs."
      },
      to: [
        "can"
      ],
      try: [
        {
          q: "Whose bag is this? I'm not sure. It ___ Neha's.",
          options: [
            "must be",
            "might be",
            "can't be"
          ],
          answer: 1,
          why: "You are not sure, so perhaps: might be."
        },
        {
          q: "Which one is the strongest?",
          options: [
            "She may be ill.",
            "She must be ill.",
            "She could be ill."
          ],
          answer: 1,
          why: "\"May\" and \"could\" mean perhaps. \"Must\" means that you are sure."
        },
        {
          q: "You looked, and you saw the hole. What do you say?",
          options: [
            "It is the tyre.",
            "It might be the tyre."
          ],
          answer: 0,
          why: "You checked it, so it is a fact now. No guess is needed."
        }
      ]
    },
    {
      name: "must be sleeping, or must sleep?",
      say: [
        "For something happening now, say *must be* + *-ing*. With know, like, want, need and have (own), there is no -ing: *must know*. \"He must sleep\" is not a guess. It means that he needs to sleep."
      ],
      tables: [
        {
          cols: [
            "An action now: be + -ing",
            "know, like, want, have (= own): no -ing"
          ],
          rows: [
            [
              "The baby is quiet. She *must be sleeping*.",
              "You *must know* my brother."
            ],
            [
              "I hear water. He *must be having* a bath.",
              "They *must have* a lot of money."
            ],
            [
              "He *might be driving*.",
              "She *might want* some help."
            ],
            [
              "They *can't be working*. It's Sunday.",
              "He *can't need* two cars."
            ]
          ]
        }
      ],
      not: {
        wrong: "You must be knowing this song.",
        right: "You must know this song."
      },
      try: [
        {
          q: "I can smell onions. Someone must ___.",
          options: [
            "cooking",
            "be cooking",
            "cook"
          ],
          answer: 1,
          why: "It is happening now: must be + -ing. \"Someone must cook\" would be a duty."
        },
        {
          q: "He always orders fish. He must ___ it.",
          options: [
            "like",
            "be liking"
          ],
          answer: 0,
          why: "\"Like\" is a feeling, not an action, so no -ing."
        },
        {
          q: "She isn't answering. She might be ___.",
          options: [
            "drive",
            "drives",
            "driving"
          ],
          answer: 2,
          why: "After \"might be\", the action takes -ing."
        }
      ]
    },
    {
      name: "How do I say what I expect? should",
      say: [
        "Say *should* when something is normal or planned, so you expect it. It is not a promise. *Ought to* means the same. *Should be here by now* means that it is a little late."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "I expect it soon",
              "The food *should* be here in ten minutes."
            ],
            [
              "I expect a no",
              "It *shouldn't* hurt."
            ],
            [
              "It is a little late",
              "They *should* be home by now."
            ],
            [
              "A promise",
              "I'*ll* be there at six."
            ]
          ],
          note: "\"The food will be here in ten minutes\" sounds like a promise."
        }
      ],
      tip: "If somebody asks \"When?\", \"It should be ready by six\" is honest. It leaves room for a delay.",
      try: [
        {
          q: "\"The train should arrive at ten.\" Is it certain?",
          options: [
            "Yes, it is a promise.",
            "No, but the speaker expects it."
          ],
          answer: 1,
          why: "\"Should\" is what you expect if nothing goes wrong."
        },
        {
          q: "Take this tablet. You ___ feel better by evening.",
          options: [
            "ought",
            "should",
            "need"
          ],
          answer: 1,
          why: "The doctor expects it: should. \"Ought\" and \"need\" both want a \"to\"."
        },
        {
          q: "Don't worry. The test ___ be difficult.",
          options: [
            "shouldn't",
            "must"
          ],
          answer: 0,
          why: "You expect that it is not difficult: shouldn't."
        }
      ]
    },
    {
      name: "What is ought to?",
      say: [
        "*Ought to* means *should*: it is the right thing to do. It always keeps its *to*, and it never takes -s. *Should* is far more common, so use \"should\" when you speak, above all for no and for questions."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "should",
            "ought to"
          ],
          rows: [
            [
              "Say it",
              "You *should* call her.",
              "You *ought to* call her."
            ],
            [
              "he, she",
              "He *should* rest.",
              "He *ought to* rest."
            ],
            [
              "Say no",
              "You *shouldn't* shout.",
              "(rare: say shouldn't)"
            ],
            [
              "Ask",
              "*Should* we go?",
              "(rare: say should)"
            ]
          ]
        }
      ],
      not: {
        wrong: "We ought visit your uncle.",
        right: "We ought to visit your uncle."
      },
      to: [
        "must"
      ],
      try: [
        {
          q: "You ought ___ your grandmother.",
          options: [
            "thank",
            "to thank"
          ],
          answer: 1,
          why: "\"Ought\" always has \"to\" after it."
        },
        {
          q: "She ___ go to bed late.",
          options: [
            "shouldn't",
            "doesn't ought to"
          ],
          answer: 0,
          why: "For no, say \"shouldn't\"."
        },
        {
          q: "Which word can take the place of \"ought to\"?",
          options: [
            "can",
            "should",
            "might"
          ],
          answer: 1,
          why: "\"Ought to\" and \"should\" have the same meaning."
        }
      ]
    },
    {
      name: "How do I say there is no need? needn't",
      say: [
        "*Don't need to* and *don't have to* are right everywhere. *Needn't* means the same, and it is mostly British. After *needn't* there is no *to*. Do not mix the two forms."
      ],
      tables: [
        {
          cols: [
            "Who",
            "don't need to",
            "needn't"
          ],
          rows: [
            [
              "I, you, we, they",
              "You *don't need to* pay.",
              "You *needn't* pay."
            ],
            [
              "he, she, it",
              "She *doesn't need to* come.",
              "She *needn't* come."
            ],
            [
              "Question",
              "*Do* I *need to* sign?",
              "(rare)"
            ]
          ]
        },
        {
          title: "A kind way to say it",
          cols: [
            "Say",
            "When"
          ],
          rows: [
            [
              "*There's no need to* say sorry.",
              "Someone feels bad."
            ],
            [
              "*No need.* I'll do it.",
              "Quick and friendly"
            ]
          ]
        }
      ],
      not: {
        wrong: "You needn't to bring anything.",
        right: "You needn't bring anything."
      },
      try: [
        {
          q: "He ___ worry about the money.",
          options: [
            "doesn't need",
            "needn't to",
            "needn't"
          ],
          answer: 2,
          why: "\"Needn't\" has no \"to\". The other way is \"doesn't need to\"."
        },
        {
          q: "She doesn't ___ to stay.",
          options: [
            "need",
            "needs"
          ],
          answer: 0,
          why: "\"Doesn't\" already has the -s."
        },
        {
          q: "\"You needn't wash the cups.\" What does it mean?",
          options: [
            "Do not touch the cups.",
            "It is not necessary."
          ],
          answer: 1,
          why: "\"Needn't\" means no need. It does not forbid."
        }
      ]
    },
    {
      name: "The car needs washing: what is this?",
      say: [
        "When a thing needs work, say *needs* + *-ing*, or *needs to be* + *washed, cut, repaired*. The thing cannot do the work itself. When a person does the work, say *need to* + verb."
      ],
      tables: [
        {
          cols: [
            "The thing: needs + -ing",
            "The same: needs to be",
            "The person: need to"
          ],
          rows: [
            [
              "The car needs *washing*.",
              "The car needs *to be washed*.",
              "I need *to wash* the car."
            ],
            [
              "My hair needs *cutting*.",
              "My hair needs *to be cut*.",
              "I need *to cut* my hair."
            ],
            [
              "The taps need *repairing*.",
              "The taps need *to be repaired*.",
              "He needs *to repair* the taps."
            ]
          ]
        }
      ],
      not: {
        wrong: "The fan needs to clean.",
        right: "The fan needs cleaning."
      },
      to: [
        "passive"
      ],
      try: [
        {
          q: "This shirt needs ___.",
          options: [
            "to iron",
            "ironing"
          ],
          answer: 1,
          why: "A shirt cannot iron anything. It needs ironing."
        },
        {
          q: "The walls need to be ___.",
          options: [
            "painted",
            "painting",
            "paint"
          ],
          answer: 0,
          why: "After \"need to be\": painted. After \"need\" alone: painting."
        },
        {
          q: "I ___ the grass this weekend.",
          options: [
            "need cutting",
            "need to cut"
          ],
          answer: 1,
          why: "You do the work, so \"need to\" + the verb."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Guessing",
      ex: [
        "You must be Ravi's sister.",
        "That can't be the right bus.",
        "It might be locked.",
        "They must be waiting for us."
      ]
    },
    {
      name: "At home",
      ex: [
        "The milk should be fine.",
        "This room needs painting.",
        "You needn't lock the door.",
        "The kids ought to be in bed."
      ]
    },
    {
      name: "Travel and health",
      ex: [
        "We should be there by eight.",
        "This can't be our stop.",
        "You don't need to book.",
        "The cut needs cleaning."
      ]
    },
    {
      name: "At work",
      ex: [
        "It must be a public holiday there.",
        "It should be ready by Thursday.",
        "You don't need to reply tonight.",
        "The report needs checking."
      ]
    }
  ],
  talk: {
    title: "A short talk: who is at the door?",
    lines: [
      [
        "Leela",
        "There's someone at the door. It *must be* the plumber."
      ],
      [
        "Imran",
        "It *can't be* him. He comes at five."
      ],
      [
        "Leela",
        "Then it *might be* your sister. She *should be* here by now."
      ],
      [
        "Imran",
        "No, she *must* still *be driving*. She just sent me a message."
      ],
      [
        "Leela",
        "Well, open it! And that bell *needs fixing*."
      ],
      [
        "Imran",
        "It's Mr Rao. He has brought us mangoes!"
      ],
      [
        "Leela",
        "Mr Rao, you *needn't* stand outside. Come in!"
      ],
      [
        "Imran",
        "We really *ought to* visit him more often."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Sure of the cause, from the signs",
        r: "Say \"must be\". Here \"must\" is a guess from evidence, not a rule: the word for reasoning aloud about a bug.",
        ex: [
          "The old price shows only after a deploy. It must be the cache.",
          "You have been on calls all day. You must be tired.",
          "Her status is red. She must be presenting."
        ]
      },
      {
        name: "Sure it is not that",
        r: "Say \"can't be\". \"Mustn't be\" is mostly a rule, so \"can't be\" is clearer for a guess.",
        ex: [
          "We fixed that an hour ago. It can't be the same bug.",
          "That can't be right: the total is negative."
        ]
      },
      {
        name: "Not sure: perhaps",
        r: "Say \"might be\", \"may be\" or \"could be\". Not \"can be\", which is for what happens in general.",
        ex: [
          "It might be a DNS problem.",
          "It could be the load balancer.",
          "She isn't answering. She may be on a call."
        ]
      },
      {
        name: "What you expect to happen",
        r: "\"should\" and \"ought to\" say what you expect, because it is normal or planned. It is an honest estimate, not a promise.",
        ex: [
          "The build should finish in ten minutes.",
          "It should be done by Thursday.",
          "The parcel ought to arrive on Monday.",
          "It shouldn't take long."
        ]
      },
      {
        name: "Advice, or the right thing to do",
        r: "Say \"should\", or \"ought to\" with the same meaning. In speech \"should\" is far more common.",
        ex: [
          "You ought to tell your manager.",
          "We ought to tell the client about the delay.",
          "You should take a backup first."
        ]
      },
      {
        name: "Telling someone they can skip something",
        r: "Say \"don't need to\" or \"don't have to\", or \"needn't\" in British English. \"There is no need to\" is a kind way to say it.",
        ex: [
          "You don't need to reply tonight.",
          "You needn't wait for me.",
          "There is no need to apologise.",
          "There's no need to reply to this email."
        ]
      },
      {
        name: "Saying what needs work",
        r: "Say \"needs\" + -ing, or \"needs to be\" + the third form.",
        ex: [
          "This function needs refactoring.",
          "The tests need updating.",
          "The certificate needs to be renewed."
        ]
      }
    ],
    no: [
      {
        name: "A rule or a duty",
        ex: "You must be at your desk by ten.",
        t: "must"
      },
      {
        name: "A guess about the past",
        ex: "He is not answering. He must have left.",
        t: "modal-have"
      },
      {
        name: "It happens sometimes, in general",
        ex: "The VPN can be slow in the evening.",
        t: "can"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "what",
      small: "how sure",
      neg: "not",
      verb: "is or be",
      what: "the cause"
    },
    frames: [
      {
        tab: "Checked",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "the cache"
          ]
        ],
        end: ".",
        say: "It is the cache.",
        note: "A fact: you have checked. Until you have, a careful engineer uses one of the next four."
      },
      {
        tab: "Sure",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "small",
            "must"
          ],
          [
            "verb",
            "be"
          ],
          [
            "what",
            "the cache"
          ]
        ],
        end: ".",
        say: "It must be the cache.",
        note: "A sure guess from the signs: the old price shows only after a deploy. It is not a rule here."
      },
      {
        tab: "Perhaps",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "small",
            "might"
          ],
          [
            "verb",
            "be"
          ],
          [
            "what",
            "the cache"
          ]
        ],
        end: ".",
        say: "It might be the cache.",
        note: "Possible, not sure. \"may be\" and \"could be\" fit too. Not \"can be\"."
      },
      {
        tab: "Perhaps not",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "small",
            "might"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "be"
          ],
          [
            "what",
            "the cache"
          ]
        ],
        end: ".",
        say: "It might not be the cache.",
        note: "Possibly not. You keep the door open to another cause."
      },
      {
        tab: "Sure: no",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "small",
            "can't"
          ],
          [
            "verb",
            "be"
          ],
          [
            "what",
            "the cache"
          ]
        ],
        end: ".",
        say: "It can't be the cache.",
        note: "A sure \"no\": we cleared it an hour ago. Say \"can't be\", which is clearer than \"mustn't be\"."
      }
    ]
  },
  form: [
    [
      "a sure guess",
      "must be",
      "She must be in a meeting."
    ],
    [
      "sure it is not so",
      "can't be",
      "It can't be the same bug."
    ],
    [
      "perhaps",
      "may be / might be / could be",
      "It might be a DNS problem."
    ],
    [
      "what you expect",
      "should / ought to + plain verb",
      "The build should finish by five."
    ],
    [
      "advice, the right thing",
      "ought to + plain verb",
      "You ought to tell your manager."
    ],
    [
      "advice: not, and questions",
      "shouldn't, Should ...?",
      "You shouldn't ignore the warning."
    ],
    [
      "no need",
      "needn't + plain verb",
      "You needn't reply tonight."
    ],
    [
      "no need, everywhere",
      "don't need to / don't have to",
      "You don't need to reply tonight."
    ],
    [
      "he, she, it",
      "needn't, or doesn't need to",
      "Rohan needn't come. He doesn't need to come."
    ],
    [
      "a thing wants work",
      "needs + -ing / needs to be + third form",
      "The script needs fixing."
    ],
    [
      "no need, in a kind voice",
      "There is no need to + plain verb",
      "There is no need to apologise."
    ]
  ],
  rules: [
    {
      r: "For \"not\" and for questions, say \"should\". \"ought not to\" and \"Ought we to ...?\" are correct, but rare and formal.",
      ex: [
        "You shouldn't deploy without a review.",
        "Should we tell the client?"
      ],
      not: "You don't ought to deploy without a review.",
      more: true
    },
    {
      r: "For a sure no, some speakers, mostly in Britain and Ireland, also say \"mustn't be\". Americans often say \"must not be\", in two words. \"Can't be\" is clear everywhere.",
      ex: [
        "He can't be at home. (everywhere)",
        "He must not be at home. (American)",
        "He mustn't be at home. (some speakers)"
      ],
      more: true
    },
    {
      r: "A sure guess with \"must\" is mostly about now. When you are sure about the future, say \"will\" or \"is bound to\".",
      ex: [
        "It's bound to rain on Saturday.",
        "He'll love this present."
      ],
      more: true
    },
    {
      r: "In everyday speech, \"has to be\" and \"'s got to be\" also give a sure guess. They are a little stronger than \"must be\".",
      ex: [
        "This has to be the best mango in Pune.",
        "It's got to be a mistake."
      ],
      more: true
    },
    {
      r: "\"Need I\" is correct in British English, but old and formal. \"Do I need to\" is the normal question.",
      ex: [
        "Do I need to bring a photo?",
        "Need I say more?"
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In a sure guess, \"must\" and \"can't\" carry the stress. In a rule, \"must\" is often weak.",
      ex: [
        "It MUST be the cache.",
        "It CAN'T be the code.",
        "You must LOCK your screen. (a rule)"
      ]
    },
    {
      r: "\"must be\" runs together, and the t goes quiet: MUS-bee. \"might be\" is MYT-bee.",
      ex: [
        "She must be in a meeting.",
        "It might be the network."
      ]
    },
    {
      r: "\"ought to\" is said AW-tuh: the gh is silent, there is one t, and the \"to\" is weak.",
      ex: [
        "You ought to tell her. (AW-tuh)",
        "It ought to work."
      ]
    },
    {
      r: "\"needn't\" has two beats: NEED-uhnt. In \"needs fixing\" both words are strong.",
      ex: [
        "You needn't wait.",
        "The script NEEDS FIXING."
      ]
    }
  ],
  traps: [
    {
      wrong: "That may not be my bag: mine is here in my hand.",
      right: "That can't be my bag: mine is here in my hand.",
      note: "\"May not be\" means perhaps not. When you know that it is impossible, say \"can't be\". (Step 2)"
    },
    {
      wrong: "You must be knowing my cousin Tara.",
      right: "You must know my cousin Tara.",
      note: "\"Know\" takes no -ing, even after \"must\". (Step 4)",
      habit: true
    },
    {
      wrong: "The tap needs to fix.",
      right: "The tap needs fixing.",
      note: "A tap cannot fix anything. Say \"needs fixing\" or \"needs to be fixed\". (Step 8)"
    },
    {
      wrong: "You needn't to come to the airport.",
      right: "You needn't come to the airport.",
      note: "After \"needn't\" there is no \"to\". With \"to\", say \"don't need to come\". (Step 7)",
      habit: true
    },
    {
      wrong: "She doesn't needs to know.",
      right: "She doesn't need to know.",
      note: "\"Doesn't\" already has the -s. (Step 7)"
    },
    {
      wrong: "You ought say sorry to him.",
      right: "You ought to say sorry to him.",
      note: "\"Ought\" always keeps its \"to\". \"You should say sorry\" is the more common way. (Step 6)"
    },
    {
      wrong: "She didn't eat all day. She must hungry.",
      right: "She didn't eat all day. She must be hungry.",
      note: "\"Hungry\" is not a verb, so you need \"be\" after \"must\". (Step 1)"
    },
    {
      wrong: "He must be at the party last night.",
      right: "He must have been at the party last night.",
      note: "A sure guess about the past needs \"must have\". See the topic Past modals."
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "You ___ to tell your parents. It is the right thing to do.",
      options: [
        "ought",
        "should",
        "must"
      ],
      answer: 0,
      why: "Only \"ought\" has \"to\" after it. After \"should\" and \"must\" the verb comes at once."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "You needn't to cook tonight.",
      answers: [
        "You needn't cook tonight.",
        "You don't need to cook tonight.",
        "You don't have to cook tonight."
      ],
      why: "After \"needn't\" there is no \"to\". \"Don't need to\" keeps its \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "The gate is locked, and the car is gone. They ___ be out. (must / can't)",
      answers: [
        "must"
      ],
      why: "The signs make you sure, so: must be."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "She left ten minutes ago, and the trip takes an hour. She ___ be home yet.",
      options: [
        "can't",
        "must",
        "needn't"
      ],
      answer: 0,
      why: "You are sure that it is not so: can't be. \"Must\" would be a sure yes, and \"needn't\" is about need."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "you",
        "needn't",
        "wash",
        "the",
        "plates",
        "tonight"
      ],
      answers: [
        "You needn't wash the plates tonight."
      ],
      also: [
        "Tonight you needn't wash the plates."
      ],
      why: "No need: \"needn't\", then the verb with no \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "His tea is still hot. He ___ be far away. (must / can't)",
      answers: [
        "can't",
        "cannot"
      ],
      why: "The hot tea shows that he left just now. So you are sure that he is not far: can't be."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "My",
        "daughter",
        "need",
        "to",
        "study",
        "today:",
        "the",
        "exams",
        "are",
        "over."
      ],
      gap: 2,
      word: "doesn't",
      options: [
        "doesn't",
        "needn't",
        "mustn't"
      ],
      why: "Before \"need to\", use \"doesn't\". \"Needn't\" takes the place of the whole \"doesn't need to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "It can't Rohan at the door: he is in Dubai.",
      answers: [
        "It can't be Rohan at the door: he is in Dubai.",
        "It couldn't be Rohan at the door: he is in Dubai.",
        "It isn't Rohan at the door: he is in Dubai."
      ],
      why: "A sure no is \"can't be\". The \"be\" must stay, because \"Rohan\" is not a verb."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "There is enough milk in the fridge. He ___ buy more.",
      options: [
        "needn't",
        "needn't to",
        "doesn't need"
      ],
      answer: 0,
      why: "Say \"needn't buy\" or \"doesn't need to buy\". Never half of each."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "You ought take a warm jacket.",
      answers: [
        "You ought to take a warm jacket.",
        "You should take a warm jacket."
      ],
      why: "\"Ought\" always keeps its \"to\". \"Should take\" says the same."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "the",
        "rain",
        "should",
        "stop",
        "in",
        "an",
        "hour"
      ],
      answers: [
        "The rain should stop in an hour.",
        "In an hour the rain should stop."
      ],
      why: "Here \"should\" says what you expect. The verb after it has nothing added."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "She doesn't needs to come, but she ought call her mother.",
      answers: [
        "She doesn't need to come, but she ought to call her mother.",
        "She doesn't need to come, but she should call her mother.",
        "She needn't come, but she ought to call her mother.",
        "She needn't come, but she should call her mother.",
        "She doesn't have to come, but she ought to call her mother.",
        "She doesn't have to come, but she should call her mother."
      ],
      why: "After \"doesn't\" the verb has no -s: need. \"Ought\" keeps its \"to\": ought to call."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "The torch does not work. Meera says: \"It must be the battery.\" Has she checked the battery?",
      options: [
        "No: she is guessing from the signs",
        "Yes: she tested it",
        "No: she thinks it is something else"
      ],
      answer: 0,
      why: "\"Must be\" is a strong guess. After she checks, she says \"It is the battery\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"The doctor should be here by five.\" Is that a promise?",
      options: [
        "No: it is what the speaker expects",
        "Yes: it is certain",
        "No: the speaker does not believe it"
      ],
      answer: 0,
      why: "\"Should\" is what you expect if nothing goes wrong. For a promise, say \"will\"."
    },
    {
      t: "match",
      stage: 1,
      step: 3,
      left: [
        "It is the milk.",
        "It must be the milk.",
        "It might be the milk.",
        "It can't be the milk."
      ],
      right: [
        "I checked, so I know.",
        "I am sure, from the signs.",
        "Perhaps. I am not sure.",
        "I am sure it is not."
      ],
      why: "Four ways to say how sure you are. \"Must\" is strong, but it is still a guess."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "These curtains are dirty. They need ___. (wash)",
      answers: [
        "washing",
        "to be washed",
        "a wash"
      ],
      why: "A thing that wants work: \"need\" + -ing, or \"need to be\" + washed."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "My shoes need to repair.",
      answers: [
        "My shoes need repairing.",
        "My shoes need to be repaired.",
        "I need to repair my shoes.",
        "My shoes need repair.",
        "My shoes need a repair.",
        "I need to get my shoes repaired.",
        "I need to have my shoes repaired.",
        "My shoes have to be repaired.",
        "My shoes must be repaired."
      ],
      why: "Shoes cannot repair anything. Say \"need repairing\" or \"need to be repaired\". With a person: \"I need to repair my shoes\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "You must be knowing my uncle.",
      answers: [
        "You must know my uncle.",
        "You probably know my uncle.",
        "I think you know my uncle.",
        "I am sure you know my uncle.",
        "You may know my uncle.",
        "You might know my uncle."
      ],
      why: "\"Know\" takes no -ing: must know. \"Must be working\" is fine, because working is an action."
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "He",
        "is",
        "not",
        "answering.",
        "He",
        "might",
        "in",
        "the",
        "shower."
      ],
      gap: 6,
      word: "be",
      options: [
        "be",
        "is",
        "been"
      ],
      why: "After \"might\" comes the plain verb: might be."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "I posted the letter on Monday, and it takes two days. Today is Friday. It ___ be there by now.",
      options: [
        "should",
        "needn't",
        "ought"
      ],
      answer: 0,
      why: "What you expect: should be. \"Ought\" would need its \"to\": ought to be."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "There is no ___ to hurry. We have a lot of time.",
      answers: [
        "need"
      ],
      why: "\"There is no need to\" + the verb is a kind way to say \"you needn't\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "\"Is Asha at home?\" \"Her car is outside and the lights are on, so she ___.\"",
      options: [
        "must be",
        "can't be",
        "must"
      ],
      answer: 0,
      why: "The signs make you sure. A short answer keeps the \"be\": she must be."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Team chat during a bug hunt. The signs point strongly at the cache, but you have not checked it yet.",
      plain: "It is 100% the cache.",
      answers: [
        "It must be the cache: the old price shows only after a deploy.",
        "I think it must be the cache.",
        "It must be the cache. It can't be the code, because the code has not changed."
      ],
      need: [
        {
          label: "A sure guess, not a fact: \"must be\"",
          any: [
            "must be",
            "has to be",
            "has got to be",
            "is probably",
            "probably",
            "is most likely",
            "most likely",
            "is very likely",
            "almost certainly",
            "looks like",
            "seems to be",
            "points to",
            "point to",
            "i am fairly sure",
            "i am almost sure",
            "i am pretty sure",
            "i think",
            "i suspect",
            "i bet",
            "my guess"
          ]
        },
        {
          label: "Name the cause: the cache",
          any: [
            "cache"
          ]
        }
      ],
      avoid: [
        {
          label: "You have not checked yet, so do not state it as a fact",
          any: [
            "100",
            "hundred per cent",
            "hundred percent",
            "definitely",
            "surely",
            "for sure"
          ]
        }
      ],
      bad: [
        "It is 100% the cache.",
        "It is definitely the cache.",
        "It is the cache.",
        "It must be the cache for sure."
      ],
      why: "\"must be\" tells the team two things at once: you are confident, and you have not confirmed it. That is honest engineering language.",
      step: 1
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Your manager asks when the migration will finish. Your honest view: Thursday, if nothing goes wrong.",
      plain: "It will be done by Thursday for sure.",
      answers: [
        "It should be done by Thursday.",
        "It should be finished by Thursday, and I will confirm tomorrow.",
        "It ought to be done by Thursday.",
        "It will probably be done by Thursday."
      ],
      need: [
        {
          label: "Say what you expect: \"should\", \"ought to\", \"probably\"",
          any: [
            "should",
            "ought to",
            "probably",
            "likely",
            "i expect",
            "i would expect",
            "i'd expect",
            "we expect",
            "expected",
            "on track",
            "aiming",
            "i hope",
            "hoping",
            "i think",
            "if nothing goes wrong",
            "if all goes well",
            "if everything goes well",
            "barring"
          ]
        },
        {
          label: "Say the day: Thursday",
          any: [
            "thursday"
          ]
        }
      ],
      avoid: [
        {
          label: "Do not promise what you cannot be sure of",
          any: [
            "for sure",
            "definitely",
            "surely",
            "100",
            "hundred per cent",
            "hundred percent",
            "guarantee",
            "guaranteed"
          ]
        }
      ],
      bad: [
        "It will be done by Thursday for sure.",
        "It will definitely be done by Thursday.",
        "It will be done by Thursday.",
        "It should be done by Thursday for sure."
      ],
      why: "\"should\" is the honest word for an estimate: you expect it, and you are not promising. A senior engineer is trusted for that difference.",
      step: 5
    },
    {
      t: "build",
      stage: 3,
      step: 1,
      start: "She is asleep.",
      steps: [
        {
          add: "must",
          answers: [
            "She must be asleep."
          ],
          bad: [
            "She must is asleep.",
            "She must asleep.",
            "She must be is asleep."
          ]
        },
        {
          add: "because her room is dark",
          answers: [
            "She must be asleep, because her room is dark.",
            "Because her room is dark, she must be asleep."
          ],
          bad: [
            "She must asleep because her room is dark.",
            "She must be asleep because of her room is dark."
          ]
        },
        {
          add: "already",
          answers: [
            "She must already be asleep, because her room is dark.",
            "She must be asleep already, because her room is dark.",
            "She must be already asleep, because her room is dark.",
            "She must be asleep, because her room is already dark.",
            "Because her room is dark, she must already be asleep.",
            "Because her room is dark, she must be asleep already.",
            "Because her room is dark, she must be already asleep.",
            "Because her room is already dark, she must be asleep."
          ],
          bad: [
            "She must already asleep, because her room is dark.",
            "She already must is asleep, because her room is dark."
          ]
        }
      ],
      why: "After \"must\", \"is\" becomes \"be\". The reason shows where your guess comes from."
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "It can't be the battery, so it must be the charger.",
      answers: [
        "It cannot be the battery, so it must be the charger."
      ],
      why: "Both guesses are strong in the voice: CAN'T and MUST. In \"must be\" the t is very quiet: MUS-bee."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "You need not to worry: I am needing only ten minutes.",
      answers: [
        "You need not worry: I need only ten minutes.",
        "You need not worry: I only need ten minutes.",
        "You don't need to worry: I need only ten minutes.",
        "You don't need to worry: I only need ten minutes.",
        "You don't have to worry: I need only ten minutes.",
        "You don't have to worry: I only need ten minutes.",
        "There is no need to worry: I need only ten minutes.",
        "There is no need to worry: I only need ten minutes.",
        "You need not worry: I will need only ten minutes.",
        "You need not worry: I will only need ten minutes.",
        "You don't need to worry: I will only need ten minutes.",
        "You don't need to worry: I will need only ten minutes."
      ],
      why: "No \"to\" after \"need not\". And \"need\" takes no -ing: I need only ten minutes."
    },
    {
      t: "say",
      stage: 3,
      step: 2,
      text: "It can't be the doorbell. It must be the phone."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "I'm not sure where Neha is. She ___ be in the garden. (must / might)",
      answers: [
        "might"
      ],
      why: "\"I'm not sure\" means perhaps: might be."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "The baby must sleeping now.",
      answers: [
        "The baby must be sleeping now.",
        "The baby must be asleep now."
      ],
      why: "A guess about an action now: must + be + -ing."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "She has five cats. She must ___ animals.",
      options: [
        "love",
        "be loving",
        "loving"
      ],
      answer: 0,
      why: "\"Love\" is a feeling, so it takes no -ing: must love."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "they",
        "must",
        "be",
        "waiting",
        "outside"
      ],
      answers: [
        "They must be waiting outside."
      ],
      why: "The person, then \"must be\", then the -ing word."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "My brother ought to sees a dentist.",
      answers: [
        "My brother ought to see a dentist.",
        "My brother should see a dentist."
      ],
      why: "After \"ought to\" the verb has nothing added, even with he and she."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "It is his birthday. We ought ___ call him.",
      answers: [
        "to"
      ],
      why: "\"Ought\" always needs \"to\" before the verb."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "this",
        "old",
        "bicycle",
        "needs",
        "cleaning"
      ],
      answers: [
        "This old bicycle needs cleaning."
      ],
      why: "The thing, then \"needs\", then the -ing word."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "The plants look dry. They need ___.",
      options: [
        "to water",
        "watering",
        "water them"
      ],
      answer: 1,
      why: "Plants cannot water anything. They need watering, or they need to be watered."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"That may be her brother.\" What does the speaker think?",
      options: [
        "It is certainly her brother.",
        "Perhaps it is her brother.",
        "It is certainly not her brother."
      ],
      answer: 1,
      why: "\"May be\", \"might be\" and \"could be\" all mean perhaps."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Look at the people or houses near you now, or think of your street. Write six sentences: one thing that must be true, one thing that can't be true, one thing that might be true, one thing you expect today, one thing that needs work in your home, and one thing you needn't do today.",
      min: 6,
      checklist: [
        "\"must be\" and \"can't be\", each with the sign that you see",
        "\"needs\" + -ing for the thing in your home",
        "No \"to\" after \"needn't\", and no -ing on know, like or want"
      ],
      model: "My neighbours' windows are all closed, so they must be away. They can't be at work, because it's Sunday. They might be at their farm. My parcel should come before lunch. Our kitchen door needs painting. I needn't cook tonight: we still have rice and dal from yesterday."
    },
    {
      kind: "speak",
      ask: "Think of a bug or a problem you are working on now, or a recent one. Reason about it aloud: what the cause must be, what it can't be, what it might be, and what needs doing next.",
      secs: 60,
      checklist: [
        "\"must be\" or \"can't be\", each with its reason",
        "\"might be\" or \"could be\" for a second idea",
        "\"needs\" + -ing, or \"we need to\", for the next step"
      ],
      model: "The export job fails for only one client, so it can't be the server. It must be something in their data. It might be a date in the wrong format, or it could be an empty file. The logs don't say, so the logging needs improving first. I should know more by this afternoon."
    }
  ],
  probe: [
    4,
    8,
    17
  ],
  see: [
    "t:must",
    "t:modal-have",
    "t:can",
    "t:doing",
    "t:passive",
    "l:state-verbs",
    "u:sp-think-aloud",
    "u:sp-estimate"
  ]
};
