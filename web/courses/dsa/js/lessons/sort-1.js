// Full lessons for js/problems/sort-1.js. See section 3d of the dsa-course skill.
(() => {
// Rows of cells that share their columns. rows: [[name, values, { column: class }], ...]; an empty value has no box.
const table = (label, ch, rows) => G(label, rows.map(([, vals, c = {}]) => vals.map((v, i) => ({ v, c: v === '' ? 'none' : c[i] || '' }))), { rh: rows.map(r => r[0]), ch });
const span = (from, n) => Array.from({ length: n }, (_, i) => from + i);
const paint = (cols, c) => Object.fromEntries(cols.map(i => [i, c]));

// ---------- 274: the citations from most to least, with the place of each paper above ----------
const C274 = [9, 8, 6, 5, 5, 3, 1];
const papers = (label, cls, ...rows) => table(label, span(1, 7), [['citations', C274, cls], ...rows]);

DSA.lesson(274, {
  call: (f, d) => f(d.c),
  hand: {
    ask: 'Each number is the citation count of one paper. What is the h-index?',
    why: 'Five papers have 5 or more citations: 5, 9, 6, 8 and 5. For 6 we would need six such papers, but only 9, 6 and 8 have 6 or more.',
    wrong: [
      [3, 'The rule is true for 3, because six papers have 3 or more. But we want the largest h, and 4 and 5 work too.'],
      [6, 'Only three papers have 6 or more citations. For h = 6 there must be six of them.'],
      [7, 'This is the number of papers. For h = 7 every paper needs 7 citations, and most have fewer.'],
    ],
  },
  ideas: [
    {
      name: 'Try every h', cx: ['O(n²)', 'O(1)'],
      say: 'Begin with the largest possible h, the number of papers. Count the papers that have at least h citations. If there are enough, stop. If not, try h − 1.',
      code: ['function hIndex(c) {', '  for (let h = c.length; h > 0; h--) {', '    let papers = 0;', '    for (const x of c) if (x >= h) papers++;', '    if (papers >= h) return h;', '  }', '  return 0;', '}'],
      slow: { steps: n => n * n, why: 'Each h reads all papers again. With 5,000 papers that can be 25 million steps.' },
      learn: 'For one h, only the h most cited papers matter. If they do not reach h citations, no other group of h papers does.',
    },
  ],
  best: { name: 'Sort, then count', cx: ['O(n log n)', 'O(1) besides the sort'], steps: n => n * Math.ceil(Math.log2(n)) },
  sizes: { of: 'papers', n: [10, 1000, 5000] },
  see: () => [
    { ask: { q: 'The papers now stand from most to least cited. We test h = 4 and look only at place 4. What does its 5 tell us?', right: 'h = 4 works', wrong: ['Nothing yet, we must also check places 1 to 3', 'h = 4 fails, because 5 is not equal to 4'], show: [papers('the number above each paper is its place', { 3: 'on' })] },
      note: 'The three papers before it have at least as many citations, because the row is sorted. So four papers have 4 or more. One look at place h answers for all h papers.', panels: [papers('place 4 speaks for places 1 to 4', { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'on' })] },
    { ask: { q: 'We go on to place 5. Its paper has 5 citations, like the paper before it. Does h = 5 work?', right: 'Yes, 5 citations are enough at place 5', wrong: ['No, place 5 needs more than 5 citations', 'Yes, every place after a good one works'] },
      note: 'The rule says h or more, so equal is enough. The place is the h we test, and the paper there must have at least that many citations.', panels: [papers('each paper must reach its own place', { ...paint([0, 1, 2, 3], 'pre'), 4: 'hit' }, ['needs', span(1, 7), { 4: 'hit' }])] },
    { ask: { q: 'Place 6 has 3 citations, so h = 6 fails. Must we still test h = 7?', right: 'No, it needs more and has at most 3', wrong: ['Yes, a later paper can pass again', 'No, 7 papers can never give h = 7'] },
      note: 'To the right the citations never rise, but the need goes up by 1 at each place. So after the first failure every later place fails too. We can stop.', panels: [papers('passed up to place 5, failed from place 6 on', { ...paint([0, 1, 2, 3, 4], 'hit'), 5: 'bad', 6: 'out' }, ['needs', span(1, 7), { 5: 'bad', 6: 'out' }])] },
    { ask: { q: 'In the code, h is the number of papers that passed so far. It is 2 now. Which paper is next, and how many citations must it have?', right: 'c[2], and it must have 3', wrong: ['c[3], and it must have 3', 'c[2], and it must have 2'], show: [A('two papers have passed: h = 2', C274, { cls: i => (i < 2 ? 'pre' : '') })] },
      note: 'An array begins at index 0. So two passed papers stand at index 0 and 1, and the next one is c[2]. It is paper number 3, so it needs h + 1 = 3.', panels: [A('c[h] is paper number h + 1', C274, { cls: i => (i < 2 ? 'pre' : ''), ptrs: [{ n: 'h', i: 2, c: 'p1' }] })] },
    { ask: { q: 'Another input: 10, 9, 8. All three papers pass. What is h now?', right: '3', wrong: ['8', '10'], show: [A('example 2, sorted', [10, 9, 8], { cls: () => 'pre' })] },
      note: 'h counts papers, and there are only three. So the loop must also stop at the end of the array. Then h is the number of all papers.', panels: [table('example 2: no paper is left', [1, 2, 3], [['citations', [10, 9, 8], paint([0, 1, 2], 'hit')], ['needs', [1, 2, 3]]])] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 2], what: 'Put the most cited paper first.', why: 'Now the first h papers are the best h papers. The comparator is needed, because sort without it compares numbers as text.' },
    { name: 'Start at zero', lines: [3, 3], what: 'No paper has passed yet.', why: 'If the best paper has no citation, 0 is already the answer.' },
    { name: 'Count while it holds', lines: [4, 4], what: 'Look at the next paper. If it has at least h + 1 citations, raise h by one.', why: 'This paper has the fewest citations of the first h + 1 papers, so the whole group passes with it.' },
    { name: 'Answer', lines: [5, 5], what: 'Return h.', why: 'All h papers passed, and the next one did not, or there is no next one.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'In which order do we need the papers?', wrong: ['c.sort((a, b) => a - b);'], why: ['The least cited paper comes first now. A paper that passes says nothing about the ones before it, so h can get too large.'] },
      { line: 4, q: 'When may h grow by one?', wrong: ['while (h < c.length && c[h] >= h) h++;', 'while (h < c.length && c[h] > h + 1) h++;'], why: ['c[h] is paper number h + 1, but here it needs only h citations. A single paper with 0 citations would already give 1.', 'This asks for more than the rule does. A paper with exactly h + 1 citations is enough.'] },
      { line: 5, q: 'What is the answer after the loop?', wrong: ['return c[h];', 'return h + 1;'], why: ['c[h] is the citation count of the first paper that failed. The answer is a number of papers.', 'h counts the papers that passed. h + 1 is the value that just failed.'] },
    ],
  },
  say: [
    'For each h, I need to know if h papers have at least h citations. The best chance is always with the h most cited papers.',
    'So I sort from most to least cited. Then the paper at place h has the fewest citations of that group, and I check only this one.',
    'Citations never rise from left to right and the needed number does. After the first paper that fails, I can stop.',
    'The sort costs O(n log n), the count O(n). If you want O(n), I can count papers per citation number, because no h is larger than n.',
  ],
});

// ---------- 179: two numbers written in both orders, one digit per cell; the colour shows which number a digit belongs to ----------
const digits = (words, colours) => words.flatMap((w, k) => [...w].map(v => ({ v, c: colours[k] })));
const both = (a, b) => G(`${a} and ${b}, written in both orders`, [digits([a, b], ['sel', 'r2']), digits([b, a], ['r2', 'sel'])], { rh: [`${a} first`, `${b} first`] });

DSA.lesson(179, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Put these numbers in an order that gives the largest number. Which result is right?',
    why: 'The order is 9, 5, 34, 3, 30. The numbers that begin with 3 are the hard part: 34330 is the best that 3, 30 and 34 can give.',
    wrong: [
      ['9534303', 'Here 30 stands before 3. That gives 303 at the end, but 3 before 30 gives 330.'],
      ['3430953', 'This puts the numbers with the greatest value first. But then the result begins with 3, and it could begin with 9.'],
      ['9543330', 'This sorts the single digits. A number must stay in one piece: 34 may not be split.'],
    ],
  },
  ideas: [
    {
      name: 'Greatest value first', cx: ['O(n log n)', 'O(n)'],
      say: 'We want a large result, so sort the numbers from large to small and join them.',
      code: ['function largestNumber(nums) {', '  const s = nums.slice().sort((a, b) => b - a);', '  return s[0] === 0 ? "0" : s.join("");', '}'],
      fails: { d: { a: [3, 30, 34, 5, 9] }, why: '34 and 30 are greater than 9, but only because they have two digits. In the result the first digit counts most, and 9 is the best first digit.' },
      learn: 'The value of a number does not matter here. Its digits matter, read from the left.',
    },
    {
      name: 'Text order', cx: ['O(n log n)', 'O(n)'],
      say: 'Text is compared from the left, digit by digit. So turn the numbers into text and sort from large to small.',
      code: ['function largestNumber(nums) {', '  const s = nums.map(String);', '  s.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));', '  return s[0] === "0" ? "0" : s.join("");', '}'],
      fails: { d: { a: [3, 30] }, why: 'Both texts begin with 3, and then "3" has ended. Text order counts the longer text as larger, so 30 goes first and gives 303. But 330 is possible.' },
      learn: 'After the 3 comes not "nothing" but the next number. So do not compare two numbers alone. Compare what they give together.',
    },
  ],
  best: { name: 'Compare both joins', cx: ['O(n log n)', 'O(n)'] },
  see: () => [
    { note: 'For two numbers there are only two orders. Write both and look. 330 is larger than 303, so 3 goes before 30.', panels: [both('3', '30')] },
    { ask: { q: 'Now take 3 and 34. Which one goes first?', right: '34', wrong: ['3, the shorter number goes first', 'Either one, both begin with 3'] },
      note: '343 is larger than 334, so this time the longer number goes first. No rule about length or value works for both pairs. The two joined texts always tell the truth.', panels: [both('3', '34')] },
    { ask: { q: 'Text order gave a wrong result before. May we still compare 330 and 303 as text, with > ?', right: 'Yes, both have the same length', wrong: ['No, first turn both into numbers', 'Yes, text order and number order never differ'] },
      note: 'Text order and number order differ only when the lengths differ: "9" is larger than "10" as text. a + b and b + a have the same digits, so the same length. The first different digit decides in both cases.', panels: [G('the first different digit decides', [[{ v: 3, c: 'pre' }, { v: 3, c: 'hit' }, { v: 0, c: '' }], [{ v: 3, c: 'pre' }, { v: 0, c: 'bad' }, { v: 3, c: '' }]], { rh: ['a + b', 'b + a'] })] },
    { ask: { q: 'Here 3 stands before 34 in a longer row. We swap these two neighbours. What does this change in the whole result?', right: 'Only the digits of these two', wrong: ['All digits from there to the end', 'Also the length of the result'], show: [G('9, 5, 3, 34, 30 joined', [digits(['9', '5', '3', '34', '30'], ['', '', 'sel', 'r2', ''])])] },
      note: 'Everything before and after the pair stays in its place. So the order that is better for the pair is better for the whole result. In the best result, no two neighbours are in the wrong order.', panels: [G('the pair changes, the rest stays', [digits(['9', '5', '3', '34', '30'], ['', '', 'sel', 'r2', '']), digits(['9', '5', '34', '3', '30'], ['', '', 'r2', 'sel', ''])], { rh: ['before', 'after'] })] },
    { ask: { q: 'A sort also needs the rule to fit together for three or more numbers. First a test: write 3, 3, 34. The 34 moves to the front in two swaps. What happens to the number?', right: 'It grows with each swap', wrong: ['It grows only with the last swap', 'It grows first and then falls back'] },
      note: 'Each swap puts 34 before a 3, the better order for the pair. The number only grows, so its first two digits must grow too: from 33 to 34. So when 34 goes before 3, 34 is also larger than 33.', panels: [G('34 moves to the front', [digits(['3', '3', '34'], ['sel', 'sel', 'r2']), digits(['3', '34', '3'], ['sel', 'r2', 'sel']), digits(['34', '3', '3'], ['r2', 'sel', 'sel'])], { rh: ['start', 'swap 1', 'swap 2'] })] },
    { ask: { q: '34 goes before 3, and 3 goes before 30. Could 30 still go before 34, like in rock, paper, scissors?', right: 'No, that would need 30 to be larger than 34', wrong: ['Yes, the rule looks at each pair on its own', 'No, the longer number always goes first'] },
      note: 'Repeat each number until all have the same length. The pair rule gives the same order as these longer numbers. Plain numbers never go in a circle, so the pair rule does not either.', panels: [table('3 is repeated once to have two digits, like 34 and 30', ['34', '3', '30'], [['repeated', ['34', '33', '30'], { 0: 'on', 1: 'on', 2: 'on' }]])] },
    { ask: { q: 'So a normal sort can use the pair rule, and the code only joins and compares. One case is left: the joined text begins with 0. What was the input?', right: 'Only zeros', wrong: ['At least one zero, among other numbers', 'A number with a zero in front, like 05'] },
      note: 'Any other number goes before 0: 50 is larger than 05. So a 0 can stand in front only when there is nothing else. Then the text is "00", and the answer must be "0".', panels: [L('example 3: the numbers are joined', ['0', '0']), L('the answer', ['0'])] },
  ],
  parts: [
    { name: 'Make text', lines: [2, 2], what: 'Turn every number into text.', why: 'With text, a + b joins the digits. With numbers it would add them.' },
    { name: 'Sort by pairs', lines: [3, 3], what: 'Join the two both ways. Return 1 when b must go first, −1 when a must go first, and 0 when both are equal.', why: 'sort needs these three answers. With only true or false it cannot see that a must go first.' },
    { name: 'Join and check', lines: [4, 5], what: 'Join all texts. If the first digit is 0, return a single "0".', why: 'A 0 stands in front only when every number is 0.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What do we sort?', wrong: ['const s = nums.slice();'], why: ['These are still numbers. Then b + a and a + b are the same sum, so every pair is equal and nothing is sorted.'] },
      { line: 3, q: 'Which rule sorts the texts?', wrong: ['s.sort((a, b) => ((a + b) > (b + a) ? 1 : (a + b) < (b + a) ? -1 : 0));', 's.sort((a, b) => (b > a ? 1 : b < a ? -1 : 0));'], why: ['The result 1 means that b goes first. Here that happens when a first would be better, so you get the smallest result.', 'This compares each text alone. Then 30 goes before 3, and you get 303 where 330 is possible.'] },
      { line: 5, q: 'What do we return?', wrong: ['return out;', 'return out.replace("0", "");'], why: ['For the input 0, 0 this returns "00". Extra zeros are not allowed.', 'This removes the first 0 wherever it stands. It may be a real digit in the middle of the result.'] },
    ],
  },
  say: [
    'The value of a number does not help, and text order fails when one number is the beginning of another, like 3 and 30.',
    'So I compare two numbers by joining them both ways. The order that makes the larger text wins.',
    'Both joined texts have the same length, so I can compare them as text.',
    'The rule never goes in a circle. It gives the same order as repeating each number until all are equally long, and comparing those. So a sort can use it.',
    'If the result begins with 0, all numbers were 0, and I return a single 0. The sort makes O(n log n) comparisons of short texts, and the texts take O(n) space.',
  ],
});

