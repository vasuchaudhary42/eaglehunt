// Grammar topic "must". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Home of: must, have to, need to, should, had better; mustn't against don't have to; had to; the tone of "you must".
// should have (a past mistake): modal-have.js. must be (a sure guess), ought to, needn't: ought-need.js.
// be supposed to: was-going-to.js.
module.exports = {
  v: 2,
  id: "must",
  name: "Modal verbs: must, have to, should, need to",
  title: "must, have to, should, need to",
  level: "core",
  needs: [
    "can"
  ],
  hook: "I have to go, she has to go: it is necessary. \"Don't have to\" means no need. \"Mustn't\" means it is forbidden. \"Should\" is advice.",
  use: "To say what is necessary, what is not necessary, what is forbidden, and what is a good idea.",
  glance: {
    cols: [
      "You mean",
      "I, you, we, they",
      "he, she, it"
    ],
    rows: [
      [
        "Necessary",
        "I *have to* go.",
        "She *has to* go."
      ],
      [
        "No need",
        "I *don't have to* go.",
        "She *doesn't have to* go."
      ],
      [
        "Question",
        "*Do* I *have to* go?",
        "*Does* she *have to* go?"
      ],
      [
        "In the past",
        "I *had to* go.",
        "She *had to* go."
      ],
      [
        "Forbidden",
        "You *mustn't* go.",
        "She *mustn't* go."
      ],
      [
        "Advice",
        "You *should* go.",
        "She *should* go."
      ]
    ]
  },
  steps: [
    {
      name: "What do have to, must, mustn't and should mean?",
      say: [
        "Ask yourself one thing: does the person have a choice? With *have to*, *need to* and *must* there is no choice. With *should* there is a choice, and you give your opinion."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say",
            "Example"
          ],
          rows: [
            [
              "It is necessary",
              "have to, need to, must",
              "I *have to* catch a train."
            ],
            [
              "It is not necessary",
              "don't have to",
              "You *don't have to* dress up."
            ],
            [
              "It is forbidden",
              "mustn't",
              "You *mustn't* smoke here."
            ],
            [
              "It is a good idea",
              "should",
              "You *should* drink more water."
            ],
            [
              "It is a bad idea",
              "shouldn't",
              "You *shouldn't* skip breakfast."
            ],
            [
              "A warning: do it, or there is trouble",
              "had better",
              "You'*d better* hurry."
            ]
          ]
        }
      ],
      tip: "Is there a free choice? \"Don't have to\", \"should\" and \"shouldn't\" leave the choice open. \"Have to\", \"must\" and \"mustn't\" do not.",
      try: [
        {
          q: "\"You should see this film.\" What is it?",
          options: [
            "A rule",
            "Advice",
            "A warning"
          ],
          answer: 1,
          why: "\"Should\" gives your opinion. The other person can still say no."
        },
        {
          q: "\"You don't have to finish the rice.\" Can you leave some?",
          options: [
            "Yes",
            "No"
          ],
          answer: 0,
          why: "\"Don't have to\" means no need, so you are free to leave some."
        },
        {
          q: "The doctor says that an operation is necessary. What do you tell your family?",
          options: [
            "I should have an operation, maybe.",
            "I have to have an operation."
          ],
          answer: 1,
          why: "It is necessary, not only a good idea: have to."
        }
      ]
    },
    {
      name: "Do I say have to or has to?",
      say: [
        "Say *has to* and *needs to* after he, she and it. *Must* and *should* never change, and they have no *to* after them."
      ],
      tables: [
        {
          cols: [
            "Who",
            "have to",
            "need to"
          ],
          rows: [
            [
              "I, you, we, they",
              "We *have to* pay today.",
              "We *need to* pay today."
            ],
            [
              "he, she, it",
              "She *has to* pay today.",
              "She *needs to* pay today."
            ]
          ]
        },
        {
          title: "No to, no -s",
          cols: [
            "Word",
            "Everyone"
          ],
          rows: [
            [
              "must",
              "Children *must* sit at the back."
            ],
            [
              "should",
              "Ravi *should* rest."
            ]
          ]
        }
      ],
      not: {
        wrong: "You must to wear a helmet.",
        right: "You must wear a helmet."
      },
      try: [
        {
          q: "My wife ___ work on Saturday.",
          options: [
            "have to",
            "has to",
            "must to"
          ],
          answer: 1,
          why: "My wife is \"she\": has to. After \"must\" there is no \"to\"."
        },
        {
          q: "Everyone ___ show a ticket.",
          options: [
            "must",
            "musts"
          ],
          answer: 0,
          why: "\"Must\" never takes an -s."
        },
        {
          q: "The kids ___ to eat something.",
          options: [
            "needs",
            "should",
            "need"
          ],
          answer: 2,
          why: "\"The kids\" is \"they\": need to. \"Should\" has no \"to\" after it."
        }
      ]
    },
    {
      name: "Do I say must or have to?",
      say: [
        "When you speak, say *have to* or *need to*. *Must* is mostly for written rules. \"You must\" to a friend or a neighbour can sound like an order from a boss."
      ],
      tables: [
        {
          cols: [
            "Where",
            "Say"
          ],
          rows: [
            [
              "Talking about your day",
              "I *have to* pick up my son at four."
            ],
            [
              "Telling someone what to do",
              "You *need to* press the green button."
            ],
            [
              "A written rule or a sign",
              "Visitors *must* sign the book."
            ],
            [
              "A warm invitation",
              "You *must* come and see our new flat!"
            ]
          ]
        }
      ],
      not: {
        wrong: "You must and should visit Mysuru.",
        right: "You really must visit Mysuru."
      },
      to: [
        "requests"
      ],
      try: [
        {
          q: "You tell a friend about tomorrow. Which is the usual way?",
          options: [
            "I must go to the bank tomorrow.",
            "I have to go to the bank tomorrow."
          ],
          answer: 1,
          why: "In daily talk \"have to\" is the usual one. \"Must\" is not wrong, but it sounds stronger."
        },
        {
          q: "Which one is a sign on a wall?",
          options: [
            "All bags must be checked.",
            "You've got to check your bag, OK?"
          ],
          answer: 0,
          why: "\"Must\" is the word of written rules."
        },
        {
          q: "A new neighbour asks how the lift works. What sounds friendly?",
          options: [
            "You must close the door first.",
            "You need to close the door first."
          ],
          answer: 1,
          why: "\"You need to\" talks about the lift. \"You must\" sounds like an order."
        }
      ]
    },
    {
      name: "How do I say there is no need? don't have to",
      say: [
        "Say *don't have to*, or *doesn't have to* after he, she and it. After \"doesn't\" the word is *have*, never \"has\". *Don't need to* means the same."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say",
            "The same"
          ],
          rows: [
            [
              "I, you, we, they",
              "You *don't have to* wait.",
              "You *don't need to* wait."
            ],
            [
              "he, she, it",
              "He *doesn't have to* wait.",
              "He *doesn't need to* wait."
            ]
          ]
        }
      ],
      not: {
        wrong: "She doesn't has to cook today.",
        right: "She doesn't have to cook today."
      },
      try: [
        {
          q: "It's Sunday. We ___ get up early.",
          options: [
            "don't have to",
            "haven't to",
            "not have to"
          ],
          answer: 0,
          why: "\"Have to\" needs \"don't\" to say no."
        },
        {
          q: "Entry is free, so he ___ pay.",
          options: [
            "doesn't has to",
            "doesn't have to"
          ],
          answer: 1,
          why: "\"Doesn't\" already has the -s, so say \"have\"."
        },
        {
          q: "\"You don't need to bring food.\" Why not?",
          options: [
            "It is not allowed.",
            "There is enough already."
          ],
          answer: 1,
          why: "\"Don't need to\" means no need. It does not forbid anything."
        }
      ]
    },
    {
      name: "mustn't, or don't have to?",
      say: [
        "They are very different. *Mustn't* means no: do not do it. *Don't have to* means that you are free to choose. In daily talk, *can't* and *not allowed to* also forbid."
      ],
      tables: [
        {
          cols: [
            "mustn't: forbidden",
            "don't have to: your choice"
          ],
          rows: [
            [
              "You *mustn't* tell her. It's a surprise.",
              "You *don't have to* tell her. She knows."
            ],
            [
              "You *mustn't* drink this water.",
              "You *don't have to* drink the milk."
            ],
            [
              "You *can't* park here.",
              "You *don't have to* park here."
            ]
          ]
        },
        {
          title: "Three ways to forbid",
          cols: [
            "Say",
            "Where"
          ],
          rows: [
            [
              "You *mustn't* open that box.",
              "strong, also in rules"
            ],
            [
              "You *can't* bring dogs in.",
              "daily talk"
            ],
            [
              "We'*re not allowed to* take photos.",
              "talking about a rule"
            ]
          ],
          note: "Americans rarely say \"mustn't\". They say \"can't\", or \"must not\" in a written rule."
        }
      ],
      not: {
        wrong: "You mustn't bring a gift, but you can if you like.",
        right: "You don't have to bring a gift, but you can if you like."
      },
      try: [
        {
          q: "This medicine is for adults. Children ___ take it.",
          options: [
            "don't have to",
            "mustn't"
          ],
          answer: 1,
          why: "It is dangerous, so it is forbidden: mustn't."
        },
        {
          q: "You ___ call me back. It's not important.",
          options: [
            "don't have to",
            "mustn't"
          ],
          answer: 0,
          why: "There is no need, and calling is not forbidden: don't have to."
        },
        {
          q: "\"We're not allowed to cook in our rooms.\" What does it mean?",
          options: [
            "We are too lazy to cook.",
            "There is no need to cook.",
            "There is a rule against it."
          ],
          answer: 2,
          why: "\"Not allowed to\" always talks about a rule."
        }
      ]
    },
    {
      name: "How do I ask? Do I have to, Should I",
      say: [
        "To ask if it is necessary, use *Do I have to* or *Does he have to*. To ask for advice, use *Should I*. A question word goes first, and the rest stays the same."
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
              "*Do* I *have to* sign it?",
              "Yes, you *do*.",
              "No, you *don't*."
            ],
            [
              "*Does* he *have to* come?",
              "Yes, he *does*.",
              "No, he *doesn't*."
            ],
            [
              "*Should* I call her?",
              "Yes, you *should*.",
              "No, you *shouldn't*."
            ]
          ]
        },
        {
          title: "With a question word",
          cols: [
            "Question word",
            "Then",
            "The rest"
          ],
          rows: [
            [
              "Why",
              "*do* we *have to*",
              "wait?"
            ],
            [
              "What time",
              "*does* she *have to*",
              "leave?"
            ],
            [
              "What",
              "*should* I",
              "wear?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Does he has to go now?",
        right: "Does he have to go now?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "Where I should sit?",
            "Where should I sit?",
            "Where do I should sit?"
          ],
          answer: 1,
          why: "The question word, then \"should\", then the person."
        },
        {
          q: "___ your daughter have to wear a uniform?",
          options: [
            "Does",
            "Has",
            "Must"
          ],
          answer: 0,
          why: "\"Have to\" makes its question with \"does\" after he, she and it."
        },
        {
          q: "\"Do we have to book?\" \"No, we ___.\"",
          options: [
            "haven't",
            "don't"
          ],
          answer: 1,
          why: "A \"do\" question gets a \"do\" answer."
        }
      ]
    },
    {
      name: "How do I say it in the past and the future?",
      say: [
        "*Must* has no past, and it does not follow *will*. For the past, use *had to* for everyone. For the future, use *will have to*. For something forbidden in the past, use *couldn't*."
      ],
      tables: [
        {
          cols: [
            "When",
            "It was or will be necessary",
            "No need"
          ],
          rows: [
            [
              "Past",
              "I *had to* wait two hours.",
              "I *didn't have to* wait."
            ],
            [
              "Now",
              "I *have to* wait.",
              "I *don't have to* wait."
            ],
            [
              "Future",
              "I'*ll have to* wait.",
              "I *won't have to* wait."
            ]
          ]
        },
        {
          title: "Forbidden: now and in the past",
          cols: [
            "Now",
            "In the past"
          ],
          rows: [
            [
              "We *mustn't* talk in the exam.",
              "We *couldn't* talk in the exam."
            ],
            [
              "She *isn't allowed to* go out.",
              "She *wasn't allowed to* go out."
            ]
          ]
        }
      ],
      not: {
        wrong: "Yesterday I must stay at home.",
        right: "Yesterday I had to stay at home."
      },
      try: [
        {
          q: "The lift was broken, so we ___ use the stairs.",
          options: [
            "must",
            "had to",
            "have to"
          ],
          answer: 1,
          why: "\"Was\" shows the past, and the past of \"must\" and \"have to\" is \"had to\"."
        },
        {
          q: "We didn't ___ pay for parking.",
          options: [
            "have to",
            "had to"
          ],
          answer: 0,
          why: "\"Didn't\" already shows the past, so the word after it is \"have\"."
        },
        {
          q: "If the bus is full, we ___ walk.",
          options: [
            "will must",
            "will have to"
          ],
          answer: 1,
          why: "\"Must\" does not follow \"will\". Say \"will have to\"."
        }
      ]
    },
    {
      name: "How do I give advice? should",
      say: [
        "Use *should* + the verb for a good idea, and *shouldn't* for a bad one. *I think you should* is softer. \"Should\" is about now or later. For a past mistake, say *should have*."
      ],
      tables: [
        {
          cols: [
            "When",
            "Say"
          ],
          rows: [
            [
              "A good idea",
              "You *should* see a dentist."
            ],
            [
              "A bad idea",
              "You *shouldn't* drive when you're tired."
            ],
            [
              "Softer",
              "*I think you should* say sorry."
            ],
            [
              "Asking for advice",
              "What *should* I do?"
            ],
            [
              "A past mistake (another topic)",
              "I *should have called* you."
            ]
          ]
        }
      ],
      not: {
        wrong: "You should to eat something.",
        right: "You should eat something."
      },
      to: [
        "modal-have"
      ],
      try: [
        {
          q: "You have a bad cough. You ___ see a doctor.",
          options: [
            "should",
            "should to"
          ],
          answer: 0,
          why: "After \"should\" the verb has nothing added."
        },
        {
          q: "He ___ so much sugar.",
          options: [
            "shouldn't eat",
            "doesn't should eat"
          ],
          answer: 0,
          why: "\"Not\" joins \"should\": shouldn't."
        },
        {
          q: "Which one is softer?",
          options: [
            "You should stop smoking.",
            "I think you should stop smoking."
          ],
          answer: 1,
          why: "\"I think\" shows that it is only your opinion."
        }
      ]
    },
    {
      name: "What does You'd better mean?",
      say: [
        "*You'd better* means \"You had better\". It is a warning about now: do it, or something bad will happen. The verb after it has no *to*. For no, say *'d better not*."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Why"
          ],
          rows: [
            [
              "We'*d better* leave now.",
              "If not, we'll miss the train."
            ],
            [
              "You'*d better* take a sweater.",
              "If not, you'll be cold."
            ],
            [
              "You'*d better not* touch it.",
              "It is very hot."
            ],
            [
              "I'*d better* check the door.",
              "Maybe it is open."
            ]
          ],
          note: "Do not use it to ask your boss or a stranger for something. It can sound like a threat."
        }
      ],
      not: {
        wrong: "Better you take a cab.",
        right: "You'd better take a cab."
      },
      try: [
        {
          q: "The milk smells bad. We'd better ___ it.",
          options: [
            "not drink",
            "not to drink",
            "don't drink"
          ],
          answer: 0,
          why: "\"Not\" comes after \"better\", and then the verb with no \"to\"."
        },
        {
          q: "It's nearly nine. I ___ go.",
          options: [
            "'d better to",
            "'d better"
          ],
          answer: 1,
          why: "After \"'d better\" the verb has nothing added."
        },
        {
          q: "You want your manager to look at a form. What do you say?",
          options: [
            "You'd better look at this form.",
            "Could you look at this form?"
          ],
          answer: 1,
          why: "\"You'd better\" sounds like a threat to a senior person. Ask with \"Could you\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I have to do the laundry.",
        "You don't have to wash up.",
        "We need to buy rice.",
        "The kids should be in bed."
      ]
    },
    {
      name: "Out and about",
      ex: [
        "Do we have to change trains?",
        "We'd better take a cab.",
        "You can't smoke in here.",
        "I had to stand all the way."
      ]
    },
    {
      name: "Health",
      ex: [
        "You should get some rest.",
        "How many tablets do I have to take?",
        "You mustn't drive after this medicine.",
        "He has to go for a blood test."
      ]
    },
    {
      name: "At work",
      ex: [
        "I have to leave by six today.",
        "We need to tell the client.",
        "You don't have to join the call.",
        "Should I send it now?"
      ]
    }
  ],
  talk: {
    title: "A short talk: before a wedding",
    lines: [
      [
        "Nisha",
        "We *have to* be there by seven. We'*d better* leave now."
      ],
      [
        "Vikram",
        "*Do* I *have to* wear a suit?"
      ],
      [
        "Nisha",
        "No, you *don't*. A kurta is fine, but you *should* change those shoes."
      ],
      [
        "Vikram",
        "*Does* Tara *have to* come? She has a test tomorrow."
      ],
      [
        "Nisha",
        "She *has to* come for dinner. She *doesn't have to* stay late."
      ],
      [
        "Vikram",
        "All right. We *mustn't* forget the gift."
      ],
      [
        "Nisha",
        "I *had to* hide it from the kids! It's under our bed."
      ],
      [
        "Vikram",
        "Good. I'*ll have to* get some petrol on the way."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Something is necessary",
        r: "In speech, say \"have to\" or \"need to\". \"must\" sounds strong, and it is the word of written rules.",
        ex: [
          "I have to finish this today.",
          "We need to renew the certificate.",
          "Every change must have a ticket number."
        ]
      },
      {
        name: "Something is forbidden",
        r: "\"mustn't\" forbids. In daily talk people say \"can't\" or \"not allowed to\", and \"couldn't\" or \"wasn't allowed to\" for a past ban.",
        ex: [
          "You mustn't push to main directly.",
          "You can't park here.",
          "We aren't allowed to install our own software.",
          "Last year we couldn't work from home at all."
        ]
      },
      {
        name: "There is no need",
        r: "Say \"don't have to\" or \"don't need to\": you are free to choose. Never \"mustn't\" here, because that forbids.",
        ex: [
          "You don't have to reply today: Monday is fine.",
          "You don't need to copy me on every email.",
          "You don't have to come on Saturday."
        ]
      },
      {
        name: "Telling a colleague what to do",
        r: "Say \"You need to\" or \"We need to\", which point at the task. \"You must\" sounds like an order from above.",
        ex: [
          "You need to restart the service after the change.",
          "We need to add a test for this.",
          "Could you update the ticket today?"
        ]
      },
      {
        name: "Giving advice",
        r: "Say \"should\" for advice and for what you think is right: the other person still has a choice. A rule that leaves no choice takes \"must\" or \"have to\".",
        ex: [
          "You should take a break.",
          "We should tell the client today.",
          "You shouldn't merge without a review."
        ]
      },
      {
        name: "A warning: trouble follows otherwise",
        r: "Say \"had better\" ('d better) for a warning about now. It is stronger than \"should\".",
        ex: [
          "We'd better leave now, or we'll miss the cab.",
          "You'd better back up the database first."
        ]
      }
    ],
    no: [
      {
        name: "A sure guess, not a rule",
        ex: "She must be in a meeting.",
        t: "ought-need"
      },
      {
        name: "A past mistake, looking back",
        ex: "We should have tested it on staging.",
        t: "modal-have"
      },
      {
        name: "What is expected or arranged",
        ex: "I am supposed to send the report by noon.",
        t: "was-going-to"
      },
      {
        name: "Asking someone to do something",
        ex: "Could you update the ticket today?",
        t: "requests"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      small: "must, have to",
      neg: "not",
      verb: "action",
      what: "the rest"
    },
    frames: [
      {
        tab: "must",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "small",
            "must"
          ],
          [
            "verb",
            "come"
          ],
          [
            "what",
            "on Saturday"
          ]
        ],
        end: ".",
        say: "We must come on Saturday.",
        note: "No choice. After \"must\" the verb is plain, with no \"to\": never \"must to come\". In speech it sounds strong."
      },
      {
        tab: "have to",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "small",
            "have to"
          ],
          [
            "verb",
            "come"
          ],
          [
            "what",
            "on Saturday"
          ]
        ],
        end: ".",
        say: "We have to come on Saturday.",
        note: "The same meaning, and the everyday choice in speech. It keeps its \"to\". After he or she: \"has to\"."
      },
      {
        tab: "Forbidden",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "small",
            "must"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "come"
          ],
          [
            "what",
            "on Saturday"
          ]
        ],
        end: ".",
        say: "We must not come on Saturday.",
        note: "\"not\" after \"must\": it is forbidden. The office is closed to us."
      },
      {
        tab: "No need",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "neg",
            "don't"
          ],
          [
            "small",
            "have to"
          ],
          [
            "verb",
            "come"
          ],
          [
            "what",
            "on Saturday"
          ]
        ],
        end: ".",
        say: "We don't have to come on Saturday.",
        note: "\"not\" before \"have to\": no need, a free choice. This is not \"mustn't\". Many people mix up the two."
      },
      {
        tab: "Past",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "small",
            "had to"
          ],
          [
            "verb",
            "come"
          ],
          [
            "what",
            "on Saturday"
          ]
        ],
        end: ".",
        say: "We had to come on Saturday.",
        note: "\"must\" has no past form. For the past say \"had to\". Never \"Yesterday we must come\"."
      }
    ]
  },
  form: [
    [
      "necessary",
      "have to / need to / must + plain verb",
      "We have to fix this before the release."
    ],
    [
      "he, she, it",
      "has to / needs to / must",
      "Rohan has to leave at five."
    ],
    [
      "a written rule",
      "must + plain verb",
      "Every change must have a ticket."
    ],
    [
      "forbidden",
      "must not (mustn't), can't, not allowed to",
      "You mustn't share your password."
    ],
    [
      "no need",
      "don't have to / don't need to",
      "You don't have to come on Saturday."
    ],
    [
      "advice",
      "should + plain verb",
      "You should take a backup first."
    ],
    [
      "advice: not",
      "shouldn't + plain verb",
      "You shouldn't merge without a review."
    ],
    [
      "a warning",
      "had better ('d better) + plain verb",
      "We'd better leave now."
    ],
    [
      "past",
      "had to / didn't have to",
      "I had to restart the server."
    ],
    [
      "future",
      "will have to ('ll have to)",
      "We'll have to renew the certificate."
    ],
    [
      "question",
      "Do I have to ...? / Should I ...?",
      "Do we have to attend?"
    ]
  ],
  rules: [
    {
      r: "\"have got to\" means \"have to\" in everyday speech, in British English above all: \"I've got to go\". \"must\" in a friendly voice is a strong recommendation, not an order.",
      ex: [
        "I've got to finish this by six.",
        "You must try the biryani at that place."
      ],
      more: true
    },
    {
      r: "In a specification, \"must\" is a requirement, \"should\" a strong recommendation and \"may\" an option. A contract often says \"shall\" where a spec says \"must\".",
      ex: [
        "Clients must send a token with every request.",
        "Clients should retry after 30 seconds.",
        "The vendor shall deliver the report by 31 March."
      ],
      more: true
    },
    {
      r: "\"Shouldn't have to\" says that something is not fair.",
      ex: [
        "You shouldn't have to pay twice.",
        "A child shouldn't have to work."
      ],
      more: true
    },
    {
      r: "\"Must\" can also be a sure guess, not a rule. Its usual opposite is then \"can't\". The next topics tell the full story.",
      ex: [
        "You have walked ten kilometres. You must be tired.",
        "That can't be true."
      ],
      more: true
    },
    {
      r: "\"Hadn't better\" is rare. In a question, \"Hadn't we better\" is correct but old. Most people say \"Shouldn't we\".",
      ex: [
        "Shouldn't we lock the gate?",
        "We'd better not wake the baby."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "\"have to\" is said HAF-tuh and \"has to\" HAS-tuh. The \"to\" is weak, and the v and z turn into f and s. When \"have\" means \"own\", it stays HAV.",
      ex: [
        "I have to go. (HAF-tuh)",
        "She has to sign it. (HAS-tuh)",
        "I have two monitors. (HAV)"
      ]
    },
    {
      r: "In \"mustn't\" the first t is silent: MUS-uhnt. Before another word, the t of \"must\" almost disappears too.",
      ex: [
        "You mustn't tell the client yet.",
        "We must go now."
      ]
    },
    {
      r: "\"should\" rhymes with \"good\": SHUUD. The l is silent. \"shouldn't\" has two beats: SHUUD-uhnt.",
      ex: [
        "You should ask Meera.",
        "We shouldn't wait."
      ]
    },
    {
      r: "\"had better\" is \"'d better\" in speech: \"You'd BET-uh check.\" The d is small, and some speakers drop it.",
      ex: [
        "You'd better check the logs.",
        "We'd better not."
      ]
    },
    {
      r: "The stress shows the meaning. \"You don't HAVE to come\" leaves a free choice. \"You MUSTN'T come\" is a strong no.",
      ex: [
        "You don't HAVE to come.",
        "You MUSTN'T come."
      ]
    }
  ],
  traps: [
    {
      wrong: "You mustn't come early. Come when you like.",
      right: "You don't have to come early. Come when you like.",
      note: "\"Mustn't\" forbids. For no need, say \"don't have to\". (Step 5)"
    },
    {
      wrong: "You must and should taste her biryani.",
      right: "You really must taste her biryani.",
      note: "\"Must and should\" is a common way to stress a point in India. In other countries, one word with \"really\" does it. (Step 3)",
      habit: true
    },
    {
      wrong: "Last Sunday I must work.",
      right: "Last Sunday I had to work.",
      note: "\"Must\" has no past form. The past is \"had to\". (Step 7)"
    },
    {
      wrong: "We must to buy a new fridge.",
      right: "We have to buy a new fridge.",
      note: "After \"must\" there is no \"to\". \"We must buy\" is also right. (Step 2)"
    },
    {
      wrong: "Does your father has to take insulin?",
      right: "Does your father have to take insulin?",
      note: "\"Does\" already has the -s. After it, say \"have to\". (Step 6)"
    },
    {
      wrong: "We didn't had to pay for the taxi.",
      right: "We didn't have to pay for the taxi.",
      note: "\"Didn't\" already shows the past. After it, say \"have to\". (Step 7)"
    },
    {
      wrong: "We will must change the lock.",
      right: "We will have to change the lock.",
      note: "\"Must\" does not follow \"will\". Say \"will have to\". (Step 7)"
    },
    {
      wrong: "Better you ask your mother first.",
      right: "You'd better ask your mother first.",
      note: "The full form is \"You had better\" + the verb. \"You should ask\" is softer. (Step 9)",
      habit: true
    },
    {
      wrong: "What I should cook tonight?",
      right: "What should I cook tonight?",
      note: "In a question, \"should\" comes before the person, also after what, where and when. (Step 6)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "You ___ wear a seat belt. It is the law.",
      options: [
        "must",
        "must to",
        "may"
      ],
      answer: 0,
      why: "A law takes \"must\", with no \"to\" after it. \"May\" would make it a free choice."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "We should to visit your aunt.",
      answers: [
        "We should visit your aunt.",
        "We ought to visit your aunt."
      ],
      why: "After \"should\" the verb has nothing added. Only \"ought\" keeps its \"to\"."
    },
    {
      t: "choose",
      stage: 2,
      q: "The session is optional. You ___ attend.",
      options: [
        "mustn't",
        "don't have to",
        "must"
      ],
      answer: 1,
      why: "Optional means there is no need: \"don't have to\". \"mustn't\" would mean it is forbidden.",
      step: 5
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My father ___ to take his medicine at nine every night. (have)",
      answers: [
        "has"
      ],
      why: "My father is \"he\", so \"has to\"."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "do",
        "we",
        "have",
        "to",
        "book",
        "a",
        "table"
      ],
      end: "?",
      answers: [
        "Do we have to book a table?"
      ],
      why: "A question with \"have to\" starts with \"do\" or \"does\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "The buses stopped last night, so I must walk home.",
      answers: [
        "The buses stopped last night, so I had to walk home.",
        "The buses stopped last night, so I walked home."
      ],
      why: "\"Must\" has no past. For last night, say \"had to\"."
    },
    {
      t: "place",
      stage: 2,
      step: 5,
      words: [
        "Children",
        "not",
        "swim",
        "here",
        "without",
        "an",
        "adult."
      ],
      gap: 1,
      word: "must",
      options: [
        "must",
        "have",
        "has"
      ],
      why: "Something that is forbidden takes \"must not\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "You look tired. You should ___ to bed early tonight. (go)",
      answers: [
        "go"
      ],
      why: "Advice: \"should\" + the verb with nothing added."
    },
    {
      t: "choose",
      stage: 2,
      q: "It is going to rain. We ___ take a cab, or we will get wet.",
      options: [
        "had better",
        "had better to",
        "have better"
      ],
      answer: 0,
      why: "A warning takes \"had better\" + the plain verb, with no \"to\".",
      step: 9
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Does your son has to wear a tie?",
      answers: [
        "Does your son have to wear a tie?",
        "Must your son wear a tie?",
        "Does your son need to wear a tie?",
        "Will your son have to wear a tie?",
        "Did your son have to wear a tie?"
      ],
      why: "\"Does\" already has the -s, so the word after it is \"have\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "you",
        "should",
        "tell",
        "me",
        "earlier",
        "next",
        "time"
      ],
      answers: [
        "You should tell me earlier next time."
      ],
      also: [
        "Next time you should tell me earlier."
      ],
      why: "Advice for next time: \"should\", then the plain verb \"tell\". About a past mistake it is \"should have told\": see Past modals.",
      step: 8
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "Yesterday the teacher must cancel the class, so we didn't had to go out.",
      answers: [
        "Yesterday the teacher had to cancel the class, so we didn't have to go out.",
        "The teacher had to cancel the class yesterday, so we didn't have to go out.",
        "Yesterday the teacher had to cancel the class, so we didn't need to go out.",
        "The teacher had to cancel the class yesterday, so we didn't need to go out."
      ],
      why: "The past of \"must\" is \"had to\". After \"didn't\", say \"have to\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"You don't have to bring anything.\" Can you bring some sweets if you want to?",
      options: [
        "Yes",
        "No",
        "Only if you ask first"
      ],
      answer: 0,
      why: "\"Don't have to\" means no need. The choice is yours."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "The doctor says: \"You should walk for half an hour a day.\" What is it?",
      options: [
        "Advice: a good idea",
        "A law: no choice",
        "Something forbidden"
      ],
      answer: 0,
      why: "\"Should\" is advice. From a doctor, take it seriously all the same."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "You must wear your badge.",
        "You mustn't lend your badge.",
        "You don't have to wear a tie.",
        "You should carry a charger."
      ],
      right: [
        "A rule: no choice.",
        "It is forbidden.",
        "No need: your choice.",
        "A good idea."
      ],
      why: "Four strengths. Only \"don't have to\" and \"should\" leave the choice with you.",
      step: 1
    },
    {
      t: "choose",
      stage: 1,
      q: "A spec says: \"Clients SHOULD retry after 30 seconds.\" One client never retries. Does it break the spec?",
      options: [
        "No: \"should\" recommends",
        "Yes: \"should\" requires",
        "Yes: \"should\" forbids"
      ],
      answer: 0,
      why: "In a specification \"should\" is a strong recommendation. A requirement says \"must\", and an option says \"may\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "My passport ends in May, so next month I ___ renew it.",
      options: [
        "will must",
        "will have to",
        "must to"
      ],
      answer: 1,
      why: "\"Must\" does not follow \"will\". Say \"will have to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "We didn't had to pay extra.",
      answers: [
        "We didn't have to pay extra.",
        "We didn't need to pay extra."
      ],
      why: "After \"didn't\" the word is \"have\", not \"had\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "You must and should see a doctor.",
      answers: [
        "You really must see a doctor.",
        "You must see a doctor.",
        "You absolutely must see a doctor.",
        "You definitely must see a doctor.",
        "You must definitely see a doctor.",
        "You really have to see a doctor.",
        "You have to see a doctor.",
        "You absolutely have to see a doctor.",
        "You definitely have to see a doctor.",
        "You really need to see a doctor.",
        "You need to see a doctor.",
        "You really should see a doctor.",
        "You should see a doctor."
      ],
      why: "\"Must and should\" doubles the word to make it strong. One of them is enough, with \"really\" if you like."
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "You",
        "had",
        "better",
        "eat",
        "that",
        "old",
        "fish."
      ],
      gap: 3,
      word: "not",
      options: [
        "not",
        "don't",
        "no"
      ],
      why: "\"Not\" comes straight after \"better\": had better not eat."
    },
    {
      t: "choose",
      stage: 3,
      step: 3,
      q: "Your neighbour is playing loud music at midnight. What do you say first?",
      options: [
        "You must turn it down.",
        "Could you turn it down, please?",
        "You had better turn it down."
      ],
      answer: 1,
      why: "\"You must\" sounds like an order, and \"You had better\" like a threat. Ask with \"Could you\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 7,
      q: "My old school was strict: we ___ use phones at all.",
      options: [
        "mustn't",
        "couldn't",
        "didn't have to"
      ],
      answer: 1,
      why: "\"Mustn't\" has no past. For a past rule, say \"couldn't\" or \"weren't allowed to\". \"Didn't have to\" would mean \"no need\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A code review comment to a colleague of your own level. The function has no error handling, and the call can time out.",
      plain: "You must add error handling here.",
      answers: [
        "We need to handle errors here: the call can time out.",
        "I think we should add error handling here, because the call can time out.",
        "Could you add error handling here? The call can time out.",
        "This needs error handling: the call can time out."
      ],
      need: [
        {
          label: "Softer than \"you must\": \"we need to\", \"should\", \"could you\"",
          any: [
            "need to",
            "needs",
            "we need",
            "should",
            "could you",
            "can you",
            "i would suggest",
            "i'd suggest",
            "how about",
            "it might be worth",
            "might want to",
            "let us",
            "would you mind",
            "can we",
            "could we",
            "shall we",
            "why do not we",
            "what about",
            "it would be good",
            "it would be safer",
            "worth",
            "i think",
            "maybe",
            "perhaps",
            "we could",
            "you could",
            "consider",
            "would it make sense",
            "what if",
            "what happens if",
            "do you think",
            "is missing",
            "i would add",
            "i'd add"
          ]
        },
        {
          label: "Keep the point: error handling",
          any: [
            "error handling",
            "handle errors",
            "handle the error",
            "handle the errors",
            "handle this error",
            "handle failures",
            "handle the failure",
            "handle exceptions",
            "handle the exception",
            "handle a timeout",
            "handle the timeout",
            "handle timeouts",
            "catch the error",
            "catch errors",
            "try catch",
            "error check",
            "timeout handling",
            "catch the timeout",
            "catch timeouts",
            "catch the exception",
            "catch exceptions",
            "handle the case",
            "handle this case"
          ]
        }
      ],
      avoid: [
        {
          label: "\"you must\" reads as an order in a review",
          any: [
            "you must",
            "you have to",
            "you had better",
            "you'd better",
            "must and should"
          ]
        }
      ],
      bad: [
        "You must add error handling here.",
        "You have to add error handling here.",
        "You must and should handle errors here."
      ],
      why: "\"We need to\" and \"This needs\" point at the code, not at the person. A reason makes the comment easy to accept.",
      step: 3
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Email to the team about a new policy. From Monday every change needs two approvals. For small fixes a ticket is optional.",
      plain: "From Monday two approvals are compulsory. For small fixes you mustn't raise a ticket.",
      answers: [
        "From Monday, every change must have two approvals. For small fixes you don't have to raise a ticket.",
        "From Monday you have to get two approvals for every change. You don't need to raise a ticket for small fixes.",
        "From Monday, every change needs two approvals. You needn't raise a ticket for small fixes."
      ],
      need: [
        {
          label: "The rule: \"must\", \"have to\" or \"need\"",
          any: [
            "must",
            "have to",
            "has to",
            "need to",
            "needs to",
            "needs two",
            "need two",
            "will need",
            "are required",
            "is required",
            "are mandatory",
            "are compulsory"
          ]
        },
        {
          label: "The ticket is optional: \"don't have to\", \"don't need to\", \"needn't\"",
          any: [
            "do not have to",
            "do not need to",
            "need not",
            "no need",
            "not necessary",
            "not required",
            "not needed",
            "is optional",
            "are optional",
            "does not need",
            "do not need",
            "does not have to",
            "will not need",
            "will not have to",
            "optional",
            "can skip",
            "up to you",
            "your choice",
            "only if you want",
            "if you like",
            "if you wish"
          ]
        },
        {
          label: "Keep the number: two approvals",
          any: [
            "two approvals",
            "two approvers",
            "two reviewers",
            "two people",
            "two reviews",
            "2 approvals"
          ]
        }
      ],
      avoid: [
        {
          label: "\"mustn't raise\" would forbid the ticket",
          any: [
            "must not raise",
            "must not create",
            "must not open",
            "must not file",
            "should not raise"
          ]
        }
      ],
      bad: [
        "From Monday two approvals are compulsory. For small fixes you mustn't raise a ticket.",
        "From Monday every change must have two approvals, and for small fixes you mustn't raise a ticket.",
        "From Monday every change must have two approvals.",
        "For small fixes you don't have to raise a ticket."
      ],
      why: "The rule takes \"must\" or \"have to\". The optional part takes \"don't have to\". \"mustn't\" would tell people that tickets are banned.",
      step: 5
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "I take a cab.",
      steps: [
        {
          add: "have to",
          answers: [
            "I have to take a cab."
          ],
          bad: [
            "I have take a cab.",
            "I must to take a cab."
          ]
        },
        {
          add: "yesterday",
          answers: [
            "I had to take a cab yesterday.",
            "Yesterday I had to take a cab."
          ],
          bad: [
            "I have to take a cab yesterday.",
            "I must take a cab yesterday.",
            "I had to took a cab yesterday."
          ]
        },
        {
          add: "didn't",
          answers: [
            "I didn't have to take a cab yesterday.",
            "Yesterday I didn't have to take a cab."
          ],
          bad: [
            "I didn't had to take a cab yesterday.",
            "I hadn't to take a cab yesterday.",
            "I mustn't take a cab yesterday."
          ]
        }
      ],
      why: "The past of \"have to\" is \"had to\". With \"didn't\" it goes back to \"have to\"."
    },
    {
      t: "dictate",
      stage: 3,
      say: "I have to leave at five today.",
      why: "In speech \"have to\" is HAF-tuh. Do not hear it as \"have two\".",
      step: 2
    },
    {
      t: "dictate",
      stage: 3,
      step: 5,
      say: "You mustn't tell Grandpa yet.",
      answers: [
        "You must not tell Grandpa yet."
      ],
      why: "The first t of \"mustn't\" is silent: MUS-uhnt."
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "Better you take an umbrella.",
      answers: [
        "You'd better take an umbrella.",
        "You had better take an umbrella.",
        "You should take an umbrella.",
        "You ought to take an umbrella.",
        "Better take an umbrella.",
        "It would be better to take an umbrella.",
        "It is better to take an umbrella.",
        "You need to take an umbrella."
      ],
      why: "The standard warning is \"You had better\" + the verb, in speech \"You'd better\". \"You should\" is softer."
    },
    {
      t: "say",
      stage: 3,
      text: "You don't have to stay, but you mustn't leave the laptop here.",
      step: 5
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "We have to stop.",
        "We don't have to stop.",
        "We mustn't stop.",
        "We should stop."
      ],
      right: [
        "It is necessary.",
        "We can stop or go on.",
        "Stopping is forbidden.",
        "It is my advice."
      ],
      why: "Only \"don't have to\" and \"should\" leave a choice."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My mother doesn't has to work now.",
      answers: [
        "My mother doesn't have to work now.",
        "My mother doesn't need to work now.",
        "My mother needn't work now."
      ],
      why: "\"Doesn't\" already has the -s, so the word after it is \"have\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "It's a holiday, so the kids don't ___ to go to school. (have / must)",
      answers: [
        "have",
        "need"
      ],
      why: "No need: don't have to. \"Must\" cannot follow \"don't\"."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "why",
        "do",
        "I",
        "have",
        "to",
        "sign",
        "this"
      ],
      end: "?",
      answers: [
        "Why do I have to sign this?"
      ],
      why: "The question word, then \"do\", then the person, then \"have to\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "What I should bring to the party?",
      answers: [
        "What should I bring to the party?",
        "What do I have to bring to the party?",
        "What shall I bring to the party?"
      ],
      why: "In a question, \"should\" comes before \"I\", also after \"what\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My brother have to get up at five.",
      answers: [
        "My brother has to get up at five.",
        "My brother had to get up at five.",
        "My brother must get up at five.",
        "My brother will have to get up at five."
      ],
      why: "My brother is \"he\": has to."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "The roads are icy. We'd ___ drive slowly.",
      answers: [
        "better"
      ],
      why: "\"We'd better\" + the verb is a warning: do it, or there may be trouble."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "you",
        "shouldn't",
        "eat",
        "so",
        "late",
        "at",
        "night"
      ],
      answers: [
        "You shouldn't eat so late at night."
      ],
      why: "A bad idea: \"shouldn't\", then the verb with nothing added."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "The museum has a sign: no photos. What do you tell your friend?",
      options: [
        "You don't have to take photos here.",
        "You can't take photos here."
      ],
      answer: 1,
      why: "It is forbidden: can't or mustn't. \"Don't have to\" would mean that photos are fine, but not necessary."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "A cousin will stay in your home for a week while you are away. Write five sentences: two things they have to do, one thing they must not do, one thing they don't have to do, and one piece of advice.",
      min: 5,
      checklist: [
        "\"have to\" or \"need to\" for the two things",
        "\"mustn't\" for what is forbidden, and \"don't have to\" for what is their choice",
        "\"should\" with no \"to\" after it"
      ],
      model: "You have to water the plants every second day, and you need to lock both doors at night. You mustn't give the dog any chocolate, because it makes her ill. You don't have to cook: the woman downstairs makes very good meals, and she has my number. You should go to the lake early in the morning, before it gets hot."
    },
    {
      kind: "speak",
      ask: "Tell a colleague about your day yesterday and today, aloud: one thing you had to do, one thing you did not have to do, and one thing you should do today.",
      secs: 45,
      checklist: [
        "\"had to\" for yesterday, never \"must\" with a past time",
        "\"didn't have to\" with the plain verb",
        "\"have to\" said HAF-tuh, and \"should\" with no \"to\" after it"
      ],
      model: "Yesterday I had to redo the deployment, because the first one failed at the database step. I didn't have to roll anything back: no users were affected. Today I have to write the incident note, and I should add a check to the pipeline before the next release."
    }
  ],
  probe: [
    3,
    6,
    12
  ],
  see: [
    "t:ought-need",
    "t:modal-have",
    "t:requests",
    "t:can",
    "t:was-going-to",
    "t:imperative",
    "u:sn-weak-forms",
    "u:sp-give-feedback"
  ],
  advPractice: [
    16
  ]
};
