// Full lessons for js/problems/new-2.js: the sieve, a table over ranges, a tree walked in all directions, and a fair random pick.
(() => {
// ---------- 204 ----------
// Real counts for the three sizes: divisions of idea 1 and of idea 2; for the sieve, every mark set to false plus one read per number.
const COUNTS = { 100: [1132, 235, 202], 10000: [5775222, 117526, 26979], 5000000: [838744552996, 654184149, 16192868] };
// The numbers below 30 in rows of six. cls: { number: class }
const SIX = (label, cls) => G(label, Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => ({ v: r * 6 + c, c: cls(r * 6 + c) || '' }))));
const byTwo = x => x > 2 && x % 2 === 0, byThree = x => x > 3 && x % 3 === 0;

DSA.lesson(204, {
  hand: {
    ask: 'How many prime numbers are smaller than 30?',
    why: 'They are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29. That makes 10.',
    wrong: [
      [11, 'This also counts 1. A prime must be larger than 1.'],
      [9, 'This leaves out 2. It is even, but only 1 and 2 divide it, so it is prime.'],
    ],
  },
  ideas: [
    {
      name: 'Test each number', cx: ['O(n²)', 'O(1)'],
      say: 'Take the numbers one by one. Divide x by 2, 3, 4 and so on up to x − 1. If nothing divides it without a rest, count it.',
      code: ['function countPrimes(n) {', '  let count = 0;', '  for (let x = 2; x < n; x++) {', '    let d = 2;', '    while (d < x && x % d !== 0) d++;', '    if (d === x) count++;', '  }', '  return count;', '}'],
      slow: { steps: n => COUNTS[n][0], why: 'Steps are divisions here. For the best way, they are marks set or read. A prime is the worst case. Nothing divides it, so the loop tries every smaller number. A prime near 5 million costs almost 5 million divisions.' },
      learn: 'Divisors come in pairs: if a × b = x, the smaller one is at most the square root of x.',
    },
    {
      name: 'Stop at the root', cx: ['O(n√n)', 'O(1)'],
      say: 'Use the pairs. If x has no divisor up to its square root, it has no larger one either. So stop when d × d is larger than x.',
      code: ['function countPrimes(n) {', '  let count = 0;', '  for (let x = 2; x < n; x++) {', '    let d = 2;', '    while (d * d <= x && x % d !== 0) d++;', '    if (d * d > x) count++;', '  }', '  return count;', '}'],
      slow: { steps: n => COUNTS[n][1], why: 'This is a good test for one number. But here every number starts from zero: nothing that we learn about 15 helps with 45.' },
      learn: 'Turn it around: a number should not search for its divisors. A prime should visit its multiples.',
    },
  ],
  best: { name: 'Cross out multiples', cx: ['O(n log log n)', 'O(n)'], steps: n => COUNTS[n][2] },
  sizes: { of: 'numbers', n: [100, 10000, 5000000] },
  see: () => [
    { note: '2 is prime. Every larger multiple of 2 has the divisor 2, so none of them can be prime. We walk over them in steps of 2 and cross them out (grey). That takes one addition for each, and no division.', panels: [SIX('the multiples of 2 are out', x => (x === 2 ? 'on' : byTwo(x) ? 'out' : ''))] },
    { ask: { q: '3 has no cross. How can we be sure that 3 is prime, without a test?', right: 'A smaller prime would have crossed it out', wrong: ['Every odd number is prime', 'It is the next number after a prime'] },
      note: 'So the next number without a cross is always prime, and now it crosses out its own multiples. 6 is already out. The first new one is 9, then 15, 21 and 27.', panels: [SIX('3 crosses out 9, 15, 21 and 27', x => (x === 3 ? 'on' : byTwo(x) ? 'out' : byThree(x) ? 'bad' : ''))] },
    { ask: { q: 'Next comes 4, and it has a cross. Must 4 cross out 8, 12, 16 and so on?', right: '2 has done that already', wrong: ['Yes, each number has its own multiples', 'Only 16, because it is 4 × 4'] },
      note: '4 = 2 × 2, so each multiple of 4 is a multiple of 2 as well. The same holds for every number with a cross. Only primes have work to do, so the loop skips 4.', panels: [SIX('4 adds nothing new', x => (x === 4 ? 'on' : x > 4 && x % 4 === 0 ? 'r2' : byTwo(x) || byThree(x) ? 'out' : ''))] },
    { ask: { q: '5 is next. 10, 15 and 20 have crosses already. What is the reason?', right: 'Each is 5 times a number below 5', wrong: ['Each of them is a multiple of 2', 'They are smaller than 30'] },
      note: 'Write them as a × 5. When a is 2, 3 or 4, it has a prime factor below 5, and that prime came first. The first multiple without such a small partner is 5 × 5. So a prime p may start at p × p.',
      panels: [G('the multiples of 5, and who crossed them out', [['2 × 5', 10, 'by 2', 'out'], ['3 × 5', 15, 'by 3', 'out'], ['4 × 5', 20, 'by 2', 'out'], ['5 × 5', 25, 'by 5', 'bad']].map(([a, b, c, k]) => [a, b, c].map(v => ({ v: String(v).replace(/ /g, '\u00a0'), c: k }))))] },
    { ask: { q: '7 has no cross, so it is prime. Which number below 30 would it cross out for the first time?', right: 'None', wrong: ['14', '28'] },
      note: '7 would start at 7 × 7 = 49, which is outside. So the loop stops as soon as p × p reaches n. Nothing is missed. A number below 30 that is not prime is a × b, and its smaller factor is at most 5. So 2, 3 or 5 has found it.', panels: [SIX('after 2, 3 and 5, no work is left', x => (x === 7 ? 'on' : x > 5 && x % 5 === 0 || byTwo(x) || byThree(x) ? 'out' : ''))] },
    { note: 'What has no cross is prime. Only 0 and 1 are special: nobody crosses them out, but they are not prime. So we count from 2 on and get 10.', panels: [SIX('10 primes below 30', x => (x < 2 || byTwo(x) || byThree(x) || x === 25 ? 'out' : 'hit'))] },
  ],
  parts: [
    { name: 'One mark per number', lines: [2, 2], what: 'Make a list with true for every number below n.', why: 'Every number is a possible prime until a smaller prime crosses it out.' },
    { name: 'Find the next prime', lines: [3, 4], what: 'Let p go up while p × p is below n. Skip each p that has a cross.', why: 'A p without a cross is prime. From the root of n on, a prime would start outside the list.' },
    { name: 'Cross out', lines: [5, 5], what: 'Set p × p, p × p + p, and so on to false.', why: 'Smaller multiples of p have a smaller prime factor. They got their cross in an earlier round.' },
    { name: 'Count', lines: [7, 9], what: 'Count the places from 2 on that are still true.', why: '0 and 1 are true as well, but they are not prime.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which numbers p must the outer loop visit?', wrong: ['for (let p = 2; p < Math.floor(Math.sqrt(n)); p++) {', 'for (let p = 1; p * p < n; p++) {'], why: ['For n = 30 this stops before 5. So 25 never gets a cross and is counted as a prime.', 'Every number is a multiple of 1. So p = 1 crosses out all primes too.'] },
      { line: 5, q: 'What does the prime p cross out?', wrong: ['for (let x = p; x < n; x += p) prime[x] = false;', 'for (let x = p * p; x < n; x += 2 * p) prime[x] = false;'], why: ['This also crosses out p itself, and p is prime.', 'Steps of 2 × p leave out every second multiple. For p = 2, the 6 is skipped and counts as a prime.'] },
      { line: 8, q: 'Which numbers do we count?', wrong: ['for (let x = 0; x < n; x++) if (prime[x]) count++;', 'for (let x = 2; x * x < n; x++) if (prime[x]) count++;'], why: ['0 and 1 are still true, because no prime crosses them out. They must not be counted.', 'This limit is for the primes that cross out. The primes above the root must be counted too.'] },
    ],
  },
  say: [
    'I need all primes below n, so I do not test each number alone. I cross out the numbers that are not prime.',
    'The next number without a cross is prime. It crosses out its multiples, beginning at p times p, because the smaller ones are out already.',
    'I can stop when p times p reaches n. Each number below n that is not prime has a prime factor at or below its square root.',
    'Then I count what is left, from 2 on. That is O(n log log n) time, almost linear, and O(n) space.',
  ],
});

