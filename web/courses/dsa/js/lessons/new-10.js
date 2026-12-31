// Full lessons for js/problems/new-10.js: a fair choice from a list of unknown length, sets as numbers, and a skyline with a heap.
(() => {
const ptr = (n, i, c = 'p1') => ({ n, i, c });

// ---------- 382 ----------
// Twelve calls side by side: how many of them hold each value now. rows = [[value, count, class], ...]
const twelve = (label, rows) => A(label, rows.flatMap(([v, n]) => Array(n).fill(v)), { cls: i => { let k = 0; for (const [, n, c] of rows) { if (i < k + n) return c; k += n; } return ''; } });
const chain = (seen, at) => CH('the list', [10, 20, 30, 40], [1, 2, 3, -1], { cls: i => (i === at ? 'on' : i < seen ? 'pre' : ''), ptrs: at >= 0 ? [ptr('node', at)] : [] });

DSA.lesson(382, {
  hand: {
    preset: 1,
    ask: 'Three nodes hold 5, 5 and 9. We call getRandom very often. In which part of the calls must each value come up?',
    why: 'Each node has the chance 1/3. The value 9 stands in one node, so it gets 1/3. The value 5 stands in two nodes, so it gets 1/3 + 1/3 = 2/3.',
    wrong: [
      ['5: 1/2, 9: 1/2', 'This is fair for the two values, but the task is fair to the three nodes. The second 5 has its own chance.'],
      ['5: 1/3, 9: 1/3', 'Every call returns something, so all parts together must be 1. Here the calls of the second 5 are missing.'],
    ],
  },
  ideas: [
    {
      name: 'Copy to an array', cx: ['O(1) per call', 'O(n)'],
      say: 'An array has a length and an index. So copy all values once. Then each call takes one random index.',
      code: ['class Solution {', '  constructor(head) {', '    this.values = [];', '    for (let node = head; node; node = node.next) this.values.push(node.val);', '  }', '  getRandom() {', '    return this.values[Math.floor(Math.random() * this.values.length)];', '  }', '}'],
      extra: 'For 10,000 nodes this is the best choice in daily work, so say it first in the interview. But the next question is: what if the list is too long to copy?',
      learn: 'The random index needs only the length. That is one number. With it we can walk to the chosen node, without a copy.',
    },
    {
      name: 'Count first, then walk', cx: ['O(n) per call', 'O(1)'],
      say: 'Walk once and count the nodes. Choose a random number of steps. Walk again and stop there.',
      code: ['class Solution {', '  constructor(head) {', '    this.head = head;', '    this.count = 0;', '    for (let node = head; node; node = node.next) this.count++;', '  }', '  getRandom() {', '    let steps = Math.floor(Math.random() * this.count);', '    let node = this.head;', '    while (steps-- > 0) node = node.next;', '    return node.val;', '  }', '}'],
      extra: 'This is fair and needs almost no memory. But it reads the data twice. Lines that come in over a network pass only once, and nobody knows how many will come.',
      but: 'needs the length first',
      learn: 'We must choose while we walk, before we know the length. So keep one node as the pick, and let later nodes take over.',
    },
    {
      name: 'Toss a coin', cx: ['O(n) per call', 'O(1)'],
      say: 'Walk once. The first node is the pick. At each later node toss a coin: with the chance 1/2 the new node takes over.',
      code: ['class Solution {', '  constructor(head) {', '    this.head = head;', '  }', '  getRandom() {', '    let pick = this.head.val;', '    for (let node = this.head.next; node; node = node.next) {', '      if (Math.random() < 1 / 2) pick = node.val;', '    }', '    return pick;', '  }', '}'],
      fails: { d: { head: [10, 20, 30, 40] }, why: 'The last node gets half of all calls, because nobody comes after it. The 10 must survive three coins, so it comes up in only 1/8 of the calls. One walk is right, but the chance is not.' },
      learn: 'The more nodes we have seen, the smaller the chance of the next one must be. How small exactly?',
    },
  ],
  best: { name: 'One pick, chance 1/k', cx: ['O(n) per call', 'O(1)'], tag: 'Least memory' },
  see: () => [
    { note: 'Chances are easier to see as numbers of calls. So look at 12 calls side by side. Each cell is the pick of one call. After the first node all 12 calls hold 10. There was no other choice.', panels: [chain(1, 0), twelve('12 calls after node 1', [[10, 12, 'sel']])] },
    { ask: { q: 'Node 2 comes. If the list ended here, both nodes should have the same number of calls. In how many of the 12 calls must the 20 take over?', right: 'In 6 of them', wrong: ['In all 12, it is the newest', 'In 3, there are four nodes'] },
      note: 'Half of the calls change to 20. So node 2 takes over with the chance 1/2. We do not care about the nodes that may follow. After each node the choice must be fair for what we have seen.', panels: [chain(2, 1), twelve('12 calls after node 2', [[10, 6, 'sel'], [20, 6, 'on']])] },
    { ask: { q: 'Node 3 comes. Now three nodes must be equal. With which chance does the 30 take over?', right: '1/3, so 4 of the 12 calls', wrong: ['1/2, so 6 of the 12 calls', '1/4, so 3 of the 12 calls'] },
      note: 'Every call has the same chance 1/3 to change, whatever it holds. So on average the 30 takes 2 of the six calls with 10, and 2 of the six with 20. All three have 4 now. Nobody had to correct the old ones.', panels: [chain(3, 2), twelve('12 calls after node 3', [[10, 4, 'sel'], [20, 4, 'r2'], [30, 4, 'on']])] },
    { ask: { q: 'Node 4 takes over with the chance 1/4. How many of its 4 calls does the 10 keep?', right: '3', wrong: ['4, it is safe by now', '2'] },
      note: 'Each group of 4 calls loses one to the 40. So 3 calls are left for each of the four nodes, and that is 3/12 = 1/4. The list ends here, and the choice is fair.', panels: [chain(4, 3), twelve('12 calls after node 4', [[10, 3, 'sel'], [20, 3, 'r2'], [30, 3, 'hit'], [40, 3, 'on']])] },
    { ask: { q: 'Now for any length. Node 100 takes over with the chance 1/100. An older node was the pick with the chance 1/99. What is its chance after this step?', right: '1/99 × 99/100 = 1/100', wrong: ['1/99, only the pick changes', '1/99 − 1/100, a very small number'] },
      note: 'To be the pick now, a node had to be it before, and it had to survive this step. So we multiply the two chances. The 99 cancels out, and 1/100 is left. The same happens for every k. This is the proof for the interview.', panels: [G('chance to be the pick', [['1', '1/2', '1/3', '1/4', '1/100'].map(v => ({ v, c: 'on' })), ['–', '1 × 1/2', '1/2 × 2/3', '1/3 × 3/4', '1/99 × 99/100'].map(v => ({ v, c: '' })), ['1', '1/2', '1/3', '1/4', '1/100'].map(v => ({ v, c: 'hit' }))], { rh: ['new node', 'older node', 'result'], ch: ['k = 1', 'k = 2', 'k = 3', 'k = 4', 'k = 100'] })] },
  ],
  parts: [
    { name: 'Remember the start', lines: [2, 4], what: 'Store the first node, and nothing else.', why: 'Every call walks from here again. No copy and no length are needed.' },
    { name: 'Before the walk', lines: [5, 6], what: 'There is no pick yet, and no node was seen.', why: 'Each call makes its own new choice, so both start again.' },
    { name: 'Meet the next node', lines: [7, 8], what: 'Go to each node of the list, and count it.', why: 'Count first: the new node is one of the nodes that share the chance.' },
    { name: 'Take over or not', lines: [9, 9], what: 'With the chance 1/seen, the new node becomes the pick.', why: 'Math.random gives a number from 0 up to 1, but never 1. It is below 1/4 in one quarter of the cases.' },
    { name: 'The list is over', lines: [11, 11], what: 'Return the pick.', why: 'The choice was fair after every node, so it is fair after the last one too.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we start with?', wrong: ['let pick = null, seen = 1;'], why: ['The first node makes seen 2, so it takes over with the chance 1/2 only. Some calls then return null.'] },
      { line: 7, q: 'Which nodes do we visit?', wrong: ['for (let node = this.head; node.next; node = node.next) {'], why: ['This stops in front of the last node. So the last value never comes up.'] },
      { line: 9, q: 'When does this node take over?', wrong: ['if (Math.random() < 1 / 2) pick = node.val;', 'if (Math.random() < seen) pick = node.val;', 'if (Math.random() < 1 / seen) return node.val;'], why: ['The same chance for every node gives the last one half of all calls.', 'seen is 1 or more, and the random number is below 1. So every node takes over, and the last one always wins.', 'The first node has the chance 1/1. So the call ends there every time.'] },
    ],
  },
  say: [
    'If I may copy the list, I store the values in an array and take one random index. That is O(1) per call.',
    'If the list is too long, or the length is not known, I walk once and keep one pick.',
    'Node number k takes over with the chance 1/k.',
    'An older node had the chance 1/(k − 1) and survives with (k − 1)/k. The product is 1/k, so all are equal.',
    'Each call is O(n) time and O(1) space. The name of the method is reservoir sampling.',
  ],
});

// ---------- 698 ----------
const NUMS = [4, 1, 3, 2], OPEN = [0, 4, 1, 0, 3, -1, 4, 3, 2, -1, 3, 2, 0, 4, 1, 0];
const row = (label, used, extra = {}) => A(label, NUMS, { cls: i => extra[i] || (used.includes(i) ? 'sel' : '') });
// The table of all 16 sets: 4 and 1 choose the column, 3 and 2 the row. known = the sets whose entry is shown.
const sets = (known, cls = {}) => G('open: how much the open group holds, for each set of used numbers', [0, 4, 8, 12].map(r => [0, 1, 2, 3].map(c => ({ v: known.includes(r + c) ? (OPEN[r + c] < 0 ? '−1' : OPEN[r + c]) : '', c: cls[r + c] || '' }))), { rh: ['none', '3', '2', '3 + 2'], ch: ['none', '4', '1', '4 + 1'] });
const value = (used = []) => G('the value of each number in a set', [[1, 2, 4, 8].map((v, i) => ({ v, c: used.includes(i) ? 'hit' : '' }))], { rh: ['value'], ch: NUMS.map(x => `the ${x}`) });
const upTo = n => Array.from({ length: n + 1 }, (_, i) => i);

DSA.lesson(698, {
  hand: {
    preset: 1,
    ask: 'Can 3, 5 and 4 be divided into 2 groups with the same sum?',
    why: 'All together are 12, so each group needs 6. But 3 + 5, 3 + 4 and 5 + 4 are all more than 6, and no number is 6 itself.',
    wrong: [[true, 'The total 12 can be divided by 2, and no number is too large. Both must be so, but it is not enough: a group with exactly 6 must also exist.']],
  },
  ideas: [
    {
      name: 'Largest first', cx: ['O(n log n + k · n)', 'O(n)'],
      say: 'Each group needs the sum target. Fill one group after the other. Always take the largest number that still fits.',
      code: ['function canPartitionKSubsets(nums, k) {', '  const target = nums.reduce((a, b) => a + b, 0) / k;', '  let rest = nums.slice().sort((a, b) => b - a);', '  for (let group = 0; group < k; group++) {', '    let sum = 0;', '    rest = rest.filter(x => {', '      if (sum + x > target) return true;      // it stays for later', '      sum += x;', '      return false;', '    });', '    if (sum !== target) return false;', '  }', '  return true;', '}'],
      fails: { d: { nums: [4, 3, 3, 2, 2, 2], k: 2 }, why: 'The target is 8. The code takes 4 and 3, that is 7, and nothing with the value 1 is left. But 4 + 2 + 2 and 3 + 3 + 2 works. The largest number was the wrong choice here.' },
      learn: 'We cannot know which number is right for a group. So we must be able to try all of them.',
    },
    {
      name: 'Try and take back', cx: ['O(n · n!)', 'O(n)'],
      say: 'Try each free number that fits into the open group, and go on from there. If that leads to nothing, take it back and try the next one.',
      code: ['function canPartitionKSubsets(nums, k) {', '  const target = nums.reduce((a, b) => a + b, 0) / k;', '  if (!Number.isInteger(target)) return false;', '  const used = nums.map(() => false);', '  const fill = (left, open) => {              // left: how many numbers are free', '    if (left === 0) return true;', '    for (let i = 0; i < nums.length; i++) {', '      if (used[i] || open + nums[i] > target) continue;', '      used[i] = true;', '      if (fill(left - 1, (open + nums[i]) % target)) return true;', '      used[i] = false;', '    }', '    return false;', '  };', '  return fill(nums.length, 0);', '}'],
      // Counted for k = 4 and even numbers 2, 4, 6, ... with two odd ones: (5, 13), (5, 9), (5, 13). The answer is false each time.
      slow: { steps: n => n * ({ 8: 483, 12: 703843, 16: 4514540747 })[n], why: 'Counted for 2, 4, 6 and so on up to 28, with 5 and 13, and 4 groups. fill is called 4.5 billion times. But only 28,705 different sets of used numbers come up. The same sets return in other orders.' },
      learn: 'The same set of used numbers comes back again and again. Does the order matter for the rest? If not, work on each set once.',
    },
  ],
  best: { name: 'One entry per set', cx: ['O(n · 2ⁿ)', 'O(2ⁿ)'], steps: n => n * 2 ** n },
  sizes: { of: 'numbers', n: [8, 12, 16] },
  see: () => [
    { ask: { q: 'Two groups, each needs the sum 5. The numbers 4, 1 and 3 are used, 8 in all. How much is in the open group?', right: '3, the rest after one full group', wrong: ['8, the sum of all used numbers', 'It depends on what we took first'], show: [row('violet = used', [0, 1, 2])] },
      note: 'A closed group always holds 5. So 8 is one closed group and 3 more. The order may be 4, 1, 3 or 1, 4, 3 or 3, 1 and so on. Wherever the order works, the open group holds 8 − 5 = 3.', panels: [G('two orders, the same end', [4, 1].map(first => [{ v: first, c: '' }, { v: 0, c: 'hit' }, { v: 3, c: 'on' }]), { rh: ['take 4, 1, 3', 'take 1, 4, 3'], ch: ['after the first', 'after two', 'after three'] })] },
    { note: 'So the set of used numbers is all we need to remember. To store something for each set, we give the sets numbers. Each place has a value: 1, 2, 4, 8. The number of a set is the sum of the values in it. Here 4 and 3 are used: 1 + 4 = 5.', panels: [row('used: 4 and 3', [0, 2]), value([0, 2])] },
    { ask: { q: 'Which number does the set with the 1 and the 2 have?', right: '10', wrong: ['3', '6'] },
      note: 'The 1 has the value 2, and the 2 has the value 8: together 10. Such a number is called a mask, because its bits show the set. In code, 1 << i is the value of place i, and mask | 1 << i adds it. Four numbers give 16 masks, 0 to 15.', panels: [row('used: 1 and 2', [1, 3]), value([1, 3])] },
    { ask: { q: 'Only the 1 is used, and the open group holds 1. We add the 4. What do we store for the set with 4 and 1?', right: '0, a new group begins', wrong: ['5, the sum of the group', '4, the number we added'], show: [row('violet = used', [1]), sets([0, 1, 2, 4, 8], { 2: 'on' })] },
      note: '1 + 4 = 5 fills the group, so the next one starts at 0. sum % target does this: 5 % 5 is 0, and smaller sums stay as they are. From here we could also add 3 (the group holds 4) or 2 (it holds 3).', panels: [row('used: 1 (green = fits)', [1], { 0: 'hit', 2: 'hit', 3: 'hit' }), sets([0, 1, 2, 3, 4, 6, 8, 10], { 2: 'on', 3: 'hit', 6: 'hit', 10: 'hit' })] },
    { ask: { q: 'Look at the set with 4 and 3. Its cell is still empty after all steps into it. Why?', right: '4 + 3 is over 5 in both orders', wrong: ['4 + 3 closes one group and starts another', 'The step from the 3 comes later'] },
      note: 'After the 4 the 3 does not fit, and after the 3 the 4 does not fit. A group is closed only when it is exactly full. So nobody gets here, and the entry stays −1. We skip this set and never go on from it.', panels: [row('used: 4 and 3', [], { 0: 'bad', 2: 'bad' }), sets([0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12], { 5: 'bad' })] },
    { ask: { q: 'We go through the sets in the order 0, 1, 2 and so on. Why is an entry complete when we come to it?', right: 'Adding a number always makes the mask larger', wrong: ['A set with more numbers always comes later', 'Each set has only one set before it'] },
      note: 'A step adds 1, 2, 4 or 8 to the number of the set. So all steps into a set come from smaller ones, and those are done. Set 15 holds 0: all numbers are used and the last group is full. The answer is true. No set was worked on twice.', panels: [row('all are used', [0, 1, 2, 3]), sets(upTo(15), { 5: 'out', 9: 'out', 15: 'hit' })] },
  ],
  parts: [
    { name: 'The target', lines: [2, 3], what: 'Divide the total by k. If the result is not whole, return false.', why: 'Sums of whole numbers are whole, so such a target can never be reached.' },
    { name: 'One entry per set', lines: [4, 5], what: '1 << n is 2ⁿ, the number of sets. All entries are −1, only the empty set has 0.', why: '−1 means that no way leads to this set. At the start nothing is used and the open group is empty.' },
    { name: 'Go through the sets', lines: [6, 7], what: 'Take the sets in the order of their masks. Skip those that nobody reached.', why: 'Every step leads to a larger mask, so the entry of this set is final.' },
    { name: 'Each free number', lines: [8, 9], what: 'Look at bit i of the mask. If it is 1, the number is used.', why: 'mask >> i moves bit i to the end, and & 1 reads it.' },
    { name: 'Does it fit?', lines: [10, 11], what: 'Add the number to the open group. If that is more than target, skip it.', why: 'A group must be exactly full, and all numbers are positive. Too much can never be repaired.' },
    { name: 'Mark the larger set', lines: [12, 12], what: 'Store the new sum for the set with this number. A full group becomes 0.', why: 'Other ways into this set would store the same value, so it does no harm to write it twice.' },
    { name: 'The answer', lines: [15, 15], what: 'Look at the last entry, the set with all numbers.', why: '(1 << n) − 1 has n bits that are all 1. For n = 4 it is 15.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'Which numbers can we not take?', wrong: ['if (mask & i) continue;', 'if (open[mask] === nums[i]) continue;'], why: ['i is a place, not a bit. The bit of place i is 1 << i. This test looks at the wrong bits.', 'This compares sums with numbers. Whether a number is used is written in the bits of mask.'] },
      { line: 11, q: 'When does the number not fit?', wrong: ['if (sum >= target) continue;'], why: ['Exactly target is what we want. With this line no group is ever full.'] },
      { line: 12, q: 'What do we store, and where?', wrong: ['open[mask | 1 << i] = sum;', 'open[mask + i] = sum % target;'], why: ['A full group stays at target. Then no other number fits, and the next group never begins.', 'The value of place i is 1 << i, not i. So this writes to a wrong set.'] },
      { line: 15, q: 'When is the answer true?', wrong: ['return open.includes(0);', 'return open[1 << n - 1] === 0;'], why: ['The empty set holds 0 from the start, so this is always true. Only the entry of the full set counts.', 'Minus comes before the shift. This reads the set with only the last number.'] },
    ],
  },
  say: [
    'First I divide the total by k. If the target is not whole, the answer is false.',
    'I fill one group at a time. If I know which numbers are used, I also know how much is in the open group, whatever the order was.',
    'So I use a table with one entry for each set of used numbers. The set is written as a mask, a number with n bits.',
    'From each set I can reach, I add every free number that still fits. The answer is the entry of the full set.',
    'That is O(n · 2ⁿ) time and O(2ⁿ) space, about one million steps for n = 16.',
  ],
});

// ---------- 218 ----------
const CITY = [[1, 5, 4], [2, 3, 2], [4, 8, 3], [10, 12, 5]];
const city = (x, cls = {}) => TM('the buildings', CITY.map(([a, b, h], i) => ({ a, b, c: cls[i] || '', lab: `height ${h}` })), 1, 12, x);
// The heap as a table: rows = [[height, end, class], ...], the tallest first.
const heapOf = rows => (rows.length ? G('heap, tallest first (grey = has ended)', [rows.map(([h, , c]) => ({ v: h, c })), rows.map(([, e, c]) => ({ v: e, c }))], { rh: ['height', 'ends at'] }) : L('heap', []));
const OUTLINE = [0, 4, 4, 4, 4, 3, 3, 3, 0, 0, 5, 5, 0];
const outline = (label, to, cls = () => 'sel') => B(label, OUTLINE.map((h, x) => (x <= to ? h : 0)), { cls });

DSA.lesson(218, {
  hand: {
    ask: 'Look at all buildings together. At which x does the height of the outline change, and what is the new height?',
    why: 'At 1 it rises to 4. The building of height 2 is hidden. At 5 the tall one ends, and the 3 is seen. At 8 nothing stands any more. From 10 to 12 there is one more building.',
    wrong: [
      [[[1, 4], [2, 2], [3, 4], [4, 3], [8, 0], [10, 5], [12, 0]], 'This takes the building that began last. But the outline shows the tallest one: from 2 to 3 that is still the 4.'],
      [[[1, 4], [5, 3], [10, 5], [12, 0]], 'Between 8 and 10 there is no building. The outline falls to 0 there, and that is a change too.'],
      [[[1, 4], [4, 3], [8, 0], [10, 5], [12, 0]], 'The building of height 3 begins at 4. But the one with height 4 stands until 5 and hides it.'],
    ],
  },
  ideas: [
    {
      name: 'Ask all buildings', cx: ['O(n²)', 'O(n)'],
      say: 'The outline can change only where a building begins or ends. So take each of these x. Go through all buildings and find the tallest one that stands there.',
      code: ['function getSkyline(buildings) {', '  const edges = buildings.flatMap(([left, right]) => [left, right]);', '  edges.sort((a, b) => a - b);', '  const out = [];', '  let last = 0;', '  for (const x of edges) {', '    let height = 0;', '    for (const [left, right, h] of buildings) {', '      if (left <= x && x < right) height = Math.max(height, h);', '    }', '    if (height !== last) out.push([x, height]);', '    last = height;', '  }', '  return out;', '}'],
      slow: { steps: n => 2 * n * n, why: 'With 10,000 buildings there are 20,000 edges, and at each one we ask all 10,000. That is 200 million steps. Yet from one edge to the next only one building comes or goes.' },
      learn: 'Keep the buildings that stand now, and always know the tallest. A heap has the largest value on top.',
    },
    {
      name: 'One pop per end', cx: ['O(n log n)', 'O(n)'],
      say: 'Where a building begins, push its height into a heap. Where one ends, pop. The top is the height of the outline.',
      uses: ['Heap'],
      code: ['function getSkyline(buildings) {', '  const edges = buildings.flatMap(([left, right, h]) => [[left, h], [right, 0]]);', '  edges.sort((a, b) => a[0] - b[0]);', '  const heap = new Heap((a, b) => b - a), out = [];', '  let last = 0;', '  for (const [x, begins] of edges) {', '    if (begins) heap.push(begins);', '    else heap.pop();', '    const height = heap.size ? heap.peek() : 0;', '    if (height !== last) out.push([x, height]);', '    last = height;', '  }', '  return out;', '}'],
      fails: { d: { buildings: [[1, 5, 4], [2, 3, 2], [4, 8, 3], [10, 12, 5]] }, why: 'At x = 3 the building of height 2 ends. But pop takes the top, and that is the 4, which stands until 5. A heap gives us only the largest one, not the one we want to remove.' },
      learn: 'Leave ended buildings in the heap. Ask only the top: have you ended? For that, each entry must know its end.',
    },
  ],
  best: { name: 'Clean only the top', cx: ['O(n log n)', 'O(n)'], steps: n => 4 * n * Math.ceil(Math.log2(n)) },
  sizes: { of: 'buildings', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'x = 2. The heap holds the building of height 4, which ends at 5. Now one of height 2 begins, and it ends at 3. What happens to the outline?', right: 'Nothing, the 4 is still the tallest', wrong: ['It falls to 2, the newest building', 'It rises to 6, both together'], show: [city(2, { 0: 'hit' }), heapOf([[4, 5, 'on']])] },
      note: 'The new building goes into the heap below the 4. Each entry holds two things: the height, and the x where the building ends. We read only the top. It is 4 as before, so we write no point.', panels: [city(2, { 0: 'hit', 1: 'sel' }), heapOf([[4, 5, 'on'], [2, 3, '']])] },
    { ask: { q: 'x = 3. The building of height 2 ends. But it is not on top of the heap. What do we do?', right: 'Leave it, we read only the top', wrong: ['Pop once, because one building ended', 'Search the heap and take it out'] },
      note: 'The top is the 4, and it stands until 5. So the height is right, whatever lies below. The ended building is dead weight, but it does no harm. To search for it would cost O(n). We come back to it only if it reaches the top.', panels: [city(3, { 0: 'hit', 1: 'pre' }), heapOf([[4, 5, 'on'], [2, 3, 'out']])] },
    { ask: { q: 'At x = 4 a building of height 3 came in, and it ends at 8. Now x = 5. What do we do first?', right: 'Throw away the 4, it ends here', wrong: ['Throw away the 2, it ended first', 'Read the top and write the height 4'] },
      note: 'The top says: I end at 5. A building does not cover its own right end, so it goes. The new top is the 3, which stands until 8. The height changes from 4 to 3, and we write the point [5, 3].', panels: [city(5, { 1: 'pre', 2: 'hit' }), heapOf([[3, 8, 'on'], [2, 3, 'out']]), outline('the outline up to x = 5', 5, x => (x === 5 ? 'on' : 'sel'))] },
    { ask: { q: 'x = 8. The 3 ends and is thrown away. Now the 2 is on top. What is the height of the outline from here?', right: '0, the 2 ended at 3 already', wrong: ['2, because it is on top now', '3, until the next building begins'] },
      note: 'Here the dead weight comes to the top. We ask it the same question, and it has ended too, so it goes. That is why we clean with while and not with if. The heap is empty, the height is 0, and the point is [8, 0].', panels: [city(8), heapOf([]), outline('the outline up to x = 8', 8, x => (x === 8 ? 'on' : 'sel'))] },
    { ask: { q: 'A new city: [0, 3, 4] and [3, 6, 4]. At x = 3 one building ends and the next begins, both 4 high. We read the height after the end, and again after the begin. What goes wrong?', right: 'We write [3, 0] and [3, 4], but nothing changed', wrong: ['We write [3, 4] only, and that is one too many', 'We write nothing, but the height did change'] },
      note: 'So we read once for each x, after everything there is done: first put in the buildings that begin, then clean the top, then read. The height is 4 before and after, so there is no point. The outline is one flat line.', panels: [TM('two buildings that touch', [{ a: 0, b: 3, c: '', lab: 'height 4' }, { a: 3, b: 6, c: 'hit', lab: 'height 4' }], 0, 6, 3), heapOf([[4, 6, 'on']])] },
  ],
  parts: [
    { name: 'All edges', lines: [2, 3], what: 'Collect the left and right ends of all buildings, and sort them.', why: 'Between two edges no building begins or ends, so the outline is flat there.' },
    { name: 'The heap', lines: [4, 6], what: 'Make an empty heap with the tallest on top. next is the first building that is not in it yet.', why: 'last is the height of the outline so far. On the ground at the left it is 0.' },
    { name: 'Begin', lines: [7, 11], what: 'At each x, push all buildings that begin there, with height and right end.', why: 'The list is sorted by left, so the next ones to begin always stand at next.' },
    { name: 'Clean the top', lines: [12, 12], what: 'While the top has ended at x or before, throw it away.', why: 'After this the top still stands, or the heap is empty. Ended ones below may stay.' },
    { name: 'Read the height', lines: [13, 13], what: 'Take the height of the top, or 0 when the heap is empty.', why: 'The top is the tallest of all that still stand here.' },
    { name: 'Write a point', lines: [14, 15], what: 'If the height is new, write [x, height]. Then remember it.', why: 'Only changes belong to the answer. An x that comes twice changes nothing the second time.' },
    { name: 'Done', lines: [17, 17], what: 'Return the points.', why: 'At the last edge every building has ended, so the last point has the height 0.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which building must be on top of the heap?', wrong: ['const heap = new Heap((a, b) => a.right - b.right);'], why: ['Now the one that ends first is on top. But the outline needs the tallest one.'] },
      { line: 8, q: 'Which buildings go into the heap at this x?', wrong: ['if (next < buildings.length && buildings[next][0] === x) {'], why: ['Two buildings may begin at the same x. With if, we read the height between them and write two points with the same x.'] },
      { line: 12, q: 'How do we clean the top?', wrong: ['if (heap.size && heap.peek().right <= x) heap.pop();', 'while (heap.size && heap.peek().right < x) heap.pop();'], why: ['Under an ended building there can be another one that has ended. With if, that one gives the height.', 'A building does not cover its right end. With <, it still counts there, and the change is missed.'] },
      { line: 14, q: 'When do we write a point?', wrong: ['out.push([x, height]);', 'if (height > last) out.push([x, height]);'], why: ['This writes a point at every edge, also where the height stays the same.', 'This writes only the places where the outline rises. The falls belong to the answer too.'] },
    ],
  },
  say: [
    'The outline can change only where a building begins or ends. So I sort all these x and go from left to right.',
    'A heap holds the buildings that have begun, the tallest on top, each with its right end.',
    'I do not remove a building when it ends. I throw it away when it is on top and has ended.',
    'After that the top is the height at x. If it differs from the last height, I write a point.',
    'Each building goes in once and out at most once, so the time is O(n log n) and the space is O(n).',
  ],
});
})();
