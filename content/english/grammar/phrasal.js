// Grammar topic "phrasal". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "phrasal",
  name: "Phrasal verbs",
  title: "set up, look into, turn it off",
  level: "core",
  hook: "Learn the pair as one verb: turn off, pick up. \"It\" usually goes in the middle: turn it off. After into, for, with, of and to, it comes last.",
  use: "For the ordinary actions of the day. People say \"put off\" and \"find out\" far more often than \"postpone\" and \"discover\".",
  glance: {
    cols: [
      "You want to",
      "Say",
      "Example"
    ],
    rows: [
      [
        "Use a noun",
        "either place",
        "Turn off the fan. Turn the fan off."
      ],
      [
        "Use it, them, me, her",
        "the middle",
        "Turn *it* off. Pick *me* up."
      ],
      [
        "Use into, for, after, with, of, to",
        "it comes last",
        "Look after *it*. Run out of *it*."
      ],
      [
        "Talk about the past",
        "change only the verb",
        "She *picked* it up."
      ],
      [
        "Name the action",
        "two words",
        "Please *log in*."
      ],
      [
        "Name the thing",
        "one word",
        "I forgot my *login*."
      ]
    ]
  },
  steps: [
    {
      name: "What is a phrasal verb?",
      say: [
        "It is a verb and a small word, such as up, off or out, that work as one verb. The meaning is often new, so learn the pair, not the two words."
      ],
      tables: [
        {
          cols: [
            "The verb alone",
            "The pair",
            "What the pair means"
          ],
          rows: [
            [
              "give",
              "He *gave up* smoking.",
              "stopped"
            ],
            [
              "find",
              "I *found out* her age.",
              "learned a fact"
            ],
            [
              "run",
              "We *ran out of* rice.",
              "had none left"
            ],
            [
              "put",
              "They *put off* the trip.",
              "moved it to a later day"
            ],
            [
              "look",
              "She *looks after* two dogs.",
              "takes care of"
            ]
          ]
        }
      ],
      tip: "When you meet a new pair, write it down with one full sentence about your own life. A pair alone is hard to remember.",
      try: [
        {
          q: "\"My uncle gave up tea.\" What did he do?",
          options: [
            "He gave someone tea.",
            "He made tea.",
            "He stopped drinking tea."
          ],
          answer: 2,
          why: "\"Give up\" means stop doing or having something."
        },
        {
          q: "\"I found out the price.\" What does this mean?",
          options: [
            "I learned the price.",
            "I paid the price."
          ],
          answer: 0,
          why: "\"Find out\" means learn a fact you did not know."
        },
        {
          q: "Why must you learn \"run out of\" as one verb?",
          options: [
            "It is only used in books.",
            "Its meaning is not the meaning of \"run\"."
          ],
          answer: 1,
          why: "Nobody runs when the rice runs out. The pair has its own meaning."
        }
      ]
    },
    {
      name: "Where do I put it and them?",
      say: [
        "With most pairs, a noun can go after the pair or in the middle. But *it*, *them*, *me*, *you*, *him*, *her* and *us* go only in the *middle*."
      ],
      tables: [
        {
          cols: [
            "With a noun: both are right",
            "With it, them, me: only the middle"
          ],
          rows: [
            [
              "Turn off the fan. Turn the fan off.",
              "Turn *it* off."
            ],
            [
              "Put away the plates. Put the plates away.",
              "Put *them* away."
            ],
            [
              "Pick up Riya. Pick Riya up.",
              "Pick *her* up."
            ],
            [
              "Wake up the kids. Wake the kids up.",
              "Wake *them* up."
            ]
          ]
        }
      ],
      not: {
        wrong: "The fan is noisy. Please turn off it.",
        right: "The fan is noisy. Please turn it off."
      },
      try: [
        {
          q: "These old papers are useless. Let's ___.",
          options: [
            "throw away them",
            "throw them away"
          ],
          answer: 1,
          why: "\"Them\" goes in the middle of the pair."
        },
        {
          q: "Which one is wrong?",
          options: [
            "Take off your coat.",
            "Take your coat off.",
            "Take off it."
          ],
          answer: 2,
          why: "A noun can go in either place, but \"it\" goes only in the middle: take it off."
        },
        {
          q: "My train arrives at nine. Can you ___?",
          options: [
            "pick me up",
            "pick up me"
          ],
          answer: 0,
          why: "\"Me\" goes between \"pick\" and \"up\"."
        }
      ]
    },
    {
      name: "Which pairs never split?",
      say: [
        "Look at the last small word. If it is *into*, *for*, *after*, *with*, *of* or *to*, nothing goes in the middle. Even \"it\" comes last. *Go through* and *get on* a bus work the same way."
      ],
      tables: [
        {
          cols: [
            "Pair",
            "It means",
            "Example"
          ],
          rows: [
            [
              "look for",
              "try to find",
              "I've *looked for it* everywhere."
            ],
            [
              "look after",
              "take care of",
              "Who *looks after them*?"
            ],
            [
              "go through",
              "read or check all of",
              "I'll *go through it* tonight."
            ],
            [
              "get on, get off",
              "a bus, a train",
              "Here's the bus. *Get on it*!"
            ],
            [
              "run out of",
              "have none left",
              "We've *run out of it*."
            ],
            [
              "get on with",
              "be friendly with",
              "I *get on with her*."
            ],
            [
              "look forward to",
              "wait for happily",
              "I *look forward to it*."
            ]
          ]
        }
      ],
      not: {
        wrong: "I will look it for in my bag.",
        right: "I will look for it in my bag."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "The baby is asleep. I can ___.",
          options: [
            "look her after",
            "look after her"
          ],
          answer: 1,
          why: "The last small word is \"after\", so \"her\" comes last."
        },
        {
          q: "No sugar? Yes, we ___ this morning.",
          options: [
            "ran out of it",
            "ran it out of"
          ],
          answer: 0,
          why: "The three words stay together, and \"it\" follows them."
        },
        {
          q: "Which pair can split?",
          options: [
            "look into",
            "get on with",
            "turn off"
          ],
          answer: 2,
          why: "\"Off\" in \"turn off\" lets the thing go in the middle: turn it off. Into and with do not."
        }
      ]
    },
    {
      name: "Which ones do I need at home?",
      say: [
        "These are the pairs of an ordinary day. Learn them with the thing you use them for."
      ],
      tables: [
        {
          cols: [
            "Pair",
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "wake up, get up",
              "sleep, then your bed",
              "I *wake up* at six and *get up* at seven."
            ],
            [
              "turn on, turn off",
              "lights, fans, taps, TV",
              "*Turn on* the light, please."
            ],
            [
              "turn up, turn down",
              "sound, heat",
              "*Turn* the TV *down*."
            ],
            [
              "put on, take off",
              "clothes, shoes, glasses",
              "*Put on* a jacket. It's cold."
            ],
            [
              "put away",
              "things in their place",
              "*Put* your books *away*."
            ],
            [
              "throw away",
              "rubbish",
              "Don't *throw* the box *away*."
            ],
            [
              "clean up",
              "a mess",
              "Let's *clean up* the kitchen."
            ],
            [
              "sit down, stand up",
              "a chair",
              "Please *sit down*."
            ]
          ],
          note: "\"Switch on\" and \"switch off\" mean the same as \"turn on\" and \"turn off\"."
        }
      ],
      not: {
        wrong: "Please put off your shoes at the door.",
        right: "Please take off your shoes at the door."
      },
      try: [
        {
          q: "It is too loud. Please ___.",
          options: [
            "turn it up",
            "turn it down",
            "turn down it"
          ],
          answer: 1,
          why: "\"Turn down\" makes the sound lower."
        },
        {
          q: "The sun is strong today. ___ your hat before you go out.",
          options: [
            "Take off",
            "Put away",
            "Put on"
          ],
          answer: 2,
          why: "You want the hat on your head: put on."
        },
        {
          q: "I ___ at six, but I stayed in bed until eight.",
          options: [
            "woke up",
            "got up"
          ],
          answer: 0,
          why: "\"Wake up\" is the end of sleep. \"Get up\" is leaving the bed."
        }
      ]
    },
    {
      name: "Which ones do I need on the phone and going out?",
      say: [
        "These help you to call, meet and travel. *Get on* and *get off* go with a bus, a train or a plane. *Get in* and *get out of* go with a car."
      ],
      tables: [
        {
          title: "On the phone",
          cols: [
            "Pair",
            "Example"
          ],
          rows: [
            [
              "pick up",
              "He isn't *picking up*."
            ],
            [
              "hang up",
              "Don't *hang up*!"
            ],
            [
              "hold on",
              "*Hold on* a second."
            ],
            [
              "call back",
              "I'll *call* you *back*."
            ]
          ]
        },
        {
          title: "Meeting and travelling",
          cols: [
            "Pair",
            "Example"
          ],
          rows: [
            [
              "pick up, drop off",
              "I'll *pick* you *up* at five and *drop* you *off* at home."
            ],
            [
              "come over",
              "*Come over* for dinner."
            ],
            [
              "go out",
              "We're *going out* tonight."
            ],
            [
              "get back",
              "When did you *get back* from Goa?"
            ],
            [
              "set off",
              "We *set off* at dawn."
            ],
            [
              "take off",
              "The plane *took off* late."
            ]
          ]
        }
      ],
      tip: "\"Pick up\" has several meanings: answer the phone, collect a person, or lift something. The rest of the sentence shows which one.",
      try: [
        {
          q: "\"I'm busy now. Can I ___?\"",
          options: [
            "call you back",
            "call back you",
            "hang you up"
          ],
          answer: 0,
          why: "\"Call back\" means return a call, and \"you\" goes in the middle."
        },
        {
          q: "The taxi will ___ at the hotel door.",
          options: [
            "drop off you",
            "drop you off"
          ],
          answer: 1,
          why: "\"You\" goes in the middle: drop you off."
        },
        {
          q: "\"___, please. I'll get a pen.\"",
          options: [
            "Hang up",
            "Pick up",
            "Hold on"
          ],
          answer: 2,
          why: "\"Hold on\" means wait. \"Hang up\" would end the call."
        }
      ]
    },
    {
      name: "What do I say when plans or things go wrong?",
      say: [
        "Use these when something stops, ends or changes. Notice the pair *put off* (later) and *call off* (never)."
      ],
      tables: [
        {
          cols: [
            "Pair",
            "It means",
            "Example"
          ],
          rows: [
            [
              "put off",
              "move to a later day",
              "We *put off* the picnic until Sunday."
            ],
            [
              "call off",
              "cancel",
              "It rained, so they *called off* the match."
            ],
            [
              "break down",
              "stop working (a car, a machine)",
              "Our car *broke down*."
            ],
            [
              "run out of",
              "have none left",
              "I've *run out of* cash."
            ],
            [
              "give up",
              "stop trying",
              "Don't *give up* now."
            ],
            [
              "work out, figure out",
              "find the answer by thinking",
              "I can't *figure out* this remote."
            ],
            [
              "come up",
              "happen suddenly",
              "Sorry, something has *come up*."
            ],
            [
              "go off",
              "ring; or go out (lights)",
              "My alarm didn't *go off*."
            ],
            [
              "fall through",
              "not happen after all",
              "Our plan *fell through*."
            ]
          ],
          note: "In India people say \"the oil got over\". Elsewhere, \"get over\" means recover: \"I got over my cold.\""
        }
      ],
      not: {
        wrong: "Our cooking oil got over last night.",
        right: "We ran out of cooking oil last night."
      },
      try: [
        {
          q: "The wedding is not cancelled. They have ___ until May.",
          options: [
            "put it off",
            "called it off"
          ],
          answer: 0,
          why: "\"Put off\" means move to a later time. \"Call off\" means cancel."
        },
        {
          q: "Sorry, I can't come tonight. Something has ___.",
          options: [
            "put off",
            "come up",
            "broken in"
          ],
          answer: 1,
          why: "\"Come up\" means happen suddenly."
        },
        {
          q: "We ___ milk, so I went to the shop.",
          options: [
            "ran out",
            "ran out of"
          ],
          answer: 1,
          why: "To name the thing, you need \"of\": ran out of milk."
        }
      ]
    },
    {
      name: "Which ones do I need at work?",
      say: [
        "These come in almost every call and email. *Get back to* someone means reply later. *Look into* something means check it to find the cause."
      ],
      tables: [
        {
          cols: [
            "Pair",
            "It means",
            "Example"
          ],
          rows: [
            [
              "get back to",
              "reply later",
              "I'll *get back to* you by five."
            ],
            [
              "look into",
              "check the cause",
              "I'll *look into* it."
            ],
            [
              "find out",
              "learn a fact",
              "Can you *find out* why?"
            ],
            [
              "sort out",
              "solve",
              "We *sorted* it *out*."
            ],
            [
              "set up",
              "arrange, prepare",
              "Let's *set up* a call."
            ],
            [
              "come up with",
              "think of",
              "She *came up with* a good plan."
            ],
            [
              "catch up on",
              "do what is waiting",
              "I must *catch up on* my email."
            ],
            [
              "take over, hand over",
              "take, or give, a job",
              "Asha is *taking over* from me."
            ],
            [
              "bring forward",
              "move to an earlier time",
              "They *brought* the meeting *forward*."
            ]
          ]
        }
      ],
      not: {
        wrong: "I will get back you tomorrow.",
        right: "I will get back to you tomorrow."
      },
      try: [
        {
          q: "Who ___ this idea? It's very good.",
          options: [
            "came up with",
            "came up",
            "came with up"
          ],
          answer: 0,
          why: "\"Come up with\" means think of. It needs all three words."
        },
        {
          q: "I don't know the answer yet. I'll ___.",
          options: [
            "find it for",
            "find out"
          ],
          answer: 1,
          why: "\"Find out\" means learn a fact."
        },
        {
          q: "The meeting was at four, and now it is at two. They ___.",
          options: [
            "put it off",
            "brought it forward"
          ],
          answer: 1,
          why: "Earlier is \"bring forward\". Later is \"put off\"."
        }
      ]
    },
    {
      name: "How do I use them in the past, with not and in questions?",
      say: [
        "Only the verb changes. The small word never does. After *did*, *didn't*, *will* and *to*, the verb is plain."
      ],
      tables: [
        {
          cols: [
            "Now",
            "Past",
            "After have"
          ],
          rows: [
            [
              "pick up",
              "picked up",
              "picked up"
            ],
            [
              "wake up",
              "*woke* up",
              "*woken* up"
            ],
            [
              "get up",
              "*got* up",
              "*got* up"
            ],
            [
              "give up",
              "*gave* up",
              "*given* up"
            ],
            [
              "break down",
              "*broke* down",
              "*broken* down"
            ],
            [
              "put off",
              "put off",
              "put off"
            ],
            [
              "take off",
              "*took* off",
              "*taken* off"
            ]
          ],
          note: "Americans often say \"gotten up\"."
        },
        {
          title: "Questions and not",
          cols: [
            "Question",
            "Not"
          ],
          rows: [
            [
              "Did you *turn* it off?",
              "I didn't *turn* it off."
            ],
            [
              "When did she *get* back?",
              "She hasn't *got* back yet."
            ]
          ]
        }
      ],
      not: {
        wrong: "He pick upped the phone.",
        right: "He picked up the phone."
      },
      to: [
        "verbs3"
      ],
      try: [
        {
          q: "The lift ___ yesterday.",
          options: [
            "break downed",
            "broke down",
            "breaked down"
          ],
          answer: 1,
          why: "Only the verb changes: break, broke."
        },
        {
          q: "Did you ___ your medicine from the chemist?",
          options: [
            "pick up",
            "picked up"
          ],
          answer: 0,
          why: "After \"did\", the verb is plain."
        },
        {
          q: "She has ___ her job.",
          options: [
            "gave up",
            "give up",
            "given up"
          ],
          answer: 2,
          why: "After \"has\", use the third form: given."
        }
      ]
    },
    {
      name: "Is it log in or login?",
      say: [
        "The action is *two words*. The thing is *one word*. If you can put \"to\" before it, it is the action: to log in."
      ],
      tables: [
        {
          cols: [
            "The action",
            "The thing"
          ],
          rows: [
            [
              "Please *log in*.",
              "I forgot my *login*."
            ],
            [
              "*Back up* your photos.",
              "I have a *backup*."
            ],
            [
              "Let's *set up* the TV.",
              "The *setup* is easy."
            ],
            [
              "We *check in* at two.",
              "The *check-in* desk is there."
            ],
            [
              "The plane will *take off* soon.",
              "*Take-off* was late."
            ],
            [
              "Did it *break down*?",
              "We had a *breakdown*."
            ]
          ],
          note: "Some of these things take a hyphen, and dictionaries do not always agree."
        }
      ],
      not: {
        wrong: "Please login with your phone number.",
        right: "Please log in with your phone number."
      },
      try: [
        {
          q: "I want to ___ my photos tonight.",
          options: [
            "back up",
            "backup"
          ],
          answer: 0,
          why: "After \"to\" comes the action, so write two words."
        },
        {
          q: "I have forgotten my ___ again.",
          options: [
            "log in",
            "login"
          ],
          answer: 1,
          why: "After \"my\" comes a thing, so it is one word."
        },
        {
          q: "She ___ this morning.",
          options: [
            "logined",
            "has login",
            "logged in"
          ],
          answer: 2,
          why: "The action is two words, and only \"log\" changes: logged in."
        }
      ]
    },
    {
      name: "Which Indian phrases are different elsewhere?",
      say: [
        "Some pairs are common in India but unknown, or different, in other countries. At home, people will understand you. With people from abroad, use the second column."
      ],
      tables: [
        {
          cols: [
            "Common in India",
            "Say this everywhere",
            "Why"
          ],
          rows: [
            [
              "on the light, off the fan",
              "*turn on* the light, *turn off* the fan",
              "\"On\" and \"off\" are not verbs."
            ],
            [
              "fill up a form",
              "*fill in* a form, *fill out* a form",
              "\"Fill up\" means make full: a tank, a glass."
            ],
            [
              "cope up with",
              "*cope with*",
              "\"Up\" is not needed."
            ],
            [
              "pass out of college",
              "*graduate*, *finish* college",
              "\"Pass out\" means faint."
            ],
            [
              "revert back",
              "*reply*, *get back to* me",
              "\"Revert\" means go back to how it was."
            ],
            [
              "prepone",
              "*bring forward*, *move up*",
              "The word is not used elsewhere."
            ]
          ]
        }
      ],
      not: {
        wrong: "Please off the lights before you leave.",
        right: "Please turn off the lights before you leave."
      },
      try: [
        {
          q: "You are at a bank in London. You have to ___ a form.",
          options: [
            "fill up",
            "fill in"
          ],
          answer: 1,
          why: "You fill in a form, or fill it out. You fill up a bottle or a tank."
        },
        {
          q: "A friend in Canada hears \"I passed out in 2020\". They think you ___.",
          options: [
            "fainted",
            "finished college"
          ],
          answer: 0,
          why: "Outside South Asia, \"pass out\" means faint."
        },
        {
          q: "It is hard to ___ three small children.",
          options: [
            "cope up with",
            "cope with",
            "cope up"
          ],
          answer: 1,
          why: "The verb is \"cope with\", with no \"up\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Wake me up at six.",
        "Can you turn the fan off?",
        "We've run out of milk.",
        "Put your shoes on. We're late."
      ]
    },
    {
      name: "On the phone",
      ex: [
        "Hold on a second.",
        "Can I call you back?",
        "He's not picking up.",
        "Sorry, I have to hang up now."
      ]
    },
    {
      name: "Going out",
      ex: [
        "I'll pick you up at seven.",
        "Where do I get off for the museum?",
        "Do you want to come over on Sunday?",
        "We got back late last night."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'll get back to you by lunch.",
        "Something's come up.",
        "Let me look into it.",
        "Can we set up a call?"
      ]
    }
  ],
  talk: {
    title: "A short talk: a bad start to the trip",
    lines: [
      [
        "Leena",
        "Are you up? It's half past six!"
      ],
      [
        "Karan",
        "Oh no. My alarm didn't *go off*."
      ],
      [
        "Leena",
        "*Get up*! The taxi will *pick* us *up* in ten minutes."
      ],
      [
        "Karan",
        "Can we *put* it *off* for half an hour?"
      ],
      [
        "Leena",
        "No, the plane *takes off* at nine. *Put on* your shoes. I'll *turn off* the lights."
      ],
      [
        "Karan",
        "The driver's calling. *Hold on*... His car has *broken down*."
      ],
      [
        "Leena",
        "Tell him not to worry. I'll *find out* if my brother can *drop* us *off*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Stand-ups, chat, calls and most email",
        r: "The two-word verb is the natural choice here. It is what people say, and it is not careless.",
        ex: [
          "Can you look into this ticket?",
          "They put off the release.",
          "Something urgent has come up."
        ]
      },
      {
        name: "Setting up, releasing and rolling back",
        r: "The daily verbs of software work are pairs: set up, log in, roll out, roll back, back up, shut down.",
        ex: [
          "We rolled out the fix last night.",
          "Back up the files before you start."
        ]
      },
      {
        name: "Promising to check and reply",
        r: "Use look into, find out, follow up with and get back to.",
        ex: [
          "I will look into it today.",
          "I will follow up with Sam on the invoice.",
          "I will get back to you by five."
        ]
      },
      {
        name: "A formal notice or report",
        r: "Switch to the one-word verb: postpone, cancel, investigate.",
        ex: [
          "The release has been postponed to Monday.",
          "The audit has been cancelled.",
          "We are investigating the outage."
        ]
      },
      {
        name: "Naming the thing, not the action",
        r: "Write the thing as one word: a backup, the setup, a login. The action stays two words.",
        ex: [
          "The backup takes an hour.",
          "Log in with your office login."
        ]
      }
    ],
    no: [
      {
        name: "A verb with its own preposition, meaning unchanged",
        ex: "It depends on the client.",
        t: "verb-with"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      ask: "please",
      who: "who",
      verb: "verb",
      small: "its small word",
      what: "thing"
    },
    frames: [
      {
        tab: "Together",
        blocks: [
          [
            "ask",
            "please"
          ],
          [
            "verb",
            "turn"
          ],
          [
            "small",
            "off"
          ],
          [
            "what",
            "the projector"
          ]
        ],
        end: ".",
        say: "Please turn off the projector.",
        note: "\"Turn off\" is one meaning in two words. The thing can come after the pair."
      },
      {
        tab: "Middle",
        blocks: [
          [
            "ask",
            "please"
          ],
          [
            "verb",
            "turn"
          ],
          [
            "what",
            "the projector"
          ],
          [
            "small",
            "off"
          ]
        ],
        end: ".",
        say: "Please turn the projector off.",
        note: "The thing can also go in the middle. Both are right."
      },
      {
        tab: "it",
        blocks: [
          [
            "ask",
            "please"
          ],
          [
            "verb",
            "turn"
          ],
          [
            "what",
            "it"
          ],
          [
            "small",
            "off"
          ]
        ],
        end: ".",
        say: "Please turn it off.",
        note: "The short words it, them and me go only in the middle. Many say \"switch off it\"."
      },
      {
        tab: "look into",
        blocks: [
          [
            "ask",
            "please"
          ],
          [
            "verb",
            "look"
          ],
          [
            "small",
            "into"
          ],
          [
            "what",
            "it"
          ]
        ],
        end: ".",
        say: "Please look into it.",
        note: "After into, with, for and to, the thing comes last, even \"it\". Never \"look it into\"."
      },
      {
        tab: "Past",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "rolled"
          ],
          [
            "what",
            "it"
          ],
          [
            "small",
            "back"
          ]
        ],
        end: ".",
        say: "We rolled it back.",
        note: "In the past only the verb changes: rolled it back. Never \"roll backed it\"."
      }
    ]
  },
  form: [
    [
      "starting and stopping",
      "set up, turn on / off, switch on / off, shut down, log in, sign up, go ahead",
      "Please go ahead and set up the call."
    ],
    [
      "releases",
      "roll out, roll back, back up, sign off, hand over, take over",
      "We rolled out the fix, and Sam signed off."
    ],
    [
      "finding answers",
      "look into, find out, figure out, work out, go through, sort out, point out",
      "I will look into it and find out the cause."
    ],
    [
      "changing the plan",
      "put off, call off, bring forward, push back, bring up, come up with",
      "They put off the release and called off the demo."
    ],
    [
      "keeping work moving",
      "carry out, carry on, follow up, catch up, pick up, get back to, reach out to",
      "I will follow up with Sam and get back to you."
    ],
    [
      "when things go wrong",
      "break down, go down, come up, run into, run out of",
      "We ran out of disk space, and the site went down."
    ],
    [
      "with a noun",
      "on either side of the small word",
      "Turn off the server. Turn the server off."
    ],
    [
      "with it, them, me, him, her, us",
      "in the middle only",
      "Turn it off. Back them up. Pick me up."
    ],
    [
      "never split",
      "look into, go through, run into, deal with, come up with, run out of, get back to",
      "I will look into it."
    ],
    [
      "the thing made from the verb",
      "one word, or with a hyphen",
      "a setup, a backup, a rollback, a login, a follow-up"
    ]
  ],
  rules: [
    {
      r: "A long thing goes after the pair, not in the middle. Only a short thing sits well between the two words.",
      ex: [
        "Turn off the server that runs the nightly jobs.",
        "Turn the server off."
      ],
      more: true
    },
    {
      r: "In the passive the two words stay together, right after the third form of the verb.",
      ex: [
        "The demo was put off until Friday.",
        "The release has been rolled back.",
        "The issue is being looked into."
      ],
      more: true
    },
    {
      r: "One pair can have several meanings, and the sentence tells you which. \"Pick up\" can be collect, learn, answer the phone or take a waiting task.",
      ex: [
        "I will pick you up at nine.",
        "She picked up Go in a month.",
        "Can someone pick up this ticket?"
      ],
      more: true
    },
    {
      r: "A verb after a phrasal verb takes -ing: carry on working, end up rewriting, put off deciding, look forward to meeting.",
      ex: [
        "Please carry on working.",
        "We ended up rewriting the whole module.",
        "I look forward to meeting you."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Speech, or a formal document",
      cols: [
        "in speech and email",
        "in a formal report"
      ],
      rows: [
        [
          "put off",
          "postpone",
          "The audit has been postponed."
        ],
        [
          "call off",
          "cancel",
          "The town hall has been cancelled."
        ],
        [
          "look into",
          "investigate",
          "We are investigating the cause."
        ],
        [
          "find out",
          "establish, discover",
          "We have established the cause."
        ],
        [
          "carry out",
          "perform, conduct",
          "The tests were conducted on Friday."
        ],
        [
          "go up, go down",
          "increase, decrease",
          "Error rates decreased by 40%."
        ],
        [
          "bring up",
          "raise",
          "Two concerns were raised."
        ],
        [
          "come up with",
          "propose, devise",
          "The team proposed a new design."
        ]
      ],
      tip: "Both columns are correct English. The two-word verb is not careless: it is what people say. Switch to one word only when the document is formal."
    }
  ],
  say: [
    {
      r: "In a two-word verb the small word is the strong one: set UP, roll BACK, turn OFF.",
      ex: [
        "Please set up the call.",
        "We had to roll back.",
        "Go ahead."
      ]
    },
    {
      r: "With \"it\" in the middle, \"it\" is weak and joins the verb. The small word keeps the stress: \"turn it off\" sounds like TUR-nit-OF.",
      ex: [
        "Turn it off.",
        "Pick it up.",
        "Back it up.",
        "Sort it out."
      ]
    },
    {
      r: "The thing made from the verb is strong at the front: a SETup, a BACKup, a ROLLback, a LOGin.",
      ex: [
        "Set up the server. The setup is done.",
        "Back up the data. The backup is ready."
      ]
    },
    {
      r: "A small word that only links is weak: LOOK into it, DEAL with it. In a three-word verb the middle word is strong: come UP with, run OUT of, get BACK to.",
      ex: [
        "I will look into it.",
        "She came up with a plan.",
        "I will get back to you."
      ]
    }
  ],
  traps: [
    {
      wrong: "The fan is noisy. Please turn off it.",
      right: "The fan is noisy. Please turn it off.",
      note: "\"It\" goes in the middle of the pair, never after it. (Step 2)"
    },
    {
      wrong: "Please off the lights before you leave.",
      right: "Please turn off the lights before you leave.",
      note: "\"On\" and \"off\" are not verbs on their own. Turn or switch something on or off. (Step 10)",
      habit: true
    },
    {
      wrong: "Please put off your shoes at the door.",
      right: "Please take off your shoes at the door.",
      note: "\"Take off\" is for clothes and shoes. \"Put off\" means move to a later time. (Step 4)"
    },
    {
      wrong: "Please fill up this form at the counter.",
      right: "Please fill in this form at the counter.",
      note: "Elsewhere, \"fill up\" means make full. A form is filled in, or filled out. (Step 10)",
      habit: true
    },
    {
      wrong: "I could not cope up with the heat.",
      right: "I could not cope with the heat.",
      note: "The verb is \"cope with\", with no \"up\". Perhaps the extra word comes from \"keep up with\". (Step 10)",
      habit: true
    },
    {
      wrong: "I passed out of college in 2019.",
      right: "I graduated from college in 2019.",
      note: "Abroad, \"pass out\" means faint. Say \"I graduated in 2019\". (Step 10)",
      habit: true
    },
    {
      wrong: "Please revert back by Friday.",
      right: "Please reply by Friday.",
      note: "Elsewhere, \"revert\" means go back to how it was. Say \"reply\" or \"get back to me\". (Step 10)",
      habit: true
    },
    {
      wrong: "Our dinner is preponed to seven.",
      right: "Our dinner has been moved up to seven.",
      note: "\"Prepone\" is used only in South Asia. Say \"bring forward\" or \"move up\". (Step 10)",
      habit: true
    },
    {
      wrong: "Did you picked up the milk?",
      right: "Did you pick up the milk?",
      note: "After \"did\", the verb is plain. The small word never changes. (Step 8)"
    },
    {
      wrong: "Please login with your phone number.",
      right: "Please log in with your phone number.",
      note: "The action is two words. \"A login\" is the thing. (Step 9)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 6,
      q: "They ___ the wedding because the bride's father was ill. It will be in June now.",
      options: [
        "put off",
        "put on",
        "put up"
      ],
      answer: 0,
      why: "\"Put off\" means move to a later time. \"Put on\" is for clothes, and \"put up\" is for a notice."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "We have run ___ of sugar. Can you get some on your way home?",
      answers: [
        "out",
        "short"
      ],
      why: "\"Run out of\" means have none left. The three words stay together. \"Run short of\" means have too little."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "The laptop is very hot. Please shut down it.",
      answers: [
        "The laptop is very hot. Please shut it down.",
        "The laptop is very hot. Please shut down the laptop.",
        "The laptop is very hot. Please shut the laptop down.",
        "The laptop is very hot. Please turn it off.",
        "The laptop is very hot. Please switch it off.",
        "The laptop is very hot. Please turn off the laptop.",
        "The laptop is very hot. Please turn the laptop off.",
        "The laptop is very hot. Please switch off the laptop.",
        "The laptop is very hot. Please switch the laptop off."
      ],
      why: "\"It\" goes in the middle of the pair: shut it down.",
      step: 2
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "I",
        "will",
        "look",
        "into",
        "it",
        "today"
      ],
      answers: [
        "I will look into it today.",
        "Today I will look into it."
      ],
      why: "\"Look into\" never splits, so \"it\" comes after \"into\".",
      step: 3
    },
    {
      t: "place",
      stage: 2,
      words: [
        "Can",
        "you",
        "pick",
        "up",
        "from",
        "the",
        "station?"
      ],
      gap: 3,
      word: "me",
      why: "\"Me\" goes in the middle of the pair: pick me up.",
      step: 2
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "My daughter came up ___ a good name for the puppy.",
      answers: [
        "with"
      ],
      why: "\"Come up with\" means think of. It needs all three words."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "Which one is written correctly?",
      options: [
        "Please backup your photos before you sell the phone.",
        "Please back up your photos before you sell the phone.",
        "Please take a back up of your photos before you sell the phone."
      ],
      answer: 1,
      why: "The action is two words: back up. The thing is one word: a backup."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "We turn backed at the river because of the rain.",
      answers: [
        "We turned back at the river because of the rain.",
        "Because of the rain we turned back at the river."
      ],
      why: "In the past only the verb changes: turned back."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The school sent some letters. I will go them through tonight.",
      answers: [
        "The school sent some letters. I will go through them tonight."
      ],
      why: "\"Go through\" never splits, so \"them\" comes after it."
    },
    {
      t: "choose",
      stage: 3,
      q: "A formal notice to all staff: \"The town hall on Friday has been ___.\"",
      options: [
        "called off",
        "cancelled",
        "put away"
      ],
      answer: 1,
      why: "\"Called off\" is correct in speech. A formal notice takes the one-word verb: cancelled. \"Put away\" means store."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "Please revert back once you have looked it into.",
      answers: [
        "Please reply once you have looked into it.",
        "Please get back to me once you have looked into it.",
        "Please respond once you have looked into it.",
        "Please get back to us once you have looked into it.",
        "Please let me know once you have looked into it."
      ],
      why: "\"Revert back\" is an office habit in India. Readers elsewhere expect \"reply\" or \"get back to me\". \"Look into\" never splits: looked into it.",
      step: 10
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "My father is ill, so I have took over the shop, and I will pick up him from hospital.",
      answers: [
        "My father is ill, so I have taken over the shop, and I will pick him up from hospital.",
        "My father is ill, so I took over the shop, and I will pick him up from hospital.",
        "My father is ill, so I have taken over the shop, and I will pick him up from the hospital.",
        "My father is ill, so I took over the shop, and I will pick him up from the hospital."
      ],
      why: "After \"have\" comes the third form: taken over. \"Him\" goes in the middle: pick him up."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "\"The match was put off.\" What happened to the match?",
      options: [
        "It was cancelled for good.",
        "It was moved to a later time.",
        "It ended earlier than planned."
      ],
      answer: 1,
      why: "\"Put off\" means move to a later time. Cancelled for good is \"called off\"."
    },
    {
      t: "choose",
      stage: 1,
      q: "In an interview abroad you say: \"I passed out of college in 2019.\" What does the listener hear in \"passed out\"?",
      options: [
        "Fainted",
        "Graduated",
        "Dropped out"
      ],
      answer: 0,
      why: "Outside South Asia, \"pass out\" means faint. Say \"I graduated in 2019\".",
      step: 10
    },
    {
      t: "match",
      stage: 1,
      left: [
        "look into",
        "come up with",
        "run into",
        "get back to"
      ],
      right: [
        "study a problem to find its cause",
        "think of an idea or a plan",
        "meet a problem you did not expect",
        "reply to someone later"
      ],
      why: "None of these four can be guessed from the verb alone. Each pair is one verb with its own meaning.",
      step: 7
    },
    {
      t: "choose",
      stage: 1,
      q: "You want to say \"look into\" with \"it\". Where does \"it\" go?",
      options: [
        "In the middle: look it into",
        "In either place",
        "At the end: look into it"
      ],
      answer: 2,
      why: "After \"into\" the thing always comes last, even \"it\". Pairs with up, out, off, back and down take \"it\" in the middle.",
      step: 3
    },
    {
      t: "match",
      stage: 2,
      left: [
        "put off",
        "call off",
        "look into",
        "find out",
        "carry out"
      ],
      right: [
        "postpone",
        "cancel",
        "investigate",
        "discover",
        "perform"
      ],
      why: "Each two-word verb has a one-word twin for formal writing. In speech, the two-word verb is the natural one."
    },
    {
      t: "fill",
      stage: 2,
      q: "I will check with the team and get ___ to you by five.",
      answers: [
        "back"
      ],
      why: "\"Get back to\" someone means reply later. This is the standard way to promise an answer.",
      step: 7
    },
    {
      t: "fill",
      stage: 2,
      q: "I was on leave last week, so I need to catch up ___ my email.",
      answers: [
        "on",
        "with"
      ],
      why: "You catch up on work that is waiting. \"Catch up with\" is also used, mostly for a person: catch up with Sam.",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Please fill up the attached form and send back it.",
      answers: [
        "Please fill in the attached form and send it back.",
        "Please fill out the attached form and send it back.",
        "Please complete the attached form and send it back.",
        "Please fill in the attached form and return it.",
        "Please fill out the attached form and return it.",
        "Please complete the attached form and return it."
      ],
      why: "A form is filled in (British) or filled out (American). \"It\" goes in the middle: send it back.",
      step: 10
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "It was hard to cope up with the noise last year.",
      answers: [
        "It was hard to cope with the noise last year.",
        "It was hard to put up with the noise last year.",
        "It was hard to deal with the noise last year.",
        "It was hard to live with the noise last year."
      ],
      why: "The verb is \"cope with\", with no \"up\". \"Put up with\" is a different verb, and it does take \"up\"."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "we",
        "ran",
        "out",
        "of",
        "petrol",
        "near",
        "the",
        "bridge"
      ],
      answers: [
        "We ran out of petrol near the bridge."
      ],
      why: "A three-word verb stays together, and the thing follows it: ran out of petrol.",
      also: [
        "Near the bridge we ran out of petrol."
      ]
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "The",
        "new",
        "TV",
        "is",
        "here,",
        "so",
        "set",
        "it",
        "tonight."
      ],
      gap: 8,
      word: "up",
      options: [
        "up",
        "in",
        "on"
      ],
      why: "The action is two words, with \"it\" in the middle: set it up. The thing is one word: the setup."
    },
    {
      t: "dictate",
      stage: 2,
      say: "Turn it off and back it up.",
      why: "Listen for the strong small words: OFF and UP. \"It\" is weak and joins the verb before it.",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Please login to the website and setup your account.",
      answers: [
        "Please log in to the website and set up your account.",
        "Please log into the website and set up your account.",
        "Please log on to the website and set up your account."
      ],
      why: "After \"please\" you need the action, and the action is two words: log in, set up."
    },
    {
      t: "say",
      stage: 2,
      text: "Pick it up, set it up and turn it off.",
      step: 2
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Reply to a client. You need time to check, and you promise an answer by Friday.",
      plain: "I will revert back to you by Friday.",
      answers: [
        "I will get back to you by Friday.",
        "I will look into it and get back to you by Friday.",
        "I will reply by Friday.",
        "I'll come back to you by Friday."
      ],
      need: [
        {
          label: "Promise a reply: get back to you, reply, respond",
          any: [
            "get back to you",
            "reply",
            "respond",
            "come back to you",
            "let you know",
            "update you",
            "send you an update",
            "write back",
            "have an answer",
            "send you an answer",
            "confirm"
          ]
        },
        {
          label: "Say by when",
          any: [
            "friday"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Revert\" means go back to an old state. Say \"get back to you\" or \"reply\"",
          any: [
            "revert",
            "reverting"
          ]
        }
      ],
      bad: [
        "I will revert back to you by Friday.",
        "I will revert by Friday.",
        "Will revert on this by Friday."
      ],
      why: "A client abroad reads \"revert\" as \"undo\". \"I will get back to you by Friday\" is the standard promise.",
      step: 7
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A formal notice to all staff. Say the same thing with one-word verbs.",
      plain: "The audit has been put off, and we are looking into the cause.",
      answers: [
        "The audit has been postponed, and we are investigating the cause.",
        "The audit has been postponed, and the cause is being investigated.",
        "The audit has been postponed, and we are examining the cause."
      ],
      need: [
        {
          label: "One word for \"put off\"",
          any: [
            "postponed",
            "delayed",
            "rescheduled",
            "deferred"
          ]
        },
        {
          label: "One word for \"look into\"",
          any: [
            "investigating",
            "investigated",
            "examining",
            "examined",
            "reviewing",
            "reviewed",
            "investigate",
            "analysing",
            "analyzing",
            "studying"
          ]
        }
      ],
      avoid: [
        {
          label: "In a formal notice, use the one-word verbs",
          any: [
            "put off",
            "looking into",
            "look into",
            "looked into"
          ]
        }
      ],
      bad: [
        "The audit has been put off, and we are investigating the cause.",
        "The audit has been postponed, and we are looking into the cause."
      ],
      why: "Postpone and investigate are the formal twins of put off and look into. In a stand-up you would still say the two-word verbs."
    },
    {
      t: "build",
      stage: 3,
      step: 2,
      start: "Pick her up.",
      steps: [
        {
          add: "from the station",
          answers: [
            "Pick her up from the station."
          ],
          bad: [
            "Pick up her from the station.",
            "Pick her from up the station."
          ]
        },
        {
          add: "and drop her off at home",
          answers: [
            "Pick her up from the station and drop her off at home."
          ],
          bad: [
            "Pick up her from the station and drop her off at home.",
            "Pick her up from the station and drop off her at home."
          ]
        }
      ],
      why: "\"Her\" goes in the middle both times: pick her up, drop her off."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "I passed out of college in 2019.",
      answers: [
        "I graduated from college in 2019.",
        "I graduated in 2019.",
        "I finished college in 2019.",
        "I left college in 2019.",
        "I completed college in 2019.",
        "I completed my degree in 2019.",
        "I finished my degree in 2019.",
        "I graduated college in 2019."
      ],
      why: "Abroad, \"pass out\" means faint. For college, say \"graduated\" or \"finished\".",
      step: 10
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "get up",
        "give up",
        "find out",
        "run out of"
      ],
      right: [
        "leave your bed",
        "stop trying",
        "learn a fact",
        "have none left"
      ],
      why: "Each pair is one verb with its own meaning."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"She takes after her grandmother.\" How can you learn what this means?",
      options: [
        "Put together the meanings of \"take\" and \"after\".",
        "Learn \"take after\" as one verb."
      ],
      answer: 1,
      why: "The pair has its own meaning: she is like her grandmother."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "He smoked for ten years, but he gave ___ last January.",
      answers: [
        "up",
        "it up"
      ],
      why: "\"Give up\" means stop. The small word makes the meaning."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I lost my ring. Can you help me look it for?",
      answers: [
        "I lost my ring. Can you help me look for it?",
        "I lost my ring. Can you help me find it?",
        "I lost my ring. Can you help me to look for it?",
        "I lost my ring. Can you help me to find it?"
      ],
      why: "The last small word is \"for\", so \"it\" comes last."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "It is dark in here. Please turn ___ the light.",
      answers: [
        "on"
      ],
      why: "You turn a light on or off."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Your shoes are wet. Please put off them.",
      answers: [
        "Your shoes are wet. Please take them off.",
        "Your shoes are wet. Please take off your shoes.",
        "Your shoes are wet. Please take your shoes off."
      ],
      why: "For shoes and clothes, say \"take off\", and \"them\" goes in the middle."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "This bread is a week old. ___.",
      options: [
        "Put it away",
        "Clean it up",
        "Throw it away"
      ],
      answer: 2,
      why: "\"Throw away\" is for rubbish. \"Put away\" means put it in its place."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "please",
        "put",
        "your",
        "toys",
        "away"
      ],
      answers: [
        "Please put your toys away.",
        "Please put away your toys."
      ],
      why: "With a noun, both places are right.",
      also: [
        "Put your toys away please.",
        "Put away your toys please."
      ]
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I'm driving. I'll call you ___ when I get home.",
      answers: [
        "back",
        "again",
        "up",
        "later"
      ],
      why: "To return a call is to call someone back."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "The line is bad, but please don't ___. I'll go outside.",
      options: [
        "pick up",
        "hang up",
        "call back"
      ],
      answer: 1,
      why: "\"Hang up\" means end the call."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "This is my stop. I have to get ___ the bus here.",
      answers: [
        "off"
      ],
      why: "You get on and off a bus, and in and out of a car."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "can",
        "you",
        "drop",
        "me",
        "off",
        "at",
        "the",
        "corner"
      ],
      answers: [
        "Can you drop me off at the corner?"
      ],
      why: "\"Me\" goes in the middle: drop me off."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Our car broke ___ on the highway, and we waited two hours for a mechanic.",
      answers: [
        "down"
      ],
      why: "\"Break down\" means stop working, for a car or a machine."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "The baby cried, so I ___ up at five this morning. (wake)",
      answers: [
        "woke"
      ],
      why: "Only the verb changes: wake, woke."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Did you turned off the gas?",
      answers: [
        "Did you turn off the gas?",
        "Did you turn the gas off?",
        "Have you turned off the gas?",
        "Have you turned the gas off?"
      ],
      why: "After \"did\", the verb is plain: turn off."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about yesterday, from the morning to the night. Use at least five of these pairs, and put \"it\", \"them\", \"me\" or a name in the middle of one.",
      min: 5,
      checklist: [
        "\"it\", \"them\" or \"me\" in the middle: picked me up",
        "The thing comes last after for, after, into, of and to",
        "Past forms: woke up, got up, took off, ran out of"
      ],
      model: "I woke up at six yesterday, but I got up at half past seven. We had run out of coffee, so I put on my shoes and went to the shop. My sister picked me up at ten, and we went out for lunch. On the way back her car broke down, and we waited an hour for help. I got back at nine, turned off my phone and went to bed."
    },
    {
      kind: "write",
      ask: "Write a short status update on a release or a fix. Use at least four phrasal verbs, and put \"it\" or \"them\" in the middle of one of them.",
      min: 4,
      checklist: [
        "\"it\" or \"them\" in the middle of a pair that splits: rolled it back",
        "the thing after a pair that never splits: look into it",
        "the action as two words, the thing as one: back up, a backup"
      ],
      model: "We rolled out the new search on Monday and ran into a memory problem on older phones. We rolled it back within ten minutes. Tarun is looking into the cause, and he will get back to us by Thursday. Until then we will carry on with the old search, so nothing has been put off."
    }
  ],
  probe: [
    3,
    9,
    11
  ],
  see: [
    "t:verb-with",
    "t:ing-to",
    "t:passive",
    "l:phrasal-verbs",
    "u:sn-sentence-stress",
    "u:sn-stress-noun-verb"
  ],
  advPractice: [
    10,
    17,
    28
  ]
};
