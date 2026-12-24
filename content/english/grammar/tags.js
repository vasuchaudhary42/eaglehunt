// Grammar topic "tags". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "tags",
  name: "Question tags and short answers",
  title: "isn't it?, right?, Yes, I do, so do I, I think so",
  level: "core",
  needs: [
    "ask",
    "not"
  ],
  hook: "A tag repeats the helper word with the opposite sign: \"You're tired, aren't you?\" Not sure of the tag? \"right?\" is always safe.",
  use: "To check something you think you know, to answer yes or no in a few words, and to say \"the same for me\".",
  glance: {
    cols: [
      "You want to",
      "Say"
    ],
    rows: [
      [
        "Check a fact",
        "It's cold, *isn't it*?"
      ],
      [
        "Check a fact with not",
        "It isn't far, *is it*?"
      ],
      [
        "Check, with no helper word",
        "She sings, *doesn't she*?"
      ],
      [
        "Check, any sentence",
        "We turn left, *right*?"
      ],
      [
        "Answer",
        "Yes, *it is*. No, *it isn't*."
      ],
      [
        "Agree with a yes sentence",
        "*So do I.* / *Me too.*"
      ],
      [
        "Agree with a no sentence",
        "*Neither do I.* / *Me neither.*"
      ],
      [
        "Give a short opinion",
        "*I think so.* / *I don't think so.*"
      ]
    ]
  },
  steps: [
    {
      name: "When do I add a short question at the end?",
      say: [
        "Add it when you *think you know*, and you want the other person to say yes. It turns a fact into a friendly check. If you do not know at all, ask a normal question."
      ],
      tables: [
        {
          cols: [
            "How sure are you?",
            "Say"
          ],
          rows: [
            [
              "You don't know",
              "*Is* the shop open?"
            ],
            [
              "You think it is open",
              "The shop's open, *isn't it*?"
            ],
            [
              "You fear it is not open",
              "The shop isn't open, *is it*?"
            ],
            [
              "You know, and want to start a chat",
              "Lovely weather, *isn't it*?"
            ]
          ],
          note: "If you really ask, let your voice go up at the end. If you are sure and only want a \"yes\", let it go down."
        }
      ],
      tip: "The first half is a fact, so keep the normal order: \"You're Ritu\", not \"Are you Ritu\". Then a comma, and the short question.",
      to: [
        "ask"
      ],
      try: [
        {
          q: "You meet someone at a party. You are almost sure he is Amit. Say:",
          options: [
            "You're Amit, aren't you?",
            "Who is Amit?"
          ],
          answer: 0,
          why: "You think you know, so say the fact and add the short question."
        },
        {
          q: "You have no idea if the bank opens on Saturdays. Say:",
          options: [
            "The bank opens on Saturdays, doesn't it?",
            "Does the bank open on Saturdays?"
          ],
          answer: 1,
          why: "With no idea of the answer, ask a normal question. The short question at the end says \"I think so\"."
        },
        {
          q: "\"The food was good, wasn't it?\" What does the speaker think?",
          options: [
            "The food was bad.",
            "They did not eat.",
            "The food was good."
          ],
          answer: 2,
          why: "The fact comes first: the food was good. The short question only asks you to agree."
        }
      ]
    },
    {
      name: "How do I make it? isn't he, aren't you",
      say: [
        "Find the helper word: is, are, was, have, can, will. Repeat it at the end *with n't*, and then add *I, you, he, she, it, we* or *they*. Never use the name again."
      ],
      tables: [
        {
          cols: [
            "Helper",
            "The fact",
            "The tag"
          ],
          rows: [
            [
              "is",
              "Your brother *is* a pilot,",
              "*isn't* he?"
            ],
            [
              "are",
              "You'*re* from Kerala,",
              "*aren't* you?"
            ],
            [
              "was",
              "Neha *was* at school with you,",
              "*wasn't* she?"
            ],
            [
              "were",
              "The roads *were* empty,",
              "*weren't* they?"
            ],
            [
              "have + done",
              "We'*ve* met before,",
              "*haven't* we?"
            ],
            [
              "has + done",
              "The rain *has* stopped,",
              "*hasn't* it?"
            ],
            [
              "can",
              "You *can* drive,",
              "*can't* you?"
            ],
            [
              "will",
              "They'*ll* wait for us,",
              "*won't* they?"
            ]
          ],
          note: "The short 's can be is or has: \"She's left\" is \"She has left\"."
        }
      ],
      not: {
        wrong: "Neha is a nurse, isn't Neha?",
        right: "Neha is a nurse, isn't she?"
      },
      try: [
        {
          q: "Your parents are coming tomorrow, ___?",
          options: [
            "aren't they",
            "isn't it",
            "don't they"
          ],
          answer: 0,
          why: "The helper is \"are\", and \"your parents\" becomes \"they\"."
        },
        {
          q: "You've locked the door, ___?",
          options: [
            "don't you",
            "aren't you",
            "haven't you"
          ],
          answer: 2,
          why: "\"You've locked\" is \"you have locked\", so repeat \"have\"."
        },
        {
          q: "Your son can swim, ___?",
          options: [
            "doesn't he",
            "can't he",
            "can't your son"
          ],
          answer: 1,
          why: "Repeat \"can\" with n't, and use \"he\", not the noun."
        }
      ]
    },
    {
      name: "What if there is no is, are or can?",
      say: [
        "If the fact has only a plain verb, there is nothing to repeat. So use *don't*, *doesn't* or *didn't*, just as you would in a question."
      ],
      tables: [
        {
          cols: [
            "The fact",
            "The tag",
            "Why"
          ],
          rows: [
            [
              "You *live* near here,",
              "*don't* you?",
              "you: do"
            ],
            [
              "Your mother *speaks* Marathi,",
              "*doesn't* she?",
              "she: does"
            ],
            [
              "This bus *stops* at the mall,",
              "*doesn't* it?",
              "it: does"
            ],
            [
              "They *moved* last year,",
              "*didn't* they?",
              "past: did"
            ],
            [
              "You *have* a dog,",
              "*don't* you?",
              "have = own: do"
            ]
          ],
          note: "But with \"got\", repeat \"have\": You've got a dog, haven't you?"
        }
      ],
      not: {
        wrong: "You like fish, isn't it?",
        right: "You like fish, don't you?"
      },
      try: [
        {
          q: "He plays the guitar, ___?",
          options: [
            "isn't he",
            "doesn't he",
            "don't he"
          ],
          answer: 1,
          why: "\"Plays\" is a plain verb with \"he\", so use \"doesn't he\"."
        },
        {
          q: "We paid the bill, ___?",
          options: [
            "didn't we",
            "haven't we",
            "don't we"
          ],
          answer: 0,
          why: "\"Paid\" is past with no helper, so use \"didn't\"."
        },
        {
          q: "Your cousins have two cats, ___?",
          options: [
            "haven't they got",
            "aren't they",
            "don't they"
          ],
          answer: 2,
          why: "\"Have\" means they own the cats, so it is a plain verb: don't they."
        }
      ]
    },
    {
      name: "What if the sentence already has not?",
      say: [
        "Then the tag has *no* \"not\". The rule is: one half with \"not\", one half without. *Never*, *nobody* and *nothing* count as \"not\" too. After nobody or everyone, say \"they\"."
      ],
      tables: [
        {
          cols: [
            "The fact",
            "The tag"
          ],
          rows: [
            [
              "You *aren't* angry,",
              "*are* you?"
            ],
            [
              "He *doesn't* eat meat,",
              "*does* he?"
            ],
            [
              "They *haven't* arrived,",
              "*have* they?"
            ],
            [
              "You *can't* see it,",
              "*can* you?"
            ],
            [
              "She *never* calls,",
              "*does* she?"
            ],
            [
              "*Nobody* saw us,",
              "*did* they?"
            ]
          ]
        }
      ],
      not: {
        wrong: "It isn't far, isn't it?",
        right: "It isn't far, is it?"
      },
      try: [
        {
          q: "You didn't tell him, ___?",
          options: [
            "did you",
            "didn't you"
          ],
          answer: 0,
          why: "The fact has \"not\", so the tag has none: did you."
        },
        {
          q: "He never drinks, ___?",
          options: [
            "doesn't he",
            "is he",
            "does he"
          ],
          answer: 2,
          why: "\"Never\" counts as \"not\", and \"drinks\" is a plain verb: does he."
        },
        {
          q: "She won't be late, ___?",
          options: [
            "won't she",
            "will she"
          ],
          answer: 1,
          why: "\"Won't\" already has the \"not\", so repeat only \"will\"."
        }
      ]
    },
    {
      name: "Can I always say \"isn't it?\"",
      say: [
        "No. It fits only a sentence about one thing with *is*. After other sentences it is a common habit in India, but people abroad ask themselves \"What is *it*?\" If you cannot find the tag quickly, say *right?*"
      ],
      tables: [
        {
          cols: [
            "Common habit",
            "The full tag",
            "The safe way"
          ],
          rows: [
            [
              "You're coming, isn't it?",
              "You're coming, *aren't you*?",
              "You're coming, *right*?"
            ],
            [
              "He told you, no?",
              "He told you, *didn't he*?",
              "He told you, *right*?"
            ],
            [
              "We can park here, na?",
              "We can park here, *can't we*?",
              "We can park here, *right*?"
            ]
          ],
          note: "\"No?\" and \"na?\" are fine with friends in India. Elsewhere, \"na\" is not known."
        }
      ],
      not: {
        wrong: "They are vegetarians, isn't it?",
        right: "They are vegetarians, aren't they?"
      },
      try: [
        {
          q: "Where does \"isn't it?\" fit?",
          options: [
            "Your train is at six, ___",
            "You're leaving at six, ___",
            "He leaves at six, ___"
          ],
          answer: 0,
          why: "\"Your train is\" gives \"is\" and \"it\". The others need \"aren't you\" and \"doesn't he\"."
        },
        {
          q: "You cannot think of the tag. What is always safe?",
          options: [
            "isn't it?",
            "right?",
            "na?"
          ],
          answer: 1,
          why: "\"Right?\" fits after every sentence, and people understand it everywhere."
        },
        {
          q: "You'll call me, ___?",
          options: [
            "isn't it",
            "don't you",
            "won't you"
          ],
          answer: 2,
          why: "\"You'll\" is \"you will\", and will + not is \"won't\"."
        }
      ]
    },
    {
      name: "Which tags are special? aren't I, shall we",
      say: [
        "A few tags do not follow the pattern. Learn them as they are."
      ],
      tables: [
        {
          cols: [
            "The sentence",
            "The tag",
            "Note"
          ],
          rows: [
            [
              "*I'm* early,",
              "*aren't I*?",
              "not \"amn't I\""
            ],
            [
              "*Let's* go,",
              "*shall we*?",
              "a suggestion"
            ],
            [
              "*There's* a shortcut,",
              "*isn't there*?",
              "\"there\" stays"
            ],
            [
              "*This* is yours,",
              "*isn't it*?",
              "this, that: it"
            ],
            [
              "*These* are fresh,",
              "*aren't they*?",
              "these, those: they"
            ],
            [
              "*Everyone* has eaten,",
              "*haven't they*?",
              "everyone: they"
            ]
          ]
        }
      ],
      not: {
        wrong: "Let's order some food, isn't it?",
        right: "Let's order some food, shall we?"
      },
      try: [
        {
          q: "Let's take the stairs, ___?",
          options: [
            "don't we",
            "shall we",
            "right we"
          ],
          answer: 1,
          why: "After \"Let's\", the tag is always \"shall we\"."
        },
        {
          q: "I'm next, ___?",
          options: [
            "aren't I",
            "amn't I",
            "isn't it"
          ],
          answer: 0,
          why: "\"I am\" has the special tag \"aren't I\"."
        },
        {
          q: "There's a bus at ten, ___?",
          options: [
            "isn't it",
            "isn't he",
            "isn't there"
          ],
          answer: 2,
          why: "With \"there is\", the word \"there\" comes back in the tag."
        }
      ]
    },
    {
      name: "How do I answer in a few words?",
      say: [
        "Say Yes or No, then the person, then *the same helper* as in the question. Stop there: do not add the main verb. A bare \"No\" can sound cold. After Yes, never use the short form."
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
              "*Are* you ready?",
              "Yes, I *am*.",
              "No, I'*m not*."
            ],
            [
              "*Do* you eat eggs?",
              "Yes, I *do*.",
              "No, I *don't*."
            ],
            [
              "*Did* he call?",
              "Yes, he *did*.",
              "No, he *didn't*."
            ],
            [
              "*Have* you been to Leh?",
              "Yes, I *have*.",
              "No, I *haven't*."
            ],
            [
              "*Can* you hear me?",
              "Yes, I *can*.",
              "No, I *can't*."
            ]
          ]
        },
        {
          title: "Show interest in the same way",
          cols: [
            "They say",
            "You say"
          ],
          rows: [
            [
              "We've bought a house!",
              "*Have you?* Lovely!"
            ],
            [
              "I lost my wallet.",
              "*Did you?* Where?"
            ]
          ]
        }
      ],
      not: {
        wrong: "\"Do you have a pen?\" \"Yes, I am having.\"",
        right: "\"Do you have a pen?\" \"Yes, I do.\""
      },
      try: [
        {
          q: "\"Does this bus go to the zoo?\" \"Yes, it ___.\"",
          options: [
            "goes",
            "is",
            "does"
          ],
          answer: 2,
          why: "The question starts with \"does\", so the answer repeats \"does\"."
        },
        {
          q: "\"Is he your son?\" \"Yes, ___.\"",
          options: [
            "he is",
            "he's",
            "he's my"
          ],
          answer: 0,
          why: "After \"Yes\", the helper is the last word, so say it in full."
        },
        {
          q: "\"I've passed my driving test!\" \"___ Well done!\"",
          options: [
            "Do you?",
            "Have you?",
            "Are you?"
          ],
          answer: 1,
          why: "The news has \"have\", so show interest with \"Have you?\""
        }
      ]
    },
    {
      name: "\"Didn't you eat?\" Yes or no?",
      say: [
        "Forget how the question is asked. Look only at *the truth*. If it happened, start with *Yes*. If it did not happen, start with *No*. The two halves always match: \"Yes, I did\" or \"No, I didn't\"."
      ],
      tables: [
        {
          cols: [
            "Question",
            "You ate",
            "You did not eat"
          ],
          rows: [
            [
              "Did you eat?",
              "*Yes*, I did.",
              "*No*, I didn't."
            ],
            [
              "Didn't you eat?",
              "*Yes*, I did.",
              "*No*, I didn't."
            ],
            [
              "You didn't eat, did you?",
              "*Yes*, I did.",
              "*No*, I didn't."
            ],
            [
              "You ate, didn't you?",
              "*Yes*, I did.",
              "*No*, I didn't."
            ]
          ],
          note: "All four questions get the same two answers."
        }
      ],
      not: {
        wrong: "\"Don't you have a ticket?\" \"Yes, I don't have.\"",
        right: "\"Don't you have a ticket?\" \"No, I don't.\""
      },
      try: [
        {
          q: "\"Isn't your wife coming?\" She is not coming. Say:",
          options: [
            "Yes, she isn't.",
            "No, she isn't."
          ],
          answer: 1,
          why: "She is not coming, so the truth is \"no\", however the question is asked."
        },
        {
          q: "\"You haven't paid, have you?\" You have paid. Say:",
          options: [
            "Yes, I have.",
            "No, I have."
          ],
          answer: 0,
          why: "You have paid, so the truth is \"yes\": Yes, I have."
        },
        {
          q: "\"Don't you like it?\" \"Yes.\" What does the listener understand?",
          options: [
            "You do not like it.",
            "You are not sure.",
            "You like it."
          ],
          answer: 2,
          why: "\"Yes\" means \"yes, I do\", even after a question with \"not\"."
        }
      ]
    },
    {
      name: "How do I say \"the same for me\"?",
      say: [
        "After a sentence with no \"not\", say *So* + helper + *I*. After a sentence with \"not\", say *Neither* + helper + *I*. In casual talk, *Me too* and *Me neither* are enough."
      ],
      tables: [
        {
          cols: [
            "They say",
            "You say",
            "Casual"
          ],
          rows: [
            [
              "I'*m* hungry.",
              "*So am I.*",
              "Me too."
            ],
            [
              "I *love* mangoes.",
              "*So do I.*",
              "Me too."
            ],
            [
              "I *slept* badly.",
              "*So did I.*",
              "Me too."
            ],
            [
              "I *can't* swim.",
              "*Neither can I.*",
              "Me neither."
            ],
            [
              "I *don't* smoke.",
              "*Neither do I.*",
              "Me neither."
            ],
            [
              "I *haven't* eaten.",
              "*Neither have I.*",
              "Me neither."
            ]
          ],
          note: "For someone else, change the last word: \"So does my wife.\" \"I don't either\" is also right."
        }
      ],
      not: {
        wrong: "\"I love this song.\" \"Me also.\"",
        right: "\"I love this song.\" \"Me too.\""
      },
      to: [
        "also-only"
      ],
      try: [
        {
          q: "\"I'm from Nagpur.\" \"Really? ___\"",
          options: [
            "So do I.",
            "So am I.",
            "Neither am I."
          ],
          answer: 1,
          why: "The sentence has \"am\" and no \"not\", so: So am I."
        },
        {
          q: "\"I don't like crowds.\" \"___\"",
          options: [
            "Me neither.",
            "Me too.",
            "So do I."
          ],
          answer: 0,
          why: "The sentence has \"not\", so agree with \"neither\"."
        },
        {
          q: "\"I went to bed early.\" \"___\"",
          options: [
            "So do I.",
            "So went I.",
            "So did I."
          ],
          answer: 2,
          why: "\"Went\" is past with no helper, so use \"did\"."
        }
      ]
    },
    {
      name: "\"I think so\" or \"I think yes\"?",
      say: [
        "The word *so* takes the place of the whole idea, so nothing comes after it. For no, say *I don't think so*, but *I hope not* and *I'm afraid not*."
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
              "Is it open?",
              "*I think so.*",
              "*I don't think so.*"
            ],
            [
              "Will we win?",
              "*I hope so.*",
              "*I hope not.* (you do not want it)"
            ],
            [
              "Is it broken?",
              "*I'm afraid so.*",
              "*I'm afraid not.*"
            ]
          ],
          note: "\"I'm afraid\" means \"sorry, this is bad news\"."
        },
        {
          title: "so, or a full sentence?",
          cols: [
            "Short answer",
            "Full sentence, no \"so\""
          ],
          rows: [
            [
              "I think *so*.",
              "I think *he is* at home."
            ],
            [
              "I don't think *so*.",
              "I don't think *he is* at home."
            ]
          ]
        }
      ],
      not: {
        wrong: "I think so it will rain.",
        right: "I think it will rain."
      },
      try: [
        {
          q: "\"Is the match today?\" \"I think ___.\"",
          options: [
            "yes",
            "so",
            "it"
          ],
          answer: 1,
          why: "\"So\" stands for \"it is today\". We say \"I think so\"."
        },
        {
          q: "\"Is your father's illness serious?\" You want it to be nothing. Say:",
          options: [
            "I hope not.",
            "I don't hope so.",
            "I hope so."
          ],
          answer: 0,
          why: "With \"hope\", the \"no\" is \"not\": I hope not."
        },
        {
          q: "___ she lives in Delhi.",
          options: [
            "I think so",
            "I am thinking so",
            "I think"
          ],
          answer: 2,
          why: "A full sentence follows, so there is no \"so\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Small talk",
      ex: [
        "Nice day, isn't it?",
        "You're new here, aren't you?",
        "It's getting late, isn't it?",
        "So do I!"
      ]
    },
    {
      name: "At home",
      ex: [
        "You've turned off the gas, haven't you?",
        "Let's eat, shall we?",
        "You didn't forget the milk, did you?",
        "I hope not!"
      ]
    },
    {
      name: "Travel and shops",
      ex: [
        "This is the queue, right?",
        "The bus stops here, doesn't it?",
        "I don't think so.",
        "You take cards, don't you?"
      ]
    },
    {
      name: "At work",
      ex: [
        "The call's at three, isn't it?",
        "You got my email, didn't you?",
        "Yes, I did.",
        "Me neither."
      ]
    }
  ],
  talk: {
    title: "A short talk: at a bus stop",
    lines: [
      [
        "Vimal",
        "Cold morning, *isn't it*?"
      ],
      [
        "Tara",
        "It is! This bus goes to the hospital, *doesn't it*?"
      ],
      [
        "Vimal",
        "*I think so.* You live in the blue building, *don't you*?"
      ],
      [
        "Tara",
        "*Yes, I do.* And you've got a small white dog, *haven't you*?"
      ],
      [
        "Vimal",
        "That's my sister's. I don't like dogs much."
      ],
      [
        "Tara",
        "*Neither do I.* But I love cats."
      ],
      [
        "Vimal",
        "*So do I!* The bus isn't usually this late, *is it*?"
      ],
      [
        "Tara",
        "*No, it isn't.* Let's share a cab, *shall we*?"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Checking a fact you think you know",
        r: "Say the fact and add a tag, or \"right?\". You expect the listener to agree.",
        ex: [
          "The release is on Friday, isn't it?",
          "You have tested it, haven't you?",
          "You have merged the branch, right?"
        ]
      },
      {
        name: "Checking when you fear the answer is no",
        r: "Say it in the negative and add a positive tag.",
        ex: [
          "You haven't merged it, have you?",
          "It isn't live yet, is it?"
        ]
      },
      {
        name: "Answering yes or no without sounding cold",
        r: "After Yes or No, add a pronoun and the helper of the question.",
        ex: [
          "\"Do you have access?\" \"No, I don't.\"",
          "\"Is it live?\" \"Yes, it is.\"",
          "\"Can you join at four?\" \"Yes, I can.\""
        ]
      },
      {
        name: "Saying the same is true for you",
        r: "Use So + helper + I after a positive sentence, and Neither + helper + I after a negative one. In casual talk: \"Me too\", \"Me neither\".",
        ex: [
          "\"I work from home on Fridays.\" \"So do I.\"",
          "\"I haven't seen the email.\" \"Neither have I.\"",
          "\"I need a coffee.\" \"Me too.\""
        ]
      },
      {
        name: "Answering when you are not sure",
        r: "Say \"I think so\" or \"I hope so\". For no, say \"I don't think so\", \"I hope not\" or \"I'm afraid not\".",
        ex: [
          "\"Is the server back?\" \"I think so.\"",
          "\"Can we release today?\" \"I'm afraid not.\""
        ]
      },
      {
        name: "Showing interest in someone's news",
        r: "Answer with a short question: the helper and a pronoun. It means \"Really? Tell me more.\"",
        ex: [
          "\"I have resigned.\" \"Have you?\"",
          "\"The demo went really well.\" \"Did it? Great.\"",
          "\"I can't log in.\" \"Can't you? Let me check.\""
        ]
      }
    ],
    no: [
      {
        name: "You do not know the answer at all",
        ex: "Is the build green?",
        t: "ask"
      },
      {
        name: "You thought it was so, and you are surprised",
        ex: "Isn't Rohan on leave?",
        t: "ask"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      small: "helper",
      verb: "action",
      what: "the rest",
      neg: "tag",
      ask: "person again"
    },
    frames: [
      {
        tab: "is",
        blocks: [
          [
            "who",
            "Meera"
          ],
          [
            "small",
            "is"
          ],
          [
            "what",
            "on leave,"
          ],
          [
            "neg",
            "isn't"
          ],
          [
            "ask",
            "she"
          ]
        ],
        end: "?",
        say: "Meera is on leave, isn't she?",
        note: "The tag repeats the helper with \"not\" added, then the person as a pronoun: Meera becomes \"she\"."
      },
      {
        tab: "are",
        blocks: [
          [
            "who",
            "you"
          ],
          [
            "small",
            "are"
          ],
          [
            "what",
            "on leave,"
          ],
          [
            "neg",
            "aren't"
          ],
          [
            "ask",
            "you"
          ]
        ],
        end: "?",
        say: "You are on leave, aren't you?",
        note: "The helper is now \"are\", so the tag follows it. Many put \"isn't it?\" on every sentence: \"You are on leave, isn't it?\""
      },
      {
        tab: "Opposite",
        blocks: [
          [
            "who",
            "you"
          ],
          [
            "small",
            "aren't"
          ],
          [
            "what",
            "on leave,"
          ],
          [
            "neg",
            "are"
          ],
          [
            "ask",
            "you"
          ]
        ],
        end: "?",
        say: "You aren't on leave, are you?",
        note: "Now \"not\" is in the sentence, so it leaves the tag. The two always have opposite signs."
      },
      {
        tab: "No helper",
        blocks: [
          [
            "who",
            "you"
          ],
          [
            "verb",
            "work"
          ],
          [
            "what",
            "here,"
          ],
          [
            "neg",
            "don't"
          ],
          [
            "ask",
            "you"
          ]
        ],
        end: "?",
        say: "You work here, don't you?",
        note: "With no helper in the sentence, the tag borrows do, does or did, as a question would. Not \"isn't it\"."
      },
      {
        tab: "right?",
        blocks: [
          [
            "who",
            "you"
          ],
          [
            "verb",
            "work"
          ],
          [
            "what",
            "here,"
          ],
          [
            "neg",
            "right"
          ]
        ],
        end: "?",
        say: "You work here, right?",
        note: "When you are not sure of the tag, \"right?\" is safe after any sentence. It is better than a wrong tag."
      }
    ]
  },
  form: [
    [
      "after a positive sentence",
      "helper + n't + pronoun",
      "You have tested it, haven't you?"
    ],
    [
      "after a negative sentence",
      "positive helper + pronoun",
      "It isn't ready, is it?"
    ],
    [
      "no helper in the sentence",
      "do, does, did",
      "She works here, doesn't she? They left, didn't they?"
    ],
    [
      "after any sentence",
      "right?",
      "The release is on Friday, right?"
    ],
    [
      "special tags",
      "aren't I, shall we, isn't there",
      "I am late, aren't I? Let's start, shall we?"
    ],
    [
      "short answer: yes",
      "Yes + pronoun + helper in full",
      "\"Is it live?\" \"Yes, it is.\""
    ],
    [
      "short answer: no",
      "No + pronoun + helper + n't",
      "\"Did she call?\" \"No, she didn't.\""
    ],
    [
      "the same for me, after a positive",
      "So + helper + I",
      "\"I work from home.\" \"So do I.\""
    ],
    [
      "the same for me, after a negative",
      "Neither / Nor + helper + I",
      "\"I can't open it.\" \"Neither can I.\""
    ],
    [
      "the same, in casual talk",
      "Me too. / Me neither.",
      "\"I need a coffee.\" \"Me too.\""
    ],
    [
      "a short opinion: yes",
      "I think so, I hope so",
      "\"Is it fixed?\" \"I think so.\""
    ],
    [
      "a short opinion: no",
      "I don't think so, I hope not, I'm afraid not",
      "\"Will it slip again?\" \"I hope not.\""
    ]
  ],
  rules: [
    {
      r: "After \"I think\" or \"I don't think\", the tag follows the second part of the sentence, not \"I\".",
      ex: [
        "I think the shop is closed, isn't it?",
        "I don't think she has left, has she?"
      ],
      not: "I think the shop is closed, don't I?",
      more: true
    },
    {
      r: "After an instruction, \"will you?\" or \"could you?\" makes it a request to someone you know well. \"Don't\" takes \"will you?\"",
      ex: [
        "Close the window, could you?",
        "Don't be late, will you?"
      ],
      more: true
    },
    {
      r: "Sometimes both halves have no \"not\". Then you repeat what you have just understood, with interest or surprise.",
      ex: [
        "So you're getting married, are you?",
        "Oh, you know him, do you?"
      ],
      more: true
    },
    {
      r: "British speakers also say \"have you got\", so the tag can repeat \"have\". After \"have to\", use do.",
      ex: [
        "You've got a car, haven't you?",
        "We have to pay now, don't we?"
      ],
      more: true
    }
  ],
  say: [
    {
      r: "When you are sure and only want a nod, let the tag fall, like a statement. The helper in the tag takes the beat, not the pronoun.",
      ex: [
        "Nice design, ISN'T it?",
        "That was a long call, WASN'T it?"
      ]
    },
    {
      r: "When you really do not know, let the tag rise, like a yes-or-no question.",
      ex: [
        "You have taken a backup, HAVEN'T you?",
        "The client knows about this, DOESN'T she?"
      ]
    },
    {
      r: "Say the fact firmly, stop for a moment, then let \"right\" rise a little.",
      ex: [
        "The trial starts on Monday, RIGHT?",
        "So we're not changing the API, RIGHT?"
      ]
    },
    {
      r: "In a short answer the helper is the last word, so it is strong and full, never weak.",
      ex: [
        "Yes, I AM.",
        "Yes, it DOES.",
        "No, I HAVEN'T."
      ]
    },
    {
      r: "In \"So do I\" and \"Neither do I\", the beat falls on the last word, the new person. \"Neither\" is NY-dhuh or NEE-dhuh: both are right.",
      ex: [
        "So do I.",
        "Neither do I.",
        "So does MEERA."
      ]
    }
  ],
  traps: [
    {
      wrong: "You are coming to the party, isn't it?",
      right: "You are coming to the party, aren't you?",
      note: "The tag repeats the helper and the person: \"you are\" gives \"aren't you?\" Or say \"right?\" (Step 5)",
      habit: true
    },
    {
      wrong: "She told you about the wedding, no?",
      right: "She told you about the wedding, didn't she?",
      note: "\"No?\" is understood in India. Abroad, use the full tag or \"right?\" (Step 5)",
      habit: true
    },
    {
      wrong: "He works in a bank, isn't he?",
      right: "He works in a bank, doesn't he?",
      note: "\"Works\" is a plain verb, so the tag needs \"does\". (Step 3)"
    },
    {
      wrong: "\"Don't you eat fish?\" \"Yes, I don't eat.\"",
      right: "\"Don't you eat fish?\" \"No, I don't.\"",
      note: "If you do not eat it, the answer is \"No\". To the listener, \"Yes\" means that you eat it. (Step 8)",
      habit: true
    },
    {
      wrong: "\"Do you have change?\" \"Yes, I am having.\"",
      right: "\"Do you have change?\" \"Yes, I do.\"",
      note: "The short answer repeats the helper of the question: do. (Step 7)",
      habit: true
    },
    {
      wrong: "\"I am hungry.\" \"Me also.\"",
      right: "\"I am hungry.\" \"Me too.\"",
      note: "Say \"Me too\" after a sentence without \"not\", and \"Me neither\" after one with \"not\". (Step 9)",
      habit: true
    },
    {
      wrong: "\"I missed the bus.\" \"Even I.\"",
      right: "\"I missed the bus.\" \"So did I.\"",
      note: "In other countries \"even\" shows surprise. For \"the same for me\", say \"So did I\" or \"Me too\". (Step 9)",
      habit: true
    },
    {
      wrong: "I think so he is on leave today.",
      right: "I think he is on leave today.",
      note: "\"So\" takes the place of the whole idea, so nothing follows it. (Step 10)",
      habit: true
    },
    {
      wrong: "\"Will it rain?\" \"I think no.\"",
      right: "\"Will it rain?\" \"I don't think so.\"",
      note: "For no, say \"I don't think so\". After \"hope\", say \"I hope not\". (Step 10)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "The wedding is on Sunday, ___?",
      options: [
        "isn't it",
        "doesn't it",
        "aren't they"
      ],
      answer: 0,
      why: "The helper is \"is\" and the wedding is \"it\". The fact has no \"not\", so the tag takes one."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "You drink tea, ___?",
      options: [
        "aren't you",
        "don't you",
        "isn't it"
      ],
      answer: 1,
      why: "There is no helper in \"you drink\", so the tag takes \"do\": don't you."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Anita has not called yet, ___ she?",
      answers: [
        "has"
      ],
      why: "The fact has \"not\", so the tag has none: has she."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "They are from Chennai, isn't it?",
      answers: [
        "They are from Chennai, aren't they?",
        "They are from Chennai, right?",
        "They are from Chennai, are they not?",
        "They are from Chennai, correct?"
      ],
      why: "The tag repeats the helper and the person: \"they are\" gives \"aren't they?\""
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "\"I didn't get an invitation.\" \"___\"",
      options: [
        "So did I.",
        "Neither did I.",
        "Me too."
      ],
      answer: 1,
      why: "The sentence has \"not\", so agree with \"Neither did I\" or \"Me neither\". \"So did I\" and \"Me too\" follow a sentence without \"not\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "the",
        "rain",
        "stopped",
        "didn't",
        "it"
      ],
      answers: [
        "The rain stopped, didn't it?"
      ],
      why: "\"Stopped\" has no helper, so the tag takes \"did\".",
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "\"I am working this Saturday.\" \"So ___ I.\"",
      answers: [
        "am"
      ],
      why: "The reply repeats the helper: am."
    },
    {
      t: "place",
      stage: 2,
      step: 6,
      words: [
        "Let's",
        "take",
        "a",
        "short",
        "break,",
        "we?"
      ],
      gap: 5,
      word: "shall",
      options: [
        "shall",
        "will",
        "don't"
      ],
      why: "The tag for \"Let's\" is always \"shall we?\""
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "\"Will the landlord lower the rent?\" \"___. He said no last year.\"",
      options: [
        "I don't think so",
        "I think no",
        "I don't think"
      ],
      answer: 0,
      why: "The short answer is \"I don't think so\". \"So\" takes the place of the whole idea."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "\"Didn't you lock the door?\" \"Yes, I didn't.\"",
      answers: [
        "\"Didn't you lock the door?\" \"No, I didn't.\"",
        "\"Didn't you lock the door?\" \"Yes, I did.\"",
        "\"Didn't you lock the door?\" \"No.\"",
        "\"Didn't you lock the door?\" \"Yes.\""
      ],
      why: "\"Yes\" goes with \"I did\" and \"No\" goes with \"I didn't\". The form of the question does not change that."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I am late for the class, isn't it?",
      answers: [
        "I am late for the class, aren't I?",
        "I am late for the class, right?",
        "I am late for the class, am I not?"
      ],
      why: "The tag must match \"I am\". Its special tag is \"aren't I?\""
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "\"I don't like long flights.\" \"Me also.\"",
      answers: [
        "\"I don't like long flights.\" \"Me neither.\"",
        "\"I don't like long flights.\" \"Neither do I.\"",
        "\"I don't like long flights.\" \"Nor do I.\"",
        "\"I don't like long flights.\" \"I don't either.\"",
        "\"I don't like long flights.\" \"Me either.\"",
        "\"I don't like long flights.\" \"Same here.\"",
        "\"I don't like long flights.\" \"Nor me.\""
      ],
      why: "After a sentence with \"not\", agree with \"Me neither\" or \"Neither do I\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "Your mother asks: \"You haven't eaten, have you?\" You have not eaten. What do you answer?",
      options: [
        "Yes, I haven't.",
        "No, I haven't.",
        "Yes."
      ],
      answer: 1,
      why: "Answer the truth: you have not eaten, so \"No, I haven't\". To her, \"Yes\" means that you have eaten."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "Kavita says, with her voice going down: \"It's a lovely house, isn't it?\" What is she doing?",
      options: [
        "Asking because she does not know.",
        "Giving her view and asking you to agree.",
        "Saying that the house is not lovely."
      ],
      answer: 1,
      why: "When the voice goes down, the tag is not a real question. She is sure, and she wants you to agree."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "You are fairly sure that the match is on Friday, and you want to check. Which line fits?",
      options: [
        "When is the match?",
        "Is the match on Friday?",
        "The match is on Friday, isn't it?"
      ],
      answer: 2,
      why: "A tag says \"I think I know: please confirm\". The plain questions say that you do not know."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Nobody has called, ___ they?",
      answers: [
        "have"
      ],
      why: "\"Nobody\" counts as \"not\", so the tag has none. It becomes \"they\", and \"they\" takes \"have\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "You never work on Sundays, ___ you?",
      answers: [
        "do"
      ],
      why: "\"Never\" counts as \"not\", and \"work\" has no helper. So the tag is \"do you\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "\"I am going home on Friday.\" \"Even I.\"",
      answers: [
        "\"I am going home on Friday.\" \"So am I.\"",
        "\"I am going home on Friday.\" \"Me too.\"",
        "\"I am going home on Friday.\" \"I am too.\"",
        "\"I am going home on Friday.\" \"Same here.\"",
        "\"I am going home on Friday.\" \"I am as well.\""
      ],
      why: "For \"the same for me\", say \"So am I\" or \"Me too\". In other countries, \"even\" shows surprise."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "\"Are you free now?\" \"Yes, ___.\"",
      options: [
        "I'm",
        "I am",
        "I do"
      ],
      answer: 1,
      why: "The helper ends the sentence, so it is said in full: \"Yes, I am.\""
    },
    {
      t: "match",
      stage: 2,
      step: 6,
      left: [
        "You have seen this film,",
        "She joined last month,",
        "They won't mind,",
        "Let's stop here,"
      ],
      right: [
        "haven't you?",
        "didn't she?",
        "will they?",
        "shall we?"
      ],
      why: "Each tag repeats the helper and changes the sign. \"Joined\" has no helper, so it takes \"did\". \"Let's\" takes \"shall we?\""
    },
    {
      t: "match",
      stage: 2,
      step: 9,
      left: [
        "\"I love this place.\"",
        "\"I don't eat meat.\"",
        "\"I was late today.\"",
        "\"I haven't tried it.\""
      ],
      right: [
        "\"So do I.\"",
        "\"Neither do I.\"",
        "\"So was I.\"",
        "\"Neither have I.\""
      ],
      why: "The reply repeats the helper, or uses \"do\" when there is none. \"So\" follows a sentence without \"not\", \"Neither\" one with \"not\"."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "you",
        "haven't",
        "told",
        "her",
        "have",
        "you"
      ],
      answers: [
        "You haven't told her, have you?"
      ],
      why: "Both \"You haven't told her, have you?\" and \"You have told her, haven't you?\" are right. One half has \"not\", and the other has none.",
      end: "?",
      also: [
        "You have told her, haven't you?"
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I think so the train is late.",
      answers: [
        "I think the train is late.",
        "I think that the train is late."
      ],
      why: "\"So\" stands for an idea already said, so nothing follows it. Before a full sentence, say \"I think\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "\"Is it going to rain at the wedding?\" \"I hope ___! It's in a garden.\"",
      answers: [
        "not"
      ],
      why: "After \"hope\", the no is \"not\": I hope not. \"I don't hope so\" is not used."
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "You've packed it, haven't you?",
      why: "The tag is quick and joined up. Listen for the helper: \"haven't\" repeats the \"have\" in \"You've\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A call with a client in London. Check, with a tag, that they will send the test data on Monday.",
      plain: "You will send the test data on Monday, isn't it?",
      answers: [
        "You will send the test data on Monday, won't you?",
        "You'll send the test data on Monday, right?",
        "Just to confirm: you will send the test data on Monday, right?",
        "So you'll send the test data on Monday, correct?"
      ],
      need: [
        {
          label: "End with a tag that fits \"you will\": \"won't you?\", or \"right?\"",
          re: "(you|we|they) will .* (will not (you|we|they)|will (you|we|they) not)$|(you|they) are .* are not (you|they)$|you can .* cannot you$|(right|correct|yes)$"
        },
        {
          label: "Keep the fact: the test data, on Monday",
          any: [
            "monday"
          ]
        }
      ],
      avoid: [
        {
          label: "Not \"isn't it?\" after \"you will\"",
          any: [
            "is not it"
          ]
        }
      ],
      bad: [
        "You will send the test data on Monday, isn't it?",
        "You will send the test data on Monday, no?",
        "You will send the test data on Monday, don't you?"
      ],
      why: "The tag copies \"will\" and \"you\": won't you? When you are not sure of the tag, \"right?\" is safe after any sentence.",
      step: 5
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Team chat. Meera writes: \"I haven't had time to read the spec.\" You have not read it either. Say that the same is true for you.",
      plain: "Even I also not read.",
      answers: [
        "Neither have I.",
        "I haven't either.",
        "Me neither.",
        "Nor have I.",
        "Same here.",
        "Same here. I haven't read it either."
      ],
      need: [
        {
          label: "\"Neither have I\", \"Me neither\" or \"... either\"",
          any: [
            "neither have i",
            "nor have i",
            "me neither",
            "either",
            "same here"
          ]
        }
      ],
      avoid: [
        {
          label: "\"even\" and \"also\" do not make this reply",
          any: [
            "even i",
            "me also",
            "i also not",
            "me too"
          ]
        }
      ],
      bad: [
        "Even I have not read it.",
        "Me also.",
        "I also not read it.",
        "Me too."
      ],
      why: "After a negative sentence, the same-for-me reply is \"Neither have I\", \"Me neither\" or \"I haven't either\". \"Me too\" answers a positive sentence.",
      step: 9
    },
    {
      t: "build",
      stage: 3,
      step: 3,
      start: "Meera called the doctor.",
      why: "The tag follows the helper. With no helper it takes \"did\". When \"has\" comes into the sentence, the tag changes to \"hasn't she\".",
      steps: [
        {
          add: "didn't she",
          answers: [
            "Meera called the doctor, didn't she?"
          ],
          bad: [
            "Meera called the doctor, isn't it?",
            "Meera called the doctor, didn't Meera?"
          ]
        },
        {
          add: "has already",
          answers: [
            "Meera has already called the doctor, hasn't she?"
          ],
          bad: [
            "Meera has already called the doctor, didn't she?",
            "Meera has already called the doctor, isn't it?"
          ]
        }
      ]
    },
    {
      t: "say",
      stage: 3,
      step: 1,
      text: "It's a long queue, isn't it?"
    },
    {
      t: "say",
      stage: 3,
      step: 2,
      text: "You've paid the bill, haven't you?"
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Your sister was at the party, ___ she? (check a fact)",
      answers: [
        "wasn't"
      ],
      why: "The helper is \"was\", and the fact has no \"not\", so the tag takes one: wasn't she."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Your father speaks Kannada, ___ he? (check a fact)",
      answers: [
        "doesn't"
      ],
      why: "\"Speaks\" is a plain verb with \"he\", so the tag takes \"doesn't\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "You don't mind, don't you?",
      answers: [
        "You don't mind, do you?",
        "You don't mind, right?"
      ],
      why: "The fact has \"not\", so the tag has none: do you."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "You will pick me up, isn't it?",
      answers: [
        "You will pick me up, won't you?",
        "You will pick me up, right?",
        "You will pick me up, will you not?"
      ],
      why: "The tag repeats \"will\" and \"you\": won't you. If you are not sure, \"right?\" is safe."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "There's a gym in your building, isn't ___? (one word)",
      answers: [
        "there"
      ],
      why: "With \"there is\", the word \"there\" comes back in the tag."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "\"Do you have a bike?\" \"Yes, I have it.\"",
      answers: [
        "\"Do you have a bike?\" \"Yes, I do.\"",
        "\"Do you have a bike?\" \"Yes.\"",
        "\"Do you have a bike?\" \"Yes, I have a bike.\"",
        "\"Do you have a bike?\" \"Yes, I have one.\"",
        "\"Do you have a bike?\" \"Yes, I've got one.\"",
        "\"Do you have a bike?\" \"Yes, I do have one.\""
      ],
      why: "A \"do\" question gets a \"do\" answer: Yes, I do."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "\"Did you sleep well?\" \"No, I ___.\"",
      answers: [
        "didn't",
        "did not"
      ],
      why: "The question starts with \"did\", so the answer repeats it: I didn't."
    },
    {
      t: "fill",
      stage: 3,
      step: 7,
      q: "\"I've lost my passport!\" \"___ you? When?\" (show interest)",
      answers: [
        "Have"
      ],
      why: "The news has \"have\", so show interest with \"Have you?\""
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "\"Aren't you cold?\" \"___, I'm fine. I like this weather.\"",
      answers: [
        "No"
      ],
      why: "You are not cold, so the truth is \"No\", even after a question with \"not\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "\"Isn't this your umbrella?\" It is yours. Say:",
      options: [
        "No, it is.",
        "Yes, it is.",
        "Yes, it isn't."
      ],
      answer: 1,
      why: "It is yours, so the truth is \"yes\": Yes, it is."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "\"I can't eat spicy food.\" \"Neither ___ I.\"",
      answers: [
        "can"
      ],
      why: "The reply repeats the helper without \"not\": Neither can I."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "You are leaving home for a week with your family. Check four things with them, each with a different tag. End with \"Let's go, shall we?\"",
      secs: 40,
      checklist: [
        "Each tag repeats the helper word of its sentence",
        "One half has \"not\", the other half has none",
        "do, does or did when the sentence has no helper"
      ],
      model: "Right, are we ready? You've switched off the gas, haven't you? The windows are closed, aren't they? Papa, you took your tablets, didn't you? The neighbours don't have a key, do they? Good, I'll give them one. And the cab knows the address, doesn't it? Well, let's go, shall we?"
    },
    {
      kind: "write",
      ask: "On chat, confirm three facts with a colleague before a release. Use a tag or \"right?\" each time, and no \"isn't it?\" unless the sentence has \"is\".",
      min: 3,
      checklist: [
        "A comma before each tag and a question mark after it",
        "do, does or did in the tag when the sentence has no helper",
        "\"right?\" where you are not sure of the tag"
      ],
      model: "The migration ran on staging last night, didn't it? You have taken a backup of the orders table, haven't you? And the client knows about the ten-minute downtime, right?"
    }
  ],
  probe: [
    4,
    10,
    12
  ],
  see: [
    "t:ask",
    "t:not",
    "t:there-is",
    "t:imperative",
    "t:requests",
    "t:also-only",
    "l:question-frames",
    "u:sn-tone-fall",
    "u:sn-tone-rise",
    "u:sp-summarise",
    "u:sp-clarify"
  ]
};
