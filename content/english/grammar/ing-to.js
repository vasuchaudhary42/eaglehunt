// Grammar topic "ing-to". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "ing-to",
  name: "Gerund or infinitive: -ing or to",
  title: "enjoy doing, want to do",
  level: "core",
  hook: "The first verb chooses the form of the second: want to go, enjoy going. After small words like for, before and without, always use -ing.",
  use: "Whenever two verbs meet: what you want to do, enjoy doing, plan to do, or finished doing.",
  glance: {
    cols: [
      "The first part",
      "Then",
      "Example"
    ],
    rows: [
      [
        "want, need, plan, decide, hope",
        "to + verb",
        "I *want to go* home."
      ],
      [
        "enjoy, finish, avoid, mind, keep",
        "verb + -ing",
        "I *enjoy going* out."
      ],
      [
        "like, love, hate, start",
        "both are right",
        "I *like to walk*. I *like walking*."
      ],
      [
        "would like",
        "to + verb",
        "I'*d like to go*."
      ],
      [
        "for, before, after, without, at, in",
        "verb + -ing",
        "Thanks *for coming*."
      ],
      [
        "look forward to",
        "verb + -ing",
        "I look forward *to seeing* you."
      ],
      [
        "happy, ready, easy, hard",
        "to + verb",
        "I'm *ready to go*."
      ]
    ]
  },
  steps: [
    {
      name: "Why \"want to go\" but \"enjoy going\"?",
      say: [
        "When two verbs come together, the first one chooses the form of the second. Some want *to*, some want *-ing*, and a few take both.",
        "Only the first verb changes for he or she, and for the past. The second keeps its form."
      ],
      tables: [
        {
          cols: [
            "First verb",
            "Second verb",
            "Example"
          ],
          rows: [
            [
              "want",
              "*to go*",
              "She *wants to go* home."
            ],
            [
              "enjoy",
              "*going*",
              "She *enjoys going* out."
            ],
            [
              "like",
              "*to go* or *going*",
              "She *likes to go* early. She *likes going* early."
            ]
          ]
        },
        {
          title: "When the time changes",
          cols: [
            "With \"to\"",
            "With -ing"
          ],
          rows: [
            [
              "I *want* to go.",
              "I *enjoy* going."
            ],
            [
              "He *wants* to go.",
              "He *enjoys* going."
            ],
            [
              "They *wanted* to go.",
              "They *enjoyed* going."
            ],
            [
              "We'*ll want* to go.",
              "We'*ll enjoy* going."
            ]
          ]
        }
      ],
      not: {
        wrong: "She wanted to went home.",
        right: "She wanted to go home."
      },
      try: [
        {
          q: "My father wants ___ a new TV.",
          options: [
            "to buys",
            "to buy",
            "buy"
          ],
          answer: 1,
          why: "After \"to\", the verb is plain. The -s is already on \"wants\"."
        },
        {
          q: "We enjoyed ___ your photos.",
          options: [
            "seeing",
            "to see",
            "saw"
          ],
          answer: 0,
          why: "\"Enjoy\" always takes -ing, also in the past."
        },
        {
          q: "He decided ___ at home.",
          options: [
            "to stayed",
            "stay",
            "to stay"
          ],
          answer: 2,
          why: "\"Decided\" already shows the past, and it takes \"to\" + the plain verb."
        }
      ]
    },
    {
      name: "Which verbs take \"to\"?",
      say: [
        "Most of these look ahead, to something you have not done yet: a wish, a plan, a promise. Use *to* and the plain verb after them."
      ],
      tables: [
        {
          cols: [
            "What it is about",
            "Verbs",
            "Example"
          ],
          rows: [
            [
              "Wishes",
              "want, need, hope, would like",
              "I *need to buy* some milk."
            ],
            [
              "Plans",
              "plan, decide",
              "We *decided to take* a taxi."
            ],
            [
              "Yes or no to someone",
              "agree, offer, promise, refuse",
              "He *offered to carry* my bag."
            ],
            [
              "It was hard, or you studied it",
              "manage, learn",
              "I *managed to find* a seat."
            ],
            [
              "What you think will happen",
              "expect",
              "I *expect to be* back by six."
            ]
          ]
        }
      ],
      not: {
        wrong: "We decided taking a taxi.",
        right: "We decided to take a taxi."
      },
      try: [
        {
          q: "She promised ___ me tonight.",
          options: [
            "calling",
            "call",
            "to call"
          ],
          answer: 2,
          why: "A promise looks ahead, so it takes \"to\": promised to call."
        },
        {
          q: "My son is learning ___.",
          options: [
            "to swim",
            "swim"
          ],
          answer: 0,
          why: "\"Learn\" takes \"to\" + the plain verb."
        },
        {
          q: "The shop refused ___ my money back.",
          options: [
            "giving",
            "to give"
          ],
          answer: 1,
          why: "\"Refuse\" takes \"to\": refused to give."
        }
      ]
    },
    {
      name: "Which verbs take -ing?",
      say: [
        "Learn this short list. After these verbs, use *-ing* and never \"to\". You need the first five almost every day."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "What it means",
            "Example"
          ],
          rows: [
            [
              "enjoy",
              "you like it",
              "I *enjoy cooking*."
            ],
            [
              "finish",
              "it is complete",
              "I'*ve finished eating*."
            ],
            [
              "keep",
              "again and again",
              "My phone *keeps ringing*."
            ],
            [
              "avoid",
              "stay away from it",
              "I *avoid driving* at night."
            ],
            [
              "mind",
              "it is a problem for you",
              "I *don't mind waiting*."
            ],
            [
              "practise",
              "do it again to get better",
              "She *practises speaking* English."
            ],
            [
              "give up",
              "stop a habit",
              "He *gave up smoking*."
            ],
            [
              "consider",
              "think about it",
              "We're *considering moving*."
            ],
            [
              "feel like",
              "want it now",
              "I *feel like eating* out."
            ]
          ]
        }
      ],
      tip: "For sport, shopping and fun, say \"go\" + -ing: go swimming, go shopping, go dancing.",
      not: {
        wrong: "I enjoy to cook.",
        right: "I enjoy cooking."
      },
      to: [
        "try-stop"
      ],
      try: [
        {
          q: "Have you finished ___ the newspaper?",
          options: [
            "reading",
            "to read"
          ],
          answer: 0,
          why: "\"Finish\" takes -ing."
        },
        {
          q: "The baby keeps ___ up at night.",
          options: [
            "to wake",
            "wake",
            "waking"
          ],
          answer: 2,
          why: "\"Keep\" takes -ing: it happens again and again."
        },
        {
          q: "Your friend says: \"I don't mind walking.\" What does this mean?",
          options: [
            "Your friend hates walking.",
            "Walking is fine for your friend.",
            "Your friend forgot to walk."
          ],
          answer: 1,
          why: "\"I don't mind\" means: it is not a problem for me."
        }
      ]
    },
    {
      name: "Can I say both \"like going\" and \"like to go\"?",
      say: [
        "Yes. After like, love, hate, prefer, start, begin and continue, both forms are right, and the meaning is almost the same. But for a wish now, with *would like*, *would love* or *would prefer*, use *to*."
      ],
      tables: [
        {
          cols: [
            "Both are right",
            "Same meaning"
          ],
          rows: [
            [
              "It *started raining*.",
              "It *started to rain*."
            ],
            [
              "I *love travelling*.",
              "I *love to travel*."
            ],
            [
              "She *hates waiting*.",
              "She *hates to wait*."
            ]
          ]
        },
        {
          title: "In general, or this one time?",
          cols: [
            "In general: like",
            "This time: would like"
          ],
          rows: [
            [
              "I *like eating* out.",
              "I'*d like to eat* out tonight."
            ],
            [
              "*Do you like dancing*?",
              "*Would you like to dance*?"
            ]
          ],
          note: "I'd = I would."
        }
      ],
      not: {
        wrong: "I'd like ordering two coffees, please.",
        right: "I'd like to order two coffees, please."
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "I'd like ___ this shirt on, please.",
          options: [
            "to try",
            "trying"
          ],
          answer: 0,
          why: "\"I'd like\" asks for something now, so it takes \"to\"."
        },
        {
          q: "\"It began to snow\" and \"It began snowing\": which is right?",
          options: [
            "Only \"began to snow\"",
            "Only \"began snowing\"",
            "Both"
          ],
          answer: 2,
          why: "\"Begin\" takes both forms, and the meaning is the same."
        },
        {
          q: "You want tea now. What do you say?",
          options: [
            "I like to have a cup of tea, please.",
            "I'd like to have a cup of tea, please."
          ],
          answer: 1,
          why: "\"I'd like\" asks for something now. \"I like\" only tells people what you enjoy in general."
        }
      ]
    },
    {
      name: "What comes after for, before and without?",
      say: [
        "After a small word like *for*, *before*, *after*, *without*, *by*, *in*, *at*, *of* or *about*, a verb takes *-ing*. This is true every time."
      ],
      tables: [
        {
          cols: [
            "Small word",
            "Example"
          ],
          rows: [
            [
              "for",
              "Thanks *for helping* me."
            ],
            [
              "before, after",
              "Wash your hands *before eating*."
            ],
            [
              "without",
              "He left *without paying*."
            ],
            [
              "by (how you did it)",
              "I opened it *by pulling* hard."
            ],
            [
              "instead of",
              "Let's walk *instead of taking* a cab."
            ],
            [
              "How about",
              "*How about going* for a walk?"
            ]
          ]
        },
        {
          title: "Describing words with a small word",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "good at",
              "She is *good at drawing*."
            ],
            [
              "interested in",
              "I'm *interested in learning* music."
            ],
            [
              "tired of",
              "I'm *tired of waiting*."
            ],
            [
              "afraid of",
              "He is *afraid of flying*."
            ]
          ]
        }
      ],
      not: {
        wrong: "She left without say goodbye.",
        right: "She left without saying goodbye."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "Turn off the lights before ___.",
          options: [
            "leave",
            "to leave",
            "leaving"
          ],
          answer: 2,
          why: "After \"before\", a verb takes -ing."
        },
        {
          q: "My brother is good at ___ things.",
          options: [
            "fixing",
            "fix"
          ],
          answer: 0,
          why: "\"At\" is a small word like \"for\", so -ing follows."
        },
        {
          q: "Thank you ___ us.",
          options: [
            "to invite",
            "for inviting",
            "for invite"
          ],
          answer: 1,
          why: "Say \"thank you for\", and after \"for\" use -ing."
        }
      ]
    },
    {
      name: "Why \"look forward to seeing you\"?",
      say: [
        "Here \"to\" is a small word like \"for\", so *-ing* follows. Test it: can you put \"it\" after \"to\"? \"I look forward to it\" works, so use -ing. \"I want to it\" does not, so use the plain verb."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What it means",
            "Example"
          ],
          rows: [
            [
              "look forward to",
              "you are happy that it will come",
              "I *look forward to seeing* you."
            ],
            [
              "be used to",
              "it is normal for you now",
              "I'*m used to getting* up early."
            ],
            [
              "get used to",
              "it is becoming normal",
              "You'll *get used to driving* here."
            ]
          ]
        },
        {
          title: "Do not mix these two",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "I *used to live* in Agra.",
              "I lived there before, but not now."
            ],
            [
              "I *am used to living* alone.",
              "It is normal for me."
            ]
          ]
        }
      ],
      not: {
        wrong: "I look forward to see you on Sunday.",
        right: "I look forward to seeing you on Sunday."
      },
      to: [
        "used-to"
      ],
      try: [
        {
          q: "The kids are looking forward to ___ their cousins.",
          options: [
            "meet",
            "meeting"
          ],
          answer: 1,
          why: "\"Look forward to it\" works, so a verb here takes -ing."
        },
        {
          q: "I'm used to ___ spicy food. I have it every day.",
          options: [
            "eating",
            "eat"
          ],
          answer: 0,
          why: "\"I'm used to it\" works, so -ing follows: it is normal for me."
        },
        {
          q: "We hope to ___ you soon.",
          options: [
            "seeing",
            "see"
          ],
          answer: 1,
          why: "\"We hope to it\" does not work, so the verb after \"to\" is plain."
        }
      ]
    },
    {
      name: "\"Driving is hard\" or \"It is hard to drive\"?",
      say: [
        "Both are right. An activity can start a sentence, and then it takes *-ing*. After a describing word like *easy*, *hard*, *happy* or *ready*, use *to* and the plain verb."
      ],
      tables: [
        {
          cols: [
            "Start with -ing",
            "Start with \"It is\""
          ],
          rows: [
            [
              "*Driving* here is hard.",
              "*It is hard to drive* here."
            ],
            [
              "*Learning* a language takes time.",
              "*It takes time to learn* a language."
            ],
            [
              "*Eating* late is bad for you.",
              "*It is bad* for you *to eat* late."
            ]
          ]
        },
        {
          title: "Say how someone feels",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "happy to",
              "I'm *happy to help*."
            ],
            [
              "ready to",
              "Are you *ready to order*?"
            ],
            [
              "nice to",
              "*Nice to meet* you."
            ],
            [
              "sorry to",
              "I'm *sorry to hear* that."
            ]
          ]
        }
      ],
      not: {
        wrong: "Eat late is bad for you.",
        right: "Eating late is bad for you."
      },
      try: [
        {
          q: "___ too much sugar is bad for your teeth.",
          options: [
            "Eat",
            "Eating"
          ],
          answer: 1,
          why: "The activity starts the sentence, so it takes -ing."
        },
        {
          q: "This word is hard ___.",
          options: [
            "to say",
            "say",
            "to saying"
          ],
          answer: 0,
          why: "After \"hard\", use \"to\" and the plain verb."
        },
        {
          q: "Swimming ___ good exercise.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "One activity is one thing, so use \"is\"."
        }
      ]
    },
    {
      name: "What do I say after suggest?",
      say: [
        "Never say \"suggest you to go\" or \"suggest to go\". Use *suggest* + *-ing*, or *suggest* + a full sentence: the person and the plain verb. To put the person first, use *advise* or *tell*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "suggest + -ing",
              "She *suggested taking* the train."
            ],
            [
              "suggest (that) + person + verb",
              "She *suggested* (that) *we take* the train."
            ],
            [
              "advise + person + to",
              "She *advised us to take* the train."
            ],
            [
              "tell + person + to",
              "She *told us to take* the train."
            ]
          ],
          note: "More relaxed: \"How about taking the train?\" or \"Why don't we take the train?\""
        }
      ],
      not: {
        wrong: "She suggested me to see a doctor.",
        right: "She suggested that I see a doctor."
      },
      to: [
        "report-verbs"
      ],
      try: [
        {
          q: "I suggest ___ early.",
          options: [
            "you to leave",
            "leaving",
            "to leave"
          ],
          answer: 1,
          why: "\"Suggest\" takes -ing, and never \"to\"."
        },
        {
          q: "My uncle suggested that I ___ Tamil.",
          options: [
            "learn",
            "to learn"
          ],
          answer: 0,
          why: "After \"that I\" comes a verb with no \"to\"."
        },
        {
          q: "The dentist ___ me to floss every day.",
          options: [
            "suggested",
            "advised"
          ],
          answer: 1,
          why: "\"Advise\" can take the person and \"to\". \"Suggest\" cannot."
        }
      ]
    },
    {
      name: "Where do I put not?",
      say: [
        "Put *not* before \"to\", or before the -ing word. Do not use \"don't\" or \"didn't\" there. If the first verb is the one that is \"no\", use don't or didn't with it, as usual."
      ],
      tables: [
        {
          cols: [
            "The second verb is \"no\"",
            "The first verb is \"no\""
          ],
          rows: [
            [
              "I decided *not to go*.",
              "I *didn't decide* to go."
            ],
            [
              "She promised *not to tell* anyone.",
              "She *didn't promise* to tell anyone."
            ],
            [
              "I enjoy *not working* on Sundays.",
              "I *don't enjoy* working on Sundays."
            ]
          ]
        },
        {
          title: "After small words",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "sorry for not",
              "I'm sorry *for not calling* you."
            ],
            [
              "how about not",
              "*How about not going* out tonight?"
            ]
          ]
        }
      ],
      not: {
        wrong: "We decided to don't sell the car.",
        right: "We decided not to sell the car."
      },
      try: [
        {
          q: "He promised ___ late.",
          options: [
            "to don't be",
            "not to be",
            "don't be"
          ],
          answer: 1,
          why: "\"Not\" goes before \"to\", and the verb after \"to\" is plain."
        },
        {
          q: "Sorry for ___ earlier.",
          options: [
            "not replying",
            "don't reply",
            "not reply"
          ],
          answer: 0,
          why: "After \"for\", use -ing, and put \"not\" before it."
        },
        {
          q: "\"I decided not to buy it.\" Did you decide?",
          options: [
            "Yes. My decision was no.",
            "No. I am still thinking."
          ],
          answer: 0,
          why: "The first verb is \"decided\", so the decision is made: no buying."
        }
      ]
    },
    {
      name: "How do I ask with two verbs?",
      say: [
        "Make the question with the first verb: *do*, *did*, *would* or *are*. The second verb keeps its form: \"to\" or -ing."
      ],
      tables: [
        {
          cols: [
            "Question",
            "A usual answer"
          ],
          rows: [
            [
              "*Do you want to go* out?",
              "Yes, I'd love to."
            ],
            [
              "*Would you like to sit* here?",
              "Yes, thank you."
            ],
            [
              "*Did you enjoy meeting* them?",
              "Yes, I did."
            ],
            [
              "What *do you want to eat*?",
              "Anything is fine."
            ],
            [
              "Where *are you planning to stay*?",
              "With my cousin."
            ],
            [
              "*Would you mind closing* the door?",
              "Not at all."
            ]
          ],
          note: "\"Would you mind\" asks if it is a problem. So \"Not at all\" means \"Yes, I will do it\"."
        }
      ],
      not: {
        wrong: "Would you mind to close the door?",
        right: "Would you mind closing the door?"
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "What ___ to do this weekend?",
          options: [
            "you want",
            "do you want"
          ],
          answer: 1,
          why: "The question needs \"do\" before \"you\"."
        },
        {
          q: "Would you mind ___ my bag for a minute?",
          options: [
            "watching",
            "to watch"
          ],
          answer: 0,
          why: "\"Mind\" always takes -ing."
        },
        {
          q: "Did she agree ___ us?",
          options: [
            "joining",
            "to joined",
            "to join"
          ],
          answer: 2,
          why: "\"Agree\" takes \"to\" + the plain verb, also in a question."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I need to call the plumber.",
        "Have you finished using the iron?",
        "It's starting to rain.",
        "I don't feel like cooking tonight."
      ]
    },
    {
      name: "With friends",
      ex: [
        "Do you want to grab a coffee?",
        "How about watching a film?",
        "I'd love to come.",
        "Looking forward to seeing you!"
      ]
    },
    {
      name: "Travel and shops",
      ex: [
        "I'd like to return this shirt.",
        "Would you mind moving your bag?",
        "We're planning to go by train.",
        "Thanks for waiting."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm happy to help.",
        "I'll try to finish it by noon.",
        "Sorry for not replying sooner.",
        "Let's meet before sending it."
      ]
    }
  ],
  talk: {
    title: "A short talk: a plan for Sunday",
    lines: [
      [
        "Nisha",
        "*Do you want to go* to the lake on Sunday?"
      ],
      [
        "Vikram",
        "I'*d love to go*! I'm *tired of sitting* at home."
      ],
      [
        "Nisha",
        "*How about taking* the early bus?"
      ],
      [
        "Vikram",
        "I *don't mind getting* up early. *Would you like to bring* the kids?"
      ],
      [
        "Nisha",
        "Yes. They *enjoy playing* near the water, and Anu is *learning to swim*."
      ],
      [
        "Vikram",
        "Good. I'll *offer to bring* lunch, and you can *avoid cooking* for once."
      ],
      [
        "Nisha",
        "Thanks *for saying* that. I *look forward to eating* it!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Plans, decisions, offers and promises",
        r: "After want, plan, decide, offer, hope and promise, the second verb takes \"to\". These mostly look ahead to something not done yet.",
        ex: [
          "We decided to wait for the client.",
          "She offered to review my change.",
          "I hope to meet you soon."
        ]
      },
      {
        name: "What you enjoy, avoid, finish or keep doing",
        r: "After enjoy, avoid, finish, keep, mind, suggest and consider, the second verb takes -ing, never \"to\".",
        ex: [
          "I enjoy working with this team.",
          "The build keeps failing.",
          "I suggest moving the release to Monday."
        ]
      },
      {
        name: "After for, before, by, without, in, about",
        r: "After a small word like these (a preposition), a verb always takes -ing.",
        ex: [
          "Thanks for helping.",
          "Please test it before merging.",
          "I fixed it by clearing the cache."
        ]
      },
      {
        name: "Closing an email or an interview answer",
        r: "In \"look forward to\", \"committed to\" and \"open to\", the word \"to\" is a preposition, so -ing follows.",
        ex: [
          "I look forward to hearing from you.",
          "I am open to relocating."
        ]
      },
      {
        name: "A polite wish for one time",
        r: "After \"would like\", \"would love\" and \"would prefer\", only \"to\" is right.",
        ex: [
          "I would like to join the call.",
          "I would prefer to discuss this on a call."
        ]
      },
      {
        name: "An activity as the topic of your sentence",
        r: "Start with the -ing form. It works like a noun.",
        ex: [
          "Deploying on a Friday is risky.",
          "Testing takes time."
        ]
      },
      {
        name: "Saying a thing is easy, hard or important",
        r: "After easy, hard, happy, ready, glad or important, use \"to\" + verb.",
        ex: [
          "This bug is easy to miss.",
          "Happy to help."
        ]
      }
    ],
    no: [
      {
        name: "The meaning changes with the form",
        ex: "He stopped to check his phone.",
        t: "try-stop"
      },
      {
        name: "A person stands before the second verb",
        ex: "I want you to check the logs.",
        t: "let-make"
      },
      {
        name: "Something that is normal for you now",
        ex: "I am used to working nights.",
        t: "used-to"
      },
      {
        name: "Saying why you do something",
        ex: "I called to confirm the time.",
        t: "purpose"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "first verb",
      neg: "not",
      small: "to",
      ask: "preposition",
      what: "second verb"
    },
    frames: [
      {
        tab: "hope",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "hope"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "meet you"
          ]
        ],
        end: ".",
        say: "I hope to meet you.",
        note: "After hope, want, plan and decide comes \"to\" and the plain verb."
      },
      {
        tab: "enjoy",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "enjoyed"
          ],
          [
            "what",
            "meeting you"
          ]
        ],
        end: ".",
        say: "I enjoyed meeting you.",
        note: "After enjoy, finish, avoid and suggest, \"to\" goes away and the verb takes -ing."
      },
      {
        tab: "look forward",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "look forward"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "meeting you"
          ]
        ],
        end: ".",
        say: "I look forward to meeting you.",
        note: "This \"to\" is a preposition, like \"for\", so -ing follows it. Many write \"look forward to meet you\"."
      },
      {
        tab: "without",
        blocks: [
          [
            "who",
            "he"
          ],
          [
            "verb",
            "left"
          ],
          [
            "ask",
            "without"
          ],
          [
            "what",
            "meeting you"
          ]
        ],
        end: ".",
        say: "He left without meeting you.",
        note: "After any preposition (without, before, after, for, in, by) the verb takes -ing."
      },
      {
        tab: "not",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "decided"
          ],
          [
            "neg",
            "not"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "meet you"
          ]
        ],
        end: ".",
        say: "We decided not to meet you.",
        note: "\"Not\" goes in front of \"to\". Never \"decided to don't meet\"."
      }
    ]
  },
  form: [
    [
      "after want, need, plan, decide, agree, refuse, manage, offer, expect, hope, promise",
      "to + plain verb",
      "We decided to wait."
    ],
    [
      "after enjoy, avoid, finish, mind, suggest, consider, keep, recommend, practise",
      "-ing",
      "I finished testing the fix."
    ],
    [
      "after start, begin, continue, like, love, hate, prefer",
      "-ing or to: almost no change",
      "It started failing. It started to fail."
    ],
    [
      "after would like, would love, would prefer",
      "to + plain verb only",
      "I would like to join."
    ],
    [
      "after a preposition: in, at, for, of, about, before, after, without, by, instead of",
      "-ing",
      "Thanks for helping."
    ],
    [
      "after look forward to, be used to, object to, be committed to, be open to",
      "-ing: this \"to\" is a preposition",
      "I look forward to meeting you."
    ],
    [
      "as the subject of a sentence",
      "-ing",
      "Testing takes time."
    ],
    [
      "after easy, hard, happy, ready, glad, important",
      "to + plain verb",
      "This bug is easy to miss."
    ],
    [
      "after be worth, be busy, have trouble, spend time",
      "-ing",
      "It is worth adding a test."
    ],
    [
      "with not",
      "not to + verb; not + -ing",
      "We decided not to wait. I suggest not merging yet."
    ]
  ],
  rules: [
    {
      r: "A few phrases take -ing as well: be worth, be busy, have trouble, have difficulty, spend time, end up, there is no point (in).",
      ex: [
        "It is worth adding a retry here.",
        "I had trouble setting up the VPN.",
        "We spent two days debugging it.",
        "We ended up rewriting the module."
      ],
      not: "I had difficulty to understand the code.",
      more: true
    },
    {
      r: "With allow and advise, use -ing when no person is named. When you name the person, use \"to\" + verb.",
      ex: [
        "The policy does not allow working from two cities.",
        "The policy does not allow us to work from two cities.",
        "I would advise waiting.",
        "I would advise you to wait."
      ],
      more: true
    },
    {
      r: "Both forms have a passive: \"being\" + third form where -ing is needed, and \"to be\" + third form where \"to\" is needed.",
      ex: [
        "Nobody enjoys being paged at 3 a.m.",
        "She expects to be promoted this year.",
        "I do not mind being asked."
      ],
      more: true
    },
    {
      r: "After an -ing word, choose \"to\" for the next verb, because two -ing words together sound heavy: it is starting to rain.",
      ex: [
        "It is starting to rain.",
        "I am beginning to understand."
      ],
      more: true
    },
    {
      r: "After \"interested\", both forms exist. \"Interested in\" + -ing is for something you want to do. \"Interested to hear\" or \"interested to know\" is about news.",
      ex: [
        "I am interested in buying the flat.",
        "I would be interested to hear your opinion."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Close in meaning, different form",
      cols: [
        "verb + -ing",
        "verb + to"
      ],
      rows: [
        [
          "I am considering moving to Pune.",
          "I have decided to move to Pune.",
          "Still thinking about it, or the choice is made."
        ],
        [
          "She suggested reviewing it together.",
          "She offered to review it.",
          "An idea for the group, or something she will do herself."
        ],
        [
          "We avoid deploying on Fridays.",
          "We refuse to deploy on Fridays.",
          "We stay away from it, or we say no."
        ],
        [
          "I finished testing the fix.",
          "I managed to test the fix.",
          "The work is complete, or it was hard but I did it."
        ],
        [
          "He keeps asking for access.",
          "He wants to have access.",
          "He does it again and again, or it is his wish."
        ],
        [
          "We put off upgrading the library.",
          "We plan to upgrade the library.",
          "Moved to later, or intended."
        ]
      ],
      tip: "\"To\" often points ahead, to something not done yet. The -ing form is often something real or already going on. It is a guide, not a law: learn each verb with its form."
    }
  ],
  say: [
    {
      r: "Before a verb, \"to\" is weak and quick: say \"tuh\". The stress falls on the verbs around it.",
      ex: [
        "I want to check the logs.",
        "We decided to wait.",
        "She offered to help."
      ]
    },
    {
      r: "Before a vowel sound, \"to\" is a short \"too\" that joins the next word: \"to ask\" sounds like too-AHSK.",
      ex: [
        "We agreed to add a test.",
        "I would like to ask a question."
      ]
    },
    {
      r: "In \"look forward to hearing\", the strong parts are FOR and HEAR. \"To\" stays weak, even though -ing follows.",
      ex: [
        "I look forward to hearing from you.",
        "We look forward to working with you."
      ]
    },
    {
      r: "The -ing ending is one soft sound made in the nose. Do not add a hard \"g\" after it, and do not cut it to \"in\".",
      ex: [
        "testing, working, merging",
        "I enjoy working here."
      ]
    },
    {
      r: "In fast speech you will hear \"wanna\" for \"want to\" and \"gonna\" for \"going to\". Understand them, but say and write the full words at work.",
      ex: [
        "I want to check one thing.",
        "We are going to release on Monday."
      ]
    }
  ],
  traps: [
    {
      wrong: "I look forward to meet you.",
      right: "I look forward to meeting you.",
      note: "\"Look forward to it\" works, so a verb after this \"to\" takes -ing. (Step 6)",
      habit: true
    },
    {
      wrong: "He suggested me to try the fish.",
      right: "He suggested trying the fish.",
      note: "After \"suggest\" use -ing, or a full sentence: \"He suggested that I try the fish.\" (Step 8)",
      habit: true
    },
    {
      wrong: "I enjoy to play with my kids.",
      right: "I enjoy playing with my kids.",
      note: "\"Enjoy\" always takes -ing. \"I like to play\" is fine, because \"like\" takes both. (Step 3)"
    },
    {
      wrong: "Would you mind to open the window?",
      right: "Would you mind opening the window?",
      note: "\"Mind\" takes -ing, never \"to\". (Step 10)"
    },
    {
      wrong: "I am interested to join a yoga class.",
      right: "I am interested in joining a yoga class.",
      note: "For something you want to do, say \"interested in\" + -ing. (Step 5)",
      habit: true
    },
    {
      wrong: "We decided to don't go.",
      right: "We decided not to go.",
      note: "Put \"not\" before \"to\". The verb after \"to\" is always plain. (Step 9)"
    },
    {
      wrong: "Thank you for invite us.",
      right: "Thank you for inviting us.",
      note: "After \"for\", a verb takes -ing. (Step 5)"
    },
    {
      wrong: "She wants to learning the guitar.",
      right: "She wants to learn the guitar.",
      note: "\"Want\" takes \"to\" and the plain verb. (Step 2)"
    },
    {
      wrong: "He is capable to run the shop alone.",
      right: "He is capable of running the shop alone.",
      note: "Say \"capable of\" + -ing. \"Able\" is the one that takes \"to\": he is able to run it. (Step 5)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "I enjoy ___ to old songs.",
      options: [
        "listen",
        "to listen",
        "listening"
      ],
      answer: 2,
      why: "After \"enjoy\", the next verb always takes -ing: enjoy listening."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "We plan ___ our flat next year.",
      options: [
        "selling",
        "to sell",
        "sell"
      ],
      answer: 1,
      why: "\"Plan\" looks ahead, and it takes \"to\" + the verb: plan to sell."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Thanks for ___ me with my bags. (help)",
      answers: [
        "helping"
      ],
      why: "After \"for\", a verb takes -ing: thanks for helping."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "We look forward to see your new baby.",
      answers: [
        "We look forward to seeing your new baby.",
        "We are looking forward to seeing your new baby."
      ],
      why: "In \"look forward to\", the \"to\" is a small word like \"for\". So -ing follows: to seeing."
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "I",
        "would",
        "like",
        "one",
        "more",
        "plate."
      ],
      gap: 3,
      word: "to order",
      options: [
        "to order",
        "ordering",
        "order"
      ],
      why: "After \"would like\", use \"to\" + the verb: would like to order. \"Like\" alone takes both forms."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My father agreed lending us his car.",
      answers: [
        "My father agreed to lend us his car.",
        "My father agreed to lend his car to us.",
        "My father agreed that he would lend us his car."
      ],
      why: "\"Agree\" takes \"to\" + the verb: agreed to lend."
    },
    {
      t: "order",
      stage: 2,
      step: 10,
      tiles: [
        "would",
        "you",
        "mind",
        "saying",
        "that",
        "again"
      ],
      end: "?",
      answers: [
        "Would you mind saying that again?"
      ],
      why: "After \"mind\" comes -ing: mind saying. Never \"mind to say\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "She left the party without ___ a word. (say)",
      answers: [
        "saying"
      ],
      why: "After \"without\", a verb takes -ing: without saying."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "My flat is next to the station. I am used to ___ with the noise.",
      options: [
        "sleep",
        "sleeping",
        "slept"
      ],
      answer: 1,
      why: "\"I am used to it\" works, so -ing follows. \"I used to sleep\" is different: a past habit that is over."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "He suggested me to take a day off.",
      answers: [
        "He suggested taking a day off.",
        "He recommended taking a day off.",
        "He suggested that I take a day off.",
        "He suggested that I should take a day off.",
        "He suggested I take a day off.",
        "He suggested I should take a day off.",
        "He recommended that I take a day off.",
        "He recommended that I should take a day off.",
        "He recommended I take a day off.",
        "He recommended I should take a day off.",
        "He suggested to me that I take a day off.",
        "He suggested to me that I should take a day off.",
        "He advised me to take a day off.",
        "He told me to take a day off.",
        "He asked me to take a day off."
      ],
      why: "\"Suggest\" takes no \"to\". Say \"suggested taking\", or \"suggested that I take\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "The landlord refused ___ the broken lift.",
      options: [
        "to repair",
        "repairing",
        "repair"
      ],
      answer: 0,
      why: "\"Refuse\" takes \"to\" + the verb: refused to repair. \"Avoid\" is the one that takes -ing."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "I am used to work late, so I do not mind to stay tonight.",
      answers: [
        "I am used to working late, so I do not mind staying tonight."
      ],
      why: "\"Am used to\" means it is normal for you, and its \"to\" is a preposition: working. \"Mind\" takes -ing too: staying.",
      step: 6
    },
    {
      t: "choose",
      stage: 1,
      q: "Rohan says: \"I am considering moving to the platform team.\" Has he decided?",
      options: [
        "Yes, his decision is already made",
        "Yes, and he has already moved",
        "No, he is still thinking about it"
      ],
      answer: 2,
      why: "\"Consider\" means think about, and it takes -ing. A decision would be: \"I have decided to move.\"",
      step: 3
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "One of these can end with \"it\" in place of the words in brackets. Which one?",
      options: [
        "I hope to (meet you).",
        "I look forward to (meeting you)."
      ],
      answer: 1,
      why: "\"I look forward to it\" works, so a verb after this \"to\" takes -ing. \"I hope to it\" is not possible."
    },
    {
      t: "choose",
      stage: 1,
      q: "Meera says: \"I don't mind staying late today.\" What does she mean?",
      options: [
        "Staying late is not a problem for her",
        "She refuses to stay late",
        "She wants to stay late every day"
      ],
      answer: 0,
      why: "\"I don't mind\" + -ing means it is fine with me. It is not a wish and not a refusal.",
      step: 3
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "In \"Cooking takes time\", what is \"cooking\"?",
      options: [
        "What someone is doing right now",
        "The name of an activity",
        "Something that someone finished"
      ],
      answer: 1,
      why: "The -ing word names an activity here, and it starts the sentence. It is not the \"is cooking\" of right now."
    },
    {
      t: "match",
      stage: 2,
      step: 1,
      left: [
        "We decided",
        "I enjoy",
        "I look forward",
        "She is good",
        "Thank you"
      ],
      right: [
        "to wait for the next bus.",
        "cooking for my friends.",
        "to seeing your new house.",
        "at telling stories.",
        "for coming to my party."
      ],
      why: "\"Decide\" takes \"to\" and \"enjoy\" takes -ing. After \"look forward to\", \"good at\" and \"thank you for\", use -ing."
    },
    {
      t: "fill",
      stage: 2,
      q: "This museum is worth ___. (visit)",
      answers: [
        "visiting",
        "a visit"
      ],
      why: "After \"worth\" comes -ing: worth visiting. Never \"worth to visit\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "We decided ___ by car. The road was flooded. (not / go)",
      answers: [
        "not to go",
        "to not go"
      ],
      why: "Put \"not\" in front of \"to\": decided not to go. \"To not go\" is also heard. \"To don't go\" is never right."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I am interested to learn the guitar.",
      answers: [
        "I am interested in learning the guitar.",
        "I am interested in learning guitar.",
        "I would like to learn the guitar.",
        "I would like to learn guitar.",
        "I want to learn the guitar.",
        "I want to learn guitar.",
        "I am keen to learn the guitar.",
        "I am keen to learn guitar."
      ],
      why: "For something you want to do, say \"interested in\" + -ing: interested in learning."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "I'm always happy ___. Call me any time. (help)",
      answers: [
        "to help"
      ],
      why: "After a word like happy, glad, ready or easy comes \"to\" + the verb: happy to help."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "I",
        "opened",
        "the",
        "jar",
        "by",
        "using",
        "hot",
        "water"
      ],
      answers: [
        "I opened the jar by using hot water."
      ],
      also: [
        "By using hot water I opened the jar."
      ],
      why: "\"By\" + -ing says how you did something: by using hot water."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "___ in the evening helps me sleep.",
      options: [
        "Walk",
        "To walking",
        "Walking"
      ],
      answer: 2,
      why: "An activity that starts a sentence takes -ing: Walking helps me sleep."
    },
    {
      t: "dictate",
      stage: 2,
      say: "I look forward to hearing from you.",
      why: "Listen for the weak \"to\" (tuh) and then the -ing: hearing. This is the standard last line of a formal email.",
      step: 6
    },
    {
      t: "say",
      stage: 2,
      step: 1,
      text: "I want to finish eating before answering the phone."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "The last line of an email to a client you will meet next week.",
      plain: "I am looking forward to meet you next week.",
      answers: [
        "I look forward to meeting you next week.",
        "I am looking forward to meeting you next week.",
        "Looking forward to meeting you next week.",
        "I look forward to seeing you next week."
      ],
      need: [
        {
          label: "\"look forward to\" + -ing, or + a noun",
          re: "\\blook(ing)? forward to [a-z]+"
        }
      ],
      avoid: [
        {
          label: "After \"look forward to\" comes -ing, not the plain verb",
          any: [
            "forward to meet",
            "forward to see",
            "forward to speak",
            "forward to talk",
            "forward to hear",
            "forward to work",
            "forward to discuss",
            "forward to welcome",
            "forward to visit",
            "forward to have",
            "forward to connect",
            "forward to catch",
            "forward to be",
            "forward to get"
          ]
        }
      ],
      bad: [
        "I look forward to meet you next week.",
        "I am looking forward to see you next week.",
        "Looking forward to meet you next week."
      ],
      why: "\"I look forward to\" is formal, \"I am looking forward to\" is warmer, and \"Looking forward to\" suits chat. All three take -ing.",
      step: 6
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A code review. You think the call needs a retry. Say it as a suggestion, with suggest, recommend or \"how about\".",
      plain: "I suggest you to add a retry here.",
      answers: [
        "I suggest adding a retry here.",
        "I suggest that we add a retry here.",
        "I suggest we add a retry here.",
        "I would suggest adding a retry here.",
        "I recommend adding a retry here.",
        "How about adding a retry here?"
      ],
      need: [
        {
          label: "suggest + -ing, or suggest (that) we + verb",
          re: "\\b(suggest|suggested|recommend|recommended|propose|proposed) adding\\b|\\b(suggest|suggested|recommend|recommended|propose|proposed) (that )?(we|you|they) (should |could )?add\\b|\\b(how|what) about adding\\b|\\bwhy do not we add\\b|\\b(could|can|shall|should) we add\\b|\\blet us add\\b|\\bwe (could|should|can) add\\b|\\bworth adding\\b|\\bconsider adding\\b|\\b(suggest|suggested|recommend|recommended|propose|proposed) (a|one) retry\\b"
        }
      ],
      avoid: [
        {
          label: "No person + \"to\" after suggest: say \"suggest adding\" or \"suggest that we add\"",
          any: [
            "suggest you to",
            "suggest us to",
            "suggest me to",
            "suggest them to",
            "suggest to add",
            "suggested to add",
            "suggesting to add",
            "recommend to add"
          ]
        }
      ],
      bad: [
        "I suggest to add a retry here.",
        "I suggest us to add a retry here.",
        "I would suggest you to add a retry here."
      ],
      why: "In a review, \"I suggest adding\" or \"How about adding\" sounds like a colleague. \"I suggest you to add\" is the habit to drop.",
      step: 8
    },
    {
      t: "build",
      stage: 3,
      step: 1,
      start: "I finished the letter.",
      why: "Three patterns in one line: finish + -ing, before + -ing, and hope + to.",
      steps: [
        {
          add: "writing",
          answers: [
            "I finished writing the letter."
          ],
          bad: [
            "I finished to write the letter.",
            "I finished write the letter."
          ]
        },
        {
          add: "before leaving",
          answers: [
            "I finished writing the letter before leaving.",
            "Before leaving, I finished writing the letter."
          ],
          bad: [
            "I finished writing the letter before to leave.",
            "I finished writing the letter before leave."
          ]
        },
        {
          add: "and I hope to post it tomorrow",
          answers: [
            "I finished writing the letter before leaving, and I hope to post it tomorrow.",
            "Before leaving, I finished writing the letter, and I hope to post it tomorrow."
          ],
          bad: [
            "I finished writing the letter before leaving, and I hope posting it tomorrow.",
            "I finished writing the letter before leaving, and I hope to posting it tomorrow."
          ]
        }
      ]
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "Thanks for come to dinner. I enjoyed to talk to your parents and look forward to see you all again.",
      answers: [
        "Thanks for coming to dinner. I enjoyed talking to your parents, and I look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking to your parents, and I am looking forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking to your parents, and look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking to your parents, and am looking forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking to your parents and I look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking to your parents and I am looking forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking to your parents and look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking to your parents and am looking forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents, and I look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents, and I am looking forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents, and look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents, and am looking forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents and I look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents and I am looking forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents and look forward to seeing you all again.",
        "Thanks for coming to dinner. I enjoyed talking with your parents and am looking forward to seeing you all again."
      ],
      why: "Three -ing forms: after \"for\", after \"enjoy\", and after \"look forward to\"."
    },
    {
      t: "order",
      stage: 3,
      step: 9,
      tiles: [
        "we",
        "decided",
        "not",
        "to",
        "go",
        "out",
        "without",
        "taking",
        "an",
        "umbrella"
      ],
      answers: [
        "We decided not to go out without taking an umbrella."
      ],
      also: [
        "We decided to not go out without taking an umbrella."
      ],
      why: "\"Decide\" takes \"to\", with \"not\" in front of it. After \"without\", use -ing: without taking."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "My neighbour keeps ___ me for sugar. (ask)",
      answers: [
        "asking"
      ],
      why: "\"Keep\" takes -ing: it happens again and again."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Have you finished to clean the kitchen?",
      answers: [
        "Have you finished cleaning the kitchen?",
        "Did you finish cleaning the kitchen?"
      ],
      why: "\"Finish\" takes -ing: finished cleaning."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I'd like ___ your garden one day. (see)",
      answers: [
        "to see"
      ],
      why: "\"I'd like\" is a wish for one time, so it takes \"to\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "Which one asks what someone wants now?",
      options: [
        "Do you like drinking tea?",
        "Would you like to drink some tea?"
      ],
      answer: 1,
      why: "\"Would you like to\" offers something now. \"Do you like\" asks about what you enjoy in general."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "My aunt suggested to go by train.",
      answers: [
        "My aunt suggested going by train.",
        "My aunt suggested that we go by train.",
        "My aunt suggested that we should go by train.",
        "My aunt suggested that I go by train.",
        "My aunt suggested that I should go by train.",
        "My aunt suggested we go by train.",
        "My aunt suggested we should go by train.",
        "My aunt suggested I go by train.",
        "My aunt suggested I should go by train.",
        "My aunt suggested that we went by train.",
        "My aunt suggested that I went by train.",
        "My aunt suggested we went by train.",
        "My aunt suggested I went by train."
      ],
      why: "After \"suggest\", use -ing: suggested going. Or use a full sentence: suggested that we go."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "She promised to don't be late.",
      answers: [
        "She promised not to be late.",
        "She promised to not be late.",
        "She promised that she wouldn't be late.",
        "She promised that she won't be late.",
        "She promised she wouldn't be late.",
        "She promised she won't be late."
      ],
      why: "\"Not\" goes before \"to\": promised not to be late."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "What do you want ___ for dinner? (eat)",
      answers: [
        "to eat"
      ],
      why: "\"Want\" takes \"to\", also in a question."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "Would you mind to help me with this box?",
      answers: [
        "Would you mind helping me with this box?",
        "Do you mind helping me with this box?"
      ],
      why: "\"Mind\" takes -ing: would you mind helping."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "I managed ___ two tickets for the match. (get)",
      answers: [
        "to get"
      ],
      why: "\"Manage\" takes \"to\" + the verb. It was hard, but you did it."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your free time. Say what you enjoy doing, what you want to learn, what you avoid doing, what you plan to do this month, and what you look forward to.",
      min: 5,
      checklist: [
        "\"Enjoy\" and \"avoid\" are followed by -ing",
        "\"Want\" and \"plan\" are followed by \"to\" + the plain verb",
        "\"Look forward to\" is followed by -ing or a thing"
      ],
      model: "I enjoy cooking on Sundays, and my children enjoy eating it. I want to learn to play the flute. I avoid looking at my phone after ten at night. This month we plan to visit my parents in Mysore. I am looking forward to seeing my old school friends there."
    },
    {
      kind: "speak",
      ask: "Answer this interview question aloud: what kind of work do you enjoy, and what do you want to do next? Use enjoy, good at, want to and look forward to.",
      secs: 45,
      checklist: [
        "\"enjoy\" and \"good at\" with -ing",
        "\"want to\" or \"would like to\" with the plain verb",
        "a weak \"to\": tuh, not a strong TOO"
      ],
      model: "I enjoy solving performance problems, and I am good at explaining them to people outside the team. In my next role I want to lead the design of a service from the start. I would also like to mentor junior engineers. I look forward to working on problems at a larger scale."
    }
  ],
  probe: [
    4,
    10,
    29
  ],
  see: [
    "t:try-stop",
    "t:let-make",
    "t:used-to",
    "t:requests",
    "t:purpose",
    "l:verbs-ing-or-to"
  ],
  advPractice: [
    18
  ]
};
