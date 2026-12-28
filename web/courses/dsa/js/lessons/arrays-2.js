// Full lessons for js/problems/arrays-2.js: 14, 6, 289, 1431, 41. The contract is in section 3d of the dsa-course skill.
(() => {
const at = (...cells) => (i, j) => { const c = cells.find(([a, b]) => a === i && b === j); return c ? c[2] : ''; };

// 14: the strings under each other, one column for each index. cls(k, i) colours the letter i of string k; an ended string shows "end".
const stack = (label, strs, cls = () => '') => {
  const w = Math.max(...strs.map(s => s.length)), idx = [...Array(w).keys()];
  return G(label, strs.map((s, k) => idx.map(i => ({ v: i < s.length ? s[i] : 'end', c: cls(k, i) || (i < s.length ? '' : 'out') }))), { rh: strs.map((_, k) => `strs[${k}]`), ch: idx.map(String) });
};

DSA.lesson(14, {
  hand: {
    ask: 'What is the longest text that all three strings start with?',
    why: 'All three start with p, l, a, n. After that "plan" has no more letters, so the shared start ends there.',
    wrong: [
      ['plane', 'Only "planet" and "planes" start with this. "plan" has no fifth letter, and every string must agree.'],
      ['pla', 'This stops too early, as if the prefix must be shorter than each string. A whole string such as "plan" may be the answer.'],
    ],
  },
  ideas: [
    {
      name: 'Collect shared letters', cx: ['O(total letters)', 'O(1)'],
      say: 'Take each position. If all strings have the same letter there, add that letter to the answer.',
      code: ['function longestCommonPrefix(strs) {', '  const first = strs[0];', "  let out = '';", '  for (let i = 0; i < first.length; i++) {', '    if (strs.every(s => s[i] === first[i])) out += first[i];', '  }', '  return out;', '}'],
      fails: { d: { strs: ['planet', 'plate'] }, why: 'The strings differ at index 3: n and t. But the loop goes on and finds e in both strings at index 4. It adds that e, although no string starts with "plae".' },
      learn: 'The first difference ends the prefix. Later matches do not count.',
    },
  ],
  best: { name: 'Stop at a difference', cx: ['O(total letters)', 'O(1)'] },
  see: () => {
    const S = ['planet', 'plan', 'planes'], sun = ['sun', 'sunny', 'sunday'];
    return [
      { note: 'Write the strings under each other. Now one index is one column. Column 0 holds p, p, p, so all strings agree and we may go one column to the right.', panels: [stack('one column for each index', S, (k, i) => (i === 0 ? 'on' : ''))] },
      { ask: { q: 'Columns 0 to 3 agree. In column 4, two strings have an e and "plan" has ended. What now?', right: 'The prefix ends here', wrong: ['Leave "plan" out and compare the other two', 'Go on, because the letters that are there agree'] },
        note: 'A string that has ended cannot share one more letter. So "no letter" counts as a difference. In JavaScript, reading past the end gives undefined, and that is not equal to e.', panels: [stack('column 4 fails', S, (k, i) => (i < 4 ? 'hit' : i === 4 ? (k === 1 ? 'bad' : 'on') : ''))] },
      { ask: { q: 'The first column that fails has index 4. How many letters do we return?', right: '4', wrong: ['5', '3'] },
        note: 'Columns 0, 1, 2 and 3 were good, and that is 4 letters. The index of the first bad column is always the number of good columns before it. So we can cut at i itself.', panels: [stack('four good columns before column 4', S, (k, i) => (i < 4 ? 'hit' : 'out'))] },
      { ask: { q: 'We walk only over the letters of strs[0], here "sun". The other strings are longer. Can we miss a part of the answer?', right: 'No, a prefix of "sun" cannot be longer than "sun"', wrong: ['Yes, we should walk over the longest string of the list', 'Yes, unless the list is sorted by length first'], show: [stack('the first string is the shortest', sun)] },
        note: 'The answer must also be a start of strs[0]. So its letters are the only ones to test. Here no column fails, and the whole of "sun" is the answer.', panels: [stack('no column of strs[0] fails', sun, (k, i) => (i < 3 ? 'hit' : 'out'))] },
    ];
  },
  parts: [
    { name: 'Walk the columns', lines: [2, 3], what: 'Take the first string and go over its indexes from left to right.', why: 'The answer is a start of every string, so any one string can lead. The first one always exists.' },
    { name: 'Test one column', lines: [4, 6], what: 'Compare the letter of each other string with the letter of the first. At a difference, cut and return.', why: 'One different string is enough to end the prefix, so the rest need no look.' },
    { name: 'No difference found', lines: [9, 9], what: 'Return the whole first string.', why: 'Every letter of it was shared. This line also answers a list with one string.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we do at a difference?', wrong: ['if (strs[k][i] !== first[i]) return first.slice(0, i + 1);', 'if (strs[k][i] !== first[i]) break;', 'if (strs[k][i] && strs[k][i] !== first[i]) return first.slice(0, i);'], why: ['Column i is the bad one. This cut keeps its letter too.', 'break leaves only the inner loop. The walk goes on to the next column, as if nothing had happened.', 'This skips a string that has ended. But an ended string must stop the prefix.'] },
      { line: 9, q: 'The loops are over and no column failed. What is the answer?', wrong: ["return '';", 'return first.slice(0, -1);'], why: ['No difference means that everything was shared, not that nothing was shared.', 'The last letter was tested too, and all strings have it. It must stay.'] },
    ],
  },
  say: [
    'I compare the strings one position at a time, from the left.',
    'At the first position where a string differs or has ended, the prefix is over. I return the letters before it.',
    'If nothing differs, the whole first string is the prefix.',
    'Each letter is read at most once, so the time is O(total letters). The extra space is O(1).',
  ],
});

// 6: where each letter goes. seats gives [row, column] for each letter; zig draws the zigzag.
const seats = (s, n) => { const out = []; let r = 0, c = 0, down = true; for (let i = 0; i < s.length; i++) { out.push([r, c]); if (r === 0) down = true; else if (r === n - 1) down = false; if (down) r++; else { r--; c++; } } return out; };
const zig = (label, s, n, cls = () => '') => {
  const p = seats(s, n), w = Math.max(...p.map(x => x[1])) + 1, g = Array.from({ length: n }, () => Array.from({ length: w }, () => ({ v: '', c: 'none' })));
  p.forEach(([r, c], i) => { g[r][c] = { v: s[i], c: cls(i, r) }; });
  return G(label, g, { rh: g.map((_, r) => 'row ' + r) });
};
const PAY = 'PAYPALISHIRING';

DSA.lesson(6, {
  pic: d => (d.numRows > 1 && d.numRows < d.s.length ? [zig('the zigzag', d.s, d.numRows)] : [A('s', d.s.split(''))]),
  hand: {
    ask: 'Write PAYPALISHIRING in a zigzag over 3 rows. What do the rows give, read one after another?',
    why: 'The top row gets P, A, H, N. The middle row gets A, P, L, S, I, I, G. The bottom row gets Y, I, R.',
    wrong: [
      ['PPIINAASRGYLHI', 'Here each group of three goes down again from the top. A zigzag also uses the way back up.'],
      ['PLIINAASRGYPHI', 'Here the bottom and the top row get two letters at each turn. After the bottom row, the next letter already goes one row up.'],
    ],
  },
  ideas: [
    {
      name: 'Draw the zigzag', cx: ['O(n × rows)', 'O(n × rows)'],
      say: 'Make an empty grid. Write each letter into its row and column, as on paper. Then read the grid row by row and leave out the gaps.',
      code: ['function convert(s, numRows) {', '  if (numRows === 1) return s;', "  const grid = Array.from({ length: numRows }, () => Array(s.length).fill(''));", '  let r = 0, c = 0, down = true;', '  for (const ch of s) {', '    grid[r][c] = ch;', '    if (r === 0) down = true;', '    if (r === numRows - 1) down = false;', '    if (down) r++;', '    else { r--; c++; }', '  }', "  return grid.map(row => row.join('')).join('');", '}'],
      extra: 'It is right. But 1000 letters in 500 rows need 500,000 cells, and almost all of them stay empty. Then we walk over the empty cells to skip them.',
      learn: 'The gaps are thrown away at the end. So maybe we never need the columns.',
    },
  ],
  best: { name: 'One string per row', cx: ['O(n)', 'O(n)'] },
  see: () => {
    const p = seats(PAY, 3), rowsOf = k => [0, 1, 2].map(r => `${r}: ` + [...PAY].filter((_, i) => i < k && p[i][0] === r).join(''));
    return [
      { ask: { q: 'We drop the columns and add each letter to the end of its row. Can a row get its letters in the wrong order?', right: 'No, a later letter always stands further right in its row', wrong: ['Yes, the letters on the way up arrive in reverse', 'Yes, in the middle row, because it is used twice as often'], show: [zig('look at any one row', PAY, 3)] },
        note: 'The writing never moves to the left. So adding to the end of a row gives the same order as reading the grid. Three strings can replace the whole grid.', panels: [zig('the zigzag', PAY, 3, (i, r) => (r === 1 ? 'sel' : '')), L('the same rows without gaps', rowsOf(PAY.length))] },
      { note: 'One thing is left to find: the row of each letter. Read the row numbers from left to right. They go 0, 1, 2, 1, 0, 1, 2, 1 and so on, like a ball between floor and ceiling.', panels: [G('the row of each letter', [[...PAY].map((v, i) => ({ v, c: p[i][0] === 1 ? '' : 'hit' })), p.map(([r]) => ({ v: r, c: r === 1 ? '' : 'hit' }))], { rh: ['letter', 'row'] })] },
      { ask: { q: 'A letter has just gone into row 1, the middle row. Which row is next?', right: 'We cannot say from the row alone', wrong: ['Row 2, one lower', 'Row 0, one higher'] },
        note: 'After the first A comes row 2, but after the second P comes row 0. Both letters stand in row 1. So we must also remember the direction: step is +1 on the way down and −1 on the way up.', panels: [zig('row 1 is left in two ways', PAY.slice(0, 5), 3, i => (i === 1 || i === 3 ? 'on' : i === 2 || i === 4 ? 'sel' : ''))] },
      { ask: { q: 'When must step change?', right: 'In the top row and in the bottom row', wrong: ['After every numRows letters', 'In every row, after each letter'] },
        note: 'In the top row the only way is down, so step becomes +1. In the bottom row the only way is up, so step becomes −1. In all other rows step stays as it is.', panels: [zig('the turns', PAY, 3, (i, r) => (r === 1 ? '' : 'hit'))] },
      { ask: { q: 'Now numRows is 1. Row 0 is the top row and also the bottom row. Where does the next letter go with our rule?', right: 'Into a row that does not exist', wrong: ['Into row 0 again, because it turns at once', 'Nowhere, because step becomes 0'], show: [A('one row, numRows = 1', ['A', 'B', 'C'], { cls: i => (i === 0 ? 'on' : '') })] },
        note: 'The top rule sets step to +1, and r leaves the rows. With one row there is nothing to fold, so we return s at once. The same is true when the letters only go down once.', panels: [A('one row: the answer is s itself', ['A', 'B', 'C'], { cls: () => 'hit' })] },
    ];
  },
  parts: [
    { name: 'Nothing to fold', lines: [2, 2], what: 'Return s when there is one row, or when the letters fit in one way down.', why: 'With one row the bounce below would leave the rows.' },
    { name: 'Set up', lines: [3, 4], what: 'One empty string for each row, the current row r, and the direction step.', why: 'These strings replace the grid. Nothing is stored for the gaps.' },
    { name: 'Place the letter', lines: [5, 6], what: 'Add the letter to the end of the current row.', why: 'Letters arrive from left to right, so the end is always the right place.' },
    { name: 'Turn and move', lines: [7, 9], what: 'Set the direction in the top and the bottom row. Then go one row further.', why: 'The turn is decided before the move, so r never leaves the rows.' },
    { name: 'Read the rows', lines: [11, 11], what: 'Join the row strings from top to bottom.', why: 'That is the order the task asks for.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'When can we return s at once?', wrong: ['if (numRows >= s.length) return s;'], why: ['One row with a long text gets past this test. Then r goes to row 1, which does not exist.'] },
      { line: 7, q: 'What happens in the top row?', wrong: ['if (r === 0) step = -step;', 'if (r === 0) step = 0;'], why: ['step starts at +1. The flip makes it −1 at the very first letter, and r goes to −1.', 'Then r never moves, and every letter lands in the top row.'] },
      { line: 8, q: 'What happens in the bottom row?', wrong: ['else if (r === numRows) step = -1;', 'else if (r === numRows - 1) r = 0;'], why: ['The last row has index numRows − 1. This turn comes one row too late.', 'This jumps up in one go, and step stays +1. On the way up, each letter needs its own row.'] },
      { line: 9, q: 'How do we get to the next row?', wrong: ['r++;', 'r = (r + 1) % numRows;'], why: ['This ignores the direction, so r runs past the bottom row.', 'After the bottom row this starts again at the top. A zigzag goes back up row by row.'] },
    ],
  },
  say: [
    'The answer reads the rows and skips the gaps, so I do not need a grid. One string for each row is enough.',
    'Letters come from left to right, so I always add to the end of a row.',
    'The row goes down and up like a ball. I keep a direction and set it only in the top and the bottom row.',
    'One row is a special case: there I return the text itself.',
    'Each letter is added once and stored once: O(n) time and O(n) space.',
  ],
});

// 289: a board as a table.
const board = (label, m, cls = () => '') => G(label, m.map((r, i) => r.map((v, j) => ({ v, c: cls(i, j) }))), { rh: m.map((_, i) => 'r' + i), ch: m[0].map((_, j) => 'c' + j) });
const codes = (label, rows, cls) => G(label, rows.map((r, i) => r.map((v, j) => ({ v, c: cls(i, j) }))), { ch: ['before', 'after', 'number'] });

DSA.lesson(289, {
  hand: {
    ask: 'Three live cells stand in one column. How does the board look after one step?',
    why: 'The middle cell has 2 live neighbours and lives. The cells above and below it have 1 and die. The dead cells left and right of the middle have 3 and become alive.',
    wrong: [
      [[[0, 1, 0], [1, 1, 1], [0, 1, 0]], 'The two new cells are right. But a live cell with only 1 live neighbour must die, so the top and the bottom cell go.'],
      [[[0, 0, 0], [0, 1, 0], [0, 0, 0]], 'This counts only left, right, up and down. The four diagonal cells are neighbours too, so the side cells have 3.'],
    ],
  },
  ideas: [
    {
      name: 'Write at once', cx: ['O(rows × columns)', 'O(1)'],
      say: 'Go over the cells. Count the live neighbours of a cell and write its new state right away.',
      code: ['function gameOfLife(board) {', '  const rows = board.length, cols = board[0].length;', '  for (let r = 0; r < rows; r++)', '    for (let c = 0; c < cols; c++) {', '      let live = -board[r][c];               // do not count the cell itself', '      for (let i = r - 1; i <= r + 1; i++)', '        for (let j = c - 1; j <= c + 1; j++)', '          if (i >= 0 && j >= 0 && i < rows && j < cols) live += board[i][j];', '      board[r][c] = live === 3 || (live === 2 && board[r][c] === 1) ? 1 : 0;', '    }', '  return board;', '}'],
      fails: { d: { board: [[0, 1, 0], [0, 1, 0], [0, 1, 0]] }, why: 'The top cell dies first, and we write 0. Then the middle cell counts its neighbours and no longer sees the top one. It finds 1 in place of 2 and dies too. In the end the whole board is empty.' },
      learn: 'Every count must use the state from before the step.',
    },
    {
      name: 'Copy the board', cx: ['O(rows × columns)', 'O(rows × columns)'],
      say: 'Copy the board first. Count in the copy and write into the real board.',
      code: ['function gameOfLife(board) {', '  const old = board.map(row => row.slice());', '  const rows = board.length, cols = board[0].length;', '  for (let r = 0; r < rows; r++)', '    for (let c = 0; c < cols; c++) {', '      let live = -old[r][c];                 // do not count the cell itself', '      for (let i = r - 1; i <= r + 1; i++)', '        for (let j = c - 1; j <= c + 1; j++)', '          if (i >= 0 && j >= 0 && i < rows && j < cols) live += old[i][j];', '      board[r][c] = live === 3 || (live === 2 && old[r][c] === 1) ? 1 : 0;', '    }', '  return board;', '}'],
      extra: 'It is right and just as fast. But the task asks for the same board without a second grid.',
      learn: 'For each cell we need two small facts: alive before, and alive after.',
    },
  ],
  best: { name: 'Two states in one number', cx: ['O(rows × columns)', 'O(1)'] },
  see: () => [
    { note: 'Put the old and the new board into one picture. Each cell shows "before → after". Only four different pairs are possible, so one small number per cell can say which pair it is.', panels: [board('before → after', [['0→0', '1→0', '0→0'], ['0→1', '1→1', '0→1'], ['0→0', '1→0', '0→0']], at([0, 1, 'bad'], [2, 1, 'bad'], [1, 0, 'hit'], [1, 2, 'hit']))] },
    { ask: { q: 'The board already holds 0 and 1. Which pairs need a new number?', right: 'Only the two pairs that change', wrong: ['All four pairs, or we mix them up', 'Only 1→0, because deaths cause the bug'] },
      note: 'A cell that stays the same keeps its 0 or 1. A live cell that dies gets 2. A dead cell that becomes alive gets 3.', panels: [codes('one number for each pair', [[0, 0, 0], [1, 1, 1], [1, 0, 2], [0, 1, 3]], (i, j) => (j < 2 ? '' : i > 1 ? 'hit' : 'pre'))] },
    { ask: { q: 'We stand on the middle cell. Three of its neighbours hold 2, 3 and 1, all others 0. How many were alive before the step?', right: 'Two: the 2 and the 1', wrong: ['One: only the cell that holds 1', 'Three: every number above 0'], show: [board('the first cells are already marked', [[0, 2, 0], [3, 1, 0], [0, 1, 0]], at([1, 1, 'on']))] },
      note: 'A 2 means "was alive, will die", so it still counts. A 3 means "was dead", so it does not count yet. The middle cell finds 2 live neighbours, as on the old board, and stays 1.', panels: [board('1 and 2 count as alive', [[0, 2, 0], [3, 1, 0], [0, 1, 0]], at([1, 1, 'on'], [0, 1, 'hit'], [2, 1, 'hit'], [1, 0, 'out']))] },
    { ask: { q: 'Row 0 is finished. May we turn its marks into 0 and 1 now, before we work on row 1?', right: 'No, row 1 still counts the cells of row 0', wrong: ['Yes, nobody writes into row 0 any more', 'Only the marks 3, because they do not count as alive'] },
      note: 'The middle cell of row 1 needs to know that the cell above it was alive. A clean 0 would hide that, and a 3 turned into 1 would count too early. So all marks stay until every cell has counted.', panels: [board('row 1 still reads row 0', [[0, 2, 0], [3, 1, 0], [0, 1, 0]], (i, j) => (i === 0 ? 'sel' : i === 1 && j === 1 ? 'on' : ''))] },
    { ask: { q: 'All cells are marked. What turns 0, 1, 2, 3 into the new states 0, 1, 0, 1?', right: 'The remainder after dividing by 2', wrong: ['Half of the number, rounded down', 'The number minus 2'], show: [board('all cells have counted', [[0, 2, 0], [3, 1, 3], [0, 2, 0]])] },
      note: 'That is why the numbers were chosen this way: even means dead after the step, odd means alive after it. A second walk keeps only this part.', panels: [board('after the second walk', [[0, 0, 0], [1, 1, 1], [0, 0, 0]], (i) => (i === 1 ? 'hit' : 'pre'))] },
  ],
  parts: [
    { name: 'Visit each cell', lines: [2, 4], what: 'Go over all rows and columns.', why: 'The order does not matter, because the marks keep the old state.' },
    { name: 'Count', lines: [5, 9], what: 'Look at the 3 × 3 square around the cell. Skip the cell itself and places outside the board. Count each 1 and each 2.', why: 'Both numbers mean "was alive before this step".' },
    { name: 'Mark', lines: [12, 13], what: 'Write 2 for a cell that dies and 3 for a cell that becomes alive.', why: 'A cell that does not change needs no mark.' },
    { name: 'Keep the new state', lines: [16, 19], what: 'Take the remainder by 2 in every cell and return the board.', why: 'This is a second walk, because the old states are needed until the last count.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'Which neighbours were alive before the step?', wrong: ['if (board[i][j] === 1) live++;', 'if (board[i][j] > 0) live++;'], why: ['A neighbour marked 2 was alive before the step. This misses it.', 'A neighbour marked 3 was dead before the step. This counts it too early.'] },
      { line: 12, q: 'What do we write when a live cell dies?', wrong: ['if (board[r][c] === 1 && (live < 2 || live > 3)) board[r][c] = 0;', 'if (board[r][c] === 1 && (live < 2 || live > 3)) board[r][c] = 3;'], why: ['A plain 0 hides that the cell was alive. Its later neighbours count too few.', '3 is odd, so the second walk would bring the cell back to life.'] },
      { line: 13, q: 'What do we write when a dead cell becomes alive?', wrong: ['if (board[r][c] === 0 && live === 3) board[r][c] = 1;', 'if (board[r][c] === 0 && live >= 3) board[r][c] = 3;'], why: ['A plain 1 looks as if the cell was always alive. Its later neighbours count too many.', 'A dead cell needs exactly 3. With 4 or more it stays dead.'] },
      { line: 17, q: 'How does the second walk get the new state?', wrong: ['for (let c = 0; c < cols; c++) board[r][c] = board[r][c] > 0 ? 1 : 0;', 'for (let c = 0; c < cols; c++) board[r][c] = board[r][c] === 1 ? 1 : 0;'], why: ['A cell with 2 has died. It must become 0.', 'A cell with 3 has just become alive. It must become 1.'] },
    ],
  },
  say: [
    'All cells change at the same moment, so every count needs the old state. If I write at once, I destroy it.',
    'A copy of the board works, but it doubles the memory.',
    'So I keep both states in one number: 2 is alive then dead, 3 is dead then alive. While counting, 1 and 2 are alive.',
    'At the end each cell becomes its remainder by 2. That is O(rows × columns) time and O(1) extra space.',
  ],
});

// 1431: the piles as bars, with the extra candies on top of kid `who`. The label says the sum, because the number above a bar is only the own pile.
const piles = (label, c, extra, who, cls = {}) => WB(`${label}. Kid ${who}: ${c[who]} own + ${extra} extra (light part) = ${c[who] + extra}`, c, c.map((_, i) => (i === who ? extra : 0)), { cls: i => cls[i] || '' });

DSA.lesson(1431, {
  hand: {
    ask: 'Each kid in turn gets the 3 extra candies. Who would then have the most, or as many as the top kid?',
    why: 'With 3 more the kids have 5, 6, 8, 4 and 6. The biggest pile today is 5. Only 4 does not reach it.',
    wrong: [
      [[false, true, true, false, true], 'Kid 0 would have 5, and the biggest pile is also 5. A tie at the top counts as true.'],
      [[false, false, true, false, false], 'This gives the extra candies to all kids at the same time. Only one kid gets them, and the others keep their piles.'],
    ],
  },
  ideas: [
    {
      name: 'Kid against all kids', cx: ['O(n²)', 'O(1)'],
      say: 'Take one kid and add the extra candies. Compare the new pile with the pile of every kid. If one is bigger, the answer is false.',
      code: ['function kidsWithCandies(candies, extraCandies) {', '  const out = [];', '  for (let i = 0; i < candies.length; i++) {', '    let top = true;', '    for (let j = 0; j < candies.length; j++)', '      if (candies[j] > candies[i] + extraCandies) top = false;', '    out.push(top);', '  }', '  return out;', '}'],
      slow: { steps: n => n * n, why: 'For each kid we walk over all the piles again. But the piles have not changed since the last kid.' },
      learn: 'Every kid meets the same piles. So look for one fact about them that we can find once and use again.',
    },
  ],
  best: { name: 'Biggest pile once', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'kids', n: [10, 50, 100] },
  see: () => {
    const c = [2, 3, 5, 1, 3];
    return [
      { ask: { q: 'Kid 3 would have 1 + 3 = 4 candies. Which one comparison is enough to answer for this kid?', right: 'With the biggest pile, 5', wrong: ['With the pile of the kid before', 'With the pile just above its own, 3'], show: [piles('One kid gets the candies', c, 3, 3, { 3: 'on' })] },
        note: 'A kid who reaches the biggest pile reaches all the smaller ones too. A kid who stays below it is not at the top. So 5 is the only number we need: 4 is below it, and kid 3 gets false.', panels: [piles('4 does not reach 5', c, 3, 3, { 2: 'hit', 3: 'on' })] },
      { ask: { q: 'Kid 2 owns the biggest pile. Does this kid need a special case?', right: 'No, 5 + 3 reaches 5 anyway', wrong: ['Yes, compare it with the second biggest pile', 'Yes, a kid must not be compared with itself'] },
        note: 'The extra candies never make a pile smaller. So the kid with the biggest pile always passes the same test, and one rule works for all kids.', panels: [piles('The same test for kid 2', c, 3, 2, { 2: 'hit' })] },
      { ask: { q: 'Kid 2 had 8 in the last picture. Now it is the turn of kid 4. Which number must kid 4 reach?', right: '5', wrong: ['8', '3'] },
        note: 'Each kid is a separate question, and the candies are never really given away. The biggest pile is still 5. Kid 4 would have 6, so the answer is true.', panels: [piles('The other piles are as before', c, 3, 4, { 2: 'hit', 4: 'on' })] },
      { ask: { q: 'Other piles: 1 and 9, with 2 extra. Can one loop find the biggest pile and answer for each kid on the way?', right: 'No, a bigger pile may still come', wrong: ['Yes, compare with the biggest pile so far', 'Yes, if the kid is checked before the biggest is updated'], show: [piles('Two kids', [1, 9], 2, 0, { 0: 'on' })] },
        note: 'At kid 0 the biggest pile so far is 1, and 3 reaches it. That would give true. But kid 1 has 9, so the right answer is false. First finish the search, then answer.', panels: [piles('The 9 comes later', [1, 9], 2, 0, { 0: 'on', 1: 'hit' })] },
    ];
  },
  parts: [
    { name: 'Find the biggest pile', lines: [2, 5], what: 'Walk over the piles once and keep the largest one.', why: 'This single number stands for all the other kids.' },
    { name: 'Answer for each kid', lines: [6, 7], what: 'Add the extra candies to the pile and test if it reaches the biggest one.', why: 'The sum is only used for the test. The piles themselves never change.' },
    { name: 'Return the list', lines: [8, 8], what: 'Return the list of true and false.', why: 'It has one entry for each kid, in the order of the kids.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What do we keep while we look for the biggest pile?', wrong: ['if (candies[i] > most) most = candies[i] + extraCandies;', 'if (candies[i] > candies[i - 1]) most = candies[i];'], why: ['The other kids get nothing extra. The pile to reach is the one that exists today.', 'Bigger than the kid before is not the biggest of all. A later small rise would replace a larger pile.'] },
      { line: 7, q: 'What do we write down for each kid?', wrong: ['for (const c of candies) out.push(c + extraCandies > most);', 'for (const c of candies) if (c + extraCandies >= most) out.push(true);'], why: ['A tie with the biggest pile counts too, so equal must give true.', 'The kids with false are missing. The list needs one entry for every kid.'] },
    ],
  },
  say: [
    'A kid is at the top when the new pile reaches the biggest pile that exists now. A tie is enough.',
    'That biggest pile is the same for every kid, so I find it once in a first walk.',
    'In a second walk I add the extra candies to each pile and compare it with that number.',
    'That is O(n) time, and O(1) extra space besides the answer.',
  ],
});

