// Full lessons for js/problems/hash-1.js, part 1. See section 3d of the dsa-course skill.
(() => {
// ---------- 1 ----------
// The array with i, and the map under it: one column per stored value, the index below. An empty map is one empty cell.
const TWO = [5, 8, 2, 1];
const row = (label, a, i, cls = {}) => A(label, a, { cls: x => cls[x] || '', ptrs: i === null ? [] : [{ n: 'i', i, c: 'p1' }] });
const seen = (pairs, on) => (pairs.length ? G('seen: the map', [pairs.map(([v, i]) => ({ v: i, c: v === on ? 'hit' : '' }))], { rh: ['index'], ch: pairs.map(([v]) => `value ${v}`) }) : G('seen: the map', [[{ v: 'empty', c: 'out' }]]));

DSA.lesson(1, {
  call: (f, d) => f(d.a, d.t),
  hand: {
    preset: 1,
    ask: 'Two values of this array add up to 10. What do we return?',
    why: '8 and 2 make 10. They stand at index 1 and index 2.',
    wrong: [
      [[8, 2], 'These are the two values. The task asks where they stand.'],
      [[2, 3], 'This counts the places from 1. Indexes start at 0.'],
    ],
  },
  ideas: [
    {
      name: 'Try every pair', cx: ['O(n²)', 'O(1)'],
      say: 'Take each value, and try it with every value after it. Stop when the sum is the target.',
      code: ['function twoSum(a, target) {', '  for (let i = 0; i < a.length; i++)', '    for (let j = i + 1; j < a.length; j++)', '      if (a[i] + a[j] === target) return [i, j];', '  return null;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'For each value, the inner loop reads the rest of the array. It tests many values, although only one value can fit.' },
      learn: 'The partner of a[i] is known before we search: it is target − a[i].',
    },
    {
      name: 'Fill a map, then look', cx: ['O(n)', 'O(n)'],
      say: 'A Map keeps keys, each with some data. It finds a key in about one step, however many it holds. So store every value with its index, then walk again and look up each partner.',
      code: ['function twoSum(a, target) {', '  const where = new Map();', '  for (let i = 0; i < a.length; i++) where.set(a[i], i);', '  for (let i = 0; i < a.length; i++) {', '    const need = target - a[i];', '    if (where.has(need)) return [where.get(need), i];', '  }', '  return null;', '}'],
      fails: { d: { a: [5, 8, 2, 1], t: 10 }, why: 'The 5 at index 0 needs a 5. The map holds one: the same 5 at index 0. So one position is used twice.' },
      learn: 'A value must not find itself. So when we look from i, the map must not hold index i yet.',
    },
  ],
  best: { name: 'Look, then store', cx: ['O(n)', 'O(n)'], steps: n => n }, sizes: { of: 'values', n: [10, 1000, 10000] },
  see: () => [
    { note: 'Now we fill the map during the walk. It holds only the values to the left of i. At index 0 it is empty, so the 5 looks for a 5 and does not find itself.', panels: [row('target 10, need is 10 − 5 = 5', TWO, 0, { 0: 'on' }), seen([])] },
    { ask: { q: 'The 5 was stored, and i moves to the 8. It needs a 2, but the map holds only the 5. We want to walk only once. What do we do with the 8?', right: 'Store it and go on', wrong: ['Search the rest of the array for a 2', 'Drop it, because it has no partner'] },
      note: 'The 2 may still come. We do not search for it. We only make sure that a later 2 can find the 8.', panels: [row('need was 2, so the 8 is stored', TWO, 1, { 0: 'pre', 1: 'on' }), seen([[5, 0], [8, 1]])] },
    { ask: { q: 'i moves to the 2, so need is 8. How many values of the array must we read again to find the 8?', right: 'None, we ask the map', wrong: ['Two, the values before i', 'Three, all the other values'] },
      note: 'The map gives index 1 for the 8, and i is 2. The answer is [1, 2]. A set could only say "yes, there was an 8", so we need a map from value to index.', panels: [row('need is 8, and the map has it', TWO, 2, { 0: 'pre', 1: 'hit', 2: 'hit' }), seen([[5, 0], [8, 1]], 8)] },
    { ask: { q: 'In this longer array, x and y are the only pair, and dots are other values. Each value looks only at the values before it. Where is the pair found?', right: 'At index 4, when i reaches y', wrong: ['At index 1, when i reaches x', 'It can be missed, because x comes too early'], show: [row('x + y = target', ['·', 'x', '·', '·', 'y', '·'], null, { 1: 'sel', 4: 'sel' })] },
      note: 'At x the map has no y yet, so x is only stored. At y the map has x. Every pair has a later member, and that one always finds the earlier one. So looking back is enough.', panels: [row('y looks back and finds x', ['·', 'x', '·', '·', 'y', '·'], 4, { 0: 'pre', 1: 'hit', 2: 'pre', 3: 'pre', 4: 'on' })] },
    { ask: { q: 'New array: [3, 3] with target 6. i is 1, and need is 3. The map holds a 3. May we use it?', right: 'Yes, it stands at another index', wrong: ['Yes, one position may be used twice here', 'No, equal values must be skipped'], show: [row('target 6, need is 3', [3, 3], 1, { 0: 'pre', 1: 'on' }), seen([[3, 0]])] },
      note: 'The 3 at index 1 is not stored yet. So the 3 in the map must be another one, at index 0. The order "look first, then store" is what makes this sure.', panels: [row('two equal values, two positions', [3, 3], 1, { 0: 'hit', 1: 'hit' }), seen([[3, 0]], 3)] },
    { ask: { q: 'New array: [4, 4, 1, 6] with target 7. The second 4 writes index 1 over index 0 in the map. Can this lose the answer?', right: 'No, a 4 cannot be in the answer', wrong: ['No, the map keeps both indexes', 'Yes, the pair may need index 0'], show: [row('target 7, need is 3', [4, 4, 1, 6], 1, { 0: 'pre', 1: 'on' }), seen([[4, 0]])] },
      note: 'If a 3 came later, both 4s would fit it. That would be two pairs, but the task promises exactly one. So the lost index was never needed. Here the pair is 1 and 6.', panels: [row('need is 1, and the map has it', [4, 4, 1, 6], 3, { 0: 'pre', 1: 'pre', 2: 'hit', 3: 'hit' }), seen([[4, 1], [1, 2]], 1)] },
  ],
  parts: [
    { name: 'Memory', lines: [2, 2], what: 'Make an empty map from value to index.', why: 'We search by value, so the value is the key. We return the index, so the index is stored with it.' },
    { name: 'Name the partner', lines: [3, 4], what: 'Go through the array once and compute the one value that fits.', why: 'A search for one exact value is a question that a map can answer in one step.' },
    { name: 'Look back', lines: [5, 5], what: 'If the partner has passed already, return its index and i.', why: 'This line stands before the store, so a value never finds itself.' },
    { name: 'Store', lines: [6, 6], what: 'Put the current value and its index into the map.', why: 'Its partner may come later and will look for it.' },
    { name: 'No pair', lines: [8, 8], what: 'Return null after the loop.', why: 'The task promises a pair, so this line is never reached. It only makes the function complete.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When is the pair complete, and what do we return?', wrong: ['seen.set(a[i], i); if (seen.has(need)) return [seen.get(need), i];', 'if (seen.has(need)) return [need, i];'], why: ['This stores before it looks. With target 10, a 5 then finds itself.', 'need is a value. The task asks for the index where it stands.'] },
      { line: 6, q: 'What do we remember for the values that come later?', wrong: ['seen.set(need, i);', 'seen.set(i, a[i]);'], why: ['This stores the value that is still missing. The lookup in line 5 expects values that have passed.', 'Here the index is the key. The lookup asks for a value, so the value must be the key.'] },
    ],
  },
  say: [
    'For each value, only one partner fits: target minus the value.',
    'Trying all pairs is O(n²). A map from value to index finds the partner in one step.',
    'I look first and store after that. So a value can never pair with itself.',
    'Each pair is found at its later member, so one pass is enough.',
    'That is O(n) time, and O(n) space for the map.',
  ],
});

// ---------- 49 ----------
// Letter counts as a table, one line per word. Only a few of the 26 columns are drawn.
const counts = (label, letters, rows) => G(label, rows.map(([, v, c]) => v.map(x => ({ v: x, c: c || '' }))), { rh: rows.map(([w]) => `"${w}"`), ch: letters });
const groups = (label, rows, on) => G(label, rows.map(([, w], i) => [0, 1, 2].map(k => ({ v: w[k] || '', c: !w[k] ? 'out' : i === on ? 'hit' : '' }))), { rh: rows.map(([k]) => k), ch: ['word 1', 'word 2', 'word 3'] });

DSA.lesson(49, {
  call: (f, d) => f(d.w),
  hand: {
    ask: 'Put the words into groups of anagrams. Which result is right?',
    why: '"deal", "lead" and "dale" have the same four letters. So do "lane" and "lean". "bead" has no partner, so it is a group of one.',
    wrong: [
      [[['deal', 'lead', 'dale'], ['lane', 'lean']], '"bead" is missing. Every word of the input must stand in a group, also a word without a partner.'],
      [[['deal', 'lead', 'dale'], ['lane', 'lean', 'bead']], '"bead" shares only a and e with "lane". Anagrams must use exactly the same letters.'],
    ],
  },
  ideas: [
    {
      name: 'Compare with each group', cx: ['O(n² × k log k)', 'O(n × k)'],
      say: 'Take one word at a time. Compare it with the first word of every group: sort the letters of both and see if they are equal.',
      code: ['function groupAnagrams(words) {', '  const same = (a, b) => [...a].sort().join("") === [...b].sort().join("");', '  const groups = [];', '  for (const w of words) {', '    const g = groups.find(group => same(group[0], w));', '    if (g) g.push(w);', '    else groups.push([w]);', '  }', '  return groups;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'When few words match, there are almost as many groups as words. Each new word is then compared with nearly all words before it. One step here is a whole comparison.' },
      learn: 'Do not compare words. Give each word a key that tells its group.',
    },
    {
      name: 'Counts as the key', cx: ['O(n × k)', 'O(n × k)'],
      say: 'Anagrams have the same letter counts. So count the 26 letters, write the counts one after another as text, and use this text as the key in a map.',
      code: ['function groupAnagrams(words) {', '  const g = new Map();', '  for (const w of words) {', '    const c = new Array(26).fill(0);', '    for (const ch of w) c[ch.charCodeAt(0) - 97]++;', '    const key = c.join("");', '    if (!g.has(key)) g.set(key, []);', '    g.get(key).push(w);', '  }', '  return [...g.values()];', '}'],
      fails: { d: { w: ['bccccccccccc', 'bbbbbbbbbbbc'] }, why: 'The first word has 1 b and 11 c, the second has 11 b and 1 c. Written without a gap, both become "0111" and then only zeroes. Two different words get the same key.' },
      learn: 'Different counts must give different text.',
    },
  ],
  best: { name: 'Counts with a separator', cx: ['O(n × k)', 'O(n × k)'], steps: n => n }, sizes: { of: 'words', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Before we repair the text: what must a key do at all? We test a very simple one, the length of the word. Is it a good key?', right: 'No, other words can get the same key', wrong: ['No, anagrams can have different lengths', 'Yes, equal length means the same group'], show: [G('three words', [['d', 'e', 'a', 'l'], ['l', 'e', 'a', 'd'], ['l', 'a', 'n', 'e']].map(r => r.map(v => ({ v, c: '' }))))] },
      note: 'All three words get the key 4, so "lane" would join the wrong group. The length forgets which letters there are. A good key is equal for anagrams, and different for all other words.', panels: [G('the length as the key', [[{ v: 4, c: 'sel' }], [{ v: 4, c: 'sel' }], [{ v: 4, c: 'bad' }]], { rh: ['"deal"', '"lead"', '"lane"'], ch: ['key'] })] },
    { ask: { q: 'Now we count each letter of a word. What do the counts forget about the word?', right: 'The order of its letters', wrong: ['How often a letter appears', 'Nothing: the word can be read back'] },
      note: 'The order is exactly what may differ between anagrams. Everything else is kept, so "lane" gets other counts. Sorted letters, like "adel", would work too. But sorting k letters takes more time than counting them.', panels: [counts('6 of the 26 counts, the rest is 0', ['a', 'b', 'd', 'e', 'l', 'n'], [['deal', [1, 0, 1, 1, 1, 0], 'sel'], ['lead', [1, 0, 1, 1, 1, 0], 'sel'], ['lane', [1, 0, 0, 1, 1, 1], '']])] },
    { ask: { q: '"deal" and "lead" each have their own array with the same 26 counts. Can this array itself be the key in the map?', right: 'No, the map sees two different keys', wrong: ['Yes, the map compares the numbers inside', 'No, an array cannot be a key at all'] },
      note: 'A Map asks "is it the same array?", not "does it hold the same numbers?". Text is compared by its content. So we turn the counts into text.', panels: [G('as an array and as text', [[{ v: 'array 1', c: 'bad' }, { v: '1#0#0#1#1…', c: 'hit' }], [{ v: 'array 2', c: 'bad' }, { v: '1#0#0#1#1…', c: 'hit' }]], { rh: ['"deal"', '"lead"'], ch: ['array', 'text'] })] },
    { ask: { q: 'Without a gap, counts 1, 11 and 11, 1 gave the same text. Now we write a # between the counts. What can we read back from the text?', right: 'All 26 counts', wrong: ['Only which letters appear', 'Only how many letters there are'] },
      note: 'Each # shows where one count ends. So different counts always give different text, and two groups can never share a key by accident.', panels: [G('the counts of b and c as text', [[{ v: 1, c: '' }, { v: 11, c: '' }, { v: '111', c: 'bad' }, { v: '1#11', c: 'hit' }], [{ v: 11, c: '' }, { v: 1, c: '' }, { v: '111', c: 'bad' }, { v: '11#1', c: 'hit' }]], { rh: ['word 1', 'word 2'], ch: ['b', 'c', 'no gap', 'with #'] })] },
    { note: 'Back to example 1, after "deal", "lead" and "lane". The map g has one line per key. Here the keys are written in a short form: only the letters with a count above 0.', panels: [groups('g after three words', [['a1 d1 e1 l1', ['deal', 'lead']], ['a1 e1 l1 n1', ['lane']]])] },
    { ask: { q: 'The next word is "dale". How many of the stored words does the code compare it with?', right: 'None', wrong: ['One from each group', 'All three'] },
      note: 'The key is computed from "dale" alone, and the map leads directly to its group. This is why the work grows with the number of words, and not with the number of pairs.', panels: [groups('"dale" joins its group', [['a1 d1 e1 l1', ['deal', 'lead', 'dale']], ['a1 e1 l1 n1', ['lane']]], 0)] },
  ],
  parts: [
    { name: 'The groups', lines: [2, 2], what: 'Make a map from key to a list of words.', why: 'One lookup then finds the right group, however many groups there are.' },
    { name: 'Count the letters', lines: [3, 5], what: 'For each word, start 26 new counters and add 1 for every letter.', why: 'The code of "a" is 97. Minus 97, the letters a to z become the indexes 0 to 25.' },
    { name: 'Make the key', lines: [6, 6], what: 'Join the counts into one text with # between them.', why: 'Equal text is the same key for a map, and # keeps neighbour counts apart.' },
    { name: 'Join the group', lines: [7, 8], what: 'Make an empty list for a new key, then add the word.', why: 'After line 7 the list always exists, so line 8 is the same for the first word and all later ones.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the lists without their keys.', why: 'The keys were only our tool. The task asks for the words.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we write down for each letter?', wrong: ['for (const ch of w) c[ch.charCodeAt(0) - 97] = 1;'], why: ['This only says that a letter is there. Then "aab" and "abb" look the same.'] },
      { line: 6, q: 'What is the key of the group?', wrong: ['const key = c;', 'const key = w.length + "#" + c.join("");'], why: ['Every word makes a new array, and the map treats each one as a new key. So every word stands alone.', 'The length does not separate the counts. 1, 11 and 11, 1 have the same length and still give the same text.'] },
      { line: 7, q: 'What happens before the word is added?', wrong: ['g.set(key, []);'], why: ['This makes a new empty list for every word. The words that were in the group are lost.'] },
    ],
  },
  say: [
    'Two words are anagrams when their letter counts are equal. So the counts can be the key of a group.',
    'I count 26 letters per word and join the counts with a separator. Without it, 1 and 11 look like 11 and 1.',
    'A map from key to list collects the words. No word is compared with another word.',
    'With n words of at most k letters, that is O(n × k) time and O(n × k) space.',
    'Sorting the letters gives a shorter solution, but it costs O(n × k log k).',
  ],
});

// ---------- 128 ----------
// RUN: the set of example 1 in its real order. walks: which values are read when we count from each start.
const RUN = [20, 8, 7, 12, 5, 13, 6];
const set = (label, on, cls = {}) => A(label, RUN, { cls: (i, v) => cls[v] || (v === on ? 'on' : '') });
const walks = (label, cls) => G(label, [8, 7, 5, 6].map(x => [5, 6, 7, 8].map(v => (v < x ? { v: '', c: 'out' } : { v, c: cls(x) }))), { rh: ['from 8', 'from 7', 'from 5', 'from 6'] });
const line = (label, cls, ptrs) => A(label, [5, 6, 7, 8], { cls: (_, v) => cls[v] || '', ptrs });

DSA.lesson(128, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'How many values does the longest run have, counted in steps of 1?',
    why: '5, 6, 7 and 8 are all in the array. Their places do not matter. No other run is longer, so the answer is 4.',
    wrong: [
      [2, 'This sees only 8 and 7, which stand side by side. The values of a run may stand anywhere in the array.'],
      [[5, 6, 7, 8], 'This is the run itself. The task asks for its length.'],
    ],
  },
  ideas: [
    {
      name: 'Sort first', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort the values, so that a run stands together. Walk once and count. Skip equal values, and start again at 1 after a gap.',
      code: ['function longestConsecutive(a) {', '  if (!a.length) return 0;', '  const b = [...a].sort((x, y) => x - y);', '  let len = 1, best = 1;', '  for (let i = 1; i < b.length; i++) {', '    if (b[i] === b[i - 1]) continue;', '    len = b[i] === b[i - 1] + 1 ? len + 1 : 1;', '    best = Math.max(best, len);', '  }', '  return best;', '}'],
      slow: { steps: n => n * Math.log2(n), why: 'Sorting puts all values in order, also those that are far apart. The task asks for O(n), so sorting is too much work.' },
      learn: 'We do not need the full order. We only ask: is the next number there?',
    },
    {
      name: 'Count from every value', cx: ['O(n²)', 'O(n)'],
      say: 'A set answers "is this number there?" in one step. So put all values into a set. From each value, count up as long as the next number is there.',
      code: ['function longestConsecutive(a) {', '  const s = new Set(a);', '  let best = 0;', '  for (const x of s) {', '    let y = x;', '    while (s.has(y + 1)) y++;', '    best = Math.max(best, y - x + 1);', '  }', '  return best;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'Think of one long run from 1 to n. From 1 we walk n values, from 2 we walk n − 1, and so on. The same values are read again and again.' },
      learn: 'Each run should be walked only once.',
    },
  ],
  best: { name: 'Count from the start', cx: ['O(n)', 'O(n)'], steps: n => 2 * n }, sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'These are the walks from 8, 7, 5 and 6 in example 1. Which of them do we need for the answer?', right: 'Only the walk from 5', wrong: ['Only the walk from 8, it comes first', 'All four, to compare their lengths'], show: [walks('four walks through one run', () => '')] },
      note: 'The other three walks are only the last part of the walk from 5. They can never be longer. So we count only from the start of a run, its smallest value.', panels: [walks('one walk contains the others', x => (x === 5 ? 'hit' : 'out'))] },
    { ask: { q: 'The loop stands at x = 8. The set is not sorted. How can one lookup tell us if 8 is the start of its run?', right: 'Ask if 7 is in the set', wrong: ['Ask if 9 is in the set', 'It cannot: we must find the smallest value first'], show: [set('the set, in the order of the loop', 8)] },
      note: '7 is there, so the run of 8 began earlier. We skip 8 at once. Nothing is lost: this run has a start, and the loop will reach it.', panels: [set('8 is not a start, because 7 is there', 8, { 7: 'hit' })] },
    { ask: { q: 'We test all seven values in this way. Which of them are starts?', right: '20, 12 and 5', wrong: ['Only 5', '20, 8 and 12'] },
      note: 'For 20 there is no 19, for 12 no 11, and for 5 no 4. Every run has exactly one start, so three starts mean three runs.', panels: [set('three starts, three runs', null, { 20: 'hit', 12: 'hit', 5: 'hit', 8: 'out', 7: 'out', 13: 'out', 6: 'out' })] },
    { note: 'At the start x = 5, a second variable y walks up while the next number is there. It stops at 8, because 9 is missing. The run has y − x + 1 = 8 − 5 + 1 = 4 values. For 20, y never moves, so the length is 1.', panels: [line('x stays, y walks', { 5: 'hit', 6: 'sel', 7: 'sel', 8: 'on' }, [{ n: 'x', i: 0, c: 'p1' }, { n: 'y', i: 3, c: 'p2' }])] },
    { ask: { q: 'The code has a while loop inside a for loop. With n different values, how often can y++ run in total?', right: 'Fewer than n times', wrong: ['About n times for each start', 'About n² / 2 times'] },
      note: 'y steps on a value only in the one walk of its own run. So each value gets one test from the for loop and at most one step from y. Here that is 7 tests and 4 steps. This is O(n).', panels: [G('the work for each value', [[1, 1, 1, 1, 1, 1, 1].map(v => ({ v, c: '' })), [0, 1, 1, 1, 0, 1, 0].map(v => ({ v, c: v ? 'sel' : '' }))], { rh: ['test', 'y step'], ch: [5, 6, 7, 8, 12, 13, 20] })] },
    { ask: { q: 'Another array: [1, 1, 1, 2, 3]. What changes if the for loop goes over the array and not over the set?', right: 'The answer stays right, but a run is walked again', wrong: ['The answer becomes wrong: 1 counts three times', 'Nothing changes, not even the work'], show: [A('the array has three copies of 1', [1, 1, 1, 2, 3], { cls: i => (i < 3 ? 'on' : '') })] },
      note: 'Each copy of 1 is a start and would walk 1, 2, 3 again. With many copies and a long run, this is O(n²) again. The set holds each value once.', panels: [A('the set holds 1 only once', [1, 2, 3], { cls: i => (i ? '' : 'hit') })] },
  ],
  parts: [
    { name: 'The set', lines: [2, 2], what: 'Put all values into a set. The best length is 0.', why: 'A lookup takes one step now, and copies are gone. For an empty array, 0 is already the answer.' },
    { name: 'Only starts', lines: [3, 4], what: 'Go through the set. Skip x if x − 1 is there.', why: 'Then x is not the smallest of its run. The run is counted when the loop meets its smallest value.' },
    { name: 'Walk the run', lines: [5, 6], what: 'Let y start at x and go up while the next number exists.', why: 'When the loop ends, y is the last value of the run.' },
    { name: 'Keep the longest', lines: [7, 7], what: 'Compute the length from x and y, and keep the larger one.', why: 'Both ends belong to the run, so we add 1.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the best length.', why: 'Every run has a start, so every run was measured.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which values do we skip?', wrong: ['if (s.has(x + 1)) continue;', 'if (s.has(x - 1)) break;'], why: ['This keeps only the last value of each run. Counting up from there always gives 1.', 'break ends the whole loop at the first value that is not a start. Later runs are never counted.'] },
      { line: 6, q: 'How does y find the end of the run?', wrong: ['if (s.has(y + 1)) y++;', 'while (s.has(y)) y++;'], why: ['This makes only one step. No run can become longer than 2.', 'This stops one number after the run, so each length is 1 too big.'] },
      { line: 7, q: 'How do we update the best length?', wrong: ['best = Math.max(best, y - x);', 'best = y - x + 1;'], why: ['This counts the steps between the values. A run of one value would have length 0.', 'This keeps the last run, not the longest one.'] },
    ],
  },
  say: [
    'Sorting works, but it is O(n log n). I only need to know if the next number exists, and a set tells me that.',
    'I count only from the start of a run. A number is a start when the number before it is missing.',
    'From there I walk up until a number is missing, and I keep the longest length.',
    'There are two loops, but each value is walked over only once. So it is O(n) time, and O(n) space for the set.',
  ],
});

