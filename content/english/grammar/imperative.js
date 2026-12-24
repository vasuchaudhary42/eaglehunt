// Grammar topic "imperative". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "imperative",
  name: "Imperative sentences: instructions, warnings and suggestions",
  title: "Click Save, Don't merge yet, Let's start",
  level: "core",
  needs: [
    "not"
  ],
  hook: "Start with the verb to tell someone what to do: \"Turn left\", \"Don't worry\", \"Let's go\". If the action helps you, ask instead: \"Could you help me?\"",
  use: "For directions, recipes, warnings, offers and suggestions. And to know when a bare verb sounds like an order.",
  glance: {
    cols: [
      "You want to",
      "Say"
    ],
    rows: [
      [
        "Tell someone what to do",
        "*Turn* left here."
      ],
      [
        "Tell them not to",
        "*Don't touch* that. It's hot."
      ],
      [
        "Offer something",
        "*Have* some tea."
      ],
      [
        "Suggest something for all of you",
        "*Let's eat* out. / *Let's not go*."
      ],
      [
        "Offer to do it yourself",
        "*Let me carry* that."
      ],
      [
        "Remind or warn",
        "*Make sure* you lock the door."
      ],
      [
        "Ask a favour",
        "*Could you* hold this, please?"
      ]
    ]
  },
  steps: [
    {
      name: "When do I start with the verb?",
      say: [
        "Start with the verb when the listener *needs* the information, or gains from it: directions, recipes, warnings, offers and good wishes. In all these, it is friendly and normal."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "Directions",
              "*Go* straight and *turn* right at the temple."
            ],
            [
              "Steps, recipes",
              "*Add* the onions and *stir* well."
            ],
            [
              "Warnings",
              "*Watch* out! *Mind* the step."
            ],
            [
              "Offers and invitations",
              "*Come* in. *Sit* anywhere you like."
            ],
            [
              "Good wishes",
              "*Have* a safe journey! *Get* well soon."
            ],
            [
              "Advice to a friend",
              "*Take* an umbrella."
            ]
          ]
        }
      ],
      tip: "You can say all of these without \"please\". They help the listener, so nobody hears an order.",
      try: [
        {
          q: "A guest arrives at your door. Which line is friendly?",
          options: [
            "You have to come in.",
            "Come in!",
            "You are coming in."
          ],
          answer: 1,
          why: "An invitation starts with the verb. It helps the guest, so it is warm."
        },
        {
          q: "A recipe says \"Wash the rice twice.\" Is the writer rude?",
          options: [
            "No, steps are always written this way.",
            "Yes, the writer should add \"please\"."
          ],
          answer: 0,
          why: "Steps help the reader, so the bare verb is the normal form."
        },
        {
          q: "Your friend is leaving on a long trip. Say:",
          options: [
            "Make a good trip!",
            "You are having a good trip!",
            "Have a good trip!"
          ],
          answer: 2,
          why: "A good wish starts with the plain verb, and the usual verb with \"trip\" is \"have\"."
        }
      ]
    },
    {
      name: "Which form of the verb do I use?",
      say: [
        "Use the verb as it is in a dictionary: *open, take, be*. Do not add \"you\", \"to\", -s or -ing. It is the same for one person or many. With words like \"careful\" or \"quiet\", start with *be*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Not"
          ],
          rows: [
            [
              "*Open* your books.",
              "to open, opening"
            ],
            [
              "*Wait* here, please.",
              "you wait here"
            ],
            [
              "*Be* careful.",
              "careful, are careful"
            ],
            [
              "*Be* quiet. The baby is asleep.",
              "quiet be"
            ],
            [
              "*Be* ready by six.",
              "ready by six"
            ]
          ]
        }
      ],
      not: {
        wrong: "Please to wait outside.",
        right: "Please wait outside."
      },
      try: [
        {
          q: "___ on time tomorrow. The doctor is very busy.",
          options: [
            "Are",
            "Be",
            "Being"
          ],
          answer: 1,
          why: "\"On time\" needs the verb \"be\", in its plain form."
        },
        {
          q: "Please ___ your shoes at the door.",
          options: [
            "leave",
            "to leave",
            "leaving"
          ],
          answer: 0,
          why: "After \"please\" comes the plain verb, with no \"to\"."
        },
        {
          q: "Your three children are too loud. Say:",
          options: [
            "Are quiet, all of you!",
            "Quietly, all of you be!",
            "Be quiet, all of you!"
          ],
          answer: 2,
          why: "The form is the same for one person or many: be."
        }
      ]
    },
    {
      name: "How do I tell someone not to do it?",
      say: [
        "Put *Don't* before the plain verb. With words like \"late\", say *Don't be*. *Never* is for every time, not only today. \"Do not\" in full is stronger, so you see it on signs."
      ],
      tables: [
        {
          cols: [
            "You mean",
            "Say"
          ],
          rows: [
            [
              "not now",
              "*Don't open* the window. It's raining."
            ],
            [
              "do not feel or be so",
              "*Don't be* angry with him."
            ],
            [
              "not at any time",
              "*Never leave* a child alone in a car."
            ],
            [
              "on a sign",
              "*Do not feed* the animals."
            ],
            [
              "to calm someone",
              "*Don't worry*. We have time."
            ]
          ]
        }
      ],
      not: {
        wrong: "Not touch the wire.",
        right: "Don't touch the wire."
      },
      to: [
        "not"
      ],
      try: [
        {
          q: "___ shy. Ask your question.",
          options: [
            "Don't",
            "Not be",
            "Don't be"
          ],
          answer: 2,
          why: "\"Shy\" says how someone is, so you need \"be\" after \"don't\"."
        },
        {
          q: "Don't ___ your umbrella.",
          options: [
            "forget",
            "forgot",
            "to forget"
          ],
          answer: 0,
          why: "After \"don't\" the verb is plain: forget."
        },
        {
          q: "Which one is a rule for every time?",
          options: [
            "Don't drive tonight.",
            "Never drive after drinking."
          ],
          answer: 1,
          why: "\"Never\" means at no time. \"Tonight\" makes the other one about one evening."
        }
      ]
    },
    {
      name: "When does it sound rude?",
      say: [
        "Ask yourself: *who gains?* If the listener gains, the bare verb is kind. If *you* gain, it sounds like an order, so make it a question: *Could you* or *Can you*. The person can then say no."
      ],
      tables: [
        {
          cols: [
            "It helps them: the verb",
            "It helps you: ask"
          ],
          rows: [
            [
              "*Have* a biscuit.",
              "*Could you* pass me the biscuits?"
            ],
            [
              "*Take* a rest.",
              "*Can you* watch the kids for an hour?"
            ],
            [
              "*Call* me if you need help.",
              "*Could you* call me tonight?"
            ],
            [
              "*Borrow* my car any time.",
              "*Could I* borrow your car?"
            ]
          ],
          note: "With close family, and when there is danger, a bare verb is fine: \"Pass the salt\", \"Stop!\""
        }
      ],
      not: {
        wrong: "You, give me one coffee.",
        right: "Could I have a coffee, please?"
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "You want a stranger to take your photo. Say:",
          options: [
            "Take our photo.",
            "Could you take our photo, please?",
            "You take our photo, please."
          ],
          answer: 1,
          why: "The photo helps you, so ask. A question lets the person say no."
        },
        {
          q: "Which line is kind without any softening?",
          options: [
            "Try some of this cake.",
            "Bring me some of that cake."
          ],
          answer: 0,
          why: "The cake is for the listener, so the bare verb is an offer."
        },
        {
          q: "A car is coming and your friend does not see it. Say:",
          options: [
            "Could you please stop?",
            "Would you mind stopping?",
            "Stop!"
          ],
          answer: 2,
          why: "When there is danger, short and direct is right."
        }
      ]
    },
    {
      name: "Is \"please\" enough?",
      say: [
        "\"Please\" makes an order polite, but it is *still an order*. It is right for a notice, a class or a waiter. To ask a favour, use *Could you* and add \"please\" or a soft phrase."
      ],
      tables: [
        {
          cols: [
            "How it sounds",
            "Example"
          ],
          rows: [
            [
              "An order",
              "Send me the photos."
            ],
            [
              "A polite order",
              "*Please* send me the photos."
            ],
            [
              "A request",
              "*Could you* send me the photos, *please*?"
            ],
            [
              "A soft request",
              "*When you get a minute*, could you send me the photos?"
            ]
          ]
        },
        {
          title: "Where does \"please\" go?",
          cols: [
            "Place",
            "Example"
          ],
          rows: [
            [
              "At the start",
              "*Please* take a number."
            ],
            [
              "At the end",
              "Two tickets, *please*."
            ],
            [
              "After \"Could you\"",
              "Could you *please* speak slowly?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Could you give me please a glass of water?",
        right: "Could you please give me a glass of water?"
      },
      try: [
        {
          q: "You need a favour from a neighbour you hardly know. Say:",
          options: [
            "Please water my plants this week.",
            "Could you water my plants this week, please?"
          ],
          answer: 1,
          why: "\"Please\" with a bare verb is still an order. A question leaves the choice open."
        },
        {
          q: "Where is \"Please switch off your phones\" right?",
          options: [
            "On a notice in a cinema",
            "In a message to your boss",
            "To a guest at your dinner table"
          ],
          answer: 0,
          why: "On a notice for everyone, a polite order is normal."
        },
        {
          q: "Which one gives the person the most freedom?",
          options: [
            "Call me back, please.",
            "Please call me back.",
            "When you get a minute, could you call me back?"
          ],
          answer: 2,
          why: "It asks, and it also lets the person choose the time."
        }
      ]
    },
    {
      name: "How do I use Let's?",
      say: [
        "*Let's* + the plain verb suggests something for *you and the listener* together. It already means \"let us\", so do not add \"we\". To suggest not doing it, say *Let's not*."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Suggest something",
              "*Let's take* the metro."
            ],
            [
              "Suggest not doing it",
              "*Let's not tell* them yet."
            ],
            [
              "Check that they agree",
              "*Let's sit* outside, *shall we*?"
            ],
            [
              "Say yes",
              "Yes, *let's*."
            ],
            [
              "Suggest it as a question",
              "*Shall we* order dessert?"
            ]
          ],
          note: "A parent or a boss may also use \"Let's\" to give an order softly: \"Let's clean up this room.\""
        }
      ],
      not: {
        wrong: "Let's we go for a walk.",
        right: "Let's go for a walk."
      },
      to: [
        "tags"
      ],
      try: [
        {
          q: "It's late. ___ home.",
          options: [
            "Let's to go",
            "Let's we go",
            "Let's go"
          ],
          answer: 2,
          why: "After \"Let's\" comes the plain verb at once."
        },
        {
          q: "You think the sea is too rough to swim. Say:",
          options: [
            "Let's not swim today.",
            "Let's we not swim today."
          ],
          answer: 0,
          why: "The usual negative is \"Let's not\" and the plain verb."
        },
        {
          q: "\"Let's watch a film.\" Who will watch it?",
          options: [
            "Only the listener",
            "The speaker and the listener",
            "Only the speaker"
          ],
          answer: 1,
          why: "\"Let's\" means \"let us\": you and me together."
        }
      ]
    },
    {
      name: "Let me, let us know or lets?",
      say: [
        "*Let me* + the plain verb offers to do something yourself. *Let me know* means \"tell me\". *Lets* with no mark above means \"allows\", and it is not a suggestion."
      ],
      tables: [
        {
          cols: [
            "Say",
            "It means"
          ],
          rows: [
            [
              "*Let me* help you.",
              "I offer to help."
            ],
            [
              "*Let me* think.",
              "Give me a moment."
            ],
            [
              "*Let me know* the time.",
              "Tell me the time later."
            ],
            [
              "*Let us know* if you are late.",
              "Tell us."
            ],
            [
              "*Let's* ask someone.",
              "You and I ask together."
            ],
            [
              "This card *lets* you travel free.",
              "It allows you."
            ]
          ]
        }
      ],
      not: {
        wrong: "Let me to explain.",
        right: "Let me explain."
      },
      to: [
        "let-make"
      ],
      try: [
        {
          q: "Your aunt has two heavy bags. Say:",
          options: [
            "Let me take one.",
            "Let me to take one.",
            "Let me taking one."
          ],
          answer: 0,
          why: "After \"let me\" comes the plain verb, with no \"to\"."
        },
        {
          q: "Please ___ if you can come.",
          options: [
            "let's know",
            "let us know"
          ],
          answer: 1,
          why: "\"Let us know\" means \"tell us\", and both words are said in full."
        },
        {
          q: "My mother ___ me stay up late on Fridays.",
          options: [
            "let's",
            "let us",
            "lets"
          ],
          answer: 2,
          why: "Here it means \"allows\", so there is no mark above: lets."
        }
      ]
    },
    {
      name: "How do I remind or warn someone?",
      say: [
        "Use *Make sure*, *Remember to*, *Don't forget to* or *Be careful*. After \"make sure you\", the verb is in the *present*, even about the future: \"Make sure you *take* your passport.\""
      ],
      tables: [
        {
          cols: [
            "Say",
            "Then",
            "Example"
          ],
          rows: [
            [
              "Make sure",
              "you + present",
              "*Make sure* you *eat* something."
            ],
            [
              "Make sure",
              "to + verb",
              "*Make sure to* book early."
            ],
            [
              "Remember",
              "to + verb",
              "*Remember to* pay the milkman."
            ],
            [
              "Don't forget",
              "to + verb",
              "*Don't forget to* call Grandma."
            ],
            [
              "Be careful",
              "not to + verb",
              "*Be careful not to* slip."
            ],
            [
              "Be careful",
              "with + thing",
              "*Be careful with* that knife."
            ],
            [
              "Try",
              "not to + verb",
              "*Try not to* wake the baby."
            ]
          ]
        }
      ],
      not: {
        wrong: "Make sure you will lock the gate.",
        right: "Make sure you lock the gate."
      },
      try: [
        {
          q: "Make sure you ___ enough water on the trip.",
          options: [
            "will drink",
            "drinking",
            "drink"
          ],
          answer: 2,
          why: "After \"make sure you\", use the present, even for the future."
        },
        {
          q: "Don't forget ___ the lights off.",
          options: [
            "to turn",
            "turning"
          ],
          answer: 0,
          why: "It has not happened yet, so say \"to turn\"."
        },
        {
          q: "The floor is wet. Be careful ___.",
          options: [
            "to don't fall",
            "not to fall",
            "to not falling"
          ],
          answer: 1,
          why: "After \"be careful\" comes \"not to\" and the plain verb."
        }
      ]
    },
    {
      name: "How do I give directions or steps?",
      say: [
        "Give *one action at a time*, and start each step with the verb. Join the steps with *first, then, after that*. If there is a reason or a condition, say it first. In speech, you can also say \"you go\", \"you turn\"."
      ],
      tables: [
        {
          cols: [
            "What you say",
            "Example"
          ],
          rows: [
            [
              "The first step",
              "*First*, cross the bridge."
            ],
            [
              "The next steps",
              "*Then* take the second left."
            ],
            [
              "How long",
              "Keep going *until* you see a petrol pump."
            ],
            [
              "A reason first",
              "*To* open it, press the green button."
            ],
            [
              "A condition first",
              "*If* the gate is locked, ring the bell."
            ],
            [
              "The end",
              "It's on your right. *You can't miss it.*"
            ]
          ]
        }
      ],
      not: {
        wrong: "Then turning left at the bank.",
        right: "Then turn left at the bank."
      },
      try: [
        {
          q: "A tourist asks the way. Say:",
          options: [
            "Straight going, then right turning.",
            "Go straight, then turn right."
          ],
          answer: 1,
          why: "Each step starts with a plain verb: go, turn."
        },
        {
          q: "Which is the clearest step for a new cook?",
          options: [
            "Heat the oil. Then add the seeds.",
            "The oil should be hot and seeds are there.",
            "Heating the oil and adding seeds."
          ],
          answer: 0,
          why: "One action at a time, each with a plain verb, is easiest to follow."
        },
        {
          q: "___ straight until you reach the river.",
          options: [
            "Keeping",
            "To keep",
            "Keep"
          ],
          answer: 2,
          why: "A step starts with the plain verb: keep straight."
        }
      ]
    },
    {
      name: "Which everyday lines sound odd abroad?",
      say: [
        "Some lines are friendly in India, but a listener from another country may hear an order, or not know what you want. Keep them with friends at home, and use these with everyone else."
      ],
      tables: [
        {
          cols: [
            "Common in India",
            "Clear everywhere"
          ],
          rows: [
            [
              "Do one thing, call him.",
              "*Why don't you* call him? / *Try calling* him."
            ],
            [
              "Yes, tell me. (when someone calls you)",
              "*Hi, how can I help?*"
            ],
            [
              "\"Have your seat\", to one guest",
              "Please *have a seat*."
            ],
            [
              "Do the needful.",
              "Say the action: *Could you sign this?*"
            ],
            [
              "Kindly revert.",
              "*Please reply*. / *Could you let me know?*"
            ],
            [
              "You please wait.",
              "*Please wait here.*"
            ]
          ]
        }
      ],
      not: {
        wrong: "Do one thing, take a taxi.",
        right: "Why don't you take a taxi?"
      },
      try: [
        {
          q: "You want a visitor to sit. Say:",
          options: [
            "Please have a seat.",
            "Please have your seat."
          ],
          answer: 0,
          why: "The usual offer is \"have a seat\". \"Your seat\" sounds like a fixed place."
        },
        {
          q: "You want your landlord to repair a tap. Which line is clear?",
          options: [
            "Please do the needful.",
            "Kindly look into the matter.",
            "Could you send a plumber for the kitchen tap?"
          ],
          answer: 2,
          why: "Name the action, so that the person knows what you want."
        },
        {
          q: "Your friend has a headache. Which idea sounds friendly everywhere?",
          options: [
            "Do one thing, lie down.",
            "Why don't you lie down?"
          ],
          answer: 1,
          why: "\"Why don't you\" gives an idea and leaves the choice open."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Come and sit with us.",
        "Don't wait for me.",
        "Let me do the dishes.",
        "Turn the TV down, please."
      ]
    },
    {
      name: "Out and about",
      ex: [
        "Turn left at the lights.",
        "Mind your head.",
        "Keep the change.",
        "Stop here, please."
      ]
    },
    {
      name: "Friends and guests",
      ex: [
        "Help yourself.",
        "Let's meet at seven.",
        "Say hello to your parents.",
        "Take care!"
      ]
    },
    {
      name: "At work",
      ex: [
        "Let me check and call you back.",
        "Have a look at this.",
        "Could you send me the file?",
        "Let's start, shall we?"
      ]
    }
  ],
  talk: {
    title: "A short talk: directions on the phone",
    lines: [
      [
        "Zoya",
        "We're lost! *Could you* help us?"
      ],
      [
        "Kiran",
        "*Don't worry.* What can you see?"
      ],
      [
        "Zoya",
        "A big white temple."
      ],
      [
        "Kiran",
        "Good. *Go* past the temple and *take* the first right. *Then keep* going until you see a school."
      ],
      [
        "Zoya",
        "*Let me* write that down. First right, then the school."
      ],
      [
        "Kiran",
        "Yes. *Make sure* you *don't take* the second right. *Call* me when you reach the gate."
      ],
      [
        "Zoya",
        "Thanks. *Could you* put the kettle on?"
      ],
      [
        "Kiran",
        "It's on already. *Drive* safely!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Steps in a README, a runbook or a guide",
        r: "Start each step with the plain verb.",
        ex: [
          "Open the terminal and run the install script.",
          "Click Export, then choose CSV.",
          "If the build fails, check the logs."
        ]
      },
      {
        name: "Warnings and reminders",
        r: "Use \"Don't\", \"Never\", \"Make sure\" or \"Remember to\".",
        ex: [
          "Don't merge yet.",
          "Never commit a password.",
          "Make sure you take a backup first."
        ]
      },
      {
        name: "Offers, invitations and good wishes",
        r: "The plain verb is not rude in itself. It is the normal, friendly form when the action helps the listener.",
        ex: [
          "Have a seat.",
          "Take your time.",
          "Enjoy your leave!"
        ]
      },
      {
        name: "Suggesting what the team should do",
        r: "Say \"Let's\" and the plain verb: you and the listener do it together.",
        ex: [
          "Let's start with the demo.",
          "Let's keep this pull request small.",
          "Let's not release on a Friday."
        ]
      },
      {
        name: "Offering to do something yourself",
        r: "Say \"Let me\" and the plain verb.",
        ex: [
          "Let me check and get back to you.",
          "Let me share my screen."
        ]
      },
      {
        name: "Routine written instructions to a group",
        r: "A plain verb with \"please\" suits a notice or a routine email.",
        ex: [
          "Please update the ticket by Friday.",
          "Please mute your mic when you join."
        ]
      },
      {
        name: "Small, quick things between close colleagues",
        r: "Direct is fine here, and in an emergency.",
        ex: [
          "Send me the link when you can.",
          "Roll it back now."
        ]
      }
    ],
    no: [
      {
        name: "A favour: the action helps you",
        ex: "Could you send me the logs?",
        t: "requests"
      },
      {
        name: "Steps in a live demo",
        ex: "First you open Settings, then you click Export.",
        t: "present"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "you",
      verb: "plain verb",
      what: "the rest",
      small: "do, let's",
      neg: "not",
      ask: "could",
      when: "when"
    },
    frames: [
      {
        tab: "Statement",
        blocks: [
          [
            "who",
            "you"
          ],
          [
            "verb",
            "run"
          ],
          [
            "what",
            "the tests"
          ]
        ],
        end: ".",
        say: "You run the tests.",
        note: "A statement: it says what you do. It does not tell anyone to do it."
      },
      {
        tab: "Instruction",
        blocks: [
          [
            "verb",
            "run"
          ],
          [
            "what",
            "the tests"
          ]
        ],
        end: ".",
        say: "Run the tests.",
        note: "\"You\" drops out and the plain verb comes first. This is the form for steps and warnings."
      },
      {
        tab: "Don't",
        blocks: [
          [
            "small",
            "do"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "run"
          ],
          [
            "what",
            "the tests"
          ],
          [
            "when",
            "yet"
          ]
        ],
        end: ".",
        say: "Don't run the tests yet.",
        note: "For \"not\", \"Don't\" goes in front. The verb stays plain, for one person or many."
      },
      {
        tab: "Let's",
        blocks: [
          [
            "small",
            "let's"
          ],
          [
            "verb",
            "run"
          ],
          [
            "what",
            "the tests"
          ]
        ],
        end: ".",
        say: "Let's run the tests.",
        note: "\"Let's\" makes it a suggestion for the two of us. The plain verb follows at once: never \"Let's we run\"."
      },
      {
        tab: "Ask",
        blocks: [
          [
            "ask",
            "could"
          ],
          [
            "who",
            "you"
          ],
          [
            "verb",
            "run"
          ],
          [
            "what",
            "the tests"
          ]
        ],
        end: "?",
        say: "Could you run the tests?",
        note: "For a favour, \"you\" comes back behind \"could\". Now it is a question, and the listener can say no."
      }
    ]
  },
  form: [
    [
      "an instruction",
      "plain verb first",
      "Click Save. Run the tests first."
    ],
    [
      "a negative instruction",
      "Don't / Do not + plain verb",
      "Don't merge yet. Do not share the key."
    ],
    [
      "with be",
      "Be ... / Don't be ...",
      "Be careful. Don't be late."
    ],
    [
      "a rule for every time",
      "Always / Never + plain verb",
      "Always pull first. Never commit a password."
    ],
    [
      "a polite written instruction",
      "Please + plain verb",
      "Please update the ticket by Friday."
    ],
    [
      "a suggestion that includes you",
      "Let's + plain verb",
      "Let's start. Let's take this offline."
    ],
    [
      "suggesting not to",
      "Let's not + plain verb",
      "Let's not release on a Friday."
    ],
    [
      "an offer to do it yourself",
      "Let me + plain verb",
      "Let me check the logs."
    ],
    [
      "a warning",
      "Make sure ..., Be careful not to ...",
      "Make sure you take a backup. Be careful not to drop the table."
    ],
    [
      "a warm invitation",
      "Do + plain verb",
      "Do let me know if anything is unclear."
    ],
    [
      "asking a person for something",
      "Could you ...? / If you could ...",
      "Could you send me the logs?"
    ]
  ],
  rules: [
    {
      r: "\"Do\" before the plain verb makes an offer or an invitation warmer. It is a little formal, and it is not used for orders.",
      ex: [
        "Do let me know if anything is unclear.",
        "Do join us if you are free.",
        "Do have a look when you get a chance."
      ],
      more: true
    },
    {
      r: "To say who should act, put the name first or last, with a comma. A strong \"You\" in front of an order sounds angry. \"You\" is fine when you share out jobs.",
      ex: [
        "Asha, open the door, please.",
        "Someone call a doctor!",
        "You make the tea, and I'll cut the cake."
      ],
      more: true
    },
    {
      r: "A bare verb with \"and\" or \"or\" and a result works like \"if\". It is common in talk.",
      ex: [
        "Turn left and you'll see the shop. (If you turn left, you'll see it.)",
        "Hurry, or we'll miss the train. (If we don't hurry, we'll miss it.)"
      ],
      more: true
    },
    {
      r: "\"Avoid\" and \"consider\" take an -ing form. They are common in written advice, and \"consider\" leaves the choice to the reader.",
      ex: [
        "Avoid driving at night.",
        "Consider booking early."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "Said short and falling, a plain verb is an order. In a request, keep the voice level and let it rise a little at the end.",
      ex: [
        "SEND it.",
        "Could you SEND it today?"
      ]
    },
    {
      r: "\"Let's\" is one beat, the same sound as \"lets\". The beat falls on the verb after it. In \"Let us know\", say both words.",
      ex: [
        "Let's START.",
        "Let's NOT change the plan.",
        "Let us KNOW."
      ]
    },
    {
      r: "In a warning, \"Don't\" and \"Never\" are strong, with the long \"oh\" in \"don't\": DOHNT.",
      ex: [
        "DON'T push to main.",
        "NEVER share the key."
      ]
    },
    {
      r: "\"please\" at the end is light and rises a little. A heavy, falling \"please\" sounds impatient.",
      ex: [
        "Mute your mic, please.",
        "One moment, please."
      ]
    },
    {
      r: "When you read out steps, stop after each step. Lean on the action word and on the thing.",
      ex: [
        "OPEN Settings. CLICK Export. CHOOSE CSV."
      ]
    }
  ],
  traps: [
    {
      wrong: "Don't forgot your ticket.",
      right: "Don't forget your ticket.",
      note: "After \"Don't\", the verb is plain: forget. (Step 3)"
    },
    {
      wrong: "Don't angry with me.",
      right: "Don't be angry with me.",
      note: "\"Angry\" says how someone is, so you need \"be\". (Step 3)"
    },
    {
      wrong: "Please to come in.",
      right: "Please come in.",
      note: "After \"please\" the verb is plain, with no \"to\". (Step 2)"
    },
    {
      wrong: "Let's we have lunch.",
      right: "Let's have lunch.",
      note: "\"Let's\" already means \"let us\", so the verb follows at once. (Step 6)"
    },
    {
      wrong: "Make sure you will bring your card.",
      right: "Make sure you bring your card.",
      note: "After \"make sure you\", use the present, even for the future. (Step 8)"
    },
    {
      wrong: "Do one thing, restart your phone.",
      right: "Try restarting your phone.",
      note: "In India, \"Do one thing\" opens a friendly idea. Abroad it sounds like the start of an order. (Step 10)",
      habit: true
    },
    {
      wrong: "Please have your seat.",
      right: "Please have a seat.",
      note: "The offer is \"Have a seat\" or \"Take a seat\". (Step 10)",
      habit: true
    },
    {
      wrong: "Kindly do the needful.",
      right: "Could you please sign the form?",
      note: "People abroad do not know what you need. Name the action. \"Kindly\" can sound cold, so say \"please\". (Step 10)",
      habit: true
    },
    {
      wrong: "Please ensure to come on time.",
      right: "Please make sure you come on time.",
      note: "\"Ensure\" takes \"that\" and a full sentence. \"Make sure you\" is the everyday form. (Step 8)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "A recipe says: \"Boil the milk for five minutes.\" Is the writer rude?",
      options: [
        "Yes. It needs \"please\" to be polite.",
        "No. In steps, the plain verb is normal.",
        "Yes. Steps should say \"you should\"."
      ],
      answer: 1,
      why: "Steps help the reader, so the plain verb is the normal, friendly form. \"Please\" in every step only makes a recipe longer."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "You message a new neighbour: \"Please move your car today.\" How does it read?",
      options: [
        "As a polite order: you expect it to be done.",
        "As a question that they are free to refuse.",
        "As a friendly offer of help."
      ],
      answer: 0,
      why: "\"Please\" makes an order polite. It does not turn it into a question. For a favour, write \"Could you move your car today?\""
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "Which line is friendly as a plain verb, with no softening?",
      options: [
        "Give me your umbrella.",
        "Come to my house and help me.",
        "Have some coffee."
      ],
      answer: 2,
      why: "An offer helps the listener, so the plain verb is warm. The other two help the speaker, so they sound like orders."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "A mother says to her son: \"Let's put these toys away.\" Who has to act?",
      options: [
        "Her son: it is a gentle order.",
        "Only the mother.",
        "Nobody: it is only a thought."
      ],
      answer: 0,
      why: "\"Let's\" includes the speaker in words. From a parent or a boss, it is often a soft way to give an order."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "___ swim here. The water is deep. (not)",
      answers: [
        "Don't",
        "Do not",
        "Never"
      ],
      why: "To tell someone not to do it, start with \"Don't\" or \"Do not\", then the plain verb. \"Never\" makes it a rule for every time."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Please to share your address.",
      answers: [
        "Please share your address.",
        "Could you please share your address?",
        "Could you share your address, please?",
        "Could you share your address?",
        "Share your address, please.",
        "Can you share your address, please?",
        "Can you please share your address?"
      ],
      why: "After \"please\" the verb is plain, with no \"to\": Please share."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Let's we cook something new.",
      answers: [
        "Let's cook something new.",
        "Shall we cook something new?"
      ],
      why: "\"Let's\" already means \"let us\", so the plain verb follows at once: Let's cook."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Let's ___ drive in this rain. It is too risky. (not)",
      answers: [
        "not"
      ],
      why: "To suggest not doing something, say \"Let's not\" and the plain verb: Let's not drive."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "make",
        "sure",
        "you",
        "take",
        "your",
        "medicine",
        "first"
      ],
      answers: [
        "Make sure you take your medicine first."
      ],
      why: "\"Make sure\" comes first, then \"you\" and a verb in the present: Make sure you take.",
      also: [
        "First make sure you take your medicine.",
        "Make sure you first take your medicine."
      ]
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "Don't",
        "late",
        "for",
        "the",
        "wedding."
      ],
      gap: 1,
      word: "be",
      options: [
        "be",
        "are",
        "is"
      ],
      why: "\"Late\" says how someone is, so the order needs \"be\": Don't be late."
    },
    {
      t: "match",
      stage: 2,
      step: 10,
      left: [
        "Send me the photos.",
        "Yes, tell me.",
        "Wait.",
        "Do the needful."
      ],
      right: [
        "Could you send me the photos?",
        "Hi, how can I help?",
        "Give me a moment, please.",
        "Could you sign the form?"
      ],
      why: "Each line on the right says the same thing in a way that does not sound like an order. The last one also names the action."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Please ensure to reach the station on time.",
      answers: [
        "Please make sure you reach the station on time.",
        "Please make sure that you reach the station on time.",
        "Please make sure to reach the station on time.",
        "Please ensure that you reach the station on time.",
        "Please ensure you reach the station on time.",
        "Please reach the station on time.",
        "Please be at the station on time.",
        "Please get to the station on time."
      ],
      why: "\"Ensure\" takes \"that\" and a full sentence, not \"to\" + verb. The everyday form is \"make sure you reach\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "do",
        "let",
        "me",
        "know",
        "if",
        "you",
        "need",
        "anything"
      ],
      answers: [
        "Do let me know if you need anything."
      ],
      also: [
        "If you need anything do let me know."
      ],
      why: "\"Do\" in front of the plain verb makes the invitation warmer: Do let me know."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Don't forgot to buy bread.",
      answers: [
        "Don't forget to buy bread.",
        "Remember to buy bread."
      ],
      why: "After \"Don't\", the verb is plain: forget."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "Please ___ know by Friday if you can come to the party.",
      options: [
        "let's",
        "let us",
        "lets"
      ],
      answer: 1,
      why: "\"Let us know\" means \"tell us\", and it is written in full. \"Let's\" is only for a suggestion: Let's start."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Make sure the windows ___ closed before you go out. (be)",
      answers: [
        "are"
      ],
      why: "After \"Make sure\", use the present, even for the future: make sure they are closed."
    },
    {
      t: "dictate",
      stage: 3,
      step: 3,
      say: "Don't leave your bag on the seat.",
      why: "\"Don't\" has the long \"oh\" and is strong in a warning. The verb after it is plain."
    },
    {
      t: "dictate",
      stage: 3,
      step: 6,
      say: "Let's not change the plan now.",
      why: "\"Let's\" is one beat. The \"not\" comes right after it: Let's not."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A chat message to Daniel, a colleague in Berlin you do not know well. You need the staging logs today. Ask: do not tell.",
      plain: "Send me the staging logs today.",
      answers: [
        "Could you send me the staging logs today?",
        "Hi Daniel, could you send me the staging logs today, please?",
        "Would you be able to send me the staging logs today?",
        "If you could send me the staging logs today, that would be great."
      ],
      need: [
        {
          label: "Make it a question: \"Could you\", \"Can you\", \"Would you\" or \"If you could\"",
          any: [
            "could you",
            "can you",
            "would you",
            "if you could",
            "would it be possible",
            "is it possible",
            "could i",
            "can i",
            "may i",
            "i was wondering if",
            "i would appreciate it if",
            "i would be grateful if",
            "do you think you could",
            "do you mind",
            "any chance you could",
            "would you mind"
          ]
        },
        {
          label: "Say what you need: the staging logs",
          any: [
            "staging logs",
            "logs from staging",
            "logs for staging",
            "staging log"
          ]
        }
      ],
      avoid: [
        {
          label: "Not \"kindly\" or \"do the needful\"",
          any: [
            "kindly",
            "needful"
          ]
        }
      ],
      bad: [
        "Please send me the staging logs today.",
        "Kindly send me the staging logs today.",
        "Send me the staging logs today, please."
      ],
      why: "The logs help you, not Daniel, so a plain verb sounds like an order. A question with \"Could you\" lets him say no.",
      step: 4
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A code review comment for Kavita, a peer. You think the function needs a clearer name. Suggest it: do not order it.",
      plain: "Rename this function.",
      answers: [
        "Could we rename this function?",
        "Consider renaming this function to something clearer.",
        "How about renaming this function?",
        "Let's rename this function to something clearer."
      ],
      need: [
        {
          label: "Make it a suggestion: \"Could we\", \"Consider\", \"How about\", \"Let's\", \"I'd suggest\"",
          any: [
            "could we",
            "could you",
            "can we",
            "can you",
            "shall we",
            "would you",
            "consider",
            "how about",
            "what about",
            "let us",
            "i would",
            "i'd",
            "i suggest",
            "maybe",
            "perhaps",
            "why do not we",
            "what do you think",
            "might be",
            "may be worth",
            "would be worth",
            "it is worth",
            "could use",
            "might",
            "would it make sense",
            "do you think",
            "i wonder",
            "suggest",
            "suggestion",
            "thoughts on",
            "wdyt"
          ]
        },
        {
          label: "Keep the action: rename, or a clearer name",
          any: [
            "rename",
            "renaming",
            "clearer name",
            "better name",
            "different name",
            "another name",
            "new name"
          ]
        }
      ],
      bad: [
        "Rename this function.",
        "Please rename this function.",
        "Rename this function please."
      ],
      why: "A peer may have a reason for the name. \"Could we\" and \"Consider\" open a talk. \"Rename this\" closes it.",
      step: 4
    },
    {
      t: "build",
      stage: 3,
      step: 8,
      start: "Open the oven.",
      why: "\"Don't\" goes in front of the plain verb, and \"yet\" goes at the end. After \"make sure\", the verb is in the present: the cake is ready.",
      steps: [
        {
          add: "don't",
          answers: [
            "Don't open the oven."
          ],
          bad: [
            "Not open the oven.",
            "Don't opens the oven."
          ]
        },
        {
          add: "yet",
          answers: [
            "Don't open the oven yet."
          ],
          bad: [
            "Don't open yet the oven.",
            "Yet don't open the oven."
          ]
        },
        {
          add: "make sure the cake is ready",
          answers: [
            "Don't open the oven yet. Make sure the cake is ready first.",
            "Don't open the oven yet. Make sure the cake is ready.",
            "Don't open the oven yet. First, make sure the cake is ready.",
            "Don't open the oven yet: make sure the cake is ready.",
            "Don't open the oven yet: make sure the cake is ready first.",
            "Make sure the cake is ready first. Don't open the oven yet.",
            "Make sure the cake is ready. Don't open the oven yet."
          ],
          bad: [
            "Don't open the oven yet. Make sure the cake will ready.",
            "Don't open the oven yet. Make sure to the cake is ready."
          ]
        }
      ]
    },
    {
      t: "choose",
      stage: 3,
      step: 9,
      q: "Which line fits best as a step in a recipe?",
      options: [
        "You should cut the potatoes.",
        "Cut the potatoes.",
        "Cutting the potatoes.",
        "The cook cuts the potatoes."
      ],
      answer: 1,
      why: "A step starts with the plain verb. It is the shortest form, and every step then looks the same."
    },
    {
      t: "fix",
      stage: 3,
      step: 10,
      wrong: "Do one thing, talk to your sister.",
      answers: [
        "Try talking to your sister.",
        "Why don't you talk to your sister?",
        "How about talking to your sister?",
        "Maybe you should talk to your sister.",
        "You should talk to your sister.",
        "Maybe talk to your sister.",
        "Just talk to your sister.",
        "Talk to your sister.",
        "You could talk to your sister.",
        "Please talk to your sister."
      ],
      why: "Open an idea with \"Try\" + an -ing form or \"Why don't you\". Abroad, \"Do one thing\" sounds like the start of an order."
    },
    {
      t: "say",
      stage: 3,
      step: 9,
      text: "Go straight, turn left, and stop at the red gate."
    },
    {
      t: "say",
      stage: 3,
      step: 5,
      text: "Could you call me when you get a minute?"
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "\"I have a bad cold.\" \"Oh dear. ___ well soon!\" (wish: one word)",
      answers: [
        "Get"
      ],
      why: "A good wish starts with the plain verb: Get well soon."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "Which one is a warning?",
      options: [
        "Enjoy your meal.",
        "Mind the step.",
        "Help yourself."
      ],
      answer: 1,
      why: "\"Mind the step\" tells the listener to be careful. The others are a wish and an offer."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "have",
        "a",
        "great",
        "time",
        "at",
        "the",
        "beach"
      ],
      answers: [
        "Have a great time at the beach."
      ],
      why: "A good wish starts with the plain verb: Have."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Please to sit down.",
      answers: [
        "Please sit down.",
        "Please have a seat.",
        "Please take a seat."
      ],
      why: "After \"please\" the verb is plain, with no \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Please ___ patient. The doctor will see you soon. (be)",
      answers: [
        "be"
      ],
      why: "\"Patient\" says how someone is, so use \"be\" in its plain form."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "take",
        "off",
        "your",
        "shoes",
        "at",
        "the",
        "door"
      ],
      answers: [
        "Take off your shoes at the door."
      ],
      why: "Start with the plain verb. There is no \"you\" in front of it.",
      also: [
        "Take your shoes off at the door.",
        "At the door take off your shoes.",
        "At the door take your shoes off."
      ]
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "\"What time does the film start?\" \"One second. ___ me check.\"",
      answers: [
        "Let"
      ],
      why: "\"Let me\" + the plain verb offers to do something yourself."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Let me to carry your bag.",
      answers: [
        "Let me carry your bag.",
        "I will carry your bag."
      ],
      why: "After \"let me\" the verb is plain, with no \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "___ straight until you see a hospital on your left. (go)",
      answers: [
        "Go",
        "Keep going"
      ],
      why: "Each step starts with the plain verb: Go straight."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "if",
        "you",
        "get",
        "lost",
        "call",
        "me"
      ],
      answers: [
        "If you get lost, call me.",
        "Call me if you get lost."
      ],
      why: "In steps, the condition often comes first: If you get lost, call me."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "You email an uncle in London and want an answer. Which line is clear and natural to him?",
      options: [
        "Kindly revert at the earliest.",
        "Do reply me back soon.",
        "Please let me know when you can."
      ],
      answer: 2,
      why: "\"Revert\" means \"go back to how it was\" outside India, so say \"reply\" or \"let me know\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "A friend is coming to your home for the first time. Write the way from the nearest station: five or six steps, one warning, and what to do if they get lost.",
      min: 6,
      checklist: [
        "Each step starts with a plain verb",
        "One warning with Make sure, Don't or Be careful",
        "A condition comes first: If ..."
      ],
      model: "Come out of the station by the east gate. Cross the road, but be careful: the buses are fast. Then walk straight until you see a sweet shop. Turn left there and take the second lane. Don't take the first lane, because it's closed at the end. Our building is the yellow one on your right. If you get lost, call me and stay where you are."
    },
    {
      kind: "speak",
      ask: "Ask a colleague in another country for three things you need this week. Soften each one in a different way, and say by when.",
      secs: 45,
      checklist: [
        "No bare order: each one is a question or has a softener",
        "Each request names the thing and the time",
        "The voice rises a little at the end of each question"
      ],
      model: "Hi Daniel. Could you send me the staging logs by this evening? Also, when you get a minute, could you have a look at my pull request? It is a small one. And if you could share the test data before Thursday, that would be great. Do let me know if any of this is a problem."
    }
  ],
  probe: [
    6,
    7,
    19
  ],
  see: [
    "t:requests",
    "t:let-make",
    "t:not",
    "t:tags",
    "t:emphasis",
    "t:joining",
    "t:said-told",
    "l:question-frames",
    "u:wr-docs",
    "u:wr-commit",
    "u:wr-request",
    "u:wr-review",
    "u:sp-demo"
  ],
  advPractice: [
    13
  ]
};
