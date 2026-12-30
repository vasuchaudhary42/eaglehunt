// Full lessons for js/problems/graph-1.js: a grid is a graph, search from the border, many starts at once, and level by level for the shortest way.
(() => {
// A grid from rows of values. c: { class: ['r,c', ...] }, later classes win.
const has = (list, r, c) => list.includes(`${r},${c}`);
const grid = (label, rows, c = {}, head = true) => G(label, rows.map((row, i) => [...row].map((v, j) => ({ v, c: Object.keys(c).filter(k => has(c[k], i, j)).pop() || '' }))), head ? { rh: rows.map((_, i) => i), ch: [...rows[0]].map((_, j) => j) } : undefined);

// 200: every land cell has a letter. A block, two arms that meet in the second row, and a second island below.
const LAND = ['A·B', 'CDE', '·FG', 'H··', 'I··'];
const WET = ['0,1', '2,0', '3,1', '3,2', '4,1', '4,2'];
const spot = {};
LAND.forEach((row, r) => [...row].forEach((v, c) => { if (v !== '·') spot[v] = [r, c]; }));
const cells = letters => [...letters].map(v => spot[v].join(','));
const land = (label, c = {}) => grid(label, LAND, Object.assign({ water: WET }, Object.fromEntries(Object.keys(c).map(k => [k, cells(c[k])]))));
const landGraph = label => GR(label, Object.keys(spot).map(v => ({ id: v, v, x: spot[v][1] / 2, y: spot[v][0] / 4, c: '', lab: '' })), ['AC', 'CD', 'DE', 'BE', 'DF', 'EG', 'FG', 'HI'].map(([a, b]) => ({ a, b, c: '' })));

DSA.lesson(200, {
  call: (f, d) => f(d.g.map(row => row.split(''))),
  pic: d => [grid('the map (1 = land, 0 = water)', d.g, { water: d.g.flatMap((row, i) => [...row].map((v, j) => (v === '0' ? `${i},${j}` : '')).filter(Boolean)) }, false)],
  hand: {
    ask: 'How many islands does this map have?',
    why: 'The block of four is one island, the single cell in the middle is the second, and the pair at the bottom right is the third.',
    wrong: [
      [7, 'This counts the land cells. The task counts groups of joined cells.'],
      [1, 'This joins cells that touch at a corner. Only left, right, up and down count.'],
    ],
  },
  ideas: [
    {
      name: 'Count the first cells', cx: ['O(r × c)', 'O(1)'],
      say: 'Walk over the map row by row. Land with no land above it and none on its left must be the start of a new island. Count these cells.',
      code: ['function numIslands(g) {', '  let count = 0;', '  for (let i = 0; i < g.length; i++)', '    for (let j = 0; j < g[0].length; j++) {', '      if (g[i][j] !== "1") continue;', '      const up = i > 0 && g[i - 1][j] === "1";', '      const left = j > 0 && g[i][j - 1] === "1";', '      if (!up && !left) count++;', '    }', '  return count;', '}'],
      fails: { d: { g: ['101', '111', '011', '100', '100'] }, why: 'The two cells in row 0 look like two starts. But they are joined by row 1, which the walk has not seen yet. So one island is counted twice.' },
      learn: 'The cells beside a land cell do not tell us if its island is new. We must follow the whole island.',
    },
  ],
  best: { name: 'One search per island', cx: ['O(r × c)', 'O(r × c)'] },
  see: () => [
    { note: 'This map broke the first idea. Below, each land cell is a circle, and a line joins cells that touch side by side. This is a graph: circles are nodes, lines are edges, and joined nodes are neighbours. The code never draws it: the neighbours of a cell are one row or column away.', panels: [land('the map, · is water'), landGraph('the same map as a graph')] },
    { ask: { q: 'Start on A and follow all lines as far as they go. Which land do you never reach?', right: 'Only H and I', wrong: ['Only B', 'B, H and I'] },
      note: 'B looked like a new island, but the way A, C, D, E leads to it. So an island is all the land you can reach from any one of its cells. One search from A finds these seven cells and nothing else. We count 1 for it.', panels: [land('all land that A can reach', { isl0: 'ABCDEFG' })] },
    { ask: { q: 'A search from A steps to C. The neighbours of C are A and D. What if the search does not remember where it was?', right: 'It walks between A and C again and again', wrong: ['It turns back at C and misses D', 'It ends, but it counts the island twice'] },
      note: 'So every cell we find gets a mark, called seen, and marked cells are not entered again. C finds A marked, so only D is new. New cells wait on a stack, a pile from which we always take the top one. When a cell is taken, we look at its neighbours.', panels: [land('C is taken: D gets a mark and waits', { isl0: 'A', on: 'C', sel: 'D' }), L('stack', ['D'], 'stack')] },
    { ask: { q: 'D is taken from the stack. Which cells get a mark and go onto the stack now?', right: 'F and E', wrong: ['F, E and C', 'F, E and the cell above D'] },
      note: 'C has a mark already, and above D is water. So only F and E are new. E was put on last, so E is on top and is taken next. It finds G and B in the same way.', panels: [land('D is taken: F and E get marks and wait', { isl0: 'AC', on: 'D', sel: 'FE' }), L('stack', ['F', 'E'], 'stack')] },
    { ask: { q: 'E and B are done, and now G is taken. Its neighbour F was found by D, but F still waits. How does G know that it must not push F again?', right: 'F got its mark when it was pushed', wrong: ['F gets its mark when it is taken off', 'G looks through the whole stack'], show: [land('G is taken, F still waits', { isl0: 'ABCDE', on: 'G', sel: 'F' }), L('stack', ['F'], 'stack')] },
      note: 'Mark a cell in the same moment you push it. Then each cell enters the stack once. G has nothing new, and F has nothing new either. The stack is empty, so the island is complete.', panels: [land('the stack is empty: one island is marked', { isl0: 'ABCDEFG' }), L('stack', [], 'stack')] },
    { ask: { q: 'Now the scan goes on from A, row by row. It comes to B. What does it do?', right: 'It skips B, because B has a mark', wrong: ['It counts B, because no land is above it or on its left', 'It searches from B, but does not count'] },
      note: 'The mark on B says: this island is already counted. The scan could not see that from the cells around B. It passes C to G in the same way.', panels: [land('the scan stands on B, count = 1', { isl0: 'ACDEFG', on: 'B' })] },
    { ask: { q: 'The scan comes to H. It is land without a mark. Why is this surely a new island?', right: 'Each earlier search marked its whole island', wrong: ['There is only water above H', 'H is not joined to G, the last land before it'] },
      note: 'If H were joined to A, the search from A would have marked it. So unmarked land always means a new island: count = 2. The search from H marks I too. One start per island, so the number of starts is the answer.', panels: [land('the second search, count = 2', { isl0: 'ABCDEFG', isl1: 'HI' })] },
  ],
  parts: [
    { name: 'Count and marks', lines: [2, 2], what: 'Start with 0 islands and a table of marks, all false.', why: 'The table has one place per cell, so a mark is found at once.' },
    { name: 'Find new land', lines: [3, 4], what: 'Scan every cell. Skip water, and skip land that has a mark.', why: 'What is left is land that no search has reached.' },
    { name: 'Start a search', lines: [5, 6], what: 'Count one island. Mark this cell and put it on the stack.', why: 'This is the only place where count grows, so it grows once per search.' },
    { name: 'Follow the land', lines: [7, 11], what: 'Take a cell from the stack. Mark and push each neighbour that is land and has no mark.', why: 'The loop ends only when no marked cell has unmarked land beside it. That is the whole island.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the number of searches.', why: 'Every island has a first cell in the scan, and exactly that cell starts its search.' },
    { name: 'Neighbours', lines: [15, 17], what: 'List the four cells beside (x, y) and drop those outside the grid.', why: 'These are the edges of the graph. They are worked out when needed, not stored.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which cells does the scan skip?', wrong: ['if (g[i][j] !== "1") continue;', 'if (seen[i][j]) continue;'], why: ['Marked land is not skipped. Every land cell then counts as an island.', 'Water is not skipped. No search has marked it, so each water cell is counted as an island.'] },
      { line: 10, q: 'What happens with a neighbour (a, b)?', wrong: ['if (!seen[a][b]) { seen[a][b] = true; st.push([a, b]); }', 'if (g[a][b] === "1" && !seen[a][b]) { seen[x][y] = true; st.push([a, b]); }'], why: ['The search also walks over water. It marks the whole map, so the count is never above 1.', 'This marks the cell we stand on, not the new one. The last cell of an island stays unmarked and is counted again.'] },
      { line: 16, q: 'Which cells does the search look at from (x, y)?', wrong: ['return [[x + 1, y], [x, y + 1]].filter(([a, b]) => a < g.length && b < g[0].length);'], why: ['The scan goes right and down, but an island can also turn left or up. That part is missed and counted again.'] },
    ],
  },
  say: [
    'I read the grid as a graph: each land cell is a node, and cells that touch side by side are joined.',
    'I scan all cells. When I meet land without a mark, I count one island and search from there.',
    'The search marks every cell of that island, so the scan never starts there again.',
    'I mark a cell when I push it, so no cell enters the stack twice.',
    'Each cell is scanned once and pushed at most once. That is O(rows × columns) time, and the same space for the marks.',
  ],
});

// 695: one island with a block. A(0,1) B(1,0) C(1,1) D(1,2) E(2,1) F(2,2). The calls go down, up, right, left.
const ISL = ['·A·', 'BCD', '·EF'], AT = { A: '0,1', B: '1,0', C: '1,1', D: '1,2', E: '2,1', F: '2,2' };
const isl = (label, c = {}, lab = {}) => grid(label, ISL.map(row => [...row].map(v => (lab[v] === undefined ? v : lab[v]))), Object.assign({ water: ['0,0', '0,2', '2,0'] }, Object.fromEntries(Object.keys(c).map(k => [k, [...c[k]].map(v => AT[v])]))), false);
const open = s => L('calls still open', [...s], 'stack');

DSA.lesson(695, {
  hand: {
    ask: 'What is the area of the largest island?',
    why: 'The islands have 3, 4 and 1 cells. The one on the right is the largest.',
    wrong: [
      [3, 'This is how many islands there are. It is also the area of the island at the top left, but the right one is larger.'],
      [8, 'This counts all land. Only the cells of one island count together.'],
    ],
  },
  ideas: [
    {
      name: 'Stack and seen table', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Take the code that counts islands (problem 200). In each search, count the cells you take from the stack. Keep the largest count.',
      code: ['function maxAreaOfIsland(grid) {', '  const R = grid.length, C = grid[0].length;', '  const seen = grid.map(row => row.map(() => false));', '  let best = 0;', '  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {', '    if (grid[i][j] !== 1 || seen[i][j]) continue;', '    let size = 0;', '    const st = [[i, j]]; seen[i][j] = true;', '    while (st.length) {', '      const [x, y] = st.pop(); size++;', '      for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {', '        if (a < 0 || b < 0 || a >= R || b >= C) continue;', '        if (grid[a][b] === 1 && !seen[a][b]) { seen[a][b] = true; st.push([a, b]); }', '      }', '    }', '    best = Math.max(best, size);', '  }', '  return best;', '}'],
      extra: 'It is right and fast. But it always builds a second table as large as the grid, and it needs a stack and a counter of its own.',
      learn: 'A counted cell can become water: that is our mark. And each cell can report a number, so we need no counter.',
    },
  ],
  best: { name: 'Each cell reports', cx: ['O(r × c)', 'O(r × c)'], tag: 'Shortest code' },
  see: () => [
    { ask: { q: 'You stand on A. Only C is land beside it. You ask C: "How many cells do you find without me?" C says 5. What do you report?', right: '6, the 5 and myself', wrong: ['5, C has counted for both', '20, one 5 for each of the four sides'], show: [isl('one island, · is water', { on: 'A' })] },
      note: 'That is the promise of area(r, c): "I return how many cells are counted from here." A cell counts itself and adds what its four neighbours report. Water and places outside the grid report 0.', panels: [isl('the numbers are reports', { on: 'A', sel: 'C' }, { C: 5 }), open('A')] },
    { ask: { q: 'C also asks its four neighbours, and one of them is A. What must A report to C?', right: '0, A is counted already', wrong: ['1, A is a land cell', '6, A reports the whole island'] },
      note: 'So A must look like water before it asks anyone. It sets its own cell to 0. We say it sinks. Water reports 0 anyway, so a counted cell needs no extra rule and no seen table.', panels: [isl('A is sunk, C is asked', { isl0: 'A', on: 'C' }, { A: 0 }), open('AC')] },
    { note: 'C sinks too and asks down first. E asks F, and F asks up: D. All five are 0 in the grid now. D finds only water, sunk cells and the edge. It gets four times 0 and reports 1. The others still wait for their answers.', panels: [isl('five cells are sunk, D is the last one asked', { isl0: 'ACEF', on: 'D' }, { A: 0, C: 0, E: 0, F: 0, D: 0 }), open('ACEFD')] },
    { ask: { q: 'D reports 1 to F. All other neighbours of F and E report 0. What do F and E report?', right: 'F reports 2, E reports 3', wrong: ['F reports 1, E reports 1', 'F reports 2, E reports 2'] },
      note: 'Each one adds itself: F = 1 + 1, then E = 1 + 2. The sum grows on the way back. Nobody needs a shared counter.', panels: [isl('numbers are reports, A and C still wait', { isl0: 'ACFD', on: 'E' }, { D: 1, F: 2, E: 3 }), open('ACE')] },
    { ask: { q: 'C has the 3 from below and a 0 from A. Next it asks D on its right. What does D say this time?', right: '0, it is inside the 3 from E', wrong: ['1, it lies right beside C', '3, it can reach F and E'] },
      note: 'D was counted on the way through E and F. It sank, so it cannot be counted a second time. Last, B on the left reports 1. C reports 1 + 3 + 0 + 0 + 1 = 5.', panels: [isl('what C hears: 3 below, 0 right, 1 left', { isl0: 'ADEF', on: 'C', sel: 'B' }, { B: 1, C: 5, D: 0, E: 3 }), open('AC')] },
    { note: 'A reports 1 + 5 = 6 to the scan, and best becomes 6. The whole island is water now, so the scan walks over it. It starts again only on another island, and best keeps the larger area.', panels: [isl('the grid after the search', { isl0: 'ABCDEF' }, { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }), L('best', [6])] },
  ],
  parts: [
    { name: 'Size of the grid', lines: [2, 2], what: 'Keep the number of rows and columns.', why: 'Every call needs them to see if it has left the grid.' },
    { name: 'Nothing to count', lines: [3, 4], what: 'Outside the grid or on water, report 0.', why: 'The edges are tested first. Only then is it safe to read the cell.' },
    { name: 'Sink the cell', lines: [5, 5], what: 'Set the cell to 0 before any neighbour is asked.', why: 'The neighbours will ask back. They must find water here.' },
    { name: 'Add the reports', lines: [6, 6], what: 'Return 1 for this cell plus the four reports.', why: 'Every cell sinks once, so it adds its 1 to exactly one report.' },
    { name: 'Keep the largest', lines: [8, 11], what: 'Scan the grid. Measure each island that is still there and keep the larger area.', why: 'A measured island is gone, so each land cell the scan meets belongs to a new one.' },
    { name: 'Answer', lines: [12, 12], what: 'Return best.', why: 'Without land it is still 0, which is the right answer.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is there nothing to count?', wrong: ['if (grid[r][c] !== 1) return 0;', 'if (r < 0 || c < 0 || r >= R || c >= C || grid[r][c] !== 1) return 1;'], why: ['Above the first row there is no row to read from, so the code stops with an error.', 'Water and the places outside now count as cells, so the area is too large.'] },
      { line: 6, q: 'What does a land cell report?', wrong: ['return 1 + Math.max(area(r + 1, c), area(r - 1, c), area(r, c + 1), area(r, c - 1));', 'return 1 + area(r + 1, c) + area(r, c + 1);'], why: ['This keeps only the largest report, like the depth of a tree. An area needs the cells of all sides.', 'An island can also go on to the left or up. Those cells are not counted.'] },
      { line: 11, q: 'The scan meets land. What happens to best?', wrong: ['if (grid[r][c] === 1) best += area(r, c);', 'if (grid[r][c] === 1) best = area(r, c);'], why: ['This adds the islands together. You get all land, not the largest island.', 'This keeps the last island of the scan, even when an earlier one was larger.'] },
    ],
  },
  say: [
    'I visit each island once, as in counting islands, but now the search returns a number.',
    'A call on water or outside the grid returns 0. A call on land returns 1 plus the results of its four neighbours.',
    'Before a cell asks its neighbours, I set it to 0. So no cell is counted twice, and I need no table of marks.',
    'The scan keeps the largest area. Time is O(rows × columns). The recursion can go that deep too, if one island fills the grid.',
    'This changes the input. If that is not allowed, I use a table of marks.',
  ],
});

