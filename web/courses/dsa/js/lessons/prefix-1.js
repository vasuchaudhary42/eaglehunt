// Full lessons for js/problems/prefix-1.js. See section 3d of the dsa-course skill.
(() => {
// A walk over an array: the values, and under each value the running number after it. The first column is the start, before any value.
// cv and ct colour the values (by index) and the running numbers (0 is the start, i + 1 belongs to index i).
const walk = (label, name, vals, totals, cv = {}, ct = {}) => G(label, [
  [{ v: '', c: 'none' }, ...vals.map((v, i) => ({ v, c: cv[i] || '' }))],
  totals.map((v, i) => ({ v, c: ct[i] || '' })),
], { rh: ['value', name], ch: ['start', ...vals.map((_, i) => i)] });

// ---------- 1732 ----------
const GAIN = [-5, 1, 5, 0, -7];
const path = (label, alts, ca, cg = {}) => G(label, [
  [{ v: '', c: 'none' }, ...GAIN.map((v, i) => ({ v, c: cg[i] || '' }))],
  alts.map((v, i) => ({ v, c: ca[i] || '' })),
], { rh: ['change', 'altitude'], ch: ['point 0', 1, 2, 3, 4, 5] });

DSA.lesson(1732, {
  hand: {
    ask: 'You start at altitude 0, and these are the changes along the path. What is the highest altitude?',
    why: 'The altitudes are 0, −5, −4, 1, 1 and −6. The highest of these six points is 1.',
    wrong: [
      [5, '5 is the largest single change. But that step starts at altitude −4, so it ends only at altitude 1.'],
      [6, 'This is the climb from the lowest point: 1 + 5. An altitude is measured from the start, not from the lowest point.'],
      [-6, 'This is the altitude at the end of the path. The highest point can come earlier.'],
    ],
  },
  ideas: [
    {
      name: 'List after each change', cx: ['O(n)', 'O(n)'],
      say: 'Add the changes one by one. Put the altitude after each change into a list, and take the largest one.',
      code: ['function largestAltitude(gain) {', '  const alts = [];', '  let alt = 0;', '  for (const g of gain) {', '    alt += g;', '    alts.push(alt);', '  }', '  return Math.max(...alts);', '}'],
      fails: { d: { gain: [-4, -2] }, why: 'The path only goes down, so the start is the highest point. But the list holds only −4 and −6. Nobody put the start into it.' },
      learn: 'The start is a point too. With n changes there are n + 1 altitudes, and the first one is 0.',
    },
    {
      name: 'List with the start', cx: ['O(n)', 'O(n)'],
      say: 'Put 0 into the list first. Each new altitude is the last one in the list plus the next change.',
      code: ['function largestAltitude(gain) {', '  const alts = [0];', '  for (const g of gain) alts.push(alts[alts.length - 1] + g);', '  return Math.max(...alts);', '}'],
      extra: 'It is right and fast. But it stores every altitude of the path, and at the end only one of them is the answer.',
      learn: 'Before you keep a list, ask which of its values will be read again.',
    },
  ],
  best: { name: 'Two numbers', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'This is the full list. Each altitude is the one on its left plus the change above it. Now let us see how much of it we really need.', panels: [path('the changes and all the altitudes', [0, -5, -4, 1, 1, -6], {})] },
    { ask: { q: 'We stand at point 3 and want the altitude of point 4. Which altitudes must we still know?', right: 'Only the one of point 3', wrong: ['All of them, back to the start', 'The ones of point 0 and point 3'], show: [path('we stand at point 3', [0, -5, -4, 1, '?', ''], { 3: 'on' }, { 3: 'on' })] },
      note: 'The altitude 1 already contains every change before it. So 1 + 0 = 1, and the older altitudes are not needed to go on. One variable, alt, is enough.', panels: [path('only the last altitude is used', [0, -5, -4, 1, 1, ''], { 0: 'out', 1: 'out', 2: 'out', 3: 'sel', 4: 'on' }, { 3: 'on' })] },
    { ask: { q: 'We forget the old altitudes. But one of them may be the highest. What do we keep so that we do not lose it?', right: 'One number: the highest so far', wrong: ['The largest change so far', 'The whole list, to search it at the end'] },
      note: 'A second variable, best, starts at 0 for the start point. At points 1 and 2 we are below 0, so best stays 0. At point 3 it becomes 1.', panels: [path('best moves from point 0 to point 3', [0, -5, -4, 1, '', ''], { 0: 'sel', 1: 'pre', 2: 'pre', 3: 'hit' }), G('the two numbers at point 3', [[{ v: 1, c: 'on' }, { v: 1, c: 'hit' }]], { ch: ['alt', 'best'] })] },
    { ask: { q: 'The last change is −7, the longest step of the whole path. Can it change the answer?', right: 'No, a step down never makes a new highest point', wrong: ['Yes, the answer is where the path ends', 'Yes, the longest step decides'] },
      note: 'alt falls to −6, but best still says 1. The two variables have two jobs: alt moves up and down with the path, and best only goes up.', panels: [path('the path ends at −6', [0, -5, -4, 1, 1, -6], { 3: 'hit', 5: 'on' }, { 4: 'on' }), G('the two numbers at point 5', [[{ v: -6, c: 'on' }, { v: 1, c: 'hit' }]], { ch: ['alt', 'best'] })] },
  ],
  parts: [
    { name: 'Stand at the start', lines: [2, 2], what: 'Set both numbers to 0.', why: 'The start is the first point, so it is also the highest one so far.' },
    { name: 'Go to the next point', lines: [3, 4], what: 'Add one change to the current altitude.', why: 'A change is measured from the point before it, and alt holds exactly that point.' },
    { name: 'Keep the highest', lines: [5, 5], what: 'Compare the new altitude with the best one.', why: 'In the next round alt is overwritten, so this is the last chance to remember it.' },
    { name: 'Answer', lines: [7, 7], what: 'Return best.', why: 'By now every point was compared once, the start included.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What do we know before the first change?', wrong: ['let alt = 0, best = -Infinity;', 'let alt = 0, best = gain[0];'], why: ['Now the start is not counted. When the path only goes down, the answer must be 0.', 'This is the altitude of point 1. Point 0 is missing, and it may be higher.'] },
      { line: 4, q: 'How do we get the altitude of the next point?', wrong: ['alt = g;', 'alt = Math.max(alt, alt + g);'], why: ['g is only the change. The altitude we had before it is lost.', 'The path may go down. This line ignores every step down.'] },
      { line: 5, q: 'What do we remember at this point?', wrong: ['best = Math.max(best, g);', 'best = alt;'], why: ['This finds the largest change, not the highest altitude.', 'This keeps the last altitude. A higher one from earlier is overwritten.'] },
    ],
  },
  say: [
    'The array holds changes, so I add them up to get the altitude of each point.',
    'The start has altitude 0 and counts as a point. That is why my best value starts at 0.',
    'I do not need a list. The next altitude needs only the current one, and the answer needs only the highest so far.',
    'One pass with two variables: O(n) time and O(1) space.',
  ],
});

