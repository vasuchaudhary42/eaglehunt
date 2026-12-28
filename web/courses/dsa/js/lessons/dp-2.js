// Full lessons for js/problems/dp-2.js. See section 3d of the dsa-course skill.
(() => {
// Rows of cells that share their columns. rows: [[name, values, { column: class }], ...]; a value of null is a place that does not exist.
const table = (label, ch, rows) => G(label, rows.map(([, vals, c = {}]) => vals.map((v, i) => (v === null ? { v: '', c: 'none' } : { v, c: c[i] || '' }))), { rh: rows.map(r => r[0]), ch });
const upTo = n => Array.from({ length: n + 1 }, (_, i) => i);
const sums = (label, ...rows) => table(label, upTo(rows[0][1].length - 1), rows);   // one column for each amount or sum, from 0
// Calls of a plain recursion that asks for n - b for every b in back, down to the last place that needs no question.
const calls = (n, back, first) => { const c = []; for (let i = 0; i <= n; i++) c[i] = 1 + (i < first ? 0 : back.reduce((s, b) => s + (i >= b ? c[i - b] : 0), 0)); return c[n]; };

// ---------- 322 ----------
DSA.lesson(322, {
  call: (f, d) => f(d.c, d.amt),
  hand: {
    ask: 'Each of these coins can be used as often as you like. What is the smallest number of coins that pays 6?',
    why: '3 + 3 = 6 uses 2 coins. One coin is not enough, because no coin has the value 6.',
    wrong: [
      [3, 'This is 4 + 1 + 1. It begins with the biggest coin, but two coins of 3 are fewer.'],
      [-1, 'This uses each coin at most once. Then 6 is really impossible. But the supply has no end, so 3 + 3 is allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Biggest coin first', cx: ['O(k log k)', 'O(k)'],
      say: 'Sort the k coins from big to small. Take the biggest one as often as it fits, then the next one, until the amount is paid.',
      code: ['function coinChange(coins, amount) {', '  let count = 0;', '  for (const c of [...coins].sort((a, b) => b - a)) {', '    count += Math.floor(amount / c);', '    amount %= c;', '  }', '  return amount === 0 ? count : -1;', '}'],
      fails: { d: { c: [1, 3, 4], amt: 6 }, why: 'The 4 pays the most at once. But it leaves 2, and only two coins of 1 can pay that. A 3 leaves 3, and one more 3 finishes. The code never goes back to try it.' },
      learn: 'One coin alone does not tell us if it is a good choice. We must try every coin and look at what it leaves.',
    },
    {
      name: 'Try every coin', cx: ['O(k^amount)', 'O(amount)'],
      say: 'To pay s, try each coin as the last one. Ask the same function for the rest, add 1, and keep the smallest result.',
      code: ['function coinChange(coins, amount) {', '  const pay = s => {', '    if (s === 0) return 0;', '    let best = Infinity;', '    for (const c of coins) if (c <= s) best = Math.min(best, pay(s - c) + 1);', '    return best;', '  };', '  const r = pay(amount);', '  return r === Infinity ? -1 : r;', '}'],
      slow: { steps: n => calls(n, [1, 3, 4], 1), why: 'These are the calls for the coins 1, 3 and 4. The same amounts come back all the time: 6 asks for 2, and 5 asks for 2 again. The task allows an amount of 10 000. There this code would never finish.' },
      learn: 'There are only a few different questions: one for each amount from 0 up. Answer each one once and write it down.',
    },
  ],
  best: { name: 'One place per amount', cx: ['O(amount × k)', 'O(amount)'], steps: n => 3 * n }, sizes: { of: 'amount to pay', n: [6, 20, 40] },
  see: () => [
    { note: 'We make a row called dp. In words: dp[s] is the smallest number of coins that pays exactly s. One place is known without any work: to pay 0 we need 0 coins. The answer will stand in dp[6].', panels: [sums('coins 1, 3, 4: one place for each amount', ['dp[s]', [0, '?', '?', '?', '?', '?', '?'], { 0: 'hit', 6: 'on' }])] },
    { ask: { q: 'Think of the last coin in a best payment of 6. We do not know if it is 1, 3 or 4. Which places of dp do we need to find out?', right: 'dp[5], dp[3] and dp[2]', wrong: ['dp[1], dp[3] and dp[4]', 'Only dp[2], after the biggest coin'] },
      note: 'Before a last coin c, the amount 6 − c was paid. If that part could use fewer coins, the whole payment could too. So we need the best count for the rest: dp[6 − c] + 1. The smallest of the three is 2. Every payment has some last coin, so no case is missing.', panels: [table('which last coin is best for 6?', ['c = 1', 'c = 3', 'c = 4'], [['rest 6 − c', [5, 3, 2], { 1: 'sel' }], ['dp[rest]', [2, 1, 2], { 1: 'sel' }], ['plus 1', [3, 2, 3], { 1: 'hit' }]])] },
    { ask: { q: 'Say we fill the row from right to left, so dp[6] comes first. What goes wrong?', right: 'It reads places without a result', wrong: ['Nothing, the order does not matter', 'A coin could be used more than once'] },
      note: 'Every coin is at least 1, so s − c is always further left. We go from 1 up to the amount, and those places are finished. Here s is 4. The coins 1, 3 and 4 read dp[3], dp[1] and dp[0]. The smallest is dp[0] + 1 = 1.', panels: [sums('dp[4] reads only finished places', ['dp[s]', [0, 1, 2, 1, 1, '?', '?'], { 0: 'r2', 1: 'r2', 3: 'r2', 4: 'hit' }])] },
    { ask: { q: 'New coins: 2 and 5. The amount 1 cannot be paid. What should stand in dp[1], so that dp[3] = dp[1] + 1 is not fooled?', right: 'Infinity', wrong: ['−1, as the task says', '0, because no coin was used'], show: [sums('coins 2 and 5: what is "not possible"?', ['dp[s]', [0, '?', 1, '?'], { 1: 'on', 3: 'r2' }])] },
      note: 'With −1, dp[3] would be −1 + 1 = 0: three units for no coins. With 0 it would be 1 coin. Infinity + 1 is still Infinity, so an impossible rest never wins. We change it into −1 only when we return.', panels: [sums('coins 2 and 5', ['with −1', [0, '−1', 1, 0], { 1: 'bad', 3: 'bad' }], ['with ∞', [0, '∞', 1, '∞'], { 1: 'hit', 3: 'hit' }])] },
  ],
  parts: [
    { name: 'The start', lines: [2, 2], what: 'Make places 0 to amount. All hold Infinity, only dp[0] is 0.', why: 'Nothing is paid yet, except the amount 0, which needs no coin.' },
    { name: 'The order', lines: [3, 4], what: 'Go through the amounts from small to large. For each one, try every coin.', why: 'The rest s − c is smaller than s, so its place is already final.' },
    { name: 'The last coin', lines: [5, 5], what: 'If c fits, compare dp[s − c] + 1 with the best count so far.', why: 'The 1 is the last coin itself. Only a smaller count may replace the old one.' },
    { name: 'The answer', lines: [6, 6], what: 'Return dp[amount], or −1 if it is still Infinity.', why: 'Infinity is our own sign for "not possible". The task asks for −1.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What stands in the row before any coin is tried?', wrong: ['const dp = new Array(amount + 1).fill(0); dp[0] = 0;', 'const dp = new Array(amount + 1).fill(-1); dp[0] = 0;'], why: ['No count is smaller than 0. So no place ever changes, and every amount seems to cost 0 coins.', 'No count is smaller than −1. So no place ever changes, and every amount seems impossible.'] },
      { line: 3, q: 'In which order do we fill the amounts?', wrong: ['for (let s = amount; s >= 1; s--)'], why: ['The largest amount is now worked out first, while the smaller places it reads still hold Infinity.'] },
      { line: 5, q: 'What does the coin c do for the amount s?', wrong: ['if (c <= s) dp[s] = dp[s - c] + 1;', 'if (c <= s && dp[s - c] < dp[s]) dp[s] = dp[s - c];'], why: ['The last coin in the list always wins, even when an earlier coin gave a smaller count.', 'The last coin is not counted. The 0 of dp[0] is copied on, so every payment costs 0.'] },
    ],
  },
  say: [
    'Taking the biggest coin first is not safe. With 1, 3, 4 and amount 6 it needs three coins, but 3 + 3 needs two.',
    'dp[s] is the smallest number of coins for the amount s. The last coin can be any coin c, so I take the smallest dp[s − c] and add 1.',
    'dp[0] is 0 and all other places start at Infinity, which means "not possible". I fill from small amounts to large ones.',
    'Each amount tries each coin once. That is O(amount × coins) time and O(amount) space.',
  ],
});

// ---------- 518 ----------
DSA.lesson(518, {
  hand: {
    ask: 'In how many different ways can these coins pay 5? Each coin may repeat, and the order of the coins does not matter.',
    why: 'The ways are 5, then 2 + 2 + 1, then 2 + 1 + 1 + 1, and 1 + 1 + 1 + 1 + 1. That makes 4.',
    wrong: [
      [9, 'This counts orders. 2 + 2 + 1, 2 + 1 + 2 and 1 + 2 + 2 use the same coins, so they are one way and not three.'],
      [1, 'This uses each coin at most once, and then only the single 5 is left. But a coin may repeat.'],
    ],
  },
  ideas: [
    {
      name: 'Try every last coin', cx: ['O(amount × k)', 'O(amount)'],
      say: 'For each amount s, any of the k coins can be the last one. Before it, the rest s − c was paid. So add up the ways of all these rests.',
      code: ['function change(amount, coins) {', '  const dp = new Array(amount + 1).fill(0);', '  dp[0] = 1;', '  for (let s = 1; s <= amount; s++)', '    for (const c of coins)', '      if (c <= s) dp[s] += dp[s - c];', '  return dp[amount];', '}'],
      fails: { d: { amount: 3, coins: [1, 2] }, why: 'There are only two ways: 1 + 1 + 1 and 1 + 2. But the last coin can be the 2 or the 1. So the code counts 1 + 2 and also 2 + 1, although both use the same coins.' },
      learn: 'Let the coins come in one fixed order. Then the same mix cannot be built a second time.',
    },
    {
      name: 'One row per coin', cx: ['O(amount × k)', 'O(amount × k)'],
      say: 'Allow one more coin type in each row. A place gets the ways without this coin, plus the ways that use it at least once.',
      code: ['function change(amount, coins) {', '  const n = coins.length;', '  const ways = Array.from({ length: n + 1 }, () => new Array(amount + 1).fill(0));', '  ways[0][0] = 1;', '  for (let i = 1; i <= n; i++) {', '    const c = coins[i - 1];', '    for (let s = 0; s <= amount; s++) {', '      ways[i][s] = ways[i - 1][s];', '      if (s >= c) ways[i][s] += ways[i][s - c];', '    }', '  }', '  return ways[n][amount];', '}'],
      extra: 'It is right and fast. But it stores a full row for every coin, and a row reads only itself and the row directly above it.',
      learn: 'A new row is the old row plus something. So we can keep one row and add to it.',
    },
  ],
  best: { name: 'One row, coins outside', cx: ['O(amount × k)', 'O(amount)'] },
  see: () => [
    { ask: { q: 'dp[s] is the number of ways to pay s with the coin types seen so far. No coin type is seen yet. What is dp[0]?', right: '1: take no coin', wrong: ['0: there is no coin to pay with', 'Infinity: not possible yet'], show: [sums('before the first coin', ['dp[s]', ['?', 0, 0, 0, 0, 0], { 0: 'on' }])] },
      note: 'To pay 0, we take no coin. That is one way. All other amounts have no way yet. Every later way starts from this 1. For example, the way "one coin of 5" is dp[5 − 5] = 1.', panels: [sums('the start', ['dp[s]', [1, 0, 0, 0, 0, 0], { 0: 'hit' }])] },
    { note: 'The first coin type is 1. Each amount now has exactly one way: only 1s. We finish the whole row for this coin before we look at the next one.', panels: [sums('only the coin 1 is allowed', ['dp[s]', [1, 1, 1, 1, 1, 1], { 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit', 5: 'hit' }])] },
    { ask: { q: 'Now the 2 is allowed too. dp[4] still holds its old 1. Which ways to pay 4 does this number cover?', right: 'Those without a 2', wrong: ['All of them', 'Those with exactly one 2'] },
      note: 'So only the ways with at least one 2 are missing. Take one 2 out of such a way, and a way to pay 2 is left. dp[2] says there are 2 of these. So dp[4] = 1 + 2 = 3.', panels: [sums('coin 2: old ways plus new ways', ['before', [1, 1, 1, 1, 1, 1], { 4: 'sel' }], ['now', [1, 1, 2, 2, 3, ''], { 2: 'r2', 4: 'hit' }])] },
    { ask: { q: 'We walked up, so dp[2] changed before dp[4] read it. Say we walk down: dp[4] reads dp[2] first. Which way to pay 4 is then lost?', right: '2 + 2', wrong: ['2 + 1 + 1', '1 + 1 + 1 + 1'] },
      note: 'Walking up, dp[2] is already 2: the ways 1 + 1 and 2. One more 2 makes 1 + 1 + 2 and 2 + 2. Walking down, dp[4] reads the old 1. It knows only 1 + 1, so the 2 is used at most once. Here a coin may repeat, so we walk up.', panels: [sums('the coin 2 in both directions', ['up', [1, 1, 2, 2, 3, 3], { 2: 'r2', 4: 'hit' }], ['down', [1, 1, 2, 2, 2, 2], { 4: 'bad' }])] },
    { note: 'The last coin type is 5. It fits only into 5: dp[5] = 3 + dp[0] = 3 + 1 = 4. The last coins are used up, so 4 is the answer.', panels: [sums('all three coins are allowed', ['dp[s]', [1, 1, 2, 2, 3, 4], { 0: 'r2', 5: 'hit' }])] },
    { ask: { q: 'The first idea counted 1 + 2 and also 2 + 1. It had the coins in the inner loop. Why can our code not build 2 + 1?', right: 'No 1 is added after the 2 has begun', wrong: ['dp[3] changes only once', 'It compares the mixes and removes equal ones'] },
      note: 'With the coins inside, both get a turn at every amount, so a 1 can come after a 2. With the coins outside, the 1 is finished before the 2 begins. So only 1 + 2 is built.', panels: [G('the ways to pay 3 with the coins 1 and 2', [[{ v: '1+1+1', c: 'hit' }, { v: '1+2', c: 'hit' }, { v: '2+1', c: 'bad' }], [{ v: '1+1+1', c: 'hit' }, { v: '1+2', c: 'hit' }, { v: '', c: 'none' }]], { rh: ['coins inside', 'coins outside'], ch: ['', '', ''] })] },
  ],
  parts: [
    { name: 'The start', lines: [2, 3], what: 'A row of zeros, with dp[0] = 1.', why: 'Taking no coin is the one way to pay 0. All other ways grow from it.' },
    { name: 'One coin at a time', lines: [4, 4], what: 'The outer loop takes the coin types one after the other.', why: 'This fixes the order of the coins, so each mix is built in only one way.' },
    { name: 'Add the new ways', lines: [5, 5], what: 'Walk up from c and add dp[s − c] to dp[s].', why: 'The old value holds the ways without c. The added value holds the ways with at least one c.' },
    { name: 'The answer', lines: [7, 7], what: 'Return dp[amount].', why: 'After the last coin, no type is missing from the count.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What do we write into the row before the first coin?', wrong: ['dp[0] = 0;', 'dp[coins[0]] = 1;'], why: ['Every way grows out of dp[0]. If it is 0, we only ever add zeros.', 'Now every way must contain the first coin. The ways without it, like a single 5, are lost.'] },
      { line: 5, q: 'How does the coin c change the row?', wrong: ['for (let s = amount; s >= c; s--) dp[s] += dp[s - c];', 'for (let s = c; s <= amount; s++) dp[s] = dp[s - c];', 'for (let s = c; s <= amount; s++) dp[s] += dp[s - c] + 1;'], why: ['Walking down reads places that do not know this coin yet. So each coin is used at most once.', 'This throws away the old value, which held all the ways without c.', 'The + 1 belongs to counting coins. A way does not become two ways when a coin is added to it.'] },
    ],
  },
  say: [
    'dp[s] is the number of ways to pay s with the coin types I have seen so far. dp[0] is 1, because I can take no coin.',
    'For a new coin c, the old dp[s] holds the ways without it. I add dp[s − c], the ways that use it at least once.',
    'The coin loop is outside, so the coins have a fixed order, and 1 + 2 is not counted again as 2 + 1.',
    'I walk up, so a coin can repeat. The time is O(amount × coins), with one row of O(amount) space.',
  ],
});

// ---------- 416 ----------
const yn = s => s.split('').map(c => (c === 'T' ? 'yes' : 'no'));
const reach = (label, ...rows) => sums(label, ...rows.map(([n, s, c]) => [n, yn(s), c]));

DSA.lesson(416, {
  hand: {
    ask: 'Can you divide these numbers into two groups with the same sum?',
    why: 'The 11 stands alone in one group. The other group is 1 + 5 + 5 = 11.',
    wrong: [[false, 'Maybe you looked for two groups with two numbers each. The groups may have different sizes: one number here, three there.']],
  },
  ideas: [
    {
      name: 'Fill the smaller group', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort from big to small. Put each number into the group that has the smaller sum at this moment.',
      code: ['function canPartition(nums) {', '  let a = 0, b = 0;', '  for (const x of [...nums].sort((p, q) => q - p)) {', '    if (a <= b) a += x;', '    else b += x;', '  }', '  return a === b;', '}'],
      fails: { d: { nums: [3, 3, 3, 4, 5] }, why: 'The 5 and the 4 go into different groups, and at the end the sums are 8 and 10. The right groups are 5 + 4 and 3 + 3 + 3. The first two steps were already wrong.' },
      learn: 'Look at one group only. If it has half of the total, the other numbers have the other half.',
    },
    {
      name: 'Take it or skip it', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'We need numbers that add up to half of the total. For each number, try both: take it into the group, or skip it.',
      code: ['function canPartition(nums) {', '  const total = nums.reduce((a, b) => a + b, 0);', '  if (total % 2 === 1) return false;', '  const go = (i, left) => {', '    if (left === 0) return true;', '    if (i === nums.length || left < 0) return false;', '    return go(i + 1, left - nums[i]) || go(i + 1, left);', '  };', '  return go(0, total / 2);', '}'],
      slow: { steps: n => 2 ** n, why: 'When no group fits, each number doubles the choices. The task allows 200 numbers. That would never finish. But many choices arrive at the same sum, and from there the work is the same.' },
      learn: 'It does not matter which numbers made a sum. We only need to know if the sum is possible.',
    },
  ],
  best: { name: 'One yes or no per sum', cx: ['O(n × half)', 'O(half)'], steps: n => 50 * n * n }, sizes: { of: 'numbers up to 100', n: [10, 20, 30] },
  see: () => [
    { note: 'A new example: 2, 2, 3, 5. The total is 12, so half is 6. dp[s] says: can some of the numbers seen so far add up to s? Before the first number, only 0 is possible: take nothing.', panels: [A('another input', [2, 2, 3, 5]), reach('no number seen yet', ['dp[s]', 'T......', { 0: 'hit' }])] },
    { ask: { q: 'The first number is a 2. Which sums are possible after it?', right: '0 and 2', wrong: ['Only 2', '0, 2, 4 and 6'] },
      note: 'The choice for each number is: skip it or take it. Skip the 2, and 0 stays possible. Take it, and 2 is possible, because 2 − 2 = 0 was possible before. In general: dp[s] becomes yes if dp[s − x] was yes without x.', panels: [A('nums', [2, 2, 3, 5], { cls: i => (i === 0 ? 'on' : '') }), reach('after the first 2', ['dp[s]', 'T.T....', { 0: 'r2', 2: 'hit' }])] },
    { ask: { q: 'The code has only one row and changes it in place. Say it walks up, from sum 2 to sum 6, for this one number. What does it do at sum 4?', right: 'It reads the new yes at 2 and writes yes', wrong: ['It reads the old no at 2 and writes nothing', 'It writes nothing, because 4 is larger than 2'] },
      note: 'Then 6 reads the new yes at 4. So 4 and 6 look possible, but we have used one single 2 two and three times. The code would return true. In fact 2, 2, 3, 5 has no group with the sum 6.', panels: [reach('one 2, walking up', ['before', 'T......', { 0: 'r2' }], ['walk up', 'T.T.T.T', { 2: 'r2', 4: 'bad', 6: 'bad' }])] },
    { ask: { q: 'Now walk down: 6, 5, 4, 3, 2. Sum 4 looks at dp[2] again. Why is it safe this time?', right: 'dp[2] is written after sum 4', wrong: ['dp[2] stays a no for this number', 'Sum 4 is written after dp[2]'] },
      note: 'Walking down, everything on the left is still old. Sum 4 reads the old no at 2. Only at the end does 2 itself become yes. So each number is used at most once. In problem 518 a coin may repeat, and there the same row is walked up.', panels: [reach('one 2, walking down', ['before', 'T......', { 0: 'r2' }], ['walk down', 'T.T....', { 2: 'hit' }])] },
    { note: 'The second 2 is another number, so now 4 is really possible: 2 + 2. Then the 3 comes. It makes 3 from 0 and 5 from 2. A sum that was yes stays yes, because we can skip the new number.', panels: [reach('number after number', ['first 2', 'T.T....', { 2: 'pre' }], ['second 2', 'T.T.T..', { 2: 'pre', 4: 'hit' }], ['3', 'T.TTTT.', { 3: 'hit', 5: 'hit' }])] },
    { ask: { q: 'The last number is 5. Which place now decides if 6 becomes possible?', right: 'dp[1]', wrong: ['dp[5]', 'dp[0]'] },
      note: 'To make 6 with this 5, the others must make 6 − 5 = 1. dp[1] is no. So dp[6] stays no, and the answer is false.', panels: [reach('6 needs a 1 beside the 5', ['3', 'T.TTTT.', { 1: 'r2' }], ['5', 'T.TTTT.', { 6: 'bad' }])] },
  ],
  parts: [
    { name: 'Find the half', lines: [2, 4], what: 'Add up all numbers. An odd total returns false. Else take half.', why: 'Whole numbers cannot make two equal sums out of an odd total.' },
    { name: 'The start', lines: [5, 6], what: 'One yes or no for each sum from 0 to half. Only 0 is yes.', why: 'Taking nothing gives the sum 0, before any number is seen.' },
    { name: 'The order', lines: [7, 8], what: 'Take the numbers one by one. For each, walk from half down to x.', why: 'The place s − x is read before it can change, so x is not used twice.' },
    { name: 'Take x', lines: [9, 9], what: 'If s − x was possible, s is possible too.', why: 'There is no line for "skip x". An old yes just stays.' },
    { name: 'The answer', lines: [12, 12], what: 'Return dp[half].', why: 'If one group can reach half, the rest is the second group.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'Which sum is possible before we see any number?', wrong: ['dp[half] = true;', 'dp[nums[0]] = true;'], why: ['This writes the answer before the work. Then every even total gives true.', 'Now every sum must contain the first number. And the loop meets this number again, so it can be used twice.'] },
      { line: 8, q: 'How do we walk over the sums for one number x?', wrong: ['for (let s = x; s <= half; s++) {', 'for (let s = half; s > x; s--) {'], why: ['Walking up reads a yes that this same x has just written. So x is used again and again.', 'The step s = x is missing. The sum of x alone is never found.'] },
      { line: 9, q: 'When does the sum s become possible?', wrong: ['if (s === x) dp[s] = true;', 'if (dp[s - 1]) dp[s] = true;'], why: ['This finds only sums made of one number. It never puts two numbers together.', 'This number adds x, not 1. So the sum before it is s − x.'] },
    ],
  },
  say: [
    'Two equal groups means that some numbers add up to half of the total. If the total is odd, the answer is false.',
    'dp[s] says if some numbers so far can add up to s. At the start only dp[0] is true, because I can take nothing.',
    'For each number x, dp[s] becomes true if dp[s − x] is true. I walk from high to low, so x is not used twice.',
    'With n numbers that is O(n × half) time and O(half) space.',
  ],
});

// ---------- 494 ----------
const T4 = [2, 1, 3, 2];
const signs = (label, ...rows) => G(label, rows.map(r => r.split('').map(c => ({ v: c === '-' ? '−' : c, c: c === '+' ? 'sel' : 'r2' }))), { rh: rows.map((_, i) => 'way ' + (i + 1)), ch: T4 });

DSA.lesson(494, {
  hand: {
    preset: 1,
    ask: 'Put a plus or a minus in front of each number. How many choices of signs give the target?',
    why: '2 + 1 − 3 + 2 gives 2. So do 2 − 1 + 3 − 2 and −2 − 1 + 3 + 2. No other choice does.',
    wrong: [
      [2, 'This takes the last two ways as one, because both use a 2 and the 3 with a plus. But the two 2s stand at different places.'],
      [16, 'This counts every choice of signs. Only those whose result is the target count.'],
    ],
  },
  ideas: [
    {
      name: 'Try both signs', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Go through the numbers. For each one, try a plus and a minus. At the end, look if the result is the target.',
      code: ['function findTargetSumWays(nums, target) {', '  const go = (i, sum) => {', '    if (i === nums.length) return sum === target ? 1 : 0;', '    return go(i + 1, sum + nums[i]) + go(i + 1, sum - nums[i]);', '  };', '  return go(0, 0);', '}'],
      slow: { steps: n => 2 ** (n + 1) - 1, why: 'Each number doubles the calls. 20 numbers are the limit, and two million calls still run. 40 numbers would not. In a list of ones, many choices reach the same sum at the same place, and each repeats the rest of the work.' },
      learn: 'Do not follow each choice alone. Count how many choices lead to the same sum.',
    },
    {
      name: 'Count per sum', cx: ['O(n × total)', 'O(total)'],
      say: 'Keep a map: sum so far, and how many choices reach it. For each number, move every sum up by x and down by x.',
      code: ['function findTargetSumWays(nums, target) {', '  let ways = new Map([[0, 1]]);', '  for (const x of nums) {', '    const next = new Map();', '    for (const [s, w] of ways) {', '      next.set(s + x, (next.get(s + x) || 0) + w);', '      next.set(s - x, (next.get(s - x) || 0) + w);', '    }', '    ways = next;', '  }', '  return ways.get(target) || 0;', '}'],
      extra: 'It is right and fast. But the sums also go below 0, so it needs a map, and a new one for each number.',
      learn: 'If a number could only be taken or skipped, sums would never fall. Then one short row is enough.',
    },
  ],
  best: { name: 'Pick the plus numbers', cx: ['O(n × need)', 'O(need)'], steps: n => n * n }, sizes: { of: 'numbers', n: [5, 10, 20] },
  see: () => [
    { note: 'One way to reach the target 2 is 2 + 1 − 3 + 2. Split the numbers into two groups by their sign. The plus group has the sum P = 2 + 1 + 2 = 5. The minus group has the sum M = 3. The result is P − M = 2.', panels: [G('example 2: the two groups', [[{ v: '+', c: 'sel' }, { v: '+', c: 'sel' }, { v: '−', c: 'r2' }, { v: '+', c: 'sel' }]], { rh: ['sign'], ch: T4 })] },
    { ask: { q: 'Another choice of signs also gives 2. What do we know about the sum of its plus group?', right: 'It is 5 again', wrong: ['It can be any sum from 2 to 8', 'It is 2, like the target'] },
      note: 'All numbers together are always 8, so P + M = 8. The result must be 2, so P − M = 2. Add the two lines: M falls out, and 2 × P = 10. So P is always (total + target) / 2. The code calls it need.', panels: [G('two facts about every good choice', [[{ v: '8', c: 'pre' }, { v: 'total', c: '' }], [{ v: '2', c: 'pre' }, { v: 'target', c: '' }], [{ v: '10', c: 'hit' }, { v: 'both added', c: '' }]], { rh: ['P + M', 'P − M', '2 × P'], ch: ['value', 'what it is'] })] },
    { ask: { q: 'So the signs are gone. What do we have to count now?', right: 'The ways to pick numbers with the sum 5', wrong: ['The ways to pick numbers with the sum 2', 'The ways to put 2, 1, 3, 2 in a new order'] },
      note: 'Picked numbers get a plus, all the others get a minus. So each pick is exactly one choice of signs. There are three picks with the sum 5: 2 + 1 + 2, then 2 + 3, then 3 + 2.', panels: [signs('the picks with the sum 5', '++-+', '+-+-', '--++')] },
    { ask: { q: 'Take the same numbers with the target 3. Then 2 × P = 8 + 3 = 11. What does this mean?', right: 'No choice of signs gives 3', wrong: ['P is 5, rounded down', 'P is 6, rounded up'] },
      note: 'P is a sum of whole numbers, so it cannot be 5.5. An odd total + target means 0 ways. The target 10 gives P = 9, but all numbers together are only 8. So a target further from 0 than the total has 0 ways too.', panels: [table('need for three targets', ['target 2', 'target 3', 'target 10'], [['total + target', [10, 11, 18]], ['need', [5, '5.5', 9], { 0: 'hit', 1: 'bad', 2: 'bad' }]])] },
    { note: 'Now count. dp[s] is the number of ways to pick some of the numbers seen so far, so that they add up to s. At the start dp[0] is 1: pick nothing. The second row stands after 2, 1 and 3.', panels: [sums('ways for each sum from 0 to need', ['start', [1, 0, 0, 0, 0, 0], { 0: 'hit' }], ['2, 1, 3', [1, 1, 1, 2, 1, 1], { 3: 'sel', 5: 'on' }])] },
    { ask: { q: 'The last number is 2. What happens to dp[5]?', right: 'It becomes 1 + 2 = 3', wrong: ['It becomes 2, from dp[3]', 'It becomes 1 + 1 = 2, one more way'] },
      note: 'Skip this 2: the old 1 way stays. Take it: the others must make 3, and there are 2 ways for that. So 1 + 2 = 3. As in problem 416, s walks from high to low, so dp[3] does not contain this 2 yet.', panels: [sums('the last number: 2', ['2, 1, 3', [1, 1, 1, 2, 1, 1], { 3: 'r2', 5: 'sel' }], ['then 2', [1, 1, 2, 3, 2, 3], { 5: 'hit' }])] },
    { ask: { q: 'A small case: the numbers 0 and 1, target 1. So need is 1. What does the 0 do to dp[0]?', right: 'It doubles it', wrong: ['Nothing, because 0 adds nothing', 'It sets it to 0'], show: [sums('before the 0', ['dp[s]', [1, 0], { 0: 'on' }])] },
      note: 'For x = 0, the place s − x is s itself. So each count is added to itself. This is right: +0 and −0 are two different ways. Then the 1 makes dp[1] = 0 + 2 = 2, and the answer is 2.', panels: [sums('the numbers 0 and 1', ['start', [1, 0]], ['after 0', [2, 0], { 0: 'hit' }], ['after 1', [2, 2], { 1: 'hit' }])] },
  ],
  parts: [
    { name: 'Is it possible?', lines: [2, 3], what: 'Add up all numbers. Return 0 if the target is too far away, or if total + target is odd.', why: 'Then no plus group can exist, and need would not be a place in the row.' },
    { name: 'Remove the signs', lines: [4, 4], what: 'Work out need, the sum of the numbers with a plus.', why: 'It is the same for every good choice of signs.' },
    { name: 'The start', lines: [5, 6], what: 'One count for each sum from 0 to need. Only dp[0] is 1.', why: 'Picking nothing is the one way to get 0.' },
    { name: 'Skip or take', lines: [7, 9], what: 'For each x, walk down and add dp[s − x] to dp[s].', why: 'The old count is "skip x", the added one is "take x". Walking down uses each x once.' },
    { name: 'The answer', lines: [10, 10], what: 'Return dp[need].', why: 'Each pick with this sum is one choice of signs.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When is the answer 0 without any counting?', wrong: ['if (Math.abs(target) > total) return 0;', 'if (total % 2 !== 0) return 0;'], why: ['When total + target is odd, need is not a whole number, and the row cannot be made.', 'An odd total is fine when the target is odd too. Only the sum of both must be even.'] },
      { line: 4, q: 'Which sum must the plus numbers have?', wrong: ['const need = target;', 'const need = total - target;'], why: ['This forgets that the other numbers are taken away. The plus group must be larger than the target to pay for them.', 'This is two times the minus group. It must still be divided by 2.'] },
      { line: 8, q: 'How does the number x change the counts?', wrong: ['for (let s = x; s <= need; s++) dp[s] += dp[s - x];', 'for (let s = need; s >= x; s--) dp[s] = dp[s - x];', 'for (let s = need; s > x; s--) dp[s] += dp[s - x];'], why: ['Walking up reads counts that already contain x. The same number is then picked more than once.', 'This keeps only the ways that take x. The ways that skip it are lost.', 'The step s = x is missing. So no pick can ever begin, because only that step reads dp[0].'] },
    ],
  },
  say: [
    'I split the numbers into a plus group P and a minus group M. P + M is the total and P − M is the target.',
    'So P is (total + target) / 2. If that is not a whole number, or the target is too far away, there are 0 ways.',
    'Now I only count the picks with the sum P. dp[s] is the number of ways to pick from the numbers so far with the sum s, and dp[0] is 1.',
    'For each x I walk from high to low and add dp[s − x]. The time is O(n × P), and the space is O(P).',
  ],
});

// ---------- 300 ----------
const L3 = [4, 9, 12, 5, 7, 8, 2];
const row3 = (label, now, len, c) => table(label, upTo(6), [['nums', L3, now], ...(len ? [['len', len, c]] : [])]);
const ends = (label, vals, c) => table(label, ['length 1', 'length 2', 'length 3', 'length 4'].slice(0, vals.length), [['index k', vals.map((_, i) => i)], ['tails[k]', vals, c]]);
const seen3 = i => A('nums', L3, { cls: k => (k === i ? 'on' : k < i ? 'pre' : '') });

DSA.lesson(300, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Delete some values, so that the rest goes up at each step. How many values can stay at most?',
    why: 'Keep 4, 5, 7, 8. Each value is larger than the one before it. No choice with 5 values works.',
    wrong: [
      [3, 'This is 4, 9, 12, or the values 5, 7, 8 that stand side by side. The 4 at the front can come before 5, 7, 8.'],
      [7, 'This sorts the values first. But the values that stay must keep their order from the array.'],
    ],
  },
  ideas: [
    {
      name: 'Take each larger value', cx: ['O(n)', 'O(1)'],
      say: 'Walk from left to right. Take a value when it is larger than the last one we took.',
      code: ['function lengthOfLIS(nums) {', '  let last = -Infinity, count = 0;', '  for (const x of nums) {', '    if (x > last) { count++; last = x; }', '  }', '  return count;', '}'],
      fails: { d: { a: [4, 9, 12, 5, 7, 8, 2] }, why: 'It takes 4, 9 and 12. After the 12, nothing larger comes. If it had left out 9 and 12, then 5, 7 and 8 could follow the 4.' },
      learn: 'A value we take can block better ones. So do not follow one path: find the best length that ends at each value.',
    },
    {
      name: 'Best length per end', cx: ['O(n²)', 'O(n)'],
      say: 'len[i] is the length of the longest sequence whose last value is nums[i]. Alone it is 1. Look at all smaller values before it and add 1.',
      code: ['function lengthOfLIS(nums) {', '  const len = nums.map(() => 1);', '  let best = 0;', '  for (let i = 0; i < nums.length; i++) {', '    for (let j = 0; j < i; j++)', '      if (nums[j] < nums[i]) len[i] = Math.max(len[i], len[j] + 1);', '    best = Math.max(best, len[i]);', '  }', '  return best;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'Each value looks at every value before it. For 2,500 values this still runs, but interviewers ask for less. Many earlier values end a sequence of the same length, and not all of them can be useful.' },
      learn: 'When two sequences have the same length, compare their last values.',
    },
  ],
  best: { name: 'Smallest end per length', cx: ['O(n log n)', 'O(n)'], steps: n => n * Math.ceil(Math.log2(n)) }, sizes: { of: 'values', n: [10, 1000, 2500] },
  see: () => [
    { ask: { q: 'Each len belongs to a sequence that ends at this place, with this value as its last one. What is len for the 5?', right: '2', wrong: ['3', '1'], show: [row3('the longest sequence that ends here', { 3: 'on' }, [1, 2, 3, '?', '', '', ''], { 3: 'on' })] },
      note: 'The 5 must be the last value. Only a smaller value may stand before it, and that is the 4. So the sequence is 4, 5. The longer one, 4, 9, 12, cannot go on with a 5, so it does not help here.', panels: [row3('4, 5 ends here', { 0: 'sel', 3: 'on' }, [1, 2, 3, 2, '', '', ''], { 0: 'sel', 3: 'hit' })] },
    { ask: { q: 'Now there are two sequences of length 2: one is 4, 9 and one is 4, 5. Which one must we remember for later values?', right: 'Only 4, 5', wrong: ['Only 4, 9, it came first', 'Both, each can help some later value'] },
      note: 'Every value that can follow a 9 can also follow a 5. But 7 and 8 can follow only the 5. So for each length one number is enough: the smallest last value. We call it the end.', panels: [table('which next value may follow?', ['7', '8', '10'], [['4, 9', ['no', 'no', 'yes'], { 0: 'bad', 1: 'bad', 2: 'sel' }], ['4, 5', ['yes', 'yes', 'yes'], { 0: 'hit', 1: 'hit', 2: 'hit' }]])] },
    { note: 'Start again with this idea. tails[k] is the smallest end of all sequences of length k + 1 so far. The list starts empty, because no value is read yet. We read from left to right. 4, 9 and 12 each make a longer sequence, so the list grows three times.', panels: [seen3(2), ends('after 4, 9, 12', [4, 9, 12], { 0: 'hit', 1: 'hit', 2: 'hit' })] },
    { ask: { q: 'These numbers go up. Will tails always go up, for every array?', right: 'Yes: without its last value, a sequence is shorter and has a smaller end', wrong: ['Yes: the code sorts the list again after each value it writes', 'Not always: here it goes up only because 4, 9, 12 goes up in the array'] },
      note: 'Take 4, 9, 12 with the end 12. Cut off the 12, and a sequence of length 2 with a smaller end is left. The smallest end for length 2 is that one or an even smaller one. This works for every length. So tails is always sorted, and we may use binary search.', panels: [ends('each shorter length has a smaller end', [4, 9, 12], { 1: 'sel', 2: 'r2' })] },
    { ask: { q: 'Now we read the 5. Which place of tails does it change?', right: 'Index 1: the 9 becomes 5', wrong: ['Index 2: the 12 becomes 5', 'None: 5 is smaller than the 12 at the end'] },
      note: 'The choice is: which end does the 5 follow? The 4, as it is the last end below 5. That gives length 2 with the end 5, better than 9. So we search the first end that is not smaller than 5. Its index is lo = 1.', panels: [seen3(3), ends('the 5 replaces the 9', [4, 5, 12], { 0: 'sel', 1: 'hit' })] },
    { ask: { q: 'tails is now 4, 5, 12. What does this list tell us?', right: 'One end for each length, from different sequences', wrong: ['The longest increasing subsequence so far', 'The three smallest values so far'] },
      note: 'In the array the 12 stands before the 5. So 4, 5, 12 is not a subsequence. Read the list like this: length 2 is possible, and its smallest end is 5. Length 3 is possible, and its smallest end is 12. So only the size of the list is the answer.', panels: [G('each end has its own sequence', [[{ v: 4, c: 'sel' }, { v: '4', c: '' }], [{ v: 5, c: 'hit' }, { v: '4, 5', c: '' }], [{ v: 12, c: 'r2' }, { v: '4, 9, 12', c: '' }]], { rh: ['tails[0]', 'tails[1]', 'tails[2]'], ch: ['end', 'sequence'] })] },
    { ask: { q: 'The next values are 7 and 8. What happens to 4, 5, 12?', right: '7 replaces the 12, then 8 is added', wrong: ['7 and 8 are both added', '7 replaces the 5, then 8 replaces the 12'] },
      note: 'The first end not smaller than 7 is the 12. For the 8 there is no such end, so lo is one place behind the list, and the list grows to 4. Later the 2 replaces the 4, and the size stays 4.', panels: [seen3(5), ends('after 7 and 8', [4, 5, 7, 8], { 2: 'sel', 3: 'hit' })] },
    { ask: { q: 'Another array: 7, 7. After the first 7, tails is [7]. Say the second 7 searches the first end that is larger than 7. Where does it go?', right: 'Behind the first 7', wrong: ['Onto the place of the first 7', 'Nowhere, it is skipped'], show: [ends('after the first 7', [7], { 0: 'on' })] },
      note: 'No end is larger than 7, so the new 7 would go behind the old one, and the result would be 2. But equal values may not follow each other. So we search the first end that is not smaller. Then the 7 finds the old 7 and replaces it.', panels: [ends('after the second 7', [7], { 0: 'hit' })] },
  ],
  parts: [
    { name: 'The start', lines: [2, 2], what: 'An empty list: no sequence, so no end.', why: 'The size of the list is always the longest length found so far.' },
    { name: 'Find the place', lines: [3, 5], what: 'For each x, search the first index whose end is not smaller than x.', why: 'The list is sorted. All ends before this place are smaller, so x can follow the last of them.' },
    { name: 'Write the end', lines: [6, 6], what: 'Put x at index lo.', why: 'Inside the list this makes an end smaller. Behind the last place it makes the list longer.' },
    { name: 'The answer', lines: [8, 8], what: 'Return the size of the list.', why: 'Each place stands for one length that is really possible.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Between which places can lo end up?', wrong: ['let lo = 0, hi = tails.length - 1;', 'let lo = 1, hi = tails.length;'], why: ['x may belong behind the last end. Without that place, the list never gets longer than one.', 'Index 0 is left out, so no end for length 1 is stored. The list is then one place too long.'] },
      { line: 5, q: 'Which place does the search look for?', wrong: ['while (lo < hi) { const m = (lo + hi) >> 1; if (tails[m] <= x) lo = m + 1; else hi = m; }', 'while (lo < hi) { const m = (lo + hi) >> 1; if (tails[m] < x) lo = m + 1; else hi = m - 1; }'], why: ['Now an equal end is passed too. With 7, 7, 7 the list grows to 3, but equal values may not follow each other.', 'Index m can be the right place itself, and m − 1 throws it out. In 4, 9, 12 the 5 then replaces the 4, not the 9.'] },
      { line: 6, q: 'What do we do with x?', wrong: ['if (lo === tails.length) tails[lo] = x;', 'tails.push(x);'], why: ['The ends never get smaller. After 4, 9, 12 the 5 is ignored, and 7 and 8 find no place.', 'Every value makes the list longer, so the result is just the number of values.'] },
    ],
  },
  say: [
    'The direct way keeps, for each value, the longest sequence that ends there. It looks back at all values, so it is O(n²).',
    'tails[k] is the smallest last value of all increasing subsequences of length k + 1 so far. One is enough, because what can follow a larger end can follow the smaller one too.',
    'These ends are always sorted. For each x I find the first end that is not smaller by binary search and replace it, or I add x behind the list.',
    'The list is not a subsequence, because its values come from different ones. Only its size is the answer. The time is O(n log n), and the space is O(n).',
  ],
});

// ---------- 673 ----------
const N6 = [1, 3, 2, 4, 5];
const two = (label, now, len, cnt, lc, cc, nums = N6) => table(label, upTo(nums.length - 1), [['nums', nums, now], ['len', len, lc], ['cnt', cnt, cc]]);

DSA.lesson(673, {
  hand: {
    ask: 'Find the greatest length of an increasing subsequence. How many subsequences have this length?',
    why: 'The greatest length is 4. The two subsequences are 1, 3, 5, 7 and 1, 3, 4, 7.',
    wrong: [
      [1, 'You found one of them. The 5 and the 4 can stand at the same place in it, so there are two.'],
      [4, 'This is the greatest length. The task asks how many subsequences have it.'],
    ],
  },
  ideas: [
    {
      name: 'Build every one', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Start at every place and add each larger value that comes later. Count the longest ones. Start again when a longer one appears.',
      code: ['function findNumberOfLIS(nums) {', '  let best = 0, ans = 0;', '  const grow = (i, size) => {', '    if (size > best) { best = size; ans = 1; }', '    else if (size === best) ans++;', '    for (let j = i + 1; j < nums.length; j++)', '      if (nums[j] > nums[i]) grow(j, size + 1);', '  };', '  for (let i = 0; i < nums.length; i++) grow(i, 1);', '  return ans;', '}'],
      slow: { steps: n => 2 ** n, why: 'The steps are for a sorted array. There, every choice of values goes up, so each new value doubles the work. 30 values already need a billion steps. The task allows 2,000, and that would never finish.' },
      learn: 'What may come next depends only on the last value. So one answer for each last place is enough.',
    },
    {
      name: 'Count the best ends', cx: ['O(n²)', 'O(n)'],
      say: 'As in problem 300, len[i] is the longest length that ends at place i. Then count the places that have the greatest length.',
      code: ['function findNumberOfLIS(nums) {', '  const len = nums.map(() => 1);', '  let best = 0, ans = 0;', '  for (let i = 0; i < nums.length; i++) {', '    for (let j = 0; j < i; j++)', '      if (nums[j] < nums[i]) len[i] = Math.max(len[i], len[j] + 1);', '    if (len[i] > best) { best = len[i]; ans = 1; }', '    else if (len[i] === best) ans++;', '  }', '  return ans;', '}'],
      fails: { d: { nums: [1, 3, 5, 4, 7] }, why: 'Only the 7 ends a sequence of length 4, so the code counts 1. But two sequences end at this 7. One comes over the 5 and the other over the 4.' },
      learn: 'Many sequences can end at the same place. So store two numbers there: the length, and how many have it.',
    },
  ],
  best: { name: 'Length and count', cx: ['O(n²)', 'O(n)'], steps: n => n * (n - 1) / 2 }, sizes: { of: 'values', n: [10, 20, 30] },
  see: () => [
    { ask: { q: 'A new example: 1, 3, 2, 4, 5. len[i] is the longest length that ends at i, and cnt[i] is how many sequences have it. What stands there before we compare anything?', right: '1 and 1', wrong: ['0 and 0', '1 and 0'], show: [two('another input, before the first comparison', {}, ['?', '?', '?', '?', '?'], ['?', '?', '?', '?', '?'])] },
      note: 'A value alone is already a sequence of length 1, and it is one sequence. So both rows start with 1. Then i walks from left to right. For each i, j looks at all places before it, and those are finished.', panels: [two('each value alone', {}, [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit' }, { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit' })] },
    { ask: { q: 'We stand at the 4. Over the 1 we found length 2, one time. Now j is at the 3, and it gives length 3. What do we do with the old count?', right: 'Throw it away', wrong: ['Add the count of the 3 to it', 'Keep it as it is'], show: [two('the 4 has seen only the 1', { 0: 'pre', 1: 'r2', 3: 'on' }, [1, 2, 2, 2, 1], [1, 1, 1, 1, 1], { 1: 'r2', 3: 'on' }, { 1: 'r2', 3: 'on' })] },
      note: 'The choice is: which value stands just before the 4? The old count was for 1, 4, which has only length 2. Now 3 is possible, so 1, 4 is not one of the longest. len becomes 3, and cnt is replaced by the count of the 3: 1.', panels: [two('longer: replace the count', { 0: 'pre', 1: 'r2', 3: 'on' }, [1, 2, 2, 3, 1], [1, 1, 1, 1, 1], { 1: 'r2', 3: 'hit' }, { 1: 'r2', 3: 'hit' })] },
    { ask: { q: 'Next, j is at the 2. It also gives the 4 a length of 2 + 1 = 3. What happens to cnt of the 4?', right: 'It grows to 1 + 1 = 2', wrong: ['It stays 1, since length 3 is not new', 'It is replaced by the count of the 2'] },
      note: '1, 3, 4 and 1, 2, 4 are different sequences, and both have length 3. The length is the same, so both groups count. We add the count of the 2.', panels: [two('same length: add the count', { 1: 'pre', 2: 'r2', 3: 'on' }, [1, 2, 2, 3, 1], [1, 1, 1, 2, 1], { 2: 'r2', 3: 'sel' }, { 2: 'r2', 3: 'hit' })] },
    { ask: { q: 'Now the 5. From 1, 3 and 2 it has length 3 with count 2. Now j is at the 4, with length 3 and count 2. What is cnt of the 5 after that?', right: '2, the count of the 4', wrong: ['1, for one new step', '4, old and new count together'], show: [two('the 5 looks at the 4', { 3: 'r2', 4: 'on' }, [1, 2, 2, 3, 3], [1, 1, 1, 2, 2], { 3: 'r2', 4: 'on' }, { 3: 'r2', 4: 'on' })] },
      note: 'Length 4 is longer, so the old count goes away. Two sequences end at the 4, and the 5 can follow each of them. So we take over the whole count 2, not just 1. Adding the old count would mix in sequences of length 3.', panels: [two('every sequence of the 4 goes on', { 3: 'r2', 4: 'on' }, [1, 2, 2, 3, 4], [1, 1, 1, 2, 2], { 3: 'r2', 4: 'hit' }, { 3: 'r2', 4: 'hit' })] },
    { ask: { q: 'Put one more 5 at the end. It gets length 4 and count 2 as well. What is the answer for the whole array?', right: '4, both ends together', wrong: ['2, the count of the last place', '9, the sum of all counts'], show: [two('a second 5', { 4: 'on', 5: 'on' }, [1, 2, 2, 3, 4, 4], [1, 1, 1, 2, 2, 2], {}, {}, [...N6, 5])] },
      note: 'A longest sequence can end at either 5. So we add the counts of all places with the greatest length: 2 + 2. Each sequence has only one last place, so none is counted twice. Shorter lengths do not count.', panels: [two('add over all best ends', { 4: 'on', 5: 'on' }, [1, 2, 2, 3, 4, 4], [1, 1, 1, 2, 2, 2], { 4: 'sel', 5: 'sel' }, { 4: 'hit', 5: 'hit' }, [...N6, 5])] },
  ],
  parts: [
    { name: 'The start', lines: [2, 5], what: 'Every place starts with length 1 and count 1. Nothing is found for the whole array yet.', why: 'Each value alone is one sequence.' },
    { name: 'Look back', lines: [6, 8], what: 'For each i, go over all earlier j. Skip a value that is not smaller.', why: 'nums[i] can only follow a smaller value, and the earlier places are finished.' },
    { name: 'A longer length', lines: [9, 11], what: 'Take the new length, and replace the count by cnt[j].', why: 'The old count belonged to shorter sequences.' },
    { name: 'The same length', lines: [12, 13], what: 'Add cnt[j] to the count.', why: 'These sequences come over another place j, so they are new ones.' },
    { name: 'The whole array', lines: [16, 17], what: 'Do the same with the best length: a longer one replaces ans, an equal one adds to it.', why: 'Longest sequences can end at different places.' },
    { name: 'The answer', lines: [19, 19], what: 'Return ans.', why: 'For an empty array no loop runs, and ans is still 0.' },
  ],
  build: {
    gaps: [
      { line: 8, q: 'Which earlier values do we skip?', wrong: ['if (nums[j] > nums[i]) continue;'], why: ['Now an equal value may stand before. With 2, 2, 2 the code finds length 3, but the values must go up.'] },
      { line: 11, q: 'We found a longer length. What is the count now?', wrong: ['cnt[i] += cnt[j];', 'cnt[i] = 1;'], why: ['The old count was for shorter sequences. They must not be counted any more.', 'More than one sequence can end at j, and nums[i] can follow each of them.'] },
      { line: 13, q: 'We found the same length again. What is the count now?', wrong: ['cnt[i] = cnt[j];', 'cnt[i] = Math.max(cnt[i], cnt[j]);'], why: ['The sequences found before have the same length. They still count, but this line forgets them.', 'Both groups are different sequences of the same length. We need all of them, not the larger group.'] },
      { line: 17, q: 'Place i has the same length as the best one. What happens to the answer?', wrong: ['else if (len[i] === best) ans++;', 'else if (len[i] === best) ans = cnt[i];'], why: ['More than one longest sequence can end at i. All of them count.', 'The longest sequences that end at earlier places are forgotten.'] },
    ],
  },
  say: [
    'For each place I keep two numbers: the longest length that ends there, and how many sequences have that length. Both start at 1.',
    'I look back at every smaller value j. If it gives a longer length, I replace the count by the count of j. If it gives the same length, I add it.',
    'I add the count of j and not 1, because every sequence that ends at j can go on.',
    'The answer is the sum of the counts at all places with the greatest length. The time is O(n²), and the space is O(n).',
  ],
});

// ---------- 746 ----------
const C7 = [10, 15, 20, 5];
const stairs = (label, price, vals, c, top = true) => table(label, top ? [0, 1, 2, 3, 'top'] : [0, 1, 2, 3], [['price', top ? [...C7, null] : C7, price], ['paid', vals, c]]);

DSA.lesson(746, {
  hand: {
    ask: 'You may start on stair 0 or stair 1. What is the lowest total price to reach the top?',
    why: 'Start on stair 1 and pay 15. Two stairs up from there is the top, behind the last stair.',
    wrong: [
      [10, 'This starts on stair 0 and jumps to stair 2. But stair 2 is not the top, and it costs 20 more.'],
      [30, 'This is the way over the stairs 0 and 2: 10 + 20. It starts on the cheaper stair, but the way over stair 1 costs less in total.'],
    ],
  },
  ideas: [
    {
      name: 'Always the cheaper stair', cx: ['O(n)', 'O(1)'],
      say: 'Start on the cheaper of the first two stairs. Then always step to the cheaper of the next two places.',
      code: ['function minCostClimbingStairs(cost) {', '  const n = cost.length;', '  let i = cost[0] <= cost[1] ? 0 : 1, total = 0;', '  while (i < n) {', '    total += cost[i];', '    const one = i + 1 < n ? cost[i + 1] : 0;', '    const two = i + 2 < n ? cost[i + 2] : 0;', '    i += one < two ? 1 : 2;', '  }', '  return total;', '}'],
      fails: { d: { cost: [10, 15, 20] }, why: 'Stair 0 is cheaper than stair 1, and then stair 1 is cheaper than stair 2. So the code pays 10 + 15. Starting on stair 1 costs only 15, because the 10 was not needed.' },
      learn: 'Do not guess the next step. Stand on a place and look back: from where can I come?',
    },
    {
      name: 'Ask the two below', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'You reach place i from the stair one below or two below. Ask the same function for both, add the price of that stair, take the smaller total.',
      code: ['function minCostClimbingStairs(cost) {', '  const paid = i => {', '    if (i < 2) return 0;', '    return Math.min(paid(i - 1) + cost[i - 1], paid(i - 2) + cost[i - 2]);', '  };', '  return paid(cost.length);', '}'],
      slow: { steps: n => calls(n, [1, 2], 2), why: 'Place 5 asks for 4 and 3, and then 4 asks for 3 again. Each stair makes this worse. The task allows 1,000 stairs, and that would never finish.' },
      learn: 'Each place needs only the two below it. So begin at the bottom, and work out every place once.',
    },
  ],
  best: { name: 'Two numbers going up', cx: ['O(n)', 'O(1)'], steps: n => n }, sizes: { of: 'stairs', n: [10, 20, 40] },
  see: () => [
    { ask: { q: 'A new example with four stairs. "paid" is the lowest price you have paid when you arrive at a place. The price of that place itself is not in it yet. What is it for the stairs 0 and 1?', right: '0 and 0', wrong: ['10 and 15', '0 and 10'], show: [stairs('another input: what is paid when you arrive?', { 0: 'on', 1: 'on' }, ['?', '?', '', ''], { 0: 'on', 1: 'on' }, false)] },
      note: 'You may start on both, so you arrive there for free. We pay for a stair when we leave it. The total is the same as in the task, because you leave every stair you stand on, one time.', panels: [stairs('both starts are free', {}, [0, 0, '', ''], { 0: 'hit', 1: 'hit' }, false)] },
    { ask: { q: 'The last stair is stair 3. For which place do we need the lowest price in the end?', right: 'Place 4, behind the last stair', wrong: ['Place 3, the last stair', 'The cheaper one of the places 2 and 3'] },
      note: 'The top is one place behind the last stair. It has no price of its own. If we stopped at stair 3, the price for leaving the last stair would be missing. So with n stairs, the places go from 0 to n.', panels: [stairs('the top is place 4', {}, [0, 0, '', '', '?'], { 0: 'pre', 1: 'pre', 4: 'on' })] },
    { ask: { q: 'You arrive at stair 2. The last step came from stair 1 or from stair 0. Which two totals do we compare?', right: '0 + 15 and 0 + 10', wrong: ['0 + 20 and 0 + 20', '15 + 20 and 10 + 20'] },
      note: 'From stair 1: 0 to arrive there, and 15 to leave it. From stair 0: 0 and 10. The smaller total is 10. The 20 is the price of stair 2 itself. We pay it only when we go on from there.', panels: [stairs('two ways to arrive at stair 2', { 0: 'sel', 1: 'r2' }, [0, 0, 10, '', '?'], { 0: 'sel', 1: 'r2', 2: 'hit' })] },
    { note: 'Stair 3 is reached from stair 2 for 10 + 20 = 30, or from stair 1 for 0 + 15 = 15. So it gets 15. We go from the bottom up, so the two places below are always ready.', panels: [stairs('stair 3 comes from stair 1', { 1: 'sel', 2: 'r2' }, [0, 0, 10, 15, '?'], { 1: 'sel', 2: 'r2', 3: 'hit' })] },
    { ask: { q: 'Only the top is left. Which numbers of the row "paid" do we still need?', right: 'The last two, 10 and 15', wrong: ['All four of them', 'Only the last one, 15'] },
      note: 'The top is min(15 + 5, 10 + 20) = 20. So no long row is needed, only two numbers: prev1 for one place below, and prev2 for two places below. After each place, both move up by one.', panels: [stairs('prev2 is 10, prev1 is 15', { 2: 'r2', 3: 'sel' }, [0, 0, 10, 15, 20], { 0: 'out', 1: 'out', 2: 'r2', 3: 'sel', 4: 'hit' })] },
  ],
  parts: [
    { name: 'The start', lines: [2, 2], what: 'prev2 belongs to stair 0 and prev1 to stair 1. Both are 0.', why: 'You may start on both, and nothing is paid before you leave.' },
    { name: 'Up to the top', lines: [3, 3], what: 'Go from place 2 to place n, and n is included.', why: 'Place n is the top, one behind the last stair.' },
    { name: 'The last step', lines: [4, 5], what: 'Work out both totals: come from one below or from two below.', why: 'Each total is the price to arrive at that stair plus the price to leave it.' },
    { name: 'Move up', lines: [6, 7], what: 'prev2 takes the old prev1, then prev1 takes the smaller total.', why: 'In this order the old prev1 is saved before it is overwritten.' },
    { name: 'The answer', lines: [9, 9], what: 'Return prev1.', why: 'After the last round it belongs to the top.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What is paid when you arrive at the first two stairs?', wrong: ['let prev2 = cost[0], prev1 = cost[1];'], why: ['The loop adds the price when you leave a stair. So the first stair would be paid twice.'] },
      { line: 3, q: 'Up to which place do we go?', wrong: ['for (let i = 2; i < cost.length; i++) {'], why: ['This stops on the last stair. The step to the top, with its price, is missing.'] },
      { line: 4, q: 'What does it cost to come from one stair below?', wrong: ['const oneStep = prev1 + cost[i];', 'const oneStep = prev1;'], why: ['cost[i] is the stair where you arrive. You pay for the stair you leave. And the top has no price at all.', 'Leaving the stair below is not free. Its price must be added.'] },
      { line: 6, q: 'The next place is one higher. What is prev2 for it?', wrong: ['prev2 = oneStep;', 'prev2 = twoSteps;'], why: ['oneStep already has the price for leaving that stair. The next round adds it again.', 'twoSteps is a total for place i. But prev2 must belong to the place before it.'] },
    ],
  },
  say: [
    'Taking the cheaper next stair is not safe. So for each place I look back: I come from one below or from two below.',
    'I keep the lowest price to arrive at a place and pay when I leave. So the stairs 0 and 1 start with 0.',
    'The new price is the smaller of two totals: price to arrive below plus the cost of that stair.',
    'The top is one place behind the last stair, so I go up to n. I only keep two numbers: O(n) time and O(1) space.',
  ],
});
})();
