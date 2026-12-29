// Two pointers, part 4: read-and-write compaction, pairs with a gap, and pointers on two lists.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/tp-4.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// An array panel that also works for an empty array, and drops pointers that are outside it.
const row = (label, vals, o = {}) => (vals.length
  ? A(label, vals, { cls: o.cls, ptrs: (o.ptrs || []).filter(p => p.i >= 0 && p.i < vals.length) })
  : L(label, ['empty']));

DSA.problem({
  num: 443,
  full: {
    text: [
      'You get an array of single characters called chars. Write it in a shorter form inside the same array.',
      'Split the array into groups. A group is a run of equal characters that stand next to each other and is as long as possible. Each group, from left to right, is written like this:',
      ['A group of one character: only the character.', 'A longer group: the character, then the size of the group.', 'A size of 10 or more takes one place for each digit. The size 12 is written as "1" and then "2".', 'The same character may form several groups. They are not joined.'],
      'Write the result at the front of chars and use only O(1) extra space. Return k, the length of the result. What stands from index k on does not matter.',
    ],
    input: [['chars', 'string[]', 'the characters, one in each place; it is changed in place']],
    output: ['number', 'k, the new length; the first k places of chars must hold the short form'],
    limits: ['1 ≤ chars.length ≤ 2000', 'Each chars[i] is one letter, digit or sign. Small and capital letters are different.'],
    fits: d => d.chars.length >= 1 && d.chars.length <= 2000 && d.chars.every(c => /^[!-~]$/.test(c)),
    notes: [
      'The groups are aa, bbb and c. They become a2, b3 and c. The c stands alone, so it gets no number. That makes 5 places.',
      'The a stands alone and stays "a". The twelve b become "b", "1", "2". That makes 4 places.',
      'Each letter is a group of one, so no number is written and the array stays the same.',
    ],
  },
  ask: 'Shorten an array of characters in place. Each group of equal neighbours becomes the character, followed by the group size when the size is above 1. Write the result at the front of the same array and return its new length.',
  signals: ['The result is written into the same array that is being read.', 'The output is never longer than the input, so writing cannot overtake reading.'],
  hints: ['The answer is shorter than the input or equal to it. What does that allow you to do with the same array?', 'Use one pointer to read a whole group and another to write. The write pointer can never pass the read pointer.', 'Read a group and count it. Write its character at w. If the count is above 1, write each digit of the count. Return w at the end.'],
  idea: 'A group of size 1 takes one cell. Sizes 2 to 9 take two cells, and sizes 10 to 99 take three. So a group never takes more cells than it has. That is why the write pointer is never ahead of the read pointer, and nothing is overwritten before it has been read.',
  steps: ['Set w = 0 for writing and r = 0 for reading.', 'Remember the character at r. Move r right while it sees the same character, and count.', 'Write the character at w and move w.', 'If the count is above 1, write its digits one by one.', 'Repeat until r reaches the end. Return w.'],
  key: 'Count each group, then write it over the front of the same array.',
  recap: ['Use two pointers: one reads, one writes.', 'Count the group: move the read pointer while the letter stays the same.', 'Write the letter: if the count is above 1, write its digits one by one.', 'Return the write place: it is the new length.'],
  cx: 'O(n) time: each pointer walks over the array once. O(1) extra space: the answer is written over cells already read.',
  traps: ['Writing a count of 1. "a1" takes two cells, but only one was read. In "ab", the 1 is written over the b before the b is read.', 'Writing a count such as 12 into one cell. Each digit needs its own cell.', 'Returning the array. The judge wants the new length and then reads that many cells. The examples show those cells as a string.'],
  follow: 'They may ask for the opposite direction: decode "a2b12" back to the long form. The output can be longer than the input, so it needs a new array. It is only clear when no character is a digit itself.',
  fn: 'compress',
  code: [
    'function compress(chars) {',
    '  let w = 0, r = 0;',
    '  while (r < chars.length) {',
    '    const ch = chars[r];',
    '    let count = 0;',
    '    while (r < chars.length && chars[r] === ch) { r++; count++; }   // read one group',
    '    chars[w++] = ch;                                               // write its letter',
    '    if (count > 1) {',
    '      for (const digit of String(count)) chars[w++] = digit;       // then its size',
    '    }',
    '  }',
    '  return w;',
    '}',
  ],
  // The real function returns only the length. The test also keeps the cells in front of it.
  call: (f, d) => { const c = d.chars.slice(), n = f(c); return c.slice(0, n).join(''); },
  presets: [{ chars: ['a', 'a', 'b', 'b', 'b', 'c'] }, { chars: ['a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b'] }, { chars: ['x', 'y', 'z'] }],
  gen: () => { const out = [], groups = 1 + Math.floor(Math.random() * 4); for (let g = 0; g < groups; g++) { const c = pick(['a', 'b', 'c']), len = Math.random() < 0.08 ? 10 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 3); for (let k = 0; k < len; k++) out.push(c); } return { chars: out }; },
  tests: [[{ chars: ['a'] }, 'a'], [{ chars: ['a', 'a', 'b', 'b', 'c', 'c', 'c'] }, 'a2b2c3'], [{ chars: ['a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b'] }, 'ab12'], [{ chars: ['a', 'b', 'c'] }, 'abc'], [{ chars: ['a', 'a', 'a', 'b', 'a', 'a'] }, 'a3ba2'], [{ chars: ['z', 'z', 'z', 'z', 'z', 'z', 'z', 'z', 'z', 'z'] }, 'z10']],
  brute: d => d.chars.join('').replace(/(.)\1*/g, (group, c) => c + (group.length > 1 ? group.length : '')),
  run(d) {
    const c = d.chars.slice(), n = c.length, F = [], s = rec(F); let w = 0, r = 0, lo = 0;
    const show = () => [row('chars', c, { cls: x => (x < w ? 'hit' : x >= lo && x < r ? 'sel' : ''), ptrs: [{ n: 'w', i: w, c: 'p2' }, { n: 'r', i: r, c: 'p1' }] })];
    s(2, 'w writes and r reads. Both start at index 0. Cells in front of w are the finished answer.', show(), [['w', w], ['r', r]]);
    while (r < n) {
      const ch = c[r]; let count = 0; lo = r;
      while (r < n && c[r] === ch) { r++; count++; }
      const cells = count > 1 ? 1 + String(count).length : 1;
      s(6, `${count === 1 ? `The group of "${ch}" is only index ${lo}` : `The group of "${ch}" runs from index ${lo} to ${r - 1}`}. count = ${count}. r is now ${r < n ? 'on index ' + r : 'past the end'}.`, show(), [['ch', ch], ['count', count], ['w', w], ['r', r]]);
      c[w++] = ch;
      s(7, `Write "${ch}" at index ${w - 1}. w moves to ${w}.`, show(), [['ch', ch], ['count', count], ['w', w], ['r', r]], { ask: { q: `The group of "${ch}" has size ${count}. How many cells does it take in the answer, with its letter?`, right: plural(cells, 'cell'), wrong: [plural(cells + 1, 'cell'), plural(cells + 2, 'cell')] } });
      if (count > 1) {
        for (const digit of String(count)) { c[w++] = digit; s(9, `count is ${count}, so write the digit "${digit}" at index ${w - 1}. w moves to ${w}.`, show(), [['ch', ch], ['count', count], ['w', w], ['r', r]]); }
      } else s(8, 'count is 1, so no number is written. A single letter stays alone.', show(), [['ch', ch], ['count', count], ['w', w], ['r', r]]);
    }
    lo = r;
    s(12, `r reached the end. Return w = ${w}. The answer is the first ${plural(w, 'cell')}: "${c.slice(0, w).join('')}".`, show(), [['w', w]], { end: true });
    F.res = c.slice(0, w).join(''); return F;
  },
});

