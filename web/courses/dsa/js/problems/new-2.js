// Problems added after the review of the whole set: 204, 516, 863, 528.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-2.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// "2, 3 and 5"
const list = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
// A long list of numbers in a note: the first ones and the last one.
const short = a => (a.length <= 7 ? list(a) : `${a.slice(0, 5).join(', ')}, … ${a[a.length - 1]}`);

// ---------- 204 ----------
DSA.problem({
  num: 204,
  full: {
    text: [
      'You get a whole number n. Count the prime numbers that are smaller than n, and return how many there are.',
      ['A prime number is a whole number larger than 1 that only 1 and the number itself divide without a rest.', '0 and 1 are not prime. The number 2 is prime, and it is the only even one.', 'n itself is never counted, also when n is prime.', 'When no prime is smaller than n, return 0.'],
      'n can be 5 million. Aim for clearly less work than a separate test with many divisions for every number.',
    ],
    input: [['n', 'number', 'the limit; only numbers below it are counted']],
    output: ['number', 'how many prime numbers are smaller than n'],
    limits: ['0 ≤ n ≤ 5 × 10⁶'],
    fits: d => Number.isInteger(d.n) && d.n >= 0 && d.n <= 5e6,
    notes: [
      'The primes below 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29. That makes 10.',
      'The largest number below 26 is 25. It is 5 × 5, so it is not prime. The primes are 2, 3, 5, 7, 11, 13, 17, 19 and 23: 9 numbers.',
      'Only 0 and 1 are smaller than 2, and neither is prime. The 2 itself does not count.',
    ],
  },
  ask: 'Count the prime numbers that are strictly smaller than n. A prime is larger than 1 and has no divisor except 1 and itself. n can be 5 million.',
  signals: ['You need the answer for all numbers up to a limit, not for one number.', 'Testing one number repeats work that the numbers before it have already done.'],
  hints: ['When you know that 2 is prime, which other numbers can you rule out at once, without a single division?', 'Each prime rules out its larger multiples. A number that no smaller prime has ruled out must be prime.', 'Keep one yes or no per number. For each prime p, cross out p × p, then go on in steps of p. Stop when p × p reaches n. Then count what is left.'],
  idea: 'One fact about numbers does the work. A number that is not prime is a product of two smaller numbers, and the smaller factor is at most its square root. So it has a prime factor p with p × p not above the number. That is why p only needs to cross out from p × p on. It is also why no p with p × p ≥ n has any work left to do.',
  steps: ['Make a list with one yes for every number below n.', 'Go through p = 2, 3, 4 and so on, while p × p is below n.', 'If p is already crossed out, skip it.', 'Otherwise p is prime: cross out p × p, p × p + p, and so on, below n.', 'Count the numbers from 2 on that are still yes.'],
  key: 'Do not test numbers one by one. Let each prime cross out its multiples, and count what is left.',
  recap: ['Mark every number as possible: one yes or no per number.', 'Take the next number without a cross: it is prime, because no smaller prime divides it.', 'Cross out its multiples from its square on: smaller multiples have a smaller prime factor and are done.', 'Stop at the square root of the limit: larger primes have nothing new to cross out.', 'Count what is left: start at 2, because 0 and 1 are not prime.'],
  cx: 'O(n log log n) time: a prime p crosses out at most n / p numbers, and together that is about n log log n. Even for 5 million numbers, that is only about 11 million crossings. O(n) space: one mark for each number.',
  traps: ['Starting to cross out at p itself. Then every prime up to the square root is crossed out and not counted.', 'Stopping the outer loop one step too early. With n = 26, p = 5 must still run, or 25 is counted as a prime.', 'Starting the count at 0. No prime crosses out 0 and 1, so both are counted, and n = 10 gives 6 and not 4.', 'Reading the task as "up to n" and making the list one place longer. Then n = 5 gives 3, because the 5 itself is counted.', 'Testing each number alone with divisions up to its square root. It is right, but for 5 million numbers it needs hundreds of millions of divisions.'],
  follow: 'To save memory, use a Uint8Array, or store only the odd numbers. If n does not fit into memory, work on one block of numbers at a time. Only the primes up to the square root of n are kept.',
  fn: 'countPrimes',
  code: [
    'function countPrimes(n) {',
    '  const prime = new Array(n).fill(true);     // true = not crossed out',
    '  for (let p = 2; p * p < n; p++) {',
    '    if (!prime[p]) continue;                 // a smaller prime did this work',
    '    for (let x = p * p; x < n; x += p) prime[x] = false;',
    '  }',
    '  let count = 0;',
    '  for (let x = 2; x < n; x++) if (prime[x]) count++;',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.n),
  presets: [{ n: 30 }, { n: 26 }, { n: 2 }],
  gen: () => ({ n: rnd(52) }),
  tests: [[{ n: 0 }, 0], [{ n: 1 }, 0], [{ n: 2 }, 0], [{ n: 3 }, 1], [{ n: 10 }, 4], [{ n: 25 }, 9], [{ n: 26 }, 9], [{ n: 50 }, 15], [{ n: 100 }, 25]],
  // Slow and independent: count all divisors of every number. A prime has exactly two.
  brute: d => { let count = 0; for (let x = 1; x < d.n; x++) { let divisors = 0; for (let y = 1; y <= x; y++) if (x % y === 0) divisors++; if (divisors === 2) count++; } return count; },
  run(d) {
    const n = d.n, F = [], s = rec(F), W = 6, prime = new Array(n).fill(true);
    const show = (cls = () => '') => {
      if (!n) return [L('the numbers below 0', [])];
      const rows = []; for (let a = 0; a < n; a += W) rows.push(Array.from({ length: W }, (_, k) => (a + k < n ? { v: a + k, c: cls(a + k) || (prime[a + k] ? '' : 'out') } : { v: '', c: 'none' })));
      return [G(`the numbers below ${n} (grey = crossed out)`, rows)];
    };
    s(2, `One place for each number below ${n}. All start as true, which means: not crossed out yet.`, show(), [['n', n]]);
    let p = 2;
    for (; p * p < n; p++) {
      if (!prime[p]) {
        s(4, `${p} is crossed out already. The prime that did it has crossed out all multiples of ${p} too. Skip ${p}.`, show(x => (x === p ? 'on' : '')), [['n', n], ['p', p]],
          { ask: { q: `${p} is already crossed out. What does the loop do with it?`, right: 'It goes on to the next number', wrong: ['It crosses out the multiples of ' + p, 'It ends the outer loop'] } });
        continue;
      }
      const cur = p, sq = p * p;
      s(3, `${p} × ${p} = ${sq} is below ${n}, so the loop goes on. ${p} is not crossed out: no smaller prime divides it, so it is prime.`, show(x => (x === cur ? 'on' : '')), [['n', n], ['p', p]]);
      const ask = p >= 5 ? { ask: { q: `${p} begins to cross out. Which number has no cross yet and gets one now?`, right: String(sq), wrong: [String(p * (p - 1)), String(p * (p - 2))] } } : {};
      prime[sq] = false;
      s(5, `Begin at ${p} × ${p} = ${sq}. ${p === 2 ? '4 is the first multiple of 2 after 2 itself.' : `Smaller multiples of ${p}, such as 2 × ${p} = ${2 * p}, were crossed out by smaller primes.`}`, show(x => (x === cur ? 'on' : x === sq ? 'bad' : '')), [['n', n], ['p', p], ['x', sq]], ask);
      const rest = [], fresh = []; for (let x = sq + p; x < n; x += p) { rest.push(x); if (prime[x]) fresh.push(x); prime[x] = false; }
      if (rest.length) s(5, `Go on in steps of ${p}: ${short(rest)}. ${fresh.length === rest.length ? 'All of them get their first cross.' : fresh.length ? `New crosses: ${short(fresh)}. The others had one.` : 'All of them had a cross before.'}`, show(x => (x === cur ? 'on' : rest.includes(x) ? 'bad' : '')), [['n', n], ['p', p], ['x', rest[rest.length - 1]]]);
    }
    s(3, `p = ${p}: ${p} × ${p} = ${p * p} is not below ${n}. The loop ends.${n > 2 ? ' Every number that is not prime has its cross now.' : ''}`, show(), [['n', n], ['p', p]],
      p >= 3 ? { ask: { q: `${p} × ${p} = ${p * p} is not below ${n}. What do we know about the numbers above 1 that have no cross?`, right: 'They are all prime', wrong: ['Those from ' + p + ' on still need a test', 'They are all odd'] } } : {});
    let count = 0; const at = x => (x < 2 ? 'out' : '');
    s(7, 'Now count the numbers without a cross. Start at 2, because 0 and 1 are not prime.', show(at), [['n', n], ['count', 0]]);
    for (let a = 0; a < n; a += W) {
      const b = Math.min(n, a + W) - 1, from = Math.max(2, a); if (b < 2) break;
      const got = []; for (let x = from; x <= b; x++) if (prime[x]) got.push(x);
      count += got.length;
      s(8, `${from === b ? `Number ${b}` : `From ${from} to ${b}`}: ${got.length ? `${list(got)} ${got.length > 1 ? 'have' : 'has'} no cross` : 'nothing is left'}. count = ${count}.`, show(x => at(x) || (prime[x] && x <= b ? 'hit' : '')), [['n', n], ['count', count]]);
    }
    s(9, `${count === 1 ? 'One number is' : `${count} numbers are`} left, so there ${count === 1 ? 'is 1 prime' : `are ${count} primes`} below ${n}.`, show(x => at(x) || (prime[x] ? 'hit' : '')), [['count', count]], { end: true });
    F.res = count; return F;
  },
});

