// Dynamic programming, part 4: paths in a grid, and a state machine for two stock trades.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/dp-4.js
(() => {
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : ['It cannot be known yet']; };
// Shows a number with a real minus sign, and −∞ for "not possible yet".
const fmt = v => (v === -Infinity ? '−∞' : v === Infinity ? '∞' : v < 0 ? '−' + (-v) : String(v));
const rnd = n => Math.floor(Math.random() * n);

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 64, anim: 'minpath',
  full: {
    text: [
      'You get a grid with a number, 0 or larger, in every cell. Start in the top left cell and walk to the bottom right cell. With each move you go one cell to the right or one cell down.',
      'The sum of a path is the sum of the numbers in all its cells. The first and the last cell count too.',
      'Return the smallest sum that a path can have. The path itself is not asked for.',
    ],
    input: [['grid', 'number[][]', 'the numbers, one inner array per row']],
    output: ['number', 'the smallest sum of a path'],
    limits: ['1 ≤ number of rows, number of columns ≤ 200', '0 ≤ grid[i][j] ≤ 200'],
    fits: d => d.g.length >= 1 && d.g.length <= 200 && d.g[0].length >= 1 && d.g[0].length <= 200 && d.g.every(r => r.length === d.g[0].length && r.every(v => Number.isInteger(v) && v >= 0 && v <= 200)),
    notes: [
      'Go along the top row and then down the right column: 1 + 3 + 1 + 1 + 1 = 7.',
      'Go down the left column and then along the bottom row: 1 + 2 + 2 + 1 + 1 = 7. The other paths all pass a cell with 9.',
      'With a single row there is one path, and it visits every cell: 1 + 2 + 3 = 6.',
    ],
  },
  ask: 'Each cell of a grid has a cost that is zero or more. Walk from the top-left cell to the bottom-right cell, moving only right or down. Return the smallest possible sum of the costs on the way.',
  signals: ['A grid where you may only move right or down.', 'They ask for the best total over all paths, and there are far too many paths to list.'],
  hints: ['Stand on any cell. From which cells could your last move have come?', 'Only from the cell above or the cell on the left. So the cheapest way to this cell uses the cheaper of those two.', 'Fill a table row by row. Each cell is its own cost plus the smaller of the table values above and on the left.'],
  idea: 'Every path into a cell passes through the cell above or the cell on the left as its last step. Both ways then pay the same cost for this cell, so the cheaper of the two stays the cheaper one. Filling row by row makes both sums ready in time.',
  steps: ['Make a table dp of the same size as the grid.', 'The start cell costs its own value.', 'For every other cell, take the smaller of the value above and the value on the left. A missing neighbour counts as infinity.', 'Add the cell’s own cost and store the sum.', 'Return the bottom-right value.'],
  key: 'You enter a cell from above or from the left. Take the cheaper one.',
  recap: ['Start cell: its own cost.', 'Every other cell: its cost plus the smaller of above and left. Outside the grid does not count.', 'Return the bottom right cell: that is the answer.'],
  cx: 'O(rows × columns) time: each cell compares two values once. O(rows × columns) space: the table keeps one sum for each cell.',
  traps: ['Being greedy: always stepping to the cheaper next cell can miss a cheap region further away.', 'Treating a missing neighbour as 0 in the first row or first column. It must be infinity, or the edge cells get the wrong value.', 'Forgetting to add the cost of the start cell.'],
  follow: 'One row of sums is enough, because each cell looks only one row up: O(columns) space. For O(1) extra space, write the sums into the grid itself. They may also ask for the path. Keep the whole table and walk back from the end, each time to the cheaper of above and left.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 63,
  full: {
    text: [
      'A robot stands in the top left cell of a grid and wants to reach the bottom right cell. With each move it goes one cell to the right or one cell down.',
      'A cell with 0 is free. A cell with 1 holds a rock, and the robot can never stand on it.',
      'Count the different paths that use only free cells. Return 0 if there is none. The first or the last cell can hold a rock too, and then the answer is 0. If the grid is one free cell, the answer is 1.',
    ],
    input: [['grid', 'number[][]', 'the cells, one inner array per row; 0 is free and 1 is a rock']],
    output: ['number', 'the number of different paths to the bottom right cell'],
    limits: ['1 ≤ number of rows, number of columns ≤ 100', 'Every cell is 0 or 1.', 'The answer is at most 2 000 000 000.'],
    fits: d => { const g = d.grid, n = g[0].length; if (g.length < 1 || g.length > 100 || n < 1 || n > 100 || !g.every(r => r.length === n && r.every(v => v === 0 || v === 1))) return false; const w = [1].concat(new Array(n - 1).fill(0)); g.forEach(r => r.forEach((v, j) => { w[j] = v ? 0 : w[j] + (j ? w[j - 1] : 0); })); return w[n - 1] <= 2e9; },
    notes: [
      'The rock is in the middle. One path goes around it over the top right corner, the other over the bottom left corner.',
      'Write R for right and D for down. The six paths are DRDRR, DRRDR, DRRRD, RDDRR, RDRDR and RDRRD. The rocks block all paths that begin with RR or DD.',
      'The cell on the right holds a rock, so the only path goes down and then right.',
    ],
  },
  ask: 'A robot walks from the top-left cell of a grid to the bottom-right cell. It moves only right or down. Cells marked 1 hold a rock and cannot be entered. Count the different paths.',
  signals: ['Count paths in a grid with moves only right and down.', 'Some cells are blocked, so a closed formula does not work any more.'],
  hints: ['How many paths end at a cell, if you know the number for the cell above and the cell on the left?', 'The two numbers add up, because every path arrives from exactly one of those two cells. What is the number for a rock?', 'Fill a table row by row. A rock gets 0. The start gets 1. Every other cell gets the value above plus the value on the left.'],
  idea: 'Each path into a cell makes its last step from above or from the left, never both. So the two counts add without counting a path twice. A rock holds 0, and that 0 flows into its neighbours and removes the blocked paths.',
  steps: ['Make a table dp of zeros with the size of the grid.', 'Visit the cells row by row, left to right.', 'A rock keeps 0.', 'The start cell gets 1, if it is not a rock.', 'Any other free cell gets the value above plus the value on the left. Outside the grid counts as 0.', 'Return the bottom-right value.'],
  key: 'Add the ways from above and from the left. A rock has 0 ways.',
  recap: ['Start cell: 1 way, if there is no rock.', 'Cell with a rock: 0 ways.', 'Every other cell: ways of the cell above plus ways of the cell on the left.', 'Return the bottom right cell: that is the answer.'],
  cx: 'O(rows × columns) time: one addition for each cell. O(rows × columns) space: the table keeps one count for each cell.',
  traps: ['Filling the whole first row and first column with 1. After a rock on an edge, every later edge cell must be 0.', 'Giving the start cell its 1 before checking for a rock. The answer must be 0 when the start holds a rock, but the code then counts paths from it.', 'Using one row and only skipping a rock. dp[j] then still holds the count from the row above. It must be set to 0.'],
  follow: 'For O(columns) space, keep one row: dp[j] already holds the value from above, so add dp[j − 1] to it and set it to 0 on a rock.',
  fn: 'uniquePathsWithObstacles',
  code: [
    'function uniquePathsWithObstacles(grid) {',
    '  const rows = grid.length, cols = grid[0].length;',
    '  const dp = grid.map(row => row.map(() => 0));   // dp[i][j] = paths that end at (i, j)',
    '  for (let i = 0; i < rows; i++) {',
    '    for (let j = 0; j < cols; j++) {',
    '      if (grid[i][j] === 1) continue;              // a rock: 0 paths end here',
    '      if (i === 0 && j === 0) { dp[i][j] = 1; continue; }',
    '      const up = i > 0 ? dp[i - 1][j] : 0;',
    '      const left = j > 0 ? dp[i][j - 1] : 0;',
    '      dp[i][j] = up + left;                        // the last step came from one of the two',
    '    }',
    '  }',
    '  return dp[rows - 1][cols - 1];',
    '}',
  ],
  call: (f, d) => f(d.grid),
  presets: [{ grid: [[0, 0, 0], [0, 1, 0], [0, 0, 0]] }, { grid: [[0, 0, 1, 0], [0, 0, 0, 0], [1, 0, 0, 0]] }, { grid: [[0, 1], [0, 0]] }],
  gen: () => { const r = 1 + rnd(4), c = 1 + rnd(5); return { grid: Array.from({ length: r }, () => Array.from({ length: c }, () => (Math.random() < 0.2 ? 1 : 0))) }; },
  tests: [[{ grid: [[0]] }, 1], [{ grid: [[1]] }, 0], [{ grid: [[0, 0, 0], [0, 1, 0], [0, 0, 0]] }, 2], [{ grid: [[0, 1], [0, 0]] }, 1], [{ grid: [[0, 0], [0, 1]] }, 0], [{ grid: [[0, 1, 0, 0]] }, 0], [{ grid: [[0, 0, 0], [0, 0, 0]] }, 3], [{ grid: [[1, 0]] }, 0], [{ grid: [[0], [1], [0]] }, 0]],
  // Slow and independent: really walk every path and count the ones that arrive.
  brute: d => { const g = d.grid, go = (i, j) => (i >= g.length || j >= g[0].length || g[i][j] === 1 ? 0 : i === g.length - 1 && j === g[0].length - 1 ? 1 : go(i + 1, j) + go(i, j + 1)); return go(0, 0); },
  run(d) {
    const g = d.grid, rows = g.length, cols = g[0].length, dp = g.map(r => r.map(() => 0)), seen = g.map(r => r.map(() => false)), F = [], s = rec(F); let asked = 0;
    const show = (ci, cj, src) => [
      G('grid (■ is a rock)', g.map((row, i) => row.map((v, j) => ({ v: v === 1 ? '■' : '·', c: i === ci && j === cj ? 'on' : v === 1 ? 'bad' : '' })))),
      G('dp[i][j] = number of paths that end at (i, j)', dp.map((row, i) => row.map((v, j) => ({ v: seen[i][j] ? v : '', c: i === ci && j === cj ? 'on' : src && src.some(([a, b]) => a === i && b === j) ? 'sel' : g[i][j] === 1 && seen[i][j] ? 'out' : '' })))),
    ];
    s(3, 'The table starts with 0 everywhere. Cells are filled row by row, so the cell above and the cell on the left are always ready.', show(-1, -1), [['rows', rows], ['cols', cols]]);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      seen[i][j] = true;
      if (g[i][j] === 1) { s(6, `Cell (${i}, ${j}) is a rock. No path can end here, so dp[${i}][${j}] stays 0.`, show(i, j), [['i', i], ['j', j]]); continue; }
      if (i === 0 && j === 0) { dp[i][j] = 1; s(7, 'The start cell is free. There is exactly one way to be here: do not move. dp[0][0] = 1.', show(i, j), [['i', i], ['j', j]]); continue; }
      const up = i > 0 ? dp[i - 1][j] : 0, left = j > 0 ? dp[i][j - 1] : 0;
      dp[i][j] = up + left;
      const ask = i > 0 && j > 0 && asked < 3 ? { ask: { q: `Cell (${i}, ${j}) is free. The cell above holds ${up} and the cell on the left holds ${left}. What is dp[${i}][${j}]?`, right: String(up + left), wrong: others(up + left, [Math.max(up, left), up + left + 1, up * left, 0]) } } : {};
      if (ask.ask) asked++;
      s(10, `dp[${i}][${j}] = above ${up} + left ${left} = ${dp[i][j]}.${i === 0 ? ' There is no row above, so that side counts 0.' : j === 0 ? ' There is no column on the left, so that side counts 0.' : ''}${dp[i][j] === 0 ? ' Rocks cut this cell off.' : ''}`, show(i, j, [[i - 1, j], [i, j - 1]]), [['i', i], ['j', j], ['up', up], ['left', left]], ask);
    }
    const res = dp[rows - 1][cols - 1];
    s(13, res ? `The bottom-right cell holds ${res}. That many paths reach the end.` : 'The bottom-right cell holds 0. Rocks block every path.', show(rows - 1, cols - 1), [['answer', res]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 120,
  full: {
    text: [
      'The numbers of a triangle are given row by row. The first row has 1 number, and each row has one number more than the row above it.',
      'A path starts at the top and takes one number from every row, down to the last row. From index j of a row you may go to index j or to index j + 1 of the next row. Indexes start at 0.',
      'Add up all the numbers on a path. Numbers can be negative. Return the smallest sum that a path can have.',
    ],
    input: [['triangle', 'number[][]', 'the rows from top to bottom; row i holds i + 1 numbers, counting rows from 0']],
    output: ['number', 'the smallest sum of a path from the top to the last row'],
    limits: ['1 ≤ triangle.length ≤ 200', 'Row i has exactly i + 1 numbers, for i from 0.', '−10 000 ≤ triangle[i][j] ≤ 10 000'],
    fits: d => d.triangle.length >= 1 && d.triangle.length <= 200 && d.triangle.every((r, i) => r.length === i + 1 && r.every(v => Number.isInteger(v) && Math.abs(v) <= 10000)),
    notes: [
      'The best path takes 2, 3, 5 and 1, which gives 11. Every other path gives 12 or more.',
      'The best path takes 1, 9 and 1, which gives 11. Going over the 2 leads to a 9 in the last row, for a sum of 12.',
      'The best path takes −1, 3 and −3, which gives −1. The best path over the 2 ends at −1 and gives 0.',
    ],
  },
  ask: 'A triangle of numbers has 1 value in its first row, 2 in the second, and so on. Start at the top. From index j, step to index j or j + 1 of the next row. Return the smallest path sum.',
  signals: ['Rows that grow by one, and each step goes to one of two cells below.', 'They ask for the best total from top to bottom, often with only one row of extra space.'],
  hints: ['Going from the top, many end cells are possible. What if you start from the bottom row and move up?', 'For a cell, the best path below it starts at one of its two children. If both child answers are known, the cell’s answer is easy.', 'Copy the last row into dp. For each higher row, set dp[j] to the cell value plus the smaller of dp[j] and dp[j + 1].'],
  idea: 'Let dp[j] be the smallest sum from a cell down to the bottom. A path from a cell must continue through one of its two children, so it takes the cheaper child. Going bottom-up, all paths end in one cell: the top.',
  steps: ['Copy the last row into dp. From a bottom cell, the path is the cell alone.', 'Go through the rows above it, from the second last up to the first.', 'In row i, for j from 0 to i: dp[j] = triangle[i][j] + min of dp[j] and dp[j + 1].', 'Return dp[0].'],
  key: 'Start at the bottom. Each cell adds the smaller of its two children.',
  recap: ['Copy the last row: these are the first sums.', 'Go up row by row: each cell is its own value plus the smaller child below.', 'One number is left at the top: that is the answer.'],
  cx: 'O(n²) time: a triangle with n rows has about n² / 2 cells, and each is used once. O(n) extra space for one row.',
  traps: ['Being greedy from the top: taking the smaller child each time can miss a small number deeper down.', 'Going top-down with one row and looping j left to right. That overwrites a value the next cell still needs. In that direction, go from right to left.', 'Stopping a path because its sum is already larger than the best one found. A negative number further down can still make it the smallest.'],
  follow: 'Why is going left to right safe here? dp[j] is written after reading dp[j] and dp[j + 1], and later cells only read larger indexes. For the path itself, remember which child each cell chose.',
  fn: 'minimumTotal',
  code: [
    'function minimumTotal(triangle) {',
    '  const n = triangle.length;',
    '  const dp = triangle[n - 1].slice();       // a bottom cell: the path is the cell itself',
    '  for (let i = n - 2; i >= 0; i--) {',
    '    for (let j = 0; j <= i; j++) {',
    '      dp[j] = triangle[i][j] + Math.min(dp[j], dp[j + 1]);   // cheaper of the two children',
    '    }',
    '  }',
    '  return dp[0];',
    '}',
  ],
  call: (f, d) => f(d.triangle),
  presets: [{ triangle: [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]] }, { triangle: [[1], [2, 9], [9, 9, 1]] }, { triangle: [[-1], [2, 3], [1, -1, -3]] }],
  gen: () => { const n = 1 + rnd(5); return { triangle: Array.from({ length: n }, (_, i) => R(i + 1, -3, 9)) }; },
  tests: [[{ triangle: [[-10]] }, -10], [{ triangle: [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]] }, 11], [{ triangle: [[-1], [2, 3], [1, -1, -3]] }, -1], [{ triangle: [[1], [2, 9], [9, 9, 1]] }, 11], [{ triangle: [[1], [2, 3]] }, 3]],
  // Slow and independent: walk every path from the top and keep the smallest sum.
  brute: d => { const t = d.triangle, go = (i, j) => (i === t.length - 1 ? t[i][j] : t[i][j] + Math.min(go(i + 1, j), go(i + 1, j + 1))); return go(0, 0); },
  run(d) {
    const t = d.triangle, n = t.length, dp = t[n - 1].slice(), pickOf = t.map(r => r.map(() => -1)), F = [], s = rec(F); let asked = 0;
    const show = (ci, cj, path) => [
      G('triangle', t.map((row, i) => Array.from({ length: n }, (_, j) => (j < row.length ? { v: row[j], c: path && path[i] === j ? 'hit' : i === ci && j === cj ? 'on' : i === ci + 1 && (j === cj || j === cj + 1) ? 'sel' : i > ci && ci >= 0 ? 'pre' : '' } : { v: '', c: '' }))), { rh: t.map((_, i) => 'row ' + i) }),
      A('dp[j] = smallest sum from this cell down to the bottom', dp.slice(), { cls: x => (path ? (x === 0 ? 'hit' : 'out') : x === cj ? 'on' : x === cj + 1 ? 'sel' : ci >= 0 && x > ci + 1 ? 'out' : ''), ptrs: cj >= 0 && !path ? [{ n: 'j', i: cj, c: 'p1' }] : [] }),
    ];
    s(3, `Start from the bottom. From a cell in the last row, the path is the cell alone. So dp is a copy of row ${n - 1}: [${dp.map(fmt).join(', ')}].`, show(n - 1, -2), [['n', n]]);
    for (let i = n - 2; i >= 0; i--) for (let j = 0; j <= i; j++) {
      const a = dp[j], b = dp[j + 1], m = Math.min(a, b);
      const ask = asked < 3 && a !== b ? { ask: { q: `Cell ${fmt(t[i][j])} in row ${i} can step down to a path that costs ${fmt(a)} or one that costs ${fmt(b)}. What is its dp value?`, right: fmt(t[i][j] + m), wrong: others(fmt(t[i][j] + m), [fmt(t[i][j] + Math.max(a, b)), fmt(m), fmt(t[i][j] + a + b)]) } } : {};
      if (ask.ask) asked++;
      pickOf[i][j] = a <= b ? j : j + 1; dp[j] = t[i][j] + m;
      s(6, `Row ${i}, j = ${j}: the children cost ${fmt(a)} and ${fmt(b)}. ${a === b ? 'Both cost the same' : 'Take the smaller one'}: dp[${j}] = ${fmt(t[i][j])} + ${m < 0 ? `(${fmt(m)})` : m} = ${fmt(dp[j])}.${j === i && i > 0 ? ' Row ' + i + ' is done. dp[' + (i + 1) + '] is old and not used again.' : ''}`, show(i, j), [['i', i], ['j', j], ['dp[j]', fmt(dp[j])]], ask);
    }
    const path = [0]; for (let i = 0; i < n - 1; i++) path.push(pickOf[i][path[i]]);
    s(9, `dp[0] = ${fmt(dp[0])} is the smallest sum from the top. One such path: ${path.map((j, i) => fmt(t[i][j])).join(' → ')}.`, show(-1, -1, path), [['answer', fmt(dp[0])]], { end: true });
    F.res = dp[0]; return F;
  },
});

