// Full lessons for js/problems/math-1.js (136, 268, 191, 338, 201, 50, 7, 149). See section 3d of the dsa-course skill.
(() => {
// A table of bits. rows: [head, number, { place value: colour }]. w is the number of places. Other ones get no colour.
const places = w => Array.from({ length: w }, (_, k) => 2 ** (w - 1 - k));
const BT = (label, w, rows, more = []) => G(label, rows.map(([, v, cls = {}]) => places(w).map(p => ({ v: (v & p) ? 1 : 0, c: cls[p] || '' }))).concat(more.map(r => r[1].map(v => ({ v, c: r[2] || '' })))), { rh: rows.map(r => r[0]).concat(more.map(r => r[0])), ch: places(w).map(String) });
// A table of plain values. rows: [head, values, { column: colour }].
const T = (label, ch, rows) => G(label, rows.map(([, vs, cls = {}]) => vs.map((v, i) => ({ v, c: cls[i] || '' }))), { rh: rows.map(r => r[0]), ch });

// ---------------------------------------------------------------- 136
const V5 = [7, 3, 5, 3, 7], five = (label, more) => BT(label, 3, V5.map(v => [String(v), v, { 1: 'on' }]), more);

DSA.lesson(136, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Which value of this array has no partner?',
    why: 'The two ones belong together, and so do the two twos. The 4 has no second copy.',
    wrong: [
      [0, 'This is the index of the 4. The task asks for the value itself.'],
      [2, 'The 2 at the end looks alone, because the value beside it is a 1. But its partner stands at index 2.'],
    ],
  },
  ideas: [
    {
      name: 'Look for a partner', cx: ['O(n²)', 'O(1)'],
      say: 'Take each value and search the whole array for a second copy. If there is none, this is the answer.',
      code: ['function singleNumber(a) {', '  for (let i = 0; i < a.length; i++) {', '    let partner = false;', '    for (let j = 0; j < a.length; j++)', '      if (i !== j && a[i] === a[j]) partner = true;', '    if (!partner) return a[i];', '  }', '}'],
      slow: { steps: n => n * n, why: 'Every value walks over the whole array again, because we keep nothing from the walk before.' },
      learn: 'On one walk, we only need to know which values still wait for a partner.',
    },
    {
      name: 'A set of waiting values', cx: ['O(n)', 'O(n)'],
      say: 'Walk once with a set. The first copy goes in, the second copy takes it out. One value is left at the end.',
      code: ['function singleNumber(a) {', '  const waiting = new Set();', '  for (const x of a) {', '    if (waiting.has(x)) waiting.delete(x);', '    else waiting.add(x);', '  }', '  return [...waiting][0];', '}'],
      extra: 'It is right and fast. But half of the array can wait in the set at the same time, and the task allows only O(1) memory.',
      learn: 'The second copy undoes what the first copy did. Can one single number do that too?',
    },
  ],
  best: { name: 'XOR everything', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'values', n: [10, 1000, 30000] },
  see: () => [
    { note: 'A computer stores a number as zeroes and ones, called bits. The last place is worth 1, and each place to the left is worth twice as much. Add up the places that hold a 1. So 110 is 4 + 2 = 6.', panels: [BT('four numbers, written in bits', 3, [['4', 4], ['1', 1], ['2', 2], ['6', 6, { 4: 'sel', 2: 'sel' }]])] },
    { note: 'We keep one number, acc, and take in the values one by one. x is the next value. XOR, written ^, looks at each place alone and gives 1 where the two bits are different. Read it as a switch: where x has a 0, the bit of acc stays. Where x has a 1, it flips.', panels: [G('one place: all four cases', [[0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]].map(([a, b, r]) => [{ v: a, c: '' }, { v: b, c: b ? 'on' : '' }, { v: r, c: b ? 'on' : '' }]), { rh: ['stays', 'stays', 'flips', 'flips'], ch: ['acc', 'x', 'acc ^ x'] })] },
    { ask: { q: 'Example 1: acc took in 4, 1 and 2 and is now 7, or 111. The next x is the second 1, or 001. What is 7 ^ 1?', right: '6', wrong: ['8', '7'] },
      note: 'x = 001 flips only the last place, and there acc has a 1. So 111 becomes 110. The first 1 switched this place on, and the second 1 switched it off again. The 2 between them did not touch it.', panels: [BT('the second 1 undoes the first', 3, [['acc = 7', 7], ['x = 1', 1, { 1: 'on' }], ['acc = 6', 6, { 1: 'hit' }]])] },
    { ask: { q: 'Now a harder array: 7, 3, 5, 3, 7. All five values have a 1 in the last place, so they all flip the same bit of acc. acc starts at 0. What decides how this bit ends?', right: 'If the number of flips is odd or even', wrong: ['Which value comes last', 'If the two copies of a value stand side by side'], show: [five('five values, one shared place')] },
      note: 'Flip a bit twice and it is as before. So only the number of flips counts, and not their order. Here are 5 flips. Five is odd, so the bit ends as 1.', panels: [five('look down the last place', [['flips', ['', '', 5], 'sel'], ['end', ['', '', 1], 'hit']])] },
    { ask: { q: 'A value and its copy flip exactly the same places. What do all pairs together do to the number of flips in one place?', right: 'They add an even number', wrong: ['They add nothing if they stand apart', 'They make the number odd'] },
      note: 'An even number of flips changes nothing. So each place ends as if only the 5 had been there: 101. This also works when the single value shares its bits with the pairs.', panels: [BT('every place, all values', 3, V5.map(v => [String(v), v, v === 5 ? { 4: 'sel', 2: 'sel', 1: 'sel' } : {}]), [['flips', [3, 2, 5]], ['end', [1, 0, 1], 'hit']])] },
  ],
  parts: [
    { name: 'Start at 0', lines: [2, 2], what: 'acc has no bit switched on yet.', why: 'With 0 at the start, a place ends as 1 exactly when its number of flips is odd.' },
    { name: 'Flip', lines: [3, 3], what: 'XOR every value into acc.', why: 'The second copy flips the same places back. Negative values work too: they are rows of 32 bits like all others.' },
    { name: 'Answer', lines: [4, 4], what: 'Return acc.', why: 'All pairs have undone themselves. What is left are the bits of the single value.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What is acc before the loop?', wrong: ['let acc = a[0];', 'let acc = 1;'], why: ['The loop reads a[0] too. So the first value is used one time too many, and [9] gives 0.', 'The last place starts switched on without any value. So the last bit of the answer comes out wrong.'] },
      { line: 3, q: 'How does a value go into acc?', wrong: ['for (const x of a) acc += x;', 'for (const x of a) acc |= x;'], why: ['A sum adds the second copy on top of the first one. Nothing cancels, and all pairs stay inside.', 'This is OR. It can switch a bit on, but never off. So the bits of the pairs stay in acc.'] },
    ],
  },
  say: [
    'All values but one come in pairs. So I want an operation where the second copy undoes the first.',
    'XOR does that: a 1 bit in the value flips the bit of my number, and a second flip brings it back.',
    'Only the number of flips in each place counts, so the order of the values does not matter.',
    'I XOR everything into one number that starts at 0. That is O(n) time and O(1) space.',
  ],
});

// ---------------------------------------------------------------- 268
const N5 = [4, 2, 0, 5, 1];
const two = (label, c1, c2) => T(label, ['start', 'i=0', 'i=1', 'i=2', 'i=3', 'i=4'], [['range', [5, 0, 1, 2, 3, 4], c1], ['nums', ['', ...N5], c2]]);

