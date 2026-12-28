// Full lessons for js/problems/dp-3.js: tables with two directions. See section 3d of the dsa-course skill.
(() => {
// A table with headings. vals: rows of values, null for a cell that is not filled yet. cls: { on: ['1,2'], sel: [...] }, row and column.
const tab = (label, rh, ch, vals, cls = {}) => G(label, vals.map((r, i) => r.map((v, j) => ({ v: v === null ? '' : v === true ? 'T' : v === false ? 'F' : v, c: Object.keys(cls).find(k => cls[k].includes(`${i},${j}`)) || '' }))), { rh, ch });
// The starts of a text, from the empty one (∅) to the whole text.
const starts = s => ['∅', ...Array.from(s, (_, i) => s.slice(0, i + 1))];
// Fill a table of (m + 1) × (n + 1) cells with the rule f(dp, i, j), row by row.
const fill = (m, n, f) => { const dp = []; for (let i = 0; i <= m; i++) { dp.push([]); for (let j = 0; j <= n; j++) dp[i][j] = f(dp, i, j); } return dp; };
// The same table with only some cells shown.
const only = (dp, keep) => dp.map((r, i) => r.map((v, j) => (keep(i, j) ? v : null)));
const upTo = (a, b) => (i, j) => i === 0 || j === 0 || i < a || (i === a && j <= b);   // first lines, and all cells up to (a, b)
const edge = (i, j) => i === 0 || j === 0;
// A few texts as rows of cells. rows: [[name, letters, { place: class }], ...]
const texts = (label, n, rows) => G(label, rows.map(([, s, c = {}]) => Array.from({ length: n }, (_, k) => (k < s.length ? { v: s[k], c: c[k] || '' } : { v: '', c: 'none' }))), { rh: rows.map(r => r[0]), ch: Array.from({ length: n }, (_, k) => k) });
const choose = (n, k) => { let r = 1; for (let x = 1; x <= k; x++) r = r * (n - k + x) / x; return Math.round(r); };

// ---------- 62 ----------
const W = fill(2, 3, (dp, i, j) => (i === 0 || j === 0 ? 1 : dp[i - 1][j] + dp[i][j - 1]));
const grid = (label, keep, cls) => tab(label, [0, 1, 2], [0, 1, 2, 3], only(W, keep), cls);

DSA.lesson(62, {
  hand: {
    ask: 'The grid has 3 rows and 4 columns. How many routes lead from the top left to the bottom right cell?',
    why: 'Each route has 3 moves right and 2 moves down. If the first move down is move 1, there are 4 places for the second. Then 3, 2 and 1. Together 10.',
    wrong: [
      [5, 'This is the length of a route: 3 moves right and 2 moves down. We want the number of different routes.'],
      [35, 'This counts 3 moves down and 4 moves right. But 3 rows need only 2 moves down, and 4 columns only 3 moves right.'],
    ],
  },
  ideas: [
    {
      name: 'Walk every route', cx: ['O(2^(m+n))', 'O(m + n)'],
      say: 'Go right and go down from each cell. Each time you reach the goal, that is one route.',
      code: ['function uniquePaths(m, n) {', '  const walk = (i, j) => {', '    if (i === m || j === n) return 0;               // outside the grid', '    if (i === m - 1 && j === n - 1) return 1;       // the goal', '    return walk(i + 1, j) + walk(i, j + 1);', '  };', '  return walk(0, 0);', '}'],
      slow: { steps: n => choose(2 * n - 2, n - 1), why: 'It finds the routes one by one. With 17 rows and 17 columns there are 601 million, and all of them run through the same 289 cells.' },
      learn: 'Many routes meet in the same cell. So let each cell remember one number.',
    },
  ],
  best: { name: 'One number per cell', cx: ['O(m × n)', 'O(m × n)'], steps: n => n * n },
  sizes: { of: 'rows and columns', n: [3, 10, 17] },
  see: () => [
    { ask: { q: 'The robot starts in cell (0, 0). In how many ways can it get to the marked cell (1, 1)?', right: '2', wrong: ['1', '3'], show: [grid('ways to reach cell (1, 1)', () => false, { sel: ['0,0'], on: ['1,1'] })] },
      note: 'Right then down, or down then right. We write this 2 into the cell. Every cell of our table dp gets such a number: dp[i][j] is the number of routes from the start to row i, column j. The row always comes first. The goal is dp[2][3].', panels: [grid('dp[i][j] = routes to this cell', (i, j) => i === 1 && j === 1, { sel: ['0,0'], on: ['1,1'] })] },
    { ask: { q: 'Which cells can we fill at once, without any calculation?', right: 'Row 0 and column 0, all with 1', wrong: ['Row 0 and column 0, with 0, 1, 2 and so on', 'Only the start, all others need a sum'] },
      note: 'To stay in row 0 the robot can only go right. To stay in column 0 it can only go down. So there is one way to each of these cells. The start itself also counts 1.', panels: [grid('first row and first column', edge, { hit: ['0,0', '0,1', '0,2', '0,3', '1,0', '2,0'] })] },
    { ask: { q: 'Now cell (1, 2). Think of the last move of any route that ends there. Where did the robot stand before it?', right: 'In (0, 2) or in (1, 1)', wrong: ['In (0, 1), (0, 2) or (1, 1)', 'In any cell of row 0'], show: [grid('the last move into (1, 2)', upTo(1, 1), { on: ['1,2'] })] },
      note: 'The last move was down, from the cell above, or right, from the cell on the left. There is no third move. So these two cells know everything about (1, 2).', panels: [grid('two cells lead into (1, 2)', upTo(1, 1), { on: ['1,2'], sel: ['0,2', '1,1'] })] },
    { ask: { q: 'One route reaches the cell above, and two routes reach the cell on the left. How many reach (1, 2)?', right: '3, the sum', wrong: ['2, the larger number', '4, the sum and one more move'] },
      note: 'Each old route gets one more move, and stays one route. The two groups end with a different move, so no route is in both. Every route ends with one of the two moves, so none is missing.', panels: [grid('1 from above + 2 from the left', upTo(1, 2), { on: ['1,2'], sel: ['0,2', '1,1'] }), G('the three routes (R = right, D = down)', [[{ v: 'RR', c: '' }, { v: 'D', c: 'sel' }], [{ v: 'RD', c: '' }, { v: 'R', c: 'sel' }], [{ v: 'DR', c: '' }, { v: 'R', c: 'sel' }]], { ch: ['before', 'last move'] })] },
    { ask: { q: 'Which order of filling does not work?', right: 'Row by row, from the bottom up', wrong: ['Row by row, from the top down', 'Column by column, from the left'] },
      note: 'A cell needs the number above it and the number on its left. The code goes row by row from the top, and from left to right in each row. So both numbers are there: here 3 and 3.', panels: [grid('(2, 2) finds both numbers ready', upTo(2, 1), { on: ['2,2'], sel: ['1,2', '2,1'] })] },
    { note: '3 + 3 = 6, and then 4 + 6 = 10. We counted ten routes and never walked one of them. Four questions built this table, and they build every table. What does one cell mean? Which cells are known? What was the last move? In which order do we fill?', panels: [grid('the full table', () => true, { hit: ['2,3'], sel: ['1,3', '2,2'] })] },
  ],
  parts: [
    { name: 'The table', lines: [2, 2], what: 'Make one number for each cell and start all of them with 1.', why: 'For the first row and column 1 is already the answer. The other cells are written over later.' },
    { name: 'Add two neighbours', lines: [3, 5], what: 'Go row by row. Each cell is the cell above plus the cell on the left.', why: 'These are the only two places the last move can come from. The loops start at 1, because row 0 and column 0 lack a neighbour.' },
    { name: 'Answer', lines: [6, 6], what: 'Return the number in the last row and column.', why: 'That cell is the goal, and its number counts the routes to it.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What stands in the table before the loops?', wrong: ['const dp = Array.from({ length: m }, () => new Array(n).fill(0));'], why: ['All sums grow out of the first row and column. With 0 there, every sum is 0.'] },
      { line: 5, q: 'How does a cell get its number?', wrong: ['dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]) + 1;', 'dp[i][j] = dp[i - 1][j] + dp[i][j - 1] + dp[i - 1][j - 1];'], why: ['This counts the moves of one route, not the routes. For 3 rows and 4 columns it gives 5.', 'The third number adds a diagonal move, and the robot has no such move.'] },
      { line: 6, q: 'Which cell is the goal?', wrong: ['return dp[m][n];'], why: ['The rows are numbered from 0 to m − 1. There is no row m, so the code stops with an error.'] },
    ],
  },
  say: [
    'One cell of my table holds the number of routes from the start to that cell.',
    'The last move into a cell comes from above or from the left. The two groups share no route, so I add the two numbers.',
    'In the first row and the first column there is only one way, so they are all 1.',
    'I fill row by row, so both neighbours are ready. That is O(m × n) time and space. I read only the row above and the current one, so one row would be enough.',
  ],
});

// ---------- 1143 ----------
const LS = 'abab', LT = 'baba';
const C = fill(4, 4, (dp, i, j) => (i === 0 || j === 0 ? 0 : LS[i - 1] === LT[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])));
const lcs = (label, keep, cls) => tab(label, starts(LS), starts(LT), only(C, keep), cls);

