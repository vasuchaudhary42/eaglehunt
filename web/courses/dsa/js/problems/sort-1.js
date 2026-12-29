// Sorting and selection, part 1: sort first, a correct comparator, merge sort, and buckets.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/sort-1.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const shown = c => (c === ' ' ? '␣' : c);

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 274, anim: 'hidx',
  full: {
    text: [
      'You get an array called citations. Each value belongs to one paper of a researcher and says how many times other papers mention it.',
      'Find the h-index of the researcher. It is the largest number h for which this is true: at least h of the papers have h or more citations each.',
      ['The other papers may have any number of citations.', 'h can never be larger than the number of papers.', 'h can be 0, for example when no paper has any citation.', 'h does not have to be a value of the array.'],
      'Return h.',
    ],
    input: [['citations', 'number[]', 'the number of citations of each paper, in any order']],
    output: ['number', 'the h-index'],
    limits: ['1 ≤ citations.length ≤ 5000', '0 ≤ citations[i] ≤ 1000'],
    fits: d => d.c.length >= 1 && d.c.length <= 5000 && d.c.every(v => Number.isInteger(v) && v >= 0 && v <= 1000),
    notes: [
      'Five papers have 5 or more citations: 5, 9, 6, 8 and 5. For h = 6 we would need six papers with 6 or more, but only 9, 6 and 8 have that many.',
      'All three papers have 3 or more citations, so h = 3. There are only three papers, so h cannot be larger.',
      'No paper has even one citation. So h = 1 is not possible, and h is 0.',
    ],
  },
  ask: 'Each number is how many times one paper was cited. Find the largest h such that at least h papers have h or more citations each.',
  signals: ['The answer depends on how many values are at least some size, not on their positions.', 'The order of the input does not matter, so you are free to sort it.'],
  hints: ['The order of the papers does not matter. Which order would make "how many papers have at least this many citations" easy to read?', 'Sort from most cited to least cited. Then the paper at place k, counting from 1, tells you something about the first k papers.', 'After that sort, walk from the left. While the paper at place h + 1 has at least h + 1 citations, add 1 to h. Stop at the first paper that fails.'],
  idea: 'After sorting from most cited to least, the first k papers are the k best ones. If the paper at place k has at least k citations, all k of them do. If it has fewer, less than k papers reach k citations, so h = k is not possible. The values never rise while k grows, so once the test fails it never passes again.',
  steps: ['Sort the citations from largest to smallest.', 'Start with h = 0.', 'While index h is inside the array and its value is at least h + 1, add 1 to h.', 'Return h.'],
  key: 'Sort from most to least cited. Count while the paper still has as many citations as its place.',
  recap: ['Sort: the most cited paper comes first.', 'Walk with a place number: paper 1, paper 2, paper 3.', 'Citations are at least the place number: h grows by 1.', 'First paper that fails: stop. The later ones have even fewer citations.'],
  cx: 'O(n log n) time: the sort costs most, and the scan after it is only O(n). O(1) space besides the sort: h is a single number.',
  traps: ['Comparing with h instead of h + 1. Index h is paper number h + 1, so it needs h + 1 citations. With h, the input [0] gives 1.', 'Writing sort().reverse() with no comparator. JavaScript compares numbers as text, so 3 stands before 10. Then [3, 10, 10, 10] gives 4, not 3.', 'Returning the citations of the last paper that passed. For [10, 8, 9] that is 8, but the answer is the number of papers, 3.'],
  follow: 'They ask for O(n): count papers per citation number, with every count above n placed in bucket n. Then walk from n down and add the counts. Stop at the first h where the sum is at least h. If the input is already sorted (275), use binary search.',
});
DSA.problem({
  num: 179, anim: 'largestnum',
  full: {
    text: [
      'You get an array of whole numbers called nums. None of them is negative. Put them in an order so that, when you write them one after another without spaces, you get the largest possible number.',
      ['Use every number exactly once.', 'A number stays in one piece. You may not split or turn around its digits.', 'Return the result as a string, because it can be too long for a normal number type.', 'The result has no extra zeros in front. If all numbers are 0, the answer is "0" and not "00".'],
    ],
    input: [['nums', 'number[]', 'the numbers to put in order; a number may repeat']],
    output: ['string', 'the largest number that can be written with all of them'],
    limits: ['1 ≤ nums.length ≤ 100', '0 ≤ nums[i] ≤ 10⁹'],
    fits: d => d.a.length >= 1 && d.a.length <= 100 && d.a.every(v => Number.isInteger(v) && v >= 0 && v <= 1e9),
    notes: [
      'The order 9, 5, 34, 3, 30 gives 9534330. With 30 before 3, the end would be 303 and not 330, which is smaller.',
      'The two possible results are 102 and 210. The larger one has the 2 in front.',
      'Written one after another, the numbers give "00". Extra zeros are not allowed, so the answer is "0".',
    ],
  },
  ask: 'Arrange a list of non-negative whole numbers so that, written one after another, they form the largest possible number. Return it as a string.',
  signals: ['You must put items in the best order, and the usual "bigger first" rule gives a wrong answer.', 'The result is built by joining the items, so only the order between two neighbours matters.'],
  hints: ['Sorting from largest to smallest fails for 3 and 30. Which of the two should come first, and how can you tell?', 'For two numbers there are only two ways to join them. Write both and see which text is larger.', 'Turn the numbers into strings. Sort so that a comes before b when a + b is larger than b + a. Join the result. If it starts with 0, return "0".'],
  idea: 'For two neighbours, the better order is the one whose joined text is larger. The rule never goes in a circle. It gives the same order as repeating each number until all are equally long, and comparing those: 34, 33, 30 for 34, 3, 30. So sorting with it gives an order in which no swap of neighbours can help. Every other order still has two neighbours whose swap makes the text larger or keeps it equal.',
  steps: ['Turn every number into a string.', 'Sort with a comparator: a goes first when a + b is larger than b + a.', 'Join the strings.', 'If the first character is 0, all numbers were 0, so return "0".'],
  key: 'Join two numbers both ways and put the one first that makes the larger text.',
  recap: ['Turn the numbers into text: joining is then easy.', 'Sort with this rule: a comes before b if "ab" is larger than "ba".', 'Join everything: from first to last.', 'Starts with 0: all numbers were 0, so return "0".'],
  cx: 'O(n log n) time: the sort makes that many comparisons, and each one joins two short strings. O(n) space: every number is kept as text.',
  traps: ['Sorting by numeric value or by plain text order, largest first. Both put 30 before 3, but 330 is larger than 303.', 'Returning "00" when the input is all zeroes. The answer must be "0".', 'A comparator that returns only true or false. sort needs a negative number, zero or a positive number. In Node, true and false leave the order as it was.'],
  follow: 'They ask why the comparator is safe. It is transitive: if a goes before b and b before c, then a goes before c. The repeated numbers show why. Both joined strings have the same length, so comparing them as text is the same as comparing them as numbers.',
});
DSA.problem({
  num: 912, anim: 'msort',
  full: {
    text: [
      'You get an array of whole numbers called nums, in any order. Return its values sorted from small to large.',
      ['Do not call a ready-made sort function. The point is to write the sort yourself.', 'Equal values all stay in the result.', 'The method must take O(n log n) time for every input, also for one that is already sorted.', 'Try to use as little extra space as you can.'],
    ],
    input: [['nums', 'number[]', 'the values, in any order; they may be negative and may repeat']],
    output: ['number[]', 'all the values, sorted from small to large'],
    limits: ['1 ≤ nums.length ≤ 5 × 10⁴', '−5 × 10⁴ ≤ nums[i] ≤ 5 × 10⁴'],
    fits: d => d.a.length >= 1 && d.a.length <= 5e4 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 5e4),
    notes: [
      'All seven values are in the result, from the smallest, 3, to the largest, 82.',
      'All six values are in the result. The 1 is the smallest and the 8 is the largest.',
      'The 2 stands there twice, so it is also in the result twice.',
    ],
  },
  ask: 'Sort an array of whole numbers from smallest to largest. Do not call the built-in sort. The method must take O(n log n) time in every case.',
  signals: ['You must write the sort yourself, with a promised O(n log n) worst case.', 'Two sorted parts can be joined in one pass. That is the merge step.'],
  hints: ['One value alone is already sorted. How can two sorted pieces become one sorted piece quickly?', 'Look only at the front of each piece. The smaller of the two fronts is the smallest value left. Take it and repeat.', 'Start with runs of width 1. Merge neighbouring runs into runs of width 2, then 4, then 8. Stop when one run covers the whole array.'],
  idea: 'Merging two sorted runs gives one sorted run, because the smallest value left is always at the front of one of them. Each pass doubles the run length. After about log n passes, one run covers the whole array.',
  steps: ['Set the run width w to 1.', 'For each pair of neighbouring runs of width w, merge them.', 'To merge: copy both runs, then write back the smaller front value each time.', 'When one copy is used up, write back the rest of the other.', 'Double w and repeat while w is smaller than n.'],
  key: 'Merge small sorted runs into bigger sorted runs until one run is left.',
  recap: ['Start with runs of 1 value: one value is always sorted.', 'Merge neighbours: take the smaller front value of the two runs each time.', 'Double the run size: repeat until one run covers the whole array.'],
  cx: 'O(n log n) time: about log n passes over n values, whatever their order. O(n) space: each merge copies its two runs.',
  traps: ['Forgetting to copy the rest of the left run. Its values were written over, so they are lost: [2, 1] becomes [1, 1].', 'Starting k at 0 and not at lo. Every merged pair is then written to the front of the array.', 'Stopping when w reaches half of the array. The last merge is then missing: [2, 1, 3, 0] ends as [1, 2, 0, 3].'],
  follow: 'They ask why not quicksort: a bad pivot makes it O(n²), for example the first value as pivot in a sorted array. The top-down version with recursion is equally good. Heap sort gives O(n log n) with O(1) extra space.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 164,
  full: {
    text: [
      'You get an array of whole numbers called nums, in any order. Imagine that its values are sorted from small to large. Look at every two values that stand next to each other in that sorted order.',
      'Return the largest difference between two such neighbours.',
      ['Neighbours are meant in the sorted order, not in the array you get.', 'Equal values are neighbours too. Their difference is 0.', 'If there are fewer than two values, return 0.'],
      'Your method must take O(n) time and O(n) extra space. A normal sort takes O(n log n) time, so it does not keep this rule.',
    ],
    input: [['nums', 'number[]', 'the values, in any order; a value may repeat']],
    output: ['number', 'the largest difference between two neighbours in sorted order'],
    limits: ['0 ≤ nums.length ≤ 10⁵', '0 ≤ nums[i] ≤ 10⁹'],
    fits: d => d.nums.length <= 1e5 && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= 1e9),
    notes: [
      'Sorted, the values are 1, 3, 6, 9. The differences are 2, 3 and 3, so the largest is 3.',
      'Sorted, the values are 1, 3, 7, 18, 20. The differences are 2, 4, 11 and 2. The largest is 18 − 7 = 11.',
      'All values are equal, so every difference is 0.',
    ],
  },
  ask: 'Imagine an array of whole numbers in sorted order. Return the largest difference between two values that are next to each other there. Return 0 for fewer than two values. Use linear time and linear extra space.',
  signals: ['A question about sorted order, but sorting is not allowed because the time must be O(n).', 'Only the largest gap is wanted, not the sorted array itself.'],
  hints: ['There are n values between the smallest and the largest. Can all the gaps between neighbours be small at the same time?', 'The n − 1 gaps add up to largest minus smallest, so the biggest gap is at least the average gap. Two values closer than that can never be the answer.', 'Make buckets no wider than the average gap. Keep only the smallest and largest value of each bucket. The answer is a gap from the largest of one bucket to the smallest of the next bucket that has values.'],
  idea: 'The largest gap is at least the average gap, (hi − lo) / (n − 1). Buckets are no wider than that, and two values in one bucket differ by less than the width. So they are too close to be the answer. A width raised to 1 is safe too, because such a bucket holds only equal values. The answer must lie between two buckets, and for that only each bucket’s smallest and largest value matter.',
  steps: ['With fewer than two values, return 0. Find the smallest value lo and the largest value hi. If they are equal, return 0.', 'Set the bucket width to (hi − lo) / (n − 1), rounded down, and at least 1.', 'Put each value x into bucket (x − lo) / width, rounded down. Keep only the smallest and largest value of each bucket.', 'Walk the buckets in order and skip the empty ones.', 'For each bucket with values, compare its smallest value minus the largest value of the bucket before. Keep the biggest result.'],
  key: 'With buckets no wider than the average gap, the biggest gap must lie between two buckets.',
  recap: ['Find the smallest and the largest value: equal means the answer is 0.', 'Make the buckets: the width is the average gap, rounded down, and at least 1.', 'Keep two values per bucket: only its smallest and its largest.', 'Compare neighbours: smallest of this bucket minus largest of the one before. Skip empty buckets.'],
  cx: 'O(n) time: each value goes straight into its bucket, then one walk reads the buckets. O(n) extra space, for at most about 2n buckets.',
  traps: ['Measuring max minus min of each bucket. The answer lies between buckets: for [3, 6, 9, 1] this gives 0, not 3.', 'Not skipping empty buckets. The largest gap often jumps over one or more of them.', 'A bucket width of 0 when the values are close together. For [1, 1, 2] the code then divides by zero and crashes, so use at least 1.'],
  follow: 'The other accepted answer is radix sort: sort by each digit with counting sort, then scan neighbours. That is O(n × digits). Say why buckets fit: the full sorted order is never needed. In Node, Math.min(...nums) fails somewhat above 10⁵ values; use a loop there.',
  fn: 'maximumGap',
  code: [
    'function maximumGap(nums) {',
    '  const n = nums.length;',
    '  if (n < 2) return 0;',
    '  const lo = Math.min(...nums), hi = Math.max(...nums);',
    '  if (lo === hi) return 0;',
    '  const size = Math.max(1, Math.floor((hi - lo) / (n - 1)));   // width of one bucket',
    '  const count = Math.floor((hi - lo) / size) + 1;              // number of buckets',
    '  const mins = new Array(count).fill(Infinity);',
    '  const maxs = new Array(count).fill(-Infinity);',
    '  for (const x of nums) {',
    '    const b = Math.floor((x - lo) / size);     // the bucket of x',
    '    mins[b] = Math.min(mins[b], x);',
    '    maxs[b] = Math.max(maxs[b], x);',
    '  }',
    '  let best = 0, prev = maxs[0];',
    '  for (let b = 1; b < count; b++) {',
    '    if (mins[b] === Infinity) continue;        // empty bucket: skip it',
    '    best = Math.max(best, mins[b] - prev);     // gap between two buckets',
    '    prev = maxs[b];',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [3, 6, 9, 1] }, { nums: [1, 20, 3, 18, 7] }, { nums: [5, 5, 5] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), 1, pick([4, 9, 15, 30])) }),
  tests: [[{ nums: [3, 6, 9, 1] }, 3], [{ nums: [10] }, 0], [{ nums: [1, 10000000] }, 9999999], [{ nums: [5, 5, 5] }, 0], [{ nums: [1, 1, 1, 5] }, 4], [{ nums: [1, 3, 100] }, 97], [{ nums: [0, 2, 4, 6] }, 2], [{ nums: [7, 2] }, 5], [{ nums: [] }, 0], [{ nums: [1, 2, 3, 4, 5, 6, 8] }, 2], [{ nums: [100, 3, 2, 1] }, 97]],
  brute: d => { const a = d.nums.slice().sort((x, y) => x - y); let best = 0; for (let i = 1; i < a.length; i++) if (a[i] - a[i - 1] > best) best = a[i] - a[i - 1]; return best; },
  run(d) {
    const nums = d.nums.slice(), n = nums.length, F = [], s = rec(F);
    const arr = (cur, done) => A('nums', nums, { cls: i => (i === cur ? 'on' : i < done ? 'pre' : ''), ptrs: cur >= 0 && cur < n ? [{ n: 'x', i: cur, c: 'p1' }] : [] });
    if (n < 2) { s(3, `There ${n === 1 ? 'is only one value' : 'are no values'}, so there is no pair of neighbours. Return 0.`, [arr(-1, 0)], [['n', n]], { end: true }); F.res = 0; return F; }
    const lo = Math.min(...nums), hi = Math.max(...nums);
    s(4, `The smallest value is ${lo} and the largest is ${hi}. The ${plural(n - 1, 'gap')} between sorted neighbours add up to ${hi - lo}.`, [A('nums', nums, { cls: (i, v) => (v === lo || v === hi ? 'sel' : '') })], [['n', n], ['lo', lo], ['hi', hi]]);
    if (lo === hi) { s(5, `lo and hi are both ${lo}, so all values are equal. Every gap is 0.`, [arr(-1, n)], [['lo', lo], ['hi', hi]], { end: true }); F.res = 0; return F; }
    const size = Math.max(1, Math.floor((hi - lo) / (n - 1))), count = Math.floor((hi - lo) / size) + 1;
    const mins = new Array(count).fill(Infinity), maxs = new Array(count).fill(-Infinity);
    const cell = v => (v === Infinity || v === -Infinity ? '·' : v);
    const range = k => (size === 1 ? String(lo + k) : `${lo + k * size}–${lo + (k + 1) * size - 1}`);
    // on: the bucket being used now. from: the bucket whose max is prev. upto: buckets before it are done.
    const table = (on, from, upto) => G('buckets (the heading is the range of values; · means empty)', [
      mins.map((v, k) => ({ v: cell(v), c: k === on ? 'on' : k < upto ? 'pre' : '' })),
      maxs.map((v, k) => ({ v: cell(v), c: k === from ? 'r2' : k === on ? 'on' : k < upto ? 'pre' : '' })),
    ], { rh: ['min', 'max'], ch: mins.map((_, k) => `${k}: ${range(k)}`) });
    const avg = (hi - lo) / (n - 1), avgTxt = Number.isInteger(avg) ? String(avg) : avg.toFixed(2);
    s(6, `The average gap is ${hi - lo} / ${n - 1} = ${avgTxt}, so the largest gap is at least that. Bucket width ${size} keeps two values of one bucket closer than that.`, [arr(-1, 0)], [['lo', lo], ['hi', hi], ['size', size]]);
    s(9, `${count} buckets of width ${size} cover ${lo} to ${hi}. Each bucket remembers only its smallest and its largest value.`, [arr(-1, 0), table(-1, -1, 0)], [['size', size], ['count', count]]);
    let bAsked = 0;
    nums.forEach((x, i) => {
      const b = Math.floor((x - lo) / size);
      const wrong = [b + 1, b - 1, b + 2].filter(k => k >= 0).slice(0, 2).map(String);
      const ask = bAsked < 2 && nums.indexOf(x) === i && bAsked++ >= 0 ? { ask: { q: `x = ${x}. The smallest value is ${lo} and a bucket is ${size} wide. Which bucket gets ${x}?`, right: String(b), wrong } } : {};
      const first = mins[b] === Infinity;
      mins[b] = Math.min(mins[b], x); maxs[b] = Math.max(maxs[b], x);
      s(13, `(${x} − ${lo}) / ${size}, rounded down, is ${b}. ${first ? `Bucket ${b} was empty, so ${x} is its min and its max.` : `Bucket ${b} now has min ${mins[b]} and max ${maxs[b]}.`}`, [arr(i, i), table(b, -1, 0)], [['x', x], ['b', b]], ask);
    });
    let best = 0, prev = maxs[0], from = 0, asked = 0, pair = null;
    s(15, `Now walk the buckets from left to right. Bucket 0 always holds the smallest value, ${lo}. prev is its largest value, ${prev}.`, [arr(-1, n), table(-1, 0, 1)], [['best', best], ['prev', prev]]);
    for (let b = 1; b < count; b++) {
      if (mins[b] === Infinity) {
        s(17, `Bucket ${b} is empty, so skip it. prev stays ${prev}. The gap grows across this bucket.`, [arr(-1, n), table(b, from, b)], [['b', b], ['best', best], ['prev', prev]], asked++ < 4 ? { ask: { q: `Bucket ${b} has no values. What happens?`, right: `Skip it; prev stays ${prev}`, wrong: ['Return best now', 'Set prev to 0'] } } : {});
        continue;
      }
      const gap = mins[b] - prev, was = best, inside = `${maxs[b]} − ${mins[b]} = ${maxs[b] - mins[b]}`;
      const ask = asked++ < 4 ? { ask: { q: `Bucket ${b} has min ${mins[b]} and max ${maxs[b]}. prev is ${prev}. Which gap is checked?`, right: `${mins[b]} − ${prev} = ${gap}`, wrong: [inside, `${maxs[b]} − ${prev} = ${maxs[b] - prev}`].filter((w, k, all) => all.indexOf(w) === k && w !== `${mins[b]} − ${prev} = ${gap}`).concat('No gap is checked').slice(0, 2) } } : {};
      best = Math.max(best, gap);
      if (best > was) pair = [prev, mins[b]];
      const p0 = prev; prev = maxs[b];
      s(19, `Gap between buckets: ${mins[b]} − ${p0} = ${gap}. ${best > was ? `That is the best so far.` : `Not bigger than ${best}.`} prev moves to ${prev}, the max of bucket ${b}.`, [arr(-1, n), table(b, from, b)], [['b', b], ['best', best], ['prev', prev]], ask);
      from = b;
    }
    s(21, `The largest gap is ${best}, between ${pair[0]} and ${pair[1]}. No value was ever sorted.`, [A('nums', nums, { cls: (i, v) => (v === pair[0] || v === pair[1] ? 'hit' : 'pre') }), table(-1, -1, count)], [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 451,
  full: {
    text: [
      'You get a string s. Put its characters in a new order: the character that appears most often comes first, then the next most frequent one, and so on.',
      ['All copies of a character must stand together.', 'If two characters appear equally often, either of them may come first. Any such answer is accepted.', 'A small letter and its capital letter are two different characters.', 'Every character of s is in the result, as often as in s.'],
      'Return the new string.',
    ],
    input: [['s', 'string', 'the text whose characters are put in a new order']],
    output: ['string', 'the same characters, from the most frequent to the least frequent'],
    limits: ['1 ≤ s.length ≤ 5 × 10⁵', 's holds only small letters, capital letters and digits.'],
    fits: d => d.s.length >= 1 && d.s.length <= 5e5 && /^[A-Za-z0-9]+$/.test(d.s),
    notes: [
      'The e appears twice, and t and r appear once. So "ee" comes first. Then t and r may follow in any order, so "eert" is right too.',
      'c and a both appear three times. So "cccaaa" and "aaaccc" are both right. "cacaca" is wrong, because equal characters must stand together.',
      'The b appears three times. A and a are different characters and appear once each, like c. These three may follow in any order.',
    ],
  },
  ask: 'Reorder the characters of a string so that the most frequent character comes first, then the next most frequent, and so on. Equal characters must stay together. Any order is fine between characters with the same count.',
  signals: ['The order depends on how often each character appears, not on the character itself.', 'A count can never be larger than the length of the string, so counts fit in a small range.'],
  hints: ['You need two facts: how often each character appears, and which characters appear most. Which one do you find first?', 'A count is a whole number from 1 to n. With keys in such a small range, you can place items by their key and never compare two of them.', 'Count every character with a map. Make n + 1 buckets and put each character into the bucket of its count. Read the buckets from n down to 1 and write each character as many times as its count.'],
  idea: 'Every count is between 1 and n, so a bucket per count holds each character in the right group. Reading the buckets from the largest count down gives the characters in the wanted order. No two characters are ever compared.',
  steps: ['Count every character with a map.', 'Make n + 1 empty buckets. Bucket f is for characters that appear f times.', 'Put each character into the bucket of its count.', 'Walk f from n down to 1.', 'For each character in bucket f, add it f times to the answer.'],
  key: 'The count of a character is its place in an array of buckets.',
  recap: ['Count every character: use a map.', 'Put each character in the bucket of its count: bucket 3 holds those that appear 3 times.', 'Read from the highest bucket down: write each character as many times as its count.'],
  cx: 'O(n) time: count n characters, visit n buckets, write n characters. O(n) extra space for the map, the buckets and the answer.',
  traps: ['Treating "A" and "a" as the same character. They are different and are counted apart.', 'Writing each character once. It must be written as many times as it appears.', 'Sorting the characters of the string by count only. Different characters with the same count can then stay mixed, as in "abab".', 'Making only n buckets. The last index is then n − 1, but the walk starts at bucket n, so the code crashes.'],
  follow: 'Sorting the map entries by count is also accepted: O(n + k log k) for k different characters. For the most frequent items (347) use the same buckets, and stop when you have as many as asked.',
  fn: 'frequencySort',
  code: [
    'function frequencySort(s) {',
    '  const count = new Map();',
    '  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);',
    '  // buckets[f] holds the characters that appear exactly f times',
    '  const buckets = Array.from({ length: s.length + 1 }, () => []);',
    '  for (const [ch, f] of count) buckets[f].push(ch);',
    "  let out = '';",
    '  for (let f = s.length; f >= 1; f--) {',
    '    for (const ch of buckets[f]) out += ch.repeat(f);',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'tree' }, { s: 'cccaaa' }, { s: 'Aabbbc' }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 8), letters = pick([['a', 'b'], ['a', 'b', 'c'], ['x', 'y', 'z', 'A', 'a']]); return { s: Array.from({ length: n }, () => pick(letters)).join('') }; },
  tests: [[{ s: 'tree' }, 'eetr'], [{ s: 'a' }, 'a'], [{ s: 'cccaaa' }, 'aaaccc'], [{ s: 'Aabb' }, 'bbAa'], [{ s: 'zzzz' }, 'zzzz'], [{ s: 'abab' }, 'aabb'], [{ s: 'a1a1b' }, 'aa11b'], [{ s: 'bbaAaA' }, 'bbaaAA'], [{ s: 'loveleetcode' }, 'eeeeoollvtcd']],
  // Slow and independent: again and again, find the character that is most frequent in what is left, write all its copies, remove them.
  brute: d => { let rest = d.s, out = ''; while (rest.length) { let top = rest[0], most = 0; for (const c of rest) { const k = rest.split(c).length - 1; if (k > most) { most = k; top = c; } } out += top.repeat(most); rest = rest.split(top).join(''); } return out; },
  // Many answers are right. A valid answer uses the same characters, keeps equal ones together, and its group sizes never grow.
  same: (got, want, d) => {
    if (typeof got !== 'string' || got.length !== d.s.length || got.split('').sort().join('') !== d.s.split('').sort().join('')) return false;
    const seen = new Set(); let last = Infinity;
    for (let i = 0; i < got.length;) { let j = i; while (j < got.length && got[j] === got[i]) j++; if (seen.has(got[i]) || j - i > last) return false; seen.add(got[i]); last = j - i; i = j; }
    return true;
  },
  run(d) {
    const str = d.s, n = str.length, F = [], s = rec(F), count = new Map(), buckets = Array.from({ length: n + 1 }, () => []);
    let out = '', placed = 0;
    const text = (cur, done) => A('s', str.split('').map(shown), { cls: i => (i === cur ? 'on' : i < done ? 'pre' : ''), ptrs: cur >= 0 && cur < n ? [{ n: 'ch', i: cur, c: 'p1' }] : [] });
    const counts = on => { const e = [...count]; return G('count', [e.map(([c, k], i) => ({ v: k, c: c === on ? 'on' : i < placed ? 'pre' : '' }))], { ch: e.map(([c]) => shown(c)) }); };
    const bk = (onF, doneAbove) => { const rows = [], rh = []; for (let f = n; f >= 1; f--) { rh.push('f = ' + f); rows.push([{ v: buckets[f].length ? buckets[f].map(shown).join(' ') : '·', c: f === onF ? 'on' : f > doneAbove ? 'pre' : '' }]); } return G('buckets (· means empty)', rows, { rh }); };
    const result = () => L('out', out.split('').map(shown));
    s(2, 'First count how often each character appears. The map starts empty.', [text(-1, 0)], []);
    str.split('').forEach((ch, i) => {
      count.set(ch, (count.get(ch) || 0) + 1);
      if (n <= 12 || i === n - 1) s(3, count.get(ch) === 1 ? `"${shown(ch)}" at index ${i} is new: its count is 1.` : `"${shown(ch)}" at index ${i} was seen before: its count is now ${count.get(ch)}.`, [text(i, i), counts(ch)], [['ch', shown(ch)], ['count', count.get(ch)]]);
    });
    s(5, `A count is at least 1 and at most ${n}, the length of s. So make buckets 0 to ${n}: the bucket number is the count. Bucket 0 stays empty.`, [text(-1, n), counts(null), bk(-1, n)], [['n', n]]);
    [...count].forEach(([ch, f], i) => {
      const ask = i < 2 ? { ask: { q: `"${shown(ch)}" appears ${plural(f, 'time')}. Which bucket gets it?`, right: `Bucket ${f}`, wrong: [`Bucket ${f + 1}`, i > 0 ? `Bucket ${i}` === `Bucket ${f}` ? 'Bucket 0' : `Bucket ${i}` : 'Bucket 0'] } } : {};
      buckets[f].push(ch); placed = i + 1;
      s(6, `"${shown(ch)}" appears ${plural(f, 'time')}, so it goes into bucket ${f}.${buckets[f].length > 1 ? ` It shares the bucket with ${plural(buckets[f].length - 1, 'other character')}.` : ''}`, [counts(ch), bk(f, n)], [['ch', shown(ch)], ['f', f]], ask);
    });
    s(7, 'Every character is in the bucket of its count. Start with an empty answer.', [counts(null), bk(-1, n), result()], [['out', '""']]);
    let emptyFrom = -1, asked = 0;
    for (let f = n; f >= 1; f--) {
      if (!buckets[f].length) {
        if (emptyFrom < 0) emptyFrom = f;
        if (f === 1 || buckets[f - 1].length) { s(8, emptyFrom === f ? `Bucket ${f} is empty: no character appears ${plural(f, 'time')}. Nothing is written.` : `Buckets ${emptyFrom} down to ${f} are empty. No character has one of these counts, so nothing is written.`, [bk(f, f), result()], [['f', f], ['out', `"${out}"`]]); emptyFrom = -1; }
        continue;
      }
      for (const ch of buckets[f]) {
        const others = [...count].filter(([c, k]) => c !== ch && !out.includes(c) && k !== f).map(([c, k]) => `"${shown(c)}" ${plural(k, 'time')}`).slice(0, 1);
        const right = `"${shown(ch)}" ${plural(f, 'time')}`;
        const ask = asked++ < 2 ? { ask: { q: `f = ${f}. The next character in bucket ${f} is "${shown(ch)}". What is added to out?`, right, wrong: [`"${shown(ch)}" ${plural(f === 1 ? 2 : 1, 'time')}`].concat(others.length ? others : [`Nothing: bucket ${f} is skipped`]) } } : {};
        out += ch.repeat(f);
        s(9, `Take "${shown(ch)}" from bucket ${f}. Write it ${plural(f, 'time')}: out is now "${out}".`, [bk(f, f), result()], [['f', f], ['ch', shown(ch)], ['out', `"${out}"`]], ask);
      }
    }
    s(11, `All buckets are read from the largest count down. The answer is "${out}".`, [text(-1, n), counts(null), result()], [['out', `"${out}"`]], { end: true });
    F.res = out; return F;
  },
});
})();
