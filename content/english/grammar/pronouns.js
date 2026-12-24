// Grammar topic "pronouns". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "pronouns",
  name: "Pronouns: personal, possessive and reflexive",
  title: "I, me, my, mine, myself; it, they, one",
  level: "core",
  hook: "I see her. She sees me. It is my bag. The bag is mine. I did it myself. Each place in the sentence has its own word.",
  use: "To talk about people and things without saying their names again and again, and to say whose something is.",
  glance: {
    cols: [
      "Before the verb",
      "After the verb, or after to, for, with",
      "Whose? + noun",
      "Whose? alone"
    ],
    rows: [
      [
        "*I* called.",
        "He called *me*.",
        "*my* bag",
        "It is *mine*."
      ],
      [
        "*You* called.",
        "He called *you*.",
        "*your* bag",
        "It is *yours*."
      ],
      [
        "*He* called.",
        "I called *him*.",
        "*his* bag",
        "It is *his*."
      ],
      [
        "*She* called.",
        "I called *her*.",
        "*her* bag",
        "It is *hers*."
      ],
      [
        "*We* called.",
        "He called *us*.",
        "*our* bag",
        "It is *ours*."
      ],
      [
        "*They* called.",
        "I called *them*.",
        "*their* bag",
        "It is *theirs*."
      ]
    ]
  },
  steps: [
    {
      name: "Who is he, she, it or they?",
      say: [
        "Say the name once. After that, use a short word in its place. Do not say both together: the name *or* the short word."
      ],
      tables: [
        {
          cols: [
            "You talk about",
            "Say",
            "Example"
          ],
          rows: [
            [
              "One man or boy",
              "he",
              "My father is out. *He* is at the bank."
            ],
            [
              "One woman or girl",
              "she",
              "My aunt called. *She* is in Nagpur."
            ],
            [
              "One thing or place",
              "it",
              "I like this cafe. *It* is quiet."
            ],
            [
              "Weather, time, distance",
              "it",
              "*It* is hot. *It* is five. *It* is two kilometres."
            ],
            [
              "More than one person or thing",
              "they",
              "Where are my keys? *They* were here."
            ],
            [
              "You and others",
              "we",
              "My wife and I are busy. *We* have guests."
            ],
            [
              "One person, and you do not know who",
              "they",
              "Someone called, but *they* did not give a name."
            ]
          ]
        }
      ],
      not: {
        wrong: "My brother he works in Dubai.",
        right: "My brother works in Dubai."
      },
      try: [
        {
          q: "My sister is a teacher. ___ works in a school in Surat.",
          options: [
            "He",
            "She",
            "They"
          ],
          answer: 1,
          why: "Your sister is one woman, so: she."
        },
        {
          q: "These mangoes are sweet. Where did you buy ___?",
          options: [
            "it",
            "them"
          ],
          answer: 1,
          why: "Mangoes are more than one. After the verb \"buy\", \"they\" becomes \"them\"."
        },
        {
          q: "___ is raining. Take an umbrella.",
          options: [
            "It",
            "The weather",
            "There"
          ],
          answer: 0,
          why: "For rain, say \"it\": it is raining. The weather itself does not rain."
        }
      ]
    },
    {
      name: "Do I say I or me, he or him, they or them?",
      say: [
        "Look at the place. *Before* the verb, for the person who does it: I, he, she, we, they. *After* the verb, or after *to, for, with, from*: me, him, her, us, them."
      ],
      tables: [
        {
          cols: [
            "Before the verb",
            "After the verb",
            "After to, for, with"
          ],
          rows: [
            [
              "*I* know Ravi.",
              "Ravi knows *me*.",
              "Come with *me*."
            ],
            [
              "*He* is here.",
              "Call *him*.",
              "Talk to *him*."
            ],
            [
              "*She* is here.",
              "Call *her*.",
              "It is for *her*."
            ],
            [
              "*We* are late.",
              "They saw *us*.",
              "Wait for *us*."
            ],
            [
              "*They* are late.",
              "We saw *them*.",
              "Go with *them*."
            ]
          ],
          note: "\"You\" and \"it\" never change: you know me, I know you. On the phone or at the door, say \"It's me\"."
        }
      ],
      not: {
        wrong: "Please call she in the evening.",
        right: "Please call her in the evening."
      },
      try: [
        {
          q: "Tell ___ that dinner is ready.",
          options: [
            "they",
            "them",
            "their"
          ],
          answer: 1,
          why: "The word comes after the verb \"tell\", so: them."
        },
        {
          q: "___ want to sit near the window.",
          options: [
            "We",
            "Us"
          ],
          answer: 0,
          why: "It comes before the verb \"want\", so: we."
        },
        {
          q: "This gift is for ___.",
          options: [
            "he",
            "him"
          ],
          answer: 1,
          why: "After \"for\", say him."
        }
      ]
    },
    {
      name: "Do I say my or mine, your or yours?",
      say: [
        "If a noun comes next, say *my, your, her, our, their*. If nothing comes next, say *mine, yours, hers, ours, theirs*. \"His\" is the same in both places."
      ],
      tables: [
        {
          cols: [
            "With a noun",
            "Alone"
          ],
          rows: [
            [
              "This is *my* seat.",
              "This seat is *mine*."
            ],
            [
              "Is this *your* pen?",
              "Is this pen *yours*?"
            ],
            [
              "That is *his* bike.",
              "That bike is *his*."
            ],
            [
              "It is *her* idea.",
              "The idea is *hers*."
            ],
            [
              "This is *our* table.",
              "This table is *ours*."
            ],
            [
              "It is *their* car.",
              "The car is *theirs*."
            ]
          ],
          note: "With \"a friend of\", use the short form that stands alone: a friend of mine, a friend of hers. Or say \"one of my friends\", with -s."
        }
      ],
      not: {
        wrong: "This umbrella is my.",
        right: "This umbrella is mine."
      },
      try: [
        {
          q: "Is this jacket ___?",
          options: [
            "your",
            "yours"
          ],
          answer: 1,
          why: "No noun comes next, so: yours."
        },
        {
          q: "They sold ___ house last year.",
          options: [
            "their",
            "theirs",
            "them"
          ],
          answer: 0,
          why: "The noun \"house\" comes next, so: their."
        },
        {
          q: "He is a friend of ___.",
          options: [
            "me",
            "my",
            "mine"
          ],
          answer: 2,
          why: "After \"a friend of\", use the word that stands alone: mine."
        }
      ]
    },
    {
      name: "Is it its or it's?",
      say: [
        "They sound the same. *It's* always means *it is* or *it has*. *Its* tells what belongs to a thing or an animal. None of the \"whose\" words has the mark: its, yours, hers, ours, theirs."
      ],
      tables: [
        {
          cols: [
            "Write",
            "It means",
            "Example"
          ],
          rows: [
            [
              "it's",
              "it is, or it has",
              "*It's* cold today. *It's* been a long day."
            ],
            [
              "its",
              "belonging to it",
              "The cat is washing *its* face."
            ],
            [
              "you're",
              "you are",
              "*You're* late."
            ],
            [
              "your",
              "belonging to you",
              "Is this *your* bus?"
            ],
            [
              "they're",
              "they are",
              "*They're* at home."
            ],
            [
              "their",
              "belonging to them",
              "I know *their* parents."
            ]
          ],
          note: "A test: read it aloud as \"it is\" or \"it has\". If the sentence still works, write it's."
        }
      ],
      not: {
        wrong: "The hotel is famous for it's food.",
        right: "The hotel is famous for its food."
      },
      try: [
        {
          q: "___ very late. Let us go home.",
          options: [
            "Its",
            "It's"
          ],
          answer: 1,
          why: "You can say \"It is very late\", so write it with the mark."
        },
        {
          q: "The bird broke ___ wing.",
          options: [
            "its",
            "it's"
          ],
          answer: 0,
          why: "\"Broke it is wing\" makes no sense. The wing belongs to the bird: its."
        },
        {
          q: "This plate is ___.",
          options: [
            "her's",
            "hers"
          ],
          answer: 1,
          why: "Hers, yours, ours and theirs never have the mark."
        }
      ]
    },
    {
      name: "Is it Rohan and I, or Rohan and me?",
      say: [
        "Take the other person away and listen. \"*I* went\" gives \"Rohan and *I* went\". \"She called *me*\" gives \"She called Rohan and *me*\". Name the other person first."
      ],
      tables: [
        {
          cols: [
            "Take Rohan away",
            "So say"
          ],
          rows: [
            [
              "*I* went to the market.",
              "Rohan and *I* went to the market."
            ],
            [
              "*I* live here.",
              "Rohan and *I* live here."
            ],
            [
              "She invited *me*.",
              "She invited Rohan and *me*."
            ],
            [
              "He gave it to *me*.",
              "He gave it to Rohan and *me*."
            ]
          ],
          note: "You will hear \"Me and Rohan went\" and \"She invited Rohan and I\", also from native speakers. Many readers see them as mistakes, so at work and in writing, follow the table."
        }
      ],
      not: {
        wrong: "I and my wife went to Goa.",
        right: "My wife and I went to Goa."
      },
      try: [
        {
          q: "You write to your manager: \"___ are getting married in May.\"",
          options: [
            "Neha and I",
            "Neha and me",
            "I and Neha"
          ],
          answer: 0,
          why: "\"I am getting married\", so: Neha and I. The other person comes first."
        },
        {
          q: "You want to check \"My uncle took my cousin and ___.\" What do you say without the cousin?",
          options: [
            "My uncle took I.",
            "My uncle took me."
          ],
          answer: 1,
          why: "\"My uncle took me\" is right, so say: my uncle took my cousin and me."
        },
        {
          q: "Can you wait for ___?",
          options: [
            "Sana and me",
            "I and Sana"
          ],
          answer: 0,
          why: "\"Wait for me\", so the word stays \"me\" with Sana too."
        }
      ]
    },
    {
      name: "When do I say myself, himself or themselves?",
      say: [
        "Use these words for two things. One: the person does it *to the same person*. Two: the person does it *without help*. For one person the ending is -self, and for more than one it is -selves."
      ],
      tables: [
        {
          cols: [
            "Who",
            "Word",
            "Example"
          ],
          rows: [
            [
              "I",
              "*myself*",
              "I cut *myself*."
            ],
            [
              "you, one person",
              "*yourself*",
              "Look at *yourself* in the mirror."
            ],
            [
              "he",
              "*himself*",
              "He taught *himself* to cook."
            ],
            [
              "she",
              "*herself*",
              "She made this cake *herself*."
            ],
            [
              "it",
              "*itself*",
              "The door closes by *itself*."
            ],
            [
              "we",
              "*ourselves*",
              "We painted the room *ourselves*."
            ],
            [
              "you, more than one",
              "*yourselves*",
              "Help *yourselves*, everyone."
            ],
            [
              "they",
              "*themselves*",
              "The kids got ready *themselves*."
            ]
          ],
          note: "\"By myself\" means alone, or without help: I live by myself."
        }
      ],
      not: {
        wrong: "We packed all the boxes ourself.",
        right: "We packed all the boxes ourselves."
      },
      try: [
        {
          q: "We cooked everything ___.",
          options: [
            "ourself",
            "ourselves",
            "themselves"
          ],
          answer: 1,
          why: "\"We\" is more than one, so the ending is -selves: ourselves."
        },
        {
          q: "\"Asha painted the wall herself.\" Who helped her?",
          options: [
            "Nobody",
            "A painter"
          ],
          answer: 0,
          why: "\"Herself\" after the thing means without help."
        },
        {
          q: "Be careful with that knife. You will cut ___.",
          options: [
            "you",
            "yourself"
          ],
          answer: 1,
          why: "You do it, and it happens to you, so: yourself."
        }
      ]
    },
    {
      name: "How do I introduce myself? me or myself",
      say: [
        "Say *I'm* or *My name is*. Never start with \"Myself\". The word \"myself\" needs *I* earlier in the sentence. If there is no \"I\", say *me*."
      ],
      tables: [
        {
          cols: [
            "You want to",
            "Say"
          ],
          rows: [
            [
              "Say who you are",
              "Hi, *I'm* Tarun. / *My name is* Tarun."
            ],
            [
              "Say who you are on the phone",
              "Hello, *this is* Tarun."
            ],
            [
              "Say who another person is",
              "*This is* my wife, Isha."
            ],
            [
              "Start a longer introduction",
              "Let me introduce *myself*. *I'm* Tarun."
            ],
            [
              "Say where to send or call",
              "Please send it to *me*. / Call *me*."
            ]
          ]
        }
      ],
      not: {
        wrong: "Myself Tarun. I am from Nashik.",
        right: "I'm Tarun. I am from Nashik."
      },
      try: [
        {
          q: "You meet a new neighbour. What do you say?",
          options: [
            "Myself Pooja, from 402.",
            "Hi, I'm Pooja, from 402."
          ],
          answer: 1,
          why: "An introduction needs \"I am\". \"Myself\" cannot take its place."
        },
        {
          q: "Call ___ when you reach the station.",
          options: [
            "me",
            "myself"
          ],
          answer: 0,
          why: "The sentence has no \"I\": you call. So say \"me\"."
        },
        {
          q: "I will tell him ___.",
          options: [
            "me",
            "myself",
            "I"
          ],
          answer: 1,
          why: "The sentence starts with \"I\", and it means: I will tell him, not another person."
        }
      ]
    },
    {
      name: "Do I need it or them after the verb?",
      say: [
        "Many verbs need to know *what*. In your answer, do not stop at the verb: add *it* for one thing and *them* for more than one. Some verbs can stand alone."
      ],
      tables: [
        {
          cols: [
            "These need it or them",
            "Say"
          ],
          rows: [
            [
              "get, receive",
              "\"Did you get my message?\" \"Yes, I got *it*.\""
            ],
            [
              "like, love, want, need",
              "\"How is the soup?\" \"I like *it*.\""
            ],
            [
              "buy, take, bring, send",
              "\"Where are the tickets?\" \"I sent *them* to you.\""
            ],
            [
              "find, lose, break",
              "\"Where is your ring?\" \"I lost *it*.\""
            ]
          ]
        },
        {
          title: "These can stand alone",
          cols: [
            "Verb",
            "Say"
          ],
          rows: [
            [
              "know",
              "Yes, I know."
            ],
            [
              "understand, see",
              "OK, I understand. / I see."
            ],
            [
              "remember, forget",
              "Sorry, I forgot."
            ],
            [
              "try, check",
              "I will try. / Let me check."
            ]
          ]
        }
      ],
      not: {
        wrong: "\"Did you get the parcel?\" \"Yes, I got.\"",
        right: "\"Did you get the parcel?\" \"Yes, I got it.\""
      },
      try: [
        {
          q: "\"Do you like my new shoes?\" \"Yes, I love ___.\"",
          options: [
            "it",
            "them",
            "(nothing)"
          ],
          answer: 1,
          why: "Shoes are more than one, so: them. \"Love\" cannot stand alone here."
        },
        {
          q: "\"The shop is closed today.\" \"Yes, ___.\"",
          options: [
            "I know",
            "I know it"
          ],
          answer: 0,
          why: "When you already have the news, \"I know\" stands alone."
        },
        {
          q: "\"Where is the milk?\" \"Sorry, I didn't ___.\"",
          options: [
            "buy it",
            "buy"
          ],
          answer: 0,
          why: "\"Buy\" needs the thing: buy it."
        }
      ]
    },
    {
      name: "Do I say it or one?",
      say: [
        "*It* is the same thing you spoke about. *One* is another thing of that kind. For more than one, say *them* or *ones*. After \"a new\" or \"a red\", you need *one*."
      ],
      tables: [
        {
          cols: [
            "The same thing: it, them",
            "Another of that kind: one, ones"
          ],
          rows: [
            [
              "I like your watch. Can I see *it*?",
              "I like your watch. I want to buy *one*."
            ],
            [
              "Here is my pen. Take *it*.",
              "I need a pen. Do you have *one*?"
            ],
            [
              "These shoes are nice. I will take *them*.",
              "These shoes are tight. Do you have bigger *ones*?"
            ]
          ]
        },
        {
          title: "Pointing at things",
          cols: [
            "You ask",
            "You answer"
          ],
          rows: [
            [
              "Which *one* do you want?",
              "The red *one*. / This *one*."
            ],
            [
              "Which *ones* are fresh?",
              "The small *ones*."
            ]
          ]
        }
      ],
      not: {
        wrong: "This chair is broken. I need a new.",
        right: "This chair is broken. I need a new one."
      },
      try: [
        {
          q: "I lost my umbrella, so I have to buy ___.",
          options: [
            "it",
            "one"
          ],
          answer: 1,
          why: "You will buy another umbrella, not the lost one. So: one."
        },
        {
          q: "This is a good book. Do you want to read ___?",
          options: [
            "it",
            "one"
          ],
          answer: 0,
          why: "You mean this same book, so: it."
        },
        {
          q: "This bag is too small. I need a bigger ___.",
          options: [
            "(nothing)",
            "it",
            "one"
          ],
          answer: 2,
          why: "After \"a bigger\" there must be a noun, or \"one\" in its place."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Is this towel yours or mine?",
        "Help yourself to some more rice.",
        "Someone left their shoes at the door.",
        "Can you help me with this?"
      ]
    },
    {
      name: "On the phone",
      ex: [
        "Hello, this is Farah.",
        "It's me. Can you open the gate?",
        "Is Manoj there? Can I speak to him?",
        "I'll tell her when she gets home."
      ]
    },
    {
      name: "In shops",
      ex: [
        "Can I see that one, please?",
        "I like it, but it's too expensive.",
        "Do you have smaller ones?",
        "I'll take both of them."
      ]
    },
    {
      name: "At work",
      ex: [
        "Rohan and I will look at it.",
        "Please send it to Asha and me.",
        "Yes, I got it. Thanks.",
        "I'll do it myself."
      ]
    }
  ],
  talk: {
    title: "A short talk: a new neighbour",
    lines: [
      [
        "Kabir",
        "Hi, *I'm* Kabir. *My* wife and *I* live next door."
      ],
      [
        "Leela",
        "Nice to meet *you*. *I'm* Leela. Is that dog *yours*?"
      ],
      [
        "Kabir",
        "No, *it's* my brother's. *He* is away, so *he* left it with *us*."
      ],
      [
        "Leela",
        "*It's* lovely. I want to get *one* too."
      ],
      [
        "Kabir",
        "Did you move all these boxes *yourself*?"
      ],
      [
        "Leela",
        "No, a friend of *mine* helped *me*. But two of *them* are still in the van."
      ],
      [
        "Kabir",
        "I can bring *them* up for *you*."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Not repeating a name or a thing",
        r: "After the first mention, say he, she, it or they. After a verb or a preposition, say him, her, it or them.",
        ex: [
          "She is busy. I will ask her later.",
          "\"Did you get my email?\" \"Yes, I got it.\"",
          "Thanks for the notes. I liked them."
        ]
      },
      {
        name: "Saying who owns something",
        r: "Say \"my\" before the noun and \"mine\" alone.",
        ex: [
          "This is my desk.",
          "This desk is mine.",
          "Is that your charger, or is it hers?"
        ]
      },
      {
        name: "You and another person together",
        r: "Name the other person first. Say \"Rohan and I\" as the people, and \"Rohan and me\" after a verb or a preposition.",
        ex: [
          "Rohan and I called the client.",
          "The client called Rohan and me."
        ]
      },
      {
        name: "Introducing yourself",
        r: "Say \"I am\" or \"My name is\". \"Myself\" fits only after \"Let me introduce\".",
        ex: [
          "I am Vikram.",
          "Let me introduce myself: I am Vikram."
        ]
      },
      {
        name: "You did it to yourself, or without help",
        r: "Use myself, himself, ourselves and so on when the person and the receiver are the same. After the object, they also mean \"without help\".",
        ex: [
          "I taught myself SQL.",
          "She fixed the bug herself.",
          "We built the tool ourselves."
        ]
      },
      {
        name: "A person you do not know or do not want to name",
        r: "Use they, them and their for one person.",
        ex: [
          "Someone left their laptop in the meeting room.",
          "If a user forgets their password, they can reset it.",
          "Ask the new joiner what they need."
        ]
      }
    ],
    no: [
      {
        name: "Pointing: this, that, these, those",
        ex: "Please check these files before the call.",
        t: "nouns"
      },
      {
        name: "Two people, each to the other",
        ex: "We talk to each other every day.",
        t: "all-each"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "I, me",
      verb: "action",
      what: "other person",
      small: "without help"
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
            "called"
          ],
          [
            "what",
            "the client"
          ]
        ],
        end: ".",
        say: "I called the client.",
        note: "The person, before the verb, is \"I\"."
      },
      {
        tab: "Rohan and I",
        blocks: [
          [
            "who",
            "Rohan and I"
          ],
          [
            "verb",
            "called"
          ],
          [
            "what",
            "the client"
          ]
        ],
        end: ".",
        say: "Rohan and I called the client.",
        note: "Name the other person first. Take Rohan away to test it: \"I called\". Many say \"Myself and Rohan\"."
      },
      {
        tab: "me",
        blocks: [
          [
            "what",
            "the client"
          ],
          [
            "verb",
            "called"
          ],
          [
            "who",
            "Rohan and me"
          ]
        ],
        end: ".",
        say: "The client called Rohan and me.",
        note: "The two change places. After the verb, \"I\" becomes \"me\". Test it again: \"The client called me\"."
      },
      {
        tab: "myself",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "called"
          ],
          [
            "what",
            "the client"
          ],
          [
            "small",
            "myself"
          ]
        ],
        end: ".",
        say: "I called the client myself.",
        note: "\"Myself\" means without help, or comes when person and receiver are the same. It never replaces \"I\" or \"me\"."
      }
    ]
  },
  form: [
    [
      "the speaker",
      "I, me, my, mine, myself",
      "I wrote it. Send it to me. It is my code. It is mine."
    ],
    [
      "the listener",
      "you, you, your, yours, yourself / yourselves",
      "Is this your charger? Is it yours?"
    ],
    [
      "a man",
      "he, him, his, his, himself",
      "He fixed it himself. I thanked him."
    ],
    [
      "a woman",
      "she, her, her, hers, herself",
      "She is on leave. Ask her. The idea was hers."
    ],
    [
      "a thing, an animal, a company",
      "it, it, its, (none), itself",
      "The server lost its connection. Restart it."
    ],
    [
      "the speaker and others",
      "we, us, our, ours, ourselves",
      "We did it ourselves. The fault is ours."
    ],
    [
      "other people or things; one person, not named",
      "they, them, their, theirs, themselves",
      "They sent us theirs. Someone left their laptop."
    ],
    [
      "two people",
      "the other person + and I",
      "Rohan and I wrote the tests."
    ],
    [
      "two people after a verb or a preposition",
      "the other person + and me",
      "She told Rohan and me. It is between you and me."
    ],
    [
      "in place of a countable noun",
      "one (singular), ones (plural)",
      "I need a new one. The old ones are slow."
    ]
  ],
  rules: [
    {
      r: "For a company or a team, \"it\" and \"its\" are the safe choice in writing. In speech, and often in British English, \"they\" and \"their\" are common. Choose one and do not mix them.",
      ex: [
        "Infosys has announced its results.",
        "The team is ready; it has its plan.",
        "I called the bank, and they said no."
      ],
      not: "The company changed their policy, and it is hiring.",
      more: true
    },
    {
      r: "After \"is\" and after \"than\" or \"as\", everyday English uses me, him and her. \"It is I\" and \"than I\" are very formal.",
      ex: [
        "\"Who is there?\" \"It's me.\"",
        "She is more senior than me.",
        "She is more senior than I am."
      ],
      more: true
    },
    {
      r: "Feel, relax, concentrate, meet and hurry take no -self word in English.",
      ex: [
        "I feel better today.",
        "Sit down and relax.",
        "We met at the conference."
      ],
      not: "I am feeling myself better today.",
      more: true
    },
    {
      r: "\"You\" can mean anyone, and \"they\" can mean people in general. Both are very common in speech.",
      ex: [
        "You can't park here.",
        "They say it will rain tomorrow."
      ],
      more: true
    },
    {
      r: "After everyone, someone, nobody and \"every\" + noun, \"they\" and \"their\" are normal today. \"His or her\" is correct but heavy.",
      ex: [
        "Everyone has their own key.",
        "Every guest must show their ticket."
      ],
      more: true
    }
  ],
  say: [
    {
      r: "In the flow of a sentence, him, her and them are weak, and the h often goes: TE-lim, AHS-kuh, SEN-dhuhm.",
      ex: [
        "Tell him.",
        "Ask her.",
        "Send them the link."
      ]
    },
    {
      r: "The -self words are stressed at the end: my-SELF, your-SELF, dhuhm-SELVZ.",
      ex: [
        "I did it myself.",
        "They built it themselves."
      ]
    },
    {
      r: "\"Its\" and \"it's\" sound the same. So do \"their\", \"there\" and \"they're\", and \"your\" and \"you're\". Only the writing changes.",
      ex: [
        "It's lost its connection.",
        "They're in their office."
      ]
    },
    {
      r: "Stress a pronoun only to mark a contrast. Without a contrast, it stays weak.",
      ex: [
        "I sent it to HER, not to him.",
        "MINE works. YOURS does not."
      ]
    },
    {
      r: "\"Our\" can sound like \"hour\" or like \"are\"; both are accepted. \"Ours\" keeps the full sound.",
      ex: [
        "our team",
        "The fault is ours."
      ]
    }
  ],
  traps: [
    {
      wrong: "Myself Vikram, from Lucknow.",
      right: "I'm Vikram, from Lucknow.",
      note: "An introduction needs \"I am\" or \"My name is\". \"Myself\" cannot start it. (Step 7)",
      habit: true
    },
    {
      wrong: "Please send the photos to myself.",
      right: "Please send the photos to me.",
      note: "It is meant to sound polite, and some native speakers write it too. But many readers see a mistake. \"Me\" is not rude. (Step 7)",
      habit: true
    },
    {
      wrong: "I and my sister are going to Mysuru.",
      right: "My sister and I are going to Mysuru.",
      note: "Name the other person first, and yourself last. (Step 5)",
      habit: true
    },
    {
      wrong: "My mother she is not well.",
      right: "My mother is not well.",
      note: "You may hear this in fast talk. In careful speech and in writing, say the person or \"she\", not both. (Step 1)",
      habit: true
    },
    {
      wrong: "Yes, I have received. Thank you.",
      right: "Yes, I have received it. Thank you.",
      note: "\"Receive\" needs to know what: it. (Step 8)",
      habit: true
    },
    {
      wrong: "This seat is your's, and that one is her's.",
      right: "This seat is yours, and that one is hers.",
      note: "Yours, hers, ours and theirs never have the mark. (Step 4)"
    },
    {
      wrong: "The cafe has changed it's menu.",
      right: "The cafe has changed its menu.",
      note: "\"It's\" means \"it is\" or \"it has\". For what belongs to it, write \"its\". (Step 4)"
    },
    {
      wrong: "She is a good friend of me.",
      right: "She is a good friend of mine.",
      note: "After \"a friend of\", say mine, yours, his, hers, ours or theirs. (Step 3)"
    },
    {
      wrong: "One of my friend lives in Canada.",
      right: "One of my friends lives in Canada.",
      note: "\"One of\" means one from a group, so the noun has -s. (Step 3)",
      habit: true
    },
    {
      wrong: "The manager praised I and Arjun.",
      right: "The manager praised Arjun and me.",
      note: "Take Arjun away: \"praised me\". You will also hear \"Arjun and I\" here, but in careful English it is \"Arjun and me\". (Step 5)"
    }
  ],
  practice: [
    {
      stage: 2,
      t: "choose",
      q: "Can you send ___ the link?",
      options: [
        "I",
        "me",
        "my"
      ],
      answer: 1,
      why: "After a verb, use \"me\". \"I\" is only for the person, before the verb.",
      step: 2
    },
    {
      stage: 2,
      t: "choose",
      q: "Is this charger ___?",
      options: [
        "your",
        "yours",
        "you"
      ],
      answer: 1,
      why: "No noun follows, so the form that stands alone is needed: yours.",
      step: 3
    },
    {
      stage: 2,
      t: "fill",
      q: "Priya is in a meeting. I will ask ___ later.",
      answers: [
        "her"
      ],
      why: "Priya comes after the verb \"ask\" here, so: her, not she.",
      step: 2
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "This is mine phone.",
      answers: [
        "This is my phone.",
        "This phone is mine."
      ],
      why: "Before a noun, use \"my\". \"Mine\" stands alone."
    },
    {
      t: "order",
      stage: 2,
      step: 5,
      tiles: [
        "Meera",
        "and",
        "I",
        "cleaned",
        "the",
        "whole",
        "house"
      ],
      answers: [
        "Meera and I cleaned the whole house."
      ],
      why: "Name the other person first. Before the verb, it is \"I\"."
    },
    {
      t: "place",
      stage: 2,
      step: 4,
      words: [
        "The",
        "dog",
        "hurt",
        "leg",
        "again."
      ],
      gap: 3,
      word: "its",
      options: [
        "its",
        "it's",
        "their"
      ],
      why: "The leg belongs to the dog, so \"its\", with no mark."
    },
    {
      t: "fix",
      stage: 2,
      err: true,
      step: 5,
      wrong: "The manager praised I and Arjun.",
      answers: [
        "The manager praised Arjun and me.",
        "The manager praised me and Arjun."
      ],
      why: "Take Arjun away: \"The manager praised me.\" After a verb, it is \"me\"."
    },
    {
      stage: 2,
      t: "choose",
      q: "Which one is right?",
      options: [
        "Kavita is a colleague of me.",
        "Kavita is a colleague of mine.",
        "Kavita is a colleague of my."
      ],
      answer: 1,
      why: "After \"a ... of\", use the form that stands alone: mine.",
      step: 3
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "Nobody helped Farhan. He repaired the tap ___.",
      answers: [
        "himself",
        "by himself",
        "on his own",
        "alone",
        "all by himself"
      ],
      why: "\"Himself\" here means \"without help\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "One of my cousin are from Jaipur.",
      answers: [
        "One of my cousins is from Jaipur."
      ],
      why: "After \"one of\", the noun has -s: cousins. The verb is about the one: is."
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "I and Anita will show you the flat and it's balcony tomorrow.",
      answers: [
        "Anita and I will show you the flat and its balcony tomorrow."
      ],
      why: "Name the other person first: Anita and I. What belongs to the flat is \"its\", with no mark."
    },
    {
      t: "order",
      stage: 3,
      step: 3,
      tiles: [
        "a",
        "friend",
        "of",
        "mine",
        "told",
        "Joseph",
        "and",
        "me",
        "about",
        "this",
        "place"
      ],
      answers: [
        "A friend of mine told Joseph and me about this place.",
        "A friend of mine told me and Joseph about this place."
      ],
      why: "It is \"a friend of mine\". After the verb \"told\", it is \"me\", not \"I\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "Asha says: \"I made the curtains myself.\" What does she mean?",
      options: [
        "Somebody made them for her.",
        "She made them, and nobody helped.",
        "She made them only for her own room."
      ],
      answer: 1,
      why: "At the end, \"myself\" means \"I, and nobody else\"."
    },
    {
      stage: 1,
      t: "choose",
      q: "\"Someone left their laptop in the meeting room.\" How many people left a laptop?",
      options: [
        "One person, and we do not know who.",
        "Two or more people, each with a laptop.",
        "Everybody who was in the meeting room."
      ],
      answer: 0,
      why: "\"Their\" can point at one person when we do not know who it is. \"Someone\" is one person.",
      step: 1
    },
    {
      stage: 1,
      t: "choose",
      q: "Asha sees Rohan's new phone and says: \"Nice. I want to buy one.\" What does she want?",
      options: [
        "Rohan's own phone, the one in his hand",
        "A phone of the same kind",
        "Any phone at all, of any kind"
      ],
      answer: 1,
      why: "\"One\" means another thing of that kind. \"I want to buy it\" would mean Rohan's own phone.",
      step: 9
    },
    {
      stage: 1,
      t: "match",
      left: [
        "I",
        "she",
        "we",
        "they"
      ],
      right: [
        "myself",
        "herself",
        "ourselves",
        "themselves"
      ],
      why: "Each person has its own -self word. The plural ones end in -selves.",
      step: 6
    },
    {
      stage: 2,
      t: "fix",
      wrong: "Myself Vikram from the payments team.",
      answers: [
        "I am Vikram from the payments team.",
        "My name is Vikram, and I am from the payments team.",
        "My name is Vikram. I am from the payments team.",
        "I am Vikram, and I am from the payments team.",
        "This is Vikram from the payments team.",
        "My name is Vikram, from the payments team."
      ],
      why: "An introduction needs a person and a verb: \"I am Vikram\". \"Myself\" cannot take the place of \"I\".",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "Please help myself with these bags.",
      answers: [
        "Please help me with these bags."
      ],
      why: "The sentence has no \"I\": you help. So say \"me\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "We bought these chairs last year. They are ___. (we)",
      answers: [
        "ours"
      ],
      why: "No noun comes next, so use the word that stands alone: ours."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "This cup is your's, and that one is her's.",
      answers: [
        "This cup is yours, and that one is hers."
      ],
      why: "Yours and hers never have the mark."
    },
    {
      stage: 2,
      t: "choose",
      q: "In a news report: \"Infosys has announced ___ results.\"",
      options: [
        "it's",
        "its",
        "his"
      ],
      answer: 1,
      why: "A company is \"it\" in careful writing, and what belongs to it is \"its\", with no apostrophe.",
      step: 4
    },
    {
      stage: 2,
      t: "fill",
      q: "My charger is dead. Can I borrow ___?",
      answers: [
        "yours",
        "one"
      ],
      why: "\"Yours\" stands for \"your charger\". \"One\" would mean any charger.",
      step: 3
    },
    {
      t: "place",
      stage: 2,
      words: [
        "Yes,",
        "I",
        "got",
        "this",
        "morning."
      ],
      gap: 3,
      word: "it",
      options: [
        "it",
        "one",
        "its"
      ],
      why: "\"Get\" needs to know what. The email is the same thing we spoke about, so: it.",
      step: 8
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Yes, I have received. I will check and tell you.",
      answers: [
        "Yes, I have received it. I will check and tell you.",
        "Yes, I have received it. I will check it and tell you.",
        "Yes, I have received it. I will check and let you know.",
        "Yes, I have received it. I will check it and let you know."
      ],
      why: "\"Receive\" needs to know what, so keep \"it\": I have received it.",
      step: 8
    },
    {
      t: "order",
      stage: 2,
      step: 9,
      tiles: [
        "this",
        "fan",
        "is",
        "noisy",
        "so",
        "I",
        "need",
        "a",
        "new",
        "one"
      ],
      answers: [
        "This fan is noisy so I need a new one."
      ],
      why: "\"One\" stands for \"fan\". After \"a new\" there must be a noun or \"one\"."
    },
    {
      stage: 2,
      t: "dictate",
      say: "Rohan and I did it ourselves.",
      why: "Two people: \"Rohan and I\". Together they are \"we\", so the -self word is \"ourselves\".",
      step: 6
    },
    {
      t: "say",
      stage: 2,
      step: 5,
      text: "Asha and I cooked for them, and they cooked for us."
    },
    {
      stage: 3,
      t: "upgrade",
      ask: "You are ending an email to a client. Write these two lines in standard English.",
      plain: "Myself and Asha will send the report. For any query contact myself.",
      answers: [
        "Asha and I will send the report. For any questions, please contact me.",
        "Asha and I will send the report. If you have any questions, contact me.",
        "Asha and I will send the report. For any query, contact me."
      ],
      need: [
        {
          label: "The people: \"Asha and I\"",
          any: [
            "asha and i"
          ]
        },
        {
          label: "After the verb: \"contact me\"",
          any: [
            "contact me",
            "reach me",
            "write to me",
            "email me",
            "ask me",
            "call me",
            "message me",
            "ping me",
            "reach out to me",
            "get in touch with me",
            "let me know",
            "tell me",
            "send me",
            "to me",
            "contact asha or me",
            "email asha or me",
            "contact either of us",
            "contact us",
            "reach out to us",
            "email us",
            "write to us",
            "let us know"
          ]
        }
      ],
      avoid: [
        {
          label: "\"Myself\" never replaces \"I\" or \"me\"",
          any: [
            "myself"
          ]
        },
        {
          label: "In an email, name the other person first and use \"I\"",
          any: [
            "me and asha will",
            "i and asha"
          ]
        }
      ],
      bad: [
        "Asha and myself will send the report. For any questions, contact me.",
        "Asha and I will send the report. For any query contact myself.",
        "Me and Asha will send the report. For any questions, contact me."
      ],
      why: "The people are \"Asha and I\". After \"contact\", the word is \"me\". \"Myself\" appears only when \"I\" is the person.",
      step: 7
    },
    {
      stage: 3,
      t: "build",
      start: "I tested the build.",
      why: "\"Myself\" follows the object and needs \"I\" as the person. After \"to\" comes \"her\"; alone, the form is \"hers\".",
      steps: [
        {
          add: "myself",
          answers: [
            "I tested the build myself.",
            "I myself tested the build."
          ],
          bad: [
            "Myself tested the build.",
            "I tested myself the build."
          ]
        },
        {
          add: "and sent it to her",
          answers: [
            "I tested the build myself and sent it to her.",
            "I myself tested the build and sent it to her."
          ],
          bad: [
            "I tested the build myself and sent to her.",
            "I tested the build myself and sent it to she."
          ]
        },
        {
          add: "because hers was failing",
          answers: [
            "I tested the build myself and sent it to her because hers was failing.",
            "I myself tested the build and sent it to her because hers was failing."
          ],
          bad: [
            "I tested the build myself and sent it to her because her's was failing.",
            "I tested the build myself and sent it to her because her was failing."
          ]
        }
      ],
      step: 6
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Hi Meera, I and Rohan checked the server and it's logs. Please send the report to I and Rohan. Yes, I received your mail and read.",
      answers: [
        "Hi Meera, Rohan and I checked the server and its logs. Please send the report to Rohan and me. Yes, I received your mail and read it.",
        "Hi Meera, Rohan and I checked the server and its logs. Please send the report to me and Rohan. Yes, I received your mail and read it."
      ],
      why: "Four changes: \"Rohan and I\" before the verb, \"its\" with no mark, \"Rohan and me\" after \"to\", and \"read it\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 1,
      q: "Where are my glasses? ___ were on the table a minute ago.",
      answers: [
        "They"
      ],
      why: "Glasses are more than one, so: they."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "My neighbour she has two cats.",
      answers: [
        "My neighbour has two cats.",
        "She has two cats."
      ],
      why: "Say \"my neighbour\" or \"she\", not both."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "Is very hot today.",
      answers: [
        "It is very hot today.",
        "It's very hot today.",
        "Today is very hot.",
        "The weather is very hot today."
      ],
      why: "\"Is\" cannot start this sentence. For the weather, put \"it\" before it."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Give the book to she.",
      answers: [
        "Give the book to her.",
        "Give her the book."
      ],
      why: "After \"to\", say her."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "We are in the garden. Come and sit with ___.",
      answers: [
        "us"
      ],
      why: "After \"with\", \"we\" becomes \"us\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "\"Do you want this lamp?\" \"No, I don't need.\"",
      answers: [
        "\"Do you want this lamp?\" \"No, I don't need it.\"",
        "\"Do you want this lamp?\" \"No, I don't.\"",
        "\"Do you want this lamp?\" \"No, I don't need that.\"",
        "\"Do you want this lamp?\" \"No, I don't want it.\"",
        "\"Do you want this lamp?\" \"No, I don't need this.\"",
        "\"Do you want this lamp?\" \"No, I don't need one.\""
      ],
      why: "\"Need\" must have the thing after it: need it."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "I bought some grapes and put all of ___ in the fridge.",
      answers: [
        "them"
      ],
      why: "Grapes are more than one. After \"of\", \"they\" becomes \"them\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "My old raincoat is torn. I want to buy a new ___.",
      answers: [
        "one",
        "raincoat"
      ],
      why: "After \"a new\", say the noun again, or \"one\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "This apple is sour. Give me a red.",
      answers: [
        "This apple is sour. Give me a red one.",
        "This apple is sour. Give me a red apple.",
        "This apple is sour. Give me the red one."
      ],
      why: "After \"a red\" there must be a noun, or \"one\" in its place."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "My parents built the house themself.",
      answers: [
        "My parents built the house themselves.",
        "My parents built the house by themselves."
      ],
      why: "Your parents are two people, so the ending is -selves."
    },
    {
      t: "fill",
      stage: 3,
      step: 7,
      q: "I am at home all day, so you can bring the parcel to ___. (I, me or myself)",
      answers: [
        "me"
      ],
      why: "After \"to\", say \"me\". You bring it, not I, so \"myself\" does not fit."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "You meet a new neighbour. Introduce yourself and your family in about 30 seconds: who you are, who lives with you, and one thing you like about the area.",
      secs: 30,
      checklist: [
        "Start with \"I am\" or \"My name is\", never \"Myself\"",
        "Another person first: \"my wife and I\", \"my brother and I\"",
        "he and him, she and her in the right place"
      ],
      model: "Hi, I'm Tarun. I live on the second floor with my wife and our son. My wife's name is Isha, and she teaches music. Our son is six, and you'll often see him on his bike. Isha and I moved here last year, and we love the park. A friend of ours lives in this building too. If you need anything, just call me."
    },
    {
      kind: "write",
      ask: "Write a four-sentence handover note: what you and a teammate did, what belongs to whom, and what the reader should send back.",
      min: 4,
      checklist: [
        "\"Rohan and I\" before the verb; \"Rohan and me\" after a verb or \"to\"",
        "\"its\", \"yours\", \"theirs\" with no apostrophe",
        "Every verb keeps its object: \"I have checked it\""
      ],
      model: "Rohan and I have moved the billing job to the new server, and its logs are now in the shared folder. The deploy script is ours; the alert rules are yours, so please review them. I have tested the job myself and it ran in four minutes. If you find a problem, send the details to Rohan and me."
    }
  ],
  probe: [
    11,
    24,
    30
  ],
  see: [
    "t:nouns",
    "t:all-each",
    "t:agree",
    "t:who-which",
    "t:let-make",
    "u:sp-introduce",
    "u:sn-weak-forms",
    "u:wr-punctuation"
  ]
};
