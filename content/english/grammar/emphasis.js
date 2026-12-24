// Grammar topic "emphasis". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "emphasis",
  name: "Emphasis and focus (cleft sentences, emphatic do)",
  title: "What we need is ..., It was the cache that ..., I do agree",
  level: "polish",
  needs: [
    "order",
    "who-which"
  ],
  hook: "To make one part strong, say it louder, or give it a special place: \"I do like it.\" \"It was Asha who called.\" \"What I need is sleep.\"",
  use: "For showing which word matters: to correct someone kindly, to say you really mean it, and to lead up to your main point.",
  glance: {
    cols: [
      "You want to",
      "Say",
      "Example"
    ],
    rows: [
      [
        "Make one word strong",
        "that word louder and longer",
        "The shop is on the LEFT."
      ],
      [
        "Say \"yes, really\"",
        "*do, does, did* + verb",
        "I *do* like it."
      ],
      [
        "Say \"this one, not that one\"",
        "*It was* ... *who* or *that*",
        "*It was* Asha *who* called."
      ],
      [
        "Lead up to your point",
        "*What* I need *is* ...",
        "*What* I need *is* sleep."
      ],
      [
        "Say \"only this\"",
        "*All* I did *was* ...",
        "*All* I did *was* ask."
      ],
      [
        "Point back to the reason",
        "*That's why* ...",
        "*That's why* I'm late."
      ]
    ]
  },
  steps: [
    {
      name: "How do I make one word strong when I speak?",
      say: [
        "Say that word *louder* and *longer*, and say the other words quickly. This is the most common way, and you add no words. The strong word is what is new, or what you want to correct."
      ],
      tables: [
        {
          title: "Move the strong word, and the meaning moves",
          cols: [
            "Say (strong word in capitals)",
            "What people understand"
          ],
          rows: [
            [
              "I gave Ravi the KEYS.",
              "the keys, not the money"
            ],
            [
              "I gave RAVI the keys.",
              "Ravi, not another person"
            ],
            [
              "I GAVE Ravi the keys.",
              "he already has them"
            ],
            [
              "Our train is at SIX.",
              "not at five"
            ]
          ]
        }
      ],
      tip: "Do not make every word strong. If all the words are loud, nobody can hear which one matters.",
      try: [
        {
          q: "\"My sister lives in GOA.\" What is the speaker correcting?",
          options: [
            "who lives there",
            "the name of the place"
          ],
          answer: 1,
          why: "The strong word is Goa, so the place was wrong."
        },
        {
          q: "The shopkeeper brings a red shirt. You asked for blue. What do you say?",
          options: [
            "I asked for the BLUE one.",
            "I ASKED for the blue one."
          ],
          answer: 0,
          why: "The colour was wrong, so make the colour strong."
        },
        {
          q: "\"KABIR paid for lunch.\" What does this answer?",
          options: [
            "What did Kabir pay for?",
            "Did Kabir pay or borrow?",
            "Who paid for lunch?"
          ],
          answer: 2,
          why: "The strong word is the person, so it answers \"who?\""
        }
      ]
    },
    {
      name: "How do I say \"yes, really\"? I do like it",
      say: [
        "Put *do*, *does* or *did* before the plain verb, and say it strongly. Use it when someone doubts you, or to say something good before \"but\". In a normal report, nobody doubts you, so leave it out."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Normal",
            "Strong"
          ],
          rows: [
            [
              "I, you, we, they",
              "I like your cooking.",
              "I *do* like your cooking."
            ],
            [
              "he, she, it",
              "She knows the way.",
              "She *does know* the way."
            ],
            [
              "anyone, in the past",
              "I locked the door.",
              "I *did lock* the door."
            ]
          ]
        },
        {
          title: "When to use it",
          cols: [
            "When",
            "Example"
          ],
          rows: [
            [
              "Someone doubts you",
              "\"You never call me.\" \"I *do* call you!\""
            ],
            [
              "Before \"but\"",
              "I *do* want to come, but I am ill."
            ],
            [
              "A kind offer",
              "*Do* sit down. *Do* have some more."
            ]
          ]
        }
      ],
      not: {
        wrong: "I did locked the door.",
        right: "I did lock the door."
      },
      try: [
        {
          q: "\"You didn't water the plants.\" \"I ___ them this morning!\"",
          options: [
            "did watered",
            "did water",
            "do watered"
          ],
          answer: 1,
          why: "\"Did\" already shows the past, so the verb after it is plain: did water."
        },
        {
          q: "He ___ help at home, but only on Sundays.",
          options: [
            "does",
            "do"
          ],
          answer: 0,
          why: "After \"he\", use \"does\"."
        },
        {
          q: "Your mother asks, \"How was your day?\" Nobody doubts you. What do you say?",
          options: [
            "I did go to the bank and did buy some fruit.",
            "I went to the bank and bought some fruit."
          ],
          answer: 1,
          why: "It is a normal report, so use the normal past. A strong \"did\" sounds as if someone doubted you."
        }
      ]
    },
    {
      name: "What if the verb is am, have, will or can?",
      say: [
        "Then you do not need \"do\". Make *that word* strong, and say it in *full*. A short form like \"I'm\" cannot be strong."
      ],
      tables: [
        {
          cols: [
            "Normal",
            "Strong"
          ],
          rows: [
            [
              "I'm listening.",
              "I *AM* listening."
            ],
            [
              "She's coming.",
              "She *IS* coming."
            ],
            [
              "We've paid the bill.",
              "We *HAVE* paid the bill."
            ],
            [
              "It'll be fine.",
              "It *WILL* be fine."
            ],
            [
              "I can swim.",
              "I *CAN* swim."
            ]
          ],
          note: "The capitals only show the strong word. In your own messages, write normal letters."
        }
      ],
      not: {
        wrong: "I do am tired.",
        right: "I am tired."
      },
      try: [
        {
          q: "\"You're not ready.\" \"I ___ ready! Let's go.\"",
          options: [
            "'m",
            "do am",
            "am"
          ],
          answer: 2,
          why: "Say the full word, so that it can be strong. There is no \"do\" with \"am\"."
        },
        {
          q: "\"You can't drive.\" \"I ___ drive. I have a licence.\"",
          options: [
            "CAN",
            "do can",
            "am can"
          ],
          answer: 0,
          why: "\"Can\" itself becomes strong."
        },
        {
          q: "Which one needs \"do\" to make it strong?",
          options: [
            "We are happy.",
            "We trust you.",
            "We have finished."
          ],
          answer: 1,
          why: "\"Trust\" has no helper beside it, so add \"do\": we do trust you."
        }
      ]
    },
    {
      name: "How do I say \"this one, not that one\"?",
      say: [
        "Start with *It is* or *It was*. Then name the one you mean. Then use *who* for a person, or *that* for anything, and finish the sentence."
      ],
      tables: [
        {
          cols: [
            "You point at",
            "Example"
          ],
          rows: [
            [
              "a person",
              "*It was* my aunt *who* taught me to cook."
            ],
            [
              "a thing",
              "*It's* my knee *that* hurts, not my foot."
            ],
            [
              "a time",
              "*It was* on Monday *that* I lost my card."
            ],
            [
              "a place",
              "*It was* in Jaipur *that* they met."
            ]
          ],
          note: "With a person, \"that\" is also right: It was my aunt that taught me."
        },
        {
          title: "In easy, spoken English",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "She's *the one who* called.",
              "she, and nobody else"
            ],
            [
              "This is *the one* I want.",
              "this, and not the others"
            ]
          ]
        }
      ],
      not: {
        wrong: "It was my brother broke the window.",
        right: "It was my brother who broke the window."
      },
      to: [
        "who-which"
      ],
      try: [
        {
          q: "It was Leela ___ told me the news.",
          options: [
            "who",
            "which",
            "she"
          ],
          answer: 0,
          why: "Leela is a person, so use \"who\". \"That\" would also be right."
        },
        {
          q: "\"It was the blue bag that I lost.\" What does the speaker want you to know?",
          options: [
            "The bag was lost, not sold.",
            "It was the blue one, not another one."
          ],
          answer: 1,
          why: "The part after \"it was\" is the important one: the blue bag."
        },
        {
          q: "It was the noise ___ woke the baby.",
          options: [
            "it",
            "what",
            "that"
          ],
          answer: 2,
          why: "After the thing you point at, use \"that\"."
        }
      ]
    },
    {
      name: "How do I correct someone politely?",
      say: [
        "First say what is wrong: *It wasn't* X. Then say what is right: *It was* Y. Keep a calm voice. The word *actually* at the start makes it softer."
      ],
      tables: [
        {
          cols: [
            "They say",
            "You say"
          ],
          rows: [
            [
              "You broke the cup.",
              "*It wasn't me.* It was the cat."
            ],
            [
              "So the food made you ill.",
              "*It wasn't the food that* made me ill. It was the water."
            ],
            [
              "Is the rent the problem?",
              "*It's not the rent that* worries me. It's the noise."
            ],
            [
              "The party is on Sunday, right?",
              "*Actually*, it's on Saturday."
            ]
          ]
        },
        {
          title: "When someone may think the wrong thing about you",
          cols: [
            "It's not that ...",
            "It's just that ..."
          ],
          rows: [
            [
              "*It's not that* I don't like fish.",
              "*It's just that* I'm full."
            ],
            [
              "*It's not that* I'm angry.",
              "*It's just that* I'm tired."
            ]
          ]
        }
      ],
      tip: "\"No, you are wrong\" sounds rude to many people. \"Actually, it was the water\" says the same thing, but politely.",
      try: [
        {
          q: "\"It wasn't the rain that stopped us.\" What do both people already know?",
          options: [
            "It did not rain.",
            "Something stopped them.",
            "They were not stopped."
          ],
          answer: 1,
          why: "The part after \"that\" is a fact for both: something stopped them. Only the cause is corrected."
        },
        {
          q: "Your friend says, \"Your birthday is in June.\" It is in July. Which reply is polite and clear?",
          options: [
            "Actually, it's in July.",
            "You are wrong. July."
          ],
          answer: 0,
          why: "\"Actually\" makes the correction soft, and you give the right month."
        },
        {
          q: "You don't want to go out, and your friend looks hurt. \"It's not that I don't want to see you. It's just that ___.\"",
          options: [
            "I am not your friend",
            "I don't like you",
            "I'm very tired"
          ],
          answer: 2,
          why: "After \"It's just that\", give the real, simple reason."
        }
      ]
    },
    {
      name: "How do I lead up to my main point?",
      say: [
        "Start with *What*, then the person and the verb, then *is* or *was*, then your point. People wait for the last words, so they hear them well."
      ],
      tables: [
        {
          cols: [
            "Normal",
            "With What ... is"
          ],
          rows: [
            [
              "I need some sleep.",
              "*What I need is* some sleep."
            ],
            [
              "I like the garden.",
              "*What I like is* the garden."
            ],
            [
              "The price worries me.",
              "*What worries me is* the price."
            ],
            [
              "I wanted a window seat.",
              "*What I wanted was* a window seat."
            ]
          ]
        },
        {
          title: "Useful starts",
          cols: [
            "Start",
            "Example"
          ],
          rows: [
            [
              "What I mean is",
              "*What I mean is* that we should leave early."
            ],
            [
              "What happened was",
              "*What happened was* that we missed the last bus."
            ],
            [
              "What I'd like is",
              "*What I'd like is* a quiet room."
            ]
          ]
        }
      ],
      not: {
        wrong: "What I need it is a cup of tea.",
        right: "What I need is a cup of tea."
      },
      try: [
        {
          q: "What the children love ___ the swimming pool.",
          options: [
            "is",
            "it is",
            "are is"
          ],
          answer: 0,
          why: "After the \"What\" part, add only \"is\". No \"it\"."
        },
        {
          q: "Which sentence is right?",
          options: [
            "What do I want is a small car.",
            "What I want a small car.",
            "What I want is a small car."
          ],
          answer: 2,
          why: "This is not a question, so there is no \"do\". And you need \"is\" before the point."
        },
        {
          q: "What ___ was that the key broke.",
          options: [
            "did happen",
            "happened",
            "it happened"
          ],
          answer: 1,
          why: "\"What happened was\" is a fixed start for a story."
        }
      ]
    },
    {
      name: "How do I say \"only this, nothing more\"?",
      say: [
        "Start with *All*. It means \"the only thing\". If your point is an action, use a *plain verb* after \"was\": All I did was *ask*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "*All* I want *is* a cup of tea.",
              "I want only that."
            ],
            [
              "*All* you need *is* your ID card.",
              "Bring only that."
            ],
            [
              "*All* we ate *was* some fruit.",
              "We ate nothing else."
            ]
          ]
        },
        {
          title: "The point is an action",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "*All I did was open* the door.",
              "I did only that."
            ],
            [
              "*What I did was take* a taxi.",
              "This is the thing I did."
            ],
            [
              "*All he does is sleep*.",
              "He does nothing else."
            ]
          ]
        }
      ],
      not: {
        wrong: "All what I want is a cup of tea.",
        right: "All I want is a cup of tea."
      },
      try: [
        {
          q: "All I ___ was smile at him.",
          options: [
            "said",
            "did",
            "made"
          ],
          answer: 1,
          why: "\"Smile\" is an action, so say \"All I did was\"."
        },
        {
          q: "All ___ is ten minutes.",
          options: [
            "I need",
            "what I need",
            "that what I need"
          ],
          answer: 0,
          why: "After \"All\" there is no \"what\": All I need is."
        },
        {
          q: "What we did was ___ the police.",
          options: [
            "called",
            "we call",
            "call"
          ],
          answer: 2,
          why: "After \"What we did was\", use the plain verb: call."
        }
      ]
    },
    {
      name: "Can I say \"today itself\" or \"he only\"?",
      say: [
        "People in India understand it, but others do not. Outside India, *itself* or *only* after a word like \"today\", \"here\" or \"he\" does not make it strong, and \"small small\" sounds odd. Use the ways in this table."
      ],
      tables: [
        {
          cols: [
            "Common in India",
            "Clear everywhere"
          ],
          rows: [
            [
              "I will come tomorrow itself.",
              "I will come *tomorrow*. (strong voice)"
            ],
            [
              "Wait here itself.",
              "Wait *right here*."
            ],
            [
              "He only told me.",
              "He's *the one who* told me."
            ],
            [
              "Cut it into small small pieces.",
              "Cut it into *very small* pieces."
            ],
            [
              "I had hot hot tea.",
              "I had some *nice hot* tea."
            ]
          ]
        },
        {
          title: "Small words that make it strong",
          cols: [
            "Word",
            "Example"
          ],
          rows: [
            [
              "right",
              "I need it *right now*."
            ],
            [
              "just",
              "She left *just* a minute ago."
            ],
            [
              "very",
              "We met again the *very next* day."
            ],
            [
              "exactly",
              "That's *exactly* the same."
            ]
          ]
        }
      ],
      not: {
        wrong: "Please finish your lunch now itself.",
        right: "Please finish your lunch right now."
      },
      to: [
        "also-only"
      ],
      try: [
        {
          q: "You tell a taxi driver in Sydney where to stop. What do you say?",
          options: [
            "Stop here itself, please.",
            "Stop right here, please.",
            "Stop here only, please."
          ],
          answer: 1,
          why: "\"Right here\" is strong and clear everywhere."
        },
        {
          q: "\"Nisha only sang.\" What does a listener abroad understand?",
          options: [
            "Nisha sang, and nobody else did.",
            "Nisha sang, and did nothing else."
          ],
          answer: 1,
          why: "After a name, \"only\" goes with the action. For \"nobody else\", say \"Only Nisha sang\"."
        },
        {
          q: "The market has ___ fruits.",
          options: [
            "many different",
            "different different"
          ],
          answer: 0,
          why: "Say \"different\" only once: many different."
        }
      ]
    },
    {
      name: "What do \"that's why\" and \"the thing is\" do?",
      say: [
        "*That's why* points back to a reason and gives the result. *That's because* is the other way round: it gives the reason. *The thing is* tells people that a problem or a reason is coming."
      ],
      tables: [
        {
          cols: [
            "First you say",
            "Then"
          ],
          rows: [
            [
              "The lift was broken.",
              "*That's why* I took the stairs. (the result)"
            ],
            [
              "I took the stairs.",
              "*That's because* the lift was broken. (the reason)"
            ]
          ]
        },
        {
          title: "More ways to point",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "That's what",
              "*That's what* I wanted to say."
            ],
            [
              "That's where",
              "*That's where* I was born."
            ],
            [
              "That's how",
              "*That's how* you open it."
            ],
            [
              "The thing is",
              "I want to come. *The thing is*, I have no car."
            ]
          ]
        }
      ],
      not: {
        wrong: "The bus broke down. That's because I was late.",
        right: "The bus broke down. That's why I was late."
      },
      try: [
        {
          q: "I'm allergic to nuts. That's ___ I can't eat this.",
          options: [
            "why",
            "because"
          ],
          answer: 0,
          why: "The nuts are the reason, and \"I can't eat this\" is the result: that's why."
        },
        {
          q: "\"Can you lend me your car?\" \"The thing is, ___.\"",
          options: [
            "yes, take it",
            "thank you",
            "my brother has it today"
          ],
          answer: 2,
          why: "\"The thing is\" starts a problem or a reason."
        },
        {
          q: "This is my old school. That's ___ I met my wife.",
          options: [
            "what",
            "where",
            "how"
          ],
          answer: 1,
          why: "The school is a place: that's where."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I did turn off the gas. I checked twice.",
        "It was the wind that shut the door.",
        "All I want is some peace!",
        "Do have some more rice."
      ]
    },
    {
      name: "Shops and travel",
      ex: [
        "What I'm looking for is a warm jacket.",
        "It's the smaller one that I want.",
        "That's not what I ordered.",
        "All I have is this small bag."
      ]
    },
    {
      name: "With friends and at the doctor",
      ex: [
        "It's my left ear that hurts.",
        "I do want to come. The thing is, I'm working.",
        "That's exactly what I think!",
        "It's not that I'm bored. I'm just sleepy."
      ]
    },
    {
      name: "At work",
      ex: [
        "What we need is one more day.",
        "I do agree, but it's expensive.",
        "That's why I called you.",
        "What I'd suggest is a short test."
      ]
    }
  ],
  talk: {
    title: "A short talk: a late arrival at the cinema",
    lines: [
      [
        "Neha",
        "The film started at *SIX*. Where were you?"
      ],
      [
        "Arun",
        "I'm sorry. I *did* leave early. *It was* the metro *that* stopped."
      ],
      [
        "Neha",
        "You always say that!"
      ],
      [
        "Arun",
        "I *AM* sorry, really. *What* happened *was* that the lights went out."
      ],
      [
        "Neha",
        "I *do* believe you. *All* I wanted *was* a message."
      ],
      [
        "Arun",
        "*The thing is*, my phone was dead. *That's why* I didn't call."
      ],
      [
        "Neha",
        "All right. *What* I need now *is* some popcorn."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Making one word stand out in speech",
        r: "Lean on the word with your voice. This is the everyday way, and it needs no extra words.",
        ex: [
          "The call is at FOUR, not at two.",
          "I asked ROHAN to review it."
        ]
      },
      {
        name: "Correcting a wrong idea politely",
        r: "Say \"It wasn't X\" and then name Y. The rest of the sentence stays as the fact you both accept.",
        ex: [
          "It wasn't the deploy that caused the outage. It was an expired certificate.",
          "It's not the cost that worries me. It's the timeline."
        ]
      },
      {
        name: "Leading up to your main point",
        r: "In a talk or a review, start with \"What\" + person + verb + \"is\". The listener waits for the last words.",
        ex: [
          "What we need is a rollback plan.",
          "What I'd like to show you today is the new search."
        ]
      },
      {
        name: "Disagreeing gently",
        r: "Agree with one part using \"do\", then give your real worry with \"What ... is\". \"It's not that ..., it's that ...\" removes a wrong guess about you.",
        ex: [
          "I do see your point, but what worries me is the timeline.",
          "It's not that I disagree. It's that we have no time to test it."
        ]
      },
      {
        name: "Answering a doubt",
        r: "A strong \"do\", \"does\" or \"did\" insists that it is true. In a plain report it sounds as if someone doubted you.",
        ex: [
          "\"You never tested it.\" \"I did test it. Here are the results.\"",
          "I did send the email. Could you check your spam folder?"
        ]
      },
      {
        name: "Closing an explanation",
        r: "\"That's why\", \"That's what\" and \"This is where\" point back at what was just said or shown. They close an explanation well.",
        ex: [
          "That's why we chose Postgres.",
          "That's exactly what I meant.",
          "This is where the request fails.",
          "That's how we found the leak."
        ]
      },
      {
        name: "Making an action sound small",
        r: "\"All I did was\" + plain verb means \"the only thing I did\".",
        ex: [
          "All I did was restart the pod.",
          "All I changed was the timeout."
        ]
      }
    ],
    no: [
      {
        name: "A plain report that nobody doubts",
        ex: "Yesterday I finished the tests and raised the pull request.",
        t: "past"
      },
      {
        name: "Limiting, not stressing: \"only\" before the word",
        ex: "I joined only last month.",
        t: "also-only"
      },
      {
        name: "Saying which one you mean, with no stress",
        ex: "The developer who fixed it is on leave.",
        t: "who-which"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "the focus",
      verb: "action",
      what: "the rest",
      small: "it was, was, did",
      ask: "that, what"
    },
    frames: [
      {
        tab: "Plain",
        blocks: [
          [
            "who",
            "the cache"
          ],
          [
            "verb",
            "caused"
          ],
          [
            "what",
            "the outage"
          ]
        ],
        end: ".",
        say: "The cache caused the outage.",
        note: "A plain statement. In speech you can lean on \"cache\". In writing, nothing stands out."
      },
      {
        tab: "It was",
        blocks: [
          [
            "small",
            "it was"
          ],
          [
            "who",
            "the cache"
          ],
          [
            "ask",
            "that"
          ],
          [
            "verb",
            "caused"
          ],
          [
            "what",
            "the outage"
          ]
        ],
        end: ".",
        say: "It was the cache that caused the outage.",
        note: "\"It was\" and \"that\" lift the cache out. The meaning: the cache, and not something else."
      },
      {
        tab: "Not X",
        blocks: [
          [
            "small",
            "it wasn't"
          ],
          [
            "who",
            "the cache"
          ],
          [
            "ask",
            "that"
          ],
          [
            "verb",
            "caused"
          ],
          [
            "what",
            "the outage"
          ]
        ],
        end: ".",
        say: "It wasn't the cache that caused the outage.",
        note: "The outage stays a fact. Only the cause is corrected. The real cause comes next: \"It was the config.\""
      },
      {
        tab: "What",
        blocks: [
          [
            "ask",
            "what"
          ],
          [
            "verb",
            "caused"
          ],
          [
            "what",
            "the outage"
          ],
          [
            "small",
            "was"
          ],
          [
            "who",
            "the cache"
          ]
        ],
        end: ".",
        say: "What caused the outage was the cache.",
        note: "Now the focus comes last. The listener waits for it, so it lands hard. Good in a presentation."
      },
      {
        tab: "did",
        blocks: [
          [
            "who",
            "the cache"
          ],
          [
            "small",
            "did"
          ],
          [
            "verb",
            "cause"
          ],
          [
            "what",
            "the outage"
          ]
        ],
        end: ".",
        say: "The cache did cause the outage.",
        note: "A strong \"did\" answers a doubt: yes, it really did. \"did\" holds the past, so the verb is plain."
      }
    ]
  },
  form: [
    [
      "in speech",
      "lean on one word",
      "I sent it on MONDAY."
    ],
    [
      "pointing at one part",
      "It is / was + that part + that / who ...",
      "It was the cache that caused the outage."
    ],
    [
      "correcting",
      "It wasn't X. It was Y.",
      "It wasn't the code that broke. It was the config."
    ],
    [
      "leading up to the point",
      "What + person + verb + is / was ...",
      "What we need is a rollback plan."
    ],
    [
      "an action as the point",
      "What I did was + plain verb",
      "What I did was restart the pod."
    ],
    [
      "only one thing",
      "All + person + verb + is / was ...",
      "All I changed was the timeout."
    ],
    [
      "announcing a point",
      "The thing is, ... / The problem is that ...",
      "The thing is, we don't have the budget."
    ],
    [
      "pointing back",
      "That's why / what / how; This is where",
      "That's why we chose Postgres."
    ],
    [
      "insisting, or agreeing before \"but\"",
      "do / does / did + plain verb",
      "I do agree, but the timeline is tight."
    ],
    [
      "with be, have, will, can",
      "the helper in full, said strongly",
      "I AM listening. We HAVE tested it."
    ],
    [
      "that person and nobody else",
      "myself, himself, herself",
      "Kavita herself reviewed it."
    ]
  ],
  rules: [
    {
      r: "After \"It is the ...\" the verb follows the word you point at: it is the tests that take time. \"It is\" itself does not change, also before a plural word.",
      ex: [
        "It's my parents who decide.",
        "It was the shoes that hurt my feet."
      ],
      not: "It is my parents who decides.",
      more: true
    },
    {
      r: "\"The thing is,\" announces a problem or a reason in speech. In writing, name it: \"The problem is that\", \"The point is that\", \"The reason is that\".",
      ex: [
        "The thing is, we don't have the budget.",
        "The problem is that nobody owns this service.",
        "The reason is that the old API could not scale."
      ],
      more: true
    },
    {
      r: "To say \"that person and nobody else\", add myself, himself, herself or themselves after the noun or at the end.",
      ex: [
        "Kavita herself reviewed it.",
        "I tested it myself.",
        "The clients themselves asked for the change."
      ],
      more: true
    },
    {
      r: "In formal writing and talks, a negative phrase can come first, and then the helper comes before the person. You will read this more often than you need to write it.",
      ex: [
        "Not only is it faster, it is also cheaper.",
        "Never have we had so few incidents.",
        "Under no circumstances should you share the key."
      ],
      not: "Not only it is faster, it is also cheaper.",
      more: true
    },
    {
      r: "After \"What I did was\", you can also put \"to\" before the verb. It is a little more formal.",
      ex: [
        "What I did was call the bank.",
        "What I did was to call the bank."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "\"It was ... that\", or \"What ... is\"?",
      cols: [
        "It was X that ...",
        "What ... is X"
      ],
      rows: [
        [
          "It was the config that broke the build.",
          "What broke the build was the config.",
          "X comes early; X comes last"
        ],
        [
          "It's the timeline that worries me.",
          "What worries me is the timeline.",
          "the same meaning; \"What ...\" is softer in a disagreement"
        ],
        [
          "It was Meera who found it.",
          "The person who found it was Meera.",
          "for a person, \"What\" becomes \"The person who\""
        ]
      ],
      tip: "Test: are you correcting a wrong idea? Use \"It was ... that\". Are you building up to your main point? Use \"What ... is\"."
    }
  ],
  say: [
    {
      r: "Lean on one word in each group of words: make it longer and a little higher, and keep the words around it quick. Do not say every word with the same weight.",
      ex: [
        "I sent it on MONDAY.",
        "We need TWO more days."
      ]
    },
    {
      r: "Move the beat and the meaning moves. The strong word answers a question that nobody has said aloud: who? did what? which thing?",
      ex: [
        "ROHAN approved the change.",
        "Rohan APPROVED the change.",
        "Rohan approved the CHANGE."
      ]
    },
    {
      r: "In \"It was X that\", X takes the beat and the rest is said quickly and low. In \"What we need is\", stop for a moment after \"is\".",
      ex: [
        "It was the CACHE that failed.",
        "What we NEED is a ROLLBACK plan."
      ]
    },
    {
      r: "An emphatic \"do\", \"does\" or \"did\" is the strongest word in its sentence, and the verb after it is lighter. So are AM, HAVE and WILL, said in full.",
      ex: [
        "I DO agree.",
        "It DID work yesterday.",
        "I AM listening."
      ]
    },
    {
      r: "To correct someone, lean only on the word that changes, and keep your voice calm. Everything you both agree on stays quiet.",
      ex: [
        "Two DAYS, not two weeks.",
        "The call is at FOUR."
      ]
    }
  ],
  traps: [
    {
      wrong: "I did told you about the party.",
      right: "I did tell you about the party.",
      note: "\"Did\" already shows the past, so the verb after it is plain. (Step 2)"
    },
    {
      wrong: "Yesterday I did go to the market and did buy vegetables.",
      right: "Yesterday I went to the market and bought vegetables.",
      note: "In a normal report, use the normal past. Others hear a strong \"did\" as an answer to a doubt. (Step 2)",
      habit: true
    },
    {
      wrong: "All what I ate was an apple.",
      right: "All I ate was an apple.",
      note: "After \"All\" there is no \"what\". \"All that I ate\" is also right. (Step 7)"
    },
    {
      wrong: "What I want to say that I am sorry.",
      right: "What I want to say is that I am sorry.",
      note: "The \"What\" part needs \"is\" before the point. (Step 6)"
    },
    {
      wrong: "I will call you today itself.",
      right: "I will call you today.",
      note: "\"Itself\" after \"today\", \"now\" or \"here\" is an Indian habit. Make \"today\" strong with your voice. (Step 8)",
      habit: true
    },
    {
      wrong: "My father only cooked this, not my mother.",
      right: "It was my father who cooked this, not my mother.",
      note: "Abroad, \"my father only cooked this\" means that he did nothing more than cook it. (Step 8)",
      habit: true
    },
    {
      wrong: "She wears different different shoes every day.",
      right: "She wears different shoes every day.",
      note: "\"Different different\" and \"small small\" are Indian habits. Say it once, or add \"many\" or \"very\". (Step 8)",
      habit: true
    },
    {
      wrong: "It was my cousin sent the flowers.",
      right: "It was my cousin who sent the flowers.",
      note: "After the person you point at, add \"who\" or \"that\". (Step 4)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      q: "Kavita says: \"I asked ROHAN to review it.\" What idea is she correcting?",
      options: [
        "That she asked someone else.",
        "That Rohan wrote the code.",
        "That she never asked anyone."
      ],
      answer: 0,
      why: "The strong word is the new or corrected one. Leaning on \"Rohan\" says: Rohan, and not another person.",
      step: 1
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "Asha says: \"It wasn't the milk that made him ill.\" What do Asha and her listener both accept?",
      options: [
        "That the milk was fresh.",
        "That he became ill.",
        "That nothing went wrong."
      ],
      answer: 1,
      why: "The part after \"that\" stays as a known fact: he became ill. Only the cause is corrected, and the real one comes next."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"All I bought was a pen.\" How much did the speaker buy?",
      options: [
        "Everything in the shop.",
        "Nothing at all.",
        "One thing only."
      ],
      answer: 2,
      why: "Here \"All\" means \"the only thing\". It makes the shopping sound small."
    },
    {
      t: "choose",
      stage: 1,
      step: 2,
      q: "At dinner Farhan says: \"I did pay the electricity bill.\" Nobody had doubted him. How does it sound?",
      options: [
        "Like a normal report.",
        "As if someone said he had not paid it.",
        "More formal and more polite."
      ],
      answer: 1,
      why: "A strong \"did\" answers a doubt. With no doubt in the room, say \"I paid the electricity bill\"."
    },
    {
      t: "choose",
      stage: 1,
      q: "\"I do like the design, but ...\" Why does the speaker say \"do\"?",
      options: [
        "To show real agreement before the objection.",
        "Because \"like\" always needs \"do\".",
        "To put the sentence in the past."
      ],
      answer: 0,
      why: "A strong \"do\" says \"I mean it\". It makes the praise real, so the \"but\" that follows is easier to hear.",
      step: 2
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "It was Meera ___ found my lost ring.",
      answers: [
        "who",
        "that"
      ],
      why: "After \"It was\" + a person comes \"who\" or \"that\", then the rest of the sentence."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "What we need ___ a bigger fridge. (be)",
      answers: [
        "is"
      ],
      why: "The \"What\" part is followed by \"is\", then the point: What we need is ..."
    },
    {
      t: "fill",
      stage: 2,
      q: "I did ___ the email. Could you check your spam folder? (send)",
      answers: [
        "send"
      ],
      why: "\"did\" holds the past, so the verb is plain: did send.",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      wrong: "All what we need is one more day.",
      answers: [
        "All we need is one more day.",
        "All that we need is one more day.",
        "What we need is one more day."
      ],
      why: "After \"All\" there is no \"what\": All we need is ...",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      wrong: "It is the children that makes most of the noise.",
      answers: [
        "It is the children that make most of the noise.",
        "It is the children who make most of the noise.",
        "The children make most of the noise."
      ],
      why: "The verb after \"that\" follows \"the children\", who are more than one: make."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "it",
        "was",
        "the",
        "heat",
        "that",
        "spoiled",
        "the",
        "milk"
      ],
      answers: [
        "It was the heat that spoiled the milk."
      ],
      why: "\"It was\", then the part you point at, then \"that\" and the rest."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "what",
        "worries",
        "me",
        "is",
        "the",
        "price"
      ],
      answers: [
        "What worries me is the price."
      ],
      also: [
        "The price is what worries me."
      ],
      why: "The \"What\" part comes first and the point comes last, after \"is\". The other way round is also right."
    },
    {
      t: "place",
      stage: 2,
      step: 2,
      words: [
        "I",
        "agree",
        "with",
        "you,",
        "but",
        "the",
        "rent",
        "is",
        "too",
        "high."
      ],
      gap: 1,
      word: "do",
      options: [
        "do",
        "am",
        "does"
      ],
      why: "\"Do\" goes before the plain verb: I do agree. Never \"I am agree\"."
    },
    {
      t: "match",
      stage: 2,
      step: 9,
      left: [
        "We need more chairs.",
        "The heat spoiled it.",
        "I only opened it.",
        "We moved for that reason."
      ],
      right: [
        "What we need is more chairs.",
        "It was the heat that spoiled it.",
        "All I did was open it.",
        "That's why we moved."
      ],
      why: "Each line on the right says the same thing with one part made to stand out."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I did told him about the wedding.",
      answers: [
        "I did tell him about the wedding.",
        "I told him about the wedding."
      ],
      why: "After \"did\" the verb is plain: did tell. With no strong meaning, the past is \"told\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "What I mean to say that the price is too high.",
      answers: [
        "What I mean is that the price is too high.",
        "What I mean to say is that the price is too high.",
        "What I mean is the price is too high.",
        "What I mean to say is the price is too high.",
        "I mean that the price is too high.",
        "I mean to say that the price is too high.",
        "What I am saying is that the price is too high."
      ],
      why: "The \"What\" part needs \"is\" before the point: What I mean is that ..."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "The old flat was too small. That's ___ we moved.",
      answers: [
        "why"
      ],
      why: "\"That's why\" points back at the reason you have just given."
    },
    {
      t: "choose",
      stage: 2,
      q: "Someone says you are not listening. You are. Which reply insists on it?",
      options: [
        "I do am listening.",
        "I AM listening.",
        "I do listening."
      ],
      answer: 1,
      why: "With \"am\" there is no extra \"do\". Say the helper in full and lean on it: I AM listening.",
      step: 3
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "Nobody else paid. My uncle only paid for the tickets.",
      answers: [
        "Nobody else paid. It was my uncle who paid for the tickets.",
        "Nobody else paid. It was my uncle that paid for the tickets.",
        "Nobody else paid. My uncle himself paid for the tickets.",
        "Nobody else paid. Only my uncle paid for the tickets.",
        "Nobody else paid. My uncle paid for the tickets.",
        "Nobody else paid. My uncle paid for the tickets himself.",
        "Nobody else paid. My uncle was the one who paid for the tickets."
      ],
      why: "After the person, \"only\" does not mean \"nobody else\" abroad. Say \"It was my uncle who\", or \"Only my uncle\"."
    },
    {
      t: "dictate",
      stage: 3,
      say: "What I mean is that we need more time.",
      why: "Listen for the small \"is\" after \"mean\". Without it, the sentence has no join.",
      step: 6
    },
    {
      t: "dictate",
      stage: 3,
      step: 5,
      say: "It's not the price that worries me.",
      why: "The strong word is \"price\", the idea being corrected. The real worry comes in the next sentence."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An incident review. Your manager says: \"So the deploy caused the outage.\" It did not: an expired certificate did. Correct her politely with \"It was ... that\".",
      plain: "No, certificate only caused it.",
      answers: [
        "Actually, it was an expired certificate that caused the outage.",
        "It was the expired certificate that caused the outage, not the deploy.",
        "It wasn't the deploy that caused the outage. It was an expired certificate.",
        "Actually, what caused the outage was an expired certificate."
      ],
      need: [
        {
          label: "Point at the real cause: \"It was ... that caused\", or \"What caused ... was\"",
          re: "it was (actually |really |in fact )?(an?|the|our) ([a-z]+ ){0,2}cert(ificate)?( [a-z]+)? that|what (actually |really )?caused (the outage|it) was|it was not the deploy"
        },
        {
          label: "Name the certificate",
          any: [
            "certificate",
            "cert"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"only\" after the noun to make it strong",
          any: [
            "certificate only",
            "cert only",
            "deploy only"
          ]
        }
      ],
      bad: [
        "No, the certificate only caused it.",
        "Certificate only caused the outage.",
        "No, an expired certificate caused it."
      ],
      why: "\"It was X that\" keeps the outage as the shared fact and changes only the cause. \"Actually\" in front makes the correction gentle.",
      step: 5
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A design review. Farhan thinks you are against his caching idea. You like the idea: your worry is the two-week timeline. Say both, with \"I do ...\" or \"What worries me is ...\".",
      plain: "I am agree, but timeline is problem.",
      answers: [
        "I do like the idea, but what worries me is the timeline.",
        "I do agree with the idea. What worries me is the timeline.",
        "It's not the idea that worries me. It's the timeline.",
        "I do think it is a good idea, but my only concern is the timeline."
      ],
      need: [
        {
          label: "Use an emphatic form: \"I do like / agree / think\", \"What worries me is\", or \"It's not the idea\"",
          any: [
            "i do like",
            "i do agree",
            "i do think",
            "i do see",
            "i do want",
            "i do believe",
            "i do understand",
            "what worries me is",
            "what concerns me is",
            "what i am worried about is",
            "what bothers me is",
            "it is not the idea",
            "it is the timeline that",
            "my only concern is",
            "the only thing",
            "the thing is",
            "the problem is"
          ]
        },
        {
          label: "Name the worry: the timeline",
          any: [
            "timeline",
            "two weeks",
            "two week",
            "deadline",
            "time"
          ]
        }
      ],
      avoid: [
        {
          label: "\"agree\" takes no \"am\"",
          any: [
            "am agree",
            "am agreed"
          ]
        }
      ],
      bad: [
        "I am agree, but the timeline is a problem.",
        "I agree but timeline is problem.",
        "The timeline is a problem."
      ],
      why: "\"I do like the idea\" removes the wrong guess that you are against it. \"What worries me is\" then puts the real problem last, where it is heard.",
      step: 6
    },
    {
      t: "build",
      stage: 3,
      step: 6,
      start: "We need a holiday.",
      steps: [
        {
          add: "what",
          answers: [
            "What we need is a holiday."
          ],
          bad: [
            "What we need a holiday.",
            "What we need it is a holiday."
          ]
        },
        {
          add: "really",
          answers: [
            "What we really need is a holiday."
          ],
          bad: [
            "What really we need is a holiday.",
            "What we really need a holiday."
          ]
        },
        {
          add: "not more money",
          answers: [
            "What we really need is a holiday, not more money."
          ],
          bad: [
            "What we really need is not more money a holiday.",
            "What we really need a holiday, not more money."
          ]
        }
      ],
      why: "\"What we need\" comes first, then \"is\", then the point. \"Really\" goes before \"need\". A contrast with \"not\" comes last."
    },
    {
      t: "choose",
      stage: 3,
      q: "You are opening a demo. Which line makes the audience wait for the key words?",
      options: [
        "I'd like to show you the new search today.",
        "What I'd like to show you today is the new search.",
        "The new search, I would like to show you today."
      ],
      answer: 1,
      why: "\"What ... is\" holds the point back until the end, so the last words are the ones people remember.",
      step: 6
    },
    {
      t: "say",
      stage: 3,
      step: 2,
      text: "I do like the flat, but what worries me is the rent."
    },
    {
      t: "say",
      stage: 3,
      step: 4,
      text: "It was the fuse that failed, not the fridge."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "The waiter says, \"A table for three?\" You are only two people. How do you say it?",
      options: [
        "A TABLE for two, please.",
        "A table for TWO, please.",
        "A table for two, PLEASE."
      ],
      answer: 1,
      why: "The number was wrong, so make the number strong."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "MEERA called Asha.",
        "Meera CALLED Asha.",
        "Meera called ASHA."
      ],
      right: [
        "nobody else called her",
        "she did not send a message",
        "she did not call Ravi"
      ],
      why: "The words are the same. The strong word tells you which part is new or corrected."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I do am ready to go.",
      answers: [
        "I am ready to go."
      ],
      why: "With \"am\" there is no \"do\". Say \"am\" in full and make it strong."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "\"You haven't paid for the tea.\" \"We ___ paid. Here is the bill.\"",
      answers: [
        "have"
      ],
      why: "The word \"have\" itself becomes strong, in its full form."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "It was my sister cooked this.",
      answers: [
        "It was my sister who cooked this.",
        "It was my sister that cooked this.",
        "My sister cooked this.",
        "My sister was the one who cooked this."
      ],
      why: "After the person you point at, add \"who\" or \"that\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "it",
        "wasn't",
        "me",
        "who",
        "broke",
        "the",
        "glass"
      ],
      answers: [
        "It wasn't me who broke the glass."
      ],
      why: "\"It wasn't\", then the wrong idea, then \"who\" and the fact."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "All I did ___ ask a question. (be)",
      answers: [
        "was"
      ],
      why: "It is about the past: All I did was, and then the plain verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "What I did was called the doctor.",
      answers: [
        "What I did was call the doctor.",
        "What I did was to call the doctor.",
        "I called the doctor."
      ],
      why: "After \"What I did was\", the verb is plain: call."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I will pay the bill today itself.",
      answers: [
        "I will pay the bill today.",
        "I will pay the bill by the end of today.",
        "I will pay the bill right now.",
        "I will definitely pay the bill today."
      ],
      why: "\"Itself\" after a time is an Indian habit. Make \"today\" strong with your voice."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "He has different different hats.",
      answers: [
        "He has many different hats.",
        "He has different hats.",
        "He has a lot of different hats.",
        "He has lots of different hats.",
        "He has several different hats.",
        "He has all kinds of hats.",
        "He has so many different hats."
      ],
      why: "Say \"different\" only once: many different, or a lot of different."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "I'm late. That's ___ I missed the bus.",
      options: [
        "why",
        "because"
      ],
      answer: 1,
      why: "Missing the bus is the reason, so: that's because."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "That's exactly ___ I wanted. Thank you!",
      answers: [
        "what"
      ],
      why: "\"That's what I wanted\" means: this is the thing I wanted."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Tell a friend about a day when something went wrong, at home or on a journey. Use one \"It was ... that\", one \"All I did was\" or \"What I did was\", and one \"That's why\".",
      secs: 60,
      checklist: [
        "One strong word in each sentence, and the others quick",
        "After \"did\" and after \"What I did was\", the verb is plain",
        "No \"itself\" or \"only\" after a word to make it strong"
      ],
      model: "Last month we nearly missed our flight. My wife thought I had forgotten the tickets, but I did have them. It was the taxi that came late. What I did was call the driver every five minutes. Then the road was closed. We ran to the gate, and all I wanted was a glass of water. That's why we now leave three hours early."
    },
    {
      kind: "write",
      ask: "A colleague thinks your change caused a bug. It did not. Reply on chat in three or four sentences: correct the idea politely and say what you will do.",
      min: 3,
      checklist: [
        "\"It wasn't ... that ...\", then the real cause",
        "One \"I do ...\" or \"I did ...\" to answer the doubt",
        "No \"only\" or \"itself\" after a word to make it strong"
      ],
      model: "Thanks for flagging this. I did check my change again, and it wasn't the new validation that broke the form. It was the config update from Tuesday: the field name changed there. What I can do is add a test for that field today, so that we catch this next time."
    }
  ],
  probe: [
    9,
    15,
    22
  ],
  see: [
    "t:also-only",
    "t:who-which",
    "t:order",
    "t:pronouns",
    "t:imperative",
    "t:not",
    "l:linking-words",
    "u:sn-sentence-stress",
    "u:sp-disagree",
    "u:sp-demo",
    "u:sp-opinion"
  ],
  advPractice: [
    10
  ]
};