DSA.lesson(268, {
  hand: {
    ask: 'The array has 5 different numbers from the range 0 to 5. Which number of the range is not there?',
    why: 'The range 0 to 5 has six numbers. 0, 1, 2, 4 and 5 are in the array, so 3 is missing.',
    wrong: [
      [6, 'This goes on after the largest number. But the range ends at n, and n is the length of the array, 5.'],
      [5, 'The range does end at 5, one more than the last index. But the 5 is in the array, at index 3.'],
    ],
  },
  ideas: [
    {
      name: 'Search each number', cx: ['O(n²)', 'O(1)'],
      say: 'Go through the range from 0 to n. Search the array for each number. The one that is not found is the answer.',
      code: ['function missingNumber(nums) {', '  for (let v = 0; v <= nums.length; v++)', '    if (!nums.includes(v)) return v;', '}'],
      slow: { steps: n => n * n, why: 'includes walks over the array from its start for every number of the range.' },
      learn: 'We compare two groups of numbers: the range and the array.',
    },
    {
      name: 'Put the array in a set', cx: ['O(n)', 'O(n)'],
      say: 'Put all array numbers into a set first. Then each question "is v there?" takes one step.',
      code: ['function missingNumber(nums) {', '  const have = new Set(nums);', '  for (let v = 0; v <= nums.length; v++)', '    if (!have.has(v)) return v;', '}'],
      extra: 'It is right and fast. But the set is a full copy of the array, and the task asks for O(1) memory.',
      learn: 'Throw the range and the array together: every number is there twice, only the missing one is there once.',
    },
  ],
  best: { name: 'XOR range and array', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'numbers', n: [10, 1000, 10000] },
  see: () => [
    { note: 'Here are both groups, one below the other. Each number of the range that is present has a partner in the array. Problem 136 showed what XOR (^) does with this: two equal numbers cancel, in any order. So 3 will be left.', panels: [A('the range 0 to 5', [0, 1, 2, 3, 4, 5], { cls: i => (i === 3 ? 'on' : 'pre') }), A('nums', N5, { cls: () => 'pre' })] },
    { ask: { q: 'We need not build the range: the loop index i already runs through 0, 1, 2, 3, 4. Which number must we still put in by hand?', right: 'The 5, because no index is 5', wrong: ['None, the 5 is in the array already', 'The 3, because it is missing'] },
      note: 'Five places have the indexes 0 to 4. The range has one number more, n itself. So acc, the number that collects everything, starts with n = 5.', panels: [two('the range comes from the start value and i', { 0: 'on', 1: 'sel', 2: 'sel', 3: 'sel', 4: 'sel', 5: 'sel' }, {})] },
    { ask: { q: 'At i = 0 we take in i and nums[i], so 0 and 4. When does each of them leave acc again?', right: 'When its own partner comes', wrong: ['At once, they stand in the same column', 'Both together, in the last round'] },
      note: 'Index 0 cancels with the value 0, which comes at i = 2. The value 4 cancels with the index 4, which comes at i = 4. The column does not matter, only equal numbers do.', panels: [two('partners stand in different columns', { 1: 'sel', 5: 'r2' }, { 3: 'sel', 1: 'r2' })] },
    { ask: { q: 'After the round i = 2, acc happens to be 0. What does that tell us about the missing number?', right: 'Nothing yet', wrong: ['It must be 0', 'It is larger than 2'] },
      note: 'At this moment 1, 4 and 5 still wait for a partner. 1 ^ 4 ^ 5 is 0 only by chance. acc has a meaning when both groups are in completely. At the end it is 3.', panels: [T('acc after each round', ['start', 'i=0', 'i=1', 'i=2', 'i=3', 'i=4'], [['acc', [5, 1, 2, 0, 6, 3], { 3: 'on', 5: 'hit' }]])] },
    { ask: { q: 'Example 3 is [0, 1]. Here the missing number is n itself. Which number never finds a partner?', right: 'The start value 2', wrong: ['The value 1 at the end', 'The index 0'], show: [T('nums = [0, 1]', ['start', 'i=0', 'i=1'], [['range', [2, 0, 1]], ['nums', ['', 0, 1]]])] },
      note: '0 cancels with 0, and 1 with 1. The 2 from the start stays, and it is the answer. No extra case is needed for it.', panels: [T('nums = [0, 1]', ['start', 'i=0', 'i=1'], [['range', [2, 0, 1], { 0: 'hit', 1: 'pre', 2: 'pre' }], ['nums', ['', 0, 1], { 1: 'pre', 2: 'pre' }]])] },
  ],
  parts: [
    { name: 'The end of the range', lines: [2, 2], what: 'Start acc with n, the length of the array.', why: 'n belongs to the range, but the loop has no index n.' },
    { name: 'Both groups at once', lines: [3, 5], what: 'In each round put the index and the value into acc.', why: 'The indexes are the rest of the range. The order does not matter, so one loop can mix both groups.' },
    { name: 'Answer', lines: [6, 6], what: 'Return what is left.', why: 'Every number that is present was put in twice. Only the missing one was put in once.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What does acc start with?', wrong: ['let acc = 0;', 'let acc = nums.length - 1;'], why: ['Then n is never put in from the range. If n is in the array, it stays in acc without a partner. If n is missing, everything cancels and we get 0.', 'The last index comes again in the loop, so it is in twice. And n itself is not in at all.'] },
      { line: 3, q: 'Which rounds do we need?', wrong: ['for (let i = 0; i <= nums.length; i++) {'], why: ['The round i = n puts n in a second time, so it cancels with the start value.'] },
      { line: 4, q: 'What goes into acc in each round?', wrong: ['acc ^= nums[i];', 'acc = i ^ nums[i];'], why: ['Without the indexes, the values find no partners. Only n can cancel, with the start value.', 'This throws away all rounds before. Only the last index and the last value are left.'] },
    ],
  },
  say: [
    'I have two groups of numbers, the range 0 to n and the array. Every present number is in both.',
    'If I XOR both groups together, equal numbers cancel and the missing one is left.',
    'The indexes give me 0 to n − 1 for free. So I start with n and XOR each index and each value.',
    'It is one loop, O(n) time, and one number, O(1) space. The sum of the range minus the sum of the array works as well.',
  ],
});

