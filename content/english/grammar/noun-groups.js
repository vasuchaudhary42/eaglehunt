// Grammar topic "noun-groups". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "noun-groups",
  name: "Compound nouns and noun groups",
  title: "release notes, a two-day workshop, five years' experience",
  level: "next",
  needs: [
    "nouns"
  ],
  hook: "The last noun is the thing. The words before it only say what kind, so they usually take no -s: a bus ticket, two bus tickets, a two-day trip.",
  use: "To name things in few words, as people do every day: a train ticket, a ten-minute walk, a six-year-old boy, five years of experience.",
  glance: {
    cols: [
      "You mean",
      "Say",
      "Not"
    ],
    rows: [
      [
        "a ticket for the bus",
        "a *bus ticket*",
        "a ticket bus"
      ],
      [
        "a rack for shoes",
        "a *shoe rack*",
        "a shoes rack"
      ],
      [
        "a trip of two days",
        "a *two-day* trip",
        "a two days trip"
      ],
      [
        "a boy, six years old",
        "a *six-year-old* boy",
        "a six years old boy"
      ],
      [
        "you have worked for five years",
        "five years *of* experience",
        "a five years experience"
      ],
      [
        "the car that Meera owns",
        "*Meera's* car",
        "Meera car"
      ],
      [
        "tea in a cup",
        "a cup *of* tea",
        "a tea cup (the cup only)"
      ]
    ]
  },
  steps: [
    {
      name: "A bus ticket or a ticket bus? Which word comes last?",
      say: [
        "When two nouns stand together, the *last one is the thing*. The first one only says what kind. So a bus ticket is a ticket, not a bus."
      ],
      tables: [
        {
          cols: [
            "Say",
            "It is a kind of",
            "What kind?"
          ],
          rows: [
            [
              "a *kitchen* door",
              "door",
              "the one in the kitchen"
            ],
            [
              "a *car* key",
              "key",
              "for a car"
            ],
            [
              "*tomato* soup",
              "soup",
              "made from tomatoes"
            ],
            [
              "a *train* driver",
              "driver",
              "drives a train"
            ],
            [
              "a *birthday* cake",
              "cake",
              "for a birthday"
            ]
          ]
        },
        {
          title: "Change the order, and the meaning changes",
          cols: [
            "Say",
            "What it is"
          ],
          rows: [
            [
              "a *flower* garden",
              "a garden with flowers"
            ],
            [
              "a *garden* flower",
              "a flower that grows in gardens"
            ]
          ]
        }
      ],
      not: {
        wrong: "I lost my card bank.",
        right: "I lost my bank card."
      },
      try: [
        {
          q: "What is \"a school bus\"?",
          options: [
            "a kind of school",
            "a kind of bus"
          ],
          answer: 1,
          why: "The last noun is the thing. \"School\" only says what kind of bus."
        },
        {
          q: "You want juice made from mangoes. Ask for ___.",
          options: [
            "mango juice",
            "juice mango"
          ],
          answer: 0,
          why: "The thing is juice, so \"juice\" comes last."
        },
        {
          q: "Which one can you eat?",
          options: [
            "a biscuit tin",
            "a lunch box",
            "a chocolate biscuit"
          ],
          answer: 2,
          why: "The last noun is the thing, and here it is \"biscuit\". A biscuit tin is only a tin."
        }
      ]
    },
    {
      name: "Is it a shoe shop or a shoes shop?",
      say: [
        "The first noun usually takes *no -s*, even when you mean many. For more than one, put the -s on the *last* noun only."
      ],
      tables: [
        {
          cols: [
            "You mean",
            "One",
            "More than one"
          ],
          rows: [
            [
              "a shop that sells shoes",
              "a *shoe* shop",
              "two shoe shop*s*"
            ],
            [
              "a brush for teeth",
              "a *tooth*brush",
              "two toothbrush*es*"
            ],
            [
              "a list of guests",
              "a *guest* list",
              "two guest list*s*"
            ],
            [
              "a stand for books",
              "a *book* stand",
              "two book stand*s*"
            ]
          ]
        },
        {
          title: "A few first nouns keep their -s",
          cols: [
            "Word",
            "Example"
          ],
          rows: [
            [
              "clothes",
              "a *clothes* shop"
            ],
            [
              "sports",
              "*sports* shoes"
            ],
            [
              "sales",
              "the *sales* team"
            ],
            [
              "savings",
              "a *savings* account"
            ]
          ]
        }
      ],
      not: {
        wrong: "We need two rooms keys.",
        right: "We need two room keys."
      },
      to: [
        "nouns"
      ],
      try: [
        {
          q: "There are three ___ on this road.",
          options: [
            "shoes shops",
            "shoe shops",
            "shoes shop"
          ],
          answer: 1,
          why: "\"Shoe\" only says what kind, so it has no -s. \"Shops\" is the thing, so it takes it."
        },
        {
          q: "Where is my ___?",
          options: [
            "toothbrush",
            "teethbrush"
          ],
          answer: 0,
          why: "It cleans many teeth, but the first part stays in the form for one."
        },
        {
          q: "I bought this cricket bat in a ___ shop.",
          options: [
            "sport",
            "sports"
          ],
          answer: 1,
          why: "\"Sports\" is one of the few first words that keep their -s."
        }
      ]
    },
    {
      name: "A two-day trip or a two days trip?",
      say: [
        "When a number and a word like day, hour, rupee or page stand *before* a noun, they take *no -s*. In writing, join them with a small line, a hyphen: two-day."
      ],
      tables: [
        {
          cols: [
            "It lasts, costs or has",
            "Say"
          ],
          rows: [
            [
              "two days",
              "a *two-day* trip"
            ],
            [
              "ten minutes",
              "a *ten-minute* walk"
            ],
            [
              "three hours",
              "a *three-hour* film"
            ],
            [
              "500 rupees",
              "a *500-rupee* note"
            ],
            [
              "two bedrooms",
              "a *two-bedroom* flat"
            ],
            [
              "five members",
              "a *five-member* family"
            ]
          ],
          note: "More than one? The -s goes on the last noun: two three-hour films."
        }
      ],
      not: {
        wrong: "It is a three hours film.",
        right: "It is a three-hour film."
      },
      try: [
        {
          q: "Can you change a ___ note?",
          options: [
            "100-rupee",
            "100-rupees"
          ],
          answer: 0,
          why: "\"Rupee\" stands before the noun \"note\", so it has no -s."
        },
        {
          q: "We live in a ___ building.",
          options: [
            "four-floors",
            "four-floor"
          ],
          answer: 1,
          why: "The noun \"building\" follows, so \"floor\" has no -s."
        },
        {
          q: "She read a ___ book in one day.",
          options: [
            "300-page",
            "300-pages",
            "300 pages"
          ],
          answer: 0,
          why: "\"Page\" only describes the book: no -s, and a small line joins it to the number."
        }
      ]
    },
    {
      name: "When do I keep the -s? The trip is two days long",
      say: [
        "If *no noun follows*, the words are normal again: use the -s, and no small line. This is the case after is, lasts, takes, costs and has."
      ],
      tables: [
        {
          cols: [
            "Before a noun: no -s",
            "No noun after it: -s"
          ],
          rows: [
            [
              "It is a *two-day* trip.",
              "The trip lasts *two days*."
            ],
            [
              "It is a *ten-minute* walk.",
              "The walk takes *ten minutes*."
            ],
            [
              "It is a *five-member* family.",
              "The family has *five members*."
            ],
            [
              "It is a *300-rupee* ticket.",
              "The ticket costs *300 rupees*."
            ]
          ],
          note: "Look at the next word. Is it a noun? No -s. Is it the end, or another kind of word? Use -s."
        }
      ],
      not: {
        wrong: "The film is three hour long.",
        right: "The film is three hours long."
      },
      try: [
        {
          q: "The class lasts ___.",
          options: [
            "forty minutes",
            "forty-minute"
          ],
          answer: 0,
          why: "No noun follows, so the word takes its normal -s."
        },
        {
          q: "We had a ___ class today.",
          options: [
            "forty minutes",
            "forty-minute"
          ],
          answer: 1,
          why: "The noun \"class\" follows, so there is no -s."
        },
        {
          q: "This phone cost me ___.",
          options: [
            "nine-thousand-rupee",
            "nine thousand rupees"
          ],
          answer: 1,
          why: "It stands at the end, with no noun after it, so \"rupees\" takes -s."
        }
      ]
    },
    {
      name: "How do I say age? a six-year-old boy",
      say: [
        "After am, is or are, say *six years old*. Before a noun, say *six-year-old*, with no -s. You can also use it alone: a six-year-old."
      ],
      tables: [
        {
          cols: [
            "After am, is, are",
            "Before a noun"
          ],
          rows: [
            [
              "Her son is six *years* old.",
              "She has a six-*year*-old son."
            ],
            [
              "This house is ninety *years* old.",
              "It is a ninety-*year*-old house."
            ],
            [
              "The puppies are two *months* old.",
              "They are two-*month*-old puppies."
            ],
            [
              "He is six *years* old.",
              "He is a six-*year*-old."
            ]
          ],
          note: "For many children: \"This game is for six-year-olds.\" Here the -s goes at the very end."
        }
      ],
      not: {
        wrong: "I have a ten years old car.",
        right: "I have a ten-year-old car."
      },
      to: [
        "be"
      ],
      try: [
        {
          q: "My niece is ___.",
          options: [
            "four-year-old",
            "four years old"
          ],
          answer: 1,
          why: "No noun follows, so say it the normal way, with -s."
        },
        {
          q: "They live in a ___ house.",
          options: [
            "fifty-year-old",
            "fifty-years-old",
            "fifty years old"
          ],
          answer: 0,
          why: "The noun \"house\" follows, so \"year\" has no -s."
        },
        {
          q: "The baby is only three ___ old.",
          options: [
            "week",
            "weeks"
          ],
          answer: 1,
          why: "After \"is\", the word takes its normal -s: three weeks old."
        }
      ]
    },
    {
      name: "Five years experience? How do I say it right?",
      say: [
        "We do not usually count experience, leave, notice or work. So say *of*: five years *of* experience, with no \"a\" in front. In writing, *five years' experience* is also right."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Also right in writing"
          ],
          rows: [
            [
              "five years *of* experience",
              "five years*'* experience"
            ],
            [
              "two days *of* leave",
              "two days*'* leave"
            ],
            [
              "one month *of* notice",
              "one month*'s* notice"
            ],
            [
              "three hours *of* work",
              "three hours*'* work"
            ]
          ]
        },
        {
          title: "Can you count the last noun?",
          cols: [
            "Yes: a + no -s",
            "No: of, and no \"a\""
          ],
          rows: [
            [
              "*a* two-week holiday",
              "two weeks *of* rest"
            ],
            [
              "*a* three-hour job",
              "three hours *of* work"
            ]
          ],
          note: "With leave and notice, \"a two-day leave\" and \"a two-week notice\" are also right, mostly in American English. But never \"a\" and -s together: \"a two days leave\"."
        }
      ],
      not: {
        wrong: "I have a five years experience.",
        right: "I have five years of experience."
      },
      to: [
        "nouns"
      ],
      try: [
        {
          q: "She has ten years ___ experience as a nurse.",
          options: [
            "of",
            "for",
            "with"
          ],
          answer: 0,
          why: "You cannot count experience, so \"of\" joins the number of years to it."
        },
        {
          q: "My uncle took ___.",
          options: [
            "a two weeks leave",
            "two weeks of leave"
          ],
          answer: 1,
          why: "\"A\" and \"weeks\" do not go together here. Use \"of\", with no \"a\": two weeks of leave."
        },
        {
          q: "We had ___ of rain last night.",
          options: [
            "a six hours",
            "six hours"
          ],
          answer: 1,
          why: "Rain is not something you count, so there is no \"a\" before the number."
        }
      ]
    },
    {
      name: "Meera's car or a car key: when do I use 's?",
      say: [
        "Ask: *whose* is it, or *what kind* is it? If it belongs to a person, use *'s*. If the first word only says what kind, put the two nouns side by side."
      ],
      tables: [
        {
          cols: [
            "Whose? 's",
            "What kind? No 's"
          ],
          rows: [
            [
              "*Meera's* car",
              "a *sports* car"
            ],
            [
              "*my father's* shop",
              "a *sweet* shop"
            ],
            [
              "*the doctor's* pen",
              "a *ball* pen"
            ],
            [
              "*the dog's* bowl",
              "a *soup* bowl"
            ]
          ],
          note: "Some things for people keep 's in the name: children's clothes, a women's magazine."
        }
      ],
      not: {
        wrong: "We met at Sana house.",
        right: "We met at Sana's house."
      },
      to: [
        "nouns"
      ],
      try: [
        {
          q: "I left my book in ___ car.",
          options: [
            "Rahul",
            "Rahul's"
          ],
          answer: 1,
          why: "The car belongs to Rahul, so he takes 's."
        },
        {
          q: "Please bring a ___ from the kitchen.",
          options: [
            "soup's spoon",
            "soup spoon"
          ],
          answer: 1,
          why: "The spoon does not belong to the soup. It is a kind of spoon, so no 's."
        },
        {
          q: "Is that ___ phone?",
          options: [
            "your sister",
            "your sister's"
          ],
          answer: 1,
          why: "You ask whose phone it is, so use 's."
        }
      ]
    },
    {
      name: "A cup of tea or a tea cup?",
      say: [
        "Use *of* for what is inside, for an amount, and for a group. Two nouns together name only the empty thing or the kind."
      ],
      tables: [
        {
          cols: [
            "With of: what is in it",
            "Two nouns: the thing itself"
          ],
          rows: [
            [
              "a cup *of* tea (you drink it)",
              "a *tea cup* (you wash it)"
            ],
            [
              "a bottle *of* water",
              "a *water bottle*"
            ],
            [
              "a glass *of* juice",
              "a *juice glass*"
            ],
            [
              "a box *of* matches",
              "a *matchbox*"
            ]
          ]
        },
        {
          title: "Also with of",
          cols: [
            "What",
            "Example"
          ],
          rows: [
            [
              "an amount",
              "a kilo *of* onions, a piece *of* cake"
            ],
            [
              "a group",
              "a bunch *of* flowers, a list *of* names"
            ],
            [
              "a part",
              "the end *of* the lane"
            ]
          ]
        }
      ],
      not: {
        wrong: "I drank a tea cup this morning.",
        right: "I drank a cup of tea this morning."
      },
      try: [
        {
          q: "I am so tired. I need ___.",
          options: [
            "a coffee cup",
            "a cup of coffee"
          ],
          answer: 1,
          why: "You want the drink, not the empty cup, so say \"of\"."
        },
        {
          q: "She cut me ___.",
          options: [
            "a piece of cake",
            "a cake piece"
          ],
          answer: 0,
          why: "A piece is an amount of the cake, so it takes \"of\"."
        },
        {
          q: "There is nothing in this ___. Can you fill it?",
          options: [
            "bottle of water",
            "water bottle"
          ],
          answer: 1,
          why: "It is empty, so you mean the bottle itself."
        }
      ]
    },
    {
      name: "Where do a, an and the go?",
      say: [
        "The whole group needs *a, an, the* or *my*, and it goes at the very front. It belongs to the last noun. Choose *a* or *an* by the *sound* of the next word."
      ],
      tables: [
        {
          cols: [
            "The thing",
            "With the group"
          ],
          rows: [
            [
              "a stop",
              "*a* bus stop"
            ],
            [
              "a machine",
              "*an* ice machine"
            ],
            [
              "a flight",
              "*an* eight-hour flight"
            ],
            [
              "a flight",
              "*a* one-hour flight"
            ],
            [
              "the station",
              "*the* metro station"
            ],
            [
              "soup (cannot count)",
              "vegetable soup"
            ]
          ],
          note: "\"One\" starts with a w sound, so: a one-hour flight. \"Eight\" and \"eleven\" start with a vowel sound: an."
        }
      ],
      not: {
        wrong: "Bus stop is near my house.",
        right: "The bus stop is near my house."
      },
      to: [
        "a-the"
      ],
      try: [
        {
          q: "It is ___ hour-long show.",
          options: [
            "a",
            "an"
          ],
          answer: 1,
          why: "\"Hour\" starts with a vowel sound, because the h is silent."
        },
        {
          q: "He works in ___.",
          options: [
            "shoe factory",
            "a shoe factory"
          ],
          answer: 1,
          why: "A factory is one thing you can count, so the group needs \"a\"."
        },
        {
          q: "She bought ___ orange dress and an umbrella stand.",
          options: [
            "a",
            "an"
          ],
          answer: 1,
          why: "The next word is \"orange\", which starts with a vowel sound. The word \"dress\" does not decide."
        }
      ]
    },
    {
      name: "What if there are three or four nouns?",
      say: [
        "Read a long name *from the end*: the last noun is the thing. Two or three nouns are fine. If you need more, break the chain with *of, for, in* or *from*."
      ],
      tables: [
        {
          cols: [
            "The name",
            "What it is"
          ],
          rows: [
            [
              "a *school bus driver*",
              "a driver, of a bus, for a school"
            ],
            [
              "a *bathroom door handle*",
              "a handle, on a door, of a bathroom"
            ],
            [
              "a *food delivery app*",
              "an app, for the delivery of food"
            ]
          ]
        },
        {
          title: "Too long? Break it",
          cols: [
            "Hard to follow",
            "Clear"
          ],
          rows: [
            [
              "the school sports day lunch menu",
              "the lunch menu *for* the school sports day"
            ],
            [
              "the hospital car park entry gate",
              "the entry gate *of* the hospital car park"
            ]
          ]
        }
      ],
      not: {
        wrong: "I called the service customer number.",
        right: "I called the customer service number."
      },
      try: [
        {
          q: "What is \"a city bus map\"?",
          options: [
            "a kind of map",
            "a kind of bus",
            "a kind of city"
          ],
          answer: 0,
          why: "Read from the end: it is a map, of buses, in the city."
        },
        {
          q: "Which one is easier to understand?",
          options: [
            "the flat kitchen water tap repair man",
            "the man who repairs the kitchen tap"
          ],
          answer: 1,
          why: "Six nouns in a row are too many. Small words like \"who\" and \"the\" show how the parts fit."
        },
        {
          q: "A guide for tourists who visit temples is a ___.",
          options: [
            "temple tour guide",
            "guide tour temple"
          ],
          answer: 0,
          why: "The thing is the guide, so \"guide\" comes last."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Where are the car keys?",
        "The bathroom light isn't working.",
        "I need a new phone charger.",
        "Can I have a glass of water?"
      ]
    },
    {
      name: "Shops and money",
      ex: [
        "A one-kilo bag of sugar, please.",
        "Do you have change for a 500-rupee note?",
        "Is there a shoe shop near here?",
        "I want to open a savings account."
      ]
    },
    {
      name: "Travelling",
      ex: [
        "It's a ten-minute walk.",
        "Where's the ticket office?",
        "We're on a three-day trip.",
        "Two train tickets to Mysuru, please."
      ]
    },
    {
      name: "At work",
      ex: [
        "I have six years of experience.",
        "Can we have a ten-minute call?",
        "I need two days of leave.",
        "The meeting room is full."
      ]
    }
  ],
  talk: {
    title: "A short talk: planning a weekend",
    lines: [
      [
        "Imran",
        "Let's take a *two-day trip* to Coorg."
      ],
      [
        "Kavita",
        "How far is it?"
      ],
      [
        "Imran",
        "It's a *six-hour drive*. The *bus tickets* are cheap too."
      ],
      [
        "Kavita",
        "Six *hours*? With a *four-year-old boy*?"
      ],
      [
        "Imran",
        "There's a *night bus*. He can sleep all the way."
      ],
      [
        "Kavita",
        "All right. Is there a *swimming pool* at the hotel?"
      ],
      [
        "Imran",
        "Yes, and a *children's park*. We need *two days of rest*!"
      ],
      [
        "Kavita",
        "Then book it. And buy a big *bottle of water* for the journey."
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Naming things at work: pages, reports, teams",
        r: "Put the kind first and the thing last. The first noun takes no -s.",
        ex: [
          "The login page is slow.",
          "Please update the bug report.",
          "Kavita is the team lead."
        ]
      },
      {
        name: "Lengths and sizes: calls, sprints, teams",
        r: "Before the noun, join the number and the unit with a hyphen. The unit takes no -s.",
        ex: [
          "Can we have a 10-minute call?",
          "We ran a two-day workshop.",
          "We are a five-member team."
        ]
      },
      {
        name: "Experience, notice and leave, on a CV or in an interview",
        r: "These are amounts, not things you count. Say \"years of\", with no \"a\".",
        ex: [
          "I have five years of experience in Java.",
          "She gave two weeks' notice.",
          "I need two days of leave."
        ]
      },
      {
        name: "Saying how old something is",
        r: "Before the noun, say \"a three-year-old app\". After the verb, say \"three years old\".",
        ex: [
          "We fixed a six-month-old bug.",
          "The app is three years old."
        ]
      },
      {
        name: "Long technical names in a ticket or a document",
        r: "After three nouns in a row, break the chain with \"of\" or \"for\".",
        ex: [
          "the backup script for the production database",
          "the reset email for user passwords"
        ]
      }
    ],
    no: [
      {
        name: "A named owner",
        ex: "This is Meera's laptop.",
        t: "nouns"
      },
      {
        name: "A noun that needs its own preposition",
        ex: "What is the reason for the delay?",
        t: "noun-with"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "who",
      verb: "verb",
      small: "number + unit",
      what: "thing"
    },
    frames: [
      {
        tab: "After verb",
        blocks: [
          [
            "what",
            "the workshop"
          ],
          [
            "verb",
            "lasts"
          ],
          [
            "small",
            "two days"
          ]
        ],
        end: ".",
        say: "The workshop lasts two days.",
        note: "After the verb, the unit is a real plural: two days."
      },
      {
        tab: "Before noun",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "ran"
          ],
          [
            "small",
            "a two-day"
          ],
          [
            "what",
            "workshop"
          ]
        ],
        end: ".",
        say: "We ran a two-day workshop.",
        note: "Before the noun, the number and the unit join with a hyphen, and the -s goes."
      },
      {
        tab: "Team",
        blocks: [
          [
            "who",
            "we"
          ],
          [
            "verb",
            "are"
          ],
          [
            "small",
            "a five-member"
          ],
          [
            "what",
            "team"
          ]
        ],
        end: ".",
        say: "We are a five-member team.",
        note: "Many say \"a 5 members team\". The unit only describes the team, so it takes no -s."
      },
      {
        tab: "Age",
        blocks: [
          [
            "who",
            "it"
          ],
          [
            "verb",
            "is"
          ],
          [
            "small",
            "a three-year-old"
          ],
          [
            "what",
            "app"
          ]
        ],
        end: ".",
        say: "It is a three-year-old app.",
        note: "Age works the same way: hyphens, and \"year\" with no -s. After the verb: three years old."
      },
      {
        tab: "Amount",
        blocks: [
          [
            "who",
            "I"
          ],
          [
            "verb",
            "have"
          ],
          [
            "small",
            "five years of"
          ],
          [
            "what",
            "experience"
          ]
        ],
        end: ".",
        say: "I have five years of experience.",
        note: "Experience is uncountable, so no \"a\": five years of experience, or five years' experience."
      }
    ]
  },
  form: [
    [
      "noun + noun: a kind of thing",
      "describer + thing; no -s on the describer",
      "user data, a bug report, the login page, release notes"
    ],
    [
      "more than one",
      "-s on the last noun only",
      "two bug reports, three team leads"
    ],
    [
      "describers that keep their -s",
      "sales, payments, operations, systems, settings",
      "the sales team, the settings page"
    ],
    [
      "number + unit before a noun",
      "a + number-unit (hyphen, no -s) + noun",
      "a two-day workshop, a 10-minute call, a five-member team"
    ],
    [
      "the same idea after the verb",
      "plural unit, no hyphen",
      "The workshop lasts two days. The team has five members."
    ],
    [
      "age before a noun",
      "a + number-year-old + noun",
      "a three-year-old app, a six-month-old bug"
    ],
    [
      "an amount of experience, leave, notice, work",
      "number + units' + noun",
      "five years' experience, two weeks' notice"
    ],
    [
      "the same amount with \"of\"",
      "number + units + of + noun",
      "five years of experience, two days of leave"
    ],
    [
      "a particular owner",
      "'s",
      "the team's decision, Meera's laptop, the client's feedback"
    ],
    [
      "a kind or type",
      "noun + noun",
      "the team lead, client feedback, a company laptop"
    ],
    [
      "an amount, a group, a part",
      "of",
      "a list of users, a piece of code, the end of the sprint"
    ],
    [
      "several nouns",
      "widest first, the thing last",
      "the customer support team lead"
    ],
    [
      "two words that describe a noun together",
      "hyphen before the noun only",
      "a real-time update; it updates in real time"
    ]
  ],
  rules: [
    {
      r: "Two words that describe a noun together take a hyphen before it: a real-time update, a full-time job, an open-source tool. After the verb there is no hyphen.",
      ex: [
        "We need a long-term fix.",
        "This fix will not work in the long term.",
        "It is an open-source tool.",
        "The tool is open source."
      ],
      more: true
    },
    {
      r: "In careful writing, some pairs are one word as a noun and two as a verb: a login, to log in; the setup, to set up.",
      ex: [
        "The login page is down.",
        "I cannot log in.",
        "The setup takes an hour.",
        "Please set up the laptop."
      ],
      not: "I cannot login.",
      more: true
    },
    {
      r: "With figures, write the hyphen the same way: a 30-second timeout, two 15-minute breaks. A symbol needs none: a 20% rise, a 5 GB file.",
      ex: [
        "The API has a 30-second timeout.",
        "We take two 15-minute breaks.",
        "Sales showed a 20% rise."
      ],
      more: true
    },
    {
      r: "Two nouns that are used together very often become one word: toothbrush, bedroom, newspaper, football. There is no rule, so check a dictionary. The strong part is usually the first one.",
      ex: [
        "My toothbrush is in the bathroom.",
        "There is a bookshop next to the bus stop."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "A thing you can count, or an amount?",
      cols: [
        "a + number and word + a thing you can count",
        "number + of + a thing you cannot count"
      ],
      rows: [
        [
          "a two-week sprint",
          "two weeks of notice, two weeks' notice",
          "Both are right everywhere. Americans also say \"a two-week notice\"."
        ],
        [
          "a five-year plan",
          "five years of experience, five years' experience",
          "You can count plans. You cannot count experience as skill."
        ],
        [
          "a three-day trip",
          "three days of leave, three days' leave",
          "Both are right everywhere. Americans also say \"a three-day leave\"."
        ],
        [
          "a two-hour meeting",
          "two hours of work, two hours' work",
          "You can count meetings. You cannot count work."
        ]
      ],
      tip: "Test: can you say \"a\" + the last noun alone? A workshop: yes, so \"a two-day workshop\". An experience, as skill: no, so \"five years of experience\"."
    }
  ],
  say: [
    {
      r: "In noun + noun, the first noun is usually the strong one. With an adjective, the noun is stronger.",
      ex: [
        "CODE review, LOGin page, USer data, TEAM lead",
        "a LOGin page, but a new PAGE"
      ]
    },
    {
      r: "In a number group there is no s sound on the unit. The listener hears an extra z as a slip.",
      ex: [
        "a two-day workshop",
        "a ten-minute break",
        "a five-member team"
      ]
    },
    {
      r: "The apostrophe has no sound. \"Five years' experience\" sounds the same with or without it, so the difference matters only in writing.",
      ex: [
        "five years' experience",
        "two weeks' notice"
      ]
    },
    {
      r: "Say a long group as one unit, with no pause inside it, and let the last noun fall.",
      ex: [
        "the customer support team lead",
        "the payment gateway timeout"
      ]
    }
  ],
  traps: [
    {
      wrong: "We are a 5 members family.",
      right: "We are a five-member family.",
      note: "Before a noun, \"member\" takes no -s. \"We are a family of five\" is also natural. (Step 3)",
      habit: true
    },
    {
      wrong: "We went on a two days trip to Ooty.",
      right: "We went on a two-day trip to Ooty.",
      note: "A noun follows, so \"day\" takes no -s. After the verb: the trip lasted two days. (Step 3)",
      habit: true
    },
    {
      wrong: "I have a 5 years experience in sales.",
      right: "I have five years of experience in sales.",
      note: "You cannot count experience, so there is no \"a\". Join it with \"of\". (Step 6)",
      habit: true
    },
    {
      wrong: "She has a three years old daughter.",
      right: "She has a three-year-old daughter.",
      note: "Before a noun, \"year\" takes no -s. After \"is\": her daughter is three years old. (Step 5)"
    },
    {
      wrong: "Please bring the cars keys.",
      right: "Please bring the car keys.",
      note: "The first noun only says what kind of keys, so it takes no -s. (Step 2)"
    },
    {
      wrong: "I need a two days leave next week.",
      right: "I need two days of leave next week.",
      note: "\"A\" and \"days\" do not go together here. Say \"two days of leave\" or \"two days off\". Americans also say \"a two-day leave\". (Step 6)",
      habit: true
    },
    {
      wrong: "The journey takes three hour.",
      right: "The journey takes three hours.",
      note: "No noun follows, so the word takes its normal -s. (Step 4)"
    },
    {
      wrong: "I stayed at my friend house.",
      right: "I stayed at my friend's house.",
      note: "The house belongs to a person, so use 's. (Step 7)"
    },
    {
      wrong: "I drank two water bottles.",
      right: "I drank two bottles of water.",
      note: "You drink the water, not the bottle. For what is inside, use \"of\". Many people will still understand the short form. (Step 8)",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "\"Rohan went to see a horse race.\" \"Rohan went to see a race horse.\" Which one is an animal?",
      options: [
        "a horse race",
        "a race horse"
      ],
      answer: 1,
      why: "The last noun is the thing. \"A race horse\" is a horse. \"A horse race\" is a race."
    },
    {
      t: "choose",
      stage: 1,
      step: 1,
      q: "What is \"the kitchen window lock\"?",
      options: [
        "a kind of kitchen",
        "a kind of window",
        "a kind of lock"
      ],
      answer: 2,
      why: "Read a noun group from the end: it is a lock, on a window, in the kitchen."
    },
    {
      t: "choose",
      stage: 1,
      step: 3,
      q: "\"A two-week holiday.\" \"The holiday lasts two weeks.\" Why does only the second one have -s?",
      options: [
        "Because the small line always replaces the letter s.",
        "Because \"two-week\" only describes the noun after it.",
        "Because the first holiday is shorter than the second."
      ],
      answer: 1,
      why: "Before a noun, the number and \"week\" describe it, like \"long\" or \"short\". Describing words take no -s."
    },
    {
      t: "choose",
      stage: 1,
      step: 7,
      q: "Which one belongs to one teacher that we both know?",
      options: [
        "teacher training",
        "the teacher's bag",
        "a teacher meeting"
      ],
      answer: 1,
      why: "The 's points at one owner. \"Teacher training\" is a kind of training, for teachers in general."
    },
    {
      t: "match",
      stage: 1,
      step: 1,
      left: [
        "orange juice",
        "a juice orange",
        "a dog show",
        "a show dog"
      ],
      right: [
        "a drink made from fruit",
        "a fruit for making a drink",
        "an event with dogs",
        "a dog that takes part in events"
      ],
      why: "The last noun names the thing. The noun before it only says what kind."
    },
    {
      t: "fill",
      stage: 2,
      step: 3,
      q: "We went on a ___ trip to Hampi. (two days)",
      answers: [
        "two-day"
      ],
      why: "Before a noun, join the number and the word with a small line, and leave out the -s."
    },
    {
      stage: 2,
      t: "fix",
      wrong: "We are a 5 members team.",
      answers: [
        "We are a five-member team.",
        "We are a team of five.",
        "We are a team of five members.",
        "We are a five-person team.",
        "We are a team of five people."
      ],
      why: "Before \"team\", the unit takes no -s: a five-member team. Or turn it round: a team of five.",
      step: 3
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "Which one is right?",
      options: [
        "She has a three years old son.",
        "She has a three-years-old son.",
        "She has a three-year-old son."
      ],
      answer: 2,
      why: "Before a noun, age has small lines and no -s: a three-year-old son."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "Our building is thirty ___ old. (year)",
      answers: [
        "years"
      ],
      why: "After \"is\", with no noun after it, the word takes its normal -s: thirty years old."
    },
    {
      stage: 2,
      t: "place",
      words: [
        "I",
        "have",
        "five",
        "years",
        "experience",
        "in",
        "testing."
      ],
      gap: 4,
      word: "of",
      options: [
        "of",
        "a",
        "the"
      ],
      why: "Experience is uncountable, so the amount joins it with \"of\": five years of experience.",
      step: 6
    },
    {
      t: "choose",
      stage: 2,
      q: "For a CV, which one is right?",
      options: [
        "I have a six years experience in teaching.",
        "I have six years' experience in teaching.",
        "I have six-years experience in teaching."
      ],
      answer: 1,
      why: "Experience takes no \"a\". Write \"six years' experience\", with the mark after the s, or \"six years of experience\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "Please bring the shoes box and the cars keys.",
      answers: [
        "Please bring the shoe box and the car keys.",
        "Please bring the shoebox and the car keys.",
        "Please bring the shoe box and the car key.",
        "Please bring the shoebox and the car key."
      ],
      why: "The first noun takes no -s: a shoe box, car keys. The -s for many goes on the last noun only."
    },
    {
      stage: 2,
      t: "order",
      tiles: [
        "the",
        "sales",
        "team",
        "has",
        "two",
        "new",
        "team",
        "leads"
      ],
      answers: [
        "The sales team has two new team leads."
      ],
      why: "\"Sales\" is one of the few describers that keep their -s. In \"team leads\", the plural is on the last noun.",
      step: 2
    },
    {
      stage: 2,
      t: "fill",
      q: "Asha took two ___ leave last week. (day)",
      answers: [
        "days'",
        "days of"
      ],
      why: "Leave is uncountable: two days' leave, with an apostrophe in writing, or two days of leave.",
      step: 6
    },
    {
      t: "choose",
      stage: 2,
      step: 7,
      q: "We bought milk and bread from ___ near the station.",
      options: [
        "a sweet's shop",
        "a sweet shop",
        "a shop sweet"
      ],
      answer: 1,
      why: "\"Sweet\" says what kind of shop, so put the two nouns side by side. The shop comes last, because it is the thing."
    },
    {
      stage: 2,
      t: "fix",
      wrong: "Let us take a ten minutes break after this two hours meeting.",
      answers: [
        "Let us take a ten-minute break after this two-hour meeting."
      ],
      why: "Both units stand before a noun, so both lose their -s: a ten-minute break, a two-hour meeting.",
      step: 3
    },
    {
      t: "order",
      stage: 2,
      step: 10,
      tiles: [
        "the",
        "school",
        "bus",
        "driver",
        "is",
        "on",
        "leave",
        "today"
      ],
      answers: [
        "The school bus driver is on leave today."
      ],
      also: [
        "Today the school bus driver is on leave."
      ],
      why: "The thing comes last: the driver, of the bus, for the school."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "It is ___ 11-hour train journey. (a or an)",
      answers: [
        "an"
      ],
      why: "Choose by the first sound of the group. \"Eleven\" starts with a vowel sound: an 11-hour journey."
    },
    {
      t: "dictate",
      stage: 2,
      step: 3,
      say: "We need a ten-minute break after this two-hour drive.",
      why: "There is no s sound on \"minute\" or on \"hour\", because a noun follows each of them."
    },
    {
      t: "say",
      stage: 2,
      step: 1,
      text: "The train tickets and the house keys are in my coat pocket."
    },
    {
      stage: 2,
      t: "fix",
      wrong: "I need a two days leave next week.",
      answers: [
        "I need two days of leave next week.",
        "I need two days' leave next week.",
        "I need two days off next week.",
        "I need a two-day leave next week.",
        "I need leave for two days next week."
      ],
      why: "Leave is uncountable in British and Indian use: two days of leave. American English also says \"a two-day leave\".",
      step: 6
    },
    {
      t: "choose",
      stage: 3,
      step: 10,
      q: "Which one is easiest to read in a message?",
      options: [
        "the kitchen water pipe leak repair bill",
        "the bill of repair of leak of pipe of water",
        "the bill for repairing the water pipe"
      ],
      answer: 2,
      why: "Three nouns in a row are the limit for most readers. After that, use small words like \"for\". But \"of\" again and again is no better."
    },
    {
      stage: 3,
      t: "upgrade",
      ask: "In an interview: \"Tell me about your experience.\" Say it the way a senior engineer would.",
      plain: "I have 5 years experience and I led a 4 members team.",
      answers: [
        "I have five years of experience, and I led a four-member team.",
        "I have five years' experience, and I led a team of four.",
        "I have five years of experience and have led a four-person team."
      ],
      need: [
        {
          label: "\"five years of experience\"",
          re: "years (of )?(\\w+ ){0,3}experience"
        },
        {
          label: "\"a four-member team\" or \"a team of four\"",
          any: [
            "four member team",
            "team of four",
            "four person team",
            "four engineer team",
            "four developer team",
            "four engineers",
            "four developers",
            "four people",
            "four members"
          ]
        }
      ],
      avoid: [
        {
          label: "Before \"team\", the unit takes no -s",
          any: [
            "members team",
            "persons team",
            "peoples team"
          ]
        },
        {
          label: "Experience takes no \"a\"",
          any: [
            "a five years",
            "a five year experience",
            "an experience of"
          ]
        }
      ],
      bad: [
        "I have a five years experience and I led a four-member team.",
        "I have five years of experience and I led a four members team."
      ],
      why: "Experience is uncountable: five years of experience. Before \"team\" the unit loses its -s: a four-member team.",
      step: 6
    },
    {
      t: "build",
      stage: 3,
      step: 3,
      start: "We took a trip.",
      why: "\"Day\" loses its -s before the noun. In \"school friends\", only the last noun takes -s.",
      steps: [
        {
          add: "two-day",
          answers: [
            "We took a two-day trip."
          ],
          bad: [
            "We took a two-days trip.",
            "We took two-day a trip."
          ]
        },
        {
          add: "to a tea garden",
          answers: [
            "We took a two-day trip to a tea garden."
          ],
          bad: [
            "We took a two-day trip to a garden tea.",
            "We took a two-day to a tea garden trip."
          ]
        },
        {
          add: "with our school friends",
          answers: [
            "We took a two-day trip to a tea garden with our school friends.",
            "We took a two-day trip with our school friends to a tea garden.",
            "With our school friends, we took a two-day trip to a tea garden."
          ],
          bad: [
            "We took a two-day trip to a tea garden with our schools friends."
          ]
        }
      ]
    },
    {
      t: "fix",
      stage: 3,
      step: 5,
      wrong: "Hi Asha, I have a 10 minutes break at 3 pm. Can we look at the trains tickets and the three months old phones bill?",
      answers: [
        "Hi Asha, I have a 10-minute break at 3 pm. Can we look at the train tickets and the three-month-old phone bill?",
        "Hi Asha, I have a 10-minute break at 3 pm. Can we look at the train ticket and the three-month-old phone bill?"
      ],
      why: "Four describing words lose their -s: a 10-minute break, the train tickets, the three-month-old phone bill."
    },
    {
      t: "fix",
      stage: 3,
      step: 4,
      wrong: "The trip lasted two-day, and our group had six-person.",
      answers: [
        "The trip lasted two days, and our group had six people.",
        "The trip was two days long, and our group had six people.",
        "It was a two-day trip, and our group had six people.",
        "The trip lasted two days, and we were a group of six.",
        "The trip lasted two days, and there were six people in our group."
      ],
      why: "With no noun after them, the words are normal again: two days, six people."
    },
    {
      stage: 3,
      t: "fix",
      wrong: "Senior developer with 6 years experience, leading a 8 members team on a two years migration project.",
      answers: [
        "Senior developer with six years of experience, leading an eight-member team on a two-year migration project.",
        "Senior developer with six years of experience, leading a team of eight on a two-year migration project.",
        "Senior developer with six years of experience, leading an eight-person team on a two-year migration project.",
        "Senior developer with six years of experience, leading a team of eight people on a two-year migration project.",
        "Senior developer with six years' experience, leading an eight-member team on a two-year migration project.",
        "Senior developer with six years' experience, leading a team of eight on a two-year migration project.",
        "Senior developer with six years' experience, leading an eight-person team on a two-year migration project."
      ],
      why: "Three CV fixes: \"six years of experience\"; \"an eight-member team\", with \"an\" before the sound of \"eight\"; and \"a two-year project\"."
    },
    {
      stage: 3,
      t: "fill",
      q: "In an interview: \"I have a ___ notice period, so I can join in March.\" (60 days)",
      answers: [
        "60-day",
        "sixty-day",
        "two-month"
      ],
      why: "Before \"notice period\", the number and the unit join with a hyphen and take no -s: a 60-day notice period. After the verb: my notice period is 60 days.",
      step: 3
    },
    {
      t: "fix",
      stage: 3,
      step: 7,
      wrong: "I found the cars keys in Meera bag, next to a water's bottle.",
      answers: [
        "I found the car keys in Meera's bag, next to a water bottle.",
        "I found the car keys in Meera's bag, next to a bottle of water.",
        "I found the car key in Meera's bag, next to a water bottle."
      ],
      why: "\"Car\" and \"water\" only say what kind, so they take no -s and no 's. Meera owns the bag, so: Meera's bag."
    },
    {
      stage: 3,
      t: "upgrade",
      ask: "In an interview: \"How does your team work?\" Say it in standard English.",
      plain: "We work in 2 weeks sprints and have 15 minutes stand-up every day.",
      answers: [
        "We work in two-week sprints and have a 15-minute stand-up every day.",
        "We work in two-week sprints, with a 15-minute stand-up every morning.",
        "Our sprints last two weeks, and we have a 15-minute stand-up every day.",
        "We work in two-week sprints, and the daily stand-up takes 15 minutes."
      ],
      need: [
        {
          label: "\"two-week sprints\", or \"sprints last two weeks\"",
          any: [
            "two week sprint",
            "two week sprints",
            "sprints last two weeks",
            "sprints are two weeks",
            "sprint lasts two weeks",
            "sprint is two weeks",
            "sprints of two weeks",
            "sprints run for two weeks",
            "sprints take two weeks",
            "sprint every two weeks"
          ]
        },
        {
          label: "\"a 15-minute stand-up\", or \"the stand-up takes 15 minutes\"",
          re: "fifteen minute (daily |morning |team )?(stand up|standup|stand ups|standups|scrum|call|meeting|sync|catch up)|(takes|lasts|is|for|of|runs for|run for) (about |around |only |just )?fifteen minutes"
        }
      ],
      avoid: [
        {
          label: "Before a noun, the unit takes no -s: a two-week sprint, a 15-minute stand-up",
          any: [
            "weeks sprint",
            "weeks sprints",
            "minutes stand up",
            "minutes standup",
            "minutes daily",
            "minutes scrum",
            "minutes call",
            "minutes meeting"
          ]
        },
        {
          label: "One stand-up needs \"a\": a 15-minute stand-up",
          any: [
            "have 15 minute",
            "do 15 minute",
            "with 15 minute"
          ]
        }
      ],
      bad: [
        "We work in two weeks sprints and have a 15-minute stand-up every day.",
        "We work in two-week sprints and have a 15 minutes stand-up every day.",
        "We work in two-week sprints and have 15-minute stand-up every day."
      ],
      why: "Before a noun, the number and unit lose the -s: two-week sprints, a 15-minute stand-up. After a verb they are plain plurals: the sprint lasts two weeks.",
      step: 4
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "We have two teams leaders in our group.",
      answers: [
        "We have two team leaders in our group."
      ],
      why: "The -s for more than one goes on the last noun only: two team leaders."
    },
    {
      t: "fill",
      stage: 2,
      step: 2,
      q: "I keep my money in a ___ account. (saving or savings)",
      answers: [
        "savings"
      ],
      why: "\"Savings\" is one of the few first nouns that keep their -s: a savings account."
    },
    {
      t: "fill",
      stage: 2,
      step: 4,
      q: "It is a 200-page book. In other words, the book has 200 ___.",
      answers: [
        "pages"
      ],
      why: "No noun follows, so the word takes its normal -s: 200 pages."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "My flight was four hour late.",
      answers: [
        "My flight was four hours late."
      ],
      why: "\"Late\" is not a noun, so \"hours\" keeps its -s."
    },
    {
      t: "fill",
      stage: 2,
      step: 8,
      q: "I'm thirsty. Can I have a glass ___ water?",
      answers: [
        "of"
      ],
      why: "You want what is in the glass, so use \"of\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 8,
      wrong: "I would like a coffee cup with two sugars, please. I am sleepy.",
      answers: [
        "I would like a cup of coffee with two sugars, please. I am sleepy.",
        "I would like a coffee with two sugars, please. I am sleepy."
      ],
      why: "You want the drink, so say \"a cup of coffee\". A coffee cup is the empty cup."
    },
    {
      t: "order",
      stage: 2,
      step: 8,
      tiles: [
        "she",
        "bought",
        "a",
        "bunch",
        "of",
        "flowers"
      ],
      answers: [
        "She bought a bunch of flowers."
      ],
      why: "A bunch is a group of flowers, so it takes \"of\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 9,
      wrong: "I am waiting at bus stop.",
      answers: [
        "I am waiting at the bus stop.",
        "I am waiting at a bus stop."
      ],
      why: "A stop is one thing you can count, so the whole group needs \"the\" or \"a\" in front."
    },
    {
      t: "place",
      stage: 2,
      step: 9,
      words: [
        "My",
        "aunt",
        "works",
        "in",
        "phone",
        "shop."
      ],
      gap: 4,
      word: "a",
      options: [
        "a",
        "an"
      ],
      why: "The \"a\" goes in front of the whole group: a phone shop. \"Phone\" starts with an f sound, so not \"an\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "A shop that sells mobile phones is a mobile phone ___.",
      answers: [
        "shop",
        "store"
      ],
      why: "The thing comes last. It is a shop, so \"shop\" is the last word."
    }
  ],
  tasks: [
    {
      kind: "speak",
      ask: "Talk about a trip you took, in about 40 seconds: how long it was, how you travelled, how far things were, and who came with you, with the age of one child or one building.",
      secs: 40,
      checklist: [
        "No -s before a noun: a three-day trip, a ten-minute walk",
        "A normal -s after the verb: it took six hours",
        "Age before a noun: a five-year-old girl"
      ],
      model: "Last winter we took a three-day trip to Hampi. It was a seven-hour bus ride, and the bus tickets were cheap. My cousin came with her five-year-old daughter. Our hotel was a ten-minute walk from the river. We saw a temple that is more than five hundred years old. The trip took three days, but we needed three days of rest after it!"
    },
    {
      kind: "write",
      ask: "Write three or four sentences for the top of your CV: your years of experience, the size of your team, and one project with its length.",
      min: 3,
      checklist: [
        "\"years of experience\", never \"a five years experience\"",
        "A number before a noun has a hyphen and no -s: a six-member team, a two-year project",
        "No -s on the describing noun: payment service, code review"
      ],
      model: "Backend developer with six years of experience in Java and Spring Boot. I lead a five-member team that owns the payment service. Last year we finished a two-year migration to microservices and cut the build to a ten-minute run. I also run the weekly code review session for new joiners."
    }
  ],
  probe: [
    7,
    16,
    25
  ],
  see: [
    "t:nouns",
    "t:a-the",
    "t:describing",
    "t:phrasal",
    "u:sn-word-stress",
    "u:wr-profile",
    "u:sp-about-you"
  ],
  advPractice: [
    11,
    27
  ]
};
