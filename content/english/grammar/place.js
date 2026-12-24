// Grammar topic "place". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "place",
  name: "Prepositions of place and movement",
  title: "in the room, on the call, at my desk, to the office",
  level: "core",
  hook: "In a space, on a surface, at a point. Movement takes to, but go home, come here, reach the station and enter the room take nothing.",
  use: "To say where a person or a thing is, where someone is going, and how they travel.",
  glance: {
    cols: [
      "You mean",
      "Use",
      "Example"
    ],
    rows: [
      [
        "Inside a space",
        "in",
        "*in* the kitchen, *in* Pune"
      ],
      [
        "On a surface, a road, a floor",
        "on",
        "*on* the table, *on* MG Road"
      ],
      [
        "At a point",
        "at",
        "*at* the door, *at* the station"
      ],
      [
        "Going to a place",
        "to",
        "I'm going *to* the bank."
      ],
      [
        "Going home, here, there",
        "nothing",
        "I'm going home."
      ],
      [
        "After reach, enter, visit",
        "nothing",
        "I reached the station."
      ],
      [
        "On board, or in a small car",
        "on, in",
        "*on* the bus, *in* a cab"
      ],
      [
        "The way you travel",
        "by",
        "*by* bus, *by* car"
      ]
    ]
  },
  steps: [
    {
      name: "Do I say in, on or at?",
      say: [
        "Say *in* when something is inside a space. Say *on* when it touches a surface. Say *at* for a point: the place where you stand, wait or meet."
      ],
      tables: [
        {
          cols: [
            "Where",
            "Use",
            "Examples"
          ],
          rows: [
            [
              "Inside a space",
              "*in*",
              "*in* the kitchen, *in* my bag, *in* the car"
            ],
            [
              "On a surface",
              "*on*",
              "*on* the table, *on* the wall, *on* the floor"
            ],
            [
              "At a point",
              "*at*",
              "*at* the door, *at* the bus stop, *at* the gate"
            ]
          ]
        },
        {
          title: "The same place, seen in two ways",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "She is *in* the shop.",
              "inside its walls"
            ],
            [
              "She is *at* the shop.",
              "that is where she is now, inside or just outside"
            ],
            [
              "Sit *in* the armchair.",
              "a deep, soft seat"
            ],
            [
              "Sit *on* the chair.",
              "a hard, flat seat"
            ]
          ]
        }
      ],
      not: {
        wrong: "The milk is at the fridge.",
        right: "The milk is in the fridge."
      },
      try: [
        {
          q: "Your glasses are ___ the shelf.",
          options: [
            "on",
            "in",
            "at"
          ],
          answer: 0,
          why: "A shelf is a surface, so things are on it."
        },
        {
          q: "There is no water ___ the bottle.",
          options: [
            "on",
            "at",
            "in"
          ],
          answer: 2,
          why: "The water is inside, so say \"in\"."
        },
        {
          q: "Someone is ___ the door. Can you open it?",
          options: [
            "in",
            "at"
          ],
          answer: 1,
          why: "The door is a point where the person stands: at the door."
        }
      ]
    },
    {
      name: "What about cities, roads, floors and addresses?",
      say: [
        "A city, an area or a country is a space: *in*. A road or a floor of a building takes *on*. An address with a number is a point: *at*."
      ],
      tables: [
        {
          cols: [
            "Place",
            "Use",
            "Example"
          ],
          rows: [
            [
              "Country, city, area",
              "*in*",
              "I live *in* Jaipur, *in* Malviya Nagar."
            ],
            [
              "Road or street",
              "*on*",
              "The clinic is *on* Station Road."
            ],
            [
              "Floor",
              "*on*",
              "We live *on* the third floor."
            ],
            [
              "Address with a number",
              "*at*",
              "They live *at* 22 Lake Road."
            ]
          ],
          note: "British speakers also say \"in Station Road\". \"On\" is safe everywhere."
        }
      ],
      not: {
        wrong: "My flat is in the second floor.",
        right: "My flat is on the second floor."
      },
      try: [
        {
          q: "My uncle lives ___ Canada.",
          options: [
            "at",
            "in",
            "on"
          ],
          answer: 1,
          why: "A country is a space with borders, so it takes \"in\"."
        },
        {
          q: "The dentist is ___ the first floor.",
          options: [
            "on",
            "in",
            "at"
          ],
          answer: 0,
          why: "A floor takes \"on\"."
        },
        {
          q: "Our house is ___ 15 Temple Street.",
          options: [
            "on",
            "in",
            "at"
          ],
          answer: 2,
          why: "With the house number, it is one point: at."
        }
      ]
    },
    {
      name: "At home, in hospital, at the airport: which word?",
      say: [
        "Some places have a fixed phrase. Learn each one whole, and notice which ones have no \"the\"."
      ],
      tables: [
        {
          cols: [
            "No \"the\"",
            "With \"the\""
          ],
          rows: [
            [
              "*at* home",
              "*at* the airport, *at* the station"
            ],
            [
              "*at* work",
              "*at* the office, *in* the office"
            ],
            [
              "*at* school, *at* college",
              "*at* the doctor's, *at* the bank"
            ],
            [
              "*in* bed",
              "*in* the garden, *in* the rain"
            ],
            [
              "*in* hospital (as a patient)",
              "*at* a party, *at* a wedding"
            ]
          ],
          note: "Americans say \"in the hospital\" for a patient too, and \"in school\" for a student."
        }
      ],
      not: {
        wrong: "Is your mother in home?",
        right: "Is your mother at home?"
      },
      to: [
        "a-the"
      ],
      try: [
        {
          q: "My father is ___ today. He has a cold.",
          options: [
            "at home",
            "in home",
            "at the home"
          ],
          answer: 0,
          why: "The phrase is \"at home\", with no \"the\"."
        },
        {
          q: "We met ___ a wedding.",
          options: [
            "on",
            "at"
          ],
          answer: 1,
          why: "A wedding is an event, and events take \"at\"."
        },
        {
          q: "It is ten o'clock, and he is still ___.",
          options: [
            "in bed",
            "at the bed"
          ],
          answer: 0,
          why: "The phrase for resting or sleeping is \"in bed\"."
        }
      ]
    },
    {
      name: "Do I say go home or go to home?",
      say: [
        "Movement to a place or a person takes *to*. But put nothing before *home*, *here*, *there*, *abroad*, *upstairs* and *outside*."
      ],
      tables: [
        {
          cols: [
            "With to",
            "With nothing"
          ],
          rows: [
            [
              "I'm going *to* the market.",
              "I'm going *home*."
            ],
            [
              "Come *to* my house.",
              "Come *here*."
            ],
            [
              "She moved *to* Dubai.",
              "She moved *abroad*."
            ],
            [
              "We walked *to* the park.",
              "We walked *there*."
            ],
            [
              "Give it *to* me.",
              "Go *upstairs*."
            ]
          ],
          note: "\"To\" does come back in \"to my home\" and \"to her home\"."
        }
      ],
      not: {
        wrong: "I went to home early.",
        right: "I went home early."
      },
      try: [
        {
          q: "Let's go ___. It is getting cold.",
          options: [
            "to inside",
            "to home",
            "home"
          ],
          answer: 2,
          why: "There is no \"to\" before home, inside or outside."
        },
        {
          q: "He walks ___ school.",
          options: [
            "to",
            "at",
            "in"
          ],
          answer: 0,
          why: "School is the place he moves towards: to school."
        },
        {
          q: "Have you ever been to Goa? We went ___ last year.",
          options: [
            "there",
            "to there"
          ],
          answer: 0,
          why: "\"There\" already holds the \"to\"."
        }
      ]
    },
    {
      name: "Do I say reach, reach to, arrive at or get to?",
      say: [
        "These verbs mean nearly the same, but the word after each one is different. *Reach*, *enter*, *visit* and *leave* take the place directly."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "What comes next",
            "Example"
          ],
          rows: [
            [
              "reach",
              "the place",
              "We *reached* the hotel at ten."
            ],
            [
              "get",
              "*to* + the place",
              "We *got to* the hotel at ten."
            ],
            [
              "arrive",
              "*at* a building, *in* a city",
              "We *arrived at* the hotel. We *arrived in* Agra."
            ],
            [
              "enter",
              "the place",
              "She *entered* the room."
            ],
            [
              "visit",
              "the place or the person",
              "I *visited* my uncle."
            ],
            [
              "leave",
              "the place",
              "I *left* the house at six."
            ]
          ],
          note: "With home, here and there: get home, arrive home, reach home."
        }
      ],
      not: {
        wrong: "I reached to the airport late.",
        right: "I reached the airport late."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "Call me when you ___ the station.",
          options: [
            "reach",
            "reach to",
            "arrive"
          ],
          answer: 0,
          why: "\"Reach\" takes the place directly. \"Arrive\" would need \"at\"."
        },
        {
          q: "They arrived ___ Delhi last night.",
          options: [
            "to",
            "in",
            "at"
          ],
          answer: 1,
          why: "Delhi is a city: arrive in. \"Arrive\" never takes \"to\"."
        },
        {
          q: "How do I ___ your house?",
          options: [
            "get",
            "get to"
          ],
          answer: 1,
          why: "\"Get\" needs \"to\" before a place."
        }
      ]
    },
    {
      name: "How do I say how I travel?",
      say: [
        "For the way you travel, say *by* with nothing after it but the word: by bus. When you are inside, say *on* for a bus, train or plane, and *in* for a car."
      ],
      tables: [
        {
          cols: [
            "How you travel",
            "Where you are now"
          ],
          rows: [
            [
              "*by* bus, *by* train, *by* metro",
              "*on* the bus, *on* the train, *on* the metro"
            ],
            [
              "*by* plane, *by* air",
              "*on* the plane, *on* a flight"
            ],
            [
              "*by* car, *by* cab, *by* auto",
              "*in* the car, *in* a cab, *in* an auto"
            ],
            [
              "*by* bike",
              "*on* my bike"
            ],
            [
              "*on* foot",
              "(walking)"
            ]
          ]
        },
        {
          title: "Getting in and out",
          cols: [
            "Bus, train, plane, bike",
            "Car, cab, auto"
          ],
          rows: [
            [
              "get *on* the bus",
              "get *in* the car, get *into* the car"
            ],
            [
              "get *off* the bus",
              "get *out of* the car"
            ]
          ]
        }
      ],
      not: {
        wrong: "I came by the bus.",
        right: "I came by bus."
      },
      try: [
        {
          q: "I go to work ___.",
          options: [
            "by the metro",
            "by metro",
            "with metro"
          ],
          answer: 1,
          why: "After \"by\", there is no \"the\"."
        },
        {
          q: "I can't talk now. I am ___ the bus.",
          options: [
            "on",
            "in",
            "by"
          ],
          answer: 0,
          why: "Bus, train and plane take \"on\"."
        },
        {
          q: "We got ___ the cab at the corner.",
          options: [
            "off",
            "out of"
          ],
          answer: 1,
          why: "You get out of a car or a cab, and off a bus or a train."
        }
      ]
    },
    {
      name: "How do I say next to, behind and opposite?",
      say: [
        "Some of these need a second word: next *to*, in front *of*. The others take the place directly: behind, near, opposite, under, above."
      ],
      tables: [
        {
          cols: [
            "Needs a second word",
            "Takes nothing"
          ],
          rows: [
            [
              "next *to* the bank",
              "*near* the bank"
            ],
            [
              "in front *of* the bank",
              "*behind* the bank"
            ],
            [
              "close *to* the bank",
              "*opposite* the bank"
            ],
            [
              "across *from* the bank",
              "*beside* the bank"
            ],
            [
              "between the bank *and* the shop",
              "*above*, *below* or *under* the bank"
            ]
          ],
          note: "\"Opposite\" means facing it, on the other side. \"Next to\" means at its side."
        }
      ],
      not: {
        wrong: "The park is opposite to our house.",
        right: "The park is opposite our house."
      },
      try: [
        {
          q: "Who is sitting next ___ you?",
          options: [
            "of",
            "to",
            "from"
          ],
          answer: 1,
          why: "\"Next\" needs \"to\"."
        },
        {
          q: "There is a small park ___ the school.",
          options: [
            "near of",
            "behind",
            "behind of"
          ],
          answer: 1,
          why: "\"Behind\" takes the place directly."
        },
        {
          q: "The bakery is between the bank ___ the post office.",
          options: [
            "and",
            "to"
          ],
          answer: 0,
          why: "\"Between\" joins its two places with \"and\"."
        }
      ]
    },
    {
      name: "Do I say into, out of, onto or from?",
      say: [
        "Use *into* for going inside and *out of* for coming outside. Use *onto* for going to a surface and *off* for leaving it. *From* gives the starting place."
      ],
      tables: [
        {
          cols: [
            "Movement",
            "Example"
          ],
          rows: [
            [
              "To the inside",
              "She jumped *into* the pool."
            ],
            [
              "To the outside",
              "Take your phone *out of* your pocket."
            ],
            [
              "To a surface",
              "The cat jumped *onto* the bed."
            ],
            [
              "Away from a surface",
              "The plate fell *off* the table."
            ],
            [
              "Starting place",
              "I'm calling *from* Lucknow."
            ],
            [
              "One side to the other",
              "Walk *across* the road."
            ],
            [
              "Inside, from end to end",
              "We drove *through* the tunnel."
            ]
          ],
          note: "With \"put\", plain \"in\" and \"on\" are enough: put it in the bag, put it on the table."
        }
      ],
      not: {
        wrong: "He got out from the car.",
        right: "He got out of the car."
      },
      try: [
        {
          q: "She took the keys ___ her bag.",
          options: [
            "out of",
            "off",
            "out"
          ],
          answer: 0,
          why: "The keys were inside, and now they are outside: out of."
        },
        {
          q: "Be careful. Don't fall ___ the ladder.",
          options: [
            "out of",
            "off"
          ],
          answer: 1,
          why: "A ladder is something you are on, so you fall off it."
        },
        {
          q: "\"Where are you ___?\" \"I'm ___ Kerala.\"",
          options: [
            "from / from",
            "from / of"
          ],
          answer: 0,
          why: "Your starting place takes \"from\", also in the question."
        }
      ]
    },
    {
      name: "What do I say for phones, calls and websites?",
      say: [
        "A phone, a call, a screen, a website or an app like WhatsApp takes *on*. Something that holds text or pictures takes *in*."
      ],
      tables: [
        {
          cols: [
            "on",
            "in"
          ],
          rows: [
            [
              "*on* the phone, *on* a call",
              "*in* a meeting, *in* a class"
            ],
            [
              "*on* WhatsApp, *on* YouTube",
              "*in* the group, *in* the chat"
            ],
            [
              "*on* the website",
              "*in* the email, *in* the message"
            ],
            [
              "*on* my phone, *on* my laptop",
              "*in* the folder, *in* the file"
            ],
            [
              "*on* TV, *on* page ten",
              "*in* the book, *in* the newspaper"
            ]
          ],
          note: "On a screen or a page: at the top, at the bottom, on the left, on the right, in the middle."
        }
      ],
      not: {
        wrong: "I saw it in YouTube.",
        right: "I saw it on YouTube."
      },
      try: [
        {
          q: "She can't come now. She is ___ the phone.",
          options: [
            "at",
            "on",
            "in"
          ],
          answer: 1,
          why: "You talk on the phone."
        },
        {
          q: "The address is ___ my last message.",
          options: [
            "in",
            "on"
          ],
          answer: 0,
          why: "A message holds words, so say \"in\"."
        },
        {
          q: "Sign here, ___ the bottom of the page.",
          options: [
            "in",
            "at",
            "to"
          ],
          answer: 1,
          why: "Top and bottom take \"at\". Left and right take \"on\"."
        }
      ]
    },
    {
      name: "How do I ask where?",
      say: [
        "Put *Where* first, then the usual question order. You do not need \"to\" or \"at\" at the end, because *Where* already says it. Only *from* must stay."
      ],
      tables: [
        {
          cols: [
            "You want to know",
            "Ask"
          ],
          rows: [
            [
              "The place of a thing",
              "*Where is* the washroom?"
            ],
            [
              "Where someone is going",
              "*Where are* you *going*?"
            ],
            [
              "Someone's home",
              "*Where do* you *live*?"
            ],
            [
              "The starting place",
              "Where are you *from*?"
            ],
            [
              "The way",
              "*How do I get to* the station?"
            ],
            [
              "How far it is",
              "*How far is* it *from* here?"
            ],
            [
              "A place near you",
              "*Is there* a bank *near* here?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Where you are going to?",
        right: "Where are you going?"
      },
      to: [
        "ask",
        "indirect-q"
      ],
      try: [
        {
          q: "Which question is right?",
          options: [
            "Where is the ticket counter?",
            "Where the ticket counter is?"
          ],
          answer: 0,
          why: "After \"where\", \"is\" comes before the thing."
        },
        {
          q: "\"How do I ___ the museum?\" \"Take bus 12.\"",
          options: [
            "reach to",
            "go",
            "get to"
          ],
          answer: 2,
          why: "To ask the way, say \"How do I get to\". \"Go\" would also need \"to\"."
        },
        {
          q: "\"___ is it from here?\" \"Two kilometres.\"",
          options: [
            "How long",
            "How far",
            "Where"
          ],
          answer: 1,
          why: "The answer is a distance, so ask \"How far\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Your keys are on the table.",
        "There's someone at the door.",
        "Mum's in the kitchen.",
        "The charger is next to the bed."
      ]
    },
    {
      name: "Finding the way",
      ex: [
        "Is there a chemist near here?",
        "How do I get to the station?",
        "It's on the left, opposite the bank.",
        "Go through the gate and turn right."
      ]
    },
    {
      name: "Travelling",
      ex: [
        "I'm on the train.",
        "I've just got off the bus.",
        "I'll be home by eight.",
        "We arrive in Delhi at nine."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm working from home today.",
        "He's on a call.",
        "The lift is behind you.",
        "It's in the email I sent you."
      ]
    }
  ],
  talk: {
    title: "A short talk: finding the restaurant",
    lines: [
      [
        "Neha",
        "Hi, Sameer. I'm *in* a cab. Where are you?"
      ],
      [
        "Sameer",
        "I'm *at* the restaurant already. It's *on* Church Street."
      ],
      [
        "Neha",
        "I know the street. Is it *near* the metro station?"
      ],
      [
        "Sameer",
        "Yes, it's *opposite* the station, *next to* a bookshop."
      ],
      [
        "Neha",
        "The driver can't stop there. I'll get *out of* the cab here and walk."
      ],
      [
        "Sameer",
        "Fine. When you *reach* the bookshop, go *upstairs*. We're *on* the first floor."
      ],
      [
        "Neha",
        "I can see it! Are you *at* the table by the window?"
      ],
      [
        "Sameer",
        "Yes. Look up. I can see you!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Inside a room, a city or a file",
        r: "Say \"in\" for the inside of a space: a room, a building, an area, a city, a country. Say it also for what a text holds: in the file, in the logs.",
        ex: [
          "Asha is in the meeting room.",
          "I live in Chennai.",
          "The details are in the email.",
          "The error is in the logs."
        ]
      },
      {
        name: "On a floor, a road or a page",
        r: "Say \"on\" for a surface or a line: a desk, a wall, a page, a screen, a road, a floor of a building.",
        ex: [
          "My laptop is on the desk.",
          "The diagram is on page two.",
          "We sit on the third floor.",
          "The office is on MG Road."
        ]
      },
      {
        name: "At a desk, an address or an event",
        r: "Say \"at\" for a point: a door, a desk, a gate, an address with a number, an event. Say at home (never \"in home\"), at work and at the airport.",
        ex: [
          "I am at my desk.",
          "We met at a conference.",
          "She is at home today.",
          "The office is at 14 MG Road."
        ]
      },
      {
        name: "Tools, calls, servers and repos",
        r: "Online, a platform, a device or a line takes \"on\". A container of content takes \"in\".",
        ex: [
          "I will share it on Slack.",
          "The price is on the website.",
          "The link is in the channel.",
          "The fix is in production."
        ]
      },
      {
        name: "Saying how you are travelling",
        r: "Say \"on\" for a bus, a train, a flight and the metro, and \"in\" for a car, a cab or an auto. For how you travel, say \"by\" with no article: by metro, not \"by the metro\".",
        ex: [
          "I am on the bus.",
          "I am in a cab, ten minutes away.",
          "I come to work by metro.",
          "She came on foot."
        ]
      },
      {
        name: "Going somewhere, or sending something",
        r: "Movement to a place or a person takes \"to\".",
        ex: [
          "I go to the office by metro.",
          "Please send the file to me.",
          "They moved to Germany."
        ]
      },
      {
        name: "Pointing at something on a screen",
        r: "Say at the top and at the bottom, on the left and on the right, in the middle and in the corner.",
        ex: [
          "The search box is at the top of the page.",
          "The menu is on the left.",
          "Click the icon in the top right corner."
        ]
      }
    ],
    no: [
      {
        name: "A time, not a place",
        ex: "The call is at 9:30 on Monday.",
        t: "in-on-at"
      },
      {
        name: "The preposition belongs to the verb",
        ex: "It depends on the client.",
        t: "verb-with"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "subject",
      verb: "verb",
      small: "to, at, in",
      what: "place"
    },
    frames: [
      {
        tab: "go to",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "went"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "the office"
          ]
        ],
        end: ".",
        say: "I went to the office.",
        note: "Movement to a place takes \"to\"."
      },
      {
        tab: "home",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "went"
          ],
          [
            "what",
            "home"
          ]
        ],
        end: ".",
        say: "I went home.",
        note: "\"to\" goes away before home, here, there and abroad. Many say \"I went to home\"."
      },
      {
        tab: "reach",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "reached"
          ],
          [
            "what",
            "the office"
          ]
        ],
        end: ".",
        say: "I reached the office.",
        note: "No preposition after reach, enter, attend or visit. Many say \"I reached to office\"."
      },
      {
        tab: "arrive",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "arrived"
          ],
          [
            "small",
            "at"
          ],
          [
            "what",
            "the office"
          ]
        ],
        end: ".",
        say: "I arrived at the office.",
        note: "\"arrive\" takes \"at\" for a building and \"in\" for a city. Never \"arrived to\"."
      },
      {
        tab: "in a city",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "work"
          ],
          [
            "small",
            "in"
          ],
          [
            "what",
            "Bengaluru"
          ]
        ],
        end: ".",
        say: "I work in Bengaluru.",
        note: "A city is a space you are inside, so \"in\". Many say \"at Bengaluru\"."
      }
    ]
  },
  form: [
    [
      "inside a space",
      "in",
      "in the room, in the building, in Pune, in India"
    ],
    [
      "a surface or a line",
      "on",
      "on the desk, on the wall, on the third floor, on MG Road"
    ],
    [
      "a point, an address, an event",
      "at",
      "at the door, at my desk, at 14 MG Road, at a conference"
    ],
    [
      "fixed phrases",
      "at",
      "at home, at work, at the office, at the airport"
    ],
    [
      "a platform, a device, a line",
      "on",
      "on Slack, on the website, on the server, on a call"
    ],
    [
      "a container of content",
      "in",
      "in the channel, in the app, in the repo, in an email, in a meeting"
    ],
    [
      "transport",
      "on a bus, train, flight; in a car or cab; by bus",
      "I am on the train. I came by bus."
    ],
    [
      "movement",
      "to",
      "I go to the office. Send it to me."
    ],
    [
      "movement, no preposition",
      "home, here, there, abroad",
      "go home, come here, move abroad"
    ],
    [
      "verbs with no preposition",
      "reach, enter, visit, attend, leave",
      "reach the office, enter the room"
    ],
    [
      "arrive",
      "at a building, in a city: never \"to\"",
      "arrive at the hotel, arrive in Delhi"
    ],
    [
      "going inside, coming out, starting point",
      "into, out of, from",
      "Copy it into the folder. I am calling from Kochi."
    ],
    [
      "on a screen or a page",
      "at the top / bottom, on the left / right, in the corner",
      "The button is at the top, on the right."
    ]
  ],
  rules: [
    {
      r: "You are \"on a call\" and \"in a meeting\". Code runs on a server, on my laptop and on a branch, but it lives in a repo, in a folder and in the cloud.",
      ex: [
        "Meera is on a call with the vendor.",
        "She is in a meeting until four.",
        "It works on my laptop.",
        "The script is in the tools folder."
      ],
      not: "She is on a meeting until four.",
      more: true
    },
    {
      r: "British speakers say \"in the team\", and Americans say \"on the team\". Both are right. Everyone says \"in the company\" and \"in the department\".",
      ex: [
        "There are six people in my team.",
        "There are six people on my team.",
        "She is the best designer in the company."
      ],
      more: true
    },
    {
      r: "Data moves with \"to\" and \"from\": upload to, deploy to, push to, log in to, connect to, download from. Once it is there, it is stored in a database and installed on a machine.",
      ex: [
        "Please upload the report to the portal.",
        "We deploy to production on Thursdays.",
        "I downloaded it from the shared drive.",
        "The tool is installed on every laptop."
      ],
      not: "Please upload the report in the portal.",
      more: true
    },
    {
      r: "\"I have been to Goa\" means you went and came back. \"He has gone to Goa\" means he is still there. With \"been\", the word is \"to\", not \"in\", for a visit.",
      ex: [
        "Have you ever been to Goa?",
        "I have been to the new mall twice.",
        "She has gone to the bank. She will be back soon."
      ],
      more: true
    },
    {
      r: "\"By\" a place means very near it: by the window, by the sea. \"Along\" means following a line. \"Towards\" gives only the direction.",
      ex: [
        "We had a table by the window.",
        "They walked along the beach.",
        "He ran towards the gate."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "on or in, online?",
      cols: [
        "on: a platform, a device, a line",
        "in: a container of content"
      ],
      rows: [
        [
          "I am on a call.",
          "I am in a meeting.",
          "A call is a line. Chat tools also write \"in a call\", but \"on a call\" is always safe."
        ],
        [
          "Post it on Slack.",
          "Post it in the release channel.",
          "The tool is a platform. A channel holds the messages."
        ],
        [
          "The price is on the website.",
          "The setting is in the app.",
          "You look at a website. You open an app and go inside it."
        ],
        [
          "It runs on the server.",
          "It runs in production.",
          "A machine takes \"on\". An environment takes \"in\"."
        ],
        [
          "The code is on GitHub, on the main branch.",
          "The code is in the repo, in the utils folder.",
          "A service and a branch take \"on\". A repo and a folder hold files."
        ],
        [
          "The total is on the dashboard.",
          "The total is in the report.",
          "A screen takes \"on\". A document takes \"in\"."
        ]
      ],
      tip: "Ask: is it a surface you look at or a line you connect to? Then \"on\". Does it hold things inside? Then \"in\"."
    }
  ],
  say: [
    {
      r: "\"To\" and \"at\" are weak and quick before a place: tuh, uht. The place carries the stress.",
      ex: [
        "I went to the office. (tuh dhee OF-is)",
        "She is at her desk. (uht huh DESK)",
        "Send it to me. (SEND it tuh mee)"
      ]
    },
    {
      r: "Before a vowel sound, \"the\" is said dhee: the office, the airport, the app. Before a consonant it is dhuh.",
      ex: [
        "the office (dhee OF-is)",
        "the airport (dhee AIR-pawt)",
        "the meeting room (dhuh MEE-ting room)"
      ]
    },
    {
      r: "\"Into\" and \"onto\" are strong at the start, and the end is weak before a consonant: IN-tuh, ON-tuh. \"Opposite\" has three syllables, with the strong part first.",
      ex: [
        "She walked into the room. (IN-tuh dhuh ROOM)",
        "The cafe is opposite the office. (OP-uh-zit)"
      ]
    }
  ],
  traps: [
    {
      wrong: "I reached to the airport late.",
      right: "I reached the airport late.",
      note: "\"Reach\" takes the place directly. \"Get\" is the one that needs \"to\": I got to the airport. (Step 5)",
      habit: true
    },
    {
      wrong: "We went to home after dinner.",
      right: "We went home after dinner.",
      note: "Home, here and there take no \"to\" after go, come and get. (Step 4)",
      habit: true
    },
    {
      wrong: "My sister lives at Hyderabad.",
      right: "My sister lives in Hyderabad.",
      note: "A city or a country is a space you are inside, so it takes \"in\". (Step 2)",
      habit: true
    },
    {
      wrong: "My flat is in the second floor.",
      right: "My flat is on the second floor.",
      note: "A floor takes \"on\". (Step 2)"
    },
    {
      wrong: "The park is opposite to our house.",
      right: "The park is opposite our house.",
      note: "Before a place, \"opposite\" needs no \"to\", and adding it sounds unusual abroad. \"Across from our house\" is also right. (Step 7)",
      habit: true
    },
    {
      wrong: "We arrived to the hall at nine.",
      right: "We arrived at the hall at nine.",
      note: "Say \"arrive at\" a building or an event, and \"arrive in\" a city. Never \"arrive to\". (Step 5)"
    },
    {
      wrong: "I came by the bus.",
      right: "I came by bus.",
      note: "After \"by\", there is no \"the\". But \"on the bus\" keeps it. (Step 6)"
    },
    {
      wrong: "He got out from the car.",
      right: "He got out of the car.",
      note: "From the inside to the outside is \"out of\". (Step 8)",
      habit: true
    },
    {
      wrong: "I am out of station till Monday.",
      right: "I am out of town till Monday.",
      note: "\"Out of station\" is used only in South Asia, so other readers will not understand it. Say \"out of town\", \"away\" or \"travelling\".",
      habit: true
    },
    {
      wrong: "The car park is at the backside of the building.",
      right: "The car park is behind the building.",
      note: "Outside India, \"backside\" means the part of the body you sit on. Say \"behind\" or \"at the back of\".",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      q: "Your charger is ___ the table.",
      options: [
        "in",
        "on",
        "to"
      ],
      answer: 1,
      why: "A table top is a surface, so it takes \"on\".",
      step: 1
    },
    {
      t: "choose",
      stage: 2,
      q: "Our client is ___ Singapore.",
      options: [
        "in",
        "on",
        "at"
      ],
      answer: 0,
      why: "A city or a country takes \"in\".",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I reached to the station at eight.",
      answers: [
        "I reached the station at eight.",
        "I got to the station at eight.",
        "I arrived at the station at eight."
      ],
      why: "\"Reach\" takes no preposition after it.",
      step: 5
    },
    {
      t: "fill",
      stage: 2,
      q: "Rohan is ___ a call with the client.",
      answers: [
        "on",
        "in"
      ],
      why: "You are \"on a call\". Chat tools also write \"in a call\", so you will hear both.",
      step: 9
    },
    {
      t: "place",
      stage: 2,
      words: [
        "Please",
        "send",
        "the",
        "invoice",
        "me",
        "today."
      ],
      gap: 4,
      word: "to",
      options: [
        "to",
        "at",
        "on"
      ],
      why: "The invoice moves to a person, so it takes \"to\": send it to me.",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      wrong: "She wants to move to abroad next year.",
      answers: [
        "She wants to move abroad next year.",
        "She wants to go abroad next year."
      ],
      why: "There is no \"to\" before abroad, home, here or there: move abroad, go home.",
      step: 4
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "she",
        "arrived",
        "in",
        "Mumbai",
        "last",
        "night"
      ],
      answers: [
        "She arrived in Mumbai last night.",
        "Last night she arrived in Mumbai."
      ],
      why: "\"Arrive\" takes \"in\" before a city. The time goes at the end, or at the very start.",
      also: [
        "She arrived last night in Mumbai."
      ],
      step: 5
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "My grandparents live ___ the fourth floor.",
      options: [
        "in",
        "on",
        "at"
      ],
      answer: 1,
      why: "A floor takes \"on\": on the fourth floor."
    },
    {
      t: "fill",
      stage: 2,
      q: "I am ___ my desk if you need me.",
      answers: [
        "at"
      ],
      why: "A desk is a point where you are, so it takes \"at\".",
      step: 1
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "When I entered into the kitchen, my son was eating my lunch.",
      answers: [
        "When I entered the kitchen, my son was eating my lunch.",
        "When I went into the kitchen, my son was eating my lunch.",
        "When I came into the kitchen, my son was eating my lunch.",
        "When I walked into the kitchen, my son was eating my lunch."
      ],
      why: "There is no other word after \"enter\": entered the kitchen."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "I came to here by the bus and reached to the hospital at ten.",
      answers: [
        "I came here by bus and reached the hospital at ten.",
        "I came here on the bus and reached the hospital at ten.",
        "I came here by bus and got to the hospital at ten.",
        "I came here on the bus and got to the hospital at ten.",
        "I came here by bus and arrived at the hospital at ten.",
        "I came here on the bus and arrived at the hospital at ten."
      ],
      why: "There is no \"to\" before \"here\" or after \"reach\". \"By bus\" takes no \"the\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 2,
      q: "Which one is right?",
      options: [
        "We live in the third floor, on Pune.",
        "We live on the third floor, at Pune.",
        "We live on the third floor of a building in Pune."
      ],
      answer: 2,
      why: "A floor takes \"on\", and a city takes \"in\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"I walked into the shop.\" Where did the walk end?",
      options: [
        "Outside the shop, near the door.",
        "Inside the shop.",
        "Somewhere on the way to it."
      ],
      answer: 1,
      why: "\"Into\" is movement that ends inside. \"To the shop\" would only give the direction."
    },
    {
      t: "choose",
      stage: 1,
      q: "Dinesh messages: \"I'm at the airport.\" What do we know?",
      options: [
        "He is at that location, inside or just outside.",
        "He is sitting in the plane.",
        "He is on his way to the airport."
      ],
      answer: 0,
      why: "\"At\" treats the airport as a point on the map. It does not say exactly where inside it he is.",
      step: 3
    },
    {
      t: "choose",
      stage: 1,
      q: "Which message says that Asha is travelling right now?",
      options: [
        "Asha is at the station.",
        "Asha is in Pune.",
        "Asha is on the train."
      ],
      answer: 2,
      why: "\"On the train\" means on board. \"At the station\" is a point, and \"in Pune\" is a city.",
      step: 6
    },
    {
      t: "match",
      stage: 1,
      left: [
        "in",
        "on",
        "at",
        "no preposition"
      ],
      right: [
        "Bengaluru",
        "the second floor",
        "14 MG Road",
        "abroad, after \"move\""
      ],
      why: "A city is a space, a floor is a surface, and an address with a number is a point. \"Abroad\" takes nothing.",
      step: 2
    },
    {
      t: "fill",
      stage: 2,
      q: "The fix is tested, but it is not ___ production yet.",
      answers: [
        "in"
      ],
      why: "An environment holds the running code, so it takes \"in\": in production, in staging."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "The button is ___ the left of the screen.",
      answers: [
        "on",
        "at",
        "to"
      ],
      why: "The sides take \"on\": on the left, on the right. Top and bottom take \"at\"."
    },
    {
      t: "choose",
      stage: 2,
      q: "We arrived ___ the hotel at midnight.",
      options: [
        "to",
        "at",
        "on"
      ],
      answer: 1,
      why: "\"Arrive\" takes \"at\" for a building. It never takes \"to\".",
      step: 5
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "The chemist is opposite to the metro station.",
      answers: [
        "The chemist is opposite the metro station.",
        "The chemist is across from the metro station.",
        "The chemist is across the road from the metro station."
      ],
      why: "\"Opposite\" takes the place directly, with no \"to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "My husband is out of station till Monday.",
      answers: [
        "My husband is out of town till Monday.",
        "My husband is out of town until Monday.",
        "My husband is away till Monday.",
        "My husband is away until Monday.",
        "My husband is travelling till Monday.",
        "My husband is travelling until Monday."
      ],
      why: "\"Out of station\" is understood only in South Asia. The usual phrases are \"out of town\" and \"away\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "please",
        "upload",
        "your",
        "file",
        "to",
        "our",
        "shared",
        "folder"
      ],
      answers: [
        "Please upload your file to our shared folder."
      ],
      why: "Data moves \"to\" a place: upload to, push to, deploy to.",
      also: [
        "Please upload our file to your shared folder.",
        "Upload your file to our shared folder please.",
        "Upload our file to your shared folder please."
      ]
    },
    {
      t: "place",
      stage: 2,
      words: [
        "The",
        "printer",
        "is",
        "between",
        "the",
        "lift",
        "the",
        "pantry."
      ],
      gap: 6,
      word: "and",
      options: [
        "and",
        "to",
        "or"
      ],
      why: "\"Between\" joins its two ends with \"and\": between the lift and the pantry.",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Please park at the backside of the building.",
      answers: [
        "Please park behind the building.",
        "Please park at the back of the building.",
        "Please park at the rear of the building."
      ],
      why: "Say \"behind\" or \"at the back of\". Outside India, \"backside\" is a word for a part of the body.",
      step: 7
    },
    {
      t: "dictate",
      stage: 3,
      say: "She is on a call in the meeting room.",
      answers: [
        "She's on a call in the meeting room."
      ],
      why: "\"On\" and \"in\" are short and weak, so listen for them: a call takes \"on\", and a room takes \"in\".",
      step: 9
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "My aunt lives.",
      steps: [
        {
          add: "on the fourth floor",
          answers: [
            "My aunt lives on the fourth floor."
          ],
          bad: [
            "My aunt lives in the fourth floor.",
            "My aunt lives at the fourth floor."
          ]
        },
        {
          add: "next to the lift",
          answers: [
            "My aunt lives on the fourth floor, next to the lift."
          ],
          bad: [
            "My aunt lives on the fourth floor, next the lift.",
            "My aunt lives on the fourth floor, next of the lift."
          ]
        },
        {
          add: "opposite the stairs",
          answers: [
            "My aunt lives on the fourth floor, next to the lift, opposite the stairs.",
            "My aunt lives on the fourth floor, next to the lift and opposite the stairs."
          ],
          bad: [
            "My aunt lives on the fourth floor, next to the lift, opposite to the stairs."
          ]
        }
      ],
      why: "A floor takes \"on\". \"Next\" needs \"to\", and \"opposite\" takes the place directly."
    },
    {
      t: "upgrade",
      stage: 3,
      step: 5,
      ask: "A friend from Sydney is visiting you tomorrow. Message them how to find your flat.",
      plain: "When you reach to building, come to third floor. My flat is opposite to the lift.",
      answers: [
        "When you reach the building, come to the third floor. My flat is opposite the lift.",
        "When you get to the building, come up to the third floor. My flat is opposite the lift.",
        "When you arrive at the building, come to the third floor. My flat is across from the lift."
      ],
      need: [
        {
          label: "Name the floor with \"the\"",
          any: [
            "the third floor",
            "the 3rd floor",
            "floor three",
            "floor 3",
            "level three",
            "level 3"
          ]
        },
        {
          label: "Say where the flat is: opposite, across from, next to, near",
          any: [
            "opposite the",
            "across from",
            "facing the",
            "next to",
            "near the",
            "by the",
            "beside the",
            "in front of",
            "close to"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"to\" after reach or arrive",
          any: [
            "reach to",
            "reached to",
            "reaching to",
            "arrive to",
            "arrived to",
            "arriving to"
          ]
        },
        {
          label: "\"Opposite\" takes the place directly",
          any: [
            "opposite to",
            "opposite of"
          ]
        },
        {
          label: "\"Building\" and \"third floor\" need \"the\"",
          any: [
            "reach building",
            "to building",
            "at building",
            "to third floor",
            "on third floor",
            "in third floor"
          ]
        },
        {
          label: "A floor takes \"on\" or \"to\", not \"in\" or \"at\"",
          any: [
            "in the third floor",
            "at the third floor",
            "in the 3rd floor",
            "at the 3rd floor"
          ]
        }
      ],
      bad: [
        "When you reach to the building, come to the third floor. My flat is opposite the lift.",
        "When you reach the building, come to the third floor. My flat is opposite to the lift.",
        "When you reach building, come to third floor. My flat is opposite the lift."
      ],
      why: "\"Reach\" and \"opposite\" take the place directly. \"Building\" and \"third floor\" both need \"the\"."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "The files are at the server, and I have uploaded the report in the portal.",
      answers: [
        "The files are on the server, and I have uploaded the report to the portal.",
        "The files are on the server, and I have uploaded the report onto the portal.",
        "The files are on the server, and I have uploaded the report on the portal."
      ],
      why: "A machine takes \"on\": on the server. Data moves \"to\" a place: uploaded to the portal."
    },
    {
      t: "choose",
      stage: 3,
      step: 9,
      q: "Pick the natural message.",
      options: [
        "I am in the phone now. The photos are on the group and in the website.",
        "I am on the phone now. The photos are in the group and on the website.",
        "I am at the phone now. The photos are at the group and at the website."
      ],
      answer: 1,
      why: "You talk on the phone. A group holds messages: in. A website takes \"on\"."
    },
    {
      t: "say",
      stage: 3,
      step: 3,
      text: "I'm at home today. My son is in bed, and my wife is at the doctor's."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "There is some juice ___ the fridge.",
      answers: [
        "in",
        "inside"
      ],
      why: "The juice is inside a space: in the fridge."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "My father is not in home. He is at the bank.",
      answers: [
        "My father is not at home. He is at the bank.",
        "My father is not home. He is at the bank.",
        "My father isn't home. He is at the bank."
      ],
      why: "The phrase is \"at home\". Americans also say \"not home\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "My uncle had an operation. He is still ___ hospital.",
      answers: [
        "in",
        "in the",
        "in a",
        "at the"
      ],
      why: "For a patient, say \"in hospital\". Americans say \"in the hospital\"."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "please",
        "come",
        "here",
        "and",
        "help",
        "me"
      ],
      answers: [
        "Please come here and help me."
      ],
      why: "There is no \"to\" before \"here\".",
      also: [
        "Come here and help me please.",
        "Come here please and help me.",
        "Please come and help me here.",
        "Come and help me here please."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Are you coming by the train or by the car?",
      answers: [
        "Are you coming by train or by car?",
        "Are you coming by train or car?",
        "Are you coming on the train or by car?",
        "Are you coming on the train or in the car?",
        "Are you coming by train or in the car?"
      ],
      why: "After \"by\", there is no \"the\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "We walked to the temple. It is only ten minutes ___ foot.",
      answers: [
        "on",
        "by"
      ],
      why: "For walking, the usual phrase is \"on foot\". You will also hear \"by foot\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "When you get ___ the bus at City Market, walk back to the temple. I will meet you there.",
      answers: [
        "off"
      ],
      why: "You get off a bus or a train, and out of a car."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "My son sits next ___ his best friend in class.",
      answers: [
        "to"
      ],
      why: "\"Next\" needs \"to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "She took some money out from her purse.",
      answers: [
        "She took some money out of her purse.",
        "She took some money from her purse."
      ],
      why: "From the inside to the outside is \"out of\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The boy fell ___ his bike and hurt his knee.",
      answers: [
        "off",
        "from"
      ],
      why: "You ride on a bike, so you fall off it."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "\"How ___ is the airport from here?\" \"About thirty kilometres.\"",
      answers: [
        "far"
      ],
      why: "The answer is a distance: How far."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "Where I can find a chemist near here?",
      answers: [
        "Where can I find a chemist near here?",
        "Where can I find a chemist nearby?",
        "Where can I find a chemist around here?"
      ],
      why: "After \"where\", \"can\" comes before \"I\"."
    },
    {
      t: "order",
      stage: 2,
      step: 10,
      tiles: [
        "how",
        "do",
        "I",
        "get",
        "to",
        "the",
        "old",
        "market"
      ],
      answers: [
        "How do I get to the old market?"
      ],
      why: "\"How do I get to\" is the phrase for asking the way."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I saw your photos in Instagram.",
      answers: [
        "I saw your photos on Instagram."
      ],
      why: "Instagram, WhatsApp and YouTube take \"on\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "What time did you get ___ from the party? Your flat was still dark at one.",
      answers: [
        "home",
        "back",
        "back home",
        "in"
      ],
      why: "\"Home\" takes no \"to\": get home."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "A friend is coming to your home for the first time. Write five sentences that tell them how to find it: the area, the road, the floor, and what is near it.",
      min: 5,
      checklist: [
        "\"in\" + city or area, \"on\" + road or floor, \"at\" + a point",
        "Nothing after reach; \"arrive at\", \"get to\"",
        "\"next to\", \"opposite\" with no \"to\", \"between ... and\""
      ],
      model: "I live in Malviya Nagar, on Lake Road, opposite the new park. You can come by metro and get off at the second stop. When you reach the park, you will see a bakery on the left. My building is next to it, between the bakery and a school. Take the lift to the fourth floor and ring the bell. If you get lost, call me and I'll come down."
    },
    {
      kind: "speak",
      ask: "Say in 40 seconds where you work and how you get there: the city, the area, the building, your floor, and your journey from home.",
      secs: 40,
      checklist: [
        "\"in\" for the city and area, \"on\" for the floor, \"at\" for a point",
        "\"go to the office\" but \"go home\"; \"by metro\" with no \"the\"",
        "\"reach the office\" or \"get to the office\": never \"reach to\""
      ],
      model: "I work in Bengaluru, in an area called Whitefield. Our office is in a large tech park, on the sixth floor of the second tower. I live in Marathahalli, so I go to the office by metro and then walk for ten minutes. I usually reach the office at nine thirty. On Fridays I work from home. In the evening I leave the office at about seven and get home by eight."
    }
  ],
  probe: [
    11,
    20,
    21
  ],
  see: [
    "t:in-on-at",
    "t:verb-with",
    "t:a-the",
    "l:prepositions-time-place",
    "l:no-preposition",
    "u:sp-eating-travel",
    "u:sp-small-talk",
    "u:sn-weak-forms"
  ],
  advPractice: [
    17,
    22,
    28
  ]
};
