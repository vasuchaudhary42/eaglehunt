// Full lessons for js/problems/arrays-1.js, second part: 48, 54, 121, 169, 189.
(() => {
// 48: a grid with row and column numbers. marks: [row, column, class].
const grid = (label, m, marks = []) => G(label, m.map((r, i) => r.map((v, j) => { const c = marks.find(x => x[0] === i && x[1] === j); return { v, c: c ? c[2] : '' }; })), { rh: m.map((_, i) => `row ${i}`), ch: m[0].map((_, j) => `col ${j}`) });

DSA.lesson(48, {
  hand: {
    ask: 'Turn this grid a quarter turn clockwise. Which grid is the output?',
    why: 'The top row 1, 2, 3 becomes the right column, read downwards. The bottom row 7, 8, 9 becomes the left column.',
    wrong: [
      [[[3, 6, 9], [2, 5, 8], [1, 4, 7]], 'This is a turn to the left. The top row went to the left column, but clockwise it goes to the right column.'],
      [[[1, 4, 7], [2, 5, 8], [3, 6, 9]], 'Here rows became columns, but the top row is now the left column. This is a flip, not a turn.'],
    ],
  },
  ideas: [
    {
      name: 'Move each value', cx: ['O(n²)', 'O(1)'],
      say: 'Row i becomes column n − 1 − i. So visit each cell and write its value straight into its new place.',
      code: ['function rotateImage(m) {', '  const n = m.length;', '  for (let i = 0; i < n; i++)', '    for (let j = 0; j < n; j++)', '      m[j][n - 1 - i] = m[i][j];', '  return m;', '}'],
      fails: { d: { m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] }, why: 'The first write puts the 1 into the top right corner. The 3 stood there and had not moved yet, so it is lost. Later the loop reads that corner and copies the 1 again.' },
      learn: 'The place is right, but a write can destroy a value that still has to move.',
    },
    {
      name: 'A second grid', cx: ['O(n²)', 'O(n²)'],
      say: 'Copy the grid first. Read from the copy and write into the real grid. Now no write can destroy a value we need.',
      code: ['function rotateImage(m) {', '  const n = m.length, old = m.map(row => row.slice());', '  for (let i = 0; i < n; i++)', '    for (let j = 0; j < n; j++)', '      m[j][n - 1 - i] = old[i][j];', '  return m;', '}'],
      extra: 'It is right, and no answer can be faster, because every cell must be read. But the copy is a second grid of n × n values, and the task forbids that.',
      learn: '(i, j) goes to (j, n − 1 − i): row and column change place, then the column counts from the other end.',
    },
  ],
  best: { name: 'Two flips', cx: ['O(n²)', 'O(1)'] },
  see: () => {
    const a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], b = [[1, 4, 3], [2, 5, 6], [7, 8, 9]], c = [[1, 4, 7], [2, 5, 8], [3, 6, 9]], d = [[1, 4, 7], [8, 5, 2], [3, 6, 9]], e = [[7, 4, 1], [8, 5, 2], [9, 6, 3]];
    return [
      { note: 'Follow the 2. It stands at (0, 1) and must go to (1, 2). We split this way in two. First the numbers change place: (0, 1) becomes (1, 0). Then the column is counted from the other end: (1, 0) becomes (1, 2).', panels: [grid('start', a, [[0, 1, 'on']]), grid('goal', e, [[1, 2, 'hit']])] },
      { ask: { q: 'First half of the way: the 2 goes from (0, 1) to (1, 0). The 4 stands there. Where does the first half send the 4?', right: 'To (0, 1), the old place of the 2', wrong: ['To (2, 0), one row further down', 'To (1, 2), the other end of its row'], show: [grid('the 2 wants the place of the 4', a, [[0, 1, 'on'], [1, 0, 'r2']])] },
        note: 'The two cells want each other\'s place. So one swap moves both, and no value is lost. That is why we split the way: the full turn has no such pairs.', panels: [grid('one swap', b, [[0, 1, 'r2'], [1, 0, 'on']])] },
      { ask: { q: 'We want to swap every such pair exactly once. Which cells should the loops visit?', right: 'Only the cells above the diagonal', wrong: ['All cells of the grid, row by row', 'Only the cells in the first row and the first column'] },
        note: 'Each cell above the diagonal has its partner below it. A visit to both would swap them back. The cells 1, 5 and 9 on the diagonal have no partner and stay.', panels: [grid('flipped over the diagonal', c, [[0, 1, 'on'], [0, 2, 'on'], [1, 2, 'on'], [1, 0, 'r2'], [2, 0, 'r2'], [2, 1, 'r2'], [0, 0, 'pre'], [1, 1, 'pre'], [2, 2, 'pre']])] },
      { ask: { q: 'The top row is 1, 4, 7 now, and the goal has 7, 4, 1 there. Which move finishes the turn of the whole grid?', right: 'Reverse each row', wrong: ['Reverse the order of the rows', 'Flip over the other diagonal'] },
        note: 'Every value is already in its final row, so only columns may change. Reversing a row sends column c to n − 1 − c, the second half of the way. Row 1 is done here, and the 2 has reached (1, 2).', panels: [grid('row 1 is reversed', d, [[1, 0, 'hit'], [1, 1, 'hit'], [1, 2, 'hit']])] },
      { note: 'The other rows get the same step. The old top row 1, 2, 3 is now the right column, so the grid is turned. Both halves used only swaps, so no second grid was needed.', panels: [grid('all rows are reversed', e, [[0, 2, 'hit'], [1, 2, 'hit'], [2, 2, 'hit']])] },
    ];
  },
  parts: [
    { name: 'Flip over the diagonal', lines: [2, 5], what: 'Swap each cell above the diagonal with its partner below it.', why: 'This turns rows into columns. The inner loop starts at i + 1, so each pair is swapped once.' },
    { name: 'Mirror each row', lines: [6, 7], what: 'Reverse every row in place, then return the grid.', why: 'After the flip, the old top row is the left column. The mirror brings it to the right side.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which columns does the inner loop visit in row i?', wrong: ['for (let j = 0; j < n; j++)', 'for (let j = 1; j < n; j++)'], why: ['Every pair is visited from both sides. The second swap undoes the first one.', 'In row 2 and below, this loop still visits cells under the diagonal. Those pairs are swapped back.'] },
      { line: 5, q: 'What happens to the cell (i, j)?', wrong: ['m[j][i] = m[i][j];', '[m[i][j], m[j][n - 1 - i]] = [m[j][n - 1 - i], m[i][j]];'], why: ['The value at (j, i) is overwritten before it has moved.', 'This tries the whole turn in one swap. The value that comes back does not belong at (i, j).'] },
      { line: 6, q: 'The grid is flipped. What finishes a clockwise turn?', wrong: ['m.reverse();'], why: ['This reverses the order of the rows. The grid then stands turned to the left.'] },
    ],
  },
  say: [
    'A clockwise turn sends cell (i, j) to (j, n − 1 − i). If I write values there directly, I destroy values that did not move yet.',
    'So I split the turn into two flips. Each flip only swaps pairs, so nothing gets lost.',
    'The flip over the diagonal exchanges row and column. Then I reverse each row, and that corrects the column.',
    'Every cell moves at most twice. That is O(n²) time and O(1) extra space.',
  ],
});

