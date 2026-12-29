// Full lessons for js/problems/prefix-2.js. See section 3d of the dsa-course skill.
(() => {
// Rows of cells that share their columns. rows: [[name, values, { column: class }], ...]; a value of null is a place that does not exist.
const table = (label, ch, rows) => G(label, rows.map(([, vals, c = {}]) => vals.map((v, i) => (v === null ? { v: '', c: 'none' } : { v, c: c[i] || '' }))), { rh: rows.map(r => r[0]), ch });
const idx = n => Array.from({ length: n }, (_, i) => i);
// A walk over an array: under each value the running number after it. The first column is the start, before any value.
const walk = (label, vals, cv, ...rows) => table(label, ['start', ...idx(vals.length)], [['value', [null, ...vals], cv], ...rows]);

// ---------- 238 ----------
const P4 = [1, 2, 3, 4];
const prod = (label, cv, ...rows) => table(label, idx(4), [['nums', P4, cv], ...rows]);

DSA.lesson(238, {
  hand: {
    ask: 'Each place gets the product of all the other values. Which output is right?',
    why: 'Without the 1: 2 × 3 × 4 = 24. Without the 2: 1 × 3 × 4 = 12. Without the 3: 1 × 2 × 4 = 8. Without the 4: 1 × 2 × 3 = 6.',
    wrong: [
      [[24, 24, 24, 24], 'This is the product of all four values. The value at the place itself must be left out.'],
      [[1, 1, 2, 6], 'This multiplies only the values on the left of each place. The values on the right belong to the product too.'],
    ],
  },
  ideas: [
    {
      name: 'Divide the product', cx: ['O(n)', 'O(1)'],
      say: 'Multiply all values once. Then divide by the value at each place to take it out again.',
      code: ['function productExceptSelf(nums) {', '  let all = 1;', '  for (const x of nums) all *= x;', '  return nums.map(x => all / x);', '}'],
      fails: { d: { nums: [2, 0, 3] }, why: 'The task forbids division, and here is a good reason. The 0 makes the whole product 0. For the middle place the code then divides 0 by 0, and the 6 cannot come back.' },
      learn: 'Do not multiply a value in and try to take it out later. Leave it out from the beginning.',
    },
    {
      name: 'Multiply the others', cx: ['O(n²)', 'O(1)'],
      say: 'For each place, walk over the array and multiply every value except the one at that place.',
      code: ['function productExceptSelf(nums) {', '  return nums.map((_, i) => {', '    let p = 1;', '    for (let j = 0; j < nums.length; j++) if (j !== i) p *= nums[j];', '    return p;', '  });', '}'],
      slow: { steps: n => n * n, why: 'Each place multiplies nearly the same values again. With 100,000 values that is 10 billion steps.' },
      learn: 'The other values are two groups: everything before the place and everything after it.',
    },
    {
      name: 'Two lists of products', cx: ['O(n)', 'O(n)'],
      say: 'One walk from the left stores the product before each place. One walk from the right stores the product after it. Then multiply the two.',
      code: ['function productExceptSelf(nums) {', '  const n = nums.length, left = Array(n).fill(1), right = Array(n).fill(1);', '  for (let i = 1; i < n; i++) left[i] = left[i - 1] * nums[i - 1];', '  for (let i = n - 2; i >= 0; i--) right[i] = right[i + 1] * nums[i + 1];', '  return nums.map((_, i) => left[i] * right[i]);', '}'],
      extra: 'It is right and fast. But it needs two more arrays, and each number in them is used for only one answer.',
      learn: 'Each stored product is used once. So perhaps we can use it at the moment we have it.',
    },
  ],
  best: { name: 'Two walks, one array', cx: ['O(n)', 'O(1) extra'], steps: n => 2 * n }, sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'Nothing stands on the left of index 0. Which left product must we write there?', right: '1', wrong: ['0', 'No number, the cell stays empty'], show: [prod('the products of everything on the left', { 0: 'on' }, ['left', ['?', 1, 2, 6], { 0: 'on' }])] },
      note: 'A 1 changes no product, so it is the right number for "no values". A 0 would make every later product 0, and an empty cell cannot be multiplied.', panels: [prod('both lists; each has a 1 where nothing is left to multiply', {}, ['left', [1, 1, 2, 6], { 0: 'hit' }], ['right', [24, 12, 4, 1], { 3: 'hit' }])] },
    { ask: { q: 'We walk to the right. The left product at index 2 is 2. How do we get the one at index 3?', right: '2 × 3, the value we just passed', wrong: ['2 × 4, the value at index 3', '1 × 2 × 3 × 4, all values so far'], show: [prod('the next left product is still open', { 2: 'sel', 3: 'on' }, ['left', [1, 1, 2, '?'], { 2: 'sel', 3: 'on' }])] },
      note: 'Going from index 2 to index 3, the 3 is now behind us, so it joins the left product: 6. The 4 at index 3 is not in it. So at each place we write first, and take its value in after that.', panels: [prod('one value joins at each step', { 2: 'sel', 3: 'on' }, ['left', [1, 1, 2, 6], { 2: 'sel', 3: 'hit' }])] },
    { ask: { q: 'We must create the array out for the answers anyway. What can it hold during the first walk?', right: 'The left products', wrong: ['A copy of nums', 'Nothing, no answer is known yet'] },
      note: 'Each left product is one half of an answer, and it already stands at the right place. So the list "left" is gone. Only the right half is missing.', panels: [prod('out holds half of each answer', {}, ['out', [1, 1, 2, 6], { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'pre' }])] },
    { ask: { q: 'Now we walk back from the end with one number, right = 1. We used it at index 3. What must happen before we go to index 2?', right: 'The 4 joins right', wrong: ['The 3 joins right', 'right is set back to 1'] },
      note: 'Seen from index 2, the 4 stands on the right. So right = 1 × 4 = 4, and out[2] = 2 × 4 = 8. The list "right" has become one number.', panels: [prod('right is 4 at index 2', { 2: 'on', 3: 'r2' }, ['right', ['', '', 4, 1], { 2: 'r2' }], ['out', [1, 1, 8, 6], { 0: 'pre', 1: 'pre', 2: 'hit', 3: 'hit' }])] },
    { note: 'It goes on in the same way. At index 1, right is 4 × 3 = 12, so out[1] = 1 × 12. At index 0, right is 12 × 2 = 24, so out[0] = 1 × 24.', panels: [prod('every answer has both halves', { 0: 'on', 1: 'r2', 2: 'r2', 3: 'r2' }, ['right', [24, 12, 4, 1], { 0: 'r2' }], ['out', [24, 12, 8, 6], { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'hit' }])] },
  ],
  parts: [
    { name: 'Prepare', lines: [2, 3], what: 'Create the answer array. The left product begins at 1.', why: 'Nothing stands before index 0, and 1 changes no product.' },
    { name: 'Walk right', lines: [4, 7], what: 'Write the left product, then take the value at i into it.', why: 'In this order, no place ever gets its own value.' },
    { name: 'Start at the other end', lines: [8, 8], what: 'The right product begins at 1.', why: 'Nothing stands after the last index.' },
    { name: 'Walk left', lines: [9, 12], what: 'Multiply the stored half by the right product, then take the value at i into the right product.', why: 'out[i] already holds the left half, so it is multiplied and not replaced.' },
    { name: 'Answer', lines: [13, 13], what: 'Return out.', why: 'After two walks, each place holds left half times right half.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'First walk: what do we write at place i?', wrong: ['out[i] = left * nums[i];', 'out[i] = nums[i];'], why: ['Now the value at i is part of its own answer.', 'The place needs the product of the values before it, not its own value.'] },
      { line: 6, q: 'What happens to the left product before the next place?', wrong: ['left = nums[i];'], why: ['This keeps only one value. All the values before it are lost.'] },
      { line: 10, q: 'Second walk: what happens at place i?', wrong: ['out[i] = right;', 'out[i] += right;'], why: ['This throws the left half away.', 'The two halves are parts of one product, so they are multiplied, not added.'] },
      { line: 11, q: 'What happens to the right product before the next place?', wrong: ['right *= out[i];', 'right = nums[i];'], why: ['out[i] is already a finished answer. Only the value at i joins the right product.', 'This keeps only one value. The values after it are lost.'] },
    ],
  },
  say: [
    'Each answer is the product of everything on the left times the product of everything on the right.',
    'I do not divide the full product, because a single 0 breaks that, and the task does not allow it.',
    'The first walk writes the left products into the answer array. The second walk comes from the right and multiplies in one running number.',
    'I always write first and then take the value in, so no value gets into its own answer.',
    'That is O(n) time, and O(1) extra space besides the answer.',
  ],
});