// ---------- 347 ----------
// Buckets: one column per count. Two values in one bucket are written as "6, 4".
const buckets = (label, cells, cls = {}) => G(label, [cells.map((v, i) => ({ v: v || '·', c: cls[i] || '' }))], { ch: cells.map((_, i) => i) });
const cnt = (label, pairs, cls = {}) => G(label, [pairs.map(([x, c]) => ({ v: c, c: cls[x] || '' }))], { rh: ['count'], ch: pairs.map(([x]) => `value ${x}`) });
const TOP = [6, 6, 4, 4, 7], TC = [[6, 2], [4, 2], [7, 1]];

DSA.lesson(347, {
  call: (f, d) => f(d.a, d.k),
  hand: {
    preset: 1,
    ask: 'Which two values appear most often?',
    why: '4 appears three times, and so does 6. 5 and 7 appear once.',
    wrong: [
      [[6, 7], 'These are the two largest values. Here it only matters how often a value appears.'],
      [[3, 3], 'These are the counts of the two best values. The task asks for the values.'],
    ],
  },
  ideas: [
    {
      name: 'Count, then sort', cx: ['O(n log n)', 'O(n)'],
      say: 'Count each value in a map. Sort the pairs by count, the highest first. Take the first k values.',
      code: ['function topKFrequent(a, k) {', '  const cnt = new Map();', '  for (const x of a) cnt.set(x, (cnt.get(x) || 0) + 1);', '  const pairs = [...cnt].sort((p, q) => q[1] - p[1]);', '  return pairs.slice(0, k).map(p => p[0]);', '}'],
      slow: { steps: n => n + n * Math.log2(n), why: 'Counting takes one pass. The sort is the slow part, most of all when nearly every value is different. The task asks for less than O(n log n).' },
      learn: 'Only the counts need an order, and a count is a small whole number.',
    },
    {
      name: 'Count as the index', cx: ['O(n)', 'O(n)'],
      say: 'The places of an array are already in order. So write each value at the place of its count. Then read the array from the end.',
      code: ['function topKFrequent(a, k) {', '  const cnt = new Map();', '  for (const x of a) cnt.set(x, (cnt.get(x) || 0) + 1);', '  const place = Array(a.length + 1).fill(null);', '  for (const [x, c] of cnt) place[c] = x;', '  const out = [];', '  for (let c = a.length; c > 0 && out.length < k; c--)', '    if (place[c] !== null) out.push(place[c]);', '  return out;', '}'],
      fails: { d: { a: [6, 6, 4, 4, 7], k: 2 }, why: '6 and 4 both appear two times. Both want place 2, so the 4 is written over the 6. The 6 is lost, and the 7 comes into the answer.' },
      learn: 'Many values can have the same count, so each place must hold a list.',
    },
  ],
  best: { name: 'Buckets by count', cx: ['O(n)', 'O(n)'], steps: n => 3 * n }, sizes: { of: 'different values', n: [10, 1000, 20000] },
  see: () => [
    { ask: { q: 'We take this array with k = 2. We need one bucket for each possible count. What is the highest count that any array of 5 values can have?', right: '5', wrong: ['2, the highest count here', 'There is no fixed limit'], show: [A('a', TOP), cnt('the counts', TC)] },
      note: 'All 5 values could be equal, so a count can be 5. Never more. The last index must be 5, and the indexes start at 0. That makes n + 1 buckets, and bucket 0 stays empty.', panels: [cnt('the counts', TC), buckets('6 empty buckets for n = 5', ['', '', '', '', '', ''])] },
    { ask: { q: 'Now we fill the buckets. Where does the 7 go?', right: 'Into bucket 1', wrong: ['Into bucket 7', 'Into the next empty bucket'] },
      note: 'The bucket is chosen by the count, not by the value. The 7 appears once. The values 6 and 4 appear two times, so they share bucket 2, and none is lost.', panels: [cnt('the counts', TC), buckets('each value stands at its count', ['', 7, '6, 4', '', '', ''])] },
    { note: 'Nobody compared two counts. But the buckets are in order now: a value further right appears more often. The indexes of the array did the sorting. So we read from the right end and collect the values in a list called out.', panels: [buckets('read this way: 5, 4, 3 are empty', ['', 7, '6, 4', '', '', ''], { 3: 'pre', 4: 'pre', 5: 'pre' })] },
    { ask: { q: 'Bucket 2 gives 6 and 4. Now out holds 2 values, and k is 2. May we stop before bucket 1?', right: 'Yes, every value there appears less often', wrong: ['Yes, all the other buckets are empty', 'No, bucket 1 may hold a better value'] },
      note: 'We go from the highest count down. So each value we have not read appears less often than those we took. The answer is 6 and 4.', panels: [buckets('stop after bucket 2', ['', 7, '6, 4', '', '', ''], { 1: 'out', 2: 'hit', 3: 'pre', 4: 'pre', 5: 'pre' }), L('out', [6, 4])] },
    { ask: { q: 'Many buckets can be empty. In an array of 100,000 values, how many buckets can the last loop visit?', right: 'At most 100,000', wrong: ['100,000 for each of the k values', 'As many as the largest value in the array'] },
      note: 'c only goes down, and it never starts again. So the walk visits each bucket at most once, empty or not. Counting, filling and reading are three simple passes: O(n).', panels: [buckets('one walk from right to left', ['', 7, '6, 4', '', '', ''], { 2: 'on', 3: 'pre', 4: 'pre', 5: 'pre' })] },
  ],
  parts: [
    { name: 'Count', lines: [2, 2], what: 'Go through the array once and count each value in a map.', why: 'The first time a value appears it has no count yet, so || 0 gives a start.' },
    { name: 'Empty buckets', lines: [3, 3], what: 'Make n + 1 separate empty lists.', why: 'The highest possible count is n, so index n must exist.' },
    { name: 'Fill', lines: [4, 4], what: 'Put each value into the bucket of its count.', why: 'After this, the index order is the order by count.' },
    { name: 'Read from the top', lines: [5, 6], what: 'Go from the highest count down and collect whole buckets until k values are there.', why: 'The most frequent values come first, so we can stop early.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the first k values.', why: 'A whole bucket could bring too many values. The task promises a clear answer, so this cut is only for safety.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How do we make the buckets?', wrong: ['const bucket = Array.from({ length: a.length }, () => []);', 'const bucket = new Array(a.length + 1).fill([]);'], why: ['The last index is now n − 1, so a count of n has no bucket. Line 6 starts to read at index n and stops with an error.', 'fill puts the same single list into every place. Each value then appears in all buckets.'] },
      { line: 4, q: 'Which bucket gets which value?', wrong: ['for (const [x, c] of cnt) bucket[x].push(c);'], why: ['Value and count are switched, so we collect counts and not values. Also, a negative or very large value has no bucket.'] },
      { line: 6, q: 'In which direction do we read?', wrong: ['for (let c = 1; c <= a.length && out.length < k; c++) out.push(...bucket[c]);', 'for (let c = a.length; c > a.length - k; c--) out.push(...bucket[c]);'], why: ['This starts with the rarest values.', 'This reads k buckets. But many buckets are empty, and we need k values.'] },
    ],
  },
  say: [
    'First I count each value with a map. Then I need the k highest counts.',
    'Sorting the counts can cost O(n log n). But a count is never larger than n, so I can use it as an array index.',
    'I make n + 1 buckets. Each bucket is a list, because values can have the same count.',
    'I read the buckets from the highest count down and stop when I have k values.',
    'That is O(n) time and O(n) space.',
  ],
});