// ---------- 516 ----------
DSA.problem({
  num: 516,
  full: {
    text: [
      'You get a string s. Find the longest palindrome that you can make by deleting letters from s, and return its length.',
      ['You may delete any letters, also none. The letters that stay keep their order. What is left is called a subsequence.', 'The letters that stay do not have to be neighbours in s.', 'A palindrome reads the same from left to right and from right to left, such as "abba" or "x".', 'Return only the length, not the palindrome itself.'],
      'A single letter is a palindrome, so the answer is always at least 1.',
    ],
    input: [['s', 'string', 'the string whose letters may be deleted']],
    output: ['number', 'the length of the longest palindrome that can stay'],
    limits: ['1 ≤ s.length ≤ 1000', 's holds only the letters a to z.'],
    fits: d => /^[a-z]{1,1000}$/.test(d.s),
    notes: [
      'Delete the c, and "abba" stays. It has 4 letters. All 5 letters together are not a palindrome.',
      'Delete the first p and the r. "eppe" stays, with 4 letters. No palindrome with 5 letters can be made.',
      'All letters are different, so no palindrome can have two of them. One letter is the best.',
    ],
  },
  ask: 'You may delete letters from a string, but not change the order of the others. How long is the longest palindrome that can be left?',
  signals: ['A palindrome, but with gaps allowed: the letters need not stand next to each other.', 'A palindrome is decided from its two ends inwards, so the smaller tasks are ranges of the string.'],
  hints: ['Look only at the first and the last letter. What can you say when they are equal? And when they are different?', 'Equal ends can both stay, and the rest of the task is the part between them. Different ends cannot both stay as the outer pair, so one of them can go.', 'Let a cell (i, j) hold the answer for the range from i to j. Equal ends: 2 plus the inside. Otherwise: the larger of the two ranges that are one letter shorter. Fill the rows from the bottom up.'],
  idea: 'Take the range from i to j. If its end letters are equal, using both is never worse: 2 plus the best of the inside. Without its outer pair, any palindrome of the range fits inside, so more is not possible. If they differ, no palindrome can use both ends. So the best one lies in the range without the first letter, or in the range without the last.',
  steps: ['Make a table of zeroes. Cell (i, j) will be the answer for the range from i to j.', 'Go through i from the last letter up to the first.', 'Set cell (i, i) to 1: one letter is a palindrome.', 'For each j to the right of i with equal end letters: take the cell of the inside and add 2.', 'With different end letters: take the larger of the cell below and the cell on the left.', 'Return the cell for the whole string, top right.'],
  key: 'Equal ends give 2 plus the inside. Different ends: drop one of them and take the better range.',
  recap: ['One cell is one range: it holds the longest palindrome between two ends.', 'A single letter: gives 1. An empty range gives 0.', 'Equal ends: keep both, so add 2 to the inside.', 'Different ends: take the better of the range without the first and without the last letter.', 'Fill from the last start to the first: then every smaller range is ready.'],
  cx: 'O(n²) time: there is one cell for each pair of ends, and a cell reads at most two others. Other range tables often try every place inside the range, and that costs O(n³). O(n²) space: the table has n rows of n cells.',
  traps: ['Filling the rows from the top down. The row below is then still empty, and equal ends add 2 to a wrong 0.', 'Mixing it up with the longest palindromic substring (5). There, different ends make the whole range useless. Here, you drop one letter and go on.', 'With different ends, always dropping the same side. The better range can be on either side, so read both cells.', 'With equal ends, adding 2 to the cell on the left. That range still holds the first letter, so it is counted twice: "aa" gives 3.'],
  follow: 'Each row reads only the row below it, so one row and one saved value are enough: O(n) space. Another way: take the longest common subsequence (1143) of the string and its reverse. Burst Balloons (312) uses the same kind of table, but each cell must try every place inside its range.',
  fn: 'longestPalindromeSubseq',
  code: [
    'function longestPalindromeSubseq(s) {',
    '  const n = s.length;                        // dp[i][j] = answer for s from i to j',
    '  const dp = Array.from({ length: n }, () => new Array(n).fill(0));',
    '  for (let i = n - 1; i >= 0; i--) {',
    '    dp[i][i] = 1;                            // one letter',
    '    for (let j = i + 1; j < n; j++) {',
    '      if (s[i] === s[j]) dp[i][j] = dp[i + 1][j - 1] + 2;',
    '      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);',
    '    }',
    '  }',
    '  return dp[0][n - 1];',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'abbca' }, { s: 'pepper' }, { s: 'abc' }],
  gen: () => ({ s: Array.from({ length: 1 + rnd(7) }, () => pick(['a', 'b', 'c'])).join('') }),
  tests: [[{ s: 'a' }, 1], [{ s: 'ab' }, 1], [{ s: 'aa' }, 2], [{ s: 'aba' }, 3], [{ s: 'aab' }, 2], [{ s: 'baa' }, 2], [{ s: 'aaaa' }, 4], [{ s: 'abcba' }, 5], [{ s: 'cabad' }, 3], [{ s: 'xaybza' }, 3]],
  // Slow and independent: try every choice of letters and keep the longest one that equals its reverse.
  brute: d => { let best = 0; for (let m = 1; m < 1 << d.s.length; m++) { const t = [...d.s].filter((_, i) => m >> i & 1).join(''); if (t.length > best && t === [...t].reverse().join('')) best = t.length; } return best; },
  run(d) {
    const str = d.s, n = str.length, F = [], s = rec(F), dp = Array.from({ length: n }, () => new Array(n).fill(0)), done = {};
    const heads = [...str].map((c, i) => `${i} ${c}`), q = (i, j) => `"${str.slice(i, j + 1)}"`;
    const show = (i, j, marks = {}) => [
      A('s', [...str], { cls: x => (i >= 0 && (x === i || x === j) ? 'on' : i >= 0 && x > i && x < j ? 'sel' : ''), ptrs: i < 0 ? [] : i === j ? [{ n: 'i', i, c: 'p1' }] : [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] }),
      G('dp: row = first letter i, column = last letter j (· = not filled yet)', dp.map((r, a) => r.map((v, b) => ({ v: a > b ? 0 : done[`${a},${b}`] ? v : '·', c: marks[`${a},${b}`] || (a > b ? 'out' : '') }))), { rh: heads, ch: heads }),
    ];
    s(3, `One cell for each range of the string. Below the diagonal the range is empty, so 0 is right there. The answer for ${q(0, n - 1)} will be the cell at the top right.`, show(-1, -1), [['n', n]]);
    for (let i = n - 1; i >= 0; i--) {
      dp[i][i] = 1; done[`${i},${i}`] = 1;
      s(5, `Row ${i}: ranges that begin at index ${i}. The shortest is the single letter "${str[i]}". It is a palindrome of length 1.`, show(i, i, { [`${i},${i}`]: 'on' }), [['i', i], [`dp[${i}][${i}]`, 1]]);
      for (let j = i + 1; j < n; j++) {
        const key = `${i},${j}`; done[key] = 1;
        if (str[i] === str[j]) {
          const inn = dp[i + 1][j - 1]; dp[i][j] = inn + 2;
          s(7, `${q(i, j)}: both ends are "${str[i]}", so both stay. ${j === i + 1 ? 'Nothing stands between them, and an empty range counts 0.' : `The inside ${q(i + 1, j - 1)} has ${inn}.`} ${inn} + 2 = ${inn + 2}.`, show(i, j, { [key]: 'on', [`${i + 1},${j - 1}`]: 'sel' }), [['i', i], ['j', j], ['inside', inn], [`dp[${i}][${j}]`, dp[i][j]]],
            { ask: { q: `Both ends of ${q(i, j)} are "${str[i]}". The best between them is ${inn}. What is the value for this range?`, right: String(inn + 2), wrong: [String(inn + 1), String(inn + 3)] } });
        } else {
          const below = dp[i + 1][j], left = dp[i][j - 1]; dp[i][j] = Math.max(below, left);
          s(8, `${q(i, j)}: "${str[i]}" and "${str[j]}" differ, so one of them goes. ${q(i + 1, j)} has ${below}, ${q(i, j - 1)} has ${left}. ${below === left ? 'Both are equal' : 'The larger one is ' + dp[i][j]}, so store ${dp[i][j]}.`, show(i, j, { [key]: 'on', [`${i + 1},${j}`]: 'sel', [`${i},${j - 1}`]: 'sel' }), [['i', i], ['j', j], ['below', below], ['left', left], [`dp[${i}][${j}]`, dp[i][j]]],
            { ask: { q: `The ends of ${q(i, j)} are different. Which cells does this cell read?`, right: 'The one below and the one on its left', wrong: ['Only the one diagonally below, for the inside', 'The one above and the one on its left'] } });
        }
      }
    }
    const res = dp[0][n - 1];
    s(11, `The top right cell stands for the whole string ${q(0, n - 1)}. The longest palindrome that can stay has ${plural(res, 'letter')}.`, show(-1, -1, { [`0,${n - 1}`]: 'hit' }), [['answer', res]], { end: true });
    F.res = res; return F;
  },
});

