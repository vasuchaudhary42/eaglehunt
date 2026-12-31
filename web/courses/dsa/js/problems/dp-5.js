// Dynamic programming, part 5: stock problems as states, interval DP, and Kadane.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/dp-5.js
(() => {
const fm = v => (v === -Infinity ? '−∞' : v === Infinity ? '∞' : v);
// A negative number after + or × is easier to read in brackets: 1 + (-3).
const sg = v => (v < 0 ? `(${v})` : v);
// Options for a Predict question: all different, and none equal to the right one.
const opts = (q, right, list) => { const r = String(right), wrong = [...new Set(list.map(String))].filter(x => x !== r).slice(0, 2); return { ask: { q, right: r, wrong: wrong.length ? wrong : ['None of these'] } }; };
// The last frame. If the run had no question yet, ask for the returned value here.
const endAsk = (F, res) => Object.assign({ end: true }, F.some(f => f.ask) ? {} : opts('The loop is over. What is returned?', res, [res + 1, res - 1]));

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 309, anim: 'cooldown',
  full: {
    text: [
      'You know the price of a share for each day. You may trade as often as you like. A trade means buying one share on some day and selling it on a later day.',
      'You may not hold two shares at once: a share must be sold before the next one is bought. If no trade makes money, do nothing and return 0.',
      'There is one more rule: on the day directly after a sale you may not buy. If you sell on day i, the next purchase can be on day i + 2 at the earliest.',
      'Return the largest total profit.',
    ],
    input: [['prices', 'number[]', 'the price of one share on each day, in order of the days']],
    output: ['number', 'the largest total profit under these rules'],
    limits: ['1 ≤ prices.length ≤ 5000', '0 ≤ prices[i] ≤ 1000'],
    fits: d => d.p.length >= 1 && d.p.length <= 5000 && d.p.every(v => Number.isInteger(v) && v >= 0 && v <= 1000),
    notes: [
      'Buy at 1 and sell at 2. The next day, with price 3, is the waiting day. Then buy at 0 and sell at 2. The profit is 1 + 2 = 3.',
      'Buy at 1 and sell at 7 for a profit of 6. Selling at 3 in between forces you to wait on the day with price 2, and the total is then only 5.',
      'There is only one day, so nothing can be sold later.',
    ],
  },
  ask: 'You know the share price for each day. You may buy and sell as often as you like, holding one share at most. After each sale you must wait one day before buying again. Return the largest profit.',
  signals: ['Buy and sell many times, with a rule about what you may do the day after an action.', 'What you may do today depends only on a small "state" you are in, not on the full history.'],
  hints: ['At the end of a day, what do you need to know about the past to decide tomorrow? It is very little.', 'There are three situations: you hold a share, you sold today, or you hold nothing and are free to buy. Keep the best profit for each.', 'Each day compute hold = max(hold, rest − price), sold = hold + price and rest = max(rest, sold), all from yesterday’s values. Return max(sold, rest).'],
  idea: 'Two histories that end in the same state have the same future choices. So only the best profit for each state matters. The cooldown is built into the states: a buy can only come from "rest", and "sold" must pass through "rest" first.',
  steps: ['Start with hold = −∞, sold = 0 and rest = 0.', 'For each price, compute the new hold: the better of keep holding, or buy from rest.', 'Compute the new sold: yesterday’s hold plus the price.', 'Compute the new rest: the larger of yesterday’s rest and yesterday’s sold.', 'Replace all three values at once.', 'Return the larger of sold and rest.'],
  key: 'Each day you are in one of three states: holding a share, just sold, or resting.',
  recap: ['Holding: you held before, or you buy today after a rest.', 'Just sold: you held yesterday and sell at today’s price.', 'Resting: you rested before, or you sold yesterday.', 'Update all three from the old values: at the end, return the larger of sold and resting.'],
  cx: 'O(n) time: three small updates for each day. O(1) space: only the three values of yesterday are kept.',
  traps: ['Letting rest read the new value of sold. The money is then free one day too early, and the waiting day is lost: 1, 2, 3, 0, 2 gives 4, not 3.', 'Buying with the larger of sold and rest. That spends yesterday’s sale on the waiting day, and 1, 2, 3, 0, 2 gives 4 again.', 'Starting hold at 0. You cannot hold a share before the first day, so it must be −∞.', 'Returning only sold. When the best sale was on an earlier day, its money is in rest: 1, 3, 2 gives 1, not 2.'],
  follow: 'With a fee and no cooldown (714) two states are enough: cash and hold. With at most k trades (188) each state also counts the trades.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 188,
  full: {
    text: [
      'You know the price of a share for each day, and you get a number k. You may make at most k trades. A trade means buying one share on some day and selling it on a later day. The profit of a trade is the selling price minus the buying price.',
      'You may not hold two shares at once: a share must be sold before the next one is bought. If no trade makes money, do nothing and return 0. You do not have to use all k trades.',
      'You may sell a share and buy again on the same day. Return the largest total profit.',
    ],
    input: [['k', 'number', 'the largest number of trades you may make'], ['prices', 'number[]', 'the price of one share on each day, in order of the days']],
    output: ['number', 'the largest total profit with at most k trades'],
    limits: ['1 ≤ k ≤ 100', '1 ≤ prices.length ≤ 1000', '0 ≤ prices[i] ≤ 1000'],
    fits: d => Number.isInteger(d.k) && d.k >= 1 && d.k <= 100 && d.prices.length >= 1 && d.prices.length <= 1000 && d.prices.every(v => Number.isInteger(v) && v >= 0 && v <= 1000),
    notes: [
      'Buy at 2 and sell at 6, then buy at 0 and sell at 3. The profit is 4 + 3 = 7.',
      'Buy at 2 and sell at 4 for a profit of 2. After that the price only falls, so the second trade is not used.',
      'Only one trade is allowed. Buying at 1 and selling at 5 gives 4.',
    ],
  },
  ask: 'You know the share price for each day. You may complete at most k trades. A trade is one buy and one later sale, and you hold one share at most. Return the largest total profit.',
  signals: ['A stock problem with a limit on the number of trades.', 'The state is small: how many trades you have used, and whether you hold a share now.'],
  hints: ['With one trade you track the cheapest buy so far. What extra thing must you know when a second trade is allowed?', 'For each trade number j keep two values: the best cash while holding share j, and the best cash after selling it. Share j is bought with the cash left after sale j − 1.', 'For each price p and each j from 1 to k: buy[j] = max(buy[j], sell[j − 1] − p), then sell[j] = max(sell[j], buy[j] + p). Return sell[k].'],
  idea: 'Only two facts about the past matter: how many trades are used, and whether a share is held. For each such state we keep the best cash so far. A new price can only keep a state as it is, or move one step along the chain: sale j − 1, buy j, sale j.',
  steps: ['Make buy[0..k] filled with −∞ and sell[0..k] filled with 0.', 'For each price p, go through j = 1 to k.', 'buy[j] is the better of: keep it, or buy now with the cash after sale j − 1.', 'sell[j] is the better of: keep it, or sell share j now.', 'Return sell[k]. It covers fewer trades too, because a trade within one day adds 0.'],
  key: 'Keep two numbers for each trade: the money after its buy and after its sale. Each buy is paid from the sale before it.',
  recap: ['Keep two lists: the most money after each buy and after each sell.', 'For each price: go through the trades from 1 to k.', 'Buy number j: money after sale j − 1, minus the price.', 'Sell number j: money after buy j, plus the price. Return the last sale.'],
  cx: 'O(n · k) time: each of the n prices updates all k trade numbers. O(k) space: one buy value and one sell value for each trade.',
  traps: ['Starting buy at 0. Holding a share before any day is impossible, so it must be −∞. With 0, k = 1 and the single price 5 give 5, not 0.', 'Reading buy[j − 1] instead of sell[j − 1] when buying. buy[0] is −∞, so no share is ever bought, and the answer is always 0.', 'Adding up the k largest daily rises. A trade can last many days: for k = 1 and prices 1, 2, 3 this gives 1, not 2.'],
  follow: 'With n days, a limit k of n / 2 or more never matters, because a useful trade needs two days of its own. Then add up every rise from one day to the next in O(n). With k = 2 this is problem 123.',
  fn: 'maxProfit',
  code: [
    'function maxProfit(k, prices) {',
    '  const buy = new Array(k + 1).fill(-Infinity);   // best cash while holding share j',
    '  const sell = new Array(k + 1).fill(0);          // best cash with at most j sales',
    '  for (const p of prices) {',
    '    for (let j = 1; j <= k; j++) {',
    '      buy[j] = Math.max(buy[j], sell[j - 1] - p);   // keep, or buy share j today',
    '      sell[j] = Math.max(sell[j], buy[j] + p);      // keep, or sell share j today',
    '    }',
    '  }',
    '  return sell[k];',
    '}',
  ],
  call: (f, d) => f(d.k, d.prices),
  presets: [{ k: 2, prices: [3, 2, 6, 5, 0, 3] }, { k: 2, prices: [2, 4, 1] }, { k: 1, prices: [7, 1, 5, 3] }],
  gen: () => ({ k: 1 + Math.floor(Math.random() * 3), prices: R(1 + Math.floor(Math.random() * 6), 0, 9) }),
  tests: [[{ k: 2, prices: [2, 4, 1] }, 2], [{ k: 2, prices: [3, 2, 6, 5, 0, 3] }, 7], [{ k: 1, prices: [5] }, 0], [{ k: 2, prices: [1, 2, 3, 4, 5] }, 4], [{ k: 1, prices: [7, 1, 5, 3, 6, 4] }, 5], [{ k: 3, prices: [5, 4, 3] }, 0]],
  // Try every choice on every day: skip, buy (if free and trades remain) or sell (if holding).
  brute: d => { const P = d.prices; const go = (i, holding, left) => { if (i === P.length) return 0; let best = go(i + 1, holding, left); if (holding) best = Math.max(best, P[i] + go(i + 1, false, left)); else if (left > 0) best = Math.max(best, -P[i] + go(i + 1, true, left - 1)); return best; }; return go(0, false, d.k); },
  run(d) {
    const k = d.k, P = d.prices, F = [], s = rec(F), buy = new Array(k + 1).fill(-Infinity), sell = new Array(k + 1).fill(0);
    let asked = 0;
    const show = (i, row, j) => [
      B('prices', P, { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 ? [{ n: 'p', i, c: 'p1' }] : [] }),
      G('best cash for each trade number j', [buy, sell].map((arr, r) => arr.map((v, c) => ({ v: fm(v), c: r === row && c === j ? 'on' : (row === 0 && r === 1 && c === j - 1) || (row === 1 && r === 0 && c === j) ? 'r2' : '' }))), { rh: ['buy', 'sell'], ch: buy.map((_, c) => 'j=' + c) }),
    ];
    s(3, `sell[j] is the best cash with at most j sales, so it is 0 before any day. buy[j] is the best cash while holding share j. That is not possible yet, so it is −∞.`, show(-1, -1, -1), [['k', k]]);
    P.forEach((p, i) => {
      s(4, `Day ${i}: the price is ${p}. ${k === 1 ? 'Update trade number 1, the only one.' : `Update every trade number from 1 to ${k}.`}`, show(i, -1, -1), [['p', p]]);
      for (let j = 1; j <= k; j++) {
        const oldB = buy[j], cand = sell[j - 1] - p;
        buy[j] = Math.max(oldB, cand);
        s(6, `Buying share ${j} today leaves sell[${j - 1}] − ${p} = ${cand}. ${cand > oldB ? `That beats ${fm(oldB)}, so buy[${j}] = ${cand}.` : `That does not beat ${fm(oldB)}, so buy[${j}] stays ${fm(oldB)}.`}`, show(i, 0, j), [['p', p], ['j', j], [`buy[${j}]`, fm(buy[j])]]);
        const oldS = sell[j], c2 = buy[j] + p, up = c2 > oldS;
        sell[j] = Math.max(oldS, c2);
        const q = (up && asked === 0) || (!up && asked === 1) ? (asked++, opts(`The price is ${p}. Selling share ${j} gives buy[${j}] + ${p} = ${c2}. sell[${j}] is ${oldS} now. What happens?`, up ? `sell[${j}] becomes ${c2}` : `sell[${j}] stays ${oldS}`, [`sell[${j}] becomes ${c2}`, `sell[${j}] stays ${oldS}`].concat(oldS !== 0 && c2 !== 0 ? [`sell[${j}] becomes ${oldS + c2}`] : []))) : {};
        s(7, `Selling share ${j} today gives buy[${j}] + ${p} = ${c2}. ${up ? `That beats ${oldS}, so sell[${j}] = ${c2}.` : `That does not beat ${oldS}, so sell[${j}] stays ${oldS}.`}`, show(i, 1, j), [['p', p], ['j', j], [`sell[${j}]`, sell[j]]], q);
      }
    });
    const res = sell[k];
    s(10, `All prices are done. The best profit with at most ${k} trade${k === 1 ? '' : 's'} is sell[${k}] = ${res}.`, [B('prices', P, { cls: () => 'pre' }), G('best cash for each trade number j', [buy, sell].map((arr, r) => arr.map((v, c) => ({ v: fm(v), c: r === 1 && c === k ? 'hit' : '' }))), { rh: ['buy', 'sell'], ch: buy.map((_, c) => 'j=' + c) })], [['answer', res]], endAsk(F, res));
    F.res = res; return F;
  },
});

