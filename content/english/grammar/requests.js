// Grammar topic "requests". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Home of: polite requests (Can you, Could you, Would you mind, I was wondering), answering them, offers (Shall I,
// Would you like me to), permission (Can I, May I, Is it OK if I), suggestions (Shall we, How about, Why don't we),
// "I'd like", and the level a chat, an email or a client needs. "Let's" and orders: imperative.js. A question inside
// a request ("Could you tell me where ..."): indirect-q.js. "want you to": let-make.js.
module.exports = {
  v: 2,
  id: "requests",
  name: "Requests, offers, permission and suggestions",
  title: "Could you ...? Shall I ...? May I ...?",
  level: "core",
  needs: [
    "can"
  ],
  hook: "Ask with a question, not an order: Could you wait? Could I sit here? Shall I help? \"Could you\" + the verb is right with everyone.",
  use: "To ask people to do things, ask for things, ask permission, offer help and suggest ideas, without sounding rude or too formal.",
  glance: {
    cols: [
      "You want to",
      "Say",
      "Example"
    ],
    rows: [
      [
        "Ask someone to do it",
        "*Could you* + verb",
        "*Could you* wait here?"
      ],
      [
        "Ask a favour",
        "*Would you mind* + -ing",
        "*Would you mind* wait*ing*?"
      ],
      [
        "Ask for a thing",
        "*Could I have*",
        "*Could I have* some water?"
      ],
      [
        "Ask permission",
        "*Can I, Could I*",
        "*Can I* sit here?"
      ],
      [
        "Offer help",
        "*Shall I*",
        "*Shall I* help you?"
      ],
      [
        "Suggest an idea",
        "*Let's, Shall we*",
        "*Let's* eat."
      ],
      [
        "Say yes",
        "*Sure. Of course.*",
        "\"Could you help?\" \"*Sure.*\""
      ]
    ]
  },
  steps: [
    {
      name: "How do I ask someone to do something?",
      say: [
        "Say *Can you* or *Could you*, then the verb with nothing added. *Could you* is a little more polite, and it is right with everyone. Here \"could\" is not about the past."
      ],
      tables: [
        {
          cols: [
            "Who you ask",
            "Say"
          ],
          rows: [
            [
              "Family, a friend, a close colleague",
              "*Can you* pass the salt?"
            ],
            [
              "Anyone: a stranger, a neighbour, your boss",
              "*Could you* move your car a little?"
            ],
            [
              "A client, a letter, a formal email",
              "*Could you please* confirm the address?"
            ]
          ],
          note: "A good request also says when, and why: \"Could you call me before six? I have to book the tickets.\""
        }
      ],
      not: {
        wrong: "Could you to open the door?",
        right: "Could you open the door?"
      },
      try: [
        {
          q: "Excuse me, could you ___ a photo of us?",
          options: [
            "take",
            "to take",
            "taking"
          ],
          answer: 0,
          why: "After \"could you\" the verb has nothing added."
        },
        {
          q: "You ask a stranger for help. What do you say?",
          options: [
            "You tell me the way to the bank.",
            "Could you tell me the way to the bank?"
          ],
          answer: 1,
          why: "A question with \"could you\" is polite with a person you do not know."
        },
        {
          q: "\"Could you help me?\" Is this about the past?",
          options: [
            "Yes, about yesterday",
            "No, about now"
          ],
          answer: 1,
          why: "In a request, \"could\" is only a polite form of \"can\". You want the help now."
        }
      ]
    },
    {
      name: "Is please enough to be polite?",
      say: [
        "No. \"Please\" before an order is still an order. Ask a question, so that the person can say no. Put *please* at the end, or after \"could you\"."
      ],
      tables: [
        {
          cols: [
            "It sounds like an order",
            "It sounds like a request"
          ],
          rows: [
            [
              "Please close the door.",
              "*Could you* close the door, *please*?"
            ],
            [
              "Kindly do the needful for this form.",
              "*Could you* sign this form by Friday?"
            ],
            [
              "I want you to come early.",
              "*Could you* come early tomorrow?"
            ]
          ],
          note: "\"Kindly\" and \"do the needful\" are Indian habits. In other countries they sound like an office notice. Say the exact action."
        },
        {
          title: "When an order is right",
          cols: [
            "When",
            "Say"
          ],
          rows: [
            [
              "Danger",
              "Stop! Get back!"
            ],
            [
              "Steps in a guide or a recipe",
              "Add two eggs."
            ],
            [
              "Welcoming a guest",
              "Please sit down. Have some tea."
            ]
          ]
        }
      ],
      tip: "Can the other person say no easily? Then it sounds polite.",
      to: [
        "imperative"
      ],
      try: [
        {
          q: "Which is a request, not an order?",
          options: [
            "Please bring my bag.",
            "Could you bring my bag, please?"
          ],
          answer: 1,
          why: "A question leaves the person free to say no."
        },
        {
          q: "Which one tells the reader what to do?",
          options: [
            "Could you send me the photos by Monday?",
            "Kindly do the needful."
          ],
          answer: 0,
          why: "It names the action and the day. \"The needful\" makes the reader guess."
        },
        {
          q: "A child runs towards the road. What do you shout?",
          options: [
            "Would you mind stopping?",
            "Could you please stop?",
            "Stop!"
          ],
          answer: 2,
          why: "In danger, a short order is right. Nobody hears it as rude."
        }
      ]
    },
    {
      name: "How do I ask a bigger favour? Would you mind",
      say: [
        "Say *Would you mind* + the *-ing* form. It means \"Is it a problem for you?\" You can also say *Would you be able to* + the verb. The bigger the favour, the longer the question."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What follows",
            "Example"
          ],
          rows: [
            [
              "Could you",
              "the verb",
              "Could you *feed* the cat?"
            ],
            [
              "Would you mind",
              "verb + -ing",
              "Would you mind *feeding* the cat this week?"
            ],
            [
              "Would you be able to",
              "the verb",
              "Would you be able to *drive* us to the airport?"
            ]
          ],
          note: "For a small thing, a long question sounds strange. \"Can you pass the salt?\" is enough."
        }
      ],
      not: {
        wrong: "Would you mind to wait outside?",
        right: "Would you mind waiting outside?"
      },
      try: [
        {
          q: "Would you mind ___ the music down?",
          options: [
            "to turn",
            "turning",
            "turn"
          ],
          answer: 1,
          why: "After \"mind\" comes the -ing form."
        },
        {
          q: "Would you be able to ___ my son from school?",
          options: [
            "pick up",
            "picking up"
          ],
          answer: 0,
          why: "After \"able to\" the verb has nothing added."
        },
        {
          q: "You need a neighbour to water your plants for two weeks. What do you say?",
          options: [
            "Water my plants.",
            "Would you mind watering my plants?"
          ],
          answer: 1,
          why: "Two weeks of work is a real favour, so ask with a longer, softer question."
        }
      ]
    },
    {
      name: "How do I ask for a thing?",
      say: [
        "In a shop, a café or a home, say *Could I have* or *Can I get*, then the thing. You can also say *I'd like* (I would like). *I want* and *Give me* sound hard to a stranger."
      ],
      tables: [
        {
          cols: [
            "Where",
            "Say"
          ],
          rows: [
            [
              "In a café",
              "*I'd like* a masala dosa, please."
            ],
            [
              "In a shop",
              "*Can I get* a bag for this?"
            ],
            [
              "At a friend's house",
              "*Could I have* some water?"
            ],
            [
              "At a counter",
              "*Could I have* your name, please?"
            ],
            [
              "With a verb",
              "*I'd like to* change my seat."
            ]
          ]
        }
      ],
      not: {
        wrong: "I like two tickets, please.",
        right: "I'd like two tickets, please."
      },
      try: [
        {
          q: "___ like a room for two nights, please.",
          options: [
            "I",
            "I'd"
          ],
          answer: 1,
          why: "\"I'd like\" asks for something. \"I like\" only tells people your taste."
        },
        {
          q: "You are at a café. Which is polite?",
          options: [
            "Give me the bill.",
            "Could I have the bill, please?"
          ],
          answer: 1,
          why: "\"Could I have\" asks. \"Give me\" is an order."
        },
        {
          q: "I'd like ___ this shirt.",
          options: [
            "to return",
            "return"
          ],
          answer: 0,
          why: "Before a verb, \"I'd like\" needs \"to\"."
        }
      ]
    },
    {
      name: "How do I ask permission? Can I, Could I, May I",
      say: [
        "Put *Can I*, *Could I* or *May I* before the verb. *Can I* is for every day, *Could I* is more polite, and *May I* is formal. *Is it OK if I* is friendly and safe."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What follows",
            "Example"
          ],
          rows: [
            [
              "Can I",
              "the verb",
              "*Can I* try this on?"
            ],
            [
              "Could I",
              "the verb",
              "*Could I* use your charger?"
            ],
            [
              "May I",
              "the verb",
              "*May I* come in?"
            ],
            [
              "Is it OK if I",
              "the verb",
              "*Is it OK if I* bring a friend?"
            ],
            [
              "Do you mind if I",
              "the verb",
              "*Do you mind if I* open the window?"
            ],
            [
              "Would you mind if I",
              "the past form",
              "*Would you mind if I* open*ed* the window?"
            ]
          ],
          note: "After \"Would you mind if I\", careful speakers use the past form, and some say \"if I open\". It is not about the past. It only makes the question softer."
        }
      ],
      not: {
        wrong: "Do I can sit here?",
        right: "Can I sit here?"
      },
      try: [
        {
          q: "___ borrow your pen?",
          options: [
            "Could I",
            "I could",
            "Do I can"
          ],
          answer: 0,
          why: "In a question, \"could\" comes before \"I\"."
        },
        {
          q: "Do you mind if I ___ early today?",
          options: [
            "leaving",
            "to leave",
            "leave"
          ],
          answer: 2,
          why: "After \"if I\" comes the verb, with no \"to\" and no -ing."
        },
        {
          q: "You are at the door of an interview room. Which one fits?",
          options: [
            "May I come in?",
            "I want to come in."
          ],
          answer: 0,
          why: "\"May I\" is formal, and it suits an interview."
        }
      ]
    },
    {
      name: "How do I say yes or no?",
      say: [
        "Say *Sure* or *Of course*, not \"Yes, you could\". Be careful with *mind*: the friendly answer is *Not at all*, because it means \"No, it is no problem\"."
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
              "Could you help me?",
              "*Sure.* / *Of course.*",
              "*Sorry, I can't* right now."
            ],
            [
              "Can I use this chair?",
              "*Yes, go ahead.*",
              "*Sorry*, it's taken."
            ],
            [
              "Would you mind moving a little?",
              "*Not at all.*",
              "*I'm sorry*, there's no space."
            ]
          ]
        },
        {
          title: "A kind no has three parts",
          cols: [
            "Part",
            "Say"
          ],
          rows: [
            [
              "Sorry",
              "*Sorry*, I can't come today."
            ],
            [
              "The reason",
              "*My son is ill.*"
            ],
            [
              "What you can do",
              "*I can come tomorrow.*"
            ]
          ]
        }
      ],
      not: {
        wrong: "\"Could I use your phone?\" \"Yes, you could.\"",
        right: "\"Could I use your phone?\" \"Yes, of course.\""
      },
      try: [
        {
          q: "\"Do you mind if I sit here?\" You are happy about it. What do you say?",
          options: [
            "Yes, I do.",
            "Not at all."
          ],
          answer: 1,
          why: "\"Do you mind\" means \"Is it a problem?\" So the friendly answer is a no."
        },
        {
          q: "\"Could you hold this for me?\"",
          options: [
            "Sure.",
            "Yes, I could."
          ],
          answer: 0,
          why: "\"Sure\" says that you will do it. \"Yes, I could\" does not sound like a promise."
        },
        {
          q: "Which is a kind no?",
          options: [
            "Not possible.",
            "Sorry, I can't tonight. I can help you tomorrow."
          ],
          answer: 1,
          why: "It says sorry, and then it offers something else."
        }
      ]
    },
    {
      name: "How do I offer help?",
      say: [
        "Say *Shall I* + the verb, or *Would you like me to* + the verb. When you decide at that moment, *I'll* and *Let me* are friendly. To offer a thing, say *Would you like*."
      ],
      tables: [
        {
          cols: [
            "You offer",
            "Say"
          ],
          rows: [
            [
              "To do something",
              "*Shall I* carry that?"
            ],
            [
              "The same, more polite",
              "*Would you like me to* call a doctor?"
            ],
            [
              "Quickly, on the spot",
              "*I'll* get the door. / *Let me* help."
            ],
            [
              "Food, drink, a seat",
              "*Would you like* some tea?"
            ]
          ],
          note: "American speakers say \"Should I carry that?\" To accept: \"Yes, please.\" To refuse: \"No, thanks.\""
        }
      ],
      not: {
        wrong: "Would you like that I drive?",
        right: "Would you like me to drive?"
      },
      try: [
        {
          q: "Would you like ___ your bag?",
          options: [
            "me to take",
            "that I take",
            "I take"
          ],
          answer: 0,
          why: "After \"would you like\": the person, then \"to\", then the verb."
        },
        {
          q: "You offer tea to a guest. What do you say?",
          options: [
            "Do you like some tea?",
            "Would you like some tea?"
          ],
          answer: 1,
          why: "\"Do you like\" asks about taste in general. \"Would you like\" offers it now."
        },
        {
          q: "\"Shall I make some coffee?\" You want some.",
          options: [
            "Yes, you shall.",
            "Yes, please."
          ],
          answer: 1,
          why: "Accept an offer with \"Yes, please\". Refuse it with \"No, thanks\"."
        }
      ]
    },
    {
      name: "How do I suggest something? Let's, Shall we",
      say: [
        "After *Let's*, *Shall we* and *Why don't we*, use the verb with nothing added. After *How about* and *What about*, use *-ing* or a thing."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What follows",
            "Example"
          ],
          rows: [
            [
              "Let's",
              "the verb",
              "*Let's* order a pizza."
            ],
            [
              "Shall we",
              "the verb",
              "*Shall we* go now?"
            ],
            [
              "Why don't we",
              "the verb",
              "*Why don't we* ask Neha?"
            ],
            [
              "How about",
              "verb + -ing",
              "*How about* watch*ing* a film?"
            ],
            [
              "How about",
              "a thing",
              "*How about* a cup of tea?"
            ]
          ],
          note: "To say yes: \"Good idea.\" To say no: \"I'd rather stay at home.\" Let's = let us."
        }
      ],
      not: {
        wrong: "Why not we take a cab?",
        right: "Why don't we take a cab?"
      },
      try: [
        {
          q: "How about ___ by train?",
          options: [
            "go",
            "to go",
            "going"
          ],
          answer: 2,
          why: "After \"how about\" the verb takes -ing."
        },
        {
          q: "Why ___ we meet at the station?",
          options: [
            "don't",
            "not"
          ],
          answer: 0,
          why: "The full form is \"Why don't we\" + the verb."
        },
        {
          q: "Let's ___ the kids to the zoo.",
          options: [
            "taking",
            "take",
            "to take"
          ],
          answer: 1,
          why: "After \"let's\" the verb has nothing added."
        }
      ]
    },
    {
      name: "Who will do it, you or I?",
      say: [
        "One small word changes who acts. *Could you*: the other person acts. *Could I* and *Shall I*: I act. *Shall we*: both of us act."
      ],
      tables: [
        {
          cols: [
            "The other person acts",
            "I act"
          ],
          rows: [
            [
              "Could *you* close the window?",
              "Could *I* close the window?"
            ],
            [
              "Can *you* pay?",
              "Can *I* pay?"
            ],
            [
              "Would you mind *driving*?",
              "Do you mind *if I drive*?"
            ]
          ]
        },
        {
          title: "Shall I, or shall we?",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "*Shall I* cook tonight?",
              "I offer to cook for you."
            ],
            [
              "*Shall we* cook tonight?",
              "I suggest that we cook together."
            ]
          ]
        }
      ],
      tip: "After \"mind\", look at the next word. With -ing the listener acts. With \"if I\" the speaker acts.",
      try: [
        {
          q: "\"Would you mind parking the car?\" Who will park it?",
          options: [
            "The listener",
            "The speaker"
          ],
          answer: 0,
          why: "\"Mind\" + -ing asks the other person to act."
        },
        {
          q: "You want to use a friend's laptop. What do you say?",
          options: [
            "Could you use your laptop?",
            "Could I use your laptop?"
          ],
          answer: 1,
          why: "You are the one who will use it, so \"Could I\"."
        },
        {
          q: "\"Shall we wash the car?\" Who will wash it?",
          options: [
            "Only the speaker",
            "Only the listener",
            "Both of us"
          ],
          answer: 2,
          why: "\"We\" means you and I together. It is a suggestion."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Can you turn off the fan?",
        "Could you get some milk on the way?",
        "Shall I set the table?",
        "Let's eat outside tonight."
      ]
    },
    {
      name: "Shops and cafés",
      ex: [
        "Could I have the menu, please?",
        "Can I try a bigger size?",
        "I'd like to pay by card.",
        "Could you pack this for me?"
      ]
    },
    {
      name: "Travel and the doctor",
      ex: [
        "Could you stop here, please?",
        "Is it OK if I put my bag here?",
        "Would you mind changing seats with me?",
        "Could I see the doctor this evening?"
      ]
    },
    {
      name: "At work",
      ex: [
        "Could you send it again by four?",
        "Can I call you back in five minutes?",
        "Shall we start?",
        "Would you like me to share my screen?"
      ]
    }
  ],
  talk: {
    title: "A short talk: on the train",
    lines: [
      [
        "Joseph",
        "Excuse me. *Would you mind moving* your bag?"
      ],
      [
        "Meera",
        "*Not at all.* Sorry. *Shall I put* it up there?"
      ],
      [
        "Joseph",
        "*Yes, please.* Thank you. *Is it OK if I open* the window?"
      ],
      [
        "Meera",
        "*Sure, go ahead.* It is hot in here."
      ],
      [
        "Joseph",
        "*Would you like* an orange?"
      ],
      [
        "Meera",
        "No, thanks. But *could I borrow* your newspaper?"
      ],
      [
        "Joseph",
        "*Of course.* Here you are."
      ],
      [
        "Meera",
        "Thanks. *How about getting* some tea at the next station?"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Asking someone to do something",
        r: "Say \"Can you\" to a teammate, \"Could you\" to anyone and \"Could you please\" to a client. For a real favour, say \"Would you mind\" + -ing.",
        ex: [
          "Can you rerun the job?",
          "Could you approve the access request by Thursday?",
          "Could you please confirm the delivery date?",
          "Would you mind sharing the logs?"
        ]
      },
      {
        name: "A big favour, or a senior person",
        r: "Match the size of the ask. A big favour, a senior person or a client needs a longer, softer form.",
        ex: [
          "Would you be able to share the test data by Monday?",
          "I was wondering if you could introduce me to the platform team.",
          "Can you pass me the charger? (a small ask needs no more)"
        ]
      },
      {
        name: "Asking for a thing",
        r: "Say \"Could I have\" or \"Can I get\" for a thing, and \"I'd like\" for what you want. \"I want\" and \"Give me\" sound like demands.",
        ex: [
          "Could I have the meeting link, please?",
          "I'd like to take Friday off.",
          "I'd like a copy of the report."
        ]
      },
      {
        name: "Asking permission",
        r: "\"Can I\" is the everyday form, \"Could I\" is more polite, and \"May I\" is formal.",
        ex: [
          "Can I use this desk?",
          "Could I leave at four today?",
          "May I add one point?"
        ]
      },
      {
        name: "Offering to do something",
        r: "Say \"Shall I\" or \"Would you like me to\". A quick offer on the spot is \"I'll\" or \"Let me\".",
        ex: [
          "Shall I share my screen?",
          "Would you like me to send a summary?",
          "I'll book the room.",
          "Let me check that for you."
        ]
      },
      {
        name: "Suggesting an idea",
        r: "Say \"Let's\", \"Why don't we\" or \"How about\" + -ing. \"We could\" is the softest.",
        ex: [
          "Let's start with the open tickets.",
          "How about moving the demo to Thursday?",
          "We could try a smaller batch size."
        ]
      }
    ],
    no: [
      {
        name: "An emergency, or a step in a guide",
        ex: "Rohan, roll back the release now.",
        t: "imperative"
      },
      {
        name: "Saying what you are able to do",
        ex: "I can review it after lunch.",
        t: "can"
      },
      {
        name: "A rule, not a favour",
        ex: "You need to restart the service after the change.",
        t: "must"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      ask: "asking words",
      verb: "action",
      what: "the rest"
    },
    frames: [
      {
        tab: "Order",
        blocks: [
          [
            "verb",
            "send"
          ],
          [
            "what",
            "me the logs"
          ]
        ],
        end: ".",
        say: "Send me the logs.",
        note: "An order. Right for steps in a guide, or in an emergency. As a request to a colleague it sounds cold."
      },
      {
        tab: "Can you",
        blocks: [
          [
            "ask",
            "can you"
          ],
          [
            "verb",
            "send"
          ],
          [
            "what",
            "me the logs"
          ]
        ],
        end: "?",
        say: "Can you send me the logs?",
        note: "A question: the other person can say no. That is what sounds polite. Fine for teammates and chat."
      },
      {
        tab: "Could you",
        blocks: [
          [
            "ask",
            "could you"
          ],
          [
            "verb",
            "send"
          ],
          [
            "what",
            "me the logs"
          ]
        ],
        end: "?",
        say: "Could you send me the logs?",
        note: "The safe choice for anyone: a peer, a manager, a client. \"could\" adds a little distance, and distance sounds polite."
      },
      {
        tab: "A favour",
        blocks: [
          [
            "ask",
            "would you mind"
          ],
          [
            "verb",
            "sending"
          ],
          [
            "what",
            "me the logs"
          ]
        ],
        end: "?",
        say: "Would you mind sending me the logs?",
        note: "For a real favour. After \"mind\" the action takes -ing: never \"mind to send\"."
      },
      {
        tab: "Big favour",
        blocks: [
          [
            "ask",
            "I was wondering if you could"
          ],
          [
            "verb",
            "send"
          ],
          [
            "what",
            "me the logs"
          ]
        ],
        end: ".",
        say: "I was wondering if you could send me the logs.",
        note: "For a big favour, or a senior person you do not know. It is a statement, so it ends with a full stop."
      }
    ]
  },
  form: [
    [
      "a teammate, on chat",
      "Can you + plain verb",
      "Can you check the build?"
    ],
    [
      "anyone: the safe choice",
      "Could you + plain verb",
      "Could you review this by Friday?"
    ],
    [
      "a client, a formal email",
      "Could you please + plain verb",
      "Could you please confirm the date?"
    ],
    [
      "a real favour",
      "Would you mind + -ing",
      "Would you mind sharing the logs?"
    ],
    [
      "a big favour",
      "I was wondering if you could + plain verb",
      "I was wondering if you could review my design."
    ],
    [
      "asking for a thing",
      "Could I have / Can I get + thing",
      "Could I have the link, please?"
    ],
    [
      "what you want",
      "I'd like + thing / + to + plain verb",
      "I'd like to take Friday off."
    ],
    [
      "offering",
      "Shall I / Would you like me to + plain verb",
      "Shall I share my screen?"
    ],
    [
      "permission",
      "Can I / Could I / May I + plain verb",
      "Could I leave at four today?"
    ],
    [
      "permission, softer",
      "Is it OK if I / Do you mind if I + present",
      "Do you mind if I record the call?"
    ],
    [
      "suggesting",
      "Let's / Shall we / Why don't we + plain verb",
      "Why don't we test it on staging first?"
    ],
    [
      "suggesting",
      "How about / What about + -ing",
      "How about moving the demo to Thursday?"
    ],
    [
      "saying yes",
      "Sure. / Of course. / No problem. After \"mind\": Not at all.",
      "\"Would you mind waiting?\" \"Not at all.\""
    ]
  ],
  rules: [
    {
      r: "For a big favour, longer frames add distance: \"I was wondering if you could\" (a statement, with a full stop) and \"Would it be possible to\". Careful writers keep the \"it\" in \"I'd appreciate it if you could\".",
      ex: [
        "I was wondering if you could review my design doc.",
        "Would it be possible to move the call to four?",
        "I'd appreciate it if you could reply by Friday."
      ],
      more: true
    },
    {
      r: "A question inside a request keeps the plain order, with the verb at the end. That has its own topic: Indirect questions.",
      ex: [
        "Could you tell me where the logs are?",
        "Do you know if the build passed?"
      ],
      not: "Could you tell me where are the logs?",
      more: true
    },
    {
      r: "\"Will you\" is correct, but it can sound impatient, as if you have asked before. \"Could you\" is safer.",
      ex: [
        "Will you be quiet? (an annoyed parent)",
        "Could you speak a little softly, please?"
      ],
      more: true
    },
    {
      r: "Questions with \"Would it be OK if I\" also take the past form in careful English. It is not about the past: it is softer.",
      ex: [
        "Would it be OK if I left at four?",
        "Would it be OK if I brought my daughter?"
      ],
      more: true
    },
    {
      r: "After \"want\", as after \"would like\", comes the person and then \"to\". It is more direct, so keep it for family and friends.",
      ex: [
        "Do you want me to drive?",
        "I want you to see this film."
      ],
      not: "Do you want that I drive?",
      more: true
    }
  ],
  vs: [
    {
      title: "How long should the question be?",
      cols: [
        "a small ask, a close colleague",
        "a big ask, or more distance"
      ],
      rows: [
        [
          "Can you share the link?",
          "Could you please share the test data by Monday?",
          "A teammate on chat. A client by email."
        ],
        [
          "Can I borrow your charger?",
          "Would it be OK if I took Friday off?",
          "A small thing. Something the other person must plan around."
        ],
        [
          "Shall I merge it?",
          "Would you like me to send a summary after the call?",
          "A quick offer to a peer. An offer to a client."
        ],
        [
          "Let's move the stand-up to ten.",
          "Could we move the review to Thursday?",
          "With a senior person, a suggestion often becomes a question with \"could we\"."
        ]
      ],
      tip: "Not sure? \"Could you ...?\" with a reason is never wrong. A very long form for a very small ask sounds like a joke."
    }
  ],
  say: [
    {
      r: "In a polite request the voice usually climbs at the end. The same words said flat and falling can sound like an order.",
      ex: [
        "Could you send me the LOGS? (the voice climbs on \"logs\")",
        "Can you help me, please? (a small climb on \"please\")"
      ]
    },
    {
      r: "\"Could you\" and \"Would you\" run together, and the l is silent: KUUD-yoo, WUUD-yoo. In fast speech you will hear KUU-juh and WUU-juh.",
      ex: [
        "Could you check this? (KUU-juh CHEK dhis)",
        "Would you mind waiting? (WUU-juh MYND WAY-ting)"
      ]
    },
    {
      r: "Stress the action and the thing, not the asking words. \"Can you\" is weak: kuhn-yoo.",
      ex: [
        "Could you SEND me the LOGS?",
        "Can you SHARE the LINK?"
      ]
    },
    {
      r: "\"please\" is light and comes last. A strong \"PLEASE\" at the front sounds annoyed.",
      ex: [
        "Could you mute your mic, please?",
        "Can everyone join by ten, please?"
      ]
    },
    {
      r: "\"I'd like\" has a small d: YD LYK. Without the d you say \"I like\", which only tells your taste.",
      ex: [
        "I'd like a window seat. (a request)",
        "I like a window seat. (a taste)"
      ]
    },
    {
      r: "\"Shall I\" is quick, with the stress on the action: shuh-LY SEND it? In \"Would you like me to\", the \"to\" is weak: tuh.",
      ex: [
        "Shall I send it?",
        "Would you like me to book it?"
      ]
    }
  ],
  traps: [
    {
      wrong: "Kindly do the needful.",
      right: "Could you sign the form by Thursday?",
      note: "Understood in India. In other countries the reader has to guess the action. Name it, and give the time. (Step 2)",
      habit: true
    },
    {
      wrong: "Please revert at the earliest.",
      right: "Could you reply by Friday?",
      note: "\"Revert\" means \"go back to an older state\". Say \"reply\" or \"get back to me\", and give a day. (Step 1)",
      habit: true
    },
    {
      wrong: "I request you to grant me leave on Friday.",
      right: "Could I take Friday off?",
      note: "\"I request you to\" sounds like a legal letter. A question with \"could\" is polite at every level. (Step 5)",
      habit: true
    },
    {
      wrong: "What is your good name?",
      right: "Could I have your name, please?",
      note: "\"Good name\" is an Indian habit. In other countries it is only \"your name\". (Step 4)",
      habit: true
    },
    {
      wrong: "Tell me.",
      right: "Yes, how can I help?",
      note: "When someone calls you or comes to you, \"Tell me\" alone can sound like an order. (Step 2)",
      habit: true
    },
    {
      wrong: "Would you mind to lend me your umbrella?",
      right: "Would you mind lending me your umbrella?",
      note: "After \"mind\" comes the -ing form, never \"to\". (Step 3)"
    },
    {
      wrong: "Would you like that I drop you home?",
      right: "Would you like me to drop you home?",
      note: "After \"would like\" comes the person, then \"to\" and the verb. (Step 7)"
    },
    {
      wrong: "I can take this chair?",
      right: "Can I take this chair?",
      note: "In a question, \"can\" comes before \"I\". (Step 5)",
      habit: true
    },
    {
      wrong: "Could you bring some milk? Sure, I will bring.",
      right: "Could you bring some milk? Sure, I'll bring some.",
      note: "\"Bring\" needs the thing after it: some, it, them. The short answer \"Sure, I will\" is also right. (Step 6)",
      habit: true
    },
    {
      wrong: "I am wanting a blue shirt.",
      right: "I'd like a blue shirt.",
      note: "\"Want\" usually takes no -ing. \"I want\" is correct, but \"I'd like\" is softer in a shop. (Step 4)",
      habit: true
    }
  ],
  practice: [
    {
      t: "match",
      stage: 1,
      step: 9,
      left: [
        "Shall I book a table?",
        "Could I book a table?",
        "Could you book a table?",
        "Shall we book a table?"
      ],
      right: [
        "I offer to do it",
        "I ask if I may do it",
        "I ask you to do it",
        "I suggest it for us both"
      ],
      why: "Look at the word after \"shall\" or \"could\". It tells you who will act."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "A man asks: \"Do you mind if I open the window?\" You are happy with that. What do you say?",
      options: [
        "Yes, I do.",
        "Not at all.",
        "Yes, please don't."
      ],
      answer: 1,
      why: "\"Do you mind\" means \"Is it a problem?\" So the friendly answer is a no: \"Not at all.\""
    },
    {
      t: "choose",
      stage: 1,
      step: 2,
      q: "A neighbour sends you this: \"Please move your car today.\" How does it sound?",
      options: [
        "Like a polite request",
        "Like an order with \"please\" on it",
        "Like a question"
      ],
      answer: 1,
      why: "\"Please\" + the verb is still an order. \"Could you move your car today, please?\" is a request."
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "\"Would you mind if I opened the window?\" Who wants to open it?",
      options: [
        "The speaker",
        "The listener",
        "Nobody: it is already open"
      ],
      answer: 0,
      why: "With \"if I\", the speaker acts. \"Would you mind opening the window?\" asks the listener to do it."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "You are eating with your family, and you need the salt. Which fits?",
      options: [
        "I was wondering if you could possibly pass me the salt.",
        "Can you pass me the salt?",
        "Kindly pass the salt."
      ],
      answer: 1,
      why: "A small thing, with people you know well, needs only \"Can you\". The long form is for big favours."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "Would you mind ___ the door?",
      options: [
        "closing",
        "to close",
        "close"
      ],
      answer: 0,
      why: "After \"mind\" comes the -ing form: mind closing."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "Could you to call me back tonight?",
      answers: [
        "Could you call me back tonight?",
        "Could you please call me back tonight?",
        "Could you call me back tonight, please?",
        "Can you call me back tonight?",
        "Can you please call me back tonight?",
        "Can you call me back tonight, please?",
        "Would you call me back tonight?"
      ],
      why: "After \"could you\" the verb has nothing added, so no \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Would you like ___ to make some tea? (I)",
      answers: [
        "me"
      ],
      why: "An offer: \"Would you like me to\" + the verb. After \"like\", \"I\" becomes \"me\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "do",
        "you",
        "mind",
        "if",
        "I",
        "sit",
        "here"
      ],
      end: "?",
      answers: [
        "Do you mind if I sit here?"
      ],
      why: "To ask permission: \"Do you mind if I\" + the verb. The friendly answer is \"Not at all\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "How about ___ the bill? You pay half, and I pay half. (split)",
      answers: [
        "splitting"
      ],
      why: "After \"how about\" the verb takes -ing, and the t doubles: splitting."
    },
    {
      t: "place",
      stage: 2,
      step: 8,
      words: [
        "Why",
        "we",
        "order",
        "some",
        "food?"
      ],
      gap: 1,
      word: "don't",
      options: [
        "don't",
        "not",
        "aren't"
      ],
      why: "The form is \"Why don't we\" + the verb. \"Why not we order\" is a common habit. \"Why not order some food?\" is also right."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Would you like that I carry your bag?",
      answers: [
        "Would you like me to carry your bag?",
        "Shall I carry your bag?",
        "Should I carry your bag?",
        "Do you want me to carry your bag?",
        "Can I carry your bag?",
        "May I carry your bag?",
        "Could I carry your bag?"
      ],
      why: "After \"would like\" comes the person, then \"to\" and the verb: like me to carry. \"Shall I carry\" is the short way."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "\"Could I sit here?\" Which reply gives permission?",
      options: [
        "Yes, you could.",
        "Yes, of course.",
        "Yes, you may be."
      ],
      answer: 1,
      why: "\"Could\" asks for permission, but it does not give it. Say \"Yes, of course\" or \"Yes, you can\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "Would you mind if I ___ my cousin to dinner?",
      options: [
        "brought",
        "will bring",
        "to bring"
      ],
      answer: 0,
      why: "After \"Would you mind if I\", use the past form: brought. It is not about the past. It is only softer."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "would",
        "you",
        "like",
        "me",
        "to",
        "water",
        "the",
        "plants"
      ],
      end: "?",
      answers: [
        "Would you like me to water the plants?"
      ],
      why: "A polite offer: \"would you like\", then \"me\", then \"to\" and the verb."
    },
    {
      t: "choose",
      stage: 2,
      q: "An interview is ending, and you have one question. Which fits best?",
      options: [
        "I want to ask one question.",
        "May I ask one question?",
        "One question is there."
      ],
      answer: 1,
      why: "\"May I\" is the formal way to ask permission, and it suits an interview. \"I want\" sounds like a demand.",
      step: 5
    },
    {
      t: "choose",
      stage: 2,
      q: "\"Shall I book a cab for you?\" You want the cab. What do you say?",
      options: [
        "Yes, you shall.",
        "Yes, please.",
        "Sure, I will do."
      ],
      answer: 1,
      why: "Accept an offer with \"Yes, please\" or \"That would be great, thanks\". Refuse with \"No, thanks\".",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "May I know your good name?",
      answers: [
        "May I have your name, please?",
        "May I have your name?",
        "Could I have your name, please?",
        "Could I have your name?",
        "Can I have your name, please?",
        "Can I have your name?",
        "May I ask your name?",
        "Could I ask your name?",
        "Can I ask your name?",
        "May I know your name?",
        "May I know your name, please?",
        "What is your name, please?",
        "What is your name?",
        "Could you tell me your name?",
        "Could you tell me your name, please?",
        "Could I get your name?",
        "Can I get your name?"
      ],
      why: "\"Good name\" is a habit in India. In other countries it is only \"your name\". The usual polite form is \"Could I have your name?\""
    },
    {
      t: "fix",
      stage: 3,
      step: 3,
      wrong: "Would you mind to hold my bag, and can you able to call a cab?",
      answers: [
        "Would you mind holding my bag, and can you call a cab?",
        "Would you mind holding my bag, and could you call a cab?",
        "Would you mind holding my bag, and are you able to call a cab?",
        "Would you mind holding my bag, and would you be able to call a cab?",
        "Would you mind holding my bag, and will you be able to call a cab?",
        "Would you mind holding my bag, and could you please call a cab?",
        "Do you mind holding my bag, and can you call a cab?",
        "Do you mind holding my bag, and could you call a cab?",
        "Would you mind holding my bag and calling a cab?"
      ],
      why: "After \"mind\" comes -ing: holding. And \"can\" never stands with \"able\": can you call."
    },
    {
      t: "choose",
      stage: 3,
      step: 2,
      q: "You smell gas in the kitchen. Your brother is near the cooker. What do you say?",
      options: [
        "I was wondering if you could turn off the gas.",
        "Turn off the gas, now!",
        "Kindly do the needful for the gas."
      ],
      answer: 1,
      why: "In danger, a clear order is right, and nobody hears it as rude. A long polite question costs time."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Email to the IT team. You need read access to the payment logs by Thursday, for an audit.",
      plain: "I need the access of payment logs. Kindly do the needful.",
      answers: [
        "Could you give me read access to the payment logs by Thursday? I need it for the audit.",
        "Could I get read access to the payment logs by Thursday? It is for the audit.",
        "Would you be able to give me read access to the payment logs by Thursday? I need it for the audit."
      ],
      need: [
        {
          label: "Ask with a question: \"Could you\", \"Could I\", \"Would you be able to\"",
          any: [
            "could you",
            "could i",
            "can you",
            "can i",
            "would you",
            "would it be possible",
            "wondering if",
            "may i",
            "is it possible",
            "i'd like",
            "i would like",
            "i'd appreciate",
            "i would appreciate",
            "could we",
            "can we"
          ]
        },
        {
          label: "Name the action: access to the payment logs",
          any: [
            "access to the payment logs",
            "access to payment logs",
            "access to the logs",
            "access to the payment log",
            "access to our payment logs",
            "access to the production payment logs"
          ]
        },
        {
          label: "Say by when: Thursday",
          any: [
            "thursday"
          ]
        }
      ],
      avoid: [
        {
          label: "\"do the needful\" names no action, and \"kindly\" reads like an official notice abroad",
          any: [
            "needful",
            "kindly"
          ]
        },
        {
          label: "It is \"access to\", not \"access of\"",
          any: [
            "access of"
          ]
        }
      ],
      bad: [
        "I need access to the payment logs. Kindly do the needful.",
        "Please do the needful for access to the payment logs by Thursday.",
        "Kindly give me access to the payment logs by Thursday.",
        "Could you do the needful by Thursday?"
      ],
      why: "The reader gets the action, the time and the reason in two lines, as a question. That is the international standard of courtesy.",
      step: 2
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat to a colleague in another team. You sent her a design doc on Monday, and you need her comments by Friday.",
      plain: "Please revert back on the design doc at the earliest.",
      answers: [
        "Could you send me your comments on the design doc by Friday?",
        "Could you get back to me on the design doc by Friday?",
        "Would you be able to review the design doc by Friday?",
        "Could you reply with your comments on the design doc by Friday? I need them for the review."
      ],
      need: [
        {
          label: "Ask with a question: \"Could you\", \"Would you be able to\"",
          any: [
            "could you",
            "can you",
            "would you",
            "would it be possible",
            "wondering if",
            "is it possible",
            "i'd appreciate",
            "i would appreciate",
            "do you think you could",
            "will you be able",
            "could i",
            "can i",
            "may i",
            "could we",
            "can we",
            "i was hoping",
            "i'd like",
            "i would like"
          ]
        },
        {
          label: "Say by when: Friday",
          any: [
            "friday"
          ]
        },
        {
          label: "Name the thing: the design doc",
          any: [
            "design doc",
            "design document",
            "the doc",
            "the document"
          ]
        }
      ],
      avoid: [
        {
          label: "To an engineer \"revert\" means \"undo\": say \"reply\" or \"get back to me\"",
          any: [
            "revert",
            "revert back"
          ]
        },
        {
          label: "Give the day, not \"at the earliest\" or \"ASAP\"",
          any: [
            "at the earliest",
            "asap",
            "earliest"
          ]
        },
        {
          label: "\"kindly\" reads like an official notice abroad: the question is polite enough",
          any: [
            "kindly"
          ]
        }
      ],
      bad: [
        "Please revert on the design doc by Friday.",
        "Could you revert back on the design doc by Friday?",
        "Could you reply on the design doc at the earliest?"
      ],
      why: "\"reply\" and \"get back to me\" are the standard words, and a day is clearer than \"at the earliest\". The question form does the rest.",
      step: 1
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat to your manager. You want this Friday off for a family function.",
      plain: "I request you to kindly grant me leave on Friday.",
      answers: [
        "Could I take Friday off? I have a family function.",
        "I'd like to take Friday off for a family function. Is that OK?",
        "Would it be OK if I took Friday off? I have a family function.",
        "Is it all right if I take this Friday off? There is a family function at home."
      ],
      need: [
        {
          label: "Ask permission: \"Could I\", \"Is it OK if I\", \"I'd like to\"",
          any: [
            "could i",
            "can i",
            "may i",
            "is it ok if",
            "is it all right if",
            "is it alright if",
            "is it fine if",
            "would it be ok",
            "would it be all right",
            "would it be alright",
            "would it be fine",
            "would it be possible",
            "i'd like to",
            "i would like to",
            "do you mind if",
            "would you mind if",
            "is that ok",
            "is it possible",
            "wondering if",
            "i was hoping",
            "would that be ok",
            "would that be all right",
            "would that be alright",
            "would that be fine",
            "is that all right",
            "is that alright",
            "is that fine",
            "would you be ok",
            "are you ok with"
          ]
        },
        {
          label: "Say which day: Friday",
          any: [
            "friday"
          ]
        }
      ],
      avoid: [
        {
          label: "\"I request you to ... grant\" reads like a legal notice: ask a question",
          any: [
            "request you",
            "kindly",
            "grant",
            "requesting you",
            "requesting for"
          ]
        }
      ],
      bad: [
        "I request you to grant me leave on Friday.",
        "Kindly grant me leave on Friday.",
        "I want leave on Friday.",
        "Requesting you to approve my leave on Friday."
      ],
      why: "A short question with \"could\" is polite at every level. \"I request you to\" and \"grant\" belong to official letters.",
      step: 5
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A client says on a call that she missed last week's demo. Offer to send her the recording.",
      plain: "You want that I send the recording?",
      answers: [
        "Would you like me to send you the recording?",
        "Shall I send you the recording?",
        "I can send you the recording if you like.",
        "I'll send you the recording after this call."
      ],
      need: [
        {
          label: "Offer with \"Would you like me to\", \"Shall I\" or \"I can\"",
          any: [
            "would you like",
            "shall i",
            "should i",
            "i can",
            "i will",
            "i could",
            "do you want me to",
            "want me to",
            "let me",
            "happy to",
            "glad to",
            "can i send",
            "could i send",
            "may i send",
            "can i share",
            "could i share"
          ]
        },
        {
          label: "Name the thing: the recording",
          any: [
            "recording"
          ]
        }
      ],
      avoid: [
        {
          label: "After \"want\" or \"like\" comes the person, then \"to\": \"like me to send\"",
          any: [
            "want that",
            "like that i",
            "want i send",
            "like i send"
          ]
        }
      ],
      bad: [
        "Would you like that I send the recording?",
        "You want that I send you the recording?",
        "Do you want that I send the recording?"
      ],
      why: "An offer to a client is \"Would you like me to\" + plain verb, or the shorter \"Shall I\". A promise on the spot is \"I'll send\".",
      step: 7
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Your lead asks on chat: \"Could you review my pull request today?\" You are on an incident call until five. Say no the helpful way.",
      plain: "Not possible today.",
      answers: [
        "Sorry, I can't today: I'm on the incident call until five. I can review it first thing tomorrow.",
        "I'm afraid I can't today, because I'm on the incident call until five. Could it wait until tomorrow morning?",
        "Sorry, I'm on the incident call until five. I can look at it this evening."
      ],
      need: [
        {
          label: "Open softly: \"Sorry\" or \"I'm afraid\"",
          any: [
            "sorry",
            "i am afraid",
            "afraid i",
            "unfortunately",
            "i wish i could",
            "i'd love to",
            "i would love to",
            "apologies"
          ]
        },
        {
          label: "Give the reason: the incident call",
          any: [
            "incident",
            "until five",
            "till five",
            "until 5pm",
            "till 5pm",
            "on a call",
            "on call",
            "on the call",
            "in a call",
            "tied up"
          ]
        },
        {
          label: "Offer what you can do, with a time",
          any: [
            "tomorrow",
            "after five",
            "this evening",
            "tonight",
            "later today",
            "once the call",
            "after the call",
            "after that",
            "by six",
            "after the incident",
            "once the incident",
            "first thing",
            "in the morning",
            "at five",
            "at six",
            "end of the day",
            "end of day",
            "monday"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Not possible\" sounds like a closed door",
          any: [
            "not possible",
            "no time",
            "impossible"
          ]
        }
      ],
      bad: [
        "Not possible today, I am busy.",
        "Sorry, not possible today.",
        "No, I am on the incident call."
      ],
      why: "A good no has three parts: a soft opening, the reason, and what you can do. Your lead can plan with that.",
      step: 6
    },
    {
      t: "build",
      stage: 3,
      start: "Send me the logs.",
      why: "An order becomes a request with \"could you\". Then add the time and the reason, and the reader can act at once.",
      steps: [
        {
          add: "could you",
          answers: [
            "Could you send me the logs?",
            "Could you send me the logs, please?",
            "Could you please send me the logs?"
          ],
          bad: [
            "Could you to send me the logs?",
            "Could you sends me the logs?"
          ]
        },
        {
          add: "by four",
          answers: [
            "Could you send me the logs by four?",
            "Could you send me the logs by four, please?",
            "Could you please send me the logs by four?"
          ],
          bad: [
            "Could you send me the logs till four?",
            "Could you send me by four the logs?"
          ]
        },
        {
          add: "I need them for the client call",
          answers: [
            "Could you send me the logs by four? I need them for the client call.",
            "Could you send me the logs by four, please? I need them for the client call.",
            "Could you please send me the logs by four? I need them for the client call.",
            "Could you send me the logs by four, because I need them for the client call?",
            "Could you send me the logs by four, as I need them for the client call?",
            "I need them for the client call. Could you send me the logs by four?"
          ],
          bad: [
            "Could you send me the logs by four? I am needing them for the client call.",
            "Could you send me the logs till four? I need them for the client call."
          ]
        }
      ],
      step: 1
    },
    {
      t: "dictate",
      stage: 3,
      say: "Would you mind sending it again?",
      why: "In speech \"Would you\" runs together: WUU-juh. Listen for the -ing after \"mind\".",
      step: 3
    },
    {
      t: "dictate",
      stage: 3,
      say: "I'd like to take Friday off.",
      answers: [
        "I would like to take Friday off."
      ],
      why: "The small d is the whole difference: \"I'd like\" asks, and \"I like\" only tells a taste.",
      step: 4
    },
    {
      t: "say",
      stage: 3,
      text: "Could you send me the logs by four, please?",
      step: 1
    },
    {
      t: "say",
      stage: 3,
      step: 5,
      text: "Would you mind if I came ten minutes late?"
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "You are ordering in a café: \"I ___ like two coffees, please.\"",
      answers: [
        "'d",
        "would"
      ],
      why: "\"I would like\", in speech \"I'd like\", asks for something. \"I like two coffees\" does not ask."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "You are paying in a shop. ___ a receipt, please?",
      options: [
        "Could I",
        "Could I have",
        "Would you mind"
      ],
      answer: 1,
      why: "You ask for a thing, not an action, so you need \"have\": Could I have a receipt?"
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "How about to go for a walk?",
      answers: [
        "How about going for a walk?",
        "How about a walk?",
        "What about going for a walk?",
        "Let's go for a walk.",
        "Shall we go for a walk?",
        "Why don't we go for a walk?"
      ],
      why: "After \"how about\" the verb takes -ing: going. After \"shall we\" it has nothing added: go."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "let's",
        "meet",
        "outside",
        "the",
        "cinema"
      ],
      answers: [
        "Let's meet outside the cinema."
      ],
      why: "\"Let's\" comes first, and the verb after it has nothing added."
    },
    {
      t: "fill",
      stage: 1,
      step: 9,
      q: "You are near the switch, and I am not. \"Could ___ turn on the light?\" (I / you)",
      answers: [
        "you"
      ],
      why: "The other person is near the switch, so they will act: Could you."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Could you please to wait outside?",
      answers: [
        "Could you please wait outside?",
        "Could you wait outside, please?",
        "Could you wait outside?",
        "Can you please wait outside?",
        "Can you wait outside, please?",
        "Would you please wait outside?",
        "Would you mind waiting outside?",
        "Would you mind waiting outside, please?"
      ],
      why: "\"Please\" changes nothing after it. The verb still has no \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "\"Would you mind waiting five minutes?\" \"Not at ___.\"",
      answers: [
        "all"
      ],
      why: "\"Not at all\" means \"No, it is no problem\". It is the friendly answer to \"mind\"."
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "Would",
        "you",
        "mind",
        "the",
        "baby",
        "for",
        "a",
        "minute?"
      ],
      gap: 3,
      word: "holding",
      options: [
        "holding",
        "hold",
        "to hold"
      ],
      why: "After \"mind\" comes the -ing form: Would you mind holding."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "You offer food to a guest: \"___ some more rice?\"",
      options: [
        "Would you like",
        "Do you like",
        "Do you want that"
      ],
      answer: 0,
      why: "\"Would you like\" offers it now. \"Do you like rice?\" only asks about taste."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Please, I can use your bathroom?",
      answers: [
        "Can I use your bathroom?",
        "Could I use your bathroom?",
        "May I use your bathroom?",
        "Can I use your bathroom, please?",
        "Could I use your bathroom, please?",
        "May I use your bathroom, please?",
        "Please can I use your bathroom?",
        "Please could I use your bathroom?",
        "Please may I use your bathroom?",
        "Is it OK if I use your bathroom?",
        "Do you mind if I use your bathroom?"
      ],
      why: "In a question, \"can\" comes before \"I\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write one message or line for each of these: ask a neighbour for a favour, order something in a café, ask a friend for permission, offer help to an older person, and suggest a plan for Sunday.",
      min: 5,
      checklist: [
        "Every request is a question, not an order",
        "\"mind\" and \"how about\" are followed by -ing",
        "No \"kindly\", no \"I want\", no \"good name\""
      ],
      model: "Would you mind taking in a parcel for me on Friday? I'll be out until six. I'd like a filter coffee and a plain dosa, please. Is it OK if I bring my cousin to your party? Shall I carry that bag for you? How about going to the lake on Sunday? We could take some food and leave early."
    },
    {
      kind: "write",
      ask: "Think of something you really need from another person this week. Write the message (chat or email, three to five sentences): the ask as a question with a time, the reason, and one line that makes \"yes\" easy.",
      min: 3,
      checklist: [
        "The ask is a question: \"Could you ...?\"",
        "It names the exact action and a day or a time",
        "It gives the reason in one sentence, with no \"kindly\" and no \"needful\""
      ],
      model: "Hi Meera, could you review my pull request for the retry logic by Thursday noon? It unblocks the load test on Friday. It is about 120 lines, and the description lists what to check. If Thursday is tight, comments on the worker file alone would also help. Thanks, Vikram"
    }
  ],
  probe: [
    7,
    19,
    21
  ],
  see: [
    "t:can",
    "t:indirect-q",
    "t:imperative",
    "t:let-make",
    "t:ing-to",
    "l:question-frames",
    "u:wr-request",
    "u:wr-tone",
    "u:wr-chat",
    "u:sp-ask-help",
    "u:sp-say-no",
    "u:sn-tone-rise"
  ]
};
