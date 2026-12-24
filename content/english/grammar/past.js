// Grammar topic "past". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "past",
  name: "Past simple tense",
  title: "I worked, I went",
  level: "core",
  needs: [
    "present"
  ],
  hook: "Use the past form for something finished: I called, I went. After did and didn't, use the plain verb: did you go, I didn't go.",
  use: "For what happened yesterday, last week or years ago, for telling a story, and for asking when something happened.",
  glance: {
    cols: [
      "You want to",
      "Most verbs",
      "was, were"
    ],
    rows: [
      [
        "Say it",
        "I *called* her. I *went* home.",
        "I *was* tired. We *were* late."
      ],
      [
        "Say no",
        "I *didn't call*.",
        "I *wasn't* tired. We *weren't* late."
      ],
      [
        "Ask",
        "*Did* you *call*?",
        "*Were* you tired? *Was* she late?"
      ],
      [
        "Answer",
        "Yes, I *did*. No, I *didn't*.",
        "Yes, I *was*. No, I *wasn't*."
      ]
    ]
  },
  steps: [
    {
      name: "When do I use this tense?",
      say: [
        "Use it for something that is *finished*, at a time that is over. Often you say the time: yesterday, last week, in 2020. Sometimes both people already know it."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "One finished action",
              "I *called* the electrician yesterday."
            ],
            [
              "Actions one after another",
              "She *locked* the door, *took* the lift and *left*."
            ],
            [
              "A time in your life that is over",
              "We *lived* in Bhopal for six years."
            ],
            [
              "Something you did again and again, but not now",
              "As a child, I *walked* to school."
            ]
          ],
          note: "Words that often come with it: yesterday, last night, last week, two days ago, in 2020, when I was a child."
        }
      ],
      not: {
        wrong: "I meet my old teacher yesterday.",
        right: "I met my old teacher yesterday."
      },
      try: [
        {
          q: "\"Farhan worked in a bank for ten years.\" Does he work there now?",
          options: [
            "Yes, he is still there.",
            "No, that time is over."
          ],
          answer: 1,
          why: "The past form closes the time. If he were still there, we would say \"has worked\"."
        },
        {
          q: "My grandmother ___ me this ring last year.",
          options: [
            "gave",
            "gives",
            "is giving"
          ],
          answer: 0,
          why: "\"Last year\" is over, so use the past form: gave."
        },
        {
          q: "Which sentence is about something finished?",
          options: [
            "The shop closes at nine.",
            "The shop is closing.",
            "The shop closed at nine."
          ],
          answer: 2,
          why: "\"Closed\" is the past form. \"Closes\" is what is usual, and \"is closing\" is now."
        }
      ]
    },
    {
      name: "How do I make the past form?",
      say: [
        "Most verbs add *-ed*. The form is the *same* for every person: I worked, she worked, they worked.",
        "Many common verbs have a past form of their own, and you add nothing to it. Learn these first."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Past",
            "Verb",
            "Past"
          ],
          rows: [
            [
              "go",
              "*went*",
              "come",
              "*came*"
            ],
            [
              "get",
              "*got*",
              "give",
              "*gave*"
            ],
            [
              "have",
              "*had*",
              "take",
              "*took*"
            ],
            [
              "do",
              "*did*",
              "make",
              "*made*"
            ],
            [
              "see",
              "*saw*",
              "eat",
              "*ate*"
            ],
            [
              "say",
              "*said*",
              "drink",
              "*drank*"
            ],
            [
              "tell",
              "*told*",
              "buy",
              "*bought*"
            ],
            [
              "know",
              "*knew*",
              "pay",
              "*paid*"
            ],
            [
              "think",
              "*thought*",
              "leave",
              "*left*"
            ]
          ],
          note: "Some never change: put, cut, cost, let, hurt, shut. \"It costs a lot\" is now. \"It cost a lot\" is the past."
        }
      ],
      not: {
        wrong: "She goed to the market and buyed fruit.",
        right: "She went to the market and bought fruit."
      },
      to: [
        "verbs3"
      ],
      try: [
        {
          q: "We ___ the last bus home.",
          options: [
            "taked",
            "tooked",
            "took"
          ],
          answer: 2,
          why: "\"Take\" has its own past form, and nothing is added to it: took."
        },
        {
          q: "My mother ___ her keys at the shop on Monday.",
          options: [
            "left",
            "leaved",
            "leave"
          ],
          answer: 0,
          why: "The past of \"leave\" is \"left\"."
        },
        {
          q: "He ___ very hard last year.",
          options: [
            "workeds",
            "worked"
          ],
          answer: 1,
          why: "The past form is the same for he, she and it: there is no -s."
        }
      ]
    },
    {
      name: "How do I spell and say -ed?",
      say: [
        "Most verbs only add -ed. Three groups need a small change. When you speak, -ed is usually one small sound, not an extra part: \"worked\" is said \"workt\"."
      ],
      tables: [
        {
          title: "Spelling",
          cols: [
            "The verb",
            "What to do",
            "Examples"
          ],
          rows: [
            [
              "Most verbs",
              "add -ed",
              "cook, cook*ed*. play, play*ed*. open, open*ed*."
            ],
            [
              "Ends in e",
              "add only -d",
              "like, like*d*. use, use*d*. dance, dance*d*."
            ],
            [
              "Ends in a consonant + y",
              "change y to -ied",
              "cry, cr*ied*. marry, marr*ied*. hurry, hurr*ied*."
            ],
            [
              "Short verb: one vowel + one consonant",
              "double the last letter",
              "stop, stop*ped*. plan, plan*ned*. drop, drop*ped*."
            ]
          ],
          note: "A consonant is any letter except a, e, i, o and u. Never double w, x or y: fixed, showed."
        },
        {
          title: "Sound",
          cols: [
            "-ed sounds like",
            "After",
            "Examples"
          ],
          rows: [
            [
              "t",
              "the sounds p, k, f, s, sh, ch, x",
              "cooked, washed, stopped"
            ],
            [
              "d",
              "most other sounds",
              "called, played, opened"
            ],
            [
              "id (one more beat)",
              "only t and d",
              "wanted, needed, waited"
            ]
          ]
        }
      ],
      not: {
        wrong: "The car stoped near the gate.",
        right: "The car stopped near the gate."
      },
      try: [
        {
          q: "They ___ in 2015. (marry)",
          options: [
            "marryed",
            "marryied",
            "married"
          ],
          answer: 2,
          why: "A consonant + y: marry becomes married."
        },
        {
          q: "Which word has an extra beat at the end?",
          options: [
            "needed",
            "cooked",
            "played"
          ],
          answer: 0,
          why: "Only after the sounds t and d is -ed a beat of its own: need-id."
        },
        {
          q: "We ___ a trip to Kerala. (plan)",
          options: [
            "planed",
            "planned"
          ],
          answer: 1,
          why: "\"Plan\" is short, with one vowel and one consonant, so the n doubles."
        }
      ]
    },
    {
      name: "How do I say no? didn't",
      say: [
        "Put *didn't* before the verb, for every person. Then use the *plain* verb: go, not went. The past is already in \"didn't\"."
      ],
      tables: [
        {
          cols: [
            "Yes",
            "No"
          ],
          rows: [
            [
              "I *slept* well.",
              "I *didn't sleep* well."
            ],
            [
              "She *came* to the party.",
              "She *didn't come* to the party."
            ],
            [
              "They *paid* the rent.",
              "They *didn't pay* the rent."
            ],
            [
              "He *had* lunch.",
              "He *didn't have* lunch."
            ],
            [
              "We *did* the shopping.",
              "We *didn't do* the shopping."
            ]
          ],
          note: "Didn't = did not. In speech, use the short form."
        }
      ],
      not: {
        wrong: "He didn't came home last night.",
        right: "He didn't come home last night."
      },
      try: [
        {
          q: "I ___ the doorbell.",
          options: [
            "didn't heard",
            "didn't hear",
            "don't heard"
          ],
          answer: 1,
          why: "After \"didn't\", always the plain verb: hear."
        },
        {
          q: "The shop ___ any milk yesterday.",
          options: [
            "didn't have",
            "didn't had",
            "hadn't have"
          ],
          answer: 0,
          why: "\"Had\" goes back to \"have\" after \"didn't\"."
        },
        {
          q: "She was hungry because she ___ breakfast.",
          options: [
            "not ate",
            "didn't ate",
            "didn't eat"
          ],
          answer: 2,
          why: "\"Not\" needs \"did\" before it, and then the verb is plain: eat."
        }
      ]
    },
    {
      name: "How do I ask a question? did",
      say: [
        "Put *Did* first, then the person, then the *plain* verb. It is the same for every person. For a short answer, use \"did\" or \"didn't\" again."
      ],
      tables: [
        {
          cols: [
            "Did",
            "Who",
            "Plain verb",
            "Short answer"
          ],
          rows: [
            [
              "*Did*",
              "you",
              "sleep well?",
              "Yes, I *did*."
            ],
            [
              "*Did*",
              "he",
              "pay the bill?",
              "No, he *didn't*."
            ],
            [
              "*Did*",
              "it",
              "rain last night?",
              "Yes, it *did*."
            ],
            [
              "*Did*",
              "the guests",
              "eat?",
              "No, they *didn't*."
            ]
          ]
        }
      ],
      not: {
        wrong: "Did you ate something?",
        right: "Did you eat something?"
      },
      try: [
        {
          q: "___ your train ___ on time?",
          options: [
            "Did / leave",
            "Did / left",
            "Does / left"
          ],
          answer: 0,
          why: "\"Did\" already shows the past, so the verb is plain: leave."
        },
        {
          q: "Which question is right?",
          options: [
            "Did she called you?",
            "Did she call you?",
            "She did call you?"
          ],
          answer: 1,
          why: "\"Did\", then the person, then the plain verb."
        },
        {
          q: "\"Did you find your wallet?\" \"Yes, I ___.\"",
          options: [
            "found",
            "do",
            "did"
          ],
          answer: 2,
          why: "A \"did\" question gets a \"did\" answer."
        }
      ]
    },
    {
      name: "How do I ask with when, where, what and who?",
      say: [
        "Put the question word first. Then *did*, the person and the plain verb.",
        "But if \"who\" or \"what\" does the action, there is *no did*. Use the past form."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "did",
            "Who",
            "Plain verb"
          ],
          rows: [
            [
              "When",
              "*did*",
              "you",
              "arrive?"
            ],
            [
              "Where",
              "*did*",
              "they",
              "go?"
            ],
            [
              "What",
              "*did*",
              "the doctor",
              "say?"
            ],
            [
              "Why",
              "*did*",
              "he",
              "leave?"
            ],
            [
              "How much",
              "*did*",
              "it",
              "cost?"
            ]
          ]
        },
        {
          title: "Asking who or what does the action",
          cols: [
            "Question",
            "Why there is no did"
          ],
          rows: [
            [
              "Who *called*?",
              "\"Who\" is the person who called."
            ],
            [
              "What *happened*?",
              "\"What\" is the thing that happened."
            ],
            [
              "Who *ate* my lunch?",
              "\"Who\" is the person who ate it."
            ]
          ]
        }
      ],
      not: {
        wrong: "Where you went last night?",
        right: "Where did you go last night?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "What time you got up?",
            "What time did you got up?",
            "What time did you get up?"
          ],
          answer: 2,
          why: "The question word, then \"did\", then you, then the plain verb."
        },
        {
          q: "Who ___ the window?",
          options: [
            "opened",
            "did opened",
            "did you open"
          ],
          answer: 0,
          why: "\"Who\" is the person who opened it, so use the past form with no \"did\"."
        },
        {
          q: "How ___ your leg?",
          options: [
            "you hurt",
            "did you hurt"
          ],
          answer: 1,
          why: "\"How\" is the question word, so \"did\" must come before \"you\"."
        }
      ]
    },
    {
      name: "Do I say was or were?",
      say: [
        "*Was* and *were* are the past of am, is and are. Use them for how, who or where someone was. They never take \"did\"."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say it",
            "Say no",
            "Ask"
          ],
          rows: [
            [
              "I",
              "I *was* busy.",
              "I *wasn't* busy.",
              "*Was* I late?"
            ],
            [
              "he, she, it",
              "It *was* cold.",
              "It *wasn't* cold.",
              "*Was* she angry?"
            ],
            [
              "you, we, they",
              "They *were* here.",
              "They *weren't* here.",
              "*Were* you asleep?"
            ]
          ],
          note: "For your birth, say: \"I was born in Nashik in 1990.\""
        },
        {
          title: "With a question word",
          cols: [
            "Question",
            "Answer"
          ],
          rows: [
            [
              "Where *were* you?",
              "I *was* at the dentist."
            ],
            [
              "How *was* the food?",
              "It *was* too spicy."
            ],
            [
              "Why *were* they late?",
              "The road *was* closed."
            ]
          ]
        }
      ],
      not: {
        wrong: "My wife and I was very tired.",
        right: "My wife and I were very tired."
      },
      try: [
        {
          q: "The mangoes ___ sweet.",
          options: [
            "was",
            "were"
          ],
          answer: 1,
          why: "The mangoes are \"they\", so use \"were\"."
        },
        {
          q: "Where ___ your father yesterday evening?",
          options: [
            "was",
            "were",
            "did"
          ],
          answer: 0,
          why: "Your father is \"he\": was. \"Where someone was\" needs no \"did\"."
        },
        {
          q: "I ___ in a small village.",
          options: [
            "born",
            "did born",
            "was born"
          ],
          answer: 2,
          why: "Always \"was born\" or \"were born\": the word \"born\" cannot stand alone."
        }
      ]
    },
    {
      name: "did, or was and were?",
      say: [
        "Look at the next word. With a *verb* in its plain form, use did or didn't. With how, who or where someone was, use was or were. Never use both for one thing."
      ],
      tables: [
        {
          cols: [
            "What comes next",
            "Question",
            "No"
          ],
          rows: [
            [
              "A verb: call, know, agree, happen",
              "*Did* he agree?",
              "He *didn't* agree."
            ],
            [
              "How: ready, angry, ill",
              "*Was* he ill?",
              "He *wasn't* ill."
            ],
            [
              "Who or what: a teacher",
              "*Was* she a teacher?",
              "She *wasn't* a teacher."
            ],
            [
              "Where: at home, there",
              "*Were* they at home?",
              "They *weren't* at home."
            ]
          ],
          note: "\"Happen\" and \"die\" need no \"was\" either: \"What happened?\" \"His dog died.\""
        }
      ],
      not: {
        wrong: "What was happened to your car?",
        right: "What happened to your car?"
      },
      try: [
        {
          q: "___ you angry with me?",
          options: [
            "Did",
            "Were",
            "Was"
          ],
          answer: 1,
          why: "\"Angry\" says how you were. It is not a verb, so use \"were\"."
        },
        {
          q: "___ the children like the film?",
          options: [
            "Were",
            "Was",
            "Did"
          ],
          answer: 2,
          why: "\"Like\" is a verb here, so use \"did\"."
        },
        {
          q: "I ___ his name.",
          options: [
            "didn't know",
            "wasn't know"
          ],
          answer: 0,
          why: "\"Know\" is a verb, so say no with \"didn't\"."
        }
      ]
    },
    {
      name: "Do I say ago, last, in or on?",
      say: [
        "To count back from now, say the length of time and then *ago*: two years ago. With *last* and *yesterday*, use no in, on or at."
      ],
      tables: [
        {
          cols: [
            "Time word",
            "Use it with",
            "Example"
          ],
          rows: [
            [
              "ago",
              "a length of time before it",
              "We met ten years *ago*."
            ],
            [
              "last",
              "night, week, month, year, Sunday",
              "It rained *last* night."
            ],
            [
              "yesterday",
              "morning, afternoon, evening",
              "He rang *yesterday* evening."
            ],
            [
              "in",
              "a month, a year",
              "They moved *in* 2018."
            ],
            [
              "on",
              "a day, a date",
              "She left *on* Tuesday."
            ],
            [
              "at",
              "a clock time",
              "The film began *at* six."
            ],
            [
              "for",
              "how long it lasted",
              "I waited *for* an hour."
            ]
          ],
          note: "The usual phrases are \"last night\" and \"this morning\". Many people in India say \"yesterday night\" and \"today morning\"."
        }
      ],
      not: {
        wrong: "I bought this phone before two years.",
        right: "I bought this phone two years ago."
      },
      to: [
        "in-on-at"
      ],
      try: [
        {
          q: "My uncle visited us ___.",
          options: [
            "in last month",
            "last month",
            "on last month"
          ],
          answer: 1,
          why: "\"Last\" already joins the time to the sentence, so nothing goes before it."
        },
        {
          q: "The parcel came ___.",
          options: [
            "ten minutes ago",
            "before ten minutes",
            "ago ten minutes"
          ],
          answer: 0,
          why: "The length of time first, then \"ago\"."
        },
        {
          q: "We got married ___ 2012.",
          options: [
            "on",
            "at",
            "in"
          ],
          answer: 2,
          why: "A year takes \"in\"."
        }
      ]
    },
    {
      name: "I did, I have done, or I had done?",
      say: [
        "If you say *when*, and that time is over, use the past form alone. Do not add have, has or had."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "Finished, and you say when",
              "I *paid* the bill yesterday."
            ],
            [
              "Done, no time said, and it matters now",
              "I'*ve paid* the bill. Don't worry."
            ],
            [
              "It started before and is still true",
              "I'*ve lived* here for ten years."
            ],
            [
              "Earlier than another past action",
              "When I got there, the bank *had closed*."
            ]
          ],
          note: "\"I had gone to the bank yesterday\" is common in India. Others wait to hear what happened next. \"I went\" is enough."
        }
      ],
      not: {
        wrong: "I have seen that film last night.",
        right: "I saw that film last night."
      },
      to: [
        "have-done",
        "had-done"
      ],
      try: [
        {
          q: "We ___ our tickets on Monday.",
          options: [
            "have booked",
            "booked"
          ],
          answer: 1,
          why: "\"On Monday\" says when, and that day is over: no \"have\"."
        },
        {
          q: "What did you do last Sunday? \"I ___ my grandparents.\"",
          options: [
            "visited",
            "had visited",
            "have visited"
          ],
          answer: 0,
          why: "One finished action at a time that is over needs only the past form."
        },
        {
          q: "Which sentence is right?",
          options: [
            "I have joined the gym in March.",
            "I joined the gym in March."
          ],
          answer: 1,
          why: "\"In March\" is a finished time here, so \"have\" must go."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Who left the lights on?",
        "I forgot to buy milk.",
        "Did you lock the door?",
        "The kids went to bed early."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "Sorry, I missed your call.",
        "Did you get my message?",
        "I was in the shower.",
        "What did he say?"
      ]
    },
    {
      name: "Shops and the doctor",
      ex: [
        "I bought this here last week.",
        "How much did it cost?",
        "The pain started two days ago.",
        "I didn't take the tablet this morning."
      ]
    },
    {
      name: "At work",
      ex: [
        "I sent you the file on Monday.",
        "I was on leave yesterday.",
        "Who approved it?",
        "We didn't finish the meeting on time."
      ]
    }
  ],
  talk: {
    title: "A short talk: Monday morning",
    lines: [
      [
        "Kavita",
        "Hi, Joseph. *How was* your weekend?"
      ],
      [
        "Joseph",
        "Good, thanks. We *went* to Mysuru and *stayed* with my sister."
      ],
      [
        "Kavita",
        "Nice! *Did* you *see* the palace?"
      ],
      [
        "Joseph",
        "No, we *didn't*. It *was* too crowded. What *did* you *do*?"
      ],
      [
        "Kavita",
        "Nothing much. I *slept*, *cooked* and *watched* a film."
      ],
      [
        "Joseph",
        "*Was* it good?"
      ],
      [
        "Kavita",
        "I don't know. I *fell* asleep after ten minutes!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "What happened, at a time that is over",
        r: "Yesterday, last week, in 2022, on Monday, at nine: the time is finished, so this form, never \"have\".",
        ex: [
          "We released version two last week.",
          "I joined this company in 2022.",
          "The client called at nine."
        ]
      },
      {
        name: "Telling what happened, step by step",
        r: "A stand-up report, an incident, an interview story: one finished action after another.",
        ex: [
          "I checked the logs, found the error and called Asha.",
          "I tested it, fixed it and deployed it."
        ]
      },
      {
        name: "A job, a project or a period that is over",
        r: "With \"for\", \"from ... to\" or \"until\": it stopped before now.",
        ex: [
          "I worked at a start-up for three years.",
          "She led the team from 2020 to 2023.",
          "He managed QA until last March."
        ]
      },
      {
        name: "What you did regularly in the past",
        r: "A past habit takes this form too. \"used to\" says the same and adds that things have changed.",
        ex: [
          "In college I went to class by bus every day.",
          "At my last company we released once a month."
        ]
      },
      {
        name: "Asking when something happened",
        r: "\"When\" asks for a finished time, so the question takes \"did\".",
        ex: [
          "When did the outage start?",
          "When did you join?"
        ]
      },
      {
        name: "A softer question or request",
        r: "\"I wanted to ask\" is about now, not about the past. The past form only makes it softer.",
        ex: [
          "I wanted to ask you about the release date.",
          "Did you want me to review it today?"
        ]
      }
    ],
    words: "yesterday, last night, last week, in 2022, on Monday, at nine, two days ago, when I joined.",
    no: [
      {
        name: "No time said, and the result matters now",
        ex: "I've fixed the bug. You can test it now.",
        t: "have-done"
      },
      {
        name: "Still going on today",
        ex: "I've worked here for three years.",
        t: "have-done"
      },
      {
        name: "In progress when something else happened",
        ex: "I was fixing the bug when the client called.",
        t: "past-doing"
      },
      {
        name: "One step back from a past moment",
        ex: "When I reached the bank, it had closed.",
        t: "had-done"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "Finished",
        say: "I completed the task yesterday.",
        note: "A finished time, so the past form with no \"have\". Many say \"I have completed the task yesterday\".",
        marks: [
          {
            k: "point",
            at: -1,
            label: "yesterday"
          }
        ]
      },
      {
        tab: "ago",
        say: "I joined two years ago.",
        note: "\"ago\" counts back from now and stands after the length of time. Never \"before two years\".",
        marks: [
          {
            k: "point",
            at: -3,
            label: "two years ago"
          },
          {
            k: "link",
            from: -3,
            to: 0
          }
        ]
      },
      {
        tab: "In a row",
        say: "I tested it, fixed it and deployed it.",
        note: "Actions one after another: each one takes the past form.",
        marks: [
          {
            k: "point",
            at: -3
          },
          {
            k: "point",
            at: -2,
            label: "one after another"
          },
          {
            k: "point",
            at: -1
          }
        ]
      },
      {
        tab: "A period",
        say: "I worked there for three years.",
        note: "A period that is over: it stops before now. Still there today? Then \"I have worked here for three years\".",
        marks: [
          {
            k: "span",
            from: -4,
            to: -1,
            label: "for three years"
          }
        ]
      },
      {
        tab: "Or \"have\"?",
        say: "I have completed the task.",
        note: "No time is given and the result matters now: \"have\". Add \"yesterday\" and it must be \"I completed\".",
        marks: [
          {
            k: "point",
            at: -1,
            label: "done"
          },
          {
            k: "link",
            from: -1,
            to: 0
          }
        ]
      }
    ]
  },
  form: [
    [
      "most verbs",
      "verb + ed",
      "We tested the fix yesterday."
    ],
    [
      "verbs with their own form",
      "went, sent, took, wrote, made, gave, told, got, saw, found, built",
      "I sent the report on Monday."
    ],
    [
      "spelling",
      "change, changed; stop, stopped; try, tried",
      "We stopped the release and tried again."
    ],
    [
      "not",
      "didn't + plain verb",
      "I didn't see your message."
    ],
    [
      "question",
      "did + person + plain verb",
      "Did you get my email? When did it start?"
    ],
    [
      "who or what is the person",
      "no did; the past form stays",
      "Who changed the config? What happened?"
    ],
    [
      "short answer",
      "Yes / No + person + did, didn't",
      "\"Did it pass?\" \"Yes, it did.\""
    ],
    [
      "I, he, she, it",
      "was",
      "The server was down last night."
    ],
    [
      "you, we, they",
      "were",
      "We were in a meeting."
    ],
    [
      "counting back from now",
      "a length of time + ago",
      "She joined two years ago."
    ],
    [
      "a period that is over",
      "for + a length of time; from ... to ...",
      "I worked there for three years, from 2019 to 2022."
    ]
  ],
  rules: [
    {
      r: "\"I wanted to ask\" and \"Did you want\" can be about now. The past form only makes the question softer and more polite.",
      ex: [
        "I wanted to ask you something.",
        "Did you want some more tea?"
      ],
      more: true
    },
    {
      r: "Say \"did\" strongly before a plain verb when someone thinks that it is not true.",
      ex: [
        "I did lock the door. I remember it.",
        "She did call you. Check your phone."
      ],
      more: true
    },
    {
      r: "In longer verbs, double the last letter only when the last part is the strong one: prefer, preferred. Not when it is weak: visit, visited. British spelling also doubles a final l: travelled.",
      ex: [
        "He admitted his mistake.",
        "We visited my aunt.",
        "They travelled by bus."
      ],
      more: true
    },
    {
      r: "Some verbs have two correct past forms: learned or learnt, burned or burnt, dreamed or dreamt. Americans nearly always use -ed.",
      ex: [
        "I learned to swim at forty.",
        "She burnt the toast."
      ],
      more: true
    },
    {
      r: "After \"it's time\" and \"I wish\", the past form is about now, not about the past.",
      ex: [
        "It's late. It's time we left.",
        "I wish I had a bigger kitchen."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "I did, or I had done?",
      cols: [
        "Past simple: I did",
        "Past perfect: I had done"
      ],
      rows: [
        [
          "I went to the bank yesterday.",
          "When I reached the bank, it had closed.",
          "One past action. The earlier of two."
        ],
        [
          "I joined in 2021.",
          "When I joined, the team had already shipped version one.",
          "A plain fact with its date. A step further back."
        ],
        [
          "I checked the logs and restarted the server.",
          "I restarted the server after I had checked the logs.",
          "Told in order, no \"had\" is needed. \"had\" marks the earlier one."
        ]
      ],
      tip: "Count the past moments. One moment: no \"had\". Two moments, and you step back to the earlier one: \"had\" for that one only."
    }
  ],
  say: [
    {
      r: "After p, k, f, s, sh, ch and x sounds, -ed is only a \"t\". \"worked\" is one beat, not \"work-ed\".",
      ex: [
        "I worked late and fixed it. (WURKT, FIKST)",
        "We pushed the change and checked the logs.",
        "She asked a question."
      ]
    },
    {
      r: "After every other sound except t and d, -ed is only a \"d\". Again no extra beat.",
      ex: [
        "I called the client. (KAWLD)",
        "We deployed it and changed the config.",
        "He joined in March."
      ]
    },
    {
      r: "Only after t and d is -ed a beat of its own: \"id\".",
      ex: [
        "We tested it and updated the ticket. (TES-tid)",
        "It started at two and ended at four.",
        "I needed more time. (NEE-did)"
      ]
    },
    {
      r: "Some past forms are not said as they are spelt: \"said\" is \"SED\", \"read\" is \"RED\", \"heard\" is \"HURD\", \"bought\" is \"BAWT\".",
      ex: [
        "She said it was done.",
        "I read your email last night.",
        "We heard about it on Monday."
      ]
    },
    {
      r: "\"did you\" runs together, and the main verb is strong. In \"didn't\", keep the ending light: \"DID-uhnt\".",
      ex: [
        "Did you CHECK the logs?",
        "When did you JOIN?",
        "I didn't SEE it."
      ]
    }
  ],
  traps: [
    {
      wrong: "I didn't went to the wedding.",
      right: "I didn't go to the wedding.",
      note: "After \"didn't\", always the plain verb. The past is already in \"did\". (Step 4)"
    },
    {
      wrong: "I came to Pune before five years.",
      right: "I came to Pune five years ago.",
      note: "To count back from now, use \"ago\" after the length of time. (Step 9)",
      habit: true
    },
    {
      wrong: "I have called you yesterday.",
      right: "I called you yesterday.",
      note: "A time that is over takes the past form with no \"have\". (Step 10)",
      habit: true
    },
    {
      wrong: "I had gone to the bank yesterday.",
      right: "I went to the bank yesterday.",
      note: "One past action needs no \"had\". Others wait for a second event that never comes. (Step 10)",
      habit: true
    },
    {
      wrong: "When you reached home?",
      right: "When did you reach home?",
      note: "A past question needs \"did\" before the person, also after a question word. (Step 6)",
      habit: true
    },
    {
      wrong: "What was happened to your hand?",
      right: "What happened to your hand?",
      note: "\"Happen\" takes no \"was\". (Step 8)",
      habit: true
    },
    {
      wrong: "We came back yesterday night.",
      right: "We came back last night.",
      note: "The usual phrase is \"last night\". \"Yesterday night\" is easy to understand, but it sounds unusual outside India. (Step 9)",
      habit: true
    },
    {
      wrong: "I born in Lucknow.",
      right: "I was born in Lucknow.",
      note: "The word \"born\" always needs \"was\" or \"were\" before it. (Step 7)"
    },
    {
      wrong: "Who did told you?",
      right: "Who told you?",
      note: "\"Who\" is the person who told you, so there is no \"did\". (Step 6)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "We ___ a new fridge last Friday.",
      options: [
        "buy",
        "bought",
        "have bought"
      ],
      answer: 1,
      why: "\"Last Friday\" is a finished time, so the past form alone: bought."
    },
    {
      t: "fill",
      stage: 2,
      q: "I ___ you the file an hour ago. (send)",
      answers: [
        "sent"
      ],
      why: "\"An hour ago\" is finished. The past of \"send\" is \"sent\".",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      wrong: "She didn't told me about the change.",
      answers: [
        "She didn't tell me about the change."
      ],
      why: "After \"didn't\" the verb is plain: tell, not told.",
      step: 4
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "did",
        "you",
        "see",
        "my",
        "message"
      ],
      end: "?",
      answers: [
        "Did you see my message?"
      ],
      why: "A past question starts with \"did\", then the person, then the plain verb.",
      step: 5
    },
    {
      t: "fill",
      stage: 2,
      q: "Priya and Arjun ___ in Hyderabad last week. (be)",
      answers: [
        "were"
      ],
      why: "Two people means \"they\", so: were.",
      step: 7
    },
    {
      t: "place",
      stage: 2,
      words: [
        "I",
        "spoke",
        "to",
        "her",
        "two",
        "days",
        "and",
        "she",
        "agreed."
      ],
      gap: 6,
      word: "ago",
      options: [
        "ago",
        "before",
        "since"
      ],
      why: "To count back from now, \"ago\" goes after the length of time: two days ago.",
      step: 9
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "When you reached the station?",
      answers: [
        "When did you reach the station?"
      ],
      why: "A past question needs \"did\" before \"you\", and then the plain verb: reach."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Meera ___ me yesterday that the shop was closed.",
      options: [
        "told",
        "telled",
        "tolded"
      ],
      answer: 0,
      why: "\"Tell\" has its own past form, and you add nothing to it: told."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I have met my cousin last week.",
      answers: [
        "I met my cousin last week.",
        "Last week I met my cousin."
      ],
      why: "\"Last week\" is a finished time, so the past form with no \"have\": met."
    },
    {
      t: "fill",
      stage: 3,
      q: "I ___ dinner when the lights went out, so I finished it by candlelight. (cook)",
      answers: [
        "was cooking"
      ],
      why: "The cooking had started and was not finished when the lights went out, so: was + -ing."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Did you went to the doctor before three days?",
      answers: [
        "Did you go to the doctor three days ago?"
      ],
      why: "After \"did\" the verb is plain: go. To count back from now, say \"three days ago\"."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "We was watching TV when the power goes off.",
      answers: [
        "We were watching TV when the power went off.",
        "When the power went off, we were watching TV."
      ],
      why: "After \"we\" it is \"were\". The short event that cut in takes the past form: went off."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"I lived in Chennai for three years.\" Does the speaker live in Chennai now?",
      options: [
        "Yes, for three years so far.",
        "No, that time is over.",
        "We cannot tell from this."
      ],
      answer: 1,
      why: "The past form closes the time. A speaker who is still there says \"I have lived in Chennai for three years\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 10,
      q: "Which sentence tells you that the keys are still missing now?",
      options: [
        "I lost my keys last week.",
        "I have lost my keys."
      ],
      answer: 1,
      why: "\"I have lost\" joins the past to now: the keys are still missing. \"I lost them last week\" is only a past event."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Did your parents enjoy the trip?\" What does the speaker think?",
      options: [
        "The parents are still travelling.",
        "The trip is over.",
        "The trip has not started."
      ],
      answer: 1,
      why: "\"Did ... enjoy\" asks about something finished. If they were still away, we would ask \"Are they enjoying the trip?\""
    },
    {
      t: "match",
      stage: 2,
      step: 3,
      left: [
        "cooked, washed, stopped",
        "called, cleaned, opened",
        "wanted, needed, waited"
      ],
      right: [
        "\"t\", with no extra beat",
        "\"d\", with no extra beat",
        "\"id\", one more beat"
      ],
      why: "Only after t and d is -ed a beat of its own. Everywhere else it is one small sound, joined to the verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Who did broke this glass?",
      answers: [
        "Who broke this glass?",
        "Who has broken this glass?"
      ],
      why: "\"Who\" is the person who broke it, so there is no \"did\", and the verb takes its past form: broke."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "\"Did the guests arrive on time?\" \"No, they ___.\"",
      answers: [
        "didn't",
        "did not"
      ],
      why: "A \"did\" question gets a \"did\" answer: No, they didn't."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My son ___ two plates last night. (break)",
      answers: [
        "broke"
      ],
      why: "\"Break\" has its own past form: broke. \"Broken\" is for after \"have\" or \"was\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "They ___ our flight an hour ago. (cancel)",
      answers: [
        "cancelled",
        "canceled"
      ],
      why: "A finished time, so -ed. British spelling doubles the l: cancelled. American spelling has one: canceled."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "The accident was happened last night.",
      answers: [
        "The accident happened last night.",
        "Last night the accident happened."
      ],
      why: "\"Happen\" takes no \"was\". The accident just happened."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I had gone to the bank yesterday, so I have cash now.",
      answers: [
        "I went to the bank yesterday, so I have cash now.",
        "Yesterday I went to the bank, so I have cash now."
      ],
      why: "One past action with its time takes the past form: went. \"Had\" is for the earlier of two past actions, and here the other half is about now."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "We ___ in a rented flat for two years, and then we bought this house.",
      options: [
        "lived",
        "have lived",
        "live"
      ],
      answer: 0,
      why: "The two years are over, so the past form. \"Have lived\" would mean that you are still there."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "The baby cried a lot ___.",
      options: [
        "last night",
        "at last night",
        "in last night"
      ],
      answer: 0,
      why: "\"Last night\" needs no \"in\" or \"at\" before it."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "what",
        "did",
        "the",
        "doctor",
        "say",
        "about",
        "the",
        "pain"
      ],
      end: "?",
      answers: [
        "What did the doctor say about the pain?"
      ],
      why: "The question word comes first, then \"did\", then the person, then the plain verb."
    },
    {
      t: "dictate",
      stage: 3,
      step: 3,
      say: "I cooked, cleaned and waited for the guests.",
      why: "Three endings to hear: \"cooked\" has \"t\", \"cleaned\" has \"d\", and \"waited\" has \"id\"."
    },
    {
      t: "dictate",
      stage: 3,
      step: 5,
      say: "Did you lock the door before you left?",
      why: "After \"did\" the verb is plain: lock. The second verb has no \"did\" before it, so it takes its past form: left."
    },
    {
      t: "say",
      stage: 3,
      step: 3,
      text: "I washed the car, cleaned the kitchen and invited the neighbours."
    },
    {
      t: "build",
      stage: 3,
      step: 4,
      start: "Rohan called the plumber.",
      steps: [
        {
          add: "on Friday",
          answers: [
            "Rohan called the plumber on Friday.",
            "On Friday Rohan called the plumber."
          ],
          bad: [
            "Rohan has called the plumber on Friday.",
            "Rohan call the plumber on Friday."
          ]
        },
        {
          add: "didn't",
          answers: [
            "Rohan didn't call the plumber on Friday.",
            "On Friday Rohan didn't call the plumber."
          ],
          bad: [
            "Rohan didn't called the plumber on Friday.",
            "Rohan not called the plumber on Friday."
          ]
        },
        {
          add: "why",
          answers: [
            "Why didn't Rohan call the plumber on Friday?",
            "Why did Rohan not call the plumber on Friday?"
          ],
          bad: [
            "Why Rohan didn't call the plumber on Friday?",
            "Why didn't Rohan called the plumber on Friday?"
          ]
        }
      ],
      why: "When \"didn't\" comes in, the verb goes back to plain: call. In a question, \"didn't\" moves before Rohan."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "In an interview: \"Tell me about your last project.\"",
      plain: "I have joined the project in 2022 and I had built the payment module.",
      answers: [
        "I joined the project in 2022 and built the payment module.",
        "I joined the project in 2022, and I built the payment module.",
        "I joined the project in 2022. I built the payment module."
      ],
      need: [
        {
          label: "\"joined\", with the year",
          any: [
            "joined"
          ]
        },
        {
          label: "The past form for what you did: \"built\"",
          any: [
            "built",
            "wrote",
            "designed",
            "developed",
            "owned",
            "led",
            "created",
            "worked on",
            "implemented",
            "delivered",
            "shipped",
            "handled",
            "made",
            "set up",
            "took over",
            "rewrote",
            "tested",
            "maintained"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"have\" with a finished time such as \"in 2022\"",
          any: [
            "have joined",
            "has joined"
          ]
        },
        {
          label: "No \"had\" for one plain past action",
          any: [
            "i had joined",
            "i had built"
          ]
        }
      ],
      bad: [
        "I have joined the project in 2022 and built the payment module.",
        "I joined the project in 2022 and I had built the payment module."
      ],
      why: "An interview story runs in the past form: I joined, I built. \"have\" cannot take \"in 2022\", and \"had\" is only for a step further back.",
      step: 10
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "We buyed a sofa and two chairs on Sunday.",
      answers: [
        "We bought a sofa and two chairs on Sunday.",
        "On Sunday we bought a sofa and two chairs."
      ],
      why: "\"Buy\" does not take -ed. Its past form is \"bought\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "The film was so sad that we all ___ at the end. (cry)",
      answers: [
        "cried"
      ],
      why: "One finished action. A consonant + y becomes -ied: cried."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "He ___ his phone in the lift this morning. (drop)",
      answers: [
        "dropped"
      ],
      why: "\"Drop\" is short, with one vowel and one consonant, so the p doubles: dropped."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "I didn't saw you at the wedding.",
      answers: [
        "I didn't see you at the wedding."
      ],
      why: "After \"didn't\" the verb is plain: see."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "we",
        "didn't",
        "have",
        "any",
        "rice",
        "at",
        "home"
      ],
      answers: [
        "We didn't have any rice at home."
      ],
      also: [
        "At home we didn't have any rice."
      ],
      why: "\"Didn't\" goes before the plain verb: didn't have."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "He looked for his keys, but he didn't ___ them. (find)",
      answers: [
        "find"
      ],
      why: "After \"didn't\", the plain verb: find, not found."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "What ___ at the party last night? (happen)",
      answers: [
        "happened",
        "was happening"
      ],
      why: "\"What\" is the thing that happened, so there is no \"did\". Use the past form."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "I ___ at home all day yesterday. (be)",
      answers: [
        "was"
      ],
      why: "After \"I\", the past of \"am\" is \"was\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "My parents was not at home on Sunday.",
      answers: [
        "My parents weren't at home on Sunday.",
        "On Sunday my parents weren't at home."
      ],
      why: "\"My parents\" is \"they\", so: were not, or weren't."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "why",
        "were",
        "you",
        "late",
        "for",
        "school"
      ],
      end: "?",
      answers: [
        "Why were you late for school?"
      ],
      why: "The question word, then \"were\", then the person. \"Late\" is not a verb, so there is no \"did\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Did you were at the party last night?",
      answers: [
        "Were you at the party last night?",
        "Last night were you at the party?"
      ],
      why: "\"At the party\" says where you were, so use \"were\" with no \"did\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "___ you tired after the long drive?",
      options: [
        "Did",
        "Were",
        "Was"
      ],
      answer: 1,
      why: "\"Tired\" says how you were. It is not a verb here, so use \"were\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I wasn't slept well last night.",
      answers: [
        "I didn't sleep well last night.",
        "I wasn't sleeping well last night.",
        "Last night I didn't sleep well."
      ],
      why: "\"Sleep\" is a verb, so say no with \"didn't\" and the plain form."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I started this job before six months.",
      answers: [
        "I started this job six months ago.",
        "Six months ago I started this job."
      ],
      why: "Count back from now with \"ago\", after the length of time."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "My parents moved to Jaipur ___ 2009. (in, on or at?)",
      answers: [
        "in"
      ],
      why: "A year takes \"in\": in 2009."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "My sister was born ___ a Monday. (in, on or at?)",
      answers: [
        "on"
      ],
      why: "A day takes \"on\": on a Monday, on Friday."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write six sentences about last weekend. Say what you did, in order, where you were, and one thing you did not do.",
      min: 6,
      checklist: [
        "Each finished action has the past form, with no \"have\" or \"had\"",
        "One \"didn't\" with a plain verb after it",
        "At least two times: on Saturday, at six, last night"
      ],
      model: "On Saturday morning I took my son to his swimming class. I was tired, so I had a coffee and read the paper there. In the evening my parents came for dinner, and I made fish curry. They liked it, but my son didn't eat much. On Sunday it rained all day, and we were at home. We watched an old film and went to bed at ten."
    },
    {
      kind: "speak",
      ask: "Tell an interviewer about your last job in 40 seconds: when you joined, what you built, one problem you solved, and when you left.",
      secs: 40,
      checklist: [
        "I said \"joined\", \"built\" and \"left\" with a year or \"ago\", and no \"have\"",
        "I said -ed as \"t\" or \"d\" with no extra beat: worked, joined",
        "I used \"had\" only if I stepped back to an earlier moment"
      ],
      model: "I joined Finley in 2021 as a backend developer. In the first year I built the invoice service and moved it to the cloud. Last year our reports became very slow, so I looked at the queries and found two missing indexes. That fixed it: the reports loaded in two seconds. I led a team of three from January, and I left the company two months ago to work on a bigger system."
    }
  ],
  probe: [
    3,
    9,
    11
  ],
  see: [
    "t:verbs3",
    "t:have-done",
    "t:past-doing",
    "t:had-done",
    "t:used-to",
    "t:ask",
    "l:irregular-verbs",
    "l:endings-s-ed",
    "u:sn-ending-ed",
    "u:sp-tell-story"
  ],
  advPractice: [
    10,
    12
  ]
};
