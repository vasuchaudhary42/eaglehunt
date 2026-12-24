// Grammar topic "also-only". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "also-only",
  name: "Position of adverbs: also, only, even, still, yet, already",
  title: "also, only, even, just, still, yet, already",
  level: "next",
  needs: [
    "order"
  ],
  hook: "Also, still, already, just, only and even go in the middle: before the verb, but after am, is, are, have or will. Yet, too and either go at the end.",
  use: "To put these small words in the right place, and to say what is done, what goes on and what has not happened.",
  glance: {
    cols: [
      "Word",
      "Where",
      "Example"
    ],
    rows: [
      [
        "also, still, already, just",
        "before the verb",
        "I *also* cook."
      ],
      [
        "The same words",
        "after am, is, are",
        "She is *still* asleep."
      ],
      [
        "The same words",
        "after have, will, can",
        "I have *already* eaten."
      ],
      [
        "too, as well",
        "at the end",
        "I cook *too*."
      ],
      [
        "yet",
        "at the end, with not or in a question",
        "He hasn't called *yet*."
      ],
      [
        "either",
        "at the end, after not",
        "I don't cook *either*."
      ],
      [
        "only, even",
        "before what they point at",
        "*Only* Ravi came."
      ]
    ]
  },
  steps: [
    {
      name: "What does each word tell me?",
      say: [
        "Each of these small words adds one idea to a sentence. Learn the idea first. The place comes in the next step."
      ],
      tables: [
        {
          cols: [
            "Word",
            "It tells you",
            "Example"
          ],
          rows: [
            [
              "also",
              "one more thing",
              "She paints, and she *also* sings."
            ],
            [
              "still",
              "it goes on",
              "It's *still* raining."
            ],
            [
              "already",
              "it happened sooner than expected",
              "The shop is *already* open."
            ],
            [
              "yet",
              "not up to now, but you expect it",
              "The post hasn't come *yet*."
            ],
            [
              "just",
              "a moment ago, or only",
              "He has *just* left."
            ],
            [
              "only",
              "this and nothing more",
              "I have *only* ten rupees."
            ],
            [
              "even",
              "this is a surprise",
              "*Even* the baby laughed."
            ]
          ]
        }
      ],
      tip: "Ask yourself what you want to show: one more, still going on, sooner, not up to now, nothing more, or a surprise. Then choose the word.",
      try: [
        {
          q: "\"It's still raining.\" What do you know?",
          options: [
            "The rain has stopped.",
            "The rain started before and goes on.",
            "The rain will start soon."
          ],
          answer: 1,
          why: "\"Still\" means that something goes on."
        },
        {
          q: "Which word shows a surprise? \"___ my grandfather danced!\"",
          options: [
            "Even",
            "Also",
            "Yet"
          ],
          answer: 0,
          why: "You did not expect him to dance, so say \"even\"."
        },
        {
          q: "Lunch is at one. At noon, the food is on the table. The food is ___ here.",
          options: [
            "still",
            "yet",
            "already"
          ],
          answer: 2,
          why: "It is there sooner than expected: already."
        }
      ]
    },
    {
      name: "Where do I put also, still and already?",
      say: [
        "Put them *before* the main verb. But with *am*, *is*, *are*, *was* and *were*, put them *after*. With *have*, *will* or *can* and another verb, put them after that helper word."
      ],
      tables: [
        {
          cols: [
            "The sentence has",
            "Where",
            "Example"
          ],
          rows: [
            [
              "One verb",
              "before it",
              "I *also* speak Tamil. She *still* lives here."
            ],
            [
              "am, is, are, was, were",
              "after it",
              "He is *also* a singer. We are *still* hungry."
            ],
            [
              "have, has + a verb",
              "between them",
              "I have *already* paid. She has *also* called."
            ],
            [
              "will, can + a verb",
              "between them",
              "You can *also* walk. He will *still* come."
            ],
            [
              "Two helper words",
              "after the first one",
              "It has *already* been cleaned."
            ]
          ],
          note: "\"Always\", \"usually\", \"often\" and \"never\" go in the same places."
        }
      ],
      not: {
        wrong: "I have paid already the bill.",
        right: "I have already paid the bill."
      },
      to: [
        "order"
      ],
      try: [
        {
          q: "She ___ English at a school.",
          options: [
            "teaches also",
            "also teaches"
          ],
          answer: 1,
          why: "With one verb, \"also\" goes before it."
        },
        {
          q: "The children ___.",
          options: [
            "are still awake",
            "still are being awake",
            "are awake yet"
          ],
          answer: 0,
          why: "\"Still\" goes after \"are\"."
        },
        {
          q: "We ___ dinner.",
          options: [
            "already have ate",
            "have eaten already the",
            "have already eaten"
          ],
          answer: 2,
          why: "\"Already\" goes between \"have\" and the verb."
        }
      ]
    },
    {
      name: "Do I say also, too or either?",
      say: [
        "They all add one more. *Also* goes in the middle. *Too* and *as well* go at the end. After *not*, use *either* at the end."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Place",
            "Example"
          ],
          rows: [
            [
              "also",
              "middle",
              "My sister *also* plays chess."
            ],
            [
              "too, as well",
              "end",
              "My sister plays chess *too*."
            ],
            [
              "either",
              "end, after not",
              "My sister doesn't play chess *either*."
            ]
          ]
        },
        {
          title: "Short replies",
          cols: [
            "They say",
            "You say"
          ],
          rows: [
            [
              "\"I'm tired.\"",
              "\"Me *too*.\" or \"So am I.\""
            ],
            [
              "\"I don't like it.\"",
              "\"Me *neither*.\" or \"Neither do I.\""
            ]
          ],
          note: "After \"not\", some good speakers also say \"as well\". \"Either\" is safe everywhere."
        }
      ],
      not: {
        wrong: "I don't eat meat too.",
        right: "I don't eat meat either."
      },
      try: [
        {
          q: "He doesn't drive, and his wife doesn't drive ___.",
          options: [
            "either",
            "too",
            "also"
          ],
          answer: 0,
          why: "After \"not\", the end word is \"either\"."
        },
        {
          q: "\"I love mangoes.\" \"___.\"",
          options: [
            "Me neither",
            "Me too"
          ],
          answer: 1,
          why: "The first person said yes to mangoes, so agree with \"Me too\"."
        },
        {
          q: "Which one is most natural everywhere?",
          options: [
            "I bought some bread also.",
            "Also I bought bread some.",
            "I also bought some bread."
          ],
          answer: 2,
          why: "\"Also\" goes in the middle. At the very end it is common in India, but rare elsewhere."
        }
      ]
    },
    {
      name: "Do I say still, yet or already?",
      say: [
        "*Still*: it goes on. *Already*: it is done, sooner than expected. *Not yet*: it is not done, but you expect it. *Still not*: it is not done, and you have waited too long."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Where",
            "Example"
          ],
          rows: [
            [
              "still",
              "middle",
              "I'm *still* waiting for the bus."
            ],
            [
              "already",
              "middle, or the end",
              "The bus has *already* gone."
            ],
            [
              "not ... yet",
              "yet at the end",
              "The bus has*n't* come *yet*."
            ],
            [
              "still not",
              "before haven't, doesn't, can't",
              "The bus *still hasn't* come!"
            ]
          ]
        }
      ],
      not: {
        wrong: "The plumber hasn't come still.",
        right: "The plumber hasn't come yet."
      },
      to: [
        "have-done"
      ],
      try: [
        {
          q: "I haven't read your letter ___.",
          options: [
            "already",
            "yet",
            "still"
          ],
          answer: 1,
          why: "With \"not\", for something you expect to do, the end word is \"yet\"."
        },
        {
          q: "It's noon, and he ___ in bed!",
          options: [
            "is still",
            "is yet",
            "still"
          ],
          answer: 0,
          why: "It goes on, longer than expected: he is still in bed."
        },
        {
          q: "Which sentence shows that you are tired of waiting?",
          options: [
            "The parcel hasn't come yet.",
            "The parcel still hasn't come."
          ],
          answer: 1,
          why: "\"Still\" with \"not\" says that it is taking too long. \"Yet\" only reports."
        }
      ]
    },
    {
      name: "Where do they go in a question?",
      say: [
        "In a question, *also*, *still* and *just* come right after the person or the thing. *Yet* goes at the end. *Already* can go in either place, and it shows surprise."
      ],
      tables: [
        {
          cols: [
            "Question",
            "What you mean"
          ],
          rows: [
            [
              "Do you *still* live in Indore?",
              "Does it go on?"
            ],
            [
              "Is the shop *still* open?",
              "Does it go on?"
            ],
            [
              "Have you eaten *yet*?",
              "A plain question. You expect it."
            ],
            [
              "Have you *already* eaten?",
              "I am surprised. It is early."
            ],
            [
              "Did you *also* call the bank?",
              "One more thing to check."
            ]
          ]
        }
      ],
      not: {
        wrong: "Still you are angry?",
        right: "Are you still angry?"
      },
      to: [
        "ask"
      ],
      try: [
        {
          q: "Which question is right?",
          options: [
            "Does still she work there?",
            "Does she still work there?",
            "Does she work still there?"
          ],
          answer: 1,
          why: "\"Still\" comes right after \"she\" and before the verb."
        },
        {
          q: "You expect a letter this week. You ask: \"Has the letter come ___?\"",
          options: [
            "yet",
            "still"
          ],
          answer: 0,
          why: "A plain question about something you expect ends in \"yet\"."
        },
        {
          q: "It is only ten in the morning. \"Have you ___ finished cooking?\"",
          options: [
            "yet",
            "already"
          ],
          answer: 1,
          why: "You are surprised that it is so early: already, before the verb."
        }
      ]
    },
    {
      name: "What does just mean?",
      say: [
        "*Just* before a past action means a moment ago: I have just eaten. Before a thing or a number it means only: just two minutes. The place is the same as for \"already\"."
      ],
      tables: [
        {
          cols: [
            "Say",
            "It means"
          ],
          rows: [
            [
              "I've *just* had lunch.",
              "a moment ago (British)"
            ],
            [
              "I *just* had lunch.",
              "a moment ago (American), and also British in speech"
            ],
            [
              "It's *just* a small cut.",
              "only"
            ],
            [
              "I'm *just* looking, thanks.",
              "only (in a shop)"
            ],
            [
              "He called *just now*.",
              "a moment ago"
            ]
          ],
          note: "With a day or a date, do not use \"have just\": \"I bought it yesterday.\""
        }
      ],
      not: {
        wrong: "I have just met her yesterday.",
        right: "I met her yesterday."
      },
      try: [
        {
          q: "\"Is Papa at home?\" \"No, he has ___ gone out.\"",
          options: [
            "yet",
            "just",
            "even"
          ],
          answer: 1,
          why: "He went out a moment ago: has just gone out."
        },
        {
          q: "\"It's just a cold.\" What does the speaker mean?",
          options: [
            "It is nothing more than a cold.",
            "The cold started a moment ago."
          ],
          answer: 0,
          why: "Before a thing, \"just\" means only."
        },
        {
          q: "I ___ the floor, so please don't walk on it.",
          options: [
            "have washed just",
            "just have washed",
            "have just washed"
          ],
          answer: 2,
          why: "\"Just\" goes between \"have\" and the verb."
        }
      ]
    },
    {
      name: "Where do I put only?",
      say: [
        "*Only* points at the word after it, so put it before that word. In speech, people also put it before the verb and make the important word stronger."
      ],
      tables: [
        {
          title: "The place changes the meaning",
          cols: [
            "Say",
            "It means"
          ],
          rows: [
            [
              "*Only* Neha ate the cake.",
              "Nobody else ate it."
            ],
            [
              "Neha ate *only* the cake.",
              "She ate nothing else."
            ],
            [
              "Neha *only* ate the cake.",
              "She ate nothing else, or she did nothing else."
            ]
          ]
        },
        {
          title: "The Indian habit",
          cols: [
            "Common in India",
            "Say this everywhere"
          ],
          rows: [
            [
              "I came today *only*.",
              "I came *only today*. I *just* came today."
            ],
            [
              "He is there *only*.",
              "He is *right there*."
            ],
            [
              "She told me *only*.",
              "*She* told me *herself*. She told *only me*."
            ]
          ]
        }
      ],
      not: {
        wrong: "We came back yesterday only.",
        right: "We came back only yesterday."
      },
      try: [
        {
          q: "Nobody else has a key. Which one is right?",
          options: [
            "I only have a key.",
            "Only I have a key.",
            "I have a key only."
          ],
          answer: 1,
          why: "\"Only\" goes before the person it points at: only I."
        },
        {
          q: "The ticket costs ___.",
          options: [
            "only fifty rupees",
            "fifty rupees even"
          ],
          answer: 0,
          why: "\"Only\" goes before the amount: nothing more than fifty."
        },
        {
          q: "\"He eats only fruit at night.\" What does he eat at night?",
          options: [
            "Fruit and some rice",
            "Fruit and nothing else"
          ],
          answer: 1,
          why: "\"Only\" points at \"fruit\", so there is nothing else."
        }
      ]
    },
    {
      name: "When do I use even?",
      say: [
        "Use *even* for something that is a surprise. It does not just mean \"also\". If you say \"even I\", people outside India hear: nobody thought that I would."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "A person is the surprise",
              "*Even* my father cried."
            ],
            [
              "An action is the surprise",
              "He *even* washed the car."
            ],
            [
              "Less than anyone expects",
              "She did*n't even* say hello."
            ],
            [
              "No surprise: I am one more person",
              "I want to go *too*."
            ]
          ],
          note: "Put \"even\" right before the surprising part, or in the middle."
        }
      ],
      not: {
        wrong: "Even I am from Chennai. We must be neighbours!",
        right: "I'm from Chennai too. We must be neighbours!"
      },
      try: [
        {
          q: "Everybody was cold. ___ the dog came inside.",
          options: [
            "Yet",
            "Even",
            "Too"
          ],
          answer: 1,
          why: "The dog usually stays outside, so this is a surprise: even."
        },
        {
          q: "A new friend says: \"I like cricket.\" You like it as well. You say:",
          options: [
            "Even I like cricket.",
            "I like cricket too."
          ],
          answer: 1,
          why: "It is no surprise. You add one more person, so say \"too\"."
        },
        {
          q: "He left, and he ___ goodbye.",
          options: [
            "didn't even say",
            "even said not",
            "didn't say too"
          ],
          answer: 0,
          why: "\"Not even\" goes before the verb: he did less than anyone expects."
        }
      ]
    },
    {
      name: "How do I say that something has stopped?",
      say: [
        "The opposite of \"still\" is *not ... any more*, with \"any more\" at the end. In more formal English, say *no longer* in the middle."
      ],
      tables: [
        {
          cols: [
            "It goes on",
            "It has stopped"
          ],
          rows: [
            [
              "She *still* works here.",
              "She does*n't* work here *any more*."
            ],
            [
              "We are *still* friends.",
              "We are*n't* friends *any more*."
            ],
            [
              "I *still* eat sugar.",
              "I *no longer* eat sugar."
            ],
            [
              "He is *still* ill.",
              "He is *no longer* ill."
            ]
          ],
          note: "Americans write \"anymore\" as one word. Both are right."
        }
      ],
      not: {
        wrong: "I am not smoking still. I stopped last year.",
        right: "I don't smoke any more. I stopped last year."
      },
      try: [
        {
          q: "They sold the car. They ___ a car any more.",
          options: [
            "have",
            "don't have",
            "no longer have"
          ],
          answer: 1,
          why: "\"Any more\" needs \"not\" before it: don't have."
        },
        {
          q: "He moved out in May. He ___ lives with us.",
          options: [
            "still",
            "no longer"
          ],
          answer: 1,
          why: "He lived there before, and it has stopped: no longer."
        },
        {
          q: "\"I don't eat fish any more.\" What do we know?",
          options: [
            "The speaker ate fish before.",
            "The speaker has never eaten fish."
          ],
          answer: 0,
          why: "\"Any more\" shows that it was true before and has stopped."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Are you still hungry?",
        "I've already fed the cat.",
        "Dinner isn't ready yet.",
        "I've just made some tea."
      ]
    },
    {
      name: "Shops and phone calls",
      ex: [
        "I'm just looking, thanks.",
        "Is the offer still on?",
        "Do you also have it in blue?",
        "I still haven't got my refund."
      ]
    },
    {
      name: "With friends",
      ex: [
        "Me too!",
        "I don't know either.",
        "I can only stay for an hour.",
        "Even my mother liked it."
      ]
    },
    {
      name: "At work",
      ex: [
        "Have you sent it yet?",
        "I'm still working on it.",
        "I've already replied.",
        "I'll be there as well."
      ]
    }
  ],
  talk: {
    title: "A short talk: before the wedding",
    lines: [
      [
        "Sunita",
        "Are you *still* in the shower? It's five o'clock!"
      ],
      [
        "Varun",
        "No, I'm *already* dressed. I'm *just* looking for my watch."
      ],
      [
        "Sunita",
        "Has the taxi come *yet*?"
      ],
      [
        "Varun",
        "No, it *still* hasn't come. I've *only* called twice."
      ],
      [
        "Sunita",
        "Call again. *Even* my parents are there, and they're always late."
      ],
      [
        "Varun",
        "Did you *also* pack the gift?"
      ],
      [
        "Sunita",
        "Yes, and the card *too*. Oh, the driver has *just* sent a message."
      ],
      [
        "Varun",
        "Good. I'm not looking for the watch *any more*. Let's go."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Adding a second task or person",
        r: "Say \"also\" in the middle, or \"too\" or \"as well\" at the end. A reader outside India notices \"also\" as the last word.",
        ex: [
          "I also tested the mobile view.",
          "I checked the logs too.",
          "Rohan is joining as well."
        ]
      },
      {
        name: "Done sooner than expected",
        r: "\"Already\" means sooner than expected.",
        ex: [
          "I have already fixed it.",
          "She has already left."
        ]
      },
      {
        name: "Still going on, or late",
        r: "\"Still\" means it continues, often longer than expected.",
        ex: [
          "The server is still down.",
          "The job is still running.",
          "I still have not received the laptop."
        ]
      },
      {
        name: "Not done up to now",
        r: "\"Yet\" means up to now, for something you expect. It goes with \"not\" and in questions.",
        ex: [
          "I have not tested it yet.",
          "Has the client replied yet?"
        ]
      },
      {
        name: "Saying exactly what is limited",
        r: "\"Only\" limits the word right after it. In a written scope, estimate or access note, put it next to that word.",
        ex: [
          "Only Asha tested the login page.",
          "Asha tested only the login page.",
          "I need only two hours."
        ]
      },
      {
        name: "Something is a surprise",
        r: "\"Even\" marks the surprising part. It does not simply add one more person: that is \"also\" or \"too\".",
        ex: [
          "Even the senior developers missed it.",
          "She did not even open the ticket."
        ]
      },
      {
        name: "It happened a moment ago",
        r: "\"Just\" means a moment ago. It can also mean \"only\".",
        ex: [
          "I have just pushed the fix.",
          "I just need your approval."
        ]
      }
    ],
    no: [
      {
        name: "A contrast between two sentences",
        ex: "Even though I told him twice, he forgot.",
        t: "joining"
      },
      {
        name: "Stressing one part for force",
        ex: "It was the cache that failed.",
        t: "emphasis"
      },
      {
        name: "The tense that goes with already and yet",
        ex: "I have already sent the report.",
        t: "have-done"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "subject",
      small: "be or helper verb",
      ask: "also, still, already",
      neg: "not",
      verb: "main verb",
      what: "the rest",
      when: "yet"
    },
    frames: [
      {
        tab: "one verb",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "ask",
            "also"
          ],
          [
            "verb",
            "tested"
          ],
          [
            "what",
            "the login page"
          ]
        ],
        end: ".",
        say: "I also tested the login page.",
        note: "With one verb, the word goes before it. Not \"I tested also the login page\"."
      },
      {
        tab: "be",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "small",
            "is"
          ],
          [
            "ask",
            "also"
          ],
          [
            "what",
            "a reviewer"
          ]
        ],
        end: ".",
        say: "She is also a reviewer.",
        note: "After am, is, are, was and were."
      },
      {
        tab: "helper",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "small",
            "have"
          ],
          [
            "ask",
            "already"
          ],
          [
            "verb",
            "sent"
          ],
          [
            "what",
            "the report"
          ]
        ],
        end: ".",
        say: "I have already sent the report.",
        note: "With a helper verb, the word goes after the first helper and before the main verb."
      },
      {
        tab: "still not",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "ask",
            "still"
          ],
          [
            "small",
            "does"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "work"
          ]
        ],
        end: ".",
        say: "It still does not work.",
        note: "\"still\" moves in front of a helper with \"not\"."
      },
      {
        tab: "yet",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "small",
            "have"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "tested"
          ],
          [
            "what",
            "it"
          ],
          [
            "when",
            "yet"
          ]
        ],
        end: ".",
        say: "I have not tested it yet.",
        note: "\"yet\" is different: it goes at the end, with \"not\" or in a question."
      }
    ]
  },
  form: [
    [
      "one verb",
      "before the verb",
      "I also tested the mobile view."
    ],
    [
      "am, is, are, was, were",
      "after it",
      "She is still in a meeting."
    ],
    [
      "helper verb + main verb",
      "after the first helper",
      "I have already sent it. It has also been tested."
    ],
    [
      "question",
      "after the subject",
      "Have you already sent it? Is it still down?"
    ],
    [
      "still + not",
      "still before the helper with \"not\"",
      "It still does not work."
    ],
    [
      "yet",
      "at the end, with \"not\" or in a question",
      "I have not tested it yet. Has she replied yet?"
    ],
    [
      "too, as well",
      "at the end",
      "I checked the logs too."
    ],
    [
      "either",
      "at the end, after \"not\"",
      "I do not know either."
    ],
    [
      "only, even",
      "in the middle, or right before what they limit",
      "I only need two hours. Even Asha missed it."
    ],
    [
      "both, all",
      "in the middle, after the subject",
      "We both agree. They have all left."
    ],
    [
      "Also, (a new point)",
      "at the start, with a comma",
      "Also, the tests are failing."
    ]
  ],
  rules: [
    {
      r: "\"Also,\" at the start, with a comma, adds a new point. It is fine in chat and in speech. Use it once, not for every addition. In a formal email, write \"In addition,\".",
      ex: [
        "Also, the tests are failing on main.",
        "The fix is deployed. Also, I have updated the runbook.",
        "In addition, we reviewed the access logs."
      ],
      more: true
    },
    {
      r: "Both and all can sit in the middle as well, in the same place as \"also\". They point back to the subject.",
      ex: [
        "We both agree with the plan.",
        "They are both on leave.",
        "The tests have all passed."
      ],
      not: "We agree both with the plan.",
      more: true
    },
    {
      r: "In formal writing, \"yet\" can follow \"not\" directly. \"Have yet to\" means \"have not yet\", and it sounds formal. In speech, say \"have not ... yet\".",
      ex: [
        "The date has not yet been fixed.",
        "We have yet to receive the invoice.",
        "We have not received the invoice yet."
      ],
      more: true
    },
    {
      r: "In \"not only ... but also\", put each half before the same kind of word: two verbs, two adjectives or two nouns.",
      ex: [
        "She not only found the bug but also fixed it.",
        "The tool is not only fast but also cheap.",
        "The change cuts not only latency but also cost."
      ],
      not: "She not only found the bug but also it was fixed by her.",
      more: true
    },
    {
      r: "\"Still,\" at the start, with a comma, does not talk about time. It means \"even so\".",
      ex: [
        "The room is small. Still, it's cheap.",
        "It rained all day. Still, we had fun."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "only and even: the place changes the meaning",
      cols: [
        "before one part",
        "before another part"
      ],
      rows: [
        [
          "Only Asha tested the login page.",
          "Asha tested only the login page.",
          "First: nobody else tested it. Second: she tested nothing else."
        ],
        [
          "He only reviews code on Fridays.",
          "He reviews code only on Fridays.",
          "In speech both mean \"on no other day\". In writing, the second cannot be misread."
        ],
        [
          "Even Asha missed the bug.",
          "Asha even missed the stand-up.",
          "First: Asha is the surprise. Second: missing the stand-up is the surprise."
        ],
        [
          "I just sent it.",
          "I sent just the summary.",
          "First: a moment ago. Second: the summary and nothing more."
        ]
      ],
      tip: "In writing, read the word after \"only\". That word is what you have limited. If it is the wrong one, move \"only\"."
    }
  ],
  say: [
    {
      r: "In speech, stress shows what \"only\" or \"also\" points at. Say that word louder and longer.",
      ex: [
        "I only tested the LOGIN page. (no other page)",
        "I only TESTED the login page. (I did not fix it)",
        "I also tested the LOGIN page. (and other pages)"
      ]
    },
    {
      r: "Already has its strong part in the middle, and \"also\" at the start. \"Only\" starts with the vowel of \"go\", and \"even\" with a long ee.",
      ex: [
        "I have already sent it. (awl-RED-ee)",
        "She also reviews our code. (AWL-soh)",
        "Only two tests failed. (OHN-lee)",
        "Even the demo worked. (EE-vuhn)"
      ]
    },
    {
      r: "After I, we, you and they, \"have\" shrinks before already, just and still. Say the two words as one piece.",
      ex: [
        "I've already sent it.",
        "We've just deployed.",
        "I've still got two tickets open.",
        "They've all left."
      ]
    },
    {
      r: "\"Yet\" at the end keeps a clear t. In a statement the voice falls on it. In a question it rises.",
      ex: [
        "I have not tested it yet.",
        "Has she replied yet?"
      ]
    }
  ],
  traps: [
    {
      wrong: "I called my aunt also.",
      right: "I also called my aunt.",
      note: "In India \"also\" often comes last. It is rare elsewhere: use the middle, or end with \"too\". (Step 3)",
      habit: true
    },
    {
      wrong: "Even I am from Chennai. We must be neighbours!",
      right: "I'm from Chennai too. We must be neighbours!",
      note: "\"Even I\" means that it is a surprise. To add yourself, say \"too\" or \"also\". (Step 8)",
      habit: true
    },
    {
      wrong: "We came back yesterday only.",
      right: "We came back only yesterday.",
      note: "In India \"only\" after a word adds force. Elsewhere it stands before the word and means \"no earlier than\". (Step 7)",
      habit: true
    },
    {
      wrong: "Still I am waiting for my turn.",
      right: "I am still waiting for my turn.",
      note: "For time, \"still\" goes in the middle, after \"am\". (Step 2)",
      habit: true
    },
    {
      wrong: "I have not got my passport till now.",
      right: "I have not got my passport yet.",
      note: "For \"up to this moment\", say \"yet\" or \"so far\". \"Until now\" suggests that you have just got it. (Step 4)",
      habit: true
    },
    {
      wrong: "The plumber hasn't come still.",
      right: "The plumber hasn't come yet.",
      note: "At the end, with \"not\", the word is \"yet\". Or say \"The plumber still hasn't come.\" (Step 4)",
      habit: true
    },
    {
      wrong: "Already I have paid the driver.",
      right: "I have already paid the driver.",
      note: "\"Already\" goes after \"have\", not at the start. (Step 2)"
    },
    {
      wrong: "I don't eat meat too.",
      right: "I don't eat meat either.",
      note: "After \"not\", the end word is \"either\". (Step 3)"
    },
    {
      wrong: "I have just met her yesterday.",
      right: "I met her yesterday.",
      note: "\"Have just\" means a moment ago, so it does not go with \"yesterday\". (Step 6)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"Only Meera called the doctor.\" What does this tell you?",
      options: [
        "Meera called the doctor, but she called no other person.",
        "Nobody except Meera called the doctor.",
        "Meera called, but she did not visit."
      ],
      answer: 1,
      why: "\"Only\" points at the word right after it. Here that word is \"Meera\", so no other person called."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "Farhan says: \"I still haven't got my passport.\" How does he feel?",
      options: [
        "It is taking longer than it should.",
        "He got it sooner than he expected.",
        "He no longer needs it."
      ],
      answer: 0,
      why: "\"Still\" with \"not\" shows that the wait is too long. The neutral form is \"I haven't got it yet\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"Even Priya could not open the jar.\" What does the speaker think of Priya?",
      options: [
        "She is weak and often needs help.",
        "She also tried, like everyone else.",
        "She is very strong, so this is a surprise."
      ],
      answer: 2,
      why: "\"Even\" marks the most surprising case. If the strongest person could not open it, the jar is really tight."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "still",
        "already",
        "yet",
        "no longer",
        "just"
      ],
      right: [
        "it continues",
        "sooner than expected",
        "up to now, with \"not\" or in a question",
        "it has stopped",
        "a moment ago, or only"
      ],
      why: "Each of these words places an action against the present moment. Learn the meaning first, then the position.",
      step: 1
    },
    {
      t: "choose",
      stage: 1,
      q: "\"Have you finished already?\" What does the speaker show?",
      options: [
        "Annoyance that it is so late.",
        "Surprise that it was so quick.",
        "Nothing: it is a plain question."
      ],
      answer: 1,
      why: "\"Already\" in a question shows surprise that something happened so soon. The plain question is \"Have you finished yet?\"",
      step: 5
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "Is",
        "the",
        "old",
        "bakery",
        "open?"
      ],
      gap: 4,
      word: "still",
      why: "In a question, \"still\" follows the thing you ask about: Is the old bakery still open?"
    },
    {
      t: "place",
      stage: 2,
      words: [
        "We",
        "agree",
        "with",
        "Meera",
        "on",
        "this."
      ],
      gap: 1,
      word: "both",
      why: "\"Both\" sits in the middle, before the main verb: we both agree. Or say \"Both of us agree\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "we",
        "have",
        "already",
        "booked",
        "the",
        "room"
      ],
      answers: [
        "We have already booked the room."
      ],
      also: [
        "We have booked the room already.",
        "We already have booked the room."
      ],
      why: "\"Already\" goes after the first helper: have already booked. At the end it is also correct, and adds a little surprise.",
      step: 2
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "the",
        "client",
        "has",
        "not",
        "replied",
        "yet"
      ],
      answers: [
        "The client has not replied yet."
      ],
      also: [
        "The client has not yet replied."
      ],
      why: "\"Yet\" goes at the end. In formal writing it can also follow \"not\" directly.",
      step: 4
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "my",
        "phone",
        "still",
        "does",
        "not",
        "work",
        "after",
        "the",
        "repair"
      ],
      answers: [
        "My phone still does not work after the repair."
      ],
      why: "\"Still\" goes before a helper with \"not\": still does not, still has not, still cannot.",
      also: [
        "After the repair my phone still does not work."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "The kitchen has been also cleaned.",
      answers: [
        "The kitchen has also been cleaned.",
        "The kitchen also has been cleaned.",
        "The kitchen has been cleaned too.",
        "The kitchen has been cleaned as well."
      ],
      why: "With two helper words, \"also\" goes after the first one: has also been cleaned."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I do not have a key to the gate too.",
      answers: [
        "I do not have a key to the gate either.",
        "I also do not have a key to the gate.",
        "I do not have a key to the gate as well."
      ],
      why: "After \"not\", the end word is \"either\", not \"too\". Some speakers say \"as well\" here, but \"either\" is safe everywhere."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "The bank has not approved our loan ___, so we cannot buy the flat.",
      answers: [
        "yet",
        "so far"
      ],
      why: "With \"not\", for something you expect, the end word is \"yet\". \"So far\" is right too."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "The shop closed at seven. It is nine now, and Rohan is ___ there, counting the money.",
      answers: [
        "still"
      ],
      why: "He was there earlier and he continues to be there: still."
    },
    {
      t: "choose",
      stage: 2,
      q: "\"I have not received my ID card.\" Which reply is right?",
      options: [
        "So have I.",
        "I have not too.",
        "Neither have I."
      ],
      answer: 2,
      why: "To agree with a \"not\" sentence, say \"Neither have I\" or \"I have not either\". \"So have I\" agrees with a positive one.",
      step: 3
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "We moved to this house last month only.",
      answers: [
        "We moved to this house only last month.",
        "We moved to this house just last month.",
        "We only moved to this house last month.",
        "We just moved to this house last month."
      ],
      why: "\"Only\" stands before what it points at: only last month. At the end, it is an Indian habit that others may misread."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Still we are waiting for the plumber to come.",
      answers: [
        "We are still waiting for the plumber to come."
      ],
      why: "For time, \"still\" goes after am, is or are: we are still waiting."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Our taxi has not arrived still.",
      answers: [
        "Our taxi has not arrived yet.",
        "Our taxi still has not arrived.",
        "Our taxi has still not arrived.",
        "Our taxi has not yet arrived."
      ],
      why: "At the end, with \"not\", say \"yet\". \"Still\" must go before \"has not\", or between \"has\" and \"not\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Vikram ___ lives here: he moved to Kochi in May.",
      answers: [
        "no longer"
      ],
      why: "He lived here before and has stopped. The opposite of \"still\" is \"no longer\", in the middle."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "they",
        "are",
        "both",
        "on",
        "leave",
        "this",
        "week"
      ],
      answers: [
        "They are both on leave this week."
      ],
      also: [
        "This week they are both on leave.",
        "They both are on leave this week."
      ],
      why: "\"Both\" goes after are: they are both on leave."
    },
    {
      t: "choose",
      stage: 3,
      step: 7,
      q: "You write a note for a guest. The small key opens the front door and nothing else. Which sentence cannot be misread?",
      options: [
        "The small key only opens the front door.",
        "Only the small key opens the front door.",
        "The small key opens only the front door."
      ],
      answer: 2,
      why: "In writing, \"only\" points at what comes right after it: only the front door. \"Only opens\" is normal in speech, where your voice makes it clear."
    },
    {
      t: "dictate",
      stage: 3,
      say: "I've already sent it, but she hasn't replied yet.",
      why: "\"Already\" sits right after the short \"I've\". \"Yet\" comes last, after \"hasn't replied\".",
      step: 4
    },
    {
      t: "build",
      stage: 3,
      step: 4,
      start: "The table is set.",
      steps: [
        {
          add: "already",
          answers: [
            "The table is already set.",
            "The table is set already."
          ],
          bad: [
            "Already the table is set.",
            "The already table is set."
          ]
        },
        {
          add: "but the guests have not arrived yet",
          answers: [
            "The table is already set, but the guests have not arrived yet.",
            "The table is set already, but the guests have not arrived yet."
          ],
          bad: [
            "The table is already set, but the guests have not arrived still.",
            "The table is already set, but yet the guests have not arrived."
          ]
        }
      ],
      why: "\"Already\" goes after \"is\", and \"yet\" goes at the end."
    },
    {
      t: "upgrade",
      stage: 3,
      step: 8,
      ask: "A friend from Berlin plans a picnic. Another friend has just said that he will come. You will come too.",
      plain: "Even I will come to the picnic.",
      answers: [
        "I will come to the picnic too.",
        "I will also come to the picnic.",
        "I will come to the picnic as well.",
        "I will be there too."
      ],
      need: [
        {
          label: "Add yourself with also, too or as well",
          any: [
            "also",
            "too",
            "as well",
            "so will i"
          ]
        },
        {
          label: "Say that you will be there",
          any: [
            "join",
            "joining",
            "be there",
            "attend",
            "attending",
            "come",
            "coming",
            "go",
            "going",
            "be at the picnic",
            "so will i",
            "count me in",
            "i am in"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Even I\" tells this friend that you are the last person anyone expected",
          any: [
            "even i",
            "even me",
            "even myself"
          ]
        }
      ],
      bad: [
        "Even I will come to the picnic too.",
        "Even I am coming to the picnic.",
        "I will come to the picnic."
      ],
      why: "Outside India, \"even I\" means \"surprisingly, I\". To add yourself, use also, too or as well."
    },
    {
      t: "upgrade",
      stage: 3,
      step: 4,
      ask: "An email to a shop in the UK. You are waiting for your refund.",
      plain: "Till now I have not received the refund only.",
      answers: [
        "I have not received the refund yet.",
        "I still have not received the refund.",
        "So far, I have not received the refund."
      ],
      need: [
        {
          label: "Say that the refund has not arrived",
          any: [
            "not received",
            "has not arrived",
            "has not reached me",
            "have not got",
            "have not had",
            "waiting for",
            "have yet to receive",
            "did not receive",
            "not yet received",
            "is still missing",
            "has not come",
            "has not been sent",
            "has not been paid",
            "have not seen",
            "has not yet arrived",
            "not yet arrived",
            "yet to receive",
            "yet to arrive",
            "do not have",
            "not have the",
            "pending",
            "outstanding",
            "awaiting",
            "has not reached",
            "not come through",
            "still not arrived",
            "still not received",
            "still not reached"
          ]
        },
        {
          label: "Use yet, still or so far",
          any: [
            "yet",
            "still",
            "so far"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Till now\" suggests that things have just changed: say \"yet\" or \"so far\"",
          any: [
            "till now",
            "until now",
            "till date",
            "till today",
            "upto now",
            "up to now"
          ]
        },
        {
          label: "\"only\" at the end for force is an Indian habit",
          any: [
            "refund only",
            "yet only",
            "now only",
            "received only",
            "it only"
          ]
        }
      ],
      bad: [
        "Till now I have not received the refund.",
        "I have not received the refund only.",
        "I have not received the refund till now.",
        "I have not received the refund."
      ],
      why: "For \"up to this moment\", say \"yet\" or \"so far\". \"Only\" at the end does not add force for this reader."
    },
    {
      t: "choose",
      stage: 3,
      step: 2,
      q: "Pick the natural sentence.",
      options: [
        "I have already cooked the rice, and I am still cutting the vegetables.",
        "I have cooked already the rice, and I am yet cutting the vegetables.",
        "Already I have cooked the rice, and still I am cutting the vegetables."
      ],
      answer: 0,
      why: "\"Already\" goes after \"have\", and \"still\" goes after \"am\". Neither starts the sentence."
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "Meera has washed also the curtains, but she has not ironed them still.",
      answers: [
        "Meera has also washed the curtains, but she has not ironed them yet.",
        "Meera has also washed the curtains, but she still has not ironed them.",
        "Meera has washed the curtains too, but she has not ironed them yet.",
        "Meera has washed the curtains as well, but she has not ironed them yet.",
        "Meera has washed the curtains too, but she still has not ironed them.",
        "Meera has washed the curtains as well, but she still has not ironed them.",
        "Meera has also washed the curtains, but she has still not ironed them.",
        "Meera has also washed the curtains, but she has not yet ironed them."
      ],
      why: "\"Also\" goes after the first helper: has also washed. At the end, with \"not\", the word is \"yet\"."
    },
    {
      t: "say",
      stage: 3,
      step: 6,
      text: "I've just had lunch, but I can still drink some tea."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"The guests are already here.\" What does \"already\" tell you?",
      options: [
        "They will come soon.",
        "They came sooner than expected.",
        "They are the only guests."
      ],
      answer: 1,
      why: "\"Already\" means sooner than expected."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "I can't swim, and my brother can't swim ___.",
      answers: [
        "either",
        "as well"
      ],
      why: "After \"not\", the end word is \"either\". Some speakers say \"as well\" here, but \"either\" is safe everywhere."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "she",
        "is",
        "bringing",
        "her",
        "children",
        "as",
        "well"
      ],
      answers: [
        "She is bringing her children as well."
      ],
      why: "\"As well\" goes at the end, like \"too\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "do",
        "you",
        "still",
        "have",
        "my",
        "umbrella"
      ],
      answers: [
        "Do you still have my umbrella?"
      ],
      why: "\"Still\" comes right after \"you\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Have you had yet breakfast?",
      answers: [
        "Have you had breakfast yet?",
        "Have you already had breakfast?",
        "Have you had breakfast already?"
      ],
      why: "In a question, \"yet\" goes at the end."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Don't sit there! I ___ painted that chair a minute ago, and it is wet.",
      answers: [
        "just",
        "only just",
        "only"
      ],
      why: "A moment ago: just painted. Without \"a minute ago\", you can also say \"I have just painted it\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I have just bought this shirt last week.",
      answers: [
        "I bought this shirt last week.",
        "I just bought this shirt last week.",
        "I bought this shirt just last week.",
        "I bought this shirt only last week.",
        "I only bought this shirt last week."
      ],
      why: "\"Last week\" is a finished time, so use the past form: bought."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "\"Can I help you?\" \"No, thanks. I'm ___ looking. I don't want to buy anything.\"",
      answers: [
        "just",
        "only"
      ],
      why: "In a shop, \"I'm just looking\" is the usual polite answer."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "There",
        "is",
        "one",
        "window",
        "in",
        "this",
        "room."
      ],
      gap: 2,
      word: "only",
      why: "\"Only\" goes before \"one window\": nothing more than one."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "My son was so tired that he didn't ___ take off his shoes.",
      answers: [
        "even"
      ],
      why: "He did less than anyone expects: didn't even."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "even",
        "the",
        "teacher",
        "laughed",
        "at",
        "the",
        "joke"
      ],
      answers: [
        "Even the teacher laughed at the joke."
      ],
      why: "\"Even\" goes right before the surprising person.",
      also: [
        "The teacher even laughed at the joke.",
        "The teacher laughed even at the joke."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "My uncle moved out in May, so he is not living with us still.",
      answers: [
        "My uncle moved out in May, so he is not living with us any more.",
        "My uncle moved out in May, so he is not living with us anymore.",
        "My uncle moved out in May, so he does not live with us any more.",
        "My uncle moved out in May, so he does not live with us anymore.",
        "My uncle moved out in May, so he no longer lives with us.",
        "My uncle moved out in May, so he is no longer living with us."
      ],
      why: "It has stopped, so say \"not ... any more\" or \"no longer\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "My knee doesn't hurt ___ more. I can walk again.",
      answers: [
        "any"
      ],
      why: "It hurt before and has stopped: not ... any more."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your day up to now, at home or outside: what you have already done, what you are still doing, what you have not done yet, and one thing you also did.",
      min: 5,
      checklist: [
        "\"already\" and \"still\" in the middle",
        "\"yet\" at the end, with \"not\"",
        "\"also\" in the middle, or \"too\" at the end"
      ],
      model: "I have already had breakfast, and I have watered the plants. My son is still asleep, because he only went to bed at one. I haven't called my mother yet. I also have to buy some fruit, but the shop isn't open yet. My wife has just gone out for a walk, and even the dog is too lazy to join her."
    },
    {
      kind: "speak",
      ask: "Your manager asks: \"Is the release ready?\" Answer in 30 seconds: what is already done, what is still open, and what you have not tested yet.",
      secs: 30,
      checklist: [
        "Short forms: \"I've already\", \"we've just\", \"it's still\"",
        "\"yet\" as the last word, with \"haven't\" or \"hasn't\"",
        "No \"also\" or \"only\" as the last word of a sentence"
      ],
      model: "Almost. We've already merged all the features, and the build is green. Two things are still open. The payment flow still fails on one old Android version, and Farhan is looking into it. We also haven't tested the rollback yet. If both are done by tomorrow noon, we can release on Thursday."
    }
  ],
  probe: [
    11,
    18,
    27
  ],
  see: [
    "t:order",
    "t:have-done",
    "t:all-each",
    "t:joining",
    "l:confusing-pairs",
    "l:linking-words",
    "u:sp-standup",
    "u:wr-status",
    "u:sn-short-forms"
  ],
  advPractice: [
    7,
    20
  ]
};
