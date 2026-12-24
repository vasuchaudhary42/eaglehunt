// Grammar topic "tenses". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "tenses",
  name: "Tenses: the full chart",
  title: "Which tense? All 12 on one page",
  level: "core",
  hook: "Ask: when is it, is it finished, and does it reach now? Five tenses do most of the work. Learn those first.",
  use: "To choose the right form of the verb for what you mean. Start from the meaning, and then take the form.",
  glance: {
    cols: [
      "What you mean",
      "Say"
    ],
    rows: [
      [
        "Usual, or always true",
        "I *cook* every day."
      ],
      [
        "Happening now, or only these days",
        "I'*m cooking* now."
      ],
      [
        "Finished, and you say when",
        "I *cooked* yesterday."
      ],
      [
        "Done before now, and it matters now",
        "I'*ve cooked*. Come and eat."
      ],
      [
        "From the past until now",
        "I'*ve been cooking* since four."
      ],
      [
        "Later: you decide now",
        "I'*ll cook* tonight."
      ],
      [
        "Later: already planned",
        "I'*m going to cook* on Sunday."
      ],
      [
        "In the middle of it, at a past moment",
        "I *was cooking* when you rang."
      ],
      [
        "Before another past moment",
        "I *had cooked* before they came."
      ]
    ]
  },
  steps: [
    {
      name: "How do I choose a tense?",
      say: [
        "A tense is the form of the verb that shows *time*. Before you speak, ask yourself three small questions. The answers choose the form for you."
      ],
      tables: [
        {
          cols: [
            "Ask yourself",
            "If yes",
            "Example"
          ],
          rows: [
            [
              "Is it usual, or always true?",
              "plain form",
              "Meera *sings* well."
            ],
            [
              "Is it happening now?",
              "am, is, are + -ing",
              "Meera *is singing*."
            ],
            [
              "Is it finished, at a past time?",
              "past form",
              "Meera *sang* last night."
            ],
            [
              "Did it happen before now, and does it matter now?",
              "have, has + third form",
              "Meera *has sung* already, so you missed it."
            ],
            [
              "Is it still to come?",
              "will, or going to",
              "Meera *will sing* tomorrow."
            ]
          ],
          note: "The third form is the last of three: sing, sang, sung. For most verbs it is the same as the past form: cooked."
        }
      ],
      tip: "Think about the time first, and the verb second. A listener who hears the wrong form hears the wrong time.",
      try: [
        {
          q: "\"My uncle sold his shop.\" What does the form tell you?",
          options: [
            "He is selling it now.",
            "It is finished.",
            "He plans to sell it."
          ],
          answer: 1,
          why: "\"Sold\" is the past form, so the sale is over."
        },
        {
          q: "You are in the middle of dinner. What do you say?",
          options: [
            "I'm eating.",
            "I eat.",
            "I ate."
          ],
          answer: 0,
          why: "It is happening now, so use am + -ing."
        },
        {
          q: "Which sentence is about something still to come?",
          options: [
            "She drove to Agra.",
            "She drives to Agra.",
            "She'll drive to Agra."
          ],
          answer: 2,
          why: "\"'ll\" is the short form of \"will\", for later."
        }
      ]
    },
    {
      name: "Which five tenses do I need most?",
      say: [
        "These five do most of the work every day. Learn how to *build* each one. After he, she and it, watch the small words: *is*, *has* and *-s*."
      ],
      tables: [
        {
          title: "The five",
          cols: [
            "Tense",
            "I",
            "he, she, it"
          ],
          rows: [
            [
              "Present simple",
              "I *eat*",
              "she *eats*"
            ],
            [
              "Present continuous",
              "I *am eating*",
              "she *is eating*"
            ],
            [
              "Past simple",
              "I *ate*",
              "she *ate*"
            ],
            [
              "Present perfect",
              "I *have eaten*",
              "she *has eaten*"
            ],
            [
              "Future with will",
              "I *will eat*",
              "she *will eat*"
            ]
          ]
        },
        {
          title: "All 12, to look up when you need one",
          cols: [
            "Shape",
            "Past",
            "Present",
            "Future"
          ],
          rows: [
            [
              "Simple",
              "I *ate*",
              "I *eat*",
              "I *will eat*"
            ],
            [
              "Continuous",
              "I was eating",
              "I *am eating*",
              "I will be eating"
            ],
            [
              "Perfect",
              "I had eaten",
              "I *have eaten*",
              "I will have eaten"
            ],
            [
              "Perfect continuous",
              "I had been eating",
              "I have been eating",
              "I will have been eating"
            ]
          ],
          note: "The marked ones are the five."
        }
      ],
      not: {
        wrong: "She have eaten her lunch.",
        right: "She has eaten her lunch."
      },
      try: [
        {
          q: "My brother ___ his exam. We are so happy.",
          options: [
            "have passed",
            "has passed",
            "has pass"
          ],
          answer: 1,
          why: "\"My brother\" is \"he\", so \"has\", and then the third form: passed."
        },
        {
          q: "Which one is the present continuous?",
          options: [
            "They walk.",
            "They walked.",
            "They are walking."
          ],
          answer: 2,
          why: "\"Continuous\" always has a form of \"be\" and a word with -ing."
        },
        {
          q: "Tomorrow my mother ___ us some sweets.",
          options: [
            "will send",
            "will sends",
            "will sending"
          ],
          answer: 0,
          why: "After \"will\", the verb is plain for every person."
        }
      ]
    },
    {
      name: "How do I say no and ask in each tense?",
      say: [
        "Every tense has a small *helper* word. To say no, put *not* after it. To ask, put it *before* the person. In two tenses you must bring the helper in: do, does or did."
      ],
      tables: [
        {
          cols: [
            "Helper",
            "No",
            "Question"
          ],
          rows: [
            [
              "do, does",
              "He *doesn't* smoke.",
              "*Does* he smoke?"
            ],
            [
              "am, is, are",
              "He *isn't* sleeping.",
              "*Is* he sleeping?"
            ],
            [
              "did",
              "He *didn't* pay.",
              "*Did* he pay?"
            ],
            [
              "have, has",
              "He *hasn't* left.",
              "*Has* he left?"
            ],
            [
              "will",
              "He *won't* mind.",
              "*Will* he mind?"
            ]
          ],
          note: "Won't = will not. A question word goes before the helper: Where has he gone? What did he pay?"
        }
      ],
      not: {
        wrong: "Why you have come so early?",
        right: "Why have you come so early?"
      },
      to: [
        "ask",
        "not"
      ],
      try: [
        {
          q: "___ you finished your homework?",
          options: [
            "Have",
            "Do",
            "Are"
          ],
          answer: 0,
          why: "\"Finished\" here is the third form, and its helper is \"have\"."
        },
        {
          q: "The baby ___ like carrots.",
          options: [
            "isn't",
            "hasn't",
            "doesn't"
          ],
          answer: 2,
          why: "\"Like\" is a plain verb, so the helper is \"doesn't\"."
        },
        {
          q: "Which question is right?",
          options: [
            "When your sister will arrive?",
            "When will your sister arrive?"
          ],
          answer: 1,
          why: "The question word, then the helper \"will\", then the person."
        }
      ]
    },
    {
      name: "Usual or now: I cook, or I am cooking?",
      say: [
        "Use the *plain* form for what is usual. Use *am, is or are + -ing* for now, or only for these days. Verbs such as know, want, need and have (for what is yours) take no -ing."
      ],
      tables: [
        {
          cols: [
            "Usual, or always true",
            "Now, or only these days"
          ],
          rows: [
            [
              "He *drives* to work.",
              "He'*s driving*. Don't call him."
            ],
            [
              "It *snows* here in January.",
              "Look! It'*s snowing*."
            ],
            [
              "We *buy* fish on Fridays.",
              "We'*re buying* less meat this month."
            ]
          ]
        },
        {
          title: "No -ing, even for now",
          cols: [
            "Verb",
            "Say"
          ],
          rows: [
            [
              "know",
              "I *know* the answer now."
            ],
            [
              "want",
              "She *wants* a glass of water."
            ],
            [
              "have (it is yours)",
              "They *have* two dogs."
            ]
          ]
        }
      ],
      not: {
        wrong: "I am having a red scooter.",
        right: "I have a red scooter."
      },
      to: [
        "present",
        "doing"
      ],
      try: [
        {
          q: "My grandfather ___ the newspaper every morning.",
          options: [
            "is reading",
            "reads",
            "has read"
          ],
          answer: 1,
          why: "\"Every morning\" is what is usual, so there is no -ing."
        },
        {
          q: "Shh! The children ___.",
          options: [
            "are sleeping",
            "sleep",
            "slept"
          ],
          answer: 0,
          why: "\"Shh!\" shows that it is happening now."
        },
        {
          q: "We ___ a bigger table now that we are six.",
          options: [
            "are needing",
            "needing",
            "need"
          ],
          answer: 2,
          why: "\"Need\" takes no -ing, even with \"now\"."
        }
      ]
    },
    {
      name: "I did, or I have done?",
      say: [
        "Did you say *when* it happened, and is that time over? Use the past form. If you give no time and the result matters *now*, use have or has."
      ],
      tables: [
        {
          cols: [
            "Finished time: past form",
            "No time, matters now: have"
          ],
          rows: [
            [
              "I *broke* my arm in 2015.",
              "I'*ve broken* my arm. I can't drive."
            ],
            [
              "She *went* to Dubai last year.",
              "She'*s gone* to Dubai. She isn't here."
            ],
            [
              "When *did* you *eat*?",
              "*Have* you *eaten*?"
            ],
            [
              "We *lived* there for two years. (not now)",
              "We'*ve lived* here for two years. (still here)"
            ]
          ],
          note: "Americans often use the past form for news too: \"Did you eat yet?\""
        }
      ],
      not: {
        wrong: "I have paid the rent on Monday.",
        right: "I paid the rent on Monday."
      },
      to: [
        "past",
        "have-done"
      ],
      try: [
        {
          q: "We ___ this TV two years ago.",
          options: [
            "bought",
            "have bought",
            "buy"
          ],
          answer: 0,
          why: "\"Two years ago\" is a finished time, so no \"have\"."
        },
        {
          q: "\"Where is your umbrella?\" \"Oh no! I ___ it on the bus. It's still there.\"",
          options: [
            "leave",
            "'ve left"
          ],
          answer: 1,
          why: "It matters now: the umbrella is missing. So use \"have\"."
        },
        {
          q: "Which time words can go with \"I have seen her\"?",
          options: [
            "yesterday",
            "last week",
            "three times this month"
          ],
          answer: 2,
          why: "\"This month\" is not over, so it reaches now. The others are finished times."
        }
      ]
    },
    {
      name: "What do I say with since and for?",
      say: [
        "If it started in the past and still goes on, use *have* or *has*: have been waiting, have been ill, have known. \"Am\" or \"is\" cannot say how long. *Since* takes the start. *For* takes the length."
      ],
      tables: [
        {
          cols: [
            "Only now",
            "From the past until now"
          ],
          rows: [
            [
              "I'*m waiting* for a bus.",
              "I'*ve been waiting* since six."
            ],
            [
              "He'*s ill*.",
              "He'*s been ill* for a week."
            ],
            [
              "She'*s teaching*.",
              "She'*s been teaching* for ten years."
            ],
            [
              "I *know* him.",
              "I'*ve known* him since school."
            ]
          ],
          note: "Know, have and be take no -ing here either: I have known him, I have had this car, I have been ill. With live and work, both are right: I have lived here, I have been living here."
        }
      ],
      not: {
        wrong: "He is ill since Sunday.",
        right: "He has been ill since Sunday."
      },
      to: [
        "have-been-doing"
      ],
      try: [
        {
          q: "They ___ married for twenty years.",
          options: [
            "are",
            "have been"
          ],
          answer: 1,
          why: "\"For twenty years\" starts in the past and reaches now."
        },
        {
          q: "My tooth has been hurting ___ Tuesday.",
          options: [
            "since",
            "for",
            "from"
          ],
          answer: 0,
          why: "\"Tuesday\" is when it started, so use \"since\"."
        },
        {
          q: "I ___ this bag since college.",
          options: [
            "have",
            "am having",
            "have had"
          ],
          answer: 2,
          why: "\"Since college\" reaches now, so use \"have\" + the third form: have had."
        }
      ]
    },
    {
      name: "Two things in the past: which forms?",
      say: [
        "Tell a story in the *past form*, one action after another. Use *was or were + -ing* for what was already going on. Use *had* + third form only for what happened *earlier*."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "One after another",
              "I *opened* the door and *saw* a dog."
            ],
            [
              "Already going on, when something happened",
              "I *was sleeping* when the dog barked."
            ],
            [
              "Earlier than the other past action",
              "The dog *had eaten* the cake before I came in."
            ]
          ],
          note: "With \"after\" or \"before\", the order is clear, so the past form alone is also right: \"The dog ate the cake before I came in.\""
        }
      ],
      not: {
        wrong: "I had woken up late today, so I am in a hurry.",
        right: "I woke up late today, so I am in a hurry."
      },
      to: [
        "past-doing",
        "had-done"
      ],
      try: [
        {
          q: "We ___ cards when the lights went out.",
          options: [
            "were playing",
            "have played",
            "are playing"
          ],
          answer: 0,
          why: "The game was already going on at that past moment."
        },
        {
          q: "I was sad because my best friend ___ the city a week before.",
          options: [
            "has left",
            "had left",
            "leaves"
          ],
          answer: 1,
          why: "The friend left first, and then I was sad: had left."
        },
        {
          q: "He got up, ___ and went out.",
          options: [
            "had dressed",
            "has dressed",
            "got dressed"
          ],
          answer: 2,
          why: "Three actions in order: the past form is enough for each."
        }
      ]
    },
    {
      name: "Which form do I use for the future?",
      say: [
        "English has no single future form. Ask: when was it *decided*? If you decide as you speak, use *will*. If it was decided before, use *going to* or am, is, are + -ing."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "You decide now, you offer, you promise",
              "I'*ll carry* that for you."
            ],
            [
              "You decided before",
              "We'*re going to buy* a scooter."
            ],
            [
              "Arranged, with a time or a person",
              "I'*m seeing* the dentist at five."
            ],
            [
              "You think so",
              "I think she'*ll like* it."
            ],
            [
              "You can see it coming",
              "Careful! You'*re going to drop* it."
            ],
            [
              "A timetable",
              "The film *starts* at nine."
            ]
          ]
        }
      ],
      not: {
        wrong: "Wait, I carry that for you.",
        right: "Wait, I'll carry that for you."
      },
      to: [
        "future"
      ],
      try: [
        {
          q: "\"We have no bread.\" \"OK, I ___ some.\"",
          options: [
            "'ll get",
            "get",
            "got"
          ],
          answer: 0,
          why: "You decide as you speak, so use \"'ll\"."
        },
        {
          q: "We have a plan: we ___ our son to Goa in May.",
          options: [
            "took",
            "are going to take",
            "going to take"
          ],
          answer: 1,
          why: "It was decided before, so use \"going to\", with \"are\" before it."
        },
        {
          q: "Look at that ladder! It ___.",
          options: [
            "falls",
            "has fallen",
            "'s going to fall"
          ],
          answer: 2,
          why: "You can see it coming, so use \"going to\"."
        }
      ]
    },
    {
      name: "What comes after when, if and until?",
      say: [
        "These sentences have two halves. Even for the future, the half with *when, if, until, before, after* or *as soon as* takes the present. *Will* goes only in the other half."
      ],
      tables: [
        {
          cols: [
            "when, if, until ...",
            "The other half"
          ],
          rows: [
            [
              "When Papa *comes*,",
              "we'*ll eat*."
            ],
            [
              "If you *are* tired,",
              "I'*ll drive*."
            ],
            [
              "As soon as I *know*,",
              "I'*ll tell* you."
            ],
            [
              "Until the rain *stops*,",
              "we'*ll wait* here."
            ]
          ],
          note: "You can turn the halves round: \"I'll drive if you are tired.\""
        }
      ],
      not: {
        wrong: "If the shop will be closed, I will come back.",
        right: "If the shop is closed, I will come back."
      },
      to: [
        "time-clauses",
        "if"
      ],
      try: [
        {
          q: "I'll give her the letter when I ___ her.",
          options: [
            "will see",
            "see",
            "saw"
          ],
          answer: 1,
          why: "After \"when\", use the present for the future."
        },
        {
          q: "If you don't hurry now, you ___ the six o'clock train.",
          options: [
            "miss",
            "missed",
            "'ll miss"
          ],
          answer: 2,
          why: "\"If\" takes the present, and the other half takes \"will\"."
        },
        {
          q: "Take these tablets until you ___ better.",
          options: [
            "feel",
            "will feel"
          ],
          answer: 0,
          why: "After \"until\", there is no \"will\"."
        }
      ]
    },
    {
      name: "Which time words go with which tense?",
      say: [
        "The time word is the fastest sign. Find it, and it usually chooses the tense for you. A few, such as \"today\", can go with more than one."
      ],
      tables: [
        {
          cols: [
            "Time words",
            "Tense",
            "Example"
          ],
          rows: [
            [
              "every day, usually, on Sundays",
              "present simple",
              "We usually *eat* at eight."
            ],
            [
              "now, at the moment, these days",
              "present continuous",
              "She'*s resting* at the moment."
            ],
            [
              "yesterday, ago, last week, in 2019",
              "past simple",
              "He *retired* in 2019."
            ],
            [
              "since, so far, yet, already, ever",
              "present perfect",
              "I *haven't met* them yet."
            ],
            [
              "tomorrow, next week, soon",
              "a future form",
              "We'*ll visit* you soon."
            ]
          ],
          note: "American speakers also say \"I already ate\" and \"Did he call yet?\""
        }
      ],
      not: {
        wrong: "My cousin has got married last year.",
        right: "My cousin got married last year."
      },
      try: [
        {
          q: "\"___ you ever ___ a camel?\" \"Yes, twice.\"",
          options: [
            "Are / riding",
            "Have / ridden"
          ],
          answer: 1,
          why: "\"Ever\" means at any time up to now, so use \"have\"."
        },
        {
          q: "The school ___ three weeks ago.",
          options: [
            "closed",
            "has closed",
            "is closing"
          ],
          answer: 0,
          why: "\"Ago\" is always a finished time."
        },
        {
          q: "Which time word fits? \"It has rained only once ___.\"",
          options: [
            "last month",
            "yesterday",
            "so far this month"
          ],
          answer: 2,
          why: "\"Has rained\" reaches now, and so does \"so far this month\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I'm making tea. Do you want some?",
        "Have you eaten?",
        "The gas has run out.",
        "I'll do it after dinner."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "I was in a meeting when you called.",
        "I've just got home.",
        "I'll ring you tomorrow.",
        "What are you doing on Saturday?"
      ]
    },
    {
      name: "At the doctor and in shops",
      ex: [
        "I've had this cough for a week.",
        "It started on Friday.",
        "I bought it here, but it doesn't work.",
        "I'll take the blue one."
      ]
    },
    {
      name: "At work",
      ex: [
        "I work with Meera's team.",
        "I'm working on it now.",
        "I sent it an hour ago.",
        "I haven't heard from them yet."
      ]
    }
  ],
  talk: {
    title: "A short talk: two old friends meet at a station",
    lines: [
      [
        "Farhan",
        "Asha! What *are* you *doing* here?"
      ],
      [
        "Asha",
        "I'*m waiting* for my mother. Her train *comes* at five."
      ],
      [
        "Farhan",
        "I *haven't seen* you for years! Where *do* you *live* now?"
      ],
      [
        "Asha",
        "In Kochi. We *moved* there in 2020, and we'*ve been* very happy. And you?"
      ],
      [
        "Farhan",
        "Still here. I *was going* home when I *saw* you."
      ],
      [
        "Asha",
        "My mother *will be* so happy. *Are* you *doing* anything tonight?"
      ],
      [
        "Farhan",
        "No, I'*m* free."
      ],
      [
        "Asha",
        "Then come for dinner. I'*ll send* you the address."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A habit, a fact or a timetable",
        r: "Present simple: work, works.",
        ex: [
          "I work on payments.",
          "We release every Thursday.",
          "The demo starts at four."
        ]
      },
      {
        name: "In progress now, or only for these days",
        r: "Present continuous: am, is or are with -ing.",
        ex: [
          "I am working on the login bug now.",
          "This week I am working on refunds."
        ]
      },
      {
        name: "Finished, and you say when",
        r: "Past simple: worked, went. A finished time is said, or clear from the story.",
        ex: [
          "I fixed it yesterday.",
          "We released two days ago."
        ]
      },
      {
        name: "Done before now, and it matters now",
        r: "Present perfect: have or has with the third form. No finished time goes with it.",
        ex: [
          "I have fixed it. You can test now.",
          "We have already released twice this month."
        ]
      },
      {
        name: "Started in the past and still true",
        r: "With \"since\" or \"for\": the present perfect. For an action still going on, the present perfect continuous is usual.",
        ex: [
          "I have worked on payments since 2021.",
          "I have been waiting for twenty minutes."
        ]
      },
      {
        name: "What comes next",
        r: "\"will\" for a decision made now, a promise or a guess, and \"going to\" for a plan. The present continuous for an arrangement.",
        ex: [
          "I'll check the logs.",
          "I'm going to learn Go this year.",
          "I'm meeting the client at five."
        ]
      },
      {
        name: "The background of a story, or one step back",
        r: "Past continuous for what was going on at a past moment. Past perfect, \"had\" with the third form, for the earlier of two past actions.",
        ex: [
          "I was fixing it when you called.",
          "When I reached the office, the meeting had started."
        ]
      }
    ],
    words: "every day, usually: present simple. Right now, this week: present continuous. Yesterday, ago, in 2022: past simple. Since, so far, yet: present perfect. Tomorrow, next week: a future form."
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "Every day",
        say: "I test every build.",
        note: "Present simple: a habit or a fact. It is true before now, now and after now.",
        marks: [
          {
            k: "many",
            from: -4,
            to: 4,
            label: "every build"
          }
        ]
      },
      {
        tab: "Now",
        say: "I am testing one now.",
        note: "Present continuous: in progress around now. It has started, and it has not finished.",
        marks: [
          {
            k: "span",
            from: -1,
            to: 1,
            label: "in progress"
          }
        ]
      },
      {
        tab: "Yesterday",
        say: "I tested it yesterday.",
        note: "Past simple: finished at a past time. Nothing ties it to now.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "yesterday"
          }
        ]
      },
      {
        tab: "Done, so",
        say: "I have tested it, so you can merge.",
        note: "Present perfect: done before now, and the result matters now. It never takes \"yesterday\": then use the past simple.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "tested"
          },
          {
            k: "link",
            from: -2,
            to: 0
          }
        ]
      },
      {
        tab: "Tomorrow",
        say: "I will test it tomorrow.",
        note: "Future with \"will\": after now. These five tenses do most of the work in everyday speech.",
        marks: [
          {
            k: "point",
            at: 2,
            label: "tomorrow"
          }
        ]
      }
    ]
  },
  form: [
    [
      "a habit, a fact, a timetable",
      "present simple: work / works",
      "She works on the payments team."
    ],
    [
      "in progress now, or only these days",
      "present continuous: am / is / are working",
      "I am working on the login bug now."
    ],
    [
      "finished, at a stated past time",
      "past simple: worked",
      "I worked late yesterday."
    ],
    [
      "before now, no time given; the result matters now",
      "present perfect: have / has worked",
      "I have worked with this client before."
    ],
    [
      "started in the past, still going on",
      "present perfect continuous: have / has been working",
      "I have been working here since 2021."
    ],
    [
      "a decision made now, a promise, a guess",
      "future with will: will work",
      "I will work on it tomorrow."
    ],
    [
      "a plan already made",
      "going to: am / is / are going to work",
      "I'm going to work on it next sprint."
    ],
    [
      "in progress at a past moment",
      "past continuous: was / were working",
      "I was working when you called."
    ],
    [
      "the earlier of two past actions",
      "past perfect: had worked",
      "I had worked in Pune before I joined this team."
    ],
    [
      "in progress at a future moment",
      "future continuous: will be working",
      "At ten tomorrow I will be working with the client."
    ],
    [
      "finished before a future moment",
      "future perfect: will have worked",
      "By Friday I will have worked 50 hours this week."
    ],
    [
      "going on up to a past moment",
      "past perfect continuous: had been working",
      "I had been working for ten hours when the fix went live."
    ],
    [
      "how long, counted at a future moment",
      "future perfect continuous: will have been working",
      "In March I will have been working here for five years."
    ]
  ],
  rules: [
    {
      r: "Four shapes make the twelve tenses. Simple is a fact or a whole action. Continuous is in progress. Perfect looks back from a point. Perfect continuous says how long, up to a point.",
      ex: [
        "I paint. I am painting.",
        "I have painted the wall. It looks new.",
        "I have been painting all day."
      ],
      more: true
    },
    {
      r: "Keep one time through a story. Start in the past and stay there. Step out only for a reason, such as something that is still true.",
      ex: [
        "We missed the bus, so we took a cab.",
        "We stayed at a small hotel. It is near the lake."
      ],
      not: "We missed the bus, so we take a cab.",
      more: true
    },
    {
      r: "In a lively story among friends, many speakers tell the past in the present. It is fine in talk. Do not mix the two, and do not do it in a report.",
      ex: [
        "So I open the door, and there is a monkey on my sofa!"
      ],
      more: true
    },
    {
      r: "Four tenses are rare. In progress at a future moment: will be doing. Done before a future moment: will have done. How long, up to a past or future moment: had been doing, will have been doing.",
      ex: [
        "This time tomorrow I will be sitting on a beach.",
        "By June we will have paid the whole loan.",
        "We had been driving for five hours when we saw the sea.",
        "In May they will have been living here for ten years."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "One small sound often carries the tense: -s, -ed, \"'ll\" or \"'ve\". Say it, or the listener hears another time.",
      ex: [
        "I call the client. I called the client.",
        "I'll call the client.",
        "I've called the client."
      ]
    },
    {
      r: "In speech the helpers are short: I'm, I've, I'll, I'd, she's, we're. Full forms are for writing, and for stress.",
      ex: [
        "I'm testing it.",
        "I've tested it.",
        "I'll test it.",
        "I'd tested it before the demo."
      ]
    },
    {
      r: "\"'s\" can be \"is\" or \"has\", and \"'d\" can be \"had\" or \"would\". The next word tells you which.",
      ex: [
        "She's testing it. (is)",
        "She's tested it. (has)",
        "I'd tested it. (had)",
        "I'd test it first. (would)"
      ]
    },
    {
      r: "In the middle of a sentence \"been\" is short and weak, like \"bin\", and \"have\" shrinks to \"uhv\".",
      ex: [
        "I've been working on it since Monday.",
        "She has been waiting for an hour."
      ]
    }
  ],
  traps: [
    {
      wrong: "I have met her yesterday.",
      right: "I met her yesterday.",
      note: "\"Yesterday\" is a finished time, so use the past form with no \"have\". (Step 5)",
      habit: true
    },
    {
      wrong: "I am waiting here since one hour.",
      right: "I have been waiting here for an hour.",
      note: "From the past until now takes \"have been\". A length of time takes \"for\". (Step 6)",
      habit: true
    },
    {
      wrong: "I am having a headache since morning.",
      right: "I've had a headache since this morning.",
      note: "\"Since\" needs \"have\", and what you have takes no -ing. (Step 6)",
      habit: true
    },
    {
      wrong: "I will call you when I will reach.",
      right: "I will call you when I get there.",
      note: "After \"when\", use the present. \"Reach\" also needs a place after it: when I reach the hotel. (Step 9)",
      habit: true
    },
    {
      wrong: "I had gone to the temple this morning.",
      right: "I went to the temple this morning.",
      note: "One past action takes the past form. Keep \"had\" for the earlier of two. (Step 7)",
      habit: true
    },
    {
      wrong: "My son is going to school by bus every day.",
      right: "My son goes to school by bus every day.",
      note: "\"Every day\" is usual, so there is no -ing. (Step 4)",
      habit: true
    },
    {
      wrong: "She have two sons.",
      right: "She has two sons.",
      note: "After he, she and it, \"have\" becomes \"has\". (Step 2)"
    },
    {
      wrong: "Yesterday I wake up late, so I took a cab.",
      right: "Yesterday I woke up late, so I took a cab.",
      note: "Stay in the past through the whole story: woke, took. (Step 7)"
    },
    {
      wrong: "I am having five years of experience.",
      right: "I have five years of experience.",
      note: "What is yours takes \"have\" with no -ing. This is often the first line of an interview. (Step 4)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "My family usually ___ dinner at nine.",
      options: [
        "has",
        "is having",
        "has had"
      ],
      answer: 0,
      why: "\"Usually\" shows what is usual, so the present simple: has."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Which tense is \"The water is boiling\"?",
      options: [
        "present simple",
        "present continuous",
        "present perfect"
      ],
      answer: 1,
      why: "\"Is\" + -ing is the present continuous: an action in progress now."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Kavita ___ me a birthday card yesterday. (send)",
      answers: [
        "sent"
      ],
      why: "\"Yesterday\" is a finished time, so the past simple: sent."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "Look, the taxi ___ outside right now.",
      options: [
        "waits",
        "is waiting",
        "has waited"
      ],
      answer: 1,
      why: "\"Right now\" shows an action in progress: is waiting."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "I ___ three cups of tea so far today. (drink)",
      answers: [
        "have drunk",
        "'ve drunk"
      ],
      why: "\"So far today\" reaches now, so use \"have\" + the third form: have drunk."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "she",
        "has",
        "worked",
        "here",
        "since",
        "2019"
      ],
      answers: [
        "She has worked here since 2019.",
        "Since 2019 she has worked here."
      ],
      why: "\"Since 2019\" runs up to now, so the present perfect: has worked. The time goes at the end, or at the start.",
      step: 6
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "Which tense is \"By then, the train had left\"?",
      options: [
        "past simple",
        "past perfect",
        "present perfect"
      ],
      answer: 1,
      why: "\"Had\" + the third form is the past perfect: done before another past moment."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I have finished the book last night.",
      answers: [
        "I finished the book last night.",
        "Last night I finished the book."
      ],
      why: "\"Last night\" is a finished time, so the past simple with no \"have\"."
    },
    {
      t: "place",
      stage: 2,
      step: 6,
      words: [
        "We",
        "been",
        "living",
        "in",
        "this",
        "flat",
        "since",
        "2022."
      ],
      gap: 1,
      word: "have",
      options: [
        "have",
        "are",
        "were"
      ],
      why: "\"Since 2022\" reaches now, so: have been living."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "She is teaching at this school since March.",
      answers: [
        "She has been teaching at this school since March.",
        "She has taught at this school since March.",
        "Since March she has been teaching at this school.",
        "Since March she has taught at this school."
      ],
      why: "\"Is\" cannot say how long with \"since\". From the past until now takes \"has been teaching\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 7,
      q: "When I ___ the clinic yesterday, the doctor ___, so I ___ there again now.",
      options: [
        "reached / had already left / am going",
        "have reached / already left / go",
        "reached / has already left / am going",
        "was reaching / had already left / go"
      ],
      answer: 0,
      why: "\"Yesterday\" takes the past simple. The doctor left earlier, so \"had\". \"Now\" takes am + -ing."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Yesterday I have cleaned the kitchen, and now I am cooking lunch.",
      answers: [
        "Yesterday I cleaned the kitchen, and now I am cooking lunch.",
        "I cleaned the kitchen yesterday, and now I am cooking lunch."
      ],
      why: "\"Yesterday\" is a finished time: cleaned, with no \"have\". \"Now\" is in progress: am cooking."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "I cook dinner.",
        "I'm cooking dinner.",
        "I cooked dinner.",
        "I've cooked dinner."
      ],
      right: [
        "my habit",
        "in progress now",
        "finished, at a past time",
        "done: come and eat"
      ],
      why: "One verb, four meanings. The form alone tells the listener which one you mean."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "Which speaker has left the city?",
      options: [
        "\"I have lived here for five years.\"",
        "\"I lived there for five years.\""
      ],
      answer: 1,
      why: "The past simple closes the time: it is over. \"Have lived\" reaches now: still there."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "Which speaker made the decision before speaking?",
      options: [
        "\"I'll buy some fruit.\"",
        "\"I'm going to buy some fruit.\""
      ],
      answer: 1,
      why: "\"Going to\" shows a plan made earlier. \"I'll\" is a decision made at this moment."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"When I arrived, the film had started.\" Did I see the start of the film?",
      options: [
        "Yes, I saw it start.",
        "No, it began before I came.",
        "We cannot tell from this."
      ],
      answer: 1,
      why: "\"Had started\" puts the start before I arrived."
    },
    {
      t: "match",
      stage: 2,
      step: 10,
      left: [
        "every Sunday, usually",
        "right now, at the moment",
        "yesterday, in 2022, two days ago",
        "since Monday, so far, yet"
      ],
      right: [
        "present simple",
        "present continuous",
        "past simple",
        "present perfect"
      ],
      why: "The time word is the quickest sign. Find it first, and it usually chooses the tense for you."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I am having five years of experience in Java.",
      answers: [
        "I have five years of experience in Java.",
        "I have five years' experience in Java.",
        "I have got five years of experience in Java."
      ],
      why: "What you have is a state, so it stays simple: I have. No -ing.",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I will pay you when I will get my salary.",
      answers: [
        "I will pay you when I get my salary.",
        "When I get my salary, I will pay you.",
        "I will pay you when I have got my salary."
      ],
      why: "After \"when\", the future takes the present: when I get. \"Will\" stays only in the other half."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "By the time the guests came, we ___ the food. (already cook)",
      answers: [
        "had already cooked",
        "'d already cooked"
      ],
      why: "The cooking came before another past moment, so: had already cooked."
    },
    {
      t: "fill",
      stage: 2,
      q: "This time tomorrow I will ___ to Delhi. (fly)",
      answers: [
        "be flying"
      ],
      why: "In progress at a future moment: will be + -ing. It is one of the rare tenses, but this use is common."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "We ___ this car since 2020, and we ___ the tyres last month.",
      options: [
        "have had / changed",
        "are having / have changed",
        "have / changed",
        "have had / have changed"
      ],
      answer: 0,
      why: "\"Since 2020\" reaches now: have had. \"Last month\" is finished: changed."
    },
    {
      t: "choose",
      stage: 3,
      step: 7,
      q: "Yesterday the tap broke, so I ___ a plumber, and he ___ it in ten minutes.",
      options: [
        "called / repaired",
        "call / repairs",
        "called / repairs",
        "was calling / was repairing"
      ],
      answer: 0,
      why: "The story is in the past, so it stays there. Two finished actions take the past simple."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "by",
        "Friday",
        "we",
        "will",
        "have",
        "packed",
        "all",
        "the",
        "boxes"
      ],
      answers: [
        "By Friday we will have packed all the boxes."
      ],
      also: [
        "We will have packed all the boxes by Friday."
      ],
      why: "Done before a future moment: will have + the third form."
    },
    {
      t: "dictate",
      stage: 3,
      step: 6,
      say: "I've been waiting here since nine.",
      why: "Listen for the two small helpers: \"'ve\" and \"been\". With \"since\", they must be there."
    },
    {
      t: "dictate",
      stage: 3,
      step: 9,
      say: "I'll phone you when the bus comes.",
      why: "\"'ll\" is one small sound, and it comes once. After \"when\" the verb is in the present: comes."
    },
    {
      t: "say",
      stage: 3,
      step: 2,
      text: "I moved here in 2021. I teach music. Right now I'm learning the violin."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "In an interview: \"Tell me about your current role.\"",
      plain: "I am working in this company since 2021 and I am having the responsibility of payments.",
      answers: [
        "I've been with this company since 2021, and I'm responsible for payments.",
        "I have worked at this company since 2021, and I own the payments service.",
        "I joined this company in 2021, and I lead the payments team."
      ],
      need: [
        {
          label: "The time up to now with \"have\", or \"joined\" with the year",
          any: [
            "i have been",
            "i have worked",
            "i have led",
            "i have owned",
            "i have handled",
            "i joined"
          ]
        },
        {
          label: "What you do: \"payments\"",
          any: [
            "payments",
            "payment"
          ]
        }
      ],
      avoid: [
        {
          label: "With \"since\": \"have been\", not \"am working\"",
          any: [
            "am working in this company since",
            "am working at this company since",
            "am working here since",
            "am working with this company since",
            "i am working since"
          ]
        },
        {
          label: "A state takes no -ing: not \"am having\"",
          any: [
            "am having",
            "i am owning"
          ]
        }
      ],
      bad: [
        "I am working at this company since 2021 and I handle payments.",
        "I have worked at this company since 2021 and I am having the responsibility of payments."
      ],
      why: "Two tenses in one line. \"Since 2021\" needs \"have\", and what you own or are responsible for is a state, so it stays simple.",
      step: 6
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "In the stand-up. Say what you did yesterday, what you are doing today and what you need.",
      plain: "Yesterday I have fixed the login bug, today I work on the tests, and I am needing access to staging.",
      answers: [
        "Yesterday I fixed the login bug. Today I'm working on the tests, and I need access to staging.",
        "Yesterday I fixed the login bug, today I'm working on the tests, and I need access to staging.",
        "I fixed the login bug yesterday. Today I'm writing the tests, and I need access to staging."
      ],
      need: [
        {
          label: "Yesterday in the past simple: \"fixed\"",
          any: [
            "i fixed",
            "fixed the login bug"
          ]
        },
        {
          label: "Today with am + -ing: \"I'm working\"",
          re: "\\b(i am|we are) (still |now |also )?\\w+ing\\b"
        },
        {
          label: "\"need\", with no -ing",
          any: [
            "i need",
            "need access"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"have\" with yesterday",
          any: [
            "yesterday i have",
            "have fixed the login bug yesterday"
          ]
        },
        {
          label: "\"need\" takes no -ing",
          any: [
            "am needing",
            "needing access"
          ]
        }
      ],
      bad: [
        "Yesterday I have fixed the login bug. Today I am working on the tests, and I need access to staging.",
        "Yesterday I fixed the login bug. Today I work on the tests, and I need access to staging."
      ],
      why: "A stand-up is three tenses in a row: the past simple for yesterday, am + -ing for today, and a simple state for what you need.",
      step: 10
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "Last night the lights go out at two, and by the time I got up, my father has repaired them.",
      answers: [
        "Last night the lights went out at two, and by the time I got up, my father had repaired them.",
        "The lights went out at two last night, and by the time I got up, my father had repaired them."
      ],
      why: "The story is in the past: went out. The repair came before I got up, so it steps back with \"had\"."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "I visit my aunt on Fridays.",
        "I'm talking to my aunt.",
        "I met my aunt in the market.",
        "I'll take my aunt to the bank."
      ],
      right: [
        "again and again",
        "happening now",
        "over",
        "still to come"
      ],
      why: "Ask when it is: usual, now, finished or later. The form gives the answer."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Sorry, I can't talk now. I ___. (drive)",
      answers: [
        "am driving",
        "'m driving"
      ],
      why: "It is happening now, so: am + -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "He have broken his glasses.",
      answers: [
        "He has broken his glasses.",
        "He had broken his glasses."
      ],
      why: "After \"he\", \"have\" becomes \"has\": has broken."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Don't worry, she will ___ you the money tomorrow. (give)",
      answers: [
        "give",
        "be giving"
      ],
      why: "After \"will\", the verb is plain for every person: give."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Have you saw my glasses?",
      answers: [
        "Have you seen my glasses?",
        "Did you see my glasses?"
      ],
      why: "After \"have\" comes the third form: seen. With \"did\", use the plain verb: see."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "You can go out now. It ___ raining any more.",
      answers: [
        "isn't",
        "is not",
        "'s not"
      ],
      why: "\"Raining\" needs \"is\", and \"not\" joins it: isn't raining."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "when",
        "will",
        "your",
        "parents",
        "come",
        "back"
      ],
      end: "?",
      answers: [
        "When will your parents come back?"
      ],
      why: "The question word, then the helper \"will\", then the person, then the plain verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I not like very sweet tea.",
      answers: [
        "I don't like very sweet tea.",
        "I didn't like very sweet tea."
      ],
      why: "\"Not\" needs a helper before it. For \"like\", the helper is \"do\": don't like."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "He is washing his car every Sunday.",
      answers: [
        "He washes his car every Sunday.",
        "Every Sunday he washes his car."
      ],
      why: "\"Every Sunday\" is what is usual, so the present simple: washes."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "We going to paint the house next month.",
      answers: [
        "We are going to paint the house next month.",
        "Next month we are going to paint the house.",
        "We were going to paint the house next month."
      ],
      why: "\"Going to\" needs am, is or are before it."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "\"These bags are so heavy!\" \"Wait, I ___ you.\"",
      options: [
        "'ll help",
        "help",
        "'m helping"
      ],
      answer: 0,
      why: "You decide and offer as you speak, so use \"'ll\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Look at those dark clouds! It ___ going to rain.",
      answers: [
        "is",
        "'s"
      ],
      why: "You can see it coming: is going to rain."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "If it will rain, we will stay at home.",
      answers: [
        "If it rains, we will stay at home.",
        "We will stay at home if it rains."
      ],
      why: "After \"if\", the future takes the present: if it rains."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Please wait here until the doctor ___ you. (call)",
      answers: [
        "calls",
        "has called"
      ],
      why: "After \"until\", use the present, not \"will\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write about your life in six sentences: where you live, how long, one thing you did last week, one thing you are doing these days, one thing you have never done, and one plan.",
      min: 6,
      checklist: [
        "A finished time (last week, in 2021) only with the past form",
        "\"since\" or \"for\" up to now only with \"have\" or \"have been\"",
        "No -ing on have, know, need, want"
      ],
      model: "I live in Nagpur with my wife and two sons. We have lived in this house since 2018. Last week I repaired the kitchen door, and my sons helped me. These days I'm learning to swim, because I need some exercise. I have never seen snow. In December we're going to visit Shimla, and I think the boys will love it."
    },
    {
      kind: "speak",
      ask: "Give a 40-second stand-up update: what you did yesterday, what you are doing today, what you have finished this week, and what is blocked.",
      secs: 40,
      checklist: [
        "Yesterday in the past simple, with no \"have\"",
        "Today with am + -ing, and \"need\" or \"have\" kept simple",
        "I said the small sounds: -ed, I'm, I've, I'll"
      ],
      model: "Yesterday I finished the retry logic and raised the pull request. Rohan reviewed it in the evening and asked for two changes. Today I'm making those changes, and then I'm starting on the timeout bug. So far this week I've closed four tickets. One thing is blocked: I need access to the staging logs, and I've asked Kavita for it. I'll update the ticket as soon as I get it."
    }
  ],
  probe: [
    8,
    10,
    12
  ],
  see: [
    "t:present",
    "t:doing",
    "t:past",
    "t:have-done",
    "t:have-been-doing",
    "t:past-doing",
    "t:had-done",
    "t:future",
    "t:future-more",
    "t:used-to",
    "t:time-clauses",
    "l:irregular-verbs",
    "u:sp-standup"
  ],
  advPractice: [
    21,
    24
  ]
};