// 54: the grid with its borders written beside it. Cells outside the borders are read; now(i, j) marks the side read last.
const ring = (label, m, [top, bot, lft, rgt], now = () => false) => {
  const names = (x, a, b, na, nb) => [x === a && na, x === b && nb].filter(Boolean).join(' + ');
  return G(label, m.map((r, i) => r.map((v, j) => ({ v, c: now(i, j) ? 'on' : i < top || i > bot || j < lft || j > rgt ? 'out' : 'sel' }))),
    { rh: m.map((_, i) => names(i, top, bot, 'top', 'bot')), ch: m[0].map((_, j) => names(j, lft, rgt, 'lft', 'rgt')) });
};

DSA.lesson(54, {
  call: (f, d) => f(Array.from({ length: d.r }, (_, i) => Array.from({ length: d.c }, (_, j) => i * d.c + j + 1))),
  hand: {
    ask: 'Read this grid in a clockwise spiral, from the top left cell inwards. Which list do you get?',
    why: 'Go right to 4, down to 12, left to 9 and up to 5. The 1 was read already, so the way turns inside to 6 and 7.',
    wrong: [
      [[1, 2, 3, 4, 8, 7, 6, 5, 9, 10, 11, 12], 'This is a snake: it turns back in every row. A spiral first follows the whole edge.'],
      [[1, 2, 3, 4, 8, 12, 11, 10, 9, 5], 'This stops after the outer ring. The cells 6 and 7 inside are missing.'],
      [[1, 5, 9, 10, 11, 12, 8, 4, 3, 2, 6, 7], 'This goes down first, so it turns the other way. The spiral starts along the top row.'],
    ],
  },
  ideas: [
    {
      name: 'Mark visited cells', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Walk like a person: go straight on, and turn right at a wall or at a cell you have already read. A second grid remembers the read cells.',
      code: ['function spiral(m) {', '  const R = m.length, C = m[0].length, out = [];', '  const seen = m.map(row => row.map(() => false));', '  const dr = [0, 1, 0, -1], dc = [1, 0, -1, 0];   // right, down, left, up', '  let i = 0, j = 0, d = 0;', '  while (out.length < R * C) {', '    out.push(m[i][j]); seen[i][j] = true;', '    const x = i + dr[d], y = j + dc[d];', '    if (x < 0 || x >= R || y < 0 || y >= C || seen[x][y]) d = (d + 1) % 4;', '    i += dr[d]; j += dc[d];', '  }', '  return out;', '}'],
      extra: 'It is right, and it reads each cell once. But it stores one yes or no for every cell of the grid.',
      learn: 'After each full side, the cells not yet read form a rectangle. Four numbers can describe a rectangle.',
    },
    {
      name: 'Four borders', cx: ['O(r × c)', 'O(1)'],
      say: 'Keep the first and last row and the first and last column of the unread rectangle. Walk its four sides, and move a border inward after each side.',
      code: ['function spiral(m) {', '  let top = 0, bot = m.length - 1, lft = 0, rgt = m[0].length - 1;', '  const out = [];', '  while (top <= bot && lft <= rgt) {', '    for (let j = lft; j <= rgt; j++) out.push(m[top][j]); top++;', '    for (let i = top; i <= bot; i++) out.push(m[i][rgt]); rgt--;', '    for (let j = rgt; j >= lft; j--) out.push(m[bot][j]); bot--;', '    for (let i = bot; i >= top; i--) out.push(m[i][lft]); lft++;', '  }', '  return out;', '}'],
      fails: { d: { r: 3, c: 4 }, why: 'The outer ring is right. Then only the row 6, 7 is left. The top walk reads it from left to right, and the bottom walk reads the 6 again on the way back.' },
      learn: 'The borders are enough. But one walk can use up the whole rectangle in the middle of a round.',
    },
  ],
  best: { name: 'Borders with two checks', cx: ['O(r × c)', 'O(1)'] },
  see: () => {
    const m = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], one = [[1], [2], [3]];
    return [
      { note: 'At the start the rectangle is the whole grid. We make one promise and keep it after every walk: the cells inside the borders are exactly the cells we have not read.', panels: [ring('nothing is read yet', m, [0, 2, 0, 3])] },
      { ask: { q: 'We read the top row, 1 to 4. Which border must move to keep the promise?', right: 'top moves down by one row', wrong: ['rgt moves left, because we stopped at the right end', 'No border moves before the round is complete'] },
        note: 'The top row is used up, so it must leave the rectangle. What is left is a full rectangle again, one row smaller.', panels: [ring('after the top row', m, [1, 2, 0, 3], i => i === 0)] },
      { ask: { q: 'Next is the right column, going down. At which cell does this walk start?', right: 'At the 8, because the 4 is outside now', wrong: ['At the 4, because it is the corner of this column', 'At the 12, because we must come back up'] },
        note: 'The walk goes from top to bot, and top has already moved. So the corner is not read twice, and we need no special rule for it. After the walk, rgt moves left.', panels: [ring('after the right column', m, [1, 2, 0, 2], (i, j) => j === 3 && i > 0)] },
      { note: 'The way back works the same. The bottom row gives 11, 10, 9 and the left column gives 5. The ring is done, and a new round starts on the small rectangle 6, 7.', panels: [ring('after the first round', m, [1, 1, 1, 2], (i, j) => (i === 2 && j < 3) || (i === 1 && j === 0))] },
      { ask: { q: 'In this rectangle, the top walk reads 6 and 7. What is left for the bottom walk?', right: 'Nothing, top and bottom are one row here', wrong: ['The same row from the other side: 7, then 6', 'The row below, with 9, 10, 11 and 12'] },
        note: 'top is now 2 and bot is 1: they have crossed. The loop tests this only at the start of a round, and we are in the middle of one. So we ask top ≤ bot again before the bottom walk.', panels: [ring('top has passed bot', m, [2, 1, 1, 2], (i, j) => i === 1 && (j === 1 || j === 2))] },
      { ask: { q: 'Now a grid with one column: 1, 2, 3. The top walk and the right walk have read all of it. Which later walk would read a cell again?', right: 'The left column, going up', wrong: ['The bottom row, going left', 'The top row of the next round'], show: [ring('one column, before the first walk', one, [0, 2, 0, 0])] },
        note: 'Left and right are the same column here. After the walk down, rgt is −1 and lft is 0, so these two have crossed. The left walk needs its own check: lft ≤ rgt.', panels: [ring('rgt has passed lft', one, [1, 2, 0, -1], i => i > 0)] },
    ];
  },
  parts: [
    { name: 'Borders', lines: [2, 3], what: 'First and last row, first and last column of the unread rectangle.', why: 'These four numbers replace the grid of visited cells.' },
    { name: 'Top and right', lines: [4, 6], what: 'While a rectangle is left, read its top row and its right column. Each border moves after its walk.', why: 'The next walk then starts at the right cell, without a special case for corners.' },
    { name: 'The way back', lines: [7, 8], what: 'Read the bottom row if a row is left. Read the left column if a column is left.', why: 'The two walks before may have used up the last row or the last column.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the list when the borders have crossed.', why: 'Then the rectangle is empty, so no cell is unread.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When does another round start?', wrong: ['while (top < bot && lft < rgt) {', 'while (top <= bot || lft <= rgt) {'], why: ['When top equals bot, one row is still left. This loop never reads it.', 'If no row is left, the rectangle is empty, even when columns are left. Both tests must hold.'] },
      { line: 6, q: 'The top row is read and top has moved. How do we read the right column?', wrong: ['for (let i = top + 1; i <= bot; i++) out.push(m[i][rgt]); rgt--;', 'for (let i = top; i <= bot; i++) out.push(m[i][rgt]); bot--;'], why: ['top has already moved past the corner. One more step skips a cell.', 'The right column was used up, so rgt must move. The bottom row is still unread.'] },
      { line: 7, q: 'How do we read the bottom row safely?', wrong: ['for (let j = rgt; j >= lft; j--) out.push(m[bot][j]); bot--;', 'if (lft <= rgt) { for (let j = rgt; j >= lft; j--) out.push(m[bot][j]); bot--; }'], why: ['When one row was left, the top walk has read it. This reads it again backwards.', 'We are about to read a row. So ask if a row is left, not a column.'] },
      { line: 8, q: 'And the left column?', wrong: ['for (let i = bot; i >= top; i--) out.push(m[i][lft]); lft++;', 'if (top <= bot) { for (let i = bot; i >= top; i--) out.push(m[i][lft]); lft++; }'], why: ['When one column was left, the right walk has read it. This reads it again upwards.', 'We are about to read a column. So ask if a column is left, not a row.'] },
    ],
  },
  say: [
    'The unread cells always form a rectangle, so I keep four borders and no grid of visited cells.',
    'I read the top row, the right column, the bottom row and the left column. After each side, its border moves inward.',
    'If one row or one column is left, the walk back would read it twice. So I test the borders again before the bottom row and before the left column.',
    'Every cell is read once: O(rows × columns) time. Besides the answer I keep four numbers, so O(1) extra space.',
  ],
});