// 130: a group that leaves the board only at its far end, and a captured pair.
const B0 = ['XXXOX', 'XOOOX', 'XXXXX', 'XOOXX', 'XXXXX'], B1 = ['XXXSX', 'XOOOX', 'XXXXX', 'XOOXX', 'XXXXX'], B2 = ['XXXSX', 'XSSSX', 'XXXXX', 'XOOXX', 'XXXXX'], B3 = ['XXXOX', 'XOOOX', 'XXXXX', 'XXXXX', 'XXXXX'];
const SAFE = ['0,3', '1,1', '1,2', '1,3'], LOST = ['3,1', '3,2'];
const xs = rows => rows.flatMap((row, i) => [...row].map((v, j) => (v === 'X' ? `${i},${j}` : '')).filter(Boolean));
const board = (label, rows, c = {}) => grid(label, rows, Object.assign({ water: xs(rows) }, c));

DSA.lesson(130, {
  hand: {
    ask: 'Which board comes out?',
    why: 'The pair in column 1 reaches the top row, so both stay. The bottom left O lies on the border. The other three O cells touch no border, so they become X.',
    wrong: [
      [['XOXXX', 'XXXXX', 'XXXXX', 'OXXXX'], 'The O in row 1, column 1 is lost here. It is not on the border itself, but it is joined to an O that is.'],
      [['XOXXX', 'XOXOX', 'XXOOX', 'OXXXX'], 'Nothing is captured here. The group of three touches the safe pair only at a corner, and corners do not join cells.'],
    ],
  },
  ideas: [
    {
      name: 'Capture inner cells', cx: ['O(r × c)', 'O(1)'],
      say: 'Border cells are safe. So walk over all cells that are not on the border and turn each O into X.',
      code: ['function solve(board) {', '  const R = board.length, C = board[0].length;', '  for (let r = 1; r < R - 1; r++)', '    for (let c = 1; c < C - 1; c++)', "      if (board[r][c] === 'O') board[r][c] = 'X';", '  return board;', '}'],
      fails: { d: { board: B0 }, why: 'The three O cells in row 1 are not on the border, but they are joined to the O in row 0. The whole group is safe, and the code captures three of its cells.' },
      learn: 'A cell does not decide alone. One cell on the border saves its whole group.',
    },
    {
      name: 'Group by group', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Collect each group in a list. On the way, note if one of its cells lies on the border. At the end, turn the group into X if none did.',
      code: ['function solve(board) {', '  const R = board.length, C = board[0].length;', '  const seen = board.map(row => row.map(() => false));', '  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {', "    if (board[i][j] !== 'O' || seen[i][j]) continue;", '    const group = [[i, j]]; seen[i][j] = true;', '    let safe = false;', '    for (const [r, c] of group) {', '      if (r === 0 || c === 0 || r === R - 1 || c === C - 1) safe = true;', '      for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {', '        if (a < 0 || b < 0 || a >= R || b >= C) continue;', "        if (board[a][b] === 'O' && !seen[a][b]) { seen[a][b] = true; group.push([a, b]); }", '      }', '    }', "    if (!safe) for (const [r, c] of group) board[r][c] = 'X';", '  }', '  return board;', '}'],
      extra: 'It is right and fast. But it needs a table of marks, a list for each group and a flag, because the answer is known only when the whole group is collected.',
      learn: 'From the inside, the answer comes last. On the border, it is known from the start.',
    },
  ],
  best: { name: 'Start at the border', cx: ['O(r × c)', 'O(r × c)'], tag: 'Shortest code' },
  see: () => [
    { note: 'Start inside, on the O at (1, 1). Is it captured? The cells around it do not say. You must go to (1, 2), then (1, 3), then (0, 3). Only this last cell gives the answer: the group is safe.', panels: [board('a search from the inside', B0, { on: ['1,1'] })] },
    { ask: { q: 'Which O cells can be settled at once, without any search?', right: 'Those on the border: they are safe', wrong: ['Those with X on three sides: they are captured', 'Those inside the board: they are captured'] },
      note: '(1, 1) has X on three sides and is still safe, so only the border gives a sure answer. We begin there. The O at (0, 3) gets the letter S for safe.', panels: [board('the first safe cell', B1, { hit: ['0,3'] })] },
    { ask: { q: 'From (0, 3) we step to the O below it, (1, 3). What do we know about this cell?', right: 'It is safe, because it is joined to a safe cell', wrong: ['Nothing, until its whole group is seen', 'It is captured, because it is not on the border'] },
      note: 'Now each step gives an answer at once. The search walks inwards and writes S on every O it can reach. The S also works as the mark: a cell that is S is not entered again.', panels: [board('the whole group is safe', B2, { hit: SAFE })] },
    { ask: { q: 'Every O on the border was followed to its end. The two O cells in row 3 were never reached. What is left to do for them?', right: 'No search, they are captured', wrong: ['Search from them for a border cell', 'Check that each has four X around it'] },
      note: 'A way from cell to cell can be walked in both directions. If a way led from (3, 1) to the border, our search would have come in on the same way. It did not, so there is none.', panels: [board('never reached: captured', B2, { hit: SAFE, bad: LOST })] },
    { ask: { q: 'The last pass goes over the board once. What does it write?', right: 'O over each S, X over everything else', wrong: ['X over each O, and it leaves S as it is', 'X over each S, and it leaves O as it is'] },
      note: 'S was only our note, so it becomes O again. An O that is still an O was never reached, so it becomes X. An X stays X.', panels: [board('the answer', B3, { hit: SAFE, sel: LOST })] },
  ],
  parts: [
    { name: 'Size of the board', lines: [2, 2], what: 'Keep the number of rows and columns.', why: 'They tell us where the last row and the last column are.' },
    { name: 'Mark a safe group', lines: [3, 7], what: 'On an O, write S and go on to all four sides. On anything else, stop.', why: 'The search is called only from safe cells, so every O it meets is safe as well.' },
    { name: 'Start on the border', lines: [8, 9], what: 'Call the search on every cell of the four border lines.', why: 'A group may touch the border in one single cell, so none may be left out. Calls on X stop at once.' },
    { name: 'Write the answer', lines: [10, 12], what: 'Turn S into O and everything else into X.', why: 'It must wait until all searches are done. Before that, an O can still become safe.' },
    { name: 'Return', lines: [13, 13], what: 'Return the changed board.', why: 'All changes were made in the given board.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Where does the search stop?', wrong: ["if (r < 0 || c < 0 || r >= R || c >= C || board[r][c] === 'X') return;"], why: ['An S is not an X, so the search walks back into cells it has marked. Two safe neighbours call each other without end.'] },
      { line: 5, q: 'What do we write on a safe cell?', wrong: ["board[r][c] = 'X';"], why: ['The search also ends with X. But then nobody can tell a safe cell from a real X, and safe groups are lost.'] },
      { line: 12, q: 'What does the last pass write?', wrong: ["if (board[r][c] === 'O') board[r][c] = 'X';", "board[r][c] = board[r][c] === 'X' ? 'X' : 'O';"], why: ['The captured cells are right, but the letter S stays in the answer.', 'S becomes O, but so does every O that was never reached. Nothing is captured.'] },
    ],
  },
  say: [
    'A group is safe if one of its cells lies on the border. From the inside I learn that only at the end of the search.',
    'So I turn the question around. I start from every O on the border and mark all O cells joined to it as safe.',
    'What no search reached has no way to the border, so it is captured.',
    'One last pass turns the safe marks back into O and the rest into X. Time is O(rows × columns), and the recursion can need the same space.',
  ],
});

