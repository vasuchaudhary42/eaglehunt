// Full lessons for js/problems/tp-4.js: two pointers that walk in the same direction, or from the back.
(() => {
// at({ 3: 'on' }): colours cells by place. pt(['i', 2, 'p1'], ...): pointers under a row; one that left the row is not drawn.
const at = map => i => map[i] || '';
const pt = (...list) => list.filter(p => p[1] >= 0).map(([n, i, c]) => ({ n, i, c }));

// 88: both arrays. '' is a free place. done: from this place on, nums1 is final. used: nums2 from this place on is written.
const two = (a, i, w, done, j, now = -1) => [
  A('nums1 (an empty cell is a free place)', a, { cls: x => (x === now ? 'on' : x >= done ? 'hit' : a[x] === '' ? 'out' : ''), ptrs: pt(['i', i, 'p1'], ['w', w, 'p3']) }),
  A('nums2 (grey = already written)', [2, 5, 9], { cls: x => (x > j ? 'pre' : ''), ptrs: pt(['j', j, 'p2']) }),
];

DSA.lesson(88, {
  hand: {
    ask: 'nums1 has 4 real values and 3 free places. nums2 has 3 values. What stands in nums1 at the end?',
    why: 'The real values are 1, 3, 5, 8 and 2, 5, 9. In order they fill all 7 places: 1, 2, 3, 5, 5, 8, 9.',
    wrong: [
      [[1, 3, 5, 8, 2, 5, 9], 'Here nums2 is only copied into the free places. The result must be sorted as a whole.'],
      [[0, 0, 0, 1, 2, 3, 5, 5, 8, 9], 'The three 0s are not values. They only keep room for nums2.'],
      [[1, 2, 3, 5, 8, 9], 'One 5 is lost. Equal values all stay in the result.'],
    ],
  },
  ideas: [
    {
      name: 'Merge from the front', cx: ['O(m + n)', 'O(1)'],
      say: 'Compare the first value of each array. Write the smaller one at the front of nums1 and go on.',
      code: ['function merge(nums1, m, nums2, n) {', '  let i = 0, j = 0, w = 0;', '  while (i < m && j < n) {', '    if (nums1[i] <= nums2[j]) nums1[w++] = nums1[i++];', '    else nums1[w++] = nums2[j++];', '  }', '  while (j < n) nums1[w++] = nums2[j++];', '  return nums1;', '}'],
      fails: { d: { nums1: [1, 3, 5, 8, 0, 0, 0], m: 4, nums2: [2, 5, 9], n: 3 }, why: 'The 1 stays. Then 2 is smaller than 3, so 2 is written over the 3. Nobody has moved the 3 yet, so it is lost. From here on the code reads its own 2 again and again.' },
      learn: 'Write only into a place whose value is no longer needed.',
    },
    {
      name: 'Copy nums1 first', cx: ['O(m + n)', 'O(m)'],
      say: 'Save the real values of nums1 in a new array. Now every place of nums1 may be written, and the same merge works.',
      code: ['function merge(nums1, m, nums2, n) {', '  const a = nums1.slice(0, m);', '  let i = 0, j = 0, w = 0;', '  while (i < m || j < n) {', '    if (j === n || (i < m && a[i] <= nums2[j])) nums1[w++] = a[i++];', '    else nums1[w++] = nums2[j++];', '  }', '  return nums1;', '}'],
      extra: 'It is right and fast. But it asks for m new places, while nums1 already has n free places that we do not use.',
      learn: 'We do not need more room. The free room is there, but it is at the back.',
    },
  ],
  best: { name: 'Merge from the back', cx: ['O(m + n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'We may only write into a free place, and a written value should never move again. What do we write first?', right: 'The largest value, into the last place', wrong: ['The smallest value, into the first place', 'The first value of nums2, into the first free place'], show: two([1, 3, 5, 8, '', '', ''], 3, 6, 7, 2) },
      note: 'Both arrays are sorted, so the largest value of all is 8 or 9, at one of the two ends. It is 9. Its final place is the last one, and that place is free.', panels: two([1, 3, 5, 8, '', '', 9], 3, 5, 6, 1, 6) },
    { ask: { q: 'Two places are free, and two values of nums2 still wait. Now 8 is larger than 5, so 8 moves to the back. How many places are free after that?', right: 'Still two', wrong: ['Only one', 'Three'] },
      note: 'The 8 fills place 5 but leaves place 3. So there are still two free places, for the two waiting values 2 and 5.', panels: two([1, 3, 5, '', '', 8, 9], 2, 4, 5, 1, 5) },
    { note: 'Now 5 meets 5. Either one may go first. We take the one from nums2. One free place is filled, and one value less is waiting: one place for one value.', panels: two([1, 3, 5, '', 5, 8, 9], 2, 3, 4, 0, 4) },
    { ask: { q: 'Think about any input. Can w ever stand on a value of nums1 that has not moved yet?', right: 'Not while a value of nums2 waits', wrong: ['Yes, when nums1 has the larger values', 'Yes, when m is much bigger than n'] },
      note: 'The free places are always as many as the waiting values of nums2. A value waits, so a place is free. Here 5 and 3 both move one place to the right, and the free place moves to the left.', panels: two([1, '', 3, 5, 5, 8, 9], 0, 1, 2, 0) },
    { ask: { q: 'The 2 goes into the free place, and nums2 is empty. The 1 in nums1 was never moved. What is left to do?', right: 'Nothing', wrong: ['Compare the 1 with the 2', 'Run a second loop for the rest of nums1'] },
      note: 'No value waits, so no place is free. The rest of nums1 is sorted and already stands at the front. That is why the loop only asks if nums2 has values left.', panels: two([1, 2, 3, 5, 5, 8, 9], 0, 0, 1, -1, 1) },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Put i and j on the last real value of each array, and w on the last place.', why: 'The largest values stand at the ends, and the free room is there too.' },
    { name: 'How long', lines: [3, 3], what: 'Go on while nums2 has a value left.', why: 'What remains in nums1 after that is already in its place.' },
    { name: 'Take from nums1', lines: [4, 4], what: 'If nums1 has a value left and it is larger, move it to the back.', why: 'When nums1 has no value left, i is −1. Then there is nothing to compare.' },
    { name: 'Take from nums2', lines: [5, 5], what: 'In every other case, write the value of nums2.', why: 'This covers three cases: it is larger, both are equal, or nums1 is used up.' },
    { name: 'Return', lines: [7, 7], what: 'Give back nums1.', why: 'The result was built inside it. This page returns it only to show it.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where do the three pointers start?', wrong: ['let i = nums1.length - 1, j = n - 1, w = m + n - 1;', 'let i = m, j = n, w = m + n;'], why: ['The end of nums1 is a free place. Its 0 is not a value. The last real value stands at m − 1.', 'Places are counted from 0. So each pointer starts one place behind the last one.'] },
      { line: 3, q: 'How long does the merge run?', wrong: ['while (i >= 0 && j >= 0) {', 'while (w >= 0) {'], why: ['If nums1 is used up first, the rest of nums2 is never written.', 'When nums2 is empty, the code still writes from it, and there is no value to read.'] },
      { line: 4, q: 'When does a value of nums1 move to the back?', wrong: ['if (i >= 0 && nums1[i] < nums2[j]) nums1[w--] = nums1[i--];'], why: ['We fill from the back, so the larger value must go first.'] },
    ],
  },
  say: [
    'If I merge from the front, I write over values of nums1 that I have not read yet.',
    'The free places are at the back, so I start there and write the largest value first.',
    'There is always one free place for each value of nums2 that still waits. So I never lose a value.',
    'I stop when nums2 is empty, because the rest of nums1 is already in place. That is O(m + n) time and O(1) extra space.',
  ],
});

// 392: the two strings with their pointers.
const st = (s, t, i, j, sc, tc) => [A('s', [...s], { cls: at(sc), ptrs: i < s.length ? pt(['i', i, 'p1']) : [] }), A('t', [...t], { cls: at(tc), ptrs: j < t.length ? pt(['j', j, 'p2']) : [] })];

DSA.lesson(392, {
  hand: {
    ask: 'Is "ace" a subsequence of "abcde"? What does the function return?',
    why: 'Delete b and d from "abcde". The letters a, c, e are left, in this order. So the answer is true.',
    wrong: [
      [false, 'You may have looked for "ace" in one piece. The letters do not have to be neighbours in t.'],
    ],
  },
  ideas: [
    {
      name: 'Is each letter there?', cx: ['O(m × n)', 'O(1)'],
      say: 'Take each of the m letters of s and look if t, with its n letters, has it. If one letter is missing, the answer is false.',
      code: ['function isSubsequence(s, t) {', '  for (const letter of s) {', '    if (!t.includes(letter)) return false;', '  }', '  return true;', '}'],
      fails: { d: { s: 'acb', t: 'abc' }, why: 'All three letters are in t. But in t the b stands before the c, and s wants it after. Each search starts at the front of t again, so the code never sees the order.' },
      learn: 'After a match, search only to the right of it. But which match do we take when a letter stands there twice?',
    },
  ],
  best: { name: 'Two pointers', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'We look for "abc". The letter a stands in t at places 0 and 2. Which one do we take?', right: 'The one at place 0', wrong: ['The one at place 2, it is nearer to the c', 'We cannot know, so we must try both'], show: [A('s', [...'abc'], { cls: at({ 0: 'on' }) }), A('t', [...'abacbc'], { cls: at({ 0: 'on', 2: 'on' }) })] },
      note: 'Say someone has an answer that uses the a at place 2. Its b and its c stand after place 2, so they also stand after place 0. We can change to the first a, and the answer is still right.', panels: [A('an answer with the later a', [...'abacbc'], { cls: at({ 2: 'r2', 4: 'sel', 5: 'sel' }) }), A('the same answer with the first a', [...'abacbc'], { cls: at({ 0: 'hit', 4: 'sel', 5: 'sel' }) })] },
    { note: 'Here is what each choice leaves for b and c. The early match leaves five letters. The later one leaves only the last three of them. So the early match can never lose anything.', panels: [A('left after the a at place 0', [...'abacbc'], { cls: i => (i === 0 ? 'hit' : 'sel') }), A('left after the a at place 2', [...'abacbc'], { cls: i => (i === 2 ? 'r2' : i > 2 ? 'sel' : 'out') })] },
    { ask: { q: 'We took the first a and the first b. Now i stands on c and j on the second a. They differ. Which pointer moves?', right: 'Only j', wrong: ['Only i', 'Both i and j'], show: st('abc', 'abacbc', 2, 2, { 0: 'hit', 1: 'hit', 2: 'on' }, { 0: 'hit', 1: 'hit', 2: 'on' }) },
      note: 'Only t may lose letters. So we drop this a and move j. The c of s still needs a partner, so i waits.', panels: st('abc', 'abacbc', 2, 3, { 0: 'hit', 1: 'hit', 2: 'on' }, { 0: 'hit', 1: 'hit', 2: 'out', 3: 'on' }) },
    { ask: { q: 'The c matches too. Now s is used up, but t still has the letters b and c. Is the answer known?', right: 'Yes, it is true', wrong: ['No, we must read t to its end', 'Yes, it is false, because letters of t are left'] },
      note: 'The rest of t counts as deleted. Only one thing matters: did i reach the end of s? If t ends first, some letter of s has no partner, and the answer is false.', panels: st('abc', 'abacbc', 3, 4, { 0: 'hit', 1: 'hit', 2: 'hit' }, { 0: 'hit', 1: 'hit', 2: 'out', 3: 'hit', 4: 'out', 5: 'out' }) },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'i is the letter of s we need now. j is the letter of t we look at.', why: 'One number per string is enough. Nothing behind the pointers is read again.' },
    { name: 'How long', lines: [3, 3], what: 'Go on while both strings have letters.', why: 'If s ends, all is found. If t ends, nothing more can be found.' },
    { name: 'Take a match', lines: [4, 4], what: 'If the letters are equal, go to the next letter of s.', why: 'This is the first possible match, and we saw that it is never worse than a later one.' },
    { name: 'Move on in t', lines: [5, 5], what: 'Move j in every round, with or without a match.', why: 'A matched letter is used, and any other letter is dropped. Both are finished.' },
    { name: 'Answer', lines: [7, 7], what: 'Ask if every letter of s found a partner.', why: 'An empty s gives true at once, because i is 0 and the length is 0.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When do we go to the next letter of s?', wrong: ['if (t.includes(s[i])) i++;', 'if (s[i] === t[j]) i++; else i = 0;'], why: ['This looks at the whole of t again, so it forgets the order of the letters.', 'This starts s again at every other letter of t. So it finds s only when it stands in t in one piece.'] },
      { line: 5, q: 'When does j move?', wrong: ['else j++;'], why: ['After a match j stays, so one letter of t can be used twice. Then "aa" is found in "a".'] },
      { line: 7, q: 'When is the answer true?', wrong: ['return j === t.length;', 'return i === s.length && j === t.length;'], why: ['This only says that t was read to its end. It says nothing about the letters of s.', 'The walk may stop before the end of t. The letters left there may all be deleted.'] },
    ],
  },
  say: [
    'I walk through t once and keep a pointer on the letter of s that I need next.',
    'When the letters are equal, I take the match at once. An earlier match leaves more of t for the rest of s.',
    'When they differ, I only move in t, because only t may lose letters.',
    'If the pointer in s reaches the end, the answer is true. That is O(n) time for t of length n, and O(1) space.',
  ],
});