// ---------- 516 ----------
const S = 'abbca', DP = S.split('').map(() => Array(5).fill(0));
for (let i = 4; i >= 0; i--) { DP[i][i] = 1; for (let j = i + 1; j < 5; j++) DP[i][j] = S[i] === S[j] ? DP[i + 1][j - 1] + 2 : Math.max(DP[i + 1][j], DP[i][j - 1]); }
const heads = [...S].map((c, i) => `${i} ${c}`);
const row = (label, i, j, out = []) => A(label, [...S], { cls: x => (out.includes(x) ? 'bad' : x === i || x === j ? 'on' : x > i && x < j ? 'sel' : 'out'), ptrs: i === j ? [{ n: 'i = j', i, c: 'p1' }] : [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] });
// show(i, j): is this value known already? cls: { 'i,j': class }
const table = (label, known, cls = {}, text = {}) => G(label, DP.map((r, i) => r.map((v, j) => ({ v: text[`${i},${j}`] || (i > j ? (known(i, j) ? 0 : '') : known(i, j) ? v : '·'), c: cls[`${i},${j}`] || (i > j ? 'out' : '') }))), { rh: heads, ch: heads });

DSA.lesson(516, {
  hand: {
    ask: 'Delete letters from "abbca". How long is the longest palindrome that can stay?',
    why: 'Delete the c, and "abba" stays: 4 letters. The whole string is not a palindrome, so 5 is not possible.',
    wrong: [
      [2, 'This is "bb", the longest palindrome without a gap. Here the letters that stay need not be neighbours.'],
      [3, 'This is "aba" or "aca". Both b can stay between the two a.'],
    ],
  },
  ideas: [
    {
      name: 'Two pointers', cx: ['O(n)', 'O(1)'],
      say: 'Put one pointer at each end. If the letters are equal, keep both and move inwards. If not, drop the left letter and go on.',
      code: ['function longestPalindromeSubseq(s) {', '  let l = 0, r = s.length - 1, len = 0;', '  while (l < r) {', '    if (s[l] === s[r]) { len += 2; l++; r--; }', '    else l++;', '  }', '  return l === r ? len + 1 : len;', '}'],
      fails: { d: { s: 'abbca' }, why: 'The two a are kept. Then the pointers stand on b and c. The code drops both b, one after the other, but the c was the letter to drop. No rule that sees only the two ends can know that.' },
      learn: 'When the ends differ, we must try both: drop the left letter, or drop the right one.',
    },
    {
      name: 'Try both sides', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Write a function for the part from i to j. Equal ends: 2 plus the inside. Different ends: call it for both shorter parts and take the larger result.',
      code: ['function longestPalindromeSubseq(s) {', '  const best = (i, j) => {', '    if (i > j) return 0;', '    if (i === j) return 1;', '    if (s[i] === s[j]) return 2 + best(i + 1, j - 1);', '    return Math.max(best(i + 1, j), best(i, j - 1));', '  };', '  return best(0, s.length - 1);', '}'],
      slow: { steps: n => 2 ** n, why: 'Dropping left and then right gives the same part as dropping right and then left. So the same parts are worked out again and again, and the calls can double with each letter.' },
      learn: 'A part is fixed by its two ends. There are only about n² / 2 parts, so store one answer for each.',
    },
  ],
  best: { name: 'A table of ranges', cx: ['O(n²)', 'O(n²)'], steps: n => n * n / 2 }, sizes: { of: 'letters', n: [10, 20, 1000] },
  see: () => [
    { note: 'First decide what one cell means. Row i and column j stand for the range of the string from i to j. The cell holds the length of the longest palindrome in this range. The cell with the question mark is the range "bbc". The answer for the whole string will be at the top right.', panels: [row('the range from i = 1 to j = 3', 1, 3), table('dp[i][j]: one cell per range', () => false, { '1,3': 'on', '0,4': 'hit' }, { '1,3': '?' })] },
    { ask: { q: 'The ends of the whole string are equal, a and a. Say the inside "bbc" has the answer 2. What is the answer for "abbca"?', right: '4', wrong: ['3', '2'], show: [row('equal ends', 0, 4)] },
      note: 'Put the two a around the best palindrome of the inside: 2 + 2 = 4. More is not possible. Take the first and the last letter off any palindrome in this range. What is left lies inside "bbc", so it has at most 2 letters.', panels: [row('2 for the ends, plus the inside', 0, 4)] },
    { ask: { q: 'Now the range "bbc". Its ends are b and c. What is true for every palindrome in it?', right: 'It does not use both ends', wrong: ['It uses neither of the ends', 'It uses the b at the left end'], show: [row('different ends', 1, 3)] },
      note: 'If it used both, they would be its first and last letter, and these must be equal. So the best palindrome lies in "bc", without the first b, or in "bb", without the c. We compare: 1 and 2, so "bbc" has 2. In problem 5 no gap is allowed, and different ends rule out the whole range.', panels: [row('drop the first letter: "bc" has 1', 2, 3, [1]), row('or drop the last letter: "bb" has 2', 1, 2, [3])] },
    { ask: { q: 'Find these two shorter ranges in the table. Where do they stand, seen from the cell for "bbc"?', right: 'Directly below it, and on its left', wrong: ['Directly above it, and on its right', 'Both of them in the row below'], show: [table('the cell for "bbc" is i = 1, j = 3', (i, j) => i === j, { '1,3': 'on' }, { '1,3': '?' })] },
      note: 'Dropping the first letter makes i one larger: one row down. Dropping the last letter makes j one smaller: one column left. For equal ends both happen at once, so the inside is one step diagonally down and left.', panels: [table('"bbc" reads 1 below and 2 on the left', (i, j) => i === j || (i === 1 && j < 4) || (i === 2 && j === 3), { '1,3': 'on', '2,3': 'sel', '1,2': 'sel' })] },
    { ask: { q: 'So a cell reads only from the row below it and from its own row on the left. In which order can we fill the table?', right: 'Bottom row first, each row from left to right', wrong: ['Top row first, each row from left to right', 'Bottom row first, each row from right to left'] },
      note: 'Then both cells are always ready. Each row starts on the diagonal with 1, because a single letter is a palindrome. Here the rows 4, 3 and 2 are done, and row 1 comes next.', panels: [table('three rows are done', i => i >= 2, { '2,2': 'pre', '2,3': 'pre', '2,4': 'pre', '3,3': 'pre', '3,4': 'pre', '4,4': 'pre', '1,1': 'on' })] },
    { ask: { q: 'The next equal pair is "bb", at i = 1 and j = 2. Nothing stands between them. Which value does the inside have?', right: '0, an empty range has no letters', wrong: ['1, a range has at least one letter', '2, the two b are counted there'], show: [row('the range "bb"', 1, 2)] },
      note: 'The inside is the cell in row 2, column 1. Its start lies behind its end, so the range is empty. The table was filled with 0 at the beginning, so 0 is there already. The cell gets 0 + 2 = 2, with no special rule.', panels: [table('"bb" reads the 0 below the diagonal', (i, j) => i >= 2 || (i === 1 && j < 3), { '1,2': 'on', '2,1': 'sel' })] },
    { note: 'The full table. The cell at the top right has equal ends. It reads the 2 of "bbc" and adds 2: the answer is 4. Harder tasks use the same table. In Burst Balloons (312), a cell must also try every place inside its range. That costs O(n³), not O(n²).', panels: [table('all ranges', () => true, { '0,4': 'hit', '1,3': 'sel' })] },
  ],
  parts: [
    { name: 'A table of zeroes', lines: [2, 3], what: 'One row for each start i and one column for each end j.', why: 'The cells below the diagonal are empty ranges. For them 0 is the right answer.' },
    { name: 'Start a row', lines: [4, 5], what: 'Go from the last start up to the first. A range of one letter gets 1.', why: 'A row reads the row below it, so the larger i must come first.' },
    { name: 'Equal ends', lines: [6, 7], what: 'Move the end j to the right. If the two letters are equal, add 2 to the inside.', why: 'Both letters can stand around any palindrome of the inside.' },
    { name: 'Different ends', lines: [8, 8], what: 'Take the larger of the range without the first and the range without the last letter.', why: 'No palindrome uses both ends, so its letters all lie in one of these two ranges.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the cell in row 0 and the last column.', why: 'It stands for the whole string, and it is the last cell to be filled.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'In which order do we fill the rows?', wrong: ['for (let i = 0; i < n; i++) {', 'for (let i = n - 1; i > 0; i--) {'], why: ['Row 0 then reads row 1 before row 1 is filled. It finds zeroes, so "aba" gives 2.', 'Row 0 is never filled. The answer stands in row 0, so the result is always 0.'] },
      { line: 7, q: 'The two end letters are equal. What goes into the cell?', wrong: ['if (s[i] === s[j]) dp[i][j] = dp[i][j - 1] + 2;', 'if (s[i] === s[j]) dp[i][j] = dp[i + 1][j - 1] + 1;'], why: ['The cell on the left still contains the first letter, so that letter is counted twice. "aa" gives 3.', 'Two letters are added, one at each end. With 1, "aa" gives only 1.'] },
      { line: 8, q: 'And when they differ?', wrong: ['else dp[i][j] = dp[i + 1][j];', 'else dp[i][j] = dp[i + 1][j - 1];'], why: ['This always drops the first letter. For "aab" the pair at the front is lost.', 'This drops both ends at once. But one of them may be part of the best palindrome, as in "aab".'] },
    ],
  },
  say: [
    'I look at the two ends of a range. If the letters are equal, both stay, and I add 2 to the best of the inside.',
    'If they differ, no palindrome can use both. So I take the better of two ranges: without the first or without the last letter.',
    'Plain recursion solves the same ranges again and again. A range is only a start and an end, so I store the answers in an n by n table.',
    'A cell needs the row below and the cell on its left. So I fill the rows from the bottom up, each from left to right.',
    'That is O(n²) time and space. One row is enough if I need less memory.',
  ],
});

// ---------- 863 ----------
// Example 1. Values are 1 to 8, so a class map can use the values. PAR: value -> value of its parent.
const T8 = buildTree([1, 2, 3, 4, 5, null, 6, null, null, 7, 8]), PAR = { 2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 5, 8: 5 };
const tree = (label, groups, lab = () => '') => TR(label, T8, i => Object.keys(groups).find(k => groups[k].includes(T8.nodes[i].v)), i => lab(T8.nodes[i].v));
const DIST = { 2: 0, 4: 1, 5: 1, 1: 1, 7: 2, 8: 2, 3: 2, 6: 3 };
const upTo = k => v => (DIST[v] <= k ? String(DIST[v]) : '');
// The same tree, picked up at node 2: one row for each distance.
const hung = label => {
  const at = { 2: [0.5, 0], 4: [0.1, 1], 5: [0.45, 1], 1: [0.85, 1], 7: [0.3, 2], 8: [0.6, 2], 3: [0.85, 2], 6: [0.85, 3] }, cls = { 0: 'on', 1: 'pre', 2: 'hit', 3: '' };
  return GR(label, Object.keys(at).map(v => ({ id: v, v, x: at[v][0], y: at[v][1] / 3, c: cls[at[v][1]], lab: '' })), Object.keys(PAR).map(v => ({ a: String(PAR[v]), b: v, c: '' })));
};

DSA.lesson(863, {
  pic: d => [TR(`target = ${d.target} (marked), k = ${d.k}`, buildTree(d.lv), i => (buildTree(d.lv).nodes[i].v === d.target ? 'on' : ''))],
  hand: {
    ask: 'Which nodes are exactly 2 steps away from node 2? A step can go down or up.',
    why: '2 to 5 to 7, 2 to 5 to 8, and 2 up to 1 and down to 3. These are all ways of 2 steps that do not turn back.',
    wrong: [
      [[7, 8], 'These are only the nodes below 2. A step can also go up, and over 1 you reach 3.'],
      [[4, 5, 6], 'These nodes are 2 steps away from the root. The distance must be counted from node 2.'],
      [[4, 5, 1], 'These nodes are only 1 step away.'],
    ],
  },
  ideas: [
    {
      name: 'Walk down', cx: ['O(n)', 'O(n)'],
      say: 'Start at target and go to both children. Each step down leaves one step less. When no step is left, take the value of the node.',
      code: ['function distanceK(root, target, k) {', '  const out = [];', '  const go = (node, rest) => {', '    if (!node) return;', '    if (rest === 0) { out.push(node.val); return; }', '    go(node.left, rest - 1);', '    go(node.right, rest - 1);', '  };', '  go(target, k);', '  return out;', '}'],
      fails: { d: { lv: [1, 2, 3, 4, 5, null, 6, null, null, 7, 8], target: 2, k: 2 }, why: 'It finds 7 and 8, but not 3. The way to 3 begins with a step up to 1, and node 2 has no link to 1.' },
      learn: 'We must also step up. A node does not know its parent, so we store all parents first.',
    },
    {
      name: 'Step up as well', cx: ['O(n + 3ᵏ)', 'O(n + 3ᵏ)'],
      say: 'Walk the tree once and write down the parent of every node. Then go to three places from each node: left, right and parent.',
      code: ['function distanceK(root, target, k) {', '  const parent = new Map(), out = [];', '  const link = node => {', '    for (const c of [node.left, node.right]) if (c) { parent.set(c, node); link(c); }', '  };', '  const go = (node, rest) => {', '    if (!node) return;', '    if (rest === 0) { out.push(node.val); return; }', '    for (const near of [node.left, node.right, parent.get(node)]) go(near, rest - 1);', '  };', '  link(root);', '  go(target, k);', '  return out;', '}'],
      fails: { d: { lv: [1, 2, 3, 4, 5, null, 6, null, null, 7, 8], target: 2, k: 2 }, why: 'Now 3 is found. But the walk also goes from 2 to 4 and straight back to 2. That is a way of 2 steps, but node 2 is at distance 0. It comes in three times, once for each neighbour.' },
      learn: 'The first way to a node is the shortest one. So never enter a node twice, and go out one distance at a time.',
    },
  ],
  best: { name: 'Level by level', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { note: 'First, one walk over the whole tree. Whenever we stand at a node, we know its children, so we can store this node as their parent. The arrow under a node shows its stored parent. Only the root has none.', panels: [tree('↑ = the stored parent', {}, v => (PAR[v] ? '↑' + PAR[v] : ''))] },
    { ask: { q: 'With the parents stored, where can we go from node 5 in one step?', right: '7, 8 and 2', wrong: ['7 and 8', '4, 7, 8 and 2'] },
      note: 'Two children and one parent. Node 4 stands beside 5, but no link joins them: the way there goes over 2 and takes two steps. Every node now has up to three neighbours, and up and down no longer matter. We have a graph.', panels: [tree('the neighbours of 5', { on: [5], sel: [7, 8, 2] })] },
    { ask: { q: 'Now start at target 2, at distance 0. Which nodes form the next level?', right: '4, 5 and 1', wrong: ['4 and 5', 'Only 1'] },
      note: 'All neighbours of 2 are at distance 1. The numbers under the nodes are the distances. We keep these three nodes as the current level. All nodes that have a number are in the set seen.', panels: [tree('level 1 = 4, 5, 1', { on: [2], sel: [4, 5, 1] }, upTo(1))] },
    { ask: { q: 'For the next level, 1 looks at its neighbours 2 and 3. Why must it leave out 2?', right: 'We know a shorter way to 2', wrong: ['2 is the target, and that is never an answer', '2 is not a neighbour of 1, only its child'] },
      note: '2 is in seen, with distance 0, so only 3 is new. For the same reason 4 adds nothing, and 5 adds only 7 and 8. Two rounds are done and k is 2. So the current level is the answer: 7, 8 and 3.', panels: [tree('level 2 = 7, 8, 3', { on: [2], pre: [4, 5, 1], hit: [7, 8, 3] }, upTo(2))] },
    { ask: { q: 'What does the level hold after round 4, so for k = 4?', right: 'Nothing at all', wrong: ['Only node 6', 'Again 7, 8 and 3'] },
      note: 'Here is the same tree, picked up at node 2, so that everything else hangs below it. Each row is one level. Row 3 holds only 6, and there is no row 4, so the list is empty. Between two nodes there is only one way that never turns back. So the row of a node is its distance.', panels: [hung('one row for each distance from 2')] },
  ],
  parts: [
    { name: 'Store the parents', lines: [2, 6], what: 'Walk over all nodes with a stack. For each child, store the node as its parent.', why: 'This is the only moment when we stand at the parent and see the child.' },
    { name: 'The first level', lines: [8, 9], what: 'The level holds only target, and target is marked as seen.', why: 'It is at distance 0. Without the mark, its neighbours would step back to it.' },
    { name: 'k rounds', lines: [10, 11], what: 'Repeat k times, each time with an empty list for the next level.', why: 'One round goes exactly one step further away. For k = 0 no round runs.' },
    { name: 'Look around', lines: [12, 14], what: 'For each node, check both children and the parent. Take those that exist and are new.', why: 'We mark a node when we find it, so it can be in only one level.' },
    { name: 'Move on', lines: [15, 15], what: 'The new list becomes the current level.', why: 'Older levels are not needed again. Their nodes are in seen.' },
    { name: 'Answer', lines: [17, 17], what: 'Return the values of the current level.', why: 'After k rounds it holds all nodes at distance k, or none.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'What is in seen at the start?', wrong: ['const seen = new Set();', 'const seen = new Set([root]);'], why: ['The neighbours of target then step back to it. For k = 2 the answer also holds target itself.', 'Unless target is the root, the walk can never enter the root. The root and the other side of the tree are lost. And target has no mark.'] },
      { line: 13, q: 'Where can we go from a node?', wrong: ['for (const near of [node.left, node.right])', 'for (const near of [node.left, node.right, node.parent])'], why: ['This only goes down. All nodes above target and beside it are missed.', 'The nodes have no field called parent, so this is always undefined. The parents are in our map.'] },
      { line: 14, q: 'When does a neighbour go into the next level?', wrong: ['if (near) next.push(near);', 'if (near && !seen.has(near)) next.push(near);'], why: ['Every child steps back to its parent. Nodes that are nearer than k come in again.', 'The test is there, but no new node is ever marked. From the second round on, the walk can step back.'] },
    ],
  },
  say: [
    'The nodes at distance k can also be above the target or in another part of the tree. So I need to walk up as well.',
    'A node has no link to its parent. I walk the tree once and store every parent in a map.',
    'Now it is a graph. I start at the target and go out level by level, to the children and the parent.',
    'A set of seen nodes stops me from stepping back. After k rounds the current level is the answer.',
    'Each node is visited once in each walk, so it is O(n) time and O(n) space.',
  ],
});

// ---------- 528 ----------
const WT = [1, 4, 1, 2], ENDS = [1, 5, 6, 8], TICKETS = [0, 1, 1, 1, 1, 2, 3, 3];
const line = (label, cls, mark) => TM(label, WT.map((w, i) => ({ a: ENDS[i] - w, b: ENDS[i], c: cls(i) || '', lab: `${i}: ${ENDS[i] - w}–${ENDS[i]}` })), 0, 8, mark);
const ends = (label, cls, ptrs = []) => A(label, ENDS, { cls, ptrs });
const ptr = (n, i, c) => ({ n, i, c });

DSA.lesson(528, {
  pic: d => [A('w', d.init[0]), L('the calls, in this order', d.ops.map(([, r]) => `pickIndex(${r})`))],
  hand: {
    ask: 'The total is 8. Which indexes own the numbers 0.5, 0.9 and 0.625?',
    why: 'In parts of 1/8, index 0 owns the first, index 1 the next four, index 2 one, and index 3 the last two. 0.5 is 4/8, 0.9 is about 7.2/8, and 0.625 is 5/8.',
    wrong: [
      [[2, 3, 2], 'This cuts the range into four equal parts. The parts must be as large as the weights.'],
      [[1, 3, 1], '0.625 is exactly the border between index 1 and index 2. The rule says that the right part owns it.'],
    ],
  },
  ideas: [
    {
      name: 'Equal chances', cx: ['O(1) per pick', 'O(n)'],
      say: 'Multiply the random number by the number of weights and cut off the decimals. This is the usual way to pick a random index.',
      code: ['class WeightedPick {', '  constructor(w) {', '    this.w = w;', '  }', '  pickIndex(r) {', '    return Math.floor(r * this.w.length);', '  }', '}'],
      fails: { d: { init: [[1, 4, 1, 2]], ops: [['pickIndex', 0.5], ['pickIndex', 0.9], ['pickIndex', 0.625]] }, why: 'The code never reads the weights. Every index gets one quarter of the numbers. But index 1 has weight 4 of 8, so it must get half of them.' },
      learn: 'Each index needs a share of the random numbers that is as large as its weight.',
    },
    {
      name: 'One ticket per unit', cx: ['O(1) per pick', 'O(total)'],
      say: 'Think of a raffle. Index i gets w[i] tickets, all in one long list. Then pick one ticket, each with the same chance.',
      code: ['class WeightedPick {', '  constructor(w) {', '    this.tickets = [];', '    w.forEach((x, i) => {', '      for (let t = 0; t < x; t++) this.tickets.push(i);', '    });', '  }', '  pickIndex(r) {', '    return this.tickets[Math.floor(r * this.tickets.length)];', '  }', '}'],
      extra: 'It is right, and a pick is fast. But 10,000 weights of 100,000 make a list of a billion tickets.',
      learn: 'The tickets of one index stand side by side. So it is enough to know where each group ends.',
    },
    {
      name: 'Walk over the ends', cx: ['O(n) per pick', 'O(n)'],
      say: 'Store only the ends of the groups. They are the running sums of the weights. For a pick, walk from the left to the first end beyond the spot.',
      code: ['class WeightedPick {', '  constructor(w) {', '    let sum = 0;', '    this.ends = w.map(x => (sum += x));', '  }', '  pickIndex(r) {', '    const spot = r * this.ends[this.ends.length - 1];', '    let i = 0;', '    while (this.ends[i] <= spot) i++;', '    return i;', '  }', '}'],
      slow: { steps: n => n * n, why: 'The memory is small now. But each pick may walk over all n ends, and there can be 10,000 picks.' },
      learn: 'All weights are positive, so the ends only grow. In a sorted list we can use binary search.',
    },
  ],
  best: { name: 'Search the ends', cx: ['O(log n) per pick', 'O(n)'], steps: n => n * Math.ceil(Math.log2(n)) + n, tag: 'Best balance' },
  sizes: { of: 'weights and picks', n: [10, 1000, 10000] },
  see: () => [
    { note: 'Above are the 8 tickets for the weights 1, 4, 1 and 2. Below, each group of tickets is one piece of a line, and only its end is stored. The ends are the running sums: 1, then 1 + 4 = 5, then 6, then 8. Four numbers replace eight tickets.', panels: [A('tickets', TICKETS, { cls: i => ['on', 'hit'][TICKETS[i] % 2] }), line('one piece per index', i => ['on', 'hit'][i % 2]), ends('ends')] },
    { ask: { q: 'r is a random number from 0 up to 1, without the 1. How do we get a fair spot on this line?', right: 'r × 8, the length of the line', wrong: ['r × 4, the number of pieces', 'r × 8 + 1, so that the spot is never 0'] },
      note: 'For r = 0.5 the spot is 0.5 × 8 = 4. It falls into the piece of index 1, which goes from 1 to 5. This piece covers 4 of the 8 units, so index 1 comes up half of the time. r can also be 0. Then the spot is 0, the start of index 0.', panels: [line('spot 4 hits index 1', i => (i === 1 ? 'hit' : 'pre'), 4)] },
    { ask: { q: 'We only have the ends 1, 5, 6 and 8. Which rule finds the piece for any spot inside a piece?', right: 'The first end larger than the spot', wrong: ['The last end smaller than the spot', 'The end that is nearest to the spot'] },
      note: 'Each piece before the owner ends too early, so its end is not larger than the spot. The owner is the first piece that reaches beyond it. For spot 4, the end 1 is too early and 5 is the first larger one.', panels: [line('spot 4', i => (i === 1 ? 'hit' : i < 1 ? 'out' : ''), 4), ends('the first end larger than 4', i => (i === 1 ? 'hit' : i < 1 ? 'out' : ''))] },
    { ask: { q: 'What about a spot exactly on an end? Look at the whole spots 0 to 7. If each piece owned its right end too, how many would index 0 own?', right: '2, but its weight is 1', wrong: ['1, just like its weight', '0, because its piece is too short'] },
      note: 'Index 0 would own the spots 0 and 1. So a piece owns its start but not its end. Then the shares are 1, 4, 1 and 2, exactly the weights. Spot 5 goes to index 2, which starts there. So the end must be strictly larger than the spot.', panels: [A('who owns the whole spots 0 to 7', TICKETS, { cls: i => (i === 5 ? 'on' : ''), ptrs: [ptr('spot 5', 5, 'p1')] }), ends('5 is not strictly larger than 5, but 6 is', i => (i === 2 ? 'hit' : i < 2 ? 'out' : ''))] },
    { ask: { q: 'Now a faster way than walking. The spot is 7.2. We look at a middle end first: index 1 ends at 5. What does that tell us?', right: 'Indexes 0 and 1 are both out', wrong: ['Only index 1 is out', 'Index 2 must be the owner'], show: [ends('spot 7.2, look at index 1', i => (i === 1 ? 'on' : ''), [ptr('lo', 0, 'p1'), ptr('mid', 1, 'p3'), ptr('hi', 3, 'p2')])] },
      note: '5 is not larger than 7.2, and all ends before it are even smaller. So lo, the first index that is still open, moves to mid + 1 = 2. The variable hi is the last open index.', panels: [ends('indexes 2 and 3 are open', i => (i < 2 ? 'out' : 'sel'), [ptr('lo', 2, 'p1'), ptr('hi', 3, 'p2')])] },
    { ask: { q: 'Take the spot 4 again. The middle end is 5, and that is larger than 4. What happens to index 1?', right: 'It stays, as the best one so far', wrong: ['It goes out, together with 2 and 3', 'It is returned, because it fits'], show: [ends('spot 4, look at index 1', i => (i === 1 ? 'on' : ''), [ptr('lo', 0, 'p1'), ptr('mid', 1, 'p3'), ptr('hi', 3, 'p2')])] },
      note: 'Indexes 2 and 3 are out, because 1 comes before them. But index 0 could still be the first larger end. So hi = mid = 1, and we go on. Index 0 ends at 1, which is too early. Then lo = hi = 1, and that is the owner.', panels: [ends('indexes 0 and 1 are open', i => (i > 1 ? 'out' : 'sel'), [ptr('lo', 0, 'p1'), ptr('hi', 1, 'p2')])] },
  ],
  parts: [
    { name: 'Store the ends', lines: [2, 5], what: 'Add up the weights. After each one, store the sum so far.', why: 'The sum after w[i] is the place where the piece of index i ends. This runs only once.' },
    { name: 'Choose the spot', lines: [7, 8], what: 'Multiply r by the last end.', why: 'The last end is the length of the line. In an interview, r is not an input: write const r = Math.random(); as the first line.' },
    { name: 'All indexes open', lines: [9, 11], what: 'lo and hi are the first and the last possible owner. Look at the middle while they differ.', why: 'The spot is always smaller than the last end, so an owner exists.' },
    { name: 'Drop one half', lines: [12, 13], what: 'If the end is larger than the spot, keep mid and drop all after it. Otherwise drop mid and all before it.', why: 'A larger end may be the first one. An equal or smaller end can never be the owner.' },
    { name: 'Answer', lines: [15, 15], what: 'Return lo.', why: 'Only one index is left, and the owner was never dropped.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we store for each weight?', wrong: ['for (const x of w) { sum += x; this.ends.push(x); }', 'for (const x of w) { this.ends.push(sum); sum += x; }'], why: ['This stores the lengths of the pieces, not their ends. The list is not sorted, and its last value is not the total.', 'This stores where each piece starts. The last value is then not the total, so the line is too short.'] },
      { line: 8, q: 'Where is the spot on the line?', wrong: ['const spot = r * this.ends.length;', 'const spot = Math.round(r * this.ends[this.ends.length - 1]);'], why: ['This is the number of pieces, not the length of the line. The spots near the right end are never reached when weights are above 1.', 'Rounding can push the spot over a border. With w = [1, 3], the spot 0.5 becomes 1 and goes to index 1.'] },
      { line: 12, q: 'When can mid be the owner, and what do we keep?', wrong: ['if (this.ends[mid] >= spot) hi = mid;', 'if (this.ends[mid] > spot) hi = mid - 1;'], why: ['A spot exactly on an end now goes to the piece that ends there. It belongs to the next piece.', 'mid itself may be the first end beyond the spot. This throws it away.'] },
    ],
  },
  say: [
    'I lay the weights side by side on a line. Index i owns a piece as long as its weight, so a random spot hits it with the right chance.',
    'The running sums are the ends of the pieces. I build them once in O(n).',
    'For a pick I take Math.random() times the total. The owner is the first index whose end is strictly larger than this spot.',
    'Strictly larger, because a piece owns its start but not its end. Otherwise the shares would not match the weights.',
    'The ends are sorted, so binary search finds the owner in O(log n) per pick, with O(n) space.',
  ],
});
})();
