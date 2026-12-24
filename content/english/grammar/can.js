// Grammar topic "can". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Home of: ability (can, could, be able to, managed to), how likely (may, might, could), and "would" for what is imagined.
// Requests, offers and permission live in requests.js; could have, might have, would have in modal-have.js;
// must be and can't be (a sure guess) in ought-need.js.
module.exports = {
  v: 2,
  id: "can",
  name: "Modal verbs: can, could, may, might, would",
  title: "can, could, be able to, may, might, would",
  level: "core",
  needs: [
    "present"
  ],
  hook: "Can never changes: I can go, she can go. Use might for perhaps, managed to for one past success, and would for what is only imagined.",
  use: "To say what you can do, what you could do before, what is perhaps true, and what would happen in an imagined case.",
  glance: {
    cols: [
      "You want to say",
      "Use",
      "Example"
    ],
    rows: [
      [
        "It is possible now",
        "*can*",
        "I *can* drive."
      ],
      [
        "It is not possible",
        "*can't*",
        "I *can't* swim."
      ],
      [
        "Possible later, after will",
        "*be able to*",
        "I'll *be able to* walk soon."
      ],
      [
        "In the past, in general",
        "*could*",
        "I *could* run fast at school."
      ],
      [
        "One success in the past",
        "*managed to*",
        "I *managed to* get two seats."
      ],
      [
        "Perhaps",
        "*might, may*",
        "It *might* snow."
      ],
      [
        "Only imagined, not real",
        "*would*",
        "I *would* come, but I'm ill."
      ]
    ]
  },
  steps: [
    {
      name: "When do I use can?",
      say: [
        "Use *can* for what you are able to do, what is possible, and what is allowed. Use it also with see, hear and smell, for what you notice now."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Example"
          ],
          rows: [
            [
              "You know how to do it",
              "My son *can* ride a bike."
            ],
            [
              "It is possible",
              "I *can* pick up the kids today."
            ],
            [
              "It is allowed",
              "You *can* park here after eight."
            ],
            [
              "You see, hear or smell it now",
              "I *can* smell smoke."
            ],
            [
              "It happens sometimes",
              "Delhi *can* be very cold in January."
            ]
          ],
          note: "To ask for help or permission (\"Can you help me?\"), see the topic on requests."
        }
      ],
      tip: "With see, hear and smell, say \"I can hear you\", not \"I am hearing you\".",
      to: [
        "requests"
      ],
      try: [
        {
          q: "\"You can sit here.\" What does it mean?",
          options: [
            "You must sit here.",
            "You are allowed to sit here."
          ],
          answer: 1,
          why: "\"Can\" gives you a free choice. For something you have no choice about, we say \"must\" or \"have to\"."
        },
        {
          q: "Listen! I ___ the baby.",
          options: [
            "can hear",
            "am hearing"
          ],
          answer: 0,
          why: "With hear, see and smell, use \"can\" for what you notice now."
        },
        {
          q: "\"Trains can be late in winter.\" Is a train late now?",
          options: [
            "Yes, a train is late now.",
            "We do not know. It happens sometimes."
          ],
          answer: 1,
          why: "Here \"can\" says what happens on some days. It does not talk about today."
        }
      ]
    },
    {
      name: "What comes after can?",
      say: [
        "The verb with nothing added: no *to*, no *-s*, no *-ing*. *Can* is the same for every person. There is no \"cans\"."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say"
          ],
          rows: [
            [
              "I",
              "I *can* cook."
            ],
            [
              "You",
              "You *can* cook."
            ],
            [
              "He, she",
              "She *can* cook."
            ],
            [
              "It",
              "It *can* fly."
            ],
            [
              "We, they",
              "They *can* cook."
            ]
          ]
        },
        {
          title: "The same rule for could, may, might, will and would",
          cols: [
            "Word",
            "Example"
          ],
          rows: [
            [
              "could",
              "He *could* read at four."
            ],
            [
              "may, might",
              "She *might* know the way."
            ],
            [
              "will",
              "They *will* wait for us."
            ],
            [
              "would",
              "That *would* help."
            ]
          ]
        }
      ],
      not: {
        wrong: "He can speaks Marathi.",
        right: "He can speak Marathi."
      },
      try: [
        {
          q: "Asha can ___ Bengali.",
          options: [
            "speaks",
            "to speak",
            "speak"
          ],
          answer: 2,
          why: "After \"can\" the verb has nothing added, even with she."
        },
        {
          q: "He ___ repair your bike.",
          options: [
            "can",
            "cans"
          ],
          answer: 0,
          why: "\"Can\" never changes. There is no -s after he or she."
        },
        {
          q: "The bus might ___ late.",
          options: [
            "is",
            "be",
            "to be"
          ],
          answer: 1,
          why: "After \"might\" use the plain verb. The plain form of \"is\" is \"be\"."
        }
      ]
    },
    {
      name: "How do I say no? can't",
      say: [
        "Add *not*. In speech, say *can't*. In a letter or a notice, write *cannot*, as one word. Do not use don't or doesn't."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say",
            "In writing"
          ],
          rows: [
            [
              "I",
              "I *can't* find my glasses.",
              "I *cannot* find my glasses."
            ],
            [
              "he, she, it",
              "He *can't* eat nuts.",
              "He *cannot* eat nuts."
            ],
            [
              "you, we, they",
              "We *can't* wait any longer.",
              "We *cannot* wait any longer."
            ]
          ]
        }
      ],
      not: {
        wrong: "She doesn't can drive.",
        right: "She can't drive."
      },
      try: [
        {
          q: "I ___ open this jar.",
          options: [
            "don't can",
            "can't"
          ],
          answer: 1,
          why: "\"Not\" joins \"can\": can't. There is no \"don't\"."
        },
        {
          q: "Meera has a high fever, so she ___ come today.",
          options: [
            "can't",
            "can",
            "doesn't can"
          ],
          answer: 0,
          why: "The fever makes it impossible: can't."
        },
        {
          q: "My parents ___ the hotel.",
          options: [
            "can't find",
            "can't to find"
          ],
          answer: 0,
          why: "After \"can't\" the verb has nothing added, so no \"to\"."
        }
      ]
    },
    {
      name: "How do I ask a question with can?",
      say: [
        "Move *can* to the front, before the person. Do not add do or does. Answer with *can* or *can't*."
      ],
      tables: [
        {
          cols: [
            "Question",
            "Yes",
            "No"
          ],
          rows: [
            [
              "*Can* you swim?",
              "Yes, I *can*.",
              "No, I *can't*."
            ],
            [
              "*Can* your father drive?",
              "Yes, he *can*.",
              "No, he *can't*."
            ],
            [
              "*Can* you hear me?",
              "Yes, I *can*.",
              "No, I *can't*."
            ]
          ],
          note: "On a call, ask \"Can you hear me?\" and \"Can you see my screen?\" \"Am I audible?\" is an Indian habit, rare in other countries."
        },
        {
          title: "With a question word",
          cols: [
            "Question word",
            "can",
            "The rest"
          ],
          rows: [
            [
              "Where",
              "*can*",
              "I buy a SIM card?"
            ],
            [
              "When",
              "*can*",
              "she come?"
            ],
            [
              "How",
              "*can*",
              "we get there?"
            ],
            [
              "Who",
              "*can*",
              "help me?"
            ]
          ],
          note: "\"Who\" is already the person, so the verb comes straight after \"can\"."
        }
      ],
      not: {
        wrong: "Where I can buy a ticket?",
        right: "Where can I buy a ticket?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Do you can swim?",
            "Can you swim?"
          ],
          answer: 1,
          why: "\"Can\" makes the question by itself, so there is no \"do\"."
        },
        {
          q: "How ___ to the airport?",
          options: [
            "can I get",
            "I can get",
            "do I can get"
          ],
          answer: 0,
          why: "The question word, then \"can\", then the person."
        },
        {
          q: "\"Can your mother read English?\" \"Yes, she ___.\"",
          options: [
            "does",
            "reads",
            "can"
          ],
          answer: 2,
          why: "A \"can\" question gets a \"can\" answer."
        }
      ]
    },
    {
      name: "can, or able to?",
      say: [
        "They mean the same, so use only one of them. For now, *can* is the normal word.",
        "After will, might, have and to, *can* is not possible. Use *be able to* there."
      ],
      tables: [
        {
          cols: [
            "When",
            "Say"
          ],
          rows: [
            [
              "Now",
              "I *can* walk without help."
            ],
            [
              "After will",
              "I'll *be able to* drive next month."
            ],
            [
              "After might",
              "We *might be able to* get a refund."
            ],
            [
              "After have",
              "I *haven't been able to* sleep."
            ],
            [
              "After to",
              "I want to *be able to* cook for myself."
            ]
          ]
        }
      ],
      not: {
        wrong: "I can able to drive.",
        right: "I can drive."
      },
      try: [
        {
          q: "You will ___ see the sea from your room.",
          options: [
            "can",
            "be able to",
            "able to"
          ],
          answer: 1,
          why: "\"Can\" does not follow \"will\". Say \"be able to\", with the \"be\"."
        },
        {
          q: "She ___ read without glasses.",
          options: [
            "can",
            "can able to",
            "cans"
          ],
          answer: 0,
          why: "Use one word for one meaning: can."
        },
        {
          q: "I haven't ___ call him yet.",
          options: [
            "could",
            "can",
            "been able to"
          ],
          answer: 2,
          why: "After \"have\" or \"haven't\", say \"been able to\"."
        }
      ]
    },
    {
      name: "How do I say it in the past?",
      say: [
        "Use *could* for what you were able to do in general. For one success on one day, say *managed to* or *was able to*. For no, *couldn't* is always right."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "In general, for a long time",
              "I *could* climb trees when I was ten."
            ],
            [
              "One success, one time",
              "The cab was late, but I *managed to* catch the flight."
            ],
            [
              "The same, in other words",
              "She *was able to* change her ticket yesterday."
            ],
            [
              "No, at any past time",
              "I *couldn't* find a seat."
            ],
            [
              "You saw or heard it",
              "We *could* hear music upstairs."
            ]
          ],
          note: "\"I could catch the flight\" does not tell people that you caught it."
        }
      ],
      not: {
        wrong: "I didn't able to call you.",
        right: "I couldn't call you."
      },
      try: [
        {
          q: "The road was blocked, but we ___ reach home by nine.",
          options: [
            "could",
            "managed to"
          ],
          answer: 1,
          why: "You did it, one time: managed to. With \"could\", people do not know if you reached home."
        },
        {
          q: "When I was at school, I ___ run very fast.",
          options: [
            "could",
            "can"
          ],
          answer: 0,
          why: "\"Was\" shows the past, and it was true for years: could."
        },
        {
          q: "I was ill yesterday, and I ___ eat anything.",
          options: [
            "didn't able to",
            "couldn't",
            "can't"
          ],
          answer: 1,
          why: "\"Able\" does not follow \"didn't\". The past of \"can't\" is \"couldn't\"."
        }
      ]
    },
    {
      name: "How do I say perhaps? might, not can",
      say: [
        "Use *might* or *may* when something is perhaps true, or will perhaps happen. *Could* also works. *Can* says something else: that it happens sometimes, in general."
      ],
      tables: [
        {
          cols: [
            "Sometimes, in general: can",
            "Perhaps, this time: might, may, could"
          ],
          rows: [
            [
              "It *can* rain here in December.",
              "It *might* rain tonight."
            ],
            [
              "Phones *can* get hot.",
              "Your phone *may* be too hot."
            ],
            [
              "This road *can* be busy.",
              "The road *could* be busy now."
            ]
          ],
          note: "To ask, say \"Do you think it will rain?\""
        }
      ],
      tip: "Many people in India say \"It can be cold tonight.\" People will understand you. For one time, others say \"It might be cold\" or \"It could be cold\".",
      try: [
        {
          q: "I'm not sure, but I ___ visit my aunt on Sunday.",
          options: [
            "can",
            "might"
          ],
          answer: 1,
          why: "You are not sure about one day: might."
        },
        {
          q: "Which sentence is about today?",
          options: [
            "Flights can be late.",
            "Our flight may be late."
          ],
          answer: 1,
          why: "\"May\" is a guess about this flight. \"Can\" is about flights in general."
        },
        {
          q: "\"Farhan might come.\" Is he coming?",
          options: [
            "Perhaps",
            "Yes",
            "No"
          ],
          answer: 0,
          why: "\"Might\" says that both are possible."
        }
      ]
    },
    {
      name: "Perhaps not, or not possible? might not, can't",
      say: [
        "*Might not* and *may not* mean perhaps no. There is still a chance. *Can't* means that it is not possible. There is no chance."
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
              "Sure: yes",
              "This key *will* fit."
            ],
            [
              "I expect it",
              "This key *should* fit."
            ],
            [
              "Perhaps",
              "This key *might* fit."
            ],
            [
              "Perhaps not",
              "This key *might not* fit."
            ],
            [
              "Sure: no",
              "This key *can't* fit. It's too big."
            ]
          ]
        },
        {
          title: "The same person, two messages",
          cols: [
            "Say",
            "What people understand"
          ],
          rows: [
            [
              "I *may not* come on Sunday.",
              "Perhaps you will come."
            ],
            [
              "I *can't* come on Sunday.",
              "You will not come."
            ]
          ]
        }
      ],
      tip: "Ask yourself: is there still a chance? If yes, say \"might not\" or \"may not\", not \"can't\".",
      to: [
        "ought-need"
      ],
      try: [
        {
          q: "I ___ come. It depends on my son's health.",
          options: [
            "can't",
            "might not"
          ],
          answer: 1,
          why: "\"It depends\" means that there is still a chance: might not."
        },
        {
          q: "\"Dinner should be ready by eight.\" What does the speaker think?",
          options: [
            "I expect it.",
            "It is impossible.",
            "I have no idea."
          ],
          answer: 0,
          why: "\"Should\" is what you expect if nothing goes wrong."
        },
        {
          q: "That ___ be Rohan. He's in Dubai.",
          options: [
            "can't",
            "might"
          ],
          answer: 0,
          why: "He is in Dubai, so there is no chance: can't."
        }
      ]
    },
    {
      name: "maybe, or may be?",
      say: [
        "*Maybe* is one word. It means perhaps, and it usually starts the sentence. *May be* is two words: *may* and the verb *be*. It comes after the person or thing."
      ],
      tables: [
        {
          cols: [
            "Where",
            "Say"
          ],
          rows: [
            [
              "At the start: one word",
              "*Maybe* he is lost."
            ],
            [
              "After the person: two words",
              "He *may be* lost."
            ],
            [
              "The same meaning",
              "He *might be* lost."
            ]
          ],
          note: "The test: can you say \"might be\" there? Then write two words."
        }
      ],
      not: {
        wrong: "Your bag maybe in the car.",
        right: "Your bag may be in the car."
      },
      try: [
        {
          q: "___ the shop is closed.",
          options: [
            "May be",
            "Maybe"
          ],
          answer: 1,
          why: "At the start, before \"the shop is\", it is one word: maybe."
        },
        {
          q: "She ___ at the doctor's.",
          options: [
            "may be",
            "maybe"
          ],
          answer: 0,
          why: "\"She\" needs a verb. \"May be\" has the verb \"be\"."
        },
        {
          q: "I ___ late tonight.",
          options: [
            "maybe",
            "may be can",
            "might be"
          ],
          answer: 2,
          why: "\"Might\" already means perhaps, and \"be\" is the verb. Nothing else is needed."
        }
      ]
    },
    {
      name: "will, or would?",
      say: [
        "Use *will* for what is real and decided. Use *would* for what is only imagined. After *would*, people wait for *but* or *if*.",
        "With say and suggest, *I'd* makes your opinion soft."
      ],
      tables: [
        {
          cols: [
            "Real: will",
            "Only imagined: would"
          ],
          rows: [
            [
              "I'*ll* be in Goa on Monday.",
              "I'*d* be in Goa now, but I missed the train."
            ],
            [
              "The repair *will* cost 5,000 rupees.",
              "A new fridge *would* cost 30,000."
            ],
            [
              "She'*ll* help you.",
              "She'*d* help you if she had time."
            ]
          ]
        },
        {
          title: "A soft opinion",
          cols: [
            "Say",
            "When"
          ],
          rows: [
            [
              "I'*d say* it's an hour away.",
              "a guess"
            ],
            [
              "I'*d suggest* the fish.",
              "your advice"
            ]
          ],
          note: "I'd = I would."
        }
      ],
      not: {
        wrong: "I would be on leave on Monday. My boss has agreed.",
        right: "I will be on leave on Monday. My boss has agreed."
      },
      to: [
        "if"
      ],
      try: [
        {
          q: "The tickets are booked. We ___ in Jaipur on Friday.",
          options: [
            "would be",
            "will be"
          ],
          answer: 1,
          why: "It is booked, so it is real: will."
        },
        {
          q: "\"I'd come with you, but I have a cold.\" Is the speaker coming?",
          options: [
            "No",
            "Yes",
            "Perhaps"
          ],
          answer: 0,
          why: "\"I'd\" is \"I would\": it is only imagined. The cold is the real reason."
        },
        {
          q: "I ___ buy that house, but it is too expensive.",
          options: [
            "will",
            "would"
          ],
          answer: 1,
          why: "\"But\" shows that it is not going to happen: would."
        }
      ]
    }
  ],
  daily: [
    {
      name: "On the phone",
      ex: [
        "Can you hear me now?",
        "I can't talk right now.",
        "I might be ten minutes late.",
        "I couldn't find your number."
      ]
    },
    {
      name: "At home",
      ex: [
        "Can you reach the top shelf?",
        "I can't find the remote.",
        "Maybe it's under the sofa.",
        "I managed to fix the tap."
      ]
    },
    {
      name: "Shops and travel",
      ex: [
        "Where can I get a cab?",
        "Can I pay by card?",
        "We may have to change trains.",
        "I'd say it's a ten-minute walk."
      ]
    },
    {
      name: "At work",
      ex: [
        "I can join after three.",
        "I won't be able to finish it today.",
        "It might take two days.",
        "I'll be on leave on Friday."
      ]
    }
  ],
  talk: {
    title: "A short talk: plans for Sunday",
    lines: [
      [
        "Kavita",
        "Hi, Arjun. *Can* you *hear* me?"
      ],
      [
        "Arjun",
        "Yes, I *can*. *Can* you *come* for lunch on Sunday?"
      ],
      [
        "Kavita",
        "I *might be* late. My car is at the garage."
      ],
      [
        "Arjun",
        "*Can't* they *repair* it today?"
      ],
      [
        "Kavita",
        "No, they *can't*. I *won't be able to drive* it before Tuesday."
      ],
      [
        "Arjun",
        "I'*d pick* you *up*, but I have to cook. *Maybe* Neha *can* bring you."
      ],
      [
        "Kavita",
        "Good idea. I *managed to* get her new number yesterday."
      ],
      [
        "Arjun",
        "Great. Then I'*ll see* you both on Sunday."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "What you are able to do",
        r: "Say \"can\". It also covers what is possible or allowed now.",
        ex: [
          "I can review it after lunch.",
          "We can't deploy on a Friday.",
          "Can you see my screen?"
        ]
      },
      {
        name: "What you were able to do before",
        r: "\"could\" is for being able in general, over a period, and \"couldn't\" is right for any past time. For one success on one occasion, say \"managed to\" or \"was able to\".",
        ex: [
          "In my last team I could deploy on my own.",
          "The site was down, but we managed to restore it by ten.",
          "I couldn't log in yesterday."
        ]
      },
      {
        name: "How sure you are",
        r: "One small word shows it: \"will\" (sure), \"should\" (you expect it), \"may, might, could\" (perhaps), \"can't\" (impossible).",
        ex: [
          "It will work.",
          "It should work.",
          "It might work.",
          "It can't work."
        ]
      },
      {
        name: "Perhaps this time, or it happens sometimes",
        r: "For \"perhaps, this time\", say may, might or could. \"can\" only says that something happens sometimes, in general.",
        ex: [
          "The release might slip this week.",
          "It could be a cache problem.",
          "Releases can slip. (it happens)"
        ]
      },
      {
        name: "Perhaps not, or not possible",
        r: "\"may not\" and \"might not\" mean \"perhaps not\". \"can't\" and \"couldn't\" mean \"it is not possible\". The difference is large.",
        ex: [
          "I may not attend: it depends on the release.",
          "I can't attend: I am on leave that day."
        ]
      },
      {
        name: "An idea that is not real yet",
        r: "\"would\" is for what is imagined, often an idea that nobody has agreed to yet. A real plan takes \"will\".",
        ex: [
          "A rewrite would take three weeks. (nothing is decided)",
          "The rewrite will take three weeks. (we are doing it)",
          "I'd join, but I have a client call."
        ]
      },
      {
        name: "Giving an estimate or an opinion",
        r: "\"I'd say\", \"I'd suggest\" and \"I'd recommend\" soften it. They are the normal polite way to give your view.",
        ex: [
          "I'd say it needs about two days.",
          "I'd suggest a smaller release.",
          "I'd recommend a rollback."
        ]
      }
    ],
    no: [
      {
        name: "Asking a favour, or asking permission",
        ex: "Could I leave at four today?",
        t: "requests"
      },
      {
        name: "A duty, a rule or advice",
        ex: "We have to fix this before the release.",
        t: "must"
      },
      {
        name: "A sure guess from the signs",
        ex: "It must be the cache.",
        t: "ought-need"
      },
      {
        name: "Looking back at a missed chance",
        ex: "We could have caught it in review.",
        t: "modal-have"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "what",
      small: "how sure",
      neg: "not",
      verb: "action"
    },
    frames: [
      {
        tab: "Sure",
        blocks: [
          [
            "who",
            "the fix"
          ],
          [
            "small",
            "will"
          ],
          [
            "verb",
            "work"
          ]
        ],
        end: ".",
        say: "The fix will work.",
        note: "You are sure. Say it only when you know: people hear it as a promise."
      },
      {
        tab: "Expected",
        blocks: [
          [
            "who",
            "the fix"
          ],
          [
            "small",
            "should"
          ],
          [
            "verb",
            "work"
          ]
        ],
        end: ".",
        say: "The fix should work.",
        note: "You expect it, because the tests passed. Honest and still confident: the usual word for an estimate."
      },
      {
        tab: "Perhaps",
        blocks: [
          [
            "who",
            "the fix"
          ],
          [
            "small",
            "might"
          ],
          [
            "verb",
            "work"
          ]
        ],
        end: ".",
        say: "The fix might work.",
        note: "\"may\" and \"could\" fit here too. One word carries the \"perhaps\": never \"may be can work\"."
      },
      {
        tab: "Perhaps not",
        blocks: [
          [
            "who",
            "the fix"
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
            "work"
          ]
        ],
        end: ".",
        say: "The fix might not work.",
        note: "Perhaps not. \"may not\" fits too. \"could not\" does not fit: it says \"impossible\"."
      },
      {
        tab: "Impossible",
        blocks: [
          [
            "who",
            "the fix"
          ],
          [
            "small",
            "can't"
          ],
          [
            "verb",
            "work"
          ]
        ],
        end: ".",
        say: "The fix can't work.",
        note: "You are sure it is impossible: for example, it changes the wrong file."
      }
    ]
  },
  form: [
    [
      "able or possible now",
      "can + plain verb",
      "I can review it after lunch."
    ],
    [
      "not",
      "can't, cannot + plain verb",
      "We can't deploy on a Friday."
    ],
    [
      "question",
      "Can + person + plain verb",
      "Can you see my screen?"
    ],
    [
      "after will, might, have, to",
      "be able to + plain verb",
      "I'll be able to join after three."
    ],
    [
      "able in the past, in general",
      "could + plain verb",
      "In my last team I could deploy on my own."
    ],
    [
      "one success in the past",
      "managed to / was able to + plain verb",
      "I managed to fix it last night."
    ],
    [
      "not, in the past",
      "couldn't / wasn't able to + plain verb",
      "I couldn't log in yesterday."
    ],
    [
      "what happens sometimes",
      "can + plain verb",
      "The nightly job can fail when the disk is full."
    ],
    [
      "perhaps, this time",
      "may / might / could + plain verb",
      "The release might slip."
    ],
    [
      "perhaps not",
      "may not / might not + plain verb",
      "Asha might not join today."
    ],
    [
      "imagined, not real",
      "would ('d) + plain verb",
      "With one more tester, we'd finish a week earlier."
    ],
    [
      "a soft opinion or estimate",
      "I'd say / I'd suggest",
      "I'd say it needs two days."
    ]
  ],
  rules: [
    {
      r: "\"may\" and \"might\" mean almost the same. \"might\" is a little less sure, and \"may\" is more common in writing. To ask about chances, say \"could\" or \"Do you think\".",
      ex: [
        "The client may ask for a discount.",
        "Could the job fail again?",
        "Do you think it might rain?"
      ],
      more: true
    },
    {
      r: "\"Could\" also gives an idea, when you want to leave the choice open. It is softer than \"Let's\".",
      ex: [
        "We could take the night train.",
        "You could ask your neighbour."
      ],
      more: true
    },
    {
      r: "\"Can't wait to\" means that you are very happy about something that is coming. \"Can't help\" + -ing means that you do it without wanting to.",
      ex: [
        "I can't wait to see you all.",
        "I can't help laughing when he sings."
      ],
      more: true
    },
    {
      r: "In a formal letter or a public notice, \"may\" also gives permission, and \"may not\" forbids. In speech, say \"can\" and \"can't\".",
      ex: [
        "Passengers may carry one small bag.",
        "Visitors may not take photos."
      ],
      more: true
    },
    {
      r: "\"I couldn't agree more\" means \"I agree completely\". It sounds like a no, but it is a very strong yes.",
      ex: [
        "\"This place is lovely.\" \"I couldn't agree more.\""
      ],
      more: true
    }
  ],
  say: [
    {
      r: "Before a verb, \"can\" is weak and quick: kuhn. \"can't\" is always strong, with a long vowel: KAHNT (American: KANT). The listener tells them apart by the vowel, not by the t.",
      ex: [
        "I can JOIN at ten. (kuhn)",
        "I CAN'T join at ten. (KAHNT)",
        "She can SEE it, but she CAN'T edit it."
      ]
    },
    {
      r: "At the end of a sentence \"can\" is full and strong: KAN.",
      ex: [
        "Yes, I can.",
        "I'll help if I can."
      ]
    },
    {
      r: "The l in \"could\" and \"would\" is silent. They rhyme with \"good\": KUUD, WUUD. \"couldn't\" has two beats: KUUD-uhnt.",
      ex: [
        "I could hear you.",
        "We couldn't log in.",
        "That would help."
      ]
    },
    {
      r: "In speech \"I would\" is \"I'd\": one beat, YD, with a small d. Without the d, \"I'd say\" turns into \"I say\".",
      ex: [
        "I'd say two days.",
        "We'd need one more tester.",
        "It'd take a week. (IT-uhd)"
      ]
    },
    {
      r: "\"able to\" is AY-buhl tuh: the \"to\" is weak. \"might\" is MYT: the gh is silent.",
      ex: [
        "I'll be able to join.",
        "It might take a week."
      ]
    },
    {
      r: "\"maybe\" has its stress at the front: MAY-bee. In \"may be\" the two words are separate, and the stress falls later.",
      ex: [
        "MAYbe it is the cache.",
        "It may be the CACHE."
      ]
    }
  ],
  traps: [
    {
      wrong: "I can able to drive a car.",
      right: "I can drive a car.",
      note: "Say \"can\" or \"am able to\", never both. (Step 5)",
      habit: true
    },
    {
      wrong: "Last night I could fix the tap.",
      right: "Last night I managed to fix the tap.",
      note: "For one success in the past, say \"managed to\" or \"was able to\". With \"could\", people do not know if you did it. (Step 6)",
      habit: true
    },
    {
      wrong: "I would be at the airport tomorrow to pick you up.",
      right: "I will be at the airport tomorrow to pick you up.",
      note: "A real plan takes \"will\". After \"would\", the listener waits for a \"but\" or an \"if\". (Step 10)",
      habit: true
    },
    {
      wrong: "Our train can be late tonight.",
      right: "Our train might be late tonight.",
      note: "People will understand you. But for \"perhaps, this time\", others say might, may or could. \"Can\" is for what happens in general. (Step 7)",
      habit: true
    },
    {
      wrong: "I may be can come at six.",
      right: "I might come at six.",
      note: "\"Might\" already means perhaps. Put the verb straight after it. \"Maybe I can come at six\" is also right. (Step 9)",
      habit: true
    },
    {
      wrong: "I didn't able to find your house.",
      right: "I couldn't find your house.",
      note: "\"Able\" does not follow \"didn't\". Say \"couldn't\" or \"wasn't able to\". (Step 6)",
      habit: true
    },
    {
      wrong: "Am I audible?",
      right: "Can you hear me?",
      note: "\"Am I audible?\" is understood in India, and rare in other countries. With hear and see, ask with \"can\". (Step 4)",
      habit: true
    },
    {
      wrong: "My daughter can plays the piano.",
      right: "My daughter can play the piano.",
      note: "After \"can\" the verb has nothing added, even with he or she. (Step 2)"
    },
    {
      wrong: "I will can meet you after lunch.",
      right: "I'll be able to meet you after lunch.",
      note: "\"Can\" does not follow \"will\". Say \"be able to\". (Step 5)"
    },
    {
      wrong: "How I can reach your office?",
      right: "How can I reach your office?",
      note: "In a question, \"can\" comes before the person, also after how, where and when. (Step 4)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "My grandmother can ___ four languages.",
      options: [
        "speak",
        "speaks",
        "to speak"
      ],
      answer: 0,
      why: "After \"can\" the verb has nothing added: no -s and no \"to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I can to pick you up at six.",
      answers: [
        "I can pick you up at six.",
        "I am able to pick you up at six.",
        "I could pick you up at six."
      ],
      why: "There is no \"to\" after \"can\". The verb follows at once."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "can",
        "you",
        "see",
        "my",
        "screen",
        "now"
      ],
      end: "?",
      answers: [
        "Can you see my screen now?"
      ],
      also: [
        "Now can you see my screen?"
      ],
      why: "To ask, \"can\" comes first, then the person, then the plain verb. No \"do\" is needed.",
      step: 4
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "The shop was closed yesterday, so I ___ buy any milk. (can, not)",
      answers: [
        "couldn't",
        "could not",
        "wasn't able to",
        "was not able to",
        "was unable to",
        "didn't manage to"
      ],
      why: "Yesterday is past, and the past of \"can't\" is \"couldn't\". \"Wasn't able to\" says the same."
    },
    {
      t: "choose",
      stage: 1,
      step: 10,
      q: "Kavita says: \"I would come to dinner, but I have a fever.\" Will she come?",
      options: [
        "No",
        "Yes",
        "Perhaps"
      ],
      answer: 0,
      why: "\"Would\" shows that coming is only imagined, and \"but\" gives the real reason. For a real plan she would say \"I'll come\"."
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "The",
        "train",
        "be",
        "late",
        "because",
        "of",
        "the",
        "rain."
      ],
      gap: 2,
      word: "might",
      options: [
        "might",
        "maybe",
        "may be"
      ],
      why: "\"Might\" goes before the verb \"be\". \"Maybe\" does not go between the train and its verb, and \"may be\" already has a \"be\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I would be in Chennai tomorrow, so we can meet.",
      answers: [
        "I will be in Chennai tomorrow, so we can meet.",
        "I am in Chennai tomorrow, so we can meet.",
        "I am going to be in Chennai tomorrow, so we can meet.",
        "I shall be in Chennai tomorrow, so we can meet.",
        "Tomorrow I will be in Chennai, so we can meet.",
        "Tomorrow I am in Chennai, so we can meet.",
        "I will be in Chennai tomorrow, so we could meet."
      ],
      why: "Your trip is real, so \"will\". After \"would\", the listener waits for a \"but\" or an \"if\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "I have never walked there, but I ___ say it takes ten minutes. (will / would, a soft guess)",
      answers: [
        "would",
        "'d"
      ],
      why: "\"I would say\", in speech \"I'd say\", gives a guess softly."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "After ten lessons, you will ___ drive on your own.",
      options: [
        "can",
        "be able to",
        "able to"
      ],
      answer: 1,
      why: "\"Can\" does not follow \"will\". Use \"be able to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "My sister can able to drives a car.",
      answers: [
        "My sister can drive a car.",
        "My sister is able to drive a car."
      ],
      why: "Say \"can\" or \"is able to\", not both. After either one the verb is plain: drive."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "I am not sure about Sunday. I ___ come to the party.",
      options: [
        "can't",
        "may not",
        "would not"
      ],
      answer: 1,
      why: "\"May not\" means perhaps not. \"Can't\" means that it is not possible, and then you are sure."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Do you can come to my house on Sunday?",
      answers: [
        "Can you come to my house on Sunday?",
        "Could you come to my house on Sunday?",
        "Will you be able to come to my house on Sunday?",
        "Are you able to come to my house on Sunday?",
        "Would you be able to come to my house on Sunday?"
      ],
      why: "A question with \"can\" has no \"do\". \"Can\" itself moves to the front."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "Rohan says: \"I was able to get two tickets last night.\" Does he have the tickets?",
      options: [
        "Yes",
        "No",
        "We do not know"
      ],
      answer: 0,
      why: "\"Was able to\" means that he tried, and it worked. \"Managed to\" says the same."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "Meera sees dark clouds. She thinks that rain is possible this evening. What does she say?",
      options: [
        "It can rain in June.",
        "It might rain this evening.",
        "It would rain this evening."
      ],
      answer: 1,
      why: "\"Might\" is \"perhaps, this time\". \"Can\" only says that it happens sometimes, and \"would\" is for what is imagined."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "It will work.",
        "It should work.",
        "It might work.",
        "It can't work."
      ],
      right: [
        "I am sure it will.",
        "I expect it to.",
        "Perhaps. I do not know.",
        "I am sure it is impossible."
      ],
      why: "One small word tells the listener how sure you are. Choose it on purpose, above all in an estimate.",
      step: 8
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "Which sentence means \"perhaps she is not at home\"?",
      options: [
        "She might not be at home.",
        "She could not be at home.",
        "She can't be at home."
      ],
      answer: 0,
      why: "\"Might not\" means perhaps not. \"Could not\" and \"can't\" say that it is impossible."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I have not been ___ to sleep well this week. (can)",
      answers: [
        "able"
      ],
      why: "After \"have been\", use \"able to\": have not been able to sleep."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "The lock was stuck, but in the end we ___ open the door.",
      options: [
        "could",
        "managed to",
        "can"
      ],
      answer: 1,
      why: "One success, one time: \"managed to\" or \"were able to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I didn't able to sleep last night.",
      answers: [
        "I couldn't sleep last night.",
        "I wasn't able to sleep last night.",
        "I was unable to sleep last night.",
        "I didn't manage to sleep last night.",
        "Last night I couldn't sleep.",
        "Last night I wasn't able to sleep.",
        "Last night I was unable to sleep."
      ],
      why: "\"Able\" does not follow \"did\". Say \"couldn't\", or \"wasn't able to\"."
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "Grandpa",
        "might",
        "able",
        "to",
        "walk",
        "again",
        "by",
        "June."
      ],
      gap: 2,
      word: "be",
      options: [
        "be",
        "is",
        "can"
      ],
      why: "After \"might\" comes the plain verb \"be\", then \"able to\": might be able to walk."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I'm not sure, but it can rain this evening.",
      answers: [
        "I'm not sure, but it might rain this evening.",
        "I'm not sure, but it may rain this evening.",
        "I'm not sure, but it could rain this evening.",
        "I'm not sure, but it will probably rain this evening.",
        "I'm not sure, but I think it will rain this evening."
      ],
      why: "You are not sure about one evening: might, may or could. \"Can\" here is a common habit in India. Keep it for what happens in general: \"It can rain in June.\""
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "My keys ___ in the car. (maybe / may be)",
      answers: [
        "may be",
        "might be",
        "could be"
      ],
      why: "A verb is needed here, so two words: \"may be\". The one word \"maybe\" usually starts a sentence: \"Maybe my keys are in the car.\""
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "It is only an idea so far. A new kitchen ___ cost about two lakh rupees. (will / would)",
      answers: [
        "would",
        "'d"
      ],
      why: "Nothing is decided, so the kitchen is still imagined: would. Once you order it, you say \"will cost\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Stand-up. Last night, after two failed tries, you finished the database migration.",
      plain: "Yesterday night I could complete the migration.",
      answers: [
        "I managed to complete the migration last night.",
        "Last night I was able to complete the migration.",
        "I completed the migration last night."
      ],
      need: [
        {
          label: "Say that you did it: \"managed to\", \"was able to\", or the plain past",
          any: [
            "managed to",
            "was able to",
            "were able to",
            "finally able to",
            "just able to",
            "completed",
            "finished",
            "succeeded in",
            "got the migration",
            "got it done",
            "got it through",
            "is done",
            "is complete",
            "went through",
            "migrated",
            "finally",
            "successfully"
          ]
        },
        {
          label: "Say when: last night",
          any: [
            "last night",
            "yesterday evening",
            "late yesterday",
            "yesterday"
          ]
        }
      ],
      avoid: [
        {
          label: "\"could complete\" does not tell the team that you did it",
          any: [
            "could complete",
            "could finish",
            "could do",
            "could able",
            "could get"
          ]
        },
        {
          label: "\"yesterday night\" is a habit: the standard phrase is \"last night\"",
          any: [
            "yesterday night"
          ]
        },
        {
          label: "With \"last night\", use the plain past, not \"have completed\"",
          any: [
            "have completed",
            "have finished",
            "have managed",
            "have been able",
            "has been completed",
            "has completed"
          ]
        }
      ],
      bad: [
        "I could complete the migration last night.",
        "I managed to complete the migration yesterday night.",
        "Last night I could finish the migration."
      ],
      why: "One success on one occasion takes \"managed to\" or \"was able to\", or simply the past: \"I completed\". The standard phrase for the time is \"last night\".",
      step: 6
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Email to your team. Your leave on Monday and Tuesday is approved, and Farhan has agreed to cover.",
      plain: "I would be on leave on Monday and Tuesday. Farhan would handle the release.",
      answers: [
        "I will be on leave on Monday and Tuesday. Farhan will handle the release.",
        "I'll be on leave on Monday and Tuesday, and Farhan will handle the release.",
        "I am on leave on Monday and Tuesday. Farhan is handling the release.",
        "I will be on leave on Monday and Tuesday, so Farhan will look after the release."
      ],
      need: [
        {
          label: "Your leave, as a real plan",
          any: [
            "on leave",
            "be off",
            "be away",
            "be out",
            "am off",
            "am away",
            "am out",
            "taking leave",
            "out of office",
            "out of the office",
            "not be in",
            "not be working",
            "not be available",
            "tuesday off",
            "days off",
            "on holiday",
            "on vacation",
            "not be at work",
            "not working"
          ]
        },
        {
          label: "Who covers: Farhan",
          any: [
            "farhan"
          ]
        }
      ],
      avoid: [
        {
          label: "A real plan takes \"will\", not \"would\"",
          any: [
            "would be on leave",
            "would be off",
            "would be away",
            "would be out",
            "would not be",
            "would handle",
            "would be handling",
            "would take",
            "would be taking",
            "would look after",
            "would be looking",
            "would cover",
            "would be covering",
            "would manage"
          ]
        }
      ],
      bad: [
        "I would be on leave on Monday and Tuesday. Farhan will handle the release.",
        "I will be on leave on Monday and Tuesday. Farhan would handle the release."
      ],
      why: "Both facts are real and decided, so both take \"will\" (or the present for a fixed plan). \"would\" would make the reader look for an \"if\".",
      step: 10
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "You join a client call and unmute. Check the sound and your shared screen.",
      plain: "Hello, am I audible? Is my screen visible?",
      answers: [
        "Hello, can you hear me? Can you see my screen?",
        "Hi everyone, can you hear me and see my screen?",
        "Hello, can everyone hear me? And can you see my screen?"
      ],
      need: [
        {
          label: "Ask about the sound with \"hear me\"",
          any: [
            "hear me"
          ]
        },
        {
          label: "Ask about the screen: \"Can you see my screen?\"",
          any: [
            "see my screen",
            "see the screen",
            "see it",
            "see my slides",
            "see the slides",
            "see this",
            "see my shared screen",
            "my screen",
            "the screen",
            "my slides"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Am I audible?\" is a habit in India: ask \"Can you hear me?\"",
          any: [
            "audible"
          ]
        }
      ],
      bad: [
        "Hello, am I audible? Can you see my screen?",
        "Am I audible to everyone? Is my screen visible?",
        "Can you see my screen?"
      ],
      why: "With hear and see, English asks with \"can\". \"Am I audible?\" is understood in India and rare elsewhere.",
      step: 4
    },
    {
      t: "build",
      stage: 3,
      start: "I can join the call.",
      why: "\"can\" cannot follow \"will\", so it turns into \"be able to\". \"probably\" goes straight after \"will\".",
      steps: [
        {
          add: "will",
          answers: [
            "I will be able to join the call."
          ],
          bad: [
            "I will can join the call.",
            "I will able to join the call.",
            "I can will join the call."
          ]
        },
        {
          add: "after three",
          answers: [
            "I will be able to join the call after three.",
            "After three, I will be able to join the call."
          ],
          bad: [
            "I will can join the call after three.",
            "I will be able join the call after three."
          ]
        },
        {
          add: "probably",
          answers: [
            "I will probably be able to join the call after three.",
            "After three, I will probably be able to join the call.",
            "I probably will be able to join the call after three."
          ],
          bad: [
            "I will probably can join the call after three.",
            "I will probably able to join the call after three."
          ]
        }
      ],
      step: 5
    },
    {
      t: "dictate",
      stage: 3,
      say: "I can't join today, but I can join tomorrow.",
      answers: [
        "I cannot join today, but I can join tomorrow."
      ],
      why: "Listen for the vowel. \"can't\" is long and strong. \"can\" before a verb is short and weak: kuhn.",
      step: 3
    },
    {
      t: "dictate",
      stage: 3,
      say: "I'd say it would take about two days.",
      answers: [
        "I would say it would take about two days."
      ],
      why: "\"I'd\" is \"I would\". The small d is easy to miss: it is \"I'd say\", not \"I say\".",
      step: 10
    },
    {
      t: "say",
      stage: 3,
      text: "I can join at ten, but I can't stay after eleven.",
      step: 3
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "She can swim.",
        "You can sit here.",
        "I can hear a dog.",
        "Summers can be hard."
      ],
      right: [
        "she knows how to do it",
        "it is allowed",
        "it is what I notice now",
        "it happens in some years"
      ],
      why: "One word, four uses. The rest of the sentence shows which one it is."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "I",
        "can",
        "smell",
        "something",
        "burning"
      ],
      answers: [
        "I can smell something burning."
      ],
      why: "With smell, see and hear, use \"can\" for what you notice now."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "A guard says: \"You can leave your shoes here.\" What does he mean?",
      options: [
        "It is allowed.",
        "It is an order.",
        "He is not sure."
      ],
      answer: 0,
      why: "\"Can\" gives permission here. You are free to do it or not."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "\"It ___ take an hour,\" said the driver. He was not sure. (might / mights)",
      answers: [
        "might"
      ],
      why: "Might, may, can, will and would never take an -s, also after it."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "He doesn't can eat spicy food.",
      answers: [
        "He can't eat spicy food.",
        "He cannot eat spicy food.",
        "He doesn't eat spicy food.",
        "He isn't able to eat spicy food."
      ],
      why: "\"Not\" joins \"can\": can't. There is no \"doesn't\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "we",
        "can't",
        "find",
        "a",
        "parking",
        "space"
      ],
      answers: [
        "We can't find a parking space."
      ],
      why: "The person, then \"can't\", then the verb with nothing added."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Neha is not answering. She ___ be asleep. I am not sure. (can / might)",
      answers: [
        "might"
      ],
      why: "You are guessing about this moment, and you are not sure: might."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"Hill roads can be dangerous.\" What is this about?",
      options: [
        "one road, tonight",
        "hill roads in general"
      ],
      answer: 1,
      why: "\"Can\" says what is sometimes true, in general."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "She maybe at the bank.",
      answers: [
        "She may be at the bank.",
        "She might be at the bank.",
        "Maybe she is at the bank.",
        "She could be at the bank.",
        "Perhaps she is at the bank.",
        "She is maybe at the bank."
      ],
      why: "\"She\" needs a verb. \"May be\" in two words has the verb \"be\"."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "where",
        "can",
        "I",
        "charge",
        "my",
        "phone"
      ],
      end: "?",
      answers: [
        "Where can I charge my phone?"
      ],
      why: "The question word first, then \"can\", then the person."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I'll can carry it myself.",
      answers: [
        "I'll be able to carry it myself.",
        "I can carry it myself.",
        "I'll carry it myself."
      ],
      why: "\"Can\" does not follow \"will\". Say \"be able to\", or use only one of the two words."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write six sentences about your own life: one thing you can do well, one thing you can't do, one thing you could do as a child, one thing you managed to do this week, one thing that might happen on Sunday, and one thing you will be able to do next year.",
      min: 6,
      checklist: [
        "After can, could and might, the verb has nothing added",
        "The one success this week takes \"managed to\" or \"was able to\"",
        "\"might\" for Sunday, and \"will be able to\" for next year"
      ],
      model: "I can cook a full meal for ten people. I can't swim, so I stay near the beach. As a child I could name every cricketer in the Indian team. This week I managed to repair our old mixer. My cousins might visit us on Sunday, but they haven't decided yet. My daughter is learning to drive, and next year she'll be able to take me to work."
    },
    {
      kind: "speak",
      ask: "Give your next stand-up update aloud, about your real work: one thing you managed to do, one thing you could not do and why, what you will be able to do today, and one risk.",
      secs: 60,
      checklist: [
        "One success with \"managed to\" or \"was able to\", not \"could\"",
        "One risk with \"might\", \"may\" or \"could\"",
        "No \"can able to\", and \"will\" (not \"would\") for real plans"
      ],
      model: "Yesterday I managed to fix the timeout in the payment job. I couldn't test it on staging, because the environment was down all afternoon. Today I'll run the tests, and I should be able to raise the pull request by four. One risk: the fix might not cover very large files, so the job could still fail for one client. I'll know by lunch."
    }
  ],
  probe: [
    10,
    18,
    21
  ],
  see: [
    "t:requests",
    "t:ought-need",
    "t:modal-have",
    "t:if",
    "t:future",
    "u:sn-weak-forms",
    "u:sn-short-forms",
    "u:sp-estimate"
  ]
};