DSA.problem({
  num: 312,
  full: {
    text: [
      'Balloons hang in a row, and each one has a number on it. You burst all of them, one after another, in an order that you choose.',
      'When you burst a balloon, you earn coins. Multiply three numbers: the one on the left neighbour, the one on the balloon itself, and the one on the right neighbour. If there is no balloon on a side, use 1 for that side.',
      'A burst balloon is gone, and the balloons on its left and right become neighbours. So the order changes what you earn.',
      'Return the largest total number of coins. With no balloons, return 0.',
    ],
    input: [['nums', 'number[]', 'the numbers on the balloons, from left to right']],
    output: ['number', 'the largest total you can earn by bursting all balloons'],
    limits: ['0 ≤ nums.length ≤ 300', '0 ≤ nums[i] ≤ 100'],
    fits: d => d.nums.length <= 300 && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= 100),
    notes: [
      'Burst the 1 first: 3 × 1 × 5 = 15. Then the 3: 1 × 3 × 5 = 15. Then the 5: 1 × 5 × 1 = 5. The total is 35.',
      'Burst them in the order 1, 5, 3, 8. That earns 3 × 1 × 5 = 15, 3 × 5 × 8 = 120, 1 × 3 × 8 = 24 and 8. The total is 167.',
      'Burst the 1 first: 1 × 1 × 5 = 5. Then the 5 earns 5, for a total of 10. The other order earns 5 + 1 = 6.',
    ],
  },
  ask: 'Each balloon has a number. Bursting one earns its number times the numbers of its two current neighbours. A missing neighbour counts as 1. The neighbours then become adjacent. Return the most coins you can earn by bursting all balloons.',
  signals: ['Removing an item changes who the neighbours are, so the order matters.', 'A small n, around 300, which allows an O(n³) answer over ranges.'],
  hints: ['Choosing the first balloon to burst joins the two sides, so they are not separate problems. What if you choose the last one instead?', 'The balloon that bursts last in a range is still there while both sides are cleared. So it keeps the two sides apart, and its own neighbours are the two borders of the range.', 'Add a 1 at both ends. Let dp[l][r] be the best coins from bursting everything strictly between l and r. Try each k between them as the last: dp[l][k] + a[l]·a[k]·a[r] + dp[k][r].'],
  idea: 'Fix the balloon k that bursts last between two borders l and r. Everything else in between is gone by then, so k earns a[l] · a[k] · a[r]. Before that, k stood between the two sides the whole time, so each side is its own smaller range problem.',
  steps: ['Build a = [1, …nums, 1]. The two 1s are borders that never burst.', 'dp[l][r] = best coins from bursting all balloons strictly between l and r. Neighbours give 0.', 'Fill by growing distance r − l, starting at 2.', 'For each range try every k between l and r as the last balloon.', 'Keep the best of dp[l][k] + a[l] · a[k] · a[r] + dp[k][r].', 'Return dp[0][last], where last is the final index of a. That range lies between the two added 1s.'],
  key: 'Ask which balloon bursts last. It splits the range into two separate parts.',
  recap: ['Add a 1 at both ends: these borders never burst.', 'Solve short ranges first: a range without balloons gives 0.', 'Try each balloon as the last one: it earns itself times the two borders.', 'Add the best of the left part and of the right part: keep the largest.'],
  cx: 'O(n³) time: n balloons give about n² / 2 ranges, with up to n choices of the last balloon in each. O(n²) space: one cell for each range.',
  traps: ['Choosing the first balloon to burst in a range. The two sides then touch each other and are not separate.', 'Multiplying by a[k − 1] and a[k + 1]. When k bursts last, its neighbours are the borders a[l] and a[r].', 'Filling the table row by row from the top. dp[k][r] stands in a lower row and is still 0 then. For 3, 1, 5 the code returns 20, not 35.', 'Forgetting the two extra 1s. The first and the last balloon then act as borders and never burst: 3, 1, 5 gives 15, not 35.'],
  follow: 'A table over ranges also solves two relatives. In matrix chain multiplication you choose the last product. In Minimum Cost to Cut a Stick (1547) you choose the first cut. A top-down version with a memo table is also accepted.',
  fn: 'maxCoins',
  code: [
    'function maxCoins(nums) {',
    '  const a = [1, ...nums, 1], n = a.length;',
    '  const dp = Array.from({ length: n }, () => new Array(n).fill(0));',
    '  for (let len = 2; len < n; len++) {          // distance between the borders',
    '    for (let l = 0; l + len < n; l++) {',
    '      const r = l + len;',
    '      for (let k = l + 1; k < r; k++) {        // k bursts LAST between l and r',
    '        const coins = dp[l][k] + a[l] * a[k] * a[r] + dp[k][r];',
    '        dp[l][r] = Math.max(dp[l][r], coins);',
    '      }',
    '    }',
    '  }',
    '  return dp[0][n - 1];',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [3, 1, 5] }, { nums: [3, 1, 5, 8] }, { nums: [1, 5] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 4), 0, 6) }),
  tests: [[{ nums: [3, 1, 5, 8] }, 167], [{ nums: [1, 5] }, 10], [{ nums: [5] }, 5], [{ nums: [2, 3] }, 9], [{ nums: [0] }, 0], [{ nums: [] }, 0], [{ nums: [3, 1, 5] }, 35]],
  // Try every order of bursting, one balloon at a time, on the real shrinking array.
  brute: d => { const go = arr => { let best = 0; for (let i = 0; i < arr.length; i++) { const gain = (i > 0 ? arr[i - 1] : 1) * arr[i] * (i + 1 < arr.length ? arr[i + 1] : 1); best = Math.max(best, gain + go(arr.slice(0, i).concat(arr.slice(i + 1)))); } return best; }; return go(d.nums); },
  run(d) {
    const a = [1, ...d.nums, 1], n = a.length, F = [], s = rec(F), dp = Array.from({ length: n }, () => new Array(n).fill(0)), idx = a.map((_, i) => String(i));
    let asked = 0;
    const show = (l, r, k, done) => [
      A('a (a 1 is added at both ends)', a, { cls: i => (i === l || i === r ? 'r2' : i === k ? 'on' : i > l && i < r ? 'sel' : ''), ptrs: l < 0 ? [] : [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }].concat(k >= 0 ? [{ n: 'k', i: k, c: 'p3' }] : []) }),
      G('dp[l][r]: best coins from bursting everything between l and r (row l, column r)', dp.map((row, i) => row.map((v, j) => ({ v: j > i ? v : '·', c: done && i === 0 && j === n - 1 ? 'hit' : i === l && j === r ? 'on' : k >= 0 && ((i === l && j === k) || (i === k && j === r)) ? 'r2' : '' }))), { rh: idx, ch: idx }),
    ];
    s(2, `Add a 1 at each end: a = [${a.join(', ')}]. The two 1s are borders. They never burst, so the first and last balloon need no special case.`, show(-1, -1, -1), [['n', n]]);
    s(3, 'dp[l][r] will hold the best coins from bursting every balloon strictly between l and r. All start at 0. Neighbours have nothing between them, so they stay 0.', show(-1, -1, -1), [['n', n]]);
    for (let len = 2; len < n; len++) {
      for (let l = 0; l + len < n; l++) {
        const r = l + len;
        s(6, `Borders l = ${l} and r = ${r}. ${len === 2 ? `Only index ${l + 1} (value ${a[l + 1]}) is between them, so it must burst last.` : `Between them are [${a.slice(l + 1, r).join(', ')}]. Try each of them as the last one to burst.`}`, show(l, r, -1), [['len', len], ['l', l], ['r', r]]);
        let q = {};
        if (len === 3 && asked < 2) {
          const c1 = dp[l][l + 1] + a[l] * a[l + 1] * a[r] + dp[l + 1][r], c2 = dp[l][l + 2] + a[l] * a[l + 2] * a[r] + dp[l + 2][r];
          const n1 = `Index ${l + 1} (value ${a[l + 1]})`, n2 = `Index ${l + 2} (value ${a[l + 2]})`;
          if (c1 !== c2) { asked++; q = opts(`Borders are a[${l}] = ${a[l]} and a[${r}] = ${a[r]}. Between them are ${a[l + 1]} and ${a[l + 2]}. Which one should burst last?`, c1 > c2 ? n1 : n2, [n1, n2, 'It makes no difference']); }
        }
        for (let k = l + 1; k < r; k++) {
          const own = a[l] * a[k] * a[r], coins = dp[l][k] + own + dp[k][r], old = dp[l][r];
          dp[l][r] = Math.max(old, coins);
          s(9, `If index ${k} bursts last, it earns ${a[l]} × ${a[k]} × ${a[r]} = ${own}. Add dp[${l}][${k}] = ${dp[l][k]} and dp[${k}][${r}] = ${dp[k][r]}: ${coins}. ${coins > old ? `dp[${l}][${r}] = ${coins}.` : `Not better than ${old}.`}`, show(l, r, k), [['l', l], ['r', r], ['k', k], ['coins', coins], [`dp[${l}][${r}]`, dp[l][r]]], k === l + 1 ? q : {});
        }
      }
    }
    const res = dp[0][n - 1];
    s(13, `dp[0][${n - 1}] covers everything between the two added 1s, which is every balloon. The most coins are ${res}.`, show(-1, -1, -1, true), [['answer', res]], endAsk(F, res));
    F.res = res; return F;
  },
});