// ---------------------------------------------------------------- 191
DSA.lesson(191, {
  call: (f, d) => f(d.x),
  hand: {
    ask: 'Write 22 in binary. How many of its digits are 1?',
    why: '22 = 16 + 4 + 2, so the places 16, 4 and 2 hold a 1. That is 10110, with three ones.',
    wrong: [
      [5, 'This counts all digits of 10110. The zeroes do not count.'],
      [2, 'This is the number of zeroes in 10110. The task asks for the ones.'],
    ],
  },
  ideas: [
    {
      name: 'Keep halving', cx: ['O(places)', 'O(1)'],
      say: 'The last bit is 1 when x is odd. So test if x is odd, divide it by 2 to reach the next bit, and go on.',
      code: ['function hammingWeight(x) {', '  let count = 0;', '  while (x > 0) {', '    if (x % 2 === 1) count++;', '    x = x / 2;', '  }', '  return count;', '}'],
      fails: { d: { x: 22 }, why: '22 becomes 11, and 11 becomes 5.5. JavaScript keeps the half. From then on x is never a whole number again, so no later 1 is counted.' },
      learn: 'To drop the last bit, halve the number and throw away the fraction.',
    },
    {
      name: 'Test every place', cx: ['O(places)', 'O(1)'],
      say: 'Do it with bit operators. x & 1 reads the last bit, and x >> 1 moves all bits one place to the right, so the last one falls off.',
      code: ['function hammingWeight(x) {', '  let count = 0;', '  while (x > 0) {', '    count += x & 1;', '    x = x >> 1;', '  }', '  return count;', '}'],
      slow: { steps: n => n, why: 'A zero costs a round too. With 31 places and only one 1, this takes 31 rounds. If all 31 places are 1, the best way needs 31 rounds as well. It wins only when there are zeroes.' },
      learn: 'We want one round for each 1, and no round for a 0.',
    },
  ],
  best: { name: 'Remove the lowest 1', cx: ['O(ones)', 'O(1)'], steps: () => 1 },
  sizes: { of: 'places, only one is 1', n: [8, 16, 31] },
  see: () => [
    { note: 'We want to take away one 1 in each round, until x is 0. Then the number of rounds is the answer. The lowest 1 is the one farthest to the right. How can we hit it without a search?', panels: [BT('x = 22 is 16 + 4 + 2', 5, [['x = 22', 22, { 2: 'on' }]])] },
    { ask: { q: 'Try x − 1. The place 1 holds a 0, so there is nothing to take away. Where does the 1 that we subtract come from?', right: 'The 2 is broken into 1 + 1', wrong: ['The last place becomes −1', 'The highest place, 16, pays for it'] },
      note: 'It is like paying 1 with a coin of 2: you get 1 back. The lowest 1 is gone, and the place below it now holds a 1. The places 16, 8 and 4 are not touched.', panels: [BT('22 and 21', 5, [['x = 22', 22, { 2: 'on' }], ['x−1 = 21', 21, { 2: 'r2', 1: 'r2' }]])] },
    { ask: { q: 'Now x = 20, which is 10100. Its lowest 1 has two zeroes below it. How does x − 1 look?', right: '10011', wrong: ['10000', '10010'] },
      note: 'The 4 is broken into 2 + 1 + 1. One of these is paid, and 2 + 1 stay. So it is always the same: the lowest 1 becomes 0, all zeroes below it become 1, and everything above stays. If the last bit is 1, there is no zero below it: 21 − 1 is 20.', panels: [BT('20 and 19', 5, [['x = 20', 20, { 4: 'on' }], ['x−1 = 19', 19, { 4: 'r2', 2: 'r2', 1: 'r2' }]])] },
    { ask: { q: 'AND, written &, keeps a 1 only where both numbers have a 1. Which places can keep their 1 in 20 & 19?', right: 'Only those above the lowest 1', wrong: ['Only those below the lowest 1', 'The lowest 1 and all above it'] },
      note: 'Above, both numbers are equal, so all ones stay. From the lowest 1 downwards, one number has a 0 in every place. So x & (x − 1) is x without its lowest 1, and nothing else has changed.', panels: [BT('20 & 19 = 16', 5, [['x = 20', 20, { 16: 'sel', 4: 'on' }], ['x−1 = 19', 19, { 16: 'sel', 4: 'r2', 2: 'r2', 1: 'r2' }], ['x & (x−1)', 16, { 16: 'hit' }]])] },
    { ask: { q: 'Two rounds are done, and x is 16 with four zeroes at the end. How many more rounds are needed?', right: '1', wrong: ['4', '5'] },
      note: '16 & 15 is 0. The step jumps over all four zeroes at once. So 22 took three rounds, one for each 1.', panels: [BT('x after each round', 5, [['start', 22, { 2: 'on' }], ['count = 1', 20, { 4: 'on' }], ['count = 2', 16, { 16: 'on' }], ['count = 3', 0]])] },
  ],
  parts: [
    { name: 'Nothing counted', lines: [2, 2], what: 'count is the number of ones that we have removed.', why: 'No 1 is removed before the first round.' },
    { name: 'As long as a 1 is left', lines: [3, 3], what: 'Go on while x is not 0.', why: 'A number is 0 exactly when it has no 1 bit.' },
    { name: 'Remove one and count it', lines: [4, 5], what: 'Replace x by x & (x − 1) and add 1 to count.', why: 'Each round removes exactly one 1, so no 1 is missed or counted twice.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the number of rounds.', why: 'All ones are gone, and each took one round.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do we go on?', wrong: ['while (x & 1) {'], why: ['This looks at the last bit only. 22 ends in 0, so the loop never starts, although three ones stand to the left.'] },
      { line: 4, q: 'How do we remove the lowest 1?', wrong: ['x = x - 1;', 'x &= x + 1;'], why: ['x − 1 also fills the zeroes below with ones. Now x goes down one by one, and 22 gives 22.', 'x + 1 does not break up the lowest 1. 22 & 23 is 22 again, so the loop never ends.'] },
      { line: 5, q: 'What do we count?', wrong: ['count += x & 1;'], why: ['x has just lost its lowest 1, so its last bit is always 0 here. The count stays 0.'] },
    ],
  },
  say: [
    'I could test each of the 31 places, but I want to work only for the ones. That helps when many places are 0.',
    'x − 1 turns the lowest 1 into 0 and the zeroes below it into ones. Everything above stays.',
    'So x AND x − 1 is x without its lowest 1. I repeat that until x is 0 and count the rounds.',
    'That is one round for each 1 bit, at most 31, and O(1) space.',
  ],
});

// ---------------------------------------------------------------- 338
const C8 = [0, 1, 1, 2, 1, 2, 2, 3, 1];
const known = (label, i, cls) => A(label, C8.map((v, k) => (k <= i ? v : '?')), { cls: k => cls[k] || (k > i ? 'out' : ''), ptrs: [] });

