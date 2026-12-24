// Grammar topic "make-do". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "make-do",
  name: "Collocations: make, do, take, have, give, get",
  title: "make a mistake, do the work, take a break",
  level: "core",
  hook: "Make something new. Do a job. Take a break or a photo. Have a meal or a meeting. Give to others. Get what comes to you.",
  use: "For the everyday pairs that English fixes for you: make a mistake, do the shopping, take a photo, have lunch, give a hand, get a reply.",
  glance: {
    cols: [
      "Verb",
      "Use it for",
      "Example"
    ],
    rows: [
      [
        "make",
        "something new at the end",
        "I *made* a mistake."
      ],
      [
        "do",
        "a job or an activity",
        "I *did* the shopping."
      ],
      [
        "take",
        "what you use, and how long it needs",
        "Let's *take* a break."
      ],
      [
        "have",
        "meals, meetings, illness, what is yours",
        "I *have* a question."
      ],
      [
        "give",
        "what goes from you to others",
        "She *gave* me some advice."
      ],
      [
        "get",
        "what comes to you, a change, arriving",
        "I *got* a reply."
      ]
    ]
  },
  steps: [
    {
      name: "Make or do: what is the difference?",
      say: [
        "Look at the end of the action. Is there something new, which was not there before? Use *make*. Is it only a job or an activity? Use *do*. When you do not name the action at all, use *do*."
      ],
      tables: [
        {
          cols: [
            "make: something new",
            "do: a job or activity"
          ],
          rows: [
            [
              "*make* dinner (now there is food)",
              "*do* the dishes"
            ],
            [
              "*make* a list",
              "*do* the shopping"
            ],
            [
              "*make* a plan",
              "*do* some work"
            ],
            [
              "*make* a dress",
              "*do* the ironing"
            ]
          ]
        },
        {
          title: "You do not name the action: do",
          cols: [
            "Say",
            "When"
          ],
          rows: [
            [
              "What are you *doing* tomorrow?",
              "You ask about any action."
            ],
            [
              "I'm not *doing* anything special.",
              "No action is named."
            ],
            [
              "*Do* something!",
              "You want any action, quickly."
            ]
          ]
        }
      ],
      not: {
        wrong: "I have to make the cleaning today.",
        right: "I have to do the cleaning today."
      },
      try: [
        {
          q: "I ___ a shopping list, and Kabir ___ the shopping.",
          options: [
            "did / made",
            "made / did",
            "made / made"
          ],
          answer: 1,
          why: "The list is a new thing, so it is made. Shopping is a job, so it is done."
        },
        {
          q: "It's a holiday. I don't want to ___ anything today.",
          options: [
            "do",
            "make"
          ],
          answer: 0,
          why: "No action is named, so use \"do\"."
        },
        {
          q: "Which one leaves something new on the table?",
          options: [
            "doing the cleaning",
            "doing some exercise",
            "making a paper boat"
          ],
          answer: 2,
          why: "The boat was not there before. Cleaning and exercise are activities."
        }
      ]
    },
    {
      name: "Which words go with make?",
      say: [
        "Learn the two words together, as one phrase. The most important one for you: a mistake is always *made*, never done."
      ],
      tables: [
        {
          cols: [
            "Group",
            "Say make with",
            "Example"
          ],
          rows: [
            [
              "Food and drink",
              "tea, coffee, lunch, a cake",
              "I'll *make* some tea."
            ],
            [
              "What you say",
              "a call, a suggestion, a promise, a noise",
              "Can I *make* a quick call?"
            ],
            [
              "What you decide",
              "a decision, a choice, a plan, an appointment",
              "We need to *make* a decision."
            ],
            [
              "What goes wrong",
              "a mistake, an error, a mess",
              "Everyone *makes* mistakes."
            ],
            [
              "What you achieve",
              "progress, an effort, money, friends",
              "She *makes* friends easily."
            ],
            [
              "Fixed phrases",
              "make sure, make sense, make a difference, make the bed",
              "That *makes* sense."
            ]
          ],
          note: "\"Make sure\" means check that it is true. \"Make the bed\" means tidy the sheets."
        }
      ],
      not: {
        wrong: "Sorry, I did a mistake.",
        right: "Sorry, I made a mistake."
      },
      try: [
        {
          q: "Did you ___ an appointment with the dentist?",
          options: [
            "do",
            "give",
            "make"
          ],
          answer: 2,
          why: "An appointment is something you arrange, so you make it."
        },
        {
          q: "Please ___ sure the gas is off.",
          options: [
            "make",
            "do",
            "take"
          ],
          answer: 0,
          why: "\"Make sure\" is a fixed phrase: check it."
        },
        {
          q: "The children are ___ a lot of noise.",
          options: [
            "doing",
            "making"
          ],
          answer: 1,
          why: "Noise is new: it comes out of the action. So it is made."
        }
      ]
    },
    {
      name: "Which words go with do?",
      say: [
        "Use *do* for housework, study, work and exercise. Also learn: do someone a *favour*, and do your *best*."
      ],
      tables: [
        {
          cols: [
            "Group",
            "Say do with",
            "Example"
          ],
          rows: [
            [
              "Housework",
              "the dishes, the laundry, the cooking, the cleaning",
              "Who *does* the laundry?"
            ],
            [
              "Study and work",
              "homework, a course, a job, research",
              "He's *doing* his homework."
            ],
            [
              "Exercise",
              "yoga, exercise, a workout",
              "I *do* yoga at six."
            ],
            [
              "Fixed phrases",
              "a favour, your best, business, well",
              "You *did* well."
            ]
          ]
        },
        {
          title: "\"Do the needful\" is not known outside India: name the job",
          cols: [
            "You want",
            "Say"
          ],
          rows: [
            [
              "a repair",
              "Could you *repair* the lift today?"
            ],
            [
              "a refund",
              "Please *refund* the money by Friday."
            ]
          ]
        }
      ],
      not: {
        wrong: "I made my homework last night.",
        right: "I did my homework last night."
      },
      try: [
        {
          q: "Could you ___ me a favour?",
          options: [
            "do",
            "make",
            "give"
          ],
          answer: 0,
          why: "\"Do someone a favour\" is a fixed phrase. It means help someone."
        },
        {
          q: "Don't worry about the result. Just ___ your best.",
          options: [
            "take",
            "do",
            "make"
          ],
          answer: 1,
          why: "With \"your best\", the verb is \"do\"."
        },
        {
          q: "You write to a hotel in London. Which line will they understand?",
          options: [
            "Kindly do the needful.",
            "Please cancel my booking for 5 May."
          ],
          answer: 1,
          why: "The second person must know the exact job. \"Do the needful\" does not name it."
        }
      ]
    },
    {
      name: "When do I use take?",
      say: [
        "Use *take* for something you use, accept or pick up: a break, a taxi, medicine, a photo. Also use it for time: how long something needs."
      ],
      tables: [
        {
          cols: [
            "Group",
            "Say take with",
            "Example"
          ],
          rows: [
            [
              "Rest",
              "a break, a day off, leave",
              "I *took* a day off."
            ],
            [
              "Travel",
              "a bus, a taxi, a train",
              "Let's *take* a taxi."
            ],
            [
              "Health",
              "medicine, a tablet",
              "*Take* one tablet after food."
            ],
            [
              "Photos and notes",
              "a photo, a picture, notes",
              "She *took* a lovely photo."
            ],
            [
              "What you accept",
              "responsibility, advice, a phone call",
              "I *took* his advice."
            ]
          ],
          note: "\"Take a call\" means answer the phone. In India it can also mean decide. Outside India, say \"decide\"."
        },
        {
          title: "How long? Use it + take",
          cols: [
            "Question",
            "Answer"
          ],
          rows: [
            [
              "How long does it *take*?",
              "It *takes* an hour."
            ],
            [
              "How long did it *take* you?",
              "It *took* me two days."
            ]
          ]
        }
      ],
      not: {
        wrong: "Can you click a photo of the baby?",
        right: "Can you take a photo of the baby?"
      },
      try: [
        {
          q: "___ these tablets twice a day.",
          options: [
            "Eat",
            "Drink",
            "Take"
          ],
          answer: 2,
          why: "In English you take medicine and tablets. You do not \"eat\" them."
        },
        {
          q: "It ___ me forty minutes to walk home.",
          options: [
            "took",
            "made",
            "had"
          ],
          answer: 0,
          why: "For the time something needs, use \"take\": it took me forty minutes."
        },
        {
          q: "You are in Canada. Your friend says, \"Sorry, I have to take this call.\" What will your friend do?",
          options: [
            "decide something",
            "answer the phone",
            "cancel a meeting"
          ],
          answer: 1,
          why: "Outside India, \"take a call\" means answer the phone."
        }
      ]
    },
    {
      name: "When do I use have?",
      say: [
        "Use *have* for meals, for meetings and parties, for illness, and for what is yours. If something is not clear to you, say \"I have a *question*\", not \"a doubt\"."
      ],
      tables: [
        {
          cols: [
            "Group",
            "Say have with",
            "Example"
          ],
          rows: [
            [
              "Food and drink",
              "breakfast, lunch, some tea",
              "I *had* lunch at two."
            ],
            [
              "Events",
              "a meeting, a party, a chat",
              "We *had* a party on Sunday."
            ],
            [
              "Illness",
              "a cold, a fever, a headache",
              "I *have* a headache."
            ],
            [
              "What is yours",
              "a question, a problem, an idea",
              "I *have* an idea."
            ]
          ],
          note: "\"I have\" is for what is yours. \"I'm having\" is for an activity: I'm having lunch. It is also right for trouble that is going on now: I'm having problems with my phone."
        },
        {
          title: "have or take: both are right",
          cols: [
            "Say",
            "Or say"
          ],
          rows: [
            [
              "*have* a break",
              "*take* a break"
            ],
            [
              "*have* a look",
              "*take* a look"
            ],
            [
              "*have* a shower",
              "*take* a shower"
            ],
            [
              "*have* a seat",
              "*take* a seat"
            ]
          ]
        }
      ],
      not: {
        wrong: "I am having a fever since this morning.",
        right: "I have had a fever since this morning."
      },
      try: [
        {
          q: "We usually ___ dinner at nine.",
          options: [
            "take",
            "have"
          ],
          answer: 1,
          why: "With a meal, the usual verb is \"have\". You can also say \"eat\"."
        },
        {
          q: "Excuse me, I ___ a question.",
          options: [
            "have",
            "am having"
          ],
          answer: 0,
          why: "The question is yours, so there is no -ing."
        },
        {
          q: "You tell a teacher in Australia, \"I have a doubt.\" What may the teacher think?",
          options: [
            "You did not hear.",
            "You want to ask something.",
            "You think it may be untrue."
          ],
          answer: 2,
          why: "Outside India, \"doubt\" means you are not sure that something is true. Say \"a question\"."
        }
      ]
    },
    {
      name: "Do I give or take an exam?",
      say: [
        "The student *takes* the exam. The teacher *gives* or sets it. For a job, you *have* an interview. The company interviews you."
      ],
      tables: [
        {
          cols: [
            "Who are you?",
            "Exam or test",
            "Interview"
          ],
          rows: [
            [
              "You answer the questions",
              "I *took* the exam.",
              "I *had* an interview."
            ],
            [
              "You ask the questions",
              "I *set* the exam.",
              "I *interviewed* her."
            ]
          ],
          note: "\"I did a test\" is also right for the student."
        },
        {
          title: "After the exam",
          cols: [
            "What happened",
            "Say"
          ],
          rows: [
            [
              "a good result",
              "I *passed*."
            ],
            [
              "a bad result",
              "I *failed*."
            ],
            [
              "the number",
              "I *got* 82 per cent."
            ]
          ]
        }
      ],
      not: {
        wrong: "My son is giving his exams this month.",
        right: "My son is taking his exams this month."
      },
      try: [
        {
          q: "Neha wants to study in the UK, so she ___ an English test last week.",
          options: [
            "gave",
            "took",
            "made"
          ],
          answer: 1,
          why: "Neha answered the questions, so she took the test."
        },
        {
          q: "\"I have an interview for a job at a bank tomorrow.\" Who is the speaker?",
          options: [
            "the person who wants the job",
            "the bank manager"
          ],
          answer: 0,
          why: "The person who wants the job has an interview."
        },
        {
          q: "My uncle is a teacher. He ___ the maths exam for his class.",
          options: [
            "took",
            "sat",
            "set"
          ],
          answer: 2,
          why: "He wrote the questions, so he set the exam."
        }
      ]
    },
    {
      name: "When do I use give?",
      say: [
        "Use *give* for something that goes from you to another person: help, advice, a call, a lift. Say the person first, then the thing: give *me a hand*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "*Give* me a hand.",
              "Help me."
            ],
            [
              "I'll *give* you a call.",
              "I'll phone you."
            ],
            [
              "She *gave* me a lift.",
              "She took me in her car."
            ],
            [
              "He *gave* me some advice.",
              "He told me what is best."
            ],
            [
              "*Give* me an example.",
              "Show me one case."
            ],
            [
              "I *gave* a talk.",
              "I spoke to a group."
            ]
          ],
          note: "Advice and feedback take no \"a\": some advice, some feedback."
        }
      ],
      not: {
        wrong: "My aunt told me a good advice.",
        right: "My aunt gave me some good advice."
      },
      try: [
        {
          q: "Can you ___ me a lift to the station?",
          options: [
            "make",
            "give",
            "do"
          ],
          answer: 1,
          why: "The lift goes from the driver to you, so it is given."
        },
        {
          q: "\"Could you give me a hand with this sofa?\" What does the speaker want?",
          options: [
            "help",
            "money",
            "a photo"
          ],
          answer: 0,
          why: "\"Give me a hand\" means help me."
        },
        {
          q: "I'll ___ you a call this evening.",
          options: [
            "do",
            "make",
            "give"
          ],
          answer: 2,
          why: "With the person after the verb, use \"give\": give you a call. Without the person: make a call."
        }
      ]
    },
    {
      name: "When do I use get for something that comes to me?",
      say: [
        "Use *get* for what you receive or buy. A message, a gift, a job or permission comes to you, so you *get* it. You do not \"take\" permission."
      ],
      tables: [
        {
          cols: [
            "Meaning",
            "Say get with",
            "Example"
          ],
          rows: [
            [
              "Receive",
              "a message, a reply, a gift",
              "Did you *get* my message?"
            ],
            [
              "Be allowed",
              "permission, approval, leave",
              "I *got* permission from the school."
            ],
            [
              "Win or earn",
              "a job, a chance, good marks",
              "She *got* the job."
            ],
            [
              "Buy or bring",
              "milk, a ticket, a cab",
              "Can you *get* some milk?"
            ]
          ]
        },
        {
          title: "give and get: the two sides",
          cols: [
            "The other person",
            "You"
          ],
          rows: [
            [
              "She *gave* me a gift.",
              "I *got* a gift."
            ],
            [
              "He *gave* permission.",
              "I *got* permission."
            ]
          ]
        }
      ],
      not: {
        wrong: "I took permission from my father.",
        right: "I got permission from my father."
      },
      try: [
        {
          q: "I ___ a lovely gift from my cousin.",
          options: [
            "got",
            "gave"
          ],
          answer: 0,
          why: "\"From my cousin\" shows that the gift came to you: got."
        },
        {
          q: "We need to ___ permission from the landlord first.",
          options: [
            "take",
            "make",
            "get"
          ],
          answer: 2,
          why: "The landlord gives permission, and you get it."
        },
        {
          q: "\"Can you get some bread on your way home?\" What should you do?",
          options: [
            "bake bread",
            "buy bread",
            "eat bread"
          ],
          answer: 1,
          why: "Here \"get\" means buy it and bring it."
        }
      ]
    },
    {
      name: "What do \"get better\" and \"get home\" mean?",
      say: [
        "Before a describing word, *get* means become: get tired. Before a place, it means arrive: get *to* the airport. With home, here and there, leave out \"to\"."
      ],
      tables: [
        {
          title: "Become",
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "It's *getting* late.",
              "It is becoming late."
            ],
            [
              "I *got* tired.",
              "I became tired."
            ],
            [
              "He *got* angry.",
              "He became angry."
            ],
            [
              "I hope you *get* better soon.",
              "I hope you become well."
            ]
          ]
        },
        {
          title: "Arrive",
          cols: [
            "With to",
            "Without to"
          ],
          rows: [
            [
              "get *to* the airport",
              "get *home*"
            ],
            [
              "get *to* work",
              "get *here*"
            ],
            [
              "get *to* Chennai",
              "get *there*"
            ]
          ],
          note: "\"Reach\" never takes \"to\": we reached the airport."
        }
      ],
      not: {
        wrong: "We reached to the station at six.",
        right: "We reached the station at six."
      },
      try: [
        {
          q: "Call me when you ___ home.",
          options: [
            "get to",
            "get",
            "reach to"
          ],
          answer: 1,
          why: "\"Home\" takes no \"to\": get home."
        },
        {
          q: "How do I ___ the museum?",
          options: [
            "get to",
            "get",
            "reach to"
          ],
          answer: 0,
          why: "The museum is a place, so say \"get to\". After \"reach\" there is no \"to\"."
        },
        {
          q: "\"The soup is getting cold.\" What does this mean?",
          options: [
            "Someone is bringing the soup.",
            "The soup was always cold.",
            "The soup is less hot every minute."
          ],
          answer: 2,
          why: "Before a describing word, \"get\" means become."
        }
      ]
    },
    {
      name: "How do these verbs change?",
      say: [
        "All six change their form in the past. For \"no\" and for questions, put *don't*, *doesn't*, *didn't*, *do*, *does* or *did* before the plain verb. This is also true for \"do\" itself."
      ],
      tables: [
        {
          cols: [
            "Every day",
            "he, she, it",
            "Yesterday",
            "After have"
          ],
          rows: [
            [
              "make",
              "makes",
              "*made*",
              "*made*"
            ],
            [
              "do",
              "does",
              "*did*",
              "*done*"
            ],
            [
              "take",
              "takes",
              "*took*",
              "*taken*"
            ],
            [
              "have",
              "has",
              "*had*",
              "*had*"
            ],
            [
              "give",
              "gives",
              "*gave*",
              "*given*"
            ],
            [
              "get",
              "gets",
              "*got*",
              "*got*"
            ]
          ],
          note: "Americans often say \"gotten\" after have."
        },
        {
          title: "No and questions",
          cols: [
            "Say no",
            "Ask"
          ],
          rows: [
            [
              "I *don't do* the cooking.",
              "What *do* you *do* on Sundays?"
            ],
            [
              "She *doesn't take* sugar.",
              "*Does* she *take* sugar?"
            ],
            [
              "We *didn't make* a plan.",
              "*Did* you *make* a plan?"
            ]
          ]
        }
      ],
      not: {
        wrong: "I didn't made any plans.",
        right: "I didn't make any plans."
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "Have you ___ your medicine?",
          options: [
            "took",
            "taken",
            "take"
          ],
          answer: 1,
          why: "After \"have\", use the last form in the table: taken."
        },
        {
          q: "He ___ the dishes. His sister does them.",
          options: [
            "doesn't do",
            "doesn't",
            "not does"
          ],
          answer: 0,
          why: "You need both: \"doesn't\" for the \"no\", and \"do\" for the job."
        },
        {
          q: "What did they ___ you for your birthday?",
          options: [
            "gave",
            "given",
            "give"
          ],
          answer: 2,
          why: "After \"did\", the verb is plain: give."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I'll make the tea.",
        "Whose turn is it to do the dishes?",
        "Can you give me a hand?",
        "Did you make the bed?"
      ]
    },
    {
      name: "Going out and travelling",
      ex: [
        "Could you take a photo of us?",
        "How long does it take by metro?",
        "What time do we get there?",
        "Let's get something to eat."
      ]
    },
    {
      name: "At the doctor",
      ex: [
        "I've got a cold.",
        "I took a tablet this morning.",
        "It's getting worse at night.",
        "I'd like to make an appointment."
      ]
    },
    {
      name: "At work",
      ex: [
        "I have a quick question.",
        "Let's take a ten-minute break.",
        "I'll get back to you by five.",
        "We're making good progress."
      ]
    }
  ],
  talk: {
    title: "A short talk: before a birthday party",
    lines: [
      [
        "Farah",
        "Are you busy? Can you *do* me a favour?"
      ],
      [
        "Vikram",
        "Sure. I'm just *having* some tea."
      ],
      [
        "Farah",
        "Could you *get* some candles? I *made* a list, but I forgot them."
      ],
      [
        "Vikram",
        "No problem. How long will the cake *take*?"
      ],
      [
        "Farah",
        "An hour. I *made* a mistake with the first one."
      ],
      [
        "Vikram",
        "It happens. Shall I *do* the dishes when I *get* back?"
      ],
      [
        "Farah",
        "Yes, please! And my brother can *take* the photos."
      ],
      [
        "Vikram",
        "Good. I'll *give* him a call now."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Saying what you produced or decided",
        r: "Use \"make\": a new thing comes out of it.",
        ex: [
          "I made a list of the open bugs.",
          "We made two changes to the schema."
        ]
      },
      {
        name: "Saying what work you carried out",
        r: "Use \"do\": it names the work or the activity, and nothing new comes out.",
        ex: [
          "I did the testing yesterday.",
          "We did the research before we made the decision."
        ]
      },
      {
        name: "Breaks, leave, notes and exams",
        r: "Use \"take\": you use it or accept it. \"take\" also says how long a thing needs.",
        ex: [
          "Let's take a ten-minute break.",
          "I am taking the AWS exam on Saturday.",
          "The migration took two hours."
        ]
      },
      {
        name: "Meetings, calls, questions and ideas",
        r: "Use \"have\": you are in it, or it is yours.",
        ex: [
          "We have a call with the client at three.",
          "I have a question about the design."
        ]
      },
      {
        name: "Demos, talks, feedback and updates from you",
        r: "Use \"give\": it goes from you to other people.",
        ex: [
          "Anita gave a demo to the client.",
          "Let me give you an example."
        ]
      },
      {
        name: "Approval, access and replies that come to you",
        r: "Use \"get\": it comes to you.",
        ex: [
          "I got approval from my manager.",
          "Did you get a reply from the vendor?"
        ]
      }
    ],
    no: [
      {
        name: "Forcing or causing an action",
        ex: "The auditor made us redo the report.",
        t: "let-make"
      },
      {
        name: "Arranging for someone to do a job",
        ex: "I got the laptop repaired.",
        t: "get-done"
      },
      {
        name: "One strong verb, where it is shorter",
        ex: "We decided to roll back.",
        t: "word-forms"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "the verb",
      what: "the noun it owns"
    },
    frames: [
      {
        tab: "make",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "made"
          ],
          [
            "what",
            "a mistake"
          ]
        ],
        end: ".",
        say: "I made a mistake.",
        note: "\"Make\" when a new thing comes out of it: a mistake, a plan, a decision. Many say \"did a mistake\"."
      },
      {
        tab: "do",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "did"
          ],
          [
            "what",
            "the testing"
          ]
        ],
        end: ".",
        say: "I did the testing.",
        note: "\"Do\" for work and activity: the work, a task, the testing, research."
      },
      {
        tab: "take",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "took"
          ],
          [
            "what",
            "the AWS exam"
          ]
        ],
        end: ".",
        say: "I took the AWS exam.",
        note: "The person who answers the questions takes the exam. The examiner sets it. Many say \"I gave the exam\"."
      },
      {
        tab: "have",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "have"
          ],
          [
            "what",
            "a question"
          ]
        ],
        end: ".",
        say: "I have a question.",
        note: "You have a question, a call, a meeting, a problem. Many say \"I am having a doubt\"."
      },
      {
        tab: "get",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "got"
          ],
          [
            "what",
            "approval"
          ]
        ],
        end: ".",
        say: "I got approval.",
        note: "What comes to you, you get: approval, feedback, a reply, access. Many say \"took approval\"."
      }
    ]
  },
  form: [
    [
      "make: a new thing comes out of it",
      "a mistake, a decision, a plan, a change, a list, a suggestion, a call, an effort, progress, money, a difference, sense, sure",
      "I made a mistake in the config."
    ],
    [
      "do: work and activity",
      "the work, a task, a job, the testing, a review, research, a course, business, your best, a favour, well",
      "She did the testing and did it well."
    ],
    [
      "take: you use it or accept it",
      "a break, a look, notes, time, a day off, leave, an exam, a test, a screenshot, responsibility, ownership",
      "I took a day off to take the exam."
    ],
    [
      "have: you are in it, or it is yours",
      "a meeting, a call, lunch, a look, a question, a problem, an idea, an interview, a word with someone",
      "We had a meeting and then had lunch."
    ],
    [
      "give: it goes from you to other people",
      "a presentation, a talk, a demo, feedback, an update, an example, advice, a hand, someone a call",
      "Priya gave a demo and I gave her feedback."
    ],
    [
      "get: it comes to you",
      "approval, permission, access, feedback, a reply, an email, an offer, a result, a chance",
      "I got approval from my manager."
    ],
    [
      "get: become, or arrive",
      "get ready, better, worse, late; get to the office, get home",
      "It is getting late. I got home at ten."
    ],
    [
      "other verbs own their nouns too",
      "meet or miss a deadline, raise a ticket, run a test, fix a bug, solve a problem, ask a question, set a goal, pay attention",
      "We met the deadline."
    ]
  ],
  rules: [
    {
      r: "Many nouns keep their own verb. You meet or miss a deadline, raise a ticket, run a test, solve a problem, set a goal, reach an agreement and pay attention.",
      ex: [
        "We met the deadline with a day to spare.",
        "Please raise a ticket with IT.",
        "I ran the tests twice."
      ],
      not: "We completed the deadline with a day to spare.",
      more: true
    },
    {
      r: "British speakers say \"take a decision\" as well as \"make a decision\", and Indian offices do too. Both are right, so keep the one you use.",
      ex: [
        "The board took the decision last week.",
        "We made the decision together.",
        "Have a look at this. Take a look at this."
      ],
      more: true
    },
    {
      r: "In writing, one strong verb is often shorter than make or do with a noun. \"We decided\" says the same as \"We made a decision\".",
      ex: [
        "We decided to roll back.",
        "She suggested a smaller release.",
        "The team is progressing well."
      ],
      more: true
    },
    {
      r: "\"Make it\" means manage to come, or arrive in time. Use it to say politely that you cannot come.",
      ex: [
        "Sorry, I can't make it on Friday.",
        "We ran, and we just made it.",
        "I hope you can make it to the wedding."
      ],
      more: true
    },
    {
      r: "With \"do\" and \"the\" or \"some\", you can name many jobs with an -ing word: do the packing, do some reading.",
      ex: [
        "I did the packing last night.",
        "She does some painting at weekends."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "One noun, two verbs, two meanings",
      cols: [
        "You are on this side",
        "You are on the other side"
      ],
      rows: [
        [
          "I took the exam.",
          "I set the exam.",
          "Take: you answer the questions. Set: you write them."
        ],
        [
          "I had an interview.",
          "I held an interview.",
          "Have: you are the candidate. Hold: you ask the questions."
        ],
        [
          "I made a call.",
          "I took a call.",
          "Make: you ring someone. Take: you answer the phone."
        ],
        [
          "I gave feedback.",
          "I got feedback.",
          "Give: you say what you think. Get: you hear what others think."
        ],
        [
          "I gave a presentation.",
          "I attended a presentation.",
          "Give: you speak. Attend: you listen."
        ]
      ],
      tip: "In Indian offices, \"take a call\" also means decide. With clients abroad, say \"decide\" or \"make a decision\"."
    },
    {
      title: "Both are right",
      cols: [
        "More British",
        "More American"
      ],
      rows: [
        [
          "Have a look at this.",
          "Take a look at this.",
          "Same meaning."
        ],
        [
          "We took a decision.",
          "We made a decision.",
          "British speakers use both."
        ],
        [
          "I am doing a course in Kubernetes.",
          "I am taking a course in Kubernetes.",
          "Same meaning."
        ],
        [
          "I sat the exam in May.",
          "I took the exam in May.",
          "\"Take\" is understood everywhere."
        ]
      ],
      tip: "Indian offices follow the British side. Both sides are understood everywhere, so keep the one you already use."
    }
  ],
  say: [
    {
      r: "In these pairs the noun carries the stress and the verb is light: made a mis-TAYK, took a BRAYK, did the TEST-ing.",
      ex: [
        "I made a mistake.",
        "We took a break.",
        "She did the testing."
      ]
    },
    {
      r: "The word \"a\" is the weak \"uh\" and joins the verb. \"Have a\" sounds like HAV-uh, \"take a\" like TAY-kuh, \"make a\" like MAY-kuh.",
      ex: [
        "Can I have a word?",
        "Let's take a look.",
        "Can I make a suggestion?"
      ]
    },
    {
      r: "Finish the last sound of the verb. \"Made\" ends in d and \"make\" ends in k. Without that sound, the listener cannot hear past or present.",
      ex: [
        "I made a call.",
        "I make a call every Monday.",
        "We had a meeting."
      ]
    },
    {
      r: "As a noun, \"progress\" has its stress at the front: PROH-gres. As a verb, the stress moves to the end: pruh-GRES.",
      ex: [
        "We made good progress.",
        "The work is progressing well."
      ]
    }
  ],
  traps: [
    {
      wrong: "I did a mistake in the address.",
      right: "I made a mistake in the address.",
      note: "A mistake is always made, never done. An error too. (Step 2)",
      habit: true
    },
    {
      wrong: "My daughter is giving her board exams in March.",
      right: "My daughter is taking her board exams in March.",
      note: "\"Give an exam\" is common in India. Elsewhere it sounds as if she is the teacher. (Step 6)",
      habit: true
    },
    {
      wrong: "We clicked many photos at the wedding.",
      right: "We took many photos at the wedding.",
      note: "\"Click a photo\" is Indian English. Other people take a photo or a picture. (Step 4)",
      habit: true
    },
    {
      wrong: "I took my lunch at one.",
      right: "I had my lunch at one.",
      note: "People abroad may think you carried your lunch somewhere. For eating, say \"had\". (Step 5)",
      habit: true
    },
    {
      wrong: "I am having a doubt about the bill.",
      right: "I have a question about the bill.",
      note: "It is a question, not a doubt. And what is yours takes \"have\", with no -ing. (Step 5)",
      habit: true
    },
    {
      wrong: "I will take permission from the school.",
      right: "I will get permission from the school.",
      note: "Permission and approval come to you, so you get them. You can also ask for them. (Step 8)",
      habit: true
    },
    {
      wrong: "What time did you reach to home?",
      right: "What time did you reach home?",
      note: "\"Reach\" takes no \"to\". You can also say \"get home\". (Step 9)",
      habit: true
    },
    {
      wrong: "We did a good progress this month.",
      right: "We made good progress this month.",
      note: "Progress goes with \"make\", and it takes no \"a\". (Step 2)"
    },
    {
      wrong: "Kindly do the needful.",
      right: "Could you approve my leave request by Friday?",
      note: "The phrase is known in India and almost nowhere else. A named action and a date get a faster answer anywhere.",
      habit: true
    },
    {
      wrong: "I gave an interview at a fintech company yesterday.",
      right: "I had an interview at a fintech company yesterday.",
      note: "The candidate has an interview. In standard English, \"give an interview\" is what a famous person does with a journalist.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      q: "Sorry, I ___ a mistake in the invoice total.",
      options: [
        "did",
        "made",
        "took"
      ],
      answer: 1,
      why: "A mistake is made: make a mistake.",
      step: 2
    },
    {
      t: "choose",
      stage: 1,
      q: "\"Asha made a test for the new joiners. Rohan did the test on Monday.\" Who wrote the questions?",
      options: [
        "Asha",
        "Rohan",
        "Both of them"
      ],
      answer: 0,
      why: "\"Make\" is for a new thing that comes out: Asha produced the test. \"Do\" is the activity: Rohan carried it out. In the same way you do the testing.",
      step: 1
    },
    {
      t: "fill",
      stage: 2,
      q: "Let's ___ a short break and start again at four.",
      answers: [
        "take",
        "have"
      ],
      why: "A break goes with \"take\". British speakers also say \"have a break\".",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I am giving my driving test on Monday.",
      answers: [
        "I am taking my driving test on Monday.",
        "I am sitting my driving test on Monday.",
        "I am doing my driving test on Monday.",
        "I have my driving test on Monday.",
        "I have got my driving test on Monday."
      ],
      why: "The person who is tested takes the test. The examiner gives it.",
      step: 6
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "We ___ a long meeting with the landlord yesterday.",
      options: [
        "made",
        "did",
        "had"
      ],
      answer: 2,
      why: "An event you are in goes with \"have\": have a meeting, a party, a chat."
    },
    {
      t: "fill",
      stage: 2,
      q: "These boxes are heavy. Can you ___ me a hand?",
      answers: [
        "give",
        "lend"
      ],
      why: "\"Give me a hand\" means help me. \"Lend me a hand\" says the same.",
      step: 7
    },
    {
      t: "place",
      stage: 2,
      step: 2,
      words: [
        "Our",
        "son",
        "is",
        "good",
        "progress",
        "in",
        "his",
        "swimming",
        "class."
      ],
      gap: 3,
      word: "making",
      options: [
        "making",
        "doing",
        "taking"
      ],
      why: "Progress goes with \"make\": make progress."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "I",
        "got",
        "a",
        "reply",
        "from",
        "the",
        "school",
        "today"
      ],
      answers: [
        "I got a reply from the school today.",
        "Today I got a reply from the school."
      ],
      why: "A reply comes to you, so you get it: got + a reply + from the sender."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "We could not complete the deadline because of the outage.",
      answers: [
        "We could not meet the deadline because of the outage.",
        "We missed the deadline because of the outage.",
        "We could not make the deadline because of the outage.",
        "We could not hit the deadline because of the outage."
      ],
      why: "You complete the work, but you meet the deadline. If you are late, you miss it."
    },
    {
      t: "choose",
      stage: 2,
      q: "It was raining, so I ___ the office an hour late.",
      options: [
        "got",
        "got to",
        "got at",
        "reached to"
      ],
      answer: 1,
      why: "To arrive at a place is \"get to\" it. \"Reach\" takes no \"to\".",
      step: 9
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I will take approval from my manager today.",
      answers: [
        "I will get approval from my manager today.",
        "I will get my manager's approval today.",
        "I will ask my manager for approval today.",
        "I will seek approval from my manager today.",
        "I will obtain approval from my manager today.",
        "I will ask for approval from my manager today."
      ],
      why: "Approval comes to you, so you get it. \"Take approval\" is a habit.",
      step: 8
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I did a mistake in the hotel booking, but I will make my best to fix it today.",
      answers: [
        "I made a mistake in the hotel booking, but I will do my best to fix it today.",
        "I made a mistake in the hotel booking, but I will try my best to fix it today."
      ],
      why: "A mistake is made. Your best is done: do your best."
    },
    {
      t: "match",
      stage: 1,
      step: 7,
      left: [
        "make",
        "do",
        "take",
        "give",
        "have"
      ],
      right: [
        "a decision, a suggestion, friends",
        "the laundry, a course, your best",
        "a taxi, medicine, responsibility",
        "someone a lift, someone a hand",
        "a headache, a question, an idea"
      ],
      why: "Make something new. Do a job. Take what you use or accept. Give what goes to others. Have what is yours."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "The candidate",
        "The examiner",
        "The interviewer",
        "The speaker"
      ],
      right: [
        "takes the exam.",
        "sets the exam.",
        "holds the interview.",
        "gives the talk."
      ],
      why: "Which verb you use shows which side you are on. The one who is tested takes the exam.",
      step: 6
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Sorry, I ___ a question about the school fees.",
      answers: [
        "have",
        "have got",
        "had",
        "'ve got"
      ],
      why: "A question is yours, so the plain form: I have a question. Not \"am having\"."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I have a doubt. Where do I upload the file?",
      answers: [
        "I have a question. Where do I upload the file?",
        "I have a query. Where do I upload the file?",
        "I have one question. Where do I upload the file?",
        "I have a quick question. Where do I upload the file?",
        "Quick question. Where do I upload the file?"
      ],
      why: "You did not follow something, so it is a question. Abroad, \"a doubt\" means you think something is untrue.",
      step: 5
    },
    {
      t: "choose",
      stage: 1,
      q: "You write to a client in Berlin: \"We will take a call on this on Friday.\" What may the client understand?",
      options: [
        "You will decide on Friday.",
        "You will answer a phone call on Friday.",
        "You will cancel the call on Friday."
      ],
      answer: 1,
      why: "Outside India, \"take a call\" means answer the phone. Write \"We will decide on Friday\".",
      step: 4
    },
    {
      t: "fill",
      stage: 2,
      q: "Thanks for the review. Could you ___ me some feedback on the design too?",
      answers: [
        "give",
        "send",
        "offer"
      ],
      why: "Feedback goes from one person to another, so it is given: give me some feedback.",
      step: 7
    },
    {
      t: "place",
      stage: 2,
      step: 2,
      words: [
        "Please",
        "sure",
        "the",
        "door",
        "is",
        "locked",
        "before",
        "you",
        "leave."
      ],
      gap: 1,
      word: "make",
      options: [
        "make",
        "do",
        "take"
      ],
      why: "\"Make sure\" is a fixed pair. It means check that it is true."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I gave an interview at a product company last week.",
      answers: [
        "I had an interview at a product company last week.",
        "I attended an interview at a product company last week.",
        "I went for an interview at a product company last week.",
        "I interviewed at a product company last week.",
        "I did an interview at a product company last week.",
        "I had an interview with a product company last week.",
        "I interviewed with a product company last week."
      ],
      why: "The candidate has an interview. The company holds it.",
      step: 6
    },
    {
      t: "choose",
      stage: 2,
      q: "She ___ responsibility for the outage and wrote the report herself.",
      options: [
        "took",
        "did",
        "made"
      ],
      answer: 0,
      why: "Responsibility is accepted, so it is taken: take responsibility.",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Can I do a suggestion about the menu?",
      answers: [
        "Can I make a suggestion about the menu?",
        "Can I suggest something about the menu?",
        "Can I give a suggestion about the menu?",
        "Can I offer a suggestion about the menu?"
      ],
      why: "A suggestion is a new thing you produce, so you make it."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "can",
        "I",
        "have",
        "a",
        "quick",
        "word",
        "with",
        "you"
      ],
      end: "?",
      answers: [
        "Can I have a quick word with you?"
      ],
      why: "\"Have a word with someone\" means a short private talk. It is a soft way to start one.",
      step: 5
    },
    {
      t: "dictate",
      stage: 2,
      step: 4,
      say: "Let's take a quick look at the menu.",
      why: "\"Take a\" runs together and sounds like TAY-kuh. Write the two words, then the noun: take a look."
    },
    {
      t: "say",
      stage: 2,
      text: "We made a decision and made good progress.",
      step: 2
    },
    {
      t: "choose",
      stage: 3,
      q: "Which line is right in British and Indian offices, though Americans rarely say it?",
      options: [
        "We did a decision yesterday.",
        "We said a decision yesterday.",
        "We took a decision yesterday."
      ],
      answer: 2,
      why: "\"Take a decision\" is standard British English. \"Make a decision\" is right everywhere."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A ticket for the IT team. Your VPN access has expired and you need it back by Monday. Say exactly what you need.",
      plain: "My VPN access has expired. Kindly do the needful.",
      answers: [
        "My VPN access has expired. Could you renew it by Monday?",
        "My VPN access has expired. Could you please restore it by Monday?",
        "My VPN access has expired. Please renew it by Monday."
      ],
      need: [
        {
          label: "Name the action: renew, restore, extend",
          any: [
            "renew",
            "restore",
            "extend",
            "reactivate",
            "renewed",
            "restored",
            "extended",
            "reactivated",
            "enabled",
            "reinstated",
            "enable",
            "reset",
            "grant",
            "reinstate",
            "activate",
            "unblock",
            "access back",
            "give me access",
            "get access",
            "have access",
            "set up",
            "fix"
          ]
        },
        {
          label: "Say by when",
          any: [
            "monday"
          ]
        }
      ],
      avoid: [
        {
          label: "Name the action in place of \"do the needful\"",
          any: [
            "needful"
          ]
        }
      ],
      bad: [
        "My VPN access has expired. Kindly do the needful.",
        "My VPN access has expired. Please do the needful by Monday.",
        "Kindly do the needful at the earliest."
      ],
      why: "The reader should not have to guess the action. \"Renew it by Monday\" says what and when.",
      step: 3
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "This status update has three verbs that do not belong to their nouns. Say it again with the right verbs.",
      plain: "I did a mistake in the script, but I took approval for the fix and we did good progress today.",
      answers: [
        "I made a mistake in the script, but I got approval for the fix and we made good progress today.",
        "I made a mistake in the script, but I got approval for the fix, and we made good progress today."
      ],
      need: [
        {
          label: "make + a mistake",
          re: "\\bma(de|ke) (a|an|one) (small |silly |big )?(mistake|error)"
        },
        {
          label: "get + approval",
          re: "\\b(got|have|received|obtained|have got) (the |my manager's |an? )?approval|\\b(was|is|has been|got) approved"
        },
        {
          label: "make + progress",
          re: "\\bma(de|king|ke) ((very |really )?[a-z]+ )?progress"
        }
      ],
      avoid: [
        {
          label: "A mistake is made, approval is got, progress is made",
          any: [
            "did a mistake",
            "took approval",
            "taken approval",
            "did good progress",
            "did progress",
            "done a mistake",
            "did a good progress"
          ]
        }
      ],
      bad: [
        "I did a mistake in the script, but I took approval for the fix and we did good progress today.",
        "I made a mistake in the script, but I took approval for the fix and we made good progress today.",
        "I made a mistake in the script, but I got approval for the fix and we did good progress today."
      ],
      why: "Three fixed pairs: make a mistake, get approval, make progress.",
      step: 8
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "We had a meeting.",
      steps: [
        {
          add: "with the teacher",
          answers: [
            "We had a meeting with the teacher."
          ],
          bad: [
            "We did a meeting with the teacher.",
            "We had meeting with the teacher."
          ]
        },
        {
          add: "and made a plan for the exams",
          answers: [
            "We had a meeting with the teacher and made a plan for the exams."
          ],
          bad: [
            "We had a meeting with the teacher and did a plan for the exams.",
            "We had a meeting with the teacher and made plan for the exams."
          ]
        },
        {
          add: "after she gave us some advice",
          answers: [
            "We had a meeting with the teacher and made a plan for the exams after she gave us some advice.",
            "After she gave us some advice, we had a meeting with the teacher and made a plan for the exams."
          ],
          bad: [
            "We had a meeting with the teacher and made a plan for the exams after she gave us an advice.",
            "We had a meeting with the teacher and made a plan for the exams after she told us some advice."
          ]
        }
      ],
      why: "Three pairs in one line: have a meeting, make a plan, give advice."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "I gave the exam on Saturday and I think I did many mistakes.",
      answers: [
        "I took the exam on Saturday and I think I made many mistakes.",
        "I took the exam on Saturday and I think I made a lot of mistakes.",
        "I took the exam on Saturday and I think I made lots of mistakes.",
        "I took the exam on Saturday and I think I made some mistakes.",
        "I took the exam on Saturday and I think I made a few mistakes.",
        "I took the exam on Saturday and I think I made too many mistakes.",
        "I sat the exam on Saturday and I think I made many mistakes.",
        "I sat the exam on Saturday and I think I made a lot of mistakes.",
        "I sat the exam on Saturday and I think I made lots of mistakes.",
        "I sat the exam on Saturday and I think I made some mistakes.",
        "I sat the exam on Saturday and I think I made a few mistakes.",
        "I sat the exam on Saturday and I think I made too many mistakes.",
        "I did the exam on Saturday and I think I made many mistakes.",
        "I did the exam on Saturday and I think I made a lot of mistakes.",
        "I did the exam on Saturday and I think I made lots of mistakes.",
        "I did the exam on Saturday and I think I made some mistakes.",
        "I did the exam on Saturday and I think I made a few mistakes.",
        "I did the exam on Saturday and I think I made too many mistakes."
      ],
      why: "Two pairs: take an exam, make a mistake."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "\"What did you ___ at the weekend?\" \"Nothing special.\"",
      answers: [
        "do"
      ],
      why: "No action is named, so use \"do\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "My husband ___ dinner, and then I ___ the dishes.",
      options: [
        "did / made",
        "made / made",
        "made / did"
      ],
      answer: 2,
      why: "Dinner is something new: made. The dishes are a job: did."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "I have to make some work on Sunday.",
      answers: [
        "I have to do some work on Sunday.",
        "I have some work to do on Sunday.",
        "I have to work on Sunday."
      ],
      why: "Work is an activity, so you do it."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Please don't ___ a noise. The baby is asleep. (make or do)",
      answers: [
        "make"
      ],
      why: "A noise is something new that comes out: make a noise."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Can you make me a favour?",
      answers: [
        "Can you do me a favour?",
        "Can you do a favour for me?",
        "Could you do me a favour?"
      ],
      why: "With \"a favour\", the verb is always \"do\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "who",
        "does",
        "the",
        "cooking",
        "in",
        "your",
        "house"
      ],
      end: "?",
      answers: [
        "Who does the cooking in your house?"
      ],
      also: [
        "In your house who does the cooking?"
      ],
      why: "Cooking is a job here, so: do the cooking. After \"who\", say \"does\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Can you please click a photo of us?",
      answers: [
        "Can you please take a photo of us?",
        "Can you take a photo of us, please?",
        "Can you please take our photo?",
        "Can you please take a picture of us?",
        "Can you please take our picture?",
        "Can you take a photo of us?"
      ],
      why: "You take a photo. \"Click a photo\" is used only in India."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "how",
        "long",
        "does",
        "it",
        "take",
        "by",
        "bus"
      ],
      end: "?",
      answers: [
        "How long does it take by bus?"
      ],
      also: [
        "By bus how long does it take?"
      ],
      why: "For time, ask: How long + does it take."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I took a heavy breakfast this morning.",
      answers: [
        "I had a heavy breakfast this morning.",
        "I ate a heavy breakfast this morning.",
        "I had a big breakfast this morning.",
        "I ate a big breakfast this morning."
      ],
      why: "With a meal, use \"have\" or \"eat\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "\"Did you ___ my message?\" \"Yes, I read it this morning.\"",
      answers: [
        "get",
        "receive",
        "see"
      ],
      why: "A message comes to you, so you get it."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "We reached to the airport very early.",
      answers: [
        "We reached the airport very early.",
        "We got to the airport very early.",
        "We arrived at the airport very early."
      ],
      why: "\"Reach\" takes no \"to\", but \"get\" does: get to the airport."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "It's ___ dark. Let's go home.",
      answers: [
        "getting",
        "becoming",
        "growing"
      ],
      why: "Before a describing word, \"get\" means become: it's getting dark."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "What time did you ___ home last night?",
      options: [
        "get",
        "get to",
        "reach to"
      ],
      answer: 0,
      why: "Before \"home\", leave out \"to\": get home."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I didn't took any photos on the trip.",
      answers: [
        "I didn't take any photos on the trip.",
        "I haven't taken any photos on the trip.",
        "I took no photos on the trip."
      ],
      why: "After \"didn't\", the verb is plain: take."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "What time you have lunch?",
      answers: [
        "What time do you have lunch?",
        "What time did you have lunch?",
        "What time will you have lunch?",
        "What time are you having lunch?",
        "At what time do you have lunch?",
        "When do you have lunch?"
      ],
      why: "A question with \"have lunch\" needs a helper: do you have, or did you have."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Have you ___ your homework yet? (do)",
      answers: [
        "done"
      ],
      why: "After \"have\", the form is \"done\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "She has ___ a lot of new friends in Kochi. (make)",
      answers: [
        "made"
      ],
      why: "After \"has\", use \"made\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write about last weekend at home. Say what you made, what jobs you did, what you had to eat, and how long one thing took.",
      min: 5,
      checklist: [
        "\"make\" with something new, and \"do\" with a job",
        "\"have\" with a meal, and \"take\" with time or photos",
        "Past forms: made, did, had, took, got"
      ],
      model: "On Saturday I got up late and had a big breakfast. Then I did the laundry, and my wife did the shopping. We made pasta for lunch. It took an hour, and I made a mess in the kitchen. In the evening we took the children to the park and took some photos. We got home at eight."
    },
    {
      kind: "speak",
      ask: "Say aloud how your last exam or interview went. What did you do to prepare? What mistakes did you make? What feedback did you get?",
      secs: 45,
      checklist: [
        "\"took\" the exam or \"had\" the interview, never \"gave\"",
        "\"made\" notes or mistakes, and \"did\" a course or practice",
        "Stress on the noun, with a weak \"a\" before it"
      ],
      model: "I had an interview at a product company last month. To prepare, I did an online course and took notes on system design. I made a list of my past projects. In the interview I made one mistake in the coding round, but I did my best. A week later I got good feedback and an offer."
    }
  ],
  probe: [
    4,
    11,
    12
  ],
  see: [
    "t:get-done",
    "t:let-make",
    "t:word-forms",
    "t:nouns",
    "t:said-told",
    "l:collocations",
    "l:uncountable-nouns"
  ],
  advPractice: [
    9,
    26
  ]
};
