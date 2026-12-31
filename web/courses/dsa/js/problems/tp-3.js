// Two pointers, part 3: a read pointer and a write pointer that move the same way.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/tp-3.js
(() => {
// The array with a write pointer w and a read pointer r. Cells before w are kept (green),
// cells between w and r get the class `mid`, the cell at r is the current one.
const win = (a, w, r, mid) => A('nums', a, { cls: x => (x < w ? 'hit' : x === r ? 'on' : x < r ? mid : ''), ptrs: [{ n: 'w', i: w, c: 'p2' }, { n: 'r', i: r, c: 'p1' }].filter(p => p.i >= 0 && p.i < a.length) });
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list)].filter(x => x !== right).slice(0, 2); return out.length ? out : ['Nothing moves']; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sortedArr = (n, lo, hi) => R(n, lo, hi).sort((x, y) => x - y);

DSA.problem({
  num: 26,
  full: {
    text: [
      'You get an array of whole numbers called nums, sorted from small to large. A value may stand in it several times. Change the array so that each different value is kept only once.',
      ['Work inside nums itself, with O(1) extra space. Do not build a second array.', 'The kept values must stand at the front of nums, still from small to large.', 'Let k be the number of kept values. What stands from index k on does not matter.'],
      'Return k. The examples show k and the first k values of nums.',
    ],
    input: [['nums', 'number[]', 'the values, sorted from small to large; it is changed in place']],
    output: ['number', 'k, the number of different values; the first k places of nums must hold them in order'],
    limits: ['1 ≤ nums.length ≤ 3 × 10⁴', '−100 ≤ nums[i] ≤ 100', 'nums is sorted from small to large.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 3e4 && d.nums.every((v, i, a) => Number.isInteger(v) && Math.abs(v) <= 100 && (!i || a[i - 1] <= v)),
    notes: [
      'The different values are 0, 1, 2 and 3, so k = 4. They stand in the first 4 places. The other 4 places may hold anything.',
      'The 1 stands there twice, and one copy is kept. With the 2, that makes k = 2.',
      'All values are different already, so all three are kept and k = 3.',
    ],
  },
  ask: 'A sorted array has at least one value, and values may repeat. Keep one copy of each value at the front of the same array, in the same order. Return how many values you kept.',
  signals: ['The array is sorted, so equal values sit next to each other.', 'The result must be packed at the front of the same array, with no second array.'],
  hints: ['In a sorted array, where are all the copies of one value? What does that tell you about finding a new value?', 'A value is new exactly when it differs from the value you kept last. You need one place to read from and one place to write to.', 'Let r read every value. Let w be the next free place at the front. When nums[r] differs from nums[w − 1], copy it to nums[w] and move w.'],
  idea: 'The part before w always holds each value seen so far once, in sorted order. Copies are neighbours, so a value is new exactly when it differs from the last kept one. w never passes r, so no unread value is overwritten.',
  steps: ['Keep the first value. Set w = 1.', 'Let r go from index 1 to the end.', 'If nums[r] differs from nums[w − 1], write it at nums[w] and add 1 to w.', 'Otherwise it is a copy, so do nothing.', 'Return w.'],
  key: 'Copies stand together, so a value is new when it differs from the last one kept.',
  recap: ['Keep the first value: the write place starts at index 1.', 'Compare each value with the last kept one: different means new.', 'A new value: write it and move the write place right. A copy is skipped.', 'Return the write place: it is the number of different values.'],
  cx: 'O(n) time: every value is read once. O(1) extra space: kept values go into places that are already read.',
  traps: ['Comparing nums[r] with nums[w]. That place is free and holds an old value, not a kept one. [4, 5, 6] then gives [4, 6].', 'Returning w − 1, the index of the last kept value. The count is one more, so return w.', 'Using this code where the array may be empty. It starts with w = 1 and returns 1, so return 0 first. Here the array has at least one value.'],
  follow: 'Next they ask to allow each value twice (80). Only the comparison changes: look two places back in the kept part.',
  fn: 'removeDuplicates',
  code: [
    'function removeDuplicates(nums) {',
    '  let w = 1;                            // next place to write; nums[0] is kept',
    '  for (let r = 1; r < nums.length; r++) {',
    '    if (nums[r] !== nums[w - 1]) {      // differs from the value kept last',
    '      nums[w] = nums[r];',
    '      w++;',
    '    }',
    '  }',
    '  return w;',
    '}',
  ],
  call: (f, d) => { const a = d.nums.slice(), k = f(a); return a.slice(0, k); },
  presets: [{ nums: [0, 0, 1, 1, 1, 2, 2, 3] }, { nums: [1, 1, 2] }, { nums: [4, 5, 6] }],
  gen: () => ({ nums: sortedArr(1 + Math.floor(Math.random() * 8), 0, 4) }),
  tests: [[{ nums: [1, 1, 2] }, [1, 2]], [{ nums: [0, 0, 1, 1, 1, 2, 2, 3, 3, 4] }, [0, 1, 2, 3, 4]], [{ nums: [7] }, [7]], [{ nums: [2, 2, 2] }, [2]], [{ nums: [-3, -1, -1, 0] }, [-3, -1, 0]]],
  brute: d => [...new Set(d.nums)],
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let w = 1;
    s(2, `The first value, ${a[0]}, is always kept. w = 1 is the next place to write.`, [win(a, w, 0, 'out')], [['w', w]]);
    for (let r = 1; r < n; r++) {
      const isNew = a[r] !== a[w - 1];
      const ask = r <= 5 ? { ask: { q: `nums[${r}] is ${a[r]}. The value kept last is ${a[w - 1]}. What happens?`, right: isNew ? 'It is new: copy it to index w' : 'It is a copy: skip it', wrong: [isNew ? 'It is a copy: skip it' : 'It is new: copy it to index w'] } } : {};
      if (isNew) {
        s(4, `nums[${r}] = ${a[r]} differs from nums[${w - 1}] = ${a[w - 1]}, the value kept last. So ${a[r]} is a new value.`, [win(a, w, r, 'out')], [['r', r], ['w', w]], ask);
        a[w] = a[r]; w++;
        s(6, `Wrote ${a[w - 1]} at index ${w - 1}${w - 1 === r ? ', the place it was already in' : ''}. w moves to ${w}.`, [win(a, w, r, 'out')], [['r', r], ['w', w]]);
      } else s(4, `nums[${r}] = ${a[r]} equals nums[${w - 1}] = ${a[w - 1]}, the value kept last. It is a copy, so skip it.`, [win(a, w, r, 'out')], [['r', r], ['w', w]], ask);
    }
    s(9, `Return w = ${w}. The first ${w === 1 ? 'place holds' : w + ' places hold'} each value once: [${a.slice(0, w).join(', ')}].`, [win(a, w, n, 'out'), L('kept', a.slice(0, w))], [['w', w]], { end: true });
    F.res = a.slice(0, w); return F;
  },
});