// 1768: the words under each other. One column is one round. now: the round just played, counted from 0.
const zip = (label, a, b, now) => {
  const n = Math.max(a.length, b.length), row = w => Array.from({ length: n }, (_, x) => ({ v: w[x] || '', c: !w[x] ? 'out' : x < now ? 'pre' : x === now ? 'on' : '' }));
  return G(label, [row(a), row(b)], { rh: ['word1', 'word2'], ch: Array.from({ length: n }, (_, x) => 'round ' + (x + 1)) });
};
const answer = t => A('answer so far', [...t], { cls: () => 'hit' });

DSA.lesson(1768, {
  hand: {
    ask: 'Take letters from "abc" and "pqrst" in turn. Which string do you get?',
    why: 'The pairs are a p, b q and c r. Then "abc" is used up, and the rest "st" goes to the end.',
    wrong: [
      ['apbqcr', 'This stops with the shorter word. Every letter of both words must be in the result.'],
      ['paqbrcst', 'This starts with word2. The first letter must come from word1.'],
      ['abcpqrst', 'This puts one word after the other. The words must take turns, letter by letter.'],
    ],
  },
  ideas: [
    {
      name: 'Loop while both have', cx: ['O(m + n)', 'O(m + n)'],
      say: 'Take one letter from each word while both words still have letters.',
      code: ['function mergeAlternately(word1, word2) {', "  let out = '';", '  let i = 0, j = 0;', '  while (i < word1.length && j < word2.length) {', '    out += word1[i++];', '    out += word2[j++];', '  }', '  return out;', '}'],
      fails: { d: { word1: 'abc', word2: 'pqrst' }, why: 'After three rounds word1 is empty, so the loop stops. The letters s and t are never read.' },
      learn: 'The loop must go on while at least one word has a letter left.',
    },
    {
      name: 'Loop while one has', cx: ['O(m + n)', 'O(m + n)'],
      say: 'Change "and" to "or" in the loop. Now it runs until both words are used up.',
      code: ['function mergeAlternately(word1, word2) {', "  let out = '';", '  let i = 0, j = 0;', '  while (i < word1.length || j < word2.length) {', '    out += word1[i++];', '    out += word2[j++];', '  }', '  return out;', '}'],
      fails: { d: { word1: 'abc', word2: 'pqrst' }, why: 'Now s and t are there. But in rounds 4 and 5 the code still takes a letter from word1, which has none. JavaScript reads undefined and adds it as text.' },
      learn: 'That one word has a letter does not mean that both have one. Ask each word before you take.',
    },
  ],
  best: { name: 'Ask each word', cx: ['O(m + n)', 'O(m + n)'] },
  see: () => [
    { note: 'Write the words under each other. Each column is one round, read from top to bottom. i is the place of the next letter in word1, and j is the same for word2. Three rounds are played, so both are 3.', panels: [zip('after round 3: i = 3, j = 3', 'abc', 'pqrst', 2), answer('apbqcr')] },
    { ask: { q: 'word1 has only the places 0, 1 and 2. What are i and j after round 4?', right: 'i = 3 and j = 4', wrong: ['i = 4 and j = 4', 'i = 3 and j = 3'] },
      note: 'word1 is asked first. It has no letter at place 3, so it gives nothing and i stays. Then word2 is asked on its own. It gives its s, and j moves on.', panels: [zip('after round 4: i = 3, j = 4', 'abc', 'pqrst', 3), answer('apbqcrs')] },
    { note: 'Round 5 takes the t. Now i = 3 and j = 5: both words are used up, and only now the loop may end. The same rounds have added the rest "st", so no extra loop is needed.', panels: [zip('after round 5: i = 3, j = 5', 'abc', 'pqrst', 4), answer('apbqcrst')] },
    { ask: { q: 'Now word1 is "abcd" and word2 is "pq", so word1 is the longer one. How many rounds does the same loop run?', right: '4', wrong: ['2', '6'] },
      note: 'A round takes up to two letters, so the longer word sets the number of rounds. In rounds 3 and 4 only word1 gives a letter. It does not matter which word is longer.', panels: [zip('after round 4: i = 4, j = 2', 'abcd', 'pq', 3), answer('apbqcd')] },
    { ask: { q: 'Someone writes "else if" for word2, so it is asked only when word1 has nothing. What do "ab" and "xy" give?', right: 'abxy', wrong: ['axby', 'ab'] },
      note: 'While word1 has letters, word2 never gets its turn. So both words must be asked in every round, with two separate ifs.', panels: [zip('with else: one letter in each round', 'ab', ['', '', 'x', 'y'], 3), answer('abxy')] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'An empty list for the letters, and one pointer for each word.', why: 'The words can have different lengths. With its own pointer, each word stops at its own end.' },
    { name: 'How long', lines: [4, 4], what: 'Go on while one of the words has a letter left.', why: 'With "or", the loop also covers the rest of the longer word.' },
    { name: 'word1 gives', lines: [5, 5], what: 'If word1 has a letter left, add it and move i.', why: 'It stands first because the result starts with word1.' },
    { name: 'word2 gives', lines: [6, 7], what: 'Ask word2 in the same way, in the same round.', why: 'word1 may have given a letter already. That does not change the turn of word2.' },
    { name: 'Answer', lines: [8, 8], what: 'Join the letters into one string.', why: 'In many languages, adding to a string copies the whole string each time. A list with one join at the end does not.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How long does the loop run?', wrong: ['while (i < word1.length && j < word2.length) {', 'while (i < word1.length) {'], why: ['This stops at the end of the shorter word and loses the rest of the longer one.', 'If word2 is longer, its last letters are never read.'] },
      { line: 5, q: 'What does word1 do in one round?', wrong: ['while (i < word1.length) out.push(word1[i++]);'], why: ['This empties word1 in the first round. The words do not take turns any more.'] },
      { line: 6, q: 'What does word2 do in the same round?', wrong: ['else if (j < word2.length) out.push(word2[j++]);', 'if (i < word1.length) out.push(word2[j++]);'], why: ['With else, word2 waits until word1 is empty. The result is one word after the other.', 'This asks the wrong word. When word1 is used up, nobody gives a letter, so j stops and the loop never ends.'] },
    ],
  },
  say: [
    'In each round I take one letter from word1 and then one from word2.',
    'The loop runs while either word has letters, so the end of the longer word is not lost.',
    'Before I take a letter, I ask that word if it has one left. So I never read past the end.',
    'Each letter is added once: O(m + n) time, and O(m + n) space for the answer.',
  ],
});