// 41: a row of values. homes() is the same row with the value that belongs to each place.
const row = (label, v, cls = {}, i) => A(label, v, { cls: k => cls[k] || '', ptrs: i === undefined ? [] : [{ n: 'i', i, c: 'p1' }] });
const homes = (n, cls = {}) => row('the value that belongs here', [...Array(n).keys()].map(k => k + 1), cls);

DSA.lesson(41, {
  hand: {
    ask: 'Which positive whole number is the smallest one that is not in this array?',
    why: 'Count up from 1. The 1 is in the array. The 2 is not, so the answer is 2.',
    wrong: [
      [5, 'This is the number after the largest value. But there is a gap before it: 2 is missing and smaller.'],
      [0, '0 is not in the array either, but 0 is not positive. The count starts at 1.'],
    ],
  },
  ideas: [
    {
      name: 'Try 1, 2, 3 and so on', cx: ['O(n²)', 'O(1)'],
      say: 'Start with 1. Look for it in the array. If it is there, try the next number.',
      code: ['function firstMissingPositive(nums) {', '  let v = 1;', '  while (nums.includes(v)) v++;', '  return v;', '}'],
      slow: { steps: n => n * n, why: 'includes walks over the array for each number we try. When 1 to n are all there, that is n walks.' },
      learn: 'We ask the same question again and again: is v in the array?',
    },
    {
      name: 'Put all in a set', cx: ['O(n)', 'O(n)'],
      say: 'Put every value into a set first. Then each question "is v there?" takes one step.',
      code: ['function firstMissingPositive(nums) {', '  const seen = new Set(nums);', '  let v = 1;', '  while (seen.has(v)) v++;', '  return v;', '}'],
      extra: 'It is right and fast. But the set can hold n values, and the task allows only O(1) extra memory.',
      learn: 'We need one yes or no for each number we ask about. How many can that be?',
    },
  ],
  best: { name: 'Send values home', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'An array has 4 places. What is the largest answer it can ever give?', right: '5', wrong: ['4', 'There is no limit'], show: [row('any 4 values', ['?', '?', '?', '?'])] },
      note: 'At best the 4 places hold 1, 2, 3 and 4, and then 5 is missing. Any other content leaves a gap below 5. So only the values 1 to 4 matter. Negative numbers, 0 and large numbers can be ignored.', panels: [row('the best case', [1, 2, 3, 4], { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'hit' })] },
    { ask: { q: 'We need 4 answers: is 1 there, is 2, is 3, is 4? The array has 4 places. Which place can answer for the value 3?', right: 'Index 2', wrong: ['Index 3', 'Any place that is free'], show: [row('nums', [3, 4, -1, 1])] },
      note: 'Give each value a fixed home: 1 at index 0, 2 at index 1, and v at index v − 1. With v at index v, the 4 would have no place. If a value stands at home, the answer is yes. The array itself takes the job of the set.', panels: [row('nums', [3, 4, -1, 1]), homes(4, { 2: 'hit' })] },
    { ask: { q: 'We start at index 0. The 3 must go to index 2, but −1 stands there. What do we do with the −1?', right: 'Swap it to index 0', wrong: ['Write over it, it is useless', 'Leave it, and send the 3 later'] },
      note: 'A swap loses nothing. The 3 is home now and never moves again. The −1 has no home, so it can stay at index 0 and we go to the next index. For −1 it does not matter, but the next value could be needed.', panels: [row('3 is home', [-1, 4, 3, 1], { 0: 'on', 2: 'hit' }, 0), homes(4, { 2: 'hit' })] },
    { ask: { q: 'At index 1, the 4 changed places with the 1. The 4 is home. Do we go to index 2 now?', right: 'No, first look at the value that arrived', wrong: ['Yes, one swap for each index is enough', 'Yes, the loop will meet the 1 again later'], show: [row('after the swap', [-1, 1, 3, 4], { 1: 'on', 2: 'hit', 3: 'hit' }, 1)] },
      note: 'The 1 also has a home, index 0, and i never comes back to index 1. So we stay and swap again. We move on only when the value here has no home or its home is already right.', panels: [row('1 is home too', [1, -1, 3, 4], { 0: 'hit', 1: 'on', 2: 'hit', 3: 'hit' }, 1), homes(4, { 0: 'hit', 2: 'hit', 3: 'hit' })] },
    { ask: { q: 'This is a loop inside a loop. How many swaps can there be in the whole run, for n places?', right: 'At most n', wrong: ['Up to n for each index, so n²', 'Always exactly n'] },
      note: 'Each swap fills one home with its right value, and that place is never touched again. There are only n homes. In this example 3 swaps were enough, so the run is O(n).', panels: [row('each swap filled one home', [1, -1, 3, 4], { 0: 'hit', 2: 'hit', 3: 'hit' })] },
    { ask: { q: 'A different array: [1, 1]. We are at index 1. Its value 1 belongs to index 0, but a 1 is already there. What now?', right: 'Go on, the home already says yes', wrong: ['Swap, because index 1 should hold 2', 'Swap until index 1 holds another value'], show: [row('two equal values', [1, 1], { 0: 'hit', 1: 'on' }, 1), homes(2)] },
      note: 'A swap of two equal values changes nothing, so the loop would never end. That is why the test looks at the home, not at our own index: is the right value already there?', panels: [row('the second 1 stays where it is', [1, 1], { 0: 'hit', 1: 'out' }, 1), homes(2, { 0: 'hit' })] },
    { note: 'Back to our example, with every value at home. Read from the left. Index 0 holds 1. Index 1 should hold 2, but it holds −1. If 2 were in the array, it would stand here. So 2 is the answer.', panels: [row('the first wrong place', [1, -1, 3, 4], { 0: 'hit', 1: 'bad' }, 1), homes(4, { 1: 'on' })] },
  ],
  parts: [
    { name: 'Visit each place', lines: [2, 3], what: 'Go over all indexes from left to right.', why: 'Each value must get its chance to go home.' },
    { name: 'Send values home', lines: [5, 7], what: 'While the value here is 1 to n and its home does not hold it yet, swap it home.', why: 'The swap brings in a new value, which may need to go home too.' },
    { name: 'Find the first gap', lines: [10, 11], what: 'Return i + 1 for the first index that does not hold i + 1.', why: 'All smaller numbers are at home, so this is the smallest one missing.' },
    { name: 'No gap', lines: [13, 13], what: 'Return n + 1.', why: 'The places hold exactly 1 to n.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When and how often do we swap at one index?', wrong: ['if (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {', 'while (nums[i] >= 1 && nums[i] <= n && nums[i] !== i + 1) {'], why: ['Only one swap for each index. The value that arrives may never get home.', 'With [1, 1] the swap changes nothing, and this loop never ends. Test the home, not the index.'] },
      { line: 7, q: 'How does the value go home?', wrong: ['nums[home] = nums[i];', '[nums[i], nums[nums[i] - 1]] = [nums[nums[i] - 1], nums[i]];'], why: ['This writes over the value that stood there. It may be one that we need.', 'nums[i] is written first. Then nums[i] − 1 already points to another place.'] },
      { line: 11, q: 'Which place shows the answer?', wrong: ['if (nums[i] !== i) return i;', 'if (nums[i] < 1) return i + 1;'], why: ['Index 0 is the home of 1, not of 0. The value is always one more than the index.', 'A number that is too large or a repeat can also stand in a wrong place.'] },
      { line: 13, q: 'Every place holds its own value. What is missing?', wrong: ['return n;', 'return -1;'], why: ['n is there, at the last index. The next number is the first one missing.', 'There is always an answer. After 1 to n comes n + 1.'] },
    ],
  },
  say: [
    'With n places the answer is between 1 and n + 1, so only the values 1 to n matter.',
    'A set would answer "is v there?", but the array has n places and can do it itself. Value v belongs at index v − 1.',
    'I swap each value home, and repeat for the value that arrives. If the home already holds that value, I move on.',
    'Then the first index i that does not hold i + 1 gives the answer. If there is none, it is n + 1.',
    'Each swap fixes one place for good, so there are at most n swaps: O(n) time and O(1) extra space.',
  ],
});
})();
