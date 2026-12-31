// Dynamic programming, part 1: the five questions (state, transition, base case, order, answer)
// and "take it or skip it" with two rolling variables.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/dp-1.js
(() => {
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : ['None of these']; };
// One table row with real indexes as headings. A long row shows its last `keep` cells only.
const strip = (label, vals, cls, keep = 10) => { const from = Math.max(0, vals.length - keep), part = vals.slice(from); return G(label, [part.map((v, k) => ({ v, c: cls(from + k) || '' }))], { ch: part.map((_, k) => from + k) }); };
// Pointers that land on the same cell share one arrow.
const ptrsOf = list => { const m = {}; list.forEach(([n, i, c]) => { if (m[i]) m[i].n += ', ' + n; else m[i] = { n, i, c }; }); return Object.values(m); };

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 198, anim: 'rob',
  full: {
    text: [
      'A row of houses is given as a list nums. The number at each position is the money inside that house.',
      'Choose the houses to rob. Two houses that stand directly next to each other may not both be chosen. You may leave out as many houses in a row as you like.',
      'Return the largest amount of money you can collect. Only the total is asked for, not the houses.',
    ],
    input: [['nums', 'number[]', 'the money in each house, in the order of the row']],
    output: ['number', 'the largest total you can collect'],
    limits: ['1 ≤ nums.length ≤ 100', '0 ≤ nums[i] ≤ 400'],
    fits: d => d.a.length >= 1 && d.a.length <= 100 && d.a.every(v => Number.isInteger(v) && v >= 0 && v <= 400),
    notes: [
      'Take the houses with 2, 9 and 1. No two of them are neighbours, and 2 + 9 + 1 = 12.',
      'Take the first and the last house: 9 + 9 = 18. The two houses between them are both left out.',
      'There is only one house, so take its 5.',
    ],
  },
  ask: 'Houses stand in a row, each with some money. You may not rob two houses that are next to each other. Return the most money you can take.',
  signals: ['Pick items from a row, but never two neighbours.', 'They ask for the best total, and each item is either taken or skipped.'],
  hints: ['Greedy by the richest house fails. Try the row 2, 3, 2: what happens if you grab the 3 first?', 'At each house you have two choices. If you take it, the house before it must be skipped.', 'Keep two totals: the best if the last house was taken, and the best if it was skipped. Update both for each house.'],
  idea: 'For every house, the best plan either takes it or skips it. Taking it needs the best plan that skipped the house before. Skipping it allows either plan from before. Two numbers carry all that the next house needs to know.',
  steps: ['Set take = 0 and skip = 0.', 'For each house with money x, the new take is the old skip + x.', 'The new skip is the larger of the old take and the old skip.', 'Update both at the same time, from the old values.', 'Return the larger of take and skip.'],
  key: 'At each house: rob it and skip the one before, or skip it and keep the best so far.',
  recap: ['Keep two numbers: best if the last house was robbed, best if it was skipped.', 'Rob this house: its money plus the old "skipped" number.', 'Skip this house: the larger of both old numbers.', 'At the end: return the larger one.'],
  cx: 'O(n) time: each house is looked at once. O(1) space: only take and skip are kept, whatever the number of houses.',
  traps: ['Updating take first and then using the new take to compute skip. Both must come from the old values.', 'Taking every second house. With 2, 1, 1, 2 the best plan is the first and the last house.', 'Returning take at the end. The best plan may skip the last house, so return the larger of take and skip.'],
  follow: 'House Robber II (213) puts the houses in a circle. Run this method twice: once without the first house and once without the last.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 790,
  full: {
    text: [
      'You have a board with 2 rows and n columns, and as many pieces as you want of two kinds:',
      ['a domino, which covers 2 squares side by side', 'a tromino, which covers 3 squares in the shape of an L'],
      'Both kinds may be turned in any direction. A covering is complete when every square of the board lies under exactly one piece. Pieces may not overlap or stick out over the edge.',
      'Count the different complete coverings. Two coverings are the same only when every piece lies in exactly the same place. A mirrored covering that looks different counts on its own.',
      'The count can be huge, so return its remainder after dividing by 1 000 000 007.',
    ],
    input: [['n', 'number', 'the number of columns of the board']],
    output: ['number', 'the number of complete coverings, modulo 1 000 000 007'],
    limits: ['1 ≤ n ≤ 1000'],
    fits: d => Number.isInteger(d.n) && d.n >= 1 && d.n <= 1000,
    notes: [
      '117 coverings are too many to list. One of them uses seven upright dominoes. Another covers the first 3 columns with two trominoes and the last 4 columns with upright dominoes.',
      'Three coverings use only dominoes: three upright ones, or two flat ones with an upright one on their left or right. The other two use two trominoes: one covering and its mirror image.',
      'The board has only 2 squares, one above the other. One upright domino covers both, and nothing else fits.',
    ],
  },
  ask: 'Count the ways to cover a 2 × n board completely. You have 2 × 1 dominoes and L-shaped trominoes made of three squares, and you may turn them. Return the count modulo 1 000 000 007.',
  signals: ['Count all the ways to build something of size n, and the count is huge.', 'A board can end in a few fixed shapes, and each one leaves a smaller board.'],
  hints: ['Draw all coverings of a board with 3 columns. Then look only at the right end of each one. Which pieces can lie there?', 'Take the last pieces away. Dominoes leave a board of whole columns. What shape does an L leave behind?', 'Count two shapes: whole columns, and whole columns plus one square. A full board ends with an upright domino, two flat ones, or an L in two positions. An L or a flat domino covers the single square.'],
  idea: 'Ask what covers the last column. It is one upright domino, two flat dominoes, or an L. The dominoes leave a board of whole columns. An L leaves whole columns plus one square, so this second shape gets a count of its own. The L can lie in two positions, one the mirror image of the other, and both leave the same number of coverings. In the second shape, only an L or a flat domino can cover the single square, and both lead to a smaller shape that is already counted. Every covering has exactly one of these endings. So no covering is missed, and none is counted twice.',
  steps: ['State: full[i] is the number of ways to cover i whole columns. half[i] is the same for i whole columns plus one square of the next column.', 'full[i]: an upright domino leaves full[i − 1], two flat dominoes leave full[i − 2], and an L in two positions leaves 2 × half[i − 2]. Add them.', 'half[i]: on the single square, an L leaves full[i − 1], and a flat domino leaves half[i − 1]. Add them.', 'Base cases: full[0] = 1 and full[1] = 1, half[0] = 0 and half[1] = 1.', 'Order: i from 2 up to n. Take both sums modulo 1 000 000 007.', 'Answer: full[n].'],
  key: 'Count two shapes: a board with a straight end, and the same board with one square more.',
  recap: ['Two counts for each width: one for whole columns, one for whole columns plus one square.', 'Straight end: add what is left after an upright domino, two flat ones, and an L in two positions.', 'One square more: add what is left after an L and after a flat domino.', 'Start: the empty board has one covering, place nothing. A single square has none.', 'Keep the remainder in each round: the counts get very large.'],
  cx: 'O(n) time: each width needs two small sums. O(n) space: there are two numbers for each width. Only the last two widths are read, so four variables would make it O(1).',
  traps: ['Forgetting the modulo inside the loop. From n = 48 on, the counts are too large for a JavaScript number to hold exactly.', 'Counting the L only once. It can lie in two positions, so half counts twice. With once, n = 4 gives 8, not 11.', 'Setting full[0] = 0. The empty board has exactly one covering: place nothing. With 0, n = 2 gives 1, not 2.'],
  follow: 'Can one list do it? Yes. Take the rule for full[i] and subtract the rule for full[i − 1]. Then half disappears. What stays is full[i] = 2 × full[i − 1] + full[i − 3], for i from 3 on, with the start values 1, 1, 2. It is short, but you must be able to explain it, and the two counts are the way to do that.',
  fn: 'numTilings',
  code: [
    'function numTilings(n) {',
    '  const MOD = 1e9 + 7;',
    '  const full = [1, 1];     // full[i]: ways to cover i whole columns',
    '  const half = [0, 1];     // half[i]: ways for i whole columns plus one square',
    '  for (let i = 2; i <= n; i++) {',
    '    full[i] = (full[i - 1] + full[i - 2] + 2 * half[i - 2]) % MOD;',
    '    half[i] = (full[i - 1] + half[i - 1]) % MOD;',
    '  }',
    '  return full[n];',
    '}',
  ],
  call: (f, d) => f(d.n),
  presets: [{ n: 7 }, { n: 3 }, { n: 1 }],
  gen: () => ({ n: Math.random() < 0.6 ? 1 + Math.floor(Math.random() * 9) : 10 + Math.floor(Math.random() * 15) }),
  tests: [[{ n: 1 }, 1], [{ n: 2 }, 2], [{ n: 3 }, 5], [{ n: 4 }, 11], [{ n: 30 }, 312342182]],
  // Small boards: place pieces one by one and count the full boards. Larger boards: the short rule with one list,
  // 2 × the count before plus the count three widths back, in BigInt.
  brute: d => {
    const n = d.n;
    if (n <= 9) {
      const shapes = [[[0, 0], [1, 0]], [[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1]]];
      const g = [new Array(n).fill(false), new Array(n).fill(false)];
      const go = () => {
        let r = -1, c = -1;
        for (let x = 0; x < n && c < 0; x++) for (let y = 0; y < 2; y++) if (!g[y][x]) { r = y; c = x; break; }
        if (c < 0) return 1;
        let total = 0;
        for (const sh of shapes) {
          if (!sh.some(([y, x]) => y === r && x === 0)) continue;
          if (!sh.every(([y, x]) => c + x < n && !g[y][c + x])) continue;
          sh.forEach(([y, x]) => { g[y][c + x] = true; });
          total += go();
          sh.forEach(([y, x]) => { g[y][c + x] = false; });
        }
        return total;
      };
      return go();
    }
    const M = 1000000007n, w = [1n, 1n, 2n];
    for (let i = 3; i <= n; i++) w[i] = (2n * w[i - 1] + w[i - 3]) % M;
    return Number(w[n]);
  },
  run(d) {
    const n = d.n, MOD = 1e9 + 7, full = [1, 1], half = [0, 1], F = [], s = rec(F);
    // Both counts by width. m: { f4: 'on', h2: 'sel' }. A long table shows its last 8 columns.
    const both = (m = {}) => { const w = Math.max(full.length, half.length), from = Math.max(0, w - 8), cols = Array.from({ length: w - from }, (_, k) => from + k); return G('both counts by width', [['f', full], ['h', half]].map(([r, l]) => cols.map(x => ({ v: l[x] === undefined ? '·' : l[x], c: m[r + x] || '' }))), { rh: ['full', 'half'], ch: cols }); };
    const board = (label, rows) => G(label, rows.map(r => [...r].map(v => ({ v: v === '?' ? '?' : '', c: v === '?' ? 'out' : 'none' }))));
    const sum = (label, rows) => G(label, rows.map(r => r.map((v, j) => ({ v: String(v).replace(/ /g, '\u00a0'), c: j === 2 ? 'sel' : '' }))), { ch: ['the end is', 'it leaves', 'ways'].map(x => x.replace(/ /g, '\u00a0')) });
    s(3, 'full[i] is the number of ways to cover i whole columns. The empty board has one way: place nothing. One column has one way: an upright domino.', [board('full[3] counts this shape', ['???', '???']), both({ f0: 'on', f1: 'on' })], [['n', n], ['full', '1, 1']]);
    s(4, 'half[i] is the number of ways for i whole columns plus one square. A single square has no way, because no piece fits on it. One column plus one square is exactly one L.', [board('half[3] counts this shape', ['????', '??? ']), both({ h0: 'on', h1: 'on' })], [['n', n], ['half', '0, 1']]);
    for (let i = 2; i <= n; i++) {
      const a = full[i - 1], b = full[i - 2], h = half[i - 2], raw = a + b + 2 * h, v = raw % MOD;
      const ask = i === Math.min(n, 4) ? { ask: { q: `full[${i - 1}] = ${a}, full[${i - 2}] = ${b} and half[${i - 2}] = ${h}. What is full[${i}]?`, right: String(v), wrong: others(v, [a + b + h, a + b, v + 1, v + 2]) } } : {};
      full[i] = v;
      s(6, `${i} whole columns. Ways after an upright domino: ${a}. After two flat ones: ${b}. After an L in two positions: 2 × ${h}. Together ${raw}.${raw !== v ? ' After the modulo it is ' + v + '.' : ''}`, [both({ ['f' + i]: 'on', ['f' + (i - 1)]: 'sel', ['f' + (i - 2)]: 'sel', ['h' + (i - 2)]: 'r2' }), sum(`what covers the last of ${i} columns`, [['upright domino', `full[${i - 1}]`, a], ['two flat dominoes', `full[${i - 2}]`, b], ['L, two positions', `2 × half[${i - 2}]`, 2 * h]])], [['i', i], ['full[i]', v]], ask);
      const k = half[i - 1], raw2 = a + k, w = raw2 % MOD;
      const ask2 = i === 5 ? { ask: { q: `${i} whole columns plus one square: full[${i - 1}] = ${a} and half[${i - 1}] = ${k}. What is half[${i}]?`, right: String(w), wrong: others(w, [a + 2 * k, a + b]) } } : {};
      half[i] = w;
      s(7, `${i} columns plus one square. Ways after an L on that square: ${a}. After a flat domino: ${k}. Together ${raw2}.${raw2 !== w ? ' After the modulo it is ' + w + '.' : ''}`, [both({ ['h' + i]: 'on', ['f' + (i - 1)]: 'sel', ['h' + (i - 1)]: 'r2' }), sum(`what covers the square after column ${i}`, [['an L', `full[${i - 1}]`, a], ['flat domino', `half[${i - 1}]`, k]])], [['i', i], ['half[i]', w]], ask2);
    }
    s(9, n < 2 ? `n = ${n} is a base case, so the loop never runs. The answer is full[${n}] = ${full[n]}.` : `Both lists are filled up to n. The board has whole columns, so the answer is full[${n}] = ${full[n]}.`, [both({ ['f' + n]: 'hit' })], [['answer', full[n]]], { end: true });
    F.res = full[n]; return F;
  },
});