DSA.problem({
  num: 532,
  full: {
    text: [
      'You get an array of whole numbers called nums and a number k. Count the different pairs of values whose difference is exactly k.',
      ['The two values must stand at two different positions.', 'The difference is the larger value minus the smaller one, so the order of the two does not matter.', 'Pairs are counted by value, not by position. The pair (1, 3) counts once, however many 1s and 3s there are.', 'If k is 0, a pair is a value together with another copy of itself. Each value that stands there at least twice then counts once.'],
      'Return the number of different pairs, or 0 if there are none.',
    ],
    input: [['nums', 'number[]', 'the values, in any order; a value may repeat'], ['k', 'number', 'the difference a pair must have']],
    output: ['number', 'how many different pairs of values have the difference k'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '−10⁷ ≤ nums[i] ≤ 10⁷', '0 ≤ k ≤ 10⁷'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e4 && d.k >= 0 && d.k <= 1e7 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1e7),
    notes: [
      'The pairs are (1, 3) and (3, 5). There are two 1s, but the pair (1, 3) counts once.',
      'k is 0, so we need a value that stands there twice. Only the 1 does.',
      'The pairs are (1, 2), (2, 3), (3, 4) and (4, 5). A value may be part of more than one pair.',
    ],
  },
  ask: 'Count the different pairs of values in an array whose difference is exactly k. A pair of values counts once, even if the array holds many copies of them.',
  signals: ['Pairs with a fixed difference, and the order of the array does not matter.', 'Equal pairs must be counted once, so copies need care.'],
  hints: ['The positions do not matter here. What becomes easy if the values are in sorted order?', 'After sorting, keep two pointers with i behind j. A gap that is too small needs a bigger right value.', 'Sort. If the gap is below k, move j. If it is above k, move i. If it equals k, count one pair and move i past all copies of its value.'],
  idea: 'In sorted order, a later j never makes the gap smaller, and a later i never makes it bigger. If the gap is too small, the value at j is too small for this i and for every later i, so j moves. If it is too big, it stays too big for every later j. So this i has no partner left, and i moves. After a match, i skips its copies, so each value starts one pair only.',
  steps: ['Sort the array.', 'Set i = 0 and j = 1.', 'If i and j are the same index, or the gap is below k, move j.', 'If the gap is above k, move i.', 'If the gap equals k, count it. Then move i until its value changes.', 'Stop when a pointer leaves the array.'],
  key: 'Sort, then move two pointers in the same direction to get a gap of exactly k.',
  recap: ['Sort the numbers: both pointers start on the left.', 'Gap too small, or both on the same index: move the front pointer.', 'Gap too big: move the back pointer.', 'Gap is k: count it, then skip all copies of the back value so no pair repeats.'],
  cx: 'O(n log n) time: this is the sort; the two pointers then make at most 2n moves. O(1) extra space: only two pointers and a counter, without the memory that the sort itself uses.',
  traps: ['Letting i and j stand on the same index when k is 0. One value alone is not a pair.', 'Not skipping the copies of nums[i] after a match. Each copy counts the same pair again: [1, 1, 3] with k = 2 gives 2, not 1.', 'Starting the pointers at both ends, as for a sum. Moving either one inward makes the gap smaller, so you cannot tell which move is right.'],
  follow: 'The O(n) version counts every value in a map. For k = 0, count the values seen twice or more. For k > 0, count the values v where v + k is also a key.',
  fn: 'findPairs',
  code: [
    'function findPairs(nums, k) {',
    '  nums.sort((a, b) => a - b);',
    '  let i = 0, j = 1, count = 0;',
    '  while (i < nums.length && j < nums.length) {',
    '    const gap = nums[j] - nums[i];',
    '    if (i === j || gap < k) j++;          // gap too small: bigger right value',
    '    else if (gap > k) i++;                // gap too big: bigger left value',
    '    else {',
    '      count++;',
    '      i++;',
    '      while (i < nums.length && nums[i] === nums[i - 1]) i++;   // skip copies',
    '    }',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [3, 1, 4, 1, 5], k: 2 }, { nums: [1, 3, 1, 5, 4], k: 0 }, { nums: [1, 2, 3, 4, 5], k: 1 }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), 1, 7), k: Math.floor(Math.random() * 4) }),
  tests: [[{ nums: [3, 1, 4, 1, 5], k: 2 }, 2], [{ nums: [1, 2, 3, 4, 5], k: 1 }, 4], [{ nums: [1, 3, 1, 5, 4], k: 0 }, 1], [{ nums: [7], k: 0 }, 0], [{ nums: [1, 1, 1, 2, 2], k: 0 }, 2], [{ nums: [-1, -2, -3], k: 1 }, 2], [{ nums: [1, 1, 3, 3], k: 2 }, 1], [{ nums: [1, 2], k: 5 }, 0]],
  brute: d => { const seen = new Set(); for (let x = 0; x < d.nums.length; x++) for (let y = x + 1; y < d.nums.length; y++) if (Math.abs(d.nums[x] - d.nums[y]) === d.k) seen.add(Math.min(d.nums[x], d.nums[y]) + ',' + Math.max(d.nums[x], d.nums[y])); return seen.size; },
  run(d) {
    const a = d.nums.slice(), k = d.k, n = a.length, F = [], s = rec(F), pairs = []; let i = 0, j = 1, count = 0, shown = 0;
    const show = () => [row('nums (sorted)', a, { cls: x => (x === i || x === j ? 'on' : x < Math.min(i, j) ? 'pre' : ''), ptrs: [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] }), L('pairs found', pairs)];
    const vars = () => [['i', i], ['j', j], ['k', k], ['count', count]];
    a.sort((x, y) => x - y);
    s(2, `Sort first: [${a.join(', ')}]. Now a bigger index never has a smaller value.`, [row('nums (sorted)', a), L('pairs found', pairs)], [['k', k]]);
    s(3, n > 1 ? `i starts at index 0 and j at index 1. The target gap is k = ${k}.` : 'i starts at index 0 and j at index 1. The array has one value, so j is already outside it.', show(), vars());
    while (i < n && j < n) {
      const gap = a[j] - a[i], same = i === j;
      const right = same || gap < k ? 'j moves right' : gap > k ? 'i moves right' : 'Count a pair';
      const ask = shown++ < 6 ? { ask: { q: same ? `i and j are both on index ${i}. What happens?` : j < i ? `j is behind i now. nums[j] − nums[i] = ${a[j]} − ${a[i]}, and k = ${k}. What happens?` : `nums[j] − nums[i] = ${a[j]} − ${a[i]} = ${gap}, and k = ${k}. What happens?`, right, wrong: ['j moves right', 'i moves right', 'Count a pair'].filter(x => x !== right) } } : {};
      if (same || gap < k) { j++; s(6, same ? `i and j were on the same index ${i}. One value alone is not a pair, so j moves ${j < n ? 'to index ' + j : 'past the end'}.` : j - 1 < i ? `j was behind i after the skip, so the gap ${a[j - 1]} − ${a[i]} is below ${k}. j moves ${j < n ? 'to index ' + j : 'past the end'} to catch up.` : `Gap ${a[j - 1]} − ${a[i]} = ${gap} is below ${k}, so a bigger right value is needed. j moves ${j < n ? 'to index ' + j : 'past the end'}.`, show(), vars(), ask); }
      else if (gap > k) { i++; s(7, `Gap ${a[j]} − ${a[i - 1]} = ${gap} is above ${k}. i moves to index ${i} to make the gap smaller.`, show(), vars(), ask); }
      else {
        count++; pairs.push(`(${a[i]}, ${a[j]})`);
        s(9, `Gap ${a[j]} − ${a[i]} = ${gap} equals k. Count the pair (${a[i]}, ${a[j]}). count = ${count}.`, show(), vars(), ask);
        const from = i, v = a[i]; i++;
        while (i < n && a[i] === a[i - 1]) i++;
        s(11, `i leaves the value ${v}: it moves from index ${from} ${i < n ? 'to index ' + i : 'past the end'}${i - from > 1 ? ', over ' + plural(i - from - 1, 'copy').replace('copys', 'copies') : ''}. So ${v} cannot start the same pair again.`, show(), vars());
      }
    }
    s(14, `A pointer left the array. ${count ? (count === 1 ? 'There is ' : 'There are ') + plural(count, 'pair') + ' with gap ' + k + ': ' + pairs.join(', ') + '.' : 'No pair has gap ' + k + ', so the answer is 0.'}`, show(), [['count', count]], { end: true });
    F.res = count; return F;
  },
});