// ---------- 912: two sorted runs L and R, and the array they are written into ----------
const at = (n, i, c) => ({ n, i, c });
const runs = (left, right, i, j) => [
  A('L, a copy of the left run', left, { cls: x => (x < i ? 'out' : 'sel'), ptrs: i < left.length ? [at('i', i, 'p1')] : [] }),
  A('R, a copy of the right run', right, { cls: x => (x < j ? 'out' : 'r2'), ptrs: j < right.length ? [at('j', j, 'p2')] : [] }),
];
const target = (label, a, k) => A(label, a, { cls: x => (x < k ? 'hit' : ''), ptrs: k < a.length ? [at('k', k, 'p3')] : [] });
// One row of the whole array, coloured in runs of length w.
const inRuns = (name, a, w) => [name, a, Object.fromEntries(a.map((_, i) => [i, Math.floor(i / w) % 2 ? 'r2' : 'sel']))];
const S0 = [36, 21, 50, 4, 75, 8, 13], S1 = [21, 36, 4, 50, 8, 75, 13], S2 = [4, 21, 36, 50, 8, 13, 75], S4 = [4, 8, 13, 21, 36, 50, 75];

DSA.lesson(912, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Sort these numbers from small to large. Which output is right?',
    why: 'The values are compared as numbers: 4, 8, 13, 21, 36, 50, 75. All seven are there.',
    wrong: [
      [[13, 21, 36, 4, 50, 75, 8], 'This is text order: "13" comes before "4" because 1 comes before 4. JavaScript does this when you call sort without a comparator.'],
      [[75, 50, 36, 21, 13, 8, 4], 'This order goes from large to small. The task asks for the smallest value first.'],
    ],
  },
  ideas: [
    {
      name: 'Insert one by one', cx: ['O(n²)', 'O(1)'],
      say: 'Do it like cards in your hand. The front part is sorted. Take the next value and move it left until it fits.',
      code: ['function sortArray(a) {', '  for (let i = 1; i < a.length; i++) {', '    const x = a[i];', '    let j = i - 1;', '    while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }', '    a[j + 1] = x;', '  }', '  return a;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'A value may have to pass all values before it. With 50,000 values that can be more than a billion moves.' },
      learn: 'One value against all others is too much work. Cut the array into parts, so that a value meets only a few others.',
    },
    {
      name: 'Split by a value', cx: ['O(n²) worst case', 'O(n²) worst case'],
      say: 'This is quicksort. Take the first value. Smaller values go to one side, the others to the other side. Sort both sides in the same way.',
      code: ['function sortArray(a) {', '  if (a.length < 2) return a;', '  const p = a[0], rest = a.slice(1);', '  const small = rest.filter(x => x < p);', '  const big = rest.filter(x => x >= p);', '  return [...sortArray(small), p, ...sortArray(big)];', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'It is fast when both sides are about equal. But in a sorted array nothing is smaller than the first value. One side is empty, and each cut removes only one value. All the copies stay in memory too, until the last call ends.' },
      learn: 'The values must not decide where we cut. Cut by place, into parts of equal length. Then the work is in joining two sorted parts.',
    },
  ],
  best: { name: 'Merge sort', cx: ['O(n log n)', 'O(n)'], steps: n => n * Math.ceil(Math.log2(n)) },
  sizes: { of: 'values', n: [10, 1000, 50000] },
  see: () => [
    { ask: { q: 'A run is a part that is already sorted. Here are two runs. Where can the smallest of all four values stand?', right: 'At the front of L or of R', wrong: ['Anywhere, so we compare all four', 'Always at the front of L'], show: [A('L', [21, 36], { cls: () => 'sel' }), A('R', [4, 50], { cls: () => 'r2' })] },
      note: 'In a run nothing is smaller than its front. So we compare only the two fronts, at i and j. The smaller one, 4, goes to place k. One comparison settles one place for good.', panels: [...runs([21, 36], [4, 50], 0, 0), target('a, still with the old values', [21, 36, 4, 50], 0)] },
    { ask: { q: 'We write the 4 to a[0], where 21 stands. What happens to the 21?', right: 'It is written over, but L still has it', wrong: ['It is lost, so we should swap 21 and 4', 'It moves one place to the right in a'] },
      note: 'This is why L and R are copies. We may write over a, because we read only from L and R. Now j moves to the 50 and k to the next place.', panels: [...runs([21, 36], [4, 50], 0, 1), target('a after one step', [4, 36, 4, 50], 1)] },
    { note: 'Now 21 is smaller than 50, and then 36 is too. L is used up. R still holds the 50.', panels: [...runs([21, 36], [4, 50], 2, 1), target('three places are settled', [4, 21, 36, 50], 3)] },
    { ask: { q: 'With what must we still compare the 50?', right: 'With nothing', wrong: ['With the last value we wrote, 36', 'With the first value of the next run'] },
      note: 'When one run is used up, the rest of the other run is sorted and not smaller than anything written. So copy it. Each value was written once, so joining two runs costs as many steps as they have values.', panels: [...runs([21, 36], [4, 50], 2, 2), target('one sorted run of four', [4, 21, 36, 50], 4)] },
    { ask: { q: 'We can join sorted runs. But the array is in any order. How long is a run that we can always count on at the start?', right: 'One value', wrong: ['Two values', 'Half of the array'], show: [A('the array at the start', S0)] },
      note: 'One value alone is always sorted. So begin with runs of length w = 1 and join neighbours. Now every run has length 2. The 13 has no partner and waits.', panels: [table('each colour block is one run', span(0, 7), [inRuns('start', S0, 1), inRuns('after w = 1', S1, 2)])] },
    { ask: { q: 'Now w = 2. The run 8, 75 begins at lo = 4, its partner at mid = 6. Would the partner end just before index lo + 2 × w = 8?', right: 'No, the array ends before that', wrong: ['Yes, all runs have two values now', 'No, it ends just before lo + w = 6'] },
      note: 'A full partner would fill places 6 and 7, but there is no place 7. So the last run may be shorter. The code calls the first place after the partner hi, and cuts it at the array length: hi = 7.', panels: [table('8, 75 is joined with the short run 13', span(0, 7), [inRuns('after w = 1', S1, 2), inRuns('after w = 2', S2, 4)])] },
    { ask: { q: 'After each pass, the runs are twice as long. About how many passes do 50,000 values need?', right: '16', wrong: ['220', '25,000'] },
      note: '1 doubled 16 times is 65,536, so one run then covers everything. Each pass writes each value at most once. That is n log n steps, and the values cannot change it: a sorted array takes the same passes.', panels: [table('seven values need three passes', span(0, 7), [inRuns('start', S0, 1), inRuns('after w = 1', S1, 2), inRuns('after w = 2', S2, 4), inRuns('after w = 4', S4, 8)])] },
  ],
  parts: [
    { name: 'Double the run length', lines: [2, 2], what: 'w is the length of the sorted runs. Begin with 1 and double it after each pass.', why: 'When w reaches the array length, one run covers the whole array.' },
    { name: 'Join neighbours', lines: [3, 4], what: 'Step over the array, two runs at a time, and merge each pair.', why: 'The loop stops when no right partner exists. Math.min cuts the last partner at the end. slice in JavaScript would forgive a larger end, but many languages do not.' },
    { name: 'Return', lines: [5, 5], what: 'Return the array.', why: 'The merges wrote every result back into a, so a itself is sorted.' },
    { name: 'Copy the two runs', lines: [7, 9], what: 'Copy both runs. i and j read from the copies, k writes into a.', why: 'Without copies, the first write could destroy a value that we still need. k begins at lo, where this pair begins.' },
    { name: 'Take the smaller front', lines: [10, 10], what: 'Write the smaller of the two fronts and move on in its run.', why: 'With <= an equal value from the left run goes first. So equal values keep their order. This is called a stable sort.' },
    { name: 'Copy the rest', lines: [11, 12], what: 'Write what is left in one of the runs.', why: 'Only one of these two loops has work, because the loop before stops when one run is empty.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How does the run length grow?', wrong: ['for (let w = 1; w < a.length; w += 2)', 'for (let w = 2; w < a.length; w *= 2)'], why: ['After the pass with w = 1, runs have length 2. Here the next pass takes parts of length 3, and those are not sorted yet.', 'Only single values are surely sorted at the start. This begins with parts of two values that nobody has sorted.'] },
      { line: 9, q: 'Where do the three pointers begin?', wrong: ['let i = 0, j = 0, k = 0;', 'let i = lo, j = mid, k = lo;'], why: ['Every pair is then written to the front of a. The result belongs at lo, where the pair stands.', 'i and j read the copies L and R, and these begin at index 0. Here they start too far to the right.'] },
      { line: 10, q: 'Both runs still have values. What do we write?', wrong: ['while (i < L.length && j < R.length) a[k++] = L[i] <= R[j] ? R[j++] : L[i++];', 'while (i < L.length && j < R.length) { a[k++] = L[i++]; a[k++] = R[j++]; }'], why: ['This writes the larger front first. Smaller values then come after it.', 'This takes from both runs in turn and never compares. Two values from one run may have to come first.'] },
    ],
  },
  say: [
    'Two sorted runs are easy to join: the smallest value left is always at one of the two fronts. So a join costs one step per value.',
    'A single value is a sorted run. I join neighbours into runs of 2, then 4, then 8, until one run covers the array.',
    'That makes log n passes with n steps each, so O(n log n), also for a sorted array. Quicksort can fall to O(n²) with a bad pivot.',
    'The merge needs copies of the two runs, so it takes O(n) extra space. In return the sort is stable.',
  ],
});