// ---------- 560 ----------
const K3 = [2, -2, 3, 1, 1], T3 = [0, 2, 0, 3, 4, 5];
const tot = (label, cv, ct, totals = T3) => walk(label, K3, cv, ['total', totals, ct]);

DSA.lesson(560, {
  call: (f, d) => f(d.a, d.k),
  hand: {
    ask: 'How many unbroken pieces of this array add up to exactly 3?',
    why: 'There are three: the piece 2, −2, 3, the single value 3, and the piece −2, 3, 1, 1.',
    wrong: [
      [1, 'This counts only the single value 3. Longer pieces can add up to 3 as well.'],
      [2, 'This takes 2, −2, 3 and the single 3, and then goes on behind them. But pieces may overlap, so −2, 3, 1, 1 counts too.'],
    ],
  },
  ideas: [
    {
      name: 'Sliding window', cx: ['O(n)', 'O(1)'],
      say: 'Let a window grow to the right. When its sum is larger than k, drop values on the left. Count each time the sum is k.',
      code: ['function subarraySum(a, k) {', '  let l = 0, sum = 0, count = 0;', '  for (let r = 0; r < a.length; r++) {', '    sum += a[r];', '    while (l <= r && sum > k) { sum -= a[l]; l++; }', '    if (sum === k) count++;', '  }', '  return count;', '}'],
      fails: { d: { a: [2, -2, 3, 1, 1], k: 3 }, why: 'At index 2 the window 2, −2, 3 has the sum 3 and is counted. The single 3 ends at the same place, but the window never gets that small. It shrinks only when the sum is too large.' },
      learn: 'With zeros and negative values, several pieces with the same end can fit. One window shows only one of them.',
    },
    {
      name: 'Try every start', cx: ['O(n²)', 'O(1)'],
      say: 'Start a piece at each index and let it grow to the end of the array. Count each time the sum is k.',
      code: ['function subarraySum(a, k) {', '  let count = 0;', '  for (let i = 0; i < a.length; i++) {', '    let sum = 0;', '    for (let j = i; j < a.length; j++) {', '      sum += a[j];', '      if (sum === k) count++;', '    }', '  }', '  return count;', '}'],
      slow: { steps: n => n * n / 2, why: 'It finds every piece. But each start adds up the same values again, and most of these sums are not k.' },
      learn: 'Fix the end of the piece. Then only one question is left: how many starts give the sum k?',
    },
  ],
  best: { name: 'Count earlier totals', cx: ['O(n)', 'O(n)'], steps: n => n }, sizes: { of: 'values', n: [10, 1000, 20000] },
  see: () => [
    { ask: { q: 'Under each value stands the total of all values up to it. What is the sum of the piece from index 1 to 4?', right: '5 − 2 = 3', wrong: ['5 − 0 = 5', 'We must add its values again'], show: [tot('the running totals', { 2: 'sel', 3: 'sel', 4: 'sel', 5: 'sel' })] },
      note: 'The total 5 holds all values. The total 2 holds only the part in front of the piece. Take it away and the piece is left. So each piece is one total minus an earlier total.', panels: [tot('a piece is the difference of two totals', { 2: 'sel', 3: 'sel', 4: 'sel', 5: 'sel' }, { 1: 'r2', 5: 'on' })] },
    { ask: { q: 'We are at index 2 and the total is 3. We want pieces with the sum k = 3 that end here. Which earlier total do we look for?', right: '0, because 3 − 0 = 3', wrong: ['3, because k is 3', '6, because 3 + 3 = 6'], show: [tot('we stand at index 2', { 3: 'on' }, { 3: 'on' }, [0, 2, 0, 3, '', ''])] },
      note: 'Current total minus earlier total must be k. We know two of these three numbers, so the third is fixed: 3 − 3 = 0. We do not try every start. We only ask if the total 0 was there before.', panels: [tot('the total we need is 0', { 3: 'on' }, { 0: 'hit', 2: 'hit', 3: 'on' }, [0, 2, 0, 3, '', '']), G('which earlier total gives k?', [[{ v: 3, c: 'on' }, { v: 3, c: '' }, { v: 0, c: 'hit' }]], { ch: ['total now (p)', 'k', 'needed (p − k)'] })] },
    { ask: { q: 'The total 0 stands there two times. What does that mean for the count?', right: 'Two pieces end at index 2', wrong: ['One piece ends there: the longer one', 'The 2 and the −2 cancel, so no piece'] },
      note: 'Cut after index 1, and the piece is the single 3. Cut at the start, and it is 2, −2, 3. So we store in a map how often each total appeared.', panels: [tot('each earlier 0 is one start', { 1: 'r2', 2: 'r2', 3: 'sel' }, { 0: 'hit', 2: 'hit', 3: 'on' }, [0, 2, 0, 3, '', '']), G('the map at index 2', [[{ v: 2, c: 'hit' }, { v: 1, c: '' }]], { rh: ['how often'], ch: ['total 0', 'total 2'] })] },
    { ask: { q: 'One of the two zeros is the start, before any value. Say we forget to put it into the map. Which piece do we lose at index 2?', right: 'The piece 2, −2, 3', wrong: ['The single value 3', 'No piece, the other 0 is enough'] },
      note: 'The piece 2, −2, 3 begins at index 0, so its earlier total is the one before any value: 0. No value of the array writes that total into the map. So we put it in ourselves: total 0, seen one time.', panels: [tot('the start belongs to the piece from index 0', { 1: 'sel', 2: 'sel', 3: 'sel' }, { 0: 'hit', 3: 'on' }, [0, 2, 0, 3, '', '']), G('the map before the first value', [[{ v: 1, c: 'hit' }]], { rh: ['how often'], ch: ['total 0'] })] },
    { note: 'At index 3 the total is 4. We need 4 − 3 = 1, and no total was 1. At index 4 the total is 5. We need 2, and the map says "one time". So count is 2 + 1 = 3.', panels: [tot('the last value finds the total 2', { 5: 'on', 2: 'sel', 3: 'sel', 4: 'sel' }, { 1: 'hit', 5: 'on' }), G('the map at index 4', [[{ v: 2, c: '' }, { v: 1, c: 'hit' }, { v: 1, c: '' }, { v: 1, c: '' }]], { rh: ['how often'], ch: ['total 0', 'total 2', 'total 3', 'total 4'] })] },
    { ask: { q: 'A small case: the array [1] with k = 0. We store the total 1 first, and then look up 1 − 0 = 1. What do we find?', right: 'The total we have just stored', wrong: ['Nothing, so the count stays 0', 'The total of the start'], show: [walk('one value, k = 0', [1], { 1: 'on' }, ['total', [0, 1], { 1: 'on' }])] },
      note: 'The code would count a piece that begins and ends at the same cut. It holds no value at all. So the order is: first look up, then store.', panels: [walk('a total must not find itself', [1], { 1: 'on' }, ['total', [0, 1], { 1: 'bad' }])] },
  ],
  parts: [
    { name: 'The start', lines: [2, 2], what: 'The map begins with total 0, seen one time.', why: 'A piece from index 0 has nothing in front of it. Its earlier total is 0.' },
    { name: 'Next total', lines: [3, 4], what: 'Add the value to the running total p.', why: 'p is now the sum of everything up to this place.' },
    { name: 'Count the starts', lines: [5, 5], what: 'Look up how often the total p − k appeared, and add that number.', why: 'Each of those places is the start of one piece that ends here.' },
    { name: 'Store this total', lines: [6, 6], what: 'Raise the counter of p by one.', why: 'It is for later values only, so it comes after the lookup.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the count.', why: 'Every piece has one last value, so it was counted one time, at that value.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What is in the map before the first value?', wrong: ['const seen = new Map(); let p = 0, count = 0;'], why: ['Pieces that begin at index 0 find no earlier total now. Even a single value equal to k can be missed.'] },
      { line: 5, q: 'How many pieces with sum k end here?', wrong: ['count += seen.get(k - p) || 0;', 'count += seen.has(p - k) ? 1 : 0;'], why: ['The current total minus the earlier one is k. So the earlier one is p − k, not k − p.', 'The same total can appear more than once. Each time is another start, and all of them count.'] },
      { line: 6, q: 'How do we store the current total?', wrong: ['seen.set(p, 1);', 'seen.set(x, (seen.get(x) || 0) + 1);'], why: ['If this total was there before, the old count is lost.', 'x is only the value. The lookup needs totals.'] },
    ],
  },
  say: [
    'A sliding window does not work here, because with negative values a longer piece can have a smaller sum.',
    'The sum of a piece is one running total minus an earlier one. So at each value I look for the earlier total p minus k.',
    'A map tells me how often each total appeared, because each time is a different start. Total 0 is in it from the beginning.',
    'I look up first and store after that, so no empty piece is counted.',
    'It is one lookup per value: O(n) time, and O(n) space for the map.',
  ],
});

