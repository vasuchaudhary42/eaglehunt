// Full lessons for js/problems/dp-4.js: tables on a grid (64, 120, 63, 221), a table without a fixed order (329), and four states (123).
(() => {
// One table with row and column numbers. null = not known yet. marks: { '1,2': 'on' } -> row 1, column 2.
const tab = (label, rows, marks = {}) => G(label, rows.map((row, i) => row.map((v, j) => ({ v: v === null ? '·' : v, c: marks[`${i},${j}`] || '' }))), { rh: rows.map((_, i) => i), ch: rows[0].map((_, j) => j) });
// The same class for many cells: paint('sel', '0,1 0,2')
const paint = (c, cells) => Object.fromEntries(cells.split(' ').map(k => [k, c]));
const block = (c, r1, c1, r2, c2) => { const m = {}; for (let i = r1; i <= r2; i++) for (let j = c1; j <= c2; j++) m[`${i},${j}`] = c; return m; };
const tight = t => String(t).replace(/ /g, '\u00a0');   // keeps a text in a cell on one line
const N = null;
const choose = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return Math.round(c); };   // counts the calls of the plain recursions

// ---------- 64 ----------
const COST = [[1, 3, 1], [1, 5, 1], [4, 2, 1]];
const cost = (marks, label = 'grid: the number in each cell') => tab(label, COST, marks);
const sums = (rows, marks, label = 'dp: smallest sum from the start to this cell') => tab(label, rows, marks);

DSA.lesson(64, {
  call: (f, d) => f(d.g),
  hand: {
    ask: 'You walk from the top left to the bottom right, only right or down. What is the smallest sum?',
    why: 'Go right along the top row, then down the right column: 1 + 3 + 1 + 1 + 1 = 7. No other path is below 7.',
    wrong: [
      [6, 'This leaves out the start cell. The numbers of the first and the last cell count too.'],
      [5, 'This counts the cells of the path. The task adds up the numbers in them.'],
    ],
  },
  ideas: [
    {
      name: 'Always the cheaper step', cx: ['O(r + c)', 'O(1)'],
      say: 'Stand on a cell and look at the two next cells. Step to the cheaper one. Repeat until you reach the end.',
      code: ['function minPathSum(grid) {', '  const R = grid.length, C = grid[0].length;', '  let i = 0, j = 0, sum = grid[0][0];', '  while (i < R - 1 || j < C - 1) {', '    const down = i < R - 1 ? grid[i + 1][j] : Infinity;', '    const right = j < C - 1 ? grid[i][j + 1] : Infinity;', '    if (down < right) i++; else j++;', '    sum += grid[i][j];', '  }', '  return sum;', '}'],
      fails: { d: { g: COST }, why: 'At the start, down costs 1 and right costs 3, so the code goes down. After that it must pay 4 and 2, or cross the 5. The 3 was the entrance to a cheap column, but the code saw only the 3.' },
      learn: 'One step says nothing about what comes after it. Compare the sums of whole paths, not single cells.',
    },
    {
      name: 'Compare all paths', cx: ['O(2^(r + c))', 'O(r + c)'],
      say: 'Look back from a cell. The path came from above or from the left. Ask both for their smallest sum, take the smaller one, and add this cell.',
      code: ['function minPathSum(grid) {', '  const best = (i, j) => {          // smallest sum from the start to (i, j)', '    if (i === 0 && j === 0) return grid[0][0];', '    const up = i ? best(i - 1, j) : Infinity;', '    const left = j ? best(i, j - 1) : Infinity;', '    return grid[i][j] + Math.min(up, left);', '  };', '  return best(grid.length - 1, grid[0].length - 1);', '}'],
      slow: { steps: n => choose(2 * n, n) - 1, why: 'The cell above and the cell on the left both ask the cell between them, and each of them starts from zero. The same question is worked out again and again.' },
      learn: 'There are only r × c different questions, one for each cell. Work out each one once and write the answer into a table.',
    },
  ],
  best: { name: 'One table', cx: ['O(r × c)', 'O(r × c)'], steps: n => n * n },
  sizes: { of: 'rows and columns', n: [3, 8, 15] },
  see: () => [
    { note: 'Make a second table, dp, of the same size. One cell of dp means: the smallest sum of a path from the start to this cell, with this cell included. The bottom right cell of dp will be our answer.', panels: [cost({ '0,0': 'sel', '2,2': 'on' }), sums([[N, N, N], [N, N, N], [N, N, N]], { '2,2': 'on' })] },
    { ask: { q: 'Look at the end cell, which costs 1. The best path to the cell above it costs 6. The best path to the cell on its left costs 8. What is dp for the end cell?', right: '7', wrong: ['15', '9'] },
      note: 'The last move into the end cell came from above or from the left. So there are two candidates: 6 + 1 and 8 + 1. The smaller one is 7. This is the last choice, and every cell has the same one.', panels: [sums([[N, N, N], [N, N, 6], [N, 8, 7]], { '1,2': 'sel', '2,1': 'pre', '2,2': 'on' })] },
    { ask: { q: 'Another path to the cell above the end is 1, 1, 5, 1. It costs 8, not 6. Why may we forget it for ever?', right: 'From there on, both paths have the same moves left', wrong: ['It goes over the 5, the largest number in the grid', 'It has more cells than the path that costs 6'] },
      note: 'Whatever comes after this cell costs the same for both paths. So the path with 8 always stays 2 behind. One number per cell is enough: the smallest one.', panels: [cost(Object.assign(paint('bad', '0,0 1,0 1,1'), { '1,2': 'on' }), 'a path to row 1, column 2 that costs 8'), cost(Object.assign(paint('sel', '0,0 0,1 0,2'), { '1,2': 'on' }), 'a path to the same cell that costs 6')] },
    { ask: { q: 'Now we fill the table. The start cell gets its own number, 1. The next cell in row 0 has nothing above it. What do we use for the missing number?', right: 'Infinity', wrong: ['0', '−1, a sign for “missing”'] },
      note: 'Infinity is never the smaller one, so the cell takes the left side: 1 + 3 = 4. With 0 or −1 the minimum would choose a path that does not exist. In the first column, the left side is missing in the same way.', panels: [cost({ '0,1': 'on' }), sums([[1, 4, N], [N, N, N], [N, N, N]], { '0,0': 'sel', '0,1': 'on' })] },
    { ask: { q: 'Row 0 of dp is 1, 4, 5. Row 1 begins with 2. The next cell has the 5 of the grid. What is its dp?', right: '7', wrong: ['6', '9'], show: [cost({ '1,1': 'on' }), sums([[1, 4, 5], [2, N, N], [N, N, N]], { '1,1': 'on' })] },
      note: 'Above stands 4 and on the left stands 2, so dp is 5 + 2 = 7. We go row by row, from left to right. Then the cell above and the cell on the left are always ready.', panels: [cost({ '1,1': 'on' }), sums([[1, 4, 5], [2, 7, N], [N, N, N]], { '0,1': 'pre', '1,0': 'sel', '1,1': 'on' })] },
    { ask: { q: 'One path begins with the 3, the other goes down to the 1. Where does the table choose between the path 1, 3, 1, 1, 1 and the path 1, 1, 4, 2, 1?', right: 'At the end cell, where they meet', wrong: ['At the start cell, where they part', 'At the middle cell, which lies between them'] },
      note: 'This is what the first idea did wrong: it chose where the paths part. The table keeps both sums, 6 and 8, until both paths stand before the same cell. Only then is the choice safe.', panels: [sums([[1, 4, 5], [2, 7, 6], [6, 8, 7]], Object.assign(paint('sel', '0,0 0,1 0,2 1,2'), paint('pre', '1,0 2,0 2,1'), { '2,2': 'hit' }))] },
  ],
  parts: [
    { name: 'The table', lines: [2, 2], what: 'Read the size of the grid and start an empty table dp.', why: 'dp[i][j] will hold the smallest sum from the start to cell (i, j).' },
    { name: 'The order', lines: [3, 5], what: 'Go row by row, and in each row from left to right.', why: 'The cell above and the cell on the left are then filled before they are read.' },
    { name: 'The two ways in', lines: [6, 6], what: 'Read the sum above and the sum on the left. A missing one is Infinity.', why: 'Infinity never wins in a minimum, so no path comes from outside the grid.' },
    { name: 'The choice', lines: [7, 7], what: 'Add the smaller sum to the number of this cell. The start cell adds 0.', why: 'The start has no way in at all. Without this case its dp would be Infinity, and so would all others.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the bottom right cell of dp.', why: 'By its meaning, it is the smallest sum of a path to the end.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we read from above and from the left?', wrong: ['const up = i ? dp[i - 1][j] : 0, left = j ? dp[i][j - 1] : 0;', 'const up = i ? grid[i - 1][j] : Infinity, left = j ? grid[i][j - 1] : Infinity;'], why: ['In the first row and column, the minimum takes the 0 from outside the grid. The path before the cell is forgotten.', 'This reads the number of one neighbour cell. The sum of the path that led there is missing.'] },
      { line: 7, q: 'What goes into dp[i][j]?', wrong: ['dp[i][j] = grid[i][j] + Math.min(up, left);', 'dp[i][j] = i || j ? Math.min(up, left) : 0;'], why: ['For the start cell, both sides are Infinity. It becomes Infinity, and this spreads to every cell.', 'No cell adds its own number, so every sum stays 0.'] },
    ],
  },
  say: [
    'Walking to the cheaper neighbour fails, because a cheap step can lead into an expensive area.',
    'dp[i][j] is the smallest sum of a path from the start to this cell.',
    'The last move came from above or from the left. So I take the smaller of these two sums and add the cell.',
    'The start cell is its own number, and a missing neighbour counts as infinity. I fill row by row, so both neighbours are ready.',
    'Each cell is done once: O(rows × columns) time and space. One row would be enough, because I only look one row up.',
  ],
});

