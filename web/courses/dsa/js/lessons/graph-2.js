// Full lessons for js/problems/graph-2.js: breadth-first search for the fewest steps. See section 3d of the dsa-course skill.
(() => {
// A cell that is written as text: '0,2'. The pictures use it to look up a colour or a number for one cell.
const id = (r, c) => `${r},${c}`;
// A row or list of cells for the queue pictures: [[0, 2], [1, 1]] -> '(0, 2)', '(1, 1)'.
const spots = list => list.map(([r, c]) => `(${r}, ${c})`);

// ---- 994. The box: a number is the minute in which the orange rotted, a dot is a fresh orange. `now` = rotted in the last minute.
const box = (label, rows, now = []) => G(label, rows.map((row, r) => row.map((v, c) => ({
  v: v === null ? '' : v, c: v === null ? 'water' : now.includes(id(r, c)) ? 'on' : v === '•' ? '' : 'bad' }))));
const Z = null, o = '•';

DSA.lesson(994, {
  call: (f, d) => f(d.g),
  hand: {
    preset: 2,
    ask: '2 is a rotten orange, 1 is a fresh one and 0 is an empty cell. After how many minutes is no orange fresh?',
    why: 'The right side is done after 2 minutes. On the left the rot goes down to (1, 0), then (2, 0), then (2, 1). That is minute 3, and nothing is fresh any more.',
    wrong: [
      [5, 'This adds 3 minutes for the left side and 2 for the right side. Both sides rot at the same time, so only the longer time counts.'],
      [4, 'This adds a minute after the last orange has rotted. In minute 4 nothing happens, so it does not count.'],
    ],
  },
  ideas: [
    {
      name: 'Walk over the box', cx: ['O((r × c)²)', 'O(1)'],
      say: 'One walk over the grid is one minute. When you see a rotten orange, rot its fresh neighbours. Stop when a walk changes nothing.',
      code: ['function orangesRotting(g) {', '  let minutes = 0, changed = true;', '  while (changed) {', '    changed = false;', '    for (let r = 0; r < g.length; r++)', '      for (let c = 0; c < g[0].length; c++) {', '        if (g[r][c] !== 2) continue;', '        for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]])', '          if (g[a]?.[b] === 1) { g[a][b] = 2; changed = true; }', '      }', '    if (changed) minutes++;', '  }', '  return g.some(row => row.includes(1)) ? -1 : minutes;', '}'],
      fails: { d: { g: [[2, 1, 1], [1, 1, 0], [0, 1, 1]] }, why: 'The walk rots (0, 1) and comes to that cell a moment later. It takes it for an old rotten orange, so it rots the next ones too. The whole box is rotten after one walk.' },
      learn: 'An orange that rots in this minute must wait until the next minute.',
    },
    {
      name: 'Collect, then change', cx: ['O((r × c)²)', 'O(r × c)'],
      say: 'In each minute, first only collect the fresh oranges that have a rotten neighbour. Change them after the walk.',
      code: ['function orangesRotting(g) {', '  const rotten = (r, c) => g[r]?.[c] === 2;', '  for (let minutes = 0; ; minutes++) {', '    const hit = [];', '    g.forEach((row, r) => row.forEach((v, c) => {', '      const near = rotten(r + 1, c) || rotten(r - 1, c) || rotten(r, c + 1) || rotten(r, c - 1);', '      if (v === 1 && near) hit.push([r, c]);', '    }));', '    if (!hit.length) return g.some(row => row.includes(1)) ? -1 : minutes;', '    for (const [r, c] of hit) g[r][c] = 2;', '  }', '}'],
      slow: { steps: n => n * n / 2, why: 'Every minute walks over the whole box. If the oranges lie in one long winding line, there are about half as many minutes as cells.' },
      learn: 'Only the oranges that rotted in the last minute can rot new ones. So keep a list of just these.',
    },
  ],
  best: { name: 'One round per minute', cx: ['O(r × c)', 'O(r × c)'], steps: n => n },
  sizes: { of: 'cells', n: [10, 50, 100] },
  see: () => {
    const lab = 'another box: number = minute it rotted, • = fresh';
    return [
      { ask: { q: 'The two rotten oranges have a 0. Look at (0, 2), the third cell of the first row. When does it rot?', right: 'In minute 1', wrong: ['In minute 2', 'In minute 3'], show: [box(lab, [[0, o, o, 0], [o, Z, o, Z], [o, o, Z, o]])] },
        note: 'It is two steps from the left source, but only one from the right source. The nearest one decides. So all rotten oranges must start together: both go into the list q before the first minute. We also count the fresh oranges: fresh is 7.',
        panels: [box(lab, [[0, o, o, 0], [o, Z, o, Z], [o, o, Z, o]], ['0,0', '0,3']), L('q: spreads in this minute', spots([[0, 0], [0, 3]]), 'queue')] },
      { ask: { q: 'In minute 1 the orange at (1, 0) rots. What if we add it to q at once, while we still walk over q?', right: '(2, 0) would rot in minute 1 too', wrong: ['It would be counted as fresh twice', 'Nothing, the result is the same'] },
        note: 'So new rotten oranges go into a second list, next. When q is done, the minute is over: next becomes the new q, and minutes goes up to 1. Three oranges have rotted, so fresh is 4.',
        panels: [box(lab, [[0, 1, 1, 0], [1, Z, o, Z], [o, o, Z, o]], ['1,0', '0,1', '0,2']), L('the new q', spots([[1, 0], [0, 1], [0, 2]]), 'queue')] },
      { note: 'Minute 2 looks only at these three oranges, not at the whole box. They rot (2, 0) and (1, 2). Each orange is in q for one minute only, and this is why the method is fast. fresh is 2.',
        panels: [box(lab, [[0, 1, 1, 0], [1, Z, 2, Z], [2, o, Z, o]], ['2,0', '1,2']), L('the new q', spots([[2, 0], [1, 2]]), 'queue')] },
      { note: 'Minute 3 rots (2, 1). fresh is 1: only the orange at (2, 3) is left. It has empty cells on its left and above it.',
        panels: [box(lab, [[0, 1, 1, 0], [1, Z, 2, Z], [2, 3, Z, o]], ['2,1']), L('the new q', spots([[2, 1]]), 'queue')] },
      { ask: { q: '(2, 1) has no fresh neighbour. How will the code notice that the orange at (2, 3) can never rot?', right: 'q becomes empty while fresh is still 1', wrong: ['There is an empty cell beside the orange', 'minutes becomes larger than the number of rows'] },
        note: 'The next round finds nothing, so q is empty. Nobody is left who could spread the rot, but fresh is 1. So the answer is −1. We never search for the lost orange: the count shows that one is missing.',
        panels: [box(lab, [[0, 1, 1, 0], [1, Z, 2, Z], [2, 3, Z, o]], ['2,3']), L('q', [], 'queue')] },
      { ask: { q: 'Now take the same box without the orange at (2, 3). After minute 3 fresh is 0, but q still holds (2, 1). What would one more round do?', right: 'Rot nothing, but still add a minute', wrong: ['Rot nothing and leave minutes at 3', 'Empty q, which makes the answer −1'] },
        note: 'Then the answer would be 4 instead of 3. So the loop needs two conditions: somebody can spread (q is not empty), and somebody is still fresh.',
        panels: [box('without the lost orange', [[0, 1, 1, 0], [1, Z, 2, Z], [2, 3, Z, Z]], ['2,1']), L('q', spots([[2, 1]]), 'queue')] },
    ];
  },
  parts: [
    { name: 'Start', lines: [2, 2], what: 'Put every rotten orange into q. Count the fresh ones.', why: 'All sources start in minute 0. The count will tell us later if an orange was missed.' },
    { name: 'One round', lines: [3, 4], what: 'Go on while q has oranges and some orange is fresh. Each round gets an empty list next.', why: 'Without the second condition, the oranges that rotted last would add a minute in which nothing happens.' },
    { name: 'Spread', lines: [5, 7], what: 'Look at the four neighbours of each orange in q. Rot the fresh ones, count them and put them into next.', why: 'The cell becomes 2 at once, so a second neighbour cannot count the same orange again.' },
    { name: 'Next minute', lines: [8, 8], what: 'next becomes q, and one minute is over.', why: 'Only here do the new rotten oranges begin to spread.' },
    { name: 'Answer', lines: [10, 10], what: 'Return −1 if an orange is still fresh, else the minutes.', why: 'A fresh orange at the end has no way to any rotten one.' },
    { name: 'Two helpers', lines: [12, 17], what: 'cells lists all places with one value. neighbours gives the up to four cells around a place.', why: 'The filter keeps us inside the grid, so the main loop needs no border tests.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do the rounds go on?', wrong: ['while (q.length) {', 'while (fresh) {'], why: ['The oranges that rotted last get a round of their own. It rots nothing but adds a minute.', 'If one orange can never be reached, fresh never becomes 0 and the loop never ends.'] },
      { line: 7, q: 'What happens to a fresh neighbour?', wrong: ['if (g[a][b] === 1) { g[a][b] = 2; fresh--; q.push([a, b]); }', 'if (g[a][b] !== 2) { g[a][b] = 2; fresh--; next.push([a, b]); }'], why: ['The loop over q then reaches the new orange in the same minute. The rot runs through the whole box in minute 1.', 'This also takes empty cells. They count as fresh oranges, and the rot walks through the gaps.'] },
      { line: 10, q: 'What is the answer after the last round?', wrong: ['return minutes;', 'return q.length ? -1 : minutes;'], why: ['An orange without any way to a rotten one is not noticed.', 'q normally still holds the oranges that rotted last. That is no sign of a lost orange.'] },
    ],
  },
  say: [
    'All rotten oranges spread at the same time, so I put all of them into the queue before I start.',
    'I work in rounds. One round is one minute, and the oranges that rot in it wait for the next round.',
    'I count the fresh oranges first and lower the count for each one that rots. I stop when it is 0 or when the queue is empty.',
    'If some are still fresh at the end, nothing can reach them, so I return −1. Each cell enters the queue once: O(rows × columns) time and space.',
  ],
});

// ---- 1926. A maze with the entrance on the border, a cell with two neighbours in the same round, and two exits.
const MAZE = ['+++++', 'E..++', '+....', '++.++'];
const maze = (label, steps = {}, cls = {}) => G(label, MAZE.map((row, r) => row.split('').map((v, c) => {
  const k = id(r, c); return { v: v === '.' ? (k in steps ? steps[k] : '') : v, c: cls[k] || (v === '+' ? 'out' : v === 'E' || k in steps ? 'pre' : '') }; })));

DSA.lesson(1926, {
  hand: {
    preset: 2,
    ask: 'You stand on [1, 0], at the left end of the open row. How many steps is it to the nearest exit?',
    why: 'The entrance lies on the border, but it never counts as an exit. The other end of the row, [1, 2], is on the border too. It is 2 steps away.',
    wrong: [
      [0, 'This takes the entrance itself as the exit. The task says that it never counts.'],
      [3, 'This adds a step out of the maze. You are done as soon as you stand on the open border cell.'],
    ],
  },
  ideas: [
    {
      name: 'Test every cell we take', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Go outward from the entrance, round by round. Take each cell of the round. If it lies on the border, return the number of steps.',
      code: ['function nearestExit(maze, entrance) {', '  const rows = maze.length, cols = maze[0].length;', '  let level = [entrance], steps = 0;', "  maze[entrance[0]][entrance[1]] = '+';", '  while (level.length) {', '    const next = [];', '    for (const [r, c] of level) {', '      if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) return steps;', '      for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]])', "        if (maze[nr]?.[nc] === '.') { maze[nr][nc] = '+'; next.push([nr, nc]); }", '    }', '    level = next; steps++;', '  }', '  return -1;', '}'],
      fails: { d: { maze: ['+++', '...', '+++'], entrance: [1, 0] }, why: 'The entrance is the first cell we take. It lies on the border, so the code returns 0 before it has made a single step.' },
      learn: 'Test a cell in the moment we step onto it. We start on the entrance, so it does not get this test.',
    },
    {
      name: 'Mark when we take it', cx: ['O(2ᵏ), k = steps', 'O(2ᵏ)'],
      say: 'Now test each new cell when we find it. Write a wall into a cell when we take it from the list, so that nobody goes back to it.',
      code: ['function nearestExit(maze, entrance) {', '  const rows = maze.length, cols = maze[0].length;', '  let level = [entrance], steps = 0;', '  while (level.length) {', '    const next = [];', '    steps++;', '    for (const [r, c] of level) {', "      maze[r][c] = '+';", '      for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {', "        if (maze[nr]?.[nc] !== '.') continue;", '        if (nr === 0 || nc === 0 || nr === rows - 1 || nc === cols - 1) return steps;', '        next.push([nr, nc]);', '      }', '    }', '    level = next;', '  }', '  return -1;', '}'],
      slow: { steps: n => 4 * 2 ** n - 4 * n - 3, why: 'Between finding a cell and taking it, other cells find it again. In an open maze the list almost doubles in every round. An exit can be 49 steps away, and then the list fits into no computer.' },
      learn: 'Mark a cell in the moment we find it. Then it stands in the list only once.',
    },
  ],
  best: { name: 'Mark when we find it', cx: ['O(r × c)', 'O(r × c)'], steps: n => 2 * n * (n - 1) + 1 },
  sizes: { of: 'steps to the exit', n: [5, 10, 20] },
  see: () => [
    { ask: { q: 'E is the entrance, + is a wall, and empty cells are open. How many exits does this maze have?', right: '2', wrong: ['1', '3'], show: [maze('another maze')] },
      note: 'The open border cells are (2, 4) and (3, 2). E is on the border as well, but it does not count. We want the exit that is fewer steps away.', panels: [maze('the two exits', {}, { '2,4': 'hit', '3,2': 'hit', '1,0': 'on' })] },
    { ask: { q: 'Before the first step we write a wall into E. What could go wrong without it?', right: 'From (1, 1) we step back onto E and take it for an exit', wrong: ['We could walk from E out of the maze on the left side', 'The first round would not find the open cell (1, 1)'] },
      note: 'So E is closed first. Then round 1 begins: steps becomes 1, and the only cell we find is (1, 1). Every found cell becomes a wall too. Here we draw the steps instead, so that you can follow.', panels: [maze('after round 1', { '1,1': 1 }, { '1,1': 'on' }), L('level', spots([[1, 1]]))] },
    { note: 'Round 2: steps is 2. From (1, 1) we find (2, 1) and (1, 2). They are collected in the list next, which becomes the new level. All cells in one level are equally far from E.', panels: [maze('after round 2', { '1,1': 1, '2,1': 2, '1,2': 2 }, { '2,1': 'on', '1,2': 'on' }), L('level', spots([[2, 1], [1, 2]]))] },
    { ask: { q: 'Round 3. (2, 1) and (1, 2) both lie beside (2, 2). How often does (2, 2) go into next?', right: 'Once: (2, 1) finds it and closes it', wrong: ['Twice: each neighbour adds it', 'Once: (1, 2) is a dead end'] },
      note: 'When (1, 2) has its turn, it already sees a wall there. If we closed (2, 2) only when we take it from the list, there would be two copies. Each copy would search again.', panels: [maze('after round 3', { '1,1': 1, '2,1': 2, '1,2': 2, '2,2': 3 }, { '2,2': 'on' }), L('level', spots([[2, 2]]))] },
    { ask: { q: 'Round 4. From (2, 2) we step down onto (3, 2), a border cell. Why may we return 4 at once?', right: 'All cells within 3 steps were tested before', wrong: ['The other exit (2, 4) cannot be reached from E', 'Going down is always shorter than going right'] },
      note: 'An exit with fewer steps would have been found in an earlier round. The other exit, (2, 4), needs 5 steps. If the level ever became empty without an exit, the answer would be −1.', panels: [maze('the first exit we step onto', { '1,1': 1, '2,1': 2, '1,2': 2, '2,2': 3, '3,2': 4 }, { '3,2': 'hit' })] },
  ],
  parts: [
    { name: 'Size and directions', lines: [2, 3], what: 'Keep the size of the maze and the four possible steps.', why: 'The size is needed twice: to stay inside, and to know the border.' },
    { name: 'Close the entrance', lines: [4, 5], what: 'The first level is the entrance with 0 steps. Write a wall into it.', why: 'Nobody can step onto it again, so it can never be taken for an exit.' },
    { name: 'Start a round', lines: [6, 8], what: 'Add 1 to steps and open an empty list for the next level.', why: 'Every cell found in this round is one step further than the level we stand on.' },
    { name: 'Look around', lines: [9, 13], what: 'Take the four neighbours of each cell. Skip those outside the maze, walls and cells already found.', why: 'A found cell looks like a wall, so one test covers both.' },
    { name: 'Is it an exit?', lines: [14, 14], what: 'If the new cell lies on the border, return steps.', why: 'The rounds go outward, so the first exit is the nearest.' },
    { name: 'Mark and keep', lines: [15, 16], what: 'Write a wall into the new cell at once, then put it into next.', why: 'Another cell of this round can no longer add it a second time.' },
    { name: 'Go on or give up', lines: [19, 21], what: 'next becomes the level. When a level is empty, return −1.', why: 'An empty level means that every cell we can reach was tested.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'A new round starts. How does steps change?', wrong: ['steps += level.length;'], why: ['This counts the cells we visit. All cells of one round are the same number of steps away.'] },
      { line: 14, q: 'When have we found an exit?', wrong: ['if (nr === 0 || nc === 0 || nr === rows || nc === cols) return steps;', 'if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) return steps;'], why: ['The last row is rows - 1 and the last column is cols - 1. Exits at the bottom and on the right are missed.', 'This tests the cell we come from. In the first round that is the entrance, which never counts. And an exit without a way on is missed.'] },
      { line: 16, q: 'Where does the new cell go?', wrong: ['level.push([nr, nc]);', 'next.push([r, c]);'], why: ['The loop over level then runs on into the new cells in the same round. Far cells also get the step number 1.', 'This keeps the old cell and loses the new one. The search never gets further than one step.'] },
    ],
  },
  say: [
    'All steps cost the same, so I go outward from the entrance, one round per step.',
    'An exit is an open border cell that I step onto. The entrance is closed before I start, so it never gets this test.',
    'I mark a cell when I find it, not when I take it from the list. So two neighbours cannot add it twice.',
    'The first exit I step onto is the nearest, because all nearer cells were tested in earlier rounds.',
    'Each cell is found once: O(rows × columns) time and space.',
  ],
});

// ---- 1091. A path that must also step down and to the left. A number is the count of cells on the way.
const BIN = [[0, 0, 0, 0], [1, 1, 1, 0], [1, 1, 0, 1], [1, 1, 1, 0]];
const dist = (label, num = {}, cls = {}) => G(label, BIN.map((row, r) => row.map((v, c) => {
  const k = id(r, c); return { v: v ? '■' : num[k] || 0, c: cls[k] || (v ? 'out' : num[k] ? 'pre' : '') }; })));

DSA.lesson(1091, {
  hand: {
    ask: 'Go from the top left to the bottom right through the zeros, in any of 8 directions. How many cells does the shortest path have?',
    why: 'Take (0, 0), (0, 1), (1, 2) and (2, 2). That is 4 cells. With 3 cells you would have to go through the middle, which is blocked.',
    wrong: [
      [3, 'This counts the steps between the cells. The task counts the cells, and the first cell is one of them.'],
      [5, 'This goes round the corner at (0, 2). The step from (0, 1) to (1, 2) is diagonal, and diagonal steps are allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Fill a table once', cx: ['O(n²)', 'O(n²)'],
      say: 'The goal is down and to the right. So go row by row. Each free cell takes the smallest value from the left, above and above left, plus 1.',
      code: ['function shortestPathBinaryMatrix(grid) {', '  const n = grid.length, len = grid.map(row => row.map(() => Infinity));', '  for (let r = 0; r < n; r++)', '    for (let c = 0; c < n; c++) {', '      if (grid[r][c] === 1) continue;', '      if (r === 0 && c === 0) { len[r][c] = 1; continue; }', '      const left = len[r][c - 1] ?? Infinity, up = len[r - 1]?.[c] ?? Infinity;', '      const corner = len[r - 1]?.[c - 1] ?? Infinity;', '      len[r][c] = Math.min(left, up, corner) + 1;', '    }', '  const end = len[n - 1][n - 1];', '  return end === Infinity ? -1 : end;', '}'],
      fails: { d: { grid: BIN }, why: 'The only path goes from (1, 3) down and to the left to (2, 2). The table fills (2, 2) without looking at the cell above it on the right, so it finds no path at all.' },
      learn: 'A path may turn in any of the 8 directions, so one walk from top to bottom is not enough.',
    },
    {
      name: 'Fill until it is quiet', cx: ['O(n⁴)', 'O(n²)'],
      say: 'Look at all 8 neighbours, and walk over the whole grid again and again. Stop when no value gets smaller.',
      code: ['function shortestPathBinaryMatrix(grid) {', '  const n = grid.length, len = grid.map(row => row.map(() => Infinity));', '  if (grid[0][0] === 0) len[0][0] = 1;', '  for (let changed = true; changed;) {', '    changed = false;', '    for (let r = 0; r < n; r++)', '      for (let c = 0; c < n; c++) {', '        if (grid[r][c] === 1) continue;', '        for (let a = r - 1; a <= r + 1; a++)', '          for (let b = c - 1; b <= c + 1; b++) {', '            const via = (len[a]?.[b] ?? Infinity) + 1;', '            if (via < len[r][c]) { len[r][c] = via; changed = true; }', '          }', '      }', '  }', '  const end = len[n - 1][n - 1];', '  return end === Infinity ? -1 : end;', '}'],
      slow: { steps: n => n ** 4 / 4, why: 'Where a path runs to the left, one walk moves it on by only one cell. A long winding path needs about n² / 4 walks over n² cells.' },
      learn: 'Take the cells in the order of their distance. Then every value is right the first time.',
    },
  ],
  best: { name: 'Queue in 8 directions', cx: ['O(n²)', 'O(n²)'], steps: n => n * n },
  sizes: { of: 'rows', n: [8, 20, 100] },
  see: () => {
    const lab = 'dist: cells on the way, 0 = not reached';
    return [
      { ask: { q: 'dist will hold the length of the way to each cell, and 0 means not reached yet. What do we write into the start cell?', right: '1, because the path counts cells', wrong: ['0, because we have not moved yet', '1, because one step is coming next'], show: [dist(lab)] },
        note: 'The way to the start has one cell: the start itself. A 0 would also be read as "not reached yet". A cell with ■ is blocked. The start goes into the queue.', panels: [dist(lab, { '0,0': 1 }, { '0,0': 'on' }), L('queue', spots([[0, 0]]), 'queue')] },
      { ask: { q: 'To visit all neighbours, dr and dc both run from −1 to 1. That makes 9 pairs, but there are 8 neighbours. What about the pair 0, 0?', right: 'It is the cell itself. dist is not 0 there, so it is skipped', wrong: ['It needs a test of its own, else the cell is added again and again', 'It is the start cell, which we may visit twice'] },
        note: 'Each pair is one step: dr changes the row, dc changes the column. The pair 0, 0 stays on the cell we stand on. That cell has its value already, so the test for "not reached yet" also covers this case.',
        panels: [G('dr and dc around one cell', [-1, 0, 1].map(r => [-1, 0, 1].map(c => ({ v: `${r}, ${c}`.replace(/-/g, '−'), c: r || c ? 'sel' : 'on' }))))] },
      { note: 'Some steps later (0, 2) leaves the queue with 3. It gives 3 + 1 to its free neighbours: (0, 3) on its right and (1, 3) by a diagonal step. Both go into the queue.', panels: [dist(lab, { '0,0': 1, '0,1': 2, '0,2': 3, '0,3': 4, '1,3': 4 }, { '0,2': 'on', '0,3': 'r2', '1,3': 'r2' }), L('queue', spots([[0, 3], [1, 3]]), 'queue')] },
      { ask: { q: 'Now (0, 3) leaves the queue with 4. Its neighbour (1, 3) holds 4 already. What happens to (1, 3)?', right: 'Nothing, this way would have 5 cells', wrong: ['It becomes 5, the newer value', 'It keeps 4 but goes into the queue again'] },
        note: 'The queue hands out all cells with 3, then all with 4, then all with 5. So the first value a cell gets comes from its nearest neighbour. No later way can be shorter.', panels: [dist(lab, { '0,0': 1, '0,1': 2, '0,2': 3, '0,3': 4, '1,3': 4 }, { '0,3': 'on', '1,3': 'hit' }), L('queue', spots([[1, 3]]), 'queue')] },
      { ask: { q: '(1, 3) is next. The cells on its left and below it are blocked. What does (2, 2) get?', right: '5, a diagonal step is one step', wrong: ['6, a diagonal step counts twice', 'Nothing, the blocked cells close the corner'] },
        note: 'Only the cell we step onto must be free. The cells beside a diagonal step do not matter. This is also the step to the left that the table could not see.', panels: [dist(lab, { '0,0': 1, '0,1': 2, '0,2': 3, '0,3': 4, '1,3': 4, '2,2': 5 }, { '1,3': 'on', '2,2': 'r2' }), L('queue', spots([[2, 2]]), 'queue')] },
      { note: 'From (2, 2) one more diagonal step reaches the last cell with 6. When it leaves the queue, we return 6. If the queue became empty before that, there would be no path and the answer would be −1.', panels: [dist(lab, { '0,0': 1, '0,1': 2, '0,2': 3, '0,3': 4, '1,3': 4, '2,2': 5, '3,3': 6 }, { '3,3': 'hit' })] },
    ];
  },
  parts: [
    { name: 'Check both ends', lines: [2, 3], what: 'If the first or the last cell is blocked, return −1.', why: 'The search never tests the cell it starts on, so we do it here.' },
    { name: 'Start', lines: [4, 6], what: 'Fill dist with 0. The start gets 1 and goes into the queue.', why: 'dist does two jobs: it holds the length, and it shows which cells are reached.' },
    { name: 'Take the next cell', lines: [7, 9], what: 'head walks along the queue. If the cell is the last corner, return its value.', why: 'Cells come out in the order of their distance, so this value is the smallest.' },
    { name: 'Eight directions', lines: [10, 12], what: 'Two small loops make every pair of dr and dc.', why: 'This is shorter than a list of eight pairs, and none can be forgotten.' },
    { name: 'Skip', lines: [13, 14], what: 'Skip cells outside the grid, blocked cells and cells that have a value.', why: 'A cell with a value was reached by a way that is at least as short.' },
    { name: 'Reach a cell', lines: [15, 16], what: 'Its length is one more than the length of the cell we stand on. Then it joins the queue.', why: 'The value is written before the cell waits in the queue, so nobody adds it a second time.' },
    { name: 'No path', lines: [20, 20], what: 'Return −1 when the queue runs out.', why: 'Every cell that can be reached was in it, and the last corner was not.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which value does the start cell get?', wrong: ['dist[0][0] = 0;'], why: ['This counts the steps. The task counts the cells, so every length comes out one too small.'] },
      { line: 14, q: 'Which cells inside the grid do we skip?', wrong: ['if (dist[nr][nc] !== 0) continue;', 'if (grid[nr][nc] === 1 || grid[r][nc] === 1 || dist[nr][nc] !== 0) continue;'], why: ['This never looks at the grid. The path then goes straight through blocked cells and comes out too short.', 'This closes a diagonal step when a cell beside it is blocked. The task allows such a step.'] },
      { line: 15, q: 'What is the length of the way to the new cell?', wrong: ['dist[nr][nc] = dist[r][c] + Math.abs(dr) + Math.abs(dc);', 'dist[nr][nc] = queue.length + 1;'], why: ['A diagonal step would count as 2. It adds only one cell to the path.', 'This counts all cells found so far, also those that are not on this path.'] },
    ],
  },
  say: [
    'Every step costs the same, so I use a queue and visit the cells in the order of their distance.',
    'There are eight neighbours. Two loops from −1 to 1 give them all, and the cell itself is skipped because it has a value.',
    'The answer counts cells, not steps, so the start has distance 1. Then 0 can mean not reached yet.',
    'The first value of a cell is the shortest one, so each cell enters the queue once. That is O(n²) time and space.',
  ],
});

// ---- 909. The board with its square numbers. J maps the start of a snake or ladder to its end.
const squareAt = (n, r, c) => { const up = n - 1 - r; return up * n + (up % 2 === 0 ? c : n - 1 - c) + 1; };
const board = (label, n, text, cls = () => '', heads = false) => G(label, Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => { const s = squareAt(n, r, c); return { v: text(s), c: cls(s) }; })),
  heads ? { rh: Array.from({ length: n }, (_, i) => i), ch: Array.from({ length: n }, (_, i) => i) } : {});