DSA.problem({
  num: 714,
  full: {
    text: [
      'You know the price of a share for each day. You may trade as often as you like. A trade means buying one share on some day and selling it on a later day.',
      'Every completed trade costs a fixed fee. You pay it once per trade, not once for buying and again for selling. So a trade earns the selling price minus the buying price minus the fee.',
      'You may not hold two shares at once: a share must be sold before the next one is bought. If no trade makes money, do nothing and return 0.',
      'Return the largest total profit after all fees.',
    ],
    input: [['prices', 'number[]', 'the price of one share on each day, in order of the days'], ['fee', 'number', 'the cost of one completed trade']],
    output: ['number', 'the largest total profit after paying the fees'],
    limits: ['1 ≤ prices.length ≤ 50 000', '1 ≤ prices[i] < 50 000', '0 ≤ fee < 50 000'],
    fits: d => d.prices.length >= 1 && d.prices.length <= 50000 && d.prices.every(v => Number.isInteger(v) && v >= 1 && v < 50000) && Number.isInteger(d.fee) && d.fee >= 0 && d.fee < 50000,
    notes: [
      'Buy at 1 and sell at 8, which earns 8 − 1 − 2 = 5. Buy at 4 and sell at 9, which earns 9 − 4 − 2 = 3. The total is 8.',
      'Buy at 1 and sell at 10: 10 − 1 − 3 = 6. Selling at 7 and buying back at 5 would pay the fee twice and earn only 3 + 2 = 5.',
      'The price never rises by more than 1, and the fee is 2. Every trade would lose money, so do nothing.',
    ],
  },
  ask: 'You know the share price for each day. You may buy and sell as often as you like, holding one share at most. Every completed trade costs a fixed fee. Return the largest profit.',
  signals: ['Any number of trades, but each one has a cost.', 'Each day you are in one of two states: holding a share, or holding only cash.'],
  hints: ['Without a fee you take every rise. Why can that lose money when each trade costs something?', 'At the end of each day keep two numbers: the best profit with no share in hand, and the best profit with one share in hand.', 'For each price p: cash = max(cash, hold + p − fee), then hold = max(hold, cash − p). Start with cash = 0 and hold = −∞. Return cash.'],
  idea: 'The future depends only on whether you hold a share, not on how you got there. So the best profit for each of the two states is all you need to carry. Each day a state either stays, or the other state moves into it by one sale or one buy.',
  steps: ['Start with cash = 0 and hold = −∞.', 'For each price, cash is the better of: keep it, or sell the held share and pay the fee.', 'hold is the better of: keep it, or buy today with the cash.', 'Return cash.'],
  key: 'Each day you either hold a share or you do not. Keep the best money for both.',
  recap: ['Start: 0 without a share. Holding is not possible yet, so it is minus infinity.', 'Without a share: stay, or sell today and pay the fee.', 'With a share: stay, or buy today.', 'At the end: return the money without a share.'],
  cx: 'O(n) time: two updates for each price. O(1) space: only cash and hold are kept.',
  traps: ['Charging the fee on both the buy and the sale. One trade pays it once.', 'Taking every small rise, as in the problem without a fee. A rise smaller than the fee loses money.', 'Starting hold at 0 instead of −∞. That allows a sale without a share.', 'Comparing the fee with each daily rise on its own. With prices 1, 2, 3, 4 and fee 2, no single rise pays. But holding from 1 to 4 earns 1.'],
  follow: 'Is it safe that hold uses the new cash from the same day? Yes. Selling and buying back on one day only loses the fee, so it never wins. A greedy version exists too, but the two states are easier to explain.',
  fn: 'maxProfit',
  code: [
    'function maxProfit(prices, fee) {',
    '  let cash = 0, hold = -Infinity;   // best profit without a share, and with one',
    '  for (const p of prices) {',
    '    cash = Math.max(cash, hold + p - fee);   // keep the cash, or sell today',
    '    hold = Math.max(hold, cash - p);         // keep the share, or buy today',
    '  }',
    '  return cash;',
    '}',
  ],
  call: (f, d) => f(d.prices, d.fee),
  presets: [{ prices: [1, 3, 2, 8, 4, 9], fee: 2 }, { prices: [1, 3, 7, 5, 10, 3], fee: 3 }, { prices: [4, 5, 4, 5], fee: 2 }],
  gen: () => ({ prices: R(1 + Math.floor(Math.random() * 7), 1, 9), fee: 1 + Math.floor(Math.random() * 3) }),
  tests: [[{ prices: [1, 3, 2, 8, 4, 9], fee: 2 }, 8], [{ prices: [1, 3, 7, 5, 10, 3], fee: 3 }, 6], [{ prices: [5], fee: 1 }, 0], [{ prices: [4, 3, 2], fee: 1 }, 0], [{ prices: [1, 5], fee: 0 }, 4], [{ prices: [4, 5, 4, 5], fee: 2 }, 0]],
  // Try every choice on every day: do nothing, buy (if free) or sell and pay the fee (if holding).
  brute: d => { const P = d.prices; const go = (i, holding) => { if (i === P.length) return 0; const skip = go(i + 1, holding); return Math.max(skip, holding ? P[i] - d.fee + go(i + 1, false) : -P[i] + go(i + 1, true)); }; return go(0, false); },
  run(d) {
    const P = d.prices, fee = d.fee, F = [], s = rec(F), C = [], H = [];
    let cash = 0, hold = -Infinity, askedYes = false, askedNo = false;
    const show = (i, row) => [
      B('prices', P, { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 && i < P.length ? [{ n: 'p', i, c: 'p1' }] : [] }),
      G('best profit in each state at the end of each day', [C, H].map((arr, r) => P.map((_, c) => ({ v: c < arr.length ? fm(arr[c]) : '', c: c === i && r === row ? 'on' : c === i - 1 && c < arr.length ? 'r2' : '' }))), { rh: ['cash', 'hold'], ch: P.map((_, c) => 'day ' + c) }),
    ];
    s(2, `cash is the best profit with no share in hand: 0 at the start. hold is the best profit with a share in hand. That is not possible yet, so it is −∞. The fee is ${fee}.`, show(-1, -1), [['cash', cash], ['hold', fm(hold)], ['fee', fee]]);
    P.forEach((p, i) => {
      const oldC = cash, sellNow = hold + p - fee, up = sellNow > oldC;
      let q = {};
      if (hold !== -Infinity && sellNow !== oldC && (up ? !askedYes : !askedNo)) { if (up) askedYes = true; else askedNo = true; q = opts(`The price is ${p} and the fee is ${fee}. Selling gives hold + ${p} − ${fee} = ${sellNow}. cash is ${oldC}. Sell today?`, up ? `Yes, cash becomes ${sellNow}` : `No, cash stays ${oldC}`, [`Yes, cash becomes ${sellNow}`, `No, cash stays ${oldC}`].concat(sellNow + fee !== oldC ? [`Yes, cash becomes ${sellNow + fee}`] : [])); }
      cash = Math.max(oldC, sellNow); C.push(cash);
      s(4, hold === -Infinity ? `Day ${i}, price ${p}. No share is held yet, so there is nothing to sell. cash stays ${cash}.` : `Day ${i}, price ${p}. Selling gives ${hold} + ${p} − ${fee} = ${sellNow}. ${up ? `That beats ${oldC}, so cash = ${sellNow}.` : `That does not beat ${oldC}, so cash stays ${oldC}.`}`, show(i, 0), [['p', p], ['cash', cash], ['hold', fm(hold)]], q);
      const oldH = hold, buyNow = cash - p;
      hold = Math.max(oldH, buyNow); H.push(hold);
      s(5, `Buying at ${p} leaves ${cash} − ${p} = ${buyNow}. ${buyNow > oldH ? `That beats ${fm(oldH)}, so hold = ${buyNow}.` : `That does not beat ${oldH}, so hold stays ${oldH}.`}`, show(i, 1), [['p', p], ['cash', cash], ['hold', fm(hold)]]);
    });
    s(7, `All prices are done. The answer is cash = ${cash}. A share still in hand has only cost money, so hold is never the answer.`, [B('prices', P, { cls: () => 'pre' }), G('best profit in each state at the end of each day', [C, H].map((arr, r) => arr.map((v, c) => ({ v: fm(v), c: r === 0 && c === P.length - 1 ? 'hit' : '' }))), { rh: ['cash', 'hold'], ch: P.map((_, c) => 'day ' + c) })], [['answer', cash]], endAsk(F, cash));
    F.res = cash; return F;
  },
});