// 443: the array with the read pointer r (cells before it are read) and the write pointer w (cells before it are the answer).
const rw = (label, s, w, r, on = []) => [A(label, [...s], { cls: i => (on.includes(i) ? 'on' : i < w ? 'hit' : i < r ? 'pre' : ''), ptrs: [...(w < s.length ? pt(['w', w, 'p1']) : []), ...(r < s.length ? pt(['r', r, 'p2']) : [])] })];

DSA.lesson(443, {
  // As the page's own call, but a kept cell with more than one character is shown as the fault it is. Joined, "12" in one cell would look right.
  call: (f, d) => { const c = d.chars.slice(), n = f(c), k = c.slice(0, n), bad = k.find(x => String(x).length > 1); return bad === undefined ? k.join('') : `One cell holds ${bad}, more than one character`; },
  hand: {
    ask: 'Write this array in its short form. What stands in the first k places?',
    why: 'The groups are aa, bbb and c. They become a2, b3 and c, so k is 5.',
    wrong: [
      ['a2b3c1', 'A group of one gets no number. The c stays alone.'],
      ['2a3bc', 'The character comes first, and its number follows.'],
      ['abc', 'This only removes the copies. The size of each longer group must be there too.'],
    ],
  },
  ideas: [
    {
      name: 'Write at each change', cx: ['O(n)', 'O(n)'],
      say: 'Count equal neighbours. When the character changes, add the old one and its count to a new list. Copy the list back at the end.',
      code: ['function compress(chars) {', '  const out = [];', '  let count = 1;', '  for (let r = 1; r < chars.length; r++) {', '    if (chars[r] === chars[r - 1]) { count++; continue; }', '    out.push(chars[r - 1]);', '    if (count > 1) out.push(...String(count));', '    count = 1;', '  }', '  out.forEach((c, i) => { chars[i] = c; });', '  return out.length;', '}'],
      fails: { d: { chars: ['a', 'a', 'b', 'b', 'b', 'c'] }, why: 'A group is written only when a different character comes after it. Nothing comes after the last group, so the c is missing.' },
      learn: 'Read one whole group first, up to a change or the end of the array. Then write it.',
    },
    {
      name: 'Whole groups, new list', cx: ['O(n)', 'O(n)'],
      say: 'An inner loop reads one group to its end. Then the group is added to the new list. Now the last group is like all others.',
      code: ['function compress(chars) {', '  const out = [];', '  let r = 0;', '  while (r < chars.length) {', '    const ch = chars[r];', '    let count = 0;', '    while (r < chars.length && chars[r] === ch) { r++; count++; }', '    out.push(ch);', '    if (count > 1) out.push(...String(count));', '  }', '  out.forEach((c, i) => { chars[i] = c; });', '  return out.length;', '}'],
      extra: 'It is right and fast. But the new list can be as long as the input, and the task allows only O(1) extra space.',
      learn: 'We need the list only if writing into chars could destroy a character we have not read. Can that happen?',
    },
  ],
  best: { name: 'Write over the input', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'r reads and w writes. The group aa is read and counted: 2. We know all about it now, so its two cells (grey) may be written over.', panels: rw('chars: the group aa is read', 'aabbbc', 0, 2) },
    { ask: { q: 'A group gives back the cells it stood in. Which group could need more cells than that for its short form?', right: 'No group', wrong: ['A group of one', 'A group of ten or more'] },
      note: 'Compare the first two rows: the short form always fits. One more digit comes only at 10, 100 and 1000 cells, and then there is more than enough room. This is also why a single character gets no number: "c1" would need two cells, and only one is free.', panels: [G('cells of one group', [[1, 2, 3, 9, 10, 12].map(v => ({ v, c: 'pre' })), [1, 2, 2, 2, 3, 3].map(v => ({ v, c: 'hit' })), ['c', 'c2', 'c3', 'c9', 'c10', 'c12'].map(v => ({ v, c: '' }))], { rh: ['cells read', 'cells written', 'short form'] })] },
    { note: 'So we write a2 over aa. Then r reads bbb. Between w and r are three cells that nobody needs any more.', panels: rw('chars: a2 is written, bbb is read', 'a2bbbc', 2, 5) },
    { ask: { q: 'Now we write b3 into places 2 and 3. Place 3 holds a b. What do we lose when we write over it?', right: 'Nothing, it is already in the count', wrong: ['One b of this group', 'The start of the next group'] },
      note: 'b3 fits into the three cells, and one is left over. So w can fall behind r, but it can never pass r. The c is safe.', panels: rw('chars: b3 is written', 'a2b3bc', 4, 5, [2, 3]) },
    { ask: { q: 'The c is read and written into place 4. The old c still stands in place 5. What do we do with it?', right: 'Leave it there and return 5', wrong: ['Delete it, so that the array has 5 cells', 'Return 6, the length of the array'] },
      note: 'The number we return says how many cells belong to the answer. What stands behind them does not matter. w has counted these cells for us.', panels: rw('chars: the answer is the first 5 cells', 'a2b3cc', 5, 6, [4]) },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'w is the next place to write, r the next place to read.', why: 'Both walk from left to right in the same array.' },
    { name: 'Read one group', lines: [3, 6], what: 'Remember the character, then walk to the end of its group and count.', why: 'The inner loop also stops at the end of the array, so the last group is not lost.' },
    { name: 'Write the character', lines: [7, 7], what: 'Put the character at w and move w.', why: 'At least one cell was just read, so this place is free.' },
    { name: 'Write the size', lines: [8, 10], what: 'If the group is longer than one, write each digit into its own cell.', why: 'A cell holds one character. String(12) gives "1" and then "2".' },
    { name: 'Return the length', lines: [12, 12], what: 'Give back w.', why: 'w moved once for every cell we wrote, so it is the length of the answer.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'How is one group read?', wrong: ['if (r < chars.length && chars[r] === ch) { r++; count++; }'], why: ['An if reads only one cell, so every group has size 1 and nothing gets shorter.'] },
      { line: 7, q: 'Which character is written, and where?', wrong: ['chars[w++] = chars[r];', 'chars[w] = ch;'], why: ['r has already left the group. It stands on the first character of the next one.', 'w does not move here, so the next write goes over this character.'] },
      { line: 9, q: 'How is the size of the group written?', wrong: ['chars[w++] = String(count);', 'for (let x = count; x > 0; x = Math.floor(x / 10)) chars[w++] = String(x % 10);'], why: ['A size of 10 or more then stands in one cell. It must take one cell for each digit.', 'This takes the last digit first. A group of 12 gets the number 21.'] },
      { line: 12, q: 'What is the length of the answer?', wrong: ['return r;'], why: ['r counts the cells we read, and that is always the whole array.'] },
    ],
  },
  say: [
    'I read one whole group and count it. Then I write the character and, for more than one, the digits of the count.',
    'I can write into the same array, because the short form of a group never needs more cells than the group had.',
    'So the write pointer never passes the read pointer, and no unread character is lost.',
    'Each pointer walks over the array once: O(n) time and O(1) extra space. I return the write pointer as the new length.',
  ],
});

