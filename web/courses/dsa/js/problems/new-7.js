// Famous algorithms, part 7: the Fenwick tree (307) and Floyd–Warshall (1334).
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-7.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// "2, 3 and 5"
const list = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const minus = v => String(v).replace('-', '−');
const inSum = v => (v < 0 ? `(${minus(v)})` : String(v));   // a negative number inside a sum: 4 + (−3)

// ---------- 307 ----------
const low = i => i & -i;
const span = i => (low(i) === 1 ? `place ${i}` : `places ${i - low(i) + 1} to ${i}`);
// The slots that cover one place, from the shortest to the longest.
const over = (place, n) => { const out = []; for (let i = place; i <= n; i += low(i)) out.push(i); return out; };
// The picture of the page: the values on top, then one row per slot length. A cell names the slot that covers this place.
const cover = (nums, slotCls, placeCls) => {
  const n = nums.length, rows = [nums.map((v, i) => ({ v, c: placeCls(i + 1) || '' }))], rh = ['nums'];
  for (let len = 1; len <= n; len *= 2) {
    rows.push(nums.map((_, i) => { const slot = Math.ceil((i + 1) / len) * len; return low(slot) === len && slot <= n ? { v: 's' + slot, c: slotCls(slot) || '' } : { v: '', c: 'none' }; }));
    rh.push(`${len}\u00a0long`);
  }
  return G('which slot covers which place (s6 = slot 6; the numbers on top are the places)', rows, { rh, ch: nums.map((_, i) => i + 1) });
};

