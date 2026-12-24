// Grammar topic "future". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "future",
  name: "Future tense: will, going to, present continuous",
  title: "I'll, I'm going to, I'm meeting",
  level: "core",
  needs: [
    "present",
    "doing"
  ],
  hook: "You decide now, or promise: I'll go. You planned it before: I'm going to go. It is booked: I'm going on Friday. A timetable: the train goes at six.",
  use: "To talk about what comes next: a decision, a promise, an offer, a plan, a booking, a timetable or a guess.",
  glance: {
    cols: [
      "You want to",
      "will",
      "going to"
    ],
    rows: [
      [
        "Say it",
        "I'*ll* call.",
        "I'*m going to* call."
      ],
      [
        "Say no",
        "I *won't* call.",
        "I'*m not going to* call."
      ],
      [
        "Ask",
        "*Will* you call?",
        "*Are* you *going to* call?"
      ],
      [
        "Use it when",
        "you decide or promise now",
        "you planned it before"
      ],
      [
        "It is booked, with a time",
        "I'*m meeting* her at six.",
        "(am, is, are + -ing)"
      ]
    ]
  },
  steps: [
    {
      name: "Which form do I choose for the future?",
      say: [
        "English has four common ways. Ask yourself: *when was it decided?* The answer tells you which form to use."
      ],
      tables: [
        {
          cols: [
            "When was it decided?",
            "Use",
            "Example"
          ],
          rows: [
            [
              "Now, as you speak",
              "*I'll*",
              "The bell's ringing. *I'll* go."
            ],
            [
              "Before now: it is my plan",
              "*I'm going to*",
              "*I'm going to* learn swimming this summer."
            ],
            [
              "It is booked, or agreed with someone",
              "*I'm* + -ing + a time",
              "*I'm seeing* the dentist at five."
            ],
            [
              "A timetable says it",
              "the present",
              "The bus *leaves* at seven."
            ]
          ],
          note: "Often two forms are possible. For a plan, \"I'm going to\" is always safe."
        }
      ],
      not: {
        wrong: "Tomorrow I go to see my uncle.",
        right: "Tomorrow I'm going to see my uncle."
      },
      try: [
        {
          q: "\"There's no bread!\" \"Oh, really? ___ some.\"",
          options: [
            "I'm going to buy",
            "I'll buy",
            "I buy"
          ],
          answer: 1,
          why: "The person hears it now and decides now: I'll buy. \"I'm going to buy\" would mean a plan made before."
        },
        {
          q: "\"I'm going to sell my bike.\" When did the person decide?",
          options: [
            "Before now",
            "While speaking"
          ],
          answer: 0,
          why: "\"Going to\" shows a plan that was already made."
        },
        {
          q: "Which one is booked with another person?",
          options: [
            "I'm going to get fit this year.",
            "I'm having lunch with Dev on Friday."
          ],
          answer: 1,
          why: "There is a day and a person who knows: it is fixed."
        }
      ]
    },
    {
      name: "When do I say I'll?",
      say: [
        "Say *I'll* when you decide as you speak, when you promise, and when you offer to help. Use *will* also for a guess, often after \"I think\"."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "You decide now",
              "That looks nice. I'*ll* have the same."
            ],
            [
              "A promise",
              "I'*ll* pay you back on Monday."
            ],
            [
              "An offer",
              "That's heavy. I'*ll* carry it."
            ],
            [
              "A guess",
              "I think she'*ll* like this colour."
            ],
            [
              "A plain fact",
              "He *will* be six in June."
            ]
          ],
          note: "With a guess, \"probably\" goes after will: \"It'll probably rain.\""
        }
      ],
      not: {
        wrong: "Don't worry, I help you.",
        right: "Don't worry, I'll help you."
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "\"I can't open this jar.\" \"Give it to me. ___ it.\"",
          options: [
            "I'll open",
            "I open",
            "I'm opening"
          ],
          answer: 0,
          why: "You offer to help, and you decide now: I'll open it."
        },
        {
          q: "I promise I ___ anyone your secret.",
          options: [
            "don't tell",
            "won't tell"
          ],
          answer: 1,
          why: "A promise is about later, so use \"will\" or \"won't\"."
        },
        {
          q: "I think Mumbai ___ the match tomorrow.",
          options: [
            "wins",
            "win",
            "will win"
          ],
          answer: 2,
          why: "A guess after \"I think\" takes \"will\"."
        }
      ]
    },
    {
      name: "What comes after will?",
      say: [
        "*Will* is the same for every person. After it, use the plain verb: no *to*, no *-s*, no *-ing*. In speech, use the short form."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Use",
            "In speech"
          ],
          rows: [
            [
              "I",
              "*will* come",
              "I'*ll* come."
            ],
            [
              "You",
              "*will* come",
              "You'*ll* come."
            ],
            [
              "We",
              "*will* come",
              "We'*ll* come."
            ],
            [
              "They",
              "*will* come",
              "They'*ll* come."
            ],
            [
              "He",
              "*will* come",
              "He'*ll* come."
            ],
            [
              "She",
              "*will* come",
              "She'*ll* come."
            ],
            [
              "It",
              "*will* come",
              "It'*ll* come."
            ]
          ],
          note: "With am, is and are, the plain verb is \"be\": \"It will be hot tomorrow.\""
        }
      ],
      not: {
        wrong: "She will comes at six.",
        right: "She will come at six."
      },
      try: [
        {
          q: "My aunt will ___ us at the station.",
          options: [
            "meets",
            "to meet",
            "meet"
          ],
          answer: 2,
          why: "After \"will\", use the plain verb: meet."
        },
        {
          q: "Dinner ___ ready in ten minutes.",
          options: [
            "will",
            "will be",
            "will is"
          ],
          answer: 1,
          why: "\"Ready\" needs a verb before it, and after \"will\" that verb is \"be\"."
        },
        {
          q: "He'll ___ the bill online.",
          options: [
            "pay",
            "pays"
          ],
          answer: 0,
          why: "After \"will\", there is no -s, even with \"he\"."
        }
      ]
    },
    {
      name: "How do I use going to?",
      say: [
        "You need three parts: *am*, *is* or *are*, then *going to*, then the plain verb. Use it for a plan you already have, and for something you can see coming."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Use"
          ],
          rows: [
            [
              "I",
              "I'*m going to* cook tonight."
            ],
            [
              "he, she, it",
              "She'*s going to* change her job."
            ],
            [
              "you, we, they",
              "They'*re going to* sell the house."
            ]
          ]
        },
        {
          title: "Two uses",
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "A plan made before now",
              "We'*re going to* paint the bedroom blue."
            ],
            [
              "You can see it coming",
              "The bus is full. We'*re going to* be late."
            ]
          ]
        }
      ],
      not: {
        wrong: "I will going to call the bank.",
        right: "I'm going to call the bank."
      },
      try: [
        {
          q: "My parents ___ a new sofa.",
          options: [
            "going to buy",
            "are going to buy",
            "will going to buy"
          ],
          answer: 1,
          why: "\"Going to\" needs \"are\" before it, and it never goes with \"will\"."
        },
        {
          q: "Careful! That boy ___ off the wall!",
          options: [
            "is going to fall",
            "falls"
          ],
          answer: 0,
          why: "You can see it coming, so say \"is going to\"."
        },
        {
          q: "I'm going to ___ my hair on Sunday.",
          options: [
            "colouring",
            "coloured",
            "colour"
          ],
          answer: 2,
          why: "After \"going to\", use the plain verb."
        }
      ]
    },
    {
      name: "When do I say I'm meeting?",
      say: [
        "Use *am*, *is* or *are* with *-ing* when the plan is fixed: you booked it, or you agreed it with someone. Say the day or the time, so that people know it is not about now."
      ],
      tables: [
        {
          cols: [
            "Only my plan so far",
            "Fixed"
          ],
          rows: [
            [
              "I'm going to visit Goa one day.",
              "I'*m flying* to Goa on 5 May."
            ],
            [
              "We're going to see a doctor about it.",
              "We'*re seeing* Dr Rao at noon."
            ],
            [
              "She's going to look for a flat.",
              "She'*s moving* to her new flat on Sunday."
            ]
          ],
          note: "For a fixed plan, \"going to\" is also right: \"I'm going to see Dr Rao at noon.\""
        }
      ],
      not: {
        wrong: "Sorry, I meet my cousin at seven tonight.",
        right: "Sorry, I'm meeting my cousin at seven tonight."
      },
      to: [
        "doing"
      ],
      try: [
        {
          q: "\"Can you come on Sunday?\" \"No, sorry. ___ at my sister's. She's cooking.\"",
          options: [
            "I eat",
            "I'm eating"
          ],
          answer: 1,
          why: "It is agreed with your sister: I'm eating."
        },
        {
          q: "What ___ tonight? Do you have plans?",
          options: [
            "are you doing",
            "do you do"
          ],
          answer: 0,
          why: "To ask about plans, use am, is or are with -ing."
        },
        {
          q: "\"I'm playing tennis at eight.\" It is six o'clock now. What does it mean?",
          options: [
            "The person is playing now.",
            "The person plays at eight every day.",
            "The game is fixed for eight."
          ],
          answer: 2,
          why: "The time is still to come, so this is a fixed plan."
        }
      ]
    },
    {
      name: "The train leaves at six: why no will?",
      say: [
        "For a timetable, use the present: *leaves*, *starts*, *opens*, *ends*. Nobody decides it today. It is printed somewhere, and it is the same for everyone."
      ],
      tables: [
        {
          cols: [
            "Timetable: the present",
            "My own plan: -ing"
          ],
          rows: [
            [
              "The flight *lands* at 9.20.",
              "I'*m picking* her *up* at ten."
            ],
            [
              "The film *starts* at seven.",
              "We'*re watching* it with friends."
            ],
            [
              "The holidays *begin* on Friday.",
              "We'*re going* to Ooty."
            ]
          ],
          note: "\"Will\" is also possible, but the present is what people usually say."
        }
      ],
      not: {
        wrong: "What time the match starts tomorrow?",
        right: "What time does the match start tomorrow?"
      },
      to: [
        "present"
      ],
      try: [
        {
          q: "Hurry! The last bus ___ at 10.30.",
          options: [
            "leave",
            "leaves"
          ],
          answer: 1,
          why: "The time is on a timetable, so use the present. The bus is \"it\", so: leaves."
        },
        {
          q: "What time ___ the film end?",
          options: [
            "does",
            "is",
            "do"
          ],
          answer: 0,
          why: "\"The film\" is \"it\", and \"end\" is the verb here, so ask with \"does\"."
        },
        {
          q: "Which one is a timetable?",
          options: [
            "I'm leaving on Monday.",
            "I think the guests will leave soon.",
            "School ends at three."
          ],
          answer: 2,
          why: "The school day has a fixed time for everyone."
        }
      ]
    },
    {
      name: "How do I say no? won't and not going to",
      say: [
        "Will + not = *won't*. It is the same for every person. With going to, put *not* after am, is or are."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Say no"
          ],
          rows: [
            [
              "I'll be late.",
              "I *won't* be late."
            ],
            [
              "He'll forget.",
              "He *won't* forget."
            ],
            [
              "I'm going to wait.",
              "I'*m not going to* wait."
            ],
            [
              "She's going to agree.",
              "She *isn't going to* agree."
            ],
            [
              "I think it'll rain.",
              "I *don't think* it'll rain."
            ]
          ],
          note: "\"Won't\" also means that someone or something refuses: \"The car won't start.\""
        }
      ],
      not: {
        wrong: "I will not to tell anyone.",
        right: "I won't tell anyone."
      },
      try: [
        {
          q: "Take your time. We ___ without you.",
          options: [
            "willn't leave",
            "won't leave",
            "don't will leave"
          ],
          answer: 1,
          why: "Will + not has only one short form: won't."
        },
        {
          q: "He ___ his old phone. He loves it.",
          options: [
            "isn't going to sell",
            "won't going to sell"
          ],
          answer: 0,
          why: "With \"going to\", say no with \"isn't\"."
        },
        {
          q: "Which one sounds natural for a guess?",
          options: [
            "I think she won't not come.",
            "I don't think she'll come."
          ],
          answer: 1,
          why: "Put \"not\" on \"think\": I don't think she'll come. One \"not\" is enough."
        }
      ]
    },
    {
      name: "How do I ask about the future?",
      say: [
        "Put *will* before the person. With going to, put *am*, *is* or *are* before the person. A question word goes first. To offer or suggest, say *Shall I* or *Shall we*."
      ],
      tables: [
        {
          cols: [
            "Question",
            "Yes",
            "No"
          ],
          rows: [
            [
              "*Will* it hurt?",
              "Yes, it *will*.",
              "No, it *won't*."
            ],
            [
              "*Are* you *going to* drive?",
              "Yes, I *am*.",
              "No, I'*m not*."
            ],
            [
              "When *will* you be back?",
              "At six.",
              "(no yes or no)"
            ],
            [
              "What *are* you *going to* wear?",
              "My blue shirt.",
              "(no yes or no)"
            ]
          ]
        },
        {
          title: "Offer or suggest",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "*Shall I* open the window?",
              "Do you want me to do it?"
            ],
            [
              "*Shall we* go?",
              "I think we should go now."
            ]
          ],
          note: "Americans usually say \"Should I\" and \"Should we\"."
        }
      ],
      not: {
        wrong: "When you will come back?",
        right: "When will you come back?"
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "Which question is right?",
          options: [
            "Where you will stay?",
            "Where will you stay?",
            "Where will stay you?"
          ],
          answer: 1,
          why: "The question word, then \"will\", then the person, then the verb."
        },
        {
          q: "\"Will Dad be angry?\" \"No, he ___.\"",
          options: [
            "won't",
            "isn't"
          ],
          answer: 0,
          why: "A \"will\" question gets a \"will\" answer: No, he won't."
        },
        {
          q: "It's hot in here. ___ switch on the fan?",
          options: [
            "Will I",
            "Do I",
            "Shall I"
          ],
          answer: 2,
          why: "You offer to do something, so say \"Shall I\"."
        }
      ]
    },
    {
      name: "Why no will after when and if?",
      say: [
        "After *when*, *if*, *until*, *before* and *as soon as*, use the present, also for the future. Only the other half of the sentence takes *will*."
      ],
      tables: [
        {
          cols: [
            "The half with will",
            "The half with the present"
          ],
          rows: [
            [
              "I'*ll* call you",
              "*when* I *get* there."
            ],
            [
              "We'*ll* go out",
              "*if* it *stops* raining."
            ],
            [
              "I *won't* start",
              "*until* you *come*."
            ],
            [
              "I'*ll* tell her",
              "*as soon as* she *wakes* up."
            ]
          ],
          note: "You can also start with the other half: \"When I get there, I'll call you.\""
        }
      ],
      not: {
        wrong: "I'll call you when I will land.",
        right: "I'll call you when I land."
      },
      to: [
        "time-clauses",
        "if"
      ],
      try: [
        {
          q: "If you ___ now, you'll catch the train.",
          options: [
            "will leave",
            "leave"
          ],
          answer: 1,
          why: "After \"if\", use the present, even for the future."
        },
        {
          q: "We'll eat when Dad ___ home.",
          options: [
            "comes",
            "will come",
            "come"
          ],
          answer: 0,
          why: "After \"when\", use the present. Dad is \"he\", so: comes."
        },
        {
          q: "Wash your hands before you ___.",
          options: [
            "will eat",
            "are going to eat",
            "eat"
          ],
          answer: 2,
          why: "\"Before\" takes the present: before you eat."
        }
      ]
    },
    {
      name: "Can I say will can, or I would come tomorrow?",
      say: [
        "*Will* cannot stand next to *can* or *must*. Change them as in the table. And for a real future fact, say *will*, not *would*."
      ],
      tables: [
        {
          cols: [
            "Now",
            "Later"
          ],
          rows: [
            [
              "I *can* drive.",
              "I'*ll be able to* drive after the course."
            ],
            [
              "I *must* go. I *have to* go.",
              "I'*ll have to* go early tomorrow."
            ],
            [
              "I *can't* come.",
              "I *won't be able to* come on Friday."
            ]
          ]
        },
        {
          title: "will or would?",
          cols: [
            "Say",
            "What people hear"
          ],
          rows: [
            [
              "I'*ll* be there at ten.",
              "It is certain."
            ],
            [
              "I'*d* be there at ten, but my car is broken.",
              "It is not going to happen."
            ]
          ]
        }
      ],
      not: {
        wrong: "You will can see the sea from the roof.",
        right: "You will be able to see the sea from the roof."
      },
      to: [
        "can"
      ],
      try: [
        {
          q: "The doctor will ___ see you at four.",
          options: [
            "can",
            "be able to"
          ],
          answer: 1,
          why: "\"Will\" and \"can\" never stand together. Say \"will be able to\"."
        },
        {
          q: "The last bus is at nine, so we ___ leave by eight.",
          options: [
            "'ll have to",
            "'ll must"
          ],
          answer: 0,
          why: "\"Must\" cannot follow \"will\". Say \"will have to\"."
        },
        {
          q: "The shop is closed for repairs. It ___ again on 1 May.",
          options: [
            "would open",
            "would opens",
            "will open"
          ],
          answer: 2,
          why: "This is a real future fact, so use \"will\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home and with family",
      ex: [
        "I'll do the dishes.",
        "What are we having for dinner?",
        "I'm going to have a bath.",
        "Will you be home for lunch?"
      ]
    },
    {
      name: "On the phone",
      ex: [
        "I'll call you back in five minutes.",
        "I'll tell him you called.",
        "I won't be long.",
        "Shall we meet at six?"
      ]
    },
    {
      name: "Shops, travel and the doctor",
      ex: [
        "I'll take the blue one.",
        "What time does the train leave?",
        "We're flying to Kochi on Sunday.",
        "Will it hurt?"
      ]
    },
    {
      name: "At work",
      ex: [
        "I'll send it by five.",
        "I'm meeting the client at eleven.",
        "I won't be able to join the call.",
        "I'm going to take Friday off."
      ]
    }
  ],
  talk: {
    title: "A short talk: a plan for Saturday",
    lines: [
      [
        "Nisha",
        "What *are* you *doing* on Saturday?"
      ],
      [
        "Imran",
        "In the morning I'*m taking* my mother to the eye doctor. After that, nothing."
      ],
      [
        "Nisha",
        "We'*re going to* see the new Tamil film. *Will* you come?"
      ],
      [
        "Imran",
        "Yes! What time *does* it *start*?"
      ],
      [
        "Nisha",
        "At six. *Shall* I book a seat for you?"
      ],
      [
        "Imran",
        "Yes, please. I'*ll* pay you when I *see* you."
      ],
      [
        "Nisha",
        "It'*s going to* rain, so bring an umbrella."
      ],
      [
        "Imran",
        "I *will*. I *won't* be late, I promise."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Deciding as you speak, promising, offering",
        r: "\"will\". In speech it is almost always \"I'll\".",
        ex: [
          "I'll look at it after lunch.",
          "I'll send the report by five.",
          "Don't worry, I'll help you."
        ]
      },
      {
        name: "A plan you made before now",
        r: "\"going to\", with am, is or are before it and the plain verb after it.",
        ex: [
          "I'm going to take Friday off.",
          "We're going to move the release to next week."
        ]
      },
      {
        name: "A meeting, a trip or leave that is fixed",
        r: "am, is or are with -ing: the time is set and other people know. Give the time, or make it clear.",
        ex: [
          "I'm meeting the client tomorrow at eleven.",
          "Asha is flying to Delhi on Monday.",
          "Are you joining the call at four?"
        ]
      },
      {
        name: "A timetable or a schedule",
        r: "The present simple: trains, flights, sprints, office hours, a meeting in the calendar. Nobody decides it afresh.",
        ex: [
          "The sprint ends on Friday.",
          "My flight leaves at 6.40 tomorrow.",
          "The demo starts at four.",
          "What time does the stand-up start tomorrow?"
        ]
      },
      {
        name: "A guess about what will happen",
        r: "From what you think: \"will\", often with \"I think\" or \"probably\". From what you can already see: \"going to\".",
        ex: [
          "I think the client will like it.",
          "It will probably take two days.",
          "The disk is 98 per cent full. It is going to fill up tonight."
        ]
      },
      {
        name: "A plain fact about the future",
        r: "\"will\" is the neutral form.",
        ex: [
          "I will be on leave tomorrow.",
          "The office will be closed on Friday."
        ]
      },
      {
        name: "Offering or suggesting with a question",
        r: "\"Shall I\" or \"Shall we\" is British; American English prefers \"Should I\". For every other use, say \"will\", not \"shall\".",
        ex: [
          "Shall I book the room?",
          "Shall we start?",
          "Should I share my screen? (American)",
          "Do you want me to send the invite? (American)"
        ]
      }
    ],
    words: "tomorrow, tonight, next week, on Friday, at four, later, soon; I think, probably.",
    no: [
      {
        name: "After if, when, until and as soon as",
        ex: "I'll call you when I reach the office.",
        t: "time-clauses"
      },
      {
        name: "Seconds away, or on a formal schedule",
        ex: "The session is about to expire. The release is due to go out on Friday.",
        t: "was-going-to"
      },
      {
        name: "In progress at a future time, or done before it",
        ex: "At ten tomorrow I will be presenting. By Friday I will have finished.",
        t: "future-more"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "will",
        say: "I'll look at it after lunch.",
        note: "Decided while you speak, or a promise: \"will\" and the plain verb.",
        marks: [
          {
            k: "point",
            at: 0,
            label: "decided now"
          },
          {
            k: "point",
            at: 3,
            label: "after lunch"
          },
          {
            k: "link",
            from: 0,
            to: 3
          }
        ]
      },
      {
        tab: "going to",
        say: "I'm going to take Friday off.",
        note: "A plan made before now. \"am\", \"is\" or \"are\" must stand before \"going to\".",
        marks: [
          {
            k: "point",
            at: -2,
            label: "planned earlier"
          },
          {
            k: "point",
            at: 3,
            label: "Friday"
          },
          {
            k: "link",
            from: -2,
            to: 3
          }
        ]
      },
      {
        tab: "Fixed",
        say: "I'm meeting the client tomorrow at eleven.",
        note: "The time is set and other people know, like a calendar entry: am, is or are with -ing.",
        marks: [
          {
            k: "point",
            at: 2,
            label: "tomorrow at eleven"
          }
        ]
      },
      {
        tab: "Timetable",
        say: "The sprint ends on Friday.",
        note: "A timetable or a schedule that nobody decides afresh: the present simple, with a time.",
        marks: [
          {
            k: "point",
            at: 3,
            label: "Friday: on schedule"
          }
        ]
      },
      {
        tab: "when",
        say: "I will call you when I reach the office.",
        note: "After when, if, until and as soon as, use the present for later. Many say \"when I will reach\".",
        marks: [
          {
            k: "point",
            at: 1,
            label: "I reach"
          },
          {
            k: "point",
            at: 3,
            label: "I call"
          },
          {
            k: "link",
            from: 1,
            to: 3
          }
        ]
      }
    ]
  },
  form: [
    [
      "decided now, promise, offer, guess",
      "will + plain verb",
      "I'll check and tell you. (I will)"
    ],
    [
      "not",
      "won't + plain verb",
      "It won't take long. (will not)"
    ],
    [
      "question",
      "will + person + plain verb",
      "Will the fix be ready by Friday?"
    ],
    [
      "a plan already made",
      "am / is / are going to + plain verb",
      "We're going to rewrite the module."
    ],
    [
      "a fixed arrangement",
      "am / is / are + -ing + a time",
      "I'm meeting the client at three."
    ],
    [
      "a timetable or a schedule",
      "present simple + a time",
      "The demo starts at four. My flight leaves at 6.40."
    ],
    [
      "after if, when, until, before",
      "the present, not will",
      "If it fails, I will tell you."
    ],
    [
      "\"can\" and \"must\" in the future",
      "will be able to, will have to",
      "I will be able to join after four."
    ],
    [
      "an offer or a suggestion",
      "Shall I / Shall we + plain verb",
      "Shall I send the invite?"
    ]
  ],
  rules: [
    {
      r: "\"I'll see\" and \"I'm seeing\" can both be true for a booked visit. \"I'm seeing the dentist at five\" says it is booked. \"I'll see the dentist at five\" can sound as if you have just decided.",
      ex: [
        "I'm seeing the dentist at five.",
        "OK, I'll see the dentist at five, not at six."
      ],
      more: true
    },
    {
      r: "\"won't\" also means that a person refuses, or that a thing does not do its job.",
      ex: [
        "The build won't start.",
        "He won't share the password."
      ],
      more: true
    },
    {
      r: "\"To be about to\" means that something will happen in a very short time.",
      ex: [
        "The film is about to start.",
        "I was just about to call you."
      ],
      more: true
    },
    {
      r: "\"I'll be coming\" and \"I will be waiting\" describe an action in progress at a future time. They also make a plan sound soft and friendly.",
      ex: [
        "I'll be waiting outside the station.",
        "Will you be using the car tonight?"
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "I'm going to meet, or I'm meeting?",
      cols: [
        "going to",
        "am / is / are + -ing"
      ],
      rows: [
        [
          "I'm going to talk to HR about it.",
          "I'm talking to HR at three.",
          "My intention. A booked slot."
        ],
        [
          "We're going to hire two testers.",
          "We're interviewing two testers on Monday.",
          "The plan. The arrangement, with a day."
        ],
        [
          "I'm going to learn Go this year.",
          "I'm starting a Go course on Monday.",
          "Only in my head: nothing is booked. Booked, with a date."
        ]
      ],
      tip: "If it is in the calendar and someone else knows, the -ing form is the natural one. If it is still only in your head, \"going to\"."
    }
  ],
  say: [
    {
      r: "In speech, say \"I'll\", \"we'll\" and \"it'll\": one short sound. The full \"I will\" is for formal writing, or to insist.",
      ex: [
        "I'll check. (ayl CHEK)",
        "We'll see. (weel SEE)",
        "It'll take two days. (IT-uhl tayk TOO dayz)",
        "I WILL send it today. (you doubted me)"
      ]
    },
    {
      r: "\"won't\" has the long o of \"go\": WOHNT. \"want\" has a short o: WONT. If the two sound the same, \"I won't come\" is heard as \"I want to come\".",
      ex: [
        "I won't join the call. (WOHNT)",
        "I want to join the call. (WONT)"
      ]
    },
    {
      r: "In \"going to\", the word \"to\" is weak: \"tuh\". In fast speech you will hear \"gonna\". Understand it, but do not write it at work.",
      ex: [
        "I'm going to check the logs. (GOH-ing tuh CHEK)",
        "It's gonna fail. (heard in casual speech)"
      ]
    },
    {
      r: "After a name or a noun, \"will\" shrinks to a weak \"uhl\".",
      ex: [
        "The build will take ten minutes. (dhuh BILD-uhl tayk)",
        "Meera will join later. (MEE-ruhl JOYN)"
      ]
    },
    {
      r: "A short answer keeps the full word, and says it strongly.",
      ex: [
        "\"Will you be there?\" \"Yes, I WILL.\"",
        "\"Will it work?\" \"No, it WON'T.\""
      ]
    }
  ],
  traps: [
    {
      wrong: "I will let you know when I will get the results.",
      right: "I will let you know when I get the results.",
      note: "After \"when\" and \"if\", use the present. Only the other half takes \"will\". (Step 9)",
      habit: true
    },
    {
      wrong: "I would be out of town tomorrow.",
      right: "I will be out of town tomorrow.",
      note: "A real future fact takes \"will\". With \"would\", people wait for an \"if\" or a \"but\". (Step 10)",
      habit: true
    },
    {
      wrong: "What time you will arrive?",
      right: "What time will you arrive?",
      note: "In a question, \"will\" comes before the person. (Step 8)",
      habit: true
    },
    {
      wrong: "I will going to cook tonight.",
      right: "I am going to cook tonight.",
      note: "Use \"will\" or \"going to\", never both. \"I'll cook tonight\" is also right. (Step 4)"
    },
    {
      wrong: "We will can meet after lunch.",
      right: "We will be able to meet after lunch.",
      note: "\"Will\" and \"can\" never stand together. \"We can meet after lunch\" is also right. (Step 10)"
    },
    {
      wrong: "He will comes tomorrow.",
      right: "He will come tomorrow.",
      note: "After \"will\", use the plain verb: no -s. (Step 3)"
    },
    {
      wrong: "I going to visit my grandmother on Sunday.",
      right: "I'm going to visit my grandmother on Sunday.",
      note: "\"Going to\" needs am, is or are before it. In speech the 'm is quiet, but it is there. (Step 4)"
    },
    {
      wrong: "You sit. I bring some water.",
      right: "You sit. I'll bring some water.",
      note: "You offer to help, so say \"I'll\". \"I bring\" sounds like a habit. (Step 2)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "\"The kitchen light isn't working.\" \"Isn't it? I ___ the electrician right away.\"",
      options: [
        "will call",
        "call",
        "called"
      ],
      answer: 0,
      why: "You decide while speaking, so use \"will\" and the plain verb: I will call. \"I call\" would be a habit."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Vidya will ___ us for dinner tonight. (join)",
      answers: [
        "join"
      ],
      why: "After \"will\" the verb is plain: no -s, no -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "He will sends the money tomorrow.",
      answers: [
        "He will send the money tomorrow.",
        "He is going to send the money tomorrow.",
        "He is sending the money tomorrow."
      ],
      why: "After \"will\" the verb takes no -s, even after \"he\"."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "shall",
        "I",
        "carry",
        "your",
        "bag"
      ],
      answers: [
        "Shall I carry your bag?"
      ],
      why: "An offer as a question starts with \"Shall I\", then the plain verb. Americans say \"Should I carry your bag?\"",
      end: "?"
    },
    {
      t: "choose",
      stage: 2,
      q: "I have already booked the tickets. I ___ my parents next weekend.",
      options: [
        "am going to visit",
        "am going visit",
        "going to visit"
      ],
      answer: 0,
      why: "The plan was made before now, so: going to. It needs \"am\" before it and the plain verb after \"to\".",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I will message you when I will reach the station.",
      answers: [
        "I will message you when I reach the station.",
        "I will message you when I have reached the station.",
        "When I reach the station, I will message you.",
        "I will message you once I reach the station."
      ],
      why: "After \"when\", use the present: when I reach. Only the other half takes \"will\".",
      step: 9
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "We",
        "going",
        "to",
        "paint",
        "two",
        "rooms."
      ],
      gap: 1,
      word: "are",
      options: [
        "are",
        "will",
        "is"
      ],
      why: "\"Going to\" needs am, is or are before it. After \"we\" it is \"are\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "If the baby ___ again, I will pick him up. (cry)",
      answers: [
        "cries"
      ],
      why: "After \"if\", use the present. \"The baby\" takes the same form as he and it: cries."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "After this course, you will can swim on your own.",
      answers: [
        "After this course, you will be able to swim on your own.",
        "After this course, you can swim on your own.",
        "After this course, you will swim on your own."
      ],
      why: "\"Will\" and \"can\" cannot go together. Say \"will be able to\"."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "I",
        "won't",
        "eat",
        "until",
        "Papa",
        "comes",
        "home"
      ],
      answers: [
        "I won't eat until Papa comes home."
      ],
      why: "\"Won't\" takes the plain verb: eat. After \"until\" comes the present: comes.",
      also: [
        "Until Papa comes home I won't eat."
      ]
    },
    {
      t: "choose",
      stage: 3,
      step: 9,
      q: "I ___ the doctor at three tomorrow, and I ___ you as soon as I ___ home.",
      options: [
        "am seeing / will call / get",
        "will see / call / will get",
        "am seeing / will call / will get",
        "see / am calling / get"
      ],
      answer: 0,
      why: "It is booked: am seeing. The promise takes \"will\". After \"as soon as\" comes the present: get."
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "I think it will rains before we will reach home.",
      answers: [
        "I think it will rain before we reach home.",
        "I think it is going to rain before we reach home."
      ],
      why: "After \"will\" the verb is plain: rain. After \"before\", use the present: we reach."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"The phone's ringing.\" \"OK, I'll get it.\" When did the second speaker decide?",
      options: [
        "At this moment, while speaking",
        "Earlier, before this talk",
        "Last week"
      ],
      answer: 0,
      why: "\"I'll\" is the form for something you decide on the spot. A plan made earlier would be \"I'm going to\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"I'm going to move to Hyderabad.\" What does this tell you?",
      options: [
        "The speaker is deciding right now",
        "The speaker decided before now",
        "It is on a public timetable"
      ],
      answer: 1,
      why: "\"Going to\" shows a plan that was already made. It may not be booked yet."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"The film starts at four.\" Why do we say \"starts\" for later today?",
      options: [
        "It starts at four every day of the year",
        "It is on a fixed timetable",
        "The speaker has just decided"
      ],
      answer: 1,
      why: "A timetable takes the present, also for later: the film starts, the train leaves, the shop opens."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "I'll bring it back tonight.",
        "Shall I hold the baby?",
        "The train leaves at 6.10.",
        "Look at those clouds. It's going to rain.",
        "I'm seeing the dentist at five."
      ],
      right: [
        "a promise",
        "an offer",
        "a timetable",
        "a guess from what you can see",
        "a booked visit"
      ],
      why: "English has no single form for the future. The form you pick tells the listener what kind of future it is."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "The glass is right at the edge of the table. It ___ fall.",
      options: [
        "is going to",
        "is going",
        "going to"
      ],
      answer: 0,
      why: "You can already see it coming, so \"going to\". It needs \"is\" before it."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "We will going to move house next month.",
      answers: [
        "We are going to move house next month.",
        "We will move house next month.",
        "We are moving house next month."
      ],
      why: "Use \"will\" or \"going to\", never both. \"Going to\" takes \"are\" before it."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I would be on holiday next week, so please call my brother.",
      answers: [
        "I will be on holiday next week, so please call my brother.",
        "I am on holiday next week, so please call my brother.",
        "I am going to be on holiday next week, so please call my brother."
      ],
      why: "A real future fact takes \"will\". \"Would\" makes it sound unreal, as if an \"if\" were missing."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "when",
        "will",
        "you",
        "send",
        "the",
        "photos"
      ],
      answers: [
        "When will you send the photos?"
      ],
      why: "In a question, \"will\" comes before the person: When will you.",
      end: "?"
    },
    {
      t: "choose",
      stage: 3,
      step: 1,
      q: "\"We are out of milk.\" Rohan hears it for the first time: \"Oh! I ___ get some.\" Meera already knew: \"I ___ get some after lunch. It's on my list.\"",
      options: [
        "will / am going to",
        "am going to / will",
        "would / am"
      ],
      answer: 0,
      why: "Rohan decides as he speaks, so \"I will\". Meera made her plan earlier, so \"I am going to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "What time ___ the film start tomorrow?",
      answers: [
        "does",
        "will"
      ],
      why: "For a timetable, the present is the usual form: What time does it start? \"Will\" is also possible."
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "I'll check and let you know by five.",
      answers: [
        "I will check and let you know by five."
      ],
      why: "The promise is in the short \"'ll\". It is a quick sound, so listen for it."
    },
    {
      t: "dictate",
      stage: 3,
      step: 7,
      say: "I won't be at home tomorrow.",
      answers: [
        "I will not be at home tomorrow."
      ],
      why: "\"Won't\" has the long o of \"go\". It is \"will not\", and it must not sound like \"want\"."
    },
    {
      t: "build",
      stage: 3,
      step: 5,
      start: "I'm meeting my sister.",
      why: "A fixed plan takes am + -ing with a time. The promise takes \"I'll\". After \"as soon as\" comes the present: leaves.",
      steps: [
        {
          add: "at three",
          answers: [
            "I'm meeting my sister at three.",
            "At three I'm meeting my sister."
          ],
          bad: [
            "I meeting my sister at three.",
            "I'm meet my sister at three."
          ]
        },
        {
          add: "so I'll call you",
          answers: [
            "I'm meeting my sister at three, so I'll call you."
          ],
          bad: [
            "I'm meeting my sister at three, so I'll to call you.",
            "I'm meeting my sister at three, so I'll calling you."
          ]
        },
        {
          add: "as soon as she leaves",
          answers: [
            "I'm meeting my sister at three, so I'll call you as soon as she leaves."
          ],
          bad: [
            "I'm meeting my sister at three, so I'll call you as soon as she will leave."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat. Your lead asks: \"Are you free at ten tomorrow?\" You have a client call in your calendar at ten. Say so, and offer another time.",
      plain: "No. Tomorrow ten I will meet client.",
      answers: [
        "Sorry, I'm meeting the client at ten tomorrow. I'm free after eleven.",
        "I'm meeting the client at ten, but I'm free after eleven.",
        "Sorry, I have a client call at ten tomorrow. I'll be free after eleven.",
        "I'm afraid I'm meeting the client at ten. I'm free from eleven."
      ],
      need: [
        {
          label: "A calendar entry: \"I'm meeting the client\", or \"I have a client call\"",
          any: [
            "i am meeting",
            "i have a client call",
            "i have a call",
            "i have a meeting",
            "i have got a",
            "i am on a call",
            "i am in a client",
            "i am in a meeting",
            "i am talking to the client",
            "i am seeing the client",
            "i will be on a",
            "i will be in a",
            "i am having a"
          ]
        },
        {
          label: "Offer another time: \"I'm free after eleven\"",
          any: [
            "free",
            "available",
            "after",
            "eleven",
            "noon",
            "afternoon",
            "later",
            "any time",
            "anytime",
            "before",
            "how about",
            "what about",
            "instead",
            "works"
          ]
        }
      ],
      avoid: [
        {
          label: "Say \"at ten tomorrow\", with \"at\"",
          any: [
            "tomorrow ten",
            "at tomorrow"
          ]
        },
        {
          label: "\"the client\" needs \"the\"",
          any: [
            "meet client",
            "meeting client",
            "with client"
          ]
        }
      ],
      bad: [
        "Tomorrow ten I am meeting client.",
        "No, I am busy.",
        "I am meeting client at ten, free after eleven."
      ],
      why: "A meeting that is already in the calendar takes am + -ing with the time. Plain \"will\" would sound as if you had just decided it.",
      step: 5
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Email. A client asks when she will get the report. You are waiting for the final numbers from the finance team. Promise to send it as soon as you get them.",
      plain: "I will send when I will get the numbers.",
      answers: [
        "I'll send it as soon as I get the numbers.",
        "I will send it as soon as I get the numbers.",
        "I'll send the report as soon as I get the final numbers from finance.",
        "I'll send it to you when I get the numbers."
      ],
      need: [
        {
          label: "A promise with \"will\": \"I'll send it\"",
          any: [
            "i will send",
            "i will share",
            "i will email",
            "i will forward",
            "will send it",
            "will send the report",
            "will send you",
            "you will have",
            "you will get",
            "will be with you",
            "will reach you"
          ]
        },
        {
          label: "The present after \"as soon as\", \"when\" or \"once\": \"as soon as I get\"",
          any: [
            "as soon as i get",
            "as soon as i have",
            "as soon as i receive",
            "when i get",
            "when i have",
            "when i receive",
            "once i get",
            "once i have",
            "once i receive",
            "the moment i get",
            "after i get",
            "after i receive",
            "as soon as they",
            "when they",
            "once they",
            "as soon as we",
            "when we",
            "once we",
            "as soon as finance",
            "when finance",
            "once finance",
            "as soon as the finance",
            "when the finance",
            "once the finance",
            "as soon as the numbers",
            "when the numbers",
            "once the numbers",
            "as soon as the final",
            "when the final",
            "once the final"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"will\" after \"when\", \"as soon as\" or \"once\"",
          any: [
            "when i will",
            "as soon as i will",
            "once i will",
            "after i will",
            "the moment i will",
            "when they will",
            "as soon as they will",
            "once they will",
            "when we will",
            "when finance will",
            "when the numbers will"
          ]
        },
        {
          label: "\"send\" needs its object: \"send it\", \"send the report\"",
          any: [
            "will send when",
            "will send as soon",
            "will send once",
            "will send after"
          ]
        }
      ],
      bad: [
        "I will send it when I will get the numbers.",
        "I will send as soon as I get the numbers.",
        "I send it when I get the numbers."
      ],
      why: "The promise takes \"will\". After \"as soon as\", \"when\" and \"once\", the verb stays in the present, even though it is about later.",
      step: 9
    },
    {
      t: "say",
      stage: 3,
      text: "I'll look into it, and I'll get back to you by five.",
      step: 2
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "It will ___ very hot in May. (be)",
      answers: [
        "be"
      ],
      why: "After \"will\", use the plain verb: be, not is."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The parcel will to arrive on Monday.",
      answers: [
        "The parcel will arrive on Monday.",
        "The parcel is going to arrive on Monday.",
        "The parcel is arriving on Monday.",
        "The parcel arrives on Monday."
      ],
      why: "After \"will\" there is no \"to\": will arrive."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Asha flying to Dubai on Monday.",
      answers: [
        "Asha is flying to Dubai on Monday.",
        "Asha flies to Dubai on Monday.",
        "Asha will be flying to Dubai on Monday.",
        "Asha is going to fly to Dubai on Monday."
      ],
      why: "The -ing word cannot stand alone. Asha is \"she\", so add \"is\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "We are ___ my in-laws for lunch on Sunday. They are expecting us. (meet)",
      answers: [
        "meeting",
        "going to meet"
      ],
      why: "It is fixed with other people: are meeting. \"Are going to meet\" is also right."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "The shops ___ at eight tonight, so go now. (close)",
      answers: [
        "close",
        "will close",
        "are closing"
      ],
      why: "A fixed time for everyone takes the present: close. \"Shops\" is \"they\", so there is no -s."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "What time the pharmacy opens tomorrow?",
      answers: [
        "What time does the pharmacy open tomorrow?",
        "What time will the pharmacy open tomorrow?",
        "What time is the pharmacy opening tomorrow?"
      ],
      why: "A question needs \"does\" before the pharmacy. Then the verb has no -s."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "She won't going to forgive him.",
      answers: [
        "She isn't going to forgive him.",
        "She won't forgive him.",
        "She's not going to forgive him."
      ],
      why: "Use \"won't\" or \"isn't going to\", never both."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Don't worry. It ___ take long. Two minutes! (will, not)",
      answers: [
        "won't",
        "will not",
        "'ll not"
      ],
      why: "Will + not = won't, for every person."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "What you are going to cook tonight?",
      answers: [
        "What are you going to cook tonight?"
      ],
      why: "\"Are\" comes before \"you\", also after \"what\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "\"Will you be at the wedding?\" \"Yes, I ___.\"",
      answers: [
        "will"
      ],
      why: "A \"will\" question gets a \"will\" answer, in the full form: Yes, I will."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "I have a class at six tomorrow, so I will ___ to get up at five. (must or have?)",
      answers: [
        "have"
      ],
      why: "\"Must\" cannot follow \"will\". Say \"will have to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "My leg is broken, so I won't be ___ to dance at your wedding. (can)",
      answers: [
        "able"
      ],
      why: "\"Can\" becomes \"be able to\" after \"won't\"."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Talk about your next weekend. Give one thing that is fixed, one plan you have made, and one time from a timetable. End with a promise to someone in your family.",
      secs: 60,
      checklist: [
        "The fixed thing with am, is or are + -ing and a time",
        "\"Going to\" for your plan, and the present for the timetable",
        "\"I'll\" for the promise, and no \"will\" after \"when\" or \"if\""
      ],
      model: "On Saturday morning I'm taking my father to the eye doctor at ten. After that, I'm going to clean the balcony and plant some tomatoes. In the evening we're having dinner with my cousins. On Sunday there's a cricket match, and it starts at two, so I'm going to watch it with my son. I've promised my wife that I'll cook lunch that day. If it rains, we'll eat inside. I won't open my laptop until Monday."
    },
    {
      kind: "write",
      ask: "Write a message to your team about tomorrow, in four sentences. You have a fixed appointment, so you will be away for part of the day. Say when, what you are going to finish before it, and what you will do if something urgent comes up.",
      min: 4,
      checklist: [
        "The appointment with am + -ing and a time",
        "\"going to\" for the plan, and \"I'll\" for the promise",
        "The present after \"if\" or \"when\""
      ],
      model: "Hi team, I'm seeing the dentist tomorrow at three, so I'll be offline from half past two. I'm going to finish the release notes before I leave. If anything urgent comes up, call me and I'll pick up. I'll be back online by five."
    }
  ],
  probe: [
    6,
    11,
    21
  ],
  see: [
    "t:time-clauses",
    "t:if",
    "t:future-more",
    "t:was-going-to",
    "t:requests",
    "t:present",
    "t:doing",
    "u:sp-estimate",
    "u:wr-meeting"
  ]
};
