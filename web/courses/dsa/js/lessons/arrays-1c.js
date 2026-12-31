// Full lessons for js/problems/arrays-1.js, part 3: 13, 28, 58, 151, 448. The format is in section 3d of the dsa-course skill.
(() => {
// A text as a row of cells. marks: { index: class }; ptrs: { name: index }.
const row = (label, text, marks = {}, ptrs = {}) => A(label, [...text].map(c => (c === ' ' ? '␣' : c)), { cls: i => marks[i] || '', ptrs: Object.entries(ptrs).map(([n, i], k) => ({ n, i, c: 'p' + (k + 1) })) });
const span = (from, to, cls) => Object.fromEntries(Array.from({ length: to - from + 1 }, (_, k) => [from + k, cls]));

// 13: letters with their value, the value of the next letter, and the sign. signs[i] may be '?'.
const VAL = { I: 1, V: 5, X: 10, L: 50 };
const signs = (label, s, sg, now = []) => {
  const on = i => (now.includes(i) ? 'on' : ''), v = [...s].map(c => VAL[c]);
  return G(label, [[...s].map((x, i) => ({ v: x, c: on(i) })), v.map((x, i) => ({ v: x, c: on(i) })), v.map((x, i) => ({ v: v[i + 1] || 0, c: 'pre' })), sg.map(x => ({ v: x, c: x === '−' ? 'bad' : x === '+' ? 'hit' : 'out' }))], { rh: ['letter', 'value', 'next value', 'sign'] });
};
const steps = (label, s, cls = {}) => B(label, [...s].map(c => VAL[c]), { cls: i => cls[i] || '' });

DSA.lesson(13, {
  hand: {
    ask: 'Which number does this Roman numeral stand for?',
    why: 'M is 1000, CM is 900, XC is 90 and IV is 4. Together that is 1994.',
    wrong: [
      [2216, 'This adds the value of every letter. But C, X and I each stand before a larger letter here, so they are subtracted.'],
      [2105, 'This starts from the full sum 2216 and takes C, X and I away once. That only removes them. To subtract them, take each one away twice.'],
    ],
  },
  ideas: [
    {
      name: 'Add every letter', cx: ['O(n)', 'O(1)'],
      say: 'Give each letter its value and add them all.',
      code: ['function romanToInt(s) {', '  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };', '  let total = 0;', '  for (const c of s) total += val[c];', '  return total;', '}'],
      fails: { d: { s: 'IX' }, why: 'IX is 10 minus 1. The code adds the 1. The values are right, but one sign is wrong.' },
      learn: 'Every letter counts with its own value. Only the sign must be decided.',
    },
    {
      name: 'Write the pairs out', cx: ['O(n)', 'O(n)'],
      say: 'Remove the special pairs first. Write IV as IIII, IX as VIIII, and so on. Then adding is right.',
      code: ['function romanToInt(s) {', '  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };', "  const long = s.replace('IV', 'IIII').replace('IX', 'VIIII')", "    .replace('XL', 'XXXX').replace('XC', 'LXXXX')", "    .replace('CD', 'CCCC').replace('CM', 'DCCCC');", '  let total = 0;', '  for (const c of long) total += val[c];', '  return total;', '}'],
      extra: 'It is right. But it builds a longer copy of the text, and it needs six rules that are easy to mistype.',
      learn: 'All six pairs have one shape: a smaller letter right before a larger one.',
    },
  ],
  best: { name: 'Look one letter ahead', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'This is LXXVI, with one bar for the value of each letter. The bars never go up from left to right. So there is no pair to subtract, and we add everything: 76.', panels: [steps('LXXVI = 50, 10, 10, 5, 1', 'LXXVI')] },
    { ask: { q: 'Now the numeral is LXXIX. Which letter is subtracted?', right: 'The I', wrong: ['The last X', 'The first X'], show: [row('a new numeral', 'LXXIX')] },
      note: 'The bars go up in one place only: at IX. There the I counts −1, and the X still counts +10. Together they give 9.', panels: [steps('LXXIX = 50, 10, 10, 1, 10', 'LXXIX', { 3: 'bad', 4: 'hit' })] },
    { ask: { q: 'You stand on the I. Which other letter tells you its sign?', right: 'The one after it', wrong: ['The one before it', 'The first letter of the numeral'] },
      note: 'In both numerals the letters before the I are the same: LXX. Still, the I has a different sign. Only the letter after it is different, so that is where we must look.', panels: [signs('LXXI: nothing comes after the I', 'LXXI', ['?', '?', '?', '+'], [3]), signs('LXXIX: a larger letter comes after the I', 'LXXIX', ['?', '?', '?', '−', '?'], [3])] },
    { ask: { q: 'The first X stands before another X. Both are 10. Which sign does the first X get?', right: 'Plus', wrong: ['Minus', 'It depends on the letter before'] },
      note: 'XX is 20, so equal letters are added. Only a strictly smaller letter gets a minus. The last X has no letter after it. We use 0 as its next value, and the same rule gives plus.', panels: [signs('all signs of LXXIX', 'LXXIX', ['+', '+', '+', '−', '+'], [1, 4])] },
    { note: 'Now each letter goes into the total on its own turn. The total goes to 69 and then to 79. We never had to treat IX as one piece.', panels: [signs('one sign per letter', 'LXXIX', ['+', '+', '+', '−', '+']), L('the total after each letter', [50, 60, 70, 69, 79])] },
  ],
  parts: [
    { name: 'Values', lines: [2, 3], what: 'Store the value of each letter and start the total at 0.', why: 'Seven letters are enough. The pairs need no entry of their own.' },
    { name: 'Look ahead', lines: [4, 5], what: 'For each letter, read its value and the value of the letter after it.', why: 'After the last letter there is nothing. The 0 makes sure that the last letter is added.' },
    { name: 'Choose the sign', lines: [6, 7], what: 'Subtract the letter if the next one is larger. Else add it.', why: 'Only the current letter is counted here. The larger one is added when the loop reaches it.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the total.', why: 'Every letter was counted exactly once, with the right sign.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which two values do we compare?', wrong: ['const cur = val[s[i]], next = val[s[i - 1]] || 0;', 'const cur = val[s[i]], next = s[i + 1];'], why: ['This reads the letter before. For VI it finds 5 before 1 and wrongly subtracts the 1.', 'This is the letter itself, not its value. A number is never smaller than a letter in JavaScript, so nothing is subtracted.'] },
      { line: 6, q: 'When do we subtract, and what?', wrong: ['if (cur <= next) total -= cur;', 'if (cur < next) total += next - cur;'], why: ['Equal letters are added. With this line, II gives 0.', 'This adds the whole pair. But the loop visits the larger letter next and adds it a second time.'] },
    ],
  },
  say: [
    'Every letter counts with its own value. I only have to decide between plus and minus.',
    'Values normally go down from left to right. A letter smaller than the next one is the start of a subtracting pair.',
    'So I look one letter ahead. If the next value is larger, I subtract the current one, else I add it.',
    'After the last letter I use 0, so that letter is always added.',
    'Each letter is read once, so it takes O(n) time. The table has seven entries, so it takes O(1) space.',
  ],
});