DSA.problem({
  num: 31,
  full: {
    text: [
      'You get an array of whole numbers called nums. The same numbers can be put in different orders. Each order is called an arrangement.',
      'Arrangements are compared like words in a dictionary. Go from left to right to the first place where two of them differ. The one with the smaller number at that place comes first.',
      ['Change nums into the arrangement that comes directly after it: larger, with no other arrangement in between.', 'If nums is already the last arrangement, change it into the first one, with the numbers from small to large.', 'Equal numbers cannot be told apart. Swapping two of them does not make a new arrangement.'],
      'Change the array itself and use only O(1) extra space.',
    ],
    input: [['nums', 'number[]', 'the present arrangement; it is changed in place']],
    output: ['number[]', 'the same array, now holding the next arrangement'],
    limits: ['1 ≤ nums.length ≤ 100', '0 ≤ nums[i] ≤ 100'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 100 && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= 100),
    notes: [
      'No arrangement that starts with 1, 3 comes later than this one. The next possible start is 1, 4. The smallest arrangement with that start is 1, 4, 2, 3, 5.',
      'The numbers go from large to small, so this is the last arrangement. The answer is the first one: 1, 2, 3.',
      'There are only three arrangements: 1, 1, 5, then 1, 5, 1, then 5, 1, 1. The one after 1, 5, 1 is 5, 1, 1.',
    ],
  },
  ask: 'Change an array of numbers into the next arrangement in dictionary order, in place. If the array is already the largest arrangement, change it into the smallest one, which is sorted going up.',
  signals: ['The words "next permutation" or "next larger arrangement of the same digits".', 'The change must be as small as possible, so it happens as far right as possible.'],
  hints: ['To grow by the smallest amount, should you change a position near the left or near the right?', 'Scan from the right. As long as values keep rising toward the left, that tail is already at its largest. The first value that dips can grow.', 'Find the first dip from the right, at i. Swap it with the rightmost value bigger than it. Then reverse everything after i.'],
  idea: 'The tail after the dip never rises from left to right, so it is already at its largest. The dip must grow, by as little as possible: swap it with the smallest bigger value in the tail. In the tail, the values before the chosen one are not smaller than it, and the values after it are not bigger than the dip. So the tail still never rises after the swap, and reversing it gives its smallest order.',
  steps: ['Move i left from the second last index while nums[i] ≥ nums[i + 1].', 'If i is still inside the array, move j left from the end until nums[j] > nums[i]. Swap the two.', 'Reverse the part after index i with two pointers that move inward.'],
  key: 'Change the number as far to the right as possible, and by as little as possible.',
  recap: ['Find the dip from the right: the first value that is smaller than the one after it.', 'Find its partner: the first value from the right that is bigger than the dip. Swap the two.', 'Reverse everything after the dip: this makes the rest as small as possible.', 'No dip: the order was the largest one, so reversing all gives the smallest.'],
  cx: 'O(n) time: two scans and one reversal, each over at most n values. O(1) extra space: only swaps inside the array.',
  traps: ['Using > in place of ≥ in the first scan. With equal neighbours the scan stops too early, at a value that has nothing bigger after it. In [2, 2], j then runs out of the array.', 'Swapping the dip with the value right after it. In [1, 3, 5, 4, 2] that gives a start of 1, 5, but the start 1, 4 comes first.', 'Swapping also when there is no dip. Then i is −1, and nums[−1] is not a place of the array: [3, 2, 1] loses its 1. Only reverse.'],
  follow: 'They may ask for the previous permutation. Flip every comparison: from the right, find the first value bigger than the one after it. Swap it with the rightmost smaller value, then reverse the tail.',
  fn: 'nextPermutation',
  code: [
    'function nextPermutation(nums) {',
    '  let i = nums.length - 2;',
    '  while (i >= 0 && nums[i] >= nums[i + 1]) i--;     // find the first dip from the right',
    '  if (i >= 0) {',
    '    let j = nums.length - 1;',
    '    while (nums[j] <= nums[i]) j--;                 // rightmost value bigger than the dip',
    '    [nums[i], nums[j]] = [nums[j], nums[i]];',
    '  }',
    '  let lo = i + 1, hi = nums.length - 1;',
    '  while (lo < hi) {                                 // reverse the tail',
    '    [nums[lo], nums[hi]] = [nums[hi], nums[lo]];',
    '    lo++; hi--;',
    '  }',
    '  return nums;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 3, 5, 4, 2] }, { nums: [3, 2, 1] }, { nums: [1, 5, 1] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 6), 1, 5) }),
  tests: [[{ nums: [1, 2, 3] }, [1, 3, 2]], [{ nums: [3, 2, 1] }, [1, 2, 3]], [{ nums: [1, 1, 5] }, [1, 5, 1]], [{ nums: [1] }, [1]], [{ nums: [1, 3, 5, 4, 2] }, [1, 4, 2, 3, 5]], [{ nums: [2, 3, 1, 3, 3] }, [2, 3, 3, 1, 3]], [{ nums: [2, 2] }, [2, 2]]],
  // Slow and independent: build every arrangement, sort them, and take the one after the input.
  brute: d => { const all = new Set(), go = (rest, cur) => { if (!rest.length) { all.add(JSON.stringify(cur)); return; } rest.forEach((v, x) => go(rest.filter((_, y) => y !== x), cur.concat(v))); }; go(d.nums, []); const cmp = (p, q) => { for (let x = 0; x < p.length; x++) if (p[x] !== q[x]) return p[x] - q[x]; return 0; }; const list = [...all].map(t => JSON.parse(t)).sort(cmp), at = list.findIndex(p => cmp(p, d.nums) === 0); return list[(at + 1) % list.length]; },
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let i = n - 2, j = -1, lo = -1, hi = -1, stage = 0, last = false;
    const show = () => [row('nums', a, { cls: x => (stage === 2 ? (x === lo || x === hi ? 'on' : x > i ? 'r2' : 'pre') : x === i ? 'on' : x === j ? 'sel' : x > i ? 'r2' : ''), ptrs: stage === 2 ? [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }] : [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] })];
    s(2, n < 2 ? 'i starts at −1: one value has no second last index.' : `i starts at index ${i}, the second last one. The marked tail after i cannot grow on its own.`, show(), [['i', i]]);
    while (i >= 0 && a[i] >= a[i + 1]) { i--; s(3, `${a[i + 1]} is not smaller than ${a[i + 2]} on its right, so there is no dip here. i moves to ${i >= 0 ? 'index ' + i : '−1'}.`, show(), [['i', i]]); }
    if (i >= 0) {
      const tail = a.slice(i + 1);
      s(4, `${a[i]} at index ${i} is smaller than ${a[i + 1]}. This is the first dip from the right. ${tail.length > 1 ? 'The tail [' + tail.join(', ') + '] never rises from left to right.' : 'The tail is only [' + tail[0] + '].'}`, show(), [['i', i]]);
      j = n - 1;
      let want = n - 1; while (a[want] <= a[i]) want--;
      const opts = [...new Set([n - 1, i + 1].filter(x => x !== want).map(x => `${a[x]} at index ${x}`))];
      s(5, `j starts at the last index, ${j}. It looks for the first value from the right that is bigger than ${a[i]}.`, show(), [['i', i], ['j', j]], { ask: { q: `The dip is ${a[i]} at index ${i}. Which value of the tail [${tail.join(', ')}] will be swapped with it?`, right: `${a[want]} at index ${want}`, wrong: opts.concat(['None: no swap is needed']) } });
      while (a[j] <= a[i]) { j--; s(6, `${a[j + 1]} at index ${j + 1} is not bigger than ${a[i]}, so j moves to index ${j}.`, show(), [['i', i], ['j', j]]); }
      const vi = a[i], vj = a[j];
      [a[i], a[j]] = [a[j], a[i]];
      s(7, `${vj} at index ${j} is the smallest value in the tail that is bigger than ${vi}. Swap them.${tail.length > 1 ? ' The tail still never rises.' : ''}`, show(), [['i', i], ['j', j]]);
    } else s(4, 'i went past the left end, so there is no dip. The array never rises from left to right: it is the largest arrangement. No swap.', show(), [['i', i]], { ask: { q: 'No dip was found. What does the code do next?', right: 'Reverse the whole array', wrong: ['Return the array unchanged', 'Swap the first and last value only'] } });
    last = i < 0; j = -1; stage = 2; lo = i + 1; hi = n - 1;
    s(9, lo < hi ? `Reverse ${i < 0 ? 'the whole array' : 'the tail'}, from index ${lo} to ${hi}. It never rises from left to right, so reversed it is in its smallest order.` : `The tail from index ${lo} has ${lo > hi ? 'no values' : 'one value'}, so there is nothing to reverse.`, show(), [['lo', lo], ['hi', hi]]);
    while (lo < hi) {
      [a[lo], a[hi]] = [a[hi], a[lo]];
      const p = lo, q = hi; lo++; hi--;
      s(12, `Swapped index ${p} and index ${q}: now ${a[p]} and ${a[q]}. lo = ${lo}, hi = ${hi}.`, show(), [['lo', lo], ['hi', hi]]);
    }
    stage = 3; i = -1;
    s(14, last ? `The input was the last arrangement, so the answer is the first one: [${a.join(', ')}].` : `The next arrangement is [${a.join(', ')}].`, [row('nums', a, { cls: () => 'hit' })], [], { end: true });
    F.res = a; return F;
  },
});