DSA.lesson(1143, {
  call: (f, d) => f(d.s, d.t),
  hand: {
    preset: 1,
    ask: 'How long is the longest text you can get from both by deleting letters?',
    why: 'Delete the last b of "abab" and the first b of "baba": both become "aba". Length 4 would need two equal texts.',
    wrong: [
      [4, 'Both texts have two a and two b. But the letters that stay keep their order, and the two full texts are different.'],
      [0, 'This compares place by place: a with b, b with a. After deleting letters, a letter may meet one from another place.'],
    ],
  },
  ideas: [
    {
      name: 'Take the next match', cx: ['O(m + n)', 'O(1)'],
      say: 'Walk over s. For each letter, look for it in the rest of t. If it is there, take it and go on behind it.',
      code: ['function longestCommonSubsequence(s, t) {', '  let count = 0, from = 0;', '  for (const c of s) {', '    const at = t.indexOf(c, from);', '    if (at >= 0) { count++; from = at + 1; }', '  }', '  return count;', '}'],
      fails: { d: { s: 'cab', t: 'abc' }, why: 'The c finds its partner at the very end of t. After it nothing is left for a and b. It was better to leave the c out and take "ab".' },
      learn: 'A letter that fits is not always worth taking. We must compare taking it with leaving it out.',
    },
    {
      name: 'Try both choices', cx: ['O(2^(m+n))', 'O(m + n)'],
      say: 'Look at the last letters of both texts. Drop the one, drop the other, or pair them if they are equal. Keep the best result.',
      code: ['function longestCommonSubsequence(s, t) {', '  const best = (i, j) => {          // for the first i letters of s and the first j of t', '    if (i === 0 || j === 0) return 0;', '    let most = Math.max(best(i - 1, j), best(i, j - 1));', '    if (s[i - 1] === t[j - 1]) most = Math.max(most, best(i - 1, j - 1) + 1);', '    return most;', '  };', '  return best(s.length, t.length);', '}'],
      slow: { steps: n => 2 * choose(2 * n, n) - 1, why: 'Dropping a letter of s and then one of t leads to the same question as the other way round. The steps are for texts without a common letter. The task allows 1000 letters, and that would never finish.' },
      learn: 'Each question is only a pair: how many letters of s, and how many of t. There are few pairs, so store every answer.',
    },
  ],
  best: { name: 'A table of all pairs', cx: ['O(m × n)', 'O(m × n)'], steps: n => n * n },
  sizes: { of: 'letters in each text', n: [5, 10, 20] },
  see: () => [
    { ask: { q: 'A row is a start of s = "abab". A column is a start of t = "baba". The marked cell asks for the longest common text of "aba" and "ba". What is it?', right: '2', wrong: ['1', '3'], show: [lcs('example 2: starts of s (rows) and of t (columns)', () => false, { on: ['3,2'] })] },
      note: '"ba" is in both, so the cell holds 2. Row "aba" is i = 3 and column "ba" is j = 2. So dp[i][j] is the longest length for the first i letters of s and the first j letters of t. The last cell is our real question.', panels: [lcs('dp[3][2] = 2', (i, j) => i === 3 && j === 2, { on: ['3,2'], sel: ['4,4'] })] },
    { ask: { q: 'The heading ∅ stands for a start with no letters. What belongs in this extra row and column?', right: '0 in every cell', wrong: ['1 in every cell', 'The number of letters: 0, 1, 2, 3, 4'] },
      note: 'An empty text shares no letter with any other text. These zeros need no calculation. They are the ground on which row 1 and column 1 are built. So the table has one row and one column more than the texts have letters.', panels: [lcs('the empty text', edge, { hit: ['0,0', '0,1', '0,2', '0,3', '0,4', '1,0', '2,0', '3,0', '4,0'] })] },
    { ask: { q: 'Now "aba" and "baba". Both end in a, and we pair these two letters. Which smaller question is left?', right: '"ab" and "bab"', wrong: ['"ab" and "baba"', '"aba" and "bab"'], show: [lcs('"aba" and "baba"', upTo(3, 3), { on: ['3,4'] })] },
      note: 'Each a can be used once, so both texts lose their last letter. That is the cell one up and one to the left, the diagonal cell. It says 2. With our pair it is 2 + 1 = 3.', panels: [lcs('equal letters: diagonal + 1', upTo(3, 4), { on: ['3,4'], sel: ['2,3'] })] },
    { ask: { q: 'Say the best common text ends with the last a of s, but takes the a at place 1 of t. We move the pair to the last a of t. What happens to the length?', right: 'It stays the same', wrong: ['It becomes one smaller', 'It becomes one larger'], show: [texts('the pair before we move it', 4, [['s', 'aba', { 2: 'on' }], ['t', 'baba', { 1: 'on' }]])] },
      note: 'Nothing stands behind the last letters, so the move breaks no other pair. With s and t swapped it is the same. If neither last a were used, we could add this pair and gain one. Both cannot have other partners, because those pairs would cross. So pairing equal last letters is never worse.', panels: [texts('the pair after the move', 4, [['s', 'aba', { 2: 'hit' }], ['t', 'baba', { 3: 'hit', 1: 'pre' }]])] },
    { ask: { q: 'Now "ab" and "baba". The last letters are b and a. What is sure about them?', right: 'At least one of them is not used', wrong: ['Neither of them is used', 'Both are used, but in two different pairs'], show: [lcs('"ab" and "baba"', upTo(2, 3), { on: ['2,4'] })] },
      note: 'If both were used, each would be the last letter of the common text. But they differ. So one can go. Without the b we ask the cell above: 1. Without the a we ask the cell on the left: 2. We take the larger one.', panels: [lcs('different letters: the larger neighbour', upTo(2, 4), { on: ['2,4'], sel: ['1,4', '2,3'] })] },
    { ask: { q: 'We go row by row from the top. Say we fill each row from right to left. Which cell is then not ready?', right: 'The one on the left', wrong: ['The one above', 'The diagonal one'] },
      note: 'So we fill from the top to the bottom, and each row from left to right. Then all three cells are ready. The last cell compares b with a: above it stands 3 and on its left 3. So the answer for the full texts is 3.', panels: [lcs('the full table', () => true, { hit: ['4,4'], sel: ['3,4', '4,3'] })] },
  ],
  parts: [
    { name: 'The table', lines: [2, 2], what: 'Make one row and one column more than there are letters, all 0.', why: 'Row 0 and column 0 stand for an empty text, and their answer is 0.' },
    { name: 'Every pair of starts', lines: [3, 5], what: 'For each pair of starts, compare their last letters.', why: 'Row i stands for the first i letters. Its last letter has the index i − 1, because indexes begin at 0.' },
    { name: 'Equal letters', lines: [6, 6], what: 'Take the diagonal cell and add 1.', why: 'The pair uses one letter of each text, and pairing them is never worse.' },
    { name: 'Different letters', lines: [7, 7], what: 'Take the larger of the cell above and the cell on the left.', why: 'One of the two letters is not used. We do not know which one, so we compare both cases.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the last cell.', why: 'It stands for all letters of s and all letters of t.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which letters does the cell compare?', wrong: ['dp[i][j] = s[i] === t[j]'], why: ['Row i ends with the letter at index i − 1. This reads the letter behind it. In the last cell both letters do not exist, and that counts as equal.'] },
      { line: 6, q: 'The letters are equal. What is the value?', wrong: ['? Math.max(dp[i - 1][j], dp[i][j - 1]) + 1', '? dp[i - 1][j] + 1'], why: ['A neighbour may have used one of these letters already. For "a" and "aa" this gives 2.', 'The cell above still has the last letter of t. It may be counted there already, so it counts twice.'] },
      { line: 7, q: 'The letters are different. What is the value?', wrong: [': 0;', ': dp[i - 1][j - 1];'], why: ['This forgets what was found before. It would be right only for a piece without gaps.', 'This drops both letters. One of them may still find a partner in the other text.'] },
    ],
  },
  say: [
    'One cell answers the question for the first i letters of s and the first j letters of t.',
    'If the last letters are equal, I pair them. That is the diagonal cell plus 1, and it is never worse than another choice.',
    'If they differ, at least one of them is not used. So I take the larger of the cell above and the cell on the left.',
    'Row 0 and column 0 stand for an empty text and hold 0. I fill row by row.',
    'That is one small step per pair, so O(m × n) time and space.',
  ],
});

