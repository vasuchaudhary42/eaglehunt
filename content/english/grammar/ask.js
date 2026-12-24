// Grammar topic "ask". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "ask",
  name: "Questions (interrogative sentences)",
  title: "Questions: Are you, Do you, Why did you, Who did it",
  level: "core",
  needs: [
    "be",
    "order"
  ],
  hook: "To ask, put a helper word before the person: Are you, Do you, Did you, Can you. A question word goes before that: Where are you?",
  use: "To get a yes or a no, or to find out where, when, why, how, who and what.",
  glance: {
    cols: [
      "You ask",
      "The order",
      "Example"
    ],
    rows: [
      [
        "Yes or no",
        "helper + person + verb",
        "*Do you* know him?"
      ],
      [
        "With a question word",
        "question word + helper + person + verb",
        "*Where did you* park?"
      ],
      [
        "Who or what did it",
        "who or what + verb",
        "*Who called* you?"
      ],
      [
        "With not",
        "helper with n't + person + verb",
        "Why *didn't you* wait?"
      ],
      [
        "After \"Can you tell me\"",
        "question word + person + verb",
        "Can you tell me *where he is*?"
      ]
    ],
    note: "A helper is a small word such as am, is, are, was, were, do, does, did, have, has, can, will or should."
  },
  steps: [
    {
      name: "How do I turn a sentence into a question?",
      say: [
        "Look for a helper word in the sentence: is, are, have, can, will, should. *Move it before the person.* If there is no helper, *add* do, does or did."
      ],
      tables: [
        {
          cols: [
            "The sentence",
            "The question",
            "Short answer"
          ],
          rows: [
            [
              "You *are* tired.",
              "*Are* you tired?",
              "Yes, I *am*."
            ],
            [
              "He *can* swim.",
              "*Can* he swim?",
              "No, he *can't*."
            ],
            [
              "They *have* eaten.",
              "*Have* they eaten?",
              "Yes, they *have*."
            ],
            [
              "It *will* rain.",
              "*Will* it rain?",
              "No, it *won't*."
            ],
            [
              "You like fish. (no helper)",
              "*Do* you like fish?",
              "Yes, I *do*."
            ],
            [
              "She drives. (no helper)",
              "*Does* she drive?",
              "No, she *doesn't*."
            ],
            [
              "He paid. (no helper)",
              "*Did* he pay?",
              "Yes, he *did*."
            ]
          ],
          note: "The short answer uses the same helper as the question."
        }
      ],
      not: {
        wrong: "Do you can drive?",
        right: "Can you drive?"
      },
      try: [
        {
          q: "\"You should see a doctor.\" Make it a question about me.",
          options: [
            "Do I should see a doctor?",
            "Should I see a doctor?"
          ],
          answer: 1,
          why: "\"Should\" is a helper, so it moves to the front. Do not add \"do\"."
        },
        {
          q: "\"They like spicy food.\" Make it a question.",
          options: [
            "Do they like spicy food?",
            "Are they like spicy food?",
            "Like they spicy food?"
          ],
          answer: 0,
          why: "\"Like\" is a verb, and there is no helper to move. So add \"do\"."
        },
        {
          q: "\"Will your father come?\" \"Yes, he ___.\"",
          options: [
            "does",
            "comes",
            "will"
          ],
          answer: 2,
          why: "A \"will\" question gets a \"will\" answer."
        }
      ]
    },
    {
      name: "Is it \"Are you\" or \"Do you\"?",
      say: [
        "Look at the word after the person. If it is a plain verb (want, know, live), ask with *do* or *does*. If it is an -ing word, or says how, who or where someone is, ask with *am*, *is* or *are*."
      ],
      tables: [
        {
          cols: [
            "After the person",
            "Ask with",
            "Example"
          ],
          rows: [
            [
              "a plain verb: want, know, have, agree",
              "do (I, you, we, they)",
              "*Do* you want some juice?"
            ],
            [
              "a plain verb",
              "does (he, she, it)",
              "*Does* this lift stop here?"
            ],
            [
              "an -ing word",
              "am, is, are",
              "*Is* your son sleeping?"
            ],
            [
              "how someone is: free, angry",
              "am, is, are",
              "*Are* they angry?"
            ],
            [
              "who or where: his wife, at home",
              "am, is, are",
              "*Is* she his wife?"
            ]
          ],
          note: "Never use both. Say \"Do you agree?\", because \"agree\" is a verb."
        }
      ],
      not: {
        wrong: "Are you have any change?",
        right: "Do you have any change?"
      },
      to: [
        "present",
        "be"
      ],
      try: [
        {
          q: "___ you need a bag?",
          options: [
            "Are",
            "Do",
            "Does"
          ],
          answer: 1,
          why: "\"Need\" is a plain verb, and \"you\" takes \"do\"."
        },
        {
          q: "___ your parents at home?",
          options: [
            "Do",
            "Is",
            "Are"
          ],
          answer: 2,
          why: "\"At home\" says where they are. \"Your parents\" is \"they\", so use \"are\"."
        },
        {
          q: "___ this train go to Mysuru?",
          options: [
            "Does",
            "Is",
            "Do"
          ],
          answer: 0,
          why: "\"Go\" is a plain verb, and one train is \"it\", so use \"does\"."
        }
      ]
    },
    {
      name: "How do I ask about the past?",
      say: [
        "With a verb, ask with *did* for every person. \"Did\" already shows the past, so the verb after it goes back to plain: did you *go*, not \"did you went\". With how, who or where someone was, ask with *was* or *were*."
      ],
      tables: [
        {
          cols: [
            "What comes next",
            "Ask with",
            "Example"
          ],
          rows: [
            [
              "a verb (all persons)",
              "did",
              "*Did* you *sleep* well?"
            ],
            [
              "a verb (all persons)",
              "did",
              "*Did* she *take* her medicine?"
            ],
            [
              "how, who, where: I, he, she, it",
              "was",
              "*Was* the food good?"
            ],
            [
              "how, who, where: you, we, they",
              "were",
              "*Were* you at home last night?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Did you went to the bank?",
        right: "Did you go to the bank?"
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "Did he ___ you back?",
          options: [
            "calls",
            "called",
            "call"
          ],
          answer: 2,
          why: "\"Did\" already carries the past, so the verb is plain: call."
        },
        {
          q: "___ your flight late?",
          options: [
            "Was",
            "Did",
            "Were"
          ],
          answer: 0,
          why: "\"Late\" says how the flight was. One flight is \"it\", so use \"was\"."
        },
        {
          q: "___ they enjoy the film?",
          options: [
            "Were",
            "Did",
            "Are"
          ],
          answer: 1,
          why: "\"Enjoy\" is a verb, so ask about the past with \"did\"."
        }
      ]
    },
    {
      name: "How do I ask with where, when, why and how?",
      say: [
        "Put the question word first. *Nothing else changes*: the helper still comes before the person. This is the most common slip, so say it as one piece: \"where are you\", \"why did he\"."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "Helper",
            "Person or thing",
            "The rest"
          ],
          rows: [
            [
              "Where",
              "*is*",
              "the bathroom?",
              "-"
            ],
            [
              "When",
              "*did*",
              "you",
              "get married?"
            ],
            [
              "Why",
              "*is*",
              "the shop",
              "closed?"
            ],
            [
              "How",
              "*do*",
              "you",
              "make this?"
            ],
            [
              "What",
              "*can*",
              "I",
              "get you?"
            ],
            [
              "What time",
              "*does*",
              "the bank",
              "close?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Why you are late?",
        right: "Why are you late?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "When your exam is?",
            "When is your exam?",
            "When does your exam is?"
          ],
          answer: 1,
          why: "After \"when\", the helper \"is\" comes before \"your exam\"."
        },
        {
          q: "Where ___ this shirt?",
          options: [
            "you bought",
            "you did buy",
            "did you buy"
          ],
          answer: 2,
          why: "The order is: where, did, you, and then the plain verb \"buy\"."
        },
        {
          q: "How ___ to school?",
          options: [
            "does your daughter go",
            "your daughter goes",
            "is your daughter go"
          ],
          answer: 0,
          why: "\"Go\" is a verb, so add \"does\", and put it before your daughter."
        }
      ]
    },
    {
      name: "Which question word do I need?",
      say: [
        "Choose the word by the answer you want. Words such as \"how many\" and \"which\" *stay together with their noun* at the front. After them comes the helper, as always."
      ],
      tables: [
        {
          cols: [
            "You want to know",
            "Ask",
            "Example"
          ],
          rows: [
            [
              "a length of time",
              "How long",
              "*How long* does the drive take?"
            ],
            [
              "how many times",
              "How often",
              "*How often* do you exercise?"
            ],
            [
              "a distance",
              "How far",
              "*How far* is the airport?"
            ],
            [
              "a price or an amount",
              "How much",
              "*How much* is this scarf?"
            ],
            [
              "a number of things",
              "How many",
              "*How many* children do they have?"
            ],
            [
              "one from a few",
              "Which",
              "*Which* seat is yours?"
            ],
            [
              "the owner",
              "Whose",
              "*Whose* umbrella is this?"
            ],
            [
              "a type",
              "What kind of",
              "*What kind of* music do you like?"
            ]
          ]
        }
      ],
      not: {
        wrong: "How many days you will stay?",
        right: "How many days will you stay?"
      },
      try: [
        {
          q: "\"___ do you visit your village?\" \"Twice a year.\"",
          options: [
            "How long",
            "How often",
            "How far"
          ],
          answer: 1,
          why: "\"Twice a year\" says how many times, so ask \"how often\"."
        },
        {
          q: "Which question is right?",
          options: [
            "How many cups you want?",
            "How many do you want cups?",
            "How many cups do you want?"
          ],
          answer: 2,
          why: "\"How many\" and \"cups\" stay together, and then the helper \"do\" comes before \"you\"."
        },
        {
          q: "\"___ slippers are these?\" \"My mother's.\"",
          options: [
            "Whose",
            "Who",
            "Which"
          ],
          answer: 0,
          why: "The answer names the owner, so ask \"whose\"."
        }
      ]
    },
    {
      name: "Who called you, or who did you call?",
      say: [
        "Ask yourself: is *who* the person who did it? Then use no do, does or did, and keep the verb as it is: \"Who *called* you?\"",
        "If the question already has another person who did it, use the helper: \"Who *did you* call?\""
      ],
      tables: [
        {
          cols: [
            "Question",
            "Answer",
            "Who did it?"
          ],
          rows: [
            [
              "Who *invited* Neha?",
              "Ravi invited her.",
              "who"
            ],
            [
              "Who *did* Neha *invite*?",
              "Neha invited Ravi.",
              "Neha"
            ],
            [
              "What *made* that noise?",
              "The fridge made it.",
              "what"
            ],
            [
              "What *did* you *hear*?",
              "I heard a noise.",
              "you"
            ],
            [
              "Which bus *goes* to the beach?",
              "Number 12 goes there.",
              "which bus"
            ]
          ],
          note: "After \"who\", use the verb form for one person: Who needs a lift? Who is driving?"
        }
      ],
      not: {
        wrong: "Who did tell you this?",
        right: "Who told you this?"
      },
      try: [
        {
          q: "Someone took your pen. You ask:",
          options: [
            "Who took my pen?",
            "Who did take my pen?",
            "Who my pen took?"
          ],
          answer: 0,
          why: "\"Who\" is the person who took it, so there is no \"did\"."
        },
        {
          q: "\"Who ___ at the party?\" \"I met Salim.\"",
          options: [
            "met you",
            "did you meet"
          ],
          answer: 1,
          why: "\"You\" did the meeting, so the question needs \"did you\"."
        },
        {
          q: "Who ___ next to you?",
          options: [
            "does live",
            "live",
            "lives"
          ],
          answer: 2,
          why: "\"Who\" is the person who lives there. Use the form for one person: lives."
        }
      ]
    },
    {
      name: "Where do I put with, for, from and to?",
      say: [
        "Put them *at the end* of the question. You say \"I am waiting *for* Asif\", so you ask \"Who are you waiting *for*?\" Do not drop the small word."
      ],
      tables: [
        {
          cols: [
            "Answer",
            "Question"
          ],
          rows: [
            [
              "I'm from Bhopal.",
              "Where are you *from*?"
            ],
            [
              "I went with my cousin.",
              "Who did you go *with*?"
            ],
            [
              "It's for opening bottles.",
              "What is this *for*?"
            ],
            [
              "I was talking to my aunt.",
              "Who were you talking *to*?"
            ],
            [
              "They're looking at the menu.",
              "What are they looking *at*?"
            ],
            [
              "It was about a lost dog.",
              "What was the film *about*?"
            ]
          ]
        }
      ],
      not: {
        wrong: "With who you came?",
        right: "Who did you come with?"
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "\"I'm looking for my glasses.\" What was the question?",
          options: [
            "What are you looking?",
            "What are you looking for?"
          ],
          answer: 1,
          why: "\"Looking for\" needs its small word, so \"for\" stays at the end."
        },
        {
          q: "Which question would a friend ask?",
          options: [
            "Who is this gift for?",
            "For who this gift is?"
          ],
          answer: 0,
          why: "\"For\" goes to the end, and \"is\" comes before \"this gift\"."
        },
        {
          q: "Who does this bag belong ___?",
          options: [
            "with",
            "for",
            "to"
          ],
          answer: 2,
          why: "We say \"it belongs to someone\", so the question ends in \"to\"."
        }
      ]
    },
    {
      name: "What or how? And why not \"How to\"?",
      say: [
        "To ask for a way to do something, say *How do I* or *How can I*. \"How to pay\" is only the title of a guide. If the question *ends* in *like* or *called*, start with *What*."
      ],
      tables: [
        {
          cols: [
            "You want to know",
            "Ask"
          ],
          rows: [
            [
              "the way to do something",
              "*How do I* open this?"
            ],
            [
              "the way to say it",
              "*How do you* spell your name?"
            ],
            [
              "the name of a thing",
              "*What* is this fruit *called*?"
            ],
            [
              "what you will see",
              "*What* does your sister *look like*?"
            ],
            [
              "what sort of person or place it is",
              "*What* is Kochi *like*?"
            ],
            [
              "if someone is well",
              "*How* is your mother?"
            ],
            [
              "an opinion",
              "*What* do you think of this colour?"
            ]
          ]
        }
      ],
      not: {
        wrong: "How to pay the bill online?",
        right: "How do I pay the bill online?"
      },
      try: [
        {
          q: "___ does your new house look like?",
          options: [
            "How",
            "What"
          ],
          answer: 1,
          why: "A question that ends in \"look like\" starts with \"what\". Without \"like\", it is \"How does it look?\""
        },
        {
          q: "You need help with a ticket machine. You ask:",
          options: [
            "How to use this?",
            "How I use this?",
            "How do I use this?"
          ],
          answer: 2,
          why: "A real question needs a helper and a person: do I."
        },
        {
          q: "\"What is your boss like?\" \"___\"",
          options: [
            "She's kind, but strict.",
            "She likes tea.",
            "She's fine, thanks."
          ],
          answer: 0,
          why: "\"What is she like?\" asks you to describe her. It does not ask what she enjoys or how she is today."
        }
      ]
    },
    {
      name: "How do I ask with not? Why didn't you",
      say: [
        "Put the short form before the person, in one piece: *Why didn't you* wait? Use it to ask for a reason, to suggest something, or when you are surprised.",
        "In the answer, *yes* means it is so, and *no* means it is not."
      ],
      tables: [
        {
          cols: [
            "What you want",
            "Say"
          ],
          rows: [
            [
              "Ask for a reason",
              "Why *isn't he* eating?"
            ],
            [
              "Suggest something",
              "Why *don't we* order in?"
            ],
            [
              "Show surprise",
              "*Haven't you* had lunch yet?"
            ]
          ]
        },
        {
          title: "Answering a question with not",
          cols: [
            "Question",
            "The person eats eggs",
            "The person does not"
          ],
          rows: [
            [
              "Don't you eat eggs?",
              "*Yes*, I do.",
              "*No*, I don't."
            ],
            [
              "Doesn't he eat eggs?",
              "*Yes*, he does.",
              "*No*, he doesn't."
            ]
          ]
        }
      ],
      not: {
        wrong: "Why you don't come with us?",
        right: "Why don't you come with us?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Why she didn't come?",
            "Why didn't she come?",
            "Why not she came?"
          ],
          answer: 1,
          why: "\"Didn't\" is the helper, so it goes before \"she\" in one piece."
        },
        {
          q: "\"Haven't you eaten?\" You have not eaten. Say:",
          options: [
            "No, I haven't.",
            "Yes, I haven't."
          ],
          answer: 0,
          why: "\"No\" goes with \"I haven't\". A \"yes\" would mean that you have eaten."
        },
        {
          q: "\"Why don't we take a taxi?\" What is the speaker doing?",
          options: [
            "Asking for a reason",
            "Complaining",
            "Suggesting a taxi"
          ],
          answer: 2,
          why: "\"Why don't we ...?\" is a friendly way to suggest something."
        }
      ]
    },
    {
      name: "What changes after \"Can you tell me\"?",
      say: [
        "\"Can you tell me\", \"Do you know\" and \"I don't know\" already start the sentence. After them, use the order of a *normal sentence*: the person first, then the verb. There is no do, does or did."
      ],
      tables: [
        {
          cols: [
            "Question alone",
            "Inside another sentence"
          ],
          rows: [
            [
              "Where *is the lift*?",
              "Can you tell me where *the lift is*?"
            ],
            [
              "What time *does it open*?",
              "Do you know what time *it opens*?"
            ],
            [
              "Where *did he go*?",
              "I don't know where *he went*."
            ],
            [
              "*Is she* at home?",
              "Do you know *if she is* at home?"
            ],
            [
              "Who *has* the key?",
              "Do you know who *has* the key?"
            ]
          ],
          note: "A yes or no question needs \"if\"."
        }
      ],
      not: {
        wrong: "Do you know where is the station?",
        right: "Do you know where the station is?"
      },
      to: [
        "indirect-q"
      ],
      try: [
        {
          q: "Can you tell me where ___?",
          options: [
            "the medical shop is",
            "is the medical shop"
          ],
          answer: 0,
          why: "\"Can you tell me\" is already the question. After \"where\", the shop comes before \"is\"."
        },
        {
          q: "I don't know why ___.",
          options: [
            "did he leave",
            "he did left",
            "he left"
          ],
          answer: 2,
          why: "Inside a sentence there is no \"did\", so the verb takes its past form: he left."
        },
        {
          q: "Do you know ___ the shop is open?",
          options: [
            "is",
            "if",
            "does"
          ],
          answer: 1,
          why: "Behind it is a yes or no question: Is the shop open? It joins with \"if\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "With family and friends",
      ex: [
        "Have you had dinner?",
        "How was your day?",
        "Why don't we go for a walk?",
        "Who's picking up the kids?"
      ]
    },
    {
      name: "Shops and money",
      ex: [
        "How much is this?",
        "Do you have this in a bigger size?",
        "Can I pay by card?",
        "Which one is cheaper?"
      ]
    },
    {
      name: "Travel and the doctor",
      ex: [
        "Does this bus go to the airport?",
        "How long does it take?",
        "What is this medicine for?",
        "How often should I take it?"
      ]
    },
    {
      name: "At work",
      ex: [
        "Did you get my email?",
        "Who should I ask about leave?",
        "How do I book this room?",
        "What time does the meeting start?"
      ]
    }
  ],
  talk: {
    title: "A short talk: a new neighbour in the lift",
    lines: [
      [
        "Leela",
        "Hello! *Are you* new here?"
      ],
      [
        "Imran",
        "Yes, we moved in on Friday. *How long have you* lived here?"
      ],
      [
        "Leela",
        "Six years. *Which floor are you* on?"
      ],
      [
        "Imran",
        "The fourth. *Who lives* above us? We hear a piano."
      ],
      [
        "Leela",
        "That's my daughter! *Does it* bother you?"
      ],
      [
        "Imran",
        "Not at all. *Who does she* learn *from*?"
      ],
      [
        "Leela",
        "A teacher near the park. *Why don't you* come up for tea and listen?"
      ],
      [
        "Imran",
        "We'd love to. *What time should we* come?"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Checking a yes or a no",
        r: "Start with the helper: be, do, does, did, have, can or will.",
        ex: [
          "Are you on the call?",
          "Did the tests pass?",
          "Have you merged it?"
        ]
      },
      {
        name: "Asking for a piece of information",
        r: "A question word goes first: where, when, why, how, how long. The helper still comes before the subject.",
        ex: [
          "Where can I find the logs?",
          "How long does the build take?",
          "When will it be ready?"
        ]
      },
      {
        name: "Asking who or what did something",
        r: "Here \"who\" or \"what\" is the subject itself, so use no do, does or did.",
        ex: [
          "Who broke the build?",
          "What caused the crash?",
          "Which team owns this service?"
        ]
      },
      {
        name: "Asking how to do something",
        r: "\"How to ...?\" is a title, not a question. To ask, add a helper and a subject: \"How do I ...?\" or \"How can I ...?\"",
        ex: [
          "How do I reset my password?",
          "How can we reduce the build time?",
          "What should I do next?"
        ]
      },
      {
        name: "Suggesting something, or showing surprise",
        r: "Ask with \"not\": the short form with n't goes before the subject.",
        ex: [
          "Why don't we ask the client?",
          "Isn't the build ready yet?",
          "Don't you have access?"
        ]
      },
      {
        name: "Checking what you just heard, in speech",
        r: "A statement with a rising voice checks something or shows surprise. It is fine in speech, but it is not the way to ask for new information.",
        ex: [
          "\"You deployed on Friday?\" (I am surprised.)",
          "\"Did you deploy on Friday?\" (I do not know.)"
        ]
      },
      {
        name: "Quick chat between teammates",
        r: "Short chat questions with no verb are normal here.",
        ex: [
          "Any update?",
          "Lunch?"
        ]
      }
    ],
    no: [
      {
        name: "A question inside another sentence",
        ex: "Do you know where Vikram sits?",
        t: "indirect-q"
      },
      {
        name: "Checking a fact you think you know",
        ex: "The build is green, isn't it?",
        t: "tags"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      ask: "question word",
      small: "helper",
      who: "subject",
      verb: "verb",
      what: "the rest"
    },
    frames: [
      {
        tab: "Say it",
        blocks: [
          [
            "who",
            "you"
          ],
          [
            "verb",
            "joined"
          ],
          [
            "what",
            "the team"
          ]
        ],
        end: ".",
        say: "You joined the team.",
        note: "A statement about the past: subject, verb, object."
      },
      {
        tab: "Ask it",
        blocks: [
          [
            "small",
            "did"
          ],
          [
            "who",
            "you"
          ],
          [
            "verb",
            "join"
          ],
          [
            "what",
            "the team"
          ]
        ],
        end: "?",
        say: "Did you join the team?",
        note: "\"did\" comes in before the subject and takes the past. The verb is plain again: join."
      },
      {
        tab: "When...?",
        blocks: [
          [
            "ask",
            "when"
          ],
          [
            "small",
            "did"
          ],
          [
            "who",
            "you"
          ],
          [
            "verb",
            "join"
          ],
          [
            "what",
            "the team"
          ]
        ],
        end: "?",
        say: "When did you join the team?",
        note: "The question word goes first, and the order after it stays. A common habit is \"When you joined the team?\""
      },
      {
        tab: "Who...?",
        blocks: [
          [
            "ask",
            "who"
          ],
          [
            "verb",
            "joined"
          ],
          [
            "what",
            "the team"
          ]
        ],
        end: "?",
        say: "Who joined the team?",
        note: "Here \"who\" is the subject itself. So \"did\" goes away, and the verb keeps its past form."
      },
      {
        tab: "With be",
        blocks: [
          [
            "ask",
            "why"
          ],
          [
            "small",
            "are"
          ],
          [
            "who",
            "you"
          ],
          [
            "what",
            "late"
          ]
        ],
        end: "?",
        say: "Why are you late?",
        note: "With be there is no \"do\": \"are\" itself moves before the subject. A common habit is \"Why you are late?\""
      }
    ]
  },
  form: [
    [
      "yes or no, with be",
      "be + subject",
      "Are you on the call?"
    ],
    [
      "yes or no, an action now or usually",
      "do / does + subject + plain verb",
      "Does Asha work here?"
    ],
    [
      "an action in the past",
      "did + subject + plain verb",
      "Did you send the email?"
    ],
    [
      "with have, will, can, should",
      "that helper + subject + verb",
      "Have you tested it? Can you join?"
    ],
    [
      "two helpers",
      "only the first one moves",
      "Has it been tested? Will you be joining?"
    ],
    [
      "with a question word",
      "question word + helper + subject + verb",
      "Where does he sit? Why are you late?"
    ],
    [
      "how many, how long, which + noun",
      "keep them together at the front",
      "How many bugs did you find?"
    ],
    [
      "who or what is the subject",
      "who / what + verb, no \"do\"",
      "Who wrote this? What happened?"
    ],
    [
      "with a preposition",
      "the preposition goes last",
      "Who are you working with?"
    ],
    [
      "negative",
      "helper + n't + subject",
      "Why didn't you ask? Isn't it ready?"
    ],
    [
      "inside another sentence",
      "subject first, as in a statement",
      "Could you tell me where the file is?"
    ]
  ],
  rules: [
    {
      r: "In speech, a normal sentence with a rising voice can check something or show surprise. It is not the way to ask for new information.",
      ex: [
        "\"You walked all the way?\" (I am surprised.)",
        "\"Did you walk?\" (I do not know.)"
      ],
      more: true
    },
    {
      r: "With two helpers, only the first one moves. The other stays next to the verb.",
      ex: [
        "Has the lift been repaired?",
        "Will you be joining us?",
        "How long have you been waiting?"
      ],
      not: "Has been the lift repaired?",
      more: true
    },
    {
      r: "\"Why didn't you ...?\" can sound like blame. To ask for a reason kindly, ask about the cause, not the person.",
      ex: [
        "Why didn't you call? (can sound like blame)",
        "Did something come up?",
        "What made you decide against it?"
      ],
      more: true
    },
    {
      r: "Use \"which\" for a choice from a small, known set, and \"what\" for an open choice. \"Whose\" asks about the owner. \"Whom\" is formal: in speech, \"who\" is normal.",
      ex: [
        "Which environment failed, staging or production?",
        "What tools do you use?",
        "Whose laptop is this?",
        "Who did you ask? (formal: Whom did you ask?)"
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "what or how?",
      cols: [
        "what",
        "how"
      ],
      rows: [
        [
          "What does the page look like?",
          "How does the page look?",
          "Same meaning. With \"like\", the word is \"what\"."
        ],
        [
          "What is this called?",
          "How do you say this in English?",
          "\"call\" takes what. \"say\", \"spell\" and \"pronounce\" take how."
        ],
        [
          "What do you think of the design?",
          "How do you feel about the design?",
          "\"think\" takes what. \"feel\" takes how."
        ],
        [
          "What is the new lead like?",
          "How is the new lead?",
          "Describe her. / Is she well, is it going well?"
        ]
      ],
      tip: "If the question ends in \"like\" or \"called\", start it with \"what\"."
    }
  ],
  say: [
    {
      r: "In a yes-or-no question, the voice usually goes up at the end. In a question with a question word, it goes down.",
      ex: [
        "Are you free at FOUR? (up)",
        "Is the build READy? (up)",
        "Where is the MEETing? (down)",
        "Why did it FAIL? (down)"
      ]
    },
    {
      r: "A question-word question said with a rising voice sounds as if you did not hear the answer. A yes-or-no question said flat can sound like an order.",
      ex: [
        "Where is the meeting? (up: \"Sorry, where did you say?\")",
        "Are you coming? (flat and falling: it sounds like a demand)"
      ]
    },
    {
      r: "The helper and the subject are weak and quick. The question word and the main verb are strong.",
      ex: [
        "WHAT do you DO? (\"do you\" sounds like \"duh-yuh\")",
        "WHERE does he SIT? (\"does he\" sounds like \"duh-zee\")",
        "Can you JOIN? (\"can you\" sounds like \"kuhn-yuh\")"
      ]
    },
    {
      r: "A negative helper is strong, and the n't is never dropped. It stays one piece with the helper.",
      ex: [
        "WHY DIDn't you ASK?",
        "ISn't it READy?",
        "DON'T you have ACcess?"
      ]
    },
    {
      r: "With \"or\", the voice goes up on the first choice and down on the last.",
      ex: [
        "Is it a BUG (up) or a FEAture (down)?",
        "Shall we meet toDAY (up) or toMORrow (down)?"
      ]
    }
  ],
  traps: [
    {
      wrong: "Where you are going?",
      right: "Where are you going?",
      note: "After a question word, the helper still comes before the person. (Step 4)",
      habit: true
    },
    {
      wrong: "When you came to Chennai?",
      right: "When did you come to Chennai?",
      note: "A question about a past action needs \"did\" before the person, and then the plain verb. (Step 4)",
      habit: true
    },
    {
      wrong: "Did you saw my keys?",
      right: "Did you see my keys?",
      note: "\"Did\" already shows the past, so the verb stays plain. (Step 3)"
    },
    {
      wrong: "Are you want some water?",
      right: "Do you want some water?",
      note: "\"Want\" is a plain verb, so ask with \"do\". (Step 2)"
    },
    {
      wrong: "Who did break this glass?",
      right: "Who broke this glass?",
      note: "\"Who\" is the person who did it, so there is no \"did\". (Step 6)"
    },
    {
      wrong: "How does your new flat look like?",
      right: "What does your new flat look like?",
      note: "\"Look like\" takes \"what\". Or drop \"like\": \"How does your new flat look?\" (Step 8)"
    },
    {
      wrong: "How to change my address?",
      right: "How do I change my address?",
      note: "\"How to\" is a title for a guide. A question needs \"do I\" or \"can I\". (Step 8)",
      habit: true
    },
    {
      wrong: "Why you didn't call me?",
      right: "Why didn't you call me?",
      note: "\"Didn't\" goes before \"you\", in one piece. (Step 9)",
      habit: true
    },
    {
      wrong: "Who all are coming to dinner?",
      right: "Who is coming to dinner?",
      note: "\"Who all\" asks for the full list in Indian English. Elsewhere, say \"Who is coming?\" or \"Who else is coming?\" (Step 6)",
      habit: true
    },
    {
      wrong: "Do you know where is Meera?",
      right: "Do you know where Meera is?",
      note: "Inside another sentence, the person comes first, then \"is\". (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "___ your phone working now?",
      options: [
        "Is",
        "Does",
        "Do"
      ],
      answer: 0,
      why: "\"Working\" goes with \"is\". One phone is \"it\", so: Is."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "___ Kavita work from home on Fridays?",
      options: [
        "Do",
        "Does",
        "Is"
      ],
      answer: 1,
      why: "\"Work\" is a plain verb and Kavita is \"she\", so the question starts with \"Does\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "did",
        "you",
        "lock",
        "the",
        "door"
      ],
      answers: [
        "Did you lock the door?"
      ],
      why: "A past question starts with \"did\", then the person, then the plain verb.",
      end: "?"
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Where you are going?",
      answers: [
        "Where are you going?"
      ],
      why: "After the question word, \"are\" comes before \"you\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Did Arjun ___ the bill? (pay)",
      answers: [
        "pay"
      ],
      why: "After \"did\" the verb is plain: pay, not paid."
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "When",
        "the",
        "film",
        "start?"
      ],
      gap: 1,
      word: "does",
      options: [
        "does",
        "is",
        "do"
      ],
      why: "\"Start\" is a verb and the film is one thing, so \"does\" goes before the film."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "How many people you invited?",
      answers: [
        "How many people did you invite?",
        "How many people have you invited?"
      ],
      why: "\"How many people\" stays together. Then the helper comes before \"you\": did you invite."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "Which one is right?",
      options: [
        "Who did cook this curry?",
        "Who cooked this curry?",
        "Who this curry cooked?"
      ],
      answer: 1,
      why: "\"Who\" is the person who cooked, so there is no \"did\". The verb stays in its past form."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "how",
        "long",
        "does",
        "the",
        "journey",
        "take"
      ],
      answers: [
        "How long does the journey take?"
      ],
      why: "\"How long\" stays together at the front. Then does, the journey, and the plain verb.",
      end: "?"
    },
    {
      t: "fix",
      stage: 3,
      step: 10,
      wrong: "Could you tell me when does the museum open?",
      answers: [
        "Could you tell me when the museum opens?",
        "Could you tell me when the museum will open?",
        "Could you tell me when the museum is open?"
      ],
      why: "Inside another sentence there is no \"does\". The person or thing comes first, and the -s returns: the museum opens."
    },
    {
      t: "fix",
      stage: 3,
      step: 10,
      wrong: "Do you know why did the train stopped?",
      answers: [
        "Do you know why the train stopped?",
        "Do you know why the train has stopped?",
        "Do you know why the train had stopped?"
      ],
      why: "After \"Do you know\" there is no \"did\": the train stopped."
    },
    {
      t: "order",
      stage: 3,
      step: 10,
      tiles: [
        "can",
        "you",
        "tell",
        "me",
        "who",
        "has",
        "the",
        "house",
        "keys"
      ],
      answers: [
        "Can you tell me who has the house keys?"
      ],
      why: "\"Can\" comes before \"you\". Then \"who\" is the person who has them, so no \"does\" is needed.",
      end: "?"
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "In which question did Meera make the call?",
      options: [
        "Who called Meera?",
        "Who did Meera call?"
      ],
      answer: 1,
      why: "In \"Who did Meera call?\", Meera did it. In \"Who called Meera?\", someone else called her."
    },
    {
      t: "choose",
      stage: 1,
      step: 0,
      q: "A friend says \"You walked home?\" with a rising voice. What is she doing?",
      options: [
        "checking something that surprises her",
        "asking about your plans",
        "telling you to walk home"
      ],
      answer: 0,
      why: "A normal sentence with a rising voice shows surprise or checks a fact. The plain question is \"Did you walk home?\""
    },
    {
      t: "choose",
      stage: 1,
      step: 0,
      q: "\"Why didn't you call the doctor?\" How can this sound?",
      options: [
        "like praise",
        "like an offer of help",
        "like blame"
      ],
      answer: 2,
      why: "A \"why\" question with not often carries blame. Softer: \"Did something come up?\""
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Who did break the window?",
      answers: [
        "Who broke the window?",
        "Who has broken the window?"
      ],
      why: "\"Who\" is the person who did it, so there is no \"did\". The verb takes its past form: broke."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "who",
        "are",
        "you",
        "talking",
        "to"
      ],
      answers: [
        "Who are you talking to?"
      ],
      why: "The small word \"to\" goes to the end. \"To whom are you talking?\" is correct, but very formal.",
      end: "?"
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Why you didn't wait for me?",
      answers: [
        "Why didn't you wait for me?",
        "Why did you not wait for me?"
      ],
      why: "\"Didn't\" goes before \"you\". The full form \"did you not\" is more formal."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "What does your new flat look ___?",
      answers: [
        "like"
      ],
      why: "A \"what\" question about how something looks ends in \"like\". With \"how\" there is no \"like\": \"How does it look?\""
    },
    {
      t: "fix",
      stage: 2,
      wrong: "How to reset my password?",
      answers: [
        "How do I reset my password?",
        "How can I reset my password?",
        "How should I reset my password?",
        "How would I reset my password?",
        "How could I reset my password?"
      ],
      why: "\"How to ...\" is a title. A question needs a helper and a subject after \"how\": do I, can I.",
      step: 8
    },
    {
      t: "place",
      stage: 2,
      words: [
        "Has",
        "the",
        "lift",
        "repaired",
        "yet?"
      ],
      gap: 3,
      word: "been",
      options: [
        "been",
        "be",
        "being"
      ],
      why: "There are two helpers: has and been. Only the first moves to the front, and \"been\" stays next to the verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "\"Where are you ___?\" \"I am from Indore.\"",
      answers: [
        "from"
      ],
      why: "The small word \"from\" goes to the end: \"Where are you from?\" \"From where are you?\" is stiff."
    },
    {
      t: "dictate",
      stage: 3,
      step: 9,
      say: "Why didn't you tell me about the party?",
      why: "You hear \"didn't\" before \"you\", as one strong piece. The n't is short, but it is there."
    },
    {
      t: "dictate",
      stage: 3,
      step: 7,
      say: "Who should I give the keys to?",
      why: "The helper \"should\" comes before \"I\", and the question ends with \"to\"."
    },
    {
      t: "say",
      stage: 2,
      step: 4,
      text: "Are you free on Sunday? Where is the wedding?",
      why: "Let the voice go up at the end of the yes or no question, and down at the end of the \"where\" question."
    },
    {
      t: "build",
      stage: 3,
      step: 9,
      start: "Did you call him?",
      why: "The helper stays before the person every time: did you, why did you, why didn't you.",
      steps: [
        {
          add: "last night",
          answers: [
            "Did you call him last night?"
          ],
          bad: [
            "Did you called him last night?",
            "You called him last night?"
          ]
        },
        {
          add: "why",
          answers: [
            "Why did you call him last night?"
          ],
          bad: [
            "Why you called him last night?",
            "Why you did call him last night?"
          ]
        },
        {
          add: "not",
          answers: [
            "Why didn't you call him last night?",
            "Why did you not call him last night?"
          ],
          bad: [
            "Why you didn't call him last night?",
            "Why not you called him last night?"
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "On a call with a client's engineer. Their API returns a 500 error on some requests. Ask for the reason.",
      plain: "Why API is returning 500 for some requests?",
      answers: [
        "Why is the API returning 500 for some requests?",
        "Why does the API return a 500 for some requests?",
        "Sorry, quick question: why is the API returning 500 for some requests?",
        "Do you know why the API is returning 500 for some requests?"
      ],
      need: [
        {
          label: "A helper before \"the API\" (\"Why is the API ...?\"), or an opener like \"Do you know why the API ...\"",
          re: "\\b(why|what) (is|are|do|does|did|would|has|have|was|were|might|could|can|makes|made|causes|caused)\\b|\\b(know|tell me|tell us|wondering|idea|sure|understand|see|find out|check|explain|clear) why (the|your|this|some|we) |\\b(is|was) there (a|any) reason\\b"
        },
        {
          label: "Name the error: 500",
          any: [
            "500"
          ]
        }
      ],
      avoid: [
        {
          label: "After \"why\", the helper comes before \"the API\"",
          q: true,
          begins: [
            "why the api",
            "why api",
            "why your api",
            "sorry why the api",
            "sorry why api",
            "hi why the api",
            "hi why api",
            "why this api"
          ]
        },
        {
          label: "After an opener like \"Do you know why\", use statement order: \"why the API is returning\"",
          any: [
            "know why is",
            "know why does",
            "know why are",
            "know why did",
            "tell me why is",
            "tell me why does",
            "tell us why is",
            "tell us why does",
            "explain why is",
            "explain why does",
            "idea why is",
            "wondering why is"
          ]
        }
      ],
      bad: [
        "Why the API is returning 500 for some requests?",
        "Why API returns 500 for some requests?",
        "Sorry, why the API is returning 500?",
        "Do you know why is the API returning 500 for some requests?"
      ],
      why: "After \"why\", the helper comes before the subject: \"why is the API\". After an opener like \"Do you know\", the inside goes back to statement order.",
      step: 4
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "From where you are buying these mangoes?",
      answers: [
        "Where are you buying these mangoes from?",
        "Where do you buy these mangoes from?",
        "Where did you buy these mangoes from?",
        "Where did you buy these mangoes?",
        "Where do you buy these mangoes?",
        "From where are you buying these mangoes?",
        "Where are you buying these mangoes?"
      ],
      why: "The helper goes before \"you\", and \"from\" moves to the end. \"From where are you ...?\" is correct, but stiff."
    },
    {
      t: "choose",
      stage: 3,
      q: "In a design review you want to know why a queue was not used, without blaming anyone. Which is best?",
      options: [
        "Why you didn't use a queue here?",
        "Why didn't you use a queue here?",
        "What made you decide against a queue here?"
      ],
      answer: 2,
      why: "\"What made you decide\" asks about the reasons, not the person. \"Why didn't you\" is correct, but can sound like blame. \"Why you didn't\" has the wrong order."
    },
    {
      t: "match",
      stage: 1,
      step: 5,
      left: [
        "How long is the flight?",
        "How often do you swim?",
        "How far is the beach?",
        "How much is a ticket?",
        "How many people came?"
      ],
      right: [
        "About two hours.",
        "Once or twice a week.",
        "Six kilometres.",
        "Two hundred rupees.",
        "Thirty."
      ],
      why: "\"How\" joins another word to ask for a length of time, how many times, a distance, a price or a number."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "Do you can help me with this bag?",
      answers: [
        "Can you help me with this bag?",
        "Could you help me with this bag?"
      ],
      why: "\"Can\" is a helper, so it moves to the front on its own. Do not add \"do\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "\"Have they left?\" \"Yes, they ___.\"",
      answers: [
        "have"
      ],
      why: "The short answer uses the helper of the question: have."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "should",
        "we",
        "bring",
        "some",
        "sweets"
      ],
      answers: [
        "Should we bring some sweets?"
      ],
      why: "\"Should\" is a helper, so it goes before \"we\".",
      end: "?"
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "\"She plays the violin.\" What is the question?",
      options: [
        "Is she play the violin?",
        "Does she play the violin?",
        "Does she plays the violin?"
      ],
      answer: 1,
      why: "There is no helper to move, so add \"does\". The -s then leaves the verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Are you like this colour?",
      answers: [
        "Do you like this colour?"
      ],
      why: "\"Like\" is a verb here, so ask with \"do\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "___ your brother married? (one word)",
      answers: [
        "Is",
        "Was"
      ],
      why: "\"Married\" says how someone is. Your brother is \"he\", so use \"is\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Where ___ you yesterday evening? I rang your bell twice.",
      answers: [
        "were"
      ],
      why: "\"Where\" asks about a place, and there is no other verb. \"You\" takes \"were\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Did she took the children to school?",
      answers: [
        "Did she take the children to school?",
        "Has she taken the children to school?"
      ],
      why: "After \"did\" the verb is plain: take."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "What time the film starts?",
      answers: [
        "What time does the film start?",
        "What time will the film start?",
        "What time is the film starting?"
      ],
      why: "\"Start\" is a verb, so add \"does\" before the film. The -s leaves the verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "\"___ do you see your dentist?\" \"Twice a year.\" (two words)",
      answers: [
        "How often"
      ],
      why: "\"Twice a year\" says how many times: how often."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "\"Who ___ this cake?\" \"My sister made it.\"",
      answers: [
        "made",
        "baked"
      ],
      why: "\"Who\" is the person who made it, so there is no \"did\": who made."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "How this dish is called?",
      answers: [
        "What is this dish called?",
        "What do you call this dish?"
      ],
      why: "\"Called\" takes \"what\", and \"is\" comes before the dish."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "How ___ I get to the station from here?",
      answers: [
        "do",
        "can",
        "could",
        "should",
        "would",
        "will"
      ],
      why: "A real question needs a helper before \"I\". \"How to get\" is only a title."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "why",
        "don't",
        "we",
        "eat",
        "outside",
        "tonight"
      ],
      answers: [
        "Why don't we eat outside tonight?"
      ],
      why: "To suggest something, say \"why don't we\" and the plain verb.",
      end: "?",
      also: [
        "Tonight why don't we eat outside?"
      ]
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Your cousin has just moved to a new city. Write six questions for a phone call: two with a yes or no answer, two with where, when, why or how, one that starts with \"Who\" or \"What\" and has no \"do\", and one that ends in with, for, from or to.",
      min: 6,
      checklist: [
        "A helper stands before the person in every question that needs one",
        "After do, does and did the verb is plain",
        "One question starts with who or what and has no do, does or did"
      ],
      model: "Is the flat big enough for all of you? Did the children like their new school? How long does it take you to get to work? Why did you choose that area? Who helped you with the boxes? Who do the children play with in the evening?"
    },
    {
      kind: "speak",
      ask: "An interviewer says: \"Do you have any questions for us?\" Ask four questions aloud about the team, the work and the first month. Let your voice fall at the end of each question-word question.",
      secs: 45,
      checklist: [
        "Each question had a helper before the subject",
        "Your voice went down on the question-word questions",
        "You did not start any question with \"How to\""
      ],
      model: "What does a good first month look like in this role? How is the team split between new features and support? Who would I be working with most closely? How do you decide what goes into a release?"
    }
  ],
  probe: [
    4,
    7,
    16
  ],
  see: [
    "t:indirect-q",
    "t:tags",
    "t:not",
    "t:be",
    "t:requests",
    "t:verb-with",
    "l:question-frames",
    "u:sn-tone-rise",
    "u:sn-tone-fall",
    "u:sp-your-questions",
    "u:sp-clarify",
    "u:wr-good-question"
  ],
  advPractice: [
    14,
    15,
    21,
    29
  ]
};
