// Grammar topic "if-mixed". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "if-mixed",
  name: "Mixed conditionals",
  title: "If I had ..., I would be ... now",
  level: "polish",
  needs: [
    "if"
  ],
  hook: "Past cause: \"if I had\" + third form. Result now: \"would\" + plain verb. \"If I had eaten lunch, I would not be hungry now.\"",
  use: "For saying how today would be different if something in the past had gone another way: a choice, a mistake, or good luck.",
  glance: {
    cols: [
      "You want to",
      "The past: if + had",
      "Now: would"
    ],
    rows: [
      [
        "Say it",
        "If I *had slept* well,",
        "I *would feel* fine now."
      ],
      [
        "With not",
        "If I *hadn't moved*,",
        "I *wouldn't know* you."
      ],
      [
        "Still going on",
        "If he *hadn't called*,",
        "I'*d* still *be waiting*."
      ],
      [
        "Not sure",
        "If I *had practised*,",
        "I *could be* good by now."
      ],
      [
        "Ask",
        "If you *had stayed*,",
        "where *would* you *be* now?"
      ]
    ]
  },
  steps: [
    {
      name: "What does this sentence mean?",
      say: [
        "It joins two times. Something happened, or did not happen, in the *past*. You imagine the opposite, and say how *today* would be different. Neither half is real."
      ],
      tables: [
        {
          cols: [
            "What really happened",
            "How it is now",
            "What you say"
          ],
          rows: [
            [
              "I missed lunch.",
              "I am hungry.",
              "If I *had eaten* lunch, I *wouldn't be* hungry now."
            ],
            [
              "She studied law.",
              "She is a judge.",
              "If she *hadn't studied* law, she *wouldn't be* a judge today."
            ],
            [
              "We sold the car.",
              "We have no car.",
              "If we *hadn't sold* the car, we *would* still *have* it."
            ]
          ],
          note: "Words that often come with the result: now, today, still, by now."
        }
      ],
      tip: "Each half says the opposite of the truth. \"If I had eaten\" means that I did not eat. \"I wouldn't be hungry\" means that I am hungry.",
      try: [
        {
          q: "\"If I had saved money, I would have my own house now.\" What is true?",
          options: [
            "I saved money, and I have a house",
            "I did not save, and I have no house",
            "I may save and buy a house"
          ],
          answer: 1,
          why: "Both halves are the opposite of the facts."
        },
        {
          q: "\"If he hadn't broken his leg, he would be playing today.\" Is he playing?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "\"Would be playing\" is not real. He broke his leg, so he is not playing."
        },
        {
          q: "\"If I hadn't met Joseph, I wouldn't be a singer.\" Which part is about the past?",
          options: [
            "meeting Joseph",
            "being a singer"
          ],
          answer: 0,
          why: "\"Hadn't met\" points to the past. \"Wouldn't be\" is about now."
        }
      ]
    },
    {
      name: "How do I build it?",
      say: [
        "After \"if\", say *had* + the third form. In the other half, say *would* + the plain verb. Both are the same for every person. Do not put \"would\" after \"if\"."
      ],
      tables: [
        {
          cols: [
            "After if: the past",
            "The other half: now"
          ],
          rows: [
            [
              "If I *had taken* the medicine,",
              "I *would feel* better now."
            ],
            [
              "If she *had kept* the ring,",
              "it *would be* worth a lakh today."
            ],
            [
              "If they *had left* at five,",
              "they *would be* here by now."
            ],
            [
              "If it *had rained* last month,",
              "the fields *would be* green."
            ]
          ],
          note: "You may hear \"If I would have asked\" in casual American speech. Do not copy it: say \"If I had asked\"."
        },
        {
          title: "You can turn it round",
          cols: [
            "Which half is first",
            "Example"
          ],
          rows: [
            [
              "The \"if\" half: put a comma after it",
              "If I had asked, I would know."
            ],
            [
              "The result: no comma",
              "I would know if I had asked."
            ]
          ]
        }
      ],
      not: {
        wrong: "If I have asked him, I would know the answer now.",
        right: "If I had asked him, I would know the answer now."
      },
      to: [
        "if",
        "verbs3"
      ],
      try: [
        {
          q: "If you ___ your coat, you would be warm now.",
          options: [
            "have brought",
            "had brought",
            "bring"
          ],
          answer: 1,
          why: "After \"if\", the past that did not happen takes \"had\" + the third form."
        },
        {
          q: "If I had learned to cook, I ___ eating out every day.",
          options: [
            "wouldn't be",
            "won't be",
            "am not"
          ],
          answer: 0,
          why: "The result is not real, so it takes \"would\", not \"will\" or \"am\"."
        },
        {
          q: "Which sentence is right?",
          options: [
            "If we had bought the land in 2005, we will be rich now.",
            "If we would buy the land in 2005, we would be rich now.",
            "If we had bought the land in 2005, we would be rich now."
          ],
          answer: 2,
          why: "Past cause: had bought. Result now: would be."
        }
      ]
    },
    {
      name: "What does I'd mean: I had or I would?",
      say: [
        "In speech, \"I had\" and \"I would\" both become *I'd*. Look at the next word. Before a *third form*, it is \"had\". Before a *plain verb*, it is \"would\"."
      ],
      tables: [
        {
          cols: [
            "Short",
            "Full",
            "How you know"
          ],
          rows: [
            [
              "I'*d* gone",
              "I *had* gone",
              "\"gone\" is a third form"
            ],
            [
              "I'*d* go",
              "I *would* go",
              "\"go\" is a plain verb"
            ],
            [
              "she'*d* been",
              "she *had* been",
              "\"been\" is a third form"
            ],
            [
              "she'*d* be",
              "she *would* be",
              "\"be\" is a plain verb"
            ]
          ]
        },
        {
          title: "Together in one sentence",
          cols: [
            "Short, in speech",
            "Full"
          ],
          rows: [
            [
              "If I'*d* known, I'*d* be there.",
              "If I *had* known, I *would* be there."
            ],
            [
              "If we'*d* won, we'*d* be famous.",
              "If we *had* won, we *would* be famous."
            ]
          ]
        }
      ],
      not: {
        wrong: "If I'd knew, I'd help you now.",
        right: "If I'd known, I'd help you now."
      },
      try: [
        {
          q: "\"If he'd listened, he wouldn't be in trouble.\" What is \"he'd\"?",
          options: [
            "he would",
            "he had"
          ],
          answer: 1,
          why: "\"Listened\" is a third form here, after \"if\", so \"he'd\" is \"he had\"."
        },
        {
          q: "\"They'd be happier in a village.\" What is \"They'd\"?",
          options: [
            "They would",
            "They had"
          ],
          answer: 0,
          why: "\"Be\" is a plain verb, so it is \"would\"."
        },
        {
          q: "If I'd ___ that shirt, I'd be wearing it now.",
          options: [
            "buy",
            "bought"
          ],
          answer: 1,
          why: "After \"if\", \"I'd\" is \"I had\", so the third form follows: bought."
        }
      ]
    },
    {
      name: "How do I say no, and how do I ask?",
      say: [
        "For no, use *hadn't* + the third form after \"if\", and *wouldn't* + the plain verb in the other half. For a question, only the result half changes: put *would* before the person."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Example"
          ],
          rows: [
            [
              "\"Not\" in the past",
              "If you *hadn't helped* me, I would be lost."
            ],
            [
              "\"Not\" now",
              "If you had told me, I *wouldn't be* angry."
            ],
            [
              "\"Not\" in both",
              "If I *hadn't fallen*, my arm *wouldn't hurt*."
            ],
            [
              "Ask yes or no",
              "*Would you be* happier if you had stayed?"
            ],
            [
              "Ask with a question word",
              "What *would you be* doing now if you had not come?"
            ]
          ]
        }
      ],
      not: {
        wrong: "Where you would be now if you had not met her?",
        right: "Where would you be now if you had not met her?"
      },
      try: [
        {
          q: "If you had locked the door, the dog ___ in the street now.",
          options: [
            "won't be",
            "wouldn't be",
            "isn't"
          ],
          answer: 1,
          why: "The result is not real: wouldn't be."
        },
        {
          q: "___ if you had studied music?",
          options: [
            "Would you be a singer now",
            "You would be a singer now"
          ],
          answer: 0,
          why: "In a question, \"would\" comes before \"you\"."
        },
        {
          q: "If we ___ the map, we wouldn't know the way.",
          options: [
            "didn't have brought",
            "haven't brought",
            "hadn't brought"
          ],
          answer: 2,
          why: "For the past after \"if\", say \"hadn't\" + the third form."
        }
      ]
    },
    {
      name: "What if the result is still going on, or not sure?",
      say: [
        "If the result would be going on at this moment, say *would be* + *-ing*. If you are not sure of the result, say *might* or *could* in place of \"would\"."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "Going on right now",
              "If the bus had come, we *wouldn't be standing* here."
            ],
            [
              "Going on these days",
              "If I had joined the army, I'*d be living* in Leh."
            ],
            [
              "Perhaps",
              "If she had trained harder, she *might be* in the team."
            ],
            [
              "Would be able to",
              "If I had brought my cards, we *could play* now."
            ]
          ]
        }
      ],
      not: {
        wrong: "If I had missed the flight, I would sitting at the airport now.",
        right: "If I had missed the flight, I would be sitting at the airport now."
      },
      try: [
        {
          q: "If the guests had come on time, we ___ now.",
          options: [
            "would eating",
            "would be eating"
          ],
          answer: 1,
          why: "Something going on now needs \"be\": would be + -ing."
        },
        {
          q: "\"If he'd seen a doctor, he might be well now.\" Is the speaker sure?",
          options: [
            "Yes",
            "No"
          ],
          answer: 1,
          why: "\"Might\" means perhaps."
        },
        {
          q: "If I had packed my bag last night, we ___ now. (it would be possible)",
          options: [
            "could leave",
            "can leave",
            "could left"
          ],
          answer: 0,
          why: "The result is not real, so \"could\" + the plain verb."
        }
      ]
    },
    {
      name: "would be, or would have been?",
      say: [
        "Ask *when* the result is. If it is about now, say *would* + the plain verb. If the result is over too, say *would have* + the third form. The time word tells you."
      ],
      tables: [
        {
          cols: [
            "The result is over",
            "The result is now"
          ],
          rows: [
            [
              "If I had set the alarm, I *would have caught* the train this morning.",
              "If I had set the alarm, I *would be* in Chennai now."
            ],
            [
              "If she had studied, she *would have passed* last year.",
              "If she had studied, she *would be* in college today."
            ],
            [
              "If you had called, I *would have come* yesterday.",
              "If you had called, I *wouldn't be* angry now."
            ]
          ],
          note: "\"Yesterday\", \"last week\", \"that day\": would have. \"Now\", \"today\", \"still\": usually would."
        }
      ],
      not: {
        wrong: "If you had set the alarm, you would not miss the bus yesterday.",
        right: "If you had set the alarm, you would not have missed the bus yesterday."
      },
      try: [
        {
          q: "If I had worn boots, my feet ___ wet now.",
          options: [
            "wouldn't be",
            "wouldn't have been"
          ],
          answer: 0,
          why: "\"Now\" shows that the result is about this moment."
        },
        {
          q: "If we had known about the strike, we ___ at home yesterday.",
          options: [
            "would stay",
            "would have stayed"
          ],
          answer: 1,
          why: "\"Yesterday\" is over: would have + the third form."
        },
        {
          q: "If he had not left Delhi, he ___ still be our neighbour.",
          options: [
            "would have",
            "will",
            "would"
          ],
          answer: 2,
          why: "\"Still\" is about now, and \"be\" is a plain verb: would."
        }
      ]
    },
    {
      name: "Is it this form, or a simpler if sentence?",
      say: [
        "Ask of each half: is it about the *past* or about *now*? If both halves are about the same time, use the usual form. Mix only when the cause is past and the result is now."
      ],
      tables: [
        {
          cols: [
            "Cause",
            "Result",
            "Example"
          ],
          rows: [
            [
              "now",
              "now",
              "If I *had* a bike, I *would ride* to work."
            ],
            [
              "past",
              "past",
              "If I *had seen* him, I *would have waved*."
            ],
            [
              "past",
              "now",
              "If I *had bought* that bike, I *would ride* it every day."
            ],
            [
              "may happen",
              "later",
              "If I *buy* a bike, I *will ride* to work."
            ]
          ]
        }
      ],
      not: {
        wrong: "If I had bought a ticket yesterday, I will be on the train now.",
        right: "If I had bought a ticket yesterday, I would be on the train now."
      },
      to: [
        "if"
      ],
      try: [
        {
          q: "I'm not tall. If I ___ taller, I would play basketball.",
          options: [
            "had been",
            "were",
            "am"
          ],
          answer: 1,
          why: "Being tall is about now, and so is the result. Use the simple past form: were."
        },
        {
          q: "I didn't see your message. If I had seen it, I ___ at once.",
          options: [
            "would reply",
            "would have replied"
          ],
          answer: 1,
          why: "Both the seeing and the reply are in the past."
        },
        {
          q: "I left my umbrella at home this morning. If I ___ it, I would be dry now.",
          options: [
            "had brought",
            "have brought",
            "bring"
          ],
          answer: 0,
          why: "The bringing is past, and being dry is now: had brought."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "If you'd gone to bed early, you wouldn't be so tired.",
        "If I'd bought milk, we could have tea now.",
        "If you had listened, we wouldn't be in this mess.",
        "If I hadn't lost the key, we'd be inside."
      ]
    },
    {
      name: "On the road",
      ex: [
        "If we'd taken the metro, we'd be there by now.",
        "If you'd asked someone, we wouldn't be lost.",
        "If I hadn't eaten so much, I'd feel better.",
        "If we had booked, we'd have a seat."
      ]
    },
    {
      name: "Life and choices",
      ex: [
        "If I'd stayed in my village, I'd be a farmer.",
        "If we hadn't met, where would I be now?",
        "If I'd learned to swim, I'd be in the water too.",
        "If he had saved more, he could retire now."
      ]
    },
    {
      name: "At work",
      ex: [
        "If they'd told us earlier, we'd be ready.",
        "If I had changed jobs, I'd be in Pune now.",
        "If we'd written it down, we'd know the answer.",
        "If you hadn't helped, I'd still be stuck."
      ]
    }
  ],
  talk: {
    title: "A short talk: a car that will not start",
    lines: [
      [
        "Sana",
        "It's dark, and it's cold. If we'*d taken* the bus, we'*d be* home by now."
      ],
      [
        "Dev",
        "I know. If I'*d had* the car checked last week, we *wouldn't be sitting* here."
      ],
      [
        "Sana",
        "And if you *hadn't left* your phone at home, we *could call* someone."
      ],
      [
        "Dev",
        "*Would* you *be* less angry if I'*d brought* some food?"
      ],
      [
        "Sana",
        "A little! Look, a truck is stopping."
      ],
      [
        "Dev",
        "Great! If you *hadn't waved*, he *would* still *be driving*."
      ],
      [
        "Sana",
        "True. So one of us did something right today!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "A past mistake you still pay for today",
        r: "The cause is over, but the result is with you now: \"if\" + had + third form, then \"would\" + plain verb. It is the usual line in an incident review.",
        ex: [
          "If we had added alerts, we would know the cause today.",
          "If we had taken a backup, we would not be rebuilding the data now."
        ]
      },
      {
        name: "A career choice and where you are now",
        r: "In an interview, link a past decision to your job or your skills today.",
        ex: [
          "If I had stayed in testing, I would not be leading this team today.",
          "If I had not changed jobs, I would still be in Chennai."
        ]
      },
      {
        name: "Giving credit for a past save",
        r: "\"If it had not been for\" + a person or thing means \"without that, in the past\". The result is often about now. It is a warm way to give credit.",
        ex: [
          "If it had not been for Asha, we would still be looking for the bug.",
          "If it had not been for the cache, the site would be down now."
        ]
      },
      {
        name: "A lasting fact that explains one past event",
        r: "Rare. The fact is true then and now, so it takes the past. The one past result takes \"would have\" + third form.",
        ex: [
          "If I spoke Kannada, I would have handled that call myself."
        ]
      }
    ],
    words: "In the result half: now, today, still, by now.",
    no: [
      {
        name: "Cause and result both in the past",
        ex: "If the vendor had warned us, we would have avoided the outage.",
        t: "if"
      },
      {
        name: "Both halves about now",
        ex: "If I knew Go, I would take the task.",
        t: "if"
      },
      {
        name: "A past mistake, with no \"if\"",
        ex: "We should have tested it on mobile.",
        t: "modal-have"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "Past, past",
        say: "If we had tested it, we would have found the bug.",
        note: "The usual pattern: both halves are in the past, and neither happened.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "had tested"
          },
          {
            k: "point",
            at: -1,
            label: "would have found"
          }
        ]
      },
      {
        tab: "Past, now",
        say: "If we had tested it, we would be live now.",
        note: "Mixed. The cause is past: \"had tested\". The result is now: \"would be\". Each half keeps its own time.",
        marks: [
          {
            k: "point",
            at: -3,
            label: "had tested"
          },
          {
            k: "point",
            at: 0,
            label: "would be live"
          },
          {
            k: "link",
            from: -3,
            to: 0
          }
        ]
      },
      {
        tab: "Still on",
        say: "If Meera had not found it, we would still be testing.",
        note: "A result that would be going on now takes \"would be\" + -ing.",
        marks: [
          {
            k: "point",
            at: -2,
            label: "had not found"
          },
          {
            k: "span",
            from: -2,
            to: 0,
            label: "would still be testing"
          }
        ]
      },
      {
        tab: "Fact, past",
        say: "If I spoke Kannada, I would have taken that call.",
        note: "The rare mix. A lasting fact takes the past: \"spoke\". One past result takes \"would have taken\".",
        marks: [
          {
            k: "span",
            from: -4,
            to: 4,
            label: "I do not speak it"
          },
          {
            k: "point",
            at: -1,
            label: "would have taken"
          }
        ]
      }
    ]
  },
  form: [
    [
      "both halves about now",
      "if + past, would + plain verb",
      "If I knew Go, I would take the task."
    ],
    [
      "both halves about the past",
      "if + had + third form, would have + third form",
      "If I had known, I would have called."
    ],
    [
      "past cause, result now (the common mix)",
      "if + had + third form, would + plain verb",
      "If we had tested it, we would be live now."
    ],
    [
      "the result would be going on now",
      "would be + -ing",
      "If Meera had not found it, we would still be testing."
    ],
    [
      "less sure of the result",
      "might / could + plain verb",
      "If we had hired earlier, we might be on schedule."
    ],
    [
      "a lasting fact, a past result (rare)",
      "if + past, would have + third form",
      "If I spoke Kannada, I would have taken that call."
    ],
    [
      "formal writing",
      "Had + person + third form, would + plain verb",
      "Had we taken a backup, we would not be rebuilding the data."
    ]
  ],
  rules: [
    {
      r: "The other mix is rare: a lasting fact with one past result. The fact takes the past, and the result takes \"would have\" + third form.",
      ex: [
        "If I spoke Kannada, I would have handled that call myself.",
        "If she were not so careful, she would have missed the error."
      ],
      more: true
    },
    {
      r: "Formal writing can drop \"if\" and start with \"Had\". The meaning does not change.",
      ex: [
        "Had we taken a backup, we would not be rebuilding the data now.",
        "Had I joined in 2020, I would be a team lead today."
      ],
      more: true
    },
    {
      r: "\"If it had not been for\" + a person or thing means \"without that, in the past\". The result is often about now.",
      ex: [
        "If it had not been for my aunt, I would not be alive today.",
        "If it hadn't been for the rain, we would be on the beach now."
      ],
      more: true
    },
    {
      r: "The past cause can also change the future. Then add the future time to the result.",
      ex: [
        "If I had got the visa, I would be flying to London tomorrow.",
        "If she had not hurt her knee, she would be running on Sunday."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "The if half: one past event, or a lasting fact?",
      cols: [
        "if + had + third form: one past event",
        "if + past: a fact that is still true"
      ],
      rows: [
        [
          "If I had learned Kannada at school, I would have taken that call.",
          "If I spoke Kannada, I would have taken that call.",
          "The learning did not happen then. The fact is true then and now."
        ],
        [
          "If she had checked twice, she would have caught the error.",
          "If she were less careful, she would have missed the error.",
          "One action on that day. Her nature, every day."
        ]
      ],
      tip: "When in doubt, use \"had\" + third form in the if half. It is right far more often."
    }
  ],
  say: [
    {
      r: "In speech both helper verbs shrink to \"'d\". Before a third form it is \"had\"; before a plain verb it is \"would\".",
      ex: [
        "If I'd taken that job, I'd be in Pune now.",
        "If we'd added alerts, we'd know the cause."
      ]
    },
    {
      r: "The time word carries the contrast, so it is strong: \"now\", \"today\", \"still\".",
      ex: [
        "If we'd tested it, we'd be LIVE NOW.",
        "If I hadn't moved, I'd STILL be in Chennai."
      ]
    },
    {
      r: "\"wouldn't be\" is three quick parts with the strong one first: WUUD-uhnt bee.",
      ex: [
        "If you'd told me, I wouldn't be so confused now."
      ]
    }
  ],
  traps: [
    {
      wrong: "If I would have studied medicine, I would be a doctor now.",
      right: "If I had studied medicine, I would be a doctor now.",
      note: "After \"if\", say \"had studied\". \"If I would have\" is heard in casual American speech, but do not copy it. (Step 2)",
      habit: true
    },
    {
      wrong: "If I had taken the earlier bus, I am at home now.",
      right: "If I had taken the earlier bus, I would be at home now.",
      note: "The result is not real, so it needs \"would\". \"Am\" states a fact. (Step 2)"
    },
    {
      wrong: "If you had asked me, I will know what to bring.",
      right: "If you had asked me, I would know what to bring.",
      note: "A result that is not real takes \"would\", not \"will\". (Step 2)"
    },
    {
      wrong: "If I did not eat so much last night, I would feel fine now.",
      right: "If I had not eaten so much last night, I would feel fine now.",
      note: "\"Last night\" is past, so say \"had not eaten\" after \"if\". (Step 4)",
      habit: true
    },
    {
      wrong: "What you would be doing now if you had stayed?",
      right: "What would you be doing now if you had stayed?",
      note: "In a question, \"would\" comes before the person. (Step 4)",
      habit: true
    },
    {
      wrong: "If he had not called, I would still waiting.",
      right: "If he had not called, I would still be waiting.",
      note: "The -ing word needs \"be\" before it. (Step 5)"
    },
    {
      wrong: "If I had known about the party, I would come last night.",
      right: "If I had known about the party, I would have come last night.",
      note: "Last night is over, so the result takes \"would have\". (Step 6)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      q: "If I had taken that job in 2022, I ___ in Hyderabad now.",
      options: [
        "would be living",
        "will be living",
        "had been living"
      ],
      answer: 0,
      why: "The cause is past, but the result is about now: would + plain verb. \"will\" is for a real future.",
      step: 5
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "If we had left on time, we ___ be home by now. (will)",
      answers: [
        "would",
        "might",
        "could"
      ],
      why: "Leaving on time is past and did not happen. The result now is not real, so \"will\" becomes \"would\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "If I have bought rice yesterday, I would not be going to the shop now.",
      answers: [
        "If I had bought rice yesterday, I would not be going to the shop now.",
        "Had I bought rice yesterday, I would not be going to the shop now.",
        "I would not be going to the shop now if I had bought rice yesterday."
      ],
      why: "The if half is about a past that did not happen: had bought, not \"have bought\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "if",
        "I",
        "had",
        "slept",
        "well",
        "I",
        "would",
        "feel",
        "better",
        "now"
      ],
      answers: [
        "If I had slept well, I would feel better now.",
        "I would feel better now if I had slept well.",
        "If I had slept well, I would now feel better."
      ],
      also: [
        "If I had slept better, I would feel well now.",
        "I would feel well now if I had slept better."
      ],
      why: "The sleep is past: had slept. The feeling is now: would feel.",
      step: 2
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"If Meera had not found my keys, I would still be waiting outside.\" Which half is about now?",
      options: [
        "If Meera had not found my keys",
        "I would still be waiting outside",
        "both halves"
      ],
      answer: 1,
      why: "\"Had not found\" points to the past. \"Would still be waiting\" is the result now, and it is not real."
    },
    {
      t: "choose",
      stage: 2,
      q: "I don't speak Kannada. If I ___ it, I would have talked to the driver myself.",
      options: [
        "speak",
        "would speak",
        "spoke"
      ],
      answer: 2,
      why: "Not speaking Kannada is true then and now, so that half takes the past: spoke. The talk was in the past: would have talked."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "If",
        "we",
        "had",
        "booked",
        "earlier,",
        "we",
        "be",
        "paying",
        "less",
        "now."
      ],
      gap: 6,
      word: "would",
      options: [
        "would",
        "will",
        "had"
      ],
      why: "The booking is past, and the paying is now. The result now takes \"would\" before the plain verb \"be\".",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      wrong: "If you had told me yesterday, I will not be so confused now.",
      answers: [
        "If you had told me yesterday, I would not be so confused now.",
        "If you'd told me yesterday, I would not be so confused now.",
        "I would not be so confused now if you had told me yesterday.",
        "I would not be so confused now if you'd told me yesterday.",
        "Had you told me yesterday, I would not be so confused now."
      ],
      why: "The result is not real, so \"will\" becomes \"would\": would not be.",
      step: 4
    },
    {
      t: "choose",
      stage: 2,
      q: "A formal letter: \"___ we received your form in March, you would be a member today.\"",
      options: [
        "Should",
        "Had",
        "Would"
      ],
      answer: 1,
      why: "\"Had we received\" is the formal form of \"If we had received\". \"Should we receive\" would be about the future."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "If she were not so careful, she would miss the mistake in the bill last week.",
      answers: [
        "If she were not so careful, she would have missed the mistake in the bill last week.",
        "If she was not so careful, she would have missed the mistake in the bill last week.",
        "She would have missed the mistake in the bill last week if she were not so careful.",
        "She would have missed the mistake in the bill last week if she was not so careful.",
        "If she had not been so careful, she would have missed the mistake in the bill last week.",
        "She would have missed the mistake in the bill last week if she had not been so careful."
      ],
      why: "She is always careful, so \"were\" can stay. \"Last week\" is past, so the result is \"would have missed\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "had",
        "we",
        "saved",
        "more",
        "we",
        "would",
        "own",
        "a",
        "house",
        "now"
      ],
      answers: [
        "Had we saved more, we would own a house now."
      ],
      also: [
        "We would own a house now had we saved more.",
        "Had we saved more, we would now own a house."
      ],
      why: "The formal pattern: \"Had\" comes first, then the person, then the third form. There is no \"if\". The result is about now: would own."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "If I had learned to drive, I do not need a cab every day.",
      answers: [
        "If I had learned to drive, I would not need a cab every day.",
        "I would not need a cab every day if I had learned to drive.",
        "Had I learned to drive, I would not need a cab every day.",
        "If I had learnt to drive, I would not need a cab every day.",
        "I would not need a cab every day if I had learnt to drive.",
        "Had I learnt to drive, I would not need a cab every day."
      ],
      why: "\"Had learned\" is right: that past did not happen. So the result now is not real: would not need.",
      step: 4
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"If we had taken the metro, we would be home.\" Are they home now?",
      options: [
        "Yes",
        "No",
        "We cannot tell"
      ],
      answer: 1,
      why: "\"Would be\" is for a result that is not real now. They did not take the metro, and they are not home."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"If I had not met Asha, I would not live in Pune.\" Did the speaker meet Asha?",
      options: [
        "Yes",
        "No",
        "Not yet"
      ],
      answer: 0,
      why: "Both halves are the opposite of the facts. They met, and the speaker lives in Pune."
    },
    {
      t: "match",
      stage: 1,
      step: 7,
      left: [
        "If I had known, I would have called.",
        "If I had eaten, I would not be hungry.",
        "If I had a car, I would drive to work.",
        "If it rains, we will stay at home."
      ],
      right: [
        "past cause, past result",
        "past cause, result now",
        "both halves about now, not real",
        "something that may really happen"
      ],
      why: "Read each half alone and ask \"when?\". \"Had\" + the third form is past, and \"would\" + the plain verb is now."
    },
    {
      t: "fill",
      stage: 2,
      q: "If I had accepted that offer, I ___ in Bengaluru now. (live)",
      answers: [
        "would be living",
        "would live",
        "might be living",
        "could be living"
      ],
      why: "The offer is past, and the living is now: \"would be living\". \"would live\" is right too.",
      step: 5
    },
    {
      t: "fix",
      stage: 2,
      wrong: "If I had not changed jobs, I would still been in Chennai today.",
      answers: [
        "If I had not changed jobs, I would still be in Chennai today.",
        "I would still be in Chennai today if I had not changed jobs.",
        "Had I not changed jobs, I would still be in Chennai today.",
        "If I had not changed jobs, I would still have been in Chennai today.",
        "I would still have been in Chennai today if I had not changed jobs.",
        "Had I not changed jobs, I would still have been in Chennai today.",
        "If I had not changed jobs, I would have still been in Chennai today."
      ],
      why: "\"Today\" shows that the result is about now: \"would still be\". \"Would have\" is for a result that is over, such as yesterday.",
      step: 6
    },
    {
      t: "choose",
      stage: 3,
      step: 6,
      q: "If you had set the alarm, we ___ the train this morning.",
      options: [
        "would not miss",
        "will not miss",
        "would not have missed"
      ],
      answer: 2,
      why: "The train left this morning, so the result is over too: would not have missed."
    },
    {
      t: "dictate",
      stage: 2,
      say: "If I'd taken that job, I'd be in Pune now.",
      answers: [
        "If I had taken that job, I would be in Pune now.",
        "If I had taken that job, I'd be in Pune now.",
        "If I'd taken that job, I would be in Pune now."
      ],
      why: "The first \"I'd\" is \"I had\", before the third form \"taken\". The second is \"I would\", before \"be\".",
      step: 3
    },
    {
      t: "say",
      stage: 2,
      step: 3,
      text: "If I'd slept well, I'd feel better now."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Interview: \"Do you regret leaving your first company?\" Link that past choice to where you are now.",
      plain: "If I did not leave, I am not a backend developer now.",
      answers: [
        "If I had not left, I would not be a backend developer now.",
        "If I hadn't left, I wouldn't be working on backend systems today.",
        "No. If I had stayed, I would still be doing manual testing."
      ],
      need: [
        {
          label: "The past choice: \"if I had\" + third form",
          re: "\\b(if i had|if i'd|had i)\\b"
        },
        {
          label: "The result: \"would\", \"might\" or \"could\"",
          re: "\\b(would|i'd|might|could)\\b"
        }
      ],
      avoid: [
        {
          label: "No \"would\" in the if half",
          any: [
            "if i would",
            "if i will"
          ]
        }
      ],
      bad: [
        "If I would have stayed, I would still be a tester.",
        "If I had not left, I am not a backend developer now.",
        "If I did not leave, I would not be a backend developer now."
      ],
      why: "The choice is past: \"had left\", \"had stayed\". Where you are today is the result now: \"would be\".",
      step: 7
    },
    {
      t: "build",
      stage: 3,
      step: 4,
      start: "I would be at home now.",
      steps: [
        {
          add: "if I had caught the last train",
          answers: [
            "I would be at home now if I had caught the last train.",
            "If I had caught the last train, I would be at home now."
          ],
          bad: [
            "I would be at home now if I have caught the last train.",
            "I would be at home now if I caught the last train."
          ]
        },
        {
          add: "and my son would not be waiting for me",
          answers: [
            "If I had caught the last train, I would be at home now, and my son would not be waiting for me.",
            "I would be at home now if I had caught the last train, and my son would not be waiting for me.",
            "I would be at home now, and my son would not be waiting for me if I had caught the last train."
          ],
          bad: [
            "If I had caught the last train, I would be at home now, and my son will not be waiting for me.",
            "If I had caught the last train, I would be at home now, and my son would not have been waiting for me."
          ]
        }
      ],
      why: "The cause is past (\"had caught\"), and both results are about now (\"would be\", \"would not be waiting\")."
    },
    {
      t: "fix",
      stage: 3,
      step: 2,
      wrong: "If the plumber had come this morning, we will have water now.",
      answers: [
        "If the plumber had come this morning, we would have water now.",
        "We would have water now if the plumber had come this morning.",
        "If the plumber had come this morning, we might have water now.",
        "We might have water now if the plumber had come this morning.",
        "If the plumber had come this morning, we could have water now.",
        "We could have water now if the plumber had come this morning.",
        "Had the plumber come this morning, we would have water now."
      ],
      why: "The plumber did not come, so the result is not real: \"would have water\"."
    },
    {
      t: "choose",
      stage: 3,
      step: 6,
      q: "It is nine, and we are still cooking. \"If we had started at six, dinner ___ ready by now.\"",
      options: [
        "would be",
        "will be",
        "had been"
      ],
      answer: 0,
      why: "The early start did not happen, so the result now is not real: would be ready."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"If I'd eaten less, I'd be thinner.\" What are the two short forms?",
      options: [
        "I would, I had",
        "I had, I would",
        "I had, I had"
      ],
      answer: 1,
      why: "Before \"eaten\", a third form, it is \"had\". Before \"be\", a plain verb, it is \"would\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "If she'd ___ the truth, we'd know what to do. (tell)",
      answers: [
        "told"
      ],
      why: "After \"if\", \"she'd\" is \"she had\", so the third form follows: told."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "where",
        "would",
        "you",
        "be",
        "now",
        "if",
        "you",
        "had",
        "not",
        "moved"
      ],
      answers: [
        "Where would you be now if you had not moved?"
      ],
      why: "Only the result half is a question: \"would\" before \"you\". The \"if\" half keeps its order.",
      also: [
        "If you had not moved, where would you be now?"
      ],
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I threw away the bill. If I had kept it, I ___ return this bag now. (it would be possible)",
      answers: [
        "could",
        "might be able to",
        "would be able to"
      ],
      why: "\"Could\" means \"would be able to\". The result is not real, so \"can\" becomes \"could\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "if",
        "Farhan",
        "had",
        "not",
        "called",
        "we",
        "would",
        "still",
        "be",
        "waiting"
      ],
      answers: [
        "If Farhan had not called, we would still be waiting."
      ],
      why: "The call is past: had not called. The waiting would be going on now: would still be waiting.",
      also: [
        "We would still be waiting if Farhan had not called.",
        "If we had not called, Farhan would still be waiting.",
        "Farhan would still be waiting if we had not called."
      ]
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I did not know you were ill. If I had known, I would visit you last week.",
      answers: [
        "I did not know you were ill. If I had known, I would have visited you last week.",
        "I did not know you were ill. If I had known, I would have visited last week."
      ],
      why: "\"Last week\" is over, so do not mix here: would have visited."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "I don't have a garden. If I ___ one, I would grow tomatoes. (have)",
      answers: [
        "had"
      ],
      why: "Both halves are about now, so the simple past form is enough: had."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "If I had not lost my ring last year, I will still be wearing it today.",
      answers: [
        "If I had not lost my ring last year, I would still be wearing it today.",
        "I would still be wearing it today if I had not lost my ring last year.",
        "I would still be wearing my ring today if I had not lost it last year.",
        "If I had not lost my ring last year, I would still wear it today.",
        "If I had not lost my ring last year, I would have still been wearing it today.",
        "If I had not lost my ring last year, I would still have been wearing it today."
      ],
      why: "\"Today\" shows that the result is about now, and it is not real: would still be wearing."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Think of one choice in your life: a city, a course, a friend or a hobby. Say what would be different today if you had chosen the other way.",
      secs: 45,
      checklist: [
        "The choice: \"If I had ...\" or \"If I had not ...\" + the third form",
        "Today: \"I would be\", \"I would still be\" or \"I would not be\"",
        "One time word for now: \"now\", \"today\" or \"still\""
      ],
      model: "When I was sixteen, I stopped playing the violin. If I had not stopped, I would be quite good by now, and I might be playing at weddings. In 2015 I moved to Bengaluru. If I had stayed in my town, I would still be living near my parents, but I would not know my wife. So I'm happy with that choice."
    },
    {
      kind: "speak",
      ask: "Think of one decision in your career: a job, a technology or a city. Say what would be different today if you had chosen the other way.",
      secs: 45,
      checklist: [
        "The choice: \"If I had ...\" or \"If I had not ...\" + third form",
        "Today: \"I would be\", \"I would still be\" or \"I would not be\"",
        "One time word for now: \"now\", \"today\" or \"still\""
      ],
      model: "In 2021 I moved from manual testing to automation. If I had stayed in manual testing, I would still be running the same checks every release. I would not be writing code today, and I would not be in this interview. If I hadn't had a good mentor, the move would have taken much longer."
    }
  ],
  probe: [
    3,
    8,
    17
  ],
  see: [
    "t:if",
    "t:modal-have",
    "t:had-done",
    "u:sp-conflict-failure",
    "u:sp-why-leave",
    "u:sp-hard-problem"
  ],
  advPractice: [
    6,
    9,
    10,
    11
  ]
};