// 28: needle written under haystack at one start. n: how many letters match there; what comes after a wrong letter was not read.
const under = (label, hay, needle, start, n, o = {}) => {
  const m = needle.length, fail = n < m ? start + n : -1;
  const c = i => (i === fail ? 'bad' : i >= start && i < start + n ? 'hit' : '');
  return G(label, [[...hay].map((v, i) => ({ v, c: c(i) || (o.old && i <= o.old ? 'pre' : '') })), [...hay].map((_, i) => (i >= start && i < start + m ? { v: needle[i - start], c: c(i) || 'out' } : { v: '', c: 'none' }))], { rh: ['haystack', 'needle'], ch: [...hay].map((_, i) => i) });
};

DSA.lesson(28, {
  hand: {
    ask: 'At which index does needle first appear in haystack?',
    why: 'The indexes 4 to 8 hold i, s, s, i, p. No earlier start gives all five letters.',
    wrong: [
      [1, 'From index 1 the first four letters fit: i, s, s, i. The fifth is s, but needle wants p.'],
      [8, 'This is the index where the piece ends. The task asks where it begins.'],
      [-1, 'The try from index 1 fails at index 5. But another match had already begun at index 4.'],
    ],
  },
  ideas: [
    {
      name: 'Never go back', cx: ['O(n)', 'O(1)'],
      say: 'Walk over haystack once and count the letters that fit. After a wrong letter, set the count to 0 and walk on.',
      code: ['function strStr(hay, needle) {', '  let j = 0;', '  for (let i = 0; i < hay.length; i++) {', '    if (hay[i] === needle[j]) j++;', '    else j = 0;', '    if (j === needle.length) return i - needle.length + 1;', '  }', '  return -1;', '}'],
      fails: { d: { hay: 'mississippi', needle: 'issip' }, why: 'The count reaches 4 and fails at index 5. The walk goes on from index 6. But the real match began at index 4, inside the letters it had just used.' },
      learn: 'A match can begin inside a failed try. So every index must get its own try.',
    },
    {
      name: 'Cut out a piece', cx: ['O(n × m)', 'O(m)'],
      say: 'At every index, cut out a piece as long as needle and compare the two texts.',
      code: ['function strStr(hay, needle) {', '  const m = needle.length;', '  for (let i = 0; i + m <= hay.length; i++) {', '    const piece = hay.slice(i, i + m);', '    if (piece === needle) return i;', '  }', '  return -1;', '}'],
      extra: 'It is right. But slice can copy m letters at every index, even when the very first letter is wrong.',
      learn: 'We can compare in place, letter by letter, and stop at the first wrong one.',
    },
  ],
  best: { name: 'Compare in place', cx: ['O(n × m)', 'O(1)'] },
  see: () => {
    const h = 'mississippi', n = 'issip';
    return [
      { note: 'We put needle under haystack at index 1. Four letters fit. At index 5 haystack has s, but needle wants p. This start is out.', panels: [under('start 1', h, n, 1, 4)] },
      { ask: { q: 'Start 1 failed at index 5. Which start do we try next?', right: 'Start 2', wrong: ['Start 5, where it failed', 'Start 6, after the wrong letter'] },
        note: 'The failed try only proves that start 1 is wrong. A match may still begin at 2, 3, 4 or 5. So we move needle by one place and begin with its first letter again. Start 2 fails at once.', panels: [under('start 2', h, n, 2, 0, { old: 5 })] },
      { note: 'Start 3 fails at once too. Start 4 fits completely. The letters at 4 and 5 were read before, in the try from start 1. Reading them again is what saves this match.', panels: [under('start 4', h, n, 4, 5, { old: 5 })] },
      { ask: { q: 'haystack has 11 letters and needle has 5. Suppose no start fits. Which is the last start worth a try?', right: 'Start 6', wrong: ['Start 5', 'Start 10'] },
        note: 'From start 6, needle covers the indexes 6 to 10. That is just enough: 6 + 5 = 11. From start 7 one letter would be missing. So the rule is start + needle length ≤ haystack length.', panels: [under('start 6, the last place where needle has room', h, n, 6, 0)] },
      { ask: { q: 'Now a bad case. How many letters does the try from start 0 compare?', right: '4', wrong: ['1', '8'], show: [row('haystack', 'aaaaaaab'), row('needle', 'aaab')] },
        note: 'Three letters fit and only the fourth is wrong. Starts 1, 2 and 3 go the same way. With lengths n and m, this is the O(n × m) worst case. In normal text most tries end at the first letter.', panels: [under('start 0', 'aaaaaaab', 'aaab', 0, 3)] },
    ];
  },
  parts: [
    { name: 'Try each start', lines: [2, 2], what: 'Let i go over every index where needle still has room.', why: 'Going from left to right makes the first match the smallest index.' },
    { name: 'Match letters', lines: [3, 4], what: 'Count in j how many letters fit from this start. Stop at the first wrong one.', why: 'j begins at 0 for each start, because an old count belongs to another start.' },
    { name: 'Full match?', lines: [5, 5], what: 'If j reached the length of needle, return the start i.', why: 'The loop stops for two reasons: a wrong letter or the end of needle. This line tells them apart.' },
    { name: 'No match', lines: [7, 7], what: 'Return −1 when every start has failed.', why: 'If needle is longer than haystack, the loop never runs and we come here directly.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which starts do we try?', wrong: ['for (let i = 0; i + needle.length < hay.length; i++) {', 'for (let i = 0; i < needle.length; i++) {'], why: ['The last possible start is left out. A match at the very end of haystack is missed.', 'i is a place in haystack. The length of needle alone does not say how many starts there are.'] },
      { line: 4, q: 'How do we count the letters that fit?', wrong: ['while (j < needle.length && hay[j] === needle[j]) j++;', 'while (hay[i + j] === needle[j]) j++;'], why: ['This always compares from the beginning of haystack. The start i is not used.', 'At the end of both texts, both sides are undefined. They are equal, so the loop never stops.'] },
      { line: 5, q: 'When is this start the answer?', wrong: ['if (j > 0) return i;', 'if (j === needle.length) return i + j;'], why: ['One letter that fits is not enough. All letters of needle must fit.', 'i + j is the place after the match. The task asks for its beginning.'] },
    ],
  },
  say: [
    'I try every start in haystack from left to right, so the first full match is the smallest index.',
    'At each start I compare letter by letter and stop at the first wrong one.',
    'After a failed try I move the start by one only, because a match can begin inside the letters I just read.',
    'I stop when needle has no room left. The worst case is O(n × m) time, with O(1) space.',
    'If you need O(n + m), the KMP algorithm avoids reading letters of haystack again.',
  ],
});

