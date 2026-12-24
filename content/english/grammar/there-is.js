// Grammar topic "there-is". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// x(heads, tails): every head joined to every tail, for the answers of a fix item that has many right versions.
const x = (heads, tails) => heads.flatMap(h => tails.map(t => `${h} ${t}`));

module.exports = {
  v: 2,
  id: "there-is",
  name: "There is, there are",
  title: "there is, there are, it is",
  level: "core",
  needs: [
    "be"
  ],
  hook: "To bring in something new, start with \"There is\" (one) or \"There are\" (more than one). For the time, the weather and things we already know, say \"It is\".",
  use: "To say that something exists, or that it is in a place: a problem, a shop, a train, people, time, milk.",
  glance: {
    cols: [
      "You want to",
      "One, or a mass",
      "More than one"
    ],
    rows: [
      [
        "Say it",
        "There'*s* a lift.",
        "There *are* two lifts."
      ],
      [
        "Say no",
        "There *isn't* a lift.",
        "There *aren't* any lifts."
      ],
      [
        "Ask",
        "*Is there* a lift?",
        "*Are there* any lifts?"
      ],
      [
        "Answer",
        "Yes, there *is*. No, there *isn't*.",
        "Yes, there *are*. No, there *aren't*."
      ],
      [
        "The past",
        "There *was* a fire.",
        "There *were* two fires."
      ],
      [
        "The future",
        "There *will be* rain.",
        "There *will be* delays."
      ]
    ],
    note: "A mass is something you do not count, such as water, traffic or time."
  },
  steps: [
    {
      name: "When do I say \"There is\"?",
      say: [
        "Say it to bring in something *new*: a thing the listener does not know about yet. It means \"this exists\" or \"this is present\". It does not point at a place."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Tell someone about a problem",
              "*There's* a hole in my pocket."
            ],
            [
              "Say what a place has",
              "*There are* two parks near our house."
            ],
            [
              "Say who is present",
              "*There's* someone at the gate."
            ],
            [
              "Talk about an event",
              "*There's* a cricket match tonight."
            ],
            [
              "Say what is available",
              "*There's* some rice in the pot."
            ]
          ],
          note: "In speech, \"there is\" becomes \"there's\"."
        }
      ],
      not: {
        wrong: "Is a chemist near the station.",
        right: "There's a chemist near the station."
      },
      try: [
        {
          q: "You see smoke in the kitchen. You shout:",
          options: [
            "There's smoke in the kitchen!",
            "It has smoke in the kitchen!",
            "Smoke is there in the kitchen!"
          ],
          answer: 0,
          why: "You bring in something new, so start with \"There's\"."
        },
        {
          q: "\"There's a good dentist in our street.\" What does the speaker tell you?",
          options: [
            "The dentist is standing over there.",
            "You know this dentist already.",
            "Our street has a good dentist."
          ],
          answer: 2,
          why: "\"There's\" says that something exists. It does not point at a place."
        },
        {
          q: "___ a wedding in our building tomorrow.",
          options: [
            "Is",
            "There's"
          ],
          answer: 1,
          why: "A sentence that brings in news needs \"there\" before \"is\"."
        }
      ]
    },
    {
      name: "Why not \"Two shops are there\"?",
      say: [
        "To say that something exists, put *there* first and the thing after it. At the end of a sentence, \"there\" means *in that place*, so people look where you are pointing.",
        "If you name the place, you do not need \"there\" as well."
      ],
      tables: [
        {
          cols: [
            "It exists",
            "It is in that place"
          ],
          rows: [
            [
              "*There's* a bank in this street.",
              "The bank is *there*, on the corner."
            ],
            [
              "*There are* some chairs upstairs.",
              "Put the chairs *there*."
            ],
            [
              "*Is there* a doctor?",
              "Is the doctor *there*?"
            ]
          ]
        },
        {
          title: "Known thing + place: no \"there\"",
          cols: [
            "Say",
            "Not needed"
          ],
          rows: [
            [
              "Your phone is on the sofa.",
              "is there on the sofa"
            ],
            [
              "Milk is in the fridge.",
              "is there in the fridge"
            ]
          ]
        }
      ],
      not: {
        wrong: "Two good hotels are there near the lake.",
        right: "There are two good hotels near the lake."
      },
      try: [
        {
          q: "You want to say that your town has a museum. Say:",
          options: [
            "A museum is there in our town.",
            "There's a museum in our town."
          ],
          answer: 1,
          why: "New information starts with \"There's\", and the place comes last."
        },
        {
          q: "\"Where's my bag?\" You point at it. Say:",
          options: [
            "It's there, by the door.",
            "There's a bag by the door."
          ],
          answer: 0,
          why: "The bag is known, and you point at a place, so \"there\" comes after \"it's\"."
        },
        {
          q: "Which is the usual way to say where the spoons are?",
          options: [
            "The spoons are in the drawer.",
            "In the drawer the spoons are there."
          ],
          answer: 0,
          why: "You name the place, so \"there\" is not needed."
        }
      ]
    },
    {
      name: "Is it \"there is\" or \"there are\"?",
      say: [
        "Look at the thing that comes *after*. One thing, or something you do not count: *is*. More than one: *are*. With \"a lot of\", look at the word after \"of\"."
      ],
      tables: [
        {
          cols: [
            "What comes next",
            "Use",
            "Example"
          ],
          rows: [
            [
              "one thing",
              "there is",
              "*There's* a snake in the garden!"
            ],
            [
              "you do not count it: water, noise",
              "there is",
              "*There's* water on the floor."
            ],
            [
              "a lot of + something you do not count",
              "there is",
              "*There's* a lot of dust here."
            ],
            [
              "two or more",
              "there are",
              "*There are* three buses a day."
            ],
            [
              "people, children",
              "there are",
              "*There are* people outside."
            ],
            [
              "a lot of, some, many + more than one",
              "there are",
              "*There are* a lot of ants."
            ]
          ]
        }
      ],
      not: {
        wrong: "There is many shops here.",
        right: "There are many shops here."
      },
      to: [
        "much-many"
      ],
      try: [
        {
          q: "There ___ some bananas on the table.",
          options: [
            "is",
            "are"
          ],
          answer: 1,
          why: "\"Bananas\" is more than one, so use \"are\"."
        },
        {
          q: "There ___ too much salt in this dal.",
          options: [
            "is",
            "are",
            "have"
          ],
          answer: 0,
          why: "You do not count salt, so use \"is\"."
        },
        {
          q: "There ___ a lot of children at the pool.",
          options: [
            "is",
            "has",
            "are"
          ],
          answer: 2,
          why: "After \"a lot of\" comes \"children\": more than one, so \"are\"."
        }
      ]
    },
    {
      name: "How do I ask? Is there, are there",
      say: [
        "Change the two words round: *Is there* or *Are there*, and then the thing. Use *a* for one thing, and *any* for more than one or a mass. With \"how many\", the thing comes before \"are there\"."
      ],
      tables: [
        {
          cols: [
            "Question",
            "Yes",
            "No"
          ],
          rows: [
            [
              "*Is there* a toilet here?",
              "Yes, there *is*.",
              "No, there *isn't*."
            ],
            [
              "*Is there* any soup left?",
              "Yes, there *is*.",
              "No, there *isn't*."
            ],
            [
              "*Are there* any stairs?",
              "Yes, there *are*.",
              "No, there *aren't*."
            ]
          ],
          note: "After \"Yes\", use the full word: \"Yes, there is\", never \"Yes, there's\"."
        },
        {
          title: "With a question word",
          cols: [
            "Question",
            "Answer"
          ],
          rows: [
            [
              "*How many* rooms *are there*?",
              "Three."
            ],
            [
              "*What's there* to eat?",
              "Some idlis."
            ],
            [
              "*Why is there* a queue?",
              "It's a holiday sale."
            ]
          ]
        }
      ],
      not: {
        wrong: "Any ATM is there near here?",
        right: "Is there an ATM near here?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Are any eggs there in the fridge?",
            "Any eggs are there in the fridge?",
            "Are there any eggs in the fridge?"
          ],
          answer: 2,
          why: "\"Are there\" comes first, then the thing, then the place."
        },
        {
          q: "\"Is there a lift?\" \"Yes, ___.\"",
          options: [
            "there is",
            "there's",
            "it is"
          ],
          answer: 0,
          why: "The answer repeats \"there\", and after \"Yes\" the word \"is\" stays full."
        },
        {
          q: "How many days ___ in February this year?",
          options: [
            "there are",
            "are there"
          ],
          answer: 1,
          why: "It is a question, so \"are\" comes before \"there\"."
        }
      ]
    },
    {
      name: "How do I say there is none?",
      say: [
        "Use *isn't* or *aren't* with *a* or *any*. Or use *no* with \"is\" or \"are\". Both are right, but never put \"no\" and \"any\" together."
      ],
      tables: [
        {
          cols: [
            "With not",
            "With no"
          ],
          rows: [
            [
              "There *isn't a* bus stop here.",
              "There'*s no* bus stop here."
            ],
            [
              "There *isn't any* water.",
              "There'*s no* water."
            ],
            [
              "There *aren't any* tickets left.",
              "There *are no* tickets left."
            ]
          ],
          note: "For people and things in general: \"There's nobody here\", \"There's nothing on TV\"."
        }
      ],
      not: {
        wrong: "There is no any sugar.",
        right: "There is no sugar."
      },
      to: [
        "not"
      ],
      try: [
        {
          q: "There aren't ___ seats in this coach.",
          options: [
            "no",
            "any"
          ],
          answer: 1,
          why: "\"Aren't\" already says no, so use \"any\" after it."
        },
        {
          q: "There's ___ at home. Everyone is out.",
          options: [
            "nobody",
            "anybody",
            "not anybody"
          ],
          answer: 0,
          why: "The verb is plain \"is\", so the \"no\" is in \"nobody\"."
        },
        {
          q: "There ___ any bread. Can you buy some?",
          options: [
            "is no",
            "aren't",
            "isn't"
          ],
          answer: 2,
          why: "You do not count bread, so use \"is\". With \"any\", it takes \"not\": isn't."
        }
      ]
    },
    {
      name: "How do I talk about the past and the future?",
      say: [
        "Only the \"is\" changes. \"There\" stays where it is. Never use \"have\" alone after \"there\": \"have\" comes only in *has been* and *have been*."
      ],
      tables: [
        {
          cols: [
            "When",
            "One, or a mass",
            "More than one"
          ],
          rows: [
            [
              "Past",
              "There *was* a storm.",
              "There *were* long queues."
            ],
            [
              "Future",
              "There *will be* a test.",
              "There *will be* fireworks."
            ],
            [
              "Planned, or you see it coming",
              "There'*s going to be* a fight.",
              "There *are going to be* changes."
            ],
            [
              "Perhaps",
              "There *might be* a leak.",
              "There *might be* guests."
            ],
            [
              "Up to now",
              "There *has been* an accident.",
              "There *have been* some complaints."
            ]
          ],
          note: "Ask the same way: \"Was there a queue?\", \"Will there be food?\""
        }
      ],
      not: {
        wrong: "There had a big crowd at the temple.",
        right: "There was a big crowd at the temple."
      },
      try: [
        {
          q: "There ___ two power cuts last night.",
          options: [
            "was",
            "were",
            "are"
          ],
          answer: 1,
          why: "\"Last night\" is past, and two is more than one: were."
        },
        {
          q: "___ music at the party tomorrow?",
          options: [
            "Will be there",
            "There will",
            "Will there be"
          ],
          answer: 2,
          why: "\"Will\" comes first, then \"there\", then \"be\"."
        },
        {
          q: "Look at the clouds. There ___ a storm.",
          options: [
            "'s going to be",
            "was",
            "'s going to have"
          ],
          answer: 0,
          why: "After \"there\", the verb is always a form of \"be\", also in the future."
        }
      ]
    },
    {
      name: "What do I say next, after \"There is\"?",
      say: [
        "\"There is\" brings the thing in *once*, with *a, some, any* or a number. After that, the thing is known, so go on with *it, he, she* or *they*. For a known thing with *the* or *my*, start with the thing itself."
      ],
      tables: [
        {
          cols: [
            "New",
            "Now it is known"
          ],
          rows: [
            [
              "There's *a* new café in our street.",
              "*It* opens at eight."
            ],
            [
              "There's *a* man at the door.",
              "*He* has a parcel."
            ],
            [
              "There are *some* mangoes in the bag.",
              "*They*'re for your aunt."
            ]
          ]
        },
        {
          title: "a thing, or the thing?",
          cols: [
            "New: a, some, a number",
            "Known: the, my, your"
          ],
          rows: [
            [
              "There's *a* key on the shelf.",
              "*The* key is on the shelf."
            ],
            [
              "There are *two* letters for you.",
              "*Your* letters are on the table."
            ]
          ],
          note: "Only when you point at it, or suddenly see it, can you say \"There's my car!\" Here \"there\" means \"in that place\"."
        }
      ],
      not: {
        wrong: "There is my car in the garage.",
        right: "My car is in the garage."
      },
      to: [
        "a-the"
      ],
      try: [
        {
          q: "There's a cat on the roof. ___ can't get down.",
          options: [
            "There",
            "It"
          ],
          answer: 1,
          why: "The cat is known now, so go on with \"it\"."
        },
        {
          q: "Your mother asks where her glasses are. Say:",
          options: [
            "Your glasses are in the bathroom.",
            "There are your glasses in the bathroom."
          ],
          answer: 0,
          why: "She knows about her glasses, so start with them, not with \"there are\"."
        },
        {
          q: "There are some boys outside. ___ to see your son.",
          options: [
            "There's wanting",
            "It wants",
            "They want"
          ],
          answer: 2,
          why: "The boys are known now and more than one, so say \"they\"."
        }
      ]
    },
    {
      name: "Is it \"there is\" or \"it is\"?",
      say: [
        "Use *it is* for the time, the day, the weather and a distance, and before a describing word such as \"noisy\" or \"late\". Use *there is* before a thing, such as \"a noise\" or \"rain\"."
      ],
      tables: [
        {
          cols: [
            "It is: how it is",
            "There is: a thing"
          ],
          rows: [
            [
              "*It's* eight o'clock.",
              "*There's* a show at eight."
            ],
            [
              "*It's* windy today.",
              "*There's* a strong wind."
            ],
            [
              "*It's* noisy here.",
              "*There's* too much noise here."
            ],
            [
              "*It's* five kilometres to the beach.",
              "*There's* a beach near here."
            ],
            [
              "*It's* Monday.",
              "*There's* a holiday on Monday."
            ]
          ]
        }
      ],
      not: {
        wrong: "There is very hot today.",
        right: "It's very hot today."
      },
      try: [
        {
          q: "___ a lot of traffic on this road.",
          options: [
            "There's",
            "It's"
          ],
          answer: 0,
          why: "\"Traffic\" is a thing, so it needs \"there's\"."
        },
        {
          q: "___ too late to call her now.",
          options: [
            "There's",
            "It's"
          ],
          answer: 1,
          why: "\"Late\" is a describing word, so use \"it's\"."
        },
        {
          q: "How far ___ to the airport?",
          options: [
            "is there",
            "there is",
            "is it"
          ],
          answer: 2,
          why: "A distance takes \"it\", so the question is \"How far is it?\""
        }
      ]
    },
    {
      name: "There is, or have?",
      say: [
        "Often both are right. With *there*, use *be*. With a person or a place in front, use *have*. Do not mix the two patterns. To count your own group, say \"There are five *of us*\"."
      ],
      tables: [
        {
          cols: [
            "There + be",
            "Person or place + have"
          ],
          rows: [
            [
              "*There are* four rooms in the flat.",
              "The flat *has* four rooms."
            ],
            [
              "*There isn't* any time.",
              "We *don't have* any time."
            ],
            [
              "*Is there* any tea?",
              "*Do we have* any tea?"
            ],
            [
              "*There are* six people in her family.",
              "Her family *has* six people."
            ]
          ]
        }
      ],
      not: {
        wrong: "We are five members in my family.",
        right: "There are five of us in my family."
      },
      try: [
        {
          q: "This town ___ two hospitals.",
          options: [
            "has",
            "is",
            "there are"
          ],
          answer: 0,
          why: "The sentence starts with the place, so the verb is \"has\"."
        },
        {
          q: "There ___ a problem with my bill.",
          options: [
            "has",
            "have",
            "is"
          ],
          answer: 2,
          why: "After \"there\", use \"be\", not \"have\"."
        },
        {
          q: "A waiter asks how many people want a table. Say:",
          options: [
            "We are four members.",
            "There are four of us."
          ],
          answer: 1,
          why: "To count your own group, say \"There are ... of us\"."
        }
      ]
    },
    {
      name: "Which useful lines start with \"There is\"?",
      say: [
        "Some everyday lines are fixed. Learn each one with the word that comes after it. After the thing, you can also add *left*, or say what it is doing."
      ],
      tables: [
        {
          cols: [
            "Line",
            "Example"
          ],
          rows: [
            [
              "no need to + verb",
              "There's *no need to* shout."
            ],
            [
              "no need for + thing",
              "There's *no need for* a coat."
            ],
            [
              "no point in + -ing",
              "There's *no point in waiting*. (\"in\" is often left out)"
            ],
            [
              "nothing to, a lot to + verb",
              "There's *nothing to* worry about."
            ],
            [
              "something wrong with",
              "There's *something wrong with* the fan."
            ],
            [
              "left",
              "There are only two sweets *left*."
            ],
            [
              "who or what + -ing",
              "There's a dog *barking* outside."
            ]
          ]
        }
      ],
      not: {
        wrong: "There is no need of a receipt.",
        right: "There is no need for a receipt."
      },
      try: [
        {
          q: "There's no point ___ with him.",
          options: [
            "to argue",
            "in arguing"
          ],
          answer: 1,
          why: "After \"no point\" comes \"in\" and an -ing word."
        },
        {
          q: "There's no need ___ a taxi. We can walk.",
          options: [
            "for",
            "of",
            "to"
          ],
          answer: 0,
          why: "Before a thing, \"need\" takes \"for\"."
        },
        {
          q: "There's a man ___ for you downstairs.",
          options: [
            "waits",
            "is waiting",
            "waiting"
          ],
          answer: 2,
          why: "After the person, add only the -ing word: a man waiting."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "There's someone at the door.",
        "Is there any milk left?",
        "There's something wrong with the fridge.",
        "There aren't enough plates."
      ]
    },
    {
      name: "Travel",
      ex: [
        "Is there a bus to the beach?",
        "There's a lot of traffic today.",
        "Are there any seats left?",
        "Is it far from here?"
      ]
    },
    {
      name: "Shops and restaurants",
      ex: [
        "Is there a table for two?",
        "There's a mistake in the bill.",
        "Is there any sugar in this?",
        "There were two of us, not three."
      ]
    },
    {
      name: "At work",
      ex: [
        "There's a meeting at four.",
        "There are two things to discuss.",
        "Is there any news from the client?",
        "There might be a short delay."
      ]
    }
  ],
  talk: {
    title: "A short talk: calling a guest house",
    lines: [
      [
        "Rekha",
        "Hello. *Are there* any rooms free this weekend?"
      ],
      [
        "Owner",
        "Yes, *there are* two. How many people *are there*?"
      ],
      [
        "Rekha",
        "*There are* four *of us*. *Is there* a lift? My father can't climb stairs."
      ],
      [
        "Owner",
        "*There isn't* a lift, but *there's* a big room on the ground floor. *It* has two double beds."
      ],
      [
        "Rekha",
        "Perfect. *Is it* far from the lake?"
      ],
      [
        "Owner",
        "No, *it's* five minutes on foot. And *there's* a good restaurant next door."
      ],
      [
        "Rekha",
        "Lovely. *Will there be* hot water in the morning?"
      ],
      [
        "Owner",
        "Of course. *There's no need to* worry."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Reporting something new: a bug, a delay, a meeting",
        r: "Bring it in with \"there is\" or \"there are\".",
        ex: [
          "There is a problem with the payment page.",
          "There's a call with the client at four.",
          "There has been an outage in the Mumbai region."
        ]
      },
      {
        name: "Asking if something exists or is available",
        r: "Ask with \"Is there\" or \"Are there\".",
        ex: [
          "Is there a canteen in the building?",
          "Are there any open tickets?",
          "Is there any update on the ticket?"
        ]
      },
      {
        name: "Saying how many or how much there is",
        r: "Use \"there are\" with a number or a plural, and \"there is\" with a mass.",
        ex: [
          "There are six people on my team.",
          "There are two days left.",
          "There isn't enough time."
        ]
      },
      {
        name: "Going on about a thing you have just brought in",
        r: "\"there is\" brings in something new. Once it is known, go on with it, he, she or they.",
        ex: [
          "There is a bug on the page. It is in the search box.",
          "There is a new joiner on our team. She is from Kochi."
        ]
      },
      {
        name: "The time, the day, the weather, a distance",
        r: "Use \"it\", not \"there\".",
        ex: [
          "It is ten o'clock.",
          "It is a long way to the client site.",
          "It is raining, so I will be late."
        ]
      },
      {
        name: "Saying what a place or a moment was like",
        r: "\"It\" takes a describing word (noisy, late). \"There\" brings in a thing (noise, a delay).",
        ex: [
          "It was noisy in the office.",
          "There was a lot of noise in the office.",
          "There is a lot of traffic today. (not \"It is a lot of traffic\")"
        ]
      }
    ],
    no: [
      {
        name: "Saying where a known thing is",
        ex: "The design document is in the shared drive.",
        t: "place"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      small: "there",
      verb: "is, are",
      neg: "no",
      what: "the thing",
      when: "where",
      who: "it"
    },
    frames: [
      {
        tab: "One",
        blocks: [
          [
            "small",
            "there"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "a bug"
          ],
          [
            "when",
            "on the page"
          ]
        ],
        end: ".",
        say: "There is a bug on the page.",
        note: "To say that something exists, start with \"there is\". The thing comes after it."
      },
      {
        tab: "Many",
        blocks: [
          [
            "small",
            "there"
          ],
          [
            "verb",
            "are"
          ],
          [
            "what",
            "two bugs"
          ],
          [
            "when",
            "on the page"
          ]
        ],
        end: ".",
        say: "There are two bugs on the page.",
        note: "Look at the thing: more than one, so \"are\". Many say \"Two bugs are there on the page\"."
      },
      {
        tab: "Ask it",
        blocks: [
          [
            "verb",
            "are"
          ],
          [
            "small",
            "there"
          ],
          [
            "what",
            "any bugs"
          ],
          [
            "when",
            "on the page"
          ]
        ],
        end: "?",
        say: "Are there any bugs on the page?",
        note: "The two words change places. In a question, \"any\" is the usual word."
      },
      {
        tab: "Say no",
        blocks: [
          [
            "small",
            "there"
          ],
          [
            "verb",
            "are"
          ],
          [
            "neg",
            "no"
          ],
          [
            "what",
            "bugs"
          ],
          [
            "when",
            "on the page"
          ]
        ],
        end: ".",
        say: "There are no bugs on the page.",
        note: "\"no\" stands before the thing. Never \"no any bugs\"."
      },
      {
        tab: "Then \"it\"",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "verb",
            "is"
          ],
          [
            "when",
            "in the search box"
          ]
        ],
        end: ".",
        say: "It is in the search box.",
        note: "\"there is\" brings in something new. Once we know the bug, \"there\" gives way to \"it\"."
      }
    ]
  },
  form: [
    [
      "one thing",
      "there is",
      "There is a bug on the login page. (There's)"
    ],
    [
      "more than one",
      "there are",
      "There are two meetings today."
    ],
    [
      "something uncountable",
      "there is",
      "There is a lot of traffic."
    ],
    [
      "not",
      "there isn't a, there aren't any; there is no, there are no",
      "There isn't any time. There are no errors."
    ],
    [
      "question",
      "is there, are there",
      "Is there a meeting today?"
    ],
    [
      "how many",
      "how many + thing + are there",
      "How many tickets are there?"
    ],
    [
      "past",
      "there was, there were",
      "There was a power cut. There were two errors."
    ],
    [
      "future, or perhaps",
      "there will be, there might be",
      "There will be a break at four. There might be a delay."
    ],
    [
      "news up to now",
      "there has been, there have been",
      "There has been an outage."
    ],
    [
      "a thing already known",
      "it, he, she, they",
      "There is a bug. It is on the login page."
    ],
    [
      "time, weather, distance",
      "it is",
      "It is six o'clock. It is hot. It is two kilometres to the office."
    ],
    [
      "giving or showing something",
      "here is, here are",
      "Here's the link. Here are the logs."
    ]
  ],
  rules: [
    {
      r: "With a list, \"is\" or \"are\" usually follows the thing nearest to it. In casual speech you will also hear \"There's two options\". In writing, use \"There are\".",
      ex: [
        "There is a table and four chairs in the room.",
        "There are four chairs and a table in the room."
      ],
      more: true
    },
    {
      r: "Other small words can go between \"there\" and \"be\". They show how sure you are, or that something was true once.",
      ex: [
        "There seems to be a mistake in this bill.",
        "There must be a way.",
        "There used to be a cinema here.",
        "There can't be any petrol left."
      ],
      more: true
    },
    {
      r: "After the thing, you can add a third form (sold, parked, written) to say what happened to it.",
      ex: [
        "There were three cars parked outside.",
        "There was a note written in pencil."
      ],
      more: true
    },
    {
      r: "In writing, if the news is an action, let the person start the sentence. It is shorter and stronger than \"There are ... that ...\".",
      ex: [
        "Three tests failed last night.",
        "Many teams use this library."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In \"there is\" and \"there are\", \"there\" is quick and weak, and the beat falls on the new thing. \"There's a\" runs together, almost \"dhuhz-uh\".",
      ex: [
        "There's a BUG in the cart.",
        "There are TWO open tickets."
      ]
    },
    {
      r: "When \"there\" means \"in that place\", it is strong and comes at the end.",
      ex: [
        "Put it THERE.",
        "The printer is over THERE."
      ]
    },
    {
      r: "Start \"there\" with the tongue between the teeth: dh, not d. With a d it sounds like \"dare\".",
      ex: [
        "There is a delay.",
        "Is there a problem?"
      ]
    },
    {
      r: "In a question, \"Is there\" runs together and the voice rises at the end. In \"there are\", the two words join with a light r: \"dhuh-ruh\".",
      ex: [
        "Is there any UPDATE?",
        "Are there any QUESTIONS?"
      ]
    }
  ],
  traps: [
    {
      wrong: "Many people are there in the queue.",
      right: "There are many people in the queue.",
      note: "Start with \"There are\". At the end, \"there\" points to a place, so a listener abroad waits for one. (Step 2)",
      habit: true
    },
    {
      wrong: "Any problem is there?",
      right: "Is there any problem?",
      note: "The question starts with \"Is there\", and the thing comes after. (Step 4)",
      habit: true
    },
    {
      wrong: "There is two buses to Shimla.",
      right: "There are two buses to Shimla.",
      note: "Two buses is more than one, so: there are. (Step 3)"
    },
    {
      wrong: "There is no any milk.",
      right: "There is no milk.",
      note: "Use \"no\" or \"not any\", never the two together. (Step 5)",
      habit: true
    },
    {
      wrong: "We are six members in my family.",
      right: "There are six of us in my family.",
      note: "To count your own group, say \"There are six of us\" or \"We are a family of six\". (Step 9)",
      habit: true
    },
    {
      wrong: "There have a park near my house.",
      right: "There is a park near my house.",
      note: "\"There\" takes \"be\", not \"have\". Or say \"We have a park near my house\". (Step 9)"
    },
    {
      wrong: "The keys are there on the table.",
      right: "The keys are on the table.",
      note: "When you name the place, \"there\" is not needed. Add it only when you are pointing. (Step 2)",
      habit: true
    },
    {
      wrong: "There is raining outside.",
      right: "It's raining outside.",
      note: "The weather takes \"it\", not \"there\". (Step 8)"
    },
    {
      wrong: "There is no need of an umbrella.",
      right: "There is no need for an umbrella.",
      note: "\"Need\" takes \"for\" before a thing, and \"to\" before a verb. (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "___ a good bakery near the bus stand.",
      options: [
        "There is",
        "There are",
        "There has"
      ],
      answer: 0,
      why: "You say that one thing exists, so: There is."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "___ five people in the waiting room.",
      options: [
        "There is",
        "There are",
        "It is"
      ],
      answer: 1,
      why: "Five people is more than one, so: There are."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "___ there any stairs in the building?",
      answers: [
        "Are",
        "Were",
        "Aren't"
      ],
      why: "\"Stairs\" is more than one, so the question starts with \"Are there\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "One spider is there in the bath.",
      answers: [
        "There is one spider in the bath.",
        "There is a spider in the bath."
      ],
      why: "Start with \"There is\". The thing comes after it."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "is",
        "there",
        "a",
        "pharmacy",
        "in",
        "this",
        "street"
      ],
      answers: [
        "Is there a pharmacy in this street?"
      ],
      why: "The question starts with \"Is there\", then the thing, then the place.",
      end: "?"
    },
    {
      t: "choose",
      stage: 2,
      q: "\"What time is it?\" \"___ half past nine.\"",
      options: [
        "There is",
        "It is",
        "Is"
      ],
      answer: 1,
      why: "The time takes \"it is\".",
      step: 8
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "There",
        "any",
        "towels",
        "in",
        "the",
        "bathroom."
      ],
      gap: 1,
      word: "aren't",
      options: [
        "isn't",
        "aren't",
        "are"
      ],
      why: "\"Towels\" is more than one, so: there aren't any."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "There is three children in the lift.",
      answers: [
        "There are three children in the lift.",
        "There were three children in the lift."
      ],
      why: "Three children is more than one, so: there are."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "There is a new shop in our street. ___ sells old books.",
      answers: [
        "It"
      ],
      why: "The shop is now known, so the second sentence uses \"It\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Any free tables are there?",
      answers: [
        "Are there any free tables?",
        "Are there any tables free?",
        "Are any tables free?",
        "Are there free tables?",
        "Is there a free table?",
        "Is there any free table?",
        "Do you have any free tables?"
      ],
      why: "The question starts with \"Are there\". The thing comes after it."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "___ a lot of traffic this morning, so I was late. (two words)",
      answers: [
        "There was"
      ],
      why: "You say that something existed in the past. You do not count traffic, so: there was."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Yesterday no any vegetables were there in the market.",
      answers: [
        "There were no vegetables in the market yesterday.",
        "There weren't any vegetables in the market yesterday.",
        "Yesterday there were no vegetables in the market.",
        "Yesterday there weren't any vegetables in the market.",
        "Yesterday the market had no vegetables.",
        "The market didn't have any vegetables yesterday."
      ],
      why: "Start with \"there were\", for more than one in the past. Then use \"no\" or \"not any\", never the two together."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "Which sentence tells the listener about something new?",
      options: [
        "The swimming pool is there.",
        "There is a swimming pool.",
        "It is a swimming pool."
      ],
      answer: 1,
      why: "\"There is\" brings in something new. \"The pool is there\" gives the place of a pool we know. \"It is a pool\" says what a known thing is."
    },
    {
      t: "choose",
      stage: 1,
      step: 2,
      q: "You write to a friend abroad: \"Two temples are there.\" They stop for a second. Why?",
      options: [
        "At the end, \"there\" points to a place.",
        "The verb should be \"is\", not \"are\".",
        "A number cannot start a sentence."
      ],
      answer: 0,
      why: "At the end of a sentence, \"there\" means \"in that place\", so the reader looks for a place. To say that they exist, start with \"There are\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 0,
      q: "A friend from London says: \"There's two seats left.\" What is true?",
      options: [
        "Good speakers never say this.",
        "This is the best form for a letter.",
        "It is common in casual speech, but not in writing."
      ],
      answer: 2,
      why: "Many good speakers say \"There's\" before more than one thing when they talk fast. In writing, use \"There are two seats left\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "\"There are three bedrooms in the flat.\" \"The flat has three bedrooms.\" Do they mean the same?",
      options: [
        "Yes. Both are right.",
        "No. Only the one with \"there\" is right.",
        "No. Only the one with \"has\" is right."
      ],
      answer: 0,
      why: "Both are right. Choose \"there\" + be, or a person or place + have. Do not mix them: not \"There have three bedrooms\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "We are four members in my family.",
      answers: [
        "There are four of us in my family.",
        "There are four of us in the family.",
        "There are four of us in our family.",
        "There are four members in my family.",
        "There are four people in my family.",
        "There are four people in our family.",
        "There are four members in our family.",
        "My family has four members.",
        "My family has four people.",
        "Our family has four members.",
        "We are a family of four.",
        "We have four people in our family.",
        "We have four members in our family.",
        "We have four people in my family.",
        "We have four members in my family."
      ],
      why: "To count your own group, say \"There are four of us\". \"We are four members\" is a habit that sounds strange to a listener abroad."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Right now there ___ a lot of mosquitoes in the garden. (be)",
      answers: [
        "are"
      ],
      why: "\"A lot of mosquitoes\" is more than one, so: there are. In fast speech you will also hear \"there's a lot of\"."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "how",
        "many",
        "guests",
        "are",
        "there"
      ],
      answers: [
        "How many guests are there?"
      ],
      why: "\"How many\" and its thing come first. Then the question order: are there.",
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Take a book. There ___ be a long wait at the clinic. (perhaps)",
      answers: [
        "might",
        "may",
        "could"
      ],
      why: "For \"perhaps\", put might, may or could between \"there\" and \"be\": there might be."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "The gate is open, so there is no need ___ the bell. (ring)",
      answers: [
        "to ring"
      ],
      why: "\"There is no need\" takes \"to\" + the verb: no need to ring. Before a thing it takes \"for\": no need for a key."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "There have a problem with my phone.",
      answers: [
        "There is a problem with my phone.",
        "There was a problem with my phone.",
        "There has been a problem with my phone.",
        "I have a problem with my phone.",
        "My phone has a problem."
      ],
      why: "\"There\" takes \"be\", not \"have\": There is a problem. Or start with the person or thing: My phone has a problem."
    },
    {
      t: "match",
      stage: 2,
      step: 8,
      left: [
        "There is",
        "There are",
        "It is",
        "Is there"
      ],
      right: [
        "a new message on your phone.",
        "two new messages on your phone.",
        "too late to go out now.",
        "any news from the hospital?"
      ],
      why: "\"There is\" takes one thing and \"There are\" more than one. \"It is\" takes a describing word such as \"late\". \"Is there\" starts the question."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "___ was very noisy in the restaurant last night.",
      options: [
        "It",
        "There",
        "Here"
      ],
      answer: 0,
      why: "\"Noisy\" is a describing word, so the sentence starts with \"It\". Before a thing it would be \"There\": There was a lot of noise."
    },
    {
      t: "fill",
      stage: 3,
      q: "There ___ to be a mistake in this bill. Could you check it? (seem)",
      answers: [
        "seems",
        "appears"
      ],
      why: "\"There seems to be\" brings in a problem gently, without blaming anyone. One mistake, so \"seems\" takes -s."
    },
    {
      t: "dictate",
      stage: 3,
      step: 1,
      say: "There's a train to Agra at four.",
      why: "\"There's\" is quick and weak. The beats fall on \"train\", \"Agra\" and \"four\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Stand-up. Bring in a new problem: two tests are failing in the nightly build.",
      plain: "Two failing tests are there in nightly build.",
      answers: [
        "There are two failing tests in the nightly build.",
        "There are two tests failing in the nightly build.",
        "Two tests are failing in the nightly build.",
        "There are two failures in the nightly build."
      ],
      need: [
        {
          label: "Start with \"There are\", or lead with the tests and an action",
          any: [
            "there are two",
            "two tests are failing",
            "two tests failed",
            "two tests fail",
            "two tests have failed",
            "two tests have been failing",
            "two of the tests",
            "two of our tests",
            "the nightly build has two",
            "we have two",
            "two tests in the nightly build are failing",
            "two tests in the nightly build failed",
            "tests are failing",
            "tests failed",
            "tests have failed",
            "two failures",
            "two test failures"
          ]
        },
        {
          label: "Name it with \"the\": the nightly build",
          any: [
            "the nightly build",
            "the nightly",
            "last night's build",
            "our nightly build"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"are there\" after the thing to say that it exists",
          any: [
            "tests are there",
            "failures are there",
            "are there in"
          ]
        }
      ],
      bad: [
        "Two failing tests are there in the nightly build.",
        "In the nightly build two failing tests are there.",
        "Two failing tests there in nightly build."
      ],
      why: "New information starts with \"There are\", and the place comes last. Or give the tests an action: \"Two tests are failing\".",
      step: 2
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An email to a vendor. Ask whether there is any news on ticket 4521. Write the full question.",
      plain: "Any update is there on ticket 4521?",
      answers: [
        "Is there any update on ticket 4521?",
        "Is there an update on ticket 4521?",
        "Are there any updates on ticket 4521?",
        "Do you have any update on ticket 4521?"
      ],
      need: [
        {
          label: "Start the question with \"Is there\", \"Are there\" or \"Do you have\"",
          re: "(is there|are there|if there is|whether there is|if there are|whether there are) (an?|any|some|news|anything|more|further) |(do|if|whether) (you|we) have (an?|any|some|news|anything|more|further) |(has|have) there been "
        },
        {
          label: "Name the ticket",
          any: [
            "ticket",
            "4521"
          ]
        }
      ],
      avoid: [
        {
          label: "Not \"... is there\" after the thing",
          any: [
            "update is there",
            "updates are there",
            "news is there"
          ]
        }
      ],
      bad: [
        "Any update is there on ticket 4521?",
        "Is any update there on ticket 4521?",
        "Any update on ticket 4521 is there?"
      ],
      why: "A full question starts with \"Is there\" or \"Are there\", and the thing comes after. \"Do you have any update?\" asks the same of the vendor.",
      step: 4
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "There is a hotel.",
      why: "\"There is\" brings the hotel in. Once it is known, it becomes \"It\". A new thing, the pool, needs \"there is\" again.",
      steps: [
        {
          add: "near the lake",
          answers: [
            "There is a hotel near the lake."
          ],
          bad: [
            "A hotel is there near the lake.",
            "Near the lake a hotel is there."
          ]
        },
        {
          add: "it is cheap",
          answers: [
            "There is a hotel near the lake. It is cheap.",
            "There is a hotel near the lake, and it is cheap."
          ],
          bad: [
            "There is a hotel near the lake. There is cheap.",
            "There is a hotel near the lake. Is cheap."
          ]
        },
        {
          add: "no pool",
          answers: [
            "There is a hotel near the lake. It is cheap, but there is no pool.",
            "There is a hotel near the lake. It is cheap, and there is no pool.",
            "There is a hotel near the lake. It is cheap. There is no pool.",
            "There is a hotel near the lake, and it is cheap, but there is no pool.",
            "There is a hotel near the lake, and it is cheap. There is no pool.",
            "There is a hotel near the lake. It is cheap, but it has no pool."
          ],
          bad: [
            "There is a hotel near the lake. It is cheap, but there is no any pool.",
            "There is a hotel near the lake. It is cheap, but no pool is there."
          ]
        }
      ]
    },
    {
      t: "say",
      stage: 3,
      step: 10,
      text: "There are two things left: the tickets and the taxi."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "Your friend is new in your area. Tell them about the market.",
      options: [
        "It has a market on Sundays near here.",
        "Is a market near here on Sundays.",
        "There's a market near here on Sundays."
      ],
      answer: 2,
      why: "The market is new to your friend, so bring it in with \"There's\"."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "there's",
        "a",
        "spider",
        "on",
        "your",
        "shirt"
      ],
      answers: [
        "There's a spider on your shirt."
      ],
      why: "\"There's\" comes first, then the new thing, then the place."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "There ___ any hot water this morning. I had a cold bath. (not)",
      answers: [
        "wasn't",
        "was not"
      ],
      why: "You do not count water, and \"had\" shows the past, so: there wasn't any."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "There's ___ on TV tonight, so let's go out. (no thing: one word)",
      answers: [
        "nothing"
      ],
      why: "\"There's\" has no \"not\", so the \"no\" is in the word \"nothing\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "There was many mistakes in my exam.",
      answers: [
        "There were many mistakes in my exam.",
        "There were a lot of mistakes in my exam."
      ],
      why: "\"Mistakes\" is more than one, so the past is \"there were\"."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "will",
        "there",
        "be",
        "any",
        "food",
        "at",
        "the",
        "party"
      ],
      answers: [
        "Will there be any food at the party?"
      ],
      why: "\"Will\" comes first, then \"there\", then \"be\".",
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "There are two girls at the gate. ___ are looking for you.",
      answers: [
        "They"
      ],
      why: "The girls are known now, and there are two of them, so go on with \"They\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "There is my passport in the drawer.",
      answers: [
        "My passport is in the drawer."
      ],
      why: "\"My passport\" is a known thing, so start with it. \"There is\" brings in something new."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "There is very cold in this room.",
      answers: [
        "It is very cold in this room.",
        "This room is very cold.",
        "It was very cold in this room.",
        "It feels very cold in this room."
      ],
      why: "\"Cold\" is a describing word, so start with \"It\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "How far is ___ from your house to the station?",
      answers: [
        "it"
      ],
      why: "A distance takes \"it\": How far is it?"
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "There is no point to wait for him.",
      answers: [
        "There is no point in waiting for him.",
        "There is no point waiting for him."
      ],
      why: "After \"no point\" comes \"in\" + an -ing word. In speech, \"in\" is often left out."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Hurry up! There are only five minutes ___ before the train goes.",
      answers: [
        "left"
      ],
      why: "\"Left\" after the thing means \"still remaining\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Describe your neighbourhood to a friend who wants to rent a flat there: what it has, what it does not have, and how far it is from the station.",
      min: 5,
      checklist: [
        "There is or There are starts each new thing",
        "\"is\" for one thing or a mass, \"are\" for more than one",
        "\"It\" or \"They\" for a thing you have already named"
      ],
      model: "There are two small parks near our building, and there's a good vegetable market on Sundays. It opens at six. There isn't a hospital in the area, but there are three clinics. There's a lot of traffic in the evening, so it's noisy until nine. It's two kilometres to the station, and there are plenty of autos. There are some empty flats in the next street. They're a little cheaper than ours."
    },
    {
      kind: "speak",
      ask: "Describe your desk and your office in 40 seconds: what is there, what is not, and how far it is from your home.",
      secs: 40,
      checklist: [
        "\"There is\", \"There are\" and \"There isn't\" come first, never last",
        "\"It is\" for the distance and \"it takes\" for the time",
        "\"there\" is quick and weak; the thing takes the beat"
      ],
      model: "There are two monitors on my desk, and there is a plant next to them. There isn't a printer on our floor, but there is one downstairs. There are about thirty people in the office on most days. It is twelve kilometres from my home, and it takes forty minutes by metro. There is a lot of traffic in the evening, so I leave before six."
    }
  ],
  probe: [
    4,
    10,
    12
  ],
  see: [
    "t:be",
    "t:much-many",
    "t:a-the",
    "t:not",
    "t:tags",
    "t:pronouns",
    "u:sn-th-d",
    "u:sn-weak-forms",
    "u:sp-standup",
    "u:sp-explain-bug"
  ],
  advPractice: [
    15,
    25
  ]
};
