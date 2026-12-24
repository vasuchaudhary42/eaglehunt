// Grammar topic "doing". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "doing",
  name: "Present continuous tense",
  title: "I am working",
  level: "core",
  needs: [
    "be",
    "present"
  ],
  hook: "Use am, is or are + -ing for what is happening now, for these days only, or for a plan that is already fixed.",
  use: "For what you are doing at this moment, what is true only for a short time, what is changing, and plans with a date.",
  glance: {
    cols: [
      "You want to",
      "I",
      "he, she, it",
      "you, we, they"
    ],
    rows: [
      [
        "Say it",
        "I'*m* work*ing*.",
        "She'*s* work*ing*.",
        "We'*re* work*ing*."
      ],
      [
        "Say no",
        "I'*m not* working.",
        "She *isn't* working.",
        "We *aren't* working."
      ],
      [
        "Ask",
        "*Am* I working?",
        "*Is* she working?",
        "*Are* you working?"
      ],
      [
        "Answer",
        "Yes, I *am*. No, I'*m not*.",
        "Yes, she *is*. No, she *isn't*.",
        "Yes, we *are*. No, we *aren't*."
      ]
    ]
  },
  steps: [
    {
      name: "When do I use this tense?",
      say: [
        "Use it for something that has started and has not finished. It is about now, or about a short time around now."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "Happening at this moment",
              "I'*m cooking*. Can I call you back?"
            ],
            [
              "Only these days, not for always",
              "My cousin *is staying* with us this week."
            ],
            [
              "Changing little by little",
              "The days *are getting* shorter."
            ],
            [
              "A plan that is already fixed",
              "We'*re going* to Goa on Friday."
            ]
          ],
          note: "Words that often come with it: now, right now, at the moment, today, this week, these days."
        }
      ],
      not: {
        wrong: "Wait, I cook now.",
        right: "Wait, I'm cooking now."
      },
      try: [
        {
          q: "\"My sister is learning to drive.\" What does this tell you?",
          options: [
            "She is in a car at this second.",
            "She has started, and she is still learning.",
            "She can drive well."
          ],
          answer: 1,
          why: "This tense covers these days too, not only this second."
        },
        {
          q: "Which sentence is about right now?",
          options: [
            "The baby is sleeping.",
            "The baby sleeps ten hours a day."
          ],
          answer: 0,
          why: "\"Is sleeping\" is happening now. \"Sleeps ten hours a day\" is what is usual."
        },
        {
          q: "Look at those clouds! It ___ dark.",
          options: [
            "gets",
            "is getting",
            "getting"
          ],
          answer: 1,
          why: "A change that is going on now: is getting."
        }
      ]
    },
    {
      name: "Do I say am, is or are?",
      say: [
        "You always need two parts: *am*, *is* or *are*, and then the verb with *-ing*. In speech, use the short form."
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
              "*am* eating",
              "I'*m* eating."
            ],
            [
              "He",
              "*is* eating",
              "He'*s* eating."
            ],
            [
              "She",
              "*is* eating",
              "She'*s* eating."
            ],
            [
              "It",
              "*is* raining",
              "It'*s* raining."
            ],
            [
              "You",
              "*are* eating",
              "You'*re* eating."
            ],
            [
              "We",
              "*are* eating",
              "We'*re* eating."
            ],
            [
              "They",
              "*are* eating",
              "They'*re* eating."
            ]
          ]
        },
        {
          title: "A name or a thing? Change it to he, she, it or they first",
          cols: [
            "Who",
            "Same as",
            "Example"
          ],
          rows: [
            [
              "My father, Rohan",
              "he",
              "My father *is* sleeping."
            ],
            [
              "The phone, the train",
              "it",
              "The phone *is* ringing."
            ],
            [
              "My parents, the children",
              "they",
              "The children *are* playing."
            ]
          ]
        }
      ],
      not: {
        wrong: "She coming in ten minutes.",
        right: "She is coming in ten minutes."
      },
      try: [
        {
          q: "My parents ___ TV.",
          options: [
            "are watching",
            "is watching",
            "watching"
          ],
          answer: 0,
          why: "\"My parents\" is \"they\", so use \"are\"."
        },
        {
          q: "Hurry up! The bus ___.",
          options: [
            "coming",
            "is coming"
          ],
          answer: 1,
          why: "The -ing word cannot stand alone. \"The bus\" is \"it\", so add \"is\"."
        },
        {
          q: "I ___ for my brother.",
          options: [
            "is waiting",
            "waiting",
            "am waiting"
          ],
          answer: 2,
          why: "After \"I\", always \"am\"."
        }
      ]
    },
    {
      name: "How do I spell the -ing?",
      say: [
        "Most verbs only add -ing. Three groups need a small change."
      ],
      tables: [
        {
          cols: [
            "The verb",
            "What to do",
            "Examples"
          ],
          rows: [
            [
              "Most verbs",
              "add -ing",
              "eat, eat*ing*. play, play*ing*. study, study*ing*."
            ],
            [
              "Ends in a silent e",
              "drop the e",
              "make, mak*ing*. write, writ*ing*. drive, driv*ing*."
            ],
            [
              "Short verb: one vowel + one consonant",
              "double the last letter",
              "sit, sit*ting*. run, run*ning*. stop, stop*ping*."
            ],
            [
              "Ends in -ie",
              "change -ie to y",
              "lie, l*ying*. die, d*ying*. tie, t*ying*."
            ]
          ],
          note: "Never double w, x or y: showing, fixing, playing. A consonant is any letter except a, e, i, o and u."
        }
      ],
      not: {
        wrong: "He is writting a letter.",
        right: "He is writing a letter."
      },
      try: [
        {
          q: "We are ___ dinner. (make)",
          options: [
            "makeing",
            "making",
            "makking"
          ],
          answer: 1,
          why: "\"Make\" ends in a silent e, so drop it: making."
        },
        {
          q: "They are ___ by the window. (sit)",
          options: [
            "sitting",
            "siting"
          ],
          answer: 0,
          why: "A short verb with one vowel and one consonant doubles the last letter."
        },
        {
          q: "The dog is ___ on the sofa. (lie)",
          options: [
            "lieing",
            "lying"
          ],
          answer: 1,
          why: "The ending -ie changes to y: lying."
        }
      ]
    },
    {
      name: "How do I say no? isn't, aren't or I'm not",
      say: [
        "Put *not* after am, is or are. Do not use don't or doesn't with an -ing word."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say",
            "Also right"
          ],
          rows: [
            [
              "I",
              "I'*m not* coming.",
              "(only this one)"
            ],
            [
              "he, she, it",
              "He *isn't* coming.",
              "He'*s not* coming."
            ],
            [
              "you, we, they",
              "They *aren't* coming.",
              "They'*re not* coming."
            ]
          ]
        }
      ],
      not: {
        wrong: "He doesn't coming today.",
        right: "He isn't coming today."
      },
      try: [
        {
          q: "It ___ now. We can go out.",
          options: [
            "doesn't raining",
            "isn't raining",
            "not raining"
          ],
          answer: 1,
          why: "\"It\" takes \"is\", and \"not\" joins it: isn't raining."
        },
        {
          q: "We ___ dinner at home tonight.",
          options: [
            "aren't having",
            "don't having"
          ],
          answer: 0,
          why: "With an -ing word, say no with \"aren't\", not \"don't\"."
        },
        {
          q: "I ___ well today.",
          options: [
            "amn't feeling",
            "isn't feeling",
            "'m not feeling"
          ],
          answer: 2,
          why: "With \"I\" there is only one short way: I'm not."
        }
      ]
    },
    {
      name: "How do I ask a question?",
      say: [
        "Move *am*, *is* or *are* to the front, before the person. For a short answer, use the same word again."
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
              "*Are* you listening?",
              "Yes, I *am*.",
              "No, I'*m not*."
            ],
            [
              "*Is* she coming?",
              "Yes, she *is*.",
              "No, she *isn't*."
            ],
            [
              "*Is* it raining?",
              "Yes, it *is*.",
              "No, it *isn't*."
            ],
            [
              "*Are* they waiting?",
              "Yes, they *are*.",
              "No, they *aren't*."
            ]
          ],
          note: "After \"Yes\", use the full word: \"Yes, I am\", never \"Yes, I'm\"."
        }
      ],
      not: {
        wrong: "Do you coming with us?",
        right: "Are you coming with us?"
      },
      try: [
        {
          q: "___ your son sleeping?",
          options: [
            "Is",
            "Does",
            "Are"
          ],
          answer: 0,
          why: "Your son is \"he\", and \"sleeping\" needs \"is\"."
        },
        {
          q: "\"Are you using this chair?\" \"Yes, I ___.\"",
          options: [
            "'m",
            "am",
            "do"
          ],
          answer: 1,
          why: "A short \"yes\" answer needs the full word: Yes, I am."
        },
        {
          q: "Which question is right?",
          options: [
            "Are you come tonight?",
            "Do you coming tonight?",
            "Are you coming tonight?"
          ],
          answer: 2,
          why: "You need both parts: \"are\" before \"you\", and then the verb with -ing."
        }
      ]
    },
    {
      name: "How do I ask with what, where, why and who?",
      say: [
        "Put the question word first. Then *am*, *is* or *are*, then the person, then the -ing word."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "am, is, are",
            "Who",
            "-ing"
          ],
          rows: [
            [
              "What",
              "*are*",
              "you",
              "doing?"
            ],
            [
              "Where",
              "*are*",
              "they",
              "going?"
            ],
            [
              "Why",
              "*is*",
              "she",
              "crying?"
            ],
            [
              "Who",
              "*is*",
              "he",
              "calling?"
            ],
            [
              "How",
              "*is*",
              "it",
              "going?"
            ]
          ]
        },
        {
          title: "Asking who does the action",
          cols: [
            "Question",
            "What it means"
          ],
          rows: [
            [
              "Who *is* coming?",
              "You ask for the person. \"Who\" stands in the place of the name."
            ],
            [
              "What *is* happening?",
              "You ask for the thing or the event."
            ]
          ]
        }
      ],
      not: {
        wrong: "What you are doing?",
        right: "What are you doing?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Where you are going?",
            "Where are you going?",
            "Where do you going?"
          ],
          answer: 1,
          why: "The question word, then \"are\", then \"you\"."
        },
        {
          q: "Why ___?",
          options: [
            "is the baby crying",
            "the baby is crying"
          ],
          answer: 0,
          why: "\"Is\" comes before the baby, also after \"why\"."
        },
        {
          q: "Who ___ dinner tonight?",
          options: [
            "does cooking",
            "cooking",
            "is cooking"
          ],
          answer: 2,
          why: "\"Who\" is the person who cooks, so \"is cooking\" comes straight after it."
        }
      ]
    },
    {
      name: "Which verbs do not take -ing?",
      say: [
        "Some verbs do not name an action. They say what you know, want, like or own. Do not add -ing to them, even for right now."
      ],
      tables: [
        {
          cols: [
            "What it is about",
            "Verbs",
            "Say"
          ],
          rows: [
            [
              "Your mind",
              "know, understand, believe, remember",
              "I *understand* now."
            ],
            [
              "Wishes and feelings",
              "want, need, like, love, hate",
              "She *needs* your help now."
            ],
            [
              "What you own",
              "have, own, belong",
              "We *have* two cars."
            ]
          ]
        },
        {
          title: "have: is it yours, or are you doing it?",
          cols: [
            "Yours: have",
            "An activity: having"
          ],
          rows: [
            [
              "I *have* a question.",
              "I'*m having* lunch."
            ],
            [
              "She *has* a brother.",
              "She'*s having* a bath."
            ],
            [
              "They *have* a big flat.",
              "They'*re having* a party."
            ]
          ]
        }
      ],
      not: {
        wrong: "I am having two sisters.",
        right: "I have two sisters."
      },
      try: [
        {
          q: "I ___ what you mean.",
          options: [
            "understand",
            "am understanding"
          ],
          answer: 0,
          why: "\"Understand\" is about your mind, so it takes no -ing."
        },
        {
          q: "Can I call you later? We ___ dinner.",
          options: [
            "have",
            "are having"
          ],
          answer: 1,
          why: "Here \"have dinner\" is an activity, and you are in the middle of it."
        },
        {
          q: "___ some water now?",
          options: [
            "Are you wanting",
            "Do you want"
          ],
          answer: 1,
          why: "\"Want\" takes no -ing, so the question needs \"do\"."
        }
      ]
    },
    {
      name: "I work, or I am working?",
      say: [
        "Ask yourself: is it usual, or is it only for now? Usual: I work. Only for now: I am working."
      ],
      tables: [
        {
          cols: [
            "Usual",
            "Now, or only for a short time"
          ],
          rows: [
            [
              "I *take* the bus to work.",
              "Today I'*m taking* a cab."
            ],
            [
              "She *lives* in Pune.",
              "She'*s living* in Delhi for three months."
            ],
            [
              "It *rains* a lot in July.",
              "It'*s raining*. Take an umbrella."
            ],
            [
              "What *do* you *do*? (your job)",
              "What *are* you *doing*? (this minute)"
            ]
          ],
          note: "\"Every day\", \"usually\" and \"on Sundays\" go with the usual form. \"Now\" and \"today\" often go with -ing."
        }
      ],
      not: {
        wrong: "I am going to the office by metro every day.",
        right: "I go to the office by metro every day."
      },
      to: [
        "present"
      ],
      try: [
        {
          q: "My mother usually ___ at six, but today she ___ late.",
          options: [
            "gets up / is sleeping",
            "is getting up / sleeps",
            "gets up / sleeps"
          ],
          answer: 0,
          why: "\"Usually\" is what is usual: gets up. \"Today\" is different: is sleeping."
        },
        {
          q: "The shop ___ at nine every morning.",
          options: [
            "is opening",
            "opens"
          ],
          answer: 1,
          why: "\"Every morning\" is usual, so there is no -ing."
        },
        {
          q: "\"What do you do?\" asks about ___.",
          options: [
            "this minute",
            "your job"
          ],
          answer: 1,
          why: "\"What are you doing?\" asks about this minute."
        }
      ]
    },
    {
      name: "Can I use it for the future?",
      say: [
        "Yes, for a plan that is already fixed: you have booked it, or agreed it with someone. Say the time, or people will think you mean now."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "Fixed already, with a person or a ticket",
              "I'*m meeting* Asha at four."
            ],
            [
              "A question about plans",
              "What *are* you *doing* on Sunday?"
            ],
            [
              "You decide as you speak",
              "It's late. I'*ll take* a cab."
            ],
            [
              "A timetable",
              "The train *leaves* at six tomorrow."
            ]
          ]
        }
      ],
      not: {
        wrong: "We go to a wedding this Saturday.",
        right: "We're going to a wedding this Saturday."
      },
      to: [
        "future"
      ],
      try: [
        {
          q: "\"Are you free tonight?\" \"Sorry, I ___ my cousin at eight.\"",
          options: [
            "meet",
            "'m meeting"
          ],
          answer: 1,
          why: "It is already arranged with your cousin: I'm meeting."
        },
        {
          q: "The phone is ringing. \"OK, ___ it.\"",
          options: [
            "I'll get",
            "I'm getting"
          ],
          answer: 0,
          why: "You decide as you speak, so use \"I'll\"."
        },
        {
          q: "\"She's flying to Dubai on Monday.\" When was this fixed?",
          options: [
            "Before now",
            "As the person speaks"
          ],
          answer: 0,
          why: "This form with a future day means the plan is already made."
        }
      ]
    },
    {
      name: "What if it started in the past?",
      say: [
        "If something started in the past and is still going on, and you say *for* how long or *since* when, use *have been* or *has been* with -ing."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "Only now",
              "I'*m waiting* for the doctor."
            ],
            [
              "From the past until now",
              "I'*ve been waiting* for an hour."
            ],
            [
              "Only now",
              "She'*s learning* Tamil."
            ],
            [
              "From the past until now",
              "She'*s been learning* Tamil since March."
            ]
          ],
          note: "Use \"for\" with a length of time: for two years. Use \"since\" with a starting point: since 2021, since Monday. The verbs in Step 7 take no -ing here either: I have known her for years."
        }
      ],
      not: {
        wrong: "I am living here since 2021.",
        right: "I have been living here since 2021."
      },
      to: [
        "have-been-doing"
      ],
      try: [
        {
          q: "We ___ for you since five.",
          options: [
            "are waiting",
            "have been waiting"
          ],
          answer: 1,
          why: "\"Since five\" starts in the past and reaches now: have been waiting."
        },
        {
          q: "He ___ to his mother right now.",
          options: [
            "is talking",
            "has been talking"
          ],
          answer: 0,
          why: "\"Right now\", with no \"since\" or \"for\": is talking."
        },
        {
          q: "She has been working here ___ two years.",
          options: [
            "since",
            "for"
          ],
          answer: 1,
          why: "\"Two years\" is a length of time, so use \"for\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "On the phone",
      ex: [
        "I'm driving. Can I call you back?",
        "Who's calling, please?",
        "I'm just leaving the house.",
        "Sorry, you're breaking up."
      ]
    },
    {
      name: "At home",
      ex: [
        "What are you cooking?",
        "The kids are doing their homework.",
        "Someone's knocking at the door.",
        "I'm not feeling well."
      ]
    },
    {
      name: "Plans",
      ex: [
        "What are you doing on Sunday?",
        "We're having some friends over tonight.",
        "I'm seeing the dentist at five.",
        "Are you coming with us?"
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm looking into it.",
        "She's working from home today.",
        "Is the printer working?",
        "We're still waiting for the client."
      ]
    }
  ],
  talk: {
    title: "A short talk: a call on Saturday evening",
    lines: [
      [
        "Asha",
        "Hi, Rohan. *Are* you *driving*?"
      ],
      [
        "Rohan",
        "No, I'*m not*. I'*m waiting* for the metro. What'*s happening*?"
      ],
      [
        "Asha",
        "We'*re making* dosas. *Are* you *coming*?"
      ],
      [
        "Rohan",
        "I want to, but my parents *are staying* with me this week."
      ],
      [
        "Asha",
        "Bring them! What *are* they *doing* now?"
      ],
      [
        "Rohan",
        "My father'*s watching* cricket, and my mother'*s cooking*."
      ],
      [
        "Asha",
        "Tell her to stop. We'*re making* enough for ten!"
      ],
      [
        "Rohan",
        "All right. The train'*s coming*. See you soon."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A status update: what you are doing now",
        r: "An action in progress as you speak. It has started and has not finished.",
        ex: [
          "I'm sharing my screen.",
          "The build is running.",
          "We're looking into it."
        ]
      },
      {
        name: "This week, this sprint, these days",
        r: "Something true for a short time, even if not at this second.",
        ex: [
          "I'm working on the payment module this sprint.",
          "We're hiring two testers at the moment.",
          "Farhan is staying with his brother until he finds a flat."
        ]
      },
      {
        name: "A trend: going up, getting better",
        r: "A change that is under way, often with get, grow, go up, go down, improve or become.",
        ex: [
          "The error rate is going up.",
          "Our team is growing fast.",
          "The response time is improving.",
          "It's getting late."
        ]
      },
      {
        name: "A meeting, a trip or leave that is fixed",
        r: "An arrangement that is already made. Say the future time, or the listener hears \"now\".",
        ex: [
          "I'm meeting the client tomorrow.",
          "We are releasing on Friday.",
          "Priya is taking leave next week."
        ]
      },
      {
        name: "Something that happens too often",
        r: "With \"always\" or \"constantly\": it happens very often, more than you expect. Often it shows that you are annoyed.",
        ex: [
          "He is always changing the requirements.",
          "The build is constantly breaking.",
          "She's always helping the new joiners."
        ]
      }
    ],
    words: "now, right now, at the moment, today, this week, this sprint, these days, currently. For an arrangement: tomorrow, on Friday, next week.",
    no: [
      {
        name: "Usual, or always true",
        ex: "The office opens at nine.",
        t: "present"
      },
      {
        name: "What you know, need, want or own",
        ex: "I understand the problem now.",
        t: "present"
      },
      {
        name: "From the past until now, with since or for",
        ex: "I've been working here since 2021.",
        t: "have-been-doing"
      },
      {
        name: "A decision made as you speak",
        ex: "Asha is free at four? Fine, I'll meet her then.",
        t: "future"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "Right now",
        say: "I'm sharing my screen.",
        note: "It has started and has not finished. \"am\", \"is\" or \"are\" must be there: never \"I sharing\".",
        marks: [
          {
            k: "span",
            from: -1,
            to: 1,
            label: "happening now"
          }
        ]
      },
      {
        tab: "These days",
        say: "I'm working on the payment module this week.",
        note: "Going on for a short time, even if not at this very second. The form is the same.",
        marks: [
          {
            k: "span",
            from: -3,
            to: 3,
            label: "this week"
          }
        ]
      },
      {
        tab: "Usual",
        say: "The office opens at nine.",
        note: "What is usual or always true takes the plain verb, not -ing.",
        marks: [
          {
            k: "many",
            from: -4,
            to: 4,
            label: "every day"
          }
        ]
      },
      {
        tab: "Arranged",
        say: "I'm meeting the client tomorrow.",
        note: "Arranged already, with a time: the same form can point to the future.",
        marks: [
          {
            k: "point",
            at: 2,
            label: "tomorrow"
          },
          {
            k: "link",
            from: 0,
            to: 2
          }
        ]
      },
      {
        tab: "Up to now",
        say: "I have been working here for two years.",
        note: "From the past up to now it is \"have been\", not \"am\". Many say \"I am working here since two years\".",
        marks: [
          {
            k: "span",
            from: -3,
            to: 0,
            label: "for two years"
          }
        ]
      }
    ]
  },
  form: [
    [
      "I",
      "am + -ing",
      "I am testing the fix. (I'm)"
    ],
    [
      "he, she, it, one person or thing",
      "is + -ing",
      "Asha is talking to the client. (She's)"
    ],
    [
      "you, we, they",
      "are + -ing",
      "We are moving to a new office. (We're)"
    ],
    [
      "not",
      "am not, isn't, aren't + -ing",
      "It isn't working. I'm not coming today."
    ],
    [
      "question",
      "am, is, are before the person",
      "Are you using this desk? What are you doing?"
    ],
    [
      "short answer",
      "Yes / No + person + am, is, are",
      "\"Are you coming?\" \"Yes, I am.\" \"No, I'm not.\""
    ],
    [
      "an arrangement",
      "am / is / are + -ing + a future time",
      "I'm meeting the client tomorrow."
    ],
    [
      "spelling: a silent e",
      "drop the e",
      "write, writing; change, changing"
    ],
    [
      "spelling: a short, strong ending",
      "double the last letter",
      "run, running; commit, committing; debug, debugging"
    ]
  ],
  rules: [
    {
      r: "With \"always\" or \"constantly\", this tense says that something happens too often. It usually shows that you are annoyed.",
      ex: [
        "He is always losing his keys.",
        "You're always changing your mind."
      ],
      more: true
    },
    {
      r: "In longer verbs, double the last letter only when the last part is the strong one: begin, beginning; occur, occurring; commit, committing. Not when it is weak: open, opening; listen, listening. British spelling also doubles a final l: travelling, cancelling.",
      ex: [
        "Prices are beginning to fall.",
        "I am opening a new account.",
        "We are cancelling the trip."
      ],
      more: true
    },
    {
      r: "With feel, look, hope and \"look forward to\", both forms are right and mean the same. In an email, the plain form is a little more formal.",
      ex: [
        "I feel better today. I am feeling better today.",
        "I look forward to your reply. I am looking forward to your reply.",
        "I hope to join by ten. I am hoping to join by ten."
      ],
      more: true
    },
    {
      r: "A few verbs change their meaning with -ing. \"I think\" is your opinion, and \"I'm thinking\" is your mind at work. \"I see\" is \"I understand\", and \"I'm seeing\" is \"I'm meeting\".",
      ex: [
        "I think it's too small. I'm thinking about moving.",
        "I see what you mean. I'm seeing the doctor at five."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Now, or usual?",
      cols: [
        "am + -ing: now, for a short time",
        "the plain form: usual, always"
      ],
      rows: [
        [
          "I'm working from home today.",
          "I work from home on Fridays.",
          "Today only. The standing arrangement."
        ],
        [
          "I'm staying with a friend.",
          "I live in Whitefield.",
          "A short stay. Your home."
        ],
        [
          "The server is responding slowly.",
          "The server responds in 200 milliseconds.",
          "What is happening now. The normal figure."
        ],
        [
          "Who's handling support this week?",
          "Who handles support?",
          "This week's rota. The owner."
        ]
      ],
      tip: "Ask: is it only for now, or is it the normal state? Only for now: am, is or are with -ing. Normal: the plain form."
    },
    {
      title: "An arrangement, or a decision made now?",
      cols: [
        "I'm meeting: arranged",
        "I'll meet: decided now"
      ],
      rows: [
        [
          "I'm meeting Asha at four.",
          "Asha is free at four? Fine, I'll meet her then.",
          "In the calendar already. Decided as you speak."
        ],
        [
          "We're releasing on Friday.",
          "It's not ready. We'll release on Monday.",
          "The agreed plan. A new decision."
        ]
      ],
      tip: "A timetable takes the plain form: \"The call starts at four.\" The topic on the future has the full picture."
    }
  ],
  say: [
    {
      r: "In speech the helper is short: I'm, you're, he's, she's, it's, we're, they're. The full form sounds slow, or as if you insist.",
      ex: [
        "I'm looking into it.",
        "She's joining in five minutes.",
        "We're testing it now."
      ]
    },
    {
      r: "Stress the -ing verb, not the helper. In a question, \"are you\" is quick and weak.",
      ex: [
        "What are you DOing?",
        "Where are they GOing?",
        "I'm TESting the fix."
      ]
    },
    {
      r: "Say -ing with one soft sound in the nose and no hard g at the end: \"WUR-king\". Do not cut it to \"WUR-kin\" either.",
      ex: [
        "working, testing, running",
        "I'm working on it."
      ]
    },
    {
      r: "For \"not\" there are two short ways, and both are right: \"she isn't\" and \"she's not\". With I, only \"I'm not\".",
      ex: [
        "It isn't working.",
        "It's not working.",
        "I'm not coming today."
      ]
    },
    {
      r: "In a short answer the helper is strong and full.",
      ex: [
        "\"Are you coming?\" \"Yes, I AM.\"",
        "\"Is she joining?\" \"Yes, she IS.\"",
        "\"Are we ready?\" \"No, we AREN'T.\""
      ]
    }
  ],
  traps: [
    {
      wrong: "What you are doing this weekend?",
      right: "What are you doing this weekend?",
      note: "In a question, am, is or are comes before the person, also after what, where and why. (Step 6)",
      habit: true
    },
    {
      wrong: "She coming in ten minutes.",
      right: "She is coming in ten minutes.",
      note: "The -ing word needs am, is or are before it. In speech it is short, but it is there: \"She's coming.\" (Step 2)"
    },
    {
      wrong: "I am having two sisters.",
      right: "I have two sisters.",
      note: "What is yours takes \"have\". \"Having\" is right for an activity: having lunch, having a bath. (Step 7)",
      habit: true
    },
    {
      wrong: "Are you knowing her brother?",
      right: "Do you know her brother?",
      note: "\"Know\" takes no -ing, so the question needs \"do\". (Step 7)",
      habit: true
    },
    {
      wrong: "I am working here since two years.",
      right: "I have been working here for two years.",
      note: "From the past until now takes \"have been\". A length of time takes \"for\", not \"since\". (Step 10)",
      habit: true
    },
    {
      wrong: "I am going to the gym every day.",
      right: "I go to the gym every day.",
      note: "For a habit, use the form with no -ing. With -ing, people think it is only for a short time. (Step 8)",
      habit: true
    },
    {
      wrong: "He doesn't coming today.",
      right: "He isn't coming today.",
      note: "With an -ing word, say no with \"isn't\" or \"aren't\". (Step 4)"
    },
    {
      wrong: "My brother is siting outside.",
      right: "My brother is sitting outside.",
      note: "A short verb doubles its last letter: sitting, running, stopping. (Step 3)"
    },
    {
      wrong: "I am staying in Whitefield with my family.",
      right: "I live in Whitefield with my family.",
      note: "In India, \"stay\" often means \"live\". Elsewhere \"I am staying in\" means a hotel or a short visit, so say \"live\" for your home.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Wait a minute. I ___ to my mother.",
      options: [
        "talk",
        "am talking",
        "talking"
      ],
      answer: 1,
      why: "It is happening right now, so: am + -ing."
    },
    {
      t: "fill",
      stage: 2,
      q: "Sorry, I can't talk now. I ___ driving.",
      answers: [
        "am"
      ],
      why: "The -ing form needs a helper. After \"I\" it is \"am\".",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "They waiting for you outside.",
      answers: [
        "They are waiting for you outside.",
        "They have been waiting for you outside.",
        "They were waiting for you outside."
      ],
      why: "The -ing word cannot stand alone. After \"they\" add \"are\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "are",
        "you",
        "using",
        "this",
        "charger"
      ],
      end: "?",
      answers: [
        "Are you using this charger?"
      ],
      why: "In a question, \"are\" comes before \"you\".",
      step: 5
    },
    {
      t: "place",
      stage: 2,
      step: 6,
      words: [
        "Why",
        "the",
        "baby",
        "crying",
        "so",
        "loudly?"
      ],
      gap: 1,
      word: "is",
      options: [
        "is",
        "does",
        "are"
      ],
      why: "The question word comes first, then \"is\", then the person: Why is the baby crying."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "Anita ___ to the gym every Wednesday.",
      options: [
        "goes",
        "is going",
        "going"
      ],
      answer: 0,
      why: "\"Every Wednesday\" is a habit, so no -ing: goes."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "\"Are you free tomorrow at four?\" \"No, ___ the dentist at four.\"",
      options: [
        "I'm seeing",
        "I see",
        "I have seen"
      ],
      answer: 0,
      why: "It is already arranged, with a time: I'm seeing."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "The children are ___ in the park. (run)",
      answers: [
        "running"
      ],
      why: "A short verb like \"run\" doubles its last letter: running."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I am not understanding your question.",
      answers: [
        "I don't understand your question.",
        "I can't understand your question.",
        "I didn't understand your question."
      ],
      why: "\"Understand\" takes no -ing. So \"not\" needs \"don't\"."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Why Rohan is not coming to the party on Saturday?",
      answers: [
        "Why is Rohan not coming to the party on Saturday?",
        "Why isn't Rohan coming to the party on Saturday?"
      ],
      why: "In a question, \"is\" comes before the person, also after \"why\".",
      step: 6
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Usually I am taking the bus, but today I drive.",
      answers: [
        "Usually I take the bus, but today I am driving.",
        "I usually take the bus, but today I am driving.",
        "Usually I take the bus, but I am driving today.",
        "I usually take the bus, but I am driving today."
      ],
      why: "What is usual takes the plain verb: I take. What is only for today takes am + -ing: I am driving.",
      step: 8
    },
    {
      t: "choose",
      stage: 3,
      step: 7,
      q: "We ___ more milk because my cousins ___ with us this week.",
      options: [
        "need / are staying",
        "are needing / are staying",
        "need / stay",
        "are needing / stay"
      ],
      answer: 0,
      why: "\"Need\" takes no -ing. \"This week\" is a short time, so: are staying."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Farhan is living in Delhi this year.\" What do we learn?",
      options: [
        "Delhi has always been his home.",
        "It is for a short time.",
        "He lived there long ago."
      ],
      answer: 1,
      why: "\"Is living\" with \"this year\" shows that it is not for always. For his permanent home we say \"He lives in Delhi\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "\"I'm meeting Asha at four.\" When was this fixed?",
      options: [
        "Before now: it is already arranged.",
        "Just now, as the person talks.",
        "It is not fixed: it is only a hope."
      ],
      answer: 0,
      why: "\"I'm meeting\" with a future time is a plan made earlier. If you decide this second, say \"I'll meet\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"The price of onions is going up.\" What does this mean?",
      options: [
        "It is high, and it always has been.",
        "It is changing: higher than before.",
        "It went up once, some time ago."
      ],
      answer: 1,
      why: "\"Is going up\" shows a change that is happening now."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "I'm washing the car.",
        "I'm reading a good book these days.",
        "I'm flying to Delhi on Monday.",
        "My son is getting taller."
      ],
      right: [
        "at this moment",
        "these days, not this second",
        "a plan for the future",
        "a slow change"
      ],
      why: "One form, four uses. The time words help you: none, \"these days\", and a future day."
    },
    {
      t: "fill",
      stage: 2,
      q: "\"Are you joining the client call?\" \"Yes, I ___.\"",
      answers: [
        "am"
      ],
      why: "A short \"yes\" answer takes the full helper: \"Yes, I am.\" Never \"Yes, I'm.\"",
      step: 5
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Are you knowing the way to the station?",
      answers: [
        "Do you know the way to the station?"
      ],
      why: "\"Know\" takes no -ing. The question then needs \"do\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "She is ___ by the window. (sit)",
      answers: [
        "sitting"
      ],
      why: "\"Sit\" is short, with one vowel and one consonant, so the t doubles: sitting."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "Last year this shirt was too big for my son. Now it is too small. He ___ fast.",
      options: [
        "grows",
        "is growing",
        "grow"
      ],
      answer: 1,
      why: "A change that is happening these days: is growing."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I am living in this flat since January.",
      answers: [
        "I have been living in this flat since January.",
        "I have lived in this flat since January.",
        "Since January I have been living in this flat.",
        "Since January I have lived in this flat."
      ],
      why: "\"Since January\" runs from the past until now, so \"am\" is not enough: have been living."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "He",
        "is",
        "losing",
        "his",
        "keys."
      ],
      gap: 2,
      word: "always",
      why: "\"always\" goes after \"is\". Here it shows that it happens too often."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "what",
        "are",
        "you",
        "working",
        "on",
        "these",
        "days"
      ],
      end: "?",
      answers: [
        "What are you working on these days?"
      ],
      also: [
        "These days what are you working on?"
      ],
      why: "The question word comes first, then \"are\", then \"you\", then the -ing form.",
      step: 6
    },
    {
      t: "dictate",
      stage: 3,
      step: 9,
      say: "We're having dinner with my parents tomorrow.",
      why: "Listen for the short \"we're\". A plan that is fixed takes are + -ing."
    },
    {
      t: "dictate",
      stage: 3,
      say: "What are you working on at the moment?",
      why: "In fast speech \"are you\" is weak, but it is there: question word, then \"are\", then \"you\".",
      step: 6
    },
    {
      t: "say",
      stage: 3,
      step: 4,
      text: "I'm not coming today. I'm taking my son to the doctor."
    },
    {
      t: "build",
      stage: 3,
      step: 4,
      start: "Meera is teaching.",
      steps: [
        {
          add: "my son",
          answers: [
            "Meera is teaching my son."
          ],
          bad: [
            "Meera teaching my son."
          ]
        },
        {
          add: "this week",
          answers: [
            "Meera is teaching my son this week.",
            "This week Meera is teaching my son."
          ],
          bad: [
            "Meera teaching my son this week.",
            "Meera is teach my son this week."
          ]
        },
        {
          add: "isn't",
          answers: [
            "Meera isn't teaching my son this week.",
            "This week Meera isn't teaching my son."
          ],
          bad: [
            "Meera isn't teach my son this week.",
            "Meera doesn't teaching my son this week."
          ]
        },
        {
          add: "why",
          answers: [
            "Why isn't Meera teaching my son this week?",
            "Why is Meera not teaching my son this week?"
          ],
          bad: [
            "Why Meera isn't teaching my son this week?",
            "Why doesn't Meera teaching my son this week?"
          ]
        }
      ],
      why: "\"Is\" never leaves. \"Not\" joins it, and in a question it moves before Meera, also after \"why\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "In the stand-up. Your lead asks: \"What are you on today?\"",
      plain: "Today I work on the login bug and I am needing access to the logs.",
      answers: [
        "Today I'm working on the login bug, and I need access to the logs.",
        "I'm working on the login bug today, and I need access to the logs.",
        "Today I'm fixing the login bug. I need access to the logs."
      ],
      need: [
        {
          label: "Today's work with am + -ing: \"I'm working\"",
          re: "\\b(i am|we are) (still |now |also )?\\w+ing\\b"
        },
        {
          label: "\"need\", with no -ing",
          any: [
            "i need",
            "need access",
            "we need"
          ]
        }
      ],
      avoid: [
        {
          label: "\"need\" names a state: no -ing",
          any: [
            "am needing",
            "needing access",
            "is needing"
          ]
        },
        {
          label: "Today is in progress: \"I'm working\", not \"I work\"",
          any: [
            "today i work",
            "i work on the login bug today"
          ]
        }
      ],
      bad: [
        "Today I work on the login bug and I need access to the logs.",
        "Today I'm working on the login bug and I am needing access to the logs."
      ],
      why: "A status update mixes the two forms: am + -ing for the task in progress, and the plain form for a state such as \"need\".",
      step: 7
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "My father is ___ to the airport. (drive)",
      answers: [
        "driving"
      ],
      why: "Drop the silent e: driving."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My phone doesn't working.",
      answers: [
        "My phone isn't working.",
        "My phone is not working.",
        "My phone doesn't work.",
        "My phone's not working."
      ],
      why: "With -ing, use \"isn't\": it is not working now."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "we",
        "aren't",
        "going",
        "out",
        "tonight"
      ],
      answers: [
        "We aren't going out tonight."
      ],
      also: [
        "Tonight we aren't going out."
      ],
      why: "The person, then \"aren't\", then the -ing word."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Do you waiting for the bus?",
      answers: [
        "Are you waiting for the bus?",
        "Were you waiting for the bus?"
      ],
      why: "A question with an -ing word starts with \"are\", not \"do\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "\"Is it still raining?\" \"No, it ___.\"",
      answers: [
        "isn't",
        "is not",
        "'s not"
      ],
      why: "An \"is\" question gets an \"is\" answer: No, it isn't."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I am drinking two cups of tea every morning.",
      answers: [
        "I drink two cups of tea every morning.",
        "Every morning I drink two cups of tea."
      ],
      why: "\"Every morning\" is a habit: I drink."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Take an umbrella. It ___ outside. (rain)",
      answers: [
        "is raining",
        "'s raining"
      ],
      why: "It is happening now: is raining."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "\"What ___ on Sunday?\" \"Nothing. Shall we meet?\"",
      options: [
        "do you do",
        "are you doing"
      ],
      answer: 1,
      why: "You ask about plans for one Sunday: are you doing. \"What do you do on Sundays?\" asks about every Sunday."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "I've ___ waiting for you for an hour.",
      answers: [
        "been"
      ],
      why: "From the past until now: have been + -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "She is learning Tamil since March.",
      answers: [
        "She has been learning Tamil since March.",
        "She started learning Tamil in March.",
        "Since March she has been learning Tamil."
      ],
      why: "\"Since March\" runs from the past until now: has been learning."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "We have been living in Pune ___ ten years.",
      answers: [
        "for"
      ],
      why: "\"Ten years\" is a length of time: for. With a starting point, say \"since 2016\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your home at this moment, and one plan for this week. Say what you are doing, and what two other people are doing.",
      min: 5,
      checklist: [
        "Every -ing word has am, is or are before it",
        "No -ing on know, need, want, or have for what is yours",
        "The plan has a day or a time"
      ],
      model: "I'm sitting on the balcony, and I'm drinking tea. My wife is talking to her sister on the phone. My son isn't doing his homework: he's watching cricket with my father. It's getting dark, and it's starting to rain. We need some vegetables, so I'm going to the market in ten minutes. On Saturday we're having lunch with my cousins."
    },
    {
      kind: "speak",
      ask: "You are sharing your screen in a call. For 30 seconds, say what you are doing as you do it, and what your team is working on this week.",
      secs: 30,
      checklist: [
        "I said the short forms: I'm, we're, she's",
        "I stressed the -ing verbs, not am, is or are",
        "I kept know, need and have in the plain form"
      ],
      model: "Can everyone see my screen? Good. I'm opening the dashboard now. I'm filtering by last week, and you can see that the error rate is going down. This week we're working on the payment retries. Asha is writing the tests, and I'm fixing the timeout. We have one open question for the client, and we need an answer by Friday."
    }
  ],
  probe: [
    9,
    10,
    21
  ],
  see: [
    "t:present",
    "t:future",
    "t:have-been-doing",
    "t:have-done",
    "l:state-verbs",
    "u:sn-short-forms",
    "u:sp-standup"
  ],
  advPractice: [
    22
  ]
};
