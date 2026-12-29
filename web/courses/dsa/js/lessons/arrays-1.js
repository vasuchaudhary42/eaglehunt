// Full lessons for js/problems/arrays-1.js. The model file for "the first idea is wrong": see section 3d of the dsa-course skill.
(() => {
// 73: the grid with its two yes/no lists around it. rows and cols say which list places are still outside the grid.
const lists = (label, m, rows, cols, cls = () => '') => {
  const tick = x => (x === null ? { v: '', c: 'out' } : { v: x ? 'yes' : 'no', c: x ? 'sel' : 'pre' });
  return G(label, [[{ v: '', c: 'none' }, ...cols.map(tick)], ...m.map((r, i) => [tick(rows[i]), ...r.map((v, j) => ({ v, c: cls(i, j) }))])]);
};
const at = (...cells) => (i, j) => { const c = cells.find(([a, b]) => a === i && b === j); return c ? c[2] : ''; };

DSA.lesson(73, {
  call: (f, d) => { const m = d.m; f(m); return m; },
  hand: {
    ask: 'Two cells of this grid are 0. Which grid is the right output?',
    why: 'The zeroes stand in rows 0 and 2 and in columns 1 and 2. Those lines are cleared. Only 5 and 8 stand in no cleared line.',
    wrong: [
      [[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 'This happens when a new 0 clears its own row and column too. Only the zeroes of the input count.'],
      [[[0, 0, 0, 0], [5, 6, 7, 8], [0, 0, 0, 0]], 'Here only the rows are cleared. Each 0 clears its column as well, so 6 and 7 must go.'],
    ],
  },
  ideas: [
    {
      name: 'Erase at once', cx: ['O(r × c × (r + c))', 'O(1)'],
      say: 'Walk over the grid. When you see a 0, clear its row and its column right away.',
      code: ['function setZeroes(m) {', '  const R = m.length, C = m[0].length;', '  for (let i = 0; i < R; i++)', '    for (let j = 0; j < C; j++)', '      if (m[i][j] === 0) {', '        for (let x = 0; x < C; x++) m[i][x] = 0;', '        for (let y = 0; y < R; y++) m[y][j] = 0;', '      }', '}'],
      fails: { d: { m: [[1, 2, 0, 4], [5, 6, 7, 8], [9, 0, 3, 1]] }, why: 'The first 0 clears row 0 and column 2. The next cell of the walk now holds a 0 that we wrote. The code cannot tell it from a real one, so it clears column 3 too. In row 1 the same happens again.' },
      learn: 'Finish reading the input before you change it.',
    },
    {
      name: 'Two lists', cx: ['O(r × c)', 'O(r + c)'],
      say: 'First only read. Write one yes or no for each row and each column. Then clear in a second walk.',
      code: ['function setZeroes(m) {', '  const R = m.length, C = m[0].length;', '  const rows = Array(R).fill(false), cols = Array(C).fill(false);', '  for (let i = 0; i < R; i++)', '    for (let j = 0; j < C; j++)', '      if (m[i][j] === 0) rows[i] = cols[j] = true;', '  for (let i = 0; i < R; i++)', '    for (let j = 0; j < C; j++)', '      if (rows[i] || cols[j]) m[i][j] = 0;', '}'],
      extra: 'It is right and fast. But it needs one extra place for each row and each column, and the best answer may use only O(1).',
      learn: 'One yes or no per row and per column is all we must remember.',
    },
  ],
  best: { name: 'Lists inside the grid', cx: ['O(r × c)', 'O(1)'] },
  see: () => {
    const T = true, N = false, X = null, a = [[1, 2, 0, 4], [5, 6, 7, 8], [9, 0, 3, 1]], b = [[1, 2, 0, 4], [5, 6, 7, 8], [0, 0, 3, 1]], c = [[1, 0, 0, 4], [5, 6, 7, 8], [0, 0, 3, 1]];
    return [
      { note: 'Here are the two lists, already filled. The row list stands on the left and the column list on top. Each list has the same size as the line of the grid beside it. Could that line hold the list?', panels: [lists('the grid with its two lists', a, [T, N, T], [N, T, T, N])] },
      { ask: { q: 'Row 2 must be cleared. Its first cell holds 9. May we write the mark over the 9?', right: 'Yes, that 9 must become 0 anyway', wrong: ['No, the 9 is still needed later on', 'Only if we first keep a copy of the whole row'] },
        note: 'The row 2 mark moves into the first cell of row 2. All of row 2 must end as 0, so this 0 is only written early. Row 1 keeps its 5, and any number but 0 means no.', panels: [lists('the row list moves into column 0', b, [T, X, X], [N, T, T, N], at([2, 0, 'hit'], [1, 0, 'pre']))] },
      { note: 'The marks for columns 1 and 2 move into row 0 in the same way. Column 2 already had a 0 there, so its mark was free.', panels: [lists('the column list moves into row 0', c, [T, X, X], [N, X, X, X], at([0, 1, 'hit'], [0, 2, 'hit'], [2, 0, 'sel'], [1, 0, 'pre'], [0, 3, 'pre']))] },
      { ask: { q: 'Two list places are left: row 0 and column 0. Which cell would each of them use?', right: 'Both would need the same corner cell', wrong: ['Two different cells', 'Any cell that is free'] },
        note: 'Row 0 says yes and column 0 says no. One corner cell cannot say both. So these two answers stay outside the grid, in two variables: firstRow and firstCol.', panels: [lists('two answers do not fit', c, [T, X, X], [N, X, X, X], at([0, 0, 'bad'], [2, 0, 'sel'], [0, 1, 'sel'], [0, 2, 'sel']))] },
      { ask: { q: 'Later the code looks only at row 0: 1, 0, 0, 4. How does it see which 0 was in the input?', right: 'It cannot see that', wrong: ['The first 0 from the left is the real one', 'A mark has another value than a real 0'] },
        note: 'A mark and a real 0 look the same. So the order matters: first save firstRow and firstCol, and only then write marks.', panels: [lists('a mark looks like a real 0', c, [T, X, X], [N, X, X, X], at([0, 1, 'on'], [0, 2, 'on'], [2, 0, 'sel']))] },
    ];
  },
  parts: [
    { name: 'Save', lines: [2, 4], what: 'Ask the first row and the first column if they have a 0 of their own.', why: 'After marking, nobody can tell their own zeroes from our marks.' },
    { name: 'Mark', lines: [6, 8], what: 'For each inside 0, write 0 at the start of its row and at the top of its column.', why: 'Both cells must become 0 anyway, so no value is lost.' },
    { name: 'Fill', lines: [10, 12], what: 'Clear each inside cell whose row mark or column mark is 0.', why: 'Both loops start at 1, so the marks stay safe until every cell has read them.' },
    { name: 'Clean up', lines: [14, 15], what: 'Clear the first row and the first column if their saved answer is yes.', why: 'This comes last. A cleared first row would look like a mark on every column.' },
  ],
  build: {
    blocks: [[3, 4], [6, 8], [10, 12], [14, 15]],
    tips: [[3, 0, 'The clean-up uses firstRow and firstCol before they are saved.'], [2, 1, 'The fill runs before the marks are written, so it misses rows and columns.'], [1, 0, 'The flags are saved after marking. A mark in the first row now looks like a real 0.'], [3, 2, 'The first row is cleared too early. The fill then reads every top cell as a mark.']],
  },
  say: [
    'If I erase while I read, I will read my own zeroes as input. So I first remember, then erase.',
    'I need one yes or no per row and per column. Two lists do that in O(rows + columns) space.',
    'The first row and the first column have exactly those sizes, so they can be the lists. I save their own state in two flags first.',
    'I fill the inside from the marks and clear the first row and column last. That is O(rows × columns) time and O(1) extra space.',
  ],
});
})();
