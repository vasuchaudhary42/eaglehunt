// Full lessons for js/problems/new-1.js: 304, 240, 227, 232. See section 3d of the dsa-course skill.
(() => {
const neg = v => String(v).replace('-', '−');
// A grid with named rows and columns. cls(r, c) colours one cell.
const cells = (label, m, cls = () => '') => G(label, m.map((row, r) => row.map((v, c) => ({ v: neg(v), c: cls(r, c) || '' }))), { rh: m.map((_, r) => 'row ' + r), ch: m[0].map((_, c) => 'col ' + c) });
const boxes = (label, list, mark = {}) => G(label, [list.map(([n, v]) => ({ v: neg(v), c: mark[n] || '' }))], { ch: list.map(([n]) => n) });
const said = ([m, ...a]) => `${m}(${a.map(neg).join(', ')})`;

// ---------- 304 ----------
const M304 = [[3, 1, 4, 2], [2, 5, 1, 0], [6, 0, 2, 3]];
const S304 = [[0, 0, 0, 0, 0], [0, 3, 4, 8, 10], [0, 5, 11, 16, 18], [0, 11, 17, 24, 29]];
const wanted = (r, c) => r >= 1 && c >= 2;
const sums = (label, cls) => G(label, S304.map((row, r) => row.map((v, c) => ({ v, c: cls(r, c) || (r && c ? '' : 'pre') }))), { rh: [0, 1, 2, 3], ch: [0, 1, 2, 3, 4] });

DSA.lesson(304, {
  pic: d => [cells('matrix', d.init[0]), L('the questions, in this order', d.ops.map(said))],
  hand: {
    ask: 'Each question names the top left and the bottom right cell of a rectangle. Which three sums are right?',
    why: 'Rows 1 to 2 and columns 2 to 3: 1 + 0 + 2 + 3 = 6. Rows 0 to 1 and columns 0 to 1: 3 + 1 + 2 + 5 = 11. Column 1 in rows 1 to 2: 5 + 0 = 5.',
    wrong: [
      [[1, 3, 0], 'Here the last row and the last column of each rectangle are left out. Both named cells belong to the rectangle.'],
      [[4, 8, 5], 'Here only the two named cells are added. They are the corners. All cells between them count too.'],
    ],
  },
  ideas: [
    {
      name: 'Add every cell', cx: ['O(rows × cols) per question', 'O(1)'],
      say: 'Keep the grid. For each question, walk over all cells of the rectangle and add them.',
      code: ['class NumMatrix {', '  constructor(matrix) {', '    this.matrix = matrix;', '  }', '  sumRegion(row1, col1, row2, col2) {', '    let sum = 0;', '    for (let r = row1; r <= row2; r++)', '      for (let c = col1; c <= col2; c++) sum += this.matrix[r][c];', '    return sum;', '  }', '}'],
      slow: { steps: n => n * n * 10000, why: 'The table counts 10,000 questions about the whole grid. Every question adds the same cells again.' },
      learn: 'The grid never changes, so we can do the adding once, before the first question.',
    },
    {
      name: 'Totals for each row', cx: ['O(rows) per question', 'O(rows × cols)'],
      say: 'In 303, running totals gave the sum of a range with one subtraction. Keep such totals for every row. A question then does one subtraction per row.',
      code: ['class NumMatrix {', '  constructor(matrix) {', '    this.pre = matrix.map(row => {', '      const totals = [0];', '      for (const x of row) totals.push(totals[totals.length - 1] + x);', '      return totals;', '    });', '  }', '  sumRegion(row1, col1, row2, col2) {', '    let sum = 0;', '    for (let r = row1; r <= row2; r++) sum += this.pre[r][col2 + 1] - this.pre[r][col1];', '    return sum;', '  }', '}'],
      slow: { steps: n => n * 10000, why: 'Much better, but a question still walks down all rows of its rectangle. The task wants O(1).' },
      learn: 'Totals removed the walk along a row. Totals over whole rectangles can remove the walk down the rows too.',
    },
  ],
  best: { name: 'Totals of rectangles', cx: ['O(1) per question', 'O(rows × cols)'], steps: n => n * n + 4 * 10000 },
  sizes: { of: 'rows and columns', n: [10, 50, 200] },
  see: () => [
    { ask: { q: 'We want the sum of the four marked cells. We only know the sum of the whole grid, 29. Which cells must be taken away from it?', right: 'Row 0, and columns 0 and 1', wrong: ['Row 0, and column 1', 'Rows 0 and 1, and column 0'], show: [cells('the region we want', M304, (r, c) => (wanted(r, c) ? 'hit' : ''))] },
      note: 'The cells that are too much form two pieces: the row above the region and the two columns on its left. If we know the sums of these pieces, we can take them away.', panels: [cells('red cells are too much', M304, (r, c) => (wanted(r, c) ? 'hit' : 'bad'))] },
    { note: 'Both pieces are rectangles that start at the top left cell, like the big one. So we need only one kind of stored sum: from the top left cell to some other cell. Here we use big = 29, above = 10 and left = 17.', panels: [cells('above: 3 + 1 + 4 + 2 = 10', M304, r => (r === 0 ? 'bad' : '')), cells('left: 3 + 1 + 2 + 5 + 6 + 0 = 17', M304, (r, c) => (c < 2 ? 'bad' : ''))] },
    { ask: { q: 'We work out 29 − 10 − 17 and get 2. But the four cells make 1 + 0 + 2 + 3 = 6. What went wrong?', right: 'The 3 and the 1 were taken away twice', wrong: ['The 2 and the 5 were not taken away', 'The 4 and the 2 were taken away twice'] },
      note: 'The numbers show how often each cell was taken away. The 3 and the 1 of the grid lie above the region and also on its left, so they were taken away twice. We add this shared piece back once: 2 + 4 = 6. In the code its name is both.', panels: [cells('how often each cell was taken away', [[2, 2, 1, 1], [1, 1, 0, 0], [1, 1, 0, 0]], (r, c) => (wanted(r, c) ? 'hit' : r < 1 && c < 2 ? 'r2' : 'bad'))] },
    { ask: { q: 'Now we fill the table. Which sum belongs to the cell 5? The sum above it is 3 + 1 = 4, and the sum on its left is 3 + 2 = 5.', right: '11', wrong: ['14', '9'], show: [cells('the rectangle that ends at the 5', M304, (r, c) => (r === 1 && c === 1 ? 'on' : r < 2 && c < 2 ? 'sel' : ''))] },
      note: 'The cell 5, plus 4 above, plus 5 on the left makes 14. But the 3 in the corner is in both sums, so it was added twice. Take it away once: 14 − 3 = 11. So each entry needs only the cell and three older entries.', panels: [cells('the corner 3 is in both sums', M304, (r, c) => (r === 1 && c === 1 ? 'on' : r + c === 0 ? 'r2' : r < 2 && c < 2 ? 'sel' : ''))] },
    { ask: { q: 'A question starts at cell (0, 0). Which sum do we take away for the rows above it?', right: '0, because no cell is there', wrong: ['3, the value of cell (0, 0)', '10, the sum of row 0'] },
      note: 'So we give the table one extra row and one extra column of zeros. Then a question at the border works like every other one. The price: every sum moves by one place. The rectangle that ends at cell (1, 1) now stands at sum[2][2].', panels: [sums('the table sum, with extra zeros', (r, c) => (r === 2 && c === 2 ? 'on' : ''))] },
    { ask: { q: 'sum[i][j] is the sum of the first i rows and the first j columns. Our region starts in row 1 and ends in column 3. Which entry holds the sum above it?', right: 'sum[1][4]', wrong: ['sum[0][3]', 'sum[1][3]'] },
      note: 'One row lies above, and it goes up to column 3, so it has four columns: sum[1][4] = 10. In the same way big is sum[3][4], left is sum[3][2] and both is sum[1][2]. The answer is 29 − 10 − 17 + 4 = 6.', panels: [cells('the region we want', M304, (r, c) => (wanted(r, c) ? 'hit' : '')), sums('big, minus the two red ones, plus both', (r, c) => ({ 34: 'on', 14: 'bad', 32: 'bad', 12: 'r2' }[r * 10 + c]))] },
  ],
  parts: [
    { name: 'A table with zeros', lines: [2, 4], what: 'Make the table with one more row and one more column than the grid.', why: 'The extra zeros are the sums of empty rectangles. They save special cases at the border.' },
    { name: 'Fill it once', lines: [5, 8], what: 'Take the cell, add the sum above and the sum on the left, and take away what is in both.', why: 'We go row by row, so these three older entries are always ready.' },
    { name: 'Read four entries', lines: [12, 16], what: 'Read the big rectangle, the piece above, the piece on the left, and the piece in both.', why: 'row1 rows lie above the region, so no + 1 is needed there. row2 itself belongs to the region, so it needs + 1.' },
    { name: 'Combine them', lines: [17, 17], what: 'Take two pieces away and add one back.', why: 'After this, each cell of the region counts once and every other cell counts zero times.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How large is the table?', wrong: ['this.sum = Array.from({ length: rows }, () => Array(cols).fill(0));', 'this.sum = Array(rows + 1).fill(Array(cols + 1).fill(0));'], why: ['There is no place for the extra zeros. The code uses sum[r + 1], and for the last row of the grid that row does not exist. It stops with an error.', 'fill puts the same inner array into every row. So a write to one row changes all of them.'] },
      { line: 8, q: 'What is stored for the cell (r, c)?', wrong: ['this.sum[r + 1][c + 1] = matrix[r][c] + above + left;', 'this.sum[r + 1][c + 1] = matrix[r][c] + left;'], why: ['The cells above and on the left at the same time are added twice.', 'This adds up only one row. The rows above it are missing.'] },
      { line: 14, q: 'Where is the sum of the rows above the region?', wrong: ['const above = this.sum[row1 + 1][col2 + 1];', 'const above = this.sum[row1][col2];'], why: ['This also holds row1 itself, but row1 belongs to the region.', 'This stops one column too early. The cells above the last column of the region are not taken away.'] },
      { line: 17, q: 'How do we combine the four sums?', wrong: ['return big - above - left;', 'return big - above - left - both;'], why: ['The shared piece was taken away twice, and nothing brings it back.', 'Now the shared piece is taken away three times. It must be added back once.'] },
    ],
  },
  say: [
    'The grid never changes, so I store sums once and answer every question from them.',
    'Each stored sum belongs to a rectangle that starts at the top left cell. One extra row and column of zeros removes the border cases.',
    'For a region I take the big rectangle, minus the rows above, minus the columns on the left.',
    'The piece that is above and also on the left was taken away twice, so I add it back once.',
    'Building costs O(rows × cols) time and space. Each question reads four numbers, so it is O(1).',
  ],
});

// ---------- 240 ----------
const M240 = [[1, 4, 8, 12], [3, 6, 10, 15], [5, 9, 13, 18], [7, 11, 16, 20]];
// The walk stands at (r, c). Rows above r and columns right of c are gone.
const walk = (label, r, c, mark = 'on') => cells(label, M240, (i, j) => (i === r && j === c ? mark : i < r || j > c ? 'out' : ''));

DSA.lesson(240, {
  hand: {
    ask: 'Is the target 9 in this grid?',
    why: 'It stands in row 2, column 1. Its row 5, 9, 13, 18 is sorted, and so is its column 4, 6, 9, 11.',
    wrong: [[false, 'Row 0 goes from 1 to 12, so 9 could be there, and it is not. But the other rows can hold a 9 too: row 1 goes from 3 to 15, row 2 from 5 to 18.']],
  },
  ideas: [
    {
      name: 'Look at every cell', cx: ['O(rows × cols)', 'O(1)'],
      say: 'Go through the rows and ask each row if it holds the target.',
      code: ['function searchMatrix(matrix, target) {', '  for (const row of matrix)', '    if (row.includes(target)) return true;', '  return false;', '}'],
      slow: { steps: n => n * n, why: 'If the target is missing, every cell is read. One comparison rules out one cell, and the order of the grid is not used.' },
      learn: 'The grid is sorted, so one comparison should rule out many cells.',
    },
    {
      name: 'One long sorted list', cx: ['O(log(rows × cols))', 'O(1)'],
      say: 'In 74 we read a sorted grid row after row, as one long list, and used binary search. This grid is sorted too, so try the same code.',
      code: ['function searchMatrix(matrix, target) {', '  const rows = matrix.length, cols = matrix[0].length;', '  const at = i => matrix[Math.floor(i / cols)][i % cols];', '  let lo = 0, hi = rows * cols;', '  while (lo < hi) {', '    const mid = (lo + hi) >> 1;', '    if (at(mid) >= target) hi = mid;', '    else lo = mid + 1;', '  }', '  return lo < rows * cols && at(lo) === target;', '}'],
      fails: { d: { matrix: M240, target: 9 }, why: 'Row after row, the list is 1, 4, 8, 12, 3, 6 and so on. After the 12 comes a 3, so it is not sorted. Later the search meets the 7 of row 3 and drops everything before it, also the 9.' },
      learn: 'The rows do not continue each other. We may use only the order inside one row and inside one column.',
    },
  ],
  best: { name: 'Walk from a corner', cx: ['O(rows + cols)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'rows and columns', n: [10, 100, 300] },
  see: () => [
    { ask: { q: 'We look for 9 and begin at the top left cell. It holds 1, which is too small. Which cells does this rule out?', right: 'Only this one cell', wrong: ['All of row 0', 'All of column 0'], show: [cells('look at the 1', M240, (r, c) => (r + c === 0 ? 'on' : ''))] },
      note: 'To the right the values get larger, and downwards they get larger too. So the 9 can still be in the row and in the column. We do not even know which way to go. This corner is a bad start.', panels: [cells('both ways lead to larger values', M240, (r, c) => (r + c === 0 ? 'bad' : r === 0 || c === 0 ? 'sel' : ''))] },
    { ask: { q: 'Now we begin at the top right cell. It holds 12, which is too large. Which cells does this rule out?', right: 'The 12 and all cells below it', wrong: ['The 12 and all cells left of it', 'Only the 12'], show: [walk('look at the 12', 0, 3)] },
      note: 'Below the 12 all values are at least 12, so none of them is 9. Equal neighbours are allowed, but a second 12 is too large as well. One look dropped a whole column. In the code r and c say where we stand. c goes one to the left.', panels: [walk('column 3 is dropped, c = 2', 0, 2)] },
    { ask: { q: 'We stand on the 8. It is too small. What is ruled out now?', right: 'What is left of row 0', wrong: ['What is left of column 2', 'Nothing more than the 8'] },
      note: 'On the left of the 8 all values are at most 8. The cells on its right are gone already. So the whole row goes, and r goes one down. Left means smaller here and down means larger, so each result has its own way. The bottom left corner works too, with up and right.', panels: [walk('row 0 is dropped, r = 1', 1, 2)] },
    { ask: { q: 'We stand on the 10 in row 1. The 15 on its right is still in this row. Why do we never need to go right again?', right: 'The 12 above it has ruled out that column', wrong: ['The 9 can never stand in the last column', 'Every row is read from right to left'] },
      note: 'What is dropped never comes back. The rest is a smaller grid with sorted rows and columns, and we stand in its top right corner again. So the same step works: 10 is too large, then 6 is too small, and then we stand on the 9.', panels: [walk('10, then 6, then 9', 2, 1, 'hit')] },
    { ask: { q: 'Now the target is 14. The walk goes 12, 15, 10, 13, 16, 11. The 11 in the last row is too small. What follows?', right: 'Row 3 is dropped, and no cell is left', wrong: ['We go left, to the 7', 'We go back up, to the 9'], show: [walk('target 14: we stand on the 11', 3, 1)] },
      note: 'r becomes 4, and there is no row 4. Every cell is in a dropped row or a dropped column, so the answer is false. Each step drops one row or one column. There are 4 + 4 of them, so the walk has at most 8 steps.', panels: [cells('all cells are ruled out', M240, () => 'out')] },
  ],
  parts: [
    { name: 'Start in the corner', lines: [2, 3], what: 'Stand in row 0 and in the last column.', why: 'There one way leads to smaller values and the other way to larger ones.' },
    { name: 'While cells are left', lines: [4, 5], what: 'Go on as long as the position is inside the grid, and read its value.', why: 'r only grows and c only shrinks. So the walk can leave the grid only at the bottom or on the left side.' },
    { name: 'Found', lines: [6, 6], what: 'If the value is the target, the answer is true.', why: 'After this line, the value is surely too large or too small.' },
    { name: 'Drop a line', lines: [7, 8], what: 'Too large: drop the column. Too small: drop the row.', why: 'The value is the smallest one left in its column and the largest one left in its row.' },
    { name: 'Nothing left', lines: [10, 10], what: 'Return false.', why: 'A cell leaves the search only when it cannot be the target. Now all cells have left.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Where does the walk start?', wrong: ['let r = 0, c = 0;', 'let r = rows - 1, c = cols - 1;'], why: ['From the top left, "too small" sends us down, but the target may stand on the right. Only column 0 is ever searched.', 'From the bottom right, both ways lead to smaller values. "Too large" sends us left, but the target may stand above. Only the last row is ever searched.'] },
      { line: 4, q: 'How long do we go on?', wrong: ['while (r < rows && c > 0) {', 'while (r < rows || c >= 0) {'], why: ['Column 0 is never read, so a target there is not found.', 'When r has passed the last row, the walk still goes on. Reading a missing row stops the program with an error.'] },
      { line: 7, q: 'When do we drop the column?', wrong: ['if (value < target) c--;', 'if (value > target) r--;'], why: ['The value is too small, and on the left the values are even smaller. The larger ones stand below.', 'In row 0 there is no row above, so the program stops with an error. Lower down, the walk goes up and down without end.'] },
    ],
  },
  say: [
    'Rows and columns are sorted, but a row does not continue the row above. So one binary search over the whole grid is not allowed.',
    'I start in the top right corner. Left is smaller and down is larger, so every comparison has a clear result.',
    'If the value is too large, its whole column is too large and I go left. If it is too small, its whole row is too small and I go down.',
    'Each step drops a row or a column for good. That is O(rows + cols) time and O(1) space.',
  ],
});

// ---------- 227 ----------
const T227 = '2+3*4-10/4+', SIGN = { '+': '+', '-': '−', '*': '×', '/': '÷' };
const text = i => A('s, with one extra + at the end', [...T227].map(c => SIGN[c] || c), { cls: k => (k === i ? 'on' : k < i ? 'pre' : k === 10 ? 'r2' : ''), ptrs: i < 11 ? [{ n: 'ch', i, c: 'p1' }] : [] });
const state = (total, last, op, num, mark = {}) => boxes('variables', [['total', total], ['last', last], ['op', op], ['num', num]], mark);

DSA.lesson(227, {
  hand: {
    ask: 'Work this out with pen and paper. Each division drops the part after the point. What is the value?',
    why: 'Times and divide come first: 3 × 4 = 12, and 10 ÷ 4 = 2.5, which becomes 2. Then 2 + 12 − 2 = 12.',
    wrong: [
      [2, 'Here every operator is used as soon as it comes. 2 + 3 = 5 and 5 × 4 = 20. Then 20 − 10 = 10, and 10 ÷ 4 becomes 2. But times and divide go first.'],
      [11, 'Here 2.5 is rounded up to 3. The part after the point is always dropped, so 10 ÷ 4 is 2.'],
      [11.5, 'Here the division keeps its fraction. A division gives a whole number in this task.'],
    ],
  },
  ideas: [
    {
      name: 'From left to right', cx: ['O(n)', 'O(1)'],
      say: 'In 224 the only operators were plus and minus, so between brackets one running result was enough. Try the same here: when a number is complete, use the operator in front of it. An extra plus after the text completes the last number.',
      code: ['function calculate(s) {', "  let result = 0, num = 0, op = '+';", "  for (const ch of s + '+') {", "    if (ch === ' ') continue;", "    if (ch >= '0' && ch <= '9') { num = num * 10 + Number(ch); continue; }", "    if (op === '+') result += num;", "    if (op === '-') result -= num;", "    if (op === '*') result *= num;", "    if (op === '/') result = Math.trunc(result / num);", '    op = ch;', '    num = 0;', '  }', '  return result;', '}'],
      fails: { d: { s: '2+3*4' }, why: 'The 3 is added to the 2 at once. Then the times hits the whole 5 and gives 20. But it belongs only to the 3, so the right answer is 2 + 12 = 14.' },
      learn: 'After a plus or a minus, a number must wait. A times or a divide may still come for it.',
    },
    {
      name: 'Put the terms on a stack', cx: ['O(n)', 'O(n)'],
      say: 'Plus and minus cut the text into terms: 2, then 3 × 4, then −10 ÷ 4. The stack holds one value per term. Plus and minus push a new number, times and divide change the top. At the end, add everything.',
      code: ['function calculate(s) {', "  const stack = [];", "  let num = 0, op = '+';", "  for (const ch of s + '+') {", "    if (ch === ' ') continue;", "    if (ch >= '0' && ch <= '9') { num = num * 10 + Number(ch); continue; }", "    if (op === '+') stack.push(num);", "    if (op === '-') stack.push(-num);", "    if (op === '*') stack.push(stack.pop() * num);", "    if (op === '/') stack.push(Math.trunc(stack.pop() / num));", '    op = ch;', '    num = 0;', '  }', '  return stack.reduce((sum, x) => sum + x, 0);', '}'],
      extra: 'This is the form most people give in an interview, and it is a full answer. Only its memory can be better: a long sum like 1+1+1+1 puts every number on the stack.',
      learn: 'Only the top of the stack ever changes. The values under it just wait to be added.',
    },
  ],
  best: { name: 'One open term', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'We have read 2 + 3 and stand on the next symbol, a times. Which numbers can no longer change?', right: 'Only the 2', wrong: ['The 2 and the 3', 'None of them'], show: [text(3)] },
      note: 'After the 2 came a plus, so nothing can multiply it any more. It goes into total. The 3 is a term that is still open, so it waits alone in last. op remembers the times until its second number is complete.', panels: [text(3), state(2, 3, '×', 0, { last: 'on' })] },
    { ask: { q: 'We have read the 4 and stand on the minus. The number 4 is complete. Which operator do we carry out now?', right: 'The times in front of the 4', wrong: ['The minus we stand on', 'Both of them, one after the other'], show: [text(5), state(2, 3, '×', 4)] },
      note: 'Times waits for nobody: last becomes 3 × 4 = 12 at once. total does not change. The minus belongs to the next number, so it only goes into op.', panels: [text(5), state(2, 12, '−', 0, { last: 'on' })] },
    { ask: { q: 'We have read the 10 and stand on the divide. op is the minus. What do total and last become?', right: 'total 14, last −10', wrong: ['total 4, last 0', 'total 2, last 2'], show: [text(8), state(2, 12, '−', 10)] },
      note: 'A minus closes the open term: 2 + 12 = 14 goes into total. The 10 opens a new term with the minus inside, so last is −10 and total never has to subtract. Compare the stack version: last is its top, and total is the sum of all values under it.', panels: [text(8), state(14, -10, '÷', 0, { total: 'on', last: 'on' }), L('the stack version at this moment', ['2', '12', '−10'], 'stack')] },
    { ask: { q: 'We have read the last 4. The original text ends here. What has the code done with this 4 so far?', right: 'It only stored it in num', wrong: ['It has divided the open term', 'It was added to total'] },
      note: 'The code uses a number only when it meets the next symbol. Behind this 4 there is none, so the 4 would be forgotten. That is why the code puts one extra plus behind the text. This plus adds nothing. Its only job is to say: the 4 is complete.', panels: [text(10), state(14, -10, '÷', 4, { num: 'on' })] },
    { ask: { q: 'Now the divide is carried out: −10 ÷ 4 = −2.5. Which value belongs in last?', right: '−2', wrong: ['−3', '−2.5'] },
      note: 'By the rules, 10 ÷ 4 is 2, and this 2 is taken away. So the open term must become −2. Math.trunc drops the fraction towards zero and gives that. Math.floor always goes down and gives −3. For positive values both are equal, so this mistake is easy to miss.', panels: [text(10), state(14, -2, '+', 0, { last: 'on' })] },
    { ask: { q: 'The loop is over. total is 14 and last is −2. What do we return?', right: '14 + (−2) = 12', wrong: ['14, because total holds the sum', '14 − (−2) = 16, because it was a minus'] },
      note: 'The last term is still open, because no operator has closed it. So we add it now. The minus is already inside the −2. The answer is 12.', panels: [boxes('after the loop', [['total', 14], ['last', -2], ['answer', 12]], { answer: 'hit' })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'An empty total, an empty open term, no number yet, and a plus as the first operator.', why: 'The first number then works like every other one: as if "0 +" stood in front of the text.' },
    { name: 'Read a number', lines: [3, 6], what: 'Skip spaces. A digit moves num one place to the left and is added.', why: 'We do nothing else with num here, because more digits may follow.' },
    { name: 'Times and divide', lines: [8, 9], what: 'Change the open term with the finished number.', why: 'It reads op and not ch. ch is the symbol behind the number and belongs to the next one.' },
    { name: 'Plus and minus', lines: [10, 12], what: 'Add the open term to total. Then the number opens a new term with its sign.', why: 'The order matters. last must be saved in total before a new value is written over it.' },
    { name: 'Remember the symbol', lines: [14, 15], what: 'Keep the new symbol in op and clear num.', why: 'The symbol can be used only when the number after it is complete.' },
    { name: 'Close the last term', lines: [18, 18], what: 'Return total plus last.', why: 'One term is always open at the end, even if the text is a single number.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which characters do we walk over?', wrong: ['for (const ch of s) {'], why: ['No symbol follows the last number, so it stays in num and is never used. "42" gives 0.'] },
      { line: 8, q: 'When is the open term multiplied?', wrong: ["if (ch === '*') last *= num;", "if (op === '*') total *= num;"], why: ['ch is the symbol behind the number. Its second number is not read yet, so num is still the number in front of it.', 'total holds the closed terms. Times may change only the term in front of it.'] },
      { line: 9, q: 'How do we divide?', wrong: ["else if (op === '/') last = Math.floor(last / num);", "else if (op === '/') last = Math.trunc(num / last);"], why: ['The open term can be negative. Then floor goes away from zero: −2.5 becomes −3.', 'The two sides have changed places. The open term is divided by the new number.'] },
      { line: 11, q: 'A plus or a minus stands in front of the number. What goes into total?', wrong: ['total += num;', 'total = last;'], why: ['The new number may still be multiplied. The old term is the one that is finished.', 'This forgets all terms that were closed before.'] },
    ],
  },
  say: [
    'Plus and minus cut the text into terms, and the answer is the sum of all terms.',
    'I keep the last term open. Times and divide change it at once, because they are stronger than plus and minus.',
    'When a plus or a minus comes in front of a new number, I add the old term to the total and open a new one. A minus goes inside the new term.',
    'A number is complete only when the next symbol comes, so I add one extra plus at the end. Division drops the fraction with Math.trunc.',
    'Each character is read once: O(n) time. A stack of all terms works too, but I need only its top and the sum of the rest. So it is O(1) space.',
  ],
});

