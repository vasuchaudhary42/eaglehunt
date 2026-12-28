// Full lessons for js/problems/dp-5.js: one running number (53), two (152), trading as states (714, 309, 188) and ranges (312).
(() => {
const INF = -Infinity;
// A table whose texts stay on one line on a phone: a short text in a cell or a heading must not break.
const keep = v => (typeof v === 'string' ? v.replace(/ /g, '\u00a0').replace(/\]\[/g, ']\u2060[') : v);
const grid = (label, rows, o = {}) => G(label, rows.map(r => r.map(c => ({ ...c, v: keep(c.v) }))), { ch: o.ch && o.ch.map(keep), rh: o.rh && o.rh.map(keep) });
const fm = v => (v === null ? '·' : v === INF ? '−∞' : typeof v === 'number' && v < 0 ? '−' + -v : v);
// A table. rows: { name: [values] }, null = not known yet. m: { '02': 'on' } -> row 0, column 2.
const table = (label, ch, rows, m = {}) => grid(label, Object.values(rows).map((r, i) => r.map((v, j) => ({ v: fm(v), c: m[`${i}${j}`] || '' }))), { ch, rh: Object.keys(rows) });
const row = (label, a, m = {}, ptrs = []) => A(label, a.map(fm), { cls: i => m[i] || '', ptrs });

// 53: the first six values of example 1, and for each place the best sum that ends there
const N53 = [-2, 1, -3, 4, -1, 2], C53 = [-2, 1, -2, 4, 3, 5], B53 = [-2, 1, 1, 4, 4, 5];
const upTo = (a, n) => a.map((v, i) => (i < n ? v : null));
const t53 = (label, n, m, best) => table(label, [0, 1, 2, 3, 4, 5], best ? { nums: N53, cur: upTo(C53, n), best: upTo(B53, n) } : { nums: N53, cur: upTo(C53, n) }, m);

DSA.lesson(53, {
  hand: {
    ask: 'Which sum is the largest that one piece of this array can have?',
    why: 'The piece 4, −1, 2, 1 has the sum 6. The −1 stands inside it and must be counted. One more value on either side makes the sum smaller.',
    wrong: [
      [12, 'This adds all the positive values and leaves out the negative ones. A piece has no gaps.'],
      [4, 'This is the largest single value. The piece may go on through the −1, because 2 and 1 after it give more back.'],
      [1, 'This is the sum of the whole array. You may leave out values at both ends.'],
    ],
  },
  ideas: [
    {
      name: 'Try every piece', cx: ['O(n²)', 'O(1)'],
      say: 'Take each place as a start. From there add one value after the other, and remember the largest sum that you see.',
      code: ['function maxSubArray(nums) {', '  let best = -Infinity;', '  for (let i = 0; i < nums.length; i++) {', '    let sum = 0;', '    for (let j = i; j < nums.length; j++) {', '      sum += nums[j];', '      best = Math.max(best, sum);', '    }', '  }', '  return best;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'Every start adds up the same later values again. With 100,000 values that is about 5 billion additions.' },
      learn: 'One walk must be enough. So we need one running sum that knows when to start again.',
    },
    {
      name: 'Go back to 0', cx: ['O(n)', 'O(1)'],
      say: 'Walk once and add each value to a running sum. When the sum falls below 0, set it back to 0. Remember the largest sum.',
      code: ['function maxSubArray(nums) {', '  let sum = 0, best = 0;', '  for (const x of nums) {', '    sum = Math.max(0, sum + x);', '    best = Math.max(best, sum);', '  }', '  return best;', '}'],
      fails: { d: { nums: [-3, -1, -2] }, why: 'All values are negative, so the running sum is always 0. But 0 is the sum of an empty piece, and that is not allowed. The best real piece is −1 alone.' },
      learn: 'The running number must always belong to a real piece, one that contains the value we stand on.',
    },
  ],
  best: { name: 'Best sum ending here', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'values', n: [100, 10000, 100000] },
  see: () => [
    { note: 'We use the first six values of example 1. Every piece has a last value, so sort the pieces by their last place. These four pieces end at place 3, on the 4. The largest of their sums is what we store for place 3. We call it cur.', panels: [row('nums, and we stand on place 3', N53, { 3: 'on', 4: 'out', 5: 'out' }), grid('all pieces that end at place 3', [['nothing', 4], ['−3', 1], ['1, −3', 2], ['−2, 1, −3', 0]].map(([a, b], i) => [{ v: a, c: '' }, { v: b, c: i ? '' : 'hit' }]), { ch: ['before the 4', 'sum with the 4'] })] },
    { ask: { q: 'Three of these pieces have something before the 4. Which of the three can still be the best one?', right: 'Only the one whose first part has the largest sum', wrong: ['Only the longest one, because it holds the most values', 'Each of them, so we must add them all up again'] },
      note: 'Take the 4 away. The three first parts all end at place 2, and all get the same 4 added. So only the best of them matters: 1 − 3 = −2. That is the number already stored for place 2.', panels: [t53('cur = the best sum of a piece that ends here', 3, { '02': 'sel', 12: 'sel', '03': 'on' })] },
    { ask: { q: 'So there are two choices: take the 4 alone, or add it to the best past. When should we drop the past?', right: 'When its sum is below 0', wrong: ['When its last value is negative', 'When it is smaller than the new value'] },
      note: 'With the past we get −2 + 4 = 2. The 4 alone is 4. The next values, −1 and 2, are added to both sums. So the piece with the past stays 2 behind, whatever comes later. We drop the past, and a new piece starts here.', panels: [t53('cur = the larger of 4 and −2 + 4', 4, { 12: 'bad', '03': 'on', 13: 'on' }), table('the sum after each value, with and without the past', ['4', '−1', '2'], { 'with −2': [2, 1, 3], 'without': [4, 3, 5] }, { '00': 'out', '01': 'out', '02': 'out', 10: 'hit', 11: 'hit', 12: 'hit' })] },
    { ask: { q: 'After the 4 comes −1, and cur falls from 4 to 3. Then comes the 2. Why do we not start a new piece at this 2?', right: 'The past of 3 still makes the sum larger', wrong: ['A piece may start again only once in a walk', 'A longer piece always has the larger sum'] },
      note: 'At the −1, cur must end on that value, so it is counted: 4 − 1 = 3. A negative value alone is no reason to drop the past. The sum 3 is above 0, so it helps: 3 + 2 = 5, and the 2 alone is only 2.', panels: [t53('a smaller cur can still help', 6, { 13: 'r2', 14: 'sel', 15: 'on' })] },
    { note: 'Where do we start? At place 0 there is only one piece, the value itself. So the first cur is nums[0], here −2, and not 0. Each cur needs only the one before it, so we fill from left to right.', panels: [t53('the start value at place 0', 6, { '00': 'on', 10: 'on' })] },
    { ask: { q: 'We know cur for every place. Which number is the answer to the task?', right: 'The largest cur of all places', wrong: ['The cur of the last place', 'The sum of all cur above 0'] },
      note: 'The best piece ends at some place, but not always at the last one. best remembers the largest cur so far. We read only the last cur and the last best, so two variables replace the table.', panels: [t53('best = the largest cur so far', 6, { 25: 'hit', 15: 'sel' }, true)] },
    { ask: { q: 'Example 3 has only negative values: −3, −1, −2. At place 1 the value is −1, and the old cur is −3. What is the new cur?', right: '−1', wrong: ['−4', '0'] },
      note: 'The past is below 0, so the −1 stands alone. At place 2 the past is −1, and it is dropped too: −2 is larger than −1 − 2 = −3. No cur is 0, because each piece holds at least one value. The largest cur is −1, and that is the answer.', panels: [table('example 3: all values are negative', [0, 1, 2], { nums: [-3, -1, -2], cur: [-3, -1, -2], best: [-3, -1, -1] }, { 11: 'on', 12: 'sel', 22: 'hit' })] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 2], what: 'cur is the best sum that ends at place 0. best is the best sum of all places so far. Both are nums[0].', why: 'One value is the only piece there. With 0 we would allow an empty piece.' },
    { name: 'Restart or extend', lines: [3, 4], what: 'Go from left to right. The new cur is the value alone, or the value plus the old cur.', why: 'The larger one wins. The value alone wins exactly when the old cur is below 0.' },
    { name: 'Remember the best', lines: [5, 6], what: 'Raise best when cur is larger.', why: 'The next value may make cur smaller. The best piece may already be behind us.' },
    { name: 'Answer', lines: [7, 7], what: 'Return best.', why: 'Every piece ends somewhere, so its place was visited and its sum is not above best.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'With which values do we start?', wrong: ['let cur = nums[0], best = 0;', 'let cur = 0, best = 0;'], why: ['When all values are negative, best stays 0. No real piece has that sum.', 'The loop starts at place 1, so nums[0] would never be counted. For one single 1 the result is 0.'] },
      { line: 4, q: 'What is the best sum that ends at place i?', wrong: ['cur = Math.max(cur, cur + nums[i]);', 'cur = Math.max(0, cur + nums[i]);'], why: ['This may keep the old sum and skip nums[i]. Later values are then added across a gap.', 'The 0 stands for an empty piece. For −3, −1, −2 the result is 0 and not −1.'] },
      { line: 5, q: 'What do we remember after each place?', wrong: ['best = cur;', 'best = Math.max(best, nums[i]);'], why: ['This forgets earlier places. In example 1 the last cur is 5, but the best was 6.', 'This compares single values only. The sums of longer pieces never reach best.'] },
    ],
  },
  say: [
    'Every subarray ends somewhere. So for each place I ask: what is the best sum that ends exactly here?',
    'It is the value alone, or the value plus the best sum that ends one place before. I drop the past when it is below 0.',
    'I start with the first value, not with 0, because the subarray may not be empty.',
    'The answer is the largest of these sums. I keep only two numbers, so it is O(n) time and O(1) space.',
  ],
});

// 152: example 1. hi and lo for each place.
const X152 = [2, 3, -2, 4, -1], HI = [2, 6, -2, 4, 48], LO = [2, 3, -12, -48, -4];
const t152 = (label, n, m) => table(label, [0, 1, 2, 3, 4], { nums: X152, hi: upTo(HI, n), lo: upTo(LO, n) }, m);

DSA.lesson(152, {
  hand: {
    ask: 'Which product is the largest that one piece of this array can have?',
    why: 'Multiply all five values: 2 × 3 × (−2) × 4 × (−1) = 48. There are two negative values, so the minus signs cancel.',
    wrong: [
      [6, 'This stops before the −2, at 2 × 3. But a second negative value comes later and turns the sign back.'],
      [24, 'This multiplies 2, 3 and 4 and skips the −2. A piece has no gaps.'],
    ],
  },
  ideas: [
    {
      name: 'Keep the largest', cx: ['O(n)', 'O(1)'],
      say: 'Do the same as for the largest sum (53). For each place keep the largest product that ends there: the value alone, or the value times the largest product of the place before.',
      code: ['function maxProduct(nums) {', '  let cur = nums[0], best = nums[0];', '  for (let i = 1; i < nums.length; i++) {', '    cur = Math.max(nums[i], cur * nums[i]);', '    best = Math.max(best, cur);', '  }', '  return best;', '}'],
      fails: { d: { nums: [-2, 3, -4] }, why: 'At the 3 the code keeps 3 and forgets −2 × 3 = −6. That looks right, because −6 is small. Then comes the −4, and −6 × (−4) = 24 would be the best. The −6 is gone.' },
      learn: 'A product that is bad now can become the best one later. We must find out which bad ones to keep.',
    },
  ],
  best: { name: 'Largest and smallest', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'This is example 1. We stand at place 2, on the first −2. Three pieces end here, and these are their products. With a sum we would keep only the largest one, −2. Let us see what the next value does to all three.', panels: [row('nums', X152, { 2: 'on', 3: 'out', 4: 'out' }), grid('all pieces that end at place 2', [['2, 3, −2', -12], ['3, −2', -6], ['−2', -2]].map(([a, b]) => [{ v: a, c: '' }, { v: fm(b), c: 'sel' }]), { ch: ['piece', 'product'] })] },
    { ask: { q: 'Suppose the next value is negative, for example −1. Which of the three products gives the largest result?', right: '−12', wrong: ['−2', '−6'] },
      note: 'Times 4, the order stays the same: −2 gives the largest result. Times −1, the order turns round: now −12 gives the largest. The −6 in the middle is never first or last, so nobody needs it.', panels: [grid('the same three products, multiplied', [[-12, -48, 12], [-6, -24, 6], [-2, -8, 2]].map((r, i) => r.map((v, j) => ({ v: fm(v), c: i === 1 ? 'out' : (i === 2) === (j < 2) ? 'hit' : 'r2' }))), { ch: ['product', '× 4', '× (−1)'] })] },
    { note: 'So we store two numbers for each place. hi is the largest product of a piece that ends here. lo is the smallest one. At place 0 there is only one piece, so both start as nums[0]. Then we fill from left to right.', panels: [t152('hi and lo up to place 2', 3, { 10: 'sel', 20: 'sel', 12: 'on', 22: 'on' })] },
    { ask: { q: 'The next value x is 4. The old hi is −2 and the old lo is −12. What is the new hi?', right: '4', wrong: ['−8', '−2'] },
      note: 'There are two choices for the piece: x alone, or x behind a piece that ends one place before. hi is the larger of 4 and −2 × 4 = −8. lo is the smaller of 4 and −12 × 4 = −48.', panels: [t152('x = 4: hi starts again, lo goes on', 4, { '03': 'on', 12: 'sel', 22: 'r2', 13: 'on', 23: 'on' })] },
    { ask: { q: 'Now x is −1. The old hi is 4 and the old lo is −48. How does the new hi come about?', right: 'lo × x', wrong: ['hi × x', 'x alone'] },
      note: 'For a negative x the two change roles. So the code first swaps hi and lo. After that the same two lines work for every x: 48 is larger than −1, and −4 is smaller than −1.', panels: [table('x = −1, step by step', ['before', 'swapped', '× x'], { hi: [4, -48, 48], lo: [-48, 4, -4] }, { '00': 'sel', 10: 'r2', '01': 'r2', 11: 'sel', '02': 'hit', 12: 'on' })] },
    { ask: { q: 'Suppose one more value comes, a 0. What are hi and lo at that place?', right: 'Both are 0', wrong: ['Both become 1, to start again', '48 and −4, the 0 is skipped'] },
      note: 'Every piece that ends on the 0 has the product 0. After it, a value 5 gives hi = 5: the value alone beats 0 × 5. So the restart comes from the same rule. And the 0 itself may be the answer, as in −2, 0, −1.', panels: [table('two more values: 0 and 5', ['x = −1', 'x = 0', 'x = 5'], { hi: [48, 0, 5], lo: [-4, 0, 0] }, { '01': 'on', 11: 'on', '02': 'sel' })] },
    { note: 'The best piece may end anywhere, so best remembers the largest hi of all places. lo is never larger than hi, so we need not look at it here. It is only kept for a negative value that may come later.', panels: [t152('the largest hi is 48', 5, { 14: 'hit' })] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 2], what: 'hi and lo are the largest and the smallest product that end at place 0. best is the answer so far.', why: 'Only one piece ends at place 0, so all three are nums[0].' },
    { name: 'Swap for a minus', lines: [3, 5], what: 'Take the next value x. If it is below 0, swap hi and lo.', why: 'A negative value makes the largest result out of the smallest product. After the swap each number has the right partner.' },
    { name: 'Restart or extend', lines: [6, 7], what: 'Each of the two is x alone, or x times its old number.', why: 'These are the only two forms of a piece that ends here. After a 0, x alone can win again.' },
    { name: 'Remember the best', lines: [8, 10], what: 'Raise best when hi is larger, and return it at the end.', why: 'hi can fall again at the next value, for example at a 0.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What must happen when x is negative?', wrong: ['if (x < 0) hi = lo;', 'if (hi < 0) [hi, lo] = [lo, hi];'], why: ['The old hi is lost. But lo needs it now: the largest product times a negative value gives the smallest one.', 'The sign of x turns the order round, not the sign of the past. For −2, 3, −4 this misses the 24.'] },
      { line: 6, q: 'What is the largest product that ends at x?', wrong: ['hi = Math.max(hi, hi * x);', 'hi = hi * x;'], why: ['This may keep the old product and skip x. The next value is then multiplied across a gap.', 'The piece can never start again at x. For 0, 2 the result is 0 and not 2.'] },
      { line: 7, q: 'What is the smallest product that ends at x?', wrong: ['lo = Math.min(x, hi * x);', 'lo = x;'], why: ['hi was changed in the line before. lo needs its own old number, not the new hi.', 'This forgets the longer pieces. In example 1 the −48 is never built, so the 48 is missed.'] },
    ],
  },
  say: [
    'For each place I look at all pieces that end there. For a sum, the best one would be enough.',
    'For a product it is not enough. A negative value turns the smallest product into the largest one. So I keep both, hi and lo.',
    'If x is negative I swap them. Then each one is x alone, or x times its old number.',
    'Both start with the first value, and the answer is the largest hi. That is O(n) time and O(1) space.',
  ],
});