DSA.problem({
  num: 983,
  full: {
    text: [
      'You make trips on certain days of one year, and on each of these days you need a valid pass. The list days holds the numbers of these days. Three kinds of passes are on sale:',
      ['a 1-day pass for costs[0]', 'a 7-day pass for costs[1]', 'a 30-day pass for costs[2]'],
      'A pass is valid on the day it starts and on the days right after it. For example, a 7-day pass that starts on day 10 is valid on days 10 to 16. You may buy any number of passes of each kind and start them on any day.',
      'Every day in days must be covered by a valid pass. The other days need none. A longer pass is not always more expensive than a shorter one.',
      'Return the lowest total price.',
    ],
    input: [['days', 'number[]', 'the days on which you travel, from early to late, without repeats'], ['costs', 'number[]', 'the prices of the 1-day, the 7-day and the 30-day pass, in this order']],
    output: ['number', 'the lowest total price that covers all travel days'],
    limits: ['1 ≤ days.length ≤ 365', '1 ≤ days[i] ≤ 365', 'days is strictly increasing.', 'costs.length = 3', '1 ≤ costs[i] ≤ 1000'],
    fits: d => d.days.length >= 1 && d.days.length <= 365 && d.days.every((v, i) => Number.isInteger(v) && v >= 1 && v <= 365 && (!i || v > d.days[i - 1])) && d.costs.length === 3 && d.costs.every(v => Number.isInteger(v) && v >= 1 && v <= 1000),
    notes: [
      'Buy a 1-day pass for day 1 (2), a 7-day pass for days 4 to 10 (7) and a 1-day pass for day 12 (2). The total is 11.',
      'Two 7-day passes cover all ten days for 8 + 8 = 16. One 7-day pass and three 1-day passes cost 17, and a 30-day pass costs 20.',
      'One 30-day pass from day 2 covers all three days for 10. Three 1-day passes cost 12.',
    ],
  },
  ask: 'You travel on some days of a year, given as a sorted list. A pass for 1, 7 or 30 days in a row has its own price. Return the lowest total price that covers every travel day.',
  signals: ['A few choices at each step, and each choice covers a different length.', 'They ask for the lowest total cost, and picking the cheapest pass day by day fails.'],
  hints: ['On a day with no trip, do you need to buy anything? What is the cost so far on that day?', 'Think of the pass that covers a travel day as ending on that day. Then only three earlier days matter.', 'Let dp[d] be the lowest cost for days 1 to d. On a travel day, try each pass as ending today. Add its price to dp of the day before it starts and keep the smallest.'],
  idea: 'dp[d] only cares about days 1 to d. So the pass that covers travel day d may as well end on day d: that covers the most earlier days. Before that pass starts, the best cost is a smaller dp cell. Trying all three passes and keeping the cheapest covers every plan.',
  steps: ['State: dp[d] is the lowest cost that covers every travel day from day 1 to day d.', 'Transition, no trip on day d: dp[d] = dp[d − 1].', 'Transition, trip on day d: the smallest of dp[d − 1] + day price, dp[d − 7] + week price and dp[d − 30] + month price.', 'Base case: dp[0] = 0. An index below 0 also means day 0.', 'Order: d from 1 up to the last travel day. Answer: dp of the last travel day.'],
  key: 'For each travel day, try the three passes that could end today.',
  recap: ['Go through the calendar: from day 1 to the last travel day.', 'No trip today: the cost is the same as yesterday.', 'Trip today: compare a 1-day, 7-day and 30-day pass. Each adds its price to the cost before it began.', 'Keep the cheapest: the last day has the answer.'],
  cx: 'O(D) time: for each day up to the last travel day D, at most three passes are compared. O(D) space: the table has one cell for each of these days.',
  traps: ['Reading dp[d − 7] when d is smaller than 7. That cell does not exist, and the minimum becomes NaN. Use 0 for an index below 0.', 'Paying on days with no trip. On those days copy dp[d − 1].', 'Trying the 30-day pass only after day 7. A longer pass can be cheaper: with prices 9, 9, 3 a single trip costs 3, not 9.'],
  follow: 'A second version loops over the travel days only, with two pointers that trail 7 and 30 days behind. It takes O(n) for n travel days and does not depend on the length of the year.',
  fn: 'mincostTickets',
  code: [
    'function mincostTickets(days, costs) {',
    '  const travel = new Set(days);',
    '  const last = days[days.length - 1];',
    '  const dp = new Array(last + 1).fill(0);     // dp[d] = lowest cost for days 1..d',
    '  for (let d = 1; d <= last; d++) {',
    '    if (!travel.has(d)) { dp[d] = dp[d - 1]; continue; }   // no trip: buy nothing',
    '    const day = dp[d - 1] + costs[0];                      // a 1-day pass for today',
    '    const week = dp[Math.max(0, d - 7)] + costs[1];        // a 7-day pass ending today',
    '    const month = dp[Math.max(0, d - 30)] + costs[2];      // a 30-day pass ending today',
    '    dp[d] = Math.min(day, week, month);',
    '  }',
    '  return dp[last];',
    '}',
  ],
  call: (f, d) => f(d.days, d.costs),
  presets: [{ days: [1, 4, 6, 7, 8, 12], costs: [2, 7, 15] }, { days: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], costs: [3, 8, 20] }, { days: [2, 9, 16], costs: [4, 9, 10] }],
  gen: () => { const last = 1 + Math.floor(Math.random() * 16), days = []; for (let x = 1; x < last; x++) if (Math.random() < 0.45) days.push(x); days.push(last); const c0 = 1 + Math.floor(Math.random() * 5), c1 = c0 + Math.floor(Math.random() * 9), c2 = Math.random() < 0.3 ? 1 + Math.floor(Math.random() * 12) : c1 + Math.floor(Math.random() * 12); return { days, costs: [c0, c1, c2] }; },
  tests: [[{ days: [1, 4, 6, 7, 8, 20], costs: [2, 7, 15] }, 11], [{ days: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 30, 31], costs: [2, 7, 15] }, 17], [{ days: [5], costs: [3, 2, 9] }, 2], [{ days: [1], costs: [4, 9, 20] }, 4], [{ days: [1, 2, 3, 4, 5, 6, 7, 8], costs: [9, 9, 3] }, 3]],
  // Slow and independent: walk the travel days by index and try every pass on the first day not yet covered.
  brute: d => { const { days, costs } = d, len = [1, 7, 30]; const go = k => { if (k >= days.length) return 0; let best = Infinity; for (let p = 0; p < 3; p++) { let j = k; while (j < days.length && days[j] < days[k] + len[p]) j++; best = Math.min(best, costs[p] + go(j)); } return best; }; return go(0); },
  run(dd) {
    const days = dd.days, costs = dd.costs, travel = new Set(days), last = days[days.length - 1], dp = new Array(last + 1).fill(0), F = [], s = rec(F);
    let upto = 0;
    const show = (d, src) => [L('prices: 1 day, 7 days, 30 days', costs), A('dp[d] = lowest cost for days 1..d (travel days are coloured)', dp.map((v, x) => (x <= upto ? v : '·')), { cls: x => (x === d ? 'on' : src && src.includes(x) ? 'r2' : travel.has(x) ? (x <= upto ? 'hit' : 'sel') : x <= upto ? 'pre' : ''), ptrs: d >= 1 && d <= last ? ptrsOf([['d', d, 'p1']].concat(src ? [['day', src[0], 'p2'], ['week', src[1], 'p3'], ['month', src[2], 'p3']] : [])) : [] })];
    s(4, `State: dp[d] is the lowest cost that covers all travel days up to day d. dp[0] = 0. The last travel day is ${last}, so the answer will be dp[${last}].`, show(0), [['last', last]]);
    let asked = false, free = 0;
    for (let d = 1; d <= last; d++) {
      if (!travel.has(d)) { const first = !free++ && d > 1; dp[d] = dp[d - 1]; upto = d; s(6, `Day ${d} has no trip. Nothing to buy, so dp[${d}] = dp[${d - 1}] = ${dp[d]}.`, show(d), [['d', d], ['dp[d]', dp[d]]], first ? { ask: { q: `Day ${d} has no trip. What goes into its cell dp[${d}]?`, right: 'The cost of the day before', wrong: ['0, because nothing is bought', 'The cost of the day before plus a 1-day pass'] } } : {}); continue; }
      const w = Math.max(0, d - 7), m = Math.max(0, d - 30), src = [d - 1, w, m];
      const day = dp[d - 1] + costs[0], week = dp[w] + costs[1], month = dp[m] + costs[2], best = Math.min(day, week, month);
      upto = d - 1;
      const ask = d >= 8 && !asked ? { ask: { q: `A 7-day pass ends on day ${d}. Its price is added to which cell?`, right: `dp[${d - 7}]`, wrong: [`dp[${d - 6}]`, `dp[${d - 1}]`] } } : {};
      if (ask.ask) asked = true;
      s(9, `Day ${d} is a travel day. 1-day pass: dp[${d - 1}] + ${costs[0]} = ${day}. 7-day pass: dp[${w}] + ${costs[1]} = ${week}. 30-day pass: dp[${m}] + ${costs[2]} = ${month}.`, show(d, src), [['d', d], ['day', day], ['week', week], ['month', month]], ask);
      dp[d] = best; upto = d;
      const who = [day === best ? '1-day' : '', week === best ? '7-day' : '', month === best ? '30-day' : ''].filter(Boolean);
      s(10, `The smallest total is ${best}, from the ${who.join(' or the ')} pass ending today. dp[${d}] = ${best}.`, show(d, src), [['d', d], ['dp[d]', best]]);
    }
    s(12, `Every day up to ${last} is filled. The lowest total price is dp[${last}] = ${dp[last]}.`, show(-1), [['answer', dp[last]]], { end: true });
    F.res = dp[last]; return F;
  },
});

