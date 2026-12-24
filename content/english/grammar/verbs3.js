// Grammar topic "verbs3". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "verbs3",
  name: "Irregular verbs: the three forms",
  title: "go, went, gone: the three forms",
  level: "core",
  needs: [
    "past"
  ],
  hook: "The past form stands alone: I wrote. The third form follows have or be: I have written, it was written. After did, to and will: write.",
  use: "To pick the right form of verbs that take no -ed: went, not \"goed\", and gone after have.",
  glance: {
    cols: [
      "Kind of verb",
      "Plain",
      "Past form",
      "Third form"
    ],
    rows: [
      [
        "Regular: add -ed",
        "cook",
        "cook*ed*",
        "cook*ed*"
      ],
      [
        "Never changes",
        "put",
        "put",
        "put"
      ],
      [
        "Past and third the same",
        "send",
        "*sent*",
        "*sent*"
      ],
      [
        "Third ends in -en or -n",
        "take",
        "*took*",
        "*taken*"
      ],
      [
        "i, a, u",
        "sing",
        "*sang*",
        "*sung*"
      ],
      [
        "Goes back to the start",
        "come",
        "*came*",
        "come"
      ],
      [
        "When do I use it?",
        "after did, to, will, can",
        "alone",
        "after have, has, had, or is, was"
      ]
    ]
  },
  steps: [
    {
      name: "What are the three forms for?",
      say: [
        "Every verb has a *plain* form, a *past* form and a *third* form. The past form stands *alone*. The third form is never alone: it needs *have* or *be* before it."
      ],
      tables: [
        {
          title: "The verb \"go\"",
          cols: [
            "Form",
            "Where it goes",
            "Example"
          ],
          rows: [
            [
              "go (plain)",
              "for now, and after did, to, will",
              "I *go* by bus. I want to *go*."
            ],
            [
              "went (past)",
              "alone, for a finished past",
              "I *went* by bus."
            ],
            [
              "gone (third)",
              "after have, has, had",
              "She has *gone* home."
            ]
          ]
        },
        {
          title: "Regular or not?",
          cols: [
            "Kind",
            "Plain",
            "Past",
            "Third"
          ],
          rows: [
            [
              "Regular",
              "wash",
              "wash*ed*",
              "wash*ed*"
            ],
            [
              "Not regular",
              "eat",
              "*ate*",
              "*eaten*"
            ],
            [
              "Not regular",
              "do",
              "*did*",
              "*done*"
            ]
          ]
        }
      ],
      not: {
        wrong: "I done my homework.",
        right: "I did my homework."
      },
      try: [
        {
          q: "We ___ a tiger at the zoo on Sunday.",
          options: [
            "seen",
            "saw",
            "have saw"
          ],
          answer: 1,
          why: "Nothing helps the verb here, so use the past form alone: saw."
        },
        {
          q: "Which form can stand alone?",
          options: [
            "ate",
            "eaten"
          ],
          answer: 0,
          why: "\"Ate\" is the past form. \"Eaten\" needs \"have\" or \"be\" before it."
        },
        {
          q: "He has ___ the wrong thing.",
          options: [
            "did",
            "do",
            "done"
          ],
          answer: 2,
          why: "After \"has\" comes the third form: done."
        }
      ]
    },
    {
      name: "How do I know which form to use?",
      say: [
        "Look at the word *before* the verb. That small word chooses the form for you. If there is no helper before it, and it is about the past, use the past form."
      ],
      tables: [
        {
          cols: [
            "Word before",
            "Form",
            "Example"
          ],
          rows: [
            [
              "nothing (past)",
              "past",
              "I *broke* a plate."
            ],
            [
              "have, has, had",
              "third",
              "I have *broken* a plate."
            ],
            [
              "did, didn't",
              "plain",
              "I didn't *break* it."
            ],
            [
              "will, can, should, must",
              "plain",
              "You will *break* it!"
            ],
            [
              "to",
              "plain",
              "I was afraid to *break* it."
            ],
            [
              "is, are, was, were (done to it)",
              "third",
              "The plate was *broken*."
            ],
            [
              "am, is, was (in progress)",
              "-ing",
              "He is *breaking* the ice."
            ]
          ]
        }
      ],
      not: {
        wrong: "Did you spoke to your landlord?",
        right: "Did you speak to your landlord?"
      },
      to: [
        "past",
        "have-done",
        "passive"
      ],
      try: [
        {
          q: "I want to ___ a photo of this.",
          options: [
            "took",
            "take",
            "taken"
          ],
          answer: 1,
          why: "After \"to\", use the plain verb here."
        },
        {
          q: "My bike was ___ last night.",
          options: [
            "stolen",
            "stole",
            "steal"
          ],
          answer: 0,
          why: "Something was done to the bike. After \"was\" comes the third form: stolen."
        },
        {
          q: "She hasn't ___ to us for a week.",
          options: [
            "speak",
            "spoke",
            "spoken"
          ],
          answer: 2,
          why: "\"Hasn't\" is \"has not\", so use the third form: spoken."
        }
      ]
    },
    {
      name: "Which verbs never change?",
      say: [
        "Some short verbs, most of them ending in *-t*, have *one form for all three*. Never add -ed. The other words in the sentence tell you the time."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Now",
            "Past",
            "After have"
          ],
          rows: [
            [
              "put",
              "I put it here.",
              "I put it here yesterday.",
              "I have put it here."
            ],
            [
              "cut",
              "I cut the cake.",
              "I cut my hand last night.",
              "I have cut my hand."
            ],
            [
              "cost",
              "It costs a lot.",
              "It cost a lot last year.",
              "It has cost a lot."
            ]
          ],
          note: "The same: shut, let, hit, hurt, set, quit, bet. After he, she and it, \"now\" takes -s: it hurts. The past has no -s: it hurt."
        },
        {
          title: "One special verb: read",
          cols: [
            "Form",
            "You write",
            "You say"
          ],
          rows: [
            [
              "Plain",
              "read",
              "reed"
            ],
            [
              "Past, and after have",
              "read",
              "red"
            ]
          ]
        }
      ],
      not: {
        wrong: "I putted the milk in the fridge.",
        right: "I put the milk in the fridge."
      },
      try: [
        {
          q: "My knee ___ a lot yesterday.",
          options: [
            "hurted",
            "hurt",
            "hurts"
          ],
          answer: 1,
          why: "\"Hurt\" never changes, and the past has no -s."
        },
        {
          q: "\"I have read this book.\" How do you say \"read\"?",
          options: [
            "like \"red\"",
            "like \"reed\""
          ],
          answer: 0,
          why: "After \"have\" it is the third form, and that is said \"red\"."
        },
        {
          q: "They ___ the shop at nine last night.",
          options: [
            "shutted",
            "shuts",
            "shut"
          ],
          answer: 2,
          why: "\"Shut\" is the same in all three forms: shut, shut, shut."
        }
      ]
    },
    {
      name: "Which verbs end in -t or -d? sent, slept, said",
      say: [
        "In this big group the past and the third form are the *same*, so you learn only one new word. Many have a short sound: sl*ee*p, sl*e*pt."
      ],
      tables: [
        {
          title: "Learn them in small groups",
          cols: [
            "Plain",
            "Past and third"
          ],
          rows: [
            [
              "send, spend, lend, build",
              "*sent*, *spent*, *lent*, *built*"
            ],
            [
              "sleep, keep, feel, leave, mean",
              "*slept*, *kept*, *felt*, *left*, *meant*"
            ],
            [
              "meet, feed, lead",
              "*met*, *fed*, *led*"
            ],
            [
              "say, pay, hear",
              "*said*, *paid*, *heard*"
            ],
            [
              "have, make",
              "*had*, *made*"
            ],
            [
              "lose",
              "*lost*"
            ]
          ],
          note: "\"Said\" sounds like \"sed\". \"Heard\" sounds like \"hurd\"."
        },
        {
          title: "In a sentence",
          cols: [
            "Past",
            "After have"
          ],
          rows: [
            [
              "I *lost* my ring.",
              "I have *lost* my ring."
            ],
            [
              "He *left* at ten.",
              "He has *left*."
            ]
          ]
        }
      ],
      not: {
        wrong: "I sleeped badly because of the heat.",
        right: "I slept badly because of the heat."
      },
      try: [
        {
          q: "My brother has ___ me his camera.",
          options: [
            "lended",
            "lent",
            "lend"
          ],
          answer: 1,
          why: "\"Lend\" becomes \"lent\", also after \"has\"."
        },
        {
          q: "She ___ the house at seven.",
          options: [
            "left",
            "leaved",
            "leaft"
          ],
          answer: 0,
          why: "\"Leave\" becomes \"left\"."
        },
        {
          q: "We ___ his parents at the wedding.",
          options: [
            "meeted",
            "metted",
            "met"
          ],
          answer: 2,
          why: "\"Meet\" becomes \"met\": the long sound is now short."
        }
      ]
    },
    {
      name: "Which verbs change the middle? bought, told, found",
      say: [
        "In these verbs too, the past and the third form are the *same*. Six very common ones end in *-ought* or *-aught*, and both sound like \"awt\"."
      ],
      tables: [
        {
          cols: [
            "Plain",
            "Past and third"
          ],
          rows: [
            [
              "buy, bring, think, fight",
              "*bought*, *brought*, *thought*, *fought*"
            ],
            [
              "teach, catch",
              "*taught*, *caught*"
            ],
            [
              "tell, sell",
              "*told*, *sold*"
            ],
            [
              "find",
              "*found*"
            ],
            [
              "sit, win, hang",
              "*sat*, *won*, *hung*"
            ],
            [
              "stand, understand",
              "*stood*, *understood*"
            ],
            [
              "hold",
              "*held*"
            ],
            [
              "get",
              "*got* (American third form: gotten)"
            ]
          ],
          note: "Two that people mix up: buy, bought. Bring, brought (with an r)."
        }
      ],
      not: {
        wrong: "She teached us English.",
        right: "She taught us English."
      },
      try: [
        {
          q: "I have ___ some sweets for the children.",
          options: [
            "bringed",
            "brought",
            "brang"
          ],
          answer: 1,
          why: "\"Bring\" becomes \"brought\", with an r, in the past and after \"have\"."
        },
        {
          q: "He ___ his old car last month.",
          options: [
            "sold",
            "selled",
            "solded"
          ],
          answer: 0,
          why: "\"Sell\" changes like \"tell\": sold, told."
        },
        {
          q: "Sorry, I haven't ___ the question.",
          options: [
            "understand",
            "understanded",
            "understood"
          ],
          answer: 2,
          why: "\"Understand\" changes like \"stand\": understood."
        }
      ]
    },
    {
      name: "Which verbs end in -en or -n? taken, written, known",
      say: [
        "Here all three forms are *different*, so this is where most mistakes happen. The past form stands alone. The *-en* or *-n* form needs have or be."
      ],
      tables: [
        {
          title: "-en",
          cols: [
            "Plain",
            "Past",
            "Third"
          ],
          rows: [
            [
              "take, give",
              "*took*, *gave*",
              "*taken*, *given*"
            ],
            [
              "eat, fall",
              "*ate*, *fell*",
              "*eaten*, *fallen*"
            ],
            [
              "write, drive, ride",
              "*wrote*, *drove*, *rode*",
              "*written*, *driven*, *ridden*"
            ],
            [
              "speak, break, steal, choose",
              "*spoke*, *broke*, *stole*, *chose*",
              "*spoken*, *broken*, *stolen*, *chosen*"
            ],
            [
              "forget, hide",
              "*forgot*, *hid*",
              "*forgotten*, *hidden*"
            ]
          ]
        },
        {
          title: "-n",
          cols: [
            "Plain",
            "Past",
            "Third"
          ],
          rows: [
            [
              "see",
              "*saw*",
              "*seen*"
            ],
            [
              "know, grow, throw",
              "*knew*, *grew*, *threw*",
              "*known*, *grown*, *thrown*"
            ],
            [
              "fly, draw",
              "*flew*, *drew*",
              "*flown*, *drawn*"
            ],
            [
              "wear, tear",
              "*wore*, *tore*",
              "*worn*, *torn*"
            ],
            [
              "show",
              "*showed*",
              "*shown*"
            ]
          ]
        }
      ],
      not: {
        wrong: "Have you ate the last mango?",
        right: "Have you eaten the last mango?"
      },
      try: [
        {
          q: "I have ___ this shirt only once.",
          options: [
            "wore",
            "worn",
            "weared"
          ],
          answer: 1,
          why: "After \"have\" comes the third form: wear, wore, worn."
        },
        {
          q: "My uncle ___ me a watch for my birthday.",
          options: [
            "gave",
            "given",
            "gived"
          ],
          answer: 0,
          why: "No helper comes before it, so use the past form: gave."
        },
        {
          q: "Your daughter has ___ so tall!",
          options: [
            "grew",
            "growed",
            "grown"
          ],
          answer: 2,
          why: "After \"has\" comes the third form: grow, grew, grown."
        }
      ]
    },
    {
      name: "What about sang, sung and came, come?",
      say: [
        "Two small groups to learn by ear. In one, the vowel goes *i, a, u*. In the other, the third form *goes back* to the plain form."
      ],
      tables: [
        {
          title: "i, a, u",
          cols: [
            "Plain",
            "Past",
            "Third"
          ],
          rows: [
            [
              "sing, ring",
              "*sang*, *rang*",
              "*sung*, *rung*"
            ],
            [
              "drink, sink",
              "*drank*, *sank*",
              "*drunk*, *sunk*"
            ],
            [
              "begin, swim",
              "*began*, *swam*",
              "*begun*, *swum*"
            ]
          ]
        },
        {
          title: "Back to the start",
          cols: [
            "Plain",
            "Past",
            "Third"
          ],
          rows: [
            [
              "come",
              "*came*",
              "come"
            ],
            [
              "become",
              "*became*",
              "become"
            ],
            [
              "run",
              "*ran*",
              "run"
            ]
          ],
          note: "So: \"He came.\" But: \"He has come.\""
        }
      ],
      not: {
        wrong: "Papa has came home.",
        right: "Papa has come home."
      },
      try: [
        {
          q: "The phone has ___ five times.",
          options: [
            "rang",
            "rung",
            "ring"
          ],
          answer: 1,
          why: "After \"has\" comes the third form, with u: rung."
        },
        {
          q: "The dog has ___ away again!",
          options: [
            "run",
            "ran",
            "runned"
          ],
          answer: 0,
          why: "\"Run\" goes back to its plain form after \"has\"."
        },
        {
          q: "We ___ in the river yesterday.",
          options: [
            "swum",
            "swimmed",
            "swam"
          ],
          answer: 2,
          why: "No helper comes before it, so use the past form, with a: swam."
        }
      ]
    },
    {
      name: "He has gone, or he has been?",
      say: [
        "\"Go\" has two third forms in daily speech. *Gone to* means the person went, and is *still away*. *Been to* means the person went and *came back*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What it means"
          ],
          rows: [
            [
              "Papa'*s gone to* the bank.",
              "He is there now, or on his way."
            ],
            [
              "Papa'*s been to* the bank.",
              "He went, and he is back."
            ],
            [
              "Have you ever *been to* Nepal?",
              "At any time in your life."
            ],
            [
              "We'*ve been to* that shop twice.",
              "Two visits. We are not there now."
            ]
          ]
        }
      ],
      not: {
        wrong: "She has been to the shop. She will be back soon.",
        right: "She has gone to the shop. She will be back soon."
      },
      to: [
        "have-done"
      ],
      try: [
        {
          q: "\"Is Meera at home?\" \"No, she's ___ to the market.\"",
          options: [
            "been",
            "gone",
            "went"
          ],
          answer: 1,
          why: "She is still out, so use \"gone\"."
        },
        {
          q: "I love Kerala. I have ___ there four times.",
          options: [
            "been",
            "gone",
            "went"
          ],
          answer: 0,
          why: "Four visits, and you came back each time: been."
        },
        {
          q: "\"The Khans have been to Dubai.\" Where are they now?",
          options: [
            "In Dubai",
            "Back from Dubai"
          ],
          answer: 1,
          why: "\"Been to\" means that the visit is over."
        }
      ]
    },
    {
      name: "Which verbs look alike?",
      say: [
        "A few verbs are easy to mix up, because the past form of one looks like another verb. Learn each pair together, in a sentence."
      ],
      tables: [
        {
          cols: [
            "Verb",
            "Three forms",
            "Example"
          ],
          rows: [
            [
              "fall",
              "fall, *fell*, *fallen*",
              "He *fell* off his bike."
            ],
            [
              "feel",
              "feel, *felt*, *felt*",
              "I *felt* cold."
            ],
            [
              "lead",
              "lead, *led*, *led*",
              "She *led* us to the exit."
            ],
            [
              "lose (not find)",
              "lose, *lost*, *lost*",
              "I *lost* my way."
            ],
            [
              "choose (pick)",
              "choose, *chose*, *chosen*",
              "He *chose* the blue one."
            ],
            [
              "rise (go up)",
              "rise, *rose*, *risen*",
              "The price *rose*."
            ],
            [
              "raise (lift it)",
              "raise, *raised*, *raised*",
              "She *raised* her hand."
            ]
          ],
          note: "\"Loose\" with two o's is not a verb here: it means \"not tight\". \"Led\" sounds like \"red\"."
        }
      ],
      not: {
        wrong: "My son felt from the swing.",
        right: "My son fell from the swing."
      },
      try: [
        {
          q: "The guide ___ us through the forest.",
          options: [
            "lead",
            "led",
            "leaded"
          ],
          answer: 1,
          why: "The past of \"lead\" is spelt \"led\"."
        },
        {
          q: "Be careful, or you will ___ your keys.",
          options: [
            "lose",
            "loose",
            "lost"
          ],
          answer: 0,
          why: "\"Lose\" has one o. \"Loose\" means not tight."
        },
        {
          q: "The sun has already ___.",
          options: [
            "raised",
            "rose",
            "risen"
          ],
          answer: 2,
          why: "The sun goes up by itself: rise, rose, risen. After \"has\", use the third form."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I've lost my glasses again.",
        "Who ate the last biscuit?",
        "I've put the rice on.",
        "He fell asleep on the sofa."
      ]
    },
    {
      name: "Shops and money",
      ex: [
        "I paid by card.",
        "It cost too much.",
        "I've chosen this one.",
        "They sold me the wrong size."
      ]
    },
    {
      name: "Out and about",
      ex: [
        "Have you ever been to Goa?",
        "We took the wrong bus.",
        "I left my bag in the taxi.",
        "The train has gone."
      ]
    },
    {
      name: "At work",
      ex: [
        "I sent it this morning.",
        "I haven't read it yet.",
        "She led the last project.",
        "It's already done."
      ]
    }
  ],
  talk: {
    title: "A short talk: the lost wallet",
    lines: [
      [
        "Asha",
        "You look worried. What *happened*?"
      ],
      [
        "Farhan",
        "I'*ve lost* my wallet. I think I *left* it in the taxi."
      ],
      [
        "Asha",
        "Oh no! *Have* you *rung* the driver?"
      ],
      [
        "Farhan",
        "Yes. He *said* he *hadn't found* anything."
      ],
      [
        "Asha",
        "Think. What *did* you *do* after you *got* home?"
      ],
      [
        "Farhan",
        "I *drank* some water, *fed* the cat and *put* my bag... Wait."
      ],
      [
        "Asha",
        "*Have* you *found* it?"
      ],
      [
        "Farhan",
        "It's in the fridge. I *must have put* it there with the milk!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Saying what you did: a stand-up, a report, a CV",
        r: "The second form, alone, with no helper before it.",
        ex: [
          "I sent the build and wrote the release notes.",
          "I led a team of five from 2021 to 2023.",
          "We found the cause and built a fix."
        ]
      },
      {
        name: "After have, has or had",
        r: "The third form: your news, your experience, or the earlier of two past events.",
        ex: [
          "I have seen the logs.",
          "We have chosen a vendor.",
          "She had gone home before the call."
        ]
      },
      {
        name: "Saying what was done to a thing",
        r: "The third form after is, are, was, were or been.",
        ex: [
          "The report was written by Meera.",
          "The vendor has been paid.",
          "The server was shut down at midnight."
        ]
      },
      {
        name: "Asking, or saying no, about the past",
        r: "After \"did\" and \"didn't\" the verb goes back to the plain form.",
        ex: [
          "Did you see my email?",
          "I didn't know about the change."
        ]
      },
      {
        name: "Describing a thing: a known issue",
        r: "The third form also works as a describing word before a noun.",
        ex: [
          "a known issue",
          "a broken build",
          "a hidden field",
          "a built-in function"
        ]
      }
    ],
    no: [
      {
        name: "A regular verb: add -ed for both forms",
        ex: "We tested the fix. We have tested the fix.",
        t: "past"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      small: "has, did, was",
      neg: "not",
      verb: "take, took, taken",
      what: "the thing"
    },
    frames: [
      {
        tab: "took",
        blocks: [
          [
            "who",
            "Meera"
          ],
          [
            "verb",
            "took"
          ],
          [
            "what",
            "the laptop"
          ]
        ],
        end: ".",
        say: "Meera took the laptop.",
        note: "The second form stands alone and tells the past. No helper before it."
      },
      {
        tab: "has taken",
        blocks: [
          [
            "who",
            "Meera"
          ],
          [
            "small",
            "has"
          ],
          [
            "verb",
            "taken"
          ],
          [
            "what",
            "the laptop"
          ]
        ],
        end: ".",
        say: "Meera has taken the laptop.",
        note: "After has, have or had comes the third form. Many say \"has took\"."
      },
      {
        tab: "Did...?",
        blocks: [
          [
            "small",
            "did"
          ],
          [
            "who",
            "Meera"
          ],
          [
            "verb",
            "take"
          ],
          [
            "what",
            "the laptop"
          ]
        ],
        end: "?",
        say: "Did Meera take the laptop?",
        note: "\"did\" already holds the past, so the verb goes back to the plain form. Not \"Did Meera took\"."
      },
      {
        tab: "didn't",
        blocks: [
          [
            "who",
            "Meera"
          ],
          [
            "small",
            "did"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "take"
          ],
          [
            "what",
            "the laptop"
          ]
        ],
        end: ".",
        say: "Meera didn't take the laptop.",
        note: "The same after \"didn't\": the plain verb. Not \"didn't took\"."
      },
      {
        tab: "was taken",
        blocks: [
          [
            "what",
            "the laptop"
          ],
          [
            "small",
            "was"
          ],
          [
            "verb",
            "taken"
          ]
        ],
        end: ".",
        say: "The laptop was taken.",
        note: "After was, were, is or been, the third form says what was done to the thing."
      }
    ]
  },
  form: [
    [
      "regular, to compare",
      "work / worked / worked, deploy / deployed / deployed",
      "I deployed it. I have deployed it."
    ],
    [
      "all three the same",
      "put, set, reset, shut, cut, split, cast, hit, quit, cost, hurt, let; input, output, broadcast; read (forms two and three are said \"red\")",
      "I reset the password and put the link in the ticket."
    ],
    [
      "two and three the same: -d becomes -t",
      "send / sent, spend / spent, build / built, lend / lent",
      "We built it in two weeks and sent it on Friday."
    ],
    [
      "two and three the same: long \"ee\" becomes short \"e\"",
      "lead / led, feed / fed, meet / met, keep / kept, leave / left, feel / felt, sleep / slept, mean / meant, deal / dealt",
      "She led the team and kept the notes."
    ],
    [
      "two and three the same: -ought, -aught",
      "buy / bought, bring / brought, think / thought, teach / taught, catch / caught",
      "He bought a laptop and brought it to the office."
    ],
    [
      "two and three the same: the rest",
      "have / had, make / made, say / said, pay / paid, hear / heard, tell / told, sell / sold, find / found, hold / held, get / got, lose / lost, win / won, sit / sat, stand / stood, understand / understood, hang / hung, stick / stuck",
      "I heard the news and told the team."
    ],
    [
      "all different: the third ends in -en",
      "take / took / taken, give / gave / given, write / wrote / written, choose / chose / chosen, speak / spoke / spoken, break / broke / broken, forget / forgot / forgotten, hide / hid / hidden, drive / drove / driven, fall / fell / fallen, eat / ate / eaten, see / saw / seen",
      "I wrote the tests. I have written the tests."
    ],
    [
      "all different: -ew, then -own",
      "know / knew / known, grow / grew / grown, throw / threw / thrown, fly / flew / flown, draw / drew / drawn",
      "The team grew fast. It has grown to forty people."
    ],
    [
      "regular past, third form in -n",
      "show / showed / shown, prove / proved / proved or proven",
      "I showed him the demo. I have shown him the demo."
    ],
    [
      "the third goes back to the first",
      "come / came / come, become / became / become, run / ran / run",
      "The job ran at two. It has run twice today."
    ],
    [
      "i, a, u",
      "begin / began / begun, ring / rang / rung, drink / drank / drunk, sing / sang / sung, sink / sank / sunk",
      "The call began at ten. It has already begun."
    ],
    [
      "three on their own",
      "go / went / gone, do / did / done, be / was, were / been",
      "I did the review. I have done the review."
    ],
    [
      "a prefix on a verb you know",
      "rewrite / rewrote / rewritten, override / overrode / overridden, undo / undid / undone, rebuild / rebuilt, rerun / reran / rerun, resend / resent",
      "The script has overwritten my changes."
    ]
  ],
  rules: [
    {
      r: "A verb with a small part added at the front changes like the verb inside it: understand, understood; oversleep, overslept; rewrite, rewrote, rewritten.",
      ex: [
        "I overslept and missed the train.",
        "She misunderstood me.",
        "He has rewritten the whole letter."
      ],
      more: true
    },
    {
      r: "The third form also works as a describing word before a thing.",
      ex: [
        "a broken chair",
        "a boiled egg",
        "a stolen car",
        "a hidden camera"
      ],
      more: true
    },
    {
      r: "British English often has learnt, spelt, burnt and dreamt. American English has learned, spelled, burned and dreamed. Americans also say \"gotten\". All are correct.",
      ex: [
        "I have learnt a lot from her. (British)",
        "I have learned a lot from her. (American)",
        "It has gotten colder. (American)"
      ],
      more: true
    },
    {
      r: "\"Broadcast\" and \"forecast\" are safest with no change in all three forms. You will also see \"broadcasted\" and \"forecasted\" in some dictionaries.",
      ex: [
        "The match was broadcast live.",
        "They forecast rain for last weekend, but it was sunny."
      ],
      more: true
    },
    {
      r: "\"Lie\" and \"lay\" mix up even native speakers. You lie down: lie, lay, lain. You lay a thing down: lay, laid, laid. \"Lie\" for a false thing is regular: lied.",
      ex: [
        "I lay in bed until ten yesterday.",
        "She laid the baby on the bed.",
        "He lied about his age."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "After p, k, f, s, sh, ch and x, the ending -ed is only a \"t\" sound. It adds no beat: \"worked\" is one beat, not \"work-ed\".",
      ex: [
        "worked (WURKT)",
        "fixed (FIKST)",
        "asked (AHSKT)",
        "stopped (STOPT)"
      ]
    },
    {
      r: "After a vowel sound, or after b, g, l, m, n, v, z and j, the ending -ed is only a \"d\" sound. Again it adds no beat.",
      ex: [
        "deployed (di-PLOYD)",
        "merged (MURJD)",
        "called (KAWLD)",
        "debugged (dee-BUGD)"
      ]
    },
    {
      r: "Only after t or d does -ed become a beat of its own: \"id\".",
      ex: [
        "tested (TES-tid)",
        "added (AD-id)",
        "updated (up-DAY-tid)",
        "started (STAH-tid)"
      ]
    },
    {
      r: "\"read\" is spelt the same in all three forms. Only the sound changes: \"reed\" for now, \"red\" for the past and after have.",
      ex: [
        "I read the logs every morning. (REED)",
        "I read your email last night. (RED)",
        "Have you read the design document? (RED)"
      ]
    },
    {
      r: "Finish the last sound of \"sent\", \"spent\" and \"built\". That t is the only thing that tells the listener it is the past.",
      ex: [
        "I send it every Friday. I sent it last Friday.",
        "We build it every night. We built it last night. (BILT)"
      ]
    },
    {
      r: "Some forms are not said the way they are spelt.",
      ex: [
        "said (SED), paid (PAYD)",
        "heard (HURD), meant (MENT)",
        "bought (BAWT), brought (BRAWT), taught (TAWT), caught (KAWT)",
        "chose (CHOHZ), chosen (CHOH-zuhn), written (RIT-uhn)"
      ]
    }
  ],
  traps: [
    {
      wrong: "I didn't knew your address.",
      right: "I didn't know your address.",
      note: "After \"didn't\" the verb is plain. The past is in \"did\" already. (Step 2)"
    },
    {
      wrong: "He has came late again.",
      right: "He has come late again.",
      note: "\"Come\" goes back to its plain form after \"has\". (Step 7)"
    },
    {
      wrong: "I seen him at the bus stop.",
      right: "I saw him at the bus stop.",
      note: "\"Seen\" needs \"have\" or \"be\" before it. Alone, say \"saw\". (Step 1)"
    },
    {
      wrong: "She cutted the cake.",
      right: "She cut the cake.",
      note: "\"Cut\" is the same in all three forms. (Step 3)"
    },
    {
      wrong: "I have wrote my name on it.",
      right: "I have written my name on it.",
      note: "After \"have\" comes the third form: written. (Step 6)"
    },
    {
      wrong: "We buyed two tickets.",
      right: "We bought two tickets.",
      note: "\"Buy\" takes no -ed: buy, bought, bought. (Step 5)"
    },
    {
      wrong: "I payed in cash.",
      right: "I paid in cash.",
      note: "\"Paid\" is spelt like \"said\". (Step 4)"
    },
    {
      wrong: "The train has went.",
      right: "The train has gone.",
      note: "After \"has\" comes the third form: gone. (Step 1)"
    },
    {
      wrong: "Anita lead the project last year.",
      right: "Anita led the project last year.",
      note: "The past of \"lead\" is spelt \"led\". It is not like \"read\". (Step 9)"
    }
  ],
  practice: [
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "We ___ the plumber last Monday. (pay)",
      answers: [
        "paid"
      ],
      why: "\"Last Monday\" is past, so the past form. For \"pay\" it is \"paid\", never \"payed\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "Have you ___ to your grandmother this month?",
      options: [
        "wrote",
        "written",
        "write"
      ],
      answer: 1,
      why: "After \"have\" comes the third form: write, wrote, written."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "My aunt ___ me to swim when I was six. (teach)",
      answers: [
        "taught"
      ],
      why: "\"Teach\" takes no -ed. Its past and third forms are both \"taught\"."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I seen Kavita at the metro station yesterday.",
      answers: [
        "I saw Kavita at the metro station yesterday.",
        "Yesterday I saw Kavita at the metro station."
      ],
      why: "\"seen\" cannot stand alone. For the past, with no helper, the form is \"saw\".",
      step: 1
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "The wedding ___ us ten lakh rupees last year.",
      options: [
        "costed",
        "cost",
        "costs"
      ],
      answer: 1,
      why: "\"Cost\" is the same in all three forms. \"Last year\" is past, so there is no -s."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "Arjun has went to the market.",
      answers: [
        "Arjun has gone to the market.",
        "Arjun went to the market.",
        "Arjun has been to the market."
      ],
      why: "After \"has\" comes the third form: go, went, gone. Without \"has\", the past form \"went\" stands alone."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "who",
        "has",
        "taken",
        "my",
        "charger"
      ],
      end: "?",
      answers: [
        "Who has taken my charger?"
      ],
      why: "\"Who\" comes first, then \"has\", then the third form: taken.",
      step: 6
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "This song was ___ by a poet in Kochi. (write)",
      answers: [
        "written"
      ],
      why: "After \"was\", for what was done to a thing, comes the third form: written."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "The",
        "film",
        "has",
        "just",
        "in",
        "hall",
        "four."
      ],
      gap: 4,
      word: "begun",
      options: [
        "begun",
        "began",
        "begin"
      ],
      why: "After \"has\" comes the third form: begin, began, begun."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Did you took your medicine before you went out?",
      answers: [
        "Did you take your medicine before you went out?"
      ],
      why: "After \"did\" the verb is plain: take. \"Went\" is right, because it stands alone for the past."
    },
    {
      t: "choose",
      stage: 3,
      step: 9,
      q: "Rohan ___ our cricket team last year, and he has ___ it well.",
      options: [
        "lead / lead",
        "led / lead",
        "led / led",
        "leaded / led"
      ],
      answer: 2,
      why: "The three forms are lead, led, led. The past form and the form after \"has\" are both spelt \"led\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "The tap has ran all night, but nobody seen it.",
      answers: [
        "The tap has run all night, but nobody saw it.",
        "The tap has run all night, but nobody has seen it.",
        "The tap ran all night, but nobody saw it.",
        "The tap ran all night, but nobody has seen it."
      ],
      why: "After \"has\" it is \"run\", not \"ran\". \"Seen\" cannot stand alone: say \"saw\", or \"has seen\"."
    },
    {
      t: "match",
      stage: 1,
      step: 2,
      left: [
        "after have, has or had",
        "alone, for the past",
        "after did, to, will or can",
        "after am, is or are, for right now"
      ],
      right: [
        "eaten",
        "ate",
        "eat",
        "eating"
      ],
      why: "Each helper calls for one form. Look at the word before the verb, and it tells you which form to use."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "Rohan says: \"I read your letter last night.\" How does he say \"read\"?",
      options: [
        "like \"red\"",
        "like \"reed\"",
        "like \"ride\""
      ],
      answer: 0,
      why: "\"Read\" keeps its spelling, but the past and the third form are said \"red\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"She ate.\" and \"She has eaten.\" Which one can take \"at two o'clock\"?",
      options: [
        "She ate",
        "She has eaten",
        "Both of them can"
      ],
      answer: 0,
      why: "The past form tells of a finished time, so it can take \"at two o'clock\". \"Has eaten\" is about now."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "Which verb is the same in all three forms?",
      options: [
        "send",
        "shut",
        "choose"
      ],
      answer: 1,
      why: "Shut, shut, shut: nothing changes. The others change: send, sent, sent; choose, chose, chosen."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "I ___ my glasses on this table an hour ago, and now I can't find them. (put)",
      answers: [
        "put"
      ],
      why: "\"Put\" is the same in all three forms, and it never takes -ed."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "We ___ three days in Ooty last month. (spend)",
      answers: [
        "spent"
      ],
      why: "Spend, spent, spent: the d becomes a t, as in send, sent and lend, lent."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "My sister has ___ a red sari for the wedding. (choose)",
      answers: [
        "chosen"
      ],
      why: "After \"has\" comes the third form: choose, chose, chosen."
    },
    {
      t: "fill",
      stage: 2,
      q: "The final match was ___ on every channel last night. (broadcast)",
      answers: [
        "broadcast",
        "broadcasted"
      ],
      why: "\"Broadcast\" is the standard form for all three. Some dictionaries list \"broadcasted\" too, but many editors change it."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Last night I ___ the baby at two and again at five. (feed)",
      answers: [
        "fed"
      ],
      why: "Feed, fed, fed: the long sound becomes short, as in meet, met."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My uncle builded a small house and lended us one room.",
      answers: [
        "My uncle built a small house and lent us one room.",
        "My uncle has built a small house and lent us one room."
      ],
      why: "Build, built and lend, lent. These verbs never take -ed."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "She hanged the clothes outside and shutted the door.",
      answers: [
        "She hung the clothes outside and shut the door."
      ],
      why: "Clothes and pictures take hang, hung, hung. \"Shut\" is the same in all three forms."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "the",
        "window",
        "was",
        "broken",
        "during",
        "the",
        "storm"
      ],
      answers: [
        "The window was broken during the storm."
      ],
      also: [
        "During the storm the window was broken."
      ],
      why: "After \"was\", for what was done to a thing, comes the third form: broken."
    },
    {
      t: "dictate",
      stage: 3,
      step: 4,
      say: "I sent the letter and spent an hour at the bank.",
      why: "The final t of \"sent\" and \"spent\" is short. It is the only sign that this is the past, not \"send\" and \"spend\"."
    },
    {
      t: "dictate",
      stage: 3,
      step: 9,
      say: "She fell, but she got up and led us home.",
      why: "\"Fell\" is the past of \"fall\", and \"led\" is the past of \"lead\". Each is one short beat."
    },
    {
      t: "build",
      stage: 3,
      step: 6,
      start: "I wrote the letter.",
      why: "When \"have\" comes in, each verb moves to its third form: written, given.",
      steps: [
        {
          add: "have",
          answers: [
            "I have written the letter."
          ],
          bad: [
            "I have wrote the letter.",
            "I have writed the letter."
          ]
        },
        {
          add: "and given it",
          answers: [
            "I have written the letter and given it."
          ],
          bad: [
            "I have wrote the letter and given it."
          ]
        },
        {
          add: "to Asha",
          answers: [
            "I have written the letter and given it to Asha."
          ],
          bad: [
            "I have written the letter and gave it to Asha.",
            "I have wrote the letter and given it to Asha."
          ]
        }
      ]
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Your CV, about your last job, from 2021 to 2023. Rewrite the line with the right past forms.",
      plain: "I lead a team of five, builded the payment service and choosed Kafka for it.",
      answers: [
        "I led a team of five, built the payment service and chose Kafka for it.",
        "Led a team of five, built the payment service and chose Kafka for it.",
        "I led a team of five, built the payment service, and chose Kafka for it.",
        "I led a team of five. I built the payment service and chose Kafka for it."
      ],
      need: [
        {
          label: "lead, led: \"led a team\"",
          any: [
            "led"
          ]
        },
        {
          label: "build, built: \"built the payment service\"",
          any: [
            "built"
          ]
        },
        {
          label: "choose, chose: \"chose Kafka\"",
          any: [
            "chose",
            "selected",
            "picked"
          ]
        }
      ],
      avoid: [
        {
          label: "No -ed on these verbs: not \"builded\", \"choosed\" or \"leaded\"",
          any: [
            "builded",
            "choosed",
            "leaded",
            "buildt",
            "choosen"
          ]
        },
        {
          label: "The past of \"lead\" is spelt \"led\"",
          any: [
            "i lead",
            "lead a team"
          ]
        },
        {
          label: "The past alone is \"chose\". \"chosen\" needs have or was",
          any: [
            "and chosen",
            "i chosen",
            "choose kafka"
          ]
        }
      ],
      bad: [
        "I lead a team of five, built the payment service and chose Kafka for it.",
        "I led a team of five, builded the payment service and chose Kafka for it.",
        "I led a team of five, built the payment service and choosed Kafka for it."
      ],
      why: "A job that is over takes the second form of each verb, with no helper: led, built, chose. On a CV these three are read first.",
      step: 9
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "I have spoke to the doctor, and he gived me some tablets.",
      answers: [
        "I have spoken to the doctor, and he gave me some tablets.",
        "I spoke to the doctor, and he gave me some tablets.",
        "I have spoken to the doctor, and he has given me some tablets."
      ],
      why: "After \"have\": spoken, the third form. Alone, for the past: gave, never \"gived\"."
    },
    {
      t: "say",
      stage: 3,
      text: "cooked, washed, stopped. called, opened, played. wanted, needed, waited."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I ___ your keys under the sofa this morning. (find)",
      answers: [
        "found"
      ],
      why: "\"Find\" takes no -ed. Its past form is \"found\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I thinked you catched the early bus.",
      answers: [
        "I thought you caught the early bus.",
        "I thought you had caught the early bus.",
        "I thought you would catch the early bus."
      ],
      why: "Think, thought and catch, caught. Both sound like \"awt\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Who has drank my juice?",
      answers: [
        "Who has drunk my juice?",
        "Who drank my juice?"
      ],
      why: "After \"has\" comes the third form, with u: drunk. Alone, say \"drank\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Their son has ___ a famous singer. (become)",
      answers: [
        "become"
      ],
      why: "\"Become\" goes back to its plain form after \"has\", like \"come\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Papa didn't ___ us about the accident. (tell)",
      answers: [
        "tell"
      ],
      why: "After \"didn't\" the verb is plain: tell, not told."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"Papa has gone to the bank.\" Where is he?",
      options: [
        "At home, back from the bank",
        "At the bank, or on his way",
        "We cannot tell"
      ],
      answer: 1,
      why: "\"Gone to\" means that he went and is still away."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "My brother is back home now. He has ___ to Agra for a wedding. (gone or been?)",
      answers: [
        "been"
      ],
      why: "He went and came back, so use \"been\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "\"Where is Meera?\" \"She has ___ to the shop. She will be back soon.\" (gone or been?)",
      answers: [
        "gone"
      ],
      why: "She is still away, so use \"gone\"."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "I",
        "have",
        "never",
        "been",
        "to",
        "Shimla"
      ],
      answers: [
        "I have never been to Shimla."
      ],
      why: "\"Never\" goes after \"have\", and \"been to\" is for visits in your life."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "The baby felt off the bed last night.",
      answers: [
        "The baby fell off the bed last night.",
        "Last night the baby fell off the bed."
      ],
      why: "\"Fell\" is the past of \"fall\". \"Felt\" is the past of \"feel\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "The price of milk has ___ again.",
      options: [
        "raised",
        "risen",
        "rose"
      ],
      answer: 1,
      why: "A price goes up by itself: rise, rose, risen. After \"has\", use the third form."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write six sentences about a day out or a journey. Use eight or more verbs that take no -ed, such as went, took, saw, ate, bought, left, got, came.",
      min: 6,
      checklist: [
        "Eight or more past forms, each with no helper before it",
        "After \"have\", \"had\" or \"was\", the third form",
        "After \"didn't\", the plain verb"
      ],
      model: "Last month we went to Jaipur by train. We left home at five, and the children slept all the way. In the morning we saw the fort, and my wife took a hundred photos. We ate at a small place near the market, and I bought a pair of shoes. They cost very little, but I lost one of them on the way back! I have never told my mother about it."
    },
    {
      kind: "write",
      ask: "Write five lines for your CV about your present job or your last one. Start each line with a past form: Led, Built, Wrote, Ran, Set up, Chose, Drove, Took.",
      min: 5,
      checklist: [
        "Each line starts with a second form, with no \"I\" and no helper",
        "\"Led\", not \"Lead\", for the past",
        "A number in two or more lines"
      ],
      model: "Led a team of five engineers on the payments platform. Built a retry service that cut failed payments by 30 per cent. Wrote the test plan and ran load tests for three releases. Set up nightly builds and brought the build time down from forty minutes to twelve. Chose and introduced a new monitoring tool, and took the team through the migration."
    }
  ],
  probe: [
    6,
    10,
    12
  ],
  see: [
    "l:irregular-verbs",
    "l:endings-s-ed",
    "t:past",
    "t:have-done",
    "t:passive",
    "u:sn-ending-ed",
    "u:wr-profile"
  ],
  advPractice: [
    20,
    30
  ]
};
