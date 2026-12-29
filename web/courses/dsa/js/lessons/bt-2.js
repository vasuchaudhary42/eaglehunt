// Full lessons for js/problems/bt-2.js: backtracking. Each lesson is about its own rule for when a branch may stop.
(() => {
// 17: the letters of each position (sel = chosen, on = the row we choose from), and a small tree of calls.
const keyRows = (label, words, chosen = [], now = -1) => G(label, words.map((w, i) => [...w].map(ch => ({ v: ch, c: chosen[i] === ch ? 'sel' : i === now ? 'on' : '' }))), { rh: words.map((_, i) => 'pos ' + i) });
const spots17 = { start: [0.5, 0], a: [0.25, 0.45], b: [0.65, 0.45], c: [0.9, 0.45], ad: [0, 1], ae: [0.25, 1], af: [0.5, 1] };
const up17 = { a: 'start', b: 'start', c: 'start', ad: 'a', ae: 'a', af: 'a' };
const calls17 = (label, cls) => { const ids = Object.keys(cls);
  return GR(label, ids.map(id => ({ id, v: id === 'start' ? '' : id, x: spots17[id][0], y: spots17[id][1], c: cls[id], lab: id === 'start' ? 'pos 0' : '' })), ids.filter(id => up17[id]).map(id => ({ a: up17[id], b: id, c: '', dir: true }))); };
const path17 = (...letters) => L('path', letters);

DSA.lesson(17, {
  hand: {
    ask: 'The keys 2 (abc) and 3 (def) are pressed. Which strings can they make?',
    why: 'Each of the three letters of key 2 can stand before each of the three letters of key 3. That gives 3 × 3 = 9 strings.',
    wrong: [
      [['ad', 'be', 'cf'], 'This joins first with first, second with second, third with third. But the choice on key 3 does not depend on the choice on key 2.'],
      [['a', 'b', 'c', 'd', 'e', 'f'], 'These are the letters of both keys. An answer needs one letter for every digit, so two letters here.'],
    ],
  },
  ideas: [
    {
      name: 'One loop per digit', cx: ['O(4²)', 'O(1)'],
      say: 'Two digits, so two loops: the outer one takes a letter of the first key, the inner one a letter of the second key.',
      code: ['function letterCombinations(digits) {', "  const keys = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl',", "                 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };", '  const out = [];', '  for (const a of keys[digits[0]])', '    for (const b of keys[digits[1]])', '      out.push(a + b);', '  return out;', '}'],
      fails: { d: { digits: '234' }, why: 'It is right for 23. But 234 needs a third loop, and four digits need a fourth. We cannot write the loops before we know the input.' },
      learn: 'We need one loop per digit, but the number of loops is known only when the program runs.',
    },
    {
      name: 'Grow a list', cx: ['O(n × 4ⁿ)', 'O(n × 4ⁿ)'],
      say: 'Start with one empty string. For each digit, build a new list: every string so far with every letter of the key added.',
      code: ['function letterCombinations(digits) {', '  if (digits.length === 0) return [];', "  const keys = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl',", "                 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };", "  let list = [''];", '  for (const d of digits) {', '    const next = [];', '    for (const text of list)', '      for (const ch of keys[d]) next.push(text + ch);', '    list = next;', '  }', '  return list;', '}'],
      extra: 'It is right and just as fast. But all half-built strings lie in memory at the same time, up to 4ⁿ⁻¹ of them. One at a time is enough.',
      learn: 'A half-built string needs only one more fact to go on: which position is next.',
    },
  ],
  best: { name: 'A call per position', cx: ['O(n × 4ⁿ)', 'O(n)'] },
  see: () => [
    { note: 'Each position of the input has its own row of letters. pos says which row we choose from. It starts at 0. path holds the letters chosen so far, so it is empty.', panels: [keyRows('digits = 23, choose from row 0', ['abc', 'def'], [], 0), path17()] },
    { ask: { q: 'The loop over row 0 takes a and puts it into path. Which work is left before a can become a full answer?', right: 'The same work, one row lower', wrong: ['Another kind of work, so we need a second function', 'First the letters b and c of row 0'] },
      note: 'Choose a letter from row 1: again a loop over one row. So the function calls itself with pos + 1. Every open call is one loop, and that is how we get as many loops as digits.', panels: [keyRows('a is chosen, now pos = 1', ['abc', 'def'], ['a'], 1), path17('a')] },
    { ask: { q: 'The call for pos 1 takes d. It calls the function with pos = 2, but there is no row 2. What does that call do?', right: 'It saves path as an answer', wrong: ['It returns and saves nothing', 'It starts again at row 0'] },
      note: 'pos is equal to the number of digits, so every digit has its letter: save ad. This is the only stop in this problem. No branch dies early, because every letter of a key is allowed.', panels: [calls17('pos = 2: the first full answer', { start: 'pre', a: 'sel', ad: 'hit' }), path17('a', 'd')] },
    { ask: { q: 'We are back in the loop of pos 1, and its next letter is e. path still holds a and d. What must happen first?', right: 'Take out d, keep a', wrong: ['Nothing, e takes the place of d by itself', 'Empty path, because a new answer starts'] },
      note: 'Without that, path would become a, d, e. The a stays, because the call for pos 0 still stands on it. So a gives ad, ae and af.', panels: [calls17('all answers that start with a', { start: 'pre', a: 'sel', ad: 'hit', ae: 'hit', af: 'hit' }), path17('a')] },
    { note: 'Row 1 has no more letters, so the call for pos 1 returns. Now pos 0 takes out a and goes on with b, then c. Under each of them the same three answers grow: 9 in total.', panels: [calls17('b and c get the same three children', { start: 'pre', a: 'pre', b: 'on', c: '', ad: 'hit', ae: 'hit', af: 'hit' }), path17('b')] },
    { ask: { q: 'The input is now 234, the case that broke our two loops. What must change in the code?', right: 'Nothing, the calls go one level deeper', wrong: ['One more loop inside the first one', 'The stop must now test for pos = 3'], show: [keyRows('digits = 234', ['abc', 'def', 'ghi'], [], 0)] },
      note: 'The stop compares pos with digits.length, not with a fixed number. So a third call opens for row 2, and the first answer is adg.', panels: [keyRows('digits = 234, the first answer', ['abc', 'def', 'ghi'], ['a', 'd', 'g']), path17('a', 'd', 'g')] },
  ],
  parts: [
    { name: 'No digits', lines: [2, 2], what: 'Return an empty list for an empty input.', why: 'Without this line, the stop is true at once and saves one empty string.' },
    { name: 'Set up', lines: [3, 5], what: 'The letters of each key, the list of answers, and one path for all calls.', why: 'Keys 7 and 9 have four letters. With strings, each key can have its own length.' },
    { name: 'Stop when full', lines: [6, 7], what: 'When pos has passed the last digit, join path to a string and save it.', why: 'join makes a new string, so later changes of path do not touch the saved answer.' },
    { name: 'One loop per call', lines: [8, 12], what: 'Try each letter of this position: put it in, fill the next position, take it out.', why: 'After the loop round, path is the same as before it. The next letter finds a clean place.' },
    { name: 'Start and answer', lines: [14, 15], what: 'Begin with position 0 and return the list.', why: 'The first call returns only after all branches are done.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'When is path a full answer?', wrong: ["if (pos === digits.length - 1) { out.push(path.join('')); return; }"], why: ['This call has not chosen its letter yet. You save strings where the letter of the last digit is missing.'] },
      { line: 8, q: 'Which letters does this call try?', wrong: ['for (const ch of keys[pos]) {', 'for (const ch of keys[digits[0]]) {'], why: ['pos is a place in the input, not a phone key. There is no key 0, so the code crashes.', 'Every position gets the letters of the first digit. For 23 you get aa, ab, ac and so on.'] },
      { line: 10, q: 'What does the next call work on?', wrong: ['go(pos);'], why: ['The position never moves on, so the calls never reach the stop.'] },
      { line: 11, q: 'What must leave path before the next letter?', wrong: ['path.length = 0;', 'path.shift();'], why: ['This also removes the letters of earlier positions. For 23, after ad comes e alone, not ae.', 'shift takes the first letter. The letter of this call is the last one.'] },
    ],
  },
  say: [
    'Every answer has one letter per digit, so I need one loop per digit. The number of digits is not fixed, so I use recursion.',
    'One call handles one position: it tries each letter of that key and calls itself for the next position.',
    'When the position is equal to the number of digits, the path is full and I save it.',
    'There are up to 4ⁿ answers of length n, so the time is O(n × 4ⁿ). Besides the output, I need O(n) space for the path and the calls.',
  ],
});

// 22: a path of brackets with empty places up to 2n, and the counters in the label.
const row22 = (text, n, cls = () => '') => { const cnt = ch => [...text].filter(x => x === ch).length;
  return A(`path, open = ${cnt('(')}, close = ${cnt(')')}, n = ${n}`, Array.from({ length: 2 * n }, (_, i) => text[i] || ''), { cls: i => (i < text.length ? cls(i) || 'pre' : '') }); };
const tree22 = (label, spots, cls = () => '') => GR(label, Object.keys(spots).map(k => ({ id: k, v: k === 'start' ? '' : k, x: spots[k][0], y: spots[k][1], c: cls(k), lab: '' })),
  Object.keys(spots).filter(k => k !== 'start').map(k => ({ a: k.length > 1 ? k.slice(0, -1) : 'start', b: k, c: '', dir: true })).filter(e => spots[e.a]));
const catalan = n => { let c = 1; for (let i = 0; i < n; i++) c = c * 2 * (2 * i + 1) / (i + 2); return c; };

DSA.lesson(22, {
  hand: {
    ask: 'n is 3. Which list holds all well-formed strings with three pairs?',
    why: 'Three pairs can be all nested, all side by side, or mixed. The mixed ones are (()()), (())() and ()(()). That makes 5.',
    wrong: [
      [['((()))', '()()()'], 'These are the two pure forms, all nested and all side by side. One string may mix both, and three more strings do.'],
      [['((()))', '(()())', '(())()', '()(())', '()()()', '())(()'], 'The last string has three of each bracket. But its third bracket closes nothing, because the only open one is already closed.'],
    ],
  },
  ideas: [
    {
      name: 'Write all, then check', cx: ['O(n × 4ⁿ)', 'O(n)'],
      say: 'At each of the 2n places write ( or ). When the string is full, check if it is well formed.',
      code: ['function generateParenthesis(n) {', '  const out = [];', '  const valid = text => {', '    let waiting = 0;                    // open brackets without a partner', '    for (const ch of text) {', "      waiting += ch === '(' ? 1 : -1;", '      if (waiting < 0) return false;', '    }', '    return waiting === 0;', '  };', '  const go = text => {', '    if (text.length === 2 * n) { if (valid(text)) out.push(text); return; }', "    go(text + '(');", "    go(text + ')');", '  };', "  go('');", '  return out;', '}'],
      slow: { steps: n => 2 * n * 4 ** n, why: 'For n = 8 it writes 65,536 strings, and only 1,430 are well formed. Half of all strings start with ), and it still writes each of them to the end.' },
      learn: 'Some starts are already lost. We should see that when we add the bracket, not when the string is full.',
    },
  ],
  best: { name: 'Add only what is allowed', cx: ['O(4ⁿ / √n)', 'O(n)'], steps: n => 2 * n * catalan(n) },
  sizes: { of: 'pairs', n: [2, 4, 8] },
  see: () => [
    { ask: { q: 'n is 3 and a string starts with ( ) ). Three places are still empty. Which brackets there make it well formed?', right: 'None', wrong: ['( ( (, so that each ) gets a partner', '( ( ), so that there are three of each'], show: [row22('())', 3)] },
      note: 'The third bracket closes nothing. A partner must stand before it, and later places come after it. So the whole branch under this start is lost, and we must never enter it.', panels: [row22('())', 3, i => (i === 2 ? 'bad' : 'pre'))] },
    { note: 'So we test before we add. open and close count the brackets in path. Here both are 1: the ( has its partner. Another ) would close nothing. So ) is allowed only while close is smaller than open.', panels: [row22('()', 3)] },
    { ask: { q: 'Now path is ( ( (, and n is still 3. What may come next?', right: 'Only )', wrong: ['Only (', 'Both'], show: [row22('(((', 3)] },
      note: 'All three opening brackets are used, so a fourth ( would be too many. This is the second rule: ( is allowed only while open is smaller than n. Three brackets wait for a partner, so we add ) and close is 1.', panels: [row22('((()', 3, i => (i === 3 ? 'on' : 'pre'))] },
    { ask: { q: 'path is ( ( ). Here open is 2 and close is 1. What do we do?', right: 'Try both brackets, one after the other', wrong: ['Add ), because one bracket still waits', 'Add (, because one opening bracket is left'], show: [row22('(()', 3)] },
      note: 'Both rules say yes, and the two branches lead to different answers. So the rules are two separate tests. One yes must not hide the other.', panels: [row22('(()', 3), tree22('two branches from here', { '(()': [0.5, 0.1], '(()(': [0.2, 0.8], '(())': [0.8, 0.8] }, k => (k === '(()' ? 'on' : 'sel'))] },
    { ask: { q: 'A path follows both rules and is not full yet. When is neither bracket allowed, so that it is stuck?', right: 'Never', wrong: ['When all opening brackets are used', 'When open and close are equal'] },
      note: 'If open is below n, we may add (. If open is n and path is not full, close is below n, so ) is allowed. So every branch ends in an answer. Here for n = 2: two answers, no dead end.', panels: [tree22('all calls for n = 2', { start: [0.5, 0], '(': [0.5, 0.25], '((': [0.2, 0.5], '()': [0.8, 0.5], '(()': [0.2, 0.75], '()(': [0.8, 0.75], '(())': [0.2, 1], '()()': [0.8, 1] }, k => (k.length === 4 ? 'hit' : 'pre'))] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'The answers, one path, and a call that knows both counters.', why: 'With the counters, each rule is one comparison. We never read the path again.' },
    { name: 'Full', lines: [4, 4], what: 'When path has 2n brackets, save it.', why: 'No check is needed here. The rules allowed only good brackets on the way.' },
    { name: 'Rule for (', lines: [5, 9], what: 'If an opening bracket is left, add it, go on, and take it back.', why: 'It cannot break the order. Only the number n limits it.' },
    { name: 'Rule for )', lines: [10, 14], what: 'If an open bracket waits for a partner, add a closing one, go on, and take it back.', why: 'This is its own test, without else. Often both brackets are allowed.' },
    { name: 'Start and answer', lines: [16, 17], what: 'Begin with an empty path and both counters at 0.', why: 'With 0 and 0 the rule for ) says no, so no string can start with it.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is the string finished?', wrong: ["if (open === n) { out.push(path.join('')); return; }", "if (path.length === n) { out.push(path.join('')); return; }"], why: ['All opening brackets are there, but some still wait for a partner. For n = 1 you save ( without its partner.', 'n counts pairs, and a pair has two brackets. You save strings of half the length.'] },
      { line: 5, q: 'When may we add an opening bracket?', wrong: ['if (open <= n) {', 'if (open === close) {'], why: ['With open equal to n this still adds one, which is one too many. For n = 1 you also save (( as an answer.', 'Then a new pair can start only when all are closed. A nested string such as (()) is never made.'] },
      { line: 10, q: 'When may we add a closing bracket?', wrong: ['if (close < n) {', 'if (open === n) {'], why: ['This checks the number, but not the order. For n = 1 you also save )( as an answer.', 'Then no bracket closes before all are open. Only the fully nested string is left.'] },
    ],
  },
  say: [
    'I could write all strings of length 2n and check each one, but most of them are lost after a few brackets.',
    'So I check before I add. An opening bracket is allowed while I have used fewer than n.',
    'A closing bracket is allowed while there are fewer closing than opening brackets. Both can be allowed, so I try both.',
    'Such a path can always be finished, so no branch is wasted. The time is about the size of the output, 4ⁿ / √n, with O(n) space.',
  ],
});

// 79: a board with marks, and the word with k under the next letter.
const board79 = (label, rows, cls = {}) => G(label, rows.map((r, i) => [...r].map((v, j) => ({ v, c: cls[`${i}${j}`] || (v === '#' ? 'sel' : '') }))));
const word79 = (w, k) => A(`word, k = ${k}`, [...w], { cls: i => (i < k ? 'hit' : ''), ptrs: k < w.length ? [{ n: 'k', i: k, c: 'p1' }] : [] });
const B79 = [['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']];

DSA.lesson(79, {
  hand: {
    preset: 1,
    ask: 'Can you walk through this grid and spell ABCB?',
    why: 'A, B and C stand in the first row. For the last letter you need another B, and the grid has only one.',
    wrong: [[true, 'This walk goes from C back to the B it came from. But no cell may be visited twice for the same word.']],
  },
  ideas: [
    {
      name: 'Follow the letters', cx: ['O(r × c × 4ᴸ)', 'O(L)'],
      say: 'Try each cell as the start. If its letter fits, ask the four neighbours for the next letter, and so on.',
      code: ['function exist(board, word) {', '  const rows = board.length, cols = board[0].length;', '  const dfs = (r, c, k) => {', '    if (k === word.length) return true;', '    if (r < 0 || c < 0 || r >= rows || c >= cols) return false;', '    if (board[r][c] !== word[k]) return false;', '    return dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1) ||', '           dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);', '  };', '  for (let r = 0; r < rows; r++)', '    for (let c = 0; c < cols; c++)', '      if (dfs(r, c, 0)) return true;', '  return false;', '}'],
      fails: { d: { board: B79, word: 'ABCB' }, why: 'From C it steps back to the B that is already in the path. The letter fits, so the code says true. It does not know where it has been.' },
      learn: 'A path must know its own cells.',
    },
    {
      name: 'Remember visited cells', cx: ['O(r × c)', 'O(r × c)'],
      say: 'Put each cell that fits into a set. Never enter a cell that is already in the set.',
      code: ['function exist(board, word) {', '  const rows = board.length, cols = board[0].length, visited = new Set();', '  const dfs = (r, c, k) => {', '    if (k === word.length) return true;', '    if (r < 0 || c < 0 || r >= rows || c >= cols) return false;', '    if (board[r][c] !== word[k] || visited.has(r * cols + c)) return false;', '    visited.add(r * cols + c);', '    return dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1) ||', '           dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);', '  };', '  for (let r = 0; r < rows; r++)', '    for (let c = 0; c < cols; c++)', '      if (dfs(r, c, 0)) return true;', '  return false;', '}'],
      fails: { d: { board: [['A', 'A'], ['B', 'C']], word: 'AAB' }, why: 'The first path takes both A cells and finds no B. It ends, but both cells stay in the set. The right path needs them too, and now it cannot start.' },
      learn: 'A cell is blocked only for the path that stands on it. What must happen when that path gives up?',
    },
  ],
  best: { name: 'Mark, search, restore', cx: ['O(r × c × 3ᴸ)', 'O(L)'] },
  see: () => [
    { note: 'This is example 3. The path starts at the top left A. k is the place in the word of the letter we need next, now 1. We write # over the used cell. No word has a #, so the letter test itself now rejects this cell.', panels: [board79('the first cell is marked', ['#A', 'BC']), word79('AAB', 1)] },
    { note: 'The A on the right fits, so it is marked too, and k is 2. Now we need a B next to it. Below is C, on the left is our own mark, and the other two sides are outside the grid. This path is stuck.', panels: [board79('no B next to the right cell', ['##', 'BC'], { '01': 'on', 11: 'bad' }), word79('AAB', 2)] },
    { ask: { q: 'All four neighbours said false. What do we know for sure now?', right: 'Only that this path fails', wrong: ['The word is not in the grid', 'No path can use these two A cells'] },
      note: 'So the path goes back, and each cell it leaves gets its letter again. When the call for the start returns false, the board looks as if this path had never been there.', panels: [board79('both letters are back', ['AA', 'BC'], { '00': 'pre', '01': 'pre' }), word79('AAB', 0)] },
    { ask: { q: 'The next start is the A on the right. What would happen if the left cell still held its #?', right: 'We would miss the word', wrong: ['We would find the word a little faster', 'Nothing, the left cell is not needed again'] },
      note: 'This path needs the left A as its second letter. Before, the same cell was the first letter of another path. So a mark belongs to a path, not to a cell.', panels: [board79('the other way round', ['##', 'BC'], { '00': 'on' }), word79('AAB', 2)] },
    { ask: { q: 'Below the left cell is the B, the last letter. The code now asks the cell below B, which is outside the grid. What must this call return?', right: 'true, because no letter is missing', wrong: ['false, because the cell is outside the grid', 'false, because k is no place in the word'] },
      note: 'k is 3, the length of the word: every letter has its cell. So this test must stand before the test for the border. The answer true goes up through all calls, and no other direction is tried.', panels: [board79('all letters found', ['##', '#C'], { '00': 'hit', '01': 'hit', 10: 'hit' }), word79('AAB', 3)] },
  ],
  parts: [
    { name: 'Size', lines: [2, 2], what: 'Read the number of rows and columns once.', why: 'Each call needs them to see if it is still inside the grid.' },
    { name: 'When a call stops', lines: [3, 6], what: 'Stop with true when no letter is missing. Stop with false outside the grid or on a wrong letter.', why: 'The order matters: first the full word, then the border, and only then read the cell.' },
    { name: 'Mark', lines: [7, 7], what: 'Write # into the cell.', why: 'It needs no extra set, and the letter test above rejects it like any wrong letter.' },
    { name: 'Four ways on', lines: [8, 9], what: 'Ask all four neighbours for the next letter.', why: 'One true is enough. || stops asking as soon as it gets one.' },
    { name: 'Restore', lines: [10, 11], what: 'Write the letter back, then return the result.', why: 'word[k] is the letter that stood here, because the test above compared them.' },
    { name: 'Every start', lines: [13, 16], what: 'Start a search in each cell. Return false only when all of them fail.', why: 'The first letter can stand in several cells, and only one of them may be the right start.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is the whole word found?', wrong: ['if (k === word.length - 1) return true;', 'if (k > word.length) return true;'], why: ['The last letter still has to be compared. Here any cell is taken for it, even one outside the grid.', 'k is never larger than the length. After the last letter it is equal to it, and this line lets that call go on and fail.'] },
      { line: 10, q: 'The four neighbours have answered. What happens to the cell?', wrong: ['if (found) board[r][c] = word[k];', "board[r][c] = '';"], why: ['It is the failed path that must free its cells, because then the search goes on. Here they stay blocked.', 'The mark is gone, but so is the letter. Later paths cannot use this cell.'] },
      { line: 15, q: 'What do we do with the result of one start?', wrong: ['return dfs(r, c, 0);'], why: ['This returns after the first cell, also when the result is false. All other starts are never tried.'] },
    ],
  },
  say: [
    'I try each cell as the start and follow the word letter by letter to the four neighbours.',
    'A branch stops when it leaves the grid, meets a wrong letter, or meets a cell of its own path.',
    'I mark a cell while the path stands on it and write the letter back when the path leaves. Another path may need that cell.',
    'After the first cell there are at most 3 ways on, so it is O(rows × columns × 3ᴸ) time, and O(L) space for the recursion.',
  ],
});