const J = { 3: 9, 8: 16, 9: 5 }, jumpText = s => (J[s] ? `${s}→${J[s]}` : s);
const rolls = (label, known) => board(label, 4, s => (s in known ? known[s] : '·'), s => (s in known ? 'pre' : ''));

DSA.lesson(909, {
  pic: d => [board('the squares; a→b is a snake or ladder from a to b', d.board.length, s => { const n = d.board.length; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (squareAt(n, r, c) === s) return d.board[r][c] === -1 ? s : `${s}→${d.board[r][c]}`; return s; })],
  hand: {
    ask: 'You stand on square 1 and choose each roll yourself, from 1 to 6. How many rolls do you need to reach square 16?',
    why: 'Roll 5 and land on 6. The ladder takes you to 15. Then roll 1 and you are on 16. That makes 2 rolls.',
    wrong: [
      [3, 'This counts the ladder as a roll of its own. The ladder is part of the roll that ends on it, so it is free.'],
      [1, 'One roll takes you to 15 at best, by the ladder on 6. The last step to 16 needs a second roll.'],
    ],
  },
  ideas: [
    {
      name: 'Go as far as you can', cx: ['O(n²)', 'O(1)'],
      say: 'In every turn, look at the six squares you can roll to. Take the roll that ends on the highest square.',
      code: ['function snakesAndLadders(board) {', '  const n = board.length, last = n * n;', '  const jump = sq => {                    // what the board holds at square sq, explained below', '    const r = Math.floor((sq - 1) / n), c = (sq - 1) % n;', '    return board[n - 1 - r][r % 2 === 0 ? c : n - 1 - c];', '  };', '  let sq = 1;', '  for (let rolls = 1; rolls <= last; rolls++) {', '    let best = 0;', '    for (let next = sq + 1; next <= Math.min(sq + 6, last); next++)', '      best = Math.max(best, jump(next) === -1 ? next : jump(next));', '    if (best === last) return rolls;', '    sq = best;', '  }', '  return -1;', '}'],
      fails: { d: { board: [[-1, -1, -1, -1], [5, -1, -1, -1], [16, -1, -1, -1], [-1, -1, 9, -1]] }, why: 'Square 3 has a ladder to 9, so this code goes to 9. But square 8 has a ladder to 16, and from 9 you cannot roll back to 8. Going to a lower square first is faster.' },
      learn: 'The highest square is not always the best one. Keep every square that you can reach with the same number of rolls.',
    },
  ],
  best: { name: 'Squares in a queue', cx: ['O(n²)', 'O(n²)'] },
  see: () => {
    const n = 4, low = k => s => (s <= k ? s : '·'), one = { 1: 0, 2: 1, 9: 1, 4: 1, 5: 1, 6: 1, 7: 1 };
    return [
      { ask: { q: 'The numbers start at the bottom left, and the direction turns in every row. Which square is board[2][0], in row 2 and column 0 of the array?', right: '8', wrong: ['5', '9'], show: [board('the array, with its row and column numbers', n, low(4), () => '', true)] },
        note: 'The row above 1, 2, 3, 4 runs from right to left. So 5 stands above 4, and 8 stands at the left end. The array counts its rows from the top, but the game starts in the last row.', panels: [board('two rows are numbered', n, low(8), s => (s === 8 ? 'on' : ''), true)] },
      { ask: { q: 'Count rows from the bottom and places along the row, both from 0. Square 10 is place 1 in row 2. Which cell of the array is it?', right: 'board[1][1]', wrong: ['board[2][1]', 'board[1][2]'] },
        note: '10 − 1 = 9. Divide 9 by 4: r = 2, rest c = 1. The array row is 3 − r = 1. An even r runs to the right, so the column is c. For an odd r it is 3 − c.', panels: [board('square 10', n, s => s, s => (s === 10 ? 'on' : ''), true)] },
      { ask: { q: 'Now with ladders 3→9 and 8→16, and a snake 9→5. You stand on 1 and roll 2, so you land on 3. Where are you at the end of this roll?', right: 'On 9', wrong: ['On 5', 'On 3'], show: [board('the board of the first idea', n, jumpText, s => (J[s] ? 'sel' : ''))] },
        note: 'The ladder on 3 takes you to 9. A snake starts there, but you take only one snake or ladder per roll. So you stay on 9. It takes effect only when a roll itself lands on 9.', panels: [board('one roll: 1, then 3, then 9', n, jumpText, s => (s === 9 ? 'hit' : s === 3 ? 'on' : s === 1 ? 'pre' : ''))] },
      { ask: { q: 'dist holds the fewest rolls to each square. Which square gets the value 1 for this roll?', right: 'Only 9, where the roll ends', wrong: ['Only 3, where the die takes us', 'Both 3 and 9'] },
        note: 'We never stop on 3, so 3 stays open. The other rolls end on 2, 4, 5, 6 and 7. All these squares get 1 and wait in the queue.', panels: [rolls('dist after one roll, · = not reached', one), L('queue', [2, 9, 4, 5, 6, 7], 'queue')] },
      { ask: { q: 'Square 9 is much closer to 16 than square 2. Why do we not take 9 first?', right: 'Both needed one roll, so neither is ahead', wrong: ['The snake on 9 would bring us back to 5', 'A higher square always needs more rolls'] },
        note: 'We count rolls, not squares. 2 leaves the queue first. With a 6 it lands on 8, and the ladder ends on 16. So dist of 16 is 2.', panels: [rolls('dist after the turn of square 2', { ...one, 16: 2 }), L('queue', [9, 4, 5, 6, 7, 16], 'queue')] },
      { note: 'The other squares with 1 roll have their turn before 16. None of them can make its value smaller than 2. Then 16 leaves the queue, and we return 2. If 16 never enters the queue, the answer is −1.', panels: [board('two rolls: 1 to 2, then 8 and up to 16', n, jumpText, s => (s === 16 ? 'hit' : s === 8 ? 'on' : s === 1 || s === 2 ? 'pre' : ''))] },
    ];
  },
  parts: [
    { name: 'Last square', lines: [2, 2], what: 'The board has n rows and n columns, so the last square is n × n.', why: 'It is the goal, and no roll may go past it.' },
    { name: 'From number to cell', lines: [3, 6], what: 'Turn a square number into a row and a column, and read the board there.', why: 'The rest of the code can now think in square numbers only.' },
    { name: 'Start', lines: [7, 9], what: 'dist is −1 for every square and 0 for square 1. Square 1 goes into the queue.', why: '−1 means not reached yet. A square gets its value only once.' },
    { name: 'Take a square', lines: [10, 12], what: 'head walks along the queue. If the square is the last one, return its rolls.', why: 'Squares come out in the order of their rolls, so this number is the smallest.' },
    { name: 'Roll and jump', lines: [13, 14], what: 'Try all rolls up to 6, but not past the end. Follow a snake or ladder once.', why: 'jump is asked for the landing square only, never for the square where the jump ends.' },
    { name: 'Remember the end', lines: [15, 15], what: 'If square to is new, give it one roll more than sq and put it into the queue.', why: 'The next roll starts at to, so to is the square that counts.' },
    { name: 'No way', lines: [18, 18], what: 'Return −1 when the queue runs out.', why: 'All squares that can be reached had their turn.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which cell of the array belongs to row r and place c?', wrong: ['return board[n - 1 - r][c];', 'return board[r][r % 2 === 0 ? c : n - 1 - c];'], why: ['Every second row runs from right to left. This reads those rows in the wrong direction.', 'r counts from the bottom, but board[0] is the top row.'] },
      { line: 14, q: 'You land on next. Where does the roll end?', wrong: ['let to = next; for (let k = 0; k < 2; k++) if (jump(to) !== -1) to = jump(to);', 'const to = Math.max(next, jump(next));'], why: ['This follows a second snake or ladder from the end of the first one. Only one is allowed per roll.', 'This never goes down a snake. But a snake is not a choice: you must follow it.'] },
      { line: 15, q: 'Which square do we mark and keep?', wrong: ['if (dist[next] === -1) { dist[next] = dist[sq] + 1; queue.push(to); }'], why: ['The square where the die ends gets the value. Then the end of a ladder is in the queue without its number of rolls.'] },
    ],
  },
  say: [
    'Each square is a node, and each roll is one step. I want the fewest steps, so I use a queue.',
    'A small helper turns a square number into a cell. Rows count from the bottom, and every second row runs backwards.',
    'After a roll I follow a snake or ladder once. I mark the square where the roll ends, not the one where it lands.',
    'The highest square is not always best, so I keep all squares with the same number of rolls.',
    'Each square enters the queue once and tries six rolls. That is O(n²) time and space for n rows.',
  ],
});

