// Grammar topic "nouns". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "nouns",
  name: "Nouns: plural, countable and uncountable, possessive",
  title: "bugs, feedback, criteria, the team's, these",
  level: "core",
  hook: "Can you count it? Then add -s for more than one. You cannot count rice, luggage or advice: no -s and no \"a\". For an owner, add 's.",
  use: "To say one or many, to name things you cannot count, to show whose something is, and to point: this, that, these, those.",
  glance: {
    cols: [
      "You want to say",
      "Do this",
      "Example"
    ],
    rows: [
      [
        "one thing",
        "a, an, the, my",
        "*a* plate"
      ],
      [
        "more than one",
        "add -s",
        "three plate*s*"
      ],
      [
        "something you cannot count",
        "no -s, no \"a\"",
        "some *luggage*"
      ],
      [
        "how many of it",
        "a piece, a cup, a bag of",
        "two *pieces of* luggage"
      ],
      [
        "whose it is",
        "'s",
        "Meera*'s* phone"
      ],
      [
        "a part of a thing",
        "of",
        "the end *of* the road"
      ],
      [
        "near: one, many",
        "this, these",
        "*this* plate, *these* plates"
      ],
      [
        "far: one, many",
        "that, those",
        "*that* plate, *those* plates"
      ]
    ]
  },
  steps: [
    {
      name: "How do I say more than one?",
      say: [
        "Add *-s* to the noun. After s, sh, ch, x and z add *-es*. Say the last sound clearly: listeners use it to know one from many."
      ],
      tables: [
        {
          cols: [
            "The noun ends in",
            "What to do",
            "Examples"
          ],
          rows: [
            [
              "most letters",
              "add -s",
              "spoon*s*, table*s*, friend*s*"
            ],
            [
              "s, sh, ch, x, z",
              "add -es",
              "bus*es*, dish*es*, match*es*, box*es*"
            ],
            [
              "a consonant + y",
              "change y to -ies",
              "baby, bab*ies*. city, cit*ies*."
            ],
            [
              "a vowel + y",
              "add -s",
              "key*s*, toy*s*, holiday*s*"
            ],
            [
              "-f or -fe (some words)",
              "change it to -ves",
              "knife, kni*ves*. leaf, lea*ves*."
            ],
            [
              "-o",
              "-s, or -es in a few",
              "photo*s*, piano*s*. tomato*es*, potato*es*."
            ]
          ],
          note: "After \"two, three, many, some, all, both\", a noun you can count needs its -s."
        }
      ],
      not: {
        wrong: "I need two box.",
        right: "I need two boxes."
      },
      try: [
        {
          q: "We have three ___ in this lane.",
          options: [
            "bakerys",
            "bakeries",
            "bakery"
          ],
          answer: 1,
          why: "\"Bakery\" ends in a consonant + y, so y becomes -ies."
        },
        {
          q: "Wash the ___, please.",
          options: [
            "glasses",
            "glasss"
          ],
          answer: 0,
          why: "After -s, add -es: glasses."
        },
        {
          q: "He works six ___ a week.",
          options: [
            "days",
            "daies",
            "day"
          ],
          answer: 0,
          why: "Before the y there is an a, so only add -s."
        }
      ]
    },
    {
      name: "Which words change completely, and take no -s?",
      say: [
        "A few very common words have their own form for more than one. Learn them by heart. They are already more than one, so never add -s to them."
      ],
      tables: [
        {
          cols: [
            "One",
            "More than one"
          ],
          rows: [
            [
              "a person",
              "three *people*"
            ],
            [
              "a child",
              "two *children*"
            ],
            [
              "a man, a woman",
              "five *men*, five *women*"
            ],
            [
              "a tooth, a foot",
              "my *teeth*, my *feet*"
            ],
            [
              "a mouse",
              "two *mice*"
            ],
            [
              "a fish, a sheep",
              "ten *fish*, ten *sheep*"
            ]
          ],
          note: "\"Women\" sounds like WIM-in. \"Persons\" is only for notices and legal papers."
        }
      ],
      not: {
        wrong: "She has two childrens.",
        right: "She has two children."
      },
      to: [
        "agree"
      ],
      try: [
        {
          q: "Wipe your ___ before you come in.",
          options: [
            "foots",
            "feet",
            "feets"
          ],
          answer: 1,
          why: "One foot, two feet. \"Feet\" is already more than one."
        },
        {
          q: "Four ___ were standing in the rain.",
          options: [
            "mans",
            "men"
          ],
          answer: 1,
          why: "One man, four men."
        },
        {
          q: "The dentist checked all my ___.",
          options: [
            "tooths",
            "teeth",
            "teeths"
          ],
          answer: 1,
          why: "One tooth, many teeth, with no -s."
        }
      ]
    },
    {
      name: "Which things can I not count?",
      say: [
        "English sees some things as a mass, like water. You cannot say one, two or three of them. So: *no -s*, *no \"a\"*, and *is*, not \"are\"."
      ],
      tables: [
        {
          cols: [
            "Group",
            "Words you cannot count"
          ],
          rows: [
            [
              "food and drink",
              "rice, bread, sugar, milk, water, tea"
            ],
            [
              "things in a group",
              "luggage, furniture, jewellery, money, rubbish"
            ],
            [
              "what people tell you",
              "advice, information, news, feedback"
            ],
            [
              "work and study",
              "work, homework, knowledge, software, equipment"
            ],
            [
              "others",
              "hair, traffic, weather, electricity, time"
            ]
          ]
        },
        {
          title: "How to use them",
          cols: [
            "Say",
            "Not"
          ],
          rows: [
            [
              "*some* information",
              "an information, informations"
            ],
            [
              "How *much* luggage?",
              "How many luggage?"
            ],
            [
              "The furniture *is* new.",
              "The furniture are new."
            ]
          ]
        }
      ],
      not: {
        wrong: "She gave me an advice.",
        right: "She gave me some advice."
      },
      to: [
        "much-many",
        "a-the"
      ],
      try: [
        {
          q: "We need some ___ for the new flat.",
          options: [
            "furnitures",
            "furniture"
          ],
          answer: 1,
          why: "You cannot count furniture, so there is no -s."
        },
        {
          q: "The ___ on this road is terrible.",
          options: [
            "traffics",
            "traffic"
          ],
          answer: 1,
          why: "Traffic is a mass: no -s, and the verb is \"is\"."
        },
        {
          q: "I have ___ homework today.",
          options: [
            "a lot of",
            "many",
            "a"
          ],
          answer: 0,
          why: "\"Many\" and \"a\" are for things you can count. \"A lot of\" goes with both kinds."
        }
      ]
    },
    {
      name: "So how do I count bread, luggage or advice?",
      say: [
        "Put a word you can count in front: *a piece of, a cup of, a kilo of*. That word takes the -s. Or use another word that you can count."
      ],
      tables: [
        {
          cols: [
            "Cannot count",
            "Count it like this"
          ],
          rows: [
            [
              "bread",
              "a *slice* of bread, two *loaves* of bread"
            ],
            [
              "tea, water",
              "a *cup* of tea, two *bottles* of water"
            ],
            [
              "rice, sugar",
              "a *kilo* of rice, two *spoons* of sugar"
            ],
            [
              "luggage, furniture, advice",
              "a *piece* of luggage, two *pieces* of advice"
            ]
          ]
        },
        {
          title: "Or change the word",
          cols: [
            "Cannot count",
            "Can count"
          ],
          rows: [
            [
              "luggage",
              "two *bags*"
            ],
            [
              "work",
              "two *jobs*, two *tasks*"
            ],
            [
              "software",
              "two *apps*, two *programs*"
            ],
            [
              "leave (from work)",
              "two *days off*, two *days of leave*"
            ]
          ],
          note: "In a cafe, \"Two teas, please\" is fine: two cups. \"Two breads\" can only mean two kinds of bread. For the thing you buy, say \"two loaves\"."
        }
      ],
      not: {
        wrong: "We bought two furnitures.",
        right: "We bought two pieces of furniture."
      },
      to: [
        "noun-groups"
      ],
      try: [
        {
          q: "Can I give you ___?",
          options: [
            "an advice",
            "a piece of advice",
            "advices"
          ],
          answer: 1,
          why: "\"Piece\" can be counted, so it can take \"a\"."
        },
        {
          q: "You can take two ___ on the plane.",
          options: [
            "bags",
            "luggages"
          ],
          answer: 0,
          why: "\"Luggage\" has no -s. \"Bag\" is a word you can count."
        },
        {
          q: "He is on holiday. He took four ___.",
          options: [
            "leaves",
            "days off"
          ],
          answer: 1,
          why: "Leave from work cannot be counted, so count the days. \"Leaves\" grow on a tree."
        }
      ]
    },
    {
      name: "scissors, trousers, clothes: why is there always an -s?",
      say: [
        "Things with two equal parts always have -s and take *are*, even when you mean one. To count them, say *a pair of*. A few other words have only the -s form too."
      ],
      tables: [
        {
          cols: [
            "Words",
            "Say",
            "To count"
          ],
          rows: [
            [
              "trousers, jeans, shorts",
              "My jeans *are* dirty.",
              "*a pair of* jeans"
            ],
            [
              "glasses, sunglasses",
              "Where *are* my glasses?",
              "two *pairs of* glasses"
            ],
            [
              "scissors",
              "These scissors *are* sharp.",
              "*a pair of* scissors"
            ],
            [
              "clothes",
              "Your clothes *are* dry.",
              "a *shirt*, two *dresses*"
            ],
            [
              "thanks, congratulations",
              "Many *thanks*!",
              "(no counting)"
            ]
          ]
        }
      ],
      not: {
        wrong: "I bought a trouser.",
        right: "I bought a pair of trousers."
      },
      try: [
        {
          q: "Your new glasses ___ nice.",
          options: [
            "looks",
            "look"
          ],
          answer: 1,
          why: "Glasses for your eyes have two parts, so they take the form for more than one."
        },
        {
          q: "I need ___ scissors.",
          options: [
            "a pair of",
            "a",
            "one"
          ],
          answer: 0,
          why: "\"Scissors\" cannot take \"a\" or a number alone. \"Pair\" can."
        },
        {
          q: "___ on your new job!",
          options: [
            "Congratulation",
            "Congratulations"
          ],
          answer: 1,
          why: "When you wish someone well, this word always has its -s."
        }
      ]
    },
    {
      name: "Whose is it? Where do I put 's?",
      say: [
        "Add *'s* to the owner, then say the thing. If the owner already ends in the -s for many, add only *'*. Never use this mark just to make more than one."
      ],
      tables: [
        {
          cols: [
            "The owner",
            "Add",
            "Example"
          ],
          rows: [
            [
              "one person",
              "'s",
              "my sister*'s* room"
            ],
            [
              "many, with -s",
              "' after the s",
              "my sisters*'* room"
            ],
            [
              "many, with no -s",
              "'s",
              "the children*'s* room"
            ],
            [
              "two people together",
              "'s on the last one",
              "Anil and Sana*'s* house"
            ],
            [
              "a name that ends in s",
              "'s",
              "Vikas*'s* car (or Vikas*'* car)"
            ],
            [
              "a day",
              "'s",
              "today*'s* newspaper"
            ]
          ]
        },
        {
          title: "Owner, or only many?",
          cols: [
            "Owner",
            "Only many"
          ],
          rows: [
            [
              "the shop*'s* owner",
              "three shop*s*"
            ],
            [
              "the TV*'s* price",
              "two TV*s*"
            ]
          ]
        }
      ],
      not: {
        wrong: "This is my brother phone.",
        right: "This is my brother's phone."
      },
      to: [
        "pronouns"
      ],
      try: [
        {
          q: "\"My ___ car is red.\" You have one uncle.",
          options: [
            "uncles'",
            "uncles",
            "uncle's"
          ],
          answer: 2,
          why: "One owner, so add 's: my uncle's car."
        },
        {
          q: "We ate two ___.",
          options: [
            "pizza's",
            "pizzas"
          ],
          answer: 1,
          why: "Nobody owns anything here. It only means more than one, so there is no mark."
        },
        {
          q: "Where is the ___ toilet?",
          options: [
            "women's",
            "womens'",
            "womens"
          ],
          answer: 0,
          why: "\"Women\" is already more than one, with no -s. So add 's."
        }
      ]
    },
    {
      name: "Meera's bag, or the bag of Meera?",
      say: [
        "For people and animals, use *'s*. For a part of a thing, or a place in it, use *of*: the end of the road."
      ],
      tables: [
        {
          cols: [
            "A person or an animal: 's",
            "A part of a thing: of"
          ],
          rows: [
            [
              "Rohan'*s* wife",
              "the top *of* the stairs"
            ],
            [
              "the dog'*s* tail",
              "the middle *of* the night"
            ],
            [
              "my friend'*s* wedding",
              "the back *of* the bus"
            ],
            [
              "the doctor'*s* phone number",
              "the name *of* the street"
            ]
          ],
          note: "Places, shops, groups and times often take 's too: India's roads, the shop's owner, today's lunch. For a kind of thing, put two nouns together: a car key."
        }
      ],
      not: {
        wrong: "She is the sister of Rohan wife.",
        right: "She is Rohan's wife's sister."
      },
      to: [
        "noun-groups"
      ],
      try: [
        {
          q: "Is this ___?",
          options: [
            "the bag of Asha",
            "Asha's bag"
          ],
          answer: 1,
          why: "Asha is a person, so she takes 's, and the thing comes after."
        },
        {
          q: "Sign at ___, please.",
          options: [
            "the bottom of the page",
            "the page bottom"
          ],
          answer: 0,
          why: "A part of a thing takes \"of\"."
        },
        {
          q: "We sat at ___.",
          options: [
            "the hall's back",
            "the back of the hall"
          ],
          answer: 1,
          why: "A place in a thing takes \"of\": the back of the hall."
        }
      ]
    },
    {
      name: "this, that, these or those?",
      say: [
        "Ask two things. One or many? Near or far? Use *this* and *that* for one thing, or for something you cannot count. Use *these* and *those* for many."
      ],
      tables: [
        {
          cols: [
            "How many",
            "Near me",
            "Far from me"
          ],
          rows: [
            [
              "one",
              "*this* chair",
              "*that* chair"
            ],
            [
              "many",
              "*these* chairs",
              "*those* chairs"
            ],
            [
              "cannot count",
              "*this* rice",
              "*that* rice"
            ]
          ]
        },
        {
          title: "On the phone, and to introduce",
          cols: [
            "Where",
            "Say"
          ],
          rows: [
            [
              "You ring someone",
              "Hello, *this is* Vikram."
            ],
            [
              "You ask who it is",
              "*Is that* Meera? (British) *Is this* Meera? (American)"
            ],
            [
              "Two people beside you",
              "*These are* my parents."
            ]
          ],
          note: "\"This\" is short and ends in s. \"These\" is long and ends in z."
        }
      ],
      not: {
        wrong: "This shoes are too tight.",
        right: "These shoes are too tight."
      },
      try: [
        {
          q: "Look at ___ birds, up there on the roof!",
          options: [
            "these",
            "those",
            "that"
          ],
          answer: 1,
          why: "Many birds, and far away: those."
        },
        {
          q: "___ milk smells bad. Throw it out.",
          options: [
            "These",
            "This"
          ],
          answer: 1,
          why: "You cannot count milk, so use \"this\"."
        },
        {
          q: "Whose are ___ keys here in my hand?",
          options: [
            "these",
            "this",
            "those"
          ],
          answer: 0,
          why: "More than one key, and near you: these."
        }
      ]
    },
    {
      name: "two hundred, or two hundreds?",
      say: [
        "After a number, *hundred, thousand, lakh, crore* and *million* take no -s. Without a number, for a big amount, they take -s and *of*."
      ],
      tables: [
        {
          cols: [
            "With a number: no -s",
            "Without a number: -s of"
          ],
          rows: [
            [
              "two *hundred* rupees",
              "*hundreds of* people"
            ],
            [
              "five *thousand* steps",
              "*thousands of* birds"
            ],
            [
              "three *lakh* rupees",
              "*lakhs of* rupees"
            ]
          ]
        },
        {
          title: "A number before another noun",
          cols: [
            "Before the noun: no -s",
            "After the verb: -s"
          ],
          rows: [
            [
              "a three-*day* trip",
              "The trip is three day*s*."
            ],
            [
              "a ten-*rupee* coin",
              "It costs ten rupee*s*."
            ]
          ]
        }
      ],
      not: {
        wrong: "The ticket costs five hundreds rupees.",
        right: "The ticket costs five hundred rupees."
      },
      to: [
        "noun-groups"
      ],
      try: [
        {
          q: "The hall has two ___ seats.",
          options: [
            "thousands",
            "thousand"
          ],
          answer: 1,
          why: "After the number \"two\" there is no -s."
        },
        {
          q: "___ of people came to the fair.",
          options: [
            "Thousand",
            "Thousands"
          ],
          answer: 1,
          why: "With no number before it, say \"thousands of\"."
        },
        {
          q: "We had a ___ break.",
          options: [
            "ten-minute",
            "ten-minutes"
          ],
          answer: 0,
          why: "Before the noun \"break\", the word \"minute\" takes no -s."
        }
      ]
    }
  ],
  daily: [
    {
      name: "In the shop",
      ex: [
        "Two loaves of bread, please.",
        "How much is this rice?",
        "Are those mangoes sweet?",
        "Do you have these shoes in size eight?"
      ]
    },
    {
      name: "At home",
      ex: [
        "The children's clothes are still wet.",
        "Where are my glasses?",
        "Whose keys are these?",
        "Dinner is at my sister's place."
      ]
    },
    {
      name: "Travelling",
      ex: [
        "How many bags do you have?",
        "My luggage hasn't come.",
        "I need some information about trains.",
        "It's at the end of the road."
      ]
    },
    {
      name: "At work",
      ex: [
        "Thanks for the feedback.",
        "I'm taking two days off.",
        "I have a question about this form.",
        "It's in yesterday's email."
      ]
    }
  ],
  talk: {
    title: "A short talk: at the airport",
    lines: [
      [
        "Officer",
        "Good morning. How many *bags* do you have?"
      ],
      [
        "Priya",
        "Two *pieces of luggage*, and my *daughter's* small bag."
      ],
      [
        "Officer",
        "Is *this* bag yours too?"
      ],
      [
        "Priya",
        "No, *that* one is my *husband's*. *These* two are mine."
      ],
      [
        "Officer",
        "Are there any *scissors* or *knives* in them?"
      ],
      [
        "Priya",
        "No, only *clothes* and some *food* for the *children*."
      ],
      [
        "Officer",
        "Thank you. Gate five is at *the end of the hall*."
      ],
      [
        "Priya",
        "Thanks for *the information*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "More than one of something you can count",
        r: "Add -s to the noun, also after a number. A few nouns change completely: people, children.",
        ex: [
          "We fixed three bugs and merged two branches.",
          "Five people joined the call."
        ]
      },
      {
        name: "A mass you cannot count: feedback, information, software",
        r: "Use no -s and no \"a\". To give a number, switch to a noun you can count.",
        ex: [
          "Thanks for the feedback.",
          "We need more information.",
          "I have two comments on your PR."
        ]
      },
      {
        name: "Saying who something belongs to",
        r: "Add 's to the owner: a person, a team or a company.",
        ex: [
          "I forwarded my manager's email.",
          "It was the team's decision.",
          "Meera's laptop is new."
        ]
      },
      {
        name: "Pointing at what is near, now or coming next",
        r: "Say \"this\", or \"these\" for more than one.",
        ex: [
          "This build is failing.",
          "These logs are from today; those are from last week.",
          "Listen to this: the demo is moved to Monday.",
          "On a call: \"Hello, this is Vikram.\""
        ]
      },
      {
        name: "Pointing at what is far, earlier or just said",
        r: "Say \"that\", or \"those\" for more than one.",
        ex: [
          "That build failed last night.",
          "Those two PRs are ready.",
          "\"The client cancelled.\" \"That is bad news.\""
        ]
      }
    ],
    no: [
      {
        name: "One noun describing another",
        ex: "Please update the bug report.",
        t: "noun-groups"
      },
      {
        name: "An amount of time before a noun",
        ex: "I have five years of experience.",
        t: "noun-groups"
      },
      {
        name: "How much or how many, without a number",
        ex: "We do not have much time.",
        t: "much-many"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      small: "this, these",
      who: "owner",
      what: "thing",
      verb: "is, are",
      when: "the rest"
    },
    frames: [
      {
        tab: "One",
        blocks: [
          [
            "small",
            "this"
          ],
          [
            "what",
            "ticket"
          ],
          [
            "verb",
            "is"
          ],
          [
            "when",
            "new"
          ]
        ],
        end: ".",
        say: "This ticket is new.",
        note: "One thing: \"this\", no -s, and \"is\"."
      },
      {
        tab: "Many",
        blocks: [
          [
            "small",
            "these"
          ],
          [
            "what",
            "tickets"
          ],
          [
            "verb",
            "are"
          ],
          [
            "when",
            "new"
          ]
        ],
        end: ".",
        say: "These tickets are new.",
        note: "Three words change together: these, tickets, are. Many say \"this tickets\"."
      },
      {
        tab: "No count",
        blocks: [
          [
            "small",
            "this"
          ],
          [
            "what",
            "feedback"
          ],
          [
            "verb",
            "is"
          ],
          [
            "when",
            "new"
          ]
        ],
        end: ".",
        say: "This feedback is new.",
        note: "A mass has no plural: \"this\", no -s, and \"is\", however much of it there is."
      },
      {
        tab: "Owner",
        blocks: [
          [
            "who",
            "Meera's"
          ],
          [
            "what",
            "ticket"
          ],
          [
            "verb",
            "is"
          ],
          [
            "when",
            "new"
          ]
        ],
        end: ".",
        say: "Meera's ticket is new.",
        note: "The owner takes 's and stands before the thing. Never leave it out: not \"Meera ticket\"."
      },
      {
        tab: "Owners",
        blocks: [
          [
            "who",
            "the testers'"
          ],
          [
            "what",
            "tickets"
          ],
          [
            "verb",
            "are"
          ],
          [
            "when",
            "new"
          ]
        ],
        end: ".",
        say: "The testers' tickets are new.",
        note: "When the owners already end in -s, add only the apostrophe, after the s."
      }
    ]
  },
  form: [
    [
      "more than one (plural)",
      "-s; -es after s, sh, ch, x, z; -y becomes -ies",
      "bugs, branches, boxes, classes, queries, keys"
    ],
    [
      "irregular plurals",
      "people, children, men, women, feet, lives, halves",
      "Three people joined. Two women lead the team."
    ],
    [
      "you cannot count it (uncountable)",
      "no -s, no a / an, singular verb",
      "The feedback is useful. We need more information."
    ],
    [
      "to count an uncountable noun",
      "a piece of, or a partner you can count",
      "two pieces of feedback, three tools, two days of leave"
    ],
    [
      "technical plurals",
      "criterion / criteria, index / indexes, schema / schemas, matrix / matrices",
      "Both criteria matter. The table has two indexes."
    ],
    [
      "data",
      "no -s; \"the data is\" at work",
      "The data is stored in Mumbai."
    ],
    [
      "short forms and numbers",
      "-s with no apostrophe",
      "three APIs, two PRs, the 2010s"
    ],
    [
      "hundred, thousand, lakh, million after a number",
      "no -s (but: hundreds of users)",
      "two hundred users, five lakh rows"
    ],
    [
      "owner: one person, team or company",
      "owner + 's",
      "Meera's laptop, the client's email, today's stand-up"
    ],
    [
      "owner: a plural in -s",
      "apostrophe after the s",
      "the developers' laptops, the users' data"
    ],
    [
      "owner: a plural with no -s",
      "plural + 's",
      "the children's school, people's names"
    ],
    [
      "a part of a thing",
      "the ... of the ...",
      "the end of the sprint, the top of the page"
    ],
    [
      "pointing: this, that, these, those",
      "this, that + singular; these, those + plural",
      "this ticket, that server, these logs, those two PRs"
    ]
  ],
  rules: [
    {
      r: "Technical plurals: one criterion, two criteria; index, indexes (in maths and for arrays, also indices); schema, schemas; matrix, matrices; analysis, analyses. \"Data\" takes no -s, and \"the data is\" is normal at work.",
      ex: [
        "Price is the main criterion.",
        "We have three criteria for the choice.",
        "This table has two indexes.",
        "The data is stored in Mumbai."
      ],
      not: "We have three criterias for the choice.",
      more: true
    },
    {
      r: "Some nouns have two lives. As a mass: experience, time, work, content, paper. As separate things: an experience, three times, road works, the contents of a file, a research paper.",
      ex: [
        "I have six years of experience.",
        "The outage was a bad experience.",
        "We tried three times."
      ],
      more: true
    },
    {
      r: "A length of time can be an owner too. After one, use 's. After more than one, put the mark after the s.",
      ex: [
        "She has to give a month's notice.",
        "He took two weeks' holiday.",
        "It is an hour's drive from here."
      ],
      more: true
    },
    {
      r: "Some words are a mass in one meaning and can be counted in another. \"Glass\" is the material, and \"a glass\" is for drinking. \"Hair\" is all of it, and \"a hair\" is only one.",
      ex: [
        "The table is made of glass. May I have a glass of water?",
        "Her hair is long. There is a hair in my soup."
      ],
      more: true
    },
    {
      r: "A few more words exist only with -s: regards, credentials, headquarters, earnings, savings, surroundings.",
      ex: [
        "The credentials are in the vault.",
        "All my savings are in this bank."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Cannot count it, or can count it?",
      cols: [
        "uncountable: no -s, no \"a\"",
        "its partner: \"a\", -s, numbers"
      ],
      rows: [
        [
          "feedback",
          "a comment, two comments",
          "Thanks for the feedback. I have two comments."
        ],
        [
          "software",
          "a tool, an app, a program",
          "We use a lot of software: about ten tools."
        ],
        [
          "advice",
          "a tip, a suggestion",
          "She gave me good advice, and one tip I use daily."
        ],
        [
          "information",
          "a detail, a fact",
          "I need some information: three details about the API."
        ],
        [
          "equipment",
          "a device, a machine",
          "The lab has new equipment: two devices arrived today."
        ],
        [
          "work",
          "a task, a job",
          "I have a lot of work: five tasks are due."
        ],
        [
          "leave",
          "a day off, a day of leave",
          "I took two days of leave. Not: two leaves."
        ],
        [
          "code",
          "a file, a function, a line of code",
          "I wrote some code: two functions and a test."
        ]
      ],
      tip: "If you want a number, switch to the partner: not \"three feedbacks\", but \"three comments\" or \"three pieces of feedback\"."
    }
  ],
  say: [
    {
      r: "The plural -s has three sounds. It is s after p, t, k, f and the th of \"month\". It is iz after s, z, sh, ch and j sounds. It is z after everything else.",
      ex: [
        "s: tickets, scripts, clicks",
        "z: bugs, users, files, APIs",
        "iz: branches, classes, pages, patches"
      ]
    },
    {
      r: "Keep the last s when a word ends in several sounds together. \"Tests\" has two s sounds, and \"tasks\" ends in sks.",
      ex: [
        "tests",
        "tasks",
        "requests",
        "scripts"
      ]
    },
    {
      r: "\"This\" is short and ends in s. \"These\" is long and ends in z: dheez. Said alike, the listener cannot tell one from many.",
      ex: [
        "this test: dhis TEST",
        "these tests: dheez TESTS"
      ]
    },
    {
      r: "The owner's 's sounds just like the plural: Meera's with z, Amit's with s, Rakesh's with iz. \"The developer's\" and \"the developers'\" sound the same.",
      ex: [
        "Meera's laptop",
        "Amit's laptop",
        "Rakesh's laptop"
      ]
    },
    {
      r: "Some plurals change their sound: women is WI-min, criteria is kry-TEE-ree-uh, indices is IN-di-seez, analyses is uh-NA-luh-seez.",
      ex: [
        "one woman, two women",
        "one criterion, two criteria",
        "one analysis, two analyses"
      ]
    }
  ],
  traps: [
    {
      wrong: "Please share your feedbacks and suggestions.",
      right: "Please share your feedback and suggestions.",
      note: "\"Feedback\" cannot be counted, so it has no -s. \"Suggestions\" can be counted. (Step 3)",
      habit: true
    },
    {
      wrong: "My luggages are in the car.",
      right: "My luggage is in the car.",
      note: "\"Luggage\" has no -s and takes \"is\". To count, say \"bags\". (Step 3)"
    },
    {
      wrong: "I took two leaves last week.",
      right: "I took two days off last week.",
      note: "\"Leave\" from work cannot be counted. Many offices in India say \"two leaves\", but elsewhere it sounds like leaves on a tree. (Step 4)",
      habit: true
    },
    {
      wrong: "I have a doubt about the bill.",
      right: "I have a question about the bill.",
      note: "In India \"a doubt\" often means a question. Elsewhere it means that you do not believe something. To ask, say \"a question\".",
      habit: true
    },
    {
      wrong: "There are four peoples in my family.",
      right: "There are four people in my family.",
      note: "\"People\" is already more than one person. (Step 2)"
    },
    {
      wrong: "Fresh mango's here!",
      right: "Fresh mangoes here!",
      note: "The mark ' shows an owner. It never makes more than one. (Step 6)"
    },
    {
      wrong: "Please give me this keys.",
      right: "Please give me these keys.",
      note: "\"Keys\" is more than one, so say \"these\", with a long ee and a z. (Step 8)"
    },
    {
      wrong: "Can I borrow your friend bike?",
      right: "Can I borrow your friend's bike?",
      note: "The owner needs 's, also in quick speech. (Step 6)"
    },
    {
      wrong: "Hello, Vikram this side.",
      right: "Hello, this is Vikram.",
      note: "\"This side\" is a habit on calls in India. Elsewhere people say \"This is Vikram\" or \"Vikram here\". (Step 8)",
      habit: true
    },
    {
      wrong: "Two hundreds people came to the wedding.",
      right: "Two hundred people came to the wedding.",
      note: "After a number, \"hundred\" takes no -s. (Step 9)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "Both ___ live near the school.",
      options: [
        "familys",
        "families",
        "family's"
      ],
      answer: 1,
      why: "A final -y after a consonant becomes -ies. The mark in \"family's\" is for an owner only."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "There are twelve ___ in our house during the holidays. (person)",
      answers: [
        "people"
      ],
      why: "In everyday English, the form of \"person\" for more than one is \"people\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "Can you pass me ___ plates on the far table?",
      options: [
        "this",
        "that",
        "these",
        "those"
      ],
      answer: 3,
      why: "More than one plate, and far from the speaker, so: those."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "We went on a three-days trip to Hampi.",
      answers: [
        "We went on a three-day trip to Hampi.",
        "We went on a trip to Hampi for three days."
      ],
      why: "Before a noun, a number and its unit take no -s: a three-day trip. The topic on noun groups has more."
    },
    {
      t: "place",
      stage: 2,
      step: 8,
      words: [
        "Please",
        "post",
        "two",
        "letters",
        "today."
      ],
      gap: 2,
      word: "these",
      options: [
        "this",
        "these",
        "that"
      ],
      why: "Two letters are more than one, so: these. It goes before the number."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "That is my neighbour scooter.",
      answers: [
        "That is my neighbour's scooter.",
        "That is my neighbours' scooter."
      ],
      why: "The scooter belongs to the neighbour, so the owner takes 's."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "the",
        "pharmacy",
        "is",
        "at",
        "the",
        "end",
        "of",
        "the",
        "street"
      ],
      answers: [
        "The pharmacy is at the end of the street."
      ],
      also: [
        "At the end of the street is the pharmacy."
      ],
      why: "A part of a thing takes \"of\": the end of the street."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "The temple gets about three ___ visitors a day. (thousand)",
      answers: [
        "thousand"
      ],
      why: "After a number, \"thousand\" takes no -s."
    },
    {
      t: "choose",
      stage: 2,
      q: "Which one is right?",
      options: [
        "She has to give two week's notice.",
        "She has to give two weeks' notice.",
        "She has to give a two-weeks notice."
      ],
      answer: 1,
      why: "\"Weeks\" already ends in the -s for many, so only the mark is added, after the s."
    },
    {
      t: "fix",
      stage: 3,
      step: 2,
      wrong: "Two womans in the next flat gave me good advices.",
      answers: [
        "Two women in the next flat gave me good advice.",
        "Two women in the next flat gave me some good advice."
      ],
      why: "The form of \"woman\" for more than one is \"women\". \"Advice\" cannot be counted, so it never takes -s."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "This two bags are from Anita house.",
      answers: [
        "These two bags are from Anita's house.",
        "Those two bags are from Anita's house."
      ],
      why: "Two things take \"these\". The owner, Anita, takes 's."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "The childrens school is a ten-minutes walk from my friend house.",
      answers: [
        "The children's school is a ten-minute walk from my friend's house.",
        "The children's school is ten minutes' walk from my friend's house.",
        "The children's school is a ten-minute walk from my friends' house."
      ],
      why: "Both owners take 's: children's, friend's. Before a noun, a number and its unit take no -s: a ten-minute walk."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "Asha says: \"I have some advice for you.\" Does she have one tip or five?",
      options: [
        "Exactly one",
        "More than one",
        "We cannot tell"
      ],
      answer: 2,
      why: "Advice is a mass, like water: the word holds no number. To give a number, she would say \"five tips\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"The girls' room is upstairs.\" How many girls are there?",
      options: [
        "One",
        "More than one",
        "We cannot tell"
      ],
      answer: 1,
      why: "The mark comes after the s, so the owner is more than one: girls. One owner would be \"the girl's room\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "Kavita says: \"Those mangoes look ripe, but these do not.\" Which mangoes are near her?",
      options: [
        "The ones she calls \"these\"",
        "The ones she calls \"those\"",
        "Both groups"
      ],
      answer: 0,
      why: "\"These\" are near her. \"Those\" are further away."
    },
    {
      t: "match",
      stage: 1,
      step: 4,
      left: [
        "luggage",
        "advice",
        "furniture",
        "work"
      ],
      right: [
        "a bag",
        "a suggestion",
        "a chair",
        "a task"
      ],
      why: "Each of these has a partner that you can count. Use the partner when you need \"a\" or a number."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "We bought new furnitures and installed two softwares.",
      answers: [
        "We bought new furniture and installed two apps.",
        "We bought new furniture and installed two programs.",
        "We bought new furniture and installed two tools.",
        "We bought new furniture and installed two applications.",
        "We bought new furniture and installed two pieces of software.",
        "We bought some new furniture and installed two apps.",
        "We bought new furniture and installed two software packages."
      ],
      why: "Furniture and software take no -s. To count software, use a partner: two apps, two programs, two tools."
    },
    {
      stage: 2,
      t: "fill",
      q: "We agreed on one criterion last week and added two more ___ today.",
      answers: [
        "criteria"
      ],
      why: "One criterion, two criteria. The plural has no -s: never \"criterias\"."
    },
    {
      stage: 2,
      t: "choose",
      q: "Which one is right for a database?",
      options: [
        "The table has two indexs.",
        "The table has two indexes.",
        "The table has two index's."
      ],
      answer: 1,
      why: "\"Indexes\" is the everyday plural, and the usual one for databases. \"Indices\" is also right, mostly in maths."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Did you read ___ newspaper? There is a photo of our street. (yesterday)",
      answers: [
        "yesterday's"
      ],
      why: "A day can be an owner: yesterday's newspaper, today's lunch, next week's match."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "Which one is right?",
      options: [
        "We have two TV's.",
        "We have two TVes.",
        "We have two TVs."
      ],
      answer: 2,
      why: "A short form takes a plain -s for more than one. The mark would mean \"belonging to the TV\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "This is the umbrella of Meera.",
      answers: [
        "This is Meera's umbrella.",
        "This umbrella is Meera's."
      ],
      why: "With a person, use 's: Meera's umbrella. \"Of\" is for a part of a thing: the handle of the umbrella."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "Meera's",
        "advice",
        "on",
        "these",
        "two",
        "schools",
        "is",
        "very",
        "useful"
      ],
      answers: [
        "Meera's advice on these two schools is very useful."
      ],
      why: "The owner comes first, with 's. \"Advice\" cannot be counted, so the verb is \"is\", even after \"schools\"."
    },
    {
      t: "dictate",
      stage: 2,
      step: 8,
      say: "These two shirts are dry, but this one is wet.",
      why: "\"These\" has a long ee and ends in z. \"This\" is short and ends in s."
    },
    {
      t: "say",
      stage: 2,
      step: 1,
      text: "These shops sell dresses, watches, toys and books."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "Hello, Vikram this side from the third floor.",
      answers: [
        "Hello, this is Vikram from the third floor.",
        "Hello, Vikram here from the third floor.",
        "Hello, it's Vikram from the third floor.",
        "Hello, I'm Vikram from the third floor."
      ],
      why: "On a call, name yourself with \"this is\". \"This side\" is a habit that listeners outside India do not expect."
    },
    {
      stage: 2,
      t: "fix",
      wrong: "I took three leaves last month.",
      answers: [
        "I took three days of leave last month.",
        "I took three days off last month.",
        "I took three days' leave last month.",
        "I took leave for three days last month.",
        "I was on leave for three days last month."
      ],
      why: "\"Leave\" from work is uncountable. Count the days: three days of leave, or three days off.",
      step: 4
    },
    {
      stage: 3,
      t: "upgrade",
      ask: "A client reviewed your demo and sent comments. Reply: thank them, and say what you will do.",
      plain: "Thanks for your feedbacks and advices. We will update the softwares.",
      answers: [
        "Thank you for your feedback and advice. We will update the software.",
        "Thanks for the feedback and the advice. We will update the software this week.",
        "Thank you for your feedback and suggestions. We will update the app."
      ],
      need: [
        {
          label: "\"feedback\", with no -s",
          any: [
            "feedback",
            "comments",
            "review"
          ]
        },
        {
          label: "\"advice\" with no -s, or \"suggestions\"",
          any: [
            "advice",
            "suggestions",
            "suggestion",
            "tips",
            "guidance",
            "ideas",
            "comments"
          ]
        },
        {
          label: "\"the software\", \"the app\" or \"the tool\"",
          any: [
            "software",
            "app",
            "application",
            "tool",
            "tools",
            "apps",
            "product",
            "build",
            "demo"
          ]
        }
      ],
      avoid: [
        {
          label: "No -s on feedback, advice or software, and no \"a\" before them",
          any: [
            "feedbacks",
            "advices",
            "softwares",
            "a feedback",
            "an advice",
            "a software",
            "informations"
          ]
        }
      ],
      bad: [
        "Thanks for your feedbacks and advice. We will update the software.",
        "Thank you for your feedback and advices. We will update the softwares.",
        "Thank you for a feedback. We will update a software."
      ],
      why: "Feedback, advice and software are uncountable: no -s and no \"a\". \"Suggestions\" and \"comments\" are partners that you can count.",
      step: 3
    },
    {
      t: "build",
      stage: 3,
      step: 3,
      start: "We need advice.",
      why: "Advice stays without -s after \"more\". Two flats take \"these\". The owner takes 's: Meera's uncle.",
      steps: [
        {
          add: "more",
          answers: [
            "We need more advice."
          ],
          bad: [
            "We need more advices.",
            "We need a more advice."
          ]
        },
        {
          add: "on these two flats",
          answers: [
            "We need more advice on these two flats."
          ],
          bad: [
            "We need more advice on this two flats.",
            "We need more advices on these two flats."
          ]
        },
        {
          add: "from Meera's uncle",
          answers: [
            "We need more advice on these two flats from Meera's uncle.",
            "We need more advice from Meera's uncle on these two flats."
          ],
          bad: [
            "We need more advice on these two flats from Meera uncle.",
            "We need more advice on these two flats from the Meera's uncle."
          ]
        }
      ]
    },
    {
      t: "fix",
      stage: 3,
      step: 3,
      wrong: "Thanks for all the advices. These informations are useful, and I have sent both address to Meera brother.",
      answers: [
        "Thanks for all the advice. This information is useful, and I have sent both addresses to Meera's brother.",
        "Thanks for all the advice. The information is useful, and I have sent both addresses to Meera's brother.",
        "Thanks for all the advice. That information is useful, and I have sent both addresses to Meera's brother."
      ],
      why: "Advice and information cannot be counted: no -s, and \"this ... is\". \"Both\" needs addresses. The owner takes 's."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Put the ___ and forks on the table, please. (knife)",
      answers: [
        "knives"
      ],
      why: "The ending -fe changes to -ves: knives."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "I bought three watchs for my cousins.",
      answers: [
        "I bought three watches for my cousins."
      ],
      why: "\"Watch\" ends in ch, so it takes -es: watches."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My childs are at school.",
      answers: [
        "My children are at school.",
        "My child is at school."
      ],
      why: "One child, two children. There is no word \"childs\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "The baby has two new ___. (tooth)",
      answers: [
        "teeth"
      ],
      why: "One tooth, two teeth."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Can you buy two ___ of milk on your way home? (bottle)",
      answers: [
        "bottles"
      ],
      why: "Milk cannot be counted, but bottles can. So \"bottle\" takes the -s."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I can't find ___ glasses. Are they in the car? (my, a or this)",
      answers: [
        "my"
      ],
      why: "\"Glasses\" is always more than one, so \"a\" and \"this\" do not fit."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "This scissors is not sharp.",
      answers: [
        "These scissors are not sharp.",
        "This pair of scissors is not sharp.",
        "The scissors are not sharp.",
        "Those scissors are not sharp."
      ],
      why: "Scissors have two parts, so say \"these scissors are\", or \"this pair of scissors is\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "he",
        "bought",
        "two",
        "pairs",
        "of",
        "jeans"
      ],
      answers: [
        "He bought two pairs of jeans."
      ],
      why: "Jeans cannot take a number alone. Count the pairs: two pairs of jeans."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "Which one sounds natural?",
      options: [
        "I met Sana's father.",
        "I met the father of Sana."
      ],
      answer: 0,
      why: "Sana is a person, so the owner takes 's and comes before the noun."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Wait for me at the top ___ the stairs.",
      answers: [
        "of"
      ],
      why: "The top is a part of the stairs, so use \"of\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "The rent is twenty thousands rupees.",
      answers: [
        "The rent is twenty thousand rupees."
      ],
      why: "After a number, \"thousand\" takes no -s. \"Rupees\" keeps its -s."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "You are packing for a family trip. Write five sentences: how many bags you have, what is in them, whose things they are, and what you still need to buy.",
      min: 5,
      checklist: [
        "No -s and no \"a\" on luggage, food, money, bread, information",
        "Every owner has 's: my daughter's shoes",
        "\"This\" with one thing, \"these\" with more than one"
      ],
      model: "We have three bags and one small suitcase. My daughter's shoes and my son's books are in this blue bag. These two bags are full of clothes, so the rest of the luggage must be light. My wife needs a pair of sunglasses, and I need two bottles of water and some bread. My parents' tickets are in my pocket."
    },
    {
      kind: "speak",
      ask: "On a call, say who you are and report the feedback you got on your last piece of work, in about 30 seconds.",
      secs: 30,
      checklist: [
        "Start with \"This is ...\", not \"... this side\"",
        "feedback, advice and information with no -s",
        "A clear last s on plurals: tests, comments, changes"
      ],
      model: "Hello, this is Vikram from the payments team. Last week I shared the new refund screens with the client's team. Their feedback was positive, and they sent five comments. Two of those comments are about the error messages, so I am changing them today. I also got good advice from Asha on the tests."
    }
  ],
  probe: [
    11,
    17,
    30
  ],
  see: [
    "t:noun-groups",
    "t:a-the",
    "t:much-many",
    "t:agree",
    "t:pronouns",
    "t:writing",
    "l:uncountable-nouns",
    "l:endings-s-ed",
    "u:sn-ending-s",
    "u:sn-ship-sheep",
    "u:sn-clusters"
  ],
  advPractice: [
    9,
    18,
    19
  ]
};