DSA.problem({
  num: 221,
  full: {
    text: [
      'You get a grid in which every cell holds the character "0" or "1". Look for squares in the grid in which every cell holds "1". A square has as many rows as columns, and its cells are neighbours without gaps. Its sides follow the rows and columns of the grid.',
      'Find the largest such square and return its area, which is the number of its cells. A single "1" is a square with area 1. If the grid holds no "1", return 0.',
      'The cells hold characters, not numbers.',
    ],
    input: [['matrix', 'string[][]', 'the grid, one inner array per row; every cell is "0" or "1"']],
    output: ['number', 'the area of the largest square that holds only "1", or 0'],
    limits: ['1 ≤ number of rows, number of columns ≤ 300', 'Every cell is "0" or "1".'],
    fits: d => d.matrix.length >= 1 && d.matrix.length <= 300 && d.matrix[0].length >= 1 && d.matrix[0].length <= 300 && d.matrix.every(r => r.length === d.matrix[0].length && r.every(v => v === '0' || v === '1')),
    notes: [
      'Count rows and columns from 1. Rows 2 and 3 both hold "1" in columns 3 and 4. That is a square with side 2 and area 4. No square with side 3 is free of "0".',
      'The whole grid has side 3, but its bottom left cell is "0". The first two rows and columns form a square with side 2, so the area is 4.',
      'The two "1" cells touch only at a corner. The square with side 2 also holds "0", so the best is one cell.',
    ],
  },
  ask: 'A grid holds the characters "0" and "1". Find the largest square that contains only "1" cells, and return its area.',
  signals: ['The largest square of equal cells in a grid.', 'The answer for a cell depends on its three neighbours above, on the left and on the diagonal.'],
  hints: ['Think of a square by its bottom-right corner. What is the largest square that ends at one given cell?', 'A square of side k ending here needs squares of side k − 1 ending above, on the left and on the diagonal.', 'For each "1" cell, store 1 plus the smallest of those three neighbour values. Cells in the first row or column store 1. Track the largest side.'],
  idea: 'dp[i][j] is the side of the largest all-ones square whose bottom-right corner is (i, j). A square with side k + 1 contains squares with side k that end above, on the left and on the diagonal. If all three exist, they cover everything except this corner, and a 1 here completes the square. So the smallest neighbour decides.',
  steps: ['Make a table dp of zeros with the size of the grid.', 'Visit the cells row by row. A "0" cell keeps 0.', 'A "1" in the first row or first column gets 1.', 'Any other "1" gets 1 + the smallest of the values above, on the left and on the upper-left diagonal.', 'Keep the largest value seen as side. Return side × side.'],
  key: 'A square can grow only as far as the smallest of its three neighbour squares.',
  recap: ['For each cell: store the side of the largest square that ends here, at its bottom right corner.', 'Cell is 0: the side is 0.', 'Cell is 1: 1 plus the smallest of above, left and diagonal.', 'Return the largest side times itself: the question asks for the area.'],
  cx: 'O(rows × columns) time: each cell looks at three neighbours. O(rows × columns) space: the table keeps one side for each cell.',
  traps: ['Returning the side and not the area.', 'Comparing with the number 1 when the cells are the characters "0" and "1".', 'Using only the cells above and on the left. Without the diagonal, an L shape of ones is counted as a square.'],
  follow: 'Two rows of dp are enough, or one row plus one saved diagonal value. A harder relative is 85 Maximal Rectangle, which uses a histogram and a stack per row.',
  fn: 'maximalSquare',
  code: [
    'function maximalSquare(matrix) {',
    '  const rows = matrix.length, cols = matrix[0].length;',
    '  const dp = matrix.map(row => row.map(() => 0));   // side of the square ending at (i, j)',
    '  let side = 0;',
    '  for (let i = 0; i < rows; i++) {',
    '    for (let j = 0; j < cols; j++) {',
    "      if (matrix[i][j] === '0') continue;            // no square can end on a 0",
    '      if (i === 0 || j === 0) dp[i][j] = 1;          // on an edge, only the cell itself',
    '      else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);',
    '      side = Math.max(side, dp[i][j]);',
    '    }',
    '  }',
    '  return side * side;',
    '}',
  ],
  call: (f, d) => f(d.matrix),
  presets: [{ matrix: [['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']] }, { matrix: [['1', '1', '1'], ['1', '1', '1'], ['0', '1', '1']] }, { matrix: [['0', '1'], ['1', '0']] }],
  gen: () => { const r = 1 + rnd(4), c = 1 + rnd(5); return { matrix: Array.from({ length: r }, () => Array.from({ length: c }, () => (Math.random() < 0.72 ? '1' : '0'))) }; },
  tests: [[{ matrix: [['0']] }, 0], [{ matrix: [['1']] }, 1], [{ matrix: [['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']] }, 4], [{ matrix: [['0', '1'], ['1', '0']] }, 1], [{ matrix: [['1', '1', '1'], ['1', '1', '1'], ['1', '1', '1']] }, 9], [{ matrix: [['1', '1'], ['1', '0']] }, 1], [{ matrix: [['1', '1', '1', '1']] }, 1], [{ matrix: [['0', '1'], ['1', '1']] }, 1]],
  // Slow and independent: try every top-left corner and every size, and look at every cell inside.
  brute: d => { const m = d.matrix, rows = m.length, cols = m[0].length; let best = 0; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) for (let k = 1; i + k <= rows && j + k <= cols; k++) { let ok = true; for (let a = i; a < i + k; a++) for (let b = j; b < j + k; b++) if (m[a][b] !== '1') ok = false; if (ok) best = Math.max(best, k * k); } return best; },
  run(d) {
    const m = d.matrix, rows = m.length, cols = m[0].length, dp = m.map(r => r.map(() => 0)), seen = m.map(r => r.map(() => false)), F = [], s = rec(F); let side = 0, bi = -1, bj = -1, asked = 0;
    const inSq = (i, j, ci, cj, k) => k > 0 && i <= ci && i > ci - k && j <= cj && j > cj - k;
    const show = (ci, cj, src, final) => [
      G('matrix', m.map((row, i) => row.map((v, j) => ({ v, c: final ? (inSq(i, j, bi, bj, side) ? 'hit' : '') : i === ci && j === cj ? 'on' : ci >= 0 && inSq(i, j, ci, cj, dp[ci][cj]) ? 'sel' : inSq(i, j, bi, bj, side) ? 'hit' : '' })))),
      G('dp[i][j] = side of the largest square whose bottom-right corner is (i, j)', dp.map((row, i) => row.map((v, j) => ({ v: seen[i][j] ? v : '', c: final ? (i === bi && j === bj ? 'hit' : '') : i === ci && j === cj ? 'on' : src && src.some(([a, b]) => a === i && b === j) ? 'sel' : '' })))),
    ];
    s(4, 'Think of every square by its bottom-right corner. dp will hold the side of the largest square of ones that ends at each cell. side = 0 so far.', show(-1, -1), [['side', side]]);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      seen[i][j] = true;
      if (m[i][j] === '0') { s(7, `Cell (${i}, ${j}) is 0. No square of ones can end here, so dp stays 0.`, show(i, j), [['i', i], ['j', j], ['side', side]]); continue; }
      if (i === 0 || j === 0) { dp[i][j] = 1; s(8, `Cell (${i}, ${j}) is 1 and lies in the ${i === 0 ? 'first row' : 'first column'}. Only the cell itself fits, so dp[${i}][${j}] = 1.`, show(i, j), [['i', i], ['j', j], ['side', side]]); }
      else {
        const up = dp[i - 1][j], left = dp[i][j - 1], diag = dp[i - 1][j - 1], mn = Math.min(up, left, diag);
        const ask = asked < 3 && (mn > 0 || (asked < 1 && (up || left || diag))) ? { ask: { q: `Cell (${i}, ${j}) is 1. The squares ending above, on the left and on the diagonal have sides ${up}, ${left} and ${diag}. What is dp[${i}][${j}]?`, right: String(1 + mn), wrong: others(1 + mn, [1 + Math.max(up, left, diag), mn, up + left + diag, 2 + mn]) } } : {};
        if (ask.ask) asked++;
        dp[i][j] = 1 + mn;
        s(9, `Cell (${i}, ${j}) is 1. Above ${up}, left ${left}, diagonal ${diag}. The smallest is ${mn}, so dp[${i}][${j}] = 1 + ${mn} = ${dp[i][j]}.`, show(i, j, [[i - 1, j], [i, j - 1], [i - 1, j - 1]]), [['i', i], ['j', j], ['side', side]], ask);
      }
      if (dp[i][j] > side) { side = dp[i][j]; bi = i; bj = j; s(10, `${side} is larger than every side before. side = ${side}.`, show(i, j), [['i', i], ['j', j], ['side', side]]); }
    }
    s(13, side ? `The largest side is ${side}, so the area is ${side} × ${side} = ${side * side}.` : 'There is no 1 in the matrix, so the area is 0.', show(-1, -1, null, true), [['side', side], ['answer', side * side]], { end: true });
    F.res = side * side; return F;
  },
});

