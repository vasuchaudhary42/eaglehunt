// Grammar topic "present". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "present",
  name: "Present simple tense",
  title: "I work, he works",
  level: "core",
  needs: [
    "be"
  ],
  hook: "Use it for habits and facts. I, you, we and they: work, do, have. He, she and it: works, does, has.",
  use: "For what you do every day, what is always true, what you like, need or have, and what a timetable says.",
  glance: {
    cols: [
      "You want to",
      "I, you, we, they",
      "he, she, it"
    ],
    rows: [
      [
        "Say it",
        "I work.",
        "She work*s*."
      ],
      [
        "Say no",
        "I *don't* work.",
        "She *doesn't* work."
      ],
      [
        "Ask",
        "*Do* you work?",
        "*Does* she work?"
      ],
      [
        "Answer",
        "Yes, I *do*. No, I *don't*.",
        "Yes, she *does*. No, she *doesn't*."
      ],
      [
        "Use have",
        "I *have* a car.",
        "She *has* a car."
      ]
    ]
  },
  steps: [
    {
      name: "When do I use this tense?",
      say: [
        "Use it for what is usual or always true. \"I work in Pune\" is true today, last month and next month. It does not say what I am doing at this moment."
      ],
      tables: [
        {
          cols: [
            "Use it for",
            "Example"
          ],
          rows: [
            [
              "Something you do again and again",
              "I *get* up at seven."
            ],
            [
              "Something always true, or true for a long time",
              "My sister *lives* in Delhi."
            ],
            [
              "What you like, think, know, need or have, even right now",
              "I *need* some help."
            ],
            [
              "A timetable, even for tomorrow",
              "The train *leaves* at six tomorrow."
            ],
            [
              "The future after when, if, until, as soon as",
              "I'll call you when I *get* home."
            ]
          ],
          note: "When you ask about the future, \"will\" is right after \"when\": \"When will you come?\""
        }
      ],
      not: {
        wrong: "I'll call you when I will get home.",
        right: "I'll call you when I get home."
      },
      try: [
        {
          q: "\"My father drinks tea.\" Is he drinking tea now?",
          options: [
            "Yes, right now",
            "We do not know: it is his habit",
            "No, he stopped"
          ],
          answer: 1,
          why: "This tense tells you what he usually does, not what he is doing at this moment."
        },
        {
          q: "Which sentence is about a habit?",
          options: [
            "I drink coffee after lunch.",
            "I am drinking coffee now."
          ],
          answer: 0,
          why: "\"After lunch\" here means every day after lunch: a habit."
        },
        {
          q: "I'll make tea when she ___ home.",
          options: [
            "will come",
            "comes"
          ],
          answer: 1,
          why: "\"When she comes home\" gives the time for the tea. \"Will\" is already in the other half, so do not say it again."
        }
      ]
    },
    {
      name: "When do I add -s to the verb?",
      say: [
        "Add -s after he, she and it. After I, you, we and they, the verb stays as it is."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Verb",
            "Example"
          ],
          rows: [
            [
              "I",
              "work",
              "I work in Pune."
            ],
            [
              "You",
              "work",
              "You work hard."
            ],
            [
              "We",
              "work",
              "We work together."
            ],
            [
              "They",
              "work",
              "They work at night."
            ],
            [
              "He",
              "work*s*",
              "He works from home."
            ],
            [
              "She",
              "work*s*",
              "She works in a bank."
            ],
            [
              "It",
              "work*s*",
              "It works well."
            ]
          ],
          note: "After can, will and must there is no -s for anyone: \"She can drive.\""
        },
        {
          title: "A name or a thing? Change it to he, she, it or they first",
          cols: [
            "Who",
            "Same as",
            "Example"
          ],
          rows: [
            [
              "Rohan, my father",
              "he",
              "My father cook*s* on Sundays."
            ],
            [
              "Asha, my mother",
              "she",
              "Asha speak*s* Tamil."
            ],
            [
              "The shop, my phone",
              "it",
              "The shop open*s* at nine."
            ],
            [
              "Everyone, nobody, one of my friends",
              "he or she",
              "Everyone know*s* him."
            ],
            [
              "My parents, Asha and Rohan, people",
              "they",
              "My parents live in Jaipur."
            ]
          ]
        }
      ],
      not: {
        wrong: "My sister live in Delhi.",
        right: "My sister lives in Delhi."
      },
      try: [
        {
          q: "One of my friends ___ in Dubai.",
          options: [
            "live",
            "lives"
          ],
          answer: 1,
          why: "\"One of my friends\" is one person, so the verb takes -s."
        },
        {
          q: "My parents ___ in Nagpur.",
          options: [
            "live",
            "lives"
          ],
          answer: 0,
          why: "\"My parents\" is \"they\", so there is no -s."
        },
        {
          q: "Everyone ___ her.",
          options: [
            "like",
            "likes"
          ],
          answer: 1,
          why: "\"Everyone\" takes the same form as he and she: likes."
        }
      ]
    },
    {
      name: "How do I spell the -s?",
      say: [
        "Most verbs only add -s. A few need a small change."
      ],
      tables: [
        {
          cols: [
            "The verb",
            "What to do",
            "Examples"
          ],
          rows: [
            [
              "Most verbs",
              "add -s",
              "eat, eat*s*. play, play*s*. buy, buy*s*."
            ],
            [
              "Ends in s, sh, ch, x, z or o",
              "add -es",
              "wash, wash*es*. watch, watch*es*. fix, fix*es*. go, go*es*. do, do*es*."
            ],
            [
              "Ends in a consonant + y",
              "change y to -ies",
              "study, stud*ies*. try, tr*ies*. carry, carr*ies*."
            ],
            [
              "have",
              "has",
              "I have, she *has*."
            ]
          ],
          note: "A consonant is any letter except a, e, i, o and u. In \"play\" and \"buy\" the letter before y is a or u, so they only take -s."
        }
      ],
      not: {
        wrong: "She studys at night.",
        right: "She studies at night."
      },
      try: [
        {
          q: "He ___ TV after dinner.",
          options: [
            "watches",
            "watchs",
            "watch"
          ],
          answer: 0,
          why: "\"Watch\" ends in ch, so it takes -es."
        },
        {
          q: "My son ___ cricket on Sundays.",
          options: [
            "plaies",
            "plays"
          ],
          answer: 1,
          why: "Before the y there is an a, so only add -s."
        },
        {
          q: "The baby ___ at night.",
          options: [
            "cries",
            "crys"
          ],
          answer: 0,
          why: "A consonant + y: cry becomes cries."
        }
      ]
    },
    {
      name: "How do I say no? don't or doesn't",
      say: [
        "Put *don't* or *doesn't* before the verb. The verb after it never has -s, because \"doesn't\" already has it."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Use",
            "Example"
          ],
          rows: [
            [
              "I, you, we, they",
              "*don't*",
              "I *don't* drink coffee."
            ],
            [
              "he, she, it",
              "*doesn't*",
              "He *doesn't* eat meat."
            ]
          ],
          note: "Don't = do not. Doesn't = does not. In speech, use the short forms."
        }
      ],
      not: {
        wrong: "She doesn't likes tea.",
        right: "She doesn't like tea."
      },
      try: [
        {
          q: "My phone ___ here.",
          options: [
            "don't work",
            "doesn't works",
            "doesn't work"
          ],
          answer: 2,
          why: "My phone is \"it\", so use \"doesn't\". After it, the verb has no -s."
        },
        {
          q: "We ___ on Sundays.",
          options: [
            "doesn't work",
            "don't work"
          ],
          answer: 1,
          why: "\"We\" takes \"don't\". \"Doesn't\" is only for he, she and it."
        },
        {
          q: "She ___ my number.",
          options: [
            "doesn't have",
            "doesn't has"
          ],
          answer: 0,
          why: "After \"doesn't\" the verb has no -s, so \"has\" becomes \"have\"."
        }
      ]
    },
    {
      name: "How do I ask a question? do or does",
      say: [
        "Put *Do* or *Does* first, then the person, then the verb. The verb has no -s, because \"does\" already has it."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Use",
            "Question",
            "Short answer"
          ],
          rows: [
            [
              "I, you, we, they",
              "*Do*",
              "*Do* you live near here?",
              "Yes, I *do*. / No, I *don't*."
            ],
            [
              "he, she, it",
              "*Does*",
              "*Does* this bus go to the station?",
              "Yes, it *does*. / No, it *doesn't*."
            ]
          ],
          note: "A bare \"No\" can sound rude. \"No, I don't\" is polite and short."
        }
      ],
      not: {
        wrong: "Does she works on Sundays?",
        right: "Does she work on Sundays?"
      },
      try: [
        {
          q: "___ your brother speak Hindi?",
          options: [
            "Do",
            "Does",
            "Is"
          ],
          answer: 1,
          why: "Your brother is \"he\", and \"speak\" is an action, so use \"Does\"."
        },
        {
          q: "Which question is right?",
          options: [
            "Does he plays cricket?",
            "Does he play cricket?"
          ],
          answer: 1,
          why: "After \"does\" the verb has no -s."
        },
        {
          q: "\"Do your friends know?\" \"Yes, they ___.\"",
          options: [
            "do",
            "does",
            "are"
          ],
          answer: 0,
          why: "A \"do\" question gets a \"do\" answer, and \"they\" takes \"do\", not \"does\"."
        }
      ]
    },
    {
      name: "How do I ask with where, what, when, why and how?",
      say: [
        "Put the question word first. The rest is the same: do or does, then the person, then the verb."
      ],
      tables: [
        {
          cols: [
            "Question word",
            "do or does",
            "Who",
            "Verb"
          ],
          rows: [
            [
              "Where",
              "*do*",
              "you",
              "live?"
            ],
            [
              "What",
              "*do*",
              "you",
              "do?"
            ],
            [
              "What time",
              "*does*",
              "the shop",
              "open?"
            ],
            [
              "When",
              "*do*",
              "we",
              "start?"
            ],
            [
              "How",
              "*does*",
              "this",
              "work?"
            ],
            [
              "How much",
              "*does*",
              "it",
              "cost?"
            ],
            [
              "Why",
              "*doesn't*",
              "it",
              "work?"
            ]
          ],
          note: "\"What do you do?\" asks about your job. The first \"do\" makes the question, and the second \"do\" is the action."
        },
        {
          title: "One exception: asking who or what does the action",
          cols: [
            "Question",
            "Why there is no do or does"
          ],
          rows: [
            [
              "Who *wants* tea?",
              "\"Who\" is the person who wants it. The verb keeps its -s."
            ],
            [
              "Who *knows* the password?",
              "\"Who\" is the person who knows it."
            ],
            [
              "What *happens* next?",
              "\"What\" is the thing that happens."
            ]
          ],
          note: "If someone else does the action, \"do\" comes back: \"Who *do* you live with?\" Here \"you\" do the action."
        }
      ],
      not: {
        wrong: "Where you live?",
        right: "Where do you live?"
      },
      try: [
        {
          q: "Which question is right?",
          options: [
            "What time the train leaves?",
            "What time does the train leaves?",
            "What time does the train leave?"
          ],
          answer: 2,
          why: "The question word, then \"does\", then the train, then the verb with no -s."
        },
        {
          q: "Where ___ your sister work?",
          options: [
            "do",
            "is",
            "does"
          ],
          answer: 2,
          why: "Your sister is \"she\", and \"work\" is a verb: does."
        },
        {
          q: "Who ___ in this house?",
          options: [
            "lives",
            "does live"
          ],
          answer: 0,
          why: "\"Who\" is the person who lives there, so there is no \"does\"."
        }
      ]
    },
    {
      name: "have or has?",
      say: [
        "Say *has* after he, she or it. After do, does, don't and doesn't, it is always *have*."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Say it",
            "Say no",
            "Ask"
          ],
          rows: [
            [
              "I, you, we, they",
              "I *have* a car.",
              "I don't *have* a car.",
              "Do you *have* a car?"
            ],
            [
              "he, she, it",
              "She *has* a car.",
              "She doesn't *have* a car.",
              "Does she *have* a car?"
            ]
          ],
          note: "We also use \"have\" for breakfast, lunch, a bath, a cold, a meeting and a question: \"He has lunch at one.\""
        }
      ],
      tip: "You will also hear \"I've got a car\", \"She's got a car\" and \"Have you got a minute?\" They mean the same as have and has.",
      not: {
        wrong: "Does he has a bike?",
        right: "Does he have a bike?"
      },
      try: [
        {
          q: "She ___ a fever today. She doesn't ___ a cough.",
          options: [
            "has / has",
            "has / have",
            "have / have"
          ],
          answer: 1,
          why: "\"She has\" in a plain sentence. After \"doesn't\", always \"have\"."
        },
        {
          q: "Do you ___ a minute?",
          options: [
            "has",
            "have"
          ],
          answer: 1,
          why: "After \"do\", always \"have\"."
        },
        {
          q: "My phone ___ a good camera.",
          options: [
            "has",
            "have"
          ],
          answer: 0,
          why: "My phone is \"it\", and this is a plain sentence: has."
        }
      ]
    },
    {
      name: "do and does, or am, is and are?",
      say: [
        "Look at the word that comes next. With an action, or a verb like know and agree, use do or does. With how, who or where someone or something is, use am, is or are. With an -ing word too."
      ],
      tables: [
        {
          cols: [
            "What comes next",
            "Use",
            "Question",
            "No"
          ],
          rows: [
            [
              "A verb: work, like, know, agree",
              "do, does",
              "*Do* you agree?",
              "I *don't* agree."
            ],
            [
              "How someone or something is: ready, late, expensive",
              "am, is, are",
              "*Are* you ready?",
              "I'*m not* ready."
            ],
            [
              "Who someone is: a doctor, my boss",
              "am, is, are",
              "*Is* he a doctor?",
              "He *isn't* a doctor."
            ],
            [
              "Where someone or something is: at home, here",
              "am, is, are",
              "*Is* she at home?",
              "She *isn't* at home."
            ],
            [
              "An -ing word: coming, working",
              "am, is, are",
              "*Are* you coming?",
              "I'*m not* coming."
            ]
          ],
          note: "Do not mix them: not \"Are you agree?\" and not \"Do you ready?\""
        }
      ],
      not: {
        wrong: "Are you know him?",
        right: "Do you know him?"
      },
      try: [
        {
          q: "___ you hungry?",
          options: [
            "Do",
            "Are",
            "Does"
          ],
          answer: 1,
          why: "\"Hungry\" says how someone is. It is not a verb, so use \"are\"."
        },
        {
          q: "___ your boss agree?",
          options: [
            "Is",
            "Does"
          ],
          answer: 1,
          why: "\"Agree\" is a verb, so use \"does\"."
        },
        {
          q: "I ___ tired.",
          options: [
            "don't",
            "am not"
          ],
          answer: 1,
          why: "\"Tired\" says how you are, so use \"am not\"."
        }
      ]
    },
    {
      name: "Where do I put always, usually and never?",
      say: [
        "These words go *before* the verb. With am, is and are, they go *after* it."
      ],
      tables: [
        {
          cols: [
            "Word",
            "How often",
            "Example"
          ],
          rows: [
            [
              "always",
              "every time",
              "I *always* lock the door."
            ],
            [
              "usually",
              "most times",
              "She *usually* takes the metro."
            ],
            [
              "often",
              "many times",
              "We *often* eat out."
            ],
            [
              "sometimes",
              "now and then",
              "He *sometimes* works late."
            ],
            [
              "rarely",
              "not often",
              "She *rarely* eats sweets."
            ],
            [
              "never",
              "not at any time",
              "I *never* skip breakfast."
            ]
          ],
          note: "With am, is and are: \"He is *often* late.\" \"I am *never* late.\" With don't and do: \"I don't *usually* cook.\" \"Do you *often* cook?\""
        }
      ],
      tip: "Longer phrases go at the end: \"I walk every day.\" \"We meet twice a week.\" \"She works from home on Fridays.\"",
      not: {
        wrong: "I take usually the metro.",
        right: "I usually take the metro."
      },
      try: [
        {
          q: "Which is the usual order?",
          options: [
            "He is always late.",
            "He always is late.",
            "Always he is late."
          ],
          answer: 0,
          why: "With am, is and are, the word comes after: is always."
        },
        {
          q: "She ___ at nine.",
          options: [
            "usually leaves",
            "leaves usually"
          ],
          answer: 0,
          why: "\"Usually\" goes before the verb \"leaves\". The time, \"at nine\", stays at the end."
        },
        {
          q: "I am ___ late.",
          options: [
            "never",
            "ever"
          ],
          answer: 0,
          why: "\"never\" means \"not at any time\". \"ever\" goes in questions: \"Are you ever late?\""
        }
      ]
    },
    {
      name: "When should I use another tense?",
      say: [
        "Ask yourself: is it usual, or is it only now? If it is happening now, or only for these days, use am, is or are with -ing."
      ],
      tables: [
        {
          title: "Usual, or only now?",
          cols: [
            "Usual: I work",
            "Now, or these days: I am working"
          ],
          rows: [
            [
              "I *work* in Pune.",
              "I'*m working* in Delhi this month."
            ],
            [
              "She *cooks* every day.",
              "She'*s cooking* now. Call her later."
            ],
            [
              "What *do* you *do*? (your job)",
              "What *are* you *doing*? (this minute)"
            ]
          ]
        },
        {
          title: "Finished, until now, or a plan?",
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "Finished, at a past time",
              "I *worked* late yesterday."
            ],
            [
              "From the past until now, with for or since",
              "I *have worked* here since 2021. Or: I *have been working* here since 2021."
            ],
            [
              "A plan you have already fixed",
              "I'*m meeting* Asha tomorrow."
            ]
          ]
        }
      ],
      tip: "Some verbs do not name an action, so they take no -ing, even for right now: know, understand, like, love, want, need and agree. The same goes for \"have\" for what is yours, and \"think\" for an opinion. Say \"I need help\", not \"I am needing help\".",
      not: {
        wrong: "I am working here since 2021.",
        right: "I have worked here since 2021."
      },
      to: [
        "doing",
        "past",
        "have-done",
        "have-been-doing"
      ],
      try: [
        {
          q: "\"Where is Asha?\" \"She ___ to a client.\"",
          options: [
            "talks",
            "is talking"
          ],
          answer: 1,
          why: "It is happening now, so use \"is\" with -ing."
        },
        {
          q: "I ___ help with this form right now.",
          options: [
            "am needing",
            "need"
          ],
          answer: 1,
          why: "\"Need\" does not name an action, so it takes no -ing, even for right now."
        },
        {
          q: "We ___ in this house for ten years, and we still love it.",
          options: [
            "live",
            "have lived"
          ],
          answer: 1,
          why: "\"For ten years\" starts in the past and reaches now: have lived. \"Have been living\" is right too."
        }
      ]
    }
  ],
  daily: [
    {
      name: "About you",
      ex: [
        "I live with my parents.",
        "I have two brothers.",
        "I don't eat meat.",
        "I speak three languages."
      ]
    },
    {
      name: "Your day",
      ex: [
        "I get up at seven.",
        "My wife works from home.",
        "We have dinner at nine.",
        "I don't watch much TV."
      ]
    },
    {
      name: "Out and about",
      ex: [
        "How much does this cost?",
        "Does this bus stop at the hospital?",
        "Do you have a smaller size?",
        "What time does the bank close?"
      ]
    },
    {
      name: "At work",
      ex: [
        "I have a question.",
        "It doesn't work on my phone.",
        "Who has the password?",
        "Rohan doesn't have access."
      ]
    }
  ],
  talk: {
    title: "A short talk: two neighbours meet",
    lines: [
      [
        "Ravi",
        "Hi. *Do* you *live* on this floor?"
      ],
      [
        "Meera",
        "Yes, I *do*. I *live* in 302. What *do* you *do*?"
      ],
      [
        "Ravi",
        "I *work* for a bank. My wife *teaches* maths."
      ],
      [
        "Meera",
        "Nice. *Does* she *work* near here?"
      ],
      [
        "Ravi",
        "No, she *doesn't*. Her school is far, so she *leaves* at seven."
      ],
      [
        "Meera",
        "How *does* she *get* there?"
      ],
      [
        "Ravi",
        "She usually *takes* the metro. *Do* you *have* a car?"
      ],
      [
        "Meera",
        "No, I *don't*. I never *drive* in this traffic!"
      ]
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      ask: "question word",
      who: "who",
      small: "do, does",
      neg: "not",
      verb: "action",
      what: "the rest"
    },
    frames: [
      {
        tab: "I",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "drink"
          ],
          [
            "what",
            "tea"
          ]
        ],
        end: ".",
        say: "I drink tea.",
        note: "A habit: the plain verb, with nothing before it."
      },
      {
        tab: "She",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "verb",
            "drinks"
          ],
          [
            "what",
            "tea"
          ]
        ],
        end: ".",
        say: "She drinks tea.",
        note: "After he, she, it, or one person or thing, the verb gets -s. Many leave it out: \"She drink tea\"."
      },
      {
        tab: "Say no",
        blocks: [
          [
            "who",
            "she"
          ],
          [
            "small",
            "does"
          ],
          [
            "neg",
            "not"
          ],
          [
            "verb",
            "drink"
          ],
          [
            "what",
            "tea"
          ]
        ],
        end: ".",
        say: "She doesn't drink tea.",
        note: "\"does\" and \"not\" come in before the verb. \"does\" has taken the -s, so the verb is plain. Not \"doesn't drinks\"."
      },
      {
        tab: "Ask it",
        blocks: [
          [
            "small",
            "does"
          ],
          [
            "who",
            "she"
          ],
          [
            "verb",
            "drink"
          ],
          [
            "what",
            "tea"
          ]
        ],
        end: "?",
        say: "Does she drink tea?",
        note: "\"not\" goes out and \"does\" moves to the front. The -s is still on \"does\": not \"Does she drinks\"."
      },
      {
        tab: "What...?",
        blocks: [
          [
            "ask",
            "what"
          ],
          [
            "small",
            "does"
          ],
          [
            "who",
            "she"
          ],
          [
            "verb",
            "drink"
          ]
        ],
        end: "?",
        say: "What does she drink?",
        note: "The question word goes first, and \"does\" stays after it. Many leave \"does\" out: \"What she drinks?\""
      }
    ]
  },
  uses: [
    "Habits and routines",
    "Facts",
    "What you think, know, need or have",
    "Timetables: trains, shops, classes",
    "The future after when, if, until"
  ],
  form: [
    [
      "I, you, we, they",
      "the plain verb",
      "I walk to the market."
    ],
    [
      "he, she, it, one person or thing",
      "verb + s",
      "My sister lives in Delhi."
    ],
    [
      "after s, sh, ch, x, z and o",
      "verb + es",
      "washes, watches, goes, does"
    ],
    [
      "a consonant + y",
      "y becomes ies",
      "try, tries; reply, replies. But: play, plays."
    ],
    [
      "have",
      "has",
      "My brother has two children. (British speech also: he's got)"
    ],
    [
      "not",
      "don't / doesn't + plain verb",
      "I don't eat meat. The fan doesn't work."
    ],
    [
      "question",
      "do / does + person + verb",
      "Do you like mangoes? Does this bus go to the station?"
    ],
    [
      "question word",
      "where, when, why, how + do / does",
      "Where does your sister live?"
    ],
    [
      "asking who or what does it",
      "no do or does; the verb keeps its -s",
      "Who knows the way?"
    ],
    [
      "short answer",
      "Yes / No + person + do, does, don't, doesn't",
      "\"Does she cook?\" \"Yes, she does.\""
    ],
    [
      "always, never",
      "before the verb, after am / is / are",
      "She always calls on Sunday. She is always on time."
    ],
    [
      "usually, sometimes, often",
      "there too, or at the start or the end",
      "Sometimes I cook. I cook sometimes."
    ],
    [
      "every day, twice a week",
      "at the end, or at the start",
      "We visit my parents twice a month."
    ]
  ],
  rules: [
    {
      r: "Usually, normally, sometimes and often can also start a sentence, or end it. Always and never do not start an ordinary statement. Longer phrases such as \"every day\" go at the end or the start.",
      ex: [
        "Sometimes I work late.",
        "Usually we release on Thursday.",
        "I push my code every day.",
        "Twice a week we meet the client."
      ],
      not: "I every day push my code.",
      more: true
    },
    {
      r: "After \"don't\" or \"doesn't\" comes \"always\". \"usually\" and \"often\" go before it or after it, and \"sometimes\" goes before it.",
      ex: [
        "It doesn't always fail.",
        "I don't usually work on Sundays.",
        "It sometimes doesn't start."
      ],
      more: true
    },
    {
      r: "With \"who\" at the start, look for the person who does the action. If it is someone else, \"do\" comes back.",
      ex: [
        "Who reports to you? (who does the action)",
        "Who do you report to? (you do the action)"
      ],
      more: true
    },
    {
      r: "A team, a company or a department is one unit: \"the team has\" is always right. British speakers also say \"the team have\". At work, \"the data shows\" is normal; \"the data show\" is formal, scientific style.",
      ex: [
        "Our team has a new lead.",
        "The company pays on the last working day.",
        "The data shows a drop in sign-ups."
      ],
      more: true
    },
    {
      r: "Use it to give steps, or to explain how something works: in a demo, a walkthrough or a document.",
      ex: [
        "You click Deploy, and it opens the log.",
        "First the user logs in. Then the app loads the dashboard."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "A state, or an action? think, see, have",
      cols: [
        "A state: this form",
        "An action: -ing is right"
      ],
      rows: [
        [
          "I think we should wait.",
          "I'm thinking about the design.",
          "My opinion. My mind at work on something."
        ],
        [
          "I see what you mean.",
          "I'm seeing the client at four.",
          "\"See\" as understand. \"See\" as meet."
        ],
        [
          "I have a question.",
          "I'm having lunch.",
          "What is mine. An activity."
        ],
        [
          "I have access to the repo.",
          "I'm having trouble with the VPN.",
          "\"Having trouble\" and \"having problems\" are activities too."
        ]
      ],
      tip: "Test: are you in the middle of doing it? Lunch or a meeting, yes: -ing. An opinion, or a thing you own, no: this form. In casual talk you will hear \"I'm thinking we could try X\" for an idea that is still forming."
    }
  ],
  say: [
    {
      r: "After p, t, k and f sounds, the -s is a quiet \"s\". It adds no beat: \"works\" is one beat.",
      ex: [
        "She works late. (WURKS)",
        "He tests it and ships it.",
        "It stops and starts."
      ]
    },
    {
      r: "After most other sounds it buzzes like \"z\". Still no extra beat.",
      ex: [
        "He plays cricket on Sundays. (PLAYZ)",
        "She runs the stand-up. (RUNZ)",
        "It sends an alert and saves the log."
      ]
    },
    {
      r: "After s, z, sh, ch, x and j sounds, the ending is one more beat: \"iz\".",
      ex: [
        "He fixes it and pushes it. (FIK-siz, PUSH-iz)",
        "She manages the releases. (MAN-i-jiz)",
        "It crashes when the user closes the tab."
      ]
    },
    {
      r: "Never swallow the ending. \"She work late\" is the first slip a listener hears. Slow down for the hard ones: tests, asks, costs.",
      ex: [
        "He asks good questions.",
        "It costs six dollars a month.",
        "She tests every build."
      ]
    },
    {
      r: "Three forms change their vowel: \"does\" is \"DUZ\", \"says\" is \"SEZ\", and \"doesn't\" is \"DUZ-uhnt\".",
      ex: [
        "She says it works. (SEZ)",
        "Does he know? (DUZ)",
        "It doesn't matter."
      ]
    },
    {
      r: "In a question, \"do\" and \"does\" are quick and weak, and the main verb is strong. In a short answer they are strong.",
      ex: [
        "Do you USE it?",
        "Where does she SIT?",
        "\"Does it work?\" \"Yes, it DOES.\""
      ]
    }
  ],
  traps: [
    {
      wrong: "My sister work in a bank.",
      right: "My sister works in a bank.",
      note: "After he, she, it or one person, add -s. This is the most common slip, so fix it first. (Step 2)"
    },
    {
      wrong: "He don't eat meat.",
      right: "He doesn't eat meat.",
      note: "After he, she and it, use \"doesn't\". (Step 4)"
    },
    {
      wrong: "Does she works on Saturdays?",
      right: "Does she work on Saturdays?",
      note: "\"does\" already has the -s, so the verb has none. (Step 5)"
    },
    {
      wrong: "Why you come late every day?",
      right: "Why do you come late every day?",
      note: "A question needs \"do\" or \"does\", also after why, where and when. (Step 6)"
    },
    {
      wrong: "I am having a doubt.",
      right: "I have a question.",
      note: "What is yours takes \"have\". \"Having\" is for an activity: having lunch. Outside India, a \"doubt\" means you think something may be wrong, so say \"question\". (Step 10)",
      habit: true
    },
    {
      wrong: "I am thinking it is too expensive.",
      right: "I think it is too expensive.",
      note: "For your opinion, say \"I think\". \"I'm thinking about it\" means you have not decided yet. (Step 10)",
      habit: true
    },
    {
      wrong: "I will call you when I will reach the station.",
      right: "I will call you when I reach the station.",
      note: "When you give the time or the condition with when, if or as soon as, use this tense. \"will\" comes only once, in the other half. (Step 1)"
    },
    {
      wrong: "I live here since 2021.",
      right: "I have lived here since 2021.",
      note: "From the past until now, with \"since\" or \"for\", say \"have lived\" or \"have been living\". (Step 10)"
    },
    {
      wrong: "Are you agree?",
      right: "Do you agree?",
      note: "\"Agree\" is a verb, so use \"do\", not \"are\". (Step 8)"
    },
    {
      wrong: "Does your brother has a car?",
      right: "Does your brother have a car?",
      note: "After \"does\", always \"have\". (Step 7)"
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "My mother ___ tea every morning.",
      options: [
        "make",
        "makes",
        "is making"
      ],
      answer: 1,
      why: "\"My mother\" is \"she\", and \"every morning\" is a habit: makes."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "My brother ___ lunch at one every day. (have)",
      answers: [
        "has"
      ],
      why: "\"My brother\" is \"he\". After he, \"have\" becomes \"has\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "She don't eat meat.",
      answers: [
        "She doesn't eat meat."
      ],
      why: "After she, use \"doesn't\"."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "does",
        "the",
        "doctor",
        "come",
        "on",
        "Sundays"
      ],
      end: "?",
      answers: [
        "Does the doctor come on Sundays?"
      ],
      also: [
        "On Sundays does the doctor come?"
      ],
      why: "\"Does\" first, then the person, then the verb with no -s."
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "My",
        "father",
        "skips",
        "a",
        "meal."
      ],
      gap: 2,
      word: "never",
      why: "\"never\" goes right before the verb: never skips."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "Which one is right?",
      options: [
        "I am knowing him well.",
        "I know him well."
      ],
      answer: 1,
      why: "\"Know\" does not name an action, so it takes no -ing."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "My phone crash every time I open the camera.",
      answers: [
        "My phone crashes every time I open the camera.",
        "My phone is crashing every time I open the camera."
      ],
      why: "\"My phone\" is \"it\", so the verb takes -s. \"Crash\" ends in sh, so add -es: crashes."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "Does your sister ___ a car? (have)",
      answers: [
        "have"
      ],
      why: "After \"does\", always \"have\", never \"has\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Why you get up so late?",
      answers: [
        "Why do you get up so late?",
        "Why did you get up so late?",
        "Why are you getting up so late?"
      ],
      why: "After \"why\", a question still needs \"do\" before \"you\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "he",
        "doesn't",
        "always",
        "answer",
        "his",
        "phone"
      ],
      answers: [
        "He doesn't always answer his phone."
      ],
      why: "\"doesn't\" comes first, then \"always\", then the verb with no -s."
    },
    {
      t: "choose",
      stage: 3,
      step: 10,
      q: "My wife usually ___ dinner, but this week I ___.",
      options: [
        "cooks / am cooking",
        "is cooking / cook",
        "cook / am cooking",
        "is cooking / am cooking"
      ],
      answer: 0,
      why: "What is usual: she cooks. What is only for this week: I am cooking."
    },
    {
      t: "fix",
      stage: 3,
      wrong: "She is not understanding why the test fail.",
      answers: [
        "She doesn't understand why the test fails.",
        "She doesn't understand why the test is failing.",
        "She doesn't understand why the tests fail.",
        "She doesn't understand why the tests are failing.",
        "She doesn't understand why the test failed.",
        "She doesn't understand why the test has failed.",
        "She can't understand why the test fails.",
        "She can't understand why the test is failing.",
        "She can't understand why the test failed.",
        "She can't understand why the test has failed.",
        "She can't understand why the tests fail.",
        "She can't understand why the tests are failing.",
        "She didn't understand why the test failed."
      ],
      why: "\"understand\" names a state, so it takes no -ing and \"not\" needs \"doesn't\". \"the test\" is \"it\", so: fails.",
      step: 10
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"My uncle works in Dubai.\" Is he at work at this moment?",
      options: [
        "Yes, he is at his desk right now.",
        "We cannot tell: it says where his job is.",
        "No, he has already gone home today."
      ],
      answer: 1,
      why: "This tense tells you what is generally true. It says nothing about this moment."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"The train leaves this Friday at six.\" What does this tell you?",
      options: [
        "It leaves every Friday at six.",
        "It leaves once, at a fixed time.",
        "It is leaving at this moment."
      ],
      answer: 1,
      why: "\"This Friday\" is one day in the future. A timetable uses this tense, even for the future."
    },
    {
      t: "match",
      stage: 1,
      left: [
        "I work from home.",
        "I'm working from home.",
        "The demo starts at four.",
        "You click Save, and it closes."
      ],
      right: [
        "my normal arrangement",
        "only today, or these days",
        "a fixed time on a schedule",
        "the steps of how it works"
      ],
      why: "The plain form covers what is usual, what a schedule says and how things work. Only \"today, or these days\" needs am + -ing."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "At a wedding, someone asks: \"What do you do?\" What do they want to know?",
      options: [
        "What my job is.",
        "What I am busy with now.",
        "Why I came here."
      ],
      answer: 0,
      why: "\"What do you do?\" asks about your job. \"What are you doing?\" asks about this moment."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Who does want tea?",
      answers: [
        "Who wants tea?"
      ],
      why: "\"Who\" is the person who wants it, so there is no \"does\", and the verb keeps its -s."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "People ___ that one of the lifts ___ working every week.",
      options: [
        "say / stops",
        "says / stops",
        "say / stop",
        "says / stop"
      ],
      answer: 0,
      why: "\"People\" is \"they\": say. \"One of the lifts\" is one lift, so it is \"it\": stops."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Give the short answer. \"Does this bus go to the airport?\" \"Yes, it ___.\"",
      answers: [
        "does"
      ],
      why: "A \"does\" question gets a \"does\" answer: \"Yes, it does.\""
    },
    {
      t: "choose",
      stage: 2,
      q: "Three of these are natural. Which one is not?",
      options: [
        "Sometimes I work late.",
        "I sometimes work late.",
        "I work sometimes late.",
        "I work late sometimes."
      ],
      answer: 2,
      why: "\"sometimes\" can go at the start, before the verb or at the end. It cannot stand between \"work\" and \"late\"."
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "The",
        "bank",
        "is",
        "closed",
        "on",
        "Sundays."
      ],
      gap: 3,
      word: "always",
      why: "With am, is and are, the word comes after: is always closed."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I am thinking the shop is closed today.",
      answers: [
        "I think the shop is closed today.",
        "I think that the shop is closed today."
      ],
      why: "\"I think\" gives your opinion, with no -ing. \"I am thinking about it\" means you have not decided yet."
    },
    {
      t: "match",
      stage: 2,
      left: [
        "works, tests, stops",
        "plays, runs, sends",
        "fixes, pushes, changes"
      ],
      right: [
        "a quiet \"s\"",
        "a buzzing \"z\"",
        "one more beat: \"iz\""
      ],
      why: "After p, t, k and f the ending is \"s\". After s, z, sh, ch, x and j it is \"iz\", one more beat. After other sounds it is \"z\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 1,
      wrong: "I will call you as soon as the train will arrive.",
      answers: [
        "I will call you as soon as the train arrives.",
        "I will call you as soon as the train has arrived.",
        "As soon as the train arrives, I will call you.",
        "As soon as the train has arrived, I will call you."
      ],
      why: "After \"as soon as\", use this tense: arrives. \"will\" comes only once, in the other half."
    },
    {
      t: "dictate",
      stage: 3,
      step: 1,
      say: "The bank opens at ten on Saturdays.",
      why: "What is usual takes this tense. Listen for the \"z\" sound at the end of \"opens\"."
    },
    {
      t: "dictate",
      stage: 3,
      step: 3,
      say: "She washes the rice, cooks it and calls everyone.",
      why: "Three endings to hear: \"washes\" has one more beat, \"iz\". \"Cooks\" ends in \"s\", and \"calls\" ends in \"z\"."
    },
    {
      t: "say",
      stage: 3,
      step: 2,
      text: "My father reads the paper, my mother waters the plants, and my sister watches TV."
    },
    {
      t: "build",
      stage: 3,
      start: "Kavita owns the release.",
      steps: [
        {
          add: "usually",
          answers: [
            "Kavita usually owns the release.",
            "Usually Kavita owns the release.",
            "Kavita owns the release usually."
          ],
          bad: [
            "Kavita owns usually the release.",
            "Kavita usually own the release."
          ]
        },
        {
          add: "doesn't",
          answers: [
            "Kavita doesn't usually own the release.",
            "Kavita usually doesn't own the release.",
            "Usually Kavita doesn't own the release.",
            "Kavita doesn't own the release usually."
          ],
          bad: [
            "Kavita doesn't usually owns the release.",
            "Kavita usually doesn't owns the release.",
            "Kavita don't usually own the release."
          ]
        },
        {
          add: "why",
          answers: [
            "Why doesn't Kavita usually own the release?",
            "Why does Kavita not usually own the release?",
            "Why does Kavita usually not own the release?",
            "Why doesn't Kavita own the release usually?",
            "Why does Kavita not own the release usually?"
          ],
          bad: [
            "Why Kavita doesn't usually own the release?",
            "Why doesn't Kavita usually owns the release?"
          ]
        }
      ],
      why: "Each word has its place. \"usually\" goes before the verb, \"doesn't\" takes the -s away, and in a question \"doesn't\" moves before the person."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "To a new teammate who asks: \"How does your team release?\"",
      plain: "We are releasing every Thursday and Asha is checking the build always.",
      answers: [
        "We release every Thursday, and Asha always checks the build.",
        "We release every Thursday. Asha always checks the build first.",
        "We release on Thursdays, and Asha always checks the build."
      ],
      need: [
        {
          label: "The habit in the plain form: \"we release\"",
          any: [
            "we release",
            "we usually release",
            "we always release",
            "we normally release",
            "team releases",
            "release goes out",
            "releases go out"
          ]
        },
        {
          label: "A verb with its -s for what Asha does: \"checks\"",
          any: [
            "checks",
            "tests",
            "reviews",
            "approves",
            "verifies",
            "signs off"
          ]
        }
      ],
      avoid: [
        {
          label: "A habit takes no -ing: not \"are releasing every\", not \"is checking\"",
          any: [
            "are releasing every",
            "releasing every thursday",
            "is checking the build",
            "is always checking"
          ]
        },
        {
          label: "\"always\" goes before the verb, not at the end",
          any: [
            "checks the build always",
            "check the build always",
            "checking the build always",
            "checks it always"
          ]
        }
      ],
      bad: [
        "We are releasing every Thursday and Asha always checks the build.",
        "We release every Thursday and Asha checks the build always."
      ],
      why: "A routine takes the plain form: we release, Asha checks. In -ing it sounds like a short-term change. \"always\" goes before the verb.",
      step: 9
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "In a demo, to a client. Explain what happens when the user clicks Deploy.",
      plain: "Once you will click on Deploy, the log will get opened.",
      answers: [
        "When you click Deploy, the log opens.",
        "You click Deploy, and it opens the log.",
        "Once you click Deploy, the log opens.",
        "When you click Deploy, it opens the log."
      ],
      need: [
        {
          label: "\"click\" in the plain form",
          any: [
            "click deploy",
            "click on deploy",
            "clicks deploy",
            "clicks on deploy",
            "click the deploy button",
            "clicks the deploy button"
          ]
        },
        {
          label: "What the system does next: \"the log opens\"",
          any: [
            "opens",
            "will open",
            "appears",
            "will appear",
            "comes up",
            "loads",
            "shows",
            "is shown"
          ]
        }
      ],
      avoid: [
        {
          label: "No \"will\" after when or once",
          any: [
            "you will click",
            "i will click",
            "we will click",
            "user will click"
          ]
        },
        {
          label: "\"opens\", not \"gets opened\"",
          any: [
            "get opened",
            "gets opened",
            "will get open",
            "is getting opened"
          ]
        }
      ],
      bad: [
        "Once you will click on Deploy, the log opens.",
        "When you click Deploy, the log will get opened."
      ],
      why: "Steps in a demo take the plain form: you click, it opens. After \"when\" or \"once\" there is no \"will\", and \"opens\" is simpler than \"gets opened\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "___ you agree with me?",
      options: [
        "Are",
        "Do",
        "Does"
      ],
      answer: 1,
      why: "\"Agree\" is a verb, so use \"do\": Do you agree?"
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "___ your parents at home?",
      options: [
        "Do",
        "Is",
        "Are"
      ],
      answer: 2,
      why: "\"At home\" says where they are. There is no other verb, so use \"are\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Are you know my brother?",
      answers: [
        "Do you know my brother?",
        "Did you know my brother?"
      ],
      why: "\"Know\" is a verb, so the question starts with \"do\", not \"are\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "He is not agree with the price.",
      answers: [
        "He doesn't agree with the price.",
        "He didn't agree with the price."
      ],
      why: "\"Agree\" is a verb, so say no with \"doesn't\", not \"is not\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "My daughter ___ for two hours every evening. (study)",
      answers: [
        "studies"
      ],
      why: "A consonant + y: change the y to -ies."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "He ___ an umbrella everywhere. (carry)",
      answers: [
        "carries"
      ],
      why: "A consonant + y: carry becomes carries."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "She ___ to the gym every morning. (go)",
      answers: [
        "goes"
      ],
      why: "\"Go\" ends in o, so it takes -es: goes."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "how",
        "much",
        "does",
        "this",
        "shirt",
        "cost"
      ],
      end: "?",
      answers: [
        "How much does this shirt cost?"
      ],
      why: "The question word first, then \"does\", then the thing, then the verb with no -s."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "\"Do you live alone?\" \"No, I ___.\"",
      answers: [
        "don't",
        "do not"
      ],
      why: "A \"do\" question gets a \"do\" answer: \"No, I don't.\""
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My parents doesn't like spicy food.",
      answers: [
        "My parents don't like spicy food."
      ],
      why: "\"My parents\" is \"they\", so use \"don't\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "What time the shop closes today?",
      answers: [
        "What time does the shop close today?",
        "When does the shop close today?",
        "What time is the shop closing today?",
        "When is the shop closing today?",
        "What time will the shop close today?",
        "When will the shop close today?"
      ],
      why: "After the question word comes \"does\", and then the verb loses its -s: does the shop close."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "My wife don't has time on weekdays.",
      answers: [
        "My wife doesn't have time on weekdays.",
        "My wife doesn't have any time on weekdays.",
        "My wife hasn't got time on weekdays.",
        "My wife has no time on weekdays."
      ],
      why: "\"My wife\" is \"she\": doesn't. After \"doesn't\", always \"have\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "Ravi says: \"I don't eat fish.\" What does he mean?",
      options: [
        "He is not eating fish at this moment.",
        "He did not eat fish today.",
        "He does not eat it at any time."
      ],
      answer: 2,
      why: "\"I don't eat fish\" is about his habit in general, not about today."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My son like mangoes.",
      answers: [
        "My son likes mangoes.",
        "My sons like mangoes.",
        "My son liked mangoes."
      ],
      why: "\"My son\" is \"he\", so the verb takes -s: likes."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "My sister can drives a car.",
      answers: [
        "My sister can drive a car.",
        "My sister drives a car."
      ],
      why: "After \"can\" the verb has no -s, also with he, she and it: can drive."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "who",
        "do",
        "you",
        "live",
        "with"
      ],
      end: "?",
      answers: [
        "Who do you live with?"
      ],
      why: "\"You\" do the action here, not \"who\", so the question needs \"do\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 10,
      wrong: "I know her since 2019.",
      answers: [
        "I have known her since 2019.",
        "Since 2019 I have known her."
      ],
      why: "\"Since 2019\" runs from the past until now: have known. \"Know\" takes no -ing here either."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write six sentences about a normal week in your home. Say who does what, when things happen, and one thing your family never does.",
      min: 6,
      checklist: [
        "Every verb after he, she or one name has its -s: my wife works, my son plays",
        "One sentence with \"don't\" or \"doesn't\"",
        "One word such as always, usually or never, in the right place"
      ],
      model: "There are four of us at home. My wife teaches at a school, and I work from home on most days. My son plays cricket in the evening, and my daughter studies in her room. We usually have dinner at nine. My father doesn't like the TV on at dinner, so we talk. On Sundays we visit my sister, and she always makes too much food. We never eat out on weekdays."
    },
    {
      kind: "speak",
      ask: "Describe a typical working day in 30 seconds: when you start, what you do first, who you work with, and when you finish. Say every -s ending.",
      secs: 30,
      checklist: [
        "I used this tense for every habit, with no -ing",
        "I said the -s on verbs after he, she and one name",
        "I used two words such as usually and never"
      ],
      model: "I usually start at nine thirty. First I check my email and the overnight alerts. Our stand-up starts at ten, and it takes about fifteen minutes. After that I write code until lunch. My lead reviews my pull requests in the afternoon, and she always gives clear comments. Sometimes I join a client call at four. I normally finish at about six thirty, and I never take my laptop home on Fridays."
    }
  ],
  probe: [
    7,
    9,
    12
  ],
  see: [
    "t:doing",
    "t:agree",
    "t:ask",
    "t:not",
    "t:time-clauses",
    "t:imperative",
    "l:state-verbs",
    "l:endings-s-ed",
    "u:sn-ending-s",
    "u:sp-demo"
  ],
  advPractice: [
    10,
    15,
    20,
    23,
    28,
    30
  ]
};