// ---------- 120 ----------
const TRI = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]];
const tri = (label, rows, marks = {}) => G(label, rows.map((row, i) => Array.from({ length: 4 }, (_, j) => (j < row.length ? { v: row[j] === null ? '·' : row[j], c: marks[`${i},${j}`] || '' } : { v: '', c: 'none' }))), { rh: [0, 1, 2, 3], ch: [0, 1, 2, 3] });
const strip = (vals, cls = {}, label = 'dp') => A(label, vals, { cls: i => cls[i] || '' });

DSA.lesson(120, {
  hand: {
    preset: 1,
    ask: 'From index j you may go to index j or j + 1 of the next row. What is the smallest sum from the top to the last row?',
    why: 'The best path is 1, 9, 1 with the sum 11. The 1 in the last row stands at index 2, and only the 9 leads to it.',
    wrong: [
      [4, 'This takes the smallest number of each row: 1, 2, 1. But from the 2 at index 0 you cannot reach index 2.'],
      [10, 'This leaves out the number at the top. Every path begins there, so its 1 counts too.'],
    ],
  },
  ideas: [
    {
      name: 'Try both children', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Call the two cells below a cell its children. Ask each child for its smallest sum down to the last row. Take the smaller one and add this cell.',
      code: ['function minimumTotal(triangle) {', '  const last = triangle.length - 1;', '  const down = (i, j) => {          // smallest sum from this cell to the last row', '    if (i === last) return triangle[i][j];', '    return triangle[i][j] + Math.min(down(i + 1, j), down(i + 1, j + 1));', '  };', '  return down(0, 0);', '}'],
      slow: { steps: n => 2 ** n - 1, why: 'Two neighbours in a row share one child, and both of them ask it. So each new row doubles the calls, although it adds only a few cells.' },
      learn: 'Each cell has one answer. Store the answers in a table, so that nobody asks twice.',
    },
    {
      name: 'Fill from the top', cx: ['O(n²)', 'O(n²)'],
      say: 'Let each cell hold the smallest sum from the top down to it. A cell is entered from index j − 1 or index j of the row above.',
      code: ['function minimumTotal(triangle) {', '  const n = triangle.length, dp = [[triangle[0][0]]];', '  for (let i = 1; i < n; i++) {', '    dp.push([]);', '    for (let j = 0; j <= i; j++) {', '      const a = j > 0 ? dp[i - 1][j - 1] : Infinity;   // the left edge has no such cell', '      const b = j < i ? dp[i - 1][j] : Infinity;       // the right edge has no such cell', '      dp[i][j] = triangle[i][j] + Math.min(a, b);', '    }', '  }', '  return Math.min(...dp[n - 1]);', '}'],
      extra: 'It is right and fast. But it stores a whole second triangle, needs a special case at both edges, and must search the last row for the answer.',
      learn: 'The trouble comes from the direction. Look at the same triangle from the bottom.',
    },
  ],
  best: { name: 'Bottom to top', cx: ['O(n²)', 'O(n)'], steps: n => n * (n + 1) / 2 },
  sizes: { of: 'rows', n: [5, 15, 25] },
  see: () => [
    { ask: { q: 'This table shows how many cells of the row above lead into each cell. The edges have only 1. Now count the other way: how many cells of the next row can each cell go to?', right: '2 from every cell above the last row', wrong: ['1 from the edge cells and 2 from the others', '2 from the left edge, but 1 from the right edge'], show: [tri('ways into each cell', [['–'], [1, 1], [1, 2, 1], [1, 2, 2, 1]], paint('bad', '1,0 1,1 2,0 2,2 3,0 3,3'))] },
      note: 'Each row is one longer than the row above. So the children at j and j + 1 always exist, also at the edges. If a cell reads its children, no edge needs a special case. That is why we go from bottom to top.', panels: [tri('ways out of each cell', [[2], [2, 2], [2, 2, 2], ['–', '–', '–', '–']], paint('hit', '0,0 1,0 1,1 2,0 2,1 2,2'))] },
    { ask: { q: 'So dp now means: the smallest sum from this cell down to the last row, this cell included. Which cells can we fill without any work?', right: 'The last row: each cell is its own number', wrong: ['The last row: each cell is 0, nothing comes after it', 'The top: it is the start of every path'], show: [tri('triangle of example 1', TRI)] },
      note: 'A path that starts in the last row also ends there. It has one number, its own. So the start values are a copy of the last row.', panels: [tri('triangle', TRI, block('sel', 3, 0, 3, 3)), strip([4, 1, 8, 3], { 0: 'on', 1: 'on', 2: 'on', 3: 'on' }, 'dp after row 3')] },
    { ask: { q: 'Go up to row 2. The 6 stands at index 0. What is the smallest sum from this 6 down?', right: '7', wrong: ['10', '11'] },
      note: 'The choice at each cell is: go to index j or to index j + 1. For the 6 these children have 4 and 1. The smaller one is 1, so the sum is 6 + 1 = 7. We write it into dp[0].', panels: [tri('triangle', TRI, { '2,0': 'on', '3,0': 'pre', '3,1': 'sel' }), strip([7, 1, 8, 3], { 0: 'on', 1: 'sel' }, 'dp: index 0 is new')] },
    { ask: { q: 'The 7 replaced the 4 in dp[0]. Two cells of row 2 are still to do. Why is the 4 not missed?', right: 'They read only from index 1 on', wrong: ['They read the new 7 in its place', 'The 4 was larger than the 1, so it is useless'] },
      note: 'The cell at index 1 reads dp[1] and dp[2]. The cell at index 2 reads dp[2] and dp[3]. Nobody looks back to the left. So one row is enough, if we go from left to right.', panels: [tri('triangle', TRI, { '2,0': 'pre', '2,1': 'on', '3,1': 'sel', '3,2': 'sel' }), strip([7, 6, 8, 3], { 0: 'pre', 1: 'on', 2: 'sel' }, 'dp: 5 + 1 = 6 at index 1')] },
    { note: 'After row 2, dp holds 7, 6, 10. The last 3 is an old number that nobody reads again. Row 1 now needs only these three sums, not the paths behind them: 3 + 6 = 9 and 4 + 6 = 10.', panels: [tri('triangle', TRI, { '1,0': 'on', '1,1': 'on' }), strip([7, 6, 10, 3], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'out' }, 'dp after row 2'), strip([9, 10, 10, 3], { 0: 'on', 1: 'on', 2: 'out', 3: 'out' }, 'dp after row 1')] },
    { ask: { q: 'One row is left: the top, with its 2. After it, where is the answer?', right: 'In dp[0]', wrong: ['In the smallest number of dp', 'In the last number of dp'] },
      note: 'The top is 2 + 9 = 11. Every path starts in this one cell, so its sum is the answer. In this direction there is no last row to search. The other numbers in dp are old.', panels: [tri('triangle', TRI, { '0,0': 'on' }), strip([11, 10, 10, 3], { 0: 'hit', 1: 'out', 2: 'out', 3: 'out' }, 'dp after row 0')] },
  ],
  parts: [
    { name: 'Size', lines: [2, 2], what: 'n is the number of rows.', why: 'The last row has index n − 1, and it has n numbers.' },
    { name: 'Start values', lines: [3, 3], what: 'Copy the last row into dp.', why: 'From a cell in the last row, the path is only the cell itself. The copy keeps the input unchanged.' },
    { name: 'The order', lines: [4, 5], what: 'Go up row by row from the row before the last. In each row go from left to right.', why: 'The children stand one row lower, so they are done. Left to right keeps dp[j + 1] old until it is read.' },
    { name: 'The choice', lines: [6, 6], what: 'Add the smaller of the two child sums to the number of this cell.', why: 'A path must go on through exactly one child. Before this line, dp[j] and dp[j + 1] still belong to the row below.' },
    { name: 'Answer', lines: [9, 9], what: 'Return dp[0].', why: 'Row 0 has one cell, and every path begins there.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What does dp hold at the beginning?', wrong: ['const dp = Array(n).fill(0);'], why: ['The numbers of the last row are then in no sum. The loop never reads that row.'] },
      { line: 4, q: 'In which order do we take the rows?', wrong: ['for (let i = n - 1; i >= 0; i--) {', 'for (let i = 0; i <= n - 2; i++) {'], why: ['The last row is already in dp. Its last cell now reads a child that does not exist, and the sum is no number any more.', 'The top reads dp first, but dp still holds the last row. The rows between are not in it yet.'] },
      { line: 5, q: 'In which direction do we walk through a row?', wrong: ['for (let j = i; j >= 0; j--) {'], why: ['dp[j + 1] is then already the sum of the cell on the right, in the same row. The sum of the child is lost.'] },
      { line: 6, q: 'What is the new dp[j]?', wrong: ['dp[j] = triangle[i][j] + Math.min(triangle[i + 1][j], triangle[i + 1][j + 1]);', 'dp[j] = triangle[i][j] + Math.min(dp[j], dp[j - 1]);'], why: ['This looks only one row down. A small child can stand above large numbers.', 'The children are at j and j + 1. Index j − 1 is no child, and for j = 0 it does not exist.'] },
    ],
  },
  say: [
    'dp[j] is the smallest sum from a cell down to the last row.',
    'From each cell I go to one of two children, so I add the smaller child sum to the cell.',
    'I start with a copy of the last row and go up. In this direction every cell has two children, so the edges are no special case.',
    'I go from left to right, because each cell reads index j and j + 1. So one row can be overwritten in place.',
    'All paths meet at the top, so the answer is dp[0]. That is O(n²) time and O(n) space for n rows.',
  ],
});

