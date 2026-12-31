// Hash maps and sets, part 1: look for the partner, one key for equal things, sets, counting.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/hash-1.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// The letters that appear in the given strings, in a to z order. Only these columns of a count table are drawn.
const lettersOf = (...strs) => [...new Set(strs.join('').split(''))].sort();
// A count table: one column per letter. `on` is the letter touched in this frame.
const countTable = (label, letters, count, on, cls) => G(label, [letters.length ? letters.map(ch => ({ v: count[ch] || 0, c: ch === on ? cls || 'on' : '' })) : [{ v: '·', c: '' }]], { ch: letters.length ? letters : ['–'] });

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 1,
  same: DSA.same.unordered, anim: 'twosum',
  full: {
    text: [
      'You get an array of whole numbers called nums and a number called target. Find two values in the array that add up to exactly target, and return the indexes where they stand.',
      ['The two indexes must be different: one position may not be used twice.', 'The two values may be equal, when the array holds that value at two positions.', 'There is always exactly one pair that works, so you never have to handle "no answer".', 'The two indexes may be returned in any order.'],
      'Indexes start at 0. The array is in no special order.',
    ],
    input: [['nums', 'number[]', 'the values, in no special order'], ['target', 'number', 'the sum the two values must have']],
    output: ['number[]', 'the two indexes, in any order'],
    limits: ['2 ≤ nums.length ≤ 10⁴', '−10⁹ ≤ nums[i] ≤ 10⁹', '−10⁹ ≤ target ≤ 10⁹', 'Exactly one pair of positions adds up to target.'],
    fits: d => { let n = 0; d.a.forEach((x, i) => d.a.forEach((y, j) => { if (i < j && x + y === d.t) n++; })); return d.a.length >= 2 && d.a.length <= 1e4 && d.a.concat(d.t).every(v => Number.isInteger(v) && Math.abs(v) <= 1e9) && n === 1; },
    notes: [
      'The value 2 stands at index 0 and the value 7 at index 2. Together they make 9.',
      '8 + 2 = 10, and they stand at indexes 1 and 2. The value 5 at index 0 does not help: 5 + 5 is also 10, but there is only one 5.',
      'Both values are 3, but they stand at two different positions, so the pair is allowed. 3 + 3 = 6.',
    ],
  },
  ask: 'Find two different positions in an array whose values add up to a target. Return the two indexes.',
  signals: ['You need a pair, and one member of the pair fixes what the other must be.', 'The array is not sorted, and they want better than checking every pair.'],
  hints: ['Fix one value. What exact value must its partner have?', 'The partner is target minus the value. You need to know quickly whether that number came earlier, and at which index.', 'Walk once with a map from value to index. For each value, look up target minus it. If it is there, return both indexes. Otherwise store the current value.'],
  idea: 'Every pair has a left member and a right member. When the walk reaches the right member, the left one is already in the map. So each pair is found at its right member, with one lookup.',
  steps: ['Make an empty map from value to index.', 'For each index i, compute need = target − a[i].', 'If need is in the map, return its index and i.', 'Otherwise store a[i] with index i and go on.'],
  key: 'For each number, ask the map if its partner has already passed.',
  recap: ['Work out the partner: target minus the current number.', 'Look in the map first: if the partner is there, return both indexes.', 'Not there: store this number with its index and go on.', 'Why look before storing: a number must not be paired with itself.'],
  cx: 'O(n) time: each value costs one lookup and one store. O(n) space: the map may hold almost every value.',
  traps: ['Storing the value before the lookup. With target 6, a single 3 then pairs with itself.', 'Returning the values when the question asks for the indexes.', 'Sorting first: it loses the original indexes unless you keep them next to the values.'],
  follow: 'LeetCode promises exactly one answer, so the final "return null" of this code is never reached. If the array is already sorted (167), two pointers from both ends need only O(1) space.',
});
DSA.problem({
  num: 49,
  same: DSA.same.unordered2, anim: 'anagrams',
  full: {
    text: [
      'You get a list of words called strs. Two words are anagrams of each other when one can be made by putting the letters of the other in a new order. Every letter must be used exactly as often in both.',
      'Put the words into groups, so that two words are in the same group exactly when they are anagrams of each other.',
      ['Every word of the input stands in exactly one group. A word that appears twice in the input also appears twice in its group.', 'A word without any anagram in the list forms a group of its own.', 'The empty word "" is allowed. Its only anagram is another empty word.', 'The groups may come in any order, and so may the words inside a group.'],
    ],
    input: [['strs', 'string[]', 'the words; the same word may appear more than once']],
    output: ['string[][]', 'the groups, each one a list of words, in any order'],
    limits: ['1 ≤ strs.length ≤ 10⁴', '0 ≤ strs[i].length ≤ 100', 'The words use only the lowercase letters a to z.'],
    fits: d => d.w.length >= 1 && d.w.length <= 1e4 && d.w.every(w => w.length <= 100 && /^[a-z]*$/.test(w)),
    notes: [
      '"deal", "lead" and "dale" use one a, one d, one e and one l. "lane" and "lean" use one a, one e, one l and one n. No other word has the letters of "bead", so it stands alone.',
      'Both words use only b and c, and both have 12 letters. But the first has one b and eleven c, and the second has eleven b and one c. So they are not anagrams.',
      'The two empty words are equal, so they share a group. "b" has a letter and cannot join them.',
    ],
  },
  ask: 'Put words that are anagrams of each other into the same group. Two words are anagrams when they use the same letters the same number of times. Return the groups in any order.',
  signals: ['Things count as equal when their order is ignored.', 'You must group many items, not compare only two.'],
  hints: ['Comparing every word with every other word is slow. What could you compute from one word alone?', 'Compute something that is the same for every anagram of a word and different for all other words. Then equal words meet in a map.', 'For each word, count its 26 letters and join the counts into a string. Use that string as the map key and push the word into the list stored under it.'],
  idea: 'Two words are anagrams exactly when their letter counts are equal. So the counts are a fair key: anagrams get the same key and other words never do. The map then does all the grouping.',
  steps: ['Make an empty map from key to list of words.', 'For each word, count how often each of the 26 letters appears.', 'Join the 26 counts with a separator to make the key.', 'Add the word to the list under that key, making the list first if needed.', 'Return all the lists.'],
  key: 'Anagrams have equal letter counts, so use the counts as the name of the group.',
  recap: ['Count the letters of each word: 26 counts.', 'Make a key: join the counts with a separator between them.', 'Put the word in the list of its key: make the list if it is new.', 'Return all lists: each one is a group of anagrams.'],
  cx: 'O(n × k) time: with n words of at most k letters, each letter is counted once, and every key has the same 26 counts to join. O(n × k) space: the groups hold every word.',
  traps: ['Joining the counts with no separator. Counts 1 and 11 then look the same as 11 and 1.', 'Using the array itself as a map key. JavaScript compares arrays by identity, so every word gets its own group.'],
  follow: 'The shorter version sorts the letters of each word and uses that as the key. It costs O(n × k log k), which is fine to say first.',
});
DSA.problem({
  num: 128, anim: 'consec',
  full: {
    text: [
      'You get an array of whole numbers called nums, in no special order. A run is a set of values from the array that you can count through in steps of 1, such as 4, 5, 6, 7. Return how many values the longest run has.',
      ['The values of a run may stand anywhere in the array. They do not have to be neighbours or in the right order.', 'A value that appears several times counts only once in a run.', 'A single value is a run of length 1.', 'If the array is empty, return 0.'],
      'Your solution must run in O(n) time, where n is the length of the array.',
    ],
    input: [['nums', 'number[]', 'whole numbers in no special order; values may repeat']],
    output: ['number', 'the length of the longest run'],
    limits: ['0 ≤ nums.length ≤ 10⁵', '−10⁹ ≤ nums[i] ≤ 10⁹'],
    fits: d => d.a.length <= 1e5 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e9),
    notes: [
      'The values 5, 6, 7 and 8 are all in the array, so there is a run of 4. The values 12 and 13 make a run of 2. For 20, neither 19 nor 21 is there, so it is a run of length 1.',
      'Every value from 3 to 9 is in the array. That is a run of 7 values. The 3 and the 6 appear twice, but each counts once.',
      'The array is empty, so there is no run at all and the answer is 0.',
    ],
  },
  ask: 'In an unsorted array, find the length of the longest run of numbers that follow each other, such as 5, 6, 7, 8. The numbers can be anywhere in the array. It must run in O(n) time.',
  signals: ['Consecutive values, but O(n) is demanded, so sorting is not allowed.', 'You only need to ask "is this number present?" many times.'],
  hints: ['A set answers "is x present?" in one step. Which questions would you ask it to follow a run?', 'Counting a run from every number repeats work. From which single number of a run is it enough to count?', 'Put all numbers in a set. For each x whose x − 1 is not in the set, count upward while the next number is in the set. Keep the longest count.'],
  idea: 'The longest run cannot grow, so the number just below its first value is missing. That makes its first value a start, and counting only from starts must find it. Each value belongs to the walk of only one start. A value that is not a start is dropped after one lookup, so the total work is O(n).',
  steps: ['Put every number into a set.', 'For each x in the set, skip it if x − 1 is also in the set.', 'Otherwise walk y upward from x while y + 1 is in the set.', 'The run length is y − x + 1. Keep the largest.'],
  key: 'Count only from the start of a run: a number whose smaller neighbour is missing.',
  recap: ['Put all numbers in a set: now "is it there?" is one step.', 'Find the starts: skip a number if the number just below it is in the set.', 'Count up from each start: keep going while the next number is in the set.', 'Keep the longest run: each run is walked only once, so the time is O(n).'],
  cx: 'O(n) time: the loop tests each number once, and a run is walked only from its start. O(n) space: the set may hold every value.',
  traps: ['Leaving out the check for x − 1. Every number then walks its run again, which is O(n²) on one long run.', 'Looping over the array instead of the set. Many copies of one start then walk the same run many times.', 'Sorting first. It works but it is O(n log n), which the question forbids.'],
  follow: 'They may ask why two nested loops are still O(n). The inner loop runs only from starts, so each number is stepped on at most once in total.',
});
DSA.problem({
  num: 347,
  same: DSA.same.unordered, anim: 'topk',
  full: {
    text: [
      'You get an array of whole numbers called nums and a number k. Return the k different values that appear most often in the array.',
      ['Return the values themselves, not how often they appear.', 'The k values may be returned in any order.', 'The answer is always clear: a tie never decides which value belongs to the best k. Two values inside the answer may appear equally often.'],
      'Your solution must be faster than O(n log n), where n is the length of the array.',
    ],
    input: [['nums', 'number[]', 'whole numbers in no special order'], ['k', 'number', 'how many different values to return']],
    output: ['number[]', 'the k most frequent values, in any order'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '−10⁴ ≤ nums[i] ≤ 10⁴', '1 ≤ k ≤ number of different values in nums', 'Only one set of k values is correct.'],
    fits: d => { const n = [...new Set(d.a)].map(x => d.a.filter(y => y === x).length).sort((p, q) => q - p); return d.a.length >= 1 && d.a.length <= 1e5 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e4) && d.k >= 1 && d.k <= n.length && (d.k === n.length || n[d.k - 1] > n[d.k]); },
    notes: [
      '8 appears 3 times, 3 appears 2 times and 5 appears once. The best two are 8 and 3.',
      '4 and 6 both appear 3 times, while 5 and 7 appear once. k is 2, so both 4 and 6 are in the answer.',
      'There is only one different value, and k is 1. So the answer is 5, returned in a list.',
    ],
  },
  ask: 'Return the k values that appear most often in an array. The order of the answer does not matter.',
  signals: ['"Most frequent" or "top k" by how often something appears.', 'They ask for better than O(n log n), so sorting all counts is not the goal.'],
  hints: ['First you need to know how often each value appears. Which structure gives that in one pass?', 'A count can never be larger than n. So the counts are small numbers, and small numbers can be array indexes.', 'Count with a map. Make n + 1 buckets and put each value into the bucket with its count as index. Read buckets from the highest index down until you have k values.'],
  idea: 'No value can appear more than n times, so an array of n + 1 buckets has a place for every count. Reading the buckets from high to low gives the values from most to least frequent without sorting.',
  steps: ['Count each value with a map.', 'Make n + 1 empty buckets. Index c holds the values that appear c times.', 'Put every distinct value into its bucket.', 'Walk the buckets from index n down and collect values until there are k.'],
  key: 'A value cannot appear more than n times, so use the count as a place in an array.',
  recap: ['Count every value: use a map.', 'Make buckets by count: bucket 3 holds the values that appear 3 times.', 'Read from the highest bucket down: collect values until you have k.'],
  cx: 'O(n) time: one pass to count and one walk over n buckets, no sorting. O(n) space: there are n + 1 buckets, and the map holds at most n values.',
  traps: ['Making only n buckets. A value that fills the whole array needs index n.', 'Indexing buckets by value instead of by count. A value can be negative, and it says nothing about how often it appears.', 'Keeping one value per bucket. Two values can have the same count, so each bucket must be a list.'],
  follow: 'The other standard answer also counts first, then keeps a min-heap with the k best counts: O(n log k). It needs no n + 1 buckets. But when k is close to n, this is O(n log n) again, and the task asks for less.',
});
DSA.problem({
  num: 380, anim: 'rset',
  full: {
    text: [
      'Write a class called RandomizedSet that stores a collection of whole numbers without duplicates. It can add a value, remove a value and return a random stored value.',
      ['insert and remove also report whether they changed anything.', 'getRandom does not remove the value it returns. Every stored value must have the same chance to be returned.', 'getRandom is only called while at least one value is stored.'],
      'Each of the three methods must take O(1) time on average, however many values are stored.',
      'The result of getRandom can differ from run to run, so the examples list the values it may return.',
    ],
    methods: [
      ['RandomizedSet()', 'creates an empty set'],
      ['insert(x)', 'adds x and returns true; if x is already stored, changes nothing and returns false'],
      ['remove(x)', 'takes x out and returns true; if x is not stored, changes nothing and returns false'],
      ['getRandom()', 'returns one stored value, each with the same chance'],
    ],
    limits: ['−2³¹ ≤ x ≤ 2³¹ − 1', 'At most 2 × 10⁵ calls are made in total.', 'The set is not empty when getRandom is called.'],
    fits: d => { const has = new Set(); d.ops.forEach(([m, x]) => (m === 'insert' ? has.add(x) : has.delete(x))); return d.ops.length < 2e5 && d.ops.every(([m, x]) => (m === 'insert' || m === 'remove') && Number.isInteger(x) && x >= -(2 ** 31) && x < 2 ** 31) && has.size > 0; },
    notes: [
      'After removing 5 and 1, the values 3 and 7 are stored. The last insert(3) returns false, because 3 is still there. getRandom returns 3 or 7, each with a chance of one half.',
      '9, 4 and 6 go in, then 9 and 6 go out. Only 4 is left, so getRandom must return 4.',
      'The first remove(4) works. The second one finds no 4 and returns false. After that, 4 can be inserted again, and it is the only stored value.',
    ],
  },
  ask: 'Design a set with three operations: insert a value, remove a value, and return a random value. Each must take O(1) time on average. Every stored value must be equally likely to be returned.',
  signals: ['A design question where every operation must be O(1).', 'Random pick needs positions, but search and delete need a hash map: two structures must work together.'],
  hints: ['A hash set gives fast insert and remove. Why can it not give a fair random value in one step?', 'An array gives a random value by index. Its weak point is deleting from the middle. From which place is deleting cheap?', 'Keep the values in an array and a map from value to its index. To remove, copy the last value into the hole, update its index in the map, then pop the array.'],
  idea: 'The array has no gaps, so a random index is a fair random value. The map tells where any value sits. Removing by moving the last value into the hole keeps the array without gaps and touches only two places.',
  steps: ['Keep an array vals and a map pos from value to its index in vals.', 'insert: if the value is in pos, return false. Otherwise push it and store its index.', 'remove: if the value is not in pos, return false. Read its index i and the last value.', 'Write the last value at index i and store i for it in pos.', 'Pop the array and delete the removed value from pos.', 'getRandom: return vals at a random index.'],
  key: 'An array gives a fair random pick. A map tells where each value sits.',
  recap: ['Keep both: values in the array, and value to place in the map.', 'Insert: add the value at the end of the array and store its place.', 'Remove: copy the last value into the hole, update its place, then cut the end.', 'Random: pick any place of the array. There are no holes, so it is fair.'],
  cx: 'O(1) average time: each operation takes a few map steps and never shifts the array. O(n) space: each value stands in the array and in the map.',
  traps: ['Deleting the removed value from the map before updating the last value. When both are the same value, the deleted entry comes back. A later insert of this value then returns false.', 'Using splice to remove from the middle. It shifts every later value, which is O(n).', 'Forgetting to update the moved value in the map. Its old index now points past the end.'],
  follow: 'With duplicates allowed (381), the map holds a set of indexes for each value.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 219,
  full: {
    text: [
      'You get an array of whole numbers called nums and a number k. Decide whether the array holds the same value at two different positions that are close enough to each other.',
      ['Close enough means that the difference of the two indexes is at most k. A difference of exactly k is allowed.', 'The two positions must be different. So when k is 0, the answer is always false.', 'One such pair is enough. If there is none, return false.'],
    ],
    input: [['nums', 'number[]', 'the values to look at'], ['k', 'number', 'the largest allowed difference between the two indexes']],
    output: ['boolean', 'true if two equal values stand at most k apart, otherwise false'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '−10⁹ ≤ nums[i] ≤ 10⁹', '0 ≤ k ≤ 10⁵'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1e9) && Number.isInteger(d.k) && d.k >= 0 && d.k <= 1e5,
    notes: [
      'Every value appears twice, but the two copies are always 3 positions apart. That is more than k = 2.',
      'The two zeros stand at indexes 1 and 2. Their difference is 1, and k is 1.',
      'The value 4 stands at indexes 0 and 3. The difference is 3, which is exactly k, so it is allowed.',
    ],
  },
  ask: 'Decide whether an array holds two equal values whose indexes are at most k apart. Return true or false.',
  signals: ['You look for a pair of equal values with a limit on how far apart they are.', 'For each value only its nearest earlier copy can matter.'],
  hints: ['Stand on one value. Which earlier copy of it is the best partner to test?', 'The closest earlier copy is the latest one. If that one is too far, every older copy is even farther.', 'Keep a map from value to its latest index. For each value, compare the current index with the stored one. Return true if the gap is at most k, otherwise store the current index.'],
  idea: 'For the value at index i, the nearest earlier copy gives the smallest gap. The map always holds that nearest copy, because each visit overwrites the older index. So one lookup per value tests the best possible partner.',
  steps: ['Make an empty map from value to its latest index.', 'For each index i, read the value x.', 'If x is in the map and i minus its stored index is at most k, return true.', 'Otherwise store i as the latest index of x.', 'If the walk ends, return false.'],
  key: 'Only the nearest earlier copy matters, so remember the last place of each value.',
  recap: ['Keep a map: from each value to the last index where it stood.', 'Value is in the map: if the distance is at most k, return true.', 'Store the new index: it replaces the older one, because it is nearer to what comes.', 'End of the array: return false.'],
  cx: 'O(n) time: one lookup and one store per value. O(n) space: the map may hold every value once.',
  traps: ['Keeping the first index of a value instead of the latest. Take [1, 0, 1, 1] with k = 1. The last 1 is too far from index 0, but index 2 is right next to it.', 'Writing < k instead of <= k. A gap of exactly k is allowed.', 'Comparing the values with k. The limit is on the indexes.'],
  follow: 'A second way keeps a set of only the last k values, a sliding window. It uses O(k) space, which is better when k is small.',
  fn: 'containsNearbyDuplicate',
  code: [
    'function containsNearbyDuplicate(nums, k) {',
    '  const last = new Map();                  // value -> its latest index',
    '  for (let i = 0; i < nums.length; i++) {',
    '    const x = nums[i];',
    '    if (last.has(x) && i - last.get(x) <= k) return true;',
    '    last.set(x, i);                        // the newest copy is the closest one',
    '  }',
    '  return false;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [1, 2, 3, 1, 2, 3], k: 2 }, { nums: [1, 0, 0, 4, 1], k: 1 }, { nums: [4, 7, 5, 4], k: 3 }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 8), 1, 6), k: Math.floor(Math.random() * 4) }),
  tests: [[{ nums: [1, 2, 3, 1], k: 3 }, true], [{ nums: [1, 0, 1, 1], k: 1 }, true], [{ nums: [1, 2, 3, 1, 2, 3], k: 2 }, false], [{ nums: [1], k: 0 }, false], [{ nums: [5, 5], k: 0 }, false], [{ nums: [1, 0, 0, 1, 1], k: 1 }, true]],
  brute: d => { for (let i = 0; i < d.nums.length; i++) for (let j = i + 1; j < d.nums.length; j++) if (d.nums[i] === d.nums[j] && j - i <= d.k) return true; return false; },
  run(d) {
    const a = d.nums, k = d.k, F = [], s = rec(F), last = new Map();
    const show = (i, j, c) => [A('nums', a, { cls: x => (x === j ? c : x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i < a.length ? [{ n: 'i', i, c: 'p1' }] : [] }), L('last (value → latest index)', [...last].map(([v, at]) => `${v} → ${at}`), 'map')];
    const opts = ['Return true: a close copy exists', 'The copy is too far: keep going', 'No earlier copy: keep going'];
    s(2, `The map will hold the latest index of every value. Two equal values count only if their indexes differ by at most k = ${k}.`, show(0, -1), [['k', k]]);
    for (let i = 0; i < a.length; i++) {
      const x = a[i], has = last.has(x), j = has ? last.get(x) : -1, gap = i - j, right = !has ? 2 : gap <= k ? 0 : 1;
      const ask = { ask: { q: `Index ${i} holds ${x}. The map holds ${last.size ? [...last].map(([v, at]) => `${v} → ${at}`).join(', ') : 'nothing'}, and k = ${k}. What happens?`, right: opts[right], wrong: opts.filter((_, o) => o !== right) } };
      if (has && gap <= k) {
        s(5, `${x} was last seen at index ${j}. The gap is ${i} − ${j} = ${gap}, which is at most k = ${k}. Return true.`, show(i, j, 'hit'), [['i', i], ['x', x], ['gap', gap], ['k', k]], Object.assign({ end: true }, ask));
        F.res = true; return F;
      }
      s(5, has ? `${x} was last seen at index ${j}. The gap is ${i} − ${j} = ${gap}, more than k = ${k}. Older copies are even farther.` : `${x} is not in the map, so it has no earlier copy.`, show(i, j, 'out'), [['i', i], ['x', x]].concat(has ? [['gap', gap]] : [], [['k', k]]), ask);
      last.set(x, i);
      s(6, has ? `Replace the index of ${x}: ${j} becomes ${i}. Any later copy of ${x} is closer to index ${i} than to index ${j}.` : `Store ${x} → ${i}.`, show(i, -1), [['i', i], ['x', x]]);
    }
    s(8, `The walk ended. No two equal values had indexes at most ${k} apart. Return false.`, show(a.length, -1), [['k', k]], { end: true });
    F.res = false; return F;
  },
});

DSA.problem({
  num: 242,
  full: {
    text: [
      'You get two strings called s and t. Decide whether t is an anagram of s. That is the case when you can put the letters of s in a new order and get exactly t.',
      ['Every letter of s must be used, and each one exactly once. So both strings need the same letters, each the same number of times.', 'Strings of different lengths are never anagrams of each other.', 'A string is also an anagram of itself.'],
    ],
    input: [['s', 'string', 'the first word'], ['t', 'string', 'the second word']],
    output: ['boolean', 'true if t is an anagram of s, otherwise false'],
    limits: ['1 ≤ s.length, t.length ≤ 5 × 10⁴', 'Both strings use only the lowercase letters a to z.'],
    fits: d => [d.s, d.t].every(w => w.length <= 5e4 && /^[a-z]+$/.test(w)),
    notes: [
      'Both words use one e, one i, one l, one n, one s and one t. Only the order is different.',
      '"car" needs a c, but "rat" has none. And the t of "rat" would be left over.',
      'Both strings use the letters a and b, but not equally often. "aab" has two a and one b, while "abb" has one a and two b.',
    ],
  },
  ask: 'Decide whether one string is an anagram of another. That means both use the same letters, each the same number of times, in any order. The strings hold lowercase letters only.',
  signals: ['Two things are equal if you ignore the order of their parts.', 'The alphabet is small and fixed, so a count per letter fits in a short array.'],
  hints: ['Order does not matter here. What is left of a word when you ignore the order of its letters?', 'Only how many times each letter appears. Two words are anagrams when these counts are equal for all 26 letters.', 'Return false if the lengths differ. Count the letters of the first string in an array of 26. For each letter of the second, return false if its count is 0, otherwise subtract 1.'],
  idea: 'The letter counts are a key that all anagrams of a word share. The first string builds the counts and the second spends them. If a letter runs out, t has more copies of it than s, so the answer is false. If none runs out, t took as many letters as s had, because the lengths are equal. Nothing is left, so the counts were equal.',
  steps: ['If the lengths differ, return false.', 'Make an array of 26 zeroes.', 'Add 1 for each letter of s.', 'For each letter of t: if its count is 0, return false. Otherwise subtract 1.', 'Return true.'],
  key: 'Two words are anagrams when they use the same letters the same number of times.',
  recap: ['Compare the lengths: different lengths mean false at once.', 'Count the letters of the first word: 26 counters, one for each letter.', 'Spend them with the second word: take 1 away for each letter.', 'A counter is already 0: the letter is missing, so return false. Otherwise return true.'],
  cx: 'O(n) time: one pass over each string of n letters. O(1) space: the array always has 26 places.',
  traps: ['Leaving out the length check. Then "ab" and "a" pass, because no letter of the second string runs out.', 'Comparing sets of letters. "aab" and "abb" have the same letters but different counts.', 'Using the letter itself as the array index in both loops. The array has no place "a", so the counts become NaN. NaN is never equal to 0, so any two words of equal length give true.'],
  follow: 'For any Unicode text, use a Map from character to count in place of the array of 26. A letter that is not in the Map must count as 0. Sorting both strings and comparing also works in O(n log n).',
  fn: 'isAnagram',
  code: [
    'function isAnagram(s, t) {',
    '  if (s.length !== t.length) return false;',
    '  const count = new Array(26).fill(0);       // one place per letter',
    '  for (const ch of s) count[ch.charCodeAt(0) - 97]++;',
    '  for (const ch of t) {',
    '    const i = ch.charCodeAt(0) - 97;',
    '    if (count[i] === 0) return false;        // t has a letter that s cannot cover',
    '    count[i]--;',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.s, d.t),
  presets: [{ s: 'listen', t: 'silent' }, { s: 'rat', t: 'car' }, { s: 'aab', t: 'abb' }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 6), s = R(n, 0, 2).map(x => 'abc'[x]).join(''); let t = s.split('').sort(() => Math.random() - 0.5); const m = Math.random(); if (m < 0.35) t[Math.floor(Math.random() * n)] = pick(['a', 'b', 'c']); else if (m < 0.45) t = t.concat('a'); return { s, t: t.join('') }; },
  tests: [[{ s: 'anagram', t: 'nagaram' }, true], [{ s: 'rat', t: 'car' }, false], [{ s: 'a', t: 'a' }, true], [{ s: 'ab', t: 'a' }, false], [{ s: 'aab', t: 'abb' }, false], [{ s: 'a', t: 'b' }, false]],
  brute: d => d.s.split('').sort().join('') === d.t.split('').sort().join(''),
  run(d) {
    const S = d.s, T = d.t, F = [], s = rec(F), letters = lettersOf(S, T), count = {};
    const show = (si, ti, on, cls) => [A('s', S.split(''), { cls: x => (x === si ? 'on' : x < si ? 'pre' : ''), ptrs: si >= 0 && si < S.length ? [{ n: 'ch', i: si, c: 'p1' }] : [] }), A('t', T.split(''), { cls: x => (x === ti ? cls || 'on' : x < ti ? 'pre' : ''), ptrs: ti >= 0 && ti < T.length ? [{ n: 'ch', i: ti, c: 'p2' }] : [] }), countTable('count (only the letters that appear)', letters, count, on, cls)];
    if (S.length !== T.length) {
      s(2, `s has ${plural(S.length, 'letter')} and t has ${T.length}. Anagrams always have the same length. Return false.`, show(-1, -1), [['s.length', S.length], ['t.length', T.length]], { end: true, ask: { q: `s has ${plural(S.length, 'letter')} and t has ${T.length}. Can they be anagrams?`, right: 'No: return false at once', wrong: ['Maybe: count the letters first'] } });
      F.res = false; return F;
    }
    s(2, `Both strings have ${plural(S.length, 'letter')}, so they can still be anagrams.`, show(-1, -1), [['length', S.length]]);
    s(3, 'count has one place for each of the 26 letters, all 0. The table shows only the letters that appear here.', show(-1, -1), []);
    for (let x = 0; x < S.length; x++) { const ch = S[x]; count[ch] = (count[ch] || 0) + 1; s(4, `Letter "${ch}" of s: its count goes up to ${count[ch]}.`, show(x, -1, ch), [['ch', ch], ['count', count[ch]]]); }
    for (let x = 0; x < T.length; x++) {
      const ch = T[x], c = count[ch] || 0;
      const ask = x < 4 || c === 0 ? { ask: { q: `t gives the letter "${ch}". Look at its count in the table. What happens?`, right: c === 0 ? 'Return false: s has no such letter left' : 'Subtract 1 and go on', wrong: [c === 0 ? 'Subtract 1 and go on' : 'Return false: s has no such letter left'] } } : {};
      if (c === 0) {
        s(7, `Letter "${ch}" of t: its count is 0. s has no "${ch}" left to match it, so they are not anagrams. Return false.`, show(S.length, x, ch, 'bad'), [['ch', ch], ['count', 0]], Object.assign({ end: true }, ask));
        F.res = false; return F;
      }
      s(7, `Letter "${ch}" of t: its count is ${c}, not 0. s still has a copy of "${ch}" to match it.`, show(S.length, x, ch), [['ch', ch], ['count', c]], ask);
      count[ch] = c - 1;
      s(8, `Use one "${ch}": its count drops to ${count[ch]}.`, show(S.length, x, ch), [['ch', ch], ['count', count[ch]]]);
    }
    s(10, 'No letter of t ran out and the lengths are equal, so every count is back at 0. Return true.', show(S.length, T.length), [], { end: true });
    F.res = true; return F;
  },
});

DSA.problem({
  num: 2352,
  full: {
    text: [
      'You get a square grid of numbers: it has as many rows as columns. Compare every row with every column. Count the pairs of one row and one column that are equal.',
      ['A row is read from left to right and a column from top to bottom.', 'They are equal when they hold the same values in the same order.', 'Each pair of a row number and a column number counts on its own. If two equal rows match the same column, that makes 2 pairs.', 'A row is only compared with columns, never with another row.'],
    ],
    input: [['grid', 'number[][]', 'the square grid, one inner array per row']],
    output: ['number', 'how many pairs of a row and a column are equal'],
    limits: ['1 ≤ n ≤ 200, where n is the number of rows and also of columns', '1 ≤ grid[r][c] ≤ 10⁵'],
    fits: d => d.grid.length >= 1 && d.grid.length <= 200 && d.grid.every(r => r.length === d.grid.length && r.every(v => Number.isInteger(v) && v >= 1 && v <= 1e5)),
    notes: [
      'The last row is 2, 7, 7. The middle column, read from top to bottom, is also 2, 7, 7. No other row and column are equal.',
      'The first row equals the first column: 3, 1, 2, 2. The last two rows are both 2, 4, 2, 2, and the third column is the same. That adds 2 pairs, so there are 3.',
      'Both rows and both columns are 1, 1. Each of the 2 rows matches each of the 2 columns, which makes 4 pairs.',
    ],
  },
  ask: 'In a square grid of numbers, count the pairs of one row and one column that hold the same values in the same order.',
  signals: ['Whole rows and columns are compared, not single cells.', 'Many rows can be equal, so each equal one must be counted.'],
  hints: ['Comparing every row with every column cell by cell is O(n³). What could you prepare from the rows first?', 'Turn each row into one value that equal rows share. Then a map can tell how many rows look like a given column.', 'Join each row into a string and count the strings in a map. Build the same string for each column and add the count stored for it.'],
  idea: 'The commas show where each number ends, so a joined string keeps every value and its place. A row and a column are therefore equal exactly when their strings are equal. The map counts how many rows have each string. So one lookup per column adds all the rows that match it, and no cells are compared one by one.',
  steps: ['Make a map from row key to how many rows have that key.', 'For each row, join its values with commas and add 1 for that key.', 'For each column, collect its values from top to bottom and join them the same way.', 'Add the map count for that key to the answer, or 0 if the key is missing.'],
  key: 'Turn every row into a text key and count it. Then look up every column.',
  recap: ['Make a key for each row: join its values with commas.', 'Count the keys in a map: equal rows share one key.', 'Make a key for each column: read it from top to bottom, joined the same way.', 'Add the count of that key: it says how many rows are equal to this column.'],
  cx: 'O(n²) time: each cell is read twice, once in its row and once in its column. O(n²) space: the row keys together hold every cell.',
  traps: ['Joining without a separator. The values 1, 11 and 11, 1 both become "111".', 'Storing true instead of a count. A column that equals two rows then adds 1, not 2.', 'Building column c from grid[c][r]. That reads row c again. The column is grid[r][c] with r going from top to bottom.'],
  follow: 'Without string keys, they may ask for a trie of the rows. Insert each row, and count at its last node how many rows end there. Then walk each column down the trie and add that count, or 0 if the path breaks off. The time is still O(n²).',
  fn: 'equalPairs',
  code: [
    'function equalPairs(grid) {',
    '  const n = grid.length, rows = new Map();   // row key -> how many rows have it',
    '  for (const row of grid) {',
    "    const key = row.join(',');",
    '    rows.set(key, (rows.get(key) || 0) + 1);',
    '  }',
    '  let pairs = 0;',
    '  for (let c = 0; c < n; c++) {',
    '    const col = [];',
    '    for (let r = 0; r < n; r++) col.push(grid[r][c]);',
    "    pairs += rows.get(col.join(',')) || 0;   // every equal row is one pair",
    '  }',
    '  return pairs;',
    '}',
  ],
  call: (f, d) => f(d.grid),
  presets: [{ grid: [[3, 2, 1], [1, 7, 6], [2, 7, 7]] }, { grid: [[3, 1, 2, 2], [1, 4, 4, 5], [2, 4, 2, 2], [2, 4, 2, 2]] }, { grid: [[1, 1], [1, 1]] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 4), g = Array.from({ length: n }, () => R(n, 1, 2)); if (Math.random() < 0.5) for (let r = 0; r < n; r++) for (let c = 0; c < r; c++) if (Math.random() < 0.8) g[r][c] = g[c][r]; return { grid: g }; },
  tests: [[{ grid: [[3, 2, 1], [1, 7, 6], [2, 7, 7]] }, 1], [{ grid: [[3, 1, 2, 2], [1, 4, 4, 5], [2, 4, 2, 2], [2, 4, 2, 2]] }, 3], [{ grid: [[5]] }, 1], [{ grid: [[1, 1], [1, 1]] }, 4], [{ grid: [[1, 11], [11, 1]] }, 2], [{ grid: [[1, 2], [3, 4]] }, 0]],
  brute: d => { const g = d.grid, n = g.length; let pairs = 0; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { let eq = true; for (let x = 0; x < n; x++) if (g[r][x] !== g[x][c]) eq = false; if (eq) pairs++; } return pairs; },
  run(d) {
    const g = d.grid, n = g.length, F = [], s = rec(F), rows = new Map(); let pairs = 0;
    const show = (cls, hitKey) => [G('grid', g.map((row, r) => row.map((v, c) => ({ v, c: cls(r, c) || '' }))), { rh: g.map((_, r) => 'row ' + r), ch: g.map((_, c) => 'col ' + c) }), L('rows (key → how many rows)', [...rows].map(([key, cnt]) => `${key === hitKey ? '▶ ' : ''}"${key}" → ${cnt}`), 'map')];
    s(2, `The grid is ${n} × ${n}. The map will count how many rows have each key.`, show(() => ''), [['n', n]]);
    for (let r = 0; r < n; r++) {
      const key = g[r].join(','), old = rows.get(key) || 0;
      rows.set(key, old + 1);
      s(5, `Row ${r} joins to the key "${key}". ${old ? `That key is already there, so its count goes from ${old} to ${old + 1}.` : 'It is a new key with count 1.'}`, show(x => (x === r ? 'on' : x < r ? 'pre' : ''), key), [['key', key], ['count', old + 1]]);
    }
    s(7, 'All rows are counted and pairs starts at 0. Now each column asks the map how many rows look the same.', show(() => ''), [['pairs', pairs]]);
    for (let c = 0; c < n; c++) {
      const col = []; for (let r = 0; r < n; r++) col.push(g[r][c]);
      const key = col.join(','), add = rows.get(key) || 0;
      s(10, `Column ${c} read from top to bottom is [${col.join(', ')}]. Its key is "${key}".`, show((_, x) => (x === c ? 'sel' : '')), [['c', c], ['col', '[' + col.join(', ') + ']'], ['pairs', pairs]]);
      pairs += add;
      s(11, add ? `${plural(add, 'row')} ${add === 1 ? 'has' : 'have'} the key "${key}", so add ${add}. pairs = ${pairs}.` : `No row has the key "${key}", so add 0. pairs = ${pairs}.`, show((r, x) => (add && g[r].join(',') === key ? (x === c ? 'on' : 'hit') : x === c ? (add ? 'hit' : 'out') : ''), key), [['c', c], ['added', add], ['pairs', pairs]], { ask: { q: `Column ${c} has the key "${key}". How much is added to pairs?`, right: String(add), wrong: [...new Set([add + 1, add === 0 ? 2 : add - 1, n + 1])].filter(x => x !== add).slice(0, 2).map(String) } });
    }
    s(13, `Every column has been looked up. The answer is ${plural(pairs, 'pair')}.`, show(() => ''), [['pairs', pairs]], { end: true });
    F.res = pairs; return F;
  },
});

DSA.problem({
  num: 217,
  full: {
    text: [
      'You get an array of whole numbers called nums. Decide whether some value stands in it more than once.',
      ['Return true if at least one value appears two or more times. It does not matter which value it is or where its copies stand.', 'Return false if all values are different from each other.', 'An empty array or an array with a single value has no duplicate, so the answer is false.'],
    ],
    input: [['nums', 'number[]', 'whole numbers in no special order']],
    output: ['boolean', 'true if a value appears at least twice, otherwise false'],
    limits: ['0 ≤ nums.length ≤ 10⁵', '−10⁹ ≤ nums[i] ≤ 10⁹'],
    fits: d => d.nums.length <= 1e5 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1e9),
    notes: [
      'The value 8 stands at index 1 and again at index 4. One repeated value is enough.',
      'The values 4, 9, 2 and 7 are all different, so nothing is repeated.',
      'The array has only two values, and both are 6.',
    ],
  },
  ask: 'Decide whether any value appears more than once in an array. Return true if it does and false if all values are different.',
  signals: ['The only question is "have I met this value before?".', 'No order, position or count is needed, so a set is enough.'],
  hints: ['Comparing every pair is O(n²). What do you need to remember about the values you have passed?', 'Only which values they were. A set stores exactly that and answers "is it here?" in one step.', 'Walk the array with an empty set. If the current value is already in the set, return true. Otherwise add it. If the walk ends, return false.'],
  idea: 'When the walk reaches the second copy of a value, the first copy is already in the set. So a duplicate is found at its second copy with one lookup. If no lookup ever succeeds, all values were different.',
  steps: ['Make an empty set.', 'For each value, ask the set whether it is already there.', 'If yes, return true.', 'If no, add the value to the set.', 'After the last value, return false.'],
  key: 'Ask a set "have I seen this value?" before you add it.',
  recap: ['Start with an empty set: it holds every value seen so far.', 'Look before you add: if the value is already there, return true.', 'Reach the end: every value was new, so return false.'],
  cx: 'O(n) time: one lookup and at most one add per value. O(n) space: with no duplicate, the set holds every value.',
  traps: ['Adding the value before the lookup. Then the first value already finds itself, so even [1, 2] gives true.', 'Using an array with includes in place of a set. Each lookup is then O(n) and the whole thing O(n²).'],
  follow: 'Can you do it without the set? Sort the array and compare neighbours: O(n log n) time, but it changes the order of the input. A one-line version compares the size of a set of all values with the array length, but it never stops early.',
  fn: 'containsDuplicate',
  code: [
    'function containsDuplicate(nums) {',
    '  const seen = new Set();',
    '  for (const x of nums) {',
    '    if (seen.has(x)) return true;      // met this value before',
    '    seen.add(x);',
    '  }',
    '  return false;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [3, 8, 5, 1, 8, 2] }, { nums: [4, 9, 2, 7] }, { nums: [6, 6] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), 1, 12) }),
  tests: [[{ nums: [1, 2, 3, 1] }, true], [{ nums: [1, 2, 3, 4] }, false], [{ nums: [7] }, false], [{ nums: [] }, false], [{ nums: [2, 2] }, true], [{ nums: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2] }, true]],
  brute: d => { for (let i = 0; i < d.nums.length; i++) for (let j = i + 1; j < d.nums.length; j++) if (d.nums[i] === d.nums[j]) return true; return false; },
  run(d) {
    const a = d.nums, F = [], s = rec(F), seen = new Set();
    const show = (i, j) => [A('nums', a, { cls: x => (x === j ? 'hit' : x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < a.length ? [{ n: 'x', i, c: 'p1' }] : [] }), L('seen (a set)', [...seen])];
    s(2, 'Start with an empty set. It will hold every value the walk has passed.', show(-1, -1), []);
    for (let i = 0; i < a.length; i++) {
      const x = a[i], has = seen.has(x);
      const ask = { ask: { q: `The value at index ${i} is ${x}. Is ${x} already in the set?`, right: has ? 'Yes: return true' : 'No: add it and go on', wrong: [has ? 'No: add it and go on' : 'Yes: return true'] } };
      if (has) {
        const j = a.indexOf(x);
        s(4, `${x} is already in the set: it was at index ${j}. The value at index ${i} is its second copy. Return true.`, show(i, j), [['x', x]], Object.assign({ end: true }, ask));
        F.res = true; return F;
      }
      s(4, `${x} is not in the set, so index ${i} is the first place it appears.`, show(i, -1), [['x', x]], ask);
      seen.add(x);
      s(5, `Add ${x} to the set. It now holds ${plural(seen.size, 'value')}.`, show(i, -1), [['x', x], ['size', seen.size]]);
    }
    s(7, a.length ? `All ${plural(a.length, 'value')} were new when the walk met them. Return false.` : 'The array is empty, so there is nothing to repeat. Return false.', show(a.length, -1), [], { end: true });
    F.res = false; return F;
  },
});

DSA.problem({
  num: 383,
  full: {
    text: [
      'You want to write a note by cutting single letters out of a magazine. You get the text of the note, ransomNote, and all the letters of the magazine as one string, magazine.',
      'Decide whether the magazine has enough letters for the whole note.',
      ['Each letter in the magazine can be cut out and used only once. If the note needs a letter twice, the magazine must hold it at least twice.', 'The order of the letters in the magazine does not matter.', 'Letters of the magazine may be left over.'],
    ],
    input: [['ransomNote', 'string', 'the text you want to write'], ['magazine', 'string', 'the letters you may cut out']],
    output: ['boolean', 'true if the note can be written, otherwise false'],
    limits: ['1 ≤ ransomNote.length, magazine.length ≤ 10⁵', 'Both strings use only the lowercase letters a to z.'],
    fits: d => [d.note, d.magazine].every(w => w.length <= 1e5 && /^[a-z]+$/.test(w)),
    notes: [
      'The note needs two a and one b. The magazine "baca" has exactly two a and one b, and the c is left over.',
      'The note needs two b, but the magazine "acab" has only one.',
      'The note needs an a, and the magazine holds only a b.',
    ],
  },
  ask: 'Decide whether a note can be written using only letters cut from a magazine. Each letter of the magazine can be used once. Both strings hold lowercase letters only.',
  signals: ['One string must be built from the letters of another, each used at most once.', 'Only how many of each letter matters, not where they are.'],
  hints: ['The order of the letters in the magazine does not matter. What about it does matter?', 'How many copies of each letter it has. The note needs, for every letter, no more copies than the magazine holds.', 'Count the magazine letters in an array of 26. For each letter of the note, return false if its count is 0. Otherwise subtract 1.'],
  idea: 'The array is a stock with one bucket per letter. The magazine fills the buckets and the note takes letters out, one at a time. A copy of a letter can only serve that same letter, so taking it at once never hurts a later one. An empty bucket means that the note needs more copies than the magazine has. If that never happens, every letter got its own copy.',
  steps: ['Make an array of 26 zeroes.', 'Add 1 for each letter of the magazine.', 'For each letter of the note: if its count is 0, return false.', 'Otherwise subtract 1 and go on.', 'Return true after the last letter.'],
  key: 'Count the letters you have, then spend them on the note.',
  recap: ['Count the magazine letters: 26 counters.', 'Spend one for each letter of the note: take 1 away.', 'The counter is already 0: that letter ran out, so return false.', 'The whole note is written: return true.'],
  cx: 'O(m + n) time: one pass over the m letters of the magazine and one over the n letters of the note. O(1) space: the array always has 26 places.',
  traps: ['Swapping the roles: counting the note and spending with the magazine. The note "a" and the magazine "ab" then give false, because the extra b finds an empty bucket.', 'Checking only that each letter of the note exists in the magazine. "aa" needs two copies of a.', 'Adding a length check like in Valid Anagram. Here the magazine may be longer.'],
  follow: 'It is Valid Anagram (242) with one change: the stock may have letters left at the end. With words in place of letters, use a Map from word to count, and treat a missing word as 0.',
  fn: 'canConstruct',
  code: [
    'function canConstruct(note, magazine) {',
    '  const count = new Array(26).fill(0);       // one bucket per letter',
    '  for (const ch of magazine) count[ch.charCodeAt(0) - 97]++;',
    '  for (const ch of note) {',
    '    const i = ch.charCodeAt(0) - 97;',
    '    if (count[i] === 0) return false;        // the magazine has no copy left',
    '    count[i]--;',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.note, d.magazine),
  presets: [{ note: 'aab', magazine: 'baca' }, { note: 'abb', magazine: 'acab' }, { note: 'a', magazine: 'b' }],
  gen: () => { const str = n => R(n, 0, 2).map(x => 'abc'[x]).join(''); return { note: str(1 + Math.floor(Math.random() * 4)), magazine: str(1 + Math.floor(Math.random() * 7)) }; },
  tests: [[{ note: 'a', magazine: 'b' }, false], [{ note: 'aa', magazine: 'ab' }, false], [{ note: 'aa', magazine: 'aab' }, true], [{ note: 'a', magazine: 'a' }, true], [{ note: 'abc', magazine: 'ab' }, false], [{ note: 'bg', magazine: 'efjbdfbdgfjhhaiigfhbaejahgfbbgbjagbddfgdiaigdadhcfcj' }, true]],
  // Slow and independent: cross out one matching magazine letter for each letter of the note.
  brute: d => { const mag = d.magazine.split(''); for (const ch of d.note) { const at = mag.indexOf(ch); if (at < 0) return false; mag.splice(at, 1); } return true; },
  run(d) {
    const N = d.note, M = d.magazine, F = [], s = rec(F), letters = lettersOf(N, M), count = {}, long = M.length > 12;
    const show = (mi, ni, on, cls) => [A('magazine', M.split(''), { cls: x => (x === mi ? 'on' : x < mi ? 'pre' : ''), ptrs: mi >= 0 && mi < M.length ? [{ n: 'ch', i: mi, c: 'p1' }] : [] }), A('note', N.split(''), { cls: x => (x === ni ? cls || 'on' : x < ni ? 'hit' : ''), ptrs: ni >= 0 && ni < N.length ? [{ n: 'ch', i: ni, c: 'p2' }] : [] }), countTable('count (only the letters that appear)', letters, count, on, cls)];
    s(2, 'count has one bucket for each of the 26 letters, all 0. The table shows only the letters that appear here.', show(-1, -1), []);
    for (let x = 0; x < M.length; x++) { const ch = M[x]; count[ch] = (count[ch] || 0) + 1; if (!long) s(3, `Magazine letter "${ch}": its bucket goes up to ${count[ch]}.`, show(x, -1, ch), [['ch', ch], ['count', count[ch]]]); }
    if (long) s(3, `All ${M.length} magazine letters are counted. Each bucket now shows how many copies are in stock.`, show(M.length, -1), []);
    for (let x = 0; x < N.length; x++) {
      const ch = N[x], c = count[ch] || 0;
      const ask = x < 4 || c === 0 ? { ask: { q: `The note needs the letter "${ch}". Look at its bucket in the table. What happens?`, right: c === 0 ? 'Return false: no copy is left' : 'Take one copy and go on', wrong: [c === 0 ? 'Take one copy and go on' : 'Return false: no copy is left'] } } : {};
      if (c === 0) {
        s(6, `The note needs "${ch}", but its bucket holds 0. The magazine has no copy left, so the note cannot be written. Return false.`, show(M.length, x, ch, 'bad'), [['ch', ch], ['count', 0]], Object.assign({ end: true }, ask));
        F.res = false; return F;
      }
      s(6, `The note needs "${ch}". Its bucket holds ${c}, not 0, so a copy is in stock.`, show(M.length, x, ch), [['ch', ch], ['count', c]], ask);
      count[ch] = c - 1;
      s(7, `Take one "${ch}" out: its bucket drops to ${count[ch]}.`, show(M.length, x, ch), [['ch', ch], ['count', count[ch]]]);
    }
    s(9, `Every letter of the note found a copy in the magazine. Return true.`, show(M.length, N.length), [], { end: true });
    F.res = true; return F;
  },
});
})();
