// Grammar topic "in-on-at". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
// Every pairing of the first and second choice, for a fix item with two independent corrections.
const pairs = (a, b, f) => a.flatMap(x => b.map(y => f(x, y)));

module.exports = {
  v: 2,
  id: "in-on-at",
  name: "Prepositions of time",
  title: "at 9:30, on Monday, in March, by Friday",
  level: "core",
  hook: "At a clock time, on a day, in a month or a year. Nothing before next, last, this or every. By is the last moment; until means it goes on.",
  use: "To say when something happens, how long it goes on, and the last moment for it.",
  glance: {
    cols: [
      "You mean",
      "Use",
      "Example"
    ],
    rows: [
      [
        "A clock time",
        "at",
        "*at* 9:30"
      ],
      [
        "A day or a date",
        "on",
        "*on* Monday, *on* 5 March"
      ],
      [
        "A month, a year, a season",
        "in",
        "*in* March, *in* 2024"
      ],
      [
        "next, last, this, every",
        "nothing",
        "next Monday, every day"
      ],
      [
        "The last moment",
        "by",
        "Pay *by* Friday."
      ],
      [
        "It goes on up to then",
        "until",
        "I'm away *until* Friday."
      ],
      [
        "From now, or back from now",
        "in, ago",
        "*in* two days, two days *ago*"
      ],
      [
        "How long",
        "for",
        "*for* two years"
      ],
      [
        "From when, up to now",
        "since",
        "*since* 2022"
      ]
    ]
  },
  steps: [
    {
      name: "Do I say at, on or in?",
      say: [
        "Think of the size of the time. A clock time is a point: *at*. A day or a date: *on*. Anything longer than a day, such as a month or a year: *in*."
      ],
      tables: [
        {
          cols: [
            "What it is",
            "Use",
            "Examples"
          ],
          rows: [
            [
              "A clock time",
              "*at*",
              "*at* 7:30, *at* noon, *at* midnight"
            ],
            [
              "A meal time",
              "*at*",
              "*at* lunchtime, *at* breakfast"
            ],
            [
              "A day",
              "*on*",
              "*on* Monday, *on* my birthday"
            ],
            [
              "A date",
              "*on*",
              "*on* 5 March, *on* the tenth"
            ],
            [
              "A month or a season",
              "*in*",
              "*in* July, *in* summer"
            ],
            [
              "A year or longer",
              "*in*",
              "*in* 2019, *in* the nineties"
            ]
          ],
          note: "With two of them together, each keeps its own word: \"The film starts at six on Saturday.\""
        }
      ],
      not: {
        wrong: "My exam is in Friday.",
        right: "My exam is on Friday."
      },
      try: [
        {
          q: "The bank opens ___ ten.",
          options: [
            "on",
            "at",
            "in"
          ],
          answer: 1,
          why: "Ten is a clock time, so it takes \"at\"."
        },
        {
          q: "Our wedding anniversary is ___ 12 June.",
          options: [
            "on",
            "in",
            "at"
          ],
          answer: 0,
          why: "A date is one day, so it takes \"on\"."
        },
        {
          q: "It gets very hot here ___ May.",
          options: [
            "at",
            "on",
            "in"
          ],
          answer: 2,
          why: "A month is longer than a day, so it takes \"in\"."
        }
      ]
    },
    {
      name: "What about morning, night and weekends?",
      say: [
        "Say *in the* morning, *in the* afternoon and *in the* evening, but *at* night. When you name the day, change to *on*: on Monday morning, on Friday night."
      ],
      tables: [
        {
          cols: [
            "Part of the day alone",
            "With the day"
          ],
          rows: [
            [
              "*in the* morning",
              "*on* Monday morning"
            ],
            [
              "*in the* afternoon",
              "*on* Tuesday afternoon"
            ],
            [
              "*in the* evening",
              "*on* Sunday evening"
            ],
            [
              "*at* night",
              "*on* Friday night"
            ]
          ]
        },
        {
          title: "Weekends and festivals",
          cols: [
            "Say",
            "Note"
          ],
          rows: [
            [
              "*at* the weekend",
              "British"
            ],
            [
              "*on* the weekend",
              "American"
            ],
            [
              "*at* Diwali, *at* Eid",
              "the days around the festival"
            ],
            [
              "*on* Diwali, *on* Holi",
              "that one day"
            ]
          ]
        }
      ],
      not: {
        wrong: "The dentist can see you in Tuesday morning.",
        right: "The dentist can see you on Tuesday morning."
      },
      try: [
        {
          q: "The dogs here bark ___ night.",
          options: [
            "at",
            "in",
            "on"
          ],
          answer: 0,
          why: "Morning, afternoon and evening take \"in the\", but night takes \"at\"."
        },
        {
          q: "We are going to a concert ___ Saturday evening.",
          options: [
            "in",
            "on",
            "at"
          ],
          answer: 1,
          why: "You named the day, so \"on\" wins: on Saturday evening."
        },
        {
          q: "I drink warm water ___.",
          options: [
            "at the morning",
            "on morning",
            "in the morning"
          ],
          answer: 2,
          why: "A part of the day with no day named: in the morning."
        }
      ]
    },
    {
      name: "When do I use no word at all?",
      say: [
        "Use no at, on or in before *next*, *last*, *this* and *every*. Use none before today, tomorrow and yesterday."
      ],
      tables: [
        {
          title: "Nothing before these",
          cols: [
            "Say",
            "Not"
          ],
          rows: [
            [
              "See you *next* Sunday.",
              "on next Sunday"
            ],
            [
              "We met *last* week.",
              "in last week"
            ],
            [
              "I walk *every* morning.",
              "in every morning"
            ],
            [
              "She called *yesterday*.",
              "on yesterday"
            ]
          ]
        },
        {
          title: "The parts of today and the days beside it",
          cols: [
            "Day",
            "Say"
          ],
          rows: [
            [
              "Today",
              "*this* morning, *this* afternoon, *this* evening, *tonight*"
            ],
            [
              "Yesterday",
              "yesterday morning, yesterday evening, *last night*"
            ],
            [
              "Tomorrow",
              "tomorrow morning, tomorrow evening, tomorrow night"
            ]
          ],
          note: "Say \"last night\", not \"yesterday night\"."
        }
      ],
      not: {
        wrong: "I had a headache today morning.",
        right: "I had a headache this morning."
      },
      try: [
        {
          q: "We are moving house ___.",
          options: [
            "on next month",
            "in next month",
            "next month"
          ],
          answer: 2,
          why: "\"Next\" needs no other word before it."
        },
        {
          q: "It rained a lot ___.",
          options: [
            "last night",
            "in last night"
          ],
          answer: 0,
          why: "The night between yesterday and today is \"last night\"."
        },
        {
          q: "The cleaner comes ___.",
          options: [
            "on every Monday",
            "every Monday"
          ],
          answer: 1,
          why: "\"Every\" takes nothing before it. Without \"every\", say \"on Mondays\"."
        }
      ]
    },
    {
      name: "How do I say a time and a date?",
      say: [
        "For a clock time, say the numbers: *ten thirty*. Or use *past* and *to*. For a date, say *the fifth of March*, even when you write 5 March."
      ],
      tables: [
        {
          title: "The time",
          cols: [
            "You see",
            "You can say"
          ],
          rows: [
            [
              "7:00",
              "seven, or seven *o'clock*"
            ],
            [
              "7:15",
              "seven fifteen, or *quarter past* seven"
            ],
            [
              "7:30",
              "seven thirty, or *half past* seven"
            ],
            [
              "7:45",
              "seven forty-five, or *quarter to* eight"
            ]
          ],
          note: "O'clock is only for the full hour. Never say \"seven thirty o'clock\"."
        },
        {
          title: "The date and the year",
          cols: [
            "You see",
            "You can say"
          ],
          rows: [
            [
              "5 March",
              "*the* fifth *of* March (British)"
            ],
            [
              "March 5",
              "March fifth (American)"
            ],
            [
              "1998",
              "nineteen ninety-eight"
            ],
            [
              "2026",
              "twenty twenty-six"
            ]
          ]
        }
      ],
      not: {
        wrong: "The doctor comes at five thirty o'clock.",
        right: "The doctor comes at five thirty."
      },
      try: [
        {
          q: "How do you say 8:45?",
          options: [
            "quarter past eight",
            "quarter to nine",
            "quarter to eight"
          ],
          answer: 1,
          why: "Fifteen minutes are left before nine, so it is quarter to nine."
        },
        {
          q: "\"My birthday is on ___.\"",
          options: [
            "twenty-first June",
            "the twenty-first of June"
          ],
          answer: 1,
          why: "In speech, the date takes \"the\" and \"of\": the twenty-first of June."
        },
        {
          q: "The train is at ___.",
          options: [
            "six o'clock",
            "six twenty o'clock"
          ],
          answer: 0,
          why: "\"O'clock\" goes only with a full hour."
        }
      ]
    },
    {
      name: "Do I say by or until?",
      say: [
        "*By* gives the last moment for something you do once. It can happen earlier. *Until* (or *till*) means that something goes on, all the way up to that moment."
      ],
      tables: [
        {
          cols: [
            "It happens once: by",
            "It goes on: until"
          ],
          rows: [
            [
              "Pay the bill *by* Friday.",
              "The offer is on *until* Friday."
            ],
            [
              "I'll be back *by* six.",
              "I'll be out *until* six."
            ],
            [
              "Can you decide *by* Monday?",
              "Can you wait *until* Monday?"
            ],
            [
              "Dinner will be ready *by* eight.",
              "Dinner won't be ready *until* eight."
            ]
          ],
          note: "\"Not until eight\" means at eight, and not before."
        }
      ],
      not: {
        wrong: "Please return the book till Friday.",
        right: "Please return the book by Friday."
      },
      try: [
        {
          q: "The shop is open ___ ten at night.",
          options: [
            "until",
            "by"
          ],
          answer: 0,
          why: "Being open goes on up to ten, so say \"until\"."
        },
        {
          q: "Please send me the address ___ this evening.",
          options: [
            "until",
            "by"
          ],
          answer: 1,
          why: "You send it once, and this evening is the last moment: by."
        },
        {
          q: "\"I'll be home by nine.\" When will I come?",
          options: [
            "After nine",
            "At nine or a little earlier",
            "I am at home now, and I leave at nine"
          ],
          answer: 1,
          why: "\"By\" gives the last moment, so earlier is also possible."
        }
      ]
    },
    {
      name: "In two days, or after two days?",
      say: [
        "Counting from now, use *in* before the length of time: in two days. Counting back from now, put *ago* after it: two days ago. *After* and *before* need an event: after lunch."
      ],
      tables: [
        {
          cols: [
            "What you mean",
            "Say"
          ],
          rows: [
            [
              "From now",
              "I'll call you *in* ten minutes."
            ],
            [
              "From now, at the most",
              "We deliver *within* two days."
            ],
            [
              "Back from now",
              "He left ten minutes *ago*."
            ],
            [
              "Later than an event",
              "Let's go *after* lunch."
            ],
            [
              "Earlier than an event",
              "Wash your hands *before* dinner."
            ]
          ],
          note: "\"Ago\" goes with a past form: I moved here two years ago. In a story about the past, \"after two days\" is right: \"After two days, the fever went away.\""
        }
      ],
      not: {
        wrong: "I moved here before two years.",
        right: "I moved here two years ago."
      },
      try: [
        {
          q: "I'm nearly there. I'll see you ___ five minutes.",
          options: [
            "after",
            "in"
          ],
          answer: 1,
          why: "Five minutes counted from now takes \"in\"."
        },
        {
          q: "\"When did your aunt call?\" \"An hour ___.\"",
          options: [
            "ago",
            "before",
            "back from"
          ],
          answer: 0,
          why: "Counted back from now, the word is \"ago\", after the length."
        },
        {
          q: "\"It will arrive within three days.\" What is the promise?",
          options: [
            "Three days or less",
            "Three days or more"
          ],
          answer: 0,
          why: "\"Within\" gives the limit, so it may come sooner."
        }
      ]
    },
    {
      name: "Do I say for, since or from?",
      say: [
        "*For* goes before a length of time: for two years. *Since* goes before the starting point: since 2022. If something started in the past and still goes on, the verb needs *have* or *has*."
      ],
      tables: [
        {
          cols: [
            "for + how long",
            "since + from when"
          ],
          rows: [
            [
              "*for* ten minutes",
              "*since* ten o'clock"
            ],
            [
              "*for* three days",
              "*since* Monday"
            ],
            [
              "*for* two years",
              "*since* 2022"
            ],
            [
              "*for* a long time",
              "*since* my childhood"
            ]
          ]
        },
        {
          title: "When you know both ends",
          cols: [
            "Say",
            "Meaning"
          ],
          rows: [
            [
              "The clinic is open *from* nine *to* five.",
              "start and end"
            ],
            [
              "I lived in Kochi *from* 2015 *to* 2018.",
              "it is finished"
            ]
          ]
        }
      ],
      not: {
        wrong: "I have known him since ten years.",
        right: "I have known him for ten years."
      },
      to: [
        "have-done",
        "have-been-doing"
      ],
      try: [
        {
          q: "She has been ill ___ Sunday.",
          options: [
            "for",
            "since",
            "from last"
          ],
          answer: 1,
          why: "Sunday is the starting point, so use \"since\"."
        },
        {
          q: "It has been raining ___ three hours.",
          options: [
            "since",
            "from",
            "for"
          ],
          answer: 2,
          why: "Three hours is a length of time, so use \"for\"."
        },
        {
          q: "We ___ here since 2020.",
          options: [
            "have lived",
            "are living"
          ],
          answer: 0,
          why: "It started in the past and is still true, so the verb needs \"have\"."
        }
      ]
    },
    {
      name: "Do I say during, for or while?",
      say: [
        "*During* says when: inside an event. *For* says how long. *While* means the same time as an action, so a person and a verb come after it."
      ],
      tables: [
        {
          cols: [
            "Word",
            "What comes next",
            "Example"
          ],
          rows: [
            [
              "*during*",
              "an event",
              "My phone rang *during* the film."
            ],
            [
              "*for*",
              "a length of time",
              "We talked *for* two hours."
            ],
            [
              "*while*",
              "a person + a verb",
              "She called *while* I was cooking."
            ]
          ],
          note: "For the same person, the short form is right too: \"He sings while cooking.\""
        }
      ],
      not: {
        wrong: "The power went off during two hours.",
        right: "The power went off for two hours."
      },
      to: [
        "time-clauses"
      ],
      try: [
        {
          q: "He fell asleep ___ the wedding.",
          options: [
            "while",
            "during",
            "for"
          ],
          answer: 1,
          why: "The wedding is an event, with no verb after it: during."
        },
        {
          q: "Hold your breath ___ ten seconds.",
          options: [
            "for",
            "during"
          ],
          answer: 0,
          why: "Ten seconds tells you how long, so use \"for\"."
        },
        {
          q: "Please hold the baby ___ I make tea.",
          options: [
            "during",
            "for",
            "while"
          ],
          answer: 2,
          why: "\"I make tea\" has a person and a verb, so use \"while\"."
        }
      ]
    },
    {
      name: "How do I ask about time?",
      say: [
        "Choose the question word by the answer you want. After it, the order is the same as in every question: the helper word, the person, then the verb."
      ],
      tables: [
        {
          cols: [
            "You want to know",
            "Ask",
            "Answer"
          ],
          rows: [
            [
              "The time now",
              "*What time* is it?",
              "Half past two."
            ],
            [
              "The clock time",
              "*What time* does it open?",
              "At nine."
            ],
            [
              "The day or the date",
              "*When* is your birthday?",
              "On 5 March."
            ],
            [
              "How long it needs",
              "*How long* does it take?",
              "About an hour."
            ],
            [
              "How long up to now",
              "*How long* have you lived here?",
              "For five years."
            ],
            [
              "How soon",
              "*How soon* can you come?",
              "In ten minutes."
            ],
            [
              "The last moment",
              "*When* do you need it *by*?",
              "By Friday."
            ]
          ]
        }
      ],
      not: {
        wrong: "Since when you are waiting?",
        right: "How long have you been waiting?"
      },
      to: [
        "ask"
      ],
      try: [
        {
          q: "\"___ does the film finish?\" \"At nine.\"",
          options: [
            "How long",
            "What time",
            "How soon"
          ],
          answer: 1,
          why: "The answer is a clock time, so ask \"What time\"."
        },
        {
          q: "\"How long ___ married?\" \"For six years.\"",
          options: [
            "are you",
            "you have been",
            "have you been"
          ],
          answer: 2,
          why: "It is about the time up to now, so it needs \"have\", before \"you\"."
        },
        {
          q: "\"___ does it take to the airport?\" \"An hour.\"",
          options: [
            "How long",
            "When"
          ],
          answer: 0,
          why: "An hour is a length of time: How long."
        }
      ]
    },
    {
      name: "On time or in time? At the end or in the end?",
      say: [
        "*On time* means at the planned time, not late. *In time* means early enough for something. *At the end* is the last part of something. *In the end* means finally."
      ],
      tables: [
        {
          cols: [
            "Say",
            "It means",
            "Example"
          ],
          rows: [
            [
              "*on time*",
              "not late",
              "The train left *on time*."
            ],
            [
              "*in time*",
              "early enough",
              "We got there *in time* for the food."
            ],
            [
              "*at the end of*",
              "the last part of it",
              "I get paid *at the end of* the month."
            ],
            [
              "*in the end*",
              "finally, after some time",
              "*In the end*, we took a taxi."
            ]
          ]
        }
      ],
      not: {
        wrong: "Everyone cried in the end of the film.",
        right: "Everyone cried at the end of the film."
      },
      try: [
        {
          q: "The bus was not late. It came ___.",
          options: [
            "in time",
            "on time"
          ],
          answer: 1,
          why: "It came at the planned time, so it was on time."
        },
        {
          q: "We reached the hall just ___ to see the bride arrive.",
          options: [
            "in time",
            "on time"
          ],
          answer: 0,
          why: "You were early enough to see it: in time to see."
        },
        {
          q: "We looked at ten flats, and ___ we took the small one.",
          options: [
            "at the end",
            "in the end"
          ],
          answer: 1,
          why: "After a long search, the final result is \"in the end\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home and on the phone",
      ex: [
        "I'll call you back in five minutes.",
        "Dinner's at eight.",
        "Can you be home by seven?",
        "I haven't seen him since Sunday."
      ]
    },
    {
      name: "Shops and the doctor",
      ex: [
        "How long are you open tonight?",
        "Can I see the doctor this afternoon?",
        "I've had this cough for a week.",
        "Take one tablet at night for five days."
      ]
    },
    {
      name: "Travelling",
      ex: [
        "What time is the last bus?",
        "We land at six in the morning.",
        "How long does it take from here?",
        "I'm away until Thursday."
      ]
    },
    {
      name: "At work",
      ex: [
        "I'm on leave from Monday to Wednesday.",
        "Can I send it by tomorrow evening?",
        "Is the call at ten or half past ten?",
        "I'll look at it after lunch."
      ]
    }
  ],
  talk: {
    title: "A short talk: calling the clinic",
    lines: [
      [
        "Kavita",
        "Hello. Can I see Dr Rao *this* morning?"
      ],
      [
        "Clinic",
        "Sorry, she's with patients *until* one. Is four o'clock all right?"
      ],
      [
        "Kavita",
        "I have to pick up my son *at* four. What about tomorrow?"
      ],
      [
        "Clinic",
        "She can see you *at* ten *on* Friday. How long have you been ill?"
      ],
      [
        "Kavita",
        "*For* three days. The fever started *on* Tuesday night."
      ],
      [
        "Clinic",
        "Then come today. Can you get here *by* half past two?"
      ],
      [
        "Kavita",
        "Yes, I'll be there *in* time. Thank you."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "The time of a meeting or a release",
        r: "Say \"at\" for a clock time and \"on\" for a day or a date: on Friday, never \"in Friday\". Say \"in\" for a month, a year, a season or any longer period.",
        ex: [
          "The stand-up is at 9:30.",
          "The release is on Friday.",
          "She joined on 5 March.",
          "I joined in 2021."
        ]
      },
      {
        name: "A deadline",
        r: "\"By\" means at that time or before it.",
        ex: [
          "Please send the invoice by Friday.",
          "Can you finish it by Monday?",
          "I will be back by six."
        ]
      },
      {
        name: "Leave, or anything that continues",
        r: "\"Until\" (or \"till\") says that something goes on up to that time. \"Not ... until\" means not before.",
        ex: [
          "I am on leave until Friday.",
          "The office is open till eight.",
          "The build will not be ready until four."
        ]
      },
      {
        name: "How soon, or how long ago",
        r: "Forward from now, say \"in\" + a length of time, or \"within\" for a limit. Back from now, put \"ago\" after the length.",
        ex: [
          "I will send it in two days.",
          "We reply to every email within 24 hours.",
          "I joined two years ago.",
          "The server went down ten minutes ago."
        ]
      },
      {
        name: "How long something lasts",
        r: "A length of time takes \"for\", and a starting point takes \"since\". The event it fell inside takes \"during\".",
        ex: [
          "It was down for two hours.",
          "I have worked here since 2022.",
          "The server went down during the demo."
        ]
      },
      {
        name: "Not late, or early enough",
        r: "\"On time\" means at the planned time, not late. \"In time\" means early enough for something: in time for the demo, in time to test it.",
        ex: [
          "The train left on time.",
          "Every call here starts on time.",
          "We fixed it just in time for the launch."
        ]
      }
    ],
    no: [
      {
        name: "A verb follows the time word",
        ex: "I'll stay online until the deployment finishes.",
        t: "time-clauses"
      },
      {
        name: "A place, not a time",
        ex: "She is at her desk, on the third floor.",
        t: "place"
      }
    ]
  },
  anim: {
    kind: "time",
    frames: [
      {
        tab: "at, on, in",
        say: "The release is on Friday at ten.",
        note: "One moment on the line. A clock time takes \"at\", a day takes \"on\", a month or a year takes \"in\".",
        marks: [
          {
            k: "point",
            at: 2,
            label: "on Friday at ten"
          }
        ]
      },
      {
        tab: "since",
        say: "I have worked here since 2022.",
        note: "\"since\" takes the starting point, and \"for\" takes the length: for two years. Never \"since two years\".",
        marks: [
          {
            k: "span",
            from: -3,
            to: 0
          },
          {
            k: "point",
            at: -3,
            label: "since 2022"
          }
        ]
      },
      {
        tab: "by",
        say: "Please send the report by Friday.",
        note: "Any moment up to Friday will do, and Friday is the last one. Many say \"till Friday\" here.",
        marks: [
          {
            k: "many",
            from: 0,
            to: 2
          },
          {
            k: "point",
            at: 3,
            label: "by Friday"
          }
        ]
      },
      {
        tab: "until",
        say: "I am in meetings until four.",
        note: "It goes on all the way to that moment and then stops. \"by\" is a last moment, \"until\" is a stretch.",
        marks: [
          {
            k: "span",
            from: 0,
            to: 3,
            label: "until four"
          }
        ]
      },
      {
        tab: "in",
        say: "I will send it in two days.",
        note: "Counting from now takes \"in\" and a length of time. Many say \"after two days\".",
        marks: [
          {
            k: "point",
            at: 2,
            label: "in two days"
          },
          {
            k: "link",
            from: 0,
            to: 2
          }
        ]
      }
    ]
  },
  form: [
    [
      "clock time, a point",
      "at",
      "at 9:30, at noon, at midnight, at lunchtime, at the moment"
    ],
    [
      "day or date",
      "on",
      "on Monday, on 5 March, on my birthday, on Friday evening"
    ],
    [
      "month, year, season, long period",
      "in",
      "in March, in 2024, in summer, in the first quarter"
    ],
    [
      "part of the day",
      "in the morning / afternoon / evening, but at night",
      "I work best in the morning."
    ],
    [
      "this, last, next, every, today, tomorrow",
      "no preposition",
      "next Monday, last week, this morning, every day"
    ],
    [
      "a deadline",
      "by",
      "Send it by Friday."
    ],
    [
      "it continues up to a moment",
      "until (till)",
      "I am on leave until Friday."
    ],
    [
      "a length of time from now",
      "in",
      "I will call you in ten minutes."
    ],
    [
      "not later than that length",
      "within",
      "We reply within 24 hours."
    ],
    [
      "a length of time back from now",
      "ago, at the end",
      "I joined two years ago."
    ],
    [
      "how long",
      "for + a length",
      "for two years, for ten minutes"
    ],
    [
      "the starting point, up to now",
      "since + a point",
      "since 2022, since Monday"
    ],
    [
      "inside an event or a period",
      "during + noun",
      "during the meeting, during the night"
    ]
  ],
  rules: [
    {
      r: "\"In\" + a length of time can also say how long a task takes from start to finish.",
      ex: [
        "She fixed the bug in ten minutes.",
        "We built the first version in three weeks.",
        "Can you review it in an hour?"
      ],
      more: true
    },
    {
      r: "\"By now\" means before this moment, and \"by then\" before that moment. \"By the time\" + a clause takes the present for the future.",
      ex: [
        "She should be home by now.",
        "The demo is on Friday. Will the fix be ready by then?",
        "By the time you arrive, the meeting will be over."
      ],
      not: "By the time you will arrive, the meeting will be over.",
      more: true
    },
    {
      r: "\"In the night\" is also right for something that happens on one particular night, often when it wakes you. \"At night\" is the general time.",
      ex: [
        "The baby woke up twice in the night.",
        "It is quieter here at night."
      ],
      more: true
    },
    {
      r: "\"Over the weekend\" and \"over the holidays\" mean some time during them, or all through them.",
      ex: [
        "We painted the kitchen over the weekend.",
        "The office is closed over the holidays."
      ],
      more: true
    },
    {
      r: "In writing to another country, write the month as a word. 5/3 is 5 March in Britain and India, but May 3 in America.",
      ex: [
        "The visa ends on 5 March 2027."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "in, within, after, ago",
      cols: [
        "counted from now",
        "from an event, or a limit"
      ],
      rows: [
        [
          "I will send it in two days.",
          "I will send it after the review.",
          "\"In\" takes a length of time. \"After\" takes an event."
        ],
        [
          "The build will be ready in an hour.",
          "The build will be ready within an hour.",
          "In: about an hour from now. Within: an hour at the most."
        ],
        [
          "I joined two years ago.",
          "I joined two years before the merger.",
          "Ago counts back from now. Before counts back from another point."
        ],
        [
          "The fix went live two days ago.",
          "The fix went live two days after the report.",
          "A length + \"after\" is right when you name the event it follows."
        ]
      ],
      tip: "A length of time alone, counted from now: \"in\" for the future, \"ago\" for the past. \"After\" and \"before\" need an event to hang on."
    }
  ],
  say: [
    {
      r: "At, for, from and to are weak and quick before a time: uht, fuh, fruhm, tuh. The time itself is strong.",
      ex: [
        "at nine thirty (uht NYN THUR-tee)",
        "for two years (fuh TOO YEERZ)",
        "from nine to five (fruhm NYN tuh FYV)"
      ]
    },
    {
      r: "Say a year in two halves. For 2000 to 2009, say \"two thousand and\". Americans often drop the \"and\".",
      ex: [
        "2026: twenty twenty-six",
        "2019: twenty nineteen",
        "2005: two thousand and five",
        "1998: nineteen ninety-eight"
      ]
    },
    {
      r: "Until has its strong part at the end: uhn-TIL. \"By\" has the vowel of \"my\", and it is never weak.",
      ex: [
        "until Friday (uhn-TIL FRY-day)",
        "by Friday (BY FRY-day)",
        "by the end of the day"
      ]
    }
  ],
  traps: [
    {
      wrong: "I had a headache today morning.",
      right: "I had a headache this morning.",
      note: "The parts of today are this morning, this afternoon, this evening and tonight. \"Today morning\" is an Indian habit. (Step 3)",
      habit: true
    },
    {
      wrong: "We are living here since five years.",
      right: "We have been living here for five years.",
      note: "A length of time takes \"for\". \"Since\" needs a starting point, such as \"since 2020\". (Step 7)",
      habit: true
    },
    {
      wrong: "Please return the book till Friday.",
      right: "Please return the book by Friday.",
      note: "The last moment takes \"by\". \"Till Friday\" sounds as if the action goes on until then. (Step 5)",
      habit: true
    },
    {
      wrong: "The plumber will come after two days.",
      right: "The plumber will come in two days.",
      note: "Counted from now, a length of time takes \"in\". Use \"after\" with an event: after the holiday. (Step 6)",
      habit: true
    },
    {
      wrong: "I moved here before two years.",
      right: "I moved here two years ago.",
      note: "Counted back from now, say \"ago\". \"Two years back\" is informal, and more common in India: \"ago\" is always safe. (Step 6)",
      habit: true
    },
    {
      wrong: "My cousin is coming on next Monday.",
      right: "My cousin is coming next Monday.",
      note: "Use nothing before next, last, this or every. Without them, say \"on Monday\". (Step 3)"
    },
    {
      wrong: "The lift has been broken from last two days.",
      right: "The lift has been broken for the last two days.",
      note: "How long up to now is \"for\". \"From\" needs a starting point, and usually an end. (Step 7)",
      habit: true
    },
    {
      wrong: "The dentist can see you in Tuesday morning.",
      right: "The dentist can see you on Tuesday morning.",
      note: "A named day takes \"on\", also with morning, afternoon, evening or night. (Step 2)"
    },
    {
      wrong: "Since when you are waiting?",
      right: "How long have you been waiting?",
      note: "Ask \"How long\" with \"have you\". Many people here start with \"since when\", which can sound annoyed elsewhere. (Step 9)",
      habit: true
    },
    {
      wrong: "Please submit the form latest by Friday.",
      right: "Please submit the form by Friday at the latest.",
      note: "\"Latest by\" is an Indian habit. The standard phrase is \"at the latest\", after the day. \"No later than Friday\" is the formal choice.",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "My yoga class starts ___ 6:30.",
      options: [
        "in",
        "on",
        "at"
      ],
      answer: 2,
      why: "A clock time takes \"at\"."
    },
    {
      t: "fill",
      stage: 2,
      q: "I joined this company ___ 2021.",
      answers: [
        "in"
      ],
      why: "A year takes \"in\".",
      step: 1
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I will see you on next Monday.",
      answers: [
        "I will see you next Monday.",
        "I will see you on Monday."
      ],
      why: "There is no preposition before \"next\": next Monday, next week.",
      step: 3
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "Please pay the rent ___ Friday. The owner needs it that day.",
      options: [
        "by",
        "until",
        "since"
      ],
      answer: 0,
      why: "You pay once, and Friday is the last moment for it: by Friday."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "I",
        "have",
        "been",
        "on",
        "this",
        "team",
        "two",
        "years."
      ],
      gap: 6,
      word: "for",
      options: [
        "for",
        "since",
        "from"
      ],
      why: "\"Two years\" is a length of time, so it takes \"for\". \"Since\" needs a starting point.",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "I went to the market today morning.",
      answers: [
        "I went to the market this morning."
      ],
      why: "The morning of today is \"this morning\"."
    },
    {
      t: "order",
      stage: 2,
      tiles: [
        "I",
        "am",
        "on",
        "leave",
        "until",
        "Wednesday"
      ],
      answers: [
        "I am on leave until Wednesday.",
        "Until Wednesday I am on leave."
      ],
      why: "\"Until Wednesday\" says how long the leave continues.",
      step: 5
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "The rice will be ready ___ ten minutes.",
      answers: [
        "in",
        "within"
      ],
      why: "Ten minutes from now is \"in ten minutes\". \"Within\" means not later than that."
    },
    {
      t: "choose",
      stage: 2,
      step: 10,
      q: "We got to the station just ___ time to catch the train.",
      options: [
        "in",
        "on",
        "at"
      ],
      answer: 0,
      why: "\"In time to\" means early enough for it. \"On time\" means not late."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Please finish the painting till Thursday, because my parents are coming on next Friday.",
      answers: [
        "Please finish the painting by Thursday, because my parents are coming next Friday.",
        "Please finish the painting by Thursday, because my parents are coming on Friday.",
        "Please finish the painting by Thursday, because my parents are coming this Friday."
      ],
      why: "The last moment takes \"by\". There is nothing before \"next\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "We are waiting for the bus since 20 minutes.",
      answers: [
        "We have been waiting for the bus for 20 minutes.",
        "We have waited for the bus for 20 minutes.",
        "We have been waiting for the bus for the last 20 minutes.",
        "We have been waiting for the bus for the past 20 minutes.",
        "We have been waiting 20 minutes for the bus.",
        "We have been waiting for 20 minutes for the bus.",
        "We have waited 20 minutes for the bus."
      ],
      why: "A length of time takes \"for\". The waiting started earlier and still goes on, so say \"have been waiting\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "We had no power during two hours at Saturday night.",
      answers: [
        "We had no power for two hours on Saturday night.",
        "We had no power for two hours last Saturday night.",
        "On Saturday night we had no power for two hours."
      ],
      why: "How long takes \"for\", not \"during\". When you name the day, use \"on\": on Saturday night."
    },
    {
      t: "choose",
      stage: 1,
      q: "Your lead writes: \"I need the estimate by Thursday.\" When can you send it?",
      options: [
        "Only on Thursday.",
        "On Thursday or any time before it.",
        "Any time after Thursday."
      ],
      answer: 1,
      why: "\"By\" marks a deadline: Thursday is the last possible moment, and earlier is fine.",
      step: 5
    },
    {
      t: "choose",
      stage: 1,
      step: 5,
      q: "\"The room will not be ready until four.\" When can you go in?",
      options: [
        "At four, and not before.",
        "Some time before four.",
        "Never."
      ],
      answer: 0,
      why: "\"Not ... until four\" means not before four."
    },
    {
      t: "choose",
      stage: 1,
      q: "It is Monday. A vendor in London says: \"We will deliver within three days.\" What is the promise?",
      options: [
        "On Thursday exactly.",
        "After Thursday.",
        "On Thursday at the latest, and maybe sooner."
      ],
      answer: 2,
      why: "\"Within\" sets a limit. Any time inside the three days keeps the promise.",
      step: 6
    },
    {
      t: "match",
      stage: 1,
      left: [
        "at",
        "on",
        "in",
        "no preposition"
      ],
      right: [
        "half past nine",
        "Friday morning",
        "the afternoon",
        "next Friday"
      ],
      why: "A clock time takes \"at\" and a named day takes \"on\", even with \"morning\". A part of the day alone takes \"in\".",
      step: 2
    },
    {
      t: "choose",
      stage: 1,
      q: "\"She arrived in time for the keynote.\" What do we know?",
      options: [
        "She came exactly at the planned minute.",
        "She came early enough to see it.",
        "She came during the keynote."
      ],
      answer: 1,
      why: "\"In time for\" means early enough for something. \"On time\" means at the planned time.",
      step: 10
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "The party is ___ Friday evening, not on Saturday.",
      answers: [
        "on",
        "this",
        "next"
      ],
      why: "A named day takes \"on\", and it stays \"on\" when you add a part of the day."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "His phone rang twice ___ the prayer, while we all had our eyes closed.",
      answers: [
        "during",
        "in the middle of"
      ],
      why: "The prayer is an event, and the calls came inside it: during."
    },
    {
      t: "fill",
      stage: 2,
      q: "I moved to Bengaluru three years ___.",
      answers: [
        "ago",
        "back"
      ],
      why: "Counted back from now, the word is \"ago\", after the length of time. \"Three years back\" is informal.",
      step: 6
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I will share the document after two days.",
      answers: [
        "I will share the document in two days.",
        "I will share the document within two days.",
        "I will share the document in two days' time."
      ],
      why: "A length of time counted from now takes \"in\". \"After\" needs an event, such as \"after the review\".",
      step: 6
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "My tooth has been hurting from last three days.",
      answers: [
        "My tooth has been hurting for the last three days.",
        "My tooth has been hurting for the past three days.",
        "My tooth has been hurting for three days."
      ],
      why: "How long up to now takes \"for\": for the last three days."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "we",
        "deliver",
        "every",
        "order",
        "within",
        "two",
        "hours"
      ],
      answers: [
        "We deliver every order within two hours."
      ],
      why: "\"Within\" + a length gives the limit, and the time goes at the end.",
      also: [
        "Within two hours we deliver every order."
      ]
    },
    {
      t: "place",
      stage: 2,
      words: [
        "The",
        "audit",
        "team",
        "arrived",
        "two",
        "days",
        "and",
        "left",
        "this",
        "morning."
      ],
      gap: 6,
      word: "ago",
      options: [
        "ago",
        "before",
        "past"
      ],
      why: "\"Ago\" follows the length of time: two days ago.",
      step: 6
    },
    {
      t: "dictate",
      stage: 3,
      say: "I am on leave from the third to the seventh.",
      answers: [
        "I am on leave from the 3rd to the 7th.",
        "I'm on leave from the third to the seventh.",
        "I'm on leave from the 3rd to the 7th."
      ],
      why: "\"From\" and \"to\" are weak and quick. The two dates carry the stress.",
      step: 4
    },
    {
      t: "build",
      stage: 3,
      step: 2,
      start: "The wedding is at ten.",
      steps: [
        {
          add: "on Friday",
          answers: [
            "The wedding is at ten on Friday.",
            "The wedding is on Friday at ten."
          ],
          bad: [
            "The wedding is at ten in Friday.",
            "The wedding is at ten at Friday."
          ]
        },
        {
          add: "in the morning",
          answers: [
            "The wedding is at ten in the morning on Friday.",
            "The wedding is on Friday at ten in the morning."
          ],
          bad: [
            "The wedding is at ten on the morning on Friday.",
            "The wedding is at ten at the morning on Friday."
          ]
        },
        {
          add: "so please buy the gift by Thursday",
          answers: [
            "The wedding is at ten in the morning on Friday, so please buy the gift by Thursday.",
            "The wedding is on Friday at ten in the morning, so please buy the gift by Thursday."
          ],
          bad: [
            "The wedding is at ten in the morning on Friday, so please buy the gift till Thursday."
          ]
        }
      ],
      why: "A clock time takes \"at\", a day takes \"on\", and a part of the day takes \"in\". The last moment takes \"by\"."
    },
    {
      t: "upgrade",
      stage: 3,
      step: 6,
      ask: "It is Wednesday. In a chat with your manager in London, promise the report for Friday.",
      plain: "I will send the report after two days, latest by Friday.",
      answers: [
        "I will send the report in two days, by Friday at the latest.",
        "I will send the report within two days, by Friday at the latest.",
        "I will send the report by Friday at the latest.",
        "I will send the report by Friday."
      ],
      need: [
        {
          label: "Give the last moment with \"by\"",
          any: [
            "by friday",
            "by the end of friday",
            "by end of day friday",
            "by the end of the week",
            "by this friday",
            "no later than friday",
            "on or before friday",
            "before friday",
            "by eod friday",
            "by the end of the day on friday",
            "on friday",
            "friday at the latest"
          ]
        }
      ],
      avoid: [
        {
          label: "A length counted from now takes \"in\" or \"within\", not \"after\"",
          any: [
            "after two days",
            "after two more days",
            "two days after",
            "after a couple of days"
          ]
        },
        {
          label: "\"Latest by\" is an Indian habit: say \"by Friday at the latest\"",
          any: [
            "latest by",
            "by latest",
            "maximum by",
            "max by"
          ]
        },
        {
          label: "The last moment is \"by\", not \"till\" or \"until\"",
          any: [
            "till friday",
            "until friday",
            "till the end",
            "until the end",
            "upto friday",
            "up to friday"
          ]
        }
      ],
      bad: [
        "I will send the report after two days, by Friday at the latest.",
        "I will send the report in two days, latest by Friday.",
        "I will send the report till Friday.",
        "I will send the report in two days."
      ],
      why: "From now, a length takes \"in\". The last moment is \"by Friday\", and \"at the latest\" goes after the day."
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "I am in this flat since six months, and I will be here till March.",
      answers: [
        "I have been in this flat for six months, and I will be here until March.",
        "I have been in this flat for six months, and I will be here till March.",
        "I have lived in this flat for six months, and I will be here until March.",
        "I have lived in this flat for six months, and I will be here till March.",
        "I have been living in this flat for six months, and I will be here until March.",
        "I have been living in this flat for six months, and I will be here till March."
      ],
      why: "Six months is a length: for, with \"have\". \"Till March\" is right, because staying goes on up to it."
    },
    {
      t: "choose",
      stage: 3,
      q: "Pick the line that is right for a leave email.",
      options: [
        "I will be on leave from 3 June till 7 June, and I will be back by Monday.",
        "I will be on leave since 3 June by 7 June, and I will be back on next Monday.",
        "I will be on leave in 3 June to 7 June, and I will be back at Monday."
      ],
      answer: 0,
      why: "Two ends take \"from ... till\" or \"from ... to\". \"By Monday\" gives the latest moment of your return.",
      step: 5
    },
    {
      t: "say",
      stage: 3,
      step: 1,
      text: "The film is on Friday at seven, so let's meet at half past six."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "My son was born at 14 August 2016.",
      answers: [
        "My son was born on 14 August 2016.",
        "My son was born on the 14th of August 2016.",
        "My son was born on August 14, 2016.",
        "My son was born on 14th August 2016."
      ],
      why: "A date takes \"on\". A year alone takes \"in\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "We go to the hills ___ summer, when the schools are closed.",
      answers: [
        "in",
        "during",
        "every",
        "each"
      ],
      why: "A season takes \"in\": in summer."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "My grandfather cannot sleep well ___ night.",
      answers: [
        "at",
        "in the",
        "during the"
      ],
      why: "Morning, afternoon and evening take \"in the\", but night takes \"at\". \"In the night\" is for one particular night."
    },
    {
      t: "order",
      stage: 2,
      step: 3,
      tiles: [
        "my",
        "sister",
        "is",
        "coming",
        "home",
        "next",
        "week"
      ],
      answers: [
        "My sister is coming home next week."
      ],
      why: "There is nothing before \"next week\".",
      also: [
        "Next week my sister is coming home."
      ]
    },
    {
      t: "match",
      stage: 2,
      step: 4,
      left: [
        "7:15",
        "7:30",
        "7:45",
        "8:00"
      ],
      right: [
        "quarter past seven",
        "half past seven",
        "quarter to eight",
        "eight o'clock"
      ],
      why: "\"Past\" counts after the hour, and \"to\" counts the minutes left before the next one."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "Our flight is at nine thirty o'clock.",
      answers: [
        "Our flight is at nine thirty.",
        "Our flight is at half past nine.",
        "Our flight is at 9:30."
      ],
      why: "\"O'clock\" goes only with a full hour."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "My mother called during I was driving.",
      answers: [
        "My mother called while I was driving.",
        "My mother called when I was driving.",
        "My mother called as I was driving."
      ],
      why: "\"I was driving\" has a person and a verb, so it takes \"while\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "Boil the eggs ___ eight minutes.",
      answers: [
        "for"
      ],
      why: "Eight minutes says how long: for."
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "how",
        "long",
        "does",
        "the",
        "journey",
        "take"
      ],
      answers: [
        "How long does the journey take?"
      ],
      why: "\"How long\", then \"does\", then the journey, then the verb."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "Since when you are learning to drive?",
      answers: [
        "How long have you been learning to drive?",
        "Since when have you been learning to drive?",
        "When did you start learning to drive?"
      ],
      why: "Ask \"How long have you been\". It is about the time up to now."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "\"What ___ does the match start?\" \"At half past seven.\"",
      answers: [
        "time"
      ],
      why: "The answer is a clock time: What time."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "I pay the cook in the end of every month.",
      answers: [
        "I pay the cook at the end of every month.",
        "I pay the cook at the end of the month.",
        "I pay the cook at the end of each month."
      ],
      why: "The last part of something is \"at the end of\". \"In the end\" means finally."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Please do not be late. The doctor always starts ___ time.",
      answers: [
        "on"
      ],
      why: "At the planned time, not late: on time."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "The milk boiled over two minutes ___, and now the kitchen smells.",
      answers: [
        "ago",
        "back"
      ],
      why: "Counted back from now, \"ago\" goes after the length. \"Two minutes back\" is informal."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "The baby slept ___ nine, so we had a quiet morning.",
      answers: [
        "until",
        "till",
        "til",
        "past"
      ],
      why: "Sleeping goes on up to nine: until nine. \"Past nine\" means that it went on even longer."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write five sentences about your plans for next week at home: a day, a clock time, one last moment with \"by\", one \"until\", and how long something takes.",
      min: 5,
      checklist: [
        "\"at\" + clock time, \"on\" + day, and nothing before \"next\" or \"this\"",
        "\"by\" for the last moment, \"until\" for what goes on",
        "\"for\" + how long, \"in\" + a length from now"
      ],
      model: "My parents are coming next Tuesday, and their train arrives at half past six in the morning. I have to clean the flat by Monday evening. They are staying until Sunday. On Wednesday we are visiting my aunt, and it takes about an hour by car. I haven't seen her for two years. I'll book the taxi in a day or two."
    },
    {
      kind: "speak",
      ask: "Describe your normal working day and week in 45 seconds: when you start, your meetings, when you finish, and one fixed day in the week or month.",
      secs: 45,
      checklist: [
        "\"at\" for clock times, \"in the morning\", \"at night\"",
        "\"on\" for days: on Mondays, on Friday afternoon",
        "\"from ... to\", \"until\" and \"for\" for lengths of time"
      ],
      model: "I usually start at nine thirty. We have a stand-up at ten, and it lasts for fifteen minutes. In the morning I do my deep work, because the afternoon is full of calls. On Tuesdays and Thursdays I talk to the client team from four to five. I normally work until seven, and I never check email at night. We release on the last Friday of every month, so that week is always busy."
    }
  ],
  probe: [
    10,
    11,
    21
  ],
  see: [
    "t:place",
    "t:have-done",
    "t:time-clauses",
    "t:future",
    "l:prepositions-time-place",
    "u:wr-dates-numbers",
    "u:wr-leave",
    "u:sn-numbers-letters",
    "u:sn-weak-forms"
  ]
};