DSA.problem({
  num: 307,
  full: {
    text: [
      'Write a class NumArray. It gets an array of whole numbers when it is created. After that, two kinds of calls come in any order.',
      ['update(index, val) puts val at this index. The old value there is replaced. Nothing is added to it.', 'sumRange(left, right) returns the sum of all values from index left to index right. Both ends are included.', 'Indexes start at 0.', 'A sum always uses the values as they are at that moment, after all updates so far.'],
      'There can be 30,000 values and 30,000 calls. So neither of the two calls should walk over the whole array.',
    ],
    methods: [['NumArray(nums)', 'creates the object with the values of nums'], ['update(index, val)', 'replaces the value at index with val; it returns nothing'], ['sumRange(left, right)', 'returns the sum from index left to index right, both included']],
    limits: ['1 ≤ nums.length ≤ 3 × 10⁴', '−100 ≤ nums[i], val ≤ 100', '0 ≤ index < nums.length', '0 ≤ left ≤ right < nums.length', 'At most 3 × 10⁴ calls of update and sumRange are made.'],
    fits: d => { const a = d.init[0], small = v => Number.isInteger(v) && Math.abs(v) <= 100, at = i => Number.isInteger(i) && i >= 0 && i < a.length; return d.init.length === 1 && a.length >= 1 && a.length <= 3e4 && a.every(small) && d.ops.length <= 3e4 && d.ops.every(([m, x, y]) => (m === 'update' ? at(x) && small(y) : m === 'sumRange' && at(x) && at(y) && x <= y)); },
    notes: [
      'The first sum is 7 + 1 + 3 + 6 + 5 = 22. Then the 7 at index 2 becomes 3, so the same range gives 18. The last call adds 2 + 3 + 1 + 3 = 9.',
      'The 1 at index 0 becomes 6. All eight values then add up to 17. The last call asks for index 3 only, and the value there is −3.',
      'The only value is 7. It becomes −3 and then 4. Each update replaces the value before it, so the last sum is 4.',
    ],
  },
  ask: 'Build a class around an array of numbers. One call replaces a value, and one call returns the sum of a range of indexes. Both kinds of calls are mixed, and both must be fast.',
  signals: ['Many sums of ranges, and the values change between the questions.', 'A plain array makes the sum slow. Prefix sums make the change slow. You need something in between.'],
  hints: ['With running totals, a sum is fast. How many totals must you repair when the first value changes?', 'Store sums of blocks with different lengths: 1, 2, 4, 8 and so on. Every prefix can be put together from a few blocks, because every number is a sum of a few powers of two.', 'Let slot i hold the last block of the first i values. Its length is the lowest 1 bit of i. A sum takes this bit off again and again. An update adds this bit again and again.'],
  idea: 'Cut a count into powers of two, the largest first: 6 = 4 + 2. Slot 6 holds only the last part, and slot 4 holds the four values before it. So the slots of a prefix join without a gap. For an update, start at the slot that ends at the changed place. Slot i plus its own length is the next slot that covers it: that slot is at least twice as long. A slot between the two ends m places after i, and it is at most m long. So it begins after place i and does not hold the changed value.',
  steps: ['Make n + 1 slots with 0. Slot 0 is not used, so place = index + 1.', 'In an update, work out the change: the new value minus the old one. Store the new value.', 'Add the change to slot index + 1. Then add the lowest 1 bit of the slot number to it, and repeat while it is at most n.', 'For the sum of the first i values, add slot i. Then take the lowest 1 bit of i away, and repeat until i is 0.', 'A range is the sum of the first right + 1 values minus the sum of the first left values.', 'Build the slots by calling update once for each value.'],
  key: 'Each slot sums a block as long as the lowest 1 bit of its number. Take that bit away to add up, add it to update.',
  recap: ['Count places from 1: number 0 has no 1 bit, so the walk would stand still there.', 'One slot: it sums the block that ends at its place, as long as its lowest 1 bit.', 'Sum of a prefix: add the slot, take the lowest 1 bit away, and stop at 0.', 'Update: add the change to the slot, then add the lowest 1 bit to go to the next longer one.', 'Range: the prefix up to the right end, minus the prefix before the left end.'],
  cx: 'O(log n) time for each call: a number up to n has about log n bits, and every step clears one bit or moves the lowest one up. Building makes n updates, O(n log n). O(n) space: n + 1 slots and a copy of the values.',
  traps: [
    'Adding val to the slots, not the change. With [7] and update(0, 3), the sum becomes 10 and not 3.',
    'Starting the update at slot index. For index 0 this is slot 0, which has no 1 bit. The loop adds 0 to i and never ends.',
    'Not storing the new value in nums. The next update of the same index then subtracts a value that is out of date.',
    'Ending the update loop at i < n. Slot n is never filled. With [7], every sum is 0.',
    'Subtracting the prefix up to and including left. The value at left belongs to the range, so only the values before it go away.',
  ],
  follow: 'A segment tree solves it too, also in O(log n) for both calls. It stores the sum of the whole array, of both halves, of all quarters and so on. It needs more code and about twice the space or more. But it also works for the smallest or largest value of a range. The Fenwick tree gets a range by subtracting, and a minimum cannot be subtracted. If nothing changes, plain prefix sums (303) are enough.',
  fn: 'NumArray',
  code: [
    'class NumArray {',
    '  constructor(nums) {',
    '    this.n = nums.length;',
    '    this.nums = new Array(this.n).fill(0);',
    '    this.tree = new Array(this.n + 1).fill(0);   // slot i ends at place i, i & -i long',
    '    nums.forEach((x, i) => this.update(i, x));',
    '  }',
    '  update(index, val) {',
    '    const change = val - this.nums[index];',
    '    this.nums[index] = val;',
    '    for (let i = index + 1; i <= this.n; i += i & -i) this.tree[i] += change;',
    '  }',
    '  prefix(count) {                                // sum of the first count values',
    '    let sum = 0;',
    '    for (let i = count; i > 0; i -= i & -i) sum += this.tree[i];',
    '    return sum;',
    '  }',
    '  sumRange(left, right) {',
    '    return this.prefix(right + 1) - this.prefix(left);',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [[4, 2, 7, 1, 3, 6, 5]], ops: [['sumRange', 2, 6], ['update', 2, 3], ['sumRange', 2, 6], ['sumRange', 1, 4]] },
    { init: [[1, 0, 2, -3, 4, 1, 5, 2]], ops: [['update', 0, 6], ['sumRange', 0, 7], ['sumRange', 3, 3]] },
    { init: [[7]], ops: [['update', 0, -3], ['update', 0, 4], ['sumRange', 0, 0]] },
  ],
  gen: () => { const n = 1 + rnd(8); return { init: [R(n, -5, 9)], ops: Array.from({ length: 1 + rnd(6) }, () => { const l = rnd(n); return Math.random() < 0.5 ? ['update', l, R(1, -5, 9)[0]] : ['sumRange', l, l + rnd(n - l)]; }) }; },
  tests: [
    [{ init: [[5]], ops: [['sumRange', 0, 0]] }, [5]],
    [{ init: [[5]], ops: [['update', 0, 2], ['update', 0, 4], ['sumRange', 0, 0]] }, [null, null, 4]],
    [{ init: [[1, 2]], ops: [['update', 1, 5], ['sumRange', 0, 1], ['sumRange', 0, 0], ['sumRange', 1, 1]] }, [null, 6, 1, 5]],
    [{ init: [[1, 2, 3, 4]], ops: [['sumRange', 0, 3], ['update', 0, 0], ['sumRange', 0, 3], ['sumRange', 1, 2]] }, [10, null, 9, 5]],
    [{ init: [[4, 2, 7, 1, 3, 6, 5]], ops: [['sumRange', 2, 6], ['update', 2, 3], ['sumRange', 2, 6], ['sumRange', 1, 4]] }, [22, null, 18, 9]],
    [{ init: [[1, 1, 1, 1, 1, 1, 1, 1]], ops: [['update', 4, -4], ['sumRange', 4, 7], ['sumRange', 0, 3], ['sumRange', 0, 7]] }, [null, -1, 4, 3]],
  ],
  // Slow and independent: a plain copy of the array, and every range is added up again.
  brute: d => { const a = d.init[0].slice(); return d.ops.map(([m, x, y]) => { if (m === 'update') { a[x] = y; return null; } let sum = 0; for (let i = x; i <= y; i++) sum += a[i]; return sum; }); },
  run(d) {
    const start = d.init[0], n = start.length, F = [], s = rec(F), nums = new Array(n).fill(0), tree = new Array(n + 1).fill(0), res = [], sums = [];
    const show = (slotCls = () => '', placeCls = () => '') => [cover(nums, slotCls, placeCls), A('tree (slot 0 is not used)', tree.map(minus), { cls: i => (i ? slotCls(i) || '' : 'out') })].concat(sums.length ? [L('sums returned', sums.map(minus))] : []);
    s(5, `Make ${n > 1 ? `the slots 1 to ${n}, all 0` : 'slot 1 with the value 0'}. Slot i ends at place i. It is as long as the lowest 1 bit of i. So slot 1 covers one place${n > 1 ? ', and slot 2 covers two' : ''}. Place = index + 1.`, show(), [['n', n]]);
    start.forEach((x, k) => {
      const p = k + 1, hit = over(p, n); nums[k] = x; hit.forEach(i => { tree[i] += x; });
      s(11, `Build: index ${k} gets ${minus(x)}. It stands at place ${p}. Place ${p} lies in ${hit.length === 1 ? `slot ${hit[0]} only` : `the slots ${list(hit)}`}, so add ${minus(x)} there.`, show(i => (hit.includes(i) ? 'on' : ''), q => (q === p ? 'on' : q < p ? 'pre' : 'out')), [['index', k], ['val', minus(x)], ['slots', hit.join(' → ')]]);
    });
    // One prefix sum. lead: how its first note begins; kept: the length of the longer prefix, when this one is taken away from it.
    const prefix = (count, lead, kept) => {
      let sum = 0; const used = [], mark = kept ? 'bad' : 'sel';
      if (!count) { s(16, `${lead}prefix(0) is the sum of no values. The loop does not run, and the result is 0.`, show(() => '', q => (q <= kept ? 'sel' : '')), [['count', 0], ['sum', 0]]); return 0; }
      for (let i = count; i > 0; i -= low(i)) {
        const before = sum, next = i - low(i), from = i + (used.length ? low(used[used.length - 1]) : 0); sum += tree[i]; used.push(i);
        const ask = used.length > 1 ? { ask: { q: `Slot ${from} covers ${span(from)}. Which slot must come next in prefix(${count})?`, right: `slot ${i}`, wrong: [...new Set([from - 1, i - 1, i + low(i) * 2, from + 1, from + 2])].filter(x => x > 0 && x <= n && x !== i && x !== from).map(x => `slot ${x}`).concat('none, the walk ends').slice(0, 2) } } : {};
        s(15, `${used.length === 1 ? `${lead}prefix(${count}) starts at slot ${i}` : `Go on at ${from} − ${low(from)} = ${i}. Slot ${i}`}${used.length === 1 ? '. It' : ''} holds ${span(i)}: sum = ${used.length === 1 ? '' : `${inSum(before)} + ${inSum(tree[i])} = `}${minus(sum)}. ${next ? `The first ${plural(next, 'value')} ${next === 1 ? 'is' : 'are'} still missing.` : 'Nothing is left in front, so this prefix is ready.'}`,
          show(x => (x === i ? 'on' : used.includes(x) ? mark : ''), q => (q > next && q <= count ? mark : kept && q > count && q <= kept ? 'sel' : '')), [['count', count], ['i', i], ['i & -i', low(i)], ['sum', minus(sum)]], ask);
      }
      return sum;
    };
    d.ops.forEach(([m, x, y], at) => {
      if (m === 'update') {
        const old = nums[x], change = y - old, p = x + 1, hit = over(p, n), done = []; nums[x] = y; res.push(null);
        s(10, `Call ${at + 1}, update(${x}, ${minus(y)}): place ${p} goes from ${minus(old)} to ${minus(y)}. The change is ${minus(y)} − ${inSum(old)} = ${minus(change)}. ${change ? 'Every slot over this place needs it.' : 'Nothing really changes, but the code runs as usual.'}`, show(() => '', q => (q === p ? 'on' : '')), [['index', x], ['val', minus(y)], ['change', minus(change)]]);
        hit.forEach((i, t) => {
          const was = tree[i], next = i + low(i), from = hit[t - 1]; tree[i] += change; done.push(i);
          s(11, `${t ? `Go on at ${from} + ${low(from)} = ${i}. ` : ''}Slot ${i} covers ${span(i)}${low(i) > 1 ? `, and place ${p} is one of them` : ''}. Add the change: ${minus(was)} + ${inSum(change)} = ${minus(tree[i])}. ${next > n ? `Next would be ${next}, but the last slot is ${n}. Done.` : ''}`.trim(), show(z => (z === i ? 'on' : done.includes(z) ? 'sel' : ''), q => (q === p ? 'on' : '')), [['i', i], ['i & -i', low(i)], ['change', minus(change)], [`tree[${i}]`, minus(tree[i])]],
            t ? { ask: { q: `Place ${p} changed, and slot ${from} is repaired. Which slot is the next one that covers place ${p}?`, right: `slot ${i}`, wrong: [...new Set([from + 1, i + 1, i - 1, i + 2])].filter(z => z <= n && z !== i && z !== from).map(z => `slot ${z}`).concat('none, the update is done').slice(0, 2) } } : {});
        });
        return;
      }
      const a = prefix(y + 1, `Call ${at + 1}, sumRange(${x}, ${y}): `, 0), b = prefix(x, `Call ${at + 1}, now the part in front of place ${x + 1}: `, y + 1), out = a - b; res.push(out); sums.push(out);
      s(19, `The first ${plural(y + 1, 'value')} minus the first ${plural(x, 'value')}: this leaves ${x === y ? `place ${x + 1}` : `the places ${x + 1} to ${y + 1}`}. ${minus(a)} − ${inSum(b)} = ${minus(out)}.`, show(() => '', q => (q > x && q <= y + 1 ? 'hit' : '')), [['left', x], ['right', y], ['result', minus(out)]]);
    });
    s(d.ops[d.ops.length - 1][0] === 'update' ? 11 : 19, `All calls are done. ${sums.length ? `The ${sums.length > 1 ? 'sums were' : 'sum was'} ${list(sums.map(minus))}.` : 'No sum was asked, so nothing was returned.'}`, show(), [['calls', d.ops.length]], { end: true });
    F.res = res; return F;
  },
});

