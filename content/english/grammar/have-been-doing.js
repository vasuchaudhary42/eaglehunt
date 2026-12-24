// Grammar topic "have-been-doing". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "have-been-doing",
  name: "Present perfect continuous tense",
  title: "I have been working",
  level: "core",
  needs: [
    "doing",
    "have-done"
  ],
  hook: "To say how long something has been going on, use have been or has been + -ing: I have been waiting for an hour. Not: I am waiting since.",
  use: "For an action that began in the past and is still going on, or has just stopped. It answers the question \"How long?\"",
  glance: {
    cols: [
      "You want to",
      "I, you, we, they",
      "he, she, it"
    ],
    rows: [
      [
        "Say it",
        "I'*ve been* wait*ing*.",
        "He'*s been* wait*ing*."
      ],
      [
        "Say no",
        "I *haven't been* waiting.",
        "He *hasn't been* waiting."
      ],
      [
        "Ask",
        "*Have* you *been* waiting?",
        "*Has* he *been* waiting?"
      ],
      [
        "Answer",
        "Yes, I *have*. No, I *haven't*.",
        "Yes, he *has*. No, he *hasn't*."
      ],
      [
        "Say how long",
        "*for* two hours",
        "*since* ten o'clock"
      ]
    ]
  },
  steps: [
    {
      name: "When do I use this tense?",
      say: [
        "Use it for an action that began in the past and comes up to now. Most of the time, you say how long."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "How long: it is still going on",
              "She'*s been sleeping* for ten hours."
            ],
            [
              "It has just stopped, and you see the result",
              "Your shoes are muddy. *Have* you *been playing* outside?"
            ],
            [
              "Again and again, up to now",
              "This tap *has been leaking* all week."
            ],
            [
              "What is new with you these days",
              "I'*ve been going* for walks lately."
            ]
          ],
          note: "Words that often come with it: for, since, all day, all week, how long, lately, recently."
        }
      ],
      not: {
        wrong: "My tooth is hurting since Sunday.",
        right: "My tooth has been hurting since Sunday."
      },
      try: [
        {
          q: "\"It has been snowing for three days.\" When did the snow start?",
          options: [
            "Just now",
            "Three days ago",
            "It will start in three days"
          ],
          answer: 1,
          why: "\"For three days\" goes from the start, three days ago, up to now."
        },
        {
          q: "Your friend is out of breath. What does she say?",
          options: [
            "I've been running.",
            "I run."
          ],
          answer: 0,
          why: "She has just stopped, and you can see the result now. \"I run\" is only a habit."
        },
        {
          q: "\"What have you been doing lately?\" What does your friend want to know?",
          options: [
            "What you are doing at this second",
            "What you do for a living",
            "Your news from the last days or weeks"
          ],
          answer: 2,
          why: "\"Lately\" means in the time just before now, up to today."
        }
      ]
    },
    {
      name: "have been or has been?",
      say: [
        "You need three parts: *have* or *has*, then *been*, then the verb with *-ing*. \"Been\" never changes. In speech, use the short form."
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
              "*have been* cooking",
              "I'*ve been* cooking."
            ],
            [
              "You",
              "*have been* cooking",
              "You'*ve been* cooking."
            ],
            [
              "We",
              "*have been* cooking",
              "We'*ve been* cooking."
            ],
            [
              "They",
              "*have been* cooking",
              "They'*ve been* cooking."
            ],
            [
              "He",
              "*has been* cooking",
              "He'*s been* cooking."
            ],
            [
              "She",
              "*has been* cooking",
              "She'*s been* cooking."
            ],
            [
              "It",
              "*has been* raining",
              "It'*s been* raining."
            ]
          ],
          note: "A name or a thing? My brother = he. The baby, the phone = it. My parents = they."
        }
      ],
      not: {
        wrong: "My son has been play all evening.",
        right: "My son has been playing all evening."
      },
      to: [
        "doing"
      ],
      try: [
        {
          q: "The baby ___ been crying all night.",
          options: [
            "have",
            "has",
            "is"
          ],
          answer: 1,
          why: "One baby is \"it\", \"he\" or \"she\", so use \"has\"."
        },
        {
          q: "My parents have ___ looking for a flat.",
          options: [
            "been",
            "being",
            "be"
          ],
          answer: 0,
          why: "After \"have\", the word is always \"been\"."
        },
        {
          q: "We've been ___ the house all day.",
          options: [
            "clean",
            "cleaned",
            "cleaning"
          ],
          answer: 2,
          why: "You are the people who clean, so after \"been\" add -ing."
        }
      ]
    },
    {
      name: "for or since?",
      say: [
        "Use *for* with how long. Use *since* with when it began. With *all day* or *all week*, use neither word."
      ],
      tables: [
        {
          cols: [
            "for + how long",
            "since + when it began"
          ],
          rows: [
            [
              "*for* ten minutes",
              "*since* half past two"
            ],
            [
              "*for* two weeks",
              "*since* the first of May"
            ],
            [
              "*for* six months",
              "*since* last summer"
            ],
            [
              "*for* years",
              "*since* I was a child"
            ]
          ],
          note: "Can you count it? Use \"for\". Is it a point on the clock or the calendar? Use \"since\"."
        },
        {
          title: "Two small traps",
          cols: [
            "Do not say",
            "Say"
          ],
          rows: [
            [
              "from morning",
              "*since* this morning"
            ],
            [
              "since long, since a long time",
              "*for* a long time"
            ]
          ]
        }
      ],
      not: {
        wrong: "He has been driving since five hours.",
        right: "He has been driving for five hours."
      },
      try: [
        {
          q: "They've been building that road ___ 2023.",
          options: [
            "for",
            "since"
          ],
          answer: 1,
          why: "2023 is when it began: since."
        },
        {
          q: "I've been feeling dizzy ___ three days.",
          options: [
            "for",
            "since",
            "from"
          ],
          answer: 0,
          why: "You can count three days: for."
        },
        {
          q: "We've been standing in this line ___.",
          options: [
            "since all morning",
            "from morning",
            "all morning"
          ],
          answer: 2,
          why: "\"All morning\" needs no \"for\" and no \"since\"."
        }
      ]
    },
    {
      name: "How do I say no? haven't been or hasn't been",
      say: [
        "Put *not* after have or has. Then *been* and the *-ing* word stay together. It often means less than usual, or not in these last days."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Use",
            "Example"
          ],
          rows: [
            [
              "I, you, we, they",
              "*haven't been* + -ing",
              "I *haven't been* sleeping well."
            ],
            [
              "he, she, it",
              "*hasn't been* + -ing",
              "The fan *hasn't been* working properly."
            ]
          ],
          note: "For a zero, use the third form: \"I haven't slept for two days\" means no sleep at all."
        }
      ],
      not: {
        wrong: "She isn't been eating well.",
        right: "She hasn't been eating well."
      },
      try: [
        {
          q: "My phone ___ since it fell.",
          options: [
            "hasn't been charging",
            "haven't been charging",
            "isn't been charging"
          ],
          answer: 0,
          why: "My phone is \"it\", so use \"hasn't\". Before \"been\", use have or has, never is."
        },
        {
          q: "I ___ to the gym lately.",
          options: [
            "haven't going",
            "haven't been going"
          ],
          answer: 1,
          why: "Keep all the parts: haven't, then been, then going."
        },
        {
          q: "\"He hasn't been studying much.\" What does it mean?",
          options: [
            "He never studies.",
            "He studied a lot this week.",
            "These days he studies only a little."
          ],
          answer: 2,
          why: "It is about the last days or weeks, and \"not much\" means a little."
        }
      ]
    },
    {
      name: "How do I ask how long?",
      say: [
        "Move *have* or *has* before the person. \"Been\" stays after the person. With *How long*, *What* or *Why*, put that word first."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "have, has",
            "Who",
            "been + -ing"
          ],
          rows: [
            [
              "(none)",
              "*Have*",
              "you",
              "*been crying*?"
            ],
            [
              "How long",
              "*have*",
              "you",
              "*been waiting*?"
            ],
            [
              "How long",
              "*has*",
              "it",
              "*been raining*?"
            ],
            [
              "What",
              "*have*",
              "you",
              "*been doing*?"
            ],
            [
              "Why",
              "*has*",
              "he",
              "*been calling*?"
            ]
          ],
          note: "Short answers: Yes, I have. No, I haven't."
        },
        {
          title: "How to answer \"How long?\"",
          cols: [
            "Answer",
            "Use"
          ],
          rows: [
            [
              "For an hour. For two years.",
              "a length of time"
            ],
            [
              "Since nine. Since Diwali.",
              "when it began"
            ]
          ]
        }
      ],
      not: {
        wrong: "Since when you are waiting?",
        right: "How long have you been waiting?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "How long you have been coughing?",
            "How long have you been coughing?",
            "How long are you coughing?"
          ],
          answer: 1,
          why: "The question word, then \"have\", then \"you\". \"Are you\" cannot ask about the time up to now."
        },
        {
          q: "What ___ all day?",
          options: [
            "have the kids been doing",
            "the kids have been doing"
          ],
          answer: 0,
          why: "\"Have\" comes before the person, also after \"what\"."
        },
        {
          q: "\"Has your knee been hurting?\" \"Yes, it ___.\"",
          options: [
            "is",
            "'s",
            "has"
          ],
          answer: 2,
          why: "A \"has\" question gets a \"has\" answer, and after \"Yes\" we use the full word."
        }
      ]
    },
    {
      name: "I am doing, or I have been doing?",
      say: [
        "*I am doing* is only about now. If you say how long, up to now, change it to *I have been doing*. If the action is over and you say when, use *I was doing*."
      ],
      tables: [
        {
          cols: [
            "When",
            "Say"
          ],
          rows: [
            [
              "Only now",
              "I'*m looking* for my glasses."
            ],
            [
              "Up to now, with how long",
              "I'*ve been looking* for my glasses for an hour."
            ],
            [
              "Only now",
              "He'*s playing* chess."
            ],
            [
              "Up to now, with how long",
              "He'*s been playing* chess since lunch."
            ],
            [
              "Over, with a past time",
              "He *was playing* chess at four."
            ]
          ],
          note: "With \"since\", do not use am, is or are + -ing. \"How long are you staying?\" is a right question, but it asks about the whole visit, up to the day you leave."
        }
      ],
      not: {
        wrong: "We are living here since ten years.",
        right: "We have been living here for ten years."
      },
      to: [
        "doing",
        "past-doing"
      ],
      try: [
        {
          q: "Shh, the baby ___.",
          options: [
            "is sleeping",
            "sleeps"
          ],
          answer: 0,
          why: "You speak only about now, with no \"how long\": is sleeping."
        },
        {
          q: "He ___ on the phone since six.",
          options: [
            "is talking",
            "has been talking",
            "talks"
          ],
          answer: 1,
          why: "\"Since six\" goes from six up to now: has been talking."
        },
        {
          q: "I ___ TV at nine last night.",
          options: [
            "'ve been watching",
            "was watching"
          ],
          answer: 1,
          why: "\"At nine last night\" is over, so use \"was\" with -ing."
        }
      ]
    },
    {
      name: "I have done, or I have been doing?",
      say: [
        "*How long?* Use have been + -ing. *How many*, or is it finished? Use have + the third form."
      ],
      tables: [
        {
          cols: [
            "How long: maybe not finished",
            "How many, or finished"
          ],
          rows: [
            [
              "I'*ve been making* laddoos all morning.",
              "I'*ve made* forty laddoos."
            ],
            [
              "She'*s been reading* that book.",
              "She'*s read* that book. She liked it."
            ],
            [
              "They'*ve been painting* the gate.",
              "They'*ve painted* the gate. It looks new."
            ],
            [
              "He'*s been calling* since noon.",
              "He'*s called* six times."
            ]
          ],
          note: "With live, work, study and teach, both are right and mean the same: \"I've lived here for a year\", \"I've been living here for a year\"."
        }
      ],
      not: {
        wrong: "I have been drinking three cups of tea today.",
        right: "I have drunk three cups of tea today."
      },
      to: [
        "have-done"
      ],
      try: [
        {
          q: "I've ___ five shirts so far. Two are left.",
          options: [
            "ironed",
            "been ironing"
          ],
          answer: 0,
          why: "\"Five\" tells how many, so use the third form: ironed."
        },
        {
          q: "\"Mum's been cooking.\" Is the food ready?",
          options: [
            "Yes, it is ready.",
            "Maybe not."
          ],
          answer: 1,
          why: "This form shows the action, not the end of it. If the food is ready, say \"Mum's cooked\"."
        },
        {
          q: "You're covered in dust! What ___?",
          options: [
            "do you do",
            "have you been doing"
          ],
          answer: 1,
          why: "You see the result of an action that has just stopped, and you ask about the action."
        }
      ]
    },
    {
      name: "Which verbs do not take -ing here?",
      say: [
        "Some verbs do not name an action: know, want, need, like, be, and have for what you own. With them, use *have* + the third form, also with \"for\" and \"since\"."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Say"
          ],
          rows: [
            [
              "know",
              "I'*ve known* her for years."
            ],
            [
              "be",
              "He'*s been* ill since Friday."
            ],
            [
              "have (own)",
              "We'*ve had* this car since 2018."
            ],
            [
              "want",
              "She'*s wanted* a bicycle for a long time."
            ],
            [
              "like",
              "I'*ve liked* mangoes since I was small."
            ]
          ],
          note: "Two exceptions. \"Have\" for an activity: We've been having dinner on the roof this week. \"Want\" in friendly speech: I've been wanting to meet you."
        }
      ],
      not: {
        wrong: "I have been knowing him since school.",
        right: "I have known him since school."
      },
      try: [
        {
          q: "We ___ neighbours for twelve years.",
          options: [
            "have been being",
            "are",
            "have been"
          ],
          answer: 2,
          why: "\"Be\" takes no -ing here. \"For twelve years\" comes up to now, so: have been."
        },
        {
          q: "My uncle ___ that shop since 1998.",
          options: [
            "has had",
            "has been having",
            "is having"
          ],
          answer: 0,
          why: "He owns the shop, so \"have\" takes no -ing: has had."
        },
        {
          q: "I ___ to learn the guitar for years.",
          options: [
            "am wanting",
            "'ve wanted"
          ],
          answer: 1,
          why: "\"For years\" comes up to now, so \"am\" is not enough: have wanted."
        }
      ]
    },
    {
      name: "been doing, or been done?",
      say: [
        "After *been*, the -ing word is for the person who acts. After *been*, the third form means that someone did it to the person or thing. If you did it, and it is finished, leave out \"been\"."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "I did it. It is finished.",
              "I *have washed* the car."
            ],
            [
              "I started. Maybe I am still at it.",
              "I *have been washing* the car."
            ],
            [
              "Someone did it to the car.",
              "The car *has been washed*."
            ]
          ]
        }
      ],
      not: {
        wrong: "I have been finished my lunch.",
        right: "I have finished my lunch."
      },
      to: [
        "passive"
      ],
      try: [
        {
          q: "I ___ the rent. Here is the receipt.",
          options: [
            "have been paid",
            "have paid"
          ],
          answer: 1,
          why: "You did it, and it is finished: no \"been\". \"I have been paid\" means that someone gave you money."
        },
        {
          q: "The rent ___.",
          options: [
            "has been paid",
            "has been paying",
            "has paid"
          ],
          answer: 0,
          why: "The rent does not pay. Someone paid it: has been paid."
        },
        {
          q: "My brother ___ his bike all afternoon.",
          options: [
            "has been repaired",
            "has been repairing"
          ],
          answer: 1,
          why: "He is the person who repairs, and \"all afternoon\" says how long: has been repairing."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Who's been eating my chocolates?",
        "It's been raining all day.",
        "I've been looking for you.",
        "The fridge has been making a strange noise."
      ]
    },
    {
      name: "With friends and family",
      ex: [
        "What have you been doing lately?",
        "How have you been sleeping?",
        "We've been thinking about a holiday.",
        "I've been meaning to call you."
      ]
    },
    {
      name: "At the doctor and out",
      ex: [
        "I've been coughing for a week.",
        "My back has been hurting since Monday.",
        "How long have you been waiting?",
        "We've been standing here for an hour."
      ]
    },
    {
      name: "At work",
      ex: [
        "I've been working here since March.",
        "She's been talking to the client all morning.",
        "I haven't been getting your emails.",
        "How long have you been leading the team?"
      ]
    }
  ],
  talk: {
    title: "A short talk: at the doctor",
    lines: [
      [
        "Dr Menon",
        "Come in, Suresh. How long *have* you *been feeling* ill?"
      ],
      [
        "Suresh",
        "Since Tuesday. I'*ve been coughing* all night."
      ],
      [
        "Dr Menon",
        "*Have* you *been taking* anything for it?"
      ],
      [
        "Suresh",
        "Yes, I *have*. I'*ve been drinking* ginger tea, and I'*ve taken* two tablets."
      ],
      [
        "Dr Menon",
        "*Have* you *been sleeping* well?"
      ],
      [
        "Suresh",
        "No, I *haven't*. My wife *hasn't been sleeping* well either!"
      ],
      [
        "Dr Menon",
        "How long *have* you *had* this fever?"
      ],
      [
        "Suresh",
        "Only since this morning."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "How long you have been doing something",
        r: "An action that started earlier and is still going on. It answers \"How long?\".",
        ex: [
          "I have been working here since 2021.",
          "She has been testing for three hours.",
          "How long have you been using this tool?"
        ]
      },
      {
        name: "A task you are in the middle of",
        r: "It shows the activity, not the result. The task may not be finished.",
        ex: [
          "I have been reading the design document.",
          "We have been testing the build."
        ]
      },
      {
        name: "Why things look the way they do now",
        r: "A recent activity whose result you can see now. The activity may have just stopped.",
        ex: [
          "\"You look tired.\" \"I have been debugging all night.\"",
          "Sorry about the noise. We have been moving desks.",
          "The disk is full because the job has been writing logs all week."
        ]
      },
      {
        name: "Something that keeps happening",
        r: "Again and again up to now, when you give no count.",
        ex: [
          "We have been getting this error all week.",
          "The client has been asking for the report."
        ]
      },
      {
        name: "Catching up on someone's news",
        r: "It goes well with lately, recently and these days, and it starts friendly questions.",
        ex: [
          "What have you been working on?",
          "\"How have you been?\" \"Busy. We have been preparing for the audit.\"",
          "I have been working late recently."
        ]
      },
      {
        name: "Bringing up something a little late",
        r: "\"I have been meaning to\" is a polite way to do it.",
        ex: [
          "I've been meaning to ask you about the on-call rota.",
          "I've been meaning to reply. Sorry for the delay."
        ]
      }
    ],
    words: "for, since, all day, all morning, all week, how long, lately, recently.",
    no: [
      {
        name: "A count, or a finished result",
        ex: "I have written ten emails. The job has failed three times this week.",
        t: "have-done"
      },
      {
        name: "A state: know, want, need, have, be",
        ex: "I have known him for years.",
        t: "have-done"
      },
      {
        name: "Now only, with no \"how long\"",
        ex: "I am working on the report.",
        t: "doing"
      },
      {
        name: "A finished time",
        ex: "I was working on it yesterday.",
        t: "past-doing"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "Now only",
        say: "I am working on the report.",
        note: "The present continuous shows what is going on now. It cannot say since when, or for how long.",
        marks: [
          {
            k: "span",
            from: -1,
            to: 1,
            label: "going on now"
          }
        ]
      },
      {
        tab: "since",
        say: "I have been working on the report since nine.",
        note: "From a starting point until now, and still going on: have been + -ing. Many say \"I am working since nine\".",
        marks: [
          {
            k: "span",
            from: -3,
            to: 0
          },
          {
            k: "point",
            at: -3,
            label: "since nine"
          }
        ]
      },
      {
        tab: "for",
        say: "I have been working on the report for three hours.",
        note: "\"for\" takes the length, and \"since\" takes the starting point. Never \"since three hours\".",
        marks: [
          {
            k: "span",
            from: -3,
            to: 0,
            label: "for three hours"
          }
        ]
      },
      {
        tab: "Just stopped",
        say: "I have been debugging all night.",
        note: "The activity may have just stopped, but its result shows now: I am tired.",
        marks: [
          {
            k: "span",
            from: -4,
            to: -1,
            label: "all night"
          },
          {
            k: "link",
            from: -1,
            to: 0
          }
        ]
      },
      {
        tab: "A count",
        say: "I have written ten emails.",
        note: "A count or a finished result takes have + the third form. Not \"I have been writing ten emails\".",
        marks: [
          {
            k: "many",
            from: -3,
            to: 0,
            label: "ten emails, done"
          }
        ]
      }
    ]
  },
  form: [
    [
      "I, you, we, they",
      "have been + -ing",
      "I have been working here since 2021. (I've been)"
    ],
    [
      "he, she, it, one person or thing",
      "has been + -ing",
      "Asha has been leading the team for a year. (Asha's been)"
    ],
    [
      "not",
      "haven't / hasn't been + -ing",
      "I haven't been sleeping well lately."
    ],
    [
      "question",
      "have / has + person + been + -ing",
      "Have you been waiting long?"
    ],
    [
      "how long",
      "How long + have / has + person + been + -ing",
      "How long have you been using this tool?"
    ],
    [
      "short answer",
      "Yes, I have. / No, I haven't.",
      "\"Have you been waiting long?\" \"No, I haven't.\""
    ],
    [
      "for",
      "for + a length of time",
      "for two hours, for three years, for a while"
    ],
    [
      "since",
      "since + the starting point",
      "since Monday, since 2021, since this morning"
    ],
    [
      "know, want, need, have (own), be",
      "have / has + third form, no -ing",
      "I have known him for years. I have been here since nine."
    ]
  ],
  rules: [
    {
      r: "For \"not ... for\" or \"not ... since\", English usually prefers have + the third form: the action did not happen at all in that time.",
      ex: [
        "I haven't deployed for two weeks.",
        "We haven't spoken since the review."
      ],
      more: true
    },
    {
      r: "\"I've been meaning to\" is a polite way to bring up something a little late. It says that you had it in your mind for some time.",
      ex: [
        "I've been meaning to ask you about the rent.",
        "I've been meaning to visit Nani. Shall we go on Sunday?"
      ],
      more: true
    },
    {
      r: "With \"always\", use have + the third form for something true all your life. \"Live\" and \"work\" follow this too.",
      ex: [
        "I've always lived near the sea.",
        "She has always worked with children."
      ],
      more: true
    },
    {
      r: "\"I've been trying to\" says that you tried many times and it did not work yet.",
      ex: [
        "I've been trying to call the bank since ten.",
        "He's been trying to stop smoking."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "Say \"I've been\" as two quick, weak beats: \"been\" is \"bin\". Put the stress on the -ing verb and on the time.",
      ex: [
        "I've been WAITING since NINE.",
        "We've been TESTING all DAY."
      ]
    },
    {
      r: "After a name, \"has been\" shrinks to \"'s been\": the s joins the name.",
      ex: [
        "Asha's been leading the team. (AH-shuhz bin LEE-ding)",
        "It's been raining all day."
      ]
    },
    {
      r: "In \"How long have you been\", the word \"have\" is weak: \"uhv\". The stress falls on \"long\" and on the -ing verb.",
      ex: [
        "How LONG have you been WAITING? (how LONG-uhv yoo bin WAY-ting)"
      ]
    },
    {
      r: "\"haven't\" and \"hasn't\" stay strong, so the listener hears the \"not\".",
      ex: [
        "I HAVEN'T been sleeping well.",
        "He HASN'T been replying to emails."
      ]
    }
  ],
  traps: [
    {
      wrong: "I am living in Pune since 2019.",
      right: "I have been living in Pune since 2019.",
      note: "\"Since 2019\" goes from the past up to now, so \"am\" is not enough. \"I have lived in Pune since 2019\" is also right. (Step 6)",
      habit: true
    },
    {
      wrong: "We have been waiting since two hours.",
      right: "We have been waiting for two hours.",
      note: "You can count two hours, so say \"for\". Say \"since\" with a time: since two o'clock. (Step 3)",
      habit: true
    },
    {
      wrong: "I am waiting from morning.",
      right: "I have been waiting since this morning.",
      note: "\"From\" needs an end: from nine to five. A wait up to now takes \"since\". (Step 3)",
      habit: true
    },
    {
      wrong: "How long you are standing here?",
      right: "How long have you been standing here?",
      note: "\"How long\" up to now needs \"have\", and \"have\" comes before \"you\". (Step 5)",
      habit: true
    },
    {
      wrong: "I have been knowing Vikram since college.",
      right: "I have known Vikram since college.",
      note: "\"Know\" takes no -ing: have known. (Step 8)",
      habit: true
    },
    {
      wrong: "I have been completed the form.",
      right: "I have completed the form.",
      note: "You did it, so leave out \"been\". \"The form has been completed\" is right. (Step 9)",
      habit: true
    },
    {
      wrong: "I have been calling him five times.",
      right: "I have called him five times.",
      note: "\"Five times\" is how many, so use the third form: called. (Step 7)"
    },
    {
      wrong: "I have been watching cricket yesterday.",
      right: "I was watching cricket yesterday.",
      note: "\"Yesterday\" is over, so use \"was\". \"Since yesterday\" is right with \"have been\". (Step 6)"
    },
    {
      wrong: "She has been learn Kannada for a year.",
      right: "She has been learning Kannada for a year.",
      note: "After \"has been\", the verb needs -ing. (Step 2)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "I ___ for the cab for twenty minutes. Where is it?",
      options: [
        "have been waiting",
        "am waiting",
        "wait"
      ],
      answer: 0,
      why: "The waiting began twenty minutes ago and is still going on: have been waiting. \"Am waiting\" cannot say how long."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Rohan ___ been looking for a flat since Monday. (have)",
      answers: [
        "has",
        "'s"
      ],
      why: "Rohan is \"he\", so \"have\" becomes \"has\": has been looking."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "We have been using the same phone number ___ three years.",
      options: [
        "since",
        "for",
        "from"
      ],
      answer: 1,
      why: "You can count three years, so: for. \"Since\" takes the time when it began: since 2022."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "She is cooking since this morning.",
      answers: [
        "She has been cooking since this morning.",
        "She has been cooking since morning.",
        "She has been cooking since the morning.",
        "She has been cooking all morning."
      ],
      why: "\"Is cooking\" cannot say how long. From this morning up to now takes \"has been cooking\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "how",
        "long",
        "has",
        "Farhan",
        "been",
        "living",
        "in",
        "Mumbai"
      ],
      end: "?",
      answers: [
        "How long has Farhan been living in Mumbai?"
      ],
      why: "\"How long\" comes first, then \"has\", then the person, then \"been\" and the -ing form.",
      step: 5
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "It has been ___ all day, so the roads are full of water. (rain)",
      answers: [
        "raining"
      ],
      why: "After \"has been\" comes the -ing word. You can see the result now: water on the roads."
    },
    {
      t: "place",
      stage: 2,
      step: 2,
      words: [
        "Anita",
        "has",
        "sleeping",
        "badly",
        "all",
        "week."
      ],
      gap: 2,
      word: "been",
      options: [
        "been",
        "be",
        "being"
      ],
      why: "Between \"has\" and the -ing word comes \"been\": has been sleeping."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I have been knowing Priya for ten years.",
      answers: [
        "I have known Priya for ten years."
      ],
      why: "\"Know\" takes no -ing. Use have + the third form: known."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "I ___ twelve rotis so far. Is that enough?",
      options: [
        "have made",
        "have been making",
        "am making"
      ],
      answer: 0,
      why: "\"Twelve\" says how many, so use have + the third form: have made."
    },
    {
      t: "choose",
      stage: 3,
      step: 7,
      q: "\"Your hands are orange!\" \"Yes, I ___ carrots all morning, and I ___ only two of the five bags.\"",
      options: [
        "have been peeling / have finished",
        "have peeled / have been finishing",
        "am peeling / finish",
        "have been peeling / have been finishing"
      ],
      answer: 0,
      why: "\"All morning\" says how long: have been peeling. \"Two of the five\" says how many: have finished."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "How long you are learning to drive?",
      answers: [
        "How long have you been learning to drive?"
      ],
      why: "\"How long\" up to now takes \"have been learning\". In a question, \"have\" comes before \"you\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "I am having this phone since 2022, and it is switching off since last week.",
      answers: [
        "I have had this phone since 2022, and it has been switching off since last week."
      ],
      why: "\"Have\" for what you own takes no -ing: have had. An action again and again up to now takes \"has been switching off\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"Rohan has been painting the kitchen.\" Is the kitchen finished?",
      options: [
        "Yes, it is finished",
        "We do not know: maybe not",
        "No, he has not started"
      ],
      answer: 1,
      why: "\"Has been painting\" shows the action, not the end. For a finished kitchen, say \"Rohan has painted the kitchen\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "Asha: \"I've been reading that novel.\" Farhan: \"I've read that novel.\" Who knows how it ends?",
      options: [
        "Asha, for certain",
        "Farhan, for certain",
        "Neither of them"
      ],
      answer: 1,
      why: "\"Have read\" means the whole book is done. \"Have been reading\" means that Asha may still be in the middle."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Your eyes are red.\" \"I've been cutting onions.\" Is the speaker cutting onions at this second?",
      options: [
        "Yes, for certain",
        "Maybe not, but we see the result now",
        "No, it was long ago"
      ],
      answer: 1,
      why: "This tense also fits an action that has just stopped, when you can still see its result: red eyes."
    },
    {
      t: "match",
      stage: 1,
      step: 7,
      left: [
        "How long have you been cooking?",
        "How many dishes have you cooked?",
        "What have you been cooking?",
        "Have you finished cooking?"
      ],
      right: [
        "Since nine this morning.",
        "About five so far.",
        "Rice and curry, mostly.",
        "Not yet. Two are left."
      ],
      why: "\"How long\" asks about the time up to now, so it takes -ing. \"How many\" and \"Have you finished\" ask what is done."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "Asha: \"I have lived here for four years.\" Rohan: \"I have been living here for four years.\" What is the difference?",
      options: [
        "Asha is still here, but Rohan has left",
        "Rohan is still here, but Asha has left",
        "None: with \"live\", both mean the same"
      ],
      answer: 2,
      why: "With live, work, study and teach, the two forms mean the same with \"for\" and \"since\". Both people are still here."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "How long ___ you been learning the piano?",
      answers: [
        "have"
      ],
      why: "\"How long\" up to now takes have: How long have you been learning."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "I ___ this watch for three years. It was a gift. (have)",
      answers: [
        "have had",
        "'ve had"
      ],
      why: "\"Have\" for what you own takes no -ing. Three years up to now: have had."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "We have been looking for a flat from last Monday.",
      answers: [
        "We have been looking for a flat since last Monday.",
        "Since last Monday we have been looking for a flat.",
        "We have been looking for a flat since Monday."
      ],
      why: "Last Monday is when it began, and it is still going on, so use \"since\", not \"from\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I have been locked the back door.",
      answers: [
        "I have locked the back door.",
        "The back door has been locked.",
        "I locked the back door."
      ],
      why: "You did it, so leave out \"been\": have locked. \"Has been locked\" is right only when the door comes first."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "The lift ___ between floors all week, and nobody knows why.",
      options: [
        "is stopping",
        "has been stopping",
        "stops"
      ],
      answer: 1,
      why: "\"All week\" comes up to now, and it happens again and again. So: has been stopping."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "he",
        "hasn't",
        "been",
        "sleeping",
        "well",
        "this",
        "week"
      ],
      answers: [
        "He hasn't been sleeping well this week."
      ],
      why: "\"Hasn't\" comes first, then \"been\" and the -ing word stay together.",
      also: [
        "This week he hasn't been sleeping well."
      ]
    },
    {
      t: "dictate",
      stage: 3,
      say: "How long have you been working on this?",
      why: "\"have\" is weak here and \"been\" is \"bin\", so they are easy to miss. The question needs both.",
      step: 5
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "She's been learning to swim since March.",
      answers: [
        "She has been learning to swim since March."
      ],
      why: "Before \"been\", the short 's is always \"has\": she has been learning."
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "I've been reading this book.",
      why: "How long takes \"have been\" + -ing. How many takes have + the third form. \"Read\" is spelled the same in the third form, but it sounds like \"red\".",
      steps: [
        {
          add: "since Monday",
          answers: [
            "I've been reading this book since Monday.",
            "Since Monday I've been reading this book."
          ],
          bad: [
            "I've been reading this book from Monday.",
            "I am reading this book since Monday."
          ]
        },
        {
          add: "and I've finished four chapters",
          answers: [
            "I've been reading this book since Monday, and I've finished four chapters."
          ],
          bad: [
            "I've been reading this book since Monday, and I've been finishing four chapters."
          ]
        },
        {
          add: "so far",
          answers: [
            "I've been reading this book since Monday, and I've finished four chapters so far.",
            "I've been reading this book since Monday, and so far I've finished four chapters."
          ],
          bad: [
            "I've been reading this book since Monday, and I've finished four chapters yet."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Chat. A colleague asks: \"Any news on your access request?\" You asked on Monday and nobody has answered. Tell them how long you have been waiting.",
      plain: "I am waiting since Monday. Nobody replied.",
      answers: [
        "I've been waiting since Monday, and nobody has replied yet.",
        "I've been waiting since Monday, but nobody has replied.",
        "No, I've been waiting since Monday and I haven't had a reply.",
        "I've been waiting since Monday. Nobody has replied yet."
      ],
      need: [
        {
          label: "A wait that is still going on: \"I have been waiting\"",
          any: [
            "have been waiting",
            "have been chasing",
            "have been following up",
            "have been asking",
            "have waited"
          ]
        },
        {
          label: "Say from when, or how long: \"since Monday\", \"for three days\"",
          any: [
            "since monday",
            "since last monday",
            "since i asked",
            "since i raised",
            "since the start of the week",
            "for three days",
            "for two days",
            "for four days",
            "for a few days",
            "for days",
            "all week"
          ]
        }
      ],
      avoid: [
        {
          label: "Not \"am waiting\" with \"since\" or \"for\": use \"have been waiting\"",
          any: [
            "am waiting since",
            "am waiting from",
            "am waiting for three",
            "am waiting for two",
            "am still waiting since",
            "am waiting for it since",
            "am waiting for a reply since",
            "am waiting for the access since",
            "been waiting from"
          ]
        }
      ],
      bad: [
        "I am waiting since Monday.",
        "I am waiting from Monday, nobody replied.",
        "I have been waiting from Monday.",
        "No news."
      ],
      why: "A wait that started on Monday and still goes on takes \"have been waiting\", with \"since\" for the starting point. \"am waiting\" can only show this moment.",
      step: 6
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Hi Meera, I am working on the report since this morning. I have been finished two sections, and I am knowing the numbers for the third.",
      answers: [
        "Hi Meera, I have been working on the report since this morning. I have finished two sections, and I know the numbers for the third.",
        "Hi Meera, I have been working on the report since morning. I have finished two sections, and I know the numbers for the third.",
        "Hi Meera, I have been working on the report since the morning. I have finished two sections, and I know the numbers for the third.",
        "Hi Meera, I have been working on the report all morning. I have finished two sections, and I know the numbers for the third."
      ],
      why: "From this morning until now: have been working. A count of finished work: have finished, with no \"been\". \"know\" is a state: I know.",
      step: 9
    },
    {
      t: "say",
      stage: 3,
      text: "I've been working here for four years, and I've been leading the team since March.",
      step: 3
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Sorry I'm wet. I've been ___ the garden. (water)",
      answers: [
        "watering"
      ],
      why: "The action has just stopped, and we can see the result. After \"have been\", add -ing."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "My sister has been studying in London ___ last September.",
      answers: [
        "since"
      ],
      why: "Last September is when it began: since."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "You have been watching TV ___ four hours. Switch it off!",
      answers: [
        "for"
      ],
      why: "You can count four hours: for."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "The water isn't been coming since this morning.",
      answers: [
        "The water hasn't been coming since morning.",
        "The water hasn't been coming since this morning.",
        "The water hasn't come since morning.",
        "The water hasn't come since this morning."
      ],
      why: "Before \"been\", use \"has\", not \"is\": hasn't been coming."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I haven't ___ eating much sugar lately.",
      answers: [
        "been"
      ],
      why: "Three parts: haven't, then been, then the -ing word."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "My father ___ been walking much since his operation. (have, not)",
      answers: [
        "hasn't",
        "has not",
        "'s not"
      ],
      why: "My father is \"he\", so use \"hasn't\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "what",
        "have",
        "the",
        "children",
        "been",
        "watching"
      ],
      answers: [
        "What have the children been watching?"
      ],
      why: "The question word, then \"have\", then the people, then \"been\" and the -ing word.",
      end: "?"
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "My cousin is staying with us since Sunday.",
      answers: [
        "My cousin has been staying with us since Sunday.",
        "My cousin has stayed with us since Sunday.",
        "Since Sunday my cousin has been staying with us."
      ],
      why: "\"Is staying\" is only about now. \"Since Sunday\" comes up to now, so: has been staying."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "It ___ raining when I left home this morning, so I took an umbrella. (be)",
      answers: [
        "was"
      ],
      why: "\"When I left home\" is over, so use \"was\", not \"has been\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Kiran has ___ my best friend since 2010. (be)",
      answers: [
        "been"
      ],
      why: "\"Be\" takes no -ing here. Up to now: has been."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "She has been liking cats since she was five, and she has been having one since May.",
      answers: [
        "She has liked cats since she was five, and she has had one since May.",
        "She has loved cats since she was five, and she has had one since May."
      ],
      why: "\"Like\" takes no -ing here: has liked. \"Have\" for what you own takes no -ing: has had."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I have ___ all the plates, so the kitchen is clean. (wash)",
      answers: [
        "washed"
      ],
      why: "You did it, and it is finished: have washed, with no \"been\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "Somebody was here! My bike ___.",
      options: [
        "has been stealing",
        "has been stolen",
        "has stolen"
      ],
      answer: 1,
      why: "The bike did not act. Someone did it to the bike, so: has been stolen."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "An old friend calls after six months and asks: \"What have you been doing?\" Answer aloud. Say two things you have been doing, and for how long. Then say one thing you have finished, with a number.",
      secs: 45,
      checklist: [
        "\"Have been\" + -ing for what is still going on",
        "\"For\" with how long, or \"since\" with when it began",
        "\"Have\" + the third form for how many"
      ],
      model: "I've been learning to cook since January. My wife has been teaching me on Sundays, and I've learned nine dishes so far. I've also been walking in the evenings for about two months, because my doctor asked me to. My parents have been staying with us since Diwali, so the house is full and happy. I haven't been reading much lately, but I've finished two short novels. How about you? How have you been?"
    },
    {
      kind: "write",
      ask: "Write a weekly update in four sentences. Say what your team has been working on, and since when. Add what you have completed, with a number, and one problem that has been coming back.",
      min: 4,
      checklist: [
        "One \"have been\" + -ing with \"since\" or \"for\"",
        "One count with have + the third form: \"we have closed 12 tickets\"",
        "A state verb without -ing: \"we have had\", \"we have known\""
      ],
      model: "This week we have been testing the new checkout flow. We have been running the load tests since Tuesday, and we have completed eight of the ten test plans. We have had one problem since Wednesday: the payment sandbox has been timing out every few hours. The vendor has known about it for two days, and we have raised a ticket with them."
    }
  ],
  probe: [
    4,
    9,
    12
  ],
  see: [
    "t:have-done",
    "t:doing",
    "t:passive",
    "l:state-verbs",
    "u:sp-small-talk",
    "u:sp-weakness",
    "u:sp-project"
  ]
};