DSA.problem({
  num: 88,
  full: {
    text: [
      'You get two arrays of whole numbers, nums1 and nums2. Both are sorted from small to large. Join them into one sorted array.',
      ['The first m places of nums1 hold its real values. The last n places are free. They hold 0, and these 0s are not values.', 'nums2 holds exactly n values.', 'The result must stand in nums1 itself, which has room for all m + n values. Do not return a new array.', 'Equal values all stay in the result.', 'm or n may be 0. Then one of the two arrays has no real values.'],
      'Aim for O(m + n) time.',
    ],
    input: [['nums1', 'number[]', 'm sorted values, then n free places; it is changed in place'], ['m', 'number', 'how many real values nums1 holds'], ['nums2', 'number[]', 'n sorted values'], ['n', 'number', 'how many values nums2 holds']],
    output: ['number[]', 'nums1, now holding all m + n values from small to large'],
    limits: ['0 ≤ m, n ≤ 200', '1 ≤ m + n ≤ 200', 'nums1.length = m + n and nums2.length = n', '−10⁹ ≤ each value ≤ 10⁹', 'Both arrays are sorted from small to large.'],
    fits: ({ nums1: a, m, nums2: b, n }) => { const up = x => x.every((v, i) => Number.isInteger(v) && Math.abs(v) <= 1e9 && (!i || x[i - 1] <= v)); return m >= 0 && n >= 0 && m + n >= 1 && m + n <= 200 && a.length === m + n && b.length === n && up(a.slice(0, m)) && up(b) && a.slice(m).every(v => v === 0); },
    notes: [
      'The real values are 1, 3, 5, 8 and 2, 5, 9. Together, in order, they are 1, 2, 3, 5, 5, 8, 9. Both 5s stay.',
      'Both values of nums2 are smaller than all values of nums1. So 1 and 2 come first, then 4, 5, 6.',
      'm is 0, so the 0 in nums1 is only a free place. The result is the one value of nums2.',
    ],
  },
  ask: 'Two arrays are sorted going up. The first has m real values and then n empty places at its end. Merge the n values of the second array into the first, so that it is sorted.',
  signals: ['Two sorted inputs, and the output must go into one of them.', 'The free space is at the end, which points to filling from the back.'],
  hints: ['Merging from the front would overwrite values of nums1 that you still need. Where is the free space?', 'The largest value of all is at the end of one of the two arrays. Its final place is the last cell of nums1.', 'Use three pointers from the right: i on the real part of nums1, j on nums2 and w on the cell to fill. Write the larger value at w.'],
  idea: 'The free cells are at the back, so the merge runs from the largest value down. The write pointer w is always j + 1 places after i, so it never passes an unread value of nums1. When nums2 is used up, the rest of nums1 is already in place.',
  steps: ['Set i = m − 1, j = n − 1 and w = m + n − 1.', 'While j ≥ 0: if i ≥ 0 and nums1[i] is bigger than nums2[j], copy nums1[i] to w and move i left.', 'Otherwise copy nums2[j] to w and move j left.', 'Move w left after every copy.'],
  key: 'Fill the first array from the back, where the free places are.',
  recap: ['Put three pointers: last real value of each array, and the last free place.', 'Copy the larger value to the back: move its pointer and the free place left.', 'Second array is used up: stop. The rest of the first array is already in place.'],
  cx: 'O(m + n) time: every step fills one of the m + n cells for good. O(1) extra space: the free cells of the first array hold the result.',
  traps: ['Merging from the front. It overwrites values of nums1 before they are read.', 'Looping only while both arrays have values. When nums1 ends first, the rest of nums2 is never copied: [2, 0] and [1] give [2, 2].', 'Starting i at the end of nums1. The free 0s are then read as values. i must start at m − 1.'],
  follow: 'On LeetCode the function returns nothing and the judge reads nums1. A common next question is 21, the same merge on linked lists, which runs from the front with a dummy head.',
  fn: 'merge',
  code: [
    'function merge(nums1, m, nums2, n) {',
    '  let i = m - 1, j = n - 1, w = m + n - 1;',
    '  while (j >= 0) {',
    '    if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];   // larger is in nums1',
    '    else nums1[w--] = nums2[j--];                                 // every other case',
    '  }',
    '  return nums1;',
    '}',
  ],
  call: (f, d) => f(d.nums1, d.m, d.nums2, d.n),
  presets: [{ nums1: [1, 3, 5, 8, 0, 0, 0], m: 4, nums2: [2, 5, 9], n: 3 }, { nums1: [4, 5, 6, 0, 0], m: 3, nums2: [1, 2], n: 2 }, { nums1: [0], m: 0, nums2: [1], n: 1 }],
  gen: () => { const m = Math.floor(Math.random() * 5), n = Math.floor(Math.random() * 4) + (m ? 0 : 1), up = k => R(k, 1, 9).sort((x, y) => x - y); return { nums1: up(m).concat(Array(n).fill(0)), m, nums2: up(n), n }; },
  tests: [[{ nums1: [1, 2, 3, 0, 0, 0], m: 3, nums2: [2, 5, 6], n: 3 }, [1, 2, 2, 3, 5, 6]], [{ nums1: [1], m: 1, nums2: [], n: 0 }, [1]], [{ nums1: [0], m: 0, nums2: [1], n: 1 }, [1]], [{ nums1: [4, 5, 6, 0, 0], m: 3, nums2: [1, 2], n: 2 }, [1, 2, 4, 5, 6]], [{ nums1: [-3, -1, 0, 0], m: 2, nums2: [-2, 0], n: 2 }, [-3, -2, -1, 0]], [{ nums1: [2, 2, 0, 0], m: 2, nums2: [2, 2], n: 2 }, [2, 2, 2, 2]], [{ nums1: [0, 0, 0], m: 0, nums2: [1, 3, 5], n: 3 }, [1, 3, 5]]],
  brute: d => d.nums1.slice(0, d.m).concat(d.nums2.slice(0, d.n)).sort((x, y) => x - y),
  run(d) {
    const a = d.nums1.slice(), b = d.nums2, m = d.m, n = d.n, F = [], s = rec(F); let i = m - 1, j = n - 1, w = m + n - 1;
    const show = () => [row('nums1', a, { cls: x => (x > w ? 'hit' : x === i ? 'on' : x > i ? 'out' : ''), ptrs: [{ n: 'i', i, c: 'p1' }, { n: 'w', i: w, c: 'p3' }] }), row('nums2', b, { cls: x => (x === j ? 'on' : x > j ? 'pre' : ''), ptrs: [{ n: 'j', i: j, c: 'p2' }] })];
    const vars = () => [['i', i], ['j', j], ['w', w]];
    s(2, `${m ? 'i is on the last real value of nums1' : 'nums1 has no real values, so i is −1'}. ${n ? 'j is on the last value of nums2' : 'nums2 has no values, so j is −1'}. w is on the last cell of nums1.${m && n ? ' The marked cells after i are free.' : ''}`, show(), vars());
    if (j < 0) s(3, 'nums2 is empty, so j is −1 and the loop does not run. nums1 is already the answer.', show(), vars(), { ask: { q: 'nums2 has no values. What must change in nums1?', right: 'Nothing', wrong: ['It must be sorted again', 'Its values move one cell right'] } });
    let shown = 0;
    while (j >= 0) {
      const fromA = i >= 0 && a[i] > b[j];
      const tie = i >= 0 && a[i] === b[j];
      const ask = shown++ >= 6 ? {} : tie ? { ask: { q: `nums1[i] and nums2[j] are both ${b[j]}. The code takes from nums1 only when its value is bigger. Which pointers move?`, right: 'j and w', wrong: ['i and w', 'i, j and w'] } } : { ask: { q: i >= 0 ? `nums1[i] = ${a[i]} and nums2[j] = ${b[j]}. Which value is written at index ${w}?` : `nums1 has no unread values left. nums2[j] = ${b[j]}. What is written at index ${w}?`, right: fromA ? `${a[i]} from nums1` : `${b[j]} from nums2`, wrong: i >= 0 ? [fromA ? `${b[j]} from nums2` : `${a[i]} from nums1`] : ['Nothing: the loop stops'] } };
      if (fromA) { const v = a[i]; a[w--] = a[i--]; s(4, `${v} is bigger than ${b[j]}, so ${v} goes to index ${w + 1}. i and w move left.`, show(), vars(), ask); }
      else { const v = b[j], why = i < 0 ? 'nums1 has no unread values left' : a[i] === v ? `Both values are ${v}, and ${v} is not bigger than ${v}` : `${a[i]} is not bigger than ${v}`; a[w--] = b[j--]; s(5, `${why}, so ${v} from nums2 goes to index ${w + 1}. j and w move left.`, show(), vars(), ask); }
    }
    s(7, `nums2 is used up${i >= 0 ? '. The ' + plural(i + 1, 'value') + ' left in nums1 already ' + (i ? 'stand' : 'stands') + ' in the right place' : ''}. Result: [${a.join(', ')}].`, [row('nums1', a, { cls: () => 'hit' }), row('nums2', b, { cls: () => 'pre' })], [], { end: true });
    F.res = a; return F;
  },
});