// 131: the string with start and end; sel = the piece we look at, pre = already cut off.
const str131 = (label, s, start, end, c = 'sel') => A(label, [...s], { cls: i => (i < start ? 'pre' : i <= end ? c : ''), ptrs: [{ n: 'start', i: start, c: 'p1' }].concat(end >= start ? [{ n: 'end', i: end, c: 'p2' }] : []) });
const tests131 = (label, rows) => G(label, rows.map(([piece, ok]) => [{ v: piece, c: ok ? 'sel' : 'bad' }, { v: ok ? 'yes' : 'no', c: ok ? 'hit' : 'out' }]), { ch: ['piece', 'palindrome?'] });
const parts131 = (...p) => L('parts', p);

DSA.lesson(131, {
  hand: {
    preset: 1,
    ask: 'Cut abba so that every piece is a palindrome. Which list holds all the ways?',
    why: 'Four single letters always work. bb can stay together in the middle. And abba is a palindrome itself, so no cut at all is a way too.',
    wrong: [
      [[['a', 'b', 'b', 'a'], ['a', 'bb', 'a']], 'The way without any cut is missing. abba reads the same from both sides, so it may stay whole.'],
      [[['abba']], 'This is the way with the fewest pieces. The task asks for all ways.'],
    ],
  },
  ideas: [
    {
      name: 'Make all cuts, then test', cx: ['O(n × 2ⁿ)', 'O(n)'],
      say: 'The first piece can end at any letter. Take each end in turn and cut the rest in the same way. When nothing is left, test all the pieces.',
      code: ['function partition(s) {', '  const out = [], parts = [];', "  const isPal = t => t === [...t].reverse().join('');", '  const cut = start => {', '    if (start === s.length) { if (parts.every(isPal)) out.push([...parts]); return; }', '    for (let end = start; end < s.length; end++) {', '      parts.push(s.slice(start, end + 1));', '      cut(end + 1);', '      parts.pop();', '    }', '  };', '  cut(0);', '  return out;', '}'],
      slow: { steps: n => n * 2 ** (n - 1), why: 'The table is for letters that are all different. Only one way is right, but this code makes every cut. For aaaa… all cuts are right, and no method can be faster.' },
      learn: 'One bad piece spoils every cut that contains it. So test a piece before you cut the rest.',
    },
    {
      name: 'Stop at a bad piece', cx: ['O(n × 2ⁿ)', 'O(n)'],
      say: 'Test each piece first. When a piece is not a palindrome, leave the loop: a longer one starts with the same bad letters.',
      code: ['function partition(s) {', '  const out = [], parts = [];', "  const isPal = t => t === [...t].reverse().join('');", '  const cut = start => {', '    if (start === s.length) { out.push([...parts]); return; }', '    for (let end = start; end < s.length; end++) {', '      const piece = s.slice(start, end + 1);', '      if (!isPal(piece)) break;', '      parts.push(piece);', '      cut(end + 1);', '      parts.pop();', '    }', '  };', '  cut(0);', '  return out;', '}'],
      fails: { d: { s: 'abba' }, why: 'From the first letter, ab fails and the loop ends. So abb and abba are never tried. But abba is a palindrome.' },
      learn: 'A bad piece closes its own branch, not the whole loop.',
    },
  ],
  best: { name: 'Test each piece first', cx: ['O(n × 2ⁿ)', 'O(n)'], steps: n => n * (n + 1) / 2 },
  sizes: { of: 'letters', n: [4, 8, 16] },
  see: () => [
    { note: 'This is example 2. start is the first letter that is not cut off yet. end is the last letter of the piece we try. The first piece is a. It passes the test, so it goes into parts.', panels: [str131('piece from start to end', 'abba', 0, 0), parts131('a')] },
    { ask: { q: 'The piece a is cut off. What is the job of the next call?', right: 'Find all ways to cut bba', wrong: ['Test if bba is a palindrome', 'Find all ways to cut abba without a'] },
      note: 'The rest is a shorter string with the same task. So the function calls itself, and start moves to end + 1. The call does not care how the letters before start were cut.', panels: [str131('the rest is the same task', 'abba', 1, -1), parts131('a')] },
    { ask: { q: 'From here the possible pieces are b, bb and bba. With which of them does the search go on?', right: 'With b and with bb', wrong: ['Only with bb, the longest palindrome', 'With all three, the test comes at the end'] },
      note: 'Each piece that passes opens its own branch, because the ways below are different. bba opens none. Whatever follows it, the cut already has a bad piece.', panels: [str131('start = 1', 'abba', 1, -1), tests131('the three pieces from here', [['b', true], ['bb', true], ['bba', false]])] },
    { ask: { q: 'We took bb and then the last a. Now start is 4, one place after the last letter. What does this mean?', right: 'A full way is found', wrong: ['A mistake, because index 4 does not exist', 'All pieces must now be tested'] },
      note: 'No letter is left, and each piece passed its test before it went into parts. So we save it without a new test. We save a copy, because parts goes on changing.', panels: [A('s, start = 4', [...'abba'], { cls: () => 'pre' }), parts131('a', 'bb', 'a')] },
    { ask: { q: 'Back in the first call. The piece ab failed, because a is not b. Which two letters does the test compare first for abba?', right: 'a and a', wrong: ['a and b, as before', 'b and b'], show: [str131('ab failed', 'abba', 0, 1, 'bad')] },
      note: 'The test starts at both ends. A longer piece has a new last letter, so the old no says nothing about it. ab and abb fail, but abba passes. That is why we skip a bad piece and go on with end.', panels: [str131('the ends are equal again', 'abba', 0, 3, 'hit'), parts131('abba')] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'The list of answers and the pieces of the current way.', why: 'All calls share one parts list. Each call adds one piece and takes it back.' },
    { name: 'Palindrome test', lines: [3, 6], what: 'Compare the two ends and move inward until they meet.', why: 'It works on indexes, so a piece that fails is never copied out of s.' },
    { name: 'Nothing left', lines: [7, 8], what: 'When start is after the last letter, save a copy of the pieces.', why: 'Only tested pieces are in the list, so this way is right.' },
    { name: 'Try each end', lines: [9, 10], what: 'Let the piece grow by one letter each round. Skip it if it is no palindrome.', why: 'continue skips only this piece. The longer ones still get their test.' },
    { name: 'Cut the rest', lines: [11, 13], what: 'Add the piece, cut what comes after it, and take the piece back.', why: 'After pop, the next longer piece can take the same place in the list.' },
    { name: 'Start and answer', lines: [16, 17], what: 'Begin with the whole string and return all ways.', why: 'At index 0 nothing is cut off yet.' },
  ],
  build: {
    gaps: [
      { line: 8, q: 'When do we save, and what?', wrong: ['if (start === s.length) { out.push(parts); return; }', 'if (start === s.length - 1) { out.push([...parts]); return; }'], why: ['Every answer is then the same list. After the last pop it is empty, so all answers are empty.', 'One letter is still not cut off. It is missing in every way you save.'] },
      { line: 9, q: 'Which ends does the loop try for the piece?', wrong: ['for (let end = start + 1; end < s.length; end++) {', 'for (let end = start; end < s.length - 1; end++) {'], why: ['The shortest piece now has two letters. Single letters are palindromes too, and they are never tried.', 'No piece can reach the last letter. So start never gets to the end and nothing is saved.'] },
      { line: 12, q: 'Where does the next piece start?', wrong: ['cut(start + 1);', 'cut(end);'], why: ['After a piece of two letters or more, the next one starts inside it. Letters are used twice.', 'The last letter of the piece is used again. After a single letter, the same call repeats forever.'] },
    ],
  },
  say: [
    'Every way has a first piece. I try each end for it, and then the rest is the same problem on a shorter string.',
    'I test a piece before I go deeper, because one bad piece makes the whole cut wrong.',
    'A bad piece is skipped, but the loop goes on. A longer piece can be a palindrome again, as in abba.',
    'In the worst case, such as all letters equal, there are 2ⁿ⁻¹ ways, so it is O(n × 2ⁿ) time. The space is O(n) besides the answer.',
  ],
});