DSA.lesson(58, {
  hand: {
    ask: 'How many letters does the last word have?',
    why: 'The last word is "moon", so the answer is 4. The two spaces behind it are not part of any word.',
    wrong: [
      [0, 'This starts at the last character, finds a space and stops. The spaces at the end must be skipped first.'],
      [6, 'This counts the two spaces at the end as well. Only letters count.'],
    ],
  },
  ideas: [
    {
      name: 'Split at spaces', cx: ['O(n)', 'O(n)'],
      say: 'Split the text at every space and return the length of the last piece.',
      code: ['function lengthOfLastWord(s) {', "  const words = s.split(' ');", '  return words[words.length - 1].length;', '}'],
      fails: { d: { s: 'the moon  ' }, why: 'After each space at the end, split adds an empty piece. The last piece is empty, so its length is 0.' },
      learn: 'The text may end with spaces. Remove or skip them before looking for the word.',
    },
    {
      name: 'Trim, then split', cx: ['O(n)', 'O(n)'],
      say: 'Cut off the spaces at both ends first. Now the last piece is always a real word.',
      code: ['function lengthOfLastWord(s) {', "  const words = s.trim().split(' ');", '  return words[words.length - 1].length;', '}'],
      extra: 'It is right and short. But it builds an array of all words, and we need only the length of one.',
      learn: 'Only the end of the text matters. So begin at the end and stop after one word.',
    },
  ],
  best: { name: 'Read from the right', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const s = 'the moon  ', out = span(8, 9, 'out'), word = span(4, 7, 'hit');
    return [
      { note: 'We take a shorter text and put i on the last character. It is a space.', panels: [row('i begins at the right end', s, { 9: 'on' }, { i: 9 })] },
      { ask: { q: 'i stands on a space. What does this space tell us?', right: 'We have not reached the last word yet', wrong: ['The last word has just ended, so we can stop', 'The text has no last word'] },
        note: 'We have seen no letter yet, so this space is not the end of our count. We skip spaces until i stands on a letter. That is the last letter of the last word.', panels: [row('the spaces at the end are skipped', s, { ...out, 7: 'on' }, { i: 7 })] },
      { note: 'Now we count each letter and move left. At index 3 we meet a space again. This time it means something else: we already have letters, so the word is complete. The count is 4.', panels: [row('4 letters counted', s, { ...out, ...word, 3: 'on' }, { i: 3 })] },
      { ask: { q: 'The word "the" is still on the left. What do we do with it?', right: 'Nothing, we are done', wrong: ['Count it to compare the lengths', 'Skip over it to reach index 0'] },
        note: 'Nothing on the left can change the last word. We never read those letters. The split idea built a piece for each of them.', panels: [row('the left part is never read', s, { ...out, ...word, ...span(0, 2, 'out') })] },
      { ask: { q: 'Now the whole text is one word. What must stop the count?', right: 'A check that i is still 0 or more', wrong: ['The test for a space, as before', 'The first loop, which skips spaces'], show: [row('only one word', 'moon', {}, { i: 3 })] },
        note: 'After the m, i becomes −1 and no space ever comes. So the count needs two stops: a space, or the beginning of the text.', panels: [row('all 4 letters counted, i is −1', 'moon', span(0, 3, 'hit'))] },
    ];
  },
  parts: [
    { name: 'Skip the spaces', lines: [2, 3], what: 'Start at the last character and move left while it is a space.', why: 'There is at least one word, so this loop always stops on a letter.' },
    { name: 'Count the word', lines: [4, 5], what: 'Count letters while moving left. Stop at a space or before index 0.', why: 'The word may be the first thing in the text, with no space in front of it.' },
    { name: 'Answer', lines: [6, 6], what: 'Return the count.', why: 'The first word met from the right is the last word of the text.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What must happen before we count?', wrong: ["if (s[i] === ' ') i--;", "while (s[i] !== ' ') i--;"], why: ['This skips only one space. With two spaces at the end, the count starts on a space and stays 0.', 'This walks over the letters that we want to count, and it does not skip spaces.'] },
      { line: 5, q: 'How long do we count?', wrong: ["while (s[i] !== ' ') { len++; i--; }", 'while (i >= 0) { len++; i--; }'], why: ['If the word begins at index 0, no space comes. s[−1] is undefined, which is not a space, so the loop never stops.', 'This counts everything up to the beginning of the text, with the other words and the spaces.'] },
    ],
  },
  say: [
    'I only need the last word, so I read from the right end.',
    'If I have seen no letter yet, a space means "go on". After the first letter, a space means "finished". So I use two loops.',
    'The first loop skips the spaces at the end. The second one counts letters until a space or the start of the text.',
    'It is O(n) time in the worst case and O(1) space. Splitting works too, but it stores every word.',
  ],
});