// ---------- 164: values 1, 20, 3, 18, 7 in buckets of width 4 ----------
const N164 = [1, 20, 3, 18, 7], WIDE = ['1–4', '5–8', '9–12', '13–16', '17–20'];
const buckets = (label, ...rows) => table(label, WIDE, rows);
const MIN = [1, 7, '·', '·', 18], MAX = [3, 7, '·', '·', 20];

DSA.lesson(164, {
  hand: {
    preset: 1,
    ask: 'Think of these values in sorted order. What is the largest difference between two neighbours?',
    why: 'Sorted, the values are 1, 3, 7, 18, 20. The differences are 2, 4, 11 and 2.',
    wrong: [
      [19, 'This is 20 − 1. They are neighbours in the given array, but in sorted order three values stand between them.'],
      [10, 'This counts the numbers that are missing between 7 and 18. The task asks for the difference, 18 − 7 = 11.'],
    ],
  },
  ideas: [
    {
      name: 'Sort and look', cx: ['O(n log n)', 'O(n)'],
      say: 'Do what the task describes. Sort a copy, then compare each value with the one before it.',
      code: ['function maximumGap(nums) {', '  const a = [...nums].sort((x, y) => x - y);', '  let best = 0;', '  for (let i = 1; i < a.length; i++) best = Math.max(best, a[i] - a[i - 1]);', '  return best;', '}'],
      slow: { steps: n => n * Math.ceil(Math.log2(n)), why: 'It is right, and fine in daily work. But the task demands O(n), and the sort alone takes more. It finds the full order, and we need only one gap.' },
      learn: 'We must place values without comparing them with each other. A value itself can tell where it belongs.',
    },
    {
      name: 'One place per number', cx: ['O(n + range)', 'O(range)'],
      say: 'Make a long row with one place for each number from the smallest to the largest. Mark the values that exist. Walk along the row and measure the gaps.',
      code: ['function maximumGap(nums) {', '  if (nums.length < 2) return 0;', '  const lo = Math.min(...nums), hi = Math.max(...nums);', '  const seen = new Uint8Array(hi - lo + 1);', '  for (const x of nums) seen[x - lo] = 1;', '  let best = 0, last = 0;', '  for (let i = 0; i !== -1; i = seen.indexOf(1, i + 1)) {   // the next marked place', '    best = Math.max(best, i - last);', '    last = i;', '  }', '  return best;', '}'],
      slow: { steps: () => 1e9, why: 'The values go up to 1,000,000,000. indexOf looks at every place on its way, so it may pass a billion, even when the array has only two values.' },
      learn: 'We can afford about n places, not a billion. So one place must hold a range of numbers: a bucket. How wide?',
    },
  ],
  best: { name: 'Buckets', cx: ['O(n)', 'O(n)'], steps: n => 3 * n },
  sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'Five values: the smallest is 1, the largest is 20, and we do not know the others. Can all four gaps be 4 or smaller?', right: 'No, they would not reach 20', wrong: ['Yes, if the values are spread evenly', 'No, every gap must be 5 or larger'], show: [A('example 2 in sorted order, three values unknown', [1, '?', '?', '?', 20])] },
      note: 'Four gaps of 4 lead from 1 only to 17. The gaps must add up to 19, so the average is 19 / 4 = 4.75. At least one gap is as large as the average. We know this before we sort anything.', panels: [A('steps of 4 end at 17, not at 20', [1, 5, 9, 13, 17], { cls: i => (i === 4 ? 'bad' : '') })] },
    { ask: { q: 'Round the average down: 4. Give each bucket 4 numbers, for example 1 to 4. How far apart can two values in one bucket be?', right: 'At most 3', wrong: ['At most 4', 'At most 5'] },
      note: 'From 1 to 4 the difference is 3. But the largest gap is at least 4.75. So it never lies inside one bucket. It always leads from one bucket to another, and the order inside a bucket does not matter.', panels: [buckets('size = 4: five buckets reach from 1 to 20', ['values', ['·', '·', '·', '·', '·']])] },
    { note: 'No comparing is needed to place a value. For 18: it lies 17 above the smallest value, and 17 / 4 rounded down is 4. So it goes into bucket 4, the last one. Buckets are counted from 0.', panels: [A('nums, unsorted', N164, { cls: i => (i === 3 ? 'on' : 'pre') }), buckets('every value in its bucket', ['bucket', [0, 1, 2, 3, 4], { 4: 'on' }], ['values', ['1, 3', '7', '·', '·', '20, 18'], { 4: 'on' }])] },
    { ask: { q: 'Suppose a bucket receives 1, 3 and 2. Which of them can stand next to a value of another bucket in sorted order?', right: 'Only 1 and 3', wrong: ['All three of them', 'Only 3, because it is the largest'] },
      note: 'Values in the middle have both neighbours in their own bucket. So we keep two numbers per bucket: the smallest in mins and the largest in maxs.', panels: [buckets('two numbers per bucket are enough', ['mins', MIN, { 0: 'sel' }], ['maxs', MAX, { 0: 'sel' }])] },
    { ask: { q: 'How large is the gap between bucket 0 and bucket 1?', right: '7 − 3 = 4', wrong: ['7 − 1 = 6', '5 − 4 = 1'] },
      note: 'It goes from the largest value of the left bucket to the smallest value of the right one. The walk keeps the left side in prev: the largest value seen so far.', panels: [buckets('prev = 3, best = 4', ['mins', MIN, { 1: 'on' }], ['maxs', MAX, { 0: 'sel' }])] },
    { ask: { q: 'Now prev is 7, and the next two buckets are empty. What do we do with them?', right: 'Pass them and keep prev', wrong: ['Count a gap of 0 for each', 'Set prev to the end of the empty bucket'] },
      note: 'No value lies between 7 and 18, so these two are neighbours in sorted order. The gap leads over the empty buckets: 18 − 7 = 11.', panels: [buckets('prev = 7, best = 11', ['mins', MIN, { 2: 'out', 3: 'out', 4: 'hit' }], ['maxs', MAX, { 1: 'hit', 2: 'out', 3: 'out' }])] },
    { ask: { q: 'Another input: 1, 1, 1, 2. The average gap is 1/3, and rounded down the width is 0. We use width 1 instead. Is this still safe?', right: 'Yes, a bucket now holds only equal values', wrong: ['No, a gap of 1 can hide inside a bucket', 'Yes, but only if the largest gap is 1'], show: [A('another input', [1, 1, 1, 2])] },
      note: 'With width 1, a bucket holds one number only, so the difference inside is 0. The 1s and the 2 lie in different buckets. A width of 0 would mean dividing by 0.', panels: [table('width 1: each bucket is one number', ['1', '2'], [['mins', [1, 2], { 1: 'hit' }], ['maxs', [1, 2], { 0: 'hit' }]])] },
  ],
  parts: [
    { name: 'Small cases', lines: [2, 5], what: 'Find the smallest and the largest value. Fewer than two values, or only equal ones, give 0.', why: 'With one value, n − 1 is 0 and the average gap does not exist.' },
    { name: 'Choose the width', lines: [6, 7], what: 'The width is the average gap, rounded down, but at least 1. Then count the buckets that reach hi.', why: 'No bucket can hide the largest gap, and there are only about 2n buckets at most.' },
    { name: 'Fill the buckets', lines: [8, 14], what: 'Send each value to its bucket and update the smallest and the largest value there.', why: 'Infinity and −Infinity mean empty, and the first value always replaces them.' },
    { name: 'Walk over the buckets', lines: [15, 20], what: 'For each filled bucket, measure from prev to its smallest value. Then prev becomes its largest value.', why: 'The buckets stand in the order of their ranges. prev must be the largest value, because the others in that bucket lie before it.' },
    { name: 'Answer', lines: [21, 21], what: 'Return the largest gap.', why: 'Every gap between two buckets was measured, and the largest gap is one of them.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'How wide is one bucket?', wrong: ['const size = 10;', 'const size = Math.floor((hi - lo) / (n - 1));'], why: ['A fixed width can be larger than the average gap. For 3, 6, 9, 1 all values fall into one bucket, and the gap is hidden there.', 'When hi − lo is smaller than n − 1, this gives 0. The next line then divides by 0.'] },
      { line: 11, q: 'Which bucket belongs to x?', wrong: ['const b = Math.floor(x / size);', 'const b = (x - lo) % size;'], why: ['The first bucket begins at lo, not at 0. This index can lie behind the last bucket.', 'The remainder is the position inside a bucket. Values that are far apart land together.'] },
      { line: 18, q: 'Which gap do we measure at a filled bucket?', wrong: ['best = Math.max(best, maxs[b] - prev);', 'best = Math.max(best, mins[b] - maxs[b - 1]);'], why: ['The next value after prev is the smallest one of this bucket. The largest one is too far away.', 'The bucket before may be empty. Its −Infinity makes the gap endless. prev remembers the last filled one.'] },
    ],
  },
  say: [
    'With n values there are n − 1 gaps between the smallest and the largest value. So the largest gap is at least the average gap.',
    'I make buckets that are no wider than the average gap. Two values in the same bucket are then too close to be the answer.',
    'So the answer lies between two buckets, and I keep only the smallest and the largest value of each.',
    'One walk over the buckets measures from the last largest value to the next smallest one, and passes empty buckets.',
    'There are at most about 2n buckets, so it is O(n) time and O(n) space, without any sort.',
  ],
});