// ---------- 863 ----------
// Every value of a level-order list with its path of tree positions from the root (for the brute force).
const paths = lv => { const out = new Map(), go = (t, p) => { if (!t) return; out.set(t.val, p); go(t.left, p + 'L'); go(t.right, p + 'R'); }; go(DSA.tree.from(lv), ''); return out; };

DSA.problem({
  num: 863,
  full: {
    text: [
      'You get the root of a binary tree, one node of this tree called target, and a whole number k. Return the values of all nodes that are exactly k steps away from target.',
      ['One step goes over one link between a parent and its child. You may walk a link in both directions, down and up.', 'The distance between two nodes is the smallest number of steps from one to the other.', 'The answer can hold nodes below target, above it, and in other parts of the tree.', 'You may return the values in any order.', 'For k = 0 the answer holds only the value of target. If no node is k steps away, return an empty list.'],
      'All values in the tree are different. The function gets target as a node, not as a number. In the examples it is written as its value. The nodes have only val, left and right.',
    ],
    input: [
      ['root', 'TreeNode', 'The root node. Every node has val, left and right. The examples write a tree level by level, from left to right, with null for a missing child. Nothing is written below a missing child, and nulls at the end are left out.'],
      ['target', 'TreeNode', 'a node of this tree; the examples show its value'],
      ['k', 'number', 'the wanted distance from target'],
    ],
    output: ['number[]', 'the values of all nodes at distance k, in any order'],
    limits: ['1 ≤ number of nodes ≤ 500', '0 ≤ value of a node ≤ 500, all different', 'target is a node of the tree.', '0 ≤ k ≤ 1000'],
    fits: d => { const v = d.lv.filter(x => x !== null), p = paths(d.lv); return p.size === v.length && v.length >= 1 && v.length <= 500 && v.every(x => Number.isInteger(x) && x >= 0 && x <= 500) && p.has(d.target) && Number.isInteger(d.k) && d.k >= 0 && d.k <= 1000; },
    notes: [
      'Two steps down from 2 lead over 5 to 7 and 8. One step up leads to 1, and from there one step down leads to 3.',
      'The way goes from 4 up to 2 and 1, and then down to 3 and 5. That makes 4 steps. No other node is that far away.',
      'The nodes 2 and 3 are one step away from the root. The tree has no node that is 3 steps away, so the list is empty.',
    ],
  },
  ask: 'Given a binary tree, one of its nodes called target, and a number k, return the values of all nodes exactly k links away from target. A path may go down and up. Any order is fine.',
  signals: ['A distance inside a tree that may go up as well as down.', '"Exactly k steps away" where every step costs the same: search level by level.'],
  hints: ['Finding the nodes below target is easy. Which nodes at distance k do you miss if you only walk down?', 'A tree is also a graph: each node has up to three neighbours. One of them, the parent, is not stored in the node. What could you prepare first?', 'Walk over the tree once and store the parent of every node. Then start at target and go out level by level, k times. Never enter a node a second time.'],
  idea: 'With the parents stored, every node knows all its neighbours: left child, right child and parent. In a tree there is exactly one way between two nodes that never steps back. So if we never enter a node twice, the level where we meet a node is its distance from target. After k rounds the current level is the answer.',
  steps: ['Walk over the whole tree and store the parent of every node in a map.', 'Start with a level that holds only target, and mark target as seen.', 'Repeat k times: build the next level from the left child, the right child and the parent of every node in the level.', 'Leave out missing neighbours and nodes that were seen before. Mark the new ones.', 'Return the values of the last level.'],
  key: 'Store every parent first. Then the tree is a graph, and you walk k levels out from the target.',
  recap: ['Store the parents: a node has no link upwards, so walk the tree once and note them.', 'Start at the target: it is the first level, at distance 0.', 'Go one level out: take both children and the parent of every node.', 'Never step back: skip every node that was seen before.', 'After k rounds: the current level is the answer, and it may be empty.'],
  cx: 'O(n) time: one walk stores the parents, and the second walk enters each node at most once. Rounds with an empty level do nothing. O(n) space: the map of parents and the set of seen nodes.',
  traps: ['Only walking down from target. The nodes above it and in the other half of the tree are missing.', 'Not marking seen nodes. The walk goes from a child back to its parent, and nodes that are too near come into the answer.', 'Forgetting to mark target itself. In the second round its neighbours step back to it.', 'Putting new nodes into the same list that the loop walks over. The loop then reaches them in the same round, and all distances are mixed.'],
  follow: 'Without a map: a recursive function can return how far target is below the current node. If it is d steps below, search the other child for nodes at the rest of the distance. That is also O(n) time, with only O(h) space for the call stack, where h is the height. With the map, you can also drop the set: a tree has no circles, so it is enough not to go back to the node you came from.',
  fn: 'distanceK',
  code: [
    'function distanceK(root, target, k) {',
    '  const parent = new Map([[root, null]]), stack = [root];',
    '  while (stack.length) {',
    '    const node = stack.pop();',
    '    for (const child of [node.left, node.right])',
    '      if (child) { parent.set(child, node); stack.push(child); }',
    '  }',
    '  let level = [target];',
    '  const seen = new Set([target]);',
    '  for (let step = 0; step < k; step++) {',
    '    const next = [];',
    '    for (const node of level)',
    '      for (const near of [node.left, node.right, parent.get(node)])',
    '        if (near && !seen.has(near)) { seen.add(near); next.push(near); }',
    '    level = next;',
    '  }',
    '  return level.map(node => node.val);',
    '}',
  ],
  call: (f, d) => {
    const root = DSA.tree.from(d.lv), find = t => (!t || t.val === d.target ? t : find(t.left) || find(t.right));
    return f(root, find(root), d.k);
  },
  presets: [{ lv: [1, 2, 3, 4, 5, null, 6, null, null, 7, 8], target: 2, k: 2 }, { lv: [1, 2, 3, 4, null, null, 5], target: 4, k: 4 }, { lv: [1, 2, 3], target: 1, k: 3 }],
  gen: () => { const vals = Array.from({ length: 20 }, (_, i) => i).sort(() => Math.random() - 0.5), lv = randLevel(1 + rnd(9), 0, 0).map(x => (x === null ? null : vals.pop())); return { lv, target: pick(lv.filter(x => x !== null)), k: rnd(5) }; },
  tests: [
    [{ lv: [7], target: 7, k: 0 }, [7]], [{ lv: [7], target: 7, k: 2 }, []], [{ lv: [1, 2, 3], target: 2, k: 2 }, [3]], [{ lv: [1, 2, 3], target: 2, k: 1 }, [1]],
    [{ lv: [1, 2, 3], target: 1, k: 2 }, []], [{ lv: [4, 2, 6, 1, 3, 5, 7], target: 2, k: 3 }, [5, 7]], [{ lv: [0, 1, null, 2, null, 3], target: 2, k: 1 }, [1, 3]],
  ],
  same: DSA.same.unordered,
  // Independent: the paths from the root. Two paths part after their common beginning; the rest of both is the distance.
  brute: d => { const all = paths(d.lv), t = all.get(d.target), out = []; for (const [v, p] of all) { let c = 0; while (c < p.length && c < t.length && p[c] === t[c]) c++; if (p.length - c + t.length - c === d.k) out.push(v); } return out; },
  run(d) {
    const tr = buildTree(d.lv), N = tr.nodes, F = [], s = rec(F), par = { [tr.root]: -1 }, V = i => N[i].v, T = N.findIndex(x => x.v === d.target), vals = a => list(a.map(V)); let asks = 0;
    const up = (cur, kids, stack) => [TR('tree (↑ = the stored parent)', tr, i => (i === cur ? 'on' : kids.includes(i) ? 'sel' : i in par ? 'pre' : ''), i => (par[i] >= 0 ? '↑' + V(par[i]) : '')), L('stack', stack.map(V), 'stack')];
    let stack = [tr.root];
    s(2, `First store the parent of every node. The root ${V(tr.root)} has none, so it gets null.`, up(-1, [], stack), [['target', d.target], ['k', d.k]]);
    while (stack.length) {
      const i = stack.pop(), kids = [N[i].l, N[i].r].filter(x => x >= 0);
      kids.forEach(c => { par[c] = i; stack.push(c); });
      s(kids.length ? 6 : 4, kids.length ? `Take ${V(i)} from the stack. Store it as the parent of ${vals(kids)}, and put ${kids.length > 1 ? 'both' : 'this child'} on the stack.` : `Take ${V(i)} from the stack. It has no children, so there is nothing to store.`, up(i, kids, stack), [['node', V(i)], ['stack', stack.length]]);
    }
    const dist = { [T]: 0 }; let level = [T];
    const show = (cur, next) => [TR('tree (the number below a node = its distance from target)', tr, i => (i === cur ? 'on' : next.includes(i) ? 'hit' : level.includes(i) ? 'sel' : i in dist ? 'pre' : ''), i => (i in dist ? String(dist[i]) : '')), L('level', level.map(V)), L('next', next.map(V))];
    s(9, `Every node now knows the way up. Start at target ${V(T)}: it is the only node at distance 0, and it is marked as seen.`, show(-1, []), [['level', `[${V(T)}]`], ['k', d.k]]);
    for (let step = 0; step < d.k; step++) {
      const next = [];
      for (const i of level) {
        const all = [N[i].l, N[i].r, par[i]].filter(x => x >= 0), fresh = all.filter(x => !(x in dist)), old = all.filter(x => x in dist);
        const say = a => (a.length ? 'Only ' + vals(a) : 'None of them'), wrong = [`All of them: ${vals(all)}`, say(old), 'None of them'].filter((x, k, a) => x !== say(fresh) && a.indexOf(x) === k).slice(0, 2);
        const ask = step > 0 && all.length > 1 && asks < 4 ? { ask: { q: `${V(i)} is joined to ${vals(all)}. Which of them go into the next level?`, right: say(fresh), wrong } } : {};
        if (ask.ask) asks++;
        fresh.forEach(x => { dist[x] = step + 1; next.push(x); });
        s(14, `${all.length ? `${V(i)} is joined to ${vals(all)}.` : `${V(i)} has no neighbours at all.`} ${fresh.length ? `New at distance ${step + 1}: ${vals(fresh)}.` : 'Nothing here is new.'}${old.length ? ` ${vals(old)} ${old.length > 1 ? 'were' : 'was'} seen before, so we do not step back.` : ''}`, show(i, next), [['step', step], ['node', V(i)], ['next', `[${next.map(V).join(', ')}]`]], ask);
      }
      const from = level.length; level = next;
      s(15, level.length ? `Round ${step + 1} is done. The level now holds all nodes at distance ${step + 1}: ${vals(level)}.` : from ? `Round ${step + 1} is done, and it found nothing new. No node is ${plural(step + 1, 'step')} away.` : `Round ${step + 1}: the level was empty already, so it stays empty.`, show(-1, []), [['step', step], ['k', d.k], ['level', `[${level.map(V).join(', ')}]`]]);
    }
    const res = level.map(V);
    s(17, `${d.k === 0 ? 'k is 0, so no round was needed' : `${plural(d.k, 'round')} done`}. ${res.length ? `The answer is ${list(res)}: ${res.length > 1 ? 'these nodes are' : 'this node is'} at distance ${d.k} from ${d.target}.` : `The level is empty, so no node is ${d.k} steps away from ${d.target}. Return an empty list.`}`, [TR('tree (green = the answer)', tr, i => (level.includes(i) ? 'hit' : i === T ? 'on' : i in dist ? 'pre' : ''), i => (i in dist ? String(dist[i]) : '')), L('answer', res)], [['answer', `[${res.join(', ')}]`]], { end: true });
    F.res = res; return F;
  },
});

