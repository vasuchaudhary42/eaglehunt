// Full lessons for js/problems/new-7.js: a Fenwick tree for sums that change, and shortest ways between all pairs of cities.
(() => {
const minus = v => String(v).replace('-', '−');

// ---------- 307 ----------
// Example 1, before and after update(2, 3).
const V = [4, 2, 7, 1, 3, 6, 5], W = [4, 2, 3, 1, 3, 6, 5], low = i => i & -i;
const slotsOf = a => { const t = new Array(a.length + 1).fill(0); a.forEach((x, k) => { for (let i = k + 1; i <= a.length; i += low(i)) t[i] += x; }); return t; };
const pickCls = cls => i => Object.keys(cls).find(k => cls[k].includes(i)) || '';
// The places with their values, then the slots by length. slots and places: { class: [numbers] }
const cover = (label, a, slots = {}, places = {}) => {
  const n = a.length, rows = [a.map((v, i) => ({ v, c: pickCls(places)(i + 1) }))], rh = ['nums'];
  for (let len = 1; len <= n; len *= 2) { rows.push(a.map((_, i) => { const s = Math.ceil((i + 1) / len) * len; return low(s) === len && s <= n ? { v: 's' + s, c: pickCls(slots)(s) } : { v: '', c: 'none' }; })); rh.push(`${len}\u00a0long`); }
  return G(label, rows, { rh, ch: a.map((_, i) => i + 1) });
};
const row = (label, a, places = {}) => G(label, [a.map((v, i) => ({ v, c: pickCls(places)(i + 1) }))], { rh: ['nums'], ch: a.map((_, i) => i + 1) });
const tree = (label, a, cls = {}, note = {}) => A(label, slotsOf(a).map((v, i) => note[i] || v), { cls: i => (i ? pickCls(cls)(i) : 'out') });
// Slot numbers in binary with the lowest 1 bit marked; full adds the length and the places.
const bits = (label, slots, full) => G(label, slots.map(i => [...i.toString(2).padStart(5, '0')].map((b, k) => ({ v: b, c: full && 16 >> k === low(i) ? 'on' : '' })).concat(full ? [{ v: low(i), c: 'sel' }, { v: low(i) === 1 ? i : `${i - low(i) + 1}–${i}`, c: i === 12 ? '' : i === 16 ? 'hit' : 'out' }] : [])), { rh: slots.map(String), ch: ['16', '8', '4', '2', '1'].concat(full ? ['long', 'places'] : []) });
const said = ([m, x, y]) => `${m}(${x}, ${minus(y)})`;

DSA.lesson(307, {
  pic: d => [A('nums', d.init[0]), L('the calls, in this order', d.ops.map(said))],
  hand: {
    ask: 'What do these four calls return? update returns nothing, which is shown as null.',
    why: 'First 7 + 1 + 3 + 6 + 5 = 22. Then index 2 holds 3 and no longer 7, so the same range gives 18. The last range is 2 + 3 + 1 + 3 = 9.',
    wrong: [
      [[22, null, 22, 13], 'Here both later sums still use the old 7. A sum must use the values after the update.'],
      [[22, null, 25, 16], 'Here the 3 was added to the 7. But update replaces the value, so index 2 holds 3 and not 10.'],
      [[17, null, 13, 6], 'Here the value at the right index is left out each time. Both ends belong to the range.'],
    ],
  },
  ideas: [
    {
      name: 'Add on each question', cx: ['O(n) per sum', 'O(n)'],
      say: 'Keep the array. An update writes one value. A sum walks from left to right and adds.',
      code: ['class NumArray {', '  constructor(nums) {', '    this.nums = nums.slice();', '  }', '  update(index, val) {', '    this.nums[index] = val;', '  }', '  sumRange(left, right) {', '    let sum = 0;', '    for (let i = left; i <= right; i++) sum += this.nums[i];', '    return sum;', '  }', '}'],
      slow: { steps: n => n * n, why: 'An update is one step. But 30,000 sums over 30,000 values are up to 900 million additions, and most of them were done before.' },
      learn: 'The sums must be prepared, as with the running totals in 303. What does an update do to them?',
    },
    {
      name: 'Running totals', cx: ['O(n) per update', 'O(n)'],
      say: 'Store the sum of the first i values for every i. A range is one total minus another. After an update, repair every total that contains the changed value.',
      code: ['class NumArray {', '  constructor(nums) {', '    this.nums = nums.slice();', '    this.pre = [0];', '    for (const x of nums) this.pre.push(this.pre[this.pre.length - 1] + x);', '  }', '  update(index, val) {', '    const change = val - this.nums[index];', '    this.nums[index] = val;', '    for (let i = index + 1; i < this.pre.length; i++) this.pre[i] += change;', '  }', '  sumRange(left, right) {', '    return this.pre[right + 1] - this.pre[left];', '  }', '}'],
      slow: { steps: n => n * n, why: 'Now a sum is one step, but the first value is inside all 30,000 totals. If index 0 changes 30,000 times, that is 900 million steps again.' },
      learn: 'The stored sums are too long. Each value should be in only a few of them, and a range should still need only a few.',
    },
    {
      name: 'Blocks of equal length', cx: ['O(√n) per sum', 'O(n)'],
      say: 'Cut the array into blocks of about √n values and store the sum of each block. A range is some whole blocks, plus single values at both ends.',
      code: ['class NumArray {', '  constructor(nums) {', '    this.nums = nums.slice();', '    this.size = Math.ceil(Math.sqrt(nums.length));', '    this.block = new Array(this.size).fill(0);', '    nums.forEach((x, i) => { this.block[Math.floor(i / this.size)] += x; });', '  }', '  update(index, val) {', '    this.block[Math.floor(index / this.size)] += val - this.nums[index];', '    this.nums[index] = val;', '  }', '  sumRange(left, right) {', '    let sum = 0, i = left;', '    while (i <= right) {', '      const whole = i % this.size === 0 && i + this.size - 1 <= right;', '      if (whole) { sum += this.block[i / this.size]; i += this.size; }', '      else sum += this.nums[i++];', '    }', '    return sum;', '  }', '}'],
      slow: { steps: n => Math.round(3 * n * Math.sqrt(n)), why: 'This is much better, and an update touches one block. But 30,000 values make about 170 blocks. One sum can still read about 500 numbers.' },
      learn: 'One block length is a compromise. With the lengths 1, 2, 4, 8 and so on, far fewer blocks fill a range.',
    },
  ],
  best: { name: 'Fenwick tree', cx: ['O(log n) per call', 'O(n)'], steps: n => Math.round(2 * n * Math.log2(n)) },
  sizes: { of: 'values and calls', n: [10, 1000, 30000] },
  see: () => [
    { ask: { q: 'We want the sum of the first 7 values. A block may be 1, 2, 4 or 8 long, and the longest that fits goes first. Which blocks do we need?', right: '4, then 2, then 1', wrong: ['2, 2, 2, then 1', '4, then 3'], show: [row('the first 7 values (the numbers on top are the places)', V)] },
      note: '7 = 4 + 2 + 1. In binary, 7 is 111, and each 1 bit gives one block. A number up to 30,000 has at most 15 bits. So any prefix needs at most 15 blocks. We count places from 1: place = index + 1.', panels: [row('three blocks: 4 long, 2 long, 1 long', V, { sel: [1, 2, 3, 4], r2: [5, 6], on: [7] })] },
    { ask: { q: 'We keep one slot for each count, and one block in each slot. The first 6 values are a block of 4 and a block of 2. Which block should slot 6 keep?', right: 'The last one: places 5 and 6', wrong: ['The first one: places 1 to 4', 'Both together: places 1 to 6'], show: [row('the first 6 values', V, { sel: [1, 2, 3, 4], r2: [5, 6] })] },
      note: 'The block of the places 1 to 4 is the whole of count 4, so slot 4 keeps it. Slot 6 keeps only the 2 values after it. The first 6 values are then slot 6 + slot 4 = 9 + 14 = 23. Both blocks together would be a running total again, and that is slow to repair.', panels: [cover('slot 6 and slot 4 stand side by side', V, { on: [6], sel: [4] }, { r2: [5, 6], sel: [1, 2, 3, 4] }), tree('the sums in the slots', V, { on: [6], sel: [4] })] },
    { ask: { q: 'The last block is always the shortest one. 12 is 1100 in binary, so 12 = 8 + 4. How many values does slot 12 keep?', right: '4', wrong: ['8', '12'] },
      note: 'The length is the lowest 1 bit of the slot number. So slot 12 keeps 4 values, the places 9 to 12. The code writes it as i & −i. In −i, all bits to the left of the lowest 1 are flipped, and that 1 stays. So only this bit is 1 in both.', panels: [G('slot i ends at place i and is i & −i long', [1, 2, 3, 4, 5, 6, 7].map(i => [...i.toString(2).padStart(3, '0')].map((b, k) => ({ v: b, c: 4 >> k === low(i) ? 'on' : '' })).concat([{ v: low(i), c: 'sel' }, { v: low(i) === 1 ? i : `${i - low(i) + 1}–${i}`, c: '' }])), { rh: ['1', '2', '3', '4', '5', '6', '7'], ch: ['4', '2', '1', 'long', 'places'] })] },
    { ask: { q: 'Now all seven slots. The 7 at place 3 becomes 3, so the change is −4. Which slots must change?', right: 'Slots 3 and 4', wrong: ['Slots 3 to 7', 'Only slot 3'], show: [cover('which slot covers which place (s4 = slot 4)', V, {}, { on: [3] })] },
      note: 'Only s3 and s4 stand under place 3. So slot 3 falls from 7 to 3, and slot 4 from 14 to 10. A place stands at most once in each row, and from row to row the slots get twice as long. So with 30,000 values, a value is in at most 15 slots.', panels: [cover('the column of place 3', V, { on: [3, 4] }, { on: [3] }), tree('after the change', W, { on: [3, 4] })] },
    { ask: { q: 'Another change, at place 1. Slot 1 and slot 2 are repaired. Slot 3 is the next number. Why can we leave it out?', right: 'It begins after place 1', wrong: ['It is only one value long', 'Slot 4 repairs it'], show: [cover('slots 1 and 2 are done', W, { sel: [1, 2] }, { on: [1] })] },
      note: 'Slot 3 ends 1 place after slot 2 and is only 1 long, so it cannot reach back. Slot 2 + 2 = 4 is 4 long, so it covers all of slot 2. We added the length of the slot to its number. Is the next slot always found in this way?', panels: [cover('1 → 2 → 4: each step adds the length', W, { sel: [1, 2], on: [4], out: [3] }, { on: [1] })] },
    { ask: { q: 'Take a longer slot: slot 12 is 4 long and holds the places 9 to 12. Slot 14 ends 2 places later. Where does slot 14 begin?', right: 'At place 13, after slot 12', wrong: ['At place 9, like slot 12', 'At place 11, inside slot 12'], show: [bits('12 and 14 in binary', [12, 14], false)] },
      note: 'Slot 12 + m, with m below 4, has the lowest 1 bit of m. So it is at most m long, and it begins after place 12. At 12 + 4 that bit moves up: slot 16 is longer and covers slot 12. So the next slot over i is i + (i & −i).', panels: [bits('13, 14 and 15 begin after place 12, and 16 reaches back', [12, 13, 14, 15, 16], true)] },
    { ask: { q: 'We want index 2 to 6, the places 3 to 7. The first 7 values are slots 7, 6 and 4: 5 + 9 + 10 = 24. Which slots hold the part to take away?', right: 'Slot 2 alone', wrong: ['Slots 3 and 2', 'Slots 2 and 1'], show: [cover('slots 7, 6 and 4 make the first 7 values', W, { sel: [7, 6, 4] }, { hit: [3, 4, 5, 6, 7] })] },
      note: 'Two values stand in front of place 3, and slot 2 holds both of them. Its lowest 1 bit is 2, and 2 − 2 = 0, so the walk ends at once. The answer is 24 − 6 = 18. We read four numbers, whatever was updated before.', panels: [cover('the first 7 minus the first 2', W, { sel: [7, 6, 4], bad: [2] }, { hit: [3, 4, 5, 6, 7], bad: [1, 2] }), tree('5 + 9 + 10 − 6 = 18', W, { sel: [7, 6, 4], bad: [2] })] },
  ],
  parts: [
    { name: 'Empty at first', lines: [2, 5], what: 'Make a copy full of zeros, and n + 1 slots with 0.', why: 'Slot numbers begin at 1, because 0 has no 1 bit. Slot 0 stays unused.' },
    { name: 'Build by updates', lines: [6, 7], what: 'Set each value with the normal update.', why: 'Every value starts as 0, so its first change is the value itself. No extra code is needed.' },
    { name: 'The change', lines: [8, 10], what: 'Work out new minus old, and store the new value.', why: 'The slots hold sums. A sum moves by the change, not by the new value.' },
    { name: 'All slots over a place', lines: [11, 12], what: 'Start at slot index + 1. Add the length of the slot to reach the next one.', why: 'These are exactly the slots that contain the changed value.' },
    { name: 'Sum of a prefix', lines: [13, 17], what: 'Add slot i, then take its length away from i. Stop at 0.', why: 'The next slot ends exactly where this one begins, so each value is counted once.' },
    { name: 'A range', lines: [18, 20], what: 'Take the first right + 1 values, minus the first left values.', why: 'Only the values from left to right stay. It is the same step as with running totals.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'What must be added to the slots?', wrong: ['const change = val;', 'const change = this.nums[index] - val;'], why: ['The old value is still inside the slots. After an update from 5 to 2, they would hold 7.', 'This is old minus new. Each value would go into the slots with the wrong sign.'] },
      { line: 11, q: 'Which slots get the change?', wrong: ['for (let i = index + 1; i <= this.n; i++) this.tree[i] += change;', 'for (let i = index + 1; i < this.n; i += i & -i) this.tree[i] += change;'], why: ['This changes all later slots. But slot 3 does not contain place 1 or 2, so its sum becomes wrong.', 'The last slot is never filled. With one value, every sum is 0.'] },
      { line: 15, q: 'How do we walk through a prefix?', wrong: ['for (let i = count; i > 0; i--) sum += this.tree[i];', 'for (let i = count; i > 1; i -= i & -i) sum += this.tree[i];'], why: ['Slot 2 already contains place 1. Adding slot 1 as well counts this value twice.', 'The walk never reads slot 1. So prefix(1) is 0, and a range that ends at index 0 or begins at index 1 is wrong.'] },
      { line: 19, q: 'Which two prefixes give the range?', wrong: ['return this.prefix(right + 1) - this.prefix(left + 1);', 'return this.prefix(right) - this.prefix(left);'], why: ['The first left + 1 values contain the one at left, so it is taken away by mistake.', 'The first right values end just before index right, so the last value of the range is missing.'] },
    ],
  },
  say: [
    'Sums and changes are mixed. A plain array is slow for sums, and running totals are slow for changes.',
    'I store sums of blocks. Slot i ends at place i, and its length is the lowest 1 bit of i.',
    'For a prefix I add slot i and take this bit away until I am at 0. The blocks touch each other, so nothing is counted twice.',
    'For an update I add the change to slot i and add this bit, which gives the next longer slot over the same place.',
    'Both walks take at most about log n steps, and the space is O(n). For the minimum of a range I would use a segment tree.',
  ],
});

// ---------- 1334 ----------
const ROADS = [[0, 1, 2], [0, 3, 7], [1, 3, 1], [1, 4, 5], [2, 3, 1], [3, 4, 5]], AT = [[0, 0.3], [0.5, 0], [0, 1], [0.5, 0.75], [1, 0.35]];
// The table of example 1 after the rounds 0 to k; k = −1: the roads alone.
const after = k => { const t = AT.map((_, i) => AT.map((_, j) => (i === j ? 0 : Infinity))); ROADS.forEach(([a, b, w]) => { t[a][b] = t[b][a] = w; }); for (let m = 0; m <= k; m++) for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) t[i][j] = Math.min(t[i][j], t[i][m] + t[m][j]); return t; };
const both = pairs => pairs.flatMap(([i, j]) => [`${i},${j}`, `${j},${i}`]);
// cls: { class: ['row,column', ...] }
const table = (label, t, cls = {}) => G(label, t.map((r, i) => r.map((v, j) => ({ v: v === Infinity ? '∞' : v, c: Object.keys(cls).find(k => cls[k].includes(`${i},${j}`)) || (i === j ? 'out' : '') }))), { rh: t.map((_, i) => i), ch: t.map((_, i) => i) });
// cities: { class: [numbers] }; roads: { 'a,b': class }; lab: { city: text }
const map = (label, cities = {}, roads = {}, lab = {}) => GR(label, AT.map(([x, y], i) => ({ id: i, v: i, x, y, c: Object.keys(cities).find(k => cities[k].includes(i)) || '', lab: lab[i] || '' })), ROADS.map(([a, b, w]) => ({ a, b, w, c: roads[`${a},${b}`] || '' })));
const COUNT = ['  let best = -1, fewest = Infinity;', '  for (let i = 0; i < n; i++) {'];
const LISTS = ['  const roads = Array.from({ length: n }, () => []);', '  for (const [a, b, w] of edges) { roads[a].push([b, w]); roads[b].push([a, w]); }'];
const HEAD = 'function findTheCity(n, edges, distanceThreshold) {';

DSA.lesson(1334, {
  hand: {
    ask: 'The limit is 6. Which city has the fewest other cities within this distance?',
    why: 'City 0 reaches 1, 2 and 3. City 4 reaches 1, 2 and 3 as well. Between 0 and 4 it is 7. The other cities reach all four. In the tie, 4 is the greater number.',
    wrong: [
      [0, 'City 0 has the smallest count, but city 4 has the same one. In a tie the greatest number wins.'],
      [2, 'City 2 has only one road, but the roads alone do not count. Over city 3 it reaches all the others within 6.'],
      [3, 'This is the smallest count itself. The task asks for the number of the city.'],
    ],
  },
  ideas: [
    {
      name: 'Walk from each city', cx: ['O(n × E)', 'O(n + E)'],
      say: 'Start at a city with the full limit. Follow each road that is not too long, and mark the city that you reach. Then count the marked cities.',
      code: [HEAD, ...LISTS, ...COUNT, '    const seen = new Set([i]);', '    const walk = (u, left) => {', '      for (const [v, w] of roads[u])', '        if (!seen.has(v) && w <= left) { seen.add(v); walk(v, left - w); }', '    };', '    walk(i, distanceThreshold);', '    if (seen.size - 1 <= fewest) { fewest = seen.size - 1; best = i; }', '  }', '  return best;', '}'],
      fails: { d: { n: 4, edges: [[0, 1, 1], [0, 2, 1], [1, 2, 1], [2, 3, 1]], distanceThreshold: 2 }, why: 'From 0 the walk goes to 1 and on to 2. Now the limit is used up, so it never gets to 3. The direct road from 0 to 2 would leave 1 for the last step. But 2 is marked already.' },
      learn: 'The first way to a city is not always the shortest one. We need the shortest distance, and only then we count.',
    },
    {
      name: 'Dijkstra from each city', cx: ['O(n × E log n)', 'O(n + E)'], uses: ['Heap'],
      say: 'Find the shortest distances from one city with a heap, as in 743. Do this once for every city, and count the distances within the limit.',
      code: [HEAD, ...LISTS, ...COUNT, '    const dist = new Array(n).fill(Infinity), heap = new Heap((a, b) => a[0] - b[0]);', '    dist[i] = 0; heap.push([0, i]);', '    while (heap.size) {', '      const [d, u] = heap.pop();', '      if (d > dist[u]) continue;', '      for (const [v, w] of roads[u])', '        if (d + w < dist[v]) { dist[v] = d + w; heap.push([dist[v], v]); }', '    }', '    const near = dist.filter((x, j) => j !== i && x <= distanceThreshold).length;', '    if (near <= fewest) { fewest = near; best = i; }', '  }', '  return best;', '}'],
      but: 'n searches, each with a heap',
      extra: 'This is a good answer, and the better one for a large graph with few roads. But here n is at most 100. With many roads it is slower than n × n × n steps, and it needs a heap.',
      learn: 'The searches share many parts of their routes. Keep all distances in one n × n table, and let the pairs use each other.',
    },
    {
      name: 'One best stop per pair', cx: ['O(n³)', 'O(n²)'],
      say: 'Start with the roads in a table. Take one pair after another. For each pair, try every city as a stop in between, and keep the shortest way.',
      code: [HEAD, '  const dist = Array.from({ length: n }, () => new Array(n).fill(Infinity));', '  for (let i = 0; i < n; i++) dist[i][i] = 0;', '  for (const [a, b, w] of edges) { dist[a][b] = w; dist[b][a] = w; }', '  for (let i = 0; i < n; i++)', '    for (let j = 0; j < n; j++)', '      for (let k = 0; k < n; k++)', '        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);', ...COUNT, '    const near = dist[i].filter((x, j) => j !== i && x <= distanceThreshold).length;', '    if (near <= fewest) { fewest = near; best = i; }', '  }', '  return best;', '}'],
      fails: { d: { n: 5, edges: ROADS, distanceThreshold: 6 }, why: 'The pair 0, 2 comes before the pair 0, 3. At that moment, 0 to 3 is still the road of 7, so the way over 3 is 7 + 1 = 8. Later 0 to 3 falls to 3, but nobody looks at 0, 2 again.' },
      learn: 'Do not finish one pair and go on. Give one new stop to all pairs, and only then take the next stop.',
    },
  ],
  best: { name: 'Floyd–Warshall', cx: ['O(n³)', 'O(n²)'] },
  see: () => [
    { note: 'One cell for each pair, and the table reads the same in both directions. At the start a cell holds only the direct road, a route without a stop. 0 to 3 has a road of 7. The pair 0, 2 has no road, so it is ∞ for now.', panels: [map('example 1', { on: [0, 3] }, { '0,3': 'on' }), table('dist: roads only', after(-1), { on: both([[0, 3]]), bad: both([[0, 2]]) })] },
    { ask: { q: 'Round 0 changes nothing. In round 1, routes may also stop at city 1. Which pairs get a shorter distance?', right: '0, 3 and 0, 4', wrong: ['Only 0, 4: it has no road yet', '0, 3 and 0, 4 and 3, 4'], show: [map('city 1 may be a stop now', { r2: [1] }, {}, { 1: 'stop' }), table('before round 1', after(0), { r2: both([[0, 1], [1, 3], [1, 4]]) })] },
      note: 'From 0 over 1 to 3 it is 2 + 1 = 3, less than the road of 7. From 0 over 1 to 4 it is 2 + 5 = 7, less than ∞. From 3 over 1 to 4 it is 1 + 5 = 6, but the road has 5. So this cell stays.', panels: [map('0 → 1 → 3 beats the road of 7', { on: [0, 3], r2: [1] }, { '0,1': 'on', '1,3': 'on', '0,3': 'bad' }, { 1: 'stop' }), table('after round 1', after(1), { on: both([[0, 3], [0, 4]]), r2: both([[0, 1], [1, 3], [1, 4]]) })] },
    { ask: { q: 'Round 2 changes nothing. In round 3, city 3 may be a stop. What does the cell 0, 2 get?', right: '4', wrong: ['8', '3'], show: [table('before round 3', after(2), { on: both([[0, 2]]) }), map('city 3 may be a stop now', { on: [0, 2], r2: [3] }, {}, { 3: 'stop' })] },
      note: 'The way to 3 is not 7 any more. The cell holds 3, the route over city 1. Then 3 + 1 = 4. The route is 0, 1, 3, 2 with two stops, but we made only one addition. The stop 1 was already inside the cell 0, 3.', panels: [map('0 → 1 → 3 → 2', { on: [0, 2], sel: [1], r2: [3] }, { '0,1': 'on', '1,3': 'on', '2,3': 'on' }, { 3: 'stop' }), table('3 + 1 = 4', after(2).map((r, i) => r.map((v, j) => (i + j === 2 && i !== j ? 4 : v))), { on: both([[0, 2]]), sel: both([[0, 3], [2, 3]]) })] },
    { ask: { q: 'Can we trust these cells? Take the shortest route from i to j that stops at 3 in round 3. Which stops can its two parts have?', right: 'Only 0, 1 and 2', wrong: ['0 to 3, with 3 once more', 'All five cities'], show: [G('a route over 3', [[{ v: 'i', c: 'on' }, { v: '…', c: '' }, { v: '3', c: 'r2' }, { v: '…', c: '' }, { v: 'j', c: 'on' }]])] },
      note: 'In round 3 only the cities 0 to 3 are allowed. A part that comes back to 3 makes a circle, and a circle only adds length. So the parts can only stop at 0, 1 or 2. The table had the best routes of this kind before the round. After the last round, all cities are allowed.', panels: [G('both parts are known before round 3 (0–2: only these cities as stops)', [[{ v: 'i', c: 'on' }, { v: '0–2', c: 'sel' }, { v: '3', c: 'r2' }, { v: '0–2', c: 'sel' }, { v: 'j', c: 'on' }]])] },
    { ask: { q: 'Round 3 writes into the table that it reads. What happens to the cell 0, 3 in this round?', right: 'It keeps its value', wrong: ['It can still get shorter', 'It is doubled'], show: [table('row 3 and column 3 are read in round 3', after(2), { r2: both([[0, 3], [1, 3], [2, 3], [3, 4]]), on: ['3,3'] })] },
      note: 'For 0 and 3, the way over 3 is 3 + 0: the last part goes from 3 to 3. That is never shorter. So row 3 and column 3 stand still in round 3, and these are the cells we read. One table is enough, and the order of the pairs in a round does not matter.', panels: [table('after round 3', after(3), { r2: both([[0, 3], [1, 3], [2, 3], [3, 4]]), hit: both([[0, 2], [1, 2], [2, 4]]) })] },
    { ask: { q: 'Round 4 changes nothing, so the table is final. The limit is 6. Row 0 has the distances 2, 4, 3, 7 and row 4 has 7, 5, 6, 5. How many near cities do 0 and 4 have?', right: '3 and 3', wrong: ['3 and 2', '4 and 4'] },
      note: 'The 7 is too long, but the 6 is exactly the limit, and that counts. The rows 1, 2 and 3 have no number above 6, so these cities have 4 near cities each. We go from city 0 to city 4 and also accept an equal count. So city 4 takes over from city 0.', panels: [table('green: within 6; red: too far', after(4), { bad: both([[0, 4]]), hit: ['0,1', '0,2', '0,3', '4,1', '4,2', '4,3'] })] },
  ],
  parts: [
    { name: 'The empty table', lines: [2, 3], what: 'All cells are ∞, and the diagonal is 0.', why: '∞ means that no route is known. Any real route is shorter, so no special case is needed.' },
    { name: 'The roads', lines: [4, 4], what: 'Write each road into two cells.', why: 'You can drive it in both directions. These are the routes without a stop.' },
    { name: 'One new stop', lines: [5, 7], what: 'k is the outer loop. For each k, go through all pairs i, j.', why: 'A later round reads cells of any pair. So all pairs must be ready before k moves on.' },
    { name: 'The comparison', lines: [8, 8], what: 'Is the way to k and on from k shorter than the old value? Then store it.', why: 'The best route either does not use k, or it is cut by k into two known parts.' },
    { name: 'Count a row', lines: [9, 11], what: 'Count the distances up to the limit, but not the city itself.', why: 'The distance to itself is 0, so the filter must leave it out by its index.' },
    { name: 'Smallest count, last city', lines: [12, 14], what: 'Take the city when its count is smaller or equal.', why: 'The cities come in rising order. So the last one with the smallest count has the greatest number.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What does one road put into the table?', wrong: ['for (const [a, b, w] of edges) dist[a][b] = w;'], why: ['The road works in both directions. Here you can only drive from the smaller number to the greater one.'] },
      { line: 8, q: 'When does the way over k go into the cell?', wrong: ['dist[i][j] = dist[i][k] + dist[k][j];', 'if (dist[i][k] + dist[k][j] <= distanceThreshold) dist[i][j] = dist[i][k] + dist[k][j];'], why: ['This also replaces a shorter distance with a longer one, and even a road with ∞.', 'Within the limit is not the same as shorter. A short distance can be replaced by a longer one, and routes built from it become too long.'] },
      { line: 11, q: 'Which cities of the row are near?', wrong: ['const near = dist[i].filter((x, j) => j !== i && x < distanceThreshold).length;', 'const near = dist[i].filter((x, j) => j !== i && x < Infinity).length;'], why: ['A distance of exactly the limit counts too. Here it is left out.', 'This counts every city that can be reached at all. The limit is not used.'] },
      { line: 12, q: 'When does city i take the lead?', wrong: ['if (near < fewest) { fewest = near; best = i; }', 'if (near >= fewest) { fewest = near; best = i; }'], why: ['With an equal count, the first city stays. The task wants the greatest number.', 'fewest starts at ∞, and no count is that large. So no city is ever taken, and the result is −1.'] },
    ],
  },
  say: [
    'I need the shortest distance for every pair, and n is at most 100. So I use one table and Floyd–Warshall.',
    'The table starts with the roads. In each round I allow one more city as a stop.',
    'For each pair I compare the old distance with the way to this city and on from it. Both parts are already the best without it.',
    'The loop over the stop must be the outer one, so that all pairs are ready before the next round.',
    'Then I count each row and accept equal counts, so the last city wins a tie. It is O(n³) time and O(n²) space.',
  ],
});
})();