// 51 and 52: a 4 × 4 board from the columns of the queens, one per row; attacked squares below them are grey.
const hits = (qs, r, c) => qs.some((q, i) => q === c || i - q === r - c || i + q === r + c);
const queens = (label, qs, cls = {}) => G(label, Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => ({ v: qs[r] === c ? '♛' : '', c: cls[`${r}${c}`] || (qs[r] === c ? 'hit' : r >= qs.length && hits(qs, r, c) ? 'out' : '') }))), { rh: [0, 1, 2, 3], ch: [0, 1, 2, 3] });
const numbers = (label, f, cls = () => '') => G(label, Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => ({ v: String(f(r, c)).replace('-', '−'), c: cls(r, c) || '' }))), { rh: [0, 1, 2, 3], ch: [0, 1, 2, 3] });
const minus = xs => xs.map(x => String(x).replace('-', '−'));
const fact = n => (n < 2 ? 1 : n * fact(n - 1));

DSA.lesson(51, {
  call: (f, d) => f(d.n),
  hand: {
    ask: 'Place 4 queens on a 4 × 4 board so that none attacks another. Which list holds all boards?',
    why: 'The queens stand in columns 1, 3, 0, 2 or in columns 2, 0, 3, 1. The second board is the mirror of the first, and it counts too.',
    wrong: [
      [[['.Q..', '...Q', 'Q...', '..Q.']], 'This board is right, but it is not the only one. Its mirror counts as another board.'],
      [[['Q...', '.Q..', '..Q.', '...Q']], 'Each row and each column has one queen. But all four stand on one diagonal, so they attack each other.'],
    ],
  },
  ideas: [
    {
      name: 'Fill, then check', cx: ['O(n² × nⁿ)', 'O(n)'],
      say: 'Put one queen into each row, in every possible column. When the board is full, compare all pairs of queens. Two queens share a diagonal when they are as many rows apart as columns.',
      code: ['function solveNQueens(n) {', '  const qs = [], boards = [];           // qs[r] = column of the queen in row r', '  const fine = () => {', '    for (let a = 0; a < n; a++)', '      for (let b = a + 1; b < n; b++)', '        if (qs[a] === qs[b] || Math.abs(qs[a] - qs[b]) === b - a) return false;', '    return true;', '  };', '  const place = r => {', '    if (r === n) {', "      if (fine()) boards.push(qs.map(c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));", '      return;', '    }', '    for (let c = 0; c < n; c++) { qs.push(c); place(r + 1); qs.pop(); }', '  };', '  place(0);', '  return boards;', '}'],
      slow: { steps: n => n ** n, why: 'It fills nⁿ boards. If the first two queens attack each other, it still fills all the rows below them in every way.' },
      learn: 'Queens that attack each other now will do so on the full board too. So check a square before a queen stands on it.',
    },
  ],
  best: { name: 'Check three lines', cx: ['O(n!)', 'O(n)'], steps: fact },
  sizes: { of: 'rows', n: [4, 6, 9] },
  see: () => [
    { note: 'Four queens, four rows, and no two in the same row. So each row holds exactly one queen. We go down row by row. r is the row, and the only question is its column c.', panels: [queens('row 0 is first', [], { '00': 'on', '01': 'on', '02': 'on', '03': 'on' })] },
    { ask: { q: 'A queen goes to row 0, column 0. Which columns of row 1 are still free?', right: '2 and 3', wrong: ['1, 2 and 3', 'Only 3'] },
      note: 'She attacks column 0 and her diagonal, so (1, 0) and (1, 1) are taken. Grey squares are attacked. We never place a queen on them, so we never have to check a full board.', panels: [queens('one queen, grey is attacked', [0])] },
    { ask: { q: 'We take column 2 in row 1. Now all of row 2 is attacked. Row 3 still has a free square. What do we do?', right: 'Go back and move the queen in row 1', wrong: ['Use row 3 first and come back to row 2', 'Leave row 2 empty and go on'], show: [queens('row 2 has no free square', [0, 2], { 20: 'bad', 21: 'bad', 22: 'bad', 23: 'bad' })] },
      note: 'Each row needs its queen, so this board is lost, whatever stands in row 3. The loop finds no column and ends. The queen in row 1 moves on to column 3.', panels: [queens('the queen of row 1 moves on', [0, 3])] },
    { ask: { q: 'How do we see quickly that two squares share a diagonal? Walk down to the right: r grows by 1, and c grows by 1. What stays the same?', right: 'r − c', wrong: ['r + c', 'r × c'], show: [queens('down to the right', [], { '01': 'on', 12: 'on', 23: 'on' })] },
      note: 'Each square shows its r − c. Every diagonal in this direction has one number, and no other diagonal has the same. So one number names the whole line.', panels: [numbers('r − c', (r, c) => r - c, (r, c) => (r - c === -1 ? 'hit' : ''))] },
    { note: 'Down to the left, r grows and c gets smaller. So here r + c stays the same. A queen now blocks three numbers: c goes into the set cols, r − c into d1, and r + c into d2.', panels: [numbers('r + c', (r, c) => r + c, (r, c) => (r + c === 3 ? 'hit' : ''))] },
    { ask: { q: 'Queens stand on (0, 1) and (1, 3). Look only at the three sets. Which square of row 2 is free?', right: '(2, 0)', wrong: ['(2, 1)', '(2, 2)'], show: [L('cols', [1, 3]), L('d1, holds r − c', minus([-1, -2])), L('d2, holds r + c', [1, 4])] },
      note: 'For (2, 0) the three numbers are 0, 2 and 2, and none is in its set. In d1 there is −2, but that is another diagonal than 2. Column 1 is taken, and (2, 2) has r + c = 4. No walk over the queens is needed.', panels: [queens('(2, 0) is free', [1, 3, 0]), L('cols', [1, 3, 0]), L('d1, holds r − c', minus([-1, -2, 2])), L('d2, holds r + c', [1, 4, 2])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Three sets for the taken lines, the columns of the queens, and the finished boards.', why: 'The two directions need two sets. The same number names a different line in each.' },
    { name: 'Board is full', lines: [3, 4], what: 'When r has passed the last row, turn the columns into strings and save them.', why: 'No check is needed. Each queen was tested when she was placed.' },
    { name: 'Find a free square', lines: [5, 6], what: 'Try each column of this row and skip the attacked ones.', why: 'If all are attacked, the loop ends and the call returns. That is how a lost board stops.' },
    { name: 'Place and go down', lines: [7, 8], what: 'Mark the three lines, remember the column, and fill the next row.', why: 'All rows below see these marks, so nobody has to look at the queens again.' },
    { name: 'Take her off', lines: [9, 9], what: 'Delete the three marks and the column.', why: 'The next column of this row must see only the queens above.' },
    { name: 'Start and answer', lines: [12, 13], what: 'Begin in row 0 and return all boards.', why: 'If no board works, as for n = 3, the list stays empty.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which columns can a queen in row r use?', wrong: ['for (let c = r; c < n; c++) {'], why: ['A queen in a lower row may stand further left than the ones above. In both boards for n = 4, a lower queen uses column 0.'] },
      { line: 6, q: 'When is the square attacked?', wrong: ['if (cols.has(c) || cols.has(c - 1) || cols.has(c + 1)) continue;', 'if (cols.has(c) || d1.has(r - c)) continue;'], why: ['This blocks the neighbour columns in every row below. But a diagonal goes one column further with each row.', 'Only one direction is tested. Queens can still attack each other down to the left.'] },
      { line: 8, q: 'The queen stands. How does the search go on?', wrong: ['return place(r + 1);', 'place(r + 1); return;'], why: ['return leaves the loop, so the other columns are never tried. The marks of this queen stay as well.', 'The call ends after one free column. The queen is not taken off, and no other column gets a try.'] },
    ],
  },
  say: [
    'Each row holds exactly one queen, so I go row by row and choose a column.',
    'If a square is attacked, no full board with the earlier queens can use it, so I skip it. If a row has no free square, I go back.',
    'On one diagonal r − c stays the same, on the other r + c. With the column, that is three set lookups per square.',
    'After each try I delete the three marks. The time is about O(n!), and the space is O(n) besides the boards.',
  ],
});

// 52: the marks as rows of an array; hot = the true places.
const marks = (label, size, hot, unused = []) => A(label, Array.from({ length: size }, (_, i) => (hot.includes(i) ? 'yes' : '')), { cls: i => (hot.includes(i) ? 'hit' : unused.includes(i) ? 'out' : '') });

DSA.lesson(52, {
  hand: {
    ask: 'How many boards with 4 queens work, when no queen attacks another?',
    why: 'The queens can stand in columns 1, 3, 0, 2 or in columns 2, 0, 3, 1. No other board works.',
    wrong: [
      [1, 'The two boards are mirrors of each other. The task counts them as two.'],
      [24, 'This is the number of boards with one queen per row and per column. Most of them have two queens on a diagonal.'],
    ],
  },
  ideas: [
    {
      name: 'Build boards, count them', cx: ['O(n!)', 'O(n² × boards)'],
      say: 'Problem 51 already finds all boards. Take that code and return the length of the list.',
      code: ['function totalNQueens(n) {', '  const cols = new Set(), d1 = new Set(), d2 = new Set(), qs = [], boards = [];', '  const place = r => {', "    if (r === n) { boards.push(qs.map(c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1))); return; }", '    for (let c = 0; c < n; c++) {', '      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;', '      cols.add(c); d1.add(r - c); d2.add(r + c); qs.push(c);', '      place(r + 1);', '      cols.delete(c); d1.delete(r - c); d2.delete(r + c); qs.pop();', '    }', '  };', '  place(0);', '  return boards.length;', '}'],
      extra: 'It is right. But for n = 9 it stores 352 boards of 81 squares, and we never look at one of them.',
      learn: 'Boards and the list of queens can go. What stays is a counter and the marks of the taken lines.',
    },
    {
      name: 'Arrays for the marks', cx: ['O(n!)', 'O(n)'],
      say: 'The marks are numbers in a small range, so plain arrays can replace the sets. r − c can be negative, so take it without its sign.',
      code: ['function totalNQueens(n) {', '  const cols = [], down = [], up = [];', '  let count = 0;', '  const place = r => {', '    if (r === n) { count++; return; }', '    for (let c = 0; c < n; c++) {', '      const a = Math.abs(r - c), b = r + c;', '      if (cols[c] || down[a] || up[b]) continue;', '      cols[c] = down[a] = up[b] = true;', '      place(r + 1);', '      cols[c] = down[a] = up[b] = false;', '    }', '  };', '  place(0);', '  return count;', '}'],
      fails: { d: { n: 4 }, why: 'Squares (0, 1) and (1, 0) lie on different diagonals: r − c is −1 and 1. Without the sign both are 1. So a queen on one diagonal also blocks the other, and good boards are lost.' },
      learn: 'Every diagonal needs its own place in the array, also the ones with a negative number.',
    },
  ],
  best: { name: 'Marks and a counter', cx: ['O(n!)', 'O(n)'] },
  see: () => [
    { ask: { q: 'Two queens stand, and row 2 is next. What is enough to know about the queens above?', right: 'Which lines they have taken', wrong: ['How many queens stand there', 'The column of the last queen'], show: [queens('row 2 is next', [1, 3], { 20: 'on', 21: 'on', 22: 'on', 23: 'on' })] },
      note: 'A square is free when its column and both diagonals are free. So three rows of yes or no replace the board. For columns this is easy: c goes from 0 to 3, and that is a good array index.', panels: [queens('two queens', [1, 3]), marks('cols', 4, [1, 3])] },
    { note: 'One step down to the right adds 1 to r and to c, so r − c stays the same. As in problem 51, this number names the diagonal. Here it runs from −3 to 3. The red numbers are no array indexes. Java or C++ go wrong here. JavaScript hides it, because it stores them as extra keys.', panels: [numbers('r − c', (r, c) => r - c, (r, c) => (r < c ? 'bad' : ''))] },
    { ask: { q: 'We add n to every r − c. How large must the array down be, so that every index fits?', right: '2n places', wrong: ['n places, one for each row', 'n + 1 places, because we added n'] },
      note: 'With n = 4 the numbers now run from 1 to 7. All moved by the same amount, so different diagonals stay different. The two queens on (0, 1) and (1, 3) mark 3 and 2. Place 0 is never used.', panels: [numbers('r − c + 4', (r, c) => r - c + 4, (r, c) => ((r === 0 && c === 1) || (r === 1 && c === 3) ? 'hit' : '')), marks('down', 8, [3, 2], [0])] },
    { ask: { q: 'Now the other direction, r + c. Which shift does it need to be a good index?', right: 'None', wrong: ['Also n, because down and up must match', '1, because an index 0 is not allowed'] },
      note: 'r + c runs from 0 to 2n − 2, here 6, so it is an index as it is. up is a separate array, so its numbers cannot mix with those in down. The two queens mark 1 and 4.', panels: [numbers('r + c', (r, c) => r + c, (r, c) => ((r === 0 && c === 1) || (r === 1 && c === 3) ? 'hit' : '')), marks('up', 8, [1, 4], [7])] },
    { ask: { q: 'All four queens stand, and count goes from 0 to 1. Now the search takes the last queen off. What is changed back?', right: 'Her three marks, but not count', wrong: ['Her three marks and also count', 'Only the mark of her column'], show: [queens('the first full board', [1, 3, 0, 2]), L('count', [1])] },
      note: 'The marks say what stands on the board now, so they change with it. count says what was found so far, so it only grows. The search goes on and finds the mirror board: count is 2.', panels: [queens('the second full board', [2, 0, 3, 1]), L('count', [2])] },
  ],
  parts: [
    { name: 'Marks', lines: [2, 4], what: 'One yes or no for each column and for each diagonal of both directions.', why: 'There are 2n − 1 diagonals in each direction, so 2n places are enough.' },
    { name: 'Count a full board', lines: [5, 7], what: 'When every row has a queen, add 1 to count.', why: 'Nothing else about this board is needed. The call returns, and the search looks for the next one.' },
    { name: 'Skip attacked squares', lines: [8, 9], what: 'Read three marks for each column of the row.', why: 'The shift by n appears in every use of down: here, when we mark, and when we clear.' },
    { name: 'Mark, go down, clear', lines: [10, 12], what: 'Set the three marks, fill the next row, and clear the same three marks.', why: 'After clearing, the marks fit the queens above this row again.' },
    { name: 'Start and answer', lines: [15, 16], what: 'Begin in row 0 and return the counter.', why: 'All calls add to the same counter, so it holds the number of all boards.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'What happens when a full board is found?', wrong: ['if (r === n) return 1;', 'if (r === n - 1) { count++; return; }'], why: ['Nobody uses the returned 1. The loop throws it away, and count stays 0.', 'The last row has no queen yet. You count boards where she may have no free square.'] },
      { line: 9, q: 'What do we do with an attacked square?', wrong: ['if (cols[c] || down[r - c + n] || up[r + c]) return;', 'if (cols[c] && down[r - c + n] && up[r + c]) continue;'], why: ['One attacked square ends the whole row. The columns after it may still be free.', 'One shared line is enough for an attack. This skips a square only when all three lines are taken.'] },
      { line: 12, q: 'The rows below are done. What now?', wrong: ['cols[c] = false;', 'cols[c] = down[r - c + n] = up[r + c] = false; return;'], why: ['The two diagonals stay marked for a queen that is gone. Later squares look attacked, and boards are missed.', 'The row stops after its first free column. The other columns are never tried.'] },
    ],
  },
  say: [
    'It is the search of N-Queens: one queen per row, and I skip attacked squares. But I only count, so I store no board.',
    'The rows below need only the taken lines, so I keep three arrays of marks: columns, r − c and r + c.',
    'r − c can be negative, so I add n to get a legal index. The absolute value would mix two diagonals.',
    'When I go back, I clear the three marks, but the counter stays. It is about O(n!) time and O(n) space.',
  ],
});
})();