DSA.lesson(338, {
  call: (f, d) => f(d.n),
  hand: {
    ask: 'n is 8. What is the full list of counts, from the number 0 to the number 8?',
    why: 'In binary: 0, 1, 10, 11, 100, 101, 110, 111, 1000. Their ones are 0, 1, 1, 2, 1, 2, 2, 3 and 1.',
    wrong: [
      [[1, 1, 2, 1, 2, 2, 3, 1], 'This starts at the number 1. The 0 belongs to the list too, so there are nine counts.'],
      [[0, 1, 10, 11, 100, 101, 110, 111, 1000], 'These are the numbers in binary. The task asks how many ones each of them has.'],
    ],
  },
  ideas: [
    {
      name: 'Count each number', cx: ['O(n log n)', 'O(1)'],
      say: 'Take the loop of problem 191 and run it for every number from 0 to n.',
      code: ['function countBits(n) {', '  const r = [];', '  for (let i = 0; i <= n; i++) {', '    let count = 0;', '    for (let x = i; x; x &= x - 1) count++;', '    r.push(count);', '  }', '  return r;', '}'],
      slow: { steps: n => Math.round(n * Math.log2(n)), why: 'A number near 100,000 has up to 17 places. The loop goes through its ones although smaller numbers with nearly the same bits are done.' },
      learn: 'Do not start from zero. Use a count that is already in r.',
    },
    {
      name: 'Ask the number before', cx: ['O(n)', 'O(1)'],
      say: 'The nearest finished number is i − 1. Take its count, and add 1 if i ends in a 1.',
      code: ['function countBits(n) {', '  const r = [0];', '  for (let i = 1; i <= n; i++)', '    r.push(r[i - 1] + (i & 1));', '  return r;', '}'],
      fails: { d: { n: 4 }, why: 'From 3 to 4 the bits go from 011 to 100. All three places change, not only the last one. So the count of 3 says nothing about 4.' },
      learn: 'We need a smaller number that has the same bits as i, not the one that is nearest.',
    },
  ],
  best: { name: 'Look up the half', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => [
    { note: 'r is filled up to index 5, and i is 6. Cut off the last bit of 6. The other bits move one place to the right, and we get 3. The code writes this as i >> 1. It is half of i, without a fraction.', panels: [BT('6 without its last bit', 3, [['i = 6', 6, { 4: 'sel', 2: 'sel', 1: 'bad' }], ['i >> 1 = 3', 3, { 2: 'sel', 1: 'sel' }]]), known('r so far', 5, {})] },
    { ask: { q: 'r[3] is 2. The bit that we cut off from 6 was a 0. How many ones does 6 have?', right: '2', wrong: ['3', '4'] },
      note: 'Moving the bits does not change how many ones there are. Only the last bit is lost, and it was 0. So r[6] = r[3] + 0 = 2.', panels: [known('r[6] comes from r[3]', 6, { 3: 'sel', 6: 'on' })] },
    { ask: { q: 'Next is i = 7, or 111. Cut off its last bit as well. Where do we land?', right: 'At 3 again', wrong: ['At 6', 'At 4'] },
      note: '6 and 7 differ only in the last bit, so both have the half 3. But the bit cut off from 7 is a 1, and it must be added: r[7] = r[3] + 1 = 3. The code reads this bit with i & 1.', panels: [BT('7 without its last bit', 3, [['i = 7', 7, { 4: 'sel', 2: 'sel', 1: 'on' }], ['i >> 1 = 3', 3, { 2: 'sel', 1: 'sel' }]]), known('r[7] = r[3] + 1', 7, { 3: 'sel', 7: 'on' })] },
    { ask: { q: 'At i = 8 the last bit is a 0 again. What makes sure that the entry we look up is already filled?', right: 'The half of i is smaller than i', wrong: ['i is even here', 'All smaller numbers have fewer ones'] },
      note: 'The loop goes upwards, so everything below i is ready. r[8] = r[4] + 0 = 1. Only 0 is its own half. That is why r[0] = 0 is written before the loop.', panels: [known('r[8] = r[4] + 0', 8, { 0: 'pre', 4: 'sel', 8: 'on' })] },
  ],
  parts: [
    { name: 'The first entry', lines: [2, 2], what: 'r starts with the count of 0, which is 0.', why: 'Every half in the end leads back to 0, and 0 has no smaller half.' },
    { name: 'Upwards', lines: [3, 3], what: 'Go from 1 to n, both included.', why: 'In this order the half of i always has its count already.' },
    { name: 'Half plus last bit', lines: [4, 4], what: 'Look up the count of the half and add the last bit of i.', why: 'The half holds all bits of i but the last. So these two parts together are all ones of i.' },
    { name: 'Answer', lines: [5, 5], what: 'Return the whole list.', why: 'The count of i stands at index i, because each round pushes one entry.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What stands in r before the loop?', wrong: ['const r = [];', 'const r = [0, 1];'], why: ['The round i = 1 looks up r[0], and nothing is there. undefined plus 1 is not a number.', 'The loop pushes an entry for 1 as well. So 1 is in the list twice and all later entries move one place. The look-ups then read the wrong entry too.'] },
      { line: 4, q: 'How do we get the count of i?', wrong: ['r.push(r[i >> 1] + 1);', 'r.push(r[i >> 1] + i & 1);'], why: ['An even number loses a 0, so nothing may be added. 2 is 10 and would get the count 2.', 'Plus is done before &. So this keeps only the last bit of the sum, and every entry is 0 or 1.'] },
    ],
  },
  say: [
    'Counting each number alone repeats work, because a smaller number has nearly the same bits.',
    'If I cut off the last bit of i, I get half of i. Its count is already in my list.',
    'So the count of i is the count of its half, plus the last bit of i.',
    'Each entry costs one look-up and one addition. That is O(n) time, and only the answer list as space.',
  ],
});

// ---------------------------------------------------------------- 201
const R6 = [10, 11, 12, 13, 14, 15], hd = v => (v === 10 ? 'left = 10' : v === 15 ? 'right = 15' : String(v));