DSA.problem({
  num: 1137,
  full: {
    text: [
      'The Tribonacci numbers are a list of numbers. The first three are 0, 1 and 1. Every number after them is the sum of the three numbers directly before it.',
      'The positions are counted from 0. So T(0) = 0, T(1) = 1, T(2) = 1, and T(3) = 0 + 1 + 1 = 2.',
      'You get a position n. Return the number T(n).',
    ],
    input: [['n', 'number', 'the position in the list, counted from 0']],
    output: ['number', 'the Tribonacci number at position n'],
    limits: ['0 ≤ n ≤ 37'],
    fits: d => Number.isInteger(d.n) && d.n >= 0 && d.n <= 37,
    notes: [
      'The numbers from position 0 on are 0, 1, 1, 2, 4, 7, 13, 24. The one at position 7 is 24, which is 4 + 7 + 13.',
      'Position 2 holds the last of the three given numbers, which is 1.',
      'Position 0 holds the first given number, which is 0.',
    ],
  },
  ask: 'The Tribonacci numbers start with 0, 1, 1. Every later number is the sum of the three numbers before it. Return the number at index n.',
  signals: ['Each value is defined from a fixed number of earlier values.', 'Plain recursion would compute the same small values again and again.'],
  hints: ['Write the first eight numbers by hand. How many earlier numbers do you look at for each new one?', 'You never look further back than three places. So all older numbers can be forgotten.', 'Keep three variables for the last three numbers. In each round, shift them one place and put their sum in the last one.'],
  idea: 'The definition is already the DP. The state is the index and the transition is the sum of three. Going from small indexes up means each value is ready before it is needed. Only three values are ever read, so three variables replace the table.',
  steps: ['State: the Tribonacci number at index i.', 'Transition: it is the sum of the numbers at i − 1, i − 2 and i − 3.', 'Base cases: indexes 0, 1 and 2 hold 0, 1 and 1. Return them directly for a small n.', 'Order: i from 3 up to n. Keep a, b, c as the last three numbers and shift them each round.', 'Answer: c, the newest number.'],
  key: 'Each number is the sum of the three before it.',
  recap: ['Start with 0, 1, 1: return these directly for a small n.', 'Add the last three numbers: this is the next one.', 'Shift: drop the oldest number. Repeat until n.'],
  cx: 'O(n) time: one addition step for each index. O(1) space: only the last three numbers are kept.',
  traps: ['Plain recursion without a memo repeats the same work and takes exponential time.', 'Returning n for a small n, as in Fibonacci. Then n = 2 gives 2, but the answer is 1.', 'Writing a = b, b = c, c = a + b + c as three steps. The sum then reads the new a and b, and n = 3 gives 3, not 2.'],
  follow: 'How would you reach O(log n)? Raise a 3 × 3 matrix to a power by repeated squaring. Here n is at most 37, so the loop is enough.',
  fn: 'tribonacci',
  code: [
    'function tribonacci(n) {',
    '  if (n === 0) return 0;',
    '  if (n < 3) return 1;',
    '  let a = 0, b = 1, c = 1;           // the numbers at i - 3, i - 2 and i - 1',
    '  for (let i = 3; i <= n; i++) {',
    '    [a, b, c] = [b, c, a + b + c];   // shift one place, the sum is the newest',
    '  }',
    '  return c;',
    '}',
  ],
  call: (f, d) => f(d.n),
  presets: [{ n: 7 }, { n: 2 }, { n: 0 }],
  gen: () => ({ n: Math.random() < 0.6 ? Math.floor(Math.random() * 10) : 10 + Math.floor(Math.random() * 18) }),
  tests: [[{ n: 0 }, 0], [{ n: 1 }, 1], [{ n: 2 }, 1], [{ n: 3 }, 2], [{ n: 4 }, 4], [{ n: 25 }, 1389537], [{ n: 37 }, 2082876103]],
  // Independent: top-down recursion straight from the definition, with a memo so that n = 37 finishes.
  brute: d => { const memo = new Map(); const t = k => { if (k === 0) return 0; if (k <= 2) return 1; if (!memo.has(k)) memo.set(k, t(k - 1) + t(k - 2) + t(k - 3)); return memo.get(k); }; return t(d.n); },
  run(d) {
    const n = d.n, F = [], s = rec(F), seq = [0, 1, 1];
    const show = (i, done) => [strip('Tribonacci numbers by index', seq, x => (done ? (x === n ? 'hit' : '') : x === i ? 'on' : i >= 3 && x >= i - 3 && x < i ? 'sel' : x >= seq.length - 3 && i < 3 ? 'sel' : ''))];
    if (n === 0) { s(2, 'Index 0 is a base case. The first Tribonacci number is 0.', show(-1, true), [['answer', 0]], { end: true }); F.res = 0; return F; }
    if (n < 3) { s(3, `Index ${n} is a base case. The numbers at index 1 and index 2 are both 1.`, show(-1, true), [['answer', 1]], { end: true }); F.res = 1; return F; }
    let a = 0, b = 1, c = 1;
    s(4, 'Start with the three base values: a = 0, b = 1, c = 1. They are the numbers at indexes 0, 1 and 2.', show(-1), [['a', a], ['b', b], ['c', c]]);
    for (let i = 3; i <= n; i++) {
      const sum = a + b + c;
      const ask = i === 6 || (i === n && n > 3 && n < 6) ? { ask: { q: `The newest number is ${c}. Which sum gives the number at index ${i}?`, right: `${a} + ${b} + ${c}`, wrong: [`${b} + ${c}`, `${seq[i - 4]} + ${a} + ${b}`] } } : {};
      const note = `Index ${i}: ${a} + ${b} + ${c} = ${sum}. Shift one place: a = ${b}, b = ${c}, c = ${sum}.`;
      [a, b, c] = [b, c, sum]; seq.push(c);
      s(6, note, show(i), [['i', i], ['a', a], ['b', b], ['c', c]], ask);
    }
    s(8, `The loop reached index ${n}. c holds the answer: ${c}.`, show(-1, true), [['answer', c]], { end: true });
    F.res = c; return F;
  },
});