// ---------- 63 ----------
const ROCKS = { '0,2': 'bad', '2,0': 'bad' };
const map63 = (marks = {}) => tab('grid (■ is a rock)', [['', '', '■', ''], ['', '', '', ''], ['■', '', '', '']], Object.assign({}, ROCKS, marks));
const ways = (rows, marks = {}, label = 'dp: number of paths that end here') => tab(label, rows, Object.assign({}, ROCKS, marks));

DSA.lesson(63, {
  pic: d => [G('grid (■ is a rock)', d.grid.map(row => row.map(v => ({ v: v ? '■' : '', c: v ? 'bad' : '' }))))],
  hand: {
    ask: 'The robot moves only right or down and cannot stand on the rock. How many paths lead to the bottom right cell?',
    why: 'One path goes right, right, down, down. The other goes down, down, right, right. All others would cross the middle.',
    wrong: [
      [6, 'This is the count without the rock. Four of these six paths go through the middle cell.'],
      [4, 'This also allows diagonal steps past the rock. The robot can only go right or down.'],
    ],
  },
  ideas: [
    {
      name: 'Fill the edges with 1', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Without rocks, each cell of the first row and column has 1 path. Every other cell adds the count above and the count on the left. Keep that, and write 0 on every rock.',
      code: ['function uniquePathsWithObstacles(grid) {', '  const rows = grid.length, cols = grid[0].length;', '  const dp = grid.map(row => row.map(() => 0));', '  for (let i = 0; i < rows; i++)', '    for (let j = 0; j < cols; j++) {', '      if (grid[i][j] === 1) dp[i][j] = 0;', '      else if (i === 0 || j === 0) dp[i][j] = 1;', '      else dp[i][j] = dp[i - 1][j] + dp[i][j - 1];', '    }', '  return dp[rows - 1][cols - 1];', '}'],
      fails: { d: { grid: [[0, 1, 0], [0, 0, 0]] }, why: 'The top right cell gets 1, but nobody can get there: the only way in is through the rock. This path that does not exist is then added to the cell below.' },
      learn: 'An edge cell is not 1 by itself. It is 1 only if the cell before it can be reached.',
    },
  ],
  best: { name: 'One rule for all cells', cx: ['O(r × c)', 'O(r × c)'] },
  see: () => [
    { note: 'This is example 2. One cell of dp means: the number of paths that start at the top left and end on this cell. The last step into a cell came from above or from the left. No path can do both, so we add the two counts.', panels: [map63({ '1,1': 'on', '0,1': 'sel', '1,0': 'sel' }), ways([[N, 1, N, N], [1, 2, N, N], [N, N, N, N]], { '1,1': 'on', '0,1': 'sel', '1,0': 'sel', '0,2': '', '2,0': '' })] },
    { ask: { q: 'Nothing is above the start cell and nothing on its left. The sum rule would give 0 + 0. What do we write there?', right: '1, for the path without any move', wrong: ['0, because no move leads there', '2, for the two moves that can follow'] },
      note: 'The robot already stands on the start, and that is one path. All other counts grow out of this 1. For every other cell, a missing neighbour outside the grid counts as 0. So the next cell in row 0 gets 0 + 1 = 1.', panels: [ways([[1, 1, N, N], [N, N, N, N], [N, N, N, N]], { '0,0': 'hit', '0,1': 'on', '0,2': '', '2,0': '' })] },
    { ask: { q: 'The next cell in row 0 is a rock. Its left neighbour has 1 path. What does dp mean here, so what do we write?', right: '0, no path may end on it', wrong: ['1, the count from the left', '−1, a sign that says “rock”'] },
      note: 'A 0 is not a special sign. It is the true count: no path ends on a rock. This will save us all further questions about rocks.', panels: [map63(), ways([[1, 1, 0, N], [N, N, N, N], [N, N, N, N]], { '2,0': '' })] },
    { ask: { q: 'The last cell of row 0 is free, but the rock closes the way to it. What extra code does this cell need?', right: 'None, the sum already gives 0', wrong: ['A flag that says a rock came before', 'A check of all cells on its left'] },
      note: 'Nothing is above it, and the rock on its left passes on its 0. So 0 + 0 = 0, by the normal rule. The robot cannot come from below, because it never moves up. In the first column a rock closes all cells below it in the same way.', panels: [map63({ '0,3': 'on' }), ways([[1, 1, 0, 0], [N, N, N, N], [N, N, N, N]], { '0,3': 'on', '2,0': '' })] },
    { ask: { q: 'In row 1, the first two cells get 1 and 2. The third cell stands under the rock. What is its count?', right: '2', wrong: ['0', '3'] },
      note: 'From above comes the 0 of the rock, from the left comes 2. A rock closes only one of the two ways in. We never ask “is my neighbour a rock?”, because adding 0 already says it.', panels: [map63({ '1,2': 'on' }), ways([[1, 1, 0, 0], [1, 2, 2, N], [N, N, N, N]], { '1,2': 'on', '1,1': 'sel', '2,0': '' })] },
    { note: 'We fill row by row and from left to right, so both neighbours are ready. The rock in the first column gets 0, and the cell beside it takes 2 from above. The last cell adds 2 and 4: six paths.', panels: [ways([[1, 1, 0, 0], [1, 2, 2, 2], [0, 2, 4, 6]], { '1,3': 'sel', '2,2': 'sel', '2,3': 'hit' })] },
    { ask: { q: 'One more case: the start cell itself holds a rock. What happens if the code writes the 1 for the start before it looks for a rock?', right: 'It counts paths that cannot begin', wrong: ['It stops, because it finds no free cell', 'Nothing, the rock is found one step later'] },
      note: 'So the rock comes first. The start then stays 0, every cell adds only zeroes, and the answer is 0. No extra check is needed.', panels: [tab('dp when the start holds a rock', [[0, 0, 0], [0, 0, 0]], { '0,0': 'bad', '1,2': 'on' })] },
  ],
  parts: [
    { name: 'The table', lines: [2, 3], what: 'Read the size. Make dp with a 0 in every cell.', why: 'dp[i][j] is the number of paths that end at (i, j). Until we find one, that is 0.' },
    { name: 'The order', lines: [4, 5], what: 'Go row by row, from left to right.', why: 'Every cell needs the counts above it and on its left.' },
    { name: 'Rock', lines: [6, 6], what: 'Leave the 0 on a rock and go to the next cell.', why: 'No path ends there. This check stands first, so a rock on the start also stays 0.' },
    { name: 'Start', lines: [7, 7], what: 'The free start cell gets 1.', why: 'It is the only cell where a path does not come from a neighbour.' },
    { name: 'Add the two ways in', lines: [8, 10], what: 'Add the count above and the count on the left. Outside the grid the count is 0.', why: 'The last step was one of the two, never both. Edge cells use the same rule, so a rock on the edge works too.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the bottom right count.', why: 'It counts exactly the paths that end at the goal.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we do on a rock?', wrong: ['if (grid[i][j] === 1) break;', 'if (grid[i][j] === 1) return 0;'], why: ['This leaves the whole row. Cells behind the rock can still be reached from above.', 'One rock does not close every path. Most of the time there is a way around it.'] },
      { line: 7, q: 'Which cell gets a 1 without the sum?', wrong: ['if (i === 0 || j === 0) { dp[i][j] = 1; continue; }', 'if (i === 0 && j === 0) continue;'], why: ['A cell of the first row or column gets 1 even when a rock stands before it.', 'Then no cell ever gets a 1. All sums are 0 + 0.'] },
      { line: 10, q: 'How do the two counts give the new one?', wrong: ['dp[i][j] = Math.max(up, left);', 'dp[i][j] = up + left + 1;'], why: ['The paths from above and from the left are all different, so all of them count.', 'A step makes a path longer. It does not make a new path.'] },
    ],
  },
  say: [
    'dp[i][j] is the number of paths that end at this cell.',
    'The last step came from above or from the left, never both, so I add the two counts.',
    'A rock gets 0, because no path can end there. This 0 flows into the next cells by the same sum.',
    'Only the start gets a 1. The first row and column are not filled with 1, because a rock there closes everything behind it.',
    'I fill row by row, which is O(rows × columns) time and space. One row would be enough.',
  ],
});

