// Grammar topic "ing-clauses". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every way to join one part from each list: for long "fix" answers, so that no right version is refused.
const each = (...lists) => lists.reduce((acc, l) => acc.flatMap(a => l.map(b => a + b)), ['']);

module.exports = {
  v: 2,
  id: "ing-clauses",
  name: "Participle clauses (-ing and -ed phrases)",
  title: "Based on, Having checked, Attached is",
  level: "polish",
  needs: [
    "passive",
    "joining"
  ],
  hook: "You can make one sentence shorter with -ing or the third form: \"After eating, we left.\" The person after the comma must be the one who did it.",
  use: "For joining two ideas in fewer words: after eating, the man sitting there, not knowing the way, based on the reviews. Useful in speech, and very common in writing.",
  glance: {
    cols: [
      "In full",
      "Shorter"
    ],
    rows: [
      [
        "After we ate, we left.",
        "*After eating*, we left."
      ],
      [
        "The man who is sitting there",
        "The man *sitting there*"
      ],
      [
        "The cake that was made by Asha",
        "The cake *made by Asha*"
      ],
      [
        "I did not know the way, so I asked.",
        "*Not knowing* the way, I asked."
      ],
      [
        "I had locked up, so I left.",
        "*Having locked* up, I left."
      ],
      [
        "When it is opened, keep it cold.",
        "*Once opened*, keep it cold."
      ],
      [
        "It fell, and it broke the glass.",
        "It fell, *breaking* the glass."
      ]
    ]
  },
  steps: [
    {
      name: "How do I use before, after and while with -ing?",
      say: [
        "If the same person does both actions, you do not need to say the person twice. After *before*, *after*, *while*, *when* and *since*, drop the person and use *-ing*. This is common in speech too."
      ],
      tables: [
        {
          cols: [
            "In full",
            "Shorter"
          ],
          rows: [
            [
              "*Before I sleep*, I read.",
              "*Before sleeping*, I read."
            ],
            [
              "*After we ate*, we went for a walk.",
              "*After eating*, we went for a walk."
            ],
            [
              "*While I cook*, I listen to music.",
              "*While cooking*, I listen to music."
            ],
            [
              "*When you cross* the road, look both ways.",
              "*When crossing* the road, look both ways."
            ],
            [
              "*Since I moved* here, I have made friends.",
              "*Since moving* here, I have made friends."
            ]
          ],
          note: "The short part can also come last, with no comma: I read before sleeping."
        }
      ],
      not: {
        wrong: "After eat dinner, we went for a walk.",
        right: "After eating dinner, we went for a walk."
      },
      to: [
        "time-clauses"
      ],
      try: [
        {
          q: "Wash your hands before ___.",
          options: [
            "cook",
            "cooking",
            "to cook"
          ],
          answer: 1,
          why: "After \"before\", with no person, the verb takes -ing."
        },
        {
          q: "After she ___ home, she called me.",
          options: [
            "reaching",
            "reached"
          ],
          answer: 1,
          why: "The person \"she\" is there, so you need a full verb: she reached."
        },
        {
          q: "\"While driving, I saw a deer.\" Who was driving?",
          options: [
            "I was",
            "The deer was"
          ],
          answer: 0,
          why: "The short part has no person. It takes the person after the comma: I."
        }
      ]
    },
    {
      name: "Who does the -ing action?",
      say: [
        "The short part has no person of its own. So the listener takes the first person or thing *after the comma*. If that is the wrong one, the sentence says something funny. Then use a full sentence with when, as or because."
      ],
      tables: [
        {
          cols: [
            "Not this",
            "But this"
          ],
          rows: [
            [
              "Walking home, the rain started.",
              "*When I was walking* home, the rain started."
            ],
            [
              "After eating lunch, the bill came.",
              "*After we ate* lunch, the bill came."
            ],
            [
              "Opening the box, a cat jumped out.",
              "*Opening* the box, *I* saw a cat."
            ]
          ],
          note: "The rain did not walk, the bill did not eat, and the cat did not open the box. You may hear such sentences in quick talk, but readers notice them."
        }
      ],
      not: {
        wrong: "Looking out of the train, the hills were beautiful.",
        right: "Looking out of the train, I saw beautiful hills."
      },
      try: [
        {
          q: "Cleaning the cupboard, ___.",
          options: [
            "an old photo fell out",
            "I found an old photo"
          ],
          answer: 1,
          why: "I was cleaning, so \"I\" must come right after the comma."
        },
        {
          q: "Which sentence is clear about who was in the bath?",
          options: [
            "While I was having a bath, the bell rang.",
            "While having a bath, the bell rang."
          ],
          answer: 0,
          why: "The first part names the person: I was having a bath. In the shorter one, it sounds as if the bell was."
        },
        {
          q: "\"Running for the bus, my bag broke.\" What is wrong?",
          options: [
            "It says that I ran.",
            "It says that the bag ran."
          ],
          answer: 1,
          why: "\"My bag\" comes after the comma, so it looks like the one that was running."
        }
      ]
    },
    {
      name: "How do I say which person or thing, in fewer words?",
      say: [
        "After a person or a thing, you can drop \"who is\" or \"that was\". Use *-ing* if it does the action. Use the *third form* (made, called, written) if the action is done to it."
      ],
      tables: [
        {
          title: "It does the action: -ing",
          cols: [
            "In full",
            "Shorter"
          ],
          rows: [
            [
              "the man *who is sitting* there",
              "the man *sitting* there"
            ],
            [
              "the bus *that goes* to Mysore",
              "the bus *going* to Mysore"
            ],
            [
              "the girl *who is wearing* blue",
              "the girl *wearing* blue"
            ]
          ]
        },
        {
          title: "The action is done to it: third form",
          cols: [
            "In full",
            "Shorter"
          ],
          rows: [
            [
              "a cake *that was made* by my aunt",
              "a cake *made* by my aunt"
            ],
            [
              "a boy *who is called* Kabir",
              "a boy *called* Kabir"
            ],
            [
              "the points *that are mentioned* below",
              "the points *mentioned* below"
            ]
          ]
        }
      ],
      not: {
        wrong: "The man is sitting near the window is my uncle.",
        right: "The man sitting near the window is my uncle."
      },
      to: [
        "who-which"
      ],
      try: [
        {
          q: "Who is that woman ___ to your mother?",
          options: [
            "talking",
            "talks",
            "is talking"
          ],
          answer: 0,
          why: "It is short for \"who is talking\", so only the -ing word stays."
        },
        {
          q: "We live in a house ___ in 1960.",
          options: [
            "building",
            "built"
          ],
          answer: 1,
          why: "People built the house, so use the third form."
        },
        {
          q: "The dog ___ outside is ours.",
          options: [
            "is barking",
            "barking",
            "barked"
          ],
          answer: 1,
          why: "\"The dog barking outside\" says which dog. The main verb of the sentence is \"is ours\"."
        }
      ]
    },
    {
      name: "How do I say two things happen at the same time?",
      say: [
        "Say the main action. Then add the other one with *-ing*, with no \"and\". You can also use this to say how something happened."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "She sat there. She was reading.",
              "She sat there *reading*."
            ],
            [
              "He came in. He was singing.",
              "He came in *singing*."
            ],
            [
              "I was making tea, and I burnt my hand.",
              "I burnt my hand *making* tea."
            ],
            [
              "He was fixing the roof, and he fell.",
              "He fell *fixing* the roof."
            ]
          ]
        }
      ],
      not: {
        wrong: "He sat on the sofa and watching the match.",
        right: "He sat on the sofa watching the match."
      },
      try: [
        {
          q: "The children ran home ___.",
          options: [
            "laughed",
            "laughing",
            "and laughing"
          ],
          answer: 1,
          why: "Two things at the same time: ran, and laughing with no \"and\"."
        },
        {
          q: "She hurt her back ___ a heavy box.",
          options: [
            "lifting",
            "lifted",
            "and lifting"
          ],
          answer: 0,
          why: "This says how it happened: lifting a box."
        },
        {
          q: "They stood in the rain and ___ for a bus.",
          options: [
            "waiting",
            "waited"
          ],
          answer: 1,
          why: "After \"and\", you need a second full verb: stood and waited."
        }
      ]
    },
    {
      name: "What does \"Not knowing the way\" mean?",
      say: [
        "An -ing part at the start can give the *reason*. \"Not knowing the way\" means \"because I did not know the way\". For \"no\", put *not* before the -ing word. In speech, \"because\" and \"so\" are more usual."
      ],
      tables: [
        {
          cols: [
            "In speech",
            "Shorter, often in writing"
          ],
          rows: [
            [
              "*Because I felt* tired, I went to bed.",
              "*Feeling* tired, I went to bed."
            ],
            [
              "*I didn't know* the way, so I asked.",
              "*Not knowing* the way, I asked."
            ],
            [
              "*As she is* a nurse, she knew what to do.",
              "*Being* a nurse, she knew what to do."
            ],
            [
              "*He didn't want* to be late, so he ran.",
              "*Not wanting* to be late, he ran."
            ]
          ]
        }
      ],
      tip: "\"Being a holiday, the bank was closed\" is common in India, and people understand it. Others may hear that the bank is a holiday. \"As it was a holiday\" is clear to everyone.",
      not: {
        wrong: "Don't knowing the language, he only smiled.",
        right: "Not knowing the language, he only smiled."
      },
      to: [
        "joining"
      ],
      try: [
        {
          q: "___ hungry, I made a sandwich.",
          options: [
            "Feel",
            "Feeling",
            "Felt"
          ],
          answer: 1,
          why: "The reason comes first, with -ing: because I felt hungry."
        },
        {
          q: "___ any cash, she paid by card.",
          options: [
            "Not having",
            "Don't have",
            "Didn't having"
          ],
          answer: 0,
          why: "For \"no\", put \"not\" before the -ing word."
        },
        {
          q: "The museum was closed on Monday. Which one is clear to everyone?",
          options: [
            "Being Monday, we could not go in.",
            "As it was Monday, we could not go in."
          ],
          answer: 1,
          why: "\"Being Monday\" is a common habit in India, but elsewhere it sounds as if \"we\" are Monday. \"As it was Monday\" names the day."
        }
      ]
    },
    {
      name: "What does \"Having finished\" mean?",
      say: [
        "*Having* + the third form says that one action was complete before the next one began. It is formal. When you talk, say \"After finishing\" or \"I finished, and then I ...\"."
      ],
      tables: [
        {
          cols: [
            "In speech",
            "In formal writing"
          ],
          rows: [
            [
              "*After I paid* the bill, I left.",
              "*Having paid* the bill, I left."
            ],
            [
              "*I had seen* the film, so I stayed at home.",
              "*Having seen* the film, I stayed at home."
            ],
            [
              "*We hadn't booked*, so we had to wait.",
              "*Not having booked*, we had to wait."
            ]
          ]
        }
      ],
      not: {
        wrong: "Having eat too much, he could not sleep.",
        right: "Having eaten too much, he could not sleep."
      },
      try: [
        {
          q: "Having ___ the letter, she began to cry.",
          options: [
            "read",
            "reading",
            "reads"
          ],
          answer: 0,
          why: "After \"having\" comes the third form, and the third form of \"read\" is \"read\"."
        },
        {
          q: "\"Having missed the bus, we walked.\" What happened first?",
          options: [
            "We walked.",
            "We missed the bus."
          ],
          answer: 1,
          why: "\"Having\" + the third form is the earlier action."
        },
        {
          q: "You are talking to a friend. Which one sounds natural?",
          options: [
            "Having had lunch, I went out.",
            "I had lunch and then went out."
          ],
          answer: 1,
          why: "\"Having had\" is correct, but it is for formal writing."
        }
      ]
    },
    {
      name: "Why \"Once opened\" and \"Compared with\"?",
      say: [
        "Use the *third form* at the start when the action is done to the thing after the comma. It often follows *once*, *if*, *when* or *unless*. You see this on packets, labels and notices."
      ],
      tables: [
        {
          cols: [
            "Shorter",
            "In full"
          ],
          rows: [
            [
              "*Once opened*, the milk lasts three days.",
              "After it *is opened*, ..."
            ],
            [
              "*If washed* in hot water, this shirt shrinks.",
              "If it *is washed* in hot water, ..."
            ],
            [
              "*Compared with* last year, rents are high.",
              "If rents *are compared* with last year, ..."
            ],
            [
              "*Made* of glass, the table is heavy.",
              "It *is made* of glass, so ..."
            ]
          ]
        },
        {
          title: "-ing or third form?",
          cols: [
            "It does the action",
            "The action is done to it"
          ],
          rows: [
            [
              "*Using* this oil, I fixed the door.",
              "*Used* daily, this oil lasts a month."
            ],
            [
              "I use the oil.",
              "The oil is used."
            ]
          ]
        }
      ],
      not: {
        wrong: "Comparing with my old flat, this one is big.",
        right: "Compared with my old flat, this one is big."
      },
      to: [
        "passive"
      ],
      try: [
        {
          q: "Once ___, the glue cannot be removed.",
          options: [
            "drying",
            "dried"
          ],
          answer: 1,
          why: "The glue is dried, so use the third form."
        },
        {
          q: "___ with the train, the bus is slow.",
          options: [
            "Compared",
            "Comparing"
          ],
          answer: 0,
          why: "The bus does not compare anything. People compare it."
        },
        {
          q: "___ a torch, we found the key in the grass.",
          options: [
            "Used",
            "Using"
          ],
          answer: 1,
          why: "We are the ones who used the torch, so use -ing."
        }
      ]
    },
    {
      name: "How do I add the result at the end?",
      say: [
        "Say what happened. Then add a *comma* and the result with *-ing*. It means \"and this caused it\". In speech, \", and it ...\" or \", so ...\" is more usual."
      ],
      tables: [
        {
          cols: [
            "In speech",
            "Shorter"
          ],
          rows: [
            [
              "The pipe broke, *and it flooded* the kitchen.",
              "The pipe broke, *flooding* the kitchen."
            ],
            [
              "It rained all night, *so the roads were* wet.",
              "It rained all night, *leaving* the roads wet."
            ],
            [
              "They cut the price, *and that saved* us a lot.",
              "They cut the price, *saving* us a lot."
            ]
          ]
        }
      ],
      not: {
        wrong: "The pipe broke, flooded the kitchen.",
        right: "The pipe broke, flooding the kitchen."
      },
      try: [
        {
          q: "The lights went out, ___ the baby cry.",
          options: [
            "made",
            "making"
          ],
          answer: 1,
          why: "The result comes after the comma with -ing: making the baby cry."
        },
        {
          q: "A truck stopped on the bridge and ___ a long jam.",
          options: [
            "caused",
            "causing"
          ],
          answer: 0,
          why: "After \"and\", you need a full verb: stopped and caused."
        },
        {
          q: "\"He won the prize, surprising everyone.\" What surprised everyone?",
          options: [
            "The prize money",
            "That he won it"
          ],
          answer: 1,
          why: "The -ing part speaks about all of the first part: his win was the surprise."
        }
      ]
    },
    {
      name: "Which starts are fixed phrases?",
      say: [
        "Some starts are ready-made. Learn them whole. They need no special person after the comma, so step 2 is not a worry here."
      ],
      tables: [
        {
          cols: [
            "Phrase",
            "What it means",
            "Example"
          ],
          rows: [
            [
              "Based on",
              "using this information",
              "*Based on* the reviews, it is a good hotel."
            ],
            [
              "Given",
              "because we know this",
              "*Given* the traffic, let's take the metro."
            ],
            [
              "Considering",
              "when you think about this",
              "*Considering* the price, it is good."
            ],
            [
              "Assuming",
              "if this is true",
              "*Assuming* it is dry, we can eat outside."
            ],
            [
              "Depending on",
              "it changes with this",
              "It takes an hour, *depending on* traffic."
            ],
            [
              "Having said that",
              "but",
              "It is small. *Having said that*, I like it."
            ],
            [
              "As mentioned, as agreed",
              "as we said before",
              "*As agreed*, I will pay half."
            ]
          ]
        }
      ],
      not: {
        wrong: "Basing on the weather report, we should stay at home.",
        right: "Based on the weather report, we should stay at home."
      },
      try: [
        {
          q: "___ the time, we should leave now.",
          options: [
            "Giving",
            "Given"
          ],
          answer: 1,
          why: "\"Given\" is the fixed phrase. It means \"because we know what time it is\"."
        },
        {
          q: "The room is tiny. ___, it is very clean.",
          options: [
            "Having said that",
            "Based on that",
            "Assuming that"
          ],
          answer: 0,
          why: "You add the other side, as with \"but\": having said that."
        },
        {
          q: "___ his age, he runs very fast.",
          options: [
            "Considered",
            "Considering"
          ],
          answer: 1,
          why: "\"Considering\" is the fixed phrase: when you think about his age."
        }
      ]
    },
    {
      name: "What do I write in an email?",
      say: [
        "For a file, write *Attached is* for one thing and *Attached are* for more, or simply *I have attached*. To close, write *Looking forward to* + *-ing*."
      ],
      tables: [
        {
          cols: [
            "When",
            "Write"
          ],
          rows: [
            [
              "One file",
              "*Attached is* my ID card. / *I have attached* my ID card."
            ],
            [
              "More than one",
              "*Attached are* the photos. / *I have attached* the photos."
            ],
            [
              "A list in the email",
              "*Below are* the dates."
            ],
            [
              "Closing",
              "*Looking forward to seeing* you."
            ],
            [
              "Closing, more formal",
              "*I look forward to hearing* from you."
            ]
          ],
          note: "\"Please find attached\" is old-fashioned, but it is still common and polite."
        }
      ],
      not: {
        wrong: "Attached is two photos of the room.",
        right: "Attached are two photos of the room."
      },
      to: [
        "writing"
      ],
      try: [
        {
          q: "Attached ___ my marriage certificate.",
          options: [
            "is",
            "are"
          ],
          answer: 0,
          why: "One certificate, so \"is\"."
        },
        {
          q: "Looking forward to ___ your family.",
          options: [
            "meet",
            "meeting"
          ],
          answer: 1,
          why: "After \"look forward to\", use -ing."
        },
        {
          q: "Below ___ the names of the guests.",
          options: [
            "is",
            "are"
          ],
          answer: 1,
          why: "The word after the verb decides: the names, so \"are\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Wash your hands before eating.",
        "After eating, I always feel sleepy.",
        "I cut my finger chopping onions.",
        "He's in the kitchen making tea."
      ]
    },
    {
      name: "People and places",
      ex: [
        "Who's the man standing by the gate?",
        "The girl wearing blue is my niece.",
        "It's a small town called Hampi.",
        "Is this the bus going to the airport?"
      ]
    },
    {
      name: "Plans and choices",
      ex: [
        "Given the traffic, let's leave early.",
        "Depending on the weather, we may walk.",
        "Considering the price, it's not bad.",
        "Compared with last year, it's cheap."
      ]
    },
    {
      name: "At work and in emails",
      ex: [
        "Based on your feedback, I changed it.",
        "Attached are the two forms.",
        "As discussed, I'll call them today.",
        "Looking forward to meeting you."
      ]
    }
  ],
  talk: {
    title: "A short talk: at a wedding",
    lines: [
      [
        "Ritu",
        "Who is that man *standing* near the stage?"
      ],
      [
        "Sameer",
        "The one *wearing* a white jacket? That is my cousin Dev."
      ],
      [
        "Ritu",
        "I met him *while waiting* for the bus. He was *sitting* there *singing*!"
      ],
      [
        "Sameer",
        "That is Dev. *After finishing* college, he started a band *called* Blue River."
      ],
      [
        "Ritu",
        "*Compared with* you, he is not shy at all."
      ],
      [
        "Sameer",
        "True. *Having said that*, he cannot dance."
      ],
      [
        "Ritu",
        "*Given* the time, shall we eat *before saying* hello?"
      ],
      [
        "Sameer",
        "Yes. The food *made* by my aunt is the best part."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A reason or basis before the main point",
        r: "An opening -ing or third-form phrase gives the reason, the time or the basis first. Use one to a sentence, in writing and prepared talks.",
        ex: [
          "Based on the logs, the issue is in the payment service.",
          "Given the deadline, I suggest we drop the export feature.",
          "Not knowing the codebase, I paired with Asha."
        ]
      },
      {
        name: "Steps in a runbook or a document",
        r: "Use before, after, when or while + -ing. Use once, if or unless + third form.",
        ex: [
          "Before merging, run the tests.",
          "Once deployed, the change cannot be rolled back."
        ]
      },
      {
        name: "The result, in an incident report",
        r: "After the main sentence, add a comma and -ing: causing, resulting in, restoring.",
        ex: [
          "The service crashed, causing a 20-minute outage.",
          "We rolled back the release, restoring service by 2:40."
        ]
      },
      {
        name: "Saying which one, in fewer words",
        r: "After a noun, -ing or the third form is short for \"who is\" or \"which was\".",
        ex: [
          "The engineer handling the migration is on leave.",
          "The bug reported by QA is fixed."
        ]
      },
      {
        name: "Attachments and email closings",
        r: "Write \"Attached is\" or \"Attached are\" for files, and \"Looking forward to\" + -ing to close.",
        ex: [
          "Attached are the two invoices.",
          "Looking forward to hearing from you."
        ]
      },
      {
        name: "One action finished before the next",
        r: "In formal writing, use \"Having\" + third form. In speech say \"After checking\" or \"After I checked\".",
        ex: [
          "Having reviewed the design, I have two concerns."
        ]
      }
    ],
    no: [
      {
        name: "In conversation: a full part with a joining word",
        ex: "Because I did not know the codebase, I paired with Asha.",
        t: "joining"
      },
      {
        name: "The two parts have different people",
        ex: "While I was testing the fix, the server crashed.",
        t: "past-doing"
      },
      {
        name: "The full form, with who, which or that",
        ex: "The bug that QA reported is fixed.",
        t: "who-which"
      },
      {
        name: "A verb after a preposition or another verb",
        ex: "I fixed it by clearing the cache.",
        t: "ing-to"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      when: "opening phrase",
      who: "who",
      verb: "action",
      what: "the rest"
    },
    frames: [
      {
        tab: "Full",
        blocks: [
          [
            "when",
            "when I looked at the logs"
          ],
          [
            "who",
            "I"
          ],
          [
            "verb",
            "found"
          ],
          [
            "what",
            "the cause"
          ]
        ],
        end: ".",
        say: "When I looked at the logs, I found the cause.",
        note: "Two full parts, each with its own person: I looked, I found."
      },
      {
        tab: "-ing",
        blocks: [
          [
            "when",
            "looking at the logs"
          ],
          [
            "who",
            "I"
          ],
          [
            "verb",
            "found"
          ],
          [
            "what",
            "the cause"
          ]
        ],
        end: ".",
        say: "Looking at the logs, I found the cause.",
        note: "The opening drops \"when I\" and takes -ing. It now borrows its person from the main part: I."
      },
      {
        tab: "Having",
        blocks: [
          [
            "when",
            "having checked the logs"
          ],
          [
            "who",
            "I"
          ],
          [
            "verb",
            "restarted"
          ],
          [
            "what",
            "the service"
          ]
        ],
        end: ".",
        say: "Having checked the logs, I restarted the service.",
        note: "\"Having\" + the third form: the check was finished before the restart. Formal; in speech, \"After checking\"."
      },
      {
        tab: "Third form",
        blocks: [
          [
            "when",
            "once deployed"
          ],
          [
            "who",
            "the fix"
          ],
          [
            "verb",
            "cut"
          ],
          [
            "what",
            "the errors by half"
          ]
        ],
        end: ".",
        say: "Once deployed, the fix cut the errors by half.",
        note: "The third form: it is done to the person. The fix was deployed; it did not deploy anything."
      },
      {
        tab: "The check",
        blocks: [
          [
            "when",
            "being a senior developer"
          ],
          [
            "who",
            "I"
          ],
          [
            "verb",
            "was given"
          ],
          [
            "what",
            "the task"
          ]
        ],
        end: ".",
        say: "Being a senior developer, I was given the task.",
        note: "Who is the senior developer? \"I\", so \"I\" comes after the comma. Not \"the task was given to me\"."
      }
    ]
  },
  form: [
    [
      "the person acts: time or reason",
      "-ing ..., + main sentence",
      "Looking at the logs, I found the cause."
    ],
    [
      "an earlier, finished action",
      "Having + third form ...,",
      "Having checked the logs, I restarted the service."
    ],
    [
      "it is done to the person",
      "third form ...,",
      "Written in Go, the service starts fast."
    ],
    [
      "with a joining word",
      "before, after, while, when, since + -ing",
      "Before merging, run the tests."
    ],
    [
      "with a joining word",
      "once, if, when, unless, as + third form",
      "Once deployed, the change cannot be undone."
    ],
    [
      "not",
      "Not + -ing",
      "Not knowing the codebase, I asked Asha."
    ],
    [
      "a result, at the end",
      "..., + -ing",
      "The service crashed, causing a 20-minute outage."
    ],
    [
      "after a noun",
      "noun + -ing / third form",
      "the engineer handling it; the bug reported by QA"
    ],
    [
      "set openers, no person needed",
      "Based on, Given, Considering, Assuming",
      "Based on the logs, the issue is in the payment service."
    ],
    [
      "attachments and lists",
      "Attached is / are; Below is / are",
      "Attached are the two invoices."
    ],
    [
      "an email closing",
      "Looking forward to + -ing",
      "Looking forward to hearing from you."
    ]
  ],
  rules: [
    {
      r: "\"With\" + noun + -ing or third form sets the scene without a verb of its own.",
      ex: [
        "With the deadline approaching, we cut the scope.",
        "With two engineers on leave, the review took longer.",
        "With the tests passing, we can merge."
      ],
      more: true
    },
    {
      r: "\"Hoping for a positive reply\" and \"Thanking you\" come from old letters. Today a full sentence is usual: \"I hope to hear from you soon.\" \"Thank you.\"",
      ex: [
        "I hope to hear from you soon.",
        "Thank you for your help."
      ],
      more: true
    },
    {
      r: "For an action that was done to the person earlier, use \"having been\" + the third form. It is formal.",
      ex: [
        "Having been told to wait, we sat down.",
        "Having been repaired twice, the car was finally sold."
      ],
      more: true
    },
    {
      r: "\"On\" + -ing means \"as soon as\". It is formal too.",
      ex: [
        "On hearing the news, she called her mother.",
        "On reaching the station, please call this number."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Email lines: older style, and what people write now",
      cols: [
        "Older style",
        "Now"
      ],
      rows: [
        [
          "Please find attached herewith the report.",
          "I have attached the report.",
          "Both are understood. The second sounds like a person, not a form."
        ],
        [
          "PFA the invoices.",
          "Attached are the two invoices.",
          "Office shorthand, against words every reader knows."
        ],
        [
          "Hoping for a positive reply.",
          "I hope to hear from you soon.",
          "A full sentence with \"I\" is warmer and clearer."
        ],
        [
          "Thanking you,",
          "Thank you, / Many thanks,",
          "\"Thanking you\" before your name is a habit from old letters."
        ]
      ],
      tip: "A reader abroad understands the older lines, but hears them as stiff. Write the sentence you would say."
    }
  ],
  say: [
    {
      r: "Say the opening phrase as one group, keep the voice up, and pause at the comma. Then the main part falls to its end.",
      ex: [
        "Based on the logs, the issue is in the payment service.",
        "Having said that, we should test the failover.",
        "Once deployed, the change cannot be undone."
      ]
    },
    {
      r: "The -ed of these openers adds no extra part: based is BAYST, attached is uh-TACHT, and \"compared\" has two parts, not three.",
      ex: [
        "Based on your feedback, I changed the layout.",
        "Attached is the report.",
        "Compared with last week, traffic is up."
      ]
    },
    {
      r: "In a talk, set phrases mark the turn: \"Moving on to\", \"Having said that\", \"Going forward\". Stress the first word and pause after the phrase.",
      ex: [
        "Moving on to the results, the error rate fell by half.",
        "Going forward, every change will need two reviews."
      ]
    }
  ],
  traps: [
    {
      wrong: "Walking to the shop, my phone fell.",
      right: "As I was walking to the shop, my phone fell.",
      note: "The phone was not walking. The person must come after the comma, or be named in the first part. (Step 2)"
    },
    {
      wrong: "Before go to bed, I lock the door.",
      right: "Before going to bed, I lock the door.",
      note: "With no person after \"before\", the verb takes -ing. (Step 1)"
    },
    {
      wrong: "The woman is wearing the green sari is my sister.",
      right: "The woman wearing the green sari is my sister.",
      note: "Use \"who is wearing\" or only \"wearing\". With \"is\" alone, the sentence has two main verbs. (Step 3)"
    },
    {
      wrong: "Being a holiday, the bank was closed.",
      right: "As it was a holiday, the bank was closed.",
      note: "People in India will understand you. Others may hear that the bank is a holiday, so say \"as it was\" or \"because it was\". (Step 5)",
      habit: true
    },
    {
      wrong: "Please check the below mentioned points.",
      right: "Please check the points mentioned below.",
      note: "\"Mentioned below\" comes after the thing. Before it, write \"the following points\". (Step 3)",
      habit: true
    },
    {
      wrong: "Comparing to last month, the bill is high.",
      right: "Compared with last month, the bill is high.",
      note: "The bill does not compare anything: people compare it. \"Compared to\" is just as common. (Step 7)"
    },
    {
      wrong: "As informed earlier, the lift will be closed tonight.",
      right: "As mentioned earlier, the lift will be closed tonight.",
      note: "Elsewhere \"As informed\" means that someone told you. For your own message, write \"As mentioned\" or \"As I said\". (Step 9)",
      habit: true
    },
    {
      wrong: "Attached is the two bills.",
      right: "Attached are the two bills.",
      note: "Two bills, so \"are\". (Step 10)"
    },
    {
      wrong: "I am looking forward to see you.",
      right: "I am looking forward to seeing you.",
      note: "After \"look forward to\", use -ing. (Step 10)",
      habit: true
    },
    {
      wrong: "Hoping for a positive reply.",
      right: "I hope to hear from you soon.",
      note: "This closing comes from old formal letters and is still common in India. Elsewhere it reads as dated. A full sentence with \"I\" is the norm.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 2,
      q: "\"Looking through the window, I saw a peacock.\" Who looked through the window?",
      options: [
        "The peacock did",
        "I did",
        "Nobody is named"
      ],
      answer: 1,
      why: "The short part has no person of its own. It takes the person after the comma: I."
    },
    {
      t: "choose",
      stage: 1,
      step: 2,
      q: "\"Walking into the kitchen, the phone rang.\" What does this sentence say by accident?",
      options: [
        "The kitchen was walking",
        "Nobody was walking",
        "The phone was walking"
      ],
      answer: 2,
      why: "The short part takes what comes after the comma: the phone. To repair it, write \"As I walked into the kitchen\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"Once opened, the juice stays fresh for two days.\" What is opened?",
      options: [
        "The fridge",
        "The juice",
        "The shop"
      ],
      answer: 1,
      why: "A third form at the start is about the thing after the comma: the juice is opened."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"Having locked the door, I called a cab.\" Which came first?",
      options: [
        "The locking",
        "The call",
        "Both together"
      ],
      answer: 0,
      why: "\"Having\" + the third form is the earlier action, and it was complete."
    },
    {
      t: "match",
      stage: 1,
      step: 6,
      left: [
        "Having cooked the rice,",
        "While cooking the rice,",
        "Once cooked,",
        "Not having cooked the rice,",
        "Before cooking the rice,"
      ],
      right: [
        "after I had cooked it",
        "during the time I was cooking it",
        "after it has been cooked",
        "because I had not cooked it",
        "at a time before I cooked it"
      ],
      why: "\"Having\" looks back, \"while\" is the same time, and \"before\" looks ahead. \"Once cooked\" is about the rice itself."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "___ with last year, onions are cheap.",
      options: [
        "Comparing",
        "Compared",
        "Having compared"
      ],
      answer: 1,
      why: "Onions do not compare anything: people compare them. So use the third form."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "___ an old map, we found the temple.",
      options: [
        "Used",
        "Being used",
        "Using"
      ],
      answer: 2,
      why: "We are the ones who used the map. We do the action, so use -ing."
    },
    {
      t: "fill",
      stage: 2,
      q: "Attached ___ the two signed forms. (be)",
      answers: [
        "are"
      ],
      why: "The verb agrees with the noun after it: two forms, so \"are\".",
      step: 10
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Before ___ the house, please switch off the lights. (leave)",
      answers: [
        "leaving",
        "you leave"
      ],
      why: "After \"before\", with no person, the verb takes -ing. With a person it is a full part: before you leave."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Being the eldest son, the house was given to me.",
      answers: [
        "Being the eldest son, I was given the house.",
        "Being the eldest son, I got the house.",
        "As the eldest son, I was given the house.",
        "As the eldest son, I got the house.",
        "As I am the eldest son, the house was given to me.",
        "As I am the eldest son, I was given the house.",
        "As I am the eldest son, I got the house.",
        "As I was the eldest son, the house was given to me.",
        "As I was the eldest son, I was given the house.",
        "As I was the eldest son, I got the house.",
        "Because I am the eldest son, the house was given to me.",
        "Because I am the eldest son, I was given the house.",
        "Because I am the eldest son, I got the house.",
        "Because I was the eldest son, the house was given to me.",
        "Because I was the eldest son, I was given the house.",
        "Because I was the eldest son, I got the house.",
        "Since I am the eldest son, the house was given to me.",
        "Since I am the eldest son, I was given the house.",
        "Since I am the eldest son, I got the house.",
        "Since I was the eldest son, the house was given to me.",
        "Since I was the eldest son, I was given the house.",
        "Since I was the eldest son, I got the house.",
        "I was given the house because I am the eldest son.",
        "I was given the house because I was the eldest son.",
        "I was given the house as I am the eldest son.",
        "I was given the house as I was the eldest son.",
        "I was given the house since I am the eldest son.",
        "I was given the house since I was the eldest son.",
        "I got the house because I am the eldest son.",
        "I got the house because I was the eldest son.",
        "I got the house as I am the eldest son.",
        "I got the house as I was the eldest son.",
        "I got the house since I am the eldest son.",
        "I got the house since I was the eldest son.",
        "The house was given to me because I am the eldest son.",
        "The house was given to me because I was the eldest son.",
        "The house was given to me as I am the eldest son.",
        "The house was given to me as I was the eldest son.",
        "The house was given to me since I am the eldest son.",
        "The house was given to me since I was the eldest son."
      ],
      why: "People will understand you, but it sounds as if the house is the eldest son. Put \"I\" after the comma, or write the reason in full: As I am the eldest son."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I am looking forward to hear from you soon.",
      answers: [
        "I am looking forward to hearing from you soon.",
        "I look forward to hearing from you soon.",
        "Looking forward to hearing from you soon."
      ],
      why: "This \"to\" is a preposition, so -ing follows: forward to hearing.",
      step: 10
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Please find the below mentioned details.",
      answers: [
        "Please find the details mentioned below.",
        "Please find the details below.",
        "Please find the details given below.",
        "Please find the following details.",
        "Please find below the details.",
        "Please see the details below.",
        "Please see the details mentioned below.",
        "Here are the details.",
        "The details are below."
      ],
      why: "\"below\" and the third form come after the noun: the details mentioned below. Before the noun, use \"the following\".",
      step: 3
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "once",
        "cooked",
        "the",
        "rice",
        "keeps",
        "for",
        "two",
        "days"
      ],
      answers: [
        "Once cooked, the rice keeps for two days."
      ],
      also: [
        "The rice keeps for two days once cooked."
      ],
      why: "\"Once\" + the third form, a comma, and then the thing it is about: the rice."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "having",
        "said",
        "that",
        "we",
        "should",
        "take",
        "an",
        "umbrella"
      ],
      answers: [
        "Having said that, we should take an umbrella."
      ],
      also: [
        "We should take an umbrella, having said that."
      ],
      why: "\"Having said that\" is a fixed phrase for \"but\". It starts the sentence and takes a comma."
    },
    {
      t: "place",
      stage: 2,
      step: 8,
      words: [
        "The",
        "tree",
        "fell,",
        "three",
        "cars."
      ],
      gap: 3,
      word: "damaging",
      options: [
        "damaging",
        "damaged",
        "damage"
      ],
      why: "A result at the end takes a comma + -ing: fell, damaging three cars."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "Which start is a fixed phrase that needs no person after the comma?",
      options: [
        "Reading the reviews,",
        "Based on the reviews,",
        "Having read the reviews,"
      ],
      answer: 1,
      why: "\"Based on\" can open any sentence. \"Reading\" and \"Having read\" need the person who read them after the comma."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "___ that it is already nine, we should order some food. (give)",
      answers: [
        "Given"
      ],
      why: "\"Given that\" means \"because we know that\". It is a fixed phrase."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "As informed earlier, the water will be off tonight.",
      answers: [
        "As mentioned earlier, the water will be off tonight.",
        "As stated earlier, the water will be off tonight.",
        "As noted earlier, the water will be off tonight.",
        "As announced earlier, the water will be off tonight.",
        "As discussed earlier, the water will be off tonight.",
        "As communicated earlier, the water will be off tonight.",
        "As I mentioned earlier, the water will be off tonight.",
        "As we mentioned earlier, the water will be off tonight.",
        "As I said earlier, the water will be off tonight.",
        "As we said earlier, the water will be off tonight.",
        "As I told you earlier, the water will be off tonight.",
        "As we told you earlier, the water will be off tonight.",
        "As I informed you earlier, the water will be off tonight.",
        "As we informed you earlier, the water will be off tonight.",
        "As you were informed earlier, the water will be off tonight."
      ],
      why: "\"Inform\" needs a person, so \"As informed\" is not complete. \"As mentioned\" and \"As discussed\" are the fixed phrases."
    },
    {
      t: "dictate",
      stage: 2,
      step: 9,
      say: "Based on the reviews, this is the best hotel here.",
      why: "\"Based\" is one part: BAYST. The voice stays up on \"reviews\", pauses, and then falls."
    },
    {
      t: "say",
      stage: 2,
      step: 9,
      text: "Having said that, I think we should leave a little early."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The cake which made by my aunt is finished.",
      answers: [
        "The cake made by my aunt is finished.",
        "The cake which was made by my aunt is finished.",
        "The cake that was made by my aunt is finished.",
        "The cake my aunt made is finished.",
        "The cake that my aunt made is finished.",
        "The cake which my aunt made is finished."
      ],
      why: "Keep both words, \"which was made\", or drop both: the cake made by my aunt."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A line in your incident report. The opening phrase hangs: say who looked.",
      plain: "Looking at the dashboard, the spike was obvious.",
      answers: [
        "Looking at the dashboard, I saw the spike at once.",
        "Looking at the dashboard, we could see the spike clearly.",
        "When I looked at the dashboard, the spike was obvious.",
        "The spike was obvious on the dashboard."
      ],
      need: [
        {
          label: "Give the phrase its person: \"Looking at the dashboard, I ...\" or \"When I looked ...\"",
          re: "^(looking at the dashboard (i|we|you|anyone|everyone|the team|the engineer) |(when|as soon as|once|as|the moment) (i|we|you) (looked|look|checked|opened|saw)|(i|we) (looked|saw|could see|noticed|spotted|found|checked|opened)|the spike was (obvious|clear|visible) (on|in|from|when|as soon as|once)|on the dashboard |the dashboard (showed|shows) )"
        }
      ],
      avoid: [
        {
          label: "After the comma comes the person who looked, not the spike",
          begins: [
            "looking at the dashboard the spike",
            "looking at the dashboard it",
            "looking at the dashboard there"
          ]
        }
      ],
      bad: [
        "Looking at the dashboard, the spike was clear.",
        "Looking at the dashboard, it was obvious."
      ],
      why: "The spike cannot look at a dashboard. Name the person after the comma, or turn the opening into a full part with its own person.",
      step: 2
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Incident report. Join the two sentences into one, starting with \"After\" or \"Having\". Keep \"we\".",
      plain: "We checked the logs. Then we restarted the payment service.",
      answers: [
        "After checking the logs, we restarted the payment service.",
        "Having checked the logs, we restarted the payment service.",
        "After we checked the logs, we restarted the payment service."
      ],
      need: [
        {
          label: "Open with \"After checking\" or \"Having checked\"",
          begins: [
            "after checking",
            "having checked",
            "after we checked",
            "after we had checked",
            "after having checked",
            "after reviewing",
            "having reviewed",
            "after looking",
            "having looked",
            "after going through",
            "having gone through",
            "on checking",
            "once we had checked"
          ]
        },
        {
          label: "After the comma, the person and the action: we restarted",
          any: [
            "we restarted",
            "we then restarted",
            "the team restarted",
            "i restarted"
          ]
        }
      ],
      avoid: [
        {
          label: "After the comma comes the person, \"we\", not the service",
          any: [
            "logs, the payment service was",
            "logs, the service was"
          ]
        }
      ],
      bad: [
        "We checked the logs and restarted the payment service.",
        "After checking the logs, the payment service was restarted."
      ],
      why: "We checked, and we restarted: one person, so the first action can shrink to \"After checking\" or \"Having checked\". \"we\" must follow the comma.",
      step: 6
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An email to a client in London. Say that the report is with the email, and close politely.",
      plain: "PFA the report. Hoping for a positive reply.",
      answers: [
        "I have attached the report. I look forward to hearing from you.",
        "The report is attached. Looking forward to hearing from you.",
        "Attached is the report. I look forward to your reply.",
        "Please find the report attached. I hope to hear from you soon."
      ],
      need: [
        {
          label: "Say it in words: \"I have attached\", \"Attached is\" or \"is attached\"",
          any: [
            "i have attached",
            "i am attaching",
            "i attach",
            "i attached",
            "attached is",
            "is attached",
            "find attached",
            "find the report attached",
            "the attached report",
            "attached you will find",
            "here is the report",
            "i have shared",
            "i am sharing",
            "i have enclosed"
          ]
        },
        {
          label: "Close with a full line: \"I look forward to hearing from you\"",
          any: [
            "look forward to hearing",
            "looking forward to hearing",
            "look forward to your",
            "looking forward to your",
            "look forward to speaking",
            "looking forward to speaking",
            "look forward to discussing",
            "hope to hear",
            "let me know",
            "thank you",
            "thanks",
            "happy to"
          ]
        }
      ],
      avoid: [
        {
          label: "Write the words, not \"PFA\"",
          any: [
            "pfa"
          ]
        },
        {
          label: "After \"forward to\" comes -ing: hearing",
          any: [
            "forward to hear",
            "forward to listen",
            "forward to get",
            "forward to receive",
            "forward to speak",
            "forward to discuss"
          ]
        },
        {
          label: "\"Hoping for a positive reply\" is old letter style",
          any: [
            "hoping for",
            "thanking you"
          ]
        }
      ],
      bad: [
        "PFA the report. Looking forward to hear from you.",
        "Please find attached the report. Hoping for a positive reply.",
        "Attached is the report."
      ],
      why: "Full words, and a closing with \"I\": that is what a reader abroad expects. After \"forward to\", the verb takes -ing.",
      step: 10
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "Comparing to last month, the bill is smaller, saved us two thousand rupees.",
      answers: [
        "Compared with last month, the bill is smaller, saving us two thousand rupees.",
        "Compared with last month, the bill is smaller, which saves us two thousand rupees.",
        "Compared with last month, the bill is smaller, which saved us two thousand rupees.",
        "Compared with last month, the bill is smaller, and it saves us two thousand rupees.",
        "Compared with last month, the bill is smaller, and it saved us two thousand rupees.",
        "Compared with last month, the bill is smaller, and saves us two thousand rupees.",
        "Compared with last month, the bill is smaller, and that saves us two thousand rupees.",
        "Compared with last month, the bill is smaller, and that saved us two thousand rupees.",
        "Compared with last month, the bill is smaller, so it saves us two thousand rupees.",
        "Compared with last month, the bill is smaller, so it saved us two thousand rupees.",
        "Compared to last month, the bill is smaller, saving us two thousand rupees.",
        "Compared to last month, the bill is smaller, which saves us two thousand rupees.",
        "Compared to last month, the bill is smaller, which saved us two thousand rupees.",
        "Compared to last month, the bill is smaller, and it saves us two thousand rupees.",
        "Compared to last month, the bill is smaller, and it saved us two thousand rupees.",
        "Compared to last month, the bill is smaller, and saves us two thousand rupees.",
        "Compared to last month, the bill is smaller, and that saves us two thousand rupees.",
        "Compared to last month, the bill is smaller, and that saved us two thousand rupees.",
        "Compared to last month, the bill is smaller, so it saves us two thousand rupees.",
        "Compared to last month, the bill is smaller, so it saved us two thousand rupees.",
        "In comparison with last month, the bill is smaller, saving us two thousand rupees.",
        "In comparison with last month, the bill is smaller, which saves us two thousand rupees.",
        "In comparison with last month, the bill is smaller, which saved us two thousand rupees.",
        "In comparison with last month, the bill is smaller, and it saves us two thousand rupees.",
        "In comparison with last month, the bill is smaller, and it saved us two thousand rupees.",
        "In comparison with last month, the bill is smaller, and saves us two thousand rupees.",
        "In comparison with last month, the bill is smaller, and that saves us two thousand rupees.",
        "In comparison with last month, the bill is smaller, and that saved us two thousand rupees.",
        "In comparison with last month, the bill is smaller, so it saves us two thousand rupees.",
        "In comparison with last month, the bill is smaller, so it saved us two thousand rupees."
      ],
      why: "The bill is compared, so use the third form: Compared with. The result at the end takes -ing: saving us."
    },
    {
      t: "build",
      stage: 3,
      step: 6,
      start: "We closed the windows.",
      steps: [
        {
          add: "Having seen the clouds",
          answers: [
            "Having seen the clouds, we closed the windows.",
            "We closed the windows, having seen the clouds."
          ],
          bad: [
            "Having seen the clouds, the windows were closed.",
            "Having saw the clouds, we closed the windows."
          ]
        },
        {
          add: "over the hills",
          answers: [
            "Having seen the clouds over the hills, we closed the windows.",
            "We closed the windows, having seen the clouds over the hills."
          ],
          bad: [
            "Having saw the clouds over the hills, we closed the windows."
          ]
        },
        {
          add: "keeping the rain out",
          answers: [
            "Having seen the clouds over the hills, we closed the windows, keeping the rain out."
          ],
          bad: [
            "Having seen the clouds over the hills, we closed the windows, kept the rain out."
          ]
        }
      ],
      why: "The start carries the earlier action, \"we\" follows the comma, and the result closes the sentence with -ing."
    },
    {
      t: "choose",
      stage: 3,
      step: 6,
      q: "You tell a friend about your evening. Which line sounds natural in speech?",
      options: [
        "Having watched the film, I went to bed.",
        "I watched the film and went to bed.",
        "The film having been watched, I went to bed."
      ],
      answer: 1,
      why: "\"Having watched\" is right on paper and stiff in talk. In conversation, join two plain verbs with \"and\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 5,
      q: "Which sentence is clear to everyone, in any country?",
      options: [
        "Being a hot day, we stayed at home.",
        "Being a hot day, it stayed at home.",
        "As it was a hot day, we stayed at home."
      ],
      answer: 2,
      why: "\"Being a hot day\" is a common habit in India, but elsewhere it sounds as if \"we\" are the day. When the reason is about something else, say \"As it was\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Please do not use your phone while ___. (drive)",
      answers: [
        "driving",
        "you drive",
        "you are driving"
      ],
      why: "After \"while\", with no person, use -ing: while driving."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "After eat lunch, we took a nap.",
      answers: [
        "After eating lunch, we took a nap.",
        "After having lunch, we took a nap.",
        "After having eaten lunch, we took a nap.",
        "After we ate lunch, we took a nap.",
        "After we had eaten lunch, we took a nap.",
        "After we had lunch, we took a nap.",
        "We took a nap after eating lunch.",
        "We took a nap after having lunch.",
        "After lunch, we took a nap."
      ],
      why: "After \"after\", with no person, the verb takes -ing: after eating."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "The woman ___ the red sari is my aunt. (wear)",
      answers: [
        "wearing",
        "who is wearing",
        "who's wearing"
      ],
      why: "It is short for \"who is wearing\": the woman wearing the red sari."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The boy is standing near the gate is my son.",
      answers: [
        "The boy standing near the gate is my son.",
        "The boy who is standing near the gate is my son.",
        "The boy that is standing near the gate is my son.",
        "The boy near the gate is my son."
      ],
      why: "The main verb is \"is my son\". To say which boy, use only \"standing\", or \"who is standing\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "He fell asleep ___ TV. (watch)",
      answers: [
        "watching",
        "while watching"
      ],
      why: "Two things together: he fell asleep, and he was watching TV."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "She stood at the door and waving at us.",
      answers: [
        "She stood at the door, waving at us.",
        "She stood at the door, waving to us.",
        "She stood at the door waving at us.",
        "She stood at the door waving to us.",
        "She stood at the door and waved at us.",
        "She stood at the door and waved to us.",
        "She was standing at the door and waving at us.",
        "She was standing at the door and waving to us."
      ],
      why: "Use -ing with no \"and\", or \"and\" with a full verb: stood and waved."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "I",
        "spent",
        "the",
        "evening",
        "talking",
        "to",
        "my",
        "cousins"
      ],
      answers: [
        "I spent the evening talking to my cousins."
      ],
      why: "\"Spent the evening\" + -ing says what you did in that time."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Not ___ the answer, he said nothing. (know)",
      answers: [
        "knowing"
      ],
      why: "\"Not\" + -ing gives the reason: because he did not know."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Don't wanting to wake the baby, I closed the door softly.",
      answers: [
        "Not wanting to wake the baby, I closed the door softly.",
        "I closed the door softly, not wanting to wake the baby.",
        "I closed the door softly not wanting to wake the baby.",
        "I did not want to wake the baby, so I closed the door softly.",
        "As I did not want to wake the baby, I closed the door softly.",
        "Because I did not want to wake the baby, I closed the door softly.",
        "Since I did not want to wake the baby, I closed the door softly."
      ],
      why: "For \"no\", put \"not\" before the -ing word: not wanting."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The bus broke down, ___ us two hours late. (make)",
      answers: [
        "making",
        "which made",
        "and made"
      ],
      why: "The result comes after the comma with -ing: making us late."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "The wind was strong, ___ the door shut.",
      options: [
        "blew",
        "blowing",
        "blown"
      ],
      answer: 1,
      why: "A comma and then the result: use -ing. With \"and\", you would say \"and blew\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about yesterday. Use after or before + -ing, while + -ing, a person with -ing (the man sitting ...), not + -ing, and compared with or based on.",
      min: 5,
      checklist: [
        "After \"before\", \"after\" and \"while\" there is -ing, or a person and a full verb",
        "The person after the comma is the one who did the action",
        "For \"no\", \"not\" comes before the -ing word"
      ],
      model: "After finishing work, I went to the market with my wife. While waiting for a cab, we met an old neighbour. The man selling mangoes gave us two extra ones. Not knowing the price, I had paid him too much! Compared with last month, vegetables were cheap. Before going to bed, I cut the mangoes for everyone."
    },
    {
      kind: "speak",
      ask: "Present one slide of results aloud, as in a review meeting. Open two sentences with \"Compared with\" and \"Based on\", and move on with \"Having said that\" or \"Moving on to\".",
      secs: 45,
      checklist: [
        "The voice stays up on the opening phrase, then a short pause",
        "based is BAYST and compared has two parts",
        "After each opener, the right person comes first"
      ],
      model: "Compared with last quarter, our error rate is down by a third. Based on the logs, most of that gain comes from the new retry logic. Having said that, two services still time out under load. Moving on to costs, the bill fell by eight per cent, saving us about two lakh rupees a month. Going forward, we plan to move the last two services to the new cluster."
    }
  ],
  probe: [
    10,
    22,
    25
  ],
  see: [
    "t:passive",
    "t:who-which",
    "t:joining",
    "t:ing-to",
    "t:writing",
    "u:wr-open-close",
    "u:wr-short",
    "l:linking-words"
  ]
};