// 417: example 1. PAC and ATL are the cells each ocean can walk up to.
const HT = [[1, 2, 2, 3], [3, 2, 3, 4], [2, 4, 5, 3], [6, 7, 1, 4]];
const EDGE = ['0,0', '0,1', '0,2', '0,3', '1,0', '2,0', '3,0'];
const PAC = EDGE.concat('1,1', '1,2', '1,3', '2,1', '2,2', '3,1'), ATL = ['0,3', '1,3', '2,3', '3,3', '3,0', '3,1', '3,2', '2,2'];
const BOTH = PAC.filter(x => ATL.includes(x));
const hts = (label, c) => grid(label, HT, c);

DSA.lesson(417, {
  hand: {
    ask: 'From which cells can water reach both oceans? Pacific: top and left edge. Atlantic: bottom and right edge.',
    why: 'Two corners touch both oceans, and their neighbours 4 and 7 flow into them. The 5 reaches the top edge over 4, 2, 2 and the right edge over 3.',
    wrong: [
      [[[0, 3], [3, 0]], 'These cells touch both oceans. But the 4 beside [0, 3] flows into that corner, so it reaches both as well.'],
      [[[0, 3], [1, 3], [3, 0], [3, 1]], 'The 5 at [2, 2] is missing. It lies on no edge, but its water runs over other cells to both oceans.'],
    ],
  },
  ideas: [
    {
      name: 'Follow each drop', cx: ['O((r × c)²)', 'O(r × c)'],
      say: 'Do what the rain does. From each cell, walk to all neighbours that are not higher. Note which edges you reach.',
      code: ['function pacificAtlantic(h) {', '  const R = h.length, C = h[0].length, out = [];', '  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {', '    const seen = h.map(row => row.map(() => false));', '    let pac = false, atl = false;', '    const flow = (r, c) => {', '      seen[r][c] = true;', '      if (r === 0 || c === 0) pac = true;', '      if (r === R - 1 || c === C - 1) atl = true;', '      for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {', '        if (a < 0 || b < 0 || a >= R || b >= C || seen[a][b]) continue;', '        if (h[a][b] <= h[r][c]) flow(a, b);', '      }', '    };', '    flow(i, j);', '    if (pac && atl) out.push([i, j]);', '  }', '  return out;', '}'],
      slow: { steps: n => n * n, why: 'Each cell starts a new search with new marks. On flat land every search walks over the whole map again.' },
      learn: 'There are many starts but only two goals. So let the two oceans search for the cells.',
    },
  ],
  best: { name: 'Walk up from the sea', cx: ['O(r × c)', 'O(r × c)'], steps: n => 2 * n },
  sizes: { of: 'cells', n: [100, 2500, 40000] },
  see: () => [
    { note: 'This is example 1. Water from the 5 at (2, 2) runs over 4, 2 and 2 to the top edge, into the Pacific. On this way each height is the same as the one before, or lower.', panels: [hts('one way down: 5, 4, 2, 2', { sel: ['2,1', '1,1', '0,1'], on: ['2,2'] })] },
    { ask: { q: 'Now walk the same way from the ocean to the 5. Which steps may this backward walk make?', right: 'To a cell of the same height or higher', wrong: ['To a cell of the same height or lower', 'Only to a cell that is higher'] },
      note: 'On the way back, each cell asks: from which neighbour can water run to me? Only from one that is as high as I am, or higher. So the test turns around: never step down. Each way down for the water is a way up from the ocean, here 2, 2, 4, 5.', panels: [hts('the same way from the ocean: 2, 2, 4, 5', { sel: ['0,1', '1,1', '2,1'], hit: ['2,2'] })] },
    { note: 'Where does the Pacific search start? At all cells of the top row and the left column. They touch the ocean, so they are marked whatever their height is. In the code they are compared with 0, the lowest height there is.', panels: [hts('the starts for the Pacific', { isl0: EDGE })] },
    { ask: { q: 'The Pacific search has climbed to the 4 at (1, 3). Below it is the 3 at (2, 3). What does the search do?', right: 'It stops: the 3 is lower than the 4', wrong: ['It enters: water runs from the 4 down to the 3', 'It enters: every cell on an edge reaches the Pacific'] },
      note: 'We search for cells whose water comes to us, not for cells we could flood. So the 3 stays unmarked from here. No other way leads to it either. This is the full set for the Pacific.', panels: [hts('blue: reaches the Pacific', { isl0: PAC, out: ['2,3'] })] },
    { ask: { q: 'Next comes the Atlantic, from the right column and the bottom row. What goes wrong if it uses the same table of marks?', right: 'It would stop at cells that the Pacific has marked', wrong: ['It would go round in circles and never end', 'It would step down to lower cells'] },
      note: 'The 4 at (1, 3) is marked for the Pacific, so the Atlantic would skip it as done. A mark must say which ocean it belongs to. So each ocean gets its own table, pac and atl.', panels: [hts('pac', { isl0: PAC }), hts('atl', { isl1: ATL })] },
    { note: 'A cell with a mark in both tables has a way to both oceans. These five cells are the answer. Two searches answered the question for all 16 cells.', panels: [hts('marked in pac and in atl', { hit: BOTH })] },
  ],
  parts: [
    { name: 'Two tables', lines: [2, 4], what: 'Make one table of marks for each ocean, all false.', why: 'The two searches must not stop at each other\'s marks.' },
    { name: 'May we enter?', lines: [5, 7], what: 'Stop outside the grid, at a marked cell, or when the cell is lower than prev, the one we come from.', why: 'Water from a lower cell cannot flow to the cell we come from.' },
    { name: 'Mark and climb', lines: [8, 11], what: 'Mark the cell. Try all four sides, with its height as the new prev.', why: 'Whatever flows into this cell also reaches the ocean from here.' },
    { name: 'Start at the Pacific', lines: [12, 13], what: 'Search from every cell of the left column and the top row.', why: 'With 0 as prev, no edge cell is refused.' },
    { name: 'Start at the Atlantic', lines: [14, 15], what: 'The same from the right column and the bottom row, with atl.', why: 'Only the starts and the table change. The rule for a step is the same.' },
    { name: 'Marked twice', lines: [16, 20], what: 'Collect the cells that are marked in both tables.', why: 'The two ways may be different. It is enough that each one exists.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'Which cell may the search not enter?', wrong: ['if (h[r][c] > prev) return;', 'if (h[r][c] <= prev) return;'], why: ['This walks down, as the rain does. But the search starts at the sea with prev 0, so every edge cell higher than 0 is refused at once.', 'This refuses equal heights as well. Water does flow between two cells of the same height.'] },
      { line: 6, q: 'Where does the search of one ocean stop, before it looks at the height?', wrong: ['if (r < 0 || c < 0 || r >= R || c >= C || pac[r][c]) return;', 'if (r < 0 || c < 0 || r >= R || c >= C) return;'], why: ['The Atlantic search then stops at every cell of the Pacific. No cell can get both marks.', 'Two neighbours of the same height call each other without end, because nothing stops the search at a marked cell.'] },
      { line: 19, q: 'Which cells go into the answer?', wrong: ['if (pac[r][c] || atl[r][c]) out.push([r, c]);'], why: ['One ocean is enough here. The task asks for cells that reach both.'] },
    ],
  },
  say: [
    'Following the rain from every cell means one search per cell. That is O((rows × columns)²).',
    'There are only two goals, so I search from the oceans instead and walk backwards.',
    'Backwards, I may step only to a cell of the same height or higher.',
    'Each ocean has its own table of marks. A cell that is marked in both is in the answer.',
    'Each cell is marked at most twice, so time and space are O(rows × columns).',
  ],
});

