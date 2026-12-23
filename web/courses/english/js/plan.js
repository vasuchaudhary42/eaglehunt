// The English course plan: 24 weeks in 3 stages. Each week has one work situation, three sentence
// patterns (two days each) and two sound points (three days each). Day 7 is the checkpoint.
// ready: how many days of the week are written. A week with ready 0 is shown on the Path as "coming".
// talk: the first question of that week's talk-partner prompt (EN.partnerPrompt in engine.js).
(function (root) {
  'use strict';
  const STAGES = [
    { n: 1, name: 'Say it correctly', weeks: [1, 8], d: 'The sentence patterns behind most everyday mistakes, in the situations you meet every day at work.' },
    { n: 2, name: 'Say more, and connect it', weeks: [9, 16], d: 'Longer answers: experience, problems, reasons, what-ifs, and how a system works.' },
    { n: 3, name: 'Say it the way professionals do', weeks: [17, 24], d: 'Meetings, emails, interviews, feedback, demos and offers.' },
  ];
  const W = (n, situation, patterns, sounds, talk, ready) => ({ n, situation, patterns, sounds, talk, ready: ready || 0 });
  const WEEKS = [
    W(1, 'Introducing yourself', ['am / is / are', 'a / an / the with jobs', 'present simple: he works'], ['v and w', 'word stress basics'], 'Tell me about yourself and your job.', 6),
    W(2, 'Your daily work and the stand-up', ['do / does questions and negatives', 'word order with always, usually, often', '"I work" or "I am working"'], ['the endings -s', 'th'], 'What do you do on a normal working day?', 6),
    W(3, 'Asking for help', ['questions with is, are and can', 'can / could requests', 'questions with do, and who as the doer'], ['question tone', 'p, t, k'], 'Imagine I am a senior colleague. Ask me for help with a problem you have at work.', 6),
    W(4, 'What you did yesterday', ['past with -ed, and was / were', 'irregular past forms: went, found, sent', 'did + base form'], ['the endings -ed', 'bad and bed'], 'What did you do at work yesterday?', 6),
    W(5, 'Things and amounts', ['countable or not: information, feedback, code', 'some / any / much / many', 'there is / there are'], ['weak syllables', 'school, start, script'], 'Describe your project: what is in it, and how much work is left?', 6),
    W(6, 'Time and place', ['in / on / at for time', 'place and movement', 'ago, last, this morning'], ['z and j, s and sh', 'numbers and dates'], 'Tell me about your week: what happens on which day, and where?', 6),
    W(7, 'Plans and promises', ['will or going to', '"I\'m meeting" for fixed plans', 'if / when + present'], ['I\'ll, I\'m, don\'t', 'weak to, for, of'], 'What are your plans for the next month at work?', 6),
    W(8, 'Stage review: "Tell me about yourself"', ['better / best', 'me / my / mine, one of my friends'], ['sentence stress', 'pausing'], 'Tell me about yourself. Take two minutes.', 6),
    W(9, 'Your experience', ['have done or did', 'for and since', 'have been doing'], ['work, word, world', 'linking words'], 'How long have you worked in software, and what have you built?', 6),
    W(10, 'Explaining a bug', ['was doing when...', 'because, so, although', 'it seems, it looks like'], ['stress with -tion, -ity, -ic', 'long and short o'], 'Tell me about a bug you found. What was happening, and why?', 6),
    W(11, 'Can, must, should', ['can / be able to', 'must / have to / should', 'don\'t have to or mustn\'t'], ['can and can\'t', 'asked, text, next'], 'What are the rules in your team? What must you do before you merge code?', 6),
    W(12, 'Suggesting fixes and code review', ['might / may / could', 'how about, why don\'t we', 'enjoy doing, want to do'], ['polite tone', 'ship and sheep'], 'I will describe a slow web page. Suggest ways to fix it.', 6),
    W(13, 'Trade-offs and what-ifs', ['if + present, will', 'if I were, would', 'unless, as long as'], ['contrast stress', 'I\'d, we\'ll'], 'If you could change one thing in your project, what would it be, and what would happen?', 6),
    W(14, 'Describing a system', ['is deployed, was fixed', 'which / that / who', 'first, then, finally'], ['CODE review, DAtabase', 'REcord and reCORD'], 'Explain how a request moves through your system, step by step.', 6),
    W(15, 'Natural work phrases', ['30 phrasal verbs: set up, roll back, look into', 'discuss it, depend on, wait for', 'make / do, say / tell'], ['phrasal verb stress', 'next day, last week'], 'Tell me how you set up a new project from the start.', 6),
    W(16, 'Stage review: "Walk me through your project"', ['"Could you tell me where it is?"', 'he said, she told me, they asked'], ['pace', 'rhythm by shadowing'], 'Walk me through your current project.', 6),
    W(17, 'Meetings', ['agreeing and disagreeing politely', 'interrupting and taking turns', '"..., right?"'], ['polite tone', 'emphasis'], 'Let us hold a short meeting. I will suggest rewriting the app from scratch; tell me what you think.', 6),
    W(18, 'Emails and chat', ['requests: "Could you please"', 'formal, neutral, casual', 'punctuation and spelling traps'], ['letters, versions, URLs aloud', 'numbers'], 'Tell me what you would write to a client to say a release is late.', 6),
    W(19, 'Explaining decisions', ['whereas, on the other hand', 'so that, due to, as a result', 'probably, likely, I\'d say'], ['tech words: parameter, cache, query', 'long sentences'], 'Tell me about a technical decision you made, and why you chose it.', 6),
    W(20, 'Interview: your stories', ['story tenses: had done', 'strengths and weaknesses', 'used to'], ['story tone', 'stress on results'], 'Tell me about a time you solved a difficult problem.', 6),
    W(21, 'Interview: technical', ['thinking aloud while coding', 'clarifying questions', 'answering "I don\'t know" well'], ['code and symbols aloud', 'clear at speed'], 'I will give you a small coding problem. Think aloud while you solve it.', 6),
    W(22, 'Feedback and pushback', ['saying no, moving a deadline', 'giving and taking feedback', 'should have, if we had'], ['firm, friendly tone', 'sounding sure'], 'I am your manager. I want this feature by Friday; you know it needs two weeks. Talk to me.', 6),
    W(23, 'Presenting and demos', ['signposting', 'numbers and trends', 'handling questions'], ['pacing and pauses', 'emphasis'], 'Present your project to me in three minutes, then I will ask questions.', 6),
    W(24, 'Offers and the final run', ['salary talk', 'questions for the interviewer', 'small talk and endings'], ['your full trouble list'], 'I am an interviewer at the end of an interview. I ask: do you have any questions for us?', 6),
  ];

  // The mistake each pattern fixes, in plan order: [what many people say, what to say]. Shown on the Grammar page.
  const FIX = [
    [['Myself Vikram. I am developer.', "I'm Vikram. I'm a developer."], ['She is team lead of backend team.', 'She is the team lead of the backend team.'], ['He write code and she test it.', 'He writes code and she tests it.']],
    [["He don't know. Does she knows?", "He doesn't know. Does she know?"], ['I go always by bus.', 'I always go by bus.'], ['I am knowing the answer.', 'I know the answer.']],
    [['Why you are late?', 'Why are you late?'], ['Give me the file.', 'Could you send me the file, please?'], ['What means this error?', 'What does this error mean?']],
    [['Yesterday I fix the bug.', 'Yesterday I fixed the bug.'], ['I sended the mail and he taked it.', 'I sent the mail and he took it.'], ["I didn't went.", "I didn't go."]],
    [['I need some informations and feedbacks.', 'I need some information and feedback.'], ['How much bugs are there?', 'How many bugs are there?'], ['Two bugs is there in the page.', 'There are two bugs on the page.']],
    [['The call is in Monday on 5 pm.', 'The call is on Monday at 5 pm.'], ['I reached to office.', 'I reached the office.'], ['I joined before two years.', 'I joined two years ago.']],
    [['I will going to fix it.', 'I am going to fix it.'], ['I will meet the client tomorrow at ten; it is fixed.', "I'm meeting the client tomorrow at ten."], ['If it will fail, I will tell you.', 'If it fails, I will tell you.']],
    [['This way is more better.', 'This way is better.'], ['He is one of my friend.', 'He is one of my friends.']],
    [['I have fixed it yesterday.', 'I fixed it yesterday.'], ['I am working here since two years.', 'I have worked here for two years.'], ['I am waiting since this morning.', 'I have been waiting since this morning.']],
    [['The server was crashed while I tested it.', 'The server crashed while I was testing it.'], ['Although it was late, but we finished.', 'Although it was late, we finished.'], ['It is seeming slow.', 'It seems slow.']],
    [['I will can do it tomorrow.', 'I will be able to do it tomorrow.'], ['You must to test it.', 'You must test it.'], ["You mustn't come on Saturday; it is your choice.", "You don't have to come on Saturday; it is your choice."]],
    [['It may be can work.', 'It might work.'], ['Why not we try a cache?', "Why don't we try a cache?"], ['I enjoy to work here.', 'I enjoy working here.']],
    [['If suppose the cache fails, what will we do?', 'If the cache fails, what will we do?'], ['If I would know, I would tell you.', 'If I knew, I would tell you.'], ["Unless you don't test it, do not merge.", 'Unless you test it, do not merge.']],
    [['The bug fixed yesterday.', 'The bug was fixed yesterday.'], ['The service who sends emails is down.', 'The service that sends emails is down.'], ['First we will build then after test.', 'First we build it, then we test it.']],
    [['I will look on this issue.', 'I will look into this issue.'], ['We discussed about it.', 'We discussed it.'], ['I did a mistake and he said me.', 'I made a mistake and he told me.']],
    [['Can you tell me where is the file?', 'Could you tell me where the file is?'], ['He told that he is busy.', 'He said that he was busy.']],
    [['I am not agree. You are wrong.', 'I see it differently. Here is why.'], ['Wait, let me talk.', 'Sorry, may I add something?'], ['You have tested it, isn\'t it?', "You have tested it, haven't you?"]],
    [['Do the needful.', 'Could you please update the ticket?'], ['Send it now.', 'Hi Asha, could you send it today?'], ['Its ready, please revert back.', "It's ready. Please reply."]],
    [['Java is fast but Python is easy, both are there.', 'Java is fast, whereas Python is easier to write.'], ['Because of the timeout so it failed.', 'It failed due to a timeout.'], ['It will sure work.', 'It will probably work.']],
    [['When I reached, the server already crashed.', 'When I arrived, the server had already crashed.'], ['My weakness is that I work too hard.', 'I took on too much before. Now I plan my week.'], ['Before I was using Java.', 'I used to work in Java.']],
    [['(you code in silence)', 'First, I will check the empty case.'], ['I did not understand.', 'Do you mean the list is already sorted?'], ["I don't know.", "I haven't used it, but here is how I would find out."]],
    [['No, not possible.', "I can't finish it by Friday, but I can by Wednesday."], ['Your code is bad.', 'This part is hard to read. Could we split it?'], ['We should tested it.', 'We should have tested it.']],
    [['So, yeah, next slide.', "Now let's look at the results."], ['Sales increased 20 per cent up.', 'Sales went up by 20 per cent.'], ['I have no idea.', 'Good question. Let me check and come back to you.']],
    [['Give me 20 lakhs.', "Based on the role and my experience, I'm looking for around 20 lakhs."], ['No questions.', 'What does a good first month look like in this role?'], ['Ok bye.', 'Thank you for your time. It was good to talk to you.']],
  ];
  WEEKS.forEach((w, i) => { w.fix = FIX[i]; });
  const dayOf = (week, d) => (week - 1) * 6 + d;            // days 1..6 of a week; the checkpoint has no day number
  const weekOf = day => Math.ceil(day / 6);
  // The talks: one before the course starts (to find the learner's real mistakes), then one a week.
  const TALKS = [{
    id: 'base', name: 'First talk', week: 0,
    topic: 'a first talk, so that we find my real mistakes. Ask me about: myself and my job; what I did last week; a problem I solved at work; my plans for next year; and one opinion (for example, working from the office or from home).',
    focus: [], opener: 'Tell me about yourself and your job.',
  }].concat(WEEKS.map(w => ({ id: `w${String(w.n).padStart(2, '0')}`, name: `Unit ${w.n}`, week: w.n, topic: `${w.situation.replace(/^Stage review: /, '')}.`, focus: w.patterns, opener: w.talk })));
  // Where to go deeper from a lesson: its pattern's grammar topic (t:), list (l:) or book unit (u:), and its sound's
  // unit in the Sounds book (a grammar topic may follow it). At most four links for a pattern, the most useful first.
  // Shown at the end of a lesson page; check.js proves every id here is real.
  const RELATED = {
    pattern: {
      'be-who': 't:be t:pronouns t:a-the', 'be-ask': 't:be t:ask', 'a-the': 't:a-the', 'the-one': 't:a-the', 'he-works': 't:agree t:present', 'has-goes': 't:agree t:present',
      'past-ed': 't:past l:endings-s-ed', 'was-were': 't:past t:be', 'past-forms-1': 't:verbs3 l:irregular-verbs', 'past-forms-2': 't:verbs3 l:irregular-verbs', 'did-not': 't:past t:not', 'did-ask': 't:past t:ask',
      'do-ask': 't:ask t:present', 'do-not': 't:not t:present', 'always-order': 't:order t:present t:also-only', 'always-mix': 't:order t:ask t:present', 'now-or-always': 't:doing t:present', 'know-not-ing': 't:doing t:present l:state-verbs',
      'ask-order': 't:ask l:question-frames', 'ask-order-mix': 't:ask t:not', 'can-could': 't:requests t:can', 'could-mix': 't:requests t:let-make t:can', 'ask-what-how': 't:ask l:question-frames', 'ask-who-what': 't:ask t:present',
      'count-or-not': 't:nouns t:much-many l:uncountable-nouns', 'count-mix': 't:nouns t:much-many', 'some-any': 't:much-many t:there-is', 'much-many': 't:much-many', 'there-is-are': 't:there-is', 'there-mix': 't:there-is',
      'better-best': 't:compare', 'compare-mix': 't:compare', 'my-mine': 't:pronouns', 'one-of': 't:all-each t:agree t:nouns', 'stage-ask': 't:ask t:past', 'stage-story': 't:tenses',
      'time-in-on-at': 't:in-on-at l:prepositions-time-place', 'time-mix': 't:in-on-at', 'place-move': 't:place l:prepositions-time-place', 'place-mix': 't:place', 'ago-last': 't:past t:in-on-at', 'past-time-mix': 't:past',
      'will-going': 't:future t:was-going-to', 'will-mix': 't:future t:was-going-to', 'plan-ing': 't:future t:doing t:was-going-to', 'plan-mix': 't:future t:doing t:future-more', 'if-when': 't:if t:time-clauses', 'if-mix': 't:if t:time-clauses',
      'might-may': 't:can', 'might-mix': 't:can t:must t:ought-need', 'how-about': 't:requests t:ing-to t:report-verbs u:wr-review', 'suggest-mix': 't:requests t:imperative t:ing-to u:wr-review', 'enjoy-doing': 't:ing-to t:let-make t:report-verbs l:verbs-ing-or-to', 'doing-or-to': 't:ing-to t:try-stop t:requests l:verbs-ing-or-to',
      'was-doing': 't:past-doing', 'was-doing-mix': 't:past-doing', 'because-so': 't:joining t:purpose l:linking-words', 'because-mix': 't:joining t:purpose l:linking-words', 'seems': 't:describing', 'seems-mix': 't:describing t:ask',
      'have-or-did': 't:have-done t:verbs3 t:also-only', 'have-ask': 't:have-done t:also-only', 'for-since': 't:have-done t:have-been-doing', 'for-since-mix': 't:have-done t:have-been-doing', 'been-doing': 't:have-been-doing', 'been-doing-mix': 't:have-been-doing',
      'be-able': 't:can', 'be-able-mix': 't:can', 'must-should': 't:must', 'must-mix': 't:must', 'dont-have-to': 't:must t:ought-need', 'rules-mix': 't:must t:ought-need',
      'is-done': 't:passive t:get-done', 'is-done-mix': 't:passive t:get-done t:ing-clauses', 'that-who': 't:who-which', 'that-who-mix': 't:who-which', 'first-then': 't:joining t:time-clauses t:imperative l:linking-words', 'steps-mix': 't:time-clauses t:joining t:imperative',
      'what-if': 't:if', 'what-if-mix': 't:if', 'if-were': 't:if', 'would-mix': 't:if', 'unless-as-long': 't:if t:time-clauses t:joining', 'unless-mix': 't:if t:time-clauses',
      'tell-me-where': 't:indirect-q t:ask l:question-frames', 'know-if': 't:indirect-q t:ask l:question-frames', 'said-that': 't:said-told t:report-verbs', 'asked-me': 't:said-told t:indirect-q t:report-verbs t:let-make', 'stage2-time': 't:tenses', 'stage2-join': 't:joining',
      'phrasal-a': 't:phrasal l:phrasal-verbs', 'phrasal-b': 't:phrasal l:phrasal-verbs', 'verb-small-word': 't:verb-with t:noun-with l:verb-preposition l:noun-preposition', 'verb-word-mix': 't:verb-with t:noun-with l:verb-preposition', 'make-or-do': 't:make-do l:collocations', 'say-tell': 't:said-told',
      'please-ask': 't:requests t:imperative u:wr-request', 'please-mix': 't:requests t:indirect-q t:let-make u:wr-request', 'register': 'u:wr-tone t:requests t:imperative', 'register-mix': 'u:wr-chat', 'punct-trap': 't:writing u:wr-punctuation', 'spell-trap': 't:writing t:word-forms l:spelling',
      'agree-soft': 'u:sp-disagree t:emphasis', 'agree-mix': 't:verb-with u:sp-disagree t:emphasis', 'turn-take': 'u:sp-interrupt', 'turn-mix': 'u:sp-clarify t:tags', 'check-right': 't:tags', 'check-tag': 't:tags',
      'story-had': 't:had-done', 'story-had-mix': 't:had-done', 'strength-claim': 'u:sp-strengths t:verb-with t:noun-with', 'weakness-honest': 't:have-been-doing u:sp-weakness', 'used-to': 't:used-to t:past', 'used-to-mix': 't:used-to t:past',
      'say-no': 'u:sp-say-no t:requests t:not', 'say-no-mix': 't:if u:sp-say-no', 'feedback-give': 'u:sp-give-feedback t:report-verbs t:imperative', 'feedback-take': 'u:sp-review-take', 'should-have': 't:modal-have t:must t:was-going-to', 'if-had': 't:if t:if-mixed t:modal-have t:had-done',
      'think-aloud': 'u:sp-think-aloud t:let-make t:future', 'think-aloud-mix': 'u:sp-think-aloud', 'clarify-ask': 'u:sp-clarify t:indirect-q t:tags', 'clarify-mix': 'u:sp-clarify', 'dont-know': 'u:sp-dont-know t:have-done t:not', 'dont-know-mix': 't:if t:get-done u:sp-dont-know',
      'contrast-whereas': 't:joining l:linking-words', 'contrast-mix': 't:joining', 'reason-result': 't:joining t:purpose t:noun-with', 'reason-mix': 't:purpose t:joining t:ing-to', 'hedge-likely': 't:future-more t:can t:future', 'hedge-mix': 't:future-more t:can t:future',
      'salary-ask': 'u:sp-salary t:ing-clauses', 'salary-mix': 't:if u:sp-salary', 'ask-them': 'u:sp-your-questions t:indirect-q', 'ask-them-mix': 'u:sp-your-questions t:ask t:verb-with', 'small-talk': 't:have-been-doing u:sp-small-talk', 'end-well': 'u:sp-open-close',
      'signpost': 'u:sp-demo t:emphasis t:ing-clauses', 'signpost-mix': 'u:sp-demo', 'trend-numbers': 't:compare t:noun-with u:sn-numbers-letters', 'trend-mix': 't:noun-with u:sn-numbers-letters', 'qa-handle': 'u:sp-dont-know t:emphasis', 'qa-mix': 'u:sp-dont-know',
    },
    sound: {
      'v-w': 'sn-v-w', 'tl-v-w': 'sn-v-w', th: 'sn-th-t', 'tl-th': 'sn-th-t', 'p-t-k': 'sn-p-t-k', 't-drop': 'sn-t-d-tip', 's-z': 'sn-s-z', 'z-j': 'sn-z-j', 's-sh': 'sn-s-sh',
      'ship-sheep': 'sn-ship-sheep', 'tl-ee-i': 'sn-ship-sheep', 'a-e': 'sn-bad-bed', 'er-ar': 'sn-cup-cap-car', 'er-or': 'sn-work-walk', 'long-o': 'sn-day-go',
      stress: 'sn-word-stress', 's-stress': 'sn-word-stress', 'tl-stress': 'sn-word-stress', compound: 'sn-word-stress t:noun-groups', 'tion-ity-ic': 'sn-stress-endings t:word-forms', 'noun-verb': 'sn-stress-noun-verb t:word-forms', 'tech-stress': 'sn-tech-words', 'code-aloud': 'sn-tech-words',
      ed: 'sn-ending-ed', 'end-clusters': 'sn-clusters', 's-start': 'sn-clusters', 'contrast-stress': 'sn-sentence-stress t:emphasis', 'emph-demo': 'sn-sentence-stress t:emphasis', 'emph-meet': 'sn-sentence-stress t:emphasis', 'particle-stress': 'sn-sentence-stress', 'result-stress': 'sn-sentence-stress',
      weak: 'sn-weak-forms', 'weak-words': 'sn-weak-forms', 'can-cant': 'sn-weak-forms', linking: 'sn-linking', shadowing: 'sn-linking', 'tl-run': 'sn-linking', 'short-forms': 'sn-short-forms', 'would-short': 'sn-short-forms t:modal-have',
      'sound-sure': 'sn-tone-fall', 'story-tone': 'sn-tone-fall', 'tone-firm': 'sn-tone-fall', 'tl-tune': 'sn-tone-fall', 'q-tone': 'sn-tone-rise', 'suggest-tone': 'sn-tone-rise', 'tone-meet': 'sn-tone-rise',
      'long-line': 'sn-pause-pace', 'pace-demo': 'sn-pause-pace', pause: 'sn-pause-pace', 'steady-pace': 'sn-pause-pace', 'speed-clear': 'sn-pause-pace', numbers: 'sn-numbers-letters', 'num-mail': 'sn-numbers-letters', 'spell-out': 'sn-numbers-letters',
    },
  };
  const api = { STAGES, WEEKS, TALKS, RELATED, dayOf, weekOf, DAYS_A_WEEK: 6 };
  if (typeof module !== 'undefined') module.exports = api; else root.EN = Object.assign(root.EN || {}, { plan: api });
})(typeof self !== 'undefined' ? self : globalThis);
