// Grammar topic "get-done". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every way to join one part from each list: for long "fix" answers, so that no right version is refused.
const each = (...lists) => lists.reduce((acc, l) => acc.flatMap(a => l.map(b => a + b)), ['']);

module.exports = {
  v: 2,
  id: "get-done",
  name: "Get-passive and causative: get done, have something done",
  title: "get fixed, get paid, get it done",
  level: "next",
  needs: [
    "passive"
  ],
  hook: "\"I got paid\": it happened to me. \"I got my hair cut\": someone did it for me. In both, the verb at the end is the third form.",
  use: "For saying in everyday speech that something happened to you, that you had a job done by someone else, or that you will finish a job.",
  glance: {
    cols: [
      "You mean",
      "Say",
      "Example"
    ],
    rows: [
      [
        "It happened to me",
        "got + third form",
        "I *got stuck* in the lift."
      ],
      [
        "Someone did it for me",
        "got or had + thing + third form",
        "I *got* my watch *repaired*."
      ],
      [
        "I name the person",
        "get + person + *to*",
        "I'll *get* Ravi *to help*."
      ],
      [
        "I name the person",
        "have + person + plain verb",
        "I'll *have* Ravi *help*."
      ],
      [
        "I will finish it",
        "get + thing + done",
        "I'll *get* it *done* today."
      ],
      [
        "I want this result",
        "want, need + thing + third form",
        "I *need* this *washed*."
      ]
    ]
  },
  steps: [
    {
      name: "What does I got paid mean?",
      say: [
        "*Got* + the third form says that something happened to a person or thing. It means the same as \"was\", but it is for everyday speech: \"I got paid\" is \"I was paid\". Many pairs are used every day."
      ],
      tables: [
        {
          cols: [
            "Everyday pair",
            "Example"
          ],
          rows: [
            [
              "get paid, hired, fired",
              "He *got fired* last month."
            ],
            [
              "get stuck, lost, delayed",
              "We *got lost* near the old fort."
            ],
            [
              "get hurt, bitten, hit, caught",
              "She *got bitten* by a dog."
            ],
            [
              "get stolen, broken, damaged",
              "My sunglasses *got broken*."
            ],
            [
              "get married, engaged, divorced",
              "They *got married* in Udaipur."
            ],
            [
              "get dressed, started",
              "Wait, I need to *get dressed*."
            ]
          ]
        }
      ],
      not: {
        wrong: "My cousin got marry last month.",
        right: "My cousin got married last month."
      },
      to: [
        "passive"
      ],
      try: [
        {
          q: "\"My uncle got robbed on the train.\" What happened?",
          options: [
            "Someone robbed my uncle",
            "My uncle robbed someone"
          ],
          answer: 0,
          why: "\"Got robbed\" means that it was done to him."
        },
        {
          q: "We got ___ in the rain.",
          options: [
            "catch",
            "caught",
            "catching"
          ],
          answer: 1,
          why: "After \"got\" comes the third form: caught."
        },
        {
          q: "\"Let's get started.\" What does this mean?",
          options: [
            "Let's stop",
            "Let's go home",
            "Let's begin"
          ],
          answer: 2,
          why: "\"Get started\" is a fixed pair for \"begin\"."
        }
      ]
    },
    {
      name: "How do I use it for now, usually and later?",
      say: [
        "Only *get* changes. The third form stays the same. After will, can, might and to, say plain *get*."
      ],
      tables: [
        {
          cols: [
            "When",
            "get",
            "Example"
          ],
          rows: [
            [
              "usually",
              "get, gets",
              "She *gets paid* on Fridays."
            ],
            [
              "now, or a fixed plan",
              "am, is, are getting",
              "They'*re getting* married in May."
            ],
            [
              "finished",
              "got",
              "The match *got cancelled*."
            ],
            [
              "news, up to now",
              "has got, have got",
              "My bag *has got lost*."
            ],
            [
              "later",
              "will get",
              "Hurry, or you'*ll get left* behind."
            ],
            [
              "may happen",
              "can get, might get",
              "You *might get hurt*."
            ]
          ],
          note: "In American English, \"has gotten\" is common: My bag has gotten lost."
        }
      ],
      not: {
        wrong: "You will got wet and fall ill.",
        right: "You will get wet and fall ill."
      },
      try: [
        {
          q: "Drive slowly, or you will ___ stopped by the police.",
          options: [
            "got",
            "get"
          ],
          answer: 1,
          why: "After \"will\" comes the plain verb: get."
        },
        {
          q: "He ___ paid every Saturday.",
          options: [
            "gets",
            "get",
            "getting"
          ],
          answer: 0,
          why: "\"Every Saturday\" is usual, and \"he\" takes -s: gets."
        },
        {
          q: "My brother ___ married next week.",
          options: [
            "got",
            "is getting"
          ],
          answer: 1,
          why: "It is a fixed plan: is getting."
        }
      ]
    },
    {
      name: "How do I say no and ask questions?",
      say: [
        "Here *get* is a normal verb. So say no with don't, doesn't or *didn't*, and ask with do, does or *did*. After them, say plain *get*, never \"got\"."
      ],
      tables: [
        {
          cols: [
            "Say it",
            "Say no",
            "Ask"
          ],
          rows: [
            [
              "I *get* paid today.",
              "I *don't get* paid today.",
              "*Do* you *get* paid today?"
            ],
            [
              "It *gets* used a lot.",
              "It *doesn't get* used a lot.",
              "*Does* it *get* used a lot?"
            ],
            [
              "He *got* hurt.",
              "He *didn't get* hurt.",
              "*Did* he *get* hurt?"
            ]
          ]
        },
        {
          title: "With a question word",
          cols: [
            "Question word",
            "do, does, did",
            "Who",
            "get"
          ],
          rows: [
            [
              "When",
              "*did*",
              "you",
              "*get* married?"
            ],
            [
              "How",
              "*did*",
              "it",
              "*get* broken?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Did your car got damaged?",
        right: "Did your car get damaged?"
      },
      try: [
        {
          q: "Luckily, nobody was in the car. We ___ hurt.",
          options: [
            "didn't got",
            "didn't get",
            "got not"
          ],
          answer: 1,
          why: "After \"didn't\" comes the plain verb: get."
        },
        {
          q: "How ___ lost?",
          options: [
            "did they get",
            "they got",
            "did they got"
          ],
          answer: 0,
          why: "\"Did\", then the people, then plain \"get\"."
        },
        {
          q: "\"Did you get paid?\" \"Yes, I ___.\"",
          options: [
            "got",
            "get",
            "did"
          ],
          answer: 2,
          why: "A \"did\" question gets a \"did\" answer."
        }
      ]
    },
    {
      name: "Do I say was or got?",
      say: [
        "For an *event* in speech, both are right. \"Got\" often adds a feeling: luck, bad luck or surprise. For how things *are*, and for formal writing, use *is* or *was*, not \"got\"."
      ],
      tables: [
        {
          cols: [
            "is, was: how things are, or formal",
            "got: an event, in speech"
          ],
          rows: [
            [
              "The park *is closed* on Mondays.",
              "The park *got closed* after the storm."
            ],
            [
              "Your application *has been accepted*.",
              "I *got accepted*! I start in June."
            ],
            [
              "He *is loved* by everyone.",
              "(not with love, like, know, own, need)"
            ]
          ]
        }
      ],
      not: {
        wrong: "This land got owned by my family.",
        right: "This land is owned by my family."
      },
      try: [
        {
          q: "Tamil ___ by many people here.",
          options: [
            "is known",
            "gets known"
          ],
          answer: 0,
          why: "\"Know\" is not an event, so it does not take \"get\"."
        },
        {
          q: "Which line fits a formal letter?",
          options: [
            "Your form got rejected.",
            "Your form has been rejected."
          ],
          answer: 1,
          why: "In a formal letter, use \"has been\" or \"was\". \"Got\" is for speech."
        },
        {
          q: "You are telling a friend a funny story. \"My shoe ___ stuck in the mud!\"",
          options: [
            "got",
            "did",
            "is been"
          ],
          answer: 0,
          why: "It is a sudden event, told in speech: got."
        }
      ]
    },
    {
      name: "How do I say someone did it for me?",
      say: [
        "Say *get* or *have*, then the *thing*, then the *third form*. You arrange it, and another person does the work. \"Have\" is a little more formal."
      ],
      tables: [
        {
          cols: [
            "get or have",
            "The thing",
            "Third form"
          ],
          rows: [
            [
              "I *got*",
              "my hair",
              "*cut*."
            ],
            [
              "We *had*",
              "the kitchen",
              "*painted*."
            ],
            [
              "She's *getting*",
              "her eyes",
              "*tested*."
            ],
            [
              "I'll *have*",
              "the food",
              "*delivered*."
            ],
            [
              "Where can I *get*",
              "this bag",
              "*mended*?"
            ]
          ],
          note: "The thing always goes in the middle: got my hair cut, not \"got cut my hair\"."
        }
      ],
      not: {
        wrong: "I got repaired my shoes.",
        right: "I got my shoes repaired."
      },
      try: [
        {
          q: "I need to ___.",
          options: [
            "get cleaned my suit",
            "get my suit cleaned"
          ],
          answer: 1,
          why: "The thing goes in the middle: get, my suit, cleaned."
        },
        {
          q: "We had the grass ___ by a gardener.",
          options: [
            "cut",
            "cutting",
            "to cut"
          ],
          answer: 0,
          why: "After the thing comes the third form, and the third form of \"cut\" is \"cut\"."
        },
        {
          q: "\"Meera is getting her house painted.\" Who is painting?",
          options: [
            "Meera",
            "Some painters"
          ],
          answer: 1,
          why: "The thing in the middle tells us that other people do the work."
        }
      ]
    },
    {
      name: "I cut my hair, or I got my hair cut?",
      say: [
        "If you did it with your own hands, use the simple form: *I painted the room*. If you paid or asked someone, use *got* or *had*: *I had the room painted*. Mixing them up changes who did the work."
      ],
      tables: [
        {
          cols: [
            "I did it myself",
            "Someone did it for me"
          ],
          rows: [
            [
              "I *cut* my hair. (at home, with scissors)",
              "I *got* my hair *cut*. (at a salon)"
            ],
            [
              "I'll *iron* the shirts.",
              "I'll *get* the shirts *ironed*."
            ],
            [
              "He's *building* a house.",
              "He's *having* a house *built*."
            ],
            [
              "I *had washed* the car. (before that)",
              "I *had* the car *washed*. (at a car wash)"
            ]
          ],
          note: "Look at the last row. \"Had washed\" together: I did it. \"Had\" + the car + \"washed\": someone else did it."
        }
      ],
      not: {
        wrong: "I stitched this shirt by a tailor.",
        right: "I got this shirt stitched by a tailor."
      },
      try: [
        {
          q: "A dentist took out your bad tooth. What do you say?",
          options: [
            "I took my tooth out.",
            "I had my tooth taken out."
          ],
          answer: 1,
          why: "The dentist did it, so: had, the thing, the third form."
        },
        {
          q: "You fixed the shelf with your own hands. What do you say?",
          options: [
            "I fixed the shelf.",
            "I had the shelf fixed."
          ],
          answer: 0,
          why: "You did the work, so use the simple form."
        },
        {
          q: "\"She had cooked dinner.\" Who cooked?",
          options: [
            "A cook did it for her",
            "We cannot know",
            "She did"
          ],
          answer: 2,
          why: "\"Had cooked\" is together, with nothing in the middle, so she did it herself."
        }
      ]
    },
    {
      name: "How do I say who will do the job?",
      say: [
        "There are three ways. With *get*, the person is followed by *to*. With *have*, there is no \"to\". After the third form, the person follows *by*, never \"from\"."
      ],
      tables: [
        {
          cols: [
            "Pattern",
            "Example"
          ],
          rows: [
            [
              "get + person + *to* + verb",
              "I'll *get* my son *to carry* it."
            ],
            [
              "have + person + plain verb",
              "I'll *have* my son *carry* it."
            ],
            [
              "get + thing + third form + *by*",
              "I'll *get* it *carried by* my son."
            ]
          ],
          note: "\"Have my son carry it\" is heard most in American English. \"By\" is for the person. For the place, say \"at\": I got it repaired at a shop."
        }
      ],
      not: {
        wrong: "I will get it checked from a doctor.",
        right: "I will get it checked by a doctor."
      },
      to: [
        "let-make"
      ],
      try: [
        {
          q: "I'll get a plumber ___ the leak.",
          options: [
            "look at",
            "to look at"
          ],
          answer: 1,
          why: "After \"get\" + a person comes \"to\"."
        },
        {
          q: "We'll have the driver ___ outside.",
          options: [
            "wait",
            "to wait"
          ],
          answer: 0,
          why: "After \"have\" + a person comes the plain verb, with no \"to\"."
        },
        {
          q: "She got the dress made ___ her aunt.",
          options: [
            "from",
            "of",
            "by"
          ],
          answer: 2,
          why: "The person who does the job follows \"by\"."
        }
      ]
    },
    {
      name: "What does get it done mean?",
      say: [
        "*Get* + a thing + *done*, *finished*, *ready* or *sorted* often means that you will finish it yourself. It says \"I will complete it\", not only \"I will do it\"."
      ],
      tables: [
        {
          cols: [
            "You mean",
            "Say"
          ],
          rows: [
            [
              "I will finish it",
              "I'll *get* the washing *done* by noon."
            ],
            [
              "Prepare them",
              "Can you *get* the kids *ready*?"
            ],
            [
              "Let us finish this problem",
              "Let's *get* this *sorted* today."
            ],
            [
              "I could not finish",
              "I *didn't get* much *done* today."
            ]
          ],
          note: "\"Get it done\" can also mean that someone else does it. The situation tells you which."
        }
      ],
      not: {
        wrong: "I will get finish my homework soon.",
        right: "I will get my homework finished soon."
      },
      try: [
        {
          q: "I must get the packing ___ tonight.",
          options: [
            "do",
            "done",
            "doing"
          ],
          answer: 1,
          why: "After the thing comes the third form: done."
        },
        {
          q: "\"I got a lot done today.\" How was the day?",
          options: [
            "Useful",
            "Lazy"
          ],
          answer: 0,
          why: "It means \"I finished many things\"."
        },
        {
          q: "Go and get the table ___ for dinner.",
          options: [
            "readily",
            "to ready",
            "ready"
          ],
          answer: 2,
          why: "\"Get\" + a thing + \"ready\" means \"prepare it\"."
        }
      ]
    },
    {
      name: "How do I ask for a result?",
      say: [
        "Say *want*, *need* or *would like*, then the thing, then the *third form*. It names the result, not the person who will do it. In a shop, \"I'd like\" and \"please\" keep it polite."
      ],
      tables: [
        {
          cols: [
            "Say",
            "The thing",
            "The result"
          ],
          rows: [
            [
              "I'd *like*",
              "this suit",
              "*cleaned*, please."
            ],
            [
              "I *want*",
              "my money",
              "*returned*."
            ],
            [
              "We *need*",
              "the lift",
              "*repaired* today."
            ],
            [
              "How do you *want*",
              "your hair",
              "*cut*?"
            ]
          ],
          note: "\"I need the lift to be repaired\" is right too, but longer. British speakers also say \"I need the lift repairing\"."
        }
      ],
      not: {
        wrong: "I want this wall paint white.",
        right: "I want this wall painted white."
      },
      try: [
        {
          q: "I'd like my coffee ___ to my room, please.",
          options: [
            "bring",
            "brought"
          ],
          answer: 1,
          why: "After the thing comes the third form: brought."
        },
        {
          q: "She wants the cake ___ into ten pieces.",
          options: [
            "cut",
            "cuts",
            "to cutting"
          ],
          answer: 0,
          why: "The result: the cake is cut. The third form of \"cut\" is \"cut\"."
        },
        {
          q: "\"I need these shoes mended.\" What does the speaker want?",
          options: [
            "To mend them alone, now",
            "That someone mends them"
          ],
          answer: 1,
          why: "The sentence names the result: mended shoes. In a shop, the shoemaker does it."
        }
      ]
    },
    {
      name: "When is got wrong?",
      say: [
        "If something happens *by itself*, use the plain verb, with no \"got\": it ended, it failed, it expired. Some uses of \"got\" are heard only in India. Others may not understand them."
      ],
      tables: [
        {
          cols: [
            "Often heard in India",
            "Understood everywhere"
          ],
          rows: [
            [
              "got over (= ended)",
              "The show *ended* at nine. It *was over* at nine."
            ],
            [
              "got late (a person)",
              "I *was late*. I *got delayed*."
            ],
            [
              "got expired, got failed",
              "The card *expired*. The engine *failed*."
            ],
            [
              "got finished (= used up)",
              "We'*ve run out of* milk."
            ]
          ],
          note: "\"It got late\" is fine: here \"it\" is the hour. \"Get over\" means to feel well again: I got over my cold."
        }
      ],
      not: {
        wrong: "The class got over at four.",
        right: "The class ended at four."
      },
      try: [
        {
          q: "My licence ___ last month.",
          options: [
            "got expired",
            "expired"
          ],
          answer: 1,
          why: "It happened by itself, at its date. So there is no \"got\"."
        },
        {
          q: "Sorry, I ___. The bus broke down.",
          options: [
            "was late",
            "got late"
          ],
          answer: 0,
          why: "A person is late, or gets delayed. Only the hour \"gets late\"."
        },
        {
          q: "\"It took her a year to get over his death.\" What does \"get over\" mean?",
          options: [
            "to end",
            "to feel better after"
          ],
          answer: 1,
          why: "\"Get over\" something sad means to feel better after it."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Things that happen",
      ex: [
        "I got stuck in traffic.",
        "We got lost on the way.",
        "My phone got stolen.",
        "When do you get paid?"
      ]
    },
    {
      name: "Jobs others do for me",
      ex: [
        "I need to get my hair cut.",
        "Where can I get this repaired?",
        "We're having the flat painted.",
        "I got my blood tested this morning."
      ]
    },
    {
      name: "At home",
      ex: [
        "Get the kids ready, please.",
        "Let's get this cleaned up.",
        "I'll get my brother to help.",
        "It's getting late. Let's eat."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'll get it done by five.",
        "Let's get started.",
        "I'll get Asha to check it.",
        "I need this signed today."
      ]
    }
  ],
  talk: {
    title: "A short talk: the week before a wedding",
    lines: [
      [
        "Priya",
        "The hall *got booked* last week. But I still have so much to do!"
      ],
      [
        "Farhan",
        "*Did* your dress *get finished*?"
      ],
      [
        "Priya",
        "Yes. Now I need to *get* it *ironed*. And I must *get* my hair *cut*."
      ],
      [
        "Farhan",
        "I can *get* my sister *to do* your hair. She's very good."
      ],
      [
        "Priya",
        "Lovely! I also *want* the cards *sent* today, but I *got stuck* at work."
      ],
      [
        "Farhan",
        "Give them to me. I'll *get* them *posted* before six."
      ],
      [
        "Priya",
        "Thank you! When you *got married*, was it this mad?"
      ],
      [
        "Farhan",
        "Worse. The cake *got dropped* on the way in!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Telling what happened, in speech or chat",
        r: "Use \"get\" + third form for an event or a change, often sudden, lucky or unlucky.",
        ex: [
          "My PR finally got merged.",
          "The ticket got closed by mistake.",
          "I got stuck in traffic."
        ]
      },
      {
        name: "Someone else does the job for you",
        r: "Use \"get\" or \"have\", then the thing, then the third form. You arrange it; another person does the work.",
        ex: [
          "I got my visa renewed.",
          "We had the contract checked by a lawyer."
        ]
      },
      {
        name: "Saying who will do it",
        r: "In a stand-up, name the person: \"get\" + person + \"to\" + verb, or \"have\" + person + plain verb.",
        ex: [
          "I will get Rohan to review it.",
          "I will have Rohan review it."
        ]
      },
      {
        name: "Promising to finish it yourself",
        r: "Use \"get\" + the thing + done, finished, sorted or ready.",
        ex: [
          "I will get the report done by five.",
          "Let's get this sorted before the demo."
        ]
      },
      {
        name: "Asking for a result by a deadline",
        r: "Use want, need or would like + the thing + third form. It is firm, so add a reason or \"please\".",
        ex: [
          "I need this fixed by Friday: the client demo is on Monday.",
          "I'd like the report sent today, please."
        ]
      }
    ],
    no: [
      {
        name: "A report, a document or a formal email",
        ex: "The release was postponed to Monday.",
        t: "passive"
      },
      {
        name: "A lasting state, not an event",
        ex: "This flat is owned by my uncle.",
        t: "passive"
      },
      {
        name: "It happened by itself",
        ex: "The build failed last night.",
        t: "past"
      },
      {
        name: "You did it yourself, before another past moment",
        ex: "I had checked the report before the call.",
        t: "had-done"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      what: "the thing",
      small: "was, got",
      verb: "action",
      when: "the rest"
    },
    frames: [
      {
        tab: "Doer first",
        blocks: [
          [
            "who",
            "Farhan"
          ],
          [
            "verb",
            "fixed"
          ],
          [
            "what",
            "the bug"
          ]
        ],
        end: ".",
        say: "Farhan fixed the bug.",
        note: "The normal way: person, action, thing."
      },
      {
        tab: "was",
        blocks: [
          [
            "what",
            "the bug"
          ],
          [
            "small",
            "was"
          ],
          [
            "verb",
            "fixed"
          ],
          [
            "when",
            "last night"
          ]
        ],
        end: ".",
        say: "The bug was fixed last night.",
        note: "The thing comes first. \"was\" + the third form is right everywhere, and it is the choice for reports."
      },
      {
        tab: "got",
        blocks: [
          [
            "what",
            "the bug"
          ],
          [
            "small",
            "got"
          ],
          [
            "verb",
            "fixed"
          ],
          [
            "when",
            "last night"
          ]
        ],
        end: ".",
        say: "The bug got fixed last night.",
        note: "The same meaning in everyday speech: \"got\" takes the place of \"was\"."
      },
      {
        tab: "Ask",
        blocks: [
          [
            "small",
            "did"
          ],
          [
            "what",
            "the bug"
          ],
          [
            "verb",
            "get fixed"
          ]
        ],
        end: "?",
        say: "Did the bug get fixed?",
        note: "\"get\" is a normal verb, so the question needs \"did\", and \"got\" goes back to \"get\"."
      },
      {
        tab: "For me",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "small",
            "got"
          ],
          [
            "what",
            "the bug"
          ],
          [
            "verb",
            "fixed"
          ],
          [
            "when",
            "by Farhan"
          ]
        ],
        end: ".",
        say: "I got the bug fixed by Farhan.",
        note: "You arranged it and Farhan did it: got, the thing, the third form. The person follows \"by\"."
      }
    ]
  },
  form: [
    [
      "it happens to the thing (speech)",
      "get + third form",
      "The bug got fixed last night."
    ],
    [
      "the same, in a report",
      "be + third form",
      "The bug was fixed last night."
    ],
    [
      "everyday pairs",
      "get paid, promoted, hired, stuck, lost, delayed, married, started",
      "I get paid on the last working day."
    ],
    [
      "other times",
      "only \"get\" changes",
      "It is getting fixed. It will get fixed."
    ],
    [
      "question and \"not\"",
      "do, does, did + get",
      "Did the change get approved?"
    ],
    [
      "someone does it for you",
      "get / have + thing + third form",
      "I got the laptop repaired."
    ],
    [
      "you name the person",
      "get + person + to + verb",
      "I will get Rohan to review it."
    ],
    [
      "the same, with \"have\"",
      "have + person + plain verb",
      "I will have Rohan review it."
    ],
    [
      "you finish it yourself",
      "get + thing + done, finished, sorted",
      "I will get the report done by five."
    ],
    [
      "you want a result",
      "want / need + thing + third form",
      "I need this fixed by Friday."
    ]
  ],
  rules: [
    {
      r: "\"Have\" + thing + third form can also tell of something bad that happened to you. You did not arrange it.",
      ex: [
        "I had my wallet stolen on the metro.",
        "She had her flight cancelled twice."
      ],
      more: true
    },
    {
      r: "\"Got\" + third form shows the moment of change. \"Was\" + third form can be the moment, or how things were for some time.",
      ex: [
        "I got stuck at the gate. (the moment it began)",
        "I was stuck there for an hour. (how things were)"
      ],
      more: true
    },
    {
      r: "\"Get\" + a person or thing + -ing means to make it start moving or working.",
      ex: [
        "I finally got the old fan working.",
        "That song gets everyone dancing."
      ],
      more: true
    },
    {
      r: "\"Get to do\" something means to have the chance to do it. It is a different use of \"get\".",
      ex: [
        "I got to meet the singer.",
        "We never get to see the sea."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Who does the work?",
      cols: [
        "You do it",
        "Someone does it for you"
      ],
      rows: [
        [
          "I repaired my laptop.",
          "I had my laptop repaired.",
          "With \"had\" + thing + third form, a shop did the work."
        ],
        [
          "I had repaired my laptop.",
          "I had my laptop repaired.",
          "Same words, new order. \"had repaired\": I did it earlier. \"had it repaired\": a shop did."
        ],
        [
          "I will check the contract.",
          "I will get the contract checked.",
          "In a stand-up this difference matters: who owns the task?"
        ],
        [
          "I am testing the app.",
          "I am getting the app tested.",
          "The second one says that another person or team is testing it."
        ]
      ],
      tip: "Thing in the middle, then the third form: someone does it for you. Only \"get it done\" can also mean you finish it yourself."
    }
  ],
  say: [
    {
      r: "The stress falls on the third form, and \"got\" is quick: got STUK, got MURJD. Before a consonant the t of \"got\" is hardly heard.",
      ex: [
        "I got stuck.",
        "It got merged.",
        "We got paid."
      ]
    },
    {
      r: "Before a vowel the t links forward: \"get it done\" sounds like \"ge-tit DUN\", and \"got approved\" like \"go-tuh-PROOVD\".",
      ex: [
        "I'll get it done.",
        "It got approved.",
        "Get it reviewed."
      ]
    },
    {
      r: "In \"I had it checked\", \"had\" is the main verb, so say it in full. In \"I'd checked it\", \"had\" is only a helper and shrinks to \"'d\".",
      ex: [
        "I had it checked.",
        "I'd checked it."
      ]
    },
    {
      r: "After \"did\" and \"didn't\" the verb is \"get\", with a short e. Do not let \"got\" slip back in.",
      ex: [
        "Did it get merged?",
        "It didn't get approved."
      ]
    }
  ],
  traps: [
    {
      wrong: "Did your leave got approved?",
      right: "Did your leave get approved?",
      note: "After \"did\" the verb is plain: get, not got. (Step 3)"
    },
    {
      wrong: "I got painted my house.",
      right: "I got my house painted.",
      note: "The thing goes in the middle, before the third form. (Step 5)"
    },
    {
      wrong: "I am going to the salon to cut my hair.",
      right: "I am going to the salon to get my hair cut.",
      note: "The first one sounds as if you will hold the scissors yourself. (Step 6)",
      habit: true
    },
    {
      wrong: "I will get the fridge repaired from the shop.",
      right: "I will get the fridge repaired at the shop.",
      note: "Say \"by\" for the person and \"at\" for the place. \"Repaired from\" is a habit in India. (Step 7)",
      habit: true
    },
    {
      wrong: "I will get my wife call you.",
      right: "I will get my wife to call you.",
      note: "After \"get\" + a person comes \"to\". With \"have\" there is no \"to\": I will have my wife call you. (Step 7)"
    },
    {
      wrong: "The film got over at ten.",
      right: "The film ended at ten.",
      note: "\"Got over\" for \"ended\" is a habit in India. Elsewhere, say ended, finished or was over. (Step 10)",
      habit: true
    },
    {
      wrong: "My passport got expired.",
      right: "My passport expired.",
      note: "It happens by itself, so there is no \"got\". (Step 10)",
      habit: true
    },
    {
      wrong: "I got late because of the rain.",
      right: "I was late because of the rain.",
      note: "A person is late, or gets delayed. \"It got late\" is fine: there \"it\" is the hour. (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "Good news! My loan ___ approved this morning.",
      options: [
        "got",
        "did",
        "has"
      ],
      answer: 0,
      why: "Something happened to the loan: got + the third form. \"Has\" would need \"been\": has been approved."
    },
    {
      t: "fill",
      stage: 2,
      q: "Sorry I am late. I got ___ in traffic. (stick)",
      answers: [
        "stuck"
      ],
      why: "After \"got\" comes the third form, and the third form of \"stick\" is \"stuck\".",
      step: 1
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Did your passport got renewed?",
      answers: [
        "Did your passport get renewed?",
        "Was your passport renewed?",
        "Has your passport been renewed?",
        "Did you get your passport renewed?",
        "Has your passport got renewed?"
      ],
      why: "After \"did\" the verb is plain: get renewed."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "I",
        "got",
        "my",
        "visa",
        "renewed",
        "last",
        "month"
      ],
      answers: [
        "I got my visa renewed last month.",
        "Last month I got my visa renewed."
      ],
      why: "Someone did the job for you: got, then the thing, then the third form.",
      step: 5
    },
    {
      t: "choose",
      stage: 3,
      step: 4,
      q: "Which line fits a formal letter from a bank?",
      options: [
        "Your request got approved.",
        "Your request has been approved.",
        "Your request has approved."
      ],
      answer: 1,
      why: "A formal letter takes \"has been\" + the third form. \"Got approved\" is fine in speech, and \"has approved\" needs \"been\"."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "I",
        "will",
        "get",
        "Farhan",
        "fix",
        "the",
        "tap."
      ],
      gap: 4,
      word: "to",
      options: [
        "to",
        "for",
        "by"
      ],
      why: "get + person + to + verb. With \"have\" there is no \"to\": I will have Farhan fix it."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I need to get repaired my phone before the trip.",
      answers: [
        "I need to get my phone repaired before the trip.",
        "I need to have my phone repaired before the trip.",
        "Before the trip, I need to get my phone repaired.",
        "I need to get my phone fixed before the trip."
      ],
      why: "The thing comes before the third form: get my phone repaired."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "My eyes were hurting, so I had them ___ by a doctor. (check)",
      answers: [
        "checked"
      ],
      why: "A doctor did the job for you: had + them + the third form, checked."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "This building ___ by my uncle.",
      options: [
        "is owned",
        "gets owned",
        "got owned"
      ],
      answer: 0,
      why: "Owning is not an event. It is how things are, so it takes \"is\", not \"get\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "The wedding got over at eleven.",
      answers: [
        "The wedding ended at eleven.",
        "The wedding finished at eleven.",
        "The wedding was over at eleven.",
        "The wedding was over by eleven.",
        "The wedding was finished at eleven."
      ],
      why: "\"Got over\" for \"ended\" is a habit in India. Elsewhere people say ended, finished or was over."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "when",
        "do",
        "we",
        "get",
        "paid",
        "this",
        "month"
      ],
      end: "?",
      answers: [
        "When do we get paid this month?"
      ],
      why: "\"get\" is a normal verb, so the question takes \"do\": when do we get paid.",
      step: 3
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "My watch didn't got repaired, so I will get it checked from my uncle.",
      answers: [
        "My watch didn't get repaired, so I will get it checked by my uncle.",
        "My watch didn't get repaired, so I will have it checked by my uncle.",
        "My watch didn't get repaired, so I will get my uncle to check it.",
        "My watch didn't get repaired, so I will have my uncle check it.",
        "My watch wasn't repaired, so I will get it checked by my uncle.",
        "My watch wasn't repaired, so I will have it checked by my uncle.",
        "My watch wasn't repaired, so I will get my uncle to check it.",
        "My watch wasn't repaired, so I will have my uncle check it.",
        "My watch hasn't been repaired, so I will get it checked by my uncle.",
        "My watch hasn't been repaired, so I will have it checked by my uncle.",
        "My watch hasn't been repaired, so I will get my uncle to check it.",
        "My watch hasn't been repaired, so I will have my uncle check it.",
        "I didn't get my watch repaired, so I will get it checked by my uncle.",
        "I didn't get my watch repaired, so I will have it checked by my uncle.",
        "I didn't get my watch repaired, so I will get my uncle to check it.",
        "I didn't get my watch repaired, so I will have my uncle check it."
      ],
      why: "After \"didn't\" the verb is plain: get repaired. The person who does the job follows \"by\", not \"from\"."
    },
    {
      t: "match",
      stage: 1,
      step: 6,
      left: [
        "I washed the car.",
        "I had the car washed.",
        "I had washed the car.",
        "I will get the car washed."
      ],
      right: [
        "I did the work.",
        "Someone else did the work.",
        "I did the work, before another past event.",
        "Someone else will do the work."
      ],
      why: "The car between \"had\" or \"get\" and the third form means that someone else does the job. \"Had washed\", with nothing between, is your own earlier action."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "Which sentence can only be about an event, never about how things are?",
      options: [
        "The road is blocked.",
        "The road got blocked.",
        "The road was blocked."
      ],
      answer: 1,
      why: "\"Got blocked\" is the moment when it happened. \"Is blocked\" is how things are, and \"was blocked\" can be either."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "A friend asks: \"Did you get your car washed?\" What happened, if you say yes?",
      options: [
        "The car washed itself",
        "Someone washed it for me",
        "I lost my car"
      ],
      answer: 1,
      why: "get + thing + third form: you arrange it, and another person does it."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "My card got expired and the payment got failed.",
      answers: [
        "My card expired and the payment failed.",
        "My card expired and the payment has failed.",
        "My card has expired and the payment failed.",
        "My card has expired and the payment has failed.",
        "My card had expired and the payment failed.",
        "My card had expired and the payment has failed."
      ],
      why: "A card expires and a payment fails by itself. Nobody does it to them, so there is no \"got\" and no \"was\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "I'll have my brother ___ you up from the station. (pick)",
      answers: [
        "pick"
      ],
      why: "After \"have\" + a person comes the plain verb, with no \"to\". With \"get\" it would be \"get my brother to pick you up\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "We need this tap ___ by Friday. (fix)",
      answers: [
        "fixed",
        "to be fixed",
        "fixing"
      ],
      why: "After \"need\" + a thing comes the third form: the result you want. \"To be fixed\" is right too, and \"fixing\" is heard in British English."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "did",
        "you",
        "get",
        "your",
        "eyes",
        "tested"
      ],
      answers: [
        "Did you get your eyes tested?"
      ],
      why: "The question takes \"did\", then plain \"get\", then the thing, then the third form.",
      end: "?"
    },
    {
      t: "dictate",
      stage: 2,
      step: 7,
      say: "I'll get it signed by my father today.",
      why: "\"Get it\" runs together: ge-tit. The person who does the job follows \"by\"."
    },
    {
      t: "say",
      stage: 2,
      step: 8,
      text: "Let's get started. I need to get this done by five."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A formal email to the client. Give the same news in the written way.",
      plain: "Your invoice got approved and the payment got released yesterday.",
      answers: [
        "Your invoice was approved and the payment was released yesterday.",
        "Your invoice has been approved, and the payment was released yesterday.",
        "Your invoice was approved, and we released the payment yesterday."
      ],
      need: [
        {
          label: "The invoice: \"was approved\" or \"has been approved\"",
          any: [
            "was approved",
            "been approved",
            "is approved",
            "we approved",
            "we have approved"
          ]
        },
        {
          label: "The payment: \"was released\" or \"we released\"",
          any: [
            "was released",
            "been released",
            "we released",
            "we have released",
            "released yesterday",
            "released the payment",
            "was made",
            "was sent",
            "was processed",
            "was issued",
            "made the payment",
            "sent the payment",
            "processed the payment"
          ]
        }
      ],
      avoid: [
        {
          label: "\"got\" sounds like speech in a formal email",
          any: [
            "got",
            "gotten"
          ]
        },
        {
          label: "With \"yesterday\", say \"was released\", not \"has been released\"",
          any: [
            "has been released yesterday",
            "have released the payment yesterday",
            "has been made yesterday",
            "has been sent yesterday",
            "has been processed yesterday"
          ]
        }
      ],
      bad: [
        "Your invoice got approved and the payment was released yesterday.",
        "Your invoice approved and the payment released yesterday."
      ],
      why: "In a formal email \"was\" and \"has been\" carry the news. \"got\" is right in the team chat and too casual for a client.",
      step: 4
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Stand-up. You will not review the fix yourself: Rohan will. Say so clearly.",
      plain: "I will do the review from Rohan.",
      answers: [
        "I'll get Rohan to review it.",
        "I will have Rohan review it.",
        "I'll get it reviewed by Rohan today.",
        "I will ask Rohan to review the fix."
      ],
      need: [
        {
          label: "Show that Rohan does the work: \"get Rohan to review it\" or \"get it reviewed by Rohan\"",
          any: [
            "get rohan to",
            "getting rohan to",
            "got rohan to",
            "have rohan review",
            "have rohan check",
            "have rohan do",
            "have rohan look",
            "having rohan review",
            "reviewed by rohan",
            "checked by rohan",
            "done by rohan",
            "ask rohan to",
            "asking rohan to",
            "asked rohan to",
            "rohan will review",
            "rohan is going to review",
            "rohan is reviewing",
            "rohan to review",
            "rohan will do",
            "rohan is going to do",
            "rohan is doing",
            "rohan will be reviewing",
            "rohan will check",
            "rohan will take",
            "rohan will handle"
          ]
        }
      ],
      avoid: [
        {
          label: "The person who does the job follows \"by\", not \"from\"",
          any: [
            "from rohan"
          ]
        },
        {
          label: "After \"get\" + person comes \"to\"",
          any: [
            "get rohan review",
            "get rohan check",
            "get rohan do",
            "get rohan look"
          ]
        }
      ],
      bad: [
        "I will get it reviewed from Rohan.",
        "I will get Rohan review it.",
        "I will review it."
      ],
      why: "Two patterns say that another person does the job: \"get Rohan to review it\" and \"get it reviewed by Rohan\". \"from\" is the habit to drop.",
      step: 7
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Sorry, I got late because my cab got stuck in traffic.",
      answers: [
        "Sorry, I was late because my cab got stuck in traffic.",
        "Sorry, I am late because my cab got stuck in traffic.",
        "Sorry, I got delayed because my cab got stuck in traffic.",
        "Sorry, I was delayed because my cab got stuck in traffic.",
        "Sorry, I am late because my cab was stuck in traffic.",
        "Sorry, I was late because my cab was stuck in traffic.",
        "Sorry I am late: my cab got stuck in traffic."
      ],
      why: "\"got stuck\" is a fixed pair and stays. \"I got late\" is the habit: a person is late or gets delayed. Only the hour \"gets late\".",
      step: 10
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "I will get the house painted.",
      steps: [
        {
          add: "by my cousin",
          answers: [
            "I will get the house painted by my cousin."
          ],
          bad: [
            "I will get the house painted from my cousin.",
            "I will get painted the house by my cousin."
          ]
        },
        {
          add: "before the wedding",
          answers: [
            "I will get the house painted by my cousin before the wedding.",
            "Before the wedding, I will get the house painted by my cousin.",
            "I will get the house painted before the wedding by my cousin."
          ],
          bad: [
            "I will get painted the house by my cousin before the wedding."
          ]
        },
        {
          add: "cleaned and",
          answers: [
            "I will get the house cleaned and painted by my cousin before the wedding.",
            "Before the wedding, I will get the house cleaned and painted by my cousin.",
            "I will get the house cleaned and painted before the wedding by my cousin."
          ],
          bad: [
            "I will get the house clean and paint by my cousin before the wedding.",
            "I will get cleaned and painted the house by my cousin before the wedding."
          ]
        }
      ],
      why: "The thing stays between \"get\" and the third forms: get the house cleaned and painted. The person follows \"by\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"My neighbour got bitten by a monkey.\" Who did the biting?",
      options: [
        "The neighbour",
        "The monkey",
        "We cannot tell"
      ],
      answer: 1,
      why: "\"Got bitten\" means that it was done to the neighbour. The one who did it follows \"by\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "I ___ paid on the last day of every month.",
      options: [
        "get",
        "am get",
        "getting"
      ],
      answer: 0,
      why: "\"Every month\" is usual, so the simple form: get."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My sister is ___ married next month. (get)",
      answers: [
        "getting",
        "to get"
      ],
      why: "A fixed plan: is getting. The third form, \"married\", does not change."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Do not touch that wire. You will got hurt.",
      answers: [
        "Do not touch that wire. You will get hurt.",
        "Do not touch that wire. You could get hurt.",
        "Do not touch that wire. You might get hurt.",
        "Do not touch that wire. You will be hurt.",
        "Do not touch that wire. You will hurt yourself."
      ],
      why: "After \"will\" comes the plain verb: get."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "___ anyone get hurt in the accident?",
      answers: [
        "Did"
      ],
      why: "The question starts with \"did\", and then the verb is plain \"get\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I cut my hair by a barber yesterday.",
      answers: [
        "I got my hair cut by a barber yesterday.",
        "I had my hair cut by a barber yesterday.",
        "Yesterday I got my hair cut by a barber.",
        "Yesterday I had my hair cut by a barber.",
        "I got my hair cut yesterday.",
        "I had my hair cut yesterday.",
        "I got a barber to cut my hair yesterday.",
        "I had a barber cut my hair yesterday.",
        "A barber cut my hair yesterday.",
        "My hair was cut by a barber yesterday."
      ],
      why: "The barber did the work, not you. So: got or had, my hair, cut."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "I can't make clothes, so I ___ my shirts made by a tailor.",
      answers: [
        "get",
        "have",
        "got",
        "had"
      ],
      why: "The tailor does the work: get or have, then the thing, then the third form."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "I want to get the cooking ___ before the guests come. (do)",
      answers: [
        "done"
      ],
      why: "Get + the thing + done means \"finish it\"."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "let's",
        "get",
        "this",
        "sorted",
        "before",
        "lunch"
      ],
      answers: [
        "Let's get this sorted before lunch."
      ],
      why: "Get, then the thing, then \"sorted\": finish this problem.",
      also: [
        "Before lunch let's get this sorted."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I want this shirt iron by six.",
      answers: [
        "I want this shirt ironed by six.",
        "I want this shirt to be ironed by six.",
        "I want this shirt ironing by six.",
        "I want you to iron this shirt by six.",
        "I want to iron this shirt by six.",
        "I want to get this shirt ironed by six.",
        "I want to have this shirt ironed by six."
      ],
      why: "After \"want\" + a thing comes the third form: ironed."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "I'd like my eggs ___, please.",
      options: [
        "boil",
        "to boil",
        "boiled"
      ],
      answer: 2,
      why: "The third form names the result you want: boiled eggs."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences: two things that happened to you this year, two jobs that someone did for you, and one job you will finish this week.",
      min: 5,
      checklist: [
        "Things that happened: got + the third form",
        "Jobs others did: got or had + the thing + the third form",
        "The person follows \"by\", never \"from\""
      ],
      model: "In March I got stuck in a lift for an hour. My umbrella got stolen at a wedding. Last month I got my watch repaired by an old man near the station. We also had our sofa cleaned before the holidays. This week I'll get the tax papers done, because the last date is Friday."
    },
    {
      kind: "speak",
      ask: "Say aloud three jobs you arranged for someone else to do in the last few months, at work or at home, and two things that happened to you. Use \"got\" or \"had\".",
      secs: 45,
      checklist: [
        "Arranged jobs: got or had + the thing + the third form",
        "Things that happened: got + the third form (got stuck, got delayed)",
        "The person who did the job follows \"by\", never \"from\""
      ],
      model: "Last month I got my laptop battery replaced, and I had my flat painted before Diwali. At work I got my design reviewed by the platform team before I wrote any code. Two things happened that I did not plan. My pull request got rejected twice, and last week I got stuck in the visa queue for three hours. In the end the PR got merged on Friday."
    }
  ],
  probe: [
    3,
    7,
    12
  ],
  see: [
    "t:passive",
    "t:let-make",
    "t:make-do",
    "u:sp-standup",
    "u:wr-status"
  ]
};
