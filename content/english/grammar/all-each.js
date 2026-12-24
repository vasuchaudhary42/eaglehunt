// Grammar topic "all-each". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "all-each",
  name: "Determiners: all, every, each, both, either, neither, none",
  title: "all, every, each, both, neither, none, other, another",
  level: "next",
  needs: [
    "nouns"
  ],
  hook: "Every and each take one thing: every room has. All and both take more than one: all the rooms have. After \"of\", say the, my or them.",
  use: "To talk about a whole group, each one in it, two things together, none of them, or one more.",
  glance: {
    cols: [
      "What you mean",
      "Say",
      "Example"
    ],
    rows: [
      [
        "The whole group",
        "every + one thing",
        "*Every* room *has* a fan."
      ],
      [
        "The whole group",
        "all + more than one",
        "*All* the rooms *have* a fan."
      ],
      [
        "All the people",
        "everyone",
        "*Everyone is* here."
      ],
      [
        "Two things",
        "both, either, neither",
        "*Both* shops are open."
      ],
      [
        "More than half",
        "most",
        "*Most* people like tea."
      ],
      [
        "Zero",
        "none, no",
        "*None* of the shops are open."
      ],
      [
        "One more",
        "another",
        "Can I have *another* cup?"
      ]
    ]
  },
  steps: [
    {
      name: "Do I say every or all?",
      say: [
        "Both mean the whole group. After *every*, name one thing, and use *is*, *has* or a verb with -s. After *all*, name more than one, and use *are* or *have*."
      ],
      tables: [
        {
          cols: [
            "every + one",
            "all + more than one"
          ],
          rows: [
            [
              "*Every shop is* closed.",
              "*All the shops are* closed."
            ],
            [
              "*Every child gets* a gift.",
              "*All the children get* a gift."
            ],
            [
              "*Every house has* a number.",
              "*All the houses have* a number."
            ],
            [
              "(not with milk, money, work)",
              "*All the milk is* gone."
            ]
          ],
          note: "\"All dogs\" means dogs in general. \"All the dogs\" or \"all my dogs\" means some known dogs."
        }
      ],
      not: {
        wrong: "Every rooms have a window.",
        right: "Every room has a window."
      },
      try: [
        {
          q: "___ student has a book.",
          options: [
            "All",
            "Every"
          ],
          answer: 1,
          why: "\"Student\" is one, and the verb is \"has\", so: every."
        },
        {
          q: "All the ___ asleep.",
          options: [
            "babies are",
            "baby is"
          ],
          answer: 0,
          why: "\"All the\" takes more than one: babies are."
        },
        {
          q: "Every house on this street ___ a gate.",
          options: [
            "have",
            "has"
          ],
          answer: 1,
          why: "After \"every\", the verb is for one: has."
        }
      ]
    },
    {
      name: "Do I say all or everyone?",
      say: [
        "When you mean all the people, say *everyone* or *everybody*, with *is* or *has*. For all the things, say *everything*. If you want to use \"all\", add *of us*, *of you* or *of them*."
      ],
      tables: [
        {
          cols: [
            "You mean",
            "Say",
            "Example"
          ],
          rows: [
            [
              "All the people",
              "everyone, everybody",
              "*Everyone has* eaten."
            ],
            [
              "All the things",
              "everything",
              "*Everything is* ready."
            ],
            [
              "All the places",
              "everywhere",
              "I looked *everywhere*."
            ],
            [
              "A group with \"us\"",
              "all of us, we all",
              "*All of us are* tired. *We all* need a rest."
            ],
            [
              "A group with \"them\"",
              "all of them, they all",
              "*All of them live* here. *They all* know me."
            ]
          ],
          note: "The question is the same: \"Is everyone ready?\" \"Has everybody paid?\""
        }
      ],
      not: {
        wrong: "Everyone have eaten. Let us go.",
        right: "Everyone has eaten. Let us go."
      },
      try: [
        {
          q: "___ knows him here.",
          options: [
            "All",
            "Everyone",
            "All people"
          ],
          answer: 1,
          why: "The verb \"knows\" is for one, and you mean the people, so: everyone."
        },
        {
          q: "Is everyone here? Yes, everyone ___ here.",
          options: [
            "is",
            "are"
          ],
          answer: 0,
          why: "\"Everyone\" takes \"is\", though it means many people."
        },
        {
          q: "I packed ___ last night.",
          options: [
            "everything",
            "all"
          ],
          answer: 0,
          why: "For all your things together, one word is enough: everything."
        }
      ]
    },
    {
      name: "When do I say each?",
      say: [
        "*Each* looks at them one by one. It takes one thing, like \"every\". Use it also for two things, for a price, and before *of*. \"Every\" cannot do these."
      ],
      tables: [
        {
          cols: [
            "Use",
            "Example"
          ],
          rows: [
            [
              "One by one",
              "*Each child* sang a song."
            ],
            [
              "Only two",
              "She had a bag in *each hand*."
            ],
            [
              "A price or a number, at the end",
              "The mangoes are twenty rupees *each*."
            ],
            [
              "With of: each of + the, my, them",
              "*Each of the rooms has* a bath. *Each of them* paid."
            ]
          ],
          note: "In many sentences you can use both: \"Every guest got a sweet.\" \"Each guest got a sweet.\""
        }
      ],
      not: {
        wrong: "Every of the boys has a bike.",
        right: "Each of the boys has a bike."
      },
      try: [
        {
          q: "He wore a ring on ___ hand.",
          options: [
            "every",
            "each"
          ],
          answer: 1,
          why: "You have only two hands, and \"every\" is for three or more."
        },
        {
          q: "These plates cost ninety rupees ___.",
          options: [
            "each",
            "every"
          ],
          answer: 0,
          why: "For the price of one, say \"each\" at the end."
        },
        {
          q: "Each of my sisters ___ a car.",
          options: [
            "have",
            "has"
          ],
          answer: 1,
          why: "You look at the sisters one by one, so: has."
        }
      ]
    },
    {
      name: "Do I say every day, all day or the whole day?",
      say: [
        "*Every day* says how often: Monday, Tuesday, Wednesday. *All day* and *the whole day* say how long: from morning to evening. \"Whole\" needs *the* or *my* before it."
      ],
      tables: [
        {
          cols: [
            "How often: every",
            "How long: all, the whole"
          ],
          rows: [
            [
              "I cook *every day*.",
              "I cooked *all day* on Sunday."
            ],
            [
              "He calls *every night*.",
              "He worked *all night*."
            ],
            [
              "We meet *every week*.",
              "I was ill *the whole week*."
            ]
          ]
        },
        {
          title: "The whole + one thing: each part of it",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "the whole",
              "We ate *the whole* cake."
            ],
            [
              "my whole",
              "*My whole* family was there."
            ]
          ],
          note: "\"All day\" has no \"the\"."
        }
      ],
      not: {
        wrong: "It rained whole day.",
        right: "It rained the whole day."
      },
      try: [
        {
          q: "I brush my teeth ___.",
          options: [
            "all morning",
            "every morning"
          ],
          answer: 1,
          why: "It says how often, one morning after another. \"All morning\" means for some hours without a break."
        },
        {
          q: "Last night the baby cried ___.",
          options: [
            "all night",
            "every night",
            "whole night"
          ],
          answer: 0,
          why: "It says how long, on one night, so not \"every\". \"Whole\" would need \"the\" before it."
        },
        {
          q: "He finished ___ in one hour.",
          options: [
            "whole book",
            "the whole book"
          ],
          answer: 1,
          why: "\"Whole\" needs \"the\" before it: the whole book."
        }
      ]
    },
    {
      name: "Do I say most people or most of the people?",
      say: [
        "In general, say *most people*, with no \"of\". For a group you know, say *most of the people*. After *of*, there is always *the*, *my*, *these* or a word like *them*."
      ],
      tables: [
        {
          cols: [
            "In general",
            "A group you know: of + the, my, them"
          ],
          rows: [
            [
              "*Most people* like music.",
              "*Most of the people* at the party were old."
            ],
            [
              "*Some children* hate milk.",
              "*Some of my friends* are coming."
            ],
            [
              "*Most shops* close at ten.",
              "*Most of them* open at nine."
            ]
          ]
        },
        {
          title: "One of: one from a group, so the noun has -s",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "one of the + -s",
              "*One of the lights is* broken."
            ],
            [
              "one of my + -s",
              "*One of my neighbours has* a parrot."
            ]
          ],
          note: "The verb is about the one, so: is, has."
        }
      ],
      not: {
        wrong: "Most of people here speak Hindi.",
        right: "Most people here speak Hindi."
      },
      try: [
        {
          q: "___ sleep at night.",
          options: [
            "Most of people",
            "Most people",
            "The most people"
          ],
          answer: 1,
          why: "You mean people in general, so there is no \"of\" and no \"the\"."
        },
        {
          q: "Most of ___ are away this week.",
          options: [
            "my friends",
            "friends"
          ],
          answer: 0,
          why: "After \"of\" you need \"my\", \"the\" or a word like \"them\"."
        },
        {
          q: "One of my ___ broken.",
          options: [
            "tooth is",
            "teeth is",
            "teeth are"
          ],
          answer: 1,
          why: "\"One of\" takes more than one (teeth), but the verb is about the one: is."
        }
      ]
    },
    {
      name: "What do I say for two things? both, either, neither",
      say: [
        "For exactly two, do not say \"all\" or \"none\". *Both* means the two. *Either* means one of the two, and it does not matter which. *Neither* means not one of the two."
      ],
      tables: [
        {
          cols: [
            "You mean",
            "Say",
            "With of"
          ],
          rows: [
            [
              "The two",
              "*Both shops are* open.",
              "*Both of them are* open."
            ],
            [
              "One of the two",
              "*Either day is* fine.",
              "You can take *either of them*."
            ],
            [
              "Not one of the two",
              "*Neither lift works*.",
              "*Neither of them works*."
            ]
          ]
        },
        {
          title: "In a pair",
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "both ... and",
              "*Both* Ravi *and* Mina came."
            ],
            [
              "either ... or",
              "We can go *either* today *or* tomorrow."
            ],
            [
              "neither ... nor",
              "He eats *neither* fish *nor* eggs."
            ]
          ],
          note: "\"Neither\" already says no, so there is no \"not\" with it. \"Both of them did not call\" is not clear: say \"neither of them called\"."
        }
      ],
      not: {
        wrong: "Neither of them did not call.",
        right: "Neither of them called."
      },
      try: [
        {
          q: "I have two brothers. ___ of them are taller than me.",
          options: [
            "All",
            "Both"
          ],
          answer: 1,
          why: "There are exactly two, so: both. \"All\" is for three or more."
        },
        {
          q: "\"Tea or coffee?\" \"___ is fine. You choose.\"",
          options: [
            "Either",
            "Both",
            "Neither"
          ],
          answer: 0,
          why: "One of the two, and it does not matter which: either."
        },
        {
          q: "We saw two flats, but we liked ___ of them. We are still looking.",
          options: [
            "neither",
            "either",
            "both"
          ],
          answer: 0,
          why: "You liked not one of the two, so: neither."
        }
      ]
    },
    {
      name: "How do I say zero, or not all?",
      say: [
        "For zero, say *none of the* or *no*. If some did and some did not, start with *not all*. Do not say \"all ... not\": people cannot tell if you mean zero or only some."
      ],
      tables: [
        {
          cols: [
            "How many",
            "Say"
          ],
          rows: [
            [
              "Zero",
              "*None of the* guests came. *No* guests came."
            ],
            [
              "Some, but not the whole group",
              "*Not all the* guests came."
            ],
            [
              "Zero, in a short answer",
              "\"How many came?\" \"*None*.\""
            ],
            [
              "Zero people, zero things",
              "*Nobody* came. *Nothing* happened."
            ]
          ],
          note: "\"None\" and \"no\" already say no, so there is no \"not\" with them. After \"none of the guests\", both \"is\" and \"are\" are used."
        }
      ],
      not: {
        wrong: "None of my friends didn't come.",
        right: "None of my friends came."
      },
      to: [
        "not"
      ],
      try: [
        {
          q: "\"Not all the buses stop here.\" What does it mean?",
          options: [
            "No bus stops here.",
            "Some buses stop here, and some do not."
          ],
          answer: 1,
          why: "\"Not all\" means some, but not the whole group. For zero, say \"None of the buses stop here\"."
        },
        {
          q: "___ of us had an umbrella, so we all got wet.",
          options: [
            "None",
            "No",
            "Nobody"
          ],
          answer: 0,
          why: "Before \"of us\", zero is \"none\". \"Nobody\" stands alone."
        },
        {
          q: "There are ___ trains after midnight.",
          options: [
            "none",
            "no"
          ],
          answer: 1,
          why: "Before a noun, say \"no\". \"None\" stands alone or before \"of\"."
        }
      ]
    },
    {
      name: "Do I say another, other, the other or others?",
      say: [
        "*Another* means one more, or a different one. For more than one, say *other*. With two things, the second is *the other*. *Others* stands alone, with no noun after it."
      ],
      tables: [
        {
          cols: [
            "You mean",
            "Say",
            "Example"
          ],
          rows: [
            [
              "One more, or a different one",
              "another + one",
              "Can I see *another* shirt?"
            ],
            [
              "Different ones",
              "other + more than one",
              "Do you have *other* colours?"
            ],
            [
              "The second of two",
              "the other",
              "One shoe is here. Where is *the other*?"
            ],
            [
              "All the rest",
              "the others",
              "Two came by car. *The others* walked."
            ],
            [
              "Some different ones, no noun",
              "others",
              "Some people like rain. *Others* hate it."
            ]
          ]
        }
      ],
      not: {
        wrong: "Do you have others sizes?",
        right: "Do you have other sizes?"
      },
      try: [
        {
          q: "This glass is dirty. Can I have ___ one?",
          options: [
            "other",
            "another",
            "others"
          ],
          answer: 1,
          why: "One different glass, and any will do: another."
        },
        {
          q: "I have two sons. One is a pilot, and ___ is a chef.",
          options: [
            "the other",
            "other",
            "another"
          ],
          answer: 0,
          why: "You have only two sons, so when one is named, the rest is just one person: the other."
        },
        {
          q: "Some guests left early. ___ stayed till midnight.",
          options: [
            "Other",
            "Others"
          ],
          answer: 1,
          why: "No noun comes after it, so it takes -s: others."
        }
      ]
    },
    {
      name: "When do I say each other?",
      say: [
        "Use *each other* when A does it to B, and B does it to A. It goes after the verb. If the verb needs a small word like *to* or *with*, keep it."
      ],
      tables: [
        {
          cols: [
            "Who does what",
            "Say"
          ],
          rows: [
            [
              "Asha helps Neha. Neha helps Asha.",
              "They help *each other*."
            ],
            [
              "I talk to him. He talks to me.",
              "We talk *to each other*."
            ],
            [
              "I have her number. She has mine.",
              "We have *each other's* numbers."
            ]
          ]
        },
        {
          title: "each other or themselves?",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "They are looking at *each other*.",
              "She looks at him, and he looks at her."
            ],
            [
              "They are looking at *themselves* in the mirror.",
              "Each one sees his or her own face."
            ]
          ]
        }
      ],
      not: {
        wrong: "We know us very well.",
        right: "We know each other very well."
      },
      to: [
        "pronouns"
      ],
      try: [
        {
          q: "My parents met in college. They loved ___.",
          options: [
            "each other",
            "themself",
            "each others"
          ],
          answer: 0,
          why: "He loved her, and she loved him: each other."
        },
        {
          q: "We write ___ every month.",
          options: [
            "each other to",
            "to each other"
          ],
          answer: 1,
          why: "You write to a person, so \"to\" stays before \"each other\"."
        },
        {
          q: "Which one means that A helps B, and B helps A?",
          options: [
            "The boys helped themselves.",
            "The boys helped each other."
          ],
          answer: 1,
          why: "\"Themselves\" would mean that each boy helped only himself."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Is everyone ready?",
        "Who ate the whole cake?",
        "Both of my kids love mangoes.",
        "I've been at home all day."
      ]
    },
    {
      name: "Shops and food",
      ex: [
        "How much are they each?",
        "Can I see another one?",
        "Do you have any other colours?",
        "I'll take both."
      ]
    },
    {
      name: "Making plans",
      ex: [
        "Either day is fine for me.",
        "We go there every year.",
        "Most of my friends are free on Sunday.",
        "Let's call each other tomorrow."
      ]
    },
    {
      name: "At work",
      ex: [
        "Everyone has seen the email.",
        "One of the links doesn't work.",
        "I've been in meetings all morning.",
        "Not all of us can join today."
      ]
    }
  ],
  talk: {
    title: "A short talk: planning a family lunch",
    lines: [
      [
        "Usha",
        "Is *everyone* coming on Sunday?"
      ],
      [
        "Hari",
        "*Not all* of them. *Both* my sisters are coming, but *neither* of my brothers is free."
      ],
      [
        "Usha",
        "And the kids?"
      ],
      [
        "Hari",
        "*All* the kids are coming. *Every* child wants your noodles!"
      ],
      [
        "Usha",
        "Good. *Most* of them don't eat spicy food, so I'll make *another* dish."
      ],
      [
        "Hari",
        "We only have one table. Can we borrow *another* one?"
      ],
      [
        "Usha",
        "Yes. The neighbours have two, and they only use one. We can take *the other*."
      ],
      [
        "Hari",
        "Great. We'll cook *the whole* morning, and then we'll eat *all* afternoon!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A rule or a fact for the whole group",
        r: "Say \"every\" with a singular noun, or \"all\" with a plural. For people, say \"everyone\".",
        ex: [
          "Every developer has access to the repo.",
          "All the tickets are closed.",
          "Everyone has joined the call."
        ]
      },
      {
        name: "The members one by one, or only two of them",
        r: "Say \"each\": it sees them one at a time.",
        ex: [
          "Each ticket needs an owner.",
          "Each of my two monitors has its own cable."
        ]
      },
      {
        name: "Most or some of a group",
        r: "For a known group, say \"most of the\" or \"some of my\". For things in general, say \"most\" or \"some\" alone.",
        ex: [
          "Most of the tests pass.",
          "Some of my colleagues work from Kochi.",
          "Most people prefer email."
        ]
      },
      {
        name: "Exactly two things",
        r: "Say \"both\" for the two, \"either\" for one of them, and \"neither\" for not one.",
        ex: [
          "Both options are fine.",
          "You can take either laptop.",
          "Neither option works for the client."
        ]
      },
      {
        name: "Zero, or fewer than all",
        r: "Say \"none of\" or \"no\" for zero, and \"not all\" for fewer than all.",
        ex: [
          "None of the tests passed.",
          "No tickets are open.",
          "Not all the tests passed: two failed."
        ]
      },
      {
        name: "One more, or the rest",
        r: "\"Another\" is one more. \"The other\" is the second of two, and \"the others\" are all the rest.",
        ex: [
          "Can I have another day?",
          "One laptop works. The other is dead.",
          "Some left; the others stayed."
        ]
      },
      {
        name: "How often, and for how long",
        r: "\"Every day\" says how often. \"All day\" means from morning to evening.",
        ex: [
          "We meet every Monday.",
          "We release every two weeks.",
          "I was in meetings all day."
        ]
      }
    ],
    no: [
      {
        name: "How much or how many, without a number",
        ex: "We have a lot of work this week.",
        t: "much-many"
      },
      {
        name: "Nobody, nothing, never",
        ex: "Nobody told me about the meeting.",
        t: "not"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      small: "every, all",
      what: "thing",
      verb: "has, have",
      when: "the rest"
    },
    frames: [
      {
        tab: "every",
        blocks: [
          [
            "small",
            "every"
          ],
          [
            "what",
            "developer"
          ],
          [
            "verb",
            "has"
          ],
          [
            "when",
            "access"
          ]
        ],
        end: ".",
        say: "Every developer has access.",
        note: "After \"every\" comes a singular noun and a singular verb. Many say \"Every developers have\"."
      },
      {
        tab: "all",
        blocks: [
          [
            "small",
            "all"
          ],
          [
            "what",
            "the developers"
          ],
          [
            "verb",
            "have"
          ],
          [
            "when",
            "access"
          ]
        ],
        end: ".",
        say: "All the developers have access.",
        note: "After \"all\" comes a plural. The -s comes in and \"has\" becomes \"have\"."
      },
      {
        tab: "most of",
        blocks: [
          [
            "small",
            "most of"
          ],
          [
            "what",
            "the developers"
          ],
          [
            "verb",
            "have"
          ],
          [
            "when",
            "access"
          ]
        ],
        end: ".",
        say: "Most of the developers have access.",
        note: "After \"of\" you need the, my, these or them: a known group."
      },
      {
        tab: "most",
        blocks: [
          [
            "small",
            "most"
          ],
          [
            "what",
            "developers"
          ],
          [
            "verb",
            "have"
          ],
          [
            "when",
            "access"
          ]
        ],
        end: ".",
        say: "Most developers have access.",
        note: "Developers in general: \"of\" and \"the\" go away together. Never \"most of developers\"."
      },
      {
        tab: "neither",
        blocks: [
          [
            "small",
            "neither"
          ],
          [
            "what",
            "developer"
          ],
          [
            "verb",
            "has"
          ],
          [
            "when",
            "access"
          ]
        ],
        end: ".",
        say: "Neither developer has access.",
        note: "Two people, and not one of them. \"Neither\" already says no, so the verb stays positive."
      }
    ]
  },
  form: [
    [
      "every, each + singular noun",
      "singular verb",
      "Every developer has access. Each ticket needs an owner."
    ],
    [
      "all + plural or uncountable noun",
      "the verb matches the noun",
      "All the tickets are closed. All the work is done."
    ],
    [
      "both (two things)",
      "plural noun and verb",
      "Both options are fine."
    ],
    [
      "either, neither (of two)",
      "singular noun and verb",
      "Either day works. Neither date suits me."
    ],
    [
      "no + noun; none alone or + of",
      "\"no\" needs a noun; \"none\" does not",
      "No tests failed. None of the tests failed."
    ],
    [
      "all of, most of, some of, none of, each of, both of, one of",
      "+ the / my / these + plural, or + them / us / you",
      "Most of the tests pass. One of my tests fails."
    ],
    [
      "most, some, all + things in general",
      "no \"of\", no \"the\"",
      "Most people prefer email."
    ],
    [
      "not + all / every",
      "\"not\" goes first",
      "Not all the tests passed."
    ],
    [
      "another",
      "+ singular: one more, or a different one",
      "another ticket, another day"
    ],
    [
      "other",
      "+ plural or uncountable",
      "other teams, other work"
    ],
    [
      "the other; the others; others",
      "the second of two; the rest; other ones",
      "One works. The other is dead. Some agree, others do not."
    ],
    [
      "each other",
      "A to B, and B to A",
      "They review each other's code."
    ],
    [
      "the whole + singular; all + day, week, year",
      "every part of one thing",
      "the whole team, all day"
    ]
  ],
  rules: [
    {
      r: "All, both and each can also follow the person. They go after am, is, are or a helper verb, and before any other verb.",
      ex: [
        "We all agree.",
        "They are both on leave.",
        "We have all read it.",
        "The licences cost 500 rupees each."
      ],
      more: true
    },
    {
      r: "After either of, neither of and none of + plural, careful writing uses a singular verb. In speech the plural is common, and both are accepted.",
      ex: [
        "Neither of the builds is ready.",
        "Neither of the builds are ready.",
        "None of the tests fails.",
        "None of the tests fail."
      ],
      more: true
    },
    {
      r: "\"Every one of\" is two words and takes \"of\". \"Everyone\" is one word and means all the people. Also: every two weeks, every other day, another two days.",
      ex: [
        "Every one of the tests passed.",
        "Everyone passed the test.",
        "We release every two weeks.",
        "I need another two days."
      ],
      more: true
    },
    {
      r: "After \"not\", say \"either\", not \"neither\": I do not like either of them. Add \"either\" at the end to agree with a \"no\" sentence.",
      ex: [
        "I don't like either of them.",
        "\"I don't eat meat.\" \"I don't either.\""
      ],
      more: true
    },
    {
      r: "\"Every\" also goes with a number, to say how often. \"Every other day\" means one day yes, one day no.",
      ex: [
        "The bus comes every ten minutes.",
        "I water the plants every other day."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "\"Every\" has two parts, not three: EV-ree. \"Another\" is one word with the stress in the middle: uh-NU-dhuh.",
      ex: [
        "every day",
        "another ticket",
        "every other week"
      ]
    },
    {
      r: "\"Either\" and \"neither\" each have two accepted sounds: EYE-dhuh or EE-dhuh, NY-dhuh or NEE-dhuh. Choose one and keep it.",
      ex: [
        "Either day works.",
        "Neither option works."
      ]
    },
    {
      r: "\"Both\" ends in the th of \"think\", and \"none\" sounds like \"nun\". \"Whole\" sounds exactly like \"hole\".",
      ex: [
        "both options",
        "none of us",
        "the whole team"
      ]
    },
    {
      r: "In \"most of the\" and \"all of them\", \"of\" is weak and joins the word before it: MOHS-tuhv, AW-luhv.",
      ex: [
        "most of the tests",
        "all of them",
        "some of us"
      ]
    }
  ],
  traps: [
    {
      wrong: "Most of people in my office take the metro.",
      right: "Most people in my office take the metro.",
      note: "Say \"most people\" or \"most of the people\". After \"of\" you need \"the\". (Step 5)",
      habit: true
    },
    {
      wrong: "I slept whole day on Sunday.",
      right: "I slept the whole day on Sunday.",
      note: "\"Whole\" needs \"the\" or \"my\" before it. You can also say \"all day\". (Step 4)",
      habit: true
    },
    {
      wrong: "All have come. We can start dinner.",
      right: "Everyone has come. We can start dinner.",
      note: "\"All\" alone for people is correct, but it is very formal, like a notice. In speech, say \"everyone has\". (Step 2)",
      habit: true
    },
    {
      wrong: "One of my friend is a pilot.",
      right: "One of my friends is a pilot.",
      note: "\"One of\" picks one from a group, so the noun has -s. (Step 5)",
      habit: true
    },
    {
      wrong: "Every shops are closed today.",
      right: "Every shop is closed today.",
      note: "After \"every\", name one thing, and use the verb for one. (Step 1)"
    },
    {
      wrong: "The both shops are closed.",
      right: "Both shops are closed.",
      note: "\"The\" never goes before \"both\". You can also say \"both the shops\" or \"both of the shops\". (Step 6)"
    },
    {
      wrong: "All the guests did not eat meat: only two did.",
      right: "Not all the guests ate meat: only two did.",
      note: "Not wrong, but not clear: people may think that nobody ate meat. If some did, start with \"not all\". (Step 7)",
      habit: true
    },
    {
      wrong: "Where are the others bags?",
      right: "Where are the other bags?",
      note: "Before a noun, \"other\" never takes -s. (Step 8)"
    },
    {
      wrong: "We talk each other every night.",
      right: "We talk to each other every night.",
      note: "You talk to a person, so keep \"to\". (Step 9)"
    },
    {
      wrong: "Every team members got the email.",
      right: "Every team member got the email.",
      note: "\"Every\" takes a singular noun. For a plural, say \"all the team members\"."
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "___ room in this hotel has a fan.",
      options: [
        "All",
        "Every",
        "Both"
      ],
      answer: 1,
      why: "\"Room\" is one, and the verb is \"has\", so: every. \"All\" and \"both\" take more than one."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "I have two sisters, and ___ of them are doctors.",
      options: [
        "both",
        "all",
        "every"
      ],
      answer: 0,
      why: "For two, the word is \"both\". \"All\" is for three or more."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "Every rooms have a balcony.",
      answers: [
        "Every room has a balcony.",
        "Each room has a balcony.",
        "All rooms have a balcony.",
        "All the rooms have a balcony.",
        "All of the rooms have a balcony.",
        "All the rooms have balconies.",
        "All rooms have balconies."
      ],
      why: "After \"every\", name one thing: every room has. With \"all\" it is: all the rooms have."
    },
    {
      stage: 2,
      t: "choose",
      q: "This charger is broken. Can I borrow ___ one?",
      options: [
        "other",
        "another",
        "others"
      ],
      answer: 1,
      why: "\"Another\" means a different one or one more, and it takes a singular noun.",
      step: 8
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Most of children like ice cream.",
      answers: [
        "Most children like ice cream.",
        "Most of the children like ice cream.",
        "Most of my children like ice cream.",
        "Most of these children like ice cream.",
        "Most of our children like ice cream."
      ],
      why: "Say \"most children\" for children in general, or \"most of the children\" for a known group."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "none",
        "of",
        "us",
        "knew",
        "about",
        "the",
        "strike"
      ],
      answers: [
        "None of us knew about the strike."
      ],
      why: "\"None of\" is followed by \"us\", then the verb, with no \"not\"."
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "She",
        "read",
        "the",
        "book",
        "in",
        "one",
        "day."
      ],
      gap: 3,
      word: "whole",
      options: [
        "whole",
        "all",
        "every"
      ],
      why: "\"Whole\" goes between \"the\" and the noun: the whole book."
    },
    {
      stage: 2,
      t: "fill",
      q: "Rohan and Kavita sit next to each ___.",
      answers: [
        "other"
      ],
      why: "When A does it to B and B does it to A, say \"each other\".",
      step: 9
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Neither of my two uncles did not come.",
      answers: [
        "Neither of my two uncles came.",
        "Neither of my uncles came.",
        "Neither of my two uncles has come."
      ],
      why: "\"Neither\" already says no, so there is no \"not\": neither of them came."
    },
    {
      t: "choose",
      stage: 3,
      step: 8,
      q: "Which one is right?",
      options: [
        "Some of guests came by car, and others took the train.",
        "Some of the guests came by car, and the others took the train.",
        "Some of the guests came by car, and the other took the train."
      ],
      answer: 1,
      why: "After \"some of\" you need \"the\". \"The others\" stands alone for the rest of the group."
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "All of guests was in the garden whole evening.",
      answers: [
        "All of the guests were in the garden the whole evening.",
        "All of the guests were in the garden all evening.",
        "All the guests were in the garden the whole evening.",
        "All the guests were in the garden all evening.",
        "All guests were in the garden the whole evening.",
        "All guests were in the garden all evening.",
        "All of our guests were in the garden the whole evening.",
        "All of our guests were in the garden all evening.",
        "All our guests were in the garden the whole evening.",
        "All our guests were in the garden all evening.",
        "All of my guests were in the garden the whole evening.",
        "All of my guests were in the garden all evening.",
        "All my guests were in the garden the whole evening.",
        "All my guests were in the garden all evening."
      ],
      why: "After \"all of\" you need \"the\". \"Guests\" is more than one, so: were. Say \"the whole evening\" or \"all evening\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "Every flats has two rooms: one is big and other is small.",
      answers: [
        "Every flat has two rooms: one is big and the other is small.",
        "Each flat has two rooms: one is big and the other is small.",
        "All flats have two rooms: one is big and the other is small.",
        "All the flats have two rooms: one is big and the other is small.",
        "All of the flats have two rooms: one is big and the other is small."
      ],
      why: "After \"every\", name one thing: every flat. The second of two is \"the other\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"Not all the shops are open.\" How many shops are open?",
      options: [
        "None of them.",
        "Some, but not all.",
        "All of them."
      ],
      answer: 1,
      why: "\"Not all\" means some are open and some are closed. For zero, people say \"None of the shops are open\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"Neither lift works.\" How many lifts are there, and how many work?",
      options: [
        "Two lifts; zero work.",
        "Two lifts; one works.",
        "Many lifts; zero work."
      ],
      answer: 0,
      why: "\"Neither\" is only for two, and it means not one of the two. For three or more, say \"none\"."
    },
    {
      stage: 1,
      t: "choose",
      q: "\"Can I have another charger?\" What does the speaker want?",
      options: [
        "The second charger of the two on the desk.",
        "All the chargers that are left.",
        "One more charger, or a different one."
      ],
      answer: 2,
      why: "\"Another\" is one more, or a different one, and any will do. The second of two known chargers is \"the other charger\".",
      step: 8
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"Each child brought a cake.\" There were ten children. How many cakes were there?",
      options: [
        "Ten",
        "One",
        "We cannot tell"
      ],
      answer: 0,
      why: "\"Each\" looks at the children one by one, so every child brought a different cake."
    },
    {
      t: "match",
      stage: 1,
      step: 4,
      left: [
        "all day",
        "every day",
        "the whole class",
        "every class"
      ],
      right: [
        "from morning to evening",
        "Monday, Tuesday, Wednesday",
        "one class, each part of it",
        "a number of classes, with none left out"
      ],
      why: "\"All day\" is one long day, and \"every day\" is one day after another. \"The whole\" is about one thing."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "One of the ___ is broken. (window)",
      answers: [
        "windows"
      ],
      why: "\"One of\" picks one from a group, so the noun has -s. The verb is about the one: is."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "All people have arrived, so we can eat.",
      answers: [
        "Everyone has arrived, so we can eat.",
        "Everybody has arrived, so we can eat.",
        "All of us have arrived, so we can eat.",
        "We have all arrived, so we can eat.",
        "All of them have arrived, so we can eat.",
        "They have all arrived, so we can eat.",
        "All the guests have arrived, so we can eat.",
        "All the people have arrived, so we can eat.",
        "Everyone is here, so we can eat."
      ],
      why: "\"All people\" means people in general. For the people you are waiting for, say \"everyone has\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Not every students passed: three failed.",
      answers: [
        "Not all the students passed: three failed.",
        "Not all of the students passed: three failed.",
        "Not all students passed: three failed.",
        "Not every student passed: three failed."
      ],
      why: "After \"every\", name one: not every student. Or say \"not all the students\". Both mean that some passed and some did not."
    },
    {
      stage: 2,
      t: "place",
      words: [
        "The",
        "first",
        "fix",
        "failed,",
        "so",
        "we",
        "need",
        "idea."
      ],
      gap: 7,
      word: "another",
      options: [
        "another",
        "other",
        "others"
      ],
      why: "\"Idea\" is singular, and you mean a different one: another idea.",
      step: 8
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Some children went home; ___ stayed to play.",
      answers: [
        "others",
        "the others",
        "the rest",
        "some"
      ],
      why: "No noun comes after it, so it takes -s: others. \"The others\" would mean all the rest."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "they",
        "visit",
        "each",
        "other's",
        "homes",
        "every",
        "month"
      ],
      answers: [
        "They visit each other's homes every month."
      ],
      also: [
        "Every month they visit each other's homes."
      ],
      why: "A visits B, and B visits A: each other. The owner mark goes on \"other\": each other's homes."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Please bring the others chairs inside.",
      answers: [
        "Please bring the other chairs inside.",
        "Please bring the others inside."
      ],
      why: "Before a noun, \"other\" takes no -s. \"Others\" stands alone."
    },
    {
      stage: 2,
      t: "dictate",
      say: "Neither option works, so we need another one.",
      why: "\"Neither\" takes a singular noun and a singular verb: option works. \"Another\" is one word.",
      step: 6
    },
    {
      t: "say",
      stage: 2,
      step: 5,
      text: "Every room has a fan, and most of the rooms have a balcony."
    },
    {
      stage: 3,
      t: "upgrade",
      ask: "You are writing the summary of a test run for a client. Three cases out of forty failed. Make it exact.",
      plain: "All test cases did not pass. Most of cases are fine, only few failed.",
      answers: [
        "Not all the test cases passed. Most of the cases are fine; only a few failed.",
        "Not all of the test cases passed. Most of them are fine, and only a few failed.",
        "Most of the test cases passed. Only three failed."
      ],
      need: [
        {
          label: "Make it clear that some passed: \"Not all ...\", \"Most ...\" or the number",
          any: [
            "not all",
            "not every",
            "almost all",
            "nearly all",
            "most of the",
            "most of them",
            "most of our",
            "most test cases",
            "most cases",
            "most tests",
            "three",
            "37",
            "thirty seven",
            "all but"
          ]
        },
        {
          label: "Say how many failed: \"a few\", \"three\" or \"some\"",
          any: [
            "a few",
            "three",
            "some",
            "a small number",
            "not many",
            "a couple",
            "37",
            "thirty seven",
            "very few"
          ]
        }
      ],
      avoid: [
        {
          label: "\"All ... did not pass\" can be read as \"none passed\"",
          any: [
            "all test cases did not",
            "all the test cases did not",
            "all of the test cases did not",
            "all cases did not",
            "all the cases did not",
            "all tests did not",
            "all the tests did not"
          ]
        },
        {
          label: "After \"of\" you need \"the\" or \"them\"",
          any: [
            "most of cases",
            "most of test",
            "most of tests",
            "all of test",
            "all of cases"
          ]
        }
      ],
      bad: [
        "All test cases did not pass. Most of the cases are fine; only a few failed.",
        "Not all the test cases passed. Most of cases are fine, and only a few failed."
      ],
      why: "A client must not read \"none passed\" when you mean \"three failed\". Start with \"Not all\" or \"Most of the\", and keep \"a\" in \"a few\".",
      step: 7
    },
    {
      t: "build",
      stage: 3,
      step: 5,
      start: "People have cars.",
      steps: [
        {
          add: "most",
          answers: [
            "Most people have cars."
          ],
          bad: [
            "Most of people have cars.",
            "The most people have cars."
          ]
        },
        {
          add: "in my building",
          answers: [
            "Most people in my building have cars.",
            "Most of the people in my building have cars.",
            "In my building most people have cars."
          ],
          bad: [
            "Most of people in my building have cars."
          ]
        },
        {
          add: "but neither of my neighbours does",
          answers: [
            "Most people in my building have cars, but neither of my neighbours does.",
            "Most of the people in my building have cars, but neither of my neighbours does.",
            "In my building most people have cars, but neither of my neighbours does."
          ],
          bad: [
            "Most people in my building have cars, but neither of my neighbours doesn't.",
            "Most people in my building have cars, but neither of my neighbour does."
          ]
        }
      ],
      why: "\"Most\" stands straight before \"people\". \"Neither of my\" takes more than one, and there is no \"not\" after it."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Hi team, most of tickets still have no owner, and neither of the release managers are not available whole week.",
      answers: [
        "Hi team, most of the tickets still have no owner, and neither of the release managers is available the whole week.",
        "Hi team, most of the tickets still have no owner, and neither of the release managers is available all week.",
        "Hi team, most of the tickets still have no owner, and neither of the release managers are available the whole week.",
        "Hi team, most of the tickets still have no owner, and neither of the release managers are available all week.",
        "Hi team, most of the tickets still have no owner, and neither release manager is available the whole week.",
        "Hi team, most of the tickets still have no owner, and neither release manager is available all week.",
        "Hi team, most tickets still have no owner, and neither of the release managers is available the whole week.",
        "Hi team, most tickets still have no owner, and neither of the release managers is available all week.",
        "Hi team, most tickets still have no owner, and neither of the release managers are available the whole week.",
        "Hi team, most tickets still have no owner, and neither of the release managers are available all week.",
        "Hi team, most tickets still have no owner, and neither release manager is available the whole week.",
        "Hi team, most tickets still have no owner, and neither release manager is available all week."
      ],
      why: "Three changes: \"most of the tickets\", \"neither\" with no \"not\" after it, and \"the whole week\" or \"all week\".",
      step: 6
    },
    {
      stage: 2,
      t: "choose",
      q: "We can meet on Monday or on Tuesday. ___ day is fine for me.",
      options: [
        "Every",
        "Both",
        "Either"
      ],
      answer: 2,
      why: "One of two, and it does not matter which: either, with a singular noun. \"Both\" would need \"days are\".",
      step: 6
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "All the ___ are in the box. (toy)",
      answers: [
        "toys"
      ],
      why: "After \"all the\" with \"are\", name more than one: toys."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Everyone are waiting for you.",
      answers: [
        "Everyone is waiting for you.",
        "Everyone's waiting for you.",
        "Everybody is waiting for you.",
        "Everyone has been waiting for you.",
        "They are all waiting for you.",
        "All of us are waiting for you.",
        "We are all waiting for you.",
        "Everyone was waiting for you."
      ],
      why: "\"Everyone\" takes \"is\", though it means many people."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "I have checked the bags. ___ is there: the tickets, the money and the keys.",
      answers: [
        "Everything"
      ],
      why: "All the things together, with \"is\": everything."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "The tickets were two hundred rupees ___, so we paid four hundred for two.",
      answers: [
        "each",
        "apiece"
      ],
      why: "For the price of one, say \"each\" at the end."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Each of the bedrooms have a window.",
      answers: [
        "Each of the bedrooms has a window.",
        "Each bedroom has a window.",
        "All of the bedrooms have a window.",
        "All the bedrooms have a window.",
        "Every bedroom has a window."
      ],
      why: "\"Each\" looks at them one by one, so the verb is for one: has."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "Every of my cousins has a phone.",
      answers: [
        "Each of my cousins has a phone.",
        "Every one of my cousins has a phone.",
        "All of my cousins have a phone.",
        "All my cousins have a phone.",
        "All of my cousins have phones.",
        "All my cousins have phones."
      ],
      why: "\"Every\" cannot stand before \"of\". Say \"each of my cousins\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "He goes for a walk ___ morning before breakfast. (all or every)",
      answers: [
        "every"
      ],
      why: "It says how often, so: every morning."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "None of the taxis did not stop.",
      answers: [
        "None of the taxis stopped.",
        "No taxis stopped.",
        "No taxi stopped."
      ],
      why: "\"None\" already says no, so there is no \"not\" after it."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "My sister and I look like each others.",
      answers: [
        "My sister and I look like each other.",
        "My sister and I look alike."
      ],
      why: "It is always \"each other\", with no -s at the end."
    },
    {
      t: "fill",
      stage: 3,
      step: 9,
      q: "Ravi and I live in different cities, but we talk ___ each other every day.",
      answers: [
        "to",
        "with"
      ],
      why: "You talk to a person, so keep \"to\" before \"each other\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five or six sentences about your family or your friends: what everyone does, what most of them like, and how two of them are different.",
      min: 5,
      checklist: [
        "\"every\", \"each\" and \"everyone\" with the verb for one: is, has, likes",
        "\"of\" only with the, my or them after it: most of my friends",
        "\"the other\" for the second of two, and \"another\" for one more"
      ],
      model: "There are six people in my family, and everyone loves food. Most of us eat meat, but my mother doesn't. I have two brothers. One lives with us, and the other lives in Dubai. Both of them are older than me. We call each other every Sunday, and sometimes we talk the whole evening. None of us likes to say goodbye."
    },
    {
      kind: "speak",
      ask: "Describe in about 30 seconds how your team shares work: who does what, and how you help each other.",
      secs: 30,
      checklist: [
        "\"each of us\" or \"every developer\" with a singular verb",
        "\"each other\": review each other's code, help each other",
        "\"another\" for one more, \"the other\" for the second of two"
      ],
      model: "There are six of us in the team. Each of us owns one service, and every developer is on call for one week in six. We review each other's code, so every pull request gets two approvals. Two of us work on the app: one handles Android, and the other handles iOS. If someone is stuck, another developer joins for an hour."
    }
  ],
  probe: [
    11,
    20,
    29
  ],
  see: [
    "t:agree",
    "t:much-many",
    "t:pronouns",
    "t:not",
    "t:a-the",
    "t:also-only"
  ]
};
