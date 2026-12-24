// Grammar topic "describing". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every pairing of the first and second choice, for a fix item with two independent corrections.
const pairs = (a, b, f) => a.flatMap(x => b.map(y => f(x, y)));

module.exports = {
  v: 2,
  id: "describing",
  name: "Adjectives and adverbs",
  title: "bored or boring, quick or quickly, very or too",
  level: "core",
  needs: [
    "parts"
  ],
  hook: "A person is bored; a film is boring. A thing is quick; you do it quickly. \"Very\" is strong; \"too\" is a problem.",
  use: "To say what someone or something is like, how you feel, how someone does something, and how strong it is.",
  glance: {
    cols: [
      "You want to say",
      "Use",
      "Example"
    ],
    rows: [
      [
        "What a thing is like",
        "quick, careful, good",
        "She is a *careful* driver."
      ],
      [
        "How someone does it",
        "quickly, carefully, well",
        "She drives *carefully*."
      ],
      [
        "How you feel",
        "-ed",
        "I am *bored*."
      ],
      [
        "What gives the feeling",
        "-ing",
        "The film is *boring*."
      ],
      [
        "Strong",
        "very, really",
        "It is *very* hot."
      ],
      [
        "More than is good",
        "too",
        "It is *too* hot to go out."
      ],
      [
        "As much as you need",
        "... enough",
        "It is warm *enough*."
      ]
    ]
  },
  steps: [
    {
      name: "Where do I put the describing word?",
      say: [
        "Put it *before* the noun, or *after* am, is, are, was and were. It never takes -s, even when the noun does."
      ],
      tables: [
        {
          cols: [
            "Place",
            "Example"
          ],
          rows: [
            [
              "Before the noun",
              "They have a *big* garden."
            ],
            [
              "After is, are, was",
              "The garden is *big*."
            ],
            [
              "With more than one: no -s",
              "They have two *big* gardens."
            ],
            [
              "Two words: what you think, then the fact",
              "a *nice big* garden, a *lovely old* house"
            ],
            [
              "After something, anything, nothing",
              "Let us eat something *light*."
            ]
          ]
        }
      ],
      not: {
        wrong: "She bought two reds sarees.",
        right: "She bought two red sarees."
      },
      try: [
        {
          q: "He has three ___ sisters.",
          options: [
            "young",
            "youngs"
          ],
          answer: 0,
          why: "A describing word never takes -s, also with three sisters."
        },
        {
          q: "Which one is right?",
          options: [
            "We stayed in a hotel cheap.",
            "We stayed in a cheap hotel."
          ],
          answer: 1,
          why: "The describing word goes before the noun: a cheap hotel."
        },
        {
          q: "Is there ___ on TV tonight?",
          options: [
            "good anything",
            "anything good",
            "goods"
          ],
          answer: 1,
          why: "After something, anything and nothing, the describing word comes second."
        }
      ]
    },
    {
      name: "Am I bored or boring?",
      say: [
        "The *-ed* word is how a person feels. The *-ing* word is what gives that feeling. So a film is boring, and you are bored."
      ],
      tables: [
        {
          cols: [
            "How I feel: -ed",
            "What gives the feeling: -ing"
          ],
          rows: [
            [
              "I am *bored*.",
              "This film is *boring*."
            ],
            [
              "I am *interested* in history.",
              "History is *interesting*."
            ],
            [
              "I am *tired*.",
              "The journey was *tiring*."
            ],
            [
              "We were *surprised*.",
              "The news was *surprising*."
            ],
            [
              "The kids are *excited*.",
              "The match was *exciting*."
            ],
            [
              "I was *confused*.",
              "The map was *confusing*."
            ]
          ],
          note: "\"He is boring\" is correct English, but it means that other people get bored when they listen to him."
        }
      ],
      not: {
        wrong: "I am boring. Let us go out.",
        right: "I am bored. Let us go out."
      },
      try: [
        {
          q: "Are you ___ in cricket?",
          options: [
            "interesting",
            "interested"
          ],
          answer: 1,
          why: "It asks how you feel about cricket, so: interested."
        },
        {
          q: "Eight hours on a bus is very ___.",
          options: [
            "tiring",
            "tired"
          ],
          answer: 0,
          why: "The trip gives the feeling, so: tiring. You are tired after it."
        },
        {
          q: "The children were ___ when they saw the elephant.",
          options: [
            "exciting",
            "excite",
            "excited"
          ],
          answer: 2,
          why: "It is how the children felt, so: excited."
        }
      ]
    },
    {
      name: "Do I say quick or quickly?",
      say: [
        "Ask what you describe. A person or a thing: *quick*, *careful*, *quiet*. How someone does an action: add *-ly*: *quickly*, *carefully*, *quietly*."
      ],
      tables: [
        {
          cols: [
            "The person or thing",
            "The action"
          ],
          rows: [
            [
              "It was a *quick* lunch.",
              "We ate *quickly*."
            ],
            [
              "He is a *careful* driver.",
              "He drives *carefully*."
            ],
            [
              "The baby is *quiet*.",
              "Please speak *quietly*."
            ],
            [
              "The answer is *clear*.",
              "She explained it *clearly*."
            ]
          ]
        },
        {
          title: "Use the -ly word also before a describing word",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "a *really* nice person",
              "how nice"
            ],
            [
              "The hotel is *fully* booked.",
              "how booked: no room is left"
            ],
            [
              "The bag is *badly* made.",
              "how it was made"
            ]
          ]
        }
      ],
      not: {
        wrong: "Please read the form careful.",
        right: "Please read the form carefully."
      },
      try: [
        {
          q: "He closed the door ___.",
          options: [
            "quiet",
            "quietly"
          ],
          answer: 1,
          why: "It says how he closed it, so the word takes -ly."
        },
        {
          q: "She has a ___ voice.",
          options: [
            "soft",
            "softly"
          ],
          answer: 0,
          why: "It describes her voice, a thing, so there is no -ly."
        },
        {
          q: "It rained ___ last night.",
          options: [
            "heavy",
            "heavily"
          ],
          answer: 1,
          why: "It says how it rained, so: heavily. But \"heavy rain\", because rain is a noun there."
        }
      ]
    },
    {
      name: "How do I spell the -ly word?",
      say: [
        "Most words only add *-ly*. Three groups need a small change."
      ],
      tables: [
        {
          cols: [
            "The word",
            "What to do",
            "Examples"
          ],
          rows: [
            [
              "Most words",
              "add -ly",
              "slow, slow*ly*. careful, careful*ly*. safe, safe*ly*."
            ],
            [
              "Ends in -y",
              "change y to -ily",
              "easy, eas*ily*. happy, happ*ily*. heavy, heav*ily*."
            ],
            [
              "Ends in a consonant + -le",
              "change e to y",
              "simple, simp*ly*. gentle, gent*ly*. possible, possib*ly*."
            ],
            [
              "Ends in -ic",
              "add -ally",
              "automatic, automatic*ally*. basic, basic*ally*."
            ]
          ],
          note: "\"Careful\" ends in l, so \"carefully\" has two: careful + ly. A consonant is any letter except a, e, i, o and u."
        }
      ],
      not: {
        wrong: "I found the house easyly.",
        right: "I found the house easily."
      },
      try: [
        {
          q: "They lived ___ for many years. (happy)",
          options: [
            "happyly",
            "happily",
            "happly"
          ],
          answer: 1,
          why: "The y at the end changes to i, and then you add -ly."
        },
        {
          q: "Hold the baby ___. (gentle)",
          options: [
            "gently",
            "gentlely"
          ],
          answer: 0,
          why: "The e at the end of \"gentle\" changes to y: gently."
        },
        {
          q: "Drive ___! (safe)",
          options: [
            "safly",
            "safely"
          ],
          answer: 1,
          why: "\"Safe\" keeps its e and only adds -ly."
        }
      ]
    },
    {
      name: "Is it good or well, hard or hardly?",
      say: [
        "A few common words are different. For an action, *good* becomes *well*. *Fast*, *hard*, *late* and *early* do not change. *Hardly* and *lately* are other words with other meanings."
      ],
      tables: [
        {
          cols: [
            "The person or thing",
            "The action"
          ],
          rows: [
            [
              "She is a *good* singer.",
              "She sings *well*."
            ],
            [
              "It is a *fast* car.",
              "He drives *fast*."
            ],
            [
              "It is *hard* work.",
              "He works *hard*."
            ],
            [
              "We had a *late* dinner.",
              "We ate *late*."
            ],
            [
              "I took an *early* train.",
              "I got up *early*."
            ]
          ]
        },
        {
          title: "Take care with these",
          cols: [
            "Word",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "hardly",
              "almost not",
              "I *hardly* know him."
            ],
            [
              "lately",
              "in the last few weeks",
              "Have you seen her *lately*?"
            ]
          ]
        }
      ],
      not: {
        wrong: "She cooks very good.",
        right: "She cooks very well."
      },
      try: [
        {
          q: "You speak Kannada very ___.",
          options: [
            "good",
            "well"
          ],
          answer: 1,
          why: "It says how you speak, an action, so \"good\" becomes \"well\"."
        },
        {
          q: "Slow down! You are driving too ___.",
          options: [
            "fastly",
            "fast"
          ],
          answer: 1,
          why: "\"Fast\" is the same for a car and for driving. There is no word \"fastly\"."
        },
        {
          q: "\"I hardly slept last night.\" How much sleep was it?",
          options: [
            "Almost none",
            "A lot"
          ],
          answer: 0,
          why: "\"Hardly\" means almost not. For a deep sleep, say \"I slept well\"."
        }
      ]
    },
    {
      name: "It looks good, or it looks well?",
      say: [
        "After *look, sound, feel, smell, taste, seem, get* and *become*, use the word with no -ly. It describes the thing, not an action. Test it: put \"is\" there. \"The soup *is* good\", so \"The soup *tastes* good\"."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Example"
          ],
          rows: [
            [
              "look",
              "You look *tired*. Sit down."
            ],
            [
              "sound",
              "That sounds *great*."
            ],
            [
              "feel",
              "This cloth feels *soft*."
            ],
            [
              "smell, taste",
              "The biryani smells *wonderful*."
            ],
            [
              "seem",
              "He seems *nice*."
            ],
            [
              "get, become",
              "It is getting *dark*."
            ]
          ],
          note: "About health, you can say \"I don't feel well\" and \"You don't look well\"."
        }
      ],
      not: {
        wrong: "This mango tastes sweetly.",
        right: "This mango tastes sweet."
      },
      try: [
        {
          q: "Your plan sounds ___.",
          options: [
            "nicely",
            "nice"
          ],
          answer: 1,
          why: "Your plan is nice. \"Sounds\" describes the plan, so there is no -ly."
        },
        {
          q: "These roses smell ___.",
          options: [
            "lovely",
            "goodly",
            "nicely"
          ],
          answer: 0,
          why: "\"The roses are lovely\" works, so say: they smell lovely. Here the -ly is part of the word, as in \"friendly\"."
        },
        {
          q: "Go home. You do not look ___.",
          options: [
            "well",
            "goodly"
          ],
          answer: 0,
          why: "For health, \"well\" is the right word after look and feel."
        }
      ]
    },
    {
      name: "How do I make it stronger or softer?",
      say: [
        "Put *very*, *really*, *quite* or *a bit* before the describing word. Do not add \"much\" there. *Very much* goes with a verb, at the end."
      ],
      tables: [
        {
          cols: [
            "How strong",
            "Say",
            "Example"
          ],
          rows: [
            [
              "A little",
              "a bit",
              "The room is *a bit* small."
            ],
            [
              "Medium",
              "quite",
              "The test was *quite* easy."
            ],
            [
              "Strong",
              "very, really",
              "The view is *very* beautiful. It is *really* nice."
            ],
            [
              "With a verb",
              "very much, a lot",
              "I like this place *very much*. I miss her *a lot*."
            ]
          ],
          note: "\"Quite good\" is medium praise in Britain. In America it means \"very good\"."
        },
        {
          title: "Some words already have \"very\" inside: with them, say really",
          cols: [
            "The word",
            "It means",
            "Say"
          ],
          rows: [
            [
              "excellent",
              "very good",
              "*really* excellent"
            ],
            [
              "huge",
              "very big",
              "*really* huge"
            ],
            [
              "terrible",
              "very bad",
              "*really* terrible"
            ]
          ]
        }
      ],
      not: {
        wrong: "I am very much happy today.",
        right: "I am very happy today."
      },
      try: [
        {
          q: "The water is ___ cold.",
          options: [
            "very",
            "very much"
          ],
          answer: 0,
          why: "Before a describing word, say \"very\" alone."
        },
        {
          q: "I like your balcony ___.",
          options: [
            "very",
            "very much"
          ],
          answer: 1,
          why: "\"Like\" is a verb, so it takes \"very much\" at the end."
        },
        {
          q: "\"The flat is a bit far from the station.\" How far is it?",
          options: [
            "Very far",
            "A little far"
          ],
          answer: 1,
          why: "\"A bit\" makes the word softer: a little."
        }
      ]
    },
    {
      name: "Do I say very or too?",
      say: [
        "*Very* only makes the word stronger. *Too* means *more than is good*: there is a problem. After \"too\", you can say what is not possible: *too* + word + *to* + verb."
      ],
      tables: [
        {
          cols: [
            "Strong, no problem: very",
            "A problem: too"
          ],
          rows: [
            [
              "This shirt is *very* big. I like it.",
              "This shirt is *too* big. I need a smaller one."
            ],
            [
              "The tea is *very* hot.",
              "The tea is *too* hot *to* drink."
            ],
            [
              "The film was *very* long.",
              "The film was *too* long. I fell asleep."
            ]
          ],
          note: "Before a noun, say \"too much\" or \"too many\": too much noise, too many people."
        }
      ],
      not: {
        wrong: "Thank you for the gift. It is too useful.",
        right: "Thank you for the gift. It is very useful."
      },
      to: [
        "much-many"
      ],
      try: [
        {
          q: "I can't lift this box. It is ___ heavy.",
          options: [
            "very much",
            "too",
            "enough"
          ],
          answer: 1,
          why: "The weight stops you, so it is a problem: too heavy."
        },
        {
          q: "You loved the wedding. Which one is clear praise, in every country?",
          options: [
            "It was too beautiful.",
            "It was very beautiful."
          ],
          answer: 1,
          why: "To praise, say \"very\" or \"really\". \"Too\" makes people wait for a problem."
        },
        {
          q: "He is ___ to drive. He is only fifteen.",
          options: [
            "too young",
            "too much young"
          ],
          answer: 0,
          why: "Before a describing word, say \"too\" alone. \"Too young to drive\" says what is not possible."
        }
      ]
    },
    {
      name: "Where do I put enough?",
      say: [
        "*Enough* means as much as you need. It goes *after* a describing word, but *before* a noun. Then say what it is enough for: *for* + noun, or *to* + verb."
      ],
      tables: [
        {
          cols: [
            "With",
            "Place",
            "Example"
          ],
          rows: [
            [
              "A describing word",
              "after it",
              "Is the water hot *enough*?"
            ],
            [
              "An action word",
              "after it",
              "You are not walking fast *enough*."
            ],
            [
              "A noun",
              "before it",
              "We have *enough* milk."
            ],
            [
              "for + noun",
              "at the end",
              "The car is big enough *for five people*."
            ],
            [
              "to + verb",
              "at the end",
              "She is old enough *to vote*."
            ]
          ]
        }
      ],
      not: {
        wrong: "This room is not enough big.",
        right: "This room is not big enough."
      },
      try: [
        {
          q: "He is not ___ to reach the shelf.",
          options: [
            "enough tall",
            "tall enough"
          ],
          answer: 1,
          why: "\"Tall\" is a describing word, so \"enough\" comes after it."
        },
        {
          q: "Do we have ___ for the taxi?",
          options: [
            "enough cash",
            "cash enough"
          ],
          answer: 0,
          why: "\"Cash\" is a noun, so \"enough\" comes before it."
        },
        {
          q: "Is it warm enough ___ in the sea?",
          options: [
            "for swim",
            "swimming",
            "to swim"
          ],
          answer: 2,
          why: "Before a verb, use \"to\": warm enough to swim."
        }
      ]
    },
    {
      name: "Do I say so or such?",
      say: [
        "Both show a strong feeling. Look at what comes next. A describing word alone: *so*. A describing word with a noun: *such a*. With more than one, or a noun you do not count: *such*."
      ],
      tables: [
        {
          cols: [
            "What comes next",
            "Say",
            "Example"
          ],
          rows: [
            [
              "Only a describing word",
              "so",
              "Your son is *so* tall!"
            ],
            [
              "A word like well, fast",
              "so",
              "You cook *so* well."
            ],
            [
              "a + noun",
              "such a",
              "It was *such a* nice evening."
            ],
            [
              "More than one, or not counted",
              "such",
              "They are *such* kind people. It is *such* good news."
            ],
            [
              "much, many",
              "so",
              "Thank you *so* much. There are *so* many flies."
            ]
          ],
          note: "For a result, add \"that\": \"I was so tired that I slept in my clothes.\" In speech, you can leave \"that\" out."
        }
      ],
      not: {
        wrong: "It was a so nice day.",
        right: "It was such a nice day."
      },
      try: [
        {
          q: "Your house is ___ clean!",
          options: [
            "such",
            "so"
          ],
          answer: 1,
          why: "No noun comes after \"clean\", so: so clean."
        },
        {
          q: "He is ___ good boy.",
          options: [
            "so",
            "such",
            "such a"
          ],
          answer: 2,
          why: "\"Good boy\" has a noun, one boy, so: such a good boy."
        },
        {
          q: "We had ___ bad weather in Shimla.",
          options: [
            "such",
            "such a"
          ],
          answer: 0,
          why: "Weather is not counted, so there is no \"a\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "This dal is really good.",
        "It's too hot in here. Can you open the window?",
        "I'm a bit tired today.",
        "Is the tea sweet enough?"
      ]
    },
    {
      name: "In shops",
      ex: [
        "It's too expensive for me.",
        "Do you have something cheaper?",
        "These shoes are a bit tight.",
        "That looks nice on you."
      ]
    },
    {
      name: "At the doctor",
      ex: [
        "I don't feel well.",
        "I haven't slept well lately.",
        "I'm worried about my knee.",
        "My leg hurts really badly."
      ]
    },
    {
      name: "At work",
      ex: [
        "That sounds good to me.",
        "Could you speak a bit more slowly, please?",
        "It works well on my phone.",
        "I'm quite busy this morning."
      ]
    }
  ],
  talk: {
    title: "A short talk: after a trip",
    lines: [
      [
        "Zoya",
        "How was Munnar? You look *tired*!"
      ],
      [
        "Dev",
        "I am. The bus ride was *so tiring*. But it was *such a beautiful* place."
      ],
      [
        "Zoya",
        "Was it cold?"
      ],
      [
        "Dev",
        "*Very* cold at night. My jacket wasn't *warm enough*."
      ],
      [
        "Zoya",
        "And the hotel?"
      ],
      [
        "Dev",
        "*Really nice*. The food tasted *great*, and they looked after us *well*."
      ],
      [
        "Zoya",
        "I'm *interested*. Was it expensive?"
      ],
      [
        "Dev",
        "*A bit*. But it isn't *too* expensive if you book *early*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Saying how you feel, and what caused it",
        r: "Use -ed for the person who has the feeling, and -ing for the thing that causes it.",
        ex: [
          "I am interested in the role.",
          "The meeting was boring.",
          "The error message is confusing."
        ]
      },
      {
        name: "Describing a person or a thing",
        r: "Use an adjective, before the noun or after be, look, feel, seem and sound.",
        ex: [
          "We ordered two new laptops.",
          "The new design looks good.",
          "That sounds great."
        ]
      },
      {
        name: "Saying how something is done",
        r: "Use an adverb, most often with -ly.",
        ex: [
          "Please read the email carefully.",
          "She explained the design clearly.",
          "Vikram speaks English well."
        ]
      },
      {
        name: "Making a description stronger or softer",
        r: "\"Very\" and \"really\" make it stronger. \"A bit\", \"quite\" and \"fairly\" make it softer.",
        ex: [
          "The new server is very fast.",
          "This is a really useful tool.",
          "The test server is a bit slow today."
        ]
      },
      {
        name: "More than is good: a problem",
        r: "Say \"too\". After it you can say what cannot happen: too + adjective + to + verb.",
        ex: [
          "This laptop is too slow for video calls.",
          "It is too late to change the design.",
          "I am too tired to review this now."
        ]
      },
      {
        name: "As much as is needed",
        r: "Say \"enough\" after the adjective or the adverb.",
        ex: [
          "The connection is fast enough for a video call.",
          "She is experienced enough to lead the team."
        ]
      },
      {
        name: "A strong feeling, or a result",
        r: "Say \"so\" with an adjective, or \"such a\" with an adjective and a noun.",
        ex: [
          "The build was so slow that we missed the release.",
          "She gave such useful feedback.",
          "Thank you so much."
        ]
      }
    ],
    no: [
      {
        name: "Comparing two things",
        ex: "The new build is much faster.",
        t: "compare"
      },
      {
        name: "\"Too much\" or \"too many\" before a noun",
        ex: "We have too many meetings.",
        t: "much-many"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "person or thing",
      verb: "verb",
      what: "adjective",
      small: "very, too",
      when: "adverb"
    },
    frames: [
      {
        tab: "boring",
        blocks: [
          [
            "who",
            "the meeting"
          ],
          [
            "verb",
            "was"
          ],
          [
            "what",
            "boring"
          ]
        ],
        end: ".",
        say: "The meeting was boring.",
        note: "The -ing form describes the thing that causes the feeling."
      },
      {
        tab: "bored",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "was"
          ],
          [
            "what",
            "bored"
          ]
        ],
        end: ".",
        say: "I was bored.",
        note: "The -ed form says how a person feels. \"I am boring\" means that you bore other people."
      },
      {
        tab: "quick",
        blocks: [
          [
            "who",
            "her reply"
          ],
          [
            "verb",
            "was"
          ],
          [
            "what",
            "quick"
          ]
        ],
        end: ".",
        say: "Her reply was quick.",
        note: "After \"was\", an adjective describes the thing: the reply."
      },
      {
        tab: "quickly",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "replied"
          ],
          [
            "when",
            "quickly"
          ]
        ],
        end: ".",
        say: "She replied quickly.",
        note: "After an action, an adverb says how it was done: the adjective + -ly."
      },
      {
        tab: "too",
        blocks: [
          [
            "who",
            "the meeting"
          ],
          [
            "verb",
            "was"
          ],
          [
            "small",
            "too"
          ],
          [
            "what",
            "long"
          ]
        ],
        end: ".",
        say: "The meeting was too long.",
        note: "\"too\" means more than is good, so this is a complaint. For praise, say \"very good\", not \"too good\"."
      }
    ]
  },
  form: [
    [
      "how a person feels",
      "-ed",
      "I am bored. She is interested in the role."
    ],
    [
      "what causes the feeling",
      "-ing",
      "The meeting is boring. The role is interesting."
    ],
    [
      "describing a noun",
      "adjective before the noun, or after be: never with -s",
      "two new laptops; the laptops are new"
    ],
    [
      "how an action is done",
      "adverb: adjective + -ly",
      "She explained it clearly."
    ],
    [
      "spelling of -ly",
      "easy, easily; simple, simply; automatic, automatically",
      "The job runs automatically."
    ],
    [
      "no -ly",
      "good, well; fast, hard, late and early stay the same",
      "She codes well. He works hard."
    ],
    [
      "after be, look, feel, seem, sound, become, get",
      "adjective, not adverb",
      "It looks good. That sounds great."
    ],
    [
      "before an adjective or a third form",
      "adverb",
      "really useful, well written, fully tested"
    ],
    [
      "strong / a problem",
      "very + adjective / too + adjective",
      "very fast; too slow to use"
    ],
    [
      "as much as is needed",
      "adjective + enough; enough + noun",
      "fast enough; enough time"
    ],
    [
      "a result",
      "so + adjective; such + a + adjective + noun",
      "so slow that we gave up; such a slow build"
    ],
    [
      "with a verb / with a noun",
      "very much / too much, too many",
      "I like it very much. too much work, too many meetings"
    ]
  ],
  rules: [
    {
      r: "With two or more adjectives, a number comes first, then your opinion, then the facts: size, age, colour, origin. Say \"the first two days\" and \"the last three releases\", with the number second.",
      ex: [
        "It is a nice big monitor.",
        "We shipped two useful new features.",
        "The first two days are for setup."
      ],
      not: "The two first days are for setup.",
      more: true
    },
    {
      r: "Some adjectives already mean \"very\": excellent, perfect, essential, impossible, huge. Make them stronger with absolutely or really, not with \"very\".",
      ex: [
        "A backup is absolutely essential.",
        "That is a really excellent idea.",
        "You are absolutely right."
      ],
      not: "The demo was very excellent.",
      more: true
    },
    {
      r: "A few words in -ly are adjectives: friendly, lovely, costly, lively. They have no adverb, so say \"in a friendly way\". Daily, weekly, monthly and early are both adjective and adverb.",
      ex: [
        "The support team is very friendly.",
        "She answered in a friendly way.",
        "We have a weekly review. We meet weekly."
      ],
      not: "He spoke to us very friendly.",
      more: true
    },
    {
      r: "After \"too\" and \"enough\", \"for\" can name the person: too heavy for me to lift, easy enough for a child to use.",
      ex: [
        "This bag is too heavy for me to carry.",
        "The app is easy enough for my father to use."
      ],
      more: true
    },
    {
      r: "\"Slow\", \"quick\" and \"loud\" are often used for actions in speech and on signs: \"Drive slow\". In careful speech and in writing, say slowly, quickly and loudly.",
      ex: [
        "Drive slowly near the school.",
        "Please don't talk so loudly."
      ],
      more: true
    },
    {
      r: "With \"very much\", one use before an -ed word is right in formal English: when you thank someone.",
      ex: [
        "Your help is very much appreciated."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Adjective or adverb?",
      cols: [
        "adjective: describes a person or thing",
        "adverb: describes an action"
      ],
      rows: [
        [
          "a quick fix",
          "She fixed it quickly.",
          "The fix is quick. The fixing was done quickly."
        ],
        [
          "The build is slow.",
          "The build runs slowly.",
          "After \"is\", describe the build. After \"runs\", describe the running."
        ],
        [
          "Her English is good.",
          "She speaks English well.",
          "Good becomes well."
        ],
        [
          "a hard problem",
          "We worked hard.",
          "The same word. \"We hardly worked\" means we did almost nothing."
        ],
        [
          "a late reply",
          "He replied late.",
          "The same word. \"Lately\" means in recent days or weeks."
        ],
        [
          "The code looks clean.",
          "Look carefully at line 40.",
          "Look meaning \"seem\" takes an adjective. Look meaning \"use your eyes\" takes an adverb."
        ],
        [
          "I feel good about the plan.",
          "I do not feel well today.",
          "\"Well\" is also an adjective, mainly for health."
        ]
      ],
      tip: "Put \"is\" in place of the verb. If the sentence still makes sense, you need the adjective: \"It looks good\" becomes \"It is good\"."
    }
  ],
  say: [
    {
      r: "The ending -ed is an extra syllable only after t or d: excited, disappointed. In bored, tired, confused and surprised it is one d sound, with no extra vowel.",
      ex: [
        "I was bored. (BAWD, one syllable)",
        "We were confused. (kuhn-FYOOZD)",
        "She was excited. (ik-SY-tid)"
      ]
    },
    {
      r: "Interesting and interested usually have three syllables each, not four. The \"e\" after the t is mostly silent.",
      ex: [
        "That is an interesting question. (IN-truh-sting)",
        "I am interested in the role. (IN-truh-stid)"
      ]
    },
    {
      r: "In a word that ends in -ically, the \"a\" is silent: say ik-lee. The -ly is always weak.",
      ex: [
        "Basically, the cache was never cleared. (BAY-sik-lee)",
        "The job runs automatically. (aw-tuh-MAT-ik-lee)",
        "Technically, both answers are right. (TEK-nik-lee)"
      ]
    },
    {
      r: "\"Too\" is said strongly, because it carries the complaint. The \"to\" before a verb is weak and quick: tuh.",
      ex: [
        "The file is too large to send. (TOO LAHJ tuh SEND)",
        "It is too late to change it."
      ]
    },
    {
      r: "\"Enough\" has its strong part at the end, and the gh is an f sound: i-NUF. It joins the word before it.",
      ex: [
        "fast enough (FAHST i-NUF)",
        "Is it good enough to ship?",
        "We have enough time."
      ]
    }
  ],
  traps: [
    {
      wrong: "The food was too good!",
      right: "The food was very good!",
      note: "In India, \"too good\" is praise. Elsewhere \"too\" means a problem, so people wait for the \"but\". (Step 8)",
      habit: true
    },
    {
      wrong: "I am too much busy this week.",
      right: "I am too busy this week.",
      note: "\"Too much\" goes before a noun: too much work. Before \"busy\", say only \"too\". (Step 8)",
      habit: true
    },
    {
      wrong: "I am very much tired today.",
      right: "I am very tired today.",
      note: "\"Very much\" goes with a verb: I like it very much. (Step 7)",
      habit: true
    },
    {
      wrong: "I am boring at home.",
      right: "I am bored at home.",
      note: "\"I am boring\" says that other people find you dull. Your own feeling takes -ed. (Step 2)"
    },
    {
      wrong: "He works very hardly.",
      right: "He works very hard.",
      note: "\"Hardly\" means almost not, so \"he hardly works\" means he does almost nothing. (Step 5)"
    },
    {
      wrong: "My son runs very fastly.",
      right: "My son runs very fast.",
      note: "\"Fast\" stays the same for an action. There is no word \"fastly\". (Step 5)",
      habit: true
    },
    {
      wrong: "She speaks English very good.",
      right: "She speaks English very well.",
      note: "It says how she speaks, so \"good\" becomes \"well\". (Step 5)"
    },
    {
      wrong: "This dress looks beautifully.",
      right: "This dress looks beautiful.",
      note: "Test it with \"is\": the dress is beautiful. So there is no -ly. (Step 6)"
    },
    {
      wrong: "My room is not enough big for two beds.",
      right: "My room is not big enough for two beds.",
      note: "\"Enough\" goes after a describing word, and before a noun. (Step 9)"
    },
    {
      wrong: "I am interesting in this job.",
      right: "I am interested in this job.",
      note: "You have the feeling, so it takes -ed. The job is interesting. (Step 2)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "The wedding speech was long and ___.",
      options: [
        "bored",
        "boring"
      ],
      answer: 1,
      why: "The speech gives the feeling, so it takes -ing: boring. The guests were bored."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "I am ___ in old coins.",
      options: [
        "interested",
        "interesting"
      ],
      answer: 0,
      why: "It is how a person feels, so it takes -ed: interested. The coins are interesting."
    },
    {
      t: "fill",
      stage: 2,
      q: "Please check the numbers ___ before you send the report. (careful)",
      answers: [
        "carefully"
      ],
      why: "It says how to check, an action, so it takes -ly: carefully.",
      step: 3
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Joseph speaks Hindi very good.",
      answers: [
        "Joseph speaks Hindi very well.",
        "Joseph speaks Hindi really well.",
        "Joseph speaks Hindi well.",
        "Joseph speaks very good Hindi.",
        "Joseph speaks really good Hindi.",
        "Joseph speaks good Hindi.",
        "Joseph's Hindi is very good."
      ],
      why: "It says how he speaks, so \"good\" becomes \"well\". \"Very good Hindi\" is right too, because there \"good\" describes the Hindi.",
      step: 5
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "the",
        "room",
        "is",
        "not",
        "big",
        "enough",
        "for",
        "ten",
        "people"
      ],
      answers: [
        "The room is not big enough for ten people."
      ],
      why: "\"Enough\" goes after a describing word: big enough. Then \"for\" says who needs it.",
      step: 9
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "This table is ___ big to go through the door.",
      options: [
        "very",
        "too",
        "enough"
      ],
      answer: 1,
      why: "The size stops you, so it is a problem: too big. After it comes \"to\" + verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "The new curtains look nicely in this room.",
      answers: [
        "The new curtains look nice in this room.",
        "The new curtains look good in this room.",
        "The new curtains look great in this room.",
        "The new curtains look lovely in this room.",
        "The new curtains look beautiful in this room."
      ],
      why: "The curtains are nice. After \"look\", the word describes the curtains, so there is no -ly."
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "We",
        "do",
        "not",
        "have",
        "blankets",
        "for",
        "all",
        "the",
        "guests."
      ],
      gap: 4,
      word: "enough",
      why: "\"Enough\" goes before a noun: enough blankets. After a describing word it comes second: warm enough."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Arjun arrived ___ again: the film was already half over. (late)",
      answers: [
        "late"
      ],
      why: "\"Late\" stays the same for an action. \"Lately\" means in the last few weeks."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "I am very much tired because the walk was too much long.",
      answers: [
        "I am very tired because the walk was too long.",
        "I am very tired because the walk was very long.",
        "I am very tired because the walk was so long.",
        "I am very tired because the walk was really long.",
        "I am very tired because the walk was extremely long.",
        "I am very tired because the walk was quite long.",
        "I am so tired because the walk was too long.",
        "I am so tired because the walk was very long.",
        "I am so tired because the walk was so long.",
        "I am so tired because the walk was really long.",
        "I am so tired because the walk was extremely long.",
        "I am so tired because the walk was quite long.",
        "I am really tired because the walk was too long.",
        "I am really tired because the walk was very long.",
        "I am really tired because the walk was so long.",
        "I am really tired because the walk was really long.",
        "I am really tired because the walk was extremely long.",
        "I am really tired because the walk was quite long.",
        "I am too tired because the walk was too long.",
        "I am too tired because the walk was very long.",
        "I am too tired because the walk was so long.",
        "I am too tired because the walk was really long.",
        "I am too tired because the walk was extremely long.",
        "I am too tired because the walk was quite long.",
        "I am extremely tired because the walk was too long.",
        "I am extremely tired because the walk was very long.",
        "I am extremely tired because the walk was so long.",
        "I am extremely tired because the walk was really long.",
        "I am extremely tired because the walk was extremely long.",
        "I am extremely tired because the walk was quite long.",
        "I am quite tired because the walk was too long.",
        "I am quite tired because the walk was very long.",
        "I am quite tired because the walk was so long.",
        "I am quite tired because the walk was really long.",
        "I am quite tired because the walk was extremely long.",
        "I am quite tired because the walk was quite long."
      ],
      why: "Before a describing word, say \"very\" or \"too\" alone, with no \"much\": very tired, too long."
    },
    {
      t: "choose",
      stage: 3,
      step: 2,
      q: "Which one is right?",
      options: [
        "The form was so confused that I could hardly fill it in.",
        "The form was so confusing that I could hard fill it in.",
        "The form was so confusing that I could hardly fill it in."
      ],
      answer: 2,
      why: "The form gives the feeling: confusing. \"Could hardly\" means almost could not."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "The team worked very hardly this month, so everyone feels tiring.",
      answers: [
        "The team worked very hard this month, so everyone feels tired.",
        "The team worked really hard this month, so everyone feels tired.",
        "The team worked hard this month, so everyone feels tired.",
        "The team has worked very hard this month, so everyone feels tired.",
        "The team has worked really hard this month, so everyone feels tired.",
        "The team has worked hard this month, so everyone feels tired.",
        "The team worked very hard this month, so everyone is tired.",
        "The team worked really hard this month, so everyone is tired.",
        "The team worked hard this month, so everyone is tired.",
        "The team has worked very hard this month, so everyone is tired.",
        "The team has worked really hard this month, so everyone is tired.",
        "The team has worked hard this month, so everyone is tired."
      ],
      why: "\"Hard\" stays the same for an action, and \"hardly\" means almost not. How people feel takes -ed: tired.",
      step: 5
    },
    {
      t: "choose",
      stage: 1,
      q: "A colleague says: \"Rohan is boring.\" What does she mean?",
      options: [
        "Rohan has nothing to do and feels bored.",
        "Other people find Rohan dull.",
        "Rohan is tired of his work."
      ],
      answer: 1,
      why: "\"Boring\" describes the cause of the feeling, so Rohan makes other people bored. His own feeling would be \"Rohan is bored\".",
      step: 2
    },
    {
      t: "choose",
      stage: 1,
      q: "Your manager in London writes: \"The report is too detailed.\" Is she pleased?",
      options: [
        "No: it has more detail than she wants.",
        "Yes: she is praising the detail.",
        "We cannot tell from this sentence."
      ],
      answer: 0,
      why: "\"Too\" means more than is good. For praise she would write \"very detailed\" or \"really detailed\".",
      step: 8
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"He hardly studied for the exam.\" How much did he study?",
      options: [
        "A lot, with great effort.",
        "Exactly as much as he needed.",
        "Almost not at all."
      ],
      answer: 2,
      why: "\"Hardly\" means almost not. For a lot of effort, say \"He studied hard\"."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "bored",
        "boring",
        "hard",
        "hardly",
        "lately"
      ],
      right: [
        "how you feel in a dull meeting",
        "what a dull meeting is",
        "with a lot of effort",
        "almost not",
        "in recent days or weeks"
      ],
      why: "The ending changes the meaning: -ed is the feeling, and -ing is what gives it. \"Hardly\" and \"lately\" do not mean \"hard\" and \"late\".",
      step: 5
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "The lights go off ___ at midnight. (automatic)",
      answers: [
        "automatically"
      ],
      why: "A word in -ic adds -ally: automatically, basically."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "My grandmother sings really ___. (good)",
      answers: [
        "well"
      ],
      why: "It says how she sings, so \"good\" becomes \"well\". Her voice is good; she sings well."
    },
    {
      t: "choose",
      stage: 2,
      q: "The plan sounds ___ to me.",
      options: [
        "well",
        "nicely",
        "good"
      ],
      answer: 2,
      why: "After \"sound\", there is no -ly, because the word describes the plan. Test it with \"is\": the plan is good.",
      step: 6
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "it",
        "was",
        "such",
        "a",
        "long",
        "meeting",
        "that",
        "I",
        "missed",
        "lunch"
      ],
      answers: [
        "It was such a long meeting that I missed lunch."
      ],
      why: "\"Long meeting\" has a noun, one meeting, so: such a long meeting. With no noun it would be \"so long\".",
      step: 10
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The house is good built and full furnished.",
      answers: [
        "The house is well built and fully furnished."
      ],
      why: "These words say how it was built and how furnished it is: well built, fully furnished."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "The",
        "two",
        "days",
        "of",
        "the",
        "sprint",
        "are",
        "for",
        "planning."
      ],
      gap: 1,
      word: "first",
      why: "\"First\", \"last\" and \"next\" go before a number: the first two days, the last three releases."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Thanks for the session. It was too useful.",
      answers: [
        "Thanks for the session. It was very useful.",
        "Thanks for the session. It was really useful.",
        "Thanks for the session. It was so useful.",
        "Thanks for the session. It was extremely useful.",
        "Thanks for the session. It was useful.",
        "Thanks for the session. It was very good.",
        "Thanks for the session. It was really good."
      ],
      why: "\"Too\" means more than is good, so it does not go with thanks. For praise, say very, really or so."
    },
    {
      t: "dictate",
      stage: 3,
      say: "The file is too large to upload.",
      why: "Two words sound alike here. \"Too\" is strong and long. The \"to\" before the verb is weak and quick.",
      step: 8
    },
    {
      t: "build",
      stage: 3,
      step: 9,
      start: "The car is big.",
      steps: [
        {
          add: "enough",
          answers: [
            "The car is big enough."
          ],
          bad: [
            "The car is enough big."
          ]
        },
        {
          add: "for six people",
          answers: [
            "The car is big enough for six people."
          ],
          bad: [
            "The car is enough big for six people.",
            "The car is big for six people enough."
          ]
        },
        {
          add: "not",
          answers: [
            "The car is not big enough for six people."
          ],
          bad: [
            "The car is not enough big for six people.",
            "The car is big not enough for six people."
          ]
        }
      ],
      why: "\"Enough\" follows the describing word, and \"for\" names the need. \"Not\" goes after \"is\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An email to a client in Germany, the day after their training session.",
      plain: "The session was too good and I am very much interesting in the next one.",
      answers: [
        "The session was very good, and I am very interested in the next one.",
        "The session was really useful, and I am very interested in the next one.",
        "The session was excellent, and I am really interested in the next one."
      ],
      need: [
        {
          label: "Praise the session with very, really or so, or with a strong adjective",
          any: [
            "very good",
            "really good",
            "so good",
            "very useful",
            "really useful",
            "so useful",
            "very helpful",
            "really helpful",
            "so helpful",
            "extremely useful",
            "extremely helpful",
            "very interesting",
            "really interesting",
            "so interesting",
            "very informative",
            "really informative",
            "very valuable",
            "really valuable",
            "excellent",
            "great",
            "fantastic",
            "wonderful",
            "brilliant",
            "enjoyed",
            "liked",
            "loved",
            "learned a lot",
            "learnt a lot",
            "very well run",
            "really well run",
            "went very well",
            "went really well",
            "very clear",
            "really clear",
            "very engaging",
            "really engaging",
            "very insightful",
            "really insightful",
            "extremely good",
            "extremely interesting",
            "very well organised",
            "very well organized",
            "really well organised",
            "really well organized",
            "very productive",
            "really productive"
          ]
        },
        {
          label: "Your own feeling takes -ed: interested",
          any: [
            "interested",
            "keen",
            "looking forward",
            "look forward",
            "excited"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Too good\" reads as a complaint outside India",
          any: [
            "too good",
            "too much good",
            "too useful",
            "too helpful",
            "too nice",
            "too great"
          ]
        },
        {
          label: "No \"much\" between very or too and an adjective",
          any: [
            "very much interesting",
            "too much interested",
            "too much interesting",
            "very much good",
            "too much useful"
          ]
        },
        {
          label: "\"I am interesting\" describes you, not your feeling",
          any: [
            "i am interesting",
            "am very interesting",
            "am really interesting",
            "am so interesting",
            "am quite interesting",
            "am also interesting",
            "am much interesting"
          ]
        }
      ],
      bad: [
        "The session was too good and I am very interested in the next one.",
        "The session was very good and I am very interesting in the next one.",
        "The session was very good and I am very much interesting in the next one."
      ],
      why: "Outside India \"too good\" sounds like a complaint, so praise with \"very\" or \"really\". Your own feeling takes -ed: interested.",
      step: 8
    },
    {
      t: "fill",
      stage: 3,
      step: 10,
      q: "She danced ___ well that everyone stood up and clapped. (so or such)",
      answers: [
        "so"
      ],
      why: "\"Well\" has no noun after it, so: so well that."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "It was so good feedback that I changed the whole design.",
      answers: [
        "It was such good feedback that I changed the whole design.",
        "It was such useful feedback that I changed the whole design.",
        "It was such great feedback that I changed the whole design.",
        "It was such helpful feedback that I changed the whole design.",
        "The feedback was so good that I changed the whole design."
      ],
      why: "\"Good feedback\" has a noun, so say \"such\". Feedback is not counted, so there is no \"a\".",
      step: 10
    },
    {
      t: "say",
      stage: 3,
      step: 8,
      text: "The soup was very good, but it was a bit too hot to eat quickly."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "My aunt has two bigs dogs.",
      answers: [
        "My aunt has two big dogs."
      ],
      why: "Only the noun takes -s: two big dogs."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "we",
        "live",
        "in",
        "a",
        "small",
        "flat",
        "near",
        "the",
        "lake"
      ],
      answers: [
        "We live in a small flat near the lake."
      ],
      also: [
        "We live near the lake in a small flat.",
        "We live in a flat near the small lake.",
        "We live near the small lake in a flat.",
        "We live in the small flat near a lake.",
        "We live in the flat near a small lake."
      ],
      why: "The describing word goes before the noun: a small flat."
    },
    {
      t: "place",
      stage: 2,
      step: 1,
      words: [
        "Can",
        "we",
        "eat",
        "something",
        "tonight?"
      ],
      gap: 4,
      word: "different",
      why: "After \"something\", the describing word comes second: something different."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Please listen careful.",
      answers: [
        "Please listen carefully."
      ],
      why: "It says how to listen, an action, so it takes -ly."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I can ___ finish it today. (easy)",
      answers: [
        "easily"
      ],
      why: "The y at the end changes to i: easily."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Wash this shirt ___, by hand. (gentle)",
      answers: [
        "gently"
      ],
      why: "The e at the end of \"gentle\" changes to y: gently."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "The kitchen smells badly.",
      answers: [
        "The kitchen smells bad.",
        "The kitchen smells terrible.",
        "The kitchen smells awful."
      ],
      why: "The kitchen is bad, so there is no -ly after \"smells\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "My mother was very much angry.",
      answers: [
        "My mother was very angry.",
        "My mother was really angry.",
        "My mother was so angry.",
        "My mother was extremely angry."
      ],
      why: "Before a describing word, say \"very\" alone."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "we",
        "enjoyed",
        "the",
        "music",
        "very",
        "much"
      ],
      answers: [
        "We enjoyed the music very much."
      ],
      also: [
        "We very much enjoyed the music."
      ],
      why: "\"Enjoy\" is a verb, so it takes \"very much\", most often at the end."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "She is not enough old to travel alone.",
      answers: [
        "She is not old enough to travel alone."
      ],
      why: "\"Old\" is a describing word, so \"enough\" comes after it: old enough."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "You have a so lovely garden.",
      answers: [
        "You have such a lovely garden.",
        "Your garden is so lovely.",
        "You have a very lovely garden.",
        "You have a really lovely garden."
      ],
      why: "\"Lovely garden\" has a noun, so: such a lovely garden."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five or six sentences about a trip, a meal or a film. Say what it was like, how you felt, and one thing that was a problem.",
      min: 5,
      checklist: [
        "How you felt takes -ed, and what gave the feeling takes -ing",
        "For an action: well, quickly, carefully",
        "\"Too\" only for a problem, and \"very\" or \"really\" for praise"
      ],
      model: "Last Sunday we went to a new restaurant near the lake. The place looked beautiful, and the staff spoke to us politely. The fish was really good, and my son ate it quickly. But the music was too loud, so we could hardly talk. The bill was a bit surprising, too. I was tired but happy when we got home."
    },
    {
      kind: "speak",
      ask: "Say in 40 seconds how your current project is going. Name one thing that works well, and one thing that is too slow, too big or not good enough yet.",
      secs: 40,
      checklist: [
        "After is, looks, seems and feels: an adjective (it looks stable)",
        "After an action: an adverb (it runs smoothly, we work well together)",
        "\"too\" + adjective for the problem, adjective + \"enough\" for what is missing"
      ],
      model: "The project is going well. The new search service is fast, and it runs smoothly under load. The team works well together, and I am really pleased with the code quality: most of it is well tested. One thing is not good enough yet. The nightly build is too slow, so we get the results too late to act on them. I am confident that we can fix that this month."
    }
  ],
  probe: [
    10,
    12,
    21
  ],
  see: [
    "t:compare",
    "t:also-only",
    "t:order",
    "t:verb-with",
    "l:confusing-pairs",
    "l:collocations",
    "u:sn-ending-ed",
    "u:sn-weak-forms"
  ],
  advPractice: [
    22
  ]
};
