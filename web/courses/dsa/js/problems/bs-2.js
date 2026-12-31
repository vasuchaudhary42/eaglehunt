// Binary search, part 2: boundaries, searching over the answers, rotated arrays and neighbours.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/bs-2.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Smallest largest-sum when `a` is cut into at most `parts` pieces in a row. Tries every cut: slow, used by brute only.
const bestCut = (a, from, parts) => {
  if (from === a.length) return 0;
  if (parts === 0) return Infinity;
  let best = Infinity, sum = 0;
  for (let j = from; j < a.length; j++) { sum += a[j]; best = Math.min(best, Math.max(sum, bestCut(a, j + 1, parts - 1))); }
  return best;
};

// Used by the fits tests: do the inputs keep the limits of the statement?
const ints = (q, lo, hi) => q.every(v => Number.isInteger(v) && v >= lo && v <= hi);
const rotatedRising = q => q.filter((v, i) => v <= q[(i || q.length) - 1]).length <= 1;

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 875, anim: 'koko',
  full: {
    text: [
      'There are some piles of bananas. piles[i] is the number of bananas in pile i. Koko has h hours to eat all of them.',
      'She first chooses a speed k, a whole number of bananas per hour, and keeps it. In each hour she chooses one pile and eats k bananas from it. If the pile has fewer than k left, she eats those and does nothing else in that hour. She cannot start another pile before the next hour.',
      'Return the smallest speed k with which she can finish every pile within h hours. She may finish early.',
    ],
    input: [['piles', 'number[]', 'the number of bananas in each pile'], ['h', 'number', 'the hours she has']],
    output: ['number', 'the smallest speed that is fast enough'],
    limits: ['1 ≤ piles.length ≤ 10⁴', '1 ≤ piles[i] ≤ 10⁹', 'piles.length ≤ h ≤ 10⁹, so there is always an answer.'],
    fits: d => d.p.length >= 1 && d.p.length <= 1e4 && ints(d.p, 1, 1e9) && ints([d.h], d.p.length, 1e9),
    notes: [
      'At speed 8 the piles take 1 + 1 + 2 + 1 = 5 hours, which is within 6. At speed 7 they take 2 + 1 + 2 + 2 = 7 hours, which is too long.',
      'Three piles in three hours means one hour for each pile. The pile of 9 then needs speed 9.',
      'At speed 1 she needs 3 + 5 + 2 = 10 hours, and she has 20. No whole speed is smaller than 1.',
    ],
  },
  ask: 'Koko eats bananas at a fixed speed of k per hour. Each hour she eats from one pile only. If fewer than k bananas are left there, the hour is still used up. Find the smallest k that finishes all piles within h hours.',
  signals: ['They ask for the smallest value that still works, and checking one value is easy.', 'If a speed works, every faster speed works too. So the answers form a row of "no" followed by "yes".'],
  hints: ['Suppose someone gives you a speed. How would you check whether it is fast enough?', 'A pile of size p takes p divided by the speed, rounded up. If one speed is fast enough, so is every higher speed.', 'Binary search the speed between 1 and the largest pile. If the hours at mid fit in h, keep mid and try slower. Otherwise go faster.'],
  idea: 'A faster speed finishes every pile in the same time or less, so the total hours never go up. That means the speeds split into a slow part that fails and a fast part that works. Binary search finds the first speed of the fast part.',
  steps: ['Set lo = 1 and hi = the largest pile. At that speed every pile takes one hour, and h is never smaller than the number of piles.', 'Take mid and add up the hours: each pile needs its size divided by mid, rounded up.', 'If the hours are at most h, mid works: set hi = mid.', 'Otherwise mid is too slow: set lo = mid + 1.', 'When lo meets hi, that speed is the answer.'],
  key: 'Search the speed, not the piles. Slow speeds fail, fast speeds work.',
  recap: ['Set the range of speeds: from 1 to the largest pile.', 'Try the middle speed: add up the hours, rounding up for each pile.', 'Fast enough: keep this speed and try slower ones.', 'Too slow: try only faster ones. The last speed left is the answer.'],
  cx: 'O(n log m) time for n piles and a largest pile of m: each check walks all piles, and there are about log m checks. O(1) space: no list is built.',
  traps: ['Rounding down the hours for a pile. The last few bananas of a pile still take a full hour, so round up.', 'Writing hi = mid − 1 when mid works. That throws away a speed that may be the answer: one pile of 3 with h = 2 gives 1, not 2.', 'Adding up all bananas and rounding only once. She cannot share an hour between two piles, so each pile rounds up on its own. Example 1 would return 6, not 8.'],
  follow: 'How do you round up with whole numbers only? Use (pile + speed − 1) / speed, rounded down. The same search solves 1011 and 410. There the check changes, lo starts at the largest item, and hi is the total.',
});
DSA.problem({
  num: 33, anim: 'rotated',
  tests: [[{ a: [3, 1], x: 1 }, 1], [{ a: [3, 1, 2], x: 2 }, 2]],
  full: {
    text: [
      'Someone took an array of different whole numbers in rising order and may have rotated it. That means: a block from the front was moved to the end, in the same order. For example, [1, 2, 3, 4] can become [3, 4, 1, 2]. It can also be unchanged.',
      'You get the array after this step, and a number called target. You are not told where the array was cut.',
      'Return the index of target in the array you got, or −1 if it is not there. Indexes start at 0. The required time is O(log n).',
    ],
    input: [['nums', 'number[]', 'the array after the rotation; all values are different'], ['target', 'number', 'the value to find']],
    output: ['number', 'the index of target in nums, or −1 if it is missing'],
    limits: ['1 ≤ nums.length ≤ 5000', '−10⁴ ≤ nums[i], target ≤ 10⁴', 'All values are different, and nums is a rising array that may be rotated.'],
    fits: d => d.a.length >= 1 && d.a.length <= 5000 && ints(d.a.concat(d.x), -1e4, 1e4) && rotatedRising(d.a),
    notes: [
      '0 stands at index 4 of the rotated array.',
      '3 is not one of the seven values, so the answer is −1.',
      '6 is the very first value, at index 0.',
    ],
  },
  ask: 'A sorted array of different values may have been cut at some point, with the two pieces swapped. Find the index of a target value in O(log n) time, or return −1 if it is missing.',
  signals: ['The array is sorted but rotated, and they ask for O(log n).', 'Any cut in the middle leaves at least one half fully sorted.'],
  hints: ['Cut the array at the middle. Can both halves contain the place where the values drop?', 'Only one half can hold the drop, so the other half is sorted. Compare the first value of the range with the middle value to see which one.', 'In the sorted half, check whether the target lies between its two end values. If yes, search there. If not, search the other half.'],
  idea: 'The values drop at most once, and every value before the drop is larger than every value after it. So a[lo] ≤ a[m] proves that the left half has no drop. If a[lo] is larger, the drop is there, and the right half is sorted. In a sorted half, a target outside its two ends cannot be there. A target between them can only be there. So each step safely removes about half of the range.',
  steps: ['Keep lo and hi around the range that can still hold the target. Loop while lo ≤ hi, because the last single value must be tested too.', 'Take the middle index m. If it holds the target x, return m.', 'If a[lo] ≤ a[m], the left half is sorted. Go left when a[lo] ≤ x < a[m], otherwise go right.', 'Otherwise the right half is sorted. Go right when a[m] < x ≤ a[hi], otherwise go left.', 'If the range becomes empty, return −1.'],
  key: 'After a rotation, one half is always sorted. Check if the target is inside that half.',
  recap: ['Look at the middle: return it if it is the target.', 'Find the sorted half: the left half is sorted if its first value is not above the middle.', 'Target lies between the ends of the sorted half: go there.', 'Otherwise go to the other half: repeat until found or the range is empty.'],
  cx: 'O(log n) time, because each step rules out half of the range. O(1) space: only three indexes are kept.',
  traps: ['Writing a[lo] < a[m] without the equals sign. When lo equals m, the left half has one value and must count as sorted.', 'Testing whether the target lies between the ends of the half with the drop. In example 1 the right half goes from 7 to 2. The 0 is inside, but it is not between 7 and 2.', 'Writing a[lo] < x or x < a[hi]. The target can stand exactly at an end of the range. For [2, 3, 5] and target 2, the code would then return −1.'],
  follow: 'With repeated values (81), a[lo] = a[m] = a[hi] hides which half is sorted. Then move lo and hi one step inward, and the worst case becomes O(n).',
});
DSA.problem({
  num: 162, anim: 'peak',
  same: (got, want, d) => Number.isInteger(got) && got >= 0 && got < d.a.length && (got === 0 || d.a[got] > d.a[got - 1]) && (got === d.a.length - 1 || d.a[got] > d.a[got + 1]),   // any peak is right
  full: {
    text: [
      'You get an array of whole numbers in no special order. The only promise is that two neighbours are never equal.',
      'A peak is a value that is larger than the value on its left and the value on its right. The places just outside the array count as lower than every number. So the first value needs to be larger only than the second one, and the last value only than the one before it.',
      'Return the index of a peak. The array can have several peaks; the index of any one of them is a correct answer, and it need not be the largest value. Indexes start at 0. The required time is O(log n).',
    ],
    input: [['nums', 'number[]', 'whole numbers; neighbours are always different']],
    output: ['number', 'the index of any one peak'],
    limits: ['1 ≤ nums.length ≤ 1000', '−2³¹ ≤ nums[i] ≤ 2³¹ − 1', 'nums[i] ≠ nums[i + 1] for all neighbours'],
    fits: d => d.a.length >= 1 && d.a.length <= 1000 && ints(d.a, -(2 ** 31), 2 ** 31 - 1) && d.a.every((v, i) => !i || v !== d.a[i - 1]),
    notes: [
      'The 7 at index 2 is larger than its neighbours 4 and 5. Index 5 is also a correct answer, because 9 is larger than 3 and 2.',
      'The values only rise. The last one, 8 at index 4, is larger than 5, and the place after it counts as lower.',
      'There is one value and both sides are outside the array, so index 0 is a peak.',
    ],
  },
  ask: 'A peak is a value larger than both of its neighbours. Outside the array counts as lower than everything, and neighbours are never equal. Return the index of any peak in O(log n) time.',
  signals: ['The array is not sorted, but they still ask for O(log n).', 'Any one valid answer is accepted, so you only need a side that surely contains one.'],
  hints: ['Stand on any index and look at the value to its right. Are you walking uphill or downhill?', 'If the right neighbour is higher, keep walking right. The values must come down at some point, because the edge counts as lowest. A peak is there.', 'Binary search: compare a[mid] with a[mid + 1]. If a[mid] is smaller, set lo = mid + 1. Otherwise set hi = mid. Stop when lo meets hi.'],
  idea: 'The places just outside the range are always lower than its two ends. At the start they are outside the array. Later, lo moves only past a lower value, and hi stops only on a value that is higher than the next one. So the largest value inside the range is always a peak of the whole array. When one place is left, that place is a peak.',
  steps: ['Set lo = 0 and hi = the last index.', 'Take mid and compare a[mid] with a[mid + 1].', 'If a[mid] is smaller, a peak lies to the right: lo = mid + 1.', 'Otherwise a peak is at mid or to its left: hi = mid.', 'When lo equals hi, return it.'],
  key: 'Always walk uphill. A peak must be on that side.',
  recap: ['Look at the middle: compare it with its right neighbour.', 'Right neighbour is higher: go right, because a peak is there.', 'Otherwise: a peak is the middle or on its left. Keep the middle.', 'One place is left: that is a peak.'],
  cx: 'O(log n) time, because one comparison rules out half of the range. O(1) space: only three indexes are kept.',
  traps: ['Using lo ≤ hi as the loop test. When lo and hi meet, hi = mid changes nothing, so the loop never ends.', 'Writing hi = mid − 1 on the downhill side. mid itself may be the peak.', 'Returning mid as soon as a[mid] is higher than a[mid + 1]. The left neighbour can be higher still: [3, 2, 1] would return index 1.'],
  follow: 'The same code solves 852 Peak Index in a Mountain Array. A 2D version (1901) takes the largest value of the middle column and compares it with its left and right neighbours.',
});
DSA.problem({
  num: 4, anim: 'median2',
  full: {
    text: [
      'You get two arrays of whole numbers. Each one is sorted from small to large, and they can have different lengths. One of them can be empty, but not both.',
      'Imagine all values of both arrays in one sorted list. Return the median of that list:',
      ['With an odd number of values, the median is the value in the middle.', 'With an even number of values, it is the average of the two values in the middle, so it can end in .5.'],
      'Equal values all count. The required time is O(log(m + n)), where m and n are the two lengths.',
    ],
    input: [['nums1', 'number[]', 'the first sorted array, with m values'], ['nums2', 'number[]', 'the second sorted array, with n values']],
    output: ['number', 'the median of all m + n values'],
    limits: ['0 ≤ m, n ≤ 1000', '1 ≤ m + n', '−10⁶ ≤ every value ≤ 10⁶', 'Both arrays are sorted from small to large.'],
    fits: d => d.A.length <= 1000 && d.B.length <= 1000 && d.A.length + d.B.length >= 1 && [d.A, d.B].every(q => ints(q, -1e6, 1e6) && q.every((v, i) => !i || q[i - 1] <= v)),
    notes: [
      'Together: 1, 3, 7, 8, 9, 11, 15, 18, 19, 21, 25. There are 11 values, and the sixth one is 11.',
      'Together: 1, 2, 3, 4. The two in the middle are 2 and 3, and their average is 2.5.',
      'Together: 5, 7, 9, 14, 20. The middle one of the five values is 9.',
    ],
  },
  ask: 'Given two sorted arrays, return the median of all their values together. The time must be O(log (m + n)), so merging the arrays is too slow.',
  signals: ['Two sorted arrays and a required time with a logarithm in it.', 'The median only needs a correct left half. The order inside each half does not matter.'],
  hints: ['The median splits all values into a left half and a right half. How many values does the left half hold?', 'Call the arrays A and B. If the left half takes i values from A, the count from B is fixed. So there is only one number to search for.', 'Binary search i in A, the shorter array. B gives j values. The cut is right when A[i − 1] ≤ B[j] and B[j − 1] ≤ A[i]. If A[i − 1] is too big, take fewer from A.'],
  idea: 'The left part always holds half of all values. When none of them is above a value on the right, the median stands right at the cut. Both arrays are sorted, so only the four values next to the cut need checking. Suppose the last left value of A is above the first right value of B. Taking even more from A can only make the first one larger and the second one smaller. So all larger i fail too, and we go lower. The other case is the mirror image.',
  steps: ['Swap the arrays so that A is the shorter one.', 'Set half = (m + n + 1) >> 1, the size of the left half.', 'Binary search i from 0 to m, with j = half − i.', 'Read the values next to the cut: Al and Bl are the last on the left, Ar and Br the first on the right. Use −∞ or ∞ where a side is empty.', 'If Al ≤ Br and Bl ≤ Ar, the cut is right. Odd total: the median is the largest left value. Even total: it is the mean of that value and the smallest right value.', 'If Al > Br, take fewer from A: hi = i − 1. Otherwise take more: lo = i + 1.'],
  key: 'Cut both arrays so that the left parts together hold half of all values.',
  recap: ['Search the cut in the shorter array: the cut in the other one follows from it.', 'Look at the four values next to the cuts: two on the left, two on the right.', 'Cut is right: each left value is not above the right value of the other array.', 'Cut is wrong: move left if the short array gives too much, otherwise move right.', 'Read the median: largest left value, or the average of it and the smallest right value.'],
  cx: 'O(log min(m, n)) time, because the search halves the possible cuts of the shorter array. O(1) space: nothing is merged.',
  traps: ['Searching the longer array. Then j = half − i can be negative or larger than the other array. For [1, 2, 3, 4, 5] and [6], no median is found.', 'Forgetting −∞ and ∞ when the cut is at the very start or end of an array.', 'For an even total, returning only the largest left value. The answer is the mean of the two middle values.'],
  follow: 'A simpler O(m + n) answer walks both arrays like a merge and stops at the middle. Say it first. For two arrays of 1000 values it takes about 1000 steps, and the search for the cut needs at most 10.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 2300,
  full: {
    text: [
      'You get the strengths of some spells, the strengths of some potions, and a number called success.',
      'A spell and a potion make a successful pair when the product of their two strengths is at least success. A product equal to success counts too.',
      'For every spell, count the potions that make a successful pair with it. Each spell is counted on its own, so the same potion can count for many spells. Two potions of the same strength count as two.',
      'Return the counts in the same order as the spells.',
    ],
    input: [['spells', 'number[]', 'the strength of each spell'], ['potions', 'number[]', 'the strength of each potion, in any order'], ['success', 'number', 'the smallest product that counts as a success']],
    output: ['number[]', 'one count for each spell, in the order of spells'],
    limits: ['1 ≤ spells.length, potions.length ≤ 10⁵', '1 ≤ spells[i], potions[i] ≤ 10⁵', '1 ≤ success ≤ 10¹⁰'],
    fits: d => [d.spells, d.potions].every(q => q.length >= 1 && q.length <= 1e5 && ints(q, 1, 1e5)) && ints([d.success], 1, 1e10),
    notes: [
      'Spell 5 gives 5, 10, 15, 20, 25, and four of them are at least 7. Spell 1 gives at most 5, so none. Spell 3 gives 3, 6, 9, 12, 15, so three.',
      'Spell 3 gives 24, 15, 24: two are at least 16. Spell 1 gives at most 8. Spell 2 gives 16, 10, 16, and a product of exactly 16 counts, so two.',
      'Spell 2 gives 8, 2, 12, 4, and only 12 is enough. Spell 9 gives 36, 9, 54, 18, and three are at least 12.',
    ],
  },
  ask: 'Each spell and each potion has a strength. A pair works when spell × potion is at least a given number called success. For every spell, count the potions that work with it.',
  signals: ['For each item of one list, count the items of a second list that pass a limit.', 'After sorting the second list, the items that pass form one block at the end.'],
  hints: ['If a potion works with a spell, what about every stronger potion?', 'Sort the potions. For one spell, the potions that fail are all on the left and the ones that work are all on the right.', 'For each spell, binary search the first potion with spell × potion ≥ success. The count is the number of potions from that index to the end.'],
  idea: 'All strengths are positive, so a stronger potion always gives a larger product. In sorted order, the test "spell × potion ≥ success" is therefore false, then true, and never false again. So one index marks the boundary. Binary search finds that boundary, and everything from it to the end is counted without looking at it.',
  steps: ['Sort the potions from weak to strong.', 'For each spell, set lo = 0 and hi = m, where m is the number of potions.', 'While lo < hi: take mid. If spell × potions[mid] ≥ success, set hi = mid. Otherwise set lo = mid + 1.', 'lo is now the first potion that works. Add m − lo to the answer list.'],
  key: 'Sort the potions. For each spell, all potions from some place on are strong enough.',
  recap: ['Sort the potions: from weak to strong.', 'For each spell: binary search the first potion whose product reaches the goal.', 'Count from there to the end: all of them work.'],
  cx: 'O((n + m) log m) time for n spells and m potions. Sorting takes m log m steps, and each spell adds one search of about log m steps. O(1) extra space besides the answer and the sort: only three indexes are kept.',
  traps: ['Starting hi at m − 1. When no potion works, the boundary is m, and the range must be able to reach it.', 'Sorting the spells too. The answers must stay in the order of the input spells.', 'In Java or C++, spell × potion does not fit in 32 bits. Use a 64-bit type there.'],
  follow: 'A second way sorts the spells as well and moves one pointer through the potions from the strong end. It is O(n log n + m log m), but you must put each answer back at its original index.',
  fn: 'successfulPairs',
  code: [
    'function successfulPairs(spells, potions, success) {',
    '  potions.sort((a, b) => a - b);',
    '  const m = potions.length, out = [];',
    '  for (const spell of spells) {',
    '    let lo = 0, hi = m;                    // hi = m means "no potion works"',
    '    while (lo < hi) {',
    '      const mid = (lo + hi) >> 1;',
    '      if (spell * potions[mid] >= success) hi = mid;   // works: boundary is here or left',
    '      else lo = mid + 1;                               // too weak: boundary is to the right',
    '    }',
    '    out.push(m - lo);                      // potions lo .. m - 1 all work',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.spells, d.potions, d.success),
  presets: [{ spells: [5, 1, 3], potions: [1, 2, 3, 4, 5], success: 7 }, { spells: [3, 1, 2], potions: [8, 5, 8], success: 16 }, { spells: [2, 9], potions: [4, 1, 6, 2], success: 12 }],
  gen: () => ({ spells: R(1 + Math.floor(Math.random() * 4), 1, 6), potions: R(1 + Math.floor(Math.random() * 6), 1, 9), success: 1 + Math.floor(Math.random() * 30) }),
  tests: [[{ spells: [5, 1, 3], potions: [1, 2, 3, 4, 5], success: 7 }, [4, 0, 3]], [{ spells: [3, 1, 2], potions: [8, 5, 8], success: 16 }, [2, 0, 2]], [{ spells: [1], potions: [1], success: 1 }, [1]], [{ spells: [1], potions: [1], success: 2 }, [0]], [{ spells: [4, 4], potions: [3, 3, 3], success: 12 }, [3, 3]], [{ spells: [2, 9], potions: [4, 1, 6, 2], success: 12 }, [1, 3]]],
  brute: d => d.spells.map(sp => d.potions.filter(p => sp * p >= d.success).length),
  run(d) {
    const sp = d.spells, po = d.potions.slice().sort((a, b) => a - b), m = po.length, need = d.success, F = [], s = rec(F), out = [];
    const cells = po.concat(['end']);
    const show = (k, lo, hi, mid) => [
      A('spells', sp, { cls: x => (x === k ? 'on' : x < k ? 'pre' : ''), ptrs: k >= 0 && k < sp.length ? [{ n: 'spell', i: k, c: 'p3' }] : [] }),
      A('potions, sorted ("end" is index m)', cells, { cls: x => (lo === undefined ? '' : x === mid ? 'on' : x < lo ? 'out' : x >= hi && x < m ? 'hit' : ''), ptrs: lo === undefined ? [] : [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(mid !== undefined ? [{ n: 'mid', i: mid, c: 'p3' }] : []) }),
      L('out', out)];
    s(3, `Sort the potions: [${po.join(', ')}]. Weak ones are on the left, strong ones on the right. m = ${m}.`, show(-1), [['m', m], ['success', need]]);
    sp.forEach((spell, k) => {
      let lo = 0, hi = m;
      s(5, `Spell ${spell}: find the first potion with ${spell} × potion ≥ ${need}. The boundary is somewhere from index 0 to ${m}.`, show(k, lo, hi), [['spell', spell], ['lo', lo], ['hi', hi]]);
      while (lo < hi) {
        const mid = (lo + hi) >> 1, prod = spell * po[mid], ok = prod >= need;
        s(7, `mid = ${mid}. The potion there is ${po[mid]}, and ${spell} × ${po[mid]} = ${prod}.`, show(k, lo, hi, mid), [['spell', spell], ['lo', lo], ['hi', hi], ['mid', mid]]);
        const ask = { q: `${spell} × ${po[mid]} = ${prod} and success is ${need}. What moves?`, right: ok ? 'hi = mid: this potion works' : 'lo = mid + 1: this potion is too weak', wrong: [ok ? 'lo = mid + 1: this potion is too weak' : 'hi = mid: this potion works', ok ? 'hi = mid − 1: this potion works' : 'lo = mid: this potion is too weak'] };
        if (ok) { hi = mid; s(8, `${prod} ≥ ${need}: this potion works, and so does every potion to its right. The boundary is at index ${mid} or left of it. hi = ${hi}.`, show(k, lo, hi, mid), [['spell', spell], ['lo', lo], ['hi', hi]], { ask }); }
        else { lo = mid + 1; s(9, `${prod} < ${need}: this potion is too weak, and so is every potion to its left. lo = ${lo}.`, show(k, lo, hi, mid), [['spell', spell], ['lo', lo], ['hi', hi]], { ask }); }
      }
      out.push(m - lo);
      s(11, lo === m ? `lo reached ${m}, the end: no potion works for spell ${spell}. Add 0 to out.` : `lo = ${lo} is the first potion that works. ${m} − ${lo} = ${plural(m - lo, 'potion')} for spell ${spell}.`, show(k, lo, hi), [['spell', spell], ['lo', lo], ['count', m - lo]]);
    });
    s(13, `Every spell has its count: [${out.join(', ')}].`, show(sp.length), [], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 410,
  full: {
    text: [
      'You get an array of whole numbers, none of them negative, and a number k. Cut the array into exactly k parts.',
      'Each part is a block of neighbours with at least one number. The order never changes, and every number belongs to exactly one part.',
      'Add up the numbers of each part, and look at the largest of these k sums. Different cuts give different largest sums. Return the smallest one that is possible.',
    ],
    input: [['nums', 'number[]', 'the numbers, in a fixed order'], ['k', 'number', 'how many parts to make']],
    output: ['number', 'the smallest possible value of the largest part sum'],
    limits: ['1 ≤ nums.length ≤ 1000', '0 ≤ nums[i] ≤ 10⁶', '1 ≤ k ≤ 50, and k is not larger than nums.length.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1000 && ints(d.nums, 0, 1e6) && ints([d.k], 1, Math.min(50, d.nums.length)),
    notes: [
      'Cut into [7, 2, 5] and [10, 8]. The sums are 14 and 18, so the largest is 18. Every other cut has a part with a sum over 18.',
      'Cut into [1, 2, 3] and [4, 5]. The sums are 6 and 9. The total is 15, but no cut gives 7 and 8. One place later gives 10 and 5, and an earlier cut makes the second part larger than 9.',
      'Three numbers in three parts leave each number alone. The sums are 1, 4 and 4, and the largest is 4.',
    ],
  },
  ask: 'Cut an array of numbers that are not negative into exactly k parts. Each part is a run of neighbours and is not empty. Make the largest part sum as small as possible, and return that sum.',
  signals: ['The words "minimize the largest" or "maximize the smallest".', 'Guessing the answer is hard, but checking one guess takes a single pass.'],
  hints: ['Suppose someone gives you a limit for every part sum. How would you check whether k parts are enough?', 'Fill each part from the left until the next number would break the limit. That uses the fewest parts. A bigger limit never needs more parts.', 'Binary search the limit between the largest number and the total sum. If the greedy cut needs at most k parts, try a smaller limit. Otherwise try a bigger one.'],
  idea: 'A cut that respects a limit also respects every bigger limit, so a bigger limit never needs more parts. That makes the limits a row of "too small" followed by "works", and binary search finds the first that works. Filling each part as full as possible gives the fewest parts for a limit. Ending a part earlier only leaves more numbers for the next one.',
  steps: ['Set lo to the largest number and hi to the total sum. The answer is between them.', 'Take mid as the limit for every part sum.', 'Count parts: add numbers to the current part, and start a new part when the sum would pass the limit.', 'If the count is at most k, mid works: hi = mid.', 'Otherwise mid is too small: lo = mid + 1.', 'When lo meets hi, return it.'],
  key: 'Search the limit for the largest sum, then count how many parts it needs.',
  recap: ['Set the range: from the largest number to the total sum.', 'Try the middle limit: fill a part until the next number would pass the limit, then start a new part.', 'At most k parts: the limit works, so try a smaller one.', 'More than k parts: the limit is too small, so try a bigger one.'],
  cx: 'O(n log S) time, where S is the total sum: each check is one pass, and there are at most about log S checks. O(1) space: only counters.',
  traps: ['Starting lo at 0 or 1. The largest number fits into no part then, but the count does not notice it. For [1, 4, 4] and k = 3 the code would return 1, not 4.', 'Asking for exactly k parts in the check. Fewer parts is fine: a part with two numbers can be cut again, and no sum grows. In example 3 an exact test would return 9, not 4.', 'After starting a new part, setting sum to 0 and losing the current number. The new part starts with it.'],
  follow: 'A dynamic programming answer also exists: best[i][j] for the first i numbers in j parts, in O(n² × k) time. For 1000 numbers and 50 parts that is about 24 million steps. The search over limits needs at most 30 passes over the 1000 numbers.',
  fn: 'splitArray',
  code: [
    'function splitArray(nums, k) {',
    '  let lo = Math.max(...nums), hi = nums.reduce((s, x) => s + x, 0);',
    '  while (lo < hi) {',
    '    const mid = (lo + hi) >> 1;                 // try mid as the limit for every part',
    '    if (partsNeeded(nums, mid) <= k) hi = mid;  // works: try a smaller limit',
    '    else lo = mid + 1;                          // too many parts: the limit must grow',
    '  }',
    '  return lo;',
    '}',
    '',
    'function partsNeeded(nums, limit) {',
    '  let parts = 1, sum = 0;',
    '  for (const x of nums) {',
    '    if (sum + x > limit) { parts++; sum = x; }  // x does not fit: it starts a new part',
    '    else sum += x;',
    '  }',
    '  return parts;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [7, 2, 5, 10, 8], k: 2 }, { nums: [1, 2, 3, 4, 5], k: 2 }, { nums: [1, 4, 4], k: 3 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7); return { nums: R(n, 0, 9), k: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ nums: [7, 2, 5, 10, 8], k: 2 }, 18], [{ nums: [1, 2, 3, 4, 5], k: 2 }, 9], [{ nums: [1, 4, 4], k: 3 }, 4], [{ nums: [5], k: 1 }, 5], [{ nums: [0, 0], k: 2 }, 0], [{ nums: [2, 3, 1, 2, 4, 3], k: 5 }, 4], [{ nums: [1, 2, 3], k: 1 }, 6], [{ nums: [10, 1, 1, 1], k: 2 }, 10]],
  brute: d => bestCut(d.nums, 0, d.k),
  run(d) {
    const a = d.nums, k = d.k, F = [], s = rec(F), tried = [];
    let lo = Math.max(...a), hi = a.reduce((t, x) => t + x, 0);
    // partOf[i] = number of the part that holds index i, for the indexes placed so far.
    const show = (limit, partOf, cur) => {
      const groups = []; partOf.forEach((p, i) => { (groups[p - 1] = groups[p - 1] || []).push(a[i]); });
      return [A('nums', a, { cls: i => (i === cur ? 'on' : partOf[i] === undefined ? '' : partOf[i] % 2 ? 'sel' : 'r2'), ptrs: cur !== undefined ? [{ n: 'x', i: cur, c: 'p1' }] : [] }),
        L(limit === undefined ? 'parts' : `parts with limit ${limit}`, groups.map(g => `[${g.join(', ')}] = ${g.reduce((t, x) => t + x, 0)}`)),
        L('limits tried', tried)];
    };
    const base = () => [['k', k], ['lo', lo], ['hi', hi]];
    s(2, `A limit below the largest number ${lo} can never work. A limit of ${hi}, the total, always works. The answer is between them.`, show(undefined, []), base());
    let first = true;
    while (lo < hi) {
      const mid = (lo + hi) >> 1, partOf = [];
      s(4, `Try mid = ${mid}. Question: can the array be cut into at most ${plural(k, 'part')} with every sum ≤ ${mid}?`, show(mid, []), base().concat([['mid', mid]]));
      let parts = 1, sum = 0;
      a.forEach((x, i) => {
        const fits = sum + x <= mid, was = sum;
        if (fits) sum += x; else { parts++; sum = x; }
        partOf[i] = parts;
        if (first) s(fits ? 15 : 14, fits ? `${was} + ${x} = ${sum} is within ${mid}, so ${x} joins part ${parts}.` : `${was} + ${x} = ${was + x} is over ${mid}. So ${x} starts part ${parts}, and sum = ${x}.`, show(mid, partOf, i), [['limit', mid], ['parts', parts], ['sum', sum]]);
      });
      s(17, first ? `Each part was filled as full as possible, so ${plural(parts, 'part')} is the fewest for limit ${mid}.` : `The same loop with limit ${mid} needs ${plural(parts, 'part')}.`, show(mid, partOf), [['limit', mid], ['parts', parts]]);
      first = false;
      const ok = parts <= k; tried.push(`${mid}: ${plural(parts, 'part')} ${ok ? '✓' : '✗'}`);
      const ask = { q: `Limit ${mid} needs ${plural(parts, 'part')}, and k is ${k}. What moves?`, right: ok ? 'hi = mid: the limit works, try smaller' : 'lo = mid + 1: the limit is too small', wrong: [ok ? 'lo = mid + 1: the limit is too small' : 'hi = mid: the limit works, try smaller', ok ? 'hi = mid − 1' : 'lo = mid'] };
      if (ok) { hi = mid; s(5, `${parts} ≤ ${k}: limit ${mid} works, and every bigger limit works too. Keep ${mid} and look for a smaller one. hi = ${hi}.`, show(mid, partOf), base(), { ask }); }
      else { lo = mid + 1; s(6, `${parts} > ${k}: too many parts. Every smaller limit needs at least as many, so lo = ${lo}.`, show(mid, partOf), base(), { ask }); }
    }
    const fin = []; { let parts = 1, sum = 0; a.forEach((x, i) => { if (sum + x > lo) { parts++; sum = x; } else sum += x; fin[i] = parts; }); }
    s(8, `lo and hi met at ${lo}. That is the smallest limit that works, so the answer is ${lo}.`, show(lo, fin), [['answer', lo]], { end: true });
    F.res = lo; return F;
  },
});

DSA.problem({
  num: 1011,
  full: {
    text: [
      'Packages wait in a row, and one ship carries them over the sea. weights[i] is the weight of package i.',
      'The ship leaves once a day. Each day it takes some packages from the front of the row. The order may not change, and a package cannot be split. The total weight of one day may not be larger than the capacity of the ship, which is the same every day.',
      'Return the smallest capacity with which all packages are shipped within the given number of days. It is fine to finish early.',
    ],
    input: [['weights', 'number[]', 'the weight of each package, in the order of the row'], ['days', 'number', 'the most days you may use']],
    output: ['number', 'the smallest capacity that is enough'],
    limits: ['1 ≤ weights.length ≤ 5 × 10⁴', '1 ≤ weights[i] ≤ 500', '1 ≤ days ≤ weights.length'],
    fits: d => d.weights.length >= 1 && d.weights.length <= 5e4 && ints(d.weights, 1, 500) && ints([d.days], 1, d.weights.length),
    notes: [
      'With capacity 6 the days can be 3 + 2, then 2 + 4, then 1 + 4. With capacity 5 four days are needed: 3 + 2, then 2, then 4 + 1, then 4.',
      'With capacity 15: 1 to 5 together, then 6 + 7, then 8, 9 and 10 alone. That is five days. With capacity 14 it takes six.',
      'The package of weight 3 needs a capacity of at least 3. With 3 the days are 1 + 2, then 3, then 1 + 1, so one day is left over.',
    ],
  },
  ask: 'Packages on a belt must be shipped in the given order. Each day the ship takes some packages from the front, and their total weight must not pass its capacity. Find the smallest capacity that ships everything within the given number of days.',
  signals: ['They ask for the smallest capacity, speed or size that meets a deadline.', 'A bigger capacity never needs more days, so the answers are "no" up to a point and "yes" after it.'],
  hints: ['For one fixed capacity, how many days does the shipping take? That is easy to count.', 'Load each day from the front until the next package does not fit. Count the days. A bigger capacity never takes longer.', 'Binary search the capacity between the heaviest package and the total weight. If the days needed fit, try a smaller capacity. Otherwise try a bigger one.'],
  idea: 'A loading plan for one ship also works for every bigger ship, so more capacity never needs more days. So the capacities are a row of "too small" followed by "enough". Binary search finds the first capacity that is enough. For one capacity, loading as much as fits each day needs the fewest days. The order is fixed, so leaving a package that fits only gives more work to later days.',
  steps: ['Set lo to the heaviest package and hi to the total weight.', 'Take cap in the middle.', 'Count days: add packages to the load, and start a new day when the next package does not fit.', 'If the days needed are within the limit, cap is enough: hi = cap.', 'Otherwise cap is too small: lo = cap + 1.', 'When lo meets hi, return it.'],
  key: 'Search the ship size, not the packages. Too small fails, big enough works.',
  recap: ['Set the range: from the heaviest package to the total weight.', 'Try the middle size: load in order, and start a new day when the next package does not fit.', 'Enough days: keep this size and try smaller ones.', 'Too many days: try only bigger ones. The last size left is the answer.'],
  cx: 'O(n log S) time, where S is the total weight: each check is one pass, and there are at most about log S checks. O(1) space: only counters.',
  traps: ['Starting lo at 1. A capacity below the heaviest package can never ship it, but the count does not notice. For [6, 7] and 2 days, the code would return 6, not 7.', 'Sorting the packages. They must go in the given order. For [1, 8, 3] and 2 days, sorting gives 8, but the answer is 9.', 'Starting the day count at 0. The first ship is already day 1.'],
  follow: 'This is the same problem as 410 Split Array Largest Sum: days are parts and the capacity is the largest part sum. 875 Koko uses the same search with another check, and its speeds start at 1.',
  fn: 'shipWithinDays',
  code: [
    'function shipWithinDays(weights, days) {',
    '  let lo = Math.max(...weights), hi = weights.reduce((s, w) => s + w, 0);',
    '  while (lo < hi) {',
    '    const cap = (lo + hi) >> 1;',
    '    let need = 1, load = 0;                       // days needed with this capacity',
    '    for (const w of weights) {',
    '      if (load + w > cap) { need++; load = 0; }   // does not fit: next day, empty ship',
    '      load += w;',
    '    }',
    '    if (need <= days) hi = cap;                   // enough: try a smaller ship',
    '    else lo = cap + 1;                            // too small',
    '  }',
    '  return lo;',
    '}',
  ],
  call: (f, d) => f(d.weights, d.days),
  presets: [{ weights: [3, 2, 2, 4, 1, 4], days: 3 }, { weights: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days: 5 }, { weights: [1, 2, 3, 1, 1], days: 4 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7); return { weights: R(n, 1, 9), days: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ weights: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days: 5 }, 15], [{ weights: [3, 2, 2, 4, 1, 4], days: 3 }, 6], [{ weights: [1, 2, 3, 1, 1], days: 4 }, 3], [{ weights: [7], days: 1 }, 7], [{ weights: [2, 5], days: 2 }, 5], [{ weights: [4, 4, 4], days: 1 }, 12]],
  brute: d => bestCut(d.weights, 0, d.days),
  run(d) {
    const w = d.weights, days = d.days, F = [], s = rec(F), tried = [];
    let lo = Math.max(...w), hi = w.reduce((t, x) => t + x, 0);
    // dayOf[i] = the day on which package i is shipped, for the packages loaded so far.
    const show = (cap, daysNow, cur) => {
      const dayOf = daysNow.slice();   // a copy: the bars are drawn later, when all days are already known
      const groups = []; dayOf.forEach((p, i) => { (groups[p - 1] = groups[p - 1] || []).push(w[i]); });
      return [B('weights (colour changes with the day)', w, { cls: i => (i === cur ? 'on' : dayOf[i] === undefined ? '' : dayOf[i] % 2 ? 'sel' : 'r2'), ptrs: cur !== undefined ? [{ n: 'w', i: cur, c: 'p1' }] : [] }),
        L(cap === undefined ? 'days' : `days with capacity ${cap}`, groups.map((g, i) => `day ${i + 1}: ${g.join(' + ')} = ${g.reduce((t, x) => t + x, 0)}`)),
        L('capacities tried', tried)];
    };
    const base = () => [['days', days], ['lo', lo], ['hi', hi]];
    s(2, `The ship must hold the heaviest package, ${lo}. With capacity ${hi}, the total, one day is enough. The answer is between them.`, show(undefined, []), base());
    let first = true;
    while (lo < hi) {
      const cap = (lo + hi) >> 1, dayOf = [];
      let need = 1, load = 0;
      s(5, `Try cap = ${cap}, the middle of ${lo} and ${hi}. Start counting: day 1, empty ship.`, show(cap, []), base().concat([['cap', cap], ['need', need], ['load', load]]));
      w.forEach((x, i) => {
        const was = load, full = load + x > cap;
        if (full) { need++; load = 0; }
        load += x; dayOf[i] = need;
        if (first) s(8, full ? `${was} + ${x} = ${was + x} is over ${cap}. The package of weight ${x} waits for day ${need}, so load = ${x}.` : `${was} + ${x} = ${load} fits in ${cap}. The package of weight ${x} goes on day ${need}.`, show(cap, dayOf, i), [['cap', cap], ['need', need], ['load', load]]);
      });
      if (!first) s(8, `The same loading loop with capacity ${cap} ends on day ${need}.`, show(cap, dayOf), [['cap', cap], ['need', need]]);
      first = false;
      const ok = need <= days; tried.push(`${cap}: ${plural(need, 'day')} ${ok ? '✓' : '✗'}`);
      const ask = { q: `Capacity ${cap} needs ${plural(need, 'day')}, and the limit is ${plural(days, 'day')}. What moves?`, right: ok ? 'hi = cap: enough, try a smaller ship' : 'lo = cap + 1: the ship is too small', wrong: [ok ? 'lo = cap + 1: the ship is too small' : 'hi = cap: enough, try a smaller ship', ok ? 'hi = cap − 1' : 'lo = cap'] };
      if (ok) { hi = cap; s(10, `${need} ≤ ${days}: capacity ${cap} is enough, and so is every bigger one. Keep ${cap} and look for a smaller one. hi = ${hi}.`, show(cap, dayOf), base(), { ask }); }
      else { lo = cap + 1; s(11, `${need} > ${days}: capacity ${cap} is too small, and so is every smaller one. lo = ${lo}.`, show(cap, dayOf), base(), { ask }); }
    }
    const fin = []; { let need = 1, load = 0; w.forEach((x, i) => { if (load + x > lo) { need++; load = 0; } load += x; fin[i] = need; }); }
    s(13, `lo and hi met at ${lo}. It is the smallest capacity that ships everything within ${plural(days, 'day')}.`, show(lo, fin), [['answer', lo]], { end: true });
    F.res = lo; return F;
  },
});

DSA.problem({
  num: 153,
  full: {
    text: [
      'Someone took an array of different whole numbers in rising order and may have rotated it. That means: a block from the front was moved to the end, in the same order. For example, [1, 2, 3, 4] can become [3, 4, 1, 2]. It can also be unchanged.',
      'You get only the array after this step. Return its smallest value, not the index of that value. The required time is O(log n).',
    ],
    input: [['nums', 'number[]', 'the array after the rotation; all values are different']],
    output: ['number', 'the smallest value in nums'],
    limits: ['1 ≤ nums.length ≤ 5000', '−5000 ≤ nums[i] ≤ 5000', 'All values are different, and nums is a rising array that may be rotated.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 5000 && ints(d.nums, -5000, 5000) && rotatedRising(d.nums),
    notes: [
      'The rising array was [2, 3, 5, 6, 7, 8, 9], and its smallest value is 2.',
      'The rising array was [1, 2, 3, 4, 5]. The block 1, 2 now stands at the end, and the smallest value is 1.',
      'This array still rises from start to end, so the smallest value is the first one, 11.',
    ],
  },
  ask: 'A sorted array of different values may have been rotated: a block from the front was moved to the back. Return the smallest value in O(log n) time.',
  signals: ['Sorted, then rotated, and O(log n) is required.', 'You are not looking for a given value. You are looking for the place where the values drop.'],
  hints: ['Going from left to right, how often can the values drop? Where does the smallest value stand then?', 'There is at most one drop. The smallest value stands right after it, or first without a drop. Compare the middle with the last value of the range. If the middle is larger, the drop is to its right.', 'If nums[mid] > nums[hi], set lo = mid + 1. Otherwise mid to hi is sorted, so set hi = mid. When lo meets hi, it is on the smallest value.'],
  idea: 'Every value before the drop is larger than every value after it. So if the middle value is larger than the last one, the drop lies between them, and the minimum is right of mid. If not, there is no drop between them. Then mid to hi is sorted, and nothing right of mid can be the minimum. The range always keeps the minimum inside, so the last place left holds it.',
  steps: ['Set lo = 0 and hi = the last index.', 'Take mid and compare nums[mid] with nums[hi].', 'If nums[mid] is larger, the minimum is right of mid: lo = mid + 1.', 'Otherwise the minimum is at mid or left of it: hi = mid.', 'When lo equals hi, return nums[lo].'],
  key: 'Compare the middle with the last value to see on which side the drop is.',
  recap: ['Look at the middle value: compare it with the value at the right end.', 'Middle is larger: the drop is on the right, so the minimum is right of the middle.', 'Middle is smaller: the minimum is the middle or left of it. Keep the middle.', 'One place is left: that is the minimum.'],
  cx: 'O(log n) time, because each comparison halves the range. O(1) space: only three indexes are kept.',
  traps: ['Comparing with nums[lo] instead of nums[hi]. A range that is fully sorted then sends the search to the wrong side.', 'Writing hi = mid − 1. mid itself may hold the minimum.', 'Using lo ≤ hi as the loop test with hi = mid. The loop then never ends.'],
  follow: 'With repeated values (154), nums[mid] can equal nums[hi] and the side is unknown. Then do hi−− and continue; the worst case becomes O(n).',
  fn: 'findMin',
  code: [
    'function findMin(nums) {',
    '  let lo = 0, hi = nums.length - 1;',
    '  while (lo < hi) {',
    '    const mid = (lo + hi) >> 1;',
    '    if (nums[mid] > nums[hi]) lo = mid + 1;   // the drop is to the right of mid',
    '    else hi = mid;                            // mid..hi is sorted: minimum is mid or left',
    '  }',
    '  return nums[lo];',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [8, 9, 2, 3, 5, 6, 7] }, { nums: [3, 4, 5, 1, 2] }, { nums: [11, 13, 15, 17] }],
  gen: () => { const u = [...new Set(R(1 + Math.floor(Math.random() * 9), 0, 20))].sort((p, q) => p - q), r = Math.floor(Math.random() * u.length); return { nums: u.slice(r).concat(u.slice(0, r)) }; },
  tests: [[{ nums: [3, 4, 5, 1, 2] }, 1], [{ nums: [4, 5, 6, 7, 0, 1, 2] }, 0], [{ nums: [11, 13, 15, 17] }, 11], [{ nums: [1] }, 1], [{ nums: [2, 1] }, 1], [{ nums: [5, 1, 2, 3, 4] }, 1], [{ nums: [2, 3, 1] }, 1], [{ nums: [1, 2] }, 1]],
  brute: d => d.nums.slice().sort((p, q) => p - q)[0],
  run(d) {
    const a = d.nums, F = [], s = rec(F); let lo = 0, hi = a.length - 1;
    const colour = (l, h, mid, done) => i => (done && i === l ? 'hit' : i < l || i > h ? 'out' : i === mid ? 'on' : 'sel');   // the bars are drawn later: keep lo and hi of this moment
    const show = (mid, done) => [B('nums (sorted, then rotated)', a, { cls: colour(lo, hi, mid, done), ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(mid !== undefined ? [{ n: 'mid', i: mid, c: 'p3' }] : []) })];
    s(2, a.length === 1 ? 'There is only one value, so the range is already one index wide.' : `The minimum is somewhere from index 0 to ${hi}. The last value of the range, nums[hi], is the guide.`, show(), [['lo', lo], ['hi', hi]]);
    while (lo < hi) {
      const mid = (lo + hi) >> 1, right = a[mid] > a[hi];
      s(4, `mid = ${mid}. Compare nums[mid] = ${a[mid]} with nums[hi] = ${a[hi]}.`, show(mid), [['lo', lo], ['hi', hi], ['mid', mid]]);
      const goR = 'lo = mid + 1: the minimum is right of mid', goL = 'hi = mid: the minimum is at mid or left of it';
      const ask = { q: `nums[mid] = ${a[mid]} and nums[hi] = ${a[hi]}. Which step is correct?`, right: right ? goR : goL, wrong: [right ? goL : goR, right ? 'Return nums[mid]: it is the minimum' : 'Return nums[hi]: it is the minimum'] };
      if (right) { lo = mid + 1; s(5, `${a[mid]} > ${a[hi]}: the values drop somewhere after index ${mid}. The minimum is right of mid, so lo = ${lo}.`, show(mid), [['lo', lo], ['hi', hi]], { ask }); }
      else { const oh = hi; hi = mid; s(6, `${a[mid]} ≤ ${a[oh]}: index ${mid} to ${oh} is sorted, so nothing right of mid is smaller than ${a[mid]}. hi = ${hi}.`, show(mid), [['lo', lo], ['hi', hi]], { ask }); }
    }
    s(8, `lo and hi met at index ${lo}. The minimum is ${a[lo]}.`, show(undefined, true), [['answer', a[lo]]], { end: true });
    F.res = a[lo]; return F;
  },
});

DSA.problem({
  num: 540,
  full: {
    text: [
      'You get an array of whole numbers, sorted from small to large. Every value stands in it exactly twice, except one value that stands in it only once.',
      'Return the value that has no partner. There is always exactly one.',
      'The required time is O(log n), and the extra space must be O(1).',
    ],
    input: [['nums', 'number[]', 'sorted whole numbers; all but one of them come in pairs']],
    output: ['number', 'the value that appears only once'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '0 ≤ nums[i] ≤ 10⁵', 'nums is sorted. One value appears once, and all others appear exactly twice.'],
    fits: d => { const count = new Map(); d.nums.forEach(v => count.set(v, (count.get(v) || 0) + 1)); const c = [...count.values()]; return d.nums.length <= 1e5 && ints(d.nums, 0, 1e5) && d.nums.every((v, i) => !i || d.nums[i - 1] <= v) && c.filter(v => v === 1).length === 1 && c.every(v => v === 1 || v === 2); },
    notes: [
      '1, 3, 4, 7 and 9 each appear twice. Only 6 appears once.',
      '5 and 8 appear twice. The first value, 2, appears once.',
      'The array has a single value, 5, so it has no partner.',
    ],
  },
  ask: 'In a sorted array every value appears exactly twice, except one value that appears once. Find that single value in O(log n) time and O(1) space.',
  signals: ['Sorted input, pairs, and a required O(log n). Any way that reads every value is O(n), too slow.', 'The single value shifts the pattern of everything after it.'],
  hints: ['Before the single value, at which indexes does each pair start: even or odd? And after it?', 'Before the single value, a pair starts at an even index. After it, every pair is shifted by one and starts at an odd index.', 'Binary search with mid made even. If nums[mid] equals nums[mid + 1], the single value is further right: lo = mid + 2. Otherwise hi = mid.'],
  idea: 'Left of the single value, pairs sit at indexes (0, 1), (2, 3) and so on. The single value shifts every later pair by one. So take an even index and its right neighbour. If they are equal, no pair has shifted yet, and the single value is further right. If they differ, the single value is at this index or before it.',
  steps: ['Set lo = 0 and hi = the last index.', 'Take mid. If it is odd, subtract 1 so that it is even.', 'If nums[mid] equals nums[mid + 1], the pairs are still in step: lo = mid + 2.', 'Otherwise the single value is at mid or left of it: hi = mid.', 'When lo equals hi, return nums[lo].'],
  key: 'Before the single value, pairs start at even places. After it, they start at odd places.',
  recap: ['Look at the middle: if its index is odd, step one back to an even one.', 'Compare with the right neighbour: is this still a proper pair?', 'Equal: everything is in order so far, so go right, past this pair.', 'Different: the single value is here or on the left. The last place left is the answer.'],
  cx: 'O(log n) time, because one look at a pair rules out half of the range. O(1) space: only three indexes are kept.',
  traps: ['Not making mid even. Then the same comparison means opposite things for even and odd mid.', 'Writing lo = mid + 1 after a matching pair. The step back to an even mid can then find the same pair again and again, and the loop never ends.', 'Using lo ≤ hi as the loop test. Then nums[mid + 1] can be read outside the array, and the loop never ends.'],
  follow: 'If the input is not sorted, XOR (^) of all values gives the answer in O(n). In XOR, two equal numbers cancel out, so only the single value is left. A short form of our code compares nums[mid] with nums[mid ^ 1]. XOR with 1 turns 4 into 5 and 5 into 4, so this is always the partner index.',
  fn: 'singleNonDuplicate',
  code: [
    'function singleNonDuplicate(nums) {',
    '  let lo = 0, hi = nums.length - 1;',
    '  while (lo < hi) {',
    '    let mid = (lo + hi) >> 1;',
    '    if (mid % 2 === 1) mid--;                        // make mid even: a pair starts here',
    '    if (nums[mid] === nums[mid + 1]) lo = mid + 2;   // pairs still in step: single is right',
    '    else hi = mid;                                   // out of step: single is mid or left',
    '  }',
    '  return nums[lo];',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 1, 3, 3, 4, 4, 6, 7, 7, 9, 9] }, { nums: [2, 5, 5, 8, 8] }, { nums: [5] }],
  gen: () => { const pairs = Math.floor(Math.random() * 5), u = [...new Set(R(12, 1, 30))].sort((p, q) => p - q).slice(0, pairs + 1), one = Math.floor(Math.random() * u.length); return { nums: u.flatMap((v, i) => (i === one ? [v] : [v, v])) }; },
  tests: [[{ nums: [1, 1, 2, 3, 3, 4, 4, 8, 8] }, 2], [{ nums: [3, 3, 7, 7, 10, 11, 11] }, 10], [{ nums: [5] }, 5], [{ nums: [1, 2, 2] }, 1], [{ nums: [1, 1, 2] }, 2], [{ nums: [0, 0, 4, 4, 6] }, 6], [{ nums: [1, 1, 2, 2, 3, 4, 4] }, 3]],
  brute: d => d.nums.find(v => d.nums.filter(x => x === v).length === 1),
  run(d) {
    const a = d.nums, F = [], s = rec(F); let lo = 0, hi = a.length - 1;
    const show = (mid, done) => [A('nums', a, { cls: i => (done && i === lo ? 'hit' : i < lo || i > hi ? 'out' : i === mid ? 'on' : i === mid + 1 ? 'r2' : ''), ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(mid !== undefined ? [{ n: 'mid', i: mid, c: 'p3' }] : []) })];
    s(2, a.length === 1 ? 'There is only one value, so it is the single one.' : `The single value is somewhere from index 0 to ${hi}. Before it, every pair starts at an even index.`, show(), [['lo', lo], ['hi', hi]]);
    while (lo < hi) {
      const raw = (lo + hi) >> 1, mid = raw % 2 === 1 ? raw - 1 : raw, pair = a[mid] === a[mid + 1];
      s(5, raw === mid ? `mid = ${mid}. It is already even, so a pair should start here.` : `The middle is ${raw}, which is odd. Step back to mid = ${mid}, an even index where a pair should start.`, show(mid), [['lo', lo], ['hi', hi], ['mid', mid]]);
      const goR = 'lo = mid + 2: the single value is right of this pair', goL = 'hi = mid: the single value is at mid or left of it';
      const ask = { q: `nums[${mid}] = ${a[mid]} and nums[${mid + 1}] = ${a[mid + 1]}, and index ${mid} is even. Which step is correct?`, right: pair ? goR : goL, wrong: [pair ? goL : goR, pair ? 'hi = mid − 1: the single value is left of mid' : 'lo = mid + 1: the single value is right of mid'] };
      if (pair) { lo = mid + 2; s(6, `nums[${mid}] and nums[${mid + 1}] are both ${a[mid]}. Pairs are still in step up to here, so the single value is further right. lo = ${lo}.`, show(mid), [['lo', lo], ['hi', hi]], { ask }); }
      else { hi = mid; s(7, `${a[mid]} is not ${a[mid + 1]}: the pairs are out of step at index ${mid}. The single value is here or to the left. hi = ${hi}.`, show(mid), [['lo', lo], ['hi', hi]], { ask }); }
    }
    s(9, `lo and hi met at index ${lo}. The single value is ${a[lo]}.`, show(undefined, true), [['answer', a[lo]]], { end: true });
    F.res = a[lo]; return F;
  },
});
})();