// ---------- 221 ----------
const ONES = [[0, 1, 1, 0], [1, 1, 1, 0], [1, 1, 1, 1], [1, 1, 1, 1]];
const SIDE = [[0, 1, 1, 0], [1, 1, 2, 0], [1, 2, 2, 1], [1, 2, 3, 2]];
const ones = (label, marks) => tab(label, ONES, marks);
const sides = (known, marks, label = 'dp: side of the largest square that ends here') => tab(label, SIDE.map((row, i) => row.map((v, j) => (known(i, j) ? v : N))), marks);

DSA.lesson(221, {
  hand: {
    ask: 'What is the area of the largest square that holds only 1?',
    why: 'Count from 0. In rows 1 and 2, columns 2 and 3 all hold 1. This square has side 2, so its area is 4. No square with side 3 is free of 0.',
    wrong: [
      [2, 'This is the side of the square. The task asks for the area, 2 × 2.'],
      [6, 'This is the block of 2 rows and 3 columns on the right. It is not a square.'],
    ],
  },
  ideas: [
    {
      name: 'Grow from each cell', cx: ['O(r × c × m²)', 'O(1)'],
      say: 'Take each cell as the top left corner of a square. Make the square one larger as long as the new row and the new column hold only 1. In the cost, m is the shorter side of the grid.',
      code: ['function maximalSquare(matrix) {', '  const rows = matrix.length, cols = matrix[0].length;', '  let side = 0;', '  for (let i = 0; i < rows; i++)', '    for (let j = 0; j < cols; j++) {', '      let s = 0, good = true;', '      while (good && i + s < rows && j + s < cols) {', '        for (let k = 0; k <= s; k++)', "          if (matrix[i + s][j + k] === '0' || matrix[i + k][j + s] === '0') good = false;", '        if (good) s++;', '      }', '      side = Math.max(side, s);', '    }', '  return side * side;', '}'],
      slow: { steps: n => Math.round(n ** 4 / 6), why: 'In a grid full of 1, neighbour cells read almost the same squares again. The steps are for such a grid.' },
      learn: 'The squares of neighbour cells overlap. So build the square of a cell from the squares of its neighbours.',
    },
    {
      name: 'Ask above and left', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Store for each cell the side of the largest square that ends there, with this cell as the bottom right corner. A square can grow by 1 if the cell above and the cell on the left have squares too.',
      code: ['function maximalSquare(matrix) {', '  const dp = matrix.map(row => row.map(Number));', '  let side = 0;', '  for (let i = 0; i < matrix.length; i++)', '    for (let j = 0; j < matrix[0].length; j++) {', '      if (i && j && dp[i][j]) dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1]);', '      side = Math.max(side, dp[i][j]);', '    }', '  return side * side;', '}'],
      fails: { d: { matrix: [['0', '1'], ['1', '1']] }, why: 'The last cell has a 1 above and a 1 on the left, so the code says side 2. But the cell across the corner is 0, and nobody looked at it.' },
      learn: 'A square that ends here also needs the diagonal neighbour. So three neighbours have a say.',
    },
  ],
  best: { name: 'Three neighbours', cx: ['O(r × c)', 'O(r × c)'], steps: n => n * n },
  sizes: { of: 'rows and columns', n: [10, 100, 300] },
  see: () => [
    { note: 'We use a new grid that shows more cases than example 1. One cell of dp means: the side of the largest square of 1s that has this cell as its bottom right corner. The marked cell in row 3 has a square with side 3.', panels: [ones('matrix', Object.assign(block('sel', 1, 0, 3, 2), { '3,2': 'on' })), sides((i, j) => i === 3 && j === 2, { '3,2': 'on' })] },
    { ask: { q: 'How could we know this 3 without reading nine cells? Above, left and diagonal, the neighbours all have side 2. Put these three squares together. What do they cover?', right: 'All of the 3 × 3 square but its corner cell', wrong: ['The whole 3 × 3 square, corner cell included', 'Only the edge of the 3 × 3 square, not its middle'], show: [sides((i, j) => i < 3 || j < 2, { '2,2': 'sel', '3,1': 'sel', '2,1': 'sel', '3,2': 'on' })] },
      note: 'The square above fills rows 1 and 2, columns 1 and 2. The left one adds row 3. The diagonal one adds the top left cell. Only the corner cell is left, and it holds a 1. So side 2 + 1 fits for sure.', panels: [ones('three squares with side 2, and the corner cell', Object.assign(block('sel', 1, 0, 3, 2), { '3,2': 'on' }))] },
    { ask: { q: 'Now the last cell, row 3 and column 3. Above is 1, on the left is 3, diagonal is 2. It holds a 1. Which side do we get?', right: '2', wrong: ['3', '4'], show: [sides((i, j) => i < 3 || j < 3, { '2,3': 'r2', '3,2': 'sel', '2,2': 'sel', '3,3': 'on' })] },
      note: 'Here is the square with side 3 that does not fit. The 0 in row 1, column 3 stands inside it. The left neighbour with its 3 knows nothing of this 0. The neighbour above does: its square could not grow past 1.', panels: [ones('side 3 would need all these cells', Object.assign(block('sel', 1, 1, 3, 3), { '1,3': 'bad', '3,3': 'on' }))] },
    { ask: { q: 'This must hold in every grid. If the cell above has only side 1, why can side 3 never end here?', right: 'It would contain a 2 × 2 square that ends above', wrong: ['It would need three neighbours with side 3', 'It would leave the grid at the top'] },
      note: 'Take any square with side 3 that ends here. Its upper right part is a 2 × 2 square that ends in the cell above. The same is true for the left and the diagonal cell. So each neighbour needs at least side 2, and the smallest one sets the limit.', panels: [ones('the 2 × 2 square that ends above has a 0 in it', Object.assign(block('sel', 1, 2, 2, 3), { '1,3': 'bad', '2,3': 'r2', '3,3': 'on' }))] },
    { note: 'Smallest + 1 always fits: a neighbour with side 3 also has squares with side 2 and 1 in the same corner. So all three can give a square of the smallest side. And more never fits. Here the smallest is 1, so the side is 2. The square lies in rows 2 and 3, columns 2 and 3.', panels: [ones('the square that fits', Object.assign(block('hit', 2, 2, 3, 3), { '3,3': 'on' })), sides(() => true, { '2,3': 'r2', '3,2': 'sel', '2,2': 'sel', '3,3': 'on' })] },
    { ask: { q: 'A cell in row 0 holds a 1, but it has no neighbours above. What is its dp?', right: '1', wrong: ['0', 'It stays open until row 1 is known'], show: [ones('matrix', { '0,1': 'on' })] },
      note: 'Only the cell itself fits. The first column is the same. These are the start values. A cell that holds 0 gets 0, because no square of 1s can end on it. From there, go row by row, so that all three neighbours are ready.', panels: [sides((i, j) => i === 0 || j === 0, Object.assign(paint('hit', '0,1 0,2 1,0 2,0 3,0'), paint('pre', '0,0 0,3')))] },
    { ask: { q: 'The table is full. Which number leads to the answer?', right: 'The largest one, wherever it stands', wrong: ['The one in the last cell', 'The sum of the last row'], show: [sides(() => true, {})] },
      note: 'The largest square may end anywhere. The last cell speaks only about squares that end there. So we keep the best side while we fill. Here it is 3, and the area is 9.', panels: [sides(() => true, { '3,2': 'hit' })] },
  ],
  parts: [
    { name: 'Table and best side', lines: [2, 4], what: 'Make dp with 0 in every cell. side is the best side so far.', why: 'dp[i][j] is the side of the largest square of 1s with its bottom right corner at (i, j).' },
    { name: 'The order', lines: [5, 6], what: 'Go row by row, from left to right.', why: 'Above, left and diagonal are then filled.' },
    { name: 'A cell with 0', lines: [7, 7], what: 'Leave the 0 and go on.', why: 'Its corner cell would be a 0, so no square ends here. The cells are characters, so we compare with a character.' },
    { name: 'The edge', lines: [8, 8], what: 'In the first row or column, a 1 gives side 1.', why: 'A larger square would stand partly outside the grid.' },
    { name: 'Smallest plus 1', lines: [9, 9], what: 'Take the smallest of the three neighbour sides and add 1.', why: 'The three squares cover all but this corner. The smallest one shows how near the next 0 is.' },
    { name: 'Answer', lines: [10, 13], what: 'Keep the largest side. At the end return side × side.', why: 'The best square can end in any cell, and the task asks for the area.' },
  ],
  build: {
    gaps: [
      { line: 8, q: 'Which cells cannot use the three neighbours?', wrong: ['if (i === 0 && j === 0) dp[i][j] = 1;'], why: ['This is only the first cell. The other cells of the first row then read a row that does not exist, and the code stops with an error.'] },
      { line: 9, q: 'How large is the square that ends here?', wrong: ['else dp[i][j] = 1 + Math.max(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);', 'else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1]);'], why: ['The largest neighbour does not know the 0 that stopped the others. The new square would contain that 0.', 'The cell across the corner is never checked. Three 1s around one 0 then count as a square.'] },
      { line: 10, q: 'How do we remember the result?', wrong: ['side = dp[i][j];'], why: ['This keeps the last square we saw. A larger one from before is forgotten.'] },
    ],
  },
  say: [
    'dp[i][j] is the side of the largest square of 1s with its bottom right corner in this cell.',
    'The neighbours above, left and diagonal have such squares too. Together with this cell they cover a square that is one larger than the smallest of them.',
    'More is not possible: a larger square would contain a larger square at that smallest neighbour. So it is the minimum plus 1.',
    'A 0 gives 0, and a 1 on the first row or column gives 1. I go row by row and keep the largest side.',
    'I return side times side. It is O(rows × columns) time and space, and two rows would be enough.',
  ],
});