DSA.problem({
  num: 329,
  full: {
    text: [
      'You get a grid of whole numbers. A path may start in any cell and end in any cell. With each step it goes to the cell directly above, below, left or right. Diagonal steps and steps out of the grid are not allowed.',
      'Every step must lead to a number that is strictly larger than the one before it. A step to an equal number is not allowed.',
      'Return the length of the longest path, counted in cells. A single cell is a path of length 1.',
    ],
    input: [['matrix', 'number[][]', 'the numbers, one inner array per row']],
    output: ['number', 'the number of cells on the longest increasing path'],
    limits: ['1 ≤ number of rows, number of columns ≤ 200', '0 ≤ matrix[i][j] ≤ 2³¹ − 1'],
    fits: d => d.matrix.length >= 1 && d.matrix.length <= 200 && d.matrix[0].length >= 1 && d.matrix[0].length <= 200 && d.matrix.every(r => r.length === d.matrix[0].length && r.every(v => Number.isInteger(v) && v >= 0 && v < 2 ** 31)),
    notes: [
      'The longest path is 1, 2, 5, 6. From the 6 it cannot go on, because the 7 is not next to it.',
      'The numbers grow from left to right, so the path visits all four cells.',
      'All numbers are equal, so no step is allowed. Each path is a single cell.',
    ],
  },
  ask: 'In a grid of numbers, a path moves up, down, left or right. Each step must go to a strictly larger number. Return the number of cells on the longest such path.',
  signals: ['A grid path with a rule that each step must go to a larger value.', 'There is no fixed direction such as right and down, so a plain row-by-row table has no order to follow.'],
  hints: ['Can an increasing path ever come back to a cell it already used? What does that say about cycles?', 'The longest path that starts at one cell never changes. It is 1 plus the best answer among its larger neighbours.', 'Write a DFS that returns the longest path starting at a cell, and store each result in a memo table. Run it from every cell and keep the largest result.'],
  idea: 'Values only go up along a path, so a path can never return to a cell. That means the answer for a cell depends only on larger cells, and no cycle exists. With a memo, each cell is solved once and then reused.',
  steps: ['Make a memo table of zeros. 0 means "not solved yet".', 'dfs for a cell: if the memo has a value, return it.', 'Otherwise start with best = 1, the cell alone.', 'For each of the four neighbours that is inside the grid and strictly larger, best = max of best and 1 + dfs of that neighbour.', 'Store best in the memo and return it.', 'Call dfs from every cell. The largest result is the answer.'],
  key: 'From a cell you can only go up, so solve each cell once and remember it.',
  recap: ['Start at any cell: the path has at least length 1.', 'Look at the larger neighbours: 1 plus the longest path from there.', 'Store the result of the cell: next time just read it.', 'Try every cell as the start: keep the longest.'],
  cx: 'O(rows × columns) time: each cell is solved once and looks at 4 neighbours. O(rows × columns) space: one memo number for each cell, and at most one open call for each cell.',
  traps: ['DFS without a memo. The same cell is solved again and again. When the numbers grow to the right and down, the time is exponential in rows + columns.', 'Marking cells as visited and skipping marked ones, as in a normal grid DFS. A second path that needs such a cell is cut off, and the answer gets too small. The strictly larger rule already stops a path from going back.', 'Allowing equal values. Then two equal neighbours call each other without end.'],
  follow: 'Is the recursion safe? In plain Node, a path of about 5,000 cells overflows the call stack, and a 200 × 200 grid can hold longer ones. Without recursion: sort the cells by value from large to small and fill the table in that order. Or peel the grid like a topological sort, starting from cells that have no larger neighbour.',
  fn: 'longestIncreasingPath',
  code: [
    'function longestIncreasingPath(matrix) {',
    '  const rows = matrix.length, cols = matrix[0].length;',
    '  const memo = matrix.map(row => row.map(() => 0));   // 0 = not solved yet',
    '  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];',
    '  function dfs(i, j) {                    // longest path that starts at (i, j)',
    '    if (memo[i][j]) return memo[i][j];    // solved before: reuse it',
    '    let best = 1;                         // the cell alone',
    '    for (const [di, dj] of dirs) {',
    '      const r = i + di, c = j + dj;',
    '      if (r < 0 || c < 0 || r >= rows || c >= cols) continue;',
    '      if (matrix[r][c] <= matrix[i][j]) continue;       // must go strictly up',
    '      best = Math.max(best, 1 + dfs(r, c));',
    '    }',
    '    memo[i][j] = best;',
    '    return best;',
    '  }',
    '  let ans = 0;',
    '  for (let i = 0; i < rows; i++)',
    '    for (let j = 0; j < cols; j++) ans = Math.max(ans, dfs(i, j));',
    '  return ans;',
    '}',
  ],
  call: (f, d) => f(d.matrix),
  presets: [{ matrix: [[7, 1, 2], [4, 6, 5]] }, { matrix: [[1, 2, 3, 4]] }, { matrix: [[7, 7], [7, 7]] }],
  gen: () => { const r = 1 + rnd(3), c = 1 + rnd(4); return { matrix: Array.from({ length: r }, () => R(c, 0, 9)) }; },
  tests: [[{ matrix: [[1]] }, 1], [{ matrix: [[9, 9, 4], [6, 6, 8], [2, 1, 1]] }, 4], [{ matrix: [[3, 4, 5], [3, 2, 6], [2, 2, 1]] }, 4], [{ matrix: [[7, 7], [7, 7]] }, 1], [{ matrix: [[1, 2], [4, 3]] }, 4], [{ matrix: [[1, 2, 3, 4]] }, 4]],
  // Slow and independent, with no recursion: repeat "a cell is 1 more than its best larger neighbour" until nothing changes.
  brute: d => { const m = d.matrix, rows = m.length, cols = m[0].length, len = m.map(r => r.map(() => 1)); let changed = true; while (changed) { changed = false; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) if (a >= 0 && b >= 0 && a < rows && b < cols && m[a][b] > m[i][j] && len[a][b] + 1 > len[i][j]) { len[i][j] = len[a][b] + 1; changed = true; } } return Math.max(...len.map(r => Math.max(...r))); },
  run(d) {
    const m = d.matrix, rows = m.length, cols = m[0].length, memo = m.map(r => r.map(() => 0)), dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]], F = [], s = rec(F), stack = []; let ans = 0, asked = 0;
    const name = (i, j) => `${m[i][j]} at (${i}, ${j})`, onStack = (i, j) => stack.some(([a, b]) => a === i && b === j);
    const show = (ci, cj, oi, oj) => [
      G('matrix', m.map((row, i) => row.map((v, j) => ({ v, c: i === ci && j === cj ? 'on' : i === oi && j === oj ? 'r2' : onStack(i, j) ? 'sel' : '' })))),
      G('memo[i][j] = longest path that starts at (i, j)', memo.map((row, i) => row.map((v, j) => ({ v: v || '', c: i === ci && j === cj ? 'on' : i === oi && j === oj ? 'r2' : v ? 'hit' : '' })))),
      L('dfs calls that are still open', stack.map(([a, b]) => name(a, b)), 'stack'),
    ];
    const vars = (i, j, best) => [['i', i], ['j', j], ['best', best], ['ans', ans]];
    const dfs = (i, j) => {
      if (memo[i][j]) { s(6, `dfs(${i}, ${j}): memo[${i}][${j}] is already ${memo[i][j]}. Return it with no new work.`, show(i, j), [['i', i], ['j', j], ['ans', ans]]); return memo[i][j]; }
      let best = 1; stack.push([i, j]);
      const up = dirs.map(([di, dj]) => [i + di, j + dj]).filter(([r, c]) => r >= 0 && c >= 0 && r < rows && c < cols && m[r][c] > m[i][j]);
      const ask = asked < 3 ? { ask: { q: `dfs starts at ${name(i, j)}. A step must go to a strictly larger neighbour. How many neighbours qualify?`, right: String(up.length), wrong: others(up.length, [up.length + 1, up.length - 1, 4, 0].filter(x => x >= 0 && x <= 4)) } } : {};
      if (ask.ask) asked++;
      s(7, `dfs(${i}, ${j}) starts at value ${m[i][j]}. Alone it is a path of 1 cell, so best = 1. ${up.length ? 'Larger neighbours to try: ' + up.map(([r, c]) => name(r, c)).join(', ') + '.' : 'No neighbour is larger, so the path cannot leave this cell.'}`, show(i, j), vars(i, j, best), ask);
      for (const [di, dj] of dirs) {
        const r = i + di, c = j + dj;
        if (r < 0 || c < 0 || r >= rows || c >= cols) continue;
        if (m[r][c] <= m[i][j]) continue;
        const got = dfs(r, c), old = best; best = Math.max(best, 1 + got);
        s(12, `Back in dfs(${i}, ${j}), value ${m[i][j]}. A path through ${name(r, c)} has 1 + ${got} = ${1 + got} cells. ${1 + got > old ? 'That beats ' + old + ', so best = ' + best + '.' : 'best stays ' + best + '.'}`, show(i, j, r, c), vars(i, j, best));
      }
      memo[i][j] = best; stack.pop();
      s(14, `Store memo[${i}][${j}] = ${best}. The longest path that starts at ${name(i, j)} never needs to be computed again.`, show(i, j), vars(i, j, best));
      return best;
    };
    s(17, 'memo is all 0, which means "not solved yet". Call dfs from every cell and keep the largest result in ans.', show(-1, -1), [['ans', ans]]);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const got = dfs(i, j), old = ans; ans = Math.max(ans, got);
      s(19, `The longest path from ${name(i, j)} has ${got} cell${got === 1 ? '' : 's'}. ${got > old ? 'ans grows to ' + ans + '.' : 'ans stays ' + ans + '.'}`, show(i, j), [['i', i], ['j', j], ['ans', ans]]);
    }
    s(20, `Every cell was solved once. The longest increasing path has ${ans} cell${ans === 1 ? '' : 's'}.`, show(-1, -1), [['answer', ans]], { end: true });
    F.res = ans; return F;
  },
});

