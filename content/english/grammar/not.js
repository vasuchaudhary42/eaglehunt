// Grammar topic "not". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "not",
  name: "Negative sentences",
  title: "Saying no: don't, didn't, isn't, no, never",
  level: "core",
  needs: [
    "be",
    "present"
  ],
  hook: "Join n't to the small word: isn't, don't, didn't, can't. The verb after don't, doesn't and didn't stays plain. One negative word is enough.",
  use: "To say that something is not so, did not happen or will not happen, and to say no to people politely.",
  glance: {
    cols: [
      "About",
      "Say",
      "Example"
    ],
    rows: [
      [
        "how, who, where, or -ing",
        "isn't, aren't, 'm not",
        "It *isn't* cold."
      ],
      [
        "a verb, now or usually",
        "don't, doesn't",
        "She *doesn't* cook."
      ],
      [
        "a verb in the past",
        "didn't",
        "He *didn't* come."
      ],
      [
        "can, will, have, should",
        "can't, won't, haven't, shouldn't",
        "I *can't* swim."
      ],
      [
        "none of a thing",
        "no, or not any",
        "I have *no* cash."
      ],
      [
        "zero people or things",
        "nobody, nothing, never",
        "*Nobody* called."
      ]
    ]
  },
  steps: [
    {
      name: "isn't or doesn't?",
      say: [
        "Look at the next word. If it is a plain verb (work, know, agree), use *don't* or *doesn't*. If it is an -ing word, or says how, who or where, use *isn't*, *aren't* or *'m not*."
      ],
      tables: [
        {
          cols: [
            "The next word",
            "Use",
            "Example"
          ],
          rows: [
            [
              "a plain verb: stop, agree",
              "doesn't, don't",
              "This bus *doesn't stop* here."
            ],
            [
              "an -ing word",
              "isn't, aren't, 'm not",
              "The bus *isn't stopping*."
            ],
            [
              "how: hungry, sure, open",
              "isn't, aren't, 'm not",
              "I'*m not* hungry."
            ],
            [
              "who or what: a doctor, my car",
              "isn't, aren't, 'm not",
              "That *isn't* my car."
            ],
            [
              "where: at home, upstairs",
              "isn't, aren't, 'm not",
              "They *aren't* at home."
            ]
          ],
          note: "With \"I\" there is one short form: I'm not. For the others, \"It isn't\" and \"It's not\" are both right."
        }
      ],
      not: {
        wrong: "I am not agree with you.",
        right: "I don't agree with you."
      },
      to: [
        "be",
        "present"
      ],
      try: [
        {
          q: "The shop ___ closed on Mondays.",
          options: [
            "doesn't",
            "isn't",
            "don't"
          ],
          answer: 1,
          why: "\"Closed\" says how the shop is, so the \"not\" joins \"is\"."
        },
        {
          q: "We ___ eat out very often.",
          options: [
            "don't",
            "aren't"
          ],
          answer: 0,
          why: "\"Eat\" is a plain verb, so use \"don't\"."
        },
        {
          q: "I ___ sure about the address.",
          options: [
            "don't",
            "amn't",
            "'m not"
          ],
          answer: 2,
          why: "\"Sure\" says how you are, and \"I\" has only one short form: I'm not."
        }
      ]
    },
    {
      name: "don't or doesn't?",
      say: [
        "Use *doesn't* after he, she and it, and after one person or one thing. Use *don't* after I, you, we and they. The verb after them never has -s."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say",
            "Short answer"
          ],
          rows: [
            [
              "I",
              "I *don't* smoke.",
              "No, I *don't*."
            ],
            [
              "You",
              "You *don't* need a coat.",
              "No, you *don't*."
            ],
            [
              "We",
              "We *don't* eat beef.",
              "No, we *don't*."
            ],
            [
              "They, my parents",
              "They *don't* drive.",
              "No, they *don't*."
            ],
            [
              "He, my son",
              "He *doesn't* like milk.",
              "No, he *doesn't*."
            ],
            [
              "She, my aunt",
              "She *doesn't* hear well.",
              "No, she *doesn't*."
            ],
            [
              "It, the key",
              "It *doesn't* fit.",
              "No, it *doesn't*."
            ]
          ]
        }
      ],
      not: {
        wrong: "My uncle don't eat sugar.",
        right: "My uncle doesn't eat sugar."
      },
      try: [
        {
          q: "The heater ___.",
          options: [
            "doesn't works",
            "don't work",
            "doesn't work"
          ],
          answer: 2,
          why: "The heater is \"it\", so use \"doesn't\". The verb after it has no -s."
        },
        {
          q: "My cousins ___ in India.",
          options: [
            "don't live",
            "doesn't live"
          ],
          answer: 0,
          why: "\"My cousins\" is \"they\", so use \"don't\"."
        },
        {
          q: "She ___ a passport.",
          options: [
            "doesn't has",
            "doesn't have",
            "don't have"
          ],
          answer: 1,
          why: "\"She\" takes \"doesn't\", and after it \"has\" goes back to \"have\"."
        }
      ]
    },
    {
      name: "How do I say no about the past?",
      say: [
        "With a verb, say *didn't* for every person. It already shows the past, so the verb stays plain: didn't *see*, not \"didn't saw\". With how, who or where, say *wasn't* or *weren't*."
      ],
      tables: [
        {
          cols: [
            "It happened",
            "It did not happen"
          ],
          rows: [
            [
              "I *went* to the gym.",
              "I *didn't go* to the gym."
            ],
            [
              "She *paid* the rent.",
              "She *didn't pay* the rent."
            ],
            [
              "We *had* time.",
              "We *didn't have* time."
            ],
            [
              "The soup *was* hot.",
              "The soup *wasn't* hot."
            ],
            [
              "They *were* at the party.",
              "They *weren't* at the party."
            ]
          ],
          note: "wasn't: I, he, she, it. weren't: you, we, they."
        }
      ],
      not: {
        wrong: "I didn't went out yesterday.",
        right: "I didn't go out yesterday."
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "He ___ me about the wedding.",
          options: [
            "didn't told",
            "didn't tell",
            "not told"
          ],
          answer: 1,
          why: "\"Didn't\" already shows the past, so the verb is plain: tell."
        },
        {
          q: "The guests ___ happy with the room.",
          options: [
            "weren't",
            "didn't",
            "wasn't"
          ],
          answer: 0,
          why: "\"Happy\" says how they were. The guests are \"they\", so use \"weren't\"."
        },
        {
          q: "We ___ any sleep last night.",
          options: [
            "didn't got",
            "weren't get",
            "didn't get"
          ],
          answer: 2,
          why: "\"Get\" is a verb, so use \"didn't\", and the verb stays plain."
        }
      ]
    },
    {
      name: "How do I use can't, won't and haven't?",
      say: [
        "Can, could, will, should, would, must and have (with done, seen, gone) take *not* themselves. Do not add \"don't\" to them."
      ],
      tables: [
        {
          cols: [
            "Yes",
            "No",
            "Example"
          ],
          rows: [
            [
              "can",
              "can't",
              "I *can't* find my glasses."
            ],
            [
              "will",
              "won't",
              "It *won't* take long."
            ],
            [
              "should",
              "shouldn't",
              "You *shouldn't* drive tonight."
            ],
            [
              "could",
              "couldn't",
              "I *couldn't* hear him."
            ],
            [
              "would",
              "wouldn't",
              "I *wouldn't* buy that one."
            ],
            [
              "have + done",
              "haven't",
              "We *haven't* booked yet."
            ],
            [
              "has + done",
              "hasn't",
              "The rain *hasn't* stopped."
            ]
          ]
        },
        {
          title: "have has two jobs",
          cols: [
            "What it does",
            "Say no with"
          ],
          rows: [
            [
              "It is yours: a car, time, an idea",
              "I *don't have* a car."
            ],
            [
              "It helps another verb: seen, eaten",
              "I *haven't seen* it."
            ]
          ],
          note: "With \"got\", British speakers also say: I haven't got a car. It means the same as \"I don't have a car\"."
        }
      ],
      not: {
        wrong: "I don't can come tomorrow.",
        right: "I can't come tomorrow."
      },
      to: [
        "can",
        "have-done"
      ],
      try: [
        {
          q: "Relax. The dog ___ you.",
          options: [
            "doesn't will bite",
            "won't bite",
            "willn't bite"
          ],
          answer: 1,
          why: "\"Will\" takes the \"not\" itself, and its short form is \"won't\"."
        },
        {
          q: "They ___ yet. Their car is still outside.",
          options: [
            "haven't left",
            "don't have left"
          ],
          answer: 0,
          why: "Here \"have\" helps the verb \"left\", so it takes the \"not\" itself."
        },
        {
          q: "Sorry, I ___ any change.",
          options: [
            "haven't have",
            "not have",
            "don't have"
          ],
          answer: 2,
          why: "Here \"have\" means the money is yours, so it needs \"don't\"."
        }
      ]
    },
    {
      name: "no or not?",
      say: [
        "Put *no* before the name of a thing: no time, no milk. It means \"not any\". Before other words, use *not*: not ready, not enough, not today. You can also say *not any* with a verb, but never \"no any\"."
      ],
      tables: [
        {
          cols: [
            "Use",
            "Before",
            "Example"
          ],
          rows: [
            [
              "no",
              "a thing",
              "There's *no* hot water."
            ],
            [
              "not any",
              "a thing, after a verb with n't",
              "There *isn't any* hot water."
            ],
            [
              "not",
              "how someone or something is",
              "He's *not* angry."
            ],
            [
              "not",
              "a, enough, much, many",
              "There's *not enough* salt."
            ],
            [
              "not",
              "a time or a place",
              "Let's go out, but *not today*."
            ]
          ]
        }
      ],
      not: {
        wrong: "There is no any problem.",
        right: "There is no problem."
      },
      try: [
        {
          q: "We have ___ sugar at home.",
          options: [
            "no",
            "not",
            "no any"
          ],
          answer: 0,
          why: "\"Sugar\" is a thing, and the verb has no \"not\", so use \"no\"."
        },
        {
          q: "The mangoes are ___ sweet this year.",
          options: [
            "no",
            "not",
            "none"
          ],
          answer: 1,
          why: "\"Sweet\" says how they are, so use \"not\"."
        },
        {
          q: "I don't have ___ plans for Sunday.",
          options: [
            "no",
            "not",
            "any"
          ],
          answer: 2,
          why: "\"Don't\" is already negative. After it, use \"any\"."
        }
      ]
    },
    {
      name: "Why not \"I don't know nothing\"?",
      say: [
        "One negative word is enough. After *don't, didn't, can't* and the others, use the *any* words: any, anything, anyone, anywhere. \"Too\" also changes: say *either*."
      ],
      tables: [
        {
          cols: [
            "After n't, say",
            "Not",
            "Example"
          ],
          rows: [
            [
              "anything",
              "nothing",
              "I *didn't* eat *anything*."
            ],
            [
              "anyone, anybody",
              "nobody",
              "She *doesn't* know *anyone* here."
            ],
            [
              "anywhere",
              "nowhere",
              "We *aren't* going *anywhere*."
            ],
            [
              "any",
              "no",
              "He *hasn't* got *any* friends in town."
            ],
            [
              "either",
              "too",
              "I *don't* like it, and he *doesn't* like it *either*."
            ]
          ]
        }
      ],
      not: {
        wrong: "He didn't buy nothing.",
        right: "He didn't buy anything."
      },
      try: [
        {
          q: "I can't see ___. Turn on the light.",
          options: [
            "nothing",
            "anything",
            "something"
          ],
          answer: 1,
          why: "\"Can't\" is the one negative word. After it, use \"anything\"."
        },
        {
          q: "My wife doesn't drink coffee, and I don't drink it ___.",
          options: [
            "either",
            "too",
            "also"
          ],
          answer: 0,
          why: "After a verb with \"not\", \"too\" becomes \"either\"."
        },
        {
          q: "We didn't meet ___ on the way.",
          options: [
            "nobody",
            "no one",
            "anybody"
          ],
          answer: 2,
          why: "\"Didn't\" has the \"not\", so the person is \"anybody\"."
        }
      ]
    },
    {
      name: "How do I use nobody, nothing and never?",
      say: [
        "These words already mean \"no\", so the verb after them has *no* \"not\": Nobody *came*. Start with *nobody*, never with \"anybody didn't\". *Never* means at no time. For one occasion, say *didn't*."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "nobody, no one",
              "no person",
              "*Nobody* is at the counter."
            ],
            [
              "nothing",
              "no thing",
              "*Nothing* tastes better than this."
            ],
            [
              "none of",
              "zero from a group",
              "*None of* my friends smoke."
            ],
            [
              "never",
              "at no time",
              "My father *never* shouts."
            ],
            [
              "didn't",
              "not on that one day",
              "He *didn't* shout this morning."
            ]
          ]
        }
      ],
      not: {
        wrong: "Anybody didn't come to the party.",
        right: "Nobody came to the party."
      },
      try: [
        {
          q: "The house is empty. ___ at home.",
          options: [
            "Anybody isn't",
            "Nobody isn't",
            "Nobody is"
          ],
          answer: 2,
          why: "\"Nobody\" is already negative, so the verb is plain \"is\"."
        },
        {
          q: "You missed one bus today. Say:",
          options: [
            "I didn't catch the bus today.",
            "I never catch the bus."
          ],
          answer: 0,
          why: "It happened once, so say \"didn't\". \"I never catch the bus\" says that you do not take it on any day."
        },
        {
          q: "She never ___ to me.",
          options: [
            "doesn't write",
            "writes",
            "write"
          ],
          answer: 1,
          why: "\"Never\" holds the \"no\", so the verb is as usual. After \"she\" it takes -s."
        }
      ]
    },
    {
      name: "I don't think it is, or I think it isn't?",
      say: [
        "When you give an opinion, put the \"not\" on *think*: I *don't think* it's far. This is what most people say, and it sounds softer. With *hope*, the \"not\" stays in the second part."
      ],
      tables: [
        {
          cols: [
            "You believe",
            "Most people say"
          ],
          rows: [
            [
              "It will not rain.",
              "I *don't think* it *will* rain."
            ],
            [
              "He is not coming.",
              "I *don't think* he'*s* coming."
            ],
            [
              "This is not fresh.",
              "I *don't think* this *is* fresh."
            ],
            [
              "You want no rain. (hope)",
              "I *hope* it *doesn't* rain."
            ],
            [
              "You want no delay. (hope)",
              "I *hope* we'*re not* late."
            ]
          ],
          note: "As short answers: \"I don't think so\" and \"I hope not\"."
        }
      ],
      not: {
        wrong: "I don't hope it's serious.",
        right: "I hope it's not serious."
      },
      try: [
        {
          q: "\"Is the bank open now?\" You believe it is closed. Say:",
          options: [
            "I don't think so.",
            "I don't hope so.",
            "I think so."
          ],
          answer: 0,
          why: "\"I don't think so\" is the usual way to say \"probably not\"."
        },
        {
          q: "\"I don't think she'll come.\" What does the speaker believe?",
          options: [
            "She will come.",
            "She will not come.",
            "The speaker has no idea."
          ],
          answer: 1,
          why: "The \"not\" stands on \"think\", but it belongs to the coming."
        },
        {
          q: "Your friend is ill. Say:",
          options: [
            "I don't hope it's dengue.",
            "I hope it isn't dengue."
          ],
          answer: 1,
          why: "With \"hope\", the \"not\" goes in the second part."
        }
      ]
    },
    {
      name: "He told me not to go",
      say: [
        "Before *to* and a verb, or before an -ing word, use *not* alone: *not to* go, *not* going. \"Don't\" is for telling someone directly: \"Don't go.\""
      ],
      tables: [
        {
          cols: [
            "Directly",
            "Inside a longer sentence"
          ],
          rows: [
            [
              "\"Don't wait.\"",
              "She told me *not to wait*."
            ],
            [
              "\"Don't eat sweets.\"",
              "The doctor told him *not to eat* sweets."
            ],
            [
              "\"I won't sell it.\"",
              "I decided *not to sell* it."
            ],
            [
              "\"I didn't call. Sorry.\"",
              "Sorry for *not calling*."
            ],
            [
              "\"Don't be late.\"",
              "Try *not to be* late."
            ]
          ]
        }
      ],
      not: {
        wrong: "My mother told me to don't worry.",
        right: "My mother told me not to worry."
      },
      to: [
        "said-told"
      ],
      try: [
        {
          q: "Please try ___ the baby.",
          options: [
            "to don't wake",
            "not to wake",
            "don't wake"
          ],
          answer: 1,
          why: "After \"try\" comes \"to\", and the \"not\" goes just before it."
        },
        {
          q: "Sorry for ___ your birthday.",
          options: [
            "not remembering",
            "don't remember"
          ],
          answer: 0,
          why: "After \"for\" use an -ing word, with \"not\" in front of it."
        },
        {
          q: "We decided ___ a car this year.",
          options: [
            "don't buy",
            "to didn't buy",
            "not to buy"
          ],
          answer: 2,
          why: "\"Decided\" is followed by \"to\", so the negative is \"not to\"."
        }
      ]
    },
    {
      name: "How do I say no without being rude?",
      say: [
        "A bare \"No\" can sound cold. Add a soft word, a thank you, or a short reason. *I'm afraid* here means \"sorry to tell you\", not that you feel fear."
      ],
      tables: [
        {
          cols: [
            "They ask",
            "You say"
          ],
          rows: [
            [
              "Some more rice?",
              "*No, thanks.* I'm full."
            ],
            [
              "Can you come on Sunday?",
              "*I'm afraid I can't.* We have guests."
            ],
            [
              "Is dinner ready?",
              "*Not yet.* Ten more minutes."
            ],
            [
              "Did you like the film?",
              "*Not really.* It was too long."
            ],
            [
              "Could you lend me your bike?",
              "*Sorry, I can't.* I need it today."
            ],
            [
              "Is this seat free?",
              "*Sorry, it isn't.*"
            ]
          ]
        }
      ],
      tip: "In a shop, \"No, thanks. I'm just looking\" is polite, and it ends the talk.",
      to: [
        "requests"
      ],
      try: [
        {
          q: "Your aunt offers more sweets. You are full. Say:",
          options: [
            "I don't want.",
            "No, thanks. They were lovely.",
            "No need."
          ],
          answer: 1,
          why: "A \"thanks\" and a kind word make the \"no\" friendly."
        },
        {
          q: "\"Has the plumber come?\" You still expect him. Say:",
          options: [
            "Not yet.",
            "Not really.",
            "I hope not."
          ],
          answer: 0,
          why: "\"Not yet\" says that it has not happened, but you expect it."
        },
        {
          q: "\"I'm afraid we're closed\" means:",
          options: [
            "We are scared to be closed.",
            "We may be closed.",
            "Sorry, we are closed."
          ],
          answer: 2,
          why: "\"I'm afraid\" is a polite way to start bad news."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I can't find my keys.",
        "There's no milk in the fridge.",
        "Dinner isn't ready yet.",
        "Nobody's answering the door."
      ]
    },
    {
      name: "Shops and restaurants",
      ex: [
        "We didn't order this.",
        "No onions, please.",
        "I don't need a bag, thanks.",
        "It doesn't fit me."
      ]
    },
    {
      name: "Travel and the doctor",
      ex: [
        "This isn't my seat.",
        "I haven't got a ticket yet.",
        "I didn't sleep well last night.",
        "I'm not allergic to anything."
      ]
    },
    {
      name: "At work",
      ex: [
        "I can't join at three.",
        "I don't have the file.",
        "It's not finished yet.",
        "I'm not sure about that date."
      ]
    }
  ],
  talk: {
    title: "A short talk: a call about a wedding",
    lines: [
      [
        "Nisha",
        "You *weren't* at Priya's wedding. What happened?"
      ],
      [
        "Arun",
        "I *didn't get* a seat on the train. And I *don't like* driving at night."
      ],
      [
        "Nisha",
        "Oh no. *Nobody told* me. Did Sanjay go?"
      ],
      [
        "Arun",
        "*I don't think so.* He *wasn't* well."
      ],
      [
        "Nisha",
        "So you *haven't seen* the photos?"
      ],
      [
        "Arun",
        "*Not yet.* I *can't open* the link."
      ],
      [
        "Nisha",
        "Mine *doesn't work either*. Shall we visit them on Sunday?"
      ],
      [
        "Arun",
        "*I'm afraid I can't* this Sunday. How about the next one?"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Saying something is not so, or did not happen",
        r: "Add \"not\" to the helper: isn't, don't, doesn't, didn't, can't, won't.",
        ex: [
          "The fix isn't ready.",
          "The client didn't reply.",
          "I can't open the file."
        ]
      },
      {
        name: "Saying there is none of something",
        r: "Use \"no\" before the noun, or \"not\" with \"any\".",
        ex: [
          "There are no open tickets.",
          "We don't have any budget.",
          "I have no idea."
        ]
      },
      {
        name: "Not at any time, or not on one occasion",
        r: "\"never\" means \"not at any time\", and its verb is positive. For one occasion, say \"didn't\".",
        ex: [
          "I have never used Rust.",
          "He never replies on weekends.",
          "I didn't get the invite on Monday.",
          "\"I never said that.\" (casual speech: a strong denial)"
        ]
      },
      {
        name: "Fewer than all, but not zero",
        r: "Put \"not\" in front of all, every, everyone, many or enough. \"All the tests did not pass\" can be heard two ways, so write \"Not all\" or \"None\".",
        ex: [
          "Not all the tests passed: two failed.",
          "None of the tests passed: every one failed.",
          "Not everyone has access yet."
        ]
      },
      {
        name: "Turning something down without sounding blunt",
        r: "At work, a bare \"No\" or \"Not possible\" sounds blunt. Soften it: \"Not yet\", \"Not really\", \"Not quite\", \"I'm afraid not\", \"I'm not sure\".",
        ex: [
          "\"Is it ready?\" \"Not yet. I need one more hour.\"",
          "\"Can we ship today?\" \"I'm afraid not.\"",
          "That's not quite right: the limit is 50, not 15."
        ]
      },
      {
        name: "Giving a negative opinion",
        r: "Good speakers usually say \"I don't think\", with a positive verb after it.",
        ex: [
          "I don't think we need a meeting.",
          "I don't think it is ready."
        ]
      }
    ],
    no: [
      {
        name: "Not necessary, as against not allowed",
        ex: "You don't have to join the call.",
        t: "must"
      },
      {
        name: "Telling someone not to do something",
        ex: "Don't merge yet.",
        t: "imperative"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      small: "helper",
      neg: "not, no",
      verb: "action",
      what: "the rest"
    },
    frames: [
      {
        tab: "Say it",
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
            "the invite"
          ]
        ],
        end: ".",
        say: "I got the invite.",
        note: "A statement about the past. There is no helper yet."
      },
      {
        tab: "Say no",
        blocks: [
          [
            "who",
            "I"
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
            "get"
          ],
          [
            "what",
            "the invite"
          ]
        ],
        end: ".",
        say: "I didn't get the invite.",
        note: "\"did\" and \"not\" come in before the verb. \"did\" holds the past, so the verb is \"get\". Many say \"didn't got\"."
      },
      {
        tab: "With is",
        blocks: [
          [
            "who",
            "the report"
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
            "ready"
          ]
        ],
        end: ".",
        say: "The report isn't ready.",
        note: "With am, is, are, was or were, \"not\" goes right after that word. There is no \"do\"."
      },
      {
        tab: "can't",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "small",
            "can"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "open"
          ],
          [
            "what",
            "the file"
          ]
        ],
        end: ".",
        say: "I can't open the file.",
        note: "The same with can, will, have and should: \"not\" joins that word. There is no \"do\"."
      },
      {
        tab: "no",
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
            "neg",
            "no"
          ],
          [
            "what",
            "idea"
          ]
        ],
        end: ".",
        say: "I have no idea.",
        note: "\"no\" stands before a noun and means \"not any\". Never \"no any idea\" or \"not idea\"."
      }
    ]
  },
  form: [
    [
      "am, is, are, was, were",
      "add not to that word",
      "The fix isn't ready. They weren't in the office."
    ],
    [
      "I, you, we, they + action",
      "don't + plain verb",
      "I don't use that tool."
    ],
    [
      "he, she, it, one name + action",
      "doesn't + plain verb",
      "She doesn't work on weekends."
    ],
    [
      "an action in the past",
      "didn't + plain verb",
      "He didn't reply."
    ],
    [
      "can, will, have, should, must",
      "add not to that word",
      "I can't join. We haven't started."
    ],
    [
      "no + noun",
      "no = not any",
      "We have no time. We don't have any time."
    ],
    [
      "nobody, nothing, never, none",
      "the verb stays positive",
      "Nobody told me. She never replies."
    ],
    [
      "fewer than all",
      "not all, not every, not many",
      "Not all the tests passed."
    ],
    [
      "to + verb, or an -ing form",
      "not goes in front of it",
      "I decided not to merge. Sorry for not replying."
    ],
    [
      "an opinion",
      "I don't think + a positive verb",
      "I don't think it is ready."
    ],
    [
      "an instruction",
      "Don't + plain verb",
      "Don't merge yet."
    ],
    [
      "short answer",
      "No + pronoun + helper + not",
      "\"Do you agree?\" \"No, I don't.\""
    ]
  ],
  rules: [
    {
      r: "\"Not all\" means fewer than all. \"None\" means zero. \"All the shops are not open\" can be heard two ways, so say \"Not all\" or \"None\".",
      ex: [
        "Not all the shops are open. (some are)",
        "None of the shops are open. (zero)",
        "Not everyone likes spicy food."
      ],
      more: true
    },
    {
      r: "In a question with \"not\", the short form comes before the person. It often shows surprise, so it can sound like blame. For a neutral check, ask without \"not\".",
      ex: [
        "Didn't you lock the door? (I am surprised)",
        "Did you lock the door? (neutral)",
        "Why didn't you wait?"
      ],
      not: "Why you didn't wait?",
      more: true
    },
    {
      r: "Hardly, barely, rarely and seldom already mean \"almost not\" or \"not often\", so they take no \"not\". \"Hardly\" is not the same as \"hard\".",
      ex: [
        "I can hardly hear you.",
        "We rarely eat out.",
        "There is hardly any petrol left."
      ],
      not: "I can't hardly hear you.",
      more: true
    },
    {
      r: "For something that has stopped, say \"not ... any more\" at the end, or \"no longer\" before the verb. American English writes \"anymore\".",
      ex: [
        "We don't live there any more.",
        "He no longer smokes.",
        "The shop is no longer open on Sundays."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In speech, use the short form. The helper is strong and \"n't\" is weak: DID-uhnt, DUZ-uhnt, IZ-uhnt, HAV-uhnt. \"don't\", \"won't\" and \"can't\" are one beat each.",
      ex: [
        "I didn't get it.",
        "It doesn't work.",
        "We haven't started."
      ]
    },
    {
      r: "A full, strong \"not\" sounds as if you are correcting someone, so keep it for that. In formal writing, the full form is normal and neutral.",
      ex: [
        "I did NOT approve that.",
        "We do not store card numbers."
      ]
    },
    {
      r: "Inside a sentence, \"can\" is weak and quick: \"kuhn\". \"can't\" is long and strong: KAHNT in British English, KANT in American. A strong \"can\" may be heard as \"can't\".",
      ex: [
        "I can join at ten, but I can't stay long.",
        "We can't deploy today."
      ]
    },
    {
      r: "\"won't\" has the long \"oh\" of \"don't\". With a short o it becomes \"want\", which changes the meaning. \"weren't\" is one beat: WURNT.",
      ex: [
        "They won't wait.",
        "They want to wait.",
        "We weren't ready."
      ]
    },
    {
      r: "In \"mustn't\" the first t is silent: MUS-uhnt. On a bad line, when the \"not\" matters, say the full form.",
      ex: [
        "You mustn't share the key.",
        "Sorry, I cannot join today."
      ]
    }
  ],
  traps: [
    {
      wrong: "I didn't saw him at the temple.",
      right: "I didn't see him at the temple.",
      note: "\"Didn't\" already shows the past, so the verb stays plain: see. (Step 3)"
    },
    {
      wrong: "My brother don't eat fish.",
      right: "My brother doesn't eat fish.",
      note: "My brother is \"he\", so say \"doesn't\". (Step 2)"
    },
    {
      wrong: "I am not having any brothers.",
      right: "I don't have any brothers.",
      note: "\"Have\" for what is yours takes no -ing, so say no with \"don't\". (Step 2)",
      habit: true
    },
    {
      wrong: "I don't can hear you.",
      right: "I can't hear you.",
      note: "\"Can\" takes the \"not\" itself. Never add \"don't\" to it. (Step 4)"
    },
    {
      wrong: "I have no any idea.",
      right: "I have no idea.",
      note: "Say \"no idea\" or \"not any idea\". The two together are a common habit. (Step 5)",
      habit: true
    },
    {
      wrong: "She didn't tell nobody.",
      right: "She didn't tell anybody.",
      note: "One negative word is enough. After \"didn't\", use the any-words. (Step 6)"
    },
    {
      wrong: "I didn't get any sleep too.",
      right: "I didn't get any sleep either.",
      note: "After a verb with \"not\", \"too\" becomes \"either\". (Step 6)"
    },
    {
      wrong: "Anybody didn't help us.",
      right: "Nobody helped us.",
      note: "Start with \"nobody\", and give the verb no \"not\". (Step 7)",
      habit: true
    },
    {
      wrong: "He told me to don't call after ten.",
      right: "He told me not to call after ten.",
      note: "Before \"to\" and a verb, the word is \"not\", never \"don't\". (Step 9)"
    },
    {
      wrong: "All the guests did not come.",
      right: "Not all the guests came.",
      note: "If some came, say \"Not all\". People may hear the other sentence as \"zero guests\". See Advanced.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "The lift ___ working today.",
      options: [
        "isn't",
        "doesn't",
        "don't"
      ],
      answer: 0,
      why: "\"Working\" goes with \"is\", so the \"not\" joins \"is\": isn't."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Rohan ___ eat meat.",
      options: [
        "don't",
        "doesn't",
        "isn't"
      ],
      answer: 1,
      why: "\"Eat\" is a plain verb and Rohan is \"he\", so: doesn't."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "We didn't ___ the train. (miss)",
      answers: [
        "miss"
      ],
      why: "After \"didn't\" the verb is plain: miss, not missed."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I didn't saw your message.",
      answers: [
        "I didn't see your message.",
        "I haven't seen your message.",
        "I never saw your message."
      ],
      why: "\"Didn't\" shows the past. The verb after it is plain: see."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "Anita",
        "doesn't",
        "work",
        "on",
        "Saturdays"
      ],
      answers: [
        "Anita doesn't work on Saturdays.",
        "On Saturdays Anita doesn't work."
      ],
      why: "\"Doesn't\" goes right before the verb: Anita, doesn't, work."
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "There",
        "is",
        "reason",
        "to",
        "worry",
        "about",
        "him."
      ],
      gap: 2,
      word: "no",
      options: [
        "no",
        "not",
        "any"
      ],
      why: "Before a thing, use \"no\": no reason. \"Any\" needs a \"not\" earlier."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "We don't have no eggs.",
      answers: [
        "We don't have any eggs.",
        "We have no eggs.",
        "We don't have eggs.",
        "We haven't got any eggs.",
        "We haven't any eggs.",
        "We've got no eggs."
      ],
      why: "One negative word in a sentence. After \"don't\", use \"any\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "\"Does Priya know about the party?\" \"No, she ___.\"",
      options: [
        "doesn't",
        "isn't",
        "don't"
      ],
      answer: 0,
      why: "A short answer repeats the helper of the question: does, so \"doesn't\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "\"Have you tried this sweet?\" \"No, I ___.\"",
      answers: [
        "haven't"
      ],
      why: "The question starts with \"have\", so the short answer uses \"haven't\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 8,
      q: "A friend wants to swim in a rough sea. Say gently that it is a bad idea, the way most people do.",
      options: [
        "I'm thinking it's not a good idea.",
        "I don't think it's a good idea.",
        "I don't think it's not a good idea."
      ],
      answer: 1,
      why: "The \"not\" goes on \"think\": it is common and soft. With two negatives, you would say the opposite."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Nobody didn't tell me about the wedding.",
      answers: [
        "Nobody told me about the wedding.",
        "No one told me about the wedding.",
        "Nobody has told me about the wedding.",
        "No one has told me about the wedding.",
        "Nobody had told me about the wedding."
      ],
      why: "\"Nobody\" is already negative, so there is no \"didn't\". The verb takes its past form: told."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "She don't said nothing at dinner.",
      answers: [
        "She didn't say anything at dinner.",
        "She said nothing at dinner.",
        "She doesn't say anything at dinner.",
        "She says nothing at dinner."
      ],
      why: "The past takes \"didn't\" and the plain verb. Use one negative word only: didn't say anything."
    },
    {
      t: "choose",
      stage: 1,
      step: 0,
      q: "Kavita says: \"Not all the guests came.\" What do you know?",
      options: [
        "No guest came.",
        "Some guests did not come.",
        "Every guest came."
      ],
      answer: 1,
      why: "\"Not all\" means fewer than all: some came and some did not. For zero, she would say \"None of the guests came\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"I don't think the landlord will agree.\" What does the speaker believe?",
      options: [
        "The landlord will probably say no.",
        "The landlord will probably say yes.",
        "The speaker has not thought about it."
      ],
      answer: 0,
      why: "The \"not\" stands on \"think\", but it belongs to the second part: the landlord will not agree."
    },
    {
      t: "choose",
      stage: 1,
      step: 0,
      q: "Your wife asks: \"Didn't you pay the electricity bill?\" What do you hear in it?",
      options: [
        "A plain question with no feeling in it.",
        "A request to pay it tomorrow.",
        "Surprise: she expected that you had paid it."
      ],
      answer: 2,
      why: "A question with \"not\" shows that the speaker expected a yes, so it can sound like blame. The neutral form is \"Did you pay it?\""
    },
    {
      t: "choose",
      stage: 1,
      step: 0,
      q: "\"I hardly know my neighbours.\" How well does the speaker know them?",
      options: [
        "Very well, after a lot of effort.",
        "Almost not at all.",
        "Well enough to ask for help."
      ],
      answer: 1,
      why: "\"Hardly\" means \"almost not\". It has nothing to do with \"hard\", and it is already negative."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "Meera missed your call on Monday. It happened once. Which line fits?",
      options: [
        "I don't hear the phone.",
        "I never hear the phone.",
        "I didn't hear the phone."
      ],
      answer: 2,
      why: "\"Didn't\" is for one finished occasion. \"I never hear\" and \"I don't hear\" say that it happens every time."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I am not having time today.",
      answers: [
        "I don't have time today.",
        "I don't have any time today.",
        "I have no time today.",
        "I haven't got time today.",
        "I haven't got any time today.",
        "I won't have time today.",
        "I'm not going to have time today."
      ],
      why: "\"Have\" here is not an action, so it takes no -ing: I don't have time."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "It was raining hard, so we decided ___ go out. (not)",
      answers: [
        "not to",
        "to not"
      ],
      why: "\"Not\" goes in front of \"to\": decided not to go out. \"To not go\" is also heard. \"To don't go\" is never right."
    },
    {
      t: "fix",
      stage: 2,
      step: 0,
      wrong: "Why you didn't tell me about the function?",
      answers: [
        "Why didn't you tell me about the function?",
        "Why did you not tell me about the function?"
      ],
      why: "In a question, \"didn't\" comes before the person: Why didn't you ...?"
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Anybody didn't reply to my message.",
      answers: [
        "Nobody replied to my message.",
        "No one replied to my message.",
        "Nobody has replied to my message.",
        "No one has replied to my message.",
        "None of them replied to my message.",
        "Nobody replies to my message.",
        "Nobody had replied to my message."
      ],
      why: "An any-word cannot come before \"not\". Start with \"Nobody\" and leave out \"didn't\": Nobody replied."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "I haven't seen the film, and Farhan hasn't seen it ___.",
      options: [
        "too",
        "either",
        "also",
        "neither"
      ],
      answer: 1,
      why: "After a verb with \"not\", \"too\" and \"also\" become \"either\". \"Neither\" would be a second negative."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "Sorry,",
        "I",
        "can",
        "hear",
        "you."
      ],
      gap: 3,
      word: "hardly",
      options: [
        "hardly",
        "hard",
        "no"
      ],
      why: "\"hardly\" means \"almost not\". It goes after the first helper: can hardly hear."
    },
    {
      t: "match",
      stage: 2,
      step: 6,
      left: [
        "I don't have any idea.",
        "We didn't see anyone.",
        "She doesn't ever call.",
        "There isn't anything to eat."
      ],
      right: [
        "I have no idea.",
        "We saw no one.",
        "She never calls.",
        "There is nothing to eat."
      ],
      why: "Each pair says the same thing: \"not\" with an any-word, or one negative word alone. Never the two together."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "I",
        "don't",
        "think",
        "we",
        "need",
        "another",
        "blanket"
      ],
      answers: [
        "I don't think we need another blanket."
      ],
      why: "With \"think\", the \"not\" usually moves forward: I don't think we need. \"I think we don't need another blanket\" is also correct."
    },
    {
      t: "dictate",
      stage: 3,
      step: 4,
      say: "We can't come on Friday.",
      why: "Listen for the long, strong vowel: that is \"can't\". A quick, weak \"can\" means yes."
    },
    {
      t: "dictate",
      stage: 3,
      step: 4,
      say: "She won't want to wait.",
      why: "\"Won't\" has the long \"oh\" of \"don't\". \"Want\" has a short o."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A client call. Daniel asks if the fix will be live today. It will not: testing ends tomorrow. Say no without sounding blunt.",
      plain: "No. Not possible today.",
      answers: [
        "I'm afraid it won't be live until tomorrow.",
        "I'm afraid not. Testing ends tomorrow.",
        "Not today, I'm afraid. We finish testing tomorrow.",
        "Unfortunately, it won't be live today. Testing ends tomorrow."
      ],
      need: [
        {
          label: "Soften the no: \"I'm afraid\", \"unfortunately\", \"sorry\" or \"not yet\"",
          any: [
            "i am afraid",
            "unfortunately",
            "not yet",
            "not quite",
            "sorry"
          ]
        },
        {
          label: "Say when it will be live: tomorrow",
          any: [
            "tomorrow"
          ]
        }
      ],
      avoid: [
        {
          label: "Not the bare \"Not possible\"",
          begins: [
            "not possible",
            "no not possible"
          ]
        },
        {
          label: "No \"only\" after the day",
          any: [
            "tomorrow only",
            "today only"
          ]
        }
      ],
      bad: [
        "No, not possible today.",
        "It is not possible today, tomorrow only.",
        "No. Tomorrow."
      ],
      why: "\"I'm afraid\" and \"unfortunately\" warn the listener that a no is coming. The new time turns the no into a plan.",
      step: 10
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A design review. Asha proposes a second cache. You believe it will not fix the slow page. Disagree gently: put the \"not\" on \"think\" or \"sure\".",
      plain: "It will not work.",
      answers: [
        "I don't think it will fix the slow page.",
        "I'm not sure a second cache will fix the slow page.",
        "I don't think a second cache will help here."
      ],
      need: [
        {
          label: "Put the \"not\" on think, sure or convinced",
          any: [
            "i do not think",
            "i am not sure",
            "i am not convinced",
            "i do not believe",
            "i am not certain",
            "i do not feel",
            "i do not expect",
            "i doubt",
            "i would not say",
            "not sure",
            "not so sure",
            "not convinced",
            "not certain",
            "i wonder if",
            "i wonder whether"
          ]
        }
      ],
      bad: [
        "It will not work.",
        "No, it will not fix the slow page.",
        "I think it will not work."
      ],
      why: "\"I don't think\" and \"I'm not sure\" disagree with the idea and leave room for the other person. \"It will not work\" closes the talk.",
      step: 8
    },
    {
      t: "build",
      stage: 3,
      step: 6,
      start: "I got the invitation.",
      why: "After \"didn't\", \"got\" goes back to \"get\". \"Too\" becomes \"either\", and \"nobody\" takes no \"not\".",
      steps: [
        {
          add: "didn't",
          answers: [
            "I didn't get the invitation."
          ],
          bad: [
            "I didn't got the invitation.",
            "I not got the invitation."
          ]
        },
        {
          add: "either",
          answers: [
            "I didn't get the invitation either."
          ],
          bad: [
            "I didn't get the invitation too.",
            "I also didn't got the invitation."
          ]
        },
        {
          add: "nobody told me",
          answers: [
            "I didn't get the invitation either, and nobody told me about it.",
            "I didn't get the invitation either, and nobody told me.",
            "I didn't get the invitation either. Nobody told me about it.",
            "I didn't get the invitation either. Nobody told me."
          ],
          bad: [
            "I didn't get the invitation either, and nobody didn't tell me.",
            "I didn't get the invitation either, and anybody didn't tell me."
          ]
        }
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "I amn't hungry.",
      answers: [
        "I'm not hungry.",
        "I am not hungry."
      ],
      why: "With \"I\", only one short form exists: I'm not."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "My parents ___ at home now. They are at the temple.",
      answers: [
        "aren't",
        "are not",
        "'re not"
      ],
      why: "\"At home\" says where they are, and \"my parents\" is \"they\": aren't."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "We are not know his number.",
      answers: [
        "We don't know his number.",
        "We didn't know his number."
      ],
      why: "\"Know\" is a plain verb, so say no with \"don't\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "The food ___ good, so we left early. (not, past)",
      answers: [
        "wasn't",
        "was not"
      ],
      why: "\"Good\" says how the food was. The food is \"it\", so use \"wasn't\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "they",
        "didn't",
        "have",
        "a",
        "table",
        "for",
        "six"
      ],
      answers: [
        "They didn't have a table for six."
      ],
      why: "After \"didn't\", \"had\" goes back to \"have\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My son doesn't can swim yet.",
      answers: [
        "My son can't swim yet.",
        "My son cannot swim yet."
      ],
      why: "\"Can\" takes the \"not\" itself, for every person."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "No any shops are open today.",
      answers: [
        "No shops are open today.",
        "No shop is open today.",
        "There are no shops open today.",
        "There aren't any shops open today.",
        "None of the shops are open today.",
        "None of the shops is open today."
      ],
      why: "Use \"no\" alone before the thing. \"No\" and \"any\" never go together."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "This tea is ___ hot enough. (no or not?)",
      answers: [
        "not"
      ],
      why: "\"Hot\" says how the tea is, so use \"not\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "There aren't ___ seats left in this row. (zero)",
      answers: [
        "any"
      ],
      why: "After a verb with \"not\", use \"any\". \"No\" would be a second negative."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "The doctor asked me to don't lift heavy things.",
      answers: [
        "The doctor asked me not to lift heavy things.",
        "The doctor asked me to not lift heavy things.",
        "The doctor told me not to lift heavy things."
      ],
      why: "Before \"to\" and a verb, use \"not\": asked me not to lift."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "I am sorry for ___ calling you back.",
      answers: [
        "not"
      ],
      why: "Before an -ing word, use \"not\" alone."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "try",
        "not",
        "to",
        "be",
        "late",
        "tomorrow"
      ],
      answers: [
        "Try not to be late tomorrow."
      ],
      why: "\"Not\" goes in front of \"to\": try not to be late.",
      also: [
        "Tomorrow try not to be late."
      ]
    },
    {
      t: "fill",
      stage: 3,
      step: 10,
      q: "\"Can you help me move on Saturday?\" \"I'm ___ I can't. I'll be in Pune.\" (one word)",
      answers: [
        "afraid",
        "sorry"
      ],
      why: "\"I'm afraid\" makes the \"no\" soft. It means \"sorry to tell you\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "\"Have the guests arrived?\" \"Not ___. They're on the way.\"",
      answers: [
        "yet"
      ],
      why: "\"Not yet\" says that it has not happened, but you expect it."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Your friend invites you to a trip this weekend and you cannot go. Write a kind reply: say no, give the reason, say what you do not have or have not done, and suggest something else.",
      min: 4,
      checklist: [
        "don't, didn't, can't or haven't, each with the right verb form",
        "One negative word in each sentence",
        "A soft no: \"I'm afraid\", \"Sorry\" or \"I don't think\""
      ],
      model: "Thanks for asking me! I'm afraid I can't come this weekend. My parents aren't well, and there is nobody else at home with them. I haven't bought good shoes either, so I don't think I'm ready for a long walk. I hope it doesn't rain on you. Why don't we go together next month?"
    },
    {
      kind: "speak",
      ask: "Say no to three things this week, each one softened: a call you cannot join, a deadline that will not work, and an idea you do not agree with.",
      secs: 45,
      checklist: [
        "Each no has a softener: \"I'm afraid\", \"I don't think\", \"I'm not sure\"",
        "\"can't\" and \"won't\" are long and strong",
        "Each no comes with a reason or another option"
      ],
      model: "I'm afraid I can't join the three o'clock call: I have a client demo then. I don't think Friday will work for the release, because the tests aren't finished. Could we say Tuesday? And I'm not sure about the second cache. I don't think it fixes the real problem."
    }
  ],
  probe: [
    4,
    12,
    21
  ],
  see: [
    "t:be",
    "t:present",
    "t:past",
    "t:ask",
    "t:tags",
    "t:imperative",
    "t:all-each",
    "t:also-only",
    "l:state-verbs",
    "u:sp-say-no",
    "u:sn-short-forms",
    "u:sn-weak-forms"
  ],
  advPractice: [
    13,
    15,
    16,
    20,
    23
  ]
};
