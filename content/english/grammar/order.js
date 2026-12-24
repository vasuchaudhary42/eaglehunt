// Grammar topic "order". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "order",
  name: "Sentence structure and word order",
  title: "Word order: who, action, what, how, where, when",
  level: "core",
  needs: [
    "parts"
  ],
  hook: "Say who, then the action, then the thing. Put nothing between the action and the thing. After that: how, where, when.",
  use: "To put your words where the listener expects them. In English the order shows who did what, so a new order can give a new meaning.",
  glance: {
    cols: [
      "Place",
      "What goes there",
      "Example"
    ],
    rows: [
      [
        "1",
        "when (only if you like)",
        "*Yesterday*"
      ],
      [
        "2",
        "who",
        "*my sister*"
      ],
      [
        "3",
        "the action",
        "*sold*"
      ],
      [
        "4",
        "the thing or person",
        "*her scooter*"
      ],
      [
        "5",
        "how",
        "*quickly*"
      ],
      [
        "6",
        "where",
        "*in the market.*"
      ],
      [
        "last",
        "when, if you did not start with it",
        "She sold it *yesterday*."
      ]
    ]
  },
  steps: [
    {
      name: "Which word comes first?",
      say: [
        "Start with *who*. Then say the *action*. Then say the *thing* or the person that receives it. Many Indian languages put the action last. English puts it in the middle."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Action",
            "Thing or person"
          ],
          rows: [
            [
              "My mother",
              "*makes*",
              "pickles."
            ],
            [
              "The dog",
              "*chased*",
              "the cat."
            ],
            [
              "We",
              "*need*",
              "a taxi."
            ],
            [
              "Rahul",
              "*is reading*",
              "the news."
            ]
          ]
        },
        {
          title: "A new order gives a new meaning",
          cols: [
            "Sentence",
            "Who did it?"
          ],
          rows: [
            [
              "*Asha* called Ravi.",
              "Asha made the call."
            ],
            [
              "*Ravi* called Asha.",
              "Ravi made the call."
            ]
          ]
        }
      ],
      not: {
        wrong: "My mother pickles makes.",
        right: "My mother makes pickles."
      },
      to: [
        "parts"
      ],
      try: [
        {
          q: "Which one is right?",
          options: [
            "The children mangoes ate.",
            "The children ate mangoes."
          ],
          answer: 1,
          why: "The action comes second, before the thing: ate mangoes."
        },
        {
          q: "\"The goat saw the tiger.\" Who saw something?",
          options: [
            "the goat",
            "the tiger"
          ],
          answer: 0,
          why: "The one before the action is the one who does it."
        },
        {
          q: "I ___.",
          options: [
            "tea like",
            "like tea"
          ],
          answer: 1,
          why: "First the action word \"like\", then the thing."
        }
      ]
    },
    {
      name: "Can I put a word between the action and the thing?",
      say: [
        "No. The action and its thing stay *side by side*. Words like *very much, well, yesterday* and *with my friend* wait until after the thing."
      ],
      tables: [
        {
          cols: [
            "Action + thing",
            "Then the rest"
          ],
          rows: [
            [
              "I *like this song*",
              "very much."
            ],
            [
              "She *speaks Kannada*",
              "well."
            ],
            [
              "We *discussed the plan*",
              "with my parents."
            ],
            [
              "He *forgot his umbrella*",
              "again."
            ],
            [
              "I *met Farhan*",
              "at the bank."
            ]
          ]
        }
      ],
      not: {
        wrong: "I like very much this song.",
        right: "I like this song very much."
      },
      try: [
        {
          q: "Which one is right?",
          options: [
            "She plays well the violin.",
            "She plays the violin well."
          ],
          answer: 1,
          why: "\"Plays\" and \"the violin\" stay together. \"Well\" comes after them."
        },
        {
          q: "We watched ___.",
          options: [
            "the match with our neighbours",
            "with our neighbours the match"
          ],
          answer: 0,
          why: "The thing you watched comes straight after \"watched\"."
        },
        {
          q: "He opened ___.",
          options: [
            "slowly the box",
            "the box slowly"
          ],
          answer: 1,
          why: "Nothing goes between \"opened\" and \"the box\"."
        }
      ]
    },
    {
      name: "Where do I put how, where and when?",
      say: [
        "After the thing, use this order: *how, where, when*. You rarely need all three. Keep the ones you have in this order."
      ],
      tables: [
        {
          cols: [
            "Who, action, thing",
            "How",
            "Where",
            "When"
          ],
          rows: [
            [
              "She sang the song",
              "beautifully",
              "at school",
              "last night."
            ],
            [
              "I left my bag",
              "(none)",
              "on the bus",
              "this morning."
            ],
            [
              "He read the letter",
              "quietly",
              "in his room",
              "(none)"
            ],
            [
              "We will be",
              "(none)",
              "in Kochi",
              "tomorrow."
            ]
          ],
          note: "The most common pair is where + when: \"in Kochi tomorrow\"."
        }
      ],
      not: {
        wrong: "I will be tomorrow at home.",
        right: "I will be at home tomorrow."
      },
      try: [
        {
          q: "They ___.",
          options: [
            "in Udaipur got married in 2019",
            "got married in Udaipur in 2019"
          ],
          answer: 1,
          why: "Who, then the action. After that, where and when."
        },
        {
          q: "She closed the door ___.",
          options: [
            "softly at night",
            "at night softly"
          ],
          answer: 0,
          why: "How comes before when."
        },
        {
          q: "My father will ___.",
          options: [
            "be at the clinic tomorrow",
            "be tomorrow at the clinic"
          ],
          answer: 0,
          why: "Where comes before when: at the clinic, then tomorrow."
        }
      ]
    },
    {
      name: "Can I start with the time?",
      say: [
        "Yes. The time has two good places: the *end*, or the *very beginning*. It never goes in the middle, between the action and the thing."
      ],
      tables: [
        {
          cols: [
            "Time at the end",
            "Time at the beginning"
          ],
          rows: [
            [
              "I pay the rent *on Monday*.",
              "*On Monday* I pay the rent."
            ],
            [
              "We had a power cut *last night*.",
              "*Last night* we had a power cut."
            ],
            [
              "She visits her aunt *every week*.",
              "*Every week* she visits her aunt."
            ]
          ],
          note: "Most of the time, use the end. Begin with the time to tell a story, or to compare: \"Yesterday I walked. Today I took a rickshaw.\""
        }
      ],
      not: {
        wrong: "I pay on Monday the rent.",
        right: "I pay the rent on Monday."
      },
      try: [
        {
          q: "Which one is right?",
          options: [
            "I tomorrow have an exam.",
            "Tomorrow I have an exam.",
            "I have tomorrow an exam."
          ],
          answer: 1,
          why: "\"Tomorrow\" can go at the beginning or at the end, but not in the middle."
        },
        {
          q: "He bought ___.",
          options: [
            "last week a guitar",
            "a guitar last week"
          ],
          answer: 1,
          why: "\"Bought\" and \"a guitar\" stay together. The time comes after."
        },
        {
          q: "After \"This morning\", how does the sentence go on?",
          options: [
            "I burnt the toast.",
            "burnt I the toast."
          ],
          answer: 0,
          why: "The time is only an extra at the front. After it, the order is the same: who, action, thing."
        }
      ]
    },
    {
      name: "I went to the market by bus yesterday: what comes after go?",
      say: [
        "With *go, come, get, walk* and *travel*, the *place* normally comes first, right after the action. Then say how you went, and then when."
      ],
      tables: [
        {
          cols: [
            "Who + action",
            "Where",
            "How",
            "When"
          ],
          rows: [
            [
              "I went",
              "to the temple",
              "on foot",
              "this morning."
            ],
            [
              "She comes",
              "here",
              "by metro",
              "every day."
            ],
            [
              "We got",
              "home",
              "safely",
              "last night."
            ],
            [
              "They are going",
              "to Madurai",
              "by train",
              "on Sunday."
            ]
          ],
          note: "Say \"go to\" a place, but no \"to\" before home, here and there."
        }
      ],
      not: {
        wrong: "We went to home by auto.",
        right: "We went home by auto."
      },
      try: [
        {
          q: "My uncle ___.",
          options: [
            "by train comes here",
            "comes here by train"
          ],
          answer: 1,
          why: "The action, then the place, and then how he travels."
        },
        {
          q: "I go ___.",
          options: [
            "to the gym on Tuesdays",
            "gym on Tuesdays"
          ],
          answer: 0,
          why: "A place after \"go\" needs \"to\". Then comes the time."
        },
        {
          q: "He came ___ at midnight.",
          options: [
            "home",
            "to home"
          ],
          answer: 0,
          why: "\"Home\" takes no \"to\" after go, come and get."
        }
      ]
    },
    {
      name: "\"That film I have seen\": can I start with the thing?",
      say: [
        "Not for a plain sentence. Start with *who*, also when the thing is on your mind first. A sentence that starts with the thing sounds like a contrast: \"that one yes, the others no\"."
      ],
      tables: [
        {
          cols: [
            "You think",
            "Say"
          ],
          rows: [
            [
              "that film: seen",
              "*I have seen* that film."
            ],
            [
              "the gas bill: paid",
              "*I have paid* the gas bill."
            ],
            [
              "your brother: know him",
              "*I know* your brother."
            ],
            [
              "this shirt: do not want",
              "*I don't want* this shirt."
            ]
          ]
        }
      ],
      tip: "\"Cricket I like, but football I don't\" is good English, because it compares two things. With nothing to compare, say \"I like cricket.\"",
      try: [
        {
          q: "A friend asks about the onions. You say: ___",
          options: [
            "I have already cut them.",
            "Them I have already cut."
          ],
          answer: 0,
          why: "Start with who: I. \"Them\" comes after the action."
        },
        {
          q: "Which one is a plain sentence?",
          options: [
            "This road I do not know.",
            "I do not know this road."
          ],
          answer: 1,
          why: "It starts with who. The other one sounds as if you compare this road with others."
        },
        {
          q: "The medicine is on the shelf. ___",
          options: [
            "My mother takes it at night.",
            "It my mother takes at night."
          ],
          answer: 0,
          why: "Who, action, thing: my mother, takes, it."
        }
      ]
    },
    {
      name: "\"My brother he works here\": how many times do I say who?",
      say: [
        "Exactly *once*. Not twice: after \"my brother\", do not add \"he\". And not zero times: if there is no person or thing, start with *It* or *There*."
      ],
      tables: [
        {
          cols: [
            "Twice or zero",
            "Once"
          ],
          rows: [
            [
              "two: my brother + he",
              "*My brother* works here."
            ],
            [
              "two: the keys + they",
              "*The keys* are in my bag."
            ],
            [
              "zero: (weather)",
              "*It* is raining."
            ],
            [
              "zero: (time, distance)",
              "*It* is late. *It* is far."
            ],
            [
              "zero: (something exists)",
              "*There* is a problem."
            ]
          ],
          note: "When you answer, keep the \"it\" too: \"Where is my cup?\" \"It is in the sink.\""
        }
      ],
      not: {
        wrong: "My aunt she lives in Surat.",
        right: "My aunt lives in Surat."
      },
      to: [
        "there-is"
      ],
      try: [
        {
          q: "___ very hot today.",
          options: [
            "Is",
            "It is"
          ],
          answer: 1,
          why: "Every sentence needs something at the start. For the weather, it is \"it\"."
        },
        {
          q: "The new teacher ___ very kind.",
          options: [
            "is",
            "he is",
            "she is"
          ],
          answer: 0,
          why: "\"The new teacher\" already says who. Do not say it again."
        },
        {
          q: "\"How was the soup?\" \"___ too salty.\"",
          options: [
            "Was",
            "It was"
          ],
          answer: 1,
          why: "\"It\" stands for the soup. In a full sentence you cannot leave it out."
        }
      ]
    },
    {
      name: "Where do always, never, also and already go?",
      say: [
        "These words go *in the middle*. One action word: put them before it. With am, is, are, was, were: after it. With two action words, like \"have seen\" or \"can help\": between the two."
      ],
      tables: [
        {
          cols: [
            "When",
            "Place",
            "Example"
          ],
          rows: [
            [
              "one action word",
              "before it",
              "She *always* locks up."
            ],
            [
              "am, is, are, was, were",
              "after it",
              "He is *never* at home."
            ],
            [
              "have, has + action",
              "between them",
              "I have *already* eaten."
            ],
            [
              "can, will + action",
              "between them",
              "We can *also* walk."
            ]
          ],
          note: "Usually, often, sometimes, just and still go here too. \"Usually\" and \"sometimes\" can also begin the sentence: \"Sometimes I walk.\""
        }
      ],
      not: {
        wrong: "Always I forget his name.",
        right: "I always forget his name."
      },
      to: [
        "also-only",
        "present"
      ],
      try: [
        {
          q: "My neighbours ___ noisy.",
          options: [
            "are always",
            "always are"
          ],
          answer: 0,
          why: "After \"are\", not before it."
        },
        {
          q: "She ___ meat.",
          options: [
            "eats never",
            "never eats"
          ],
          answer: 1,
          why: "One action word: \"never\" goes before it."
        },
        {
          q: "You can ___ me for help.",
          options: [
            "always ask",
            "ask always"
          ],
          answer: 0,
          why: "There are two action words, \"can\" and \"ask\". \"Always\" goes between them."
        }
      ]
    },
    {
      name: "Give me the salt, or give the salt to me?",
      say: [
        "With *give, send, show, tell, bring*: say the person first, with no \"to\". Or say the thing first, then *to* + the person. With *it* and *them*, the thing goes first."
      ],
      tables: [
        {
          cols: [
            "Person first",
            "Thing first + to"
          ],
          rows: [
            [
              "Give *me* the salt.",
              "Give the salt *to me*."
            ],
            [
              "Show *her* your photos.",
              "Show your photos *to her*."
            ],
            [
              "(not with \"it\")",
              "Give it *to me*."
            ]
          ]
        },
        {
          title: "Only one way: thing first",
          cols: [
            "Verb",
            "Example"
          ],
          rows: [
            [
              "explain",
              "Explain the game *to me*."
            ],
            [
              "say",
              "Say sorry *to her*."
            ],
            [
              "suggest",
              "Can you suggest a good book *to him*?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Please give to me the salt.",
        right: "Please give me the salt."
      },
      try: [
        {
          q: "Can you ___?",
          options: [
            "explain me this word",
            "explain this word to me"
          ],
          answer: 1,
          why: "\"Explain\" takes the thing first, then \"to\" and the person."
        },
        {
          q: "These are her keys. Please ___.",
          options: [
            "give them to her",
            "give to her them"
          ],
          answer: 0,
          why: "With \"them\", the thing comes first, then \"to her\"."
        },
        {
          q: "He told ___.",
          options: [
            "to us a story",
            "us a story"
          ],
          answer: 1,
          why: "When the person comes first, there is no \"to\"."
        }
      ]
    },
    {
      name: "How does the order change in a question?",
      say: [
        "A helper word such as *is, are, do, did* or *can* moves in front of who. But when the question sits *inside* another sentence, the order is normal again."
      ],
      tables: [
        {
          cols: [
            "Normal sentence",
            "Question"
          ],
          rows: [
            [
              "The bank *is* open.",
              "*Is the bank* open?"
            ],
            [
              "You *can* swim.",
              "*Can you* swim?"
            ],
            [
              "She works here.",
              "*Does she* work here?"
            ]
          ]
        },
        {
          title: "A question inside a sentence",
          cols: [
            "Question",
            "Inside"
          ],
          rows: [
            [
              "Where *is the bank*?",
              "Do you know where *the bank is*?"
            ],
            [
              "What *does he* want?",
              "I don't know what *he wants*."
            ]
          ]
        }
      ],
      not: {
        wrong: "Can you tell me where is the exit?",
        right: "Can you tell me where the exit is?"
      },
      to: [
        "ask",
        "indirect-q"
      ],
      try: [
        {
          q: "Which question is right?",
          options: [
            "When your exam is?",
            "When is your exam?"
          ],
          answer: 1,
          why: "In a question, \"is\" comes before \"your exam\"."
        },
        {
          q: "I don't remember where ___.",
          options: [
            "did I park",
            "I parked"
          ],
          answer: 1,
          why: "The question is inside another sentence, so the order is normal and there is no \"did\"."
        },
        {
          q: "Do you know what time ___?",
          options: [
            "it is",
            "is it"
          ],
          answer: 0,
          why: "\"Do you know\" is the question already. After it, the order is normal: it is."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I'll wash the dishes later.",
        "She always leaves the lights on.",
        "Give me the remote, please.",
        "We watched a film at home last night."
      ]
    },
    {
      name: "On the phone and in messages",
      ex: [
        "I'll call you in the evening.",
        "Send it to me on WhatsApp.",
        "I've already told her.",
        "I'm at the station now."
      ]
    },
    {
      name: "Travelling",
      ex: [
        "We're going to Mysuru by car on Friday.",
        "I left my jacket on the train.",
        "Do you know where the exit is?",
        "It's very crowded today."
      ]
    },
    {
      name: "At work",
      ex: [
        "I sent the email this morning.",
        "I'll be in the office tomorrow.",
        "Can you explain this to me?",
        "I've already read the report."
      ]
    }
  ],
  talk: {
    title: "A short talk: a lost phone",
    lines: [
      [
        "Neha",
        "I *left my phone* in the taxi *this morning*!"
      ],
      [
        "Arjun",
        "Oh no. *Have you* called the driver?"
      ],
      [
        "Neha",
        "I don't know what his number *is*. *It was* a green taxi."
      ],
      [
        "Arjun",
        "Did he give *you a bill*?"
      ],
      [
        "Neha",
        "Yes, and I *still* have it. Here."
      ],
      [
        "Arjun",
        "Show *it to me*. Look, the number is at the top."
      ],
      [
        "Neha",
        "You *always* find the answer. I *like you very much*!"
      ],
      [
        "Arjun",
        "Call him first. Then thank me *properly tomorrow*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Writing an email, a ticket or an update",
        r: "The reader cannot stop you and ask who did what. Subject, verb, object, then how, where, when.",
        ex: [
          "We discussed the new timeline with the client.",
          "I tested the fix carefully on staging yesterday.",
          "Meera fixed the bug on the test server."
        ]
      },
      {
        name: "Introducing yourself",
        r: "Start with \"I am\" or \"My name is\", so the sentence has a subject and a verb.",
        ex: [
          "I'm Vikram, and I work in the payments team.",
          "I'm Vikram, from the payments team."
        ]
      },
      {
        name: "Saying where and when in one sentence",
        r: "Place before time, and both after the object. The time can also come first, to set the scene.",
        ex: [
          "We met the client in Pune last week.",
          "I will be in the office tomorrow.",
          "On Friday we release the app."
        ]
      },
      {
        name: "Asking someone to send, show or give",
        r: "Say the person first, or the thing first with \"to\". With \"it\" or \"them\", the thing comes first.",
        ex: [
          "Please send me the logs.",
          "Please send the logs to me.",
          "Please send it to me."
        ]
      },
      {
        name: "Stressing or correcting one word",
        r: "Keep the order and make the word strong with your voice. Do not move it to the front.",
        ex: [
          "I sent it YESterday. (not today)",
          "I have already sent that report.",
          "MEEra fixed it. (not Rohan)"
        ]
      }
    ],
    no: [
      {
        name: "A question: a helper verb moves to the front",
        ex: "When did the build fail?",
        t: "ask"
      },
      {
        name: "A question inside a sentence",
        ex: "Do you know where the file is?",
        t: "indirect-q"
      },
      {
        name: "Where also, only, even and just go",
        ex: "She also reviews my code.",
        t: "also-only"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "subject",
      verb: "verb",
      what: "object",
      small: "how",
      ask: "where",
      when: "when"
    },
    frames: [
      {
        tab: "Basic",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "tested"
          ],
          [
            "what",
            "the fix"
          ]
        ],
        end: ".",
        say: "We tested the fix.",
        note: "Subject, verb, object. The verb and its object stay together: nothing goes between them."
      },
      {
        tab: "How",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "tested"
          ],
          [
            "what",
            "the fix"
          ],
          [
            "small",
            "carefully"
          ]
        ],
        end: ".",
        say: "We tested the fix carefully.",
        note: "How comes after the object. A common slip is \"We tested carefully the fix\"."
      },
      {
        tab: "Where, when",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "tested"
          ],
          [
            "what",
            "the fix"
          ],
          [
            "small",
            "carefully"
          ],
          [
            "ask",
            "on staging"
          ],
          [
            "when",
            "yesterday"
          ]
        ],
        end: ".",
        say: "We tested the fix carefully on staging yesterday.",
        note: "After the object: how, where, when. You rarely need all three, but the order holds."
      },
      {
        tab: "Time first",
        blocks: [
          [
            "when",
            "yesterday"
          ],
          [
            "who",
            "we"
          ],
          [
            "verb",
            "tested"
          ],
          [
            "what",
            "the fix"
          ],
          [
            "small",
            "carefully"
          ],
          [
            "ask",
            "on staging"
          ]
        ],
        end: ".",
        say: "Yesterday we tested the fix carefully on staging.",
        note: "The time can also jump to the very start, to set the scene. It never goes in the middle."
      },
      {
        tab: "Go, come",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "came"
          ],
          [
            "ask",
            "to the office"
          ],
          [
            "small",
            "by metro"
          ],
          [
            "when",
            "today"
          ]
        ],
        end: ".",
        say: "I came to the office by metro today.",
        note: "With go, come and reach, the place comes straight after the verb. Then how, then when."
      }
    ]
  },
  form: [
    [
      "subject + verb + object",
      "the base order",
      "Meera fixed the bug."
    ],
    [
      "+ how",
      "after the object",
      "Meera fixed the bug quickly."
    ],
    [
      "+ where",
      "after how",
      "Meera fixed the bug on the test server."
    ],
    [
      "+ when",
      "last, or first",
      "Meera fixed the bug yesterday. Yesterday Meera fixed the bug."
    ],
    [
      "how, where and when together",
      "in that order",
      "She explained the design clearly in the review yesterday."
    ],
    [
      "go, come, reach + a place",
      "the place first, then how, then when",
      "I came to the office by metro today."
    ],
    [
      "also, always, never, already",
      "before the main verb; after be; after the first helper",
      "She also tested it. She is also a reviewer. I have already sent it."
    ],
    [
      "a person and a thing",
      "person first; or thing + to / for + person",
      "Send me the file. Send the file to me."
    ],
    [
      "with it or them",
      "it / them first, then to + person",
      "Send it to me."
    ],
    [
      "a question",
      "a helper before the subject",
      "Did Meera fix the bug?"
    ],
    [
      "a question inside a sentence",
      "back to subject + verb",
      "I do not know where the file is."
    ]
  ],
  rules: [
    {
      r: "probably, definitely and certainly go after the first helper verb, but before a negative one.",
      ex: [
        "I will probably join late.",
        "I probably won't join today.",
        "She has definitely seen the email.",
        "It definitely doesn't work on mobile."
      ],
      not: "I won't probably join today.",
      more: true
    },
    {
      r: "Put the long part last. If the thing is long, say the person first. If the subject would be very long, start with \"It\".",
      ex: [
        "Please send me the list of tickets that are still open.",
        "It is hard to find the root cause of this crash.",
        "I sent the client a summary of all the changes."
      ],
      more: true
    },
    {
      r: "\"Only\" goes before the word it limits. In speech, people often put it before the verb and make the other word strong with the voice.",
      ex: [
        "Only Meera has the key. (nobody else)",
        "I met him only yesterday.",
        "I only met him YESterday. (in speech)"
      ],
      more: true
    },
    {
      r: "A word in -ly for \"how\" can also go before the verb. It is common in stories and in formal writing.",
      ex: [
        "She quietly closed the door.",
        "He carefully opened the parcel."
      ],
      more: true
    },
    {
      r: "After \"never\", \"not only\" or \"rarely\" at the very start, the order is like a question. This is formal and rare in speech.",
      ex: [
        "Never have I seen such rain.",
        "Not only did he come late, he also forgot the cake."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "A person and a thing: two right orders",
      cols: [
        "person first",
        "thing first, then to or for"
      ],
      rows: [
        [
          "Please send me the logs.",
          "Please send the logs to me.",
          "Same meaning. The last part is the news: the logs, or me."
        ],
        [
          "She showed the client the demo.",
          "She showed the demo to the client.",
          "Both are right."
        ],
        [
          "I booked you a room.",
          "I booked a room for you.",
          "buy, book, get, make and find take \"for\"."
        ],
        [
          "(rare)",
          "Please send it to me.",
          "With \"it\" or \"them\", use the second order."
        ],
        [
          "(not possible)",
          "Could you explain the error to me?",
          "explain, describe, suggest and say take only the second order."
        ],
        [
          "Send me the list of all open tickets.",
          "(heavy, but right)",
          "A long thing goes last, so say the person first."
        ]
      ],
      tip: "Not sure? Say the thing first and add \"to\". It is right with almost every verb."
    }
  ],
  say: [
    {
      r: "The strongest word of a sentence is usually the last important one. Put the new information last, and the stress falls on it by itself.",
      ex: [
        "We release the app on FRIday. (the news is the day)",
        "On Friday we release the APP. (the news is the app)"
      ]
    },
    {
      r: "To correct or to contrast, English keeps the order and makes one word strong. It does not move the word, and it does not add \"only\" after it.",
      ex: [
        "MEEra fixed it. (not Rohan)",
        "Meera FIXED it. (she did not just report it)",
        "I sent it YESterday. (not today)"
      ]
    },
    {
      r: "After a time or a place at the start, make a short pause. In writing, a comma is common after a long opening.",
      ex: [
        "On Friday | we release the app.",
        "After the client call, we changed the plan."
      ]
    },
    {
      r: "Do not pause between the verb and its object. Say them as one group, and pause after it if you need to.",
      ex: [
        "We discussed the issue | with the client.",
        "I sent the report | on Monday."
      ]
    }
  ],
  traps: [
    {
      wrong: "I like very much my new house.",
      right: "I like my new house very much.",
      note: "Nothing goes between the action and its thing. \"Very much\" comes at the end. (Step 2)"
    },
    {
      wrong: "That bill I have already paid.",
      right: "I have already paid that bill.",
      note: "To begin with the thing is a habit from Indian languages. In English it sounds like a contrast: that bill, but not the others. (Step 6)",
      habit: true
    },
    {
      wrong: "My father he is sleeping.",
      right: "My father is sleeping.",
      note: "Say who only once. \"My father\" and \"he\" are the same person. (Step 7)",
      habit: true
    },
    {
      wrong: "I will be tomorrow in Delhi.",
      right: "I will be in Delhi tomorrow.",
      note: "Where comes before when. (Step 3)"
    },
    {
      wrong: "Always he comes late.",
      right: "He always comes late.",
      note: "\"Always\" goes before the action word. It does not begin a plain sentence. (Step 8)"
    },
    {
      wrong: "Is very cold outside.",
      right: "It is very cold outside.",
      note: "For the weather, the time and the distance, begin with \"it\". (Step 7)"
    },
    {
      wrong: "Please explain me the rules.",
      right: "Please explain the rules to me.",
      note: "\"Explain\" takes the thing first, then \"to\" and the person. (Step 9)"
    },
    {
      wrong: "I met him yesterday only.",
      right: "I met him only yesterday.",
      note: "\"Yesterday only\" is an Indian way to make the time strong. Elsewhere \"only\" or \"just\" comes before the time.",
      habit: true
    },
    {
      wrong: "Do you know where is the lift?",
      right: "Do you know where the lift is?",
      note: "A question inside a sentence has the normal order. (Step 10)"
    },
    {
      wrong: "Myself Vikram, living in Pune.",
      right: "I'm Vikram, and I live in Pune.",
      note: "A sentence needs who and a verb: \"I am\". \"Myself Vikram\" is common in India and puzzles other listeners. (Step 7)",
      habit: true
    }
  ],
  practice: [
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "Vikram",
        "washed",
        "the",
        "car",
        "yesterday"
      ],
      answers: [
        "Vikram washed the car yesterday.",
        "Yesterday Vikram washed the car."
      ],
      why: "Who, action, thing. The time goes at the end or at the beginning."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Which one is right?",
      options: [
        "I love very much this city.",
        "I love this city very much."
      ],
      answer: 1,
      why: "Keep \"love\" and \"this city\" together. \"Very much\" comes after."
    },
    {
      t: "place",
      stage: 2,
      step: 8,
      words: [
        "Joseph",
        "misses",
        "a",
        "match."
      ],
      gap: 1,
      word: "never",
      why: "Words like \"never\" go right before the action word: never misses."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "We pay on Friday the milkman.",
      answers: [
        "We pay the milkman on Friday.",
        "On Friday we pay the milkman."
      ],
      why: "The time cannot split the action from the person who receives it. Put it at the end or at the beginning."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "I",
        "will",
        "be",
        "in",
        "Chennai",
        "next",
        "week"
      ],
      answers: [
        "I will be in Chennai next week.",
        "Next week I will be in Chennai."
      ],
      why: "Where comes before when: in Chennai, then next week. The time may also start the sentence.",
      step: 3
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "The plumber he fixed two taps.",
      answers: [
        "The plumber fixed two taps.",
        "He fixed two taps."
      ],
      why: "Say who only once. After \"The plumber\" there is no \"he\"."
    },
    {
      t: "place",
      stage: 2,
      step: 8,
      words: [
        "The",
        "shop",
        "is",
        "closed",
        "on",
        "Mondays."
      ],
      gap: 3,
      word: "also",
      why: "With am, is or are, the word goes after it: is also closed."
    },
    {
      t: "choose",
      stage: 1,
      q: "Which sentence says that nobody else has the key?",
      options: [
        "Only Meera has the key.",
        "Meera only has the key.",
        "Meera has only the key."
      ],
      answer: 0,
      why: "\"Only\" limits the word after it. \"Only Meera\" means Meera and nobody else."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "We can ___ it at home. It is cheaper. (make, also)",
      answers: [
        "also make"
      ],
      why: "There are two action words, \"can\" and \"make\". \"Also\" goes between them: can also make."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "Farhan he cooked very well the fish.",
      answers: [
        "Farhan cooked the fish very well.",
        "He cooked the fish very well."
      ],
      why: "Say who once, so no \"he\". Keep \"cooked\" and \"the fish\" together, then \"very well\"."
    },
    {
      t: "order",
      stage: 3,
      step: 8,
      tiles: [
        "we",
        "can",
        "also",
        "visit",
        "your",
        "aunt",
        "in",
        "Mumbai",
        "next",
        "month"
      ],
      answers: [
        "We can also visit your aunt in Mumbai next month.",
        "Next month we can also visit your aunt in Mumbai.",
        "Also, we can visit your aunt in Mumbai next month."
      ],
      also: [
        "Also, next month we can visit your aunt in Mumbai.",
        "We can visit your aunt in Mumbai next month also."
      ],
      why: "\"Also\" goes after \"can\". Then the person you visit, then where, then when."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "I drink in the morning my tea always.",
      answers: [
        "I always drink my tea in the morning.",
        "In the morning I always drink my tea."
      ],
      why: "\"Always\" goes before the action word. The time cannot split \"drink\" from \"my tea\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"The doctor called Rohan.\" Who made the call?",
      options: [
        "the doctor",
        "Rohan",
        "we cannot tell"
      ],
      answer: 0,
      why: "The one before the action does it, so the doctor made the call. Change the two names, and the meaning changes too."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "Someone asks: \"When do you leave for Goa?\" Which answer puts the news at the end?",
      options: [
        "We leave for Goa on Friday.",
        "On Friday we leave for Goa."
      ],
      answer: 0,
      why: "The day is the news, and the end of the sentence is the strongest place. \"On Friday\" at the beginning only prepares the listener."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"That film I have seen.\" How does this order sound outside India?",
      options: [
        "like a contrast: that one, but not the others",
        "like a plain sentence about a film",
        "like a polite question"
      ],
      answer: 0,
      why: "To begin with the thing is rare in English, and it shows a contrast. For a plain sentence, say \"I have seen that film.\""
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "We discussed with my uncle the wedding.",
      answers: [
        "We discussed the wedding with my uncle."
      ],
      why: "\"The wedding\" comes straight after \"discussed\". \"With my uncle\" waits until after it."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "she",
        "read",
        "the",
        "poem",
        "clearly",
        "at",
        "school",
        "yesterday"
      ],
      answers: [
        "She read the poem clearly at school yesterday.",
        "Yesterday she read the poem clearly at school."
      ],
      also: [
        "She clearly read the poem at school yesterday.",
        "Yesterday she clearly read the poem at school.",
        "Yesterday at school she read the poem clearly.",
        "At school yesterday she read the poem clearly."
      ],
      why: "After the thing: how (clearly), where (at school), when (yesterday). The time may also come first."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "The photos are lovely. Please send ___ tonight. (them, me)",
      answers: [
        "them to me"
      ],
      why: "With \"it\" or \"them\", the thing comes first, then \"to\" and the person: send them to me."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I won't probably come to the party.",
      answers: [
        "I probably won't come to the party.",
        "I will probably not come to the party."
      ],
      why: "\"Probably\" stands before \"won't\" and \"don't\". With the full form it goes after \"will\": will probably not."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "That book I have already read it.",
      answers: [
        "I have already read that book.",
        "I already read that book.",
        "I have read that book already."
      ],
      why: "Start with who, \"I\". Then the action, then the thing. Name the thing only once: \"that book\", with no \"it\"."
    },
    {
      t: "dictate",
      stage: 3,
      step: 8,
      say: "We also met your brother at the market last night.",
      why: "Listen for the order: \"also\" before the action, then the person you met, then where, then when."
    },
    {
      t: "say",
      stage: 2,
      step: 4,
      text: "On Friday, we leave for Goa. We leave for Goa on Friday.",
      why: "Make a short pause after \"On Friday\" in the first sentence. In the second, let \"Friday\" be the strongest word."
    },
    {
      t: "build",
      stage: 3,
      step: 3,
      start: "She sang the song.",
      why: "The action and its thing stay together. How, where and when follow in that order, and \"also\" stands before the action word.",
      steps: [
        {
          add: "beautifully",
          answers: [
            "She sang the song beautifully.",
            "She beautifully sang the song."
          ],
          bad: [
            "She sang beautifully the song."
          ]
        },
        {
          add: "at the wedding",
          answers: [
            "She sang the song beautifully at the wedding.",
            "She beautifully sang the song at the wedding.",
            "At the wedding, she sang the song beautifully."
          ],
          bad: [
            "She sang beautifully at the wedding the song.",
            "She sang at the wedding the song beautifully."
          ]
        },
        {
          add: "yesterday",
          answers: [
            "She sang the song beautifully at the wedding yesterday.",
            "Yesterday she sang the song beautifully at the wedding.",
            "She beautifully sang the song at the wedding yesterday.",
            "Yesterday she beautifully sang the song at the wedding.",
            "At the wedding yesterday, she sang the song beautifully."
          ],
          bad: [
            "She sang yesterday the song beautifully at the wedding.",
            "She yesterday sang the song beautifully at the wedding."
          ]
        },
        {
          add: "also",
          answers: [
            "She also sang the song beautifully at the wedding yesterday.",
            "Yesterday she also sang the song beautifully at the wedding.",
            "Also, she sang the song beautifully at the wedding yesterday.",
            "At the wedding yesterday, she also sang the song beautifully.",
            "She also beautifully sang the song at the wedding yesterday."
          ],
          bad: [
            "She sang also the song beautifully at the wedding yesterday."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A status line in the team channel. Say the same thing in the standard order.",
      plain: "The login bug I fixed yesterday only, and to QA I will send the build today.",
      answers: [
        "I fixed the login bug only yesterday, and I will send the build to QA today.",
        "I fixed the login bug yesterday, and I will send the build to QA today.",
        "I fixed the login bug just yesterday, and today I will send the build to QA.",
        "I fixed the login bug yesterday and will send QA the build today."
      ],
      need: [
        {
          label: "Subject, verb, object: \"I fixed the login bug\"",
          any: [
            "i fixed the login bug",
            "i have fixed the login bug",
            "we fixed the login bug",
            "i just fixed the login bug",
            "i only fixed the login bug",
            "we have fixed the login bug"
          ]
        },
        {
          label: "The build and QA after the verb: \"send the build to QA\"",
          re: "\\bbuild (over |goes |will go |is going )?(today )?(to|with) (the )?qa\\b|\\bqa (team )?(the|a) (new )?build\\b|\\bqa (team )?will (get|have|receive) the (new )?build\\b"
        }
      ],
      avoid: [
        {
          label: "Not \"yesterday only\": say \"only yesterday\", \"just yesterday\" or \"yesterday\"",
          any: [
            "yesterday only"
          ]
        },
        {
          label: "Start each part with the subject, not the object",
          any: [
            "bug i fixed",
            "to qa i will",
            "to qa i am",
            "the build i will",
            "to qa the build",
            "send to qa",
            "to qa the new build"
          ]
        }
      ],
      bad: [
        "The login bug I fixed yesterday, and to QA I will send the build today.",
        "I fixed the login bug yesterday only, and I will send the build to QA today.",
        "I fixed yesterday the login bug, and I will send to QA the build today."
      ],
      why: "Subject first, then the verb and its object together. \"only\" stands before \"yesterday\", not after it.",
      step: 6
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "Hi Asha, the keys I have got now. I will tomorrow bring them.",
      answers: [
        "Hi Asha, I have got the keys now. I will bring them tomorrow.",
        "Hi Asha, I have got the keys now. Tomorrow I will bring them.",
        "Hi Asha, I have the keys now. I will bring them tomorrow.",
        "Hi Asha, I have the keys now. Tomorrow I will bring them.",
        "Hi Asha, I now have the keys. I will bring them tomorrow.",
        "Hi Asha, I have now got the keys. I will bring them tomorrow.",
        "Hi Asha, now I have got the keys. I will bring them tomorrow.",
        "Hi Asha, now I have the keys. I will bring them tomorrow."
      ],
      why: "Each sentence starts with who: \"I\". The time \"tomorrow\" goes at the end or at the beginning, not between \"will\" and \"bring\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 2,
      q: "Which message reads best?",
      options: [
        "The cake we ordered yesterday, and the flowers today we will buy.",
        "We ordered the cake yesterday, and we will buy the flowers today.",
        "We ordered yesterday the cake, and we will buy today the flowers."
      ],
      answer: 1,
      why: "Each half is who, action, thing, time. One of the others begins with the things, and one splits each action from its thing."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I am new to this game. Could you explain ___? (the rules, me)",
      answers: [
        "the rules to me"
      ],
      why: "\"Explain\" takes the thing first, then \"to\" and the person. It never takes the person first."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "My sister the window closed.",
      answers: [
        "My sister closed the window.",
        "My sister has closed the window."
      ],
      why: "The action comes second, before the thing: closed the window."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "we",
        "went",
        "to",
        "Ooty",
        "by",
        "bus",
        "last",
        "summer"
      ],
      answers: [
        "We went to Ooty by bus last summer.",
        "Last summer we went to Ooty by bus."
      ],
      also: [
        "We went by bus to Ooty last summer.",
        "Last summer we went by bus to Ooty."
      ],
      why: "After \"went\" comes the place, then how you travelled, then when."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "My cousin comes to here by metro every day.",
      answers: [
        "My cousin comes here by metro every day.",
        "Every day my cousin comes here by metro.",
        "My cousin comes here every day by metro."
      ],
      why: "\"Here\", \"there\" and \"home\" take no \"to\" after come, go and get."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "It's late. Let's go ___. (home or to home)",
      answers: [
        "home"
      ],
      why: "\"Home\" takes no \"to\" after go, come and get."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Is raining. Take an umbrella.",
      answers: [
        "It is raining. Take an umbrella."
      ],
      why: "For the weather, begin with \"it\". A sentence cannot begin with \"is\" unless it is a question."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Can you give to me your number?",
      answers: [
        "Can you give me your number?",
        "Can you give your number to me?"
      ],
      why: "When the person comes straight after \"give\", there is no \"to\"."
    },
    {
      t: "order",
      stage: 2,
      step: 10,
      tiles: [
        "where",
        "did",
        "you",
        "buy",
        "those",
        "shoes"
      ],
      end: "?",
      answers: [
        "Where did you buy those shoes?"
      ],
      why: "The question word, then \"did\", then who, then the action and the thing."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "Can you tell me where is the ticket office?",
      answers: [
        "Can you tell me where the ticket office is?"
      ],
      why: "The question is inside another sentence, so the order is normal: the ticket office is."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "I don't know what time ___. (it, is)",
      answers: [
        "it is"
      ],
      why: "After \"I don't know\", the order is normal: it is, not \"is it\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your last weekend. Say what you did, where and when. Begin one sentence with the time, and use \"also\" or \"always\" once.",
      min: 5,
      checklist: [
        "Nothing stands between an action and its thing",
        "Where comes before when",
        "\"Also\" or \"always\" stands before the action word, or after am, is, are, was, were"
      ],
      model: "On Saturday I cleaned the house with my wife. We had lunch at a small restaurant near the lake at two. I also bought a school bag for my son. On Sunday we went to my parents' house by car. My mother always cooks too much food, so we brought some of it home in the evening."
    },
    {
      kind: "speak",
      ask: "Introduce yourself and your week in about 30 seconds: who you are, what you built, and where and when you released it. Start every sentence with the subject or with a time.",
      secs: 40,
      checklist: [
        "You started with \"I am\" or \"My name is\"",
        "No sentence started with its object",
        "You said where before when"
      ],
      model: "I'm Vikram, and I work on the payments team. This week I built the refund screen. We tested it on staging on Wednesday. Yesterday we released it to ten percent of our users. I'm also helping the support team with the new dashboard."
    }
  ],
  probe: [
    4,
    12,
    16
  ],
  see: [
    "t:parts",
    "t:also-only",
    "t:ask",
    "t:indirect-q",
    "t:let-make",
    "t:be",
    "t:emphasis",
    "u:sn-sentence-stress",
    "u:sn-pause-pace"
  ],
  advPractice: [
    8,
    19
  ]
};
