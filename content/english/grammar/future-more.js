// Grammar topic "future-more". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "future-more",
  name: "Future continuous and future perfect tenses",
  title: "I will be working, I will have finished",
  level: "next",
  needs: [
    "future"
  ],
  hook: "At six I'll be driving: I am in the middle of it then. By six I'll have reached home: it is done before then.",
  use: "To say what you will be in the middle of at a future time, what will be finished before a future time, and to ask about plans politely.",
  glance: {
    cols: [
      "You want to",
      "In the middle then",
      "Done before then"
    ],
    rows: [
      [
        "Say it",
        "I'*ll be cooking* at six.",
        "I'*ll have cooked* by six."
      ],
      [
        "Say no",
        "I *won't be* cooking.",
        "I *won't have* cooked."
      ],
      [
        "Ask",
        "*Will* you *be* cooking?",
        "*Will* you *have* cooked?"
      ],
      [
        "Answer",
        "Yes, I *will*. No, I *won't*.",
        "Yes, I *will*. No, I *won't*."
      ],
      [
        "Time words",
        "*at* six, this time tomorrow",
        "*by* six, by then"
      ]
    ]
  },
  steps: [
    {
      name: "When do I say I'll be doing?",
      say: [
        "Think of a time in the future, and see yourself in the middle of an action at that time. It starts before that time and goes on after it. Use *will be* with *-ing*."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "The middle of an action at a future time",
              "At nine tonight I'*ll be watching* the match."
            ],
            [
              "Why someone should not call or come",
              "Don't ring at two. The baby *will be sleeping*."
            ],
            [
              "What you see when you think of a day",
              "This time next week we'*ll be swimming* in the sea!"
            ],
            [
              "What is already in the plan",
              "I'*ll be passing* your house anyway. Shall I bring it?"
            ]
          ],
          note: "Words that often come with it: at six, this time tomorrow, when you come, all day tomorrow."
        }
      ],
      not: {
        wrong: "Don't call at eight. I'll having dinner then.",
        right: "Don't call at eight. I'll be having dinner then."
      },
      try: [
        {
          q: "\"At ten I'll be flying to Dubai.\" What is true at ten?",
          options: [
            "The person is in the air.",
            "The person has landed.",
            "The person is buying the ticket."
          ],
          answer: 0,
          why: "At ten, the flight has started and has not ended."
        },
        {
          q: "Your friend wants to visit at three. You have a class from two to four. What do you say?",
          options: [
            "I'll study at three.",
            "I'll be studying at three."
          ],
          answer: 1,
          why: "At three you are in the middle of the class. \"I'll study at three\" means that you start at three."
        },
        {
          q: "This time tomorrow ___ on the beach!",
          options: [
            "we'll be lying",
            "we've been lying",
            "we lie"
          ],
          answer: 0,
          why: "You see yourself in the middle of it at a future time: will be lying."
        }
      ]
    },
    {
      name: "How do I make it?",
      say: [
        "You need three parts: *will*, *be*, and the verb with *-ing*. It is the same for every person. Do not drop \"be\"."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "I, you, we, they",
              "They'*ll be waiting* outside."
            ],
            [
              "he, she, it",
              "She'*ll be waiting* outside."
            ],
            [
              "Say no",
              "I *won't be using* the car."
            ],
            [
              "Ask",
              "*Will* you *be using* the car?"
            ],
            [
              "Ask with a question word",
              "Where *will* you *be staying*?"
            ],
            [
              "Answer",
              "Yes, I *will*. No, I *won't*."
            ]
          ]
        }
      ],
      not: {
        wrong: "I will waiting for you at the gate.",
        right: "I will be waiting for you at the gate."
      },
      try: [
        {
          q: "At noon tomorrow Neha ___ her exam.",
          options: [
            "will writing",
            "will be writing",
            "will be write"
          ],
          answer: 1,
          why: "All three parts: will, be, and the -ing word."
        },
        {
          q: "My uncle ___ with us this time.",
          options: [
            "won't be staying",
            "doesn't will be staying"
          ],
          answer: 0,
          why: "Will + not = won't. Then \"be\" and the -ing word."
        },
        {
          q: "What ___ at the party?",
          options: [
            "you will be wearing",
            "will be you wearing",
            "will you be wearing"
          ],
          answer: 2,
          why: "\"Will\", then the person, then \"be\" and the -ing word."
        }
      ]
    },
    {
      name: "Will you come, or will you be coming?",
      say: [
        "*Will you come?* can sound like a request. *Will you be coming?* only asks what is already planned. It is softer, so use it with guests, older people and anyone you do not want to push."
      ],
      tables: [
        {
          cols: [
            "It can sound like a request",
            "It only asks about the plan"
          ],
          rows: [
            [
              "*Will* you *stay* for dinner? (Please stay!)",
              "*Will* you *be staying* for dinner? (I need to know.)"
            ],
            [
              "*Will* you *drive*?",
              "*Will* you *be driving* or taking the train?"
            ],
            [
              "*Will* you *use* this chair?",
              "*Will* you *be using* this chair?"
            ]
          ],
          note: "\"Are you staying for dinner?\" is also polite and very common."
        }
      ],
      tip: "A good use at home and in shops: \"Will you be taking this with you?\" You ask about the plan, and you do not push.",
      to: [
        "requests",
        "future"
      ],
      try: [
        {
          q: "You want to borrow your sister's scooter. Which question is a soft way to start?",
          options: [
            "Give me your scooter tonight.",
            "Will you be using your scooter tonight?"
          ],
          answer: 1,
          why: "You ask only about her plan. She can say yes or no without feeling pushed."
        },
        {
          q: "\"Will you be eating with us, Uncle?\" What does the speaker want to know?",
          options: [
            "His plan for the meal",
            "Why he eats so much",
            "If he can cook"
          ],
          answer: 0,
          why: "The question asks what he has already planned."
        },
        {
          q: "Will you ___ the pool today, sir?",
          options: [
            "be use",
            "using",
            "be using"
          ],
          answer: 2,
          why: "After \"will you\", keep both parts: be and using."
        }
      ]
    },
    {
      name: "When do I say I'll have done?",
      say: [
        "Think of a time in the future, and look back from it. The action is *finished before that time*. Use *will have* with the third form, often with *by*."
      ],
      tables: [
        {
          cols: [
            "The future time",
            "Finished before it"
          ],
          rows: [
            [
              "*By* eight",
              "I'*ll have put* the kids to bed."
            ],
            [
              "*By* the end of the year",
              "She'*ll have saved* enough for a scooter."
            ],
            [
              "*By* then",
              "Come at nine. We'*ll have eaten* by then."
            ],
            [
              "*In* two years",
              "In two years he'*ll have finished* college."
            ]
          ]
        }
      ],
      not: {
        wrong: "By noon I will be cleaned the house.",
        right: "By noon I will have cleaned the house."
      },
      try: [
        {
          q: "\"By Sunday I'll have read this book.\" When does the person read the last page?",
          options: [
            "After Sunday",
            "On Monday morning",
            "On Sunday or before it"
          ],
          answer: 2,
          why: "\"By Sunday\" and \"will have read\" mean that it is finished not later than Sunday."
        },
        {
          q: "The film ends at nine. At half past nine it ___.",
          options: [
            "will have ended",
            "will be ending"
          ],
          answer: 0,
          why: "At half past nine you look back: it is already over."
        },
        {
          q: "Which one says that the action is over by then?",
          options: [
            "At seven I'll be ironing my shirt.",
            "By seven I'll have ironed my shirt."
          ],
          answer: 1,
          why: "\"Will have ironed\" is done before seven. \"Will be ironing\" is in the middle at seven."
        }
      ]
    },
    {
      name: "What comes after will have?",
      say: [
        "After *will have*, use the third form: *finished*, *gone*, *eaten*. It is the same for every person: always \"have\", never \"has\"."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "I, you, we, they",
              "We'*ll have left* by then."
            ],
            [
              "he, she, it",
              "The train *will have left* by then."
            ],
            [
              "Say no",
              "I *won't have finished* by five."
            ],
            [
              "Ask",
              "*Will* you *have finished* by five?"
            ],
            [
              "Answer",
              "Yes, I *will*. No, I *won't*."
            ]
          ],
          note: "In fast speech \"will have\" sounds like \"will of\". Never write \"of\"."
        }
      ],
      not: {
        wrong: "By noon she will has cooked everything.",
        right: "By noon she will have cooked everything."
      },
      to: [
        "verbs3"
      ],
      try: [
        {
          q: "By June my son will have ___ all his exams.",
          options: [
            "wrote",
            "written",
            "write"
          ],
          answer: 1,
          why: "write, wrote, written. After \"will have\", use the third form."
        },
        {
          q: "The guests ___ by midnight.",
          options: [
            "will has gone",
            "will have went",
            "will have gone"
          ],
          answer: 2,
          why: "After \"will\", always \"have\". Then the third form: gone."
        },
        {
          q: "___ the paint have dried by tomorrow?",
          options: [
            "Will",
            "Does"
          ],
          answer: 0,
          why: "The question starts with \"will\". Then comes the thing, then \"have\"."
        }
      ]
    },
    {
      name: "by or until?",
      say: [
        "*By* Friday: one action, on Friday or before it. *Until* Friday: something goes on, and it stops on Friday. \"Till\" means the same as \"until\"."
      ],
      tables: [
        {
          cols: [
            "by: it is done before then",
            "until: it goes on up to then"
          ],
          rows: [
            [
              "I'll be home *by* seven.",
              "I'll be at the shop *until* seven."
            ],
            [
              "Please pay *by* the tenth.",
              "The sale is on *until* the tenth."
            ],
            [
              "She'll have finished *by* noon.",
              "She'll be cooking *until* noon."
            ]
          ],
          note: "Can you add \"all the time\"? Then use \"until\". Is it one action with a last date? Then use \"by\"."
        }
      ],
      not: {
        wrong: "I will give you the money till Friday.",
        right: "I will give you the money by Friday."
      },
      to: [
        "time-clauses"
      ],
      try: [
        {
          q: "We must return the library books ___ Monday, or we pay a fine.",
          options: [
            "by",
            "until"
          ],
          answer: 0,
          why: "You return them once, and Monday is the last day: by."
        },
        {
          q: "The museum is open ___ six.",
          options: [
            "by",
            "until"
          ],
          answer: 1,
          why: "Being open goes on, and it stops at six: until."
        },
        {
          q: "Papa will be in hospital ___ Thursday. Then he'll come home.",
          options: [
            "until",
            "by"
          ],
          answer: 0,
          why: "He stays there all the time up to Thursday: until."
        }
      ]
    },
    {
      name: "What comes after by the time?",
      say: [
        "After *by the time*, *when* and *before*, use the present, not \"will\". The other half has *will have* or *will be*."
      ],
      tables: [
        {
          cols: [
            "The present",
            "The other half"
          ],
          rows: [
            [
              "*By the time* you *wake* up,",
              "I'*ll have left*."
            ],
            [
              "*By the time* he *gets* here,",
              "the food *will have gone* cold."
            ],
            [
              "*When* you *come* out of the station,",
              "I'*ll be standing* near the gate."
            ],
            [
              "*Before* it *gets* dark,",
              "we'*ll have reached* the hotel."
            ]
          ],
          note: "\"By\" goes before a time: by six. \"By the time\" goes before a person and a verb: by the time she comes."
        }
      ],
      not: {
        wrong: "By the time you will get this letter, I'll have left.",
        right: "By the time you get this letter, I'll have left."
      },
      to: [
        "time-clauses"
      ],
      try: [
        {
          q: "By the time the taxi ___, we'll have packed.",
          options: [
            "comes",
            "will come",
            "come"
          ],
          answer: 0,
          why: "After \"by the time\", use the present. The taxi is \"it\", so: comes."
        },
        {
          q: "When you land, I ___ for you at the exit.",
          options: [
            "have waited",
            "'ll be waiting"
          ],
          answer: 1,
          why: "At the moment when you land, the waiting is going on: will be waiting."
        },
        {
          q: "They'll have eaten all the cake ___ we get there.",
          options: [
            "by",
            "until",
            "by the time"
          ],
          answer: 2,
          why: "\"We get there\" has a person and a verb, so say \"by the time\"."
        }
      ]
    },
    {
      name: "I'll call, I'll be calling, or I'll have called?",
      say: [
        "Look at the clock. Does the action *start* then? Is it *in the middle* then? Is it *over* before then? Each one has its own form."
      ],
      tables: [
        {
          cols: [
            "At six o'clock",
            "Say"
          ],
          rows: [
            [
              "It starts",
              "I'*ll cook* at six."
            ],
            [
              "It is in the middle",
              "I'*ll be cooking* at six."
            ],
            [
              "It is over",
              "I'*ll have cooked* by six."
            ]
          ]
        },
        {
          title: "One evening",
          cols: [
            "What to tell a friend",
            "Why"
          ],
          rows: [
            [
              "Don't come at six. I'*ll be cooking*.",
              "I will be busy at six."
            ],
            [
              "Come at eight. I'*ll have cooked* by then.",
              "The food will be ready."
            ],
            [
              "When you come, we'*ll eat*.",
              "You come first. Then we start."
            ]
          ]
        }
      ],
      tip: "Listen for the small word. \"At six\" often goes with \"will be\" + -ing. \"By six\" often goes with \"will have\".",
      try: [
        {
          q: "\"When the bell rings, the children will run out.\" When do they start to run?",
          options: [
            "Before the bell",
            "After the bell"
          ],
          answer: 1,
          why: "Plain \"will\" starts the action at that moment."
        },
        {
          q: "You can use the oven at four. I ___ my cake by then.",
          options: [
            "'ll have baked",
            "'ll be baking",
            "'m baking"
          ],
          answer: 0,
          why: "The oven is free at four, so the baking is over: will have baked."
        },
        {
          q: "Call me at ten, not at nine. At nine I ___ the kids to school.",
          options: [
            "'ll have driven",
            "drove",
            "'ll be driving"
          ],
          answer: 2,
          why: "At nine you are in the middle of it, so you cannot talk: will be driving."
        }
      ]
    },
    {
      name: "When is plain will enough?",
      say: [
        "Very often. For a promise or something you decide now, say *I'll do it*. With *know*, *want*, *need*, *like* and *be*, do not add -ing."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "You decide now, or promise",
              "I'*ll help* you with that bag."
            ],
            [
              "Know, want, need, like",
              "We'*ll know* the result on Monday."
            ],
            [
              "Be",
              "I'*ll be* tired tomorrow."
            ],
            [
              "Done by a time: two ways, both right",
              "I'*ll finish* it by noon. I'*ll have finished* it by noon."
            ]
          ],
          note: "\"I'll have finished\" only makes it stronger: before noon it is over. In shops you may hear \"Will you be needing a bag?\" That is only a soft way to ask; for a plain fact, say \"I'll need a bag\"."
        }
      ],
      not: {
        wrong: "You will be liking this restaurant.",
        right: "You will like this restaurant."
      },
      to: [
        "future"
      ],
      try: [
        {
          q: "\"This box is heavy!\" \"Wait, ___ you.\"",
          options: [
            "I'll be helping",
            "I'll help",
            "I'll have helped"
          ],
          answer: 1,
          why: "You decide and offer at this moment, so plain \"I'll help\"."
        },
        {
          q: "Tomorrow we ___ the name of the winner.",
          options: [
            "'ll know",
            "'ll be knowing"
          ],
          answer: 0,
          why: "\"Know\" takes no -ing, also in the future."
        },
        {
          q: "Which one is right for a promise?",
          options: [
            "I'll never have forgotten this day.",
            "I'll never forget this day."
          ],
          answer: 1,
          why: "A promise takes plain \"will\": I'll never forget."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I'll be cooking when you get back.",
        "Will you be eating at home tonight?",
        "I'll have finished by eight.",
        "We'll have eaten by then."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "I'll be waiting outside.",
        "I'll be driving, so please text me.",
        "Will you be home by six?",
        "This time tomorrow I'll be on the train."
      ]
    },
    {
      name: "Travel and shops",
      ex: [
        "How long will you be staying?",
        "Will you be paying by card?",
        "By the time we get there, it'll have closed.",
        "The shop is open until nine."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'll be working from home tomorrow.",
        "I'll have sent it by Friday.",
        "Will you be joining the call?",
        "I'll be in a meeting until four."
      ]
    }
  ],
  talk: {
    title: "A short talk: picking up a friend",
    lines: [
      [
        "Sana",
        "My train gets in at seven. *Will* you *be working* then?"
      ],
      [
        "Nikhil",
        "No, I'*ll have finished* by six. I'*ll be waiting* at the main gate."
      ],
      [
        "Sana",
        "Lovely. *Will* your parents *be staying* with you this week?"
      ],
      [
        "Nikhil",
        "Yes, *until* Sunday. My mother'*ll be cooking* all day for you!"
      ],
      [
        "Sana",
        "Oh, but I'*ll have eaten* on the train."
      ],
      [
        "Nikhil",
        "By the time you *see* her food, you'*ll have forgotten* that."
      ],
      [
        "Sana",
        "All right! I'*ll call* you when I *arrive*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Giving a deadline: done before then",
        r: "\"will have\" with the third form, usually with \"by\". It will be finished before that future point.",
        ex: [
          "By Friday I will have finished the report.",
          "By the end of the month we will have closed 40 tickets.",
          "Will you have tested it by then?"
        ]
      },
      {
        name: "What will be going on at a future time",
        r: "\"will be\" with -ing. The action starts before that time and goes on through it.",
        ex: [
          "At ten tomorrow I will be presenting to the client.",
          "This time next week I will be sitting in the Chennai office.",
          "Don't call at two. I'll be having lunch with the client."
        ]
      },
      {
        name: "Announcing what is already arranged",
        r: "\"will be\" with -ing, with no fresh decision. It makes an announcement sound settled and calm.",
        ex: [
          "I'll be working from home tomorrow.",
          "We'll be releasing version 3 on Friday.",
          "Rohan will be joining us from the Pune office."
        ]
      },
      {
        name: "Asking about someone's plans without pressing",
        r: "\"Will you be joining?\" only asks what is already planned. \"Will you join?\" can sound like a request.",
        ex: [
          "Will you be joining the call?",
          "Will you be using the meeting room after lunch?",
          "Will you be coming to the office on Friday?"
        ]
      },
      {
        name: "How long, counted at a future point",
        r: "\"will have been\" with -ing and \"for\".",
        ex: [
          "In March I will have been working here for five years.",
          "By six we will have been testing for ten hours."
        ]
      },
      {
        name: "A guess about now",
        r: "Both forms can say what is probably going on now, or has probably happened.",
        ex: [
          "Don't call him now. He'll be sleeping.",
          "They will have landed by now.",
          "As you will have seen in my email, the date has moved."
        ]
      }
    ],
    words: "by Friday, by then, by the time, at ten tomorrow, this time next week.",
    no: [
      {
        name: "A promise or a decision made now",
        ex: "Sure, I'll send it now.",
        t: "future"
      },
      {
        name: "After by the time, when and before",
        ex: "By the time you arrive, we will have started.",
        t: "time-clauses"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "will",
        say: "I will call you at six.",
        note: "Plain \"will\": the call starts at six.",
        marks: [
          {
            k: "point",
            at: 2,
            label: "at six"
          }
        ]
      },
      {
        tab: "will be",
        say: "I will be driving at six.",
        note: "will be + -ing: at six the action is in the middle. It started before six. Never \"will driving\".",
        marks: [
          {
            k: "span",
            from: 1,
            to: 3
          },
          {
            k: "point",
            at: 2,
            label: "at six"
          }
        ]
      },
      {
        tab: "will have",
        say: "By six I will have finished the report.",
        note: "will have + the third form: done before that future point. Not \"will have finish\".",
        marks: [
          {
            k: "point",
            at: 1,
            label: "finished"
          },
          {
            k: "point",
            at: 3,
            label: "by six"
          },
          {
            k: "link",
            from: 1,
            to: 3
          }
        ]
      },
      {
        tab: "by the time",
        say: "By the time you arrive, we will have started.",
        note: "After \"by the time\" use the present, not \"will\". \"will have\" goes in the other half.",
        marks: [
          {
            k: "point",
            at: 1,
            label: "started"
          },
          {
            k: "point",
            at: 3,
            label: "you arrive"
          },
          {
            k: "link",
            from: 1,
            to: 3
          }
        ]
      },
      {
        tab: "until",
        say: "I will be working on it until six.",
        note: "\"until\" gives the end of an activity that goes on. A deadline takes \"by\": \"I will have finished by six.\"",
        marks: [
          {
            k: "span",
            from: 0,
            to: 3,
            label: "working"
          },
          {
            k: "point",
            at: 3,
            label: "until six"
          }
        ]
      }
    ]
  },
  form: [
    [
      "in progress at a future time",
      "will be + -ing",
      "At ten tomorrow I will be presenting."
    ],
    [
      "already arranged or expected",
      "will be + -ing",
      "I'll be working from home tomorrow."
    ],
    [
      "a polite question about plans",
      "will + person + be + -ing",
      "Will you be joining the call?"
    ],
    [
      "finished before a future point",
      "will have + third form",
      "By Friday I will have finished the report."
    ],
    [
      "by the time",
      "by the time + present, will have + third form",
      "By the time you arrive, we will have started."
    ],
    [
      "not",
      "won't be + -ing, won't have + third form",
      "I won't be joining today. We won't have finished by five."
    ],
    [
      "question with will have",
      "will + person + have + third form",
      "Will you have finished by Friday?"
    ],
    [
      "how long, seen from a future point",
      "will have been + -ing + for",
      "In March I will have been working here for five years."
    ]
  ],
  rules: [
    {
      r: "To say how long, counted at a future time, use \"will have been\" + -ing with \"for\". \"Will have\" + the third form is also right with live and work.",
      ex: [
        "In March I'll have been living here for five years.",
        "By six we'll have been driving for ten hours."
      ],
      more: true
    },
    {
      r: "These forms can also be a guess about now. \"He'll be sleeping\" means that he is probably asleep now. \"They'll have landed\" means that they have probably landed.",
      ex: [
        "Don't ring the bell. The baby will be sleeping.",
        "It's ten. They'll have landed by now."
      ],
      more: true
    },
    {
      r: "\"I'll be doing\" can announce a plan in a calm way, with no new decision in it.",
      ex: [
        "I'll be working from home tomorrow.",
        "Dr Shah will be seeing you today."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "by, or until?",
      cols: [
        "by + a deadline",
        "until + the end of an activity"
      ],
      rows: [
        [
          "I'll have finished the review by Friday.",
          "I'll be reviewing it until Friday.",
          "Done on or before Friday. Still going on up to Friday."
        ],
        [
          "Please reply by five.",
          "I am in meetings until five.",
          "The latest moment for one action. How long something lasts."
        ],
        [
          "We'll have moved by June.",
          "We'll stay in this office until June.",
          "Finished before June. It continues up to June."
        ]
      ],
      tip: "\"till\" means \"until\". So \"I will send it till Friday\" does not work: a deadline takes \"by\". With \"not\", \"until\" means \"not before\": \"It won't be ready until Friday.\""
    }
  ],
  say: [
    {
      r: "Say \"I'll be\" as two quick, weak beats, and stress the -ing verb.",
      ex: [
        "I'll be WORKING from home tomorrow.",
        "We'll be RELEASING on Friday."
      ]
    },
    {
      r: "In \"will have\", the word \"have\" is weak: \"uhv\". Many speakers join it to \"will\". It is never written \"will of\".",
      ex: [
        "I'll have finished by Friday. (ayl-uhv FIN-isht)",
        "We won't have finished by five. (WOHNT-uhv FIN-isht)"
      ]
    },
    {
      r: "In the polite question, the stress falls on the -ing verb, and the voice rises at the end.",
      ex: [
        "Will you be JOINING the call?",
        "Will you be USING the room after lunch?"
      ]
    }
  ],
  traps: [
    {
      wrong: "By the time you will reach the hall, the wedding will have ended.",
      right: "By the time you reach the hall, the wedding will have ended.",
      note: "After \"by the time\", use the present. Only the other half takes \"will\". (Step 7)",
      habit: true
    },
    {
      wrong: "I will finish the painting till Friday.",
      right: "I will finish the painting by Friday.",
      note: "One action with a last date takes \"by\". \"Till\" is for something that goes on. (Step 6)",
      habit: true
    },
    {
      wrong: "I will be knowing the result by Friday.",
      right: "I will know the result by Friday.",
      note: "\"Know\" takes no -ing, also in the future. (Step 9)",
      habit: true
    },
    {
      wrong: "Tomorrow at ten I will flying to Kolkata.",
      right: "Tomorrow at ten I will be flying to Kolkata.",
      note: "The -ing word needs \"be\" after \"will\". (Step 2)"
    },
    {
      wrong: "By Monday we will have pack everything.",
      right: "By Monday we will have packed everything.",
      note: "After \"will have\" comes the third form: packed. (Step 5)"
    },
    {
      wrong: "Will you be come to the wedding?",
      right: "Will you be coming to the wedding?",
      note: "After \"be\" comes the -ing word. Without \"be\", say \"Will you come?\" (Step 3)"
    },
    {
      wrong: "By Friday I will be finished the book.",
      right: "By Friday I will have finished the book.",
      note: "Done before a time takes \"will have\" + the third form. \"I will be finished by Friday\", with nothing after it, is fine. (Step 4)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "At eleven tomorrow I ___ my driving test.",
      options: [
        "will be taking",
        "will taking",
        "will be take"
      ],
      answer: 0,
      why: "An action in the middle at a future time takes all three parts: will + be + -ing."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Don't call at two. I will be ___ lunch with my in-laws. (have)",
      answers: [
        "having"
      ],
      why: "After \"will be\" comes the -ing word. Lunch will be going on at two."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "By Friday we ___ all the wedding cards.",
      options: [
        "will have written",
        "will have wrote",
        "will be written"
      ],
      answer: 0,
      why: "Finished before Friday takes will have + the third form: written."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "At nine tomorrow I will driving to the airport.",
      answers: [
        "At nine tomorrow I will be driving to the airport.",
        "I will be driving to the airport at nine tomorrow.",
        "At nine tomorrow I will drive to the airport.",
        "At nine tomorrow I am driving to the airport."
      ],
      why: "The -ing word needs \"be\" after \"will\": will be driving. \"I will drive\" is right too, but it means that you start at nine."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "will",
        "Meera",
        "be",
        "staying",
        "with",
        "us",
        "tonight"
      ],
      answers: [
        "Will Meera be staying with us tonight?"
      ],
      why: "The question starts with \"will\", then the person, then \"be\" and the -ing word.",
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "By the time the doctor ___, the fever will have gone down. (come)",
      answers: [
        "comes"
      ],
      why: "After \"by the time\", use the present. \"The doctor\" is one person, so: comes."
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "By",
        "June",
        "Arjun",
        "will",
        "finished",
        "his",
        "course."
      ],
      gap: 4,
      word: "have",
      options: [
        "have",
        "be",
        "has"
      ],
      why: "Finished before June takes \"will have\" and the third form. After \"will\" it is always \"have\"."
    },
    {
      t: "choose",
      stage: 2,
      q: "By the end of this year I ___ in this house for ten years.",
      options: [
        "will have been living",
        "will be living",
        "am living"
      ],
      answer: 0,
      why: "How long, counted at a future time, takes will have been + -ing. \"Will have lived\" is also right."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "By the time you will come home, I will have cooked dinner.",
      answers: [
        "By the time you come home, I will have cooked dinner.",
        "I will have cooked dinner by the time you come home."
      ],
      why: "After \"by the time\", use the present: you come home."
    },
    {
      t: "choose",
      stage: 3,
      step: 8,
      q: "Don't call me at four: I ___ my exam. Call at six: it ___ by then.",
      options: [
        "will be writing / will have ended",
        "will have written / will be ending",
        "have written / is ending"
      ],
      answer: 0,
      why: "At four you are in the middle of it: will be writing. \"By then\" means over before six: will have ended."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "By Friday I will packed my bags, and at ten on Saturday I will flying to Dubai.",
      answers: [
        "By Friday I will have packed my bags, and at ten on Saturday I will be flying to Dubai.",
        "By Friday I will have packed my bags, and at ten on Saturday I will fly to Dubai.",
        "By Friday I will pack my bags, and at ten on Saturday I will be flying to Dubai.",
        "By Friday I will pack my bags, and at ten on Saturday I will fly to Dubai.",
        "By Friday I will have packed my bags, and at ten on Saturday I am flying to Dubai."
      ],
      why: "\"By Friday\" means done before then: will have packed, or the simpler \"will pack\". In the middle at ten: will be flying."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "When you will land in Delhi tomorrow, I will be wait at the gate.",
      answers: [
        "When you land in Delhi tomorrow, I will be waiting at the gate.",
        "When you land in Delhi tomorrow, I will wait at the gate.",
        "I will be waiting at the gate when you land in Delhi tomorrow."
      ],
      why: "After \"when\", use the present: you land. After \"will be\" comes the -ing word: waiting."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"At six I'll be driving home.\" Where is the speaker at six?",
      options: [
        "Just getting into the car",
        "On the road, part of the way",
        "At home, with the drive over"
      ],
      answer: 1,
      why: "\"Will be\" + -ing puts you in the middle of the action at that time. The drive starts before six and ends after it."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"By six I'll have cooked dinner.\" It is half past six. Is dinner ready?",
      options: [
        "Yes, it was ready by six",
        "No, the cooking starts at six",
        "Nobody can tell from this"
      ],
      answer: 0,
      why: "\"Will have\" + the third form means done before that time."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "You want to know your aunt's plan, and you do not want to push her. Which question is softer?",
      options: [
        "Will you stay for a week?",
        "Will you be staying for a week?"
      ],
      answer: 1,
      why: "\"Will you stay?\" can sound like a request. \"Will you be staying?\" only asks what she has already planned."
    },
    {
      t: "match",
      stage: 1,
      step: 8,
      left: [
        "I'll call you at six.",
        "I'll be driving at six.",
        "I'll have reached home by six.",
        "I'll be at the shop until six."
      ],
      right: [
        "The action starts at six.",
        "The action is in the middle at six.",
        "The action is over before six.",
        "It stops at six."
      ],
      why: "The verb form and the small word (at, by, until) together show where the action sits around six."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "I'll have finished this book ___ Friday.",
      options: [
        "until",
        "by",
        "till"
      ],
      answer: 1,
      why: "One action with a last date takes \"by\". \"Until\" and \"till\" need something that goes on: \"I'll be reading it until Friday.\""
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I will return your ladder till Monday.",
      answers: [
        "I will return your ladder by Monday.",
        "I will have returned your ladder by Monday.",
        "I will return your ladder before Monday.",
        "I will return your ladder on Monday."
      ],
      why: "You return it once, so the last date takes \"by\". \"Till Monday\" would mean that it goes on all the time up to Monday."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "By the end of this year we will have ___ back the whole loan. (pay)",
      answers: [
        "paid"
      ],
      why: "After \"will have\" comes the third form: pay, paid, paid."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "This time tomorrow I will ___ sitting on a train to Goa.",
      answers: [
        "be"
      ],
      why: "The -ing word needs \"be\" after \"will\". You will be in the middle of the trip at that time."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "will",
        "you",
        "be",
        "using",
        "the",
        "car",
        "after",
        "lunch"
      ],
      answers: [
        "Will you be using the car after lunch?"
      ],
      why: "The soft question about a plan: \"will\", then the person, then \"be\" and the -ing word.",
      end: "?"
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "After this course you will be understanding Tamil films better.",
      answers: [
        "After this course you will understand Tamil films better.",
        "After this course you will be able to understand Tamil films better."
      ],
      why: "\"Understand\" takes no -ing: will understand."
    },
    {
      t: "dictate",
      stage: 3,
      step: 3,
      say: "Will you be joining us for dinner at eight?",
      why: "The \"be\" is quick and weak, so it is easy to miss. It turns a request into a soft question about a plan."
    },
    {
      t: "dictate",
      stage: 3,
      step: 5,
      say: "By Friday we'll have packed all the boxes.",
      answers: [
        "By Friday we will have packed all the boxes."
      ],
      why: "\"We'll have\" sounds like \"weel-uhv\". Both small words are there: will and have."
    },
    {
      t: "build",
      stage: 3,
      step: 8,
      start: "I'll have finished the painting.",
      why: "The last date takes \"by\" with \"will have\" + the third form. What is going on the next day takes \"will be\" + -ing.",
      steps: [
        {
          add: "by Wednesday",
          answers: [
            "I'll have finished the painting by Wednesday.",
            "By Wednesday I'll have finished the painting."
          ],
          bad: [
            "I'll have finished the painting till Wednesday.",
            "I'll have finish the painting by Wednesday."
          ]
        },
        {
          add: "so on Thursday I'll be hanging it",
          answers: [
            "I'll have finished the painting by Wednesday, so on Thursday I'll be hanging it."
          ],
          bad: [
            "I'll have finished the painting by Wednesday, so on Thursday I'll hanging it.",
            "I'll have finished the painting by Wednesday, so on Thursday I'll be hang it."
          ]
        },
        {
          add: "in the living room",
          answers: [
            "I'll have finished the painting by Wednesday, so on Thursday I'll be hanging it in the living room."
          ],
          bad: [
            "I'll have finished the painting by Wednesday, so on Thursday I'll be hanging in the living room it."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat with your director. You need to know if she plans to attend tomorrow's demo, and you do not want to press her. Ask with \"Will you be\".",
      plain: "Are you coming to the demo tomorrow or not?",
      answers: [
        "Will you be joining the demo tomorrow?",
        "Will you be attending the demo tomorrow?",
        "Will you be joining us for tomorrow's demo?",
        "Will you be coming to the demo tomorrow?"
      ],
      need: [
        {
          label: "Start with \"Will you be\", then an -ing form: \"Will you be joining\"",
          re: "\\bwill you be (\\w+ing|able to join|able to attend|able to come|there|free|available|at|in|on|sitting in|dropping in|taking part|present)\\b"
        },
        {
          label: "Name the demo",
          any: [
            "demo"
          ]
        }
      ],
      avoid: [
        {
          label: "\"or not\" presses the listener",
          any: [
            "or not"
          ]
        },
        {
          label: "After \"be\" comes the -ing form: \"be joining\"",
          any: [
            "be join",
            "be attend",
            "be come"
          ]
        }
      ],
      bad: [
        "Will you be join the demo tomorrow?",
        "Will you be joining the demo tomorrow or not?",
        "Are you coming to the demo?"
      ],
      why: "\"Will you be joining?\" asks about a plan that already exists. It leaves the other person free, so it is the safe form with seniors and clients.",
      step: 3
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Your manager asks: \"When can I see the test report?\" You are sure it will be done before the end of Thursday. Give the deadline.",
      plain: "I will finish till Thursday.",
      answers: [
        "I'll have finished it by Thursday.",
        "I'll finish it by Thursday.",
        "It will be ready by Thursday.",
        "You'll have it by Thursday.",
        "I will have finished it by the end of Thursday."
      ],
      need: [
        {
          label: "A deadline takes \"by\": \"by Thursday\"",
          any: [
            "by thursday",
            "by the end of thursday",
            "by end of day thursday",
            "by the end of the day on thursday",
            "by eod thursday",
            "by close of business on thursday"
          ]
        },
        {
          label: "A future form: \"I'll have finished\", \"I'll finish\", \"it will be ready\"",
          any: [
            "will have",
            "will be",
            "i will",
            "it will",
            "you will",
            "we will",
            "going to",
            "can see it",
            "can have it",
            "should be",
            "should have"
          ]
        }
      ],
      avoid: [
        {
          label: "\"till\" and \"until\" are not for deadlines",
          any: [
            "till thursday",
            "until thursday",
            "till the end",
            "until the end",
            "upto thursday",
            "up to thursday"
          ]
        },
        {
          label: "\"will have\" takes the third form: \"will have finished\"",
          any: [
            "will have finish",
            "will have complete",
            "will have send",
            "will have did",
            "will be finished it",
            "will finished"
          ]
        }
      ],
      bad: [
        "I will finish it till Thursday.",
        "I will have finish it by Thursday.",
        "By Thursday.",
        "I will complete it until Thursday."
      ],
      why: "A deadline takes \"by\". \"I'll have finished it by Thursday\" promises that it is done before Thursday ends. \"I'll finish it by Thursday\" is also fine.",
      step: 6
    },
    {
      t: "say",
      stage: 3,
      text: "By Friday I'll have finished the design, and on Monday I'll be presenting it.",
      step: 4
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Please keep quiet at two. My father will be ___ then. (sleep)",
      answers: [
        "sleeping"
      ],
      why: "At two he is in the middle of it, so: will be + -ing."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "\"Can I visit at seven?\" \"Not at seven, sorry. We ___ dinner. Come at nine.\"",
      options: [
        "'ll be eating",
        "'ll have eaten",
        "ate"
      ],
      answer: 0,
      why: "At seven you are in the middle of dinner: will be eating."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Come after nine. The kids will ___ gone to bed by then.",
      answers: [
        "have"
      ],
      why: "They go to bed before nine, so: will have + the third form."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Next month is our anniversary. We'll have ___ married for 25 years. (be)",
      answers: [
        "been"
      ],
      why: "You look back from next month: will have + the third form of \"be\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "The bus will has left by then.",
      answers: [
        "The bus will have left by then.",
        "The bus will leave by then."
      ],
      why: "After \"will\", always \"have\", also with he, she and it."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "The bank is open ___ four, so we have an hour. (by or until?)",
      answers: [
        "until"
      ],
      why: "Being open goes on, and it stops at four: until."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "The tailor says that my dress will be ready ___ Friday at the latest. (by or until?)",
      answers: [
        "by"
      ],
      why: "It becomes ready once, not later than Friday: by."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "By the time my sister gets here, we ___ have finished all the cake! (will or had?)",
      answers: [
        "will",
        "'ll"
      ],
      why: "The half without \"by the time\" takes \"will have\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "Don't worry, I will be paying you back tomorrow, I promise. And you will be liking the gift.",
      answers: [
        "Don't worry, I will pay you back tomorrow, I promise. And you will like the gift.",
        "Don't worry, I will be paying you back tomorrow, I promise. And you will like the gift."
      ],
      why: "\"Like\" takes no -ing: will like. For a promise, plain \"will pay\" is also the better choice."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "It's cold in Shimla. You will ___ a jacket. (need)",
      answers: [
        "need"
      ],
      why: "A plain fact about what you need takes no -ing: will need."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "we",
        "won't",
        "know",
        "the",
        "answer",
        "until",
        "Monday"
      ],
      answers: [
        "We won't know the answer until Monday."
      ],
      why: "\"Know\" takes no -ing. \"Won't ... until Monday\" means only on Monday.",
      also: [
        "Until Monday we won't know the answer."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "She won't coming to the party.",
      answers: [
        "She won't be coming to the party.",
        "She won't come to the party.",
        "She isn't coming to the party.",
        "She's not coming to the party."
      ],
      why: "The -ing word needs \"be\": won't be coming. \"Won't come\" and \"isn't coming\" are right too."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Think of a trip or a family event that is coming soon. Say what you will be doing at two times on that day, and what you will have finished before it. End with a polite question to a friend: \"Will you be ...?\"",
      secs: 45,
      checklist: [
        "\"Will be\" + -ing for the middle of an action at a time",
        "\"Will have\" + the third form with \"by\"",
        "The present after \"by the time\" or \"when\""
      ],
      model: "My cousin's wedding is on Saturday. By Friday night we'll have packed all the gifts, and my mother will have made two hundred laddoos. At eight on Saturday morning I'll be driving to the hall with my grandparents. At noon the band will be playing, and everyone will be dancing. By the time the guests leave, we'll have been on our feet for twelve hours! I'll be staying there until Sunday. Will you be coming with your family?"
    },
    {
      kind: "speak",
      ask: "Your manager asks about next week. Say what you will be doing at two fixed times, and what you will have finished by Friday. End with a polite question about her plans: \"Will you be ...?\"",
      secs: 45,
      checklist: [
        "\"will be\" + -ing for what is in progress at a time",
        "\"will have\" + third form with \"by\" for the deadline",
        "A question with \"Will you be\" + -ing"
      ],
      model: "On Monday morning I'll be running the migration, so I won't be in the stand-up. On Wednesday at three I'll be presenting the results to the client. By Friday we'll have moved all six services, and I'll have written the handover notes. By the time you get back from Delhi, we'll have switched off the old servers. Will you be joining the client call on Wednesday, or shall I send you the notes afterwards?"
    }
  ],
  probe: [
    9,
    10,
    18
  ],
  see: [
    "t:future",
    "t:time-clauses",
    "t:requests",
    "t:in-on-at",
    "u:sp-estimate",
    "u:wr-delay",
    "u:wr-status"
  ],
  advPractice: [
    8
  ]
};
