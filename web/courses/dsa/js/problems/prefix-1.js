// Prefix sums, part 1: the prefix array, the running sum, and prefix sums with a map.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/prefix-1.js
(() => {
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list)].filter(x => x !== right).slice(0, 2); return out.length ? out : ['Nothing changes']; };
const sumOf = list => list.reduce((p, q) => p + q, 0);
// A negative number inside a sum is shown in brackets: 1 + (-5).
const P = v => (v < 0 ? `(${v})` : String(v));

DSA.problem({
  num: 303,
  full: {
    text: [
      'Write a class called NumArray. It gets an array of whole numbers once, when it is created. After that it must answer many questions about sums.',
      'Each question names two indexes, left and right. The answer is the sum of all values from index left to index right.',
      ['Both ends are included. If left and right are equal, the answer is that single value.', 'Indexes start at 0.', 'The array never changes after the object is created.'],
      'There can be thousands of questions about the same long array. So do not add up the values again for each question.',
    ],
    methods: [
      ['NumArray(nums)', 'creates the object for the array nums'],
      ['sumRange(left, right)', 'returns the sum of the values from index left to index right, both included'],
    ],
    limits: ['1 ≤ nums.length ≤ 10⁴', '−10⁵ ≤ nums[i] ≤ 10⁵', '0 ≤ left ≤ right < nums.length', 'At most 10⁴ calls of sumRange are made.'],
    fits: d => { const a = d.init[0]; return d.init.length === 1 && a.length >= 1 && a.length <= 1e4 && a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e5) && d.ops.length <= 1e4 && d.ops.every(([m, l, r]) => m === 'sumRange' && l >= 0 && l <= r && r < a.length); },
    notes: [
      'The first question adds −2 + 0 + 3 = 1. The second adds 3 − 5 + 2 − 1 = −1. The third adds all six values and gets −3.',
      'Indexes 1 to 2 hold 1 and 6, which make 7. The second question asks only for index 3, so the answer is the value 2.',
      'The array has one value, so the only possible question is from 0 to 0. The answer is 7.',
    ],
  },
  ask: 'Build a class around a fixed array of numbers. It must answer many questions of the form: what is the sum of the values from index left to index right, both included?',
  signals: ['The array never changes, but the sum of a range is asked many times.', 'Adding up each range again costs O(n) per question, and the same values are added many times.'],
  hints: ['The array is fixed and the questions are many. What could you compute once, before the first question, so that later work is small?', 'Store the sum of the first i values for every i. A range is then one long prefix with a shorter prefix cut off its front.', 'Build pre with pre[0] = 0 and pre[i + 1] = pre[i] + nums[i]. The answer is pre[right + 1] − pre[left].'],
  idea: 'The sum of the first right + 1 values holds the wanted range plus everything in front of it. The part in front is the sum of the first left values. Subtracting one stored number from the other leaves only the range.',
  steps: ['In the constructor, start pre as [0]: the sum of zero values.', 'For each value, append the last entry of pre plus that value. pre ends with n + 1 entries.', 'For a question, return pre[right + 1] − pre[left].'],
  key: 'Store the running totals once. Every question is then one subtraction.',
  recap: ['Build the totals: entry i is the sum of the first i values, and entry 0 is 0.', 'Answer a question: total up to the right end, minus total before the left end.', 'Extra 0 in front: it saves a special case when the range starts at index 0.'],
  cx: 'O(n) time: the totals of the n values are built once, and then each question is one subtraction, O(1). O(n) space: n + 1 totals are stored.',
  traps: ['Using pre[right] in place of pre[right + 1]. It stops before index right, so nums[right] is missing.', 'Subtracting pre[left + 1] and losing nums[left]. Both ends of the range are included.', 'Leaving out the 0 at the front, so that entry i is the sum up to index i. A range from index 0 then reads entry −1, and the answer is NaN.'],
  follow: 'If values can also change (307), every later prefix changes too. Then a Fenwick tree or a segment tree gives O(log n) for both an update and a sum. For a matrix (304), keep a 2D prefix table.',
  fn: 'NumArray',
  code: [
    'class NumArray {',
    '  constructor(nums) {',
    '    this.pre = [0];                      // pre[i] = sum of the first i values',
    '    for (const x of nums) this.pre.push(this.pre[this.pre.length - 1] + x);',
    '  }',
    '  sumRange(left, right) {',
    '    return this.pre[right + 1] - this.pre[left];',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [[-2, 0, 3, -5, 2, -1]], ops: [['sumRange', 0, 2], ['sumRange', 2, 5], ['sumRange', 0, 5]] },
    { init: [[4, 1, 6, 2]], ops: [['sumRange', 1, 2], ['sumRange', 3, 3]] },
    { init: [[7]], ops: [['sumRange', 0, 0]] },
  ],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7), ops = []; for (let q = 1 + Math.floor(Math.random() * 4); q > 0; q--) { const l = Math.floor(Math.random() * n); ops.push(['sumRange', l, l + Math.floor(Math.random() * (n - l))]); } return { init: [R(n, -5, 9)], ops }; },
  tests: [
    [{ init: [[-2, 0, 3, -5, 2, -1]], ops: [['sumRange', 0, 2], ['sumRange', 2, 5], ['sumRange', 0, 5]] }, [1, -1, -3]],
    [{ init: [[5]], ops: [['sumRange', 0, 0]] }, [5]],
    [{ init: [[1, 2, 3, 4]], ops: [['sumRange', 1, 2], ['sumRange', 3, 3], ['sumRange', 0, 3]] }, [5, 4, 10]],
  ],
  brute: d => d.ops.map(([, l, r]) => { let sum = 0; for (let i = l; i <= r; i++) sum += d.init[0][i]; return sum; }),
  run(d) {
    const nums = d.init[0], F = [], s = rec(F), pre = [0], res = [];
    const show = (lo, hi, marks) => [
      A('nums', nums, { cls: x => (x >= lo && x <= hi ? 'sel' : ''), ptrs: marks && lo <= hi ? (lo === hi ? [{ n: 'left = right', i: lo, c: 'p1' }] : [{ n: 'left', i: lo, c: 'p1' }, { n: 'right', i: hi, c: 'p2' }]) : [] }),
      A('pre (pre[i] = sum of the first i values)', pre, { cls: x => (marks && x === hi + 1 ? 'on' : marks && x === lo ? 'bad' : !marks && x === pre.length - 1 ? 'on' : ''), ptrs: marks ? [{ n: 'right + 1', i: hi + 1, c: 'p2' }, { n: 'left', i: lo, c: 'p1' }] : [] }),
      L('answers', res),
    ];
    s(3, 'pre starts as [0]. pre[0] is the sum of the first 0 values, which is 0.', show(1, 0, false), [['pre', '[0]']]);
    nums.forEach((x, k) => {
      const last = pre[pre.length - 1]; pre.push(last + x);
      s(4, `Take nums[${k}] = ${x}. The last entry was ${last}, so append ${last} + ${P(x)} = ${last + x}. pre[${k + 1}] is the sum of ${k ? `the first ${k + 1} values` : 'the first value'}.`, show(0, k, false), [['x', x], ['pre.length', pre.length]]);
    });
    d.ops.forEach(([, l, r], q) => {
      const ans = pre[r + 1] - pre[l];
      const right = `pre[${r + 1}] − pre[${l}]`;
      const ask = q < 3 ? { ask: { q: `Sum of index ${l} to ${r}, both included. Which two entries of pre give it?`, right, wrong: [`pre[${r}] − pre[${l}]`, `pre[${r + 1}] − pre[${l + 1}]`] } } : {};
      res.push(ans);
      s(7, `sumRange(${l}, ${r}): pre[${r + 1}] = ${pre[r + 1]} is the sum up to index ${r}. pre[${l}] = ${pre[l]} is the part in front of index ${l}. ${pre[r + 1]} − ${P(pre[l])} = ${ans}.`, show(l, r, true), [['left', l], ['right', r], ['answer', ans]], ask);
    });
    s(7, `Every question took one subtraction. The answers are [${res.join(', ')}].`, show(1, 0, false), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 724,
  full: {
    text: [
      'You get an array of whole numbers called nums. At each index, look at two sums: the sum of all values to the left of it and the sum of all values to the right of it. The value at the index itself belongs to neither side.',
      'Find an index where the two sums are equal.',
      ['If several indexes work, return the leftmost one.', 'If no index works, return −1.', 'At the first index there is nothing on the left, so the left sum is 0. At the last index the right sum is 0.', 'The values may be negative or zero.'],
    ],
    input: [['nums', 'number[]', 'the values']],
    output: ['number', 'the leftmost index with equal sums on both sides, or −1'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '−1000 ≤ nums[i] ≤ 1000'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e4 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1000),
    notes: [
      'Index 3 holds 6. On its left, 1 + 7 + 3 = 11. On its right, 5 + 6 = 11.',
      'Nothing stands to the left of index 0, so that sum is 0. On the right, 1 + (−1) is also 0.',
      'The left and right sums are 0 and 5 at index 0, 1 and 3 at index 1, and 3 and 0 at index 2. They are never equal.',
    ],
  },
  ask: 'Find the leftmost index where the sum of all values to its left equals the sum of all values to its right. The value at the index itself counts for neither side. Return −1 if no such index exists.',
  signals: ['Each index needs the sum on its left and the sum on its right.', 'Both sums change by one value when the index moves one step, so nothing must be added up again.'],
  hints: ['For one index, you could add up both sides with two loops. Which of these sums could you carry along as you move right?', 'You know the left sum from the step before. If you also know the total of the whole array, the right sum needs no loop.', 'Compute total first. Walk left to right with a running left sum. The right sum is total − left − nums[i]. Return i when both are equal, then add nums[i] to left.'],
  idea: 'The array splits into three parts: the left side, the value at i and the right side. Together they make the total. So the right sum is known as soon as the left sum is known, and the left sum grows by one value per step. The walk goes from left to right, so the first match is the leftmost one.',
  steps: ['Add all values to get total.', 'Set left = 0: nothing is to the left of index 0.', 'For each index i, the right sum is total − left − nums[i].', 'If left equals the right sum, return i.', 'Otherwise add nums[i] to left and go on.', 'If the loop ends, return −1.'],
  key: 'If you know the total and the left sum, you also know the right sum.',
  recap: ['Add up everything: this is the total.', 'Walk from left to right: the right sum is total minus left sum minus this value.', 'Both sums are equal: return this index. The first one found is the leftmost.', 'Not equal: add this value to the left sum and go on. No match at all gives −1.'],
  cx: 'O(n) time: one pass for the total and one pass for the check. O(1) space: only the total and the left sum are kept.',
  traps: ['Adding nums[i] to left before the check. Then the value at i is counted on the left side.', 'Forgetting to subtract nums[i] from the right side.', 'Stopping early because left is already bigger than the right sum. Values can be negative, so the sums can become equal later: in [5, 1, −3, 1, 3] the pivot is index 3.'],
  follow: 'Some people check left × 2 + nums[i] = total. It is the same test, moved around. With a full prefix array the answer is the same but uses O(n) space, so say why one running number is enough.',
  fn: 'pivotIndex',
  code: [
    'function pivotIndex(nums) {',
    '  let total = 0;',
    '  for (const x of nums) total += x;',
    '  let left = 0;                                    // sum of everything before i',
    '  for (let i = 0; i < nums.length; i++) {',
    '    if (left === total - left - nums[i]) return i; // left sum equals right sum',
    '    left += nums[i];',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 7, 3, 6, 5, 6] }, { nums: [2, 1, -1] }, { nums: [1, 2, 3] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 8), -2, 4) }),
  tests: [[{ nums: [1, 7, 3, 6, 5, 6] }, 3], [{ nums: [1, 2, 3] }, -1], [{ nums: [2, 1, -1] }, 0], [{ nums: [5] }, 0], [{ nums: [-1, -1, 0, 1, 1, 0] }, 5], [{ nums: [0, 0, 0] }, 0], [{ nums: [1, -1] }, -1]],
  brute: d => { for (let i = 0; i < d.nums.length; i++) if (sumOf(d.nums.slice(0, i)) === sumOf(d.nums.slice(i + 1))) return i; return -1; },
  run(d) {
    const a = d.nums, n = a.length, F = [], s = rec(F); let total = 0, left = 0, res = -1;
    const show = (i, found) => [A('nums', a, { cls: x => (i < 0 || i >= n ? '' : x === i ? (found ? 'hit' : 'on') : x < i ? 'sel' : 'r2'), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] })];
    for (const x of a) total += x;
    s(3, `Add all ${n} values: total = ${total}. After this, no step has to add up a whole side again.`, show(-1), [['total', total]]);
    s(4, 'left = 0. Nothing is to the left of index 0.', show(-1), [['total', total], ['left', left]]);
    for (let i = 0; i < n; i++) {
      const right = total - left - a[i];
      const ask = i < 3 ? { ask: { q: `Index ${i} holds ${a[i]}. The left sum is ${left} and total is ${total}. What is the sum to the right of index ${i}?`, right: String(right), wrong: others(String(right), [String(total - left), String(total - a[i]), String(right + 1), String(right - 1)]) } } : {};
      if (left === right) {
        res = i;
        s(6, `Index ${i}: right sum = ${total} − ${P(left)} − ${P(a[i])} = ${right}. It equals the left sum ${left}, so return ${i}.`, show(i, true), [['i', i], ['left', left], ['right sum', right]], Object.assign({ end: true }, ask));
        break;
      }
      s(6, `Index ${i}: right sum = ${total} − ${P(left)} − ${P(a[i])} = ${right}. The left sum is ${left}. They differ, so index ${i} is not the pivot.`, show(i), [['i', i], ['left', left], ['right sum', right]], ask);
      left += a[i];
      s(7, `Index ${i} is done. Its value ${a[i]} joins the left side: left = ${left}.`, show(i), [['i', i], ['left', left]]);
    }
    if (res < 0) s(9, 'No index had equal sums on both sides. Return −1.', show(-1), [['total', total]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 1732,
  full: {
    text: [
      'A mountain path has n + 1 points, numbered 0 to n. You walk it from point 0 to point n. Point 0 has altitude 0.',
      'You get an array called gain with n values. The value gain[i] says how much higher point i + 1 is than point i. A negative value means that the path goes down, and 0 means that it stays level.',
      'Return the highest altitude of all the points. The start counts too, so the answer is never below 0.',
    ],
    input: [['gain', 'number[]', 'the change in altitude from each point to the next']],
    output: ['number', 'the highest altitude of any point'],
    limits: ['1 ≤ gain.length ≤ 100', '−100 ≤ gain[i] ≤ 100'],
    fits: d => d.gain.length >= 1 && d.gain.length <= 100 && d.gain.every(v => Number.isInteger(v) && Math.abs(v) <= 100),
    notes: [
      'The altitudes are 0, −5, −4, 1, 1 and −6. The highest is 1.',
      'The altitudes are 0, −4, −7, −9, −10, −6, −3 and −1. No point is above the start, so the answer is 0.',
      'The altitudes are 0, 2, 5, 1 and 7. The highest one is the last point.',
    ],
  },
  ask: 'A walk along a path starts at altitude 0. An array gives the change in altitude between each point and the next. Return the highest altitude reached at any point, including the start.',
  signals: ['The input lists changes, and the question is about the positions those changes add up to.', 'Only the largest running total is asked, not the totals themselves.'],
  hints: ['The array holds changes, not altitudes. How do you get the altitude at a point from the changes before it?', 'The altitude at a point is the sum of all changes up to it. That is a prefix sum, and one running number can hold it.', 'Keep alt and best, both starting at 0. For each change, add it to alt. Then keep the larger of best and alt.'],
  idea: 'Each altitude is the altitude before it plus one change. So one running sum visits every altitude in order. The answer is the largest value that running sum ever takes, and the start, 0, is one of them.',
  steps: ['Set alt = 0 and best = 0. The start counts as a point.', 'For each change, add it to alt.', 'If alt is larger than best, store it in best.', 'Return best.'],
  key: 'Add up the changes and remember the highest point.',
  recap: ['Start at height 0: the start counts as a point too.', 'Add each change: the sum is the current height.', 'Keep the highest: that is the answer.'],
  cx: 'O(n) time: each change is added once. O(1) space: only the current and the highest altitude are kept.',
  traps: ['Returning the largest single change. The question asks for the largest sum of changes from the start.', 'Starting best at −Infinity or at the first altitude. If every change is negative, the start at 0 is the highest point.', 'Updating best before you add the change. Then the last point is never compared: [2, 3] gives 2, not 5.'],
  follow: 'They may ask where the highest point is: store the index together with best. If they ask for the highest climb between two points, that is the best-profit idea from 121 on the running altitudes.',
  fn: 'largestAltitude',
  code: [
    'function largestAltitude(gain) {',
    '  let alt = 0, best = 0;             // the start, altitude 0, is a point too',
    '  for (const g of gain) {',
    '    alt += g;                        // altitude of the next point',
    '    best = Math.max(best, alt);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.gain),
  presets: [{ gain: [-5, 1, 5, 0, -7] }, { gain: [-4, -3, -2, -1, 4, 3, 2] }, { gain: [2, 3, -4, 6] }],
  gen: () => ({ gain: R(1 + Math.floor(Math.random() * 8), -6, 6) }),
  tests: [[{ gain: [-5, 1, 5, 0, -7] }, 1], [{ gain: [-4, -3, -2, -1, 4, 3, 2] }, 0], [{ gain: [3] }, 3], [{ gain: [-2] }, 0], [{ gain: [2, 3, -4, 6] }, 7]],
  brute: d => Math.max(0, ...d.gain.map((_, i) => sumOf(d.gain.slice(0, i + 1)))),
  run(d) {
    const g = d.gain, F = [], s = rec(F), alts = [0]; let alt = 0, best = 0, bestAt = 0;
    const show = i => [
      A('gain (change between point i and point i + 1)', g, { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < g.length ? [{ n: 'g', i, c: 'p1' }] : [] }),
      A('altitude of each point so far', alts, { cls: x => (x === bestAt ? 'hit' : x === alts.length - 1 ? 'on' : ''), ptrs: [{ n: 'best', i: bestAt, c: 'p2' }] }),
    ];
    s(2, 'The walk starts at altitude 0. That is point 0, so best = 0 already.', show(-1), [['alt', alt], ['best', best]]);
    g.forEach((x, i) => {
      const was = alt; alt += x; alts.push(alt);
      s(4, `The change is ${x}. Point ${i + 1} is at ${was} + ${P(x)} = ${alt}.`, show(i), [['g', x], ['alt', alt], ['best', best]]);
      const up = alt > best, old = best;
      const ask = i < 4 ? { ask: { q: `The altitude is now ${alt}. The best so far is ${best}. What happens to best?`, right: up ? `It becomes ${alt}` : `It stays ${best}`, wrong: [up ? `It stays ${best}` : alt === best ? `It becomes ${alt + 1}` : `It becomes ${alt}`] } } : {};
      if (up) { best = alt; bestAt = i + 1; }
      s(5, up ? `${alt} is higher than ${old}, so best = ${alt}.` : alt === old ? `${alt} equals best, so best stays ${best}.` : `${alt} is lower than ${old}, so best stays ${best}.`, show(i), [['g', x], ['alt', alt], ['best', best]], ask);
    });
    s(7, best === 0 && bestAt === 0 ? 'No point was above the start, so the answer is 0.' : `The highest point is point ${bestAt}, at altitude ${best}.`, show(g.length), [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 525,
  full: {
    text: [
      'You get an array called nums that holds only the values 0 and 1. Look at its subarrays. A subarray is one unbroken piece of the array: some values that stand next to each other, in their order.',
      'Find the longest subarray that has exactly as many 0s as 1s, and return its length.',
      ['The order of the 0s and 1s inside the piece does not matter.', 'The whole array is also a subarray.', 'If no piece has equally many of both, return 0.'],
    ],
    input: [['nums', 'number[]', 'only zeros and ones']],
    output: ['number', 'the length of the longest such subarray, or 0'],
    limits: ['1 ≤ nums.length ≤ 10⁵', 'nums[i] is 0 or 1.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.nums.every(v => v === 0 || v === 1),
    notes: [
      'The first four values, 0, 1, 1, 0, have two 0s and two 1s. Both pieces of length 6 have only two 0s and four 1s, so 4 is the best.',
      'The last six values, 1, 0, 0, 0, 1, 1, have three of each. The whole array has five 0s and three 1s, so it does not count.',
      'There is no 0 at all, so no piece can have equally many of both.',
    ],
  },
  ask: 'An array holds only 0s and 1s. Return the length of the longest contiguous part that has as many 0s as 1s.',
  signals: ['A subarray must have equal counts of two kinds of value.', 'One more value can break the balance or repair it, so a sliding window has no rule for when to shrink.'],
  hints: ['Counting 0s and 1s for every subarray is O(n²). Can one number describe how far the two counts are apart?', 'Count +1 for a 1 and −1 for a 0. If this running balance has the same value at two places, what is true of the part between them?', 'Keep a map from each balance to the first index where it appeared, starting with 0 at index −1. When a balance is seen again at i, the length is i minus the stored index.'],
  idea: 'With 1 as +1 and 0 as −1, a part has equal counts exactly when it adds up to 0. A part adds up to 0 exactly when the balance before it equals the balance at its end. Storing only the first index of each balance gives the longest such part.',
  steps: ['Make a map with balance 0 at index −1. It stands for the empty prefix.', 'Walk the array. Add 1 to the balance for a 1 and subtract 1 for a 0.', 'If the balance is in the map, the part after the stored index up to i is balanced. Compare its length with best.', 'If the balance is new, store it with index i.', 'Return best.'],
  key: 'Count a 1 as +1 and a 0 as −1. The same balance twice means the part between is equal.',
  recap: ['Keep a running balance: +1 for a 1, −1 for a 0.', 'Store the first index of each balance: balance 0 starts at index −1.', 'Same balance seen before: the part since then has as many 0s as 1s. Measure it.', 'Never overwrite the stored index: the first one gives the longest part.'],
  cx: 'O(n) time: one map lookup per value. O(n) space: when the array holds only 1s, every balance is new and goes into the map.',
  traps: ['Leaving out balance 0 at index −1. Then a balanced part that starts at index 0 is never found.', 'Storing the index again when a balance repeats. The first index gives the longest part, so never overwrite it.', 'Trying a sliding window. Growing the window can both break and repair the balance, so there is no rule for when to shrink.'],
  follow: 'The same map counts subarrays with sum k (560): there the map stores how often each prefix sum appeared. Balances lie between −n and n, so an array of size 2n + 1 can replace the map.',
  fn: 'findMaxLength',
  code: [
    'function findMaxLength(nums) {',
    '  const first = new Map([[0, -1]]);     // balance -> first index where it appeared',
    '  let bal = 0, best = 0;',
    '  for (let i = 0; i < nums.length; i++) {',
    '    bal += nums[i] === 1 ? 1 : -1;      // a 1 counts +1, a 0 counts -1',
    '    if (first.has(bal)) best = Math.max(best, i - first.get(bal));',
    '    else first.set(bal, i);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [0, 1, 1, 0, 1, 1, 0] }, { nums: [0, 0, 1, 0, 0, 0, 1, 1] }, { nums: [1, 1, 1] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 9), 0, 1) }),
  tests: [[{ nums: [0, 1] }, 2], [{ nums: [0, 1, 0] }, 2], [{ nums: [0] }, 0], [{ nums: [0, 0, 1, 0, 0, 0, 1, 1] }, 6], [{ nums: [1, 1, 1] }, 0], [{ nums: [0, 1, 1, 0, 1, 1, 0] }, 4], [{ nums: [1, 0, 1, 0, 1] }, 4]],
  brute: d => { let best = 0; for (let i = 0; i < d.nums.length; i++) for (let j = i; j < d.nums.length; j++) { const part = d.nums.slice(i, j + 1), ones = part.filter(v => v === 1).length; if (ones * 2 === part.length) best = Math.max(best, part.length); } return best; },
  run(d) {
    const a = d.nums, n = a.length, F = [], s = rec(F), first = new Map([[0, -1]]), bals = []; let bal = 0, best = 0, lo = 1, hi = 0;
    const show = (i, wLo, wHi) => [
      A('nums', a, { cls: x => (x >= wLo && x <= wHi ? 'sel' : x === i ? 'on' : x >= lo && x <= hi && i >= n ? 'hit' : ''), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }),
      A('balance after each index (1 is +1, 0 is −1)', bals, { cls: x => (x === i ? 'on' : '') }),
      L('first (balance → first index)', [...first].map(([k, v]) => `${k} → ${v}`), 'map'),
    ];
    const vars = () => [['bal', bal], ['best', best]];
    s(2, 'The map starts with balance 0 at index -1. It means: before the first value, the balance is 0.', show(-1, 1, 0), []);
    s(3, 'bal = 0 and best = 0. bal will be the number of 1s minus the number of 0s so far.', show(-1, 1, 0), vars());
    for (let i = 0; i < n; i++) {
      const was = bal; bal += a[i] === 1 ? 1 : -1; bals.push(bal);
      s(5, `nums[${i}] is ${a[i]}, which counts ${a[i] === 1 ? '+1' : '−1'}. bal = ${was} ${a[i] === 1 ? '+' : '−'} 1 = ${bal}.`, show(i, 1, 0), [['i', i]].concat(vars()));
      const has = first.has(bal), j = has ? first.get(bal) : 0, len = i - j;
      const ask = i < 5 ? { ask: { q: `After index ${i} the balance is ${bal}. Was this balance seen before?`, right: has ? `Yes, first at index ${j}: a balanced part of length ${len}` : `No: store ${bal} with index ${i}`, wrong: has ? [`No: store ${bal} with index ${i}`, `Yes, first at index ${j}: a balanced part of length ${len + 1}`] : ['Yes: update best'] } } : {};
      if (has) {
        const better = len > best; if (better) { best = len; lo = j + 1; hi = i; }
        s(6, `Balance ${bal} was first seen at index ${j}. So index ${j + 1} to ${i} has as many 0s as 1s: length ${i} − ${P(j)} = ${len}. ${better ? 'best = ' + best + '.' : 'best stays ' + best + '.'}`, show(i, j + 1, i), [['i', i]].concat(vars()), ask);
      } else {
        first.set(bal, i);
        s(7, `Balance ${bal} is new. Store ${bal} → ${i}. It is the earliest place with this balance, so it is never replaced.`, show(i, 1, 0), [['i', i]].concat(vars()), ask);
      }
    }
    s(9, best ? `The longest balanced part is index ${lo} to ${hi}. Its length is ${best}.` : 'No balance appeared twice, so no part has equal 0s and 1s. The answer is 0.', show(n, 1, 0), [['best', best]], { end: true });
    F.res = best; return F;
  },
});
})();