// ---------- 329 ----------
const UP = [[7, 1, 2], [4, 6, 5]];
// The grid as a graph: an arrow goes to a neighbour with a larger number. nodes: { number: class }, hot: arrows to show strongly.
const arrows = (label, cls = {}, hot = [], lab = {}) => GR(label, UP.flatMap((row, i) => row.map((v, j) => ({ id: v, v, x: j / 2, y: i, c: cls[v] || '', lab: lab[v] || '' }))),
  [[1, 7], [1, 2], [1, 6], [2, 5], [5, 6], [4, 7], [4, 6]].map(([a, b]) => ({ a, b, dir: true, c: hot.includes(`${a}${b}`) ? 'on' : '' })));
const memo = (rows, marks, label = 'memo: longest path that starts here') => tab(label, rows, marks);
const open = items => L('calls that wait', items.map(v => `cell ${v}`), 'stack');

DSA.lesson(329, {
  hand: {
    ask: 'Each step goes up, down, left or right to a larger number. How many cells has the longest path?',
    why: 'The longest path is 1, 2, 5, 6. That is 4 cells. Around the 6 stand 1, 4 and 5, so it cannot go on.',
    wrong: [
      [3, 'This counts the steps between the cells. The task counts the cells.'],
      [5, 'This goes from the 6 to the 7. They touch only at a corner, and diagonal steps are not allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Fill row by row', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Use a table as in other grid problems. Each cell holds the longest path that starts there: 1 plus the best of its larger neighbours. Fill it row by row.',
      code: ['function longestIncreasingPath(matrix) {', '  const rows = matrix.length, cols = matrix[0].length;', '  const dp = matrix.map(row => row.map(() => 0));', '  let ans = 0;', '  for (let i = 0; i < rows; i++)', '    for (let j = 0; j < cols; j++) {', '      dp[i][j] = 1;', '      for (const [r, c] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) {', '        if (r < 0 || c < 0 || r >= rows || c >= cols) continue;', '        if (matrix[r][c] > matrix[i][j]) dp[i][j] = Math.max(dp[i][j], 1 + dp[r][c]);', '      }', '      ans = Math.max(ans, dp[i][j]);', '    }', '  return ans;', '}'],
      fails: { d: { matrix: UP }, why: 'The 1 needs the answer of the 2 on its right, but the 2 is not filled yet. So the 1 adds an empty 0. The rule is right, only the order is wrong.' },
      learn: 'A cell needs its larger neighbours first, and they can stand on any side. So let each cell ask for what it needs.',
    },
    {
      name: 'Ask the neighbours', cx: ['exponential', 'O(r × c)'],
      say: 'Write a function for the longest path from one cell. It calls itself for every larger neighbour. Start it once from each cell.',
      code: ['function longestIncreasingPath(matrix) {', '  const rows = matrix.length, cols = matrix[0].length;', '  function dfs(i, j) {', '    let best = 1;', '    for (const [r, c] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) {', '      if (r < 0 || c < 0 || r >= rows || c >= cols) continue;', '      if (matrix[r][c] > matrix[i][j]) best = Math.max(best, 1 + dfs(r, c));', '    }', '    return best;', '  }', '  let ans = 0;', '  for (let i = 0; i < rows; i++)', '    for (let j = 0; j < cols; j++) ans = Math.max(ans, dfs(i, j));', '  return ans;', '}'],
      slow: { steps: n => choose(2 * n + 2, n + 1) - (n + 1) ** 2 - 1, why: 'Many paths lead into the same cell, and each one works out the rest again. The steps are for a grid whose numbers grow to the right and down.' },
      learn: 'The longest path from a cell is always the same, whoever asks. So work it out once and keep it.',
    },
  ],
  best: { name: 'Ask and remember', cx: ['O(r × c)', 'O(r × c)'], steps: n => 4 * n * n },
  sizes: { of: 'rows and columns', n: [3, 8, 15] },
  see: () => [
    { note: 'Draw an arrow from each cell to every neighbour with a larger number. A path follows the arrows. memo holds one number per cell: the length of the longest path that starts there, counted in cells.', panels: [arrows('an arrow leads to a larger neighbour'), memo([[N, N, N], [N, N, N]], {})] },
    { ask: { q: 'For some cells, memo is known at once, without looking at any other memo. Which cells?', right: 'The 6 and the 7', wrong: ['Only the 7', 'The 1 and the 4'] },
      note: 'No arrow leaves the 6 or the 7, so a path from there is the cell alone: 1. These are the start values. They stand where no neighbour is larger, not at a fixed place like the first row.', panels: [arrows('no arrow leaves these two', { 6: 'hit', 7: 'hit' }), memo([[1, N, N], [N, 1, N]], { '0,0': 'hit', '1,1': 'hit' })] },
    { ask: { q: 'The 4 has two arrows, to the 7 and to the 6. Both have memo 1. What is memo for the 4?', right: '2', wrong: ['3', '1'] },
      note: 'The choice in each cell is the first step: which larger neighbour comes next? A path can take only one. So memo is 1 for the cell itself plus the best memo of its larger neighbours. We did the 4 by hand to see the rule. The code comes to it later.', panels: [arrows('by hand: one step, then the best path from there', { 4: 'on', 6: 'sel', 7: 'sel' }, ['47', '46']), memo([[1, N, N], [2, 1, N]], { '1,0': 'on', '0,0': 'sel', '1,1': 'sel' })] },
    { ask: { q: 'The 1 needs the 2 on its right. The 2 needs the 5 below. The 5 needs the 6 on its left. In which fixed order can a loop walk to fill this right in every grid?', right: 'There is none, the numbers decide', wrong: ['Row by row, starting at the last cell', 'Column by column, starting on the right'], show: [arrows('who needs whom', { 1: 'on' }, ['12', '25', '56'])] },
      note: 'Turn the grid round like in a mirror, and the 1 needs the cell on its left. A loop that is right for one grid is wrong for the other. So we do not plan an order. We call dfs on a cell, and it first calls the larger neighbours it needs.', panels: [tab('our grid: the 1 needs the 2 on its right', UP, { '0,1': 'on', '0,2': 'sel' }), tab('another grid: the 1 needs the 2 on its left', UP.map(r => [...r].reverse()), { '0,1': 'on', '0,0': 'sel' })] },
    { note: 'Now the real code, with an empty memo. The loop begins at the 7, which gets 1. Next comes the 1. It asks the 6 below it, and the 6 gets 1. Then the 1 calls the 2, and the 2 calls the 5. A cell that called waits until the answer comes back.', panels: [arrows('the 5 is working, the 1 and the 2 wait', { 1: 'sel', 2: 'sel', 5: 'on', 6: 'pre', 7: 'pre' }, ['12', '25']), open([1, 2]), memo([[1, N, N], [N, 1, N]], { '0,0': 'pre', '1,1': 'pre' })] },
    { ask: { q: 'The 5 asks the 6. But the 1 asked the 6 before, and its memo is 1. What should the 6 do now?', right: 'Give back its 1 at once', wrong: ['Look at its neighbours again', 'Give back 0, because it was visited'] },
      note: 'The 5 gets the 1 and becomes 2. In many grid searches, a visited cell is skipped. Here that would be wrong: the 5 would think that no path goes on, and the answer would be 3, not 4. The memo gives an answer. It does not close the cell.', panels: [arrows('the 6 is asked a second time', { 5: 'on', 6: 'hit' }, ['56']), memo([[1, N, N], [N, 1, 2]], { '1,1': 'sel', '1,2': 'on' })] },
    { ask: { q: 'Without a visited mark, a grid search often walks in circles. Why can that not happen here?', right: 'Each step leads to a larger number', wrong: ['The memo stops a path that comes back', 'Each cell has at most four neighbours'] },
      note: 'To come back to a cell, the path would have to go down again. No arrow does that. The memo could not stop a circle anyway, because it is written only when the call is finished. It is there to save time.', panels: [arrows('numbers only grow along a path', { 1: 'sel', 2: 'sel', 5: 'sel', 6: 'sel' }, ['12', '25', '56'])] },
    { note: 'The waiting calls finish: the 5 has 2, so the 2 has 3, and the 1 has 4. The loop goes on, because the longest path may start anywhere. Only the 4 is still open. It reads the 7 and the 6 from memo and gets 2. The answer is the largest memo, 4.', panels: [memo([[1, 4, 3], [2, 1, 2]], { '0,1': 'hit', '0,2': 'sel', '1,2': 'sel', '1,1': 'sel', '1,0': 'on' })] },
  ],
  parts: [
    { name: 'Memo and directions', lines: [2, 4], what: 'Make memo with a 0 in every cell, and a list of the four steps.', why: 'Every real answer is at least 1, so 0 can mean “not solved yet”.' },
    { name: 'Known already?', lines: [5, 6], what: 'dfs gives the longest path from (i, j). If memo has it, return it.', why: 'This one line makes sure that each cell is worked out only once.' },
    { name: 'Best first step', lines: [7, 12], what: 'Start with 1. For each neighbour with a larger number, compare with 1 plus its own answer.', why: 'A path takes one next cell, so we need the best one, not a sum. Equal numbers are skipped, so no call can come back.' },
    { name: 'Remember', lines: [14, 15], what: 'Store the result and return it.', why: 'All larger neighbours have been asked, so the number is final.' },
    { name: 'Every start', lines: [17, 20], what: 'Call dfs for each cell and keep the largest result.', why: 'The longest path can start in any cell. Most of these calls only read the memo.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we do with a cell that was solved before?', wrong: ['if (memo[i][j]) return 0;'], why: ['This treats the memo as a visited mark. The second path into this cell is cut off and gets too short.'] },
      { line: 7, q: 'With which length do we begin?', wrong: ['let best = 0;'], why: ['The cell itself is a path of length 1. Now the last cell of every path is not counted.'] },
      { line: 11, q: 'Which neighbours do we skip?', wrong: ['if (matrix[r][c] < matrix[i][j]) continue;'], why: ['Two equal neighbours now call each other without end. A step to an equal number is not allowed.'] },
      { line: 12, q: 'How does the answer of a neighbour count?', wrong: ['best = Math.max(best, dfs(r, c));', 'best += dfs(r, c);'], why: ['The current cell must be added to the path. Without the 1, every answer stays 1.', 'This adds the paths of all larger neighbours. One path can go to only one of them.'] },
    ],
  },
  say: [
    'For each cell I want the longest path that starts there. It is 1 plus the best answer of its larger neighbours.',
    'The order depends on the numbers, so no fixed loop fills this table. I use recursion, and each cell asks its neighbours.',
    'I store each answer. When another path asks the same cell, it gets the stored number.',
    'I need no visited mark. Every step goes to a larger number, so a path cannot come back.',
    'Each cell is solved once and looks at four neighbours. That is O(rows × columns) time and space.',
  ],
});

