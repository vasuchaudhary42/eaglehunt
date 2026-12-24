// Grammar topic "past-doing". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "past-doing",
  name: "Past continuous tense",
  title: "I was working",
  level: "next",
  needs: [
    "past",
    "doing"
  ],
  hook: "Use was or were + -ing for what was going on at a past moment. Use the past form for what happened: I was sleeping when you called.",
  use: "For what you were in the middle of, for the start of a story, and for a very polite request.",
  glance: {
    cols: [
      "You want to",
      "I, he, she, it",
      "you, we, they"
    ],
    rows: [
      [
        "Say it",
        "I *was* sleep*ing*.",
        "We *were* sleep*ing*."
      ],
      [
        "Say no",
        "I *wasn't* sleeping.",
        "We *weren't* sleeping."
      ],
      [
        "Ask",
        "*Was* she sleeping?",
        "*Were* you sleeping?"
      ],
      [
        "Answer",
        "Yes, she *was*. No, she *wasn't*.",
        "Yes, we *were*. No, we *weren't*."
      ],
      [
        "With a short event",
        "I *was sleeping* when you *called*.",
        "We *were eating* when the bell *rang*."
      ]
    ]
  },
  steps: [
    {
      name: "When do I use this tense?",
      say: [
        "Use it for something you were *in the middle of* at a past moment. It had started before that moment, and it was not finished."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "In the middle of it, at a past time",
              "At eight I *was putting* the baby to bed."
            ],
            [
              "Already going on, when something short happened",
              "I *was locking* the door when the phone rang."
            ],
            [
              "Two things going on together",
              "I *was cooking* while he *was setting* the table."
            ],
            [
              "The start of a story",
              "It *was raining*, and people *were running* to their cars."
            ]
          ],
          note: "Words that often come with it: when, while, at eight, at that time, this time last week."
        }
      ],
      not: {
        wrong: "I was have a bath when you rang.",
        right: "I was having a bath when you rang."
      },
      try: [
        {
          q: "\"At noon I was painting the gate.\" What do we know?",
          options: [
            "The gate was finished at noon.",
            "The painting was going on at noon.",
            "The painting started after noon."
          ],
          answer: 1,
          why: "This tense shows the middle of an action. It does not tell us about the end."
        },
        {
          q: "\"Why didn't you answer?\" \"Sorry, I ___.\"",
          options: [
            "was praying",
            "prayed"
          ],
          answer: 0,
          why: "You were in the middle of it when the call came."
        },
        {
          q: "Which sentence shows two things going on together?",
          options: [
            "She sang, and then he danced.",
            "She was singing while he was dancing."
          ],
          answer: 1,
          why: "\"While\", with -ing in both halves, puts the two actions side by side."
        }
      ]
    },
    {
      name: "Do I say was or were?",
      say: [
        "You always need two parts: *was* or *were*, and then the verb with *-ing*. The spelling of -ing is the same as for \"I am doing\"."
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
              "I",
              "*was*",
              "I *was dreaming*."
            ],
            [
              "He",
              "*was*",
              "He *was shouting*."
            ],
            [
              "She",
              "*was*",
              "She *was packing*."
            ],
            [
              "It",
              "*was*",
              "It *was snowing*."
            ],
            [
              "You",
              "*were*",
              "You *were snoring*."
            ],
            [
              "We",
              "*were*",
              "We *were dancing*."
            ],
            [
              "They",
              "*were*",
              "They *were laughing*."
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
              "Rohan, my aunt, the tap",
              "he, she, it",
              "The tap *was leaking*."
            ],
            [
              "The children, Asha and Rohan",
              "they",
              "The children *were hiding*."
            ]
          ]
        }
      ],
      not: {
        wrong: "You was sleeping when I came in.",
        right: "You were sleeping when I came in."
      },
      to: [
        "doing"
      ],
      try: [
        {
          q: "My neighbours ___ loudly last night.",
          options: [
            "were talking",
            "was talking",
            "talking"
          ],
          answer: 0,
          why: "\"My neighbours\" is \"they\", so use \"were\"."
        },
        {
          q: "The dog ___ under the table.",
          options: [
            "were sitting",
            "sitting",
            "was sitting"
          ],
          answer: 2,
          why: "\"The dog\" is \"it\", so use \"was\". The -ing word cannot stand alone."
        },
        {
          q: "I ___ my keys when the lift came.",
          options: [
            "was look for",
            "was looking for"
          ],
          answer: 1,
          why: "After \"was\", this verb needs -ing."
        }
      ]
    },
    {
      name: "How do I say no? wasn't or weren't",
      say: [
        "Put *not* after was or were. Do not use didn't with an -ing word."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say",
            "Full form"
          ],
          rows: [
            [
              "I, he, she, it",
              "He *wasn't* looking.",
              "He was not looking."
            ],
            [
              "you, we, they",
              "They *weren't* looking.",
              "They were not looking."
            ]
          ],
          note: "In speech, use the short form."
        },
        {
          title: "wasn't doing, or didn't do?",
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "Not in the middle of it, at that moment",
              "I *wasn't driving* when it happened."
            ],
            [
              "It did not happen at all",
              "I *didn't drive* yesterday."
            ]
          ]
        }
      ],
      not: {
        wrong: "I didn't sleeping when you came.",
        right: "I wasn't sleeping when you came."
      },
      try: [
        {
          q: "The fan ___, so the room was hot.",
          options: [
            "didn't working",
            "wasn't working",
            "weren't working"
          ],
          answer: 1,
          why: "\"The fan\" is \"it\", and the -ing word needs \"wasn't\"."
        },
        {
          q: "We ___ about you. We were talking about the film!",
          options: [
            "weren't talking",
            "didn't talking",
            "wasn't talking"
          ],
          answer: 0,
          why: "\"We\" takes \"weren't\", also before an -ing word."
        },
        {
          q: "I had a headache because I ___ any water yesterday.",
          options: [
            "wasn't drink",
            "didn't drink"
          ],
          answer: 1,
          why: "It did not happen at all, so use \"didn't\" and the plain verb."
        }
      ]
    },
    {
      name: "How do I ask a question?",
      say: [
        "Move *was* or *were* to the front, before the person. A question word goes before it. For a short answer, use was or were again."
      ],
      tables: [
        {
          title: "Yes or no",
          cols: [
            "Question",
            "Yes",
            "No"
          ],
          rows: [
            [
              "*Were* you waiting for me?",
              "Yes, I *was*.",
              "No, I *wasn't*."
            ],
            [
              "*Was* he joking?",
              "Yes, he *was*.",
              "No, he *wasn't*."
            ],
            [
              "*Were* they fighting?",
              "Yes, they *were*.",
              "No, they *weren't*."
            ]
          ]
        },
        {
          title: "With a question word",
          cols: [
            "Question word",
            "was, were",
            "Who",
            "-ing"
          ],
          rows: [
            [
              "What",
              "*were*",
              "you",
              "saying?"
            ],
            [
              "Where",
              "*was*",
              "she",
              "going?"
            ],
            [
              "Why",
              "*were*",
              "they",
              "laughing?"
            ],
            [
              "Who",
              "*was*",
              "he",
              "talking to?"
            ]
          ],
          note: "If \"who\" does the action, nothing else comes between: \"Who was singing?\""
        }
      ],
      not: {
        wrong: "Where you were going in the rain?",
        right: "Where were you going in the rain?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Why she was crying?",
            "Why did she crying?",
            "Why was she crying?"
          ],
          answer: 2,
          why: "The question word, then \"was\", then the person, then the -ing word."
        },
        {
          q: "\"Were you looking for this?\" \"Yes, I ___.\"",
          options: [
            "was",
            "were",
            "did"
          ],
          answer: 0,
          why: "The question has \"were you\". The answer is about \"I\", so it takes \"was\"."
        },
        {
          q: "___ the baby sleeping when you left?",
          options: [
            "Did",
            "Was",
            "Were"
          ],
          answer: 1,
          why: "The baby is one person, and \"sleeping\" needs \"was\"."
        }
      ]
    },
    {
      name: "I was doing, or I did?",
      say: [
        "Ask: at that moment, was it in the *middle*, or did it *happen*? In the middle: was or were + -ing. It happened, from start to end: the past form."
      ],
      tables: [
        {
          cols: [
            "In the middle: was + -ing",
            "It happened: past form"
          ],
          rows: [
            [
              "When Papa came home, we *were eating*. (we had started before)",
              "When Papa came home, we *ate*. (he came, and then we started)"
            ],
            [
              "I *was crossing* the road when I fell.",
              "I *crossed* the road and sat down."
            ],
            [
              "Yesterday I *was reading* your book. (maybe not to the end)",
              "Yesterday I *read* your book. (all of it)"
            ]
          ],
          note: "Finished actions one after another always take the past form: I got up, washed and left."
        }
      ],
      not: {
        wrong: "First I was going to the shop, and then I was buying some eggs.",
        right: "First I went to the shop, and then I bought some eggs."
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "I slipped while I ___ down the stairs.",
          options: [
            "came",
            "was coming",
            "am coming"
          ],
          answer: 1,
          why: "Coming down was going on, and the slip happened in the middle of it."
        },
        {
          q: "When the rain started, we ___ the windows at once.",
          options: [
            "closed",
            "were closing"
          ],
          answer: 0,
          why: "The rain made you do it: first the rain, then the windows. Two steps in order."
        },
        {
          q: "She took her bag, said goodbye and ___.",
          options: [
            "was leaving",
            "is leaving",
            "left"
          ],
          answer: 2,
          why: "Three finished actions, one after another: the past form."
        }
      ]
    },
    {
      name: "when, while or during?",
      say: [
        "*When* usually brings in the short event. *While* brings in the longer action. *During* is different: a thing comes after it, not a person and a verb."
      ],
      tables: [
        {
          cols: [
            "Word",
            "What follows",
            "Example"
          ],
          rows: [
            [
              "when",
              "the short event, past form",
              "I was shaving *when* the water stopped."
            ],
            [
              "while",
              "the longer action, was + -ing",
              "*While* I was shaving, the water stopped."
            ],
            [
              "during",
              "a thing: the film, lunch, the night",
              "The water stopped *during* the night."
            ]
          ],
          note: "You can turn the halves round. If the \"when\" or \"while\" half comes first, put a comma after it."
        }
      ],
      not: {
        wrong: "While the lunch, he told us a story.",
        right: "During lunch, he told us a story."
      },
      to: [
        "time-clauses"
      ],
      try: [
        {
          q: "Two people fell asleep ___ the speech.",
          options: [
            "while",
            "during",
            "when"
          ],
          answer: 1,
          why: "\"The speech\" is a thing, with no verb after it, so use \"during\"."
        },
        {
          q: "Someone took my bag ___ I was paying.",
          options: [
            "while",
            "during"
          ],
          answer: 0,
          why: "\"I was paying\" has a person and a verb, so use \"while\"."
        },
        {
          q: "We were having tea when the guests suddenly ___.",
          options: [
            "were arriving",
            "arrive",
            "arrived"
          ],
          answer: 2,
          why: "\"Arrived\" is the short event that came in the middle: past form."
        }
      ]
    },
    {
      name: "Can I use it for old habits or a past job?",
      say: [
        "No. For what you did *again and again*, or for a whole time that is *over*, use the past form. For old habits you can also say *used to*."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "An old habit",
              "We *played* in the street every evening."
            ],
            [
              "An old habit that has stopped",
              "We *used to play* in the street."
            ],
            [
              "A whole time that is over",
              "He *drove* a taxi for five years."
            ],
            [
              "The middle of one moment",
              "He *was driving* a taxi when I first met him."
            ]
          ],
          note: "In India, many people say \"I was going to school by bus\" for a habit. Others hear one trip, and wait for the rest."
        }
      ],
      not: {
        wrong: "Every summer until 2010, we were going to Shimla.",
        right: "Every summer until 2010, we went to Shimla."
      },
      to: [
        "used-to"
      ],
      try: [
        {
          q: "As a boy, he ___ in the river every Sunday.",
          options: [
            "was swimming",
            "swam"
          ],
          answer: 1,
          why: "\"Every Sunday\" is a habit, so use the past form."
        },
        {
          q: "We ___ in Kolkata from 2010 to 2015.",
          options: [
            "lived",
            "were live",
            "are living"
          ],
          answer: 0,
          why: "That whole time is over. It is a plain fact, so use the past form."
        },
        {
          q: "What is right for one moment last night?",
          options: [
            "At ten I used to watch the news.",
            "At ten I was watching the news."
          ],
          answer: 1,
          why: "\"Used to\" is for habits. One moment takes was + -ing."
        }
      ]
    },
    {
      name: "Which verbs do not take -ing?",
      say: [
        "Verbs for what you *know, want, like or own* take no -ing in the past either. Use the past form, and say no with *didn't*."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Say",
            "Say no"
          ],
          rows: [
            [
              "know",
              "I *knew* him well.",
              "I *didn't know* him."
            ],
            [
              "want",
              "She *wanted* a cat.",
              "She *didn't want* a cat."
            ],
            [
              "need",
              "We *needed* help.",
              "We *didn't need* help."
            ],
            [
              "understand",
              "He *understood*.",
              "He *didn't understand*."
            ],
            [
              "have (it was yours)",
              "They *had* a farm.",
              "They *didn't have* a farm."
            ]
          ],
          note: "\"Have\" for an activity can take -ing: \"We were having breakfast.\""
        }
      ],
      not: {
        wrong: "I was not knowing the way.",
        right: "I didn't know the way."
      },
      to: [
        "doing"
      ],
      try: [
        {
          q: "He stopped because he ___ a rest.",
          options: [
            "was needing",
            "needed"
          ],
          answer: 1,
          why: "\"Need\" takes no -ing, so use the past form."
        },
        {
          q: "We ___ dinner when the bell rang.",
          options: [
            "were having",
            "were have"
          ],
          answer: 0,
          why: "Here \"have dinner\" is an activity, so -ing is right."
        },
        {
          q: "My grandfather ___ three cows.",
          options: [
            "was having",
            "were having",
            "had"
          ],
          answer: 2,
          why: "The cows were his. For what someone owns, use \"had\"."
        }
      ]
    },
    {
      name: "What does \"I was wondering if\" mean?",
      say: [
        "It is a very polite way to ask for something *now*. It is not about the past. The past form only makes the request softer."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What you mean"
          ],
          rows: [
            [
              "I *was wondering if* you could move your car.",
              "Please move your car."
            ],
            [
              "I *was hoping to* see the doctor today.",
              "Can I see the doctor today?"
            ],
            [
              "I *was thinking* we could eat out.",
              "Shall we eat out?"
            ]
          ],
          note: "After \"I was wondering if\", use the normal order: \"if you could\", not \"if could you\"."
        }
      ],
      not: {
        wrong: "I was wondering if could you wait for me.",
        right: "I was wondering if you could wait for me."
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "\"I was hoping to pay by card.\" When does the speaker want to pay?",
          options: [
            "Now",
            "Last week"
          ],
          answer: 0,
          why: "The past form is only polite here. The request is about now."
        },
        {
          q: "I was wondering if ___ a table for four.",
          options: [
            "do you have",
            "have you",
            "you have"
          ],
          answer: 2,
          why: "After \"if\", the person comes before the verb, as in a plain sentence."
        },
        {
          q: "You ask a stranger to change seats. Which one is softest?",
          options: [
            "Change seats with me.",
            "I was wondering if you could change seats with me.",
            "Can you change seats with me?"
          ],
          answer: 1,
          why: "\"I was wondering if you could\" leaves the other person free to say no."
        }
      ]
    }
  ],
  daily: [
    {
      name: "On the phone",
      ex: [
        "Sorry, I was driving.",
        "I was just thinking about you!",
        "Were you sleeping?",
        "You were breaking up. Say that again?"
      ]
    },
    {
      name: "At home",
      ex: [
        "What were you two shouting about?",
        "I was cooking, so I didn't hear the bell.",
        "The kids were playing outside.",
        "Who was knocking?"
      ]
    },
    {
      name: "Out and about",
      ex: [
        "It was raining when we landed.",
        "I was waiting at the wrong gate.",
        "I was wondering if this seat is free.",
        "The card machine wasn't working."
      ]
    },
    {
      name: "At work",
      ex: [
        "I was looking at your email when you called.",
        "We were just talking about it.",
        "Sorry, I wasn't listening. Could you repeat that?",
        "I was hoping to leave early today."
      ]
    }
  ],
  talk: {
    title: "A short talk: the missed call",
    lines: [
      [
        "Meera",
        "I called you three times last night! What *were* you *doing*?"
      ],
      [
        "Joseph",
        "Sorry! I *was helping* my father. The kitchen tap *was leaking*."
      ],
      [
        "Meera",
        "Oh no. *Did* you *repair* it?"
      ],
      [
        "Joseph",
        "No. While I *was looking* for the tools, the whole tap *came* off!"
      ],
      [
        "Meera",
        "What *did* you *do*?"
      ],
      [
        "Joseph",
        "I *ran* down and *turned* the water off. My mother *was laughing* the whole time."
      ],
      [
        "Meera",
        "So you *weren't* ignoring me."
      ],
      [
        "Joseph",
        "No! I *was* just very wet."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "What was going on at a past moment",
        r: "The action had started before that moment and had not finished.",
        ex: [
          "At ten I was presenting to the client.",
          "This time last week we were moving to the new office."
        ]
      },
      {
        name: "A longer action that something cut into",
        r: "The longer action takes this form. The short one takes the past simple, usually after \"when\".",
        ex: [
          "I was deploying when the VPN dropped.",
          "We were discussing the budget when Rohan walked in.",
          "While I was driving to work, the client called."
        ]
      },
      {
        name: "Two things going on side by side",
        r: "With \"while\", both actions take this form.",
        ex: [
          "While I was writing the tests, Meera was reviewing the design.",
          "While Asha was presenting, I was taking notes."
        ]
      },
      {
        name: "Setting the scene of a story or a report",
        r: "First the background in this form. Then the events follow in the past simple.",
        ex: [
          "It was Friday evening. We were migrating the database, and traffic was rising.",
          "Then the API went down, and the alerts started."
        ]
      },
      {
        name: "A softer request or idea",
        r: "\"I was wondering if\", \"I was hoping\" and \"I was thinking\" are about now, not about the past. The past form only makes them softer.",
        ex: [
          "I was wondering if you could review my design.",
          "I was hoping to leave early on Friday.",
          "I was thinking we could split the ticket."
        ]
      }
    ],
    words: "when, while, at ten, at that time, this time last week, all morning.",
    no: [
      {
        name: "Finished actions, one after another",
        ex: "I opened the laptop, checked my email and joined the call.",
        t: "past"
      },
      {
        name: "A whole period that is over",
        ex: "I worked at Wipro for three years.",
        t: "past"
      },
      {
        name: "A past habit",
        ex: "I used to work night shifts.",
        t: "used-to"
      },
      {
        name: "A plan that changed",
        ex: "I was going to call you, but the meeting ran over.",
        t: "was-going-to"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "At ten",
        say: "At ten I was presenting to the client.",
        note: "In progress at a past moment: it began before ten and went on after ten. \"was\" or \"were\" with -ing.",
        marks: [
          {
            k: "span",
            from: -3,
            to: -1
          },
          {
            k: "point",
            at: -2,
            label: "at ten"
          }
        ]
      },
      {
        tab: "Cut in",
        say: "I was deploying when the VPN dropped.",
        note: "A short action cuts into the longer one. The short one takes the past simple, usually after \"when\".",
        marks: [
          {
            k: "span",
            from: -3,
            to: -1
          },
          {
            k: "point",
            at: -2,
            label: "the VPN dropped"
          }
        ]
      },
      {
        tab: "One by one",
        say: "When the client called, I opened the ticket.",
        note: "Two past simple verbs: one action, then the next. Nothing was in progress when the call came.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "called"
          },
          {
            k: "point",
            at: -1,
            label: "opened"
          }
        ]
      },
      {
        tab: "Past habit",
        say: "In college I went to class by bus every day.",
        note: "A past habit was repeated, not in progress: past simple or \"used to\". Many say \"I was going by bus\".",
        marks: [
          {
            k: "many",
            from: -4,
            to: -1,
            label: "every day"
          }
        ]
      },
      {
        tab: "For 3 years",
        say: "I worked at Wipro for three years.",
        note: "A whole finished period is a plain fact: the past simple. Many say \"I was working there for three years\".",
        marks: [
          {
            k: "span",
            from: -4,
            to: -1,
            label: "for three years"
          }
        ]
      }
    ]
  },
  form: [
    [
      "I, he, she, it, one person or thing",
      "was + -ing",
      "I was testing the fix at ten."
    ],
    [
      "you, we, they",
      "were + -ing",
      "We were waiting for the client."
    ],
    [
      "not",
      "wasn't / weren't + -ing",
      "The VPN wasn't working last night."
    ],
    [
      "question",
      "was / were before the person",
      "Were you listening? What was he doing?"
    ],
    [
      "short answer",
      "Yes / No + person + was, were, wasn't, weren't",
      "\"Were you listening?\" \"Yes, I was.\""
    ],
    [
      "cut by a short action",
      "was / were + -ing ... when + past simple",
      "I was typing when the screen froze."
    ],
    [
      "two actions side by side",
      "while + was / were + -ing",
      "While Asha was presenting, I was taking notes."
    ],
    [
      "a soft request or idea",
      "I was wondering if ... / I was hoping ...",
      "I was wondering if you could review this."
    ]
  ],
  rules: [
    {
      r: "With \"all morning\" or \"the whole day\", both forms are right. This tense shows the time filled with the activity. The past form gives a plain fact.",
      ex: [
        "I was cleaning all morning.",
        "I cleaned the house all morning."
      ],
      more: true
    },
    {
      r: "With \"always\", this tense says that something happened too often. It can show that you were annoyed, or that you smile about it now.",
      ex: [
        "He was always borrowing money from us.",
        "My grandmother was always giving us sweets."
      ],
      more: true
    },
    {
      r: "It can also be a plan that was already arranged at that time.",
      ex: [
        "I left early because I was meeting my sister at six.",
        "They were flying the next day, so they went to bed at nine."
      ],
      more: true
    },
    {
      r: "\"He was being\" + a describing word is about how a person acted at that moment, not about what the person is like.",
      ex: [
        "The shopkeeper was being difficult, so I left.",
        "You were being very kind to him."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "Inside a sentence, \"was\" and \"were\" are weak and quick: \"wuz\" and \"wuh\". The -ing verb carries the stress.",
      ex: [
        "I was TESting the fix.",
        "They were WAITing for us.",
        "What were you DOing?"
      ]
    },
    {
      r: "In \"wasn't\", \"weren't\" and short answers they are strong. \"weren't\" is one beat: \"WURNT\".",
      ex: [
        "It WASN'T working.",
        "We WEREN'T expecting it.",
        "\"Were you there?\" \"Yes, I WAS.\""
      ]
    },
    {
      r: "In a story, keep the background flat and quick, then stress the event that cuts in. A short pause before \"when\" helps.",
      ex: [
        "I was reading the logs when the ALERT came.",
        "We were having lunch when the SERVER went down."
      ]
    }
  ],
  traps: [
    {
      wrong: "What you were doing when I called?",
      right: "What were you doing when I called?",
      note: "In a question, was or were comes before the person, also after what, where and why. (Step 4)",
      habit: true
    },
    {
      wrong: "As a child I was going to school by bus.",
      right: "As a child I went to school by bus.",
      note: "An old habit takes the past form or \"used to\". Others hear one trip in progress. (Step 7)",
      habit: true
    },
    {
      wrong: "I was not knowing about the party.",
      right: "I didn't know about the party.",
      note: "\"Know\" takes no -ing, so say no with \"didn't\". (Step 8)",
      habit: true
    },
    {
      wrong: "We was waiting outside for an hour.",
      right: "We were waiting outside for an hour.",
      note: "You, we and they take \"were\". (Step 2)"
    },
    {
      wrong: "I was cut the onions when the bell rang.",
      right: "I was cutting the onions when the bell rang.",
      note: "After \"was\", this verb needs -ing. (Step 2)"
    },
    {
      wrong: "The lift didn't working this morning.",
      right: "The lift wasn't working this morning.",
      note: "With an -ing word, say no with \"wasn't\" or \"weren't\". (Step 3)"
    },
    {
      wrong: "While the meeting, my phone rang.",
      right: "During the meeting, my phone rang.",
      note: "Before a thing, use \"during\". \"While\" needs a person and a verb. (Step 6)"
    },
    {
      wrong: "Yesterday I was meeting her and I was giving her the keys.",
      right: "Yesterday I met her and gave her the keys.",
      note: "Finished actions take the past form. With was + -ing, people wait to hear what happened in the middle. (Step 5)",
      habit: true
    },
    {
      wrong: "I was working at Wipro for three years.",
      right: "I worked at Wipro for three years.",
      note: "A whole time that is over takes the past form. After \"I was working\", others wait to hear what happened during that time. (Step 7)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "At nine last night I ___ my daughter a story.",
      options: [
        "was reading",
        "were reading",
        "am reading"
      ],
      answer: 0,
      why: "In the middle of it at a past moment: was + -ing. After \"I\" it is \"was\"."
    },
    {
      t: "fill",
      stage: 2,
      q: "We ___ waiting for the cab at six. (be)",
      answers: [
        "were"
      ],
      why: "After \"we\" the past form is \"were\".",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      wrong: "They was having lunch when I called.",
      answers: [
        "They were having lunch when I called."
      ],
      why: "After \"they\" it is \"were\", not \"was\".",
      step: 2
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "where",
        "were",
        "you",
        "going",
        "this",
        "morning"
      ],
      end: "?",
      answers: [
        "Where were you going this morning?"
      ],
      why: "The question word comes first, then \"were\", then the person \"you\".",
      step: 4
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "I was having a shower when the lights ___ out.",
      options: [
        "went",
        "were going",
        "go"
      ],
      answer: 0,
      why: "The short event that came in the middle takes the past form: went."
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "Kavita",
        "was",
        "watching",
        "the",
        "film."
      ],
      gap: 2,
      word: "not",
      why: "\"Not\" goes after \"was\" and before the -ing word: was not watching."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I was not understanding his accent, so I asked my wife.",
      answers: [
        "I didn't understand his accent, so I asked my wife.",
        "I couldn't understand his accent, so I asked my wife."
      ],
      why: "\"Understand\" takes no -ing. So \"not\" needs \"didn't\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Sorry I missed your call. I ___ when you rang. (drive)",
      answers: [
        "was driving"
      ],
      why: "You were in the middle of it when the phone rang, so: was + -ing."
    },
    {
      t: "choose",
      stage: 3,
      step: 5,
      q: "When the bell rang, Joseph ___ the door at once.",
      options: [
        "opened",
        "was opening",
        "opens"
      ],
      answer: 0,
      why: "First the bell, and then the door: two steps in order. That takes the past form."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "As a child I was walking to school every day until I was twelve.",
      answers: [
        "As a child I walked to school every day until I was twelve.",
        "As a child I used to walk to school every day until I was twelve.",
        "As a child I would walk to school every day until I was twelve.",
        "I walked to school every day until I was twelve.",
        "I used to walk to school every day until I was twelve.",
        "Until I was twelve I walked to school every day.",
        "Until I was twelve I used to walk to school every day."
      ],
      why: "\"Every day until I was twelve\" is a whole habit that is over. It takes the past form or \"used to\", not was + -ing."
    },
    {
      t: "choose",
      stage: 3,
      step: 6,
      q: "While I ___ the cupboard, I ___ an old photo, so I ___ my sister.",
      options: [
        "was cleaning / found / called",
        "cleaned / was finding / called",
        "was cleaning / was finding / was calling",
        "clean / found / was calling"
      ],
      answer: 0,
      why: "The cleaning was in progress. Finding and calling are short finished actions, so the past form."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "We was going to leave on Monday, but my mother was wanting to stay.",
      answers: [
        "We were going to leave on Monday, but my mother wanted to stay."
      ],
      why: "After \"we\" it is \"were going to\", for a plan that changed. \"Want\" takes no -ing: wanted."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"When I came in, Asha was singing.\" When did she start?",
      options: [
        "Before I came in.",
        "At the moment I came in.",
        "Some time after I came in."
      ],
      answer: 0,
      why: "Was + -ing shows that the action was already going on when the other thing happened."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"When I came in, Asha sang a song.\" What came first?",
      options: [
        "Her song came first.",
        "My coming in came first.",
        "Both began before that."
      ],
      answer: 1,
      why: "Two past forms with \"when\" tell two steps in order: first I came in, and then she sang."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"At six I was writing a letter to my aunt.\" Do we know that the letter was finished?",
      options: [
        "Yes, it was finished at six.",
        "No, only that I was in the middle of it.",
        "Yes, it was finished before six."
      ],
      answer: 1,
      why: "This form shows the middle of an action, not its end."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "I was eating when the lights went out.",
        "While I was cooking, Meera was studying.",
        "I washed the plates and went to bed.",
        "I used to eat late."
      ],
      right: [
        "one action, and an event in the middle of it",
        "two actions side by side",
        "one step, then the next",
        "a habit that has stopped"
      ],
      why: "Was + -ing is only for what was in progress. Steps in order take the past form, and an old habit takes \"used to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "\"Were you talking to the doctor?\" \"Yes, I ___.\"",
      answers: [
        "was"
      ],
      why: "A short answer keeps only the helper. After \"I\" it is \"was\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "I left my job at Wipro last year. In all, I ___ there for three years. (work)",
      answers: [
        "worked",
        "had worked"
      ],
      why: "\"In all\" counts the whole time, and it is over. That is a plain fact, so the past form: worked."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I was wash the car when you called.",
      answers: [
        "I was washing the car when you called.",
        "When you called, I was washing the car."
      ],
      why: "After \"was\" the verb takes -ing here: was washing."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "___ I was crossing the road, my sandal broke.",
      options: [
        "While",
        "During",
        "Meanwhile"
      ],
      answer: 0,
      why: "\"While\" takes a person and a verb: while I was crossing. \"During\" takes a thing: during the walk."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "what",
        "were",
        "you",
        "doing",
        "when",
        "the",
        "accident",
        "happened"
      ],
      end: "?",
      answers: [
        "What were you doing when the accident happened?"
      ],
      also: [
        "When the accident happened what were you doing?"
      ],
      why: "The question word, then \"were\", then \"you\", then the -ing word. The short event after \"when\" is in the past form."
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "Why",
        "you",
        "walking",
        "so",
        "fast",
        "this",
        "morning?"
      ],
      gap: 1,
      word: "were",
      options: [
        "were",
        "was",
        "did"
      ],
      why: "In a question \"were\" comes before the person, and \"you\" always takes \"were\"."
    },
    {
      t: "dictate",
      stage: 3,
      step: 6,
      say: "I was making tea when the gas ran out.",
      why: "\"Was\" is weak and quick here, but it is there. The event after \"when\" takes the past form."
    },
    {
      t: "dictate",
      stage: 3,
      step: 3,
      say: "We weren't expecting so many guests.",
      why: "\"Weren't\" is one strong beat. After \"we\" it is \"were\", and \"not\" joins it."
    },
    {
      t: "say",
      stage: 3,
      step: 5,
      text: "I was reading in bed, and then the phone rang."
    },
    {
      t: "build",
      stage: 3,
      step: 5,
      start: "I was driving.",
      steps: [
        {
          add: "to the airport",
          answers: [
            "I was driving to the airport."
          ],
          bad: [
            "I driving to the airport."
          ]
        },
        {
          add: "when the tyre burst",
          answers: [
            "I was driving to the airport when the tyre burst.",
            "When the tyre burst, I was driving to the airport."
          ],
          bad: [
            "I was driving to the airport when the tyre was bursting.",
            "I was drive to the airport when the tyre burst."
          ]
        },
        {
          add: "so I called Asha",
          answers: [
            "I was driving to the airport when the tyre burst, so I called Asha.",
            "When the tyre burst, I was driving to the airport, so I called Asha."
          ],
          bad: [
            "I was driving to the airport when the tyre burst, so I was calling Asha."
          ]
        }
      ],
      why: "One longer action in was + -ing. The event in the middle, and what you did next, are both in the past form."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "In an incident report. Say what was going on when the outage began.",
      plain: "We migrated the database and suddenly the API was going down.",
      answers: [
        "We were migrating the database when the API went down.",
        "While we were migrating the database, the API went down.",
        "The API went down while we were migrating the database."
      ],
      need: [
        {
          label: "The background with were + -ing: \"were migrating\"",
          any: [
            "were migrating",
            "was migrating",
            "were running",
            "were moving",
            "was running",
            "were in the middle of",
            "was in the middle of",
            "were still migrating",
            "were busy migrating",
            "were doing",
            "were carrying out",
            "was in progress",
            "was under way"
          ]
        },
        {
          label: "The sudden event in the past simple: \"went down\"",
          any: [
            "went down",
            "crashed",
            "failed",
            "stopped",
            "dropped",
            "went offline",
            "began",
            "started",
            "broke",
            "timed out",
            "became unavailable",
            "fell over"
          ]
        }
      ],
      avoid: [
        {
          label: "The sudden event takes no -ing",
          any: [
            "was going down",
            "was crashing",
            "was failing"
          ]
        }
      ],
      bad: [
        "We migrated the database and the API was going down.",
        "We migrated the database and suddenly the API went down."
      ],
      why: "An incident report sets the scene with was or were + -ing, then gives the event in the past simple.",
      step: 5
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "On chat, to a senior colleague. You want her to review your design document this week.",
      plain: "Review my design doc this week.",
      answers: [
        "I was wondering if you could review my design doc this week.",
        "I was hoping you could review my design doc this week.",
        "I was wondering whether you could review my design doc this week."
      ],
      need: [
        {
          label: "A soft opening: \"I was wondering if\" or \"I was hoping\"",
          any: [
            "i was wondering if",
            "i was wondering whether",
            "i was hoping"
          ]
        },
        {
          label: "The request itself: \"review\"",
          any: [
            "review",
            "look at",
            "look through",
            "go through"
          ]
        }
      ],
      bad: [
        "Please review my design doc this week.",
        "I am wondering you review my design doc this week."
      ],
      why: "\"I was wondering if\" and \"I was hoping\" are about now. The past form puts a little distance in, and that makes the request softer.",
      step: 9
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Sorry, I ___ listening. What did you say? (not)",
      answers: [
        "wasn't",
        "was not"
      ],
      why: "You were not in the middle of listening: wasn't + -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "They didn't waiting for us at the station.",
      answers: [
        "They weren't waiting for us at the station.",
        "They didn't wait for us at the station."
      ],
      why: "With an -ing word, use \"weren't\". With \"didn't\", the verb must be plain: wait."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "While the film, my phone rang twice.",
      answers: [
        "During the film, my phone rang twice.",
        "My phone rang twice during the film."
      ],
      why: "\"The film\" is a thing, with no verb after it, so use \"during\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "When I was small, we were visiting my uncle twice every summer.",
      answers: [
        "When I was small, we visited my uncle twice every summer.",
        "When I was small, we used to visit my uncle twice every summer.",
        "When I was small, we would visit my uncle twice every summer.",
        "We visited my uncle twice every summer when I was small.",
        "We used to visit my uncle twice every summer when I was small."
      ],
      why: "\"Twice every summer\" is a habit: visited, or used to visit."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "I ___ the answer, but I was too shy to say it. (know)",
      answers: [
        "knew"
      ],
      why: "\"Know\" takes no -ing. Its past form is \"knew\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "My uncle was having a small shop near the station.",
      answers: [
        "My uncle had a small shop near the station.",
        "My uncle used to have a small shop near the station."
      ],
      why: "The shop was his. For what someone owns, use \"had\"."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "I",
        "was",
        "wondering",
        "if",
        "you",
        "could",
        "help",
        "me"
      ],
      answers: [
        "I was wondering if you could help me."
      ],
      why: "After \"if\" use the normal order: \"you could\", not \"could you\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "In a shop: \"I was hoping to change this shirt.\" What does the speaker want?",
      options: [
        "To change it now.",
        "To say that they changed it before.",
        "To say that it is too late."
      ],
      answer: 0,
      why: "The past form is only polite. The request is about now."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I was wondering if can you open the window.",
      answers: [
        "I was wondering if you could open the window.",
        "I was wondering if you can open the window."
      ],
      why: "After \"if\", the person comes first: if you could."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about a small accident or a surprise at home or on the road. Say what was going on, what happened, and what you did.",
      min: 5,
      checklist: [
        "One or two actions with was or were + -ing for the start",
        "The event and what you did next in the past form",
        "No -ing on know, want, need or understand"
      ],
      model: "Last Sunday I was making breakfast, and my wife was reading on the balcony. Suddenly we heard a loud noise from the bathroom. I ran in and saw that the shelf was on the floor. Water was coming out of the wall, so I turned off the main tap. I didn't know a plumber, so I asked our neighbour, and he sent one in an hour."
    },
    {
      kind: "write",
      ask: "Write five sentences about a moment when something went wrong at work. Set the scene, say what happened, and say what you did next.",
      min: 5,
      checklist: [
        "One or two background actions with was or were + -ing",
        "The events and your own actions in the past simple",
        "No -ing on know, want, need or understand"
      ],
      model: "It was a Thursday evening, and we were preparing the monthly release. I was running the last tests while Farhan was updating the release notes. Suddenly the staging database stopped responding. I checked the logs and found that the disk was full. I cleared the old backups, restarted the service, and we released two hours late."
    }
  ],
  probe: [
    5,
    9,
    10
  ],
  see: [
    "t:past",
    "t:doing",
    "t:used-to",
    "t:was-going-to",
    "t:had-done",
    "t:requests",
    "u:sp-tell-story",
    "u:sp-explain-bug"
  ]
};