// 714: example 2, prices 1 3 7 5 10 3 with fee 3. Best money at the end of each day.
const P714 = [1, 3, 7, 5, 10, 3], CASH = [0, 0, 3, 3, 6, 6], HOLD = [-1, -1, -1, -1, -1, 3];
const t714 = (label, n, m) => table(label, ['d0', 'd1', 'd2', 'd3', 'd4', 'd5'], { price: P714, cash: upTo(CASH, n), hold: upTo(HOLD, n) }, m);

DSA.lesson(714, {
  hand: {
    preset: 1,
    ask: 'Each complete trade costs a fee of 3. What is the largest total profit?',
    why: 'Buy at 1, sell at 10 and pay the fee once: 10 − 1 − 3 = 6. No other plan earns more.',
    wrong: [
      [9, 'This is 10 − 1. The fee of 3 is missing.'],
      [8, 'This takes 1 to 7 and 5 to 10, which is 6 + 5, and pays only one fee. Two trades cost two fees.'],
      [3, 'This pays the fee when buying and again when selling. One trade pays it once.'],
    ],
  },
  ideas: [
    {
      name: 'Sell at every profit', cx: ['O(n)', 'O(1)'],
      say: 'Remember the lowest price. As soon as a sale earns more than the fee, sell and take the profit. Then look for the next low price.',
      code: ['function maxProfit(prices, fee) {', '  let low = prices[0], total = 0;', '  for (const p of prices) {', '    if (p < low) low = p;', '    else if (p - low > fee) {', '      total += p - low - fee;     // sell now', '      low = p;', '    }', '  }', '  return total;', '}'],
      fails: { d: { prices: [1, 3, 7, 5, 10, 3], fee: 3 }, why: 'The code sells at 7 and buys again at 5. That saves the fall of 2, but it costs a second fee of 3. Keeping the share until 10 is better.' },
      learn: 'On the day with price 7 we cannot know yet if a sale is right. So do not decide: carry both results on.',
    },
  ],
  best: { name: 'With and without a share', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'It is the evening of day 2. Plan A sold today at 7. Plan B still has its share. Which plan can we throw away now?', right: 'Neither of them', wrong: ['Plan B, it has less money', 'Plan A, it sold too early'], show: [B('prices of example 2, and day 2 is today', P714, { cls: i => (i === 2 ? 'on' : i > 2 ? 'out' : 'pre') }), table('two plans after day 2', ['money', 'share'], { A: [3, 'no'], B: [-1, 'yes'] })] },
      note: 'Money starts at 0. Plan B paid 1, so it has −1 and a share. If the price falls, plan A is better. If it rises to 10, plan B gets −1 + 10 − 3 = 6 and wins. The two are in different states, so we cannot compare them.', panels: [table('plan A buys again at 5, plan B waits', ['day 2', 'day 3', 'sell at 10'], { A: [3, -2, 5], B: [-1, -1, 6] }, { '02': 'sel', 12: 'hit' })] },
    { ask: { q: 'Two other plans both have a share this evening. One bought at 1 and has −1. One bought at 3 and has −3. Which one do we keep?', right: 'Only the one with −1', wrong: ['Both, they bought on different days', 'Only the one with −3, it bought later'] },
      note: 'From now on both can do exactly the same things. So the one that is ahead by 2 stays ahead by 2. For each state one number is enough: the most money you can have in it.', panels: [table('same state, so compare', ['money', 'share'], { 'buy at 1': [-1, 'yes'], 'buy at 3': [-3, 'yes'] }, { '00': 'hit', 10: 'out', 11: 'out' })] },
    { ask: { q: 'cash is the most money without a share, and hold is the most money with one. What is hold before day 0?', right: '−∞: it is not possible yet', wrong: ['0: nothing was paid yet', 'Minus the first price: we must buy'] },
      note: 'Nobody can own a share before the first day. −∞ loses every comparison, so this state cannot be used by mistake. cash starts at 0. On day 0 we may buy at 1: hold = 0 − 1 = −1.', panels: [table('the start, and day 0', ['start', 'day 0'], { cash: [0, 0], hold: [INF, -1] }, { 10: 'r2', '00': 'sel', 11: 'on' })] },
    { ask: { q: 'Day 2 has the price 7. The evening before, cash was 0 and hold was −1. What is cash now?', right: '3', wrong: ['6', '0'] },
      note: 'Ask what was done last to have no share tonight. Either nothing, so cash stays 0. Or a sale today: hold + price − fee = −1 + 7 − 3 = 3. We store the larger one.', panels: [t714('d2: a sale is better', 3, { 11: 'sel', 21: 'r2', '02': 'on', 12: 'on' })] },
    { ask: { q: 'Day 3 has the price 5. cash is 3 and hold is −1. What is hold after today?', right: '−1', wrong: ['−2', '−5'] },
      note: 'hold keeps the old share, or buys today: cash − price = 3 − 5 = −2. That −2 is the plan that sold at 7. The −1 is the plan that never sold. So here the sale at 7 loses, one day after it, without any special rule.', panels: [t714('d3: keep −1, not −2', 4, { 12: 'r2', 22: 'sel', '03': 'on', 23: 'hit' })] },
    { note: 'Day 4: cash = −1 + 10 − 3 = 6. Each day needs only the evening before, so we go through the days in order with two variables. The answer is cash. A share that is never sold has cost money and brought nothing.', panels: [t714('the answer is the last cash', 6, { 23: 'sel', 14: 'on', 15: 'hit' })] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 2], what: 'cash is the most money without a share, and hold is the most money with one. We start with 0 and −∞.', why: 'Before the first day you own nothing. −∞ means that this state is not possible yet.' },
    { name: 'No share tonight', lines: [3, 4], what: 'For each price: keep cash, or sell the share today and pay the fee.', why: 'These are the only two ways to end the day without a share. The fee is paid here, once for each trade.' },
    { name: 'A share tonight', lines: [5, 6], what: 'Keep the share, or buy one today with cash.', why: 'cash may come from a sale on the same day. That is safe: selling and buying at one price only costs the fee, so it never wins.' },
    { name: 'Answer', lines: [7, 7], what: 'Return cash.', why: 'A plan that ends with a share would have more money if it had not bought that share.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How much money do we have in each state before day 0?', wrong: ['let cash = 0, hold = 0;', 'let cash = -Infinity, hold = -Infinity;'], why: ['hold = 0 means a share for free. The first day could sell a share that nobody bought.', 'Owning nothing with 0 money is possible. Without that start nobody can ever buy.'] },
      { line: 4, q: 'What is the most money without a share after today?', wrong: ['cash = Math.max(cash, hold + p);', 'cash = hold + p - fee;'], why: ['The fee is never paid. Then every small rise looks like a profit.', 'This sells every day, also when the price is bad. The better old cash is lost.'] },
      { line: 5, q: 'What is the most money with a share after today?', wrong: ['hold = Math.max(hold, -p);', 'hold = Math.max(hold, cash - p - fee);'], why: ['This forgets the profit of earlier trades. The result is only the best single trade.', 'The fee is already paid at the sale. This charges it twice for each trade.'] },
    ],
  },
  say: [
    'Selling at every profit is wrong, because after a small fall I pay the fee a second time.',
    'I cannot know today if selling is right. But my future depends only on one thing: do I have a share or not?',
    'So I keep the most money for both states. cash is the old cash, or a sale today minus the fee. hold is the old hold, or a purchase from cash.',
    'cash starts at 0 and hold at minus infinity. The answer is cash, in O(n) time and O(1) space.',
  ],
});