DSA.lesson(201, {
  hand: {
    ask: 'AND keeps a 1 only where all numbers have a 1. What is the AND of all numbers from 10 to 15?',
    why: 'They are 1010, 1011, 1100, 1101, 1110 and 1111. Only the first place is 1 in all six. So the result is 1000, which is 8.',
    wrong: [
      [10, 'This is only 10 & 15. But 12 is in the range too. It is 1100 and has a 0 where 10 has its second 1.'],
      [15, 'This is OR: a place is 1 when any number has a 1 there. AND needs all of them.'],
      [0, 'Zero means that no place is 1 in all numbers. But all six numbers have a 1 in the place 8.'],
    ],
  },
  ideas: [
    {
      name: 'AND the whole range', cx: ['O(right − left)', 'O(1)'],
      say: 'Loop from left to right and AND every number into the result. AND can never turn a 0 back into a 1. So once the result is 0, it stays 0, and we can stop early.',
      code: ['function rangeBitwiseAnd(left, right) {', '  let out = left;', '  for (let x = left; x <= right && out > 0; x++) out &= x;', '  return out;', '}'],
      slow: { steps: n => n, why: 'If all numbers share a high bit, the result never becomes 0. Then the loop can run for a billion numbers.' },
      learn: 'A place dies as soon as one number has a 0 there. Which numbers matter?',
    },
    {
      name: 'Only the two ends', cx: ['O(1)', 'O(1)'],
      say: 'The ends are the smallest and the largest number. So AND only these two.',
      code: ['function rangeBitwiseAnd(left, right) {', '  return left & right;', '}'],
      fails: { d: { left: 5, right: 7 }, why: '5 is 101 and 7 is 111, so both end in a 1. But 6 is 110 and stands between them. Its 0 clears the last place, and the answer is 4.' },
      learn: 'We must know which places change somewhere between the two ends.',
    },
  ],
  best: { name: 'Cut down the right end', cx: ['O(ones in right)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'numbers in range', n: [10, 1000, 1000000000] },
  see: () => [
    { note: 'Compare left and right from the highest place down. In the place 8 both have a 1. In the place 4 they differ for the first time: left has a 0 and right has a 1. The part before that is their common front, here only one place.', panels: [BT('the two ends', 4, [['left = 10', 10, { 8: 'sel', 4: 'on' }], ['right = 15', 15, { 8: 'sel', 4: 'on' }]])] },
    { ask: { q: 'The numbers count up from 10 to 15, so somewhere the place 4 goes from 0 to 1. What happens in the places 2 and 1 at that moment?', right: 'Both go from 1 to 0', wrong: ['They stay as they are in left', 'Both go from 0 to 1'] },
      note: 'A place turns to 1 only when all places behind it hold a 1. That is the step from eleven (1011) to twelve (1100). Eleven has a 0 in the place 4, twelve has a 0 in both places behind it. So these two clear the first place that differs and all places after it.', panels: [BT('11 & 12 = 8', 4, [['11', 11, { 4: 'bad' }], ['12', 12, { 2: 'bad', 1: 'bad' }], ['11 & 12', 8, { 8: 'hit' }]])] },
    { note: 'The front of a number never goes down while we count up. It is the same at both ends, so every number between them has it too. Look down the columns: only the front survives. The task is now: find the common front of left and right, with zeroes behind it.', panels: [BT('all numbers from 10 to 15', 4, R6.map(v => [hd(v), v, { 8: 'hit' }]))] },
    { ask: { q: 'From problem 191 we know that x & (x − 1) removes the lowest 1. Here right = 15 is above left = 10. Why may we replace right by 15 & 14?', right: 'Because 14 is in the range too', wrong: ['Because 14 is an even number', 'Because 15 and 14 have the same bits'] },
      note: 'right is above left, so right − 1 is still in the range. Its 0 must go into the result anyway. After this round right is 14.', panels: [BT('one round', 4, [['left = 10', 10], ['right = 15', 15, { 1: 'on' }], ['15 & 14', 14, { 1: 'bad' }]])] },
    { ask: { q: 'The next rounds give 12 and then 8. From 12 to 8 we jump over 11, 10 and 9. Could one of these clear the 1 that is left in 8?', right: 'They all have that 1 as well', wrong: ['9 could, it is below left', '10 could, it has only two ones'] },
      note: 'Removing the lowest 1 of 12 gives 1000. Counting up from there to 12 only changes the places behind that 1. So no number that we jump over has a 0 there, and the jump is safe.', panels: [BT('from 12 down to 8', 4, [['12', 12, { 8: 'hit', 4: 'bad' }], ['11', 11, { 8: 'sel' }], ['10', 10, { 8: 'sel' }], ['9', 9, { 8: 'sel' }], ['8', 8, { 8: 'hit' }]])] },
    { ask: { q: 'Now right is 8 and left is 10. They are not equal. What should the loop do?', right: 'Stop, 8 is the answer', wrong: ['Go on until right is 0', 'Lower left until both are equal'] },
      note: 'All numbers from 8 up to 15 have the 1 of 8. The whole range lies there, so this 1 survives. One more round would remove it. That is why the loop runs only while right is above left.', panels: [BT('right is not above left any more', 4, [['left = 10', 10, { 8: 'sel' }], ['right = 8', 8, { 8: 'hit' }]])] },
  ],
  parts: [
    { name: 'While right is above left', lines: [2, 2], what: 'Go on only as long as right is larger than left.', why: 'Then right still has a 1 behind the common front, and that 1 must go.' },
    { name: 'Remove the lowest 1', lines: [3, 3], what: 'Replace right by right & (right − 1).', why: 'The lowest ones stand behind the front, so they go first. All zeroes between two ones are jumped over.' },
    { name: 'Answer', lines: [5, 5], what: 'Return right.', why: 'Only the ones of the common front are left. If the ends share no 1, right has become 0.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How long do we cut?', wrong: ['while (right !== left) {', 'while (right >= left) {'], why: ['right can jump below left. From 15 it goes to 14, 12, 8 and 0. It never meets left = 10 and stays at 0, so the loop never ends.', 'If both are equal, right is the answer already. One more round removes a 1 that all numbers have.'] },
      { line: 3, q: 'What happens to right in each round?', wrong: ['right = right - 1;', 'right &= left;'], why: ['Nothing is combined here. right walks down to left, and the code returns left.', 'This is the AND of the two ends only. For 5 and 7 it gives 5, although 6 is in the range.'] },
      { line: 5, q: 'Which number is the result?', wrong: ['return left;'], why: ['left was never cut. It can still have ones behind the common front, as 10 has in the place 2.'] },
    ],
  },
  say: [
    'left and right share a front in binary. At the first place where they differ, counting up clears everything behind it.',
    'So the answer is the common front, with zeroes after it.',
    'I remove the lowest 1 of right with right AND right − 1, as long as right is above left.',
    'Each round removes one 1 bit, so there are at most 31 rounds, however large the range is. The space is O(1).',
  ],
});

// ---------------------------------------------------------------- 50
const RD = [[1, 2, 10], [1, 4, 5], [4, 16, 2], [4, 256, 1]];
const frac = ['2³', '2²', '2¹', '2⁰', '2⁻¹', '2⁻²', '2⁻³'];

DSA.lesson(50, {
  call: (f, d) => f(d.x, d.n),
  hand: {
    ask: 'What is 2 to the power 10?',
    why: 'It is the product of ten factors 2. Five of them give 32, and 32 × 32 is 1024.',
    wrong: [
      [20, 'This is 2 × 10. A power multiplies 2 by itself, it does not multiply 2 by 10.'],
      [512, 'This has only nine factors 2. One is missing.'],
      [100, 'This is 10 to the power 2. The base and the power are swapped.'],
    ],
  },
  ideas: [
    {
      name: 'Multiply n times', cx: ['O(n)', 'O(1)'],
      say: 'Start with 1 and multiply by x, n times. For a negative n, divide by x instead.',
      code: ['function myPow(x, n) {', '  let result = 1;', '  for (let i = 0; i < Math.abs(n); i++)', '    result = n < 0 ? result / x : result * x;', '  return result;', '}'],
      slow: { steps: n => n, why: 'Each multiplication brings in only one more factor. n can be two billion.' },
      learn: 'By hand we were faster: x¹⁰ is x⁵ × x⁵. One multiplication did the work of five.',
    },
    {
      name: 'Half the power first', cx: ['O(log n)', 'O(log n)'],
      say: 'Ask the function itself for the half power and multiply the result by itself. If n is odd, one more x is needed.',
      code: ['function myPow(x, n) {', '  if (n < 0) return myPow(1 / x, -n);', '  if (n === 0) return 1;', '  const half = myPow(x, Math.floor(n / 2));', '  return n % 2 === 1 ? half * half * x : half * half;', '}'],
      extra: 'It is right and fast. But every call waits for the next one. About 31 calls are open at the same time when n is two billion.',
      learn: 'Here the squaring comes after the call, so each call must wait. Can we square x first and then go on?',
    },
  ],
  best: { name: 'Square and halve', cx: ['O(log n)', 'O(1)'], steps: n => Math.floor(Math.log2(n)) + 1 },
  sizes: { of: 'power n', n: [10, 1000, 2000000000] },
  see: () => [
    { ask: { q: 'Here are the ten factors of 2¹⁰. Each row is 2⁵. Now read the columns: each one is 2 × 2 = 4. How do we write the product with fours?', right: '4⁵', wrong: ['4¹⁰', '5⁴'], show: [T('ten factors 2', ['', '', '', '', ''], [['', [2, 2, 2, 2, 2]], ['', [2, 2, 2, 2, 2]]])] },
      note: '2¹⁰ = 4⁵. We squared the base once, and the power went from 10 to 5. No factor is lost, they are only grouped in pairs.', panels: [T('the same product, grouped in pairs', ['', '', '', '', ''], [['', [4, 4, 4, 4, 4], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'sel', 4: 'sel' }]])] },
    { ask: { q: 'Five fours do not split into pairs. What can we do with the one that is left over?', right: 'Keep it aside in another variable', wrong: ['Leave it out, it is only one factor', 'Add a sixth 4 to complete the pair'] },
      note: 'This variable is result. It starts at 1, and now it becomes 1 × 4 = 4. The other four fours are two pairs, so 4⁴ = 16².', panels: [T('five fours: one is put aside', ['', '', '', '', ''], [['x = 4', [4, 4, 4, 4, 4], { 0: 'hit', 1: 'sel', 2: 'sel', 3: 'sel', 4: 'sel' }]]), T('after this round, result = 4', ['', ''], [['x = 16', [16, 16], { 0: 'sel', 1: 'sel' }]])] },
    { ask: { q: 'This table shows the variables at the start of each round. Which product is the same in every row?', right: 'result × xⁿ', wrong: ['result × x × n', 'xⁿ alone'], show: [T('result, x and n', ['result', 'x', 'n'], RD.map((r, i) => [`round ${i + 1}`, r]))] },
      note: 'It is always 1024. Each round only writes the same product in another form. In round 4, n is 1, so the last 256 also goes into result. Then n is 0, nothing is left outside, and result is the answer.', panels: [T('the product never changes', ['result', 'x', 'n', 'result × xⁿ'], RD.concat([[1024, 65536, 0]]).map((r, i) => [i < 4 ? `round ${i + 1}` : 'end', r.concat(1024), { 3: 'sel', ...(i === 4 ? { 0: 'hit' } : {}) }]))] },
    { ask: { q: 'For n = 10, result took x² and x⁸. In bits, 10 is 1010: exactly the places 8 and 2. Now take n = 13, or 1101. Which powers go into result?', right: 'x¹, x⁴ and x⁸', wrong: ['x¹, x² and x⁸', 'x¹, x³ and x⁹'], show: [T('n = 10', ['x⁸', 'x⁴', 'x²', 'x¹'], [['bits', [1, 0, 1, 0], { 0: 'hit', 2: 'hit' }]])] },
      note: '13 = 8 + 4 + 1. Halving n drops its last bit, so each round looks at the next one. If the bit is 1, n is odd and one factor is left over. n & 1 reads this bit.', panels: [T('n = 13', ['x⁸', 'x⁴', 'x²', 'x¹'], [['bits', [1, 1, 0, 1], { 0: 'hit', 1: 'hit', 3: 'hit' }]])] },
    { ask: { q: 'Each step to the right lowers the power by 1. What does it do to the value?', right: 'It divides the value by 2', wrong: ['It takes 2 away', 'It stops at 1, there is nothing below'], show: [T('powers of 2', frac.slice(0, 5), [['', [8, 4, 2, 1, '?'], { 4: 'on' }]])] },
      note: 'After 1 come 1/2, 1/4 and 1/8. So 2⁻³ is (1/2)³, and it is positive. The code turns x into 1 / x and n into −n once. After that the loop knows only positive powers.', panels: [T('it goes on below 2⁰', frac, [['', [8, 4, 2, 1, '1/2', '1/4', '1/8'], { 4: 'sel', 5: 'sel', 6: 'hit' }]])] },
    { ask: { q: 'The smallest n is −2³¹, so −n is 2³¹. The operator >> works with 32 bits and a sign, and there the largest number is 2³¹ − 1. What does n >> 1 give for n = 2³¹?', right: 'A negative number', wrong: ['2³⁰, the correct half', '2³¹ again, nothing changes'], show: [T('the largest n after the sign change', ['n', '32-bit limit'], [['', [2 ** 31, 2 ** 31 - 1], { 0: 'on' }]])] },
      note: 'With 32 bits, 2³¹ is read as −2³¹, and half of that is −2³⁰. Then n > 0 is false and the loop stops after one round. Math.floor(n / 2) works with the full number. n & 1 is safe, because the last bit does not change.', panels: [T('half of 2³¹', ['result'], [['n\u00a0>>\u00a01', [String(2 ** 31 >> 1).replace('-', '−')], { 0: 'bad' }], ['floor(n\u00a0/\u00a02)', [Math.floor(2 ** 31 / 2)], { 0: 'hit' }]])] },
  ],
  parts: [
    { name: 'Negative power', lines: [2, 2], what: 'If n is negative, use 1 / x and −n.', why: 'A negative power divides instead of multiplying. Dividing by x is the same as multiplying by 1 / x. A tiny rounding error in 1 / x is allowed.' },
    { name: 'Nothing collected', lines: [3, 3], what: 'result starts at 1.', why: 'Multiplying by 1 changes nothing. For n = 0 the loop does not run, and 1 is the right answer.' },
    { name: 'The factor left over', lines: [4, 5], what: 'While n is not 0: if n is odd, put one x into result.', why: 'An odd number of factors cannot be grouped in pairs.' },
    { name: 'Square and halve', lines: [6, 7], what: 'Square x and halve n, without the fraction.', why: 'Two factors become one, so half as many are left. If n was odd, the extra one is already in result.' },
    { name: 'Answer', lines: [9, 9], what: 'Return result.', why: 'n is 0, so no factor is left outside.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What do we do with a negative power?', wrong: ['if (n < 0) { x = -x; n = -n; }', 'if (n < 0) n = -n;'], why: ['The minus of the power is not a minus of the value. 2⁻³ would become −8, but it is 1/8.', 'This forgets the division. 2⁻³ would give 2³ = 8.'] },
      { line: 5, q: 'When does x go into result?', wrong: ['if (n % 2 === 0) result *= x;', 'result *= x;'], why: ['With an even n all factors form pairs, so none is left over. It is the odd n that needs this step.', 'This takes x in every round. For n = 10 it collects x¹, x², x⁴ and x⁸, which is x¹⁵.'] },
      { line: 7, q: 'How many factors are left after squaring x?', wrong: ['n = n - 1;', 'n = n - 2;'], why: ['x now stands for two old factors everywhere. With n − 1 far too many of them stay.', 'This counts only one pair as done. But squaring x groups all pairs at once.'] },
    ],
  },
  say: [
    'x to the 10 is x squared to the 5. So I can square the base and halve the power, and the value stays the same.',
    'If the power is odd, one factor finds no partner. I multiply it into the result first.',
    'For a negative power I start with 1 / x and make the power positive.',
    'Halving n each time gives O(log n) steps, about 31 for two billion. I keep three numbers, so the space is O(1).',
  ],
});

