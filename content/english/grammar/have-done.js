// Grammar topic "have-done". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "have-done",
  name: "Present perfect tense",
  title: "I have done, or I did?",
  level: "core",
  needs: [
    "past"
  ],
  hook: "Use have or has + the third form (done, eaten) when the past matters now. If you say when it happened, use the past: I did it yesterday.",
  use: "For news (\"I have finished\") and for what you have done in your life. Also for a count so far today, and for how long something has been true.",
  glance: {
    cols: [
      "You want to",
      "I, you, we, they",
      "he, she, it"
    ],
    rows: [
      [
        "Say it",
        "I'*ve* eaten.",
        "She'*s* eaten."
      ],
      [
        "Say no",
        "I *haven't* eaten.",
        "She *hasn't* eaten."
      ],
      [
        "Ask",
        "*Have* you eaten?",
        "*Has* she eaten?"
      ],
      [
        "Answer",
        "Yes, I *have*. No, I *haven't*.",
        "Yes, she *has*. No, she *hasn't*."
      ],
      [
        "Say when: use the past",
        "I *ate* at one.",
        "She *ate* at one."
      ]
    ]
  },
  steps: [
    {
      name: "When do I use \"I have done\"?",
      say: [
        "Use it when something happened before now and it matters now. You do not say when it happened. If you want to say when, use the past."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "News: you can see the result now",
              "I'*ve made* tea. Come and have some."
            ],
            [
              "Something you have done in your life",
              "She'*s climbed* a mountain."
            ],
            [
              "How many or how much so far",
              "I'*ve had* two calls from the bank today."
            ],
            [
              "Still true: it began in the past",
              "We'*ve known* him for years."
            ]
          ],
          note: "Words that often come with it: just, already, yet, ever, never, so far, for, since."
        }
      ],
      not: {
        wrong: "I have made tea an hour ago.",
        right: "I made tea an hour ago."
      },
      try: [
        {
          q: "\"Papa has gone to bed.\" Where is he now?",
          options: [
            "In bed",
            "We cannot know",
            "In the kitchen"
          ],
          answer: 0,
          why: "This form gives news that is still true: he went, and he is there now."
        },
        {
          q: "You see that the floor is wet. What do you say?",
          options: [
            "Someone spills water.",
            "Someone has spilled water."
          ],
          answer: 1,
          why: "It happened before now, and you can see the result now: has spilled."
        },
        {
          q: "Which sentence is about your whole life up to now?",
          options: [
            "I rode a horse on Sunday.",
            "I'm riding a horse.",
            "I've ridden a horse."
          ],
          answer: 2,
          why: "No time is said, so it means at some time in your life."
        }
      ]
    },
    {
      name: "have or has?",
      say: [
        "You need two parts: *have* or *has*, and then the third form of the verb. Say *has* after he, she and it. Say *have* after I, you, we and they."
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
              "*have* paid",
              "I'*ve* paid."
            ],
            [
              "You",
              "*have* paid",
              "You'*ve* paid."
            ],
            [
              "We",
              "*have* paid",
              "We'*ve* paid."
            ],
            [
              "They",
              "*have* paid",
              "They'*ve* paid."
            ],
            [
              "He",
              "*has* paid",
              "He'*s* paid."
            ],
            [
              "She",
              "*has* paid",
              "She'*s* paid."
            ],
            [
              "It",
              "*has* stopped",
              "It'*s* stopped."
            ]
          ]
        },
        {
          title: "A name or a thing? Change it first",
          cols: [
            "Who",
            "Same as",
            "Example"
          ],
          rows: [
            [
              "My brother, Meena",
              "he, she",
              "Meena *has* moved to Kochi."
            ],
            [
              "The bus, my phone",
              "it",
              "The bus *has* left."
            ],
            [
              "My parents, the guests",
              "they",
              "The guests *have* arrived."
            ]
          ]
        }
      ],
      not: {
        wrong: "My sister have passed her exam.",
        right: "My sister has passed her exam."
      },
      try: [
        {
          q: "The rain ___ stopped.",
          options: [
            "have",
            "has"
          ],
          answer: 1,
          why: "\"The rain\" is \"it\", so use \"has\"."
        },
        {
          q: "My parents ___ sold their car.",
          options: [
            "have",
            "has",
            "are"
          ],
          answer: 0,
          why: "\"My parents\" is \"they\", so use \"have\"."
        },
        {
          q: "\"He's broken his arm.\" What is the full form?",
          options: [
            "He is broken his arm.",
            "He has broken his arm."
          ],
          answer: 1,
          why: "Before a third form such as \"broken\" with \"his arm\" after it, the short 's means \"has\"."
        }
      ]
    },
    {
      name: "Which form of the verb comes after have?",
      say: [
        "After *have* or *has*, use the third form. For -ed verbs, it is the same as the past. Learn the others in threes: go, went, *gone*."
      ],
      tables: [
        {
          cols: [
            "Kind of verb",
            "Third form"
          ],
          rows: [
            [
              "Adds -ed",
              "clean, *cleaned*. finish, *finished*. try, *tried*."
            ],
            [
              "Same as the past",
              "buy, *bought*. send, *sent*. find, *found*. leave, *left*. lose, *lost*."
            ],
            [
              "Same as the plain verb",
              "come, *come*. put, *put*. cut, *cut*. run, *run*."
            ]
          ]
        },
        {
          title: "Different from the past: learn these first",
          cols: [
            "Verb",
            "Past",
            "Third form"
          ],
          rows: [
            [
              "go",
              "went",
              "*gone*"
            ],
            [
              "do",
              "did",
              "*done*"
            ],
            [
              "see",
              "saw",
              "*seen*"
            ],
            [
              "eat",
              "ate",
              "*eaten*"
            ],
            [
              "take",
              "took",
              "*taken*"
            ],
            [
              "give",
              "gave",
              "*given*"
            ],
            [
              "write",
              "wrote",
              "*written*"
            ],
            [
              "forget",
              "forgot",
              "*forgotten*"
            ],
            [
              "drink",
              "drank",
              "*drunk*"
            ]
          ]
        }
      ],
      not: {
        wrong: "I have did my homework.",
        right: "I have done my homework."
      },
      to: [
        "verbs3"
      ],
      try: [
        {
          q: "Someone has ___ my umbrella.",
          options: [
            "took",
            "taken",
            "take"
          ],
          answer: 1,
          why: "take, took, taken. After \"has\", use the third form."
        },
        {
          q: "She's ___ home early today.",
          options: [
            "come",
            "came"
          ],
          answer: 0,
          why: "come, came, come. The third form is the same as the plain verb."
        },
        {
          q: "Sorry, I've ___ your cup.",
          options: [
            "broke",
            "break",
            "broken"
          ],
          answer: 2,
          why: "break, broke, broken. \"Broke\" is the past. After \"have\", use the third form."
        }
      ]
    },
    {
      name: "How do I say no? haven't or hasn't",
      say: [
        "Put *not* after have or has. In speech, say *haven't* or *hasn't*. The verb stays in the third form."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Use",
            "Example"
          ],
          rows: [
            [
              "I, you, we, they",
              "*haven't*",
              "I *haven't* paid the bill."
            ],
            [
              "he, she, it",
              "*hasn't*",
              "The milk *hasn't* come."
            ],
            [
              "any person, at no time in life",
              "have or has + *never*",
              "He'*s never* seen snow."
            ]
          ],
          note: "\"Never\" already means no. Do not add \"not\" to it."
        }
      ],
      not: {
        wrong: "I didn't seen your message.",
        right: "I haven't seen your message."
      },
      try: [
        {
          q: "My son ___ his lunch.",
          options: [
            "hasn't eaten",
            "hasn't ate",
            "haven't eaten"
          ],
          answer: 0,
          why: "My son is \"he\", so \"hasn't\". After it comes the third form: eaten."
        },
        {
          q: "We ___ the keys. We are still looking.",
          options: [
            "haven't find",
            "haven't found"
          ],
          answer: 1,
          why: "find, found, found. The third form stays, also with \"not\"."
        },
        {
          q: "I ___ flown in my life.",
          options: [
            "haven't never",
            "have never"
          ],
          answer: 1,
          why: "\"Never\" already means no, so \"have\" has no \"not\"."
        }
      ]
    },
    {
      name: "How do I ask a question?",
      say: [
        "Move *have* or *has* to the front, before the person. For a short answer, use the same word again."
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
              "*Have* you locked the door?",
              "Yes, I *have*.",
              "No, I *haven't*."
            ],
            [
              "*Has* the doctor come?",
              "Yes, she *has*.",
              "No, she *hasn't*."
            ],
            [
              "*Have* the kids eaten?",
              "Yes, they *have*.",
              "No, they *haven't*."
            ],
            [
              "*Have* you *ever* lost your phone?",
              "Yes, I *have*.",
              "No, I *never have*."
            ]
          ],
          note: "\"Ever\" means at any time in your life. After \"Yes\", use the full word: \"Yes, I have\", never \"Yes, I've\"."
        }
      ],
      not: {
        wrong: "Do you have finished?",
        right: "Have you finished?"
      },
      try: [
        {
          q: "___ the train left?",
          options: [
            "Did",
            "Has",
            "Is"
          ],
          answer: 1,
          why: "\"Left\" is the third form here, and the train is \"it\", so use \"has\". After \"did\" we say \"leave\"."
        },
        {
          q: "\"Have you called the plumber?\" \"Yes, I ___.\"",
          options: [
            "'ve",
            "did called",
            "have"
          ],
          answer: 2,
          why: "A \"have\" question gets a \"have\" answer, in the full form: Yes, I have."
        },
        {
          q: "Which question is right?",
          options: [
            "Have you ever eaten sushi?",
            "Have you ever ate sushi?",
            "Ever you have eaten sushi?"
          ],
          answer: 0,
          why: "\"Have\", then \"you\", then \"ever\", then the third form \"eaten\"."
        }
      ]
    },
    {
      name: "How do I ask with what, where and how long?",
      say: [
        "Put the question word first. Then *have* or *has*, then the person, then the third form. *When* is different: it asks for a time in the past, so it takes *did*."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "have, has",
            "Who",
            "Third form"
          ],
          rows: [
            [
              "What",
              "*have*",
              "you",
              "bought?"
            ],
            [
              "Where",
              "*has*",
              "he",
              "gone?"
            ],
            [
              "How long",
              "*have*",
              "you",
              "lived here?"
            ],
            [
              "How many eggs",
              "*have*",
              "we",
              "used?"
            ]
          ]
        },
        {
          title: "Two that are different",
          cols: [
            "Question",
            "Why"
          ],
          rows: [
            [
              "Who *has* taken my pen?",
              "\"Who\" is the person who took it, so nothing goes in between."
            ],
            [
              "When *did* you buy it?",
              "\"When\" asks for a past time, so use \"did\"."
            ]
          ]
        }
      ],
      not: {
        wrong: "When have you come back from Goa?",
        right: "When did you come back from Goa?"
      },
      try: [
        {
          q: "Where ___ my glasses?",
          options: [
            "you have put",
            "have you put"
          ],
          answer: 1,
          why: "\"Have\" comes before \"you\", also after \"where\"."
        },
        {
          q: "How long ___ married?",
          options: [
            "have you been",
            "are you",
            "you have been"
          ],
          answer: 0,
          why: "It began in the past and is still true, so ask with \"have\": How long have you been married?"
        },
        {
          q: "When ___ this fridge?",
          options: [
            "have you bought",
            "you bought",
            "did you buy"
          ],
          answer: 2,
          why: "\"When\" asks for a past time, so use \"did\" and the plain verb."
        }
      ]
    },
    {
      name: "Where do I put just, already and yet?",
      say: [
        "*Just* and *already* go after have or has. *Yet* goes at the end, in questions and with \"not\"."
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
              "just",
              "a moment ago",
              "I'*ve just* woken up."
            ],
            [
              "already",
              "sooner than you think",
              "We'*ve already* ordered."
            ],
            [
              "yet, in a question",
              "up to now",
              "*Have* you packed *yet*?"
            ],
            [
              "yet, with \"not\"",
              "not now, but it will happen",
              "She *hasn't* called *yet*."
            ],
            [
              "still, with \"not\"",
              "it is taking too long",
              "The parcel *still hasn't* come."
            ]
          ],
          note: "\"Already\" can also go at the end: \"I've paid already.\" Americans often use the past here: \"I already paid.\""
        }
      ],
      not: {
        wrong: "I haven't already finished. Give me five minutes.",
        right: "I haven't finished yet. Give me five minutes."
      },
      to: [
        "also-only"
      ],
      try: [
        {
          q: "\"Shall I wash the plates?\" \"No, I've ___ done it.\"",
          options: [
            "yet",
            "already"
          ],
          answer: 1,
          why: "It is done sooner than the other person thinks: already. \"Yet\" goes with \"not\" or in a question."
        },
        {
          q: "The guests haven't arrived ___.",
          options: [
            "yet",
            "just",
            "already"
          ],
          answer: 0,
          why: "With \"not\", for something you still expect, put \"yet\" at the end."
        },
        {
          q: "Careful! I've ___ washed the floor. It's wet.",
          options: [
            "ever",
            "yet",
            "just"
          ],
          answer: 2,
          why: "It happened a moment ago, so use \"just\", after \"have\"."
        }
      ]
    },
    {
      name: "Has she gone, or has she been?",
      say: [
        "*Gone* to a place: the person is there now, or on the way. *Been* to a place: the person went and came back. For places you have visited in your life, use *been*."
      ],
      tables: [
        {
          cols: [
            "What you say",
            "Where the person is"
          ],
          rows: [
            [
              "Mummy *has gone* to the market.",
              "At the market, or on her way. She is not here."
            ],
            [
              "Mummy *has been* to the market.",
              "Back home, with the vegetables."
            ],
            [
              "I*'ve been* to Kerala twice.",
              "Here. I visited it two times."
            ],
            [
              "*Have* you ever *been* to Agra?",
              "Here. I ask about your life."
            ]
          ],
          note: "Some Americans also say \"I've gone there twice\". \"I've been there twice\" is right everywhere."
        }
      ],
      not: {
        wrong: "I am back. I have gone to the chemist.",
        right: "I am back. I have been to the chemist."
      },
      try: [
        {
          q: "\"Can I speak to Ravi?\" \"Sorry, he's ___ to the gym.\"",
          options: [
            "gone",
            "been"
          ],
          answer: 0,
          why: "He is not here now, so he has gone."
        },
        {
          q: "I've ___ to the post office. Here are your stamps.",
          options: [
            "gone",
            "went",
            "been"
          ],
          answer: 2,
          why: "You went and came back, so use \"been\"."
        },
        {
          q: "\"Tara has been to the bank.\" Is Tara at the bank now?",
          options: [
            "Yes",
            "No, she is back"
          ],
          answer: 1,
          why: "\"Has been to\" means the visit is over."
        }
      ]
    },
    {
      name: "for or since?",
      say: [
        "Something began in the past and is still true? Use *have* or *has*, not am, is or are. Then add *for* with how long, or *since* with when it began."
      ],
      tables: [
        {
          cols: [
            "for + how long",
            "since + when it began"
          ],
          rows: [
            [
              "*for* two years",
              "*since* 2024"
            ],
            [
              "*for* three days",
              "*since* Monday"
            ],
            [
              "*for* an hour",
              "*since* ten o'clock"
            ],
            [
              "*for* a long time",
              "*since* I was a child"
            ]
          ],
          note: "Can you count it? Use \"for\". Can you find it on a calendar or a clock? Use \"since\"."
        },
        {
          title: "Not \"I am\" and not \"I know\"",
          cols: [
            "Only now",
            "From the past until now"
          ],
          rows: [
            [
              "I *am* ill.",
              "I'*ve been* ill *since* Monday."
            ],
            [
              "I *know* her.",
              "I'*ve known* her *for* ten years."
            ],
            [
              "We *have* a dog.",
              "We'*ve had* a dog *since* May."
            ]
          ],
          note: "For an action such as waiting or learning, we usually say \"I've been waiting for an hour\"."
        }
      ],
      not: {
        wrong: "I am married since five years.",
        right: "I have been married for five years."
      },
      to: [
        "have-been-doing"
      ],
      try: [
        {
          q: "He's been in hospital ___ three days.",
          options: [
            "since",
            "for"
          ],
          answer: 1,
          why: "You can count three days, so use \"for\"."
        },
        {
          q: "We ___ this TV since 2019.",
          options: [
            "'ve had",
            "have",
            "are having"
          ],
          answer: 0,
          why: "It began in 2019 and is still true, so: have had."
        },
        {
          q: "I've known Imran ___ we were at school.",
          options: [
            "for",
            "from",
            "since"
          ],
          answer: 2,
          why: "\"We were at school\" is the time when it began, so use \"since\"."
        }
      ]
    },
    {
      name: "I have done, or I did?",
      say: [
        "Do you say a time that is over, such as yesterday or last week? Use the past. Is there no time, or is the time still open, such as today or this week? Use have."
      ],
      tables: [
        {
          cols: [
            "No time, or time still open",
            "A time that is over"
          ],
          rows: [
            [
              "I'*ve seen* that film.",
              "I *saw* that film on Sunday."
            ],
            [
              "She'*s called* three times today.",
              "She *called* three times yesterday."
            ],
            [
              "I'*ve lived* in Pune for six years. (I still do.)",
              "I *lived* in Pune for six years. (I left.)"
            ],
            [
              "I'*ve lost* my wallet. (Help me look.)",
              "I *lost* my wallet last year."
            ]
          ],
          note: "Over: yesterday, last week, in 2022, two days ago, at ten. Open: today, this week, this year, so far."
        },
        {
          title: "First the news, then the details",
          cols: [
            "News: have",
            "Details: past"
          ],
          rows: [
            [
              "We'*ve bought* a flat.",
              "We *paid* for it in March."
            ],
            [
              "Nani'*s had* a fall.",
              "She *slipped* in the bathroom."
            ]
          ]
        }
      ],
      not: {
        wrong: "I have met him yesterday.",
        right: "I met him yesterday."
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "We ___ to a wedding last Sunday.",
          options: [
            "have gone",
            "went",
            "have been"
          ],
          answer: 1,
          why: "\"Last Sunday\" is over, so use the past: went."
        },
        {
          q: "I ___ a lot of water so far today.",
          options: [
            "'ve drunk",
            "drink",
            "am drinking"
          ],
          answer: 0,
          why: "\"So far today\" is still open, so use \"have\" and the third form."
        },
        {
          q: "Riya has had a baby! He ___ on Tuesday.",
          options: [
            "has been born",
            "was born"
          ],
          answer: 1,
          why: "The news takes \"have\". The detail has a time that is over, \"on Tuesday\", so use the past: was born."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Have you had your breakfast?",
        "I've already fed the dog.",
        "We've run out of milk.",
        "Has anyone seen my glasses?"
      ]
    },
    {
      name: "On the phone and in shops",
      ex: [
        "Sorry, I've called the wrong number.",
        "Your order has just arrived.",
        "I've changed my mind.",
        "Have you got this in blue?"
      ]
    },
    {
      name: "Travel and health",
      ex: [
        "Have you ever been to Jaipur?",
        "We've missed the last bus.",
        "I've had a cough since Friday.",
        "She hasn't taken her medicine yet."
      ]
    },
    {
      name: "At work",
      ex: [
        "I've sent you the file.",
        "We haven't heard from the client yet.",
        "Has the meeting started?",
        "I've worked here for three years."
      ]
    }
  ],
  talk: {
    title: "A short talk: before a train journey",
    lines: [
      [
        "Leela",
        "*Have* you *packed* yet?"
      ],
      [
        "Karan",
        "Yes, I'*ve* just *closed* the bag. *Has* the cab *come*?"
      ],
      [
        "Leela",
        "No, it *hasn't*. I *called* them ten minutes ago."
      ],
      [
        "Karan",
        "*Have* you *ever been* to Mysuru?"
      ],
      [
        "Leela",
        "No, I'*ve never been* there. *Have* you?"
      ],
      [
        "Karan",
        "Yes, I'*ve been* there twice. I *went* with my parents in 2019."
      ],
      [
        "Leela",
        "Wait, where *have* you *put* our tickets?"
      ],
      [
        "Karan",
        "Oh no. I'*ve left* them on the fridge!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Giving news: it is done",
        r: "A past action that matters now: you can see or use the result. No time is said.",
        ex: [
          "I've fixed the bug. You can test it now.",
          "The client has approved the design, so we can start.",
          "Meera has left. Her desk is empty."
        ]
      },
      {
        name: "Your experience up to now",
        r: "What you have done in your life or career, when the time is not said. \"ever\" asks about any time, and \"never\" means at no time.",
        ex: [
          "Have you ever used Kafka?",
          "I've never worked with this client.",
          "I've led two releases and mentored three juniors.",
          "\"Have you ever been on call?\" \"Yes, I have. I did it for a year at my last company.\""
        ]
      },
      {
        name: "How long something has been true",
        r: "A state that started in the past and is still true, with \"for\" or \"since\": be, know, have, like.",
        ex: [
          "I have known Kavita since 2019.",
          "She has been on this project since March.",
          "We have had this problem for a week."
        ]
      },
      {
        name: "A count so far: today, this week, this year",
        r: "A period that reaches up to now is still open, so it takes have. Once that part of the day is over, use the past simple.",
        ex: [
          "I've closed four tickets this week.",
          "In the last year I've led three releases.",
          "At 11 am: \"I've had three calls this morning.\"",
          "At 4 pm: \"I had three calls this morning.\""
        ]
      }
    ],
    words: "just, already, yet, ever, never, so far, since, for, today, this week, this year, in the last few days.",
    no: [
      {
        name: "A finished time is said",
        ex: "I fixed it yesterday.",
        t: "past"
      },
      {
        name: "Asking when",
        ex: "When did you join the team?",
        t: "past"
      },
      {
        name: "A job or a company you have left",
        ex: "I worked at Infosys for three years.",
        t: "past"
      },
      {
        name: "How long, for an action such as waiting",
        ex: "I have been waiting since nine.",
        t: "have-been-doing"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "I fixed",
        say: "I fixed the bug yesterday.",
        note: "A finished time: the past simple. It has no link to now.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "yesterday"
          }
        ]
      },
      {
        tab: "I've fixed",
        say: "I've fixed the bug. You can test it now.",
        note: "No time is said. What matters is the result now. With \"yesterday\", go back to \"I fixed\".",
        marks: [
          {
            k: "point",
            at: -2,
            label: "fixed"
          },
          {
            k: "link",
            from: -2,
            to: 0
          }
        ]
      },
      {
        tab: "for, since",
        say: "I have worked here for two years.",
        note: "Still true, so \"have\", not \"am\". \"for two years\" is the length. \"since 2023\" names the same time by its start.",
        marks: [
          {
            k: "span",
            from: -2,
            to: 0,
            label: "for two years"
          },
          {
            k: "point",
            at: -2,
            label: "since 2023"
          }
        ]
      },
      {
        tab: "this week",
        say: "I've closed four tickets this week.",
        note: "The week is still open, so \"have\". Last week is finished: \"I closed four tickets last week.\"",
        marks: [
          {
            k: "span",
            from: -3,
            to: 1,
            label: "this week: still open"
          },
          {
            k: "many",
            from: -2,
            to: 0
          }
        ]
      },
      {
        tab: "ever",
        say: "Have you ever used Kubernetes?",
        note: "Your experience at any time up to now. The time is not said, and \"ever\" asks about all of it.",
        marks: [
          {
            k: "many",
            from: -4,
            to: 0,
            label: "any time up to now"
          }
        ]
      }
    ]
  },
  form: [
    [
      "I, you, we, they",
      "have + third form",
      "I have finished the report. (I've finished)"
    ],
    [
      "he, she, it, one person or thing",
      "has + third form",
      "Asha has sent the invoice. (Asha's sent)"
    ],
    [
      "not",
      "haven't / hasn't + third form",
      "He hasn't replied yet."
    ],
    [
      "question",
      "have / has + person + third form",
      "Have you tested it? Has the build passed?"
    ],
    [
      "short answer",
      "Yes, I have. / No, I haven't.",
      "\"Has Rohan left?\" \"Yes, he has.\""
    ],
    [
      "question word",
      "question word + have / has + person + third form",
      "What have you built? How long have you known her?"
    ],
    [
      "still true",
      "have / has + third form + for / since",
      "I have known Farhan for two years."
    ],
    [
      "third forms to learn first",
      "done, gone, been, seen, sent, written, taken, given, made, told, found, built, led, run",
      "I have seen this error before."
    ],
    [
      "the thing done comes first",
      "has / have been + third form",
      "The bug has been fixed. (the topic \"is done, was done\")"
    ]
  ],
  rules: [
    {
      r: "After \"This is the first time\" or \"It is the third time\", use have. The count runs up to now. In speech you will also hear \"This is the first time I'm seeing this\"; \"I've seen\" is right everywhere.",
      ex: [
        "This is the first time I have led a release.",
        "It's the third time the build has failed today."
      ],
      more: true
    },
    {
      r: "American English often uses the past simple with \"just\", \"already\" and \"yet\", and both forms are correct there. In British English, in exams and in formal writing, keep have.",
      ex: [
        "American: \"Did you eat yet?\" \"I already sent it.\"",
        "British: \"Have you eaten yet?\" \"I've already sent it.\""
      ],
      more: true
    },
    {
      r: "After \"the best\", \"the worst\" or \"the most ... \", use have with \"ever\". It means the best in all my life up to now.",
      ex: [
        "This is the best biryani I've ever eaten.",
        "She's the kindest person I've ever met."
      ],
      more: true
    },
    {
      r: "\"This morning\" and \"this afternoon\" are open only while that part of the day lasts. At eleven, say \"I've had two cups of tea this morning\". At four, say \"I had two cups of tea this morning\".",
      ex: [
        "At 11 am: \"I've been to the bank this morning.\"",
        "At 4 pm: \"I went to the bank this morning.\""
      ],
      more: true
    },
    {
      r: "\"In the last week\" or \"in the past two years\" means the time that runs up to now, so it takes have. \"Last week\" alone is over, so it takes the past.",
      ex: [
        "Prices have gone up in the last two years.",
        "Prices went up last year."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In speech and in chat, use the short forms: \"I've\", \"we've\", \"they've\". \"I've\" is one beat and rhymes with \"five\". The full \"I HAVE fixed it\" sounds as if you are correcting someone.",
      ex: [
        "I've fixed it.",
        "We've tested it on staging.",
        "They've approved the budget."
      ]
    },
    {
      r: "After a name or a noun, \"has\" shrinks to an s or a z sound, and \"have\" becomes a weak \"uhv\".",
      ex: [
        "Meera has left. (MEE-ruhz LEFT)",
        "The build has passed. (dhuh BILDZ PAHST)",
        "The tests have passed. (dhuh TESTS-uhv PAHST)"
      ]
    },
    {
      r: "A short answer keeps the full word and says it strongly. Never shorten it to \"Yes, I've\". \"haven't\" and \"hasn't\" are always strong too.",
      ex: [
        "\"Have you tested it?\" \"Yes, I HAVE.\"",
        "\"Has she replied?\" \"No, she HASN'T.\""
      ]
    },
    {
      r: "\"She's\" can be \"she is\" or \"she has\". The next word tells you: a third form means \"has\", an -ing form means \"is\".",
      ex: [
        "She's finished the report. (has)",
        "She's finishing the report. (is)",
        "It's been a long week. (has)"
      ]
    },
    {
      r: "In the middle of a sentence \"been\" is short and weak: say \"bin\". At the end of a sentence it is full: \"BEEN\".",
      ex: [
        "I have been to Pune twice. (bin)",
        "Where have you been? (BEEN)"
      ]
    }
  ],
  traps: [
    {
      wrong: "I have seen that film yesterday.",
      right: "I saw that film yesterday.",
      note: "\"Yesterday\" is over, so use the past. With \"have\", people expect news about now. (Step 10)",
      habit: true
    },
    {
      wrong: "I am in Bengaluru since three years.",
      right: "I have been in Bengaluru for three years.",
      note: "From the past until now takes \"have been\". You can count three years, so use \"for\". (Step 9)",
      habit: true
    },
    {
      wrong: "I know Rohan since college.",
      right: "I have known Rohan since college.",
      note: "\"Since\" runs up to now, so the verb needs \"have\". (Step 9)",
      habit: true
    },
    {
      wrong: "When have you reached home?",
      right: "When did you reach home?",
      note: "\"When\" asks for a past time, so use \"did\". (Step 6)",
      habit: true
    },
    {
      wrong: "Since how long are you living here?",
      right: "How long have you been living here?",
      note: "Start with \"How long\", and use \"have\". \"How long have you lived here?\" is just as good. (Step 6)",
      habit: true
    },
    {
      wrong: "He has went home.",
      right: "He has gone home.",
      note: "After \"has\" comes the third form: go, went, gone. (Step 3)"
    },
    {
      wrong: "My parents are home again. They have gone to Singapore.",
      right: "My parents are home again. They have been to Singapore.",
      note: "They came back, so say \"been\". People hear \"gone\" as \"still there\". (Step 8)",
      habit: true
    },
    {
      wrong: "We have bought this house two years ago.",
      right: "We bought this house two years ago.",
      note: "\"Ago\" names a time that is over, so use the past. (Step 10)",
      habit: true
    },
    {
      wrong: "My mother have not eaten yet.",
      right: "My mother has not eaten yet.",
      note: "My mother is \"she\", so say \"has\". In speech: \"hasn't eaten\". (Step 2)"
    },
    {
      wrong: "Did you ever been to Goa?",
      right: "Have you ever been to Goa?",
      note: "\"Been\" is a third form, so it needs \"have\", not \"did\". (Step 5)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "Dinner is ready! I ___ dosas. Come and eat.",
      options: [
        "have made",
        "make",
        "had made"
      ],
      answer: 0,
      why: "This is news, and the result is here now: the dosas are on the table. So: have + the third form."
    },
    {
      t: "fill",
      stage: 2,
      q: "Rohan ___ already left for the day. (have)",
      answers: [
        "has"
      ],
      why: "After one person, \"have\" becomes \"has\". He is not here now, so this form fits.",
      step: 2
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Have you ___ my keys? (see)",
      answers: [
        "seen"
      ],
      why: "After \"have\" comes the third form: see, saw, seen."
    },
    {
      t: "choose",
      stage: 2,
      q: "I have worked on this project ___ January.",
      options: [
        "for",
        "since",
        "from"
      ],
      answer: 1,
      why: "January is the starting point, so: since. \"for\" takes a length of time, and \"from\" needs an end as well: from January to March.",
      step: 9
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "We have watched that film last night.",
      answers: [
        "We watched that film last night.",
        "Last night we watched that film.",
        "We saw that film last night."
      ],
      why: "\"Last night\" is over, so use the past: watched, without \"have\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "have",
        "you",
        "ever",
        "worked",
        "with",
        "Farhan"
      ],
      end: "?",
      answers: [
        "Have you ever worked with Farhan?"
      ],
      why: "\"have\" comes first, then the person, then \"ever\", then the third form.",
      step: 5
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "The",
        "baby",
        "has",
        "fallen",
        "asleep."
      ],
      gap: 3,
      word: "just",
      options: [
        "just",
        "yet",
        "ago"
      ],
      why: "\"Just\" means a moment ago, and it goes after \"has\": has just fallen asleep. \"Yet\" goes with \"not\" or in a question."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "They have ate all the sweets.",
      answers: [
        "They have eaten all the sweets.",
        "They ate all the sweets."
      ],
      why: "After \"have\" comes the third form: eaten, not ate. Without \"have\", the past \"They ate\" is also right."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "I",
        "haven't",
        "paid",
        "the",
        "electricity",
        "bill",
        "yet"
      ],
      answers: [
        "I haven't paid the electricity bill yet."
      ],
      why: "\"Haven't\" goes before the third form, and \"yet\" goes at the end.",
      also: [
        "I haven't yet paid the electricity bill."
      ]
    },
    {
      t: "fix",
      stage: 3,
      wrong: "I am on this project since six months.",
      answers: [
        "I have been on this project for six months.",
        "I have been on this project for the last six months.",
        "I have been on this project for the past six months.",
        "I have worked on this project for six months.",
        "I have been working on this project for six months."
      ],
      why: "Something that started earlier and is still true takes \"have been\", not \"am\". Six months is a length of time, so: for.",
      step: 9
    },
    {
      t: "choose",
      stage: 3,
      step: 10,
      q: "I ___ Meera at a party last month, but I ___ her since then.",
      options: [
        "met / haven't seen",
        "have met / didn't see",
        "met / don't see",
        "have met / haven't seen"
      ],
      answer: 0,
      why: "\"Last month\" is over, so: met. \"Since then\" runs up to now, so: haven't seen."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "He has joined in 2021 and is leading the team since last year.",
      answers: [
        "He joined in 2021 and has led the team since last year.",
        "He joined in 2021 and has been leading the team since last year.",
        "He joined in 2021 and he has led the team since last year.",
        "He joined in 2021 and he has been leading the team since last year."
      ],
      why: "2021 is a finished time, so: joined. \"Since last year\" runs up to now, so: has led, or has been leading.",
      step: 10
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "\"Asha has lived in Chennai for three years.\" Does Asha live in Chennai now?",
      options: [
        "No, she has left",
        "Yes, she still lives there",
        "The sentence does not say"
      ],
      answer: 1,
      why: "\"Has lived ... for\" runs up to now, so she is still there. If she has left, we say \"Asha lived in Chennai for three years\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "Farhan says: \"I've lost my house key.\" What do you understand?",
      options: [
        "He lost it once, but he has it again.",
        "He is afraid that he will lose it.",
        "He does not have the key now."
      ],
      answer: 2,
      why: "\"Have\" and the third form link the past to now: the key is still missing."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"Meera has gone to Chennai.\" Where is Meera now?",
      options: [
        "In Chennai, or on her way there",
        "Back at home",
        "Nobody can tell from this"
      ],
      answer: 0,
      why: "\"Has gone\" means that she left and is not back. If she is back, say \"Meera has been to Chennai\"."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "ever",
        "never",
        "just",
        "already",
        "yet"
      ],
      right: [
        "at any time up to now",
        "at no time up to now",
        "a moment ago",
        "sooner than expected",
        "not up to now, but I expect it"
      ],
      why: "Each word ties the action to now in its own way. That is why all five go so well with have and the third form.",
      step: 7
    },
    {
      t: "choose",
      stage: 1,
      q: "An American colleague writes: \"Did you eat yet?\" Which is true?",
      options: [
        "It is a mistake in every kind of English",
        "It is normal American English",
        "It means the same as \"Do you eat?\""
      ],
      answer: 1,
      why: "American English often uses the past simple with \"yet\", \"already\" and \"just\". British English says \"Have you eaten yet?\". Both are correct; in exams and formal writing, use have."
    },
    {
      t: "choose",
      stage: 2,
      q: "It is four in the afternoon. \"I ___ two cups of tea this morning.\"",
      options: [
        "have had",
        "had",
        "am having"
      ],
      answer: 1,
      why: "The morning is over, so use the past: had. At eleven, with the morning still open, you say \"I have had two cups of tea this morning\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "It is only noon, and I ___ three cups of tea so far today. (drink)",
      answers: [
        "have drunk",
        "'ve drunk"
      ],
      why: "\"So far today\" reaches up to now, and the day is still open. So: have drunk."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "We moved to this flat three weeks ___.",
      answers: [
        "ago",
        "back"
      ],
      why: "\"Ago\" counts back from now, and it takes the past: moved. \"Three weeks back\" is also heard in casual speech; \"ago\" is safe everywhere."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I haven't played cricket since I ___ school. (leave)",
      answers: [
        "left"
      ],
      why: "After \"since\", say when it began, in the past: since I left school. The other half keeps \"have\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "When have you bought this scooter?",
      answers: [
        "When did you buy this scooter?"
      ],
      why: "\"When\" asks for a past time, so the question takes \"did\" and the plain verb \"buy\"."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I know Kavita since 2019.",
      answers: [
        "I have known Kavita since 2019."
      ],
      why: "\"since 2019\" runs up to now, so the verb needs have: have known. \"know\" takes no -ing, so not \"have been knowing\".",
      step: 9
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "Ravi is home again. He has ___ to the dentist.",
      options: [
        "gone",
        "went",
        "been"
      ],
      answer: 2,
      why: "He went and came back, so use \"been\". \"Gone\" would mean that he is still there. \"Went\" is the past form, and it cannot follow \"has\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 10,
      q: "\"I ___ your phone! It ___ under the sofa. The baby ___ it there last night.\"",
      options: [
        "have found / was / put",
        "found / has been / has put",
        "have find / was / put",
        "have found / was / has put"
      ],
      answer: 0,
      why: "The news takes have: I have found. The details are about a time that is over, so use the past: was, put."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Hi Sam, I have checked the logs last night. The job has failed at 2 am, and it did not run since then.",
      answers: [
        "Hi Sam, I checked the logs last night. The job failed at 2 am, and it has not run since then.",
        "Hi Sam, I checked the logs last night. The job failed at 2 am and has not run since then.",
        "Hi Sam, I checked the logs last night. The job failed at 2 am, and it has not run since.",
        "Hi Sam, I checked the logs last night. The job failed at 2 am and has not run since."
      ],
      why: "\"Last night\" and \"at 2 am\" are finished times, so: checked, failed. \"Since then\" runs up to now, so: has not run.",
      step: 10
    },
    {
      t: "dictate",
      stage: 3,
      say: "I've already sent it, but she hasn't replied yet.",
      why: "Listen for the short forms: \"I've\" is \"I have\", and \"hasn't\" is \"has not\". \"already\" and \"yet\" both tie the action to now.",
      step: 7
    },
    {
      t: "build",
      stage: 3,
      start: "I've worked on payments.",
      why: "A length of time takes \"for\". Things you have done up to now take have and the third form: lead, led, led. \"so far\" means up to now.",
      steps: [
        {
          add: "for three years",
          answers: [
            "I've worked on payments for three years.",
            "For three years I've worked on payments."
          ],
          bad: [
            "I've worked on payments since three years.",
            "I am working on payments for three years."
          ]
        },
        {
          add: "and I've led two releases",
          answers: [
            "I've worked on payments for three years, and I've led two releases."
          ],
          bad: [
            "I've worked on payments for three years, and I've lead two releases.",
            "I've worked on payments for three years, and I've leaded two releases."
          ]
        },
        {
          add: "so far",
          answers: [
            "I've worked on payments for three years, and I've led two releases so far.",
            "I've worked on payments for three years, and so far I've led two releases."
          ],
          bad: [
            "I've worked on payments for three years, and I've led two releases till now."
          ]
        }
      ],
      step: 9
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An interview. The interviewer asks: \"How long have you been in your current role?\" Answer in a full sentence with \"for\" or \"since\".",
      plain: "I am working in this role since four years.",
      answers: [
        "I've been in this role for four years.",
        "I have been in this role for four years.",
        "I've worked in this role for four years.",
        "I've been in this role since 2022."
      ],
      need: [
        {
          label: "Up to now takes have: \"I have been\", \"I have worked\"",
          any: [
            "i have been",
            "i have worked",
            "i have held",
            "i have had",
            "i have led",
            "i have done",
            "it has been",
            "have been in",
            "have been working"
          ]
        },
        {
          label: "Say how long with \"for\", or from when with \"since\"",
          any: [
            "for",
            "since"
          ]
        }
      ],
      avoid: [
        {
          label: "\"since\" takes a starting point, not a length: say \"for four years\"",
          any: [
            "since four",
            "since last four",
            "since the last four",
            "since past four",
            "since the past four",
            "since almost four",
            "since about four",
            "since three",
            "since five",
            "since many",
            "since few",
            "since a few",
            "from four years",
            "from last four",
            "from the last four",
            "from past four"
          ]
        },
        {
          label: "Not \"am working\" or \"am in\" with \"for\" or \"since\": use have",
          any: [
            "am working in this role",
            "am working here for",
            "am working here since",
            "am in this role",
            "am in my current role",
            "am here for",
            "am here since",
            "am working for",
            "am working since",
            "am doing this role"
          ]
        }
      ],
      bad: [
        "I am in this role for four years.",
        "I have been in this role since four years.",
        "I am working in this role for four years.",
        "I am working here since 2022."
      ],
      why: "A time that runs up to now takes have: \"I have been\", \"I have worked\". A length takes \"for\", and a starting point takes \"since\".",
      step: 9
    },
    {
      t: "say",
      stage: 3,
      step: 2,
      text: "I've lived in this city for four years, and I've made many friends."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My father have retired from his job.",
      answers: [
        "My father has retired from his job.",
        "My father retired from his job."
      ],
      why: "My father is \"he\", so use \"has\". Without \"have\" or \"has\", the past \"retired\" is also right."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My parents ___ just come back from the temple. (have)",
      answers: [
        "have",
        "'ve"
      ],
      why: "\"My parents\" is \"they\", so use \"have\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Someone has ___ the window open. (leave)",
      answers: [
        "left"
      ],
      why: "leave, left, left. The third form is the same as the past."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "I have ___ to my landlord about the leak. (write)",
      answers: [
        "written"
      ],
      why: "write, wrote, written. After \"have\", use the third form."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "The school bus ___ come yet. We are still waiting. (have, not)",
      answers: [
        "hasn't",
        "has not",
        "'s not"
      ],
      why: "The bus is \"it\", so use \"hasn't\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "She didn't taken her medicine.",
      answers: [
        "She hasn't taken her medicine.",
        "She didn't take her medicine."
      ],
      why: "\"Taken\" is a third form, so it needs \"hasn't\". With \"didn't\", use the plain verb: didn't take."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Did you ever tried goat cheese?",
      answers: [
        "Have you ever tried goat cheese?",
        "Did you ever try goat cheese?"
      ],
      why: "For any time in your life, ask with \"have\": Have you ever tried. After \"did\", the verb has no -ed."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "\"Has your son finished school?\" \"No, he ___.\"",
      answers: [
        "hasn't",
        "has not",
        "'s not"
      ],
      why: "A \"has\" question gets a \"has\" answer: No, he hasn't."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "___ your parents ever flown? (have)",
      answers: [
        "have"
      ],
      why: "\"Your parents\" is \"they\", and \"flown\" is a third form, so use \"have\"."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "what",
        "have",
        "you",
        "cooked",
        "for",
        "lunch"
      ],
      answers: [
        "What have you cooked for lunch?"
      ],
      why: "The question word, then \"have\", then \"you\", then the third form.",
      end: "?"
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Where you have kept the scissors?",
      answers: [
        "Where have you kept the scissors?",
        "Where did you keep the scissors?"
      ],
      why: "\"Have\" comes before \"you\", also after \"where\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "How ___ have you known your best friend?",
      answers: [
        "long"
      ],
      why: "To ask for a length of time, say \"How long\" with \"have\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "We came home last night. We have gone to Shimla.",
      answers: [
        "We came home last night. We have been to Shimla.",
        "We came home last night. We had been to Shimla.",
        "We came home last night. We had gone to Shimla.",
        "We came home last night. We went to Shimla."
      ],
      why: "You are home again, so the visit is over: have been. \"Have gone\" would mean that you are still there."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "\"Is Papa at home?\" \"No, he has ___ to the bank. He'll be back at two.\" (go)",
      answers: [
        "gone"
      ],
      why: "He is away now, so use \"gone\". If he is back home, say \"He has been to the bank\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "\"Hurry up!\" \"Wait, I haven't finished ___.\" (just, already or yet)",
      answers: [
        "yet"
      ],
      why: "With \"not\", for something that will happen soon, put \"yet\" at the end."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Talk about your life so far. Name three things you have done and one thing you have never done. Say how long you have lived in your home, and add one detail with a time.",
      secs: 60,
      checklist: [
        "Three things with have and the third form, and no time",
        "\"For\" or \"since\" with how long you have lived there",
        "One detail in the past, with its time: \"I went in 2019\""
      ],
      model: "I've lived in this flat for six years, and I've known my neighbours since the first day. I've done a few things that I'm proud of. I've learned to swim, I've planted a small garden, and I've been to Ladakh twice. I went there first in 2019, with two friends from college. We rode for nine days, and it rained on seven of them. I've never flown outside India, but I've already got my passport."
    },
    {
      kind: "write",
      ask: "Write a status update to your lead in four sentences. Say what you have finished and what you have not done yet. Add one thing you did at a finished time, such as yesterday.",
      min: 4,
      checklist: [
        "News with have and no time: \"I've fixed\", \"We've merged\"",
        "\"yet\" or \"still\" with \"not\" for what is open",
        "The past simple next to every finished time"
      ],
      model: "Hi Asha, a quick update on the login work. I've fixed the timeout bug, and I've raised the pull request. I haven't written the release notes yet. I tested the fix on staging yesterday, and it passed all the checks. I'll finish the notes by noon."
    }
  ],
  probe: [
    5,
    10,
    25
  ],
  see: [
    "t:past",
    "t:have-been-doing",
    "t:verbs3",
    "t:also-only",
    "t:passive",
    "l:irregular-verbs",
    "u:sp-about-you",
    "u:wr-status"
  ],
  advPractice: [
    17,
    18
  ]
};
