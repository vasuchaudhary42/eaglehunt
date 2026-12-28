// Full lessons for js/problems/new-3.js: 706, 680, 658. See section 3d of the dsa-course skill.
(() => {
const neg = v => String(v).replace('-', '−');
const said = ([m, ...a]) => `${m}(${a.join(', ')})`;

// ---------- 706 ----------
// A small map with 5 buckets, one row for each. mark: { 'bucket place': class }.
const five = (label, lists, mark = {}, text = p => p.join(': ')) => {
  const w = Math.max(1, ...lists.map(x => x.length));
  return G(label, lists.map((list, b) => Array.from({ length: w }, (_, i) => (i < list.length ? { v: text(list[i]), c: mark[`${b} ${i}`] || '' } : { v: i ? '' : 'empty', c: 'none out' }))), { rh: lists.map((_, b) => 'bucket ' + b) });
};
const only2 = list => [[], [], list, [], []];

DSA.lesson(706, {
  pic: d => [L('the calls, in this order', d.ops.map(said))],
  hand: {
    ask: 'What do these calls return? put and remove return nothing, which is shown as null.',
    why: '5 and 1005 are two different keys, so get finds 10 and 20. The second put with key 5 changes its value to 30. After the remove, key 1005 is gone, and get returns −1.',
    wrong: [
      [[null, null, 10, 20, null, 10, null, -1], 'Here the second put with key 5 is ignored. A put with a known key must change its value.'],
      [[null, null, 10, 20, null, 30, 20, -1], 'Here remove returns the value it takes out. In this task remove returns nothing.'],
      [[null, null, 10, 20, null, 30, null, null], 'Here a missing key gives null. The task asks for −1.'],
    ],
  },
  ideas: [
    {
      name: 'One list of pairs', cx: ['O(n) per call', 'O(n)'],
      say: 'Put every pair into one array. For each call, walk through the array until the key is found.',
      code: ['class MyHashMap {', '  constructor() {', '    this.pairs = [];', '  }', '  put(key, value) {', '    const pair = this.pairs.find(p => p[0] === key);', '    if (pair) pair[1] = value;', '    else this.pairs.push([key, value]);', '  }', '  get(key) {', '    const pair = this.pairs.find(p => p[0] === key);', '    return pair ? pair[1] : -1;', '  }', '  remove(key) {', '    this.pairs = this.pairs.filter(p => p[0] !== key);', '  }', '}'],
      slow: { steps: n => n * n / 4, why: 'Take 5,000 puts with new keys and then 5,000 gets. Each call walks over the pairs one by one, because nothing tells it where the key is.' },
      learn: 'Searching is the slow part. The key itself should tell us where to look.',
    },
    {
      name: 'One place for each key', cx: ['O(1) per call', 'O(largest key)'],
      say: 'Use the key as the index. Make an array with a place for every possible key, from 0 to 1,000,000. The number −1 means "not in the map".',
      code: ['class MyHashMap {', '  constructor() {', '    this.values = Array(1000001).fill(-1);', '  }', '  put(key, value) {', '    this.values[key] = value;', '  }', '  get(key) {', '    return this.values[key];', '  }', '  remove(key) {', '    this.values[key] = -1;', '  }', '}'],
      extra: 'Every call is one step now. But 1,000,001 places are made, and at most 10,000 of them are ever used. With larger keys it is not possible at all.',
      learn: 'An index made from the key needs no search. Now the many keys must fit into few places.',
    },
    {
      name: 'Fewer places', cx: ['O(1) per call', 'O(1), 1,000 places'],
      say: 'Make 1,000 places and use the remainder key % 1000 as the index. It is always between 0 and 999.',
      code: ['class MyHashMap {', '  constructor() {', '    this.values = Array(1000).fill(-1);', '  }', '  put(key, value) {', '    this.values[key % 1000] = value;', '  }', '  get(key) {', '    return this.values[key % 1000];', '  }', '  remove(key) {', '    this.values[key % 1000] = -1;', '  }', '}'],
      fails: { d: { init: [], ops: [['put', 5, 10], ['put', 1005, 20], ['get', 5]] }, why: '5 and 1005 have the same remainder, 5. So the 20 is written over the 10, and key 5 gets the value of another key.' },
      learn: 'With few places, two keys will meet sooner or later. A place must be able to hold several pairs.',
    },
  ],
  best: { name: 'Buckets with short lists', cx: ['O(1) on average', 'O(n + buckets)'], steps: n => Math.round(n + n * n / 4000) },
  sizes: { of: 'calls', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Our code will have 1,000 buckets. The pictures have only 5, so that you can see them all, and the bucket number is key % 5. Now put(7, 40) comes. Which bucket gets the pair?', right: 'Bucket 2', wrong: ['Bucket 1', 'Bucket 0'], show: [five('five empty buckets', [[], [], [], [], []])] },
      note: '7 divided by 5 leaves the remainder 2. A remainder is always from 0 to 4, so every key gets a bucket that exists. And a later get(7) works out the same number again, so it looks in the right place.', panels: [five('after put(7, 40), shown as key: value', only2([[7, 40]]), { '2 0': 'on' })] },
    { ask: { q: 'Next comes put(12, 90), and 12 % 5 is 2 as well. Later we want get(7) and get(12) to work. What must bucket 2 store?', right: 'Both pairs, each with its key', wrong: ['Both values, in the order they came', 'Only the newer pair, with its key'] },
      note: 'Two keys in one bucket: this is called a collision. The bucket is a list, so both pairs fit. From the values 40 and 90 alone, nobody could say which one belongs to 7. So the key is stored too.', panels: [five('after put(12, 90)', only2([[7, 40], [12, 90]]), { '2 1': 'on' })] },
    { ask: { q: 'Now get(22) is called. 22 % 5 is 2 again. What does it return?', right: '−1', wrong: ['90', '40'] },
      note: 'The same bucket does not mean the same key. We compare 22 with 7 and with 12, and neither is equal. We can stop here: if 22 were in the map, it would be in bucket 2 and in no other one.', panels: [five('get(22) compares two keys', only2([[7, 40], [12, 90]]), { '2 0': 'bad', '2 1': 'bad' })] },
    { ask: { q: 'Then comes put(7, 55). How many pairs does bucket 2 hold after it?', right: '2', wrong: ['3', '1'] },
      note: 'Key 7 is there already, so only its value changes. If we just added 7: 55 at the end, a search would still meet the old 7: 40 first. So put must look for the key before it adds anything.', panels: [five('after put(7, 55)', only2([[7, 55], [12, 90]]), { '2 0': 'on' })] },
    { ask: { q: 'Two other maps, each with six keys. The first is spread well. In the second, all keys are multiples of 5. How many keys can one get compare in the second map?', right: '6', wrong: ['2', '1'], show: [five('spread well (only the keys)', [[10], [1], [7, 12], [3], [4]], {}, String)] },
      note: 'All six keys have the remainder 0, so this map is one long list again. That is the worst case, O(n). In the first map a get compares at most two keys. So the lists are short only when the keys are spread well.', panels: [five('all in bucket 0 (only the keys)', [[5, 10, 15, 20, 25, 30], [], [], [], []], { '0 0': 'bad', '0 1': 'bad', '0 2': 'bad', '0 3': 'bad', '0 4': 'bad', '0 5': 'bad' }, String)] },
    { ask: { q: 'Our task has at most 10,000 pairs. We take 1,000 buckets, and the keys are spread evenly. How many pairs are in one bucket?', right: 'About 10', wrong: ['About 1', 'About 100'] },
      note: 'The average length of a list is the number of pairs divided by the number of buckets. About 10 is a small number, so we call it O(1). But this is true only because the task allows 10,000 calls. With a million pairs, each list would have 1,000. A real map adds buckets when it gets full.', panels: [G('10,000 pairs, spread evenly', [[{ v: '2,000', c: 'bad' }, { v: '100', c: '' }, { v: '10', c: 'hit' }]], { rh: ['pairs in each'], ch: ['5 buckets', '100 buckets', '1,000 buckets'] })] },
  ],
  parts: [
    { name: 'Empty buckets', lines: [2, 4], what: 'Make 1,000 empty lists.', why: 'More buckets mean shorter lists. 1,000 is enough for the 10,000 calls of this task.' },
    { name: 'From key to bucket', lines: [6, 7], what: 'Take the remainder of the key and return the list with this number.', why: 'put, get and remove all use this one method, so they always look in the same place.' },
    { name: 'put', lines: [9, 13], what: 'Look for a pair with this key. Change its value, or add a new pair.', why: 'So a key never has two pairs.' },
    { name: 'get', lines: [15, 17], what: 'Look for the pair with this key. Return its value, or −1.', why: 'The test asks for the pair, not for the value. A value of 0 is a normal answer.' },
    { name: 'remove', lines: [19, 22], what: 'Find the place of the pair in the bucket and cut it out.', why: 'findIndex gives −1 for a missing key. Then nothing may be cut.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'Which bucket belongs to a key?', wrong: ['return this.buckets[key];', 'return this.buckets[Math.floor(key / this.size)];'], why: ['There are buckets from 0 to 999 only. For the key 1005 there is no list, and the code stops with an error.', 'The keys 0 to 999 now all share bucket 0. And key 1,000,000 asks for bucket 1,000, which does not exist.'] },
      { line: 12, q: 'The key is in the bucket already. What does put do?', wrong: ['if (pair) bucket.push([key, value]);', 'if (bucket.length > 0) bucket[0][1] = value;'], why: ['Now the key has two pairs. get finds the older one first and returns the old value.', 'The first pair of the bucket can belong to another key. Its value is then overwritten.'] },
      { line: 17, q: 'What does get return?', wrong: ['return (pair && pair[1]) || -1;', 'return pair[1];'], why: ['A stored value of 0 counts as false here, so get returns −1 for a key that is in the map.', 'For a missing key there is no pair. Reading from it stops the code with an error.'] },
      { line: 22, q: 'When and what do we cut out?', wrong: ['bucket.splice(i, 1);', 'if (i) bucket.splice(i, 1);'], why: ['For a missing key, i is −1. splice then cuts the last pair, which belongs to another key.', 'Place 0 counts as false, so the first pair is never removed. And −1 counts as true, so a missing key cuts the last pair.'] },
    ],
  },
  say: [
    'I make an array of buckets. The remainder of the key tells me its bucket, so I search one short list and not all pairs.',
    'Two keys can share a bucket. So I store the key together with the value, and I compare keys inside the bucket.',
    'put looks for the key first, so a key never has two pairs. remove cuts a pair only when the key was found.',
    'There are at most 10,000 pairs. With 1,000 buckets and keys that are spread well, a list has about 10, so a call is O(1) on average. If all keys share a bucket, it is O(n).',
    'With more and more pairs, 1,000 buckets would not be enough. A real map adds buckets when it gets full, so its lists stay short.',
  ],
});

// ---------- 680 ----------
const S = 'baccacb';
const text = (label, s, mark = {}, a, b, names = ['l', 'r']) => A(label, s.split(''), { cls: i => mark[i] || '', ptrs: a === undefined ? [] : [{ n: names[0], i: a, c: 'p1' }, { n: names[1], i: b, c: 'p2' }] });

DSA.lesson(680, {
  pic: d => [A('s', d.s.split(''))],
  hand: {
    ask: 'You may take out one letter or none. Can this text become a palindrome?',
    why: 'Take out the c at index 5. Then "baccab" is left, and it reads the same from both sides.',
    wrong: [[false, 'Taking out the a at index 1 does not work: "bccacb" is no palindrome. But this is only one of seven letters that could go.']],
  },
  ideas: [
    {
      name: 'Try every letter', cx: ['O(n²)', 'O(n)'],
      say: 'Test the text itself. Then take out each letter once, and test every new text from both ends.',
      code: ['function validPalindrome(s) {', '  const isPalindrome = t => {', '    for (let i = 0, j = t.length - 1; i < j; i++, j--)', '      if (t[i] !== t[j]) return false;', '    return true;', '  };', '  if (isPalindrome(s)) return true;', '  for (let i = 0; i < s.length; i++)', '    if (isPalindrome(s.slice(0, i) + s.slice(i + 1))) return true;', '  return false;', '}'],
      slow: { steps: n => n * n, why: 'There are n letters to try, and each try copies the whole text of n letters.' },
      learn: 'Most letters are not worth a try. The first pair that does not fit shows us where the problem is.',
    },
    {
      name: 'Look one letter ahead', cx: ['O(n)', 'O(1)'],
      say: 'Walk inwards from both ends. At a difference, look at the next letter on the left. If it fits the right letter, skip the left one. Else skip the right one.',
      code: ['function validPalindrome(s) {', '  let l = 0, r = s.length - 1, removed = 0;', '  while (l < r) {', '    if (s[l] === s[r]) {', '      l++;', '      r--;', '    } else {', '      removed++;', '      if (removed > 1) return false;', '      if (s[l + 1] === s[r]) l++;', '      else r--;', '    }', '  }', '  return true;', '}'],
      fails: { d: { s: 'baccacb' }, why: 'At a and c, the next letter on the left is a c, so it fits. The code skips the a. But one pair later, c and a do not fit. Skipping the c on the right would have worked.' },
      learn: 'One look ahead does not prove a choice. We have to follow a choice to its end.',
    },
  ],
  best: { name: 'Try two, not all', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'letters', n: [10, 1000, 100000] },
  see: () => [
    { note: 'l and r walk inwards. The outer pair b and b is equal. Then a and c are different, so this text is no palindrome yet. One letter must go. Seven letters are there: which of them can repair this pair?', panels: [text('the first difference', S, { 0: 'pre', 6: 'pre', 1: 'r2', 5: 'r2' }, 1, 5)] },
    { ask: { q: 'We take out a letter between l and r, for example the c at index 3. What happens to the a and the c?', right: 'They still face each other', wrong: ['Each of them gets a new partner', 'They move into the middle'] },
      note: 'The a is still the second letter from the left, and the c is still the second from the right. So they are compared again, and they are still different. No letter between l and r can help.', panels: [text('without the c at index 3', 'bacacb', { 0: 'pre', 5: 'pre', 1: 'bad', 4: 'bad' })] },
    { ask: { q: 'Can a letter outside l and r help? We take out the b at index 0. Which letter must now be equal to the b at the right end?', right: 'The a from index 1', wrong: ['The c from index 5', 'None, the b has no partner now'], show: [text('all seven letters again', S, { 0: 'pre', 6: 'pre', 1: 'r2', 5: 'r2' }, 1, 5)] },
      note: 'Every letter after the gap moves one place to the left. So the a takes the place of the b and gets its old partner. a and b are different, so this removal fails. It could only work if the two neighbours were the same letter.', panels: [text('without the b at index 0', 'accacb', { 0: 'bad', 5: 'bad' })] },
    { ask: { q: 'In "aaabaa" the neighbours are the same letter. The first difference is at index 2 and 3. We take out the a at index 0, at index 1 or at index 2. What do we get?', right: 'The same text all three times', wrong: ['Three texts, and only one is a palindrome', 'Three different palindromes'], show: [text('another text: aaabaa', 'aaabaa', { 0: 'pre', 1: 'pre', 4: 'pre', 5: 'pre', 2: 'r2', 3: 'r2' }, 2, 3)] },
      note: 'After an outer removal, each letter up to l takes the place of the one before it. So all of them must be the same letter, or a pair breaks. But then we can take out the letter at l instead and get the same text. The right side works in the same way.', panels: [0, 1, 2].map(i => text('without index ' + i, 'aabaa', { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit' })) },
    { ask: { q: 'Back to our text. Only the a at l or the c at r can go. First we take out the a. Which part must we still check?', right: 'Index 2 to 5', wrong: ['Index 0 to 6, the whole text', 'Index 2 to 4'], show: [text('two choices are left', S, { 0: 'pre', 6: 'pre', 1: 'r2', 5: 'r2' }, 1, 5)] },
      note: 'The outer pair is finished. The c at r stays, so it needs a new partner, and this is the c at index 2. They fit. But then c and a are different. Our one removal is used up, so this choice fails.', panels: [text('without the a: c c a c', S, { 0: 'pre', 6: 'pre', 1: 'bad', 2: 'on', 5: 'on', 3: 'r2', 4: 'r2' }, 3, 4, ['i', 'j'])] },
    { ask: { q: 'The choice without the a has failed. What do we know now?', right: 'Only the c at r is left to try', wrong: ['The answer is false', 'Two letters have to go'] },
      note: 'So we go back to the difference and take out the c at index 5. Index 1 to 4 is a, c, c, a: a palindrome. The answer is true. If this check failed too, the answer would be false, because no third choice exists.', panels: [text('without the c: a c c a', S, { 0: 'pre', 6: 'pre', 5: 'bad', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit' })] },
  ],
  parts: [
    { name: 'A strict check', lines: [2, 8], what: 'same(i, j) says whether the part from index i to j is a palindrome.', why: 'It runs after the removal. So one more difference means false at once.' },
    { name: 'Walk inwards', lines: [10, 11], what: 'Start with one pointer at each end, and go on while a pair is left.', why: 'Equal outer pairs stay finished, whatever is taken out further inside.' },
    { name: 'The first difference', lines: [12, 12], what: 'Check the part without the left letter. If it fails, check the part without the right letter.', why: 'One of these two letters must go, and only a full check shows which one. The return ends the walk here.' },
    { name: 'An equal pair', lines: [13, 14], what: 'Move both pointers one place inwards.', why: 'No letter was taken out, so both sides move by the same step.' },
    { name: 'No difference', lines: [16, 16], what: 'Return true.', why: 'The text was a palindrome from the start, and "at most one" allows no removal.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'A pair is different in the check after the removal. What now?', wrong: ['if (s[i] !== s[j]) return same(i + 1, j) || same(i, j - 1);', 'if (s[i] !== s[j]) i++;'], why: ['This takes out another letter at each new difference. Then every text gives true in the end.', 'The difference is skipped and never reported, so the check always ends with true.'] },
      { line: 12, q: 'What happens at the first difference?', wrong: ['if (s[l] !== s[r]) return same(l + 1, r);', 'if (s[l] !== s[r]) return same(l + 1, r - 1);'], why: ['Only the left letter is tried. In "baccacb" the right one must go.', 'This takes out both letters. "abcda" would give true, although two letters are gone.'] },
      { line: 16, q: 'The pointers have met, and no pair was different. What is the answer?', wrong: ['return false;'], why: ['All pairs are equal, so the text is a palindrome already. "level" would give false here.'] },
    ],
  },
  say: [
    'I compare the letters from both ends. As long as they are equal, these pairs are finished.',
    'At the first difference, one of the two letters must go. A letter between them does not change this pair. An outer letter helps only inside a run of equal letters, and then the letter at the pointer works too.',
    'So there are two choices. I check the rest without the left letter, and then without the right one. No more differences are allowed.',
    'Looking only at the next letter is not enough, because a choice can fail later.',
    'It is one walk and at most two checks, so O(n) time, with O(1) space.',
  ],
});

// ---------- 658 ----------
const N = [1, 3, 4, 6, 8, 10, 12, 15];
const starts = (lo, hi, mid) => [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(mid === undefined ? [] : [{ n: 'mid', i: mid, c: 'p3' }]);
// The group of k values from index m: its first value would leave, the value after it would enter.
const group = (label, a, m, k, ptrs = []) => A(label, a, { cls: i => (i === m ? 'on' : i === m + k ? 'r2' : i > m && i < m + k ? 'sel' : ''), ptrs });

DSA.lesson(658, {
  pic: d => [A('arr', d.arr.map(neg)), L('also given', [`k = ${d.k}`, `x = ${neg(d.x)}`])],
  hand: {
    ask: 'Which three values are closest to 9? Return them in rising order.',
    why: '8 and 10 are 1 away. Then 6 and 12 are both 3 away, and the smaller value wins. So the 6 is the third one.',
    wrong: [
      [[8, 10, 12], '6 and 12 are equally far from 9. The rule says that the smaller value is chosen, so the 6 is in.'],
      [[8, 10, 6], 'These are the right values, but in the order of their distance. The answer must rise from small to large.'],
      [[4, 6, 8], 'These are the last three values below 9. But the 10 is closer to 9 than the 4 and the 6.'],
    ],
  },
  ideas: [
    {
      name: 'Sort by distance', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort all values by their distance to x, and by value when the distance is equal. Take the first k. Then sort these from small to large.',
      code: ['function findClosestElements(arr, k, x) {', '  const near = arr.slice().sort((a, b) => Math.abs(a - x) - Math.abs(b - x) || a - b);', '  return near.slice(0, k).sort((a, b) => a - b);', '}'],
      slow: { steps: n => n * Math.ceil(Math.log2(n)), why: 'It is right, but the array was sorted already. We destroy this order, build another one, and then repair it.' },
      learn: 'In a sorted array the values far from x stand at the two ends. We can drop them there.',
    },
    {
      name: 'Shrink from both ends', cx: ['O(n)', 'O(1)'],
      say: 'Start with the whole array. Compare the first and the last value, and drop the one that is further from x. Stop when k values are left.',
      code: ['function findClosestElements(arr, k, x) {', '  let l = 0, r = arr.length - 1;', '  while (r - l + 1 > k) {', '    if (Math.abs(arr[l] - x) > Math.abs(arr[r] - x)) l++;', '    else r--;', '  }', '  return arr.slice(l, r + 1);', '}'],
      slow: { steps: n => n, why: 'No sorting is needed. But with a small k, nearly all values are dropped one by one. In a sorted array we can hope to drop half of them at once.' },
      learn: 'What is left is always one group of k neighbours. So the only unknown thing is where it starts.',
    },
  ],
  best: { name: 'Search the start', cx: ['O(log(n − k) + k)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'values, with a small k', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Here k is 3 and x is 9. Say the 6 and the 10 are both in the answer. What about the 8 between them?', right: 'It must be in the answer too', wrong: ['It is in only if x is 8', 'It can be left out for the 12'], show: [A('arr, with x = 9', N, { cls: i => (i === 3 || i === 5 ? 'sel' : i === 4 ? 'on' : '') })] },
      note: 'A value between two others is never further from x than both of them. So the answer has no gaps: it is a group of k neighbours. Around x the distances are small, and they grow to both sides.', panels: [A('arr', N, { cls: i => (i > 2 && i < 6 ? 'hit' : '') }), A('distance to 9', [8, 6, 5, 3, 1, 1, 3, 6], { cls: i => (i > 2 && i < 6 ? 'hit' : '') })] },
    { ask: { q: 'We look for a group of 3 neighbours in 8 values. At which indexes can it start?', right: '0 to 5', wrong: ['0 to 7', '0 to 4'] },
      note: 'The last group is 10, 12, 15. It starts at index 5, which is 8 − 3. From index 6 on, fewer than 3 values are left. So lo and hi do not mark the ends of a group. They mark the first and the last start that is still possible.', panels: [A('the possible starts', N, { cls: i => (i < 6 ? 'sel' : ''), ptrs: starts(0, 5) })] },
    { ask: { q: 'The middle start is 2, with the group 4, 6, 8. We compare it with the next group 6, 8, 10. Which values decide which group is better?', right: 'Only the 4 and the 10', wrong: ['All six distances to x', 'Only the 6 and the 8'] },
      note: 'The 6 and the 8 are in both groups. When the group moves right, the 4 leaves and the 10 enters. They stand at mid and at mid + k. The 4 is 5 away from 9, and the 10 is only 1 away. So moving right is better.', panels: [group('4 would leave, 10 would enter', N, 2, 3, starts(0, 5, 2))] },
    { ask: { q: 'So start 3 is better than start 2. What about the starts 0 and 1?', right: 'They are ruled out too', wrong: ['Each one still needs its own test', 'One of them may be better than 3'] },
      note: 'We move when 9 − leaves is more than enters − 9. From left to right, the first number never grows and the second never falls. So after the first no, no yes can follow, and halving finds this first no. A minus means that the value has not reached x. Now lo is 3.', panels: [G('one place further right?', [[1, 3, 4, 6, 8].map(v => ({ v, c: '' })), [6, 8, 10, 12, 15].map(v => ({ v, c: '' })), [8, 6, 5, 3, 1].map(v => ({ v, c: '' })), ['−3', '−1', 1, 3, 6].map(v => ({ v, c: '' })), ['yes', 'yes', 'yes', '?', '?'].map((v, i) => ({ v, c: i < 3 ? 'out' : 'on' }))], { rh: ['leaves', 'enters', '9 − leaves', 'enters − 9', 'move?'], ch: ['start 0', '1', '2', '3', '4'] })] },
    { ask: { q: 'The starts 3, 4 and 5 are left, so the middle is 4. The 8 would leave and the 15 would enter. Which starts are possible after this comparison?', right: '3 and 4', wrong: ['Only 3', 'Only 4'], show: [group('8 would leave, 15 would enter', N, 4, 3, starts(3, 5, 4))] },
      note: 'The 8 is 1 away from 9, and the 15 is 6 away. So we do not move right, and start 5 is out. Start 4 may be the answer. But start 3 could be a no as well, and then it is the first one. So hi moves onto mid and not to mid − 1.', panels: [A('the starts 3 and 4 are left', N, { cls: i => (i === 3 || i === 4 ? 'sel' : i < 3 || i > 6 ? 'out' : ''), ptrs: starts(3, 4) })] },
    { ask: { q: 'Look at start 3, with the group 6, 8, 10. The 6 would leave and the 12 would enter. Both are 3 away from 9. What do we do?', right: 'Stay, the smaller value wins', wrong: ['Move, the larger value wins', 'Either way, both groups are right'], show: [group('6 would leave, 12 would enter', N, 3, 3, starts(3, 4, 3))] },
      note: 'The two groups differ only in the 6 and the 12, and at a tie the task wants the 6. So a tie is a no: the code uses > and not >=. hi moves onto 3, where lo already is. One start is left, and its group is 6, 8, 10.', panels: [A('hi moves onto mid, and only start 3 is left', N, { cls: i => (i > 2 && i < 6 ? 'hit' : 'out'), ptrs: starts(3, 3) })] },
    { ask: { q: 'Now equal values: k is 2 and x is 5. At start 1, a 2 would leave and a 2 would enter. Without a sign, both are 3 away. What goes wrong if we treat this as a tie?', right: 'We stay left, but the 5 is on the right', wrong: ['We move right, but the answer is on the left', 'Nothing, because the two groups are equal'], show: [group('arr, with x = 5', [1, 2, 2, 2, 5], 1, 2, starts(0, 3, 1))] },
      note: 'So we keep the sign. It is 5 − 2 = 3 for the leaving value, and 2 − 5 = −3 for the entering one. The minus says that the entering value has not reached x yet. So closer values can only stand further right. 3 is more than −3, and we move right.', panels: [A('the start moves on to index 2 or 3', [1, 2, 2, 2, 5], { cls: i => (i < 2 ? 'out' : i > 2 ? 'hit' : ''), ptrs: starts(2, 3) })] },
    { ask: { q: '"Shrink from both ends" used Math.abs and was right. Take k = 2 and x = 2: the 5 and the 1 are dropped, and both ends are a 2. Why is this tie harmless?', right: 'Every value between the ends is a 2 too', wrong: ['At a tie it keeps the larger value', 'The ends are always neighbours'], show: [A('arr, with x = 2', [1, 2, 2, 2, 5])] },
      note: 'There, l and r are the ends of all that is left. Equal ends mean that all values left are equal, so any of them can go. The binary search compares two values in the middle. Better values can stand outside them, like the 5 before, and Math.abs would hide on which side.', panels: [A('shrinking, with x = 2: one more value must go', [1, 2, 2, 2, 5], { cls: i => (i > 0 && i < 4 ? 'sel' : 'out'), ptrs: [{ n: 'l', i: 1, c: 'p1' }, { n: 'r', i: 3, c: 'p2' }] })] },
  ],
  parts: [
    { name: 'All possible starts', lines: [2, 2], what: 'The start is any index from 0 to arr.length − k.', why: 'A group of k values that starts later would run over the end.' },
    { name: 'Take the middle start', lines: [3, 4], what: 'While more than one start is possible, try the one in the middle.', why: 'mid is below hi, so arr[mid + k] always exists.' },
    { name: 'Leave or enter', lines: [5, 6], what: 'If x − arr[mid] is the larger difference, drop mid and all starts before it. Else drop all starts after mid.', why: 'The sign says on which side of x a value stands. At a tie the smaller value wins, so mid stays.' },
    { name: 'The group', lines: [8, 8], what: 'Copy the k values from the start that is left.', why: 'They are neighbours in a sorted array, so they are in rising order already.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which starts are possible?', wrong: ['let lo = 0, hi = arr.length - k - 1;'], why: ['The last group is missing. With [1, 2, 3], k = 1 and x = 3, the 3 can never be returned.'] },
      { line: 5, q: 'When is the start further right than mid?', wrong: ['if (x - arr[mid] >= arr[mid + k] - x) lo = mid + 1;', 'if (Math.abs(x - arr[mid]) > Math.abs(arr[mid + k] - x)) lo = mid + 1;', 'if (x - arr[mid] > arr[mid + k - 1] - x) lo = mid + 1;'], why: ['At equal distance this throws out the smaller value, but the smaller one must win.', 'Two equal values look like a tie here, even when x is larger than both. The search then stays too far left.', 'mid + k − 1 is still inside the group. The value that would enter stands one place later.'] },
      { line: 6, q: 'Moving right is not better. Which starts stay?', wrong: ['else hi = mid - 1;'], why: ['The group at mid may be the answer, and this line throws it away.'] },
    ],
  },
  say: [
    'The array is sorted, so the k closest values are neighbours. I only have to find where this group starts.',
    'I do a binary search over the starts, from 0 to n minus k.',
    'For a middle start I compare two values: the one that would leave on the left, and the one that would enter on the right.',
    'If the entering value is closer, the start is further right. If not, or at equal distance, I keep the middle, because the smaller value wins.',
    'I compare with the sign and not with absolute values. Else two equal values left of x would look like a tie, and the search would stop too far left. The cost is O(log(n − k) + k).',
  ],
});
})();
