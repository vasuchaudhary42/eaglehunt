// Grammar topic "purpose". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "purpose",
  name: "Purpose: to, in order to, so that, for",
  title: "I called to check; so that we can; a tool for testing",
  level: "core",
  hook: "Say why with to + verb: I went out to buy milk. Before a thing: for milk. With a new person and verb: so that.",
  use: "To say why you do something, what a thing is for, and what you want to avoid.",
  glance: {
    cols: [
      "What comes next",
      "Use",
      "Example"
    ],
    rows: [
      [
        "An action",
        "*to* + verb",
        "I went out *to buy* milk."
      ],
      [
        "A thing",
        "*for*",
        "I went out *for* milk."
      ],
      [
        "The use of a thing",
        "*for* + -ing",
        "This bag is *for carrying* milk."
      ],
      [
        "A new person + verb",
        "*so that*",
        "I bought milk *so that you could* have tea."
      ],
      [
        "Something you do not want",
        "*so that ... don't*",
        "Shut the fridge *so that* the milk *doesn't* go bad."
      ],
      [
        "A question",
        "*What ... for?*",
        "*What* is this bag *for*?"
      ]
    ]
  },
  steps: [
    {
      name: "How do I say why I do something?",
      say: [
        "Say *to* + the verb. It answers the question \"Why?\" The verb after \"to\" has nothing added, also when you talk about the past."
      ],
      tables: [
        {
          cols: [
            "What",
            "Why: to + verb"
          ],
          rows: [
            [
              "I stopped",
              "*to buy* some flowers."
            ],
            [
              "She is saving money",
              "*to visit* Kerala."
            ],
            [
              "He called",
              "*to say* happy birthday."
            ],
            [
              "We need a van",
              "*to move* the sofa."
            ],
            [
              "I am writing",
              "*to ask* about the room."
            ]
          ],
          note: "In formal writing you will also see \"in order to\". It means the same: \"We closed the road in order to repair it.\""
        }
      ],
      not: {
        wrong: "He called to said thank you.",
        right: "He called to say thank you."
      },
      try: [
        {
          q: "I turned on the light ___ my book.",
          options: [
            "to find",
            "to found",
            "find"
          ],
          answer: 0,
          why: "\"To\" + the verb with nothing added, also in the past."
        },
        {
          q: "\"She went to Pune to see her aunt.\" Which question does \"to see her aunt\" answer?",
          options: [
            "When?",
            "Why?"
          ],
          answer: 1,
          why: "\"To\" + verb gives the reason for the trip."
        },
        {
          q: "We sat down ___.",
          options: [
            "for to rest",
            "to rest"
          ],
          answer: 1,
          why: "Only \"to\" goes before the verb. \"For to\" is never right."
        }
      ]
    },
    {
      name: "Do I say to or for?",
      say: [
        "Look at the next word. An action takes *to*: to eat. A thing takes *for*: for lunch. Do not say \"for\" + -ing about why a person does something."
      ],
      tables: [
        {
          cols: [
            "to + an action",
            "for + a thing"
          ],
          rows: [
            [
              "We stopped *to have* tea.",
              "We stopped *for* tea."
            ],
            [
              "She is here *to see* the dentist.",
              "She is here *for* a check-up."
            ],
            [
              "He went *to get* some bread.",
              "He went *for* some bread."
            ],
            [
              "Let's go out *to walk* the dog.",
              "Let's go out *for* a walk."
            ]
          ],
          note: "After thanks and sorry, \"for\" + -ing is right: \"Thanks for coming.\" \"Sorry for shouting.\""
        }
      ],
      not: {
        wrong: "I came to Delhi for meeting my cousin.",
        right: "I came to Delhi to meet my cousin."
      },
      try: [
        {
          q: "I went to the chemist ___ some tablets.",
          options: [
            "for",
            "to"
          ],
          answer: 0,
          why: "\"Some tablets\" is a thing, so use \"for\"."
        },
        {
          q: "I went to the chemist ___ some tablets.",
          options: [
            "for buying",
            "to buy"
          ],
          answer: 1,
          why: "\"Buy\" is an action, and it is why you went: to buy."
        },
        {
          q: "Thanks ___ me home.",
          options: [
            "to drive",
            "for driving"
          ],
          answer: 1,
          why: "After \"thanks\", use \"for\" + -ing."
        }
      ]
    },
    {
      name: "How do I say what a thing is for?",
      say: [
        "To name the use of a thing, say *for* + *-ing*. A brush, for example, is for painting. To ask about it, start with *What* and put *for* at the end."
      ],
      tables: [
        {
          cols: [
            "Question",
            "Answer"
          ],
          rows: [
            [
              "*What* is this key *for*?",
              "It'*s for opening* the back gate."
            ],
            [
              "*What* is that blue bin *for*?",
              "It'*s for* paper."
            ],
            [
              "*What* do you use this pan *for*?",
              "*For making* dosas."
            ]
          ]
        },
        {
          title: "The thing, or the person?",
          cols: [
            "You talk about",
            "Say"
          ],
          rows: [
            [
              "The thing and its use",
              "This cream is *for treating* burns."
            ],
            [
              "A person who uses it",
              "I use this cream *to treat* burns."
            ]
          ]
        }
      ],
      not: {
        wrong: "This spray is for kill mosquitoes.",
        right: "This spray is for killing mosquitoes."
      },
      try: [
        {
          q: "This small knife is for ___ fruit.",
          options: [
            "cut",
            "cutting",
            "to cut"
          ],
          answer: 1,
          why: "The use of a thing: \"for\" + -ing."
        },
        {
          q: "Which question asks about the use of a thing?",
          options: [
            "What is this button for?",
            "For what is this button is?"
          ],
          answer: 0,
          why: "\"What\" comes first, and \"for\" stays at the end."
        },
        {
          q: "I use an old toothbrush ___ my shoes.",
          options: [
            "to clean",
            "for clean"
          ],
          answer: 0,
          why: "A person uses it, so \"to\" + the verb. After \"for\", the verb would need -ing."
        }
      ]
    },
    {
      name: "I called to know, or to find out?",
      say: [
        "*Know* means that you already have the information. When you want to get it, say *to ask*, *to find out* or *to check*. \"I want to know\" and \"I'd like to know\" are right."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Get information from a person",
              "I called *to ask* about the price."
            ],
            [
              "Discover something",
              "I went there *to find out* the date."
            ],
            [
              "Be sure that it is right",
              "I looked again *to check* the address."
            ],
            [
              "Say what you wish",
              "I'*d like to know* the price."
            ]
          ]
        }
      ],
      not: {
        wrong: "I am calling to know your address.",
        right: "I am calling to ask for your address."
      },
      try: [
        {
          q: "I went online ___ when the match starts.",
          options: [
            "to know",
            "to find out"
          ],
          answer: 1,
          why: "You did not have the information yet. You went to get it: to find out."
        },
        {
          q: "I'd like ___ your opinion.",
          options: [
            "to know",
            "for knowing"
          ],
          answer: 0,
          why: "After \"I'd like\", \"to know\" is right: it names your wish."
        },
        {
          q: "She phoned the school ___ about the fees.",
          options: [
            "to know",
            "to ask"
          ],
          answer: 1,
          why: "Phoning is how she gets the information, so she phoned to ask."
        }
      ]
    },
    {
      name: "When do I say so that?",
      say: [
        "Use *so that* when a new person or thing comes next, with its own verb. In speech, people often drop \"that\": \"so I can see\". When the same person does both, *to* is shorter."
      ],
      tables: [
        {
          cols: [
            "Same person: to",
            "Someone or something new: so that"
          ],
          rows: [
            [
              "I came early *to help*.",
              "I came early *so that you could* rest."
            ],
            [
              "He moved *to see* better.",
              "He moved *so that I could* see better."
            ],
            [
              "Open the window *to get* some air.",
              "Open the window *so that the smoke can* get out."
            ]
          ],
          note: "A short way with a new person: \"for\" + person + \"to\". \"I left some rice for Asha to eat.\""
        }
      ],
      not: {
        wrong: "Speak loudly so as Grandpa can hear.",
        right: "Speak loudly so that Grandpa can hear."
      },
      try: [
        {
          q: "I wrote down the address ___ my father could find the place.",
          options: [
            "to",
            "for",
            "so that"
          ],
          answer: 2,
          why: "\"My father\" is a new person with a verb of his own: so that."
        },
        {
          q: "I took a taxi ___ there on time.",
          options: [
            "to get",
            "so that get"
          ],
          answer: 0,
          why: "The same person does both, so \"to\" + the verb is enough."
        },
        {
          q: "Turn on the light ___ see.",
          options: [
            "to we can",
            "so we can"
          ],
          answer: 1,
          why: "\"We can see\" is a full sentence, so it needs \"so that\" or, in speech, \"so\"."
        }
      ]
    },
    {
      name: "After so that: can, could or will?",
      say: [
        "Look at the first part. If it is about now or later, use *can*, *will* or the present. If it is about the past, use *could* or *would*."
      ],
      tables: [
        {
          cols: [
            "First part",
            "After so that",
            "Example"
          ],
          rows: [
            [
              "Now or later",
              "can",
              "I'll write clearly so that you *can* read it."
            ],
            [
              "Now or later",
              "will, or the present",
              "Take a photo so that you *remember* it."
            ],
            [
              "In the past",
              "could",
              "I wrote clearly so that she *could* read it."
            ],
            [
              "In the past",
              "would",
              "We left a light on so that he *would* see the house."
            ]
          ],
          note: "If the goal is still ahead of us now, \"can\" is also right: \"I gave him my number so that he can call me tomorrow.\""
        }
      ],
      tip: "Two past parts go together: \"left ... could\", \"gave ... would\".",
      try: [
        {
          q: "I gave him my number so that he ___ call me.",
          options: [
            "could",
            "can to"
          ],
          answer: 0,
          why: "\"Gave\" is past, so \"can\" becomes \"could\"."
        },
        {
          q: "Please sit here so that I ___ see you.",
          options: [
            "could to",
            "can"
          ],
          answer: 1,
          why: "It is about now, so \"can\", and the verb follows with no \"to\"."
        },
        {
          q: "Last night we spoke softly so that the baby ___ wake up.",
          options: [
            "won't",
            "wouldn't"
          ],
          answer: 1,
          why: "\"Spoke\" is past, so \"will not\" becomes \"would not\"."
        }
      ]
    },
    {
      name: "How do I say what I don't want?",
      say: [
        "The easy way is *so that* + person + *don't*, *won't* or *wouldn't*. You can also say *so as not to* + verb, or *to avoid* + -ing. Do not use \"not to\" alone."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Example"
          ],
          rows: [
            [
              "so that ... don't",
              "Write it down *so that you don't* forget."
            ],
            [
              "so that ... wouldn't",
              "I ran *so that I wouldn't* miss the bus."
            ],
            [
              "so as not to + verb",
              "She whispered *so as not to* wake him."
            ],
            [
              "in order not to + verb",
              "She took a cab *in order not to* be late."
            ],
            [
              "to avoid + -ing",
              "We left at six *to avoid* driv*ing* in the dark."
            ]
          ],
          note: "\"So as not to\" and \"in order not to\" are more formal."
        }
      ],
      not: {
        wrong: "I wore boots for not getting wet.",
        right: "I wore boots so that I wouldn't get wet."
      },
      try: [
        {
          q: "We whispered ___ disturb the others.",
          options: [
            "so as not to",
            "for not",
            "so that not"
          ],
          answer: 0,
          why: "\"So as not to\" + the verb. \"So that\" needs a person after it."
        },
        {
          q: "Put a lid on it so that it ___ get cold.",
          options: [
            "not",
            "doesn't"
          ],
          answer: 1,
          why: "After \"so that\" you need a full sentence: it doesn't get cold."
        },
        {
          q: "I took the back road to avoid ___ in traffic.",
          options: [
            "sit",
            "to sit",
            "sitting"
          ],
          answer: 2,
          why: "After \"avoid\" the verb takes -ing."
        }
      ]
    },
    {
      name: "so, or so that?",
      say: [
        "*So that* gives your goal: what you want. *So* after a comma gives the result: what happened. Can you say \"because I wanted\"? Then it is a goal."
      ],
      tables: [
        {
          cols: [
            "A goal: so that",
            "A result: , so"
          ],
          rows: [
            [
              "I shut the gate *so that* the dog could not get out.",
              "The gate was open, *so* the dog got out."
            ],
            [
              "I studied hard *so that* I would pass.",
              "I studied hard, *so* I passed."
            ],
            [
              "He took a loan *so that* he could buy a car.",
              "He had no money, *so* he took a loan."
            ]
          ],
          note: "In formal writing, \"so that\" can also give a result. In speech, say \"so\"."
        }
      ],
      not: {
        wrong: "It was raining, so that we stayed in.",
        right: "It was raining, so we stayed in."
      },
      to: [
        "joining"
      ],
      try: [
        {
          q: "I was hungry, ___ I ate a banana.",
          options: [
            "so that",
            "so"
          ],
          answer: 1,
          why: "Eating is what happened next: a result."
        },
        {
          q: "I'm learning Kannada ___ I can talk to my neighbours.",
          options: [
            "so that",
            "because of"
          ],
          answer: 0,
          why: "Talking to them is the goal: so that."
        },
        {
          q: "\"He spoke slowly so that we could follow.\" Is it a goal or a result?",
          options: [
            "A goal",
            "A result"
          ],
          answer: 0,
          why: "He wanted us to follow. That was his goal, so he spoke slowly."
        }
      ]
    },
    {
      name: "How do I start an instruction?",
      say: [
        "Put the goal first: *To* + verb, then a comma, then what to do. Do not start with \"For\" + -ing. You can also put the goal at the end, with no comma."
      ],
      tables: [
        {
          cols: [
            "Goal first",
            "Goal at the end"
          ],
          rows: [
            [
              "*To open* the box, pull the red tab.",
              "Pull the red tab *to open* the box."
            ],
            [
              "*To get* to the station, take bus 12.",
              "Take bus 12 *to get* to the station."
            ],
            [
              "*To save* money, cook at home.",
              "Cook at home *to save* money."
            ]
          ]
        }
      ],
      not: {
        wrong: "For booking a table, call this number.",
        right: "To book a table, call this number."
      },
      try: [
        {
          q: "___ the TV, press this button.",
          options: [
            "For turn on",
            "To turn on",
            "For turning on"
          ],
          answer: 1,
          why: "An instruction starts with \"To\" + the verb."
        },
        {
          q: "Which one needs a comma after \"door\"?",
          options: [
            "To lock the door turn the key twice.",
            "Turn the key twice to lock the door."
          ],
          answer: 0,
          why: "When the goal comes first, a comma follows it."
        },
        {
          q: "To ___ well, keep your phone in another room.",
          options: [
            "sleeping",
            "sleep"
          ],
          answer: 1,
          why: "After this \"to\" the verb has nothing added."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "I'm going out to get some milk.",
        "Turn it down so that I can hear you.",
        "What's this switch for?",
        "Come and sit down for dinner."
      ]
    },
    {
      name: "Shops and travel",
      ex: [
        "I'm here to collect a parcel.",
        "We stopped for petrol.",
        "I'd like a bag for my laptop.",
        "We left early to avoid the traffic."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "I'm calling to ask about the flat.",
        "I just called to say hello.",
        "Thanks for calling back.",
        "Speak up so I can hear you."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm writing to confirm the date.",
        "Let's meet to discuss the plan.",
        "I'll share my screen so that you can see it.",
        "This page is for tracking leave."
      ]
    }
  ],
  talk: {
    title: "A short talk: at the clinic",
    lines: [
      [
        "Receptionist",
        "Good morning. Are you here *for* a check-up?"
      ],
      [
        "Farhan",
        "No, I'm here *to collect* my mother's report."
      ],
      [
        "Receptionist",
        "Sure. Can I see her card *to check* the name?"
      ],
      [
        "Farhan",
        "Here it is. *What* is this blue form *for*?"
      ],
      [
        "Receptionist",
        "It's *for changing* your address. Fill it in *so that we can* send the bill."
      ],
      [
        "Farhan",
        "OK. I also want to see the doctor *so that he can* explain the report."
      ],
      [
        "Receptionist",
        "Then take a number *so that you don't* lose your place."
      ],
      [
        "Farhan",
        "Thanks *for helping* me."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Why you do something",
        r: "Say \"to\" + the plain verb. It is the everyday form, right in speech and in writing.",
        ex: [
          "I called to check the status.",
          "I am writing to confirm our meeting on Monday.",
          "She stayed late to finish the migration."
        ]
      },
      {
        name: "The goal involves someone else",
        r: "When the purpose has its own person, say \"so that\" + a full sentence, usually with \"can\" or \"will\". In speech, \"that\" is often dropped.",
        ex: [
          "I added logs so that we can trace the error.",
          "Send the draft today so that Meera has time to review it.",
          "I will share my screen so you can see the error."
        ]
      },
      {
        name: "The goal is a thing, not an action",
        r: "\"for\" + a noun is right. The test is the next word: a noun takes \"for\", a verb takes \"to\".",
        ex: [
          "We went out for lunch.",
          "We went out to have lunch.",
          "I am here for the interview.",
          "I am here to attend the interview."
        ]
      },
      {
        name: "What a tool or a script is for",
        r: "\"for\" + -ing names the job of a thing: what a tool, a script or a button is used for. It does not give a person's purpose.",
        ex: [
          "This script is for cleaning old logs.",
          "We need a tool for tracking errors.",
          "I use this script to clean old logs."
        ]
      },
      {
        name: "Steps in a README or a guide",
        r: "Put the purpose first, with a comma after it: \"To\" + plain verb, not \"For\" + -ing.",
        ex: [
          "To run the tests, type npm test.",
          "To reproduce the bug, open the page in Safari.",
          "To save time, we reused the old module."
        ]
      },
      {
        name: "Something you want to avoid",
        r: "Say \"so as not to\", \"in order not to\", \"so that ... not\" or \"to avoid\" + -ing. \"not to\" alone does not carry the purpose.",
        ex: [
          "I muted my mic so as not to disturb the call.",
          "I set a reminder so that I would not forget.",
          "Save the file in order not to lose your changes.",
          "I saved a copy to avoid losing my work."
        ]
      },
      {
        name: "A formal document",
        r: "\"in order to\" and \"so as to\" mean the same as \"to\". They are longer and more formal: good in a document, heavy in speech.",
        ex: [
          "We added an index in order to speed up the search.",
          "The job runs at night so as to reduce the load."
        ]
      }
    ],
    no: [
      {
        name: "A result: what happened",
        ex: "The link was broken, so I sent the file again.",
        t: "joining"
      },
      {
        name: "Being ready for what may happen",
        ex: "Keep the old build in case we need to roll back.",
        t: "if"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "action",
      small: "purpose word",
      ask: "new person",
      what: "the goal"
    },
    frames: [
      {
        tab: "to",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "added logs"
          ],
          [
            "small",
            "to"
          ],
          [
            "what",
            "trace the error"
          ]
        ],
        end: ".",
        say: "I added logs to trace the error.",
        note: "One person for both actions: I added, I trace. So \"to\" + the plain verb is enough."
      },
      {
        tab: "in order to",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "added logs"
          ],
          [
            "small",
            "in order to"
          ],
          [
            "what",
            "trace the error"
          ]
        ],
        end: ".",
        say: "I added logs in order to trace the error.",
        note: "The same meaning, more formal. Good in a design document, heavy in a stand-up."
      },
      {
        tab: "so that",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "added logs"
          ],
          [
            "small",
            "so that"
          ],
          [
            "ask",
            "the team can"
          ],
          [
            "what",
            "trace the error"
          ]
        ],
        end: ".",
        say: "I added logs so that the team can trace the error.",
        note: "A new person comes in, so the purpose needs \"so that\" and a full sentence, often with \"can\"."
      },
      {
        tab: "for",
        blocks: [
          [
            "who",
            "this script"
          ],
          [
            "verb",
            "is"
          ],
          [
            "small",
            "for"
          ],
          [
            "what",
            "cleaning old logs"
          ]
        ],
        end: ".",
        say: "This script is for cleaning old logs.",
        note: "\"for\" + -ing names the job of a thing. It does not say why a person does something."
      },
      {
        tab: "Front",
        blocks: [
          [
            "small",
            "to"
          ],
          [
            "what",
            "trace the error,"
          ],
          [
            "who",
            "I"
          ],
          [
            "verb",
            "added logs"
          ]
        ],
        end: ".",
        say: "To trace the error, I added logs.",
        note: "The purpose can come first, with a comma. Instructions start this way: To install it, run the script."
      }
    ]
  },
  form: [
    [
      "the same person (everyday)",
      "to + plain verb",
      "I called to check the status."
    ],
    [
      "the same person (formal)",
      "in order to / so as to + plain verb",
      "We added an index in order to speed up the search."
    ],
    [
      "a purpose with \"not\"",
      "so as not to / in order not to + plain verb",
      "I muted my mic so as not to disturb the call."
    ],
    [
      "a new person, or \"can\"",
      "so that + person + can / will / present",
      "I added logs so that we can trace the error."
    ],
    [
      "the same, after a past action",
      "so that + person + could / would",
      "I sent the agenda early so that everyone could prepare."
    ],
    [
      "a noun as the goal",
      "for + noun",
      "We stopped for a short break."
    ],
    [
      "the job of a thing",
      "for + -ing",
      "This script is for cleaning old logs."
    ],
    [
      "a new person, short form",
      "for + person + to + plain verb",
      "I left notes for Asha to follow."
    ],
    [
      "at the front (instructions)",
      "To + plain verb, ...",
      "To run the tests, type npm test."
    ],
    [
      "asking the purpose",
      "What ... for?",
      "What is this flag for?"
    ]
  ],
  rules: [
    {
      r: "For a new person in a short form, say \"for\" + person + \"to\" + plain verb. \"In order for ... to\" is the formal version.",
      ex: [
        "I left notes for Asha to follow.",
        "Here is a checklist for the team to use.",
        "In order for the build to pass, all tests must be green."
      ],
      more: true
    },
    {
      r: "You will also read \"in order to not\", mostly in American writing. \"in order not to\" is safe everywhere. Formal documents also use \"with the aim of\" and \"for the purpose of\" + -ing.",
      ex: [
        "We cache the result in order not to call the API twice.",
        "The audit was done with the aim of finding unused services."
      ],
      more: true
    },
    {
      r: "\"In case\" is not a goal. It means that you are ready for something that may happen.",
      ex: [
        "Take an umbrella in case it rains.",
        "I'll give you a key in case I'm out."
      ],
      not: "Take an umbrella so that it rains.",
      more: true
    },
    {
      r: "\"So as to\" and \"in order to\" mean the same as \"to\". They are formal: good in a report, heavy in speech.",
      ex: [
        "The bank closes early so as to count the cash.",
        "They raised the fee in order to pay the staff."
      ],
      more: true
    },
    {
      r: "After go, \"for\" is right with a walk, a run, a swim and a drive. For shopping, swimming and other activities, use go + -ing.",
      ex: [
        "We're going for a drive.",
        "I went shopping with my sister."
      ],
      not: "I went for shopping with my sister.",
      more: true
    }
  ],
  say: [
    {
      r: "Before a verb, \"to\" is weak: \"tuh\". The strong word is the verb after it. Before a vowel sound it is a light \"too\": to ask.",
      ex: [
        "I called to check the status.",
        "I am writing to ask about the invoice."
      ]
    },
    {
      r: "\"for\" is weak as well: \"fuh\". It is strong only at the end of a question: What is this flag FOR?",
      ex: [
        "We stopped for lunch.",
        "This script is for cleaning old logs.",
        "What is this flag for?"
      ]
    },
    {
      r: "In \"so that we can\", \"that\" and \"can\" are weak, and the last verb is strong: so dhuht wee kuhn TRAYS it.",
      ex: [
        "I added logs so that we can trace the error."
      ]
    },
    {
      r: "\"in order to\" has one strong part: in AW-duh tuh. Say it as one group, with no pause inside.",
      ex: [
        "We added an index in order to speed up the search."
      ]
    },
    {
      r: "A purpose at the front ends with a short pause, where the comma is.",
      ex: [
        "To see the logs, open the dashboard.",
        "To save time, we reused the old module."
      ]
    }
  ],
  traps: [
    {
      wrong: "I went to the bank for opening an account.",
      right: "I went to the bank to open an account.",
      note: "Why a person does something takes \"to\" + the verb. \"For\" + -ing is only for the use of a thing. (Step 2)",
      habit: true
    },
    {
      wrong: "I went to the station to know the train times.",
      right: "I went to the station to find out the train times.",
      note: "\"Know\" means that you already have the information. To get it, say \"ask\", \"check\" or \"find out\". (Step 4)",
      habit: true
    },
    {
      wrong: "For making tea, boil the water first.",
      right: "To make tea, boil the water first.",
      note: "An instruction starts with \"To\" + the verb. (Step 9)",
      habit: true
    },
    {
      wrong: "I am writing this mail for informing you about my leave.",
      right: "I am writing to let you know about my leave.",
      note: "Say why you are writing with \"to\" + verb: to let you know, to ask, to confirm. (Step 1)",
      habit: true
    },
    {
      wrong: "Give me the bag so as I can carry it.",
      right: "Give me the bag so that I can carry it.",
      note: "\"So as\" is followed only by \"to\" + verb. A new person needs \"so that\". You may hear \"so as I can\" in some places, but not in careful English. (Step 5)"
    },
    {
      wrong: "I walked slowly not to fall.",
      right: "I walked slowly so as not to fall.",
      note: "\"Not to\" alone does not give the goal. \"So that I wouldn't fall\" is also right. (Step 7)"
    },
    {
      wrong: "This machine is for wash clothes.",
      right: "This machine is for washing clothes.",
      note: "After \"for\" the verb takes -ing. (Step 3)"
    },
    {
      wrong: "I was tired, so that I went to bed.",
      right: "I was tired, so I went to bed.",
      note: "This is a result, not a goal, so say only \"so\". (Step 8)"
    },
    {
      wrong: "Yesterday I gave her my umbrella so that she can stay dry.",
      right: "Yesterday I gave her my umbrella so that she could stay dry.",
      note: "The first part is about yesterday, so \"can\" becomes \"could\". (Step 6)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "Rohan: \"I left the key outside so that Meera could get in.\" Who was going to use the key?",
      options: [
        "Rohan",
        "Meera",
        "Both of them"
      ],
      answer: 1,
      why: "After \"so that\" comes a new person: Meera. For himself, Rohan would say: \"I took the key to get in.\""
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"The shop was shut, so we went home.\" Is going home a goal or a fact?",
      options: [
        "A fact: it is what happened",
        "A goal: it is what we wanted",
        "Neither: it is only an idea"
      ],
      answer: 0,
      why: "After a comma, \"so\" gives a result, and a result is real."
    },
    {
      t: "match",
      stage: 1,
      step: 3,
      left: [
        "I called to ask about your knee.",
        "This oil is for frying fish.",
        "Thanks for waiting.",
        "It was late, so I left."
      ],
      right: [
        "why a person does something",
        "the use of a thing",
        "the reason for thanks",
        "a result"
      ],
      why: "\"To\" + verb is the goal of a person. \"For\" + -ing is the use of a thing, or it follows thanks."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "Which sentence says what a thing is for, not why a person did something?",
      options: [
        "I bought a brush to clean the bottles.",
        "I washed the bottles to use them again.",
        "This brush is for cleaning bottles."
      ],
      answer: 2,
      why: "\"Is for cleaning\" names the use of the brush. In the other two, a person has a goal: \"to\" + verb."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "I am writing ___ ask about the flat in your advert.",
      answers: [
        "to",
        "in order to",
        "so as to"
      ],
      why: "Say why you are writing with \"to\" + the verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "I came here for seeing the doctor.",
      answers: [
        "I came here to see the doctor.",
        "I came to see the doctor.",
        "I am here to see the doctor.",
        "I have come here to see the doctor.",
        "I have come to see the doctor.",
        "I came here in order to see the doctor.",
        "I came here for the doctor."
      ],
      why: "Why a person does something takes \"to\" + the verb: to see."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "After dinner we all went out ___ ice cream.",
      options: [
        "to",
        "so that",
        "for"
      ],
      answer: 2,
      why: "\"Ice cream\" is a thing, so \"for\". With an action it is \"to\": went out to eat ice cream."
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "I closed the door quietly ___ wake the baby.",
      options: [
        "so as not to",
        "so that not",
        "for not"
      ],
      answer: 0,
      why: "Before a verb, say \"so as not to\" or \"in order not to\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Yesterday I held up the photo so that everyone ___ see it. (can)",
      answers: [
        "could",
        "would be able to",
        "might"
      ],
      why: "The first part is in the past (\"yesterday I held\"), so \"can\" becomes \"could\"."
    },
    {
      t: "order",
      stage: 2,
      step: 7,
      tiles: [
        "cover",
        "the",
        "food",
        "so that",
        "it",
        "does",
        "not",
        "get",
        "cold"
      ],
      answers: [
        "Cover the food so that it does not get cold."
      ],
      also: [
        "So that it does not get cold, cover the food.",
        "So that the food does not get cold, cover it.",
        "Cover it so that the food does not get cold."
      ],
      why: "After \"so that\" comes a full sentence: it does not get cold."
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "This",
        "knife",
        "is",
        "cutting",
        "bread."
      ],
      gap: 3,
      word: "for",
      options: [
        "for",
        "to",
        "so"
      ],
      why: "The use of a thing takes \"for\" + -ing: it is for cutting bread."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "For opening the lid, press the red button.",
      answers: [
        "To open the lid, press the red button.",
        "In order to open the lid, press the red button.",
        "Press the red button to open the lid.",
        "Press the red button in order to open the lid.",
        "To open the lid, you need to press the red button.",
        "To open the lid, you have to press the red button.",
        "To open the lid, you must press the red button.",
        "To open the lid, you should press the red button."
      ],
      why: "An instruction begins with \"To\" + the verb: To open, To close, To start."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "I left some food ___ eat after school.",
      options: [
        "so that the kids to",
        "for the kids to",
        "to the kids for"
      ],
      answer: 1,
      why: "The short way with a new person: \"for\" + person + \"to\" + verb. The long way is \"so that the kids could eat\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "I called the bank to know my balance.",
      answers: [
        "I called the bank to check my balance.",
        "I called the bank to find out my balance.",
        "I called the bank to ask about my balance.",
        "I called the bank to ask for my balance.",
        "I called the bank to ask my balance.",
        "I called the bank to get my balance.",
        "I called the bank to confirm my balance.",
        "I called the bank to enquire about my balance.",
        "I called the bank to inquire about my balance."
      ],
      why: "\"Know\" means that you already have the information. To get it, say \"check\", \"find out\" or \"ask about\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "Which sentence gives a goal, not a result?",
      options: [
        "I opened a window so the smoke could get out.",
        "The room was full of smoke, so I coughed.",
        "The food was burnt, so we ordered a pizza."
      ],
      answer: 0,
      why: "No comma, and \"could\": here \"so\" means \"so that\". The other two say what happened next."
    },
    {
      t: "dictate",
      stage: 2,
      say: "I called to check the status.",
      why: "\"to\" is weak here, \"tuh\", and easy to miss. The verb \"check\" carries the stress.",
      step: 4
    },
    {
      t: "dictate",
      stage: 2,
      step: 3,
      say: "What's this button for?",
      why: "The question ends in \"for\", and there it is strong. It asks about the use of a thing."
    },
    {
      t: "say",
      stage: 2,
      step: 5,
      text: "Speak slowly so that Grandma can understand."
    },
    {
      t: "say",
      stage: 2,
      step: 9,
      text: "To see the menu, turn the page."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "This cloth is used for clean glasses.",
      answers: [
        "This cloth is used for cleaning glasses.",
        "This cloth is used to clean glasses.",
        "This cloth is for cleaning glasses.",
        "We use this cloth to clean glasses.",
        "We use this cloth for cleaning glasses.",
        "I use this cloth to clean glasses.",
        "I use this cloth for cleaning glasses."
      ],
      why: "After \"for\" comes the -ing form: for cleaning. After \"is used to\" comes the verb: used to clean. Both are right for a thing."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "The first line of an email to a client, Ms Rao. Say why you are writing: the release has moved to next week.",
      plain: "I am writing this mail for informing you that the release is postponed.",
      answers: [
        "I am writing to let you know that the release has been postponed to next week.",
        "I am writing to inform you that the release has been postponed.",
        "I'm writing to tell you that the release has moved to next week."
      ],
      need: [
        {
          label: "State your purpose with \"to\" + verb: writing to let you know, to inform you",
          re: "\\bto (let you know|inform you|tell you|update you|share|say|confirm|explain|notify you|advise you|give you|apologise|apologize|report|flag|announce|warn you|make you aware|keep you|bring you|pass on|mention|ask|check|request|follow up)\\b"
        },
        {
          label: "Say what has happened to the release",
          any: [
            "release"
          ]
        }
      ],
      avoid: [
        {
          label: "\"for informing\" is a habit: say \"to inform\" or \"to let you know\"",
          any: [
            "for informing",
            "for letting",
            "for telling",
            "for updating",
            "for sharing",
            "for notifying",
            "for to"
          ]
        }
      ],
      bad: [
        "I am writing for informing you that the release is postponed.",
        "I am writing this email for letting you know that the release is postponed.",
        "This mail is for informing you that the release is postponed."
      ],
      why: "An email opening names its purpose with \"to\" + verb. \"to let you know\" is friendly, and \"to inform you\" is formal.",
      step: 1
    },
    {
      t: "build",
      stage: 3,
      step: 5,
      start: "I got up early.",
      steps: [
        {
          add: "to cook lunch",
          answers: [
            "I got up early to cook lunch.",
            "To cook lunch, I got up early."
          ],
          bad: [
            "I got up early for cooking lunch.",
            "I got up early for to cook lunch."
          ]
        },
        {
          add: "so that the kids could take it to school",
          answers: [
            "I got up early to cook lunch so that the kids could take it to school.",
            "To cook lunch, I got up early so that the kids could take it to school."
          ],
          bad: [
            "I got up early to cook lunch so as the kids could take it to school.",
            "I got up early to cook lunch for the kids could take it to school."
          ]
        }
      ],
      why: "The same person takes \"to\" + verb. A new person takes \"so that\" + a full sentence, with \"could\" after the past."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Please speak slowly so as I can understand you.",
      answers: [
        "Please speak slowly so that I can understand you.",
        "Please speak slowly so I can understand you.",
        "Please speak slowly to help me understand you.",
        "Please speak slowly so that I am able to understand you.",
        "Please speak slowly so that I understand you.",
        "Please speak slowly so I understand you."
      ],
      why: "\"So as\" is followed only by \"to\" + verb. \"I\" with its own verb needs \"so that\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "An interviewer asks: \"Why are you learning Go?\" Give your goal.",
      plain: "I am learning Go for moving into backend work.",
      answers: [
        "I am learning Go to move into backend work.",
        "I'm learning Go so that I can move into backend work.",
        "I am learning Go because I want to move into backend work."
      ],
      need: [
        {
          label: "Give the goal with \"to\" + verb, or \"so that I can\"",
          re: "\\b(to [a-z]+|so that|so i can|so i could|in order to|because)\\b"
        },
        {
          label: "Keep the fact: you are learning Go",
          any: [
            "learning go",
            "learn go",
            "studying go",
            "picking up go",
            "learnt go",
            "learned go"
          ]
        }
      ],
      avoid: [
        {
          label: "\"for moving\" is a habit: your own goal takes \"to move\"",
          any: [
            "for moving",
            "for shifting",
            "for switching",
            "for getting into",
            "for becoming",
            "for doing backend",
            "for to"
          ]
        }
      ],
      bad: [
        "I am learning Go for shifting to backend.",
        "I am learning Go for to move into backend work.",
        "I am learning Go for becoming a backend developer."
      ],
      why: "Your own goal takes \"to\" + verb, or \"so that I can\". \"for\" + -ing describes what Go itself is for: Go is good for building servers.",
      step: 1
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "I",
        "set",
        "a",
        "reminder",
        "in order",
        "not",
        "to",
        "miss",
        "the",
        "call"
      ],
      answers: [
        "I set a reminder in order not to miss the call."
      ],
      also: [
        "I set a reminder in order to not miss the call.",
        "In order not to miss the call, I set a reminder.",
        "In order to not miss the call, I set a reminder."
      ],
      why: "\"in order not to\" is the form that is safe everywhere. \"in order to not\" is also heard, mostly in American English.",
      step: 7
    },
    {
      t: "choose",
      stage: 3,
      step: 5,
      q: "Could you come by six ___ we have time to eat before the film?",
      options: [
        "in order to",
        "for",
        "so that"
      ],
      answer: 2,
      why: "The second half has its own person and verb (\"we have\"), so it needs \"so that\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "I am calling for knowing my test results.",
      answers: [
        "I am calling to ask about my test results.",
        "I am calling to find out my test results.",
        "I am calling to check my test results.",
        "I am calling to get my test results.",
        "I am calling to ask for my test results.",
        "I am calling to enquire about my test results.",
        "I am calling to inquire about my test results.",
        "I am calling about my test results.",
        "I am calling for my test results."
      ],
      why: "Why you call takes \"to\" + verb, and the verb is something you do: ask about, find out, get."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "She went to the market for buying fish.",
      answers: [
        "She went to the market to buy fish.",
        "She went to the market for fish.",
        "She went to the market to buy some fish.",
        "She went to the market to get fish.",
        "She went to the market in order to buy fish."
      ],
      why: "\"Buy\" is an action: to buy fish. Without the verb, \"for fish\" is right."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "Sorry ___ being late. The bus broke down.",
      answers: [
        "for",
        "about"
      ],
      why: "After sorry and thanks, \"for\" + -ing is right. \"Sorry about being late\" is also said."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Come closer so that you ___ see the stage. (can / could)",
      answers: [
        "can"
      ],
      why: "The first part is about now, so \"can\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "Last week we left at five so that we ___ miss the train.",
      options: [
        "wouldn't",
        "don't",
        "not"
      ],
      answer: 0,
      why: "The first part is past, so \"will not\" becomes \"would not\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "It was very hot, ___ we had some lime juice. (so / so that)",
      answers: [
        "so"
      ],
      why: "Having juice is the result: it is what happened next. A result takes only \"so\"."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "to",
        "find",
        "the",
        "toilet",
        "go",
        "up",
        "the",
        "stairs"
      ],
      answers: [
        "To find the toilet, go up the stairs."
      ],
      also: [
        "Go up the stairs to find the toilet."
      ],
      why: "The goal can come first, with a comma, or last, with no comma."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "My uncle came to Mumbai to ___ his eyes checked. (get)",
      answers: [
        "get"
      ],
      why: "After \"to\" the verb has nothing added, also when the trip was in the past."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I took a sweater for not feeling cold.",
      answers: [
        "I took a sweater so that I wouldn't feel cold.",
        "I took a sweater so I wouldn't feel cold.",
        "I took a sweater so as not to feel cold.",
        "I took a sweater in order not to feel cold.",
        "I took a sweater to avoid feeling cold.",
        "I took a sweater to keep warm.",
        "I took a sweater in order to not feel cold.",
        "I took a sweater so that I didn't feel cold.",
        "I took a sweater so I didn't feel cold."
      ],
      why: "With \"not\", say \"so that I wouldn't\", \"so as not to\" or \"to avoid\" + -ing."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "we",
        "stopped",
        "to",
        "take",
        "some",
        "photos"
      ],
      answers: [
        "We stopped to take some photos."
      ],
      also: [
        "To take some photos, we stopped."
      ],
      why: "\"To\" + the verb says why you stopped."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write six sentences about this week. Say why you went to two places, what one thing in your kitchen is for, what you did so that someone else could do something, and one thing you did to avoid a problem.",
      min: 6,
      checklist: [
        "Why you went: \"to\" + verb, or \"for\" + a thing",
        "The thing in the kitchen: \"for\" + -ing",
        "\"so that\" + a new person, with \"could\" after the past"
      ],
      model: "On Monday I went to the bank to change my address. On Wednesday I went to the doctor for a check-up. We have a big steel pot, and it is only for making biryani. I moved my scooter so that my neighbour could get his car out. I bought the train tickets early to avoid paying more. I also wrote the date on the wall so that nobody would forget it."
    },
    {
      kind: "speak",
      ask: "Explain one technical decision you made recently: what you did, and what it was for. Give the goal, and one thing you wanted to avoid.",
      secs: 45,
      checklist: [
        "\"to\" + verb for your goal: to cut, to reduce, to make sure",
        "\"so that\" + a new person: so that users can, so that the page does not",
        "No \"for\" + -ing for your own purpose"
      ],
      model: "Last month I moved our image uploads to a background job. I did it to make the upload page faster, because users were waiting ten seconds. The job retries three times so that a slow network does not lose the file. I also added a size check so as not to fill the disk. To test it, I uploaded two hundred files at once."
    }
  ],
  probe: [
    6,
    12,
    23
  ],
  see: [
    "t:joining",
    "t:ing-to",
    "t:let-make",
    "t:if",
    "u:wr-open-close",
    "u:wr-pr",
    "u:wr-docs",
    "u:sp-explain-tech"
  ]
};
