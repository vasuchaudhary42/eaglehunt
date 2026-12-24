// Grammar topic "writing". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "writing",
  name: "Punctuation and spelling",
  title: "Writing it right: capitals, commas, it's and its",
  level: "core",
  hook: "Capital letters for names. One mark at the end of each sentence. A comma cannot join two sentences. It's means it is. A plural takes no apostrophe.",
  use: "For every message, email, form and note you write: the right capitals, marks and spelling, so that the reader sees only what you mean.",
  glance: {
    cols: [
      "What",
      "The rule",
      "Example"
    ],
    rows: [
      [
        "Capital letter",
        "first word, I, names, days, months",
        "*O*n *M*onday *I* met *A*sha."
      ],
      [
        "Full stop",
        "ends a sentence",
        "The shop is closed*.*"
      ],
      [
        "Question mark",
        "ends a real question",
        "Is the shop open*?*"
      ],
      [
        "Comma",
        "a small break, not the end",
        "After lunch*,* we slept."
      ],
      [
        "Apostrophe (')",
        "letters left out, or the owner",
        "I*'*m in Ravi*'*s car."
      ],
      [
        "Plural",
        "add -s, no apostrophe",
        "two car*s*, three photo*s*"
      ]
    ]
  },
  steps: [
    {
      name: "Which words take a capital letter?",
      say: [
        "The first word of a sentence, the word *I*, and every *name*: of a person, place, day, month, language or festival. A word does not get a capital only because it is important."
      ],
      tables: [
        {
          cols: [
            "Capital letter",
            "Example"
          ],
          rows: [
            [
              "The first word",
              "*T*he bus is late."
            ],
            [
              "I, always",
              "My wife and *I* are here."
            ],
            [
              "People and places",
              "*K*avita lives in *M*ysuru."
            ],
            [
              "Days, months, festivals",
              "*D*iwali is in *O*ctober or *N*ovember."
            ],
            [
              "Languages and countries",
              "He speaks *F*rench and lives in *C*anada."
            ]
          ]
        },
        {
          title: "No capital letter",
          cols: [
            "Kind of word",
            "Example"
          ],
          rows: [
            [
              "jobs",
              "my *manager*, a *doctor*"
            ],
            [
              "seasons",
              "in *summer*"
            ],
            [
              "important words",
              "Please pay the *rent* on time."
            ]
          ],
          note: "Family words: \"my dad\", but \"Thanks, Dad\", because there it is used as his name."
        }
      ],
      tip: "The usual slips: a small \"i\" in the middle of a line, \"tamil\" or \"monday\" with a small letter, and \"my Manager\" or \"the Rent\" with a capital.",
      try: [
        {
          q: "Which one is written correctly?",
          options: [
            "We met in june.",
            "We met in June.",
            "We Met in June."
          ],
          answer: 1,
          why: "June is the name of a month. \"Met\" is only a verb, so it takes no capital."
        },
        {
          q: "My brother is an ___ in Dubai.",
          options: [
            "engineer",
            "Engineer"
          ],
          answer: 0,
          why: "A job is not a name, so it takes no capital."
        },
        {
          q: "Can Priya and ___ come early?",
          options: [
            "i",
            "me",
            "I"
          ],
          answer: 2,
          why: "\"I\" is always a capital, also in the middle of a sentence. \"Me\" cannot do the action."
        }
      ]
    },
    {
      name: "How do I end a sentence?",
      say: [
        "Use one full stop, or one question mark. A real question takes \"?\". A line that starts with *Please tell me* or *I want to know* is not a real question, so it takes a full stop."
      ],
      tables: [
        {
          cols: [
            "What you write",
            "Mark",
            "Example"
          ],
          rows: [
            [
              "You tell something",
              ".",
              "I am on the bus*.*"
            ],
            [
              "You ask something",
              "?",
              "Where are you*?*"
            ],
            [
              "You ask for help with can or could",
              "?",
              "Could you call me*?*"
            ],
            [
              "Please tell me, please let me know",
              ".",
              "Please let me know if you are free*.*"
            ],
            [
              "I want to know, I wonder, I asked",
              ".",
              "I wonder where he is*.*"
            ],
            [
              "Strong feeling",
              "!",
              "Happy birthday*!*"
            ]
          ],
          note: "No space before the mark, and one space after it. In an email, one mark is enough, not \"!!\" or \"....\""
        }
      ],
      not: {
        wrong: "Please tell me when you are coming?",
        right: "Could you tell me when you are coming?"
      },
      to: [
        "indirect-q"
      ],
      try: [
        {
          q: "Which mark ends this line? \"Could you open the window\"",
          options: [
            "a full stop",
            "a question mark"
          ],
          answer: 1,
          why: "\"Could you\" comes first, so it is a real question."
        },
        {
          q: "Which mark ends this line? \"I want to know who won the match\"",
          options: [
            "a full stop",
            "a question mark"
          ],
          answer: 0,
          why: "\"I want to know\" tells something. The question is only inside the line."
        },
        {
          q: "Which one is written correctly?",
          options: [
            "Are you ready ?The cab is here.",
            "Are you ready? The cab is here.",
            "Are you ready?The cab is here."
          ],
          answer: 1,
          why: "No space before the mark, and one space after it."
        }
      ]
    },
    {
      name: "Can a comma join two sentences?",
      say: [
        "No. If both parts can stand alone, a comma alone is not enough. Write a *full stop*, or keep the comma and add *and*, *but* or *so*."
      ],
      tables: [
        {
          title: "Two ways to write it right",
          cols: [
            "With a full stop",
            "With a joining word"
          ],
          rows: [
            [
              "The lift is broken. Use the stairs.",
              "The lift is broken, *so* use the stairs."
            ],
            [
              "I called him. He did not answer.",
              "I called him, *but* he did not answer."
            ],
            [
              "We cooked. They washed the plates.",
              "We cooked, *and* they washed the plates."
            ]
          ]
        },
        {
          title: "These words cannot join: start a new sentence",
          cols: [
            "Word",
            "Example"
          ],
          rows: [
            [
              "However",
              "It is a nice flat. *However*, the rent is high."
            ],
            [
              "Then",
              "We had lunch. *Then* we went home."
            ],
            [
              "Please",
              "I have sent the form. *Please* check it."
            ]
          ]
        }
      ],
      not: {
        wrong: "The lift is broken, we are using the stairs.",
        right: "The lift is broken, so we are using the stairs."
      },
      to: [
        "joining"
      ],
      try: [
        {
          q: "Which one is written correctly?",
          options: [
            "It is raining, take an umbrella.",
            "It is raining. Take an umbrella."
          ],
          answer: 1,
          why: "Both parts can stand alone, so a comma is not enough."
        },
        {
          q: "The food was cold, ___ we sent it back.",
          options: [
            "so",
            "however",
            "then"
          ],
          answer: 0,
          why: "After a comma, you need a joining word. \"However\" and \"then\" start a new sentence."
        },
        {
          q: "Which one is written correctly?",
          options: [
            "The room is small, however it is clean.",
            "The room is small however, it is clean.",
            "The room is small. However, it is clean."
          ],
          answer: 2,
          why: "\"However\" cannot join, so it starts a new sentence, with a comma after it."
        }
      ]
    },
    {
      name: "Where do I put a comma?",
      say: [
        "Use a comma for a small break inside one sentence. There are four main places. Do not put one only because the sentence is long."
      ],
      tables: [
        {
          title: "Put a comma",
          cols: [
            "Where",
            "Example"
          ],
          rows: [
            [
              "After an opening part",
              "When I got home*,* I called her."
            ],
            [
              "Between things in a list",
              "We need rice*,* oil*,* onions and salt."
            ],
            [
              "Before and, but, so + a new sentence",
              "I like the shirt*,* but it is too big."
            ],
            [
              "With the name of the person you speak to",
              "Thank you*,* Meera. Hi*,* Joseph."
            ]
          ],
          note: "In a list, a comma before the last \"and\" is also right. After a very short opening, you may leave the comma out: On Monday I met Asha. At the top of a message, most people write \"Hi Joseph,\" with the comma only after the name."
        },
        {
          title: "Do not put a comma",
          cols: [
            "Where",
            "Example"
          ],
          rows: [
            [
              "Before \"that\"",
              "I think *that* he is right."
            ],
            [
              "Between the person and the verb",
              "*The man in the blue shirt is* my uncle."
            ],
            [
              "When the if part comes second",
              "Call me *if* you need help."
            ]
          ]
        }
      ],
      tip: "Common slip: a comma before \"that\". Write \"I think that she is at home\", with no comma.",
      try: [
        {
          q: "Which one is written correctly?",
          options: [
            "After the film, we had dinner.",
            "After the film we, had dinner.",
            "After, the film we had dinner."
          ],
          answer: 0,
          why: "\"After the film\" is the opening part, so the comma comes at the end of it."
        },
        {
          q: "Which one is written correctly?",
          options: [
            "My sister and her husband, live in Surat.",
            "My sister and her husband live in Surat."
          ],
          answer: 1,
          why: "Never put a comma between the people and their verb."
        },
        {
          q: "You thank your friend Asif in a message. Which one is written correctly?",
          options: [
            "Thanks Asif, for the lift.",
            "Thanks for the lift, Asif.",
            "Thanks for the, lift Asif."
          ],
          answer: 1,
          why: "The name of the person you speak to is cut off by a comma."
        }
      ]
    },
    {
      name: "When do I write an apostrophe (')?",
      say: [
        "Only for two things: letters are *left out*, or someone is the *owner*. It never shows more than one."
      ],
      tables: [
        {
          cols: [
            "Use",
            "Write",
            "What it means"
          ],
          rows: [
            [
              "Letters left out",
              "I*'*m, don*'*t, we*'*ll",
              "I am, do not, we will"
            ],
            [
              "One owner",
              "my sister*'*s room",
              "the room of my sister"
            ],
            [
              "More than one owner",
              "my parents*'* house",
              "the house of my parents"
            ],
            [
              "Owners with no -s",
              "the children*'*s toys",
              "the toys of the children"
            ]
          ]
        },
        {
          title: "More than one: no apostrophe",
          cols: [
            "One",
            "Two or more"
          ],
          rows: [
            [
              "a photo",
              "two photo*s*"
            ],
            [
              "a TV",
              "two TV*s*"
            ],
            [
              "the Sharma family",
              "the Sharma*s*"
            ]
          ]
        }
      ],
      not: {
        wrong: "We have two dog's.",
        right: "We have two dogs."
      },
      try: [
        {
          q: "We ate six ___.",
          options: [
            "banana's",
            "bananas'",
            "bananas"
          ],
          answer: 2,
          why: "More than one only adds -s. Nobody is the owner of anything here."
        },
        {
          q: "This is my ___ car. He drives it every day.",
          options: [
            "father's",
            "fathers"
          ],
          answer: 0,
          why: "The car belongs to one father, so: father's."
        },
        {
          q: "What does the apostrophe do in \"didn't\"?",
          options: [
            "It shows an owner.",
            "It shows that a letter is left out.",
            "It shows more than one."
          ],
          answer: 1,
          why: "\"Did not\" loses its last o, and the apostrophe takes its place."
        }
      ]
    },
    {
      name: "its or it's? your or you're?",
      say: [
        "Open the short form and read it aloud. *It's* = it is, or it has. *You're* = you are. If that fits, write the apostrophe. If not, write *its* or *your*."
      ],
      tables: [
        {
          cols: [
            "Short form of two words",
            "Whose is it?"
          ],
          rows: [
            [
              "*It's* cold today. (it is)",
              "The dog hurt *its* leg."
            ],
            [
              "*You're* late. (you are)",
              "Is this *your* bag?"
            ],
            [
              "*They're* asleep. (they are)",
              "I like *their* garden."
            ],
            [
              "*Who's* that? (who is)",
              "*Whose* shoes are these?"
            ],
            [
              "*Let's* go. (let us)",
              "(no owner word)"
            ]
          ],
          note: "\"There\" is about a place, or it starts \"there is\": Sit there. There is a bank near here. \"Lets\" means allows: she lets me drive."
        }
      ],
      not: {
        wrong: "The bird is in it's nest.",
        right: "The bird is in its nest."
      },
      to: [
        "pronouns"
      ],
      try: [
        {
          q: "___ your turn to cook tonight.",
          options: [
            "Its",
            "It's"
          ],
          answer: 1,
          why: "\"It is your turn\" fits, so write the apostrophe."
        },
        {
          q: "Our neighbours have sold ___ car.",
          options: [
            "their",
            "there",
            "they're"
          ],
          answer: 0,
          why: "The car belongs to them: their. \"They are car\" does not fit."
        },
        {
          q: "I hope ___ feeling better.",
          options: [
            "your",
            "youre",
            "you're"
          ],
          answer: 2,
          why: "\"You are feeling better\" fits: you're."
        }
      ]
    },
    {
      name: "Which words do people mix up?",
      say: [
        "Some pairs sound or look almost the same. Your phone often does not mark the wrong one, because both are real words. Learn each one inside a short phrase."
      ],
      tables: [
        {
          cols: [
            "This one",
            "And this one"
          ],
          rows: [
            [
              "*to*: go to bed",
              "*too*: too hot; me too"
            ],
            [
              "*than*: older than me",
              "*then*: eat, then sleep"
            ],
            [
              "*lose*: lose your keys",
              "*loose*: a loose shirt"
            ],
            [
              "*quite*: quite good",
              "*quiet*: a quiet street"
            ],
            [
              "*accept*: accept a gift",
              "*except*: all except one"
            ],
            [
              "*weather*: hot weather",
              "*whether*: ask whether (if) it is open"
            ],
            [
              "*advice*: some good advice",
              "*advise*: I advise you to rest"
            ]
          ],
          note: "\"Lose\" sounds like LOOZ, and \"loose\" like LOOSS. \"Advice\" ends like \"ice\", and \"advise\" ends like \"eyes\"."
        }
      ],
      not: {
        wrong: "Take care, or you will loose your wallet.",
        right: "Take care, or you will lose your wallet."
      },
      try: [
        {
          q: "This tea is ___ sweet for me.",
          options: [
            "to",
            "too"
          ],
          answer: 1,
          why: "\"Too\" with two o's means more than you want."
        },
        {
          q: "Everyone came ___ Rohan.",
          options: [
            "accept",
            "expect",
            "except"
          ],
          answer: 2,
          why: "\"Except\" means but not. \"Accept\" means take something that is offered."
        },
        {
          q: "The doctor gave me some good ___.",
          options: [
            "advice",
            "advise"
          ],
          answer: 0,
          why: "After \"some good\" you need the thing, with c: advice. The action is \"advise\", with s."
        }
      ]
    },
    {
      name: "Is it one word or two?",
      say: [
        "Some words are said quickly together, so people join them. A few pairs exist in both ways, with two meanings: *every day* means each day, and *everyday* means usual."
      ],
      tables: [
        {
          cols: [
            "Always two or more words",
            "Always one word"
          ],
          rows: [
            [
              "a lot",
              "cannot"
            ],
            [
              "thank you",
              "tomorrow"
            ],
            [
              "at least",
              "already"
            ],
            [
              "up to",
              "myself"
            ],
            [
              "in front of",
              "without"
            ],
            [
              "in fact, in spite of",
              "instead"
            ]
          ]
        },
        {
          title: "Both exist",
          cols: [
            "Two words",
            "One word"
          ],
          rows: [
            [
              "I walk *every day*. (each day)",
              "my *everyday* shoes (usual)"
            ],
            [
              "He *may be* ill. (it is possible that he is)",
              "*Maybe* he is ill. (perhaps)"
            ],
            [
              "We are *all ready*. (all of us are ready)",
              "They have *already* left. (before now)"
            ]
          ]
        }
      ],
      not: {
        wrong: "Thankyou, I like it alot.",
        right: "Thank you, I like it a lot."
      },
      try: [
        {
          q: "We need ___ ten chairs.",
          options: [
            "atleast",
            "at least"
          ],
          answer: 1,
          why: "\"At least\" is always two words."
        },
        {
          q: "She drinks milk ___.",
          options: [
            "every day",
            "everyday"
          ],
          answer: 0,
          why: "It says how often: each day. So it is two words."
        },
        {
          q: "___ the shop is closed. Let me check.",
          options: [
            "May be",
            "May",
            "Maybe"
          ],
          answer: 2,
          why: "It means perhaps, and it starts the sentence: one word."
        }
      ]
    },
    {
      name: "Which spellings go wrong most?",
      say: [
        "These words are not spelled as they sound. Learn them by eye, a few at a time. The marked letters are the ones people miss."
      ],
      tables: [
        {
          cols: [
            "Write",
            "Remember"
          ],
          rows: [
            [
              "rec*ei*ve",
              "after c, e comes first"
            ],
            [
              "fr*ie*nd, bel*ie*ve",
              "no c before it, so i comes first"
            ],
            [
              "sep*a*rate",
              "\"a rat\" is inside it"
            ],
            [
              "defin*ite*ly",
              "\"finite\" is inside it"
            ],
            [
              "tomo*rr*ow",
              "one m, two r's"
            ],
            [
              "begi*nn*ing, o*cc*u*rr*ed",
              "two n's; two c's and two r's"
            ],
            [
              "a*dd*ress",
              "two d's, two s's"
            ],
            [
              "ne*c*e*ss*ary",
              "one c, two s's"
            ],
            [
              "unti*l*",
              "one l, but \"till\" has two"
            ]
          ]
        }
      ],
      not: {
        wrong: "I will send you my adress tommorow.",
        right: "I will send you my address tomorrow."
      },
      try: [
        {
          q: "Did you ___ my letter?",
          options: [
            "recieve",
            "receive",
            "receeve"
          ],
          answer: 1,
          why: "After c, the e comes before the i: receive."
        },
        {
          q: "We'll ___ come to the wedding.",
          options: [
            "definitely",
            "definately",
            "defiantly"
          ],
          answer: 0,
          why: "\"Finite\" is inside it: definitely. \"Defiantly\" is another word: it means \"refusing to obey\"."
        },
        {
          q: "Wait ___ I come back.",
          options: [
            "untill",
            "until"
          ],
          answer: 1,
          why: "\"Until\" has only one l at the end."
        }
      ]
    },
    {
      name: "How do I write to someone abroad?",
      say: [
        "Write full words, not chat forms. Write the *month as a word*, because 05/03 is 5 March in India and Britain, but May 3 in the USA."
      ],
      tables: [
        {
          title: "Full words",
          cols: [
            "Chat or office form",
            "Write"
          ],
          rows: [
            [
              "pls, plz",
              "please"
            ],
            [
              "u, r, ur",
              "you, are, your"
            ],
            [
              "tmrw, msg",
              "tomorrow, message"
            ],
            [
              "PFA",
              "I have attached the bill."
            ],
            [
              "revert back",
              "reply"
            ]
          ],
          note: "With close friends, short forms are fine."
        },
        {
          title: "Dates, times and money",
          cols: [
            "What",
            "Write"
          ],
          rows: [
            [
              "A date",
              "5 March 2027"
            ],
            [
              "A time",
              "3 pm, or 3:30 pm"
            ],
            [
              "A time for someone abroad",
              "3 pm Indian time"
            ],
            [
              "Money: 2,50,000 rupees",
              "INR 250,000"
            ]
          ],
          note: "Outside South Asia, most people do not know \"lakh\" and \"crore\"."
        }
      ],
      not: {
        wrong: "Pls tell ur flight time.",
        right: "Please tell me your flight time."
      },
      try: [
        {
          q: "You write to a friend in New York. Which date is clear?",
          options: [
            "07/08/2027",
            "7 August 2027",
            "7/8/27"
          ],
          answer: 1,
          why: "With only numbers, your friend will read July 8. The month as a word is clear to everyone."
        },
        {
          q: "How do you write 3 lakh for a reader in Germany?",
          options: [
            "300,000",
            "3,00,000",
            "3 L"
          ],
          answer: 0,
          why: "Outside South Asia, the digits go in groups of three."
        },
        {
          q: "You send a form to a hotel abroad. What do you write?",
          options: [
            "PFA the form.",
            "Pls find form.",
            "I have attached the form."
          ],
          answer: 2,
          why: "Full words are clear to everyone. Many people do not know \"PFA\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "Messages to friends",
      ex: [
        "Hi, Kabir. Are you free on Saturday?",
        "I'm on the bus. I'll be there in ten minutes.",
        "Thanks for dinner. It was lovely!",
        "Happy birthday, Neha!"
      ]
    },
    {
      name: "To a landlord, a school or a doctor",
      ex: [
        "The kitchen tap is leaking. Could you send someone today?",
        "My son has a fever, so he can't come to school.",
        "Please let me know when the doctor is free.",
        "I have attached a copy of the bill."
      ]
    },
    {
      name: "Travel and shops",
      ex: [
        "We're arriving on 12 May at 6 pm.",
        "I ordered two shirts, but I received only one.",
        "It's the wrong size. Can I return it?",
        "We need a room for two adults and a child."
      ]
    },
    {
      name: "At work",
      ex: [
        "Thank you for the update.",
        "I have a doctor's appointment, so I'll start at 11 am.",
        "The meeting is on Tuesday, 9 March.",
        "Your notes were a lot of help."
      ]
    }
  ],
  talk: {
    title: "A short talk in messages: a visit on Sunday",
    lines: [
      [
        "Ravi",
        "Hi*,* Leela*.* Are you at home on *Sunday?*"
      ],
      [
        "Leela",
        "Yes, *we're* at home. *It's* a holiday, so come for lunch!"
      ],
      [
        "Ravi",
        "Thank *you*. Can I bring my *cousins*? *They're* visiting from Goa."
      ],
      [
        "Leela",
        "Of course*.* Please let me know if they eat fish*.*"
      ],
      [
        "Ravi",
        "They eat *everything*. What is *your* new *address*?"
      ],
      [
        "Leela",
        "*It's* 14 Lake Road, near my *sister's* school."
      ],
      [
        "Ravi",
        "Great*.* *We'll* be there by 1 pm*.*"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Emails to clients and managers",
        r: "Capitals for names only, one full stop for each sentence, and full words. A small slip takes the reader away from what you say.",
        ex: [
          "Please send the report to my manager.",
          "I have attached the report."
        ]
      },
      {
        name: "Chat messages and tickets",
        r: "Two sentences need a full stop or a joining word between them. A comma alone cannot join them.",
        ex: [
          "The build failed. I am checking it.",
          "I have pushed the fix. Please review it."
        ]
      },
      {
        name: "Ending a request",
        r: "A direct question takes a question mark. \"Please let me know if\" starts a statement, so it ends with a full stop.",
        ex: [
          "Can you join the call?",
          "Please let me know if you can join the call."
        ]
      },
      {
        name: "More than one PR, API or laptop",
        r: "A plural takes no apostrophe. Keep the apostrophe for short forms and owners.",
        ex: [
          "Both APIs are down, and four PRs are open.",
          "I don't have Meera's number."
        ]
      },
      {
        name: "Words a spell-check will not catch",
        r: "Its and it's, lose and loose, then and than: both spellings are real words, so only you can catch the wrong one.",
        ex: [
          "It's late, and the server has lost its connection.",
          "We cannot afford to lose this client."
        ]
      },
      {
        name: "Numbers and money for readers abroad",
        r: "Group digits in threes and name the currency.",
        ex: [
          "The table has 1,250,000 rows.",
          "The budget is INR 1,250,000 (12.5 lakh)."
        ]
      },
      {
        name: "A document for a client or a codebase",
        r: "British and American spellings are both right. Follow your client or your codebase, and keep one style through the document.",
        ex: [
          "The colour of the badge has changed. (British)",
          "The color of the badge has changed. (American)"
        ]
      }
    ],
    no: [
      {
        name: "The right member of a word family",
        ex: "Thanks for the explanation.",
        t: "word-forms"
      },
      {
        name: "Commas around an extra fact",
        ex: "Asha, who joined in May, leads the team.",
        t: "who-which"
      },
      {
        name: "Joining two sentences with and, but, so",
        ex: "The build failed, so I am checking it.",
        t: "joining"
      },
      {
        name: "The apostrophe in five years' experience",
        ex: "I have five years' experience.",
        t: "noun-groups"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      what: "one sentence",
      small: "joining word",
      verb: "the next one"
    },
    frames: [
      {
        tab: "Full stop",
        blocks: [
          [
            "what",
            "the fix works."
          ],
          [
            "verb",
            "It is slow"
          ]
        ],
        end: ".",
        say: "The fix works. It is slow.",
        note: "Two sentences: a full stop between them, and a capital letter to start the second."
      },
      {
        tab: "but",
        blocks: [
          [
            "what",
            "the fix works,"
          ],
          [
            "small",
            "but"
          ],
          [
            "verb",
            "it is slow"
          ]
        ],
        end: ".",
        say: "The fix works, but it is slow.",
        note: "To join them, write a comma and a joining word: and, but, so. A comma alone cannot join: not \"works, it is slow\"."
      },
      {
        tab: "However",
        blocks: [
          [
            "what",
            "the fix works."
          ],
          [
            "small",
            "However,"
          ],
          [
            "verb",
            "it is slow"
          ]
        ],
        end: ".",
        say: "The fix works. However, it is slow.",
        note: "\"However\" cannot join. The full stop comes back, and a comma follows \"However\". Many write \"works, however it is slow\"."
      },
      {
        tab: "Although",
        blocks: [
          [
            "small",
            "although"
          ],
          [
            "what",
            "the fix works,"
          ],
          [
            "verb",
            "it is slow"
          ]
        ],
        end: ".",
        say: "Although the fix works, it is slow.",
        note: "An opening part takes a comma after it. \"Although\" joins the two halves, so this is one sentence again."
      }
    ]
  },
  form: [
    [
      "capital letter",
      "the first word, I, names, days, months, languages, countries, products",
      "On Monday I spoke to Meera in Hindi."
    ],
    [
      "end of a sentence",
      "one full stop or question mark, no space before it, one space after it",
      "The build passed. Can you check it?"
    ],
    [
      "question mark",
      "after a direct question only",
      "Can you join? Please tell me if you can join."
    ],
    [
      "comma",
      "after an opening part; between the items of a list; before and, but, so + a full sentence",
      "After the call, I fixed the bug, but one test still failed."
    ],
    [
      "apostrophe",
      "in short forms, and in 's for the owner; never for more than one",
      "It's Meera's laptop. We have two laptops."
    ],
    [
      "colon and semicolon",
      "colon: before a list or an explanation; semicolon: between two linked sentences",
      "We need two things: time and budget."
    ],
    [
      "sound alike",
      "its / it's, their / there / they're, your / you're, to / too, then / than",
      "They're in their seats over there. It's on its way."
    ],
    [
      "look alike",
      "lose (not keep) / loose (not tight), quite (fairly) / quiet (no noise), accept (take) / except (but not), weather (rain) / whether (if)",
      "Do not lose the key. This cable is loose."
    ],
    [
      "noun with c, verb with s",
      "advice / advise, practice / practise (British); also effect (the result) / affect (to change)",
      "Thank you for the advice. Please advise the team."
    ],
    [
      "one word or two",
      "two: a lot, thank you, at least, up to, as well, in front of. One: already, cannot, into. every day (how often) / everyday (usual); may be (verb) / maybe (perhaps)",
      "I check the logs every day. It is an everyday task."
    ],
    [
      "numbers",
      "one to nine in words, 10 and above in figures; digits grouped in threes",
      "three servers, 12 containers, 1,250,000 rows"
    ],
    [
      "British and American",
      "-our / -or, -re / -er, -ise / -ize, -lled / -led",
      "colour / color, centre / center, cancelled / canceled"
    ]
  ],
  rules: [
    {
      r: "A colon introduces a list or an explanation, and a full sentence comes before it. A semicolon joins two full sentences that belong together.",
      ex: [
        "We need three things: a laptop, a badge and VPN access.",
        "The cause is simple: the disk was full.",
        "The build passed; the deployment failed."
      ],
      not: "We need: a laptop, a badge and VPN access.",
      more: true
    },
    {
      r: "Put quotation marks around the exact words of a person or a screen. Do not use them to make a word look important.",
      ex: [
        "The page says \"Session expired\".",
        "Meera said, \"Ship it on Friday.\"",
        "Click \"Save\" and then close the tab."
      ],
      not: "Please \"do not\" restart the server.",
      more: true
    },
    {
      r: "In a sentence, write one to nine as words and 10 and above as figures. For readers abroad, group digits in threes and name the currency.",
      ex: [
        "We have three servers and 12 containers.",
        "The table has 1,250,000 rows.",
        "The budget is INR 1,250,000 (12.5 lakh)."
      ],
      more: true
    },
    {
      r: "For a length of time with a noun, the apostrophe goes after the s of a plural: two days' leave, three weeks' rent. With one, it goes before the s: a day's leave.",
      ex: [
        "I have taken two days' leave.",
        "We paid one month's rent."
      ],
      more: true
    },
    {
      r: "A name that ends in s usually takes 's, and you say the extra sound: Thomas's car. Some writers add only the apostrophe: Thomas' car. Both are right.",
      ex: [
        "We stayed at Thomas's flat."
      ],
      more: true
    },
    {
      r: "More look-alike pairs. \"Affect\" is usually the action, and \"effect\" is the result. In British spelling, \"practice\" is the thing and \"practise\" is the action.",
      ex: [
        "The heat affects my sleep.",
        "The tablet had no effect.",
        "I practise every morning. Practice helps."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "British or American spelling",
      cols: [
        "British",
        "American"
      ],
      rows: [
        [
          "colour, behaviour",
          "color, behavior",
          "-our and -or"
        ],
        [
          "centre, metre",
          "center, meter",
          "-re and -er"
        ],
        [
          "organise, analyse",
          "organize, analyze",
          "British also allows \"organize\", but not \"analyze\"."
        ],
        [
          "cancelled, travelling",
          "canceled, traveling",
          "Double l and single l"
        ],
        [
          "a licence, to license",
          "a license, to license",
          "British: c in the noun, s in the verb."
        ],
        [
          "a training programme",
          "a training program",
          "For software, write \"program\" in both."
        ]
      ],
      tip: "Both are right. Follow your client or your codebase, and keep one style through the document. This course writes British."
    }
  ],
  say: [
    {
      r: "Read your message aloud before you send it. Where your voice falls and stops, there is a full stop.",
      ex: [
        "The build failed. I am checking it.",
        "I have pushed the fix. Please review it."
      ]
    },
    {
      r: "Stress decides the double letter before -ed and -ing. When the stress is on the last part, the letter doubles: uh-KURD is \"occurred\", ri-FURD is \"referred\".",
      ex: [
        "The error occurred at night.",
        "She referred me to the docs.",
        "We are beginning the rollout."
      ]
    },
    {
      r: "When the stress comes earlier, the letter stays single: OF-uhd is \"offered\", di-VEL-uhpt is \"developed\", HAP-uhnd is \"happened\".",
      ex: [
        "They offered me the role.",
        "We developed it in a week.",
        "It happened twice."
      ]
    },
    {
      r: "\"It's\" and \"its\" sound the same, and so do \"they're\", \"their\" and \"there\". The ear cannot help, so test by reading the long form.",
      ex: [
        "It's on its way.",
        "They're in their seats over there."
      ]
    },
    {
      r: "The weak \"uh\" sound can be spelled with any vowel letter, so the ear cannot help: separate has \"par\", definitely has \"fin\", calendar has \"dar\".",
      ex: [
        "We keep the two logs separate.",
        "It is definitely on the calendar."
      ]
    }
  ],
  traps: [
    {
      wrong: "The company has changed it's name.",
      right: "The company has changed its name.",
      note: "\"It is name\" does not fit, so write \"its\", with no apostrophe. (Step 6)"
    },
    {
      wrong: "I called you, you did not answer.",
      right: "I called you, but you did not answer.",
      note: "A comma alone cannot join two sentences. Add a joining word, or write a full stop. (Step 3)"
    },
    {
      wrong: "We took many photo's at the wedding.",
      right: "We took many photos at the wedding.",
      note: "More than one takes -s, and no apostrophe. (Step 5)"
    },
    {
      wrong: "Please let me know if you are coming to dinner?",
      right: "Could you let me know if you are coming to dinner?",
      note: "\"Please let me know\" ends with a full stop. Only a real question, such as \"Could you\", takes \"?\". (Step 2)",
      habit: true
    },
    {
      wrong: "I need atleast two days, upto Friday.",
      right: "I need at least two days, up to Friday.",
      note: "\"At least\" and \"up to\" are always two words. (Step 8)",
      habit: true
    },
    {
      wrong: "Kindly revert back by Monday.",
      right: "Please reply by Monday.",
      note: "In India \"revert\" means reply. Elsewhere it means go back to how things were, so say \"reply\". (Step 10)",
      habit: true
    },
    {
      wrong: "My house is bigger then yours.",
      right: "My house is bigger than yours.",
      note: "To compare, write \"than\". \"Then\" is about time. (Step 7)"
    },
    {
      wrong: "I recieved your gift. Thankyou!",
      right: "I received your gift. Thank you!",
      note: "After c, the e comes first. And \"thank you\" is two words. (Step 9)"
    },
    {
      wrong: "The rent is Rs 1,20,000 a year.",
      right: "The rent is INR 120,000 a year.",
      note: "For Indian readers the usual form is right. Readers abroad group the digits in threes. (Step 10)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      q: "Which one is written correctly?",
      options: [
        "on monday i spoke to Vidya in english.",
        "On Monday I spoke to Vidya in English.",
        "On monday I spoke to vidya in English.",
        "On Monday I Spoke to Vidya in English."
      ],
      answer: 1,
      why: "Capitals go on the first word, \"I\", names, days and languages. A verb like \"spoke\" gets none.",
      step: 1
    },
    {
      t: "fill",
      stage: 2,
      q: "Keep the charger in your bag. Do not ___ it. (lose / loose)",
      answers: [
        "lose"
      ],
      why: "\"Lose\" with one o means not keep. \"Loose\" means not tight.",
      step: 7
    },
    {
      t: "choose",
      stage: 1,
      step: 6,
      q: "The dog can walk now, but ___ leg still hurts.",
      options: [
        "its",
        "it's",
        "its'"
      ],
      answer: 0,
      why: "\"It is leg\" does not fit, so this is the owner form: its, with no apostrophe."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I go for a walk everyday before breakfast.",
      answers: [
        "I go for a walk every day before breakfast.",
        "Every day I go for a walk before breakfast."
      ],
      why: "How often takes two words: every day. One word, \"everyday\", means usual: everyday clothes."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "This",
        "bag",
        "is",
        "heavy",
        "to",
        "carry."
      ],
      gap: 3,
      word: "too",
      options: [
        "too",
        "to",
        "two"
      ],
      why: "\"Too\" with two o's means more than is good: too heavy."
    },
    {
      t: "choose",
      stage: 2,
      step: 3,
      q: "Which one is written correctly?",
      options: [
        "My sister called, she is coming tonight.",
        "My sister called she is coming tonight.",
        "My sister called. She is coming tonight."
      ],
      answer: 2,
      why: "These are two full sentences. A comma alone cannot join them, so use a full stop."
    },
    {
      t: "fill",
      stage: 2,
      step: 7,
      q: "The new flat is bigger ___ the old one. (then / than)",
      answers: [
        "than"
      ],
      why: "To compare, use \"than\". \"Then\" is about time: first this, then that."
    },
    {
      t: "place",
      stage: 2,
      step: 6,
      words: [
        "The",
        "children",
        "have",
        "finished",
        "homework",
        "for",
        "today."
      ],
      gap: 4,
      word: "their",
      options: [
        "their",
        "there",
        "they're"
      ],
      why: "The homework belongs to them, so: their. \"There\" is a place, and \"they're\" is \"they are\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "Which one is written correctly?",
      options: [
        "We invited ten guest's to Farah's party.",
        "We invited ten guests to Farahs party.",
        "We invited ten guests to Farah's party."
      ],
      answer: 2,
      why: "\"Guests\" is more than one, so no apostrophe. The party belongs to Farah, so: Farah's."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "Thanks alot. Pls revert back by Friday.",
      answers: [
        "Thanks a lot. Please reply by Friday.",
        "Thanks a lot. Please get back to me by Friday.",
        "Thanks a lot. Please respond by Friday.",
        "Thanks a lot. Please let me know by Friday.",
        "Thank you. Please reply by Friday.",
        "Thanks a lot. Please get back to us by Friday.",
        "Thank you. Please get back to me by Friday."
      ],
      why: "\"A lot\" is two words. In a work email write \"please\" in full, and say \"reply\", not \"revert back\".",
      step: 10
    },
    {
      t: "choose",
      stage: 2,
      q: "Which one is written correctly?",
      options: [
        "It's late, so you're going to miss the bus.",
        "It's late, so your going to miss the bus.",
        "Its late, so your going to miss the bus.",
        "Its late, so you're going to miss the bus."
      ],
      answer: 0,
      why: "Read them in full: \"it is late\" and \"you are going\" both fit, so both take the apostrophe.",
      step: 6
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "Please advice weather we should except the offer.",
      answers: [
        "Please advise whether we should accept the offer.",
        "Please advise us whether we should accept the offer.",
        "Please advise if we should accept the offer.",
        "Please advise us if we should accept the offer."
      ],
      why: "The verb is \"advise\", with s. \"Whether\" means if, and \"accept\" means take."
    },
    {
      t: "match",
      stage: 1,
      step: 5,
      left: [
        "full stop",
        "comma",
        "question mark",
        "apostrophe"
      ],
      right: [
        "ends a line that tells something",
        "follows an opening part",
        "ends a real question",
        "shows an owner or letters left out"
      ],
      why: "Each mark has its own job. An apostrophe never makes a plural."
    },
    {
      t: "choose",
      stage: 2,
      q: "Which one is written correctly?",
      options: [
        "Please let me know if you can join the call.",
        "Please let me know if you can join the call?",
        "Please let me know, if you can join the call?"
      ],
      answer: 0,
      why: "It starts with \"Please let me know\", so it is a request and ends with a full stop.",
      step: 2
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "The",
        "train",
        "was",
        "late,",
        "we",
        "took",
        "a",
        "taxi."
      ],
      gap: 4,
      word: "so",
      options: [
        "so",
        "however",
        "then"
      ],
      why: "A comma needs a joining word to join two sentences: and, but, so. \"However\" and \"then\" cannot join."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Lets ask who's umbrella this is.",
      answers: [
        "Let's ask whose umbrella this is."
      ],
      why: "\"Let us ask\" fits, so write the apostrophe. \"Who is umbrella\" does not fit, so write \"whose\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "There are two ___ outside the bank. (ATM)",
      answers: [
        "ATMs"
      ],
      why: "More than one takes -s with no apostrophe, even after capital letters: ATMs."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "This is my ___ room, not mine. She is at college. (sister)",
      answers: [
        "sister's"
      ],
      why: "The room belongs to one sister, so the owner form: sister's."
    },
    {
      t: "choose",
      stage: 2,
      step: 9,
      q: "The accident ___ at two in the morning.",
      options: [
        "occured",
        "ocurred",
        "occurred"
      ],
      answer: 2,
      why: "\"Occurred\" has two c's and two r's. A simpler word is \"happened\"."
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I recieved two seperate emails about this.",
      answers: [
        "I received two separate emails about this."
      ],
      why: "After c it is \"ei\": received. \"Separate\" has \"par\" in the middle.",
      step: 9
    },
    {
      t: "choose",
      stage: 2,
      q: "Which one is written correctly?",
      options: [
        "We need: a laptop, a badge and VPN access.",
        "We need three things: a laptop, a badge and VPN access.",
        "We need three things; a laptop, a badge and VPN access."
      ],
      answer: 1,
      why: "A colon introduces the list, and a full sentence must stand before it."
    },
    {
      t: "match",
      stage: 2,
      left: [
        "colour",
        "centre",
        "organise",
        "cancelled",
        "a licence"
      ],
      right: [
        "color",
        "center",
        "organize",
        "canceled",
        "a license"
      ],
      why: "British on the left, American on the right. Both are right. Keep one style in a document."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "My parents got married in the ___. (the years 1990 to 1999)",
      answers: [
        "1990s",
        "nineties",
        "90s",
        "nineteen nineties"
      ],
      why: "More than one year, so -s with no apostrophe: the 1990s."
    },
    {
      t: "choose",
      stage: 3,
      q: "A client in London will read your budget line. Which is clearest for them?",
      options: [
        "The budget is INR 1,250,000.",
        "The budget is Rs 12,50,000.",
        "The budget is 12.5 L rupees."
      ],
      answer: 0,
      why: "Readers abroad group digits in threes and do not use \"lakh\" or \"L\".",
      step: 10
    },
    {
      t: "fix",
      stage: 2,
      wrong: "I will be on leave for atleast two days, upto Wednesday.",
      answers: [
        "I will be on leave for at least two days, up to Wednesday.",
        "I will be on leave for at least two days, until Wednesday.",
        "I will be on leave for at least two days, up until Wednesday.",
        "I will be on leave for at least two days, till Wednesday."
      ],
      why: "\"At least\" and \"up to\" are always two words.",
      step: 8
    },
    {
      t: "dictate",
      stage: 2,
      step: 6,
      say: "It's on its way to my uncle's house.",
      why: "The first is \"it is\", so it takes the apostrophe. The second is the owner word. \"Uncle's\" shows the owner of the house."
    },
    {
      t: "fix",
      stage: 3,
      step: 6,
      wrong: "Its a small hotel, the owners have not changed there menu in two year's.",
      answers: [
        "It's a small hotel. The owners have not changed their menu in two years.",
        "It's a small hotel, and the owners have not changed their menu in two years.",
        "It's a small hotel, but the owners have not changed their menu in two years.",
        "It's a small hotel. The owners have not changed their menu for two years.",
        "It's a small hotel, and the owners have not changed their menu for two years.",
        "It's a small hotel, but the owners have not changed their menu for two years."
      ],
      why: "\"It is\" fits, so \"It's\". Two sentences need a full stop or a joining word. \"Their\" is the owner word, and a plural takes no apostrophe."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A chat message to a client. Write it again in full words, with a capital letter and a full stop.",
      plain: "pls chk the doc n tell me if u r ok with it",
      answers: [
        "Please check the document and tell me if you are happy with it.",
        "Please check the document and let me know if you are OK with it."
      ],
      need: [
        {
          label: "\"Please\" in full",
          re: "\\bplease\\b"
        },
        {
          label: "\"you\" in full",
          re: "\\b(you|your)\\b"
        }
      ],
      avoid: [
        {
          label: "Full words, not short forms like \"pls\" and \"chk\"",
          any: [
            "pls",
            "chk",
            "plz",
            "u",
            "r",
            "n"
          ]
        }
      ],
      bad: [
        "pls chk the doc n tell me if u r ok with it",
        "Please chk the doc n tell me if u r ok with it.",
        "Pls check the document and tell me if you are ok with it."
      ],
      why: "A client reads short forms as hurry or carelessness. Full words cost you five seconds.",
      step: 10
    },
    {
      t: "choose",
      stage: 3,
      q: "Which message is ready to send to a client?",
      options: [
        "Hi Anna, the report is ready, I have attached it, please check by Friday.",
        "Hi Anna, The Report is ready. I have attached it. Could you check it by friday?",
        "Hi Anna, the report is ready. I have attached it. Could you check it by Friday?"
      ],
      answer: 2,
      why: "Three sentences, three end marks. Capitals only on the names and the day.",
      step: 3
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "The guest's are here, but Meeras train is late.",
      answers: [
        "The guests are here, but Meera's train is late."
      ],
      why: "\"Guests\" is more than one, so no apostrophe. The train is Meera's, so her name takes one."
    },
    {
      t: "choose",
      stage: 2,
      step: 1,
      q: "\"we are going to goa in summer.\" Which words need a capital letter?",
      options: [
        "goa and summer",
        "we, goa and summer",
        "we and goa"
      ],
      answer: 2,
      why: "\"We\" is the first word, and Goa is a name. A season takes no capital."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "Tuesday",
        "manager",
        "Tamil",
        "Diwali"
      ],
      right: [
        "a day: capital",
        "a job: no capital",
        "a language: capital",
        "a festival: capital"
      ],
      why: "Names of days, languages and festivals take a capital. A job does not."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Which one is written correctly?",
      options: [
        "I asked her where she was going.",
        "I asked her where she was going?"
      ],
      answer: 0,
      why: "\"I asked her\" tells what happened, so the line ends with a full stop."
    },
    {
      t: "order",
      stage: 2,
      step: 2,
      tiles: [
        "please",
        "let",
        "me",
        "know",
        "when",
        "you",
        "get",
        "home"
      ],
      answers: [
        "Please let me know when you get home."
      ],
      also: [
        "When you get home please let me know."
      ],
      why: "This line starts with \"Please let me know\", so it ends with a full stop, not a question mark."
    },
    {
      t: "place",
      stage: 2,
      step: 3,
      words: [
        "I",
        "was",
        "tired,",
        "I",
        "still",
        "went",
        "to",
        "the",
        "party."
      ],
      gap: 3,
      word: "but",
      options: [
        "but",
        "however",
        "then"
      ],
      why: "A comma needs a joining word after it, and \"but\" shows the surprise. \"However\" would need a new sentence."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "Which one is written correctly?",
      options: [
        "When the rain stopped we, went out.",
        "When the rain stopped, we went out.",
        "When, the rain stopped we went out."
      ],
      answer: 1,
      why: "The opening part is \"When the rain stopped\", so the comma comes after it."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "Which one needs no comma?",
      options: [
        "I hope that you like it",
        "When the film ended we went home",
        "We bought milk bread and eggs"
      ],
      answer: 0,
      why: "There is no comma before \"that\". The others need one after \"ended\" and after \"milk\"."
    },
    {
      t: "match",
      stage: 2,
      step: 4,
      left: [
        "After lunch, we slept.",
        "I need salt, oil and rice.",
        "He ran, but he missed the bus.",
        "Good morning, Anita."
      ],
      right: [
        "after an opening part",
        "between things in a list",
        "before \"but\" and a new sentence",
        "before the name of the person you greet"
      ],
      why: "These are the four main places for a comma."
    },
    {
      t: "dictate",
      stage: 2,
      step: 4,
      say: "After dinner, we went for a walk.",
      why: "You hear a small break after \"dinner\". That is where the comma goes."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "Inspite of the traffic, we were on time.",
      answers: [
        "In spite of the traffic, we were on time.",
        "Despite the traffic, we were on time.",
        "We were on time in spite of the traffic.",
        "We were on time despite the traffic."
      ],
      why: "\"In spite of\" is three words. \"Despite\" is one word, and it takes no \"of\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "___ she is asleep. Call her later. (maybe / may be)",
      answers: [
        "Maybe"
      ],
      why: "It means perhaps, so it is one word."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "She ___ asleep. Call her later. (maybe / may be)",
      answers: [
        "may be"
      ],
      why: "Here \"be\" is the verb of the sentence, so there are two words."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "My freind lives in a diffrent city.",
      answers: [
        "My friend lives in a different city."
      ],
      why: "\"Friend\" has i before e. \"Different\" has an e after the two f's."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "Today is Monday. ___ is Tuesday.",
      answers: [
        "Tomorrow"
      ],
      why: "One m, two r's: tomorrow."
    },
    {
      t: "choose",
      stage: 1,
      step: 10,
      q: "You write \"05/03/2027\" to a hotel in Chicago. Which day will they think you mean?",
      options: [
        "5 March",
        "May 3"
      ],
      answer: 1,
      why: "In the USA the month comes first. Write \"5 March 2027\", and nobody can get it wrong."
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Write a message to a friend who lives abroad. Invite your friend to a family event: say what it is, the date and time, and the place. Ask one question.",
      min: 4,
      checklist: [
        "Capitals on the first word, \"I\", names, days and months only",
        "One mark at the end of each sentence, and no comma between two sentences",
        "The month as a word, and full words, not \"pls\" or \"u\""
      ],
      model: "Hi, Joseph. My sister's wedding is on Sunday, 14 February 2027. It's at my parents' house in Kochi, and lunch starts at 1 pm. Everyone would love to see you. Can you come? Please let me know by the end of December."
    },
    {
      kind: "write",
      ask: "A teammate drafted this for a client: \"hi anna pls find the report its ready\". Write it properly in three or four sentences, with one clear request.",
      min: 3,
      checklist: [
        "Capitals on the first word, names and days only",
        "One end mark for each sentence, and no comma between two sentences",
        "\"It's\" only where \"it is\" fits, and full words in place of \"pls\""
      ],
      model: "Hi Anna, the report is ready, and I have attached it. It's shorter than the last one, and its summary is on the first page. Could you review it by Friday? Please let me know if you would like any changes."
    }
  ],
  probe: [
    6,
    11,
    12
  ],
  see: [
    "u:wr-punctuation",
    "u:wr-dates-numbers",
    "u:wr-chat",
    "l:spelling",
    "l:spelling-british-american",
    "l:homophones",
    "l:confusing-pairs",
    "t:word-forms",
    "t:noun-groups",
    "t:joining",
    "t:indirect-q"
  ],
  advPractice: [
    21,
    22
  ]
};