// ---------- 1334 ----------
const fmt = x => (x === Infinity ? '∞' : String(x));
// Places on a circle. The order around the circle is the one with the fewest crossing roads.
const around = (n, edges) => {
  const ring = Array.from({ length: n }, (_, i) => ({ x: 0.5 + 0.44 * Math.cos(2 * Math.PI * i / n - Math.PI / 2), y: 0.46 + 0.42 * Math.sin(2 * Math.PI * i / n - Math.PI / 2) }));
  let best = null, least = Infinity;
  const crossings = seat => { let c = 0; edges.forEach(([a, b], e) => edges.slice(e + 1).forEach(([u, v]) => { const [p, q] = [seat[a], seat[b]].sort((x, y) => x - y), inside = x => x > p && x < q, off = x => x !== p && x !== q; if (off(seat[u]) && off(seat[v]) && inside(seat[u]) !== inside(seat[v])) c++; })); return c; };
  const sit = order => {
    if (!least) return;
    if (order.length === n) { const seat = []; order.forEach((c, i) => { seat[c] = i; }); const c = crossings(seat); if (c < least) { least = c; best = seat; } return; }
    for (let c = 1; c < n; c++) if (!order.includes(c)) sit([...order, c]);
  };
  sit([0]);
  return best.map(i => ring[i]);
};

