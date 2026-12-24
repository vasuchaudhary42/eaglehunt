// Grammar topic "noun-with". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every pairing of the choices, for a fix item with independent corrections.
const pairs = (a, b, f) => a.flatMap(x => b.map(y => f(x, y)));

module.exports = {
  v: 2,
  id: "noun-with",
  name: "Nouns with prepositions",
  title: "a reason for, a solution to, an impact on",
  level: "next",
  needs: [
    "verb-with"
  ],
  hook: "The noun chooses the small word after it: a reason for, the cause of, an answer to, a problem with, an effect on, a rise in.",
  use: "To name a problem, a reason, a change or an answer and then say what it is about.",
  glance: {
    cols: [
      "Small word",
      "Nouns that take it",
      "Example"
    ],
    rows: [
      [
        "for",
        "reason, need, request, cure",
        "the reason *for* the delay"
      ],
      [
        "of",
        "cause, price, lack, photo",
        "the price *of* rice"
      ],
      [
        "to",
        "answer, solution, key, invitation",
        "the key *to* the house"
      ],
      [
        "with",
        "problem, trouble, help",
        "a problem *with* my phone"
      ],
      [
        "about",
        "question, complaint, film",
        "a question *about* the bill"
      ],
      [
        "on",
        "effect, advice, discount",
        "an effect *on* my sleep"
      ],
      [
        "in",
        "rise, fall, change, interest",
        "a rise *in* prices"
      ],
      [
        "between",
        "difference, choice",
        "the difference *between* them"
      ]
    ]
  },
  steps: [
    {
      name: "Is it the same word as after the verb?",
      say: [
        "Often not. Many verbs take nothing, but the noun made from them needs a small word. So learn the noun and its small word as one piece."
      ],
      tables: [
        {
          cols: [
            "The verb",
            "The noun"
          ],
          rows: [
            [
              "We *discussed* the wedding.",
              "We had a *discussion about* the wedding."
            ],
            [
              "She *answered* my question.",
              "There was no *answer to* my question."
            ],
            [
              "He *visited* Agra.",
              "It was his first *visit to* Agra."
            ],
            [
              "I *requested* a refund.",
              "I sent a *request for* a refund."
            ],
            [
              "They *invited* us to a party.",
              "We got an *invitation to* a party."
            ],
            [
              "Smoke *affects* your lungs.",
              "Smoke has an *effect on* your lungs."
            ]
          ],
          note: "\"Affect\" with a is the verb. \"Effect\" with e is the noun. In formal English, \"a discussion of\" and \"a discussion on\" are right too."
        }
      ],
      not: {
        wrong: "We had a discussion the school trip.",
        right: "We had a discussion about the school trip."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "We ___ the rent with the owner.",
          options: [
            "discussed about",
            "discussed",
            "discussion"
          ],
          answer: 1,
          why: "Here you need the verb, and \"discuss\" takes nothing."
        },
        {
          q: "Thank you for the ___ your home.",
          options: [
            "invitation to",
            "invite"
          ],
          answer: 0,
          why: "The noun is \"invitation\", and it takes \"to\"."
        },
        {
          q: "Too much sugar has a bad ___ children.",
          options: [
            "affect on",
            "effect on",
            "effect"
          ],
          answer: 1,
          why: "After \"a bad\" comes the noun: effect, with \"on\"."
        }
      ]
    },
    {
      name: "Which nouns take for?",
      say: [
        "Use *for* when the noun is about why, or about what someone needs or wants: a reason for, a need for, a request for, a cure for."
      ],
      tables: [
        {
          cols: [
            "Noun",
            "Example"
          ],
          rows: [
            [
              "reason for",
              "What is the *reason for* your visit?"
            ],
            [
              "need for",
              "There is no *need for* a taxi."
            ],
            [
              "request for",
              "They got a *request for* a bigger room."
            ],
            [
              "cure for, medicine for",
              "Is there a *cure for* a cold?"
            ],
            [
              "recipe for",
              "I have a good *recipe for* fish curry."
            ],
            [
              "demand for",
              "The *demand for* mangoes goes up in May."
            ],
            [
              "responsibility for",
              "Who takes *responsibility for* the damage?"
            ]
          ]
        }
      ],
      not: {
        wrong: "What is the reason of your visit?",
        right: "What is the reason for your visit?"
      },
      try: [
        {
          q: "Do you have any medicine ___ a sore throat?",
          options: [
            "for",
            "of",
            "about"
          ],
          answer: 0,
          why: "You need it to help with something: medicine for."
        },
        {
          q: "There is a great need ___ clean water here.",
          options: [
            "of",
            "for"
          ],
          answer: 1,
          why: "A need is \"for\" something. The phrase \"in need of\" is different."
        },
        {
          q: "She gave no reason ___ being late.",
          options: [
            "of",
            "to",
            "for"
          ],
          answer: 2,
          why: "A reason is \"for\" something, and a verb after it takes -ing."
        }
      ]
    },
    {
      name: "Which nouns take of?",
      say: [
        "Use *of* when the noun is a part, a picture, an amount or a cause: the end of, a photo of, a lack of, the cause of."
      ],
      tables: [
        {
          cols: [
            "Noun",
            "Example"
          ],
          rows: [
            [
              "cause of",
              "What was the *cause of* the fire?"
            ],
            [
              "price of, cost of",
              "The *price of* petrol has gone up."
            ],
            [
              "lack of",
              "I am tired from *lack of* sleep."
            ],
            [
              "photo of, picture of",
              "Here is a *photo of* my parents."
            ],
            [
              "copy of",
              "Please bring a *copy of* your passport."
            ],
            [
              "example of",
              "Can you give me an *example of* that?"
            ],
            [
              "fear of",
              "He has a *fear of* flying."
            ]
          ]
        },
        {
          title: "Nearly the same idea",
          cols: [
            "for",
            "of"
          ],
          rows: [
            [
              "the *reason for* the noise",
              "the *cause of* the noise"
            ],
            [
              "a *need for* help",
              "a *lack of* help"
            ]
          ]
        }
      ],
      not: {
        wrong: "What was the reason of the fire?",
        right: "What was the cause of the fire?"
      },
      try: [
        {
          q: "Can I see a photo ___ your new house?",
          options: [
            "from",
            "about",
            "of"
          ],
          answer: 2,
          why: "A photo or a picture shows something: a photo of."
        },
        {
          q: "The plants died from a lack ___ water.",
          options: [
            "of",
            "for"
          ],
          answer: 0,
          why: "\"Lack\" takes \"of\": there was not enough water."
        },
        {
          q: "The police know the ___ of the accident.",
          options: [
            "reason",
            "cause"
          ],
          answer: 1,
          why: "\"Cause\" takes \"of\". \"Reason\" takes \"for\"."
        }
      ]
    },
    {
      name: "Which nouns take to?",
      say: [
        "Use *to* when the noun leads somewhere: an answer to a question, a solution to a problem, a key to a door, a visit to a place."
      ],
      tables: [
        {
          cols: [
            "Noun",
            "Example"
          ],
          rows: [
            [
              "answer to",
              "I don't know the *answer to* that."
            ],
            [
              "solution to",
              "There is no easy *solution to* this problem."
            ],
            [
              "key to",
              "Where is the *key to* the back door?"
            ],
            [
              "access to",
              "Guests have *access to* the pool."
            ],
            [
              "invitation to",
              "Did you get an *invitation to* the wedding?"
            ],
            [
              "visit to, trip to",
              "We planned a *trip to* Ooty."
            ],
            [
              "damage to",
              "There was no *damage to* the car."
            ]
          ],
          note: "You will also hear \"a solution for\" and \"a key for\". \"To\" is always safe."
        }
      ],
      not: {
        wrong: "Guests do not have access of the kitchen.",
        right: "Guests do not have access to the kitchen."
      },
      try: [
        {
          q: "What is the answer ___ question five?",
          options: [
            "of",
            "to",
            "for"
          ],
          answer: 1,
          why: "An answer goes \"to\" a question."
        },
        {
          q: "We don't have access ___ the garden.",
          options: [
            "to",
            "of"
          ],
          answer: 0,
          why: "\"Access\" as a noun takes \"to\"."
        },
        {
          q: "A new bridge is the best solution ___ the traffic problem.",
          options: [
            "of",
            "on",
            "to"
          ],
          answer: 2,
          why: "A solution is \"to\" a problem. \"A solution for\" is also heard, but never \"of\"."
        }
      ]
    },
    {
      name: "Do I say a problem with or a question about?",
      say: [
        "Use *with* for something that does not work well: a problem with the tap. Use *about* for a topic: a question about the bill. A meeting is *with* a person, *about* a topic."
      ],
      tables: [
        {
          cols: [
            "with",
            "about"
          ],
          rows: [
            [
              "a *problem with* the tap",
              "a *question about* the bill"
            ],
            [
              "*trouble with* my back",
              "a *complaint about* the noise"
            ],
            [
              "*help with* my homework",
              "*information about* trains"
            ],
            [
              "an *appointment with* the doctor",
              "a *film about* cricket"
            ],
            [
              "a *meeting with* the teacher",
              "a *discussion about* the fees"
            ]
          ],
          note: "A difference or a choice is \"between\" two things: the difference between rice and wheat."
        },
        {
          title: "A doubt or a question?",
          cols: [
            "Say",
            "It means"
          ],
          rows: [
            [
              "I have a *question about* the form.",
              "You want to ask something."
            ],
            [
              "I have *doubts about* the plan.",
              "You think it may be wrong or bad."
            ]
          ]
        }
      ],
      not: {
        wrong: "I have a doubt in the form. Can I ask you?",
        right: "I have a question about the form. Can I ask you?"
      },
      try: [
        {
          q: "There is a problem ___ our water heater.",
          options: [
            "with",
            "of",
            "on"
          ],
          answer: 0,
          why: "Something that does not work well: a problem with."
        },
        {
          q: "She made a complaint ___ the food.",
          options: [
            "with",
            "about"
          ],
          answer: 1,
          why: "The food is the topic of the complaint."
        },
        {
          q: "You want to ask the teacher something. You say: \"I have ___.\"",
          options: [
            "a doubt",
            "a question"
          ],
          answer: 1,
          why: "In India \"a doubt\" often means a question. Elsewhere it means that you are not sure something is right."
        }
      ]
    },
    {
      name: "Which nouns take on?",
      say: [
        "Use *on* when one thing touches or changes another: an effect on, an impact on. Use it also for *advice on* something and a *discount on* a price."
      ],
      tables: [
        {
          cols: [
            "Noun",
            "Example"
          ],
          rows: [
            [
              "effect on, impact on",
              "Late dinners have a bad *effect on* my sleep."
            ],
            [
              "influence on",
              "His uncle was a big *influence on* him."
            ],
            [
              "advice on",
              "Can you give me some *advice on* schools?"
            ],
            [
              "feedback on",
              "Thanks for your *feedback on* my speech."
            ],
            [
              "discount on",
              "Is there a *discount on* these shoes?"
            ],
            [
              "tax on",
              "There is a high *tax on* cars."
            ],
            [
              "news on, update on",
              "Is there any *news on* your visa?"
            ]
          ],
          note: "\"About\" is also right after advice, feedback and news."
        }
      ],
      not: {
        wrong: "The noise has a bad effect to the baby.",
        right: "The noise has a bad effect on the baby."
      },
      try: [
        {
          q: "We got a ten per cent discount ___ the fridge.",
          options: [
            "of",
            "on",
            "in"
          ],
          answer: 1,
          why: "A discount is \"on\" the thing you buy. \"Of\" would give the amount: a discount of ten per cent."
        },
        {
          q: "The new road had a big impact ___ our village.",
          options: [
            "on",
            "over",
            "to"
          ],
          answer: 0,
          why: "An impact is \"on\" something."
        },
        {
          q: "I need some advice ___ buying a flat.",
          options: [
            "to",
            "on"
          ],
          answer: 1,
          why: "Advice is \"on\" or \"about\" a topic."
        }
      ]
    },
    {
      name: "A rise in or a rise of?",
      say: [
        "After words for a change, *in* names the thing that changed. *Of* gives the amount. *Interest* also takes *in*."
      ],
      tables: [
        {
          cols: [
            "in + what changed",
            "of + how much"
          ],
          rows: [
            [
              "a *rise in* prices",
              "a *rise of* ten rupees"
            ],
            [
              "an *increase in* rent",
              "an *increase of* five per cent"
            ],
            [
              "a *fall in* temperature",
              "a *fall of* six degrees"
            ],
            [
              "a *drop in* sales",
              "a *drop of* half"
            ]
          ]
        },
        {
          title: "More nouns with in",
          cols: [
            "Noun",
            "Example"
          ],
          rows: [
            [
              "change in",
              "There is a *change in* the weather."
            ],
            [
              "interest in",
              "She has no *interest in* sport."
            ],
            [
              "delay in",
              "Sorry for the *delay in* answering."
            ]
          ]
        }
      ],
      not: {
        wrong: "There was a rise of the price of milk.",
        right: "There was a rise in the price of milk."
      },
      try: [
        {
          q: "There has been an increase ___ house prices.",
          options: [
            "of",
            "in"
          ],
          answer: 1,
          why: "House prices are what changed: an increase in."
        },
        {
          q: "We had a rent increase ___ two thousand rupees.",
          options: [
            "of",
            "in"
          ],
          answer: 0,
          why: "Two thousand rupees is the amount: an increase of."
        },
        {
          q: "My son has a great interest ___ trains.",
          options: [
            "on",
            "about",
            "in"
          ],
          answer: 2,
          why: "\"Interest\" takes \"in\", like \"interested in\"."
        }
      ]
    },
    {
      name: "How do I talk about my experience and skills?",
      say: [
        "Say experience *in* a field, *with* a tool or a kind of person, and *as* a job. Say knowledge *of* a subject, and a degree *in* a subject."
      ],
      tables: [
        {
          cols: [
            "Phrase",
            "Example"
          ],
          rows: [
            [
              "experience *in*",
              "She has ten years of *experience in* teaching."
            ],
            [
              "experience *with*",
              "Do you have any *experience with* small children?"
            ],
            [
              "experience *as*",
              "He has *experience as* a driver."
            ],
            [
              "knowledge *of*",
              "My aunt has a good *knowledge of* plants."
            ],
            [
              "a degree *in*",
              "I have a *degree in* history."
            ],
            [
              "a course *in* or *on*",
              "She took a *course in* first aid."
            ]
          ],
          note: "Say \"five years of experience\" or \"five years' experience\"."
        }
      ],
      not: {
        wrong: "She has good knowledge on Indian music.",
        right: "She has good knowledge of Indian music."
      },
      try: [
        {
          q: "He has a degree ___ law.",
          options: [
            "of",
            "on",
            "in"
          ],
          answer: 2,
          why: "A degree is \"in\" a subject."
        },
        {
          q: "The nanny has a lot of experience ___ babies.",
          options: [
            "with",
            "on"
          ],
          answer: 0,
          why: "Experience \"with\" a kind of person or a tool."
        },
        {
          q: "You need some knowledge ___ French for this job.",
          options: [
            "in",
            "of"
          ],
          answer: 1,
          why: "Knowledge is \"of\" a subject."
        }
      ]
    },
    {
      name: "By mistake, on purpose, in a hurry: what else is fixed?",
      say: [
        "Here the small word comes *before* the noun. These phrases never change, so learn each one whole. Most of them have no \"a\" or \"the\"."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Phrases",
            "Example"
          ],
          rows: [
            [
              "by",
              "*by* mistake, *by* accident, *by* chance, *by* heart",
              "I took your bag *by mistake*."
            ],
            [
              "on",
              "*on* purpose, *on* holiday, *on* hold, *on* sale",
              "He broke it *on purpose*."
            ],
            [
              "in",
              "*in* a hurry, *in* advance, *in* detail, *in* cash, *in* progress",
              "Please book *in advance*."
            ],
            [
              "of at the end",
              "*in* charge *of*, *in* favour *of*, *on* behalf *of*",
              "Who is *in charge of* the keys?"
            ],
            [
              "out of",
              "*out of* order, *out of* stock",
              "The lift is *out of order*."
            ],
            [
              "under",
              "*under* review, *under* repair",
              "The bridge is *under repair*."
            ]
          ],
          note: "\"On hold\" means stopped for now, or waiting on the phone."
        }
      ],
      not: {
        wrong: "I called you in mistake.",
        right: "I called you by mistake."
      },
      try: [
        {
          q: "I'm sorry. I did not do it ___.",
          options: [
            "by purpose",
            "on purpose",
            "in purpose"
          ],
          answer: 1,
          why: "The phrase is \"on purpose\"."
        },
        {
          q: "Please pay two weeks ___.",
          options: [
            "in advance",
            "on advance"
          ],
          answer: 0,
          why: "The phrase is \"in advance\": before the time."
        },
        {
          q: "The bank kept me ___ for twenty minutes.",
          options: [
            "in hold",
            "at hold",
            "on hold"
          ],
          answer: 2,
          why: "Waiting on the phone is \"on hold\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "There's a problem with the tap.",
        "Where's the key to the balcony?",
        "I took your charger by mistake.",
        "What's the reason for all this noise?"
      ]
    },
    {
      name: "Shops and the bank",
      ex: [
        "Is there a discount on this?",
        "I have a question about my bill.",
        "What's the difference between these two?",
        "Can I pay in cash?"
      ]
    },
    {
      name: "The doctor and the school",
      ex: [
        "I have an appointment with Dr Shah.",
        "Do you have anything for a cough?",
        "Please bring a copy of her birth certificate.",
        "Can you give me some advice on this?"
      ]
    },
    {
      name: "At work",
      ex: [
        "I don't have access to that folder.",
        "Is there any update on this?",
        "Thanks for your feedback on the plan.",
        "Who's in charge of the event?"
      ]
    }
  ],
  talk: {
    title: "A short talk: at the hotel desk",
    lines: [
      [
        "Guest",
        "Hello. There's a *problem with* the shower in my room."
      ],
      [
        "Desk",
        "I'm sorry. Do you know the *cause of* the problem?"
      ],
      [
        "Guest",
        "No, but there's a *lack of* hot water. I also have a *question about* the bill."
      ],
      [
        "Desk",
        "Of course. What is it?"
      ],
      [
        "Guest",
        "I was promised a *discount on* the room. It isn't here."
      ],
      [
        "Desk",
        "That was a mistake. The *reason for* it is our new computer. I'll correct it now."
      ],
      [
        "Guest",
        "Thank you. And could I have a second *key to* the room?"
      ],
      [
        "Desk",
        "Certainly. Here you are. Enjoy your *visit to* Mysuru!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "An incident note: cause, impact, fix",
        r: "You name the cause of an outage, its impact on users, the reason for a delay and the solution to it.",
        ex: [
          "What was the cause of the outage?",
          "The outage had an impact on sales.",
          "We found a solution to the problem."
        ]
      },
      {
        name: "Access, updates and feedback",
        r: "Requests in chat and email are built from these pairs: access to, a request for, an update on, feedback on.",
        ex: [
          "I do not have access to that folder.",
          "Is there any update on the ticket?",
          "Thanks for your feedback on the design."
        ]
      },
      {
        name: "The status of a task",
        r: "A stand-up update uses fixed phrases: in progress, on hold, on track, under review.",
        ex: [
          "The migration is in progress.",
          "The feature is on hold until May.",
          "Your request is under review."
        ]
      },
      {
        name: "Raising a problem or a question",
        r: "Many times a day you raise a problem with a build, or a question about an invoice.",
        ex: [
          "There is a problem with the build.",
          "I have a question about the invoice.",
          "I have a meeting with the vendor about the renewal."
        ]
      },
      {
        name: "Numbers in a report",
        r: "A monthly report says what changed and by how much: an increase in traffic, a drop of 5 per cent.",
        ex: [
          "There was an increase in traffic.",
          "We saw an increase of 20 per cent.",
          "There has been a drop in sales."
        ]
      },
      {
        name: "Your profile and interview answers",
        r: "A CV line and a \"tell me about yourself\" answer need experience in, experience with, knowledge of and a degree in.",
        ex: [
          "I have six years of experience in backend development.",
          "She has experience with Kafka.",
          "He has a degree in computer science."
        ]
      }
    ],
    no: [
      {
        name: "The verb, not the noun",
        ex: "We discussed the budget.",
        t: "verb-with"
      },
      {
        name: "Two nouns with no preposition between",
        ex: "The release date has moved.",
        t: "noun-groups"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "subject",
      verb: "verb",
      what: "noun",
      small: "preposition",
      when: "the thing"
    },
    frames: [
      {
        tab: "verb",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "can access"
          ],
          [
            "when",
            "the repo"
          ]
        ],
        end: ".",
        say: "I can access the repo.",
        note: "The verb \"access\" takes the thing directly."
      },
      {
        tab: "noun",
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
            "access"
          ],
          [
            "small",
            "to"
          ],
          [
            "when",
            "the repo"
          ]
        ],
        end: ".",
        say: "I have access to the repo.",
        note: "The noun \"access\" needs \"to\". Many say \"access of the repo\"."
      },
      {
        tab: "reason for",
        blocks: [
          [
            "who",
            "what"
          ],
          [
            "verb",
            "is"
          ],
          [
            "what",
            "the reason"
          ],
          [
            "small",
            "for"
          ],
          [
            "when",
            "the delay"
          ]
        ],
        end: "?",
        say: "What is the reason for the delay?",
        note: "A reason is \"for\" something. Not \"the reason of the delay\"."
      },
      {
        tab: "impact on",
        blocks: [
          [
            "who",
            "the outage"
          ],
          [
            "verb",
            "had"
          ],
          [
            "what",
            "an impact"
          ],
          [
            "small",
            "on"
          ],
          [
            "when",
            "sales"
          ]
        ],
        end: ".",
        say: "The outage had an impact on sales.",
        note: "An impact, an effect and an influence are all \"on\" something. Not \"impact over\"."
      },
      {
        tab: "increase in",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "saw"
          ],
          [
            "what",
            "an increase"
          ],
          [
            "small",
            "in"
          ],
          [
            "when",
            "traffic"
          ]
        ],
        end: ".",
        say: "We saw an increase in traffic.",
        note: "\"in\" names what changed. \"of\" gives the amount: an increase of 20 per cent."
      }
    ]
  },
  form: [
    [
      "for",
      "a reason, a need, a request, demand, responsibility, a deadline",
      "the reason for the delay"
    ],
    [
      "of",
      "the cause, the result, a lack, knowledge, the cost, an example",
      "the cause of the outage"
    ],
    [
      "to",
      "a solution, access, an answer, a reply, an alternative, a link",
      "a solution to the problem"
    ],
    [
      "in: what changed",
      "an increase, a decrease, a rise, a fall, a drop, an improvement",
      "an increase in traffic"
    ],
    [
      "of: how much",
      "an increase, a rise, a drop + an amount",
      "an increase of 20 per cent"
    ],
    [
      "on",
      "an impact, an effect, feedback, an update, advice, a comment",
      "an impact on sales"
    ],
    [
      "with",
      "a problem, an issue, trouble, a meeting, contact",
      "a problem with the build"
    ],
    [
      "about",
      "a question, a discussion, a complaint, doubts",
      "a question about the invoice"
    ],
    [
      "between",
      "a difference, a link, a connection",
      "the difference between the two plans"
    ],
    [
      "your profile",
      "experience in / with, knowledge of, an expert in / on, a degree in",
      "five years of experience in testing"
    ],
    [
      "fixed phrases",
      "in charge of, in favour of, on behalf of, in line with",
      "Who is in charge of the release?"
    ],
    [
      "status",
      "in progress, on hold, under review, on track",
      "The task is on hold."
    ]
  ],
  rules: [
    {
      r: "Some phrases with a noun are fixed: in charge of, in favour of, on behalf of, in case of, in terms of, in line with.",
      ex: [
        "Who is in charge of the release?",
        "I am writing on behalf of my team.",
        "Most of us are in favour of the change.",
        "The result is in line with our estimate."
      ],
      not: "I am writing on the behalf of my team.",
      more: true
    },
    {
      r: "A change \"in\" something says that it became different. A change \"to\" something says that someone edited it. An update \"on\" is news; an update \"to\" is a new version.",
      ex: [
        "There was a sudden change in user behaviour.",
        "I made two changes to the config.",
        "Any update on the visa?",
        "We shipped an update to the app."
      ],
      more: true
    },
    {
      r: "After a noun + preposition, a verb takes -ing. But some nouns take to + verb: a plan to, a decision to, a need to, a chance to, the ability to, permission to.",
      ex: [
        "What was the reason for changing the date?",
        "She has experience in leading teams.",
        "We made a decision to wait.",
        "He has the ability to explain things simply."
      ],
      not: "He has the ability of explaining things simply.",
      more: true
    },
    {
      r: "One noun can carry two prepositions, each with its own job: who, and what about.",
      ex: [
        "We got a request from the client for a discount.",
        "I had a discussion with Asha about the scope.",
        "We need feedback from the users on the new flow."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "One preposition apart",
      cols: [
        "first",
        "second"
      ],
      rows: [
        [
          "an increase in traffic",
          "an increase of 20 per cent",
          "In: what changed. Of: how much."
        ],
        [
          "a change in user behaviour",
          "a change to the config",
          "In: it became different. To: someone edited it."
        ],
        [
          "an update on the ticket",
          "an update to the app",
          "On: news about it. To: a new version of it."
        ],
        [
          "a meeting with the vendor",
          "a meeting about the renewal",
          "With: who is there. About: the topic."
        ],
        [
          "experience in backend development",
          "experience with Kafka",
          "In: the field. With: the tool."
        ],
        [
          "the reason for the delay",
          "the cause of the delay",
          "Nearly the same idea, but each noun keeps its own preposition."
        ],
        [
          "a question about the design",
          "doubts about the design",
          "A question asks for information. Doubts mean that you are not sure it is good."
        ]
      ],
      tip: "For a number or a change in a report, \"in\" names the thing and \"of\" gives the figure: a rise of 5 per cent in costs."
    }
  ],
  say: [
    {
      r: "Increase, decrease and impact are strong at the start as nouns. As verbs, increase and decrease are strong at the end.",
      ex: [
        "an increase in traffic (IN-krees)",
        "Traffic will increase. (in-KREES)",
        "a decrease in errors (DEE-krees)",
        "an impact on sales (IM-pakt)"
      ]
    },
    {
      r: "The preposition after the noun is weak and quick. Say the pair as one piece, with the stress on the noun.",
      ex: [
        "the reason for the delay (REE-zuhn fuh)",
        "a solution to the problem (suh-LOO-shuhn tuh)",
        "the cause of the outage (KAWZ uhv)"
      ]
    },
    {
      r: "Access is strong at the start. Knowledge has a silent k and a short o. Effect and affect sound almost the same in normal speech.",
      ex: [
        "access to the repo (AK-ses)",
        "knowledge of SQL (NOL-ij)",
        "an effect on sales (i-FEKT)",
        "It will affect sales. (uh-FEKT)"
      ]
    },
    {
      r: "Say a fixed phrase in one breath, with one strong word.",
      ex: [
        "in charge of the release (in CHAHJ uhv)",
        "on behalf of the team (on bi-HAHF uhv)",
        "in progress (in PROH-gres)"
      ]
    }
  ],
  traps: [
    {
      wrong: "What is the reason of your visit?",
      right: "What is the reason for your visit?",
      note: "A reason is \"for\" something. A cause is \"of\" something. (Step 2)",
      habit: true
    },
    {
      wrong: "I have a doubt in the form. Can I ask you?",
      right: "I have a question about the form. Can I ask you?",
      note: "Elsewhere, a doubt means that you are not sure something is true or good. To ask, say \"a question\". (Step 5)",
      habit: true
    },
    {
      wrong: "Guests do not have access of the kitchen.",
      right: "Guests do not have access to the kitchen.",
      note: "Access, an answer and a solution all take \"to\". The verb takes nothing: they cannot access the kitchen. (Step 4)",
      habit: true
    },
    {
      wrong: "The noise has a bad effect to the baby.",
      right: "The noise has a bad effect on the baby.",
      note: "An effect, an impact and an influence take \"on\". (Step 6)"
    },
    {
      wrong: "There is a need of more buses here.",
      right: "There is a need for more buses here.",
      note: "A need is \"for\" something. The fixed phrase is different: \"We are in need of more buses.\" (Step 2)"
    },
    {
      wrong: "She has good knowledge on Indian music.",
      right: "She has good knowledge of Indian music.",
      note: "Knowledge is \"of\" a subject. (Step 8)",
      habit: true
    },
    {
      wrong: "I have four years of experience on Java.",
      right: "I have four years of experience with Java.",
      note: "Say experience \"with\" a tool or a language, and \"in\" a field. \"Experience on\" is an Indian habit that recruiters abroad notice.",
      habit: true
    },
    {
      wrong: "I called you in mistake.",
      right: "I called you by mistake.",
      note: "The fixed phrase is \"by mistake\". (Step 9)"
    },
    {
      wrong: "She told me the story in detailed.",
      right: "She told me the story in detail.",
      note: "The fixed phrase is \"in detail\", with the noun. \"Detailed\" goes before a noun: a detailed story. (Step 9)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"The medicine had no effect on my headache.\" What happened to the headache?",
      options: [
        "It got worse.",
        "It did not change.",
        "It went away."
      ],
      answer: 1,
      why: "An effect on something is a change in it. \"No effect\" means that nothing changed."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"There was an increase of 15 per cent in bus fares.\" What does \"15 per cent\" tell you?",
      options: [
        "How much the fares went up.",
        "What went up.",
        "When they went up."
      ],
      answer: 0,
      why: "After \"an increase\", \"of\" gives the amount and \"in\" names the thing that changed."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "A friend in Dublin says: \"I have doubts about this restaurant.\" What does she mean?",
      options: [
        "She wants to ask a few questions.",
        "She does not know where it is.",
        "She is not sure that it is good."
      ],
      answer: 2,
      why: "Outside India, doubts mean that you are not sure something is right. To ask, people say \"I have a question\"."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "a reason",
        "access",
        "the cause",
        "an impact",
        "a problem"
      ],
      right: [
        "for",
        "to",
        "of",
        "on",
        "with"
      ],
      why: "Each noun keeps its own preposition: a reason for, access to, the cause of, an impact on, a problem with.",
      step: 6
    },
    {
      t: "match",
      stage: 1,
      left: [
        "in progress",
        "on hold",
        "under review",
        "in charge of",
        "on behalf of"
      ],
      right: [
        "being done now",
        "paused for now",
        "being checked",
        "responsible for",
        "speaking for"
      ],
      why: "These phrases are fixed. Learn each one whole, with its own preposition.",
      step: 9
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "We rent the upper floor, so we do not have access ___ the garden.",
      answers: [
        "to"
      ],
      why: "The noun \"access\" takes \"to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "There has been a sharp increase ___ dengue cases since Monday.",
      answers: [
        "in"
      ],
      why: "\"In\" names what changed. \"Of\" would give the amount."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "The plumber is still looking for the cause ___ the leak.",
      answers: [
        "of"
      ],
      why: "A cause is \"of\" something. A reason is \"for\" something."
    },
    {
      t: "fill",
      stage: 2,
      q: "Thank you for your feedback ___ the proposal.",
      answers: [
        "on",
        "about"
      ],
      why: "Feedback is \"on\" something. \"About\" is also used.",
      step: 6
    },
    {
      t: "choose",
      stage: 2,
      q: "We need a quick solution ___ this problem.",
      options: [
        "of",
        "to",
        "on"
      ],
      answer: 1,
      why: "A solution is \"to\" a problem.",
      step: 4
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "Farhan has ten years of experience ___ hotel management.",
      options: [
        "on",
        "at",
        "in"
      ],
      answer: 2,
      why: "Experience \"in\" a field. For a tool, say \"with\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "The rain will not ___ our plans for Sunday.",
      options: [
        "effect",
        "affect",
        "effect on"
      ],
      answer: 1,
      why: "\"Affect\" is the verb and takes the thing directly. \"Effect\" is the noun: have an effect on our plans."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "What is the reason of the noise?",
      answers: [
        "What is the reason for the noise?",
        "What is the cause of the noise?",
        "What is the reason behind the noise?"
      ],
      why: "A reason is \"for\" something. With \"of\", the noun is \"cause\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "The new mall will have a big impact over small shops.",
      answers: [
        "The new mall will have a big impact on small shops.",
        "The new mall will have a big effect on small shops."
      ],
      why: "An impact is \"on\" something."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I have a doubt in the second page of the form.",
      answers: [
        "I have a question about the second page of the form.",
        "I have a question on the second page of the form.",
        "I have a question regarding the second page of the form.",
        "I have a query about the second page of the form."
      ],
      why: "For something you want to ask, say \"a question about\". A doubt means that you are not sure it is true."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Our holiday plan is in hold until April.",
      answers: [
        "Our holiday plan is on hold until April.",
        "Our holiday plan is on hold till April."
      ],
      why: "The fixed phrase is \"on hold\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "there",
        "is",
        "no",
        "need",
        "for",
        "another",
        "meeting"
      ],
      answers: [
        "There is no need for another meeting."
      ],
      why: "A need is \"for\" something: no need for another meeting.",
      step: 2
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "who",
        "is",
        "in",
        "charge",
        "of",
        "the",
        "food"
      ],
      answers: [
        "Who is in charge of the food?"
      ],
      why: "\"In charge of\" is one fixed phrase. It means responsible for.",
      end: "?"
    },
    {
      t: "place",
      stage: 2,
      step: 1,
      words: [
        "We",
        "had",
        "a",
        "long",
        "discussion",
        "the",
        "wedding",
        "menu."
      ],
      gap: 5,
      word: "about",
      options: [
        "about",
        "to",
        "in"
      ],
      why: "The noun \"discussion\" takes \"about\". The verb takes nothing: we discussed the menu."
    },
    {
      t: "place",
      stage: 2,
      step: 6,
      words: [
        "The",
        "bad",
        "news",
        "had",
        "a",
        "serious",
        "effect",
        "my",
        "father."
      ],
      gap: 7,
      word: "on",
      options: [
        "on",
        "to",
        "over"
      ],
      why: "An effect is \"on\" someone or something."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "There is no solution of the parking problem yet, and it has a big effect in our street.",
      answers: [
        "There is no solution to the parking problem yet, and it has a big effect on our street.",
        "There is no solution to the parking problem yet, and it has a big impact on our street.",
        "There is no solution for the parking problem yet, and it has a big effect on our street.",
        "There is no solution for the parking problem yet, and it has a big impact on our street."
      ],
      why: "A solution is \"to\" a problem, and an effect is \"on\" something."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "She has good knowledge in English and five years experience on teaching.",
      answers: [
        "She has good knowledge of English and five years' experience in teaching.",
        "She has good knowledge of English and five years of experience in teaching.",
        "She has a good knowledge of English and five years' experience in teaching.",
        "She has a good knowledge of English and five years of experience in teaching.",
        "She has good knowledge of English and five years' experience of teaching.",
        "She has a good knowledge of English and five years' experience of teaching.",
        "She has good knowledge of English and five years' teaching experience.",
        "She has a good knowledge of English and five years' teaching experience.",
        "She has good knowledge of English and five years of teaching experience.",
        "She has a good knowledge of English and five years of teaching experience.",
        "She has good knowledge of English and five years of experience of teaching.",
        "She has a good knowledge of English and five years of experience of teaching.",
        "She has good knowledge of English and five years of experience as a teacher.",
        "She has a good knowledge of English and five years of experience as a teacher.",
        "She has good knowledge of English and five years' experience as a teacher.",
        "She has a good knowledge of English and five years' experience as a teacher."
      ],
      why: "Knowledge is \"of\" a subject. Experience is \"in\" a field."
    },
    {
      t: "dictate",
      stage: 3,
      say: "What was the reason for the delay?",
      why: "\"For\" is weak here and easy to miss. A reason is \"for\" something.",
      step: 2
    },
    {
      t: "build",
      stage: 3,
      step: 6,
      start: "We found a solution.",
      steps: [
        {
          add: "to the water problem",
          answers: [
            "We found a solution to the water problem."
          ],
          bad: [
            "We found a solution of the water problem."
          ]
        },
        {
          add: "and it had no effect on the rent",
          answers: [
            "We found a solution to the water problem, and it had no effect on the rent."
          ],
          bad: [
            "We found a solution to the water problem, and it had no effect over the rent.",
            "We found a solution to the water problem, and it had no effect in the rent."
          ]
        },
        {
          add: "so there is no need for a meeting",
          answers: [
            "We found a solution to the water problem, and it had no effect on the rent, so there is no need for a meeting."
          ],
          bad: [
            "We found a solution to the water problem, and it had no effect on the rent, so there is no need of a meeting."
          ]
        }
      ],
      why: "Three nouns, three small words: a solution to, an effect on, a need for."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "The first line of your profile on a job site. Recruiters in Europe will read it.",
      plain: "I am having 6 years experience on backend and good knowledge in SQL.",
      answers: [
        "I have six years of experience in backend development and a good knowledge of SQL.",
        "I have six years' experience in backend development and good knowledge of SQL.",
        "I have six years of experience in backend development and strong SQL skills."
      ],
      need: [
        {
          label: "experience \"in\" a field or \"with\" a tool",
          any: [
            "experience in",
            "experience with",
            "experience of",
            "experience as",
            "experience building",
            "experience working",
            "experience developing",
            "years of experience",
            "years experience",
            "worked in",
            "worked on",
            "worked as",
            "working in",
            "working as"
          ]
        },
        {
          label: "knowledge \"of\", or skills",
          any: [
            "knowledge of",
            "sql skills",
            "skills in",
            "skilled in",
            "expert in",
            "strong in",
            "good at sql",
            "know sql",
            "proficient in",
            "command of",
            "understanding of",
            "expertise in",
            "sql expertise",
            "sql knowledge",
            "fluent in",
            "comfortable with",
            "experienced in",
            "well versed in",
            "skills"
          ]
        }
      ],
      avoid: [
        {
          label: "\"experience on\" is an Indian habit: say \"in\" or \"with\"",
          any: [
            "experience on"
          ]
        },
        {
          label: "knowledge \"of\", not \"in\" or \"on\"",
          any: [
            "knowledge in",
            "knowledge on"
          ]
        },
        {
          label: "\"I have\", not \"I am having\"",
          any: [
            "am having"
          ]
        }
      ],
      bad: [
        "I have six years of experience on backend development and good knowledge of SQL.",
        "I have six years of experience in backend development and good knowledge in SQL.",
        "I am having six years of experience in backend development and good knowledge of SQL."
      ],
      why: "Experience is \"in\" a field and knowledge is \"of\" a subject. \"Have\" for owning takes no -ing.",
      step: 8
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A written update for a team with members in Poland and Brazil.",
      plain: "The ticket is in hold because I do not have access of the repo.",
      answers: [
        "The ticket is on hold because I do not have access to the repo.",
        "The ticket is on hold because I cannot access the repo.",
        "The ticket is on hold because I don't have access to the repo yet.",
        "The ticket is blocked because I do not have access to the repo."
      ],
      need: [
        {
          label: "Say that the ticket is on hold or blocked",
          any: [
            "on hold",
            "blocked",
            "paused",
            "waiting",
            "stuck",
            "pending"
          ]
        },
        {
          label: "\"access to\", or \"access\" as a verb",
          any: [
            "access to",
            "access the",
            "access our",
            "access that",
            "access this",
            "access it",
            "permission",
            "permissions"
          ]
        }
      ],
      avoid: [
        {
          label: "The phrase is \"on hold\"",
          any: [
            "in hold",
            "at hold",
            "under hold",
            "on the hold"
          ]
        },
        {
          label: "The noun \"access\" takes \"to\"",
          any: [
            "access of",
            "access for the repo",
            "access on the repo",
            "access in the repo"
          ]
        }
      ],
      bad: [
        "The ticket is in hold because I do not have access to the repo.",
        "The ticket is on hold because I do not have access of the repo."
      ],
      why: "The fixed phrase is \"on hold\". The noun \"access\" takes \"to\", and the verb takes nothing.",
      step: 9
    },
    {
      t: "choose",
      stage: 3,
      q: "Pick the line that is right for a formal incident report.",
      options: [
        "The reason of the outage was a change in the firewall rules.",
        "The cause of the outage was a change to the firewall rules.",
        "The cause for the outage was a change on the firewall rules."
      ],
      answer: 1,
      why: "A cause is \"of\" something. Someone edited the rules, so it is a change \"to\" them."
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "Please tell me in detailed what happened, and do not break anything by purpose.",
      answers: [
        "Please tell me in detail what happened, and do not break anything on purpose.",
        "Please tell me what happened in detail, and do not break anything on purpose."
      ],
      why: "The fixed phrases are \"in detail\" and \"on purpose\"."
    },
    {
      t: "say",
      stage: 3,
      step: 2,
      text: "What's the reason for the delay? I have an appointment with the doctor at five."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "Our visit in the zoo was fun, but we got no answer of our question about the tigers.",
      answers: [
        "Our visit to the zoo was fun, but we got no answer to our question about the tigers."
      ],
      why: "Two nouns take \"to\" here: a visit to, an answer to."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "The school sent a request ___ old newspapers.",
      answers: [
        "for"
      ],
      why: "The verb takes nothing: they requested newspapers. The noun takes \"for\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My grandmother has a wonderful recipe ___ lemon pickle.",
      answers: [
        "for"
      ],
      why: "A recipe is \"for\" a dish."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Please send me a photo for your new baby.",
      answers: [
        "Please send me a photo of your new baby.",
        "Please send me photos of your new baby.",
        "Please send me a picture of your new baby."
      ],
      why: "A photo \"of\" someone shows that person."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "There is a lack ___ good doctors in this area.",
      answers: [
        "of"
      ],
      why: "\"Lack\" takes \"of\": there are not enough."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "the",
        "price",
        "of",
        "onions",
        "has",
        "gone",
        "up",
        "again"
      ],
      answers: [
        "The price of onions has gone up again."
      ],
      why: "\"Price\" takes \"of\" before the thing.",
      also: [
        "The price of onions has again gone up.",
        "Again the price of onions has gone up."
      ]
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "\"Did you get an invitation ___ their wedding?\" \"Yes, it came yesterday.\"",
      answers: [
        "to",
        "for"
      ],
      why: "An invitation is \"to\" an event."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Nobody knows the answer of this question.",
      answers: [
        "Nobody knows the answer to this question."
      ],
      why: "An answer goes \"to\" a question."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Can you help me? I am having trouble ___ my new phone.",
      answers: [
        "with"
      ],
      why: "Something that does not work well: trouble with."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "I",
        "have",
        "a",
        "question",
        "about",
        "the",
        "bus",
        "times"
      ],
      answers: [
        "I have a question about the bus times."
      ],
      why: "The topic of a question takes \"about\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "What is the difference ___ these two rice cookers?",
      answers: [
        "between",
        "in",
        "of"
      ],
      why: "Two things are compared: the difference between them."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "There was a big fall of the temperature last night.",
      answers: [
        "There was a big fall in the temperature last night.",
        "There was a big fall in temperature last night.",
        "There was a big drop in the temperature last night.",
        "There was a big drop in temperature last night."
      ],
      why: "The temperature is what changed: a fall in."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "My daughter has lost interest ___ her piano lessons.",
      answers: [
        "in"
      ],
      why: "\"Interest\" takes \"in\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "My neighbour has a degree ___ music.",
      answers: [
        "in"
      ],
      why: "A degree is \"in\" a subject."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Sorry, I opened your letter ___ mistake. I thought it was mine.",
      answers: [
        "by"
      ],
      why: "The fixed phrase is \"by mistake\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences to your landlord or building manager about a real or invented problem: what is wrong, the cause, its effect on your family, and what you need.",
      min: 5,
      checklist: [
        "\"a problem with\", \"the cause of\", \"a solution to\"",
        "\"an effect on\", \"a need for\", \"a question about\"",
        "At least one fixed phrase: by mistake, in advance, out of order"
      ],
      model: "Dear Mr Iyer, there is a problem with the water pump again. The cause of the problem is an old pipe on the roof. It has a bad effect on all of us, because there is no water in the morning. Is there a quick solution to this, or is there a need for a new pump? I also have a question about the lift, which has been out of order since Friday. If you send someone, please tell us in advance."
    },
    {
      kind: "speak",
      ask: "Introduce your professional profile in 45 seconds: your experience, your knowledge, what you are in charge of, and one interest.",
      secs: 45,
      checklist: [
        "\"experience in\" a field, \"experience with\" a tool",
        "\"knowledge of\", \"responsibility for\", \"in charge of\"",
        "Stress on the noun, with a weak preposition after it"
      ],
      model: "I have eight years of experience in backend development, mostly in fintech. I have a strong knowledge of Java and SQL, and three years of experience with Kafka. In my current team I am in charge of the payments service, so I take responsibility for its uptime. I also have a real interest in system design. Last year I found a solution to a long-running latency problem, and it had a big impact on our checkout speed."
    }
  ],
  probe: [
    15,
    21,
    22
  ],
  see: [
    "t:verb-with",
    "t:noun-groups",
    "t:nouns",
    "t:ing-to",
    "l:noun-preposition",
    "l:collocations",
    "u:sn-stress-noun-verb",
    "u:wr-bug-report",
    "u:wr-profile",
    "u:sp-strengths"
  ],
  advPractice: [
    27
  ]
};
