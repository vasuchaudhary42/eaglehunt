// Grammar topic "word-forms". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "word-forms",
  name: "Word formation: nouns, verbs, adjectives, adverbs",
  title: "decide, decision, decisive, decisively",
  level: "next",
  needs: [
    "parts"
  ],
  hook: "One family, different jobs: decide, decision, helpful, slowly. The place in the sentence tells you which form to use.",
  use: "For when you know the word, but not its right form: success or successful, die or dead, advice or advise, careful or carefully.",
  glance: {
    cols: [
      "The place",
      "Which form",
      "Example"
    ],
    rows: [
      [
        "after to, will, can, please",
        "action (verb)",
        "Please *decide* now."
      ],
      [
        "after a, the, my, your",
        "thing (noun)",
        "It was a good *decision*."
      ],
      [
        "before a thing, or after am, is, are",
        "describing word (adjective)",
        "He is *careful*."
      ],
      [
        "with an action: how?",
        "how (adverb)",
        "He drives *carefully*."
      ],
      [
        "the opposite",
        "un-, in-, im-, dis-",
        "*un*happy, *in*correct, *im*possible"
      ],
      [
        "the person",
        "-er, -or, -ist",
        "teach*er*, visit*or*, dent*ist*"
      ]
    ]
  },
  steps: [
    {
      name: "Why does one word have so many forms?",
      say: [
        "Each form has its own job. One names an *action*, one names a *thing*, one *describes*, and one says *how*. Not every family has all four, so learn the ones you need."
      ],
      tables: [
        {
          cols: [
            "Action (verb)",
            "Thing (noun)",
            "Describes (adjective)",
            "How (adverb)"
          ],
          rows: [
            [
              "help",
              "help",
              "helpful",
              "helpfully"
            ],
            [
              "care",
              "care",
              "careful",
              "carefully"
            ],
            [
              "succeed",
              "success",
              "successful",
              "successfully"
            ],
            [
              "differ",
              "difference",
              "different",
              "differently"
            ],
            [
              "(none)",
              "beauty",
              "beautiful",
              "beautifully"
            ]
          ]
        },
        {
          title: "One family at work",
          cols: [
            "Say",
            "What the word does"
          ],
          rows: [
            [
              "Can you *help* me?",
              "names the action"
            ],
            [
              "Thank you for your *help*.",
              "names the thing you got"
            ],
            [
              "The nurse was very *helpful*.",
              "describes the nurse"
            ]
          ]
        }
      ],
      not: {
        wrong: "Your brother is very help.",
        right: "Your brother is very helpful."
      },
      to: [
        "parts"
      ],
      try: [
        {
          q: "Which word describes a person?",
          options: [
            "care",
            "careful",
            "carefully"
          ],
          answer: 1,
          why: "\"Careful\" describes: a careful driver. \"Carefully\" says how someone does something."
        },
        {
          q: "Which word names a thing?",
          options: [
            "different",
            "differ",
            "difference"
          ],
          answer: 2,
          why: "You can say \"a difference\" or \"the difference\", so it is a thing."
        },
        {
          q: "This garden is ___.",
          options: [
            "beautiful",
            "beauty",
            "beautifully"
          ],
          answer: 0,
          why: "You describe the garden, so use \"beautiful\"."
        }
      ]
    },
    {
      name: "Which form do I need here?",
      say: [
        "Look at the word just before the gap. After *to*, *will* or *can*, use the action. After *a*, *the* or *my*, use the thing. Before a thing, or after *is*, use the describing word."
      ],
      tables: [
        {
          cols: [
            "The word before",
            "Use",
            "Example"
          ],
          rows: [
            [
              "to, will, can, please, don't",
              "the action",
              "I need to *choose* a colour."
            ],
            [
              "a, the, my, your, this",
              "the thing",
              "It was a hard *choice*."
            ],
            [
              "for, about, with, without",
              "the thing",
              "Thanks for the *invitation*."
            ],
            [
              "am, is, are, was, very",
              "the describing word",
              "The road is *dangerous*."
            ]
          ]
        },
        {
          title: "Look also at the word after",
          cols: [
            "Between",
            "Use",
            "Example"
          ],
          rows: [
            [
              "a, the, my + ... + a thing",
              "the describing word",
              "a *dangerous* road"
            ],
            [
              "a person + ... + an action",
              "how",
              "She *quickly* closed the door."
            ]
          ]
        }
      ],
      not: {
        wrong: "We must decision today.",
        right: "We must decide today."
      },
      try: [
        {
          q: "Thank you for the ___.",
          options: [
            "inviting",
            "invitation",
            "invited"
          ],
          answer: 1,
          why: "After \"the\" you need the thing: invitation."
        },
        {
          q: "You can ___ any seat.",
          options: [
            "choose",
            "choice"
          ],
          answer: 0,
          why: "After \"can\" comes the action: choose."
        },
        {
          q: "It was a ___ journey.",
          options: [
            "danger",
            "dangerously",
            "dangerous"
          ],
          answer: 2,
          why: "The word stands before \"journey\" and describes it: dangerous."
        }
      ]
    },
    {
      name: "How do I turn an action into a thing?",
      say: [
        "Many actions become a thing with *-tion*, *-sion*, *-ment* or *-al*. There is no rule that tells you which one, so learn each pair. The spelling often changes a little."
      ],
      tables: [
        {
          cols: [
            "Ending",
            "Action",
            "Thing"
          ],
          rows: [
            [
              "-tion",
              "invite, explain, celebrate",
              "invita*tion*, explana*tion*, celebra*tion*"
            ],
            [
              "-sion",
              "decide, discuss",
              "deci*sion*, discus*sion*"
            ],
            [
              "-ment",
              "pay, agree, arrange",
              "pay*ment*, agree*ment*, arrange*ment*"
            ],
            [
              "-al",
              "arrive, refuse",
              "arriv*al*, refus*al*"
            ],
            [
              "others",
              "sell, choose, complain, weigh, analyse",
              "sale, choice, complaint, weight, analysis"
            ]
          ]
        }
      ],
      not: {
        wrong: "He made a complain about the noise.",
        right: "He made a complaint about the noise."
      },
      try: [
        {
          q: "The first ___ for the new fridge is due on the fifth.",
          options: [
            "pay",
            "paid",
            "payment"
          ],
          answer: 2,
          why: "After \"the first\" you need the thing. Pay takes -ment: payment."
        },
        {
          q: "We had a long ___ about schools.",
          options: [
            "discussion",
            "discuss",
            "discussing"
          ],
          answer: 0,
          why: "After \"a long\" you need the thing: discussion."
        },
        {
          q: "What is your ___?",
          options: [
            "weigh",
            "weight"
          ],
          answer: 1,
          why: "After \"your\" you need the thing, with a t: weight. The action is: I weigh 60 kilos."
        }
      ]
    },
    {
      name: "Success, succeed or successful?",
      say: [
        "These daily families go wrong most, because every form looks different. *Fail*, *die* and *succeed* are actions, so do not put \"is\" before the past form: he *died*, I *failed*."
      ],
      tables: [
        {
          cols: [
            "Action",
            "Thing",
            "Describes"
          ],
          rows: [
            [
              "succeed",
              "success",
              "successful"
            ],
            [
              "fail",
              "failure",
              "(use the action)"
            ],
            [
              "die",
              "death",
              "dead"
            ],
            [
              "live",
              "life",
              "alive"
            ],
            [
              "lose",
              "loss",
              "lost"
            ],
            [
              "marry, get married",
              "marriage",
              "married"
            ]
          ]
        },
        {
          title: "In a sentence",
          cols: [
            "Action",
            "Thing",
            "Describes"
          ],
          rows: [
            [
              "The plan *succeeded*.",
              "The plan was a *success*.",
              "The plan was *successful*."
            ],
            [
              "His uncle *died* in May.",
              "We heard about his *death*.",
              "The plant is *dead*."
            ],
            [
              "We *got married* in 2015.",
              "It is a happy *marriage*.",
              "She is *married*."
            ]
          ]
        }
      ],
      not: {
        wrong: "His grandfather is died last year.",
        right: "His grandfather died last year."
      },
      try: [
        {
          q: "The party was a great ___.",
          options: [
            "successful",
            "success",
            "succeed"
          ],
          answer: 1,
          why: "After \"a great\" you need the thing: success."
        },
        {
          q: "I ___ my driving test, so I must take it again.",
          options: [
            "failed",
            "am fail",
            "failure"
          ],
          answer: 0,
          why: "\"Fail\" is an action, so it goes straight after \"I\", in the past: failed."
        },
        {
          q: "\"Is the fish still ___?\" \"Yes, look, it moved!\"",
          options: [
            "live",
            "life",
            "alive"
          ],
          answer: 2,
          why: "After \"is\", describe the fish: alive. \"Life\" is the thing."
        }
      ]
    },
    {
      name: "Confident or confidence?",
      say: [
        "After *I am*, use the describing word: I am *confident*. After *my*, *the*, *with* or *have*, use the thing: I have *confidence*. Look at the endings, because they come in pairs."
      ],
      tables: [
        {
          cols: [
            "Describes: after am, is, very",
            "Thing: after my, the, with, for"
          ],
          rows: [
            [
              "confid*ent*, pati*ent*, differ*ent*",
              "confid*ence*, pati*ence*, differ*ence*"
            ],
            [
              "import*ant*, dist*ant*",
              "import*ance*, dist*ance*"
            ],
            [
              "happ*y*, kind, ill, weak",
              "happi*ness*, kind*ness*, ill*ness*, weak*ness*"
            ],
            [
              "*able*, possible, responsible",
              "abil*ity*, possibil*ity*, responsibil*ity*"
            ],
            [
              "safe, difficult, honest",
              "safe*ty*, difficul*ty*, honest*y*"
            ],
            [
              "hungry, angry, thirsty",
              "hunger, anger, thirst"
            ]
          ]
        }
      ],
      not: {
        wrong: "Thank you for your patient.",
        right: "Thank you for your patience."
      },
      try: [
        {
          q: "I am ___. Is there any food?",
          options: [
            "hunger",
            "hungry"
          ],
          answer: 1,
          why: "After \"I am\", use the describing word: hungry. \"Hunger\" is the thing."
        },
        {
          q: "She spoke with ___.",
          options: [
            "confidence",
            "confident",
            "confidently"
          ],
          answer: 0,
          why: "After \"with\" you need the thing: confidence."
        },
        {
          q: "We never forgot her ___.",
          options: [
            "kind",
            "kindly",
            "kindness"
          ],
          answer: 2,
          why: "After \"her\" you need the thing. Kind takes -ness: kindness."
        }
      ]
    },
    {
      name: "How do I make a describing word?",
      say: [
        "Add an ending to the thing: *-y*, *-ful*, *-ous* or *-al*. The ending *-less* means without. The ending *-able* often means \"you can do it\"."
      ],
      tables: [
        {
          cols: [
            "Ending",
            "From",
            "Describing word"
          ],
          rows: [
            [
              "-y",
              "rain, noise, health, salt",
              "rain*y*, nois*y*, health*y*, salt*y*"
            ],
            [
              "-ful: with",
              "use, pain, help",
              "use*ful*, pain*ful*, help*ful*"
            ],
            [
              "-less: without",
              "use, sugar, home",
              "use*less*, sugar*less*, home*less*"
            ],
            [
              "-ous",
              "danger, fame",
              "danger*ous*, fam*ous*"
            ],
            [
              "-al",
              "music, nation",
              "music*al*, nation*al*"
            ],
            [
              "-able",
              "wash, comfort",
              "wash*able*, comfort*able*"
            ]
          ]
        },
        {
          title: "-ed or -ing?",
          cols: [
            "How you feel",
            "What makes you feel it"
          ],
          rows: [
            [
              "I am interest*ed*.",
              "The book is interest*ing*."
            ],
            [
              "I am bor*ed*.",
              "The film is bor*ing*."
            ],
            [
              "I am tir*ed*.",
              "The journey was tir*ing*."
            ]
          ]
        }
      ],
      not: {
        wrong: "This street is very noise.",
        right: "This street is very noisy."
      },
      to: [
        "describing"
      ],
      try: [
        {
          q: "This knife is ___. It cannot cut anything.",
          options: [
            "useful",
            "use",
            "useless"
          ],
          answer: 2,
          why: "The ending -less means without: it is of no use."
        },
        {
          q: "I am ___ in old songs.",
          options: [
            "interested",
            "interesting",
            "interest"
          ],
          answer: 0,
          why: "It is how you feel, so use -ed: interested."
        },
        {
          q: "Home food is ___.",
          options: [
            "health",
            "healthy",
            "healthily"
          ],
          answer: 1,
          why: "It describes the food, so add -y: healthy."
        }
      ]
    },
    {
      name: "When do I add -ly?",
      say: [
        "Add *-ly* when the word says *how* someone does something: she sings beautifully. After am, is or are, use the word with no -ly: she is careful. Do the same after *look*, *feel*, *smell*, *taste* and *sound*: it smells good."
      ],
      tables: [
        {
          cols: [
            "The word",
            "What to do",
            "How"
          ],
          rows: [
            [
              "slow, clear, careful",
              "add -ly",
              "slow*ly*, clear*ly*, careful*ly*"
            ],
            [
              "easy, happy, angry",
              "change y to -ily",
              "eas*ily*, happ*ily*, angr*ily*"
            ],
            [
              "comfortable, simple",
              "change -le to -ly",
              "comfortab*ly*, simp*ly*"
            ],
            [
              "automatic, basic",
              "add -ally",
              "automatic*ally*, basic*ally*"
            ],
            [
              "good",
              "it changes",
              "*well*"
            ],
            [
              "fast, hard, late, early",
              "no change",
              "*fast*, *hard*, *late*, *early*"
            ]
          ],
          note: "\"Hardly\" is another word. It means almost not: I can hardly hear you."
        }
      ],
      not: {
        wrong: "She sings very beautiful.",
        right: "She sings very beautifully."
      },
      try: [
        {
          q: "Please speak ___. My mother is asleep.",
          options: [
            "quiet",
            "quietly",
            "quite"
          ],
          answer: 1,
          why: "It says how to speak, so add -ly: quietly."
        },
        {
          q: "The soup smells ___.",
          options: [
            "well",
            "goodly",
            "good"
          ],
          answer: 2,
          why: "You describe the soup, not how it does an action. After \"smells\", use \"good\"."
        },
        {
          q: "He works very ___ and earns well.",
          options: [
            "hard",
            "hardly"
          ],
          answer: 0,
          why: "\"Hard\" means with effort, and takes no -ly. \"Hardly\" means almost not."
        }
      ]
    },
    {
      name: "How do I make the opposite?",
      say: [
        "Put *un-*, *in-* or *dis-* at the front. Each word has its own, and *un-* is the most common. *In-* changes to *im-* before p and m, to *ir-* before r and to *il-* before l."
      ],
      tables: [
        {
          title: "The opposite",
          cols: [
            "Start",
            "Examples"
          ],
          rows: [
            [
              "un-",
              "*un*happy, *un*safe, *un*healthy, *un*able, *un*lock"
            ],
            [
              "in-",
              "*in*correct, *in*expensive, *in*complete"
            ],
            [
              "im-",
              "*im*possible, *im*patient, *im*polite"
            ],
            [
              "ir-, il-",
              "*ir*regular, *il*legal"
            ],
            [
              "dis-",
              "*dis*like, *dis*agree, *dis*honest"
            ]
          ]
        },
        {
          title: "Two more useful ones",
          cols: [
            "Start",
            "Meaning",
            "Examples"
          ],
          rows: [
            [
              "mis-",
              "wrongly",
              "*mis*understand, *mis*spell"
            ],
            [
              "re-",
              "again",
              "*re*heat, *re*write, *re*fill"
            ]
          ]
        }
      ],
      not: {
        wrong: "It is unpossible to park here.",
        right: "It is impossible to park here."
      },
      try: [
        {
          q: "Do not be ___. The food will come soon.",
          options: [
            "impatient",
            "unpatient",
            "inpatient"
          ],
          answer: 0,
          why: "Before p, use im-: impatient. \"Inpatient\" is another word: a person who stays in a hospital."
        },
        {
          q: "I ___ with you. I think the red one is better.",
          options: [
            "unagree",
            "misagree",
            "disagree"
          ],
          answer: 2,
          why: "\"Agree\" takes dis-: disagree."
        },
        {
          q: "\"Sorry, I misunderstood you.\" What happened?",
          options: [
            "I did not hear you.",
            "I understood it wrongly.",
            "I understood it again."
          ],
          answer: 1,
          why: "The start mis- means wrongly."
        }
      ]
    },
    {
      name: "What do I call the person?",
      say: [
        "Add *-er* or *-or* to the action, or *-ist* to the thing. For some jobs you must learn a separate word. Take care with *cook*: a cook is a person, and a cooker is a machine."
      ],
      tables: [
        {
          cols: [
            "Ending",
            "From",
            "The person"
          ],
          rows: [
            [
              "-er",
              "teach, drive, sing, clean",
              "teach*er*, driv*er*, sing*er*, clean*er*"
            ],
            [
              "-or",
              "visit, act",
              "visit*or*, act*or*"
            ],
            [
              "-ist",
              "art, piano, science",
              "art*ist*, pian*ist*, scient*ist*"
            ],
            [
              "-ian",
              "music, electric",
              "music*ian*, electric*ian*"
            ],
            [
              "no ending",
              "cook, guide",
              "a *cook*, a *guide*"
            ]
          ]
        },
        {
          title: "Two sides",
          cols: [
            "Does it",
            "Receives it"
          ],
          rows: [
            [
              "an employ*er* gives the job",
              "an employ*ee* has the job"
            ],
            [
              "a train*er* teaches",
              "a train*ee* learns"
            ]
          ]
        }
      ],
      not: {
        wrong: "My aunt is a very good cooker.",
        right: "My aunt is a very good cook."
      },
      try: [
        {
          q: "We need an ___ to repair the fan.",
          options: [
            "electrician",
            "electricity",
            "electric"
          ],
          answer: 0,
          why: "You need the person: electrician. \"Electricity\" is the thing."
        },
        {
          q: "My company pays me every month. I am an ___ there.",
          options: [
            "employer",
            "employee"
          ],
          answer: 1,
          why: "You receive the work and the pay, so you are the employee."
        },
        {
          q: "Three ___ came to see the baby.",
          options: [
            "visits",
            "visiting",
            "visitors"
          ],
          answer: 2,
          why: "The people who visit are visitors, with -or."
        }
      ]
    },
    {
      name: "Advice or advise? Update or updation?",
      say: [
        "In a few pairs, only one letter changes. In many others nothing changes: *update*, *upgrade*, *reply* and *call* are both the action and the thing. So there is no need for \"updation\"."
      ],
      tables: [
        {
          title: "A small change",
          cols: [
            "Thing: after some, the, my",
            "Action: after to, will, can"
          ],
          rows: [
            [
              "some good *advice*",
              "Can you *advise* me?"
            ],
            [
              "a big *loss*",
              "Do not *lose* it."
            ],
            [
              "a strong *belief*",
              "I *believe* you."
            ],
            [
              "the *effect* of the sun",
              "It will *affect* your skin."
            ],
            [
              "piano *practice*",
              "I *practise* daily. (American: practice)"
            ]
          ]
        },
        {
          title: "No change",
          cols: [
            "Thing",
            "Action"
          ],
          rows: [
            [
              "Is there any *update*?",
              "Please *update* your address."
            ],
            [
              "It is a free *upgrade*.",
              "They *upgraded* our seats."
            ],
            [
              "I got a *reply*.",
              "She will *reply* soon."
            ]
          ]
        }
      ],
      not: {
        wrong: "The updation of my address will take two days.",
        right: "The update of my address will take two days."
      },
      to: [
        "writing"
      ],
      try: [
        {
          q: "My mother gives good ___.",
          options: [
            "advise",
            "advices",
            "advice"
          ],
          answer: 2,
          why: "After \"good\" you need the thing: advice. It never takes -s."
        },
        {
          q: "The bank must ___ my phone number.",
          options: [
            "update",
            "updation"
          ],
          answer: 0,
          why: "After \"must\" comes the action: update."
        },
        {
          q: "The heat can ___ your sleep.",
          options: [
            "effect",
            "affect"
          ],
          answer: 1,
          why: "After \"can\" comes the action, with a: affect. The effect is the result."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home and with friends",
      ex: [
        "Thanks for the invitation.",
        "That was very kind of you.",
        "Congratulations on your marriage!",
        "I completely forgot. I'm sorry."
      ]
    },
    {
      name: "At the doctor",
      ex: [
        "It's painful when I walk.",
        "I can hardly sleep at night.",
        "Is it a serious illness?",
        "Is this medicine safe for children?"
      ]
    },
    {
      name: "Shops, banks and travel",
      ex: [
        "I'd like to make a complaint.",
        "The payment failed twice.",
        "Is it comfortable?",
        "The arrival time has changed."
      ]
    },
    {
      name: "At work",
      ex: [
        "Thanks for the explanation.",
        "We need a decision today.",
        "Is there any update?",
        "The test was successful."
      ]
    }
  ],
  talk: {
    title: "A short talk: after a school show",
    lines: [
      [
        "Kavita",
        "Your daughter sang *beautifully*! Is she always so *confident*?"
      ],
      [
        "Imran",
        "Not at all. She was very *nervous*. She *practises* every day."
      ],
      [
        "Kavita",
        "It was a great *success*. Who is her *teacher*?"
      ],
      [
        "Imran",
        "A *musician* from our street. He is very *patient*."
      ],
      [
        "Kavita",
        "My son wants to learn, but he is *lazy*. Any *advice*?"
      ],
      [
        "Imran",
        "Keep it *simple*. Ten minutes of *practice* a day is enough."
      ],
      [
        "Kavita",
        "That sounds *easy*. Thanks for your *help*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Reports and status updates",
        r: "After \"the\" or a preposition you need the noun. After \"to\" or \"will\" you need the verb.",
        ex: [
          "The deployment took an hour.",
          "We will deploy on Friday.",
          "Thank you for your analysis."
        ]
      },
      {
        name: "Saying whether something worked",
        r: "A result takes the adjective or the verb, not the noun: successful, succeeded, failed.",
        ex: [
          "The build was successful.",
          "The deployment failed."
        ]
      },
      {
        name: "Describing how a system behaves",
        r: "The adjective describes the thing. The adverb says how it runs.",
        ex: [
          "It is a reliable service.",
          "The job restarts automatically."
        ]
      },
      {
        name: "Interview answers about what you did",
        r: "Build the sentence on the verb, not on its noun. \"We implemented the cache\" beats \"We did the implementation of the cache\".",
        ex: [
          "We analysed the logs.",
          "The team decided to migrate.",
          "We optimised two queries."
        ]
      },
      {
        name: "Reading a word you have not met",
        r: "The ending and the first part give the meaning: -able is \"can be\", mis- is \"wrongly\", re- is \"again\".",
        ex: [
          "The server was misconfigured.",
          "The new code is readable."
        ]
      }
    ],
    no: [
      {
        name: "Which verb goes with a noun",
        ex: "We made a decision.",
        t: "make-do"
      },
      {
        name: "Words that sound alike",
        ex: "It's on its way.",
        t: "writing"
      },
      {
        name: "A noun that describes another noun",
        ex: "Please file a bug report.",
        t: "noun-groups"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "verb",
      what: "a, the, my",
      small: "family word"
    },
    frames: [
      {
        tab: "verb",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "small",
            "decided"
          ]
        ],
        end: ".",
        say: "We decided.",
        note: "Straight after the person, the place is for an action. The verb of this family is \"decide\"."
      },
      {
        tab: "noun",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "made"
          ],
          [
            "what",
            "a"
          ],
          [
            "small",
            "decision"
          ]
        ],
        end: ".",
        say: "We made a decision.",
        note: "After a, the, my or this, the place is for a thing. The noun is \"decision\"."
      },
      {
        tab: "adjective",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "is"
          ],
          [
            "small",
            "decisive"
          ]
        ],
        end: ".",
        say: "She is decisive.",
        note: "After \"be\", or before a noun, the place is for a describing word. The adjective is \"decisive\"."
      },
      {
        tab: "adverb",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "acted"
          ],
          [
            "small",
            "decisively"
          ]
        ],
        end: ".",
        say: "She acted decisively.",
        note: "After an action verb, the place says how. The adverb adds -ly: \"decisively\"."
      }
    ]
  },
  form: [
    [
      "verb: the action",
      "after the person, and after to, will, can, please",
      "We will deploy on Friday."
    ],
    [
      "noun: the thing",
      "after a, the, my, this, and after a preposition",
      "The deployment took an hour."
    ],
    [
      "adjective: describes a noun",
      "before a noun, and after be, seem, look",
      "It is a reliable service."
    ],
    [
      "adverb: says how",
      "with a verb, or before an adjective",
      "The service runs reliably."
    ],
    [
      "noun endings",
      "-tion, -sion, -ment, -ance, -ence, -ity, -ness, -al, -ure",
      "optimisation, decision, deployment, performance, reliability, approval, failure"
    ],
    [
      "verb endings",
      "-ise (or -ize), -ify, -ate, -en",
      "prioritise, simplify, automate, shorten"
    ],
    [
      "adjective endings",
      "-able, -ible, -al, -ive, -ful, -less, -ous, -ic, -ent, -ant",
      "reliable, technical, effective, useful, useless, efficient"
    ],
    [
      "adverb ending",
      "adjective + -ly",
      "quickly, efficiently, automatically"
    ],
    [
      "opposites",
      "un-, in-, im-, il-, ir-",
      "unstable, incorrect, impossible, illegal, irregular"
    ],
    [
      "other prefixes",
      "dis- (reverse it), non- (not that kind), mis- (wrongly), re- (again)",
      "disable, non-technical, misconfigure, restart"
    ],
    [
      "people",
      "-er and -or (the person), -ee (the receiver), -ist",
      "reviewer, administrator, interviewee, analyst"
    ],
    [
      "same form for noun and verb",
      "update, upgrade, review, test, release, request, support, estimate",
      "I will update you. Here is an update."
    ]
  ],
  rules: [
    {
      r: "Verbs are made with -ise, -ify, -ate and -en: prioritise, simplify, automate, shorten.",
      ex: [
        "We need to prioritise the login bug.",
        "This change simplifies the setup.",
        "Can we shorten the stand-up?"
      ],
      not: "We need to priority the login bug.",
      more: true
    },
    {
      r: "\"Dis-\" reverses an action: disable, disconnect, disagree. \"Non-\" means not of that kind: non-technical. \"Mis-\" means wrongly: misconfigure, misunderstand.",
      ex: [
        "Please disable the old account.",
        "I explained it to a non-technical audience.",
        "The server was misconfigured.",
        "Sorry, I misunderstood the ticket."
      ],
      more: true
    },
    {
      r: "British spelling allows both -ise and -ize, and American spelling uses -ize. This course writes -ise. Choose one and keep it through the whole document.",
      ex: [
        "We need to optimise the query.",
        "We need to optimize the query.",
        "I will analyse the logs. (American: analyze)"
      ],
      more: true
    },
    {
      r: "Indian offices use \"updation\" and \"upgradation\", but readers abroad do not know these words. The nouns are \"update\" and \"upgrade\", the same as the verbs.",
      ex: [
        "The update of the records is complete.",
        "The upgrade is planned for June."
      ],
      not: "The updation of the records is complete.",
      more: true
    },
    {
      r: "Often one verb says more than a long noun with \"do\" or \"make\". \"We discussed it\" is shorter than \"We did a discussion about it\".",
      ex: [
        "We implemented the new design.",
        "They decided quickly.",
        "She explained it well."
      ],
      more: true
    },
    {
      r: "The strong part of a word can move inside a family. It comes just before -tion, -ity and -ic. Some two-part words are strong at the front as a thing, and at the end as an action.",
      ex: [
        "We decided. It was a good decision.",
        "She is responsible. It is her responsibility.",
        "Keep a record. Please record the show."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Close words with different meanings",
      cols: [
        "one word",
        "its neighbour"
      ],
      rows: [
        [
          "The fix was effective.",
          "The fix was efficient.",
          "Effective: it worked. Efficient: it used little time or money."
        ],
        [
          "I am unable to log in.",
          "Please disable the account.",
          "Unable: cannot. Disable: switch off."
        ],
        [
          "My estimate is five days.",
          "Estimation is a skill.",
          "Estimate: the number. Estimation: the activity."
        ],
        [
          "She works hard.",
          "She hardly works.",
          "Hard: with effort. Hardly: almost not at all."
        ],
        [
          "I worked late.",
          "I have worked a lot lately.",
          "Late: after the usual time. Lately: in recent days."
        ],
        [
          "It was a sensible plan.",
          "The sensor is sensitive.",
          "Sensible: showing good sense. Sensitive: reacting easily."
        ]
      ],
      tip: "These pairs look like one word in two forms, but each has its own meaning. Learn each with an example."
    }
  ],
  say: [
    {
      r: "Before -tion and -sion, the stress sits on the part just before the ending: di-SIZH-uhn, op-ti-my-ZAY-shuhn, ek-spluh-NAY-shuhn.",
      ex: [
        "We made a decision.",
        "The optimisation worked.",
        "Thanks for the explanation."
      ]
    },
    {
      r: "Before -ity, -ic and -ical too: ri-spon-suh-BIL-uh-tee, aw-tuh-MAT-ik, an-uh-LIT-i-kuhl.",
      ex: [
        "It is my responsibility.",
        "The test is automatic.",
        "She has strong analytical skills."
      ]
    },
    {
      r: "So the stress moves through a family. Say AN-uh-lyz for the verb, uh-NAL-uh-sis for the noun and an-uh-LIT-i-kuhl for the adjective.",
      ex: [
        "We analyse the data every week.",
        "The analysis is ready.",
        "It is an analytical role."
      ]
    },
    {
      r: "The endings -ment, -ness, -ly, -ful, -less and -able leave the stress where it was: di-PLOY and di-PLOY-muhnt, i-FISH-uhnt and i-FISH-uhnt-lee.",
      ex: [
        "We deploy on Fridays.",
        "The deployment is done.",
        "It runs efficiently."
      ]
    },
    {
      r: "Some words are a noun with the stress at the front and a verb with the stress at the end: IN-krees and in-KREES, REK-awd and ri-KAWD.",
      ex: [
        "There was an increase in errors.",
        "Errors increased last week.",
        "I keep a record of every change.",
        "Please record the call."
      ]
    },
    {
      r: "A negative prefix does not take the main stress. It stays on the same part as before: un-STAY-buhl, in-kuh-REKT, dis-AY-buhl.",
      ex: [
        "The build is unstable.",
        "The password is incorrect.",
        "Please disable the alert."
      ]
    }
  ],
  traps: [
    {
      wrong: "My neighbour is died last week.",
      right: "My neighbour died last week.",
      note: "\"Die\" is an action, so there is no \"is\". To describe, say \"he is dead\", or more kindly, \"he has passed away\". (Step 4)"
    },
    {
      wrong: "The wedding was very success.",
      right: "The wedding was very successful.",
      note: "After \"very\" comes the describing word. Or use the thing: \"It was a success.\" (Step 4)"
    },
    {
      wrong: "The updation of my bank account is pending.",
      right: "The update of my bank account is pending.",
      note: "\"Updation\" is known in India only. The thing is \"update\", the same as the action. (Step 10)",
      habit: true
    },
    {
      wrong: "My mother is a good cooker.",
      right: "My mother is a good cook.",
      note: "A cooker is a machine in the kitchen. The person is a cook. (Step 9)"
    },
    {
      wrong: "I am very interesting in cricket.",
      right: "I am very interested in cricket.",
      note: "How you feel takes -ed. Cricket is interesting, and you are interested. (Step 6)"
    },
    {
      wrong: "He speaks English very good.",
      right: "He speaks English very well.",
      note: "It says how he speaks. \"Good\" changes to \"well\". (Step 7)"
    },
    {
      wrong: "She gave me a good advise.",
      right: "She gave me some good advice.",
      note: "The thing has c, and it takes no \"a\": some advice. (Step 10)"
    },
    {
      wrong: "I am not having the confident to drive.",
      right: "I do not have the confidence to drive.",
      note: "After \"the\" comes the thing: confidence. After \"I am\", say \"confident\". (Step 5)"
    },
    {
      wrong: "Sorry for my pronounciation.",
      right: "Sorry for my pronunciation.",
      note: "The noun drops the o: pro-NUN-ci-a-tion. In the same way, explain gives explanation, with no i."
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      q: "We need a ___ by Friday.",
      options: [
        "decide",
        "decision",
        "decisive"
      ],
      answer: 1,
      why: "After \"a\", the place is for a thing: the noun \"decision\".",
      step: 2
    },
    {
      t: "choose",
      stage: 1,
      q: "\"The fix was effective, but it was not efficient.\" What does the speaker mean?",
      options: [
        "It was quick, but it did not solve the problem.",
        "It solved the problem, but it cost too much time or money.",
        "It solved the problem quickly and cheaply."
      ],
      answer: 1,
      why: "Two adjectives, two meanings. \"Effective\": it worked. \"Efficient\": it used little time or money. Both stand after \"was\", the place for a describing word."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "decide",
        "decision",
        "careful",
        "carefully"
      ],
      right: [
        "an action (verb)",
        "a thing (noun)",
        "describes someone (adjective)",
        "says how (adverb)"
      ],
      why: "The ending shows the kind of word: -sion for a thing, -ful for a describing word, -ly for how."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "My old car still starts ___ every morning. (reliable)",
      answers: [
        "reliably"
      ],
      why: "The word says how the car starts: reliable, reliably."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I will do the analyse tomorrow.",
      answers: [
        "I will do the analysis tomorrow.",
        "I will analyse it tomorrow.",
        "I will analyze it tomorrow.",
        "I will do an analysis tomorrow.",
        "I will analyse this tomorrow."
      ],
      why: "After \"the\" comes the noun \"analysis\". The verb \"analyse\" can also stand alone: I will analyse it.",
      step: 3
    },
    {
      t: "fill",
      stage: 2,
      q: "Thank you for the clear ___. (explain)",
      answers: [
        "explanation"
      ],
      why: "After \"the clear\" comes a noun. The spelling changes: explain, explanation.",
      step: 3
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "The build is success, but the deployment is fail.",
      answers: [
        "The build is successful, but the deployment failed.",
        "The build is successful, but the deployment has failed.",
        "The build is successful, but the deployment is a failure.",
        "The build is successful, but the deployment was a failure.",
        "The build was successful, but the deployment failed.",
        "The build was successful, but the deployment has failed.",
        "The build was successful, but the deployment is a failure.",
        "The build was successful, but the deployment was a failure.",
        "The build is a success, but the deployment failed.",
        "The build is a success, but the deployment has failed.",
        "The build is a success, but the deployment is a failure.",
        "The build is a success, but the deployment was a failure.",
        "The build was a success, but the deployment failed.",
        "The build was a success, but the deployment has failed.",
        "The build was a success, but the deployment is a failure.",
        "The build was a success, but the deployment was a failure.",
        "The build succeeded, but the deployment failed.",
        "The build succeeded, but the deployment has failed.",
        "The build succeeded, but the deployment is a failure.",
        "The build succeeded, but the deployment was a failure.",
        "The build has succeeded, but the deployment failed.",
        "The build has succeeded, but the deployment has failed.",
        "The build has succeeded, but the deployment is a failure.",
        "The build has succeeded, but the deployment was a failure."
      ],
      why: "After \"is\", use \"successful\" or \"a success\". \"Fail\" is an action, so it takes no \"is\": the deployment failed."
    },
    {
      t: "choose",
      stage: 2,
      q: "I am ___ that the fix will work.",
      options: [
        "confident",
        "confidence",
        "confidently"
      ],
      answer: 0,
      why: "After \"I am\" comes the adjective in -ent: confident. \"Confidence\" is the noun.",
      step: 5
    },
    {
      t: "match",
      stage: 2,
      step: 8,
      left: [
        "happy",
        "correct",
        "possible",
        "legal",
        "regular"
      ],
      right: [
        "un-",
        "in-",
        "im-",
        "il-",
        "ir-"
      ],
      why: "\"In-\" turns into im- before p, il- before l and ir- before r. Between un- and in-, each word has its own: unhappy, but incorrect."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The total on this bill is ___. We did not order two soups. (correct)",
      answers: [
        "incorrect"
      ],
      why: "The opposite of \"correct\" takes in-: incorrect. Not \"uncorrect\"."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "The",
        "train",
        "has",
        "controlled",
        "doors."
      ],
      gap: 3,
      word: "automatically",
      options: [
        "automatic",
        "automatically",
        "automation"
      ],
      why: "The word says how the doors are controlled. After -ic, add -ally."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Please reply at your earliest convenient.",
      answers: [
        "Please reply at your earliest convenience.",
        "Please reply when it is convenient.",
        "Please reply when convenient."
      ],
      why: "After \"your earliest\" comes a noun: convenience. \"Convenient\" is the adjective.",
      step: 5
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "Too much coffee can ___ your sleep.",
      options: [
        "affect",
        "effect",
        "affection"
      ],
      answer: 0,
      why: "After \"can\" comes the action: affect. \"Effect\" is the thing, the result."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Could you ___ me on which school is better? (advice)",
      answers: [
        "advise"
      ],
      why: "After \"could you\" comes the action: advise, with s. \"Advice\", with c, is the thing."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "The updation of my passport details is complete.",
      answers: [
        "The update of my passport details is complete.",
        "My passport details have been updated.",
        "My passport details are updated.",
        "The updating of my passport details is complete.",
        "Updating my passport details is complete.",
        "The update to my passport details is complete."
      ],
      why: "The thing is \"update\". \"Updation\" is used in India only."
    },
    {
      t: "match",
      stage: 1,
      step: 8,
      left: [
        "disagree",
        "misunderstand",
        "reheat",
        "sugarless",
        "unsafe"
      ],
      right: [
        "think the opposite",
        "get the wrong meaning",
        "make hot again",
        "with no sugar",
        "dangerous"
      ],
      why: "dis- and un- make an opposite, mis- is wrongly, re- is again, and -less is without."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "Sorry, I am ___ to come to the wedding on Friday.",
      options: [
        "disable",
        "enable",
        "unable"
      ],
      answer: 2,
      why: "\"Unable\" is the opposite of \"able\": I cannot. \"Disable\" and \"enable\" are actions: switch off and switch on."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "the",
        "doctor",
        "explained",
        "everything",
        "slowly",
        "and",
        "clearly"
      ],
      answers: [
        "The doctor explained everything slowly and clearly.",
        "The doctor explained everything clearly and slowly."
      ],
      why: "Both words say how the doctor explained, so both end in -ly."
    },
    {
      t: "fill",
      stage: 2,
      q: "The checkout has too many steps. We must ___ it. (simple)",
      answers: [
        "simplify"
      ],
      why: "After \"must\" comes a verb. The ending -ify makes one: simple, simplify."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "She explained the way to the station very clear.",
      answers: [
        "She explained the way to the station very clearly.",
        "She explained the way to the station clearly.",
        "She very clearly explained the way to the station.",
        "She clearly explained the way to the station."
      ],
      why: "The word says how she explained, so add -ly: clearly."
    },
    {
      t: "dictate",
      stage: 2,
      say: "Thank you for your advice.",
      why: "You hear an s sound at the end, so it is the noun, written with c: advice. The verb \"advise\" ends in a z sound.",
      step: 10
    },
    {
      t: "say",
      stage: 2,
      step: 3,
      text: "They discussed it for a week, and it was a good discussion."
    },
    {
      t: "choose",
      stage: 2,
      q: "Where is the stress in \"responsibility\"?",
      options: [
        "ri-SPON-suh-bil-uh-tee",
        "ri-spon-suh-BIL-uh-tee",
        "RI-spon-suh-bil-uh-tee"
      ],
      answer: 1,
      why: "Before -ity, the stress sits on the part just before the ending: BIL."
    },
    {
      t: "choose",
      stage: 2,
      q: "In which line is \"record\" said ri-KAWD, with the stress at the end?",
      options: [
        "Keep a record of the change.",
        "This is a new record.",
        "Please record the session."
      ],
      answer: 2,
      why: "After \"please\" it is the verb, and the verb has the stress at the end."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "I am very interest in this role because of my technically background.",
      answers: [
        "I am very interested in this role because of my technical background.",
        "I am interested in this role because of my technical background.",
        "I am very interested in this role, because of my technical background."
      ],
      why: "After \"I am very\" comes the adjective \"interested\". Before the noun \"background\" comes the adjective \"technical\".",
      step: 6
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "This status line is built on heavy nouns. Say it with the verbs, so that it is shorter and clearer.",
      plain: "We did the implementation of the cache and the optimisation of two queries.",
      answers: [
        "We implemented the cache and optimised two queries.",
        "We have implemented the cache and optimised two queries."
      ],
      need: [
        {
          label: "The verb \"implemented\"",
          any: [
            "implemented"
          ]
        },
        {
          label: "The verb \"optimised\"",
          any: [
            "optimised",
            "optimized"
          ]
        }
      ],
      avoid: [
        {
          label: "Use the verbs in place of the nouns",
          any: [
            "implementation",
            "optimisation",
            "optimization"
          ]
        }
      ],
      bad: [
        "We did the implementation of the cache and the optimisation of two queries.",
        "We did implementation of the cache and optimisation of two queries.",
        "We implement the cache and optimise two queries."
      ],
      why: "Two verbs do the work of two long noun groups: implemented, optimised."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A thank-you message after a release. Three words are the wrong member of their family. Say it again.",
      plain: "The release was success. Thanks for your supportive and quick respond.",
      answers: [
        "The release was successful. Thanks for your support and quick response.",
        "The release was a success. Thank you for your support and your quick response.",
        "The release was successful. Thanks for your support and quick reply."
      ],
      need: [
        {
          label: "\"successful\", or \"a success\"",
          re: "\\b(successful|a (great |big |real |huge |complete )?success|succeeded)\\b"
        },
        {
          label: "The noun \"support\"",
          re: "\\bsupport\\b"
        },
        {
          label: "The noun \"response\" or \"reply\"",
          re: "\\b(response|responses|reply|replies|responding|replying)\\b"
        }
      ],
      avoid: [
        {
          label: "After \"your\" comes a noun: support, response",
          any: [
            "supportive",
            "quick respond",
            "your respond"
          ]
        }
      ],
      bad: [
        "The release was success. Thanks for your supportive and quick respond.",
        "The release was successful. Thanks for your support and quick respond.",
        "The release was success. Thanks for your support and quick response."
      ],
      why: "After \"was\": the adjective \"successful\". After \"your\": the nouns \"support\" and \"response\".",
      step: 4
    },
    {
      t: "build",
      stage: 3,
      step: 2,
      start: "We had a discussion.",
      steps: [
        {
          add: "useful",
          answers: [
            "We had a useful discussion."
          ],
          bad: [
            "We had a usefully discussion.",
            "We had useful discussion."
          ]
        },
        {
          add: "about safety",
          answers: [
            "We had a useful discussion about safety."
          ],
          bad: [
            "We had a useful discussion about safe.",
            "We had a useful discuss about safety."
          ]
        },
        {
          add: "in our building",
          answers: [
            "We had a useful discussion about safety in our building.",
            "In our building, we had a useful discussion about safety."
          ],
          bad: [
            "We had a useful discussion about safely in our building.",
            "We had a usefully discussion about safety in our building."
          ]
        }
      ],
      why: "\"Useful\" describes the discussion. After \"about\" comes the thing: safety."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Thanks for the explaination and for your patient.",
      answers: [
        "Thanks for the explanation and for your patience.",
        "Thank you for the explanation and for your patience.",
        "Thanks for the explanation and your patience."
      ],
      why: "Two nouns: \"explanation\", with no i before n, and \"patience\". \"Patient\" is the adjective.",
      step: 5
    },
    {
      t: "choose",
      stage: 3,
      q: "Your design note has \"optimise\" on page 1 and \"optimize\" on page 3. What is the best fix?",
      options: [
        "Change all to -ize. The -ise form is an error.",
        "Choose one spelling and use it on every page.",
        "Leave it. Each page can follow its own style."
      ],
      answer: 1,
      why: "Both spellings are right. Mixing them in one document is what looks careless."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Thank you, you have been very ___. (help)",
      answers: [
        "helpful"
      ],
      why: "It describes the person, so use the form with -ful."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Her answer was different.\" \"She answered differently.\" What is the job of \"differently\"?",
      options: [
        "It describes the answer.",
        "It names a thing.",
        "It says how she answered."
      ],
      answer: 2,
      why: "The form with -ly says how someone does something."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "It was a very difficulty exam.",
      answers: [
        "It was a very difficult exam."
      ],
      why: "Before \"exam\" you need the word that describes it: difficult. \"Difficulty\" is the thing."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "You need to ___ by Monday. (decision)",
      answers: [
        "decide"
      ],
      why: "After \"to\" comes the action: decide."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "What time is the ___ of the Delhi flight? (arrive)",
      answers: [
        "arrival"
      ],
      why: "After \"the\" you need the thing. Arrive takes -al: arrival."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My father is died in 2019.",
      answers: [
        "My father died in 2019.",
        "My father passed away in 2019."
      ],
      why: "\"Die\" is an action, so there is no \"is\": he died."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "The match was a great ___ for our team. (succeed)",
      answers: [
        "success"
      ],
      why: "After \"a great\" you need the thing: success."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Carry an umbrella. It is a ___ day. (rain)",
      answers: [
        "rainy"
      ],
      why: "It describes the day, so add -y: rainy."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I was very boring during the film.",
      answers: [
        "I was very bored during the film.",
        "The film was very boring.",
        "I got very bored during the film.",
        "I was bored during the film.",
        "I found the film very boring."
      ],
      why: "How you feel takes -ed. The film is boring, and you are bored."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "These shoes hurt my feet. They are not ___. (comfort)",
      answers: [
        "comfortable"
      ],
      why: "It describes the shoes, so use the form with -able."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "He speaks Marathi very good.",
      answers: [
        "He speaks Marathi very well.",
        "He speaks very good Marathi.",
        "He speaks Marathi well.",
        "He speaks good Marathi."
      ],
      why: "It says how he speaks, and \"good\" changes to \"well\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "My sister is an excellent cooker.",
      answers: [
        "My sister is an excellent cook."
      ],
      why: "A cooker is a machine. The person is a cook."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "My uncle plays the piano for a living. He is a ___. (music)",
      answers: [
        "musician"
      ],
      why: "The person who makes music is a musician."
    },
    {
      t: "match",
      stage: 1,
      step: 9,
      left: [
        "employer",
        "employee",
        "visitor",
        "electrician"
      ],
      right: [
        "gives you a job",
        "works for someone",
        "comes to see you",
        "repairs the lights"
      ],
      why: "-er and -or are for the person who does it, and -ee is for the one who receives it."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write about a person in your family. Say what the person is like, how the person does two things, and one good decision they made.",
      min: 4,
      checklist: [
        "A describing word after \"is\": patient, helpful, confident",
        "Two words that say how, such as carefully or well",
        "A thing after \"a\", \"the\" or \"her\": decision, help, advice"
      ],
      model: "My aunt is a very patient person. She drives slowly and carefully, and she cooks very well. She is always helpful, and she gives good advice. Ten years ago she made an important decision: she left her job and opened a small shop. It was a great success."
    },
    {
      kind: "speak",
      ask: "Say aloud your strengths, as in an interview. Use at least four of these: responsible, responsibility, reliable, reliability, efficient, efficiently, analytical.",
      secs: 40,
      checklist: [
        "The adjective after \"I am\", and the noun after \"my\" or \"for\"",
        "The stress before -ity: ri-spon-suh-BIL-uh-tee",
        "One adverb in -ly with an action verb"
      ],
      model: "I am a reliable and responsible engineer. In my current team, I have responsibility for the payment service. I have strong analytical skills, and I enjoy finding the cause of a failure. I also work efficiently: last quarter I automated our release, and the deployment time fell by half."
    }
  ],
  probe: [
    5,
    7,
    12
  ],
  see: [
    "t:parts",
    "t:describing",
    "t:make-do",
    "t:writing",
    "t:nouns",
    "l:stress-patterns",
    "l:confusing-pairs",
    "l:spelling",
    "u:sn-stress-endings",
    "u:sn-stress-noun-verb"
  ],
  advPractice: [
    2,
    19,
    23,
    24,
    26,
    30
  ]
};