DSA.problem({
  num: 70,
  full: {
    text: [
      'You stand at the bottom of a staircase and want to reach the top, which is n steps up. With each move you climb either 1 step or 2 steps.',
      'Count the different ways to land exactly on the top step. A way is the list of your moves in order. So 1 then 2 and 2 then 1 are two different ways.',
    ],
    input: [['n', 'number', 'the number of steps from the bottom to the top']],
    output: ['number', 'the number of different ways to climb the staircase'],
    limits: ['1 ≤ n ≤ 45'],
    fits: d => Number.isInteger(d.n) && d.n >= 1 && d.n <= 45,
    notes: [
      'Group the ways by the number of 2-step moves. None gives 1 way, one gives 5, two give 6, and three give 1. Together that is 13.',
      'The ways are 1 + 1 + 1, 1 + 2 and 2 + 1.',
      'There is a single step, so one move of 1 is the only way.',
    ],
  },
  ask: 'A staircase has n steps. Each move goes up 1 step or 2 steps. Count the different ways to reach the top.',
  signals: ['Count the ways to reach a goal with a small set of moves.', 'The last move has only two options, so the count splits into two smaller counts.'],
  hints: ['Stand on the top step. From which steps could your last move have come?', 'It came from one step below or from two steps below. Every way to reach those two steps gives one way to reach the top.', 'The ways for step i are the ways for step i − 1 plus the ways for step i − 2. Keep only the last two counts and roll them forward.'],
  idea: 'Every way to reach step i ends with a 1-step move or a 2-step move, never both. So the ways split into two groups with no overlap. Their sizes are the two counts before. Only those two counts are read, so two variables are enough.',
  steps: ['Set prev = 1 and cur = 1: one way to stand on step 0 and one way to reach step 1.', 'For i from 2 to n, the count for step i is prev + cur.', 'Shift: prev takes the old cur, and cur takes the new count.', 'Return cur.'],
  key: 'The last move is one step or two, so add the ways of the two steps before.',
  recap: ['Start: there is 1 way for step 0 and 1 way for step 1.', 'Each next step: ways of the step before plus ways of the one before that.', 'Keep only two numbers: older values are never used again.'],
  cx: 'O(n) time: one addition for each step. O(1) space: only the last two counts are kept.',
  traps: ['Plain recursion without a memo takes exponential time. It is far too slow for n = 45.', 'Starting the loop at i = 1. The start values already cover step 1, so n = 3 gives 5, not 3.', 'Treating 1 + 2 and 2 + 1 as the same way. The order counts, so n = 3 has 3 ways, not 2.'],
  follow: 'If moves of 1 to k steps are allowed, add the last k counts. With a price on each step it becomes 746 Min Cost Climbing Stairs: take the cheaper of the two steps before, and add the price.',
  fn: 'climbStairs',
  code: [
    'function climbStairs(n) {',
    '  let prev = 1, cur = 1;             // ways to reach step 0 and step 1',
    '  for (let i = 2; i <= n; i++) {',
    '    [prev, cur] = [cur, prev + cur]; // last move: 2 steps (prev) or 1 step (cur)',
    '  }',
    '  return cur;',
    '}',
  ],
  call: (f, d) => f(d.n),
  presets: [{ n: 6 }, { n: 3 }, { n: 1 }],
  gen: () => ({ n: Math.random() < 0.6 ? 1 + Math.floor(Math.random() * 9) : 10 + Math.floor(Math.random() * 20) }),
  tests: [[{ n: 1 }, 1], [{ n: 2 }, 2], [{ n: 3 }, 3], [{ n: 5 }, 8], [{ n: 45 }, 1836311903]],
  // Independent: choose how many 2-step moves there are (k), then count the orders: C(n − k, k).
  brute: d => { let total = 0; for (let k = 0; 2 * k <= d.n; k++) { const m = d.n - k; let c = 1; for (let j = 0; j < k; j++) c = c * (m - j) / (j + 1); total += Math.round(c); } return total; },
  run(d) {
    const n = d.n, F = [], s = rec(F), seq = [1, 1]; let prev = 1, cur = 1;
    const show = (i, done) => [strip('ways to reach step i', seq, x => (done ? (x === n ? 'hit' : '') : x === i ? 'on' : i >= 2 && x === i - 1 ? 'sel' : i >= 2 && x === i - 2 ? 'r2' : ''))];
    s(2, 'There is 1 way to stand on step 0 (do nothing) and 1 way to reach step 1. So prev = 1 and cur = 1.', show(-1), [['prev', prev], ['cur', cur]]);
    for (let i = 2; i <= n; i++) {
      const sum = prev + cur;
      const ask = i === 5 || (i === n && n > 2 && n < 5) ? { ask: { q: `Step ${i - 2} has ${prev} way${prev === 1 ? '' : 's'} and step ${i - 1} has ${cur}. How many ways reach step ${i}?`, right: String(sum), wrong: others(sum, [cur + 1, 2 * cur, cur * prev, sum + 1]) } } : {};
      const note = `Step ${i}: the last move was 2 steps from step ${i - 2} (${prev} way${prev === 1 ? '' : 's'}) or 1 step from step ${i - 1} (${cur}). ${prev} + ${cur} = ${sum}.`;
      [prev, cur] = [cur, sum]; seq.push(cur);
      s(4, note, show(i), [['i', i], ['prev', prev], ['cur', cur]], ask);
    }
    s(6, n < 2 ? `n = ${n}, so the loop never runs. There is ${cur} way.` : `cur holds the count for step ${n}. There are ${cur} ways to reach the top.`, show(-1, true), [['answer', cur]], { end: true });
    F.res = cur; return F;
  },
});

