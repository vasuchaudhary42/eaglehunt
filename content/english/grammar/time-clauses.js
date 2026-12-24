// Grammar topic "time-clauses". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "time-clauses",
  name: "Time clauses: when, as soon as, until, before, after",
  title: "when it finishes, as soon as I get it, until you reply",
  level: "core",
  needs: [
    "present",
    "future"
  ],
  hook: "After when, as soon as, until, before and after, use the present, also for the future: I will call you when I get home. Only the other half takes will.",
  use: "To join two actions in time: at that moment, right after it, before it, or up to it.",
  glance: {
    cols: [
      "Word",
      "What it means",
      "Example"
    ],
    rows: [
      [
        "when",
        "at that time",
        "I'll call you *when* I *get* home."
      ],
      [
        "as soon as",
        "right after, no delay",
        "I'll come *as soon as* I *can*."
      ],
      [
        "until",
        "up to then, and then it stops",
        "Wait here *until* I *come* back."
      ],
      [
        "before",
        "earlier than that",
        "Lock the door *before* you *go*."
      ],
      [
        "after",
        "later than that",
        "We'll eat *after* Papa *comes*."
      ],
      [
        "by + a time",
        "not later than that",
        "Come *by* six."
      ]
    ]
  },
  steps: [
    {
      name: "Which time word do I need?",
      say: [
        "Ask: does it happen *at that time*, *right after*, *before*, or does it *go on up to then*? Choose the word from the table."
      ],
      tables: [
        {
          cols: [
            "Word",
            "What it means",
            "Example"
          ],
          rows: [
            [
              "when",
              "at that time",
              "*When* it gets dark, the lights come on."
            ],
            [
              "as soon as",
              "right after, with no delay",
              "*As soon as* she sits down, the cat jumps up."
            ],
            [
              "once",
              "after it is complete",
              "*Once* the paint is dry, move the chairs back."
            ],
            [
              "until, till",
              "up to that moment, and no more",
              "Boil it *until* it is soft."
            ],
            [
              "before, after",
              "earlier, later",
              "Wash the grapes *before* you eat them."
            ],
            [
              "while",
              "during that time",
              "I read *while* the baby sleeps."
            ],
            [
              "whenever",
              "every time",
              "*Whenever* I visit her, she makes kheer."
            ]
          ],
          note: "If the time word comes first, put a comma in the middle. If it comes second, no comma."
        }
      ],
      not: {
        wrong: "When the lights came on, then everyone clapped.",
        right: "When the lights came on, everyone clapped."
      },
      try: [
        {
          q: "Stay on the bus ___ it reaches the last stop. Then get off.",
          options: [
            "until",
            "while",
            "after"
          ],
          answer: 0,
          why: "You stay there up to that moment, and then you stop: until."
        },
        {
          q: "Which one says \"with no delay\"?",
          options: [
            "I'll reply when I get your message.",
            "I'll reply as soon as I get your message."
          ],
          answer: 1,
          why: "\"As soon as\" means right after, with no waiting."
        },
        {
          q: "Brush your teeth ___ you go to bed.",
          options: [
            "until",
            "while",
            "before"
          ],
          answer: 2,
          why: "Brushing comes first, and going to bed comes later: before."
        }
      ]
    },
    {
      name: "Why no will after when?",
      say: [
        "The time word already shows that you mean the future. So the verb after it stays in the *present*. Only the other half takes *will*. After he, she and it, keep the -s."
      ],
      tables: [
        {
          cols: [
            "The other half",
            "Time word + present"
          ],
          rows: [
            [
              "I'*ll* text you",
              "when I *land*."
            ],
            [
              "We'*ll* start",
              "once everyone *is* here."
            ],
            [
              "She'*ll* be happy",
              "when she *sees* this."
            ],
            [
              "Call me",
              "as soon as he *wakes* up."
            ],
            [
              "You *can* play",
              "after you *finish* your homework."
            ]
          ],
          note: "One \"will\" is enough for the whole sentence."
        }
      ],
      not: {
        wrong: "We'll leave when the rain will stop.",
        right: "We'll leave when the rain stops."
      },
      to: [
        "future",
        "present"
      ],
      try: [
        {
          q: "I'll pay you when I ___ my salary.",
          options: [
            "will get",
            "get",
            "would get"
          ],
          answer: 1,
          why: "After \"when\", use the present. The \"will\" is already in the other half."
        },
        {
          q: "As soon as the bus ___, get in quickly.",
          options: [
            "comes",
            "will come",
            "come"
          ],
          answer: 0,
          why: "The bus is \"it\", so the present is \"comes\"."
        },
        {
          q: "Which sentence is right?",
          options: [
            "Once you'll taste it, you love it.",
            "Once you will taste it, you'll love it.",
            "Once you taste it, you'll love it."
          ],
          answer: 2,
          why: "The present after \"once\", and \"will\" in the other half."
        }
      ]
    },
    {
      name: "when I finish, or when I have finished?",
      say: [
        "Both are often right. Use *have* + the third form to show that the first thing must be *complete* before the second one starts. Never say \"will have\" after the time word."
      ],
      tables: [
        {
          cols: [
            "The present",
            "have + third form: it must be complete"
          ],
          rows: [
            [
              "I'll tell her when I *see* her.",
              "I'll give you the book when I'*ve read* it."
            ],
            [
              "We'll go when the cab *comes*.",
              "We'll go when we'*ve eaten*."
            ],
            [
              "Don't open it until I *say* so.",
              "Don't sit there until the paint *has dried*."
            ]
          ],
          note: "Not sure? The present is the safe one. It works in most sentences."
        }
      ],
      not: {
        wrong: "I'll call you once I will have spoken to him.",
        right: "I'll call you once I've spoken to him."
      },
      to: [
        "have-done"
      ],
      try: [
        {
          q: "You can go out after you ___ your room.",
          options: [
            "'ve cleaned",
            "'ll have cleaned"
          ],
          answer: 0,
          why: "The cleaning must be complete first. After \"after\", no \"will\"."
        },
        {
          q: "\"I'll lend you this film when I've watched it.\" When do you get the film?",
          options: [
            "Before I watch it",
            "While I watch it",
            "After I watch it"
          ],
          answer: 2,
          why: "\"I've watched it\" means that the watching is complete first."
        },
        {
          q: "Don't drive until the doctor ___ your eyes.",
          options: [
            "will check",
            "has checked",
            "check"
          ],
          answer: 1,
          why: "The check must be complete. \"The doctor\" is one person, so: has checked."
        }
      ]
    },
    {
      name: "How do I use until?",
      say: [
        "*Until* means: it goes on up to that moment, and then it stops. *Not ... until* means: only after that. Do not add another \"not\" after \"until\"."
      ],
      tables: [
        {
          cols: [
            "What you say",
            "What it means"
          ],
          rows: [
            [
              "Stay in bed *until* the fever goes.",
              "Stay there all the time. Then you can get up."
            ],
            [
              "I *won't* eat *until* you come.",
              "I will eat only after you come."
            ],
            [
              "The shop *doesn't* open *until* ten.",
              "It opens at ten, not earlier."
            ],
            [
              "I lived there *until* 2019.",
              "I left in 2019."
            ]
          ],
          note: "\"Till\" means the same. It is short and casual."
        }
      ],
      not: {
        wrong: "Hold my hand until we do not cross the road.",
        right: "Hold my hand until we cross the road."
      },
      try: [
        {
          q: "Don't get off ___ the train stops.",
          options: [
            "until",
            "while",
            "by"
          ],
          answer: 0,
          why: "You can get off only after it stops: not ... until."
        },
        {
          q: "\"We didn't sleep until two.\" When did they fall asleep?",
          options: [
            "Before two",
            "At about two"
          ],
          answer: 1,
          why: "\"Not until two\" means at two, not earlier."
        },
        {
          q: "Which one is right?",
          options: [
            "Keep the bag closed until I don't tell you.",
            "Keep the bag closed until I tell you."
          ],
          answer: 1,
          why: "\"Until\" already means \"up to the moment when\". It takes no \"not\"."
        }
      ]
    },
    {
      name: "until Friday, or by Friday?",
      say: [
        "*By*: one action, not later than that time. *Until*: something goes on all the time up to then. Before a person and a verb, \"by\" becomes *by the time*."
      ],
      tables: [
        {
          cols: [
            "by: one action",
            "until: it goes on"
          ],
          rows: [
            [
              "Bring the car back *by* nine.",
              "Keep the car *until* nine."
            ],
            [
              "I'll finish the book *by* Sunday.",
              "I'll be busy with it *until* Sunday."
            ],
            [
              "Pay the fees *by* the fifth.",
              "The office is closed *until* the fifth."
            ],
            [
              "*By the time* you get up, I'll be gone.",
              "Sleep *until* I call you."
            ]
          ]
        }
      ],
      not: {
        wrong: "Please return my book till Friday.",
        right: "Please return my book by Friday."
      },
      to: [
        "future-more"
      ],
      try: [
        {
          q: "You must book your seat ___ Tuesday. After that it costs more.",
          options: [
            "until",
            "by"
          ],
          answer: 1,
          why: "You book once, and Tuesday is the last day: by."
        },
        {
          q: "Grandma is staying with us ___ Tuesday. We'll miss her.",
          options: [
            "until",
            "by"
          ],
          answer: 0,
          why: "The stay goes on all the time up to Tuesday: until."
        },
        {
          q: "___ the ambulance came, he was feeling better.",
          options: [
            "By",
            "Until",
            "By the time"
          ],
          answer: 2,
          why: "\"The ambulance came\" has a verb, so \"by\" becomes \"by the time\"."
        }
      ]
    },
    {
      name: "while, during or for?",
      say: [
        "*While* needs a person or thing and a verb. *During* needs only a noun. *For* needs a length of time."
      ],
      tables: [
        {
          cols: [
            "Word",
            "What comes next",
            "Example"
          ],
          rows: [
            [
              "while",
              "someone does something",
              "The phone rang *while* I was bathing the baby."
            ],
            [
              "during",
              "a noun: the film, the night, lunch",
              "The phone rang *during* lunch."
            ],
            [
              "for",
              "how long: an hour, two days",
              "We talked *for* an hour."
            ]
          ],
          note: "If the same person does both things, \"while\" can also take -ing: \"Don't text while driving.\""
        }
      ],
      not: {
        wrong: "He slept while the meeting.",
        right: "He slept during the meeting."
      },
      to: [
        "past-doing"
      ],
      try: [
        {
          q: "It rained ___ the night.",
          options: [
            "during",
            "while"
          ],
          answer: 0,
          why: "\"The night\" is a noun, so use \"during\"."
        },
        {
          q: "Watch my bag ___ I buy the water.",
          options: [
            "during",
            "for",
            "while"
          ],
          answer: 2,
          why: "\"I buy the water\" has a person and a verb, so use \"while\"."
        },
        {
          q: "We were stuck in the lift ___ forty minutes.",
          options: [
            "during",
            "for",
            "while"
          ],
          answer: 1,
          why: "\"Forty minutes\" is how long, so use \"for\"."
        }
      ]
    },
    {
      name: "before going, or before I go?",
      say: [
        "If the same person does both things, you can say *before* or *after* with *-ing*. If there are two different people, say who."
      ],
      tables: [
        {
          cols: [
            "With -ing: the same person",
            "With a person: always right"
          ],
          rows: [
            [
              "Wash your hands *before eating*.",
              "Wash your hands *before you eat*."
            ],
            [
              "*After having* a bath, I felt better.",
              "*After I had* a bath, I felt better."
            ],
            [
              "(not possible: two people)",
              "Hide the gift *before she comes*."
            ]
          ],
          note: "Never use \"to\" here: not \"before to eat\"."
        }
      ],
      not: {
        wrong: "Before to leave the house, switch off the fans.",
        right: "Before leaving the house, switch off the fans."
      },
      to: [
        "ing-clauses"
      ],
      try: [
        {
          q: "Check the date before ___ the milk.",
          options: [
            "to buy",
            "buying",
            "buy"
          ],
          answer: 1,
          why: "After \"before\", use the -ing word, with no \"to\"."
        },
        {
          q: "After ___ dinner, we went for a walk.",
          options: [
            "we had",
            "to have"
          ],
          answer: 0,
          why: "You can always say the person and the verb: after we had dinner."
        },
        {
          q: "You want your son to hide before his sister arrives. What do you say?",
          options: [
            "Hide before arriving!",
            "Hide before she arrives!"
          ],
          answer: 1,
          why: "Two different people, so say who arrives. \"Before arriving\" would mean that he arrives."
        }
      ]
    },
    {
      name: "What if it is about the past?",
      say: [
        "The time words stay the same. Use the past in *both* halves. To show that one thing was already complete, use *had*."
      ],
      tables: [
        {
          cols: [
            "The future",
            "The past"
          ],
          rows: [
            [
              "I'll cry when he leaves.",
              "I *cried* when he *left*."
            ],
            [
              "We'll wait until it stops.",
              "We *waited* until it *stopped*."
            ],
            [
              "I'll call as soon as I hear.",
              "I *called* as soon as I *heard*."
            ],
            [
              "She'll have gone when you come.",
              "She *had gone* when you *came*."
            ]
          ],
          note: "For a habit, both halves are in the present: \"When it rains, our street floods.\""
        }
      ],
      not: {
        wrong: "When I see the snake, I ran away.",
        right: "When I saw the snake, I ran away."
      },
      to: [
        "past",
        "had-done"
      ],
      try: [
        {
          q: "We danced until the music ___.",
          options: [
            "stops",
            "stopped",
            "had stop"
          ],
          answer: 1,
          why: "\"Danced\" is past, so the other half is past too."
        },
        {
          q: "As soon as she heard the news, she ___ her mother.",
          options: [
            "called",
            "calls"
          ],
          answer: 0,
          why: "\"Heard\" is past, so \"called\" is past too."
        },
        {
          q: "When I was small, we ___ mangoes every summer until we felt sick.",
          options: [
            "eat",
            "will eat",
            "ate"
          ],
          answer: 2,
          why: "\"When I was small\" is about the past, so use the past everywhere: ate."
        }
      ]
    },
    {
      name: "Tell me when it is ready, or when it will be ready?",
      say: [
        "If *when* means \"at what time?\", it is a question, and *will* is right. If it means \"at that moment\", use the present."
      ],
      tables: [
        {
          cols: [
            "What you say",
            "What you want"
          ],
          rows: [
            [
              "Tell me when dinner *is* ready.",
              "Call me at that moment."
            ],
            [
              "Tell me when dinner *will be* ready.",
              "Give me a time, such as \"at eight\"."
            ],
            [
              "When *will* they come?",
              "A question: at what time?"
            ],
            [
              "I don't know when they'*ll come*.",
              "I do not know the time."
            ]
          ],
          note: "Try it: change \"when\" to \"at what time\". Does it still make sense? Then \"will\" is right."
        }
      ],
      not: {
        wrong: "When you will be free?",
        right: "When will you be free?"
      },
      to: [
        "indirect-q"
      ],
      try: [
        {
          q: "I'm not sure when the bank ___ again. Maybe on Monday.",
          options: [
            "will open",
            "will opens"
          ],
          answer: 0,
          why: "It means \"at what time\", so \"will\" is right. After \"will\", there is no -s."
        },
        {
          q: "You are cooking. You want your son to shout at the moment when the water boils. What do you say?",
          options: [
            "Tell me when the water will boil.",
            "Tell me when the water boils."
          ],
          answer: 1,
          why: "You want him to speak at that moment, so use the present."
        },
        {
          q: "\"When will Dad be home?\" What is the answer?",
          options: [
            "Yes, he will.",
            "When he comes home.",
            "At about seven."
          ],
          answer: 2,
          why: "\"When will\" asks for a time."
        }
      ]
    },
    {
      name: "when or if?",
      say: [
        "Use *when* for something that will happen. You only wait for the time. Use *if* for something that may or may not happen. After both, use the present."
      ],
      tables: [
        {
          cols: [
            "when: it will happen",
            "if: maybe"
          ],
          rows: [
            [
              "*When* I get home, I'll change my clothes.",
              "*If* I get home early, I'll cook."
            ],
            [
              "*When* the summer comes, we'll go to Ooty.",
              "*If* it rains on Sunday, we'll stay in."
            ],
            [
              "*When* you grow up, you will understand.",
              "*If* you feel sick, tell me."
            ]
          ],
          note: "\"Unless\" means \"if not\": \"I'll go unless it rains.\""
        }
      ],
      not: {
        wrong: "If the sun sets, we will light the lamps.",
        right: "When the sun sets, we will light the lamps."
      },
      to: [
        "if"
      ],
      try: [
        {
          q: "___ I win a million rupees, I'll buy a house.",
          options: [
            "When",
            "If"
          ],
          answer: 1,
          why: "It may never happen, so use \"if\"."
        },
        {
          q: "It's only five now. ___ it gets dark, switch on the lights.",
          options: [
            "When",
            "If"
          ],
          answer: 0,
          why: "It gets dark every evening. You only wait for the time: when."
        },
        {
          q: "\"If Sunil calls, take a message.\" What does the speaker think?",
          options: [
            "Sunil will call for sure.",
            "Sunil has called.",
            "Maybe Sunil will call."
          ],
          answer: 2,
          why: "\"If\" shows that it may or may not happen."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Turn off the lights before you sleep.",
        "I'll do it as soon as I finish this.",
        "Don't touch it until it cools down.",
        "Call me when lunch is ready."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "I'll call you when I get there.",
        "Hold on while I find a pen.",
        "Can I call you after dinner?",
        "Text me as soon as you land."
      ]
    },
    {
      name: "Travel, shops and health",
      ex: [
        "Take this before you eat.",
        "Wait until the bus stops.",
        "We need to be there by nine.",
        "Once you've paid, keep the receipt."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'll let you know once it's done.",
        "I'm in a meeting until three.",
        "Can you check it before I send it?",
        "I'll reply by five."
      ]
    }
  ],
  talk: {
    title: "A short talk: Mum goes out",
    lines: [
      [
        "Mum",
        "I'm going to the market. Stay inside *until* I *come* back."
      ],
      [
        "Rahul",
        "OK. Can I watch TV *while* you'*re* out?"
      ],
      [
        "Mum",
        "Only *after* you'*ve finished* your homework."
      ],
      [
        "Rahul",
        "*When will* you be back?"
      ],
      [
        "Mum",
        "*By* six. *As soon as* Papa *gets* home, tell him to call me."
      ],
      [
        "Rahul",
        "What do I do *if* someone *rings* the bell?"
      ],
      [
        "Mum",
        "Don't open the door *before* you *ask* who it is."
      ],
      [
        "Rahul",
        "Don't worry. I'*ll call* you *when* anything *happens*!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Promising the next step",
        r: "\"when\" means at that time, and \"as soon as\" means with no delay. \"once\" means after it is complete, and often \"only after\".",
        ex: [
          "When the client calls, I'll join.",
          "As soon as the alert fires, I'll check the logs.",
          "Once the build is green, we deploy."
        ]
      },
      {
        name: "Something goes on up to a point",
        r: "Say \"until\", or the more casual \"till\": it continues up to that moment and then stops. \"not ... until\" means \"only after\".",
        ex: [
          "I'll stay online until the deployment finishes.",
          "We can't release until QA signs off.",
          "Keep the old server running till we switch the traffic."
        ]
      },
      {
        name: "A deadline",
        r: "A deadline takes \"by\", not \"until\" or \"till\": \"by Friday\" means on Friday or before it. Before a full sentence, say \"by the time\".",
        ex: [
          "I'll send the report by Friday.",
          "Please reply by 5 pm.",
          "By the time you join, we'll have fixed it."
        ]
      },
      {
        name: "Steps in the right order",
        r: "Say \"before\" or \"after\" to put two steps in order.",
        ex: [
          "Run the tests before you merge.",
          "After deploying, check the logs."
        ]
      },
      {
        name: "What happens every time",
        r: "Both halves are in the present. \"whenever\" stresses \"every time\".",
        ex: [
          "When a test fails, the build stops.",
          "Whenever I push to main, the pipeline runs."
        ]
      },
      {
        name: "A leave note or an end date",
        r: "\"until Monday\" can leave a doubt about Monday itself. When the day matters, say what happens next as well.",
        ex: [
          "I am on leave until Monday, and back on Tuesday.",
          "The offer is open until 6 pm on Friday."
        ]
      }
    ],
    no: [
      {
        name: "It may not happen at all",
        ex: "If the build fails, I will tell you.",
        t: "if"
      },
      {
        name: "A time with no verb after it",
        ex: "The stand-up is at 9:30 on Monday.",
        t: "in-on-at"
      },
      {
        name: "A question about the time",
        ex: "When will the build finish?",
        t: "ask"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "when",
        say: "I'll call you when I reach the office.",
        note: "Both things are in the future. Only the main half has \"will\". After \"when\": the present.",
        marks: [
          {
            k: "point",
            at: 2,
            label: "I reach, I call"
          }
        ]
      },
      {
        tab: "once",
        say: "Once I've reviewed it, I'll approve it.",
        note: "\"have reviewed\" shows that the first step is complete before the second one starts.",
        marks: [
          {
            k: "span",
            from: 1,
            to: 2,
            label: "I review"
          },
          {
            k: "point",
            at: 3,
            label: "I approve"
          }
        ]
      },
      {
        tab: "until",
        say: "I'll stay online until the deployment finishes.",
        note: "\"until\" is a line: staying online continues up to that moment, and then it stops.",
        marks: [
          {
            k: "span",
            from: 0,
            to: 3,
            label: "I stay online"
          },
          {
            k: "point",
            at: 3,
            label: "it finishes"
          }
        ]
      },
      {
        tab: "by",
        say: "I'll send the report by Friday.",
        note: "\"by\" is a deadline: one action, at any moment up to Friday. Not \"till Friday\".",
        marks: [
          {
            k: "point",
            at: 1,
            label: "I send it"
          },
          {
            k: "point",
            at: 3,
            label: "Friday"
          }
        ]
      },
      {
        tab: "past",
        say: "As soon as I saw the alert, I called Asha.",
        note: "About the past, both halves are in the past. The time words stay the same.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "I saw"
          },
          {
            k: "point",
            at: -2,
            label: "I called"
          }
        ]
      }
    ]
  },
  form: [
    [
      "at that time",
      "when + present",
      "I'll call you when I reach the office."
    ],
    [
      "right after that",
      "as soon as + present",
      "I'll merge it as soon as the tests pass."
    ],
    [
      "after it is complete",
      "once / after + present, or have + third form",
      "Once I've reviewed it, I'll approve it."
    ],
    [
      "up to that time",
      "until / till + present",
      "I'll stay online until the deployment finishes."
    ],
    [
      "earlier than that",
      "before + present",
      "Run the tests before you merge."
    ],
    [
      "during that time",
      "while + present",
      "I'll take notes while you present."
    ],
    [
      "not later than that",
      "by the time + present",
      "By the time you land, we'll have deployed."
    ],
    [
      "every time",
      "when / whenever + present, present",
      "Whenever I push, the pipeline runs."
    ],
    [
      "in the past",
      "time word + past, past",
      "As soon as I saw the alert, I called Asha."
    ],
    [
      "a deadline, with no verb",
      "by + a time",
      "I'll send the report by Friday."
    ],
    [
      "the same person, short",
      "before / after + -ing",
      "After deploying, check the logs."
    ]
  ],
  rules: [
    {
      r: "Other time phrases follow the same rule: \"the moment\", \"the next time\", \"every time\", \"by the time\". After them, the present means the future.",
      ex: [
        "The moment the fix is live, I will tell the client.",
        "The next time the alert fires, check the dashboard first."
      ],
      more: true
    },
    {
      r: "In chat, people shorten the time half: \"once done\", \"when free\". That is fine in chat. In an email, write the full half.",
      ex: [
        "Chat: Ping me once done.",
        "Email: Please let me know once the deployment is done."
      ],
      more: true
    },
    {
      r: "You may have learned \"No sooner had I logged in than the alert came\". It is correct and very formal. At work, \"as soon as\" does the same job.",
      ex: [
        "As soon as I logged in, the alert came."
      ],
      more: true
    },
    {
      r: "\"Until Monday\" can leave a doubt about Monday itself. When the day matters, say what happens next too.",
      ex: [
        "I'm away until Monday, and back on Tuesday.",
        "The offer is open until 6 pm on Friday."
      ],
      more: true
    },
    {
      r: "\"By the time\" can also be about the past. The other half often takes \"had\".",
      ex: [
        "By the time we found a taxi, the show had started.",
        "By the time he was ten, he had read them all."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "until, or by?",
      cols: [
        "until / till: it continues up to then",
        "by: it happens before then"
      ],
      rows: [
        [
          "I'll be in meetings until 4.",
          "I'll finish the review by 4.",
          "A state that lasts. One action with a deadline."
        ],
        [
          "The offer is open until Friday.",
          "Please reply by Friday.",
          "Being open continues. A reply happens once."
        ],
        [
          "We can't release until QA signs off.",
          "We must release by the end of the month.",
          "\"not ... until\" means \"only after\"."
        ],
        [
          "Wait until the build finishes.",
          "The build will be done by the time you are back.",
          "Before a full sentence, \"by\" becomes \"by the time\"."
        ]
      ],
      tip: "The test: can you add \"the whole time\" to the action? Then \"until\". Is it one action with a last date? Then \"by\"."
    }
  ],
  say: [
    {
      r: "In the main half, \"will\" shrinks to \"'ll\": \"I'll\" rhymes with \"mile\", and \"we'll\" with \"wheel\". The time half has no \"will\" to shrink.",
      ex: [
        "I'll call you when I land.",
        "We'll start once everyone joins."
      ]
    },
    {
      r: "In \"as soon as\", both \"as\" are weak and end in a z sound: uhz SOON uhz.",
      ex: [
        "I'll merge it as soon as the tests pass."
      ]
    },
    {
      r: "\"until\" is strong at the end: uhn-TIL. \"once\" starts with a w sound: WUNS, like \"one\" with an s.",
      ex: [
        "I'll wait until you reply.",
        "Once the build is green, we deploy."
      ]
    },
    {
      r: "After he, she, it or a name, the present verb keeps its -s, and the listener needs to hear it: finishes, passes, approves.",
      ex: [
        "When Sam approves it, we will release.",
        "As soon as the build finishes, I will tell you."
      ]
    },
    {
      r: "A time half at the front ends with a short pause. At the end of the sentence, there is no pause before it.",
      ex: [
        "When the build finishes, I will tell you.",
        "I will tell you when the build finishes."
      ]
    }
  ],
  traps: [
    {
      wrong: "I will call you when I will reach home.",
      right: "I will call you when I reach home.",
      note: "The time word already points to the future, so the verb after it stays in the present. (Step 2)",
      habit: true
    },
    {
      wrong: "I will send the money till Friday.",
      right: "I will send the money by Friday.",
      note: "You send it once, with a last date, so say \"by\". \"Till\" is for something that goes on. (Step 5)",
      habit: true
    },
    {
      wrong: "Please wait until I do not come back.",
      right: "Please wait until I come back.",
      note: "\"Until\" already means \"up to that moment\". It takes no \"not\". (Step 4)",
      habit: true
    },
    {
      wrong: "When I reached home, then I saw your message.",
      right: "When I reached home, I saw your message.",
      note: "\"When\" already joins the two actions, so leave out \"then\". (Step 1)",
      habit: true
    },
    {
      wrong: "Until and unless you eat, you cannot go out.",
      right: "Until you eat, you cannot go out.",
      note: "One word is enough: \"until\" for time, or \"unless\" for \"if not\". (Step 4)",
      habit: true
    },
    {
      wrong: "I am on leave upto Monday.",
      right: "I am on leave until Monday.",
      note: "For time, say \"until\". \"Up to\" is two words, and it is mostly for amounts: up to ten people. (Step 5)",
      habit: true
    },
    {
      wrong: "Please do not talk while the film.",
      right: "Please do not talk during the film.",
      note: "\"While\" needs a person and a verb. Before a noun, say \"during\". (Step 6)"
    },
    {
      wrong: "Before to sleep, I read a little.",
      right: "Before sleeping, I read a little.",
      note: "After \"before\", use -ing, or say the person: before I sleep. (Step 7)"
    },
    {
      wrong: "As soon as she will come, we will eat.",
      right: "As soon as she comes, we will eat.",
      note: "Only one half takes \"will\". The half with \"as soon as\" takes the present. (Step 2)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"I'll sit with Nani until the nurse comes.\" What happens when the nurse comes?",
      options: [
        "I can leave",
        "I come and sit down",
        "I stay the whole day"
      ],
      answer: 0,
      why: "\"Until\" draws a line: sitting there goes on up to that moment, and then it can stop."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"Please order the cake by Thursday.\" Which day is too late?",
      options: [
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      answer: 2,
      why: "\"By Thursday\" means on Thursday or before it. Friday is too late."
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "Asha: \"Tell me when the food will be ready.\" What does she want?",
      options: [
        "A shout at the moment when it is ready",
        "A time, such as \"at eight\"",
        "The food, right now"
      ],
      answer: 1,
      why: "With \"will\", \"when\" asks a question: at what time? If she says \"when the food is ready\", she wants you to call her at that moment."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "when",
        "as soon as",
        "until",
        "by the time",
        "while"
      ],
      right: [
        "at that time",
        "with no delay after that",
        "up to that moment, and then no more",
        "not later than that moment",
        "during that time"
      ],
      why: "Each time word draws a different picture. \"until\" is a line that stops, and \"by the time\" is a deadline.",
      step: 1
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"Once I've washed the car, I'll take you for a drive.\" What is true when the drive starts?",
      options: [
        "The washing is still going on",
        "The washing is finished",
        "The washing has not started"
      ],
      answer: 1,
      why: "\"I've washed\" shows a first step that is complete. \"Once\" adds: and only then."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "I'll send you the photos as soon as my phone ___ charged.",
      options: [
        "is",
        "will be",
        "would be"
      ],
      answer: 0,
      why: "After \"as soon as\" the present means the future. The \"will\" is already in the other half: I'll send."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I will call you when I will reach the office.",
      answers: [
        "I will call you when I reach the office.",
        "When I reach the office, I will call you.",
        "I will call you once I reach the office.",
        "I will call you as soon as I reach the office.",
        "I will call you after I reach the office.",
        "I will call you when I get to the office.",
        "I will call you when I have reached the office.",
        "I am going to call you when I reach the office."
      ],
      why: "After \"when\" the present means the future: when I reach. One \"will\" is enough.",
      step: 2
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "We'll cut the cake once everyone ___. (come)",
      answers: [
        "comes",
        "has come",
        "'s come"
      ],
      why: "After \"once\" the present means the future, and \"everyone\" takes -s: comes. \"Has come\" is right too."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "The bakery closes at eight, so please pick up the cake ___ then.",
      answers: [
        "by",
        "before"
      ],
      why: "One action with a last time takes \"by\": at eight or earlier. \"Until then\" would mean that it goes on and on."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I will finish this book till tomorrow night.",
      answers: [
        "I will finish this book by tomorrow night.",
        "I will finish this book before tomorrow night.",
        "I will have finished this book by tomorrow night.",
        "I will finish this book tomorrow night."
      ],
      why: "Finishing happens once, with a last time, so it takes \"by\". \"Till\" is for something that goes on."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "I can't cook ___ the new gas cylinder comes.",
      options: [
        "by",
        "while",
        "until"
      ],
      answer: 2,
      why: "\"Not ... until\" means \"only after\". \"By\" needs a time after it, not a person or thing with a verb."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Wait here until I do not come back.",
      answers: [
        "Wait here until I come back.",
        "Wait here till I come back.",
        "Wait here until I am back.",
        "Wait here till I am back.",
        "Wait here until I get back.",
        "Wait here till I get back.",
        "Wait here until I return.",
        "Wait here till I return.",
        "Please wait here until I come back."
      ],
      why: "\"until\" already means \"up to the moment when\". It takes no \"not\".",
      step: 4
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "once",
        "I",
        "have",
        "fed",
        "the",
        "baby",
        "I",
        "will",
        "call",
        "you"
      ],
      answers: [
        "Once I have fed the baby, I will call you."
      ],
      why: "The first thing is complete first: \"have fed\". \"Will\" stays in the other half.",
      also: [
        "I will call you once I have fed the baby."
      ]
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "My",
        "sister",
        "wants",
        "her",
        "dress",
        "back",
        "Friday."
      ],
      gap: 6,
      word: "by",
      options: [
        "by",
        "until",
        "till"
      ],
      why: "The dress comes back once, with a last date: \"by Friday\". \"Until Friday\" would need something that goes on."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "As soon as I ___ the smoke, I called for help.",
      options: [
        "see",
        "saw",
        "will see"
      ],
      answer: 1,
      why: "\"Called\" is past, so the other half is past too: as soon as I saw."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "Two people fainted ___ the wedding.",
      options: [
        "while",
        "for",
        "during"
      ],
      answer: 2,
      why: "\"The wedding\" is a noun, so \"during\". \"While\" needs a person and a verb: while we were dancing."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "After ___ your medicine, rest for an hour. (take)",
      answers: [
        "taking",
        "you take",
        "you have taken",
        "you've taken",
        "having taken"
      ],
      why: "With the same person in both halves, \"after\" can take the -ing word: after taking. \"After you take\" is right too."
    },
    {
      t: "dictate",
      stage: 2,
      step: 2,
      say: "I'll message you when I'm done.",
      why: "There is one \"will\", inside \"I'll\". After \"when\" comes the present: I am done."
    },
    {
      t: "dictate",
      stage: 2,
      step: 1,
      say: "Once the rice is cooked, we eat.",
      why: "\"Once\" starts with a w sound: WUNS. Both halves are in the present, because this happens every time."
    },
    {
      t: "say",
      stage: 2,
      step: 2,
      text: "As soon as the rain stops, I'll go out."
    },
    {
      t: "say",
      stage: 2,
      step: 5,
      text: "I'm at the hospital until three, so I'll be home by five."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat message to your lead, Kavita. You are still testing; the pull request comes after that.",
      plain: "I will raise the PR after I will complete the testing.",
      answers: [
        "I'll raise the PR after I complete the testing.",
        "I'll raise the PR once I have completed the testing.",
        "I'll raise the PR as soon as the testing is done.",
        "I will raise the PR after completing the testing."
      ],
      need: [
        {
          label: "A time word: after, once, when or as soon as",
          any: [
            "after",
            "once",
            "when",
            "as soon as",
            "the moment",
            "before",
            "until"
          ]
        },
        {
          label: "Say what you will do: raise the PR",
          re: "\\b(pr|pull request)\\b"
        }
      ],
      avoid: [
        {
          label: "No \"will\" after the time word: the present means the future",
          any: [
            "after i will",
            "once i will",
            "when i will",
            "as soon as i will",
            "after the testing will",
            "once the testing will",
            "when the testing will",
            "as soon as the testing will",
            "after testing will",
            "once testing will",
            "when testing will",
            "as soon as testing will",
            "after the tests will",
            "once the tests will",
            "when the tests will",
            "as soon as the tests will",
            "after it will",
            "once it will",
            "as soon as it will"
          ]
        }
      ],
      bad: [
        "I will raise the PR once I will complete the testing.",
        "I will raise the PR as soon as the testing will be done.",
        "I will raise the PR when I will finish testing."
      ],
      why: "One \"will\" is enough, in the main half. After \"after\", \"once\" and \"as soon as\", the present or \"have\" + third form means the future.",
      step: 2
    },
    {
      t: "choose",
      stage: 3,
      step: 5,
      q: "Which reply is right?",
      options: [
        "I'm at the dentist until 3, so I'll call you by 4.",
        "I'm at the dentist by 3, so I'll call you until 4.",
        "I'm at the dentist till 3, so I'll call you till 4."
      ],
      answer: 0,
      why: "The visit goes on up to 3: \"until\". The call happens once, with a last time: \"by\" 4."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Once the painter will finish the walls, we will move in till Friday.",
      answers: [
        "Once the painter finishes the walls, we will move in by Friday.",
        "Once the painter has finished the walls, we will move in by Friday.",
        "We will move in by Friday once the painter finishes the walls.",
        "We will move in by Friday once the painter has finished the walls.",
        "As soon as the painter finishes the walls, we will move in by Friday.",
        "When the painter finishes the walls, we will move in by Friday.",
        "After the painter finishes the walls, we will move in by Friday.",
        "Once the painter finishes the walls, we will move in on Friday."
      ],
      why: "After \"once\", the present means the future: finishes. Moving in has a last date, so it takes \"by\": by Friday."
    },
    {
      t: "build",
      stage: 3,
      step: 4,
      start: "I will call you.",
      why: "Each time word takes the present: \"comes\", \"goes down\". \"Will\" is only in the two other halves.",
      steps: [
        {
          add: "as soon as the doctor comes",
          answers: [
            "I will call you as soon as the doctor comes.",
            "As soon as the doctor comes, I will call you."
          ],
          bad: [
            "I will call you as soon as the doctor will come.",
            "I will call you as soon as the doctor come."
          ]
        },
        {
          add: "and I will stay with Mum until the fever goes down",
          answers: [
            "I will call you as soon as the doctor comes, and I will stay with Mum until the fever goes down.",
            "As soon as the doctor comes, I will call you, and I will stay with Mum until the fever goes down."
          ],
          bad: [
            "I will call you as soon as the doctor comes, and I will stay with Mum until the fever will go down.",
            "I will call you as soon as the doctor comes, and I will stay with Mum until the fever does not go down."
          ]
        }
      ]
    },
    {
      t: "fix",
      stage: 3,
      step: 2,
      wrong: "Let me know once the tea will be ready.",
      answers: [
        "Let me know once the tea is ready.",
        "Let me know when the tea is ready.",
        "Let me know as soon as the tea is ready.",
        "Let me know after the tea is ready.",
        "Please let me know once the tea is ready."
      ],
      why: "You want a message at that moment, so \"once\" takes the present: is ready."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "by the time",
        "you",
        "get",
        "home",
        "we",
        "will",
        "have",
        "eaten"
      ],
      answers: [
        "By the time you get home, we will have eaten."
      ],
      why: "\"By the time\" + the present gives a last moment in the future. The other half says what will be complete by then.",
      also: [
        "We will have eaten by the time you get home."
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "You are telling a new joiner, Farhan, to wait for your review before he pushes.",
      plain: "Do not push until I do not review your changes.",
      answers: [
        "Don't push until I have reviewed your changes.",
        "Do not push until I review your changes.",
        "Please wait until I have reviewed your changes before you push.",
        "Please don't push before I review your changes."
      ],
      need: [
        {
          label: "\"until\" or \"before\" + the present, or have + third form",
          re: "\\b(until|till|before|once|after|when|as soon as|wait for)\\b"
        },
        {
          label: "Keep the instruction about pushing",
          any: [
            "push",
            "pushing",
            "merge",
            "commit"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"not\" and no \"will\" after \"until\": it already means \"up to that moment\"",
          any: [
            "until i do not",
            "till i do not",
            "until i have not",
            "till i have not",
            "until i did not",
            "till i did not",
            "until i am not",
            "unless i do not",
            "until and unless",
            "until i will",
            "till i will",
            "before i will",
            "once i will"
          ]
        }
      ],
      bad: [
        "Do not push till I do not review your changes.",
        "Do not push until I have not reviewed your changes.",
        "Do not push until I will review your changes."
      ],
      why: "\"until\" already means \"up to that moment\", so the review is stated without \"not\". \"have reviewed\" shows that it must be complete.",
      step: 4
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "I listen to music ___ I cook. It makes the time go faster. (until or while?)",
      answers: [
        "while"
      ],
      why: "The two things go on at the same time: while."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "When I opened the fridge, then a bottle fell out.",
      answers: [
        "When I opened the fridge, a bottle fell out.",
        "A bottle fell out when I opened the fridge.",
        "I opened the fridge, and then a bottle fell out."
      ],
      why: "\"When\" already joins the two actions, so leave out \"then\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I will give you the newspaper when I will have read it.",
      answers: [
        "I will give you the newspaper when I have read it.",
        "I will give you the newspaper when I read it.",
        "I will give you the newspaper once I have read it.",
        "I will give you the newspaper after I have read it.",
        "I will give you the newspaper after I read it."
      ],
      why: "The reading must be complete first: when I have read it. No \"will\" after \"when\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Don't walk on the floor until it ___ dried. (have)",
      answers: [
        "has",
        "'s"
      ],
      why: "The floor is \"it\", so \"have\" becomes \"has\". The drying must be complete first."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "My ears hurt ___ the flight. (while or during?)",
      answers: [
        "during"
      ],
      why: "\"The flight\" is a noun, so use \"during\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Someone took my shoes during I was praying.",
      answers: [
        "Someone took my shoes while I was praying.",
        "Someone took my shoes when I was praying.",
        "Someone took my shoes as I was praying."
      ],
      why: "\"I was praying\" has a person and a verb, so say \"while\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "The power went off ___ three hours last night. (for or during?)",
      answers: [
        "for"
      ],
      why: "\"Three hours\" is how long, so use \"for\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Before to cross the road, look both ways.",
      answers: [
        "Before crossing the road, look both ways.",
        "Before you cross the road, look both ways.",
        "Look both ways before crossing the road.",
        "Look both ways before you cross the road."
      ],
      why: "After \"before\", use the -ing word, or say the person and the verb. No \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Always read a paper before ___ it. (sign)",
      answers: [
        "signing",
        "you sign"
      ],
      why: "The same person does both, so \"before\" can take the -ing word: before signing."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Close the windows ___ it starts raining, or the beds will get wet. (before or after?)",
      answers: [
        "before"
      ],
      why: "You close them first, and the rain comes later: before."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Last night I waited at the gate until she comes.",
      answers: [
        "Last night I waited at the gate until she came.",
        "Last night I waited at the gate till she came.",
        "I waited at the gate until she came last night."
      ],
      why: "\"Waited\" is past, so the other half is past too: until she came."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "When my father ___ home last night, we were all asleep. (come)",
      answers: [
        "came"
      ],
      why: "\"Last night\" is over, so use the past: came."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "we",
        "stayed",
        "inside",
        "until",
        "the",
        "storm",
        "passed"
      ],
      answers: [
        "We stayed inside until the storm passed."
      ],
      why: "Both halves are in the past: stayed, passed.",
      also: [
        "Until the storm passed we stayed inside."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "When you will come to see us?",
      answers: [
        "When will you come to see us?",
        "When are you coming to see us?",
        "When are you going to come to see us?"
      ],
      why: "This is a real question, so \"will\" is right. It goes before \"you\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I don't know when the plumber ___ come. He never gives a time. (will)",
      answers: [
        "will",
        "'ll"
      ],
      why: "Here \"when\" means \"at what time\", so \"will\" is right."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Shout when you ___ the bus. I'll come running. (see)",
      answers: [
        "see"
      ],
      why: "You want a shout at that moment, so use the present."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "___ I get lost, I'll call you. But I have a map, so I should be fine. (when or if?)",
      answers: [
        "if"
      ],
      why: "It may or may not happen, so use \"if\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "The baby always wakes up at six. ___ she wakes up, give her some milk. (when or if?)",
      answers: [
        "when"
      ],
      why: "She wakes up every day, so it will happen. You only wait for the time: when."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "If it will rain, we will play inside.",
      answers: [
        "If it rains, we will play inside.",
        "We will play inside if it rains."
      ],
      why: "After \"if\", as after \"when\", use the present: it rains."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Say your plan for this evening aloud, step by step. Join the steps with \"when\", \"as soon as\", \"after\", \"until\" and \"before\".",
      secs: 45,
      checklist: [
        "One \"will\" in each sentence, and none after a time word",
        "\"Until\" for something that goes on",
        "\"By\" + a time for one thing with a last time"
      ],
      model: "When I get home, I'll have a cup of tea with my mother. As soon as my son finishes his homework, we'll go to the park. We'll play cricket until it gets dark. After we come back, I'll make dinner while my wife helps him with his bath. We need to eat by eight, because he sleeps at nine. Before I go to bed, I'll iron my shirt for tomorrow. If I'm not too tired, I'll read a few pages of my book."
    },
    {
      kind: "write",
      ask: "Write a four-sentence plan for your next release or handover: what happens when, in order. Use \"once\" or \"as soon as\", \"until\" and \"by\".",
      min: 4,
      checklist: [
        "After every time word the verb is in the present: no \"when I will\"",
        "\"by\" for each deadline, \"until\" for what continues",
        "A comma when the time half comes first"
      ],
      model: "Once QA signs off, I will raise the release request. As soon as it is approved, we will deploy to two servers and watch the error rate until the evening. When the numbers look normal, we will roll out to all users, by Thursday noon at the latest. I will update this thread after the rollout is complete."
    }
  ],
  probe: [
    7,
    10,
    12
  ],
  see: [
    "t:future",
    "t:present",
    "t:if",
    "t:had-done",
    "t:have-done",
    "t:in-on-at",
    "u:sp-standup",
    "u:sp-estimate",
    "u:sp-handover",
    "u:wr-status"
  ]
};
