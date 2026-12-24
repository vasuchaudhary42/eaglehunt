// Grammar topic "had-done". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "had-done",
  name: "Past perfect tense, and \"I wish\"",
  title: "I had done, I wish I had",
  level: "next",
  needs: [
    "past",
    "have-done"
  ],
  hook: "Two things happened in the past? Use had + the third form for the earlier one: When I arrived, the bus had left. For one event, no had.",
  use: "To show what happened first when you tell a story. Also, with \"I wish\", to say what you want to be different.",
  glance: {
    cols: [
      "You want to",
      "Say",
      "Example"
    ],
    rows: [
      [
        "Show the earlier of two past events",
        "*had* + third form",
        "The film *had started* when we sat down."
      ],
      [
        "Say no",
        "*hadn't* + third form",
        "I *hadn't eaten*, so I was hungry."
      ],
      [
        "Ask",
        "*Had* you + third form?",
        "*Had* you *met* her before?"
      ],
      [
        "Tell only one past event",
        "the past, no had",
        "I *ate* at two yesterday."
      ],
      [
        "Wish about now",
        "*I wish* + past",
        "I wish I *had* a car."
      ],
      [
        "Wish about the past",
        "*I wish* + *had* + third form",
        "I wish I *had listened*."
      ]
    ]
  },
  steps: [
    {
      name: "When do I say had?",
      say: [
        "You are telling something about the past. Then you go one step further back, to something that happened *before* that. Use *had* for that earlier thing."
      ],
      tables: [
        {
          cols: [
            "Later: the past",
            "Earlier: had"
          ],
          rows: [
            [
              "I *got* to the station.",
              "The train *had left*."
            ],
            [
              "She *couldn't* get in.",
              "She *had lost* her key."
            ],
            [
              "We *weren't* hungry.",
              "We *had* already *eaten*."
            ],
            [
              "He *was* nervous.",
              "He *had* never *flown* before."
            ]
          ],
          note: "Often the earlier thing is the reason: She couldn't get in because she had lost her key. The order is clear, so \"because she lost her key\" is right too."
        }
      ],
      not: {
        wrong: "The floor was wet because it has rained in the night.",
        right: "The floor was wet because it had rained in the night."
      },
      try: [
        {
          q: "\"Ravi was tired because he had walked home.\" What happened first?",
          options: [
            "He was tired.",
            "He walked home."
          ],
          answer: 1,
          why: "\"Had walked\" is the earlier thing. Then he was tired."
        },
        {
          q: "I didn't laugh, because I ___ the joke before.",
          options: [
            "had heard",
            "hear",
            "am hearing"
          ],
          answer: 0,
          why: "You heard the joke earlier than that moment in the past: had heard."
        },
        {
          q: "When does a speaker need \"had\"?",
          options: [
            "For everything that is long ago",
            "For the future",
            "For something before another past moment"
          ],
          answer: 2,
          why: "It does not mean \"long ago\". It means \"before that moment in the past\"."
        }
      ]
    },
    {
      name: "How do I make it?",
      say: [
        "Use *had* and then the third form. *Had* is the same for every person. In speech, say *'d*: I'd, she'd, they'd. Put *already*, *just* and *never* after \"had\"."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Use",
            "In speech"
          ],
          rows: [
            [
              "I",
              "*had* gone",
              "I'*d* gone."
            ],
            [
              "You",
              "*had* gone",
              "You'*d* gone."
            ],
            [
              "We",
              "*had* gone",
              "We'*d* gone."
            ],
            [
              "They",
              "*had* gone",
              "They'*d* gone."
            ],
            [
              "He",
              "*had* gone",
              "He'*d* gone."
            ],
            [
              "She",
              "*had* gone",
              "She'*d* gone."
            ],
            [
              "It",
              "*had* stopped",
              "(say the full form)"
            ]
          ]
        },
        {
          title: "The small words",
          cols: [
            "Word",
            "Example"
          ],
          rows: [
            [
              "already",
              "The guests had *already* arrived."
            ],
            [
              "just",
              "I had *just* fallen asleep."
            ],
            [
              "never",
              "She had *never* seen the sea."
            ]
          ]
        }
      ],
      not: {
        wrong: "He had went out before I called.",
        right: "He had gone out before I called."
      },
      to: [
        "verbs3"
      ],
      try: [
        {
          q: "When I came back, someone had ___ my seat.",
          options: [
            "took",
            "taken",
            "take"
          ],
          answer: 1,
          why: "take, took, taken. After \"had\", use the third form."
        },
        {
          q: "\"She'd left.\" What is the full form?",
          options: [
            "She had left.",
            "She would left."
          ],
          answer: 0,
          why: "\"Left\" is a third form here, so 'd means \"had\". \"Would\" needs the plain verb: would leave."
        },
        {
          q: "The baby ___ asleep when the bell rang.",
          options: [
            "has just fallen",
            "had just fell",
            "had just fallen"
          ],
          answer: 2,
          why: "\"Rang\" is a past moment, so look back from it with \"had\". Then \"just\", and then the third form: fallen."
        }
      ]
    },
    {
      name: "She left, or she had left?",
      say: [
        "With *when*, this small word changes the story. *Had left*: she was gone before you came. *Left*: you came, and then she went."
      ],
      tables: [
        {
          cols: [
            "What you say",
            "What happened"
          ],
          rows: [
            [
              "When I came, she *had left*.",
              "She went first. I did not see her."
            ],
            [
              "When I came, she *left*.",
              "I came first. Then she went."
            ],
            [
              "*By the time* I came, she *had left*.",
              "She went before I came. \"By the time\" often goes with \"had\"."
            ],
            [
              "She left *before* I came.",
              "\"Before\" already shows the order, so \"had\" is not needed."
            ]
          ],
          note: "In casual American speech you may hear \"When I came, she already left\". \"She had already left\" is right everywhere, so use it."
        }
      ],
      not: {
        wrong: "When we reached the hall, the wedding has already ended.",
        right: "When we reached the hall, the wedding had already ended."
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "\"When I got home, the kids had eaten.\" Did you eat with them?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "They ate before you got home."
        },
        {
          q: "We missed the start. The match ___ when we got to the ground.",
          options: [
            "had begun",
            "began",
            "begins"
          ],
          answer: 0,
          why: "You missed it, so it began before you got there: had begun."
        },
        {
          q: "\"When the lights went out, everyone screamed.\" Which came first?",
          options: [
            "The scream",
            "We cannot know",
            "The lights went out"
          ],
          answer: 2,
          why: "With the past in both halves, the \"when\" part usually comes first. Then people screamed."
        }
      ]
    },
    {
      name: "When do I not need had?",
      say: [
        "For one past event, use the past, even if it was long ago. If you tell events in the order they happened, use the past for all of them."
      ],
      tables: [
        {
          cols: [
            "What you tell",
            "Use the past"
          ],
          rows: [
            [
              "One event",
              "I *called* the doctor yesterday."
            ],
            [
              "One event, long ago",
              "My grandfather *built* this house in 1960."
            ],
            [
              "Events in order",
              "I *got* up, *had* a bath and *made* tea."
            ],
            [
              "With after or before",
              "After we *ate*, we *went* for a walk."
            ]
          ],
          note: "A single \"had\" makes people wait for a second event: \"I had called the doctor yesterday ... and then what?\""
        }
      ],
      not: {
        wrong: "I had bought this shirt last week, and I am wearing it now.",
        right: "I bought this shirt last week, and I am wearing it now."
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "We ___ to Mysuru in 2015.",
          options: [
            "had moved",
            "moved"
          ],
          answer: 1,
          why: "One event with a time: use the past."
        },
        {
          q: "She locked the door and ___ to the shop.",
          options: [
            "walked",
            "had walked",
            "has walked"
          ],
          answer: 0,
          why: "You tell the events in order, so use the past for both."
        },
        {
          q: "Which one needs \"had\"?",
          options: [
            "My brother ___ married last year. (get)",
            "My aunt ___ us last night. (visit)",
            "By the time we sat down, the food ___ cold. (go)"
          ],
          answer: 2,
          why: "The food went cold before we sat down, so: had gone. The others are single events with a time."
        }
      ]
    },
    {
      name: "How do I say no, and how do I ask? hadn't, Had you",
      say: [
        "For no, say *hadn't* + the third form. For a question, put *Had* before the person. Do not use \"did\" with it."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Say no",
              "The bus *hadn't come*, so we walked."
            ],
            [
              "Ask",
              "*Had* you *been* there before?"
            ],
            [
              "Answer",
              "Yes, I *had*. No, I *hadn't*."
            ],
            [
              "Ask with a question word",
              "Where *had* she *put* the money?"
            ],
            [
              "Ask who",
              "Who *had left* the door open?"
            ]
          ]
        }
      ],
      not: {
        wrong: "I didn't had brought my umbrella.",
        right: "I hadn't brought my umbrella."
      },
      try: [
        {
          q: "We ___ a table, so we waited for an hour.",
          options: [
            "hadn't booked",
            "didn't had booked",
            "hadn't book"
          ],
          answer: 0,
          why: "\"Had\" makes its own \"not\": hadn't. Then the third form: booked."
        },
        {
          q: "___ the rain stopped when you left?",
          options: [
            "Did",
            "Had"
          ],
          answer: 1,
          why: "\"Stopped\" is a third form here, so use \"had\". After \"did\" we say \"stop\"."
        },
        {
          q: "\"Had you eaten before the trip?\" \"No, I ___.\"",
          options: [
            "didn't",
            "haven't",
            "hadn't"
          ],
          answer: 2,
          why: "A \"had\" question gets a \"had\" answer."
        }
      ]
    },
    {
      name: "I have done, or I had done?",
      say: [
        "*Have* looks back from now. *Had* looks back from a moment in the past."
      ],
      tables: [
        {
          cols: [
            "Looking back from now: have",
            "Looking back from then: had"
          ],
          rows: [
            [
              "I'*ve never eaten* sushi.",
              "Before that trip, I'*d never eaten* sushi."
            ],
            [
              "I'*ve lost* my phone. Can you help?",
              "I couldn't call you because I'*d lost* my phone."
            ],
            [
              "We'*ve lived* here for ten years.",
              "In 2020 we'*d lived* there for ten years."
            ],
            [
              "She'*s gone* home.",
              "I asked for her, but she'*d gone* home."
            ]
          ]
        }
      ],
      not: {
        wrong: "I was late because I have missed the bus.",
        right: "I was late because I had missed the bus."
      },
      to: [
        "have-done"
      ],
      try: [
        {
          q: "Look! Someone ___ our window!",
          options: [
            "had broken",
            "has broken"
          ],
          answer: 1,
          why: "You see it now, so you look back from now: has broken."
        },
        {
          q: "When I met Sara in 2018, she ___ two books.",
          options: [
            "had written",
            "has written",
            "writes"
          ],
          answer: 0,
          why: "You look back from 2018, not from now: had written."
        },
        {
          q: "\"I've never been on a boat.\" Is this still true today?",
          options: [
            "Yes",
            "No, not any more"
          ],
          answer: 0,
          why: "\"I've never\" looks back from now, so it is still true."
        }
      ]
    },
    {
      name: "How do I say how long, before a past moment?",
      say: [
        "Use *had been* + *-ing* for an action that went on up to a moment in the past. With *know*, *be* and *have*, use the third form, with no -ing."
      ],
      tables: [
        {
          cols: [
            "Up to now",
            "Up to a past moment"
          ],
          rows: [
            [
              "I'*ve been waiting* for an hour.",
              "I'*d been waiting* for an hour when he came."
            ],
            [
              "It'*s been raining* all day.",
              "The roads were wet. It *had been raining* all day."
            ],
            [
              "I'*ve known* her for years.",
              "I'*d known* her for years before we got married."
            ]
          ]
        }
      ],
      not: {
        wrong: "I have been waiting for two hours when the doctor finally came.",
        right: "I had been waiting for two hours when the doctor finally came."
      },
      to: [
        "have-been-doing"
      ],
      try: [
        {
          q: "Her eyes were red. She ___.",
          options: [
            "has been crying",
            "had been crying"
          ],
          answer: 1,
          why: "You look back from a past moment (\"were\"), so use \"had been\"."
        },
        {
          q: "We ___ for six hours when the car broke down.",
          options: [
            "'d been driving",
            "'ve been driving",
            "are driving"
          ],
          answer: 0,
          why: "The driving went on up to the past moment when the car broke down."
        },
        {
          q: "He had ___ ill for a week before he saw a doctor.",
          options: [
            "been being",
            "be",
            "been"
          ],
          answer: 2,
          why: "With \"be\", there is no -ing here: had been ill."
        }
      ]
    },
    {
      name: "How do I wish for something now?",
      say: [
        "After *I wish*, go one step back: use the *past* form, although you mean now. *Know* becomes *knew*, *can* becomes *could*."
      ],
      tables: [
        {
          cols: [
            "The truth now",
            "The wish"
          ],
          rows: [
            [
              "I don't know her number.",
              "I wish I *knew* her number."
            ],
            [
              "I can't sing.",
              "I wish I *could* sing."
            ],
            [
              "We don't have a garden.",
              "I wish we *had* a garden."
            ],
            [
              "I am so short.",
              "I wish I *wasn't* so short."
            ],
            [
              "It is Monday.",
              "I wish it *was* Sunday."
            ]
          ],
          note: "\"I wish I were\" and \"I wish I was\" are both right. \"Were\" is more careful."
        }
      ],
      not: {
        wrong: "I wish I can stay longer.",
        right: "I wish I could stay longer."
      },
      try: [
        {
          q: "I wish I ___ taller.",
          options: [
            "am",
            "will be",
            "was"
          ],
          answer: 2,
          why: "You mean now, but after \"I wish\" use the past form."
        },
        {
          q: "\"I wish I had a dog.\" Does the speaker have a dog?",
          options: [
            "No",
            "Yes",
            "He had one last year"
          ],
          answer: 0,
          why: "After \"wish\", the past form shows what is not true now."
        },
        {
          q: "It's so noisy. I wish we ___ near a park.",
          options: [
            "live",
            "lived"
          ],
          answer: 1,
          why: "After \"I wish\", \"live\" steps back to \"lived\"."
        }
      ]
    },
    {
      name: "How do I wish about the past?",
      say: [
        "You are sorry about something that is over. Use *I wish I had* + the third form. *If only* means the same, but stronger. In casual American speech you may hear \"I wish I would have\". Do not copy it."
      ],
      tables: [
        {
          cols: [
            "What happened",
            "The wish now"
          ],
          rows: [
            [
              "I didn't take a photo.",
              "I wish I *had taken* a photo."
            ],
            [
              "I ate too much.",
              "I wish I *hadn't eaten* so much."
            ],
            [
              "We didn't leave early.",
              "If only we *had left* early!"
            ]
          ]
        },
        {
          title: "Now or then?",
          cols: [
            "About now",
            "About the past"
          ],
          rows: [
            [
              "I wish I *knew*.",
              "I wish I *had known*."
            ],
            [
              "I wish I *had* more money.",
              "I wish I*'d had* more money then."
            ]
          ]
        }
      ],
      not: {
        wrong: "I wish I have studied harder.",
        right: "I wish I had studied harder."
      },
      try: [
        {
          q: "I was so rude to him yesterday. I wish I ___ that.",
          options: [
            "don't say",
            "hadn't said",
            "wouldn't say"
          ],
          answer: 1,
          why: "Yesterday is over, so use \"had\" and the third form."
        },
        {
          q: "\"I wish I'd called her.\" Did the speaker call?",
          options: [
            "No",
            "Yes"
          ],
          answer: 0,
          why: "The wish is the opposite of what happened."
        },
        {
          q: "If only we ___ an umbrella this morning! We are soaked.",
          options: [
            "have brought",
            "bring",
            "had brought"
          ],
          answer: 2,
          why: "This morning is over, so after \"if only\" use \"had\" and the third form: had brought."
        }
      ]
    },
    {
      name: "wish, wish ... would, or hope?",
      say: [
        "Use *hope* for something that can still happen. Use *I wish you would* when you want another person or a thing to change, and it annoys you."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "It can still happen",
              "I *hope* you *get* well soon."
            ],
            [
              "It is not true now",
              "I *wish* you *lived* closer."
            ],
            [
              "I want someone to change",
              "I *wish* he *would* listen to me."
            ],
            [
              "I want something to stop",
              "I *wish* that dog *would* stop barking."
            ]
          ],
          note: "Do not use \"would\" about yourself. Say \"I wish I could\"."
        }
      ],
      not: {
        wrong: "I wish you will pass your exam.",
        right: "I hope you pass your exam."
      },
      try: [
        {
          q: "I ___ the weather is good tomorrow.",
          options: [
            "wish",
            "hope"
          ],
          answer: 1,
          why: "It can still happen, so say \"hope\". The verb after it is in the present."
        },
        {
          q: "You never call me. I wish you ___ me more often.",
          options: [
            "would call",
            "will call",
            "call"
          ],
          answer: 0,
          why: "You want another person to change: would call."
        },
        {
          q: "I wish I ___ dance like her.",
          options: [
            "would",
            "can",
            "could"
          ],
          answer: 2,
          why: "About yourself, say \"I wish I could\", not \"would\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Telling what happened",
      ex: [
        "I'd left my wallet at home.",
        "The shop had already closed.",
        "I'd just gone to bed when you called.",
        "We'd never met before."
      ]
    },
    {
      name: "Travel and health",
      ex: [
        "Our flight had been cancelled.",
        "I'd forgotten my passport.",
        "I hadn't slept all night, so I felt sick.",
        "The doctor asked if I'd eaten anything."
      ]
    },
    {
      name: "Wishes",
      ex: [
        "I wish I could help.",
        "I wish it wasn't so hot.",
        "I wish I'd known earlier.",
        "I hope you feel better soon."
      ]
    },
    {
      name: "At work",
      ex: [
        "She'd already sent the invoice.",
        "I hadn't seen your message.",
        "They'd left before I joined the call.",
        "I wish we had more time."
      ]
    }
  ],
  talk: {
    title: "A short talk: the missed film",
    lines: [
      [
        "Pooja",
        "How was the film last night?"
      ],
      [
        "Arjun",
        "We missed it! When we got there, it *had* already *started*."
      ],
      [
        "Pooja",
        "Oh no. *Had* you *booked* seats?"
      ],
      [
        "Arjun",
        "Yes, but Dev *had left* them at home, so we went back."
      ],
      [
        "Pooja",
        "I *wish* you'*d told* me. I was free, and I live next door to the cinema."
      ],
      [
        "Arjun",
        "I tried, but my phone *had died*."
      ],
      [
        "Pooja",
        "I *wish* you *would* charge that phone!"
      ],
      [
        "Arjun",
        "I know. Well, I *hope* we *can* go on Sunday."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Stepping back in a story",
        r: "You stand at a past moment and tell what happened before it.",
        ex: [
          "When I joined the call, the client had left.",
          "I opened the ticket, but Farhan had already fixed the bug."
        ]
      },
      {
        name: "The reason or the background",
        r: "What was already true at that past moment.",
        ex: [
          "I could not log in because my password had expired.",
          "The demo went well. We had practised it twice.",
          "I realised that someone had changed the config."
        ]
      },
      {
        name: "Your experience up to a past moment",
        r: "It is the past of \"have done\". \"I have never led a team\" looks back from now; \"I had never led a team\" looks back from then.",
        ex: [
          "Before that project, I had never led a team.",
          "It was the first time I had presented to a client."
        ]
      },
      {
        name: "An activity that went on up to a past moment",
        r: "Use \"had been\" with -ing.",
        ex: [
          "I had been debugging for three hours when Asha found the cause.",
          "She was tired because she had been travelling all day."
        ]
      },
      {
        name: "Reporting what someone said",
        r: "\"did\" and \"have done\" often step back to \"had done\".",
        ex: [
          "\"I sent it.\" She said she had sent it.",
          "\"We have tested it.\" He told me they had tested it."
        ]
      },
      {
        name: "A regret about the past",
        r: "\"I wish\" or \"If only\" with \"had\" and the third form.",
        ex: [
          "I wish I had taken a backup.",
          "I wish we hadn't released on a Friday.",
          "If only I had checked the logs first."
        ]
      },
      {
        name: "A wish about now, or about someone else",
        r: "About now: \"I wish\" with the past form. For another person or a thing to change: \"I wish\" with \"would\".",
        ex: [
          "I wish we had more time.",
          "I wish I could join you.",
          "I wish the client would decide."
        ]
      }
    ],
    words: "already, just, never, by the time, before that, when, because.",
    no: [
      {
        name: "One past event on its own",
        ex: "I sent the email yesterday.",
        t: "past"
      },
      {
        name: "Events told in the order they happened",
        ex: "I checked the logs and restarted the server.",
        t: "past"
      },
      {
        name: "Looking back from now, not from then",
        ex: "I have never led a team.",
        t: "have-done"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "One event",
        say: "I sent the email yesterday.",
        note: "One past event on its own takes the past simple, even with a time. Many say \"I had sent the email yesterday\".",
        marks: [
          {
            k: "point",
            at: -1,
            label: "yesterday"
          }
        ]
      },
      {
        tab: "In order",
        say: "I arrived, and then the meeting started.",
        note: "Told in the order they happened: the past simple for both. No \"had\" is needed.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "arrived"
          },
          {
            k: "point",
            at: -1,
            label: "started"
          }
        ]
      },
      {
        tab: "Step back",
        say: "When I arrived, the meeting had started.",
        note: "Now the later event is told first, so \"had\" marks the earlier one. It started before I came.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "started"
          },
          {
            k: "point",
            at: -1,
            label: "arrived"
          },
          {
            k: "link",
            from: -3,
            to: -1
          }
        ]
      },
      {
        tab: "Up to then",
        say: "We had been waiting for an hour when he joined.",
        note: "had been + -ing: an activity that went on up to a past moment.",
        marks: [
          {
            k: "span",
            from: -4,
            to: -1,
            label: "waiting"
          },
          {
            k: "point",
            at: -1,
            label: "he joined"
          }
        ]
      },
      {
        tab: "I wish",
        say: "I wish I had taken a backup.",
        note: "A regret now about the past: \"had\" and the third form. \"I wish I would have taken\" is only casual speech.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "no backup"
          },
          {
            k: "link",
            from: -2,
            to: 0
          }
        ]
      }
    ]
  },
  form: [
    [
      "the earlier of two past events",
      "had + third form",
      "When I arrived, the meeting had started. (I'd, they'd)"
    ],
    [
      "not",
      "hadn't + third form",
      "I hadn't seen your email when you called."
    ],
    [
      "question",
      "had + person + third form",
      "Had you met him before the interview?"
    ],
    [
      "short answer",
      "Yes, I had. / No, I hadn't.",
      "\"Had you used Go before?\" \"No, I hadn't.\""
    ],
    [
      "going on up to a past moment",
      "had been + -ing",
      "We had been waiting for an hour when he came."
    ],
    [
      "a regret about now",
      "I wish + past form",
      "I wish I knew the answer."
    ],
    [
      "a regret about the past",
      "I wish + had + third form",
      "I wish I had taken a backup."
    ],
    [
      "a wish that someone would change",
      "I wish + person + would + plain verb",
      "I wish the client would decide."
    ],
    [
      "what you would choose",
      "I'd rather + plain verb",
      "I'd rather work from home tomorrow."
    ],
    [
      "what you want from another person",
      "I'd rather you + past form",
      "I'd rather you called the client today."
    ]
  ],
  rules: [
    {
      r: "\"I'd rather\" takes the plain verb, with no \"to\". When another person should act, the verb after \"I'd rather you\" is in the past form. \"It's time we\" works the same way.",
      ex: [
        "I'd rather take the morning flight.",
        "I'd rather you didn't share this yet.",
        "It's late. It's time we left."
      ],
      not: "I'd rather to take the morning flight.",
      more: true
    },
    {
      r: "\"had\" also follows \"if\" for a past that did not happen, with \"would have\" in the other half. That has its own topic.",
      ex: [
        "If we had tested it, we would have found the bug."
      ],
      not: "If we have tested it last week, we would have found the bug.",
      more: true
    },
    {
      r: "When you report what someone said, their past often moves back to \"had\". \"I lost it\" becomes \"She said she had lost it\".",
      ex: [
        "\"I paid.\" He told me he had paid.",
        "\"We've eaten.\" They said they had eaten."
      ],
      more: true
    },
    {
      r: "When the main verb is \"have\", you get \"had had\". The first \"had\" is weak, and the second is strong.",
      ex: [
        "I wasn't hungry because I'd had a late lunch.",
        "We had had three power cuts before dinner."
      ],
      more: true
    },
    {
      r: "\"No sooner\" and \"hardly\" start a sentence with the order of a question. This is for formal writing and exams.",
      ex: [
        "Hardly had we sat down when the phone rang.",
        "No sooner had I left than it started to rain."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "I did, or I had done?",
      cols: [
        "past simple",
        "had + third form"
      ],
      rows: [
        [
          "When I joined the call, they discussed the budget.",
          "When I joined the call, they had discussed the budget.",
          "I heard the discussion. I missed it: it was over."
        ],
        [
          "The meeting started when I arrived.",
          "The meeting had started when I arrived.",
          "I was on time. I was late."
        ],
        [
          "I sent the report yesterday.",
          "I had sent the report before she asked.",
          "One event: no \"had\". Two events, with the earlier one told first."
        ],
        [
          "We tested it and then deployed it.",
          "We deployed it. We had tested it twice.",
          "Told in order. One step back, to give the background."
        ],
        [
          "They left before I arrived.",
          "They had left before I arrived.",
          "Both are right: \"before\" already shows the order."
        ]
      ],
      tip: "Ask: am I standing at a past moment and looking further back? If yes, \"had\". If I am only walking forward through the story, the past simple."
    }
  ],
  say: [
    {
      r: "In speech \"had\" shrinks to \"'d\" after I, you, he, she, we and they. After a noun it is a weak \"uhd\".",
      ex: [
        "I'd already left.",
        "They'd tested it twice.",
        "The meeting had started. (dhuh MEE-ting-uhd STAH-tid)"
      ]
    },
    {
      r: "\"I'd\" can be \"I had\" or \"I would\". The next word tells you: a third form means \"had\", a plain verb means \"would\".",
      ex: [
        "I'd finished by six. (had)",
        "I'd finish it today if I could. (would)",
        "I'd rather wait. (would)"
      ]
    },
    {
      r: "\"hadn't\" is always strong: HAD-uhnt. In a short answer, say the full \"had\".",
      ex: [
        "We HADN'T tested it on mobile.",
        "\"Had you met her before?\" \"Yes, I HAD.\""
      ]
    },
    {
      r: "When the main verb is \"have\", you get \"had had\". Say the first one weak and the second one strong.",
      ex: [
        "We had had three outages before that. (we'd HAD)",
        "I wish I'd had more time."
      ]
    }
  ],
  traps: [
    {
      wrong: "I had gone to the market yesterday.",
      right: "I went to the market yesterday.",
      note: "One past event takes the past. With \"had\", people wait for a second event that never comes. (Step 4)",
      habit: true
    },
    {
      wrong: "I locked the door and had gone to work.",
      right: "I locked the door and went to work.",
      note: "You tell the events in the order they happened, so use the past for both. (Step 4)",
      habit: true
    },
    {
      wrong: "When we reached the station, the train has already left.",
      right: "When we reached the station, the train had already left.",
      note: "You look back from a past moment, \"reached\", so say \"had\", not \"has\". (Step 3)"
    },
    {
      wrong: "She had went home before dinner.",
      right: "She had gone home before dinner.",
      note: "After \"had\" comes the third form: gone, not went. (Step 2)"
    },
    {
      wrong: "We didn't had locked the door.",
      right: "We hadn't locked the door.",
      note: "\"Had\" makes its own \"not\": hadn't. It never goes with \"did\". (Step 5)"
    },
    {
      wrong: "I wish I have learned the piano as a child.",
      right: "I wish I had learned the piano as a child.",
      note: "For a wish about the past, say \"had\" and the third form, not \"have\". (Step 9)"
    },
    {
      wrong: "I wish I can come with you.",
      right: "I wish I could come with you.",
      note: "After \"wish\", \"can\" becomes \"could\", and \"know\" becomes \"knew\". (Step 8)",
      habit: true
    },
    {
      wrong: "I wish you will get the job.",
      right: "I hope you get the job.",
      note: "It can still happen, so say \"hope\". (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "By the time we reached the station, the train ___.",
      options: [
        "had left",
        "has left",
        "leaves"
      ],
      answer: 0,
      why: "The train went before we got there, and both are in the past. So: had + the third form."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "I reached my cousin's house at midnight. It was dark: everyone ___ to bed. (go)",
      answers: [
        "had gone",
        "'d gone"
      ],
      why: "They went to bed before I got there. The earlier of two past events takes \"had\" and the third form."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "I had met my old teacher last Monday.",
      answers: [
        "I met my old teacher last Monday.",
        "Last Monday I met my old teacher."
      ],
      why: "There is only one past event here, so use the past: met."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "My car won't start. I wish I ___ more about cars.",
      options: [
        "know",
        "knew",
        "will know"
      ],
      answer: 1,
      why: "A wish about now takes the past form after \"wish\": knew."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "she",
        "had",
        "never",
        "flown",
        "before",
        "that",
        "trip"
      ],
      answers: [
        "She had never flown before that trip."
      ],
      why: "\"Never\" goes after \"had\" and before the third form: had never flown.",
      also: [
        "Before that trip she had never flown."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I wish I have learned to swim as a child.",
      answers: [
        "I wish I had learned to swim as a child.",
        "I wish I had learnt to swim as a child.",
        "If only I had learned to swim as a child.",
        "If only I had learnt to swim as a child."
      ],
      why: "A wish about the past takes \"had\" and the third form, not \"have\"."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "I'd",
        "rather",
        "at",
        "home",
        "tonight."
      ],
      gap: 2,
      word: "stay",
      options: [
        "stay",
        "stayed",
        "staying"
      ],
      why: "When you choose for yourself, \"I'd rather\" takes the plain verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "All my photos are gone. I wish I ___ them before the phone died last week. (save)",
      answers: [
        "had saved",
        "'d saved"
      ],
      why: "Last week is over, so this is a wish about the past: had + the third form."
    },
    {
      t: "fill",
      stage: 2,
      q: "I'd rather you ___ your shoes off before you come in. (take)",
      answers: [
        "took"
      ],
      why: "When another person should act, the verb after \"I'd rather you\" is in the past form."
    },
    {
      t: "fill",
      stage: 3,
      step: 7,
      q: "We ___ for forty minutes when the bus finally came. (wait)",
      answers: [
        "had been waiting",
        "had waited",
        "'d been waiting",
        "'d waited"
      ],
      why: "The waiting went on up to a past moment, so: had been + -ing."
    },
    {
      t: "fix",
      stage: 3,
      step: 3,
      wrong: "When I had reached the theatre, the play has already started.",
      answers: [
        "When I reached the theatre, the play had already started.",
        "When I reached the theatre, the play had started already.",
        "The play had already started when I reached the theatre.",
        "When I reached the theatre, the play had started.",
        "By the time I reached the theatre, the play had already started."
      ],
      why: "The play started first, so it takes \"had\". Reaching the theatre came later, so use the past."
    },
    {
      t: "choose",
      stage: 3,
      step: 9,
      q: "I ___ this fridge last Friday. I wish I ___ the price online first.",
      options: [
        "bought / had checked",
        "had bought / checked",
        "bought / have checked",
        "had bought / would check"
      ],
      answer: 0,
      why: "One past event with a time takes the past: bought. The wish about the past takes \"had checked\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"When Asha reached the party, Kabir had left.\" Did Asha see Kabir at the party?",
      options: [
        "Yes, for a minute or two",
        "No, he left before she got there",
        "Yes, and after that he left"
      ],
      answer: 1,
      why: "\"Had left\" is one step back from \"reached\". Kabir was gone when Asha came."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"When Asha reached the party, Kabir left.\" What happened first?",
      options: [
        "Asha reached the party",
        "Kabir left the party",
        "Nobody can tell from this"
      ],
      answer: 0,
      why: "With \"when\" and the past in both halves, the \"when\" part comes first. Asha came, and then Kabir went."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"I had never cooked for twenty people.\" From which moment does the speaker look back?",
      options: [
        "From now",
        "From a moment in the past",
        "From a moment still to come"
      ],
      answer: 1,
      why: "\"Had\" looks back from a past moment, such as \"before that party\". From now, the speaker would say \"I have never cooked for twenty people\"."
    },
    {
      t: "match",
      stage: 1,
      step: 10,
      left: [
        "I wish I knew Tamil.",
        "I wish I had learned Tamil.",
        "I hope I learn Tamil this year.",
        "I wish he would learn Tamil."
      ],
      right: [
        "I do not know it now.",
        "I did not learn it then.",
        "It may still happen.",
        "He does not want to, and I mind."
      ],
      why: "After \"wish\", the past form is about now, and \"had\" is about the past. \"Would\" is about what another person does. \"Hope\" is for what can still happen."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "We cooked dinner and then ___ a film.",
      options: [
        "had watched",
        "watched",
        "have watched"
      ],
      answer: 1,
      why: "You tell the events in the order they happened, so use the past for both."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "When I opened the box, my brother ___ already eaten all the sweets.",
      answers: [
        "had",
        "'d"
      ],
      why: "He ate them before I opened the box. \"Already\" goes between \"had\" and the third form."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "I had gone to Jaipur last month, so I have some photos to show you.",
      answers: [
        "I went to Jaipur last month, so I have some photos to show you.",
        "Last month I went to Jaipur, so I have some photos to show you."
      ],
      why: "One past event with a time, and no other past event after it: went."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I wish I can come to your wedding.",
      answers: [
        "I wish I could come to your wedding."
      ],
      why: "After \"wish\", \"can\" becomes \"could\". The speaker cannot come, and is sorry about it."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "We were hungry because we didn't had eaten lunch.",
      answers: [
        "We were hungry because we hadn't eaten lunch.",
        "We were hungry because we didn't eat lunch."
      ],
      why: "\"Had\" makes its own \"not\": hadn't eaten. It never goes with \"did\". \"We didn't eat\" is right too."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "My neighbour plays loud music every night. I wish he ___ stop.",
      options: [
        "will",
        "would",
        "had"
      ],
      answer: 1,
      why: "You want another person to change, so use \"would\" and the plain verb. \"Will\" never follows \"I wish\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "had",
        "you",
        "met",
        "Rahul",
        "before",
        "the",
        "wedding"
      ],
      answers: [
        "Had you met Rahul before the wedding?"
      ],
      why: "In a question, \"had\" comes before the person, and the third form stays: Had you met.",
      end: "?",
      also: [
        "Before the wedding had you met Rahul?"
      ]
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "By the time I arrived, they'd already left.",
      answers: [
        "By the time I arrived, they had already left."
      ],
      why: "The short \"'d\" is easy to miss. Before a third form such as \"left\", it is \"had\"."
    },
    {
      t: "build",
      stage: 3,
      step: 1,
      start: "The shop had closed.",
      why: "\"Already\" goes between \"had\" and the third form. The later event, \"I got there\", stays in the past. The reason came even earlier, so it takes \"had\" too.",
      steps: [
        {
          add: "already",
          answers: [
            "The shop had already closed.",
            "The shop had closed already."
          ],
          bad: [
            "The shop had already close.",
            "The shop did already closed."
          ]
        },
        {
          add: "when I got there",
          answers: [
            "The shop had already closed when I got there.",
            "When I got there, the shop had already closed.",
            "The shop had closed already when I got there."
          ],
          bad: [
            "The shop had already closed when I had got there.",
            "The shop had already closed when I get there."
          ]
        },
        {
          add: "because the owner had fallen ill",
          answers: [
            "The shop had already closed when I got there because the owner had fallen ill.",
            "When I got there, the shop had already closed because the owner had fallen ill."
          ],
          bad: [
            "The shop had already closed when I got there because the owner had fell ill."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An interview story. Set the scene: before you joined, the team tried two fixes, and both failed. Start with \"When I joined\".",
      plain: "When I joined, the team already tried two fixes and both failed.",
      answers: [
        "When I joined, the team had already tried two fixes, and both had failed.",
        "When I joined, the team had tried two fixes, and both had failed.",
        "When I joined, the team had already tried two fixes, but neither had worked.",
        "When I joined the team, they had already tried two fixes, and both had failed."
      ],
      need: [
        {
          label: "\"had\" + third form for what came before you joined: \"had tried\"",
          any: [
            "had already tried",
            "had tried",
            "they'd already tried",
            "they'd tried",
            "had already been tried",
            "had been tried",
            "had already attempted",
            "had attempted",
            "had already made",
            "had made",
            "had already applied",
            "had applied",
            "had already tested",
            "had tested"
          ]
        },
        {
          label: "Keep your own arrival in the past simple: \"When I joined\"",
          any: [
            "i joined",
            "i came",
            "i arrived",
            "i started"
          ]
        }
      ],
      avoid: [
        {
          label: "Not \"had joined\": joining is the later event",
          any: [
            "i had joined",
            "when i had"
          ]
        },
        {
          label: "\"had\" takes the third form: \"had tried\", \"had failed\"",
          any: [
            "had try",
            "had already try",
            "had tryed",
            "had fail",
            "had both fail"
          ]
        }
      ],
      bad: [
        "When I joined, the team already tried two fixes.",
        "When I had joined, the team had tried two fixes.",
        "When I joined, the team tried two fixes and both failed."
      ],
      why: "Your arrival is the main moment, in the past simple. The two fixes came before it, so they step back with \"had\": had tried, had failed.",
      step: 3
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A retro after an outage. Nobody took a backup before the migration. Say your regret in one sentence that starts with \"I wish\" or \"If only\".",
      plain: "We did not take a backup. Very bad.",
      answers: [
        "I wish we had taken a backup before the migration.",
        "I wish we had taken a backup.",
        "If only we had taken a backup before the migration.",
        "I wish we'd taken a backup first."
      ],
      need: [
        {
          label: "\"I wish\" or \"If only\", then had + third form: \"we had taken\"",
          re: "\\b(wish|if only) (that )?((we|i|someone|somebody|they|the team) had|we'd|i'd|they'd) (taken|made|kept|run|done|created|saved|checked|backed|thought|planned|asked|had|remembered|insisted|tested|exported|stored|copied)\\b"
        }
      ],
      avoid: [
        {
          label: "Not \"would have\" after \"wish\": say \"had taken\"",
          any: [
            "wish we would have",
            "wish i would have",
            "only we would have",
            "wish we would had",
            "wish that we would have"
          ]
        },
        {
          label: "A regret about the past takes \"had taken\", not \"took\"",
          any: [
            "wish we took",
            "wish we take",
            "wish i took",
            "wish we did take",
            "only we took"
          ]
        }
      ],
      bad: [
        "I wish we would have taken a backup.",
        "I wish we took a backup.",
        "I wish we take a backup before the migration.",
        "We should take a backup."
      ],
      why: "The migration is over, so the regret is about the past: \"I wish\" + had + the third form. \"If only\" is stronger.",
      step: 9
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "Yesterday I had cooked fish. When I had come into the kitchen this morning, the cat has already eaten it.",
      answers: [
        "Yesterday I cooked fish. When I came into the kitchen this morning, the cat had already eaten it.",
        "I cooked fish yesterday. When I came into the kitchen this morning, the cat had already eaten it.",
        "Yesterday I cooked fish. When I came into the kitchen this morning, the cat had eaten it already.",
        "Yesterday I cooked fish. When I came into the kitchen this morning, the cat had eaten it."
      ],
      why: "The main story is in the past: cooked, came. Only the cat's meal steps back from \"came\", so only that takes \"had\"."
    },
    {
      t: "say",
      stage: 3,
      text: "By the time I joined the call, they had already made the decision.",
      step: 2
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "I couldn't pay because I ___ my wallet at home. (leave)",
      answers: [
        "had left",
        "'d left",
        "left"
      ],
      why: "You left it before the moment of paying, so: had left. With \"because\", the past \"left\" is also right."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "The house was cold because we ___ closed the windows. (had, not)",
      answers: [
        "hadn't",
        "had not",
        "'d not"
      ],
      why: "Had + not = hadn't. Then the third form: closed."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Did you had seen the flat before you moved in?",
      answers: [
        "Had you seen the flat before you moved in?",
        "Did you see the flat before you moved in?"
      ],
      why: "Ask with \"had\" and the third form, or with \"did\" and the plain verb. Never mix them."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "She was crying because she has lost her ring.",
      answers: [
        "She was crying because she had lost her ring.",
        "She was crying because she lost her ring."
      ],
      why: "You look back from a past moment (\"was crying\"), so use \"had\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "I ___ never been on a boat, and I still want to try it. (have or had?)",
      answers: [
        "have",
        "'ve"
      ],
      why: "\"Still want\" is about now, so you look back from now: have never been."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Before we went to Goa in 2019, my mother ___ never seen the sea. (have or had?)",
      answers: [
        "had"
      ],
      why: "You look back from 2019, not from now: had never seen."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "The ground was wet because it has been raining all night.",
      answers: [
        "The ground was wet because it had been raining all night.",
        "The ground was wet because it had rained all night.",
        "The ground was wet because it rained all night."
      ],
      why: "You look back from a past moment (\"was wet\"), so use \"had been\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Meena was tired because she had been ___ the house all day. (clean)",
      answers: [
        "cleaning"
      ],
      why: "An action that went on up to a past moment: had been + -ing."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "I",
        "wish",
        "I",
        "could",
        "remember",
        "her",
        "name"
      ],
      answers: [
        "I wish I could remember her name."
      ],
      why: "After \"I wish\", use \"could\", not \"can\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "We live in a tiny flat. I wish we ___ a bigger one. (have)",
      answers: [
        "had"
      ],
      why: "You mean now, but after \"wish\" use the past form: had."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I wish you will have a safe journey.",
      answers: [
        "I hope you have a safe journey.",
        "I wish you a safe journey.",
        "I hope you will have a safe journey."
      ],
      why: "It can still happen, so say \"hope\". \"I wish you a safe journey\", with no verb after \"you\", is right too."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "My brother always drives too fast. I wish he ___ slow down. (will or would?)",
      answers: [
        "would"
      ],
      why: "You want another person to change: I wish he would."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Tell the story of a day when something went wrong: you missed a train, lost something, or came late. Step back once or twice with \"had\". End with one wish about the past.",
      secs: 60,
      checklist: [
        "The main story in the past: \"I ran\", \"we waited\"",
        "\"Had\" + the third form only for what happened earlier",
        "\"I wish I had\" + the third form at the end"
      ],
      model: "Last summer we nearly missed our cousin's wedding. We left home at six and reached the station at half past. When we got to the platform, the train had already gone. I looked at the ticket again. I had read the time wrongly: it said 6.10, not 6.40. My wife didn't say a word, but she had told me twice to check it. We took a bus and reached the hall just before lunch. Luckily, they hadn't started the ceremony. I wish I had listened to her!"
    },
    {
      kind: "speak",
      ask: "An interviewer says: \"Tell me about a problem you solved.\" Tell the story aloud. Keep the main line in the past simple. Step back with \"had\" once or twice, for what had happened before you came in.",
      secs: 90,
      checklist: [
        "The main line in the past simple: \"I checked\", \"we found\", \"I fixed\"",
        "\"had\" + the third form only for the step back: \"someone had changed\"",
        "No \"had\" for a single event with a time"
      ],
      model: "Last year our checkout page started timing out during a sale. When I joined the incident call, the team had already restarted the servers twice, and it had not helped. I looked at the database metrics and saw that one query was taking nine seconds. Someone had removed an index during a clean-up the week before. I added the index back, and the page recovered in a few minutes. Afterwards I wrote a short checklist for schema changes. I wish we had had that checklist earlier, but since then we have not had the same problem."
    }
  ],
  probe: [
    3,
    11,
    12
  ],
  see: [
    "t:past",
    "t:have-done",
    "t:if-mixed",
    "t:said-told",
    "t:modal-have",
    "u:sp-tell-story",
    "u:sp-hard-problem",
    "u:sp-conflict-failure"
  ],
  advPractice: [
    7,
    9
  ]
};
