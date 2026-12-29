// Binary search, part 1: find the boundary between "no" and "yes".
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/bs-1.js
(() => {
// Colours used on every page of this file: grey = answer is "no" here, ring = answer is "yes" here, plain = not known yet.
const paint = (pos, lo, hi, mid) => (pos < lo ? 'out' : pos >= hi ? 'r2' : pos === mid ? 'on' : '');
const marks = (lo, hi, mid, shift = 0) => [{ n: 'lo', i: lo - shift, c: 'p1' }, { n: 'hi', i: hi - shift, c: 'p2' }].concat(mid === undefined ? [] : [{ n: 'mid', i: mid - shift, c: 'p3' }]);
// A sorted row with one extra "end" cell, so that hi can stand one place past the last value.
const row = (label, vals, lo, hi, mid) => A(label, vals.concat(['end']), { cls: i => paint(i, lo, hi, mid), ptrs: marks(lo, hi, mid) });
// The whole numbers from..to as a row. A very long range is shown as three chips instead.
const span = (label, from, to, lo, hi, mid, show = v => v) => (to - from > 24
  ? L(label, [`lo = ${lo}`].concat(mid === undefined ? [] : [`mid = ${mid}`], [`hi = ${hi}`]))
  : A(label, Array.from({ length: to - from + 1 }, (_, i) => show(from + i)), { cls: i => paint(from + i, lo, hi, mid), ptrs: marks(lo, hi, mid, from) }));
// A Predict question with two possible answers.
const which = (q, yes, yesText, noText) => ({ ask: { q, right: yes ? yesText : noText, wrong: [yes ? noText : yesText] } });

// Used by the fits tests: do the inputs keep the limits of the statement?
const ints = (q, lo, hi) => q.every(v => Number.isInteger(v) && v >= lo && v <= hi);
const rising = q => q.every((v, i) => !i || q[i - 1] < v);

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 35, anim: 'lbound',
  full: {
    text: [
      'You get an array of whole numbers in rising order, with no value repeated, and one more number called target.',
      'If target is in the array, return its index. If it is missing, return the index it would get when you insert it so that the array stays in rising order. That can be index 0, or one place after the last value.',
      'Do not change the array. Indexes start at 0. The required time is O(log n).',
    ],
    input: [['nums', 'number[]', 'different whole numbers in rising order'], ['target', 'number', 'the value to find or to insert']],
    output: ['number', 'the index of target, or the index where it belongs'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '−10⁴ ≤ nums[i], target ≤ 10⁴', 'nums is in rising order, and all values are different.'],
    fits: d => d.a.length >= 1 && d.a.length <= 1e4 && ints(d.a.concat(d.x), -1e4, 1e4) && rising(d.a),
    notes: [
      '4 is not in the array. It belongs between 3 and 5, so it would get index 2.',
      '9 is larger than all four values. It belongs after the last one, at index 4.',
      '5 is in the array, at index 2.',
    ],
  },
  ask: 'A sorted array has no repeated values. Return the index of the target. If the target is missing, return the index where it must be inserted to keep the array sorted.',
  signals: ['The array is sorted and they ask for O(log n).', 'The answer is a position even when the value is missing: "where to insert".'],
  hints: ['If the target is missing, which value sits at the place where it should go?', 'The answer is the first index whose value is not smaller than the target. Every index before it holds a smaller value.', 'Keep lo = 0 and hi = n. Look at the middle. If its value is at least the target, set hi to the middle. Otherwise set lo one past it.'],
  idea: 'Ask each index "is your value at least the target?". The answers are no, no, …, yes, yes. The first yes is the index of the target if it exists, and the insert position if it does not. A no at the middle means that the first yes is further right. A yes means that it is the middle or further left. So each step cuts the unknown part in half, and the first yes always stays in the range.',
  steps: ['Set lo = 0 and hi = n. The first yes is somewhere from lo to hi; hi = n means "no yes at all".', 'Take mid = (lo + hi) >> 1.', 'If a[mid] ≥ x, mid may be the first yes: set hi = mid.', 'Otherwise mid and everything left of it is a no: set lo = mid + 1.', 'When lo equals hi, return lo.'],
  key: 'Find the first place whose value is at least the target.',
  recap: ['Keep a range that may also end after the last value: the target can be larger than all.', 'Middle value is at least the target: it may be the answer, so keep it and go left.', 'Middle value is smaller: go right of it.', 'Range is one place: this is the index of the target or the place to insert it.'],
  cx: 'O(log n) time: each step halves the range of n places. O(1) space: only lo, hi and mid are kept.',
  traps: ['Starting hi at n − 1. Then the answer n, "insert after the last value", can never be returned: [1, 3] with target 5 gives 1, not 2.', 'Writing hi = mid − 1 in this form. That can throw away the first yes: [1, 3] with target 3 gives 0, not 1.', 'Using lo <= hi together with hi = mid. When lo and hi meet on a yes, hi = mid changes nothing, and the loop never ends.'],
  follow: 'They may ask for the first index with a value greater than the target (upper bound). Change the test from ≥ to >. Nothing else changes. This search is often called lower bound.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 704,
  full: {
    text: [
      'You get an array of whole numbers in rising order, with no value repeated, and a number called target.',
      'Return the index where target stands. Indexes start at 0. If target is not in the array, return −1.',
      'The required time is O(log n), so looking at every value is too slow.',
    ],
    input: [['nums', 'number[]', 'different whole numbers in rising order'], ['target', 'number', 'the value to find']],
    output: ['number', 'the index of target, or −1 if it is missing'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '−10⁴ < nums[i], target < 10⁴', 'nums is in rising order, and all values are different.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e4 && ints(d.nums.concat(d.target), -9999, 9999) && rising(d.nums),
    notes: [
      '9 is in the array. It stands at index 4.',
      'The array goes from 0 straight to 3. There is no 2, so the answer is −1.',
      'The largest value is 14, so 20 is not in the array and the answer is −1.',
    ],
  },
  ask: 'Find a target value in a sorted array of different numbers. Return its index, or −1 if it is not there. The search must take O(log n) time.',
  signals: ['The input is sorted and the required time is O(log n).', 'One comparison with a middle value tells you which half cannot hold the answer.'],
  hints: ['You open a dictionary in the middle. What does the word you see tell you about the half you can ignore?', 'Find the first index whose value is not smaller than the target. If the target exists at all, it sits exactly there.', 'Keep lo = 0 and hi = n. If the middle value is at least the target, set hi to the middle; otherwise set lo one past it. At the end, compare nums[lo] with the target.'],
  idea: 'The values rise, so the question "is nums[i] at least the target?" is no for a first part of the array and yes for the rest. A no rules out the middle and everything left of it. A yes keeps the middle, because it may be the first yes. So the first yes is never lost. All values before it are smaller than the target, and all values after it are larger. Only this one place can hold the target, so one last comparison decides.',
  steps: ['Set lo = 0 and hi = n.', 'While lo < hi, take mid = (lo + hi) >> 1.', 'If nums[mid] ≥ target, set hi = mid. Otherwise set lo = mid + 1.', 'After the loop, return lo if nums[lo] equals the target, and −1 if not.'],
  key: 'Ask the middle value a yes or no question and throw away half each time.',
  recap: ['Keep a range: at first it is the whole array.', 'Look at the middle: is this value at least the target?', 'Yes: keep the left half with the middle. No: keep only the part to its right.', 'One place is left: check if it really holds the target. If not, return −1.'],
  cx: 'O(log n) time: each comparison halves the range of n places. O(1) space: only three indexes are kept.',
  traps: ['Returning lo without the last comparison. lo is only the place where the target should be: [1, 3] with target 2 gives 1, not −1.', 'Using lo <= hi together with hi = mid. When lo and hi meet on a value that is at least the target, nothing moves any more, and the loop never ends.', 'Writing lo = mid without the + 1. With two places left, mid is rounded down to lo. For [1, 3] and target 3, lo stands still and the loop never ends.'],
  follow: 'The other common version uses lo <= hi and three cases: return mid on a match, else lo = mid + 1 or hi = mid − 1. It can stop early. But when values repeat, it may return a later copy and not the first one.',
  fn: 'search',
  code: [
    'function search(nums, target) {',
    '  let lo = 0, hi = nums.length;        // the first value >= target is at lo..hi',
    '  while (lo < hi) {',
    '    const mid = (lo + hi) >> 1;',
    '    if (nums[mid] >= target) hi = mid; // mid may be that first value: keep it',
    '    else lo = mid + 1;                 // mid and everything left are too small',
    '  }',
    '  return nums[lo] === target ? lo : -1;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.target),
  presets: [{ nums: [-1, 0, 3, 5, 9, 12], target: 9 }, { nums: [-1, 0, 3, 5, 9, 12], target: 2 }, { nums: [2, 4, 6, 8, 10, 12, 14], target: 20 }],
  gen: () => { const set = [...new Set(R(1 + Math.floor(Math.random() * 9), 1, 20))].sort((p, q) => p - q); return { nums: set, target: Math.random() < 0.6 ? pick(set) : R(1, 0, 22)[0] }; },
  tests: [[{ nums: [-1, 0, 3, 5, 9, 12], target: 9 }, 4], [{ nums: [-1, 0, 3, 5, 9, 12], target: 2 }, -1], [{ nums: [5], target: 5 }, 0], [{ nums: [5], target: -5 }, -1], [{ nums: [1, 3], target: 4 }, -1], [{ nums: [1, 3], target: 1 }, 0], [{ nums: [1, 3], target: 3 }, 1], [{ nums: [1, 3], target: 0 }, -1], [{ nums: [1, 3], target: 2 }, -1]],
  brute: d => d.nums.indexOf(d.target),
  run(d) {
    const a = d.nums, t = d.target, F = [], s = rec(F); let lo = 0, hi = a.length;
    const show = mid => [row('nums (sorted)', a, lo, hi, mid)];
    s(2, `Look for the first value that is at least ${t}. It is at index lo = 0 or later. hi = ${hi} is one past the end and means "no such value".`, show(), [['target', t], ['lo', lo], ['hi', hi]]);
    while (lo < hi) {
      const mid = (lo + hi) >> 1, yes = a[mid] >= t;
      s(4, `mid = (${lo} + ${hi}) >> 1 = ${mid}. nums[${mid}] is ${a[mid]}.`, show(mid), [['lo', lo], ['hi', hi], ['mid', mid]]);
      const ask = which(`nums[${mid}] is ${a[mid]} and the target is ${t}. Which bound moves?`, yes, `hi = ${mid}: index ${mid} may be the first value ≥ ${t}`, `lo = ${mid + 1}: nums[${mid}] is too small`);
      if (yes) { hi = mid; s(5, `${a[mid]} is at least ${t}. Index ${mid} may be the first such value, so keep it: hi = ${hi}. Everything right of it is ruled out.`, show(), [['lo', lo], ['hi', hi]], ask); }
      else { lo = mid + 1; s(6, `${a[mid]} is smaller than ${t}, and so is every value left of it. Rule them all out: lo = ${lo}.`, show(), [['lo', lo], ['hi', hi]], ask); }
    }
    const res = a[lo] === t ? lo : -1;
    s(8, res >= 0 ? `lo and hi meet at ${lo}. nums[${lo}] is ${t}, so the answer is ${lo}.` : `lo and hi meet at ${lo}. ${lo === a.length ? 'That is past the end' : 'nums[' + lo + '] is ' + a[lo] + ', not ' + t}, so the target is missing. Return −1.`, [A('nums (sorted)', a.concat(['end']), { cls: i => (i === lo ? (res >= 0 ? 'hit' : 'bad') : 'out'), ptrs: [{ n: 'lo', i: lo, c: 'p1' }] })], [['answer', res]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 34,
  full: {
    text: [
      'You get an array of whole numbers in sorted order, from small to large, and a number called target. The same value can stand in the array many times.',
      'Find the first index and the last index where target stands, and return them as a pair [first, last]. If target stands there only once, both numbers are the same. If it is not in the array, return [−1, −1].',
      'Indexes start at 0. The array can be empty. The required time is O(log n), also when all values are equal.',
    ],
    input: [['nums', 'number[]', 'whole numbers from small to large; values can repeat'], ['target', 'number', 'the value to look for']],
    output: ['number[]', 'the pair [first, last], or [−1, −1] if target is missing'],
    limits: ['0 ≤ nums.length ≤ 10⁵', '−10⁹ ≤ nums[i], target ≤ 10⁹', 'nums is sorted from small to large.'],
    fits: d => d.nums.length <= 1e5 && ints(d.nums.concat(d.target), -1e9, 1e9) && d.nums.every((v, i) => !i || d.nums[i - 1] <= v),
    notes: [
      '8 stands at the indexes 5, 6 and 7. The first is 5 and the last is 7.',
      'The array has 5, 7, 8 and 10, but no 6. So the answer is [−1, −1].',
      'All four values are 2, so the copies run from index 0 to index 3.',
    ],
  },
  ask: 'A sorted array can hold the same value many times. Return the first and the last index of the target as a pair. Return [−1, −1] if the target is not in the array. The time must be O(log n).',
  signals: ['Sorted input with repeated values, and they ask for the first or the last position.', 'O(log n) is required, so walking left and right from one match is not allowed.'],
  hints: ['Finding any one copy is not enough. With a thousand equal values, how many steps does walking to the edge take?', 'The first copy is the first index whose value is at least the target. The last copy sits just before the first value that is larger than the target.', 'Write one helper that returns the first index with a value ≥ x. Call it with the target, check that the target is really there, then call it with target + 1 and subtract 1.'],
  idea: 'Both ends are boundaries. The first copy is where "value ≥ target" turns from no to yes, because every value before it is smaller. The values are whole numbers, so the first larger value is the first one that is at least target + 1. It stands directly after the last copy. One boundary search, run twice, gives both ends. If the target is missing, the first search stops at another value or past the end, so check that place.',
  steps: ['Write lowerBound for x: the first index whose value is at least x, or n if there is none.', 'first = lowerBound of the target.', 'If nums[first] is not the target, return [−1, −1].', 'last = lowerBound of target + 1, minus 1.', 'Return [first, last].'],
  key: 'Run the same search twice: once for the target, once for the next bigger number.',
  recap: ['Write one helper: it finds the first place with a value of at least x.', 'First position: call it with the target. If the target is not there, return −1, −1.', 'Last position: call it with target + 1 and step one back.'],
  cx: 'O(log n) time: there are two searches, and each step halves the range. O(1) space: only a few indexes are kept.',
  traps: ['Finding one copy and then walking outwards. That is O(n) when all values are equal, and the task asks for O(log n).', 'Skipping the check after the first search. lowerBound also returns an index when the target is missing.', 'Stopping the loop when nums[mid] equals the target. That copy can be anywhere among the equal values. In [2, 2, 2, 2] the first search then gives index 2, not 0.'],
  follow: 'They may ask how many times the target appears. Subtract the two lowerBound results. The difference is 0 when the target is missing, but last − first + 1 is then 1, which is wrong. With decimal values, target + 1 does not work; write a second helper that tests > instead of ≥.',
  fn: 'searchRange',
  code: [
    'function searchRange(nums, target) {',
    '  const lowerBound = x => {               // first index with nums[i] >= x',
    '    let lo = 0, hi = nums.length;',
    '    while (lo < hi) {',
    '      const mid = (lo + hi) >> 1;',
    '      if (nums[mid] >= x) hi = mid;',
    '      else lo = mid + 1;',
    '    }',
    '    return lo;',
    '  };',
    '  const first = lowerBound(target);',
    '  if (nums[first] !== target) return [-1, -1];   // also true when first is past the end',
    '  const last = lowerBound(target + 1) - 1;       // one before the first larger value',
    '  return [first, last];',
    '}',
  ],
  call: (f, d) => f(d.nums, d.target),
  presets: [{ nums: [1, 3, 5, 6, 7, 8, 8, 8, 10], target: 8 }, { nums: [5, 7, 7, 8, 8, 10], target: 6 }, { nums: [2, 2, 2, 2], target: 2 }],
  gen: () => { const nums = R(Math.floor(Math.random() * 9), 1, 6).sort((p, q) => p - q); return { nums, target: R(1, 0, 7)[0] }; },
  tests: [[{ nums: [5, 7, 7, 8, 8, 10], target: 8 }, [3, 4]], [{ nums: [5, 7, 7, 8, 8, 10], target: 6 }, [-1, -1]], [{ nums: [], target: 0 }, [-1, -1]], [{ nums: [1], target: 1 }, [0, 0]], [{ nums: [2, 2], target: 3 }, [-1, -1]], [{ nums: [1, 2, 2, 2], target: 2 }, [1, 3]], [{ nums: [2, 2, 2, 2], target: 2 }, [0, 3]], [{ nums: [1, 3, 5], target: 9 }, [-1, -1]], [{ nums: [1, 3, 5], target: 0 }, [-1, -1]]],
  brute: d => [d.nums.indexOf(d.target), d.nums.lastIndexOf(d.target)],
  run(d) {
    const a = d.nums, t = d.target, n = a.length, F = [], s = rec(F), known = [];
    const lowerBound = (x, why) => {
      let lo = 0, hi = n;
      const show = mid => [row(`nums (sorted), searching the first value ≥ ${x}`, a, lo, hi, mid)];
      const vars = mid => [['x', x], ['lo', lo], ['hi', hi]].concat(mid === undefined ? [] : [['mid', mid]], known);
      s(3, `${why} Start with lo = 0 and hi = ${n}. hi = ${n} is one past the end and means "no such value".`, show(), vars());
      while (lo < hi) {
        const mid = (lo + hi) >> 1, yes = a[mid] >= x;
        s(5, `mid = (${lo} + ${hi}) >> 1 = ${mid}. nums[${mid}] is ${a[mid]}.`, show(mid), vars(mid));
        const ask = which(`nums[${mid}] is ${a[mid]} and x is ${x}. Which bound moves?`, yes, `hi = ${mid}: index ${mid} may be the first value ≥ ${x}`, `lo = ${mid + 1}: nums[${mid}] is too small`);
        if (yes) { hi = mid; s(6, `${a[mid]} is at least ${x}, so index ${mid} may be the first such value. Keep it: hi = ${hi}.`, show(), vars(), ask); }
        else { lo = mid + 1; s(7, `${a[mid]} is smaller than ${x}. Index ${mid} and everything left of it are ruled out: lo = ${lo}.`, show(), vars(), ask); }
      }
      return lo;
    };
    const done = cls => [A('nums (sorted)', a.concat(['end']), { cls })];
    const first = lowerBound(t, `First search: x = ${t}, the target.`);
    known.push(['first', first]);
    const check = { ask: { q: `The first search ended at index ${first}. What must be checked before the second search?`, right: `Whether that place really holds ${t}`, wrong: [`Whether the place before it holds ${t} too`, `Nothing: the search ended, so ${t} was found`] } };
    s(11, `lo and hi meet at ${first}, so first = ${first}. ${first === 0 ? `No value is smaller than ${t}.` : first === n ? `Every value is smaller than ${t}.` : `Every value left of it is smaller than ${t}.`}`, done(i => (i === first ? 'on' : i < first ? 'out' : '')), known.slice());
    if (a[first] !== t) {
      s(12, `${first === n ? 'Index ' + first + ' is past the end' : 'nums[' + first + '] is ' + a[first] + ', not ' + t}. The target is not in the array, so return [−1, −1].`, done(i => (i === first ? 'bad' : 'out')), [['answer', '[-1, -1]']], Object.assign({ end: true }, check));
      F.res = [-1, -1]; return F;
    }
    s(12, `nums[${first}] is ${t}, so the target exists and its first copy is at index ${first}.`, done(i => (i === first ? 'hit' : i < first ? 'out' : '')), known.slice(), check);
    const after = lowerBound(t + 1, `Second search: x = ${t + 1}. The first value that is at least ${t + 1} comes right after the last ${t}.`), last = after - 1;
    known.push(['last', last]);
    s(13, `lo and hi meet at ${after}${after === n ? ', past the end' : ''}. The last ${t} is one place before that: last = ${after} − 1 = ${last}.`, done(i => (i === after ? 'on' : i >= first && i <= last ? 'hit' : 'out')), known.slice());
    s(14, `${t} fills index ${first} to index ${last}. Return [${first}, ${last}].`, done(i => (i >= first && i <= last ? 'hit' : 'out')), [['answer', `[${first}, ${last}]`]], { end: true });
    F.res = [first, last]; return F;
  },
});

DSA.problem({
  num: 69,
  full: {
    text: [
      'You get a whole number x that is not negative. Return its square root, rounded down to a whole number.',
      'In other words, return the largest whole number r for which r × r is not larger than x.',
      'You may not use a built-in square root or power function, such as Math.sqrt or the ** operator.',
    ],
    input: [['x', 'number', 'a whole number, zero or more']],
    output: ['number', 'the square root of x, rounded down'],
    limits: ['0 ≤ x ≤ 2³¹ − 1'],
    fits: d => ints([d.x], 0, 2 ** 31 - 1),
    notes: [
      '2 × 2 = 4 is not larger than 8, but 3 × 3 = 9 is. The exact root is about 2.83, and rounded down it is 2.',
      '4 × 4 is exactly 16, so nothing has to be rounded.',
      '1 × 1 = 1 fits, and 2 × 2 = 4 is too large.',
    ],
  },
  ask: 'Return the square root of a whole number x that is not negative, rounded down. Do not call a built-in root or power function.',
  signals: ['The answer is a whole number in a known range, here 0 to x.', 'A candidate is cheap to test, and once candidates are too big they stay too big.'],
  hints: ['Take any number m. How can you tell with one multiplication whether m is above the answer?', 'Squares grow as m grows. So "m × m is larger than x" is no for small m and yes for every larger m.', 'Search the first m whose square is larger than x, between 0 and x + 1. The answer is that m minus 1.'],
  idea: 'A larger number has a larger square. So the numbers whose square fits in x come first, and the numbers whose square is too big come after them. The answer is the last number that fits. That is one place before the first number that is too big, and binary search finds that boundary.',
  steps: ['Set lo = 0 and hi = x + 1. The square of x + 1 is always too big.', 'While lo < hi, take the middle m.', 'If m × m > x, set hi = m. Otherwise set lo = m + 1.', 'lo is now the first number that is too big. Return lo − 1.'],
  key: 'Search for the first number whose square is too big. The answer is one before it.',
  recap: ['Set the range: from 0 to x + 1.', 'Take the middle: is its square bigger than x?', 'Yes: keep the left part with the middle. No: go to the right of it.', 'One number is left: it is the first one too big. Return the number before it.'],
  cx: 'O(log x) time: each test halves the range 0 to x + 1. O(1) space: no list is built, only two bounds.',
  traps: ['Returning lo instead of lo − 1. lo is the first number that is too big: for x = 8 you get 3, not 2.', 'Starting hi at x. For x = 0 and x = 1 the first number that is too big is x + 1, outside that range. So x = 0 gives −1.', 'Writing (lo + hi) >> 1 in JavaScript. The shift works on 32-bit numbers. For the largest x the first sum is 2³¹. It turns negative, and the result is −1.', 'In Java or C++, mid * mid overflows an int for large x. Use long for lo, hi and mid, and start hi at (long) x + 1.'],
  follow: 'They may ask for Newton’s method. Start with r = x. While r × r > x, replace r with (r + x / r) / 2, rounded down. For the largest x it needs 19 steps, and the binary search needs 31. But the binary search is easier to prove.',
  fn: 'mySqrt',
  code: [
    'function mySqrt(x) {',
    '  let lo = 0, hi = x + 1;               // the first m with m * m > x is at lo..hi',
    '  while (lo < hi) {',
    '    const mid = Math.floor((lo + hi) / 2);',
    '    if (mid * mid > x) hi = mid;        // too big: mid may be the first such m',
    '    else lo = mid + 1;                  // mid still fits',
    '  }',
    '  return lo - 1;                        // the last m that fits',
    '}',
  ],
  call: (f, d) => f(d.x),
  presets: [{ x: 8 }, { x: 16 }, { x: 1 }],
  gen: () => ({ x: Math.floor(Math.random() * 23) }),
  tests: [[{ x: 0 }, 0], [{ x: 1 }, 1], [{ x: 4 }, 2], [{ x: 8 }, 2], [{ x: 24 }, 4], [{ x: 25 }, 5], [{ x: 2147395599 }, 46339], [{ x: 2147483647 }, 46340]],
  brute: d => { let m = 0; while ((m + 1) * (m + 1) <= d.x) m++; return m; },
  run(d) {
    const x = d.x, F = [], s = rec(F); let lo = 0, hi = x + 1;
    const show = mid => [span('candidates m', 0, x + 1, lo, hi, mid)].concat(x + 1 > 24 ? [] : [A('m × m', Array.from({ length: x + 2 }, (_, m) => m * m), { cls: i => paint(i, lo, hi, mid) })]);
    s(2, `Search the first m whose square is larger than ${x}. It is somewhere from lo = 0 to hi = ${hi}: ${hi} × ${hi} is always too big.`, show(), [['x', x], ['lo', lo], ['hi', hi]]);
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2), sq = mid * mid, big = sq > x;
      s(4, `mid = floor((${lo} + ${hi}) / 2) = ${mid}. Its square is ${sq}.`, show(mid), [['lo', lo], ['hi', hi], ['mid', mid], ['mid × mid', sq]]);
      const ask = which(`${mid} × ${mid} = ${sq} and x = ${x}. Which bound moves?`, big, `hi = ${mid}: ${mid} is too big`, `lo = ${mid + 1}: ${mid} still fits`);
      if (big) { hi = mid; s(5, `${sq} is larger than ${x}, so ${mid} is too big. It may be the first number that is too big: hi = ${hi}.`, show(), [['lo', lo], ['hi', hi]], ask); }
      else { lo = mid + 1; s(6, `${sq} is not larger than ${x}, so ${mid} fits. The first number that is too big is right of it: lo = ${lo}.`, show(), [['lo', lo], ['hi', hi]], ask); }
    }
    const res = lo - 1;
    s(8, `lo and hi meet at ${lo}, the first number whose square is too big. The answer is one less: ${res}, because ${res} × ${res} = ${res * res} ≤ ${x}.`, x + 1 > 24 ? [L('result', [`first too big: ${lo}`, `answer: ${res}`])] : [A('candidates m', Array.from({ length: x + 2 }, (_, m) => m), { cls: i => (i === res ? 'hit' : i < res ? 'out' : 'r2'), ptrs: [{ n: 'lo', i: lo, c: 'p1' }] })], [['answer', res]], { end: true, ask: { q: `The loop ended with lo = ${lo}. What is returned?`, right: String(lo - 1), wrong: [String(lo), String(lo + 1)] } });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 74,
  full: {
    text: [
      'You get a grid of whole numbers called matrix, and a number called target. The grid follows two rules:',
      ['Inside a row, the values rise from left to right.', 'The first value of a row is larger than the last value of the row above it.'],
      'Return true if target is somewhere in the grid, and false if it is not. The required time is O(log(rows × columns)).',
    ],
    input: [['matrix', 'number[][]', 'the grid, one inner array for each row; all rows have the same length'], ['target', 'number', 'the value to look for']],
    output: ['boolean', 'true if target is in the grid'],
    limits: ['1 ≤ number of rows, number of columns ≤ 100', '−10⁴ ≤ matrix[i][j], target ≤ 10⁴', 'The two rules above always hold.'],
    fits: d => { const m = d.matrix; return m.length >= 1 && m.length <= 100 && m[0].length >= 1 && m[0].length <= 100 && m.every(r => r.length === m[0].length) && ints(m.flat().concat(d.target), -1e4, 1e4) && rising(m.flat()); },
    notes: [
      '16 is in the second row, in the third column.',
      '13 would have to stand between 11 and 16 in the second row, but no value is between them.',
      'The largest value of the grid is 12, so 15 cannot be in it.',
    ],
  },
  ask: 'In a matrix, every row is sorted from left to right. The first value of each row is larger than the last value of the row above. Say whether a target value is in the matrix, in O(log(rows × columns)) time.',
  signals: ['Read row after row, the whole matrix is one sorted list.', 'The required time is the logarithm of the number of cells.'],
  hints: ['Write the rows one after another on a single line. What do you notice about that line?', 'The line is sorted, so a normal binary search works on it. You only need a way from a position on the line back to a row and a column.', 'With c columns, position i is in row floor(i / c) and column i % c. Search the first position whose value is at least the target, then compare that cell with the target.'],
  idea: 'Each row continues where the row above ended, so reading the cells row by row gives one sorted list. Division and remainder turn a position in that list into a row and a column. The search itself is the usual boundary search and never needs a copy of the matrix.',
  steps: ['Number the cells 0 to rows × cols − 1 in reading order.', 'Cell i is at row floor(i / cols), column i % cols.', 'Set lo = 0 and hi = rows × cols. Find the first cell with a value ≥ target.', 'Return true only if lo is inside the matrix and that cell equals the target.'],
  key: 'The rows continue each other, so read the matrix as one long sorted list.',
  recap: ['Number the cells: from 0, row by row.', 'Turn a number into a cell: divide by the number of columns. The result is the row, the remainder is the column.', 'Do a normal binary search: on these numbers.', 'Check the last cell: it must hold the target.'],
  cx: 'O(log(rows × cols)) time: each step halves the number of cells left. O(1) space: the long list is only imagined, never built.',
  traps: ['Dividing by the number of rows instead of the number of columns when turning i into a row. For [[1, 2, 3]] and target 3 this asks for a row that does not exist, and the program crashes.', 'Reading cell lo when lo equals rows × cols. This happens when every value is smaller than the target. That row does not exist, so the program crashes.', 'Copying the matrix into one array first. That reads every cell, so it costs O(rows × cols) and not the required O(log(rows × cols)).'],
  follow: 'A second way does two searches: first find the row, then search inside it. In 240, each row and each column is sorted, but a row does not continue the row above. This trick fails there; start at the top right corner and walk.',
  fn: 'searchMatrix',
  code: [
    'function searchMatrix(matrix, target) {',
    '  const rows = matrix.length, cols = matrix[0].length;',
    '  const at = i => matrix[Math.floor(i / cols)][i % cols];   // cell i in reading order',
    '  let lo = 0, hi = rows * cols;',
    '  while (lo < hi) {',
    '    const mid = (lo + hi) >> 1;',
    '    if (at(mid) >= target) hi = mid;      // mid may be the first cell >= target',
    '    else lo = mid + 1;                    // cell mid and all before it are too small',
    '  }',
    '  return lo < rows * cols && at(lo) === target;',
    '}',
  ],
  call: (f, d) => f(d.matrix, d.target),
  presets: [{ matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 16 }, { matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 13 }, { matrix: [[2, 4], [6, 8], [10, 12]], target: 15 }],
  gen: () => { const r = 1 + Math.floor(Math.random() * 3), c = 1 + Math.floor(Math.random() * 4), flat = []; let v = 0; for (let i = 0; i < r * c; i++) { v += 1 + Math.floor(Math.random() * 3); flat.push(v); } return { matrix: Array.from({ length: r }, (_, i) => flat.slice(i * c, i * c + c)), target: Math.random() < 0.5 ? pick(flat) : Math.floor(Math.random() * (v + 3)) }; },
  tests: [[{ matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 3 }, true], [{ matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 13 }, false], [{ matrix: [[1]], target: 1 }, true], [{ matrix: [[1]], target: 2 }, false], [{ matrix: [[1, 3]], target: 0 }, false], [{ matrix: [[1], [3], [5]], target: 5 }, true], [{ matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 60 }, true], [{ matrix: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 61 }, false], [{ matrix: [[1, 3], [5, 7]], target: 5 }, true]],
  brute: d => d.matrix.some(r => r.includes(d.target)),
  run(d) {
    const m = d.matrix, t = d.target, rows = m.length, cols = m[0].length, total = rows * cols, flat = [].concat(...m), F = [], s = rec(F); let lo = 0, hi = total;
    const cell = i => `row ${Math.floor(i / cols)}, column ${i % cols}`;
    const grid = cls => G('matrix', m.map((r, i) => r.map((v, j) => ({ v, c: cls(i * cols + j) }))), { rh: m.map((_, i) => 'row ' + i), ch: m[0].map((_, j) => 'col ' + j) });
    const show = mid => [grid(i => paint(i, lo, hi, mid)), row('the same cells in reading order', flat, lo, hi, mid)];
    s(4, `${rows} × ${cols} = ${total} cells. Read row after row, they form one sorted list. Search the first cell that is at least ${t}: lo = 0, hi = ${total}.`, show(), [['target', t], ['rows', rows], ['cols', cols], ['lo', lo], ['hi', hi]]);
    let asked = false;
    while (lo < hi) {
      const mid = (lo + hi) >> 1, v = flat[mid], yes = v >= t;
      const where = !asked && total > 2 ? { ask: { q: `mid = ${mid} and the matrix has ${cols} column${cols === 1 ? '' : 's'}. Which cell is that?`, right: cell(mid), wrong: [...new Set([`row ${mid % cols}, column ${Math.floor(mid / cols)}`, cell((mid + 1) % total), cell((mid + cols + 1) % total)])].filter(o => o !== cell(mid)).slice(0, 2) } } : {};
      asked = true;
      s(6, `mid = (${lo} + ${hi}) >> 1 = ${mid}. That is row floor(${mid} / ${cols}) = ${Math.floor(mid / cols)}, column ${mid} % ${cols} = ${mid % cols}. The value there is ${v}.`, show(mid), [['lo', lo], ['hi', hi], ['mid', mid], ['at(mid)', v]], where);
      const ask = which(`Cell ${mid} holds ${v} and the target is ${t}. Which bound moves?`, yes, `hi = ${mid}: cell ${mid} may be the first value ≥ ${t}`, `lo = ${mid + 1}: the value ${v} is too small`);
      if (yes) { hi = mid; s(7, `${v} is at least ${t}. Cell ${mid} may be the first such cell, so keep it: hi = ${hi}.`, show(), [['lo', lo], ['hi', hi]], ask); }
      else { lo = mid + 1; s(8, `${v} is smaller than ${t}. Cell ${mid} and all cells before it are ruled out: lo = ${lo}.`, show(), [['lo', lo], ['hi', hi]], ask); }
    }
    const res = lo < total && flat[lo] === t, mark = i => (i === lo ? (res ? 'hit' : 'bad') : 'out');
    s(10, lo === total ? `lo and hi meet at ${lo}, past the last cell. Every value is smaller than ${t}, so return false.` : res ? `lo and hi meet at cell ${lo} (${cell(lo)}). It holds ${t}, so return true.` : `lo and hi meet at cell ${lo} (${cell(lo)}). It holds ${flat[lo]}, not ${t}, so return false.`, [grid(mark), A('the same cells in reading order', flat.concat(['end']), { cls: mark, ptrs: [{ n: 'lo', i: lo, c: 'p1' }] })], [['answer', String(res)]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 374,
  full: {
    text: [
      'Someone has picked a secret whole number from 1 to n. You must find it by asking about numbers.',
      'You ask by calling the ready-made function guess(num). It gives one of three replies:',
      ['0 means that num is the picked number.', '−1 means that the picked number is lower than num.', '1 means that the picked number is higher than num.'],
      'Return the picked number. n can be about two billion, so asking about every number is too slow. The number of questions must be O(log n).',
      'Here your function gets n and guess as its inputs. The examples also show the hidden pick, but your code cannot see it.',
    ],
    input: [['n', 'number', 'the largest number that can be picked'], ['pick (hidden)', 'number', 'the secret number; you only learn about it from guess(num)']],
    output: ['number', 'the picked number'],
    limits: ['1 ≤ pick ≤ n ≤ 2³¹ − 1'],
    fits: d => ints([d.n, d.pick], 1, 2 ** 31 - 1) && d.pick <= d.n,
    notes: [
      'guess(5) replies 1, and guess(7) replies −1. Only 6 lies between them, and guess(6) replies 0.',
      'The pick is the smallest number allowed. guess replies −1 for every number from 2 to 16, and 0 for 1.',
      'The pick is n itself. guess replies 1 for every number from 1 to 6, and 0 for 7.',
    ],
  },
  ask: 'A number between 1 and n was picked in secret. You may ask about any number. The reply says whether the picked number is lower, higher or equal. Find the picked number with few questions.',
  signals: ['You cannot see the data. You can only ask about one number and get lower, higher or equal.', 'n can be about two billion, so asking number by number is far too slow.'],
  hints: ['Which number should you ask about first, so that the reply removes as many numbers as possible?', 'Ask about the middle. "Not higher" means the pick is the middle or left of it. "Higher" means it is strictly right of it.', 'Keep lo = 1 and hi = n. If the pick is not higher than the middle, set hi to the middle; otherwise set lo one past it. When lo equals hi, that number is the pick.'],
  idea: 'The question "is this number at least the pick?" is no for every number below the pick and yes from the pick upwards. The pick is the first yes. Each reply removes about half of the numbers that are still possible, so about log n questions are enough.',
  steps: ['Set lo = 1 and hi = n. The pick is always inside lo..hi.', 'Ask about mid, the middle of lo and hi.', 'Reply 0 or −1 means the pick is mid or lower: set hi = mid.', 'Reply 1 means the pick is higher: set lo = mid + 1.', 'When lo equals hi, return lo.'],
  key: 'Every reply throws away about half of the numbers.',
  recap: ['Keep a range: from 1 to n.', 'Guess the middle: read the reply.', 'The pick is higher: keep only the numbers above the middle.', 'Otherwise: keep the middle and everything below it. The last number left is the pick.'],
  cx: 'O(log n) time: each question halves the range of n numbers. O(1) space: only two bounds are kept.',
  traps: ['Reading the reply the wrong way round. −1 means your number is too high, so the pick is lower.', 'Using (lo + hi) >> 1. The shift works on 32-bit numbers. When n and the pick are both 2 billion, the sum turns negative and the loop never ends. Use Math.floor, or lo + (hi − lo) / 2 in Java or C++.', 'Pasting this code into LeetCode unchanged. There guess is a ready-made global function, and your function gets only n. The second parameter hides that function, so the call crashes. Remove the parameter.'],
  follow: 'A version with three cases returns mid as soon as the reply is 0. It can stop early. But in the worst case it asks as many questions as this version, or one more when n is a power of 2.',
  fn: 'guessNumber',
  code: [
    'function guessNumber(n, guess) {',
    '  let lo = 1, hi = n;                    // the pick is always inside lo..hi',
    '  while (lo < hi) {',
    '    const mid = Math.floor((lo + hi) / 2);',
    '    if (guess(mid) <= 0) hi = mid;       // 0 or -1: the pick is mid or lower',
    '    else lo = mid + 1;                   // 1: the pick is higher than mid',
    '  }',
    '  return lo;',
    '}',
  ],
  call: (f, d) => f(d.n, num => (num > d.pick ? -1 : num < d.pick ? 1 : 0)),
  presets: [{ n: 10, pick: 6 }, { n: 16, pick: 1 }, { n: 7, pick: 7 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 16); return { n, pick: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ n: 10, pick: 6 }, 6], [{ n: 1, pick: 1 }, 1], [{ n: 2, pick: 1 }, 1], [{ n: 2, pick: 2 }, 2], [{ n: 1000000, pick: 999999 }, 999999], [{ n: 2147483647, pick: 3 }, 3]],
  // Slow and independent: ask about 1, 2, 3, … until the reply is "equal".
  brute: d => { const guess = num => (num > d.pick ? -1 : num < d.pick ? 1 : 0); let num = 1; while (guess(num) !== 0) num++; return num; },
  run(d) {
    const n = d.n, pk = d.pick, F = [], s = rec(F), guess = num => (num > pk ? -1 : num < pk ? 1 : 0); let lo = 1, hi = n, asked = 0;
    const show = mid => [span(`numbers 1 to ${n} (the secret pick is ${pk})`, 1, n, lo, hi, mid)];
    const word = g => (g === 0 ? '0: it is the pick' : g < 0 ? `−1: the pick is lower` : `1: the pick is higher`);
    s(2, `The pick is somewhere from lo = 1 to hi = ${n}. Each question about the middle removes about half of that range.`, show(), [['lo', lo], ['hi', hi]]);
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2), g = guess(mid); asked++;
      s(4, `mid = floor((${lo} + ${hi}) / 2) = ${mid}. Ask about ${mid} next.`, show(mid), [['lo', lo], ['hi', hi], ['mid', mid]]);
      const ask = which(`guess(${mid}) returns ${g === 0 ? 0 : g < 0 ? '−1' : 1}. Which bound moves?`, g <= 0, `hi = ${mid}: the pick is ${mid} or lower`, `lo = ${mid + 1}: the pick is higher than ${mid}`);
      if (g <= 0) { hi = mid; s(5, `guess(${mid}) returns ${word(g)}. Both 0 and −1 mean the pick is ${mid} or lower, so hi = ${hi}.`, show(), [['lo', lo], ['hi', hi], ['questions', asked]], ask); }
      else { lo = mid + 1; s(6, `guess(${mid}) returns ${word(g)}. ${mid} and everything below it are ruled out: lo = ${lo}.`, show(), [['lo', lo], ['hi', hi], ['questions', asked]], ask); }
    }
    s(8, `lo and hi meet at ${lo}. Only one number is left, so the pick is ${lo}. It took ${asked} question${asked === 1 ? '' : 's'} for ${n} number${n === 1 ? '' : 's'}.`, n - 1 > 24 ? [L('result', [`pick: ${lo}`])] : [A(`numbers 1 to ${n}`, Array.from({ length: n }, (_, i) => i + 1), { cls: i => (i + 1 === lo ? 'hit' : 'out'), ptrs: [{ n: 'lo', i: lo - 1, c: 'p1' }] })], [['answer', lo]], { end: true });
    F.res = lo; return F;
  },
});

DSA.problem({
  num: 981,
  full: {
    text: [
      'Build a class that remembers old values. A key does not have just one value: every value is saved together with the time when it was set, and older values stay available.',
      'You can ask for the value a key had at some time. That is the value saved at the latest time that is not after the asked time. The asked time does not have to be one of the saved times.',
      'If the key was never set, or all its values were saved after the asked time, the answer is an empty string.',
      'Every call of set has a larger timestamp than the call of set before it, for all keys together.',
    ],
    methods: [
      ['TimeMap()', 'Creates an empty store.'],
      ['set(key, value, timestamp)', 'Saves value for key at the given time. It returns nothing.'],
      ['get(key, timestamp)', 'Returns the value that key had at the given time, or "" if there was none.'],
    ],
    limits: ['1 ≤ key.length, value.length ≤ 100', 'key and value hold only lowercase letters and digits.', '1 ≤ timestamp ≤ 10⁷, for set and for get', 'The timestamps of set always rise.', 'At most 2 × 10⁵ calls of set and get'],
    fits: d => { const word = w => /^[a-z0-9]{1,100}$/.test(w), sets = d.ops.filter(o => o[0] === 'set'); return d.ops.length <= 2e5 && d.ops.every(o => (o[0] === 'set' ? o.length === 4 && word(o[2]) : o[0] === 'get' && o.length === 3) && word(o[1])) && ints(sets.map(o => o[3]), 1, 1e7) && ints(d.ops.filter(o => o[0] === 'get').map(o => o[2]), 1, 1e7) && rising(sets.map(o => o[3])); },
    notes: [
      'temp was saved at the times 2, 4, 6 and 9. For time 5 the latest one not after it is 4, so "mild". At time 9 "hot" was just saved. Time 1 is before all of them, so the answer is "".',
      'Until time 4 the only value is "bar", so times 1 and 3 both give "bar". After the second set, times 4 and 5 give "bar2".',
      'a had the value "x" from time 2 on. b was set at time 3, which is after 2, so the answer is "". c was never set.',
    ],
  },
  ask: 'Build a store where one key keeps many values, each saved with a timestamp. get returns the value saved at the latest timestamp that is not after the asked one, or an empty string. Timestamps of set calls only grow.',
  signals: ['Each key has a history, and a query asks for the newest entry at or before a given time.', 'Entries arrive in growing time order, so each history is already sorted.'],
  hints: ['The set calls come with growing timestamps. If you append each entry to a list for its key, what is true about that list?', 'The list is sorted by time. The entry you want is the last one that is not too new, which sits just before the first entry that is too new.', 'Keep a map from key to a list of pairs. In get, search the first pair whose time is larger than the asked time. Return the value one place before it, or an empty string at place 0.'],
  idea: 'Appending keeps every list sorted by time without any sorting. In a sorted list, "is this entry newer than the asked time?" is no for a first part and yes for the rest. The entry just before the first yes is the newest one that is allowed.',
  steps: ['Keep a map from key to a list of [timestamp, value] pairs.', 'set: append the pair to the list of its key.', 'get: take the list of the key, or an empty list.', 'Search the first index whose timestamp is larger than the asked one, with lo = 0 and hi = length.', 'If that index is 0, nothing is old enough: return an empty string. Otherwise return the value at index − 1.'],
  key: 'Times only grow, so each key has a sorted list. Search the last time that is not too late.',
  recap: ['Set: add the time and the value at the end of the list of this key.', 'Get: binary search the first time that is later than the asked time.', 'Step one back: that entry is the newest one allowed.', 'Nothing before it: return an empty text.'],
  cx: 'O(log m) time per get: a binary search over the m entries of that key. A set takes O(1), one push at the end. O(n) space: all n saved entries are kept, and nothing is deleted.',
  traps: ['Looking only for an exact timestamp. The query time is often between two saved times. After a set at time 4, a get for time 5 must still find that value.', 'Returning list[lo]. lo is the first entry that is too new, or the place after the last entry. The answer is at lo − 1.', 'Forgetting that lo can be 0, when the asked time is before the first entry. There is no entry at −1, so reading its value crashes.', 'Forgetting that a key may never have been set. The map then gives undefined, and reading its length crashes.'],
  follow: 'If set calls could come in any time order, appending would break the sorting. Then insert each pair at its sorted position. That can move all m entries of the key, so set costs O(m). A balanced tree for each key does set and get in O(log m).',
  fn: 'TimeMap',
  code: [
    'class TimeMap {',
    '  constructor() {',
    '    this.store = new Map();             // key -> list of [timestamp, value], oldest first',
    '  }',
    '  set(key, value, timestamp) {',
    '    if (!this.store.has(key)) this.store.set(key, []);',
    '    this.store.get(key).push([timestamp, value]);   // timestamps only grow: stays sorted',
    '  }',
    '  get(key, timestamp) {',
    '    const list = this.store.get(key) || [];',
    '    let lo = 0, hi = list.length;       // find the first entry that is too new',
    '    while (lo < hi) {',
    '      const mid = (lo + hi) >> 1;',
    '      if (list[mid][0] > timestamp) hi = mid;',
    '      else lo = mid + 1;',
    '    }',
    "    return lo === 0 ? '' : list[lo - 1][1];           // the entry just before it",
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['set', 'temp', 'cold', 2], ['set', 'temp', 'mild', 4], ['set', 'temp', 'warm', 6], ['set', 'temp', 'hot', 9], ['get', 'temp', 5], ['get', 'temp', 9], ['get', 'temp', 1]] },
    { init: [], ops: [['set', 'foo', 'bar', 1], ['get', 'foo', 1], ['get', 'foo', 3], ['set', 'foo', 'bar2', 4], ['get', 'foo', 4], ['get', 'foo', 5]] },
    { init: [], ops: [['set', 'a', 'x', 2], ['set', 'b', 'y', 3], ['get', 'a', 3], ['get', 'b', 2], ['get', 'c', 9]] },
  ],
  gen: () => { const ops = [], n = 4 + Math.floor(Math.random() * 5); let t = 0, made = 0; for (let i = 0; i < n; i++) { const key = pick(['foo', 'foo', 'bar']); if (i === 0 || Math.random() < 0.55) { t += 1 + Math.floor(Math.random() * 3); ops.push(['set', key, 'v' + (++made), t]); } else ops.push(['get', key, 1 + Math.floor(Math.random() * (t + 2))]); } return { init: [], ops }; },
  tests: [
    [{ init: [], ops: [['set', 'foo', 'bar', 1], ['get', 'foo', 1], ['get', 'foo', 3], ['set', 'foo', 'bar2', 4], ['get', 'foo', 4], ['get', 'foo', 5]] }, [null, 'bar', 'bar', null, 'bar2', 'bar2']],
    [{ init: [], ops: [['get', 'a', 1]] }, ['']],
    [{ init: [], ops: [['set', 'k', 'v', 5], ['get', 'k', 4], ['get', 'k', 5], ['get', 'other', 9]] }, [null, '', 'v', '']],
    [{ init: [], ops: [['set', 'a', 'x', 1], ['set', 'b', 'y', 2], ['set', 'a', 'z', 3], ['get', 'a', 2], ['get', 'b', 1], ['get', 'a', 10]] }, [null, null, null, 'x', '', 'z']],
  ],
  // Slow and independent: keep every set call in one flat list and scan all of it for each get.
  brute: d => { const all = []; return d.ops.map(([m, key, x, y]) => { if (m === 'set') { all.push({ key, value: x, time: y }); return null; } let best = null; for (const e of all) if (e.key === key && e.time <= x && (!best || e.time > best.time)) best = e; return best ? best.value : ''; }); },
  run(d) {
    const F = [], s = rec(F), store = new Map(), res = [];
    const quote = v => (v === null ? 'null' : `"${v}"`);
    const rest = skip => { const out = [...store].filter(([k]) => k !== skip).map(([k, l]) => `"${k}": ${l.map(e => `${e[0]} → ${e[1]}`).join(', ')}`); return out.length ? [L('other keys', out)] : []; };
    const tail = skip => rest(skip).concat([L('results so far', res.map(quote))]);
    const values = (key, cls) => { const list = store.get(key) || []; return A(`values of "${key}"`, list.map(e => e[1]).concat(['']), { cls }); };
    s(3, 'The store starts empty. Each key will get its own list of [timestamp, value] pairs, oldest first.', [L('results so far', [])], []);
    d.ops.forEach(([m, key, x, y], idx) => {
      const opVar = ['call ' + (idx + 1), m === 'set' ? `set("${key}", "${x}", ${y})` : `get("${key}", ${x})`];
      if (m === 'set') {
        const fresh = !store.has(key); if (fresh) store.set(key, []);
        const list = store.get(key); list.push([y, x]); res.push(null);
        const cls = i => (i === list.length - 1 ? 'on' : i < list.length - 1 ? 'pre' : '');
        s(7, `set("${key}", "${x}", ${y}): ${fresh ? 'the key is new, so it gets an empty list first. Then' : 'the key has a list already, so'} the pair [${y}, "${x}"] goes to the end.${list.length > 1 ? ` ${y} is later than ${list[list.length - 2][0]}, so the list stays sorted.` : ''}`, [A(`timestamps of "${key}"`, list.map(e => e[0]).concat(['end']), { cls }), values(key, cls)].concat(tail(key)), [opVar]);
        return;
      }
      const list = store.get(key) || [], times = list.map(e => e[0]); let lo = 0, hi = list.length;
      const show = mid => [row(`timestamps of "${key}"`, times, lo, hi, mid), values(key, i => paint(i, lo, hi, mid))].concat(tail(key));
      s(11, `get("${key}", ${x}): ${store.has(key) ? `the list of "${key}" has ${list.length} entr${list.length === 1 ? 'y' : 'ies'}` : `"${key}" was never set, so the list is empty`}. Search the first entry with a timestamp larger than ${x}: lo = 0, hi = ${hi}.`, show(), [opVar, ['lo', lo], ['hi', hi]]);
      while (lo < hi) {
        const mid = (lo + hi) >> 1, tm = times[mid], newer = tm > x;
        s(13, `mid = (${lo} + ${hi}) >> 1 = ${mid}. That entry was saved at time ${tm}, and we ask for time ${x}.`, show(mid), [opVar, ['lo', lo], ['hi', hi], ['mid', mid]]);
        const ask = which(`The entry at index ${mid} has time ${tm}. The asked time is ${x}. Which bound moves?`, newer, `hi = ${mid}: this entry is too new`, `lo = ${mid + 1}: this entry is old enough`);
        if (newer) { hi = mid; s(14, `${tm} is later than ${x}, so this entry is too new. It may be the first one that is too new: hi = ${hi}.`, show(), [opVar, ['lo', lo], ['hi', hi]], ask); }
        else { lo = mid + 1; s(15, `${tm} is not later than ${x}, so this entry is allowed. The first entry that is too new is right of it: lo = ${lo}.`, show(), [opVar, ['lo', lo], ['hi', hi]], ask); }
      }
      const out = lo === 0 ? '' : list[lo - 1][1]; res.push(out);
      const wrong = [...new Set(list.map(e => `"${e[1]}"`).concat(['"" (empty string)']))].filter(o => o !== (lo === 0 ? '"" (empty string)' : `"${out}"`)).slice(-2);
      const ask = list.length ? { ask: { q: `The search ended with lo = ${lo}. What does get("${key}", ${x}) return?`, right: lo === 0 ? '"" (empty string)' : `"${out}"`, wrong } } : {};
      const cls = i => (i === lo - 1 ? 'hit' : i < lo ? 'out' : 'r2');
      s(17, lo === 0 ? `lo is 0: ${list.length ? `even the oldest entry, saved at ${times[0]}, is later than ${x}` : 'there is no entry at all'}. Return the empty string.` : `lo = ${lo}${lo === list.length ? ', past the end: no entry is too new' : ` is the first entry that is too new`}. The entry before it, at index ${lo - 1}, was saved at ${times[lo - 1]}. Return "${out}".`, [A(`timestamps of "${key}"`, times.concat(['end']), { cls, ptrs: [{ n: 'lo', i: lo, c: 'p1' }] }), values(key, cls)].concat(tail(key)), [opVar, ['returns', quote(out)]], ask);
    });
    const lastF = F[F.length - 1]; lastF.end = true;
    const all = ` That was the last call. All results: [${res.map(quote).join(', ')}].`;
    if (d.ops.length) lastF.note += lastF.note.length + all.length <= 260 ? all : ' That was the last call.';
    F.res = res; return F;
  },
});
})();