// ---------- 724 ----------
// The array cut at index i: left side, the value itself, right side; and the sums as one row.
const cut = (label, nums, i) => A(label, nums, { cls: x => (x < i ? 'sel' : x === i ? 'on' : 'r2'), ptrs: [{ n: 'i', i, c: 'p1' }] });
const sums = (l, x, r, t, c = '') => G('the sums', [[{ v: l, c: 'sel' }, { v: x, c: 'on' }, { v: r, c: c || 'r2' }, { v: t, c: '' }]], { ch: ['left', 'value at i', 'right', 'total'] });
const PIV = [1, 7, 3, 6, 5, 6];

DSA.lesson(724, {
  hand: {
    ask: 'At which index is the sum on the left equal to the sum on the right?',
    why: 'Left of index 3 stand 1 + 7 + 3 = 11. Right of it stand 5 + 6 = 11. The 6 at index 3 belongs to neither side.',
    wrong: [
      [6, 'This is the value at the pivot. The task asks for its index.'],
      [-1, 'This counts the 6 at index 3 on the right side, 11 against 17. The value at the index belongs to neither side.'],
    ],
  },
  ideas: [
    {
      name: 'Add up both sides', cx: ['O(n²)', 'O(1)'],
      say: 'Take each index in turn. Add up everything before it, add up everything after it, and compare.',
      code: ['function pivotIndex(nums) {', '  for (let i = 0; i < nums.length; i++) {', '    let left = 0, right = 0;', '    for (let j = 0; j < i; j++) left += nums[j];', '    for (let j = i + 1; j < nums.length; j++) right += nums[j];', '    if (left === right) return i;', '  }', '  return -1;', '}'],
      slow: { steps: n => n * n, why: 'Each index reads the whole array again. But the left side of the next index is almost the same as this one: it has just one value more.' },
      learn: 'One step to the right moves one value. So a sum can be updated, not built again.',
    },
    {
      name: 'Two lists of sums', cx: ['O(n)', 'O(n)'],
      say: 'Build all left sums in one walk from the left, and all right sums in one walk from the right. Then compare them index by index.',
      code: ['function pivotIndex(nums) {', '  const n = nums.length, left = Array(n).fill(0), right = Array(n).fill(0);', '  for (let i = 1; i < n; i++) left[i] = left[i - 1] + nums[i - 1];', '  for (let i = n - 2; i >= 0; i--) right[i] = right[i + 1] + nums[i + 1];', '  for (let i = 0; i < n; i++) if (left[i] === right[i]) return i;', '  return -1;', '}'],
      extra: 'It is right and fast. But it stores two sums for each index, although each pair is compared only once.',
      learn: 'Left sum, value and right sum always make the same total.',
    },
  ],
  best: { name: 'Total and left sum', cx: ['O(n)', 'O(1)'], steps: n => 2 * n }, sizes: { of: 'values', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'The total of all values is 28. At index 1, the left sum is 1 and the value is 7. What do we know about the right sum?', right: 'It is 28 − 1 − 7 = 20', wrong: ['It is 28 − 1 = 27', 'Nothing, until we add up the right side'], show: [cut('index 1 cuts the array into three parts', PIV, 1), sums(1, 7, '?', 28)] },
      note: 'Three parts make the total. Two of them are known, so the third one needs no loop. Check it: 3 + 6 + 5 + 6 = 20.', panels: [cut('index 1 cuts the array into three parts', PIV, 1), sums(1, 7, 20, 28)] },
    { ask: { q: 'Now i moves from 1 to 2. What happens to the 7?', right: 'It joins the left side', wrong: ['It goes to the right side', 'It belongs to neither side from now on'] },
      note: 'The left sum becomes 1 + 7 = 8. The right sum follows from it: 28 − 8 − 3 = 17. The total never changes, so the left sum is the only number we carry along.', panels: [cut('the 7 is now on the left', PIV, 2), sums(8, 3, 17, 28)] },
    { note: 'One more step: the 3 joins the left side. Left is 11 and right is 28 − 11 − 6 = 11. They are equal, so the answer is index 3. We walk from the left, so the first match is the leftmost one.', panels: [cut('both sides are equal', PIV, 3), sums(11, 6, 11, 28, 'hit')] },
    { ask: { q: 'Here is another array. At index 1, left is 5 and right is only 1. May we stop, because left is already too big?', right: 'No, left can still become smaller', wrong: ['Yes, left only grows from here on', 'Yes, the pivot must be before index 1'], show: [cut('another array', [5, 1, -3, 1, 3], 1), sums(5, 1, 1, 7)] },
      note: 'The −3 pulls the left sum down again: 5 + 1 − 3 = 3. At index 3 both sides are 3. With negative values we must check every index until one fits.', panels: [cut('the sides meet later', [5, 1, -3, 1, 3], 3), sums(3, 1, 3, 7, 'hit')] },
  ],
  parts: [
    { name: 'Total', lines: [2, 3], what: 'Add up all values once.', why: 'The total is what turns a left sum into a right sum.' },
    { name: 'Empty left side', lines: [4, 5], what: 'Start at index 0 with a left sum of 0.', why: 'Nothing stands before index 0. An empty side has the sum 0, so index 0 can be the pivot.' },
    { name: 'Compare', lines: [6, 6], what: 'Take the left sum and the value away from the total, and compare the rest with the left sum.', why: 'The rest is the right sum. This happens before the value joins the left side.' },
    { name: 'Move on', lines: [7, 7], what: 'Add the current value to the left sum.', why: 'For the next index this value stands on the left.' },
    { name: 'No pivot', lines: [9, 9], what: 'Return −1 after the loop.', why: 'Only now has every index been checked.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What is the left sum before the loop?', wrong: ['let left = nums[0];'], why: ['Nothing stands to the left of index 0. Now the first value is counted two times.'] },
      { line: 6, q: 'When is i the pivot?', wrong: ['if (left === total - left) return i;', 'if (left >= total - left - nums[i]) return i;'], why: ['The value at i is still inside this right sum. It belongs to neither side.', 'The two sums must be equal. A left sum that is bigger is not a pivot.'] },
      { line: 7, q: 'What changes before we go to the next index?', wrong: ['left = nums[i];', 'total -= nums[i];'], why: ['This forgets all the values before i. The left sum has to grow.', 'The left sum never grows here. The total must stay the sum of all values.'] },
    ],
  },
  say: [
    'For each index I need the sum on its left and the sum on its right.',
    'Adding them up again each time is O(n²). But left sum plus value plus right sum is always the total.',
    'So I add up the total once and carry only the left sum. The right sum is total minus left minus the value.',
    'I compare first and then add the value to the left sum. That is two passes, O(n) time and O(1) space.',
  ],
});