// ---------- 528 ----------
const fmt = v => String(+v.toFixed(4));

DSA.problem({
  num: 528,
  full: {
    text: [
      'Write a class Solution (the name that LeetCode uses). It gets an array w of whole numbers, the weights. Each call of pickIndex returns one index of w by chance. Index i must come up with the chance w[i] / total, where total is the sum of all weights. With w = [1, 3], index 1 comes up in 3 of 4 calls on average.',
      'In an interview that is the whole task. pickIndex has no input there, and you call Math.random() yourself. To practise that, stop here and look for your own way first.',
      'A test needs a fixed result. So on this page pickIndex gets the random number r as its input, with 0 ≤ r < 1, and a rule says which index belongs to r:',
      ['Cut the range from 0 to 1 into one part for each index, in the order of the array. The part of index i is w[i] / total long.', 'Return the index whose part holds r.', 'If r is exactly on the border between two parts, the right one owns it. So a part holds its left border but not its right one.'],
      'There can be many weights and many calls, so one call should be faster than a walk over all weights.',
    ],
    methods: [['Solution(w)', 'creates the object for the weights w'], ['pickIndex(r)', 'returns the index that owns the random number r; in an interview it has no input, and its first line is const r = Math.random()']],
    limits: ['1 ≤ w.length ≤ 10⁴', '1 ≤ w[i] ≤ 10⁵', '0 ≤ r < 1', 'At most 10⁴ calls of pickIndex are made.'],
    fits: d => { const w = d.init[0]; return d.init.length === 1 && w.length >= 1 && w.length <= 1e4 && w.every(x => Number.isInteger(x) && x >= 1 && x <= 1e5) && d.ops.length <= 1e4 && d.ops.every(([m, r]) => m === 'pickIndex' && r >= 0 && r < 1); },
    notes: [
      'The total is 8. The parts are 0 to 0.125, then to 0.625, to 0.75 and to 1. So 0.5 belongs to index 1, and 0.9 to index 3. The number 0.625 is a border, and the part on its right belongs to index 2.',
      'The total is 4. Index 0 owns the numbers from 0 up to 0.25, and index 1 owns the rest. So 0 and 0.2 give 0, while 0.25 and 0.7 give 1. With Math.random() index 1 comes up three times as often.',
      'There is only one weight, so index 0 owns the whole range. Every r gives 0.',
    ],
  },
  ask: 'Build a class that picks an index by chance: index i with the chance w[i] / total. Here pickIndex gets the random number r (0 ≤ r < 1) as input, so that a test can expect a fixed result.',
  signals: ['A random choice where the options have different weights.', 'Many picks from the same weights: prepare once, then answer each call fast.'],
  hints: ['Suppose the weights are 1 and 3, and you may draw one of 4 tickets. How would you share the tickets between the two indexes?', 'Put the shares side by side on a line as long as the total. The running sums say where each piece ends. A random spot on the line falls into exactly one piece.', 'The spot is r times the total. The owner is the first index whose running sum is strictly larger than the spot. The sums only grow, so binary search finds it.'],
  idea: 'Lay the weights side by side on a line. Index i owns a piece of length w[i], so a random spot hits it with the chance w[i] / total. The running sums are the right ends of the pieces. The first end that is strictly larger than the spot belongs to the piece that holds the spot. The ends only grow, so binary search finds this first one.',
  steps: ['In the constructor, store the running sums of the weights in ends.', 'In pickIndex, turn r into a spot on the line: r times the last sum.', 'Search with lo at the first index and hi at the last one.', 'If the end at mid is strictly larger than the spot, keep mid: hi = mid.', 'Otherwise this piece and all before it end too early: lo = mid + 1.', 'When lo and hi meet, return lo.'],
  key: 'Each weight owns a piece of a line. Pick a spot, and binary search the first end beyond it.',
  recap: ['Running sums: they mark where the piece of each index ends.', 'Pick a spot: the random number times the total.', 'Binary search: find the first end that is strictly larger than the spot.', 'On a border: the spot belongs to the piece that starts there, so equal is not enough.'],
  cx: 'O(n) time once to build the sums, then O(log n) time per pick, because each look halves the pieces that are left. O(n) space for one sum per weight.',
  traps: ['Testing with >= where > is needed. A spot on a border then goes to the piece that ends there. With whole-number spots, index 0 gets one spot too many. With random decimals you hardly ever see this bug.', 'Taking r times the number of weights. Then every index has the same chance, and the weights do nothing.', 'Rounding the spot to a whole number. Math.round can push it over a border into the next piece.', 'Setting hi = mid − 1 when the end is larger. That throws away mid, which may be the answer.'],
  follow: 'You may cut off the decimals of the spot: all ends are whole numbers, so the owner stays the same. Many people draw a whole number from 1 to total. Then the test is >=, because a piece now owns its end but not its start. If weights change between picks, a Fenwick tree gives O(log n) for both. The alias method picks in O(1) after O(n) preparation.',
  fn: 'Solution',
  code: [
    'class Solution {',
    '  constructor(w) {',
    '    this.ends = [];                    // ends[i] = where the piece of index i ends',
    '    let sum = 0;',
    '    for (const x of w) { sum += x; this.ends.push(sum); }',
    '  }',
    '  pickIndex(r) {                       // interview: no input, const r = Math.random();',
    '    const spot = r * this.ends[this.ends.length - 1];',
    '    let lo = 0, hi = this.ends.length - 1;',
    '    while (lo < hi) {',
    '      const mid = (lo + hi) >> 1;',
    '      if (this.ends[mid] > spot) hi = mid;   // mid may be the owner: keep it',
    '      else lo = mid + 1;                     // these pieces end before the spot',
    '    }',
    '    return lo;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [[1, 4, 1, 2]], ops: [['pickIndex', 0.5], ['pickIndex', 0.9], ['pickIndex', 0.625]] },
    { init: [[1, 3]], ops: [['pickIndex', 0], ['pickIndex', 0.2], ['pickIndex', 0.25], ['pickIndex', 0.7]] },
    { init: [[5]], ops: [['pickIndex', 0], ['pickIndex', 0.99]] },
  ],
  // The total is a number whose parts are short decimals, and every spot is a whole or a half number, so borders are hit often.
  gen: () => {
    let w, sum; do { w = R(1 + rnd(6), 1, 6); sum = w.reduce((a, b) => a + b, 0); } while (![4, 5, 8, 10, 16].includes(sum));
    const ops = Array.from({ length: 1 + rnd(4) }, () => { let r; do r = rnd(2 * sum) / (2 * sum); while (!Number.isInteger(r * sum * 2)); return ['pickIndex', r]; });
    return { init: [w], ops };
  },
  tests: [
    [{ init: [[7]], ops: [['pickIndex', 0], ['pickIndex', 0.5]] }, [0, 0]],
    [{ init: [[1, 1]], ops: [['pickIndex', 0], ['pickIndex', 0.25], ['pickIndex', 0.5], ['pickIndex', 0.75]] }, [0, 0, 1, 1]],
    [{ init: [[1, 3]], ops: [['pickIndex', 0.125], ['pickIndex', 0.25], ['pickIndex', 0.9]] }, [0, 1, 1]],
    [{ init: [[2, 1, 1, 4]], ops: [['pickIndex', 0.125], ['pickIndex', 0.25], ['pickIndex', 0.375], ['pickIndex', 0.4375], ['pickIndex', 0.5], ['pickIndex', 0.99]] }, [0, 1, 2, 2, 3, 3]],
  ],
  // Independent: one ticket per unit of weight. The spot without its decimals is the number of the ticket.
  brute: d => { const tickets = d.init[0].flatMap((x, i) => Array(x).fill(i)); return d.ops.map(([, r]) => tickets[Math.floor(r * tickets.length)]); },
  run(d) {
    const w = d.init[0], n = w.length, total = w.reduce((a, b) => a + b, 0), F = [], s = rec(F), ends = [], res = [], log = [];
    const line = (cls, mark) => TM(mark === undefined ? 'the line, one piece per index' : `the line, spot = ${fmt(mark)}`, ends.map((e, i) => ({ a: e - w[i], b: e, c: cls(i), lab: `${i}: ${e - w[i]}–${e}` })), 0, total, mark);
    let sum = 0;
    s(4, `Each index will own a piece of a line, and its weight is the length. sum = 0: the line starts at 0.`, [A('w', w), A('ends', w.map(() => '·'))], [['sum', 0]]);
    w.forEach((x, i) => { const a = sum; sum += x; ends.push(sum);
      s(5, `Index ${i} has weight ${x}. Its piece goes from ${a} to ${sum}, so store the end ${sum}.${i === n - 1 ? ` The line is ${total} long.` : ''}`, [A('w', w, { cls: k => (k === i ? 'on' : '') }), A('ends', w.map((_, k) => (k <= i ? ends[k] : '·')), { cls: k => (k === i ? 'on' : '') }), line(k => (k === i ? 'on' : 'pre'))], [['x', x], ['sum', sum]]); });
    d.ops.forEach(([, r]) => {
      const spot = r * total; let lo = 0, hi = n - 1;
      const ptrs = mid => { const at = {}; [['lo', lo], ['mid', mid], ['hi', hi]].forEach(([k, i]) => { if (i !== undefined) (at[i] = at[i] || []).push(k); }); return Object.keys(at).map(i => ({ n: at[i].join(' = '), i: Number(i), c: at[i].includes('mid') ? 'p3' : at[i][0] === 'lo' ? 'p1' : 'p2' })); };
      const show = (mid, end) => [line(i => (i < lo || i > hi ? 'out' : end ? 'hit' : i === mid ? 'on' : 'sel'), spot), A('ends', ends, { cls: i => (i < lo || i > hi ? 'out' : end ? 'hit' : i === mid ? 'on' : 'sel'), ptrs: ptrs(mid) })].concat(log.length ? [L('returned', log)] : []);
      const vars = mid => [['r', fmt(r)], ['spot', fmt(spot)], ['lo', lo], ['hi', hi]].concat(mid === undefined ? [] : [['mid', mid]]);
      s(9, `pickIndex(${fmt(r)}): the spot is ${fmt(r)} × ${total} = ${fmt(spot)}. Find the first end that is strictly larger. ${n === 1 ? 'There is only one piece, so lo = hi = 0.' : `It can be any index from ${lo} to ${hi}.`}`, show(), vars());
      while (lo < hi) {
        const mid = (lo + hi) >> 1, e = ends[mid];
        s(11, `Spot ${fmt(spot)}, indexes ${lo} to ${hi} are open. Look at the middle: index ${mid} ends at ${e}.`, show(mid), vars(mid));
        if (e > spot) {
          const ask = { ask: { q: `Index ${mid} ends at ${e}, and the spot is ${fmt(spot)}. Which indexes can we rule out?`, right: `Only those after ${mid}`, wrong: [`Index ${mid} and those after it`, `Those before ${mid}`] } };
          hi = mid; s(12, `${e} is larger than ${fmt(spot)}. Index ${mid} may be the first such end, so keep it: hi = ${hi}.`, show(mid), vars(mid), ask);
        } else {
          const ask = e === spot ? { ask: { q: `Index ${mid} ends at ${e}, and the spot is exactly ${e}. Does the spot belong to this piece?`, right: 'No, the next piece starts here', wrong: ['Yes, the end is part of the piece', 'Yes, but only if its weight is larger'] } } : {};
          lo = mid + 1; s(13, `${e === spot ? `The end ${e} is not strictly larger than ${fmt(spot)}. The spot is on the border, and the next piece owns it` : `${e} is not larger than ${fmt(spot)}. This piece ends before the spot, and so do all before it`}: lo = ${lo}.`, show(mid < lo ? undefined : mid), vars(), ask);
        }
      }
      res.push(lo); log.push(`${fmt(r)} → ${lo}`);
      s(15, `lo and hi meet at ${lo}. The spot ${fmt(spot)} is in its piece from ${ends[lo] - w[lo]} up to ${ends[lo]}. Return ${lo}.`, show(undefined, true), vars());
    });
    s(15, `All calls are done. They returned ${list(res)}. ${n > 1 ? 'With random r, a longer piece comes up more often.' : 'One piece covers the whole line, so no other answer is possible.'}`, [line(() => 'hit'), A('ends', ends), L('returned', log)], [['calls', res.length]], { end: true });
    F.res = res; return F;
  },
});
})();