// ---------- 974 ----------
const D5 = [4, 5, 0, -2, -3, 1], T5 = [0, 4, 9, 9, 7, 4, 5], R5 = [0, 4, 4, 4, 2, 4, 0];
const upTo = (list, n) => list.map((v, i) => (i <= n ? v : ''));
const counters = (label, vals, cls = {}) => table(label, ['remainder 0', 1, 2, 3, 4], [['how often', vals, cls]]);

DSA.lesson(974, {
  hand: {
    ask: 'How many unbroken pieces have a sum that 5 divides without a remainder?',
    why: 'Three pieces have the sum 5: the whole array, 5, and 5, 0. Two have the sum 0. Two have the sum −5. Together 7.',
    wrong: [
      [3, 'This counts only the pieces with the sum 5. The sums 0 and −5 can be divided by 5 as well.'],
      [5, 'This leaves out two pieces: those with the sum 0, or those with the sum −5. Both sums leave no remainder.'],
    ],
  },
  ideas: [
    {
      name: 'Try every start', cx: ['O(n²)', 'O(1)'],
      say: 'Start a piece at each index and let it grow. Count each time the sum can be divided by k.',
      code: ['function subarraysDivByK(nums, k) {', '  let ans = 0;', '  for (let i = 0; i < nums.length; i++) {', '    let sum = 0;', '    for (let j = i; j < nums.length; j++) {', '      sum += nums[j];', '      if (sum % k === 0) ans++;', '    }', '  }', '  return ans;', '}'],
      slow: { steps: n => n * n / 2, why: 'With 30,000 values there are about 450 million pieces, and the code looks at each of them.' },
      learn: 'A piece is one running total minus an earlier one. So count the pairs of totals whose difference k divides.',
    },
  ],
  best: { name: 'Count remainders', cx: ['O(n + k)', 'O(k)'], steps: n => n }, sizes: { of: 'values', n: [10, 1000, 30000] },
  see: () => [
    { note: 'Under each value stands the total of all values up to it. The piece from index 1 to 3 is 5 + 0 − 2 = 3. The totals say the same: 7 with the piece, 4 before it, and 7 − 4 = 3.', panels: [walk('a piece is the difference of two totals', D5, { 2: 'sel', 3: 'sel', 4: 'sel' }, ['total', T5, { 1: 'r2', 4: 'on' }])] },
    { ask: { q: 'After index 1 the total is 9, and k is 5. Which earlier totals would give a piece that 5 divides?', right: '4, 9, 14 and so on', wrong: ['0, 5, 10 and so on', 'Only 4, because 9 − 4 = 5'], show: [walk('the running totals', D5, { 2: 'on' }, ['total', upTo(T5, 2), { 2: 'on' }])] },
      note: 'The differences are 5, 0, −5 and so on, and 5 divides them all. We cannot look up so many totals one by one. But they share one thing: divide 4, 9 or 14 by 5, and the remainder is always 4.', panels: [walk('totals and what is left after dividing by 5', D5, { 2: 'on' }, ['total', upTo(T5, 2), { 2: 'on' }], ['remainder', upTo(R5, 2), { 1: 'hit', 2: 'hit' }])] },
    { ask: { q: 'Two totals have the same remainder. What do we know about their difference?', right: '5 divides it', wrong: ['It is exactly 5', 'It has the same remainder too'] },
      note: '9 is 5 + 4, and 4 is 0 + 4. The extra 4 is in both, so it goes away, and 5 is left. The start has another remainder, 0. There, 9 − 0 = 9, and 5 does not divide it. So the remainders alone decide.', panels: [walk('equal remainders, valid piece', D5, { 2: 'sel' }, ['total', upTo(T5, 2), { 1: 'r2', 2: 'on' }], ['remainder', upTo(R5, 2), { 0: 'out', 1: 'hit', 2: 'hit' }])] },
    { ask: { q: 'We go on to index 4, and the remainder is 4 again. How many valid pieces end here?', right: '3', wrong: ['1', '4'], show: [walk('we stand at index 4', D5, { 5: 'on' }, ['remainder', upTo(R5, 5), { 5: 'on' }])] },
      note: 'The remainder 4 stood there three times before, after index 0, 1 and 2. Each place is another start: 5, 0, −2, −3, then 0, −2, −3, then −2, −3. So we need only a counter for each remainder.', panels: [walk('three earlier places with remainder 4', D5, { 5: 'on' }, ['remainder', upTo(R5, 5), { 1: 'hit', 2: 'hit', 3: 'hit', 5: 'on' }]), counters('the counters before index 4 is stored', [1, 0, 1, 0, 3], { 4: 'hit' })] },
    { ask: { q: 'The last value brings the remainder to 0. Counter 0 says 1. Which piece does that 1 stand for?', right: 'The whole array', wrong: ['The single value 1', 'The single value 0'] },
      note: 'The 1 is the start, before any value. Its total is 0, so its remainder is 0. From there to here is the whole array, with the sum 5. Without that 1, no piece from index 0 would be found.', panels: [walk('from the start to the end', D5, { 1: 'sel', 2: 'sel', 3: 'sel', 4: 'sel', 5: 'sel', 6: 'sel' }, ['remainder', R5, { 0: 'hit', 6: 'on' }]), counters('the counters before index 5 is stored', [1, 0, 1, 0, 4], { 0: 'hit' })] },
    { ask: { q: 'Another array with k = 5 has the totals −2 and 3. JavaScript says that −2 % 5 is −2. Which counter should −2 use?', right: 'Counter 3', wrong: ['Counter 2, without the sign', 'A counter of its own, for −2'], show: [walk('a negative total', [-2, 5], { 1: 'on' }, ['total', [0, -2, 3], { 1: 'on', 2: 'on' }], ['remainder', [0, '?', 3], { 1: 'on' }])] },
      note: 'The piece between them is the 5, so −2 and 3 must meet in one counter. And they do fit: 3 is 3 more than 0, and −2 is 3 more than −5. So we add 5 to the negative remainder: −2 + 5 = 3.', panels: [walk('both totals use counter 3', [-2, 5], { 2: 'sel' }, ['total', [0, -2, 3], {}], ['remainder', [0, 3, 3], { 1: 'hit', 2: 'hit' }])] },
    { ask: { q: 'The code adds 5 every time, without asking for the sign. Then it takes % 5 once more. What is the second % 5 for?', right: 'It brings an 8 or a 9 back below 5', wrong: ['It turns −2 into 3', 'It is only there to be safe'], show: [table('three totals, step by step', ['total −2', 'total 3', 'total 9'], [['% 5', [-2, 3, 4]], ['+ 5', [3, 8, 9], { 0: 'on', 1: 'on', 2: 'on' }], ['% 5 again', ['?', '?', '?']]])] },
      note: 'Adding 5 repairs the −2, but it makes the 3 and the 4 too large. The second % 5 takes that 5 away again and leaves the repaired one as it is. Now every remainder is from 0 to 4, a real counter.', panels: [table('three totals, step by step', ['total −2', 'total 3', 'total 9'], [['% 5', [-2, 3, 4], { 0: 'bad' }], ['+ 5', [3, 8, 9]], ['% 5 again', [3, 3, 4], { 0: 'hit', 1: 'hit', 2: 'hit' }]])] },
  ],
  parts: [
    { name: 'The counters', lines: [2, 4], what: 'One counter for each remainder. Counter 0 begins at 1.', why: 'That 1 is the start, before any value. Its total is 0.' },
    { name: 'Next remainder', lines: [5, 6], what: 'Add the value to the last remainder, and bring the result into the range 0 to k − 1.', why: 'We do not need the full total. What we dropped was a multiple of k, and that never changes a later remainder.' },
    { name: 'Count the starts', lines: [7, 7], what: 'Add the counter of this remainder to the answer.', why: 'Each earlier place with this remainder is the start of a valid piece.' },
    { name: 'Store this one', lines: [8, 8], what: 'Raise the counter.', why: 'It comes after the count, so a place never forms a pair with itself.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the sum of all these counts.', why: 'Each valid piece was counted at its last value.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What do the counters know before the first value?', wrong: ['count[0] = 0;'], why: ['The start has total 0. Without it, pieces that begin at index 0 are missed.'] },
      { line: 6, q: 'How do we get the new remainder?', wrong: ['rem = (rem + x) % k;', 'rem = Math.abs(rem + x) % k;'], why: ['For a negative sum this gives a negative number, and there is no counter with that index.', 'Without its sign, −2 goes to counter 2. But it is 5 apart from 3, so it belongs to counter 3.'] },
      { line: 7, q: 'How many valid pieces end here?', wrong: ['ans += count[k - rem];', 'ans += count[rem] > 0 ? 1 : 0;'], why: ['We take one total away from the other, so the remainders must be equal. They do not have to add up to k.', 'Every earlier place with this remainder is another piece, not just one of them.'] },
    ],
  },
  say: [
    'The sum of a piece is the difference of two running totals.',
    'k divides that difference exactly when both totals leave the same remainder. So I keep only remainders.',
    'For each value I update the remainder, add how often I have seen it, and then raise its counter. Counter 0 starts at 1 for the empty start.',
    'In JavaScript the remainder of a negative number is negative, so I add k and take the remainder again.',
    'That is O(n + k) time and O(k) space.',
  ],
});

