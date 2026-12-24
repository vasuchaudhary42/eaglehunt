// Grammar topic "indirect-q". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "indirect-q",
  name: "Indirect questions (embedded questions)",
  title: "Could you tell me where it is?",
  level: "next",
  needs: [
    "ask"
  ],
  hook: "After \"Can you tell me\" or \"I don't know\", put the person or thing first, then the verb: where the bank is, what it costs.",
  use: "To ask a stranger or a senior more politely, and to say what you do not know: \"I'm not sure where he lives.\"",
  glance: {
    cols: [
      "The question alone",
      "Inside another sentence",
      "What changes"
    ],
    rows: [
      [
        "Where *is the bank*?",
        "Can you tell me where *the bank is*?",
        "\"is\" goes to the end"
      ],
      [
        "What *does it cost*?",
        "Do you know what *it costs*?",
        "\"does\" goes away"
      ],
      [
        "Where *did she go*?",
        "I don't know where *she went*.",
        "\"did\" goes away"
      ],
      [
        "*Is he* at home?",
        "Do you know *if he is* at home?",
        "\"if\" comes in"
      ],
      [
        "Who *lives* here?",
        "Do you know who *lives* here?",
        "nothing"
      ],
      [
        "What *should I* do?",
        "I don't know what *to do*.",
        "\"to\" + verb"
      ]
    ]
  },
  steps: [
    {
      name: "Why not just ask \"Where is it?\"",
      say: [
        "You can, with friends. But with a stranger, a senior or a client, a soft start is more polite: *Could you tell me*, *Do you know*. The real question is inside. You also need this form to say what you *do not know*."
      ],
      tables: [
        {
          cols: [
            "Use",
            "Start with",
            "Example"
          ],
          rows: [
            [
              "Ask politely",
              "Could you tell me",
              "*Could you tell me* where platform 4 is?"
            ],
            [
              "Ask politely",
              "Do you know",
              "*Do you know* what time it is?"
            ],
            [
              "Ask politely",
              "Can I ask",
              "*Can I ask* how old your son is?"
            ],
            [
              "Say you do not know",
              "I don't know, I'm not sure",
              "*I'm not sure* where she works."
            ],
            [
              "Say you will find out",
              "Let me check, I'll ask",
              "*I'll ask* what they need."
            ]
          ]
        }
      ],
      tip: "If someone asks \"Do you know where the lift is?\", do not only say \"Yes\". They want the place.",
      to: [
        "ask",
        "requests"
      ],
      try: [
        {
          q: "You stop an old man in the street. Which is the more polite way?",
          options: [
            "Where's the post office?",
            "Could you tell me where the post office is?"
          ],
          answer: 1,
          why: "The soft start \"Could you tell me\" shows respect to someone you do not know."
        },
        {
          q: "\"Do you know what time the shop closes?\" The best answer is:",
          options: [
            "At nine, I think.",
            "Yes, I know.",
            "Yes, I do. Thank you."
          ],
          answer: 0,
          why: "The real question is inside: what time does it close? Answer that."
        },
        {
          q: "Which sentence says that you do not know?",
          options: [
            "Could you tell me where he lives?",
            "Let me ask where he lives.",
            "I'm not sure where he lives."
          ],
          answer: 2,
          why: "\"I'm not sure\" tells people that you do not know. The others try to find out."
        }
      ]
    },
    {
      name: "Where do is, are, can and will go?",
      say: [
        "In a normal question they come before the person or thing. Inside another sentence they go back *after* it, as in any plain sentence: \"The bank *is* there\", so \"where the bank *is*\"."
      ],
      tables: [
        {
          cols: [
            "The question alone",
            "After \"Do you know\""
          ],
          rows: [
            [
              "Where *is* my towel?",
              "where my towel *is*"
            ],
            [
              "How old *are* they?",
              "how old they *are*"
            ],
            [
              "When *will* the bus come?",
              "when the bus *will* come"
            ],
            [
              "How *can* I get there?",
              "how I *can* get there"
            ],
            [
              "Where *has* he gone?",
              "where he *has* gone"
            ],
            [
              "How much *is* it?",
              "how much it *is*"
            ]
          ],
          note: "At the end, say \"is\" in full: \"where it is\", never \"where it's\"."
        }
      ],
      tip: "In quick talk you will hear \"Do you know where is the bank?\", even from good speakers. Learn \"where the bank is\": it is right everywhere, in speech and in writing.",
      not: {
        wrong: "Can you tell me where is the toilet?",
        right: "Can you tell me where the toilet is?"
      },
      try: [
        {
          q: "Do you know how far ___?",
          options: [
            "is the airport",
            "the airport is"
          ],
          answer: 1,
          why: "Inside another sentence, the airport comes first, and \"is\" goes after it."
        },
        {
          q: "Could you tell me when ___?",
          options: [
            "my room will be ready",
            "will my room be ready",
            "will be my room ready"
          ],
          answer: 0,
          why: "The room comes first, and then \"will be ready\"."
        },
        {
          q: "I don't know who ___.",
          options: [
            "are those people",
            "is those people",
            "those people are"
          ],
          answer: 2,
          why: "The people come first, and \"are\" goes to the end."
        }
      ]
    },
    {
      name: "What happens to do, does and did?",
      say: [
        "They *disappear*. Then the verb shows the person and the time itself: it takes *-s* after he, she or it, and the *past form* for the past."
      ],
      tables: [
        {
          cols: [
            "The question alone",
            "After \"Do you know\""
          ],
          rows: [
            [
              "Where *do* they *live*?",
              "where they *live*"
            ],
            [
              "What *does* this word *mean*?",
              "what this word *means*"
            ],
            [
              "How much *does* it *cost*?",
              "how much it *costs*"
            ],
            [
              "When *did* he *leave*?",
              "when he *left*"
            ],
            [
              "Why *didn't* she *call*?",
              "why she *didn't call*"
            ]
          ],
          note: "Only don't, doesn't and didn't stay, because they carry the \"not\"."
        }
      ],
      not: {
        wrong: "Do you know what does this sign mean?",
        right: "Do you know what this sign means?"
      },
      try: [
        {
          q: "Do you know what time ___?",
          options: [
            "does the show start",
            "the show starts",
            "the show start"
          ],
          answer: 1,
          why: "\"Does\" disappears, and its -s goes to the verb: starts."
        },
        {
          q: "I can't remember where ___ the car.",
          options: [
            "I parked",
            "did I park",
            "I did parked"
          ],
          answer: 0,
          why: "\"Did\" disappears, and the verb takes its past form: parked."
        },
        {
          q: "Can you ask her why ___ yesterday?",
          options: [
            "didn't she come",
            "she not came",
            "she didn't come"
          ],
          answer: 2,
          why: "\"Didn't\" stays, because it carries the \"not\", but it goes after \"she\"."
        }
      ]
    },
    {
      name: "What if there is no question word?",
      say: [
        "\"Is he at home?\" has no where, what or why. So join it with *if*. After \"if\", use the normal order: *he is*, *she likes*. \"Whether\" means the same, and is a little more formal."
      ],
      tables: [
        {
          cols: [
            "The question alone",
            "Inside another sentence"
          ],
          rows: [
            [
              "Is the shop open?",
              "Do you know *if the shop is* open?"
            ],
            [
              "Does she eat fish?",
              "Can you ask her *if she eats* fish?"
            ],
            [
              "Did he call?",
              "I'm not sure *if he called*."
            ],
            [
              "Have they left?",
              "Do you know *whether they have* left?"
            ],
            [
              "Can we park here?",
              "Could you tell me *if we can* park here?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Do you know is he married?",
        right: "Do you know if he is married?"
      },
      try: [
        {
          q: "Can you check ___?",
          options: [
            "is the gas off",
            "if is the gas off",
            "if the gas is off"
          ],
          answer: 2,
          why: "A yes or no question joins with \"if\", and then the normal order: the gas is off."
        },
        {
          q: "I don't know ___ she likes sweets.",
          options: [
            "if",
            "does",
            "is"
          ],
          answer: 0,
          why: "Behind it is \"Does she like sweets?\", a yes or no question. It joins with \"if\"."
        },
        {
          q: "Which one needs \"if\"?",
          options: [
            "Do you know ___ the exam starts? (At nine.)",
            "Do you know ___ the exam is hard? (Yes, very.)"
          ],
          answer: 1,
          why: "\"Is the exam hard?\" gets a yes or a no. The other one asks for a time, so it needs \"when\"."
        }
      ]
    },
    {
      name: "Do you know who lives here?",
      say: [
        "When *who* or *what* is the one that does it, *nothing changes*. The question already has the normal order: who + verb. If another person does it, that person comes before the verb."
      ],
      tables: [
        {
          cols: [
            "The question alone",
            "After \"Do you know\"",
            "Who does it?"
          ],
          rows: [
            [
              "Who *painted* this?",
              "who *painted* this",
              "who"
            ],
            [
              "What *happened*?",
              "what *happened*",
              "what"
            ],
            [
              "Who *is* cooking?",
              "who *is* cooking",
              "who"
            ],
            [
              "What*'s* wrong?",
              "what*'s* wrong",
              "what"
            ],
            [
              "Which bus *goes* there?",
              "which bus *goes* there",
              "which bus"
            ],
            [
              "Who *did she* marry?",
              "who *she married*",
              "she"
            ],
            [
              "What *did he* say?",
              "what *he said*",
              "he"
            ]
          ]
        }
      ],
      not: {
        wrong: "Do you know who does live upstairs?",
        right: "Do you know who lives upstairs?"
      },
      try: [
        {
          q: "Does anyone know who ___ my charger?",
          options: [
            "took",
            "did take",
            "did took"
          ],
          answer: 0,
          why: "\"Who\" is the person who took it, so nothing changes: who took."
        },
        {
          q: "Can you tell me what ___ at the hospital?",
          options: [
            "did the doctor say",
            "the doctor said"
          ],
          answer: 1,
          why: "The doctor did the saying, so the doctor comes first, with no \"did\"."
        },
        {
          q: "I don't know what ___ that noise.",
          options: [
            "does make",
            "is make",
            "makes"
          ],
          answer: 2,
          why: "\"What\" is the thing that makes it. The verb keeps its -s."
        }
      ]
    },
    {
      name: "Is it the same after \"I don't know\"?",
      say: [
        "Yes. The order is the same after *every* start, also when you are not asking: I don't know, I'm not sure, Tell me, Let me check. Only the end mark is different: \"?\" if the *start* asks, and a full stop if it does not."
      ],
      tables: [
        {
          cols: [
            "The start",
            "Example",
            "End"
          ],
          rows: [
            [
              "asks: Can you tell me",
              "Can you tell me what your name is",
              "?"
            ],
            [
              "asks: Do you remember",
              "Do you remember where we met",
              "?"
            ],
            [
              "does not ask: I don't know",
              "I don't know what her name is",
              "."
            ],
            [
              "does not ask: Tell me",
              "Tell me what you want",
              "."
            ],
            [
              "does not ask: Let me see",
              "Let me see who it is",
              "."
            ],
            [
              "does not ask: I wonder",
              "I wonder where they are",
              "."
            ]
          ],
          note: "\"I wonder\" means \"I would like to know\"."
        }
      ],
      not: {
        wrong: "Let me check what is the price.",
        right: "Let me check what the price is."
      },
      try: [
        {
          q: "Tell me ___ for dinner.",
          options: [
            "what do you want",
            "what you want"
          ],
          answer: 1,
          why: "After \"Tell me\", use the normal order, with no \"do\"."
        },
        {
          q: "Which one ends with a question mark?",
          options: [
            "Do you know where my shoes are",
            "I wonder where my shoes are",
            "Show me where my shoes are"
          ],
          answer: 0,
          why: "Only \"Do you know\" is a question. The others are a thought and an order."
        },
        {
          q: "I've forgotten what ___.",
          options: [
            "is his name",
            "his name",
            "his name is"
          ],
          answer: 2,
          why: "\"His name\" comes first, and \"is\" goes to the end."
        }
      ]
    },
    {
      name: "What does \"I don't know what to do\" mean?",
      say: [
        "After *what, where, when, how* and *who*, you can use *to* + the verb. It means \"I should\" or \"I can\". It is short, and very common in speech. Do not use it after \"why\" or \"if\"."
      ],
      tables: [
        {
          cols: [
            "Short",
            "It means"
          ],
          rows: [
            [
              "I don't know what *to wear*.",
              "what I should wear"
            ],
            [
              "Can you show me how *to use* this?",
              "how I can use this"
            ],
            [
              "I'm not sure where *to get* off.",
              "where I should get off"
            ],
            [
              "Ask him when *to come*.",
              "when you should come"
            ],
            [
              "We can't decide who *to invite*.",
              "who we should invite"
            ],
            [
              "I don't know whether *to go*.",
              "if I should go or not"
            ]
          ]
        }
      ],
      not: {
        wrong: "I don't know how cook fish.",
        right: "I don't know how to cook fish."
      },
      try: [
        {
          q: "Do you know how ___ a tie?",
          options: [
            "tie",
            "to tie",
            "tying"
          ],
          answer: 1,
          why: "After \"how\" comes \"to\" and the plain verb."
        },
        {
          q: "Which word can come before \"to go\"?",
          options: [
            "where",
            "why",
            "if"
          ],
          answer: 0,
          why: "We say \"where to go\". After \"why\" and \"if\", use a full sentence."
        },
        {
          q: "\"I don't know what to say.\" It means:",
          options: [
            "I did not hear you.",
            "I don't know what I said.",
            "I don't know what I should say."
          ],
          answer: 2,
          why: "\"To say\" here means \"I should say\"."
        }
      ]
    },
    {
      name: "Where do you think it is?",
      say: [
        "To ask for an opinion, put the question word *first*, then *do you think*, and then the normal order. \"Do you think\" is already the question, so nothing else moves."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "do you think",
            "Normal order"
          ],
          rows: [
            [
              "Where",
              "*do you think*",
              "he is?"
            ],
            [
              "How old",
              "*do you think*",
              "she is?"
            ],
            [
              "What",
              "*do you think*",
              "this means?"
            ],
            [
              "When",
              "*do you think*",
              "they will arrive?"
            ],
            [
              "Why",
              "*do you think*",
              "he left?"
            ],
            [
              "Who",
              "*do you think*",
              "will win?"
            ]
          ],
          note: "Only a yes or a no? Then start with \"Do you think\": \"Do you think it will rain?\""
        }
      ],
      not: {
        wrong: "How old do you think is he?",
        right: "How old do you think he is?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Do you think where my keys are?",
            "Where do you think my keys are?",
            "Where do you think are my keys?"
          ],
          answer: 1,
          why: "The question word goes to the front, and after \"do you think\" the keys come first."
        },
        {
          q: "What do you think ___ for her birthday?",
          options: [
            "she wants",
            "does she want"
          ],
          answer: 0,
          why: "\"Do you think\" is already the question, so there is no \"does\"."
        },
        {
          q: "You want to know if your friend expects rain. Say:",
          options: [
            "What do you think it will rain?",
            "Will you think it rains?",
            "Do you think it will rain?"
          ],
          answer: 2,
          why: "The answer is a yes or a no, so no question word is needed."
        }
      ]
    },
    {
      name: "How do I ask very politely?",
      say: [
        "For a big favour, or a private question, use *I was wondering if you could*, *Would you mind telling me* or *May I ask*. \"I was wondering\" sounds past, but it is about now. It takes *if* and the normal order."
      ],
      tables: [
        {
          cols: [
            "When",
            "Say"
          ],
          rows: [
            [
              "A favour",
              "*I was wondering if* you *could* help me."
            ],
            [
              "Permission",
              "*I was wondering if* I *could* leave early."
            ],
            [
              "A private question",
              "*Would you mind telling me* how much you paid?"
            ],
            [
              "On the phone",
              "*May I ask* who's calling?"
            ],
            [
              "In a letter or an email",
              "*I'd like to know* if the room is free."
            ]
          ]
        },
        {
          title: "\"May I know what is your good name?\" What is wrong here?",
          cols: [
            "The part",
            "Is it a mistake?",
            "Say"
          ],
          rows: [
            [
              "what is your name",
              "*Yes.* The order is wrong after \"May I know\".",
              "what your name *is*"
            ],
            [
              "good name",
              "No. It is a polite Indian phrase, but people abroad do not use it.",
              "name"
            ],
            [
              "May I know",
              "No. It is correct, only more formal.",
              "*May I ask*, or *May I know*"
            ]
          ]
        }
      ],
      not: {
        wrong: "I was wondering can you help me.",
        right: "I was wondering if you could help me."
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "I was wondering ___ borrow your ladder.",
          options: [
            "could I",
            "if I could",
            "if could I"
          ],
          answer: 1,
          why: "After \"I was wondering\" comes \"if\", and then the normal order: I could."
        },
        {
          q: "May I ask where ___?",
          options: [
            "you are from",
            "are you from"
          ],
          answer: 0,
          why: "The soft start is already the question, so \"you\" comes before \"are\"."
        },
        {
          q: "A neighbour says today: \"I was wondering if you were free on Sunday.\" What is this about?",
          options: [
            "A Sunday in the past",
            "This coming Sunday"
          ],
          answer: 1,
          why: "The past form only makes it softer. The neighbour is asking about a plan for this Sunday."
        }
      ]
    }
  ],
  daily: [
    {
      name: "In the street",
      ex: [
        "Could you tell me where the station is?",
        "Do you know which bus goes to the zoo?",
        "Do you know how far it is?",
        "Can you show me how to get there?"
      ]
    },
    {
      name: "Shops and phone calls",
      ex: [
        "Can you tell me how much this is?",
        "Do you know if you have it in blue?",
        "May I ask who's calling?",
        "I'd like to know if the flat is still free."
      ]
    },
    {
      name: "At home",
      ex: [
        "I don't know where my glasses are.",
        "Ask her if she wants tea.",
        "I can't remember what he said.",
        "What do you think we should cook?"
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm not sure who has the key.",
        "Let me check when he's free.",
        "Could you tell me what the plan is?",
        "I was wondering if you had a minute."
      ]
    }
  ],
  talk: {
    title: "A short talk: at a hospital desk",
    lines: [
      [
        "Farida",
        "Excuse me. *Could you tell me where* Ward 5 *is*?"
      ],
      [
        "Staff",
        "Second floor. *May I ask who* you'*re* visiting?"
      ],
      [
        "Farida",
        "My uncle, Mr Pillai. *Do you know if* he'*s had* his scan?"
      ],
      [
        "Staff",
        "*Let me check*. Yes, this morning."
      ],
      [
        "Farida",
        "Good. *Can you tell me what* the doctor *said*?"
      ],
      [
        "Staff",
        "*I'm not sure what* she *told* the family. She comes at four."
      ],
      [
        "Farida",
        "I see. *Do you know where* I *can* get a coffee?"
      ],
      [
        "Staff",
        "There's a canteen downstairs. *Let me show you how to* get there."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Asking a client, a senior or a stranger",
        r: "An indirect question is softer than a direct one. With a teammate, a direct question is fine and quicker.",
        ex: [
          "To a teammate: Where is the API spec?",
          "To a senior: Do you know where the API spec is?",
          "To a client: Could you tell me where the API spec is?"
        ]
      },
      {
        name: "Saying what you do not know",
        r: "After \"I am not sure\" or \"I have no idea\", the question turns into a statement.",
        ex: [
          "I am not sure why the build failed.",
          "I have no idea who changed the config."
        ]
      },
      {
        name: "Saying what you will find out",
        r: "After \"Let me check\" or \"I will find out\", the same statement order follows.",
        ex: [
          "Let me check what the status is.",
          "I will find out when the vendor can deliver."
        ]
      },
      {
        name: "Asking someone to tell you or update you",
        r: "After \"Tell me\" or \"Let me know\", use statement order and a full stop.",
        ex: [
          "Please let me know when you are free.",
          "Tell me what you need.",
          "Let me know whether the fix works."
        ]
      },
      {
        name: "Asking for an opinion or a guess",
        r: "Put \"do you think\" after the question word, then a statement.",
        ex: [
          "Where do you think the bug is?",
          "How long do you think it will take?"
        ]
      },
      {
        name: "A choice you still have to make",
        r: "Use a question word, or \"whether\", with \"to\" and a plain verb.",
        ex: [
          "I do not know who to ask.",
          "We must decide whether to roll back."
        ]
      },
      {
        name: "Asking a favour very politely",
        r: "Say \"I was wondering if you could\". It ends with a full stop.",
        ex: [
          "I was wondering if you could review my PR."
        ]
      }
    ],
    words: "Could you tell me, Do you know, Can you check, I am not sure, I wonder, Let me check, Let me know, It depends on.",
    no: [
      {
        name: "A quick question to a teammate",
        ex: "Where is the API spec?",
        t: "ask"
      },
      {
        name: "\"when\" for the moment something happens",
        ex: "Call me when the build finishes.",
        t: "time-clauses"
      },
      {
        name: "\"if\" for a condition",
        ex: "If the test fails, I will roll back.",
        t: "if"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      what: "the opener",
      ask: "question word or if",
      small: "helper",
      who: "subject",
      verb: "verb"
    },
    frames: [
      {
        tab: "Direct",
        blocks: [
          [
            "ask",
            "where"
          ],
          [
            "small",
            "is"
          ],
          [
            "who",
            "the file"
          ]
        ],
        end: "?",
        say: "Where is the file?",
        note: "A question on its own: \"is\" comes before the subject."
      },
      {
        tab: "Inside",
        blocks: [
          [
            "what",
            "could you tell me"
          ],
          [
            "ask",
            "where"
          ],
          [
            "who",
            "the file"
          ],
          [
            "small",
            "is"
          ]
        ],
        end: "?",
        say: "Could you tell me where the file is?",
        note: "After an opener, the subject comes first and \"is\" slides behind it. The opener is the only question form."
      },
      {
        tab: "With does",
        blocks: [
          [
            "ask",
            "what"
          ],
          [
            "small",
            "does"
          ],
          [
            "who",
            "it"
          ],
          [
            "verb",
            "return"
          ]
        ],
        end: "?",
        say: "What does it return?",
        note: "A direct question with \"does\". The verb is plain: return."
      },
      {
        tab: "No does",
        blocks: [
          [
            "what",
            "do you know"
          ],
          [
            "ask",
            "what"
          ],
          [
            "who",
            "it"
          ],
          [
            "verb",
            "returns"
          ]
        ],
        end: "?",
        say: "Do you know what it returns?",
        note: "\"does\" disappears inside the sentence, and its -s moves back to the verb: returns."
      },
      {
        tab: "Yes or no",
        blocks: [
          [
            "what",
            "do you know"
          ],
          [
            "ask",
            "if"
          ],
          [
            "who",
            "the build"
          ],
          [
            "verb",
            "passed"
          ]
        ],
        end: "?",
        say: "Do you know if the build passed?",
        note: "A yes-or-no question has no question word, so \"if\" opens it. \"did\" goes, and \"passed\" shows the past."
      }
    ]
  },
  form: [
    [
      "question word + be",
      "opener + question word + subject + be",
      "Could you tell me where the file is?"
    ],
    [
      "a question with do or does",
      "\"do\" goes; the verb takes its -s back",
      "Do you know what this function returns?"
    ],
    [
      "a question with did",
      "\"did\" goes; the verb takes its past form",
      "I am not sure why the build failed."
    ],
    [
      "with will, can, should, have",
      "subject first, then the helper",
      "Can you check when the cache will expire?"
    ],
    [
      "a yes-or-no question",
      "if / whether + subject + verb",
      "Do you know if the role is open?"
    ],
    [
      "who or what is the subject",
      "nothing moves",
      "Do you know who owns this service?"
    ],
    [
      "question word + to",
      "when the choice is yours",
      "I do not know who to ask."
    ],
    [
      "with \"do you think\"",
      "question word + do you think + subject + verb",
      "Where do you think the bug is?"
    ],
    [
      "the opener is a question",
      "ends with a question mark",
      "Could you tell me where it is?"
    ],
    [
      "the opener is a statement or a request",
      "ends with a full stop",
      "I wonder where it is. Let me know when you are free."
    ]
  ],
  rules: [
    {
      r: "Use \"whether\", not \"if\", after a word such as on or about, before \"to\", and right before \"or not\". In casual speech you may also hear \"if\" after \"on\".",
      ex: [
        "It depends on whether he agrees.",
        "I can't decide whether to sell the car.",
        "Tell me whether or not you can come.",
        "Tell me if you can come or not."
      ],
      more: true
    },
    {
      r: "When you ask for a time, \"when\" may take \"will\". When you mean \"at that moment\", it takes the present.",
      ex: [
        "Do you know when the train will arrive? (I want the time.)",
        "Call me when the train arrives. (at that moment)"
      ],
      not: "Call me when the train will arrive.",
      more: true
    },
    {
      r: "Often you can name the thing instead of \"what it is\". It is shorter.",
      ex: [
        "Do you know her address?",
        "Could you tell me the price?",
        "May I ask the reason?"
      ],
      more: true
    },
    {
      r: "When the start is in the past, the verb inside usually goes one step back too.",
      ex: [
        "She asked where the bathroom was.",
        "I wanted to know if he had eaten.",
        "I wasn't sure what it meant."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "A short form cannot end the sentence. Say \"is\" and \"are\" in full at the end, but keep the stress on the word before.",
      ex: [
        "Do you know where the FILE is?",
        "I am not sure who the OWNers are.",
        "Tell me what it IS."
      ]
    },
    {
      r: "Say the opener quickly and lightly. \"Do you know\" sounds like \"juh-NOH\", and \"Could you tell me\" like \"kuhd-yuh TEL-mee\".",
      ex: [
        "Do you know where the logs are?",
        "Could you tell me who owns this?"
      ]
    },
    {
      r: "Do not pause before the question word. A pause there makes the rest sound like a new, direct question.",
      ex: [
        "Could you tell me where the file is? (one breath)",
        "Let me check what the status is. (one breath)"
      ]
    },
    {
      r: "After a question opener, the voice rises gently at the end. After a statement opener, it falls.",
      ex: [
        "Could you tell me where the FILE is? (up)",
        "I wonder where the FILE is. (down)"
      ]
    },
    {
      r: "\"whether\" sounds the same as \"weather\": \"WEDH-uh\".",
      ex: [
        "I am not sure whether it works.",
        "It depends on whether we get access."
      ]
    }
  ],
  traps: [
    {
      wrong: "Can you tell me where is the ticket counter?",
      right: "Can you tell me where the ticket counter is?",
      note: "Inside another sentence, the thing comes first, then \"is\". Question order here is a common habit in India. (Step 2)",
      habit: true
    },
    {
      wrong: "Do you know what does she do?",
      right: "Do you know what she does?",
      note: "\"Do you know\" is already the question. \"Does\" disappears, and the verb takes its ending. (Step 3)"
    },
    {
      wrong: "I don't know why did he go.",
      right: "I don't know why he went.",
      note: "\"Did\" disappears, and the verb takes its past form: went. (Step 3)"
    },
    {
      wrong: "Do you know is she coming?",
      right: "Do you know if she is coming?",
      note: "A yes or no question needs \"if\" to join it. (Step 4)"
    },
    {
      wrong: "Let me ask what is the problem.",
      right: "Let me ask what the problem is.",
      note: "The rule is the same after a start that does not ask: Let me ask, Tell me, I'm not sure. (Step 6)",
      habit: true
    },
    {
      wrong: "What time do you think does the film start?",
      right: "What time do you think the film starts?",
      note: "\"Do you think\" is already the question. After it, \"does\" goes away and the normal order comes back. (Step 8)"
    },
    {
      wrong: "I don't know how use this machine.",
      right: "I don't know how to use this machine.",
      note: "After \"how\" you need \"to\" before the verb. (Step 7)"
    },
    {
      wrong: "I was wondering can I leave early.",
      right: "I was wondering if I could leave early.",
      note: "After \"I was wondering\" comes \"if\" and the normal order. \"Could\" is softer than \"can\". (Step 9)"
    },
    {
      wrong: "May I know what is your good name?",
      right: "May I know what your name is?",
      note: "The mistake is only the order: \"is\" goes to the end. \"Good name\" is a polite Indian phrase, not bad grammar, but people abroad say just \"name\". (Step 9)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "A woman at the station asks: \"Do you know where the ticket office is?\" What does she want from you?",
      options: [
        "the place where the office is",
        "only a yes or a no",
        "a test of your memory"
      ],
      answer: 0,
      why: "The start is only a soft way in. The real question is inside it: where is the office? Answer that, not just \"Yes\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "What is the difference between \"When is the wedding?\" and \"Could you tell me when the wedding is?\"",
      options: [
        "The longer one is softer. It asks for the same fact.",
        "The longer one asks if you are able to speak.",
        "The longer one is about a past wedding."
      ],
      answer: 0,
      why: "Both ask for the date. \"Could you tell me\" makes it softer, and \"is\" moves behind \"the wedding\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "Which sentence ends with a full stop?",
      options: [
        "I wonder why the baby is crying",
        "Do you know why the baby is crying",
        "Can you see why the baby is crying"
      ],
      answer: 0,
      why: "\"I wonder\" tells people your thought. \"Do you know\" and \"Can you see\" ask, so they end with a question mark."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Could you tell me where ___?",
      options: [
        "is the waiting room",
        "the waiting room is",
        "does the waiting room"
      ],
      answer: 1,
      why: "After \"Could you tell me where\", the room comes first and \"is\" follows it."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Do you know how long the journey ___? (take)",
      answers: [
        "takes",
        "will take",
        "took",
        "is taking",
        "has taken",
        "is going to take",
        "would take",
        "might take",
        "should take"
      ],
      why: "Inside the sentence there is no \"does\". The verb carries the -s itself: the journey takes."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Can you tell me where is the nearest hospital?",
      answers: [
        "Can you tell me where the nearest hospital is?",
        "Could you tell me where the nearest hospital is?"
      ],
      why: "After \"Can you tell me where\", the hospital comes before \"is\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Do you know why did the bus stop?",
      answers: [
        "Do you know why the bus stopped?",
        "Do you know why the bus has stopped?",
        "Do you know why the bus had stopped?"
      ],
      why: "\"Did\" disappears inside the sentence, and the verb takes the past form: stopped."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "do",
        "you",
        "know",
        "if",
        "the",
        "doctor",
        "has",
        "arrived"
      ],
      answers: [
        "Do you know if the doctor has arrived?"
      ],
      why: "A yes or no question inside a sentence starts with \"if\". Then comes the normal order: the doctor has arrived.",
      end: "?"
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "I",
        "am",
        "not",
        "sure",
        "the",
        "shop",
        "is",
        "open."
      ],
      gap: 4,
      word: "whether",
      options: [
        "whether",
        "does",
        "is"
      ],
      why: "A yes or no question after \"I am not sure\" needs \"whether\" or \"if\". There is no \"does\" inside."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Do you know who ___ the yellow car outside? (own)",
      answers: [
        "owns"
      ],
      why: "\"Who\" is the person who owns it, so nothing changes and there is no \"does\": who owns."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Let me check what is the time of the last train.",
      answers: [
        "Let me check what the time of the last train is.",
        "Let me check the time of the last train.",
        "Let me check what time the last train is.",
        "Let me check when the last train is.",
        "Let me check what time the last train leaves.",
        "Let me check when the last train leaves."
      ],
      why: "After \"Let me check\", the thing comes first, then \"is\". Or name the thing alone: \"the time of the last train\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "Which line is written correctly?",
      options: [
        "I was wondering if you could look after my dog.",
        "I was wondering could you look after my dog?",
        "I was wondering, can you look after my dog."
      ],
      answer: 0,
      why: "\"I was wondering\" is not a question, so it takes \"if\", the normal order and a full stop."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I was wondering can you pick me up at five.",
      answers: [
        "I was wondering if you could pick me up at five.",
        "I was wondering whether you could pick me up at five.",
        "I was wondering if you can pick me up at five.",
        "I was wondering whether you can pick me up at five.",
        "I was wondering if you would pick me up at five."
      ],
      why: "After \"I was wondering\", use \"if\" or \"whether\" and the normal order: you could pick. \"Could\" is the softer choice."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "I am new in this city, so I do not know where ___ good vegetables. (buy)",
      answers: [
        "to buy",
        "I can buy",
        "I should buy",
        "we can buy",
        "you can buy",
        "I could buy"
      ],
      why: "After a question word, \"to\" and the verb means \"I should\" or \"I can\": where to buy."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "where",
        "do",
        "you",
        "think",
        "the",
        "cat",
        "is"
      ],
      answers: [
        "Where do you think the cat is?"
      ],
      why: "The question word comes first, then \"do you think\", then the normal order: the cat is.",
      end: "?"
    },
    {
      t: "match",
      stage: 2,
      step: 3,
      left: [
        "Where is it?",
        "What does it do?",
        "Why did it stop?",
        "Is it ready?",
        "Who has it?"
      ],
      right: [
        "I am not sure where it is.",
        "I am not sure what it does.",
        "I am not sure why it stopped.",
        "I am not sure if it is ready.",
        "I am not sure who has it."
      ],
      why: "\"Is\" moves back, \"does\" and \"did\" go away, \"if\" comes in, and \"who\" changes nothing."
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "Do you know where the car keys are?",
      why: "You hear \"the car keys\" before \"are\". The start \"Do you know\" is quick and light."
    },
    {
      t: "dictate",
      stage: 3,
      step: 4,
      say: "I'm not sure whether the shop is open.",
      why: "\"Whether\" sounds like \"weather\". After it comes the normal order: the shop is."
    },
    {
      t: "say",
      stage: 2,
      step: 6,
      text: "Could you tell me where the lift is? I wonder where the lift is.",
      why: "Say each sentence in one breath, with no pause before \"where\". Let the voice rise on the question and fall on the other one."
    },
    {
      t: "build",
      stage: 3,
      step: 3,
      start: "When does the course start?",
      why: "When \"could you tell me\" comes in, \"does\" goes out and the -s returns to \"starts\". Everything you add later goes inside the normal order.",
      steps: [
        {
          add: "could you tell me",
          answers: [
            "Could you tell me when the course starts?"
          ],
          bad: [
            "Could you tell me when does the course start?",
            "Could you tell me when the course start?"
          ]
        },
        {
          add: "yoga",
          answers: [
            "Could you tell me when the yoga course starts?"
          ],
          bad: [
            "Could you tell me when does the yoga course start?",
            "Could you tell me when the yoga course start?"
          ]
        },
        {
          add: "for children",
          answers: [
            "Could you tell me when the yoga course for children starts?"
          ],
          bad: [
            "Could you tell me when does the yoga course for children start?",
            "Could you tell me when is the yoga course for children?"
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An email to a client's IT head, whom you have never met. You need to know when the VPN access will be ready. Ask more softly.",
      plain: "When will the VPN access be ready?",
      answers: [
        "Could you tell me when the VPN access will be ready?",
        "Do you know when the VPN access will be ready?",
        "Could you let me know when the VPN access will be ready?",
        "I was wondering when the VPN access will be ready."
      ],
      need: [
        {
          label: "Open softly: \"Could you tell me\", \"Do you know\", \"I was wondering\"",
          any: [
            "could you tell me",
            "could you let me know",
            "can you tell me",
            "do you know",
            "i was wondering",
            "i am wondering",
            "would you mind telling me",
            "i would like to know",
            "please let me know",
            "do you happen to know",
            "may i ask",
            "could i ask",
            "could you please tell me",
            "could you please let me know",
            "can you let me know",
            "do you have any idea",
            "could you confirm",
            "can you confirm",
            "could you please confirm",
            "would you be able to tell me",
            "would you be able to confirm",
            "could you share",
            "let me know",
            "would you know",
            "could you tell us",
            "could you let us know",
            "can you please let me know",
            "can you please tell me",
            "i wanted to ask",
            "i wanted to check",
            "i just wanted to check",
            "could you check",
            "can you check",
            "i'd like to know",
            "would you let me know"
          ]
        },
        {
          label: "Ask about the time: \"when ...\"",
          any: [
            "when",
            "by when",
            "how soon",
            "what date",
            "which date",
            "what time"
          ]
        },
        {
          label: "Name the thing: the VPN access",
          any: [
            "vpn"
          ]
        }
      ],
      avoid: [
        {
          label: "Statement order inside: \"when the VPN access will be ready\", not \"when will the VPN access ...\"",
          any: [
            "when will the vpn",
            "when will vpn",
            "when will we",
            "when will i",
            "when can we",
            "when can i",
            "when is the vpn",
            "when would the vpn",
            "when will my vpn",
            "when will our vpn",
            "when is vpn",
            "when will it",
            "when shall we",
            "when shall i",
            "how soon will",
            "how soon can"
          ]
        }
      ],
      bad: [
        "Could you tell me when will the VPN access be ready?",
        "Do you know when will the VPN access be ready?",
        "Please tell when VPN access will ready."
      ],
      why: "A soft opener, then a statement: the VPN access, then will be ready. The question form is used only once, in the opener.",
      step: 9
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "I am not sure why is the door open. Do you know who does have the key?",
      answers: [
        "I am not sure why the door is open. Do you know who has the key?",
        "I am not sure why the door is open. Do you know who has got the key?"
      ],
      why: "After \"I am not sure why\", the door comes first, then \"is\". \"Who\" is the person who has the key, so there is no \"does\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 1,
      q: "You write to the head of your son's school. Which line is right, and polite enough?",
      options: [
        "Tell me when is the parents' meeting.",
        "Could you tell me when the parents' meeting is?",
        "Could you tell me when is the parents' meeting?"
      ],
      answer: 1,
      why: "\"Could you tell me\" softens the question, and inside it the meeting comes before \"is\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "Where do you think is my passport?",
      answers: [
        "Where do you think my passport is?"
      ],
      why: "\"Do you think\" is already the question. After it comes the normal order: my passport is."
    },
    {
      t: "fill",
      stage: 3,
      q: "We may go to the beach. It depends on ___ it rains or not. (one word, right in careful writing too)",
      answers: [
        "whether"
      ],
      why: "After a word such as \"on\", careful speakers and writers use \"whether\", not \"if\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 0,
      q: "Which sentence is right?",
      options: [
        "Do you know when will the train arrive?",
        "Do you know when the train will arrive?",
        "Call me when the train will arrive."
      ],
      answer: 1,
      why: "When you ask for a time, \"will\" stays, after the train. When you mean \"at that moment\", use the present: \"Call me when the train arrives.\""
    },
    {
      t: "order",
      stage: 3,
      step: 6,
      tiles: [
        "I",
        "would",
        "like",
        "to",
        "know",
        "what",
        "the",
        "monthly",
        "rent",
        "is"
      ],
      answers: [
        "I would like to know what the monthly rent is."
      ],
      why: "\"I would like to know\" does not ask. Inside it: the rent first, then \"is\", and a full stop."
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "May I know what is your phone number?",
      answers: [
        "May I ask what your phone number is?",
        "Could you tell me what your phone number is?",
        "Can you tell me what your phone number is?",
        "May I know what your phone number is?",
        "Could I ask what your phone number is?",
        "Can I ask what your phone number is?",
        "May I have your phone number?",
        "Could I have your phone number?",
        "May I ask your phone number?",
        "May I know your phone number?"
      ],
      why: "Inside, the number comes first, then \"is\". \"May I ask\" is the usual start outside India."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "\"How old is her son?\" \"I don't know how old he ___.\"",
      answers: [
        "is"
      ],
      why: "\"He\" comes first, and \"is\" goes to the end, in full."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Do you know is there a bank near here?",
      answers: [
        "Do you know if there is a bank near here?",
        "Do you know whether there is a bank near here?"
      ],
      why: "A yes or no question needs \"if\", and then the normal order: there is."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Can you ask your brother ___ he wants to come? (yes or no?)",
      answers: [
        "if",
        "whether"
      ],
      why: "Behind it is \"Does he want to come?\", a yes or no question. It joins with \"if\" or \"whether\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "do",
        "you",
        "know",
        "who",
        "left",
        "this",
        "bag",
        "here"
      ],
      answers: [
        "Do you know who left this bag here?"
      ],
      why: "\"Who\" is the person who left it, so nothing changes: who left.",
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I heard a loud noise. Do you know what ___? (happen)",
      answers: [
        "happened",
        "has happened",
        "'s happened",
        "was happening",
        "is happening"
      ],
      why: "\"What\" is the thing that happened, so there is no \"did\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I don't know what I to give her.",
      answers: [
        "I don't know what to give her.",
        "I don't know what I should give her.",
        "I don't know what I can give her.",
        "I don't know what I could give her.",
        "I don't know what I will give her."
      ],
      why: "Use \"to\" + verb alone, or a full sentence with \"I should\". Do not mix them."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "can",
        "you",
        "show",
        "me",
        "how",
        "to",
        "open",
        "this"
      ],
      answers: [
        "Can you show me how to open this?"
      ],
      why: "After \"how\" comes \"to\" and the plain verb.",
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "How much ___ you think this flat costs?",
      answers: [
        "do"
      ],
      why: "\"Do you think\" is the question. After it, the verb keeps its -s: this flat costs."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "What do you think does he want?",
      answers: [
        "What do you think he wants?"
      ],
      why: "\"Do you think\" is already the question, so \"does\" goes away and the -s returns."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "You want to rent a flat. Write a short, polite message to the owner. Ask three things, one of them a yes or no question with \"if\". Add one line with \"I'm not sure\".",
      min: 5,
      checklist: [
        "After each question word, the person or thing comes before the verb",
        "No do, does or did inside",
        "A question mark only where the start of the sentence asks"
      ],
      model: "Hello Mr Nair, I saw your flat online and I like it very much. Could you tell me how much the rent is? I'd also like to know if pets are allowed, because we have an old cat. Do you know when the flat will be free? I'm not sure how far it is from the metro, so please tell me where the nearest station is. Thank you!"
    },
    {
      kind: "speak",
      ask: "You are new on a project. Ask a colleague you do not know well four things, each with a different opener: Could you tell me, Do you know, I was wondering, Can you check. Say each one in one breath.",
      secs: 45,
      checklist: [
        "You did not pause before the question word",
        "The subject came before \"is\", \"are\" or the verb each time",
        "You used \"if\" or \"whether\" for a yes-or-no question"
      ],
      model: "Could you tell me where the design documents are? Do you know who reviews the pull requests for this service? I was wondering if you could add me to the team channel. Can you check whether my access request has been approved?"
    }
  ],
  probe: [
    6,
    7,
    11
  ],
  see: [
    "t:ask",
    "t:said-told",
    "t:requests",
    "t:time-clauses",
    "t:let-make",
    "l:question-frames",
    "u:wr-good-question",
    "u:sp-ask-help",
    "u:sn-tone-rise"
  ],
  advPractice: [
    25,
    26
  ]
};