// ---------- 525 ----------
const BIN = [0, 1, 1, 0, 1, 1, 0], BAL = [0, -1, 0, 1, 0, 1, 2, 1];
const bal = (label, cv, ct) => walk(label, 'balance', BIN, BAL, cv, ct);

DSA.lesson(525, {
  hand: {
    ask: 'How long is the longest unbroken piece with as many 0s as 1s?',
    why: 'The first four values, 0, 1, 1, 0, have two of each. So do the last four. No longer piece has equal counts.',
    wrong: [
      [6, 'The array has three 0s, so you can make three pairs. But six values that stand next to each other hold only two 0s here.'],
      [2, 'A piece like 0, 1 has equal counts, but it is not the longest one.'],
    ],
  },
  ideas: [
    {
      name: 'Try every start', cx: ['O(n²)', 'O(1)'],
      say: 'Start a piece at each index and let it grow to the right. Count the 0s and the 1s. When the counts are equal, remember the length.',
      code: ['function findMaxLength(nums) {', '  let best = 0;', '  for (let i = 0; i < nums.length; i++) {', '    let zeros = 0, ones = 0;', '    for (let j = i; j < nums.length; j++) {', '      if (nums[j] === 0) zeros++; else ones++;', '      if (zeros === ones) best = Math.max(best, j - i + 1);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * n / 2, why: 'Each start counts the same values again. And we cannot stop early: a piece with unequal counts can become equal later.' },
      learn: 'Only the difference of the two counts matters. With a 1 as +1 and a 0 as −1, an equal piece adds up to 0.',
    },
  ],
  best: { name: 'First place of a balance', cx: ['O(n)', 'O(n)'], steps: n => n }, sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { note: 'We do not count again for each start. We keep one running balance from the beginning: +1 for a 1, −1 for a 0. Under each value you see the balance after it.', panels: [bal('one balance for the whole walk')] },
    { ask: { q: 'Two values are covered. The balance before them is 1, and after them it is 1 again. What do we know about the two values?', right: 'One is a 0 and one is a 1', wrong: ['Both are 1, like the balance', 'Nothing, until we uncover them'], show: [walk('index 3 and 4 are covered', 'balance', [0, 1, 1, '?', '?'], [0, -1, 0, 1, '?', 1], { 3: 'sel', 4: 'sel' }, { 3: 'on', 5: 'on' })] },
      note: 'A piece adds the balance at its end minus the balance just before it. Here that is 1 − 1 = 0, so the counts are equal. An equal piece ends here exactly when the current balance was there before.', panels: [bal('the piece between two equal balances', { 3: 'sel', 4: 'sel' }, { 3: 'hit', 5: 'hit' })] },
    { ask: { q: 'After index 6 the balance is 1 for the third time. We saw it after index 2 and after index 4. Which one do we use?', right: 'The one after index 2', wrong: ['The one after index 4', 'It does not matter'] },
      note: 'The earlier place gives the longer piece. It begins just after index 2, at index 3, so it has 6 − 2 = 4 values. For each balance we store only the first index, and we never write over it.', panels: [bal('the first place gives the longest piece', { 3: 'sel', 4: 'sel', 5: 'sel', 6: 'sel' }, { 3: 'hit', 5: 'out', 7: 'on' })] },
    { ask: { q: 'After index 3 the balance is 0. Where was the balance 0 for the first time?', right: 'At the start, before any value', wrong: ['After index 1', 'Nowhere: index 3 is the first place'] },
      note: 'The start stands one place before index 0, so we store balance 0 with index −1. The length is 3 − (−1) = 4. Without this entry, index 1 would be the first place of balance 0, and we would get only 3 − 1 = 2.', panels: [bal('a piece from the very beginning', { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'sel' }, { 0: 'hit', 2: 'out', 4: 'on' })] },
    { note: 'This is all we store after the full walk: one first index per balance. At each value we look up its balance once. A known balance gives a length, and a new balance is stored.', panels: [bal('the first place of each balance', {}, { 0: 'hit', 1: 'hit', 3: 'hit', 6: 'hit' }), G('the map', [[{ v: -1, c: 'hit' }, { v: 0, c: 'hit' }, { v: 2, c: 'hit' }, { v: 5, c: 'hit' }]], { rh: ['first index'], ch: ['balance 0', 'balance −1', 'balance 1', 'balance 2'] })] },
  ],
  parts: [
    { name: 'The start', lines: [2, 3], what: 'Store balance 0 at index −1. The balance and the best length begin at 0.', why: 'A piece that begins at index 0 needs a partner before the first value.' },
    { name: 'Update the balance', lines: [4, 5], what: 'Add 1 for a 1, take 1 away for a 0.', why: 'One number now says how far the two counts are apart.' },
    { name: 'Known balance', lines: [6, 6], what: 'If this balance was seen before, measure the distance to its first index.', why: 'Everything after that first index, up to i, adds up to 0.' },
    { name: 'New balance', lines: [7, 7], what: 'Otherwise store the balance with the index i.', why: 'The else keeps the first index safe. A later one can only give shorter pieces.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the best length.', why: 'It stays 0 when no balance ever comes back.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What does the map hold before the first value?', wrong: ['const first = new Map();', 'const first = new Map([[0, 0]]);'], why: ['Pieces that begin at index 0 have no partner now, so they are missed.', 'The start is before index 0. With 0 here, such pieces are one value too short.'] },
      { line: 5, q: 'How does the balance change?', wrong: ['bal += nums[i];'], why: ['A 0 must pull the balance down. Here it changes nothing, so a single 0 looks like an equal piece.'] },
      { line: 6, q: 'The balance is known. How long is the piece?', wrong: ['if (first.has(bal)) best = Math.max(best, i - first.get(bal) + 1);'], why: ['The piece begins one place after the stored index, so the difference is already the length.'] },
      { line: 7, q: 'When do we store the index?', wrong: ['first.set(bal, i);'], why: ['Without else, a later index writes over the first one. The pieces get shorter.'] },
    ],
  },
  say: [
    'I count a 1 as plus one and a 0 as minus one. Then I need the longest piece with the sum 0.',
    'I keep one running balance. If the same balance comes back, the values between add up to 0.',
    'For the longest piece I store only the first index of each balance in a map. Balance 0 is there from the beginning, at index minus one.',
    'Each value takes one lookup, so it is O(n) time. The map can hold n balances, so it is O(n) space.',
  ],
});