// ---------- 232 ----------
// Two stacks side by side, given from bottom to top. mark: { 'in 0': class, 'out 2': class }, counted from the bottom.
const two = (label, inside, out, mark = {}) => {
  const h = Math.max(inside.length, out.length, 1), cell = (st, i, name) => (i < st.length ? { v: st[i], c: mark[`${name} ${i}`] || '' } : { v: i ? '' : 'empty', c: 'none out' });
  return G(label + ' (top is the upper end)', Array.from({ length: h }, (_, k) => [cell(inside, h - 1 - k, 'in'), cell(out, h - 1 - k, 'out')]), { ch: ['inStack', 'outStack'] });
};

DSA.lesson(232, {
  pic: d => [L('the calls, in this order', d.ops.map(said))],
  hand: {
    ask: 'What do these calls return? push returns nothing, which is shown as null.',
    why: 'The values came as 4, 7, 2, and they leave in the same order. peek shows the 4 and leaves it there, so the first pop returns 4 again. At the end the queue is empty.',
    wrong: [
      [[null, null, 7, null, 2, 7, 4, true], 'Here the newest value leaves first. That is a stack. In a queue the oldest value leaves first.'],
      [[null, null, 4, null, 7, 2, null, true], 'Here peek takes the 4 out. peek only looks at the front value, so the first pop still finds the 4.'],
    ],
  },
  ideas: [
    {
      name: 'Move over and back', cx: ['O(n) per pop', 'O(n)'],
      say: 'The oldest value lies at the bottom of a stack. To reach it, move everything to a second stack. Read or take its top, and then move everything back.',
      code: ['class MyQueue {', '  constructor() {', '    this.main = [];', '    this.help = [];', '  }', '  push(x) {', '    this.main.push(x);', '  }', '  front(take) {', '    while (this.main.length > 0) this.help.push(this.main.pop());', '    const x = this.help[this.help.length - 1];', '    if (take) this.help.pop();', '    while (this.help.length > 0) this.main.push(this.help.pop());', '    return x;', '  }', '  pop() { return this.front(true); }', '  peek() { return this.front(false); }', '  empty() { return this.main.length === 0; }', '}'],
      slow: { steps: n => n * n / 4, why: 'Take 50 pushes and then 50 pops. Each pop moves all values that are left, there and back, only to reach one of them.' },
      learn: 'On the second stack the values already lie in the right order. Moving them back destroys this order again.',
    },
    {
      name: 'Never move back', cx: ['O(1) on average', 'O(n)'],
      say: 'Leave the values on the second stack. Before each pop or peek, move over whatever is new on the first stack.',
      code: ['class MyQueue {', '  constructor() {', '    this.inStack = [];', '    this.outStack = [];', '  }', '  push(x) {', '    this.inStack.push(x);', '  }', '  fill() {', '    while (this.inStack.length > 0) this.outStack.push(this.inStack.pop());', '  }', '  pop() {', '    this.fill();', '    return this.outStack.pop();', '  }', '  peek() {', '    this.fill();', '    return this.outStack[this.outStack.length - 1];', '  }', '  empty() {', '    return this.inStack.length === 0 && this.outStack.length === 0;', '  }', '}'],
      fails: { d: { init: [], ops: [['push', 4], ['push', 7], ['pop'], ['push', 2], ['pop']] }, why: 'After the first pop, the 7 waits on the second stack. Then the 2 is moved on top of it. The second pop returns 2, but the 7 came earlier.' },
      learn: 'Moving once is enough, but not at every moment. We must find out when a move is safe.',
    },
  ],
  best: { name: 'Move only when empty', cx: ['O(1) on average', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'calls', n: [10, 50, 100] },
  see: () => [
    { ask: { q: '4, 7 and 2 were pushed in this order. We take them off one by one and push each one on the other stack. Which value is on the top there at the end?', right: 'The 4', wrong: ['The 2', 'The 7'], show: [two('before the move', [4, 7, 2], [])] },
      note: 'The 2 comes off first, so it lies at the bottom of the new stack. The 4 comes last and lies on top. A move turns the order around, so the oldest value can be taken with a normal pop.', panels: [two('after the move', [], [2, 7, 4], { 'out 2': 'on' })] },
    { ask: { q: 'The first pop took the 4. Now the next pop comes. What must we move for it?', right: 'Nothing', wrong: ['The 2 and the 7, back to inStack', 'Only the 7, back to inStack'] },
      note: 'The 7 is on the top already, and it is the oldest value now. So one move helps many pops. We keep these values where they are.', panels: [two('ready for the next pop', [], [2, 7], { 'out 1': 'on' })] },
    { ask: { q: 'Before that pop, a new value 9 is pushed. What happens if it goes on the top of outStack?', right: 'It leaves before the 7 and the 2', wrong: ['It leaves after the 7 and the 2', 'It leaves between the 7 and the 2'] },
      note: 'The lower picture shows this mistake: the order would be 9, 7, 2. But the 7 and the 2 have waited longer. So the 9 must stay in inStack as long as outStack holds a value.', panels: [two('right: the 9 waits', [9], [2, 7], { 'in 0': 'sel', 'out 1': 'on' }), two('wrong: the 9 leaves first', [], [2, 7, 9], { 'out 2': 'bad' })] },
    { ask: { q: 'The 7 and the 2 have left, and a 5 was pushed after the 9. outStack is empty now. Why is it safe to move at this moment?', right: 'No older value is left to be covered', wrong: ['The 9 is the newest value of all', 'inStack cannot take more values'], show: [two('before the move', [9, 5], [])] },
      note: 'Nothing lies under the moved values, so nobody is blocked. The 9 lands on top and leaves next, then the 5. This is the whole rule: move only when outStack is empty, and then move everything.', panels: [two('after the move', [], [5, 9], { 'out 1': 'on' })] },
    { ask: { q: 'Five values went through the queue: 4, 7, 2, 9 and 5. The first pop had to move three of them. How many moves do all five pops need together?', right: '5', wrong: ['15', '9'] },
      note: 'Each value is moved over once and never back, so five values need five moves. In its whole life a value costs four small steps: one for its push, two for its move, one for its pop. One pop can be slow, but only after many cheap pushes. So the average per call is O(1).', panels: [G('values moved for each pop', [[4, 7, 2, 9, 5].map(v => ({ v, c: '' })), [3, 0, 0, 2, 0].map(v => ({ v, c: v ? 'on' : 'pre' }))], { rh: ['returned', 'moved'], ch: ['pop 1', 'pop 2', 'pop 3', 'pop 4', 'pop 5'] })] },
  ],
  parts: [
    { name: 'Two stacks', lines: [2, 4], what: 'One stack takes new values. The other one gives values away.', why: 'Each stack has one job, so the values never have to go back.' },
    { name: 'push', lines: [6, 7], what: 'Put the value on inStack.', why: 'It does not matter what outStack holds. A new value always waits here first.' },
    { name: 'pop and peek', lines: [9, 15], what: 'Let fill do its work, then use the top of outStack. pop takes it off, and peek only reads it.', why: 'After fill, the oldest value of the queue is on that top.' },
    { name: 'empty', lines: [17, 18], what: 'Check both stacks.', why: 'Right after a push, all values may still be in inStack.' },
    { name: 'fill', lines: [20, 22], what: 'If outStack holds a value, do nothing. Else move all values over.', why: 'So all values in outStack are always older than all values in inStack.' },
  ],
  build: {
    gaps: [
      { line: 18, q: 'When is the queue empty?', wrong: ['return this.outStack.length === 0;', 'return this.inStack.length === 0;'], why: ['After a push, the value is still in inStack. The queue is not empty then.', 'After a move, the values are in outStack. The queue is not empty then.'] },
      { line: 21, q: 'When does fill do nothing?', wrong: ['if (this.inStack.length === 0) return;', 'if (this.inStack.length > 0) return;'], why: ['Now new values are also moved on top of older ones, and they leave too early.', 'New values are never moved over, so pop finds nothing in outStack.'] },
      { line: 22, q: 'What is moved over?', wrong: ['if (this.inStack.length > 0) this.outStack.push(this.inStack.pop());', 'while (this.inStack.length > 1) this.outStack.push(this.inStack.pop());'], why: ['Only one value comes over, and it is the newest one. The oldest still lies at the bottom.', 'The last value stays behind, and that is the oldest one. It is the one we need.'] },
    ],
  },
  say: [
    'A stack gives the newest value first. When I move all values to a second stack, the order turns around and the oldest is on top.',
    'New values go to the in stack. Values leave from the out stack.',
    'I move values only when the out stack is empty. Otherwise a new value would cover older ones and leave too early.',
    'Each value is moved over once and never back. So one pop may be O(n), but the average is O(1) per call.',
  ],
});
})();
