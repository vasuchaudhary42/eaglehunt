// Grammar topic "who-which". Contract: content/english/grammar/README.md. Build: node tools/build-grammar.js
module.exports = {
  v: 2,
  id: "who-which",
  name: "Relative clauses: who, which, that, whose",
  title: "the bug that we fixed; Asha, who leads the team",
  level: "core",
  hook: "\"Who\" is for people, \"that\" or \"which\" is for things. The word already stands for the person or thing, so never add he, she, it or them again.",
  use: "For saying which person or thing you mean, or adding a fact about it, inside one sentence.",
  glance: {
    cols: [
      "You talk about",
      "Say",
      "Example"
    ],
    rows: [
      [
        "a person",
        "who, that",
        "the man *who* called"
      ],
      [
        "a thing",
        "that, which",
        "the bus *that* goes to Pune"
      ],
      [
        "I, you, we ... comes next",
        "nothing, or that",
        "the film *we saw*"
      ],
      [
        "his, her, their",
        "whose",
        "the boy *whose* bike it is"
      ],
      [
        "a place",
        "where",
        "the town *where* I grew up"
      ],
      [
        "an extra fact",
        ", who / , which",
        "Asha, *who* is a nurse, ..."
      ],
      [
        "the thing that",
        "what",
        "*What* I need is sleep."
      ]
    ]
  },
  steps: [
    {
      name: "What do who, which and that do?",
      say: [
        "They tell the listener *which one* you mean. You say the person or thing first, then who, which or that, and then the fact that points to it. Two short sentences become one."
      ],
      tables: [
        {
          cols: [
            "Two sentences",
            "One sentence"
          ],
          rows: [
            [
              "I met a woman. She paints houses.",
              "I met a woman *who* paints houses."
            ],
            [
              "We need a table. It must fit in the kitchen.",
              "We need a table *that* fits in the kitchen."
            ],
            [
              "The boy is my nephew. He is in the red cap.",
              "The boy *who* is in the red cap is my nephew."
            ]
          ],
          note: "Put the fact straight after its person or thing: \"the boy who is in the red cap\", and then the rest."
        }
      ],
      not: {
        wrong: "I know a woman she makes cakes.",
        right: "I know a woman who makes cakes."
      },
      try: [
        {
          q: "\"The girl who won the prize is my niece.\" Which girl?",
          options: [
            "Any girl",
            "The one who won the prize"
          ],
          answer: 1,
          why: "\"Who won the prize\" points to one girl."
        },
        {
          q: "I have an uncle ___ in the army.",
          options: [
            "who is",
            "he is"
          ],
          answer: 0,
          why: "\"He is\" would start a new sentence. \"Who\" joins the two."
        },
        {
          q: "Which sentence is right?",
          options: [
            "The keys they are on the sofa are mine.",
            "That are on the sofa the keys are mine.",
            "The keys that are on the sofa are mine."
          ],
          answer: 2,
          why: "\"That\" joins the fact to \"the keys\", and the fact goes straight after them. \"They\" cannot join."
        }
      ]
    },
    {
      name: "Do I say who, which or that?",
      say: [
        "For a person, say *who*. For a thing or an animal, say *that* or *which*. \"That\" is also possible for a person. \"Which\" never is."
      ],
      tables: [
        {
          cols: [
            "Who or what",
            "Say",
            "Example"
          ],
          rows: [
            [
              "a person",
              "*who* (or that)",
              "The nurse *who* helped us was kind."
            ],
            [
              "a thing",
              "*that* (or which)",
              "Take the chair *that* has a cushion."
            ],
            [
              "an animal",
              "*that* (or which)",
              "I saw a dog *that* had three legs."
            ]
          ]
        },
        {
          title: "The verb follows the word before who or that",
          cols: [
            "One: add -s",
            "More than one: no -s"
          ],
          rows: [
            [
              "a man who *lives* here",
              "people who *live* here"
            ],
            [
              "a shop that *sells* shoes",
              "shops that *sell* shoes"
            ]
          ]
        }
      ],
      not: {
        wrong: "The teacher which taught me maths has retired.",
        right: "The teacher who taught me maths has retired."
      },
      try: [
        {
          q: "The driver ___ took us home was very careful.",
          options: [
            "which",
            "who",
            "what"
          ],
          answer: 1,
          why: "A driver is a person: who."
        },
        {
          q: "I want a bag ___ has a long strap.",
          options: [
            "that",
            "who",
            "what"
          ],
          answer: 0,
          why: "A bag is a thing: that. \"What\" cannot follow a noun."
        },
        {
          q: "I have a friend who ___ in Nepal.",
          options: [
            "live",
            "lives"
          ],
          answer: 1,
          why: "The verb follows \"a friend\", which is one person: lives."
        }
      ]
    },
    {
      name: "Do I say he, she or it again?",
      say: [
        "No. \"Who\", \"which\" and \"that\" already stand for the person or thing. If you add *he*, *she*, *it* or *them*, you say it twice."
      ],
      tables: [
        {
          title: "Take the second word out",
          cols: [
            "Full sentence",
            "Inside the longer sentence"
          ],
          rows: [
            [
              "*She* cooks for us.",
              "the woman *who* cooks for us"
            ],
            [
              "I lost *it*.",
              "the ring *that* I lost"
            ],
            [
              "We met *them*.",
              "the people *that* we met"
            ],
            [
              "*It* stops here.",
              "the bus *that* stops here"
            ]
          ],
          note: "The same holds after the whole part: The woman who cooks for us is on leave, not \"she is on leave\"."
        }
      ],
      not: {
        wrong: "This is the book which I read it twice.",
        right: "This is the book which I read twice."
      },
      try: [
        {
          q: "The cake that you made ___ delicious.",
          options: [
            "it was",
            "was"
          ],
          answer: 1,
          why: "\"The cake\" is already named, so there is no \"it\"."
        },
        {
          q: "The boy who ___ the window has run away.",
          options: [
            "broke",
            "he broke"
          ],
          answer: 0,
          why: "\"Who\" stands for the boy. \"He\" would say it twice."
        },
        {
          q: "Where is the pen that I ___?",
          options: [
            "gave you it",
            "gave it you",
            "gave you"
          ],
          answer: 2,
          why: "\"That\" stands for the pen, so \"it\" goes away."
        }
      ]
    },
    {
      name: "When can I leave the word out?",
      say: [
        "Look at the next word. If a person or thing comes next, such as I, you, we or Rohan, you can leave out who, that or which. If a *verb* comes next, you must keep it."
      ],
      tables: [
        {
          cols: [
            "Next comes",
            "Can it go?",
            "Example"
          ],
          rows: [
            [
              "a person: *I*, *we*, *Rohan*",
              "yes",
              "The shirt *(that)* I bought is too big."
            ],
            [
              "a person: *my son*",
              "yes",
              "The teacher *(who)* my son likes is leaving."
            ],
            [
              "a verb: *has*, *sells*, *broke*",
              "no",
              "The shop *that* sells stamps is closed."
            ],
            [
              "a verb: *lives*, *called*",
              "no",
              "The man *who* called was very rude."
            ]
          ],
          note: "In speech, people usually leave it out when they can: the shirt I bought."
        }
      ],
      not: {
        wrong: "The bus goes to the airport is late.",
        right: "The bus that goes to the airport is late."
      },
      try: [
        {
          q: "In which one can you leave out \"that\"?",
          options: [
            "the song that you like",
            "the song that makes me cry"
          ],
          answer: 0,
          why: "After \"that\" comes a person, \"you\", so it can go: the song you like."
        },
        {
          q: "The girl ___ sits next to me is from Assam.",
          options: [
            "(nothing)",
            "who"
          ],
          answer: 1,
          why: "A verb, \"sits\", comes next, so the word must stay."
        },
        {
          q: "\"The woman Ravi married is a pilot.\" Who is the pilot?",
          options: [
            "Ravi",
            "His wife"
          ],
          answer: 1,
          why: "The full form is \"the woman who Ravi married\". The woman is the pilot."
        }
      ]
    },
    {
      name: "When do I say whose?",
      say: [
        "*Whose* takes the place of his, her, its or their. The thing that belongs to the person comes right after it, with no \"the\" or \"his\"."
      ],
      tables: [
        {
          cols: [
            "Two sentences",
            "One sentence with whose"
          ],
          rows: [
            [
              "I met a man. *His* son is a pilot.",
              "I met a man *whose* son is a pilot."
            ],
            [
              "She is the woman. *Her* car was hit.",
              "She is the woman *whose* car was hit."
            ],
            [
              "I feel for the people. *Their* homes were lost.",
              "I feel for the people *whose* homes were lost."
            ]
          ]
        },
        {
          title: "whose or who's? They sound the same",
          cols: [
            "Word",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "*whose*",
              "his, her, their",
              "Whose shoes are these?"
            ],
            [
              "*who's*",
              "who is, who has",
              "Who's at the door?"
            ]
          ]
        }
      ],
      not: {
        wrong: "That is the man who his dog bit me.",
        right: "That is the man whose dog bit me."
      },
      try: [
        {
          q: "I know a girl ___ father is a judge.",
          options: [
            "who her",
            "whose",
            "who"
          ],
          answer: 1,
          why: "It is her father: whose."
        },
        {
          q: "The neighbours ___ are very noisy.",
          options: [
            "whose children",
            "whose the children",
            "who their children"
          ],
          answer: 0,
          why: "\"Whose\" is followed directly by the noun."
        },
        {
          q: "\"The man who's singing\" means ___.",
          options: [
            "the man's song",
            "the man who is singing"
          ],
          answer: 1,
          why: "\"Who's\" is short for \"who is\"."
        }
      ]
    },
    {
      name: "Where do to, with, for and about go?",
      say: [
        "Some verbs need a small word: talk *to*, live *with*, wait *for*. Keep that word, and leave it at the *end* of the part, after the verb."
      ],
      tables: [
        {
          cols: [
            "Full sentence",
            "Inside the longer sentence"
          ],
          rows: [
            [
              "I live *with* two boys.",
              "The boys I live *with* are students."
            ],
            [
              "We waited *for* a bus.",
              "The bus we waited *for* never came."
            ],
            [
              "She works *for* a bank.",
              "The bank she works *for* is closing."
            ],
            [
              "I told you *about* a shop.",
              "This is the shop I told you *about*."
            ]
          ]
        }
      ],
      not: {
        wrong: "The people I was talking are my cousins.",
        right: "The people I was talking to are my cousins."
      },
      to: [
        "verb-with"
      ],
      try: [
        {
          q: "This is the chair my father always sits ___.",
          options: [
            "in",
            "(nothing)"
          ],
          answer: 0,
          why: "You sit in a chair, so \"in\" must stay, at the end."
        },
        {
          q: "The girl he is married ___ is a singer.",
          options: [
            "with",
            "to",
            "(nothing)"
          ],
          answer: 1,
          why: "We say \"married to someone\". The small word stays at the end."
        },
        {
          q: "Which sentence is right?",
          options: [
            "The song I was listening was old.",
            "The song I was listening to was old.",
            "The song I was listening to it was old."
          ],
          answer: 1,
          why: "You listen \"to\" a song. Keep \"to\", but do not add \"it\"."
        }
      ]
    },
    {
      name: "When do I say where, when and why?",
      say: [
        "For a place where something happens, say *where*. For a time, say *when*. After \"the reason\", say *why*. After \"the way\", say nothing or \"that\", never \"how\"."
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
              "a place",
              "*where*",
              "This is the school *where* my parents met."
            ],
            [
              "a time",
              "*when*",
              "I remember the day *when* you were born."
            ],
            [
              "a reason",
              "*why*",
              "That is the reason *why* I left."
            ],
            [
              "the way",
              "(nothing)",
              "I love the way she laughs."
            ]
          ],
          note: "You can leave out \"when\" and \"why\": the day you were born, the reason I left. If the place itself does the action, say \"that\": a hotel that has a pool."
        }
      ],
      not: {
        wrong: "This is the house where I was born there.",
        right: "This is the house where I was born."
      },
      try: [
        {
          q: "Do you know a place ___ we can sit and talk?",
          options: [
            "which",
            "where",
            "what"
          ],
          answer: 1,
          why: "We sit and talk in that place: where."
        },
        {
          q: "We stayed in a hotel ___ has a big garden.",
          options: [
            "where",
            "that"
          ],
          answer: 1,
          why: "The hotel itself \"has\" the garden, so it needs \"that\", not \"where\"."
        },
        {
          q: "I don't like ___ he talks to his mother.",
          options: [
            "the way",
            "the way how"
          ],
          answer: 0,
          why: "\"The way\" and \"how\" do the same job. Use only one."
        }
      ]
    },
    {
      name: "When do I need commas?",
      say: [
        "If the part tells us *which one*, use no commas. If we already know which one, the part is only an *extra fact*: put it between commas. There, say \"who\" or \"which\", never \"that\", and never leave the word out."
      ],
      tables: [
        {
          cols: [
            "Which one? No commas",
            "An extra fact: commas"
          ],
          rows: [
            [
              "The aunt *who lives in Goa* is coming. (I have many aunts)",
              "My mother*, who lives in Goa,* is coming. (I have one mother)"
            ],
            [
              "The phone *that I dropped* still works.",
              "My new phone*, which I dropped,* still works."
            ],
            [
              "The city *that I like best* is Jaipur.",
              "Jaipur*, which is in Rajasthan,* is very old."
            ]
          ],
          note: "The test: take the part out. If we still know who or what you mean, use commas. In speech, make two short pauses."
        }
      ],
      not: {
        wrong: "My father, that is seventy, still drives.",
        right: "My father, who is seventy, still drives."
      },
      try: [
        {
          q: "The Taj Mahal, ___ is in Agra, is always crowded.",
          options: [
            "that",
            "which",
            "(nothing)"
          ],
          answer: 1,
          why: "There is only one Taj Mahal, so the part is an extra fact: which, between commas."
        },
        {
          q: "\"My brother who lives in Delhi is a chef.\" How many brothers do I have?",
          options: [
            "Perhaps two or more",
            "Only one"
          ],
          answer: 0,
          why: "With no commas, the part says which brother. So there may be others."
        },
        {
          q: "Virat, ___ is my best friend, is getting married.",
          options: [
            "that",
            "he",
            "who"
          ],
          answer: 2,
          why: "An extra fact about a person takes \"who\"."
        }
      ]
    },
    {
      name: "What does \", which\" mean at the end?",
      say: [
        "It is a comment on *everything* you have just said, not on one word. Say your sentence, make a short pause, and add *which* and your comment. Do not say \"what\" or \"that\" here."
      ],
      tables: [
        {
          cols: [
            "What happened",
            "Your comment"
          ],
          rows: [
            [
              "He forgot my birthday,",
              "*which* made me sad."
            ],
            [
              "The lift is broken,",
              "*which* means we must walk up."
            ],
            [
              "She said sorry,",
              "*which* was nice of her."
            ],
            [
              "It rained all week,",
              "*which* is unusual in May."
            ]
          ]
        }
      ],
      not: {
        wrong: "He never says thank you, what is rude.",
        right: "He never says thank you, which is rude."
      },
      try: [
        {
          q: "The bank is closed today, ___ means I have no cash.",
          options: [
            "what",
            "which",
            "that"
          ],
          answer: 1,
          why: "A comment on the whole idea takes a comma and \"which\"."
        },
        {
          q: "\"She passed, which surprised everyone.\" What surprised everyone?",
          options: [
            "That she passed",
            "The exam"
          ],
          answer: 0,
          why: "\"Which\" stands for the whole idea before the comma."
        },
        {
          q: "They came two hours late, ___ very annoying.",
          options: [
            "which it was",
            "what was",
            "which was"
          ],
          answer: 2,
          why: "\"Which\" already stands for the idea, so there is no \"it\"."
        }
      ]
    },
    {
      name: "When do I say what?",
      say: [
        "*What* means \"the thing that\". It stands alone, so no noun goes before it. After all, everything, something, nothing and the only thing, say *that* or nothing."
      ],
      tables: [
        {
          cols: [
            "Say",
            "Not with a noun or all"
          ],
          rows: [
            [
              "*What* you said is true.",
              "The thing *(that)* you said is true."
            ],
            [
              "I like *what* you cooked.",
              "I like the food *(that)* you cooked."
            ],
            [
              "*What* I have is yours.",
              "Everything *(that)* I have is yours."
            ],
            [
              "*What* matters is your health.",
              "The only thing *that* matters is your health."
            ]
          ],
          note: "Left: \"what\" alone. Right: a noun or \"everything\" comes first, so \"that\" or nothing."
        }
      ],
      not: {
        wrong: "This is all what I have.",
        right: "This is all I have."
      },
      to: [
        "emphasis"
      ],
      try: [
        {
          q: "I can't hear ___ you are saying.",
          options: [
            "that",
            "what",
            "which"
          ],
          answer: 1,
          why: "There is no noun before it, and it means \"the thing that\": what."
        },
        {
          q: "Is there something ___ I can do?",
          options: [
            "what",
            "that"
          ],
          answer: 1,
          why: "After \"something\" say \"that\", or nothing."
        },
        {
          q: "All ___ is a little peace.",
          options: [
            "I want",
            "what I want"
          ],
          answer: 0,
          why: "After \"all\" comes \"that\" or nothing, never \"what\"."
        }
      ]
    }
  ],
  daily: [
    {
      name: "At home",
      ex: [
        "Where's the shirt I ironed?",
        "The milk that's on the table is for you.",
        "That's not what I meant.",
        "Who ate the cake I bought?"
      ]
    },
    {
      name: "People",
      ex: [
        "He's the friend I told you about.",
        "The man who lives upstairs is a doctor.",
        "She's the one whose son plays the violin.",
        "My sister, who's a nurse, says it's fine."
      ]
    },
    {
      name: "Shops and travel",
      ex: [
        "I'm looking for a bag that opens at the top.",
        "Is there a shop near here that sells chargers?",
        "The hotel where we stayed was lovely.",
        "The train was late, which was no surprise."
      ]
    },
    {
      name: "At work",
      ex: [
        "The person you need is on leave.",
        "This is the file I was looking for.",
        "Is there anything I can help with?",
        "The meeting we had yesterday was useful."
      ]
    }
  ],
  talk: {
    title: "A short talk: old photos",
    lines: [
      [
        "Nikhil",
        "Who is the woman *who* is holding the baby?"
      ],
      [
        "Asha",
        "That's my grandmother. And this is the house *where* she grew up."
      ],
      [
        "Nikhil",
        "And the man *whose* face I can't see?"
      ],
      [
        "Asha",
        "That's my uncle, *who* hates cameras!"
      ],
      [
        "Nikhil",
        "Is he the one *you told me about*? The one *who* walked to Nepal?"
      ],
      [
        "Asha",
        "Yes. The bag *he is carrying* is still in our house."
      ],
      [
        "Nikhil",
        "He was gone for a year, *which* must have been hard for the family."
      ],
      [
        "Asha",
        "It was. But *what* he remembers is the food!"
      ]
    ]
  },
  when: {
    yes: [
      {
        name: "Saying which person or thing you mean",
        r: "Add the part straight after the noun, with no commas: \"who\" for a person, \"that\" for a thing. Before another person you can leave the word out.",
        ex: [
          "The developer who fixed it is on leave.",
          "Open the file that has the error.",
          "The bug we found is small."
        ]
      },
      {
        name: "An extra fact about someone already named",
        r: "Put it between commas, with \"who\" or \"which\", never \"that\".",
        ex: [
          "Asha, who joined in May, leads the team.",
          "The search API, which we released last week, is faster."
        ]
      },
      {
        name: "A comment on what you have just said",
        r: "Add a comma and \"which\". It stands for the whole idea before it.",
        ex: [
          "The build failed again, which means we slip by a day.",
          "She replied in an hour, which was a nice surprise."
        ]
      },
      {
        name: "Saying whose it is",
        r: "Use \"whose\" + noun, for a person, a team or a thing.",
        ex: [
          "We called the customers whose payments failed.",
          "The colleague whose laptop crashed is using mine."
        ]
      },
      {
        name: "A place, a case or a time",
        r: "Use \"where\" for a place or a case, \"when\" for a time, and \"why\" after \"the reason\".",
        ex: [
          "It fails in cases where the list is empty.",
          "This is the room where we hold stand-ups."
        ]
      },
      {
        name: "A number out of a group",
        r: "After a comma, write \"two of which\" for things and \"most of whom\" for people.",
        ex: [
          "We ran 400 tests, 12 of which failed.",
          "The team has nine engineers, most of whom work remotely."
        ]
      }
    ],
    no: [
      {
        name: "Asking a question with who or which",
        ex: "Who fixed the login bug?",
        t: "ask"
      },
      {
        name: "A question inside a sentence",
        ex: "Do you know who fixed it?",
        t: "indirect-q"
      },
      {
        name: "A shorter phrase, with -ing or the third form",
        ex: "The ticket assigned to me is blocked.",
        t: "ing-clauses"
      },
      {
        name: "Making one part stand out",
        ex: "It was Meera who found the leak.",
        t: "emphasis"
      }
    ]
  },
  anim: {
    kind: "frames",
    labels: {
      who: "person or thing",
      small: "who, that",
      verb: "which one",
      what: "the main point"
    },
    frames: [
      {
        tab: "Plain",
        blocks: [
          [
            "who",
            "the tester"
          ],
          [
            "what",
            "has left"
          ]
        ],
        end: ".",
        say: "The tester has left.",
        note: "A full sentence. But which tester?"
      },
      {
        tab: "who",
        blocks: [
          [
            "who",
            "the tester"
          ],
          [
            "small",
            "who"
          ],
          [
            "verb",
            "found the bug"
          ],
          [
            "what",
            "has left"
          ]
        ],
        end: ".",
        say: "The tester who found the bug has left.",
        note: "The answer opens up right after the person. \"who\" stands for the tester: never \"who she found\"."
      },
      {
        tab: "that",
        blocks: [
          [
            "who",
            "the link"
          ],
          [
            "small",
            "that"
          ],
          [
            "verb",
            "Priya shared"
          ],
          [
            "what",
            "is broken"
          ]
        ],
        end: ".",
        say: "The link that Priya shared is broken.",
        note: "For a thing use \"that\" or \"which\". It stands for the link, so never add \"it\": not \"shared it\"."
      },
      {
        tab: "Leave out",
        blocks: [
          [
            "who",
            "the link"
          ],
          [
            "verb",
            "Priya shared"
          ],
          [
            "what",
            "is broken"
          ]
        ],
        end: ".",
        say: "The link Priya shared is broken.",
        note: "Another person, Priya, follows, so \"that\" can go. In \"who found the bug\" it is the person and must stay."
      },
      {
        tab: "Commas",
        blocks: [
          [
            "who",
            "Asha,"
          ],
          [
            "small",
            "who"
          ],
          [
            "verb",
            "found the bug,"
          ],
          [
            "what",
            "has left"
          ]
        ],
        end: ".",
        say: "Asha, who found the bug, has left.",
        note: "A name already says which person. So the fact is extra: two commas, and \"who\", never \"that\"."
      }
    ]
  },
  form: [
    [
      "a person",
      "who (or that)",
      "The developer who fixed it is on leave."
    ],
    [
      "a thing",
      "that or which",
      "The bug that broke the login is fixed."
    ],
    [
      "not the person: often nothing",
      "(who / that / which) + person + verb",
      "The bug we found is small."
    ],
    [
      "his, her, its, their",
      "whose + noun",
      "The client whose order failed has called."
    ],
    [
      "a place, a time, a reason",
      "where, when, why",
      "This is the room where we hold stand-ups."
    ],
    [
      "with to, with, on, about",
      "the preposition stays at the end",
      "This is the team I work with."
    ],
    [
      "an extra fact, between commas",
      ", who ... , or , which ... , (never that)",
      "Asha, who joined in May, leads the team."
    ],
    [
      "a comment on the whole idea",
      ", which + verb",
      "The build failed, which means we slip a day."
    ],
    [
      "a number out of a group",
      "two of which, most of whom",
      "We found six bugs, two of which are critical."
    ],
    [
      "formal writing",
      "to whom, with which, in which",
      "The client to whom I spoke has agreed."
    ],
    [
      "the thing that",
      "what",
      "What I need is the log file."
    ]
  ],
  rules: [
    {
      r: "Formal writing puts the preposition first, with \"whom\" for a person and \"which\" for a thing. In speech, \"whom\" is rare: say \"who\", or nothing.",
      ex: [
        "The client to whom I spoke has agreed.",
        "This is the system on which the old reports depend.",
        "The client I spoke to has agreed."
      ],
      not: "The client to who I spoke has agreed.",
      more: true
    },
    {
      r: "To give a number out of a group, write a comma and then \"two of which\", \"most of whom\" or \"none of which\". It is common in reports.",
      ex: [
        "We ran 400 tests, 12 of which failed.",
        "The team has nine engineers, most of whom work remotely."
      ],
      not: "We ran 400 tests, 12 of them failed.",
      more: true
    },
    {
      r: "You can often drop \"who is\" or \"that was\" before an -ing form or a third form. The Participle clauses topic has more.",
      ex: [
        "The engineer working on it is on leave.",
        "The ticket assigned to me is blocked.",
        "Users affected by the outage will get an email."
      ],
      more: true
    },
    {
      r: "American editors keep \"that\" for parts with no commas and \"which\" for parts with commas. British writers use \"which\" in both. \"that\" with no commas is safe everywhere.",
      ex: [
        "The build that failed last night is fixed.",
        "The build which failed last night is fixed."
      ],
      more: true
    }
  ],
  vs: [
    {
      title: "Everyday, or formal?",
      cols: [
        "speech, chat, most email",
        "formal writing"
      ],
      rows: [
        [
          "the team I work with",
          "the team with which I work",
          "The preposition moves to the front, and \"which\" must appear."
        ],
        [
          "the person I spoke to",
          "the person to whom I spoke",
          "After a preposition, a person takes \"whom\"."
        ],
        [
          "a feature where users can save drafts",
          "a feature in which users can save drafts",
          "Both are standard. \"wherein\" belongs to legal texts."
        ]
      ],
      tip: "The first column is right, not lazy. Never mix the two: \"the team with which I work with\" has one \"with\" too many."
    }
  ],
  say: [
    {
      r: "Commas are heard as two short pauses, and the voice drops lower for the extra fact. A part with no commas runs on in one breath.",
      ex: [
        "Asha, who joined in May, leads the team.",
        "The developer who fixed it is on leave."
      ]
    },
    {
      r: "The joining \"that\" is weak: \"dhuht\". Only the pointing \"that\" is strong: THAT bug.",
      ex: [
        "The bug that broke the login is fixed.",
        "Not this bug. That bug."
      ]
    },
    {
      r: "\"which\" starts with round lips, a w sound, not a v: WICH. \"who\" is \"hoo\", and \"whose\" is \"hooz\".",
      ex: [
        "The build failed, which means we slip by a day.",
        "The client whose order failed has called."
      ]
    },
    {
      r: "\"whose\" and \"who's\" sound the same. In writing, test it: \"who's\" opens to \"who is\" or \"who has\". If that does not fit, write \"whose\".",
      ex: [
        "Who's on call tonight?",
        "Whose laptop is this?"
      ]
    },
    {
      r: "When the word is left out, do not pause where it was. The noun and the person run together.",
      ex: [
        "That's the bug we fixed yesterday.",
        "The team I work with is in Pune."
      ]
    }
  ],
  traps: [
    {
      wrong: "The man who he fixed the tap has gone.",
      right: "The man who fixed the tap has gone.",
      note: "\"Who\" already stands for the man. With \"he\" as well, you say it twice. (Step 3)",
      habit: true
    },
    {
      wrong: "This is the shirt which I bought it in Delhi.",
      right: "This is the shirt which I bought in Delhi.",
      note: "\"Which\" stands for the shirt, so there is no \"it\". Most natural of all: the shirt I bought in Delhi. (Step 3)",
      habit: true
    },
    {
      wrong: "The person which called you is at the door.",
      right: "The person who called you is at the door.",
      note: "A person takes \"who\" or \"that\", never \"which\". (Step 2)"
    },
    {
      wrong: "The man sells milk comes at six.",
      right: "The man who sells milk comes at six.",
      note: "A verb, \"sells\", comes next, so \"who\" must stay. (Step 4)"
    },
    {
      wrong: "I have a friend who his wife is a dentist.",
      right: "I have a friend whose wife is a dentist.",
      note: "For his, her or their, say \"whose\". (Step 5)",
      habit: true
    },
    {
      wrong: "This is the friend I went to school.",
      right: "This is the friend I went to school with.",
      note: "You go to school with a friend, so \"with\" must stay, at the end. (Step 6)",
      habit: true
    },
    {
      wrong: "I do not like the way how he speaks.",
      right: "I do not like the way he speaks.",
      note: "\"The way\" and \"how\" do the same job. Keep one of them. (Step 7)",
      habit: true
    },
    {
      wrong: "My wife, that is a teacher, gets home at four.",
      right: "My wife, who is a teacher, gets home at four.",
      note: "Between commas, say \"who\" for a person and \"which\" for a thing. (Step 8)"
    },
    {
      wrong: "All what I know is in this letter.",
      right: "All that I know is in this letter.",
      note: "After \"all\" use \"that\" or nothing. \"What\" stands alone: What I know is in this letter. (Step 10)",
      habit: true
    },
    {
      wrong: "We added a feature wherein users can export reports.",
      right: "We added a feature where users can export reports.",
      note: "\"wherein\" is common in Indian office writing. Elsewhere it belongs to legal texts. Say \"where\", \"in which\" or \"that lets users\".",
      habit: true
    }
  ],
  practice: [
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "The woman ___ lives next door is a doctor.",
      options: [
        "who",
        "which",
        "whose"
      ],
      answer: 0,
      why: "A woman is a person, so: who."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "Where is the bag ___ has my keys in it?",
      options: [
        "who",
        "that",
        "what"
      ],
      answer: 1,
      why: "A bag is a thing, so \"that\" or \"which\". \"What\" cannot follow a noun."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "The woman who she teaches my son is Kavita.",
      answers: [
        "The woman who teaches my son is Kavita.",
        "The woman that teaches my son is Kavita.",
        "The woman teaching my son is Kavita.",
        "Kavita is the woman who teaches my son.",
        "Kavita is the woman that teaches my son."
      ],
      why: "\"Who\" already stands for the woman, so there is no \"she\"."
    },
    {
      t: "order",
      stage: 2,
      step: 4,
      tiles: [
        "the",
        "food",
        "you",
        "made",
        "was",
        "lovely"
      ],
      answers: [
        "The food you made was lovely."
      ],
      why: "\"You made\" follows \"the food\" directly. \"That\" is left out because \"you\" comes next."
    },
    {
      t: "fill",
      stage: 2,
      step: 5,
      q: "I spoke to the neighbour ___ car was stolen.",
      answers: [
        "whose"
      ],
      why: "It is the neighbour's car, so: whose."
    },
    {
      t: "place",
      stage: 2,
      step: 7,
      words: [
        "This",
        "is",
        "the",
        "hotel",
        "we",
        "stayed",
        "last",
        "year."
      ],
      gap: 4,
      word: "where",
      options: [
        "where",
        "which",
        "who"
      ],
      why: "We stayed in the hotel, so it is a place where something happened: where."
    },
    {
      t: "fix",
      stage: 2,
      step: 3,
      wrong: "This is the shirt that I bought it yesterday.",
      answers: [
        "This is the shirt that I bought yesterday.",
        "This is the shirt which I bought yesterday.",
        "This is the shirt I bought yesterday."
      ],
      why: "\"That\" already stands for the shirt, so there is no \"it\"."
    },
    {
      t: "choose",
      stage: 2,
      step: 8,
      q: "Our flat, ___ is near the metro station, has two balconies.",
      options: [
        "that",
        "where",
        "which"
      ],
      answer: 2,
      why: "An extra fact between commas takes \"which\", never \"that\". \"Where\" would need a person after it."
    },
    {
      t: "fix",
      stage: 2,
      step: 10,
      wrong: "Everything what you said is correct.",
      answers: [
        "Everything that you said is correct.",
        "Everything you said is correct.",
        "Everything which you said is correct.",
        "What you said is correct."
      ],
      why: "After \"everything\" use \"that\" or nothing. \"What\" stands alone."
    },
    {
      t: "fill",
      stage: 2,
      step: 6,
      q: "This is the film I was talking ___.",
      answers: [
        "about",
        "of"
      ],
      why: "You talk \"about\" a film. The small word stays at the end."
    },
    {
      t: "fix",
      stage: 3,
      step: 8,
      wrong: "My brother, that he lives in Dubai, is the person which gave me this watch.",
      answers: [
        "My brother, who lives in Dubai, is the person who gave me this watch.",
        "My brother, who lives in Dubai, is the person that gave me this watch.",
        "My brother, who lives in Dubai, is the one who gave me this watch.",
        "My brother, who lives in Dubai, is the one that gave me this watch.",
        "My brother, who lives in Dubai, gave me this watch."
      ],
      why: "After a comma a person takes \"who\", with no \"he\". A person never takes \"which\"."
    },
    {
      t: "fix",
      stage: 3,
      step: 10,
      wrong: "All what I want is a phone who lasts all day.",
      answers: [
        "All that I want is a phone that lasts all day.",
        "All that I want is a phone which lasts all day.",
        "All I want is a phone that lasts all day.",
        "All I want is a phone which lasts all day.",
        "What I want is a phone that lasts all day.",
        "What I want is a phone which lasts all day.",
        "The only thing I want is a phone that lasts all day.",
        "The only thing I want is a phone which lasts all day.",
        "The only thing that I want is a phone that lasts all day.",
        "The only thing that I want is a phone which lasts all day."
      ],
      why: "After \"all\" use \"that\" or nothing, not \"what\". A phone is a thing, so \"that\" or \"which\"."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"The children who finished their lunch can go out and play.\" Who can go out?",
      options: [
        "All the children",
        "Only those who finished their lunch",
        "Only those who did not eat"
      ],
      answer: 1,
      why: "With no commas, the part says which children. The others must wait."
    },
    {
      t: "choose",
      stage: 1,
      step: 8,
      q: "\"The children, who finished their lunch, went out to play.\" How many finished their lunch?",
      options: [
        "All of them",
        "Some of them",
        "We cannot tell"
      ],
      answer: 0,
      why: "Between commas the part is an extra fact about all the children: they all finished."
    },
    {
      t: "choose",
      stage: 1,
      step: 4,
      q: "\"This is the woman who Rohan called.\" Who made the call?",
      options: [
        "The woman",
        "We cannot tell",
        "Rohan"
      ],
      answer: 2,
      why: "A person, Rohan, comes after \"who\", so Rohan called. \"The woman who called Rohan\" would be the other way round."
    },
    {
      t: "match",
      stage: 1,
      step: 8,
      left: [
        "My mother, who lives in Delhi,",
        "The woman who lives upstairs",
        "My phone, which is two years old,",
        "The phone that I lost"
      ],
      right: [
        "an extra fact about a person",
        "says which person",
        "an extra fact about a thing",
        "says which thing"
      ],
      why: "Commas mark an extra fact. With no commas, we need the part to know which one."
    },
    {
      t: "choose",
      stage: 2,
      step: 4,
      q: "In which sentence can you leave out \"that\"?",
      options: [
        "The bus that goes to Agra is full.",
        "The bus that we took was full.",
        "The bus that leaves at six is full."
      ],
      answer: 1,
      why: "After \"that\" comes a person, \"we\", so the word can go: the bus we took. In the others a verb comes next."
    },
    {
      t: "fix",
      stage: 2,
      step: 6,
      wrong: "Meera is the friend I went to Goa.",
      answers: [
        "Meera is the friend I went to Goa with.",
        "Meera is the friend who I went to Goa with.",
        "Meera is the friend that I went to Goa with.",
        "Meera is the friend whom I went to Goa with.",
        "Meera is the friend with whom I went to Goa."
      ],
      why: "You go with a friend, so \"with\" must stay, at the end."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "The train is an hour late, ___ means we will miss the wedding.",
      answers: [
        "which"
      ],
      why: "A comma and \"which\" comment on the whole idea before it. \"What\" and \"that\" cannot do this."
    },
    {
      t: "choose",
      stage: 2,
      q: "We bought twelve eggs, ___ were broken.",
      options: [
        "two of which",
        "two of them",
        "two of that"
      ],
      answer: 0,
      why: "\"Two of which\" joins the two halves. \"Two of them were broken\" is a full sentence, so it would need \"and\" or a full stop."
    },
    {
      t: "order",
      stage: 2,
      step: 6,
      tiles: [
        "the",
        "people",
        "I",
        "work",
        "with",
        "are",
        "very",
        "kind"
      ],
      answers: [
        "The people I work with are very kind."
      ],
      why: "The small word \"with\" stays at the end of the part, right after \"work\"."
    },
    {
      t: "place",
      stage: 2,
      words: [
        "The",
        "doctor",
        "to",
        "I",
        "spoke",
        "was",
        "very",
        "kind."
      ],
      gap: 3,
      word: "whom",
      options: [
        "whom",
        "who",
        "that"
      ],
      why: "Straight after a small word such as \"to\", a person takes \"whom\". Everyday form: the doctor I spoke to."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A design document for an international client. Use the form that is standard everywhere.",
      plain: "We built a feature wherein users can save drafts.",
      answers: [
        "We built a feature where users can save drafts.",
        "We built a feature that lets users save drafts.",
        "We built a feature in which users can save drafts.",
        "We built a feature that allows users to save drafts."
      ],
      need: [
        {
          label: "\"where\", \"that\" or \"in which\" after \"feature\"",
          any: [
            "feature where",
            "feature that",
            "feature in which",
            "feature which",
            "feature for saving",
            "feature to save",
            "feature so that",
            "feature so users",
            "feature for users to"
          ]
        },
        {
          label: "Keep the point: users save drafts",
          re: "\\bdrafts?\\b"
        }
      ],
      avoid: [
        {
          label: "\"wherein\" belongs to legal texts: say \"where\" or \"in which\"",
          any: [
            "wherein",
            "where in",
            "in where",
            "that it lets",
            "which it lets"
          ]
        }
      ],
      bad: [
        "We built a feature wherein the users can save their drafts.",
        "We built a feature where in users can save drafts.",
        "We built a feature that it lets users save drafts."
      ],
      why: "\"where\" and \"in which\" do the same job and are understood everywhere. \"that lets users\" is often the shortest.",
      step: 7
    },
    {
      t: "fix",
      stage: 2,
      step: 7,
      wrong: "I like the way how she sings.",
      answers: [
        "I like the way she sings.",
        "I like how she sings.",
        "I like the way that she sings.",
        "I like the way in which she sings."
      ],
      why: "\"The way\" and \"how\" do the same job, so keep one of them."
    },
    {
      t: "dictate",
      stage: 2,
      step: 4,
      say: "That's the film we saw last week.",
      why: "No \"that\" or \"which\" is said after \"film\", and there is no pause: the film we saw."
    },
    {
      t: "say",
      stage: 2,
      step: 9,
      text: "The train is late again, which means I'll miss my class."
    },
    {
      t: "build",
      stage: 3,
      step: 9,
      start: "The shop is closed.",
      steps: [
        {
          add: "that sells school books",
          answers: [
            "The shop that sells school books is closed."
          ],
          bad: [
            "The shop that it sells school books is closed.",
            "The shop who sells school books is closed.",
            "The shop is closed that sells school books."
          ]
        },
        {
          add: "which means we have to go to the market",
          answers: [
            "The shop that sells school books is closed, which means we have to go to the market."
          ],
          bad: [
            "The shop that sells school books is closed, what means we have to go to the market.",
            "The shop that sells school books is closed, which it means we have to go to the market."
          ]
        }
      ],
      why: "The first part says which shop, so no commas. The second comments on the whole idea: a comma and \"which\"."
    },
    {
      t: "upgrade",
      stage: 3,
      ask: "A status update. Join the two sentences into one, starting with \"The fix\".",
      plain: "Kavita wrote a fix. The fix is in review.",
      answers: [
        "The fix that Kavita wrote is in review.",
        "The fix Kavita wrote is in review.",
        "The fix which Kavita wrote is in review."
      ],
      need: [
        {
          label: "One sentence: The fix (that) Kavita wrote ...",
          re: "^the fix (that |which )?(kavita (wrote|has written|made|raised|pushed|submitted|did)|(was )?written by kavita)\\b"
        },
        {
          label: "Say where it is now: in review",
          any: [
            "in review",
            "under review",
            "being reviewed",
            "with the reviewers",
            "waiting for review",
            "awaiting review"
          ]
        }
      ],
      avoid: [
        {
          label: "No second \"it\": \"that\" already stands for the fix",
          any: [
            "wrote it",
            "written it",
            "made it",
            "raised it",
            "pushed it",
            "review it is"
          ]
        }
      ],
      bad: [
        "The fix that Kavita wrote it is in review.",
        "The fix who Kavita wrote is in review.",
        "The fix what Kavita wrote is in review."
      ],
      why: "The part \"Kavita wrote\" goes right after \"The fix\" and says which fix. \"that\" stands for the fix, so no \"it\" follows.",
      step: 3
    },
    {
      t: "fix",
      stage: 3,
      step: 3,
      wrong: "The people who lives upstairs, they are from Kerala.",
      answers: [
        "The people who live upstairs are from Kerala.",
        "The people that live upstairs are from Kerala.",
        "The people living upstairs are from Kerala.",
        "The people upstairs are from Kerala."
      ],
      why: "\"The people\" is more than one, so the verb is \"live\". They are named once: no \"they\" after it."
    },
    {
      t: "fix",
      stage: 2,
      step: 1,
      wrong: "I know a man he repairs old watches.",
      answers: [
        "I know a man who repairs old watches.",
        "I know a man that repairs old watches.",
        "I know a man, and he repairs old watches."
      ],
      why: "\"He repairs\" would start a new sentence. \"Who\" joins the two."
    },
    {
      t: "place",
      stage: 2,
      step: 1,
      words: [
        "The",
        "shoes",
        "are",
        "under",
        "the",
        "bed",
        "are",
        "mine."
      ],
      gap: 2,
      word: "that",
      options: [
        "that",
        "who",
        "what"
      ],
      why: "\"That are under the bed\" says which shoes, and it goes straight after \"shoes\"."
    },
    {
      t: "fill",
      stage: 1,
      step: 1,
      q: "The boy ___ is wearing the red shirt is my son. (join the two facts)",
      answers: [
        "who",
        "that"
      ],
      why: "\"Who\" goes straight after \"the boy\" and tells us which boy."
    },
    {
      t: "choose",
      stage: 2,
      step: 2,
      q: "I have two cousins who ___ in Canada.",
      options: [
        "lives",
        "live"
      ],
      answer: 1,
      why: "The verb follows \"two cousins\", which is \"they\": live."
    },
    {
      t: "fix",
      stage: 2,
      step: 2,
      wrong: "The doctor which saw my father was very kind.",
      answers: [
        "The doctor who saw my father was very kind.",
        "The doctor that saw my father was very kind."
      ],
      why: "A doctor is a person, so \"who\" or \"that\", never \"which\"."
    },
    {
      t: "fix",
      stage: 2,
      step: 4,
      wrong: "The woman lives opposite us is a dentist.",
      answers: [
        "The woman who lives opposite us is a dentist.",
        "The woman that lives opposite us is a dentist.",
        "The woman living opposite us is a dentist.",
        "The woman opposite us is a dentist."
      ],
      why: "A verb, \"lives\", comes next, so \"who\" must stay."
    },
    {
      t: "fix",
      stage: 2,
      step: 5,
      wrong: "I met a boy who his father is a pilot.",
      answers: [
        "I met a boy whose father is a pilot."
      ],
      why: "\"Who his\" becomes one word: whose."
    },
    {
      t: "choose",
      stage: 2,
      step: 5,
      q: "The family ___ dog barks all night has moved.",
      options: [
        "who's",
        "whose",
        "which"
      ],
      answer: 1,
      why: "It is their dog: whose. \"Who's\" means \"who is\" or \"who has\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 9,
      q: "She cooked for all of us, ___ was very kind of her.",
      answers: [
        "which"
      ],
      why: "It is a comment on all she did: a comma and \"which\"."
    },
    {
      t: "fill",
      stage: 2,
      step: 10,
      q: "Excuse me, this is not ___ I ordered. (one word)",
      answers: [
        "what"
      ],
      why: "There is no noun before it, and it means \"the thing that\": what."
    },
    {
      t: "order",
      stage: 2,
      step: 10,
      tiles: [
        "is",
        "there",
        "anything",
        "I",
        "can",
        "bring"
      ],
      answers: [
        "Is there anything I can bring?"
      ],
      why: "After \"anything\" you can say \"that\" or nothing, but never \"what\".",
      end: "?"
    }
  ],
  tasks: [
    {
      kind: "write",
      ask: "Describe your family or friends in five sentences. Say which person or thing you mean each time, and add one extra fact.",
      min: 5,
      checklist: [
        "One part with no commas that says which one: \"the friend who ...\"",
        "One extra fact between commas, with \"who\" or \"which\"",
        "No second \"he\", \"it\" or \"them\" after \"who\", \"which\" or \"that\""
      ],
      model: "I have a cousin who lives in Canada and a cousin who lives in Kochi. My mother, who is seventy, still teaches music at home. The friend I talk to most is Joseph. The flat where we live is small, but it has a balcony that gets the morning sun. My son plays the drums, which is hard for the neighbours."
    },
    {
      kind: "speak",
      ask: "Introduce three people or tools you work with, one sentence each: \"X is the person who ...\", \"Y, which we adopted last year, ...\", \"The tool I use most is ...\".",
      secs: 45,
      checklist: [
        "\"who\" for people, \"that\" or \"which\" for things",
        "Two short pauses around one extra fact",
        "One part with the word left out: \"the tool I use\""
      ],
      model: "Farhan is the person who reviews every database change. Our build tool, which we adopted last year, has cut the build time in half. The tool I use most is the log viewer, because most of the bugs I get are in production. The person I learn most from is Kavita, whose design notes are always clear."
    }
  ],
  probe: [
    3,
    7,
    18
  ],
  see: [
    "t:ing-clauses",
    "t:emphasis",
    "t:pronouns",
    "t:agree",
    "t:writing",
    "u:wr-punctuation",
    "u:sp-explain-tech",
    "u:sp-project",
    "u:sn-v-w"
  ],
  advPractice: [
    20,
    22
  ]
};