DSA.problem({
  num: 53,
  full: {
    text: [
      'You get an array of whole numbers, which can be negative. A subarray is a piece of the array without gaps: one or more values that stand directly next to each other.',
      'Add up the values of a subarray to get its sum. Find the largest sum that any subarray has, and return it. Only the sum is asked for, not the subarray.',
      'The subarray may not be empty. So when all values are negative, the answer is negative too.',
    ],
    input: [['nums', 'number[]', 'the array of positive and negative whole numbers']],
    output: ['number', 'the largest sum of a subarray'],
    limits: ['1 ≤ nums.length ≤ 100 000', '−10 000 ≤ nums[i] ≤ 10 000'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 10000),
    notes: [
      'The subarray 4, −1, 2, 1 has the sum 6. No other subarray has a larger one.',
      'The whole array has the sum 23. Leaving out the −1 is not possible without losing the values on one side of it.',
      'All values are negative, and at least one must be taken. The best is −1 alone.',
    ],
  },
  ask: 'A part of an array is one or more values that stand next to each other. Find the part with the largest sum and return that sum.',
  signals: ['The best sum of neighbours that stand together, with negative numbers in the array.', 'An O(n) answer is expected, so trying every start and end is too slow.'],
  hints: ['Look at the best part that ends exactly at index i. How is it related to the best part that ends at i − 1?', 'A part ending at i is either the value alone, or the best part ending at i − 1 with this value added. A negative running sum only hurts, so drop it.', 'Keep cur, the best sum ending here: cur = max(nums[i], cur + nums[i]). Keep best, the largest cur seen. Return best.'],
  idea: 'Every part ends at some index. A part ending at i is nums[i] alone, or a part ending at i − 1 plus nums[i]. Adding the same value keeps the order of sums, so only the best earlier part matters. One number, cur, is enough to carry forward. The answer is the largest cur over all end indexes.',
  steps: ['Set cur and best to the first value.', 'For each next value, set cur to the larger of the value alone and cur plus the value.', 'Set best to the larger of best and cur.', 'Return best.'],
  key: 'Go on with the old sum only if it helps. Otherwise start new here.',
  recap: ['Start with the first value: it is the current sum and the best sum.', 'Each next value: take the larger of "value alone" and "current sum plus value".', 'Keep the best current sum: that is the answer.'],
  cx: 'O(n) time: each value is added once. O(1) space: only cur and best are kept.',
  traps: ['Starting best at 0. When every value is negative the answer is the largest single value, not 0.', 'Setting a negative cur to 0 before comparing it with best. For −3, −1 the code then returns 0, the sum of an empty part.', 'Returning cur. cur is only the best sum that ends at the last index.'],
  follow: 'To return the part itself, remember the index where cur last restarted, and copy it when best improves. A divide and conquer answer in O(n log n) is sometimes asked for as well.',
  fn: 'maxSubArray',
  code: [
    'function maxSubArray(nums) {',
    '  let cur = nums[0], best = nums[0];   // cur: best sum of a part that ends here',
    '  for (let i = 1; i < nums.length; i++) {',
    '    cur = Math.max(nums[i], cur + nums[i]);   // restart at i, or extend',
    '    best = Math.max(best, cur);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] }, { nums: [5, 4, -1, 7, 8] }, { nums: [-3, -1, -2] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 8), -6, 7) }),
  tests: [[{ nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] }, 6], [{ nums: [1] }, 1], [{ nums: [5, 4, -1, 7, 8] }, 23], [{ nums: [-3, -1, -2] }, -1], [{ nums: [2, -5, 3] }, 3]],
  brute: d => { let best = -Infinity; for (let i = 0; i < d.nums.length; i++) for (let j = i; j < d.nums.length; j++) best = Math.max(best, d.nums.slice(i, j + 1).reduce((x, y) => x + y, 0)); return best; },
  run(d) {
    const a = d.nums, F = [], s = rec(F), C = [a[0]], Bt = [a[0]];
    let cur = a[0], best = a[0], start = 0, bs = 0, be = 0, asked = 0;
    const show = (i, row) => [
      A('nums', a, { cls: x => (x === i ? 'on' : x >= start && x < i ? 'sel' : ''), ptrs: [{ n: 'i', i, c: 'p1' }].concat(start !== i ? [{ n: 'start', i: start, c: 'p2' }] : []) }),
      G('value after each index', [C, Bt].map((arr, r) => a.map((_, c) => ({ v: c < arr.length ? arr[c] : '', c: c === i && r === row ? 'on' : '' }))), { rh: ['cur', 'best'], ch: a.map((_, c) => String(c)) }),
    ];
    s(2, `The only part that ends at index 0 is [${a[0]}]. So cur = ${cur} and best = ${best}.`, show(0, -1), [['cur', cur], ['best', best]]);
    for (let i = 1; i < a.length; i++) {
      const x = a[i], old = cur, ext = old + x, extend = ext >= x;
      let q = {};
      if (old !== 0 && x !== 0 && asked < 3 && ((extend && asked !== 1) || (!extend && asked !== 2) || i === a.length - 1)) { asked++; q = opts(`cur is ${old} and nums[${i}] is ${x}. What is the best part that ends at index ${i}?`, extend ? `Extend: cur = ${ext}` : `Restart: cur = ${x}`, [`Extend: cur = ${ext}`, `Restart: cur = ${x}`, `Keep cur = ${old}`]); }
      cur = Math.max(x, ext);
      if (!extend) start = i;
      C.push(cur);
      s(4, extend ? `Extend: ${old} + ${sg(x)} = ${ext} is at least ${x} alone. The part from index ${start} to ${i} sums to ${cur}.` : `Restart: the old sum ${old} is negative, so ${x} alone beats ${old} + ${sg(x)} = ${ext}. The part now starts at index ${i} and cur = ${cur}.`, show(i, 0), [['i', i], ['cur', cur], ['best', best]], q);
      const up = cur > best;
      if (up) { best = cur; bs = start; be = i; }
      Bt.push(best);
      s(5, up ? `cur = ${cur} is a new best. The best part so far is index ${bs} to ${be}.` : `cur = ${cur} does not beat best = ${best}. best stays.`, show(i, 1), [['i', i], ['cur', cur], ['best', best]]);
    }
    s(7, `The largest sum is ${best}. It is the part from index ${bs} to ${be}: [${a.slice(bs, be + 1).join(', ')}].`, [A('nums', a, { cls: x => (x >= bs && x <= be ? 'hit' : '') }), G('value after each index', [C, Bt].map(arr => arr.map((v, c) => ({ v, c: c === a.length - 1 && arr === Bt ? 'hit' : '' }))), { rh: ['cur', 'best'], ch: a.map((_, c) => String(c)) })], [['answer', best]], endAsk(F, best));
    F.res = best; return F;
  },
});