// ---------- 451: the characters of "Aabbbc", their counts, and the buckets 0 to 6 ----------
const fill = (label, vals, cls = {}, n = 6) => table(label, span(0, n + 1), [['chars', span(0, n + 1).map(i => vals[i] || '·'), cls]]);
const counts = (label, cls) => table(label, ['A', 'a', 'b', 'c'], [['count', [1, 1, 3, 1], cls]]);

DSA.lesson(451, {
  hand: {
    preset: 2,
    ask: 'The most frequent character comes first. Which output is right?',
    why: 'b appears three times, so bbb comes first. A, a and c appear once each. They may follow in any order.',
    wrong: [
      ['bAac', 'The order is right, but every copy must be in the result. The b must be written three times.'],
      ['bbbaac', 'Here A was turned into a. A capital letter and its small letter are different characters.'],
      ['Aacbbb', 'This begins with the characters that appear least often. The most frequent one must come first.'],
    ],
  },
  ideas: [
    {
      name: 'Sort the string', cx: ['O(n log n)', 'O(n)'],
      say: 'Count each character. Then sort all characters of the string by their count, the largest count first.',
      code: ['function frequencySort(s) {', '  const count = {};', '  for (const ch of s) count[ch] = (count[ch] || 0) + 1;', '  return [...s].sort((x, y) => count[y] - count[x]).join("");', '}'],
      fails: { d: { s: 'abab' }, why: 'a and b both have count 2. For the sort all four characters are equal, so it leaves them as they are. But all copies of a character must stand together.' },
      learn: 'Do not move single letters. Order the different characters, and write each one as a block of all its copies.',
    },
  ],
  best: { name: 'A bucket per count', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { note: 'Now there are only four things to put in order, one per character. You could sort these four by count, and that is a good answer too. But look at the counts first: we can do it without any comparison.', panels: [L('example 3', [...'Aabbbc']), counts('one entry per character')] },
    { ask: { q: 'The string has 6 characters. Which values can a count have?', right: 'Only 1, 2, 3, 4, 5 or 6', wrong: ['Only 1, 2, 3 or 4, one per different character', 'Any number, so we have to compare counts'] },
      note: 'A count is a small whole number, so it can be an index. Make one bucket for each count. b appears three times, so it goes into bucket 3. Its place is known without looking at the others.', panels: [counts('b has count 3', { 2: 'on' }), fill('buckets, one per count', { 3: 'b' }, { 3: 'on' })] },
    { ask: { q: 'A goes into bucket 1. Then a comes, and it also has count 1. What now?', right: 'Both stay in bucket 1', wrong: ['a replaces A in bucket 1', 'a takes the next free bucket'] },
      note: 'A bucket is a list, because several characters can have the same count. c joins them. The bucket number must always be the true count: we need it later to write the copies.', panels: [counts('three characters have count 1', { 0: 'on', 1: 'on', 3: 'on' }), fill('bucket 1 holds a list', { 1: 'A a c', 3: 'b' }, { 1: 'on', 3: 'pre' })] },
    { ask: { q: 'Bucket 0 is always empty. So could we make only 6 places, with index 0 to 5?', right: 'No, "zzzzzz" needs index 6', wrong: ['Yes, no character can appear 6 times', 'No, bucket 0 is for characters that are missing'] },
      note: 'One character can fill the whole string. Its count is then the length n, so index n must exist. With index 0 that makes n + 1 places.', panels: [fill('another input: "zzzzzz"', { 6: 'z' }, { 0: 'out', 6: 'hit' })] },
    { ask: { q: 'We read the buckets from the last to the first. Inside this loop, a second loop runs over the characters of the bucket. Is that O(n²)?', right: 'No, each character lies in one bucket only', wrong: ['Yes, two nested loops always cost n × n steps', 'No, the inner loop never runs more than once'], show: [fill('back to "Aabbbc"', { 1: 'A a c', 3: 'b' }, { 6: 'on' })] },
      note: 'The outer loop visits 6 buckets, and f is the number of the bucket. The inner loop runs 4 times in all, once per different character. Bucket 3 writes b three times. Bucket 1 writes A, a and c once each.', panels: [fill('f, the bucket number, goes from 6 down to 1', { 1: 'A a c', 3: 'b' }, { 1: 'hit', 3: 'hit' }), L('out', ['bbb', 'A', 'a', 'c'])] },
  ],
  parts: [
    { name: 'Count', lines: [2, 3], what: 'Count how often each character appears.', why: 'The order depends only on these counts.' },
    { name: 'Make the buckets', lines: [5, 5], what: 'Make one empty list for each count from 0 to n.', why: 'The count itself is the index, so index n must exist.' },
    { name: 'Fill the buckets', lines: [6, 6], what: 'Put each different character into the bucket of its count.', why: 'This replaces the sort. Characters with the same count share a list.' },
    { name: 'Read from the top', lines: [7, 10], what: 'Go from the largest count down to 1. Write each character f times.', why: 'The bucket number f is the count, so it also says how many copies to write.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the new string.', why: 'Every character was written with all its copies, so the length is the same as before.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we make the buckets?', wrong: ['const buckets = Array.from({ length: s.length }, () => []);', 'const buckets = new Array(s.length + 1).fill([]);'], why: ['The last index is n − 1. But the reading begins at index n, and "zzzz" must be stored there. That list does not exist, so the code crashes.', 'fill puts the same list into every place. A character that you add to one bucket is then in all of them.'] },
      { line: 6, q: 'How does a character get into its bucket?', wrong: ['for (const [ch, f] of count) buckets[f] = [ch];', 'for (const [ch, f] of count) buckets[f].push(ch.repeat(f));'], why: ['This throws away the characters that are already in the bucket. Only the last one with this count is left.', 'The copies are written when the buckets are read. Here they are made twice, so the result is too long.'] },
      { line: 8, q: 'In which order do we read the buckets?', wrong: ['for (let f = 1; f <= s.length; f++) {', 'for (let f = s.length; f > 1; f--) {'], why: ['This writes the rare characters first.', 'This stops before bucket 1. All characters that appear once are missing.'] },
    ],
  },
  say: [
    'I count each character first. Then I order the different characters, not the letters of the string, so equal letters stay together.',
    'I could sort the characters by count. But a count is a whole number from 1 to n, so I use it as an index.',
    'Each bucket holds the characters with that count. I read from the largest count down and write each character that many times.',
    'Counting, filling and writing each take O(n), so the time is O(n). The buckets and the answer take O(n) space.',
  ],
});
})();