// ---------------------------------------------------------------- 7
const digits = (label, rest, rev, c = {}) => G(label, [rest, rev].map((r, i) => r.map((v, k) => ({ v, c: v === '' ? 'none' : (i ? c.rev : c.rest || {})?.[k] || '' }))), { rh: ['rest', 'rev'] });

DSA.lesson(7, {
  hand: {
    preset: 2,
    ask: 'Turn the digits of 1534236469 around. The largest allowed number is 2147483647. What is the right output?',
    why: 'The turned number is 9646324351. It is larger than 2147483647, so the task says: return 0.',
    wrong: [
      [9646324351, 'The digits are right, but this number does not fit into 32 bits with a sign.'],
      [2147483647, 'This is the nearest number that fits. But the task asks for 0 when the result is too large.'],
    ],
  },
  ideas: [
    {
      name: 'Turn it, no limit', cx: ['O(digits)', 'O(1)'],
      say: 'Read the last digit with % 10. Put it behind the digits of the new number: times 10, plus the digit. Then cut it off.',
      code: ['function reverse(x) {', '  let rev = 0;', '  while (x !== 0) {', '    rev = rev * 10 + (x % 10);', '    x = Math.trunc(x / 10);', '  }', '  return rev;', '}'],
      fails: { d: { x: 1534236469 }, why: 'It returns 9646324351, which is above the limit. JavaScript can hold it. In a language with 32-bit numbers it would silently turn into some other number.' },
      learn: 'Moving the digits works. A result that is too large must be noticed.',
    },
    {
      name: 'Test it at the end', cx: ['O(digits)', 'O(1)'],
      say: 'Build the whole number as before, and compare it with the limits before it is returned.',
      code: ['function reverse(x) {', '  let rev = 0;', '  while (x !== 0) {', '    rev = rev * 10 + (x % 10);', '    x = Math.trunc(x / 10);', '  }', '  return rev > 2 ** 31 - 1 || rev < -(2 ** 31) ? 0 : rev;', '}'],
      extra: 'The answers are right. But the test comes too late: rev is already above the limit then. It needs a type with more than 32 bits, and the task does not allow one.',
      but: 'needs a wider number',
      learn: 'We must ask before we add a digit: will the new number still fit?',
    },
  ],
  best: { name: 'Test before each digit', cx: ['O(digits)', 'O(1)'] },
  see: () => [
    { note: 'We use two numbers. rest holds the digits that still have to move, rev holds the ones that have moved. rest % 10 reads the last digit of rest. Dividing by 10 without the fraction removes it.', panels: [digits('x = 1234, two digits have moved', ['', '', 1, 2], ['', '', 4, 3], { rest: { 3: 'on' } })] },
    { ask: { q: 'digit = 2 must go behind the 43. What makes a free place at the end of 43?', right: 'Multiply it by 10', wrong: ['Add 10 to it', 'Multiply it by the digit'] },
      note: '43 × 10 is 430, and 430 + 2 is 432. So one push is rev × 10 + digit. This is the only step where rev grows, so only here it can become too large.', panels: [digits('after the push', ['', '', '', 1], ['', 4, 3, 2], { rev: { 3: 'hit' } })] },
    { ask: { q: 'To keep the numbers short, take a small machine whose largest number is MAX = 127. rev is 12. Which digits can still be pushed?', right: '0 to 7', wrong: ['0 to 9', 'None'], show: [T('MAX = 127', ['rev', 'digit', 'new rev'], [['', [12, '?', '12?'], { 1: 'on' }]])] },
      note: '127 still fits and 128 does not. So the test needs both, rev and the digit that comes next.', panels: [T('MAX = 127', ['rev', 'digit', 'new rev'], [['fits', [12, 7, 127], { 2: 'hit' }], ['too large', [12, 8, 128], { 2: 'bad' }]])] },
    { ask: { q: 'Our small machine cannot hold 128, not even inside a test. Which test is right for every rev and never makes a number above 127?', right: 'rev > (127 − digit) / 10', wrong: ['rev × 10 + digit > 127', 'rev × 10 > 127 − digit'] },
      note: 'All three ask the same thing. But rev × 10 can already be too large: with rev = 20 it is 200. So we move everything to the side of the limit, where numbers only get smaller. For 8 the test says 12 > 11.9, so it does not fit.', panels: [T('rev = 12', ['digit', '(127−digit)/10', '12 is larger'], [['fits', [7, 12, 'no'], { 2: 'hit' }], ['too large', [8, 11.9, 'yes'], { 2: 'bad' }]])] },
    { ask: { q: 'Back to 32 bits: MAX is 2147483647, and x has at most 10 digits. In which push can the test say "too large"?', right: 'Only in the tenth', wrong: ['In any push', 'In the ninth or the tenth'] },
      note: 'Any number with nine digits is below MAX. For x = 1534236469, rev is 964632435 before the tenth push, and the digit is 1. The test allows at most 214748364.6. So we return 0 and never build the large number.', panels: [T('before the tenth push', ['value'], [['rev', [964632435], { 0: 'bad' }], ['at most', ['214748364.6']]])] },
    { ask: { q: 'Now the sign. Take x = −123. To remove the last digit, someone writes Math.floor(−12.3). What comes out?', right: '−13', wrong: ['−12', '12'] },
      note: 'floor always goes down, and below −12.3 comes −13. The next digit would then be a 3 and not a 2. So rest starts as Math.abs(x), without the sign, and the minus comes back at the end.', panels: [T('x = −123', ['rest', 'next digit'], [['with minus', ['−13', '3'], { 0: 'bad', 1: 'bad' }], ['without', [12, 2], { 0: 'hit', 1: 'hit' }]])] },
  ],
  parts: [
    { name: 'Limit and start', lines: [2, 3], what: 'Set the limit. rest is x without its sign, and rev is empty.', why: 'One limit is enough for both signs. A turned number of exactly 2³¹ would need an x that is too large itself.' },
    { name: 'Take one digit', lines: [4, 6], what: 'Read the last digit of rest and remove it.', why: 'The last digit of x must become the first digit of the result.' },
    { name: 'Will it fit?', lines: [7, 7], what: 'If rev is above (MAX − digit) / 10, return 0.', why: 'This is the question "is rev × 10 + digit above MAX?", asked without building that number.' },
    { name: 'Push the digit', lines: [8, 8], what: 'Multiply rev by 10 and add the digit.', why: 'A 0 pushed first leaves rev at 0. So zeroes at the end of x disappear by themselves.' },
    { name: 'The sign again', lines: [10, 10], what: 'Return −rev if x was negative.', why: 'We worked without the sign. JavaScript has room for 2³¹, the positive form of −2³¹. Java and C do not: test for this input first and return 0.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What do the two numbers start with?', wrong: ['let rest = x, rev = 0;'], why: ['For a negative x, rest > 0 is false at once. The loop never runs and the answer is 0.'] },
      { line: 7, q: 'When is there no room for the next digit?', wrong: ['if (rev > MAX) return 0;', 'if (rev > MAX - digit) return 0;'], why: ['rev is still small before the push. 964632435 passes the test, and then the push builds 9646324351.', 'This forgets that the push also multiplies by 10. It leaves room for the digit only.'] },
      { line: 8, q: 'How does the digit get into rev?', wrong: ['rev = rev + digit * 10;', 'rev += digit;'], why: ['The digit must stand behind rev, so rev has to move one place. Here the digit is moved instead.', 'This only adds the digits up. 1234 would give 10.'] },
    ],
  },
  say: [
    'I take the last digit with modulo 10 and push it onto the result: times 10, plus the digit.',
    'The push can go over the 32-bit limit, so I test before it. I compare the result with the limit minus the digit, divided by 10.',
    'That way no push builds a number above the limit. If the digit does not fit, I return 0.',
    'I work without the sign and put it back at the end. It takes one round per digit, at most 10, and O(1) space.',
  ],
});

