// Dynamic programming, part 2: take it or skip it, knapsack tables, and the longest increasing subsequence.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/dp-2.js
(() => {
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : ['Nothing changes']; };
const sum = a => a.reduce((x, y) => x + y, 0);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 322, anim: 'coin',
  full: {
    text: [
      'You get a list of coin values and an amount. You have an endless supply of coins of every value in the list.',
      'Pay the amount exactly, with as few coins as possible. You may use the same value many times, and you do not have to use every value.',
      'Return the number of coins in the smallest payment. If the amount cannot be paid exactly, return −1. An amount of 0 needs 0 coins.',
    ],
    input: [['coins', 'number[]', 'the coin values, in any order'], ['amount', 'number', 'the amount to pay']],
    output: ['number', 'the smallest number of coins, or −1 if the amount cannot be paid exactly'],
    limits: ['1 ≤ coins.length ≤ 12', '1 ≤ coins[i] ≤ 2³¹ − 1', '0 ≤ amount ≤ 10 000'],
    fits: d => d.c.length >= 1 && d.c.length <= 12 && d.c.every(v => Number.isInteger(v) && v >= 1 && v < 2 ** 31) && Number.isInteger(d.amt) && d.amt >= 0 && d.amt <= 10000,
    notes: [
      '3 + 3 = 6 uses 2 coins. Starting with the largest value would give 4 + 1 + 1, which is 3 coins.',
      '5 + 2 + 2 + 2 = 11 uses 4 coins. With two 5s, 1 would be left, and no coin can pay it.',
      'Coins of value 2 can only make even amounts, so 3 is impossible.',
    ],
  },
  ask: 'You have coin values and may use each value as often as you like. Return the fewest coins that add up to the amount exactly, or −1 if no mix of coins can do it.',
  signals: ['You pick items with unlimited copies to hit an exact total, and want the fewest items.', 'Taking the biggest coin first can fail, so greedy is not safe.'],
  hints: ['Look at the last coin of a best answer. What is left of the amount when you take it away?', 'The rest is a smaller amount, and it must also be made with the fewest coins. So solve every amount from 1 up.', 'Let dp[s] be the fewest coins for amount s. For each s, try every coin c that fits and keep the smallest dp[s − c] + 1.'],
  idea: 'Any best answer for s ends with some coin c. The coins before it must be a best answer for s − c, or you could improve the whole. Trying every coin as the last one covers all cases, so the smallest result is the true best.',
  steps: ['Make dp with amount + 1 places, all Infinity. Set dp[0] = 0.', 'For s from 1 to amount, look at each coin c that is not larger than s.', 'If dp[s − c] + 1 is smaller than dp[s], store it in dp[s].', 'Return dp[amount], or −1 if it is still Infinity.'],
  key: 'The last coin can be any coin. Take the best result for what is left before it, plus 1.',
  recap: ['Amount 0 needs 0 coins: every other amount starts at infinity.', 'Go from amount 1 up: try every coin that fits.', 'Try a coin: coins for the amount without it, plus 1. Keep the smallest.', 'Still infinity at the end: return −1.'],
  cx: 'O(amount × number of coins) time: each amount tries every coin. O(amount) space: one cell for each amount.',
  traps: ['Greedy with the largest coin first. For coins 1, 3, 4 and amount 6 it gives three coins, but 3 + 3 is two.', 'Filling dp with 0 or −1 in place of Infinity. Then "no way yet" looks like a real answer and the minimum is wrong.', 'Returning Infinity when the amount cannot be made. The answer must be −1.'],
  follow: 'Coin Change II (518) counts the ways. There the coin loop goes outside, so that the same set of coins is not counted in two orders.',
});
DSA.problem({
  num: 300, anim: 'lis',
  full: {
    text: [
      'You get an array of whole numbers. A subsequence is what remains when you delete some of the values, or none, and keep the others in their order. The values that remain do not have to stand next to each other in the array.',
      'A subsequence is strictly increasing when every value is larger than the one before it. Equal values are not allowed.',
      'Find the longest strictly increasing subsequence and return its length. The subsequence itself is not asked for. A single value counts as a subsequence of length 1.',
    ],
    input: [['nums', 'number[]', 'the array, in any order; values can repeat']],
    output: ['number', 'the length of the longest strictly increasing subsequence'],
    limits: ['1 ≤ nums.length ≤ 2500', '−10 000 ≤ nums[i] ≤ 10 000'],
    fits: d => d.a.length >= 1 && d.a.length <= 2500 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 10000),
    notes: [
      'Keep 4, 5, 7, 8. The 9 and the 12 stand before the smaller 5, 7 and 8, so using one of them gives at most 4, 9, 12. The 2 comes last and is the smallest, so it can only stand alone.',
      'Keep 0, 1, 2, 3. The array has only four different values, so nothing longer is possible.',
      'All values are equal, and equal values may not follow each other. So the best is one value alone.',
    ],
  },
  ask: 'Return the length of the longest strictly increasing subsequence of an array. A subsequence keeps the original order but may skip values.',
  signals: ['The words "longest increasing subsequence", or a chain where each item must be bigger than the one before.', 'They ask for better than O(n²), which points at binary search.'],
  hints: ['Suppose you have two increasing subsequences of the same length. Which one is easier to extend later?', 'The one that ends in the smaller value. So for each length, only the smallest possible last value matters.', 'Keep tails, where tails[k] is the smallest last value for length k + 1. For each x, binary search the first tail that is not below x and put x there.'],
  idea: 'tails[k] holds the smallest value that can end an increasing subsequence of length k + 1. A smaller end can only help later values, so one end per length is enough. The list is sorted: cut off the last value, and a shorter subsequence with a smaller end is left. So binary search finds the first end that is not smaller than x. The end just before it is smaller, so x can follow it. A longer subsequence cannot end with x, because no end from this place on is smaller than x.',
  steps: ['Start with an empty list called tails.', 'For each value x, binary search for the first index lo where tails[lo] is not smaller than x.', 'Write x at tails[lo]. If lo is the size of tails, this makes the list one longer.', 'Return the size of tails.'],
  key: 'For each length, remember the smallest value that can end such a sequence.',
  recap: ['Keep a sorted list of ends: place 0 is for length 1, place 1 for length 2.', 'For each value: binary search the first end that is not smaller.', 'Replace that end: a smaller end is better for later values.', 'No such end: add the value, so the longest length grows. Return the size of the list.'],
  cx: 'O(n log n) time: one binary search for each value. O(n) space: tails can grow to n values.',
  traps: ['Thinking tails is the answer subsequence. Only its length is right; the values may come from different subsequences.', 'Searching for the first tail larger than x. Equal values can then extend the list, which is wrong for strictly increasing.', 'Comparing x with the last tail only, and dropping x when it is not larger. In 1, 5, 2, 3 the 2 must replace the 5, or the 3 cannot extend the list.'],
  follow: 'The O(n²) version keeps len[i], the best length ending at index i. Know it too: 673 counts the longest ones and builds on that table.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 746,
  full: {
    text: [
      'A staircase has one price per stair. The stairs are numbered from 0, and cost[i] is the price of stair i. You pay it each time you stand on that stair.',
      'You may start on stair 0 or on stair 1, and you pay for the stair where you start. From a stair you climb 1 or 2 stairs up.',
      'The top is the place directly after the last stair, and it costs nothing. So you can reach it from the last stair or from the one before the last.',
      'Return the lowest total price to reach the top.',
    ],
    input: [['cost', 'number[]', 'the price of each stair, from the bottom up']],
    output: ['number', 'the lowest total price to reach the top'],
    limits: ['2 ≤ cost.length ≤ 1000', '0 ≤ cost[i] ≤ 999'],
    fits: d => d.cost.length >= 2 && d.cost.length <= 1000 && d.cost.every(v => Number.isInteger(v) && v >= 0 && v <= 999),
    notes: [
      'Stair 1 alone is enough. It costs 15, and the top is 2 stairs above it. The way over stairs 0 and 2 costs 30.',
      'Step on stairs 0, 2, 4, 6, 7 and 9. Each costs 1, so the total is 6, and every stair that costs 100 is skipped.',
      'Start on stair 1 and pay 3. The top is one stair further. A start on stair 0 already costs 7.',
    ],
  },
  ask: 'Each stair has a cost that you pay when you step on it. From a stair you climb one or two stairs. You may start on stair 0 or stair 1. Return the smallest total cost to get past the last stair.',
  signals: ['At each position you choose between two short moves, and you want the cheapest total.', 'The best cost at one place depends only on the two places just before it.'],
  hints: ['From which stairs can you arrive at stair i in one move?', 'Only from stair i − 1 or stair i − 2. Each stair is paid once, so you may pay it when you leave it. Compare those two totals.', 'Keep the cheapest cost to reach the last two stairs. For each next stair, take the smaller of "one below plus its cost" and "two below plus its cost".'],
  idea: 'Each stair you use is paid once, so we may pay it when we leave it. Then standing on stair 0 or stair 1 has cost nothing yet. The last move to place i starts on stair i − 1 or stair i − 2. What comes later costs the same, however you came there. So only the cheapest way to each of these two stairs matters, and the smaller total is the best for i.',
  steps: ['Let prev2 and prev1 be the cheapest cost to arrive on the two stairs below, without their own price. Both start at 0.', 'For i from 2 to n, compute prev1 + cost[i − 1] and prev2 + cost[i − 2].', 'The smaller one is the cheapest cost to reach i.', 'Shift: prev2 takes prev1, and prev1 takes the new value.', 'After i = n, prev1 is the answer. Position n is the top.'],
  key: 'You reach a stair from one or two below. Take the cheaper way.',
  recap: ['Start on stair 0 or stair 1: nothing is paid yet, because a stair is paid when you leave it.', 'Each next stair: compare "one below plus its cost" with "two below plus its cost".', 'Take the smaller one: then shift the two numbers.', 'Go one past the last stair: that is the top.'],
  cx: 'O(n) time: each stair compares two totals. O(1) space: only the last two costs are kept.',
  traps: ['Stopping at the last stair. The top is one place after the last index, so the loop must reach i = n.', 'Paying for the stair you land on and also for the stair you leave. Pay once, on leaving.', 'Greedy: always stepping to the cheaper next stair. With 10, 15, 20 it pays 10 + 15, but starting on the 15 is enough.'],
  follow: 'House Robber (198) is the same shape with max in place of min: take this house plus the best two back, or skip it.',
  fn: 'minCostClimbingStairs',
  code: [
    'function minCostClimbingStairs(cost) {',
    '  let prev2 = 0, prev1 = 0;      // cheapest cost to stand on stairs i - 2 and i - 1',
    '  for (let i = 2; i <= cost.length; i++) {',
    '    const oneStep = prev1 + cost[i - 1];    // leave stair i - 1',
    '    const twoSteps = prev2 + cost[i - 2];   // leave stair i - 2 and skip one',
    '    prev2 = prev1;',
    '    prev1 = Math.min(oneStep, twoSteps);',
    '  }',
    '  return prev1;',
    '}',
  ],
  call: (f, d) => f(d.cost),
  presets: [{ cost: [10, 15, 20] }, { cost: [1, 100, 1, 1, 1, 100, 1, 1, 100, 1] }, { cost: [7, 3] }],
  gen: () => ({ cost: R(2 + Math.floor(Math.random() * 7), 0, 9) }),
  tests: [[{ cost: [10, 15, 20] }, 15], [{ cost: [1, 100, 1, 1, 1, 100, 1, 1, 100, 1] }, 6], [{ cost: [7, 3] }, 3], [{ cost: [0, 0, 0] }, 0], [{ cost: [5, 2, 8, 3] }, 5]],
  brute: d => { const c = d.cost, go = i => (i >= c.length ? 0 : c[i] + Math.min(go(i + 1), go(i + 2))); return Math.min(go(0), go(1)); },
  run(d) {
    const c = d.cost, n = c.length, F = [], s = rec(F), reach = new Array(n + 1).fill('');
    let prev2 = 0, prev1 = 0; reach[0] = 0; if (n >= 1) reach[1] = 0;
    const show = (i, from) => (n ? [B('cost of each stair', c, { cls: k => (k === from ? 'on' : k === i - 1 || k === i - 2 ? 'sel' : '') })] : []).concat([A(`cheapest cost to reach each position (${n} = the top)`, reach, { cls: k => (k === i ? 'on' : k === i - 1 || k === i - 2 ? 'sel' : reach[k] !== '' ? 'pre' : ''), ptrs: i >= 0 && i <= n ? [{ n: i === n ? 'top' : 'i', i, c: 'p1' }] : [] })]);
    s(2, 'You may start on stair 0 or stair 1. The code pays for a stair when you leave it, so arriving on either of them has cost 0.', show(-9, -1), [['prev2', 0], ['prev1', 0]]);
    for (let i = 2; i <= n; i++) {
      const oneStep = prev1 + c[i - 1], twoSteps = prev2 + c[i - 2], name = i === n ? 'the top' : 'stair ' + i;
      s(4, `Reach ${name} from stair ${i - 1}: standing there costs ${prev1}, leaving it costs ${c[i - 1]}. Total ${oneStep}.`, show(i, i - 1), [['i', i], ['prev2', prev2], ['prev1', prev1], ['oneStep', oneStep]]);
      s(5, `Or from stair ${i - 2}: standing there costs ${prev2}, leaving it costs ${c[i - 2]}. Total ${twoSteps}.`, show(i, i - 2), [['i', i], ['prev2', prev2], ['prev1', prev1], ['oneStep', oneStep], ['twoSteps', twoSteps]]);
      const best = Math.min(oneStep, twoSteps), via = oneStep <= twoSteps ? i - 1 : i - 2;
      prev2 = prev1; prev1 = best; reach[i] = best;
      s(7, `${oneStep === twoSteps ? `Both ways cost ${best}` : `${best} is the smaller total`}, so the cheapest cost to reach ${name} is ${best}. prev2 and prev1 move up one stair.`, show(i, via), [['i', i], ['prev2', prev2], ['prev1', prev1]],
        { ask: { q: `One step costs ${oneStep} in total, two steps cost ${twoSteps}. What is the cheapest cost to reach ${name}?`, right: String(best), wrong: others(best, [Math.max(oneStep, twoSteps), oneStep + twoSteps, best + 1, best + 2]) } });
    }
    s(9, `The top is position ${n}, one past the last stair. The cheapest total cost is ${prev1}.`, show(n, -1), [['answer', prev1]], { end: true });
    F.res = prev1; return F;
  },
});

