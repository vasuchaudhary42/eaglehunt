// Grammar topic "parts". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "parts",
  name: "Parts of speech",
  title: "Noun, verb, adjective: the kinds of words",
  level: "core",
  hook: "Every word has a kind, and the kind decides its form and its place. After \"the\" comes a noun. After \"will\" comes a verb.",
  use: "To know which form a sentence needs: advice or advise, good or well, quick or quickly. The other lessons use these names, so learn them once here.",
  glance: {
    cols: [
      "Kind",
      "What it does",
      "Example"
    ],
    rows: [
      [
        "noun",
        "names a person, place, thing or idea",
        "*Asha*, *market*, *rice*, *advice*"
      ],
      [
        "pronoun",
        "stands in place of a noun",
        "*she*, *it*, *them*"
      ],
      [
        "verb",
        "says what someone does or is",
        "*cook*, *go*, *is*, *have*"
      ],
      [
        "adjective",
        "describes a noun",
        "a *quick* reply"
      ],
      [
        "adverb",
        "says how, when, where or how often",
        "reply *quickly*"
      ],
      [
        "determiner",
        "starts a noun group",
        "*a*, *the*, *my*, *this*"
      ],
      [
        "preposition",
        "stands before a noun",
        "*in* the bag, *at* six"
      ],
      [
        "conjunction",
        "joins words or two halves of a sentence",
        "*and*, *but*, *because*"
      ]
    ]
  },
  steps: [
    {
      name: "What is a noun, and what is a pronoun?",
      say: [
        "A noun is a name: of a person, a place, a thing or an idea. When we already know the name, we use a short word in its place: a pronoun."
      ],
      tables: [
        {
          cols: [
            "The noun names",
            "Examples"
          ],
          rows: [
            [
              "a person",
              "*Asha*, *doctor*, *uncle*"
            ],
            [
              "a place",
              "*Jaipur*, *kitchen*, *school*"
            ],
            [
              "a thing",
              "*phone*, *key*, *milk*"
            ],
            [
              "an idea you cannot touch",
              "*advice*, *time*, *help*"
            ]
          ]
        },
        {
          title: "From noun to pronoun",
          cols: [
            "Noun",
            "Pronoun",
            "Example"
          ],
          rows: [
            [
              "Rohan",
              "he, him",
              "*He* is here. Ask *him*."
            ],
            [
              "my aunt",
              "she, her",
              "*She* is here. Ask *her*."
            ],
            [
              "the key",
              "it",
              "*It* is on the table."
            ],
            [
              "the children",
              "they, them",
              "*They* are out. Call *them*."
            ]
          ]
        }
      ],
      not: {
        wrong: "My keys are lost. I cannot find.",
        right: "My keys are lost. I cannot find them."
      },
      to: [
        "pronouns"
      ],
      try: [
        {
          q: "Which word is a noun?",
          options: [
            "happy",
            "kitchen",
            "often"
          ],
          answer: 1,
          why: "\"Kitchen\" is the name of a place, so it is a noun."
        },
        {
          q: "\"Where is the milk?\" \"___ is in the fridge.\"",
          options: [
            "It",
            "He",
            "Is"
          ],
          answer: 0,
          why: "The milk is one thing, so the pronoun is \"it\"."
        },
        {
          q: "\"Your help saved us.\" What is \"help\" here?",
          options: [
            "a verb",
            "a noun"
          ],
          answer: 1,
          why: "After \"your\" comes a noun. Here \"help\" is the thing you gave."
        }
      ]
    },
    {
      name: "Can a noun stand alone, or does it need a, the or my?",
      say: [
        "When you mean *one* thing that you can count, put a small word before it: a, an, the, my or this. Names of people and towns do not need one."
      ],
      tables: [
        {
          cols: [
            "Small word",
            "When",
            "Example"
          ],
          rows: [
            [
              "*a*, *an*",
              "one, not known yet",
              "I need *a* bag."
            ],
            [
              "*the*",
              "we both know which one",
              "Close *the* door."
            ],
            [
              "*my*, *your*, *her*",
              "whose it is",
              "Where is *your* umbrella?"
            ],
            [
              "*this*, *that*",
              "the one here, the one there",
              "Try *this* mango."
            ],
            [
              "*some*, *every*",
              "how many or how much",
              "We have *some* rice."
            ]
          ],
          note: "These words are called determiners. A, an and the are also called articles."
        }
      ],
      not: {
        wrong: "She bought new sofa.",
        right: "She bought a new sofa."
      },
      to: [
        "a-the",
        "nouns"
      ],
      try: [
        {
          q: "I need ___ for this wall.",
          options: [
            "ladder",
            "a ladder"
          ],
          answer: 1,
          why: "A ladder is one thing you can count, so it needs a small word before it."
        },
        {
          q: "My cousin lives in ___.",
          options: [
            "the Nagpur",
            "Nagpur"
          ],
          answer: 1,
          why: "The name of a town stands alone."
        },
        {
          q: "Is this ___?",
          options: [
            "your bag",
            "bag"
          ],
          answer: 0,
          why: "\"Bag\" is one thing you can count. It cannot stand alone."
        }
      ]
    },
    {
      name: "What is a verb?",
      say: [
        "A verb says what someone does, or what someone or something is. Every full sentence needs one. After *will*, *can*, *to* and *please*, the next word is usually a verb."
      ],
      tables: [
        {
          cols: [
            "Kind of verb",
            "Verbs",
            "Example"
          ],
          rows: [
            [
              "an action",
              "cook, go, buy, call",
              "I *cook* on Sundays."
            ],
            [
              "the mind or feelings",
              "know, want, like, need",
              "We *need* a plumber."
            ],
            [
              "what is yours",
              "have, own",
              "They *have* two dogs."
            ],
            [
              "am, is, are, was, were",
              "be",
              "The soup *is* hot."
            ]
          ],
          note: "No other verb in the sentence? Then you need am, is or are."
        }
      ],
      not: {
        wrong: "The tea very sweet.",
        right: "The tea is very sweet."
      },
      to: [
        "be",
        "present"
      ],
      try: [
        {
          q: "In \"My uncle grows roses\", which word is the verb?",
          options: [
            "uncle",
            "grows",
            "roses"
          ],
          answer: 1,
          why: "\"Grows\" says what the uncle does."
        },
        {
          q: "Which one is a full sentence?",
          options: [
            "My sister at home now.",
            "My sister is at home now."
          ],
          answer: 1,
          why: "It has a verb: \"is\". The other line has none."
        },
        {
          q: "Can you ___ me a pen?",
          options: [
            "lend",
            "loan of"
          ],
          answer: 0,
          why: "After \"can you\" comes a verb: lend."
        }
      ]
    },
    {
      name: "Why are there two verbs in \"has eaten\"?",
      say: [
        "The *last* verb carries the meaning. The word before it is a helper verb. It makes a question, a \"not\", or shows the time."
      ],
      tables: [
        {
          cols: [
            "Helper",
            "Main verb",
            "Sentence"
          ],
          rows: [
            [
              "do, does, did",
              "eat",
              "I *did* not *eat* it."
            ],
            [
              "am, is, are",
              "eating",
              "He *is eating* now."
            ],
            [
              "has, have",
              "eaten",
              "She *has eaten* already."
            ],
            [
              "will, can, should",
              "eat",
              "You *should eat* something."
            ]
          ]
        },
        {
          title: "The same word can be a helper or the main verb",
          cols: [
            "Helper",
            "Main verb"
          ],
          rows: [
            [
              "I *have* paid the bill.",
              "I *have* a cold."
            ],
            [
              "*Did* you call?",
              "I *did* the dishes."
            ],
            [
              "She *is* sleeping.",
              "She *is* a nurse."
            ]
          ]
        }
      ],
      not: {
        wrong: "He not eat fish.",
        right: "He does not eat fish."
      },
      to: [
        "not",
        "ask"
      ],
      try: [
        {
          q: "In \"They will visit us in May\", which is the helper verb?",
          options: [
            "visit",
            "will",
            "us"
          ],
          answer: 1,
          why: "\"Visit\" is the action. \"Will\" stands before it and shows the future."
        },
        {
          q: "In which sentence is \"have\" the main verb?",
          options: [
            "I have a headache.",
            "I have lost my ring."
          ],
          answer: 0,
          why: "There, \"have\" is the only verb. In the other one, \"lost\" is the main verb."
        },
        {
          q: "I ___ like cold tea.",
          options: [
            "not",
            "do not"
          ],
          answer: 1,
          why: "A \"not\" needs a helper before the verb: do not like."
        }
      ]
    },
    {
      name: "What do subject and object mean?",
      say: [
        "These are jobs, not kinds of words. The *subject* stands before the verb: it does the action, or it is who or what we talk about. The *object* receives the action and stands after it. Five pronouns change their form with the job."
      ],
      tables: [
        {
          cols: [
            "Subject",
            "Verb",
            "Object"
          ],
          rows: [
            [
              "The dog",
              "bit",
              "the postman."
            ],
            [
              "My wife",
              "drives",
              "a red car."
            ],
            [
              "We",
              "invited",
              "everyone."
            ]
          ]
        },
        {
          title: "The pronoun changes",
          cols: [
            "Before the verb",
            "After the verb"
          ],
          rows: [
            [
              "*I* called Asha.",
              "Asha called *me*."
            ],
            [
              "*He* knows us.",
              "We know *him*."
            ],
            [
              "*She* helped them.",
              "They helped *her*."
            ],
            [
              "*We* met Ravi.",
              "Ravi met *us*."
            ],
            [
              "*They* saw the film.",
              "The film bored *them*."
            ]
          ],
          note: "You and it never change."
        }
      ],
      not: {
        wrong: "Him lives next door.",
        right: "He lives next door."
      },
      to: [
        "order",
        "pronouns"
      ],
      try: [
        {
          q: "In \"The rain spoiled our picnic\", what is the object?",
          options: [
            "The rain",
            "our picnic",
            "spoiled"
          ],
          answer: 1,
          why: "The picnic received the action, and it stands after the verb."
        },
        {
          q: "Please help ___ with these bags.",
          options: [
            "I",
            "me"
          ],
          answer: 1,
          why: "The word stands after the verb \"help\", so it is \"me\"."
        },
        {
          q: "___ wants to speak to you.",
          options: [
            "She",
            "Her"
          ],
          answer: 0,
          why: "This word stands before the verb, so it is \"she\"."
        }
      ]
    },
    {
      name: "What is an adjective, and where does it go?",
      say: [
        "An adjective describes a noun. It goes *before* the noun, or *after* am, is, are, was or were. It never takes -s, even when the noun does."
      ],
      tables: [
        {
          cols: [
            "Before the noun",
            "After is, are, was"
          ],
          rows: [
            [
              "a *cold* drink",
              "The drink is *cold*."
            ],
            [
              "*heavy* bags",
              "The bags are *heavy*."
            ],
            [
              "an *honest* man",
              "He was *honest*."
            ],
            [
              "*tired* children",
              "The children were *tired*."
            ]
          ],
          note: "It also comes after look, feel, seem, smell and taste: \"You look tired.\" \"It smells good.\""
        }
      ],
      not: {
        wrong: "We stayed in two cheaps hotels.",
        right: "We stayed in two cheap hotels."
      },
      to: [
        "describing"
      ],
      try: [
        {
          q: "They have ___.",
          options: [
            "a garden big",
            "a big garden"
          ],
          answer: 1,
          why: "The adjective goes before the noun."
        },
        {
          q: "These shoes are ___.",
          options: [
            "expensives",
            "expensive"
          ],
          answer: 1,
          why: "An adjective never takes -s."
        },
        {
          q: "This curry smells ___.",
          options: [
            "wonderful",
            "wonderfully"
          ],
          answer: 0,
          why: "After \"smells\" you describe the curry, not an action. So use the adjective."
        }
      ]
    },
    {
      name: "quick or quickly? good or well?",
      say: [
        "Ask what the word describes. A person or a thing takes an adjective: *quick*, *good*. How you do something takes an adverb: *quickly*, *well*. Most adverbs end in -ly, but a few do not."
      ],
      tables: [
        {
          cols: [
            "Adjective",
            "Adverb",
            "The adverb in a sentence"
          ],
          rows: [
            [
              "slow",
              "slow*ly*",
              "He walks *slowly*."
            ],
            [
              "easy",
              "eas*ily*",
              "We found it *easily*."
            ],
            [
              "good",
              "*well*",
              "She sings *well*."
            ],
            [
              "fast",
              "*fast*",
              "You talk too *fast*."
            ],
            [
              "hard",
              "*hard*",
              "My parents worked *hard*."
            ],
            [
              "late",
              "*late*",
              "The bus came *late*."
            ]
          ],
          note: "\"Hardly\" means almost not: \"I hardly slept.\" \"Lately\" means recently."
        },
        {
          title: "Other adverbs",
          cols: [
            "It says",
            "Words"
          ],
          rows: [
            [
              "when",
              "now, today, soon, yesterday"
            ],
            [
              "where",
              "here, there, outside"
            ],
            [
              "how often",
              "always, often, never"
            ],
            [
              "how much",
              "very, too, almost"
            ]
          ]
        }
      ],
      not: {
        wrong: "He drives very careless.",
        right: "He drives very carelessly."
      },
      to: [
        "describing"
      ],
      try: [
        {
          q: "My daughter swims ___.",
          options: [
            "good",
            "well"
          ],
          answer: 1,
          why: "The word says how she swims, and the adverb of \"good\" is \"well\"."
        },
        {
          q: "We had a ___ lunch.",
          options: [
            "quick",
            "quickly"
          ],
          answer: 0,
          why: "The word describes \"lunch\", a noun, so use the adjective."
        },
        {
          q: "Which sentence means \"I worked a lot\"?",
          options: [
            "I hardly worked.",
            "I worked hard."
          ],
          answer: 1,
          why: "\"Hard\" is the adverb here. \"Hardly worked\" means almost no work."
        }
      ]
    },
    {
      name: "advice or advise? The noun and the verb",
      say: [
        "Look at the word before it. After *the, a, my, your* use the noun. After *to, will, can, please, did not* use the verb. Some pairs change their spelling. Others keep one spelling for both."
      ],
      tables: [
        {
          title: "The spelling changes",
          cols: [
            "Noun",
            "Verb"
          ],
          rows: [
            [
              "my *advice*",
              "to *advise*"
            ],
            [
              "a good *choice*",
              "to *choose*"
            ],
            [
              "a big *success*",
              "to *succeed*"
            ],
            [
              "a *loss*",
              "to *lose*"
            ],
            [
              "the *proof*",
              "to *prove*"
            ],
            [
              "my *belief*",
              "to *believe*"
            ]
          ]
        },
        {
          title: "The spelling stays the same",
          cols: [
            "Noun",
            "Verb"
          ],
          rows: [
            [
              "I need your *reply*.",
              "Please *reply* today."
            ],
            [
              "Give me a *call*.",
              "I will *call* you."
            ],
            [
              "Any *update*?",
              "I will *update* you."
            ],
            [
              "We have a *plan*.",
              "We *plan* to move."
            ]
          ],
          note: "So there is no need for \"updation\". The noun is \"update\"."
        }
      ],
      not: {
        wrong: "Did your brother success in the exam?",
        right: "Did your brother succeed in the exam?"
      },
      to: [
        "word-forms"
      ],
      try: [
        {
          q: "My aunt gave me some good ___.",
          options: [
            "advise",
            "advice"
          ],
          answer: 1,
          why: "After \"some good\" comes a noun: advice, with a c."
        },
        {
          q: "Hold my hand. I do not want to ___ you.",
          options: [
            "lose",
            "loss"
          ],
          answer: 0,
          why: "After \"to\" comes the verb: lose."
        },
        {
          q: "\"I will plan the menu.\" What is \"plan\" here?",
          options: [
            "a noun",
            "a verb"
          ],
          answer: 1,
          why: "After \"will\" comes a verb. In \"a plan\", it is a noun."
        }
      ]
    },
    {
      name: "What is a preposition, and what follows it?",
      say: [
        "A preposition is a small word like *in, on, at, to, for, with, about*. It stands before a noun or a pronoun. If you need a verb after it, add *-ing* to the verb."
      ],
      tables: [
        {
          cols: [
            "After it comes",
            "Example"
          ],
          rows: [
            [
              "a noun",
              "The keys are *in the drawer*."
            ],
            [
              "a noun for time",
              "The shop shuts *at nine*."
            ],
            [
              "a pronoun (me, him, them)",
              "Come *with me*."
            ],
            [
              "a verb + -ing",
              "Thank you *for coming*."
            ],
            [
              "a verb + -ing",
              "She is good *at drawing*."
            ]
          ],
          note: "\"To\" is often not a preposition. In \"I want to go\", the plain verb follows it."
        }
      ],
      not: {
        wrong: "He left without say goodbye.",
        right: "He left without saying goodbye."
      },
      to: [
        "in-on-at",
        "ing-to"
      ],
      try: [
        {
          q: "My son is afraid of ___ alone.",
          options: [
            "sleep",
            "sleeping"
          ],
          answer: 1,
          why: "\"Of\" is a preposition, so the verb after it takes -ing."
        },
        {
          q: "Is this gift for ___?",
          options: [
            "me",
            "I"
          ],
          answer: 0,
          why: "After a preposition use me, him, her, us or them."
        },
        {
          q: "Which word is a preposition in \"We walked to the temple\"?",
          options: [
            "walked",
            "temple",
            "to"
          ],
          answer: 2,
          why: "\"To\" stands before \"the temple\" and links it to \"walked\"."
        }
      ]
    },
    {
      name: "because or because of?",
      say: [
        "A conjunction such as *and, but, so, because, if* joins two halves, and each half has its own verb. *Because of* is different: only a noun comes after it."
      ],
      tables: [
        {
          cols: [
            "Word",
            "What it adds",
            "Example"
          ],
          rows: [
            [
              "*and*",
              "one more thing",
              "I cooked, *and* he washed up."
            ],
            [
              "*but*",
              "a contrast",
              "The flat is small, *but* it is comfortable."
            ],
            [
              "*so*",
              "the result",
              "I was tired, *so* I slept early."
            ],
            [
              "*because*",
              "the reason",
              "I slept early *because* I was tired."
            ],
            [
              "*if*",
              "a condition",
              "Call me *if* you need help."
            ]
          ]
        },
        {
          title: "The reason, in two ways",
          cols: [
            "because + who + verb",
            "because of + noun"
          ],
          rows: [
            [
              "*because* it was raining",
              "*because of* the rain"
            ],
            [
              "*because* the traffic was bad",
              "*because of* the traffic"
            ],
            [
              "*because* he is ill",
              "*because of* his illness"
            ]
          ]
        }
      ],
      not: {
        wrong: "We came late because of the road was closed.",
        right: "We came late because the road was closed."
      },
      to: [
        "joining"
      ],
      try: [
        {
          q: "The match stopped ___ bad light.",
          options: [
            "because",
            "because of"
          ],
          answer: 1,
          why: "\"Bad light\" is only a noun with its adjective. There is no verb, so use \"because of\"."
        },
        {
          q: "She did not eat ___ she was not hungry.",
          options: [
            "because",
            "because of"
          ],
          answer: 0,
          why: "After the gap there is a person and a verb: she was. So use \"because\"."
        },
        {
          q: "Which word joins the two halves in \"I ran, but I missed the bus\"?",
          options: [
            "ran",
            "but",
            "the"
          ],
          answer: 1,
          why: "\"But\" joins them and shows a contrast."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Dinner is ready.",
        "Please close the window quietly.",
        "The baby is sleeping, so talk softly.",
        "Can you give me some help?"
      ]
    },
    {
      name: "At the doctor",
      ex: [
        "I have a bad cough.",
        "I slept badly because of the pain.",
        "What do you advise?",
        "Thank you for seeing me today."
      ]
    },
    {
      name: "In shops and on the road",
      ex: [
        "This shirt is too tight.",
        "Do you have a bigger size?",
        "Please drive slowly.",
        "We missed the bus because we left late."
      ]
    },
    {
      name: "At work",
      ex: [
        "Thanks for the quick reply.",
        "I'll reply in detail tomorrow.",
        "Any update on the new laptop?",
        "The meeting went well."
      ]
    }
  ],
  talk: {
    title: "A short talk: choosing a school",
    lines: [
      [
        "Kavita",
        "I need your *advice*. We have to *choose* a school for Tara."
      ],
      [
        "Imran",
        "What is the *choice*?"
      ],
      [
        "Kavita",
        "One is near our house. The other is far, but the teachers are very *good*."
      ],
      [
        "Imran",
        "My son goes to the *second* one. They teach *well*."
      ],
      [
        "Kavita",
        "Is he happy *there*?"
      ],
      [
        "Imran",
        "Very. But he wakes up *early* *because of* the long bus ride."
      ],
      [
        "Kavita",
        "Thanks for *telling* me. What do you *advise*?"
      ],
      [
        "Imran",
        "Visit both, and talk to the teachers. Then *decide*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Choosing between two forms of one word",
        r: "Advice or advise, quick or quickly, success or succeed: the place in the sentence tells you which kind of word it needs.",
        ex: [
          "Thanks for the advice. Could you advise me on the visa process?",
          "It was a quick reply. She replied quickly.",
          "We did not succeed in the first attempt."
        ]
      },
      {
        name: "Checking a sentence that feels wrong",
        r: "Find the subject and the verb first. Then check each other word: is it the right kind for its place?",
        ex: [
          "Thanks for sharing the logs. (after \"for\": a noun or an -ing form)",
          "The test failed because the server was down. (two clauses: a conjunction joins them)"
        ]
      },
      {
        name: "Looking a word up in a dictionary",
        r: "The labels n, v, adj and adv tell you which kind a word is, so you pick the right entry and the right form.",
        ex: [
          "update (n, v): an update, to update",
          "friendly (adj): a friendly client",
          "well (adv): She speaks English well."
        ]
      },
      {
        name: "Reading a rule in this course",
        r: "Rules use these names: \"an adjective goes before the noun\", \"after a preposition, the verb takes -ing\". Know the names and every rule is short.",
        ex: [
          "We need a quick fix. (adjective, then noun)",
          "She is good at explaining designs. (preposition, then -ing)"
        ]
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "noun or pronoun",
      verb: "verb",
      small: "adjective",
      what: "noun or pronoun",
      when: "adverb",
      ask: "preposition + noun"
    },
    frames: [
      {
        tab: "Noun, verb",
        blocks: [
          [
            "who",
            "Asha"
          ],
          [
            "verb",
            "tests"
          ],
          [
            "what",
            "apps"
          ]
        ],
        end: ".",
        say: "Asha tests apps.",
        note: "Two nouns and a verb. The nouns name a person and a thing. The verb says what happens."
      },
      {
        tab: "Pronoun",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "tests"
          ],
          [
            "what",
            "them"
          ]
        ],
        end: ".",
        say: "She tests them.",
        note: "A pronoun stands in for a noun we already know: Asha becomes \"she\", and apps become \"them\"."
      },
      {
        tab: "Adjective",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "tests"
          ],
          [
            "small",
            "new"
          ],
          [
            "what",
            "apps"
          ]
        ],
        end: ".",
        say: "She tests new apps.",
        note: "An adjective describes a noun and stands before it. It never takes -s: new apps, not \"news apps\"."
      },
      {
        tab: "Adverb",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "tests"
          ],
          [
            "small",
            "new"
          ],
          [
            "what",
            "apps"
          ],
          [
            "when",
            "carefully"
          ]
        ],
        end: ".",
        say: "She tests new apps carefully.",
        note: "An adverb says how she tests. It comes after the object, never between the verb and the object."
      },
      {
        tab: "Preposition",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "tests"
          ],
          [
            "small",
            "new"
          ],
          [
            "what",
            "apps"
          ],
          [
            "ask",
            "on her phone"
          ]
        ],
        end: ".",
        say: "She tests new apps on her phone.",
        note: "A preposition (on) stands before a noun and links it to the sentence: where, when or with what."
      }
    ]
  },
  form: [
    [
      "noun",
      "names a person, place, thing or idea",
      "Asha, office, laptop, advice"
    ],
    [
      "pronoun",
      "stands in place of a noun",
      "I, she, it, them"
    ],
    [
      "verb",
      "says what someone does or is",
      "send, test, is, have"
    ],
    [
      "helper verb (auxiliary verb)",
      "stands before the main verb: for questions, \"not\" and tenses",
      "is testing, has sent, did not go, can join"
    ],
    [
      "adjective",
      "describes a noun",
      "a quick fix; the fix was quick"
    ],
    [
      "adverb",
      "says how, when, where, how often or how much",
      "quickly, yesterday, here, never, very"
    ],
    [
      "determiner (with the articles a, an, the)",
      "starts a noun group: which one, whose, how many",
      "the, a, this, my, some, every"
    ],
    [
      "preposition",
      "a small word before a noun: place, time or a link",
      "in the office, at ten, with Rohan"
    ],
    [
      "conjunction",
      "joins words, or two clauses",
      "and, but, because, if"
    ],
    [
      "interjection",
      "a short word of feeling that stands alone",
      "Oh. Oops. Wow."
    ],
    [
      "subject (a job, not a kind)",
      "who or what does it: before the verb",
      "In \"Meera fixed the bug\": Meera"
    ],
    [
      "object (a job, not a kind)",
      "who or what receives it: after the verb",
      "In \"Meera fixed the bug\": the bug"
    ]
  ],
  rules: [
    {
      r: "A few words in -ly are adjectives, not adverbs: friendly, lovely, costly, timely. To say how, use a phrase or another adverb.",
      ex: [
        "The client was very friendly.",
        "She spoke to us in a friendly way.",
        "Thanks for the timely update. You always reply promptly."
      ],
      not: "He replied timely.",
      more: true
    },
    {
      r: "An ending often shows the kind. Nouns: -tion, -ment, -ness, -ity. Adjectives: -able, -ful, -ous, -ive, -al. Verbs: -ise or -ize, -ify, -ate. Adverbs: -ly.",
      ex: [
        "decide, decision, decisive, decisively",
        "automate, automation, automatic, automatically"
      ],
      more: true
    },
    {
      r: "A dictionary shows the kind with a short label: n, v, adj, adv, prep. School books count eight parts of speech. Newer ones add the determiner and count nine.",
      ex: [
        "update (n, v)",
        "quick (adj), quickly (adv)",
        "Oops, I sent it to the wrong group. (Oops: an interjection)"
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Noun or verb? Pairs that change their spelling",
      cols: [
        "noun (a thing)",
        "verb (an action)"
      ],
      rows: [
        [
          "advice",
          "advise",
          "Thanks for your advice. Please advise the team."
        ],
        [
          "choice",
          "choose",
          "It is your choice. Choose a date."
        ],
        [
          "loss",
          "lose",
          "A loss of data. We may lose data. (\"loose\" is an adjective: not tight.)"
        ],
        [
          "success",
          "succeed",
          "A big success. We will succeed. (adjective: successful)"
        ],
        [
          "belief",
          "believe",
          "It is my belief. I believe it works."
        ],
        [
          "proof",
          "prove",
          "We need proof. The logs prove it."
        ],
        [
          "analysis",
          "analyse",
          "A quick analysis. We will analyse the logs. (American: analyze)"
        ],
        [
          "response",
          "respond",
          "A fast response. Please respond by Friday."
        ]
      ],
      tip: "Test with \"the\" and \"to\": the advice, the choice; to advise, to choose."
    }
  ],
  say: [
    {
      r: "Some two-part words are said strong on the first part as a noun, and strong on the second part as a verb.",
      ex: [
        "a REcord, to reCORD",
        "an INcrease, to inCREASE",
        "an UPdate, to upDATE",
        "a merge CONflict; the changes conFLICT"
      ]
    },
    {
      r: "But most two-part work words keep one stress for both kinds, on the second part.",
      ex: [
        "a rePORT, to rePORT",
        "a rePLY, to rePLY",
        "a reQUEST, to reQUEST",
        "a reLEASE, to reLEASE"
      ]
    },
    {
      r: "In a few pairs the last sound changes. The noun or adjective ends in an s sound, and the verb ends in a z sound.",
      ex: [
        "advice (s), advise (z)",
        "the use (s) of a flag; to use (z) a flag",
        "close (s) to the office; to close (z) a ticket"
      ]
    },
    {
      r: "In a sentence, nouns, main verbs, adjectives and adverbs are said strong. Articles, prepositions, pronouns and helper verbs are weak and quick.",
      ex: [
        "I can SEND the rePORT to the CLIent toDAY.",
        "The BUILD has FAILED aGAIN."
      ]
    }
  ],
  traps: [
    {
      wrong: "Please advice me on this.",
      right: "Please advise me on this.",
      note: "\"Advice\" is the noun, the thing you give. \"Advise\" is the verb, and it ends in a z sound. (Step 8)"
    },
    {
      wrong: "She speaks English very good.",
      right: "She speaks English very well.",
      note: "\"Good\" describes a noun: good English. To say how she speaks, use \"well\". (Step 7)"
    },
    {
      wrong: "My brother drives very fastly.",
      right: "My brother drives very fast.",
      note: "\"Fast\" is both the adjective and the adverb. There is no word \"fastly\". (Step 7)"
    },
    {
      wrong: "We did not success in the first attempt.",
      right: "We did not succeed in the first attempt.",
      note: "After \"did not\" comes a verb: succeed. \"Success\" is the noun. (Step 8)"
    },
    {
      wrong: "Thanks for give me this chance.",
      right: "Thanks for giving me this chance.",
      note: "\"For\" is a preposition, so the verb after it takes -ing. (Step 9)"
    },
    {
      wrong: "We took a cab because of it was raining.",
      right: "We took a cab because it was raining.",
      note: "\"Because of\" takes only a noun: because of the rain. Before a person or thing with a verb, say \"because\". (Step 10)"
    },
    {
      wrong: "I bought new phone yesterday.",
      right: "I bought a new phone yesterday.",
      note: "One thing you can count needs a small word before it: a, the, my. (Step 2)"
    },
    {
      wrong: "The food very tasty.",
      right: "The food is very tasty.",
      note: "A sentence needs a verb. With an adjective, it is am, is or are. (Step 3)"
    },
    {
      wrong: "The updation of the address is pending.",
      right: "The address update is pending.",
      note: "\"Update\" is the noun and the verb. \"Updation\" is common in Indian offices, but readers elsewhere do not know it. (Step 8)",
      habit: true
    },
    {
      wrong: "He replied timely to every email.",
      right: "He replied promptly to every email.",
      note: "\"timely\" is an adjective: a timely reply. To say how he replied, use \"promptly\" or \"on time\"."
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "In \"My mother cooked the rice\", which word is the verb?",
      options: [
        "mother",
        "cooked",
        "rice"
      ],
      answer: 1,
      why: "The verb is the word for the action. It says what my mother did: cooked."
    },
    {
      t: "choose",
      stage: 1,
      q: "In \"Vidya writes clear emails\", what kind of word is \"clear\"?",
      options: [
        "a noun",
        "an adjective",
        "an adverb"
      ],
      answer: 1,
      why: "It describes the noun \"emails\", so it is an adjective.",
      step: 6
    },
    {
      t: "fill",
      stage: 2,
      q: "Please check the numbers ___. (careful)",
      answers: [
        "carefully"
      ],
      why: "The word says how to check, so it is an adverb: careful + -ly.",
      step: 7
    },
    {
      t: "place",
      stage: 2,
      words: [
        "Thank",
        "you",
        "for",
        "the",
        "reply."
      ],
      gap: 4,
      word: "quick",
      options: [
        "quick",
        "quickly"
      ],
      why: "The word describes the noun \"reply\", so it is the adjective \"quick\". It goes between \"the\" and the noun.",
      step: 6
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Please advice us before Friday.",
      answers: [
        "Please advise us before Friday."
      ],
      why: "After \"please\" comes a verb. The verb is \"advise\". \"advice\" is the noun.",
      step: 8
    },
    {
      t: "choose",
      stage: 1,
      step: 10,
      q: "In \"We stayed at home because my son was ill\", what kind of word is \"because\"?",
      options: [
        "a preposition",
        "a conjunction",
        "an adverb"
      ],
      answer: 1,
      why: "It joins two halves, and each half has its own verb: stayed, was. So it is a conjunction."
    },
    {
      t: "fill",
      stage: 2,
      q: "Arjun types very ___. (fast)",
      answers: [
        "fast"
      ],
      why: "\"fast\" is both the adjective and the adverb. It never takes -ly.",
      step: 7
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "What is \"call\" in \"I will call the plumber\", and then in \"Give me a call\"?",
      options: [
        "a verb, then a noun",
        "a noun, then a verb",
        "a verb both times"
      ],
      answer: 0,
      why: "After \"will\" it is a verb. After \"a\" it is a noun."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "Priya",
        "answered",
        "the",
        "question",
        "politely"
      ],
      answers: [
        "Priya answered the question politely.",
        "Priya politely answered the question.",
        "Politely, Priya answered the question."
      ],
      why: "Subject, verb, object. The adverb \"politely\" never goes between the verb and its object.",
      step: 7
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "The interview went ___, and they gave me ___ news.",
      options: [
        "well / good",
        "good / well",
        "good / good",
        "well / well"
      ],
      answer: 0,
      why: "How the interview went takes the adverb: well. The noun \"news\" takes the adjective: good."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Her advise was useful, and she explained it very clear.",
      answers: [
        "Her advice was useful, and she explained it very clearly."
      ],
      why: "After \"her\" comes the noun: advice. How she explained takes the adverb: clearly.",
      step: 8
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "We practised very hardly, but we did not success.",
      answers: [
        "We practised very hard, but we did not succeed.",
        "We practised very hard, but did not succeed.",
        "We practised very hard, but we were not successful.",
        "We practised very hard, but were not successful.",
        "We practiced very hard, but we did not succeed."
      ],
      why: "The adverb of \"hard\" is \"hard\". \"Hardly\" means \"almost not\". After \"did not\" comes the verb \"succeed\", not the noun \"success\"."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "quickly",
        "because",
        "between",
        "reliable",
        "decision",
        "they"
      ],
      right: [
        "adverb",
        "conjunction",
        "preposition",
        "adjective",
        "noun",
        "pronoun"
      ],
      why: "Endings help: -ly often marks an adverb, -able an adjective, -sion a noun. The small linking words have to be learnt.",
      step: 10
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "In \"Meera has locked the door\", which word is the helper verb?",
      options: [
        "has",
        "locked",
        "door"
      ],
      answer: 0,
      why: "The verb has two words: has locked. \"Locked\" is the main verb, and \"has\" is the helper before it."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Thanks for ___ me so quickly. (help)",
      answers: [
        "helping"
      ],
      why: "\"For\" is a preposition, so the verb after it takes -ing: for helping."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "The updation of the wiki is pending.",
      answers: [
        "The update of the wiki is pending.",
        "The wiki update is pending.",
        "The update to the wiki is pending.",
        "Updating the wiki is pending.",
        "The wiki has not been updated yet.",
        "The wiki has not been updated."
      ],
      why: "The noun of \"update\" is \"update\". \"Updation\" is used in Indian offices, but it is not known elsewhere.",
      step: 8
    },
    {
      t: "fill",
      stage: 2,
      q: "The new doctor was very ___ to my mother. (friend)",
      answers: [
        "friendly"
      ],
      why: "The word describes the doctor, so it is an adjective. \"Friendly\" is an adjective, although it ends in -ly."
    },
    {
      t: "choose",
      stage: 2,
      q: "Rohan always replies ___.",
      options: [
        "timely",
        "promptly",
        "in timely"
      ],
      answer: 1,
      why: "The word says how he replies, so it must be an adverb: promptly. \"timely\" is an adjective: a timely reply."
    },
    {
      t: "dictate",
      stage: 3,
      say: "Thanks for the advice. Please advise the team too.",
      why: "The noun \"advice\" ends in an s sound, and the verb \"advise\" in a z sound. The place confirms it: after \"the\", and after \"please\".",
      step: 8
    },
    {
      t: "say",
      stage: 2,
      text: "We record every call. The record is kept for a year.",
      why: "The verb is strong on the second part: reCORD. The noun is strong on the first part: REcord.",
      step: 8
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "Meera cleaned the kitchen.",
      why: "Each kind has its place. The adjective stands before its noun. The adverb and the time never go between the verb and the object.",
      steps: [
        {
          add: "small",
          answers: [
            "Meera cleaned the small kitchen."
          ],
          bad: [
            "Meera cleaned the kitchen small.",
            "Meera cleaned small the kitchen."
          ]
        },
        {
          add: "quickly",
          answers: [
            "Meera cleaned the small kitchen quickly.",
            "Meera quickly cleaned the small kitchen.",
            "Quickly, Meera cleaned the small kitchen."
          ],
          bad: [
            "Meera cleaned quickly the small kitchen.",
            "Meera cleaned the small kitchen quick."
          ]
        },
        {
          add: "on Friday",
          answers: [
            "Meera cleaned the small kitchen quickly on Friday.",
            "Meera quickly cleaned the small kitchen on Friday.",
            "On Friday, Meera cleaned the small kitchen quickly.",
            "On Friday, Meera quickly cleaned the small kitchen."
          ],
          bad: [
            "Meera cleaned on Friday the small kitchen quickly.",
            "Meera cleaned quickly on Friday the small kitchen."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A chat message to your lead. You have not updated the ticket yet, and you want to know what to do next.",
      plain: "Updation is pending, please advice.",
      answers: [
        "The update is pending. Please advise.",
        "The update is still pending. Please advise me on the next step.",
        "I have not updated the ticket yet. Please advise.",
        "The ticket has not been updated yet. What should I do next?"
      ],
      need: [
        {
          label: "Use \"update\" as the noun or as the verb",
          re: "\\bupdat(e|ed|es|ing)\\b"
        },
        {
          label: "Ask what to do: \"Please advise\", or \"What should I do next?\"",
          any: [
            "advise",
            "your advice",
            "some advice",
            "any advice",
            "what should i do",
            "what do i do",
            "what to do",
            "next step",
            "next steps",
            "let me know",
            "suggest",
            "tell me",
            "how should i",
            "shall i",
            "should i",
            "do next",
            "proceed",
            "guide me",
            "advice on",
            "would you like me to"
          ]
        }
      ],
      avoid: [
        {
          label: "\"advice\" is the noun: the verb is \"advise\"",
          any: [
            "please advice",
            "kindly advice",
            "you advice",
            "advice me",
            "advice us",
            "advice on how"
          ]
        },
        {
          label: "The noun is \"update\", not \"updation\"",
          any: [
            "updation",
            "upgradation"
          ]
        }
      ],
      bad: [
        "Updation is pending. Please advise.",
        "The update is pending, please advice.",
        "Update is pending, kindly advice me."
      ],
      why: "\"update\" is the noun and the verb. \"advise\" with s is the verb, and \"advice\" with c is the noun.",
      step: 8
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Thanks for your quickly reply. The client is happy with our choose.",
      answers: [
        "Thanks for your quick reply. The client is happy with our choice.",
        "Thank you for your quick reply. The client is happy with our choice."
      ],
      why: "After \"your\" comes the noun \"reply\", and the word before a noun is an adjective: quick. After \"our\" comes a noun: choice.",
      step: 8
    },
    {
      t: "choose",
      stage: 3,
      q: "Which line is right in an email to a client?",
      options: [
        "We will analysis the logs and response by Friday.",
        "We will analyse the logs and respond by Friday.",
        "We will analyse the logs and response by Friday."
      ],
      answer: 1,
      why: "After \"will\" come verbs: analyse and respond. \"analysis\" and \"response\" are the nouns. The American spelling is \"analyze\"."
    },
    {
      t: "place",
      stage: 2,
      step: 10,
      words: [
        "We",
        "stayed",
        "at",
        "home",
        "because",
        "the",
        "heavy",
        "rain."
      ],
      gap: 5,
      word: "of",
      options: [
        "of",
        "for",
        "to"
      ],
      why: "\"The heavy rain\" is only a noun with its adjective. There is no verb, so \"because\" needs \"of\" after it."
    },
    {
      t: "fill",
      stage: 3,
      q: "Her ___ of the root cause was correct. (analyse)",
      answers: [
        "analysis"
      ],
      why: "After \"her\" comes a noun. The noun of \"analyse\" is \"analysis\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "Which three words are all nouns?",
      options: [
        "key, uncle, advice",
        "go, uncle, happy",
        "key, quickly, she"
      ],
      answer: 0,
      why: "A key is a thing, an uncle is a person, and advice is an idea. All three are names."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "\"Where are the children?\" \"___ are in the garden.\"",
      answers: [
        "They"
      ],
      why: "The children are more than one, and the word stands before \"are\": they."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "I bought these mangoes today. Do you like?",
      answers: [
        "I bought these mangoes today. Do you like them?",
        "I bought these mangoes today. Do you like mangoes?",
        "I bought these mangoes today. Do you like these?",
        "I bought these mangoes today. Would you like one?",
        "I bought these mangoes today. Would you like some?"
      ],
      why: "\"Like\" needs to know what. The mangoes are more than one, so the pronoun is \"them\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My cousin is doctor.",
      answers: [
        "My cousin is a doctor.",
        "My cousin is the doctor."
      ],
      why: "A job is a noun you can count, so one person is \"a doctor\"."
    },
    {
      t: "place",
      stage: 2,
      step: 2,
      words: [
        "Can",
        "I",
        "borrow",
        "pen",
        "for",
        "a",
        "minute?"
      ],
      gap: 3,
      word: "your",
      options: [
        "your",
        "you"
      ],
      why: "One pen needs a small word before it: your pen. \"You\" is a pronoun and cannot start a noun group."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "She wants to buy ___.",
      options: [
        "new scooter",
        "a new scooter"
      ],
      answer: 1,
      why: "A scooter is one thing you can count. The small word goes before the adjective: a new scooter."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "My grandfather very strong.",
      answers: [
        "My grandfather is very strong.",
        "My grandfather was very strong.",
        "My grandfather looks very strong."
      ],
      why: "The line has no verb. With an adjective like \"strong\", add \"is\" or \"was\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "we",
        "need",
        "a",
        "bigger",
        "fridge"
      ],
      answers: [
        "We need a bigger fridge."
      ],
      why: "\"Need\" is the verb. It stands after the person, and before the thing."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "My father ___ not eat sweets now. He has diabetes. (do)",
      answers: [
        "does"
      ],
      why: "\"Eat\" is the main verb. A \"not\" needs a helper before it, and \"my father\" takes \"does\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "I not like horror films.",
      answers: [
        "I do not like horror films."
      ],
      why: "Before a main verb, \"not\" needs a helper: do not like."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "In \"Sana invited my parents\", who gave the invitation?",
      options: [
        "Sana",
        "my parents"
      ],
      answer: 0,
      why: "The subject stands before the verb, and it does the action: Sana."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I know Rahul well. I met ___ at school.",
      answers: [
        "him"
      ],
      why: "The word stands after the verb \"met\", so \"he\" becomes \"him\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Me and my wife likes old songs. Us sing together.",
      answers: [
        "My wife and I like old songs. We sing together.",
        "Me and my wife like old songs. We sing together."
      ],
      why: "Before the verb say \"we\", not \"us\". Two people take \"like\". In careful English, also say \"my wife and I\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "She has hairs very long.",
      answers: [
        "She has very long hair.",
        "Her hair is very long.",
        "She has got very long hair."
      ],
      why: "The adjective goes before the noun: very long hair. All the hair on your head is \"hair\", with no -s."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Are you interested in learn the guitar?",
      answers: [
        "Are you interested in learning the guitar?",
        "Are you interested in learning guitar?",
        "Are you interested in learning to play the guitar?"
      ],
      why: "\"In\" is a preposition, so the verb after it takes -ing: learning."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Do not go out without ___ the door. (lock)",
      answers: [
        "locking"
      ],
      why: "\"Without\" is a preposition: without locking."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your family or your home. Put an adjective before a noun, say how someone does something, and give one reason with \"because\" and one with \"because of\".",
      min: 5,
      checklist: [
        "Every sentence has a verb",
        "The word for \"how\" is an adverb: well, slowly, carefully",
        "\"Because\" has a person or thing and a verb after it. \"Because of\" has only a noun"
      ],
      model: "We live in a small flat near the lake. My mother cooks very well, and my father drives slowly and carefully. We moved here because my sister works in this area. We do not go out much in July because of the rain. My daughter needs a new bag, so we will go to the market on Saturday."
    },
    {
      kind: "speak",
      ask: "Say the last message you sent at work aloud. Say the nouns, main verbs, adjectives and adverbs strong, and the small words quick. Then say it once more, a little faster.",
      secs: 30,
      checklist: [
        "The nouns and the main verbs were the strongest words",
        "Small words like the, to, of and can were quick",
        "Each long word had one strong part: rePORT, UPdate"
      ],
      model: "I have updated the ticket and sent the report to the client. The fix is on staging, and I will deploy it tomorrow morning."
    }
  ],
  probe: [
    5,
    12,
    23
  ],
  see: [
    "t:order",
    "t:describing",
    "t:word-forms",
    "t:a-the",
    "t:ing-to",
    "t:joining",
    "l:confusing-pairs",
    "u:sn-stress-noun-verb",
    "u:sn-sentence-stress"
  ],
  advPractice: [
    17,
    18,
    24,
    26
  ]
};