// ---- 433. Six genes as a graph. AAT is the start, CCT is the end.
const GENE = { AAT: [0, 0.5], GAT: [0.33, 0.5], GCT: [0.67, 0.1], GGT: [0.67, 0.9], CCT: [1, 0.1], TTA: [0.1, 0.98] };
const LINKS = [['AAT', 'GAT'], ['GAT', 'GCT'], ['GAT', 'GGT'], ['GCT', 'GGT'], ['GCT', 'CCT']];
const genes = (label, cls = {}, used = [], links = LINKS) => GR(label, Object.entries(GENE).map(([v, [x, y]]) => ({ id: v, v, x, y, c: cls[v] || '', lab: v === 'AAT' ? 'start' : v === 'CCT' ? 'end' : '' })),
  links.map(([a, b]) => ({ a, b, c: used.includes(a + b) ? 'on' : '' })));

DSA.lesson(433, {
  hand: {
    preset: 2,
    ask: 'Go from ACGT to TTTT. Each step changes one letter, and each new gene must be in the bank. How many steps do you need?',
    why: 'From ACGT you can only go to ACGA. From there TTTT is four letters away, so no step leads to it. The answer is −1.',
    wrong: [
      [3, 'This counts the letters that differ. But the genes on the way, such as TCGT, are not in the bank.'],
      [1, 'TTTT is in the bank, but one step changes only one letter. ACGT and TTTT differ in three.'],
    ],
  },
  ideas: [
    {
      name: 'Count the letters', cx: ['O(B + L)', 'O(1)'],
      say: 'Every mutation repairs one letter. So the answer should be the number of letters that differ, if the end gene is in the bank.',
      code: ['function minMutation(start, end, bank) {', '  if (start !== end && !bank.includes(end)) return -1;', '  let steps = 0;', '  for (let i = 0; i < start.length; i++)', '    if (start[i] !== end[i]) steps++;', '  return steps;', '}'],
      fails: { d: { start: 'AAT', end: 'CCT', bank: ['GAT', 'GGT', 'GCT', 'CCT', 'TTA'] }, why: 'Two letters differ, but CAT and ACT are not in the bank. The real way goes through G: AAT, GAT, GCT, CCT. That is 3 steps.' },
      learn: 'The bank decides which ways exist. So we must search a way from gene to gene.',
    },
    {
      name: 'Follow one way', cx: ['O(B² × L)', 'O(B)'],
      say: 'Go to the first bank gene that differs in one letter, and from there to the next one. Go back at a dead end. Stop at the end gene.',
      code: ['function minMutation(start, end, bank) {', '  const left = new Set(bank);', '  const near = (a, b) => [...a].filter((ch, i) => ch !== b[i]).length === 1;', '  const go = (gene, steps) => {', '    if (gene === end) return steps;', '    left.delete(gene);', '    for (const other of bank)', '      if (left.has(other) && near(gene, other)) {', '        const found = go(other, steps + 1);', '        if (found !== -1) return found;', '      }', '    return -1;', '  };', '  return go(start, 0);', '}'],
      fails: { d: { start: 'AAT', end: 'CCT', bank: ['GAT', 'GGT', 'GCT', 'CCT', 'TTA'] }, why: 'From GAT it takes GGT, because GGT stands first in the bank. Then it needs GCT and CCT: 4 steps. The direct step from GAT to GCT makes only 3.' },
      learn: 'The first way we find can be a detour. First look at all genes 1 step away, then at all genes 2 steps away.',
    },
  ],
  best: { name: 'Level by level', cx: ['O(B × L²)', 'O(B)'] },
  see: () => {
    const letters = 'ACGT'.split(''), G0 = 'AAT', left = ['GAT', 'GGT', 'GCT', 'CCT', 'TTA'];
    return [
      { ask: { q: 'We start at AAT. The other five genes are the bank. Which of them can we reach with one mutation?', right: 'Only GAT', wrong: ['GAT and GCT', 'GAT, GCT and GGT'], show: [genes('the genes', {}, [], [])] },
        note: 'Every gene is a node. A line joins two genes that differ in exactly one letter. Now the task is a known one: find the fewest lines from start to end. TTA has no line at all.', panels: [genes('a line = one mutation', { AAT: 'on', GAT: 'sel' }, ['AATGAT'])] },
      { ask: { q: 'Nobody gives us the lines. So we put each of the 4 letters into each of the 3 places of AAT. How many of these 12 texts are really different from AAT?', right: '9', wrong: ['12', '4'] },
        note: 'In each place one of the four letters is the old one, and that gives AAT again. We look up each text in the set left. It holds the bank genes that are not reached yet. Only GAT is in it.',
        panels: [G('one letter of AAT changed', [0, 1, 2].map(i => letters.map(ch => { const t = G0.slice(0, i) + ch + G0.slice(i + 1); return { v: t, c: left.includes(t) ? 'hit' : t === G0 ? 'out' : '' }; })), { rh: ['place 0', 'place 1', 'place 2'], ch: letters }), L('left', left)] },
      { note: 'GAT is found, so it leaves the set and goes into the list next. Then next becomes the new level, and steps goes up to 1. The level holds all genes that are 1 step from the start.', panels: [genes('steps = 1', { AAT: 'pre', GAT: 'on' }, ['AATGAT']), L('level', ['GAT']), L('left', ['GGT', 'GCT', 'CCT', 'TTA'])] },
      { note: 'From GAT we find GCT and GGT. Both leave the set in the moment we find them. They are the level with steps = 2.', panels: [genes('steps = 2', { AAT: 'pre', GAT: 'pre', GCT: 'on', GGT: 'on' }, ['GATGCT', 'GATGGT']), L('level', ['GCT', 'GGT']), L('left', ['CCT', 'TTA'])] },
      { ask: { q: 'GCT has its turn. It has lines to GAT, GGT and CCT. Which of them go into next?', right: 'Only CCT, the others have left the set', wrong: ['GGT and CCT, because GGT had no turn yet', 'All three, the shortest way is sorted out later'] },
        note: 'GGT was already reached with 2 steps. A way through GCT would need 3, so it is useless. This is the detour of the first try, and now it cannot happen.', panels: [genes('steps = 3', { AAT: 'pre', GAT: 'pre', GCT: 'pre', GGT: 'pre', CCT: 'hit' }, ['GCTCCT']), L('level', ['CCT']), L('left', ['TTA'])] },
      { ask: { q: 'CCT is the end gene, so the answer is 3. What would happen if the end gene were TTA?', right: 'After CCT the next level is empty, so we return −1', wrong: ['We would return −1 before the first level', 'The search would go round and round and never end'] },
        note: 'TTA is in the bank, so we cannot say no at the start. But every gene enters a level only once, so the levels run out. Then TTA is still in left, and the answer is −1.', panels: [genes('nothing leads to TTA', { AAT: 'pre', GAT: 'pre', GCT: 'pre', GGT: 'pre', CCT: 'pre', TTA: 'bad' }), L('level', []), L('left', ['TTA'])] },
    ];
  },
  parts: [
    { name: 'Genes to find', lines: [2, 4], what: 'Put the bank into the set left. Return −1 if the end gene is not in it. Take out the start.', why: 'A set answers fast. If start and end are equal, no step is needed, so the bank does not matter.' },
    { name: 'First level', lines: [5, 5], what: 'The first level is the start gene, with 0 steps.', why: 'The start does not have to be in the bank.' },
    { name: 'Take a gene', lines: [6, 9], what: 'Go through the level. If a gene is the end gene, return steps.', why: 'All genes with fewer steps were looked at in earlier levels.' },
    { name: 'Change one letter', lines: [10, 12], what: 'For each place, put in each of the four letters and keep the rest.', why: 'These are all the genes that one mutation can make.' },
    { name: 'Is it new?', lines: [13, 13], what: 'If the changed gene is in left, take it out and put it into next.', why: 'One lookup answers two questions: is it in the bank, and is it still not reached?' },
    { name: 'Next level', lines: [17, 17], what: 'next becomes the level, one step further away.', why: 'The step count belongs to the whole level, so no gene must store its own.' },
    { name: 'No way', lines: [19, 19], what: 'Return −1 when a level is empty.', why: 'Every gene that can be reached had its turn.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When do we know at once that there is no way?', wrong: ['if (!left.has(end)) return -1;', 'if (!left.has(start) || !left.has(end)) return -1;'], why: ['If start and end are equal, the answer is 0, even with an empty bank.', 'The start gene is always valid. It does not have to be in the bank.'] },
      { line: 12, q: 'How do we change the letter at place i?', wrong: ['const cand = gene.slice(0, i) + ch + gene.slice(i);', 'const cand = gene.slice(0, i) + ch;'], why: ['The old letter stays, so the text is one letter too long. No bank gene has that length.', 'Everything behind place i is lost. Only a change of the last letter gives a full gene.'] },
      { line: 13, q: 'The changed gene is in left. What do we do with it?', wrong: ['if (left.has(cand)) { left.delete(cand); level.push(cand); }'], why: ['The loop over level then reaches it in the same round, so steps stays 0 for every gene.'] },
      { line: 17, q: 'The level is done. How do we go on?', wrong: ['level = next; steps += next.length;'], why: ['This counts all genes we find. All genes of one level are the same number of mutations away.'] },
    ],
  },
  say: [
    'I see each gene as a node. Two genes are joined when they differ in exactly one letter.',
    'I need the fewest steps, so I go level by level from the start gene.',
    'To find the neighbours, I put each of the four letters into each place and look the result up in a set.',
    'When I find a gene, I take it out of the set. So it is visited once, with its smallest number of steps.',
    'For B genes of length L there are about B × 4L lookups, and each one builds a text of length L. That is O(B × L²) time. The set needs O(B) space.',
  ],
});

