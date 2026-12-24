// Grammar topic "much-many". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "much-many",
  name: "Quantifiers: much, many, some, any, a few, a little",
  title: "How much, how many, some, any, enough",
  level: "core",
  needs: [
    "nouns"
  ],
  hook: "Can you count it? Many, a few. You cannot count it? Much, a little. A lot of, some, any and enough go with both.",
  use: "To say how much or how many when you do not give an exact number: time, money, people, food, work.",
  glance: {
    cols: [
      "What you mean",
      "You can count it: eggs",
      "You cannot count it: milk"
    ],
    rows: [
      [
        "Ask",
        "How *many* eggs?",
        "How *much* milk?"
      ],
      [
        "A large amount",
        "*a lot of* eggs",
        "*a lot of* milk"
      ],
      [
        "Not a large amount",
        "*not many* eggs",
        "*not much* milk"
      ],
      [
        "A small amount",
        "*a few* eggs",
        "*a little* milk"
      ],
      [
        "More than is good",
        "*too many* eggs",
        "*too much* milk"
      ],
      [
        "As much as you need",
        "*enough* eggs",
        "*enough* milk"
      ],
      [
        "Zero",
        "*no* eggs",
        "*no* milk"
      ]
    ]
  },
  steps: [
    {
      name: "Can I count it?",
      say: [
        "This question comes first, because it decides the word. If you can say *one, two, three* before it, you can count it, and it takes -s. If you cannot, it never takes -s, and never *a* or *an*."
      ],
      tables: [
        {
          cols: [
            "You can count it",
            "You cannot count it"
          ],
          rows: [
            [
              "an egg, two eggs",
              "milk, rice, sugar"
            ],
            [
              "a coin, ten coins",
              "money"
            ],
            [
              "a chair, four chairs",
              "furniture"
            ],
            [
              "a bag, three bags",
              "luggage"
            ],
            [
              "a tip, some tips",
              "advice, information, news"
            ],
            [
              "a job, two jobs",
              "work, homework"
            ]
          ]
        },
        {
          title: "To count these, name a part or a container",
          cols: [
            "Not counted",
            "One, two, three of it"
          ],
          rows: [
            [
              "water",
              "a glass of water, two bottles of water"
            ],
            [
              "rice",
              "a plate of rice, three kilos of rice"
            ],
            [
              "advice, information, furniture",
              "a piece of advice, two pieces of furniture"
            ]
          ]
        }
      ],
      not: {
        wrong: "He gave me many advices.",
        right: "He gave me a lot of advice."
      },
      to: [
        "nouns"
      ],
      try: [
        {
          q: "We need some new ___ for the bedroom.",
          options: [
            "furnitures",
            "furniture"
          ],
          answer: 1,
          why: "You cannot say one furniture, two furnitures, so there is no -s."
        },
        {
          q: "Which of these can you count?",
          options: [
            "bags",
            "luggage",
            "money"
          ],
          answer: 0,
          why: "One bag, two bags. Luggage and money have no -s and no number before them."
        },
        {
          q: "The news ___ good today.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "\"News\" ends in s, but it is not a plural. It takes \"is\"."
        }
      ]
    },
    {
      name: "Do I ask how much or how many?",
      say: [
        "Ask *how many* for things you count, and *how much* for what you do not count. For a price, always ask *how much*."
      ],
      tables: [
        {
          cols: [
            "You ask about",
            "Say"
          ],
          rows: [
            [
              "People, things you count",
              "How *many* people are coming?"
            ],
            [
              "How often it happened",
              "How *many* times did you call?"
            ],
            [
              "Time, as hours and minutes",
              "How *much* time does it take?"
            ],
            [
              "Money",
              "How *much* money do you have?"
            ],
            [
              "A price",
              "How *much* is this? How *much* are these shoes?"
            ],
            [
              "Something you do not count",
              "How *much* sugar do you take?"
            ]
          ],
          note: "After \"how many\", the noun always has its plural form: how many people, how many children, how many days."
        }
      ],
      not: {
        wrong: "How much people are coming for dinner?",
        right: "How many people are coming for dinner?"
      },
      try: [
        {
          q: "How ___ days are you staying?",
          options: [
            "much",
            "many"
          ],
          answer: 1,
          why: "Days can be counted: one day, two days."
        },
        {
          q: "How ___ is a ticket to Jaipur?",
          options: [
            "much",
            "many"
          ],
          answer: 0,
          why: "You are asking the price, so: how much."
        },
        {
          q: "How many ___ does she have?",
          options: [
            "child",
            "childs",
            "children"
          ],
          answer: 2,
          why: "After \"how many\" you need the plural, and the plural of child is children."
        }
      ]
    },
    {
      name: "What do I say for a large amount?",
      say: [
        "In a plain sentence, say *a lot of*. It goes with everything. Keep *much* and *many* for questions and for sentences with *not*."
      ],
      tables: [
        {
          cols: [
            "Sentence",
            "You can count it",
            "You cannot count it"
          ],
          rows: [
            [
              "Plain",
              "We have *a lot of* friends here.",
              "We have *a lot of* work today."
            ],
            [
              "With not",
              "We don't have *many* friends here.",
              "We don't have *much* work today."
            ],
            [
              "A question",
              "Do you have *many* friends here?",
              "Do you have *much* work today?"
            ]
          ],
          note: "\"Many\" is also fine in a plain sentence: \"Many people work from home.\" \"Much\" is not: it is rare and formal there, and it often sounds wrong. \"Lots of\" means the same as \"a lot of\"."
        }
      ],
      not: {
        wrong: "She drinks much coffee.",
        right: "She drinks a lot of coffee."
      },
      try: [
        {
          q: "There is ___ traffic today.",
          options: [
            "many",
            "a lot of"
          ],
          answer: 1,
          why: "Traffic cannot be counted, so \"many\" is wrong. \"A lot of\" goes with both kinds."
        },
        {
          q: "I don't know ___ people in this building.",
          options: [
            "many",
            "much"
          ],
          answer: 0,
          why: "People can be counted, and after \"not\" we use many."
        },
        {
          q: "He spends ___ money on clothes.",
          options: [
            "a lot of",
            "many",
            "a lot"
          ],
          answer: 0,
          why: "Before a noun, keep \"of\": a lot of money."
        }
      ]
    },
    {
      name: "Do I say some or any?",
      say: [
        "In a plain sentence, say *some*. With *not*, in most questions, and after *if*, say *any*. When you offer or ask for something, say *some*, because you hope for a yes."
      ],
      tables: [
        {
          cols: [
            "Sentence",
            "Use",
            "Example"
          ],
          rows: [
            [
              "Plain",
              "some",
              "I bought *some* fruit."
            ],
            [
              "With not",
              "any",
              "I didn't buy *any* fruit."
            ],
            [
              "A question: you do not know",
              "any",
              "Do you have *any* change?"
            ],
            [
              "After if",
              "any",
              "If you have *any* problems, call me."
            ],
            [
              "You offer something",
              "some",
              "Would you like *some* tea?"
            ],
            [
              "You ask for something",
              "some",
              "Can I have *some* water?"
            ],
            [
              "It does not matter which",
              "any",
              "Take *any* seat. They are all free."
            ]
          ],
          note: "The same goes for something and anything, someone and anyone: \"I heard something.\" \"I didn't hear anything.\""
        }
      ],
      not: {
        wrong: "I don't have some money with me.",
        right: "I don't have any money with me."
      },
      try: [
        {
          q: "We don't have ___ bread. Can you get a loaf?",
          options: [
            "some",
            "any"
          ],
          answer: 1,
          why: "After \"not\", say any."
        },
        {
          q: "Your guest has just sat down. \"Would you like ___ juice?\"",
          options: [
            "any",
            "some"
          ],
          answer: 1,
          why: "It is an offer, and you hope for a yes: some."
        },
        {
          q: "\"Which bus goes to the station?\" \"Take ___ bus. They all go there.\"",
          options: [
            "any",
            "some",
            "no"
          ],
          answer: 0,
          why: "Here \"any\" means that it does not matter which one."
        }
      ]
    },
    {
      name: "Do I say a few or a little?",
      say: [
        "Both mean a small amount, and it is fine. *A few* is for things you count. *A little* is for what you do not count."
      ],
      tables: [
        {
          cols: [
            "a few + plural",
            "a little + not counted"
          ],
          rows: [
            [
              "*a few* minutes",
              "*a little* time"
            ],
            [
              "*a few* biscuits",
              "*a little* sugar"
            ],
            [
              "*a few* friends",
              "*a little* help"
            ],
            [
              "*a few* rupees",
              "*a little* money"
            ]
          ],
          note: "In speech, \"a bit of\" means the same as \"a little\": a bit of sugar, a bit of help."
        }
      ],
      not: {
        wrong: "Can you wait a little minutes?",
        right: "Can you wait a few minutes?"
      },
      try: [
        {
          q: "Add ___ salt to the dal.",
          options: [
            "a few",
            "a little"
          ],
          answer: 1,
          why: "Salt is not counted, so: a little."
        },
        {
          q: "I will be back in ___ days.",
          options: [
            "a few",
            "a little"
          ],
          answer: 0,
          why: "Days can be counted, so: a few."
        },
        {
          q: "She speaks ___ Bengali.",
          options: [
            "a few",
            "little a",
            "a little"
          ],
          answer: 2,
          why: "A language is not counted. \"A little Bengali\" means some, but not much."
        }
      ]
    },
    {
      name: "Is few the same as a few?",
      say: [
        "No. *A few* means some. *Few* alone means almost none, and it sounds like bad news. It is the same with *a little* and *little*. If you mean \"some\", never drop the *a*."
      ],
      tables: [
        {
          cols: [
            "Some: it is fine",
            "Almost none: it is a problem"
          ],
          rows: [
            [
              "I have *a few* friends here.",
              "I have *few* friends here. (I am lonely)"
            ],
            [
              "We have *a little* water left.",
              "We have *little* water left. (be careful)"
            ]
          ]
        },
        {
          title: "In speech, bad news is usually said like this",
          cols: [
            "You can count it",
            "You cannot count it"
          ],
          rows: [
            [
              "*not many* shops",
              "*not much* water"
            ],
            [
              "*very few* shops",
              "*very little* water"
            ]
          ],
          note: "Never say \"very less\". Say \"very little\" or \"very few\"."
        }
      ],
      not: {
        wrong: "I have very less time today.",
        right: "I have very little time today."
      },
      try: [
        {
          q: "\"I have a few things to tell you. Sit down.\" How many things?",
          options: [
            "Almost nothing",
            "Some"
          ],
          answer: 1,
          why: "With \"a\", few means some. So the person has something to tell you."
        },
        {
          q: "\"Few people live in that village now.\" What does it tell you?",
          options: [
            "The village is almost empty.",
            "Some people live there, and it is fine."
          ],
          answer: 0,
          why: "Without \"a\", few means almost none. \"A few people live there\" would mean some."
        },
        {
          q: "There is very ___ milk in the fridge.",
          options: [
            "less",
            "little",
            "few"
          ],
          answer: 1,
          why: "Milk is not counted, so after \"very\" say little. \"Less\" only compares two amounts."
        }
      ]
    },
    {
      name: "How do I say too much, or enough?",
      say: [
        "*Too much* and *too many* mean more than is good: a problem. *Enough* means as much as you need, and it goes before the noun."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "You can count it",
            "You cannot count it"
          ],
          rows: [
            [
              "More than is good",
              "There are *too many* people here.",
              "You put *too much* oil in it."
            ],
            [
              "As much as you need",
              "We have *enough* plates.",
              "We have *enough* food."
            ],
            [
              "Less than you need",
              "There aren't *enough* seats.",
              "There isn't *enough* light."
            ]
          ],
          note: "If you like something, do not say \"too much\". Say \"I like it a lot\" or \"I like it very much\"."
        }
      ],
      not: {
        wrong: "We do not have chairs enough.",
        right: "We do not have enough chairs."
      },
      to: [
        "describing"
      ],
      try: [
        {
          q: "I cannot drink this tea. You put in ___ sugar.",
          options: [
            "too many",
            "too much",
            "enough"
          ],
          answer: 1,
          why: "Sugar is not counted, and it was more than is good: too much."
        },
        {
          q: "You love your new flat. What do you say?",
          options: [
            "I like it too much.",
            "I like it a lot."
          ],
          answer: 1,
          why: "\"Too much\" sounds like a problem. For a strong good feeling, say \"a lot\"."
        },
        {
          q: "Do we have ___ for everyone?",
          options: [
            "enough plates",
            "plates enough"
          ],
          answer: 0,
          why: "\"Enough\" goes before the noun."
        }
      ]
    },
    {
      name: "How do I say that there is nothing? no, not any, none",
      say: [
        "You have two ways, and they mean the same: *no* + noun, or *not ... any* + noun. Never use *no* and *any* together. *None* stands alone, without a noun."
      ],
      tables: [
        {
          cols: [
            "Way",
            "You can count it",
            "You cannot count it"
          ],
          rows: [
            [
              "no",
              "There are *no* buses today.",
              "I have *no* time."
            ],
            [
              "not ... any",
              "There *aren't any* buses today.",
              "I *don't* have *any* time."
            ],
            [
              "none",
              "\"How many are left?\" \"*None*.\"",
              "\"How much is left?\" \"*None*.\""
            ]
          ],
          note: "In speech, \"I don't have any time\" is more usual. \"I have no time\" is stronger."
        }
      ],
      not: {
        wrong: "I have no any idea.",
        right: "I have no idea."
      },
      try: [
        {
          q: "There ___ on this road.",
          options: [
            "is no any shop",
            "aren't any shops"
          ],
          answer: 1,
          why: "Use \"no\" or \"not any\", never \"no any\"."
        },
        {
          q: "\"How many sweets are left?\" \"___. The kids ate them all.\"",
          options: [
            "None",
            "No",
            "Any"
          ],
          answer: 0,
          why: "The answer stands alone, without a noun, so: none."
        },
        {
          q: "She has ___ brothers or sisters.",
          options: [
            "any",
            "not",
            "no"
          ],
          answer: 2,
          why: "Before a noun, one word is enough to say zero: no."
        }
      ]
    },
    {
      name: "How do I compare amounts? more, less, fewer",
      say: [
        "*More* goes with everything. For a smaller amount, say *less* for what you do not count, and *fewer* for things you count. You do not need the word \"number\"."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "You can count it",
            "You cannot count it"
          ],
          rows: [
            [
              "A larger amount",
              "We need *more* chairs.",
              "We need *more* rice."
            ],
            [
              "A smaller amount",
              "There are *fewer* buses on Sunday.",
              "There is *less* traffic on Sunday."
            ],
            [
              "An extra amount",
              "Two *more* rotis, please.",
              "A little *more* rice, please."
            ]
          ],
          note: "In speech, many people say \"less buses\". In writing, \"fewer buses\" is safer."
        }
      ],
      not: {
        wrong: "We need more number of chairs.",
        right: "We need more chairs."
      },
      to: [
        "compare"
      ],
      try: [
        {
          q: "I want to eat ___ sugar this year.",
          options: [
            "fewer",
            "less",
            "lesser"
          ],
          answer: 1,
          why: "Sugar is not counted, so: less."
        },
        {
          q: "You are writing to the housing society: \"There are ___ children in the building now.\"",
          options: [
            "fewer",
            "less number of"
          ],
          answer: 0,
          why: "Children can be counted, so: fewer. The word \"number\" is not needed."
        },
        {
          q: "Can I have two ___ glasses, please?",
          options: [
            "more",
            "much"
          ],
          answer: 0,
          why: "For an extra amount, say a number and then \"more\"."
        }
      ]
    },
    {
      name: "How do I answer in one or two words?",
      say: [
        "You can leave out the noun when it is clear. Then *a lot of* loses *of*, and *no* becomes *none*."
      ],
      tables: [
        {
          cols: [
            "Question",
            "A large amount",
            "A small amount",
            "Zero"
          ],
          rows: [
            [
              "How *many* guests?",
              "A lot.",
              "A few. / Not many.",
              "None."
            ],
            [
              "How *much* rice?",
              "A lot.",
              "A little. / Not much.",
              "None."
            ]
          ]
        },
        {
          title: "An offer",
          cols: [
            "Question",
            "Yes",
            "No"
          ],
          rows: [
            [
              "Would you like some more?",
              "Yes, just a little, please.",
              "No, thanks. I've had enough."
            ],
            [
              "Do you want any help?",
              "Yes, please. I need some.",
              "No, I don't need any."
            ]
          ]
        }
      ],
      not: {
        wrong: "\"Do you have many friends here?\" \"Yes, a lot of.\"",
        right: "\"Do you have many friends here?\" \"Yes, a lot.\""
      },
      try: [
        {
          q: "\"How much milk is there?\" \"___. We need to buy some.\"",
          options: [
            "Not much",
            "Not many"
          ],
          answer: 0,
          why: "Milk is not counted, so the short answer is \"not much\"."
        },
        {
          q: "\"Did you take many photos?\" \"Yes, ___.\"",
          options: [
            "a lot of",
            "a lot"
          ],
          answer: 1,
          why: "No noun comes after it, so \"of\" goes away."
        },
        {
          q: "\"How many mangoes did you buy?\" \"Only ___.\"",
          options: [
            "a little",
            "little",
            "a few"
          ],
          answer: 2,
          why: "Mangoes can be counted, so: a few."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "How much rice should I make?",
        "There isn't any milk. Can you get some?",
        "Just a little for me, please.",
        "We have enough food for everyone."
      ]
    },
    {
      name: "Shopping",
      ex: [
        "How much is this?",
        "How many do you need?",
        "Do you have any fresh coriander?",
        "That's too much. Can you give me a better price?"
      ]
    },
    {
      name: "Going out",
      ex: [
        "How many stops are left?",
        "There's a lot of traffic on this road.",
        "Are there any seats at the back?",
        "I'll be there in a few minutes."
      ]
    },
    {
      name: "At work",
      ex: [
        "I have a few questions.",
        "How much time do you need?",
        "I don't have much experience with this.",
        "Could I get some help, please?"
      ]
    }
  ],
  talk: {
    title: "A short talk: guests are coming",
    lines: [
      [
        "Lata",
        "How *many* people are coming tonight?"
      ],
      [
        "Imran",
        "Eight. Do we have *enough* rice?"
      ],
      [
        "Lata",
        "Yes, *a lot*. But there isn't *much* oil, and there aren't *any* onions."
      ],
      [
        "Imran",
        "I'll go now. How *many* onions do you need?"
      ],
      [
        "Lata",
        "Just *a few*. And get *some* curd and *a little* ginger."
      ],
      [
        "Imran",
        "OK. How *much* curd?"
      ],
      [
        "Lata",
        "One kilo. Don't buy *too much*. We have very *little* space in the fridge."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A large amount, in a positive sentence",
        r: "Say \"a lot of\": it works with both kinds of noun. \"Much\" sounds stiff there.",
        ex: [
          "We have a lot of work this week.",
          "She found a lot of bugs."
        ]
      },
      {
        name: "Asking about an amount, or saying it is not large",
        r: "Much and many are at home in questions and after \"not\". Use many with a plural and much with a mass.",
        ex: [
          "How many people are on the call?",
          "We do not have much time.",
          "Did you get many replies?"
        ]
      },
      {
        name: "A small amount",
        r: "\"A few\" and \"a little\" mean some. Without \"a\", \"few\" and \"little\" mean almost none, and they sound like bad news.",
        ex: [
          "I have a few ideas for the demo.",
          "Few people read the release notes.",
          "We have a little time before the call.",
          "There is little hope of a fix today."
        ]
      },
      {
        name: "Offers and requests",
        r: "Keep \"some\", even in a question, because you expect the answer yes.",
        ex: [
          "Would you like some tea?",
          "Could I have some help with this?",
          "Can I send you some logs?"
        ]
      },
      {
        name: "It does not matter which one",
        r: "In a positive sentence, \"any\" means \"it does not matter which\". After \"if\", use \"any\" too.",
        ex: [
          "Any developer can merge to this branch.",
          "Call me any time.",
          "If you have any questions, ask Meera."
        ]
      },
      {
        name: "More than is good: a problem",
        r: "\"Too many\" and \"too much\" name a problem. For a large amount that is fine, say \"a lot of\" or \"very much\".",
        ex: [
          "There are too many meetings on Monday.",
          "This job takes too much memory.",
          "I like this tool a lot."
        ]
      },
      {
        name: "As much as you need",
        r: "Say \"enough\", with both kinds of noun.",
        ex: [
          "We have enough testers.",
          "There is not enough time to test it."
        ]
      }
    ],
    no: [
      {
        name: "The whole group, or each member of it",
        ex: "All the tickets are closed.",
        t: "all-each"
      },
      {
        name: "\"Too\" or \"enough\" with a describing word",
        ex: "This laptop is too slow for video calls.",
        t: "describing"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "action",
      small: "how much",
      what: "thing"
    },
    frames: [
      {
        tab: "Count",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "don't have"
          ],
          [
            "small",
            "many"
          ],
          [
            "what",
            "testers"
          ]
        ],
        end: ".",
        say: "We don't have many testers.",
        note: "Testers can be counted: one tester, two testers. So \"many\"."
      },
      {
        tab: "No count",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "don't have"
          ],
          [
            "small",
            "much"
          ],
          [
            "what",
            "time"
          ]
        ],
        end: ".",
        say: "We don't have much time.",
        note: "Time is a mass here, so \"much\". The noun has no -s."
      },
      {
        tab: "a lot of",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "have"
          ],
          [
            "small",
            "a lot of"
          ],
          [
            "what",
            "work"
          ]
        ],
        end: ".",
        say: "We have a lot of work.",
        note: "\"A lot of\" fits both kinds, and it is the natural choice in a positive sentence."
      },
      {
        tab: "a few",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "have"
          ],
          [
            "small",
            "a few"
          ],
          [
            "what",
            "testers"
          ]
        ],
        end: ".",
        say: "We have a few testers.",
        note: "\"A few\" means some: a small number, and that is fine."
      },
      {
        tab: "few",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "have"
          ],
          [
            "small",
            "few"
          ],
          [
            "what",
            "testers"
          ]
        ],
        end: ".",
        say: "We have few testers.",
        note: "Drop the \"a\" and it is bad news: almost none. Many say \"few\" when they mean \"a few\"."
      }
    ]
  },
  form: [
    [
      "things you can count (plural)",
      "many, a few, few, fewer, several, a number of",
      "How many tickets are open? A few."
    ],
    [
      "a mass you cannot count",
      "much, a little, little, less, an amount of",
      "How much time do we have? A little."
    ],
    [
      "both kinds",
      "a lot of, lots of, plenty of, some, any, no, enough, more, most",
      "a lot of bugs, a lot of work, enough time"
    ],
    [
      "a positive sentence",
      "a lot of (speech); many, much (formal writing)",
      "We have a lot of work this week."
    ],
    [
      "a question, or after \"not\"",
      "many, much, any",
      "Do we have much time? We don't have many testers."
    ],
    [
      "positive sentences, offers, requests",
      "some",
      "I have some questions. Would you like some tea?"
    ],
    [
      "questions, after \"not\", after \"if\"",
      "any",
      "Are there any blockers? I don't have any."
    ],
    [
      "it does not matter which",
      "any + singular noun",
      "Any developer can review it."
    ],
    [
      "a small number or amount, and that is fine",
      "a few, a little",
      "I have a few ideas and a little time."
    ],
    [
      "almost none, and that is a problem",
      "few, little; in speech: not many, not much",
      "Few people read the docs. We have little time."
    ],
    [
      "as much as is needed",
      "enough + noun; adjective + enough",
      "enough testers, enough time, fast enough"
    ],
    [
      "more than is good",
      "too many, too much",
      "too many meetings, too much noise"
    ],
    [
      "a smaller number or amount",
      "fewer + plural, less + mass",
      "fewer bugs, less work"
    ]
  ],
  rules: [
    {
      r: "In careful writing, say \"a number of\" with a plural and \"an amount of\" with a mass. \"More\" and \"fewer\" need no \"number of\".",
      ex: [
        "A large number of users are affected.",
        "We store a large amount of data.",
        "We need more testers."
      ],
      not: "We need more number of testers.",
      more: true
    },
    {
      r: "There is a ladder from casual to formal. Casual: lots of, loads of, plenty of. Neutral: a lot of, many. Formal writing: a great deal of, a large number of.",
      ex: [
        "We got loads of replies.",
        "We received a large number of replies.",
        "It took a great deal of effort."
      ],
      more: true
    },
    {
      r: "With \"a lot of\", look at the noun to choose the verb: a lot of people are, a lot of time is.",
      ex: [
        "A lot of people are waiting outside.",
        "A lot of money was spent on the wedding."
      ],
      not: "A lot of people is waiting outside.",
      more: true
    },
    {
      r: "\"Much\" does go in a plain sentence after so, too, very and as.",
      ex: [
        "There is so much noise here.",
        "Thank you so much.",
        "Take as much time as you need."
      ],
      more: true
    },
    {
      r: "Before the, my, these or them, add \"of\": some of the food, a few of my friends, how many of them.",
      ex: [
        "Some of the food was cold.",
        "A few of my friends live abroad.",
        "How many of them came?"
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "fewer or less?",
      cols: [
        "fewer: a plural you can count",
        "less: a mass"
      ],
      rows: [
        [
          "fewer bugs, fewer meetings",
          "less work, less time, less code",
          "Count the first kind. Measure the second."
        ],
        [
          "fewer than ten people",
          "less than ten minutes",
          "A length of time, a sum of money or a distance is one measure."
        ],
        [
          "fewer bugs (careful writing)",
          "less bugs (speech)",
          "Both are heard. Write \"fewer\" in an email or a document."
        ],
        [
          "very few bugs",
          "very little time",
          "Never \"very less\". \"Less\" compares, so it cannot follow \"very\"."
        ]
      ],
      tip: "Test: would you ask \"how many\" or \"how much\"? How many bugs: fewer. How much work: less."
    }
  ],
  say: [
    {
      r: "\"Some\" before a noun is weak: suhm. Alone, or when it means \"a part of them\", it is strong: SUM.",
      ex: [
        "I have suhm QUEStions.",
        "Do you have questions? I have SUM.",
        "SUM tests pass, and others fail."
      ]
    },
    {
      r: "\"A lot of\" runs together, and \"of\" is weak: uh-LO-tuhv.",
      ex: [
        "a lot of bugs",
        "a lot of work"
      ]
    },
    {
      r: "Keep the small \"a\" in \"a few\" and \"a little\" clear enough to hear. Without it, the meaning changes.",
      ex: [
        "a few ideas: uh-FYOO",
        "a little time: uh-LI-tl"
      ]
    },
    {
      r: "\"Any\" is E-nee and \"many\" is ME-nee. The first part sounds like \"men\", not like \"main\".",
      ex: [
        "Any questions?",
        "How many?",
        "Not many."
      ]
    },
    {
      r: "Alone, \"how much\" and \"how many\" are stressed on the last word. With a noun, the noun is stronger.",
      ex: [
        "How MUCH?",
        "How much TIME?",
        "How many BUGS?"
      ]
    }
  ],
  traps: [
    {
      wrong: "How much people are coming for dinner?",
      right: "How many people are coming for dinner?",
      note: "People can be counted: one person, two people. So ask \"how many\". (Step 2)"
    },
    {
      wrong: "I have few questions about the fees. Can we talk?",
      right: "I have a few questions about the fees. Can we talk?",
      note: "\"Few\" alone means almost none, so the listener wonders why you want to talk. (Step 6)",
      habit: true
    },
    {
      wrong: "We have very less time. The train is at six.",
      right: "We have very little time. The train is at six.",
      note: "\"Less\" compares two amounts. After \"very\", say \"little\" or \"few\". (Step 6)",
      habit: true
    },
    {
      wrong: "I like this song too much.",
      right: "I like this song a lot.",
      note: "\"Too much\" means more than is good, so it sounds like a complaint. (Step 7)",
      habit: true
    },
    {
      wrong: "I have no any idea about this.",
      right: "I have no idea about this.",
      note: "\"No\" already means \"not any\", so one of them is enough. (Step 8)",
      habit: true
    },
    {
      wrong: "We need more number of chairs.",
      right: "We need more chairs.",
      note: "\"More\" already carries the idea of number. (Step 9)",
      habit: true
    },
    {
      wrong: "We got lesser rain this year.",
      right: "We got less rain this year.",
      note: "\"Lesser\" means \"less important\". For a smaller amount, say \"less\". (Step 9)",
      habit: true
    },
    {
      wrong: "He gave me many good advices.",
      right: "He gave me a lot of good advice.",
      note: "Advice is not counted: no -s and no \"many\". (Step 1)",
      habit: true
    },
    {
      wrong: "I don't have some change.",
      right: "I don't have any change.",
      note: "After \"not\", say \"any\". (Step 4)"
    },
    {
      wrong: "We have much work this week.",
      right: "We have a lot of work this week.",
      note: "Not wrong, but you will see it mostly in formal writing. In speech it sounds stiff: say \"a lot of\". (Step 3)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "How ___ eggs do we need for the cake?",
      options: [
        "much",
        "many"
      ],
      answer: 1,
      why: "Eggs can be counted, so: how many."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "We don't have ___ time. The bus leaves at six.",
      options: [
        "many",
        "much",
        "few"
      ],
      answer: 1,
      why: "Time is not counted here. After \"not\", say much."
    },
    {
      stage: 2,
      t: "fix",
      wrong: "Thanks for your feedbacks.",
      answers: [
        "Thanks for your feedback."
      ],
      why: "Feedback is uncountable, so it has no plural.",
      step: 1
    },
    {
      stage: 2,
      t: "fill",
      q: "Asha gave me a useful ___ of advice.",
      answers: [
        "piece",
        "bit",
        "word"
      ],
      why: "Advice is uncountable. To mean one, say \"a piece of advice\" or \"a bit of advice\".",
      step: 1
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "Do",
        "you",
        "have",
        "questions",
        "for",
        "me?"
      ],
      gap: 3,
      word: "any",
      options: [
        "any",
        "much",
        "a"
      ],
      why: "You do not know the answer, so the question takes \"any\": any questions."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "The news are good: my sister passed.",
      answers: [
        "The news is good: my sister passed."
      ],
      why: "\"News\" looks like a plural, but it is not counted. It takes \"is\"."
    },
    {
      stage: 2,
      t: "order",
      tiles: [
        "how",
        "much",
        "time",
        "do",
        "you",
        "need"
      ],
      end: "?",
      answers: [
        "How much time do you need?"
      ],
      why: "\"How much\" stays together with \"time\", then the question order: do you need.",
      step: 2
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "Which one is right?",
      options: [
        "We bought new furnitures and kitchen equipments.",
        "We bought new furniture and kitchen equipment.",
        "We bought a new furniture and a kitchen equipment."
      ],
      answer: 1,
      why: "Furniture and equipment are not counted: no -s, and no \"a\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I have ___ few ideas for the holiday. Can I share them?",
      answers: [
        "a",
        "quite a"
      ],
      why: "\"A few\" means some. Without \"a\", it would mean almost none."
    },
    {
      stage: 3,
      t: "fix",
      wrong: "How much softwares do we use for testing?",
      answers: [
        "How much software do we use for testing?",
        "How many tools do we use for testing?",
        "How many applications do we use for testing?",
        "How many apps do we use for testing?",
        "How many programs do we use for testing?",
        "How many pieces of software do we use for testing?"
      ],
      why: "Software has no plural, so: how much software. To count, change the noun: how many tools.",
      step: 2
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "I do not have some informations about the new school.",
      answers: [
        "I do not have any information about the new school.",
        "I have no information about the new school.",
        "I do not have much information about the new school.",
        "I do not have enough information about the new school."
      ],
      why: "After \"not\", use \"any\". \"Information\" is not counted, so it has no -s."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "You are writing a careful email. Which one is right?",
      options: [
        "We had less guests and fewer work this year.",
        "We had fewer guests and less work this year.",
        "We had fewer guests and fewer works this year."
      ],
      answer: 1,
      why: "Guests can be counted: fewer. Work is not counted, and it has no -s: less work."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "Meera says: \"Few people came to the party.\" Is she happy with the number?",
      options: [
        "Yes: enough people came.",
        "No: she expected more.",
        "She does not say."
      ],
      answer: 1,
      why: "\"Few\" without \"a\" means almost none, and it sounds sad. \"A few people came\" would be plain news."
    },
    {
      stage: 1,
      t: "choose",
      q: "\"We have a little time before the call.\" What can you do?",
      options: [
        "Ask one quick question.",
        "Nothing: there is no time.",
        "Start a long discussion."
      ],
      answer: 0,
      why: "\"A little\" means some: not much, but enough for something small. \"Little time\" would mean almost none.",
      step: 5
    },
    {
      stage: 1,
      t: "choose",
      q: "A colleague is carrying a heavy box. Which question shows that you expect a \"yes\"?",
      options: [
        "Do you need any help?",
        "Is there any help?",
        "Would you like some help?"
      ],
      answer: 2,
      why: "An offer uses \"some\", because you expect the person to accept. \"Do you need any help?\" is an open question.",
      step: 4
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"Any bus from this stop goes to the market.\" Which bus can you take?",
      options: [
        "Only some of them.",
        "It does not matter: each one goes there.",
        "None of them."
      ],
      answer: 1,
      why: "In a plain sentence, \"any\" means that it does not matter which one."
    },
    {
      t: "match",
      stage: 1,
      step: 7,
      left: [
        "a few chairs",
        "few chairs",
        "too many chairs",
        "enough chairs"
      ],
      right: [
        "some: a small number",
        "almost none: a problem",
        "more than is good",
        "as many as we need"
      ],
      why: "Each of these also tells what you feel about the number: fine, a problem, too far, or just right."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "\"How many seats are left?\" \"Not ___.\" (much or many)",
      answers: [
        "many",
        "very many",
        "too many"
      ],
      why: "Seats can be counted, so the short answer is \"Not many\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I ate much rice at lunch.",
      answers: [
        "I ate a lot of rice at lunch.",
        "I ate lots of rice at lunch.",
        "I ate too much rice at lunch.",
        "I ate so much rice at lunch.",
        "I ate plenty of rice at lunch."
      ],
      why: "In a plain sentence about daily life, \"much\" alone sounds wrong. Say \"a lot of\". \"So much\" and \"too much\" are fine."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I have few questions about the fees. Can we discuss them?",
      answers: [
        "I have a few questions about the fees. Can we discuss them?",
        "I have some questions about the fees. Can we discuss them?",
        "I have a couple of questions about the fees. Can we discuss them?"
      ],
      why: "You want to talk, so you mean \"some\": a few. \"Few\" alone would mean almost none."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "We",
        "do",
        "not",
        "have",
        "chairs",
        "for",
        "ten",
        "people."
      ],
      gap: 4,
      word: "enough",
      options: [
        "enough",
        "much",
        "little"
      ],
      why: "\"Enough\" goes before the noun: enough chairs. \"Much\" and \"little\" do not go with a plural."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Could I have ___ more tea, please?",
      answers: [
        "some",
        "a little",
        "a bit",
        "a little bit"
      ],
      why: "You ask for something and hope for a yes, so: some. \"A little more tea\" is also natural."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "We got lesser mangoes and lesser rain this year.",
      answers: [
        "We got fewer mangoes and less rain this year.",
        "We got less mangoes and less rain this year."
      ],
      why: "\"Lesser\" means \"less important\". Mangoes can be counted: fewer, or \"less\" in speech. Rain is not counted: less."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "We need more number of chairs and less number of tables.",
      answers: [
        "We need more chairs and fewer tables.",
        "We need more chairs and less tables."
      ],
      why: "\"More\" and \"fewer\" already carry the idea of number."
    },
    {
      stage: 2,
      t: "order",
      tiles: [
        "a",
        "large",
        "number",
        "of",
        "users",
        "are",
        "affected"
      ],
      answers: [
        "A large number of users are affected."
      ],
      why: "Users can be counted, so \"a number of\", and the verb is plural: are."
    },
    {
      stage: 2,
      t: "dictate",
      say: "I have a few questions and a little time.",
      why: "The \"a\" before \"few\" and \"little\" is weak, but it must be heard: without it, the meaning turns negative.",
      step: 5
    },
    {
      stage: 2,
      t: "say",
      text: "We have a lot of work and not much time.",
      step: 3
    },
    {
      stage: 3,
      t: "upgrade",
      ask: "Stand-up. Your manager asks: \"How is the testing going?\" Give the real picture in standard English.",
      plain: "Much bugs are there. Few are fixed. No any time.",
      answers: [
        "There are a lot of bugs. A few are fixed, but we do not have much time.",
        "We found a lot of bugs. We have fixed a few, but there is not enough time for the rest.",
        "There are many bugs. Some are fixed, but we have very little time."
      ],
      need: [
        {
          label: "The bugs: \"a lot of\" or \"many\"",
          any: [
            "a lot of bugs",
            "many bugs",
            "lots of bugs",
            "plenty of bugs",
            "so many bugs",
            "too many bugs",
            "quite a few bugs",
            "several bugs",
            "a number of bugs"
          ]
        },
        {
          label: "The fixed ones: \"a few\" or \"some\"",
          any: [
            "a few",
            "some",
            "a couple",
            "several",
            "most",
            "half",
            "many of them"
          ]
        },
        {
          label: "The time: \"not much\", \"not enough\", \"little\" or \"no time\"",
          any: [
            "much time",
            "enough time",
            "little time",
            "no time",
            "any time",
            "out of time",
            "short of time",
            "short on time",
            "time is short",
            "time is tight",
            "tight on time",
            "more time",
            "time left"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Much\" does not go with a plural like \"bugs\"",
          any: [
            "much bugs"
          ]
        },
        {
          label: "\"No any\" is a habit: say \"no\" or \"not any\"",
          any: [
            "no any"
          ]
        }
      ],
      bad: [
        "Much bugs are there. A few are fixed. No any time.",
        "There are a lot of bugs. Few are fixed, and there is no any time.",
        "There are much bugs. A few are fixed, but we do not have much time."
      ],
      why: "Bugs are counted: a lot of, or many. \"A few\" keeps its \"a\" when it means some. \"No\" already means \"not any\".",
      step: 8
    },
    {
      t: "build",
      stage: 3,
      start: "We have time.",
      why: "\"A little\" goes with things you do not count, like time. \"Enough\" goes before the noun: enough testers.",
      steps: [
        {
          add: "a little",
          answers: [
            "We have a little time."
          ],
          bad: [
            "We have a few time.",
            "We have a little times."
          ]
        },
        {
          add: "before the release",
          answers: [
            "We have a little time before the release."
          ],
          bad: [
            "We have a few time before the release."
          ]
        },
        {
          add: "but not enough testers",
          answers: [
            "We have a little time before the release, but not enough testers."
          ],
          bad: [
            "We have a little time before the release, but not testers enough.",
            "We have a little time before the release, but not enough tester."
          ]
        }
      ],
      step: 7
    },
    {
      stage: 3,
      t: "fix",
      wrong: "Hi Rohan, I have few updates. We found much issues in testing, and there is no any time to fix them all. How many time do you need for the retest?",
      answers: [
        "Hi Rohan, I have a few updates. We found a lot of issues in testing, and there is no time to fix them all. How much time do you need for the retest?",
        "Hi Rohan, I have a few updates. We found many issues in testing, and there is no time to fix them all. How much time do you need for the retest?",
        "Hi Rohan, I have a few updates. We found lots of issues in testing, and there is no time to fix them all. How much time do you need for the retest?",
        "Hi Rohan, I have a few updates. We found a lot of issues in testing, and there is not any time to fix them all. How much time do you need for the retest?",
        "Hi Rohan, I have a few updates. We found many issues in testing, and there is not any time to fix them all. How much time do you need for the retest?",
        "Hi Rohan, I have a few updates. We found lots of issues in testing, and there is not any time to fix them all. How much time do you need for the retest?"
      ],
      why: "Four changes: \"a few\" for some, \"a lot of\" or \"many\" with a plural, \"no\" without \"any\", and \"how much\" with time.",
      step: 6
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "You like a pair of shoes in a shop. What do you ask?",
      options: [
        "How many are these?",
        "How much are these?",
        "How much costs these?"
      ],
      answer: 1,
      why: "For a price, ask \"how much\", also when the things are more than one."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "How many money do you need?",
      answers: [
        "How much money do you need?"
      ],
      why: "Money is not counted (rupees are), so: how much money."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "There aren't much shops near my house.",
      answers: [
        "There aren't many shops near my house.",
        "There are not a lot of shops near my house.",
        "There aren't lots of shops near my house.",
        "There are only a few shops near my house.",
        "There are very few shops near my house."
      ],
      why: "Shops can be counted, so after \"not\" say many."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Can you give me ___ help? It will take two minutes. (a few or a little)",
      answers: [
        "a little"
      ],
      why: "Help is not counted, so: a little."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I met her a little days ago.",
      answers: [
        "I met her a few days ago.",
        "I met her a couple of days ago.",
        "I met her some days ago."
      ],
      why: "Days can be counted, so: a few days."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "There is very less water in the tank.",
      answers: [
        "There is very little water in the tank.",
        "There isn't much water in the tank."
      ],
      why: "After \"very\", say \"little\" for what you do not count."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "there",
        "are",
        "too",
        "many",
        "people",
        "in",
        "this",
        "lift"
      ],
      answers: [
        "There are too many people in this lift."
      ],
      also: [
        "In this lift there are too many people."
      ],
      why: "People can be counted, and it is more than is good: too many."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "There is no any chemist near here.",
      answers: [
        "There is no chemist near here.",
        "There isn't any chemist near here.",
        "There isn't a chemist near here.",
        "There aren't any chemists near here.",
        "There are no chemists near here."
      ],
      why: "Use \"no\" or \"not any\", never the two together."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "\"How much cake is left?\" \"___. We ate it all.\"",
      answers: [
        "None",
        "Nothing"
      ],
      why: "The answer stands alone, without a noun: none."
    },
    {
      t: "fill",
      stage: 3,
      step: 9,
      q: "It is Sunday, so there is ___ traffic than yesterday. The road is almost empty.",
      answers: [
        "less",
        "much less",
        "a lot less",
        "far less"
      ],
      why: "Traffic is not counted, and the amount is smaller: less."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "\"Did many people come?\" \"Yes, a lot of.\"",
      answers: [
        "\"Did many people come?\" \"Yes, a lot.\"",
        "\"Did many people come?\" \"Yes, a lot of people.\"",
        "\"Did many people come?\" \"Yes, lots.\"",
        "\"Did many people come?\" \"Yes, a lot did.\""
      ],
      why: "With no noun after it, \"a lot\" has no \"of\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "\"How much sugar do you take?\" \"Just ___.\" (a few or a little)",
      answers: [
        "a little"
      ],
      why: "Sugar is not counted, so: a little."
    },
    {
      t: "dictate",
      stage: 3,
      step: 10,
      say: "Not much, thanks. Just a little.",
      why: "\"Much\" and \"a little\" show that it is something you do not count, such as rice or tea."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Look in your kitchen. Write five or six sentences about what you have, how much there is, and what you need to buy.",
      min: 5,
      checklist: [
        "many and a few with things you count; much and a little with things you do not count",
        "\"a lot of\" in plain sentences, not \"much\"",
        "\"any\" after \"not\", and \"some\" in plain sentences"
      ],
      model: "We have a lot of rice, but we don't have much oil. There are a few tomatoes and some potatoes in the basket. There aren't any onions, so I need to buy some. There is a little milk in the fridge, but not enough for tomorrow's tea. We have too many biscuits, so I won't buy any more this week."
    },
    {
      kind: "speak",
      ask: "Your manager asks: \"Do you have enough people and time for the release?\" Answer in 20 to 30 seconds, with real amounts.",
      secs: 30,
      checklist: [
        "A clear small \"a\" in \"a few\" and \"a little\"",
        "\"a lot of\", not \"much\", in a positive sentence",
        "A request with \"some\": \"Could we get some help?\""
      ],
      model: "Not quite. We have enough developers, but not enough testers: only two for a lot of screens. There isn't much time either, about four days. Could we get some help from Asha's team for a few days? Without that, I'd move a few low-priority tickets to the next release."
    }
  ],
  probe: [
    11,
    20,
    30
  ],
  see: [
    "t:nouns",
    "t:all-each",
    "t:there-is",
    "t:compare",
    "t:describing",
    "t:agree",
    "l:uncountable-nouns",
    "u:sn-weak-forms"
  ],
  advPractice: [
    25
  ]
};
