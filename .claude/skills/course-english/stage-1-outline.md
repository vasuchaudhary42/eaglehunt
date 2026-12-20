# English for your career: the baseline of weeks 3 to 8 (days 13 to 48)

This is the outline that the six lesson authors of weeks 3 to 8 write from, one week each, in parallel.
Everything shared is fixed here: the story, the people and their facts, the day titles, the pattern ids,
the 180 word ids, the sound ids and parts, the speak slots, the checkpoints. An author may improve a trap
or a scene detail inside their own week. An author may not change an id, a word, a title, a date, a
person, or the point where the week ends.

The sound definitions are in `sounds-w03.js` to `sounds-w08.js` beside this file.
Read section 6 first if you are the editor: five of the twelve sound points need one small new kind.

Rules that stay as they were in `author-brief-week-2.md` and are not repeated here: the shape of a day,
the paragraph rules (60 to 100 words, aim for 80 to 95, the five words, the pattern four times, pause and
strong marks), ten drills with k02, k05 and k09 the cleanest, the word card, the write task, British
spelling, no Hindi, no em dash, no grammar terms.

---

## 1. The story of Stage 1 (weeks 3 to 8)

### Where weeks 1 and 2 left it

Vikram Verma is a new web developer at a software company in Vadodara. The team builds a travel app.
Vikram writes the code for the search page. In week 2 he was moved for a short time to the payment page,
because another developer was on leave. On his third Monday he gave his first clear stand-up update: he
has three bugs on the payment form, he knows the reason for two, he thinks the third comes from the auth
service, he needs access to that service and thirty minutes with Varsha, and he wants to finish all three
by Thursday.

### The people (fixed facts; never contradict them)

| Person | Who | Voice and habits |
|---|---|---|
| **Vikram Verma** | Web developer, search page. Joined on Monday 6 January, so "two months ago" in weeks 6 to 8. Home town: Valsad. A degree in computer science from a college in Surat. Before this job he worked at a small web agency in Surat. His parents live in Valsad. | Careful, a little nervous, honest. He grows from three sentences on day 1 to two minutes on day 48. |
| **Vivian West** | His manager. Often with clients. | Warm, wise, few words. She decides who travels and who speaks. |
| **Kavita** | Lead of the backend team. Leads the stand-up at 9:30. | Calm, exact, never angry. She teaches by asking questions. |
| **Vidya** | Tester. | Friendly, quick, likes a joke. Vikram's first friend at work. |
| **Waseem** | Designer. | Often late, easy-going. Asks for "one small change". |
| **Varsha** | Architect, owner of the design. Gives access. | Busy, fair. Asks good questions at the Wednesday review. |
| **Tarun Kapoor** (new, week 3) | Senior backend developer, owner of the auth service. His name carries p, t and k. | Quiet, headphones on, short answers. Not unfriendly: he simply waits for a clear question. |
| **Sam Menon** (new, week 4) | Head of product at the client, a travel company in Vizag. His name carries the two vowels of "bad" and "bed". | Direct, polite, counts every second a page takes. |
| **Stuti** (new, week 5) | Backend developer, owner of the payment page. She is the developer who was on leave. Her name starts with st. | Organised, generous with praise, reads every note. |
| **Zoya Joshi** (new, week 6) | Project manager at the client, works for Sam Menon. Her name carries z, j and sh. Joined the client in 2019. | Speaks fast, writes exact schedules, thanks people who tell her bad news early. |

No other named person appears in weeks 3 to 8. Extra names in drills come from the usual list (Asha, Rohan,
Meera, Farhan, Anita, Joseph, Priya, Arjun...).

### The technical thread (fixed facts)

- The third payment bug: on the test server, users are logged out in the middle of a payment. Cause: in the
  config file of the auth service the login token lives for only five minutes in the test environment.
  A slow payment takes six minutes or more.
- The search page has four screens: the search form, the results list, the filters and the hotel details.
- The client's requests after the demo (week 7): a map view (already planned for April) and a fix for the
  filters, which are lost when the user taps Back.

### The calendar (fixed; weeks 6 to 8 depend on it)

| Date | What |
|---|---|
| Monday 10 March | Zoya Joshi's mail with the schedule |
| Wednesday 12 March | Cab at five fifteen, flight to Vizag at six fifty in the morning. Vivian, Kavita and Vikram travel. |
| Thursday 13 March | Demo at the client's office at ten thirty: room 14 on the fourth floor |
| Friday 14 March | Flight home |
| Friday 28 March | Release of the filter fix (the date Vikram promises in week 7) |
| Monday 31 March | Kickoff call with the client's new team. Everyone gives a two-minute introduction. |

### The arc, week by week

**Week 3. Asking for help.** Present-tense narration, as in weeks 1 and 2. The third bug will not move.
The one person who knows the auth service is Tarun Kapoor, a senior developer who sits with his headphones
on and whom Vikram has never spoken to. The human thread: Vikram is afraid to disturb a senior, and his
first questions come out in the wrong order ("Why the token is not valid?"). Vidya tells him that Tarun
is not angry, only quiet. Day by day Vikram learns to ask a first question, a "why isn't it" question,
a polite request, a request for exactly what he needs, a "what does it mean" question and a "who owns it"
question. On Thursday, his own deadline, two bugs are fixed and the cause of the third is clear but not
yet changed. He tells Kavita so, plainly. Small win: Kavita says he asked the right people the right
questions. **The week ends** with the cause known (the token lives only five minutes on the test server)
and Tarun ready to change the value on Monday.

**Week 4. What you did yesterday.** From here a story may be told in the past. Tarun changes the value, the
third bug closes, and Vikram learns to report finished work: what he did yesterday, how it was, the whole
story of the bug told to Waseem at lunch. Then his first real mistake. At that lunch Waseem asks for one
small change to the Pay button. Vikram pushes it on Thursday evening and leaves without the full tests.
On Friday at ten Sam Menon, the client's head of product, joins a demo call, taps Pay and gets a blank
page. The human thread: shame, a bad night, and the choice to say it before anyone asks. Vikram goes to
Kavita: "I made a mistake. I didn't run the full tests." Kavita asks five calm questions with "did" and
blames nobody. Small win: "You said it early, and you said it clearly." **The week ends** with the button
fixed, one new line on the team's checklist, and Kavita's news that Stuti comes back from leave on Monday
and will need notes on the payment work.

**Week 5. Things and amounts.** Present-tense narration; people speak in the past where they need it.
Stuti is back and takes the payment page again. Vikram hands his work over: the information he has, the
feedback from Sam, the code, the documentation, the open comments, how many tasks are left and how much
time they need. Then he returns to his own search page and describes what is in it. The human thread: he
is a little sad to give the payment page back, and he fears his notes are a mess. Small win: Stuti says it
is the clearest hand-over she has had, and she gives him one suggestion in return. **The week ends** with
Vikram's summary to Vivian (four screens, three complete, not much work left, one risk: speed on slow
phones) and her answer: the client wants to see the new search in Vizag, Zoya Joshi will send the schedule
on Monday, and Vikram is coming too.

**Week 6. Time and place.** Vikram's first work trip. Days 31 and 32 fix the days and times from Zoya
Joshi's schedule (present tense: a timetable). Days 33 and 34 are the journey and the client's office: the
cab, the flight, the hotel, reception, the fourth floor. Days 35 and 36 are the small talk before the demo
and the demo itself, told in the past. The human thread: numbers. Vikram says "six fifty" and the driver
hears "six fifteen"; at reception "room fourteen" becomes "room forty". He learns to stretch the -teen and
to say the digits: "one four". Small win: in the demo Sam mishears "one point five seconds", Vikram says
it again digit by digit, and Sam smiles: last month the old search took four seconds. **The week ends**
at the end of the demo, with Sam's words: "Good. Now, we have a few requests."