DSA.problem({
  num: 416,
  full: {
    text: [
      'You get an array of positive whole numbers. Divide the numbers into two groups so that both groups have the same sum.',
      'Every number must go into exactly one of the two groups. The groups may have different sizes, and the numbers of a group do not have to stand next to each other. Two equal numbers at different positions are two separate numbers.',
      'Return true if such a division exists, and false if not.',
    ],
    input: [['nums', 'number[]', 'the numbers to divide, in any order']],
    output: ['boolean', 'true if the numbers can be divided into two groups with equal sums'],
    limits: ['1 ≤ nums.length ≤ 200', '1 ≤ nums[i] ≤ 100'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 200 && d.nums.every(v => Number.isInteger(v) && v >= 1 && v <= 100),
    notes: [
      'One group is 1, 5, 5 and the other is 11. Both sums are 11.',
      'All numbers together make 11. Two equal groups would need 5.5 each, and whole numbers cannot give that.',
      'One group is 4, 5 and the other is 3, 3, 3. Both sums are 9.',
    ],
  },
  ask: 'Decide whether an array of positive whole numbers can be split into two groups with the same sum. Every number goes into exactly one group.',
  signals: ['Each number is used once or not at all, and a chosen group must hit an exact sum.', 'The target is half of the total, and the sums are small enough for a table.'],
  hints: ['If the two groups have the same sum, what must each sum be? What if the total is odd?', 'Each group adds up to half of the total. So the question is only: can some of the numbers add up to exactly that half?', 'Keep a true or false table over the sums 0 to half. For each number x, walk s from half down to x and mark s if s − x is marked.'],
  idea: 'If one group adds up to half of the total, the other numbers make the other half. So look at one group only. dp[s] says whether some of the numbers seen so far add up to s. With a new number x, a group with sum s either leaves x out or takes it. Without x, dp[s] was already true. With x, the other numbers must make s − x. Walking s downwards reads dp[s − x] before x has changed it, so x is used at most once.',
  steps: ['Add up all numbers. If the total is odd, return false.', 'Set half = total / 2. Make dp with half + 1 places, all false, and set dp[0] = true.', 'For each number x, walk s from half down to x.', 'If dp[s − x] is true, set dp[s] to true.', 'Return dp[half].'],
  key: 'Two equal groups means: some numbers add up to half of the total.',
  recap: ['Total is odd: return false.', 'Mark which sums are possible: sum 0 always is.', 'For each number: a sum is possible if "sum minus this number" was possible.', 'Go from large sums to small ones: so each number is used only once.', 'Return the mark for half of the total: true or false.'],
  cx: 'O(n × half) time: each of the n numbers walks once over the sums up to half. O(half) space: one row for all numbers.',
  traps: ['Walking s upwards. Then dp[s − x] may already include x, and the same number is used twice.', 'Forgetting the odd total check. For a total of 3, half is 1.5, and new Array(2.5) stops the program with an error.', 'Greedy: giving the next largest number to the smaller group. With 5, 4, 3, 3, 3 it ends with sums 8 and 10, but 5 + 4 equals 3 + 3 + 3.'],
  follow: 'They may ask for a faster way in practice. Keep the reachable sums as the bits of one BigInt that starts at 1n. For each x, do bits |= bits << BigInt(x). The answer is the bit at place half.',
  fn: 'canPartition',
  code: [
    'function canPartition(nums) {',
    '  const total = nums.reduce((a, b) => a + b, 0);',
    '  if (total % 2 === 1) return false;         // an odd total has no equal halves',
    '  const half = total / 2;',
    '  const dp = new Array(half + 1).fill(false);   // dp[s]: some numbers so far add up to s',
    '  dp[0] = true;                              // taking nothing gives sum 0',
    '  for (const x of nums) {',
    '    for (let s = half; s >= x; s--) {        // downwards: x is used at most once',
    '      if (dp[s - x]) dp[s] = true;',
    '    }',
    '  }',
    '  return dp[half];',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 5, 11, 5] }, { nums: [1, 2, 3, 5] }, { nums: [3, 3, 3, 4, 5] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 6), 1, 6) }),
  tests: [[{ nums: [1, 5, 11, 5] }, true], [{ nums: [1, 2, 3, 5] }, false], [{ nums: [1] }, false], [{ nums: [2, 2] }, true], [{ nums: [1, 2, 5] }, false], [{ nums: [3, 3, 3, 4, 5] }, true], [{ nums: [1, 1] }, true], [{ nums: [2, 2, 3, 5] }, false]],
  brute: d => { const a = d.nums, total = sum(a); for (let m = 0; m < (1 << a.length); m++) { let t = 0; for (let k = 0; k < a.length; k++) if (m & (1 << k)) t += a[k]; if (t * 2 === total) return true; } return false; },
  run(d) {
    const a = d.nums, F = [], s = rec(F), total = sum(a);
    const numsP = xi => A('nums', a, { cls: k => (k === xi ? 'on' : k < xi ? 'pre' : '') });
    s(2, `Add up all the numbers: total = ${total}.`, [numsP(-1)], [['total', total]]);
    if (total % 2 === 1) {
      s(3, `${total} is odd. Two groups of whole numbers with the same sum would give an even total, so the answer is false.`, [numsP(-1)], [['total', total], ['answer', false]], { end: true });
      F.res = false; return F;
    }
    const half = total / 2, dp = new Array(half + 1).fill(false); dp[0] = true;
    const show = (xi, cur, from) => [numsP(xi), A('dp[s]: can some numbers so far add up to s? (T = yes)', dp.map(v => (v ? 'T' : '·')), { cls: k => (k === cur ? 'on' : k === from ? 'sel' : dp[k] ? 'hit' : ''), ptrs: cur >= 0 ? [{ n: 's', i: cur, c: 'p1' }].concat(from !== cur ? [{ n: 's−x', i: from, c: 'p2' }] : []) : [] })];
    s(4, `${total} is even, so each group must add up to half = ${half}. The task is now: can some numbers add up to ${half}?`, [numsP(-1)], [['total', total], ['half', half]]);
    s(6, 'dp[0] is true: taking no number gives sum 0. Every other sum is false for now.', show(-1, -1, -1), [['half', half]]);
    a.forEach((x, xi) => {
      s(7, x > half ? `Take x = ${x}. It is larger than half = ${half}, so it fits no sum and the inner loop does not run.` : `Take x = ${x}. Walk s from ${half} down to ${x}. Steps where dp[s − x] is false change nothing and are not shown, except the first.`, show(xi, -1, -1), [['x', x], ['half', half]]);
      for (let t = half; t >= x; t--) {
        const can = dp[t - x], was = dp[t];
        if (!can && t !== half) continue;
        if (can) dp[t] = true;
        const note = can ? (was ? `dp[${t - x}] is true, so ${t - x} + ${x} = ${t} is reachable. dp[${t}] was already true.` : `dp[${t - x}] is true, so ${t - x} + ${x} = ${t} is reachable. Set dp[${t}] to true.`) : `dp[${t - x}] is false: no group of earlier numbers adds up to ${t - x}, so ${x} cannot complete ${t}. dp[${t}] stays ${was ? 'true' : 'false'}.`;
        s(9, note, show(xi, t, t - x), [['x', x], ['s', t], ['s − x', t - x]], t === half ? { ask: { q: `x = ${x} and s = ${half}. dp[${half}] is ${was}${x === half ? '' : ` and dp[${half - x}] is ${can}`}. What happens to dp[${half}] in this step?`, right: was ? 'It stays true' : can ? 'It becomes true' : 'It stays false', wrong: [was ? 'It becomes false' : can ? 'It stays false' : 'It becomes true'] } } : null);
      }
    });
    s(12, dp[half] ? `dp[${half}] is true. Some numbers add up to ${half}, and the rest add up to ${half} too. Answer: true.` : `dp[${half}] is false. No group of numbers adds up to ${half}. Answer: false.`, show(a.length, half, half), [['half', half], ['answer', dp[half]]], { end: true });
    F.res = dp[half]; return F;
  },
});

