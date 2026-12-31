// Sliding window, part 3: windows of fixed size, and "exactly k = at most k minus at most k − 1".
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/sw-3.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : ['Nothing changes']; };
// The array with the window left..right marked. left may be one past right (an empty window).
const win = (nums, left, right) => A('nums', nums, {
  cls: x => (x === right ? 'on' : x >= left && x < right ? 'sel' : x < left ? 'out' : ''),
  ptrs: (left < nums.length && left >= 0 ? [{ n: 'left', i: left, c: 'p2' }] : []).concat(right >= 0 && right < nums.length ? [{ n: 'right', i: right, c: 'p1' }] : []),
});

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 239, anim: 'wmax',
  full: {
    text: [
      'You get an array of whole numbers called nums and a number k. A window covers k neighbours of the array. It starts at the left end and moves one position to the right at a time, until it reaches the right end.',
      'For every position of the window, write down the largest value it covers. Return these values in the order of the positions, from left to right.',
      ['Only complete windows count, so the answer has nums.length − k + 1 values.', 'If the largest value stands in the window more than once, it is still written down once for that window.', 'When k equals the length of the array, there is only one window.'],
    ],
    input: [['nums', 'number[]', 'the values; they may be negative'], ['k', 'number', 'how many neighbours the window covers']],
    output: ['number[]', 'the largest value of each window, from left to right'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '−10⁴ ≤ nums[i] ≤ 10⁴', '1 ≤ k ≤ nums.length'],
    fits: d => d.a.length >= 1 && d.a.length <= 1e5 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e4) && Number.isInteger(d.k) && d.k >= 1 && d.k <= d.a.length,
    notes: [
      'The five windows are [1, 3, −1], [3, −1, −3], [−1, −3, 2], [−3, 2, 5] and [2, 5, 4]. Their largest values are 3, 3, 2, 5 and 5.',
      'The values only fall, so in each window of 2 the first value is the largest.',
      'k is as long as the array, so there is one window. Its largest value is 5. It appears twice but is written once.',
    ],
  },
  ask: 'A window of size k moves over an array from left to right, one step at a time. Return the largest value inside the window at every position.',
  signals: ['You need the maximum or minimum of every window of a fixed size.', 'A running sum does not help: when the maximum leaves, you must know the next largest value.'],
  hints: ['When a big value enters the window, can a smaller value that entered before it ever be the maximum again?', 'No. The smaller value also leaves first. So you can throw it away the moment the bigger one arrives.', 'Keep indexes in a deque with values going down. Pop smaller values from the back, push i, drop the front when it is outside the window. The front is the maximum.'],
  idea: 'A value that is older and not larger than a new value can never win again, so it is removed. What stays is in decreasing order, and the front is the largest value still inside the window.',
  steps: ['Keep a deque of indexes. Their values decrease from front to back.', 'For each i: pop from the back while the value there is ≤ a[i].', 'Push i at the back.', 'If the front index is ≤ i − k, it left the window. Move the head forward.', 'From i = k − 1 on, the value at the front is the answer for this window.'],
  key: 'A value that is older and not larger than the new one can never be the maximum again.',
  recap: ['Keep a queue of indexes: their values go down from front to back.', 'New value comes: remove smaller or equal values from the back, then add it.', 'Front is too old: remove it when it has left the window.', 'Read the front: it is the maximum of this window.'],
  cx: 'O(n) time: each index is pushed once and popped at most once. O(k) space with a real deque: it holds at most k + 1 indexes, because i is pushed before the old front is dropped. With a head index, the array behind it can grow to n.',
  traps: ['Storing values instead of indexes while popping equal values. For [5, 5, 2] with k = 2 the first 5 is popped. When its place leaves the window, comparing values removes the second 5 by mistake.', 'Popping with "if" instead of "while". One new value can beat several values at the back, and all of them must go.', 'Writing the first answer at i = k instead of i = k − 1.'],
  follow: 'A max heap of pairs also works in O(n log n): pop the top while its index is outside the window. They may also ask why the code moves head and does not call shift: shift can move every item behind the front.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 643,
  full: {
    text: [
      'You get an array of whole numbers called nums and a number k. Look at every subarray of exactly k values. A subarray is one unbroken piece of the array.',
      'The average of a piece is the sum of its values divided by k. Return the largest average of all these pieces.',
      ['The piece must have exactly k values, not more and not fewer.', 'The values may be negative, so the answer may be negative too.', 'The answer does not have to be a whole number, so do not round it. A difference of less than 0.000001 is accepted.'],
    ],
    input: [['nums', 'number[]', 'the values; they may be negative'], ['k', 'number', 'how many values each piece has']],
    output: ['number', 'the largest average of a piece with k values'],
    limits: ['1 ≤ k ≤ nums.length ≤ 10⁵', '−10⁴ ≤ nums[i] ≤ 10⁴'],
    fits: d => d.nums.length <= 1e5 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1e4) && Number.isInteger(d.k) && d.k >= 1 && d.k <= d.nums.length,
    notes: [
      'The piece 12, −5, −6, 50 has the sum 51. Divided by 4, that is 12.75. The other two pieces have the sums 2 and 42.',
      'The last two values make 7 + 3 = 10, and 10 / 2 = 5. Every other pair of neighbours has a smaller sum.',
      'k is 1, so each value is a piece of its own. The largest value is −1.',
    ],
  },
  ask: 'Look at every block of exactly k neighbouring values in an array. Return the largest average that any such block has.',
  signals: ['The words "subarray of length k": the size never changes.', 'Two neighbouring windows share k − 1 values, so most of the work can be reused.'],
  hints: ['The length k is fixed. Which is easier to compare between windows: the average or the sum?', 'The next window loses one value on the left and gains one on the right. Everything between stays.', 'Add up the first k values. Then for each next index, add the new value and subtract the value k places back. Keep the largest sum and divide it by k at the end.'],
  idea: 'Every window has the same length, so the largest sum gives the largest average. Moving the window by one changes the sum by two values only, so each window costs one step.',
  steps: ['Add up the first k values. That is the first window.', 'Set best to this sum.', 'For i from k to the end: add nums[i] and subtract nums[i − k].', 'If the sum is larger than best, keep it.', 'Return best divided by k.'],
  key: 'The window always has k values, so the biggest sum gives the biggest average.',
  recap: ['Add the first k values: this is the first window.', 'Slide by one: add the new value and subtract the one that leaves.', 'Keep the biggest sum: divide by k only at the end.'],
  cx: 'O(n) time: each value is added once and subtracted at most once. O(1) space: only the sum and the best sum are kept.',
  traps: ['Starting best at 0. All values can be negative, so start with the sum of the first window.', 'Subtracting nums[i − k + 1] instead of nums[i − k]: the value that leaves is k places behind the new one.', 'Using a single loop and comparing before k values are inside. The sum of a shorter piece can then win.'],
  follow: 'Maximum Average Subarray II allows any length of at least k. That needs binary search on the answer with prefix sums.',
  fn: 'findMaxAverage',
  code: [
    'function findMaxAverage(nums, k) {',
    '  let sum = 0;',
    '  for (let i = 0; i < k; i++) sum += nums[i];     // the first window',
    '  let best = sum;',
    '  for (let i = k; i < nums.length; i++) {',
    '    sum += nums[i] - nums[i - k];                 // one comes in, one goes out',
    '    if (sum > best) best = sum;',
    '  }',
    '  return best / k;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [1, 12, -5, -6, 50, 3], k: 4 }, { nums: [4, 2, 1, 7, 3], k: 2 }, { nums: [-3, -1, -4], k: 1 }],
  gen: () => { const n = 4 + Math.floor(Math.random() * 6); return { nums: R(n, -5, 9), k: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ nums: [1, 12, -5, -6, 50, 3], k: 4 }, 12.75], [{ nums: [5], k: 1 }, 5], [{ nums: [-3, -1, -4], k: 1 }, -1], [{ nums: [-1, -2, -3], k: 3 }, -2], [{ nums: [4, 2, 1, 7, 3], k: 2 }, 5]],
  brute: d => { let best = -Infinity; for (let st = 0; st + d.k <= d.nums.length; st++) best = Math.max(best, d.nums.slice(st, st + d.k).reduce((x, y) => x + y, 0)); return best / d.k; },
  same: DSA.same.approx,
  run(d) {
    const a = d.nums, k = d.k, F = [], s = rec(F), n = v => (v < 0 ? `(${v})` : String(v)); let sum = 0, best, bestAt = 0;
    const show = (i, out) => [A('nums', a, { cls: x => (x === out ? 'bad' : x === i && i >= k ? 'on' : x > i - k && x <= i ? 'sel' : ''), ptrs: [{ n: 'i', i, c: 'p1' }].concat(out >= 0 ? [{ n: 'i − k', i: out, c: 'p2' }] : []) }), A('best window so far', a.slice(bestAt, bestAt + k), { cls: () => 'hit' })];
    for (let i = 0; i < k; i++) sum += a[i];
    best = sum;
    s(3, k === 1 ? `k is 1, so the first window is the single value ${a[0]}: sum = ${sum}.` : `Add the first ${k} values: ${a.slice(0, k).map(n).join(' + ')} = ${sum}. This is the first window.`, show(k - 1, -1), [['k', k], ['sum', sum]]);
    s(4, `It is the only window seen so far, so best = ${best}. best holds a sum, not an average.`, show(k - 1, -1), [['sum', sum], ['best', best]]);
    for (let i = k; i < a.length; i++) {
      const old = sum; sum += a[i] - a[i - k];
      s(6, `${a[i]} comes in and ${a[i - k]} goes out: ${n(old)} + ${n(a[i])} − ${n(a[i - k])} = ${sum}.`, show(i, i - k), [['i', i], ['sum', sum], ['best', best]],
        i < k + 3 ? { ask: { q: `The window moves one step. ${a[i]} enters and ${a[i - k]} leaves. The old sum is ${old}. What is the new sum?`, right: String(sum), wrong: others(sum, [old + a[i], old - a[i - k], old + a[i] + a[i - k], sum + 1]) } } : {});
      const better = sum > best, was = best;
      if (better) { best = sum; bestAt = i - k + 1; }
      s(7, better ? `${sum} is larger than ${was}, so best = ${sum}.` : `${sum} is not larger than ${best}, so best stays.`, show(i, -1), [['i', i], ['sum', sum], ['best', best]]);
    }
    s(9, `The largest sum is ${best}. Divide by k = ${k}: the answer is ${+(best / k).toFixed(5)}.`, [A('nums', a, { cls: x => (x >= bestAt && x < bestAt + k ? 'hit' : '') })], [['best', best], ['k', k]], { end: true });
    F.res = best / k; return F;
  },
});

