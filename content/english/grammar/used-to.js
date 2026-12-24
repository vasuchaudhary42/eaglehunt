// Grammar topic "used-to". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "used-to",
  name: "Used to, would, be used to, get used to",
  title: "I used to work, I'm used to working",
  level: "next",
  needs: [
    "past"
  ],
  hook: "\"I used to walk\" is about the past: I did it often, and I stopped. \"I'm used to walking\" is about now: it is normal for me.",
  use: "For how your life was before and how it has changed, and for what feels normal or strange to you now.",
  glance: {
    cols: [
      "What you mean",
      "Say",
      "After it"
    ],
    rows: [
      [
        "I did it before, not now",
        "I *used to* smoke.",
        "plain verb"
      ],
      [
        "I did not do it before",
        "I *didn't use to* cook.",
        "plain verb"
      ],
      [
        "Was it so before?",
        "*Did* you *use to* live here?",
        "plain verb"
      ],
      [
        "It is normal for me",
        "I'*m used to* the noise. I'*m used to* driv*ing*.",
        "a thing, or -ing"
      ],
      [
        "It is becoming normal",
        "I'*m getting used to* the heat.",
        "a thing, or -ing"
      ],
      [
        "I do it on most days now",
        "I *usually* get up at six.",
        "plain verb, or -s"
      ]
    ]
  },
  steps: [
    {
      name: "What does \"I used to\" mean?",
      say: [
        "It means: this was true *before*, again and again or for a long time, and it is *not true now*. You do not need to say \"but not now\". The listener understands it."
      ],
      tables: [
        {
          cols: [
            "You say",
            "People understand"
          ],
          rows: [
            [
              "I *used to* play the drums.",
              "I played often. I do not play now."
            ],
            [
              "She *used to* have long hair.",
              "Her hair is short now."
            ],
            [
              "We *used to* live near the sea.",
              "We live in another place now."
            ],
            [
              "This *used to* be a school.",
              "It is something else now."
            ]
          ],
          note: "Words that often come with it: before, when I was young, in those days, but now."
        }
      ],
      tip: "Use it for an old habit, and also for how things were: be, have, live, like, know.",
      try: [
        {
          q: "\"My uncle used to own a cinema.\" Does he own it now?",
          options: [
            "Yes, he does.",
            "No, not any more.",
            "We cannot tell."
          ],
          answer: 1,
          why: "\"Used to\" tells us that it was true before and has changed."
        },
        {
          q: "You played chess often at school, but you stopped. What do you say?",
          options: [
            "I used to play chess.",
            "I play chess.",
            "I am playing chess."
          ],
          answer: 0,
          why: "It was a habit in the past, and it has stopped."
        },
        {
          q: "Which sentence is about a change?",
          options: [
            "Asha likes milk.",
            "Asha is drinking milk.",
            "Asha used to like milk."
          ],
          answer: 2,
          why: "She liked it before, and now she does not."
        }
      ]
    },
    {
      name: "How do I build it?",
      say: [
        "*used to* + the *plain* verb. It is the same for every person. Write the *d*, even though you do not hear it: \"used to\" sounds like \"yoos-tuh\"."
      ],
      tables: [
        {
          cols: [
            "Who",
            "used to",
            "Plain verb"
          ],
          rows: [
            [
              "I",
              "*used to*",
              "sing in a choir."
            ],
            [
              "He",
              "*used to*",
              "be very shy."
            ],
            [
              "My parents",
              "*used to*",
              "own a farm."
            ],
            [
              "There",
              "*used to*",
              "be a lake here."
            ]
          ],
          note: "\"There used to be\" means that something was in a place, and it has gone."
        }
      ],
      not: {
        wrong: "My aunt use to teach dance.",
        right: "My aunt used to teach dance."
      },
      try: [
        {
          q: "He used to ___ a moustache.",
          options: [
            "had",
            "has",
            "have"
          ],
          answer: 2,
          why: "After \"used to\" the verb is plain: have."
        },
        {
          q: "There ___ a big tree in front of our house.",
          options: [
            "used to be",
            "used to"
          ],
          answer: 0,
          why: "\"There used to\" still needs the verb \"be\"."
        },
        {
          q: "We ___ in a very small flat.",
          options: [
            "used to lived",
            "used to live",
            "used live"
          ],
          answer: 1,
          why: "\"Used to\", and then the plain verb: live."
        }
      ]
    },
    {
      name: "How do I say no and ask?",
      say: [
        "Use *did* and *didn't*, as for other past verbs. The past is already in \"did\", so write *use to* with no d. For no, *never used to* is also very common."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Say no",
              "I *didn't use to* like fish."
            ],
            [
              "Say no, another way",
              "I *never used to* like fish."
            ],
            [
              "Ask",
              "*Did* you *use to* wear glasses?"
            ],
            [
              "Ask with a question word",
              "Where *did* you *use to* play?"
            ],
            [
              "Answer",
              "Yes, I *did*. No, I *didn't*."
            ]
          ],
          note: "You will also see \"didn't used to\". It sounds the same, but careful writers use \"use to\" here."
        }
      ],
      not: {
        wrong: "Did she used to lived here?",
        right: "Did she use to live here?"
      },
      try: [
        {
          q: "My son ___ vegetables, but now he loves them.",
          options: [
            "didn't use to eat",
            "didn't use to ate",
            "not used to eat"
          ],
          answer: 0,
          why: "\"Didn't\", then \"use to\", then the plain verb."
        },
        {
          q: "Which question is right?",
          options: [
            "You did use to play the piano?",
            "Did you use to played the piano?",
            "Did you use to play the piano?"
          ],
          answer: 2,
          why: "\"Did\", the person, \"use to\" and the plain verb."
        },
        {
          q: "\"Did your father use to travel a lot?\" \"Yes, he ___.\"",
          options: [
            "used",
            "did",
            "use to"
          ],
          answer: 1,
          why: "A \"did\" question gets a \"did\" answer."
        }
      ]
    },
    {
      name: "Can I say \"I use to\" for a habit I have now?",
      say: [
        "No. \"Used to\" is only about the *past*. For a habit you have now, use the plain present form with *usually*."
      ],
      tables: [
        {
          cols: [
            "Before, not now",
            "Now, on most days"
          ],
          rows: [
            [
              "I *used to* get up late.",
              "I *usually* get up early."
            ],
            [
              "She *used to* cycle to work.",
              "She *usually* takes the bus."
            ],
            [
              "We *used to* cook on a wood fire.",
              "We *usually* cook on gas."
            ]
          ],
          note: "In India, \"I use to go\" often means a habit now. Others hear \"used to\", and think that you have stopped."
        }
      ],
      not: {
        wrong: "Nowadays I use to walk in the evening.",
        right: "Nowadays I usually walk in the evening."
      },
      to: [
        "present"
      ],
      try: [
        {
          q: "You go to the temple on most Tuesdays, also now. What do you say?",
          options: [
            "I used to go to the temple on Tuesdays.",
            "I usually go to the temple on Tuesdays."
          ],
          answer: 1,
          why: "It is still your habit, so use \"usually\" and the present form."
        },
        {
          q: "He ___ sugar in his tea. He stopped last year.",
          options: [
            "used to take",
            "usually takes",
            "use to take"
          ],
          answer: 0,
          why: "He stopped, so it is an old habit: used to."
        },
        {
          q: "Where do you ___ buy your vegetables?",
          options: [
            "used to",
            "use to",
            "usually"
          ],
          answer: 2,
          why: "The question is about now: \"do you usually\"."
        }
      ]
    },
    {
      name: "I used to, or just the past form?",
      say: [
        "*Used to* is for a habit or a long time, with no number. If it happened *once*, or if you say *how many times* or *how long*, use the past form."
      ],
      tables: [
        {
          cols: [
            "What you say",
            "Use"
          ],
          rows: [
            [
              "An old habit",
              "We *used to go* to the beach."
            ],
            [
              "One time",
              "We *went* to the beach on my birthday."
            ],
            [
              "How many times",
              "We *went* to the beach four times."
            ],
            [
              "How long",
              "We *lived* by the beach for six years."
            ]
          ],
          note: "For an old habit, the past form is right too: \"We went to the beach every Sunday.\" \"Used to\" adds that it has changed."
        }
      ],
      not: {
        wrong: "I used to break my leg in 2010.",
        right: "I broke my leg in 2010."
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "My parents ___ in 1985.",
          options: [
            "used to marry",
            "got married"
          ],
          answer: 1,
          why: "It happened once, so use the past form."
        },
        {
          q: "We ___ a dog for twelve years.",
          options: [
            "had",
            "used to have"
          ],
          answer: 0,
          why: "\"For twelve years\" says how long, so use the past form."
        },
        {
          q: "Which one is right?",
          options: [
            "He used to call me twice yesterday.",
            "He called me twice yesterday."
          ],
          answer: 1,
          why: "\"Twice yesterday\" is a number of times, not an old habit."
        }
      ]
    },
    {
      name: "What does \"I'm used to it\" mean?",
      say: [
        "It means: it is *normal* for me, and it is not a problem. After *am, is or are used to* comes a thing, or a verb with *-ing*. It says nothing about stopping."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say",
            "Say no"
          ],
          rows: [
            [
              "I",
              "I'*m used to* spicy food.",
              "I'*m not used to* spicy food."
            ],
            [
              "he, she",
              "He'*s used to* sleep*ing* on the floor.",
              "He *isn't used to* sleep*ing* on the floor."
            ],
            [
              "you, we, they",
              "We'*re used to* the noise.",
              "We *aren't used to* the noise."
            ],
            [
              "Ask",
              "*Are* you *used to* the cold?",
              "*Is* she *used to* liv*ing* alone?"
            ]
          ],
          note: "For the past, use was or were: \"At first I wasn't used to the food.\""
        }
      ],
      not: {
        wrong: "I'm not used to get up so early.",
        right: "I'm not used to getting up so early."
      },
      to: [
        "ing-to"
      ],
      try: [
        {
          q: "\"I'm used to the traffic here.\" What does the speaker mean?",
          options: [
            "The traffic was bad before.",
            "The traffic is normal for me.",
            "I do not drive now."
          ],
          answer: 1,
          why: "With \"am\" before it, \"used to\" means that it is no problem."
        },
        {
          q: "She grew up in Shimla, so she ___ cold winters.",
          options: [
            "is used to",
            "used to",
            "uses to"
          ],
          answer: 0,
          why: "Cold winters are normal for her. This needs \"is\"."
        },
        {
          q: "They aren't used to ___ with their hands.",
          options: [
            "eat",
            "ate",
            "eating"
          ],
          answer: 2,
          why: "After \"aren't used to\", a verb takes -ing."
        }
      ]
    },
    {
      name: "What does \"get used to\" mean?",
      say: [
        "It means: something is new, and it is slowly *becoming normal*. *Get* can be in any time. After it comes a thing, *it*, or a verb with *-ing*."
      ],
      tables: [
        {
          cols: [
            "When",
            "Say"
          ],
          rows: [
            [
              "Going on now",
              "I'*m getting used to* my new school."
            ],
            [
              "Done",
              "I *got used to* the food in a week."
            ],
            [
              "Later",
              "Don't worry, you'*ll get used to* it."
            ],
            [
              "Not possible",
              "I *can't get used to* wear*ing* a tie."
            ]
          ],
          note: "Compare: \"I'm getting used to it\" is the way there. \"I'm used to it\" is the end."
        }
      ],
      not: {
        wrong: "I am getting used to live alone.",
        right: "I am getting used to living alone."
      },
      try: [
        {
          q: "The new bed felt strange, but I soon ___ it.",
          options: [
            "used to",
            "got used to",
            "use to"
          ],
          answer: 1,
          why: "It became normal, so you need \"got\"."
        },
        {
          q: "The baby is slowly getting used to ___ in her own room.",
          options: [
            "sleeping",
            "sleep",
            "slept"
          ],
          answer: 0,
          why: "After \"get used to\", a verb takes -ing."
        },
        {
          q: "\"I hate these new shoes!\" \"You ___ them.\"",
          options: [
            "'ll used to",
            "'re get used to",
            "'ll get used to"
          ],
          answer: 2,
          why: "After \"will\" comes the plain verb \"get\": you'll get used to them."
        }
      ]
    },
    {
      name: "I used to drive, or I am used to driving?",
      say: [
        "Look at the word *before* \"used to\". Is it am, is, are, was, were or get? Then use *-ing*. Is there only the person? Then use the *plain* verb."
      ],
      tables: [
        {
          cols: [
            "Before, not now",
            "Normal for me"
          ],
          rows: [
            [
              "I *used to drive* at night. (I stopped)",
              "I'*m used to driving* at night. (no problem)"
            ],
            [
              "He *used to live* alone. (not now)",
              "He'*s used to living* alone. (he is fine)"
            ],
            [
              "I *didn't use to cook*. (now I do)",
              "I'*m not used to cooking*. (it is hard for me)"
            ]
          ],
          note: "A quick test: say \"it\". \"I'm used to it\" works, so use -ing. \"I used to it\" does not work, so use the plain verb."
        }
      ],
      not: {
        wrong: "When I was a boy, I was used to climb trees.",
        right: "When I was a boy, I used to climb trees."
      },
      try: [
        {
          q: "When we were small, we ___ mangoes from that garden.",
          options: [
            "are used to stealing",
            "used to stealing",
            "used to steal"
          ],
          answer: 2,
          why: "An old habit, with nothing before \"used to\": the plain verb."
        },
        {
          q: "He is a doctor. He ___ blood.",
          options: [
            "is used to seeing",
            "used to seeing",
            "is used to see"
          ],
          answer: 0,
          why: "Seeing blood is normal for him: \"is used to\" and -ing."
        },
        {
          q: "\"She used to dance.\" What does it mean?",
          options: [
            "Dancing is easy for her.",
            "She danced often, but not now.",
            "She is learning to dance."
          ],
          answer: 1,
          why: "Nothing comes before \"used to\", so it is an old habit that has stopped."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Then and now",
      ex: [
        "I used to hate coffee. Now I love it.",
        "There used to be a park here.",
        "We used to be neighbours.",
        "I didn't use to need glasses."
      ]
    },
    {
      name: "Family and friends",
      ex: [
        "My father used to tell us stories.",
        "Did you use to fight with your sister?",
        "You never used to call so late!",
        "The kids are used to our dog."
      ]
    },
    {
      name: "A new place",
      ex: [
        "I'm not used to this weather.",
        "Are you getting used to the city?",
        "You'll get used to it.",
        "I can't get used to the food here."
      ]
    },
    {
      name: "At work",
      ex: [
        "I used to work nights.",
        "I'm used to working with new people.",
        "We're still getting used to the new office.",
        "I usually start at nine."
      ]
    }
  ],
  talk: {
    title: "A short talk: a new city",
    lines: [
      [
        "Kavita",
        "So, how is Chennai? *Are* you *getting used to* it?"
      ],
      [
        "Rohan",
        "Slowly. I'*m* still not *used to* the heat."
      ],
      [
        "Kavita",
        "*Didn't* you *use to* live in Nagpur? That's hot too!"
      ],
      [
        "Rohan",
        "True, but it's dry there. And I *used to* walk everywhere. Now I *usually* take an auto."
      ],
      [
        "Kavita",
        "What about the food?"
      ],
      [
        "Rohan",
        "Oh, I love it. I *never used to* eat rice at night, and now I do."
      ],
      [
        "Kavita",
        "See? You *got used to* that very fast."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "How things were before, and are not now",
        r: "\"used to\" with the plain verb: a past habit or state that is not true any more.",
        ex: [
          "I used to work night shifts.",
          "We used to deploy by hand.",
          "There used to be a staging server."
        ]
      },
      {
        name: "What is normal for you now",
        r: "\"be used to\" with a thing or an -ing word: it is no problem for you. The time is in am, is or was.",
        ex: [
          "I'm used to working late.",
          "She is used to tight deadlines.",
          "I wasn't used to speaking in meetings."
        ]
      },
      {
        name: "Something new that is becoming normal",
        r: "\"get used to\" with a thing or an -ing word. \"get\" can be in any time.",
        ex: [
          "I'm getting used to the new editor.",
          "She got used to working on her own.",
          "You'll get used to the on-call rota."
        ]
      },
      {
        name: "A repeated past action, in a story",
        r: "\"would\" with the plain verb, once the time is clear. For a past state (be, have, live, know), keep \"used to\".",
        ex: [
          "Every Friday we would deploy by hand, and something would break.",
          "We used to release monthly. We would freeze the code a week before."
        ]
      },
      {
        name: "What a tool is for",
        r: "\"is used to\" with the plain verb gives the job of a tool. \"is used for\" with a thing or an -ing word says the same.",
        ex: [
          "This script is used to deploy the app.",
          "Redis is used to cache the sessions.",
          "The flag is used for testing."
        ]
      }
    ],
    words: "in those days, at my last company, before the migration; any more, no longer, now.",
    no: [
      {
        name: "A habit you have now",
        ex: "I usually reach the office by nine.",
        t: "present"
      },
      {
        name: "One event, a number of times, or how long",
        ex: "I worked there for five years.",
        t: "past"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      ask: "did",
      who: "who",
      neg: "not",
      small: "used to",
      verb: "action",
      what: "the rest"
    },
    frames: [
      {
        tab: "Then",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "small",
            "used to"
          ],
          [
            "verb",
            "work"
          ],
          [
            "what",
            "late"
          ]
        ],
        end: ".",
        say: "I used to work late.",
        note: "A past habit that has stopped: \"used to\" and the plain verb. Always \"used\", with a d."
      },
      {
        tab: "Not",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "neg",
            "didn't"
          ],
          [
            "small",
            "use to"
          ],
          [
            "verb",
            "work"
          ],
          [
            "what",
            "late"
          ]
        ],
        end: ".",
        say: "I didn't use to work late.",
        note: "\"didn't\" carries the past, so \"used\" loses its d: use to."
      },
      {
        tab: "Ask",
        blocks: [
          [
            "ask",
            "did"
          ],
          [
            "who",
            "you"
          ],
          [
            "small",
            "use to"
          ],
          [
            "verb",
            "work"
          ],
          [
            "what",
            "late"
          ]
        ],
        end: "?",
        say: "Did you use to work late?",
        note: "\"did\" moves to the front. Still \"use to\", with no d, and the plain verb."
      },
      {
        tab: "Normal now",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "small",
            "am used to"
          ],
          [
            "verb",
            "working"
          ],
          [
            "what",
            "late"
          ]
        ],
        end: ".",
        say: "I am used to working late.",
        note: "\"am\" comes in and the meaning changes: it is normal for me now. The action takes -ing."
      },
      {
        tab: "Getting",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "small",
            "am getting used to"
          ],
          [
            "verb",
            "working"
          ],
          [
            "what",
            "late"
          ]
        ],
        end: ".",
        say: "I am getting used to working late.",
        note: "With \"getting\", it is becoming normal, step by step. The action takes -ing again."
      }
    ]
  },
  form: [
    [
      "a past habit or state, now changed",
      "used to + plain verb",
      "I used to work nights."
    ],
    [
      "not",
      "didn't use to / never used to + plain verb",
      "I didn't use to write tests."
    ],
    [
      "question",
      "did + person + use to + plain verb",
      "Did you use to work with clients?"
    ],
    [
      "a repeated past action, in a story",
      "would + plain verb",
      "Every Friday we would deploy by hand."
    ],
    [
      "normal for me now",
      "am / is / are used to + a thing or -ing",
      "I'm used to working late."
    ],
    [
      "normal for me then",
      "was / were used to + a thing or -ing",
      "I wasn't used to speaking in meetings."
    ],
    [
      "becoming normal",
      "get used to + a thing or -ing",
      "I'm getting used to the new tool."
    ],
    [
      "the job of a tool",
      "is used to + plain verb",
      "This script is used to deploy the app."
    ]
  ],
  rules: [
    {
      r: "In a story, \"would\" can tell an old habit too, when the time is already clear. Use it only for actions. For be, have, live and know, keep \"used to\".",
      ex: [
        "On Sundays my grandfather would take us to the river.",
        "He used to have an old jeep."
      ],
      not: "In those days he would have an old jeep.",
      more: true
    },
    {
      r: "\"It is used to\" + a plain verb says what a tool is for. Here \"used\" is the common verb \"use\", said \"yoozd\".",
      ex: [
        "This brush is used to clean bottles.",
        "A thermometer is used to check your temperature."
      ],
      more: true
    },
    {
      r: "To make the change very clear, add \"any more\" or \"no longer\" to the half about now.",
      ex: [
        "I used to eat meat, but I don't any more.",
        "We used to have a car, but we no longer need one."
      ],
      more: true
    },
    {
      r: "In formal writing you may meet \"accustomed to\" for \"used to\", and in old British books \"used not to\". You do not need to use them.",
      ex: [
        "She is accustomed to long journeys."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "\"used to\" is said \"YOOS-tuh\": an s, not a z, and you do not hear the d.",
      ex: [
        "I used to work alone.",
        "We used to test by hand."
      ]
    },
    {
      r: "After \"did\" it sounds exactly the same, so the ear cannot help with the spelling: write \"didn't use to\".",
      ex: [
        "I didn't use to write tests.",
        "Did you use to work nights?"
      ]
    },
    {
      r: "The verb \"used\", as in \"I used the old API\", is \"YOOZD\", with a z. Both can meet in one sentence.",
      ex: [
        "I used the old API. (YOOZD)",
        "I used to use the old API. (YOOS-tuh YOOZ)",
        "This tool is used to build the app. (YOOZD)"
      ]
    },
    {
      r: "Before a vowel sound, \"to\" is fuller: \"used to it\" is \"YOOS-too it\".",
      ex: [
        "I'm used to it.",
        "She's getting used to it."
      ]
    },
    {
      r: "In a then-and-now answer, stress what changed, and stress \"now\". Keep \"used to\" quick.",
      ex: [
        "I used to work aLONE. NOW I lead a TEAM.",
        "We used to release MONTHly. NOW we release every DAY."
      ]
    }
  ],
  traps: [
    {
      wrong: "I use to live in Delhi before my marriage.",
      right: "I used to live in Delhi before my marriage.",
      note: "Write the d when there is no \"did\", though the ear does not hear it. (Step 2)",
      habit: true
    },
    {
      wrong: "These days I use to drink green tea.",
      right: "These days I usually drink green tea.",
      note: "For a habit now, say \"usually\". Others think that \"use to\" is about the past. (Step 4)",
      habit: true
    },
    {
      wrong: "I am not used to eat with a fork.",
      right: "I am not used to eating with a fork.",
      note: "After \"am used to\", a verb takes -ing. (Step 6)",
      habit: true
    },
    {
      wrong: "Earlier I was used to go by bus.",
      right: "I used to go by bus.",
      note: "For an old habit there is no \"was\" before \"used to\". (Step 8)",
      habit: true
    },
    {
      wrong: "I used to it now.",
      right: "I'm used to it now.",
      note: "For what is normal for you, \"am\" must come first. (Step 6)"
    },
    {
      wrong: "I used to working in a shop.",
      right: "I used to work in a shop.",
      note: "With nothing before \"used to\", the verb is plain. (Step 8)"
    },
    {
      wrong: "I didn't use to liked dogs.",
      right: "I didn't use to like dogs.",
      note: "The past is in \"didn't\" already, so the verb is plain. (Step 3)"
    },
    {
      wrong: "I used to visit Agra three times.",
      right: "I visited Agra three times.",
      note: "With a number of times, use the past form. (Step 5)"
    },
    {
      wrong: "As a child I would be very shy.",
      right: "As a child I used to be very shy.",
      note: "\"Would\" can tell old actions, not how someone was. The full rule is under Advanced."
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Farhan used to smoke.\" Does he smoke now?",
      options: [
        "Yes, he still smokes.",
        "No, that has changed.",
        "We cannot tell from this."
      ],
      answer: 1,
      why: "\"Used to\" tells of an old habit that has stopped. For a habit he has now, we say \"He smokes\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"Priya is used to getting up at five.\" How does she find it?",
      options: [
        "Normal: it is no problem for her.",
        "She did it once and has stopped.",
        "She has never done it."
      ],
      answer: 0,
      why: "With \"is\" before it, \"used to\" means that it is normal for her. It says nothing about stopping."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "\"I'm getting used to my new glasses.\" Do they feel normal yet?",
      options: [
        "Yes, completely.",
        "Not yet, but it is getting easier.",
        "No, and it is not getting better."
      ],
      answer: 1,
      why: "\"Getting used to\" shows a change in progress: it is becoming normal, step by step."
    },
    {
      t: "match",
      stage: 1,
      step: 8,
      left: [
        "I used to drive at night.",
        "I'm used to driving at night.",
        "I'm getting used to driving at night.",
        "I usually drive at night."
      ],
      right: [
        "I did it before, not now",
        "it is normal for me",
        "it is becoming normal",
        "I do it now, most of the time"
      ],
      why: "With nothing before it, \"used to\" is the past. With am or getting, it means normal, and -ing follows. \"Usually\" is for now."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "We ___ eat out every weekend. Now we cook at home.",
      options: [
        "used to",
        "use to",
        "are used to"
      ],
      answer: 0,
      why: "An old habit that has changed: \"used to\", with a d, and the plain verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I use to live in a village before I came here.",
      answers: [
        "I used to live in a village before I came here.",
        "I lived in a village before I came here.",
        "Before I came here I used to live in a village.",
        "Before I came here I lived in a village."
      ],
      why: "With no \"did\" before it, write \"used to\", with a d. You hear \"yoos-tuh\", but you write \"used\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Write it the careful way: \"I didn't ___ to like spicy food.\" (use)",
      answers: [
        "use"
      ],
      why: "After \"didn't\" the verb is plain: use to. The past is already in \"did\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "did",
        "you",
        "use",
        "to",
        "have",
        "long",
        "hair"
      ],
      end: "?",
      answers: [
        "Did you use to have long hair?"
      ],
      why: "\"Did\" first, then the person, then \"use to\" and the plain verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Meera is used to ___ in heavy traffic. (drive)",
      answers: [
        "driving"
      ],
      why: "\"Is used to\" means that it is normal for her, and the verb after it takes -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "I am used to live alone.",
      answers: [
        "I am used to living alone.",
        "I used to live alone."
      ],
      why: "After \"am used to\", the verb takes -ing: living. Without \"am\", it is an old habit: I used to live alone."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "It took a month, but I finally ___ my new glasses.",
      options: [
        "got used to",
        "used to",
        "was use to"
      ],
      answer: 0,
      why: "The change is complete: \"got used to\" and the thing."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Don't worry, you will soon ___ used to the cold. (get)",
      answers: [
        "get",
        "be"
      ],
      why: "After \"will\" the verb is plain: get used to. It will become normal."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "I ___ in that house for five years.",
      options: [
        "lived",
        "used to live",
        "was used to live"
      ],
      answer: 0,
      why: "\"For five years\" says how long, so use the past form."
    },
    {
      t: "choose",
      stage: 2,
      q: "When I was a student, I ___ a very old scooter.",
      options: [
        "used to have",
        "would have",
        "was used to have"
      ],
      answer: 0,
      why: "\"Have\" is not an action here, so \"used to\". \"Would\" is only for repeated actions."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "These days I use to get up at six.",
      answers: [
        "These days I usually get up at six.",
        "These days I get up at six.",
        "These days I normally get up at six.",
        "I usually get up at six these days.",
        "I get up at six these days.",
        "I normally get up at six these days."
      ],
      why: "\"Used to\" is only for the past. For a habit now, use the present form, often with \"usually\"."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "I'm",
        "used",
        "to",
        "the",
        "heat",
        "here,",
        "day",
        "by",
        "day."
      ],
      gap: 1,
      word: "getting",
      options: [
        "getting",
        "get",
        "got"
      ],
      why: "After \"I'm\" the form is -ing: I'm getting used to. It is becoming normal."
    },
    {
      t: "choose",
      stage: 2,
      q: "This knife ___ bread.",
      options: [
        "is used to cut",
        "is used to cutting",
        "used to cutting"
      ],
      answer: 0,
      why: "A tool and its job: \"is used to\" and the plain verb. For a knife, nothing is normal or strange."
    },
    {
      t: "dictate",
      stage: 3,
      step: 2,
      say: "I used to live alone, but now I live with friends.",
      why: "You hear \"yoos-tuh\", but with no \"did\" you write \"used to\", with a d."
    },
    {
      t: "dictate",
      stage: 3,
      step: 6,
      say: "I'm not used to eating so late at night.",
      why: "With \"I'm\" before it, \"used to\" means normal for me, and the verb takes -ing: eating."
    },
    {
      t: "say",
      stage: 3,
      step: 1,
      text: "I used to write long letters. Now I only send messages."
    },
    {
      t: "build",
      stage: 3,
      step: 1,
      start: "I walked to work.",
      steps: [
        {
          add: "used to",
          answers: [
            "I used to walk to work."
          ],
          bad: [
            "I use to walk to work.",
            "I used to walked to work."
          ]
        },
        {
          add: "in Pune",
          answers: [
            "I used to walk to work in Pune.",
            "In Pune I used to walk to work."
          ],
          bad: [
            "I use to walk to work in Pune.",
            "I used to walking to work in Pune."
          ]
        },
        {
          add: "but now I drive",
          answers: [
            "I used to walk to work in Pune, but now I drive.",
            "In Pune I used to walk to work, but now I drive."
          ],
          bad: [
            "I used to walk to work in Pune, but now I use to drive."
          ]
        }
      ],
      why: "\"Used to\" takes the plain verb: walk, not walked. The half about now is in the present: I drive."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A friend has just moved to your city and says that the traffic is very hard. Say, from your own life, that it gets easier.",
      plain: "First it was hard for me also, then I am used to it.",
      answers: [
        "It was hard for me at first too, but I got used to it.",
        "I wasn't used to it at first either, but I got used to it in a month.",
        "You'll get used to it. It was hard for me at first too."
      ],
      need: [
        {
          label: "The change, with \"got used to\" or \"get used to\"",
          any: [
            "got used to",
            "get used to",
            "getting used to",
            "gotten used to"
          ]
        }
      ],
      avoid: [
        {
          label: "For the change, \"I got used to it\", not \"then I am used to it\"",
          any: [
            "then i am used to it",
            "then i was used to it"
          ]
        },
        {
          label: "After \"get used to\": a thing, \"it\" or an -ing word",
          any: [
            "got used to do",
            "got used to work",
            "get used to do",
            "get used to work",
            "got used to handle",
            "get used to handle"
          ]
        }
      ],
      bad: [
        "First it was hard for me also, then I am used to it now.",
        "It was hard for me at first too, but I got used to handle it."
      ],
      why: "\"am used to\" is a state. The change from hard to normal needs \"get\": I got used to it, you will get used to it.",
      step: 7
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "Earlier I was used to go by bus, but now I use to take the metro.",
      answers: [
        "Earlier I used to go by bus, but now I take the metro.",
        "Earlier I used to go by bus, but now I usually take the metro.",
        "I used to go by bus, but now I take the metro.",
        "I used to go by bus, but now I usually take the metro.",
        "I used to go by bus earlier, but now I take the metro.",
        "I used to go by bus earlier, but now I usually take the metro.",
        "Earlier I went by bus, but now I take the metro.",
        "Earlier I went by bus, but now I usually take the metro."
      ],
      why: "Two mistakes. The old habit is \"I used to go\", with no \"was\". The habit now takes the present form: I take."
    },
    {
      t: "choose",
      stage: 3,
      q: "Three of these are right. Which one is not?",
      options: [
        "Every summer we would sleep on the roof.",
        "Every summer we used to sleep on the roof.",
        "In those days we would have a black cow.",
        "In those days we used to have a black cow."
      ],
      answer: 2,
      why: "Sleeping is a repeated action, so both forms work. Having a cow is not an action, so only \"used to\"."
    },
    {
      t: "fill",
      stage: 3,
      step: 2,
      q: "There ___ be a cinema here, but they closed it last year.",
      answers: [
        "used to"
      ],
      why: "It was here before, and it has gone: \"There used to be\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I didn't use to ate fish.",
      answers: [
        "I didn't use to eat fish.",
        "I didn't used to eat fish.",
        "I never used to eat fish.",
        "I didn't eat fish."
      ],
      why: "After \"use to\" the verb is plain: eat. The past is in \"didn't\", once."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "I",
        "never",
        "used",
        "to",
        "drink",
        "coffee"
      ],
      answers: [
        "I never used to drink coffee."
      ],
      why: "\"Never\" goes before \"used to\". There is no \"did\" here, so \"used\" keeps its d."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "I ___ have breakfast at eight, and today I am late.",
      options: [
        "usually",
        "use to",
        "used to"
      ],
      answer: 0,
      why: "It is your habit now, so say \"usually\" with the present form."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "She ___ to take sugar in her tea, but she stopped last year. (use)",
      answers: [
        "used"
      ],
      why: "She stopped, so it is an old habit: used to."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I used to meet my wife for the first time at a wedding in 2012.",
      answers: [
        "I met my wife for the first time at a wedding in 2012.",
        "In 2012 I met my wife for the first time at a wedding.",
        "I first met my wife at a wedding in 2012."
      ],
      why: "It happened once, so use the past form: met."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Last year he ___ to Dubai three times. (go)",
      answers: [
        "went"
      ],
      why: "\"Three times\" is a number of times, so use the past form: went."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I used to living in a small town when I was a boy.",
      answers: [
        "I used to live in a small town when I was a boy.",
        "When I was a boy, I used to live in a small town.",
        "I was used to living in a small town when I was a boy.",
        "I lived in a small town when I was a boy."
      ],
      why: "With nothing before \"used to\", the verb is plain: live."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Before we bought a car, we used to ___ the bus. (take)",
      answers: [
        "take"
      ],
      why: "An old habit, with nothing before \"used to\": the plain verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "My mother is a nurse, so she is used to ___ at night. (work)",
      answers: [
        "working"
      ],
      why: "\"Is\" comes before \"used to\", so it means normal for her, and the verb takes -ing."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "I ___ noise. I have three children!",
      options: [
        "used to",
        "'m used to",
        "use to"
      ],
      answer: 1,
      why: "Noise is normal for you now, so \"am\" must come first."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about how your life has changed since you were a child. Say how it used to be, one thing you did not use to do, and what you are used to now.",
      min: 5,
      checklist: [
        "\"used to\" with a d and a plain verb for the old way",
        "\"didn't use to\" or \"never used to\", once",
        "\"am used to\" or \"got used to\", followed by a thing or an -ing word"
      ],
      model: "When I was a child, we used to live in a small town near Indore. We used to play outside until dark, and there used to be only one phone in our street. I didn't use to like the city, because it was so loud. After my marriage I moved to Mumbai, and I got used to the crowds in a year. Now I'm used to travelling by local train, and I usually read on the way."
    },
    {
      kind: "speak",
      ask: "An interviewer asks: \"How have you changed as an engineer?\" Answer in 40 seconds with one \"used to\", one \"got used to\" and one \"I'm used to\".",
      secs: 40,
      checklist: [
        "I said \"YOOS-tuh\", with an s and no d sound",
        "After \"I'm used to\" and \"got used to\" I said a thing or an -ing word",
        "I stressed what changed, and \"now\""
      ],
      model: "Three years ago I used to say yes to every request, so I was always late. I didn't use to ask questions in planning, either. My lead showed me how to push back with facts, and slowly I got used to saying no. Now I'm used to giving an estimate and defending it. I still find it hard with senior clients, but I'm getting used to that too."
    }
  ],
  probe: [
    6,
    10,
    23
  ],
  see: [
    "t:past",
    "t:past-doing",
    "t:ing-to",
    "t:passive",
    "u:sp-about-you",
    "u:sp-weakness"
  ],
  advPractice: [
    14,
    17,
    24
  ]
};
