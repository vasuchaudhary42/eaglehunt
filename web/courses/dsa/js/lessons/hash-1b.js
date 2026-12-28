// Full lessons for js/problems/hash-1.js, part 2: 219, 242, 2352, 217, 383. The format is in section 3d of the dsa-course skill.
(() => {
// at({ 3: 'on' }): colours cells by place. map: a map or a count, written as "key → value".
const at = marks => i => marks[i] || '';
const map = (label, pairs) => L(label, pairs.map(([k, v]) => `${k} → ${v}`), 'map');
// A row of values with one pointer under it.
const row = (label, vals, marks, name, i) => A(label, [...vals], { cls: at(marks || {}), ptrs: name ? [{ n: name, i, c: 'p1' }] : [] });
// Letter counts, one column per letter. rows: [[name, numbers], ...]; on: { 'row,column': class }.
const counts = (label, letters, rows, on = {}) => G(label, rows.map(([, r], y) => r.map((v, x) => ({ v, c: on[`${y},${x}`] || '' }))), { rh: rows.map(r => r[0]), ch: [...letters] });

// 219: the numbers, and under each earlier copy its distance to i.
const FIVES = [5, 8, 5, 3, 5, 5];
const gaps = (label, i, gap, marks) => G(label, [FIVES.map((v, x) => ({ v, c: x === i ? 'on' : marks[x] || '' })), FIVES.map((_, x) => ({ v: gap[x] || '', c: marks[x] || '' }))], { rh: ['nums', 'gap to i'], ch: FIVES.map((_, x) => (x === i ? 'i = ' + x : x)) });

DSA.lesson(219, {
  hand: {
    ask: 'Here k is 2. Do two equal values stand at most 2 indexes apart?',
    why: 'The two 1s stand at indexes 0 and 3, the 2s at 1 and 4, the 3s at 2 and 5. Each gap is 3, and 3 is more than 2.',
    wrong: [[true, 'There are equal values, but that is only half of the question. Their indexes must also be close enough.']],
  },
  ideas: [
    {
      name: 'Look at the next k', cx: ['O(n × k)', 'O(1)'],
      say: 'Stand on each value and compare it with the next k values. If one of them is equal, the answer is true.',
      code: ['function containsNearbyDuplicate(nums, k) {', '  for (let i = 0; i < nums.length; i++)', '    for (let j = i + 1; j < nums.length && j <= i + k; j++)', '      if (nums[i] === nums[j]) return true;', '  return false;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'k can be as large as the array. Then, without a duplicate, every value is compared with all values after it. The numbers here show that case.' },
      learn: 'At each index we need one fact: where did this value stand before?',
    },
    {
      name: 'Remember the first place', cx: ['O(n)', 'O(n)'],
      say: 'Keep a map from value to index. When a value is new, store its index. When it comes again, measure the gap to the stored index.',
      code: ['function containsNearbyDuplicate(nums, k) {', '  const first = new Map();', '  for (let i = 0; i < nums.length; i++) {', '    const x = nums[i];', '    if (!first.has(x)) first.set(x, i);', '    else if (i - first.get(x) <= k) return true;', '  }', '  return false;', '}'],
      fails: { d: { nums: [1, 0, 1, 1], k: 1 }, why: 'The map keeps index 0 for the value 1. The last 1 stands at index 3, so the code measures 3 − 0 = 3. But another 1 stands right before it, at index 2.' },
      learn: 'A map makes the search fast. But we must choose which copy it remembers.',
    },
  ],
  best: { name: 'Remember the last place', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => [
    { note: 'A new example, with four 5s. We stand on the 5 at i = 4. Two copies came before it, at indexes 0 and 2. Their gaps to i are 4 and 2.', panels: [gaps('two earlier copies', 4, { 0: 4, 2: 2 }, { 0: 'sel', 2: 'sel' })] },
    { ask: { q: 'k is not chosen yet. For which k is the 5 at index 0 close enough to i, but the 5 at index 2 too far?', right: 'For no k at all', wrong: ['For k = 4, the gap of index 0', 'For k = 3, between the two gaps'] },
      note: 'Index 0 needs a k of 4 or more, and then the gap 2 is allowed too. So the nearest copy answers for all older ones. The map, called last, needs one index per value.', panels: [gaps('only the nearest copy counts', 4, { 0: 4, 2: 2 }, { 0: 'out', 2: 'sel' }), map('last (value → index)', [[5, 2], [8, 1], [3, 3]])] },
    { ask: { q: 'Let k be 1. The gap 2 is too big, so the walk goes on. Which of these 5s can still matter to a later 5?', right: 'Only the one at index 4', wrong: ['The one at index 2, it was the nearest', 'All three, the next gap is not known yet'] },
      note: 'For every later place, index 4 is nearer than 2 and 0. That stays true, because all gaps grow by 1 with each step. So index 4 replaces index 2 in the map.', panels: [row('nums, k = 1', FIVES, { 0: 'out', 2: 'out', 4: 'hit' }, 'i', 4), map('last (value → index)', [[5, 4], [8, 1], [3, 3]])] },
    { ask: { q: 'i moves to 5 and finds another 5. What if we store its index first and measure the gap after that?', right: 'The gap is always 0', wrong: ['The gap is still 1, so nothing changes', 'The map then holds two indexes for 5'] },
      note: 'Then the 5 would find itself, and even a single value would give true. So we look first and store after that. The lookup finds index 4. The gap is 5 − 4 = 1, and k is 1: return true.', panels: [row('nums, k = 1', FIVES, { 4: 'hit', 5: 'on' }, 'i', 5), map('last, before we store index 5', [[5, 4], [8, 1], [3, 3]])] },
  ],
  parts: [
    { name: 'The memory', lines: [2, 2], what: 'Make an empty map from a value to an index.', why: 'We search by value and need an index back. A set could only say yes or no.' },
    { name: 'Walk', lines: [3, 4], what: 'Go over the indexes and read the value x.', why: 'We need i itself, because the limit k is about indexes.' },
    { name: 'Look back', lines: [5, 5], what: 'If x came before and the gap is at most k, return true.', why: 'If even the nearest copy is too far away, no older copy can help.' },
    { name: 'Replace', lines: [6, 6], what: 'Store i for x. An older index is overwritten.', why: 'From the next step on, this copy is the nearest one.' },
    { name: 'No pair', lines: [8, 8], what: 'Return false after the walk.', why: 'Every pair has a later member. Each index was tested as that later member.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When have we found a good pair?', wrong: ['if (last.has(x) && i - last.get(x) < k) return true;', 'if (last.get(x) && i - last.get(x) <= k) return true;'], why: ['A gap of exactly k is allowed. In [4, 7, 5, 4] with k = 3 the gap is 3, and this line misses it.', 'The stored index can be 0, and 0 counts as false in a test. A copy at index 0 is never found.'] },
      { line: 6, q: 'What do we remember before the next step?', wrong: ['if (!last.has(x)) last.set(x, i);', 'last.set(i, x);'], why: ['This keeps the oldest copy. A nearer one is forgotten, as in [1, 0, 1, 1] with k = 1.', 'Key and value are switched. The map is searched by value, but here its keys are indexes.'] },
    ],
  },
  say: [
    'For each value I want to know if the same value stood at most k indexes earlier.',
    'Checking the k neighbours each time costs O(n × k), so I use a map from value to index.',
    'I keep only the latest index. If the nearest copy is too far away, all older copies are too.',
    'I look first and store after that, so a value never finds itself. It takes O(n) time and O(n) space.',
  ],
});

// 242: both strings above the counts of s that are still unused.
const spend = (s, t, i, cls, letters, left, on) => [row('s', s), row('t', t, { ...Object.fromEntries([...t].slice(0, i).map((_, x) => [x, 'pre'])), [i]: cls }, i < t.length ? 'ch' : '', i), counts('count = copies of s not used yet', letters, [['count', left]], on)];

DSA.lesson(242, {
  hand: {
    ask: 'Can you put the letters of s in a new order and get exactly t?',
    why: 'Both words use e, i, l, n, s and t, each one time. Only the order is different, so t is an anagram of s.',
    wrong: [[false, 'The two words are not equal, but they do not have to be. The order of the letters is free.']],
  },
  ideas: [
    {
      name: 'Is every letter there?', cx: ['O(n²)', 'O(1)'],
      say: 'Compare the lengths. Then check that s contains each letter of t.',
      code: ['function isAnagram(s, t) {', '  if (s.length !== t.length) return false;', '  for (const ch of t)', '    if (!s.includes(ch)) return false;', '  return true;', '}'],
      fails: { d: { s: 'aab', t: 'abb' }, why: 'The second b of t finds the same b of s again. Nothing remembers that this b is already used. So the code says true, but s has only one b.' },
      learn: 'It is not enough that a letter exists. The number of copies must fit.',
    },
    {
      name: 'Sort both', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort the letters of both strings. Copies of a letter now stand together, and two anagrams become the same text.',
      code: ['function isAnagram(s, t) {', "  const sorted = text => [...text].sort().join('');", '  return sorted(s) === sorted(t);', '}'],
      slow: { steps: n => Math.round(2 * n * Math.log2(n)), why: 'It is right and short, and fine for a small input. But sorting works to bring the letters into order, and the question does not ask for an order.' },
      learn: 'Two strings are anagrams when each letter has the same count in both.',
    },
  ],
  best: { name: 'Count and spend', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'letters in each string', n: [10, 1000, 50000] },
  see: () => [
    { note: 'A new example: s is "aabc" and t is "abbc". We could count both strings and compare the two rows. a and b differ, so the answer is false. But one row is enough, as the next picture shows.', panels: [counts('how often each letter appears', 'abc', [['s', [2, 1, 1]], ['t', [1, 2, 1]]], { '0,0': 'bad', '1,0': 'bad', '0,1': 'bad', '1,1': 'bad' })] },
    { ask: { q: 'We keep only the row of s. Each letter of t takes one copy out of it. t is "abbc". What shows us that t does not fit?', right: 'The second b finds a count of 0', wrong: ['The first b brings its count down to 0', 'Only a last look at all the counts'] },
      note: 'The first b took the only b of s. That was allowed. The second b finds nothing left, so we return false here. The c is not even read.', panels: spend('aabc', 'abbc', 2, 'bad', 'abc', [1, 0, 1], { '0,1': 'bad' }) },
    { ask: { q: 'We stop when a letter appears too often in t. Now say t has as many letters as s, but one a less. What else must be true?', right: 'Another letter appears too often', wrong: ['Nothing else, one a is just left over', 'All the other letters fit exactly'] },
      note: 'Both strings have 4 places. If t uses one a less, another letter must fill that place. Here it is a second c, and it finds 0. So "too few" always shows up as "too many" of another letter.', panels: spend('aabc', 'abcc', 3, 'bad', 'abc', [1, 0, 0], { '0,2': 'bad' }) },
    { note: 'Here every letter of t found a copy. Four letters were taken out of four, so nothing can be left. We return true, and we do not have to look at the counts again.', panels: spend('aabc', 'caba', 4, '', 'abc', [0, 0, 0], { '0,0': 'hit', '0,1': 'hit', '0,2': 'hit' }) },
    { ask: { q: 'Now s is "aab" and t is "ab". What would this loop notice if nobody compared the lengths?', right: 'Nothing at all', wrong: ['The a that is left over', 'That t ends before s does'] },
      note: 'Both letters of t find a copy, so the code would return true. The loop never sees the a that is left. That is why the lengths are compared first: only with equal lengths can nothing be left over.', panels: spend('aab', 'ab', 2, '', 'ab', [1, 0], { '0,0': 'bad' }) },
  ],
  parts: [
    { name: 'Lengths', lines: [2, 2], what: 'Return false if the lengths differ.', why: 'The loop over t cannot see letters of s that are left over. This line rules them out.' },
    { name: 'Count s', lines: [3, 4], what: 'Make 26 zeroes. Each letter of s raises its own place by 1.', why: 'The code of "a" is 97. Minus 97, the letters a to z become the places 0 to 25.' },
    { name: 'Read t', lines: [5, 6], what: 'Take each letter of t and find its place in the array.', why: 'Both strings must use the same places, so the formula is the same.' },
    { name: 'Nothing left?', lines: [7, 7], what: 'Return false if the count is 0.', why: 'All copies of this letter are used, so t has one too many.' },
    { name: 'Take one', lines: [8, 8], what: 'Lower the count by 1.', why: 'A copy of s may be used only once.' },
    { name: 'All found', lines: [10, 10], what: 'Return true.', why: 'As many letters were taken out as were put in. So every count is 0.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What must be settled before we count?', wrong: ['if (s.length < t.length) return false;', 'if (s === t) return true;'], why: ['This lets a longer s pass. For "ab" and "a", the b is left over and the code returns true.', 'It is true for equal strings, but it does not stop different lengths. "ab" and "a" still pass.'] },
      { line: 7, q: 'When does t not fit?', wrong: ['if (count[i] < 0) return false;', 'if (!s.includes(ch)) return false;'], why: ['We test before we subtract, so a count of 0 already means that no copy is left. "a" and "b" would pass.', 's never changes, so one b can be found many times. "aab" and "abb" would pass.'] },
      { line: 8, q: 'The letter of t found a copy. What happens to the count?', wrong: ['count[i]++;'], why: ['The number of copies grows, so it never reaches 0. The one b of "aab" would be enough for both b of "abb".'] },
    ],
  },
  say: [
    'Order does not matter in an anagram. Only the number of copies of each letter does.',
    'Sorting both strings works in O(n log n). Counting is enough, and it takes O(n).',
    'I count the letters of s, and each letter of t takes one copy out. If there is none left, I return false.',
    'I compare the lengths first. With equal lengths, a missing letter always means that another one appears too often.',
    'The array always has 26 places, so the extra space is O(1).',
  ],
});

// 2352: the grid with one line marked, and the map of the row keys.
const GRID = [[3, 5, 1], [1, 4, 4], [1, 4, 4]];
const grid = (label, g, cls = () => '') => G(label, g.map((r, y) => r.map((v, x) => ({ v, c: cls(y, x) }))), { rh: g.map((_, y) => 'row ' + y), ch: g.map((_, x) => 'col ' + x) });
const keys = (label, pairs) => map(label, pairs.map(([k, n]) => [`"${k}"`, n]));

DSA.lesson(2352, {
  hand: {
    preset: 1,
    ask: 'How many pairs of one row and one column hold the same values in the same order?',
    why: 'Row 0 and column 0 are both 3, 1, 2, 2. Row 2 and row 3 are both 2, 4, 2, 2, and so is column 2. That makes 1 + 2 = 3 pairs.',
    wrong: [
      [2, 'This counts the match with column 2 only once. Row 2 and row 3 are two rows, so each makes its own pair.'],
      [4, 'This also counts row 2 with row 3. A row is compared only with columns, never with another row.'],
    ],
  },
  ideas: [
    {
      name: 'Compare cell by cell', cx: ['O(n³)', 'O(1)'],
      say: 'Take each row with each column. Walk along both and compare the cells. If all are equal, count one pair.',
      code: ['function equalPairs(grid) {', '  const n = grid.length;', '  let pairs = 0;', '  for (let r = 0; r < n; r++)', '    for (let c = 0; c < n; c++) {', '      let i = 0;', '      while (i < n && grid[r][i] === grid[i][c]) i++;', '      if (i === n) pairs++;', '    }', '  return pairs;', '}'],
      slow: { steps: n => n * n * n, why: 'There are n × n pairs, and one pair can cost n comparisons. The same row is read again for every column.' },
      learn: 'Read each row once, and store it so that a column can look it up.',
    },
    {
      name: 'Rows as map keys', cx: ['O(n²)', 'O(n²)'],
      say: 'Put each row into a map and count it. Then collect each column in an array and look it up.',
      code: ['function equalPairs(grid) {', '  const n = grid.length, rows = new Map();', '  for (const row of grid) rows.set(row, (rows.get(row) || 0) + 1);', '  let pairs = 0;', '  for (let c = 0; c < n; c++) {', '    const col = grid.map(row => row[c]);', '    pairs += rows.get(col) || 0;', '  }', '  return pairs;', '}'],
      fails: { d: { grid: [[3, 2, 1], [1, 7, 6], [2, 7, 7]] }, why: 'The column 2, 7, 7 is a new array. For a JavaScript map, two arrays are never the same key, even when they hold the same values. So every lookup finds nothing.' },
      learn: 'The key must be a plain value that is equal when the cells are equal.',
    },
  ],
  best: { name: 'Rows as text keys', cx: ['O(n²)', 'O(n²)'], steps: n => 2 * n * n },
  sizes: { of: 'rows and columns', n: [10, 50, 200] },
  see: () => [
    { note: 'Two texts are equal when they have the same characters in the same order. So we join the cells of row 0 with commas and use the text "3,5,1" as its key. The map rows counts how many rows have each key.', panels: [grid('row 0 becomes a key', GRID, y => (y === 0 ? 'on' : '')), keys('rows (key → how many rows)', [['3,5,1', 1]])] },
    { ask: { q: 'Rows 1 and 2 are both 1, 4, 4. What if the map kept only a yes for each key, and no number?', right: 'A matching column would count one row too few', wrong: ['Nothing changes, a match is a match', 'The two rows would then need two different keys'] },
      note: 'Both rows give the text "1,4,4", so they meet at one key. A column that is equal to one of them is equal to both. It must get 2 pairs, so we need the number.', panels: [grid('two rows, one key', GRID, y => (y > 0 ? 'on' : '')), keys('rows (key → how many rows)', [['3,5,1', 1], ['1,4,4', 2]])] },
    { note: 'Now the columns, each read from top to bottom. Column 0 gives "3,1,1". No row has this key, so it adds 0 pairs. Column 1 gives "5,4,4" and adds 0 too.', panels: [grid('column 0 asks the map', GRID, (y, x) => (x === 0 ? 'on' : '')), keys('rows (key → how many rows)', [['3,5,1', 1], ['1,4,4', 2]]), L('pairs', [0])] },
    { ask: { q: 'Column 2 gives "1,4,4", and the map has this key. What must still be compared, cell by cell?', right: 'Nothing', wrong: ['Column 2 with row 1, to be sure', 'Column 2 with rows 1 and 2'] },
      note: 'The text holds every cell in its order. Equal texts mean equal lines, so the lookup has settled all rows at once. The number is 2, and pairs becomes 2.', panels: [grid('column 2 finds two rows', GRID, (y, x) => (x === 2 ? 'on' : y > 0 ? 'hit' : '')), keys('rows (key → how many rows)', [['3,5,1', 1], ['1,4,4', 2]]), L('pairs', [2])] },
    { ask: { q: 'Another grid. What goes wrong if we join the cells without a comma?', right: 'Different rows get the same key', wrong: ['Equal rows get different keys', 'The keys are no longer texts'], show: [grid('a grid with 1 and 11', [[1, 11], [11, 1]])] },
      note: 'Without a comma both rows become "111". Then each column finds 2 rows, and the total is 4, not 2. The comma shows where one number ends.', panels: [keys('joined without a comma', [['111', 2]]), keys('joined with a comma', [['1,11', 1], ['11,1', 1]])] },
  ],
  parts: [
    { name: 'The map', lines: [2, 2], what: 'Keep the size n and an empty map from a key to a number of rows.', why: 'One side is stored and the other side asks. Here the rows are stored.' },
    { name: 'Store the rows', lines: [3, 6], what: 'Join each row to a text and raise the number of that key by 1.', why: 'A new key has no number yet, so "|| 0" lets it start at 0.' },
    { name: 'Read a column', lines: [7, 10], what: 'For each column c, collect its cells from row 0 down to the last row.', why: 'A row is already an array in the grid. A column is not, so we must build it.' },
    { name: 'Look it up', lines: [11, 11], what: 'Join the column in the same way and add the number of rows with this key.', why: 'If no row has the key, get returns undefined. Then we add 0.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the number of pairs.', why: 'Each column has asked once, and each answer covered all rows.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we store one more row with this key?', wrong: ['rows.set(key, 1);', 'rows.set(key, rows.get(key) + 1);'], why: ['Two equal rows are stored as one. A 2 × 2 grid full of 1s gives 2 pairs, not 4.', 'For a new key, get returns undefined, and undefined + 1 is NaN. No column can add anything then.'] },
      { line: 10, q: 'How do we collect the cells of column c?', wrong: ['for (let r = 0; r < n; r++) col.push(grid[c][r]);'], why: ['The first index is the row. This reads row c once more, so each row finds itself in the map.'] },
      { line: 11, q: 'How many pairs does this column add?', wrong: ["if (rows.has(col.join(','))) pairs++;", "pairs += rows.get(col.join(','));"], why: ['This adds 1 even when two equal rows match the column.', 'When no row matches, get returns undefined. The sum becomes NaN and stays NaN.'] },
    ],
  },
  say: [
    'Comparing each row with each column cell by cell costs O(n³).',
    'Instead I turn each row into a text key and count how many rows have it. The comma keeps 1, 11 apart from 11, 1.',
    'Then I build the key of each column and look it up. The number I find is the number of new pairs.',
    'Each cell is read twice, so it takes O(n²) time. The keys hold all the cells, so it takes O(n²) space.',
  ],
});

// 217: the numbers with the current value x, and the set.
const seen = (label, a, i, marks, set) => [row(label, a, { ...Object.fromEntries(a.slice(0, i).map((_, x) => [x, 'pre'])), ...marks }, 'x', i), L('seen (a set)', set)];
const EX = [3, 8, 5, 1, 8, 2];

DSA.lesson(217, {
  hand: {
    ask: 'Does some value stand in this array more than once?',
    why: 'The 8 stands at index 1 and again at index 4. One repeated value is enough, so the answer is true.',
    wrong: [[false, 'No two neighbours are equal, but copies may stand anywhere in the array.']],
  },
  ideas: [
    {
      name: 'Compare all pairs', cx: ['O(n²)', 'O(1)'],
      say: 'Take each value and compare it with every value before it.',
      code: ['function containsDuplicate(nums) {', '  for (let i = 0; i < nums.length; i++)', '    for (let j = 0; j < i; j++)', '      if (nums[i] === nums[j]) return true;', '  return false;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'When there is no duplicate, every value is compared with all values before it. The same early values are read again and again.' },
      learn: 'At each value we ask one question: did it come before?',
    },
    {
      name: 'Sort first', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort a copy of the array. Equal values now stand side by side, so one walk over the neighbours is enough.',
      code: ['function containsDuplicate(nums) {', '  const a = [...nums].sort((x, y) => x - y);', '  for (let i = 1; i < a.length; i++)', '    if (a[i] === a[i - 1]) return true;', '  return false;', '}'],
      slow: { steps: n => Math.round(n * Math.log2(n)), why: 'It is much better than all pairs. But the whole array is sorted before the first test, even when the first two values are equal.' },
      learn: 'We do not need an order. We only need to remember what has passed.',
    },
  ],
  best: { name: 'A set of seen values', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => [
    { note: 'x is the first 8. The set seen holds the values that have passed, so far only the 3. A set can tell in about one step if a value is in it, no matter how many it holds. For 8 it says no.', panels: seen('the first 8', EX, 1, { 1: 'on' }, [3]) },
    { ask: { q: 'This 8 has a copy further right, and we have not looked there. May we add the 8 to the set and move on?', right: 'Yes, the later 8 will look back', wrong: ['No, we would miss this pair', 'Only if we also store the index of this 8'] },
      note: 'When x is the second 8, the first one is already in the set. In every pair one copy comes later, and that copy finds the pair. So we return true here, and the 2 is never read.', panels: seen('the second 8', EX, 4, { 1: 'hit', 4: 'on' }, [3, 8, 5, 1]) },
    { ask: { q: 'A new array without copies. What happens if we add x to the set first, and ask after that?', right: 'The 4 finds itself', wrong: ['Nothing changes, a set keeps each value once', 'Only the last value is tested wrongly'], show: seen('all values are different', [4, 9, 2, 7], 0, { 0: 'on' }, []) },
      note: 'The set would answer yes for every value, so any array with a value in it would give true. That is why we ask first. For the 4 the empty set says no, and only then the 4 goes in.', panels: seen('ask, then add', [4, 9, 2, 7], 0, { 0: 'on' }, [4]) },
    { ask: { q: 'The set says no for the 4. When is it safe to return false?', right: 'After the last value has asked', wrong: ['Now, because the 4 was not found', 'Before the last value: nothing comes after it'] },
      note: 'One yes settles the answer, but one no does not. Even the last value must ask, because it can be the second copy. All four got a no, so there is no pair.', panels: seen('the last value', [4, 9, 2, 7], 3, { 3: 'on' }, [4, 9, 2]) },
  ],
  parts: [
    { name: 'The memory', lines: [2, 2], what: 'Make an empty set.', why: 'We only ask yes or no. An index or a number of copies is not needed.' },
    { name: 'Ask', lines: [3, 4], what: 'For each value, ask if it is in the set. If yes, return true.', why: 'The set holds only earlier values, so a yes means a second copy.' },
    { name: 'Add', lines: [5, 5], what: 'Put the value into the set.', why: 'A later copy must be able to find it.' },
    { name: 'No copy', lines: [7, 7], what: 'Return false after the loop.', why: 'A pair would have stopped the loop at its second copy. An empty array ends here too.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What do we ask for each value?', wrong: ['if (x in seen) return true;', 'if (seen.add(x)) return true;'], why: ['In JavaScript, "in" looks for property names of an object, not for the values of a set. It never finds our numbers.', 'In some languages, add tells if the value was new. In JavaScript it returns the set, and that always counts as true.'] },
      { line: 5, q: 'The set said no for x. What do we do now?', wrong: ['else return false;'], why: ['One no settles nothing, because a copy may still come. This stops at the first value.'] },
      { line: 7, q: 'The loop has ended. What is the answer?', wrong: ['return seen.size === nums.length;'], why: ['Equal sizes mean that all values are different. So this returns true exactly when the answer is false.'] },
    ],
  },
  say: [
    'For each value I ask if I have seen it before.',
    'Comparing all pairs is O(n²), and sorting is O(n log n). A set answers the question in constant time on average.',
    'I ask before I add, so a value cannot find itself. A pair is found at its second copy.',
    'That is O(n) time and O(n) space. If memory matters more, I sort and compare neighbours.',
  ],
});

// 383: the magazine as a row or as counts, and the note with the letter that is asked for.
const cut = (mag, note, i, cls, letters, left, on, label = 'count = copies left in the magazine') => [row('magazine', mag), row('note', note, { ...Object.fromEntries([...note].slice(0, i).map((_, x) => [x, 'hit'])), ...(cls ? { [i]: cls } : {}) }, cls ? 'ch' : '', i), counts(label, letters, [['count', left]], on)];

DSA.lesson(383, {
  hand: {
    ask: 'You may cut each letter out of the magazine once. Can you write the note?',
    why: 'The note needs two a and one b. The magazine "baca" has two a and one b, so the note can be written.',
    wrong: [[false, 'The c is not used, but that is allowed. The magazine only needs enough letters, not exactly the same ones.']],
  },
  ideas: [
    {
      name: 'Is every letter there?', cx: ['O(m × n)', 'O(1)'],
      say: 'Go through the note. Check that the magazine contains each letter.',
      code: ['function canConstruct(note, magazine) {', '  for (const ch of note)', '    if (!magazine.includes(ch)) return false;', '  return true;', '}'],
      fails: { d: { note: 'aa', magazine: 'ab' }, why: 'Both a of the note find the same a in the magazine. But after the first cut this a is gone. The code says true, and the right answer is false.' },
      learn: 'A letter that was cut out must not be found again.',
    },
    {
      name: 'Cut it out', cx: ['O(m × n)', 'O(m)'],
      say: 'Put the magazine letters in an array. For each letter of the note, find a copy and remove it.',
      code: ['function canConstruct(note, magazine) {', "  const letters = magazine.split('');", '  for (const ch of note) {', '    const at = letters.indexOf(ch);', '    if (at < 0) return false;', '    letters.splice(at, 1);', '  }', '  return true;', '}'],
      slow: { steps: n => n * n, why: 'indexOf walks up to the letter, and splice moves every letter after it. Together that can touch the whole magazine for each letter of the note.' },
      learn: 'It does not matter where a copy stands, only how many copies are left.',
    },
  ],
  best: { name: 'Count the magazine', cx: ['O(m + n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'letters in each text', n: [10, 1000, 100000] },
  see: () => [
    { note: 'We read the magazine once and write down how many copies of each letter it has. From now on we use only these counts, not the row of letters.', panels: [row('magazine', 'baca'), counts('count = copies left in the magazine', 'abc', [['count', [2, 1, 1]]])] },
    { ask: { q: 'The note is "aab". Its first letter is a, and the magazine has two of them. Which one should we cut out?', right: 'Either one', wrong: ['The first one, at index 1', 'The last one, and keep the first for later'] },
      note: 'Both copies are the same for the note. In each case one a is left. So we only change the count from 2 to 1. No choice can be wrong here.', panels: cut('baca', 'aab', 0, 'on', 'abc', [1, 1, 1], { '0,0': 'on' }) },
    { note: 'The second a and the b find a copy too. The whole note is written, so the answer is true. The count of c is still 1, and nobody has to look at it.', panels: cut('baca', 'aab', 3, '', 'abc', [0, 0, 1], { '0,2': 'pre' }) },
    { ask: { q: 'A new pair: the note is "abb" and the magazine is "acab". When do we know that the answer is false?', right: 'At the second b', wrong: ['At the first b, its count falls to 0', 'Never, because 4 letters are enough for 3'], show: cut('acab', 'abb', 0, 'on', 'abc', [2, 1, 1], {}) },
      note: 'The first b takes the last copy, and that is fine. The second b finds 0, so we return false. An a and a c are left, but they cannot replace a b.', panels: cut('acab', 'abb', 2, 'bad', 'abc', [1, 0, 1], { '0,1': 'bad' }) },
    { ask: { q: 'Back to "aab" and "baca". What if we count the note instead, and let the magazine take letters out?', right: 'The c finds 0, so we get false', wrong: ['The answer stays the same: two texts, two loops', 'The second a finds 0, so we get false'], show: [row('magazine', 'baca'), row('note', 'aab')] },
      note: 'The note has no c, so the c of the magazine stops the code. But the c is only left over. So the magazine must fill the counts, and the note must take from them.', panels: [row('magazine takes letters out', 'baca', { 0: 'pre', 1: 'pre', 2: 'bad' }, 'ch', 2), counts('counts of the note: the wrong way round', 'abc', [['count', [1, 0, 0]]], { '0,2': 'bad' })] },
  ],
  parts: [
    { name: 'Count the magazine', lines: [2, 3], what: 'Make 26 zeroes and add 1 for each letter of the magazine.', why: 'The code of "a" is 97. So minus 97 gives a the place 0 and z the place 25.' },
    { name: 'Read the note', lines: [4, 5], what: 'Go through the note and find the place of each letter.', why: 'The note asks for letters, so it decides which counts matter.' },
    { name: 'No copy left', lines: [6, 6], what: 'Return false if the count is 0.', why: 'No other letter can replace this one, so we can stop at once.' },
    { name: 'Cut one out', lines: [7, 7], what: 'Lower the count by 1.', why: 'The next letter of the same kind must not get this copy again.' },
    { name: 'Note written', lines: [9, 9], what: 'Return true.', why: 'Each letter of the note got its own copy. What is left in the magazine does not matter.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What do we count first?', wrong: ['for (const ch of note) count[ch.charCodeAt(0) - 97]++;', 'for (const ch of magazine) count[ch.charCodeAt(0) - 97] = 1;'], why: ['The note then takes out its own letters. It always finds them, so every answer is true.', 'This only says that the letter exists. A second copy is lost, so "aa" from "aab" gives false.'] },
      { line: 6, q: 'When can the note not be written?', wrong: ['if (count[i] < 0) return false;', 'if (count[i] <= 1) return false;'], why: ['The test comes before the subtraction. For the note "a" and the magazine "b" the count is 0, and this line lets it pass.', 'A count of 1 means that one copy is left. That is enough for this letter.'] },
      { line: 7, q: 'The letter is there. What changes?', wrong: ['count[i] = 0;'], why: ['This throws all copies away after one cut. The note "aa" fails, even with the magazine "aab".'] },
    ],
  },
  say: [
    'Each magazine letter can be used once, so I need the number of copies and not only yes or no.',
    'I count the magazine first, because it is the side that may have letters left over.',
    'Then each letter of the note takes one copy. If the count is already 0, I return false.',
    'I read each text once, so it takes O(m + n) time. The 26 counts take O(1) space.',
  ],
});
})();
