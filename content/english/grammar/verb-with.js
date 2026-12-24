// Grammar topic "verb-with". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "verb-with",
  name: "Verbs and adjectives with prepositions",
  title: "discuss it, reply to him, depend on, good at",
  level: "core",
  hook: "Each verb has its own small word, or none: discuss it, call her, reply to him, explain it to me, wait for the bus. Learn the pair, not the word.",
  use: "To put the right small word after a verb, or after words like good and angry. And to know when to put nothing.",
  glance: {
    cols: [
      "After",
      "Use",
      "Example"
    ],
    rows: [
      [
        "discuss, mention, order",
        "nothing",
        "We discussed it."
      ],
      [
        "call, contact, tell, ask",
        "nothing",
        "Call *me*. Tell *her*."
      ],
      [
        "listen, reply, talk, belong",
        "to",
        "Reply *to* him."
      ],
      [
        "explain, suggest, say",
        "the thing, then to",
        "Explain it *to* me."
      ],
      [
        "wait, look, ask, pay",
        "for",
        "Wait *for* me."
      ],
      [
        "depend, spend",
        "on",
        "It depends *on* you."
      ],
      [
        "good, bad",
        "at",
        "good *at* cooking"
      ],
      [
        "A verb after the small word",
        "-ing",
        "Thanks for com*ing*."
      ]
    ]
  },
  steps: [
    {
      name: "Do I say discuss, or discuss about?",
      say: [
        "After *discuss*, *mention*, *order*, *request* and *join*, say the thing at once. They need no small word. Other verbs with the same meaning may need one."
      ],
      tables: [
        {
          cols: [
            "Nothing after it",
            "Same idea, with a small word"
          ],
          rows: [
            [
              "We *discussed* the wedding.",
              "We *talked about* the wedding."
            ],
            [
              "She *mentioned* your name.",
              "She *talked about* you."
            ],
            [
              "I *requested* a window seat.",
              "I *asked for* a window seat."
            ],
            [
              "He *answered* my message.",
              "He *replied to* my message."
            ],
            [
              "She *married* a pilot.",
              "She *got married to* a pilot."
            ],
            [
              "We *ordered* two dosas.",
              "We *asked for* two dosas."
            ]
          ]
        }
      ],
      not: {
        wrong: "Let's discuss about the holiday.",
        right: "Let's discuss the holiday."
      },
      try: [
        {
          q: "We need to ___ the school fees.",
          options: [
            "discuss about",
            "discuss",
            "talk"
          ],
          answer: 1,
          why: "\"Discuss\" already means \"talk about\", so nothing comes after it."
        },
        {
          q: "He never mentioned ___ his accident.",
          options: [
            "about",
            "(nothing)"
          ],
          answer: 1,
          why: "You mention a thing directly: mentioned his accident."
        },
        {
          q: "Shall we ___ a pizza?",
          options: [
            "order",
            "order for"
          ],
          answer: 0,
          why: "\"Order\" takes the thing directly."
        }
      ]
    },
    {
      name: "Do I say call me, or call to me?",
      say: [
        "After *call*, *contact*, *email*, *message*, *tell* and *ask*, say the person at once. There is no \"to\". With *say* there is: she said to me."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Example"
          ],
          rows: [
            [
              "call, phone",
              "I *called my mother* last night."
            ],
            [
              "message, email, contact",
              "*Message me* when you land."
            ],
            [
              "tell",
              "She *told me* the truth."
            ],
            [
              "ask",
              "*Ask the driver* to stop."
            ],
            [
              "thank",
              "I *thanked the nurse*."
            ],
            [
              "remind",
              "*Remind me* to buy milk."
            ]
          ]
        },
        {
          title: "The noun is different",
          cols: [
            "Verb",
            "Noun"
          ],
          rows: [
            [
              "I *emailed* her.",
              "I sent an email *to* her."
            ],
            [
              "I *called* him.",
              "I made a call *to* him."
            ]
          ]
        }
      ],
      not: {
        wrong: "She told to me that the shop was closed.",
        right: "She told me that the shop was closed."
      },
      to: [
        "said-told"
      ],
      try: [
        {
          q: "Please ___ this number for a booking.",
          options: [
            "contact",
            "contact to"
          ],
          answer: 0,
          why: "\"Contact\" takes the person or the number directly."
        },
        {
          q: "My brother ___ me that he was tired.",
          options: [
            "said",
            "told to",
            "told"
          ],
          answer: 2,
          why: "\"Tell\" takes the person directly. \"Said\" would need \"to me\"."
        },
        {
          q: "Did you ask ___ the price?",
          options: [
            "to him",
            "him"
          ],
          answer: 1,
          why: "\"Ask\" takes the person directly: ask him."
        }
      ]
    },
    {
      name: "Which verbs need to?",
      say: [
        "*Listen*, *reply*, *talk*, *speak* and *belong* need *to* before the person or the thing. If you leave the person out, leave out \"to\" as well: \"Please reply today.\""
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Example"
          ],
          rows: [
            [
              "listen to",
              "*Listen to* this song."
            ],
            [
              "reply to",
              "She *replied to* my message."
            ],
            [
              "talk to, speak to",
              "Can I *speak to* the doctor?"
            ],
            [
              "write to",
              "He *writes to* his grandmother."
            ],
            [
              "belong to",
              "This bag *belongs to* me."
            ],
            [
              "happen to",
              "What *happened to* your arm?"
            ]
          ],
          note: "\"Talk with\" and \"speak with\" are right too. In India, \"revert\" often means reply. Elsewhere it means go back to how it was, so say \"reply\"."
        }
      ],
      not: {
        wrong: "Please reply me today.",
        right: "Please reply to me today."
      },
      try: [
        {
          q: "Why don't you listen ___ your parents?",
          options: [
            "(nothing)",
            "to",
            "at"
          ],
          answer: 1,
          why: "\"Listen\" always needs \"to\" before a person or a sound."
        },
        {
          q: "Whose scooter is this? It ___ my neighbour.",
          options: [
            "belongs",
            "belongs to",
            "is belonging to"
          ],
          answer: 1,
          why: "\"Belong\" needs \"to\" before the owner, and it takes no -ing."
        },
        {
          q: "He did not reply ___.",
          options: [
            "me",
            "to me"
          ],
          answer: 1,
          why: "\"Reply\" needs \"to\" before the person."
        }
      ]
    },
    {
      name: "Do I say explain me, or explain it to me?",
      say: [
        "After *explain*, *say*, *suggest*, *describe* and *mention*, the thing comes first. The person comes later, with *to*. *Tell*, *show*, *give* and *send* can take the person at once."
      ],
      tables: [
        {
          cols: [
            "The thing first, then to",
            "The person at once"
          ],
          rows: [
            [
              "*Explain* the rules *to me*.",
              "*Tell me* the rules."
            ],
            [
              "She *described* the house *to us*.",
              "She *showed us* the house."
            ],
            [
              "He *suggested* a hotel *to me*.",
              "He *gave me* a name."
            ],
            [
              "Don't *say* that *to him*.",
              "Don't *tell him* that."
            ]
          ],
          note: "Before how, what or why, \"to me\" comes earlier: \"Explain to me how it works.\""
        }
      ],
      not: {
        wrong: "Can you explain me this bill?",
        right: "Can you explain this bill to me?"
      },
      to: [
        "let-make"
      ],
      try: [
        {
          q: "Can you ___?",
          options: [
            "explain me the way",
            "explain the way to me",
            "explain to the way me"
          ],
          answer: 1,
          why: "The thing comes first, then \"to\" and the person."
        },
        {
          q: "Could you suggest ___?",
          options: [
            "a good doctor to me",
            "me a good doctor"
          ],
          answer: 0,
          why: "\"Suggest\" works like \"explain\": the thing, then \"to me\". \"Suggest a good doctor\" is enough too."
        },
        {
          q: "Please ___ your address.",
          options: [
            "say me",
            "tell me",
            "tell to me"
          ],
          answer: 1,
          why: "\"Tell\" takes the person at once."
        }
      ]
    },
    {
      name: "Which verbs need for?",
      say: [
        "*Wait*, *look*, *ask*, *pay*, *apply* and *search* need *for* before the thing you want. *Thank* and *sorry* need *for* before the reason."
      ],
      tables: [
        {
          cols: [
            "Pair",
            "Example"
          ],
          rows: [
            [
              "wait for",
              "I'm *waiting for* the lift."
            ],
            [
              "look for",
              "I'm *looking for* my glasses."
            ],
            [
              "ask for",
              "He *asked for* some water."
            ],
            [
              "pay for",
              "Who *paid for* the tickets?"
            ],
            [
              "apply for",
              "She *applied for* a visa."
            ],
            [
              "thank someone for",
              "*Thank* you *for* the flowers."
            ],
            [
              "sorry for, apologise for",
              "I *apologised for* the noise."
            ]
          ],
          note: "You pay a person or a bill, but you pay for the thing you buy: \"I paid the driver\", \"I paid for lunch\". Before a thing, \"sorry about\" is right too: \"Sorry about the mess.\""
        }
      ],
      not: {
        wrong: "I am waiting my cousin.",
        right: "I am waiting for my cousin."
      },
      try: [
        {
          q: "I'm looking ___ a gift for my niece.",
          options: [
            "for",
            "(nothing)",
            "to"
          ],
          answer: 0,
          why: "\"Look for\" means try to find."
        },
        {
          q: "We asked ___ the menu.",
          options: [
            "the waiter",
            "for"
          ],
          answer: 1,
          why: "You want the menu, so ask for it. To name the person too: ask the waiter for the menu."
        },
        {
          q: "Let me ___ the coffee.",
          options: [
            "pay",
            "pay for"
          ],
          answer: 1,
          why: "Coffee is the thing you buy: pay for it."
        }
      ]
    },
    {
      name: "Which verbs need on, with, about or of?",
      say: [
        "These pairs have no rule, so learn each one with a short sentence. *Depend* takes *on*, or *upon* in formal English. *Agree* takes *with* before a person."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Verbs",
            "Example"
          ],
          rows: [
            [
              "*on*",
              "depend, spend, work",
              "It *depends on* the weather. He *spends* a lot *on* clothes."
            ],
            [
              "*with*",
              "agree, help, deal",
              "I *agree with* you. *Help* me *with* this box."
            ],
            [
              "*about*",
              "talk, think, worry, complain",
              "Don't *worry about* the money."
            ],
            [
              "*of*",
              "take care, dream, remind",
              "*Take care of* your mother."
            ],
            [
              "*in*",
              "believe",
              "Do you *believe in* luck?"
            ]
          ],
          note: "\"Agree\" is a verb, so never say \"I am agree\"."
        }
      ],
      not: {
        wrong: "It depends of the price.",
        right: "It depends on the price."
      },
      try: [
        {
          q: "Can you help me ___ these bags?",
          options: [
            "with",
            "of",
            "on"
          ],
          answer: 0,
          why: "You help a person with a thing."
        },
        {
          q: "I ___ you.",
          options: [
            "am agree with",
            "agree to",
            "agree with"
          ],
          answer: 2,
          why: "\"Agree\" is a verb, so no \"am\", and a person takes \"with\"."
        },
        {
          q: "We spent a lot ___ the wedding.",
          options: [
            "in",
            "on"
          ],
          answer: 1,
          why: "Money and time are spent on something."
        }
      ]
    },
    {
      name: "Look at, look for or look after?",
      say: [
        "With some verbs, the small word changes the meaning. Choose it by what you want to say."
      ],
      tables: [
        {
          title: "look",
          cols: [
            "Say",
            "It means",
            "Example"
          ],
          rows: [
            [
              "look *at*",
              "turn your eyes to",
              "*Look at* the moon."
            ],
            [
              "look *for*",
              "try to find",
              "I'm *looking for* a flat."
            ],
            [
              "look *after*",
              "take care of",
              "She *looks after* her father."
            ],
            [
              "look *into*",
              "find out the facts",
              "The bank will *look into* it."
            ]
          ]
        },
        {
          title: "Three more",
          cols: [
            "One meaning",
            "Another meaning"
          ],
          rows: [
            [
              "ask *for* help: you want it",
              "ask *about* the price: you want to know"
            ],
            [
              "hear *from* Asha: she called or wrote",
              "hear *about* Asha: someone told you"
            ],
            [
              "shout *to* him: he is far away",
              "shout *at* him: you are angry"
            ]
          ]
        }
      ],
      not: {
        wrong: "I am looking at my keys, but I cannot find them.",
        right: "I am looking for my keys, but I cannot find them."
      },
      to: [
        "phrasal"
      ],
      try: [
        {
          q: "My neighbour ___ our cat when we travel.",
          options: [
            "looks after",
            "looks for",
            "looks at"
          ],
          answer: 0,
          why: "Taking care of a person or an animal is \"look after\"."
        },
        {
          q: "Have you heard ___ your son? Has he called?",
          options: [
            "about",
            "from"
          ],
          answer: 1,
          why: "He called or wrote himself, so you hear from him."
        },
        {
          q: "\"___ this photo!\"",
          options: [
            "Look after",
            "Look for",
            "Look at"
          ],
          answer: 2,
          why: "You want someone to turn their eyes to it."
        }
      ]
    },
    {
      name: "Do I say good at or good in?",
      say: [
        "Words like *good*, *angry* and *afraid* also have a fixed partner. A skill takes *at*. A person you are angry with takes *with*."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Partner",
            "Example"
          ],
          rows: [
            [
              "good, bad",
              "*at*",
              "She is *good at* maths."
            ],
            [
              "angry, happy",
              "*with* a person",
              "Are you *angry with* me?"
            ],
            [
              "worried, excited",
              "*about*",
              "I'm *worried about* my exam."
            ],
            [
              "afraid, tired, proud, full",
              "*of*",
              "He is *afraid of* dogs."
            ],
            [
              "interested",
              "*in*",
              "I'm *interested in* music."
            ],
            [
              "married, similar",
              "*to*",
              "He is *married to* a singer."
            ],
            [
              "different",
              "*from*",
              "This one is *different from* mine."
            ],
            [
              "ready, famous, responsible",
              "*for*",
              "Agra is *famous for* the Taj."
            ]
          ],
          note: "\"Angry at\" a person is right too. British speakers also say \"different to\", and Americans \"different than\"."
        }
      ],
      not: {
        wrong: "My son is good in cricket.",
        right: "My son is good at cricket."
      },
      try: [
        {
          q: "My wife is angry ___ me.",
          options: [
            "on",
            "with",
            "for"
          ],
          answer: 1,
          why: "Say \"angry with\" a person. \"Angry at\" is also heard."
        },
        {
          q: "I am afraid ___ heights.",
          options: [
            "of",
            "from"
          ],
          answer: 0,
          why: "\"Afraid\" takes \"of\"."
        },
        {
          q: "She is married ___ my cousin.",
          options: [
            "with",
            "to"
          ],
          answer: 1,
          why: "\"Married\" takes \"to\" before the husband or wife."
        }
      ]
    },
    {
      name: "What if a verb comes after it?",
      say: [
        "After words like *at*, *in*, *for*, *of* and *about*, a verb takes *-ing*."
      ],
      tables: [
        {
          cols: [
            "Pair",
            "Then a verb with -ing"
          ],
          rows: [
            [
              "good at",
              "She is *good at* sing*ing*."
            ],
            [
              "interested in",
              "I'm *interested in* learn*ing* to swim."
            ],
            [
              "thank you for",
              "*Thank you for* com*ing*."
            ],
            [
              "tired of",
              "I'm *tired of* wait*ing*."
            ],
            [
              "think about, think of",
              "We're *thinking about* mov*ing* house."
            ],
            [
              "succeed in",
              "He *succeeded in* find*ing* a flat."
            ]
          ]
        }
      ],
      not: {
        wrong: "Thank you for help me.",
        right: "Thank you for helping me."
      },
      to: [
        "ing-to"
      ],
      try: [
        {
          q: "Sorry for ___ late.",
          options: [
            "be",
            "being",
            "to be"
          ],
          answer: 1,
          why: "After \"for\", a verb takes -ing: being."
        },
        {
          q: "He is not interested ___ a new car.",
          options: [
            "in buying",
            "to buying",
            "in buy"
          ],
          answer: 0,
          why: "\"Interested\" takes \"in\", and then the verb takes -ing."
        },
        {
          q: "How about ___ a walk?",
          options: [
            "to take",
            "taking"
          ],
          answer: 1,
          why: "\"About\" is followed by -ing."
        }
      ]
    },
    {
      name: "Where does the small word go in a question?",
      say: [
        "It stays with its verb, so it often comes at the *end* of the question. Do not drop it."
      ],
      tables: [
        {
          cols: [
            "The sentence",
            "The question"
          ],
          rows: [
            [
              "I'm waiting *for* the bus.",
              "What are you *waiting for*?"
            ],
            [
              "She is talking *to* Rohit.",
              "Who is she *talking to*?"
            ],
            [
              "It depends *on* the rain.",
              "What does it *depend on*?"
            ],
            [
              "He is afraid *of* spiders.",
              "What is he *afraid of*?"
            ],
            [
              "I'm looking *at* that bird.",
              "What are you *looking at*?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Who are you waiting?",
        right: "Who are you waiting for?"
      },
      to: [
        "ask"
      ],
      try: [
        {
          q: "\"What are you looking ___?\" \"My other shoe.\"",
          options: [
            "for",
            "(nothing)"
          ],
          answer: 0,
          why: "You look for a lost shoe, and the question keeps \"for\" at the end."
        },
        {
          q: "Which question is right?",
          options: [
            "Who you are talking to?",
            "Who are you talking?",
            "Who are you talking to?"
          ],
          answer: 2,
          why: "\"Are\" comes before \"you\", and \"to\" stays at the end."
        },
        {
          q: "Who does this umbrella belong ___?",
          options: [
            "of",
            "to"
          ],
          answer: 1,
          why: "The pair is \"belong to\", also in a question."
        }
      ]
    }
  ],
  daily: [
    {
      name: "On the phone",
      ex: [
        "Could I speak to Mrs Nair, please?",
        "Thanks for calling back.",
        "Can you ask him to call me?",
        "I'll message you the address."
      ]
    },
    {
      name: "At home",
      ex: [
        "Listen to me for a minute.",
        "Who's looking after the kids?",
        "Can you help me with dinner?",
        "Don't worry about the dishes."
      ]
    },
    {
      name: "Shops and the doctor",
      ex: [
        "I'm looking for a white shirt.",
        "Can I pay for these here?",
        "I'd like to ask about the price.",
        "Can you explain this bill to me?"
      ]
    },
    {
      name: "At work",
      ex: [
        "It depends on the client.",
        "I'll reply to him today.",
        "Can we discuss it tomorrow?",
        "I'm still waiting for an answer."
      ]
    }
  ],
  talk: {
    title: "A short talk: planning a trip",
    lines: [
      [
        "Ritu",
        "What are you *looking at*?"
      ],
      [
        "Imran",
        "Hotels in Munnar. I'm *looking for* a cheap one."
      ],
      [
        "Ritu",
        "Did you *ask* your sister? She's *good at* finding deals."
      ],
      [
        "Imran",
        "I *messaged* her, but she hasn't *replied to* me."
      ],
      [
        "Ritu",
        "Then *call* her. And who's going to *look after* the dog?"
      ],
      [
        "Imran",
        "It *depends on* my neighbour. I'll *talk to* him tonight."
      ],
      [
        "Ritu",
        "Good. Let's *discuss* the dates after dinner."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Asking for a reply or an update",
        r: "You reply to a person, wait for a reply and ask for an update. \"Contact\", \"call\" and \"email\" take the person directly.",
        ex: [
          "Please reply to me by Friday.",
          "I am waiting for your reply.",
          "Please contact the support team."
        ]
      },
      {
        name: "Explaining or reporting to someone",
        r: "You tell a person, but you explain, describe or report a thing to a person.",
        ex: [
          "I told Rohan about the delay.",
          "Please explain the steps to me.",
          "She reported the bug to the vendor."
        ]
      },
      {
        name: "Raising a topic in a meeting",
        r: "\"Discuss\" and \"mention\" take the topic directly. You talk about it, agree with a person and comment on a plan.",
        ex: [
          "We discussed the design.",
          "She mentioned the delay.",
          "I agree with Priya."
        ]
      },
      {
        name: "Saying who owns what",
        r: "Ownership and blockers come as pairs: responsible for, work on, deal with, depend on, belong to.",
        ex: [
          "I am working on the login bug.",
          "Who deals with access requests?",
          "It depends on the test results.",
          "She is responsible for the release."
        ]
      },
      {
        name: "Describing your skills in an interview",
        r: "An adjective keeps its own preposition: good at, familiar with, interested in. A verb after it takes -ing.",
        ex: [
          "She is good at debugging.",
          "I am not familiar with this module.",
          "I am interested in learning Go."
        ]
      }
    ],
    no: [
      {
        name: "The noun, not the verb",
        ex: "We had a discussion about the budget.",
        t: "noun-with"
      },
      {
        name: "Two words that make a new verb",
        ex: "I will look into the timeout.",
        t: "phrasal"
      },
      {
        name: "Where something is, or where it goes",
        ex: "The link is in the channel.",
        t: "place"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "subject",
      verb: "verb",
      what: "thing",
      small: "preposition",
      when: "person"
    },
    frames: [
      {
        tab: "discuss",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "discussed"
          ],
          [
            "what",
            "the plan"
          ]
        ],
        end: ".",
        say: "We discussed the plan.",
        note: "The thing comes straight after \"discuss\". Many say \"discussed about the plan\"."
      },
      {
        tab: "talk",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "talked"
          ],
          [
            "small",
            "about"
          ],
          [
            "what",
            "the plan"
          ]
        ],
        end: ".",
        say: "We talked about the plan.",
        note: "The meaning is the same, but \"talk\" needs \"about\". Each verb has its own preposition, or none."
      },
      {
        tab: "reply",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "replied"
          ],
          [
            "small",
            "to"
          ],
          [
            "when",
            "the client"
          ]
        ],
        end: ".",
        say: "I replied to the client.",
        note: "\"reply\" takes \"to\" before the person. Many say \"Please reply me\"."
      },
      {
        tab: "call",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "called"
          ],
          [
            "when",
            "the client"
          ]
        ],
        end: ".",
        say: "I called the client.",
        note: "The person comes straight after call, contact, email, ask and tell. Not \"contact to\"."
      },
      {
        tab: "explain",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "explained"
          ],
          [
            "what",
            "the plan"
          ],
          [
            "small",
            "to"
          ],
          [
            "when",
            "the client"
          ]
        ],
        end: ".",
        say: "I explained the plan to the client.",
        note: "After \"explain\" the thing comes first, then \"to\" and the person. Many say \"explain me this\"."
      }
    ]
  },
  form: [
    [
      "no preposition before the thing",
      "discuss, mention, describe, emphasise, request, order, answer, lack, join",
      "We discussed the plan."
    ],
    [
      "no preposition before the person",
      "tell, ask, call, email, message, contact, thank, remind, marry",
      "I told him. Please contact me."
    ],
    [
      "to",
      "listen to, reply to, respond to, belong to, talk to, refer to, object to",
      "Please reply to my email."
    ],
    [
      "thing first, then to + person",
      "explain, describe, say, suggest, mention, report",
      "Please explain the steps to me."
    ],
    [
      "for",
      "wait for, look for, search for, ask for, apply for, pay for, apologise for",
      "I am waiting for the build."
    ],
    [
      "on",
      "depend on, focus on, work on, rely on, insist on, comment on",
      "It depends on the client."
    ],
    [
      "with, about",
      "agree with, deal with, think about, worry about, complain about",
      "I agree with Priya."
    ],
    [
      "of, in, from",
      "consist of, approve of, participate in, succeed in, result in, suffer from",
      "The team consists of six people."
    ],
    [
      "adjective + preposition",
      "good at, interested in, responsible for, different from, familiar with, aware of, capable of, married to",
      "She is good at design."
    ],
    [
      "a verb after a preposition",
      "-ing",
      "I am interested in learning Go."
    ]
  ],
  rules: [
    {
      r: "Learn these as pairs too: agree with, deal with, think about, worry about, consist of, approve of, participate in, succeed in, result in, suffer from.",
      ex: [
        "Who deals with access requests?",
        "Our team consists of six people.",
        "Ten people participated in the survey.",
        "The bug resulted in two hours of downtime."
      ],
      not: "Our team consists six people.",
      more: true
    },
    {
      r: "Agree with a person or an opinion. Agree to a plan or a request: you say yes to it. Agree on a thing you decide together.",
      ex: [
        "I agree with Meera.",
        "The client agreed to the new date.",
        "We agreed on a price."
      ],
      not: "I am agree with Meera.",
      more: true
    },
    {
      r: "Return, repeat and reply already carry the idea of \"back\" or \"again\", so the extra word is not needed. \"Revert\" means go back to an earlier state.",
      ex: [
        "I will return the laptop tomorrow.",
        "Could you repeat the number?",
        "She replied within an hour.",
        "We reverted the change after the outage."
      ],
      more: true
    },
    {
      r: "Some verbs take two prepositions, one for the person and one for the thing: apologise to someone for something, complain to someone about something, thank someone for something.",
      ex: [
        "I apologised to the client for the delay.",
        "He complained to HR about the noise.",
        "She thanked the team for their support.",
        "I talked to Asha about the estimate."
      ],
      more: true
    },
    {
      r: "\"Interested to\" is right with see, hear and know, when you want to find something out. For something you want to do, say \"interested in\" + -ing.",
      ex: [
        "I would be interested to hear your opinion.",
        "She is interested in opening a cafe."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Same verb, different preposition",
      cols: [
        "one meaning",
        "another meaning"
      ],
      rows: [
        [
          "Look at this log.",
          "I am looking for the log.",
          "At: direct your eyes. For: try to find."
        ],
        [
          "I will look into the issue.",
          "Who looks after the servers?",
          "Into: investigate. After: take care of."
        ],
        [
          "I agree with Meera.",
          "The client agreed to the new date.",
          "With: the same opinion. To: say yes to a proposal."
        ],
        [
          "I asked for more time.",
          "I asked about the timeline.",
          "For: I want it. About: I want information."
        ],
        [
          "I heard about the outage.",
          "I heard from the vendor.",
          "About: I got the news. From: they contacted me."
        ],
        [
          "What do you think of the design?",
          "I am still thinking about the design.",
          "Of: your opinion. About: it is in your mind."
        ]
      ],
      tip: "The preposition is part of the meaning. Note a new verb with its preposition and one example, never alone."
    }
  ],
  say: [
    {
      r: "Say the verb and its preposition as one piece. The verb is strong, and the preposition is weak and quick.",
      ex: [
        "wait for the build (WAYT fuh)",
        "listen to the client (LIS-uhn tuh)",
        "look at the logs (LUUK uht)",
        "It depends on the client. (di-PENDZ on)"
      ]
    },
    {
      r: "At the end of a question, the preposition gets its full vowel and is clearly heard.",
      ex: [
        "What are you looking at? (AT)",
        "Who are you waiting for? (FAW)",
        "Who should I send it to? (TOO)"
      ]
    },
    {
      r: "Discuss and request are strong on the second part. Contact, mention and emphasise are strong on the first.",
      ex: [
        "discuss (di-SKUS)",
        "contact (KON-takt)",
        "mention (MEN-shuhn)",
        "emphasise (EM-fuh-syz)"
      ]
    },
    {
      r: "In the adjectives, find the strong part: responsible, familiar, capable, aware.",
      ex: [
        "responsible for (ri-SPON-suh-buhl)",
        "familiar with (fuh-MIL-ee-uh)",
        "capable of (KAY-puh-buhl)",
        "aware of (uh-WAIR)"
      ]
    }
  ],
  traps: [
    {
      wrong: "Let's discuss about the holiday.",
      right: "Let's discuss the holiday.",
      note: "\"Discuss\" already means \"talk about\", so nothing comes after it. \"A discussion about\" is right. (Step 1)",
      habit: true
    },
    {
      wrong: "Can you explain me this bill?",
      right: "Can you explain this bill to me?",
      note: "The thing comes first, then \"to\" and the person. Suggest, describe and say work the same way. (Step 4)",
      habit: true
    },
    {
      wrong: "Please reply me today.",
      right: "Please reply to me today.",
      note: "\"Reply\" needs \"to\" before a person or a message. \"Please reply today\" is right too. (Step 3)",
      habit: true
    },
    {
      wrong: "My father is angry on me.",
      right: "My father is angry with me.",
      note: "Say angry with a person, also \"angry at\", and angry about a thing. (Step 8)",
      habit: true
    },
    {
      wrong: "My son is good in cricket.",
      right: "My son is good at cricket.",
      note: "A skill takes \"at\": good at, bad at, better at. (Step 8)",
      habit: true
    },
    {
      wrong: "I called to my mother last night.",
      right: "I called my mother last night.",
      note: "Call, email, message and contact take the person directly. (Step 2)"
    },
    {
      wrong: "We requested for a window seat.",
      right: "We requested a window seat.",
      note: "\"Request\" takes the thing directly. \"Ask\" and \"a request\" take \"for\". (Step 1)",
      habit: true
    },
    {
      wrong: "I am agree with you.",
      right: "I agree with you.",
      note: "\"Agree\" is a verb, so there is no \"am\". (Step 6)"
    },
    {
      wrong: "Please revert at the earliest.",
      right: "Could you reply by Friday?",
      note: "In Indian English \"revert\" also means reply. Elsewhere it means go back to an earlier state: \"The app reverted to the old version.\" Say \"reply\", and give a day.",
      habit: true
    },
    {
      wrong: "He is married with a teacher.",
      right: "He is married to a teacher.",
      note: "\"Married\" takes \"to\" before the husband or wife. \"Married with two children\" is right: it means he has them. (Step 8)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "We may go to the beach. It depends ___ the weather.",
      options: [
        "of",
        "on",
        "from"
      ],
      answer: 1,
      why: "\"Depend\" takes \"on\" before the thing that decides."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "I am waiting ___ the plumber to come.",
      options: [
        "for",
        "to",
        "(nothing)"
      ],
      answer: 0,
      why: "\"Wait\" takes \"for\" before the person or thing you wait for."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "We need to discuss about the rent.",
      answers: [
        "We need to discuss the rent.",
        "We need to talk about the rent."
      ],
      why: "\"Discuss\" takes the thing directly: discuss the rent."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Please listen ___ the doctor. She knows best.",
      answers: [
        "to"
      ],
      why: "\"Listen\" takes \"to\" before what or whom you hear."
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "Please",
        "reply",
        "my",
        "message",
        "by",
        "Friday."
      ],
      gap: 2,
      word: "to",
      options: [
        "to",
        "for",
        "on"
      ],
      why: "\"Reply\" takes \"to\": reply to my message, reply to me."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "She told to me that the flight was late.",
      answers: [
        "She told me that the flight was late.",
        "She told me the flight was late.",
        "She said to me that the flight was late.",
        "She said to me the flight was late.",
        "She said that the flight was late.",
        "She said the flight was late."
      ],
      why: "\"Tell\" takes the person straight after it: told me. \"Said to me\" is also right."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "I",
        "am",
        "looking",
        "for",
        "a",
        "new",
        "job"
      ],
      answers: [
        "I am looking for a new job."
      ],
      why: "\"Look for\" means try to find. The preposition comes right after the verb.",
      step: 5
    },
    {
      t: "choose",
      stage: 2,
      q: "Which one is right?",
      options: [
        "I agree with Arjun, but I cannot agree to these terms.",
        "I agree to Arjun, but I cannot agree these terms.",
        "I am agree with Arjun, but I cannot agree to these terms."
      ],
      answer: 0,
      why: "Agree with a person. Agree to terms means you say yes to them. \"Agree\" is a verb, so it takes no \"am\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Vidya is responsible ___ the food at the party.",
      answers: [
        "for"
      ],
      why: "The fixed pair is \"responsible for\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "Please explain me the form and reply me by Friday.",
      answers: [
        "Please explain the form to me and reply to me by Friday.",
        "Please explain the form to me and reply by Friday.",
        "Please explain the form and reply to me by Friday.",
        "Please explain the form and reply by Friday.",
        "Please explain the form to me and get back to me by Friday."
      ],
      why: "\"Explain\" takes the thing first, then \"to me\". \"Reply\" also takes \"to\" before the person."
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "He is good in singing and interested to learn the guitar.",
      answers: [
        "He is good at singing and interested in learning the guitar.",
        "He is good at singing and is interested in learning the guitar.",
        "He is good at singing and wants to learn the guitar.",
        "He is good at singing and keen to learn the guitar.",
        "He is good at singing and is keen to learn the guitar.",
        "He is good at singing and interested in learning guitar.",
        "He is good at singing and interested in learning to play the guitar."
      ],
      why: "The pairs are \"good at\" and \"interested in\". The verb after \"in\" takes -ing."
    },
    {
      t: "fix",
      stage: 3,
      step: 2,
      wrong: "I contacted to the hotel and asked a refund, but nobody answered to my email.",
      answers: [
        "I contacted the hotel and asked for a refund, but nobody answered my email.",
        "I contacted the hotel and asked for a refund, but nobody replied to my email.",
        "I contacted the hotel and requested a refund, but nobody answered my email.",
        "I contacted the hotel and requested a refund, but nobody replied to my email.",
        "I contacted the hotel and asked for a refund, but nobody responded to my email.",
        "I contacted the hotel and requested a refund, but nobody responded to my email."
      ],
      why: "\"Contact\" and \"answer\" take nothing. You ask for a thing: asked for a refund."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "The bank says: \"We will look into it.\" What will they do?",
      options: [
        "Look at it for a moment.",
        "Find out what happened.",
        "Search for it."
      ],
      answer: 1,
      why: "\"Look into\" means find out the facts. \"Look at\" is to turn your eyes to it, and \"look for\" is to try to find it."
    },
    {
      t: "choose",
      stage: 1,
      q: "A client in London writes: \"Please revert the change.\" What does she want?",
      options: [
        "The change undone, back to how it was.",
        "A reply to her email.",
        "A second review of the change."
      ],
      answer: 0,
      why: "In standard English \"revert\" means go back to an earlier state. The meaning \"reply\" belongs to Indian English, and she may not know it.",
      step: 3
    },
    {
      t: "choose",
      stage: 1,
      q: "\"The client agreed to the new date.\" What happened?",
      options: [
        "The client has the same opinion as us.",
        "The client suggested a new date.",
        "The client said yes to the new date."
      ],
      answer: 2,
      why: "\"Agree to\" a plan or a request means say yes to it. \"Agree with\" a person means share the opinion."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "look at",
        "look for",
        "look into",
        "look after",
        "look forward to"
      ],
      right: [
        "direct your eyes to",
        "try to find",
        "investigate",
        "take care of",
        "wait for with pleasure"
      ],
      why: "One verb, five meanings. The preposition carries the difference.",
      step: 7
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "These toys belong ___ the children next door.",
      answers: [
        "to"
      ],
      why: "\"Belong\" takes \"to\" before the owner."
    },
    {
      t: "fill",
      stage: 2,
      q: "A cricket team consists ___ eleven players.",
      answers: [
        "of"
      ],
      why: "\"Consist\" takes \"of\" before its parts."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "She apologised to the guests ___ the cold food.",
      answers: [
        "for",
        "about"
      ],
      why: "Apologise to a person for a thing. The reason takes \"for\". \"About\" is also used."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "I am not familiar ___ this part of the city.",
      options: [
        "with",
        "to",
        "about"
      ],
      answer: 0,
      why: "The fixed pair is \"familiar with\": it means you know it well."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "She requested for a room with a view.",
      answers: [
        "She requested a room with a view.",
        "She asked for a room with a view."
      ],
      why: "\"Request\" takes the thing directly. \"Ask\" needs \"for\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I emailed to the school and they replied me in an hour.",
      answers: [
        "I emailed the school and they replied to me in an hour.",
        "I emailed the school and they replied in an hour.",
        "I emailed the school and they replied to me within an hour.",
        "I emailed the school and they replied within an hour.",
        "I sent an email to the school and they replied to me in an hour.",
        "I sent an email to the school and they replied in an hour.",
        "I emailed the school and they answered in an hour.",
        "I emailed the school and they answered me in an hour.",
        "I emailed the school and they answered within an hour."
      ],
      why: "\"Email\" takes the person directly. \"Reply\" needs \"to\" before the person."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Kavita is angry on me for missing her birthday.",
      answers: [
        "Kavita is angry with me for missing her birthday.",
        "Kavita is angry at me for missing her birthday.",
        "Kavita is annoyed with me for missing her birthday.",
        "Kavita is upset with me for missing her birthday.",
        "Kavita is mad at me for missing her birthday."
      ],
      why: "Say \"angry with\" a person. \"Angry at\" is also used. \"Angry on\" is an Indian habit."
    },
    {
      t: "order",
      stage: 2,
      step: 10,
      tiles: [
        "what",
        "does",
        "the",
        "price",
        "depend",
        "on"
      ],
      answers: [
        "What does the price depend on?"
      ],
      why: "In a question the small word stays with its verb, so it comes last: depend on.",
      end: "?"
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "He",
        "succeeded",
        "opening",
        "the",
        "old",
        "lock."
      ],
      gap: 2,
      word: "in",
      options: [
        "in",
        "to",
        "at"
      ],
      why: "\"Succeed\" takes \"in\", and the verb after it takes -ing: succeeded in opening."
    },
    {
      t: "dictate",
      stage: 3,
      step: 10,
      say: "Who should I give the money to?",
      why: "At the end of a question the small word is said in full. Do not drop it when you write."
    },
    {
      t: "build",
      stage: 3,
      step: 5,
      start: "I am waiting.",
      steps: [
        {
          add: "for my landlord",
          answers: [
            "I am waiting for my landlord."
          ],
          bad: [
            "I am waiting my landlord.",
            "I am waiting to my landlord."
          ]
        },
        {
          add: "to reply",
          answers: [
            "I am waiting for my landlord to reply."
          ],
          bad: [
            "I am waiting for my landlord replying.",
            "I am waiting for my landlord that reply."
          ]
        },
        {
          add: "to my message",
          answers: [
            "I am waiting for my landlord to reply to my message."
          ],
          bad: [
            "I am waiting for my landlord to reply my message.",
            "I am waiting for my landlord to reply on my message."
          ]
        }
      ],
      why: "Wait for + a person + to + verb. Then \"reply\" needs its own \"to\" before the message."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "The last line of an email to a client in Canada. You need their answer by Friday.",
      plain: "Kindly revert back at the earliest.",
      answers: [
        "Could you reply by Friday?",
        "Could you let me know by Friday?",
        "Please reply as soon as you can.",
        "Please let me know as soon as possible.",
        "I look forward to your reply."
      ],
      need: [
        {
          label: "Ask for a reply in standard words",
          any: [
            "reply",
            "respond",
            "response",
            "let me know",
            "let us know",
            "get back to me",
            "get back to us",
            "hear from you",
            "hearing from you",
            "answer",
            "confirm",
            "update me",
            "your thoughts",
            "your feedback"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Revert\" means go back to an earlier state, not reply",
          any: [
            "revert",
            "reverting",
            "reverted"
          ]
        },
        {
          label: "\"At the earliest\" alone is an Indian habit: say \"as soon as you can\"",
          any: [
            "at the earliest"
          ]
        },
        {
          label: "\"Kindly\" reads like an official notice abroad: say \"please\", or ask with \"Could you\"",
          any: [
            "kindly"
          ]
        }
      ],
      bad: [
        "Please revert as soon as you can.",
        "Kindly reply as soon as you can.",
        "Please reply at the earliest."
      ],
      why: "Abroad, \"revert\" means go back to an earlier state. Say \"reply\". A question with a day (\"Could you reply by Friday?\") is the clearest request.",
      step: 3
    },
    {
      t: "upgrade",
      stage: 3,
      step: 4,
      ask: "A message to your insurance agent, before a call.",
      plain: "I want to discuss about my policy. Can you explain me the new rules?",
      answers: [
        "I want to discuss my policy. Can you explain the new rules to me?",
        "I would like to discuss my policy. Could you explain the new rules to me?",
        "I would like to talk about my policy. Could you explain to me how the new rules work?",
        "I'd like to discuss my policy. Could you explain how the new rules work?"
      ],
      need: [
        {
          label: "\"discuss\" + the thing, or \"talk about\"",
          re: "\\b(discuss(ing)? (?!about\\b)[a-z]+|talk(ing)? (to you |with you )?about|speak(ing)? (to you |with you )?about|chat (to you |with you )?about|talk through|go over|go through|ask(ing)?( you)? about|questions? about|a word about)\\b"
        },
        {
          label: "\"explain\" + the thing, then \"to me\" if you need it",
          any: [
            "explain the",
            "explain how",
            "explain why",
            "explain what",
            "explain to me",
            "explain it",
            "explain this",
            "explain that",
            "explain your",
            "walk me through",
            "take me through",
            "tell me how",
            "tell me about",
            "tell me what",
            "show me how",
            "help me understand"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"about\" after \"discuss\"",
          any: [
            "discuss about",
            "discussing about",
            "discussed about"
          ]
        },
        {
          label: "After \"explain\", the thing comes first: explain it to me",
          any: [
            "explain me",
            "explain us",
            "explaining me",
            "describe me",
            "suggest me"
          ]
        }
      ],
      bad: [
        "I want to discuss about my policy. Can you explain the new rules to me?",
        "I want to discuss my policy. Can you explain me the new rules?"
      ],
      why: "\"Discuss\" takes the thing directly. \"Explain\" takes the thing first, then \"to me\"."
    },
    {
      t: "say",
      stage: 3,
      step: 6,
      text: "I agree with you, but it depends on my wife. I'll talk to her about it tonight."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "He did not mention about the broken window.",
      answers: [
        "He did not mention the broken window.",
        "He did not talk about the broken window.",
        "He did not say anything about the broken window."
      ],
      why: "You mention a thing directly."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "shall",
        "we",
        "order",
        "some",
        "food",
        "now"
      ],
      answers: [
        "Shall we order some food now?"
      ],
      why: "\"Order\" takes the food directly, with no \"for\".",
      also: [
        "Now shall we order some food?"
      ]
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My sister always ___ me the truth, even when it hurts.",
      answers: [
        "tells",
        "told"
      ],
      why: "Tell + the person: tells me. \"Says\" would need \"to me\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Can you suggest me a good dentist?",
      answers: [
        "Can you suggest a good dentist to me?",
        "Can you suggest a good dentist?",
        "Can you recommend a good dentist?",
        "Can you recommend a good dentist to me?",
        "Can you recommend me a good dentist?",
        "Can you suggest a good dentist for me?",
        "Can you recommend a good dentist for me?"
      ],
      why: "\"Suggest\" takes the thing directly. The person is not needed, or comes later with \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "The nurse explained everything ___ us in simple words.",
      answers: [
        "to",
        "for"
      ],
      why: "The thing first, then \"to\" + the person. \"Explain it for us\" is also heard, but \"to\" is always safe."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I am agree with my father about the car.",
      answers: [
        "I agree with my father about the car.",
        "I am in agreement with my father about the car.",
        "I agree with my father on the car."
      ],
      why: "\"Agree\" is a verb, so there is no \"am\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "We spend too much money ___ eating out.",
      answers: [
        "on"
      ],
      why: "You spend money or time on something."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "My uncle took care ___ us when we were small.",
      answers: [
        "of"
      ],
      why: "The pair is \"take care of\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Can you look ___ my plants while I am away? They need water every day.",
      answers: [
        "after"
      ],
      why: "Taking care of something is \"look after\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I have looked after my passport everywhere, but it is lost.",
      answers: [
        "I have looked for my passport everywhere, but it is lost.",
        "I have searched for my passport everywhere, but it is lost.",
        "I have looked everywhere for my passport, but it is lost.",
        "I have searched everywhere for my passport, but it is lost."
      ],
      why: "Trying to find something is \"look for\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "My niece is very good ___ drawing animals.",
      answers: [
        "at"
      ],
      why: "A skill takes \"at\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Thank you for invite us to the wedding.",
      answers: [
        "Thank you for inviting us to the wedding.",
        "Thank you for the invitation to the wedding.",
        "Thank you for your invitation to the wedding."
      ],
      why: "After \"for\", the verb takes -ing: inviting."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I am tired of ___ the same food every day. (eat)",
      answers: [
        "eating"
      ],
      why: "After \"of\", the verb takes -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "What are you listening?",
      answers: [
        "What are you listening to?"
      ],
      why: "The pair is \"listen to\", so the question keeps \"to\" at the end."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "\"Who are you waiting ___?\" \"My brother.\"",
      answers: [
        "for",
        "on"
      ],
      why: "The pair is \"wait for\", also in a question. Some speakers say \"wait on\" here, but \"for\" is safe everywhere."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your family: who looks after whom, what someone is good at, what someone is afraid of or worried about, and what you talk about.",
      min: 5,
      checklist: [
        "Each verb keeps its partner: look after, talk about, depend on",
        "good at, afraid of, worried about, interested in",
        "A verb after the small word has -ing"
      ],
      model: "My mother looks after my nephew during the day. He is good at drawing, but he is afraid of the dark. My father listens to the news every evening, and then he talks to his friends about it. My sister is interested in learning to drive, and she has applied for a licence. I'm a little worried about her, because she never listens to anyone!"
    },
    {
      kind: "speak",
      ask: "An interviewer says: \"Tell me about your current role.\" Answer in 45 seconds. Say what you are responsible for, what you work on, who you deal with and what you are good at.",
      secs: 45,
      checklist: [
        "\"responsible for\", \"work on\", \"deal with\" with the right preposition",
        "\"good at\" and \"interested in\", followed by a noun or an -ing form",
        "No \"discuss about\" or \"explain me\"; a clear, weak preposition in each pair"
      ],
      model: "I am a backend engineer in a team of eight. I am responsible for the payments service, and at the moment I am working on a new refund flow. I deal with the product team every day, and I often explain technical limits to them in simple words. I am good at debugging production issues, and I am very interested in system design. This year I also applied for a team lead role, and I am waiting for the result."
    }
  ],
  probe: [
    10,
    12,
    22
  ],
  see: [
    "t:noun-with",
    "t:phrasal",
    "t:let-make",
    "t:said-told",
    "t:ing-to",
    "l:verb-preposition",
    "l:no-preposition",
    "l:adjective-preposition",
    "u:wr-request",
    "u:wr-follow-up",
    "u:sn-weak-forms"
  ],
  advPractice: [
    8,
    15,
    18
  ]
};