// 31: the arrangement with colours and pointers.
const row = (label, v, map, ...ptrs) => [A(label, v, { cls: at(map), ptrs: pt(...ptrs) })];

DSA.lesson(31, {
  hand: {
    ask: 'Put these numbers into the arrangement that comes directly after this one. Which is it?',
    why: 'With the start 1, 3 nothing larger is possible. The next start is 1, 4, and its first arrangement is 1, 4, 2, 3, 5.',
    wrong: [
      [[1, 2, 3, 4, 5], 'This is the first arrangement of all. You go back to it only from the last one.'],
      [[1, 5, 2, 3, 4], 'This is larger, but it is not the next one. All arrangements that start with 1, 4 come before it.'],
    ],
  },
  ideas: [
    {
      name: 'Swap a rising pair', cx: ['O(n)', 'O(1)'],
      say: 'To get a larger arrangement, a larger number must move forward. Go from the right to the first pair that rises, and swap the two.',
      code: ['function nextPermutation(nums) {', '  for (let i = nums.length - 2; i >= 0; i--) {', '    if (nums[i] < nums[i + 1]) {', '      [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];', '      return nums;', '    }', '  }', '  return nums.reverse();', '}'],
      fails: { d: { nums: [1, 3, 5, 4, 2] }, why: 'The pair 3, 5 is swapped, so the start becomes 1, 5. But there is a 4 further right. The start 1, 4 is also larger than 1, 3, and it comes first.' },
      learn: 'The new number must be larger than the old one, but by as little as possible.',
    },
    {
      name: 'Swap with next larger', cx: ['O(n)', 'O(1)'],
      say: 'Stop at the same place i. Then look from the right for the first number that is larger than the one at i, and swap these two.',
      code: ['function nextPermutation(nums) {', '  let i = nums.length - 2;', '  while (i >= 0 && nums[i] >= nums[i + 1]) i--;', '  if (i < 0) return nums.reverse();', '  let j = nums.length - 1;', '  while (nums[j] <= nums[i]) j--;', '  [nums[i], nums[j]] = [nums[j], nums[i]];', '  return nums;', '}'],
      fails: { d: { nums: [1, 3, 5, 4, 2] }, why: 'The start 1, 4 is right now. But behind it stand 5, 3, 2. Other orders of these three are smaller, so other arrangements come first.' },
      learn: 'Two choices make the step small: the number at i, and the order of everything behind it.',
    },
  ],
  best: { name: 'Swap, then reverse', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'We want the smallest step, so we try to change only the end. What is the next larger order of 5, 4, 2?', right: 'There is none', wrong: ['5, 2, 4', '2, 4, 5'], show: row('look at the last three', [1, 3, 5, 4, 2], { 2: 'on', 3: 'on', 4: 'on' }) },
      note: 'They fall from left to right, so the largest already stands first. No order of these three is larger. We call them the tail. The change must start further left.', panels: row('the tail is at its largest', [1, 3, 5, 4, 2], { 2: 'sel', 3: 'sel', 4: 'sel' }) },
    { note: 'The next number to the left is 3. It is smaller than the 5 behind it, so here a larger number can move forward. This is the place i. Everything left of it stays as it is.', panels: row('i is the first place that can grow', [1, 3, 5, 4, 2], { 0: 'pre', 1: 'on', 2: 'sel', 3: 'sel', 4: 'sel' }, ['i', 1, 'p1']) },
    { ask: { q: 'Place i needs a new number from the tail 5, 4, 2. Which one gives the smallest step up?', right: '4', wrong: ['5', '2'] },
      note: '2 is smaller than 3, so the arrangement would go down. 5 goes up too far. 4 is the smallest number above 3. The tail grows from right to left, so 4 is the first one above 3 from the right.', panels: row('j is the smallest larger number', [1, 3, 5, 4, 2], { 0: 'pre', 1: 'on', 3: 'hit', 2: 'sel', 4: 'sel' }, ['i', 1, 'p1'], ['j', 3, 'p2']) },
    { ask: { q: 'We swap 3 and 4. In which order does the tail stand after the swap?', right: 'It still falls: 5, 3, 2', wrong: ['It is mixed and must be sorted', 'It rises now: 2, 3, 5'] },
      note: 'The 3 takes the place of the 4. Everything before that place is larger than 3. Everything behind it is not, because the 4 was the first larger number from the right. So the tail still falls, for any input.', panels: row('after the swap', [1, 4, 5, 3, 2], { 0: 'pre', 1: 'hit', 2: 'sel', 3: 'on', 4: 'sel' }, ['i', 1, 'p1']) },
    { ask: { q: 'The start 1, 4 is fixed. We want the first arrangement with this start. What must the tail be?', right: '2, 3, 5', wrong: ['5, 3, 2', '3, 2, 5'] },
      note: 'The first arrangement has its tail in the smallest order. A tail that falls becomes a tail that rises when we reverse it. No sorting is needed.', panels: row('the tail is reversed', [1, 4, 2, 3, 5], { 0: 'pre', 1: 'pre', 2: 'hit', 3: 'hit', 4: 'hit' }) },
    { ask: { q: 'Another input: 3, 2, 1. From the right we find no place that can grow. What does that tell us?', right: 'This is the last arrangement', wrong: ['We must swap the 3 and the 1', 'The array must stay as it is'], show: row('another input', [3, 2, 1], { 0: 'sel', 1: 'sel', 2: 'sel' }) },
      note: 'The whole array is the tail, and i is −1. There is nothing to swap. Reversing the tail gives the first arrangement, and that is what the task wants here.', panels: row('no place i: only reverse', [1, 2, 3], { 0: 'hit', 1: 'hit', 2: 'hit' }) },
  ],
  parts: [
    { name: 'Find the place', lines: [2, 3], what: 'Go left while the number is not smaller than its right neighbour.', why: 'These numbers are the tail, already at its largest. Equal neighbours belong to it too: swapping them changes nothing.' },
    { name: 'Find the number', lines: [4, 6], what: 'If there is a place i, search from the right for the first larger number.', why: 'The tail grows from right to left, so the first larger number is also the smallest one.' },
    { name: 'Swap', lines: [7, 7], what: 'Exchange the two numbers.', why: 'Place i grows by the smallest step, and the tail still falls.' },
    { name: 'Reverse the tail', lines: [9, 13], what: 'Two pointers swap the ends of the tail and move to its middle.', why: 'This stands outside the if. With i = −1 it reverses the whole array.' },
    { name: 'Return', lines: [14, 14], what: 'Give back the changed array.', why: 'The work was done in the array itself. This page returns it only to show it.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How do we walk over the tail?', wrong: ['while (i >= 0 && nums[i] > nums[i + 1]) i--;', 'while (i >= 0 && nums[i] <= nums[i + 1]) i--;'], why: ['This stops at two equal neighbours. The number there may have nothing larger behind it, so no swap can help.', 'This walks over rising numbers. The tail is the part that falls.'] },
      { line: 6, q: 'How do we find the number to swap with?', wrong: ['while (nums[j] < nums[i]) j--;', 'while (nums[j] > nums[i]) j--;'], why: ['This can stop at an equal number. The swap then changes nothing at place i.', 'This stops at a number that is not larger, so the arrangement does not go up.'] },
      { line: 9, q: 'Which part is reversed?', wrong: ['let lo = i, hi = nums.length - 1;', 'let lo = 0, hi = nums.length - 1;'], why: ['Place i already has its new number. It must stay out of the reversal.', 'The start of the array is already right. Only the part behind i may change.'] },
    ],
  },
  say: [
    'I want the smallest step up, so I change the array as far to the right as I can.',
    'From the right, I find the first number that is smaller than its right neighbour. Everything behind it falls, so it is already at its largest.',
    'I swap that number with the smallest larger one behind it. Then I reverse the part behind it to make it as small as possible.',
    'If there is no such number, this was the last arrangement, and reversing the whole array gives the first one.',
    'It is two scans and one reversal: O(n) time and O(1) extra space.',
  ],
});