// ---------------------------------------------------------------- 149
// Points from 0 to 4 in both directions; y grows upwards. The number in a circle is the index of the point.
const plane = (label, pts, cls, edges) => GR(label, pts.map(([x, y], i) => ({ id: i, v: i, x: x / 4, y: 0.94 * (1 - y / 4), c: cls[i] || '', lab: `${x},${y}` })), edges.map(([a, b, c = '']) => ({ a, b, c })));
const PT = [[0, 0], [2, 1], [1, 2], [4, 2], [2, 4]], MID = [[2, 2], [3, 4], [1, 0]];

DSA.lesson(149, {
  hand: {
    ask: 'One straight line, as many of these points as possible. How many points lie on it?',
    why: '(0, 0), (2, 1) and (4, 2) lie on one line: each step goes 2 right and 1 up. No line has four of the points.',
    wrong: [
      [2, 'Any two points lie on a line, so 2 is the least you can get. But (0, 0), (2, 1) and (4, 2) share one.'],
      [5, 'Two lines with three points each cover all five. But the task asks for the points on one single line.'],
    ],
  },
  ideas: [
    {
      name: 'Every pair, every point', cx: ['O(n³)', 'O(1)'],
      say: 'Two points fix a line. So take every pair, and count how many points lie on its line.',
      code: ['function maxPoints(points) {', '  const n = points.length;', '  let best = 1;', '  for (let i = 0; i < n; i++)', '    for (let j = i + 1; j < n; j++) {', '      const [ax, ay] = points[i], [bx, by] = points[j];', '      let on = 0;', '      for (const [x, y] of points)', '        if ((bx - ax) * (y - ay) === (by - ay) * (x - ax)) on++;', '      best = Math.max(best, on);', '    }', '  return best;', '}'],
      slow: { steps: n => n * n * n, why: 'A line with many points is counted again for every pair on it. Each time all points are tested.' },
      learn: 'Hold one point fixed. Then each other point names a line by its direction alone.',
    },
    {
      name: 'Count the slopes', cx: ['O(n²)', 'O(n)'],
      say: 'The slope is the step up divided by the step to the right: dy / dx. For each fixed point, count equal slopes in a map.',
      code: ['function maxPoints(points) {', '  let best = 1;', '  for (let i = 0; i < points.length; i++) {', '    const count = new Map();', '    for (let j = i + 1; j < points.length; j++) {', '      const dx = points[j][0] - points[i][0], dy = points[j][1] - points[i][1];', '      const slope = dy / dx;', '      count.set(slope, (count.get(slope) || 0) + 1);', '      best = Math.max(best, count.get(slope) + 1);', '    }', '  }', '  return best;', '}'],
      fails: { d: { points: [[2, 0], [2, 5], [2, -3]] }, why: 'All three points stand on a vertical line, so dx is 0. 5 / 0 gives Infinity and −3 / 0 gives −Infinity. One line gets two different keys.' },
      learn: 'The counting is right. The key must be exact and the same for every point of a line.',
    },
  ],
  best: { name: 'Count exact directions', cx: ['O(n² log m)', 'O(n)'], steps: n => n * n },
  sizes: { of: 'points', n: [10, 100, 300] },
  see: () => [
    { note: 'Point 0 is fixed. Every line that we look at now goes through it. So a line is known by its direction from point 0. Points 1 and 3 lie in the same direction, and points 2 and 4 in another one.', panels: [plane('the lines through point 0', PT, { 0: 'on', 1: 'sel', 3: 'sel', 2: 'r2', 4: 'r2' }, [[0, 1], [1, 3], [0, 2], [2, 4]])] },
    { ask: { q: 'dx is the step right, dy the step up. Point 1 has dx = 2, dy = 1. Point 3 has dx = 4, dy = 2. How do both get the same key?', right: 'Divide 4 and 2 by their common factor 2', wrong: ['Subtract the first step from the second', 'Use dx + dy as the key'] },
      note: 'The largest number that divides both steps is their gcd. After dividing by it, the pair is as small as it can be with whole numbers. All points in one direction get the same pair.', panels: [T('steps from point 0', ['dx', 'dy', 'gcd', 'key'], [['point 1', [2, 1, 1, '2,1'], { 3: 'sel' }], ['point 2', [1, 2, 1, '1,2'], { 3: 'r2' }], ['point 3', [4, 2, 2, '2,1'], { 3: 'sel' }], ['point 4', [2, 4, 2, '1,2'], { 3: 'r2' }]])] },
    { ask: { q: 'The map count now says "2,1" → 2. How many points lie on this line?', right: '3', wrong: ['2', '4'] },
      note: 'The map counts the points seen from point 0, and not point 0 itself. So the best count of this round, called most, gets + 1 at the end.', panels: [plane('2 points in the map, and point 0', PT, { 0: 'hit', 1: 'hit', 3: 'hit' }, [[0, 1], [1, 3]])] },
    { ask: { q: 'Another example: the fixed point 0 stands in the middle. Point 1 is at the steps 1, 2 and point 2 at the steps −1, −2. The gcd is 1 both times. What is still wrong?', right: 'One line gets two different keys', wrong: ['These points lie on two different lines', 'The gcd should be −1 for point 2'], show: [plane('the fixed point in the middle', MID, { 0: 'on' }, [[0, 1], [0, 2]])] },
      note: 'A line goes on in both directions. So we choose one sign: if dx is negative, flip both signs. Then −1, −2 becomes 1, 2. We never flip only one of them, because 1, −2 is a line that falls.', panels: [T('steps from point 0', ['dx', 'dy', 'key'], [['point 1', [1, 2, '1,2'], { 2: 'sel' }], ['point 2', ['−1', '−2', '1,2'], { 2: 'sel' }]])] },
    { note: 'A vertical line has dx = 0. The gcd of 0 and 5 is 5, so the steps 0, 5 become 0, 1. The steps 0, −3 become 0, −1. dx cannot choose the sign here, so dy does: a negative dy is flipped. Both keys are "0,1".', panels: [T('the vertical line from before, [2, 0] is fixed', ['dx', 'dy', 'reduced', 'key'], [['above', [0, 5, '0,1', '0,1'], { 3: 'sel' }], ['below', [0, '−3', '0,−1', '0,1'], { 3: 'sel' }]])] },
    { ask: { q: 'Why not treat only vertical lines apart and keep dy / dx for the rest? Here are two different slopes with large steps. What does JavaScript say when it compares the two decimals?', right: 'They are equal', wrong: ['The first one is smaller', 'The second one is smaller'], show: [T('two slopes, not the same', ['dy', 'dx'], [['A', [999999999, 1000000000]], ['B', [1000000000, 1000000001]]])] },
      note: 'A decimal has room for about 16 digits, and these two differ only after that. With the small coordinates of this task it would still work. But a pair of whole numbers is exact for any size, so you need not prove anything.', panels: [T('dy / dx as a decimal', ['dy / dx'], [['A', [999999999 / 1000000000], { 0: 'bad' }], ['B', [1000000000 / 1000000001], { 0: 'bad' }]])] },
    { ask: { q: 'Next, point 1 is fixed, with a new empty map. We look at later points only, so the line through 0, 1 and 3 gets only 2. Why is that no problem?', right: 'Point 0 has counted it in full', wrong: ['The + 1 makes up for point 0', 'Point 3 will count it again later'], show: [plane('the round of point 1', PT, { 0: 'out', 1: 'on', 3: 'sel' }, [[1, 3]])] },
      note: 'Each line is complete in the round of its first point. best keeps the largest result of all rounds. The map must be new each time: the same direction from another point can be another line beside the first.', panels: [plane('counted in the round of point 0', PT, { 0: 'hit', 1: 'hit', 3: 'hit' }, [[0, 1], [1, 3]])] },
  ],
  parts: [
    { name: 'Tools', lines: [2, 3], what: 'gcd finds the largest common divisor. best is the best line so far.', why: 'gcd(a, b) is the same as gcd(b, a % b). For 4 and 2: gcd(4, 2) = gcd(2, 0) = 2. The numbers shrink fast.' },
    { name: 'Fix one point', lines: [4, 6], what: 'Take each point as the fixed one, with a new map and most = 0.', why: 'A direction names one line only together with a point it goes through.' },
    { name: 'Steps to a later point', lines: [7, 9], what: 'Compute dx and dy from the fixed point to each later point.', why: 'Earlier points were fixed before, so their lines are already counted.' },
    { name: 'One key per line', lines: [10, 13], what: 'Divide by the gcd, choose the sign, and join both numbers to a text.', why: 'The points are all different, so the gcd is never 0. A Map compares texts by what they say.' },
    { name: 'Count', lines: [14, 15], what: 'Add 1 to this direction and keep the largest count.', why: 'Equal keys mean the same line through the fixed point.' },
    { name: 'Compare and return', lines: [17, 19], what: 'Add 1 for the fixed point, and keep the best of all rounds.', why: 'A single point has no later point. most stays 0 and the answer is 1.' },
  ],
  build: {
    gaps: [
      { line: 12, q: 'How does a line get only one sign?', wrong: ['if (dx < 0) { dx = -dx; dy = -dy; }', 'dx = Math.abs(dx); dy = Math.abs(dy);'], why: ['On a vertical line dx is 0, so nothing is flipped. Up and down keep the keys "0,1" and "0,-1".', 'This mixes two lines. The steps 1, 2 go up and 1, −2 go down, but both would get "1,2".'] },
      { line: 13, q: 'What is the key in the map?', wrong: ['const key = [dx, dy];', 'const key = dx + dy;'], why: ['A Map compares arrays by identity. Each new array is a new key, so no direction is ever counted twice.', 'Different directions can have the same sum: 1, 2 and 2, 1 both give 3.'] },
      { line: 17, q: 'What do we keep after one round?', wrong: ['best = Math.max(best, most);', 'best = most + 1;'], why: ['The fixed point lies on the line too, but the map never counted it.', 'This forgets the rounds before. The last point has no later points, so the answer is always 1.'] },
    ],
  },
  say: [
    'I fix one point. Every line through it is known by its direction, so I count the other points by direction in a map.',
    'I do not store the slope as a decimal. A vertical line divides by zero, and very large steps can round to the same number. I store dx and dy, divided by their gcd.',
    'Opposite steps are the same line, so I flip the signs until dx is positive, or dy for a vertical line.',
    'The best count plus the fixed point is the result of one round. Later points are enough, because the first point of a line counts it in full.',
    'All pairs take O(n²) time, times a small log for the gcd. The map needs O(n) space.',
  ],
});
})();
