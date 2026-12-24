// Grammar topic "be". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "be",
  name: "The verb \"to be\"",
  title: "am, is, are, was, were",
  level: "core",
  hook: "To say who, how or where someone is, use am, is or are. For the past, use was or were. Agree and depend are verbs already: I agree, it depends.",
  use: "To say who someone is, how they are, how old they are, and where something is. Every such sentence needs one of these small words.",
  glance: {
    cols: [
      "You want to",
      "I",
      "he, she, it",
      "you, we, they"
    ],
    rows: [
      [
        "Now",
        "I'*m* late.",
        "She'*s* late.",
        "We'*re* late."
      ],
      [
        "The past",
        "I *was* late.",
        "She *was* late.",
        "We *were* late."
      ],
      [
        "Say no",
        "I'*m not* late.",
        "She *isn't* late.",
        "We *aren't* late."
      ],
      [
        "Ask",
        "*Am* I late?",
        "*Is* she late?",
        "*Are* we late?"
      ],
      [
        "After will",
        "I'll *be* late.",
        "She'll *be* late.",
        "We'll *be* late."
      ]
    ]
  },
  steps: [
    {
      name: "When do I need am, is or are?",
      say: [
        "Every English sentence needs a verb. To say who, how or where someone or something is, the verb is *am*, *is* or *are*. Many languages leave this word out. English never does."
      ],
      tables: [
        {
          cols: [
            "You say",
            "Example"
          ],
          rows: [
            [
              "who or what it is",
              "Nadia *is* my cousin."
            ],
            [
              "how someone feels, or what a thing is like",
              "The water *is* cold."
            ],
            [
              "where it is",
              "The keys *are* on the shelf."
            ],
            [
              "how old",
              "My son *is* six."
            ],
            [
              "the time, the day, the weather",
              "It *is* nine. It *is* very hot today."
            ]
          ],
          note: "For the time, the day and the weather, start with \"It\": \"It is Monday.\""
        }
      ],
      not: {
        wrong: "My brother very angry.",
        right: "My brother is very angry."
      },
      try: [
        {
          q: "Which sentence is complete?",
          options: [
            "The room is too small.",
            "The room too small."
          ],
          answer: 0,
          why: "\"Too small\" says what the room is like. It is not a verb, so the sentence needs \"is\"."
        },
        {
          q: "___ very cold in Shimla today.",
          options: [
            "Is",
            "It is",
            "It"
          ],
          answer: 1,
          why: "For the weather, start with \"it\", and then you still need \"is\"."
        },
        {
          q: "What does \"are\" tell us in \"The children are upstairs\"?",
          options: [
            "who they are",
            "where they are",
            "how old they are"
          ],
          answer: 1,
          why: "\"Upstairs\" is a place, so the sentence says where."
        }
      ]
    },
    {
      name: "Which one: am, is or are?",
      say: [
        "It depends on who you talk about. Use *am* only with I. Use *is* for one person or thing. Use *are* for you, and for more than one."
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
              "*am*",
              "I'*m* fine."
            ],
            [
              "He",
              "*is*",
              "He'*s* fine."
            ],
            [
              "She",
              "*is*",
              "She'*s* fine."
            ],
            [
              "It",
              "*is*",
              "It'*s* fine."
            ],
            [
              "You",
              "*are*",
              "You'*re* early."
            ],
            [
              "We",
              "*are*",
              "We'*re* fine."
            ],
            [
              "They",
              "*are*",
              "They'*re* fine."
            ]
          ]
        },
        {
          title: "Names and things",
          cols: [
            "Who",
            "Same as",
            "Example"
          ],
          rows: [
            [
              "Farhan, the soup",
              "he, it",
              "The soup *is* salty."
            ],
            [
              "my shoes, Farhan and Sana",
              "they",
              "My shoes *are* wet."
            ],
            [
              "Sana and I",
              "we",
              "Sana and I *are* neighbours."
            ]
          ]
        }
      ],
      not: {
        wrong: "You is very kind.",
        right: "You are very kind."
      },
      to: [
        "agree"
      ],
      try: [
        {
          q: "These bananas ___ green.",
          options: [
            "is",
            "are",
            "am"
          ],
          answer: 1,
          why: "\"These bananas\" is more than one, so \"are\"."
        },
        {
          q: "Your bag ___ under the seat.",
          options: [
            "is",
            "are"
          ],
          answer: 0,
          why: "One bag is \"it\", so \"is\". The word \"your\" does not change this."
        },
        {
          q: "My wife and I ___ vegetarian.",
          options: [
            "am",
            "is",
            "are"
          ],
          answer: 2,
          why: "\"My wife and I\" means \"we\", so \"are\"."
        }
      ]
    },
    {
      name: "How do I introduce myself?",
      say: [
        "Say *I'm* or *My name is*. On the phone, say *This is* and your name. For a job, put *a* or *an* before it."
      ],
      tables: [
        {
          cols: [
            "Where",
            "Say"
          ],
          rows: [
            [
              "Face to face",
              "Hi, I'*m* Vikram. Nice to meet you."
            ],
            [
              "On the phone",
              "Hello, *this is* Vikram."
            ],
            [
              "Your job",
              "I'*m a* software engineer."
            ],
            [
              "Where you are from",
              "I'*m from* Vadodara."
            ],
            [
              "Another person",
              "*This is* my wife, Neha. *She's* a teacher."
            ]
          ],
          note: "More than one person: \"We are teachers\", with -s and no \"a\"."
        }
      ],
      not: {
        wrong: "I am teacher.",
        right: "I am a teacher."
      },
      to: [
        "a-the"
      ],
      try: [
        {
          q: "You ring your bank. What do you say?",
          options: [
            "Myself Neha.",
            "Hello, this is Neha Shah.",
            "Hello, I Neha Shah."
          ],
          answer: 1,
          why: "On the phone, start with \"this is\" and your name."
        },
        {
          q: "My uncle is ___.",
          options: [
            "electrician",
            "an electrician"
          ],
          answer: 1,
          why: "One person's job needs \"a\" or \"an\" before it."
        },
        {
          q: "My sisters are ___.",
          options: [
            "nurses",
            "a nurse",
            "a nurses"
          ],
          answer: 0,
          why: "More than one person: the job takes -s, and there is no \"a\"."
        }
      ]
    },
    {
      name: "How do I say no? isn't, aren't, I'm not",
      say: [
        "Put *not* after am, is or are. In speech, join the two words. You do not need don't or doesn't here."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say",
            "Also right"
          ],
          rows: [
            [
              "I",
              "I'*m not* sure.",
              "(only this one)"
            ],
            [
              "he, she, it",
              "It *isn't* far.",
              "It'*s not* far."
            ],
            [
              "you, we, they",
              "They *aren't* cheap.",
              "They'*re not* cheap."
            ]
          ],
          note: "In formal writing, keep the full words: \"The shop is not open.\""
        }
      ],
      not: {
        wrong: "The milk doesn't fresh.",
        right: "The milk isn't fresh."
      },
      to: [
        "not"
      ],
      try: [
        {
          q: "This seat ___ free.",
          options: [
            "don't",
            "isn't",
            "aren't"
          ],
          answer: 1,
          why: "\"This seat\" is one thing, and \"free\" is not an action: isn't."
        },
        {
          q: "We ___ from Kerala.",
          options: [
            "aren't",
            "don't"
          ],
          answer: 0,
          why: "\"From Kerala\" says where you come from. It is not an action, so \"aren't\"."
        },
        {
          q: "I ___ angry with you.",
          options: [
            "don't",
            "aren't",
            "'m not"
          ],
          answer: 2,
          why: "With \"I\", only \"I'm not\" is right."
        }
      ]
    },
    {
      name: "How do I ask, and how do I answer?",
      say: [
        "Move *am, is* or *are* to the front. There is no \"do\". In a short answer, repeat the same word. After \"Yes\", use its full form."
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
              "*Am* I too early?",
              "Yes, you *are*.",
              "No, you *aren't*."
            ],
            [
              "*Are* you married?",
              "Yes, I *am*.",
              "No, I'*m not*."
            ],
            [
              "*Is* this seat free?",
              "Yes, it *is*.",
              "No, it *isn't*."
            ],
            [
              "*Are* the shops open?",
              "Yes, they *are*.",
              "No, they *aren't*."
            ]
          ],
          note: "\"Yes, I'm\" and \"Yes, it's\" are never right as a whole answer."
        }
      ],
      not: {
        wrong: "Do you married?",
        right: "Are you married?"
      },
      to: [
        "ask"
      ],
      try: [
        {
          q: "___ this your umbrella?",
          options: [
            "Does",
            "Is",
            "Are"
          ],
          answer: 1,
          why: "No action here, and one umbrella: \"Is\"."
        },
        {
          q: "\"Is your mother well?\" \"Yes, she ___.\"",
          options: [
            "is",
            "'s",
            "does"
          ],
          answer: 0,
          why: "Repeat \"is\", and use the full form at the end of an answer."
        },
        {
          q: "Which question is right?",
          options: [
            "Are your parents are from Goa?",
            "Are your parents from Goa?",
            "Do your parents from Goa?"
          ],
          answer: 1,
          why: "\"Are\" comes first, then the person. Say \"are\" only once, and do not use \"do\"."
        }
      ]
    },
    {
      name: "How do I ask with what, where, who and how?",
      say: [
        "The question word comes first, then *am, is* or *are*, then the person or thing. Do not leave the small word out, and do not put it at the end."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "am, is, are",
            "Who or what"
          ],
          rows: [
            [
              "Where",
              "*is*",
              "the bus stop?"
            ],
            [
              "Who",
              "*are*",
              "those people?"
            ],
            [
              "How",
              "*is*",
              "your father now?"
            ],
            [
              "How old",
              "*are*",
              "your children?"
            ],
            [
              "How far",
              "*is*",
              "the airport?"
            ],
            [
              "What time",
              "*is*",
              "it?"
            ]
          ]
        },
        {
          title: "Two questions that look alike",
          cols: [
            "Question",
            "It asks about"
          ],
          rows: [
            [
              "*How is* your uncle?",
              "His health: is he well?"
            ],
            [
              "*What is* your uncle *like*?",
              "What kind of person: kind, strict, funny?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Where the toilet is?",
        right: "Where is the toilet?"
      },
      to: [
        "indirect-q"
      ],
      try: [
        {
          q: "Which question is right?",
          options: [
            "How old is your daughter?",
            "How old your daughter is?",
            "How old your daughter?"
          ],
          answer: 0,
          why: "The question word, then \"is\", then the person."
        },
        {
          q: "\"What ___ like?\" \"Very friendly.\"",
          options: [
            "your neighbours are",
            "are your neighbours"
          ],
          answer: 1,
          why: "\"Are\" comes before the neighbours."
        },
        {
          q: "Why ___ so late today?",
          options: [
            "you are",
            "are you",
            "do you"
          ],
          answer: 1,
          why: "\"Late\" is not an action, so use \"are\", and put it before \"you\"."
        }
      ]
    },
    {
      name: "was or were? The past",
      say: [
        "In the past, *am* and *is* become *was*, and *are* becomes *were*. The rest is the same: add *not* to say no, and move the word to the front to ask."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say it",
            "Say no",
            "Ask"
          ],
          rows: [
            [
              "I",
              "I *was* ill.",
              "I *wasn't* ill.",
              "*Was* I ill?"
            ],
            [
              "he, she, it",
              "She *was* ill.",
              "She *wasn't* ill.",
              "*Was* she ill?"
            ],
            [
              "you, we, they",
              "They *were* ill.",
              "They *weren't* ill.",
              "*Were* they ill?"
            ]
          ],
          note: "Your birth is in the past too: \"I *was born* in Indore.\" \"Where *were* you *born*?\""
        }
      ],
      not: {
        wrong: "Where did you born?",
        right: "Where were you born?"
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "The mangoes ___ very sweet last year.",
          options: [
            "was",
            "were",
            "are"
          ],
          answer: 1,
          why: "\"The mangoes\" is more than one, and last year is the past: were."
        },
        {
          q: "___ you at the wedding on Sunday?",
          options: [
            "Was",
            "Did",
            "Were"
          ],
          answer: 2,
          why: "\"You\" always takes \"were\", also for one person."
        },
        {
          q: "My grandmother ___ in 1948.",
          options: [
            "was born",
            "born",
            "is born"
          ],
          answer: 0,
          why: "\"Born\" needs \"was\" before it, because a birth is in the past."
        }
      ]
    },
    {
      name: "I agree, or I am agree?",
      say: [
        "Look at the next word. *Agree, depend, know, understand* and *like* are verbs already, so they take no \"am\". Their questions and \"not\" need *do* or *does*."
      ],
      tables: [
        {
          cols: [
            "The next word",
            "Use",
            "Say it",
            "Ask"
          ],
          rows: [
            [
              "describes: sure, late",
              "am, is, are",
              "I'*m* sure.",
              "*Are* you sure?"
            ],
            [
              "a place: upstairs",
              "am, is, are",
              "He'*s* upstairs.",
              "*Is* he upstairs?"
            ],
            [
              "a verb: agree",
              "no \"am\"",
              "I *agree*.",
              "*Do* you agree?"
            ],
            [
              "a verb: depend",
              "no \"is\"",
              "It *depends*.",
              "*Does* it depend on her?"
            ]
          ],
          note: "With -ing, you do need it: \"I am waiting.\""
        }
      ],
      not: {
        wrong: "I am agree with my wife.",
        right: "I agree with my wife."
      },
      to: [
        "present",
        "doing"
      ],
      try: [
        {
          q: "The price ___ on the size.",
          options: [
            "is depend",
            "depends"
          ],
          answer: 1,
          why: "\"Depend\" is a verb. It takes -s here, and no \"is\"."
        },
        {
          q: "___ you understand Marathi?",
          options: [
            "Are",
            "Do"
          ],
          answer: 1,
          why: "\"Understand\" is a verb, so the question needs \"do\"."
        },
        {
          q: "___ you afraid of dogs?",
          options: [
            "Are",
            "Do"
          ],
          answer: 0,
          why: "\"Afraid\" describes how you feel. It is not a verb, so \"are\"."
        }
      ]
    },
    {
      name: "am or have? Age, feelings and illness",
      say: [
        "Use *am, is, are* for your age and for how you feel. Use *have* for something you hold or own, and for an illness with a name."
      ],
      tables: [
        {
          cols: [
            "am, is, are",
            "have, has"
          ],
          rows: [
            [
              "I'*m* thirty-two.",
              "I *have* ten years of experience."
            ],
            [
              "I'*m* thirsty.",
              "I *have* a headache."
            ],
            [
              "I'*m* cold. (I need a jacket.)",
              "I *have* a cold. (I am ill.)"
            ],
            [
              "You'*re* right.",
              "You *have* a point."
            ],
            [
              "I'*m* in a meeting.",
              "I *have* a meeting at four."
            ]
          ],
          note: "A test: after \"have\" comes a noun, often with \"a\". After \"am\" comes a word that describes you."
        }
      ],
      not: {
        wrong: "My daughter has eight years.",
        right: "My daughter is eight years old."
      },
      try: [
        {
          q: "I ___ thirsty. Is there any water?",
          options: [
            "have",
            "am"
          ],
          answer: 1,
          why: "\"Thirsty\" describes how you feel, so \"am\"."
        },
        {
          q: "He ___ a sore throat.",
          options: [
            "has",
            "is"
          ],
          answer: 0,
          why: "A sore throat is a thing he has. After \"has\" comes \"a\" + noun."
        },
        {
          q: "My father ___ seventy next month.",
          options: [
            "will have",
            "will be"
          ],
          answer: 1,
          why: "Age takes \"be\": he is seventy, he will be seventy."
        }
      ]
    },
    {
      name: "When do I say be, and when been?",
      say: [
        "After *will, can, should, must, may* and *to*, say *be*. After *have, has* and *had*, say *been*."
      ],
      tables: [
        {
          cols: [
            "After",
            "Use",
            "Example"
          ],
          rows: [
            [
              "will, can",
              "*be*",
              "Lunch will *be* late."
            ],
            [
              "should, must",
              "*be*",
              "You must *be* careful."
            ],
            [
              "to",
              "*be*",
              "She wants to *be* a pilot."
            ],
            [
              "have, has",
              "*been*",
              "He has *been* ill since Monday."
            ]
          ]
        },
        {
          title: "Since when? For how long?",
          cols: [
            "Only now",
            "From the past until now"
          ],
          rows: [
            [
              "I *am* in Delhi.",
              "I *have been* in Delhi for a week."
            ],
            [
              "The road *is* closed.",
              "The road *has been* closed since May."
            ]
          ]
        }
      ],
      not: {
        wrong: "It will very crowded on Sunday.",
        right: "It will be very crowded on Sunday."
      },
      to: [
        "have-done",
        "future"
      ],
      try: [
        {
          q: "The guests will ___ here soon.",
          options: [
            "are",
            "be",
            "been"
          ],
          answer: 1,
          why: "After \"will\", always \"be\"."
        },
        {
          q: "We ___ married for twelve years, and we are very happy.",
          options: [
            "are",
            "have been"
          ],
          answer: 1,
          why: "\"For twelve years\" runs from the past until now, so \"have been\"."
        },
        {
          q: "Have you ___ busy this week?",
          options: [
            "been",
            "be",
            "are"
          ],
          answer: 0,
          why: "After \"have\", always \"been\", also in a question."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home and with family",
      ex: [
        "Is anyone at home?",
        "The food is on the table.",
        "My mother isn't well today.",
        "Where were you? We were worried."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "Hello, this is Neha.",
        "Is this a good time?",
        "Sorry, she's not here at the moment.",
        "I'll be there in ten minutes."
      ]
    },
    {
      name: "Shops and travel",
      ex: [
        "How much is this?",
        "Is this the right platform for Pune?",
        "The next bus is at six.",
        "These are too big for me."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm in a meeting. Can I call you later?",
        "I'm not sure about that.",
        "She's on leave until Thursday.",
        "Are you free after lunch?"
      ]
    }
  ],
  talk: {
    title: "A short talk: a new neighbour",
    lines: [
      [
        "Neha",
        "Hello! *Are* you new here? I'*m* Neha, from the second floor."
      ],
      [
        "Joseph",
        "Yes, I *am*. I'*m* Joseph, and this *is* my son, Alan."
      ],
      [
        "Neha",
        "Nice to meet you both. How old *are* you, Alan?"
      ],
      [
        "Alan",
        "I'*m* seven. *Is* there a park near here?"
      ],
      [
        "Neha",
        "There *is*, but it'*s* closed today. It'*ll be* open tomorrow."
      ],
      [
        "Joseph",
        "Where *were* you all yesterday? The building *was* very quiet."
      ],
      [
        "Neha",
        "We *were* at a wedding. The whole street *was* there!"
      ],
      [
        "Joseph",
        "I *agree* with Alan: we need that park. See you tomorrow."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Saying who you are and what you do",
        r: "Your name, your job, your team. One job takes a or an.",
        ex: [
          "I'm Rohan, the new backend developer.",
          "Hello, this is Rohan from the payments team.",
          "She is an engineer."
        ]
      },
      {
        name: "Saying what something is like",
        r: "The state of a build, a server, a person or a plan. After be comes a describing word, not an action.",
        ex: [
          "The build is green.",
          "The fix isn't ready.",
          "The client was happy with the demo."
        ]
      },
      {
        name: "Saying where someone or something is",
        r: "A place, a meeting, a call, leave.",
        ex: [
          "I'm in a meeting.",
          "Where is the design document?",
          "I was on leave on Monday."
        ]
      },
      {
        name: "Age, hunger, being right, wrong or late",
        r: "English uses be for these, not \"have\".",
        ex: [
          "I am 28.",
          "You were right about the cache.",
          "Sorry, we were late."
        ]
      },
      {
        name: "As a helper: in progress, or done to a thing",
        r: "Before an -ing form, be shows an action in progress. Before a third form, it says what is done to a thing.",
        ex: [
          "I am testing it now.",
          "The bug was fixed yesterday."
        ]
      }
    ],
    no: [
      {
        name: "An action verb: agree, depend, know, understand",
        ex: "I agree with you. It depends on the client.",
        t: "present"
      },
      {
        name: "True from the past until now",
        ex: "The server has been down for an hour.",
        t: "have-done"
      },
      {
        name: "Saying that something exists",
        ex: "There is a problem with the build.",
        t: "there-is"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "subject",
      small: "be",
      neg: "not",
      verb: "action verb",
      what: "the rest"
    },
    frames: [
      {
        tab: "Say it",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "small",
            "is"
          ],
          [
            "what",
            "busy"
          ]
        ],
        end: ".",
        say: "She is busy.",
        note: "There is no action, so the verb is \"is\". It must be there: never \"She busy\"."
      },
      {
        tab: "Ask it",
        blocks: [
          [
            "small",
            "is"
          ],
          [
            "who",
            "she"
          ],
          [
            "what",
            "busy"
          ]
        ],
        end: "?",
        say: "Is she busy?",
        note: "\"is\" moves to the front. There is no \"do\" in this question."
      },
      {
        tab: "Say no",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "small",
            "is"
          ],
          [
            "neg",
            "not"
          ],
          [
            "what",
            "busy"
          ]
        ],
        end: ".",
        say: "She isn't busy.",
        note: "\"not\" comes in right after \"is\". In speech the two join: isn't."
      },
      {
        tab: "Past",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "small",
            "was"
          ],
          [
            "what",
            "busy"
          ]
        ],
        end: ".",
        say: "She was busy.",
        note: "For the past, \"is\" becomes \"was\". With you, we and they it is \"were\"."
      },
      {
        tab: "No \"is\"",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "agrees"
          ],
          [
            "what",
            "with you"
          ]
        ],
        end: ".",
        say: "She agrees with you.",
        note: "An action verb comes in, so \"is\" goes out. A common slip is \"She is agree\"."
      }
    ]
  },
  form: [
    [
      "I",
      "am ('m)",
      "I'm ready."
    ],
    [
      "he, she, it, one person or thing",
      "is ('s)",
      "Asha is a tester."
    ],
    [
      "you, we, they, more than one",
      "are ('re)",
      "The servers are down."
    ],
    [
      "past: I, he, she, it, one thing",
      "was",
      "The build was green."
    ],
    [
      "past: you, we, they, more than one",
      "were",
      "We were late."
    ],
    [
      "not",
      "am not, isn't, aren't, wasn't, weren't",
      "It isn't ready. They weren't here."
    ],
    [
      "question",
      "be first, then the subject",
      "Is the build ready? Were you on the call?"
    ],
    [
      "short answer",
      "yes + full form; no + short form",
      "Yes, it is. No, it isn't."
    ],
    [
      "after will, can, should, must, to",
      "be",
      "It will be ready by five."
    ],
    [
      "after have, has, had",
      "been",
      "The server has been down since nine."
    ],
    [
      "in progress",
      "be + -ing",
      "I am testing it now."
    ],
    [
      "passive",
      "be + third form",
      "The bug was fixed yesterday."
    ]
  ],
  rules: [
    {
      r: "The short form 's can be \"is\" or \"has\". Before an adjective, a noun or an -ing form it is \"is\". Before the third form of a verb it is usually \"has\".",
      ex: [
        "She's busy. (is)",
        "She's testing it. (is)",
        "She's sent the report. (has)",
        "It's been a long day. (has)"
      ],
      more: true
    },
    {
      r: "\"being\" shows that something is in progress now, or that someone acts in a way only for now.",
      ex: [
        "The fix is being tested. (the testing is going on now)",
        "You are being very careful today. (just now, not always)",
        "He is careful. (that is how he is)"
      ],
      more: true
    },
    {
      r: "After \"if\" and \"I wish\", careful English says \"were\" for a thing that is not real, also with I, he and she. \"Was\" is common in speech.",
      ex: [
        "If I were you, I would see a doctor.",
        "I wish it were cooler today."
      ],
      more: true
    },
    {
      r: "At the end of a sentence with \"I am\", the check question is \"aren't I?\". \"Amn't I\" is not used in standard English.",
      ex: [
        "I'm next, aren't I?",
        "I'm still invited, aren't I?"
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In the middle of a sentence, be is weak and short. The short forms are the normal way to say it. A full, strong \"I AM ready\" sounds like an argument.",
      ex: [
        "I'm ready.",
        "We're late.",
        "The server's down.",
        "They weren't there."
      ]
    },
    {
      r: "At the end of a sentence and in short answers, be is strong and full.",
      ex: [
        "Yes, I AM.",
        "Yes, it IS.",
        "I do not know where it IS.",
        "Yes, they WERE."
      ]
    },
    {
      r: "Weak \"was\" sounds like \"wuhz\", and weak \"were\" like \"wuh\". Strong, at the end, they are \"WOZ\" and \"WUR\".",
      ex: [
        "It wuhz slow. Yes, it WOZ.",
        "We wuh late. Yes, we WUR."
      ]
    },
    {
      r: "\"aren't\" and \"weren't\" are one beat each: \"AHNT\" and \"WURNT\". \"isn't\" and \"wasn't\" are two beats: \"IZ-uhnt\" and \"WOZ-uhnt\".",
      ex: [
        "They aren't ready.",
        "We weren't told.",
        "It isn't working.",
        "It wasn't me."
      ]
    },
    {
      r: "The short form 's sounds like \"s\" after p, t, k and f, and like \"z\" after other sounds.",
      ex: [
        "It's ready. (s)",
        "That's fine. (s)",
        "She's here. (z)",
        "The server's down. (z)"
      ]
    }
  ],
  traps: [
    {
      wrong: "Myself Vikram from Vadodara.",
      right: "I'm Vikram, from Vadodara.",
      note: "\"Myself Vikram\" is a common Indian opening. Outside India it sounds odd: start with \"I'm\" or \"My name is\". (Step 3)",
      habit: true
    },
    {
      wrong: "Hello, Vikram this side.",
      right: "Hello, this is Vikram.",
      note: "\"This side\" on a call is an Indian habit. Elsewhere people say \"This is Vikram\" or \"Vikram here\". (Step 3)",
      habit: true
    },
    {
      wrong: "I am agree with you.",
      right: "I agree with you.",
      note: "\"Agree\" is a verb already, so it takes no \"am\". Ask \"Do you agree?\" (Step 8)"
    },
    {
      wrong: "It is depend on the traffic.",
      right: "It depends on the traffic.",
      note: "\"Depend\" is a verb, so there is no \"is\", and it takes -s after \"it\". (Step 8)"
    },
    {
      wrong: "I born and brought up in Indore.",
      right: "I was born and brought up in Indore.",
      note: "\"Born\" cannot stand alone. It needs \"was\" or \"were\". (Step 7)"
    },
    {
      wrong: "Are you understand Tamil?",
      right: "Do you understand Tamil?",
      note: "\"Understand\" is a verb, so the question needs \"do\". \"Are you\" goes with a describing word: \"Are you sure?\" (Step 8)"
    },
    {
      wrong: "The food will ready by eight.",
      right: "The food will be ready by eight.",
      note: "\"Ready\" is not a verb, so \"will\" needs \"be\" after it. (Step 10)"
    },
    {
      wrong: "We was at home all day.",
      right: "We were at home all day.",
      note: "We, you and they take \"were\". (Step 7)"
    },
    {
      wrong: "What your name is?",
      right: "What is your name?",
      note: "In a question, \"is\" comes before the person or thing, also after what, where and how. (Step 6)"
    },
    {
      wrong: "I am in this flat since 2021.",
      right: "I have been in this flat since 2021.",
      note: "With \"since\" or \"for\" up to now, use \"have been\". Many people in India say \"am\" here. Others will wait for the rest of the sentence. (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "My manager ___ in a meeting.",
      options: [
        "am",
        "is",
        "are"
      ],
      answer: 1,
      why: "One person, so: is."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "The banks ___ closed today.",
      options: [
        "is",
        "are",
        "am"
      ],
      answer: 1,
      why: "More than one bank, so: are."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Myself Asha.",
      answers: [
        "I'm Asha.",
        "My name is Asha.",
        "My name's Asha.",
        "This is Asha.",
        "Asha here.",
        "Hi, I am Asha.",
        "Hello, I am Asha.",
        "Hi, my name is Asha.",
        "Hello, my name is Asha.",
        "Hi, this is Asha.",
        "Hello, this is Asha."
      ],
      why: "Start with \"I am\" or \"I'm\", or with \"This is\" on a call. \"Myself\" cannot be the subject.",
      step: 3
    },
    {
      t: "fix",
      stage: 2,
      wrong: "She is engineer.",
      answers: [
        "She is an engineer."
      ],
      why: "A job needs \"a\" or \"an\" before it. \"engineer\" starts with a vowel sound: an.",
      step: 3
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "is",
        "the",
        "water",
        "hot"
      ],
      end: "?",
      answers: [
        "Is the water hot?"
      ],
      why: "In a question, \"is\" comes first, then the thing."
    },
    {
      t: "fill",
      stage: 2,
      q: "Kavita and I ___ on the same team. (am, is or are)",
      answers: [
        "are"
      ],
      why: "\"Kavita and I\" means \"we\", so: are.",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "The food not ready.",
      answers: [
        "The food is not ready.",
        "The food is not ready yet.",
        "The food was not ready."
      ],
      why: "There is no verb. Add \"is\" before \"not\"."
    },
    {
      t: "choose",
      stage: 2,
      q: "Which one is right?",
      options: [
        "I am agree with Rohan.",
        "I agree with Rohan."
      ],
      answer: 1,
      why: "\"agree\" is a verb, so there is no \"am\" before it.",
      step: 8
    },
    {
      t: "place",
      stage: 2,
      words: [
        "You",
        "free",
        "at",
        "four?"
      ],
      gap: 0,
      word: "Are",
      options: [
        "Are",
        "Is",
        "Do"
      ],
      why: "\"free\" is an adjective, not an action, so the question starts with be: \"Are\" for \"you\".",
      step: 5
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I have 30 years.",
      answers: [
        "I am 30 years old.",
        "I am 30.",
        "I am thirty years old.",
        "I am thirty."
      ],
      why: "Age takes \"am\", not \"have\".",
      step: 9
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "\"Are they twins?\" \"No, ___.\"",
      options: [
        "they aren't",
        "they don't",
        "they isn't"
      ],
      answer: 0,
      why: "Answer with the same word as the question: are, so \"they aren't\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Are you agree with your father?",
      answers: [
        "Do you agree with your father?"
      ],
      why: "\"Agree\" is a verb, so the question takes \"do\", not \"are\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "In which sentence is \"is\" only a helper for another verb?",
      options: [
        "The train is late.",
        "The train is leaving.",
        "The train is full."
      ],
      answer: 1,
      why: "In \"is leaving\", the main verb is \"leaving\", and \"is\" helps it. In the other two, \"is\" is the only verb."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "Which sentence needs \"do\", not \"are\", to become a question?",
      options: [
        "You are at the station.",
        "You like spicy food.",
        "You are sure about it."
      ],
      answer: 1,
      why: "\"Like\" is a verb, so the question is \"Do you like spicy food?\". The others have \"are\", and it moves to the front."
    },
    {
      t: "choose",
      stage: 1,
      q: "\"She's sent the money.\" What is 's here?",
      options: [
        "is",
        "has",
        "was"
      ],
      answer: 1,
      why: "Before \"sent\", 's is \"has\": She has sent. Before a describing word or an -ing word it is \"is\": She's busy."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Dinner will ___ ready by eight.",
      answers: [
        "be"
      ],
      why: "After \"will\", the form is always \"be\": will be ready."
    },
    {
      t: "fill",
      stage: 2,
      q: "I ___ born in Indore, but I grew up in Pune.",
      answers: [
        "was"
      ],
      why: "\"born\" needs be before it, in the past: I was born.",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "It is depend on the weather.",
      answers: [
        "It depends on the weather.",
        "It will depend on the weather.",
        "It is dependent on the weather.",
        "It all depends on the weather."
      ],
      why: "\"Depend\" is a verb, so it takes no \"is\". After \"it\" the verb takes -s: depends."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "\"Is the pharmacy open?\" Which answer is right?",
      options: [
        "Yes, it's.",
        "Yes, it is.",
        "Yes, it does."
      ],
      answer: 1,
      why: "A short answer repeats \"is\", and in full: a short form cannot end a sentence."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "We ___ late for the film yesterday, so we missed the start. (be)",
      answers: [
        "were"
      ],
      why: "\"Yesterday\" is the past, and \"we\" takes \"were\"."
    },
    {
      t: "match",
      stage: 2,
      step: 5,
      left: [
        "Are you hungry?",
        "Is the shop open?",
        "Were they at the party?",
        "Was Meera late?",
        "Do you agree?"
      ],
      right: [
        "Yes, I am.",
        "Yes, it is.",
        "No, they weren't.",
        "No, she wasn't.",
        "Yes, I do."
      ],
      why: "A short answer repeats the helper of the question, with the right person: am, is, were, was, do."
    },
    {
      t: "place",
      stage: 2,
      step: 10,
      words: [
        "My",
        "father",
        "has",
        "ill",
        "since",
        "Sunday."
      ],
      gap: 3,
      word: "been",
      options: [
        "been",
        "be",
        "being"
      ],
      why: "After \"has\", the form is \"been\". With \"since\", it began on Sunday and is still true."
    },
    {
      t: "dictate",
      stage: 3,
      step: 7,
      say: "They weren't at home, but we were.",
      why: "In the middle, \"weren't\" is one quick beat. At the end, \"were\" is strong and full."
    },
    {
      t: "dictate",
      stage: 3,
      step: 10,
      say: "She's been busy since the wedding.",
      why: "Before \"been\", 's is \"has\". You hear only a short z sound."
    },
    {
      t: "say",
      stage: 2,
      text: "Yes, I am. No, I'm not. Yes, it is. No, it isn't.",
      why: "After \"yes\", be is full and strong. After \"no\", the short form is normal.",
      step: 5
    },
    {
      t: "build",
      stage: 3,
      start: "I am Vikram.",
      why: "An introduction is one be-sentence that grows: I am + name, a + job, from + place, with + experience.",
      steps: [
        {
          add: "a backend developer",
          answers: [
            "I am Vikram, a backend developer.",
            "I am Vikram, and I am a backend developer.",
            "I am Vikram. I am a backend developer."
          ],
          bad: [
            "Myself Vikram, a backend developer.",
            "I am Vikram, backend developer."
          ]
        },
        {
          add: "from Vadodara",
          answers: [
            "I am Vikram, a backend developer from Vadodara.",
            "I am Vikram, and I am a backend developer from Vadodara.",
            "I am Vikram. I am a backend developer from Vadodara."
          ],
          bad: [
            "Myself Vikram, a backend developer from Vadodara.",
            "I am Vikram, a backend developer I am from Vadodara."
          ]
        },
        {
          add: "with five years of experience",
          answers: [
            "I am Vikram, a backend developer from Vadodara with five years of experience.",
            "I am Vikram, and I am a backend developer from Vadodara with five years of experience.",
            "I am Vikram. I am a backend developer from Vadodara with five years of experience."
          ],
          bad: [
            "I am Vikram, a backend developer from Vadodara having five years of experience.",
            "I am Vikram, a backend developer from Vadodara with five years experience."
          ]
        }
      ],
      step: 3
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "You join a client call five minutes late. Say who you are and say sorry.",
      plain: "Myself Rohan this side, sorry I late.",
      answers: [
        "This is Rohan. Sorry I'm late.",
        "Hi, this is Rohan. I'm sorry I'm late.",
        "Hello, Rohan here. Sorry I'm late.",
        "Hi everyone, I'm Rohan. Sorry for being late."
      ],
      need: [
        {
          label: "Say who you are: \"This is Rohan\", \"I'm Rohan\" or \"Rohan here\"",
          any: [
            "this is rohan",
            "i am rohan",
            "rohan here",
            "my name is rohan",
            "it is rohan"
          ]
        },
        {
          label: "Say sorry with a verb: \"Sorry I'm late\"",
          any: [
            "i am late",
            "am late",
            "for being late",
            "to be late",
            "for joining late",
            "i joined late",
            "for the delay",
            "i was late",
            "to join late",
            "for coming late",
            "for coming in late",
            "i am a bit late",
            "i am a little late",
            "i am joining late",
            "i am running late",
            "i have joined late",
            "i am a few minutes late",
            "i am five minutes late",
            "for my late arrival",
            "to be joining late"
          ]
        }
      ],
      avoid: [
        {
          label: "Do not start with \"Myself\": say \"This is Rohan\" or \"I'm Rohan\"",
          any: [
            "myself rohan",
            "myself is rohan"
          ]
        },
        {
          label: "\"this side\" is a habit: say \"This is Rohan\"",
          any: [
            "this side"
          ]
        }
      ],
      bad: [
        "Myself Rohan. Sorry I am late.",
        "Rohan this side. Sorry I am late.",
        "This is Rohan. Sorry I late."
      ],
      why: "On a call, name yourself with \"This is\" or \"I'm\". \"late\" is an adjective, so it needs be: I am late.",
      step: 3
    },
    {
      t: "fix",
      stage: 3,
      step: 10,
      wrong: "The water is off since this morning, and it will back by noon.",
      answers: [
        "The water has been off since this morning, and it will be back by noon.",
        "The water has been off since this morning, and will be back by noon.",
        "The water has been off since morning, and it will be back by noon.",
        "The water has been off since the morning, and it will be back by noon.",
        "The water has been off since this morning. It will be back by noon."
      ],
      why: "With \"since\", something still true takes \"has been\". After \"will\", the word \"back\" needs \"be\"."
    },
    {
      t: "choose",
      stage: 3,
      q: "An interviewer says: \"Tell me about yourself.\" Which start is best?",
      options: [
        "Myself Farhan, having six years experience in backend.",
        "I'm Farhan. I have six years of experience in backend work.",
        "I am Farhan. I am having six years experience in backend."
      ],
      answer: 1,
      why: "Your name takes \"I am\". Experience is something you hold, so it takes \"have\", not \"am having\", and it needs \"of\".",
      step: 9
    },
    {
      t: "choose",
      stage: 1,
      q: "Which sentence says that the repair is going on right now?",
      options: [
        "The car is being repaired.",
        "The car is repaired.",
        "The car was repaired."
      ],
      answer: 0,
      why: "\"Is being repaired\" is in progress now. \"Is repaired\" says it is done, and \"was repaired\" is about the past."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "My grandfather is eighty and he very active.",
      answers: [
        "My grandfather is eighty and he is very active.",
        "My grandfather is eighty and very active.",
        "My grandfather is eighty and is very active.",
        "My grandfather is eighty, but he is very active."
      ],
      why: "The second half has no verb. \"Active\" is not an action, so add \"is\"."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "it",
        "is",
        "very",
        "hot",
        "in",
        "Nagpur",
        "today"
      ],
      answers: [
        "It is very hot in Nagpur today."
      ],
      also: [
        "Today it is very hot in Nagpur.",
        "In Nagpur it is very hot today."
      ],
      why: "For the weather, start with \"It is\". Then the place, then the time."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "Which sentence is complete?",
      options: [
        "Is raining again.",
        "It raining again.",
        "It is raining again."
      ],
      answer: 2,
      why: "You need both small words: \"it\" to start, and \"is\" before the -ing word."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My trousers ___ still wet. (am, is or are)",
      answers: [
        "are"
      ],
      why: "\"Trousers\" is always more than one in English, so: are."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I'm hungry, but the children ___. They ate at five.",
      answers: [
        "aren't",
        "are not"
      ],
      why: "The children are \"they\", so \"aren't\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My house doesn't far from here.",
      answers: [
        "My house isn't far from here.",
        "My house is not far from here.",
        "My house's not far from here."
      ],
      why: "\"Far\" is not an action, so use \"isn't\", not \"doesn't\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Where the nearest pharmacy is?",
      answers: [
        "Where is the nearest pharmacy?"
      ],
      why: "In a question, \"is\" comes straight after \"where\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "\"What ___ your new flat like?\" \"Small, but very bright.\"",
      answers: [
        "is",
        "'s"
      ],
      why: "One flat, so \"is\". This question asks you to describe it."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "how",
        "old",
        "are",
        "your",
        "twins"
      ],
      end: "?",
      answers: [
        "How old are your twins?"
      ],
      why: "\"How old\" stays together at the front, then \"are\", then the people."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Where you were last night?",
      answers: [
        "Where were you last night?"
      ],
      why: "\"Were\" comes before \"you\" in a question."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "\"Why are you wearing a jacket?\" \"Because I ___.\"",
      options: [
        "have cold",
        "am cold",
        "am a cold"
      ],
      answer: 1,
      why: "\"Cold\" here is how you feel, so \"am cold\". \"I have a cold\" means you are ill."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "My son ___ a fever, so he is not at school today.",
      answers: [
        "has",
        "'s got",
        "has got"
      ],
      why: "A fever is an illness with a name, a noun with \"a\": has."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Introduce yourself and your family in about 40 seconds: your name, where you are from, your job, who is in your family, how old they are, and where you were born.",
      secs: 40,
      checklist: [
        "You started with \"I'm\" or \"My name is\"",
        "Every job had \"a\" or \"an\" before it",
        "Ages had am, is or are, not have"
      ],
      model: "Hello, I'm Vikram. I'm from Vadodara, but I've been in Pune for six years. I'm a software engineer, and my wife is a teacher. Our son is seven, and he's very fond of cricket. My parents are in Vadodara. I was born there too. My father is seventy, and he's still very active."
    },
    {
      kind: "write",
      ask: "Write a short status message with five be-sentences: one thing that is ready, one that is not, one that was a problem yesterday, one that will be ready soon, and one that has been open for some time.",
      min: 5,
      checklist: [
        "Every sentence has a form of be",
        "After \"will\" you wrote \"be\"",
        "With \"for\" or \"since\" you wrote \"has been\" or \"have been\""
      ],
      model: "The export feature is ready for review. The unit tests aren't complete yet. The staging server was down for two hours yesterday. The fix will be ready by Thursday. The login ticket has been open since Monday, and I am still waiting for the logs."
    }
  ],
  probe: [
    7,
    12,
    28
  ],
  see: [
    "t:agree",
    "t:ask",
    "t:not",
    "t:doing",
    "t:passive",
    "t:have-done",
    "t:there-is",
    "t:a-the",
    "t:pronouns",
    "l:adjective-preposition",
    "u:sn-short-forms",
    "u:sn-weak-forms",
    "u:sp-introduce"
  ],
  advPractice: [
    15,
    30
  ]
};