DSA.problem({
  num: 494,
  full: {
    text: [
      'You get an array of whole numbers, all 0 or larger, and a target. Write a plus or a minus sign in front of every number. The order of the numbers stays the same, and no number may be left out. Then work out the result.',
      'Count the ways to choose the signs so that the result is exactly the target. Two ways are different when at least one position has a different sign. This is also true for a 0: +0 and −0 count as two ways.',
      'Return 0 if no choice of signs gives the target.',
    ],
    input: [['nums', 'number[]', 'the numbers that get a sign'], ['target', 'number', 'the result to reach; it can be negative']],
    output: ['number', 'the number of ways to choose the signs'],
    limits: ['1 ≤ nums.length ≤ 20', '0 ≤ nums[i] ≤ 1000', 'The sum of nums is at most 1000.', '−1000 ≤ target ≤ 1000'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 20 && d.nums.every(v => Number.isInteger(v) && v >= 0) && d.nums.reduce((a, b) => a + b, 0) <= 1000 && Number.isInteger(d.target) && Math.abs(d.target) <= 1000,
    notes: [
      'Four 1s with a plus and one with a minus give 3. The minus can stand at any of the 5 positions.',
      'The three ways are 2 + 1 − 3 + 2, 2 − 1 + 3 − 2 and −2 − 1 + 3 + 2. Each gives 2.',
      'The largest possible result is 1 + 2 = 3, so 4 cannot be reached.',
    ],
  },
  ask: 'Put a plus or a minus sign in front of every number of an array, then add everything up. Count the ways to choose the signs so that the result equals the target.',
  signals: ['Every number gets one of two roles, and you count the ways to hit an exact total.', 'The numbers and their sum are small, so a table over sums is possible.'],
  hints: ['Call the sum of the numbers that get a plus P. What is the sum of the numbers that get a minus?', 'It is total − P. So P − (total − P) must equal the target, which fixes P as half of total + target.', 'Count the subsets that add up to that P. Use a table of counts over sums and walk each number from the top sum downwards.'],
  idea: 'Choosing the signs is the same as choosing which numbers get a plus. Call their sum P. The other numbers add up to total − P and get a minus, so P − (total − P) = target. This gives P = (total + target) / 2. Each pick of numbers with the sum P is exactly one choice of signs, so count the picks. A pick with sum s either leaves the new number x out, which is the old dp[s], or takes it, which is dp[s − x].',
  steps: ['Add up all numbers to get total.', 'If the target is out of reach or total + target is odd, return 0.', 'Set need = (total + target) / 2. Make dp with need + 1 zeros and set dp[0] = 1.', 'For each number x, walk s from need down to x and add dp[s − x] to dp[s].', 'Return dp[need].'],
  key: 'Choosing signs is the same as choosing which numbers are positive.',
  recap: ['Work out the sum of the positive numbers: total plus target, divided by 2.', 'Not a whole number, or the target is out of reach: return 0.', 'Count the ways to reach this sum: sum 0 has 1 way.', 'For each number, go from large sums to small ones: add the ways of "sum minus this number".'],
  cx: 'O(n × need) time: each number walks once over the sums up to need. O(need) space: one row for all numbers.',
  traps: ['Skipping the checks. When total + target is odd, need is not whole, and new Array stops with an error. A target far below −total makes the length negative.', 'Walking s upwards, which uses the same number more than once.', 'Skipping zeros. A zero must double every count, because +0 and −0 are two different ways.', 'Stopping the inner loop before s reaches x. The pick of x alone is then lost: [1] with target 1 gives 0.'],
  follow: 'The direct way tries both signs with recursion and a memo on index and sum so far. It is easier to explain but its table is larger.',
  fn: 'findTargetSumWays',
  code: [
    'function findTargetSumWays(nums, target) {',
    '  const total = nums.reduce((a, b) => a + b, 0);',
    '  if (Math.abs(target) > total || (total + target) % 2 !== 0) return 0;',
    '  const need = (total + target) / 2;        // sum of the numbers that get a plus',
    '  const dp = new Array(need + 1).fill(0);   // dp[s]: ways to pick numbers adding up to s',
    '  dp[0] = 1;                                // one way to reach 0: pick nothing',
    '  for (const x of nums) {',
    '    for (let s = need; s >= x; s--) dp[s] += dp[s - x];   // downwards: x used once',
    '  }',
    '  return dp[need];',
    '}',
  ],
  call: (f, d) => f(d.nums, d.target),
  presets: [{ nums: [1, 1, 1, 1, 1], target: 3 }, { nums: [2, 1, 3, 2], target: 2 }, { nums: [1, 2], target: 4 }],
  gen: () => { const nums = R(1 + Math.floor(Math.random() * 6), 0, 5), t = sum(nums); return { nums, target: Math.floor(Math.random() * (2 * t + 5)) - t - 2 }; },
  tests: [[{ nums: [1, 1, 1, 1, 1], target: 3 }, 5], [{ nums: [1], target: 1 }, 1], [{ nums: [1], target: 2 }, 0], [{ nums: [0, 0, 1], target: 1 }, 4], [{ nums: [2, 1, 3, 2], target: 2 }, 3], [{ nums: [1, 2], target: -3 }, 1], [{ nums: [1, 2], target: 2 }, 0], [{ nums: [0], target: 0 }, 2]],
  brute: d => { const a = d.nums, go = (i, acc) => (i === a.length ? (acc === d.target ? 1 : 0) : go(i + 1, acc + a[i]) + go(i + 1, acc - a[i])); return go(0, 0); },
  run(d) {
    const a = d.nums, target = d.target, F = [], s = rec(F), total = sum(a);
    const numsP = xi => A('nums', a, { cls: k => (k === xi ? 'on' : k < xi ? 'pre' : '') });
    s(2, `Add up all the numbers: total = ${total}. The target is ${target}.`, [numsP(-1)], [['total', total], ['target', target]]);
    if (Math.abs(target) > total || (total + target) % 2 !== 0) {
      s(3, Math.abs(target) > total ? `Even with the best signs the result stays between ${-total} and ${total}. The target ${target} is outside, so there are 0 ways.` : `total + target = ${total + target} is odd, so it has no whole half. No choice of signs gives ${target}. Answer: 0.`, [numsP(-1)], [['total', total], ['target', target], ['answer', 0]], { end: true });
      F.res = 0; return F;
    }
    const need = (total + target) / 2, dp = new Array(need + 1).fill(0); dp[0] = 1;
    const show = (xi, cur, from) => [numsP(xi), A('dp[s]: ways to pick numbers so far that add up to s', dp, { cls: k => (k === cur ? 'on' : k === from ? 'sel' : dp[k] ? 'hit' : ''), ptrs: cur >= 0 ? [{ n: 's', i: cur, c: 'p1' }].concat(from !== cur ? [{ n: 's−x', i: from, c: 'p2' }] : []) : [] })];
    s(4, `Let P be the sum of the plus numbers. Then P − (${total} − P) = ${target}, so P = (${total} ${target < 0 ? '−' : '+'} ${Math.abs(target)}) / 2 = ${need}. Count the subsets that add up to ${need}.`, [numsP(-1)], [['total', total], ['target', target], ['need', need]]);
    s(6, 'dp[0] = 1: there is one way to reach sum 0, which is to pick nothing.', show(-1, -1, -1), [['need', need]]);
    a.forEach((x, xi) => {
      s(7, x > need ? `Take nums[${xi}] = ${x}. It is larger than need = ${need}, so it can only get a minus. The inner loop does not run.` : `Take nums[${xi}] = ${x}. Walk s from ${need} down to ${x}.${xi ? '' : ' Steps that add 0 are not shown, except the first.'}`, show(xi, -1, -1), [['x', x], ['need', need]]);
      for (let t = need; t >= x; t--) {
        const add = dp[t - x], was = dp[t];
        if (!add && t !== need) continue;
        dp[t] += add;
        const note = x === 0 ? `x is 0, so s − x is s itself. dp[${t}] doubles from ${was} to ${dp[t]}: a zero can get a plus or a minus.` : add ? `${plural(add, 'way')} already ${add === 1 ? 'reaches' : 'reach'} ${t - x}. Adding this ${x} to ${add === 1 ? 'it' : 'each'} gives sum ${t}. dp[${t}] = ${was} + ${add} = ${dp[t]}.` : `dp[${t - x}] is 0: nothing reaches ${t - x} yet, so ${x} adds no way to reach ${t}. dp[${t}] stays ${was}.`;
        s(8, note, show(xi, t, t - x), [['x', x], ['s', t], ['s − x', t - x], ['dp[s]', dp[t]]], t === need && add && (was || xi === a.length - 1) ? { ask: { q: `x = ${x} and s = ${need}. dp[${need}] is ${was} and dp[${need - x}] is ${add}. What is dp[${need}] after this step?`, right: String(was + add), wrong: others(was + add, [was, add, was + add + 1, was * add, was + add + 2]) } } : null);
      }
    });
    s(10, `dp[${need}] = ${dp[need]}. There ${dp[need] === 1 ? 'is 1 way' : `are ${dp[need]} ways`} to choose plus numbers with sum ${need}, so ${plural(dp[need], 'way')} to reach the target ${target}.`, show(a.length, need, need), [['need', need], ['answer', dp[need]]], { end: true });
    F.res = dp[need]; return F;
  },
});

DSA.problem({
  num: 518,
  full: {
    text: [
      'You get an amount and a list of coin values. You have an endless supply of coins of every value.',
      'Count the different ways to pay the amount exactly. A way is described by how many coins of each value it uses. The order in which you put them down does not matter: 1 + 2 and 2 + 1 are the same way.',
      'Return 0 if the amount cannot be paid. An amount of 0 has exactly one way: use no coin.',
    ],
    input: [['amount', 'number', 'the amount to pay'], ['coins', 'number[]', 'the coin values, all different, in any order']],
    output: ['number', 'the number of different ways to pay the amount'],
    limits: ['0 ≤ amount ≤ 5000', '1 ≤ coins.length ≤ 300', '1 ≤ coins[i] ≤ 5000', 'All coin values are different.', 'The answer is below 2³¹.'],
    fits: d => { const n = d.amount, c = d.coins; if (!Number.isInteger(n) || n < 0 || n > 5000 || c.length < 1 || c.length > 300 || new Set(c).size !== c.length || !c.every(v => Number.isInteger(v) && v >= 1 && v <= 5000)) return false; const w = [1].concat(new Array(n).fill(0)); for (const v of c) for (let s = v; s <= n; s++) w[s] += w[s - v]; return w[n] < 2 ** 31; },
    notes: [
      'The four ways are 5, 2 + 2 + 1, 2 + 1 + 1 + 1 and 1 + 1 + 1 + 1 + 1.',
      'The two ways are 2 + 2 + 2 and 3 + 3.',
      'Coins of value 2 can only make even amounts, so there is no way to pay 3.',
    ],
  },
  ask: 'You have coin values and may use each value as often as you like. Count the different sets of coins that add up to the amount. The order of the coins does not matter.',
  signals: ['Unlimited copies of each item, an exact total, and you count the ways.', 'Order does not matter: 1 + 2 and 2 + 1 are the same way.'],
  hints: ['How can you make sure that 1 + 2 and 2 + 1 are counted as one way and not two?', 'Fix an order for the coins. Finish everything about the first coin before you allow the second, and so on.', 'Let dp[s] be the ways to make s with the coins allowed so far. For each coin c, walk s upwards from c and add dp[s − c] to dp[s].'],
  idea: 'dp[s] counts the ways that use only the coins seen so far. For a new coin c, the ways to make s fall into two groups. The ways without c are the old dp[s]. From a way with at least one c, take one c away, and a way to make s − c is left. That way may still contain c, so s walks upwards and dp[s − c] already includes this coin. No set is in both groups and none is missing, so each set is counted once.',
  steps: ['Make dp with amount + 1 zeros and set dp[0] = 1.', 'Take the coins one at a time.', 'For the coin c, walk s from c up to amount and add dp[s − c] to dp[s].', 'Return dp[amount].'],
  key: 'Take one coin type at a time, so each mix is counted only once.',
  recap: ['Amount 0 has 1 way: take nothing.', 'Go through the coins: one coin type in the outer loop.', 'For each amount from small to large: add the ways of "amount minus this coin".', 'Why small to large: the same coin may be used again.'],
  cx: 'O(amount × number of coins) time: each coin walks once over the amounts. O(amount) space: one row for all coins.',
  traps: ['Putting the amount loop outside and the coin loop inside. That counts 1 + 2 and 2 + 1 as two ways.', 'Walking s downwards. Then each coin can be used only once, which is a different problem.', 'Leaving dp[0] at 0. Then every count stays 0. There is one way to make 0: take no coin.'],
  follow: 'If order does matter (Combination Sum IV, 377), swap the loops: amounts outside, coins inside.',
  fn: 'change',
  code: [
    'function change(amount, coins) {',
    '  const dp = new Array(amount + 1).fill(0);   // dp[s]: ways to make s with the coins so far',
    '  dp[0] = 1;                                  // one way to make 0: take no coin',
    '  for (const c of coins) {                    // coins outside: each set is counted once',
    '    for (let s = c; s <= amount; s++) dp[s] += dp[s - c];   // upwards: c may repeat',
    '  }',
    '  return dp[amount];',
    '}',
  ],
  call: (f, d) => f(d.amount, d.coins),
  presets: [{ amount: 5, coins: [1, 2, 5] }, { amount: 6, coins: [2, 3] }, { amount: 3, coins: [2] }],
  gen: () => ({ amount: Math.floor(Math.random() * 11), coins: [...new Set(R(1 + Math.floor(Math.random() * 3), 1, 6))] }),
  tests: [[{ amount: 5, coins: [1, 2, 5] }, 4], [{ amount: 3, coins: [2] }, 0], [{ amount: 10, coins: [10] }, 1], [{ amount: 0, coins: [7] }, 1], [{ amount: 6, coins: [2, 3] }, 2]],
  brute: d => { const go = (i, rem) => { if (rem === 0) return 1; if (i === d.coins.length) return 0; let ways = 0; for (let k = 0; k * d.coins[i] <= rem; k++) ways += go(i + 1, rem - k * d.coins[i]); return ways; }; return go(0, d.amount); },
  run(d) {
    const amount = d.amount, coins = d.coins, F = [], s = rec(F), dp = new Array(amount + 1).fill(0); dp[0] = 1;
    const show = (ci, cur, from) => [A('coins', coins, { cls: k => (k === ci ? 'on' : k < ci ? 'pre' : '') }), A('dp[s]: ways to make amount s with the coins so far', dp, { cls: k => (k === cur ? 'on' : k === from ? 'sel' : dp[k] ? 'hit' : ''), ptrs: cur >= 0 ? [{ n: 's', i: cur, c: 'p1' }, { n: 's−c', i: from, c: 'p2' }] : [] })];
    s(3, 'dp[0] = 1: there is one way to make amount 0, which is to take no coin. Every other amount has 0 ways so far.', show(-1, -1, -1), [['amount', amount]]);
    coins.forEach((c, ci) => {
      const used = ci ? `${ci === 1 ? 'coin' : 'coins'} ${coins.slice(0, ci).join(', ')}` : 'no coins';
      s(4, c > amount ? `Allow coin ${c}. It is larger than the amount ${amount}, so the inner loop does not run.` : `Allow coin ${c}. Until now dp counted ways with ${used}. Walk s from ${c} up to ${amount}. Steps that add 0 are not shown, except the last.`, show(ci, -1, -1), [['c', c], ['amount', amount]]);
      for (let t = c; t <= amount; t++) {
        const add = dp[t - c], was = dp[t];
        if (!add && t !== amount) continue;
        dp[t] += add;
        const again = t - c >= c && add > 0 ? ` dp[${t - c}] was already updated with coin ${c}, so ${c} can repeat.` : '';
        const note = add ? `Put one coin ${c} on top of each way to make ${t - c}: ${plural(add, 'new way')} to make ${t}. dp[${t}] = ${was} + ${add} = ${dp[t]}.${again}` : `dp[${t - c}] is 0: ${t - c} cannot be made, so coin ${c} adds no way to make ${t}. dp[${t}] stays ${was}.`;
        s(5, note, show(ci, t, t - c), [['c', c], ['s', t], ['s − c', t - c], ['dp[s]', dp[t]]], t === amount && (was || ci === coins.length - 1) ? { ask: { q: `Coin ${c} and s = ${amount}. dp[${amount}] is ${was} and dp[${amount - c}] is ${add}. What is dp[${amount}] after this step?`, right: String(was + add), wrong: others(was + add, [was, add, was + add + 1, was * add, was + add + 2]) } } : null);
      }
    });
    s(7, `dp[${amount}] = ${dp[amount]}. There ${dp[amount] === 1 ? 'is 1 set' : `are ${dp[amount]} sets`} of coins that add up to ${amount}.`, show(coins.length, amount, amount), [['answer', dp[amount]]], { end: true });
    F.res = dp[amount]; return F;
  },
});

DSA.problem({
  num: 673,
  full: {
    text: [
      'You get an array of whole numbers. A subsequence is what remains when you delete some of the values, or none, and keep the others in their order. It is strictly increasing when every value is larger than the one before it.',
      'Some strictly increasing subsequences of the array are the longest ones. There can be several with this same greatest length. Count them.',
      'Two subsequences are different when they use different positions of the array, even if their values are the same. For an empty array, return 0.',
    ],
    input: [['nums', 'number[]', 'the array, in any order; values can repeat']],
    output: ['number', 'how many strictly increasing subsequences have the greatest length'],
    limits: ['0 ≤ nums.length ≤ 2000', '−1 000 000 ≤ nums[i] ≤ 1 000 000', 'The answer is below 2³¹.'],
    fits: d => { const a = d.nums, L = [], C = []; if (a.length > 2000 || !a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e6)) return false; a.forEach((v, i) => { const p = [...L.keys()].filter(j => a[j] < v), b = Math.max(0, ...p.map(j => L[j])); C.push(b ? p.filter(j => L[j] === b).reduce((t, j) => t + C[j], 0) : 1); L.push(b + 1); }); const m = Math.max(0, ...L); return C.reduce((t, c, i) => t + (L[i] === m ? c : 0), 0) < 2 ** 31; },
    notes: [
      'The greatest length is 4. Two subsequences have it: 1, 3, 5, 7 and 1, 3, 4, 7. They cannot use both 5 and 4, because the smaller 4 comes later.',
      'Equal values cannot follow each other, so the greatest length is 1. Each of the three positions gives one such subsequence.',
      'The greatest length is 4. Three subsequences have it: 1, 2, 4, 5 and 1, 2, 3, 5 and 1, 2, 3, 4.',
    ],
  },
  ask: 'Count how many strictly increasing subsequences of an array have the longest possible length. Two subsequences are different when they use different positions, even if the values are equal.',
  signals: ['It is the longest increasing subsequence question, but it asks "how many" and not "how long".', 'A count must travel together with a best value.'],
  hints: ['For the plain length question you keep, for each index, the best length ending there. What else must you keep to count them?', 'Keep a second number per index: how many increasing subsequences of that best length end there.', 'For each i, look at every earlier j with a smaller value. A longer length replaces the count with the count of j. An equal length adds the count of j.'],
  idea: 'Take a longest subsequence that ends at i and remove its last value. What stays ends at an earlier j with a smaller value. It is a longest one for j, or a longer one there would make the one at i longer too. So the count at i is the sum of the counts of all j that give the best length. A subsequence has only one last place and only one place before it, so none is counted twice.',
  steps: ['Give every index len = 1 and cnt = 1: the value alone.', 'For each i, look at every j before i with nums[j] < nums[i].', 'If len[j] + 1 is larger than len[i], set len[i] to it and copy cnt[j] into cnt[i].', 'If len[j] + 1 equals len[i], add cnt[j] to cnt[i].', 'After the j loop, compare len[i] with best: a larger one restarts the answer at cnt[i], an equal one adds cnt[i].'],
  key: 'For each value, keep the longest length that ends there and in how many ways.',
  recap: ['Start: every value alone has length 1 and 1 way.', 'Look at all smaller values before it: can they make it longer?', 'Longer than before: take the new length and copy the ways.', 'Same length: add the ways.', 'At the end: add up the ways of all values that have the longest length.'],
  cx: 'O(n²) time: each value looks at every value before it. O(n) space: a length and a count for each index.',
  traps: ['Adding cnt[j] when a longer length is found. A longer length makes the old count useless: replace it.', 'Adding 1 in place of cnt[j]. Many subsequences can end at j, and each one extends to i.', 'Returning the count of only one index. Several indexes can end a longest subsequence.', 'Letting a value follow an equal one, with nums[j] <= nums[i]. Then 2, 2, 2 gives 1 and not 3, because all three values seem to form one subsequence.'],
  follow: 'An O(n log n) answer exists with a segment tree or a Fenwick tree over the values that stores a length and count pair. Say the O(n²) one first.',
  fn: 'findNumberOfLIS',
  code: [
    'function findNumberOfLIS(nums) {',
    '  const n = nums.length;',
    '  const len = new Array(n).fill(1);   // len[i]: longest increasing subsequence ending at i',
    '  const cnt = new Array(n).fill(1);   // cnt[i]: how many of that length end at i',
    '  let best = 0, ans = 0;',
    '  for (let i = 0; i < n; i++) {',
    '    for (let j = 0; j < i; j++) {',
    '      if (nums[j] >= nums[i]) continue;      // nums[i] cannot follow nums[j]',
    '      if (len[j] + 1 > len[i]) {             // longer: start the count again',
    '        len[i] = len[j] + 1;',
    '        cnt[i] = cnt[j];',
    '      } else if (len[j] + 1 === len[i]) {    // same length: more ways',
    '        cnt[i] += cnt[j];',
    '      }',
    '    }',
    '    if (len[i] > best) { best = len[i]; ans = cnt[i]; }',
    '    else if (len[i] === best) ans += cnt[i];',
    '  }',
    '  return ans;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 3, 5, 4, 7] }, { nums: [2, 2, 2] }, { nums: [1, 2, 4, 3, 5, 4] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), 1, 6) }),
  tests: [[{ nums: [1, 3, 5, 4, 7] }, 2], [{ nums: [2, 2, 2, 2, 2] }, 5], [{ nums: [4] }, 1], [{ nums: [] }, 0], [{ nums: [1, 2, 4, 3, 5, 4] }, 3], [{ nums: [3, 2, 1] }, 3], [{ nums: [1, 1, 2, 2] }, 4]],
  brute: d => { const a = d.nums, byLen = {}; let top = 0; for (let m = 1; m < (1 << a.length); m++) { let last = -Infinity, size = 0, ok = true; for (let k = 0; k < a.length && ok; k++) if (m & (1 << k)) { if (a[k] <= last) ok = false; last = a[k]; size++; } if (!ok) continue; byLen[size] = (byLen[size] || 0) + 1; top = Math.max(top, size); } return top ? byLen[top] : 0; },
  run(d) {
    const a = d.nums, n = a.length, F = [], s = rec(F), len = new Array(n).fill(1), cnt = new Array(n).fill(1); let best = 0, ans = 0;
    const show = (i, j) => (n ? [A('nums', a, { cls: k => (k === i ? 'on' : k === j ? 'r2' : ''), ptrs: (i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : []).concat(j >= 0 ? [{ n: 'j', i: j, c: 'p2' }] : []) }), A('len[k]: longest increasing subsequence ending at k', len, { cls: k => (k === i ? 'on' : k === j ? 'r2' : best && len[k] === best && k < i ? 'hit' : '') }), A('cnt[k]: how many of that length end at k', cnt, { cls: k => (k === i ? 'on' : k === j ? 'r2' : best && len[k] === best && k < i ? 'hit' : '') })] : [L('nums', ['empty'])]);
    const vars = (i, j) => [['i', i]].concat(j >= 0 ? [['j', j]] : [], [['best', best], ['ans', ans]]);
    s(5, n ? 'Every value alone is an increasing subsequence of length 1. So each index starts with len = 1 and cnt = 1.' : 'The array is empty. best and ans start at 0.', show(-1, -1), [['best', 0], ['ans', 0]]);
    for (let i = 0; i < n; i++) {
      s(6, i ? `i = ${i}, value ${a[i]}. Look at every earlier index j. Can ${a[i]} follow nums[j]?` : `i = 0, value ${a[0]}. No index comes before it, so len[0] = 1 and cnt[0] = 1 stay.`, show(i, -1), vars(i, -1));
      for (let j = 0; j < i; j++) {
        if (a[j] >= a[i]) { s(8, `nums[${j}] = ${a[j]} is not smaller than nums[${i}] = ${a[i]}. ${a[i]} cannot follow it, so skip j = ${j}.`, show(i, j), vars(i, j)); continue; }
        const cand = len[j] + 1, old = len[i], oldCnt = cnt[i];
        const opts = ['Longer: len[i] grows, cnt[i] = cnt[j]', 'Same length: cnt[i] += cnt[j]', 'Shorter: nothing changes'], which = cand > old ? 0 : cand === old ? 1 : 2;
        const ask = { ask: { q: `nums[${j}] = ${a[j]} < nums[${i}] = ${a[i]}. Going through j gives length ${cand}. len[${i}] is ${old} now. What happens?`, right: opts[which], wrong: opts.filter((_, k) => k !== which) } };
        if (cand > old) {
          len[i] = cand; cnt[i] = cnt[j];
          s(11, `${a[j]} < ${a[i]}. Through j = ${j} the length is ${len[j]} + 1 = ${cand}, longer than ${old}. So len[${i}] = ${cand}, and the count starts again: cnt[${i}] = cnt[${j}] = ${cnt[j]}.`, show(i, j), vars(i, j), old > 1 || which ? ask : null);
        } else if (cand === old) {
          cnt[i] += cnt[j];
          s(13, `${a[j]} < ${a[i]}. Through j = ${j} the length is ${cand}, the same as len[${i}]. These are more ways: cnt[${i}] = ${oldCnt} + ${cnt[j]} = ${cnt[i]}.`, show(i, j), vars(i, j), old > 1 || which ? ask : null);
        } else {
          s(12, `${a[j]} < ${a[i]}, but through j = ${j} the length is only ${cand}. len[${i}] is already ${old}, so nothing changes.`, show(i, j), vars(i, j), old > 1 || which ? ask : null);
        }
      }
      if (len[i] > best) {
        best = len[i]; ans = cnt[i];
        s(16, `len[${i}] = ${len[i]} is a new longest length. best = ${best}, and the answer starts again at cnt[${i}] = ${ans}.`, show(i, -1), vars(i, -1));
      } else if (len[i] === best) {
        ans += cnt[i];
        s(17, `len[${i}] = ${len[i]} equals best. Add its ${plural(cnt[i], 'subsequence')}: ans = ${ans - cnt[i]} + ${cnt[i]} = ${ans}.`, show(i, -1), vars(i, -1));
      } else {
        s(17, `len[${i}] = ${len[i]} is shorter than best = ${best}. ans stays ${ans}.`, show(i, -1), vars(i, -1));
      }
    }
    s(19, n ? `The longest length is ${best}, and ${plural(ans, 'increasing subsequence')} of that length ${ans === 1 ? 'exists' : 'exist'}. Answer: ${ans}.` : 'No values, so there is no subsequence. Answer: 0.', show(n, -1), [['best', best], ['answer', ans]], { end: true });
    F.res = ans; return F;
  },
});
})();