DSA.problem({
  num: 152,
  full: {
    text: [
      'You get an array of whole numbers, which can be negative or 0. A subarray is a piece of the array without gaps: one or more values that stand directly next to each other.',
      'Multiply the values of a subarray to get its product. The product of a single value is the value itself. Find the largest product that any subarray has, and return it. Only the product is asked for, not the subarray.',
      'The subarray may not be empty.',
    ],
    input: [['nums', 'number[]', 'the array of whole numbers']],
    output: ['number', 'the largest product of a subarray'],
    limits: ['1 ≤ nums.length ≤ 20 000', '−10 ≤ nums[i] ≤ 10', 'The product of every subarray fits in a signed 32-bit whole number.'],
    fits: d => { const a = d.nums; if (a.length < 1 || a.length > 20000 || !a.every(v => Number.isInteger(v) && Math.abs(v) <= 10)) return false; return a.every((_, i) => { let p = 1; for (let j = i; j < a.length && p; j++) { p *= a[j]; if (p < -(2 ** 31) || p >= 2 ** 31) return false; } return true; }); },
    notes: [
      'The whole array has the product 2 × 3 × (−2) × 4 × (−1) = 48. The two minus signs cancel each other.',
      'Every subarray with more than one value contains the 0, so its product is 0. Alone, −2 and −1 are smaller than 0.',
      'The whole array has the product (−2) × 3 × (−4) = 24.',
    ],
  },
  ask: 'A part of an array is one or more values that stand next to each other. Find the part with the largest product and return that product. The values are integers and can be negative or zero.',
  signals: ['The best product of neighbours that stand together, with negative numbers and zeros.', 'It looks like the largest-sum problem, but a negative value can turn a very small product into a very large one.'],
  hints: ['Try the largest-sum method with products on 2, −3, −4. Where does it go wrong?', 'A very negative product times a negative value becomes very large. So for parts ending at each index, keep the smallest product as well as the largest.', 'Keep hi and lo for parts ending here. If the value x is negative, swap them. Then hi = max(x, hi · x) and lo = min(x, lo · x). The answer is the largest hi seen.'],
  idea: 'The largest product ending at i is x alone, or x times a product ending at i − 1. When x is positive, the best partner is the largest such product. When x is negative, it is the smallest one. Keeping both covers every case, and a zero restarts both.',
  steps: ['Set hi, lo and best to the first value.', 'For each next value x: if x is negative, swap hi and lo.', 'Set hi to the larger of x and hi · x.', 'Set lo to the smaller of x and lo · x.', 'Set best to the larger of best and hi.', 'Return best.'],
  key: 'A negative number turns the smallest product into the largest, so keep both.',
  recap: ['Keep the largest and the smallest product that end here: start with the first value.', 'New value is negative: swap the two.', 'Update both: the value alone, or the value times the old product.', 'Keep the best largest product: that is the answer.'],
  cx: 'O(n) time: two products for each value. O(1) space: only hi, lo and best are kept.',
  traps: ['Keeping only the largest product. A negative value later can make the smallest product the winner.', 'Without the swap: setting hi = max(x, hi · x, lo · x) and then using this new hi for lo. For −3, −2, −3 that gives 36, not 6. Save the old hi first.', 'Starting best at 0 or 1. For a single negative value the answer is that value.', 'Cutting the array at every zero and then forgetting the zero itself. For −2, 0, −1 the best product is 0.'],
  follow: 'A second way: take running products from the left and from the right, resetting to 1 after a zero. The answer is the largest value seen in either pass.',
  fn: 'maxProduct',
  code: [
    'function maxProduct(nums) {',
    '  let hi = nums[0], lo = nums[0], best = nums[0];   // hi, lo: products ending here',
    '  for (let i = 1; i < nums.length; i++) {',
    '    const x = nums[i];',
    '    if (x < 0) [hi, lo] = [lo, hi];   // a negative turns the smallest into the largest',
    '    hi = Math.max(x, hi * x);         // start again at x, or extend',
    '    lo = Math.min(x, lo * x);',
    '    best = Math.max(best, hi);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [2, 3, -2, 4, -1] }, { nums: [-2, 0, -1] }, { nums: [-2, 3, -4] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), -3, 4) }),
  tests: [[{ nums: [2, 3, -2, 4] }, 6], [{ nums: [-2, 0, -1] }, 0], [{ nums: [-2] }, -2], [{ nums: [-2, 3, -4] }, 24], [{ nums: [0, 2] }, 2], [{ nums: [-1, -2, -3] }, 6], [{ nums: [2, 3, -2, 4, -1] }, 48], [{ nums: [-2, -3, 0, -2, -9] }, 18], [{ nums: [0] }, 0]],
  brute: d => { let best = -Infinity; for (let i = 0; i < d.nums.length; i++) { let prod = 1; for (let j = i; j < d.nums.length; j++) { prod *= d.nums[j]; best = Math.max(best, prod); } } return best + 0; },
  run(d) {
    const a = d.nums, F = [], s = rec(F), z = v => v + 0, Hh = [a[0]], Ll = [a[0]], Bt = [a[0]];
    let hi = a[0], lo = a[0], best = a[0], askedSwap = false, askedHi = false;
    const pad = arr => a.map((_, c) => (c < arr.length ? arr[c] : ''));
    const show = (i, row) => [
      A('nums', a, { cls: x => (x === i ? 'on' : x < i ? 'pre' : ''), ptrs: [{ n: 'i', i, c: 'p1' }] }),
      G('value after each index', [Hh, Ll, Bt].map((arr, r) => pad(arr).map((v, c) => ({ v, c: c === i && r === row ? 'on' : c === i - 1 && r < 2 && row < 2 ? 'r2' : '' }))), { rh: ['hi', 'lo', 'best'], ch: a.map((_, c) => String(c)) }),
    ];
    s(2, `The only part that ends at index 0 is [${a[0]}]. So hi, lo and best are all ${a[0]}.`, show(0, -1), [['hi', hi], ['lo', lo], ['best', best]]);
    for (let i = 1; i < a.length; i++) {
      const x = a[i];
      if (x < 0) {
        const q = askedSwap ? {} : opts(`nums[${i}] = ${x} is negative. hi is ${hi} and lo is ${lo}. What does the code do before it multiplies?`, 'Swap hi and lo', ['Set hi and lo to 1', 'Nothing, the sign does not matter']);
        askedSwap = true;
        [hi, lo] = [lo, hi];
        s(5, `x = ${x} is negative. It turns a small product into a large one, so swap: hi = ${hi}, lo = ${lo}.`, show(i, -1), [['i', i], ['x', x], ['hi', hi], ['lo', lo], ['best', best]], q);
      }
      const oh = hi, eh = z(oh * x);
      let q = {};
      if (!askedHi && eh !== x) { askedHi = true; q = opts(`x = ${x} and hi = ${oh}. What is the largest product of a part that ends at index ${i}?`, Math.max(x, eh), [x, eh, oh + x, z(-eh)]); }
      hi = Math.max(x, eh); Hh.push(hi);
      s(6, `${eh >= x ? `Extend: ${oh} × ${sg(x)} = ${eh} is at least ${x} alone.` : `Start again: ${x} alone beats ${oh} × ${sg(x)} = ${eh}.`} hi = ${hi}.`, show(i, 0), [['i', i], ['x', x], ['hi', hi], ['lo', lo], ['best', best]], q);
      const ol = lo, el = z(ol * x);
      lo = Math.min(x, el); Ll.push(lo);
      s(7, `The smallest product ending here: ${el <= x ? `${ol} × ${sg(x)} = ${el}` : `${x} alone, not ${ol} × ${sg(x)} = ${el}`}. lo = ${lo}.${i < a.length - 1 ? ' A later negative value may need it.' : ''}`, show(i, 1), [['i', i], ['x', x], ['hi', hi], ['lo', lo], ['best', best]]);
      const up = hi > best;
      best = Math.max(best, hi); Bt.push(best);
      s(8, up ? `hi = ${hi} is a new best.` : `hi = ${hi} does not beat best = ${best}. best stays.`, show(i, 2), [['i', i], ['hi', hi], ['lo', lo], ['best', best]]);
    }
    best = z(best);
    s(10, `Every index has been an end point. The largest product is ${best}.`, [A('nums', a, { cls: () => 'pre' }), G('value after each index', [Hh, Ll, Bt].map((arr, r) => arr.map((v, c) => ({ v, c: r === 2 && c === a.length - 1 ? 'hit' : '' }))), { rh: ['hi', 'lo', 'best'], ch: a.map((_, c) => String(c)) })], [['answer', best]], endAsk(F, best));
    F.res = best; return F;
  },
});
})();