// 532: the sorted values with both pointers and the gap between them.
const gap = (label, v, i, j, map) => [A(label, v, { cls: x => map[x] || (x === i || x === j ? 'on' : ''), ptrs: pt(['i', i, 'p1'], ['j', j, 'p2']) })];

DSA.lesson(532, {
  hand: {
    ask: 'How many different pairs of values have a difference of exactly 2?',
    why: 'The pairs are (1, 3) and (3, 5), so the answer is 2.',
    wrong: [
      [3, 'This counts (1, 3) twice, once for each 1. A pair with the same two values counts only once.'],
      [1, 'Maybe you used the 3 only once. A value may be part of more than one pair.'],
      [4, 'This also counts (3, 4) and (4, 5). Their difference is 1, and it must be exactly 2.'],
    ],
  },
  ideas: [
    {
      name: 'Count every pair', cx: ['O(n²)', 'O(1)'],
      say: 'Two loops look at every two positions. When the difference is k, add one.',
      code: ['function findPairs(nums, k) {', '  let count = 0;', '  for (let i = 0; i < nums.length; i++)', '    for (let j = i + 1; j < nums.length; j++)', '      if (Math.abs(nums[i] - nums[j]) === k) count++;', '  return count;', '}'],
      fails: { d: { nums: [3, 1, 4, 1, 5], k: 2 }, why: 'The 3 meets the first 1 and later the second 1. These are two pairs of positions, but only one pair of values.' },
      learn: 'Count pairs of values, not pairs of positions.',
    },
    {
      name: 'Remember the pairs', cx: ['O(n²)', 'O(n)'],
      say: 'Keep the smaller value of each pair in a set. The larger one is always k more, so one number names the pair.',
      code: ['function findPairs(nums, k) {', '  const smaller = new Set();', '  for (let i = 0; i < nums.length; i++)', '    for (let j = i + 1; j < nums.length; j++)', '      if (Math.abs(nums[i] - nums[j]) === k) smaller.add(Math.min(nums[i], nums[j]));', '  return smaller.size;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'Each value is compared with all others, but only one value can be its partner: the one that is k larger.' },
      learn: 'Do not search for a partner among all values. We know its exact value: k more.',
    },
    {
      name: 'Count in a map', cx: ['O(n)', 'O(n)'],
      say: 'Count how often each value appears. Then ask for each different value if the map also has the one that is k larger. For k = 0, the value must appear at least twice.',
      code: ['function findPairs(nums, k) {', '  const times = new Map();', '  for (const x of nums) times.set(x, (times.get(x) || 0) + 1);', '  let count = 0;', '  for (const [x, t] of times) {', '    if (k === 0 ? t > 1 : times.has(x + k)) count++;', '  }', '  return count;', '}'],
      extra: 'It is right and very fast, and a good answer. But the map can hold all n values. An interviewer may ask for a way without it.',
      learn: 'Without a map, order can help: in a sorted array the partner never stands to the left.',
    },
  ],
  best: { tag: 'Least memory', name: 'Sort, two pointers', cx: ['O(n log n)', 'O(1)'], steps: n => n * Math.log2(n) + 2 * n },
  sizes: { of: 'numbers', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'We start with a new input, not example 1: the sorted values 1, 3, 4, 7 and k = 4. The gap from i to j is 4 − 1 = 3, which is too small. Which pointer moves?', right: 'j, to the right', wrong: ['i, to the right', 'j, back to the left'], show: gap('new input, k = 4: the gap is 3', [1, 3, 4, 7], 0, 2, {}) },
      note: 'Only a larger right value makes the gap bigger. If i moves to the right, the gap gets smaller. Now the gap is 7 − 1 = 6.', panels: gap('new input, k = 4: the gap is 6', [1, 3, 4, 7], 0, 3, {}) },
    { ask: { q: 'Now the gap is 6, which is too big. What do we know about the 1?', right: 'It has no partner', wrong: ['Its partner stands further right', 'Its partner may be the 4 after all'] },
      note: 'All values before the 7 were too near to the 1. The 7 and all values after it are too far away. So the 1 is finished, and i moves on to the 3.', panels: gap('new input, k = 4: the 1 is ruled out', [1, 3, 4, 7], 1, 3, { 0: 'out' }) },
    { ask: { q: 'i has a new value, the 3. Where does j go on?', right: 'At the 7, where it stands', wrong: ['At the 4, just after i', 'At the 1, every new i starts again'] },
      note: 'The 4 is even nearer to the 3 than to the 1. So j never goes back. Both pointers only move right, and that is at most 2n moves. Here the gap is 7 − 3 = 4: a pair.', panels: gap('new input, k = 4: j stays, the pair is (3, 7)', [1, 3, 4, 7], 1, 3, { 0: 'out', 1: 'hit', 2: 'pre', 3: 'hit' }) },
    { ask: { q: 'Now back to example 1. Its sorted values are 1, 1, 3, 4, 5, and k is 2. We just counted (1, 3). Where does i go now?', right: 'To place 2', wrong: ['To place 1', 'It stays, and only j moves'], show: gap('example 1, k = 2: the pair (1, 3)', [1, 1, 3, 4, 5], 0, 2, { 0: 'hit', 2: 'hit' }) },
      note: 'Place 1 holds another 1. It would give the pair (1, 3) again. After sorting, equal values are neighbours, so i can jump over all copies.', panels: gap('example 1, k = 2: i jumps over the copies', [1, 1, 3, 4, 5], 2, 2, { 0: 'pre', 1: 'out' }) },
    { ask: { q: 'Now i and j stand on the same 3. Say k were 0. Would (3, 3) be a pair here?', right: 'No, there is only one 3', wrong: ['Yes, because 3 − 3 is 0', 'No, equal values are never a pair'] },
      note: 'A pair needs two positions. So when i and j meet, j moves on before we compare anything. With k = 0, only two equal values at different places count.', panels: gap('example 1, k = 2: j moves away from i', [1, 1, 3, 4, 5], 2, 3, { 0: 'pre', 1: 'pre' }) },
  ],
  parts: [
    { name: 'Sort and set up', lines: [2, 3], what: 'Sort from small to large. Both pointers start at the left.', why: 'Now one move changes the gap in a known direction, and copies are neighbours.' },
    { name: 'Too near', lines: [4, 6], what: 'Measure the gap. If it is too small, or both pointers are on one place, move j.', why: 'The test for the same place comes first. With k = 0 one value would be a pair with itself.' },
    { name: 'Too far', lines: [7, 7], what: 'If the gap is too big, move i.', why: 'Values further right are even further away, so this i has no partner.' },
    { name: 'A pair', lines: [8, 12], what: 'Count it, move i, and jump over all copies of the old value.', why: 'Each smaller value may start only one pair.' },
    { name: 'Answer', lines: [14, 14], what: 'Return the count when a pointer leaves the array.', why: 'When j has left the array, even the largest value was too near to this i. It is not further away from any later i.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'When does j move?', wrong: ['if (gap < k) j++;', 'if (i === j || gap > k) j++;'], why: ['When k is 0, both pointers can stand on one value. The gap is 0, and this value is counted as a pair.', 'If the gap is too big, a larger right value makes it even bigger.'] },
      { line: 7, q: 'What do we do when the gap is too big?', wrong: ['else if (gap > k) j--;'], why: ['The value before j was already too near. So j steps back and forth and never stops.'] },
      { line: 11, q: 'How do we avoid counting the same pair again?', wrong: ['if (nums[i] === nums[i - 1]) i++;', 'while (i < nums.length && nums[i] === nums[i + 1]) i++;'], why: ['This skips only one copy. With three equal values the pair is counted again.', 'This stops on the last copy, not behind it. That copy gives the same pair again.'] },
    ],
  },
  say: [
    'I count pairs of values, so each smaller value may start only one pair.',
    'I sort first. If the gap is too small, I move the right pointer. If it is too big, I move the left one.',
    'Neither pointer ever goes back, because a value that was too near for one left value is even nearer to the next.',
    'After a pair I skip all copies of the left value. And when both pointers meet, the right one moves on.',
    'Sorting costs O(n log n) and the walk O(n). A map of counts needs only O(n) time, but also O(n) space.',
  ],
});
})();
