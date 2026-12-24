// Grammar topic "a-the". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "a-the",
  name: "Articles: a, an, the",
  title: "a, an, the, or nothing",
  level: "core",
  needs: [
    "nouns"
  ],
  hook: "Any one, or new to your listener: a or an. The one you both know: the. Things in general: nothing.",
  use: "Every time you name a thing. The small word tells your listener whether you mean any one, the one you both know, or all of them.",
  glance: {
    cols: [
      "What you mean",
      "Use",
      "Example"
    ],
    rows: [
      [
        "One, any one, or new to the listener",
        "*a*, *an*",
        "I need *a* pen. I ate *an* apple."
      ],
      [
        "The one we both know",
        "*the*",
        "Where is *the* pen I gave you?"
      ],
      [
        "The only one",
        "*the*",
        "*The* sun is hot today."
      ],
      [
        "Things in general",
        "nothing",
        "Pens are cheap. Water is free here."
      ],
      [
        "A name",
        "nothing",
        "Meera lives in Pune."
      ]
    ]
  },
  steps: [
    {
      name: "Do I always need a small word before a noun?",
      say: [
        "If you talk about *one* thing that you can count, yes. Never leave it alone: put *a*, *an*, *the*, *my* or *this* before it. More than one thing, or something you cannot count, can stand alone."
      ],
      tables: [
        {
          cols: [
            "What you name",
            "Can it stand alone?",
            "Example"
          ],
          rows: [
            [
              "One thing you can count: car, key, shop",
              "No",
              "I have *a* car. Where is *my* key?"
            ],
            [
              "More than one: cars, keys, shops",
              "Yes",
              "We sell cars."
            ],
            [
              "Not counted: water, rice, money, help",
              "Yes",
              "I need help."
            ]
          ],
          note: "You can use a, an, the, my, his, this, that, one, each or every. Use only one of them: \"my car\", not \"the my car\"."
        }
      ],
      not: {
        wrong: "I bought new phone yesterday.",
        right: "I bought a new phone yesterday."
      },
      try: [
        {
          q: "We are looking for ___ in this area.",
          options: [
            "flat",
            "a flat"
          ],
          answer: 1,
          why: "\"Flat\" is one thing you can count, so it cannot stand alone."
        },
        {
          q: "Which sentence is complete?",
          options: [
            "She is waiting for bus.",
            "She is waiting for a bus.",
            "She is waiting for the a bus."
          ],
          answer: 1,
          why: "One bus needs one small word before it: a bus. Two small words together are wrong."
        },
        {
          q: "Do we have ___ at home?",
          options: [
            "rice",
            "a rice"
          ],
          answer: 0,
          why: "We do not count rice as one, two, three, so it takes no \"a\"."
        }
      ]
    },
    {
      name: "When do I say a, and when do I say the?",
      say: [
        "Ask: does my listener know *which one* I mean? If not, or if any one is fine, say *a* or *an*. If yes, say *the*. So the first time it is often \"a\", and after that it is \"the\"."
      ],
      tables: [
        {
          cols: [
            "What the listener knows",
            "Say",
            "Example"
          ],
          rows: [
            [
              "It is new: you mention it for the first time",
              "a, an",
              "I saw *a* dog outside."
            ],
            [
              "You mentioned it a moment ago",
              "the",
              "*The* dog was very thin."
            ],
            [
              "Any one is fine",
              "a, an",
              "Can you give me *a* glass?"
            ],
            [
              "Both of you can see it or know it",
              "the",
              "Please close *the* door."
            ],
            [
              "Your words say which one",
              "the",
              "*The* shirt you gave me is too big."
            ]
          ]
        }
      ],
      not: {
        wrong: "I bought a shirt and a belt. A shirt is too big.",
        right: "I bought a shirt and a belt. The shirt is too big."
      },
      try: [
        {
          q: "There is only one light in the room. You say: \"Please switch off ___ light.\"",
          options: [
            "a",
            "the",
            "an"
          ],
          answer: 1,
          why: "Both of you know which light it is, so: the light."
        },
        {
          q: "\"Do you have ___ pen?\" Any pen is fine.",
          options: [
            "a",
            "the"
          ],
          answer: 0,
          why: "Any one will do, so: a pen. \"The pen\" is one known pen."
        },
        {
          q: "We watched a film and ate at a restaurant. ___ film was long.",
          options: [
            "A",
            "The"
          ],
          answer: 1,
          why: "You mentioned the film a moment ago, so now it is known."
        }
      ]
    },
    {
      name: "Do I say a or an?",
      say: [
        "Listen to the *first sound* of the next word. Before the sounds a, e, i, o and u, say *an*. Before any other sound, say *a*. The sound decides, not the letter you see."
      ],
      tables: [
        {
          cols: [
            "The next sound",
            "Use",
            "Examples"
          ],
          rows: [
            [
              "a, e, i, o, u, as you hear them",
              "*an*",
              "an apple, an egg, an idea, an orange, an umbrella"
            ],
            [
              "Any other sound",
              "*a*",
              "a bag, a house, a shop, a year"
            ],
            [
              "An h that you do not say",
              "*an*",
              "an hour, an honest man"
            ],
            [
              "A u or eu that sounds like \"you\"",
              "*a*",
              "a uniform, a university, a European city"
            ],
            [
              "\"One\" sounds like \"won\"",
              "*a*",
              "a one-way ticket"
            ],
            [
              "Short forms: say the letter",
              "*an* or *a*",
              "an MBA (em), an SMS (ess), a TV (tee)"
            ]
          ],
          note: "The word right after it decides: an egg, but a boiled egg. A house, but an old house."
        }
      ],
      not: {
        wrong: "Wait for a hour.",
        right: "Wait for an hour."
      },
      try: [
        {
          q: "He bought ___ old car.",
          options: [
            "a",
            "an"
          ],
          answer: 1,
          why: "The next word is \"old\", and it starts with the sound o."
        },
        {
          q: "My son needs ___ new uniform.",
          options: [
            "a",
            "an"
          ],
          answer: 0,
          why: "The next word is \"new\", and it starts with n."
        },
        {
          q: "She studies at ___ university in Chennai.",
          options: [
            "an",
            "a"
          ],
          answer: 1,
          why: "\"University\" starts with the sound \"you\", so it takes \"a\", though you see a u."
        }
      ]
    },
    {
      name: "Which words almost always take the?",
      say: [
        "Say *the* when there is *only one*: only one in the world, only one around you both, or only one that fits your words."
      ],
      tables: [
        {
          cols: [
            "Only one ...",
            "Say"
          ],
          rows: [
            [
              "in the world",
              "*the* sun, *the* moon, *the* sky, *the* internet"
            ],
            [
              "in your home or building",
              "*the* kitchen, *the* fridge, *the* lift, *the* roof"
            ],
            [
              "because it is the top one",
              "*the* best shop, *the* biggest room"
            ],
            [
              "because of its place",
              "*the* first floor, *the* last train, *the* next stop"
            ],
            [
              "with same, only, right",
              "*the* same bus, *the* only chair, *the* right answer"
            ],
            [
              "because \"of\" or a few words tell which",
              "*the* name of your school, *the* man in the blue shirt"
            ]
          ],
          note: "Your own best thing takes \"my\", not \"the\": my best friend."
        }
      ],
      not: {
        wrong: "We live in same building.",
        right: "We live in the same building."
      },
      try: [
        {
          q: "This is ___ sweet shop in the city.",
          options: [
            "a best",
            "best",
            "the best"
          ],
          answer: 2,
          why: "Only one can be the best, so it takes \"the\"."
        },
        {
          q: "Excuse me, is this ___ to Howrah?",
          options: [
            "the last train",
            "last train"
          ],
          answer: 0,
          why: "A day has only one last train, so it takes \"the\"."
        },
        {
          q: "What is ___ of your street?",
          options: [
            "name",
            "the name"
          ],
          answer: 1,
          why: "\"Of your street\" tells which name, and there is only one."
        }
      ]
    },
    {
      name: "When do I say nothing?",
      say: [
        "Say nothing when you mean things *in general*: all of them, anywhere. This works for more than one thing (*dogs*) and for things you do not count (*tea*, *life*, *traffic*). With *the*, you mean some known ones."
      ],
      tables: [
        {
          cols: [
            "In general: nothing",
            "Known ones: the"
          ],
          rows: [
            [
              "*Children* like sweets.",
              "*The children* are asleep. (our children)"
            ],
            [
              "I love *music*.",
              "*The music* is too loud. (this music, now)"
            ],
            [
              "*Vegetables* are good for you.",
              "*The vegetables* are in the fridge."
            ],
            [
              "*Life* is short.",
              "*The life* of a farmer is hard."
            ]
          ]
        },
        {
          title: "Never a or an with these",
          cols: [
            "Do not count them",
            "Say"
          ],
          rows: [
            [
              "advice, information, news",
              "some advice, some news"
            ],
            [
              "furniture, luggage",
              "some furniture, a lot of luggage"
            ],
            [
              "money, work, traffic",
              "some money, a lot of work"
            ]
          ]
        }
      ],
      not: {
        wrong: "The honesty is important in a friend.",
        right: "Honesty is important in a friend."
      },
      to: [
        "nouns"
      ],
      try: [
        {
          q: "___ is bad for your teeth. All sugar, everywhere.",
          options: [
            "The sugar",
            "Sugar",
            "A sugar"
          ],
          answer: 1,
          why: "You mean sugar in general, so nothing goes before it."
        },
        {
          q: "Can you pass me ___, please? It is next to you.",
          options: [
            "salt",
            "a salt",
            "the salt"
          ],
          answer: 2,
          why: "You mean the salt on this table, which both of you can see."
        },
        {
          q: "He gave me ___ advice.",
          options: [
            "good",
            "a good"
          ],
          answer: 0,
          why: "Advice is not counted, so it never takes \"a\"."
        }
      ]
    },
    {
      name: "What do I say with jobs, illness and prices?",
      say: [
        "Use *a* or *an* to say what someone *is*. A job needs it when many people have the same job. Use it also for many small illnesses, and to mean \"each\" in a price or a rate."
      ],
      tables: [
        {
          cols: [
            "What you talk about",
            "Say"
          ],
          rows: [
            [
              "A job",
              "My wife is *a* nurse. He works as *an* electrician."
            ],
            [
              "What a thing or a person is",
              "It's *a* good film. She's *a* kind person."
            ],
            [
              "Small illnesses",
              "I have *a* fever, *a* cold, *a* cough, *a* headache."
            ],
            [
              "For each one: price, speed, how often",
              "sixty rupees *a* kilo, twice *a* day, 40 kilometres *an* hour"
            ]
          ],
          note: "Names of diseases take nothing: he has diabetes, she has dengue. An ache in another part can stand with or without \"a\": I have a stomach ache, I have stomach ache. If only one person holds a job, \"the\" or nothing is right too: she is the principal, she is principal of our school."
        }
      ],
      not: {
        wrong: "My father is doctor.",
        right: "My father is a doctor."
      },
      try: [
        {
          q: "My cousin is ___ in a school.",
          options: [
            "a teacher",
            "teacher"
          ],
          answer: 0,
          why: "A job needs \"a\" or \"an\" before it."
        },
        {
          q: "I think I have ___.",
          options: [
            "fever",
            "a fever"
          ],
          answer: 1,
          why: "Fever, cold, cough and headache take \"a\"."
        },
        {
          q: "Take this tablet twice ___.",
          options: [
            "a day",
            "the day",
            "in day"
          ],
          answer: 0,
          why: "Here \"a\" means \"each\": two times in each day."
        }
      ]
    },
    {
      name: "What about names?",
      say: [
        "A name stands alone: people, cities, most countries, languages, companies, days and months. A few country names have *the* inside them, and you must keep it."
      ],
      tables: [
        {
          cols: [
            "Name",
            "Say",
            "Example"
          ],
          rows: [
            [
              "People",
              "nothing",
              "I met *Kiran* yesterday."
            ],
            [
              "Cities and most countries",
              "nothing",
              "She moved from *Kochi* to *Canada*."
            ],
            [
              "Languages",
              "nothing",
              "Do you speak *Marathi*?"
            ],
            [
              "Companies and apps",
              "nothing",
              "He works at *Wipro*. Send it on *WhatsApp*."
            ],
            [
              "Days and months",
              "nothing",
              "See you on *Tuesday*. I was born in *May*."
            ],
            [
              "A few countries",
              "the",
              "*the* US, *the* UK, *the* UAE, *the* Netherlands"
            ],
            [
              "Famous buildings, rivers and seas",
              "mostly the",
              "*the* Taj Mahal, *the* Ganga, *the* Red Fort"
            ]
          ]
        }
      ],
      not: {
        wrong: "My uncle lives in US.",
        right: "My uncle lives in the US."
      },
      try: [
        {
          q: "My daughter is learning ___.",
          options: [
            "the French",
            "French"
          ],
          answer: 1,
          why: "The name of a language takes nothing."
        },
        {
          q: "We are going to ___ in December.",
          options: [
            "the UAE",
            "UAE"
          ],
          answer: 0,
          why: "\"The\" is part of this name, as in the UK and the US."
        },
        {
          q: "She works at ___.",
          options: [
            "the Flipkart",
            "a Flipkart",
            "Flipkart"
          ],
          answer: 2,
          why: "A company name stands alone."
        }
      ]
    },
    {
      name: "Home, work, school, office: which places take the?",
      say: [
        "With *home*, *work*, *school*, *college* and *bed*, say nothing when you go for the usual reason. Most other places in daily life take *the*: the office, the bank, the market."
      ],
      tables: [
        {
          cols: [
            "Nothing",
            "the"
          ],
          rows: [
            [
              "go *home*, be at *home*",
              "go to *the office*"
            ],
            [
              "go to *work*, be at *work*",
              "go to *the bank*, *the market*, *the shops*"
            ],
            [
              "go to *school*, *college*",
              "go to *the doctor*, *the dentist*"
            ],
            [
              "go to *bed*, be in *bed*",
              "go to *the station*, *the airport*"
            ],
            [
              "*in class*",
              "at *the gym*, at *the cinema*"
            ]
          ],
          note: "With go, come and get, \"home\" has no \"to\": go home, come home. A hospital: a patient is \"in hospital\" (British) or \"in the hospital\" (American). A visitor goes \"to the hospital\"."
        }
      ],
      not: {
        wrong: "I am going to office.",
        right: "I am going to the office."
      },
      try: [
        {
          q: "I need cash. I am going to ___.",
          options: [
            "bank",
            "the bank"
          ],
          answer: 1,
          why: "A bank takes \"the\", even if you do not name which bank."
        },
        {
          q: "It is late. Let us go ___.",
          options: [
            "to the home",
            "to home",
            "home"
          ],
          answer: 2,
          why: "\"Go home\" has no \"the\" and no \"to\"."
        },
        {
          q: "He was tired, so he went to ___ at nine.",
          options: [
            "bed",
            "the bed"
          ],
          answer: 0,
          why: "To sleep, you go to bed, with no \"the\"."
        }
      ]
    },
    {
      name: "What do I say with meals, travel and times?",
      say: [
        "Many everyday phrases have no small word. Learn them as one piece. Parts of the day are different: *in the morning*, but *at night*."
      ],
      tables: [
        {
          cols: [
            "Topic",
            "Nothing",
            "But with a or the"
          ],
          rows: [
            [
              "Meals",
              "have *lunch*, after *dinner*",
              "*a* big lunch, *the* lunch she made"
            ],
            [
              "How you travel",
              "by *bus*, by *train*, on *foot*",
              "take *the* bus, catch *a* train"
            ],
            [
              "Parts of the day",
              "at *night*, at *noon*",
              "in *the* morning, in *the* evening"
            ],
            [
              "Weeks, months, years",
              "next *week*, last *year*",
              "*the* week after next"
            ],
            [
              "Time off",
              "on *leave*, on *holiday*",
              "take *a* day off"
            ],
            [
              "Free time",
              "watch *TV*, play *cricket*",
              "watch *a* film, play *the* guitar"
            ]
          ],
          note: "You also hear \"play guitar\". Both are right."
        }
      ],
      not: {
        wrong: "I went to Kerala the last year.",
        right: "I went to Kerala last year."
      },
      try: [
        {
          q: "Shall we go by ___?",
          options: [
            "the metro",
            "metro",
            "a metro"
          ],
          answer: 1,
          why: "After \"by\", the way you travel takes nothing."
        },
        {
          q: "I will call you ___.",
          options: [
            "in the evening",
            "in evening"
          ],
          answer: 0,
          why: "Morning, afternoon and evening take \"the\". But \"at night\" and \"at noon\" have no \"the\"."
        },
        {
          q: "We usually have ___ at eight.",
          options: [
            "the breakfast",
            "a breakfast",
            "breakfast"
          ],
          answer: 2,
          why: "You mean the daily meal, so it takes nothing: have breakfast."
        }
      ]
    },
    {
      name: "When should I use some, one or my?",
      say: [
        "*A* and *an* are only for one thing. For more than one, or for things you do not count, say *some*. Use *one* only when the number matters. If it is yours, say *my*."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "One of many",
              "There is *a* chemist near my house."
            ],
            [
              "The number: one, not two",
              "I have only *one* key. Do not lose it."
            ],
            [
              "A few, or a little",
              "I bought *some* bananas and *some* milk."
            ],
            [
              "It belongs to you",
              "*My* phone is not working."
            ],
            [
              "It is near, and you point at it",
              "*This* seat is free."
            ]
          ]
        }
      ],
      not: {
        wrong: "I have a questions about the fees.",
        right: "I have some questions about the fees."
      },
      to: [
        "much-many",
        "pronouns"
      ],
      try: [
        {
          q: "I need ___ eggs for the cake.",
          options: [
            "an",
            "some",
            "a"
          ],
          answer: 1,
          why: "\"Eggs\" is more than one, so \"a\" and \"an\" cannot go with it."
        },
        {
          q: "You see a man at your gate. You tell your wife: \"There is ___ man at the gate.\"",
          options: [
            "a",
            "one"
          ],
          answer: 0,
          why: "You bring in someone new, and the number is not the point. \"One man\" sounds like counting."
        },
        {
          q: "We ordered two coffees, but we got only ___.",
          options: [
            "a",
            "one"
          ],
          answer: 1,
          why: "Here the number matters: one, not two."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Can you open the window?",
        "There's a parcel at the door.",
        "Is there any milk in the fridge?",
        "I'll be home in an hour."
      ]
    },
    {
      name: "In shops and on the way",
      ex: [
        "I'm looking for a black shirt.",
        "Do you have the same one in blue?",
        "Is there a chemist near here?",
        "How much is it for a kilo?"
      ]
    },
    {
      name: "At the doctor",
      ex: [
        "I have a cold and a sore throat.",
        "My son has had a fever since last night.",
        "How many times a day should I take it?",
        "Is the doctor in today?"
      ]
    },
    {
      name: "At work",
      ex: [
        "I have a question.",
        "I'm in a meeting. Can I call you back?",
        "She's on leave till Thursday.",
        "Can you share the link?"
      ]
    }
  ],
  talk: {
    title: "A short talk: looking for a flat",
    lines: [
      [
        "Nikhil",
        "Hi. I'm looking for *a* flat in this area."
      ],
      [
        "Agent",
        "There's *a* nice one near *the* park. It has two bedrooms."
      ],
      [
        "Nikhil",
        "Is there *a* lift in *the* building?"
      ],
      [
        "Agent",
        "Yes. *The* flat is on *the* fourth floor, and *the* lift is new."
      ],
      [
        "Nikhil",
        "Good. My mother has *a* bad knee. How much is *the* rent?"
      ],
      [
        "Agent",
        "Thirty thousand *a* month. Do you work near here?"
      ],
      [
        "Nikhil",
        "Yes, I'm *an* accountant. I walk to *the* office."
      ],
      [
        "Agent",
        "Perfect. We can see it in *the* evening, after work."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "One of many, or the first mention",
        r: "Say \"a\" or \"an\". The listener cannot yet tell which one you mean.",
        ex: [
          "We need a tester.",
          "I found a bug.",
          "Can you send me a report?"
        ]
      },
      {
        name: "Saying what a person or a thing is",
        r: "A job, and what a thing is, take \"a\" or \"an\".",
        ex: [
          "Farhan is an architect.",
          "It is a bug, not a feature.",
          "I work as a backend developer."
        ]
      },
      {
        name: "You have already mentioned it",
        r: "Say \"the\": the listener now knows which one you mean.",
        ex: [
          "I found a bug. The bug is in the payment flow.",
          "We hired a tester and two developers. The tester starts on Monday."
        ]
      },
      {
        name: "There is only one around you both",
        r: "Say \"the\" for the one in your project: the server, the client, the backend, the build. Also for the one in the world: the internet, the cloud, the market.",
        ex: [
          "Please restart the server.",
          "The client called this morning.",
          "The build is red again.",
          "I found the answer on the internet."
        ]
      },
      {
        name: "The words around the noun leave only one",
        r: "Say \"the\" with same, only, first, last, next, latest, main, best and biggest. But say \"last week\" and \"next week\", with no \"the\". An \"of\" phrase or a \"that\" part often does it too.",
        ex: [
          "We use the same database.",
          "Please install the latest version.",
          "What is the status of the release?",
          "I fixed the bug that Asha reported."
        ]
      },
      {
        name: "Things in general",
        r: "Use nothing before a plural or an uncountable noun. With \"the\", you would mean some known ones.",
        ex: [
          "Bugs are normal.",
          "Code review takes time.",
          "I like coffee.",
          "Feedback helps a new developer."
        ]
      },
      {
        name: "Titles, commit messages, bullet points and notes",
        r: "These drop a, an and the on purpose. A full sentence keeps them, in an email, a document or speech.",
        ex: [
          "Commit message: Fix login bug",
          "Email: I have fixed the login bug.",
          "Ticket title: Add retry to payment client",
          "Stand-up: I added a retry to the payment client."
        ]
      }
    ],
    no: [
      {
        name: "A rough amount: some, any, a few",
        ex: "I have some questions.",
        t: "much-many"
      },
      {
        name: "A mass noun such as feedback or advice",
        ex: "She gave me good advice.",
        t: "nouns"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "action",
      small: "a, an, the",
      what: "thing"
    },
    frames: [
      {
        tab: "First time",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "found"
          ],
          [
            "small",
            "a"
          ],
          [
            "what",
            "bug"
          ]
        ],
        end: ".",
        say: "I found a bug.",
        note: "A singular noun cannot stand alone. New to the listener, it takes \"a\"."
      },
      {
        tab: "Known",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "fixed"
          ],
          [
            "small",
            "the"
          ],
          [
            "what",
            "bug"
          ]
        ],
        end: ".",
        say: "I fixed the bug.",
        note: "Now we both know which bug, so \"a\" becomes \"the\"."
      },
      {
        tab: "Only one",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "restarted"
          ],
          [
            "small",
            "the"
          ],
          [
            "what",
            "server"
          ]
        ],
        end: ".",
        say: "I restarted the server.",
        note: "Our project has one server that we both mean, so it is \"the\" from the first mention."
      },
      {
        tab: "In general",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "fix"
          ],
          [
            "what",
            "bugs"
          ]
        ],
        end: ".",
        say: "I fix bugs.",
        note: "Bugs in general, more than one: the article goes away."
      },
      {
        tab: "A name",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "use"
          ],
          [
            "what",
            "Jira"
          ]
        ],
        end: ".",
        say: "I use Jira.",
        note: "A name stands alone. But \"the Jira board\": there the article belongs to \"board\"."
      }
    ]
  },
  form: [
    [
      "Step 1. Do we both know which one?",
      "the",
      "The build failed. Please restart the server."
    ],
    [
      "Step 2. If not: is it one thing you can count?",
      "a / an",
      "I found a bug. We need an owner."
    ],
    [
      "Step 3. If not: a plural or an uncountable noun",
      "nothing (or some)",
      "Bugs are normal. I need some feedback."
    ],
    [
      "a name: person, company, tool, city, language",
      "nothing",
      "Meera uses Jira at Infosys in Pune."
    ],
    [
      "a name before an ordinary noun",
      "the or a, for the noun",
      "the Jira board, a Jira ticket, the Pune office"
    ],
    [
      "before a vowel sound",
      "an",
      "an hour, an error, an MBA, an API, an 8-hour shift"
    ],
    [
      "before any other sound",
      "a",
      "a user, a UI, a URL, a one-time password"
    ],
    [
      "a job, or what something is",
      "a / an",
      "I am a developer. It is an open-source tool."
    ],
    [
      "same, only, first, last, next, latest, best",
      "the",
      "the same issue, the first step, the latest version"
    ],
    [
      "office, bank, airport, station, gym",
      "the",
      "in the office, to the airport"
    ],
    [
      "home, work, school, college, bed",
      "nothing",
      "at home, at work, go to college"
    ],
    [
      "fixed phrases",
      "nothing",
      "in production, on leave, on call, by email, at night, have lunch"
    ],
    [
      "titles, commit messages, bullet points",
      "nothing, on purpose",
      "Fix login bug. Add retry to payment client."
    ]
  ],
  rules: [
    {
      r: "When a name only describes an ordinary noun, the article comes back, because it belongs to that noun.",
      ex: [
        "Check the Jira board.",
        "I raised a Jira ticket.",
        "She moved to the Pune office.",
        "Log in to the AWS console."
      ],
      not: "Check Jira board.",
      more: true
    },
    {
      r: "In a cafe or restaurant, \"a coffee\" and \"two teas\" are right: you mean cups. In general, coffee and tea are not counted.",
      ex: [
        "Two teas and a coffee, please.",
        "I don't drink coffee."
      ],
      more: true
    },
    {
      r: "\"The\" with one thing can mean the whole kind. This is mostly for writing about animals and inventions. In speech, use the plural.",
      ex: [
        "The tiger is in danger.",
        "Tigers are in danger."
      ],
      more: true
    },
    {
      r: "School, college and bed take \"the\" when you mean the building or the furniture, not the usual reason for going.",
      ex: [
        "The school is closed today.",
        "The plumber went to the school to fix a tap.",
        "Your phone is on the bed."
      ],
      more: true
    },
    {
      r: "Notes, headlines, signs and commit messages drop a, an and the on purpose. Emails and speech keep them.",
      ex: [
        "Note: Call plumber.",
        "Speech: I need to call the plumber.",
        "Commit message: Fix login bug",
        "Email: I have fixed the login bug."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "the or nothing: known ones, or all in general?",
      cols: [
        "the: known ones",
        "nothing: in general, or a fixed phrase"
      ],
      rows: [
        [
          "The bugs are fixed.",
          "Bugs are normal.",
          "The bugs of this sprint. Or: all bugs, anywhere."
        ],
        [
          "The feedback was useful.",
          "Feedback is useful.",
          "The feedback you gave me. Or: feedback as an idea."
        ],
        [
          "I am going to the office.",
          "I am going to work.",
          "\"Office\" needs \"the\". Work, home, school and bed take nothing."
        ],
        [
          "Deploy it to the production server.",
          "Deploy it to production.",
          "With a noun like \"server\", the article comes back."
        ],
        [
          "The lunch was good.",
          "We had lunch at one.",
          "One known lunch, such as the team lunch. Or: the daily meal."
        ],
        [
          "The next two weeks are busy.",
          "I am on leave next week.",
          "The fourteen days from now. Or: the calendar week after this one."
        ],
        [
          "He is in the hospital. (American)",
          "He is in hospital. (British)",
          "For a patient, both are right. A visitor is \"at the hospital\" everywhere."
        ]
      ],
      tip: "Test: add \"in general\" after the noun. If the sentence still says what you mean, use nothing."
    },
    {
      title: "a or an: say it aloud",
      cols: [
        "a: before any other sound",
        "an: before a vowel sound"
      ],
      rows: [
        [
          "a user, a URL, a UI, a unit test",
          "an update, an urgent fix, an unknown error",
          "The letter u said \"yoo\" takes \"a\". Said as a plain vowel, as in \"up\" or \"urgent\", it takes \"an\"."
        ],
        [
          "a hotfix, a hard deadline",
          "an hour, an honest answer",
          "A silent h leaves a vowel sound first."
        ],
        [
          "a one-time password, a European client",
          "an on-call engineer, an email",
          "\"One\" starts with a \"w\" sound, and \"European\" with a \"y\" sound."
        ],
        [
          "a PR, a VPN, a JSON file, a UX review",
          "an API, an MBA, an HR call, an SMS, an FAQ",
          "Say the letter: F, H, L, M, N, R, S and X start with a vowel sound."
        ],
        [
          "a SQL query, said \"sequel\"",
          "an SQL query, said \"ess-cue-el\"",
          "Both are right. Follow the way your team says it."
        ],
        [
          "a 10-minute call, a 5-day sprint",
          "an 8-hour shift, an 11-member team",
          "Say the number: eight, eleven and eighteen start with a vowel sound."
        ]
      ],
      tip: "Go by your ear, not your eye. If you are not sure, say the two words together slowly."
    }
  ],
  say: [
    {
      r: "\"A\" is short and weak: uh, not \"ay\". \"An\" is uhn, and its n joins the next word.",
      ex: [
        "a bug: uh-BUG",
        "an hour: uh-NOW-uh",
        "an error: uh-NE-ruh"
      ]
    },
    {
      r: "\"The\" is dhuh before most sounds, and dhee before a vowel sound.",
      ex: [
        "the bug: dhuh-BUG",
        "the user: dhuh-YOO-zuh",
        "the office: dhee-O-fis",
        "the API: dhee-ay-pee-EYE"
      ]
    },
    {
      r: "The article is quiet and the noun is strong. A stressed \"AY\" or \"DHEE\" sounds like a contrast, and the listener waits for one.",
      ex: [
        "I SENT the rePORT to a CLIent.",
        "It is A fix. I am not sure it is THE fix."
      ]
    },
    {
      r: "Quiet is not missing. Drop the article, and an international listener hears a note, not a sentence, and has to work out what you mean.",
      ex: [
        "The client wants the report.",
        "I will raise a ticket after the call."
      ]
    },
    {
      r: "A date is written without \"the\" and \"of\", but British speakers say both. American speakers say the month first.",
      ex: [
        "Written: 5 May. Said: the fifth of May.",
        "American: May fifth."
      ]
    }
  ],
  traps: [
    {
      wrong: "I am going to office.",
      right: "I am going to the office.",
      note: "A very common habit in India. \"Office\" needs \"the\", \"my\" or \"our\". Home and work take nothing: go home, go to work.",
      habit: true
    },
    {
      wrong: "My father is doctor.",
      right: "My father is a doctor.",
      note: "There are many doctors, and your father is one of them: a doctor. (Step 6)",
      habit: true
    },
    {
      wrong: "I have fever and headache.",
      right: "I have a fever and a headache.",
      note: "Small illnesses take \"a\": a fever, a cold, a cough, a headache. (Step 6)",
      habit: true
    },
    {
      wrong: "We live in same building.",
      right: "We live in the same building.",
      note: "\"Same\" always has \"the\" before it: the same building, the same time. (Step 4)",
      habit: true
    },
    {
      wrong: "My brother works in one hospital in Pune.",
      right: "My brother works in a hospital in Pune.",
      note: "To say something new, use \"a\". \"One\" makes your listener think that the number is important. (Step 10)",
      habit: true
    },
    {
      wrong: "I bought new phone yesterday.",
      right: "I bought a new phone yesterday.",
      note: "One thing that you can count cannot stand alone. (Step 1)",
      habit: true
    },
    {
      wrong: "She has a MBA from an university in Pune.",
      right: "She has an MBA from a university in Pune.",
      note: "Go by the sound. \"MBA\" starts with \"em\", and \"university\" starts with \"you\". (Step 3)"
    },
    {
      wrong: "The life in Bengaluru is expensive.",
      right: "Life in Bengaluru is expensive.",
      note: "Life in general takes nothing, even with a place after it. (Step 5)"
    },
    {
      wrong: "My cousin lives in US.",
      right: "My cousin lives in the US.",
      note: "\"The\" is part of the name: the US, the UK, the UAE. (Step 7)",
      habit: true
    },
    {
      wrong: "Client wants report by Friday.",
      right: "The client wants the report by Friday.",
      note: "You both know which client and which report. Without \"the\", it sounds like a short note. (Step 2)",
      habit: true
    }
  ],
  practice: [
    {
      stage: 2,
      t: "choose",
      q: "The meeting lasted ___ hour.",
      options: [
        "a",
        "an",
        "the"
      ],
      answer: 1,
      why: "The \"h\" in \"hour\" is silent, so the word starts with a vowel sound: an hour.",
      step: 3
    },
    {
      stage: 2,
      t: "fill",
      q: "Arjun works as ___ analyst.",
      answers: [
        "an"
      ],
      why: "A job takes \"a\" or \"an\". \"Analyst\" starts with a vowel sound: an.",
      step: 6
    },
    {
      t: "place",
      stage: 2,
      step: 1,
      words: [
        "We",
        "need",
        "new",
        "sofa",
        "for",
        "the",
        "living",
        "room."
      ],
      gap: 2,
      word: "a",
      options: [
        "a",
        "an"
      ],
      why: "One sofa cannot stand alone. The next sound is \"n\", so: a new sofa."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My sister and I go to same dentist.",
      answers: [
        "My sister and I go to the same dentist."
      ],
      why: "\"Same\" always takes \"the\": the same dentist."
    },
    {
      stage: 2,
      t: "choose",
      q: "I usually have ___ lunch at my desk.",
      options: [
        "a",
        "the",
        "(nothing)"
      ],
      answer: 2,
      why: "Meals take nothing: have lunch, have breakfast, have dinner.",
      step: 9
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I go to office by the bus.",
      answers: [
        "I go to the office by bus.",
        "I go to work by bus.",
        "I go to my office by bus.",
        "I go to the office on the bus.",
        "I go to work on the bus.",
        "I go to my office on the bus.",
        "I take the bus to the office.",
        "I take the bus to work."
      ],
      why: "\"Office\" needs \"the\". After \"by\", the way you travel takes nothing: by bus, by metro."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "the",
        "doctor",
        "is",
        "on",
        "leave",
        "this",
        "week"
      ],
      answers: [
        "The doctor is on leave this week."
      ],
      also: [
        "This week the doctor is on leave."
      ],
      why: "Both people know which doctor, so: the doctor. \"On leave\" and \"this week\" have no \"the\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Kavita sent me a photo and a video. ___ video does not play. (a, an or the)",
      answers: [
        "The",
        "This",
        "That"
      ],
      why: "The video was mentioned a moment ago, so the listener now knows which one: the video."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I think the patience is important for a parent.",
      answers: [
        "I think patience is important for a parent.",
        "I think that patience is important for a parent."
      ],
      why: "Patience in general takes nothing."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "Which one is right?",
      options: [
        "Anita is a best cook in the family.",
        "Anita is the best cook in family.",
        "Anita is the best cook in the family."
      ],
      answer: 2,
      why: "\"Best\" means only one, so it takes \"the\". One family cannot stand alone, so it needs \"the\" too."
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "I forgot name of the hotel, so I called my friend at the night.",
      answers: [
        "I forgot the name of the hotel, so I called my friend at night.",
        "I forgot the name of the hotel, so I called my friend in the night.",
        "I forgot the hotel's name, so I called my friend at night.",
        "I forgot the hotel name, so I called my friend at night.",
        "I forgot the hotel's name, so I called my friend in the night.",
        "I forgot the hotel name, so I called my friend in the night.",
        "I forgot the name of the hotel, so I called my friend that night.",
        "I forgot the hotel's name, so I called my friend that night."
      ],
      why: "\"Of the hotel\" tells which name: the name of the hotel. \"At night\" is a fixed phrase with no \"the\"."
    },
    {
      stage: 3,
      t: "fix",
      wrong: "He is engineer in the US and works for an European client.",
      answers: [
        "He is an engineer in the US and works for a European client.",
        "He is an engineer in the U.S. and works for a European client.",
        "He is an engineer in the USA and works for a European client.",
        "He is an engineer in the United States and works for a European client."
      ],
      why: "A job takes \"a\" or \"an\", and \"engineer\" starts with a vowel sound. \"European\" starts with the sound \"yoo\", so: a European client. \"The US\" is right.",
      step: 6
    },
    {
      stage: 1,
      t: "choose",
      q: "Rohan says: \"I need a charger.\" Asha says: \"I need the charger.\" Who will be happy with any charger?",
      options: [
        "Rohan",
        "Asha",
        "Both of them"
      ],
      answer: 0,
      why: "\"A charger\" means any one. \"The charger\" means one charger that both people know, so no other will do.",
      step: 2
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"Meera is the manager of this shop.\" How many managers does the shop have?",
      options: [
        "More than one",
        "One",
        "We cannot tell"
      ],
      answer: 1,
      why: "\"The\" says there is only one. \"Meera is a manager in this shop\" would mean one of several."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "Which sentence is about all dogs, everywhere?",
      options: [
        "The dogs need a lot of love.",
        "Dogs need a lot of love.",
        "That dog needs a lot of love."
      ],
      answer: 1,
      why: "More than one, with nothing before it, means dogs in general. \"The dogs\" means some known dogs."
    },
    {
      stage: 1,
      t: "choose",
      q: "A client writes: \"Please send me the invoice.\" What does the client believe?",
      options: [
        "Any invoice will do.",
        "You have many invoices to choose from.",
        "You both know which invoice."
      ],
      answer: 2,
      why: "\"The\" tells you the client has one known invoice in mind. If you are not sure which, ask.",
      step: 2
    },
    {
      t: "match",
      stage: 1,
      step: 5,
      left: [
        "a shop",
        "the shop",
        "shops",
        "the shops"
      ],
      right: [
        "any one shop, or one new to the listener",
        "the one shop we both know",
        "all shops, in general",
        "the known group of shops"
      ],
      why: "The small word and the -s together tell the listener how many, and whether they already know which."
    },
    {
      stage: 1,
      t: "choose",
      q: "\"I have one suggestion.\" What does \"one\" tell the listener that \"a\" would not?",
      options: [
        "The suggestion is very important.",
        "Nothing: \"one\" and \"a\" mean the same.",
        "The number matters: one, not two or three."
      ],
      answer: 2,
      why: "\"One\" stresses the number. For plain \"one of many\", say \"a suggestion\". \"One\" in place of \"a\" is a common habit.",
      step: 10
    },
    {
      stage: 2,
      t: "choose",
      q: "Which line has every \"a\" and \"an\" right?",
      options: [
        "a MBA, an UI designer, an hour, a one-time password",
        "an MBA, a UI designer, an hour, a one-time password",
        "an MBA, a UI designer, a hour, an one-time password"
      ],
      answer: 1,
      why: "Go by the sound: \"em-bee-ay\", \"yoo-eye\", \"our\", \"wun\". A vowel sound takes \"an\", and any other sound takes \"a\".",
      step: 3
    },
    {
      stage: 2,
      t: "fill",
      q: "The ticket is not in the backlog. Please check ___ Jira board.",
      answers: [
        "the",
        "our",
        "your"
      ],
      why: "Jira is a name, but here it only describes \"board\". A board is an ordinary noun you can count, so the article comes back: the Jira board."
    },
    {
      stage: 2,
      t: "dictate",
      say: "I sent the report to a client in the US.",
      why: "The articles are weak: dhuh and uh. They are quiet, but they are there. \"The US\" keeps its \"the\".",
      step: 7
    },
    {
      stage: 2,
      t: "dictate",
      say: "She is an engineer at a bank in Pune.",
      why: "Listen for \"an\" joined to \"engineer\", and for the weak \"a\" before \"bank\". The city takes nothing.",
      step: 6
    },
    {
      t: "say",
      stage: 2,
      step: 3,
      text: "An old friend of mine lives an hour from the airport."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I bought ticket to the Mumbai and called the Meera.",
      answers: [
        "I bought a ticket to Mumbai and called Meera.",
        "I bought a ticket for Mumbai and called Meera.",
        "I bought the ticket to Mumbai and called Meera.",
        "I bought my ticket to Mumbai and called Meera.",
        "I bought tickets to Mumbai and called Meera."
      ],
      why: "One ticket cannot stand alone: a ticket. Mumbai and Meera are names, and a name takes nothing."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "My uncle lives in UK and speaks the Tamil at home.",
      answers: [
        "My uncle lives in the UK and speaks Tamil at home.",
        "My uncle lives in the United Kingdom and speaks Tamil at home."
      ],
      why: "\"The UK\" has \"the\" inside the name. The name of a language takes nothing."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "My son is at the home, and Priya is on the leave till Monday.",
      answers: [
        "My son is at home, and Priya is on leave till Monday.",
        "My son is at home, and Priya is on leave until Monday."
      ],
      why: "\"At home\" and \"on leave\" have no \"the\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "My aunt gave me a good advice about money.",
      answers: [
        "My aunt gave me good advice about money.",
        "My aunt gave me some good advice about money.",
        "My aunt gave me a good piece of advice about money.",
        "My aunt gave me a piece of good advice about money.",
        "My aunt gave me a piece of advice about money.",
        "My aunt gave me a good tip about money."
      ],
      why: "Advice is not counted, so it never takes \"a\". Say \"good advice\" or \"some good advice\"."
    },
    {
      stage: 3,
      t: "upgrade",
      ask: "You wrote these notes for yourself. Now say them at the stand-up, in full sentences.",
      plain: "Fixed login bug. Raised PR. Waiting for review from team lead.",
      answers: [
        "I fixed the login bug and raised a PR. I am waiting for a review from the team lead.",
        "I have fixed the login bug and raised a PR. Now I am waiting for the team lead to review it.",
        "I fixed the login bug and raised a pull request. I am waiting for a review from my team lead."
      ],
      need: [
        {
          label: "\"the login bug\": the team knows which one",
          any: [
            "the login bug",
            "a login bug",
            "the bug",
            "a bug"
          ]
        },
        {
          label: "\"a PR\" or \"a pull request\"",
          any: [
            "a pr",
            "the pr",
            "a pull request",
            "the pull request",
            "my pr",
            "my pull request"
          ]
        },
        {
          label: "\"the team lead\" or \"my team lead\"",
          any: [
            "the team lead",
            "my team lead",
            "our team lead",
            "the lead",
            "my lead",
            "our lead",
            "the team lead's",
            "my team lead's",
            "our team lead's",
            "the lead's",
            "my lead's",
            "our lead's",
            "the tech lead",
            "my tech lead",
            "our tech lead"
          ]
        }
      ],
      avoid: [
        {
          label: "A singular noun cannot stand alone: the login bug, a PR, the team lead",
          any: [
            "fixed login bug",
            "raised pr",
            "raised pull request",
            "from team lead",
            "for team lead"
          ]
        }
      ],
      bad: [
        "I fixed login bug and raised PR. I am waiting for review from team lead.",
        "I fixed the login bug and raised PR. I am waiting for a review from the team lead.",
        "I fixed the login bug and raised a PR. I am waiting for a review from team lead."
      ],
      why: "Notes and commit messages drop articles. Spoken sentences keep them: the bug the team knows, a new PR, the one team lead.",
      step: 2
    },
    {
      stage: 3,
      t: "build",
      start: "Asha is an engineer.",
      why: "A company name stands alone. Your team is known, so it takes \"the\". \"Only\" points at exactly one, so \"the only one\".",
      steps: [
        {
          add: "at Infosys",
          answers: [
            "Asha is an engineer at Infosys."
          ],
          bad: [
            "Asha is an engineer at the Infosys.",
            "Asha is engineer at Infosys."
          ]
        },
        {
          add: "in the payments team",
          answers: [
            "Asha is an engineer in the payments team at Infosys.",
            "Asha is an engineer at Infosys in the payments team."
          ],
          bad: [
            "Asha is an engineer in payments team at Infosys.",
            "Asha is an engineer at Infosys in payments team."
          ]
        },
        {
          add: "the only one who knows the old code",
          answers: [
            "Asha is an engineer in the payments team at Infosys, and the only one who knows the old code.",
            "Asha is an engineer in the payments team at Infosys, and she is the only one who knows the old code.",
            "Asha is an engineer in the payments team at Infosys. She is the only one who knows the old code.",
            "Asha is an engineer at Infosys in the payments team, and the only one who knows the old code.",
            "Asha is an engineer at Infosys in the payments team, and she is the only one who knows the old code.",
            "Asha is an engineer at Infosys in the payments team. She is the only one who knows the old code."
          ],
          bad: [
            "Asha is an engineer in the payments team at Infosys, and only one who knows the old code.",
            "Asha is an engineer in the payments team at Infosys, and she is only one who knows the old code."
          ]
        }
      ],
      step: 7
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "Hi Meera, I left book in the car. Can you take it when you go to office? I will meet you there in a hour.",
      answers: [
        "Hi Meera, I left a book in the car. Can you take it when you go to the office? I will meet you there in an hour.",
        "Hi Meera, I left a book in the car. Can you take it when you go to work? I will meet you there in an hour.",
        "Hi Meera, I left a book in the car. Can you take it when you go to your office? I will meet you there in an hour.",
        "Hi Meera, I left the book in the car. Can you take it when you go to the office? I will meet you there in an hour.",
        "Hi Meera, I left the book in the car. Can you take it when you go to work? I will meet you there in an hour.",
        "Hi Meera, I left the book in the car. Can you take it when you go to your office? I will meet you there in an hour.",
        "Hi Meera, I left my book in the car. Can you take it when you go to the office? I will meet you there in an hour.",
        "Hi Meera, I left my book in the car. Can you take it when you go to work? I will meet you there in an hour.",
        "Hi Meera, I left my book in the car. Can you take it when you go to your office? I will meet you there in an hour."
      ],
      why: "One book cannot stand alone. \"Office\" needs \"the\". The h in \"hour\" is silent, so: an hour."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "There is spider in the bathroom.",
      answers: [
        "There is a spider in the bathroom."
      ],
      why: "One spider cannot stand alone, and it is new to the listener: a spider."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "can",
        "I",
        "have",
        "a",
        "glass",
        "of",
        "water"
      ],
      end: "?",
      answers: [
        "Can I have a glass of water?"
      ],
      why: "One glass needs \"a\". Water is not counted, so it stands alone."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "My grandmother has ___ beautiful garden. (a, an or nothing)",
      answers: [
        "a"
      ],
      why: "One garden cannot stand alone. \"Beautiful\" starts with b, so: a beautiful garden."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "It started to rain, and I did not have ___ umbrella. (a or an)",
      answers: [
        "an"
      ],
      why: "\"Umbrella\" starts with the sound u, as in \"up\", so: an umbrella."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Our flat is on ___ second floor. (a, an or the)",
      answers: [
        "the"
      ],
      why: "A building has only one second floor, so: the second floor."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I cannot come today. I have fever.",
      answers: [
        "I cannot come today. I have a fever.",
        "I cannot come today. I've got a fever."
      ],
      why: "Fever takes \"a\", like a cold and a headache."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Tomatoes are forty rupees ___ kilo. (a, an or the)",
      answers: [
        "a"
      ],
      why: "Here \"a\" means \"for each\": forty rupees for each kilo."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "My daughter is six. She goes to ___ by bus.",
      options: [
        "the school",
        "school",
        "a school"
      ],
      answer: 1,
      why: "She goes there to study, the usual reason, so \"school\" takes nothing."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "We must leave for ___ airport at five. (a, an or the)",
      answers: [
        "the"
      ],
      why: "Airport, station and bank take \"the\" in daily speech."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "We usually go to Goa by the train.",
      answers: [
        "We usually go to Goa by train.",
        "We usually take the train to Goa.",
        "We usually go to Goa on the train."
      ],
      why: "After \"by\", say nothing: by train, by car, by metro."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I drink warm milk ___ night.",
      answers: [
        "at",
        "every",
        "each"
      ],
      why: "Say \"at night\", with no \"the\". But say \"in the morning\" and \"in the evening\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I need a new shoes for the wedding.",
      answers: [
        "I need new shoes for the wedding.",
        "I need some new shoes for the wedding.",
        "I need a new pair of shoes for the wedding.",
        "I need a pair of new shoes for the wedding."
      ],
      why: "\"Shoes\" is more than one, so \"a\" cannot go with it. Say \"some\", or nothing, or \"a pair of\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "I bought ___ vegetables and a kilo of rice. (a, an or some)",
      answers: [
        "some"
      ],
      why: "\"Vegetables\" is more than one, so: some vegetables."
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "There's a man at the door with a parcel.",
      why: "The man and the parcel are new, so they take \"a\". You both know the door, so it takes \"the\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Describe your home and your street in five or six sentences. Say what there is, and then say something more about one of the things.",
      min: 5,
      checklist: [
        "Every single thing has a, an, the, my or this before it",
        "A new thing takes a or an; when you mention it again, it takes the",
        "Names of people, cities and days stand alone"
      ],
      model: "I live in a small flat in Pune with my parents. The flat is on the third floor, and it has a balcony. There is a park behind the building, and I walk there in the evening. There is also a bakery on our street. The bakery opens at seven, and it has the best bread in the area. On Sunday I buy some bread and an apple cake, and we have breakfast together."
    },
    {
      kind: "speak",
      ask: "Introduce yourself in 30 to 40 seconds: your job, your company, your team and one thing you built. Record it, then listen for every a, an and the.",
      secs: 40,
      checklist: [
        "\"I am a ...\" for your job, with a or an",
        "\"the\" for your team and for the one product you work on",
        "No \"the\" before your company or your city"
      ],
      model: "I'm Vikram. I'm a backend developer at a fintech company in Pune. I work in the payments team, and I'm the owner of the refund service. Last year I built an API that handles about two thousand requests a second. Before that, I spent three years at Infosys as a Java developer."
    }
  ],
  probe: [
    6,
    12,
    30
  ],
  see: [
    "t:nouns",
    "t:noun-groups",
    "t:much-many",
    "t:compare",
    "l:uncountable-nouns",
    "u:sn-weak-forms",
    "u:sn-linking",
    "u:sp-introduce"
  ],
  advPractice: [
    20
  ]
};