// ---------- 123 ----------
const m = v => (v === null ? '·' : v === -Infinity ? '−∞' : v < 0 ? '−' + -v : String(v));
const DAYS = [1, 4, 2, 6];
const STATES = [['buy1', [-Infinity, -1, -1, -1, -1]], ['sell1', [0, 0, 3, 3, 5]], ['buy2', [-Infinity, -1, -1, 1, 1]], ['sell2', [0, 0, 3, 3, 7]]];
// The four numbers after each day. upto: the last column with values (0 = start). marks: 'row,column'; row 0 is the price.
const money = (label, upto, marks = {}, rowsKnown = 4) => G(label, [['price', [null, ...DAYS]], ...STATES].map(([name, vals], r) => vals.map((v, c) => (r === 0 ? (c ? { v, c: marks[`0,${c}`] || '' } : { v: '', c: 'none' }) : { v: c < upto || (c === upto && r <= rowsKnown) ? m(v) : '·', c: marks[`${r},${c}`] || '' }))), { rh: ['price', ...STATES.map(s => s[0])], ch: ['start', 0, 1, 2, 3] });
const states = cls => G('four states, one after the other', [['buy1', 'we hold share 1', '− price'], ['sell1', 'share 1 is sold', '+ price'], ['buy2', 'we hold share 2', '− price'], ['sell2', 'share 2 is sold', '+ price']].map((r, i) => r.map(v => ({ v: tight(v), c: cls[i] || '' }))), { ch: ['name', 'most money when', 'last move'].map(tight) });