DSA.problem({
  num: 1456,
  full: {
    text: [
      'You get a string called s and a number k. Look at every substring of s that has exactly k letters, and count its vowels. Return the largest of these counts.',
      ['A substring is one unbroken piece of the string.', 'The vowels are a, e, i, o and u. The letter y is not a vowel.', 'If a vowel appears several times in the piece, each copy counts.', 'If s has no vowel, the answer is 0.'],
    ],
    input: [['s', 'string', 'lowercase letters only'], ['k', 'number', 'how many letters each piece has']],
    output: ['number', 'the largest number of vowels in a piece of k letters'],
    limits: ['1 ≤ s.length ≤ 10⁵', 's uses only the lowercase letters a to z.', '1 ≤ k ≤ s.length'],
    fits: d => d.s.length <= 1e5 && /^[a-z]+$/.test(d.s) && Number.isInteger(d.k) && d.k >= 1 && d.k <= d.s.length,
    notes: [
      'The piece "iii" has 3 vowels. A piece of 3 letters cannot have more.',
      '"lee", "eet" and "ode" have 2 vowels each. No piece of 3 letters has three.',
      '"rhythms" has none of the letters a, e, i, o and u, so every piece has 0 vowels.',
    ],
  },
  ask: 'Given a string of small letters and a number k, look at every piece of k letters in a row. Return the largest number of vowels (a, e, i, o, u) that one piece holds.',
  signals: ['Every substring has the same given length k.', 'The thing to count changes by at most one when a letter enters or leaves.'],
  hints: ['Counting the vowels of every piece from the start repeats a lot of work. What do two neighbouring pieces share?', 'They share all letters but two. Only the letter that enters and the letter that leaves can change the count.', 'Count the vowels in the first k letters. Then slide: add 1 if the new letter is a vowel, subtract 1 if the letter k places back is a vowel. Keep the largest count.'],
  idea: 'The count for a window depends only on its letters. The next window differs by one letter in and one letter out, so two small checks keep the count exact for every window.',
  steps: ['Count the vowels in the first k letters.', 'Set best to that count.', 'For i from k to the end: if s[i] is a vowel, add 1.', 'If s[i − k] is a vowel, subtract 1.', 'Keep the larger of best and the count.'],
  key: 'Slide a window of k letters. Only the letter that comes in and the one that leaves can change the count.',
  recap: ['Count the vowels in the first k letters: this is the first best.', 'Slide by one: add 1 if the new letter is a vowel, take 1 away if the leaving one is.', 'Keep the highest count: that is the answer.'],
  cx: 'O(n) time: each letter enters the window once and leaves at most once. O(1) space: only two counts are kept.',
  traps: ['Updating best after the new letter comes in but before the old letter goes out. At that moment the count covers k + 1 letters.', 'Removing s[i − k + 1] instead of s[i − k]. The letter that leaves stands k places behind the new one, not k − 1.', 'Forgetting to count the first window before the sliding loop starts.'],
  follow: 'You can stop early when best reaches k, because no window can hold more. Finding anagrams (438) uses the same window with 26 counts in place of one.',
  fn: 'maxVowels',
  code: [
    'function maxVowels(s, k) {',
    "  const isVowel = c => 'aeiou'.includes(c);",
    '  let count = 0;',
    '  for (let i = 0; i < k; i++) if (isVowel(s[i])) count++;   // the first window',
    '  let best = count;',
    '  for (let i = k; i < s.length; i++) {',
    '    if (isVowel(s[i])) count++;          // the letter that comes in',
    '    if (isVowel(s[i - k])) count--;      // the letter that goes out',
    '    best = Math.max(best, count);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.s, d.k),
  presets: [{ s: 'abciiidef', k: 3 }, { s: 'leetcode', k: 3 }, { s: 'rhythms', k: 4 }],
  gen: () => { const n = 4 + Math.floor(Math.random() * 6); return { s: Array.from({ length: n }, () => pick(['a', 'e', 'i', 'o', 'u', 'b', 'c', 'd', 't', 'r', 's'])).join(''), k: 1 + Math.floor(Math.random() * Math.min(n, 5)) }; },
  tests: [[{ s: 'abciiidef', k: 3 }, 3], [{ s: 'aeiou', k: 2 }, 2], [{ s: 'leetcode', k: 3 }, 2], [{ s: 'rhythms', k: 4 }, 0], [{ s: 'a', k: 1 }, 1], [{ s: 'z', k: 1 }, 0], [{ s: 'abe', k: 3 }, 2], [{ s: 'tryhard', k: 4 }, 1]],
  brute: d => { let best = 0; for (let st = 0; st + d.k <= d.s.length; st++) best = Math.max(best, (d.s.substr(st, d.k).match(/[aeiou]/g) || []).length); return best; },
  run(d) {
    const str = d.s, k = d.k, F = [], s = rec(F), isV = c => 'aeiou'.includes(c); let count = 0, best, bestAt = 0;
    const show = (i, out) => [A('s (vowels are marked)', str.split(''), { cls: x => (x === out ? 'bad' : x > i - k && x <= i ? (isV(str[x]) ? 'hit' : 'sel') : isV(str[x]) ? 'r2' : ''), ptrs: [{ n: 'i', i, c: 'p1' }].concat(out >= 0 ? [{ n: 'i − k', i: out, c: 'p2' }] : []) })];
    for (let i = 0; i < k; i++) if (isV(str[i])) count++;
    s(4, `The first window is "${str.slice(0, k)}". It holds ${plural(count, 'vowel')}.`, show(k - 1, -1), [['k', k], ['count', count]]);
    best = count;
    s(5, `It is the only window seen so far, so best = ${best}.`, show(k - 1, -1), [['count', count], ['best', best]]);
    for (let i = k; i < str.length; i++) {
      const inV = isV(str[i]), outV = isV(str[i - k]), after = count + (inV ? 1 : 0) - (outV ? 1 : 0);
      if (inV) count++;
      const ask = i < k + 3 ? { ask: { q: `"${str[i]}" came in and count is ${count}. Now "${str[i - k]}" at index ${i - k} leaves the window. What is count after that?`, right: String(after), wrong: others(after, [count, count + 1, count - 1].filter(x => x >= 0)) } } : {};
      s(7, inV ? `"${str[i]}" comes in and is a vowel: count = ${count}.` : `"${str[i]}" comes in. It is not a vowel, so count stays ${count}.`, show(i, -1), [['i', i], ['count', count], ['best', best]]);
      if (outV) count--;
      s(8, outV ? `"${str[i - k]}" at index ${i - k} goes out and is a vowel: count = ${count}.` : `"${str[i - k]}" at index ${i - k} goes out. It is not a vowel, so count stays ${count}.`, show(i, i - k), [['i', i], ['count', count], ['best', best]], ask);
      const was = best; if (count > best) { best = count; bestAt = i - k + 1; }
      s(9, best > was ? `The window "${str.slice(i - k + 1, i + 1)}" has ${plural(count, 'vowel')}. That beats ${was}, so best = ${best}.` : `The window "${str.slice(i - k + 1, i + 1)}" has ${plural(count, 'vowel')}. best stays ${best}.`, show(i, -1), [['i', i], ['count', count], ['best', best]]);
    }
    s(11, best ? `The best window is "${str.slice(bestAt, bestAt + k)}" with ${plural(best, 'vowel')}. Return ${best}.` : 'No window holds a vowel. Return 0.', [A('s', str.split(''), { cls: x => (best && x >= bestAt && x < bestAt + k ? 'hit' : '') })], [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 992,
  full: {
    text: [
      'You get an array of positive whole numbers called nums and a number k. Count the subarrays that hold exactly k different values.',
      ['A subarray is one unbroken piece of the array with at least one value.', 'A value may appear several times in a piece, but it counts as one different value. The piece 1, 2, 1 holds 2 different values.', 'Pieces with fewer or more than k different values do not count.', 'Two pieces are different when they start or end at a different index, even if they hold the same values.', 'If no piece works, return 0.'],
    ],
    input: [['nums', 'number[]', 'positive whole numbers'], ['k', 'number', 'how many different values a piece must hold']],
    output: ['number', 'how many subarrays hold exactly k different values'],
    limits: ['1 ≤ nums.length ≤ 2 × 10⁴', '1 ≤ nums[i] ≤ nums.length', '1 ≤ k ≤ nums.length'],
    fits: d => { const n = d.nums.length; return n >= 1 && n <= 2e4 && d.nums.concat(d.k).every(v => Number.isInteger(v) && v >= 1 && v <= n); },
    notes: [
      'Four pieces of length 2 work: [1, 2], [2, 1], [1, 2] again and [2, 3]. So do [1, 2, 1], [2, 1, 2] and [1, 2, 1, 2]. That makes 7.',
      'Three pieces hold exactly 3 different values: [1, 2, 1, 3], [2, 1, 3] and [1, 3, 4].',
      'Every piece holds only the value 2, so every piece counts. There are 3 of length 1, 2 of length 2 and 1 of length 3.',
    ],
  },
  ask: 'Count the subarrays of an array that hold exactly k different values. A subarray is a block of neighbours, and the same value may appear in it many times.',
  signals: ['Count subarrays with "exactly k" of something.', 'The "at most k" version is easy with a window, because shrinking a valid window keeps it valid.'],
  hints: ['A window for "exactly k" has no safe rule for when to shrink. Which easier question does have one?', 'With "at most k different values", every shorter window is also fine. And exactly k means at most k, but not at most k − 1.', 'Write a function that counts windows with at most a given limit: for each right end, shrink until valid, then add right − left + 1. Call it with k and k − 1 and subtract.'],
  idea: 'Removing values from the front never adds a different value. So every start from left to right is good under "at most". A start before left broke the limit, and a longer piece breaks it too. That makes right − left + 1 good starts. A window with at most k different values has either exactly k or at most k − 1. So subtracting the second count leaves exactly k.',
  steps: ['Write atMost with a limit: a map of counts, left = 0, total = 0.', 'For each right: add nums[right] to the map.', 'While the map holds more than limit values, remove nums[left] and move left.', 'Add right − left + 1 to total: one subarray for each start from left to right.', 'The answer is atMost for k minus atMost for k − 1.'],
  key: '"Exactly k different" is "at most k different" minus "at most k − 1 different".',
  recap: ['Write one helper: count the pieces with at most a given number of different values.', 'Keep counts in a map: shrink from the left while there are too many different values.', 'Add the window length: it is the number of good pieces that end here.', 'Call it twice: the result for k minus the result for k − 1.'],
  cx: 'O(n) time: two passes, and each pointer only moves forward. O(k) space: the map never holds more than k + 1 different values.',
  traps: ['Lowering a count to 0 but leaving the key in the map. The size then never falls, so the while loop runs forever.', 'Adding 1 per right end instead of right − left + 1. That counts only the longest window.', 'Using one window for "exactly k" and adding 1 for it. For one right end, many starts can be valid, and a single left pointer finds only one of them.'],
  follow: 'A one-pass version keeps two left pointers, one for each limit, and adds the gap between them. They may also ask the same question for exactly k odd numbers (1248).',
  fn: 'subarraysWithKDistinct',
  code: [
    'function subarraysWithKDistinct(nums, k) {',
    '  const atMost = limit => {',
    '    const count = new Map();',
    '    let left = 0, total = 0;',
    '    for (let right = 0; right < nums.length; right++) {',
    '      count.set(nums[right], (count.get(nums[right]) || 0) + 1);',
    '      while (count.size > limit) {              // too many different values',
    '        const v = nums[left++];',
    '        if (count.get(v) === 1) count.delete(v);',
    '        else count.set(v, count.get(v) - 1);',
    '      }',
    '      total += right - left + 1;                // every start from left to right',
    '    }',
    '    return total;',
    '  };',
    '  return atMost(k) - atMost(k - 1);',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [1, 2, 1, 2, 3], k: 2 }, { nums: [1, 2, 1, 3, 4], k: 3 }, { nums: [2, 2, 2], k: 1 }],
  gen: () => ({ nums: R(4 + Math.floor(Math.random() * 4), 1, 4), k: 1 + Math.floor(Math.random() * 3) }),
  tests: [[{ nums: [1, 2, 1, 2, 3], k: 2 }, 7], [{ nums: [1, 2, 1, 3, 4], k: 3 }, 3], [{ nums: [1], k: 1 }, 1], [{ nums: [1, 1, 1], k: 1 }, 6], [{ nums: [1, 2], k: 2 }, 1], [{ nums: [1, 2, 3], k: 1 }, 3], [{ nums: [1, 1], k: 2 }, 0]],
  brute: d => { let c = 0; for (let i = 0; i < d.nums.length; i++) for (let j = i; j < d.nums.length; j++) if (new Set(d.nums.slice(i, j + 1)).size === d.k) c++; return c; },
  run(d) {
    const a = d.nums, k = d.k, F = [], s = rec(F), done = [];
    const atMost = (limit, asks) => {
      const count = new Map(); let left = 0, total = 0, right = -1, pending = null;
      const what = `at most ${limit} different`;
      const show = () => [win(a, left, right), L('count (value: how many in the window)', [...count].map(([v, c]) => `${v}: ${c}`)), L('results', done.concat([`${what}: ${total} so far`]))];
      const vars = () => [['limit', limit], ['left', left], ['right', Math.max(right, 0)], ['total', total]];
      const take = () => { const x = pending ? { ask: pending } : {}; pending = null; return x; };
      s(4, `Pass with limit ${limit}: count the subarrays that hold ${what} ${limit === 1 ? 'value' : 'values'}. The window is empty and total = 0.`, show(), vars());
      for (right = 0; right < a.length; right++) {
        count.set(a[right], (count.get(a[right]) || 0) + 1);
        s(6, `${a[right]} at index ${right} joins the window. It now holds ${plural(count.size, 'different value')}: ${[...count.keys()].join(', ')}.`, show(), vars());
        if (asks && right < 5) pending = { q: `The window holds ${plural(count.size, 'different value')} and the limit is ${limit}. What happens next?`, right: count.size > limit ? 'Remove the value at left' : `Add ${right - left + 1} to total`, wrong: [count.size > limit ? `Add ${right - left + 1} to total` : 'Remove the value at left', 'Start a new window at right'] };
        while (count.size > limit) {
          const v = a[left++];
          if (count.get(v) === 1) { count.delete(v); s(9, `${count.size + 1} is more than ${limit}. Remove ${v} at index ${left - 1}. It was the last ${v}, so its key is deleted. Now ${count.size} different.`, show(), vars(), take()); }
          else { count.set(v, count.get(v) - 1); s(10, `${count.size} is more than ${limit}. Remove ${v} at index ${left - 1}. Another ${v} is still inside, so the window still holds ${count.size} different.`, show(), vars(), take()); }
        }
        const add = right - left + 1; total += add;
        s(12, add ? `The window is valid: ${count.size} different, limit ${limit}. Every start from ${left} to ${right} gives a good subarray ending at index ${right}: add ${add}. total = ${total}.` : `The window is empty, so no subarray ends at index ${right}. total stays ${total}.`, show(), vars(), take());
      }
      right = a.length - 1;
      s(14, `The pass is over. ${total} ${total === 1 ? 'subarray holds' : 'subarrays hold'} ${what} ${limit === 1 ? 'value' : 'values'}.`, [A('nums', a, { cls: () => 'pre' }), L('results', done.concat([`${what}: ${total}`]))], [['limit', limit], ['total', total]]);
      done.push(`${what}: ${total}`);
      return total;
    };
    const hi = atMost(k, true), lo = atMost(k - 1, false), res = hi - lo;
    s(16, `Exactly ${k} = at most ${k} minus at most ${k - 1}: ${hi} − ${lo} = ${res}.`, [A('nums', a, { cls: () => 'pre' }), L('results', done.concat([`exactly ${k} different: ${res}`]))], [['k', k], ['answer', res]], { end: true, ask: { q: `At most ${k} gave ${hi}. At most ${k - 1} gave ${lo}. How many subarrays hold exactly ${plural(k, 'different value')}?`, right: String(res), wrong: others(res, [hi + lo, hi, lo, res + 1]) } });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 1248,
  full: {
    text: [
      'You get an array of positive whole numbers called nums and a number k. Count the subarrays that hold exactly k odd numbers.',
      ['A subarray is one unbroken piece of the array with at least one value.', 'A piece may hold any number of even values.', 'Each odd number counts, even if the same number appears again.', 'Two pieces are different when they start or end at a different index.', 'If no piece works, return 0.'],
    ],
    input: [['nums', 'number[]', 'positive whole numbers'], ['k', 'number', 'how many odd numbers a piece must hold']],
    output: ['number', 'how many subarrays hold exactly k odd numbers'],
    limits: ['1 ≤ nums.length ≤ 5 × 10⁴', '1 ≤ nums[i] ≤ 10⁵', '1 ≤ k ≤ nums.length'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 5e4 && d.nums.every(v => Number.isInteger(v) && v >= 1 && v <= 1e5) && Number.isInteger(d.k) && d.k >= 1 && d.k <= d.nums.length,
    notes: [
      'Two pieces hold exactly 3 odd numbers: the first four values and the last four values. The whole array holds 4.',
      'With the first 1, a piece can start at 2 places and end at 3 places, which makes 6. With the second 1, it can start at 3 places and end at 2, which makes 6 more.',
      'All values are even, so no piece holds an odd number.',
    ],
  },
  ask: 'Given an array of positive whole numbers, count the subarrays that contain exactly k odd numbers. A subarray is a block of neighbouring values.',
  signals: ['Count subarrays with "exactly k" odd numbers.', 'Only odd or even matters, so each value acts like a 1 or a 0.'],
  hints: ['Even numbers at the two ends of a window do not change its odd count, so many windows share one count. Can a single window find them all?', 'Count an easier thing: windows with at most some limit of odd numbers. A shorter window never has more odd numbers.', 'For each right end, move left until the window has at most limit odd numbers, then add right − left + 1. Do this for k and for k − 1 and subtract the totals.'],
  idea: 'Removing values from the front never adds an odd number. So every start from left to right is good under "at most". A start before left broke the limit, and a longer piece breaks it too. That makes right − left + 1 good starts. A window with at most k odd numbers has either exactly k or at most k − 1. So subtracting the second count leaves exactly k.',
  steps: ['Write atMost with a limit: left = 0, odd = 0, total = 0.', 'For each right: if nums[right] is odd, add 1 to odd.', 'While odd is above the limit: if nums[left] is odd, subtract 1. Move left.', 'Add right − left + 1 to total.', 'The answer is atMost for k minus atMost for k − 1.'],
  key: '"Exactly k" is "at most k" minus "at most k − 1".',
  recap: ['Write one helper: count the pieces with at most a given number of odd values.', 'Grow to the right: when there are too many odd values, shrink from the left.', 'Add the window length: it is the number of good pieces that end here.', 'Call it twice: the result for k minus the result for k − 1.'],
  cx: 'O(n) time: two passes, and in each one left only moves forward. O(1) space: a few counters and no map.',
  traps: ['Using one window for "exactly k" and adding 1 for it. Even values at both ends give many windows with the same odd count, and one left pointer finds only one.', 'Adding 1 per right end instead of right − left + 1. Every start from left to right gives its own subarray.', 'Lowering odd for an odd value at left but not moving left past it. The value is still in the window but no longer counted.'],
  follow: 'Another O(n) way: turn odd into 1 and even into 0, then count subarrays with sum k using prefix sums and a map (560). It needs O(n) space.',
  fn: 'numberOfSubarrays',
  code: [
    'function numberOfSubarrays(nums, k) {',
    '  const atMost = limit => {',
    '    let left = 0, odd = 0, total = 0;',
    '    for (let right = 0; right < nums.length; right++) {',
    '      if (nums[right] % 2 === 1) odd++;',
    '      while (odd > limit) {                     // too many odd numbers',
    '        if (nums[left] % 2 === 1) odd--;',
    '        left++;',
    '      }',
    '      total += right - left + 1;                // every start from left to right',
    '    }',
    '    return total;',
    '  };',
    '  return atMost(k) - atMost(k - 1);',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [1, 1, 2, 1, 1], k: 3 }, { nums: [2, 1, 2, 2, 1, 2], k: 1 }, { nums: [2, 4, 6], k: 1 }],
  gen: () => ({ nums: R(4 + Math.floor(Math.random() * 5), 1, 9), k: 1 + Math.floor(Math.random() * 3) }),
  tests: [[{ nums: [1, 1, 2, 1, 1], k: 3 }, 2], [{ nums: [2, 4, 6], k: 1 }, 0], [{ nums: [2, 2, 2, 1, 2, 2, 1, 2, 2, 2], k: 2 }, 16], [{ nums: [1], k: 1 }, 1], [{ nums: [2], k: 1 }, 0], [{ nums: [2, 1, 2, 2, 1, 2], k: 1 }, 12], [{ nums: [1, 2, 1], k: 3 }, 0]],
  brute: d => { let c = 0; for (let i = 0; i < d.nums.length; i++) for (let j = i; j < d.nums.length; j++) if (d.nums.slice(i, j + 1).filter(x => x & 1).length === d.k) c++; return c; },
  run(d) {
    const a = d.nums, k = d.k, F = [], s = rec(F), done = [], quiet = a.length > 7;
    const atMost = (limit, asks) => {
      let left = 0, odd = 0, total = 0, right = -1, pending = null;
      const what = `at most ${limit} odd`;
      const show = () => [win(a, left, right), A('odd or even', a.map(x => (x % 2 ? 'odd' : 'even')), { cls: x => (x >= left && x <= right ? (a[x] % 2 ? 'hit' : 'sel') : x < left ? 'out' : '') }), L('results', done.concat([`${what}: ${total} so far`]))];
      const vars = () => [['limit', limit], ['left', left], ['right', Math.max(right, 0)], ['odd', odd], ['total', total]];
      const take = () => { const x = pending ? { ask: pending } : {}; pending = null; return x; };
      s(3, `Pass with limit ${limit}: count the subarrays with ${what} ${limit === 1 ? 'number' : 'numbers'}. The window is empty and total = 0.`, show(), vars());
      for (right = 0; right < a.length; right++) {
        const isOdd = a[right] % 2 === 1;
        if (isOdd) odd++;
        if (isOdd || !quiet) s(5, isOdd ? `${a[right]} at index ${right} is odd: odd = ${odd}. ${odd > limit ? `That is above the limit ${limit}.` : `The limit ${limit} allows that.`}` : `${a[right]} at index ${right} is even, so odd stays ${odd}, within the limit ${limit}.`, show(), vars());
        if (asks && right < 5 && (isOdd || !quiet)) pending = { q: `The window has ${plural(odd, 'odd number')} and the limit is ${limit}. What happens next?`, right: odd > limit ? 'Move left forward' : `Add ${right - left + 1} to total`, wrong: [odd > limit ? `Add ${right - left + 1} to total` : 'Move left forward', 'Set odd back to 0'] };
        while (odd > limit) {
          const v = a[left], was = odd;
          if (v % 2 === 1) odd--;
          left++;
          s(8, v % 2 === 1 ? `${was} is more than ${limit}. ${v} at index ${left - 1} is odd and leaves: odd = ${odd}.` : `${was} is more than ${limit}. ${v} at index ${left - 1} is even and leaves, so odd is still ${odd}.`, show(), vars(), take());
        }
        const add = right - left + 1; total += add;
        s(10, add ? `The window is valid: ${odd} odd, limit ${limit}. Every start from ${left} to ${right} gives a good subarray ending at index ${right}: add ${add}. total = ${total}.` : `The window is empty, so no subarray ends at index ${right}. total stays ${total}.`, show(), vars(), take());
      }
      right = a.length - 1;
      s(12, `The pass is over. ${total} ${total === 1 ? 'subarray has' : 'subarrays have'} ${what} ${limit === 1 ? 'number' : 'numbers'}.`, [A('nums', a, { cls: () => 'pre' }), L('results', done.concat([`${what}: ${total}`]))], [['limit', limit], ['total', total]]);
      done.push(`${what}: ${total}`);
      return total;
    };
    const hi = atMost(k, true), lo = atMost(k - 1, false), res = hi - lo;
    s(14, `Exactly ${k} = at most ${k} minus at most ${k - 1}: ${hi} − ${lo} = ${res}.`, [A('nums', a, { cls: () => 'pre' }), L('results', done.concat([`exactly ${k} odd: ${res}`]))], [['k', k], ['answer', res]], { end: true, ask: { q: `At most ${k} gave ${hi}. At most ${k - 1} gave ${lo}. How many subarrays have exactly ${plural(k, 'odd number')}?`, right: String(res), wrong: others(res, [hi + lo, hi, lo, res + 1]) } });
    F.res = res; return F;
  },
});
})();