// 121: the prices as bars. marks: day -> class.
const P = [4, 6, 7, 2, 5, 8, 1];
const days = (label, cls, ptrs = []) => B(label, P, { cls, ptrs });
const walk = (label, low, i) => days(label, k => (k === low ? 'hit' : k === i ? 'on' : k < i ? 'pre' : ''), [{ n: 'low', i: low, c: 'p1' }].concat(i === low ? [] : [{ n: 'i', i, c: 'p2' }]));

DSA.lesson(121, {
  pic: d => [B('the price on each day', d.prices)],
  hand: {
    ask: 'Buy once and sell once on a later day. What is the largest profit?',
    why: 'Buy at 2 on day 3 and sell at 8 on day 5. No other pair of days in the right order gives more.',
    wrong: [
      [7, 'This is 8 − 1. But the 1 comes after the 8, and you cannot sell before you buy.'],
      [9, 'This adds two trades: from 4 to 7 and from 2 to 8. Only one trade is allowed.'],
      [3, 'This sells at the first top, from 4 to 7. A later trade earns more.'],
    ],
  },
  ideas: [
    {
      name: 'Highest minus lowest', cx: ['O(n)', 'O(1)'],
      say: 'Buy at the lowest price and sell at the highest price.',
      code: ['function maxProfit(prices) {', '  let low = prices[0], high = prices[0];', '  for (const p of prices) {', '    low = Math.min(low, p);', '    high = Math.max(high, p);', '  }', '  return high - low;', '}'],
      fails: { d: { prices: [4, 6, 7, 2, 5, 8, 1] }, why: 'The lowest price 1 is on the last day, after the highest price 8. The code found two good prices, but this trade would sell before it buys.' },
      learn: 'The days have an order. The buying day must stand before the selling day.',
    },
    {
      name: 'Try every pair', cx: ['O(n²)', 'O(1)'],
      say: 'For each selling day, try all days before it as the buying day. Keep the best profit.',
      code: ['function maxProfit(prices) {', '  let best = 0;', '  for (let sell = 1; sell < prices.length; sell++)', '    for (let buy = 0; buy < sell; buy++)', '      best = Math.max(best, prices[sell] - prices[buy]);', '  return best;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'The order is right now. But every selling day walks over all earlier days again, only to find the cheapest one.' },
      learn: 'For one selling day, only one fact about the past matters: the cheapest price so far.',
    },
  ],
  best: { name: 'Remember the lowest', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'days', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'We sell on day 5, at price 8. Which buying day is the best one?', right: 'Day 3, at price 2', wrong: ['Day 6, at price 1', 'Day 4, at price 5, the day just before'], show: [days('we sell on day 5', k => (k === 5 ? 'on' : ''))] },
      note: 'Day 6 is cheaper, but it comes too late. Among days 0 to 4, day 3 is the cheapest. The other earlier days can never beat it for this sale.', panels: [days('the cheapest day before day 5', k => (k === 5 ? 'on' : k === 3 ? 'hit' : k === 6 ? 'out' : 'pre'))] },
    { note: 'Now go from left to right and carry that cheapest price along in low. On day 2 it is 4, so a sale today earns 7 − 4 = 3. We save 3 in best.', panels: [walk('day 2: low = 4, best = 3', 0, 2)] },
    { ask: { q: 'Day 3 costs 2. That is less than every price before it. Can a sale on this day improve best?', right: 'No, every earlier buy cost more than 2', wrong: ['Yes, if best is still small', 'We must compare with each earlier day to know'] },
      note: 'A new lowest price is a bad day to sell. But for every later sale it is the best day to buy so far. So low becomes 2.', panels: [walk('day 3: low = 2, best = 3', 3, 3)] },
    { ask: { q: 'low was 4, and best = 3 came from it. Now low is 2. Do we have to store the 4 somewhere?', right: 'No', wrong: ['Yes, a later high price may still need it', 'Yes, because best belongs to it'] },
      note: 'Each later sale earns more with 2 than with 4, and the old profit is safe in best. On day 5 the sale earns 8 − 2 = 6, so best becomes 6.', panels: [walk('day 5: low = 2, best = 6', 3, 5)] },
    { ask: { q: 'The last day costs 1, the lowest price of all. What changes?', right: 'low becomes 1, and best stays 6', wrong: ['best becomes 7, because 8 − 1 = 7', 'Nothing, the last day is never looked at'] },
      note: 'low says what we could buy from now on. best says what we could have earned so far. They do not have to belong to the same trade.', panels: [walk('day 6: low = 1, best = 6', 6, 6)] },
  ],
  parts: [
    { name: 'Start', lines: [2, 2], what: 'The first day is the cheapest day so far, and the best profit is 0.', why: 'Doing nothing is allowed. So 0 is the answer when the price only falls.' },
    { name: 'A cheaper day', lines: [3, 4], what: 'Go through the later days. A price under low becomes the new low.', why: 'For all sales after this day, it is the better buy.' },
    { name: 'Try a sale', lines: [5, 5], what: 'Otherwise, sell today in thought and keep the profit if it is larger.', why: 'low holds a price from an earlier day, so the order of buying and selling is always right.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the best profit.', why: 'Every day had its chance as the selling day.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What do we know on day 0?', wrong: ['let low = 0, best = 0;', 'let low = prices[0], best = prices[1] - prices[0];'], why: ['No price is below 0, so low never changes. The code buys for 0 on a day that does not exist.', 'If the price only falls, best starts below 0 and stays there. Doing nothing gives 0.'] },
      { line: 4, q: 'When does a day become the new buying day?', wrong: ['if (prices[i] < prices[i - 1]) low = prices[i];', 'if (prices[i] < low) { low = prices[i]; best = 0; }'], why: ['Cheaper than yesterday is not enough. An older day may be cheaper still.', 'A profit that was already possible stays possible. A new low must not delete it.'] },
      { line: 5, q: 'What do we do with the profit of a sale today?', wrong: ['else best = prices[i] - low;', 'else best += prices[i] - low;'], why: ['A later and smaller profit replaces a larger one.', 'This adds many sales together. Only one trade is allowed.'] },
    ],
  },
  say: [
    'I cannot just take the highest minus the lowest price, because the lowest may come after the highest.',
    'For a fixed selling day, the best buying day is the cheapest day before it. So I carry the lowest price so far.',
    'On each day I either find a new lowest price, or I try to sell and keep the best profit.',
    'It is one pass with two variables: O(n) time and O(1) space. If prices only fall, the answer stays 0.',
  ],
});