DSA.problem({
  num: 392,
  full: {
    text: [
      'You get two strings, s and t. Decide whether s is a subsequence of t.',
      'A subsequence of t is what you get when you delete some letters of t, or none, and leave the other letters in their order. The kept letters do not have to be neighbours in t.',
      ['Each letter of t can stand for only one letter of s. For "aa" you need two letters a in t.', 'The empty string is a subsequence of every string, also of an empty one.'],
      'Return true if s is a subsequence of t, otherwise false.',
    ],
    input: [['s', 'string', 'the string to look for'], ['t', 'string', 'the string whose letters may be deleted']],
    output: ['boolean', 'true if s can be made from t by deleting letters, otherwise false'],
    limits: ['0 ≤ s.length ≤ 100', '0 ≤ t.length ≤ 10⁴', 's and t hold only small letters a to z.'],
    fits: d => d.s.length <= 100 && d.t.length <= 1e4 && /^[a-z]*$/.test(d.s) && /^[a-z]*$/.test(d.t),
    notes: [
      'Delete b and d from "abcde". What is left is "ace".',
      'There is no x in "ahbgdc", so "axc" cannot be made.',
      'Delete a and c from "abcb". The two letters b that are left give "bb".',
    ],
  },
  ask: 'Decide whether the string s can be made from the string t by deleting some letters of t, without changing the order of the letters that stay.',
  signals: ['The word "subsequence": same order, but gaps are allowed.', 'One string is walked once while the other waits for its next match.'],
  hints: ['Suppose the first letter of s appears many times in t. Which of those places is the safest one to use?', 'The earliest one. It leaves the most letters of t for the rest of s. So no choice ever needs to be undone.', 'Keep i on s and j on t. Move j on every step. Move i only when the two letters are equal. The answer is yes if i reaches the end of s.'],
  idea: 'Taking the earliest match is never worse than taking a later one. Say an answer uses a later place for a letter. Its other letters stand after that place, so they also stand after the earlier one. We can change to the earlier place, and the answer is still right. So one walk that always takes the first match finds an answer if one exists.',
  steps: ['Set i = 0 on s and j = 0 on t.', 'While both pointers are inside their strings: if s[i] equals t[j], move i.', 'Move j in every round.', 'Return whether i reached the end of s.'],
  key: 'Take the first match for each letter. Waiting for a later one never helps.',
  recap: ['Put one pointer on each string: both at the start.', 'Letters are equal: move both pointers.', 'Letters differ: move only the pointer of the long string.', 'Short string is finished: return true. If the long one ends first, return false.'],
  cx: 'O(n) time, where n is the length of t: each round moves j one step. O(1) space: only two pointers.',
  traps: ['Moving i when the letters differ. Then a letter of s is dropped, and "axc" is found in "ahbgdc". Only t may lose letters.', 'Returning whether j reached the end. The test is that every letter of s was matched.', 'Starting with "if one string is empty, return false". An empty s is a subsequence of every string, so the answer is true.'],
  follow: 'With one long t and very many s strings: store the list of positions of each letter of t. For each letter of s, binary search the first position after the last one used.',
  fn: 'isSubsequence',
  code: [
    'function isSubsequence(s, t) {',
    '  let i = 0, j = 0;',
    '  while (i < s.length && j < t.length) {',
    '    if (s[i] === t[j]) i++;      // matched: look for the next letter of s',
    '    j++;                         // t moves on in every round',
    '  }',
    '  return i === s.length;',
    '}',
  ],
  call: (f, d) => f(d.s, d.t),
  presets: [{ s: 'ace', t: 'abcde' }, { s: 'axc', t: 'ahbgdc' }, { s: 'bb', t: 'abcb' }],
  gen: () => { const str = n => Array.from({ length: n }, () => pick(['a', 'b', 'c'])).join(''); return { s: str(Math.floor(Math.random() * 4)), t: str(Math.floor(Math.random() * 9)) }; },
  tests: [[{ s: 'abc', t: 'ahbgdc' }, true], [{ s: 'axc', t: 'ahbgdc' }, false], [{ s: '', t: 'abc' }, true], [{ s: 'a', t: '' }, false], [{ s: '', t: '' }, true], [{ s: 'aab', t: 'ab' }, false], [{ s: 'acb', t: 'abc' }, false]],
  // Slow and independent: for each letter of t, try both keeping it and deleting it.
  brute: d => { const go = (i, j) => (i === d.s.length ? true : j === d.t.length ? false : (d.s[i] === d.t[j] && go(i + 1, j + 1)) || go(i, j + 1)); return go(0, 0); },
  run(d) {
    const a = d.s, b = d.t, F = [], s = rec(F), used = []; let i = 0, j = 0;
    const show = () => [row('s', a.split(''), { cls: x => (x < i ? 'hit' : x === i ? 'on' : ''), ptrs: [{ n: 'i', i, c: 'p1' }] }), row('t', b.split(''), { cls: x => (used.includes(x) ? 'hit' : x === j ? 'on' : x < j ? 'out' : ''), ptrs: [{ n: 'j', i: j, c: 'p2' }] })];
    const vars = () => [['i', i], ['j', j]];
    s(2, 'i waits on the letter of s that is needed next. j walks over t.', show(), vars());
    if (!a.length) s(3, 's is empty, so i is already at its end and the loop does not run.', show(), vars(), { ask: { q: 's has no letters. Is it a subsequence of t?', right: 'Yes: delete every letter of t', wrong: ['No: nothing can match', 'Only when t is empty too'] } });
    else if (!b.length) s(3, 't is empty, so there is nothing to walk and the loop does not run.', show(), vars(), { ask: { q: `t has no letters, and s still needs "${a[0]}". What is the answer?`, right: 'false', wrong: ['true'] } });
    while (i < a.length && j < b.length) {
      const hit = a[i] === b[j], ask = { ask: { q: `s[${i}] is "${a[i]}" and t[${j}] is "${b[j]}". Which pointers move?`, right: hit ? 'Both i and j' : 'Only j', wrong: [hit ? 'Only j' : 'Both i and j', 'Only i'] } };
      if (hit) {
        used.push(j); i++;
        s(4, `s[${i - 1}] and t[${j}] are both "${b[j]}". Matched, so i moves to ${i < a.length ? 'index ' + i : 'the end of s'}.`, show(), vars(), ask);
        j++;
        s(5, `j moves on to ${j < b.length ? 'index ' + j : 'the end of t'}. ${i === a.length ? 'No letter of s is left to find' : `Next we need "${a[i]}", from there on`}.`, show(), vars());
      } else { j++; s(5, `"${b[j - 1]}" at index ${j - 1} of t is not "${a[i]}". Delete it: only j moves, to ${j < b.length ? 'index ' + j : 'the end of t'}.`, show(), vars(), ask); }
    }
    const ok = i === a.length;
    s(7, ok ? `i reached the end of s, so every letter of s was found in order. Return true.` : `t ran out while s still needs "${a[i]}" at index ${i}. Return false.`, show(), vars(), { end: true });
    F.res = ok; return F;
  },
});

