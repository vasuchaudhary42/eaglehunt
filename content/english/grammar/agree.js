// Grammar topic "agree". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "agree",
  name: "Subject-verb agreement",
  title: "Everyone is, people are, the list is",
  level: "core",
  needs: [
    "be"
  ],
  hook: "One person or thing: is, has, works. More than one: are, have, work. Look at the main word, not at the nearest word.",
  use: "To choose between is and are, has and have, work and works. You need it most with everyone, people, one of my friends and a lot of rice.",
  glance: {
    cols: [
      "Who or what",
      "Use",
      "Example"
    ],
    rows: [
      [
        "he, she, it, one thing",
        "is, has, verb + -s",
        "The bus *stops* here."
      ],
      [
        "we, they, two or more",
        "are, have, plain verb",
        "The buses *stop* here."
      ],
      [
        "everyone, nobody, each",
        "is, has, -s",
        "Everyone *is* asleep."
      ],
      [
        "people, children, police",
        "are, have, plain verb",
        "People *are* kind."
      ],
      [
        "news, advice, luggage",
        "is, has, -s",
        "The news *is* good."
      ],
      [
        "one of my friends",
        "is, has, -s",
        "One of my friends *has* a boat."
      ],
      [
        "a lot of, most of",
        "look at the next noun",
        "Most of the rice *is* gone. Most of the plates *are* clean."
      ]
    ]
  },
  steps: [
    {
      name: "is or are? has or have? The basic rule",
      say: [
        "For *one* person or thing, use is, was, has, does, or the verb with -s. For *more than one*, use are, were, have, do, or the verb with no -s. \"I\" and \"you\" have their own row."
      ],
      tables: [
        {
          cols: [
            "Who",
            "be",
            "have",
            "Other verbs"
          ],
          rows: [
            [
              "I",
              "am, was",
              "have",
              "I *walk*."
            ],
            [
              "you",
              "are, were",
              "have",
              "You *walk*."
            ],
            [
              "he, she, it, one thing",
              "is, was",
              "has",
              "She *walks*."
            ],
            [
              "we, they, two or more",
              "are, were",
              "have",
              "They *walk*."
            ]
          ]
        },
        {
          title: "One -s at a time",
          cols: [
            "One",
            "More than one"
          ],
          rows: [
            [
              "The shop open*s* early.",
              "The shop*s* open early."
            ],
            [
              "My cousin drive*s*.",
              "My cousin*s* drive."
            ],
            [
              "The tap leak*s*.",
              "The tap*s* leak."
            ]
          ],
          note: "The -s is on the verb, or on the noun. Usually it is not on both."
        }
      ],
      not: {
        wrong: "My parents lives with us.",
        right: "My parents live with us."
      },
      to: [
        "present",
        "be"
      ],
      try: [
        {
          q: "The trains ___ late every Monday.",
          options: [
            "are",
            "is"
          ],
          answer: 0,
          why: "\"The trains\" is more than one, so \"are\"."
        },
        {
          q: "This key ___ the back door.",
          options: [
            "open",
            "opens"
          ],
          answer: 1,
          why: "One key is \"it\", so the verb takes -s."
        },
        {
          q: "My uncles ___ a farm.",
          options: [
            "has",
            "have",
            "is having"
          ],
          answer: 1,
          why: "\"My uncles\" is more than one, so \"have\". Something you own takes no -ing."
        }
      ]
    },
    {
      name: "Two people with \"and\": is or are?",
      say: [
        "Two people or things joined by *and* are \"they\", so use *are, have* and no -s. If one of them is \"I\", it is \"we\". With *or*, look at the one nearer to the verb."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Same as",
            "Example"
          ],
          rows: [
            [
              "the rice and the dal",
              "they",
              "The rice and the dal *are* on the stove."
            ],
            [
              "Anil and his wife",
              "they",
              "Anil and his wife *run* a bakery."
            ],
            [
              "my brother and I",
              "we",
              "My brother and I *share* a room."
            ],
            [
              "your mother or your father",
              "he or she",
              "Your mother or your father *has* to sign."
            ]
          ],
          note: "With \"with\" or \"along with\", only the first one counts: \"Anil, along with his sons, *is* coming.\""
        }
      ],
      not: {
        wrong: "Sana and her husband is here.",
        right: "Sana and her husband are here."
      },
      try: [
        {
          q: "Salt and sugar ___ the same.",
          options: [
            "looks",
            "look"
          ],
          answer: 1,
          why: "Two things with \"and\" make \"they\", so there is no -s."
        },
        {
          q: "My sister and I ___ every evening.",
          options: [
            "talk",
            "talks"
          ],
          answer: 0,
          why: "\"My sister and I\" is \"we\", so the verb has no -s."
        },
        {
          q: "My uncle or my aunt ___ the children to school every day.",
          options: [
            "take",
            "takes"
          ],
          answer: 1,
          why: "With \"or\", only one of them does it. The nearer one is one person: takes."
        }
      ]
    },
    {
      name: "everyone, nobody, each: is or are?",
      say: [
        "These words sound like many people, but English looks at them *one by one*. So they take *is, has* and verb + -s. With \"all\" and \"both\", use *are* and *have*."
      ],
      tables: [
        {
          cols: [
            "Use is, has, -s",
            "Example"
          ],
          rows: [
            [
              "everyone, everybody",
              "Everyone *likes* sweets."
            ],
            [
              "someone, anyone",
              "Someone *is* at the gate."
            ],
            [
              "nobody, no one",
              "Nobody *has* change."
            ],
            [
              "everything, nothing",
              "Everything *costs* more now."
            ],
            [
              "each child, every child",
              "Every child *gets* a balloon."
            ]
          ]
        },
        {
          title: "Compare",
          cols: [
            "One by one",
            "Together"
          ],
          rows: [
            [
              "*Every* room *has* a fan.",
              "*All* the rooms *have* a fan."
            ],
            [
              "*Each* hand *is* clean.",
              "*Both* hands *are* clean."
            ]
          ]
        }
      ],
      not: {
        wrong: "Everyone are waiting outside.",
        right: "Everyone is waiting outside."
      },
      to: [
        "all-each"
      ],
      try: [
        {
          q: "Nobody ___ the answer.",
          options: [
            "know",
            "knows"
          ],
          answer: 1,
          why: "\"Nobody\" takes the same form as he and she."
        },
        {
          q: "All my friends ___ moved abroad.",
          options: [
            "have",
            "has"
          ],
          answer: 0,
          why: "\"All my friends\" is more than one, so \"have\"."
        },
        {
          q: "Every shop ___ shut on Sunday.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "\"Every\" looks at the shops one by one, so \"is\"."
        }
      ]
    },
    {
      name: "people, police, news, luggage: which words fool me?",
      say: [
        "Some words have no -s but mean more than one. Some end in -s but are one thing. And some things you cannot count, so they always take *is*."
      ],
      tables: [
        {
          cols: [
            "Kind",
            "Words",
            "Example"
          ],
          rows: [
            [
              "no -s, but use are",
              "people, children, men, women, the police",
              "These people *are* lost."
            ],
            [
              "always two parts: are",
              "trousers, jeans, scissors, glasses",
              "My jeans *are* torn."
            ],
            [
              "ends in -s, but use is",
              "news, maths, politics",
              "Maths *is* fun."
            ],
            [
              "cannot count: use is",
              "luggage, furniture, information, advice, money, hair",
              "Your luggage *is* here."
            ]
          ],
          note: "\"The minutes\" of a meeting, \"the details\" and \"clothes\" take \"are\"."
        }
      ],
      not: {
        wrong: "The police is coming.",
        right: "The police are coming."
      },
      to: [
        "nouns"
      ],
      try: [
        {
          q: "The scissors ___ in the drawer.",
          options: [
            "is",
            "are"
          ],
          answer: 1,
          why: "Scissors have two parts, so English treats them as more than one."
        },
        {
          q: "The furniture ___ very old.",
          options: [
            "is",
            "are"
          ],
          answer: 0,
          why: "You cannot count \"furniture\", so it takes \"is\"."
        },
        {
          q: "Many people ___ here for the temple.",
          options: [
            "comes",
            "come"
          ],
          answer: 1,
          why: "\"People\" is more than one person, so the verb has no -s."
        }
      ]
    },
    {
      name: "The bag of onions is, or are?",
      say: [
        "Find the *main word*. It is the one before *of, in, with* or *for*. The verb matches that word, not the word nearest to it."
      ],
      tables: [
        {
          cols: [
            "Main word",
            "The rest",
            "Verb"
          ],
          rows: [
            [
              "*The bag*",
              "of onions",
              "*is* heavy."
            ],
            [
              "*The price*",
              "of vegetables",
              "*has* gone up."
            ],
            [
              "*The houses*",
              "in this lane",
              "*are* old."
            ],
            [
              "*The man*",
              "with the two dogs",
              "*lives* upstairs."
            ],
            [
              "*The keys*",
              "for the car",
              "*are* missing."
            ]
          ],
          note: "A test: say it without the middle part. \"The bag is heavy.\""
        }
      ],
      not: {
        wrong: "The colour of these curtains are too dark.",
        right: "The colour of these curtains is too dark."
      },
      try: [
        {
          q: "The box of sweets ___ empty.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "The box is empty. \"Sweets\" only says which box."
        },
        {
          q: "The windows of the car ___ dirty.",
          options: [
            "are",
            "is"
          ],
          answer: 0,
          why: "The windows are dirty, and they are more than one."
        },
        {
          q: "The smell from the kitchens ___ lovely.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "The main word is \"smell\", which is one thing."
        }
      ]
    },
    {
      name: "One of my friends is, or are?",
      say: [
        "After *one of* the noun is more than one, because you pick from a group. But the verb follows *one*, so it is *is, has* or verb + -s. *Each of* works the same way."
      ],
      tables: [
        {
          cols: [
            "Words",
            "The noun",
            "The verb"
          ],
          rows: [
            [
              "One of",
              "my cousin*s*",
              "*is* a pilot."
            ],
            [
              "One of",
              "the tyre*s*",
              "*looks* flat."
            ],
            [
              "Each of",
              "the boy*s*",
              "*has* a bat."
            ],
            [
              "Two of",
              "the tyre*s*",
              "*look* flat."
            ]
          ],
          note: "Two mistakes to avoid: \"one of my friend\" and \"one of my friends are\"."
        }
      ],
      not: {
        wrong: "One of my friend live in Dubai.",
        right: "One of my friends lives in Dubai."
      },
      try: [
        {
          q: "One of the ___ broken.",
          options: [
            "cup is",
            "cups are",
            "cups is"
          ],
          answer: 2,
          why: "After \"one of\" comes a group: cups. The verb follows \"one\": is."
        },
        {
          q: "Each of the flats ___ two balconies.",
          options: [
            "have",
            "has"
          ],
          answer: 1,
          why: "\"Each\" looks at one flat at a time, so \"has\"."
        },
        {
          q: "Three of the lights ___ working.",
          options: [
            "aren't",
            "isn't"
          ],
          answer: 0,
          why: "Three is more than one, so \"aren't\"."
        }
      ]
    },
    {
      name: "a lot of, most of, some of: is or are?",
      say: [
        "Here the *noun after \"of\"* decides. If you cannot count it, use *is*. If it is more than one, use *are*. This is the opposite of \"one of\"."
      ],
      tables: [
        {
          cols: [
            "Cannot count: is",
            "More than one: are"
          ],
          rows: [
            [
              "A lot of milk *is* wasted.",
              "A lot of shops *are* shut."
            ],
            [
              "Most of the work *is* done.",
              "Most of the seats *are* taken."
            ],
            [
              "Some of the money *is* mine.",
              "Some of the eggs *are* bad."
            ],
            [
              "Half of the cake *is* left.",
              "Half of the lights *are* off."
            ]
          ]
        },
        {
          title: "a number of, the number of",
          cols: [
            "Words",
            "Meaning",
            "Verb"
          ],
          rows: [
            [
              "*A* number of people",
              "several people",
              "*are* ill."
            ],
            [
              "*The* number of people",
              "one figure",
              "*is* rising."
            ]
          ]
        }
      ],
      not: {
        wrong: "A lot of people is here.",
        right: "A lot of people are here."
      },
      to: [
        "much-many"
      ],
      try: [
        {
          q: "Most of the water ___ gone.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "Water cannot be counted, so \"is\"."
        },
        {
          q: "Some of the chairs ___ wet.",
          options: [
            "are",
            "is"
          ],
          answer: 0,
          why: "\"Chairs\" is more than one, so \"are\"."
        },
        {
          q: "The number of cars on this road ___ every year.",
          options: [
            "grow",
            "grows"
          ],
          answer: 1,
          why: "\"The number\" is one figure, so the verb takes -s."
        }
      ]
    },
    {
      name: "There is or there are? What is or what are?",
      say: [
        "After *there, here, where* and *what*, the verb comes first. So look *ahead* to the noun. One thing, or something you cannot count: is. More than one: are."
      ],
      tables: [
        {
          cols: [
            "One, or cannot count",
            "More than one"
          ],
          rows: [
            [
              "There *is* a stain on it.",
              "There *are* two stains on it."
            ],
            [
              "There *is* some milk left.",
              "There *are* some biscuits left."
            ],
            [
              "Here *is* your ticket.",
              "Here *are* your tickets."
            ],
            [
              "Where *is* my sock?",
              "Where *are* my socks?"
            ],
            [
              "What *is* the plan?",
              "What *are* the rules?"
            ]
          ],
          note: "With a list, follow the first thing: \"There *is* a bed and two chairs.\""
        }
      ],
      not: {
        wrong: "Where is my shoes?",
        right: "Where are my shoes?"
      },
      to: [
        "there-is"
      ],
      try: [
        {
          q: "There ___ three cats on the roof.",
          options: [
            "is",
            "are"
          ],
          answer: 1,
          why: "Look ahead: three cats, so \"are\"."
        },
        {
          q: "Here ___ the photos from Goa.",
          options: [
            "are",
            "is"
          ],
          answer: 0,
          why: "Look ahead: \"the photos\" is more than one."
        },
        {
          q: "What ___ your favourite songs?",
          options: [
            "is",
            "are"
          ],
          answer: 1,
          why: "The noun is \"songs\", more than one, so \"are\"."
        }
      ]
    },
    {
      name: "Does anyone have, or has?",
      say: [
        "After *does, did, can, will* and *should*, the verb is always plain: no -s, and \"have\", not \"has\". The helper word already did the matching."
      ],
      tables: [
        {
          cols: [
            "Say it",
            "Ask",
            "Say no"
          ],
          rows: [
            [
              "Everyone *has* a key.",
              "*Does* everyone *have* a key?",
              "He *doesn't have* a key."
            ],
            [
              "She *plays* the sitar.",
              "*Does* she *play* the sitar?",
              "She *doesn't play* it."
            ],
            [
              "Someone *knows* him.",
              "*Does* anyone *know* him?",
              "No one *knows* him."
            ],
            [
              "It *fits* me.",
              "*Will* it *fit* me?",
              "It *won't fit* me."
            ]
          ]
        }
      ],
      not: {
        wrong: "Does anyone has a charger?",
        right: "Does anyone have a charger?"
      },
      to: [
        "ask"
      ],
      try: [
        {
          q: "Does your building ___ a lift?",
          options: [
            "has",
            "have"
          ],
          answer: 1,
          why: "\"Does\" has done the matching already, so \"have\"."
        },
        {
          q: "My mother can ___ five languages.",
          options: [
            "speak",
            "speaks"
          ],
          answer: 0,
          why: "After \"can\" the verb is always plain."
        },
        {
          q: "___ everybody want ice cream?",
          options: [
            "Do",
            "Is",
            "Does"
          ],
          answer: 2,
          why: "\"Everybody\" takes the form for one person, and \"want\" is a verb: does."
        }
      ]
    },
    {
      name: "My family, ten minutes, eating out: one or many?",
      say: [
        "Three kinds of subject look like many but are usually *one thing*: a group with one name, an amount, and an action with -ing."
      ],
      tables: [
        {
          cols: [
            "Kind",
            "Example"
          ],
          rows: [
            [
              "a group: family, team, company",
              "My family *is* very big."
            ],
            [
              "an amount of time",
              "Ten minutes *is* enough."
            ],
            [
              "an amount of money",
              "Five hundred rupees *is* too much."
            ],
            [
              "an action with -ing",
              "Eating out *costs* a lot. Washing clothes *takes* time."
            ],
            [
              "a name that ends in -s",
              "The United States *is* a big country."
            ]
          ],
          note: "For the people in a family or team, British English also says \"are\": My family are all here. For \"staff\", British says \"are\" and American says \"is\". Never say \"staffs\" for people."
        }
      ],
      not: {
        wrong: "Growing vegetables need patience.",
        right: "Growing vegetables needs patience."
      },
      try: [
        {
          q: "Two kilometres ___ not far.",
          options: [
            "is",
            "are"
          ],
          answer: 0,
          why: "A distance is one amount, so \"is\"."
        },
        {
          q: "Raising children ___ hard work.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "The subject is the action \"raising\", one thing. \"Children\" is only the nearest word."
        },
        {
          q: "Three hundred rupees ___ a fair price for this bag.",
          options: [
            "are",
            "is"
          ],
          answer: 1,
          why: "The money is one amount, one price, so \"is\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "The clothes are still wet.",
        "Everyone is asleep.",
        "There isn't any milk left.",
        "Your glasses are on the fridge."
      ]
    },
    {
      name: "Shops and travel",
      ex: [
        "Are these mangoes sweet?",
        "Is this seat taken?",
        "How much are the tomatoes?",
        "One of my bags is missing."
      ]
    },
    {
      name: "Family and friends",
      ex: [
        "My parents are coming on Friday.",
        "Both my sisters live abroad.",
        "My family is from Kerala.",
        "Does anyone want more rice?"
      ]
    },
    {
      name: "At work",
      ex: [
        "Most of the work is done.",
        "Everyone has the link.",
        "Here are the details.",
        "Nobody knows why it stopped."
      ]
    }
  ],
  talk: {
    title: "A short talk: before the party",
    lines: [
      [
        "Tara",
        "*Is everyone* here? It'*s* seven already."
      ],
      [
        "Imran",
        "No. *Most of* our friends *are* here, but Joseph and Meera *are* stuck in traffic."
      ],
      [
        "Tara",
        "*Are there* enough chairs?"
      ],
      [
        "Imran",
        "*There are* ten, but *one of* them *is* broken."
      ],
      [
        "Tara",
        "Fine. *Does anyone have* a knife for the cake?"
      ],
      [
        "Imran",
        "The knives *are* in the kitchen. And *there is* a lot of ice in the freezer."
      ],
      [
        "Tara",
        "Good. The music *is* too loud. The people upstairs *are* not happy."
      ],
      [
        "Imran",
        "Then let's invite them. *Everybody likes* cake!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Every sentence about now",
        r: "In the present the verb changes with its subject. In the past only was and were change.",
        ex: [
          "The test fails. The tests fail.",
          "Meera has access. Meera and Rohan have access.",
          "The build was slow. The builds were slow."
        ]
      },
      {
        name: "A long subject in a report or an email",
        r: "When other words stand between the main word and the verb, look back to the main word.",
        ex: [
          "The list of open bugs is long.",
          "The quality of the reports has improved.",
          "The details of the release are in the email."
        ]
      },
      {
        name: "Starting with There, Here or Attached",
        r: "The verb comes first, so look ahead to the noun.",
        ex: [
          "There are two open bugs.",
          "Here is the link. Here are the logs.",
          "Attached are the release notes."
        ]
      },
      {
        name: "Talking about everyone, each one, one of them",
        r: "These look at one person or thing at a time, so the verb is for one.",
        ex: [
          "Everyone is ready for the demo.",
          "One of the servers is down.",
          "Each of the modules has its own tests."
        ]
      },
      {
        name: "Talking about a team, a company or data",
        r: "It is one unit, so \"is\" is always safe. So is \"is\" with news, information, feedback and software.",
        ex: [
          "Our team is small.",
          "The data is stored in Mumbai.",
          "The feedback from the client is positive."
        ]
      },
      {
        name: "Asking a question with be, do or have",
        r: "The helper verb agrees with the subject that follows it.",
        ex: [
          "What are the next steps?",
          "Does everyone have access?",
          "Where are the logs?"
        ]
      }
    ],
    no: [
      {
        name: "After does and doesn't: the plain verb, no -s",
        ex: "Does anyone have the meeting link?",
        t: "present"
      },
      {
        name: "After will, can, should and must: no change",
        ex: "She will join at four. They will join at four.",
        t: "future"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "main word",
      small: "of ...",
      verb: "is or are",
      what: "the rest"
    },
    frames: [
      {
        tab: "One",
        blocks: [
          [
            "who",
            "the list"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "long"
          ]
        ],
        end: ".",
        say: "The list is long.",
        note: "One list, so \"is\". The verb looks at the main word."
      },
      {
        tab: "of bugs",
        blocks: [
          [
            "who",
            "the list"
          ],
          [
            "small",
            "of bugs"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "long"
          ]
        ],
        end: ".",
        say: "The list of bugs is long.",
        note: "\"bugs\" now stands next to the verb, but the main word is still \"list\". So it stays \"is\"."
      },
      {
        tab: "details",
        blocks: [
          [
            "who",
            "the details"
          ],
          [
            "small",
            "of the release"
          ],
          [
            "verb",
            "are"
          ],
          [
            "what",
            "in the email"
          ]
        ],
        end: ".",
        say: "The details of the release are in the email.",
        note: "Now the main word is more than one, so \"are\". Ignore \"of the release\"."
      },
      {
        tab: "One of",
        blocks: [
          [
            "who",
            "one"
          ],
          [
            "small",
            "of the servers"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "down"
          ]
        ],
        end: ".",
        say: "One of the servers is down.",
        note: "The main word is \"one\". A common slip is \"One of the servers are down\"."
      },
      {
        tab: "Everyone",
        blocks: [
          [
            "who",
            "everyone"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "ready"
          ]
        ],
        end: ".",
        say: "Everyone is ready.",
        note: "\"everyone\" looks at one person at a time: is, has, does. Common slips are \"Everyone are\" and \"Everyone have\"."
      }
    ]
  },
  form: [
    [
      "one person or thing; he, she, it",
      "is, was, has, does, verb + s",
      "The test fails. Meera has access."
    ],
    [
      "more than one; we, you, they",
      "are, were, have, do, plain verb",
      "The tests fail. They have access."
    ],
    [
      "everyone, everybody, someone, nobody, each, every",
      "verb for one",
      "Everyone is ready. Nobody knows the password."
    ],
    [
      "people, the police, children",
      "verb for more than one",
      "People are waiting in the lobby."
    ],
    [
      "A and B",
      "verb for more than one",
      "Asha and Rohan are on leave."
    ],
    [
      "a long subject: the list of bugs",
      "match the main word (list)",
      "The list of bugs is long."
    ],
    [
      "one of, each of + plural noun",
      "verb for one",
      "One of the servers is down."
    ],
    [
      "news, information, feedback, software, data",
      "verb for one",
      "This information is out of date."
    ],
    [
      "a number of / the number of",
      "are / is",
      "A number of users are affected. The number of users is growing."
    ],
    [
      "a lot of, most of, some of, half of",
      "the noun after \"of\" decides",
      "Most of the code is tested. Most of the tests are green."
    ],
    [
      "team, company, management",
      "is (always safe); British also are",
      "The team is small. The team are working from home."
    ],
    [
      "there, here, attached + be",
      "match the noun that follows",
      "There are two bugs. Here is the link. Attached are the logs."
    ],
    [
      "an -ing action as the subject",
      "verb for one",
      "Testing the APIs takes two days."
    ]
  ],
  rules: [
    {
      r: "With \"either ... or\" and \"neither ... nor\", the verb matches the nearer one. Put the one that is more than one last, and it sounds natural.",
      ex: [
        "Either my mother or my aunts are coming.",
        "Neither the boys nor their father is at home."
      ],
      more: true
    },
    {
      r: "In careful writing, \"either of\" and \"neither of\" take the verb for one. \"None of\" with more than one thing takes either form.",
      ex: [
        "Neither of the two shops is open.",
        "None of the lifts is working. None of the lifts are working."
      ],
      more: true
    },
    {
      r: "A team, a company or a department is one unit, and \"is\" is always safe. British English also says \"are\" when it means the people in it. \"Staff\" means all the people: \"the staff are\" (British), \"the staff is\" (American).",
      ex: [
        "Our team is small.",
        "The company is hiring testers.",
        "The team are working from home today. (British)",
        "The support staff are very helpful."
      ],
      more: true
    },
    {
      r: "After who, which or that, the verb matches the noun before it.",
      ex: [
        "the developer who works on payments",
        "the developers who work on payments",
        "The tests that fail are listed in the report."
      ],
      not: "I spoke to the developers who works on payments.",
      more: true
    },
    {
      r: "In fast speech people say \"there's\" even before more than one thing. In writing, and in an exam, use \"there are\".",
      ex: [
        "There's two people at the door. (only in speech)",
        "There are two people at the door."
      ],
      more: true
    },
    {
      r: "\"The data is\" is normal in everyday English and in software work. Research papers often write \"the data are\".",
      ex: [
        "The data is safe.",
        "The data are shown in Table 2. (a research paper)"
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "A group: one unit, or its members? (American and British)",
      cols: [
        "one unit: is",
        "its members: are (British)"
      ],
      rows: [
        [
          "The team is small.",
          "The team are working from home today.",
          "Size is about the unit. Working from home is about the people."
        ],
        [
          "The company is hiring.",
          "The company are very happy with us.",
          "American English keeps \"is\" in both."
        ],
        [
          "The staff is on strike. (American)",
          "The staff are on strike. (British)",
          "Never \"staffs\" for people: say \"staff\" or \"staff members\"."
        ],
        [
          "India is a big market.",
          "India are batting first. (British, in sport)",
          "A country as a team: British \"are\", American \"is\"."
        ]
      ],
      tip: "Write \"is\" at work: it is right everywhere. Stay with one choice in a sentence: \"The team has finished its tests.\""
    }
  ],
  say: [
    {
      r: "The -s on a verb has three sounds. After p, t, k and f it is \"s\". After s, z, sh, ch, j and x it is an extra beat, \"iz\". After every other sound it is \"z\".",
      ex: [
        "works, tests, asks (s)",
        "runs, needs, fails, plays (z)",
        "fixes, pushes, manages, releases (iz)"
      ]
    },
    {
      r: "Two common verbs change their vowel too: \"does\" is \"DUZ\" and \"says\" is \"SEZ\". \"has\" ends in a z sound.",
      ex: [
        "It does not work. (DUZ)",
        "She says it is ready. (SEZ)",
        "He has access. (haz)"
      ]
    },
    {
      r: "Do not swallow the -s after another consonant, and do not add a vowel before it. \"tests\" is one beat, and \"asks\" is one beat.",
      ex: [
        "The test fails. (the s is on the verb)",
        "The tests fail. (the s is on the noun)",
        "She asks good questions."
      ]
    },
    {
      r: "A dropped -s is the slip that listeners hear most. To them, \"She work in Pune\" sounds unfinished.",
      ex: [
        "She works in Pune.",
        "It depends on the client.",
        "He manages the team."
      ]
    }
  ],
  traps: [
    {
      wrong: "Everyone have eaten.",
      right: "Everyone has eaten.",
      note: "\"Everyone\" takes \"has\", like he and she. (Step 3)"
    },
    {
      wrong: "One of my friend is a doctor.",
      right: "One of my friends is a doctor.",
      note: "You pick one from a group, so \"friends\" takes -s. The verb stays \"is\". (Step 6)"
    },
    {
      wrong: "Does anyone has the wifi password?",
      right: "Does anyone have the wifi password?",
      note: "\"Does\" already did the matching, so the verb after it is plain: have. (Step 9)"
    },
    {
      wrong: "The prices of petrol has gone up.",
      right: "The price of petrol has gone up.",
      note: "Match the verb and the main word: the price has, or the prices have. (Step 5)"
    },
    {
      wrong: "Here is the photos you wanted.",
      right: "Here are the photos you wanted.",
      note: "After \"here\" and \"there\", look ahead to the noun: photos. (Step 8)"
    },
    {
      wrong: "People is very friendly here.",
      right: "People are very friendly here.",
      note: "\"People\" is more than one person, even with no -s. (Step 4)"
    },
    {
      wrong: "My brother and sister lives in Pune.",
      right: "My brother and sister live in Pune.",
      note: "Two people with \"and\" make \"they\", so there is no -s. (Step 2)"
    },
    {
      wrong: "My luggages are heavy.",
      right: "My luggage is heavy.",
      note: "\"Luggage\" cannot be counted, so it has no -s and takes \"is\". (Step 4)"
    },
    {
      wrong: "The hotel staffs are very helpful.",
      right: "The hotel staff are very helpful.",
      note: "\"Staff\" is already the whole group. \"Staffs\" for people is an Indian habit: say \"staff\" or \"staff members\". (Step 10)",
      habit: true
    },
    {
      wrong: "What is the next steps?",
      right: "What are the next steps?",
      note: "After \"what is\" or \"what are\", look ahead to the noun: \"steps\" is more than one, so \"are\". (Step 8)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "Everybody ___ at the table already.",
      options: [
        "is",
        "are",
        "be"
      ],
      answer: 0,
      why: "\"Everybody\" takes the verb for one person: is."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "People ___ complaining about the noise.",
      options: [
        "is",
        "are",
        "has"
      ],
      answer: 1,
      why: "\"People\" is more than one, so: are."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Farhan and Priya ___ in the same row every day. (sit)",
      answers: [
        "sit",
        "sat"
      ],
      why: "Two people joined by \"and\" make \"they\", so the verb has no -s."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "The list of guests are very long.",
      answers: [
        "The list of guests is very long.",
        "The guest list is very long."
      ],
      why: "The main word is \"list\", which is one thing. \"Guests\" is only the nearest word."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Nobody here ___ how to swim. (know)",
      answers: [
        "knows",
        "knew"
      ],
      why: "\"Nobody\" takes the verb for one person, so it gets -s: knows."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "one",
        "of",
        "my",
        "cousins",
        "lives",
        "near",
        "the",
        "airport"
      ],
      answers: [
        "One of my cousins lives near the airport."
      ],
      why: "\"One of\" is followed by more than one (cousins), but the verb is for one: lives."
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "The",
        "information",
        "on",
        "these",
        "signs",
        "out",
        "of",
        "date."
      ],
      gap: 5,
      word: "is",
      options: [
        "is",
        "are"
      ],
      why: "The main word is \"information\", which you cannot count, so: is. \"Signs\" is only the nearest word."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "The police is checking IDs at the gate today.",
      answers: [
        "The police are checking IDs at the gate today."
      ],
      why: "\"The police\" is always more than one, so it takes \"are\".",
      step: 4
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "A number of guests ___ ill, and the number of patients ___ growing.",
      options: [
        "are / is",
        "is / is",
        "are / are",
        "is / are"
      ],
      answer: 0,
      why: "\"A number of guests\" means several guests: are. \"The number\" is one figure: is."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Does everyone has a plate?",
      answers: [
        "Does everyone have a plate?",
        "Does everybody have a plate?",
        "Has everyone got a plate?"
      ],
      why: "\"Everyone\" takes \"does\". After \"does\" the verb stays plain: have."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "The quality of these shirts are poor, and the news about my refund are not good.",
      answers: [
        "The quality of these shirts is poor, and the news about my refund is not good."
      ],
      why: "The main word is \"quality\", which is one thing: is. \"News\" ends in -s, but it also takes \"is\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "Each of the rooms have a fan, but one of the fans do not work.",
      answers: [
        "Each of the rooms has a fan, but one of the fans does not work.",
        "Each room has a fan, but one of the fans does not work.",
        "Each of the rooms has a fan, but one of the fans is not working.",
        "Each room has a fan, but one of the fans is not working."
      ],
      why: "\"Each of\" and \"one of\" take the verb for one: has, does not."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"The packet of biscuits is open.\" What is open?",
      options: [
        "the packet",
        "the biscuits",
        "each biscuit"
      ],
      answer: 0,
      why: "The verb \"is\" points at the main word, \"packet\". \"Of biscuits\" only says which packet."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"A number of shops are closed.\" How many shops are closed?",
      options: [
        "exactly one",
        "several",
        "none: it only gives a figure"
      ],
      answer: 1,
      why: "\"A number of\" means several, so the verb is \"are\". \"The number of shops\" would be a figure: \"The number of shops is 12.\""
    },
    {
      t: "choose",
      stage: 1,
      step: 10,
      q: "A British friend writes: \"My family are all at the beach.\" Is the verb wrong?",
      options: [
        "No. British English also says \"are\" for the people in a family.",
        "Yes. A family is one group, so only \"is\" can be right here."
      ],
      answer: 0,
      why: "Both exist. \"Is\" treats the family as one group and is safe everywhere. \"Are\" is British, for the people in it."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Cooking for twenty guests ___ a whole day. (take)",
      answers: [
        "takes",
        "will take",
        "took"
      ],
      why: "The subject is the action \"cooking\", which is one thing: takes. \"Guests\" is only the nearest word."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "There ___ two beds and a sofa in the room now. (be)",
      answers: [
        "are"
      ],
      why: "After \"there\", look ahead. The first thing is \"two beds\", so the verb is \"are\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Five years ___ a long time to wait. (be)",
      answers: [
        "is",
        "was"
      ],
      why: "An amount of time is one unit, so it takes \"is\", although \"years\" has -s."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Where ___ my glasses? I can't read this. (be)",
      answers: [
        "are"
      ],
      why: "The verb matches the noun after it. \"Glasses\" is more than one, so \"are\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Anyone has a pen?",
      answers: [
        "Does anyone have a pen?",
        "Does anybody have a pen?",
        "Has anyone got a pen?",
        "Has anybody got a pen?",
        "Anyone have a pen?",
        "Anyone got a pen?"
      ],
      why: "The question needs \"does\", so the verb after it is plain: have. In quick chat, \"Anyone have a pen?\" is short for this."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "The United States ___ fifty states.",
      options: [
        "have",
        "has",
        "are having"
      ],
      answer: 1,
      why: "A name that ends in -s is still one country, so: has."
    },
    {
      t: "dictate",
      stage: 3,
      step: 1,
      say: "My son plays cricket, but my daughters play tennis.",
      why: "One -s each time. In \"son plays\" it is on the verb. In \"daughters play\" it is on the noun."
    },
    {
      t: "dictate",
      stage: 3,
      step: 6,
      say: "One of the lifts is out of order again.",
      why: "You hear \"lifts\" with -s and then \"is\". The verb follows \"one\", not \"lifts\"."
    },
    {
      t: "say",
      stage: 2,
      text: "It works. She fixes it. He manages the team. The build passes.",
      why: "Every verb here has its -s. \"fixes\", \"manages\" and \"passes\" get an extra beat: \"iz\".",
      step: 1
    },
    {
      t: "build",
      stage: 3,
      step: 6,
      start: "The shop is closed.",
      why: "\"One of the shops\" takes \"is\", however long the phrase after it. Adding \"and two in the market\" makes it more than one: are.",
      steps: [
        {
          add: "one of",
          answers: [
            "One of the shops is closed."
          ],
          bad: [
            "One of the shop is closed.",
            "One of the shops are closed."
          ]
        },
        {
          add: "in our street",
          answers: [
            "One of the shops in our street is closed."
          ],
          bad: [
            "One of the shops in our street are closed."
          ]
        },
        {
          add: "and two in the market",
          answers: [
            "One of the shops in our street and two in the market are closed."
          ],
          bad: [
            "One of the shops in our street and two in the market is closed."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "The first two lines of a status email to the whole team after a long weekend. Greet everyone, and say that the details of the release are attached.",
      plain: "Hope everyone are doing good. The details of the release is attached.",
      answers: [
        "I hope everyone is doing well. The details of the release are attached.",
        "Hope everyone is well. The release details are attached.",
        "I hope you are all well. The details of the release are in the attached file.",
        "I hope everyone had a good weekend. I have attached the details of the release."
      ],
      need: [
        {
          label: "Greet with the verb for one: \"everyone is\" (or \"you are all\")",
          any: [
            "everyone is",
            "everybody is",
            "you are all",
            "all of you are",
            "you all are",
            "everyone had",
            "everybody had",
            "you all had",
            "you had",
            "everyone has had",
            "everyone enjoyed",
            "you all enjoyed",
            "you are doing",
            "you are well",
            "you are all doing",
            "all of you had",
            "everyone has"
          ]
        },
        {
          label: "Mention the details of the release",
          any: [
            "details",
            "release notes",
            "notes"
          ]
        }
      ],
      avoid: [
        {
          label: "\"everyone\" takes \"is\", not \"are\"",
          any: [
            "everyone are",
            "everybody are",
            "everyone were",
            "everyone have"
          ]
        },
        {
          label: "\"details\" is plural: \"the details are\"",
          any: [
            "details is",
            "details of the release is",
            "details of release is",
            "details for the release is",
            "details about the release is",
            "notes is",
            "details was",
            "details has"
          ]
        }
      ],
      bad: [
        "Hope everyone is doing well. The details of the release is attached.",
        "I hope everyone are well. The details of the release are attached.",
        "Hope everyone are doing well. The release details is attached."
      ],
      why: "\"Everyone\" takes \"is\". The main word of the second subject is \"details\", which is plural: are.",
      step: 3
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "The minutes of the meeting is attached, and a number of points needs your review.",
      answers: [
        "The minutes of the meeting are attached, and a number of points need your review.",
        "The meeting minutes are attached, and a number of points need your review."
      ],
      why: "\"Minutes\" is more than one: are. \"A number of points\" means several points, so the verb is plain: need."
    },
    {
      t: "fill",
      stage: 3,
      step: 7,
      q: "Most of the food is ready, but most of the guests ___ not here yet. (be)",
      answers: [
        "are"
      ],
      why: "After \"most of\", the noun decides. \"Food\" cannot be counted: is. \"Guests\" is more than one: are."
    },
    {
      t: "choose",
      stage: 3,
      q: "Neither my father nor my brothers ___ seen this film.",
      options: [
        "has",
        "have",
        "is"
      ],
      answer: 1,
      why: "With \"neither ... nor\", the verb matches the nearer one: my brothers have. Put the one that is more than one last."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "What is the best places to eat near here?",
      answers: [
        "What are the best places to eat near here?",
        "What is the best place to eat near here?",
        "Which are the best places to eat near here?",
        "Where are the best places to eat near here?"
      ],
      why: "The verb matches the noun after it. Say \"are\" with \"places\", or keep \"is\" and make it one \"place\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "My knees hurts when I climb stairs.",
      answers: [
        "My knees hurt when I climb stairs.",
        "My knee hurts when I climb stairs."
      ],
      why: "\"My knees\" is more than one, so the verb has no -s."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Our neighbour ___ two cats, and we have a parrot. (have)",
      answers: [
        "has"
      ],
      why: "One neighbour is \"he\" or \"she\", so: has."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My husband and my son is at the barber.",
      answers: [
        "My husband and my son are at the barber.",
        "My husband and my son are at the barber's.",
        "My husband and son are at the barber.",
        "My husband and my son were at the barber."
      ],
      why: "Two people with \"and\" make \"they\", so \"are\"."
    },
    {
      t: "place",
      stage: 2,
      step: 2,
      words: [
        "Milk",
        "and",
        "bread",
        "in",
        "the",
        "fridge."
      ],
      gap: 3,
      word: "are",
      options: [
        "is",
        "are"
      ],
      why: "Two things joined by \"and\" take \"are\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Someone ___ at the door. Can you open it? (be)",
      answers: [
        "is"
      ],
      why: "\"Someone\" is one person, so: is."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "His advices were very helpful.",
      answers: [
        "His advice was very helpful.",
        "His advice is very helpful."
      ],
      why: "\"Advice\" cannot be counted. It has no -s and takes \"was\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "Your new trousers ___ very smart.",
      options: [
        "looks",
        "look"
      ],
      answer: 1,
      why: "\"Trousers\" is always more than one in English, so there is no -s on the verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Does your sister ___ glasses? (wear)",
      answers: [
        "wear"
      ],
      why: "\"Does\" already did the matching, so the verb has no -s: wear."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "There is many mosquitoes in this room.",
      answers: [
        "There are many mosquitoes in this room.",
        "There are a lot of mosquitoes in this room.",
        "There were many mosquitoes in this room."
      ],
      why: "Look ahead to the noun: mosquitoes, more than one. So \"are\"."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Describe your family and your friends in six sentences: who does what, and who likes what. Use he or she, \"my parents\", \"everyone\" and \"one of my friends\".",
      secs: 45,
      checklist: [
        "Every verb after he, she or one name had its -s",
        "\"Everyone\" had a verb for one person",
        "You said \"one of my friends\" and then is, has or a verb with -s"
      ],
      model: "There are five people in my family. My parents live with us, and my father walks in the park every morning. My wife teaches maths, and she loves old films. My brother and his wife run a small shop in Nashik. One of my friends plays the guitar very well. On Sundays everyone comes to our house, and we all eat together."
    },
    {
      kind: "write",
      ask: "Write a five-sentence status update on your team this week. Use \"everyone\" or \"nobody\", \"one of\", \"a number of\" or \"most of\", \"there is\" or \"there are\", and one -ing action as a subject.",
      min: 5,
      checklist: [
        "After everyone, nobody and \"one of\", the verb is for one",
        "After \"most of\" or \"a number of\", the verb matches the noun",
        "After a long subject, the verb still matches its main word"
      ],
      model: "Everyone on the team is back from leave this week. One of our testers is moving to the mobile project in June. A number of tickets from the last sprint are still open, but most of the critical work is done. There are two releases planned for Friday. Testing both builds on all devices takes about a day, so we will start on Wednesday."
    }
  ],
  probe: [
    4,
    10,
    12
  ],
  see: [
    "t:be",
    "t:present",
    "t:nouns",
    "t:much-many",
    "t:all-each",
    "t:there-is",
    "t:who-which",
    "l:uncountable-nouns",
    "l:endings-s-ed",
    "u:sn-ending-s"
  ],
  advPractice: [
    29
  ]
};