DSA.problem({
  num: 27,
  same: DSA.same.unordered,
  full: {
    text: [
      'You get an array of whole numbers called nums and a number val. Remove every copy of val from the array.',
      ['Work inside nums itself, with O(1) extra space. Do not build a second array.', 'The values that are not equal to val must stand at the front of nums.', 'Let k be the number of these values. What stands from index k on does not matter.', 'The kept values may stand in any order. The examples show them in their old order.'],
      'Return k. If every value is equal to val, or if the array is empty, k is 0.',
    ],
    input: [['nums', 'number[]', 'the values, in any order; it is changed in place'], ['val', 'number', 'the value to remove']],
    output: ['number', 'k, the number of values that are not val; the first k places of nums must hold them'],
    limits: ['0 ≤ nums.length ≤ 100', '0 ≤ nums[i] ≤ 50', '0 ≤ val ≤ 100'],
    fits: d => d.nums.length <= 100 && d.val >= 0 && d.val <= 100 && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= 50),
    notes: [
      'Three copies of 2 are removed. The values 0, 1, 3, 0 and 4 stay, so k = 5.',
      'Both 3s are removed. The two 2s stay, so k = 2.',
      'Every value is a 5 and must go. Nothing is kept, so k = 0.',
    ],
  },
  ask: 'Remove every copy of the value val from an array, inside the same array. Pack the values that stay at the front and return how many there are.',
  signals: ['Some values must be dropped and the rest packed at the front of the same array.', 'What lies after the kept part does not matter.'],
  hints: ['If you were allowed a second array, you would copy over every value that stays. Where could those copies go in the same array?', 'The kept values can go to the front. You never write more values than you have read, so nothing unread is lost.', 'Let r read every value and let w start at 0. When nums[r] is not val, copy it to nums[w] and move w. Return w.'],
  idea: 'The part before w holds exactly the values read so far that are not val, in their order. Each step either adds one value to that part or skips a copy of val. w is never ahead of r, so every write lands on a place already read.',
  steps: ['Set w = 0.', 'Let r go over every index.', 'If nums[r] is not val, write it at nums[w] and add 1 to w.', 'If it is val, do nothing.', 'Return w.'],
  key: 'One pointer reads everything. The other marks where the next good value goes.',
  recap: ['Read every value: from left to right.', 'A good value: write it at the write place and move that place right.', 'The value to remove: skip it.', 'Return the write place: it is also the number of values kept.'],
  cx: 'O(n) time: every value is read once and written at most once. O(1) extra space: the front of the same array holds the result.',
  traps: ['Deleting with splice inside the loop. The next value slides to index r, and the loop goes on to r + 1. With val = 2, [2, 2, 1] becomes [2, 1].', 'Moving w for every value, also for val. Then w is always equal to r, nothing is removed, and the answer is the old length.'],
  follow: 'If val is rare, they may ask for fewer writes. Copy the last value over each val and count the array one shorter. Then check the same index again, because the copied value may be val too. The order changes, and that is allowed here.',
  fn: 'removeElement',
  code: [
    'function removeElement(nums, val) {',
    '  let w = 0;                            // next place to write',
    '  for (let r = 0; r < nums.length; r++) {',
    '    if (nums[r] !== val) {              // this value stays',
    '      nums[w] = nums[r];',
    '      w++;',
    '    }',
    '  }',
    '  return w;',
    '}',
  ],
  call: (f, d) => { const a = d.nums.slice(), k = f(a, d.val); return a.slice(0, k); },
  presets: [{ nums: [0, 1, 2, 2, 3, 0, 4, 2], val: 2 }, { nums: [3, 2, 2, 3], val: 3 }, { nums: [5, 5], val: 5 }],
  gen: () => ({ nums: R(Math.floor(Math.random() * 9), 0, 3), val: Math.floor(Math.random() * 4) }),
  tests: [[{ nums: [3, 2, 2, 3], val: 3 }, [2, 2]], [{ nums: [0, 1, 2, 2, 3, 0, 4, 2], val: 2 }, [0, 1, 3, 0, 4]], [{ nums: [], val: 1 }, []], [{ nums: [1], val: 1 }, []], [{ nums: [4, 5], val: 9 }, [4, 5]]],
  brute: d => d.nums.filter(x => x !== d.val),
  run(d) {
    const a = d.nums.slice(), n = a.length, val = d.val, F = [], s = rec(F); let w = 0;
    s(2, `w = 0 is the next place to write. Every value that is not ${val} will be copied to the front.`, [win(a, w, -1, 'out')], [['val', val], ['w', w]]);
    for (let r = 0; r < n; r++) {
      const stay = a[r] !== val;
      const ask = r <= 5 ? { ask: { q: `nums[${r}] is ${a[r]} and val is ${val}. What happens?`, right: stay ? 'Copy it to index w, then move w' : 'Skip it, w stays', wrong: [stay ? 'Skip it, w stays' : 'Copy it to index w, then move w'] } } : {};
      if (stay) {
        s(4, `nums[${r}] = ${a[r]} is not ${val}, so it stays.`, [win(a, w, r, 'out')], [['val', val], ['r', r], ['w', w]], ask);
        a[w] = a[r]; w++;
        s(6, `Wrote ${a[w - 1]} at index ${w - 1}${w - 1 === r ? ', the place it was already in' : ''}. w moves to ${w}.`, [win(a, w, r, 'out')], [['val', val], ['r', r], ['w', w]]);
      } else s(4, `nums[${r}] = ${a[r]} is val. Skip it. w stays at ${w}, so the next value that stays is written there.`, [win(a, w, r, 'out')], [['val', val], ['r', r], ['w', w]], ask);
    }
    s(9, w ? `Return w = ${w}. The first ${w === 1 ? 'place holds the one value that stays' : w + ' places hold the values that stay'}: [${a.slice(0, w).join(', ')}].` : `Return w = 0. No value other than ${val} was found.`, [win(a, w, n, 'out'), L('kept', a.slice(0, w))], [['w', w]], { end: true });
    F.res = a.slice(0, w); return F;
  },
});