// 309: example 1, prices 1 2 3 0 2. Three states at the end of each day.
const P309 = [1, 2, 3, 0, 2], S3 = { hold: [-1, -1, -1, 1, 1], sold: [INF, 1, 2, -1, 3], rest: [0, 0, 1, 2, 2] };
const t309 = (label, n, m) => table(label, ['d0', 'd1', 'd2', 'd3', 'd4'], { price: P309, hold: upTo(S3.hold, n), sold: upTo(S3.sold, n), rest: upTo(S3.rest, n) }, m);
const states = (label, c = {}, w = {}) => GR(label,
  [{ id: 'h', v: 'hold', x: 0.5, y: 0, c: c.h || '' }, { id: 's', v: 'sold', x: 1, y: 0.9, c: c.s || '' }, { id: 'r', v: 'rest', x: 0, y: 0.9, c: c.r || '' }],
  [{ a: 'h', b: 's', dir: true, c: w.hs || '', w: '+x' }, { a: 's', b: 'r', dir: true, c: w.sr || '', w: 'wait' }, { a: 'r', b: 'h', dir: true, c: w.rh || '', w: '−x' }]);

DSA.lesson(309, {
  call: (f, d) => f(d.p),
  hand: {
    ask: 'After a sale you must wait one day before you buy again. What is the largest total profit?',
    why: 'Buy at 1 and sell at 2. The day with price 3 is the waiting day. Then buy at 0 and sell at 2. That is 1 + 2 = 3.',
    wrong: [
      [4, 'This sells at 3 and buys at 0 on the very next day. That day must be a waiting day.'],
      [2, 'This makes only one trade. If the first sale is one day earlier, at 2, there is time for a second trade.'],
    ],
  },
  ideas: [
    {
      name: 'Two states', cx: ['O(n)', 'O(1)'],
      say: 'Keep the most money with a share (hold) and without one (cash). After a sale we must wait, so buy only with the cash of the evening before, never with money from today.',
      code: ['function maxProfit(prices) {', '  let cash = 0, hold = -Infinity;', '  for (const x of prices) {', '    const c = Math.max(cash, hold + x);     // keep, or sell today', '    const h = Math.max(hold, cash - x);     // keep, or buy with the old cash', '    [cash, hold] = [c, h];', '  }', '  return cash;', '}'],
      fails: { d: { p: [1, 2, 3, 0, 2] }, why: 'This only stops a purchase on the day of the sale. The code sells at 3, and the next day it buys at 0 with that money. The number cash does not say when the last sale was.' },
      learn: 'Having no share means two different things: "I sold today" and "I am free to buy tomorrow".',
    },
  ],
  best: { name: 'Three states', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'So we make three states for the evening of a day. hold: you own a share. sold: you sold today. rest: you own nothing and did not sell today. For each state we store one number: the most money you can have in it.', panels: [table('three states in the evening', ['share?', 'may buy tomorrow?'], { hold: ['yes', 'no'], sold: ['no', 'no'], rest: ['no', 'yes'] }, { 11: 'bad', 21: 'hit' })] },
    { ask: { q: 'This evening you are in "sold". In which state can you be tomorrow evening?', right: 'Only in rest', wrong: ['In hold or in rest', 'In sold or in rest'] },
      note: 'An arrow is something you do on one day with price x. From sold there is only one way: wait. No arrow goes from sold to hold, so the rule is part of the picture. Not drawn: you can also stay in hold, or stay in rest.', panels: [states('the moves between two evenings', { s: 'on', r: 'sel' }, { sr: 'hit' })] },
    { ask: { q: 'Now look backwards. This evening you are in "hold". Where were you yesterday evening?', right: 'In hold or in rest', wrong: ['Only in rest', 'In hold or in sold'] },
      note: 'Follow the arrows backwards and each state gets its rule. hold: stay, or buy today. sold: sell today, there is no other way. rest: stay, or wait after a sale. With two choices we take the larger one.', panels: [table('today, from yesterday’s numbers', ['stay', 'move'], { hold: ['hold', 'rest − x'], sold: ['–', 'hold + x'], rest: ['rest', 'sold'] }, { '01': 'sel', 11: 'r2', 21: 'on' })] },
    { ask: { q: 'Before day 0 we own nothing: hold is −∞, rest is 0. Day 0 has the price 1. What is sold after day 0?', right: '−∞, there was no share to sell', wrong: ['0, nothing was earned', '1, the price of the day'] },
      note: 'sold = −∞ + 1, and that is still −∞: not possible. hold = 0 − 1 = −1. The code starts sold at 0. That does no harm, because this 0 can only go into rest, and rest is 0 already.', panels: [table('the start, and day 0', ['start', 'day 0'], { hold: [INF, -1], sold: [0, INF], rest: [0, 0] }, { 20: 'sel', '01': 'on', 11: 'on', 21: 'on' })] },
    { note: 'We fill day by day, because each day needs only the evening before. Look at day 2. rest is 1: that is the sale of day 1, one day later. sold is 2: that is the sale at price 3 today.', panels: [t309('up to day 2', 3, { 21: 'sel', 32: 'sel', 22: 'r2' })] },
    { ask: { q: 'Day 3 has the price 0, a good day to buy. How much money do we have to buy with?', right: '1', wrong: ['2', '−1'] },
      note: 'Buying reads rest, and rest is 1. The 2 stands in sold, because that sale was only yesterday. Here the first idea took the 2. Now hold = 1 − 0 = 1.', panels: [t309('day 3: buy from rest', 4, { 22: 'bad', 32: 'sel', '03': 'on', 13: 'on' })] },
    { note: 'Day 4: sold = 1 + 2 = 3. The last day can be a sale or a day without one, so the answer is the larger of sold and rest. hold is never the answer: its last purchase brought nothing.', panels: [t309('the answer is 3', 5, { 13: 'sel', '04': 'on', 24: 'hit', 34: 'r2' })] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 2], what: 'One number for each state: the most money you can have there. hold is −∞, sold and rest are 0.', why: 'Before the first day you cannot own a share, but you are free to buy.' },
    { name: 'Three new numbers', lines: [3, 6], what: 'For each price x work out hold, sold and rest for this evening: stay, or make the one move that leads there.', why: 'A purchase reads rest, never sold. So one day always lies between a sale and the next purchase.' },
    { name: 'Go to the next day', lines: [7, 8], what: 'Put all three new numbers in place at once.', why: 'If rest took in the sale of today at once, a purchase tomorrow would skip the waiting day.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the larger of sold and rest.', why: 'The best plan ends without a share. Its last sale was today or on an earlier day.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What is the most money with a share this evening?', wrong: ['const h = Math.max(hold, sold - x);', 'const h = Math.max(hold, Math.max(sold, rest) - x);'], why: ['The money of sold comes from a sale yesterday. Today is the waiting day, so it may not buy.', 'This allows a purchase one day after a sale. Example 1 then gives 4.'] },
      { line: 6, q: 'What is the most money when we rest this evening?', wrong: ['const r = Math.max(rest, s);', 'const r = sold;'], why: ['s is the sale of today. In rest it could buy tomorrow, and the waiting day is gone.', 'This forgets all older sales. After two days without a sale the profit is lost.'] },
      { line: 9, q: 'Which number is the answer?', wrong: ['return sold;', 'return rest;'], why: ['This is only right when the best plan sells on the last day. When prices fall at the end, it is too small.', 'rest does not know a sale on the last day. Example 1 then gives 2.'] },
    ],
  },
  say: [
    'With only "share" and "no share" I cannot see if the last sale was yesterday. So I use three states: hold, sold and rest.',
    'For each evening I store the most money in each state. A purchase reads rest. A sale goes to sold. sold becomes rest one day later.',
    'So the waiting day is built in: there is no move from sold to hold.',
    'hold starts at minus infinity. The answer is the larger of sold and rest, in O(n) time and O(1) space.',
  ],
});

