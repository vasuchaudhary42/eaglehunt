// Grammar topic "said-told". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every way to join one part from each list: for long "fix" answers, so that no right version is refused.
const each = (...lists) => lists.reduce((acc, l) => acc.flatMap(a => l.map(b => a + b)), ['']);

module.exports = {
  v: 2,
  id: "said-told",
  name: "Reported speech (direct and indirect speech)",
  title: "said, told, asked",
  level: "core",
  needs: [
    "past",
    "ask"
  ],
  hook: "Say the words, tell a person: \"He said it was late\", \"He told me it was late\". For a question, \"He asked if I was free\".",
  use: "For passing on what someone said, asked you, or told you to do: a phone call, news from home, what the doctor said.",
  glance: {
    cols: [
      "You pass on",
      "Use",
      "Example"
    ],
    rows: [
      [
        "Words, with no person",
        "said",
        "He *said* the shop was closed."
      ],
      [
        "Words, with a person",
        "told me",
        "He *told me* the shop was closed."
      ],
      [
        "A yes or no question",
        "asked if",
        "She *asked if* I was free."
      ],
      [
        "A question with where, why, when",
        "asked where",
        "She *asked where* I lived."
      ],
      [
        "An order or a request",
        "told me to, asked me to",
        "She *told me to* wait."
      ],
      [
        "\"Don't\"",
        "told me not to",
        "She *told me not to* worry."
      ]
    ]
  },
  steps: [
    {
      name: "Do I use say or tell?",
      say: [
        "Look at the word right after the verb. If it is a person, use *tell*. If there is no person, use *say*. The word \"that\" can stay or go: both are right."
      ],
      tables: [
        {
          cols: [
            "Use",
            "What comes next",
            "Example"
          ],
          rows: [
            [
              "*said*",
              "the words",
              "He *said* (that) it was cheap."
            ],
            [
              "*told*",
              "a person, then the words",
              "He *told me* (that) it was cheap."
            ],
            [
              "*said to*",
              "a person (less common)",
              "He *said to me* that it was cheap."
            ]
          ]
        },
        {
          title: "The person after \"tell\" is one of these",
          cols: [
            "Person",
            "Example"
          ],
          rows: [
            [
              "me, us, you",
              "She told *us* the news."
            ],
            [
              "him, her, them",
              "I told *him* the price."
            ],
            [
              "a name, my father",
              "I told *my father* everything."
            ]
          ]
        }
      ],
      not: {
        wrong: "He said me that it was cheap.",
        right: "He told me that it was cheap."
      },
      try: [
        {
          q: "My wife ___ me the tap was leaking.",
          options: [
            "said",
            "told"
          ],
          answer: 1,
          why: "\"Me\" is a person, and it comes right after the verb: told me."
        },
        {
          q: "The driver ___ the road was closed.",
          options: [
            "said",
            "told"
          ],
          answer: 0,
          why: "There is no person after the verb, so use \"said\"."
        },
        {
          q: "Did you tell ___ about the party?",
          options: [
            "to Neha",
            "Neha"
          ],
          answer: 1,
          why: "After \"tell\", the person comes straight away, with no \"to\"."
        }
      ]
    },
    {
      name: "How do I say no and ask with say and tell?",
      say: [
        "Use *didn't* and *did*, as with any verb. After them, the verb goes back to *say* or *tell*, because \"did\" already shows the past."
      ],
      tables: [
        {
          cols: [
            "When",
            "say",
            "tell"
          ],
          rows: [
            [
              "Now, usual",
              "I *say*, she *says*",
              "I *tell*, she *tells*"
            ],
            [
              "Past",
              "she *said*",
              "she *told* me"
            ],
            [
              "No",
              "she *didn't say*",
              "she *didn't tell* me"
            ],
            [
              "Question",
              "What *did* she *say*?",
              "What *did* she *tell* you?"
            ]
          ],
          note: "To ask someone to repeat, say \"Sorry, what did you say?\""
        }
      ],
      not: {
        wrong: "She didn't told me her name.",
        right: "She didn't tell me her name."
      },
      try: [
        {
          q: "What did the doctor ___?",
          options: [
            "say",
            "said",
            "told"
          ],
          answer: 0,
          why: "\"Did\" already shows the past, so the verb is plain. There is no person after it, so it is \"say\"."
        },
        {
          q: "He didn't ___ me the reason.",
          options: [
            "told",
            "say",
            "tell"
          ],
          answer: 2,
          why: "\"Me\" needs \"tell\", and after \"didn't\" the verb is plain."
        },
        {
          q: "My mother always ___ I work too much.",
          options: [
            "says",
            "say",
            "tells"
          ],
          answer: 0,
          why: "My mother is \"she\", so add -s. There is no person after the verb, so it is \"says\"."
        }
      ]
    },
    {
      name: "Do I say I, he or she in the report?",
      say: [
        "You are the speaker now, so change the people to fit you. After \"said that\", the word *I* means you, not the first person who spoke."
      ],
      tables: [
        {
          cols: [
            "The exact words",
            "Your report"
          ],
          rows: [
            [
              "Ravi: \"*I* am hungry.\"",
              "Ravi said *he* was hungry."
            ],
            [
              "Asha: \"*My* bag is heavy.\"",
              "Asha said *her* bag was heavy."
            ],
            [
              "Ravi, to you: \"*You* are right.\"",
              "Ravi said *I* was right."
            ],
            [
              "Asha, to you: \"I like *your* shirt.\"",
              "Asha said she liked *my* shirt."
            ],
            [
              "The boys: \"*We* are bored.\"",
              "The boys said *they* were bored."
            ]
          ]
        }
      ],
      not: {
        wrong: "Ravi said that I am hungry, so I gave him food.",
        right: "Ravi said that he was hungry, so I gave him food."
      },
      try: [
        {
          q: "Sunil: \"I have a cold.\" You tell your wife: \"Sunil said ___ had a cold.\"",
          options: [
            "I",
            "he"
          ],
          answer: 1,
          why: "Sunil has the cold, and he is \"he\" when you talk about him."
        },
        {
          q: "Your aunt tells you: \"Your food is lovely.\" You say: \"My aunt said ___ food was lovely.\"",
          options: [
            "my",
            "your",
            "her"
          ],
          answer: 0,
          why: "The food is yours, and you are speaking now: my food."
        },
        {
          q: "Meena says: \"Tarun said I should rest.\" Who should rest?",
          options: [
            "Tarun",
            "Meena"
          ],
          answer: 1,
          why: "\"I\" is the person who is speaking now: Meena."
        }
      ]
    },
    {
      name: "Why does is become was?",
      say: [
        "The person spoke in the past. So the verb in your report usually moves one step into the past too."
      ],
      tables: [
        {
          cols: [
            "Exact words",
            "Report",
            "Example"
          ],
          rows: [
            [
              "am, is",
              "*was*",
              "\"I am tired.\" She said she *was* tired."
            ],
            [
              "are",
              "*were*",
              "\"We are lost.\" They said they *were* lost."
            ],
            [
              "like, need",
              "*liked, needed*",
              "\"I need help.\" He said he *needed* help."
            ],
            [
              "will",
              "*would*",
              "\"I'll call.\" She said she *would* call."
            ],
            [
              "can",
              "*could*",
              "\"I can't swim.\" He said he *couldn't* swim."
            ],
            [
              "have lost",
              "*had lost*",
              "\"I've lost it.\" She said she *had lost* it."
            ],
            [
              "lost",
              "*had lost*, or *lost*",
              "\"I lost it.\" She said she *had lost* it."
            ],
            [
              "must, have to",
              "*had to*",
              "\"I have to go.\" He said he *had to* go."
            ]
          ],
          note: "In speech, a past verb often stays as it is: \"She said she lost it.\""
        }
      ],
      not: {
        wrong: "Last week he said he will come, but he never came.",
        right: "Last week he said he would come, but he never came."
      },
      try: [
        {
          q: "\"I can drive.\" Years ago she told me she ___ drive.",
          options: [
            "could",
            "can",
            "will"
          ],
          answer: 0,
          why: "The words are old, so \"can\" moves to \"could\"."
        },
        {
          q: "\"We are at the airport.\" An hour later: \"They said they ___ at the airport.\"",
          options: [
            "are",
            "were",
            "had"
          ],
          answer: 1,
          why: "They have moved on by now, so \"are\" becomes \"were\"."
        },
        {
          q: "\"I will pay you on Monday.\" He never paid. \"He said he ___ pay me on Monday.\"",
          options: [
            "will",
            "would"
          ],
          answer: 1,
          why: "That Monday is over, so \"will\" becomes \"would\"."
        }
      ]
    },
    {
      name: "Can I keep is and will?",
      say: [
        "Yes, if it is still true as you speak. Then both forms are right. If it is over, or you do not believe it, use the past form. After *says*, nothing changes."
      ],
      tables: [
        {
          cols: [
            "When",
            "What to say"
          ],
          rows: [
            [
              "Still true now",
              "She said the shop *is* open till ten. / She said the shop *was* open till ten."
            ],
            [
              "Over, or not true",
              "He said the shop *was* open, but it was closed."
            ],
            [
              "Fresh news, with \"says\"",
              "Mum *says* dinner *is* ready."
            ],
            [
              "A sign, a letter, a message",
              "The sign *says* the lift *is* broken."
            ]
          ],
          note: "Not sure? The past form after \"said\" is always safe."
        }
      ],
      not: {
        wrong: "He said the shop is open, but it was closed.",
        right: "He said the shop was open, but it was closed."
      },
      try: [
        {
          q: "The sign ___ \"No parking\".",
          options: [
            "says",
            "tells"
          ],
          answer: 0,
          why: "A sign says its words. \"Tells\" would need a person: the sign tells you."
        },
        {
          q: "Dad said the bank ___ open, but we found it shut.",
          options: [
            "is",
            "was"
          ],
          answer: 1,
          why: "It was not true, so use the past form."
        },
        {
          q: "\"She said she lives in Kochi.\" She still lives there. Is this sentence right?",
          options: [
            "Yes",
            "No"
          ],
          answer: 0,
          why: "It is still true, so the verb may stay. \"She said she lived in Kochi\" is right too."
        }
      ]
    },
    {
      name: "How do I report a yes or no question?",
      say: [
        "Use *asked if*, then the person, then the verb. Do not use do, does or did. *Whether* means the same as *if* here. You can add a person after \"asked\": asked me if."
      ],
      tables: [
        {
          cols: [
            "The question",
            "The report"
          ],
          rows: [
            [
              "\"*Are* you free?\"",
              "He asked *if* I *was* free."
            ],
            [
              "\"*Do* you eat fish?\"",
              "She asked me *if* I *ate* fish."
            ],
            [
              "\"*Can* you drive?\"",
              "He asked *if* I *could* drive."
            ],
            [
              "\"*Did* you call?\"",
              "She asked *if* I *had called*."
            ],
            [
              "\"*Will* it rain?\"",
              "He asked *whether* it *would* rain."
            ]
          ],
          note: "The report is not a question, so it ends with a full stop."
        }
      ],
      not: {
        wrong: "She asked me that was I married.",
        right: "She asked me if I was married."
      },
      to: [
        "indirect-q"
      ],
      try: [
        {
          q: "The guard asked ___ my ID with me.",
          options: [
            "did I have",
            "if I had",
            "that I had"
          ],
          answer: 1,
          why: "A yes or no question takes \"if\", then the person, then the verb."
        },
        {
          q: "\"Do you like it?\" She asked if I ___ it.",
          options: [
            "did like",
            "do like",
            "liked"
          ],
          answer: 2,
          why: "\"Do\" goes away in the report, and \"like\" becomes \"liked\"."
        },
        {
          q: "He asked me ___ I needed a bag.",
          options: [
            "that",
            "whether"
          ],
          answer: 1,
          why: "\"Whether\" works like \"if\". \"That\" is never used for a question."
        }
      ]
    },
    {
      name: "How do I report where, what and why?",
      say: [
        "Say *asked*, then the question word, then the person, then the verb. The order is as in a plain sentence, with no do, does or did. Never put \"that\" before the question word."
      ],
      tables: [
        {
          cols: [
            "The question",
            "The report"
          ],
          rows: [
            [
              "\"Where *is the bank*?\"",
              "He asked where *the bank was*."
            ],
            [
              "\"What *do you want*?\"",
              "She asked what *I wanted*."
            ],
            [
              "\"Why *are you* late?\"",
              "He asked me why *I was* late."
            ],
            [
              "\"When *did you arrive*?\"",
              "They asked when *I had arrived*."
            ],
            [
              "\"How much *does it cost*?\"",
              "She asked how much *it cost*."
            ],
            [
              "\"Who *called*?\"",
              "He asked who *had called*."
            ]
          ]
        }
      ],
      tip: "In quick talk you will hear \"He asked me where was the bank\", even from good speakers. Learn \"where the bank was\": it is right everywhere, in speech and in writing.",
      not: {
        wrong: "He asked me that where the bank was.",
        right: "He asked me where the bank was."
      },
      to: [
        "indirect-q"
      ],
      try: [
        {
          q: "The tailor asked me when ___ it.",
          options: [
            "did I need",
            "I needed",
            "that I needed"
          ],
          answer: 1,
          why: "After \"when\": the person, then the verb. There is no \"did\"."
        },
        {
          q: "She asked where ___.",
          options: [
            "I worked",
            "did I work"
          ],
          answer: 0,
          why: "It is a report: the person, then the verb, with no \"did\"."
        },
        {
          q: "My son asked me ___ the sky is blue.",
          options: [
            "that why",
            "why"
          ],
          answer: 1,
          why: "The question word comes straight after the person, with no \"that\"."
        }
      ]
    },
    {
      name: "How do I pass on an order or a request?",
      say: [
        "Use *told* or *asked*, then the person, then *to* and the verb. \"Told\" is an order or advice. \"Asked\" is a polite request. For \"don't\", say *not to*."
      ],
      tables: [
        {
          cols: [
            "The exact words",
            "The report"
          ],
          rows: [
            [
              "\"Sit down.\"",
              "He *told me to* sit down."
            ],
            [
              "\"Please help me.\"",
              "She *asked me to* help her."
            ],
            [
              "\"Drink more water.\"",
              "The doctor *told him to* drink more water."
            ],
            [
              "\"Don't worry.\"",
              "She *told us not to* worry."
            ],
            [
              "\"Please don't smoke here.\"",
              "They *asked him not to* smoke there."
            ]
          ]
        }
      ],
      tip: "With no person, \"She said to wait outside\" is right too.",
      not: {
        wrong: "She said me to wait outside.",
        right: "She told me to wait outside."
      },
      to: [
        "let-make"
      ],
      try: [
        {
          q: "The nurse told my father ___ salt.",
          options: [
            "don't eat",
            "to don't eat",
            "not to eat"
          ],
          answer: 2,
          why: "\"Don't\" becomes \"not to\" in a report: told him not to eat."
        },
        {
          q: "My neighbour ___ me to water her plants.",
          options: [
            "said",
            "asked"
          ],
          answer: 1,
          why: "A request to a person: asked me to. After \"said\" we cannot put \"me\"."
        },
        {
          q: "He told me ___ early.",
          options: [
            "come",
            "to come",
            "that come"
          ],
          answer: 1,
          why: "After the person, you need \"to\" and the verb."
        }
      ]
    },
    {
      name: "Do I change today and tomorrow?",
      say: [
        "Only if the day has changed. On the same day, \"tomorrow\" can stay. Later, \"tomorrow\" would mean a different day, so change it. \"Here\" changes in the same way."
      ],
      tables: [
        {
          cols: [
            "The exact words",
            "Reported later"
          ],
          rows: [
            [
              "today",
              "*that day*"
            ],
            [
              "tonight",
              "*that night*"
            ],
            [
              "tomorrow",
              "*the next day*"
            ],
            [
              "yesterday",
              "*the day before*"
            ],
            [
              "next week",
              "*the week after*"
            ],
            [
              "here",
              "*there*"
            ]
          ]
        },
        {
          title: "She said on Friday: \"I'll come tomorrow.\"",
          cols: [
            "When you report it",
            "What you say"
          ],
          rows: [
            [
              "On Friday",
              "She said she'll come *tomorrow*."
            ],
            [
              "On Tuesday",
              "She said she would come *the next day*."
            ]
          ]
        }
      ],
      not: {
        wrong: "Last May he said he was leaving tomorrow, and he left.",
        right: "Last May he said he was leaving the next day, and he left."
      },
      try: [
        {
          q: "This morning Dev said: \"I'll fix it tomorrow.\" It is evening now. You say: \"Dev said he'll fix it ___.\"",
          options: [
            "tomorrow",
            "the day before",
            "yesterday"
          ],
          answer: 0,
          why: "It is still the same day, so \"tomorrow\" means the same thing."
        },
        {
          q: "In June she said: \"I start today.\" In August you say: \"She said she was starting ___.\"",
          options: [
            "today",
            "that day"
          ],
          answer: 1,
          why: "\"Today\" would now mean a day in August."
        },
        {
          q: "At the hotel he said: \"I like it here.\" At home you say: \"He said he liked it ___.\"",
          options: [
            "there",
            "here"
          ],
          answer: 0,
          why: "You are not at the hotel now, so \"here\" becomes \"there\"."
        }
      ]
    },
    {
      name: "say, tell, speak or talk?",
      say: [
        "*Say* and *tell* give the message. *Speak* and *talk* only tell us that people had a conversation: *to* a person, *about* a thing. A few pairs are fixed, so learn them whole."
      ],
      tables: [
        {
          cols: [
            "Use",
            "For",
            "Example"
          ],
          rows: [
            [
              "say",
              "the words",
              "She *said* it was fine."
            ],
            [
              "tell",
              "a person + the words, or a person + about",
              "She *told me about* her trip."
            ],
            [
              "speak to, talk to",
              "a conversation",
              "I *spoke to* the landlord *about* the rent."
            ]
          ]
        },
        {
          title: "Fixed pairs",
          cols: [
            "With say",
            "With tell"
          ],
          rows: [
            [
              "*say* sorry, *say* hello",
              "*tell* the truth, *tell* a lie"
            ],
            [
              "*say* yes, *say* no",
              "*tell* a story, *tell* a joke"
            ],
            [
              "As I *said*, ...",
              "As I *told you*, ..."
            ]
          ]
        }
      ],
      not: {
        wrong: "She said about her trip.",
        right: "She told me about her trip."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "He is not ___ the truth.",
          options: [
            "saying",
            "telling",
            "speaking"
          ],
          answer: 1,
          why: "\"Tell the truth\" is a fixed pair."
        },
        {
          q: "I ___ to the teacher about his marks.",
          options: [
            "spoke",
            "told",
            "said"
          ],
          answer: 0,
          why: "A conversation with a person about a thing: spoke to."
        },
        {
          q: "As I ___ earlier, we have to leave by six.",
          options: [
            "told",
            "said"
          ],
          answer: 1,
          why: "There is no person after the verb, so it is \"as I said\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Mum says dinner is ready.",
        "Did she say when she's coming?",
        "I told you to lock the door.",
        "He said he'd be home by eight."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "Sorry, what did you say?",
        "She asked me to call you back.",
        "He asked if you were free tonight.",
        "Please tell her I called."
      ]
    },
    {
      name: "At the doctor or in a shop",
      ex: [
        "The doctor told me to rest for two days.",
        "She told me not to eat fried food.",
        "The man said the price was final.",
        "They asked where I had bought it."
      ]
    },
    {
      name: "At work",
      ex: [
        "He asked when the report would be ready.",
        "She said she was on leave today.",
        "They told us to join at three.",
        "I spoke to him about it yesterday."
      ]
    }
  ],
  talk: {
    title: "A short talk: after the visit to the doctor",
    lines: [
      [
        "Leela",
        "What did the doctor *say*?"
      ],
      [
        "Mohan",
        "He *said* it *was* only a cold."
      ],
      [
        "Leela",
        "Did he *tell you to* take anything?"
      ],
      [
        "Mohan",
        "He *told me to* drink hot water. He *told me not to* go out in the rain."
      ],
      [
        "Leela",
        "Did you *tell him about* your knee?"
      ],
      [
        "Mohan",
        "Yes. He *asked if* it *hurt* at night, and he *asked how long* I *had had* the pain."
      ],
      [
        "Leela",
        "And what did you *say*?"
      ],
      [
        "Mohan",
        "I *told him* the truth. I *said* you *had sent* me!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Passing on what someone told you",
        r: "In a stand-up or a summary: \"said\" + the words, or \"told\" + the person + the words.",
        ex: [
          "Asha said the build was green.",
          "The client told us that the invoice had been paid."
        ]
      },
      {
        name: "Passing on a question",
        r: "Use \"asked\" + if, whether or a question word, and then normal word order.",
        ex: [
          "He asked if I was free at four.",
          "She asked why the build had failed."
        ]
      },
      {
        name: "Passing on an instruction or a request",
        r: "Use \"told\" or \"asked\" + person + \"to\" + verb. For \"do not\", say \"not to\".",
        ex: [
          "She told me to wait.",
          "He asked us not to deploy on Friday."
        ]
      },
      {
        name: "Fresh news that is still true",
        r: "Report it with \"says\", or keep the verb after \"said\". Nothing has to step back.",
        ex: [
          "Asha says the build is green.",
          "She said she is on leave this week."
        ]
      },
      {
        name: "What a ticket, log or error says",
        r: "Use \"says\" in the present, and quote the exact words.",
        ex: [
          "The ticket says that the bug appears only on Android.",
          "The error says \"Access denied\"."
        ]
      },
      {
        name: "It is over, or you doubt it",
        r: "Step the verb back: \"is\" becomes \"was\", and \"will\" becomes \"would\".",
        ex: [
          "He said the build was green, but it is red now.",
          "She said she would send it on Monday, but nothing came."
        ]
      },
      {
        name: "Saying that a conversation took place",
        r: "Use \"spoke\" or \"talked\": to a person, about a thing. The message itself needs \"said\" or \"told\".",
        ex: [
          "I spoke to the client about the delay.",
          "We talked about the roadmap."
        ]
      }
    ],
    no: [
      {
        name: "A sharper verb than \"said\"",
        ex: "She reminded me to send the invoice.",
        t: "report-verbs"
      },
      {
        name: "Your own polite question",
        ex: "Could you tell me where the file is?",
        t: "indirect-q"
      },
      {
        name: "Asking the question directly",
        ex: "Where is the file?",
        t: "ask"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "said, told, asked",
      when: "person",
      small: "that, if, to",
      what: "the words"
    },
    frames: [
      {
        tab: "said",
        blocks: [
          [
            "who",
            "he"
          ],
          [
            "verb",
            "said"
          ],
          [
            "small",
            "that"
          ],
          [
            "what",
            "the server was down"
          ]
        ],
        end: ".",
        say: "He said that the server was down.",
        note: "After \"said\" come the words, with no person. His words were \"The server is down\": \"is\" steps back to \"was\"."
      },
      {
        tab: "told",
        blocks: [
          [
            "who",
            "he"
          ],
          [
            "verb",
            "told"
          ],
          [
            "when",
            "me"
          ],
          [
            "small",
            "that"
          ],
          [
            "what",
            "the server was down"
          ]
        ],
        end: ".",
        say: "He told me that the server was down.",
        note: "\"told\" needs a person right after it. Many say \"He told that\" or \"He said me\"."
      },
      {
        tab: "asked if",
        blocks: [
          [
            "who",
            "he"
          ],
          [
            "verb",
            "asked"
          ],
          [
            "when",
            "me"
          ],
          [
            "small",
            "if"
          ],
          [
            "what",
            "I was free"
          ]
        ],
        end: ".",
        say: "He asked me if I was free.",
        note: "His words were \"Are you free?\" In the report the order is normal: \"I was\", with no question mark."
      },
      {
        tab: "asked where",
        blocks: [
          [
            "who",
            "he"
          ],
          [
            "verb",
            "asked"
          ],
          [
            "when",
            "me"
          ],
          [
            "small",
            "where"
          ],
          [
            "what",
            "the file was"
          ]
        ],
        end: ".",
        say: "He asked me where the file was.",
        note: "After a question word the order is normal too: \"the file was\". Many say \"where was the file\"."
      },
      {
        tab: "told to",
        blocks: [
          [
            "who",
            "he"
          ],
          [
            "verb",
            "told"
          ],
          [
            "when",
            "me"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "wait"
          ]
        ],
        end: ".",
        say: "He told me to wait.",
        note: "An order or a request: told or asked, the person, \"to\", the verb. Not \"He said me to wait\"."
      }
    ]
  },
  form: [
    [
      "say + the words",
      "said (that) ...",
      "He said that the build was ready."
    ],
    [
      "tell + person",
      "told me (that) ...",
      "He told me that the build was ready."
    ],
    [
      "am, is, are; do, does",
      "was, were; did",
      "\"I am busy.\" She said she was busy."
    ],
    [
      "did; have done",
      "had done",
      "\"I fixed it.\" He said he had fixed it."
    ],
    [
      "will, can, may",
      "would, could, might",
      "\"I will call.\" He said he would call."
    ],
    [
      "must, have to",
      "had to",
      "\"You must reset it.\" She said I had to reset it."
    ],
    [
      "I, my, you, your",
      "the people as you see them now",
      "\"I lost my pass.\" He said he had lost his pass."
    ],
    [
      "today, tomorrow, yesterday",
      "that day, the next day, the day before",
      "\"I will send it tomorrow.\" She said she would send it the next day."
    ],
    [
      "a yes / no question",
      "asked if / whether + normal order",
      "He asked if I was free."
    ],
    [
      "a question with where, when, why",
      "asked + question word + normal order",
      "He asked where the file was."
    ],
    [
      "an order or a request",
      "told / asked + person + to",
      "She told me to wait."
    ],
    [
      "\"do not\"",
      "told / asked + person + not to",
      "He asked us not to deploy."
    ],
    [
      "speak, talk",
      "to or with a person, about a thing",
      "I spoke to Meera about the delay."
    ]
  ],
  rules: [
    {
      r: "For the exact words, use quotation marks, with a comma or a colon before them. Quote an error message or a promise word for word.",
      ex: [
        "The log says: \"Connection refused on port 5432\".",
        "She said, \"I will sign it on Monday.\""
      ],
      more: true
    },
    {
      r: "would, could, should, might and \"had done\" do not move back again. \"must\" may stay, or become \"had to\". In speech the past simple often stays as it is.",
      ex: [
        "\"I could help.\" He said he could help.",
        "\"You must reset it.\" She said I must reset it. / She said I had to reset it.",
        "\"I sent it.\" He said he sent it. / He said he had sent it."
      ],
      more: true
    },
    {
      r: "When it does not matter who spoke, start with the person who heard it: I was told, we were asked. \"Say\" cannot do this with a person.",
      ex: [
        "I was told that the shop opens at nine.",
        "We were asked to wait outside.",
        "She was told not to drive."
      ],
      not: "I was said to wait outside.",
      more: true
    },
    {
      r: "\"Ask for\" means that someone wants a thing. \"Ask to\" means that the person wants to do something. \"Ask me to\" means that I should do it.",
      ex: [
        "He asked for the bill.",
        "He asked to see the room.",
        "He asked me to see the room."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Step back, or keep the verb?",
      cols: [
        "The verb steps back",
        "The verb stays"
      ],
      rows: [
        [
          "She said she was on leave. (it is over)",
          "She said she is on leave. (this week)",
          "Over now: step back. Still true as you speak: either form is right."
        ],
        [
          "He said the build was green, but it is red.",
          "He says the build is green.",
          "It changed, or you doubt it: step back. Reporting verb in the present: no change."
        ],
        [
          "He said he would send it. (he did not)",
          "He said he will send it today.",
          "A plan that is past or failed: \"would\". A plan still ahead: \"will\" may stay."
        ],
        [
          "She said she had tested it.",
          "She said she tested it.",
          "Formal writing prefers \"had tested\". In speech both are heard."
        ]
      ],
      tip: "Ask two things: Is it still true now? Do I trust it? Two yeses: you may keep the verb. One no: step back."
    }
  ],
  say: [
    {
      r: "\"said\" is SED, with the short vowel of \"bed\", and \"says\" is SEZ. The spelling suggests SAYD and SAYZ, and many speakers in India say them that way.",
      ex: [
        "She said yes.",
        "He says the build is ready.",
        "As I said, it works."
      ]
    },
    {
      r: "\"that\" after said and told is weak and quick: dhuht. The stress goes to the news that follows.",
      ex: [
        "He said that the server was down.",
        "She told me that the demo went well."
      ]
    },
    {
      r: "\"asked\" is one part: AHSKT (American: ASKT), never \"ask-ed\". \"told me\" runs together: TOHL-mee.",
      ex: [
        "He asked me to wait.",
        "She asked if I was free.",
        "He told me yesterday."
      ]
    },
    {
      r: "A reported question is a statement, so the voice falls at the end. Do not let it rise as in a real question.",
      ex: [
        "He asked where the file was.",
        "She asked if we had tested it."
      ]
    },
    {
      r: "\"he'd\" can be \"he would\" or \"he had\". The next verb tells you: \"he'd send\" is a plan, \"he'd sent\" is done.",
      ex: [
        "He said he'd send it.",
        "He said he'd sent it."
      ]
    }
  ],
  traps: [
    {
      wrong: "He said me that he was busy.",
      right: "He told me that he was busy.",
      note: "A person cannot come right after \"said\". Use \"told me\", or \"said\" with no person. (Step 1)",
      habit: true
    },
    {
      wrong: "He told that the meeting is cancelled.",
      right: "He said that the meeting is cancelled.",
      note: "\"Tell\" needs a person: \"He told us that\". With no person, use \"said\". (Step 1)",
      habit: true
    },
    {
      wrong: "My son didn't told me about the fees.",
      right: "My son didn't tell me about the fees.",
      note: "\"Didn't\" already shows the past, so the verb after it is plain. (Step 2)"
    },
    {
      wrong: "Rohan said that I will bring the cake, so he is at the bakery now.",
      right: "Rohan said that he will bring the cake, so he is at the bakery now.",
      note: "Rohan is \"he\" in your report. With \"I\", people think that you will bring the cake. (Step 3)",
      habit: true
    },
    {
      wrong: "He asked me that why I was late.",
      right: "He asked me why I was late.",
      note: "No \"that\" before if, whether or a question word. (Step 7)",
      habit: true
    },
    {
      wrong: "She asked me what did I do on Sunday.",
      right: "She asked me what I did on Sunday.",
      note: "A report has the order of a plain sentence: the person, then the verb, with no \"did\". The question order is heard in quick talk, but in writing it looks like a slip. (Step 7)",
      habit: true
    },
    {
      wrong: "My father said me to drive slowly.",
      right: "My father told me to drive slowly.",
      note: "For an order or advice, use \"told me to\". For a polite request, use \"asked me to\". (Step 8)",
      habit: true
    },
    {
      wrong: "He told me to don't touch it.",
      right: "He told me not to touch it.",
      note: "\"Don't\" becomes \"not to\" in a report. (Step 8)"
    },
    {
      wrong: "As I told earlier, the train is at nine.",
      right: "As I said earlier, the train is at nine.",
      note: "\"Told\" needs a person. \"As I told you earlier\" is right too. (Step 10)",
      habit: true
    },
    {
      wrong: "She said about the wedding on the phone.",
      right: "She talked about the wedding on the phone.",
      note: "After \"say\" come the words, not \"about\". Use \"talked about\", \"told me about\" or \"mentioned\". (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      q: "Which one is right?",
      options: [
        "Priya said me she would be late.",
        "Priya told she would be late.",
        "Priya told me she would be late."
      ],
      answer: 2,
      why: "\"told\" needs a person after it, and \"said\" takes none: told me, or said.",
      step: 1
    },
    {
      t: "fill",
      stage: 2,
      q: "\"I will send it tonight.\" Last week Joseph said he ___ send it that night.",
      answers: [
        "would"
      ],
      why: "The saying is in the past and that night is over, so \"will\" moves back to \"would\".",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "The doctor said me that it was only a cold.",
      answers: [
        "The doctor told me that it was only a cold.",
        "The doctor told me that it is only a cold.",
        "The doctor told me it was only a cold.",
        "The doctor told me it is only a cold.",
        "The doctor said that it was only a cold.",
        "The doctor said that it is only a cold.",
        "The doctor said it was only a cold.",
        "The doctor said it is only a cold.",
        "The doctor said to me that it was only a cold.",
        "The doctor said to me that it is only a cold.",
        "The doctor said to me it was only a cold.",
        "The doctor said to me it is only a cold.",
        "The doctor told us that it was only a cold.",
        "The doctor told us that it is only a cold.",
        "The doctor told us it was only a cold.",
        "The doctor told us it is only a cold."
      ],
      why: "A person comes right after \"told\", not after \"said\": told me, or said that."
    },
    {
      t: "place",
      stage: 2,
      step: 6,
      words: [
        "My",
        "mother",
        "asked",
        "I",
        "had",
        "eaten",
        "lunch."
      ],
      gap: 3,
      word: "if",
      options: [
        "if",
        "that",
        "did"
      ],
      why: "A reported yes or no question takes \"if\", then the person, then the verb: if I had eaten."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "she",
        "asked",
        "when",
        "the",
        "last",
        "bus",
        "was"
      ],
      answers: [
        "She asked when the last bus was."
      ],
      why: "After the question word, the order is plain: the last bus, then \"was\". \"When was the last bus\" is heard in quick talk, but the plain order is always right."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "I need to ___ to the school about the fees.",
      options: [
        "say",
        "tell",
        "speak"
      ],
      answer: 2,
      why: "A conversation with someone about a thing is \"speak to\". \"Say\" needs the words, and \"tell\" takes no \"to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "He told that the food was very good.",
      answers: [
        "He said that the food was very good.",
        "He said that the food is very good.",
        "He said that the food had been very good.",
        "He said the food was very good.",
        "He said the food is very good.",
        "He said the food had been very good.",
        "He told me that the food was very good.",
        "He told me that the food is very good.",
        "He told me that the food had been very good.",
        "He told me the food was very good.",
        "He told me the food is very good.",
        "He told me the food had been very good.",
        "He told us that the food was very good.",
        "He told us that the food is very good.",
        "He told us that the food had been very good.",
        "He told us the food was very good.",
        "He told us the food is very good.",
        "He told us the food had been very good.",
        "He told them that the food was very good.",
        "He told them that the food is very good.",
        "He told them that the food had been very good.",
        "He told them the food was very good.",
        "He told them the food is very good.",
        "He told them the food had been very good.",
        "He told her that the food was very good.",
        "He told her that the food is very good.",
        "He told her that the food had been very good.",
        "He told her the food was very good.",
        "He told her the food is very good.",
        "He told her the food had been very good.",
        "He told him that the food was very good.",
        "He told him that the food is very good.",
        "He told him that the food had been very good.",
        "He told him the food was very good.",
        "He told him the food is very good.",
        "He told him the food had been very good."
      ],
      why: "\"Told\" cannot stand without a person. Use \"said that\", or add the person: told me that."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The doctor told him ___ lift anything heavy for a month. (not)",
      answers: [
        "not to",
        "never to",
        "to not"
      ],
      why: "An order with \"do not\" becomes: told + the person + not to + the verb."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "___ on the phone, the flight is at six in the morning.",
      options: [
        "As I told",
        "As I said",
        "As I spoke"
      ],
      answer: 1,
      why: "With no person after it, the phrase is \"as I said\". \"As I told you\" is right too."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "She asked me what time does the film start.",
      answers: [
        "She asked me what time the film starts.",
        "She asked me what time the film started.",
        "She asked me what time the film would start.",
        "She asked me what time the film will start.",
        "She asked me when the film starts.",
        "She asked me when the film started.",
        "She asked me when the film would start.",
        "She asked me when the film will start.",
        "She asked what time the film starts.",
        "She asked what time the film started.",
        "She asked what time the film would start.",
        "She asked what time the film will start.",
        "She asked when the film starts.",
        "She asked when the film started.",
        "She asked when the film would start.",
        "She asked when the film will start."
      ],
      why: "After a question word in a report, the order is plain: the film, then the verb. There is no \"does\"."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "he",
        "asked",
        "me",
        "why",
        "I",
        "had",
        "not",
        "come",
        "to",
        "the",
        "wedding"
      ],
      answers: [
        "He asked me why I had not come to the wedding."
      ],
      why: "After \"why\": I, had, not, come. Not \"why had I not\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "He told that he was busy and said me to call later.",
      answers: [
        "He said that he was busy and told me to call later.",
        "He said that he was busy and asked me to call later.",
        "He said that he was busy and said to call later.",
        "He said that he is busy and told me to call later.",
        "He said that he is busy and asked me to call later.",
        "He said that he is busy and said to call later.",
        "He said he was busy and told me to call later.",
        "He said he was busy and asked me to call later.",
        "He said he was busy and said to call later.",
        "He said he is busy and told me to call later.",
        "He said he is busy and asked me to call later.",
        "He said he is busy and said to call later.",
        "He told me that he was busy and told me to call later.",
        "He told me that he was busy and asked me to call later.",
        "He told me that he was busy and said to call later.",
        "He told me that he is busy and told me to call later.",
        "He told me that he is busy and asked me to call later.",
        "He told me that he is busy and said to call later.",
        "He told me he was busy and told me to call later.",
        "He told me he was busy and asked me to call later.",
        "He told me he was busy and said to call later.",
        "He told me he is busy and told me to call later.",
        "He told me he is busy and asked me to call later.",
        "He told me he is busy and said to call later.",
        "He told us that he was busy and told me to call later.",
        "He told us that he was busy and asked me to call later.",
        "He told us that he was busy and said to call later.",
        "He told us that he is busy and told me to call later.",
        "He told us that he is busy and asked me to call later.",
        "He told us that he is busy and said to call later.",
        "He told us he was busy and told me to call later.",
        "He told us he was busy and asked me to call later.",
        "He told us he was busy and said to call later.",
        "He told us he is busy and told me to call later.",
        "He told us he is busy and asked me to call later.",
        "He told us he is busy and said to call later.",
        "He told me that he was busy and to call later.",
        "He told me that he is busy and to call later.",
        "He told me he was busy and to call later.",
        "He told me he is busy and to call later."
      ],
      why: "With no person, use \"said\". With a person and \"to\" + verb, use \"told me\" or \"asked me\"."
    },
    {
      t: "choose",
      stage: 1,
      q: "On Monday Meera said: \"I am on leave this week.\" It is Wednesday of that week. You report: \"Meera said she ___ on leave this week.\"",
      options: [
        "\"is\" alone is right",
        "\"was\" alone is right",
        "\"is\" or \"was\": both right"
      ],
      answer: 2,
      why: "Her leave is still going on, so \"is\" may stay. \"was\" is the regular step back and is always safe.",
      step: 5
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "In March Farhan said: \"My scooter is fine.\" In April it broke down. Which report fits today?",
      options: [
        "Farhan said his scooter is fine.",
        "Farhan said his scooter was fine.",
        "Farhan says his scooter is fine."
      ],
      answer: 1,
      why: "It is no longer true, so use \"was\". With \"is\", the listener thinks that the scooter is fine now."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "Kavita tells you: \"Rohan said that I should book the tickets.\" Who should book them?",
      options: [
        "Rohan",
        "Kavita",
        "You"
      ],
      answer: 1,
      why: "In a report, \"I\" is the person who is speaking now: Kavita. If she meant Rohan, she would say \"he\"."
    },
    {
      t: "choose",
      stage: 1,
      q: "On Friday Asha said: \"I will send it tomorrow.\" You report this on the next Tuesday. Which one is right?",
      options: [
        "She said she would send it tomorrow.",
        "She said she would send it the next day.",
        "She said she would send it today."
      ],
      answer: 1,
      why: "Her \"tomorrow\" was Saturday. From Tuesday, \"tomorrow\" would mean Wednesday, so say \"the next day\".",
      step: 9
    },
    {
      t: "match",
      stage: 2,
      left: [
        "\"I am busy.\"",
        "\"I was busy.\"",
        "\"I will be busy.\"",
        "\"I can help.\"",
        "\"I have finished.\""
      ],
      right: [
        "She said she was busy.",
        "She said she had been busy.",
        "She said she would be busy.",
        "She said she could help.",
        "She said she had finished."
      ],
      why: "Each verb moves one step back: am to was, was to had been, will to would, can to could, have to had.",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      wrong: "She asked me that was I available on Monday.",
      answers: [
        "She asked me if I was available on Monday.",
        "She asked me if I am available on Monday.",
        "She asked me if I would be available on Monday.",
        "She asked me whether I was available on Monday.",
        "She asked me whether I am available on Monday.",
        "She asked me whether I would be available on Monday.",
        "She asked if I was available on Monday.",
        "She asked if I am available on Monday.",
        "She asked if I would be available on Monday.",
        "She asked whether I was available on Monday.",
        "She asked whether I am available on Monday.",
        "She asked whether I would be available on Monday."
      ],
      why: "A reported yes / no question takes \"if\" or \"whether\", never \"that\". Then the order is normal: I was.",
      step: 6
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "He told me to don't share the password.",
      answers: [
        "He told me not to share the password.",
        "He told me to not share the password.",
        "He told me never to share the password.",
        "He asked me not to share the password.",
        "He asked me to not share the password.",
        "He asked me never to share the password.",
        "He told me that I should not share the password.",
        "He told me that I must not share the password.",
        "He told me I should not share the password.",
        "He told me I must not share the password.",
        "He said not to share the password.",
        "He said never to share the password."
      ],
      why: "In a reported order, \"do not\" becomes \"not to\", and it stands before the verb: not to share."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "\"Did you lock the door?\" She asked whether I ___ locked it.",
      answers: [
        "had"
      ],
      why: "\"Did\" goes away, and the verb becomes \"had locked\". In speech, \"whether I locked it\" is also heard."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "the",
        "client",
        "asked",
        "us",
        "to",
        "send",
        "the",
        "report",
        "by",
        "Friday"
      ],
      answers: [
        "The client asked us to send the report by Friday."
      ],
      why: "A reported request: asked, then the person, then \"to\" and the verb.",
      step: 8
    },
    {
      t: "dictate",
      stage: 2,
      step: 4,
      say: "She said she'd already paid the bill.",
      answers: [
        "She said she had already paid the bill."
      ],
      why: "Here \"she'd\" is \"she had\", because \"paid\" follows. Before \"pay\" it would be \"she would\"."
    },
    {
      t: "say",
      stage: 2,
      step: 2,
      text: "She says the shop is closed. He said the same thing yesterday."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "The notice in the lift ___ that it is out of order. (say)",
      answers: [
        "says",
        "said"
      ],
      why: "A notice still \"says\" its words now, so \"says\" is usual, and nothing after it changes."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "This morning Rohan told you: \"I will send the fix tomorrow.\" Pass it on to your lead in the chat, the same day.",
      plain: "Rohan told that I will send the fix tomorrow.",
      answers: [
        "Rohan said he will send the fix tomorrow.",
        "Rohan said that he would send the fix tomorrow.",
        "Rohan told me he will send the fix tomorrow.",
        "Rohan says he will send the fix tomorrow."
      ],
      need: [
        {
          label: "\"said\" with no person, or \"told me\"",
          any: [
            "rohan said",
            "rohan says",
            "rohan told me",
            "rohan told us",
            "rohan has said",
            "rohan has told me",
            "rohan just said",
            "rohan just told me",
            "rohan said to me",
            "rohan confirmed",
            "rohan has confirmed",
            "rohan promised",
            "rohan has promised",
            "rohan mentioned",
            "rohan informed me",
            "according to rohan",
            "he said",
            "he says",
            "he told me"
          ]
        },
        {
          label: "Rohan is \"he\" in your report: he will send",
          any: [
            "he will send",
            "he would send",
            "he'd send",
            "he is going to send",
            "he is sending",
            "he will be sending",
            "he plans to send",
            "he can send",
            "he will share",
            "he would share",
            "he will push",
            "he would push",
            "he will have",
            "he will deliver",
            "to send the fix",
            "the fix will be",
            "the fix would be",
            "the fix is coming",
            "we will get the fix",
            "we will have the fix",
            "he will get"
          ]
        }
      ],
      avoid: [
        {
          label: "\"I will send\" would mean you, not Rohan",
          any: [
            "i will send",
            "i would send",
            "i am going to send",
            "i am sending"
          ]
        },
        {
          label: "\"told\" needs a person; \"said\" takes none",
          any: [
            "told that",
            "told he",
            "told to me",
            "said me"
          ]
        }
      ],
      bad: [
        "Rohan said that I will send the fix tomorrow.",
        "Rohan told that he will send the fix tomorrow.",
        "Rohan said me he will send the fix tomorrow."
      ],
      why: "With no person, \"said\". And in your report Rohan is \"he\": \"I will send\" would make the fix your job. On the same day, \"will\" and \"tomorrow\" may stay.",
      step: 3
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "One line for the meeting summary. On the call the client said: \"We are happy with the demo. Can you share the test report by Friday?\"",
      plain: "Client told they are happy with demo and asked can we share test report by Friday.",
      answers: [
        "The client said they were happy with the demo and asked us to share the test report by Friday.",
        "The client said that they are happy with the demo and asked if we could share the test report by Friday.",
        "The client told us they were happy with the demo and asked whether we could share the test report by Friday."
      ],
      need: [
        {
          label: "\"said\" with no person, or \"told us\"",
          any: [
            "client said",
            "client says",
            "client told us",
            "client told me",
            "client told the team",
            "client told our team",
            "client has said",
            "client has told us",
            "client confirmed",
            "client mentioned",
            "client informed us",
            "they said",
            "they told us",
            "client was happy",
            "client is happy",
            "client were happy",
            "client are happy",
            "client was pleased",
            "client is pleased",
            "client liked"
          ]
        },
        {
          label: "Report the request: \"asked us to share\" or \"asked if we could share\"",
          any: [
            "asked us to",
            "asked me to",
            "asked the team to",
            "asked if we could",
            "asked whether we could",
            "asked if we can",
            "asked whether we can",
            "asked if we would",
            "asked whether we would",
            "asked us if we could",
            "asked us whether we could",
            "asked us if we can",
            "asked us whether we can",
            "asked for the test report",
            "asked us for the test report",
            "asked to see the test report",
            "requested the test report",
            "has asked us to",
            "has asked for",
            "wants the test report",
            "want the test report",
            "would like the test report",
            "asked that we share"
          ]
        }
      ],
      avoid: [
        {
          label: "\"told\" needs a person: told us",
          any: [
            "told that",
            "told they",
            "told to us",
            "said us",
            "said me"
          ]
        },
        {
          label: "A reported question has normal order: asked if we could",
          any: [
            "asked can we",
            "asked could we",
            "asked that can",
            "asked that could",
            "asked that if",
            "asked us can we",
            "asked us could we"
          ]
        }
      ],
      bad: [
        "The client told they are happy with the demo and asked can we share the test report by Friday.",
        "The client said they are happy with the demo and asked could we share the test report by Friday."
      ],
      why: "A summary reports: \"said\" or \"told us\" for the news, and \"asked us to\" or \"asked if we could\" for the request, in normal order.",
      step: 8
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "She said me that the wedding was on Friday and asked that could I drive her there.",
      answers: [
        "She told me that the wedding was on Friday and asked me if I could drive her there.",
        "She told me that the wedding was on Friday and asked me whether I could drive her there.",
        "She told me that the wedding was on Friday and asked if I could drive her there.",
        "She told me that the wedding was on Friday and asked whether I could drive her there.",
        "She told me that the wedding is on Friday and asked me if I could drive her there.",
        "She told me that the wedding is on Friday and asked me whether I could drive her there.",
        "She told me that the wedding is on Friday and asked if I could drive her there.",
        "She told me that the wedding is on Friday and asked whether I could drive her there.",
        "She told me the wedding was on Friday and asked me if I could drive her there.",
        "She told me the wedding was on Friday and asked me whether I could drive her there.",
        "She told me the wedding was on Friday and asked if I could drive her there.",
        "She told me the wedding was on Friday and asked whether I could drive her there.",
        "She told me the wedding is on Friday and asked me if I could drive her there.",
        "She told me the wedding is on Friday and asked me whether I could drive her there.",
        "She told me the wedding is on Friday and asked if I could drive her there.",
        "She told me the wedding is on Friday and asked whether I could drive her there.",
        "She said that the wedding was on Friday and asked me if I could drive her there.",
        "She said that the wedding was on Friday and asked me whether I could drive her there.",
        "She said that the wedding was on Friday and asked if I could drive her there.",
        "She said that the wedding was on Friday and asked whether I could drive her there.",
        "She said that the wedding is on Friday and asked me if I could drive her there.",
        "She said that the wedding is on Friday and asked me whether I could drive her there.",
        "She said that the wedding is on Friday and asked if I could drive her there.",
        "She said that the wedding is on Friday and asked whether I could drive her there.",
        "She said the wedding was on Friday and asked me if I could drive her there.",
        "She said the wedding was on Friday and asked me whether I could drive her there.",
        "She said the wedding was on Friday and asked if I could drive her there.",
        "She said the wedding was on Friday and asked whether I could drive her there.",
        "She said the wedding is on Friday and asked me if I could drive her there.",
        "She said the wedding is on Friday and asked me whether I could drive her there.",
        "She said the wedding is on Friday and asked if I could drive her there.",
        "She said the wedding is on Friday and asked whether I could drive her there.",
        "She said to me that the wedding was on Friday and asked me if I could drive her there.",
        "She said to me that the wedding was on Friday and asked me whether I could drive her there.",
        "She said to me that the wedding was on Friday and asked if I could drive her there.",
        "She said to me that the wedding was on Friday and asked whether I could drive her there.",
        "She said to me that the wedding is on Friday and asked me if I could drive her there.",
        "She said to me that the wedding is on Friday and asked me whether I could drive her there.",
        "She said to me that the wedding is on Friday and asked if I could drive her there.",
        "She said to me that the wedding is on Friday and asked whether I could drive her there.",
        "She said to me the wedding was on Friday and asked me if I could drive her there.",
        "She said to me the wedding was on Friday and asked me whether I could drive her there.",
        "She said to me the wedding was on Friday and asked if I could drive her there.",
        "She said to me the wedding was on Friday and asked whether I could drive her there.",
        "She said to me the wedding is on Friday and asked me if I could drive her there.",
        "She said to me the wedding is on Friday and asked me whether I could drive her there.",
        "She said to me the wedding is on Friday and asked if I could drive her there.",
        "She said to me the wedding is on Friday and asked whether I could drive her there.",
        "She told me that the wedding was on Friday and asked me to drive her there.",
        "She told me that the wedding is on Friday and asked me to drive her there.",
        "She told me the wedding was on Friday and asked me to drive her there.",
        "She told me the wedding is on Friday and asked me to drive her there.",
        "She said that the wedding was on Friday and asked me to drive her there.",
        "She said that the wedding is on Friday and asked me to drive her there.",
        "She said the wedding was on Friday and asked me to drive her there.",
        "She said the wedding is on Friday and asked me to drive her there."
      ],
      why: "News with a person: told me. A yes or no question: asked if I could, with no \"that\"."
    },
    {
      t: "build",
      stage: 3,
      step: 1,
      start: "Meera said that the cake was ready.",
      steps: [
        {
          add: "me",
          answers: [
            "Meera told me that the cake was ready.",
            "Meera said to me that the cake was ready."
          ],
          bad: [
            "Meera said me that the cake was ready.",
            "Meera told to me that the cake was ready."
          ]
        },
        {
          add: "for the party",
          answers: [
            "Meera told me that the cake was ready for the party.",
            "Meera said to me that the cake was ready for the party."
          ],
          bad: [
            "Meera said me that the cake was ready for the party."
          ]
        },
        {
          add: "and asked me to collect it",
          answers: [
            "Meera told me that the cake was ready for the party and asked me to collect it.",
            "Meera told me the cake was ready for the party and asked me to collect it.",
            "Meera said to me that the cake was ready for the party and asked me to collect it."
          ],
          bad: [
            "Meera told me that the cake was ready for the party and asked me collect it.",
            "Meera told me that the cake was ready for the party and said me to collect it."
          ]
        }
      ],
      why: "Adding a person turns \"said\" into \"told\". The request takes \"asked me to\" + the verb."
    },
    {
      t: "choose",
      stage: 3,
      q: "A bug report needs the exact error text. Which line is best?",
      options: [
        "The log said that access was denied.",
        "The log says: \"Access denied for user svc-pay\".",
        "The log told: \"Access denied for user svc-pay\"."
      ],
      answer: 1,
      why: "For an exact message, quote it. A log \"says\" its words, in the present; \"told\" would need a person."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Sorry, the line is bad. What did you ___? (say)",
      answers: [
        "say"
      ],
      why: "After \"did\", the verb is plain: say."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "She didn't told us the price.",
      answers: [
        "She didn't tell us the price.",
        "She hasn't told us the price.",
        "She hadn't told us the price."
      ],
      why: "After \"didn't\", the verb is plain: tell."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "what",
        "did",
        "your",
        "brother",
        "tell",
        "you"
      ],
      answers: [
        "What did your brother tell you?"
      ],
      why: "The question word, \"did\", the person, and then the plain verb \"tell\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Ravi: \"My wife is ill.\" You tell a friend: \"Ravi said ___ wife was ill.\"",
      answers: [
        "his"
      ],
      why: "\"My\" in the words of Ravi becomes \"his\" when you speak about him."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Your sister, to you: \"You drive too fast.\" You tell a friend: \"My sister said ___ drove too fast.\"",
      answers: [
        "I"
      ],
      why: "\"You\" was you, and now you are speaking: I."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "\"I can't find my phone.\" It was in her bag! She said she ___ find her phone.",
      answers: [
        "couldn't",
        "could not"
      ],
      why: "\"Can't\" becomes \"couldn't\". It is over now, because the phone was found."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "On 2 May he said: \"I'm leaving tomorrow.\" In June you say: \"He said he was leaving the ___ day.\"",
      answers: [
        "next",
        "following"
      ],
      why: "\"Tomorrow\" would now mean a day in June, so say \"the next day\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "At the station Isha said: \"I'll wait here.\" You are at home now. Which report is right?",
      options: [
        "Isha said she would wait here.",
        "Isha said she would wait there."
      ],
      answer: 1,
      why: "You are not at the station, so \"here\" becomes \"there\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "Please tell sorry to your sister.",
      answers: [
        "Please say sorry to your sister.",
        "Please tell your sister that you're sorry.",
        "Please tell your sister that you are sorry.",
        "Please tell your sister that I'm sorry.",
        "Please tell your sister that I am sorry.",
        "Please tell your sister you're sorry.",
        "Please tell your sister you are sorry.",
        "Please tell your sister I'm sorry.",
        "Please tell your sister I am sorry.",
        "Please tell your sister that I said sorry.",
        "Please tell your sister I said sorry.",
        "Please apologise to your sister."
      ],
      why: "\"Say sorry\" is a fixed pair: say sorry to someone."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "My uncle said about his trip to Kerala.",
      answers: [
        "My uncle talked about his trip to Kerala.",
        "My uncle spoke about his trip to Kerala.",
        "My uncle told me about his trip to Kerala.",
        "My uncle talked to me about his trip to Kerala.",
        "My uncle spoke to me about his trip to Kerala.",
        "My uncle spoke to us about his trip to Kerala.",
        "My uncle talked to us about his trip to Kerala.",
        "My uncle told us about his trip to Kerala.",
        "My uncle said something about his trip to Kerala.",
        "My uncle mentioned his trip to Kerala."
      ],
      why: "After \"say\" come the words, not \"about\". Use \"talked about\" or \"told us about\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "My wife said me to buy milk.",
      answers: [
        "My wife told me to buy milk.",
        "My wife asked me to buy milk.",
        "My wife said to buy milk.",
        "My wife said that I should buy milk.",
        "My wife said I should buy milk.",
        "My wife told me that I should buy milk.",
        "My wife told me I should buy milk."
      ],
      why: "A person, then \"to\" + the verb: told me to, or asked me to."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Think of a phone call with someone in your family. Write five sentences: what they said, what they asked you, and what they told you to do.",
      min: 5,
      checklist: [
        "\"Said\" has no person after it, and \"told\" has one",
        "Each question uses asked + if or a question word, with no do or did",
        "Each order uses told me to, or told me not to"
      ],
      model: "I spoke to my mother last night. She said she was feeling better, and she told me that my cousin was getting married in May. She asked if we were coming, and she asked when our holidays started. I said I would check the dates. She told me to book the tickets early, and she told me not to work too late."
    },
    {
      kind: "speak",
      ask: "A colleague missed today's stand-up. Tell them aloud what three people said, and what your lead asked you to do.",
      secs: 45,
      checklist: [
        "\"said\" is SED and \"says\" is SEZ",
        "told + a person; said with no person",
        "Requests: asked me to, told us not to"
      ],
      model: "You missed the stand-up, so here is the short version. Asha said the login fix is ready for review. Rohan said he was still blocked on the API keys, and he asked if anyone had access to the vault. Farhan told us that the staging server would be down from two to three. Kavita asked me to review Asha's fix today, and she told us not to merge anything after five."
    }
  ],
  probe: [
    7,
    11,
    12
  ],
  see: [
    "t:report-verbs",
    "t:indirect-q",
    "t:ask",
    "t:verb-with",
    "u:sp-summarise",
    "u:wr-meeting"
  ],
  advPractice: [
    29
  ]
};