// ---------- 72 ----------
const ES = 'horse', ET = 'ros';
const E = fill(5, 3, (dp, i, j) => (i === 0 ? j : j === 0 ? i : ES[i - 1] === ET[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])));
const edit = (label, keep, cls) => tab(label, starts(ES), starts(ET), only(E, keep), cls);
const calls3 = n => fill(n, n, (dp, i, j) => (i === 0 || j === 0 ? 1 : 1 + dp[i - 1][j - 1] + dp[i - 1][j] + dp[i][j - 1]))[n][n];

DSA.lesson(72, {
  call: (f, d) => f(d.s, d.t),
  hand: {
    ask: 'What is the smallest number of steps from the first word to the second?',
    why: 'Replace h by r: "rorse". Delete the second r: "rose". Delete the e: "ros". That is 3 steps.',
    wrong: [
      [4, 'This compares place by place: replace h by r and r by s, then delete s and e. A deletion in the middle is cheaper.'],
      [2, 'This is only the difference in length. Two deletions of "horse" can never give "ros", because the o stands before the r.'],
    ],
  },
  ideas: [
    {
      name: 'Place by place', cx: ['O(m + n)', 'O(1)'],
      say: 'Compare the letters at the same places and count the different ones. Then add the difference in length.',
      code: ['function minDistance(s, t) {', '  let steps = Math.abs(s.length - t.length);', '  for (let i = 0; i < Math.min(s.length, t.length); i++)', '    if (s[i] !== t[i]) steps++;', '  return steps;', '}'],
      fails: { d: { s: 'sea', t: 'eat' }, why: 'Not one place has equal letters, so it counts 3. But if the s goes, all later letters move one place, and "ea" fits at once.' },
      learn: 'Inserting or deleting moves all later letters. So a letter may have to meet one at another place.',
    },
    {
      name: 'Try all three edits', cx: ['O(3^(m+n))', 'O(m + n)'],
      say: 'Look at the last letters. If they are equal, both are done. If not, one edit is needed: try all three kinds and take the cheapest.',
      code: ['function minDistance(s, t) {', '  const cost = (i, j) => {          // the first i letters of s, the first j of t', '    if (i === 0) return j;', '    if (j === 0) return i;', '    if (s[i - 1] === t[j - 1]) return cost(i - 1, j - 1);', '    return 1 + Math.min(cost(i - 1, j - 1), cost(i - 1, j), cost(i, j - 1));', '  };', '  return cost(s.length, t.length);', '}'],
      slow: { steps: calls3, why: 'Each call starts up to three more. Different edits soon lead to the same pair of words, and that pair is worked out again each time. The task allows 500 letters, and that would never finish.' },
      learn: 'Every call is about a start of s and a start of t. Store one answer for each pair of starts.',
    },
  ],
  best: { name: 'A table of all pairs', cx: ['O(m × n)', 'O(m × n)'], steps: n => n * n },
  sizes: { of: 'letters in each word', n: [3, 6, 12] },
  see: () => [
    { ask: { q: 'A row is a start of "horse". A column is a start of "ros". The marked cell asks for the fewest steps from "ho" to "ro". What does it hold?', right: '1', wrong: ['0', '2'], show: [edit('from the row word to the column word', () => false, { on: ['2,2'] })] },
      note: 'Replace h by r, and that is all. "ho" is i = 2 and "ro" is j = 2. So dp[i][j] is the smallest number of steps from the first i letters of s to the first j letters of t.', panels: [edit('dp[2][2] = 1', (i, j) => i === 2 && j === 2, { on: ['2,2'] })] },
    { ask: { q: '∅ stands for a word with no letters. What does the cell in row ∅ and column "ros" hold?', right: '3', wrong: ['0', '1'] },
      note: 'From nothing to "ros" we must insert 3 letters. So the first row counts inserts: 0, 1, 2, 3. The first column counts deletions: from "horse" to nothing it takes 5.', panels: [edit('the empty word', edge, { hit: ['0,0', '0,1', '0,2', '0,3', '1,0', '2,0', '3,0', '4,0', '5,0'] })] },
    { ask: { q: 'Now the last cell, "horse" to "ros". Say the others are known. The last letters are e and s. Say one of our edits deletes the e. What else must be done?', right: 'Change "hors" into "ros"', wrong: ['Change "horse" into "ro"', 'Change "hors" into "ro"'], show: [edit('the last letters e and s differ', (i, j) => !(i === 5 && j === 3), { on: ['5,3'] })] },
      note: 'Edits may be done in any order, so we can look at this one alone. Only the first word gets shorter. The target still needs all its letters. One letter less in the first word is one row up. So delete looks at the cell above: 2 + 1 = 3.', panels: [edit('delete e: the cell above, 2 + 1', (i, j) => !(i === 5 && j === 3), { on: ['5,3'], sel: ['4,3'] })] },
    { ask: { q: 'Another way: we insert an s behind the e. It becomes the last s of "ros". What else must be done?', right: 'Change "horse" into "ro"', wrong: ['Change "hors" into "ros"', 'Change "hors" into "ro"'] },
      note: 'The new s fills the last place of the target, so that place is done. The e is still there and must be handled. One letter less in the target is one column to the left. So insert looks at the left cell: 4 + 1 = 5.', panels: [edit('insert s: the cell on the left, 4 + 1', (i, j) => !(i === 5 && j === 3), { on: ['5,3'], sel: ['5,2'] })] },
    { ask: { q: 'The third way: replace the e by s. Which cell knows the rest of the cost?', right: 'The diagonal one', wrong: ['The one above', 'The one on the left'] },
      note: 'The e is used up, and the last s of the target is made. Both words get shorter: "hors" to "ro" costs 3, so this way costs 4. Now we compare 3, 5 and 4. The cheapest is delete, so the cell gets 3.', panels: [edit('replace: the diagonal cell, 3 + 1', () => true, { on: ['5,3'], sel: ['4,2'] }), G('which word loses its last letter?', [[{ v: 'first', c: '' }, { v: 'above', c: '' }, { v: '2 + 1', c: 'hit' }], [{ v: 'target', c: '' }, { v: 'left', c: '' }, { v: '4 + 1', c: '' }], [{ v: 'both', c: '' }, { v: 'diagonal', c: '' }, { v: '3 + 1', c: '' }]], { rh: ['delete', 'insert', 'replace'], ch: ['shorter', 'cell', 'cost'] })] },
    { ask: { q: 'Now "hor" to "r". Both end in r. The diagonal cell asks about "ho" and nothing, and it holds 2. What is the cost here?', right: '2, both r stay as they are', wrong: ['3, each cell adds one step', '0, because the letters are equal'], show: [edit('equal last letters', upTo(3, 0), { on: ['3,1'], sel: ['2,0'] })] },
      note: 'The two r already fit, so we pay nothing and copy the diagonal: 2. The next picture asks if an edit could be cheaper.', panels: [edit('equal letters: copy the diagonal', upTo(3, 1), { on: ['3,1'], sel: ['2,0'] })] },
    { ask: { q: 'We could still delete the r of "hor". The cell above asks "ho" to "r", the diagonal cell "ho" to nothing. How far can the cell above be below the diagonal one?', right: 'By 1 at most, as one letter is one edit', wrong: ['By any number, they are different questions', 'Never, because a longer target always costs more'] },
      note: 'Go from "ho" to "r", then delete that r. So the diagonal is never more than the cell above + 1. And that is just what the delete way costs: here 3. Insert is the same with the left cell: here 4. So the free copy, 2, always wins or ties.', panels: [edit('delete 2 + 1, insert 3 + 1, copy 2', upTo(3, 1), { on: ['3,1'], hit: ['2,0'], sel: ['2,1', '3,0'] })] },
    { note: 'Every cell looks up, left or diagonally. So the code goes row by row from the top, and from left to right. The last cell stands for both full words: 3 steps.', panels: [edit('the full table', () => true, { hit: ['5,3'] })] },
  ],
  parts: [
    { name: 'The table', lines: [2, 3], what: 'Row 0 holds 0, 1, 2 and so on, and column 0 too. All other cells start with 0.', why: 'From an empty word we insert j letters. To an empty word we delete i letters.' },
    { name: 'Every pair of starts', lines: [4, 6], what: 'For each pair of starts, compare the last letters.', why: 'The first i letters end at index i − 1, and the first j letters at index j − 1.' },
    { name: 'Equal letters', lines: [7, 7], what: 'Copy the diagonal cell and add nothing.', why: 'The two letters already fit. An edit here costs 1 and saves at most 1, so it cannot win.' },
    { name: 'One edit', lines: [8, 10], what: 'Pay 1 and add the cheapest of three cells: diagonal, above, left.', why: 'Replace settles the last letter of both words, delete only that of s, insert only that of t.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the last cell.', why: 'It stands for the two full words.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What stands in the first row and the first column?', wrong: ['Array.from({ length: t.length + 1 }, () => 0));'], why: ['With 0 there, going to or from an empty word is free. For "" and "ab" this gives 0, not 2.'] },
      { line: 7, q: 'The letters are equal. What does the cell cost?', wrong: ['? 1 + dp[i - 1][j - 1]', '? 0'], why: ['A letter that stays is no edit. This makes two equal words cost something.', 'Only this pair is free. The letters before it may still need edits.'] },
      { line: 8, q: 'The letters differ. How does the calculation begin?', wrong: [': Math.min(dp[i - 1][j - 1],', ': 1 + Math.max(dp[i - 1][j - 1],'], why: ['The edit itself is not paid here. Then "a" to "b" costs nothing.', 'We may choose the edit, so we want the cheapest way, not the most expensive one.'] },
    ],
  },
  say: [
    'One cell holds the fewest steps from the first i letters of s to the first j letters of t.',
    'If the last letters are equal, I copy the diagonal cell. An edit there could save at most the 1 it costs.',
    'If they differ, I pay one edit. Delete looks at the cell above, insert at the left one, and replace at the diagonal one. I take the cheapest.',
    'The first row is all inserts, and the first column is all deletions.',
    'I fill row by row: O(m × n) time and space, or two rows if memory matters.',
  ],
});