// 188: k = 2, prices 1 5 3 8 2 6. The table after each day has one column for each trade number j.
const P188 = [1, 5, 3, 8, 2, 6];
const day188 = n => { const buy = [INF, INF, INF], sell = [0, 0, 0]; P188.slice(0, n).forEach(p => { for (let j = 1; j <= 2; j++) { buy[j] = Math.max(buy[j], sell[j - 1] - p); sell[j] = Math.max(sell[j], buy[j] + p); } }); return { buy, sell }; };
const t188 = (label, n, m) => table(label, ['j = 0', 'j = 1', 'j = 2'], day188(n), m);
const b188 = (label, d) => B(label, P188, { cls: i => (i === d ? 'on' : i < d ? 'pre' : 'out') });
const chain188 = GR('one step along an arrow = buy or sell', ['sell', 'buy', 'sell', 'buy', 'sell'].map((v, i) => ({ id: i, v, x: i / 4, y: i % 2 ? 0.75 : 0.1, c: i % 2 ? 'sel' : 'r2', lab: `j=${Math.ceil(i / 2)}` })), [0, 1, 2, 3].map(i => ({ a: i, b: i + 1, dir: true, c: '', w: i % 2 ? '+p' : '−p' })));

DSA.lesson(188, {
  hand: {
    ask: 'You may make at most 2 trades. What is the largest total profit?',
    why: 'Buy at 2 and sell at 6, then buy at 0 and sell at 3. That is 4 + 3 = 7.',
    wrong: [
      [4, 'This makes only one trade, 2 to 6. A purchase and its sale together are one trade, so a second one is still free.'],
      [6, 'This is the highest price minus the lowest one, 6 − 0. But the 0 comes after the 6, and you must buy first.'],
    ],
  },
  ideas: [
    {
      name: 'Take the k best climbs', cx: ['O(n log n)', 'O(n)'],
      say: 'Cut the prices into climbs: from each low point up to the next high point. Each climb is one trade. Sort them and take the k largest.',
      code: ['function maxProfit(k, prices) {', '  const climbs = [];', '  let low = prices[0];', '  for (let i = 1; i <= prices.length; i++) {', '    if (i === prices.length || prices[i] < prices[i - 1]) {', '      climbs.push(prices[i - 1] - low);   // the climb ends here', '      low = prices[i];', '    }', '  }', '  climbs.sort((a, b) => b - a);', '  return climbs.slice(0, k).reduce((sum, x) => sum + x, 0);', '}'],
      fails: { d: { k: 2, prices: [1, 5, 3, 8, 2, 6] }, why: 'The climbs are 4, 5 and 4, so the code takes 5 + 4 = 9. But one trade may hold through the small fall from 5 to 3. Buying at 1 and selling at 8 earns 7, and 2 to 6 earns 4 more.' },
      learn: 'Holding through a fall saves a trade. If that is worth it depends on how many trades are left, so count them.',
    },
  ],
  best: { name: 'Two numbers per trade', cx: ['O(n × k)', 'O(k)'] },
  see: () => [
    { ask: { q: 'It is the evening of day 3. What must we know about the past, besides our money and if we have a share?', right: 'How many trades are used', wrong: ['On which day we bought', 'At which price we bought'], show: [b188('new prices with k = 2, and day 3 is today', 3)] },
      note: 'The buying price was already taken from our money. So a state is: how many trades, and with a share or without. The circle "buy" with number j means: we hold share j. The circle "sell" means: j trades are done.', panels: [chain188] },
    { note: 'For each circle we store the most money we can have there. sell[j] = most money after at most j sales. buy[j] = most money while we hold share j. At the start every sell is 0, for "no trade made". Every buy is −∞, because nobody owns a share yet. buy[0] is never used.', panels: [t188('before the first day', 0, { 11: 'sel', 12: 'sel', 10: 'sel', '01': 'r2', '02': 'r2' })] },
    { ask: { q: 'We want to buy share 2 today at price p. From which stored number do we pay?', right: 'sell[1]', wrong: ['buy[1]', 'sell[2]'] },
      note: 'Share 2 comes after sale 1. So buy[2] is the old buy[2], or sell[1] − p. On day 2 the price is 3: 4 − 3 = 1. And sell[2] is the old sell[2], or buy[2] + p. Each circle reads itself and the one before. So we go day by day, each time from j = 1 to k.', panels: [b188('day 2 is today, p = 3', 2), t188('after day 2', 3, { 11: 'r2', '02': 'on' })] },
    { ask: { q: 'Day 3, p = 8. With one trade we can have 7: hold from 1 to 8. With two trades 9: 4 + 5. Which plan do we keep?', right: 'Both', wrong: ['Only the 9, it is more money', 'Only the 7, it uses fewer trades'] },
      note: 'They stand in different columns, so nobody has to choose. The 9 has used both trades. The 7 has one trade left, and that trade may bring more than 2.', panels: [b188('day 3 is today', 3), t188('after day 3', 4, { 11: 'sel', 12: 'r2' })] },
    { note: 'Day 4, p = 2: buy[2] = the larger of 1 and 7 − 2 = 5. Day 5, p = 6: sell[2] = the larger of 9 and 5 + 6 = 11. The plan that held through the small fall has won. The answer is sell[k].', panels: [t188('after day 4', 5, { 11: 'sel', '02': 'on' }), t188('after day 5', 6, { '02': 'sel', 12: 'hit' })] },
    { ask: { q: 'Now let k be 100, with the same 6 days. How many trades can be useful at most?', right: '3', wrong: ['6', '100'] },
      note: 'A useful trade needs a day to buy and a later day to sell. Selling and buying again on one day changes nothing. So each trade needs two days of its own, and n days have room for n / 2 trades.', panels: [row('three pairs of days: 1 to 5, 3 to 8, 2 to 6', P188, { 0: 'sel', 1: 'sel', 2: 'r2', 3: 'r2', 4: 'hit', 5: 'hit' })] },
    { note: 'So when k is at least n / 2, there is no real limit. Then a faster way, not used in our code, is to add up every daily rise: 4 + 5 + 4 = 13. A climb over several days is still one trade, so the limit is kept.', panels: [table('change from the day before', ['d1', 'd2', 'd3', 'd4', 'd5'], { change: [4, -2, 5, -6, 4] }, { '00': 'hit', '01': 'out', '02': 'hit', '03': 'out', '04': 'hit' })] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 3], what: 'One buy and one sell for each trade number from 0 to k. buy starts at −∞ and sell at 0.', why: 'No share can be owned yet, but making no trade is allowed. sell[0] stays 0: it pays for the first share.' },
    { name: 'Every day, every trade', lines: [4, 5], what: 'Go through the days in order. On each day go through the trades from 1 to k.', why: 'Each number needs its own old value and the state before it. Both are ready in this order.' },
    { name: 'Two choices each', lines: [6, 9], what: 'Hold share j: keep it, or buy it with sell[j − 1]. Finish trade j: keep the old result, or sell today.', why: 'sell[j − 1] may already be from today. That only means selling and buying at the same price, which changes nothing.' },
    { name: 'Answer', lines: [10, 10], what: 'Return sell[k].', why: 'It means at most k trades. A trade on one single day adds 0, so unused trades do no harm.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What does each buy hold before the first day?', wrong: ['const buy = new Array(k + 1).fill(0);'], why: ['With 0 you own shares that you never paid for. The first sale is then pure profit.'] },
      { line: 6, q: 'What is the most money while we hold share j?', wrong: ['buy[j] = Math.max(buy[j], sell[j] - p);', 'buy[j] = Math.max(buy[j], -p);'], why: ['sell[j] has already used trade j. Buying from it uses the same number again, so the limit k is gone.', 'This forgets the profit of the trades before. The result is only the best single trade.'] },
      { line: 7, q: 'What is the most money after trade j?', wrong: ['sell[j] = buy[j] + p;', 'sell[j] = Math.max(sell[j], buy[j - 1] + p);'], why: ['This sells every day, also at a bad price. A better sale from an earlier day is lost.', 'This sells share j − 1 and counts it as trade j. The last share is never sold.'] },
    ],
  },
  say: [
    'My future depends on two things: how many trades I have used, and if I hold a share.',
    'So for each j up to k I store the most money while I hold share j, and the most money after at most j sales.',
    'buy j is paid with sell j − 1, and sell j comes from buy j. buy starts at minus infinity and sell at 0.',
    'With n days and k trades this is O(n × k) time and O(k) space. If k is at least n / 2, there is no real limit, and I just add up all rises.',
  ],
});