// 169: the array with a class per place, and the copies that still wait for a partner.
const V = [2, 2, 1, 1, 1, 2, 2];
const cells = (label, vals, marks) => A(label, vals, { cls: i => marks[i] || '' });
const votes = (label, marks, wait) => [cells(label, V, marks), L('waiting for a partner', wait)];
const X = 'out', O = 'on', S = 'sel', N = '';

DSA.lesson(169, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Which value fills more than half of this array?',
    why: 'The 2 stands in 4 of the 7 places, and half of 7 is 3.5. The 1 stands in only 3 places.',
    wrong: [
      [1, 'The 1 has the longest run, three in a row. But the places do not matter, only how many copies there are.'],
      [4, 'This is how often the 2 appears. The task asks for the value itself.'],
    ],
  },
  ideas: [
    {
      name: 'Count every value', cx: ['O(n)', 'O(n)'],
      say: 'Keep a counter for each value in a map. When one counter passes half of the array, return that value.',
      code: ['function majorityElement(a) {', '  const count = new Map();', '  for (const x of a) {', '    count.set(x, (count.get(x) || 0) + 1);', '    if (count.get(x) > a.length / 2) return x;', '  }', '}'],
      extra: 'It is right and needs one pass. But an array with many different values needs a counter for each of them, and only one value can win.',
      learn: 'We do not need all the counts. The majority has more copies than all other values together.',
    },
  ],
  best: { name: 'Cancel in pairs', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'Four places hold a 2, and three do not. We throw away one 2 and one 1. Does the 2 still fill more than half of the rest?', right: 'Yes, 3 of 5', wrong: ['No, it lost a copy and now it is only half', 'It depends on which places we take'], show: [cells('four 2s against three others', V, [S, S, N, N, N, S, S])] },
      note: 'The 2 lost one copy, and the other side lost one too. So the 2 is still ahead. We can repeat this, and the majority stays the majority of what is left.', panels: [cells('one pair is thrown away', V, [S, X, X, N, N, S, S])] },
    { ask: { q: 'In this other array the majority is 2. We throw away the 1 and the 3. Is that safe too?', right: 'Yes, the 2 did not lose any copy', wrong: ['No, one of the two must be the majority', 'No, 1 and 3 are not equal, so they cannot cancel'], show: [cells('a pair without the majority', [2, 1, 3, 2, 2], [N, O, O, N, N])] },
      note: 'So one rule is enough: throw away two values that are different. Such a pair never holds two majority copies. We do not have to know which value is the majority.', panels: [cells('the 2 leads by even more', [2, 1, 3, 2, 2], [S, X, X, S, S])] },
    { note: 'Now find such pairs in one walk. The first two values are equal, so they cannot cancel each other. Both wait. Waiting values are always equal, so one candidate and one count describe them: 2, two times.', panels: votes('two values read', [S, S, N, N, N, N, N], [2, 2]) },
    { ask: { q: 'The next value is a 1, and two 2s are waiting. What do we do?', right: 'Cancel it with one waiting 2', wrong: ['Let the 1 wait beside the two 2s', 'Make the 1 the new candidate'] },
      note: 'They are different, so they make a pair. The count goes down to 1. We do not store the 1 anywhere.', panels: votes('the first pair', [S, X, X, N, N, N, N], [2]) },
    { ask: { q: 'The next 1 cancels the last waiting 2. Then comes one more 1. May it become the candidate, although 2 is the majority?', right: 'Yes, enough 2s are still to come', wrong: ['No, the 2 must stay the candidate', 'Only if we also remember the 2'] },
      note: 'Only pairs of different values are gone. So the 2 still fills more than half of the rest, 1, 2, 2. The 1 may wait there, but it cannot win.', panels: votes('two pairs are gone, and the 1 waits', [X, X, X, X, O, N, N], [1]) },
    { note: 'The next 2 cancels that 1. The last 2 finds nobody, so it waits, and it is the answer. Three other values can cancel at most three of the four 2s.', panels: votes('three pairs are gone', [X, X, X, X, X, X, 'hit'], [2]) },
  ],
  parts: [
    { name: 'Nobody waits', lines: [2, 2], what: 'No candidate yet, and a count of 0.', why: 'The count says how many copies of the candidate still wait for a partner.' },
    { name: 'New candidate', lines: [3, 4], what: 'Read each value. If the count is 0, this value becomes the candidate.', why: 'Everything before it was cancelled in pairs, so we can start fresh here.' },
    { name: 'Wait or cancel', lines: [5, 5], what: 'The same value adds 1. A different value takes 1 away.', why: 'A different value makes a pair with one waiting copy, and both are gone.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the last candidate.', why: 'The majority has too many copies to be cancelled. Because it is promised, no second check is needed.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When may a value become the new candidate?', wrong: ['if (x !== cand) cand = x;', 'if (count < 0) cand = x;'], why: ['A different value must cancel one waiting copy. It may not take over while copies still wait.', 'At count 0 nobody waits, so the next value must take the place at once. Below 0 is too late.'] },
      { line: 5, q: 'How does the count change for the value x?', wrong: ['count = x === cand ? count + 1 : 0;', 'if (x === cand) count++;'], why: ['One different value cancels only one copy. This throws away all waiting copies.', 'Nothing is ever cancelled here, so the first value stays the candidate for ever.'] },
    ],
  },
  say: [
    'Counting every value in a map is O(n) time, but it also needs O(n) memory.',
    'If I throw away two different values, the majority is still the majority of the rest. It loses at most one of the two.',
    'So I keep one candidate and a count of its copies that are not cancelled. A different value lowers the count, and at 0 the next value takes over.',
    'The value left at the end is the majority: O(n) time and O(1) space. If a majority were not promised, I would count the candidate in a second pass.',
  ],
});