DSA.problem({
  num: 1768,
  full: {
    text: [
      'You get two words, word1 and word2. Build one new string by taking letters from them in turn.',
      ['Start with the first letter of word1. Then take the first letter of word2, then the second letter of word1, and so on.', 'Inside each word, the letters keep their order.', 'When one word has no letters left, add the rest of the other word at the end, in its order.', 'If one word is empty, the result is the other word.'],
      'Return the new string. It holds every letter of both words exactly once.',
    ],
    input: [['word1', 'string', 'the word that gives the first letter'], ['word2', 'string', 'the word that gives the second letter']],
    output: ['string', 'the letters of both words, taken in turn'],
    limits: ['0 ≤ word1.length, word2.length ≤ 100', 'Both words hold only small letters a to z.'],
    fits: d => [d.word1, d.word2].every(w => w.length <= 100 && /^[a-z]*$/.test(w)),
    notes: [
      'In turn we get a p, b q, c r. Then word1 is used up, and the rest of word2, "st", follows.',
      'In turn we get a p, b q. Then word2 is used up, and the rest of word1, "cd", follows.',
      'Both words have 2 letters, so they end together: a x, b y. Nothing is left to add.',
    ],
  },
  ask: 'Build one string from two words by taking letters in turn: first from word1, then from word2, and so on. When one word runs out, add the rest of the other word.',
  signals: ['Two inputs are read side by side, one item from each in turn.', 'The inputs can have different lengths, so one of them ends first.'],
  hints: ['What must the loop do when one word is finished but the other still has letters?', 'Keep one pointer for each word. In each round, a word gives a letter only if its pointer is still inside it.', 'Loop while either pointer is inside its word. In each round, add a letter of word1 if one is left. Then do the same for word2.'],
  idea: 'Each round takes at most one letter from each word, with word1 first, which is the order asked for. The two checks inside the loop also handle the leftover: the longer word keeps giving letters alone.',
  steps: ['Set i = 0 on word1 and j = 0 on word2, and start an empty list.', 'While i or j is still inside its word:', 'If i is inside word1, add word1[i] and move i.', 'If j is inside word2, add word2[j] and move j.', 'Join the list into a string.'],
  key: 'Take one letter from each word in turn. When one word ends, keep taking from the other.',
  recap: ['Put one pointer on each word: start with the first word.', 'In every round: add a letter of word 1 if any is left, then a letter of word 2 if any is left.', 'Stop when both are finished: the leftover letters are already added.'],
  cx: 'O(m + n) time: each letter is added once; m and n are the lengths of the words. O(m + n) space: the answer holds every letter.',
  traps: ['Looping while both pointers are inside. That stops at the shorter word and loses the leftover.', 'Writing else before the second check. Then word2 gives nothing until word1 is used up: "ab" and "xy" give "abxy".', 'Reading past the end of the shorter word. When a string is built with +, JavaScript then adds "undefined".'],
  follow: 'With k words in place of two, loop over a column index and take that letter from every word that is long enough. The same idea zips k lists.',
  fn: 'mergeAlternately',
  code: [
    'function mergeAlternately(word1, word2) {',
    '  const out = [];',
    '  let i = 0, j = 0;',
    '  while (i < word1.length || j < word2.length) {',
    '    if (i < word1.length) out.push(word1[i++]);    // one letter from word1, if any is left',
    '    if (j < word2.length) out.push(word2[j++]);    // then one from word2',
    '  }',
    "  return out.join('');",
    '}',
  ],
  call: (f, d) => f(d.word1, d.word2),
  presets: [{ word1: 'abc', word2: 'pqrst' }, { word1: 'abcd', word2: 'pq' }, { word1: 'ab', word2: 'xy' }],
  gen: () => { const str = (n, set) => Array.from({ length: n }, () => pick(set)).join(''); return { word1: str(1 + Math.floor(Math.random() * 5), ['a', 'b', 'c', 'd']), word2: str(1 + Math.floor(Math.random() * 5), ['p', 'q', 'r', 's']) }; },
  tests: [[{ word1: 'abc', word2: 'pqr' }, 'apbqcr'], [{ word1: 'ab', word2: 'pqrs' }, 'apbqrs'], [{ word1: 'abcd', word2: 'pq' }, 'apbqcd'], [{ word1: 'a', word2: 'b' }, 'ab'], [{ word1: '', word2: 'xy' }, 'xy'], [{ word1: 'xyz', word2: '' }, 'xyz'], [{ word1: '', word2: '' }, '']],
  brute: d => Array.from({ length: Math.max(d.word1.length, d.word2.length) }, (_, k) => d.word1.charAt(k) + d.word2.charAt(k)).join(''),
  run(d) {
    const a = d.word1, b = d.word2, F = [], s = rec(F), out = []; let i = 0, j = 0;
    const show = () => [row('word1', a.split(''), { cls: x => (x < i ? 'pre' : x === i ? 'on' : ''), ptrs: [{ n: 'i', i, c: 'p1' }] }), row('word2', b.split(''), { cls: x => (x < j ? 'pre' : x === j ? 'on' : ''), ptrs: [{ n: 'j', i: j, c: 'p2' }] }), L('out', out)];
    const vars = () => [['i', i], ['j', j]];
    s(3, 'i reads word1 and j reads word2. out is empty.', show(), vars());
    while (i < a.length || j < b.length) {
      const x = i < a.length ? a[i] : null, y = j < b.length ? b[j] : null;
      const ask = { ask: x !== null && y !== null
        ? { q: `A new round: word1[${i}] is "${x}" and word2[${j}] is "${y}". What is added to out in this round?`, right: `"${x}" and then "${y}"`, wrong: x === y ? [`"${x}" alone`, 'Nothing: the loop has stopped'] : [`"${y}" and then "${x}", the other way`, `"${x}" alone`] }
        : { q: `${x === null ? 'word1' : 'word2'} has no letters left. ${x === null ? 'word2' : 'word1'} still has "${x === null ? y : x}". What happens in this round?`, right: `"${x === null ? y : x}" alone is added`, wrong: ['Nothing: the loop has stopped', 'An error: one word is used up'] } };
      if (x !== null) { out.push(a[i++]); s(5, `word1 still has letters. Add "${x}" and move i to ${i}.${i === a.length ? ' word1 is used up now.' : ''}`, show(), vars(), ask); }
      if (y !== null) { out.push(b[j++]); s(6, `${x === null ? 'word1 is used up, so it gave nothing. ' : ''}word2 still has letters. Add "${y}" and move j to ${j}.${j === b.length ? ' word2 is used up now.' : ''}`, show(), vars(), x === null ? ask : {}); }
    }
    s(8, `Both words are used up. Join out: "${out.join('')}".`, show(), [], { end: true });
    F.res = out.join(''); return F;
  },
});
})();