// 312: an own small row, 3 2 4, with the two extra 1s. The values differ, so no balloon looks like a border.
const A312 = [1, 3, 2, 4, 1], DP312 = [[0, 0, 6, 36, 40], [null, 0, 0, 24, 36], [null, null, 0, 0, 8], [null, null, null, 0, 0], [null, null, null, null, 0]];
const r312 = (label, m, ptrs) => row(label, A312, { 0: 'pre', 4: 'pre', ...m }, ptrs);
const lkr = (l, k, r) => [{ n: 'l', i: l, c: 'p1' }, { n: 'k', i: k, c: 'p3' }, { n: 'r', i: r, c: 'p2' }];
const t312 = (label, len, m) => grid(label, DP312.slice(0, 4).map((x, i) => x.map((v, j) => ({ v: j <= i ? '' : j - i <= len || m[`${i}${j}`] ? v : '·', c: j <= i ? 'none' : m[`${i}${j}`] || '' }))), { ch: [0, 1, 2, 3, 4].map(i => `r=${i}`), rh: [0, 1, 2, 3].map(i => `l=${i}`) });

DSA.lesson(312, {
  hand: {
    ask: 'You choose the order. How many coins can you get at most?',
    why: 'Burst the 1 first: 3 × 1 × 5 = 15. Then the 3: 1 × 3 × 5 = 15. The 5 is last: 1 × 5 × 1 = 5. Together 35.',
    wrong: [
      [30, 'This gives 0 for the last balloon. A missing neighbour counts as 1, so the 5 still earns 1 × 5 × 1.'],
      [23, 'This uses the neighbours from the start for every balloon: 3 + 15 + 5. A burst balloon is gone, so the others get new neighbours.'],
    ],
  },
  ideas: [
    {
      name: 'Try every order', cx: ['O(n!)', 'O(n²)'],
      say: 'Burst each balloon first, one after the other. For each of them take its coins, remove it, and let the function solve the shorter row.',
      code: ['function maxCoins(nums) {', '  let best = 0;', '  for (let i = 0; i < nums.length; i++) {', '    const left = i > 0 ? nums[i - 1] : 1;', '    const right = i < nums.length - 1 ? nums[i + 1] : 1;', '    const rest = [...nums.slice(0, i), ...nums.slice(i + 1)];', '    best = Math.max(best, left * nums[i] * right + maxCoins(rest));', '  }', '  return best;', '}'],
      slow: { steps: n => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }, why: 'The table counts the orders. Fifteen balloons already have over 1,000 billion of them, and the task allows 300 balloons.' },
      learn: 'We need small parts that we can solve once and use again. So one balloon should cut the row in two.',
    },
    {
      name: 'Cut at the first burst', cx: ['O(n³)', 'O(n²)'],
      say: 'Choose the balloon k that bursts first. It earns its value times both neighbours. Then solve the left side and the right side, each one alone.',
      code: ['function maxCoins(nums) {', '  const a = [1, ...nums, 1], memo = {};', '  const solve = (l, r) => {               // the balloons between l and r', '    if (r - l < 2) return 0;', "    const key = l + ',' + r;", '    if (memo[key] !== undefined) return memo[key];', '    let best = 0;', '    for (let k = l + 1; k < r; k++) {      // k bursts first', '      const coins = a[k - 1] * a[k] * a[k + 1];', '      best = Math.max(best, solve(l, k) + coins + solve(k, r));', '    }', '    return (memo[key] = best);', '  };', '  return solve(0, a.length - 1);', '}'],
      fails: { d: { nums: [3, 1, 5] }, why: 'After the first burst, k is gone and the two sides touch each other. But both calls still use k as a neighbour. So the code adds up coins that no real order can give.' },
      learn: 'Cutting is good, but the balloon at the cut must still be there while both sides burst.',
    },
  ],
  best: { name: 'Choose the last one', cx: ['O(n³)', 'O(n²)'], steps: n => n * n * n / 6 },
  sizes: { of: 'balloons', n: [5, 10, 15] },
  see: () => [
    { ask: { q: 'We burst the 2 first. The 3 and the 4 are left. How many coins does the 3 earn after that?', right: 'It depends on whether the 4 is still there', wrong: ['6, because 1 × 3 × 2 = 6', '12, because 1 × 3 × 4 = 12'], show: [r312('a new row: 3, 2, 4, with a 1 added at both ends', { 2: 'on' })] },
      note: 'Now the 3 and the 4 touch. If the 3 bursts before the 4, it earns 1 × 3 × 4 = 12. If the 4 is gone, it earns 1 × 3 × 1 = 3. So the left side cannot be solved without the right side.', panels: [row('the 2 is gone: both sides touch', [1, 3, 4, 1], { 0: 'pre', 1: 'sel', 2: 'r2', 3: 'pre' })] },
    { ask: { q: 'Now we decide that the 2 bursts last. How many coins does the 3 earn?', right: 'Always 6', wrong: ['12 or 3, it depends on the 4 again', 'Always 12, the 4 comes next to it'] },
      note: 'The 2 stays between them like a wall. The 3 only ever sees 1 and 2: 1 × 3 × 2 = 6. The 4 only sees 2 and 1: 2 × 4 × 1 = 8. With more balloons too, a burst on one side never changes a neighbour on the other side. So each side is solved alone.', panels: [r312('the 2 stays: two separate parts', { 1: 'sel', 2: 'hit', 3: 'r2' })] },
    { ask: { q: 'Both sides are empty now, and the 2 bursts as the last one. What does it earn itself?', right: '1 × 2 × 1 = 2', wrong: ['3 × 2 × 4 = 24', '1 × 2 × 4 = 8'] },
      note: 'Its neighbours are now the two borders, the 1s that we added. They never burst. We call the borders l and r, and the last balloon k. It earns a[l] × a[k] × a[r]. Together this plan gives 6 + 2 + 8 = 16.', panels: [r312('a: only the borders and k are left', { 1: 'out', 2: 'on', 3: 'out' }, lkr(0, 2, 4))] },
    { note: 'We do not know which balloon should be last, so we try each one as k. Every order has a last balloon, so no order is missed. We store dp[l][r]: the most coins from bursting all balloons between l and r. The borders l and r stay. In the left range, k is the border that stays.', panels: [grid('three choices for dp[0][4]', [['dp[0][1]', '1×3×1', 'dp[1][4]'], ['dp[0][2]', '1×2×1', 'dp[2][4]'], ['dp[0][3]', '1×4×1', 'dp[3][4]']].map(r => r.map((v, j) => ({ v, c: ['sel', 'on', 'r2'][j] }))), { ch: ['left', 'k itself', 'right'], rh: ['k = 1', 'k = 2', 'k = 3'] })] },
    { ask: { q: 'In which order can we fill the table, so that the smaller ranges are always ready?', right: 'By the distance from l to r', wrong: ['Row by row, from l = 0 down', 'In any order, all cells start at 0'] },
      note: 'Row 0 would need cells from the rows below it. So we start with the shortest ranges. Between direct neighbours there is no balloon: 0. At distance 2 there is one balloon, and it is the last one: 1×3×2 = 6, 3×2×4 = 24, 2×4×1 = 8.', panels: [t312('distance 1 and 2 are filled', 2, { '01': 'pre', 12: 'pre', 23: 'pre', 34: 'pre', '02': 'on', 13: 'on', 24: 'on' })] },
    { ask: { q: 'Next is dp[0][3]. Between these borders stand the 3 and the 2, and the border at r is the 4. What is the best result?', right: '36', wrong: ['14', '30'] },
      note: 'If the 3 is last: 0 + 1×3×4 + 24 = 36. If the 2 is last: 6 + 1×2×4 + 0 = 14. The larger one goes into the cell. With 3 as the last one, its neighbours are the borders 1 and 4, not the 2.', panels: [r312('borders 0 and 3, the 3 is last', { 1: 'on', 2: 'out', 3: 'pre' }, lkr(0, 1, 3)), t312('dp[0][3]', 2, { '01': 'sel', 13: 'r2', '03': 'on' })] },
    { note: 'dp[1][4] is 36 too. Now the whole row: k = 1 gives 0 + 3 + 36 = 39. k = 2 gives 6 + 2 + 8 = 16. k = 3 gives 36 + 4 + 0 = 40. So the 4 bursts last, and 40 is the answer. It stands in the corner cell.', panels: [t312('dp[0][4] = 36 + 4 + 0', 4, { '03': 'sel', 34: 'r2', '04': 'hit' })] },
  ],
  parts: [
    { name: 'Row and table', lines: [2, 3], what: 'Put a 1 at both ends. Make a table where dp[l][r] is the most coins from all balloons between l and r.', why: 'Every balloon now has two neighbours. The 0s are the start values: between two direct neighbours nothing can burst.' },
    { name: 'Short ranges first', lines: [4, 6], what: 'len is the distance from l to r. Take all ranges with distance 2, then 3, and so on.', why: 'A range is built from two shorter ones. In this order both are ready.' },
    { name: 'Try each last balloon', lines: [7, 12], what: 'For each k between l and r add three things: the left range, the last burst, the right range. Keep the largest sum.', why: 'k bursts last, so its neighbours are l and r. Until then it stands between the two sides, so they do not touch.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the number for the whole row.', why: 'All real balloons lie between place 0 and place n − 1, the two extra 1s.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'In which order do we fill the ranges?', wrong: ['for (let len = n - 1; len >= 2; len--) {', 'for (let len = 2; len < n - 1; len++) {'], why: ['The longest range comes first. It reads shorter ranges that still hold their start value 0.', 'The whole row has the distance n − 1. It is never worked out, so the result is always 0.'] },
      { line: 7, q: 'Which balloons can be the last one between l and r?', wrong: ['for (let k = l; k <= r; k++) {', 'for (let k = l + 1; k < r - 1; k++) {'], why: ['l and r are the borders. They stay, so they cannot burst in this range.', 'The balloon directly before r is never tried. A range with one balloon then gives 0.'] },
      { line: 8, q: 'How many coins come from this range when k bursts last?', wrong: ['const coins = dp[l][k] + a[k - 1] * a[k] * a[k + 1] + dp[k][r];', 'const coins = dp[l][k - 1] + a[l] * a[k] * a[r] + dp[k + 1][r];'], why: ['These are the neighbours at the start. When k is last, they are gone, and l and r are next to it.', 'dp leaves out its borders. So the balloons k − 1 and k + 1 would never burst.'] },
    ],
  },
  say: [
    'If I choose the balloon that bursts first, the two sides touch after it, so they depend on each other.',
    'So I choose the balloon k that bursts last between two borders l and r. It keeps the two sides apart until both are empty.',
    'It earns a[l] × a[k] × a[r], plus the best result of the left range and of the right range.',
    'I add a 1 at both ends and fill the table from short ranges to long ones. Empty ranges are 0.',
    'There are about n² ranges with up to n choices each. That is O(n³) time and O(n²) space.',
  ],
});
})();
