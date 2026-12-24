// Grammar topic "passive". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every way to join one part from each list: for long "fix" answers, so that no right version is refused.
const each = (...lists) => lists.reduce((acc, l) => acc.flatMap(a => l.map(b => a + b)), ['']);

module.exports = {
  v: 2,
  id: "passive",
  name: "Active and passive voice",
  title: "is done, was done",
  level: "core",
  needs: [
    "be",
    "verbs3"
  ],
  hook: "Start with the thing when it matters more than who did it. Then use a form of \"be\" + the third form: is made, was stolen, has been paid.",
  use: "For saying what happens to a person or thing, when you do not know who did it, or it does not matter.",
  glance: {
    cols: [
      "When",
      "One thing",
      "More than one"
    ],
    rows: [
      [
        "Every day",
        "The room *is cleaned*.",
        "The rooms *are cleaned*."
      ],
      [
        "Right now",
        "It *is being cleaned*.",
        "They *are being cleaned*."
      ],
      [
        "Yesterday",
        "It *was cleaned*.",
        "They *were cleaned*."
      ],
      [
        "Just done",
        "It *has been cleaned*.",
        "They *have been cleaned*."
      ],
      [
        "Tomorrow",
        "It *will be cleaned*.",
        "They *will be cleaned*."
      ],
      [
        "Say no",
        "It *wasn't* cleaned.",
        "They *weren't* cleaned."
      ],
      [
        "Ask",
        "*Was* it cleaned?",
        "*Were* they cleaned?"
      ]
    ]
  },
  steps: [
    {
      name: "When do I start with the thing?",
      say: [
        "Usually you start with the person: \"Someone stole my wallet\". Start with the *thing* when you do not know who did it, when everybody knows, or when it does not matter. So: \"My wallet was stolen.\""
      ],
      tables: [
        {
          cols: [
            "Why the person is left out",
            "Example"
          ],
          rows: [
            [
              "You do not know who",
              "The window *was broken* last night."
            ],
            [
              "Everybody knows who",
              "He *was arrested* on Monday. (by the police, of course)"
            ],
            [
              "It does not matter who",
              "This cheese *is made* in Italy."
            ],
            [
              "On signs and in notices",
              "Smoking *is not allowed*."
            ]
          ],
          note: "The normal form is called active. This form is called passive."
        }
      ],
      not: {
        wrong: "My wallet stole on the bus.",
        right: "My wallet was stolen on the bus."
      },
      try: [
        {
          q: "\"The road was closed at noon.\" Who closed it?",
          options: [
            "The speaker",
            "The sentence does not say"
          ],
          answer: 1,
          why: "This form can leave out who did it."
        },
        {
          q: "Your car has a new scratch. You did not see who did it. What do you say?",
          options: [
            "My car was scratched.",
            "My car scratched."
          ],
          answer: 0,
          why: "The car did not scratch anything. Something was done to it."
        },
        {
          q: "\"Breakfast is served at eight.\" What matters here?",
          options: [
            "who serves it",
            "when you can eat"
          ],
          answer: 1,
          why: "The guest needs the time, not the name of the cook."
        }
      ]
    },
    {
      name: "How do I make it?",
      say: [
        "You always need two parts: a form of *be* (is, are, was, were), and then the *third form* of the verb: made, broken, washed. Choose the form of \"be\" by the thing you start with."
      ],
      tables: [
        {
          cols: [
            "Start with",
            "Now, usually",
            "In the past"
          ],
          rows: [
            [
              "I",
              "I *am paid* every month.",
              "I *was invited*."
            ],
            [
              "he, she, it, one thing",
              "It *is made* of wood.",
              "It *was made* in 1990."
            ],
            [
              "you, we, they, many things",
              "They *are sold* here.",
              "They *were sold* last week."
            ]
          ]
        },
        {
          title: "The third form",
          cols: [
            "Verbs",
            "Examples"
          ],
          rows: [
            [
              "Most verbs: add -ed",
              "clean, clean*ed*. use, us*ed*. carry, carri*ed*."
            ],
            [
              "Some change: learn these",
              "make, *made*. break, *broken*. steal, *stolen*. write, *written*. give, *given*. take, *taken*."
            ]
          ]
        }
      ],
      not: {
        wrong: "This wall painted last month.",
        right: "This wall was painted last month."
      },
      to: [
        "verbs3"
      ],
      try: [
        {
          q: "These sarees ___ by hand.",
          options: [
            "made",
            "is made",
            "are made"
          ],
          answer: 2,
          why: "\"These sarees\" is more than one: are + the third form."
        },
        {
          q: "My phone was ___ at the station.",
          options: [
            "stole",
            "stolen",
            "steal"
          ],
          answer: 1,
          why: "After \"was\" comes the third form: stolen. \"Stole\" is the past form."
        },
        {
          q: "The letters ___ in English.",
          options: [
            "were written",
            "written"
          ],
          answer: 0,
          why: "The third form cannot stand alone. Put \"were\" before it."
        }
      ]
    },
    {
      name: "How do I change the time?",
      say: [
        "Only *be* changes. The third form always stays the same. For work going on now, say *being*. For news, say *has been* or *have been*. For later, say *will be*."
      ],
      tables: [
        {
          cols: [
            "When",
            "be",
            "Example"
          ],
          rows: [
            [
              "usually",
              "is, are",
              "The bins *are emptied* on Mondays."
            ],
            [
              "right now",
              "is being, are being",
              "The lift *is being repaired*."
            ],
            [
              "a finished time",
              "was, were",
              "The bridge *was built* in 1950."
            ],
            [
              "going on then",
              "was being, were being",
              "The room *was being cleaned* when we came."
            ],
            [
              "news, up to now",
              "has been, have been",
              "Your parcel *has been sent*."
            ],
            [
              "later",
              "will be",
              "You *will be told* tomorrow."
            ]
          ]
        }
      ],
      not: {
        wrong: "Your food has delivered.",
        right: "Your food has been delivered."
      },
      to: [
        "tenses"
      ],
      try: [
        {
          q: "Wait a minute. Your room ___ now.",
          options: [
            "is being cleaned",
            "is cleaning",
            "has cleaned"
          ],
          answer: 0,
          why: "The work is going on, and the room is not doing it: is being cleaned."
        },
        {
          q: "\"It's been mended.\" Can I use it?",
          options: [
            "No, they are still working on it",
            "Yes, the work is done"
          ],
          answer: 1,
          why: "\"Been\" means done. \"Being\" means still going on."
        },
        {
          q: "The new road will ___ in June.",
          options: [
            "opened",
            "be opened",
            "been opened"
          ],
          answer: 1,
          why: "After \"will\" comes \"be\", and then the third form."
        }
      ]
    },
    {
      name: "is closed, was closed or has been closed?",
      say: [
        "Is there a finished time, such as \"yesterday\" or \"at six\"? Say *was*. Is it news, with no time? Say *has been*. Is it how things are now, or usual? Say *is*."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "How it is now",
              "Look, the gate *is locked*."
            ],
            [
              "Usual, every day",
              "The gate *is locked* at ten every night."
            ],
            [
              "A finished time",
              "The gate *was locked* at ten last night."
            ],
            [
              "News, with no time",
              "The gate *has been locked*. We must go round."
            ]
          ],
          note: "With \"yesterday\", \"last week\" or \"in 2020\", never say \"is\" or \"has been\"."
        }
      ],
      not: {
        wrong: "My cycle is stolen yesterday.",
        right: "My cycle was stolen yesterday."
      },
      try: [
        {
          q: "This temple ___ in the year 1200.",
          options: [
            "is built",
            "has been built",
            "was built"
          ],
          answer: 2,
          why: "1200 is a finished time: was."
        },
        {
          q: "Good news! The road ___. We can drive home.",
          options: [
            "has been cleared",
            "was being cleared"
          ],
          answer: 0,
          why: "It is news, with no time, and the work is done: has been cleared."
        },
        {
          q: "The streets here are always clean. They ___ every morning.",
          options: [
            "are swept",
            "were swept",
            "are sweeping"
          ],
          answer: 0,
          why: "It is usual, and still true now: are swept. \"Were swept every morning\" is about an earlier time."
        }
      ]
    },
    {
      name: "How do I use it after can, must and should?",
      say: [
        "After can, must, should, will, may, *have to* and *need to*, say *be* + the third form. \"Be\" does not change, and the third form keeps its ending."
      ],
      tables: [
        {
          cols: [
            "Word",
            "Example"
          ],
          rows: [
            [
              "*can be*",
              "The jacket *can be washed* at home."
            ],
            [
              "*must be*",
              "Shoes *must be left* outside."
            ],
            [
              "*should be*",
              "The rice *should be cooked* slowly."
            ],
            [
              "*has to be*",
              "The form *has to be signed* today."
            ],
            [
              "*needs to be*",
              "The baby *needs to be fed*."
            ]
          ],
          note: "For jobs, people also say \"needs\" + -ing: The car needs washing."
        }
      ],
      not: {
        wrong: "This door must kept shut.",
        right: "This door must be kept shut."
      },
      try: [
        {
          q: "The medicine should ___ after food.",
          options: [
            "take",
            "be taken",
            "taken"
          ],
          answer: 1,
          why: "The medicine does not take anything. Say \"be\" + the third form."
        },
        {
          q: "Can this shirt be ___?",
          options: [
            "exchange",
            "exchanging",
            "exchanged"
          ],
          answer: 2,
          why: "After \"be\" the third form keeps its ending: exchanged."
        },
        {
          q: "The plants need to ___ every day.",
          options: [
            "be watered",
            "watered"
          ],
          answer: 0,
          why: "After \"need to\" comes \"be\", and then the third form."
        }
      ]
    },
    {
      name: "How do I say no and ask questions?",
      say: [
        "For no, put *not* after the first helper: is, was, has, will or can. For a question, move that helper to the front, *before* the thing. Do not use do or did."
      ],
      tables: [
        {
          cols: [
            "Say it",
            "Say no",
            "Ask"
          ],
          rows: [
            [
              "It *is* used.",
              "It *isn't* used.",
              "*Is* it used?"
            ],
            [
              "They *were* paid.",
              "They *weren't* paid.",
              "*Were* they paid?"
            ],
            [
              "It *has* been sold.",
              "It *hasn't* been sold.",
              "*Has* it been sold?"
            ],
            [
              "It *can* be mended.",
              "It *can't* be mended.",
              "*Can* it be mended?"
            ]
          ]
        },
        {
          title: "With a question word",
          cols: [
            "Question word",
            "be",
            "The thing",
            "Third form"
          ],
          rows: [
            [
              "When",
              "*was*",
              "the house",
              "built?"
            ],
            [
              "Where",
              "*are*",
              "these toys",
              "made?"
            ],
            [
              "Why",
              "*was*",
              "the show",
              "cancelled?"
            ]
          ]
        }
      ],
      not: {
        wrong: "When this photo was taken?",
        right: "When was this photo taken?"
      },
      try: [
        {
          q: "___ this fish caught today?",
          options: [
            "Did",
            "Was",
            "Has"
          ],
          answer: 1,
          why: "\"Caught\" here is what someone did to the fish, so the question starts with \"was\"."
        },
        {
          q: "We ___ about the change.",
          options: [
            "didn't told",
            "weren't told"
          ],
          answer: 1,
          why: "Say no with \"weren't\", not \"didn't\"."
        },
        {
          q: "Which question is right?",
          options: [
            "How is this dish made?",
            "How this dish is made?",
            "How does this dish made?"
          ],
          answer: 0,
          why: "The question word, then \"is\", then the dish, then the third form."
        }
      ]
    },
    {
      name: "When do I add by?",
      say: [
        "Say *by* + the person only when the name or the cause is worth telling. Most of the time, leave it out. \"By someone\" and \"by people\" tell us nothing new, so leave them out."
      ],
      tables: [
        {
          cols: [
            "Say who or what, with by",
            "Leave it out"
          ],
          rows: [
            [
              "This song was sung *by my daughter*.",
              "The song was sung in Tamil."
            ],
            [
              "The tree was hit *by lightning*.",
              "The tree was cut down last week."
            ],
            [
              "The house was designed *by her uncle*.",
              "The house was built in two years."
            ]
          ],
          note: "\"By\" is for the person or the cause. For the tool, say \"with\": The box was opened with a knife."
        }
      ],
      not: {
        wrong: "He was bitten from a snake.",
        right: "He was bitten by a snake."
      },
      try: [
        {
          q: "This painting was made ___ a child of six.",
          options: [
            "from",
            "by",
            "with"
          ],
          answer: 1,
          why: "The person who did it follows \"by\"."
        },
        {
          q: "Which one sounds more natural?",
          options: [
            "My bag was taken by someone.",
            "Someone took my bag."
          ],
          answer: 1,
          why: "\"By someone\" adds nothing. Say \"Someone took my bag\", or only \"My bag was taken\"."
        },
        {
          q: "The bread was cut ___ a small knife.",
          options: [
            "with",
            "by"
          ],
          answer: 0,
          why: "A knife is the tool, not the person: with."
        }
      ]
    },
    {
      name: "How do I say I was told or I was given?",
      say: [
        "With tell, ask, give, send, show, teach, offer and pay, start with the *person*. I was told means \"someone told me\". Do not forget \"was\": \"I told\" means that you did the talking."
      ],
      tables: [
        {
          cols: [
            "Someone did it",
            "Start with yourself"
          ],
          rows: [
            [
              "Someone told me to wait.",
              "I *was told* to wait."
            ],
            [
              "They gave us a big room.",
              "We *were given* a big room."
            ],
            [
              "They asked her to sing.",
              "She *was asked* to sing."
            ],
            [
              "They don't allow us to park here.",
              "We'*re not allowed* to park here."
            ]
          ],
          note: "Your birth works the same way. It is always the past: I was born in May."
        }
      ],
      not: {
        wrong: "I am born in 1990.",
        right: "I was born in 1990."
      },
      try: [
        {
          q: "My mother ___ in Kerala.",
          options: [
            "is born",
            "born",
            "was born"
          ],
          answer: 2,
          why: "Her birth is in the past: was born."
        },
        {
          q: "\"I was asked to give a speech.\" Who asked?",
          options: [
            "I asked someone",
            "Someone asked me"
          ],
          answer: 1,
          why: "\"I was asked\" means that the question came to you."
        },
        {
          q: "We ___ to take off our shoes.",
          options: [
            "were told",
            "told"
          ],
          answer: 0,
          why: "Someone told us, so \"were\" must be there."
        }
      ]
    },
    {
      name: "Which verbs never take was?",
      say: [
        "Some things just happen by themselves. Nobody does them to anything. So happen, arrive, die, fall, sleep and disappear never take *was* + the third form."
      ],
      tables: [
        {
          cols: [
            "It happens by itself: no was",
            "Someone does it: was"
          ],
          rows: [
            [
              "The accident *happened* at six.",
              "The accident *was caused* by the rain."
            ],
            [
              "The old king *died*.",
              "The old king *was killed*."
            ],
            [
              "The parcel *arrived*.",
              "The parcel *was delivered*."
            ],
            [
              "The vase *fell*.",
              "The vase *was dropped*."
            ]
          ],
          note: "Some verbs do both: The door opened (by itself). The door was opened (by a guard)."
        }
      ],
      not: {
        wrong: "What was happened to your leg?",
        right: "What happened to your leg?"
      },
      to: [
        "past"
      ],
      try: [
        {
          q: "The accident ___ near my school.",
          options: [
            "was happened",
            "happened"
          ],
          answer: 1,
          why: "Nobody \"happens\" an accident, so there is no \"was\"."
        },
        {
          q: "His dog ___ last winter.",
          options: [
            "died",
            "was died"
          ],
          answer: 0,
          why: "To die is not something done to the dog, so there is no \"was\"."
        },
        {
          q: "My letter ___ yesterday, and it ___ this morning.",
          options: [
            "was sent / was arrived",
            "sent / arrived",
            "was sent / arrived"
          ],
          answer: 2,
          why: "Someone sent it, so \"was sent\". It arrived by itself, so no \"was\"."
        }
      ]
    },
    {
      name: "When should I say I or we?",
      say: [
        "When *who* matters, start with the person. Say \"I\" for your own work, for a promise, and when you say sorry. \"It will be done\" does not say who will do it."
      ],
      tables: [
        {
          cols: [
            "The thing first",
            "The person first: better here",
            "Why"
          ],
          rows: [
            [
              "The plates will be washed.",
              "I*'ll wash* the plates.",
              "A promise needs a name."
            ],
            [
              "Your cup was broken.",
              "I *broke* your cup. Sorry!",
              "It is honest."
            ],
            [
              "The dinner was cooked by me.",
              "I *cooked* the dinner.",
              "\"By me\" sounds heavy."
            ]
          ]
        }
      ],
      tip: "Ask: does the listener need to know who? If yes, start with the person. If no, start with the thing.",
      try: [
        {
          q: "You forgot to call your friend. What is best?",
          options: [
            "I'm sorry, I forgot to call you.",
            "Sorry, you were not called."
          ],
          answer: 0,
          why: "To say sorry, start with \"I\". The other one hides who forgot."
        },
        {
          q: "\"Who will bring the cake?\" Which answer helps?",
          options: [
            "It will be brought.",
            "I'll bring it."
          ],
          answer: 1,
          why: "The question is \"who\", so the answer needs a person."
        },
        {
          q: "A sign in a shop. Which is better?",
          options: [
            "We do not accept old notes from people.",
            "Old notes are not accepted."
          ],
          answer: 1,
          why: "On a sign everybody knows who, so the thing goes first."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "The kitchen's being painted this week.",
        "Dinner's served!",
        "This jar can't be opened.",
        "My cousin's been offered a job."
      ]
    },
    {
      name: "Travel",
      ex: [
        "Our flight's been cancelled.",
        "My bag was left on the bus.",
        "Is breakfast included?",
        "We were told to wait here."
      ]
    },
    {
      name: "Shops and doctor",
      ex: [
        "Can this be exchanged?",
        "Where was this made?",
        "The tests will be done tomorrow.",
        "I've been told to rest."
      ]
    },
    {
      name: "At work",
      ex: [
        "The meeting's been moved to four.",
        "I wasn't told about it.",
        "It's being checked right now.",
        "Has the invoice been paid?"
      ]
    }
  ],
  talk: {
    title: "A short talk: at the hotel desk",
    lines: [
      [
        "Guest",
        "Hello. I *was told* my room would be ready at noon."
      ],
      [
        "Clerk",
        "I'm sorry. It'*s being cleaned* right now."
      ],
      [
        "Guest",
        "OK. *Is* lunch *included*?"
      ],
      [
        "Clerk",
        "No, but breakfast *is served* from seven to ten."
      ],
      [
        "Guest",
        "Good. And my bag *was left* in the taxi. *Has* it *been found*?"
      ],
      [
        "Clerk",
        "Yes! It *was brought* here ten minutes ago *by* the driver."
      ],
      [
        "Guest",
        "Wonderful. *Can* it *be sent* up to my room?"
      ],
      [
        "Clerk",
        "Of course. I'*ll bring* it myself."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "How a system or a process works",
        r: "In a document or a demo the steps matter, not the person. Start each step with the thing.",
        ex: [
          "The request is sent to the API, and the token is checked.",
          "Passwords are never stored in plain text.",
          "The logs are checked every morning."
        ]
      },
      {
        name: "An incident review",
        r: "Say what happened, not who did it. The review stays on the event, and nobody is blamed.",
        ex: [
          "The wrong config was pushed at 2:10 a.m.",
          "The table was deleted by mistake."
        ]
      },
      {
        name: "Nobody knows who did it, or everybody does",
        r: "The person is unknown or obvious. The passive is cleaner than \"someone\" or \"they\".",
        ex: [
          "The config was changed on Friday.",
          "Salaries are paid on the last working day."
        ]
      },
      {
        name: "News that something is done",
        r: "To announce a result, use \"has been\" + third form.",
        ex: [
          "Your request has been approved.",
          "The fix has been merged."
        ]
      },
      {
        name: "Duties and plans in a policy",
        r: "A passive + \"to\" states a duty or a plan: is required to, is expected to, is allowed to.",
        ex: [
          "All users are required to reset their passwords.",
          "The fix is expected to go live on Friday.",
          "Contractors are not allowed to access production."
        ]
      },
      {
        name: "What you were given, told or asked",
        r: "With give, tell, ask, send and offer, start with yourself. \"I was given\" is the usual choice.",
        ex: [
          "I was told to wait.",
          "We were given two days for testing."
        ]
      }
    ],
    no: [
      {
        name: "Your own work: take the credit",
        ex: "I deployed the fix at six.",
        t: "past"
      },
      {
        name: "A promise, or owning a mistake: say who",
        ex: "I will send the report by five.",
        t: "future"
      },
      {
        name: "It happened by itself",
        ex: "The build failed twice last night.",
        t: "past"
      },
      {
        name: "In speech, a sudden or lucky event",
        ex: "My PR finally got merged.",
        t: "get-done"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      small: "was, has been",
      verb: "action",
      what: "the thing",
      when: "when"
    },
    frames: [
      {
        tab: "Doer first",
        blocks: [
          [
            "who",
            "Farhan"
          ],
          [
            "verb",
            "restarted"
          ],
          [
            "what",
            "the server"
          ]
        ],
        end: ".",
        say: "Farhan restarted the server.",
        note: "The normal way: person, action, thing. Use it when the person matters."
      },
      {
        tab: "Thing first",
        blocks: [
          [
            "what",
            "the server"
          ],
          [
            "small",
            "was"
          ],
          [
            "verb",
            "restarted"
          ],
          [
            "who",
            "by Farhan"
          ]
        ],
        end: ".",
        say: "The server was restarted by Farhan.",
        note: "The thing moves to the front and \"was\" comes in. The person goes to the end with \"by\"."
      },
      {
        tab: "No person",
        blocks: [
          [
            "what",
            "the server"
          ],
          [
            "small",
            "was"
          ],
          [
            "verb",
            "restarted"
          ],
          [
            "when",
            "at night"
          ]
        ],
        end: ".",
        say: "The server was restarted at night.",
        note: "The person is unknown or not the point, so it goes away. \"was\" must stay before the third form."
      },
      {
        tab: "has been",
        blocks: [
          [
            "what",
            "the server"
          ],
          [
            "small",
            "has been"
          ],
          [
            "verb",
            "restarted"
          ]
        ],
        end: ".",
        say: "The server has been restarted.",
        note: "For other times change only \"was\": has been, will be, is being. Many say \"The email has sent\"."
      },
      {
        tab: "happen",
        blocks: [
          [
            "what",
            "the outage"
          ],
          [
            "verb",
            "happened"
          ],
          [
            "when",
            "at night"
          ]
        ],
        end: ".",
        say: "The outage happened at night.",
        note: "\"happen\" acts on nothing, so it never takes \"was\". Many say \"What was happened?\""
      }
    ]
  },
  form: [
    [
      "a fact, a routine",
      "am / is / are + third form",
      "The logs are checked every morning."
    ],
    [
      "in progress now",
      "am / is / are being + third form",
      "The PR is being reviewed."
    ],
    [
      "past, finished time",
      "was / were + third form",
      "The server was restarted at 2 a.m."
    ],
    [
      "in progress then",
      "was / were being + third form",
      "The data was being copied when the job failed."
    ],
    [
      "news, result now",
      "has / have been + third form",
      "The fix has been merged."
    ],
    [
      "before a past moment",
      "had been + third form",
      "The cache had been cleared before the test."
    ],
    [
      "future",
      "will be / is going to be + third form",
      "The build will be released tonight."
    ],
    [
      "can, must, should, may",
      "can be, must be, should be + third form",
      "The limit can be configured."
    ],
    [
      "need to, have to",
      "needs to be, has to be + third form",
      "The config needs to be fixed."
    ],
    [
      "not",
      "\"not\" after the first helper",
      "The ticket was not closed."
    ],
    [
      "question",
      "the first helper comes first",
      "Has the client been informed?"
    ],
    [
      "with the person",
      "by + person, at the end",
      "The module was written by Farhan."
    ],
    [
      "a person first",
      "I was given, told, asked, sent, shown",
      "We were given two days for testing."
    ]
  ],
  rules: [
    {
      r: "\"Is expected to\", \"is supposed to\" and \"is required to\" state a plan or a duty. The plain verb follows \"to\".",
      ex: [
        "The rain is expected to stop by noon.",
        "You are supposed to sign here.",
        "All drivers are required to carry a licence."
      ],
      more: true
    },
    {
      r: "Formal reports use \"It was decided that\" and \"It is believed that\" to leave out who decides or believes.",
      ex: [
        "It was decided that the release would move to Monday.",
        "It is believed that the leak started in March.",
        "The vendor is said to be closing its Pune office."
      ],
      more: true
    },
    {
      r: "After \"to\" say \"be\" + the third form. After words such as like, hate, without and before, say \"being\" + the third form.",
      ex: [
        "She wants to be left alone.",
        "I hate being kept waiting.",
        "He left without being seen."
      ],
      more: true
    },
    {
      r: "A verb with a small word keeps that word, right after the third form: looked after, turned off, laughed at.",
      ex: [
        "The children are being looked after by my aunt.",
        "The lights were turned off at ten.",
        "Nobody likes being laughed at."
      ],
      not: "The children are being looked by my aunt.",
      more: true
    },
    {
      r: "In speech, \"got\" often takes the place of \"was\" for an event: My phone got stolen. The topic \"get fixed, get paid\" has the full story.",
      ex: [
        "His car got hit by a bus.",
        "They got caught in the rain."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "is closed, was closed, has been closed",
      cols: [
        "is / are + third form",
        "was / has been + third form"
      ],
      rows: [
        [
          "The ticket is closed.",
          "The ticket was closed on Monday.",
          "A state you can see now, against an action at a finished time."
        ],
        [
          "The issue is resolved.",
          "The issue has been resolved.",
          "Both are right. \"is\" describes the state; \"has been\" reports the fix as news."
        ],
        [
          "The logs are deleted every night.",
          "The logs were deleted last night.",
          "A routine, against one event."
        ],
        [
          "The meeting is postponed.",
          "The meeting has been postponed to Friday.",
          "A notice of the state, against the usual way to announce the change."
        ],
        [
          "The report is sent every Monday.",
          "The report has been sent.",
          "With \"send\", \"is\" can only mean a routine. For news, say \"has been\"."
        ]
      ],
      tip: "Three questions. Is there a finished time? Say \"was\". Is it news of an action? Say \"has been\". Is it a state now, or a routine? Say \"is\"."
    }
  ],
  say: [
    {
      r: "The helper is weak and quick, and the third form carries the stress: \"wuhz FIKST\", \"uh STAWD\", \"bin MURJD\". Do not stress \"was\" or \"been\".",
      ex: [
        "The bug was fixed.",
        "The logs are stored for thirty days.",
        "The branch has been merged."
      ]
    },
    {
      r: "The ending -ed is what the listener needs, so finish it. It is \"t\" in fixed (FIKST), \"d\" in deployed (di-PLOYD), and \"id\" only after t or d: tested (TES-tid).",
      ex: [
        "The fix was tested, approved and deployed.",
        "The token was checked and saved."
      ]
    },
    {
      r: "\"It's been fixed\" is done. \"It's being fixed\" is still going on. Listen for the -ing, and say it clearly: BEE-ing against bin.",
      ex: [
        "It's been fixed.",
        "It's being fixed.",
        "It's been reviewed. It's being tested."
      ]
    },
    {
      r: "In speech the helpers shrink: it's been, they've been, it'll be, it wasn't. In a formal report, write them in full.",
      ex: [
        "It'll be released tonight.",
        "They've been told.",
        "It wasn't tested on mobile."
      ]
    }
  ],
  traps: [
    {
      wrong: "What was happened at the party?",
      right: "What happened at the party?",
      note: "\"Happen\" never takes \"was\": nobody does it to anything. (Step 9)",
      habit: true
    },
    {
      wrong: "I am born in Jaipur.",
      right: "I was born in Jaipur.",
      note: "Your birth is in the past, so say \"was born\". (Step 8)",
      habit: true
    },
    {
      wrong: "Your order has cancelled.",
      right: "Your order has been cancelled.",
      note: "Without \"been\", the order cancelled something. Someone cancelled it. (Step 3)",
      habit: true
    },
    {
      wrong: "These mangoes are bring from Ratnagiri.",
      right: "These mangoes are brought from Ratnagiri.",
      note: "After \"are\" comes the third form: brought. (Step 2)"
    },
    {
      wrong: "The shop is closed yesterday.",
      right: "The shop was closed yesterday.",
      note: "A finished time takes \"was\". \"The shop is closed\" is about now. (Step 4)"
    },
    {
      wrong: "The road is repairing.",
      right: "The road is being repaired.",
      note: "The road does not repair anything. For work going on now, say \"is being\" + the third form. (Step 3)",
      habit: true
    },
    {
      wrong: "The seats can be book online.",
      right: "The seats can be booked online.",
      note: "After \"be\" the third form keeps its ending. The -ed is short in speech, so it gets lost in writing too. (Step 5)",
      habit: true
    },
    {
      wrong: "He was explained the rules.",
      right: "The rules were explained to him.",
      note: "You explain a thing \"to\" a person, so the person cannot come first. \"He was told the rules\" is fine. (Step 8)",
      habit: true
    },
    {
      wrong: "I told to come at nine.",
      right: "I was told to come at nine.",
      note: "Someone told you, so \"was\" must be there. (Step 8)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "The hotel rooms ___ every morning.",
      options: [
        "clean",
        "are cleaned",
        "are cleaning"
      ],
      answer: 1,
      why: "Rooms clean nothing: someone cleans them. More than one thing takes \"are\", then the third form."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My car ___ stolen last week. (be)",
      answers: [
        "was"
      ],
      why: "One thing, and \"last week\" is a finished time, so: was stolen."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "The wedding postponed to June.",
      answers: [
        "The wedding has been postponed to June.",
        "The wedding was postponed to June.",
        "The wedding is postponed to June.",
        "The wedding got postponed to June.",
        "The wedding has got postponed to June.",
        "They postponed the wedding to June.",
        "They have postponed the wedding to June.",
        "We have postponed the wedding to June.",
        "We postponed the wedding to June."
      ],
      why: "The third form alone is not enough. \"Has been postponed\" is the usual form for news. \"Was\" and \"is\" are right too."
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "Your",
        "order",
        "will",
        "delivered",
        "tonight."
      ],
      gap: 3,
      word: "be",
      options: [
        "be",
        "been",
        "is"
      ],
      why: "After \"will\" comes \"be\", then the third form: will be delivered."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "What ___ to your hand?",
      options: [
        "was happened",
        "happened",
        "did happened"
      ],
      answer: 1,
      why: "\"Happen\" never takes \"was\". \"What\" is the thing that happened, so there is no \"did\" either."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "your",
        "booking",
        "has",
        "been",
        "cancelled"
      ],
      answers: [
        "Your booking has been cancelled."
      ],
      why: "The order is: the thing, has, been, the third form."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I born in Kochi in 1996.",
      answers: [
        "I was born in Kochi in 1996.",
        "I was born in 1996 in Kochi.",
        "In 1996 I was born in Kochi."
      ],
      why: "It is always \"was born\". \"Born\" alone is not a full verb.",
      step: 8
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "Take the stairs, please. The lift is ___ repaired right now. (be)",
      answers: [
        "being"
      ],
      why: "For something going on at this moment: is being + the third form."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "This milk ___ in the fridge.",
      options: [
        "must keep",
        "must be kept",
        "must kept"
      ],
      answer: 1,
      why: "The milk does not keep anything. After \"must\" comes \"be\", then the third form."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "We given only one room for six people.",
      answers: [
        "We were given only one room for six people.",
        "We have been given only one room for six people.",
        "We are given only one room for six people.",
        "We were only given one room for six people.",
        "We have only been given one room for six people.",
        "We got only one room for six people.",
        "We only got one room for six people.",
        "They gave us only one room for six people."
      ],
      why: "Someone gave the room to us. So \"we\" needs \"were\" or \"have been\" before \"given\"."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "why",
        "was",
        "your",
        "father",
        "not",
        "invited"
      ],
      answers: [
        "Why was your father not invited?"
      ],
      why: "In a question, \"was\" comes before the person. \"Not\" comes after.",
      end: "?"
    },
    {
      t: "fix",
      stage: 3,
      step: 9,
      wrong: "The accident was happened at night, and the driver taken to hospital.",
      answers: [
        "The accident happened at night, and the driver was taken to hospital.",
        "The accident happened at night, and they took the driver to hospital.",
        "The accident happened at night, and someone took the driver to hospital.",
        "The accident happened at night, and the driver has been taken to hospital.",
        "The accident happened at night, and the driver got taken to hospital.",
        "The accident happened at night, and the driver was taken to the hospital.",
        "The accident happened at night, and they took the driver to the hospital.",
        "The accident happened at night, and someone took the driver to the hospital.",
        "The accident happened at night, and the driver has been taken to the hospital.",
        "The accident happened at night, and the driver got taken to the hospital."
      ],
      why: "\"Happen\" takes no \"was\". But someone took the driver, so \"taken\" needs \"was\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"My bike was stolen on Friday night.\" What does this sentence leave out?",
      options: [
        "Who did it",
        "When it happened",
        "What happened"
      ],
      answer: 0,
      why: "This form starts with the thing and may leave out the person. We know what and when, but not who."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "Asha says: \"My car is being repaired.\" Can she drive it now?",
      options: [
        "Yes, it is ready",
        "No, the work is going on",
        "No, nobody has started"
      ],
      answer: 1,
      why: "\"Being\" means going on now. \"It has been repaired\" would mean done. One small sound changes the news."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "A sign on the door says: \"The pool is closed.\" What does it tell you?",
      options: [
        "How things are now",
        "Who closed it",
        "When it was closed"
      ],
      answer: 0,
      why: "\"Is\" + the third form can describe how things are now. \"The pool has been closed\" gives the same fact as news."
    },
    {
      t: "match",
      stage: 2,
      step: 3,
      left: [
        "every morning",
        "last night",
        "right now",
        "news: just done",
        "tomorrow"
      ],
      right: [
        "The streets are washed.",
        "The streets were washed.",
        "The streets are being washed.",
        "The streets have been washed.",
        "The streets will be washed."
      ],
      why: "Only \"be\" changes with the time: are, were, are being, have been, will be. \"Washed\" stays the same in every line."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "This shirt needs ___ before the party. (iron)",
      answers: [
        "to be ironed",
        "ironing"
      ],
      why: "The shirt cannot iron anything, so after \"needs\" comes \"to be\" + the third form. People also say \"needs ironing\"."
    },
    {
      t: "fill",
      stage: 2,
      q: "The train is expected ___ at nine. (arrive)",
      answers: [
        "to arrive"
      ],
      why: "After \"is expected\", \"is supposed\" and \"is required\" comes \"to\" + the plain verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The road is repairing this week.",
      answers: [
        "The road is being repaired this week.",
        "They are repairing the road this week.",
        "The road is getting repaired this week.",
        "The road will be repaired this week."
      ],
      why: "The road repairs nothing. Work going on now takes \"is being\" + the third form. Or put the people first."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "This table can be fold and kept in a corner.",
      answers: [
        "This table can be folded and kept in a corner.",
        "You can fold this table and keep it in a corner."
      ],
      why: "After \"can be\" comes the third form, with its ending: folded."
    },
    {
      t: "say",
      stage: 2,
      step: 3,
      text: "My car's been repaired. It's being washed now."
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "The accident was caused due to fog.",
      answers: [
        "The accident was caused by fog.",
        "The accident was caused by the fog.",
        "The accident was due to fog.",
        "Fog caused the accident.",
        "The fog caused the accident.",
        "The accident happened because of fog.",
        "The accident happened because of the fog.",
        "The accident happened due to fog.",
        "The accident was because of fog.",
        "The accident occurred due to fog.",
        "The accident occurred because of fog."
      ],
      why: "\"Caused\" already holds the idea of \"due to\". Say \"was caused by\" or \"was due to\", not both."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "The factory ___ closed in 2015 by the owners.",
      options: [
        "is",
        "was",
        "has been"
      ],
      answer: 1,
      why: "2015 is a finished time, so \"was\". \"Has been\" cannot go with a finished time."
    },
    {
      t: "dictate",
      stage: 2,
      step: 3,
      say: "It's being repaired right now.",
      why: "Listen for \"being\": the work is still going on. \"It's been repaired\" would mean it is done."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I was explained the rules of the game.",
      answers: [
        "The rules of the game were explained to me.",
        "Someone explained the rules of the game to me.",
        "They explained the rules of the game to me.",
        "I was told the rules of the game.",
        "I was told about the rules of the game.",
        "I was taught the rules of the game.",
        "I was shown the rules of the game.",
        "I was given the rules of the game."
      ],
      why: "A person can come first with tell, show and give, but not with \"explain\". Say: the rules were explained to me."
    },
    {
      t: "choose",
      stage: 3,
      step: 10,
      q: "Your mother asks: \"Who is paying the electricity bill?\" Which reply helps?",
      options: [
        "It will be paid today.",
        "I'll pay it today.",
        "It is being paid."
      ],
      answer: 1,
      why: "The question was \"who\". A promise needs a person, so say \"I\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A line for the incident report. Your team keeps reviews blameless: say what happened, not who did it.",
      plain: "Ravi pushed a wrong config to production at 2:10 a.m. and nobody reviewed it.",
      answers: [
        "A wrong config was pushed to production at 2:10 a.m. It had not been reviewed.",
        "A wrong config was pushed to production at 2:10 a.m. without a review.",
        "At 2:10 a.m. a wrong config was pushed to production. The change was not reviewed."
      ],
      need: [
        {
          label: "Start with the thing: \"A wrong config was pushed\"",
          any: [
            "was pushed",
            "was deployed",
            "was released",
            "was applied",
            "was rolled out",
            "was shipped",
            "was merged",
            "was promoted",
            "was uploaded",
            "was sent to production",
            "got pushed",
            "had been pushed",
            "went to production",
            "reached production",
            "went live"
          ]
        },
        {
          label: "Say that there was no review",
          any: [
            "not reviewed",
            "not been reviewed",
            "never reviewed",
            "never been reviewed",
            "never been checked",
            "never checked",
            "without a review",
            "without review",
            "without any review",
            "without being reviewed",
            "no review",
            "unreviewed",
            "not checked",
            "not been checked",
            "without a check",
            "without approval",
            "not approved",
            "not been approved",
            "review was skipped",
            "review was missed",
            "skipped review",
            "skipped the review",
            "bypassed review",
            "bypassed the review",
            "nobody reviewed",
            "no one reviewed",
            "nobody had reviewed",
            "no one had reviewed"
          ]
        }
      ],
      avoid: [
        {
          label: "Leave the name out: the review is blameless",
          any: [
            "ravi"
          ]
        }
      ],
      bad: [
        "Ravi pushed a wrong config to production and it was not reviewed.",
        "A wrong config pushed to production at 2:10 a.m. without a review."
      ],
      why: "A blameless review describes the event. The passive puts the config first and leaves the person out, which is what the team needs here.",
      step: 10
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "Interview: \"What was your part in the migration?\" Take the credit. Say who did the work.",
      plain: "The migration was planned by me and the scripts were written by me.",
      answers: [
        "I planned the migration and wrote the scripts.",
        "I planned the migration, and I wrote all the scripts myself.",
        "I planned the migration and wrote the scripts myself."
      ],
      need: [
        {
          label: "Start with \"I\" and a plain verb: I planned",
          any: [
            "i planned",
            "i designed",
            "i led",
            "i owned",
            "i handled",
            "i drove",
            "i managed",
            "i ran",
            "i prepared",
            "i scoped",
            "i did the planning",
            "i was responsible for",
            "i was in charge of",
            "i took care of",
            "i personally planned",
            "i myself planned",
            "i did"
          ]
        },
        {
          label: "Say that you wrote the scripts",
          any: [
            "wrote",
            "scripted",
            "developed the scripts",
            "built the scripts",
            "created the scripts",
            "coded the scripts",
            "writing the scripts",
            "did the scripting",
            "prepared the scripts"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"by me\": put \"I\" first",
          any: [
            "by me"
          ]
        }
      ],
      bad: [
        "The migration was planned by me.",
        "The migration was planned and the scripts were written.",
        "I was planned the migration and wrote the scripts."
      ],
      why: "In an interview the person is the point. \"I planned\" and \"I wrote\" claim the work. \"was planned by me\" pushes you to the end of your own story.",
      step: 10
    },
    {
      t: "fix",
      stage: 3,
      step: 3,
      wrong: "The match has cancelled, and our money will return next week.",
      answers: [
        "The match has been cancelled, and our money will be returned next week.",
        "The match has been cancelled, and our money will be refunded next week.",
        "The match has been cancelled, and they will return our money next week.",
        "The match has been cancelled, and we will get our money back next week.",
        "The match was cancelled, and our money will be returned next week.",
        "The match was cancelled, and our money will be refunded next week.",
        "The match was cancelled, and they will return our money next week.",
        "The match was cancelled, and we will get our money back next week.",
        "The match is cancelled, and our money will be returned next week.",
        "The match is cancelled, and our money will be refunded next week.",
        "The match is cancelled, and they will return our money next week.",
        "The match is cancelled, and we will get our money back next week.",
        "The match got cancelled, and our money will be returned next week.",
        "The match got cancelled, and our money will be refunded next week.",
        "The match got cancelled, and they will return our money next week.",
        "The match got cancelled, and we will get our money back next week.",
        "They have cancelled the match, and our money will be returned next week.",
        "They have cancelled the match, and our money will be refunded next week.",
        "They have cancelled the match, and they will return our money next week.",
        "They have cancelled the match, and we will get our money back next week.",
        "They cancelled the match, and our money will be returned next week.",
        "They cancelled the match, and our money will be refunded next week.",
        "They cancelled the match, and they will return our money next week.",
        "They cancelled the match, and we will get our money back next week."
      ],
      why: "The match and the money do nothing by themselves. Each needs \"be\": has been cancelled, will be returned. Or say who acts."
    },
    {
      t: "build",
      stage: 3,
      step: 7,
      start: "The house was painted.",
      steps: [
        {
          add: "last year",
          answers: [
            "The house was painted last year.",
            "Last year the house was painted."
          ],
          bad: [
            "The house painted last year.",
            "The house was paint last year."
          ]
        },
        {
          add: "by my uncle",
          answers: [
            "The house was painted last year by my uncle.",
            "The house was painted by my uncle last year.",
            "Last year the house was painted by my uncle."
          ],
          bad: [
            "The house was painted last year from my uncle.",
            "The house was painted last year with my uncle."
          ]
        },
        {
          add: "before it was sold",
          answers: [
            "The house was painted last year by my uncle before it was sold.",
            "The house was painted by my uncle last year before it was sold.",
            "Last year the house was painted by my uncle before it was sold.",
            "Before it was sold, the house was painted last year by my uncle.",
            "Before it was sold, the house was painted by my uncle last year.",
            "Last year, before it was sold, the house was painted by my uncle."
          ],
          bad: [
            "The house was painted last year by my uncle before it sold by us.",
            "The house was painted last year by my uncle before it was sell."
          ]
        }
      ],
      why: "Each action done to the house has \"was\" + the third form. \"By\" brings in the person."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Hindi is spoken here.\" What does this sign mean?",
      options: [
        "The people here speak Hindi",
        "You must speak Hindi",
        "Someone spoke Hindi here once"
      ],
      answer: 0,
      why: "It does not matter who speaks it, so the sign starts with the language."
    },
    {
      t: "order",
      stage: 2,
      step: 1,
      tiles: [
        "my",
        "bag",
        "was",
        "found",
        "at",
        "the",
        "airport"
      ],
      answers: [
        "My bag was found at the airport."
      ],
      why: "We do not know who found it, so the bag comes first, then \"was\" + the third form."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "These toys are make in India.",
      answers: [
        "These toys are made in India.",
        "They make these toys in India.",
        "These toys were made in India."
      ],
      why: "After \"are\" comes the third form: made."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "The bank is closed yesterday.",
      answers: [
        "The bank was closed yesterday.",
        "The bank closed yesterday.",
        "Yesterday the bank was closed."
      ],
      why: "\"Yesterday\" is a finished time, so: was."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "Good news! Your lost dog ___ found. He is here with me. (one or two words)",
      answers: [
        "has been",
        "was",
        "is",
        "got"
      ],
      why: "It is news, with no time: has been found. \"Was found\" is right too."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Did the bill was paid?",
      answers: [
        "Was the bill paid?",
        "Is the bill paid?",
        "Has the bill been paid?",
        "Did the bill get paid?",
        "Did you pay the bill?",
        "Did someone pay the bill?",
        "Did anyone pay the bill?"
      ],
      why: "The question starts with \"was\", and there is no \"did\"."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "when",
        "was",
        "this",
        "temple",
        "built"
      ],
      answers: [
        "When was this temple built?"
      ],
      why: "The question word, then \"was\", then the thing, then the third form.",
      end: "?"
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Look at all this dust! The room ___ cleaned yesterday. (say no)",
      answers: [
        "wasn't",
        "was not",
        "didn't get",
        "can't have been",
        "couldn't have been"
      ],
      why: "\"Yesterday\" takes \"was\", and \"not\" joins it."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "My brother was bitten ___ a dog.",
      answers: [
        "by"
      ],
      why: "The one who does it follows \"by\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "My grandfather was died in 2010.",
      answers: [
        "My grandfather died in 2010.",
        "My grandfather passed away in 2010."
      ],
      why: "Dying is not something done to a person by someone, so there is no \"was\"."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your home, your town or a trip: what is made or sold there, when something was built, what is being repaired now, and one thing you were told or given.",
      min: 5,
      checklist: [
        "Every sentence has a form of \"be\" + the third form",
        "A finished time takes \"was\" or \"were\", and work going on now takes \"being\"",
        "\"By\" only where the name or cause is worth telling"
      ],
      model: "Our house was built in 1985 by my grandfather. The street is swept every morning, and the bins are emptied on Mondays. The old bridge near the market is being repaired, so the buses are sent another way. Good sweets are made in our town, and they are sold all over the state. Last week we were told that a new park will be opened soon."
    },
    {
      kind: "write",
      ask: "Write a short incident note or release note from your own work, in four to six sentences: what was changed, what was affected, what has been done, and what will be done next.",
      min: 4,
      checklist: [
        "Every passive has \"be\" + the third form: was changed, has been fixed, will be monitored",
        "A finished time takes \"was\" or \"were\"; news with no time takes \"has been\"",
        "The person is named only where the reader needs it"
      ],
      model: "On Tuesday at 2:10 a.m. a wrong timeout value was pushed to the payment service. About 300 card payments were declined before the alert was raised. The change was rolled back at 2:40 a.m., and all failed payments have been retried. A config check has been added to the release pipeline, so this value can no longer be changed without a review. The service will be monitored closely until Friday."
    }
  ],
  probe: [
    12,
    19,
    29
  ],
  see: [
    "t:get-done",
    "t:verbs3",
    "t:tenses",
    "l:irregular-verbs",
    "u:sn-ending-ed",
    "u:sp-explain-bug",
    "u:wr-status"
  ],
  advPractice: [
    18
  ]
};