**Week 7. Plans and promises.** Still in the demo room on day 37, then home. Sam asks for a map view and
a fix for the filters. Vikram learns the three ways to talk about what comes next: a decision made now
("I'll send you the numbers this evening"), a plan already made ("We're going to add the map view in
April"), and a fixed arrangement ("I'm calling Zoya at eleven"). The human thread: happy after the demo,
he promises too fast: "I'll fix the filters this week." On the flight home Kavita asks: "Are you going to
finish it this week?" He is not. The fix needs two weeks. He writes to Zoya that night and gives an honest
date, Friday 28 March. Small win: Zoya's reply on Monday: "Thank you for telling us early. The
twenty-eighth is fine." And Sam thanks him for the numbers, which arrived the same evening, as promised.
**The week ends** with a written plan (if the tests pass on Wednesday, we will release on the
twenty-eighth) and Vivian's news: on Monday 31 March the client's new team joins a kickoff call, and
everyone, Vikram too, will introduce themselves in two minutes.

**Week 8. Stage review: "Tell me about yourself".** Vikram writes his two minutes and four people help.
Vidya hears the first draft (too long: shorter is better). Kavita tells him what the best introductions
do. Vivian corrects "Myself and Kavita fixed it" and tells him to say "I" for his own work. Vidya hears
"one of my colleagues tests everything" and laughs. On Friday Kavita plays the client and asks follow-up
questions. The human thread closes the circle of day 1: then he had three sentences and a dry mouth; now
he has two minutes, and the hard part is to slow down and pause. On Monday 31 March he speaks on the
kickoff call. Small win: Zoya says, "Now I know who to ask about search," and Vivian writes one line:
"The clearest introduction on the call." **Stage 1 ends** there. Week 9 can start from one fact: Vikram
has been in the team for almost three months, and people now ask him about his experience.

---

## 2. The grammar budget

An author uses in stories, drills, words, write and speak only what the learner has met by that day.

| By the start of | The learner has met | Still closed (never in drills; in a story only where marked) |
|---|---|---|
| Week 3 | am / is / are with a, an, the; present simple with -s, has, goes, does; do / does questions; don't / doesn't; always, usually, often, never and their place; "I work" against "I am working"; know, need, want with no -ing. Also met as fixed pieces: "can", "there are five of us", "want to", "need to", "because", "so". | Past, will, going to, have done, comparing words, if |
| Week 4 | + question word order with is, are, can (`ask-order`, `ask-order-mix`); can / could requests and "tell me, send me, explain it to me" (`can-could`, `could-mix`); what, why, how with do / does (`ask-what-how`); who and what as the doer (`ask-who-what`) | As above. Also closed: "Could you tell me where it is?" (week 16), "would you mind" (week 12), "should" (week 11) |
| Week 5 | + past with -ed; was / were; 40 irregular past forms; didn't + base form; Did you...? | "have done" (week 9), "was doing" (week 10), "was fixed" (week 14), "ago" (week 6: say "last week", "on Monday", "yesterday") |
| Week 6 | + information, feedback, code with no -s; some / any; much / many / a lot of / a few; there is / there are | will, going to, comparing words, if |
| Week 7 | + in / on / at for time; at / in / on and reach, arrive, go for place; ago, last, this morning | will, going to (a timetable in the present is fine in week 6: "The flight is on Wednesday") |
| Week 8 | + will and 'll; going to; "I'm meeting" for a fixed plan; if / when + present | Comparing words until day 43; "one of my" until day 46 |
| End of stage | + better / best, more / most, than, the same as; I, me, my, mine, myself; one of my + plural | Everything from week 9 on |

Closed for the whole of Stage 1, with what to write instead:

| Do not write | Because | Write |
|---|---|---|
| "I have worked here for two years", "I have fixed it" | week 9 | "I joined two years ago", "I fixed it yesterday" |
| "I was testing when it crashed" | week 10 | "I tested the page. Then the server crashed." |
| "The fix was deployed" | week 14 | "We deployed the fix" |
| "the developer who was on leave", "the file that holds the value" | week 14 | two short sentences |
| "must", "have to", "should", "might", "would" | weeks 11 to 13 | "need to", "can", "I want to" |
| "He said that he was busy" | week 16 | direct speech: "I'm busy," he says. |
| "Could you tell me where the file is?" | week 16 | "Where is the file?" or "Could you show me the file?" |
| "although", "unless", "whereas" | weeks 10, 13, 19 | "but", "and", "so", "because" |

Two more rules. Inside a week, a pattern is used only from its own day on: day 19 has no "was" and no
"went", day 20 has no "went", days 19 to 22 have no "didn't" and no "Did you". And every author of weeks
5 to 8 should let the 40 past forms of week 4 come back in stories and drills, because two days are not
enough to make them safe.

---

## 3. The weeks

How to read the tables. **Pattern**: the id, then the real mistake and the right form. **Five words**:
id = the word unless shown; each with its trap and its strong part in capitals (a word with no capitals
has one part). **Sound**: the id, the part, and what this part adds. A pair sound gets `hear` items; a
`stress` sound gets `stress` items on words from the paragraph; a `line` sound is the proposed new kind
(section 6), and every `line` day also has a fallback written under its table.

---

### Week 3. Asking for help (days 13 to 18)

**Why now.** Week 2 ended with "what I need". The next thing a developer does every day is turn a need
into a question to a busy person. This is also where the learner's most frequent mistake lives: "Why you
are late?", "What means this?", "How to run this?". Weeks 1 and 2 already taught the two simple question
shapes (Are you...? Do you...?). Week 3 makes them hold when a question word, a long subject, "not" or
"can" is added, and adds the polite request.

The plan's first and third patterns overlap (see section 6). They are split like this: days 13 and 14 are
questions built with is, are and can; days 17 and 18 are questions built with do and does, and questions
with no helper at all.

| Day | Title | Story scene | Pattern (id) | Five words | Sound |
|---|---|---|---|---|---|
| 13 | Ask a first question | Tuesday. The third bug needs Tarun Kapoor, and Vikram has never spoken to him. He asks Vidya first: "Who is Tarun? Where is his desk? Is he busy now? When is he free? Why is everyone afraid of him?" Vidya laughs: "He isn't angry. He is only quiet." | `ask-order`: after a question word, is / are / can comes before the person. Mistake: "Why you are late? Where I can find the logs? What you are doing?" Right: "Why are you late? Where can I find the logs? What are you doing?" | **doubt** ("I have a doubt" -> "I have a question"; "doubt" means you think it is not true: "I doubt it"; the b is silent), **stuck** ("I am struck with this bug" -> "I am stuck on this bug"), **busy** ("busy in work" -> "busy with work"; said BIZ-zy with z, never "biji"; BUS-y), **senior** ("senior than me" -> "senior to me"; "my senior" -> "a senior colleague"; SEN-ior), **afraid** ("afraid from" -> "afraid of"; also the polite no: "I'm afraid I can't"; a-FRAID) | `q-tone` part 1: a yes-or-no question climbs at the end ("Is he busy?") |
| 14 | Ask why something is not working | Wednesday morning. Vikram stands at Tarun's desk. Tarun takes off his headphones. Vikram has three questions ready: "Are you free for a moment? Why isn't the login token valid on the payment page? Where are the logs for the auth service?" Tarun answers with one of his own: "Which environment are you on?" | `ask-order-mix`: the same order with "not", with a long subject, and next to week 2's do / does. Mistake: "Why the page is not loading? Why it doesn't work? Where the logs for the service are?" Right: "Why isn't the page loading? Why doesn't it work? Where are the logs for the service?" | **disturb** ("disturb to me" -> "disturb me"; "Sorry to disturb you"; dis-TURB), **moment** ("at the moment" = now, "in a moment" = very soon; "Do you have a moment?"; MO-ment), **issue** ("an issue in the login" -> "an issue with the login"; said ISH-oo; IS-sue), **valid** ("valid upto Friday" -> "valid until Friday"; VAL-id), **expire** ("the session gets expire" -> "the session expires"; ex-PIRE) | `q-tone` part 2: a question with where, why, what, when, who, how comes down at the end ("Where are the logs?") |
| 15 | Ask for help politely | Wednesday afternoon. Tarun has no time today. Vikram does not give up and does not give orders: "Could you look at this log with me tomorrow? Can I share my screen? Could you do me a favour and send me the config file, please?" Tarun: "Sure. Tomorrow at ten." Varsha gives the access in two minutes. | `can-could`: Can you / Could you + the plain verb; Can I / Could I. Mistake: "Give me the file. Please do the needful. Could you to check? Can you checks it?" Right: "Could you send me the file, please? Could you check it? Can I ask you something?" | **help** ("help me in fixing" -> "help me fix it" or "help me with the bug"), **favour** ("make me a favour" -> "do me a favour"; FA-vour), **share** ("share me the link" -> "share the link with me"), **quick** ("check it quick" -> "check it quickly"; "a quick question"), **look** ("look the code" -> "look at the code"; "have a look at") | `q-tone` part 3: a request with a small climb on "please"; then all three tunes mixed. Said flat, "Could you send it" sounds like an order. |
| 16 | Ask for exactly what you need | Thursday at ten, Tarun's desk. Short, exact requests both ways. Tarun: "Can you open the config? Could you copy that line?" Vikram: "Could you tell me the path? Could you repeat that, please? Can you type the password? I can't type it: I don't have it." Tarun: "Is it clear now?" "Not yet. Could you explain the last part to me?" | `could-mix`: the person comes straight after tell, send, show, give ("tell me the path"), but explain, describe and say need "to" ("explain it to me"); "can't" + plain verb; answers "Sure" and "Sorry, I can't right now". Mistake: "Can you tell to me the path? Could you explain me this? I can able to do it." Right: "Can you tell me the path? Could you explain this to me? I can do it." | **tell** ("say me", "tell to me" -> "tell me"), **repeat** ("repeat again" -> "repeat"; "Could you repeat that, please?" and not "Come again?"; re-PEAT), **copy** ("copy paste it" -> "copy and paste it"; "keep me in copy" -> "copy me in"; COP-y), **password** ("the password of the server" -> "the password for the server"; PASS-word), **clear** ("I am not clear with this" -> "This is not clear to me") | `p-t-k` part 1: train the ear at the start of a word: p or b, t or d, k or g. The puff of air is the difference. |
| 17 | Ask what something means | Thursday afternoon. They read the config together. "What does ttl mean? How does the service count the time? How do I change it on the test server? How long does a payment take?" The answer is on the screen: by default a token lives five minutes there, and a slow payment takes six. | `ask-what-how`: question word + do / does + who + plain verb. Mistake: "What means this error? How it works? How to run this?" Right: "What does this error mean? How does it work? How do I run this?" | **mean** ("What means this?", "What is the meaning of this?" -> "What does this mean?"), **happen** ("What is happen?", "It is happened" -> "What happens?", "It happens"; never with is; HAP-pen), **default** ("in default" -> "by default"; de-FAULT), **take** ("How much time it will take?" -> "How long does it take?"; "It takes ten minutes"), **detail** ("in details" -> "in detail"; DE-tail) | `p-t-k` part 2: the puff also starts the strong part inside a word (re-PEAT, ap-PROVE, com-PU-ter), and there is no puff after s (speak, start, skip) |
| 18 | Ask who does what | Friday. The cause is clear, but who may change a value in that file? "Who owns this file? Who approves a change? Who raises the request? What happens next?" Tarun: "I own it. Kavita approves. I can change it on Monday." Thursday is gone, and Vikram tells Kavita plainly: two bugs fixed, one cause found. "You asked the right people the right questions," she says. "That is the job." | `ask-who-what`: when who, what or which is the doer, there is no do / does and the verb keeps its -s. Mistake: "Who does own this? Who know the answer? Which team does handles it?" Right: "Who owns this? Who knows the answer? Which team handles it?" Against it: "Who do I ask? What does it send?" | **cause** ("the cause for the bug" -> "the cause of the bug"; but "the reason for"), **approve** ("approve for the change" -> "approve the change"; ap-PROVE), **raise** ("rise a request" -> "raise a request"; "raise" needs a thing, "rise" does not: "prices rise"), **decide** ("decide about the date" -> "decide on the date"; "decide to do"; de-CIDE), **right** ("You are correct only", "right no?" -> "You are right", "Am I right?"; "the right person to ask") | `p-t-k` part 3: p, t, k at the end of a word (back / bag, write / ride) and in whole sentences. Stop the air cleanly; add no vowel after it. |

**Sound notes.**
- `q-tone` (days 13 to 15, kind `line`). `inText`: the questions of the paragraph, five or more, quoted whole
  ("Is he busy now"). Practice items (`pairs`), six or more: `choose` items of the form
  `{ t: 'choose', q: 'Up or down at the end? "Where is his desk?"', options: ['up', 'down'], answer: 1, why: '...' }`,
  about half up and half down, on new work questions. `say`: three questions, each with its arrow in the
  checklist of the speak step. The tip must say honestly that the rise on a yes-or-no question is the usual,
  friendly tune and not a law.
  **Fallback if kind `line` is not built:** none that is honest. The `choose` items cannot sit under a
  pair or a `stress` definition, because the check wants `hear` or `stress` items there. The editor must
  decide before week 3 is written.
- `p-t-k` pairs. Part 1: pin / bin, pack / back, pay / bay, time / dime, town / down, came / game, coat / goat, cold / gold.
  Part 2: park / bark, try / dry, tore / door, card / guard, class / glass, curl / girl, staple / stable, ankle / angle.
  Part 3: back / bag, pick / pig, lock / log, cap / cab, rope / robe, write / ride, seat / seed, let / led.
  `inText` on days 16 to 18: words with p, t or k at the start of a word or of a strong part (Tarun, Kapoor,
  config, copy, password, type, tell, token, time, ten, take, clear, cause, Kavita, payment...).

**Speak slots: prefix `help-`.** Fixed ids: day 13 `help-when`, `help-stuck`, `help-where`; day 14
`help-why-what`, `help-why-doing`, `help-doesnt`; day 15 `help-could`, `help-can-i`; day 16 uses `ask`
(a colleague asks the learner: "Could you review my code today?" yes: "Sure. I can do it at ___." no:
"Sorry, I can't today. Can I do it ___?"); day 17 `help-mean`, `help-how-do`; day 18 `help-who-owns`,
`help-thanks`. **By day 18 My lines add up to** a script for asking a senior colleague for help: "Are you
free for five minutes? I am stuck on ___. Why isn't ___ ___? What does ___ mean? How do I ___? Could you
___, please? Who owns ___? Thank you for ___."

**Checkpoint.** Title: "Week 3 checkpoint". Piece: "A message to a senior colleague you do not know":
seven sentences or more. Say who you are and what you are stuck on, ask one question with why, where or
when and is / are / can, ask what something means or how to do something, make one request with could,
ask who owns or approves something, and thank the person. `need`: a question word followed by is, are,
can, isn't, aren't (`re`); a question word followed by do or does (`re`); "could you" or "could i";
a question that starts with Who, What or Which and has no do / does (`start`). `avoid`: "why you are",
"where i can", "what means", "how to" at the start of a question (list "how to run", "how to fix",
"how to do", "how to change"), "explain me", "tell to me", "say me", "do the needful", "i have a doubt",
"repeat again". Mission: "This week, ask one colleague for help in English with three sentences: what you
are stuck on, one exact question, one request with could."

---

### Week 4. What you did yesterday (days 19 to 24)

**Why now.** A stand-up has two halves: what I am doing, and what I did. Week 2 gave the first half.
The past also opens the door to stories, and from this week a paragraph may be told in the past. The
plan's order has one hole and one trap, and both are handled here. The hole: the plan never teaches
was / were, so the second day of the -ed pattern (day 20) teaches it; that day cannot be "questions and
negatives of -ed" anyway, because they need "did", which is the third pattern. The trap: "the 40
irregular verbs" in two days. The 40 are fixed below, 20 a day. A paragraph must hold six or more of its
day's set, the ten drills must use ten different ones, and the rest come back in weeks 5 to 8.

The 40 forms. **Day 21 (set A):** went, came, had, did, made, got, took, gave, saw, said, told, found,
knew, thought, sent, wrote, read, ran, put, met. **Day 22 (set B):** began, broke, brought, bought, built,
chose, felt, forgot, heard, kept, left, lost, paid, sat, sold, spent, spoke, understood, became, set.

| Day | Title | Story scene | Pattern (id) | Five words | Sound |
|---|---|---|---|---|---|
| 19 | Say what you did yesterday | Tuesday stand-up. Present-tense frame; Vikram's update is in the past, with -ed verbs only (no was, no went). "Yesterday Tarun changed the value in the config file. I tested the payment page the whole afternoon. It worked. Vidya checked it too. We deployed the fix to the test server at five, and I closed the third bug." Kavita: "Three bugs, three fixes." | `past-ed`: for a finished time, the verb takes -ed, the same for I, he and they; spelling: changed, stopped, tried. Mistake: "Yesterday I fix the bug. He fixeds it. Yesterday she test the page." Right: "Yesterday I fixed the bug. He fixed it. Yesterday she tested the page." | **yesterday** ("yesterday night" -> "last night"; "on yesterday" -> "yesterday"; YES-ter-day), **deploy** ("deploy on the server" -> "deploy to the server"; de-PLOY; shared with the word bank), **fix** ("solve the bug" -> "fix the bug"; "a fix of the bug" -> "a fix for the bug"), **close** (the verb ends in z: "close the ticket"; the describing word ends in s: "close to the office"), **whole** ("whole day I tested" -> "I tested the whole day" or "all day"; the w is silent) | `ed` part 1: hear the ending (fix / fixed), and keep the word in one part: "fixed" is one clap, never "fix-ed" |
| 20 | Say how it was | Wednesday review. Varsha asks about the bug. "Was it a bug in our code?" "No, it wasn't. It was only a wrong value in a config file. The token was valid for five minutes, and the payments were slow." "Were you worried?" "Yes, I was. By Thursday the fix wasn't ready." Kavita: "The fix was small. The questions were good." | `was-were`: I / he / she / it was; we / you / they were; wasn't, weren't; Was it...? Were you...? Mistake: "We was late. You was right. The tests was green. It not was ready." Right: "We were late. You were right. The tests were green. It was not ready." | **wrong** ("What is wrong in it?" -> "What is wrong with it?"; the w is silent), **reason** ("the reason of the bug" -> "the reason for the bug"; said REE-zn with z; REA-son), **ready** ("I am ready with the report" -> "The report is ready"; "ready for", "ready to"; READ-y), **worried** ("worried for the demo" -> "worried about the demo"; the first part sounds like "hurry"; WOR-ried), **only** ("It was a config value only", "I came today only" -> "It was only a config value", "I came only today"; ON-ly) | `ed` part 2: the ending is a new part only after t or d: tested, needed, started, decided. After every other sound it is not: changed, closed, worked. |
| 21 | Tell the story of a problem | Thursday, lunch with Waseem. Past narration. Vikram tells the whole story of the bug: "On Tuesday I went to Tarun's desk. At first I thought he was angry. I had three questions, and he took off his headphones. He said very little, but he knew that service. We found the cause on Friday. I wrote it all down and sent it to Kavita." Waseem: "Good story. Now, one small change to the Pay button..." | `past-forms-1`: 20 verbs with their own past form (set A). No -ed, and no change for he or she. Mistake: "I sended the mail and he taked it. She goed home. He telled me." Right: "I sent the mail and he took it. She went home. He told me." | **find** ("I finded" -> "I found"; "find" a thing, "find out" a fact: "I found out why"; "founded" means started a company), **say** ("He said me" -> "He said to me" or "He told me"; "said" sounds like "sed", "says" like "sez"), **at first** (id `at-first`; "First I thought he was angry" -> "At first I thought he was angry": "at first" means it changed later; at FIRST), **lunch** ("take lunch", "do lunch" -> "have lunch"; "after the lunch" -> "after lunch"), **desk** ("He is not on his seat" -> "He is not at his desk") | `ed` part 3: t or d at the very end of a word, in past forms: send / sent, spend / spent, build / built. And -ed runs into the next word: "fixed it", "worked on". |
| 22 | Say what went wrong | Friday at ten, a demo call. Past narration. Sam Menon, the client's head of product, sat at his desk in Vizag and began. He chose a hotel, tapped Pay and paid with a test card. The page went blank. He tapped Back and lost the form. "That felt bad," he said. Vivian kept calm and spoke for a minute. Vikram understood at once: on Thursday evening he changed the button, forgot the full tests and left at seven. He felt sick, and that night he went to bed late. | `past-forms-2`: 20 more forms (set B), now mixed with -ed verbs and was / were in one story. Mistake: "He choosed a hotel and payed. I forgetted the tests. The page breaked. I leaved at seven." Right: "He chose a hotel and paid. I forgot the tests. The page broke. I left at seven." | **demo** ("take a demo" (when you are the one who shows) -> "give a demo"; DEM-o), **forget** ("I forgot my laptop at home" -> "I left my laptop at home"; "forgot to run", not "forgot running"; for-GET), **leave** ("I left from the office at six" -> "I left the office at six"; "left for home"), **blank** ("an empty page" -> "a blank page" when nothing shows on it; "the page went blank"), **bad** ("The demo went bad" -> "The demo went badly"; but "I feel bad"; "bad in English" -> "bad at English") | `a-e` part 1: train the ear: bad or bed, man or men, sad or said |
| 23 | Say what you did not do | Friday afternoon. Vikram goes to Kavita before she calls him. Present-tense frame, his words in the past. "I made a mistake. It was my fault. I changed the button on Thursday evening. I didn't run the full tests. I didn't check it properly on a phone, and I didn't tell anyone. I apologise." Kavita: "You didn't hide it, and you didn't wait. Thank you." | `did-not`: didn't + the plain verb, for every person. Mistake: "I didn't went. I didn't ran the tests. I not checked it. He didn't knew." Right: "I didn't go. I didn't run the tests. I didn't check it. He didn't know." With was / were there is no did: "It wasn't ready." | **mistake** ("do a mistake" -> "make a mistake"; "by mistakely" -> "by mistake"; mis-TAKE), **fault** ("It was my mistake only" -> "It was my fault"; a mistake is the wrong action, "my fault" says who is responsible; said "folt"), **apologise** ("I apologise you" -> "I apologise to you for the mistake"; a-POL-o-gise), **properly** ("I didn't properly test" -> "I didn't test it properly": it goes at the end; PROP-er-ly), **anyone** ("I didn't tell no one" -> "I didn't tell anyone"; one word; AN-y-one) | `a-e` part 2: now say them. The spelling hides the e sound: said, any, many, again, friend, head, ready all have the vowel of "bed". |
| 24 | Ask what happened | Friday, a little later. Kavita asks five calm questions: "What did you change? When did you push it? Did you run the tests? Did anyone review it? What did Sam see?" Then: "What did you learn?" "To run the full tests before every push, and to ask for a review. I learned it the hard way." She adds one line to the team's checklist. Vikram fixes the button before lunch. "Stuti comes back on Monday," says Kavita. "Write her honest notes." | `did-ask`: Did + who + plain verb; question word + did. Who or what as the doer takes no did. Mistake: "Did you ran the tests? What you changed? When it started? Did it worked? Who did changed it?" Right: "Did you run the tests? What did you change? When did it start? Did it work? Who changed it?" | **learn** ("He learned me Git" -> "He taught me Git"; "my learnings" -> "what I learned"; "learn to do"), **notice** ("Did anyone notice about it?" -> "Did anyone notice it?"; a notice is a written sign, a note is what you write for yourself; NO-tice), **again** ("repeat again", "return back again" -> "repeat", "return"; said a-GEN; a-GAIN), **mention** ("He mentioned about the bug" -> "He mentioned the bug"; MEN-tion), **honest** ("a honest answer" -> "an honest answer": the h is silent; HON-est) | `a-e` part 3: both vowels in whole sentences; "than" and "then", "said" and "sad" in work talk |

**Sound notes.**
- `ed` pairs (kind pair, valid today). Part 1: fix / fixed, call / called, work / worked, change / changed,
  open / opened, push / pushed, plan / planned, save / saved. Part 2: test / tested, need / needed,
  start / started, add / added, want / wanted, wait / waited, end / ended, decide / decided.
  Part 3: send / sent, spend / spent, build / built, lend / lent, wrote / rode, hit / hid, set / said, feet / feed.
  `inText`: the -ed words of the paragraph (days 19 and 20), then past forms that end in t or d (day 21).
  **If open point 2 is accepted** (mixed practice items), replace two `hear` items on days 19 and 20 with
  `choose` items of the form "How many parts do you say? fixed" (options "one", "two"): that is the real
  skill, and a `hear` pair cannot test it. If not, the `say` items and the speak checklist must carry it
  ("I said worked in one part").
- `a-e` pairs. Part 1: bad / bed, man / men, sad / said, pan / pen, bag / beg, had / head, sat / set, land / lend.
  Part 2: band / bend, mat / met, pack / peck, gas / guess, tan / ten, dad / dead, sand / send, than / then.
  Part 3: bad / bed, than / then, man / men, sad / said, and / end, track / trek, latter / letter, bat / bet.
  `inText`: words with either vowel (Sam, Menon, bad, blank, sat, back, tapped, card is NOT one, ten, went,
  felt, left, kept, said, then, bed, test, any, anyone, again, mention, checklist...).

**Speak slots: prefix `past-`.** Day 19 `past-did-1`, `past-did-2`, `past-did-3`; day 20 `past-was`,
`past-were`, `past-wasnt`; day 21 `past-first`, `past-then`, `past-end` ("At first I thought ___. Then I
found ___. In the end we ___."); day 22 `past-wrong`, `past-forgot`, `past-lost`; day 23 `past-didnt-1`,
`past-didnt-2`, `past-learn`; day 24 uses `ask` (a lead asks: "Did you finish the task yesterday?" yes:
"Yes, I did. I ___." no: "No, I didn't. I ___ instead."). **By day 24 My lines add up to** two things:
yesterday's half of a stand-up update, and a five-sentence story of a problem he fixed, which week 8 reuses.

**Checkpoint.** Title: "Week 4 checkpoint". Piece: "The story of one problem at work": eight sentences
or more, in the past. Say what happened, what you did (three verbs with -ed), how it was (was / were), what
you found, one thing you did not do, and end with one question with "did" for your lead. `need`: a word
that ends in -ed (`re`); "was" or "were"; one of went, had, made, got, took, found, sent, wrote, said,
told, saw, came, gave, knew, thought, left, forgot, built, spent; "did not"; a question that starts with
Did or holds a question word + did (`re`). `avoid`: "did not went", "did not ran", "did not knew", "did
not saw", "did not had", "did not got", "did not checked", "did not worked", "sended", "taked", "goed",
"writed", "finded", "telled", "we was", "they was", "you was", "yesterday night". Mission: "At your next
stand-up, or to one colleague, say three things you did yesterday in the past. Make one of them a thing
that did not go well, and say it plainly."

---

### Week 5. Things and amounts (days 25 to 30)

**Why now.** The learner can now say what he does and what he did. The next gap is the noun: Indian
English adds -s to information, feedback, software and code, asks "how much bugs", and puts "is there" at
the end of the sentence. A hand-over is the natural place for all three patterns, because a hand-over is
a list of things and amounts. Present-tense narration all week; people use the past where they need it.

| Day | Title | Story scene | Pattern (id) | Five words | Sound |
|---|---|---|---|---|---|
| 25 | Talk about information, code and feedback | Monday. Stuti is back. Vikram puts his notes on her desk. "Here is some information about the payment page. I have feedback from Sam Menon on the Pay button. The new code is in one branch. We made good progress on the form, and the software runs on the test server." Stuti reads every line. "This is useful information." | `count-or-not`: information, feedback, code, work, progress, software, advice, help, time take no a / an and no -s. For one: "a piece of". Mistake: "I need some informations and feedbacks. I wrote a code. It is a good software." Right: "I need some information and feedback. I wrote some code. It is good software." | **information** ("informations", "an information" -> "information", "a piece of information"; "information about"; in-for-MA-tion), **feedback** ("feedbacks", "a feedback" -> "feedback", "some feedback"; "feedback on the page", "feedback from Sam"; FEED-back), **code** ("a code", "codes" -> "code", "some code", "a piece of code"; "a code" is a secret number), **progress** ("do a progress" -> "make progress"; the thing: PRO-gress), **software** ("a software", "softwares" -> "software", "an app", "a program"; SOFT-ware) | `weak` part 1: the weak first part. In about, support, complete, confirm, today, again the first vowel is only "uh". |
| 26 | Count what you can count | Monday afternoon. Stuti asks. "Is the documentation up to date?" "The documentation for the form is new. Two documents are old." "Is this data real?" "No, it is test data." "And comments?" "I have three comments from Vidya." Stuti: "You have good knowledge of this page now. One thing: put a date on every note." | `count-mix`: each of these words has a partner you can count: work / a task, code / a file, information / a detail, feedback / a comment, documentation / a document, software / an app. And the verb follows: "The information is...", "The details are...". Mistake: "The informations are in the document. Datas are missing. Give me a feedback." Right: "The information is in the document. Some data is missing. Give me a comment" or "some feedback". | **documentation** ("documentations" -> "documentation" or "documents"; doc-u-men-TA-tion), **data** ("datas", "these datas" -> "data", "this data"; DA-ta, said DAY-ta), **comment** ("comments about the code" -> "comments on the code"; you can count it: "three comments"; COM-ment), **knowledge** ("knowledges", "knowledge on" -> "knowledge of"; the k is silent; KNOWL-edge), **up to date** (id `up-to-date`; "the document is updated" -> "the document is up to date"; "upto" is not a word: "up to"; up to DATE) | `weak` part 2: weak endings. -tion is "shun", -ment is "muhnt" in payment and document, -age is "ij" in message and package, never "ayj". |
| 27 | Say what you have and what you lack | Tuesday. Vidya joins them with her test list. "Do you have any test cases for refunds?" "I have some for the card form. I don't have any for refunds." "Any pending bugs?" "Two. I have no idea about the second one." "Do you need anything else?" "Some help with the remaining cases. I don't have enough time this week." | `some-any`: some in a plain sentence, any after "not" and in a question; "some" stays in an offer or a request ("Could I have some help?"); "no" + noun with no "any". Mistake: "I don't have some time. Do you have some questions? I have no any idea. There is no any update." Right: "I don't have any time. Do you have any questions? I have no idea. There is no update." | **pending** ("pending works" -> "pending tasks" or "open tasks"; PEND-ing), **remaining** ("the balance work" -> "the remaining work"; re-MAIN-ing), **enough** ("enough good", "time enough" -> "good enough", "enough time"; said i-NUF; e-NOUGH), **idea** ("no any idea" -> "no idea"; "a idea" -> "an idea"; three parts, not "I-dia"; i-DE-a), **else** ("any other thing else", "anything more else" -> "anything else"; "someone else", "What else?") | `weak` part 3: long words have one strong part, and all the others are weak and quick: in-for-MA-tion, doc-u-men-TA-tion, re-MAIN-ing |
| 28 | Ask how much and how many | Wednesday review. Vivian wants numbers. "How many screens are left?" "Only a few small tasks on one screen." "How much time do you need?" "Not much. Stuti and I spend a day on the test script, and then two days on the rest." "Is the refund flow in scope?" "No, it is still out of scope." "Good. Send me an estimate today." | `much-many`: many + things you can count, much + things you cannot, mostly in questions and with "not"; "a lot of" for both in a plain sentence; a few / a little. Mistake: "How much bugs are there? I have much work. How many time do you need? Few changes are pending." Right: "How many bugs are there? I have a lot of work. How much time do you need? A few changes are pending." | **a few** (id `a-few`; "I have few questions" says almost none -> "I have a few questions"; a FEW), **estimate** ("an estimate of the work" -> "an estimate for the work"; "give an estimate"; the thing ends in "mit", the verb in "mate"; ES-ti-mate; shared with the word bank), **scope** ("out of the scope" -> "out of scope"; "in scope"; shared with the word bank), **still** ("still now it is open" -> "it is still open"; "still" before the verb, after is; "It is not done yet" uses "yet"), **spend** ("spend time in testing", "spend time to test" -> "spend time on testing", "spend time testing") | `s-start` part 1: train the ear: state or estate, steam or esteem, sport or support. One part or two. |
| 29 | Say what is in your project | Thursday. Vikram is back on the search page, and Stuti will review his code. "There are four screens. There is a search form, and there is a results list. There is a separate screen for the filters. There is a small script for the test data. There are two open bugs, and there is no space on the results screen for the map yet." Stuti: "The structure is clean." | `there-is-are`: There is + one thing or a thing you cannot count; There are + more than one. It opens the sentence. Mistake: "Two bugs is there in the page. In my project five screens are there. A problem is there." Right: "There are two bugs on the page. There are five screens in my project. There is a problem." | **screen** ("in the screen" -> "on the screen"), **script** ("run script" -> "run a script" or "run the script": you can count it), **structure** ("the structure for the project" -> "the structure of the project"; the end is "chuh"; STRUC-ture), **separate** ("seperate"; "separate than" -> "separate from"; the describing word is SEP-rit, the verb ends in "rate"; SEP-a-rate), **space** ("There is no place on the screen" -> "There is no space on the screen"; "a space" is the gap between two words) | `s-start` part 2: three sounds in a row: str, scr, spr: structure, screen, script, sprint, stream |
| 30 | Say how much work is left | Friday. Vivian asks for the status. "Is there any risk?" "There is one risk: the speed on slow phones." "How many screens are there?" "There are four, and three are complete. The fourth is almost complete. There isn't much work left, and there aren't any open questions. We go step by step." Vivian: "Good. The client wants to see it in Vizag. Zoya Joshi sends the schedule on Monday. You come with us." | `there-mix`: Is there...? Are there any...? There isn't / aren't any; How many... are there?; "there is" to bring a thing in, "it is" to say more about it; there was / were. Mistake: "Is there any bugs? There have a problem. It has two bugs in the page. How many screens are in there? There is no any risk." Right: "Are there any bugs? There is a problem. There are two bugs on the page. How many screens are there? There is no risk." | **risk** ("do a risk" -> "take a risk"; "a risk of failing"; do not swap the last sounds: not "riks"), **complete** ("I am completed with it" -> "It is complete" or "I completed it"; com-PLETE), **almost** ("almost of the screens" -> "almost all the screens"; "almost done": before the word it limits; AL-most), **speed** ("in high speed", "with high speed" -> "at high speed"), **step** ("step to step", "steps by steps" -> "step by step") | `s-start` part 3: s + sound after another word ("this script", "test screen", "last sprint") and sk at the end: task, desk, risk, ask (not "tax", "decks", "aks") |

**Sound notes.**
- `weak` (kind `stress`, valid today): `pairs` are `stress` items on words of the paragraph; mix first-part
  and later-part answers. The tip of each day teaches the "uh". Day 25 candidates: information, about,
  payment, feedback, software, progress, Menon, button, server, useful. Careful: in "comment" and "progress"
  (the thing) the second part is NOT weak. **If open point 2 is accepted**, add two `choose` items a day
  of the form "Which part is only a quick uh? support" (options "sup", "port").
- `s-start` pairs. Part 1: state / estate, steam / esteem, sleep / asleep, stray / astray, spire / aspire,
  sport / support, stride / astride. Part 2: strain / train, stray / tray, street / treat, strip / trip,
  scream / cream, spray / pray, sprint / print, strap / trap. Part 3: school / cool, start / tart, scan / can,
  speak / peak, store / tore, task / tax, desk / decks, ask / axe. `inText` from day 28: Stuti, spend, script,
  scope, still, screens, small, estimate, structure, separate, space, step, speed, start, stand-up, status...

**Speak slots: prefix `proj-`.** Day 25 `proj-on`, `proj-info`, `proj-feedback`; day 26 `proj-docs`,
`proj-data`, `proj-comments`; day 27 uses `ask` ("Do you have any open bugs?" yes: "Yes, I have some.
I have ___." no: "No, I don't have any. I have ___ instead."); day 28 `proj-many`, `proj-much`,
`proj-spend`; day 29 `proj-there-are`, `proj-there-is`, `proj-screen`; day 30 `proj-left`, `proj-few`,
`proj-risk`. **By day 30 My lines add up to** a description of his own project: "I work on ___. There are
___ in it. There is ___. I have some feedback from ___. There are a few ___ left. There isn't much work
left on ___. There is one risk: ___."

**Checkpoint.** Title: "Week 5 checkpoint". Piece: "A hand-over note for a colleague": eight sentences
or more. Say what is in the project (there is / there are), what information, feedback, code or
documentation exists, how many tasks and how much time are left, one risk, and end with one question with
"any". `need`: "there is" or "there are"; one of information, feedback, code, documentation, data, progress,
software after some, any, much, a lot of, the, this (`re`); "how many", "how much", "not much", "not many",
"a few" or "a little"; "any". `avoid`: "informations", "feedbacks", "softwares", "datas", "advices",
"knowledges", "documentations", "a feedback", "an information", "a software", "no any", "how much bugs",
"how much tasks", "how much tickets", "how many time", "much bugs", "is there in", "are there in" (the
"two bugs are there in the page" shape). Mission: "Describe your current project to one person, or record
it for yourself, in six sentences: what is in it, and how much is left."

---

### Week 6. Time and place (days 31 to 36)

**Why now.** The past and the amounts are in place; what is missing in every sentence about a meeting, a
release or a trip is the small word before the time and the place. "In Monday on 5 pm", "reached to
office" and "before two years" are three of the most frequent mistakes in Indian English, and they come
together whenever somebody plans or reports a visit. So the team travels. The third pattern (ago, last,
this morning) needs the past of week 4, which is why this week comes after it.

No will and no going to this week. A timetable is said in the present: "The flight is on Wednesday. We
leave at six fifty." Use the dates and times of the calendar in section 1 exactly.

| Day | Title | Story scene | Pattern (id) | Five words | Sound |
|---|---|---|---|---|---|
| 31 | Say when something happens | Monday 10 March. Zoya Joshi's mail arrives, and Vivian reads it aloud. "The visit is in March: on Thursday the thirteenth. The demo is at ten thirty in the morning. Our flight is on Wednesday at six fifty. Zoya meets us at the hotel in the evening." "And the agenda?" "Three items. Search is the first." Vikram books nothing for the weekend. "Tonight I pack," he says. | `time-in-on-at`: at + a clock time, night, noon, the weekend; on + a day or a date ("on Monday morning"); in + a month, a year, a part of the day. Mistake: "The call is in Monday on 5 pm. We meet at the morning. The demo is on March." Right: "The call is on Monday at 5 pm. We meet in the morning. The demo is in March." | **flight** ("a flight for Vizag" -> "a flight to Vizag"; "in the flight" -> "on the flight"), **visit** ("visit to the client" -> "visit the client"; but the thing takes it: "a visit to the client"; said VIZ-it with z; VIS-it), **agenda** ("in the agenda" -> "on the agenda"; said a-JEN-da; a-GEN-da), **tonight** ("today night" -> "tonight"; to-NIGHT), **book** ("do the booking of a cab" -> "book a cab"; "book a room for two nights") | `z-j` part 1: train the ear, z or j. z flows; j starts with a stop. Zoya Joshi has both. |
| 32 | Fix a day and a time | Tuesday. A short call with Zoya. She speaks fast, and Vikram checks each point. "Is the demo on Thursday morning?" "Yes. At ten thirty sharp." "What time does Sam join?" "At ten thirty. He is in a session until ten fifteen." "Is the room free next Monday too?" "No. And please don't postpone: Sam is not here next week." "Sure. I confirm: Thursday, ten thirty." | `time-mix`: questions and "not" with time; no small word before next, last, this, every, tomorrow ("next Monday", not "on next Monday"); "What time...?"; until against by. Mistake: "We meet on next Monday in 10 o'clock. At what time the demo is? I am here till Friday, so I finish it till Friday." Right: "We meet next Monday at 10 o'clock. What time is the demo? I am here until Friday, so I finish it by Friday." | **postpone** ("prepone" is not used outside India -> "bring forward"; "postpone it to Friday"; post-PONE), **until** ("untill", "upto six" -> "until six"; until = up to that time, by = not later than; un-TIL), **sharp** ("sharp at ten" -> "at ten sharp"), **confirm** ("Please confirm me" -> "Please confirm the time" or "Please let me know"; con-FIRM), **sure** ("make it sure that" -> "make sure that"; said "shor") | `s-sh` part 2 (the second pair of this sound point): train the ear and the mouth, s or sh: see or she, sort or short, same or shame |
| 33 | Say where you are and where you are going | Wednesday 12 March. Present-tense narration. The cab comes at five fifteen, not at five fifty: Vikram says it twice on the phone. They reach the airport at six. Vikram has one bag; Vivian has no luggage at all. The flight arrives in Vizag before noon. They go to the hotel by cab. Zoya Joshi is at the hotel, in a chair near the door. "Welcome to Vizag." | `place-move`: at a point (at the airport, at the hotel, at home, at work), in a space or a city (in the cab, in Vizag), on a surface or a line (on the flight, on the screen); go to, come to; arrive at / in, never "arrive to"; reach + place with no "to"; go home with no "to". Mistake: "I reached to office. We arrived to Vizag. I am going to home. He entered into the room." Right: "I reached the office. We arrived in Vizag. I am going home. He entered the room." | **reach** ("reach to the hotel" -> "reach the hotel"), **arrive** ("arrive to" -> "arrive at the hotel", "arrive in Vizag"; ar-RIVE), **luggage** ("luggages", "a luggage" -> "luggage", "a bag"; said LUG-ij; LUG-gage), **cab** ("by a cab", "by walk" -> "by cab", "on foot"; but "in a cab"), **hotel** (strong at the end, not HO-tel; and it is a place to sleep, not a place to eat; ho-TEL) | `s-sh` part 3: all four sounds of the week (z, j, s, sh) in whole sentences: "Zoya Joshi shows us the same short schedule." The pairs mix both sets. |
| 34 | Find your way in an office | Thursday the thirteenth. Present-tense narration. They are at reception fifteen minutes early. "Which floor is the demo room on?" "On the fourth floor. Room fourteen." "Forty?" "Fourteen: one four. It is opposite the lift, between the kitchen and room thirteen." Zoya is on a call. Sam is in a meeting. Vikram sits beside Kavita and counts the chairs: thirty. | `place-mix`: questions and "not" with place: "Where is...?", "Which floor is it on?", "Where do you sit?"; on the fourth floor, on a call, in a meeting, at reception; next to, opposite, between... and..., in front of, behind. Mistake: "Where you are sitting? The room is in fourth floor. He is in a call. He sits besides me. It is opposite to the lift." Right: "Where are you sitting? The room is on the fourth floor. He is on a call. He sits beside me. It is opposite the lift." | **floor** ("in the fourth floor" -> "on the fourth floor"), **opposite** ("opposite to the lift" -> "opposite the lift"; "opposite" = face to face, across a space; the end is "zit"; OP-po-site), **beside** ("besides me" -> "beside me": beside = next to, besides = also; be-SIDE), **between** ("between 10 to 11" -> "between 10 and 11", or "from 10 to 11"; be-TWEEN), **early** ("early by ten minutes" -> "ten minutes early"; "as early as possible" -> "as soon as possible"; EAR-ly) | `numbers` part 1: thirTEEN or THIRty, fourTEEN or FORty. Stretch -teen and let the n sound; cut -ty short. When in doubt, say the digits: "one four". |
| 35 | Say when it happened | Thursday, ten twenty, the demo room. Past in speech. Zoya asks, "When did you arrive?" "Last night. No: yesterday, before noon." "And when did you join the team?" "Two months ago, on the sixth of January." "I joined in 2019," says Zoya. "Sam joined ten years ago." "We began the new search a month ago," says Vikram. "This morning we tested it again at the hotel, during breakfast." | `ago-last`: a time + ago, with the past ("two years ago"); last week, last night, last month with no small word before; "this morning", never "today morning"; "in 2019", "on the sixth of January". Mistake: "I joined before two years. I came yesterday night. Today morning I tested it. I joined two years back." Right: "I joined two years ago. I came last night. This morning I tested it." | **join** ("I joined in the company", "join to the call" -> "I joined the company", "join the call"; "my joining date" -> "my start date"), **recently** ("in recent times I moved" -> "I moved recently"; it goes at the end or before the verb; RE-cent-ly), **previous** ("my ex-company", "my earlier company" -> "my previous company"; PRE-vi-ous), **during** ("during we tested" -> "while we tested"; during + a thing: "during the demo"; DUR-ing), **month** ("two month ago", "since two months" -> "two months ago"; the end of "months" is hard: let the tongue come out for th, then s) | `numbers` part 2: dates. "the sixth of January", "the thirteenth of March"; first, second, third, fifth, twelfth, twentieth; years in two halves: "twenty nineteen". The strong part of the months: JAN-u-ar-y, Ju-LY, Sep-TEM-ber. |
| 36 | Tell your week: what, when and where | Thursday, the demo. Past narration. Vikram showed the search on the big screen. "Last month the old search took four seconds on average. This morning the new one took one point five." "Fifteen?" asked Sam. "One point five: one, point, five." Sam smiled. "Three thousand people searched on the app yesterday," said Zoya, "and forty percent of them left early. The old search was the reason. This result can improve that." Sam closed his laptop. "Good. Now, we have a few requests." | `past-time-mix`: the order at the end of a sentence is where, then when ("We arrived in Vizag last night"); a past question with a time ("When did you...?", "How long ago...?"); ago against before ("two days ago", but "two days before the demo"); "the day before yesterday". Mistake: "I went yesterday to the office. Before three days I sent it. How long before did you join? I didn't see him on last week." Right: "I went to the office yesterday. I sent it three days ago. How long ago did you join? I didn't see him last week." | **thousand** ("three thousands", "one lakh users" -> "three thousand", "a hundred thousand users"; but "thousands of users"; THOU-sand), **percent** ("ten percents" -> "ten percent"; "a high percent" -> "a high percentage"; per-CENT), **result** ("the result for the test" -> "the result of the test"; "as a result"; said re-ZULT with z; re-SULT), **improve** ("improvise the code" -> "improve the code": improvise means do it with no plan; im-PROVE), **average** ("in average" -> "on average"; said AV-rij; AV-er-age) | `numbers` part 3: big numbers and small ones: "three thousand" with no -s, "one hundred and fifty", "one point five", "forty percent". HUN-dred, THOU-sand, per-CENT. |

**Sound notes.**
- The plan's first point is two pairs, so it has two definitions. Day 31 uses `z-j` (part 1); days 32 and 33
  use `s-sh` (parts 2 and 3). Day 33's pairs mix both sets, and its tip names all four sounds.
  `z-j` pairs (day 31): zone / Joan, zest / jest, Zack / Jack, zealous / jealous, raise / rage, pays / page,
  ways / wage, buzz / budge. `s-sh` pairs (day 32): sip / ship, see / she, so / show, save / shave,
  seat / sheet, sell / shell, same / shame, sort / short. Day 33: sign / shine, sock / shock, mess / mesh,
  class / clash, lease / leash, stays / stage, seize / siege, zig / jig.
  `inText`: day 31 words with z or j (Zoya, Joshi, Vizag, visit, agenda, is, items, Thursday, Wednesday's z
  sound counts: list the word); day 32 words with s or sh (she, sharp, sure, session, Sam, same, postpone,
  speaks, fast, six...).
- `numbers` (kind `stress`, valid today): `pairs` are `stress` items on number and date words of the
  paragraph. Write numbers as words in the story ("ten thirty", "the thirteenth"), because the paragraph is
  read aloud and scored. Day 34: thirteen, thirty, fourteen, forty, fifteen, fifty (the paragraph must hold
  them: the scene gives room 14, forty, room 13, thirty chairs, fifteen minutes; add "fifty" naturally or
  leave it out). Day 35: January, nineteen, twenty, yesterday, morning, recently, during, breakfast
  ("sixth" and "months" have one part and cannot be items). Day 36: thousand, percent, forty, average,
  seconds, result, yesterday. Tip for day 34 must add: before a thing the beat may move forward
  ("THIRteen people"); alone or at the end it is thirTEEN.
  **If open point 2 is accepted**, add two `hear` items on day 34: thirteen / thirty, fourteen / forty.

**Speak slots: prefix `wk-`.** Day 31 `wk-standup-at`, `wk-day`, `wk-day-what`, `wk-in-month`; day 32 uses
`ask` ("Are you free on Friday afternoon?" yes: "Yes, I am. I am free until ___." no: "No, I'm not. I am
free on ___ at ___."); day 33 `wk-reach`, `wk-go-by`, `wk-home`; day 34 `wk-floor`, `wk-next-to`,
`wk-meet-in`; day 35 `wk-joined`, `wk-joined-on`, `wk-last`; day 36 `wk-this-morning`, `wk-number`,
`wk-ago`. **By day 36 My lines add up to** an answer to "Tell me about your week: what happens on which
day, and where?", plus two lines that week 8 reuses: "I joined ___ ago" and "Last week I ___."

**Checkpoint.** Title: "Week 6 checkpoint". Piece: "A plan and a report": eight sentences or more.
Four about a real meeting or trip that is coming (the day, the date, the time, the place, how you get
there), four about one that is over (when you arrived, where you sat, what happened, how long ago).
`need`: "at" + a time (`re`); "on" + a day or "on the" + a date (`re`); "in" + a month, a year or "the
morning / afternoon / evening" (`re`); "ago"; "last week", "last month", "last night", "last year" or
"last" + a day. `avoid`: "reached to", "arrived to", "going to home", "went to home", "today morning",
"today evening", "today night", "yesterday night", "on next", "on last", "in last week", "entered into",
"return back", "years back", "months back", "days back", "opposite to", "prepone". Mission: "Tell one
person the plan of a real meeting or trip: the day, the date, the time and the place. Say one number
twice, the second time digit by digit."

---

### Week 7. Plans and promises (days 37 to 42)

**Why now.** Present, past, and now the third time: what comes next. It is last of the three because it
has the most forms for the least difference, and because a promise in English is where a developer's
words are held against him. The three patterns are three kinds of next: decided now or already planned
(days 37 and 38), fixed in the calendar (days 39 and 40), and depending on something (days 41 and 42).

A warning for the author. The plan's "many say" for the second pattern ("I will meet the client tomorrow
at ten; it is fixed.") is not wrong English. Teach "I'm meeting" as the usual way to say a fixed
arrangement. Never make "I will meet the client tomorrow" the `wrong` of a `fix` item or an `avoid` of a
write task. The real mistakes of days 39 and 40 are in the table.

| Day | Title | Story scene | Pattern (id) | Five words | Sound |
|---|---|---|---|---|---|
| 37 | Decide and promise on the spot | Thursday 13 March, still in the demo room. Present-tense narration. Sam has two requests. "Can you add a map view?" Vivian: "We're going to add it in April. It is in our plan." "Can someone send me today's numbers?" Vikram: "I'll send them this evening." "And the filters: I tap Back and they are gone." Vikram, still happy: "I'll fix that this week. Definitely." Kavita looks up, makes a note and says nothing. "I'll hold you to that promise," says Sam. "Soon is good." | `will-going`: a decision made now, a promise or an offer takes 'll / will ("I'll check"); a plan made before now takes am / is / are going to ("We're going to add it in April"). Mistake: "I will going to fix it. I going to check. I'll to send it. I am going to fixing it." Right: "I am going to fix it. I'll check. I'll send it." | **request** ("I request for two days" -> "I request two days"; but the thing takes it: "a request for two days"; re-QUEST), **promise** ("do a promise" -> "make a promise", "keep a promise"; "promise to send"; said PROM-iss; PROM-ise), **note** ("note down it" -> "note it down"; "make a note of it"), **definitely** ("definately"; say it only when you are sure, because people hold you to it; four parts in careful speech; DEF-i-nite-ly), **soon** ("as early as possible", "at the earliest" -> "as soon as possible") | `short-forms` part 1: I'll, we'll, you'll, it'll are one beat. "I'll" sounds like "aisle". Hear it: "I check" or "I'll check". |
| 38 | Say what you will not do | Friday, the flight home. Kavita shows her note. "'This week.' Are you going to finish the filters this week?" Vikram counts the tasks. "No. I don't think I'll finish. It needs a change in Tarun's service. It's going to take two weeks." "Then say so. Sam won't mind a delay of a week. He will mind a broken promise. People trust dates, or they stop asking for them." "I expect he is angry." "He won't be, tonight." "I'll write to Zoya tonight. I won't wait." | `will-mix`: won't; "Will you...?" for a request or a promise, "Are you going to...?" for a plan; "I don't think I'll...", not "I think I won't..."; "It's going to take..." when you can already see it. Mistake: "I think I will not finish. I won't to come. Will you going to join? I am not going finish it." Right: "I don't think I'll finish. I won't come. Are you going to join? I am not going to finish it." | **plan** ("plan for doing" -> "plan to do"; "a plan for the release"; "as per plan" -> "as planned"), **trust** ("trust on me", "I have trust on you" -> "trust me", "I trust you"), **expect** ("I expect that he comes" -> "I expect him to come"; expect = think it will happen, wait for = stay until it does; ex-PECT), **delay** ("a delay of the release" -> "a delay in the release"; "delayed by two days"; de-LAY), **mind** ("I don't mind to wait" -> "I don't mind waiting"; "Do you mind?"; "Never mind.") | `short-forms` part 2: won't has the long "oh" of don't; with a short o it becomes "want". Also I'm, we're, it's, they're. Hear it: "I want to wait" or "I won't wait". |
| 39 | Say what is fixed in your calendar | Monday 17 March, the stand-up. Present-tense narration. Zoya's reply came on Saturday: "Thank you for telling us early. The twenty-eighth is fine." And Sam: "Got the numbers on Thursday evening. Thanks." Vikram reads out his week. "I'm calling Zoya at eleven today. Tarun and I are pairing tomorrow morning. Vidya is testing the filters on Wednesday. We're releasing on the twenty-eighth. The invite is in your calendar." Kavita: "Clear. And no appointment is missing." | `plan-ing`: am / is / are + -ing with a time and usually a person, for a thing already arranged: "I'm meeting Zoya on Thursday at ten." Mistake: "I meeting the client tomorrow. Tomorrow I am meet him at ten. I am going to meeting Zoya." Right: "I'm meeting the client tomorrow. Tomorrow I'm meeting him at ten. I'm meeting Zoya." | **calendar** (strong at the start, not ca-LEN-dar; "calender" is a wrong spelling; CAL-en-dar), **appointment** ("take an appointment", "fix an appointment" -> "make an appointment"; "an appointment with"; ap-POINT-ment), **invite** ("invited for the meeting" -> "invited to the meeting"; in-VITE), **release** (ends in s, not z; "release on production" -> "release to production"; re-LEASE; shared with the word bank), **tomorrow** ("on tomorrow", "day after tomorrow" -> "tomorrow", "the day after tomorrow"; one m, two r; to-MOR-row) | `short-forms` part 3: don't, doesn't, isn't, aren't, won't inside sentences; and the full form in a short answer: "Yes, I will", never "Yes, I'll" |
| 40 | Ask about plans | Tuesday. Vidya plans the test days. "Are you working on Saturday?" "No, I'm not coming in. It's my day off. I'm taking the train to Valsad to see my parents." "What are you doing on Thursday?" "I'm pairing with Stuti in the morning. Are you free after lunch?" "I'm free at three. Do you prefer a call to a long mail?" "Always. I listen, and you talk." "I look forward to it," says Vidya, and means the opposite. | `plan-mix`: questions and "not" for fixed plans ("Are you joining the call? What are you doing on Friday? I'm not working on Saturday"); the three ways side by side; and no -ing for know, need, want ("I'll need two days", not "I'm needing"). Mistake: "What you are doing tomorrow? Are you come to the call? I am not come on Saturday. When Sam is coming?" Right: "What are you doing tomorrow? Are you coming to the call? I'm not coming on Saturday. When is Sam coming?" | **day off** (id `day-off`; "I have an off tomorrow" -> "I have a day off tomorrow", "I'm off tomorrow"; day OFF; shared with the word bank), **listen** ("listen me" -> "listen to me"; the t is silent; LIS-ten), **prefer** ("prefer tea than coffee" -> "prefer tea to coffee"; pre-FER), **look forward** (id `look-forward`; "I look forward to meet you" -> "I look forward to meeting you" or "to the meeting"; look FOR-ward), **free** ("free of cost" -> "free" or "free of charge"; "Are you free on Friday?") | `weak-words` part 1: weak "to". Inside a sentence it is only "tuh": going to, want to, listen to, talk to. It is full only at the end: "Who are you talking to?" |
| 41 | Promise with a condition | Thursday 20 March. A call with Zoya about the release. "If the tests pass on Wednesday, we'll deploy to the test server on Thursday. When Sam approves it, we'll release." "And if a test fails?" "If one fails, I'll inform you the same day. I won't wait for Friday." "Take Tarun's number too, in case you are busy." "I will. Otherwise the date stays: the twenty-eighth." | `if-when`: after if and when the verb stays in the present, and will goes in the other half: "If it fails, I'll tell you." The same after before, after, until, as soon as. Mistake: "If it will fail, I will tell you. When I will reach, I will call you. As soon as I will get it, I send it." Right: "If it fails, I'll tell you. When I reach, I'll call you. As soon as I get it, I'll send it." | **wait** ("wait you", "awaiting for your reply" -> "wait for you", "waiting for your reply"), **fail** ("failed in the test" -> "failed the test"; "the test fails"; "fail to load"), **in case** (id `in-case`; "in case if it rains" -> "if it rains"; "in case" is for something you do before, to be safe: "Take the charger in case the battery dies"; in CASE), **inform** ("inform to him", "intimate me" -> "inform him", "let me know"; in-FORM), **otherwise** ("or else otherwise" -> "otherwise": it means "if not"; OTH-er-wise) | `weak-words` part 2: weak "for" ("fuh") and weak "of" ("uhv"): wait for Sam, thanks for the update, one of the tests, a lot of work |
| 42 | Give a plan with dates and conditions | Friday 21 March. Vikram sends Vivian the plan in three lines, and she asks the hard questions. "What will you do if the fix isn't ready by Wednesday?" "If it isn't ready, we won't release it. We'll release the rest and I'll commit to a new date." "Will you remind Sam?" "As soon as Vidya finishes, I'll write to him: by Thursday at the latest." "Good. It is your top priority. One more thing. On Monday the thirty-first the client's new team joins a kickoff call. Everyone will introduce themselves in two minutes. When you have a draft, show it to me." | `if-mix`: questions and "not" with if and when ("What will you do if it fails? If it doesn't pass, we won't release"); when for a sure thing, if for a maybe; the if-half first with a comma, or second with none; mixed with going to and "I'm meeting". Mistake: "If it will not pass, we don't release. What you will do if it fails? I will call you when I will reach. If I will get time, I am going to test." Right: "If it doesn't pass, we won't release. What will you do if it fails? I will call you when I reach. If I get time, I am going to test." | **deadline** ("achieve the deadline", "complete the deadline" -> "meet the deadline"; "miss a deadline"; DEAD-line), **commit** ("commit for a date" -> "commit to a date"; com-MIT), **priority** ("do it on priority" -> "make it a priority", "it is a high priority"; pri-OR-i-ty), **remind** ("Remember me to send it" -> "Remind me to send it": you remember, another person reminds you; re-MIND), **latest** ("latest by Friday" -> "by Friday at the latest"; LAT-est) | `weak-words` part 3: to, for and of together with a, the, and, at, from: all quick and low, so that the words with meaning stand out. This leads into week 8. |

**Sound notes.** Both sounds are kind `line`.
- `short-forms`. `inText`: the short forms of the paragraph, eight or more (I'll, we're, It's, won't, don't,
  I'm...). Practice items: day 37 `hear` items on phrases, both real: "I check" / "I'll check", "we send" /
  "we'll send", "they call" / "they'll call", "you see" / "you'll see", "I look" / "I'll look", "we test" /
  "we'll test". Day 38: `hear` "want" / "won't", "I want to wait" / "I won't wait", "we want to release" /
  "we won't release", "will" / "we'll", plus three `choose` items on the rule (which sounds like "aisle";
  which form in "Yes, ___": "I will" or "I'll"). Day 39: `hear` "it is ready" / "it isn't ready", "they are
  coming" / "they aren't coming", "he does know" / "he doesn't know", plus three `choose` items.
- `weak-words`. `inText`: the phrases with to, for, of in the paragraph, eight or more ("to Valsad", "to see",
  "to it", "wait for", "one of"...). Practice items: `choose` items of the form "Which word is quick and
  quiet? I need to talk to Zoya." (options "need", "to", "Zoya"), and "Full or weak? Who are you waiting
  for?" (options "weak: fuh", "full: for"). No `hear` items here: the machine voice does not make a
  reliable difference between "for days" and "four days".
- **Fallback if kind `line` is not built.** `short-forms` can run as a pair sound today (a: "the full form:
  I will", b: "the short form: I'll", both mouths `rest`, the `hear` items above, all `choose` items
  dropped). It loses the beat picture but stays honest. `weak-words` has no honest fallback.

**Speak slots: prefix `plan-`.** Day 37 `plan-going`, `plan-will`, `plan-send`, `plan-send-by`; day 38
`plan-not`, `plan-wont`, `plan-think`; day 39 `plan-meet-who`, `plan-meet-day`, `plan-meet-time`,
`plan-release`, `plan-release-on`; day 40 uses `ask` ("Are you working this Saturday?" yes: "Yes, I am.
I'm ___." no: "No, I'm not. I'm ___."); day 41 `plan-if`, `plan-if-then`, `plan-when`, `plan-when-then`;
day 42 `plan-month`, `plan-before`, `plan-latest`. **By day 42 My lines add up to** an answer to "What are
your plans for the next month at work?": "Next month I'm going to ___. I'm meeting ___ on ___ at ___. I'll
send ___ by ___. I'm not going to ___. If ___, I'll ___. When ___, I'll ___." Week 8 reuses `plan-going`.

**Checkpoint.** Title: "Week 7 checkpoint". Piece: "A plan and three promises": a short mail to a client,
eight sentences or more: one plan already made (going to), one fixed arrangement with a day and a time
(am / is / are + -ing), one promise with 'll or will, one thing you will not do, one sentence with if and
one with when, and a date with "by". `need`: "going to"; am / is / are + a word in -ing followed within
six words by on, at, tomorrow or next (`re`); "i will" or "we will"; "will not" or "not going to"; if /
when / as soon as followed within seven words by will (`re`); "by". `avoid`: "will going", "am going to
going", "if it will", "if we will", "if i will", "if you will", "when i will", "when we will", "when it
will", "as soon as i will", "will to", "look forward to meet", "look forward to hear". Mission: "Make one
real promise in English with a date: 'I'll send it by Thursday.' Keep it. If the date moves, say so
before the date, not after."

---

### Week 8. Stage review: "Tell me about yourself" (days 43 to 48)

**Why now.** Every pattern of Stage 1 is one sentence of a good introduction: who I am (week 1), what I
do and what I am doing now (week 2), what I did (weeks 4 and 6), what is in my work (week 5), what comes
next (week 7). The two new patterns are the two that an introduction still lacks: comparing ("better
at", "the best part") and the small words for people ("Kavita and I", "one of my strengths").

**How the six days are used.** The plan gives this week two patterns. Two days each, as always: days 43
and 44 for better / best, days 45 and 46 for me / my / mine and "one of my". Days 47 and 48 are review
days. The engine needs a full pattern lesson on every day, so each review day has one, built on the
mistake that mixing makes:
- Day 47, `stage-ask`: every question of the stage in one place. One rule holds them together: the
  helper (is, are, do, does, did, can, will) comes before the person, and the verb after do, does, did,
  can, will is plain. Its ten drills are one or two from each of weeks 1 to 7, each `why` naming the week.
- Day 48, `stage-story`: choosing the time inside one answer. A fact or a habit: "I work". This month:
  "I am working". Finished, with a time: "I joined". Next: "I'm going to". Its ten drills mix them, and
  they also bring back a / the, information with no -s, in / on / at and ago.
The five words of a review day are new words, as the engine requires, but they are the words the script
needs. The checkpoint is built by the engine from k02, k05 and k09 of all six days, so those three drills
on days 47 and 48 must be the cleanest review items of the whole stage. On the Grammar tab, days 47 and 48
do not appear under a pattern of the plan (the plan has two for this week); they are reached from the Path
and from `#day/47` and `#day/48`. See section 6.

**The script.** The learner's two minutes are built from My lines, old and new. Day 48's speak step
shows the whole of it; the frames reuse the slots named here, so each line arrives filled in.

| Block | Frame | Slots | From |
|---|---|---|---|
| 1 Who | "I'm ___. I'm a / an ___ at ___ in ___." | `name`, `job`, `company`, `city` | day 1 |
| 2 Where from | "I'm from ___, and I have a degree in ___ from ___. I graduated in ___." | `me-from`, `me-degree`, `me-college`, `me-graduated` | day 45 |
| 3 When | "I joined ___ ago." | `wk-joined` | day 35 |
| 4 What | "I work on ___. Most of my work is ___." | `proj-on`, `me-most-of` | days 25, 46 |
| 5 Now | "Right now I am working on ___." | `su-working-on` | day 11 |
| 6 A story | "At first I thought ___. Then I found ___. In the end we ___." | `past-first`, `past-then`, `past-end` | day 21 |
| 7 Best | "The work I'm most proud of is ___. One of my strengths is ___. I'm better at ___ than ___." | `me-proud`, `me-one-of`, `me-better-at`, `me-better-than` | days 44, 46, 43 |
| 8 Next | "Next month I'm going to ___. My goal is to ___." | `plan-going`, `me-goal` | days 37, 48 |
| 9 Close | "That is me, briefly. I'm happy to tell you more about ___." | `me-close` | day 48 |

About 150 to 190 words when filled: 90 seconds at a calm pace with pauses, two minutes with a fuller
story in block 6. That is the honest size of "two minutes" at this stage. Paragraphs stay at 60 to 100
words: the paragraph of day 48 is Vikram's short version of the same nine blocks (one sentence each).

| Day | Title | Story scene | Pattern (id) | Five words | Sound |
|---|---|---|---|---|---|
| 43 | Compare two things | Monday 24 March. Present-tense narration. Vikram reads his first draft to Vidya. It takes three minutes. "Shorter is better," she says. "This sentence is clearer than that one. Your start is stronger than your end, and the middle is quite slow." "Is it easier to follow now?" "Much easier. Compare it with your first day: you sound more confident than in January." "I was more nervous then." "You were worse than me, and I was bad." | `better-best`: short words take -er, long words take more; good / better, bad / worse; then "than". Mistake: "This way is more better. The new page is fast than the old one. It is more easy. He is senior than me." Right: "This way is better. The new page is faster than the old one. It is easier. He is senior to me." | **than** ("better then the old one" -> "better than the old one"; "than" compares, "then" is about time; it is weak in a sentence), **easy** ("more easy" -> "easier"; "easy for saying" -> "easy to say"; said EE-zy with z; EAS-y), **confident** ("confident on my work" -> "confident about my work"; "I am having confidence" -> "I am confident"; CON-fi-dent; shared with the word bank), **compare** ("as compared to last year, it is fast" -> "it is faster than last year"; "compare it with"; com-PARE), **quite** ("quiet good" -> "quite good": quite = fairly, quiet = with no noise; one part, not two) | `s-stress` part 1: which words are strong. Names, things, actions, numbers and "not" carry the beat; a, the, to, of, is do not. |
| 44 | Say what is best | Tuesday. Vikram asks Kavita. "What is the most important part of an introduction?" "The clearest part: your work now. The best introductions are the shortest. Yours is the same as most first drafts: much too long." "And my strongest skill?" "Say the one thing you are proud of. Your favourite part of the job is a good start, and your role comes before it." "So: my role, the best part, the proudest moment." "In that order." | `compare-mix`: the -est / the most, with "in the team" or "of all"; much better, a bit faster (never "very better"); the same as; as fast as; better at; questions with which and who. Mistake: "She is most experienced in team. This is very better. It is same like the old one. He is the best from all. I am good in Java." Right: "She is the most experienced in the team. This is much better. It is the same as the old one. He is the best of all. I am good at Java." | **same** ("same like", "same to" -> "the same as"; always with "the"), **skill** ("I have skill of Java" -> "I have strong Java skills" or "I am skilled in Java"; "communication skills" with -s), **proud** ("proud on my team", "proud for it" -> "proud of my team"; "proudy" is not a word; shared with the word bank), **favourite** ("my most favourite part" -> "my favourite part": it already means liked best; said FAY-vrit; FA-vour-ite), **role** ("my role of a developer" -> "my role as a developer"; "roll" is a different word) | `s-stress` part 2: the small words between the beats are quick, so the beats come at an even pace: "the BEST part of my WORK is the SEARCH page" |
| 45 | Talk about yourself: I, me, my, mine | Wednesday, the review day. Vivian reads the draft with a pencil. "'Myself and Kavita fixed it': Kavita and I fixed it. 'A colleague of me': a colleague of mine. And this: 'We built the search page.' Who built it?" "I did. It is mine. I built it on my own." "Then say I. The work is yours. Now your background." "I'm from Valsad. My home town is small. I have a degree in computer science. I graduated in Surat." "Good. That part is yours too." | `my-mine`: I does it, me gets it, my + thing, mine with no thing after it; "Kavita and I fixed it" but "She told Kavita and me"; "a friend of mine"; "myself" only when I am both ends ("I taught myself", "I did it myself"). Mistake: "Myself and Kavita fixed it. This laptop is my. He told to I. Me and him went. Please contact myself." Right: "Kavita and I fixed it. This laptop is mine. He told me. He and I went. Please contact me." | **own** ("I did it by my own", "own my own" -> "I did it on my own"; "my own project"), **background** ("I am from CS background" -> "I have a background in computer science"; BACK-ground), **degree** ("a degree of computer science" -> "a degree in computer science"; "I did my graduation" -> "I did my degree"; de-GREE), **graduate** ("I passed out in 2022", "I passed out from Surat" -> "I graduated in 2022", "I graduated from a college in Surat"; GRAD-u-ate), **home town** (id `home-town`; "My native is Valsad", "my native place" -> "My home town is Valsad", "I'm from Valsad"; home TOWN in British English: give no stress item) | `s-stress` part 3: the last strong word of each group is the strongest of all, and the voice comes down on it: "I have a degree in computer SCIence." |
| 46 | Say "one of my..." | Thursday. Vikram tries the middle of his two minutes on Vidya. "Most of my work is on the search page. One of my strengths is asking clear questions. One of my colleagues tests everything twice." "One of your colleagues is very good, I hear." "Some of my experience is from a small agency. My biggest achievement here is the new search, and one of my responsibilities is its speed." "And are you interested in anything outside work?" "Most of my free time goes on this talk." | `one-of`: one of + my / the + more than one + is: "One of my colleagues is on leave." Also some of, most of, all of, none of + the / my; "most people", never "most of people". Mistake: "He is one of my friend. One of my colleagues are on leave. Most of people know it. All of team is here." Right: "He is one of my friends. One of my colleagues is on leave. Most people know it. All of the team is here." | **strength** ("my strength is in to learn fast" -> "one of my strengths is learning fast"; the middle is hard: streng-th, then s), **experience** ("two years experience on Java", "many experiences in Java" -> "two years of experience in Java"; a thing that happened to you can be counted: "a good experience"; ex-PE-ri-ence), **responsibility** ("my responsibility is to handling" -> "my responsibilities include testing"; "take responsibility for"; re-spon-si-BIL-i-ty: the beat moves from re-SPON-si-ble), **achievement** ("acheivement"; "my achievement is that I done" -> "my biggest achievement is the new search"; a-CHIEVE-ment), **interested** ("I am interesting in AI", "interested to AI" -> "I am interested in AI"; IN-ter-est-ed, said IN-tres-tid) | `pause` part 1: stop at every full stop and every comma. A pause is silence: no "umm", no "so". One sentence, one breath. |
| 47 | Answer questions about yourself | Friday 28 March. The release went out this morning, on time. Then Kavita plays the client. "When did you join?" "Two months ago." "What are you working on now?" "The filters of the search page." "How many people are there in your team?" "Five." "What do you do when you are stuck?" "I ask. For example, I asked Tarun about the auth service." "Are you going to stay on search?" "Yes. This year I'm going to build the map view." "Good answers. Short, and all about your work." | `stage-ask` (review): every question of Stage 1. The helper comes before the person, and after do, does, did, can, will the verb is plain. Mistake: "When you joined? What you are working on? How many years you worked there? Why you didn't ask? What you will do next?" Right: "When did you join? What are you working on? How many years did you work there? Why didn't you ask? What will you do next?" | **about** ("discuss about", "mention about", "describe about" take no "about", but "talk about", "tell me about", "think about", "know about" do; a-BOUT), **work** ("I work as a developer, at a company, in a team, on the search page, for a client, with Kavita": six small words, six meanings; "many works" -> "a lot of work"), **year** ("two year experience" -> "two years of experience"; but "a two-year course" with no -s), **answer** ("answer to the question", "answer to me" -> "answer the question", "answer me"; the thing takes it: "the answer to the question"; the w is silent; AN-swer), **example** ("for an example", "for example like" -> "for example"; said ig-ZAM-ple with z, never "ejample"; ex-AM-ple) | `pause` part 2: pause between the groups inside a long sentence: after an opening time phrase, before and, but, because. Never between "the" and its word, never after "of". |
| 48 | Tell me about yourself | Monday 31 March, the kickoff call. The paragraph is Vikram's short version, in his own voice, one sentence a block: "I'm Vikram Verma, and I'm a web developer in Vadodara. I'm from Valsad, and I graduated in Surat. I joined this team two months ago. I work on the search page, and right now I am fixing its filters. Last month we made the search much faster. My goal is to grow here: next I'm going to build the map view. That is me, briefly. I'm happy to answer any questions." After it, one line of narration: Zoya says, "Now I know who to ask about search," and Vivian writes, "The clearest introduction on the call." The author may give the last two sentences to the narrator and keep Vikram's part to about 70 words, to stay under 100. | `stage-story` (review): one answer, four times. A fact or a habit: I work. Now, this month: I am working. Finished, with a time: I joined. Next: I'm going to. Mistake: "I am working here from January and I work on a new module now and before I am working in Surat and I will going to learn AWS." Right: "I joined in January. Right now I am working on a new module. Before that I worked in Surat, and I'm going to learn AWS." | **goal** ("my goal is learning AWS", "my aim is for to learn" -> "my goal is to learn AWS"; "reach a goal"), **grow** ("I want to grow up in my career" -> "I want to grow in my career": children grow up; the past is "grew"), **opportunity** ("an opportunity of working", "a chance for to work" -> "an opportunity to work"; op-por-TU-ni-ty), **briefly** ("I'll tell shortly about me" -> "Let me tell you briefly about myself": "shortly" means "soon"; BRIEF-ly), **happy** ("happy for answering" -> "happy to answer"; "happy with the result"; HAP-py) | `pause` part 3: the pause before the important thing: a name, a number, the last line. Slow sounds sure. The read-aloud step shows whether there was a gap at each mark. |

**Sound notes.** Both sounds are kind `line`.
- `s-stress`. `inText`: the strong words of the paragraph (the ones with `*`), eight or more. Practice items:
  `choose` items "Which word is quick and quiet? I joined the team two months ago." (options "joined",
  "the", "months"), and, if the editor accepts stress items on phrases (section 6, point 1c), "Tap the
  strongest word" items such as `{ t: 'stress', w: 'I joined two months ago', syl: ['I', 'joined', 'two',
  'months', 'ago'], answer: 3 }`. Day 45 does not teach contrast ("the SEARCH page, not the payment page"):
  that is week 13's sound point.
- `pause`. `inText`: five or more groups of words from the paragraph that are said in one go ("two months
  ago", "on the search page"). Practice items: `choose` between two marked versions of one sentence, for
  example "I work at | a bank in Pune." against "I work at a bank | in Pune.", and "Where can you NOT
  pause?" items. The three `say` items are long sentences from the learner's own script with the marks shown.
- **Fallback if kind `line` is not built.** Both can run today as kind `stress` with phrase items, because
  a `stress` item accepts a phrase split into words (`w: 'two months ago'`, `syl: ['two', 'months', 'ago']`)
  and the check only wants the phrase to be in the paragraph. The heading on the screen then says "Tap the
  strong part of the word", which is wrong for a phrase, and `pause` becomes "tap the word before the pause".
  It works, but it is a makeshift.

**Speak slots: prefix `me-`.** Day 43 `me-better-at`, `me-better-than`, `me-easier`; day 44 `me-best-part`,
`me-proud`, `me-skill`; day 45 `me-from`, `me-degree`, `me-college`, `me-graduated`; day 46 `me-one-of`,
`me-most-of`, `me-years`, `me-exp-in`; day 47 uses `ask` (five follow-up questions an interviewer asks
after an introduction, each with two frames: "When did you join your company?" "I joined ___ ago." /
"I joined in ___."); day 48 `me-goal`, `me-close`, and its frames are the nine blocks of the script above,
`secs` 120. **By day 48 My lines add up to** the learner's full "Tell me about yourself".

**Checkpoint.** Title: "Week 8 checkpoint: Stage 1". Piece: "Tell me about yourself, written": twelve
sentences or more, the nine blocks in order. `need`: "i am a", "i am an" or "i am the"; "i am working" or
"we are working"; a past with a time: "ago", or "in" + a year, or "last" + a time word (`re`); a word in
-er + "than", or "more" ... "than", or "better at", or "the best" / "the most" (`re`); "one of my" followed
by a word that ends in -s (`re`); "going to"; "i" before a verb for his own work is covered by the capital
I check. `avoid`: "myself" at the start of the text and after "and" ("myself and", "and myself"), "more
better", "more faster", "more easier", "very better", "same like", "one of my friend", "one of my strength",
"one of my colleague", "passed out", "my native", "since two", "from last two", "am having", "i am
belonging", "i belong to". Mission: "Say your two minutes to one real person this week: a colleague, a
friend, or the talk partner. Then record it once more and keep the recording. It is your 'after' for
Stage 1."

---

## 4. The 180 new word ids

Checked by script: 180 ids, no id twice, none equal to any of the 60 word ids of weeks 1 and 2.
Seven are also in the word bank and are kept because the week cannot do without them: `deploy`,
`estimate`, `scope`, `release`, `day-off`, `confident`, `proud`. The page already shows such a bank word
as "Taught in the lesson of day N" and does not register it twice. Three first choices were dropped
because the bank has them (change, actually, exactly) and replaced by `raise`, `only`, `again`.

| Day | Ids |
|---|---|
| 13 | doubt, stuck, busy, senior, afraid |
| 14 | disturb, moment, issue, valid, expire |
| 15 | help, favour, share, quick, look |
| 16 | tell, repeat, copy, password, clear |
| 17 | mean, happen, default, take, detail |
| 18 | cause, approve, raise, decide, right |
| 19 | yesterday, deploy, fix, close, whole |
| 20 | wrong, reason, ready, worried, only |
| 21 | find, say, at-first, lunch, desk |
| 22 | demo, forget, leave, blank, bad |
| 23 | mistake, fault, apologise, properly, anyone |
| 24 | learn, notice, again, mention, honest |
| 25 | information, feedback, code, progress, software |
| 26 | documentation, data, comment, knowledge, up-to-date |
| 27 | pending, remaining, enough, idea, else |
| 28 | a-few, estimate, scope, still, spend |
| 29 | screen, script, structure, separate, space |
| 30 | risk, complete, almost, speed, step |
| 31 | flight, visit, agenda, tonight, book |
| 32 | postpone, until, sharp, confirm, sure |
| 33 | reach, arrive, luggage, cab, hotel |
| 34 | floor, opposite, beside, between, early |
| 35 | join, recently, previous, during, month |
| 36 | thousand, percent, result, improve, average |
| 37 | request, promise, note, definitely, soon |
| 38 | plan, trust, expect, delay, mind |
| 39 | calendar, appointment, invite, release, tomorrow |
| 40 | day-off, listen, prefer, look-forward, free |
| 41 | wait, fail, in-case, inform, otherwise |
| 42 | deadline, commit, priority, remind, latest |
| 43 | than, easy, confident, compare, quite |
| 44 | same, skill, proud, favourite, role |
| 45 | own, background, degree, graduate, home-town |
| 46 | strength, experience, responsibility, achievement, interested |
| 47 | about, work, year, answer, example |
| 48 | goal, grow, opportunity, briefly, happy |

Entries of more than one word, and how to write them: `at-first` (w "at first", syl at / first, stress 1),
`up-to-date` (w "up to date", syl up / to / date, stress 2), `a-few` (w "a few", syl a / few, stress 1),
`day-off` (w "day off", syl day / off, stress 1), `look-forward` (w "look forward", syl look / for / ward,
stress 1), `in-case` (w "in case", syl in / case, stress 1), `home-town` (w "home town", syl home / town,
stress 1). None of them gets a `stress` review item.

Words whose forms the paragraph uses need `forms` (for example `say`: said, says; `find`: found; `leave`:
left; `forget`: forgot; `take`: takes, took; `spend`: spent; `grow`: grew; `month`: months; `strength`:
strengths; `responsibility`: responsibilities).

Words of weeks 1 and 2 that these weeks lean on, and must not be taught again as words: question (with
"doubt" on day 13), explain (day 16), access, error, by (day 32), late (day 34), responsible (day 46),
introduce, colleague, nervous (week 8).

---

## 5. All ids

**Pattern ids (36, all new; in use already: be-who, be-ask, a-the, the-one, he-works, has-goes, do-ask,
do-not, always-order, always-mix, now-or-always, know-not-ing).** None is equal to a topic id of the
grammar handbook.

| Week | Days | Ids | Handbook topic that must agree |
|---|---|---|---|
| 3 | 13, 14 | `ask-order`, `ask-order-mix` | `ask`, `order` |
| 3 | 15, 16 | `can-could`, `could-mix` | `can` |
| 3 | 17, 18 | `ask-what-how`, `ask-who-what` | `ask` |
| 4 | 19, 20 | `past-ed`, `was-were` | `past`, `be` |
| 4 | 21, 22 | `past-forms-1`, `past-forms-2` | `verbs3`, `past` |
| 4 | 23, 24 | `did-not`, `did-ask` | `not`, `ask` |
| 5 | 25, 26 | `count-or-not`, `count-mix` | `much-many`, `nouns` |
| 5 | 27, 28 | `some-any`, `much-many` | `much-many` |
| 5 | 29, 30 | `there-is-are`, `there-mix` | `there-is` |
| 6 | 31, 32 | `time-in-on-at`, `time-mix` | `in-on-at` |
| 6 | 33, 34 | `place-move`, `place-mix` | `place` |
| 6 | 35, 36 | `ago-last`, `past-time-mix` | `past`, `in-on-at` |
| 7 | 37, 38 | `will-going`, `will-mix` | `future` |
| 7 | 39, 40 | `plan-ing`, `plan-mix` | `future` |
| 7 | 41, 42 | `if-when`, `if-mix` | `if` |
| 8 | 43, 44 | `better-best`, `compare-mix` | `compare` |
| 8 | 45, 46 | `my-mine`, `one-of` | `pronouns`, `all-each`, `agree` |
| 8 | 47, 48 | `stage-ask`, `stage-story` | `ask`, `tenses` |

One pattern id, `much-many`, is the same text as a handbook topic id. They live in different places
(a pattern id is never a saved unit), but if the editor wants no doubt, rename the pattern `how-much-many`.

**Sound ids.**

| Week | Days | Id | Kind | Mouths used |
|---|---|---|---|---|
| 3 | 13 to 15 | `q-tone` | `line` (proposed) | none |
| 3 | 16 to 18 | `p-t-k` | pair | rest, rest |
| 4 | 19 to 21 | `ed` | pair | t, t |
| 4 | 22 to 24 | `a-e` | pair | rest, rest (stand-ins: see 6.3) |
| 5 | 25 to 27 | `weak` | stress | none |
| 5 | 28 to 30 | `s-start` | pair | s, rest |
| 6 | 31 | `z-j` | pair | s, t |
| 6 | 32, 33 | `s-sh` | pair | s, w (stand-in: see 6.3) |
| 6 | 34 to 36 | `numbers` | stress | none |
| 7 | 37 to 39 | `short-forms` | `line` (proposed) | none |
| 7 | 40 to 42 | `weak-words` | `line` (proposed) | none |
| 8 | 43 to 45 | `s-stress` | `line` (proposed) | none |
| 8 | 46 to 48 | `pause` | `line` (proposed) | none |

**Speak-slot prefixes.** Week 3 `help-`, week 4 `past-`, week 5 `proj-`, week 6 `wk-`, week 7 `plan-`,
week 8 `me-`. In use already: the 20 unprefixed slots of week 1 and the `su-` slots of week 2. The full
list of the 104 new slot ids is in each week's section; an author may add a `pick` with an id under the
week's prefix, and may not add a slot outside it.

---

## 6. Open points for the editor

### 6.1 One new sound kind, `line`, for five of the twelve sound points

Question tone, I'll / I'm / don't, weak to / for / of, sentence stress and pausing are not sounds of one
word. They are the shape of a whole line: which words are strong, which are quick, where the gap is, and
where the voice ends. Neither kind of today can show that, and the browser's voice cannot be trusted to
model a tune. So the kind does not ask the learner to judge the machine's voice. It shows the line with
its marks, lets him hear a rough model, asks him to apply the rule, and then to say and record it.

**Data.**

```js
'<id>': {
  kind: 'line',
  name, lead, how, feel,                    // as in kind 'stress'
  lines: [                                  // 3 to 5
    { text: 'Do you *have a *minute?', end: 'up', note: '...' },
  ],
}
```
- Marks in `text`: `*word` strong, `~word` weak and quick, ` | ` a short pause. The first and the third are
  the story's marks; `~` is new.
- `end` (optional): `'up'` or `'down'`. `note` (optional): one plain sentence.
- A day's `sound` keeps its shape: `{ id, part, tip, inText, pairs, say }`.

**What the learner sees and does.** The stress screen, with one row a line in place of one row a word:
a play button, then the line drawn word by word (strong: bold and a little larger; weak: small and grey;
a pause: a thin gap with a bar; `end`: an arrow up or down after the last word), and the note under it.
Play speaks the plain text and pulses the strong words in turn, as `EN.anim.beats` does for syllables.
One fixed line under the list, written in the page and not in the data: "The machine voice is only a
rough guide to the tune. Trust the marks, record yourself, and compare." Then the practice runs as today:
`pairs`, then `say`.

**What to build (about an hour).**
- a. `anim.js`: `EN.anim.line(el, text, end)`: split on spaces, read the three marks, draw the spans,
  return `{ pulse() }`. About 20 lines beside `beats`.
- b. `app.js`: in `SCREEN.sound` one more branch for `def.kind === 'line'` (a copy of the stress branch
  with `line` in place of `beats`); in `viewDay` (the `#day/<n>` page) print `how`, `feel` and the lines.
  `audio.js` `speak`: strip `~` as it strips `*` and `|`.
- c. Optional, ten minutes: let a `say` item and a `stress` item on a phrase be drawn with the same marks
  (the heading "Tap the strongest word" when `it.w` holds a space). Today a `stress` item already accepts
  a phrase: `w: 'two months ago'`, `syl: ['two', 'months', 'ago']`.

**What the check must verify for kind `line`.** name, lead, how, feel are text; 3 to 5 lines; in each
`text` a `*` or `~` touches its word and a `|` stands alone; each line has one strong word or more; `end`
is absent, `'up'` or `'down'`; `pairs` holds 6 or more items of type `choose`, `hear` or `stress`, each
passing `EN.validate`; `say` holds 3 or more; `inText` holds 5 or more phrases, each found in the
paragraph (5, not 8: a paragraph of 90 words cannot hold eight questions).

**If it is not built:** `q-tone` and `weak-words` cannot be taught honestly and should be swapped for a
sound of today's kinds; `short-forms` can run as a pair sound with `hear` items on phrases; `s-stress` and
`pause` can run as kind `stress` with phrase items, with a wrong heading.

### 6.2 Mixed practice items in `pairs` (two lines in check.js, nothing in the page)

Today a pair sound may hold only `hear` items and a stress sound only `stress` items. Three points need
one or two items of another type to be honest:
- `ed`: the real mistake is saying "work-ed" in two parts. A `hear` pair cannot test it; a `choose` item
  "How many parts do you say? fixed" can.
- `numbers`: thirteen / thirty is first a listening problem. Two `hear` items belong beside the `stress` items.
- `weak`: "Which part is only a quick uh?" is a `choose` item.

Proposed rule: a pair sound needs 6 or more items of which 4 or more are `hear` (the balance rule counts
only those); a stress sound needs 6 or more of which 4 or more are `stress` (the in-the-paragraph rule
counts only those); the others may be `choose`, `hear` or `stress`. The Runner already draws every type.
If it is refused, the three points still run on today's rules; the outline says how under each week.

### 6.3 Three mouth pictures (three lines in `MOUTHS`, optional but wanted before week 4 ships)

| Id | For | Values | Alt text |
|---|---|---|---|
| `ae` | a as in bad | `lips: [66, 44], open: [48, 24], teeth: 0, tongue: 0` | "The mouth for a as in bad: wide open, the chin down" |
| `e` | e as in bed | `lips: [62, 30], open: [42, 11], teeth: 0, tongue: 0` | "The mouth for e as in bed: half open and relaxed" |
| `sh` | sh as in she, and j | `lips: [42, 36], open: [24, 13], teeth: 1, tongue: 0` | "The mouth for sh: the lips pushed forward and round, the teeth close together" |

Until they exist, `sounds-w04.js` uses `rest` for both vowels (wrong for "bad", marked in the file) and
`sounds-w06.js` uses `w` for sh and `t` for j. `p-t-k` uses `rest` on both sides on purpose: the
difference is air, not shape.

### 6.4 Smaller points

- **Week 6, two definitions for one sound point.** "z and j, s and sh" is two pairs, and a definition has
  two sides. Day 31 uses `z-j`, days 32 and 33 use `s-sh`; the parts still count 1, 2, 3. Nothing in the
  engine or the check objects. The Path shows "z and j" on day 31 and "s and sh" on days 32 and 33.
- **Week 8, days 47 and 48.** They carry the review patterns `stage-ask` and `stage-story`. The Grammar
  tab lists a week's days under its plan patterns two by two (`app.js`, the line with `2 * i + 1`), so
  these two days are not listed there, and the kicker of their lesson page is empty. Either leave it, or
  show a third row "Stage review" when a week has days beyond its patterns.
- **The check and `line` days in a throwaway copy.** An author's trial tool (`trypart.sh`) must run the
  check with the new kind in it, so 6.1 has to land before weeks 3, 7 and 8 are handed out. Weeks 4, 5
  and 6 can be written today.
- **Words in the bank.** Seven day words are also bank words (section 4). The page already handles it.
- **Machine-voice tests to make once, by ear, before the items are kept:** the phrase pairs of days 37 to
  39 ("I check" / "I'll check", "I want to wait" / "I won't wait"), and the part 1 pairs of `ed`
  ("fix" / "fixed", "push" / "pushed"), in the en-GB voice the page picks. If a pair is not clearly
  different, replace it with a `choose` item.

### 6.5 What in plan.js looks wrong or badly ordered

1. **Week 3, patterns 1 and 3 are one pattern.** "question word order" and "questions with what, why, how"
   overlap each other, and both overlap day 2 ("Where is she?") and day 7 ("What does she ask?"). Here
   they are split by the helper: is / are / can on days 13 and 14, do / does and "no helper" on days 17
   and 18. A cleaner plan name for the third: "who and what as the doer".
2. **Week 4 has no was / were.** No week of the plan teaches it. It is placed on day 20.
3. **Week 4, "the 40 irregular verbs" in two days** is more than two days can hold. The outline fixes 20
   a day and brings them back in weeks 5 to 8; the promise should be "40 met, the 20 most used safe".
4. **Week 4, order inside the week.** The second day of "-ed" cannot be "questions and negatives", because
   they need "did", which is the third pattern. Any week whose third pattern is the question form of its
   first has this problem.
5. **Week 7, the "many say" of the second pattern** ("I will meet the client tomorrow at ten; it is
   fixed.") is correct English. It must not be shown as a mistake. Better pair: "Tomorrow I am meet him
   at ten." -> "I'm meeting him tomorrow at ten."
6. **72 patterns.** The plan holds 70 (weeks 8 and 16 have two). The course text promises 72. The two
   review patterns of week 8 could be counted, and week 16's too, which gives 74; or the promise changes.
7. **Week 6, sound 1** is two sound points in one slot (see 6.4), so each pair gets less than three days.
8. **Week 8's sound points repeat what the paragraph marks have asked for since day 1** (`*` and `|`).
   That is fine as a summing-up, but only if the kind `line` exists; with today's kinds they add nothing.
