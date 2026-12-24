// Grammar topic "report-verbs". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every way to join one part from each list: for long "fix" answers, so that no right version is refused.
const each = (...lists) => lists.reduce((acc, l) => acc.flatMap(a => l.map(b => a + b)), ['']);

module.exports = {
  v: 2,
  id: "report-verbs",
  name: "Reporting verbs",
  title: "suggest, explain, remind, agree, apologise",
  level: "next",
  needs: [
    "said-told",
    "ing-to"
  ],
  hook: "Verbs like promise, remind and suggest say more than \"said\". Each one has its own pattern: promise to call, remind me to call, suggest calling.",
  use: "For passing on a promise, an offer, advice, an idea, a thank you or a sorry, in one exact word.",
  glance: {
    cols: [
      "Verbs",
      "Pattern",
      "Example"
    ],
    rows: [
      [
        "agree, offer, promise, refuse",
        "to + verb",
        "He *promised to call*."
      ],
      [
        "remind, warn, advise, invite",
        "person + to + verb",
        "She *reminded me to call*."
      ],
      [
        "suggest, recommend",
        "verb + -ing",
        "I *suggested calling* him."
      ],
      [
        "explain, mention",
        "thing + to + person",
        "He *explained it to me*."
      ],
      [
        "tell, inform",
        "person + that",
        "They *informed us that* it was closed."
      ],
      [
        "apologise, thank, insist",
        "small word + -ing",
        "She *apologised for being* late."
      ]
    ]
  },
  steps: [
    {
      name: "Which verb says it better than \"said\"?",
      say: [
        "\"Said\" is always right. But one exact verb can tell people what the words were for: a promise, an offer, a reminder. Learn these eight first."
      ],
      tables: [
        {
          cols: [
            "The exact words",
            "One exact verb"
          ],
          rows: [
            [
              "\"I'll pay you back, I promise.\"",
              "He *promised* to pay me back."
            ],
            [
              "\"Shall I carry it?\"",
              "She *offered* to carry it."
            ],
            [
              "\"All right, I'll come.\"",
              "He *agreed* to come."
            ],
            [
              "\"No, I won't sign.\"",
              "She *refused* to sign."
            ],
            [
              "\"Don't forget your keys.\"",
              "He *reminded* me to take my keys."
            ],
            [
              "\"Be careful, it's hot.\"",
              "She *warned* me that it was hot."
            ],
            [
              "\"Let's go by bus.\"",
              "He *suggested* going by bus."
            ],
            [
              "\"Sorry I shouted.\"",
              "She *apologised* for shouting."
            ]
          ]
        }
      ],
      tip: "Not sure of the pattern? Use \"said\" or \"told me\". They are never wrong if the rest of the sentence is right.",
      to: [
        "said-told"
      ],
      try: [
        {
          q: "\"Shall I wash the dishes?\" Which report is right?",
          options: [
            "He offered to wash the dishes.",
            "He reminded me to wash the dishes.",
            "He refused to wash the dishes."
          ],
          answer: 0,
          why: "\"Shall I\" offers to do something, so the verb is \"offered\"."
        },
        {
          q: "\"Don't forget to lock the gate.\" She ___ me to lock the gate.",
          options: [
            "promised",
            "reminded",
            "invited"
          ],
          answer: 1,
          why: "\"Don't forget\" is a reminder: reminded me to."
        },
        {
          q: "\"Why don't we eat out?\" He ___ eating out.",
          options: [
            "refused",
            "agreed",
            "suggested"
          ],
          answer: 2,
          why: "\"Why don't we\" gives an idea: suggested."
        }
      ]
    },
    {
      name: "Which verbs take \"to\" and no person?",
      say: [
        "After *agree*, *offer*, *promise* and *refuse*, use *to* and the plain verb. The person who speaks is the one who will do it, or will not do it."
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
              "agree",
              "say yes",
              "The landlord *agreed to paint* the walls."
            ],
            [
              "offer",
              "say \"I can do it for you\"",
              "A stranger *offered to push* the car."
            ],
            [
              "promise",
              "say \"I will, for sure\"",
              "My son *promised to study*."
            ],
            [
              "refuse",
              "say no",
              "The driver *refused to use* the meter."
            ]
          ],
          note: "With \"not\": \"He promised not to be late.\" Put \"not\" before \"to\"."
        }
      ],
      not: {
        wrong: "He offered me to carry my bag.",
        right: "He offered to carry my bag."
      },
      to: [
        "ing-to"
      ],
      try: [
        {
          q: "The shop agreed ___ the phone.",
          options: [
            "replacing",
            "to replace"
          ],
          answer: 1,
          why: "\"Agree\" takes \"to\" + the plain verb."
        },
        {
          q: "My neighbour offered ___ me to the airport.",
          options: [
            "to drive",
            "me to drive",
            "driving"
          ],
          answer: 0,
          why: "\"Offer\" takes \"to\" straight away. The neighbour is the one who drives."
        },
        {
          q: "She promised ___ my secret.",
          options: [
            "to don't tell",
            "not to tell"
          ],
          answer: 1,
          why: "\"Not\" goes before \"to\", and the verb is plain."
        }
      ]
    },
    {
      name: "Which verbs need a person before \"to\"?",
      say: [
        "With *remind*, *warn*, *advise*, *invite*, *ask* and *tell*, say the person first, then *to* and the verb. This person is the one who should act. For \"don't\", say *not to*."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Example",
            "The exact words"
          ],
          rows: [
            [
              "remind",
              "She *reminded me to take* my pills.",
              "\"Don't forget your pills.\""
            ],
            [
              "warn",
              "He *warned us not to swim* there.",
              "\"Don't swim there. It's not safe.\""
            ],
            [
              "advise",
              "The doctor *advised her to rest*.",
              "\"You should rest.\""
            ],
            [
              "invite",
              "They *invited us to stay* for lunch.",
              "\"Please stay for lunch.\""
            ],
            [
              "persuade",
              "I *persuaded him to come*.",
              "He said no, and then yes."
            ]
          ]
        }
      ],
      not: {
        wrong: "She reminded to take my pills.",
        right: "She reminded me to take my pills."
      },
      to: [
        "let-make"
      ],
      try: [
        {
          q: "My aunt invited ___ at her house.",
          options: [
            "to stay",
            "us to stay"
          ],
          answer: 1,
          why: "\"Invite\" needs the person before \"to\": invited us to stay."
        },
        {
          q: "The guard warned us ___ near the edge.",
          options: [
            "to not going",
            "not to go"
          ],
          answer: 1,
          why: "\"Not to\" + the plain verb."
        },
        {
          q: "My dentist ___ me to eat less sugar.",
          options: [
            "advised",
            "suggested",
            "promised"
          ],
          answer: 0,
          why: "\"Advise\" takes the person and \"to\". \"Suggest\" does not."
        }
      ]
    },
    {
      name: "How do I use suggest and recommend?",
      say: [
        "Two patterns are safe: *suggest* + *-ing*, or *suggest that* + the person + the plain verb. Never put a person and \"to\" after \"suggest\". If you need \"me to\", use *advise* instead."
      ],
      tables: [
        {
          cols: [
            "Pattern",
            "Example"
          ],
          rows: [
            [
              "suggest + -ing",
              "He *suggested taking* a cab."
            ],
            [
              "suggest (that) + person + verb",
              "He *suggested that we take* a cab."
            ],
            [
              "suggest, recommend + a thing",
              "She *recommended this hotel*."
            ],
            [
              "advise + person + to",
              "He *advised us to take* a cab."
            ]
          ]
        },
        {
          title: "When you got the advice",
          cols: [
            "Not this",
            "But this"
          ],
          rows: [
            [
              "I was suggested to",
              "*I was advised to* see a doctor."
            ],
            [
              "He suggested me",
              "*He suggested that I* see a doctor."
            ]
          ]
        }
      ],
      not: {
        wrong: "She suggested me to buy the blue one.",
        right: "She suggested that I buy the blue one."
      },
      try: [
        {
          q: "The waiter recommended ___ the fish.",
          options: [
            "to try",
            "trying",
            "try"
          ],
          answer: 1,
          why: "\"Recommend\" works like \"suggest\": use -ing."
        },
        {
          q: "My cousin suggested that we ___ early.",
          options: [
            "book",
            "to book"
          ],
          answer: 0,
          why: "After \"that we\", the verb has no \"to\"."
        },
        {
          q: "I was ___ to drink more water.",
          options: [
            "suggested",
            "advised"
          ],
          answer: 1,
          why: "\"Suggest\" cannot be used like this. \"I was advised to\" is right."
        }
      ]
    },
    {
      name: "Is it \"explain me\" or \"explain to me\"?",
      say: [
        "Say *explain it to me*: the thing first, then *to* and the person. If the thing is long, \"to me\" comes first: *explain to me how it works*. *Mention* and *describe* take the thing directly, with no \"about\"."
      ],
      tables: [
        {
          cols: [
            "Short thing",
            "Long thing"
          ],
          rows: [
            [
              "Can you *explain this to me*?",
              "Can you *explain to me how this works*?"
            ],
            [
              "She *described the man to them*.",
              "She *described to them what she saw*."
            ],
            [
              "He *mentioned it to me*.",
              "He *mentioned to me that he was moving*."
            ]
          ]
        },
        {
          title: "about, or no \"about\"?",
          cols: [
            "No \"about\"",
            "With \"about\""
          ],
          rows: [
            [
              "He *mentioned the price*.",
              "He *talked about the price*."
            ],
            [
              "She *described the house*.",
              "She *told me about the house*."
            ],
            [
              "We *discussed the plan*.",
              "We *spoke about the plan*."
            ]
          ]
        }
      ],
      not: {
        wrong: "He explained me the game.",
        right: "He explained the game to me."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "She explained ___.",
          options: [
            "me the problem",
            "the problem to me"
          ],
          answer: 1,
          why: "The thing first, then \"to\" and the person."
        },
        {
          q: "Did he mention ___?",
          options: [
            "about the money",
            "the money"
          ],
          answer: 1,
          why: "\"Mention\" takes the thing directly."
        },
        {
          q: "Please explain ___ why you were late.",
          options: [
            "to me",
            "me"
          ],
          answer: 0,
          why: "\"Explain\" always needs \"to\" before the person."
        }
      ]
    },
    {
      name: "Who comes before \"that\"?",
      say: [
        "Some verbs need a person before \"that\", like *tell*. Others go straight to \"that\", like *say*. If a verb of the second kind has a person, the person takes *to*."
      ],
      tables: [
        {
          cols: [
            "No person needed",
            "A person is needed"
          ],
          rows: [
            [
              "He *said that* it was free.",
              "He *told me that* it was free."
            ],
            [
              "She *mentioned that* she was ill.",
              "She *informed them that* she was ill."
            ],
            [
              "They *confirmed that* it was open.",
              "They *assured us that* it was open."
            ],
            [
              "He *explained that* the bus was late.",
              "He *reminded me that* the bus was late."
            ]
          ],
          note: "Inform = tell, but formal. Assure = tell someone not to worry about it."
        }
      ],
      not: {
        wrong: "The bank informed that my card was ready.",
        right: "The bank informed me that my card was ready."
      },
      try: [
        {
          q: "The school ___ us that Monday was a holiday.",
          options: [
            "informed",
            "mentioned",
            "confirmed"
          ],
          answer: 0,
          why: "\"Us\" comes right after the verb, so you need a verb that takes a person: informed."
        },
        {
          q: "The hotel confirmed ___ our room was ready.",
          options: [
            "us that",
            "that"
          ],
          answer: 1,
          why: "\"Confirm\" goes straight to \"that\". With a person, say \"confirmed to us that\"."
        },
        {
          q: "The nurse assured ___ that it was not serious.",
          options: [
            "to him",
            "him"
          ],
          answer: 1,
          why: "\"Assure\" takes the person straight after it, with no \"to\"."
        }
      ]
    },
    {
      name: "Is it apologise for, thank for or insist on?",
      say: [
        "Some verbs carry a small word. Learn the two together. If an action follows the small word, it takes *-ing*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "apologise (to someone) for",
              "He *apologised for breaking* the cup."
            ],
            [
              "thank someone for",
              "I *thanked her for waiting*."
            ],
            [
              "insist on",
              "She *insisted on paying*."
            ],
            [
              "complain (to someone) about",
              "They *complained about the noise*."
            ],
            [
              "congratulate someone on",
              "We *congratulated him on passing* the exam."
            ],
            [
              "blame someone for",
              "He *blamed me for losing* it."
            ]
          ]
        }
      ],
      not: {
        wrong: "My uncle insisted to pay the bill.",
        right: "My uncle insisted on paying the bill."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "I thanked the driver ___ for me.",
          options: [
            "to wait",
            "for waiting",
            "for wait"
          ],
          answer: 1,
          why: "\"Thank someone for\", and then -ing."
        },
        {
          q: "We ___ about the cold food.",
          options: [
            "complained",
            "apologised",
            "insisted"
          ],
          answer: 0,
          why: "\"About\" goes with \"complain\". You apologise for something and insist on something."
        },
        {
          q: "She apologised ___ my birthday.",
          options: [
            "to forget",
            "for forgetting"
          ],
          answer: 1,
          why: "\"Apologise for\" + -ing."
        }
      ]
    },
    {
      name: "deny or refuse?",
      say: [
        "*Refuse to* means \"I will not do it\". *Deny* means \"I did not do it\" or \"it is not true\", and it takes *-ing* or *that*. *Admit* is the opposite of \"deny\": \"Yes, I did it\"."
      ],
      tables: [
        {
          cols: [
            "Exact words",
            "Report"
          ],
          rows: [
            [
              "\"I won't pay.\"",
              "He *refused to pay*."
            ],
            [
              "\"I didn't take it.\"",
              "He *denied taking* it."
            ],
            [
              "\"It isn't true that I'm leaving.\"",
              "She *denied that* she was leaving."
            ],
            [
              "\"Yes, I broke it.\"",
              "He *admitted breaking* it."
            ]
          ]
        }
      ],
      not: {
        wrong: "The shop denied to change the shirt.",
        right: "The shop refused to change the shirt."
      },
      try: [
        {
          q: "He ___ to answer my question.",
          options: [
            "denied",
            "refused"
          ],
          answer: 1,
          why: "\"I will not answer\" is \"refused to answer\". \"Deny\" never takes \"to\" + a verb."
        },
        {
          q: "\"I didn't eat your cake!\" She ___ eating it.",
          options: [
            "denied",
            "refused",
            "admitted"
          ],
          answer: 0,
          why: "She says that it is not true: denied + -ing."
        },
        {
          q: "The boy admitted ___ the window.",
          options: [
            "to break",
            "breaking"
          ],
          answer: 1,
          why: "\"Admit\" takes -ing here: admitted breaking."
        }
      ]
    },
    {
      name: "How do I say no and ask with these verbs?",
      say: [
        "Use *didn't* and *did* with the first verb. The pattern after it does not change. If the second action is the \"no\", put *not* before \"to\" or before the -ing word."
      ],
      tables: [
        {
          cols: [
            "Question",
            "No"
          ],
          rows: [
            [
              "*Did he agree to come*?",
              "He *didn't agree to* come."
            ],
            [
              "*Did you remind her to call*?",
              "I *didn't remind her to* call."
            ],
            [
              "What *do you suggest*?",
              "I *don't suggest going* today."
            ],
            [
              "Can you *recommend a good dentist*?",
              "I *can't recommend* this place."
            ]
          ]
        },
        {
          title: "The second action is the \"no\"",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "agree, promise + not to",
              "We *agreed not to argue*."
            ],
            [
              "remind, warn + person + not to",
              "He *warned me not to drive*."
            ],
            [
              "suggest + not + -ing",
              "She *suggested not going*."
            ]
          ]
        }
      ],
      not: {
        wrong: "What you suggest?",
        right: "What do you suggest?"
      },
      try: [
        {
          q: "Did she promise ___ you?",
          options: [
            "to help",
            "helping",
            "helped"
          ],
          answer: 0,
          why: "The pattern is the same in a question: promise to help."
        },
        {
          q: "We agreed ___ about money.",
          options: [
            "to don't talk",
            "not to talk"
          ],
          answer: 1,
          why: "\"Not\" goes before \"to\"."
        },
        {
          q: "Which one means \"She said: let's not go\"?",
          options: [
            "She didn't suggest going.",
            "She suggested not going."
          ],
          answer: 1,
          why: "Her idea was \"no\". In \"She didn't suggest going\", she said nothing about it."
        }
      ]
    }
  ],
  daily: [
    {
      name: "With family",
      ex: [
        "He promised to be home by nine.",
        "I reminded her to take her medicine.",
        "She offered to pick up the kids.",
        "We agreed not to talk about it."
      ]
    },
    {
      name: "In shops and restaurants",
      ex: [
        "What do you recommend?",
        "They refused to give me a refund.",
        "Could you explain this charge to me?",
        "I'd like to complain about the service."
      ]
    },
    {
      name: "With friends",
      ex: [
        "Thanks for inviting us.",
        "He insisted on paying for everyone.",
        "I suggest leaving before the rain.",
        "She apologised for being late."
      ]
    },
    {
      name: "At work",
      ex: [
        "She agreed to move the meeting.",
        "He mentioned it to me this morning.",
        "They confirmed that the date was fine.",
        "I apologise for the late reply."
      ]
    }
  ],
  talk: {
    title: "A short talk: the broken washing machine",
    lines: [
      [
        "Divya",
        "Did you call the shop about the washing machine?"
      ],
      [
        "Imran",
        "Yes. I *complained about* the noise, and they *apologised for* the trouble."
      ],
      [
        "Divya",
        "Did they *agree to replace* it?"
      ],
      [
        "Imran",
        "No, they *refused to replace* it. They *offered to repair* it."
      ],
      [
        "Divya",
        "I *suggest asking* for the manager."
      ],
      [
        "Imran",
        "I did. The manager *explained to me that* it needs only one new part."
      ],
      [
        "Divya",
        "And when are they coming?"
      ],
      [
        "Imran",
        "They *promised to come* tomorrow. *Remind me to stay* at home!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A meeting summary or minutes",
        r: "\"said\" is always right, but it tells the reader nothing more. A sharper verb shows what the words were for: agreed, confirmed, promised, refused.",
        ex: [
          "\"Yes, it is done.\" He confirmed that it was done.",
          "The vendor agreed to reduce the price.",
          "It was agreed that QA would own the test plan."
        ]
      },
      {
        name: "Passing on a reminder, a warning or advice",
        r: "Use remind, warn, advise or ask + person + \"to\" + verb.",
        ex: [
          "\"Do not forget the invoice.\" She reminded me to send the invoice.",
          "She warned us not to click the link."
        ]
      },
      {
        name: "Passing on an idea",
        r: "Use suggest, recommend or propose + -ing, or + \"that\" + person + plain verb. Never a person + \"to\".",
        ex: [
          "He suggested restarting the router.",
          "I suggested that we move the demo."
        ]
      },
      {
        name: "Reporting thanks, an apology or a complaint",
        r: "The verb brings its own small word, and -ing follows: apologise for, thank someone for, complain about.",
        ex: [
          "She apologised for joining late.",
          "He thanked the team for staying back."
        ]
      },
      {
        name: "Your own ask or offer in an email",
        r: "The same patterns work with \"I\": I suggest + -ing, I recommend that we, I apologise for, I can confirm that.",
        ex: [
          "I suggest moving the call to Thursday.",
          "I recommend that we take a backup first.",
          "I apologise for the late reply.",
          "I can confirm that the payment has cleared."
        ]
      }
    ],
    no: [
      {
        name: "The plain report, with said, told or asked",
        ex: "He said that the build was ready.",
        t: "said-told"
      },
      {
        name: "Saying what you want from someone",
        ex: "I want you to review this today.",
        t: "let-make"
      },
      {
        name: "Asking the person directly and politely",
        ex: "Could you send me the logs?",
        t: "requests"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "reporting verb",
      when: "person",
      small: "to, for",
      what: "the words"
    },
    frames: [
      {
        tab: "agreed",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "agreed"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "extend the deadline"
          ]
        ],
        end: ".",
        say: "She agreed to extend the deadline.",
        note: "agree, offer, promise, refuse: \"to\" and the plain verb, with no person."
      },
      {
        tab: "reminded",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "reminded"
          ],
          [
            "when",
            "me"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "extend the deadline"
          ]
        ],
        end: ".",
        say: "She reminded me to extend the deadline.",
        note: "remind, ask, tell, advise, warn: the person comes in before \"to\"."
      },
      {
        tab: "suggested",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "suggested"
          ],
          [
            "what",
            "extending the deadline"
          ]
        ],
        end: ".",
        say: "She suggested extending the deadline.",
        note: "suggest, recommend, admit, deny: \"to\" goes away and the verb takes -ing. Never \"suggested me to\"."
      },
      {
        tab: "apologised",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "apologised"
          ],
          [
            "small",
            "for"
          ],
          [
            "what",
            "extending the deadline"
          ]
        ],
        end: ".",
        say: "She apologised for extending the deadline.",
        note: "Some verbs bring a small word, and -ing follows it: apologise for, insist on, thank you for."
      },
      {
        tab: "explained",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "explained"
          ],
          [
            "what",
            "the delay"
          ],
          [
            "small",
            "to"
          ],
          [
            "when",
            "me"
          ]
        ],
        end: ".",
        say: "She explained the delay to me.",
        note: "explain, mention, describe: the thing first, then \"to\" and the person. Many say \"explained me\"."
      }
    ]
  },
  form: [
    [
      "agree, offer, promise, refuse, threaten",
      "to + plain verb",
      "She agreed to extend the deadline."
    ],
    [
      "ask, tell, remind, advise, warn, invite, encourage, persuade",
      "person + (not) to + plain verb",
      "He reminded me to renew the licence."
    ],
    [
      "suggest, recommend, propose, admit, deny, mention",
      "-ing",
      "She suggested moving the demo."
    ],
    [
      "suggest, recommend, propose, insist",
      "that + person + plain verb",
      "I suggested that we wait."
    ],
    [
      "apologise for, insist on, object to, complain about",
      "small word + -ing",
      "He apologised for missing the call."
    ],
    [
      "thank, congratulate, blame, accuse",
      "person + for / on / for / of + -ing",
      "They thanked us for staying late."
    ],
    [
      "say, explain, mention, confirm, admit, deny, agree, complain",
      "that + sentence",
      "She confirmed that the payment had cleared."
    ],
    [
      "tell, inform, assure, remind, notify, convince",
      "person + that + sentence",
      "He informed us that the office was closed."
    ],
    [
      "explain, describe, mention, suggest, recommend, report",
      "thing + to + person",
      "She explained the delay to the client."
    ],
    [
      "ask, explain, confirm, check",
      "if / whether / question word + normal order",
      "He explained why the build had failed."
    ],
    [
      "in minutes",
      "It was agreed that ...; We were asked to ...",
      "It was agreed that QA would own the test plan."
    ]
  ],
  rules: [
    {
      r: "Some verbs carry a judgement. \"claim\" shows doubt, \"admit\" shows a fault, \"complain\" shows annoyance. In a neutral summary, prefer said, confirmed, explained, noted and asked.",
      ex: [
        "The vendor said the invoice had been paid. (neutral)",
        "The vendor claimed the invoice had been paid. (you doubt it)",
        "She admitted that the test had been skipped. (a fault)"
      ],
      more: true
    },
    {
      r: "In minutes, the passive keeps names out: \"It was agreed that\", \"It was decided to\", \"We were asked to\". Only a verb that takes a person can follow \"We were\".",
      ex: [
        "It was agreed that QA would own the test plan.",
        "We were asked to share the logs by Friday.",
        "It was suggested that we move the release."
      ],
      not: "We were suggested to move the release.",
      more: true
    },
    {
      r: "\"remind someone about\" a thing ahead, \"remind someone of\" a memory. \"warn someone about\" a danger, \"warn someone against\" doing something.",
      ex: [
        "Please remind me about the 4 p.m. call.",
        "This bug reminds me of the one in March.",
        "She warned us against deploying on a Friday."
      ],
      more: true
    },
    {
      r: "\"recommend\" + person + \"to\" is heard in British English, and \"advise\" with no person takes -ing. \"recommend that you\" is safe everywhere.",
      ex: [
        "We recommend that you update the app.",
        "We advise updating the app before Friday."
      ],
      more: true
    },
    {
      r: "After \"suggest that he\" or \"recommend that she\", careful writing keeps the verb plain, with no -s. British speakers also say \"should\". In everyday talk, \"that he goes\" is common.",
      ex: [
        "I suggest that he go today.",
        "I suggest that he should go today."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "suggest or advise?",
      cols: [
        "suggest, recommend, propose",
        "advise, tell, ask, encourage"
      ],
      rows: [
        [
          "He suggested that I apply.",
          "He advised me to apply.",
          "No person + \"to\" after \"suggest\". After \"advise\", the person comes first."
        ],
        [
          "She suggested restarting it.",
          "She told me to restart it.",
          "An idea, against an instruction."
        ],
        [
          "I recommend taking a backup.",
          "I advise you to take a backup.",
          "-ing with no person, against person + \"to\"."
        ],
        [
          "It was suggested that we wait.",
          "We were advised to wait.",
          "In the passive too, only the second group can start with a person."
        ]
      ],
      tip: "Do you need \"me to\"? Then change the verb: advise, tell, ask, encourage or remind."
    }
  ],
  say: [
    {
      r: "Most two-part reporting verbs are strong on the second part: suh-JEST, ik-SPLAYN, ri-MYND, kuhn-FURM, uh-GREE, ri-FYOOZ, di-NY, in-SIST.",
      ex: [
        "I suggest we wait.",
        "Can you confirm the date?",
        "She refused to sign."
      ]
    },
    {
      r: "Three common ones are strong on the first part: PROM-is, OF-uh, MEN-shuhn. \"apologise\" is uh-POL-uh-jyz, and \"recommend\" is strong at the end: re-kuh-MEND.",
      ex: [
        "He promised to call.",
        "She offered to help.",
        "I apologise for the delay.",
        "I recommend waiting."
      ]
    },
    {
      r: "The -ed is \"id\" after t or d: suggested, reminded, admitted, insisted, recommended. Elsewhere it adds no part: explained, confirmed, agreed, promised.",
      ex: [
        "She suggested moving it.",
        "He confirmed the date.",
        "They agreed to wait."
      ]
    },
    {
      r: "The small word after the verb is weak: \"to\" is tuh, \"for\" is fuh, \"that\" is dhuht. The stress stays on the verb and the news.",
      ex: [
        "He agreed to extend it.",
        "She apologised for the delay.",
        "They confirmed that it was live."
      ]
    }
  ],
  traps: [
    {
      wrong: "Please explain me this form.",
      right: "Please explain this form to me.",
      note: "After \"explain\", the person needs \"to\". (Step 5)",
      habit: true
    },
    {
      wrong: "He suggested me to take the train.",
      right: "He suggested that I take the train.",
      note: "No person + \"to\" after \"suggest\". \"He suggested taking the train\" is right too. (Step 4)",
      habit: true
    },
    {
      wrong: "I was suggested to see a doctor.",
      right: "I was advised to see a doctor.",
      note: "\"Suggest\" cannot take a person, so \"I was suggested\" does not work. (Step 4)",
      habit: true
    },
    {
      wrong: "The school informed that Friday is a holiday.",
      right: "The school informed us that Friday is a holiday.",
      note: "\"Inform\" needs a person, like \"tell\". (Step 6)",
      habit: true
    },
    {
      wrong: "The taxi driver denied to come here.",
      right: "The taxi driver refused to come here.",
      note: "To say no to doing something is \"refuse to\". \"Deny\" means \"say it is not true\". (Step 8)",
      habit: true
    },
    {
      wrong: "She mentioned about her new flat.",
      right: "She mentioned her new flat.",
      note: "\"Mention\", \"describe\" and \"discuss\" take the thing directly, with no \"about\". (Step 5)",
      habit: true
    },
    {
      wrong: "He insisted to drop me home.",
      right: "He insisted on dropping me home.",
      note: "\"Insist\" carries \"on\", and then -ing. (Step 7)"
    },
    {
      wrong: "She reminded to buy milk.",
      right: "She reminded me to buy milk.",
      note: "\"Remind\" needs the person. (Step 3)"
    },
    {
      wrong: "Please suggest.",
      right: "What would you suggest?",
      note: "\"suggest\" needs a thing after it. As a closing line, write \"What would you suggest?\" or \"Please advise\", which is standard, if short.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      q: "\"I will send it by six, for sure.\" He ___ to send it by six.",
      options: [
        "promised",
        "suggested",
        "denied"
      ],
      answer: 0,
      why: "\"For sure\" makes it a promise, and \"promise\" takes \"to\" + verb. \"suggest\" and \"deny\" take -ing.",
      step: 1
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "She apologised ___ missing my call.",
      answers: [
        "for"
      ],
      why: "\"Apologise\" carries \"for\", and the -ing form follows it."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Can you explain me how the meter works?",
      answers: [
        "Can you explain to me how the meter works?",
        "Can you explain how the meter works?",
        "Can you explain how the meter works to me?",
        "Can you tell me how the meter works?",
        "Can you show me how the meter works?"
      ],
      why: "After \"explain\", the person needs \"to\", or is left out. \"Tell me\" and \"show me\" take the person at once."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "he",
        "reminded",
        "me",
        "to",
        "renew",
        "my",
        "passport"
      ],
      answers: [
        "He reminded me to renew my passport."
      ],
      why: "Remind + the person + \"to\" + the verb."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "My brother ___ eating the last sweet. \"It wasn't me,\" he said.",
      options: [
        "denied",
        "refused",
        "apologised"
      ],
      answer: 0,
      why: "He said that it was not true: denied + -ing. \"Refused\" takes \"to\", and \"apologised\" needs \"for\"."
    },
    {
      t: "place",
      stage: 2,
      step: 6,
      words: [
        "The",
        "bank",
        "informed",
        "that",
        "my",
        "new",
        "card",
        "was",
        "ready."
      ],
      gap: 3,
      word: "me",
      options: [
        "me",
        "to me",
        "for me"
      ],
      why: "\"Inform\" needs a person right after it, with no small word before the person: informed me that."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My friend suggested me to try yoga.",
      answers: [
        "My friend suggested that I try yoga.",
        "My friend suggested that I should try yoga.",
        "My friend suggested I try yoga.",
        "My friend suggested I should try yoga.",
        "My friend recommended that I try yoga.",
        "My friend recommended that I should try yoga.",
        "My friend recommended I try yoga.",
        "My friend recommended I should try yoga.",
        "My friend suggested trying yoga.",
        "My friend recommended trying yoga.",
        "My friend suggested yoga to me.",
        "My friend suggested yoga.",
        "My friend recommended yoga to me.",
        "My friend recommended yoga.",
        "My friend advised me to try yoga.",
        "My friend encouraged me to try yoga.",
        "My friend told me to try yoga.",
        "My friend asked me to try yoga."
      ],
      why: "No person + \"to\" after \"suggest\". Say \"suggested that I try\", or change the verb: advised me to try."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "The landlord agreed ___ the rent a little. (reduce)",
      answers: [
        "to reduce"
      ],
      why: "After \"agree\" comes \"to\" + the plain verb."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "\"Be careful: the water is deep.\" She ___ us not to swim there.",
      options: [
        "warned",
        "explained",
        "insisted"
      ],
      answer: 0,
      why: "Warn + the person + \"not to\". \"Explain\" and \"insist\" cannot take a person right after them."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I asked him twice, but he denied to lower the price.",
      answers: [
        "I asked him twice, but he refused to lower the price.",
        "I asked him twice, but he declined to lower the price.",
        "I asked him twice, but he would not lower the price.",
        "I asked him twice, but he did not agree to lower the price.",
        "I asked him twice, but he would not agree to lower the price.",
        "I asked him twice, but he did not want to lower the price."
      ],
      why: "To say no to doing something is \"refuse\", and it takes \"to\". \"Deny\" never takes \"to\" + a verb."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "she",
        "thanked",
        "us",
        "for",
        "coming",
        "so",
        "early"
      ],
      answers: [
        "She thanked us for coming so early.",
        "So she thanked us for coming early."
      ],
      why: "Thank + the person + \"for\" + -ing."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "She told that the food was cold and insisted to see the manager.",
      answers: [
        "She said that the food was cold and insisted on seeing the manager.",
        "She said the food was cold and insisted on seeing the manager.",
        "She told me that the food was cold and insisted on seeing the manager.",
        "She told me the food was cold and insisted on seeing the manager.",
        "She complained that the food was cold and insisted on seeing the manager.",
        "She complained the food was cold and insisted on seeing the manager.",
        "She told us that the food was cold and insisted on seeing the manager.",
        "She told us the food was cold and insisted on seeing the manager.",
        "She told him that the food was cold and insisted on seeing the manager.",
        "She told him the food was cold and insisted on seeing the manager.",
        "She told her that the food was cold and insisted on seeing the manager.",
        "She told her the food was cold and insisted on seeing the manager.",
        "She told them that the food was cold and insisted on seeing the manager.",
        "She told them the food was cold and insisted on seeing the manager.",
        "She told the waiter that the food was cold and insisted on seeing the manager.",
        "She told the waiter the food was cold and insisted on seeing the manager."
      ],
      why: "\"Told\" needs a person, so say \"said that\" or \"told me that\". \"Insist\" carries \"on\", and -ing follows."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "\"Shall I take the night shift?\"",
        "\"Don't forget to send the invoice.\"",
        "\"Yes, the payment has cleared.\"",
        "\"I did not delete the logs.\"",
        "\"Sorry I missed the call.\""
      ],
      right: [
        "She offered to take it.",
        "She reminded me to send it.",
        "She confirmed that it had cleared.",
        "She denied deleting them.",
        "She apologised for missing it."
      ],
      why: "The verb names what the words did: an offer, a reminder, a yes, a \"not me\", a sorry. Each verb then takes its own pattern.",
      step: 1
    },
    {
      t: "choose",
      stage: 1,
      q: "A summary says: \"The vendor claimed that the invoice had been paid.\" What does the writer signal?",
      options: [
        "Doubt about the payment",
        "Proof of the payment",
        "Thanks for the payment"
      ],
      answer: 0,
      why: "\"claim\" reports the words and adds doubt. If you believe the vendor, write \"said\" or \"confirmed\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"She suggested that I sell the car.\" Who would sell it?",
      options: [
        "She would",
        "I would",
        "Nobody yet knows"
      ],
      answer: 1,
      why: "After \"suggested that\", the next word is the person who acts: I."
    },
    {
      t: "choose",
      stage: 1,
      q: "The screen shows: \"Access denied.\" What does \"deny\" mean here?",
      options: [
        "Say it is not true",
        "Refuse to give",
        "Say sorry"
      ],
      answer: 1,
      why: "\"deny\" + a thing means refuse to give it: deny access, deny a request. \"deny\" + -ing means say it is not true.",
      step: 8
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I suggest that he ___ a doctor today. (see)",
      answers: [
        "see",
        "should see",
        "sees"
      ],
      why: "After \"suggest that\", the plain verb is best: that he see. \"Should see\" is British, and \"sees\" is common in everyday talk."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "He mentioned about the wedding and described about the hall.",
      answers: [
        "He mentioned the wedding and described the hall.",
        "He talked about the wedding and described the hall.",
        "He spoke about the wedding and described the hall.",
        "He told me about the wedding and described the hall.",
        "He told us about the wedding and described the hall."
      ],
      why: "\"Mention\" and \"describe\" take the thing directly. \"About\" belongs to \"talk about\" and \"tell me about\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "I was suggested to join a gym.",
      answers: [
        "I was advised to join a gym.",
        "I was told to join a gym.",
        "I was asked to join a gym.",
        "I was encouraged to join a gym.",
        "It was suggested that I join a gym.",
        "It was suggested that I should join a gym.",
        "Someone suggested that I join a gym.",
        "Someone suggested that I should join a gym.",
        "Someone suggested I join a gym.",
        "Someone suggested I should join a gym.",
        "They suggested that I join a gym.",
        "They suggested that I should join a gym.",
        "They suggested I join a gym.",
        "They suggested I should join a gym.",
        "Someone suggested joining a gym.",
        "They suggested joining a gym."
      ],
      why: "\"Suggest\" takes no person, so \"I was suggested\" does not work. Use \"I was advised to\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "can",
        "you",
        "explain",
        "to",
        "me",
        "why",
        "the",
        "price",
        "changed"
      ],
      end: "?",
      answers: [
        "Can you explain to me why the price changed?"
      ],
      also: [
        "Can you explain why the price changed to me?"
      ],
      why: "A long thing goes last, so \"to me\" comes straight after \"explain\". Never \"explain me why\"."
    },
    {
      t: "dictate",
      stage: 2,
      step: 4,
      say: "She suggested moving the party to Sunday.",
      why: "Suggest + -ing, with no person. Listen for the stress: suh-JES-tid."
    },
    {
      t: "say",
      stage: 2,
      step: 1,
      text: "He suggested waiting, she agreed to drive, and I confirmed the time."
    },
    {
      t: "choose",
      stage: 2,
      q: "It was ___ that QA would own the test plan.",
      options: [
        "agreed",
        "told",
        "reminded"
      ],
      answer: 0,
      why: "\"It was agreed that\" is right. \"tell\" and \"remind\" need a person, so they start with the person: We were told that."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "One line for the meeting summary. In the call Meera said: \"Why don't we move the release to Monday?\"",
      plain: "Meera suggested us to move the release to Monday.",
      answers: [
        "Meera suggested moving the release to Monday.",
        "Meera suggested that we move the release to Monday.",
        "Meera proposed moving the release to Monday.",
        "Meera recommended that we move the release to Monday."
      ],
      need: [
        {
          label: "suggested + -ing, or suggested that we + verb",
          re: "\\b(suggested|suggests|proposed|proposes|recommended|recommends) (that )?(we|the team|everyone|the release) (should |could |be )?[a-z]+|\\b(suggested|proposed|recommended) monday|\\b(suggested|suggests|proposed|proposes|recommended|recommends) (not )?[a-z]+ing\\b|\\b(suggested|proposed|recommended) (a|the) (move|delay|shift|change|new date|monday)|\\bproposed to [a-z]+|\\bit was (suggested|proposed) that"
        },
        {
          label: "Keep the plan: the release, Monday",
          any: [
            "monday"
          ]
        }
      ],
      avoid: [
        {
          label: "No person + \"to\" after \"suggest\"",
          any: [
            "suggested us",
            "suggested me",
            "suggested them",
            "suggest us",
            "suggested to move",
            "suggested to shift",
            "suggested to postpone",
            "suggested the team to",
            "said us",
            "told to move"
          ]
        }
      ],
      bad: [
        "Meera suggested us to move the release to Monday.",
        "Meera suggested to move the release to Monday.",
        "Meera said us to move the release to Monday."
      ],
      why: "A suggestion is reported with \"suggested\" + -ing, or \"suggested that we\" + plain verb. There is never a person + \"to\" after it.",
      step: 4
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An email to a senior colleague in Berlin. You need her to take you through the deployment steps.",
      plain: "Please explain me the deployment steps.",
      answers: [
        "Could you explain the deployment steps to me?",
        "Could you please explain the deployment steps to me?",
        "Could you walk me through the deployment steps?",
        "Can you explain to me how the deployment works?"
      ],
      need: [
        {
          label: "\"explain\" + the thing + \"to me\", or a verb that takes \"me\" at once",
          re: "\\bexplain(ing)? (to me|to us|the|how|what|these|those|each|your|our|this|that)\\b|\\b(walk|take|talk|guide|walking|taking|talking|guiding) (me|us) through\\b|\\b(tell|show|teach|brief|telling|showing|teaching|briefing) (me|us)\\b|\\b(go|going) (through|over) the\\b"
        }
      ],
      avoid: [
        {
          label: "After \"explain\", the person needs \"to\"",
          any: [
            "explain me",
            "explain us",
            "explained me",
            "explaining me"
          ]
        }
      ],
      bad: [
        "Please explain me the deployment steps.",
        "Kindly explain me the steps of deployment.",
        "Explain me."
      ],
      why: "\"explain\" takes the thing, then \"to me\". A \"Could you\" question also sounds better to a senior colleague than \"Please explain\".",
      step: 5
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "The shop informed that the bag was sold, and denied to return my money.",
      answers: [
        "The shop informed me that the bag was sold, and refused to return my money.",
        "The shop informed me that the bag was sold, and declined to return my money.",
        "The shop informed me that the bag was sold, but refused to return my money.",
        "The shop informed me that the bag was sold, but declined to return my money.",
        "The shop informed me that the bag was sold and refused to return my money.",
        "The shop informed me that the bag was sold and declined to return my money.",
        "The shop informed me that the bag was sold but refused to return my money.",
        "The shop informed me that the bag was sold but declined to return my money.",
        "The shop informed me that the bag had been sold, and refused to return my money.",
        "The shop informed me that the bag had been sold, and declined to return my money.",
        "The shop informed me that the bag had been sold, but refused to return my money.",
        "The shop informed me that the bag had been sold, but declined to return my money.",
        "The shop informed me that the bag had been sold and refused to return my money.",
        "The shop informed me that the bag had been sold and declined to return my money.",
        "The shop informed me that the bag had been sold but refused to return my money.",
        "The shop informed me that the bag had been sold but declined to return my money.",
        "The shop informed me the bag was sold, and refused to return my money.",
        "The shop informed me the bag was sold, and declined to return my money.",
        "The shop informed me the bag was sold, but refused to return my money.",
        "The shop informed me the bag was sold, but declined to return my money.",
        "The shop informed me the bag was sold and refused to return my money.",
        "The shop informed me the bag was sold and declined to return my money.",
        "The shop informed me the bag was sold but refused to return my money.",
        "The shop informed me the bag was sold but declined to return my money.",
        "The shop informed me the bag had been sold, and refused to return my money.",
        "The shop informed me the bag had been sold, and declined to return my money.",
        "The shop informed me the bag had been sold, but refused to return my money.",
        "The shop informed me the bag had been sold, but declined to return my money.",
        "The shop informed me the bag had been sold and refused to return my money.",
        "The shop informed me the bag had been sold and declined to return my money.",
        "The shop informed me the bag had been sold but refused to return my money.",
        "The shop informed me the bag had been sold but declined to return my money.",
        "The shop told me that the bag was sold, and refused to return my money.",
        "The shop told me that the bag was sold, and declined to return my money.",
        "The shop told me that the bag was sold, but refused to return my money.",
        "The shop told me that the bag was sold, but declined to return my money.",
        "The shop told me that the bag was sold and refused to return my money.",
        "The shop told me that the bag was sold and declined to return my money.",
        "The shop told me that the bag was sold but refused to return my money.",
        "The shop told me that the bag was sold but declined to return my money.",
        "The shop told me that the bag had been sold, and refused to return my money.",
        "The shop told me that the bag had been sold, and declined to return my money.",
        "The shop told me that the bag had been sold, but refused to return my money.",
        "The shop told me that the bag had been sold, but declined to return my money.",
        "The shop told me that the bag had been sold and refused to return my money.",
        "The shop told me that the bag had been sold and declined to return my money.",
        "The shop told me that the bag had been sold but refused to return my money.",
        "The shop told me that the bag had been sold but declined to return my money.",
        "The shop told me the bag was sold, and refused to return my money.",
        "The shop told me the bag was sold, and declined to return my money.",
        "The shop told me the bag was sold, but refused to return my money.",
        "The shop told me the bag was sold, but declined to return my money.",
        "The shop told me the bag was sold and refused to return my money.",
        "The shop told me the bag was sold and declined to return my money.",
        "The shop told me the bag was sold but refused to return my money.",
        "The shop told me the bag was sold but declined to return my money.",
        "The shop told me the bag had been sold, and refused to return my money.",
        "The shop told me the bag had been sold, and declined to return my money.",
        "The shop told me the bag had been sold, but refused to return my money.",
        "The shop told me the bag had been sold, but declined to return my money.",
        "The shop told me the bag had been sold and refused to return my money.",
        "The shop told me the bag had been sold and declined to return my money.",
        "The shop told me the bag had been sold but refused to return my money.",
        "The shop told me the bag had been sold but declined to return my money.",
        "The shop said that the bag was sold, and refused to return my money.",
        "The shop said that the bag was sold, and declined to return my money.",
        "The shop said that the bag was sold, but refused to return my money.",
        "The shop said that the bag was sold, but declined to return my money.",
        "The shop said that the bag was sold and refused to return my money.",
        "The shop said that the bag was sold and declined to return my money.",
        "The shop said that the bag was sold but refused to return my money.",
        "The shop said that the bag was sold but declined to return my money.",
        "The shop said that the bag had been sold, and refused to return my money.",
        "The shop said that the bag had been sold, and declined to return my money.",
        "The shop said that the bag had been sold, but refused to return my money.",
        "The shop said that the bag had been sold, but declined to return my money.",
        "The shop said that the bag had been sold and refused to return my money.",
        "The shop said that the bag had been sold and declined to return my money.",
        "The shop said that the bag had been sold but refused to return my money.",
        "The shop said that the bag had been sold but declined to return my money.",
        "The shop said the bag was sold, and refused to return my money.",
        "The shop said the bag was sold, and declined to return my money.",
        "The shop said the bag was sold, but refused to return my money.",
        "The shop said the bag was sold, but declined to return my money.",
        "The shop said the bag was sold and refused to return my money.",
        "The shop said the bag was sold and declined to return my money.",
        "The shop said the bag was sold but refused to return my money.",
        "The shop said the bag was sold but declined to return my money.",
        "The shop said the bag had been sold, and refused to return my money.",
        "The shop said the bag had been sold, and declined to return my money.",
        "The shop said the bag had been sold, but refused to return my money.",
        "The shop said the bag had been sold, but declined to return my money.",
        "The shop said the bag had been sold and refused to return my money.",
        "The shop said the bag had been sold and declined to return my money.",
        "The shop said the bag had been sold but refused to return my money.",
        "The shop said the bag had been sold but declined to return my money.",
        "The shop confirmed that the bag was sold, and refused to return my money.",
        "The shop confirmed that the bag was sold, and declined to return my money.",
        "The shop confirmed that the bag was sold, but refused to return my money.",
        "The shop confirmed that the bag was sold, but declined to return my money.",
        "The shop confirmed that the bag was sold and refused to return my money.",
        "The shop confirmed that the bag was sold and declined to return my money.",
        "The shop confirmed that the bag was sold but refused to return my money.",
        "The shop confirmed that the bag was sold but declined to return my money.",
        "The shop confirmed that the bag had been sold, and refused to return my money.",
        "The shop confirmed that the bag had been sold, and declined to return my money.",
        "The shop confirmed that the bag had been sold, but refused to return my money.",
        "The shop confirmed that the bag had been sold, but declined to return my money.",
        "The shop confirmed that the bag had been sold and refused to return my money.",
        "The shop confirmed that the bag had been sold and declined to return my money.",
        "The shop confirmed that the bag had been sold but refused to return my money.",
        "The shop confirmed that the bag had been sold but declined to return my money.",
        "The shop confirmed the bag was sold, and refused to return my money.",
        "The shop confirmed the bag was sold, and declined to return my money.",
        "The shop confirmed the bag was sold, but refused to return my money.",
        "The shop confirmed the bag was sold, but declined to return my money.",
        "The shop confirmed the bag was sold and refused to return my money.",
        "The shop confirmed the bag was sold and declined to return my money.",
        "The shop confirmed the bag was sold but refused to return my money.",
        "The shop confirmed the bag was sold but declined to return my money.",
        "The shop confirmed the bag had been sold, and refused to return my money.",
        "The shop confirmed the bag had been sold, and declined to return my money.",
        "The shop confirmed the bag had been sold, but refused to return my money.",
        "The shop confirmed the bag had been sold, but declined to return my money.",
        "The shop confirmed the bag had been sold and refused to return my money.",
        "The shop confirmed the bag had been sold and declined to return my money.",
        "The shop confirmed the bag had been sold but refused to return my money.",
        "The shop confirmed the bag had been sold but declined to return my money.",
        "The shop told us that the bag was sold, and refused to return my money.",
        "The shop told us that the bag was sold, and declined to return my money.",
        "The shop told us that the bag was sold, but refused to return my money.",
        "The shop told us that the bag was sold, but declined to return my money.",
        "The shop told us that the bag was sold and refused to return my money.",
        "The shop told us that the bag was sold and declined to return my money.",
        "The shop told us that the bag was sold but refused to return my money.",
        "The shop told us that the bag was sold but declined to return my money.",
        "The shop told us that the bag had been sold, and refused to return my money.",
        "The shop told us that the bag had been sold, and declined to return my money.",
        "The shop told us that the bag had been sold, but refused to return my money.",
        "The shop told us that the bag had been sold, but declined to return my money.",
        "The shop told us that the bag had been sold and refused to return my money.",
        "The shop told us that the bag had been sold and declined to return my money.",
        "The shop told us that the bag had been sold but refused to return my money.",
        "The shop told us that the bag had been sold but declined to return my money.",
        "The shop told us the bag was sold, and refused to return my money.",
        "The shop told us the bag was sold, and declined to return my money.",
        "The shop told us the bag was sold, but refused to return my money.",
        "The shop told us the bag was sold, but declined to return my money.",
        "The shop told us the bag was sold and refused to return my money.",
        "The shop told us the bag was sold and declined to return my money.",
        "The shop told us the bag was sold but refused to return my money.",
        "The shop told us the bag was sold but declined to return my money.",
        "The shop told us the bag had been sold, and refused to return my money.",
        "The shop told us the bag had been sold, and declined to return my money.",
        "The shop told us the bag had been sold, but refused to return my money.",
        "The shop told us the bag had been sold, but declined to return my money.",
        "The shop told us the bag had been sold and refused to return my money.",
        "The shop told us the bag had been sold and declined to return my money.",
        "The shop told us the bag had been sold but refused to return my money.",
        "The shop told us the bag had been sold but declined to return my money.",
        "The shop informed us that the bag was sold, and refused to return my money.",
        "The shop informed us that the bag was sold, and declined to return my money.",
        "The shop informed us that the bag was sold, but refused to return my money.",
        "The shop informed us that the bag was sold, but declined to return my money.",
        "The shop informed us that the bag was sold and refused to return my money.",
        "The shop informed us that the bag was sold and declined to return my money.",
        "The shop informed us that the bag was sold but refused to return my money.",
        "The shop informed us that the bag was sold but declined to return my money.",
        "The shop informed us that the bag had been sold, and refused to return my money.",
        "The shop informed us that the bag had been sold, and declined to return my money.",
        "The shop informed us that the bag had been sold, but refused to return my money.",
        "The shop informed us that the bag had been sold, but declined to return my money.",
        "The shop informed us that the bag had been sold and refused to return my money.",
        "The shop informed us that the bag had been sold and declined to return my money.",
        "The shop informed us that the bag had been sold but refused to return my money.",
        "The shop informed us that the bag had been sold but declined to return my money.",
        "The shop informed us the bag was sold, and refused to return my money.",
        "The shop informed us the bag was sold, and declined to return my money.",
        "The shop informed us the bag was sold, but refused to return my money.",
        "The shop informed us the bag was sold, but declined to return my money.",
        "The shop informed us the bag was sold and refused to return my money.",
        "The shop informed us the bag was sold and declined to return my money.",
        "The shop informed us the bag was sold but refused to return my money.",
        "The shop informed us the bag was sold but declined to return my money.",
        "The shop informed us the bag had been sold, and refused to return my money.",
        "The shop informed us the bag had been sold, and declined to return my money.",
        "The shop informed us the bag had been sold, but refused to return my money.",
        "The shop informed us the bag had been sold, but declined to return my money.",
        "The shop informed us the bag had been sold and refused to return my money.",
        "The shop informed us the bag had been sold and declined to return my money.",
        "The shop informed us the bag had been sold but refused to return my money.",
        "The shop informed us the bag had been sold but declined to return my money."
      ],
      why: "\"Inform\" needs a person: informed me. And \"deny\" never takes \"to\" + a verb: refused to return."
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "She explained the delay.",
      steps: [
        {
          add: "to the guests",
          answers: [
            "She explained the delay to the guests."
          ],
          bad: [
            "She explained the guests the delay.",
            "She explained the guests about the delay."
          ]
        },
        {
          add: "and apologised for the noise",
          answers: [
            "She explained the delay to the guests and apologised for the noise."
          ],
          bad: [
            "She explained the delay to the guests and apologised the noise.",
            "She explained the delay to the guests and apologised to the noise."
          ]
        },
        {
          add: "promised to serve dinner soon",
          answers: [
            "She explained the delay to the guests, apologised for the noise and promised to serve dinner soon.",
            "She explained the delay to the guests and apologised for the noise and promised to serve dinner soon.",
            "She explained the delay to the guests and apologised for the noise, and she promised to serve dinner soon.",
            "She explained the delay to the guests, apologised for the noise and then promised to serve dinner soon."
          ],
          bad: [
            "She explained the delay to the guests, apologised for the noise and promised serving dinner soon.",
            "She explained the delay to the guests, apologised for the noise and promised to serving dinner soon."
          ]
        }
      ],
      why: "Three verbs, three patterns: explain + the thing + to + the person, apologise + for, promise + to + the verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "The bag was heavy, so a man offered ___ it for me. (carry)",
      answers: [
        "to carry"
      ],
      why: "\"Offer\" takes \"to\" + the plain verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My daughter promised calling us every day.",
      answers: [
        "My daughter promised to call us every day.",
        "My daughter promised us that she would call us every day.",
        "My daughter promised us she would call us every day.",
        "My daughter promised that she would call us every day.",
        "My daughter promised she would call us every day.",
        "My daughter promised us that she would call every day.",
        "My daughter promised us she would call every day.",
        "My daughter promised that she would call every day.",
        "My daughter promised she would call every day."
      ],
      why: "\"Promise\" takes \"to\" + the verb, or a full sentence with \"would\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "They invited us ___ with them at the lake. (stay)",
      answers: [
        "to stay"
      ],
      why: "Invite + the person + \"to\" + the verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The doctor advised to walk every day.",
      answers: [
        "The doctor advised me to walk every day.",
        "The doctor advised us to walk every day.",
        "The doctor advised him to walk every day.",
        "The doctor advised her to walk every day.",
        "The doctor advised them to walk every day.",
        "The doctor advised walking every day."
      ],
      why: "\"Advise\" needs the person before \"to\". With no person, it takes -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "The airline informed that our flight was late.",
      answers: [
        "The airline informed us that our flight was late.",
        "The airline informed us our flight was late.",
        "The airline informed me that our flight was late.",
        "The airline informed me our flight was late.",
        "The airline told us that our flight was late.",
        "The airline told us our flight was late.",
        "The airline told me that our flight was late.",
        "The airline told me our flight was late.",
        "The airline said that our flight was late.",
        "The airline said our flight was late.",
        "The airline confirmed that our flight was late.",
        "The airline confirmed our flight was late."
      ],
      why: "\"Inform\" needs a person: informed us. With no person, use \"said\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "The hotel ___ that breakfast was free.",
      options: [
        "told",
        "informed",
        "said"
      ],
      answer: 2,
      why: "There is no person before \"that\", so only \"said\" fits. The other two need a person."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "she",
        "assured",
        "me",
        "that",
        "the",
        "dog",
        "was",
        "friendly"
      ],
      answers: [
        "She assured me that the dog was friendly."
      ],
      why: "\"Assure\" takes the person at once, then \"that\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "It is my first time here. What dish do you ___? (recommend)",
      answers: [
        "recommend"
      ],
      why: "\"Do\" is already there, so the verb is plain."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "They agreed to don't sell the house.",
      answers: [
        "They agreed not to sell the house.",
        "They agreed to not sell the house.",
        "They didn't agree to sell the house.",
        "They did not agree to sell the house.",
        "They agreed that they wouldn't sell the house.",
        "They agreed that they would not sell the house.",
        "They agreed they wouldn't sell the house.",
        "They agreed they would not sell the house."
      ],
      why: "\"Not\" goes before \"to\": agreed not to sell."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "did",
        "you",
        "remind",
        "him",
        "to",
        "bring",
        "the",
        "tickets"
      ],
      end: "?",
      answers: [
        "Did you remind him to bring the tickets?"
      ],
      why: "\"Did\", the person, the plain verb, and then the usual pattern: him to bring."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Think of a family plan, such as a trip or a party. Write five sentences about what people said. Use five of these: suggested, agreed, offered, promised, refused, reminded, insisted.",
      min: 5,
      checklist: [
        "\"Suggested\" is followed by -ing, or by a full sentence",
        "\"Agreed\", \"offered\", \"promised\" and \"refused\" are followed by \"to\" + the verb",
        "\"Reminded\" has a person after it"
      ],
      model: "My sister suggested going to Ooty for the long weekend. My father agreed to come, but my mother refused to travel by night bus. My cousin offered to drive us in his car. He promised to drive slowly. My uncle insisted on paying for the hotel. Last night my mother reminded me to book the rooms."
    },
    {
      kind: "speak",
      ask: "Report aloud a real decision your team made: who suggested what, who agreed, who refused or warned, and what was promised.",
      secs: 45,
      checklist: [
        "The stress is right: suh-JEST, uh-GREE, ri-FYOOZ, PROM-is",
        "suggested + -ing or \"that we\"; never \"suggested us to\"",
        "refused to, agreed to, promised to: \"to\" + plain verb"
      ],
      model: "Last week we had to decide whether to rewrite the export module. Asha suggested rewriting it in Go, and she explained to us why the old code was so slow. Rohan agreed that it was slow, but he warned us not to start before the audit. Our lead refused to move the deadline. In the end Asha offered to build a small prototype first, and she promised to show it by Friday."
    }
  ],
  probe: [
    3,
    7,
    12
  ],
  see: [
    "t:said-told",
    "t:ing-to",
    "t:let-make",
    "t:verb-with",
    "l:verbs-ing-or-to",
    "l:verb-preposition",
    "u:sp-summarise",
    "u:wr-meeting"
  ],
  advPractice: [
    14,
    23
  ]
};