DSA.lesson(151, {
  hand: {
    preset: 1,
    ask: 'Put the words in the opposite order. Which text is right?',
    why: 'The words are hello and world. World comes first now, with exactly one space between the two words and none at the ends.',
    wrong: [
      [' world  hello  ', 'The order is right, but the extra spaces are still there. The result has none at the ends and only one between words.'],
      ['hello world', 'Only the spaces were cleaned. The words are still in the old order.'],
      ['dlrow olleh', 'Here the letters are turned around too. The letters inside a word must keep their order.'],
    ],
  },
  ideas: [
    {
      name: 'Split and reverse', cx: ['O(n)', 'O(n)'],
      say: 'Split the text at spaces, reverse the list and join it with spaces.',
      code: ['function reverseWords(s) {', "  return s.split(' ').reverse().join(' ');", '}'],
      fails: { d: { s: '  hello  world ' }, why: 'Two spaces side by side give an empty piece between them. The empty pieces stay in the list, so join brings all the extra spaces back.' },
      learn: 'Collect words, not pieces. Any number of spaces is just one gap.',
    },
    {
      name: 'Put words in front', cx: ['O(n²)', 'O(n)'],
      say: 'Read letters from the left and build one word at a time. When a word ends, put it in front of the answer.',
      code: ['function reverseWords(s) {', "  let ans = '', word = '';", "  for (const c of s + ' ') {", "    if (c !== ' ') word += c;", '    else if (word) {', "      ans = word + (ans ? ' ' + ans : '');", "      word = '';", '    }', '  }', '  return ans;', '}'],
      slow: { steps: n => n * n / 4, why: 'Adding in front makes a new text. In most languages the whole old answer is copied for each word. With many short words that is about n² / 4 steps.' },
      learn: 'The answer begins with the last word. So read the last word first.',
    },
  ],
  best: { name: 'Read from the right', cx: ['O(n)', 'O(n)'], steps: n => n }, sizes: { of: 'characters', n: [10, 1000, 10000] },
  see: () => {
    const s = ' hi  sky ', sky = span(5, 7, 'sel'), old = span(3, 8, 'out');
    return [
      { note: 'We take a shorter text with the same problems. i begins at the right end, on a space. A space is never part of a word, so i moves on.', panels: [row('i looks for a word', s, { 8: 'on' }, { i: 8 }), L('words found', [])] },
      { ask: { q: 'i moves to index 7 and meets the y. What do we know about this word now?', right: 'Where it ends', wrong: ['Where it begins', 'How long it is'] },
        note: 'We meet a word at its end. We need its beginning too, so a second pointer j walks left until it stands on a space. i stays and remembers the end.', panels: [row('i keeps the end, j finds the beginning', s, { ...sky, 8: 'out', 4: 'on' }, { i: 7, j: 4 }), L('words found', [])] },
      { ask: { q: 'i is 7 and j is 4. Which indexes belong to the word?', right: '5 to 7', wrong: ['4 to 7', '5 to 8'] },
        note: 'j stands on the space, so the word begins one place after it. We cut out 5 to 7 in one piece. That is why the letters keep their order, although we walk from the right.', panels: [row('cut out j + 1 to i', s, { ...span(5, 7, 'hit'), 8: 'out' }, { i: 7, j: 4 }), L('words found', ['sky'])] },
      { ask: { q: 'i goes on from index 4. There are two spaces. What do they add to the list?', right: 'Nothing', wrong: ['One empty word', 'One space for the answer'] },
        note: 'The skip loop passes both spaces, and i stops on the end of the next word. One, two or ten spaces make no difference. The empty pieces of split never appear.', panels: [row('both spaces are skipped', s, { ...old, 2: 'on' }, { i: 2 }), L('words found', ['sky'])] },
      { ask: { q: 'We collect "hi", and i stands on the space at index 0. Suppose we skip it and then look for a word without any check. What happens?', right: 'An empty word goes into the list', wrong: ['The word "hi" is collected again', 'The loop never ends'] },
        note: 'The skip moves i to −1, so i and j are equal and the piece between them is empty. We leave the loop before that. The list already has the order of the answer, so join gives "sky hi".', panels: [row('the whole text is read', s, span(0, 8, 'out')), L('words found', ['sky', 'hi'])] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Make an empty list and put i on the last character.', why: 'The last word must be the first one in the list.' },
    { name: 'Skip the gap', lines: [4, 6], what: 'Move i over all spaces. Leave the loop if the text is finished.', why: 'Spaces at the start of the text end here. No word comes after them.' },
    { name: 'Find the beginning', lines: [7, 8], what: 'Start j at i and move it left to the space before the word.', why: 'i must stay where it is, because it marks the end of the word.' },
    { name: 'Take the word', lines: [9, 10], what: 'Cut out the word, then let i go on from j.', why: 'slice leaves out its second index, so i + 1 is needed to keep the last letter.' },
    { name: 'Join', lines: [12, 12], what: 'Join the words with one space.', why: 'join puts spaces only between words, never at the ends.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we pass a gap between words?', wrong: ["if (s[i] === ' ') i--;"], why: ['This passes only one space. When two stand side by side, an empty word goes into the list.'] },
      { line: 9, q: 'Which piece is the word?', wrong: ['out.push(s.slice(j, i + 1));', 'out.push(s.slice(j + 1, i));'], why: ['j stands on the space before the word, so this piece begins with a space.', 'slice leaves out its second index, so the last letter is lost.'] },
      { line: 10, q: 'Where does i go on?', wrong: ['i--;'], why: ['i is still inside the word that we just took. The same word is collected again, one letter shorter.'] },
      { line: 12, q: 'How does the list become the answer?', wrong: ["return out.reverse().join(' ');", "return out.join('');"], why: ['The list is already in the right order. Reversing it brings back the order of the input.', 'There is no space between the words now.'] },
    ],
  },
  say: [
    'The answer begins with the last word, so I read the text from the right.',
    'I skip all spaces first. Then i is on the end of a word, and j walks left to find its beginning.',
    'I cut the word out in one piece, so its letters keep their order. Then i goes on from j.',
    'Skipping spaces before each word removes the extra ones, and join adds exactly one between two words.',
    'Both pointers only move left, so it takes O(n) time. The words and the answer take O(n) space.',
  ],
});

// 448: the array with its marks. A negative cell means "the number of this place was seen".
const marks = (label, a, cls = {}, ptrs = {}) => G(label, [a.map((_, i) => ({ v: i + 1, c: 'none' })), a.map((v, i) => ({ v: String(v).replace('-', '−'), c: cls[i] || (v < 0 ? 'sel' : '') })), a.map((v, i) => ({ v: ptrs[i] || '', c: 'none' }))], { rh: ['number', 'nums', ''], ch: a.map((_, i) => 'index ' + i) });

DSA.lesson(448, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'There are 8 values, so we look for the numbers 1 to 8. Which of them are missing?',
    why: 'Go through the numbers 1 to 8 and look for each one. 1, 2, 4, 5, 6 and 7 are there. 3 and 8 are not.',
    wrong: [
      [[4, 6], 'These two appear twice. The task asks for the numbers that do not appear at all.'],
      [[2, 7], 'These are indexes. Index 2 belongs to the number 3 and index 7 to the number 8, because the numbers begin at 1.'],
    ],
  },
  ideas: [
    {
      name: 'Search each number', cx: ['O(n²)', 'O(1)'],
      say: 'Take the numbers from 1 to n. For each one, search the whole array.',
      code: ['function findDisappearedNumbers(a) {', '  const out = [];', '  for (let v = 1; v <= a.length; v++)', '    if (!a.includes(v)) out.push(v);', '  return out;', '}'],
      slow: { steps: n => n * n, why: 'includes walks over the array again for every number. A missing number always costs a full walk.' },
      learn: 'For each number we need only one yes or no: was it seen?',
    },
    {
      name: 'Remember in a Set', cx: ['O(n)', 'O(n)'],
      say: 'Put all values into a Set in one walk. Then ask the Set for each number from 1 to n.',
      code: ['function findDisappearedNumbers(a) {', '  const seen = new Set(a), out = [];', '  for (let v = 1; v <= a.length; v++)', '    if (!seen.has(v)) out.push(v);', '  return out;', '}'],
      extra: 'It is right and fast. But the Set can hold up to n numbers, and the task asks for no extra memory.',
      learn: 'We need n marks for the numbers 1 to n, and the array has exactly n places.',
    },
  ],
  best: { name: 'Marks in the signs', cx: ['O(n)', 'O(1)'], steps: n => 2 * n }, sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Four values, so the numbers are 1 to 4. We give each number its own place: number 1 gets index 0, number 2 gets index 1, and so on. The mark for a number will go into its place.', panels: [marks('each place belongs to one number', [2, 4, 2, 1])] },
    { ask: { q: 'The first value is 2, so we mark index 1. That cell holds a 4 which we have not read yet. What goes wrong if we write 0 there?', right: 'We lose the 4', wrong: ['Nothing, the 4 will come again later', 'The 0 looks like a value of the input'] },
      note: 'One cell must now hold two facts: its own value and the mark. All values are positive, so the sign is free. −4 says: a 4 stands here, and the number 2 was seen.', panels: [marks('read 2, mark index 1', [2, -4, 2, 1], { 0: 'on', 1: 'hit' }, { 0: 'read', 1: 'mark' })] },
    { ask: { q: 'Next we read index 1 and find −4. Which index do we mark?', right: 'Index 3', wrong: ['None, this cell is marked already', 'Index 1 again'] },
      note: 'The minus belongs to the number 2, not to the value in the cell. Without the sign the value is 4, and the number 4 owns index 3. So the 1 there becomes −1.', panels: [marks('read 4, mark index 3', [2, -4, 2, -1], { 1: 'on', 3: 'hit' }, { 1: 'read', 3: 'mark' })] },
    { ask: { q: 'Now comes the second 2. Its cell at index 1 is already −4. What do we do?', right: 'Leave it', wrong: ['Turn it back to 4', 'Change it to −2'] },
      note: 'Seen twice is still seen. If we turned the sign again, the mark would be gone and 2 would look missing. So we only change a positive cell.', panels: [marks('read 2 again, change nothing', [2, -4, 2, -1], { 2: 'on' }, { 2: 'read', 1: 'marked' })] },
    { note: 'The last cell shows −1, so its value is 1. The number 1 owns index 0. The 2 there becomes −2. Now every value has been read.', panels: [marks('read 1, mark index 0', [-2, -4, 2, -1], { 3: 'on', 0: 'hit' }, { 3: 'read', 0: 'mark' })] },
    { ask: { q: 'One cell is still positive: the 2 at index 2. Which number is missing?', right: '3', wrong: ['2', 'None'] },
      note: 'Nobody marked index 2, so its number, 3, was never seen. The 2 inside is only the old value of the cell. The answer is always index + 1.', panels: [marks('index 2 has no mark', [-2, -4, 2, -1], { 2: 'bad' }, { 2: 'missing' })] },
  ],
  parts: [
    { name: 'Find the place', lines: [2, 3], what: 'Read a value without its sign and take away 1 to get its index.', why: 'An earlier step may have marked this cell. Then x is negative, but its size is still the value.' },
    { name: 'Mark it', lines: [4, 4], what: 'Make the cell at that index negative, if it is still positive.', why: 'A repeated value must not remove the mark that is already there.' },
    { name: 'Collect', lines: [6, 7], what: 'Walk over the array again and collect index + 1 for each positive cell.', why: 'This needs its own walk. Before the first one ends, a mark may still come.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the list.', why: 'We walked from left to right, so the numbers are already sorted.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which index belongs to the value x?', wrong: ['const i = x - 1;', 'const i = Math.abs(x);'], why: ['x may be negative because its cell is marked. Then this index is outside the array, and the mark is lost.', 'Numbers begin at 1 and indexes at 0. This marks the place of the next number.'] },
      { line: 4, q: 'How do we mark the cell?', wrong: ['a[i] = -a[i];', 'a[i] = 0;'], why: ['A value that appears twice turns the sign twice. The mark is gone and the number looks missing.', 'The value in that cell may not have been read yet. With 0 it is lost.'] },
      { line: 7, q: 'What do we collect at the end?', wrong: ['for (let i = 0; i < a.length; i++) if (a[i] > 0) out.push(a[i]);', 'for (let i = 0; i < a.length; i++) if (a[i] < 0) out.push(i + 1);'], why: ['a[i] is an old value that stands here by chance. The missing number is the one that owns this place.', 'Negative means seen. These are the numbers that do appear.'] },
    ],
  },
  say: [
    'I need one yes or no for each number from 1 to n. A Set does it, but it takes O(n) space.',
    'The array has n places, so number v can own index v − 1. All values are positive, so the sign is free to be the mark.',
    'For each value I take its size without the sign, go to its index, and make that cell negative if it is not yet.',
    'In a second walk, each cell that is still positive gives a missing number: its index plus 1.',
    'Two walks are O(n) time, and the marks need no extra space. The input is changed, so I would say that aloud.',
  ],
});
})();