// ---------- 97 ----------
const M1 = 'ab', M2 = 'ac', M3 = 'acab';
const M = fill(2, 2, (dp, i, j) => (i === 0 && j === 0) || (i > 0 && dp[i - 1][j] && M1[i - 1] === M3[i + j - 1]) || (j > 0 && dp[i][j - 1] && M2[j - 1] === M3[i + j - 1]));
const mix = (label, keep, cls) => tab(label, starts(M1), starts(M2), only(M, keep), cls);
const s3 = (label, cls) => texts(label, 4, [['s3', M3, cls]]);

DSA.lesson(97, {
  hand: {
    preset: 2,
    ask: 'Can we mix s1 and s2 so that s3 comes out?',
    why: 'The first two letters of s3 are a and a. One of them must come from s2. But in "ba" the b stands first, so it would have to come out before that a.',
    wrong: [
      [true, 'All letters are there: two a and two b. But the letters of s2 must keep their order, and its b comes before its a.'],
    ],
  },
  ideas: [
    {
      name: 'Take from s1 first', cx: ['O(m + n)', 'O(1)'],
      say: 'Walk over s3 with one pointer in each text. If the next letter of s1 fits, take it. If not, try s2.',
      code: ['function isInterleave(s1, s2, s3) {', '  if (s1.length + s2.length !== s3.length) return false;', '  let i = 0, j = 0;', '  for (const c of s3) {', '    if (i < s1.length && s1[i] === c) i++;', '    else if (j < s2.length && s2[j] === c) j++;', '    else return false;', '  }', '  return true;', '}'],
      fails: { d: { s1: 'ab', s2: 'ac', s3: 'acab' }, why: 'Both texts offer an a. The code takes the one of s1. Now it needs a c, but s1 offers b and s2 still offers its a. With the a of s2 it would have worked.' },
      learn: 'When both letters fit, nobody can know yet which one is right. We must keep both ways open.',
    },
    {
      name: 'Try both texts', cx: ['O(2^(m+n))', 'O(m + n)'],
      say: 'At each letter of s3, take it from s1 if it fits, and also try s2 if it fits. One good way is enough.',
      code: ['function isInterleave(s1, s2, s3) {', '  if (s1.length + s2.length !== s3.length) return false;', '  const go = (i, j) => {            // i letters of s1 and j of s2 are used', '    if (i + j === s3.length) return true;', '    const c = s3[i + j];', '    return (i < s1.length && s1[i] === c && go(i + 1, j)) ||', '           (j < s2.length && s2[j] === c && go(i, j + 1));', '  };', '  return go(0, 0);', '}'],
      slow: { steps: n => choose(2 * n, n), why: 'Take two texts of only a, and an s3 of a with a b at the end. Every mix fails, but only at the last letter, so all are tried. The task allows 100 letters in each text. That would never finish.' },
      learn: 'It does not matter in which order the letters were taken. Only i and j matter: how many are used from each text.',
    },
  ],
  best: { name: 'A table of T and F', cx: ['O(m × n)', 'O(m × n)'], steps: n => n * n },
  sizes: { of: 'letters in each text', n: [5, 10, 20] },
  see: () => [
    { ask: { q: 'We mix "ab" and "ac" to get "acab". Say 1 letter of s1 and 2 letters of s2 are used. Which place of s3 was written last?', right: 'Place 2', wrong: ['Place 3', 'It depends on the order in which we took them'], show: [texts('another input: used letters are marked', 4, [['s1', M1, { 0: 'sel' }], ['s2', M2, { 0: 'sel', 1: 'sel' }], ['s3', M3]])] },
      note: '1 + 2 = 3 letters are written, at the places 0, 1 and 2. So the last one has the index i + j − 1. If we know i and j, we also know where we are in s3. That is why two directions are enough for three texts.', panels: [texts('i = 1, j = 2: three letters of s3 are done', 4, [['s1', M1, { 0: 'sel' }], ['s2', M2, { 0: 'sel', 1: 'sel' }], ['s3', M3, { 0: 'pre', 1: 'pre', 2: 'on' }]])] },
    { ask: { q: 'Rows are starts of s1, columns are starts of s2. The marked cell uses "a" and "a". Can they be mixed to the first two letters of s3?', right: 'No, there is no c in them', wrong: ['Yes, the a of s3 fits both', 'No, two letters are never enough'], show: [mix('used from s1 (rows) and s2 (columns)', () => false, { on: ['1,1'] }), s3('its goal: the first two letters', { 0: 'sel', 1: 'sel' })] },
      note: 'So this cell is F, for false. In words: dp[i][j] looks at the first i letters of s1 and the first j letters of s2. It says if they can be mixed to the first i + j letters of s3.', panels: [mix('dp[1][1] is F', (i, j) => i === 1 && j === 1, { bad: ['1,1'] }), s3('its goal: the first two letters', { 0: 'sel', 1: 'sel' })] },
    { ask: { q: 'Row ∅ takes no letter from s1. What do its cells tell us?', right: 'If s3 begins with this start of s2', wrong: ['If this start of s2 is as long as s3', 'Nothing, so all of them are F'] },
      note: 'With only one text there is nothing to mix. "a" and "ac" are beginnings of s3, so row ∅ is T, T, T. In column ∅ the start "ab" is F, because s3 begins with "ac". The corner is T: nothing gives nothing.', panels: [mix('only one text is used', edge, { hit: ['0,0', '0,1', '0,2', '1,0'], bad: ['2,0'] })] },
    { ask: { q: 'Now "a" from s1 and "ac" from s2. The goal is "aca". Which text can give its last letter, the a?', right: 'Only s1', wrong: ['Only s2', 'Each of the two'], show: [mix('the last letter of "aca"', upTo(1, 1), { on: ['1,2'] }), s3('its goal', { 0: 'sel', 1: 'sel', 2: 'on' })] },
      note: 'The last used letter of s1 is a, and it fits. The last used letter of s2 is c. Before that a, no letter of s1 was used: that is the cell above. It is T, so "ac" could be built, and this cell is T too.', panels: [mix('from s1: look above', upTo(1, 2), { on: ['1,2'], sel: ['0,2'] }), s3('its goal', { 0: 'sel', 1: 'sel', 2: 'on' })] },
    { ask: { q: 'Now "ab" from s1 and "a" from s2. The goal is "aca" again, and the a of s2 fits. What else must be true?', right: '"ab" alone gives "ac"', wrong: ['"a" and "a" give "ac"', 'Nothing else, the letter fits'], show: [mix('does the a of s2 come last?', upTo(2, 0), { on: ['2,1'] }), s3('its goal', { 0: 'sel', 1: 'sel', 2: 'on' })] },
      note: 'Without the a of s2 we stand in the cell on the left. It is F: "ab" is not "ac". So the letter fits, but the part before it cannot be built. This cell is F.', panels: [mix('from s2: look left', upTo(2, 1), { bad: ['2,1'], sel: ['2,0'] }), s3('its goal', { 0: 'sel', 1: 'sel', 2: 'on' })] },
    { ask: { q: 'In the last cell, the b of s1 fits and the cell above is T. The c of s2 does not fit. What do we write?', right: 'T, one good way is enough', wrong: ['F, both ways must work', 'T, because both cells beside it are T'] },
      note: 'So the answer is true. Look at the cells "a" from s1 and "a" from s2 alone: both are T. The first idea kept only one of them. The table keeps both. Each cell looks only up and left, so we fill row by row.', panels: [mix('the full table', () => true, { hit: ['2,2'], sel: ['0,1', '1,0'] })] },
  ],
  parts: [
    { name: 'Check the length', lines: [2, 3], what: 'If the lengths do not add up, return false.', why: 'Every letter must be used once. The table cannot see letters that s3 has too many.' },
    { name: 'The table', lines: [4, 5], what: 'All cells start as false. Only the corner is true.', why: 'No letters from both texts give the empty text. Every other T grows out of this one.' },
    { name: 'Which letter comes last', lines: [6, 9], what: 'For each pair i and j, read the letter of s3 at index i + j − 1.', why: 'i + j letters are used, and indexes begin at 0. The corner is skipped, because it is already set.' },
    { name: 'Two ways', lines: [10, 12], what: 'The letter came from s1: look above. Or it came from s2: look left. One true way is enough.', why: 'The letter must fit, and the part before it must be possible. The first row and column have only one neighbour.' },
    { name: 'Answer', lines: [15, 15], what: 'Return the last cell.', why: 'There all letters of both texts are used.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'Which letter of s3 was written last?', wrong: ['const c = s3[i + j];', 'const c = s3[j - 1];'], why: ['With i + j letters used, this is already the next letter. For the last cell it lies behind the end.', 'This forgets the letters that came from s1. They take places in s3 too.'] },
      { line: 10, q: 'When can the last letter come from s1?', wrong: ['const fromS1 = i > 0 && s1[i - 1] === c;', 'const fromS1 = i > 0 && dp[i][j - 1] && s1[i - 1] === c;'], why: ['The letter fits, but nobody asked if the part before it can be built.', 'The letter came from s1, so there was one letter of s1 less before it. That is the cell above, not the left one.'] },
      { line: 11, q: 'When can it come from s2?', wrong: ['const fromS2 = j > 0 && s2[j - 1] === c;', 'const fromS2 = j > 0 && dp[i - 1][j - 1] && s2[j - 1] === c;'], why: ['A fitting letter is not enough. The letters before it must work as well.', 'Only one letter was taken, and it came from s2. The diagonal cell takes away one of s1 too.'] },
      { line: 12, q: 'What does the cell say?', wrong: ['dp[i][j] = fromS1 && fromS2;'], why: ['The last letter has one source. This wants both at the same time.'] },
    ],
  },
  say: [
    'If I always take from the first text, I can use up a letter that I need later. So I keep all possible states.',
    'A state is two numbers: i letters used from s1 and j from s2. The place in s3 is always i + j, so it needs no direction of its own.',
    'The last letter came from s1 or from s2. For s1 it must fit and the cell above must be true. For s2 it must fit and the cell on the left must be true.',
    'The corner is true, because nothing gives nothing. The first row and column use only one text.',
    'I check the total length first. Then it is O(m × n) time and space, or one row for less memory.',
  ],
});