DSA.problem({
  num: 123,
  full: {
    text: [
      'You know the price of a share for each day. You may make at most two trades. A trade means buying one share on some day and selling it on a later day. The profit of a trade is the selling price minus the buying price.',
      'You may not hold two shares at once: a share must be sold before the next one is bought. If no trade makes money, do nothing and return 0. Making only one trade is allowed too.',
      'You may sell a share and buy again on the same day. Return the largest total profit.',
    ],
    input: [['prices', 'number[]', 'the price of one share on each day, in order of the days']],
    output: ['number', 'the largest total profit with at most two trades'],
    limits: ['1 ≤ prices.length ≤ 100 000', '0 ≤ prices[i] ≤ 100 000'],
    fits: d => d.prices.length >= 1 && d.prices.length <= 1e5 && d.prices.every(v => Number.isInteger(v) && v >= 0 && v <= 1e5),
    notes: [
      'Buy at 2 and sell at 5, then buy at 0 and sell at 6. The profit is 3 + 6 = 9.',
      'Buy at 1 and sell at 5 for a profit of 4. The price only rises, so a second trade adds nothing.',
      'The price falls every day, so every trade would lose money. Do nothing.',
    ],
  },
  ask: 'You get the price of a stock for each day. You may buy and sell at most twice, and you must sell before you buy again. Return the largest total profit, or 0 if no trade helps.',
  signals: ['A stock problem with a small fixed limit on the number of trades.', 'On each day you are in one of a few states, and each state only depends on the day before.'],
  hints: ['List the situations you can be in after some day: holding the first stock, first sale done, and so on. How many are there?', 'There are four. Keep the best money you can have in each one. Buying costs the price, and selling adds it.', 'For each price update four numbers in order: buy1 from nothing, sell1 from buy1, buy2 from sell1, sell2 from buy2. Each keeps the larger of its old value and the new move.'],
  idea: 'Each of the four numbers is the most money you can have in that state so far. A state is reached by staying in it or by one move from the state before it. Taking the larger of the two for every day covers all valid plans. sell1 may read the buy1 of the same day. That only allows a buy and a sell on one day, which adds 0.',
  steps: ['Set buy1 and buy2 to minus infinity: you cannot hold a stock before any day. Set sell1 and sell2 to 0.', 'For each price p: buy1 = max of buy1 and −p.', 'sell1 = max of sell1 and buy1 + p.', 'buy2 = max of buy2 and sell1 − p.', 'sell2 = max of sell2 and buy2 + p.', 'Return sell2.'],
  key: 'Follow your money through four steps: buy, sell, buy again, sell again.',
  recap: ['Keep four numbers: the most money after each step.', 'Buy: the money from the step before, minus the price.', 'Sell: the money from the step before, plus the price.', 'For each day: keep the old number or take the new one if it is larger. Return the last one.'],
  cx: 'O(n) time: four updates for each price. O(1) space: four numbers, whatever the number of days.',
  traps: ['Taking the two best separate one-trade profits. They may overlap in time.', 'Starting buy1 and buy2 at 0. That means holding a stock for free, and it gives a profit that does not exist.', 'Writing buy2 = max of buy2 and −p. Then the second trade forgets the first profit, and the answer is only the best single trade.'],
  follow: 'With k trades (188), use arrays buy[t] and sell[t] and the same two lines in a loop over t. Another answer for two trades: best profit on the left of each day plus best profit on its right.',
  fn: 'maxProfit',
  code: [
    'function maxProfit(prices) {',
    '  let buy1 = -Infinity, sell1 = 0;      // best money: holding stock 1, after selling it',
    '  let buy2 = -Infinity, sell2 = 0;      // the same for the second trade',
    '  for (const p of prices) {',
    '    buy1 = Math.max(buy1, -p);              // buy the first stock today',
    '    sell1 = Math.max(sell1, buy1 + p);      // sell the first stock today',
    '    buy2 = Math.max(buy2, sell1 - p);       // buy again with the first profit',
    '    sell2 = Math.max(sell2, buy2 + p);      // sell the second stock today',
    '  }',
    '  return sell2;',
    '}',
  ],
  call: (f, d) => f(d.prices),
  presets: [{ prices: [2, 5, 0, 3, 1, 6] }, { prices: [1, 2, 3, 4, 5] }, { prices: [7, 6, 4, 3, 1] }],
  gen: () => ({ prices: R(1 + rnd(8), 0, 9) }),
  tests: [[{ prices: [5] }, 0], [{ prices: [3, 3, 5, 0, 0, 3, 1, 4] }, 6], [{ prices: [1, 2, 3, 4, 5] }, 4], [{ prices: [7, 6, 4, 3, 1] }, 0], [{ prices: [1, 2, 4, 2, 5, 7, 2, 4, 9, 0] }, 13], [{ prices: [2, 1, 4] }, 3], [{ prices: [1, 4, 2, 7] }, 8], [{ prices: [6, 1, 3, 2, 4, 7] }, 7]],
  // Slow and independent: try every first trade, and every second trade that starts after the first one ends.
  brute: d => { const p = d.prices, n = p.length; let best = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const one = p[b] - p[a]; best = Math.max(best, one); for (let c = b + 1; c < n; c++) for (let e = c + 1; e < n; e++) best = Math.max(best, one + p[e] - p[c]); } return best; },
  run(d) {
    const pr = d.prices, F = [], s = rec(F); let buy1 = -Infinity, sell1 = 0, buy2 = -Infinity, sell2 = 0;
    const names = ['buy1', 'sell1', 'buy2', 'sell2'], mean = ['holding stock 1', 'sold stock 1', 'holding stock 2', 'sold stock 2'];
    const show = (day, k, changed) => [
      B('prices', pr, { cls: x => (x === day ? 'on' : x < day ? 'pre' : ''), ptrs: day >= 0 && day < pr.length ? [{ n: 'p', i: day, c: 'p1' }] : [] }),
      G('most money you can have in each state', [buy1, sell1, buy2, sell2].map((v, x) => [{ v: mean[x], c: '' }, { v: fmt(v), c: x === k ? (changed ? 'hit' : 'on') : x === k - 1 ? 'sel' : '' }]), { rh: names, ch: ['meaning', 'money'] }),
    ];
    const vars = () => [['buy1', fmt(buy1)], ['sell1', fmt(sell1)], ['buy2', fmt(buy2)], ['sell2', fmt(sell2)]];
    const yn = (old, cand) => ({ right: cand > old ? `Yes, it becomes ${fmt(cand)}` : `No, it stays ${fmt(old)}`, wrong: [cand > old ? `No, it stays ${fmt(old)}` : `Yes, it becomes ${fmt(cand < old ? cand : old + 1)}`] });
    s(3, 'Four states, in order. Before any day you hold nothing: both sell values are 0. Holding a stock is not possible yet, so both buy values are −∞.', show(-1, -1), vars());
    pr.forEach((p, day) => {
      let old = buy1; buy1 = Math.max(buy1, -p);
      s(5, `Day ${day}, price ${p}. Buying now leaves ${fmt(-p)}. buy1 = max(${fmt(old)}, ${fmt(-p)}) = ${fmt(buy1)}.${buy1 > old ? ' This is the cheapest price so far.' : ''}`, show(day, 0, buy1 > old), vars());
      old = sell1; const s1 = buy1 + p;
      const ask1 = day >= 1 && day <= 3 ? { ask: Object.assign({ q: `Day ${day}, price ${p}. buy1 is ${fmt(buy1)} and sell1 is ${fmt(old)}. Selling the first stock now gives ${fmt(buy1)} + ${p}. Does sell1 change?` }, yn(old, s1)) } : {};
      sell1 = Math.max(sell1, s1);
      s(6, `Sell the first stock at ${p}: ${fmt(buy1)} + ${p} = ${fmt(s1)}. sell1 = max(${fmt(old)}, ${fmt(s1)}) = ${fmt(sell1)}.`, show(day, 1, sell1 > old), vars(), ask1);
      old = buy2; const b2 = sell1 - p; buy2 = Math.max(buy2, b2);
      s(7, `Buy a second time at ${p} with the first profit: ${fmt(sell1)} − ${p} = ${fmt(b2)}. buy2 = max(${fmt(old)}, ${fmt(b2)}) = ${fmt(buy2)}.`, show(day, 2, buy2 > old), vars());
      old = sell2; const s2 = buy2 + p;
      const ask2 = day >= 4 && day <= 6 ? { ask: Object.assign({ q: `Day ${day}, price ${p}. buy2 is ${fmt(buy2)} and sell2 is ${fmt(old)}. Selling the second stock now gives ${fmt(buy2)} + ${p}. Does sell2 change?` }, yn(old, s2)) } : {};
      sell2 = Math.max(sell2, s2);
      s(8, `Sell the second stock at ${p}: ${fmt(buy2)} + ${p} = ${fmt(s2)}. sell2 = max(${fmt(old)}, ${fmt(s2)}) = ${fmt(sell2)}.`, show(day, 3, sell2 > old), vars(), ask2);
    });
    s(10, sell2 ? `sell2 = ${sell2} is the most money after at most two trades. It also covers one trade, because the second trade may buy and sell on one day.` : 'No later price is higher than an earlier one, so no trade helps. The answer is 0.', show(pr.length, 3, true), vars(), { end: true });
    F.res = sell2; return F;
  },
});
})();
