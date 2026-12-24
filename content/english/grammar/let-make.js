// Grammar topic "let-make". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "let-make",
  name: "Causative verbs and verb + object + infinitive: let, make, want",
  title: "let me know, make him wait, want you to check",
  level: "core",
  needs: [
    "ing-to"
  ],
  hook: "After let, make and have + a person, use the plain verb: let me go. After want, ask, tell and get + a person, use \"to\": want him to go.",
  use: "For when one person wants, asks, lets or makes another person do something.",
  glance: {
    cols: [
      "Say",
      "to, or no to?",
      "Example"
    ],
    rows: [
      [
        "want, need, would like",
        "person + *to* + verb",
        "I *want you to stay*."
      ],
      [
        "ask, tell, remind",
        "person + *to* + verb",
        "She *asked me to wait*."
      ],
      [
        "let",
        "person + verb",
        "*Let me see*."
      ],
      [
        "make",
        "person + verb",
        "He *made me laugh*."
      ],
      [
        "help",
        "person + verb, or *to* + verb",
        "*Help me find* it."
      ],
      [
        "have",
        "person + verb",
        "I'll *have him call* you."
      ],
      [
        "get",
        "person + *to* + verb",
        "I'll *get him to call* you."
      ]
    ]
  },
  steps: [
    {
      name: "How do I say what I want someone to do?",
      say: [
        "Say *want*, then the person, then *to* and the verb. Never use \"that\" after \"want\". *Need* and *would like* work in the same way, and \"would like\" is the polite one."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Person",
            "to + verb"
          ],
          rows: [
            [
              "I want",
              "*you*",
              "*to stay*."
            ],
            [
              "She wants",
              "*me*",
              "*to drive*."
            ],
            [
              "We need",
              "*him*",
              "*to sign* this."
            ],
            [
              "I'd like",
              "*my parents*",
              "*to visit* us."
            ]
          ]
        },
        {
          title: "The person after these verbs",
          cols: [
            "Not this",
            "But this"
          ],
          rows: [
            [
              "I",
              "She wants *me* to come."
            ],
            [
              "he, she",
              "I want *him* to come. I want *her* to come."
            ],
            [
              "we",
              "They want *us* to come."
            ],
            [
              "they",
              "I want *them* to come."
            ]
          ]
        }
      ],
      not: {
        wrong: "I want that you stay for dinner.",
        right: "I want you to stay for dinner."
      },
      try: [
        {
          q: "My mother wants ___ more vegetables.",
          options: [
            "that I eat",
            "me to eat",
            "I eat"
          ],
          answer: 1,
          why: "After \"want\": the person, then \"to\" and the verb."
        },
        {
          q: "They need ___ to move the car.",
          options: [
            "us",
            "we"
          ],
          answer: 0,
          why: "After a verb, \"we\" becomes \"us\"."
        },
        {
          q: "\"Meera wants Arun to cook.\" Who will cook?",
          options: [
            "Meera",
            "Arun"
          ],
          answer: 1,
          why: "The person just before \"to\" does the action. Without \"Arun\", Meera would cook."
        }
      ]
    },
    {
      name: "How do I use let?",
      say: [
        "*Let* means allow. After it comes the person, then the plain verb, with no \"to\". Use *Let me* to offer to do something. The past of \"let\" is also \"let\"."
      ],
      tables: [
        {
          cols: [
            "Use it to",
            "Example"
          ],
          rows: [
            [
              "offer",
              "*Let me carry* that for you."
            ],
            [
              "ask for a chance",
              "Please *let me finish*."
            ],
            [
              "say that someone allows it",
              "She *lets her son play* outside."
            ],
            [
              "talk about the past",
              "They *let us leave* early yesterday."
            ]
          ]
        },
        {
          title: "Let me, or let us?",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "*Let me* pay.",
              "I will do it."
            ],
            [
              "*Let's* eat.",
              "You and I together: a suggestion."
            ],
            [
              "Please *let us* go in.",
              "Allow us."
            ]
          ]
        }
      ],
      not: {
        wrong: "Let me to carry your bag.",
        right: "Let me carry your bag."
      },
      to: [
        "imperative"
      ],
      try: [
        {
          q: "My sister lets me ___ her scooter.",
          options: [
            "to use",
            "use",
            "using"
          ],
          answer: 1,
          why: "After \"let\" + the person, the verb is plain."
        },
        {
          q: "Last night he ___ the kids stay up late.",
          options: [
            "let",
            "letted"
          ],
          answer: 0,
          why: "\"Let\" does not change in the past."
        },
        {
          q: "You want to help someone with a heavy box. What do you say?",
          options: [
            "Let's sit down.",
            "Let me help you."
          ],
          answer: 1,
          why: "\"Let me\" offers to do something yourself."
        }
      ]
    },
    {
      name: "What comes after \"let me know\"?",
      say: [
        "\"Let me know\" means \"please tell me\". After it, use *if*, *when* or a question word, and then the order of a plain sentence: the person or thing, then the verb."
      ],
      tables: [
        {
          cols: [
            "After \"let me know\"",
            "Example"
          ],
          rows: [
            [
              "if",
              "Let me know *if you need* anything."
            ],
            [
              "when",
              "Let me know *when you get* home."
            ],
            [
              "where, what, how",
              "Let me know *where the shop is*."
            ],
            [
              "a thing",
              "Let me know *your address*."
            ],
            [
              "by + a time",
              "Let me know *by Friday*."
            ]
          ],
          note: "\"Let us know\" is the same, from two or more people. Never write it as \"let's know\"."
        }
      ],
      not: {
        wrong: "Let me know where is the party.",
        right: "Let me know where the party is."
      },
      to: [
        "indirect-q"
      ],
      try: [
        {
          q: "Let me know what time ___.",
          options: [
            "does the bus leave",
            "the bus leaves"
          ],
          answer: 1,
          why: "The order is plain: the bus, then \"leaves\"."
        },
        {
          q: "Please ___ me know tomorrow.",
          options: [
            "let",
            "make",
            "allow"
          ],
          answer: 0,
          why: "The fixed words are \"let me know\"."
        },
        {
          q: "Let me know ___ you can come.",
          options: [
            "that if",
            "if"
          ],
          answer: 1,
          why: "\"If\" follows \"know\" directly, with no \"that\"."
        }
      ]
    },
    {
      name: "How do I use make?",
      say: [
        "After *make* + the person comes the plain verb, with no \"to\". It has two meanings: someone has no choice, or something is the cause. The past is *made*."
      ],
      tables: [
        {
          cols: [
            "What it means",
            "Example"
          ],
          rows: [
            [
              "No choice",
              "My mother *made me wear* a sweater."
            ],
            [
              "The cause",
              "Onions *make me cry*."
            ],
            [
              "The cause, for a thing",
              "The rain *made the road flood*."
            ]
          ]
        },
        {
          title: "make + the person + how they feel",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "make me happy",
              "Her letter *made me happy*."
            ],
            [
              "make him angry",
              "The noise *makes him angry*."
            ],
            [
              "make it easy",
              "The lift *makes it easier*."
            ]
          ]
        }
      ],
      not: {
        wrong: "He made me to wait outside.",
        right: "He made me wait outside."
      },
      try: [
        {
          q: "That film always makes me ___.",
          options: [
            "to laugh",
            "laughing",
            "laugh"
          ],
          answer: 2,
          why: "After \"make\" + the person, the verb is plain."
        },
        {
          q: "\"She made him apologise.\" Was it his own idea?",
          options: [
            "No",
            "Yes"
          ],
          answer: 0,
          why: "\"Made him\" means that he had no choice."
        },
        {
          q: "The heat makes me ___.",
          options: [
            "tiredly",
            "tired"
          ],
          answer: 1,
          why: "How you feel comes straight after the person: makes me tired."
        }
      ]
    },
    {
      name: "How do I use ask, tell and remind?",
      say: [
        "With *ask*, *tell*, *remind*, *invite* and *advise*, say the person, then *to* and the verb. For something they must not do, say *not to*."
      ],
      tables: [
        {
          cols: [
            "Do it: to",
            "Do not do it: not to"
          ],
          rows: [
            [
              "I *asked her to come*.",
              "I *asked her not to come*."
            ],
            [
              "He *told us to wait*.",
              "He *told us not to wait*."
            ],
            [
              "*Remind me to lock* the door.",
              "*Remind me not to eat* sweets."
            ],
            [
              "She *advised him to rest*.",
              "She *advised him not to travel*."
            ]
          ],
          note: "\"Tell\" is stronger than \"ask\". From a doctor or a parent, \"tell\" is normal."
        }
      ],
      not: {
        wrong: "I told to him to call me.",
        right: "I told him to call me."
      },
      to: [
        "said-told"
      ],
      try: [
        {
          q: "Remind me ___ milk on the way home.",
          options: [
            "to buy",
            "buying",
            "that buy"
          ],
          answer: 0,
          why: "After \"remind\" + the person, use \"to\" + the verb."
        },
        {
          q: "The guide told us ___ the paintings.",
          options: [
            "to don't touch",
            "not to touch",
            "not touching"
          ],
          answer: 1,
          why: "\"Not\" goes before \"to\", and the verb is plain."
        },
        {
          q: "They invited ___ dinner with them.",
          options: [
            "to have",
            "us to have"
          ],
          answer: 1,
          why: "The person must be there: invited us to have."
        }
      ]
    },
    {
      name: "Is it \"help me do\" or \"help me to do\"?",
      say: [
        "Both are right, and the short one is more common in speech. Never use *-ing* straight after \"help me\". For a thing, say *help me with*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "help + person + verb",
              "Can you *help me move* the sofa?"
            ],
            [
              "help + person + to + verb",
              "Can you *help me to move* the sofa?"
            ],
            [
              "help + person + with + a thing",
              "Can you *help me with the sofa*?"
            ]
          ]
        }
      ],
      not: {
        wrong: "He helped me finding my glasses.",
        right: "He helped me find my glasses."
      },
      try: [
        {
          q: "My daughter helped me ___ the plants.",
          options: [
            "watering",
            "water"
          ],
          answer: 1,
          why: "After \"help\" + the person, the verb has no -ing."
        },
        {
          q: "Can you help me ___ my homework?",
          options: [
            "with",
            "for",
            "in"
          ],
          answer: 0,
          why: "With a thing, say \"help me with\"."
        },
        {
          q: "Which one is right?",
          options: [
            "Only \"Help me find it\"",
            "Only \"Help me to find it\"",
            "Both"
          ],
          answer: 2,
          why: "After \"help\" + the person, \"to\" can stay or go."
        }
      ]
    },
    {
      name: "How do I say I will arrange it with someone?",
      say: [
        "Someone else does the job, and you arrange it. Say *have* + person + plain verb, or *get* + person + *to* + verb. \"Get\" often means that you must persuade the person."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "I'll *ask* Ravi *to* call you.",
              "I will ask him politely."
            ],
            [
              "I'll *have* Ravi call you.",
              "I will arrange it. It is usual when you are in charge."
            ],
            [
              "I'll *get* Ravi *to* call you.",
              "I will arrange it, or persuade him."
            ]
          ],
          note: "Not sure which one to use? \"Ask\" is always polite."
        }
      ],
      not: {
        wrong: "I'll get the plumber come tomorrow.",
        right: "I'll get the plumber to come tomorrow."
      },
      to: [
        "get-done"
      ],
      try: [
        {
          q: "I'll have the driver ___ you at the gate.",
          options: [
            "meet",
            "to meet"
          ],
          answer: 0,
          why: "After \"have\" + the person, the verb is plain."
        },
        {
          q: "We finally got Grandpa ___ a doctor.",
          options: [
            "see",
            "to see"
          ],
          answer: 1,
          why: "\"Get\" + the person keeps \"to\". Here it means that you persuaded him."
        },
        {
          q: "\"I'll have my son drop it off.\" Who will bring it?",
          options: [
            "The speaker",
            "The son"
          ],
          answer: 1,
          why: "The speaker arranges it, and the son does it."
        }
      ]
    },
    {
      name: "How do I say no?",
      say: [
        "Put *don't*, *doesn't* or *didn't* before the first verb. The rest stays the same: the person, then \"to\" + verb or the plain verb."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Now",
            "Past"
          ],
          rows: [
            [
              "want",
              "I *don't want you to* worry.",
              "She *didn't want me to* go."
            ],
            [
              "let",
              "He *doesn't let us* smoke here.",
              "They *didn't let me* in."
            ],
            [
              "make",
              "I *don't make them* eat it.",
              "He *didn't make us* pay."
            ],
            [
              "ask, tell",
              "I *don't ask him to* cook.",
              "I *didn't tell you to* stop."
            ]
          ]
        },
        {
          title: "Two meanings",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "I didn't tell him to wait.",
              "I said nothing about waiting."
            ],
            [
              "I told him not to wait.",
              "I said: \"Don't wait.\""
            ]
          ]
        }
      ],
      not: {
        wrong: "She didn't let me to pay.",
        right: "She didn't let me pay."
      },
      try: [
        {
          q: "My father doesn't ___ me drive at night.",
          options: [
            "lets",
            "let",
            "to let"
          ],
          answer: 1,
          why: "\"Doesn't\" has the -s already, so \"let\" is plain."
        },
        {
          q: "I don't want ___ late.",
          options: [
            "you to be",
            "that you are",
            "you are"
          ],
          answer: 0,
          why: "\"Want\" takes the person and \"to\", also after \"don't\"."
        },
        {
          q: "You said to him: \"Don't come.\" What do you tell your wife?",
          options: [
            "I didn't tell him to come.",
            "I told him not to come."
          ],
          answer: 1,
          why: "You gave the message \"don't come\", so say \"told him not to come\"."
        }
      ]
    },
    {
      name: "How do I ask a question?",
      say: [
        "Make the question with *do*, *does*, *did* or *can*, as usual. \"Do you want me to ...?\" is very useful: it offers help."
      ],
      tables: [
        {
          cols: [
            "Question",
            "When you say it"
          ],
          rows: [
            [
              "*Do you want me to* call a cab?",
              "You offer to do it."
            ],
            [
              "What *do you want me to* do?",
              "You ask for instructions."
            ],
            [
              "*Did they let you* go in?",
              "You ask if it was allowed."
            ],
            [
              "*Can you get him to* call me?",
              "You ask someone to arrange it."
            ],
            [
              "Who *told you to* come here?",
              "You ask about the person."
            ],
            [
              "What *made you* change your mind?",
              "You ask for the reason."
            ]
          ]
        }
      ],
      not: {
        wrong: "Do you want that I call a cab?",
        right: "Do you want me to call a cab?"
      },
      try: [
        {
          q: "Do you want ___ the window?",
          options: [
            "me to open",
            "I open",
            "that I open"
          ],
          answer: 0,
          why: "Want + the person + \"to\" + the verb, also in a question."
        },
        {
          q: "Does your landlord let you ___ a pet?",
          options: [
            "to keep",
            "keep"
          ],
          answer: 1,
          why: "After \"let you\" the verb is plain."
        },
        {
          q: "What did she want you ___?",
          options: [
            "do",
            "doing",
            "to do"
          ],
          answer: 2,
          why: "\"Want you\" is followed by \"to\" + the verb."
        }
      ]
    },
    {
      name: "let or allow?",
      say: [
        "They mean the same, but \"allow\" is more formal and keeps *to*. Before \"to\", you must say who: *allow us to park*. When you say who was allowed, use *was allowed to*, not \"was let\"."
      ],
      tables: [
        {
          cols: [
            "With let",
            "With allow"
          ],
          rows: [
            [
              "They *let us park* here.",
              "They *allow us to park* here."
            ],
            [
              "This card *lets you travel* free.",
              "This card *allows you to travel* free."
            ],
            [
              "They *didn't let me sit* there.",
              "I *wasn't allowed to sit* there."
            ]
          ]
        }
      ],
      not: {
        wrong: "They allow to park here.",
        right: "They allow us to park here."
      },
      try: [
        {
          q: "The hotel allows guests ___ the pool.",
          options: [
            "to use",
            "use"
          ],
          answer: 0,
          why: "\"Allow\" keeps \"to\": allows guests to use."
        },
        {
          q: "We ___ take photos inside.",
          options: [
            "were let to",
            "weren't allowed to"
          ],
          answer: 1,
          why: "\"Were let\" is not used like this. Say \"were allowed to\" or \"weren't allowed to\"."
        },
        {
          q: "This app allows ___ food from home.",
          options: [
            "to order",
            "you to order"
          ],
          answer: 1,
          why: "After \"allow\", say who before \"to\": allows you to order."
        }
      ]
    },
    {
      name: "Why not \"explain me\"?",
      say: [
        "Some verbs cannot have the person straight after them. With *explain*, *say*, *describe* and *mention*, say the thing first, then *to* and the person."
      ],
      tables: [
        {
          cols: [
            "The person comes straight after",
            "The person comes after \"to\""
          ],
          rows: [
            [
              "*Tell me* the reason.",
              "*Explain* the reason *to me*."
            ],
            [
              "*Show me* the form.",
              "*Describe* the man *to me*."
            ],
            [
              "*Give me* a minute.",
              "She *said* hello *to me*."
            ],
            [
              "*Ask me* anything.",
              "He *mentioned* it *to me*."
            ]
          ]
        }
      ],
      not: {
        wrong: "Please explain me this bill.",
        right: "Please explain this bill to me."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "Can you ___ me how this works?",
          options: [
            "explain",
            "show"
          ],
          answer: 1,
          why: "\"Show\" takes the person straight after it. With \"explain\", say \"explain to me how this works\"."
        },
        {
          q: "Could you explain ___?",
          options: [
            "this word to me",
            "me this word"
          ],
          answer: 0,
          why: "The thing first, then \"to me\"."
        },
        {
          q: "He never mentioned ___.",
          options: [
            "me it",
            "it to me"
          ],
          answer: 1,
          why: "\"Mention\" takes the thing first, then \"to\" and the person."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Let me help you with that.",
        "I want you to be careful.",
        "Can you help me find my keys?",
        "Don't let the dog out."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "Let me call you back.",
        "Let me know when you reach home.",
        "Could you ask her to call me?",
        "I'll have him call you."
      ]
    },
    {
      name: "In shops and at the doctor",
      ex: [
        "Could you explain this to me, please?",
        "Do you want me to pay now?",
        "Let me think about it.",
        "This medicine makes me sleepy."
      ]
    },
    {
      name: "At work",
      ex: [
        "Let me check and tell you.",
        "Do you want me to send it today?",
        "I'll ask Meera to join us.",
        "She wants us to finish by Friday."
      ]
    }
  ],
  talk: {
    title: "A short talk: guests are coming",
    lines: [
      [
        "Kiran",
        "My parents are coming at six. *Do you want me to cook*?"
      ],
      [
        "Tara",
        "No, *let me do* it. But I *need you to buy* some rice."
      ],
      [
        "Kiran",
        "All right. I'll *get Aman to clean* the living room."
      ],
      [
        "Tara",
        "Good luck! You can't *make him do* anything."
      ],
      [
        "Kiran",
        "I'll *let him watch* the match after that."
      ],
      [
        "Tara",
        "That may work. And *remind him to take* out the rubbish."
      ],
      [
        "Kiran",
        "Fine. *Let me know if* you need anything else."
      ],
      [
        "Tara",
        "*Ask your mother not to bring* sweets. We have plenty!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Giving work, or saying what you expect",
        r: "Use want, would like, need or expect + person + \"to\" + verb. After \"want\", never use \"that\".",
        ex: [
          "I want you to review this today.",
          "The client expects us to deliver on Monday."
        ]
      },
      {
        name: "Offering to do something",
        r: "Use \"Let me\" + plain verb.",
        ex: [
          "Let me check and get back to you.",
          "Let me share my screen."
        ]
      },
      {
        name: "Asking to be told",
        r: "Use \"let me know\" + if, when or a question word, and then normal word order.",
        ex: [
          "Let me know when the build is ready.",
          "Please let me know what you think."
        ]
      },
      {
        name: "Passing on a request or an instruction",
        r: "Use ask, tell or remind + person + \"to\" + verb. For \"do not\", say \"not to\".",
        ex: [
          "She asked me to join the call.",
          "He told us not to merge yet."
        ]
      },
      {
        name: "Promising that someone will do a job",
        r: "Use \"have\" + person + plain verb, or \"get\" + person + \"to\" + verb.",
        ex: [
          "I'll have someone call you back today.",
          "I will get Rohan to check the logs."
        ]
      },
      {
        name: "No choice, or a cause",
        r: "Use \"make\" + person or thing + plain verb. A person is forced; a thing is caused.",
        ex: [
          "The auditor made us redo the report.",
          "This bug makes the app crash on start."
        ]
      },
      {
        name: "What a tool or setting lets you do",
        r: "Use \"lets you\" + plain verb. \"allows you to\" and \"enables you to\" keep \"to\", and they need the person.",
        ex: [
          "This flag lets you skip the tests.",
          "This flag allows you to skip the tests."
        ]
      }
    ],
    no: [
      {
        name: "A polite request to the person in front of you",
        ex: "Could you review this today?",
        t: "requests"
      },
      {
        name: "After suggest: \"that\" and a full sentence",
        ex: "I suggest that we wait.",
        t: "report-verbs"
      },
      {
        name: "Arranging a job without naming who does it",
        ex: "I got the laptop repaired.",
        t: "get-done"
      },
      {
        name: "A suggestion that includes you",
        ex: "Let's start with the demo.",
        t: "imperative"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "first verb",
      ask: "person",
      small: "to",
      what: "action"
    },
    frames: [
      {
        tab: "want",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "wants"
          ],
          [
            "ask",
            "me"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "check it"
          ]
        ],
        end: ".",
        say: "She wants me to check it.",
        note: "Want, ask, tell, need, expect: the person, then \"to\", then the action. Never \"wants that I check\"."
      },
      {
        tab: "let",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "lets"
          ],
          [
            "ask",
            "me"
          ],
          [
            "what",
            "check it"
          ]
        ],
        end: ".",
        say: "She lets me check it.",
        note: "After \"let\", \"to\" goes away: the action is the plain verb. Many say \"let me to check\"."
      },
      {
        tab: "make",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "makes"
          ],
          [
            "ask",
            "me"
          ],
          [
            "what",
            "check it"
          ]
        ],
        end: ".",
        say: "She makes me check it.",
        note: "\"Make\" works like \"let\", but it means force. Plain verb, no \"to\"."
      },
      {
        tab: "have",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "has"
          ],
          [
            "ask",
            "me"
          ],
          [
            "what",
            "check it"
          ]
        ],
        end: ".",
        say: "She has me check it.",
        note: "\"Have\" + person: she arranges it, because she is in charge. Plain verb again."
      },
      {
        tab: "get",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "gets"
          ],
          [
            "ask",
            "me"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "check it"
          ]
        ],
        end: ".",
        say: "She gets me to check it.",
        note: "With \"get\", \"to\" comes back: get + person + \"to\" + action."
      }
    ]
  },
  form: [
    [
      "want, would like, need, expect + person",
      "to + verb",
      "I want you to review this."
    ],
    [
      "ask, tell, remind, allow, advise, invite + person",
      "to + verb",
      "She asked me to join."
    ],
    [
      "let + person",
      "plain verb",
      "Let me check."
    ],
    [
      "make + person",
      "plain verb",
      "The auditor made us redo it."
    ],
    [
      "help + person",
      "plain verb, or to + verb",
      "Asha helped me (to) set up the laptop."
    ],
    [
      "have + person",
      "plain verb",
      "I will have Rohan check it."
    ],
    [
      "get + person",
      "to + verb",
      "I will get Rohan to check it."
    ],
    [
      "with not",
      "not to + verb",
      "He told us not to merge."
    ],
    [
      "passive: was made, was asked, was told, was allowed",
      "to + verb",
      "We were made to wait."
    ],
    [
      "let me know",
      "if, when, what + normal word order",
      "Let me know when it is ready."
    ],
    [
      "explain, describe, suggest, say, mention",
      "no person straight after",
      "Explain it to me."
    ]
  ],
  rules: [
    {
      r: "When you say what was done to someone, \"to\" comes back after \"made\": we were made to wait. With \"let\", change to \"allowed\": we were allowed to leave.",
      ex: [
        "We were made to wait for an hour.",
        "She was asked to show her ID.",
        "We were allowed to leave early."
      ],
      not: "We were made wait for an hour.",
      more: true
    },
    {
      r: "\"Expect\" takes a person and \"to\". \"Hope\", \"think\" and \"suggest\" take \"that\" and a full sentence.",
      ex: [
        "We expect him to come at six.",
        "I hope that he comes at six.",
        "I suggest that he come early."
      ],
      not: "I hope him to come at six.",
      more: true
    },
    {
      r: "After see, hear and watch + a person, use the plain verb for the whole action, and -ing for a part of it.",
      ex: [
        "I saw him leave at five.",
        "I heard someone singing in the next flat."
      ],
      more: true
    },
    {
      r: "\"Enable\" and \"force\" keep \"to\", like \"allow\": enable you to, force him to. \"Make\" is the everyday word for \"force\".",
      ex: [
        "The loan enabled them to buy a house.",
        "Nobody forced him to sell it."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Without \"to\", or with it",
      cols: [
        "plain verb",
        "to + verb"
      ],
      rows: [
        [
          "Let me finish.",
          "Allow me to finish.",
          "The same meaning. \"Allow\" is formal."
        ],
        [
          "She made me rewrite it.",
          "She forced me to rewrite it.",
          "The same meaning. Only \"make\" drops \"to\"."
        ],
        [
          "I will have Rohan check it.",
          "I will get Rohan to check it.",
          "Both mean: I will arrange it. \"Get\" is more casual."
        ],
        [
          "They made us wait.",
          "We were made to wait.",
          "In the passive, \"to\" comes back."
        ],
        [
          "Help me move this.",
          "Help me to move this.",
          "Both are right after \"help\"."
        ]
      ],
      tip: "Only let, make and have drop \"to\", and help may drop it. Every other verb of this kind keeps it."
    }
  ],
  say: [
    {
      r: "\"Let me\" runs together in speech and sounds like LEM-mee. In \"let me know\", the strong word is KNOW.",
      ex: [
        "Let me know.",
        "Let me check.",
        "Let me share my screen."
      ]
    },
    {
      r: "In \"I want you to check\", the strong words are WANT and CHECK. \"You\" and \"to\" are weak and quick.",
      ex: [
        "I want you to check this.",
        "I need you to approve it."
      ]
    },
    {
      r: "Stress the person only when you mean this person and not another one.",
      ex: [
        "I want you to present, not Rohan.",
        "Let her decide. It is her project."
      ]
    },
    {
      r: "\"Asked\" is one beat, with no extra vowel: AHSKT. Before \"to\" it almost joins: AHSK-tuh.",
      ex: [
        "She asked me to wait.",
        "I was asked to present."
      ]
    }
  ],
  traps: [
    {
      wrong: "I want that you come with me.",
      right: "I want you to come with me.",
      note: "\"Want\" takes the person and \"to\", never \"that\". (Step 1)",
      habit: true
    },
    {
      wrong: "Please let me to know your plan.",
      right: "Please let me know your plan.",
      note: "After \"let me\" the verb is plain: let me know, let me check. (Step 3)",
      habit: true
    },
    {
      wrong: "Let me know where are you.",
      right: "Let me know where you are.",
      note: "After \"let me know\", the order is plain: you, then \"are\". (Step 3)",
      habit: true
    },
    {
      wrong: "The doctor made me to walk every day.",
      right: "The doctor made me walk every day.",
      note: "After \"made me\" the verb is plain, with no \"to\". (Step 4)",
      habit: true
    },
    {
      wrong: "She helped me cooking the rice.",
      right: "She helped me cook the rice.",
      note: "After \"help\" + the person, use the plain verb, or \"to\" + the verb. (Step 6)"
    },
    {
      wrong: "I will get him fix the fan.",
      right: "I will get him to fix the fan.",
      note: "\"Get\" keeps \"to\". \"Have\" does not: I will have him fix the fan. (Step 7)"
    },
    {
      wrong: "Do you want that I help you?",
      right: "Do you want me to help you?",
      note: "To offer help, say \"Do you want me to\". \"Shall I help you?\" is right too. (Step 9)",
      habit: true
    },
    {
      wrong: "This pass allows to enter from any gate.",
      right: "This pass allows you to enter from any gate.",
      note: "\"Allow\" needs a person before \"to\". Or say \"lets you enter\". (Step 10)",
      habit: true
    },
    {
      wrong: "Can you explain me the rules?",
      right: "Can you explain the rules to me?",
      note: "\"Explain\" takes the thing first, then \"to\" and the person. \"Tell me the rules\" is right. (Step 11)",
      habit: true
    },
    {
      wrong: "Kindly intimate me once it is done.",
      right: "Please let me know once it is done.",
      note: "\"Intimate\" for \"inform\" is used in Indian official writing. Elsewhere it is rare and reads like a legal notice. \"Let me know\" is the everyday phrase.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      q: "\"My manager made me work on Saturday.\" Did I choose to work on Saturday?",
      options: [
        "Yes: it was my own idea",
        "No: I had no choice",
        "Yes: I asked for permission"
      ],
      answer: 1,
      why: "\"Make\" + person + verb means force. If I had asked and got a yes, it would be \"let me work\".",
      step: 4
    },
    {
      t: "choose",
      stage: 1,
      q: "\"My manager let me work from home.\" What did the manager do?",
      options: [
        "Allowed it",
        "Forced it",
        "Refused it"
      ],
      answer: 0,
      why: "\"Let\" + person + verb means allow. The person wanted to do it, and the manager said yes.",
      step: 2
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"I will have my son bring the papers.\" Who will bring the papers?",
      options: [
        "I will bring them myself",
        "Nobody: it is only a wish",
        "My son will: I will arrange it"
      ],
      answer: 2,
      why: "\"Have\" + a person + a verb means that you arrange for that person to do the job."
    },
    {
      t: "match",
      stage: 1,
      step: 4,
      left: [
        "My father let me cook.",
        "My father made me cook.",
        "My father helped me cook.",
        "My father asked me to cook."
      ],
      right: [
        "I was allowed to.",
        "I had no choice.",
        "We did it together.",
        "It was a request."
      ],
      why: "Let is allow. Make is no choice. Help is do part of it with you. Ask is a request."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Asha wants Farhan to cook tonight.\" If Asha gets her wish, who cooks?",
      options: [
        "Asha cooks",
        "Farhan cooks",
        "Nobody cooks"
      ],
      answer: 1,
      why: "The person between \"want\" and \"to\" does the action. Asha has the wish, and Farhan does the cooking."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Please let me to know the date.",
      answers: [
        "Please let me know the date."
      ],
      why: "After \"let\" + the person, the verb is plain: let me know."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "I want that you come home early today.",
      answers: [
        "I want you to come home early today.",
        "I need you to come home early today.",
        "I would like you to come home early today.",
        "I want you home early today."
      ],
      why: "\"Want\" never takes \"that\". Say want + the person + \"to\" + the verb."
    },
    {
      t: "place",
      stage: 2,
      step: 1,
      words: [
        "I",
        "would",
        "like",
        "to",
        "meet",
        "my",
        "wife."
      ],
      gap: 3,
      word: "you",
      options: [
        "you",
        "your",
        "that you"
      ],
      why: "The person goes between \"would like\" and \"to\": I would like you to meet my wife."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "The traffic made us ___ our train. (miss)",
      answers: [
        "miss"
      ],
      why: "After \"made us\" the verb is plain: made us miss. No \"to\", and no past form."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Can you help me ___ this bag up the stairs? (carry)",
      answers: [
        "carry",
        "to carry"
      ],
      why: "After \"help me\" both are right: carry, or to carry. The -ing form is not."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "I will get the plumber ___ at the tap tomorrow. (look)",
      answers: [
        "to look"
      ],
      why: "\"Get\" + the person keeps \"to\": get the plumber to look. \"Have the plumber look\" has none."
    },
    {
      t: "fill",
      stage: 2,
      q: "We were made ___ for an hour at the gate. (wait)",
      answers: [
        "to wait"
      ],
      why: "\"To\" comes back here: we were made to wait. But we say \"they made us wait\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "she",
        "asked",
        "me",
        "not",
        "to",
        "call",
        "her",
        "at",
        "night"
      ],
      answers: [
        "She asked me not to call her at night."
      ],
      also: [
        "She asked me to not call her at night.",
        "At night she asked me not to call her.",
        "At night she asked me to not call her."
      ],
      why: "Ask + the person + \"not to\" + the verb."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "This pass ___ use all the city buses.",
      options: [
        "allows to",
        "allows you to",
        "allows that you"
      ],
      answer: 1,
      why: "\"Allow\" needs a person before \"to\": allows you to use. Or say \"lets you use\", with no \"to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 11,
      wrong: "Can you explain me this form?",
      answers: [
        "Can you explain this form to me?",
        "Can you explain this form?",
        "Can you explain to me this form?"
      ],
      why: "After \"explain\" the thing comes first, then \"to\" and the person: explain this form to me."
    },
    {
      t: "dictate",
      stage: 2,
      say: "Let me know if you need anything.",
      why: "\"Let me\" runs together and sounds like \"lemme\". Write it as two words, with the plain verb after it: let me know.",
      step: 3
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Let me know where is the key.",
      answers: [
        "Let me know where the key is."
      ],
      why: "After \"let me know\" the order is plain: the key, then \"is\". It is not a question."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "I ___ you can come to our wedding.",
      options: [
        "hope that",
        "want that",
        "would like that"
      ],
      answer: 0,
      why: "\"Hope\" takes \"that\" and a full sentence. \"Want\" and \"would like\" take the person and \"to\": I want you to come."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "She helped me filling in the form.",
      answers: [
        "She helped me fill in the form.",
        "She helped me fill out the form.",
        "She helped me to fill in the form.",
        "She helped me to fill out the form.",
        "She helped me fill the form in.",
        "She helped me fill the form out.",
        "She helped me fill the form.",
        "She helped me to fill the form in.",
        "She helped me to fill the form out.",
        "She helped me to fill the form.",
        "She helped me with the form.",
        "She helped me with filling in the form."
      ],
      why: "After \"help\" + the person: the plain verb, or \"to\" + the verb."
    },
    {
      t: "fill",
      stage: 2,
      q: "I will have someone ___ you back within the hour. (call)",
      answers: [
        "call"
      ],
      why: "\"Have\" + person + plain verb: have someone call you back. This is the standard promise on a support call.",
      step: 7
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat to a teammate. You need her review today. Use want, would like or need + you + \"to\", or a \"Could you\" request.",
      plain: "I want that you review my PR today.",
      answers: [
        "I'd like you to review my PR today, if you have time.",
        "Could you review my PR today?",
        "I would like you to review my PR today.",
        "I need you to review my PR today, please."
      ],
      need: [
        {
          label: "person + \"to\" + verb, or a \"Could you\" request",
          re: "\\b(want|need|like|expect) you to (review|look|check|take|have|go)\\b|\\b(could|can|would|will) you (please )?(review|look|check|take|have|go)\\b|\\bwould you mind (reviewing|looking|checking|taking|having|going)\\b|\\bplease (review|look at|check|take a look|have a look|go through)\\b"
        }
      ],
      avoid: [
        {
          label: "No \"that\" after want, would like or need: say \"I want you to\"",
          any: [
            "want that",
            "like that you",
            "need that you",
            "wish that you"
          ]
        }
      ],
      bad: [
        "I want that you review my PR today.",
        "I would like that you review my PR today.",
        "I want you review my PR today."
      ],
      why: "\"I want you to\" is direct: fine from a lead, strong to a senior. \"I'd like you to\" and \"Could you\" are softer. None of them takes \"that\".",
      step: 1
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Email to a client. Your finance team will send the invoice, not you. Say that you will arrange it, with have, get or ask.",
      plain: "I will tell finance team that they send you the invoice.",
      answers: [
        "I will have our finance team send you the invoice.",
        "I will get our finance team to send you the invoice.",
        "I will ask our finance team to send you the invoice.",
        "I'll have the finance team send the invoice today."
      ],
      need: [
        {
          label: "have + person + verb, or get / ask + person + \"to\" + verb",
          re: "\\bhave (our|the|my|someone|somebody|finance|accounts|them)( (?!to\\b)[a-z]+){0,5}? (send|share|email|resend|forward|issue)\\b|\\b(get|ask|asked|tell|request) (our|the|my|someone|somebody|finance|accounts|them)( (?!to\\b)[a-z]+){0,5}? to (send|share|email|resend|forward|issue)\\b"
        }
      ],
      avoid: [
        {
          label: "No \"to\" after have + person. \"To\" after get + person. No \"that they\"",
          any: [
            "have our finance team to",
            "have the finance team to",
            "have my finance team to",
            "have finance to",
            "get our finance team send",
            "get the finance team send",
            "team that they",
            "finance that they"
          ]
        }
      ],
      bad: [
        "I will have our finance team to send you the invoice.",
        "I will get our finance team send you the invoice.",
        "I will tell our finance team that they send you the invoice."
      ],
      why: "\"Have\" + person + plain verb and \"get\" + person + \"to\" both say: I will arrange it. \"Ask\" + person + \"to\" is the neutral choice.",
      step: 7
    },
    {
      t: "build",
      stage: 3,
      start: "Let me know.",
      why: "Two plain verbs: let + me + know, and have + Meera + call. No \"to\" after either.",
      steps: [
        {
          add: "if you need anything",
          answers: [
            "Let me know if you need anything.",
            "If you need anything, let me know."
          ],
          bad: [
            "Let me to know if you need anything.",
            "Let me know that if you need anything."
          ]
        },
        {
          add: "and I will have Meera call you",
          answers: [
            "Let me know if you need anything, and I will have Meera call you.",
            "If you need anything, let me know, and I will have Meera call you."
          ],
          bad: [
            "Let me know if you need anything, and I will have Meera to call you.",
            "Let me know if you need anything, and I will have Meera calls you."
          ]
        }
      ],
      step: 3
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "My teacher made me to write it again, and she wants that I read it in class.",
      answers: [
        "My teacher made me write it again, and she wants me to read it in class.",
        "My teacher made me write it again, and she would like me to read it in class.",
        "My teacher made me write it again, and wants me to read it in class.",
        "My teacher made me write it again, and would like me to read it in class.",
        "My teacher made me write it again and she wants me to read it in class.",
        "My teacher made me write it again and she would like me to read it in class.",
        "My teacher made me write it again and wants me to read it in class.",
        "My teacher made me write it again and would like me to read it in class.",
        "My teacher makes me write it again, and she wants me to read it in class.",
        "My teacher makes me write it again, and she would like me to read it in class.",
        "My teacher makes me write it again, and wants me to read it in class.",
        "My teacher makes me write it again, and would like me to read it in class.",
        "My teacher makes me write it again and she wants me to read it in class.",
        "My teacher makes me write it again and she would like me to read it in class.",
        "My teacher makes me write it again and wants me to read it in class.",
        "My teacher makes me write it again and would like me to read it in class."
      ],
      why: "Made + me + the plain verb: made me write. Wants + me + \"to\" + the verb: wants me to read."
    },
    {
      t: "order",
      stage: 3,
      step: 1,
      tiles: [
        "my",
        "parents",
        "want",
        "us",
        "to",
        "visit",
        "them",
        "before",
        "Diwali"
      ],
      answers: [
        "My parents want us to visit them before Diwali."
      ],
      also: [
        "Before Diwali my parents want us to visit them."
      ],
      why: "Want + the person + \"to\" + the verb. After \"want\", the person is \"us\", not \"we\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 10,
      wrong: "This app allows to pay bills at home, and it helps you saving money.",
      answers: [
        "This app allows you to pay bills at home, and it helps you save money.",
        "This app allows you to pay bills at home, and it helps you to save money.",
        "This app allows you to pay bills at home, and it helps us save money.",
        "This app allows you to pay bills at home, and it helps us to save money.",
        "This app allows you to pay bills at home, and helps you save money.",
        "This app allows you to pay bills at home, and helps you to save money.",
        "This app allows you to pay bills at home, and helps us save money.",
        "This app allows you to pay bills at home, and helps us to save money.",
        "This app lets you pay bills at home, and it helps you save money.",
        "This app lets you pay bills at home, and it helps you to save money.",
        "This app lets you pay bills at home, and it helps us save money.",
        "This app lets you pay bills at home, and it helps us to save money.",
        "This app lets you pay bills at home, and helps you save money.",
        "This app lets you pay bills at home, and helps you to save money.",
        "This app lets you pay bills at home, and helps us save money.",
        "This app lets you pay bills at home, and helps us to save money.",
        "This app lets us pay bills at home, and it helps you save money.",
        "This app lets us pay bills at home, and it helps you to save money.",
        "This app lets us pay bills at home, and it helps us save money.",
        "This app lets us pay bills at home, and it helps us to save money.",
        "This app lets us pay bills at home, and helps you save money.",
        "This app lets us pay bills at home, and helps you to save money.",
        "This app lets us pay bills at home, and helps us save money.",
        "This app lets us pay bills at home, and helps us to save money.",
        "This app allows us to pay bills at home, and it helps you save money.",
        "This app allows us to pay bills at home, and it helps you to save money.",
        "This app allows us to pay bills at home, and it helps us save money.",
        "This app allows us to pay bills at home, and it helps us to save money.",
        "This app allows us to pay bills at home, and helps you save money.",
        "This app allows us to pay bills at home, and helps you to save money.",
        "This app allows us to pay bills at home, and helps us save money.",
        "This app allows us to pay bills at home, and helps us to save money."
      ],
      why: "\"Allows\" needs a person before \"to\": allows you to pay. After \"helps you\" comes the plain verb: save."
    },
    {
      t: "say",
      stage: 2,
      text: "Let me know what you think.",
      step: 3
    },
    {
      t: "choose",
      stage: 3,
      step: 7,
      q: "Your brother never sees a doctor. You will persuade him to go. Which line says that?",
      options: [
        "I'll make him go.",
        "I'll get him to go.",
        "I'll let him go."
      ],
      answer: 1,
      why: "\"Get\" + the person + \"to\" means persuade or arrange. \"Make\" gives him no choice, and \"let\" allows him."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "That looks heavy. Let me ___ the door for you. (open)",
      answers: [
        "open"
      ],
      why: "After \"let me\" the verb is plain: open."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My aunt let us to pick mangoes from her tree.",
      answers: [
        "My aunt let us pick mangoes from her tree.",
        "My aunt allowed us to pick mangoes from her tree."
      ],
      why: "After \"let\" + the person, there is no \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I called to remind you ___ your passport tomorrow. (bring)",
      answers: [
        "to bring"
      ],
      why: "\"Remind\" + the person + \"to\" + the verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "The nurse told him to don't lift heavy things.",
      answers: [
        "The nurse told him not to lift heavy things.",
        "The nurse told him never to lift heavy things.",
        "The nurse told him to not lift heavy things.",
        "The nurse asked him not to lift heavy things.",
        "The nurse asked him never to lift heavy things.",
        "The nurse asked him to not lift heavy things.",
        "The nurse told him that he should not lift heavy things.",
        "The nurse told him that he must not lift heavy things.",
        "The nurse told him that he shouldn't lift heavy things.",
        "The nurse told him he should not lift heavy things.",
        "The nurse told him he must not lift heavy things.",
        "The nurse told him he shouldn't lift heavy things."
      ],
      why: "For \"don't\", say \"not to\" + the verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Can you help me ___ my homework? It is maths.",
      answers: [
        "with",
        "do",
        "to do",
        "finish",
        "to finish"
      ],
      why: "With a thing, say \"help me with\". \"Help me do my homework\" is right too."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "My parents don't want that I live alone.",
      answers: [
        "My parents don't want me to live alone.",
        "My parents don't want me living alone.",
        "My parents wouldn't like me to live alone."
      ],
      why: "\"Want\" takes the person and \"to\", also after \"don't\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The guard didn't let us ___ in after nine. (go)",
      answers: [
        "go"
      ],
      why: "\"Let us\" + the plain verb, also after \"didn't\"."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "I",
        "don't",
        "want",
        "you",
        "to",
        "worry",
        "about",
        "money"
      ],
      answers: [
        "I don't want you to worry about money."
      ],
      why: "\"Don't\" goes before \"want\". Then the person, \"to\" and the verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Do you want that I bring some food?",
      answers: [
        "Do you want me to bring some food?",
        "Would you like me to bring some food?",
        "Shall I bring some food?",
        "Should I bring some food?"
      ],
      why: "To offer something, say \"Do you want me to\" + the verb."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "what",
        "do",
        "you",
        "want",
        "me",
        "to",
        "say"
      ],
      end: "?",
      answers: [
        "What do you want me to say?"
      ],
      why: "The question word, \"do you want\", the person, then \"to\" + the verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "What made you ___ your mind? (change)",
      answers: [
        "change"
      ],
      why: "After \"made you\" the verb is plain, also in a question."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "We weren't allowed ___ photos in the museum. (take)",
      answers: [
        "to take"
      ],
      why: "\"Allowed\" keeps \"to\": allowed to take."
    },
    {
      t: "fill",
      stage: 2,
      step: 11,
      q: "I did not understand the bill, so she explained it ___ me.",
      answers: [
        "to",
        "for"
      ],
      why: "After \"explain\", the person comes after \"to\": explained it to me. \"For me\" also works: it means that she did it to help."
    },
    {
      t: "fix",
      stage: 2,
      step: 11,
      wrong: "He said me goodbye and left.",
      answers: [
        "He said goodbye to me and left.",
        "He told me goodbye and left.",
        "He said goodbye and left."
      ],
      why: "\"Say\" takes the words first, then \"to\" and the person."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your family. What do they want you to do? What do they let you do, or not let you do? What makes you laugh? Who helps you?",
      min: 5,
      checklist: [
        "\"Want\" has a person and \"to\" after it, with no \"that\"",
        "\"Let\" and \"make\" have a person and the plain verb",
        "\"Help\" has no -ing after the person"
      ],
      model: "My mother wants me to call her every evening. My wife doesn't let me use my phone at dinner, and she is right. My daughter makes me laugh when she copies my voice. I help her do her homework, and she helps me water the plants. On Sundays we ask my brother to join us for lunch."
    },
    {
      kind: "speak",
      ask: "Say aloud how code review works in your team. Who asks whom to review? What does a reviewer make you change? What does your lead let you decide?",
      secs: 45,
      checklist: [
        "\"ask\" + person + \"to\" + verb",
        "\"make\" and \"let\" + person + plain verb",
        "\"asked\" as one beat: AHSKT"
      ],
      model: "In my team, the author asks two people to review each change. The reviewers often make us add tests before they approve. Our lead lets us decide the design of small features. For bigger changes, she wants us to write a short design note first. If I am stuck, I get a senior engineer to pair with me."
    }
  ],
  probe: [
    6,
    7,
    24
  ],
  see: [
    "t:ing-to",
    "t:try-stop",
    "t:requests",
    "t:verb-with",
    "t:report-verbs",
    "t:get-done",
    "t:said-told",
    "l:verbs-ing-or-to"
  ],
  advPractice: [
    12
  ]
};