DSA.lesson(123, {
  hand: {
    ask: 'You may make at most two trades, one after the other. What is the largest profit?',
    why: 'Buy at 2 and sell at 5, then buy at 0 and sell at 6. That is 3 + 6 = 9.',
    wrong: [
      [6, 'This is the best single trade, from 0 to 6. The trade from 2 to 5 is over before it begins, so it can be added.'],
      [11, 'This takes every rise: 3 + 3 + 5. That needs three trades, and only two are allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Best trade first', cx: ['O(n²)', 'O(1)'],
      say: 'Find the best single trade. Then find the best trade that lies completely before it or after it. Add the two.',
      code: ['function maxProfit(prices) {', '  const best = (from, to) => {            // best trade in these days: [profit, buy day, sell day]', '    let top = [0, from, from];', '    for (let i = from; i <= to; i++)', '      for (let j = i + 1; j <= to; j++)', '        if (prices[j] - prices[i] > top[0]) top = [prices[j] - prices[i], i, j];', '    return top;', '  };', '  const end = prices.length - 1, [profit, buy, sell] = best(0, end);', '  return profit + Math.max(best(0, buy)[0], best(sell, end)[0]);', '}'],
      fails: { d: { prices: DAYS }, why: 'The best single trade goes from 1 to 6 and uses all the days. Nothing is left for a second one, so the result is 5. But 1 to 4 and then 2 to 6 gives 3 + 4 = 7.' },
      learn: 'The best pair may not contain the best single trade. So never fix one trade before you look at the other.',
    },
    {
      name: 'Cut at every day', cx: ['O(n²)', 'O(1)'],
      say: 'The first trade ends before the second begins. So try each day as the border: best single trade up to that day, plus best single trade from that day on.',
      code: ['function maxProfit(prices) {', '  const one = (from, to) => {             // best single trade in these days', '    let low = Infinity, top = 0;', '    for (let i = from; i <= to; i++) {', '      low = Math.min(low, prices[i]);', '      top = Math.max(top, prices[i] - low);', '    }', '    return top;', '  };', '  let best = 0;', '  for (let day = 0; day < prices.length; day++)', '    best = Math.max(best, one(0, day) + one(day, prices.length - 1));', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'Every border walks over all days again. With 100,000 days that is 10 billion steps.' },
      learn: 'The second trade does not care how the first one was made. It only needs to know the money that the first one left.',
    },
  ],
  best: { name: 'Four states', cx: ['O(n)', 'O(1)'], steps: n => 4 * n },
  sizes: { of: 'days', n: [10, 1000, 100000] },
  see: () => [
    { note: 'A plan with two trades goes through four states, always in this order. For each state we keep one number, the most money we can have in it up to today. So buy2 is the most money while we hold share 2. We start with 0. Buying takes the price away, so a number may be below 0.', panels: [states({})] },
    { ask: { q: 'Before the first day we own nothing and have 0. So sell1 and sell2 begin at 0: no trade yet, no money lost. How must buy1 and buy2 begin?', right: 'At minus infinity', wrong: ['At 0 as well', 'At plus infinity'] },
      note: 'Nobody can hold a share before the first day. Minus infinity says “impossible”, and it never wins in a maximum. Plus infinity would always win. With 0 we would hold a share that we never paid for. Our prices are now 1, 4, 2, 6, the ones that broke the first idea.', panels: [money('start values', 0, { '1,0': 'bad', '3,0': 'bad', '2,0': 'hit', '4,0': 'hit' })] },
    { ask: { q: 'On day 0 the price is 1. Buying makes buy1 = −1. The next line updates sell1 and reads this new buy1: −1 + 1 = 0. Which plan is that?', right: 'Buy and sell on day 0, profit 0', wrong: ['Sell a share that we never bought', 'Buy on day 0 and sell on day 1'] },
      note: 'Reading a number of the same day does no harm. It only adds a trade that wins 0 and loses 0. In the same way buy2 becomes 0 − 1 = −1. So a plan with a single real trade is also inside sell2.', panels: [money('after day 0', 1, { '0,1': 'on', '1,1': 'sel', '2,1': 'sel', '3,1': 'sel', '4,1': 'sel' })] },
    { ask: { q: 'Day 1, price 4. We work out sell1. Between which two numbers do we choose?', right: '0 and −1 + 4', wrong: ['0 and 4', '−1 and −4'] },
      note: 'Each state has the same choice: do nothing and keep the old number, or make its move today. A move comes from the state before it. So we go day by day, and in each day from buy1 to sell2. Here sell1 = max(0, −1 + 4) = 3.', panels: [money('day 1: keep the 0, or sell now', 2, { '0,2': 'on', '2,1': 'pre', '1,2': 'sel', '2,2': 'hit' }, 2)] },
    { ask: { q: 'Day 2, price 2. The first trade has left 3. What is buy2, if we buy again today?', right: '1', wrong: ['−2', '5'] },
      note: 'We pay 2 out of the 3 that we have, so 1 is left. That is better than the old −1. The profit of the first trade now lives inside buy2. We do not need to know on which days it was made.', panels: [money('day 2: buy again with the first profit', 3, { '0,3': 'on', '2,3': 'sel', '3,2': 'pre', '3,3': 'hit' }, 3)] },
    { ask: { q: 'Day 3, price 6. sell1 grows to 5: the single trade from 1 to 6. Does this spoil the plan with two trades?', right: 'No, buy2 already holds the older 3', wrong: ['Yes, the 3 in sell1 is overwritten', 'No, because sell1 is not read today'] },
      note: 'buy2 keeps its 1, because 5 − 6 is less. Then sell2 = 1 + 6 = 7. Both plans live side by side, and nothing was fixed too early. The answer is sell2.', panels: [money('after day 3', 4, { '0,4': 'on', '2,4': 'pre', '3,4': 'sel', '4,4': 'hit' })] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 3], what: 'Both sell numbers begin at 0, both buy numbers at minus infinity.', why: 'Doing nothing is a plan with 0. Holding a share before the first day is impossible.' },
    { name: 'The order', lines: [4, 4], what: 'Take the prices day by day.', why: 'A trade buys first and sells later, so the numbers must grow with the days.' },
    { name: 'First trade', lines: [5, 6], what: 'Keep the old number or move: buy for p, or sell for p.', why: 'sell1 may read the buy1 of today. That is only a trade with profit 0.' },
    { name: 'Second trade', lines: [7, 8], what: 'The same two lines, but buy2 starts from sell1 and not from 0.', why: 'The first profit goes with us into the second trade. If you run the four updates in the other order, the answer stays the same.' },
    { name: 'Answer', lines: [10, 10], what: 'Return sell2.', why: 'It also covers one trade or none, because an extra trade on one day adds 0.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How does the first trade begin?', wrong: ['let buy1 = 0, sell1 = 0;'], why: ['buy1 = 0 is a share for free. The first sale then earns the full price.'] },
      { line: 6, q: 'What is sell1 after today?', wrong: ['sell1 = buy1 + p;'], why: ['This sells on every day, also at a bad price. A better sale from an earlier day is forgotten.'] },
      { line: 7, q: 'What is buy2 after today?', wrong: ['buy2 = Math.max(buy2, -p);', 'buy2 = Math.max(buy2, sell2 - p);'], why: ['The second trade starts with no money, so the profit of the first one is lost.', 'This buys again after the second sale. Then a third and a fourth trade are possible.'] },
    ],
  },
  say: [
    'With two trades I am always in one of four states: first buy, first sale, second buy, second sale.',
    'For each state I keep the most money I can have there. Both buys start at minus infinity, because I cannot hold a share yet.',
    'Every day, each state keeps its number or makes its move from the state before it.',
    'All four updates can use the numbers of the same day. A buy and a sale on one day add 0, so that changes nothing.',
    'The answer is sell2. It is O(n) time and O(1) space.',
  ],
});
})();