// ---------- 1094 ----------
const rides = (label, trips, hi, cls = []) => TM(label, trips.map(([n, a, b], i) => ({ a, b, c: cls[i] || '', lab: `${n} ${n === 1 ? 'person' : 'people'}, ${a} → ${b}` })), 0, hi);
const TR3 = [[2, 1, 5], [3, 5, 7], [1, 0, 3]];
const road = (label, ...rows) => table(label, ['point 0', 1, 2, 3, 4, 5, 6, 7], rows);

DSA.lesson(1094, {
  pic: d => [rides('the trips on the road', d.trips, Math.max(...d.trips.map(t => t[2]))), L('seats in the car (capacity)', [d.capacity])],
  hand: {
    ask: 'Can this car take both groups? Choose the right output.',
    why: 'From point 3 to point 5 both groups sit in the car. That is 2 + 3 = 5 people for 4 seats.',
    wrong: [
      [true, 'Each group alone fits into 4 seats. But their trips overlap from point 3 to point 5.'],
    ],
  },
  ideas: [
    {
      name: 'Fill in every point', cx: ['O(n × m)', 'O(m)'],
      say: 'Keep one number for each point of the road. For each trip, add its people at every point of the ride. Then look for a number above the capacity.',
      code: ['function carPooling(trips, capacity) {', '  const load = new Array(1001).fill(0);', '  for (const [num, from, to] of trips) {', '    for (let km = from; km < to; km++) load[km] += num;', '  }', '  return load.every(people => people <= capacity);', '}'],
      slow: { steps: n => n * 1000, why: 'A trip can be 1,000 points long. Then this one trip writes the same number 1,000 times. (n is the number of trips, m the length of the road.)' },
      learn: 'During a ride nothing happens. The number of people changes only where a group gets in or gets out.',
    },
  ],
  best: { name: 'Write only the changes', cx: ['O(n + m)', 'O(m)'], steps: n => 2 * n + 1000 }, sizes: { of: 'trips', n: [10, 100, 1000] },
  see: () => [
    { note: 'We use example 2, with 3 seats. Take only its first trip: 2 people from point 1 to point 5. The upper row is the load at each point. The lower row says how the load changes there: two writes, not four.', panels: [rides('one trip', TR3.slice(0, 1), 7, ['on']), road('load and change', ['load', [0, 2, 2, 2, 2, 0, 0, 0], { 1: 'sel', 2: 'sel', 3: 'sel', 4: 'sel' }], ['change', [0, '+2', 0, 0, 0, '−2', 0, 0], { 1: 'on', 5: 'on' }])] },
    { ask: { q: 'Say we store only the row of changes. How do we get the load at point 3 back?', right: 'Add the changes from point 0 to point 3', wrong: ['Read the change at point 3', 'Add the changes from point 3 to the end'] },
      note: '0 + 2 + 0 + 0 = 2. People who got in earlier are still in the car, so the sum carries them along. One walk over the road gives all loads.', panels: [road('the running sum gives the load', ['change', [0, '+2', 0, 0, 0, '−2', 0, 0], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'sel' }], ['load', ['', '', '', 2, '', '', '', ''], { 3: 'hit' }])] },
    { ask: { q: 'The second group, 3 people, gets in at point 5. The first 2 people get out there. What is the change at point 5 now?', right: '+1', wrong: ['+3', '+5'] },
      note: '−2 and +3 make +1. The 2 seats are free before the 3 people sit down. This works because "out" is written at point 5 itself, not at the point after it.', panels: [rides('two trips meet at point 5', TR3.slice(0, 2), 7, ['pre', 'on']), road('both changes in one cell', ['change', [0, '+2', 0, 0, 0, '+1', 0, '−3'], { 5: 'hit', 7: 'on' }])] },
    { ask: { q: 'The third trip starts at point 0, before the others. What must we do with the list of trips because of that?', right: 'Nothing, each change goes to its own point', wrong: ['Sort it by the point where people get in', 'Start again and write this trip first'] },
      note: 'We write +1 at point 0 and −1 at point 3. The array is in the order of the road, so the order of the list does not matter.', panels: [rides('all three trips', TR3, 7, ['pre', 'pre', 'on']), road('all changes are written', ['change', ['+1', '+2', 0, '−1', 0, '+1', 0, '−3'], { 0: 'on', 3: 'on' }])] },
    { note: 'Now, with all trips written, walk along the road once. The load goes up to 3 but never above 3, so the answer is true. Checking earlier makes no sense: a later trip may still add people.', panels: [road('one walk, one check at each point', ['change', ['+1', '+2', 0, '−1', 0, '+1', 0, '−3']], ['load', [1, 3, 3, 2, 2, 3, 3, 0], { 1: 'hit', 2: 'hit', 5: 'hit', 6: 'hit' }])] },
  ],
  parts: [
    { name: 'The road', lines: [2, 4], what: 'Find the last point where people get out. Make one cell for each point, all 0.', why: 'Points are counted from 0, so a cell for the last point means last + 1 cells. In many languages a write past the end crashes.' },
    { name: 'Write the changes', lines: [5, 8], what: 'For each trip, add its people at the start and take them away at the end.', why: 'Two writes are enough, however long the ride is.' },
    { name: 'Drive along the road', lines: [9, 11], what: 'Add up the changes, point by point.', why: 'The running sum is the number of people in the car at this point.' },
    { name: 'Check', lines: [12, 12], what: 'Stop with false when there are more people than seats.', why: 'One point with too many people is enough to say no.' },
    { name: 'It fits', lines: [14, 14], what: 'Return true after the last point.', why: 'Every point was checked, and none had too many people.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'Where do the people leave the count?', wrong: ['diff[to + 1] -= num;', 'diff[to - 1] -= num;'], why: ['At the point "to" their seats are already free for others. Here they stay one point too long.', 'They still sit in the car just before "to". Here they leave one point too early.'] },
      { line: 11, q: 'How do we get the number of people at this point?', wrong: ['load = diff[km];'], why: ['This is only the change at this point. The people who got in earlier are forgotten.'] },
      { line: 12, q: 'When is the car too full?', wrong: ['if (load >= capacity) return false;', 'if (diff[km] > capacity) return false;'], why: ['A car with every seat taken is still fine. Only more people than seats is a problem.', 'One group may fit alone. We must compare everybody who is in the car now.'] },
    ],
  },
  say: [
    'The number of people changes only where a group gets in or gets out.',
    'So for each trip I write plus at its start and minus at its end, into an array with one cell for each point of the road.',
    'Then I walk along the road and add up the changes. The running sum is the load, and it must never be above the capacity.',
    'I take people out at the end point itself, because their seats are free for those who get in there.',
    'With n trips and a road of length m this is O(n + m) time and O(m) space.',
  ],
});
})();
