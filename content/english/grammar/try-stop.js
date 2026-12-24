// Grammar topic "try-stop". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "try-stop",
  name: "Verbs with -ing or to: try, stop, remember, forget",
  title: "stop doing or stop to do",
  level: "next",
  needs: [
    "ing-to"
  ],
  hook: "Some verbs take both forms, but the meaning changes. \"Stop talking\" means no more talking. \"Stop to talk\" means pause in order to talk.",
  use: "For reminders, small mistakes and advice at home: remember to lock up, I forgot to call, stop worrying, try turning it off.",
  glance: {
    cols: [
      "Verb",
      "With to",
      "With -ing"
    ],
    rows: [
      [
        "stop",
        "*stop to eat*: pause and eat",
        "*stop eating*: eat no more"
      ],
      [
        "remember",
        "*remember to call*: a job to do",
        "*remember calling*: a memory"
      ],
      [
        "forget",
        "*forget to call*: you did not call",
        "(rare)"
      ],
      [
        "try",
        "*try to open* it: it is hard",
        "*try opening* it: see if it helps"
      ],
      [
        "need",
        "I *need to clean* it: my job",
        "It *needs cleaning*: a job for someone"
      ],
      [
        "mean",
        "I *meant to call*: my plan",
        "It *means waiting*: the result"
      ]
    ]
  },
  steps: [
    {
      name: "Why does the meaning change?",
      say: [
        "With stop, remember and forget, ask which action comes first. *To* points forward: the second action comes later. *-ing* points back: the second action was already there."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What happens"
          ],
          rows: [
            [
              "I *remembered to pay*.",
              "First I remembered. Then I paid."
            ],
            [
              "I *remember paying*.",
              "First I paid. Now I have the memory."
            ],
            [
              "She *stopped to rest*.",
              "First she stopped. Then she rested."
            ],
            [
              "She *stopped resting*.",
              "She was resting. Then it ended."
            ]
          ],
          note: "Try, need and mean are different: steps 6, 7 and 8 show them one by one."
        }
      ],
      not: {
        wrong: "Remember calling me when you land tonight.",
        right: "Remember to call me when you land tonight."
      },
      to: [
        "ing-to"
      ],
      try: [
        {
          q: "\"I remember meeting him.\" Which came first?",
          options: [
            "The meeting",
            "The remembering"
          ],
          answer: 0,
          why: "With -ing, the second action is the earlier one: you met him, and now you remember it."
        },
        {
          q: "The job is still to do. Which one is right?",
          options: [
            "Remember taking the keys.",
            "Remember to take the keys."
          ],
          answer: 1,
          why: "\"To\" points forward, to something you have not done yet."
        },
        {
          q: "\"He stopped to look.\" What did he do after he stopped?",
          options: [
            "He looked.",
            "Nothing more is said."
          ],
          answer: 0,
          why: "With \"to\", the second action comes next: he stopped, and then he looked."
        }
      ]
    },
    {
      name: "stop doing, or stop to do?",
      say: [
        "*Stop* + *-ing* means that this action ends. *Stop to* + verb means that you pause one thing in order to do another. \"To\" gives the reason for the pause."
      ],
      tables: [
        {
          cols: [
            "Stop + -ing: it ends",
            "Stop to: a pause for it"
          ],
          rows: [
            [
              "He *stopped smoking* last year.",
              "He *stopped to smoke* outside."
            ],
            [
              "It *has stopped raining*.",
              "We *stopped to buy* water."
            ],
            [
              "*Stop shouting*, please.",
              "She *stopped to talk* to us."
            ]
          ]
        }
      ],
      not: {
        wrong: "My father stopped to smoke ten years ago, and he feels better.",
        right: "My father stopped smoking ten years ago, and he feels better."
      },
      try: [
        {
          q: "The baby is asleep. Please stop ___ that noise.",
          options: [
            "to make",
            "making"
          ],
          answer: 1,
          why: "The noise must end, so use -ing."
        },
        {
          q: "We were tired, so we stopped ___ tea at a small shop.",
          options: [
            "drinking",
            "to drink"
          ],
          answer: 1,
          why: "They paused the journey in order to drink tea."
        },
        {
          q: "\"They stopped talking when I came in.\" Did they talk after that?",
          options: [
            "No",
            "Yes"
          ],
          answer: 0,
          why: "The talking ended. \"Stopped to talk\" would mean that they paused and then talked."
        }
      ]
    },
    {
      name: "remember to do, or remember doing?",
      say: [
        "*Remember to* is about a job: you do not forget it, and you do it. *Remember* + *-ing* is a memory: you did it, and you can still see it in your mind."
      ],
      tables: [
        {
          cols: [
            "A job: remember to",
            "A memory: remember + -ing"
          ],
          rows: [
            [
              "*Remember to lock* the door.",
              "I *remember locking* the door."
            ],
            [
              "Did you *remember to pay* him?",
              "I *don't remember paying* him."
            ],
            [
              "I must *remember to thank* her.",
              "I *remember visiting* this town as a child."
            ]
          ],
          note: "For a job, \"Don't forget to lock the door\" means the same."
        }
      ],
      not: {
        wrong: "Please remember buying milk on your way home.",
        right: "Please remember to buy milk on your way home."
      },
      try: [
        {
          q: "I remember ___ in that river when I was ten.",
          options: [
            "swimming",
            "to swim"
          ],
          answer: 0,
          why: "It is a memory from long ago, so use -ing."
        },
        {
          q: "Did you remember ___ the gas off before we left?",
          options: [
            "turning",
            "to turn"
          ],
          answer: 1,
          why: "It was a job to do before leaving: remember to turn."
        },
        {
          q: "\"I don't remember saying that.\" What does the person mean?",
          options: [
            "I have no memory of it.",
            "I forgot to say it."
          ],
          answer: 0,
          why: "\"Remember\" + -ing is about a memory, and here there is none."
        }
      ]
    },
    {
      name: "How do I say that I forgot?",
      say: [
        "Use *forgot to* + verb for a job that you did not do. If there is no memory at all, say *I don't remember* + -ing. If you say the place where a thing is, use *left*."
      ],
      tables: [
        {
          cols: [
            "What happened",
            "Say"
          ],
          rows: [
            [
              "You did not do it",
              "I *forgot to charge* my phone."
            ],
            [
              "You tell someone not to forget",
              "*Don't forget to take* your medicine."
            ],
            [
              "You have no memory of it",
              "I *don't remember parking* here."
            ],
            [
              "You do not have a thing with you",
              "I *forgot my wallet*."
            ],
            [
              "You say where it is",
              "I *left my wallet* at home."
            ]
          ]
        }
      ],
      not: {
        wrong: "I forgot calling you yesterday, sorry. I was busy all day.",
        right: "I forgot to call you yesterday, sorry. I was busy all day."
      },
      try: [
        {
          q: "Don't forget ___ your umbrella.",
          options: [
            "taking",
            "to take",
            "take"
          ],
          answer: 1,
          why: "It is a job still to do: forget to take."
        },
        {
          q: "\"I forgot to buy eggs.\" Are there new eggs at home?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "\"Forgot to buy\" means that the buying did not happen."
        },
        {
          q: "Oh no, I ___ my bag in the taxi.",
          options: [
            "left",
            "remembered",
            "stopped"
          ],
          answer: 0,
          why: "With the place where the thing is, say \"left\"."
        }
      ]
    },
    {
      name: "remember or remind?",
      say: [
        "You *remember* something yourself, in your own mind. Another person or a thing *reminds* you. After \"remind\" you must say who: *remind me to call*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "I must *remember to call* her.",
              "I do it with my own memory."
            ],
            [
              "*Remind me to call* her.",
              "Please help me not to forget."
            ],
            [
              "*Remind me about* the party.",
              "Tell me again before it."
            ],
            [
              "This song *reminds me of* school.",
              "It brings back a memory."
            ]
          ]
        }
      ],
      not: {
        wrong: "Please remember me to take my tablets.",
        right: "Please remind me to take my tablets."
      },
      to: [
        "let-make"
      ],
      try: [
        {
          q: "Can you ___ me to water the plants?",
          options: [
            "remember",
            "remind"
          ],
          answer: 1,
          why: "You are asking another person for help, so it is \"remind me\"."
        },
        {
          q: "Sorry, I don't ___ your name.",
          options: [
            "remember",
            "remind"
          ],
          answer: 0,
          why: "It is about your own memory."
        },
        {
          q: "You remind me ___ my cousin.",
          options: [
            "to",
            "of",
            "about"
          ],
          answer: 1,
          why: "\"Remind me of\" means that you make me think of my cousin."
        }
      ]
    },
    {
      name: "try doing, or try to do?",
      say: [
        "*Try* + *-ing* gives an idea: do it, and see if it helps. *Try to* + verb is an effort: it is hard, and you may not manage it."
      ],
      tables: [
        {
          cols: [
            "An idea: try + -ing",
            "An effort: try to"
          ],
          rows: [
            [
              "Can't sleep? *Try drinking* warm milk.",
              "*Try to sleep*. It is late."
            ],
            [
              "*Try calling* her other number.",
              "I *tried to lift* it, but it was too heavy."
            ],
            [
              "*Have you tried adding* salt?",
              "I'm *trying to learn* the guitar."
            ]
          ],
          note: "After \"I am trying\", use \"to\": two -ing words together sound heavy."
        }
      ],
      not: {
        wrong: "I am trying learning to swim.",
        right: "I am trying to learn to swim."
      },
      try: [
        {
          q: "The soup has no taste. \"Try ___ some lemon. It may help.\"",
          options: [
            "adding",
            "to adding"
          ],
          answer: 0,
          why: "It is an idea to test, so use -ing."
        },
        {
          q: "I'm trying ___, so please be quiet.",
          options: [
            "study",
            "to study"
          ],
          answer: 1,
          why: "It is an effort: trying to study."
        },
        {
          q: "\"He tried to climb the wall.\" Did he get to the top?",
          options: [
            "Yes",
            "We do not know",
            "He did not start"
          ],
          answer: 1,
          why: "\"Tried to\" tells you only about the effort. It may have failed."
        }
      ]
    },
    {
      name: "I need to clean it, or it needs cleaning?",
      say: [
        "A person *needs to* do a job. A thing *needs* + *-ing* when someone must do the job on it. \"It needs to be cleaned\" means the same."
      ],
      tables: [
        {
          cols: [
            "A person: needs to",
            "A thing: needs + -ing"
          ],
          rows: [
            [
              "I *need to wash* the car.",
              "The car *needs washing*."
            ],
            [
              "You *need to cut* the grass.",
              "The grass *needs cutting*."
            ],
            [
              "He *needs to repair* the roof.",
              "The roof *needs repairing*."
            ]
          ],
          note: "For a thing you can also say: The car needs to be washed. The car needs a wash."
        }
      ],
      not: {
        wrong: "My shirt needs to iron.",
        right: "My shirt needs ironing."
      },
      try: [
        {
          q: "The plants need ___. They are dry.",
          options: [
            "to water",
            "watering"
          ],
          answer: 1,
          why: "The plants are a thing here: someone must water them."
        },
        {
          q: "We need ___ the tickets today.",
          options: [
            "to book",
            "booking"
          ],
          answer: 0,
          why: "\"We\" are people, and booking is our job: need to book."
        },
        {
          q: "The fan makes a noise. It ___.",
          options: [
            "needs to fix",
            "needs to be fixed"
          ],
          answer: 1,
          why: "The fan cannot fix anything. \"Needs to be fixed\" and \"needs fixing\" are both right."
        }
      ]
    },
    {
      name: "What does \"I meant to\" mean?",
      say: [
        "*I meant to* + verb: it was my plan, often one that did not happen. *I didn't mean to*: it was an accident. When a thing *means* + *-ing*, it brings that with it."
      ],
      tables: [
        {
          cols: [
            "Say",
            "When"
          ],
          rows: [
            [
              "Sorry, I *meant to call* you.",
              "You planned it, but you did not do it."
            ],
            [
              "I *didn't mean to hurt* you.",
              "It was an accident."
            ],
            [
              "A new baby *means sleeping* less.",
              "One thing brings another with it."
            ]
          ]
        }
      ],
      not: {
        wrong: "Sorry, I didn't mean waking you.",
        right: "Sorry, I didn't mean to wake you."
      },
      try: [
        {
          q: "You step on a foot in the bus. What do you say?",
          options: [
            "Sorry, I didn't mean to do that.",
            "Sorry, I didn't mean doing that."
          ],
          answer: 0,
          why: "It was not your plan: didn't mean to."
        },
        {
          q: "\"I meant to buy bread.\" Did the person buy bread?",
          options: [
            "Yes, for sure",
            "Probably not"
          ],
          answer: 1,
          why: "\"I meant to\" is usually about a plan that did not happen."
        },
        {
          q: "Taking the early train means ___ at five.",
          options: [
            "to get up",
            "getting up"
          ],
          answer: 1,
          why: "The early train brings this with it: means getting up."
        }
      ]
    },
    {
      name: "How do I ask and say no?",
      say: [
        "Use do, did or have with the first verb, as usual. After that, the choice between \"to\" and -ing stays the same. For an effort not to do something, say *try not to*."
      ],
      tables: [
        {
          cols: [
            "Question",
            "No"
          ],
          rows: [
            [
              "*Did you remember to lock* it?",
              "No, I *forgot to*."
            ],
            [
              "*Do you remember meeting* her?",
              "No, I *don't remember meeting* her."
            ],
            [
              "*Have you tried turning* it off?",
              "No, I *haven't tried* that."
            ],
            [
              "*Does it need washing*?",
              "No, it *doesn't need washing*."
            ]
          ]
        },
        {
          title: "not + the second verb",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "*Try not to worry*.",
              "Make an effort: no worrying."
            ],
            [
              "*Remember not to call* after ten.",
              "Do not forget: no calls after ten."
            ]
          ]
        }
      ],
      not: {
        wrong: "Did you remembered to lock the door?",
        right: "Did you remember to lock the door?"
      },
      try: [
        {
          q: "Did you remember ___ the bill?",
          options: [
            "paying",
            "to paid",
            "to pay"
          ],
          answer: 2,
          why: "It is about a job: did you remember to pay. After \"to\", the verb is plain."
        },
        {
          q: "Try ___ late again.",
          options: [
            "to don't be",
            "not to be"
          ],
          answer: 1,
          why: "\"Not\" goes before \"to\", and the verb is plain."
        },
        {
          q: "Have you tried ___ it with hot water?",
          options: [
            "cleaning",
            "clean"
          ],
          answer: 0,
          why: "You ask about an idea to test: tried cleaning."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Leaving home",
      ex: [
        "Don't forget to lock the door.",
        "Did you remember to turn off the fan?",
        "I forgot to charge my phone.",
        "Remind me to buy milk."
      ]
    },
    {
      name: "With family",
      ex: [
        "Stop worrying. I'm fine.",
        "I didn't mean to shout.",
        "The baby won't stop crying.",
        "I don't remember saying that."
      ]
    },
    {
      name: "When something does not work",
      ex: [
        "Have you tried turning it off and on?",
        "Try calling the other number.",
        "I tried to open it, but it's stuck.",
        "The tap needs fixing."
      ]
    },
    {
      name: "At work",
      ex: [
        "Sorry, I meant to reply yesterday.",
        "I forgot to attach the file.",
        "This page needs updating.",
        "Can we stop to check one thing?"
      ]
    }
  ],
  talk: {
    title: "A short talk: late for the airport",
    lines: [
      [
        "Pooja",
        "Did you *remember to lock* the back door?"
      ],
      [
        "Nikhil",
        "I *remember closing* it. I *don't remember locking* it."
      ],
      [
        "Pooja",
        "Oh no. And I *forgot to water* the plants."
      ],
      [
        "Nikhil",
        "We can't *stop to go* back now. *Try calling* your sister."
      ],
      [
        "Pooja",
        "I *tried to reach* her, but her phone is off."
      ],
      [
        "Nikhil",
        "Then *remind me to message* our neighbour."
      ],
      [
        "Pooja",
        "Good idea. I *meant to give* him a key last week!"
      ],
      [
        "Nikhil",
        "*Stop worrying*. *Try to enjoy* the holiday."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Suggesting a fix to test",
        r: "Use \"try\" + -ing: do it and see if it helps.",
        ex: [
          "Try clearing the cache.",
          "Have you tried opening it in another browser?"
        ]
      },
      {
        name: "An effort at something hard",
        r: "Use \"try to\" + verb. The effort may fail.",
        ex: [
          "I tried to restart the server, but it did not respond.",
          "Please try to join on time."
        ]
      },
      {
        name: "A reminder or a hand-over note",
        r: "Use \"remember to\" or \"don't forget to\" + verb. The job is still to do.",
        ex: [
          "Remember to rotate the key.",
          "Don't forget to update the ticket."
        ]
      },
      {
        name: "Saying what you recall doing",
        r: "Use \"remember\" + -ing. It is done, and you can picture it.",
        ex: [
          "I remember sending the invite.",
          "I don't remember approving this change."
        ]
      },
      {
        name: "Ending an action, or pausing for another",
        r: "\"stop\" + -ing ends that action. \"stop to\" + verb gives the reason for the pause.",
        ex: [
          "Please stop restarting it by hand.",
          "I stopped to read the error message properly."
        ]
      },
      {
        name: "A thing that needs work",
        r: "A thing \"needs\" + -ing. A person \"needs to\" + verb.",
        ex: [
          "The runbook needs updating.",
          "I need to update the runbook."
        ]
      },
      {
        name: "Explaining or regretting a slip",
        r: "\"I meant to\" + verb is what you intended. \"I regret\" + -ing is about something you did.",
        ex: [
          "Sorry, I meant to reply yesterday.",
          "I regret merging that change without a review."
        ]
      }
    ],
    no: [
      {
        name: "Verbs that take only one form",
        ex: "I enjoy working with this team.",
        t: "ing-to"
      },
      {
        name: "Asking another person to do it",
        ex: "Remind me to renew the certificate.",
        t: "let-make"
      },
      {
        name: "The reason for any action",
        ex: "I called to confirm the time.",
        t: "purpose"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "Memory",
        say: "I remember locking the door.",
        note: "The locking came first, and now I have the memory of it. With -ing, the second verb is the earlier action.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "locking"
          },
          {
            k: "point",
            at: 0,
            label: "remember"
          },
          {
            k: "link",
            from: -2,
            to: 0
          }
        ]
      },
      {
        tab: "Job to do",
        say: "Remember to lock the door.",
        note: "First you remember, then you lock. With \"to\", the second verb is the later action: a job still to do.",
        marks: [
          {
            k: "point",
            at: 0,
            label: "remember"
          },
          {
            k: "point",
            at: 2,
            label: "lock"
          },
          {
            k: "link",
            from: 0,
            to: 2
          }
        ]
      },
      {
        tab: "It ends",
        say: "He stopped checking his phone.",
        note: "The checking was going on, and then it ended. With -ing, the second verb is the action that stops.",
        marks: [
          {
            k: "span",
            from: -4,
            to: -1,
            label: "checking"
          },
          {
            k: "point",
            at: -1,
            label: "stopped"
          }
        ]
      },
      {
        tab: "A pause",
        say: "He stopped to check his phone.",
        note: "He paused something else, and then he checked. With \"to\", the second verb comes next: it is the reason for the stop.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "stopped"
          },
          {
            k: "point",
            at: -1,
            label: "checked"
          },
          {
            k: "link",
            from: -3,
            to: -1
          }
        ]
      },
      {
        tab: "Regret",
        say: "I regret skipping the test.",
        note: "Regret works the same way: -ing is the earlier action, and I am sorry about it now.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "skipped it"
          },
          {
            k: "point",
            at: 0,
            label: "regret"
          },
          {
            k: "link",
            from: -2,
            to: 0
          }
        ]
      }
    ]
  },
  form: [
    [
      "remember, forget + to",
      "a job to do: it comes after",
      "Remember to lock the door."
    ],
    [
      "remember + -ing",
      "a memory: it came before",
      "I remember locking the door."
    ],
    [
      "stop + -ing",
      "the action ends",
      "He stopped checking his phone."
    ],
    [
      "stop + to",
      "you pause in order to do it",
      "He stopped to check his phone."
    ],
    [
      "try + -ing",
      "do it as a test, to see if it helps",
      "Try opening it in another browser."
    ],
    [
      "try + to",
      "make an effort: it may fail",
      "I tried to open the file, but it was locked."
    ],
    [
      "a thing + needs + -ing",
      "someone should do this job on it",
      "This function needs rewriting."
    ],
    [
      "a person + needs + to",
      "it is necessary for that person",
      "I need to rewrite this function."
    ],
    [
      "mean + to; mean + -ing",
      "intend; bring with it",
      "I meant to call. It means working late."
    ],
    [
      "regret + -ing; regret + to",
      "sorry about the past; formal bad news now",
      "I regret saying that. We regret to inform you ..."
    ],
    [
      "go on + -ing; go on + to",
      "continue; move to the next thing",
      "She went on talking. She went on to explain the cost."
    ]
  ],
  rules: [
    {
      r: "\"Regret\" + -ing is about something you did and are sorry for. \"Regret to\" + say, tell or inform gives bad news in formal writing.",
      ex: [
        "I regret merging that change without a review.",
        "We regret to inform you that the position has been filled."
      ],
      more: true
    },
    {
      r: "\"Go on\" + -ing means continue the same action. \"Go on to\" + verb means move to the next thing.",
      ex: [
        "She went on talking for an hour.",
        "After the demo, she went on to explain the pricing."
      ],
      more: true
    },
    {
      r: "For the effort meaning, many speakers also say \"tried\" + -ing. For the test meaning, only -ing works. In speech, \"try and\" + verb often replaces \"try to\".",
      ex: [
        "I tried calling her all morning, but her phone was off.",
        "Try and join five minutes early."
      ],
      more: true
    },
    {
      r: "\"Sorry to\" + verb is for something you are doing now. \"Sorry for\" + -ing is for something you already did.",
      ex: [
        "Sorry to bother you, but the build is red.",
        "Sorry for replying so late.",
        "Sorry to hear that."
      ],
      more: true
    },
    {
      r: "To stop another person or thing, say \"stop\" or \"prevent\" + them + \"from\" + -ing.",
      ex: [
        "The lock stops two users from editing the same row.",
        "Nothing prevents you from applying."
      ],
      not: "The lock prevents users to edit the same row.",
      more: true
    },
    {
      r: "\"Forget\" + -ing is rare. It is used mostly after \"never\", for a strong memory.",
      ex: [
        "I will never forget giving my first demo to a client."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Looking back or looking ahead",
      cols: [
        "with -ing: the earlier action",
        "with to: the later action"
      ],
      rows: [
        [
          "I remember sending the report.",
          "Remember to send the report.",
          "A memory of a sent report, or a job still to do."
        ],
        [
          "I will never forget meeting her.",
          "I forgot to meet her.",
          "A strong memory, or a meeting that did not happen."
        ],
        [
          "He stopped reading the logs.",
          "He stopped to read the logs.",
          "The reading ended, or he paused in order to read."
        ],
        [
          "I regret telling the client.",
          "I regret to tell you that we are late.",
          "Sorry about the past, or formal bad news now."
        ]
      ],
      tip: "Ask: which action came first? If the second verb came first, use -ing. If it comes after, use \"to\"."
    }
  ],
  say: [
    {
      r: "After a \"t\" or \"d\" sound, \"to\" almost joins the verb before it: \"meant to\" sounds like MEN-tuh, \"stopped to\" like STOP-tuh, \"tried to\" like TRYD-tuh.",
      ex: [
        "I meant to call you.",
        "He stopped to check.",
        "I tried to reach her."
      ]
    },
    {
      r: "That small \"tuh\" is the only sound between \"stopped to check\" and \"stopped checking\". Say it lightly, but say it.",
      ex: [
        "She stopped to talk.",
        "She stopped talking."
      ]
    },
    {
      r: "Remember, forget and regret are strong on the second part: ri-MEM-buh, fuh-GET, ri-GRET.",
      ex: [
        "Don't forget to save.",
        "Remember to lock it.",
        "I regret saying it."
      ]
    }
  ],
  traps: [
    {
      wrong: "It is late. Stop to watch TV and go to bed.",
      right: "It is late. Stop watching TV and go to bed.",
      note: "The watching must end, so use -ing. \"Stop to watch\" means pause in order to watch. (Step 2)"
    },
    {
      wrong: "Please remember bringing your ID card tomorrow.",
      right: "Please remember to bring your ID card tomorrow.",
      note: "The bringing is still to come, so use \"to\". (Step 3)"
    },
    {
      wrong: "I forgot locking the shop, so the door was open all night.",
      right: "I forgot to lock the shop, so the door was open all night.",
      note: "The job was not done, so say \"forgot to lock\". (Step 4)"
    },
    {
      wrong: "Please remember me to call the doctor.",
      right: "Please remind me to call the doctor.",
      note: "You remember something yourself. Another person reminds you. (Step 5)"
    },
    {
      wrong: "I am trying sleeping, so please be quiet.",
      right: "I am trying to sleep, so please be quiet.",
      note: "An effort takes \"to\", and after \"trying\" we do not add another -ing. (Step 6)"
    },
    {
      wrong: "The kitchen needs to clean.",
      right: "The kitchen needs cleaning.",
      note: "The kitchen cannot clean anything. \"Needs to be cleaned\" is right too. (Step 7)"
    },
    {
      wrong: "Sorry, I did not mean breaking it.",
      right: "Sorry, I did not mean to break it.",
      note: "For your plan, or an accident, use \"mean to\". (Step 8)"
    },
    {
      wrong: "Do one thing, restart it and see.",
      right: "Try restarting it.",
      note: "In India, \"Do one thing\" opens a piece of advice. Abroad it sounds like an order to do exactly one thing. \"Try\" + -ing gives the same advice.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "I clearly remember ___ the gate last night. I even heard the click.",
      options: [
        "locking",
        "to lock",
        "lock"
      ],
      answer: 0,
      why: "It is a memory of something already done, so -ing: remember locking."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "The TV picture is not clear. \"Have you tried ___ the cable? It sometimes helps.\"",
      options: [
        "to change",
        "changing",
        "change"
      ],
      answer: 1,
      why: "An idea to test takes -ing: tried changing."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I forgot ___ salt, so the soup has no taste. (add)",
      answers: [
        "to add"
      ],
      why: "A job that was not done: forgot to add."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "It is late. Let us stop to work and go home.",
      answers: [
        "It is late. Let us stop working and go home.",
        "It is late. Let us stop work and go home."
      ],
      why: "The work ends, so use -ing: stop working. \"Stop to work\" would mean pause in order to work."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "we",
        "stopped",
        "to",
        "have",
        "lunch",
        "on",
        "the",
        "way"
      ],
      answers: [
        "We stopped to have lunch on the way.",
        "On the way we stopped to have lunch.",
        "We stopped on the way to have lunch."
      ],
      why: "You paused the journey in order to eat: stopped to have lunch."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "This",
        "old",
        "fan",
        "needs",
        "before",
        "summer",
        "starts."
      ],
      gap: 4,
      word: "cleaning",
      options: [
        "cleaning",
        "to clean",
        "clean"
      ],
      why: "A thing \"needs\" + -ing when someone should do the job on it: needs cleaning."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Your phone is slow? Try ___ it off and on again. It often helps. (turn)",
      answers: [
        "turning"
      ],
      why: "It is an idea to test, so -ing: try turning."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "We regret informing you that your application was not selected.",
      answers: [
        "We regret to inform you that your application was not selected.",
        "We regret to inform you that your application has not been selected."
      ],
      why: "Formal bad news that is being given now takes \"regret to inform\". \"Regret informing\" would be about an earlier message."
    },
    {
      t: "choose",
      stage: 2,
      q: "He told us about his childhood. Then he went on ___ us about his first job.",
      options: [
        "telling",
        "tell",
        "to tell"
      ],
      answer: 2,
      why: "A new, next thing takes \"go on to\" + the verb. \"Went on telling\" would mean that he continued the same story."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Sorry, I did not mean waking you up.",
      answers: [
        "Sorry, I did not mean to wake you up.",
        "Sorry, I did not mean to wake you."
      ],
      why: "For an accident, say \"did not mean to\" + the verb."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "sorry",
        "I",
        "meant",
        "to",
        "tell",
        "you",
        "yesterday"
      ],
      answers: [
        "Sorry, I meant to tell you yesterday."
      ],
      why: "It was your plan: meant to + the verb."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Please remember locking the cabinet, and stop to leave the keys on the desk.",
      answers: [
        "Please remember to lock the cabinet, and stop leaving the keys on the desk."
      ],
      why: "The locking is a job still to do: remember to lock. Leaving the keys must end: stop leaving.",
      step: 1
    },
    {
      t: "choose",
      stage: 1,
      step: 2,
      q: "\"Asha stopped to talk to her neighbour.\" What happened?",
      options: [
        "She does not talk to her neighbour any more",
        "She paused, and then she talked to her neighbour",
        "She kept talking to her neighbour without a break"
      ],
      answer: 1,
      why: "\"Stopped to talk\" is a pause in order to talk. If the talking had ended, it would be \"stopped talking\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"I remember paying the electrician.\" Has the electrician got the money?",
      options: [
        "Yes: I paid, and I can picture it",
        "Not yet: I still have to pay",
        "No: I forgot all about it"
      ],
      answer: 0,
      why: "\"Remember\" + -ing is a memory of something done. A job still to do would be \"I must remember to pay\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"Rohan tried to open the jar.\" Did the jar open?",
      options: [
        "Yes: the sentence says it opened",
        "No: he did not touch the jar",
        "We cannot tell: it may have stayed shut"
      ],
      answer: 2,
      why: "\"Tried to\" tells you about the effort only. Often the next words are \"but it was too hard\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"This wall needs painting.\" What does it mean?",
      options: [
        "The wall will paint something",
        "Someone should paint the wall",
        "Someone painted the wall last week"
      ],
      answer: 1,
      why: "A thing \"needs\" + -ing: someone should do the job on it. \"Needs to be painted\" means the same."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "Remember to feed the dog.",
        "I remember feeding the dog.",
        "He stopped to read the sign.",
        "He stopped reading the paper."
      ],
      right: [
        "A job still to do",
        "A memory of something done",
        "He paused in order to read",
        "The reading ended"
      ],
      why: "With \"to\", the second action comes after. With -ing, it was already there: a memory, or an action that ends."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Living far from the office means ___ home early. (leave)",
      answers: [
        "leaving"
      ],
      why: "When one thing brings another with it, use \"mean\" + -ing."
    },
    {
      t: "fill",
      stage: 2,
      q: "I regret ___ my old bike. I miss it every day. (sell)",
      answers: [
        "selling",
        "having sold"
      ],
      why: "You are sorry about something already done, so -ing: regret selling."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Please remember me to call the vendor at four.",
      answers: [
        "Please remind me to call the vendor at four."
      ],
      why: "Another person reminds you: remind + person + to. You remember things yourself: \"I must remember to call\".",
      step: 5
    },
    {
      t: "choose",
      stage: 2,
      q: "It was midnight, but Vikram went on ___ about the same match for one more hour.",
      options: [
        "talking",
        "to talk",
        "talk"
      ],
      answer: 0,
      why: "He continued the same action, so \"went on talking\". \"Went on to talk\" would start a new subject."
    },
    {
      t: "dictate",
      stage: 2,
      say: "I meant to call you yesterday.",
      why: "Listen for the small \"tuh\" after \"meant\": MEN-tuh. It is \"meant to call\", an intention that did not happen.",
      step: 8
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "My shoes are dirty. They need ___. (clean)",
      answers: [
        "cleaning",
        "to be cleaned",
        "a clean"
      ],
      why: "A thing needs + -ing, or \"needs to be\" + cleaned. The shoes cannot clean anything themselves."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat. A colleague's laptop is slow. Give one idea to test. Use \"try\" + -ing.",
      plain: "Do one thing, restart it once and see.",
      answers: [
        "Try restarting it.",
        "Have you tried restarting it?",
        "Try restarting it and see if that helps.",
        "Try restarting the laptop."
      ],
      need: [
        {
          label: "\"try\" + -ing: a thing to test",
          re: "\\btr(y|ied) [a-z]+ing\\b"
        }
      ],
      avoid: [
        {
          label: "\"Do one thing\" is a habit: start with \"Try\"",
          any: [
            "do one thing"
          ]
        },
        {
          label: "After \"try\" use -ing here, with no \"to\"",
          any: [
            "try to restarting",
            "tried to restarting",
            "try to closing",
            "try to clearing"
          ]
        }
      ],
      bad: [
        "Do one thing, restart it.",
        "Try to restarting it.",
        "Try restart it."
      ],
      why: "\"Try\" + -ing offers an idea to test, and it sounds like a colleague. \"Do one thing\" sounds like an order abroad.",
      step: 6
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Stand-up. Yesterday you had to update the ticket, and you did not. Say so, and say when you will do it.",
      plain: "I forgot updating the ticket yesterday.",
      answers: [
        "I forgot to update the ticket yesterday. I will do it right after this call.",
        "Sorry, I forgot to update the ticket. I will do it today.",
        "I forgot to update the ticket yesterday, so I'll update it this morning."
      ],
      need: [
        {
          label: "\"forgot to\" + verb: the job was not done",
          any: [
            "forgot to update",
            "forgot to do",
            "forgotten to update",
            "did not remember to update",
            "forgot to change",
            "forgot to close",
            "forgot to move"
          ]
        },
        {
          label: "Say when you will do it",
          any: [
            "i will",
            "i am going to",
            "will do",
            "will update",
            "let me",
            "i am doing",
            "i am updating"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Forgot updating\" would be a lost memory. The job was not done: \"forgot to update\"",
          any: [
            "forgot updating",
            "forget updating",
            "forgotten updating"
          ]
        }
      ],
      bad: [
        "I forgot updating the ticket yesterday. I will do it today.",
        "I forgot update the ticket. I will do it today.",
        "I forgot to update the ticket yesterday."
      ],
      why: "A job you missed is \"forgot to\" + verb. Add when you will do it, and the stand-up moves on.",
      step: 4
    },
    {
      t: "build",
      stage: 3,
      start: "Remember to send the notes.",
      why: "Three verbs, three meanings: remember + \"to\" for a job, stop + -ing for a habit that must end, try + -ing for a test.",
      steps: [
        {
          add: "after the call",
          answers: [
            "Remember to send the notes after the call.",
            "After the call, remember to send the notes."
          ],
          bad: [
            "Remember sending the notes after the call.",
            "Remember send the notes after the call."
          ]
        },
        {
          add: "and stop using the old template",
          answers: [
            "Remember to send the notes after the call, and stop using the old template.",
            "After the call, remember to send the notes, and stop using the old template."
          ],
          bad: [
            "Remember to send the notes after the call, and stop to use the old template.",
            "Remember to send the notes after the call, and stop use the old template."
          ]
        },
        {
          add: "If the upload fails, try sending them as a PDF.",
          answers: [
            "Remember to send the notes after the call, and stop using the old template. If the upload fails, try sending them as a PDF.",
            "After the call, remember to send the notes, and stop using the old template. If the upload fails, try sending them as a PDF."
          ],
          bad: [
            "Remember to send the notes after the call, and stop using the old template. If the upload fails, try to sending them as a PDF."
          ]
        }
      ],
      step: 1
    },
    {
      t: "fix",
      stage: 3,
      wrong: "I regret to shout at my son yesterday, and his toy needs to repair.",
      answers: [
        "I regret shouting at my son yesterday, and his toy needs repairing.",
        "I regret shouting at my son yesterday, and his toy needs to be repaired.",
        "I regret shouting at my son yesterday, and his toy needs repair."
      ],
      why: "Sorry about the past: regret shouting. The toy is a thing, so it needs repairing, or needs to be repaired."
    },
    {
      t: "order",
      stage: 3,
      tiles: [
        "have",
        "you",
        "tried",
        "turning",
        "it",
        "off",
        "and",
        "on",
        "again"
      ],
      end: "?",
      answers: [
        "Have you tried turning it off and on again?"
      ],
      also: [
        "Have you tried turning it on and off again?"
      ],
      why: "The oldest test in IT: \"tried\" + -ing. You are asking whether they did it to see if it helps.",
      step: 9
    },
    {
      t: "say",
      stage: 2,
      step: 9,
      text: "Have you tried turning it off? It needs charging."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "It is her birthday on Friday. We must remember ___ her. (call)",
      answers: [
        "to call"
      ],
      why: "A job still to do: remember to call."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I don't remember to meet her before. Who is she?",
      answers: [
        "I don't remember meeting her before. Who is she?",
        "I don't remember having met her before. Who is she?"
      ],
      why: "It is about a memory, so use -ing: remember meeting."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "I forgot switching off the iron, and it burnt my shirt.",
      answers: [
        "I forgot to switch off the iron, and it burnt my shirt.",
        "I forgot to switch off the iron, and it burned my shirt.",
        "I forgot to turn off the iron, and it burnt my shirt.",
        "I forgot to turn off the iron, and it burned my shirt.",
        "I forgot to switch the iron off, and it burnt my shirt.",
        "I forgot to switch the iron off, and it burned my shirt.",
        "I forgot to turn the iron off, and it burnt my shirt.",
        "I forgot to turn the iron off, and it burned my shirt."
      ],
      why: "The job was not done: forgot to switch off."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "This smell ___ me of my village. (remind)",
      answers: [
        "reminds"
      ],
      why: "A smell brings back a memory: it reminds me of."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "Which one asks another person for help?",
      options: [
        "I must remember to buy a gift.",
        "Remind me to buy a gift."
      ],
      answer: 1,
      why: "\"Remind me\" asks someone to tell you again. \"Remember\" is about your own memory."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "did",
        "you",
        "remember",
        "to",
        "lock",
        "the",
        "car"
      ],
      end: "?",
      answers: [
        "Did you remember to lock the car?"
      ],
      why: "\"Did\", the person, the plain verb \"remember\", and \"to\" + the verb for a job."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Try to don't eat late at night.",
      answers: [
        "Try not to eat late at night.",
        "Try to not eat late at night.",
        "Don't eat late at night."
      ],
      why: "\"Not\" goes before \"to\": try not to eat."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "The rain has stopped at last, so we can go out. It has stopped ___. (rain)",
      answers: [
        "raining"
      ],
      why: "The rain ended, so use -ing: stopped raining."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about this week at home. Say what you forgot to do, what you must remember to do, what needs cleaning or repairing, what you want to stop doing, and what you tried to do.",
      min: 5,
      checklist: [
        "\"Forgot to\" and \"remember to\" for jobs",
        "\"Stop\" + -ing for something that must end",
        "A thing \"needs\" + -ing, or \"needs to be\" + the third form"
      ],
      model: "This week I forgot to call my grandmother, and I felt bad. I must remember to call her on Sunday. The balcony needs cleaning, and the bathroom tap needs fixing. I tried to repair the tap, but I couldn't. I want to stop looking at my phone in bed. My wife says I should try reading a book."
    },
    {
      kind: "speak",
      ask: "Tell a short story aloud about a mistake at work. Say what you forgot to do, what you tried, and what you regret.",
      secs: 45,
      checklist: [
        "\"forgot to\" + verb for the job that was missed",
        "\"tried\" + -ing for a test, \"tried to\" + verb for an effort",
        "\"regret\" + -ing for the past"
      ],
      model: "Last month I forgot to renew a certificate, and the site went down. I tried restarting the server, but that did not help. Then I remembered seeing an expiry warning a week earlier. I regret ignoring it. Now I always stop to read a warning before I close it."
    }
  ],
  probe: [
    3,
    7,
    12
  ],
  see: [
    "t:ing-to",
    "t:let-make",
    "t:passive",
    "l:verbs-ing-or-to"
  ],
  advPractice: [
    8,
    9,
    19,
    21,
    27
  ]
};