// ---------- 303 ----------
const RNG = [-2, 0, 3, -5, 2, -1], PRE = [0, -2, -2, 1, -4, -2, -3];
const range = (label, l, r, rest = '') => A(label, RNG, { cls: i => (i >= l && i <= r ? 'sel' : i < l ? rest : '') });

DSA.lesson(303, {
  pic: d => [A('nums', d.init[0]), L('the questions, in this order', d.ops.map(([, l, r]) => `sumRange(${l}, ${r})`))],
  hand: {
    ask: 'The object gets this array and then three questions. Which three answers are right?',
    why: 'Index 0 to 2: −2 + 0 + 3 = 1. Index 2 to 5: 3 − 5 + 2 − 1 = −1. All six values together: −3.',
    wrong: [
      [[-2, 0, -2], 'Here the value at the right index is left out. Both ends belong to the range.'],
      [[3, -4, -1], 'Here the value at the left index is left out. Both ends belong to the range.'],
    ],
  },
  ideas: [
    {
      name: 'Add on each question', cx: ['O(n) per question', 'O(1)'],
      say: 'Keep the array. When a question comes, walk from left to right and add the values.',
      code: ['class NumArray {', '  constructor(nums) {', '    this.nums = nums;', '  }', '  sumRange(left, right) {', '    let sum = 0;', '    for (let i = left; i <= right; i++) sum += this.nums[i];', '    return sum;', '  }', '}'],
      slow: { steps: n => n * n, why: 'One question is fine. But with 10,000 questions about 10,000 values, the same values are added again and again.' },
      learn: 'The array never changes. So do the adding once, before the first question.',
    },
    {
      name: 'Store every range', cx: ['O(1) per question', 'O(n²)'],
      say: 'Work out the sum of every possible range in the constructor. A question then only reads one cell of a table.',
      code: ['class NumArray {', '  constructor(nums) {', '    this.sum = nums.map(() => []);', '    for (let l = 0; l < nums.length; l++) {', '      let s = 0;', '      for (let r = l; r < nums.length; r++) this.sum[l][r] = s += nums[r];', '    }', '  }', '  sumRange(left, right) {', '    return this.sum[left][right];', '  }', '}'],
      extra: 'Now a question is fast. But 10,000 values have about 50 million ranges, and all of them must be built and stored.',
      learn: 'Store sums early, but only a few. We need a small set of sums that can answer every range.',
    },
  ],
  best: { name: 'Running totals', cx: ['O(1) per question', 'O(n)'], steps: n => 2 * n }, sizes: { of: 'values and questions', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'We want the sum from index 2 to 5. Say we already know that all six values make −3. Which values are too much in it?', right: 'Those at index 0 and 1', wrong: ['Those at index 0, 1 and 2', 'None, −3 is the answer'], show: [range('the range we want', 2, 5)] },
      note: 'The two values in front make −2 + 0 = −2. Take them away: −3 − (−2) = −1. So a range is one long sum minus the part in front of it.', panels: [range('the part in front is taken away', 2, 5, 'bad')] },
    { note: 'Both sums, the long one and the part in front, begin at index 0. There is only one such sum for each index. These six numbers can replace the table of all ranges.', panels: [A('nums', RNG), A('sum from index 0 to here', PRE.slice(1), { cls: i => (i === 5 ? 'on' : i === 1 ? 'bad' : '') })] },
    { ask: { q: 'Now the question is index 0 to 2. The long sum is 1. What do we take away?', right: 'Nothing, and that is the number 0', wrong: ['The sum at index 0, which is −2', 'The value at index 2'] },
      note: 'No value stands in front of index 0. To avoid a special case, we put one more total at the beginning: 0, the sum of no values. Then 1 − 0 = 1 works like every other question.', panels: [range('the range we want', 0, 2), A('pre, with a 0 at the beginning', PRE, { cls: i => (i === 3 ? 'on' : i === 0 ? 'bad' : '') })] },
    { ask: { q: 'With the extra 0, pre[i] is the sum of the first i values. Which two cells answer the range 2 to 5?', right: 'pre[6] and pre[2]', wrong: ['pre[5] and pre[2]', 'pre[5] and pre[1]'] },
      note: 'Up to index 5 there are six values, so the long sum is pre[6]. In front of index 2 there are two values, so that part is pre[2]. The answer is −3 − (−2) = −1.', panels: [range('the range we want', 2, 5, 'bad'), A('pre[6] minus pre[2]', PRE, { cls: i => (i === 6 ? 'on' : i === 2 ? 'bad' : '') })] },
  ],
  parts: [
    { name: 'The empty sum', lines: [2, 3], what: 'Start the list of totals with 0.', why: 'It is the part in front of a range that begins at index 0.' },
    { name: 'Totals, once', lines: [4, 5], what: 'Each new total is the last total plus the next value.', why: 'The constructor runs one time, so this work is not repeated for each question.' },
    { name: 'One subtraction', lines: [6, 8], what: 'Take the total up to right, minus the total before left.', why: 'The first total has right + 1 values, because indexes start at 0 and the right end is included.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What stands in the list before the first value?', wrong: ['this.pre = [];'], why: ['There is no last total to add to, so every sum becomes NaN, which means "not a number".'] },
      { line: 4, q: 'What do we store for each value?', wrong: ['for (const x of nums) this.pre.push(x);'], why: ['This copies the values. We need totals, so that the difference of two of them is a whole range.'] },
      { line: 7, q: 'Which two totals give the range?', wrong: ['return this.pre[right] - this.pre[left];', 'return this.pre[right + 1] - this.pre[left + 1];'], why: ['pre[right] stops just before the value at right, so that value is missing.', 'pre[left + 1] already contains the value at left, so it is taken away.'] },
    ],
  },
  say: [
    'There are many questions about an array that never changes, so I prepare it once in the constructor.',
    'I store running totals. The total at place i is the sum of the first i values, and the first total is 0.',
    'A range is the total up to its right end, minus the total before its left end.',
    'Building takes O(n) time and O(n) space. After that, each question is one subtraction, so O(1).',
  ],
});
})();