// 286: example 1, filled level by level. ∞ is an empty room without a number.
const INF = 2147483647, W = '█';
const RM = [
  ['∞' + W + '0∞', '∞∞∞' + W, '∞' + W + '∞' + W, '0' + W + '∞∞'],
  ['∞' + W + '01', '∞∞1' + W, '1' + W + '∞' + W, '0' + W + '∞∞'],
  ['∞' + W + '01', '221' + W, '1' + W + '2' + W, '0' + W + '∞∞'],
  ['3' + W + '01', '221' + W, '1' + W + '2' + W, '0' + W + '3∞'],
  ['3' + W + '01', '221' + W, '1' + W + '2' + W, '0' + W + '34'],
];
const WALLS = ['0,1', '1,3', '2,1', '2,3', '3,1'], GATES = ['0,2', '3,0'];
const rooms = (label, k, c = {}) => grid(label, RM[k], Object.assign({ water: WALLS, hit: GATES }, c));
const queue = (...q) => L('queue', q, 'queue');

DSA.lesson(286, {
  pic: d => [G('0 = gate, █ = wall, ∞ = empty room', d.rooms.map(row => row.map(v => ({ v: v === INF ? '∞' : v === -1 ? W : v, c: v === -1 ? 'water' : v === 0 ? 'hit' : '' }))))],
  hand: {
    ask: 'Each empty room gets the number of steps to its nearest gate. Which grid is right? Walls are −1.',
    why: 'The left column is nearer to the bottom left gate. All other rooms are nearer to the gate in the top row, because the walls close the short ways.',
    wrong: [
      [[[4, -1, 0, 1], [3, 2, 1, -1], [4, -1, 2, -1], [0, -1, 3, 4]], 'All steps are counted from the gate in the top row. The left column has a nearer gate at the bottom.'],
      [[[2, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 2, 3]], 'Some of these ways go through a wall. The top left room is not 2 steps from the gate in its row.'],
    ],
  },
  ideas: [
    {
      name: 'Search from each room', cx: ['O((r × c)²)', 'O(r × c)'],
      say: 'Start in an empty room. Look at all places 1 step away, then 2 steps, and so on, until you meet a gate. Do this for every room.',
      code: ['function wallsAndGates(rooms) {', '  const R = rooms.length, C = rooms[0].length;', '  const toGate = (i, j) => {', '    const seen = rooms.map(row => row.map(() => false));', '    let queue = [[i, j]], steps = 0; seen[i][j] = true;', '    while (queue.length) {', '      const next = [];', '      for (const [r, c] of queue) {', '        if (rooms[r][c] === 0) return steps;', '        for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {', '          if (a < 0 || b < 0 || a >= R || b >= C || seen[a][b] || rooms[a][b] === -1) continue;', '          seen[a][b] = true; next.push([a, b]);', '        }', '      }', '      queue = next; steps++;', '    }', '    return 2147483647;', '  };', '  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++)', '    if (rooms[i][j] > 0) rooms[i][j] = toGate(i, j);', '  return rooms;', '}'],
      slow: { steps: n => n * n, why: 'If there is one gate far away, almost every room walks over a large part of the grid, and all of them walk the same ways.' },
      learn: 'All rooms look for the same few gates. So start at the gates and carry the numbers to the rooms.',
    },
    {
      name: 'One gate after another', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Take the first gate and fill all rooms from it: 1, 2, 3 and so on. Then take the next gate and fill the rooms that are still empty.',
      code: ['function wallsAndGates(rooms) {', '  const INF = 2147483647, R = rooms.length, C = rooms[0].length;', '  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {', '    if (rooms[i][j] !== 0) continue;', '    const queue = [[i, j]];', '    for (const [r, c] of queue)', '      for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {', '        if (a < 0 || b < 0 || a >= R || b >= C || rooms[a][b] !== INF) continue;', '        rooms[a][b] = rooms[r][c] + 1;', '        queue.push([a, b]);', '      }', '  }', '  return rooms;', '}'],
      fails: { d: { rooms: [[INF, -1, 0, INF], [INF, INF, INF, -1], [INF, -1, INF, -1], [0, -1, INF, INF]] }, why: 'The gate in the top row comes first and fills every room, the left column too. When the second gate has its turn, no room is empty, although it is nearer to three of them.' },
      learn: 'The first number in a room may stay only if the nearest gate comes first. So no gate may run ahead of the others.',
    },
  ],
  best: { name: 'All gates together', cx: ['O(r × c)', 'O(r × c)'], steps: n => n },
  sizes: { of: 'cells', n: [100, 2500, 62500] },
  see: () => [
    { note: 'This is example 1 again, where one gate after the other went wrong. Now both gates go into the queue before anyone makes a step. The queue holds all cells with the same number, here 0.', panels: [rooms('both gates are ready', 0), queue('(0, 2)', '(3, 0)')] },
    { ask: { q: 'In the first round, each cell in the queue fills its empty neighbours. Which rooms get a 1?', right: '(1, 2), (0, 3) and (2, 0)', wrong: ['(1, 2) and (0, 3), because the first gate goes first', '(1, 2) and (2, 0), one room for each gate'] },
      note: 'Both gates make one step in the same round. The rooms they fill form the next queue. So a round is one step away from all gates, not from one of them.', panels: [rooms('after round 1', 1, { sel: ['1,2', '0,3', '2,0'] }), queue('(1, 2)', '(0, 3)', '(2, 0)')] },
    { ask: { q: 'Round 1 is over, and some rooms still hold ∞. What is sure about each of these rooms?', right: 'Every gate is at least 2 steps away', wrong: ['The nearest gate is exactly 2 steps away', 'There is a wall between it and each gate'] },
      note: 'A room beside a gate would have its 1 by now. So a room filled in round 2 is not nearer than 2. It stands beside a 1, so it is not further than 2. The number 2 is exact. The same argument works in every round.', panels: [rooms('after round 2', 2, { sel: ['2,2', '1,1', '1,0'] }), queue('(2, 2)', '(1, 1)', '(1, 0)')] },
    { ask: { q: 'In round 3, (1, 1) looks at (1, 0) on its left. Its own 2 comes from the top gate, the 2 in (1, 0) from the bottom gate. What should happen?', right: 'Leave the 2, the way over (1, 1) has 3 steps', wrong: ['Write 3, because the top gate was found first', 'Add both ways, because they meet here'] },
      note: 'This is the room that got a 3 when the top gate went alone. Now the nearer gate was there first. A room with a number is never touched again, and we do not even compare. Only (3, 2) and (0, 0) are filled in this round.', panels: [rooms('after round 3', 3, { sel: ['3,2', '0,0'], on: ['1,0'] }), queue('(3, 2)', '(0, 0)')] },
    { note: 'Round 4 fills the last room. After that, a round finds nothing new, the queue is empty, and we stop. A room that no gate can reach is never filled, so it keeps its large number, as the task wants.', panels: [rooms('after round 4', 4, { sel: ['3,3'] }), queue('(3, 3)')] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Name the large number INF, keep the size, and make an empty queue.', why: 'INF in a room means "not reached yet", so we need no table of marks.' },
    { name: 'All gates first', lines: [4, 6], what: 'Put every gate into the queue.', why: 'The search starts only after this loop. So all gates begin in the same round.' },
    { name: 'One round', lines: [7, 9], what: 'Go through the cells of this round. Collect the new ones in next.', why: 'A separate list keeps this round and the next one apart.' },
    { name: 'Only empty rooms', lines: [10, 11], what: 'Look at the four neighbours. Skip places outside, walls, gates and filled rooms.', why: 'Only an empty room holds INF, so one test covers the last three.' },
    { name: 'Write the number', lines: [12, 13], what: 'The room gets one step more than the cell we come from. It joins the next round.', why: 'The number is written at once, so no other cell can add this room again.' },
    { name: 'Next round', lines: [16, 16], what: 'The new rooms become the queue.', why: 'They all lie one step further away than the round before.' },
    { name: 'Return', lines: [18, 18], what: 'Return the filled grid.', why: 'All numbers were written into the given grid.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'Which cells start the search?', wrong: ['if (rooms[r][c] === 0 && !queue.length) queue.push([r, c]);', 'if (rooms[r][c] !== -1) queue.push([r, c]);'], why: ['Only the first gate starts. Rooms near another gate get a number that is too large, or none.', 'Empty rooms start too. They have no distance yet, so INF + 1 is written into their neighbours.'] },
      { line: 12, q: 'Which number does the new room get?', wrong: ['rooms[a][b] += 1;', 'rooms[a][b] = rooms[r][c];'], why: ['The empty room holds 2147483647, not 0. One more is not a distance.', 'The step into the room is not counted. Every room copies the 0 of its gate.'] },
      { line: 13, q: 'Who takes part in the next round?', wrong: ['next.push([r, c]);'], why: ['The old cell goes again, and the new room never does. Nothing further than 1 step from a gate is filled.'] },
    ],
  },
  say: [
    'A search from each room repeats the same ways, so I search from the gates.',
    'All gates go into the queue first. Then the search moves one step per round, from all gates together.',
    'A room that is filled in round k was not reached before, so its nearest gate is exactly k steps away. The first number is final.',
    'Each room enters the queue once, so time and space are O(rows × columns).',
  ],
});

// 127: example 1 as a graph. lab = words in the chain from hit to this word.
const WORDS = { hit: [0, 0.4], hot: [0.23, 0.4], dot: [0.56, 0.05], lot: [0.4, 0.8], dog: [0.84, 0.05], log: [0.68, 0.8], cog: [1, 0.4] };
const LINES = [['hit', 'hot'], ['hot', 'dot'], ['hot', 'lot'], ['dot', 'lot'], ['dot', 'dog'], ['lot', 'log'], ['dog', 'log'], ['dog', 'cog'], ['log', 'cog']];
const ladder = (label, lab = {}, c = {}, hot = []) => GR(label, Object.keys(WORDS).map(w => ({ id: w, v: w, x: WORDS[w][0], y: WORDS[w][1], c: Object.keys(c).filter(k => c[k].includes(w)).pop() || '', lab: lab[w] || '' })), LINES.map(([a, b]) => ({ a, b, c: hot.includes(`${a} ${b}`) ? 'on' : '' })));
const left = (...w) => L('words (not reached yet)', w);

DSA.lesson(127, {
  hand: {
    ask: 'Go from hit to cog and change one letter per step. How many words does the shortest chain have?',
    why: 'One shortest chain is hit, hot, dot, dog, cog. These are 5 words, with both ends.',
    wrong: [
      [4, 'This counts the changes. The task counts the words, so hit counts as well.'],
      [7, 'The chain hit, hot, lot, dot, dog, log, cog uses every word. It is allowed, but it is not the shortest.'],
      [0, 'This is the answer when no chain exists. hit is not in the list, but the first word does not have to be.'],
    ],
  },
  ideas: [
    {
      name: 'Take the next fit', cx: ['O(n² × L)', 'O(n)'],
      say: 'Stand on a word. Go to the first unused word in the list that differs in one letter. Go on until you stand on the last word.',
      code: ['function ladderLength(beginWord, endWord, wordList) {', '  const near = (a, b) => [...a].filter((ch, i) => ch !== b[i]).length === 1;', '  const used = new Set([beginWord]);', '  let word = beginWord;', '  while (word !== endWord) {', '    word = wordList.find(w => !used.has(w) && near(word, w));', '    if (!word) return 0;', '    used.add(word);', '  }', '  return used.size;', '}'],
      fails: { d: { begin: 'hit', end: 'cog', list: ['hot', 'dot', 'dog', 'lot', 'log', 'cog'] }, why: 'From dog, the walk takes log, because log stands before cog in the list. From log it takes lot for the same reason. All neighbours of lot are used, so the walk is stuck and returns 0.' },
      learn: 'One walk cannot know which word is the right one. We must follow all of them, step by step together.',
    },
    {
      name: 'Compare with the list', cx: ['O(n² × L)', 'O(n)'],
      say: 'Take all words 1 step away, then all words 2 steps away, and so on. To find the next words, compare each word with every word that is left.',
      code: ['function ladderLength(beginWord, endWord, wordList) {', '  const near = (a, b) => [...a].filter((ch, i) => ch !== b[i]).length === 1;', '  let rest = wordList.filter(w => w !== beginWord);', '  let queue = [beginWord], steps = 1;', '  while (queue.length) {', '    if (queue.includes(endWord)) return steps;', '    const next = rest.filter(w => queue.some(q => near(q, w)));', '    rest = rest.filter(w => !next.includes(w));', '    queue = next; steps++;', '  }', '  return 0;', '}'],
      slow: { steps: n => n * n, why: 'Each word is compared with thousands of others, and few of them are neighbours. The best answer makes 130 tries for each word of 5 letters. For 10 words comparing is cheaper. For 5000 it needs up to 5000 comparisons for each word.' },
      learn: 'Going level by level is right. Only the search for neighbours is slow, and a word has few possible neighbours.',
    },
  ],
  best: { name: 'Levels and 26 letters', cx: ['O(n × L² × 26)', 'O(n × L)'], steps: n => 130 * n },
  sizes: { of: 'words', n: [10, 1000, 5000] },
  see: () => [
    { note: 'Each word is a node. A line joins two words that differ in one letter. A chain is now a way from hit to cog, and we want the one with the fewest nodes. The number under a word says how many words the chain has up to there. We call it steps.', panels: [ladder('example 1 as a graph', { hit: 1 }, { on: ['hit'] }), L('queue', ['hit'], 'queue')] },
    { ask: { q: 'Round 1 goes from hit to hot, so hot gets a 2. Which words does round 2 reach?', right: 'dot and lot', wrong: ['dot, dog and cog', 'Only dot, the first fit in the list'] },
      note: 'A round makes one step from every word in the queue. It does not run ahead on one way. So all words with the same number are found in the same round, and they form the next queue.', panels: [ladder('after round 2', { hit: 1, hot: 2, dot: 3, lot: 3 }, { pre: ['hit', 'hot'], sel: ['dot', 'lot'] }), L('queue', ['dot', 'lot'], 'queue'), left('dog', 'log', 'cog')] },
    { ask: { q: 'Round 3 takes dot first. Its neighbour lot has a 3 already. Why may dot leave it alone?', right: 'The chain over dot to lot has 4 words', wrong: ['lot cannot be on a shortest chain', 'dot and lot differ in more than one letter'] },
      note: 'The first time we reach a word is by the shortest chain. A later visit can never be shorter. So a word leaves the set words in the moment we reach it. dot now finds only dog.', panels: [ladder('dot is taken: only dog is new', { hit: 1, hot: 2, dot: 3, lot: 3, dog: 4 }, { pre: ['hit', 'hot'], on: ['dot'], sel: ['dog', 'lot'] }, ['dot dog']), L('next', ['dog']), left('log', 'cog')] },
    { ask: { q: 'lot adds log. Then round 4 takes dog and finds cog, so cog gets a 5. Why can no chain to cog have 4 words?', right: 'Then cog would have been found in round 3', wrong: ['Three letters change, and the two ends are added', 'dog and log both lead to cog'] },
      note: 'After round 3 every word that a chain of 4 words can reach has its number. cog had none. So its chain needs at least 5 words, and we have one with 5. The code returns 5 when it takes cog out of the queue.', panels: [ladder('the first visit to cog', { hit: 1, hot: 2, dot: 3, lot: 3, dog: 4, log: 4, cog: 5 }, { pre: ['hit', 'hot', 'dot', 'lot'], sel: ['dog', 'log'], hit: ['cog'] }, ['hit hot', 'hot dot', 'dot dog', 'dog cog'])] },
    { ask: { q: 'Nobody gives us the lines. How can dot find its neighbours without looking at every word in the list?', right: 'Make each word that is one letter away and ask the set', wrong: ['Sort the list, so that neighbours stand side by side', 'Look only at words that start with the same letter'] },
      note: 'Put each letter from a to z into each place of dot. That makes 3 × 26 = 78 tries, and a set answers each one at once. hot and lot are among the tries, but they have left the set, so only dog is new. The number of tries does not grow with the list.', panels: [G('all tries for dot', [['?ot', 26, 'none'], ['d?t', 26, 'none'], ['do?', 26, 'dog']].map((r, i) => r.map((v, k) => ({ v, c: i === 2 && k === 2 ? 'hit' : '' }))), { ch: ['try', 'letters', 'in words'] }), left('dog', 'log', 'cog')] },
  ],
  parts: [
    { name: 'Words not reached', lines: [2, 4], what: 'Put the list into a set. Return 0 if endWord is not in it. Take beginWord out.', why: 'A set answers "is this word there?" at once. beginWord is reached already.' },
    { name: 'The first level', lines: [5, 5], what: 'The queue holds beginWord, and steps is 1.', why: 'The first word counts as a word of the chain.' },
    { name: 'Take one level', lines: [6, 9], what: 'Go through all words of this level. If one is endWord, return steps.', why: 'All words in this queue have chains of exactly this length.' },
    { name: 'Make the neighbours', lines: [10, 12], what: 'For each place in the word, try each letter from a to z.', why: 'Codes 97 to 122 are the letters a to z. Every possible neighbour is among these tries.' },
    { name: 'Keep real words', lines: [13, 13], what: 'If the try is in the set, take it out and put it into next.', why: 'Taking it out at once stops other words of this level from adding it again.' },
    { name: 'One level deeper', lines: [17, 17], what: 'next becomes the queue, and steps grows by 1.', why: 'steps grows once per level, not once per word.' },
    { name: 'No chain', lines: [19, 19], what: 'Return 0 when a level is empty.', why: 'Then everything that can be reached was seen, and endWord was not there.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When is the answer 0 before we even start?', wrong: ['if (!words.has(beginWord)) return 0;'], why: ['beginWord does not have to be in the list. This throws away chains that exist.'] },
      { line: 5, q: 'What are the values at the start?', wrong: ['let queue = [beginWord], steps = 0;'], why: ['This counts the changes between the words. The task counts the words, so the answer is 1 too small.'] },
      { line: 13, q: 'The new word cand is in the set. What now?', wrong: ['if (words.has(cand)) { words.delete(cand); queue.push(cand); }'], why: ['The loop then goes on with the new words in the same round. The levels are mixed, and steps stays 1.'] },
      { line: 17, q: 'A level is finished. What changes?', wrong: ['queue = next; steps += next.length;'], why: ['This counts all words that were reached. A chain takes only one word from each level.'] },
    ],
  },
  say: [
    'Each word is a node, and two words are joined if they differ in one letter. I look for the shortest way.',
    'I search level by level. The first time I reach endWord, no shorter chain can exist, because all shorter chains were tried before.',
    'I do not compare all pairs. For each word I try 26 letters in each place and ask a set.',
    'A word leaves the set when I reach it, so it enters the queue only once.',
    'With n words of length L that is O(n × L² × 26) time, because building one try costs L.',
  ],
});
})();
