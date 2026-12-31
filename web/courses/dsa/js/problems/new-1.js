// Problems added after the review of the whole set: 304, 240, 227, 232.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node web/courses/dsa/check.js --file new-1.js
(() => {
const P = v => (v < 0 ? '−' + -v : String(v));             // a number with a real minus sign
const PB = v => (v < 0 ? `(−${-v})` : String(v));           // the same, in brackets when it stands after an operator
const rnd = n => Math.floor(Math.random() * n);
const whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const grid = (label, m, cls) => G(label, m.map((row, i) => row.map((v, j) => ({ v: P(v), c: cls(i, j) || '' }))), { rh: m.map((_, i) => 'row ' + i), ch: m[0].map((_, j) => 'col ' + j) });

DSA.problem({
  num: 304,
  full: {
    text: [
      'Write a class called NumMatrix. It gets a grid of whole numbers once, when it is created. After that it must answer many questions about sums.',
      'Each question names a rectangle inside the grid by two cells: its top left cell (row1, col1) and its bottom right cell (row2, col2). The answer is the sum of all cells in this rectangle.',
      ['Both named cells belong to the rectangle, and so do their rows and columns.', 'The two cells can be the same. Then the answer is that single value.', 'Rows and columns are counted from 0.', 'The grid never changes after the object is created.'],
      'Each question must take O(1) time, however large the rectangle is.',
    ],
    methods: [
      ['NumMatrix(matrix)', 'creates the object for the grid matrix'],
      ['sumRegion(row1, col1, row2, col2)', 'returns the sum of all cells from row row1 to row row2 and from column col1 to column col2'],
    ],
    limits: ['1 ≤ number of rows, number of columns ≤ 200', '−10⁴ ≤ matrix[r][c] ≤ 10⁴', '0 ≤ row1 ≤ row2 < number of rows', '0 ≤ col1 ≤ col2 < number of columns', 'At most 10⁴ calls of sumRegion are made.'],
    fits: d => { const m = d.init[0], n = m.length, k = m[0].length; return d.init.length === 1 && n >= 1 && n <= 200 && k >= 1 && k <= 200 && m.every(r => r.length === k && r.every(v => whole(v, -1e4, 1e4))) && d.ops.length <= 1e4 && d.ops.every(([name, a, b, c, e]) => name === 'sumRegion' && whole(a, 0, c) && whole(c, a, n - 1) && whole(b, 0, e) && whole(e, b, k - 1)); },
    notes: [
      'The first rectangle holds 1, 0, 2 and 3, which make 6. The second holds 3, 1, 2 and 5, which make 11. The third is a piece of column 1 with 5 and 0.',
      'The first question asks for one cell only, the −1. The second takes the whole grid: −2 + 4 + 5 − 1 = 6.',
      'The grid has one cell, so only one question is possible. The answer is 7.',
    ],
  },
  ask: 'Build a class around a fixed grid of numbers. It must answer many questions of this form: what is the sum of all cells in the rectangle between two given corner cells? Each answer must take O(1) time.',
  signals: ['The grid never changes, but sums of rectangles are asked many times.', 'It is the question of a range sum in an array, now with rows and columns.'],
  hints: ['Some sums can be worked out once, before the first question. Which rectangles would help with every question?', 'Store the sum of each rectangle that starts at the top left cell of the grid. Your region is one of these, minus the part above it and the part on its left.', 'The part above and the part on the left share a piece. It is taken away twice, so add it back once: big − above − left + both.'],
  idea: 'Every stored sum belongs to a rectangle that starts at the top left cell. The region is one such rectangle with two pieces too many: the rows above and the columns on the left. Both pieces start at the top left cell too, so their sums are stored. The cells in both pieces are taken away twice, so their sum is added back once.',
  steps: ['Make a table with one row and one column more than the grid, filled with 0.', 'Fill it row by row: the cell, plus the sum above, plus the sum on the left, minus the sum that is in both.', 'For a question, read the big rectangle that ends at the bottom right cell of the region.', 'Take away the rows above the region and the columns on its left.', 'Add back the piece that was in both.'],
  key: 'Store sums from the top left corner. Take away above and left, then add back the piece they share.',
  recap: ['Build the table once: each entry is the sum of a rectangle that starts at the top left cell.', 'Extra zeros on the top and on the left: they save special cases at the border.', 'Take away two pieces: the rows above and the columns on the left.', 'Add back the shared piece: it was taken away twice.'],
  cx: 'O(rows × cols) time once to build the table, then O(1) time per question, because it reads four numbers. O(rows × cols) space for one stored sum per cell.',
  traps: ['Forgetting to add the shared piece back. It lies above the region and also on its left, so it was taken away twice.', 'Mixing up the indexes. The table has an extra row and column, so the sum that ends at cell (r, c) stands at (r + 1, c + 1).', 'Forgetting the minus when the table is built. The sum above and the sum on the left share a piece there too.', 'Building all rows with fill and one inner array. Then every row is the same array, and one write changes all of them.'],
  follow: 'If cells can change, one new value changes many stored sums. Then use a Fenwick tree in two directions, with O(log rows × log cols) for a change and for a question. In one direction, this problem is 303.',
  fn: 'NumMatrix',
  code: [
    'class NumMatrix {',
    '  constructor(matrix) {',
    '    const rows = matrix.length, cols = matrix[0].length;',
    '    this.sum = Array.from({ length: rows + 1 }, () => Array(cols + 1).fill(0));',
    '    for (let r = 0; r < rows; r++) {',
    '      for (let c = 0; c < cols; c++) {',
    '        const above = this.sum[r][c + 1], left = this.sum[r + 1][c], both = this.sum[r][c];',
    '        this.sum[r + 1][c + 1] = matrix[r][c] + above + left - both;',
    '      }',
    '    }',
    '  }',
    '  sumRegion(row1, col1, row2, col2) {',
    '    const big = this.sum[row2 + 1][col2 + 1];   // from the top left cell to (row2, col2)',
    '    const above = this.sum[row1][col2 + 1];     // the rows above the region',
    '    const left = this.sum[row2 + 1][col1];      // the columns on its left',
    '    const both = this.sum[row1][col1];          // the piece in above and in left',
    '    return big - above - left + both;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [[[3, 1, 4, 2], [2, 5, 1, 0], [6, 0, 2, 3]]], ops: [['sumRegion', 1, 2, 2, 3], ['sumRegion', 0, 0, 1, 1], ['sumRegion', 1, 1, 2, 1]] },
    { init: [[[-2, 4], [5, -1]]], ops: [['sumRegion', 1, 1, 1, 1], ['sumRegion', 0, 0, 1, 1]] },
    { init: [[[7]]], ops: [['sumRegion', 0, 0, 0, 0]] },
  ],
  gen: () => {
    const n = 1 + rnd(3), k = 1 + rnd(4), ops = [];
    for (let q = 1 + rnd(3); q > 0; q--) { const a = rnd(n), b = rnd(k); ops.push(['sumRegion', a, b, a + rnd(n - a), b + rnd(k - b)]); }
    return { init: [Array.from({ length: n }, () => R(k, -5, 9))], ops };
  },
  tests: [
    [{ init: [[[3, 1, 4, 2], [2, 5, 1, 0], [6, 0, 2, 3]]], ops: [['sumRegion', 1, 2, 2, 3], ['sumRegion', 0, 0, 1, 1], ['sumRegion', 1, 1, 2, 1]] }, [6, 11, 5]],
    [{ init: [[[5]]], ops: [['sumRegion', 0, 0, 0, 0]] }, [5]],
    [{ init: [[[1, 2], [3, 4]]], ops: [['sumRegion', 1, 1, 1, 1], ['sumRegion', 0, 1, 1, 1], ['sumRegion', 1, 0, 1, 1], ['sumRegion', 0, 0, 1, 1]] }, [4, 6, 7, 10]],
    [{ init: [[[-1, 2, -3]]], ops: [['sumRegion', 0, 1, 0, 2], ['sumRegion', 0, 0, 0, 2]] }, [-1, -2]],
    [{ init: [[[4], [6], [1]]], ops: [['sumRegion', 1, 0, 2, 0]] }, [7]],
  ],
  // Slow and independent: walk over the cells of the rectangle.
  brute: d => d.ops.map(([, a, b, c, e]) => { let t = 0; for (let i = a; i <= c; i++) for (let j = b; j <= e; j++) t += d.init[0][i][j]; return t; }),
  run(d) {
    const m = d.init[0], n = m.length, k = m[0].length, F = [], s = rec(F), res = [];
    const sum = Array.from({ length: n + 1 }, () => Array(k + 1).fill(0));
    const table = cls => G('sum (sum[i][j] = the first i rows and first j columns)', sum.map((row, i) => row.map((v, j) => ({ v: P(v), c: cls(i, j) || (i && j ? '' : 'pre') }))), { rh: sum.map((_, i) => i), ch: sum[0].map((_, j) => j) });
    const show = (cm, ct) => [grid('matrix', m, cm), table(ct)].concat(res.length ? [L('answers', res.map(P))] : []);
    s(4, `The grid has ${n} row${n > 1 ? 's' : ''} and ${k} column${k > 1 ? 's' : ''}. The table sum gets one more of each, filled with 0. An empty rectangle has the sum 0.`, show(() => '', () => ''), [['rows', n], ['cols', k]]);
    let asked = false;
    for (let r = 0; r < n; r++) for (let c = 0; c < k; c++) {
      const above = sum[r][c + 1], left = sum[r + 1][c], both = sum[r][c], v = m[r][c], got = v + above + left - both;
      const ask = !asked && r && c && both ? { ask: { q: `The cell holds ${P(v)}. The sum above is ${P(above)}, the sum on the left is ${P(left)}, and ${P(both)} is in both. Which sum is stored?`, right: P(got), wrong: [P(got + both), P(got - both)] } } : {};
      if (ask.ask) asked = true;
      sum[r + 1][c + 1] = got;
      s(8, `Cell (${r}, ${c}): ${P(v)} + ${PB(above)} above + ${PB(left)} on the left − ${PB(both)} in both = ${P(got)}. It is the sum of the rectangle from (0, 0) to this cell.`,
        show((i, j) => (i === r && j === c ? 'on' : i <= r && j <= c ? 'sel' : ''), (i, j) => (i === r + 1 && j === c + 1 ? 'on' : i === r && j === c ? 'r2' : (i === r && j === c + 1) || (i === r + 1 && j === c) ? 'sel' : '')),
        [['r', r], ['c', c], ['above', P(above)], ['left', P(left)], ['both', P(both)]], ask);
    }
    d.ops.forEach(([, a, b, c, e], q) => {
      const big = sum[c + 1][e + 1], above = sum[a][e + 1], left = sum[c + 1][b], both = sum[a][b], ans = big - above - left + both;
      const inside = (i, j) => i >= a && i <= c && j >= b && j <= e, name = `sumRegion(${a}, ${b}, ${c}, ${e})`;
      s(13, `${name}: read the big rectangle from (0, 0) to (${c}, ${e}). Its sum stands at sum[${c + 1}][${e + 1}] and is ${P(big)}.`,
        show((i, j) => (inside(i, j) ? 'hit' : i <= c && j <= e ? 'sel' : ''), (i, j) => (i === c + 1 && j === e + 1 ? 'on' : '')), [['big', P(big)]]);
      s(16, `Too much in it: ${a ? `the rows above with ${P(above)}` : 'no row above, so 0'}, and ${b ? `the columns on the left with ${P(left)}` : 'no column on the left, so 0'}. ${a && b ? `The cells in both pieces make ${P(both)}.` : 'The two pieces share nothing.'}`,
        show((i, j) => (inside(i, j) ? 'hit' : i < a && j < b ? 'r2' : i <= c && j <= e ? 'bad' : ''), (i, j) => (i === c + 1 && j === e + 1 ? 'on' : i === a && j === b ? 'r2' : (i === a && j === e + 1) || (i === c + 1 && j === b) ? 'bad' : '')),
        [['big', P(big)], ['above', P(above)], ['left', P(left)], ['both', P(both)]]);
      const f = sign => `${P(big)} − ${PB(above)} − ${PB(left)}${sign ? ` ${sign} ${PB(both)}` : ''}`;
      const ask = a && b && q < 3 ? { ask: { q: `big is ${P(big)}, above is ${P(above)}, left is ${P(left)}, and ${P(both)} is in both pieces. Which calculation gives the region?`, right: f('+'), wrong: [f('−'), f('')] } } : {};
      res.push(ans);
      s(17, `${f('+')} = ${P(ans)}. ${a && b ? 'The shared piece was taken away twice, so it is added back once.' : 'Nothing was taken away twice here, so 0 is added back.'}`,
        show((i, j) => (inside(i, j) ? 'hit' : ''), (i, j) => (i === c + 1 && j === e + 1 ? 'on' : i === a && j === b ? 'r2' : (i === a && j === e + 1) || (i === c + 1 && j === b) ? 'bad' : '')), [['answer', P(ans)]], ask);
    });
    s(17, `All questions are answered: [${res.map(P).join(', ')}]. Each one read only four entries of the table.`, show(() => '', () => ''), [['questions', d.ops.length]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 240,
  full: {
    text: [
      'You get a grid of whole numbers called matrix, and a number called target. The grid is sorted in two directions:',
      ['Inside a row, the values never get smaller from left to right.', 'Inside a column, the values never get smaller from top to bottom.'],
      'There is no promise about the end of one row and the start of the next. A row may start with a value that is smaller than the last value of the row above it.',
      'Return true if target stands somewhere in the grid, and false if it does not. Find a way that is faster than reading every cell.',
    ],
    input: [['matrix', 'number[][]', 'the grid, one inner array for each row; all rows have the same length'], ['target', 'number', 'the value to look for']],
    output: ['boolean', 'true if target is in the grid'],
    limits: ['1 ≤ number of rows, number of columns ≤ 300', '−10⁹ ≤ matrix[r][c], target ≤ 10⁹', 'Every row and every column is sorted as described.'],
    fits: d => { const m = d.matrix, k = m[0].length; return m.length >= 1 && m.length <= 300 && k >= 1 && k <= 300 && whole(d.target, -1e9, 1e9) && m.every((row, i) => row.length === k && row.every((v, j) => whole(v, -1e9, 1e9) && (!j || row[j - 1] <= v) && (!i || m[i - 1][j] <= v))); },
    notes: [
      '9 stands in row 2, column 1.',
      'The closest values in the grid are 13 and 15. No cell holds 14 itself.',
      'The smallest value of the grid is 5, so 4 cannot be in it.',
    ],
  },
  ask: 'In a grid, every row is sorted from left to right and every column from top to bottom. The rows do not continue each other. Say whether a target value is in the grid, without reading every cell.',
  signals: ['Rows and columns are both sorted, but the grid is not one long sorted list.', 'One comparison should rule out many cells at once.'],
  hints: ['Compare the target with one cell. Which cells can you rule out when that cell is too large, and which when it is too small?', 'In the top left corner, both ways lead to larger values. Look for a corner where one way leads to larger values and the other way to smaller ones.', 'Start in the top right corner. If the value is too large, go one column left. If it is too small, go one row down. Stop when you find the target or leave the grid.'],
  idea: 'The top right cell is the smallest of its column and the largest of its row. If it is larger than the target, the whole column is too large. If it is smaller, the whole row is too small. After that, a smaller sorted grid is left, and we stand in its top right corner again.',
  steps: ['Start in the top right corner.', 'If the value is the target, return true.', 'If the value is too large, go one column to the left.', 'If the value is too small, go one row down.', 'When you leave the grid, return false.'],
  key: 'From the top right corner, each look rules out a whole row or a whole column.',
  recap: ['Start in the top right corner: left is smaller, down is larger.', 'Too large: drop the column and go left.', 'Too small: drop the row and go down.', 'Outside the grid: every cell is ruled out, so the target is not there.'],
  cx: 'O(rows + cols) time: each step drops one row or one column, and none comes back. O(1) space: only the position is stored.',
  traps: ['Starting in the top left corner. Both ways lead to larger values there, so a value that is too small rules out only itself.', 'Using the binary search of 74 on the whole grid. The rows do not continue each other, so the cells in reading order are not sorted.', 'Going the wrong way. A value that is too large sends you left, because everything below is at least as large.', 'Reading the cell before checking both borders. The walk can leave the grid on the left side or at the bottom.'],
  follow: 'The bottom left corner works too: up is smaller and right is larger. With few rows and very many columns, a binary search in each row can be faster: O(rows × log cols).',
  fn: 'searchMatrix',
  code: [
    'function searchMatrix(matrix, target) {',
    '  const rows = matrix.length, cols = matrix[0].length;',
    '  let r = 0, c = cols - 1;                // the top right corner',
    '  while (r < rows && c >= 0) {',
    '    const value = matrix[r][c];',
    '    if (value === target) return true;',
    '    if (value > target) c--;              // all cells below are too large as well',
    '    else r++;                             // all cells on the left are too small as well',
    '  }',
    '  return false;',
    '}',
  ],
  call: (f, d) => f(d.matrix, d.target),
  presets: [
    { matrix: [[1, 4, 8, 12], [3, 6, 10, 15], [5, 9, 13, 18], [7, 11, 16, 20]], target: 9 },
    { matrix: [[1, 4, 8, 12], [3, 6, 10, 15], [5, 9, 13, 18], [7, 11, 16, 20]], target: 14 },
    { matrix: [[5, 7], [6, 9]], target: 4 },
  ],
  gen: () => {
    const n = 1 + rnd(4), k = 1 + rnd(4), m = [];
    for (let i = 0; i < n; i++) { m.push([]); for (let j = 0; j < k; j++) m[i].push(Math.max(i ? m[i - 1][j] : 0, j ? m[i][j - 1] : 0) + rnd(4)); }
    return { matrix: m, target: Math.random() < 0.5 ? pick(m.flat()) : rnd(m[n - 1][k - 1] + 3) - 1 };
  },
  tests: [
    [{ matrix: [[1, 4, 8, 12], [3, 6, 10, 15], [5, 9, 13, 18], [7, 11, 16, 20]], target: 7 }, true],
    [{ matrix: [[1, 4, 8, 12], [3, 6, 10, 15], [5, 9, 13, 18], [7, 11, 16, 20]], target: 20 }, true],
    [{ matrix: [[1, 4, 8, 12], [3, 6, 10, 15], [5, 9, 13, 18], [7, 11, 16, 20]], target: 21 }, false],
    [{ matrix: [[4]], target: 4 }, true],
    [{ matrix: [[4]], target: 5 }, false],
    [{ matrix: [[1, 3, 5]], target: 1 }, true],
    [{ matrix: [[1], [3], [5]], target: 5 }, true],
    [{ matrix: [[2, 2], [2, 3]], target: 2 }, true],
    [{ matrix: [[-5, -2], [-3, 0]], target: -3 }, true],
  ],
  // Slow and independent: look at every cell.
  brute: d => d.matrix.flat().indexOf(d.target) >= 0,
  run(d) {
    const m = d.matrix, t = d.target, n = m.length, k = m[0].length, F = [], s = rec(F); let r = 0, c = k - 1, over = 0, under = 0;
    const show = (mark = 'on') => [grid('matrix (grey cells are ruled out)', m, (i, j) => (i === r && j === c ? mark : i < r || j > c ? 'out' : ''))];
    const vars = extra => [['target', P(t)], ['r', r], ['c', P(c)]].concat(extra || []);
    s(3, `Start in the top right corner: row 0, column ${c}. We look for ${P(t)}.`, show(), vars());
    while (r < n && c >= 0) {
      const v = m[r][c];
      if (v === t) {
        s(5, `Row ${r}, column ${c} holds ${P(v)}.`, show(), vars([['value', P(v)]]));
        s(6, `${P(v)} is the target. Return true.`, show('hit'), [['answer', 'true']], { end: true });
        F.res = true; return F;
      }
      s(5, `Row ${r}, column ${c} holds ${P(v)}. This is ${v > t ? 'larger' : 'smaller'} than ${P(t)}.`, show(), vars([['value', P(v)]]));
      const opts = ['Go left: this column is too large', 'Go down: this row is too small', 'Go right: larger values stand there'];
      const right = opts[v > t ? 0 : 1], first = v > t ? !over++ : !under++;
      const ask = first ? { ask: { q: `The value is ${P(v)} and the target is ${P(t)}. What does the code do next?`, right, wrong: opts.filter(o => o !== right) } } : {};
      if (v > t) { c--; s(7, `${P(v)} is too large, and every cell below it is at least as large. Drop column ${c + 1}: c = ${P(c)}.`, show(), vars(), ask); }
      else { r++; s(8, `${P(v)} is too small, and every cell on its left is at most as large. Drop row ${r - 1}: r = ${r}.`, show(), vars(), ask); }
    }
    s(10, `${c < 0 ? 'No column is left' : 'No row is left'}, so every cell is ruled out. ${P(t)} is not in the grid. Return false.`, show(), [['answer', 'false']], { end: true });
    F.res = false; return F;
  },
});

const SIGN = { '+': '+', '-': '−', '*': '×', '/': '÷' };
DSA.problem({
  num: 227,
  full: {
    text: [
      'You get a string s that holds a calculation without brackets. Work out its value.',
      'It is built from these parts:',
      ['whole numbers with one or more digits; a number has no sign of its own', 'four operators between the numbers: "+", "-", "*" for times and "/" for divided by', 'spaces between the parts, which mean nothing'],
      'The usual rules of arithmetic hold:',
      ['Times and divided by come before plus and minus.', 'Operators of the same rank are worked out from left to right.', 'A division gives a whole number. The part after the point is dropped, so 7 / 2 is 3.'],
      'The calculation is always correct, and nothing is ever divided by 0. You may not use a ready-made function that runs text as code, such as eval.',
    ],
    input: [['s', 'string', 'the calculation']],
    output: ['number', 'the value of the calculation'],
    limits: ['1 ≤ s.length ≤ 3 × 10⁵', 's holds only digits, "+", "-", "*", "/" and spaces.', 'The answer and every number on the way fit in 32 bits with a sign.'],
    fits: d => { const s = d.s; if (s.length < 1 || s.length > 300000 || !/^ *\d+( *[-+*/] *\d+)* *$/.test(s) || /\/ *0+(?!\d)/.test(s)) return false; return s.replace(/ /g, '').split(/[-+]/).every(t => t.split(/[*/]/).reduce((x, y) => x * Math.max(1, +y), 1) < 2147483648); },
    notes: [
      'First 3 × 4 = 12 and 10 ÷ 4 = 2.5, which becomes 2. Then 2 + 12 − 2 = 12.',
      '7 ÷ 2 comes first and gives 3. Then 3 × 2 = 6, and 14 − 6 = 8.',
      'There is only one number and no operator, so the number is the answer.',
    ],
  },
  ask: 'Work out the value of a string such as "2+3*4-10/4". It holds whole numbers, plus, minus, times, divided by, and spaces, but no brackets. A division drops the part after the point. Do not use eval.',
  signals: ['An expression has operators of two ranks and no brackets.', 'A number after a plus or a minus cannot be used at once, because the next operator may change it.'],
  hints: ['Read "2+3*4" from the left. When you have read the 3, may you already add it to the 2?', 'Plus and minus cut the text into terms. A term can grow by times and divided by, until the next plus or minus closes it.', 'Keep the total of the closed terms, and the last term by itself. Times and divide change the last term at once. Plus and minus add it to the total and start a new one.'],
  idea: 'Plus and minus cut the calculation into terms, and the answer is the sum of these terms. A times or a divide can change only the term in front of it. So one term stays open, and all terms before it can be added up already. A minus is stored inside the new term, so the final step is always an addition.',
  steps: ['Keep total = 0, last = 0, num = 0 and op = plus. op is the operator in front of num.', 'Digit: num = num × 10 + digit.', 'Any other symbol: the number is complete, so carry out op.', 'If op is times or divide, change last with num.', 'If op is plus or minus, add last to total. Then last becomes num or −num.', 'Remember the new symbol in op and set num to 0.', 'At the end, return total + last.'],
  key: 'Times and divide change the last term at once. Plus and minus close it and open a new one.',
  recap: ['Digit: build the number, because it can have several digits.', 'Next symbol: the number is complete, so carry out the operator in front of it.', 'Times or divide: change the last term, which is still open.', 'Plus or minus: add the last term to the total, then start a new term with its sign.', 'End of the text: one extra plus makes the last number count, and the last term is added.'],
  cx: 'O(n) time: each character is read once and does a fixed amount of work. O(1) space: only the total, the last term, one number and one operator are kept.',
  traps: ['Working strictly from left to right. "2+3*4" then gives 20, because the 3 was added before the times was seen.', 'Carrying out the symbol you have just read. It belongs to the next number; the operator to use is the one in front of the finished number.', 'Rounding down with Math.floor. A term can be negative, and −10 / 4 must give −2, not −3.', 'Forgetting the last number. No symbol follows it, so add one extra plus or finish it after the loop.'],
  follow: 'Most people keep all terms on a stack. Plus and minus push a number, times and divide change the top, and the end adds everything. Here last is that top, and total is the sum of all values under it. So the stack is right too, but needs O(n) space. With brackets as well, save the total, the last term and the operator at each opening bracket.',
  fn: 'calculate',
  code: [
    'function calculate(s) {',
    "  let total = 0, last = 0, num = 0, op = '+';",
    "  for (const ch of s + '+') {             // the extra plus completes the last number",
    "    if (ch === ' ') continue;",
    "    if (ch >= '0' && ch <= '9') {",
    '      num = num * 10 + Number(ch);',
    '    } else {',
    "      if (op === '*') last *= num;        // times and divide change the open term",
    "      else if (op === '/') last = Math.trunc(last / num);",
    '      else {',
    '        total += last;                    // plus and minus close it',
    "        last = op === '+' ? num : -num;   // and open a new one",
    '      }',
    '      op = ch;',
    '      num = 0;',
    '    }',
    '  }',
    '  return total + last;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: '2+3*4-10/4' }, { s: ' 14 - 7/2 * 2 ' }, { s: '42' }],
  gen: () => {
    const sp = () => (Math.random() < 0.15 ? ' ' : ''); let s = sp() + rnd(Math.random() < 0.3 ? 40 : 10);
    for (let k = rnd(5); k > 0; k--) { const op = pick(['+', '-', '*', '/']); s += sp() + op + sp() + (op === '/' ? 1 + rnd(9) : rnd(Math.random() < 0.2 ? 30 : 10)); }
    return { s: s + sp() };
  },
  tests: [
    [{ s: '3+2*2' }, 7], [{ s: ' 3/2 ' }, 1], [{ s: '0' }, 0], [{ s: '1-7/2' }, -2], [{ s: '100/7/2*3' }, 21], [{ s: '1-2-3' }, -4],
    [{ s: '2*3*4' }, 24], [{ s: '5-8*0' }, 5], [{ s: '10 - 2 * 3 + 12 / 5' }, 6], [{ s: '0-9/2*3' }, -12],
  ],
  // Independent: cut the text into signed terms, work out each term with BigInt, then add them.
  brute: d => {
    const terms = d.s.replace(/ /g, '').replace(/-/g, '+-').split('+');
    const value = t => { const neg = t[0] === '-', parts = t.replace('-', '').match(/[*/]?\d+/g); let v = 1n; parts.forEach((x, i) => { const y = BigInt(x.replace(/[*/]/, '')); v = !i ? y : x[0] === '*' ? v * y : v / y; }); return neg ? -v : v; };
    return Number(terms.map(value).reduce((a, b) => a + b, 0n));
  },
  run(d) {
    const str = d.s + '+', F = [], s = rec(F); let total = 0, last = 0, num = 0, op = '+', digits = 0, opened = 0, bound = 0, cut = 0;
    const show = (i, hot) => [
      A('s, with one extra + at the end', str.split('').map(c => (c === ' ' ? '␣' : SIGN[c] || c)), { cls: x => (x === i ? 'on' : x < i ? 'pre' : x === str.length - 1 ? 'r2' : ''), ptrs: i >= 0 && i < str.length ? [{ n: 'ch', i, c: 'p1' }] : [] }),
      G('the sum so far', [[{ v: P(total), c: hot === 'both' ? 'on' : '' }, { v: P(last), c: hot ? 'on' : 'sel' }]], { ch: ['total (closed terms)', 'last (open term)'] }),
    ];
    const vars = () => [['total', P(total)], ['last', P(last)], ['op', SIGN[op]], ['num', num]];
    s(2, 'total adds the closed terms. last is the term that is still open. op is the operator in front of the number num. At the start it is a plus.', show(-1), vars());
    for (let i = 0; i < str.length; i++) {
      const ch = str[i], end = i === str.length - 1, sym = end ? 'The extra +' : `"${SIGN[ch]}"`;
      if (ch === ' ') continue;
      if (ch >= '0' && ch <= '9') {
        const was = num; num = num * 10 + Number(ch); digits++;
        s(6, `Digit ${ch}: num = ${was} × 10 + ${ch} = ${num}.${digits > 1 ? ' The digits so far make one number.' : ` The operator in front of it is ${SIGN[op]}.`}`, show(i), vars());
        continue;
      }
      const t0 = total, l0 = last;
      if (op === '*') {
        last *= num;
        const no = [...new Set([(t0 + l0) * num, t0 * num].filter(v => v !== t0).map(v => `total becomes ${P(v)}`).concat(`last becomes ${P(num)}`))].slice(0, 2);
        s(8, `${sym} completes the number ${num}. In front of it stands ×, so change the open term now: ${P(l0)} × ${num} = ${P(last)}. total stays ${P(total)}.`, show(i, 'last'), vars(), !bound++ ? { ask: { q: `total is ${P(t0)}, last is ${P(l0)}, and now "× ${num}" is complete. What changes?`, right: `last becomes ${P(last)}`, wrong: no.filter(x => x !== `last becomes ${P(last)}`).length === 2 ? no : ['total is multiplied', 'nothing yet'] } } : {});
      } else if (op === '/') {
        const q = l0 / num; last = Math.trunc(q);
        const frac = !Number.isInteger(q), down = Math.floor(q), up = Math.ceil(q);
        s(9, `${sym} completes the number ${num}. In front of it stands ÷, so change the open term now: ${P(l0)} ÷ ${num} = ${frac ? `${P(+q.toFixed(2))}. Drop the part after the point: ${P(last)}.` : `${P(last)}.`}`, show(i, 'last'), vars(), frac && !cut++ ? { ask: { q: `The open term is ${P(l0)} and is divided by ${num}. Which value is stored in last?`, right: P(last), wrong: [P(last === down ? up : down), P(+q.toFixed(2))] } } : {});
      } else {
        total += last; last = op === '+' ? num : -num;
        const ask = opened++ === 1 ? { ask: { q: `${sym} completes the number ${num}, and "${SIGN[op]}" stands in front of it. The open term is ${P(l0)}. What is closed now?`, right: `The term ${P(l0)}: it goes into total`, wrong: [`The number ${num}: it goes into total`, 'Nothing: all terms wait until the end'] } } : {};
        s(12, `${sym} completes the number ${num}. In front of it stands ${SIGN[op]}, so the old term is closed: total = ${P(t0)} + ${PB(l0)} = ${P(total)}. The new open term is ${P(last)}.`, show(i, 'both'), vars(), ask);
      }
      op = ch; num = 0; digits = 0;
      if (!end) s(15, `Remember ${SIGN[ch]} in op. It is carried out when the next number is complete. num goes back to 0.`, show(i), vars());
    }
    const ans = total + last;
    s(18, `The text is over. Close the last term too: total + last = ${P(total)} + ${PB(last)} = ${P(ans)}. The answer is ${P(ans)}.`, show(str.length), [['answer', P(ans)]], { end: true });
    F.res = ans; return F;
  },
});

DSA.problem({
  num: 232,
  full: {
    text: [
      'Write a class MyQueue. It works like a line of people: a new value joins at the back, and the value that has waited longest leaves from the front.',
      'Inside the class you may store the values only in stacks. With a stack, only these actions are allowed:',
      ['put a value on the top', 'read the top value or take it off', 'ask how many values it holds, or whether it is empty'],
      'In JavaScript, use an array as a stack: push, pop, the last element and the length. Do not read or remove values at the start or in the middle.',
      'The same value may be in the queue more than once. pop and peek are called only when the queue is not empty. A single call may be slow, but on average each call must take O(1) time.',
    ],
    methods: [['MyQueue()', 'makes an empty queue'], ['push(x)', 'puts x at the back of the queue; returns nothing'], ['pop()', 'takes the value at the front out of the queue and returns it'], ['peek()', 'returns the value at the front and leaves it there'], ['empty()', 'returns true if the queue holds no value, else false']],
    limits: ['1 ≤ x ≤ 9', 'At most 100 calls are made.', 'pop and peek are never called on an empty queue.'],
    fits: d => { let n = 0; return d.init.length === 0 && d.ops.length <= 100 && d.ops.every(([m, x]) => { if (m === 'push') { n++; return whole(x, 1, 9); } if (m === 'empty') return true; if (n < 1) return false; if (m === 'pop') n--; return m === 'pop' || m === 'peek'; }); },
    notes: [
      'The values came in the order 4, 7, 2, so they leave in the order 4, 7, 2. peek shows the 4 but does not take it out. After three pops, nothing is left.',
      'The 5 comes and leaves, so the queue is empty. Then the 3 comes: the queue is not empty any more, and 3 is at the front.',
      'Two equal values are two separate entries. Both 6s leave before the 1, because they came first.',
    ],
  },
  ask: 'Build a queue, where the oldest value leaves first, and use only stacks inside. It needs push, pop, peek and empty. On average, each call must take O(1) time.',
  signals: ['You need the oldest value first, but your only tool gives back the newest first.', 'One slow call is allowed when many fast calls pay for it.'],
  hints: ['A stack gives back its values in the opposite order. What happens to the order when you do this twice?', 'Use one stack for new values and one for values that leave. Do the values have to go back after a move?', 'Move all values from the first stack to the second only when the second is empty. Then the oldest value is on its top.'],
  idea: 'Moving all values from one stack to another turns their order around, so the oldest value is on the top. The second stack always holds the older values. New values wait in the first one. They may move only when the second stack is empty, because then no older value is under them.',
  steps: ['Keep two stacks: inStack for new values, outStack for values that leave.', 'push: put the value on inStack.', 'Before pop or peek: if outStack is empty, move all values from inStack to outStack, one by one.', 'pop and peek: use the top of outStack.', 'empty: true when both stacks are empty.'],
  key: 'Two stacks turn the order around twice. Move values only when the out stack is empty.',
  recap: ['New value: put it on the in stack.', 'Out stack is empty: move everything over, so the oldest value is on top.', 'Out stack is not empty: move nothing, because its values are older.', 'Pop or peek: use the top of the out stack.'],
  cx: 'O(1) time on average: each value is moved over at most once, so all moves together cost no more than the pushes. A single pop can take O(n). O(n) space: each value stands in exactly one stack.',
  traps: ['Moving values while the out stack still holds some. The new values land on top of older ones and leave too early.', 'Moving everything back after each pop. It is correct, but every pop then costs O(n).', 'Checking only one stack in empty. The values may all be in the other one.', 'Moving only one value. Its order is not turned around: the newest value comes over, not the oldest.'],
  follow: 'They may ask why the average is O(1). A value is pushed twice and popped twice in its whole life, so n values cost at most 4n steps. The opposite task, a stack from queues, is 225: one operation stays O(n) there.',
  fn: 'MyQueue',
  code: [
    'class MyQueue {',
    '  constructor() {',
    '    this.inStack = [];                      // new values come here',
    '    this.outStack = [];                     // the oldest value is on its top',
    '  }',
    '  push(x) {',
    '    this.inStack.push(x);',
    '  }',
    '  pop() {',
    '    this.fill();',
    '    return this.outStack.pop();',
    '  }',
    '  peek() {',
    '    this.fill();',
    '    return this.outStack[this.outStack.length - 1];',
    '  }',
    '  empty() {',
    '    return this.inStack.length === 0 && this.outStack.length === 0;',
    '  }',
    '  fill() {',
    '    if (this.outStack.length > 0) return;   // its values are older: they leave first',
    '    while (this.inStack.length > 0) this.outStack.push(this.inStack.pop());',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['push', 4], ['push', 7], ['peek'], ['push', 2], ['pop'], ['pop'], ['pop'], ['empty']] },
    { init: [], ops: [['push', 5], ['pop'], ['empty'], ['push', 3], ['empty'], ['peek']] },
    { init: [], ops: [['push', 6], ['push', 6], ['pop'], ['push', 1], ['pop'], ['pop']] },
  ],
  gen: () => {
    const ops = []; let size = 0;
    for (let k = 3 + rnd(8); k > 0; k--) {
      const x = Math.random();
      if (x < 0.48) { ops.push(['push', 1 + rnd(9)]); size++; } else if (!size || x < 0.56) ops.push(['empty']); else if (x < 0.85) { ops.push(['pop']); size--; } else ops.push(['peek']);
    }
    return { init: [], ops };
  },
  tests: [
    [{ init: [], ops: [['push', 4], ['push', 7], ['pop'], ['empty'], ['pop'], ['empty']] }, [null, null, 4, false, 7, true]],
    [{ init: [], ops: [['push', 4], ['push', 7], ['peek'], ['push', 2], ['pop'], ['pop'], ['pop'], ['empty']] }, [null, null, 4, null, 4, 7, 2, true]],
    [{ init: [], ops: [['empty']] }, [true]],
    [{ init: [], ops: [['push', 1], ['empty'], ['pop'], ['empty']] }, [null, false, 1, true]],
    [{ init: [], ops: [['push', 1], ['push', 2], ['push', 3], ['pop'], ['push', 4], ['pop'], ['pop'], ['pop']] }, [null, null, null, 1, null, 2, 3, 4]],
    [{ init: [], ops: [] }, []],
  ],
  // Independent: a plain array used as a real queue, with shift at the front.
  brute: d => { const q = []; return d.ops.map(([m, x]) => { if (m === 'push') { q.push(x); return null; } return m === 'pop' ? q.shift() : m === 'peek' ? q[0] : q.length < 1; }); },
  run(d) {
    const F = [], s = rec(F), a = [], b = [], res = [], log = []; let line = 4, asked = 0, waits = 0;
    // The two stacks stand next to each other, with the top at the upper end.
    const show = (ca = '', cb = '') => {
      const h = Math.max(1, a.length, b.length), cell = (st, i, c) => (i < st.length ? { v: st[i], c: i === st.length - 1 ? c : '' } : { v: !i ? 'empty' : '', c: 'none out' });
      return [G('the two stacks (the top is the upper end)', Array.from({ length: h }, (_, k) => [cell(a, h - 1 - k, ca), cell(b, h - 1 - k, cb)]), { ch: ['inStack', 'outStack'] }), L('returned', log)];
    };
    const vars = extra => [['in inStack', a.length], ['in outStack', b.length]].concat(extra || []);
    s(4, 'Both stacks start empty. New values go to inStack. Values leave from outStack.', show(), vars());
    const fill = name => {
      if (b.length) {
        const ask = a.length && !waits++ ? { ask: { q: `${name} is called. outStack still holds ${b.length === 1 ? 'a value' : 'values'}, and inStack holds newer ones. What is moved first?`, right: 'Nothing', wrong: ['All values of inStack', 'All values of outStack'] } } : {};
        s(21, `${name}: outStack is not empty. ${a.length ? `The ${a.length === 1 ? 'value' : 'values'} in inStack came later and must wait, so nothing is moved.` : 'Nothing is moved.'} The ${b[b.length - 1]} on top of outStack is the oldest value.`, show('', 'sel'), vars(), ask);
        return;
      }
      const front = a[0], top = a[a.length - 1], n = a.length;
      for (let k = 1; a.length; k++) {
        const ask = k === 1 && n > 1 && front !== top && !asked++ ? { ask: { q: `outStack is empty, so all ${n} values are moved over, one by one. Which value is on the top of outStack after that?`, right: `${front}, which came first`, wrong: [`${top}, which came last`, 'The largest value'] } } : {};
        const x = a.pop(); b.push(x);
        s(22, `${k === 1 ? `${name}: outStack is empty, so move everything. ` : ''}${x} comes off inStack and goes on the top of outStack. ${a.length ? `${a.length} more to move.` : `All values are over. The oldest one, ${x}, is on the top.`}`, show('sel', 'on'), vars([['moved', x]]), ask);
      }
    };
    d.ops.forEach(([m, x]) => {
      if (m === 'push') { a.push(x); res.push(null); line = 7; s(7, `push(${x}): put ${x} on the top of inStack. ${b.length ? 'outStack is not touched.' : a.length > 1 ? `The ${a[0]} at the bottom is the oldest.` : 'It is the only value in it.'}`, show('on'), vars([['x', x]])); }
      else if (m === 'pop') { fill('pop()'); const v = b.pop(); res.push(v); log.push(`pop → ${v}`); line = 11; s(11, `pop() takes ${v} off outStack and returns it. ${a.length + b.length ? `${a.length + b.length} left in the queue.` : 'The queue is empty now.'}`, show(), vars([['returned', v]])); }
      else if (m === 'peek') { fill('peek()'); const v = b[b.length - 1]; res.push(v); log.push(`peek → ${v}`); line = 15; s(15, `peek() returns ${v}, the top of outStack. The value stays there.`, show('', 'hit'), vars([['returned', v]])); }
      else { const v = !a.length && !b.length; res.push(v); log.push(`empty → ${v}`); line = 18; s(18, `empty(): inStack holds ${a.length} and outStack holds ${b.length}. ${v ? 'Both are empty, so return true.' : 'At least one of them has a value, so return false.'}`, show(), vars([['returned', String(v)]])); }
    });
    s(line, log.length ? `All calls are done. Returned: ${log.join(', ')}. Each value was moved over at most once.` : 'All calls are done. Nothing was returned.', show(), vars(), { end: true });
    F.res = res; return F;
  },
});
})();
