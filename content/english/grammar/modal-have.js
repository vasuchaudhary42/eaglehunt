// Grammar topic "modal-have". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Home of: should have, shouldn't have, could have, must have, can't have, might have, needn't have (against didn't
// need to), would have (a pointer to the if topics), their weak forms in speech, and retro and post-mortem language.
module.exports = {
  v: 2,
  id: "modal-have",
  name: "Past modals: should have, could have, must have",
  title: "should have, could have, must have, might have, needn't have",
  level: "next",
  needs: [
    "must",
    "verbs3"
  ],
  hook: "To look back, add have + the third form: I should have called. She must have left. It might have rained. \"Have\" never changes, and it is never \"of\".",
  use: "To talk about a past mistake, a missed chance, or something in the past that you did not see but can guess.",
  glance: {
    cols: [
      "What you mean",
      "Say",
      "Example"
    ],
    rows: [
      [
        "The right thing, but I didn't do it",
        "*should have*",
        "I *should have* called."
      ],
      [
        "I did it, and it was wrong",
        "*shouldn't have*",
        "I *shouldn't have* shouted."
      ],
      [
        "It was possible, but I didn't do it",
        "*could have*",
        "I *could have* walked."
      ],
      [
        "Sure it happened",
        "*must have*",
        "She *must have* left."
      ],
      [
        "Sure it did not happen",
        "*can't have*",
        "She *can't have* left."
      ],
      [
        "Perhaps it happened",
        "*might have*",
        "She *might have* left."
      ],
      [
        "Only imagined",
        "*would have*",
        "I *would have* helped."
      ]
    ]
  },
  steps: [
    {
      name: "What does should have mean?",
      say: [
        "It looks back at a mistake. *I should have* means: it was the right thing, but I did not do it. *I shouldn't have* means: I did it, and it was wrong. The past cannot change now."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What really happened"
          ],
          rows: [
            [
              "I *should have brought* a jacket.",
              "I did not bring one. I am cold."
            ],
            [
              "We *should have left* earlier.",
              "We left late."
            ],
            [
              "I *shouldn't have eaten* so much.",
              "I ate too much."
            ],
            [
              "You *shouldn't have told* him.",
              "You told him."
            ]
          ]
        },
        {
          title: "Advice for now, or a past mistake?",
          cols: [
            "Now or later",
            "Past mistake"
          ],
          rows: [
            [
              "You *should see* a doctor.",
              "You *should have seen* a doctor last week."
            ],
            [
              "We *should book* early.",
              "We *should have booked* early."
            ]
          ]
        }
      ],
      not: {
        wrong: "I am sorry. I should call you yesterday.",
        right: "I am sorry. I should have called you yesterday."
      },
      to: [
        "must"
      ],
      try: [
        {
          q: "\"We should have taken the metro.\" Did they take the metro?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "\"Should have\" looks back at the right thing that did not happen."
        },
        {
          q: "\"She shouldn't have bought that car.\" Does she have the car?",
          options: [
            "Yes",
            "No"
          ],
          answer: 0,
          why: "\"Shouldn't have\" means that it happened, and it was a mistake."
        },
        {
          q: "The film was very bad. We ___ at home.",
          options: [
            "should stay",
            "should have stayed"
          ],
          answer: 1,
          why: "The film is over, so you look back: should have stayed."
        }
      ]
    },
    {
      name: "What comes after should, could or must?",
      say: [
        "Always *have*, then the third form: *gone, seen, eaten*. It is *have* for every person, also he and she. In speech it is short: *should've*. It sounds like \"of\", but never write \"of\"."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Word + have",
            "Third form"
          ],
          rows: [
            [
              "I",
              "should *have*",
              "*called*."
            ],
            [
              "She",
              "should *have*",
              "*waited*."
            ],
            [
              "They",
              "must *have*",
              "*gone* out."
            ],
            [
              "It",
              "might *have*",
              "*broken*."
            ]
          ]
        },
        {
          title: "Third forms you need every day",
          cols: [
            "Verb",
            "Third form"
          ],
          rows: [
            [
              "go, do, see",
              "*gone, done, seen*"
            ],
            [
              "take, give, eat",
              "*taken, given, eaten*"
            ],
            [
              "forget, leave, tell",
              "*forgotten, left, told*"
            ],
            [
              "be",
              "*been*"
            ]
          ]
        }
      ],
      not: {
        wrong: "She should has waited.",
        right: "She should have waited."
      },
      to: [
        "verbs3"
      ],
      try: [
        {
          q: "He must have ___ his keys.",
          options: [
            "forgot",
            "forget",
            "forgotten"
          ],
          answer: 2,
          why: "After \"have\" comes the third form: forget, forgot, forgotten."
        },
        {
          q: "My sister should ___ us.",
          options: [
            "has told",
            "have told",
            "told"
          ],
          answer: 1,
          why: "After \"should\" it is always \"have\", also for she."
        },
        {
          q: "How do you write what you hear as \"should of\"?",
          options: [
            "should've",
            "should of"
          ],
          answer: 0,
          why: "The sound is a weak \"have\". Write \"should have\" or \"should've\"."
        }
      ]
    },
    {
      name: "How do I say no, and how do I ask?",
      say: [
        "For no, put *not* before *have*: *shouldn't have*. For a question, move *should* or *could* before the person. *Have* stays in its place."
      ],
      tables: [
        {
          cols: [
            "Say no",
            "Ask"
          ],
          rows: [
            [
              "I *shouldn't have* paid so much.",
              "What *should* I *have* paid?"
            ],
            [
              "We *couldn't have* known.",
              "How *could* we *have* known?"
            ],
            [
              "He *might not have* seen it.",
              "*Could* he *have* missed it?"
            ],
            [
              "It *wouldn't have* helped.",
              "*Would* it *have* helped?"
            ]
          ]
        },
        {
          title: "Short answers",
          cols: [
            "Question",
            "Answer"
          ],
          rows: [
            [
              "*Should* I *have* asked?",
              "Yes, you *should have*."
            ],
            [
              "*Could* you *have* waited?",
              "No, I *couldn't have*."
            ]
          ]
        }
      ],
      not: {
        wrong: "What I should have done?",
        right: "What should I have done?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Where should we have turned?",
            "Where we should have turned?",
            "Where should have we turned?"
          ],
          answer: 0,
          why: "\"Should\" comes before the person, and \"have\" comes after."
        },
        {
          q: "I ___ that last cup of coffee.",
          options: [
            "shouldn't have drunk",
            "should haven't drunk"
          ],
          answer: 0,
          why: "\"Not\" joins \"should\", not \"have\"."
        },
        {
          q: "\"Should I have paid cash?\" \"Yes, you ___.\"",
          options: [
            "should have",
            "have should"
          ],
          answer: 0,
          why: "The answer keeps the same two words in the same order."
        }
      ]
    },
    {
      name: "What does could have mean?",
      say: [
        "*Could have* means that it was possible, but it did not happen. Use it for a chance that you missed, or for a danger that passed. It is softer than \"should have\"."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "A missed chance",
              "I *could have studied* in London, but I stayed at home."
            ],
            [
              "A better way",
              "You *could have asked* me for help."
            ],
            [
              "A danger that passed",
              "Be careful! You *could have fallen*."
            ],
            [
              "It was not possible",
              "I *couldn't have finished* it alone."
            ]
          ]
        },
        {
          title: "could, or could have?",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "I *could swim* when I was six.",
              "I was able to do it."
            ],
            [
              "I *could have swum* today.",
              "I had the chance, but I did not swim."
            ]
          ]
        }
      ],
      not: {
        wrong: "We could took a cab, but we walked.",
        right: "We could have taken a cab, but we walked."
      },
      to: [
        "can"
      ],
      try: [
        {
          q: "\"I could have been a singer.\" Is the speaker a singer?",
          options: [
            "No",
            "Yes"
          ],
          answer: 0,
          why: "It was possible, but it did not happen."
        },
        {
          q: "That was close! The glass ___ your foot.",
          options: [
            "could cut",
            "could have cut"
          ],
          answer: 1,
          why: "The danger has passed, and nothing happened: could have cut."
        },
        {
          q: "Why did you walk? You ___ me. I was at home.",
          options: [
            "could have called",
            "can have called"
          ],
          answer: 0,
          why: "It was possible to call, but you did not: could have."
        }
      ]
    },
    {
      name: "I'm sure it happened: must have, can't have",
      say: [
        "You did not see it, but the signs tell you. For a sure yes, say *must have*. For a sure no, say *can't have* or *couldn't have*."
      ],
      tables: [
        {
          cols: [
            "The sign now",
            "Your guess about the past"
          ],
          rows: [
            [
              "The road is wet.",
              "It *must have rained*."
            ],
            [
              "The cake is gone.",
              "The kids *must have eaten* it."
            ],
            [
              "His lunch is still here.",
              "He *can't have eaten*."
            ],
            [
              "Her phone was off all day.",
              "She *can't have seen* the message."
            ]
          ]
        },
        {
          title: "Now, or in the past?",
          cols: [
            "A guess about now",
            "A guess about the past"
          ],
          rows: [
            [
              "He *must be* ill.",
              "He *must have been* ill last week."
            ],
            [
              "It *can't be* true.",
              "It *can't have been* true."
            ]
          ],
          note: "Some native speakers also say \"mustn't have\" for a sure no. \"Can't have\" is clear everywhere."
        }
      ],
      not: {
        wrong: "They must went home.",
        right: "They must have gone home."
      },
      to: [
        "ought-need"
      ],
      try: [
        {
          q: "The plates are clean. Somebody ___ them.",
          options: [
            "must wash",
            "must have washed"
          ],
          answer: 1,
          why: "The washing is in the past, and the clean plates are the sign."
        },
        {
          q: "The food is still hot. He ___ long ago.",
          options: [
            "can't have left",
            "must have left"
          ],
          answer: 0,
          why: "The hot food shows that he left just now. So \"long ago\" is impossible: can't have."
        },
        {
          q: "All our clocks stopped at noon yesterday. There ___ a power cut.",
          options: [
            "must be",
            "must have been"
          ],
          answer: 1,
          why: "Yesterday is over, so the guess is about the past: must have been."
        }
      ]
    },
    {
      name: "Perhaps it happened: might have, may have",
      say: [
        "When you are not sure, say *might have*, *may have* or *could have*. All three mean perhaps. Never say \"can have\" here. For perhaps not, say *might not have* or *may not have*."
      ],
      tables: [
        {
          title: "How sure are you?",
          cols: [
            "How sure",
            "Say"
          ],
          rows: [
            [
              "I know",
              "He *missed* the train."
            ],
            [
              "Sure, from the signs",
              "He *must have missed* the train."
            ],
            [
              "Perhaps",
              "He *might have missed* the train."
            ],
            [
              "Perhaps not",
              "He *might not have heard* the bell."
            ],
            [
              "Sure: no",
              "He *can't have heard* the bell."
            ]
          ]
        }
      ],
      not: {
        wrong: "Where is she? She can have gone to the bank.",
        right: "Where is she? She might have gone to the bank."
      },
      try: [
        {
          q: "I'm not sure, but I ___ my wallet in the cab.",
          options: [
            "must have left",
            "might have left"
          ],
          answer: 1,
          why: "\"I'm not sure\" means perhaps: might have."
        },
        {
          q: "\"They may not have received the card.\" What does the speaker think?",
          options: [
            "Perhaps it did not reach them.",
            "I am sure that it did not reach them."
          ],
          answer: 0,
          why: "\"May not have\" means perhaps not. For a sure no, say \"can't have\"."
        },
        {
          q: "Which one is the strongest?",
          options: [
            "He could have forgotten.",
            "He must have forgotten.",
            "He may have forgotten."
          ],
          answer: 1,
          why: "\"Must have\" means that you are sure. The others mean perhaps."
        }
      ]
    },
    {
      name: "had to, or must have?",
      say: [
        "*Had to* is a fact: it was necessary. *Must have* is your guess about the past. Both are the past of \"must\": *had to* for a duty, *must have* for a guess."
      ],
      tables: [
        {
          cols: [
            "A fact: had to",
            "A guess: must have"
          ],
          rows: [
            [
              "Rohan *had to leave* early. He told me.",
              "Rohan *must have left* early. His chair is empty."
            ],
            [
              "I *had to pay* twice.",
              "I *must have paid* twice. Look at my bill."
            ],
            [
              "She *didn't have to wait*.",
              "She *can't have waited* long."
            ]
          ]
        }
      ],
      tip: "Ask yourself: do I know it? \"Had to\". Am I guessing from the signs? \"Must have\".",
      to: [
        "must"
      ],
      try: [
        {
          q: "My car broke down, so I ___ a taxi.",
          options: [
            "had to take",
            "must have taken"
          ],
          answer: 0,
          why: "It was necessary, and you know it, because you did it."
        },
        {
          q: "I can't find my glasses. I ___ them at home.",
          options: [
            "had to leave",
            "must have left"
          ],
          answer: 1,
          why: "You did not see it happen. You guess it: must have left."
        },
        {
          q: "\"She had to sell her house.\" Is it a guess?",
          options: [
            "No, it is a fact.",
            "Yes, from the signs."
          ],
          answer: 0,
          why: "\"Had to\" tells you what was necessary. It is not a guess."
        }
      ]
    },
    {
      name: "What does would have mean?",
      say: [
        "*Would have* is a past that is only imagined: it did not happen. After it, people wait for *but* or *if*. After *if*, say *had*, not \"would have\"."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What really happened"
          ],
          rows: [
            [
              "I *would have come*, but I was ill.",
              "I did not come."
            ],
            [
              "I *would have cooked* more if I *had known*.",
              "I did not know, so I cooked little."
            ],
            [
              "The bus *would have been* cheaper.",
              "We did not take the bus."
            ]
          ]
        },
        {
          title: "When you think that it did happen",
          cols: [
            "Common in India",
            "Clear everywhere"
          ],
          rows: [
            [
              "You would have heard the news.",
              "You *have probably heard* the news."
            ],
            [
              "As you would have seen ...",
              "As you *may have seen* ..."
            ]
          ],
          note: "In India \"would have\" often means \"probably did\". In other countries, many people hear \"but did not\". You may also hear \"If I would have known\" in casual talk. Careful speakers say \"If I had known\"."
        }
      ],
      not: {
        wrong: "I would called you, but my phone was dead.",
        right: "I would have called you, but my phone was dead."
      },
      to: [
        "if-mixed"
      ],
      try: [
        {
          q: "\"I would have bought it, but it was too small.\" Did the speaker buy it?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "\"Would have\" is imagined, and \"but\" gives the real reason."
        },
        {
          q: "If you ___ me, I would have helped.",
          options: [
            "had asked",
            "would have asked"
          ],
          answer: 0,
          why: "After \"if\", use \"had\" + the third form."
        },
        {
          q: "A friend's photo was in the paper. You think that your mother saw it. Which is clear in every country?",
          options: [
            "You would have seen the photo.",
            "You have probably seen the photo."
          ],
          answer: 1,
          why: "\"Would have seen\" can mean \"but you did not\". \"Have probably seen\" is clear."
        }
      ]
    },
    {
      name: "needn't have, or didn't need to?",
      say: [
        "*You needn't have* means: you did it, but there was no need. *I didn't need to* only says that there was no need, and usually I did not do it."
      ],
      tables: [
        {
          cols: [
            "Say",
            "What happened"
          ],
          rows: [
            [
              "You *needn't have brought* a gift.",
              "You brought one. That was kind."
            ],
            [
              "We *needn't have hurried*.",
              "We hurried, but the train was late."
            ],
            [
              "I *didn't need to hurry*, so I had tea.",
              "I did not hurry."
            ],
            [
              "We *didn't have to pay*.",
              "We did not pay."
            ]
          ],
          note: "American speakers say \"You didn't need to bring a gift\" also when you brought one."
        }
      ],
      not: {
        wrong: "You needn't have to come yesterday.",
        right: "You needn't have come yesterday."
      },
      try: [
        {
          q: "\"You needn't have ironed my shirt.\" Is the shirt ironed?",
          options: [
            "Yes",
            "No"
          ],
          answer: 0,
          why: "\"Needn't have\" means that it was done, but there was no need."
        },
        {
          q: "The doctor said I was fine, so I ___ any medicine. I bought nothing.",
          options: [
            "needn't have bought",
            "didn't need to buy"
          ],
          answer: 1,
          why: "You bought nothing, so: didn't need to buy."
        },
        {
          q: "We took three sweaters each, but it was hot. We ___ them.",
          options: [
            "needn't have taken",
            "needn't take"
          ],
          answer: 0,
          why: "You took them for nothing, and it is in the past: needn't have taken."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Small mistakes",
      ex: [
        "I should have brought an umbrella.",
        "I shouldn't have said that.",
        "We should have turned left.",
        "You could have told me!"
      ]
    },
    {
      name: "Guessing",
      ex: [
        "I must have left it in the car.",
        "She can't have gone far.",
        "They might have forgotten.",
        "He must have been very tired."
      ]
    },
    {
      name: "Kind words",
      ex: [
        "You shouldn't have! (for a gift)",
        "You needn't have waited for me.",
        "I couldn't have managed alone.",
        "It could have been worse."
      ]
    },
    {
      name: "At work",
      ex: [
        "We should have asked them earlier.",
        "The mail might have gone to spam.",
        "I must have missed your message.",
        "What could we have done better?"
      ]
    }
  ],
  talk: {
    title: "A short talk: the missing passport",
    lines: [
      [
        "Sunita",
        "My passport isn't in my bag! I *must have left* it at home."
      ],
      [
        "George",
        "You *can't have left* it. I saw it in the cab."
      ],
      [
        "Sunita",
        "Then it *might have fallen* out when I paid."
      ],
      [
        "George",
        "We *should have checked* the seat. *Could* you *have put* it in your coat?"
      ],
      [
        "Sunita",
        "No, I looked. Oh, I *shouldn't have packed* so late last night."
      ],
      [
        "George",
        "Wait. What is this in my pocket?"
      ],
      [
        "Sunita",
        "My passport! You *could have told* me!"
      ],
      [
        "George",
        "Sorry! You gave it to me at the gate. I *must have forgotten*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A mistake, looking back",
        r: "\"should have\" means it was the right thing, and it did not happen. \"shouldn't have\" means it happened, and it was a mistake.",
        ex: [
          "I should have checked the logs first.",
          "We should have told the client on Monday.",
          "We shouldn't have changed the retry count on release day."
        ]
      },
      {
        name: "A missed chance, or a near miss",
        r: "\"could have\" means it was possible, and it did not happen. It is softer than \"should have\", and it also names a danger that passed.",
        ex: [
          "I could have asked earlier.",
          "We could have caught it in review.",
          "That query could have deleted the whole table."
        ]
      },
      {
        name: "Working out what happened",
        r: "For a sure guess say \"must have\", and for a sure \"no\" say \"can't have\" or \"couldn't have\". You did not see it: you reason from the signs.",
        ex: [
          "The cron job must have run twice: every row is doubled.",
          "She can't have seen the alert: she was on a flight.",
          "It couldn't have been the deploy."
        ]
      },
      {
        name: "Not sure what happened",
        r: "Say \"might have\", \"may have\" or \"could have\", never \"can have\". \"might not have\" means \"perhaps not\".",
        ex: [
          "The cable might have come loose.",
          "He may have missed the email.",
          "They might not have seen the ticket yet."
        ]
      },
      {
        name: "A result that never came",
        r: "\"would have\" names a past result that is only imagined.",
        ex: [
          "A canary release would have caught it.",
          "I would have joined, but I was on another call."
        ]
      },
      {
        name: "Done, but there was no need",
        r: "\"needn't have\" means you did it, and there was no need. \"didn't need to\" only says there was no need, and often you did not do it.",
        ex: [
          "You needn't have come in: the release moved to Monday.",
          "I didn't need to come in, so I worked from home."
        ]
      },
      {
        name: "A retro, without blaming anyone",
        r: "Say \"we\" and name the missing safeguard. \"You should have\" points at a person, and people stop sharing facts.",
        ex: [
          "We should have had an alert for this.",
          "The change should have been reviewed.",
          "What should we have done differently?"
        ]
      }
    ],
    no: [
      {
        name: "A duty in the past, a known fact",
        ex: "Rohan had to leave early.",
        t: "must"
      },
      {
        name: "Advice for now",
        ex: "We should test it on staging first.",
        t: "must"
      },
      {
        name: "A guess about now",
        ex: "It must be the cache.",
        t: "ought-need"
      },
      {
        name: "A real success in the past",
        ex: "I managed to fix it last night.",
        t: "can"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "should have",
        say: "We should have tested it.",
        note: "The past cannot change. From now you look back: the right thing did not happen.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "no test"
          },
          {
            k: "link",
            from: -2,
            to: 0,
            label: "regret now"
          }
        ]
      },
      {
        tab: "could have",
        say: "We could have caught it in review.",
        note: "It was possible then, and it did not happen. Softer than \"should have\": a chance, not a duty.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "a chance, missed"
          },
          {
            k: "link",
            from: -2,
            to: 0
          }
        ]
      },
      {
        tab: "must have",
        say: "The deploy must have removed the index.",
        note: "You did not see it happen. The signs you have now make you sure that it did.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "what happened?"
          },
          {
            k: "link",
            from: -2,
            to: 0,
            label: "sure guess now"
          }
        ]
      },
      {
        tab: "can't have",
        say: "It can't have been the config change.",
        note: "A sure \"no\" about the past: the config changed after the errors began.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "errors begin"
          },
          {
            k: "point",
            at: -1,
            label: "config change"
          }
        ]
      },
      {
        tab: "needn't have",
        say: "You needn't have printed the slides.",
        note: "It was done, and there was no need: the slides are on the screen.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "printed: no need"
          },
          {
            k: "link",
            from: -2,
            to: 0
          }
        ]
      }
    ]
  },
  form: [
    [
      "a mistake: it did not happen",
      "should have + third form",
      "We should have tested it on staging."
    ],
    [
      "a mistake: it happened",
      "shouldn't have + third form",
      "We shouldn't have deployed on Friday."
    ],
    [
      "a missed chance",
      "could have + third form",
      "I could have asked earlier."
    ],
    [
      "a sure guess about the past",
      "must have + third form",
      "The cron job must have run twice."
    ],
    [
      "sure it did not happen",
      "can't have / couldn't have + third form",
      "She can't have seen the email."
    ],
    [
      "a possible past",
      "might have / may have / could have + third form",
      "The cable might have come loose."
    ],
    [
      "done, but there was no need",
      "needn't have + third form",
      "You needn't have come in today."
    ],
    [
      "an imagined past result",
      "would have + third form",
      "A canary release would have caught it."
    ],
    [
      "question",
      "should / could + person + have + third form",
      "What should we have done differently?"
    ],
    [
      "the thing first",
      "should have been + third form",
      "The change should have been reviewed."
    ],
    [
      "in speech",
      "should've, could've, would've, must've",
      "We should've checked. (SHUUD-uhv)"
    ]
  ],
  rules: [
    {
      r: "\"should have\" also says what you expected by now. Something normal has not happened yet.",
      ex: [
        "The email should have arrived by now.",
        "The job should have finished an hour ago."
      ],
      more: true
    },
    {
      r: "\"couldn't have\" + \"without\" is a warm way to thank someone. \"couldn't have known\" clears people of blame.",
      ex: [
        "I couldn't have done it without you.",
        "We couldn't have known about the outage."
      ],
      more: true
    },
    {
      r: "For a danger that did not happen, say \"could have\" or \"might have\". \"may have\" means you still do not know.",
      ex: [
        "You might have lost the data. (you did not)",
        "He may have lost the data. (we are still checking)"
      ],
      more: true
    },
    {
      r: "\"needn't have\" is British: Americans say \"didn't need to\" for both meanings. For a sure \"no\", Americans also say \"must not have\". \"ought to have\" means \"should have\", and is rare.",
      ex: [
        "You didn't need to do that. (American, for both meanings)",
        "He must not have seen it. (also American)"
      ],
      more: true
    },
    {
      r: "When the thing comes first, say \"have been\" + the third form.",
      ex: [
        "The milk should have been in the fridge.",
        "The door should have been locked.",
        "My bag must have been stolen."
      ],
      more: true
    },
    {
      r: "When something went wrong for a group, say \"we\", not \"you\". \"You should have\" sounds like blame, and people stop listening.",
      ex: [
        "We should have called first.",
        "What should we have done differently?"
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In speech the \"have\" is weak: uhv. \"should have\" is SHUUD-uhv, and in chat people write \"should've\".",
      ex: [
        "We should've tested it. (SHUUD-uhv)",
        "I could've asked. (KUUD-uhv)",
        "It must've failed. (MUS-tuhv)",
        "She might've left. (MY-tuhv)"
      ]
    },
    {
      r: "In fast speech the v drops too: SHUUD-uh, KUUD-uh, WUUD-uh. You will hear \"shoulda\" and \"coulda\". Understand them, and do not write them at work.",
      ex: [
        "We should have checked. (you hear: SHUUD-uh)",
        "We should have checked. (written)"
      ]
    },
    {
      r: "The weak \"have\" sounds like \"of\", but it is never spelled \"of\". \"should of\" is a spelling slip that native speakers make too.",
      ex: [
        "You should've told me.",
        "You should have told me."
      ]
    },
    {
      r: "With \"not\" there are three quick beats, the first one strong: SHUUD-uhnt-uhv, KUUD-uhnt-uhv.",
      ex: [
        "We shouldn't have merged it.",
        "It couldn't have been the cache."
      ]
    },
    {
      r: "The stress goes on the main verb, never on \"have\". Only at the end of a short answer is \"have\" full: HAV.",
      ex: [
        "We should've TESTED it.",
        "\"Did you take a backup?\" \"No, but I SHOULD have.\""
      ]
    },
    {
      r: "\"must have been\" runs together: MUS-tuhv-bin. \"been\" is short, like \"bin\".",
      ex: [
        "It must have been the cache.",
        "There must have been a timeout."
      ]
    }
  ],
  traps: [
    {
      wrong: "I should told you before.",
      right: "I should have told you before.",
      note: "To look back, you need \"have\" between \"should\" and the third form. (Step 2)"
    },
    {
      wrong: "He must have went to the gym.",
      right: "He must have gone to the gym.",
      note: "After \"have\" comes the third form: gone, seen, taken. (Step 2)"
    },
    {
      wrong: "My father should has rested.",
      right: "My father should have rested.",
      note: "After should, could, must and might it is always \"have\", for every person. (Step 2)"
    },
    {
      wrong: "You should of seen her face!",
      right: "You should have seen her face!",
      note: "The weak \"have\" sounds like \"of\". Write \"have\", or \"should've\". (Step 2)"
    },
    {
      wrong: "As you would have noticed, we have painted the house.",
      right: "As you have probably noticed, we have painted the house.",
      note: "In India \"would have\" often means \"probably did\". Elsewhere it can mean \"but did not\". (Step 8)",
      habit: true
    },
    {
      wrong: "If I would have known, I would have brought some food.",
      right: "If I had known, I would have brought some food.",
      note: "After \"if\", say \"had\" + the third form. \"If I would have\" is heard in casual talk, but not in careful English. (Step 8)",
      habit: true
    },
    {
      wrong: "She can't heard the bell.",
      right: "She can't have heard the bell.",
      note: "A sure no about the past needs \"have\" too: can't have + the third form. (Step 5)"
    },
    {
      wrong: "The shop must be closed last Monday.",
      right: "The shop must have been closed last Monday.",
      note: "A guess about the past needs \"must have been\". (Step 5)"
    },
    {
      wrong: "Why you should have waited?",
      right: "Why should you have waited?",
      note: "In a question, \"should\" comes before the person. (Step 3)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"I should have locked the door.\" Did the speaker lock it?",
      options: [
        "No",
        "Yes",
        "We do not know"
      ],
      answer: 0,
      why: "\"Should have\" looks back at the right thing that did not happen."
    },
    {
      t: "choose",
      stage: 1,
      step: 9,
      q: "\"You needn't have cooked.\" Is there cooked food?",
      options: [
        "Yes",
        "No",
        "We do not know"
      ],
      answer: 0,
      why: "\"Needn't have\" means that it was done, and there was no need. The food is on the table."
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "Asha looks at the wet garden: \"It must have rained last night.\" Did she see the rain?",
      options: [
        "No: she worked it out from the signs",
        "Yes: she watched it",
        "No: she thinks that it did not rain"
      ],
      answer: 0,
      why: "\"Must have\" is a sure guess about the past. The wet garden is the sign."
    },
    {
      t: "match",
      stage: 1,
      step: 5,
      left: [
        "I should have paid him.",
        "I could have paid him.",
        "She must have paid him.",
        "She can't have paid him."
      ],
      right: [
        "It was the right thing, and I did not.",
        "It was possible, and I did not.",
        "I am sure that she did.",
        "I am sure that she did not."
      ],
      why: "The first two look back at my own choice. The last two are guesses about another person."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "Which sentence is a guess, not a known fact?",
      options: [
        "Rohan had to go home early.",
        "Rohan must have gone home early.",
        "Rohan went home early."
      ],
      answer: 1,
      why: "\"Must have gone\" is what you think, from signs such as an empty chair. The other two report facts."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "The cake is burnt. I should have ___ it out earlier. (take)",
      answers: [
        "taken"
      ],
      why: "After \"should have\" comes the third form: taken."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I should have ask before I took your bike.",
      answers: [
        "I should have asked before I took your bike.",
        "I should've asked before I took your bike.",
        "I should have asked before taking your bike."
      ],
      why: "After \"have\" comes the third form: asked."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "Grandma must went out: her shoes are not here.",
      answers: [
        "Grandma must have gone out: her shoes are not here.",
        "Grandma must've gone out: her shoes are not here."
      ],
      why: "A sure guess about the past is \"must have\" + the third form: gone, not went."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "you",
        "should",
        "have",
        "told",
        "me",
        "earlier"
      ],
      answers: [
        "You should have told me earlier."
      ],
      why: "A past mistake: should, then have, then the third form \"told\".",
      step: 2
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "I had plenty of time, so I ___ a cab. I walked to the office.",
      options: [
        "needn't have taken",
        "didn't need to take",
        "must have taken"
      ],
      answer: 1,
      why: "You walked: there was no need, and you took no cab. \"Needn't have taken\" would mean that you took one for nothing."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "you",
        "needn't",
        "have",
        "cooked",
        "so",
        "much",
        "food"
      ],
      answers: [
        "You needn't have cooked so much food."
      ],
      why: "It was done, but there was no need: needn't, then have, then the third form."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "His shoes and his bag are gone. He must have ___ already. (leave)",
      answers: [
        "left"
      ],
      why: "A sure guess about the past: must have + the third form, left."
    },
    {
      t: "place",
      stage: 2,
      step: 2,
      words: [
        "We",
        "should",
        "brought",
        "some",
        "water."
      ],
      gap: 2,
      word: "have",
      options: [
        "have",
        "has",
        "had"
      ],
      why: "After should, could, must and might it is always \"have\", never \"has\" or \"had\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "She ___ have read my message: her phone was off all night. (must / can't)",
      answers: [
        "can't",
        "cannot",
        "couldn't"
      ],
      why: "You are sure that she did not read it: can't have read."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "The house is dark and quiet. They ___ to bed.",
      options: [
        "must have gone",
        "must went",
        "must has gone"
      ],
      answer: 0,
      why: "Must + have + the third form. \"Have\" never becomes \"has\", and the verb is \"gone\", not \"went\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "As you may have hear, my sister is getting married.",
      answers: [
        "As you have probably heard, my sister is getting married.",
        "As you probably have heard, my sister is getting married.",
        "As you will have heard, my sister is getting married.",
        "As you may have heard, my sister is getting married.",
        "As you might have heard, my sister is getting married.",
        "As you must have heard, my sister is getting married.",
        "As you have heard, my sister is getting married.",
        "As you probably heard, my sister is getting married.",
        "As you heard, my sister is getting married.",
        "You have probably heard that my sister is getting married.",
        "You may have heard that my sister is getting married.",
        "As you may already have heard, my sister is getting married.",
        "As you may have already heard, my sister is getting married."
      ],
      why: "After \"may have\" comes the third form: heard. For \"you probably did\", \"may have heard\" and \"have probably heard\" are clearer than \"would have heard\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "If I would knew about the strike, I would not have come by bus.",
      answers: [
        "If I had known about the strike, I would not have come by bus.",
        "If I'd known about the strike, I would not have come by bus.",
        "Had I known about the strike, I would not have come by bus.",
        "I would not have come by bus if I had known about the strike.",
        "I would not have come by bus if I'd known about the strike."
      ],
      why: "After \"if\", say \"had\" + the third form: had known. In careful English, \"would have\" stays in the other half only."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "Who broke the vase? It ___ the cat: she was with me all evening.",
      options: [
        "can't have been",
        "must have been",
        "shouldn't have been"
      ],
      answer: 0,
      why: "A sure no about the past: can't have been. \"Must have been\" would be a sure yes, and \"shouldn't have been\" would call it a mistake."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "We did not take an umbrella, and we got wet. An umbrella ___ have kept us dry.",
      answers: [
        "would",
        "could",
        "might"
      ],
      why: "A past that is only imagined: would have kept. \"Could have\" and \"might have\" say it less surely."
    },
    {
      t: "fill",
      stage: 3,
      step: 4,
      q: "Nobody was hurt, but that tree ___ have fallen on the car. (a real danger)",
      answers: [
        "could",
        "might"
      ],
      why: "A danger that passed: \"could have\" or \"might have\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 1,
      q: "You and your friend reach the cinema late. Which line does not blame your friend?",
      options: [
        "You should have been quicker.",
        "We should have left earlier.",
        "You should have checked the time."
      ],
      answer: 1,
      why: "\"We\" shares the mistake. \"You should have\" points at one person."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A post-mortem document. A teammate deployed without running the migration script. Write the finding without blaming a person.",
      plain: "Rohan should have run the migration script. It is his mistake.",
      answers: [
        "The migration script should have been run before the deploy.",
        "We should have run the migration script before the deploy.",
        "The deploy checklist should have included the migration script.",
        "We should have had a check for the migration script in the pipeline."
      ],
      need: [
        {
          label: "Look back with \"should have\" + third form",
          any: [
            "should have",
            "should've",
            "should not have",
            "should never have",
            "should also have",
            "ought to have",
            "could have",
            "could've",
            "would have",
            "would've"
          ]
        },
        {
          label: "Name the step: the migration script",
          any: [
            "migration script",
            "migration"
          ]
        }
      ],
      avoid: [
        {
          label: "A post-mortem names the process, not the person",
          any: [
            "rohan",
            "his mistake",
            "he should",
            "his fault",
            "you should",
            "somebody should",
            "someone should"
          ]
        },
        {
          label: "After \"have\" comes the third form: run, included, checked",
          any: [
            "should have ran",
            "should have include the",
            "should have check the",
            "should of"
          ]
        }
      ],
      bad: [
        "Rohan should have run the migration script.",
        "He should have run the migration script before the deploy.",
        "We should run the migration script before the deploy.",
        "We should have ran the migration script before the deploy."
      ],
      why: "The fact stays, and the blame goes. \"should have been run\" and \"We should have\" both point at the process, which is what a post-mortem can fix.",
      step: 1
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Email to a client. You sent the release notes on Monday, and you believe she has read them.",
      plain: "As you would have gone through the release notes, the new login is live.",
      answers: [
        "As you have probably seen in the release notes, the new login is live.",
        "As you may have seen in the release notes, the new login is live.",
        "You have probably read the release notes: the new login is live.",
        "As you will have seen in the release notes, the new login is live."
      ],
      need: [
        {
          label: "Say \"you probably did\" the standard way: \"have probably seen\", \"may have seen\"",
          any: [
            "have probably",
            "probably have",
            "may have",
            "might have",
            "will have",
            "must have",
            "probably saw",
            "probably read",
            "as you saw",
            "as you read",
            "as you know",
            "as you have seen",
            "as you have read",
            "as mentioned in",
            "as the release notes",
            "you have seen",
            "you have read",
            "had a chance",
            "as noted in",
            "as described in",
            "as explained in",
            "you may",
            "you might",
            "you will",
            "if you have"
          ]
        },
        {
          label: "Name the thing: the release notes",
          any: [
            "release notes"
          ]
        }
      ],
      avoid: [
        {
          label: "\"would have\" tells this reader \"but you did not\"",
          any: [
            "would have",
            "would've"
          ]
        }
      ],
      bad: [
        "As you would have seen in the release notes, the new login is live.",
        "As you would have read the release notes, the new login is live."
      ],
      why: "In standard English \"would have\" is mostly for what did not happen. For a polite \"you probably did\", say \"have probably seen\" or \"may have seen\".",
      step: 8
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A retro. You changed the retry count on release day, and it caused duplicate emails. Own it: say what was wrong.",
      plain: "I did mistake. I changed retry count on release day.",
      answers: [
        "I shouldn't have changed the retry count on release day. I could have waited until Monday.",
        "I should not have changed the retry count on release day. I should have tested it on staging first.",
        "I shouldn't have changed the retry count on release day."
      ],
      need: [
        {
          label: "Own it with \"shouldn't have\" or \"should have\"",
          any: [
            "should not have",
            "should never have",
            "should have",
            "should've",
            "could have",
            "could've",
            "ought to have",
            "ought not to have"
          ]
        },
        {
          label: "Name the thing: the retry count",
          any: [
            "retry count",
            "retry",
            "retries"
          ]
        }
      ],
      avoid: [
        {
          label: "It is \"made a mistake\", never \"did mistake\"",
          any: [
            "did mistake",
            "did a mistake",
            "done mistake",
            "done a mistake"
          ]
        },
        {
          label: "After \"have\" comes the third form: changed, tested, waited",
          any: [
            "have change the",
            "have change retry",
            "have test",
            "have wait",
            "should not changed",
            "should changed",
            "should tested",
            "should of",
            "should not of"
          ]
        }
      ],
      bad: [
        "I did mistake. I should not have changed the retry count.",
        "I should not changed the retry count on release day.",
        "I should not have change the retry count on release day.",
        "I changed the retry count on release day."
      ],
      why: "\"I shouldn't have\" owns the mistake in four words, and \"I could have\" shows the better path. That is how a senior engineer reports an error.",
      step: 3
    },
    {
      t: "build",
      stage: 3,
      step: 2,
      start: "We book a table.",
      steps: [
        {
          add: "should have",
          answers: [
            "We should have booked a table."
          ],
          bad: [
            "We should have book a table.",
            "We should booked a table.",
            "We should have booking a table."
          ]
        },
        {
          add: "on Monday",
          answers: [
            "We should have booked a table on Monday.",
            "On Monday we should have booked a table."
          ],
          bad: [
            "We should have book a table on Monday.",
            "We should booked a table on Monday."
          ]
        },
        {
          add: "That would have saved us an hour",
          answers: [
            "We should have booked a table on Monday. That would have saved us an hour.",
            "On Monday we should have booked a table. That would have saved us an hour."
          ],
          bad: [
            "We should have booked a table on Monday. That would have save us an hour.",
            "We should have booked a table on Monday. That would saved us an hour."
          ]
        }
      ],
      why: "To look back: \"should have\" + the third form \"booked\". The imagined result: \"would have\" + \"saved\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Sorry I'm late. I must have took the wrong road, and I should asked someone.",
      answers: [
        "Sorry I'm late. I must have taken the wrong road, and I should have asked someone.",
        "Sorry I'm late. I must've taken the wrong road, and I should have asked someone.",
        "Sorry I'm late. I must have taken the wrong road, and I should've asked someone.",
        "Sorry I'm late. I must've taken the wrong road, and I should've asked someone."
      ],
      why: "Both look back, so both need \"have\" and a third form: must have taken, should have asked."
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "We should've asked first.",
      answers: [
        "We should have asked first."
      ],
      why: "The weak \"have\" is only uhv: SHUUD-uhv. Write \"should've\" or \"should have\", never \"should of\"."
    },
    {
      t: "dictate",
      stage: 3,
      step: 5,
      say: "It must have been a mistake.",
      answers: [
        "It must've been a mistake."
      ],
      why: "Said fast it is MUS-tuhv-bin. All three words are needed in writing: must have been."
    },
    {
      t: "say",
      stage: 3,
      step: 4,
      text: "We should've left earlier, or we could've taken the metro."
    },
    {
      t: "say",
      stage: 3,
      step: 5,
      text: "It can't have been Rohan. It must have been his brother."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "what",
        "should",
        "I",
        "have",
        "said"
      ],
      end: "?",
      answers: [
        "What should I have said?"
      ],
      why: "The question word, then \"should\", then the person, then \"have\" + the third form."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I shouldn't have shout at him.",
      answers: [
        "I shouldn't have shouted at him.",
        "I should not have shouted at him.",
        "I should never have shouted at him."
      ],
      why: "After \"have\" comes the third form: shouted."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"I could have gone to the party.\" Did the speaker go?",
      options: [
        "Yes",
        "No"
      ],
      answer: 1,
      why: "It was possible, but it did not happen."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "I had the money, but I did not buy the ring. I ___ have bought it. (could / must)",
      answers: [
        "could"
      ],
      why: "It was possible, and it did not happen: could have."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "I'm not sure, but she ___ have forgotten my name. (must / might)",
      answers: [
        "might"
      ],
      why: "\"I'm not sure\" means perhaps: might have."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "He can have missed the bus. I am not sure.",
      answers: [
        "He might have missed the bus. I am not sure.",
        "He may have missed the bus. I am not sure.",
        "He could have missed the bus. I am not sure.",
        "Maybe he missed the bus. I am not sure.",
        "Maybe he has missed the bus. I am not sure.",
        "Perhaps he missed the bus. I am not sure."
      ],
      why: "For perhaps in the past, say \"might have\", \"may have\" or \"could have\", never \"can have\"."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "they",
        "might",
        "not",
        "have",
        "heard",
        "us"
      ],
      answers: [
        "They might not have heard us."
      ],
      why: "Perhaps not: \"might not\", then \"have\", then the third form."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "The doctor told me to rest, so I ___ stay at home. (had to / must have)",
      answers: [
        "had to"
      ],
      why: "It was necessary, and you know it. It is not a guess."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I had to lost my ticket somewhere: it is not in my pocket.",
      answers: [
        "I must have lost my ticket somewhere: it is not in my pocket.",
        "I must've lost my ticket somewhere: it is not in my pocket.",
        "I have lost my ticket somewhere: it is not in my pocket.",
        "I lost my ticket somewhere: it is not in my pocket.",
        "I might have lost my ticket somewhere: it is not in my pocket.",
        "I may have lost my ticket somewhere: it is not in my pocket."
      ],
      why: "The empty pocket is the sign, so this is a guess about the past: must have lost."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Think of a trip, a meal or a day that went wrong. Write six sentences: what happened, two things you should or shouldn't have done, one thing you could have done, one guess about the reason, and one thing that would have helped.",
      min: 6,
      checklist: [
        "Every \"have\" is followed by a third form",
        "\"must have\" or \"might have\" for your guess, not \"had to\"",
        "No \"should of\", and no \"would have\" after \"if\""
      ],
      model: "Last Diwali we missed our train to Jaipur. We should have left home by four, and we shouldn't have stopped for snacks. We could have taken the metro, but we took a cab. There must have been an accident on the bridge, because nothing moved for an hour. A call to the station would have helped. If we had known about the bus, we would have reached Jaipur the same night."
    },
    {
      kind: "speak",
      ask: "Say aloud, in three or four sentences, one thing you should have done differently in your last project, and one thing you could not have known. Keep \"have\" weak.",
      secs: 45,
      checklist: [
        "\"should have\" or \"shouldn't have\" + third form",
        "\"couldn't have known\" or \"could have\" + third form",
        "Weak \"have\": SHUUD-uhv, with the stress on the main verb"
      ],
      model: "In my last project I should've asked for the test data in the first week. I waited a month, and we lost time. I couldn't have known that the client would change the format, but I could've built the parser to handle both. Next time I'll ask early."
    }
  ],
  probe: [
    7,
    8,
    16
  ],
  see: [
    "t:must",
    "t:ought-need",
    "t:can",
    "t:if-mixed",
    "t:had-done",
    "t:verbs3",
    "l:irregular-verbs",
    "u:sn-short-forms",
    "u:sn-weak-forms",
    "u:sp-conflict-failure",
    "u:wr-apology"
  ]
};