// ---------- 115 ----------
const DS = 'babgbag', DT = 'bag';
const D = fill(7, 3, (dp, i, j) => (j === 0 ? 1 : i === 0 ? 0 : dp[i - 1][j] + (DS[i - 1] === DT[j - 1] ? dp[i - 1][j - 1] : 0)));
const ways = (label, keep, cls) => tab(label, starts(DS), starts(DT), only(D, keep), cls);

DSA.lesson(115, {
  hand: {
    ask: 'In how many ways can we delete letters of s so that "bag" is left?',
    why: 'The first b can go with the first a and either g: 2 ways. It can also go with the second a and the last g: 1 way. The second and the third b allow 1 way each. Together 5.',
    wrong: [
      [1, 'This finds only the piece "bag" at the end. The letters we keep do not have to stand side by side.'],
      [12, 'This multiplies 3 b, 2 a and 2 g. But the order counts: many of these choices have the g or the a too early.'],
    ],
  },
  ideas: [
    {
      name: 'Place every letter', cx: ['O(mⁿ)', 'O(n)'],
      say: 'Find each place in s for the first letter of t. From there, find each place for the next letter, and so on.',
      code: ['function numDistinct(s, t) {', '  const place = (from, j) => {      // letters t[0] to t[j - 1] have their place', '    if (j === t.length) return 1;', '    let ways = 0;', '    for (let k = from; k < s.length; k++)', '      if (s[k] === t[j]) ways += place(k + 1, j + 1);', '    return ways;', '  };', '  return place(0, 0);', '}'],
      slow: { steps: n => choose(n, 3), why: 'It finds the ways one by one. The numbers here are for t = "aaa" and an s of only a. With a longer t they grow much faster.' },
      learn: 'We need only the number of ways, no list. So ask about each letter of s: delete it or use it?',
    },
  ],
  best: { name: 'Skip or use', cx: ['O(m × n)', 'O(m × n)'], steps: n => 3 * n },
  sizes: { of: 'letters in s', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'A row is a start of s, a column is a start of t = "bag". The marked cell asks: in how many ways does "bab" give "b"?', right: '2', wrong: ['1', '3'], show: [ways('ways from the row to the column', () => false, { on: ['3,1'] })] },
      note: 'Keep the first b or keep the second b. So dp[i][j] is the number of ways to get the first j letters of t from the first i letters of s. Here i = 3 and j = 1.', panels: [ways('dp[3][1] = 2', (i, j) => i === 3 && j === 1, { on: ['3,1'] })] },
    { ask: { q: 'Column ∅: the target has no letters. What stands in this column?', right: '1 in every row', wrong: ['0 in every row', 'The number of letters in the row'] },
      note: 'There is exactly one way to get nothing: delete every letter. In row ∅ it is different. From an empty text we can make no letter, so behind the corner all cells are 0.', panels: [ways('the empty target and the empty text', edge, { hit: ['0,0', '1,0', '2,0', '3,0', '4,0', '5,0', '6,0', '7,0'], pre: ['0,1', '0,2', '0,3'] })] },
    { ask: { q: 'From "babg" to "ba". The last letter g is not the last letter of "ba". The row above has 1 way from "bab". How many ways are there now?', right: '1', wrong: ['0', '2'], show: [ways('the new letter g does not fit', upTo(4, 1), { on: ['4,2'], sel: ['3,2'] })] },
      note: 'The g cannot be the end of "ba", so it must be deleted. Then the question is the same as for "bab". A letter that does not fit changes nothing: copy the cell above.', panels: [ways('delete g: copy the cell above', upTo(4, 2), { on: ['4,2'], sel: ['3,2'] })] },
    { ask: { q: 'From "babgba" to "ba". Now the last a fits. We use it as the a of "ba". What must the letters before it give?', right: '"b", from "babgb"', wrong: ['"ba", from "babgb"', '"b", from "babgba"'], show: [ways('the new letter a fits', upTo(6, 1), { on: ['6,2'] })] },
      note: 'The a is used up in both texts, so we look at the diagonal cell. It says 3, because "babgb" has three b. So 3 ways use the new a.', panels: [ways('use a: the diagonal cell', upTo(6, 1), { on: ['6,2'], sel: ['5,1'] })] },
    { ask: { q: 'So 3 ways use the last a. How many ways are there in all from "babgba" to "ba"?', right: '4', wrong: ['3', '1'] },
      note: 'The a fits, but nobody forces us to use it. If we delete it, the cell above counts 1 way more. A way uses the a or it does not, never both. So the two numbers are added: 1 + 3 = 4.', panels: [ways('skip 1 + use 3 = 4', upTo(6, 2), { on: ['6,2'], sel: ['5,1', '5,2'] })] },
    { ask: { q: 'Which cells must be ready before we can fill a row?', right: 'Only the row above', wrong: ['The row above and the cell on the left', 'All rows, because the ways are added up'] },
      note: 'Both numbers come from the row above, so we go from the top to the bottom. In the last cell the g fits: 1 way skips it and 4 ways use it. The answer is 5.', panels: [ways('the full table', () => true, { hit: ['7,3'], sel: ['6,2', '6,3'] })] },
  ],
  parts: [
    { name: 'The table', lines: [2, 3], what: 'One row more than s has letters, one column more than t has, all 0.', why: 'Row 0 is the empty s. It can make no letter, so 0 is right there.' },
    { name: 'The empty target', lines: [4, 4], what: 'Write 1 into the first cell of every row.', why: 'There is one way to get an empty text: delete all.' },
    { name: 'Skip the letter', lines: [5, 7], what: 'Every cell starts with the number above it.', why: 'These ways delete the last letter. That is always allowed, whether it fits or not.' },
    { name: 'Or use it', lines: [8, 8], what: 'If the last letters are equal, add the diagonal cell.', why: 'These ways use the letter, so none of them was counted in the cell above.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the last cell.', why: 'It stands for the whole s and the whole t.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which cells are 1 from the beginning?', wrong: ['for (let j = 0; j <= n; j++) dp[0][j] = 1;', 'dp[0][0] = 1;'], why: ['This says that an empty s can give every start of t. Only the empty target can be made from it.', 'A longer s can give the empty target too. Without these ones, only the first letter of s can begin a way.'] },
      { line: 7, q: 'What does a cell start with?', wrong: ['dp[i][j] = 0;', 'dp[i][j] = dp[i][j - 1];'], why: ['All ways that delete the last letter of s are lost.', 'The cell on the left has a shorter target. Its ways do not give the full start of t.'] },
      { line: 8, q: 'What happens when the letters are equal?', wrong: ['if (s[i - 1] === t[j - 1]) dp[i][j] = dp[i - 1][j - 1];', 'if (s[i - 1] === t[j - 1]) dp[i][j] += dp[i][j - 1];'], why: ['This writes over the ways that skip the letter. From "aa" to "a" it gives 1, not 2.', 'The cell on the left may have used this letter already. Then one letter of s is used twice.'] },
    ],
  },
  say: [
    'One cell counts the ways to get the first j letters of t from the first i letters of s.',
    'I look at the last letter of s. I can always skip it: that is the cell above.',
    'If it fits the last letter of t, I can also use it: that is the diagonal cell. No way does both, so I add them.',
    'The first column is 1, because I get an empty text by deleting everything. The rest of the first row is 0.',
    'I fill from the top to the bottom. That is O(m × n) time and space.',
  ],
});

