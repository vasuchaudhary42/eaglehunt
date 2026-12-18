// The first check ("day 0"): about 12 minutes, taken once before or beside day 1. It teaches nothing; it finds
// which patterns and sounds to watch. p: [week, pattern index] in js/plan.js. Ids are given by EN.addItems:
// g0.e01 (errors), g0.w01 (words), g0.s01 (sounds), g0.t01 (stress). Never reorder a list: the ids are saved.
(function (root) {
  'use strict';
  const two = (wrong, right, p, why, flip) => ({ t: 'choose', q: 'Which one is right?', options: flip ? [right, wrong] : [wrong, right], answer: flip ? 0 : 1, p, why });
  const G = {
    errors: [
      two('I am developer in a small company.', 'I am a developer in a small company.', [1, 0], 'One person and a job: a developer.'),
      two('She is team lead of our project.', 'She is the team lead of our project.', [1, 1], 'A project has one team lead: the team lead.', true),
      two('He work in the Pune office.', 'He works in the Pune office.', [1, 2], 'After he, the verb takes -s: works.'),
      two('Does he knows the client?', 'Does he know the client?', [2, 0], 'After "does" the verb has no -s: Does he know?', true),
      two('I go always by metro.', 'I always go by metro.', [2, 1], '"always" comes before the verb: I always go.'),
      two('I am knowing the answer.', 'I know the answer.', [2, 2], '"know" does not take the -ing form: I know.', true),
      two('Why you are late?', 'Why are you late?', [3, 0], 'In a question, "are" comes before "you".'),
      two('What means this error?', 'What does this error mean?', [3, 2], 'A question with a verb needs "does": What does it mean?', true),
      two('Yesterday I fix two bugs.', 'Yesterday I fixed two bugs.', [4, 0], 'Yesterday is finished time: fixed.'),
      two("I didn't went to the office.", "I didn't go to the office.", [4, 2], 'After "didn\'t" the verb goes back to its simple form: go.', true),
      two('He gave me many informations.', 'He gave me a lot of information.', [5, 0], '"information" has no plural: a lot of information.'),
      two('How much bugs are open?', 'How many bugs are open?', [5, 1], 'Bugs can be counted, so: how many.', true),
      two('The meeting is in Monday.', 'The meeting is on Monday.', [6, 0], 'Days take "on": on Monday.'),
      two('I joined this company before two years.', 'I joined this company two years ago.', [6, 2], 'For a time before now, say "ago": two years ago.', true),
      two('If it will rain, I will work from home.', 'If it rains, I will work from home.', [7, 2], 'After "if" there is no "will": If it rains.'),
      two('I will going to test it today.', 'I am going to test it today.', [7, 0], 'It is "am going to", with no "will".', true),
      two('This way is more better.', 'This way is better.', [8, 0], '"better" already means "more good". No "more".'),
      two('He is one of my friend.', 'He is one of my friends.', [8, 1], '"one of" is followed by more than one: my friends.', true),
      two('I am working here since two years.', 'I have worked here for two years.', [9, 1], 'From the past until now: have worked. A length of time takes "for".'),
      two('We discussed about the design.', 'We discussed the design.', [15, 1], 'No "about" after "discuss".', true),
      two('He said me to wait.', 'He told me to wait.', [15, 2], '"tell" takes a person: he told me.'),
      two('Can you tell me where is the file?', 'Can you tell me where the file is?', [16, 0], 'Inside a longer question the order is: where the file is.', true),
    ],
    words: [
      { t: 'choose', q: 'I am busy today. Can we ___ the meeting to tomorrow?', options: ['postpone', 'prepone', 'forward'], answer: 0, why: 'To move something to a later time is to postpone it.' },
      { t: 'choose', q: 'I will ___ to your email by evening.', options: ['revert', 'reply'], answer: 1, why: 'To answer an email is to reply. "revert" means to go back to an older state.' },
      { t: 'choose', q: 'The build failed. Can you ___ it?', options: ['look into', 'look for', 'look after'], answer: 0, why: 'To study a problem is to "look into" it.' },
      { t: 'choose', q: 'She gave me useful ___ on my code.', options: ['feedbacks', 'feedback'], answer: 1, why: '"feedback" has no plural.' },
      { t: 'choose', q: 'If the release fails, we will ___ to the old version.', options: ['roll back', 'return back', 'go backward'], answer: 0, why: 'To return to an older version is to "roll back".' },
      { t: 'choose', q: 'I did not understand one step. I have a ___.', options: ['doubt', 'question'], answer: 1, why: 'When you want to ask, it is a question.' },
    ],
    // One pair for each sound point of the first stages. name: the sound, as the Grammar and Progress pages show it.
    sounds: [
      { t: 'hear', say: 'west', options: ['vest', 'west'], answer: 1, name: 'v and w' },
      { t: 'hear', say: 'vine', options: ['vine', 'wine'], answer: 0, name: 'v and w' },
      { t: 'hear', say: 'three', options: ['tree', 'three'], answer: 1, name: 'th' },
      { t: 'hear', say: 'day', options: ['day', 'they'], answer: 0, name: 'th' },
      { t: 'hear', say: 'ship', options: ['sip', 'ship'], answer: 1, name: 's and sh' },
      { t: 'hear', say: 'zoo', options: ['zoo', 'Jew'], answer: 0, name: 'z and j' },
      { t: 'hear', say: 'bed', options: ['bad', 'bed'], answer: 1, name: 'bad and bed' },
      { t: 'hear', say: 'ship', options: ['ship', 'sheep'], answer: 0, name: 'ship and sheep' },
    ],
    stress: [
      { t: 'stress', w: 'computer', syl: ['com', 'pu', 'ter'], answer: 1 },
      { t: 'stress', w: 'engineer', syl: ['en', 'gi', 'neer'], answer: 2 },
      { t: 'stress', w: 'important', syl: ['im', 'por', 'tant'], answer: 1 },
      { t: 'stress', w: 'interesting', syl: ['in', 'ter', 'est', 'ing'], answer: 0 },
      { t: 'stress', w: 'develop', syl: ['de', 'vel', 'op'], answer: 1 },
      { t: 'stress', w: 'category', syl: ['cat', 'e', 'go', 'ry'], answer: 0 },
    ],
    // Read once, before any practice. It holds the sounds above: v and w, th, s and sh, z and j, short vowels.
    story: {
      title: 'The first reading',
      names: [],
      text: [
        'Every *Thursday | we have a *short meeting | with the *whole team.',
        'First, | each *developer | says what they *finished.',
        'Then we *think | about the work | for the *next week.',
        'I *usually ask | three or four *questions.',
        'The *zone manager | joins us | on a *video call.',
        'She *checks the budget | and the *visitor numbers.',
        'It is a *very useful meeting, | but it is *never short.',
        '*Sometimes | we are still there | when the *shops shut.',
      ],
    },
  };
  if (typeof module !== 'undefined') module.exports = G; else root.EN = Object.assign(root.EN || {}, { DIAG: G });
})(typeof self !== 'undefined' ? self : globalThis);