DSA.problem({
  num: 91,
  full: {
    text: [
      'A message of capital letters was turned into digits. Each letter became its place in the alphabet: A became 1, B became 2, and so on up to Z, which became 26. The numbers were written one after another without spaces.',
      'You get the digits as a string s. Cut s into pieces so that each piece is the number of a letter. These rules hold:',
      ['Every digit belongs to exactly one piece, and the order stays the same.', 'A piece is a number from 1 to 26.', 'A piece may not start with 0. So "6" is fine, but "06" and "0" are not.'],
      'Return the number of different ways to cut s. If no way exists, return 0.',
    ],
    input: [['s', 'string', 'the digits of the message']],
    output: ['number', 'the number of ways to cut s into letter numbers, or 0'],
    limits: ['1 ≤ s.length ≤ 100', 's holds only the digits 0 to 9, and it may start with 0.', 'The answer is below 2³¹.'],
    fits: d => { if (!/^[0-9]{1,100}$/.test(d.s)) return false; let a = 1, b = 1; for (let i = 0; i < d.s.length; i++) { const two = Number(d.s.slice(i - 1, i + 1)); [a, b] = [b, (d.s[i] === '0' ? 0 : b) + (i && two >= 10 && two <= 26 ? a : 0)]; } return b < 2 ** 31; },
    notes: [
      'There are three ways: 2 2 6 1, 22 6 1 and 2 26 1. The piece 61 is above 26, so it is never allowed.',
      'The 0 must stay with the 2 before it, as 20. After that, 63 is above 26. So only 1 20 6 3 is left.',
      'The first 0 must go with the 1, as 10. The rest is "01", and no piece can start with its 0. So there is no way.',
    ],
  },
  ask: 'Letters A to Z are written as the numbers 1 to 26. You get a string of digits. Count the ways to split it into numbers from 1 to 26. A piece may not start with 0.',
  signals: ['Count the ways to split a string, where each piece has one or two characters.', 'The count for the first i digits depends only on the counts for i − 1 and for i − 2 digits.'],
  hints: ['Look at the end of the string. The last letter used either one digit or two digits.', 'One digit works unless it is 0. Two digits work when they form a number from 10 to 26.', 'Keep two counts: one without the last digit, one without the last two digits. Add the first if the last digit is valid. Add the second if the last pair is valid.'],
  idea: 'A decoding is one way to read digits as letters. A prefix is the first digits of s. Every decoding of a prefix ends with a one-digit letter or a two-digit letter, so the two groups do not overlap. The first group is as large as the count without the last digit. The second is as large as the count without the last two. A choice that is not valid adds nothing.',
  steps: ['prev and cur hold the ways for the two shorter prefixes. cur starts at 1: the empty prefix has one decoding. The first round does not use prev, so its start value does not matter.', 'For each new digit, start ways at 0.', 'If the digit is not 0, add cur.', 'If the last two digits form a number from 10 to 26, add prev.', 'Shift: prev = cur and cur = ways. Return cur at the end.'],
  key: 'The last letter comes from one digit or from two digits. Add both ways.',
  recap: ['Start: an empty text has 1 way.', 'Last digit is not 0: add the ways of the text without this digit.', 'Last two digits are 10 to 26: add the ways of the text without these two.', 'Neither is possible: there are 0 ways.'],
  cx: 'O(n) time: two checks for each digit. O(1) space: only the last two counts are kept.',
  traps: ['Adding cur without a check for 0. The 0 then counts as a letter, and "10" gives 2, not 1.', 'Leaving out the lower limit 10 for a pair. Then "05" in "105" passes as a letter, and the result is larger than the correct 1.', 'Starting cur at 0. The empty prefix then has no way, every later count stays 0, and "12" gives 0, not 2.'],
  follow: '639 Decode Ways II adds a "*" that can be any digit from 1 to 9. The shape stays the same, but each choice is multiplied by the number of valid ways to fill in its stars. A single "*" gives 9 ways, and "1*" as a pair gives 9 too.',
  fn: 'numDecodings',
  code: [
    'function numDecodings(s) {',
    '  let prev = 1, cur = 1;       // ways for the first i - 2 digits and the first i - 1 digits',
    '  for (let i = 1; i <= s.length; i++) {',
    '    let ways = 0;',
    "    if (s[i - 1] !== '0') ways += cur;                    // last digit alone is a letter",
    '    const two = i >= 2 ? Number(s.slice(i - 2, i)) : 0;',
    '    if (two >= 10 && two <= 26) ways += prev;             // last two digits are a letter',
    '    prev = cur;',
    '    cur = ways;',
    '  }',
    '  return cur;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: '2261' }, { s: '12063' }, { s: '1001' }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7); let s = ''; for (let k = 0; k < n; k++) s += pick(['0', '1', '1', '1', '2', '2', '2', '3', '6', '7', '9']); return { s }; },
  tests: [[{ s: '12' }, 2], [{ s: '226' }, 3], [{ s: '06' }, 0], [{ s: '0' }, 0], [{ s: '7' }, 1], [{ s: '10' }, 1], [{ s: '27' }, 1], [{ s: '100' }, 0], [{ s: '11106' }, 2], [{ s: '30' }, 0], [{ s: '2101' }, 1]],
  // Slow and independent: read from the left and try every first piece of one or two digits.
  brute: d => { const go = rest => { if (rest === '') return 1; if (rest[0] === '0') return 0; let total = go(rest.slice(1)); if (rest.length >= 2 && Number(rest.slice(0, 2)) <= 26) total += go(rest.slice(2)); return total; }; return go(d.s); },
  run(d) {
    const str = d.s, F = [], s = rec(F), tab = [1]; let prev = 1, cur = 1;
    const letter = k => String.fromCharCode(64 + k);
    const pre = m => (m === 0 ? 'the empty prefix' : m === 1 ? 'the first digit' : `the first ${m} digits`);
    const none = m => (m === 1 ? 'the first digit has no decoding' : `the first ${m} digits have no decoding`);
    const fol = (k, m) => (k === 1 ? `the 1 decoding of ${pre(m)}` : `each of the ${k} decodings of ${pre(m)}`);
    const show = (i, pair) => [A('s', str.split(''), { cls: x => (x === i - 1 ? 'on' : pair && x === i - 2 ? 'r2' : x < i - 1 ? 'pre' : ''), ptrs: i >= 1 && i <= str.length ? [{ n: 'i − 1', i: i - 1, c: 'p1' }] : [] }), strip('ways to decode the first k digits', tab, x => (x === tab.length - 1 ? 'hit' : ''), 12)];
    s(2, 'The empty prefix has exactly one decoding: no letters. So cur = 1. prev also starts at 1, but the first round does not use it.', show(0), [['prev', prev], ['cur', cur]]);
    for (let i = 1; i <= str.length; i++) {
      let ways = 0; const ch = str[i - 1];
      if (ch !== '0') ways += cur;
      s(5, ch !== '0' && cur === 0 ? `Digit "${ch}" alone is the letter ${letter(Number(ch))}. But ${none(i - 1)}, so it adds nothing. ways = 0.` : ch !== '0' ? `Digit "${ch}" alone is the letter ${letter(Number(ch))}. It can follow ${fol(cur, i - 1)}, so ways = ${ways}.` : 'Digit "0" alone is not a letter. This choice adds nothing, so ways stays 0.', show(i), [['i', i], ['ways', ways], ['prev', prev], ['cur', cur]]);
      const two = i >= 2 ? Number(str.slice(i - 2, i)) : 0, pairText = i >= 2 ? str.slice(i - 2, i) : '', ok = two >= 10 && two <= 26;
      const yes = 'Yes, it is between 10 and 26', big = 'No, it is above 26', zero = 'No, a number cannot start with 0';
      const ask = i >= 2 ? { ask: { q: `The last two digits are "${pairText}". Can they be one letter?`, right: ok ? yes : two < 10 ? zero : big, wrong: [yes, big, zero].filter(x => x !== (ok ? yes : two < 10 ? zero : big)) } } : {};
      if (ok) ways += prev;
      s(7, i < 2 ? 'There is only one digit so far, so there is no pair to check.' : ok && prev === 0 ? `The pair "${pairText}" is the letter ${letter(two)}. But ${none(i - 2)}, so it adds nothing. ways stays ${ways}.` : ok ? `The pair "${pairText}" is the letter ${letter(two)}. It can follow ${fol(prev, i - 2)}, so ways = ${ways}.` : two < 10 ? `The pair "${pairText}" starts with 0, so it is not a letter. ways stays ${ways}.` : `The pair "${pairText}" is above 26, so it is not a letter. ways stays ${ways}.`, show(i, i >= 2), [['i', i], ['two', two], ['ways', ways], ['prev', prev], ['cur', cur]], ask);
      prev = cur; cur = ways; tab.push(cur);
      s(9, `${i === 1 ? 'The first digit has' : 'The first ' + i + ' digits have'} ${cur} decoding${cur === 1 ? '' : 's'}. Shift: prev = ${prev}, cur = ${cur}.${cur === 0 && prev === 0 ? ' Both are 0 now, so the answer can only be 0.' : ''}`, show(i, false), [['i', i], ['prev', prev], ['cur', cur]]);
    }
    s(11, `All digits are read. "${str}" can be decoded in ${cur} way${cur === 1 ? '' : 's'}.`, show(str.length + 2), [['answer', cur]], { end: true });
    F.res = cur; return F;
  },
});

DSA.problem({
  num: 213,
  full: {
    text: [
      'Houses stand in a circle, and the list nums gives the money in each one. In the list the circle is cut open: the house after the last one is the first one again.',
      'Choose the houses to rob. Two houses that stand directly next to each other may not both be chosen. This also holds for the first and the last house of the list.',
      'Return the largest amount of money you can collect. If there is only one house, it has no neighbour and you may take it.',
    ],
    input: [['nums', 'number[]', 'the money in each house, going once around the circle']],
    output: ['number', 'the largest total you can collect'],
    limits: ['1 ≤ nums.length ≤ 100', '0 ≤ nums[i] ≤ 1000'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 100 && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= 1000),
    notes: [
      'Take the houses with 2 and 9 for a total of 11. The last house with 1 cannot be added, because it stands next to the first one.',
      'Take the houses with 1 and 3, which gives 4. The other pair that is allowed, 2 and 1, gives only 3.',
      'In a circle of three, every house is next to both others. Only one can be taken, and the best holds 3.',
    ],
  },
  ask: 'Houses stand in a circle, each with some money. You may not rob two neighbours, and the first and the last house are neighbours too. Return the most money you can take.',
  signals: ['A row problem you already know, but the two ends are joined.', 'Leave one house out, and the rest of the circle is a row again.'],
  hints: ['What is the only new rule compared with houses in a row? Which two houses does it concern?', 'The first and the last house cannot both be robbed. So every plan leaves at least one of them alone.', 'Solve the row problem twice: once on all houses but the last, once on all houses but the first. Return the larger result.'],
  idea: 'Every valid plan leaves out the first house or the last house, or both. A plan without the last house is a plain row plan on houses 0 to n − 2. A plan without the first is a row plan on houses 1 to n − 1. Every row plan is also allowed on the circle, because one of the two end houses is out. So the better of the two row answers is the best plan.',
  steps: ['If there is one house, return its money.', 'Write the row method for a range lo..hi: take and skip start at 0.', 'For each house in the range: the new take is the old skip plus its money, the new skip is the larger old value.', 'Run it on houses 0 to n − 2, and again on houses 1 to n − 1.', 'Return the larger of the two results.'],
  key: 'First and last house are neighbours, so at least one of them stays out. Solve two rows.',
  recap: ['Only one house: return its money.', 'Leave out the last house: solve the normal House Robber.', 'Leave out the first house: solve it again.', 'Return the larger result: every allowed plan is in one of the two.'],
  cx: 'O(n) time: two passes over the houses. O(1) space: each pass keeps only take and skip.',
  traps: ['One house only: both ranges are empty and the answer would be 0. Return that house directly.', 'Running the row method once on all houses. It can take the first and the last house together. With 2, 3, 2 it gives 4, but the answer is 3.', 'Removing both the first and the last house in one run. That loses the plans which use one of them.'],
  follow: 'House Robber III (337) puts the houses in a binary tree. Each node returns two numbers: the best with that node and the best without it.',
  fn: 'rob',
  code: [
    'function rob(nums) {',
    '  if (nums.length === 1) return nums[0];',
    '  const robRow = (lo, hi) => {          // House Robber I on houses lo..hi',
    '    let take = 0, skip = 0;',
    '    for (let i = lo; i <= hi; i++) {',
    '      [take, skip] = [skip + nums[i], Math.max(take, skip)];',
    '    }',
    '    return Math.max(take, skip);',
    '  };',
    '  const n = nums.length;',
    '  return Math.max(robRow(0, n - 2), robRow(1, n - 1));',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [2, 7, 9, 3, 1] }, { nums: [1, 2, 3, 1] }, { nums: [2, 3, 2] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), 1, 9) }),
  tests: [[{ nums: [2, 3, 2] }, 3], [{ nums: [1, 2, 3, 1] }, 4], [{ nums: [1, 2, 3] }, 3], [{ nums: [5] }, 5], [{ nums: [4, 9] }, 9], [{ nums: [0, 0] }, 0], [{ nums: [9, 1, 1, 9] }, 10], [{ nums: [1, 3, 1, 3, 100] }, 103]],
  // Slow and independent: try every set of houses and keep the best set with no two neighbours on the circle.
  brute: d => { const a = d.nums, n = a.length; let best = 0; for (let mask = 0; mask < (1 << n); mask++) { let ok = true, sum = 0; for (let i = 0; i < n; i++) if (mask & (1 << i)) { sum += a[i]; if (n > 1 && (mask & (1 << ((i + 1) % n)))) ok = false; } if (ok) best = Math.max(best, sum); } return best; },
  run(d) {
    const a = d.nums, n = a.length, F = [], s = rec(F), done = [];
    const show = (lo, hi, i) => [A('houses in a circle: the last one is next to the first', a, { cls: x => (lo === undefined ? '' : x < lo || x > hi ? 'out' : x === i ? 'on' : i !== undefined && x < i ? 'pre' : 'sel'), ptrs: i !== undefined && i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }), L('results of the row runs', done)];
    if (n === 1) { s(2, `There is only one house, so it has no neighbour. Take its ${a[0]}.`, [A('houses', a, { cls: () => 'hit' })], [['answer', a[0]]], { end: true }); F.res = a[0]; return F; }
    s(10, `n = ${n}. House 0 and house ${n - 1} are neighbours, so no plan uses both. Solve two rows: one without the last house, one without the first.`, show(), [['n', n]]);
    let asked = 0;
    const robRow = (lo, hi, name) => {
      let take = 0, skip = 0;
      s(4, `Row run on houses ${lo} to ${hi}: ${name}. Start with take = 0 and skip = 0.`, show(lo, hi), [['lo', lo], ['hi', hi], ['take', take], ['skip', skip]]);
      for (let i = lo; i <= hi; i++) {
        const nt = skip + a[i], ns = Math.max(take, skip);
        const ask = i > lo && asked++ < 3 ? { ask: { q: `House ${i} has ${a[i]}. Now take = ${take} and skip = ${skip}. What are the new values?`, right: `take ${nt}, skip ${ns}`, wrong: others(`take ${nt}, skip ${ns}`, [`take ${take + a[i]}, skip ${ns}`, `take ${nt}, skip ${Math.max(nt, skip)}`, `take ${nt}, skip ${Math.min(take, skip)}`, `take ${nt + 1}, skip ${ns}`, `take ${nt}, skip ${ns + 1}`]) } } : {};
        const note = `House ${i} (${a[i]}): take = old skip + ${a[i]} = ${skip} + ${a[i]} = ${nt}. skip = max(${take}, ${skip}) = ${ns}.`;
        [take, skip] = [nt, ns];
        s(6, note, show(lo, hi, i), [['i', i], ['take', take], ['skip', skip]], ask);
      }
      const res = Math.max(take, skip);
      done.push(`houses ${lo}..${hi}: ${res}`);
      s(8, `This row is finished. Its best total is max(${take}, ${skip}) = ${res}.`, show(lo, hi, hi + 1), [['take', take], ['skip', skip], ['result', res]]);
      return res;
    };
    const r1 = robRow(0, n - 2, 'the last house is left out'), r2 = robRow(1, n - 1, 'the first house is left out'), res = Math.max(r1, r2);
    s(11, `Without the last house: ${r1}. Without the first house: ${r2}. The answer is the larger one, ${res}.`, show(), [['answer', res]], { end: true, ask: { q: `The two row runs gave ${r1} and ${r2}. What is returned?`, right: String(res), wrong: others(res, [r1 + r2, Math.min(r1, r2), res + 1]) } });
    F.res = res; return F;
  },
});
})();
