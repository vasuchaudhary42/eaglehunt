// Grammar topic "compare". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "compare",
  name: "Comparatives and superlatives",
  title: "faster, more useful, the best",
  level: "core",
  needs: [
    "describing"
  ],
  hook: "Short word: cheaper, the cheapest. Long word: more useful, the most useful. Never both together. After it, say \"than\".",
  use: "To say how two things are different, which one is the top one, or that they are the same: prices, places, people, food.",
  glance: {
    cols: [
      "What you mean",
      "Short word: cheap",
      "Long word: comfortable"
    ],
    rows: [
      [
        "One against one",
        "*cheaper than*",
        "*more* comfortable *than*"
      ],
      [
        "The top one of a group",
        "*the* cheap*est*",
        "*the most* comfortable"
      ],
      [
        "Equal",
        "*as* cheap *as*",
        "*as* comfortable *as*"
      ],
      [
        "Less than the other",
        "*not as* cheap *as*",
        "*not as* comfortable *as*"
      ],
      [
        "A big difference",
        "*much* cheaper",
        "*much more* comfortable"
      ]
    ]
  },
  steps: [
    {
      name: "Do I add -er, or do I say more?",
      say: [
        "Look at how long the word is. A short word takes *-er*: cheaper. A long word takes *more* before it: more expensive. Never use both. Then say *than*."
      ],
      tables: [
        {
          cols: [
            "The word",
            "What to do",
            "Example"
          ],
          rows: [
            [
              "Short, one part: cheap, tall, old, cold",
              "add -er",
              "Vegetables are cheap*er* here."
            ],
            [
              "Two parts, ends in -y: easy, busy, happy",
              "-ier",
              "This way is eas*ier*."
            ],
            [
              "Other words of two parts: careful, crowded",
              "more",
              "The bus is *more* crowded today."
            ],
            [
              "Three or more parts: expensive, beautiful",
              "more",
              "Flights are *more* expensive *than* trains."
            ]
          ],
          note: "Count the parts by clapping: cheap (1), ea-sy (2), ex-pen-sive (3)."
        }
      ],
      not: {
        wrong: "My room is more small than yours.",
        right: "My room is smaller than yours."
      },
      try: [
        {
          q: "A scooter is ___ than a car.",
          options: [
            "cheaper",
            "more cheap",
            "more cheaper"
          ],
          answer: 0,
          why: "\"Cheap\" is short, so it only takes -er."
        },
        {
          q: "This sofa is ___ than the old one.",
          options: [
            "comfortabler",
            "more comfortable"
          ],
          answer: 1,
          why: "\"Comfortable\" is long, so it takes \"more\"."
        },
        {
          q: "Which one is right?",
          options: [
            "Nagpur is more hotter than Pune.",
            "Nagpur is hotter than Pune."
          ],
          answer: 1,
          why: "One change is enough. \"Hot\" is short, so: hotter, with no \"more\"."
        }
      ]
    },
    {
      name: "How do I spell it?",
      say: [
        "Most short words only add *-er* and *-est*. Three groups need a small change."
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
              "Most short words",
              "add -er, -est",
              "old, old*er*, old*est*. tall, tall*er*, tall*est*."
            ],
            [
              "Ends in e",
              "add -r, -st",
              "nice, nice*r*, nice*st*. large, large*r*, large*st*."
            ],
            [
              "Ends in -y",
              "change y to i",
              "easy, eas*ier*, eas*iest*. heavy, heav*ier*, heav*iest*."
            ],
            [
              "One vowel + one consonant at the end",
              "double the last letter",
              "big, big*ger*, big*gest*. hot, hot*ter*. thin, thin*ner*."
            ]
          ],
          note: "The letters a, e, i, o and u are vowels, and the others are consonants. Never double w: new, newer; slow, slower."
        }
      ],
      not: {
        wrong: "Today is hoter than yesterday.",
        right: "Today is hotter than yesterday."
      },
      try: [
        {
          q: "My bag is ___ than yours. (heavy)",
          options: [
            "heavyer",
            "heavier",
            "more heavier"
          ],
          answer: 1,
          why: "The y at the end changes to i: heavier."
        },
        {
          q: "We need a ___ table. (big)",
          options: [
            "bigger",
            "biger"
          ],
          answer: 0,
          why: "\"Big\" has one vowel and one consonant at the end, so the g doubles."
        },
        {
          q: "He is ___ than before. (slow)",
          options: [
            "slowwer",
            "slower"
          ],
          answer: 1,
          why: "The letter w never doubles."
        }
      ]
    },
    {
      name: "Which words change completely?",
      say: [
        "A few very common words do not take -er or \"more\". Learn each line as one piece. Never add \"more\" to them: *better* already means \"more good\"."
      ],
      tables: [
        {
          cols: [
            "The word",
            "One against one",
            "The top one"
          ],
          rows: [
            [
              "good, well",
              "*better*",
              "the *best*"
            ],
            [
              "bad",
              "*worse*",
              "the *worst*"
            ],
            [
              "far",
              "*further* or *farther*",
              "the *furthest* or *farthest*"
            ],
            [
              "little (not much)",
              "*less*",
              "the *least*"
            ],
            [
              "much, many",
              "*more*",
              "the *most*"
            ]
          ]
        },
        {
          title: "In a sentence",
          cols: [
            "Meaning",
            "Say"
          ],
          rows: [
            [
              "good",
              "I feel *better* today."
            ],
            [
              "bad",
              "The traffic is *worse* in the evening."
            ],
            [
              "little",
              "I eat *less* rice now."
            ]
          ]
        }
      ],
      not: {
        wrong: "This doctor is more better.",
        right: "This doctor is better."
      },
      try: [
        {
          q: "My cold is ___ than yesterday.",
          options: [
            "worse",
            "more bad",
            "worser"
          ],
          answer: 0,
          why: "\"Bad\" changes completely: bad, worse, the worst."
        },
        {
          q: "Your idea is ___ than mine.",
          options: [
            "more good",
            "better"
          ],
          answer: 1,
          why: "\"Good\" becomes \"better\", with no \"more\"."
        },
        {
          q: "It is ___ film of the year.",
          options: [
            "the best",
            "the goodest",
            "the better"
          ],
          answer: 0,
          why: "The top one of a group is \"the best\"."
        }
      ]
    },
    {
      name: "What do I say after it? than, or to",
      say: [
        "After *cheaper*, *better* or *more useful*, say *than*. Not \"from\", not \"then\", and not \"as compared to\". A few words are different: they take *to*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "than + a thing",
              "This shop is better *than* that one."
            ],
            [
              "than + me, him, her",
              "She is taller *than me*."
            ],
            [
              "than + I am, she does",
              "She is taller *than I am*."
            ],
            [
              "than + a time",
              "It is colder *than* yesterday."
            ]
          ],
          note: "\"Than me\" and \"than I am\" are both right."
        },
        {
          title: "These take to, not than",
          cols: [
            "Word",
            "Example"
          ],
          rows: [
            [
              "senior, junior",
              "He is senior *to* me."
            ],
            [
              "prefer",
              "I prefer tea *to* coffee."
            ]
          ]
        }
      ],
      not: {
        wrong: "My sister is elder than me.",
        right: "My sister is older than me."
      },
      try: [
        {
          q: "The metro is faster ___ the bus.",
          options: [
            "from",
            "than",
            "then"
          ],
          answer: 1,
          why: "After \"faster\", the word is \"than\". \"Then\" is about time."
        },
        {
          q: "I prefer mangoes ___ apples.",
          options: [
            "to",
            "than"
          ],
          answer: 0,
          why: "\"Prefer\" takes \"to\": you prefer one thing to another."
        },
        {
          q: "He runs faster than ___.",
          options: [
            "me",
            "my"
          ],
          answer: 0,
          why: "After \"than\", say \"me\", or \"I do\"."
        }
      ]
    },
    {
      name: "How do I say the top one of all?",
      say: [
        "Put *the* first. Then a short word takes *-est*, and a long word takes *most*. After it, say *in* for a place or a group, and *of* for a time or a number of things."
      ],
      tables: [
        {
          cols: [
            "The word",
            "Say",
            "Example"
          ],
          rows: [
            [
              "Short",
              "the -est",
              "This is *the oldest* temple in the city."
            ],
            [
              "Ends in -y",
              "the -iest",
              "Monday is *the busiest* day of the week."
            ],
            [
              "Long",
              "the most",
              "It is *the most beautiful* beach in Goa."
            ],
            [
              "good, bad",
              "the best, the worst",
              "He makes *the best* tea in the office."
            ],
            [
              "One of a small top group",
              "one of the best + -s",
              "It is *one of the best* schools here."
            ]
          ],
          note: "After my, your or his, there is no \"the\": my best friend, our oldest son."
        }
      ],
      not: {
        wrong: "She is one of the kindest person I know.",
        right: "She is one of the kindest people I know."
      },
      try: [
        {
          q: "This is ___ shop on the street.",
          options: [
            "cheapest",
            "the cheapest",
            "the most cheap"
          ],
          answer: 1,
          why: "Only one can be the top one, so say \"the\", and \"cheap\" is short, so -est."
        },
        {
          q: "It was one of the best ___ of my life.",
          options: [
            "day",
            "days"
          ],
          answer: 1,
          why: "\"One of\" picks one from a group, so the noun has -s."
        },
        {
          q: "What is ___ way to go there?",
          options: [
            "the most easy",
            "the easier",
            "the easiest"
          ],
          answer: 2,
          why: "One way against all the others, and \"easy\" ends in -y: the easiest."
        }
      ]
    },
    {
      name: "How do I say that they are equal, or not equal? as ... as",
      say: [
        "For two equal things, say *as* + the plain word + *as*. Put *not* before it when the first thing is less. Between the two, never use -er or \"more\"."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say",
            "Example"
          ],
          rows: [
            [
              "Equal",
              "as ... as",
              "He is *as* tall *as* his father."
            ],
            [
              "Less than the other",
              "not as ... as",
              "Today is *not as* cold *as* yesterday."
            ],
            [
              "Two times",
              "twice as ... as",
              "This flat is *twice as* big *as* ours."
            ],
            [
              "An amount",
              "as much as, as many as",
              "Eat *as much as* you like."
            ]
          ]
        },
        {
          title: "Two ways to say the same thing",
          cols: [
            "With than",
            "With as"
          ],
          rows: [
            [
              "Tea is cheaper than coffee.",
              "Coffee is *not as cheap as* tea."
            ],
            [
              "My bag is heavier than yours.",
              "Your bag is *not as heavy as* mine."
            ]
          ]
        }
      ],
      not: {
        wrong: "My flat is not as bigger as yours.",
        right: "My flat is not as big as yours."
      },
      try: [
        {
          q: "She is as ___ as her sister.",
          options: [
            "taller",
            "tall",
            "more tall"
          ],
          answer: 1,
          why: "Between \"as\" and \"as\", use the plain word: tall."
        },
        {
          q: "\"The film is not as good as the book.\" Which one is better?",
          options: [
            "The film",
            "The book"
          ],
          answer: 1,
          why: "\"Not as good as\" means less good. So the film is less good than the book."
        },
        {
          q: "This road is not as busy ___ the main road.",
          options: [
            "as",
            "than"
          ],
          answer: 0,
          why: "The word that goes with \"as busy\" is another \"as\"."
        }
      ]
    },
    {
      name: "How do I say that they are the same, or different?",
      say: [
        "Each word has its own partner. Learn the two together: *the same as*, *similar to*, *different from*, *like*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "the same as",
              "no difference",
              "Your phone is *the same as* mine."
            ],
            [
              "the same + noun",
              "one and only",
              "We go to *the same* gym."
            ],
            [
              "similar to",
              "nearly the same",
              "Marathi is *similar to* Hindi."
            ],
            [
              "like",
              "nearly the same",
              "She looks *like* her mother."
            ],
            [
              "different from",
              "not the same",
              "City life is *different from* village life."
            ]
          ],
          note: "\"Same\" always has \"the\" before it. You will also hear \"different to\" in Britain and \"different than\" in America."
        }
      ],
      not: {
        wrong: "Your watch is same like mine.",
        right: "Your watch is the same as mine."
      },
      try: [
        {
          q: "His answer is ___ mine.",
          options: [
            "same as",
            "the same as",
            "the same like"
          ],
          answer: 1,
          why: "\"The\" goes before \"same\", and \"as\" goes after it."
        },
        {
          q: "This curry is similar ___ the one my aunt makes.",
          options: [
            "with",
            "as",
            "to"
          ],
          answer: 2,
          why: "The partner of \"similar\" is \"to\"."
        },
        {
          q: "My brother looks ___ my grandfather.",
          options: [
            "like",
            "same"
          ],
          answer: 0,
          why: "After \"looks\", say \"like\" for a person who is similar."
        }
      ]
    },
    {
      name: "How do I say a big or a small difference?",
      say: [
        "Put a small word before *cheaper* or *more expensive*. For a big difference, say *much* or *a lot*. For a small one, say *a bit* or *a little*. Never say \"very\" there."
      ],
      tables: [
        {
          cols: [
            "The difference",
            "Say",
            "Example"
          ],
          rows: [
            [
              "Big",
              "much, a lot, far",
              "This route is *much* shorter."
            ],
            [
              "Small",
              "a bit, a little, slightly",
              "Can you speak *a bit* louder?"
            ],
            [
              "None",
              "no",
              "It is *no* cheaper online."
            ],
            [
              "More than you expected",
              "even",
              "It is *even* hotter today."
            ]
          ]
        },
        {
          title: "very or much?",
          cols: [
            "Plain word: very",
            "With -er or more: much"
          ],
          rows: [
            [
              "It is *very* cheap.",
              "It is *much* cheaper."
            ],
            [
              "It is *very* expensive.",
              "It is *much more* expensive."
            ]
          ]
        }
      ],
      not: {
        wrong: "This hotel is very cheaper.",
        right: "This hotel is much cheaper."
      },
      try: [
        {
          q: "I feel ___ better now. Thank you.",
          options: [
            "very",
            "much"
          ],
          answer: 1,
          why: "\"Better\" already compares, so it takes \"much\", not \"very\"."
        },
        {
          q: "Mumbai is ___ expensive than Indore.",
          options: [
            "much more",
            "more much",
            "very more"
          ],
          answer: 0,
          why: "First \"much\", then \"more expensive\"."
        },
        {
          q: "\"It is a bit further than I thought.\" How big is the difference?",
          options: [
            "Small",
            "Big"
          ],
          answer: 0,
          why: "\"A bit\" means a small difference."
        }
      ]
    },
    {
      name: "How do I compare actions?",
      say: [
        "It works the same way. Words with -ly take *more*: more slowly. *Fast*, *hard*, *early*, *late* and *soon* take -er. *Well* becomes *better*, and *badly* becomes *worse*."
      ],
      tables: [
        {
          cols: [
            "The word",
            "Compare",
            "Example"
          ],
          rows: [
            [
              "slowly, carefully",
              "more ...",
              "Please drive *more carefully*."
            ],
            [
              "fast, hard",
              "faster, harder",
              "You need to push *harder*."
            ],
            [
              "early, late, soon",
              "earlier, later, sooner",
              "Can we meet *earlier*?"
            ],
            [
              "well",
              "better",
              "I sleep *better* with the fan on."
            ],
            [
              "badly",
              "worse",
              "He sings *worse* than me!"
            ]
          ],
          note: "In speech, many people also say \"slower\" and \"quicker\" for actions: \"Can you go slower?\""
        }
      ],
      not: {
        wrong: "You should come more early tomorrow.",
        right: "You should come earlier tomorrow."
      },
      to: [
        "describing"
      ],
      try: [
        {
          q: "She cooks ___ than I do.",
          options: [
            "gooder",
            "better",
            "more well"
          ],
          answer: 1,
          why: "For an action, \"well\" becomes \"better\"."
        },
        {
          q: "Please write ___. I cannot read this.",
          options: [
            "more clearly",
            "more clear"
          ],
          answer: 0,
          why: "It says how to write, so use the -ly word with \"more\"."
        },
        {
          q: "He gets up ___ than the rest of us.",
          options: [
            "earlier",
            "more early",
            "earlyer"
          ],
          answer: 0,
          why: "\"Early\" takes -er, and its y changes to i: earlier."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Shopping",
      ex: [
        "Do you have a smaller size?",
        "This one is a bit cheaper.",
        "Which one is better?",
        "What's your best price?"
      ]
    },
    {
      name: "Travel",
      ex: [
        "Is it faster by metro?",
        "What's the best way to the airport?",
        "It's further than I thought.",
        "Let's take an earlier train."
      ]
    },
    {
      name: "Home and health",
      ex: [
        "I feel much better today.",
        "My back is worse in the morning.",
        "My son is as tall as me now.",
        "It's not as cold as last night."
      ]
    },
    {
      name: "At work",
      ex: [
        "Could you speak a bit more slowly?",
        "The new version is much faster.",
        "This is the most important part.",
        "Can we meet a little later?"
      ]
    }
  ],
  talk: {
    title: "A short talk: which hotel?",
    lines: [
      [
        "Naveen",
        "Which hotel is *better*, the Lake View or the Palm?"
      ],
      [
        "Rekha",
        "The Palm is *cheaper*, but the beach is *further* away."
      ],
      [
        "Naveen",
        "How much *cheaper*?"
      ],
      [
        "Rekha",
        "*Much cheaper*. The Lake View is almost *twice as* expensive."
      ],
      [
        "Naveen",
        "Are the rooms *the same*?"
      ],
      [
        "Rekha",
        "No. The Palm's rooms aren't *as big as* the others. But it has *the best* breakfast in town."
      ],
      [
        "Naveen",
        "Then let's take the Palm. Breakfast is *the most important* thing!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Choosing between two tools, designs or offers",
        r: "Use -er or \"more\", then \"than\".",
        ex: [
          "The new API is faster than the old one.",
          "This approach is more reliable.",
          "Her estimate was better than mine."
        ]
      },
      {
        name: "Picking the top one of a group",
        r: "Use \"the\" with -est or \"the most\", then \"in\" or \"of\".",
        ex: [
          "This is the fastest laptop in the office.",
          "It was the hardest week of the year.",
          "She is one of the best developers in the company."
        ]
      },
      {
        name: "Saying two things are equal, or nearly",
        r: "Say \"as ... as\", \"the same as\" or \"similar to\".",
        ex: [
          "My screen is as big as yours.",
          "My laptop is the same as yours.",
          "Your setup is similar to mine."
        ]
      },
      {
        name: "Saying how big the difference is",
        r: "Put much, a lot, a bit or slightly before the comparative, or \"twice\" before \"as\".",
        ex: [
          "The new build is much faster.",
          "This ticket is a bit harder than it looks.",
          "The new build is twice as fast as the old one."
        ]
      },
      {
        name: "Things that change together, or keep changing",
        r: "For two things that change together, use \"the\" + comparative, twice. For one thing that keeps changing, repeat the comparative with \"and\".",
        ex: [
          "The sooner we start, the sooner we finish.",
          "The more we test, the fewer bugs we ship.",
          "The codebase is getting more and more complex."
        ]
      }
    ],
    no: [
      {
        name: "Only making a description stronger",
        ex: "The new server is very fast.",
        t: "describing"
      },
      {
        name: "A smaller number or amount of something",
        ex: "This sprint has fewer tickets.",
        t: "much-many"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "thing",
      verb: "is",
      small: "more, much, the",
      what: "adjective",
      when: "than ..., in ..."
    },
    frames: [
      {
        tab: "Plain",
        blocks: [
          [
            "who",
            "this laptop"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "fast"
          ]
        ],
        end: ".",
        say: "This laptop is fast.",
        note: "One thing, with no comparing yet."
      },
      {
        tab: "-er",
        blocks: [
          [
            "who",
            "this laptop"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "faster"
          ],
          [
            "when",
            "than mine"
          ]
        ],
        end: ".",
        say: "This laptop is faster than mine.",
        note: "A short adjective takes -er, and the next word is \"than\". Not \"faster from mine\"."
      },
      {
        tab: "more",
        blocks: [
          [
            "who",
            "this laptop"
          ],
          [
            "verb",
            "is"
          ],
          [
            "small",
            "more"
          ],
          [
            "what",
            "reliable"
          ],
          [
            "when",
            "than mine"
          ]
        ],
        end: ".",
        say: "This laptop is more reliable than mine.",
        note: "A long adjective takes \"more\" and no -er. Never both: not \"more faster\" or \"more better\"."
      },
      {
        tab: "much",
        blocks: [
          [
            "who",
            "this laptop"
          ],
          [
            "verb",
            "is"
          ],
          [
            "small",
            "much"
          ],
          [
            "what",
            "faster"
          ],
          [
            "when",
            "than mine"
          ]
        ],
        end: ".",
        say: "This laptop is much faster than mine.",
        note: "To say how big the difference is, use much, far, a lot or a bit. Never \"very faster\"."
      },
      {
        tab: "the -est",
        blocks: [
          [
            "who",
            "this laptop"
          ],
          [
            "verb",
            "is"
          ],
          [
            "small",
            "the"
          ],
          [
            "what",
            "fastest"
          ],
          [
            "when",
            "in the office"
          ]
        ],
        end: ".",
        say: "This laptop is the fastest in the office.",
        note: "Above all the others: -est, with \"the\" before it. Many leave it out: \"She is best tester\"."
      }
    ]
  },
  form: [
    [
      "short adjective: one syllable (fast, cheap)",
      "-er, the -est",
      "This build is faster. It is the fastest build so far."
    ],
    [
      "ends in -y (easy, busy)",
      "-ier, the -iest",
      "Today is busier than Monday."
    ],
    [
      "long adjective (useful, expensive)",
      "more, the most",
      "This tool is more useful. It is the most useful one we have."
    ],
    [
      "good, bad",
      "better, the best; worse, the worst",
      "The new design is better. The old one was worse."
    ],
    [
      "far, little, much / many",
      "further, the furthest; less, the least; more, the most",
      "I have less time this week."
    ],
    [
      "after a comparative",
      "than",
      "Testing took more time than coding."
    ],
    [
      "equal",
      "as ... as, the same as",
      "The test server is as fast as the live one."
    ],
    [
      "not equal",
      "not as ... as, different from",
      "This sprint is not as busy as the last one."
    ],
    [
      "how big the difference is",
      "much, far, a lot, a bit, slightly + comparative",
      "The new laptop is much lighter."
    ],
    [
      "adverbs",
      "more + -ly word; faster, harder, earlier; better, best",
      "Please speak more slowly. It runs faster now."
    ],
    [
      "with \"to\", not \"than\"",
      "senior to, junior to, superior to, prefer A to B",
      "She is senior to me."
    ],
    [
      "two things change together",
      "the + comparative, the + comparative",
      "The sooner we start, the sooner we finish."
    ]
  ],
  rules: [
    {
      r: "Short adjectives that end in -ed take \"more\", and so do fun, real, right and wrong: more tired, more worried, more fun. Some two-syllable words take either form: simpler or more simple, quieter or more quiet.",
      ex: [
        "I am more tired than I was yesterday.",
        "The second design is simpler.",
        "Pair programming is more fun than working alone."
      ],
      not: "I am tireder than I was yesterday.",
      more: true
    },
    {
      r: "The opposite of \"more\" is \"less\", and of \"the most\", \"the least\": less risky, the least expensive. With a short adjective, \"not as fast as\" sounds more natural than \"less fast\".",
      ex: [
        "The second plan is less risky.",
        "This is the least expensive licence.",
        "The old server is not as fast as the new one."
      ],
      more: true
    },
    {
      r: "A superlative often comes with \"ever\" and have + third form: the best I have ever seen. After my, our or your, there is no \"the\": our biggest client.",
      ex: [
        "It is the hardest bug I have ever fixed.",
        "That was my biggest mistake.",
        "Payments is our most important service."
      ],
      not: "Payments is our the most important service.",
      more: true
    },
    {
      r: "For two things that change together, say \"the\" + -er or more, two times. For one thing that keeps changing, say the word two times with \"and\".",
      ex: [
        "The sooner we leave, the better.",
        "The more you practise, the easier it gets.",
        "It is getting hotter and hotter."
      ],
      not: "More you practise, easier it gets.",
      more: true
    },
    {
      r: "With exactly two things, careful speakers say \"the older of the two\". In everyday speech, many people say \"the oldest\" here too.",
      ex: [
        "Asha is the older of the two sisters."
      ],
      more: true
    },
    {
      r: "\"Elder\" goes before a family word, and it never takes \"than\".",
      ex: [
        "My elder brother lives in Kochi.",
        "He is three years older than me."
      ],
      not: "He is three years elder than me.",
      more: true
    }
  ],
  vs: [
    {
      title: "than me, or than I am?",
      cols: [
        "everyday",
        "careful writing"
      ],
      rows: [
        [
          "She is older than me.",
          "She is older than I am.",
          "Both are correct. The second is safer in a formal email."
        ],
        [
          "He codes faster than her.",
          "He codes faster than she does.",
          "Repeat the helper verb: am, is, do, does, did, can."
        ],
        [
          "I know Rohan better than her.",
          "I know Rohan better than she does.",
          "The first can mean two things. Add the verb when \"than her\" is not clear."
        ]
      ],
      tip: "In speech, \"than me\" is normal for every native speaker. Add the verb only when a reader could take the sentence two ways."
    }
  ],
  say: [
    {
      r: "\"Than\" is weak and quick in speech: dhuhn. The strong words are the comparative and the two things you compare.",
      ex: [
        "faster than the old one (FAHS-tuh dhuhn dhee OHLD wun)",
        "She is older than me.",
        "It took more time than coding."
      ]
    },
    {
      r: "In \"as ... as\", both \"as\" are weak: uhz. Only the adjective in the middle is strong.",
      ex: [
        "as fast as the live one (uhz FAHST uhz)",
        "not as hard as the first round",
        "as soon as possible"
      ]
    },
    {
      r: "The endings -er and -est are weak. In British speech -er is uh, with no r sound. Never stress the ending.",
      ex: [
        "faster (FAHS-tuh)",
        "bigger (BIG-uh)",
        "the busiest day (BIZ-ee-ist)",
        "the easiest ticket (EE-zee-ist)"
      ]
    },
    {
      r: "Worse and worst have the vowel of \"work\", and they start with a round w, not a v.",
      ex: [
        "The second build is worse. (WURS)",
        "This is the worst bug of the release. (WURST)",
        "Please contact me for further details. (FUR-dhuh)"
      ]
    }
  ],
  traps: [
    {
      wrong: "This doctor is more better than the last one.",
      right: "This doctor is better than the last one.",
      note: "\"Better\" already means \"more good\". To make it stronger, say \"much better\". (Step 3)",
      habit: true
    },
    {
      wrong: "My brother is elder than me.",
      right: "My brother is older than me.",
      note: "Before \"than\", say \"older\". \"Elder\" goes before a family word: my elder brother. (Step 4)",
      habit: true
    },
    {
      wrong: "She is senior than me.",
      right: "She is senior to me.",
      note: "\"Senior\" and \"junior\" take \"to\". You can also say \"more senior than me\". (Step 4)",
      habit: true
    },
    {
      wrong: "My answer is same like yours.",
      right: "My answer is the same as yours.",
      note: "\"The\" goes before \"same\", and \"as\" goes after it. (Step 7)",
      habit: true
    },
    {
      wrong: "This road is shorter as compared to that one.",
      right: "This road is shorter than that one.",
      note: "After \"shorter\", one word is enough: than. (Step 4)",
      habit: true
    },
    {
      wrong: "Today is very hotter than yesterday.",
      right: "Today is much hotter than yesterday.",
      note: "\"Very\" goes with the plain word: very hot. With \"hotter\", say \"much\". (Step 8)"
    },
    {
      wrong: "He is one of the best teacher in the school.",
      right: "He is one of the best teachers in the school.",
      note: "\"One of\" picks one from a group, so the noun has -s. (Step 5)",
      habit: true
    },
    {
      wrong: "Anita is best singer in our family.",
      right: "Anita is the best singer in our family.",
      note: "The top one needs \"the\" before it. (Step 5)",
      habit: true
    },
    {
      wrong: "I am not as taller as my brother.",
      right: "I am not as tall as my brother.",
      note: "Between \"as\" and \"as\", use the plain word. (Step 6)"
    },
    {
      wrong: "I prefer tea than coffee.",
      right: "I prefer tea to coffee.",
      note: "\"Prefer\" takes \"to\". (Step 4)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "My new phone is ___ than the old one.",
      options: [
        "light",
        "lighter",
        "more light"
      ],
      answer: 1,
      why: "\"Light\" is a short word, so it takes -er: lighter than."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "It was the ___ traffic of the whole week. (bad)",
      answers: [
        "worst"
      ],
      why: "\"Bad\" changes completely: bad, worse, the worst."
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "The",
        "kitchen",
        "is",
        "bigger",
        "the",
        "bedroom."
      ],
      gap: 4,
      word: "than",
      options: [
        "than",
        "then",
        "from"
      ],
      why: "After \"bigger\" comes \"than\". \"Then\" is about time, and \"from\" is not used here."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Her idea is more better than mine.",
      answers: [
        "Her idea is better than mine.",
        "Her idea is much better than mine.",
        "Her idea is a lot better than mine.",
        "Her idea is far better than mine.",
        "Her idea is even better than mine."
      ],
      why: "\"Better\" already compares, so it takes no \"more\". To make it stronger, say \"much\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Which one is right?",
      options: [
        "This recipe is easier to make.",
        "This recipe is easyer to make.",
        "This recipe is more easier to make."
      ],
      answer: 0,
      why: "A word that ends in -y takes -ier: easier. Never \"more\" and -er together."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Meera is one of the best doctor in our town.",
      answers: [
        "Meera is one of the best doctors in our town."
      ],
      why: "\"One of\" picks one from a group, so the noun has -s: doctors."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Today is much ___ than yesterday: I have six appointments. (busy)",
      answers: [
        "busier"
      ],
      why: "\"Busy\" ends in -y, so the y changes to i: busier."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "I",
        "am",
        "not",
        "as",
        "patient",
        "as",
        "her"
      ],
      answers: [
        "I am not as patient as her."
      ],
      why: "The order is: not, as, the plain word, as. The plain word is \"patient\", with no \"more\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "This shirt is same like the old one.",
      answers: [
        "This shirt is the same as the old one.",
        "This shirt is like the old one.",
        "This shirt is just like the old one.",
        "This shirt is similar to the old one."
      ],
      why: "Say \"the same as\": \"the\" before \"same\", and \"as\" after it."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "The second hotel is ___ expensive than the first.",
      options: [
        "very much",
        "more much",
        "much more"
      ],
      answer: 2,
      why: "\"Expensive\" is a long word, so it needs \"more\". \"Much\" before it says that the difference is big."
    },
    {
      t: "order",
      stage: 3,
      tiles: [
        "the",
        "sooner",
        "we",
        "fix",
        "it",
        "the",
        "less",
        "it",
        "will",
        "cost"
      ],
      answers: [
        "The sooner we fix it, the less it will cost."
      ],
      why: "Two things change together: \"the\" + comparative, then \"the\" + \"less\". The cause comes first."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "Vikram is senior than me, but his Tamil is not as better as mine.",
      answers: [
        "Vikram is senior to me, but his Tamil is not as good as mine.",
        "Vikram is more senior than me, but his Tamil is not as good as mine.",
        "Vikram is senior to me, but his Tamil is not better than mine.",
        "Vikram is more senior than me, but his Tamil is not better than mine."
      ],
      why: "\"Senior\" takes \"to\". Between \"as\" and \"as\" comes the plain word: as good as."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"The bus is not as fast as the metro.\" Which one is faster?",
      options: [
        "The metro.",
        "The bus.",
        "They are equally fast."
      ],
      answer: 0,
      why: "\"Not as fast as\" means slower than. So the bus is slower, and the metro is faster."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"Meera is one of the best cooks in our family.\" How many very good cooks does the speaker have in mind?",
      options: [
        "Only Meera.",
        "Nobody: it is only polite.",
        "A small group, and Meera is in it."
      ],
      answer: 2,
      why: "\"One of the best\" picks one person out of a top group. That is why \"cooks\" has -s."
    },
    {
      t: "choose",
      stage: 1,
      step: 0,
      q: "\"The more I walk, the less my back hurts.\" What does it say?",
      options: [
        "Walking makes the pain worse.",
        "When I walk more, I have less pain.",
        "I walk more often than I rest."
      ],
      answer: 1,
      why: "The two halves change together. More walking comes first, and less pain is the result."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "Rohan says: \"My knee is a bit better now.\" How big is the change?",
      options: [
        "Very big.",
        "Small.",
        "There is no change."
      ],
      answer: 1,
      why: "\"A bit\" and \"a little\" mean a small difference. \"Much\" and \"a lot\" mean a big one."
    },
    {
      t: "match",
      stage: 2,
      left: [
        "good",
        "bad",
        "far",
        "little",
        "many"
      ],
      right: [
        "better, the best",
        "worse, the worst",
        "further, the furthest",
        "less, the least",
        "more, the most"
      ],
      why: "These five do not take -er or \"more\". Learn each line as one piece.",
      step: 3
    },
    {
      t: "fill",
      stage: 2,
      q: "Please speak ___: the line is bad. (slowly)",
      answers: [
        "more slowly",
        "slower"
      ],
      why: "A word in -ly takes \"more\": more slowly. In speech you will also hear \"slower\".",
      step: 9
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "No other phone in this shop costs so much: it is the ___ one. (expensive)",
      answers: [
        "most expensive"
      ],
      why: "One against the whole group, and a long word: the most expensive."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "We have very less time before the train.",
      answers: [
        "We have very little time before the train.",
        "We have so little time before the train.",
        "We have too little time before the train.",
        "We have less time before the train.",
        "We don't have much time before the train."
      ],
      why: "\"Less\" compares, so it cannot follow \"very\". The plain word is \"little\": very little time."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Our new flat is bigger as compared to the old one.",
      answers: [
        "Our new flat is bigger than the old one.",
        "Our new flat is much bigger than the old one.",
        "Our new flat is big compared to the old one."
      ],
      why: "After \"bigger\" the word is \"than\". \"Compared to\" goes with the plain word: big compared to the old one."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "Diwali",
        "week",
        "is",
        "quietest",
        "time",
        "of",
        "our",
        "year."
      ],
      gap: 3,
      word: "the",
      why: "The top one needs \"the\" before it: the quietest time.",
      step: 5
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "this",
        "ticket",
        "is",
        "twice",
        "as",
        "expensive",
        "as",
        "before"
      ],
      answers: [
        "This ticket is twice as expensive as before."
      ],
      why: "\"Twice\" goes before the first \"as\", and the plain word sits between the two."
    },
    {
      t: "choose",
      stage: 3,
      q: "\"I know Rohan better than her.\" Why might a careful writer change this sentence?",
      options: [
        "\"Than her\" is wrong grammar.",
        "It is too casual, even for speech.",
        "It can mean two different things."
      ],
      answer: 2,
      why: "It can mean \"better than she does\" or \"better than I know her\". Adding the verb makes it clear."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "This is the most easiest road, so it needs lesser time than the others.",
      answers: [
        "This is the easiest road, so it needs less time than the others."
      ],
      why: "One change is enough: the easiest. \"Less\" already compares, so it takes no -er."
    },
    {
      t: "dictate",
      stage: 3,
      step: 8,
      say: "The second hotel was much better than the first.",
      why: "\"Than\" is weak and quick here. Listen for \"much\", not \"more\", before \"better\"."
    },
    {
      t: "build",
      stage: 3,
      step: 8,
      start: "The new flat is big.",
      steps: [
        {
          add: "bigger than the old one",
          answers: [
            "The new flat is bigger than the old one."
          ],
          bad: [
            "The new flat is more big than the old one.",
            "The new flat is more bigger than the old one.",
            "The new flat is bigger from the old one."
          ]
        },
        {
          add: "much",
          answers: [
            "The new flat is much bigger than the old one."
          ],
          bad: [
            "The new flat is very bigger than the old one.",
            "The new flat is much more bigger than the old one."
          ]
        },
        {
          add: "but not as big as yours",
          answers: [
            "The new flat is much bigger than the old one, but not as big as yours."
          ],
          bad: [
            "The new flat is much bigger than the old one, but not as bigger as yours.",
            "The new flat is much bigger than the old one, but not as big than yours."
          ]
        }
      ],
      why: "\"Bigger\" takes \"than\", and \"much\" shows a big difference. Between \"as\" and \"as\" the word goes back to its plain form."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A friend is choosing between two hotels, A and B. Tell your friend what you think.",
      plain: "Hotel B is more better and more cheap as compared to hotel A.",
      answers: [
        "Hotel B is better and cheaper than hotel A.",
        "Hotel B is much better than hotel A, and it is cheaper.",
        "Hotel B is better than hotel A, and it also costs less."
      ],
      need: [
        {
          label: "Compare with \"than\"",
          any: [
            "than",
            "the better",
            "of the two"
          ]
        },
        {
          label: "\"better\", alone or with much, far or a lot",
          any: [
            "better"
          ]
        },
        {
          label: "\"cheaper\", or \"costs less\"",
          any: [
            "cheaper",
            "costs less",
            "cost less",
            "costs much less",
            "costs a lot less",
            "less expensive",
            "costs far less"
          ]
        }
      ],
      avoid: [
        {
          label: "One comparative only: no \"more better\" or \"more cheaper\"",
          any: [
            "more better",
            "more cheaper",
            "more cheap",
            "most better",
            "more good",
            "very better",
            "very cheaper"
          ]
        },
        {
          label: "\"as compared to\" after a comparative is a habit: say \"than\"",
          any: [
            "as compared to",
            "as compared with",
            "better compared to",
            "cheaper compared to",
            "better from",
            "cheaper from",
            "better then",
            "cheaper then"
          ]
        }
      ],
      bad: [
        "Hotel B is more better and more cheap than hotel A.",
        "Hotel B is better and cheaper as compared to hotel A.",
        "Hotel B is better and cheaper from hotel A."
      ],
      why: "\"Better\" and \"cheaper\" already compare, so they take no \"more\". After them the word is \"than\".",
      step: 4
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "I prefer the train than the bus, and Kavita, who is senior than me, agrees.",
      answers: [
        "I prefer the train to the bus, and Kavita, who is senior to me, agrees.",
        "I prefer the train to the bus, and Kavita, who is more senior than me, agrees.",
        "I prefer the train over the bus, and Kavita, who is senior to me, agrees.",
        "I prefer the train over the bus, and Kavita, who is more senior than me, agrees."
      ],
      why: "\"Prefer\" and \"senior\" take \"to\", not \"than\"."
    },
    {
      t: "say",
      stage: 3,
      step: 6,
      text: "Today is much hotter than yesterday, but not as hot as Sunday."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "Trains are more cheap than flights.",
      answers: [
        "Trains are cheaper than flights.",
        "Trains are much cheaper than flights."
      ],
      why: "\"Cheap\" is short, so it takes -er: cheaper."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "I like trains. They are ___ than buses. (comfortable)",
      answers: [
        "more comfortable",
        "much more comfortable"
      ],
      why: "\"Comfortable\" is a long word, so it takes \"more\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Diwali is near, so the shops are ___ than usual. (crowded)",
      answers: [
        "more crowded",
        "much more crowded"
      ],
      why: "\"Crowded\" has two parts and does not end in -y, so it takes \"more\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "May is usually ___ than June in Delhi. (hot)",
      answers: [
        "hotter",
        "much hotter"
      ],
      why: "\"Hot\" has one vowel and one consonant at the end, so the t doubles."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "The new menu is not very different ___ the old one.",
      answers: [
        "from",
        "to",
        "than"
      ],
      why: "\"Different from\" is right everywhere. \"Different to\" is British, and \"different than\" is American."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "My husband and I work in same building.",
      answers: [
        "My husband and I work in the same building."
      ],
      why: "\"Same\" always has \"the\" before it."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "your",
        "accent",
        "is",
        "similar",
        "to",
        "mine"
      ],
      answers: [
        "Your accent is similar to mine."
      ],
      also: [
        "Mine is similar to your accent."
      ],
      why: "The partner of \"similar\" is \"to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "My father drives more carefully from me.",
      answers: [
        "My father drives more carefully than me.",
        "My father drives more carefully than I do.",
        "My father drives more carefully than I."
      ],
      why: "After \"more carefully\" the word is \"than\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I play chess quite well, but my daughter plays ___. (well)",
      answers: [
        "better",
        "much better",
        "even better",
        "a lot better"
      ],
      why: "For an action, \"well\" becomes \"better\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Compare two places you know: two cities, two homes or two restaurants. Write five or six sentences. Say which is better and how much, and where they are equal.",
      min: 5,
      checklist: [
        "-er or \"more\", then \"than\": never both, never \"from\"",
        "\"much\" or \"a bit\" before it, never \"very\"",
        "\"the\" before the top one, and the plain word between \"as\" and \"as\""
      ],
      model: "I have lived in Nashik and in Mumbai. Mumbai is much bigger than Nashik, and it is more exciting. But Nashik is a lot cheaper, and the air is cleaner. The food in Nashik is as good as the food in Mumbai. The traffic is the biggest problem in Mumbai: it is even worse than before. For a family, Nashik is a better place."
    },
    {
      kind: "speak",
      ask: "An interviewer asks: \"How is your current role different from your last one?\" Answer in 45 seconds with at least three comparisons.",
      secs: 45,
      checklist: [
        "A comparative with \"than\": bigger than, more complex than",
        "\"not as ... as\" or \"the same as\" at least once",
        "One superlative with \"the\": the hardest, the most useful"
      ],
      model: "My current role is much broader than my last one. The team is smaller, so I own more of the system, and the release cycle is twice as fast as before. The code is not as old as in my previous company, which makes changes easier. I also talk to clients far more often. The hardest part was the on-call work at first, but it has been the most useful experience of my career so far."
    }
  ],
  probe: [
    4,
    12,
    25
  ],
  see: [
    "t:describing",
    "t:much-many",
    "t:verb-with",
    "l:confusing-pairs",
    "l:adjective-preposition",
    "u:sn-weak-forms",
    "u:sp-explain-tech"
  ],
  advPractice: [
    11,
    15,
    24
  ]
};