// ---------- 10 ----------
const RS = 'aab', RP = 'a*b*';
const X = fill(3, 4, (dp, i, j) => {
  if (j === 0) return i === 0;
  if (RP[j - 1] === '*') return dp[i][j - 2] || (i > 0 && RP[j - 2] === RS[i - 1] && dp[i - 1][j]);
  return i > 0 && RP[j - 1] === RS[i - 1] && dp[i - 1][j - 1];
});
const re = (label, keep, cls) => tab(label, starts(RS), starts(RP), only(X, keep), cls);

DSA.lesson(10, {
  hand: {
    ask: 'Does the pattern fit the whole string?',
    why: '"c*" stands for no c, "a*" stands for two a, and "b" stands for itself. Together that is "aab".',
    wrong: [
      [false, 'There is no c in the string. But "c*" means any number of c, and zero is allowed too.'],
    ],
  },
  ideas: [
    {
      name: 'Let the star eat', cx: ['O(m + n)', 'O(1)'],
      say: 'Walk over both texts. A plain letter must fit. A letter with a star takes as many letters of the string as it can.',
      code: ['function isMatch(s, p) {', '  let i = 0, j = 0;', '  const fits = () => i < s.length && (p[j] === \'.\' || p[j] === s[i]);', '  while (j < p.length) {', '    if (p[j + 1] === \'*\') {', '      while (fits()) i++;', '      j += 2;', '    } else {', '      if (!fits()) return false;', '      i++; j++;', '    }', '  }', '  return i === s.length;', '}'],
      fails: { d: { s: 'aaa', p: 'a*a' }, why: '"a*" takes all three a. Then the last a of the pattern finds nothing. With only two a for the star, everything fits.' },
      learn: 'How much a star should take depends on what comes later. So every number must stay possible.',
    },
    {
      name: 'Try every count', cx: ['O(2^(m+n))', 'O(m + n)'],
      say: 'At a star, try zero copies, then one, then two, as long as the letters fit. For each count, check the rest.',
      code: ['function isMatch(s, p) {', '  const go = (i, j) => {            // the rest of s from i, the rest of p from j', '    if (j === p.length) return i === s.length;', '    const fits = k => k < s.length && (p[j] === \'.\' || p[j] === s[k]);', '    if (p[j + 1] !== \'*\') return fits(i) && go(i + 1, j + 1);', '    if (go(i, j + 2)) return true;          // zero copies', '    for (let k = i; fits(k); k++) if (go(k + 1, j + 2)) return true;', '    return false;', '  };', '  return go(0, 0);', '}'],
      slow: { steps: n => choose(n + n / 2, n / 2), why: 'Take many a in the string and "a*a*a*" and so on as the pattern. The letters can be shared out among the stars in very many ways.' },
      learn: 'We need no loop over counts. Any count is made of two small steps: take one more copy, or stop.',
    },
  ],
  best: { name: 'A table of T and F', cx: ['O(m × n)', 'O(m × n)'], steps: n => n * n },
  sizes: { of: 'characters in s and in p', n: [4, 10, 20] },
  see: () => [
    { note: 'We keep s = "aab" and take a new pattern, p = "a*b*". A row is a start of s, a column is a start of p. The cell dp[i][j] says T if the first i letters of s fit the first j characters of p. Here "aa" fits "a*", so dp[2][2] is T.', panels: [re('new pattern: does the row fit the column?', (i, j) => i === 2 && j === 2, { on: ['2,2'] })] },
    { ask: { q: 'Row ∅ is the empty string. Which starts of the pattern fit it?', right: '∅, "a*" and "a*b*"', wrong: ['Only ∅', '∅, "a", "a*", "a*b" and "a*b*"'] },
      note: 'A letter with its star may stand for nothing. So take both characters away and look two columns to the left: "a*b*" asks "a*", and "a*" asks ∅. In column ∅ only the corner is T, because an empty pattern fits no letter.', panels: [re('first row and first column', edge, { hit: ['0,0', '0,2', '0,4'] })] },
    { ask: { q: 'Now "aab" and "a*b". The pattern ends in a plain b, and the string ends in b. What must also fit?', right: '"aa" and "a*"', wrong: ['"aa" and "a*b"', '"aab" and "a*"'], show: [re('a plain letter at the end', (i, j) => edge(i, j) || i < 3 || j < 3, { on: ['3,3'] })] },
      note: 'A plain letter stands for one letter. Both are used up, so we look at the diagonal cell. It is T, so this one is T. A dot works in the same way, but it fits any letter.', panels: [re('plain letter: the diagonal cell', upTo(3, 3), { on: ['3,3'], sel: ['2,2'] })] },
    { ask: { q: 'Now "aa" and "a*b*". The last item is b*, but the string ends in a. How can they still fit?', right: 'b* stands for nothing here', wrong: ['b* takes the last a', 'They cannot, a and b are different'], show: [re('a star at the end', upTo(2, 3), { on: ['2,4'] })] },
      note: 'Zero copies: we drop the b together with its star. The string stays the same. So we look two columns to the left, at "aa" and "a*". It is T.', panels: [re('zero copies: two columns to the left', upTo(2, 4), { on: ['2,4'], sel: ['2,2'] })] },
    { ask: { q: 'Now "aab" and "a*b*". The b* takes the last b, and it may have taken more before. Which question is left?', right: '"aa" and "a*b*"', wrong: ['"aa" and "a*"', '"aab" and "a*"'], show: [re('b* takes a letter', upTo(3, 3), { on: ['3,4'] })] },
      note: 'One more copy: the string loses its b, but b* stays in the pattern, because it may take letters again. So we look at the cell above. It is T, so the answer for the full texts is T.', panels: [re('one more copy: the cell above', upTo(3, 4), { hit: ['3,4'], sel: ['2,4'] })] },
    { ask: { q: 'Look at column "a*". How does the table find out that a* can stand for exactly two a?', right: 'Two steps up, then zero copies', wrong: ['It counts the a of the string', 'One step up, which takes both a'] },
      note: '"aa" asks "a", and "a" asks ∅. Each step up is one copy. In row ∅ the star stands for nothing, and we reach the corner. Three or ten copies are only more steps up. So two cases cover every count.', panels: [re('one more, one more, zero', () => true, { on: ['2,2'], sel: ['1,2', '0,2'], hit: ['0,0'] })] },
    { ask: { q: 'The cell "aab" and "a*" is F. Why?', right: 'The last b fits neither case', wrong: ['a* cannot take two letters', 'The cell above it is F'] },
      note: 'Zero copies: "aab" does not fit the empty pattern. One more copy: the b is not an a, so we may not look above, although a T stands there. Each cell reads only the row above and cells to its left, so we fill row by row.', panels: [re('the b does not fit a*', () => true, { bad: ['3,2'], sel: ['3,0'], pre: ['2,2'] })] },
  ],
  parts: [
    { name: 'The table', lines: [2, 4], what: 'All cells start as false. Only the corner is true.', why: 'An empty pattern fits the empty string, and nothing else.' },
    { name: 'The empty string', lines: [5, 6], what: 'In row 0, a star copies the cell two columns to the left.', why: 'The letter and its star can stand for nothing. A plain letter cannot, so its cell stays false.' },
    { name: 'A star', lines: [7, 11], what: 'Compare the letter before the star. Then join two cases with "or": zero copies, or one more copy.', why: 'Zero copies drops two characters of p. One more copy drops one letter of s, and the star stays.' },
    { name: 'A plain character', lines: [12, 15], what: 'It must fit the last letter, and the diagonal cell must be true.', why: 'It stands for exactly one letter, so both texts lose their last character.' },
    { name: 'Answer', lines: [18, 18], what: 'Return the last cell.', why: 'It compares the whole string with the whole pattern.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'When does a star fit the empty string?', wrong: ['if (p[j - 1] === \'*\') dp[0][j] = dp[0][j - 1];'], why: ['That is the pattern that still has the letter but not its star. It never fits an empty string.'] },
      { line: 10, q: 'The character is a star. Which letter must fit?', wrong: ['const fits = p[j - 1] === \'.\' || p[j - 1] === s[i - 1];'], why: ['This compares the star itself with a letter, and that is never equal. The letter to repeat stands before the star.'] },
      { line: 11, q: 'When does a star fit?', wrong: ['dp[i][j] = dp[i][j - 2] || (fits && dp[i - 1][j - 1]);', 'dp[i][j] = dp[i][j - 2] || (fits && dp[i - 1][j - 2]);'], why: ['The diagonal cell has the letter without its star. Then "a" does not even fit "a*".', 'Here the star is gone after one copy. Then "aa" does not fit "a*".'] },
      { line: 14, q: 'When does a plain character fit?', wrong: ['dp[i][j] = fits && dp[i - 1][j];'], why: ['The character would stay in the pattern and take another letter. Only a star may do that.'] },
    ],
  },
  say: [
    'A star cannot know how many letters to take, so I keep all possibilities in a table.',
    'A cell says if the first i letters of the string fit the first j characters of the pattern.',
    'A plain letter or a dot uses one letter, so I look at the diagonal cell.',
    'A star has two cases. Zero copies: two columns to the left. One more copy, if the letter fits: the cell above, because the star stays.',
    'Row 0 needs care, because "a*b*" fits the empty string. The cost is O(m × n) time and space.',
  ],
});
})();