DSA.problem({
  num: 75,
  full: {
    text: [
      'You get an array called nums. Every value is 0, 1 or 2, and each number stands for a colour: 0 is red, 1 is white and 2 is blue.',
      'Put the values in order: first all the 0s, then all the 1s, then all the 2s.',
      ['Change nums itself. Do not build a second array.', 'Do not call a ready-made sort function.', 'A colour may be missing from the array.', 'Aim for a single pass over the array and O(1) extra space.'],
    ],
    input: [['nums', 'number[]', 'the colours, in any order; it is changed in place']],
    output: ['number[]', 'the same array, now with all 0s first, then the 1s, then the 2s'],
    limits: ['1 ≤ nums.length ≤ 300', 'Every value is 0, 1 or 2.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 300 && d.nums.every(v => v === 0 || v === 1 || v === 2),
    notes: [
      'There are three 0s, two 1s and two 2s. In colour order that is 0, 0, 0, 1, 1, 2, 2.',
      'Each colour stands there twice, so the result has two of each: 0, 0, 1, 1, 2, 2.',
      'Only the colour 1 is present. The array is in order already and stays the same.',
    ],
  },
  ask: 'An array holds only the values 0, 1 and 2. Sort it inside the same array, in one pass, without calling a sort function.',
  signals: ['Only three different values exist, so the sorted array is three blocks.', 'They ask for one pass and no extra space.'],
  hints: ['The sorted array is a block of 0s, then 1s, then 2s. Where does a 0 belong, and where does a 2 belong?', 'Keep a border for the end of the 0 block and a border for the start of the 2 block. A third pointer reads the unknown values between them.', 'Read nums[mid]. A 0 is swapped to low, and both low and mid move. A 1 only moves mid. A 2 is swapped to high and high moves left, but mid stays.'],
  idea: 'Four zones are kept true all the time: 0s before low, 1s from low to mid − 1, unknown values from mid to high, 2s after high. A 0 swaps with the first 1, or with itself when there are no 1s yet, so the 1s stay together. A 2 goes to the end of the unknown zone, and an unknown value comes back. Each step makes the unknown zone one smaller. When it is empty, the array is sorted.',
  steps: ['Set low = 0, mid = 0 and high = the last index.', 'While mid ≤ high, look at nums[mid].', 'If it is 0: swap it with nums[low], then move low and mid right.', 'If it is 1: move mid right.', 'If it is 2: swap it with nums[high] and move high left. Do not move mid.'],
  key: 'Three zones: 0s in front, 2s at the back, 1s stay in the middle.',
  recap: ['Use three pointers: end of the 0s, current value, start of the 2s.', 'Value 0: swap it to the front and move both the front and the current pointer.', 'Value 1: it is already right, so move on.', 'Value 2: swap it to the back. Stay here, because the value that came in is not checked yet.'],
  cx: 'O(n) time: every step settles one value, so one pass is enough. O(1) extra space: only three pointers.',
  traps: ['Moving mid after a swap with high. The value that came from the right has not been checked yet.', 'Looping while mid < high. The value at high is still unknown, so the test must be mid ≤ high.', 'Moving only low after a swap with low, to look at mid again. When both stand on the same 0, low runs past mid and the zones break: [0, 1] goes wrong.'],
  follow: 'The easier answer counts the 0s, 1s and 2s and writes them back in two passes. Say it first, then give this one-pass version, known as the Dutch national flag.',
  fn: 'sortColors',
  code: [
    'function sortColors(nums) {',
    '  let low = 0, mid = 0, high = nums.length - 1;',
    '  while (mid <= high) {                 // mid..high is still unknown',
    '    if (nums[mid] === 0) {',
    '      [nums[low], nums[mid]] = [nums[mid], nums[low]];',
    '      low++; mid++;',
    '    } else if (nums[mid] === 1) {',
    '      mid++;',
    '    } else {',
    '      [nums[mid], nums[high]] = [nums[high], nums[mid]];',
    '      high--;                           // mid stays: the new value is unchecked',
    '    }',
    '  }',
    '  return nums;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 2, 0, 0, 2, 1, 0] }, { nums: [2, 0, 2, 1, 1, 0] }, { nums: [1, 1, 1] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 8), 0, 2) }),
  tests: [[{ nums: [2, 0, 2, 1, 1, 0] }, [0, 0, 1, 1, 2, 2]], [{ nums: [2, 0, 1] }, [0, 1, 2]], [{ nums: [0] }, [0]], [{ nums: [2, 2, 1] }, [1, 2, 2]], [{ nums: [1, 0] }, [0, 1]], [{ nums: [1, 1] }, [1, 1]], [{ nums: [2, 1, 2, 0] }, [0, 1, 2, 2]]],
  brute: d => { const c = [0, 0, 0]; d.nums.forEach(x => c[x]++); return [].concat(Array(c[0]).fill(0), Array(c[1]).fill(1), Array(c[2]).fill(2)); },
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let low = 0, mid = 0, high = n - 1;
    const show = () => [A('nums', a, { cls: x => (x < low ? 'hit' : x > high ? 'r2' : x < mid ? 'sel' : x === mid ? 'on' : ''), ptrs: [{ n: 'low', i: low, c: 'p2' }, { n: 'mid', i: mid, c: 'p1' }, { n: 'high', i: high, c: 'p3' }].filter(p => p.i >= 0 && p.i < n) }), L('zones', [`0s: ${low}`, `1s: ${mid - low}`, `unknown: ${high - mid + 1}`, `2s: ${n - 1 - high}`])];
    const vars = () => [['low', low], ['mid', mid], ['high', high]];
    const opts = ['Swap with low, then move low and mid', 'Only move mid', 'Swap with high, then move high only'];
    s(2, `Every value is unknown at the start. 0s will go before low, 2s after high. mid reads the unknown values.`, show(), vars());
    let step = 0;
    while (mid <= high) {
      const v = a[mid], ask = step++ < 6 ? { ask: { q: `nums[mid] = nums[${mid}] is ${v}. What happens?`, right: opts[v], wrong: opts.filter((_, k) => k !== v) } } : {};
      if (v === 0) {
        const other = a[low], at = mid, to = low;
        [a[low], a[mid]] = [a[mid], a[low]]; low++; mid++;
        s(6, at === to ? `nums[${at}] is 0 and already sits at low. It joins the 0 block. low and mid both move right.` : `nums[${at}] is 0. Swap it with the ${other} at low = ${to}. That ${other} was checked before, so low and mid both move right.`, show(), vars(), ask);
      } else if (v === 1) {
        mid++;
        s(8, `nums[${mid - 1}] is 1. It is already in the middle zone, so only mid moves right.`, show(), vars(), ask);
      } else {
        const other = a[high], at = high;
        [a[mid], a[high]] = [a[high], a[mid]]; high--;
        s(11, mid === at ? `nums[${mid}] is 2 and already sits at high. It joins the 2 block and high moves left.` : `nums[${mid}] is 2. Swap it with the ${other} at high = ${at}, then high moves left. mid stays: that ${other} is not checked yet.`, show(), vars(), ask);
      }
    }
    s(14, `mid passed high, so no unknown value is left. Sorted: [${a.join(', ')}].`, show(), vars(), { end: true });
    F.res = a; return F;
  },
});

DSA.problem({
  num: 80,
  full: {
    text: [
      'You get an array of whole numbers called nums, sorted from small to large. A value may stand in it many times. Change the array so that each value is kept at most twice.',
      ['A value that stands there once or twice keeps all its copies. A value with more copies keeps exactly two.', 'Work inside nums itself, with O(1) extra space. Do not build a second array.', 'The kept values must stand at the front of nums, still from small to large.', 'Let k be the number of kept values. What stands from index k on does not matter.'],
      'Return k. The examples show k and the first k values of nums.',
    ],
    input: [['nums', 'number[]', 'the values, sorted from small to large; it is changed in place']],
    output: ['number', 'k, the number of kept values; the first k places of nums must hold them in order'],
    limits: ['1 ≤ nums.length ≤ 3 × 10⁴', '−10⁴ ≤ nums[i] ≤ 10⁴', 'nums is sorted from small to large.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 3e4 && d.nums.every((v, i, a) => Number.isInteger(v) && Math.abs(v) <= 1e4 && (!i || a[i - 1] <= v)),
    notes: [
      'The 1 has three copies, so one of them goes. Both 2s and the 3 stay. That makes k = 5.',
      'The 1 has four copies, so two of them go. The two 0s, the 2 and the two 3s all stay. That makes k = 7.',
      'The 5 has four copies and only two may stay, so k = 2.',
    ],
  },
  ask: 'A sorted array has repeated values. Keep at most two copies of each value at the front of the same array, in the same order. Return how many values you kept.',
  signals: ['Sorted input, a limit on copies of each value, and the result in the same array.', 'It is the "remove duplicates" problem with the limit raised from one to two.'],
  hints: ['With a limit of one copy, you compare with the value kept last. Which kept value should you look at when two copies are allowed?', 'The kept part is sorted. If the value two places before the write place equals the new value, two copies are already kept.', 'Let r read every value and let w start at 0. Keep nums[r] when w < 2 or when nums[r] differs from nums[w − 2]. Copy it to nums[w] and move w.'],
  idea: 'The kept part is sorted, so equal values in it are neighbours. If nums[w − 2] equals the new value, then nums[w − 1] equals it too, and a third copy must be dropped. If it differs, at most one copy is kept so far. w never passes r, so no unread value is overwritten.',
  steps: ['Set w = 0.', 'Let r go over every index.', 'If w < 2, or nums[r] differs from nums[w − 2], write nums[r] at nums[w] and add 1 to w.', 'Otherwise two copies are already kept, so skip it.', 'Return w.'],
  key: 'Compare with the value two places back in the kept part. If it is equal, two copies are already there.',
  recap: ['Keep the first two values: they are always allowed.', 'Look two places back in the kept part: equal means this would be a third copy, so skip it.', 'Different: write the value and move the write place right.', 'Return the write place: it is the new length.'],
  cx: 'O(n) time: every value is read once and compared with one kept value. O(1) extra space: no counters and no second array.',
  traps: ['Comparing with nums[r − 2] instead of nums[w − 2]. Places behind r may already be overwritten, so the test reads the wrong value.', 'Comparing with nums[w − 1], as in problem 26. [1, 1, 2, 2] then keeps 1, 1, 2, and the second 2 is lost.'],
  follow: 'For "at most k copies", replace 2 with k: keep nums[r] when w < k or when it differs from nums[w − k].',
  fn: 'removeDuplicates',
  code: [
    'function removeDuplicates(nums) {',
    '  let w = 0;                            // next place to write',
    '  for (let r = 0; r < nums.length; r++) {',
    '    if (w < 2 || nums[r] !== nums[w - 2]) {   // fewer than two copies kept',
    '      nums[w] = nums[r];',
    '      w++;',
    '    }',
    '  }',
    '  return w;',
    '}',
  ],
  call: (f, d) => { const a = d.nums.slice(), k = f(a); return a.slice(0, k); },
  presets: [{ nums: [1, 1, 1, 2, 2, 3] }, { nums: [0, 0, 1, 1, 1, 1, 2, 3, 3] }, { nums: [5, 5, 5, 5] }],
  gen: () => ({ nums: sortedArr(1 + Math.floor(Math.random() * 9), 0, 3) }),
  tests: [[{ nums: [1, 1, 1, 2, 2, 3] }, [1, 1, 2, 2, 3]], [{ nums: [0, 0, 1, 1, 1, 1, 2, 3, 3] }, [0, 0, 1, 1, 2, 3, 3]], [{ nums: [4] }, [4]], [{ nums: [2, 2] }, [2, 2]], [{ nums: [6, 6, 6, 6] }, [6, 6]], [{ nums: [-2, -2, -2, 0, 0, 0, 0] }, [-2, -2, 0, 0]], [{ nums: [1, 2, 3] }, [1, 2, 3]]],
  // Independent: count the copies of each value, then write each value at most twice.
  brute: d => { const cnt = new Map(); d.nums.forEach(x => cnt.set(x, (cnt.get(x) || 0) + 1)); const out = []; [...cnt.keys()].sort((x, y) => x - y).forEach(x => { for (let k = 0; k < Math.min(2, cnt.get(x)); k++) out.push(x); }); return out; },
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let w = 0;
    s(2, 'w = 0 is the next place to write. The part before w will hold at most two copies of each value.', [win(a, w, -1, 'out')], [['w', w]]);
    for (let r = 0; r < n; r++) {
      const keep = w < 2 || a[r] !== a[w - 2];
      const ask = r >= 2 && r <= 7 ? { ask: { q: `nums[${r}] is ${a[r]}. ${w < 2 ? 'Fewer than two values are kept' : 'Two places before w is the value ' + a[w - 2]}. What happens?`, right: keep ? 'Keep it: copy to index w' : 'Skip it: two copies are kept', wrong: [keep ? 'Skip it: two copies are kept' : 'Keep it: copy to index w'] } } : {};
      if (keep) {
        s(4, w < 2 ? `w is ${w}, so fewer than two values are kept. nums[${r}] = ${a[r]} cannot be a third copy. Keep it.` : `nums[${r}] = ${a[r]} differs from nums[w − 2] = nums[${w - 2}] = ${a[w - 2]}. At most one ${a[r]} is kept, so keep this one.`, [win(a, w, r, 'out')], [['r', r], ['w', w]], ask);
        a[w] = a[r]; w++;
        s(6, `Wrote ${a[w - 1]} at index ${w - 1}${w - 1 === r ? ', the place it was already in' : ''}. w moves to ${w}.`, [win(a, w, r, 'out')], [['r', r], ['w', w]]);
      } else s(4, `nums[${r}] = ${a[r]} equals nums[w − 2] = nums[${w - 2}] = ${a[w - 2]}. Two copies of ${a[r]} are already kept, so skip it.`, [win(a, w, r, 'out')], [['r', r], ['w', w]], ask);
    }
    s(9, `Return w = ${w}. The first ${w === 1 ? 'place holds' : w + ' places hold'} [${a.slice(0, w).join(', ')}].`, [win(a, w, n, 'out'), L('kept', a.slice(0, w))], [['w', w]], { end: true });
    F.res = a.slice(0, w); return F;
  },
});

DSA.problem({
  num: 283,
  full: {
    text: [
      'You get an array of whole numbers called nums. Move every 0 to the end of the array.',
      ['All the other values keep their order. If a stands before b at the start, it stands before b at the end.', 'Change nums itself. Do not make a copy of the array.', 'The length stays the same: no value is added or lost.', 'Negative values count like all other values. Only 0 moves to the end.'],
      'If there is no 0, or if there are only 0s, the array stays as it is.',
    ],
    input: [['nums', 'number[]', 'the values, in any order; it is changed in place']],
    output: ['number[]', 'the same array, with all 0s at the end'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '−2³¹ ≤ nums[i] ≤ 2³¹ − 1'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e4 && d.nums.every(v => Number.isInteger(v) && v >= -(2 ** 31) && v < 2 ** 31),
    notes: [
      'The values 1, 3 and 12 keep their order and stand first. The two 0s follow.',
      'The values 4, 2 and 5 keep their order. The 2 stays before the 5, and the three 0s go to the end.',
      'There is no 0, so nothing changes.',
    ],
  },
  ask: 'Move every 0 of an array to the end. The other values keep their order. Change the array itself; do not make a copy.',
  signals: ['One kind of value goes to the end while the rest keep their order.', 'It must happen in place, so the kept values are packed at the front.'],
  hints: ['Forget the zeroes for a moment. Where should the first value that is not zero end up? And the second one?', 'The values that are not zero go to places 0, 1, 2 and so on, in the order you meet them. Keep a pointer on the next such place.', 'Let r read every value and let w start at 0. When nums[r] is not zero, swap nums[w] with nums[r] and move w. The swap carries a zero to the right.'],
  idea: 'Before w are the non-zero values read so far, in their order. From w to just before r there are only zeroes. Swapping a new non-zero value with nums[w] adds it to the front part and moves one zero to the right end of the zero block. If there is no zero yet, w equals r and the swap changes nothing.',
  steps: ['Set w = 0.', 'Let r go over every index.', 'If nums[r] is not 0, swap nums[w] and nums[r], then add 1 to w.', 'If it is 0, do nothing.', 'When r reaches the end, all zeroes are behind the other values.'],
  key: 'Swap every non-zero value to the front. The zeroes move back on their own.',
  recap: ['Mark the write place: it starts at the first index.', 'Read every value: skip the zeroes.', 'Found a non-zero value: swap it with the write place, then move that place right.'],
  cx: 'O(n) time: every value is read once, with at most one swap for it. O(1) extra space: the swaps stay inside the array.',
  traps: ['Swapping each zero with the last value. The zeroes reach the end, but the order of the other values is lost.', 'Copying instead of swapping and forgetting the second loop that fills the tail with zeroes.', 'Cutting out each zero with splice and pushing it at the end, inside this loop. The next value slides to index r and is jumped over: [0, 0, 1] becomes [0, 1, 0].'],
  follow: 'They may ask for fewer writes. Swap only when w and r differ, so a value that is already in its place is not written again. Copying forward and filling the tail with zeroes is not always better: [0, 0, 0, 1] needs 4 writes, and the swap needs 2.',
  fn: 'moveZeroes',
  code: [
    'function moveZeroes(nums) {',
    '  let w = 0;                            // where the next non-zero value goes',
    '  for (let r = 0; r < nums.length; r++) {',
    '    if (nums[r] !== 0) {',
    '      [nums[w], nums[r]] = [nums[r], nums[w]];   // a zero moves right',
    '      w++;',
    '    }',
    '  }',
    '  return nums;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [0, 1, 0, 3, 12] }, { nums: [4, 0, 0, 2, 5, 0] }, { nums: [1, 2] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 8), 0, 9).map(x => (x < 4 ? 0 : x - 3)) }),
  tests: [[{ nums: [0, 1, 0, 3, 12] }, [1, 3, 12, 0, 0]], [{ nums: [0] }, [0]], [{ nums: [1] }, [1]], [{ nums: [0, 0, 1] }, [1, 0, 0]], [{ nums: [2, 1] }, [2, 1]], [{ nums: [-1, 0, 0, 3] }, [-1, 3, 0, 0]]],
  brute: d => d.nums.filter(x => x !== 0).concat(d.nums.filter(x => x === 0)),
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let w = 0;
    s(2, 'w = 0 is where the next non-zero value goes. Between w and r there will be only zeroes.', [win(a, w, -1, 'r2')], [['w', w]]);
    for (let r = 0; r < n; r++) {
      const right = a[r] === 0 ? 'Nothing: w stays where it is' : w === r ? 'It stays in place, w moves' : `Swap it with the 0 at index ${w}`;
      const ask = r <= 5 ? { ask: { q: `nums[${r}] is ${a[r]} and w is ${w}. What happens?`, right, wrong: others(right, ['Nothing: w stays where it is', a[r] === 0 || w === r ? 'Swap it with the last value' : 'It stays in place, w moves']) } } : {};
      if (a[r] !== 0) {
        s(4, `nums[${r}] = ${a[r]} is not 0. It belongs at index w = ${w}.`, [win(a, w, r, 'r2')], [['r', r], ['w', w]], ask);
        const v = a[r]; [a[w], a[r]] = [a[r], a[w]]; w++;
        s(6, w - 1 === r ? `w and r are the same place, so the swap changes nothing. w moves to ${w}.` : `Swapped: ${v} is now at index ${w - 1} and a 0 is at index ${r}. w moves to ${w}.`, [win(a, w, r, 'r2')], [['r', r], ['w', w]]);
      } else s(4, `nums[${r}] is 0. Do nothing. w stays at ${w}, on the first zero of the block.`, [win(a, w, r, 'r2')], [['r', r], ['w', w]], ask);
    }
    s(9, `Done: [${a.join(', ')}]. ${w === 0 ? 'Every value is 0, so nothing moved' : (w === 1 ? 'The one non-zero value is at the front' : 'The ' + w + ' non-zero values kept their order') + ', and ' + (n - w === 1 ? 'the zero is at the end' : n - w ? 'the ' + (n - w) + ' zeroes are at the end' : 'there were no zeroes')}.`, [win(a, w, n, 'r2')], [['w', w]], { end: true });
    F.res = a; return F;
  },
});

DSA.problem({
  num: 287,
  full: {
    text: [
      'You get an array of whole numbers called nums. It has n + 1 values, and every value lies between 1 and n. There are more places than different numbers, so some number must repeat.',
      ['Exactly one number appears more than once. It may stand there two times or more often.', 'Every other number from 1 to n appears once or not at all.', 'Do not change the array, not even for a short time.', 'Use only O(1) extra space.'],
      'Return the repeated number itself, not its position. Aim for less than O(n²) time.',
    ],
    input: [['nums', 'number[]', 'n + 1 values between 1 and n; read it, but do not change it']],
    output: ['number', 'the number that appears more than once'],
    limits: ['1 ≤ n ≤ 10⁵', 'nums.length = n + 1', '1 ≤ nums[i] ≤ n', 'Exactly one number appears two or more times.'],
    fits: d => { const n = d.nums.length - 1; return n >= 1 && n <= 1e5 && d.nums.every(v => Number.isInteger(v) && v >= 1 && v <= n) && new Set(d.nums.filter((v, i) => d.nums.indexOf(v) !== i)).size === 1; },
    notes: [
      'Here n is 5. The 4 stands there twice. 1, 2, 3 and 5 stand there once.',
      'Here n is 5. The 2 stands there three times. 1, 4 and 5 appear once, and 3 does not appear at all.',
      'Here n is 5. The 1 stands there twice. 2, 3, 4 and 5 appear once.',
    ],
  },
  ask: 'An array of n + 1 numbers holds only values from 1 to n, so one value appears more than once. Find that value without changing the array and without extra memory.',
  signals: ['n + 1 values in the range 1 to n: every value is also a valid index.', 'The array may not be changed and no extra space is allowed, so sorting, marking and sets are out.'],
  hints: ['Every value is a valid index. What do you get if you read each value as "go to this index next"?', 'Starting at index 0 you walk a chain of indexes that must run into a loop. Two different indexes hold the repeated value, so two links enter one place.', 'That place is where the loop begins. To find it, move a slow and a fast pointer until they meet. Then put one pointer back at index 0 and move both one step at a time.'],
  idea: 'Read nums[i] as a link from index i to index nums[i]. No value is 0, so index 0 lies outside every loop and the walk from it must enter one. The entrance has two links coming in, so its index is the repeated value. When slow and fast meet, fast has made twice as many steps. The extra steps, as many as slow made, are full rounds of the loop. So put slow back at index 0: fast is full rounds ahead of it. With single steps this stays true, so when slow reaches the entrance, fast stands there too (Floyd’s method).',
  steps: ['Start at index 0: slow takes one step, fast takes two.', 'Move slow one step and fast two steps until they stand on the same index.', 'Put slow back on index 0.', 'Move both one step at a time until they meet again.', 'That index is the repeated value.'],
  key: 'Read each value as an arrow to an index. The repeated number is where the loop begins.',
  recap: ['Follow the arrows at two speeds: slow takes one step, fast takes two.', 'Wait until they meet: they are now somewhere inside the loop.', 'Put slow back at the start: now both take one step at a time.', 'They meet at the entrance of the loop: that index is the repeated number.'],
  cx: 'O(n) time: in each phase slow makes at most n + 1 steps. O(1) extra space: two pointers, and the array is not changed.',
  traps: ['Starting both pointers equal and testing slow !== fast first: the loop never runs. Take the first steps before the test.', 'Stopping at the first meeting. That index is only somewhere inside the loop, not always the answer.', 'Moving fast two steps in the second phase as well. The distance of full rounds is then lost, and [3, 5, 1, 4, 2, 4] gives 1 in place of 4.'],
  follow: 'A second answer is binary search on the value: count how many numbers are ≤ mid. If the count is above mid, the repeated value is ≤ mid. It needs O(n log n) time and also O(1) space.',
  fn: 'findDuplicate',
  code: [
    'function findDuplicate(nums) {',
    '  let slow = nums[0], fast = nums[nums[0]];   // one step and two steps from index 0',
    '  while (slow !== fast) {                     // phase 1: meet inside the loop',
    '    slow = nums[slow];',
    '    fast = nums[nums[fast]];',
    '  }',
    '  slow = 0;                                   // phase 2: one pointer restarts',
    '  while (slow !== fast) {',
    '    slow = nums[slow];',
    '    fast = nums[fast];',
    '  }',
    '  return slow;                                // the entrance of the loop',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [3, 5, 1, 4, 2, 4] }, { nums: [2, 4, 5, 2, 1, 2] }, { nums: [2, 5, 1, 1, 4, 3] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 6), dup = 1 + Math.floor(Math.random() * n), copies = 2 + Math.floor(Math.random() * Math.min(2, n)); const rest = shuffle(Array.from({ length: n }, (_, i) => i + 1).filter(x => x !== dup)).slice(0, Math.max(0, n + 1 - copies)); const nums = rest.slice(); while (nums.length < n + 1) nums.push(dup); return { nums: shuffle(nums) }; },
  tests: [[{ nums: [3, 5, 1, 4, 2, 4] }, 4], [{ nums: [2, 4, 5, 2, 1, 2] }, 2], [{ nums: [1, 1] }, 1], [{ nums: [4, 4, 4, 4, 4] }, 4], [{ nums: [2, 2, 2] }, 2], [{ nums: [1, 2, 3, 4, 4] }, 4]],
  brute: d => { const b = d.nums.slice().sort((x, y) => x - y); for (let i = 1; i < b.length; i++) if (b[i] === b[i - 1]) return b[i]; return -1; },
  run(d) {
    const a = d.nums, F = [], s = rec(F);
    // The chain of indexes from index 0, up to the first index that is reached a second time.
    const path = [0], seen = new Set(); let p = 0; while (!seen.has(p)) { seen.add(p); p = a[p]; path.push(p); }
    const chain = path.map((x, k) => (k === path.length - 1 ? x + ' again' : String(x)));
    let slow = a[0], fast = a[a[0]];
    const show = () => [A('nums (value = next index)', a, { cls: x => (x === slow && x === fast ? 'hit' : x === slow ? 'on' : x === fast ? 'r2' : ''), ptrs: [{ n: 'slow', i: slow, c: 'p1' }, { n: 'fast', i: fast, c: 'p2' }] }), L('walk from index 0', chain)];
    const vars = () => [['slow', slow], ['fast', fast]];
    s(2, `Read each value as "go to that index". From index 0, slow takes one step to ${slow}. fast takes two steps, 0 → ${a[0]} → ${fast}.`, show(), vars());
    let first = true;
    while (slow !== fast) {
      const ps = slow, pf = fast, ask = first ? { ask: { q: `slow is on index ${ps} and fast is on index ${pf}. Where is fast after its two steps?`, right: `Index ${a[a[pf]]}`, wrong: others(`Index ${a[a[pf]]}`, [`Index ${a[pf]}`, `Index ${a[ps]}`, `Index ${pf}`, 'Index 0']) } } : {};
      first = false;
      slow = a[slow]; fast = a[a[fast]];
      s(5, `slow: ${ps} → ${slow}. fast: ${pf} → ${a[pf]} → ${fast}.${slow === fast ? ' They are on the same index, so both are inside the loop.' : ' Not the same index yet.'}`, show(), vars(), ask);
    }
    const meet = fast;
    slow = 0;
    s(7, `They met on index ${meet}. Put slow back on index 0. The same number of single steps takes both pointers to the entrance of the loop.`, show(), vars(), { ask: { q: `Both pointers stand on index ${meet}. What is the next move?`, right: 'slow goes back to index 0', wrong: ['Stop: they always meet on the answer', 'Both go back to index 0'] } });
    while (slow !== fast) {
      const ps = slow, pf = fast;
      slow = a[slow]; fast = a[fast];
      s(10, `One step each. slow: ${ps} → ${slow}. fast: ${pf} → ${fast}.${slow === fast ? ` Two different indexes, ${ps} and ${pf}, both lead to ${slow}.` : ' Not the same index yet.'}`, show(), vars());
    }
    const at = a.map((v, i) => (v === slow ? i : -1)).filter(i => i >= 0);
    s(12, `Return ${slow}. The value ${slow} is stored at indexes ${at.join(', ')}, so ${at.length} links enter index ${slow}.`, [A('nums (value = next index)', a, { cls: x => (a[x] === slow ? 'hit' : '') }), L('walk from index 0', chain)], [['answer', slow]], { end: true });
    F.res = slow; return F;
  },
});
})();