// ---------- 380 ----------
// vals as a row of cells, and pos as a table: one column per value, its index below.
const vals = (label, v, cls = {}, ptrs = []) => A(label, v, { cls: i => cls[i] || '', ptrs });
const pos = (pairs, cls = {}) => G('pos: value → index', [pairs.map(([x, i]) => ({ v: i, c: cls[x] || '' }))], { rh: ['index'], ch: pairs.map(([x]) => `value ${x}`) });

DSA.lesson(380, {
  // Runs the calls and checks what they return. Then it tries getRandom with evenly spread random numbers.
  // A fair set gives the stored values, in the order of the page's code. All other results describe the fault.
  call: (f, d) => {
    const s = new f(), want = [], real = Math.random;
    for (const [op, x] of d.ops) {
      const at = want.indexOf(x), ok = op === 'insert' ? at < 0 : at >= 0, got = s[op](x);
      if (got !== ok) return `${op}(${x}) returned ${got}, not ${ok}`;
      if (ok && op === 'insert') want.push(x);
      if (ok && op === 'remove') { want[at] = want[want.length - 1]; want.pop(); }
    }
    const n = want.length * 12, times = new Map();
    try { for (let i = 0; i < n; i++) { Math.random = () => (i + 0.5) / n; const v = s.getRandom(); times.set(v, (times.get(v) || 0) + 1); } } finally { Math.random = real; }
    if (times.has(undefined)) return 'getRandom can return undefined';
    if (times.size !== want.length || want.some(x => !times.has(x))) return [...times.keys()];
    return want.every(x => times.get(x) === 12) ? want : 'getRandom is not fair';
  },
  hand: {
    ask: 'After all these calls, which values can getRandom return? The order does not matter.',
    why: '1, 5, 3 and 7 went in, and 5 and 1 went out. The last insert(3) changes nothing, because 3 is still there. So 7 and 3 are left.',
    wrong: [
      [[3, 7, 3], 'The last insert(3) finds a 3 and returns false. A second 3 would come out twice as often as the 7.'],
      [[1, 7, 3], 'Here remove(1) took out the value at index 1. The number in the call is the value itself.'],
    ],
  },
  ideas: [
    {
      name: 'Only a set', cx: ['O(n)', 'O(n)'],
      say: 'A Set already has fast add and delete, and it keeps no duplicates. For getRandom, copy it into an array and take a random index.',
      code: ['class RandomizedSet {', '  constructor() { this.s = new Set(); }', '  insert(x) { if (this.s.has(x)) return false; this.s.add(x); return true; }', '  remove(x) { return this.s.delete(x); }', '  getRandom() {', '    const all = [...this.s];', '    return all[Math.floor(Math.random() * all.length)];', '  }', '}'],
      slow: { steps: n => n, why: 'insert and remove are fast. But a set has no indexes, so each getRandom copies all values first. The table shows the steps of one call.' },
      learn: 'A random pick needs an index, so the values must stand in an array.',
    },
    {
      name: 'Only an array', cx: ['O(n)', 'O(n)'],
      say: 'Keep the values in an array all the time. getRandom is one step now. To insert or remove a value, search it in the array first.',
      code: ['class RandomizedSet {', '  constructor() { this.vals = []; }', '  insert(x) { if (this.vals.includes(x)) return false; this.vals.push(x); return true; }', '  remove(x) {', '    const i = this.vals.indexOf(x);', '    if (i < 0) return false;', '    this.vals.splice(i, 1);', '    return true;', '  }', '  getRandom() { return this.vals[Math.floor(Math.random() * this.vals.length)]; }', '}'],
      slow: { steps: n => n, why: 'indexOf reads the values up to x. Then splice moves every value after x one place to the left. Together that touches all n values in one remove.' },
      learn: 'Two jobs are slow: to find the value, and to close the hole.',
    },
  ],
  best: { name: 'Array and map', cx: ['O(1)', 'O(n)'], steps: () => 5 }, sizes: { of: 'stored values', n: [10, 1000, 100000] },
  see: () => [
    { note: 'The first job is easy for a map. pos stores the index of each value in vals. For remove(5) it gives i = 1, and nobody searches the array.', panels: [vals('vals', [1, 5, 3, 7], { 1: 'on' }, [{ n: 'i', i: 1, c: 'p1' }]), pos([[1, 0], [5, 1], [3, 2], [7, 3]], { 5: 'on' })] },
    { ask: { q: 'Now the 5 must go. Say we only empty its cell and leave the hole there. What goes wrong?', right: 'A random index can hit the hole', wrong: ['The other indexes in the map become wrong', 'The next insert finds no free place'] },
      note: 'getRandom picks index 0, 1, 2 or 3. In one of four cases it would find nothing. Trying again is no help when most cells are holes. So the array must have no hole when remove is done.', panels: [vals('a hole at index 1', [1, '', 3, 7], { 1: 'bad' }, [{ n: 'i', i: 1, c: 'p1' }]), pos([[1, 0], [5, 1], [3, 2], [7, 3]])] },
    { ask: { q: 'The order in vals has no meaning for us. Which value can fill the hole, so that no new hole appears in the middle?', right: 'The last value, 7', wrong: ['The next value, 3', 'The first value, 1'] },
      note: 'We call this value last. The 7 is written to index i = 1. Its old place is at the end, and an end can be cut off in one step. A 3 would leave a new hole at index 2, and we would have to go on.', panels: [vals('7 is copied, its old place is not needed', [1, 7, 3, 7], { 1: 'hit', 3: 'bad' }, [{ n: 'i', i: 1, c: 'p1' }]), pos([[1, 0], [5, 1], [3, 2], [7, 3]])] },
    { ask: { q: 'We cut off the last cell. Which entries of the map are wrong now?', right: 'Those of 5 and 7', wrong: ['Only the one of 5', 'All entries after index 1'] },
      note: '7 stands at index 1 now, and 5 is gone. All other values kept their places. So one entry changes and one is deleted, even with 100,000 values.', panels: [vals('vals', [1, 7, 3], { 1: 'hit' }), pos([[1, 0], [3, 2], [7, 1]], { 7: 'hit' })] },
    { ask: { q: 'Next call: remove(3). Now x is 3, and last is 3 too. In the map we store the new index of last, and we delete x. Which must come second?', right: 'The delete', wrong: ['The store', 'Both orders give the same map'] },
      note: 'First we store 3 → 2 again, which changes nothing. Then the delete removes 3. In the other order, the store would bring the deleted 3 back, and a later insert(3) would return false.', panels: [vals('vals after remove(3)', [1, 7]), pos([[1, 0], [7, 1]])] },
  ],
  parts: [
    { name: 'Two structures', lines: [2, 2], what: 'Make an empty array for the values and an empty map for their indexes.', why: 'The array gives a random pick. The map finds a value without a search.' },
    { name: 'insert', lines: [3, 3], what: 'If x is known, return false. Else store its index and add it at the end.', why: 'Before the push, the length is exactly the index that x will get.' },
    { name: 'Find x', lines: [4, 6], what: 'If x is unknown, return false. Else get its index and the last value.', why: 'These are the only two places in the array that remove will touch.' },
    { name: 'Fill the hole', lines: [7, 7], what: 'Write the last value over x and store its new index.', why: 'The array and the map must always say the same.' },
    { name: 'Cut the end', lines: [8, 8], what: 'Drop the last cell, and delete x from the map.', why: 'The last value now stands at index i, or it was x itself. The delete comes last, so it also works for x itself.' },
    { name: 'getRandom', lines: [10, 10], what: 'Take a random index from 0 to length − 1.', why: 'Every index holds exactly one value, so every value has the same chance.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How do we add a new value?', wrong: ['insert(x) { if (this.pos.has(x)) return false; this.vals.push(x); this.pos.set(x, this.vals.length); return true; }', 'insert(x) { this.pos.set(x, this.vals.length); this.vals.push(x); return true; }'], why: ['After the push, the length is already 1 larger than the index of x.', 'A value that is already stored is added a second time. It must return false and change nothing.'] },
      { line: 7, q: 'How do we close the hole at index i?', wrong: ['this.vals[i] = last;', 'this.vals[i] = last; this.pos.set(x, i);'], why: ['The map still has the old index of the moved value. A later remove of that value goes to the wrong place.', 'x is the value that leaves. The new index belongs to the value that moved.'] },
      { line: 8, q: 'What is left to do in remove?', wrong: ['this.vals.pop(); return true;', 'this.pos.delete(x); return true;'], why: ['The map still knows x. A later insert of x returns false, although x is gone.', 'The last cell is still there. So the array holds a value too many.'] },
    ],
  },
  say: [
    'For a fair random pick I need an array without holes and without duplicates.',
    'To find a value in the array without a search, I keep a map from value to index.',
    'To remove a value, I write the last value into its place, update the index of that value, and cut off the end.',
    'The order of the array changes, but nobody asked for an order.',
    'Each operation is O(1) on average, and the space is O(n).',
  ],
});
})();