// ---- 934. The grid of example 1. A = painted first island, B = other land, a number = water cells turned into land up to here.
const ISL = [['A', 'A', '', ''], ['A', '', '', ''], ['', '', '', 'B'], ['', '', 'B', 'B']];
const isles = (label, num = {}, cls = {}, paint = true) => G(label, ISL.map((row, r) => row.map((v, c) => {
  const k = id(r, c); return { v: v ? (paint ? v : 1) : num[k] || '', c: cls[k] || (v === 'A' && paint ? 'isl0' : v === 'B' && paint ? 'isl1' : v ? '' : num[k] ? 'pre' : 'water') }; })));
const RING1 = { '2,0': 1, '1,1': 1, '0,2': 1 }, RING2 = { ...RING1, '3,0': 2, '2,1': 2, '1,2': 2, '0,3': 2 }, RING3 = { ...RING2, '3,1': 3, '2,2': 3, '1,3': 3 };
const ring = (keys, c) => Object.fromEntries(keys.map(k => [k, c]));

DSA.lesson(934, {
  hand: {
    ask: '1 is land and 0 is water. How many water cells must become land to join the two islands?',
    why: 'Change (0, 2), (0, 3) and (1, 3). They lead from the land at (0, 1) to the land at (2, 3). No way has fewer than 3 water cells.',
    wrong: [
      [4, 'This counts the steps from island to island. The last step goes onto land that is already there, so it costs nothing.'],
      [2, 'This uses a corner: (1, 1) and (2, 2) touch only diagonally. The land must be joined side by side.'],
    ],
  },
  ideas: [
    {
      name: 'Search from one cell', cx: ['O(n²)', 'O(n²)'],
      say: 'Take the first land cell you find and paint its island. Then search outward from that cell until you touch other land.',
      code: ['function shortestBridge(grid) {', '  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];', '  const paint = (r, c) => {', '    if (grid[r]?.[c] !== 1) return;', '    grid[r][c] = 2;', '    for (const [dr, dc] of dirs) paint(r + dr, c + dc);', '  };', '  const r0 = grid.findIndex(row => row.includes(1)), c0 = grid[r0].indexOf(1);', '  paint(r0, c0);', '  const seen = grid.map(row => row.map(() => false)), queue = [[r0, c0, 0]];', '  seen[r0][c0] = true;', '  for (const [r, c, d] of queue)', '    for (const [dr, dc] of dirs) {', '      const nr = r + dr, nc = c + dc;', '      if (grid[nr]?.[nc] === undefined || seen[nr][nc]) continue;', '      if (grid[nr][nc] === 1) return d;', '      seen[nr][nc] = true;', '      queue.push([nr, nc, d + 1]);', '    }', '  return -1;', '}'],
      fails: { d: { grid: [[1, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 1]] }, why: 'It starts at (0, 0). The bridge starts at another cell of the island. So the way first crosses a cell of its own land, and that cell is counted like water.' },
      learn: 'The bridge can start at any cell of the first island, so all its cells are at distance 0.',
    },
    {
      name: 'Measure all pairs', cx: ['O(n⁴)', 'O(n²)'],
      say: 'Collect the cells of both islands in two lists. For each pair, count the steps between the two cells. The smallest count minus 1 is the answer.',
      code: ['function shortestBridge(grid) {', '  const collect = (r, c, list) => {', '    if (grid[r]?.[c] !== 1) return list;', '    grid[r][c] = 2;', '    list.push([r, c]);', '    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) collect(r + dr, c + dc, list);', '    return list;', '  };', '  const islands = [];', '  grid.forEach((row, r) => row.forEach((v, c) => {', '    if (grid[r][c] === 1) islands.push(collect(r, c, []));', '  }));', '  let best = Infinity;', '  for (const [a, b] of islands[0])', '    for (const [r, c] of islands[1])', '      best = Math.min(best, Math.abs(a - r) + Math.abs(b - c) - 1);', '  return best;', '}'],
      slow: { steps: n => n ** 4 / 4, why: 'It is right. But two big islands have up to n² / 2 cells each, and every cell of one is compared with every cell of the other.' },
      learn: 'We do not need all pairs. We only need the first touch when the whole first island grows evenly.',
    },
  ],
  best: { name: 'Grow the whole island', cx: ['O(n²)', 'O(n²)'], steps: n => n * n },
  sizes: { of: 'rows', n: [10, 30, 100] },
  see: () => [
    { ask: { q: 'All land is 1. We want to search from the first island until we touch the second. What must happen before that?', right: 'Paint the whole first island in another colour', wrong: ['Count how many land cells the grid has', 'Find the land cell that is nearest to the middle'], show: [isles('the grid', {}, {}, false)] },
      note: 'From (0, 1) we would see the land at (0, 0) and take it for the second island. So a first search walks over one island and paints it with 2. Here it is A. Land that is still 1 must then be the second island, here B.', panels: [isles('A is painted (2 in the code), B is still 1')] },
    { ask: { q: 'Now the second search, over the water. Which cells are in the queue when it starts?', right: 'All three cells of A', wrong: ['Only (0, 0), the first one found', 'Only the cell of A nearest to B'] },
      note: 'We do not know yet which cell of A is nearest to B. So all of them start, each with d = 0. d is the number of water cells turned into land up to here. The painting puts them into the queue on its way.', panels: [isles('all of A starts', {}, ring(['0,0', '0,1', '1,0'], 'on')), L('queue (cell: d)', ['(0, 0): 0', '(1, 0): 0', '(0, 1): 0'], 'queue')] },
    { ask: { q: 'The water cell (1, 1) lies beside two cells of A. Which d does it get?', right: '1, and only one of the two adds it', wrong: ['2, one from each side', '0, because it touches A'] },
      note: 'The first of the two adds it and paints it at once, so the other one skips it. These three cells are the first ring. Turning one of them into land makes A bigger by one cell.', panels: [isles('ring 1', RING1, ring(Object.keys(RING1), 'on')), L('queue (cell: d)', ['(2, 0): 1', '(1, 1): 1', '(0, 2): 1'], 'queue')] },
    { note: 'All cells with 1 have their turn before any cell with 2. So the island grows evenly on all sides. Ring 2 does not touch B either, so ring 3 follows.', panels: [isles('rings 1, 2 and 3', RING3, ring(['3,1', '2,2', '1,3'], 'on')), L('queue (cell: d)', ['(3, 1): 3', '(2, 2): 3', '(1, 3): 3'], 'queue')] },
    { ask: { q: '(3, 1) leaves the queue with d = 3. On its right is B. How many water cells become land?', right: '3, B itself costs nothing', wrong: ['4, one more for the step onto B', '2, (3, 1) itself stays water'] },
      note: 'This bridge is (2, 0), (3, 0) and (3, 1), as long as the one we found by hand. d already counts the cell we stand on, so we return d as it is. A shorter bridge would have touched B in an earlier ring.', panels: [isles('the first touch', RING3, ring(['2,0', '3,0', '3,1'], 'hit'))] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Keep the size, the four directions and an empty queue.', why: 'Both searches use the same directions and the same queue.' },
    { name: 'Paint an island', lines: [4, 9], what: 'mark paints a land cell with 2, puts it into the queue with d = 0 and goes on to its four neighbours.', why: 'At the end, the whole island is painted and waits in the queue.' },
    { name: 'Find the first island', lines: [10, 13], what: 'Walk over the grid to the first land cell, paint its island and stop.', why: 'found stops both loops. Else the second island would be painted as well.' },
    { name: 'Take a cell', lines: [14, 15], what: 'head walks along the queue. Each entry holds a row, a column and d.', why: 'The cells of the island come first, then ring 1, then ring 2.' },
    { name: 'Look around', lines: [16, 18], what: 'Skip neighbours outside the grid and cells that are already painted.', why: '2 stands for the first island and also for water we have reached.' },
    { name: 'Touch', lines: [19, 19], what: 'If the neighbour is still 1, return d.', why: 'Only the second island was never painted.' },
    { name: 'Grow', lines: [20, 24], what: 'Paint the water cell and put it into the queue with d + 1.', why: 'It is painted before it waits, so no other cell can add it again.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'mark has painted a land cell. What goes into the queue?', wrong: ['if (queue.length === 0) queue.push([r, c, 0]);', 'queue.push([r, c, 1]);'], why: ['Only the first cell of the island starts. If its neighbours are all painted, the search cannot even leave it.', 'd counts water cells. The island is land already, so it must start with 0.'] },
      { line: 13, q: 'We walk over the grid. What do we do at a land cell?', wrong: ['if (grid[r][c] === 1) mark(r, c);'], why: ['The walk goes on and paints the second island as well. Then no 1 is left to touch, and the answer is −1.'] },
      { line: 19, q: 'When do the islands meet, and what is the answer?', wrong: ['if (grid[nr][nc] === 1) return d + 1;', 'if (grid[r][c] === 1) return d;'], why: ['d + 1 would also count the land cell we touch. It does not have to be changed.', 'Cells in the queue are always painted, so this is never true. The search walks over the second island as if it were water.'] },
      { line: 21, q: 'Which d does the new water cell get?', wrong: ['queue.push([nr, nc, d]);'], why: ['d never grows, so the answer is always 0.'] },
    ],
  },
  say: [
    'I use two searches. The first one finds one island and paints it, so I can tell the two islands apart.',
    'The bridge can start at any cell of that island. So all its cells go into the queue with distance 0.',
    'The second search grows the island ring by ring over the water.',
    'At the first touch of the other island I return the number of water cells so far. The land I touch does not count.',
    'Each cell is painted once, so it is O(n²) time and space for n rows.',
  ],
});
})();