DSA.problem({
  num: 1334,
  full: {
    text: [
      'There are n cities, numbered from 0 to n − 1. Some pairs of cities are joined by a road. The road [a, b, w] has the length w and can be used in both directions.',
      ['The distance between two cities is the length of the shortest route between them. A route may pass through other cities.', 'City b is near city a when their distance is at most distanceThreshold. A distance of exactly this value counts.', 'A city is never counted as near to itself.', 'If there is no route between two cities, they are not near each other.'],
      'Count the near cities for each city. Return the number of the city with the smallest count. If several cities share the smallest count, return the greatest number among them.',
    ],
    input: [['n', 'number', 'how many cities there are'], ['edges', 'number[][]', 'the roads, each [city, city, length]'], ['distanceThreshold', 'number', 'the longest distance that still counts as near']],
    output: ['number', 'the city with the fewest near cities; in a tie, the greatest number'],
    limits: ['2 ≤ n ≤ 100', '1 ≤ edges.length ≤ n × (n − 1) / 2', '0 ≤ a < b < n', '1 ≤ w ≤ 10⁴ and 1 ≤ distanceThreshold ≤ 10⁴', 'There is at most one road between two cities.'],
    fits: d => { const whole = (v, a, b) => Number.isInteger(v) && v >= a && v <= b; return whole(d.n, 2, 100) && whole(d.distanceThreshold, 1, 1e4) && d.edges.length >= 1 && new Set(d.edges.map(([a, b]) => a + ',' + b)).size === d.edges.length && d.edges.every(([a, b, w]) => whole(a, 0, d.n - 1) && whole(b, 0, d.n - 1) && a < b && whole(w, 1, 1e4)); },
    notes: [
      'City 0 is near 1, 2 and 3. City 4 is near 1, 2 and 3 too. The distance between 0 and 4 is 7, over city 1, and that is more than 6. The cities 1, 2 and 3 have four near cities each. So 0 and 4 share the smallest count, and 4 is the greater number.',
      'Both roads are longer than 3. No city has a near city, so all counts are 0. The greatest number wins the tie.',
      'City 2 has no road, so it has 0 near cities. The other three are all near each other: from 0 to 3 it is 2 + 2 = 4 over city 1.',
    ],
  },
  ask: 'Cities are joined by roads with lengths. For each city, count the other cities whose shortest route is at most a given limit. Return the city with the smallest count, and the greatest number in a tie.',
  signals: ['You need the shortest distance between every pair of nodes, not from one start only.', 'The graph is small: with at most 100 nodes, n × n × n steps are only one million.'],
  hints: ['Counting is easy when you know the shortest distance of every pair. Can a longer road be beaten by a route over other cities?', 'Begin with the roads alone. Then allow one city after another as a stop on the way. What can change for a pair when one more city is allowed?', 'Keep an n by n table. In round k, a pair may get shorter by going to k and on from k. Compare for all pairs. After the last round, count in each row the cities within the limit.'],
  idea: 'After round k, each cell holds the shortest route that uses only the cities 0 to k as stops. Why? A shortest route passes city k at most once, because a circle only adds length. If it does not use k, the old value stays right. If it does, k cuts it into two parts. Both parts use only earlier stops, so the table already has them. After the last round, every city is allowed, and the distances are final.',
  steps: ['Make an n by n table: 0 from a city to itself, the length for each road in both directions, and ∞ everywhere else.', 'Take the cities one after another as the new stop k. This is the outer loop.', 'For every pair i, j, compare the old distance with the way over k. Keep the smaller one.', 'For each city, count the other cities with a distance of at most the limit.', 'Go through the cities from 0 upwards. Take a city when its count is smaller than or equal to the best one so far.'],
  key: 'Allow one more city as a stop in each round, and ask every pair: is it shorter to go over this city?',
  recap: ['Table of all pairs: start with the roads alone, and infinity where there is none.', 'Outer loop over the new stop: all pairs finish this round before the next city is allowed.', 'One comparison for a pair: the old distance, or the way to the new stop and on from it.', 'Count each row: the other cities within the limit, and exactly the limit counts too.', 'Tie: take the later city, because the greatest number is wanted.'],
  cx: 'O(n³) time: for each of the n stops, all n × n pairs are compared once. For 100 cities that is one million steps. O(n²) space: the table has one cell for each pair of cities.',
  traps: [
    'Putting the loop over the stop k inside the loops over i and j. A pair is then finished before the parts of its route are known. Example 1 gives 0 and not 4.',
    'Writing near < fewest. In a tie the first city stays, but the task wants the greatest number. Example 1 gives 0 again.',
    'Storing each road in one direction only. The rows are then too empty, and the counts are too small.',
    'Counting only direct roads. In example 1, the road from 0 to 3 is 7 long, but the route over 1 has the length 3.',
    'Using the largest int as ∞ in Java or C++. ∞ plus a road then turns negative, and it looks like a very short way. Take a value like 10⁹.',
  ],
  follow: 'You can also run Dijkstra (743) once from every city. That is better when the graph is large and has few roads. Floyd–Warshall is shorter to write and fits small graphs, or graphs with many roads. It also allows negative lengths on one-way roads. If a cell on the diagonal falls below 0 at the end, there is a circle with a negative sum. Then some pairs have no shortest route.',
  fn: 'findTheCity',
  code: [
    'function findTheCity(n, edges, distanceThreshold) {',
    '  const dist = Array.from({ length: n }, () => new Array(n).fill(Infinity));',
    '  for (let i = 0; i < n; i++) dist[i][i] = 0;',
    '  for (const [a, b, w] of edges) { dist[a][b] = w; dist[b][a] = w; }',
    '  for (let k = 0; k < n; k++)            // k is the city that may now be a stop',
    '    for (let i = 0; i < n; i++)',
    '      for (let j = 0; j < n; j++)',
    '        if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];',
    '  let best = -1, fewest = Infinity;',
    '  for (let i = 0; i < n; i++) {',
    '    const near = dist[i].filter((x, j) => j !== i && x <= distanceThreshold).length;',
    '    if (near <= fewest) { fewest = near; best = i; }   // <= lets the later city win a tie',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges, d.distanceThreshold),
  presets: [
    { n: 5, edges: [[0, 1, 2], [0, 3, 7], [1, 3, 1], [1, 4, 5], [2, 3, 1], [3, 4, 5]], distanceThreshold: 6 },
    { n: 3, edges: [[0, 1, 4], [1, 2, 5]], distanceThreshold: 3 },
    { n: 4, edges: [[0, 1, 2], [0, 3, 9], [1, 3, 2]], distanceThreshold: 4 },
  ],
  gen: () => { const n = 2 + rnd(4), edges = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.random() < 0.55) edges.push([a, b, 1 + rnd(9)]); if (!edges.length) edges.push([0, n - 1, 1 + rnd(9)]); return { n, edges, distanceThreshold: 1 + rnd(12) }; },
  tests: [
    [{ n: 2, edges: [[0, 1, 3]], distanceThreshold: 3 }, 1],
    [{ n: 3, edges: [[0, 1, 1]], distanceThreshold: 5 }, 2],
    [{ n: 3, edges: [[1, 2, 1]], distanceThreshold: 5 }, 0],
    [{ n: 3, edges: [[0, 1, 2], [1, 2, 2]], distanceThreshold: 3 }, 2],
    [{ n: 4, edges: [[0, 2, 1], [1, 3, 1], [2, 3, 1]], distanceThreshold: 6 }, 3],
    [{ n: 4, edges: [[0, 1, 1], [0, 2, 1], [1, 2, 1], [2, 3, 1]], distanceThreshold: 2 }, 3],
    [{ n: 5, edges: [[0, 1, 2], [0, 3, 7], [1, 3, 1], [1, 4, 5], [2, 3, 1], [3, 4, 5]], distanceThreshold: 6 }, 4],
  ],
  // Slow and independent: walk every route without a repeated city, and note each city that is reached within the limit.
  brute: d => {
    const counts = Array.from({ length: d.n }, (_, start) => { const near = new Set(), go = (u, long, seen) => d.edges.forEach(([a, b, w]) => { const v = a === u ? b : b === u ? a : -1; if (v < 0 || seen.includes(v) || long + w > d.distanceThreshold) return; near.add(v); go(v, long + w, seen.concat(v)); }); go(start, 0, [start]); return near.size; });
    return counts.lastIndexOf(Math.min(...counts));
  },
  run(d) {
    const { n, edges, distanceThreshold: limit } = d, F = [], s = rec(F), pos = around(n, edges), dist = Array.from({ length: n }, () => new Array(n).fill(Infinity)), ids = pos.map((_, i) => i);
    const map = (cls, lab = () => '') => GR('roads and their lengths', pos.map((p, i) => ({ id: i, v: i, x: p.x, y: p.y, c: cls(i) || '', lab: lab(i) })), edges.map(([a, b, w]) => ({ a, b, w, c: '' })));
    const table = marks => G('dist: from the city of the row to the city of the column', dist.map((r, i) => r.map((v, j) => ({ v: fmt(v), c: marks[`${i},${j}`] || (i === j ? 'out' : '') }))), { rh: ids, ch: ids });
    s(2, `One row and one column for each of the ${n} cities. No distance is known yet, so every cell is ∞.`, [map(() => ''), table({})], [['n', n], ['distanceThreshold', limit]]);
    ids.forEach(i => { dist[i][i] = 0; });
    s(3, 'From a city to itself the distance is 0. These cells form the diagonal.', [map(() => ''), table(Object.fromEntries(ids.map(i => [`${i},${i}`, 'on'])))], [['n', n], ['distanceThreshold', limit]]);
    const roads = {}; edges.forEach(([a, b, w]) => { dist[a][b] = w; dist[b][a] = w; roads[`${a},${b}`] = roads[`${b},${a}`] = 'on'; });
    s(4, `Write down the ${plural(edges.length, 'road')}, each one in both directions. These are the routes without any stop.`, [map(() => ''), table(roads)], [['roads', edges.length], ['distanceThreshold', limit]]);
    for (let k = 0; k < n; k++) {
      const cross = () => Object.fromEntries(ids.flatMap(x => (x === k ? [] : [[`${x},${k}`, 'r2'], [`${k},${x}`, 'r2']]))), mapK = (i, j) => map(x => (x === k ? 'r2' : x === i || x === j ? 'on' : ''), x => (x === k ? 'stop' : ''));
      const better = ids.flatMap(i => ids.filter(j => j > i && dist[i][k] + dist[k][j] < dist[i][j]).map(j => [i, j]));   // round k does not change row k or column k, so this list stays right
      if (!better.length) { s(8, `Round ${k}: city ${k} may be a stop now. No pair gets a shorter route over city ${k}, so the table stays as it is.`, [mapK(), table(cross())], [['k', k], ['shorter pairs', 0]]); continue; }
      s(5, `Round ${k}: city ${k} may be a stop now. For each pair, add the way to ${k} (column ${k}) and the way on from ${k} (row ${k}).`, [mapK(), table(cross())], [['k', k]]);
      better.forEach(([i, j]) => {
        const old = dist[i][j], a = dist[i][k], b = dist[k][j], sum = a + b; dist[i][j] = sum; dist[j][i] = sum;
        const wrong = [...new Set([fmt(old), String(Math.max(a, b)), String(sum + 1)])].filter(x => x !== String(sum)).slice(0, 2);
        s(8, `From ${i} to ${j}: ${a} to the stop ${k} and ${b} on from there make ${sum}. That is less than ${fmt(old)}, so store ${sum}. The way back, from ${j} to ${i}, gets the same value in this round.`, [mapK(i, j), table({ [`${i},${k}`]: 'sel', [`${k},${j}`]: 'sel', [`${i},${j}`]: 'on', [`${j},${i}`]: 'on' })], [['k', k], ['i', i], ['j', j], ['old', fmt(old)], ['new', sum]],
          { ask: { q: `The cell for ${i} and ${j} holds ${fmt(old)}. From ${i} to ${k} it is ${a}, and from ${k} to ${j} it is ${b}. What does the cell hold after this step?`, right: String(sum), wrong } });
      });
    }
    let best = -1, fewest = Infinity;
    for (let i = 0; i < n; i++) {
      const near = ids.filter(j => j !== i && dist[i][j] <= limit), c = near.length, was = best, tie = c === fewest, who = c ? `${c === 1 ? 'city' : 'the cities'} ${list(near)}` : 'no other city';
      const ask = i ? { ask: { q: `City ${i} has ${plural(c, 'near city').replace('citys', 'cities')}. The best so far is city ${was} with ${fewest}. Which city leads now?`, right: `city ${c <= fewest ? i : was}`, wrong: [`city ${c <= fewest ? was : i}`, 'both of them'] } } : {};
      const text = !i ? 'It is the first count, so city 0 leads.' : tie ? `City ${was} has the same count. The greater number wins, so city ${i} leads now.` : c < fewest ? `That is fewer than ${fewest}, so city ${i} leads now.` : `That is more than ${fewest}, so city ${was} stays.`;
      if (c <= fewest) { fewest = c; best = i; }
      s(12, `Row ${i}: within ${limit} there ${c > 1 ? 'are' : 'is'} ${who}. The count is ${c}. ${text}`, [map(x => (x === i ? 'on' : near.includes(x) ? 'sel' : '')), table(Object.fromEntries(ids.map(j => [`${i},${j}`, j === i ? 'out' : near.includes(j) ? 'sel' : 'bad'])))], [['i', i], ['near', c], ['fewest', fewest], ['best', best]], ask);
    }
    s(14, `City ${best} has ${fewest ? `only ${plural(fewest, 'near city').replace('citys', 'cities')}` : 'no near city'}, and no city with a greater number has so few. Return ${best}.`, [map(x => (x === best ? 'hit' : '')), table(Object.fromEntries(ids.map(j => [`${best},${j}`, 'hit'])))], [['best', best], ['fewest', fewest]], { end: true });
    F.res = best; return F;
  },
});
})();