// 189: the last k values are one block (sel), the values before them the other block (r2).
const blocks = (label, vals, ptrs = []) => A(label, vals, { cls: i => (vals[i] > 4 ? 'sel' : 'r2'), ptrs });
const ends = (i, j) => [{ n: 'from', i, c: 'p1' }, { n: 'to', i: j, c: 'p2' }];   // the part that was reversed

DSA.lesson(189, {
  call: (f, d) => { const a = d.a; f(a, d.k); return a; },
  hand: {
    ask: 'Rotate this array to the right by 3 steps. What does it look like then?',
    why: 'In each step the last value goes to the front: first the 7, then the 6, then the 5. So the front reads 5, 6, 7.',
    wrong: [
      [[4, 5, 6, 7, 1, 2, 3], 'This is a rotation to the left. The first three values went to the end.'],
      [[7, 6, 5, 1, 2, 3, 4], 'The right values are at the front, but backwards. The 6 comes after the 7, so it lands before the 7.'],
    ],
  },
  ideas: [
    {
      name: 'Step by step', cx: ['O(n × k)', 'O(1)'],
      say: 'Do what the task says. Take the last value off and put it at the front, k times.',
      code: ['function rotate(a, k) {', '  for (let s = 0; s < k; s++) {', '    const last = a.pop();', '    a.unshift(last);', '  }', '}'],
      slow: { steps: n => n * n, why: 'unshift looks like one step, but it moves all other values one place to the right. The table shows a k as large as the array.' },
      learn: 'We know where each value ends: index i goes to (i + k) % n. So move it there once.',
    },
    {
      name: 'A second array', cx: ['O(n)', 'O(n)'],
      say: 'Copy the array. Then write each value of the copy straight to its final index.',
      code: ['function rotate(a, k) {', '  const n = a.length, old = a.slice();', '  for (let i = 0; i < n; i++)', '    a[(i + k) % n] = old[i];', '}'],
      extra: 'It is right and fast. But it needs a copy of all n values, and the task allows only O(1) extra memory.',
      learn: 'The last k values and the values before them change place as two blocks. Inside each block the order stays.',
    },
  ],
  best: { name: 'Three reversals', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Here k is 3. The last three values form one block, and the four values before them form the other. In the goal the blocks have changed place. They have different sizes, so we cannot just swap them.', panels: [blocks('start', [1, 2, 3, 4, 5, 6, 7]), blocks('goal', [5, 6, 7, 1, 2, 3, 4])] },
    { ask: { q: 'We need a move that uses only swaps and brings the end of the array to the front. Which one does that?', right: 'Reverse the whole array', wrong: ['Reverse only the last three values', 'Swap each value with its right neighbour'] },
      note: 'Swaps from both ends inwards turn the array around. The last three values are now the first three, so each block stands in its final places. The price: inside each block the order is backwards.', panels: [blocks('the whole array is reversed', [7, 6, 5, 4, 3, 2, 1], ends(0, 6))] },
    { ask: { q: 'The front block reads 7, 6, 5. How do we repair its order and leave the other block alone?', right: 'Reverse only the first three places', wrong: ['Reverse the whole array again', 'Rotate the first three places by one step'] },
      note: 'A block that is reversed twice has its old order again. So the front block, index 0 to k − 1, is finished.', panels: [blocks('the front block is repaired', [5, 6, 7, 4, 3, 2, 1], ends(0, 2))] },
    { note: 'The other block, index k to the end, gets the same repair. Both blocks are in their new places and in their old order. This is the goal.', panels: [blocks('the other block is repaired', [5, 6, 7, 1, 2, 3, 4], ends(3, 6))] },
    { ask: { q: 'A new input: 4 values and k = 6. The front block would need 6 places. What should we do?', right: 'Use k = 2, because 4 steps change nothing', wrong: ['Use k = 4, the length of the array', 'Reverse the whole array and stop there'], show: [A('4 values, k = 6', [1, 2, 3, 4])] },
      note: 'After 4 steps every value is back at its start. So only the remainder counts: 6 % 4 = 2. We take this remainder before any reversal uses k.', panels: [A('after 6 steps, the same as after 2', [3, 4, 1, 2], { cls: i => (i < 2 ? 'sel' : 'r2') })] },
  ],
  parts: [
    { name: 'Make k small', lines: [2, 2], what: 'Keep only the remainder of k divided by the length.', why: 'Full rounds change nothing. A k larger than the array would reach past its end.' },
    { name: 'Move the blocks', lines: [3, 3], what: 'Reverse the whole array.', why: 'The last k values are now in the first k places, but backwards.' },
    { name: 'Repair the order', lines: [4, 5], what: 'Reverse the first k places, then the rest.', why: 'The second reversal of a block undoes the first one inside it. The block stays in its new place.' },
    { name: 'The helper', lines: [7, 8], what: 'Swap the two ends, then move both ends inwards until they meet.', why: 'Each swap needs only the two cells, so no second array is needed.' },
  ],
  build: {
    blocks: [[2, 2], [3, 3], [4, 4], [5, 5]],
    tips: [
      [2, 1, 'The first k places are reversed before the blocks have moved. The wrong values stand there.'],
      [3, 1, 'The rest is reversed before the blocks have moved. The cut between the blocks is still at another place.'],
      [2, 0, 'The first k places are reversed before k is made small. A large k reaches past the end of the array.'],
      [3, 0, 'The second block starts at k, but k is not small yet. A large k gives a wrong start.'],
    ],
  },
  say: [
    'Moving one step at a time costs O(n × k). A second array makes it O(n), but it needs O(n) memory.',
    'The rotation makes two blocks change place: the last k values and the rest.',
    'Reversing the whole array puts both blocks in place, but backwards. Then I reverse each block once more to repair its order.',
    'First I take k modulo n, because k can be larger than the array. All together it is O(n) time and O(1) extra space.',
  ],
});
})();
