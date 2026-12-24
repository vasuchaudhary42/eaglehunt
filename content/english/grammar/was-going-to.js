// Grammar topic "was-going-to". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "was-going-to",
  name: "Future in the past: was going to, be about to, be supposed to",
  title: "I was going to, I'm about to, I'm supposed to",
  level: "next",
  needs: [
    "future",
    "past"
  ],
  hook: "\"I was going to\": my plan changed. \"I'm about to\": in the next moment. \"I'm supposed to\": the rule or the plan says so.",
  use: "To explain why you did not do something, to say that something starts in a moment, and to say what the rule or the plan is.",
  glance: {
    cols: [
      "What you mean",
      "Say"
    ],
    rows: [
      [
        "I had a plan, and it changed",
        "I *was going to* call you, *but* I fell asleep."
      ],
      [
        "In the next moment",
        "The film *is about to* start."
      ],
      [
        "I was one moment away from it",
        "I *was about to* leave when the phone *rang*."
      ],
      [
        "The rule or the plan says so",
        "We'*re supposed to* wait here."
      ],
      [
        "It is against the rules",
        "You'*re not supposed to* smoke here."
      ],
      [
        "It was planned, but it did not happen",
        "He *was supposed to* come at six."
      ],
      [
        "It is on the timetable",
        "The bus *is due* at ten."
      ]
    ]
  },
  steps: [
    {
      name: "What does \"I was going to\" mean?",
      say: [
        "It means: I had a *plan*, but I did *not* do it, or I have not done it yet. The listener waits for the reason, so go on with *but*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What happened"
          ],
          rows: [
            [
              "I *was going to* bake a cake, *but* we had no eggs.",
              "No cake."
            ],
            [
              "We *were going to* go by car, *but* it broke down.",
              "They did not go by car."
            ],
            [
              "I *was going to* tell you. I forgot.",
              "You did not know."
            ],
            [
              "I'*m going to* tell her tonight.",
              "This plan is still good."
            ]
          ],
          note: "Am, is, are going to: a plan now. Was, were going to: a plan before."
        }
      ],
      not: {
        wrong: "Yesterday I will visit you, but I was ill.",
        right: "I was going to visit you yesterday, but I was ill."
      },
      to: [
        "future"
      ],
      try: [
        {
          q: "\"She was going to buy the red one.\" What do you expect to hear next?",
          options: [
            "and she loves it.",
            "but it was too small."
          ],
          answer: 1,
          why: "\"Was going to\" tells of a plan that changed, so a reason with \"but\" follows."
        },
        {
          q: "You planned to swim today, but the pool is closed. What do you say?",
          options: [
            "I was going to swim today.",
            "I swam today.",
            "I'm going to swim today."
          ],
          answer: 0,
          why: "The plan was there, and it has changed: was going to."
        },
        {
          q: "\"We're going to sell the car.\" Is this plan still good?",
          options: [
            "No, it has changed.",
            "Yes."
          ],
          answer: 1,
          why: "With \"are\", the plan is for now. With \"were\", it was an earlier plan."
        }
      ]
    },
    {
      name: "How do I build it, say no and ask?",
      say: [
        "*was* or *were* + *going to* + the *plain* verb. The past is already in \"was\", so the verb after \"to\" never changes. To ask, put was or were first."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say it",
            "Ask"
          ],
          rows: [
            [
              "I",
              "I *was going to* wait.",
              "*Was* I *going to* wait?"
            ],
            [
              "he, she, it",
              "She *was going to* pay.",
              "*Was* she *going to* pay?"
            ],
            [
              "you, we, they",
              "They *were going to* help.",
              "*Were* they *going to* help?"
            ]
          ]
        },
        {
          title: "No, and question words",
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Say no",
              "I *wasn't going to* buy anything, but it was so cheap."
            ],
            [
              "Ask with a question word",
              "What *were* you *going to* say?"
            ],
            [
              "Answer",
              "Yes, I *was*. No, I *wasn't*."
            ]
          ]
        }
      ],
      not: {
        wrong: "We were going to took the train.",
        right: "We were going to take the train."
      },
      try: [
        {
          q: "He was going to ___ his hair, but he changed his mind.",
          options: [
            "cuts",
            "cutting",
            "cut"
          ],
          answer: 2,
          why: "After \"going to\" the verb is plain: cut."
        },
        {
          q: "My parents ___ stay for a week, but they left early.",
          options: [
            "were going to",
            "was going to",
            "going to"
          ],
          answer: 0,
          why: "\"My parents\" is \"they\", so \"were\". The words \"going to\" cannot stand alone."
        },
        {
          q: "Which question is right?",
          options: [
            "Where you were going to sit?",
            "Where were you going to sit?"
          ],
          answer: 1,
          why: "The question word, then \"were\", then the person."
        }
      ]
    },
    {
      name: "What does \"about to\" mean?",
      say: [
        "*About to* means in the *next moment*. Use am, is or are for now. Use was or were when something happened just before you did it. It takes no clock time."
      ],
      tables: [
        {
          cols: [
            "When",
            "Say"
          ],
          rows: [
            [
              "The next moment from now",
              "Sit down, the plane *is about to* take off."
            ],
            [
              "You, right now",
              "I'*m about to* eat. Can I call you later?"
            ],
            [
              "One moment before, in the past",
              "I *was about to* pay when I saw the price."
            ],
            [
              "Even closer: add just",
              "I *was just about to* ring you!"
            ]
          ],
          note: "With a clock time, say \"The plane takes off at nine\" or \"is going to take off at nine\"."
        }
      ],
      not: {
        wrong: "I am about to going out.",
        right: "I am about to go out."
      },
      try: [
        {
          q: "Quick, get off the road! The lights ___ change.",
          options: [
            "are about to",
            "are supposed",
            "were about"
          ],
          answer: 0,
          why: "It will happen in the next moment: about to."
        },
        {
          q: "The show is ___ at seven tomorrow.",
          options: [
            "about to start",
            "going to start"
          ],
          answer: 1,
          why: "\"About to\" takes no clock time, so use \"going to\"."
        },
        {
          q: "\"I was about to open the door when it opened.\" Did I open it?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "I was one moment away from it, but the door opened first."
        }
      ]
    },
    {
      name: "What does \"supposed to\" mean?",
      say: [
        "It means: the *rule*, the *plan* or somebody else *expects* this. Say am, is or are + *supposed to* + the plain verb. *Not supposed to* means that it is not allowed."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Say the rule",
              "You'*re supposed to* wear a helmet."
            ],
            [
              "Say the plan",
              "She'*s supposed to* meet us at the gate."
            ],
            [
              "Say it is not allowed",
              "You'*re not supposed to* feed the monkeys."
            ],
            [
              "Ask what to do",
              "What *am* I *supposed to* do now?"
            ],
            [
              "Say that it is not working right",
              "This door *is supposed to* lock by itself."
            ]
          ],
          note: "Write \"supposed\", with a d. In speech the d is not heard: \"suh-pohs-tuh\"."
        }
      ],
      not: {
        wrong: "You supposed to keep the receipt.",
        right: "You're supposed to keep the receipt."
      },
      to: [
        "must"
      ],
      try: [
        {
          q: "We ___ be quiet in the library.",
          options: [
            "supposed to",
            "'re suppose to",
            "'re supposed to"
          ],
          answer: 2,
          why: "You need \"are\" before it, and the d in \"supposed\"."
        },
        {
          q: "\"You're not supposed to park here.\" What does it mean?",
          options: [
            "It's against the rules.",
            "It's difficult."
          ],
          answer: 0,
          why: "\"Not supposed to\" is a softer way to say that it is not allowed."
        },
        {
          q: "Where ___ sign?",
          options: [
            "I am supposed to",
            "am I supposed to",
            "do I supposed to"
          ],
          answer: 1,
          why: "In a question, \"am\" comes before \"I\"."
        }
      ]
    },
    {
      name: "What if it did not happen? was supposed to",
      say: [
        "*Was* or *were supposed to* usually means: this was the plan or the rule, but it did *not* happen that way. It tells the fact and does not say whose mistake it was."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What happened"
          ],
          rows: [
            [
              "The parcel *was supposed to* come on Monday.",
              "It did not come on Monday."
            ],
            [
              "You *were supposed to* call me!",
              "You did not call."
            ],
            [
              "It *was supposed to* be a surprise.",
              "She found out."
            ],
            [
              "I *wasn't supposed to* tell you.",
              "I told you."
            ]
          ]
        }
      ],
      not: {
        wrong: "The bus supposed to come at eight, but it came at nine.",
        right: "The bus was supposed to come at eight, but it came at nine."
      },
      try: [
        {
          q: "\"He was supposed to bring the tickets.\" What do you understand?",
          options: [
            "He brought them.",
            "He will bring them.",
            "He did not bring them."
          ],
          answer: 2,
          why: "\"Was supposed to\" gives the plan and tells you that it went wrong."
        },
        {
          q: "The shoes ___ last week, but they're still not here.",
          options: [
            "were supposed to arrive",
            "are supposed to arrive",
            "supposed to arrive"
          ],
          answer: 0,
          why: "The plan was for last week, so you need the past: were supposed to."
        },
        {
          q: "The doctor said no sugar. You ate a sweet. What do you say?",
          options: [
            "I was supposed to eat that.",
            "I wasn't supposed to eat that."
          ],
          answer: 1,
          why: "It was not allowed, and you did it: wasn't supposed to."
        }
      ]
    },
    {
      name: "going to, about to or supposed to?",
      say: [
        "Ask where it comes from. Your *own plan*: going to. The *next moment*: about to. A *rule*, or a plan with other people: supposed to."
      ],
      tables: [
        {
          title: "The same action, three meanings",
          cols: [
            "Say",
            "What the listener understands"
          ],
          rows: [
            [
              "I *was going to* clean the car.",
              "It was my own idea. I did not do it."
            ],
            [
              "I *was about to* clean the car.",
              "I had the water ready. Then something came first."
            ],
            [
              "I *was supposed to* clean the car.",
              "Someone asked me, or it was my turn. I did not do it."
            ]
          ]
        }
      ],
      tip: "\"I was going to\" can sound like an excuse. Say the reason and the new plan: \"I was going to pay today, but I left my card at home. I'll pay tomorrow.\"",
      try: [
        {
          q: "It was my turn to cook, but I forgot. \"I ___ cook.\"",
          options: [
            "was about to",
            "was supposed to"
          ],
          answer: 1,
          why: "It was your turn, so others expected it: supposed to."
        },
        {
          q: "I had my hand on the light switch when it went dark. \"I ___ switch it on.\"",
          options: [
            "was about to",
            "was supposed to"
          ],
          answer: 0,
          why: "Your hand was on it, so it was the next moment: about to."
        },
        {
          q: "My own plan was to learn the guitar this year, but I had no time. \"I ___ learn the guitar.\"",
          options: [
            "was about to",
            "was supposed to",
            "was going to"
          ],
          answer: 2,
          why: "It was your own plan for some time later: going to."
        }
      ]
    },
    {
      name: "Can I say \"I was thinking to call you\"?",
      say: [
        "No. *Thinking* does not take \"to\" and a verb. Say *I was going to call*, or *I was thinking of calling*. \"I would call you yesterday\" does not say it either."
      ],
      tables: [
        {
          title: "Other ways to say that you had a plan",
          cols: [
            "Say",
            "After it"
          ],
          rows: [
            [
              "I *was thinking of* invit*ing* them.",
              "-ing"
            ],
            [
              "I *was planning to* invite them.",
              "plain verb"
            ],
            [
              "I *was hoping to* invite them.",
              "plain verb"
            ],
            [
              "I *wanted to* invite them.",
              "plain verb"
            ],
            [
              "Sorry, I *meant to* invite you.",
              "plain verb. You wanted to, but you did not."
            ]
          ]
        }
      ],
      not: {
        wrong: "I was thinking to sell my bike.",
        right: "I was thinking of selling my bike."
      },
      to: [
        "ing-to"
      ],
      try: [
        {
          q: "We were thinking ___ a cat.",
          options: [
            "to get",
            "of getting",
            "get"
          ],
          answer: 1,
          why: "After \"thinking\" comes \"of\" and the -ing word."
        },
        {
          q: "Sorry, I meant ___ your message, but I was driving.",
          options: [
            "to answer",
            "of answering",
            "answered"
          ],
          answer: 0,
          why: "\"Meant to\" takes the plain verb: you wanted to, but you did not."
        },
        {
          q: "You had a plan to swim yesterday, but it rained. Which one is right?",
          options: [
            "I would swim yesterday, but it rained.",
            "I thinking to swim yesterday, but it rained.",
            "I was planning to swim yesterday, but it rained."
          ],
          answer: 2,
          why: "\"Was planning to\" is for a plan that did not happen. \"Would\" alone cannot say this."
        }
      ]
    },
    {
      name: "When do I say \"due\"?",
      say: [
        "*Due* is for something with a *fixed time*: a bus, a bill, a baby. Before a day say *due on*. Before a clock time say *due at*. Before a verb say *due to*."
      ],
      tables: [
        {
          cols: [
            "What follows",
            "Say",
            "Example"
          ],
          rows: [
            [
              "a day, a date",
              "due *on*",
              "The rent is *due on* the first."
            ],
            [
              "a clock time",
              "due *at*",
              "The next bus is *due at* 6.40."
            ],
            [
              "a month",
              "due *in*",
              "Their baby is *due in* May."
            ],
            [
              "a verb",
              "due *to*",
              "The shop is *due to* open next week."
            ]
          ],
          note: "\"Due to\" + a thing means \"because of\": \"The road is closed due to rain.\""
        }
      ],
      not: {
        wrong: "The fees are due to Monday.",
        right: "The fees are due on Monday."
      },
      try: [
        {
          q: "My library books are due ___ Tuesday.",
          options: [
            "on",
            "to",
            "at"
          ],
          answer: 0,
          why: "Before a day, say \"due on\"."
        },
        {
          q: "Her train is due ___ half past nine.",
          options: [
            "on",
            "at",
            "to"
          ],
          answer: 1,
          why: "Before a clock time, say \"due at\"."
        },
        {
          q: "The new bridge is due ___ in March.",
          options: [
            "on open",
            "opening",
            "to open"
          ],
          answer: 2,
          why: "Before a verb, say \"due to\" and use the plain form."
        }
      ]
    }
  ],
  daily: [
    {
      name: "On the phone",
      ex: [
        "I was just about to call you!",
        "I was going to ring you last night.",
        "I'm about to get on the bus.",
        "Weren't you supposed to be at work?"
      ]
    },
    {
      name: "At home",
      ex: [
        "Whose turn is it? I'm not supposed to do it today.",
        "I was going to wash those.",
        "The gas man was supposed to come at ten.",
        "What were you going to say?"
      ]
    },
    {
      name: "Out and about",
      ex: [
        "Are we supposed to pay here?",
        "You're not supposed to take photos.",
        "When is the next train due?",
        "We were going to eat out, but it's too late."
      ]
    },
    {
      name: "At work",
      ex: [
        "I was going to send it today.",
        "It was supposed to be ready by noon.",
        "The meeting's about to start.",
        "The report is due on Friday."
      ]
    }
  ],
  talk: {
    title: "A short talk: the birthday cake",
    lines: [
      [
        "Kavita",
        "Where's the cake? You *were supposed to* pick it up at five!"
      ],
      [
        "Joseph",
        "I know, I'm sorry. I *was about to* leave when my boss called."
      ],
      [
        "Kavita",
        "The guests *are about to* arrive!"
      ],
      [
        "Joseph",
        "I *was going to* tell you, but my phone died. What *are* we *supposed to* do now?"
      ],
      [
        "Kavita",
        "The shop closes at seven. You can still go."
      ],
      [
        "Joseph",
        "Right. *Wasn't* Rohan *going to* come early? He has a bike."
      ],
      [
        "Kavita",
        "He'*s due* in five minutes. Go down and wait for him!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A plan that slipped or changed",
        r: "\"was going to\" or \"were going to\". Usually the plan changed, so the listener waits for \"but\".",
        ex: [
          "I was going to send it on Friday, but the numbers changed.",
          "We were going to hire two testers, but the budget was cut.",
          "I was going to tell you. I forgot."
        ]
      },
      {
        name: "Something that is seconds away",
        r: "\"about to\". With \"was\", something else usually came first, often after \"when\".",
        ex: [
          "The session is about to expire.",
          "I was about to merge it when the test failed.",
          "I was just about to send you the link."
        ]
      },
      {
        name: "What the rule, the plan or the process says",
        r: "\"supposed to\", often when the real thing is different. \"not supposed to\" means not allowed, and it is softer than \"must not\".",
        ex: [
          "You are supposed to raise a ticket first.",
          "The job is supposed to run every night.",
          "We are not supposed to share passwords.",
          "You are not supposed to deploy on a Friday."
        ]
      },
      {
        name: "Bad news without blame",
        r: "\"was supposed to\" says that the plan or the rule was not followed. It does not say whose fault it was.",
        ex: [
          "The build was supposed to finish by six.",
          "The vendor was supposed to deliver the laptops last week.",
          "I was supposed to be on leave today."
        ]
      },
      {
        name: "A date on the schedule, in writing",
        r: "\"due to\" with a verb. It is a little formal, and neutral.",
        ex: [
          "The release is due to go out on Friday.",
          "She is due to join on 1 March."
        ]
      },
      {
        name: "What a thing is for",
        r: "\"meant to\" gives the purpose of a thing. For a person or a plan, it means the same as \"supposed to\".",
        ex: [
          "This flag is meant to stop duplicate emails.",
          "I was meant to finish it yesterday.",
          "Sorry, I meant to reply earlier. (I had the intention)"
        ]
      },
      {
        name: "A softer question or point",
        r: "\"I was going to ask\" and \"I was just about to say\". The past form puts a little distance between you and the request.",
        ex: [
          "I was going to ask about the budget.",
          "I was just about to say the same thing."
        ]
      }
    ],
    no: [
      {
        name: "A plan you still have",
        ex: "I'm going to send it on Friday.",
        t: "future"
      },
      {
        name: "A past thought or promise, reported",
        ex: "I knew it would fail. She said she would call back.",
        t: "said-told"
      },
      {
        name: "Your own mistake, or blame",
        ex: "I should have tested it on staging.",
        t: "modal-have"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "was going to",
        say: "I was going to send it on Friday, but the numbers changed.",
        note: "The plan was made in the past. It did not happen as planned, and the listener waits for \"but\".",
        marks: [
          {
            k: "point",
            at: -3,
            label: "the plan"
          },
          {
            k: "point",
            at: -1,
            label: "Friday: not sent"
          },
          {
            k: "link",
            from: -3,
            to: -1
          }
        ]
      },
      {
        tab: "was about to",
        say: "I was about to call you when you called.",
        note: "Seconds away, in the past. Something else came first.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "you called"
          },
          {
            k: "point",
            at: -1,
            label: "my call: seconds away"
          }
        ]
      },
      {
        tab: "about to",
        say: "The session is about to expire.",
        note: "Seconds away from now. No clock time goes with it.",
        marks: [
          {
            k: "point",
            at: 0,
            label: "now"
          },
          {
            k: "point",
            at: 1,
            label: "expires"
          }
        ]
      },
      {
        tab: "supposed to",
        say: "The build was supposed to finish by six.",
        note: "What the plan said. With \"was\", the listener understands that it did not happen.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "six: the plan"
          },
          {
            k: "span",
            from: -2,
            to: 0,
            label: "still running"
          }
        ]
      },
      {
        tab: "due to",
        say: "The release is due to go out on Friday.",
        note: "On the schedule, with a date. It is a little formal, and it is good in writing.",
        marks: [
          {
            k: "point",
            at: 3,
            label: "Friday: scheduled"
          }
        ]
      }
    ]
  },
  form: [
    [
      "a plan that changed",
      "was / were going to + plain verb",
      "I was going to send it, but the numbers changed."
    ],
    [
      "seconds away, in the past",
      "was / were about to + plain verb",
      "I was about to call you when you called."
    ],
    [
      "seconds away from now",
      "am / is / are about to + plain verb",
      "The session is about to expire."
    ],
    [
      "what the rule or the plan says",
      "am / is / are supposed to + plain verb",
      "You are supposed to raise a ticket first."
    ],
    [
      "not allowed",
      "am / is / are not supposed to + plain verb",
      "We are not supposed to share passwords."
    ],
    [
      "planned, but it did not happen",
      "was / were supposed to + plain verb",
      "The build was supposed to finish by six."
    ],
    [
      "on the schedule",
      "am / is / are due to + plain verb",
      "The release is due to go out on Friday."
    ],
    [
      "its purpose, or the plan",
      "am / is / are meant to + plain verb",
      "This flag is meant to stop duplicate emails."
    ],
    [
      "question",
      "was / were + person + going to",
      "Were you going to tell me?"
    ]
  ],
  rules: [
    {
      r: "\"I was going to ask\" and \"I was just going to say\" make a question or an opinion softer. They are about now.",
      ex: [
        "I was going to ask if you have a smaller size.",
        "I was just going to say the same thing."
      ],
      more: true
    },
    {
      r: "\"Was going to\" can also give what somebody thought at a past moment about the time after it.",
      ex: [
        "I knew it was going to rain.",
        "We thought the trip was going to be boring."
      ],
      more: true
    },
    {
      r: "\"It is supposed to be\" can also mean that people say so.",
      ex: [
        "That new film is supposed to be very funny.",
        "This is supposed to be the best sweet shop in town."
      ],
      more: true
    },
    {
      r: "\"Meant to\" says what a thing is for. For a person or a plan, it can mean the same as \"supposed to\".",
      ex: [
        "This cream is meant to stop the pain.",
        "We were meant to meet at six."
      ],
      more: true
    },
    {
      r: "\"You were supposed to tell me\" gives the plan. \"You should have told me\" says that it was wrong not to do it, so it is stronger.",
      ex: [
        "You were supposed to lock the door.",
        "You should have locked the door."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In all these phrases, \"to\" is weak: \"tuh\". The stress falls on the word before it and on the verb after it.",
      ex: [
        "I was going to call. (GOH-ing tuh KAWL)",
        "It's about to start. (uh-BOWT tuh STAHT)",
        "It is due to go out. (DYOO tuh goh OWT)"
      ]
    },
    {
      r: "\"supposed to\" is said with an s sound and no d: suh-POHS-tuh. That is why many people write \"suppose to\". The d is always written.",
      ex: [
        "You're supposed to ask first. (suh-POHS-tuh AHSK)",
        "What am I supposed to do? (suh-POHS-tuh DOO)"
      ]
    },
    {
      r: "\"was\" is weak here: \"wuhz\". Do not stress it, or it sounds as if you are correcting someone.",
      ex: [
        "I was going to tell you. (ay wuhz GOH-ing tuh TEL yoo)",
        "I WAS going to tell you! (you said I had no such plan)"
      ]
    },
    {
      r: "In \"meant to\", the two t sounds join into one: MEN-tuh.",
      ex: [
        "I meant to reply. (ay MEN-tuh ri-PLY)",
        "It's meant to help. (its MEN-tuh HELP)"
      ]
    }
  ],
  traps: [
    {
      wrong: "I was thinking to call you.",
      right: "I was thinking of calling you.",
      note: "\"Thinking\" takes \"of\" and an -ing word. \"I was going to call you\" is simple too. (Step 7)",
      habit: true
    },
    {
      wrong: "I would come yesterday, but I had a fever.",
      right: "I was going to come yesterday, but I had a fever.",
      note: "For a plan that did not happen, say \"was going to\". (Step 7)",
      habit: true
    },
    {
      wrong: "You are suppose to take off your shoes.",
      right: "You are supposed to take off your shoes.",
      note: "You do not hear the d, but you always write it. (Step 4)"
    },
    {
      wrong: "I was going to told you.",
      right: "I was going to tell you.",
      note: "After \"to\" comes the plain verb. The past is in \"was\". (Step 2)"
    },
    {
      wrong: "I was about to leaving when you called.",
      right: "I was about to leave when you called.",
      note: "After \"about to\" comes the plain verb, not the -ing form. (Step 3)"
    },
    {
      wrong: "He supposed to come today.",
      right: "He is supposed to come today.",
      note: "\"Supposed to\" always needs am, is, are, was or were before it. (Step 4)"
    },
    {
      wrong: "What you were going to say?",
      right: "What were you going to say?",
      note: "In a question, was or were comes before the person. (Step 2)",
      habit: true
    },
    {
      wrong: "The electricity bill is due to Friday.",
      right: "The electricity bill is due on Friday.",
      note: "Before a day, say \"due on\". (Step 8)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"I was going to see the doctor.\" Did the speaker see the doctor?",
      options: [
        "Most likely not",
        "Yes, last week",
        "The speaker is there now"
      ],
      answer: 0,
      why: "\"Was going to\" tells you about a past plan. With no more words, the listener understands that the plan changed."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"I was about to leave when you rang.\" How close was the speaker to leaving?",
      options: [
        "Some days away",
        "One moment away",
        "Already gone"
      ],
      answer: 1,
      why: "\"About to\" means the very next moment. The call came first."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"You are not supposed to touch the paintings.\" What does it mean?",
      options: [
        "It is very hard to do",
        "It is against the rules",
        "Nobody has asked for it"
      ],
      answer: 1,
      why: "\"Not supposed to\" means that the rules do not allow it. It is softer than \"must not\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"The train was supposed to arrive by six.\" What do you understand?",
      options: [
        "It arrived before six",
        "It did not arrive by six",
        "It will arrive at six"
      ],
      answer: 1,
      why: "\"Was supposed to\" gives the plan, and tells you that things went another way."
    },
    {
      t: "match",
      stage: 1,
      step: 6,
      left: [
        "I was going to call her.",
        "I was about to call her.",
        "I was supposed to call her.",
        "I'm going to call her."
      ],
      right: [
        "It was my own plan, and it changed.",
        "I was one moment away from it.",
        "Someone expected it of me.",
        "My plan now: I still want to do it."
      ],
      why: "The phrase tells the listener where the call came from: your own plan, the next moment, or what others expect."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "I was going to ___ you a photo yesterday, but I forgot. (send)",
      answers: [
        "send"
      ],
      why: "After \"going to\" comes the plain verb. \"Was\" already holds the past, so not \"sent\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I was going to bought flowers, but the shop was closed.",
      answers: [
        "I was going to buy flowers, but the shop was closed."
      ],
      why: "After \"to\" the verb is plain: buy. The past is in \"was\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "What a surprise! I was just ___ to call you, and you called first.",
      answers: [
        "about",
        "going"
      ],
      why: "One moment away is \"about to\". \"I was just going to call you\" is also right."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "You are suppose to stand in this queue.",
      answers: [
        "You are supposed to stand in this queue.",
        "You are meant to stand in this queue."
      ],
      why: "It is always \"supposed to\", with a d. You do not hear the d, so it is easy to forget in writing."
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "The",
        "plumber",
        "was",
        "to",
        "come",
        "yesterday,",
        "but",
        "he",
        "forgot."
      ],
      gap: 3,
      word: "supposed",
      options: [
        "supposed",
        "suppose",
        "supposing"
      ],
      why: "It was planned for yesterday, and it did not happen: was supposed to come."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "I",
        "was",
        "just",
        "about",
        "to",
        "lock",
        "the",
        "door"
      ],
      answers: [
        "I was just about to lock the door."
      ],
      why: "\"Just\" goes before \"about to\", and the plain verb comes after it."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "This lift is ___ to stop at every floor, but it never does. (suppose)",
      answers: [
        "supposed"
      ],
      why: "What should happen: is supposed to stop. The second half shows that it does not."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The film is about to start at five tomorrow.",
      answers: [
        "The film is going to start at five tomorrow.",
        "The film starts at five tomorrow.",
        "The film is due to start at five tomorrow.",
        "The film will start at five tomorrow.",
        "The film is supposed to start at five tomorrow.",
        "The film is starting at five tomorrow."
      ],
      why: "\"About to\" means in a moment, so it does not go with \"tomorrow\" or a clock time. Use \"starts\" or \"is going to start\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "The new metro line is ___ open on 5 March.",
      options: [
        "due to",
        "about to",
        "due on"
      ],
      answer: 0,
      why: "A fixed date takes \"due to\" and the plain verb. \"About to\" takes no date."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The bus is due ___ leave at ten.",
      answers: [
        "to"
      ],
      why: "Before a verb it is \"due to\": due to leave. Before a clock time alone it is \"due at\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "were",
        "you",
        "going",
        "to",
        "tell",
        "me"
      ],
      end: "?",
      answers: [
        "Were you going to tell me?"
      ],
      why: "To ask, \"were\" comes before the person. After \"going to\" the verb is plain: tell.",
      step: 2
    },
    {
      t: "choose",
      stage: 2,
      q: "This cream ___ to stop the itching, but it does not help.",
      options: [
        "is meant",
        "is meaning",
        "meant"
      ],
      answer: 0,
      why: "For what a thing is for: is meant to. It needs \"is\" before it."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I was thinking to visit you on Sunday.",
      answers: [
        "I was going to visit you on Sunday.",
        "I was thinking of visiting you on Sunday.",
        "I was thinking about visiting you on Sunday.",
        "I was planning to visit you on Sunday.",
        "I was hoping to visit you on Sunday.",
        "On Sunday I was going to visit you.",
        "I was thinking I would visit you on Sunday."
      ],
      why: "\"Thinking\" takes \"of\" and an -ing word, not \"to\". For a plan, \"I was going to visit\" is the simplest."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I would call you yesterday, but my phone was dead.",
      answers: [
        "I was going to call you yesterday, but my phone was dead.",
        "I was supposed to call you yesterday, but my phone was dead.",
        "I would have called you yesterday, but my phone was dead.",
        "I wanted to call you yesterday, but my phone was dead.",
        "I was about to call you yesterday, but my phone was dead.",
        "I meant to call you yesterday, but my phone was dead.",
        "I was planning to call you yesterday, but my phone was dead.",
        "I was hoping to call you yesterday, but my phone was dead.",
        "I had planned to call you yesterday, but my phone was dead.",
        "I tried to call you yesterday, but my phone was dead.",
        "Yesterday I was going to call you, but my phone was dead.",
        "I was thinking of calling you yesterday, but my phone was dead."
      ],
      why: "A past plan that did not happen takes \"was going to\". \"Would\" alone cannot say this."
    },
    {
      t: "choose",
      stage: 3,
      step: 6,
      q: "We ___ move house last month, but the painting took too long. Now we ___ move on the tenth.",
      options: [
        "were supposed to / are going to",
        "are supposed to / were going to",
        "were about to / were going to"
      ],
      answer: 0,
      why: "The plan that failed takes \"were supposed to\". The plan that is still good takes \"are going to\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "I was about to leaving when the bell rang. The taxi was suppose to come at six.",
      answers: [
        "I was about to leave when the bell rang. The taxi was supposed to come at six.",
        "I was about to leave when the bell rang. The taxi was meant to come at six."
      ],
      why: "After \"about to\" comes the plain verb: leave. \"Supposed\" always has its d."
    },
    {
      t: "dictate",
      stage: 3,
      step: 1,
      say: "I was going to tell you, but I forgot.",
      why: "\"Was\" and \"to\" are weak and quick. The strong words are \"going\", \"tell\" and \"forgot\"."
    },
    {
      t: "dictate",
      stage: 3,
      step: 4,
      say: "You're supposed to take this after food.",
      answers: [
        "You are supposed to take this after food."
      ],
      why: "You hear \"suh-pohs-tuh\", with no d. You still write \"supposed to\"."
    },
    {
      t: "build",
      stage: 3,
      step: 1,
      start: "I was going to paint.",
      why: "The past plan takes \"was going to\" and the plain verb. \"But\" then tells the listener what changed.",
      steps: [
        {
          add: "the gate",
          answers: [
            "I was going to paint the gate."
          ],
          bad: [
            "I was going to painted the gate.",
            "I going to paint the gate."
          ]
        },
        {
          add: "this morning",
          answers: [
            "I was going to paint the gate this morning.",
            "This morning I was going to paint the gate."
          ],
          bad: [
            "I was going to paint this morning the gate."
          ]
        },
        {
          add: "but it was raining",
          answers: [
            "I was going to paint the gate this morning, but it was raining.",
            "This morning I was going to paint the gate, but it was raining."
          ],
          bad: [
            "I will paint the gate this morning, but it was raining."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Stand-up. Yesterday you planned to finish the API tests, but a production issue took your whole afternoon. Say it in one sentence with \"was going to\".",
      plain: "Yesterday I will finish the API tests but production issue came.",
      answers: [
        "I was going to finish the API tests yesterday, but a production issue took the whole afternoon.",
        "I was going to finish the API tests yesterday, but a production issue came up.",
        "Yesterday I was going to finish the API tests, but a production issue took my whole afternoon.",
        "I was going to finish the API tests, but I spent the afternoon on a production issue."
      ],
      need: [
        {
          label: "The past plan: \"I was going to finish\"",
          any: [
            "was going to",
            "was planning to",
            "was supposed to",
            "had planned to",
            "was hoping to",
            "was meant to",
            "was about to",
            "planned to",
            "meant to",
            "intended to",
            "had hoped to",
            "was due to",
            "was intending to"
          ]
        },
        {
          label: "What changed, after \"but\"",
          any: [
            "but",
            "however",
            "until",
            "when",
            "then",
            "instead",
            "so",
            "because"
          ]
        },
        {
          label: "Name the production issue",
          any: [
            "production",
            "prod"
          ]
        }
      ],
      avoid: [
        {
          label: "After \"to\" comes the plain verb: \"going to finish\"",
          any: [
            "to finished",
            "to completed",
            "to finishing",
            "to completing",
            "to closed",
            "to done"
          ]
        },
        {
          label: "A past plan takes \"was going to\", not \"will\" or \"would\"",
          any: [
            "yesterday i will",
            "yesterday i would",
            "i would finish",
            "i would complete"
          ]
        },
        {
          label: "\"going to\" needs \"was\" before it",
          any: [
            "i going to",
            "yesterday going to"
          ]
        }
      ],
      bad: [
        "Yesterday I would finish the API tests, but a production issue came up.",
        "I was going to finished the API tests, but a production issue came up.",
        "I finished the API tests."
      ],
      why: "\"was going to\" tells the team that the plan was real, and \"but\" gives the reason it slipped. It is the standard stand-up sentence.",
      step: 1
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A review with your director. You want to ask about the budget for two more testers, and you do not want to sound abrupt. Open with \"I was going to ask\" or \"I was wondering\".",
      plain: "I want two more testers. What about budget?",
      answers: [
        "I was going to ask about the budget for two more testers.",
        "I was going to ask if there is any budget for two more testers.",
        "I was wondering if there is a budget for two more testers.",
        "I was going to ask whether we have the budget for two more testers."
      ],
      need: [
        {
          label: "A soft opening: \"I was going to ask\", \"I was wondering\"",
          any: [
            "i was going to ask",
            "i was wondering",
            "i wanted to ask",
            "i was hoping to ask",
            "i was meaning to ask",
            "i have been meaning to ask",
            "i was just going to ask",
            "i was just wondering",
            "i just wanted to ask",
            "i was about to ask",
            "i wanted to check",
            "i just wanted to check",
            "i was going to check",
            "i was hoping",
            "i wanted to know",
            "i was thinking of asking"
          ]
        },
        {
          label: "Name the budget",
          any: [
            "budget"
          ]
        },
        {
          label: "Say what it is for: two more testers",
          any: [
            "testers",
            "tester",
            "test engineers",
            "qa engineers"
          ]
        }
      ],
      avoid: [
        {
          label: "After \"if\" and \"whether\", statement order: \"if there is\", \"whether we have\"",
          any: [
            "if is there",
            "whether is there",
            "if do we",
            "whether do we",
            "if can we",
            "whether can we",
            "if are there",
            "wondering is there",
            "wondering do we",
            "wondering can we",
            "ask is there",
            "ask do we",
            "ask can we"
          ]
        },
        {
          label: "Leave out \"What about\"",
          any: [
            "what about"
          ]
        }
      ],
      bad: [
        "I was wondering is there any budget for two more testers?",
        "I want two more testers.",
        "I was going to ask what about budget for testers."
      ],
      why: "The past form in \"I was going to ask\" puts a little distance between you and the request. It sounds prepared and polite, not abrupt."
    },
    {
      t: "say",
      stage: 3,
      step: 6,
      text: "I was going to cook tonight, but we're supposed to be at my aunt's house."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "What you were going to give her?",
      answers: [
        "What were you going to give her?"
      ],
      why: "After the question word, \"were\" comes before the person."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "what",
        "time",
        "are",
        "we",
        "supposed",
        "to",
        "be",
        "there"
      ],
      end: "?",
      answers: [
        "What time are we supposed to be there?"
      ],
      why: "The question words, then \"are\", then the person, then \"supposed to\" and the plain verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "They ___ supposed to deliver the sofa yesterday, but nobody came. (be)",
      answers: [
        "were"
      ],
      why: "\"Yesterday\" is past, and \"they\" takes \"were\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "My brother supposed to feed the dog last night, but he forgot.",
      answers: [
        "My brother was supposed to feed the dog last night, but he forgot."
      ],
      why: "\"Supposed to\" needs a form of \"be\" before it. For last night: was."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "We were thinking of ___ a holiday in May. (take)",
      answers: [
        "taking"
      ],
      why: "After \"thinking of\" comes the -ing word: taking."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Sorry, I meant ___ call you back, but I fell asleep.",
      answers: [
        "to"
      ],
      why: "\"Meant to\" takes the plain verb. It says that you wanted to, but you did not."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "The school fees are due to Friday.",
      answers: [
        "The school fees are due on Friday.",
        "The school fees are due by Friday.",
        "The school fees are due Friday."
      ],
      why: "\"Friday\" is a day, so say \"due on\". \"Due to\" needs a verb after it."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write four sentences to a friend about a plan that went wrong. Say what you were going to do, what was supposed to happen, and what you are going to do now.",
      min: 4,
      checklist: [
        "\"was going to\" or \"were going to\" + a plain verb, then \"but\"",
        "\"was supposed to\" for what the plan was",
        "The new plan with \"going to\", or a day after \"due on\""
      ],
      model: "We were going to drive to Ooty on Saturday, but the car broke down near our house. A mechanic was supposed to come at eight, and he came at noon. By then the children were tired, so we stayed at home and made pizza. We're going to try again next weekend, and this time we'll take the train!"
    },
    {
      kind: "speak",
      ask: "Give a stand-up update about a task that slipped. Say what you were going to do, what stopped you, what was supposed to happen, and when the work is now due.",
      secs: 45,
      checklist: [
        "\"was going to\" + plain verb, then \"but\"",
        "\"was supposed to\" for what the plan or another team expected",
        "\"due to\" or \"due on\" for the new date"
      ],
      model: "Yesterday I was going to finish the payment tests, but the staging server was down for most of the afternoon. The platform team was supposed to restore it by two, and it came back only at six. I was about to start again when the nightly build kicked in, so I stopped. I'm running the tests now. They are due to finish by lunch, and I'll post the results as soon as they are in."
    }
  ],
  probe: [
    9,
    18,
    20
  ],
  see: [
    "t:future",
    "t:requests",
    "t:modal-have",
    "t:said-told",
    "t:must",
    "t:indirect-q",
    "u:sp-standup",
    "u:wr-delay",
    "u:sp-bad-news"
  ],
  advPractice: [
    17,
    26
  ]
};
