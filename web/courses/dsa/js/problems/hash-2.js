// Hash maps and sets, part 2: one-to-one mappings, a set per group, and comparing counts.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/hash-2.js
(() => {
const pairs = m => [...m].map(([k, v]) => `${k} → ${v}`);
const times = n => `${n} time${n === 1 ? '' : 's'}`;
const setText = st => (st.size ? '{' + [...(st instanceof Map ? st.keys() : st)].join(', ') + '}' : 'nothing');

// The shared walk for 205 and 290: two sequences X and Y, one map in each direction.
// o.ln = [line that reads the pair, first check, second check, last set, return true].
const pairWalk = (F, X, Y, o) => {
  const s = rec(F), m1 = new Map(), m2 = new Map(), q = v => `"${v}"`;
  const show = (i, bad) => [
    A(o.xn, X, { cls: x => (x === i ? (bad ? 'bad' : 'on') : x < i ? 'pre' : ''), ptrs: i >= 0 && i < X.length ? [{ n: 'i', i, c: 'p1' }] : [] }),
    A(o.yn, Y, { cls: x => (x === i ? (bad ? 'bad' : 'on') : x < i ? 'pre' : '') }),
    L(`${o.m1}: ${o.k1} → its ${o.k2}`, pairs(m1)), L(`${o.m2}: ${o.k2} → its ${o.k1}`, pairs(m2)),
  ];
  for (let i = 0; i < X.length; i++) {
    const a = X[i], b = Y[i], vars = [['i', i], [o.an, a], [o.bn, b]];
    s(o.ln[0], `Position ${i}: the ${o.k1} is ${q(a)} and the ${o.k2} is ${q(b)}. Both maps must agree with this pair.`, show(i), vars);
    const fail1 = m1.has(a) && m1.get(a) !== b, fail2 = !fail1 && m2.has(b) && m2.get(b) !== a;
    const opts = ['Go on: the pair fits both maps', `Return false: ${q(a)} already has another ${o.k2}`, `Return false: ${q(b)} already belongs to another ${o.k1}`];
    const right = opts[fail1 ? 1 : fail2 ? 2 : 0];
    const ask = i >= 3 && !fail1 && !fail2 && !m1.has(a) ? {} : { ask: { q: `${o.m1} holds ${m1.size ? pairs(m1).join(', ') : 'nothing'}. ${o.m2} holds ${m2.size ? pairs(m2).join(', ') : 'nothing'}. The new pair is ${q(a)} with ${q(b)}. What happens?`, right, wrong: opts.filter(x => x !== right) } };
    if (fail1) { s(o.ln[1], `${o.m1} says ${q(a)} goes with ${q(m1.get(a))}, but here it meets ${q(b)}. One ${o.k1} cannot have two partners. Return false.`, show(i, true), vars, { end: true, ...ask }); return false; }
    if (fail2) { s(o.ln[2], `${q(a)} is new in ${o.m1}. But ${o.m2} says the ${o.k2} ${q(b)} already belongs to the ${o.k1} ${q(m2.get(b))}. Two different ${o.p1} cannot share one ${o.k2}. Return false.`, show(i, true), vars, { end: true, ...ask }); return false; }
    const known = m1.has(a);
    s(o.ln[2], known ? `${q(a)} → ${q(b)} is already in ${o.m1}, and ${q(b)} → ${q(a)} is in ${o.m2}. Both checks pass.` : `${q(a)} has no partner yet, and ${q(b)} belongs to nothing yet. Both checks pass.`, show(i), vars, ask);
    m1.set(a, b); m2.set(b, a);
    s(o.ln[3], known ? 'Writing the same pair again changes nothing in the maps.' : `Record the pair in both directions: ${q(a)} → ${q(b)} in ${o.m1} and ${q(b)} → ${q(a)} in ${o.m2}.`, show(i), vars);
  }
  s(o.ln[4], `Every position agreed with both maps, so the match is one-to-one. Return true.`, show(X.length), [], { end: true });
  return true;
};

DSA.problem({
  num: 205,
  full: {
    text: [
      'You get two strings of the same length called s and t. You may replace the characters of s by a fixed plan: the plan says for each character what it becomes. Decide whether some plan turns s into t.',
      ['All copies of one character must become the same character.', 'Two different characters may not become the same character.', 'A character may stay as it is.', 'The order of the characters does not change. The first character of s becomes the first character of t, and so on.'],
    ],
    input: [['s', 'string', 'the string to change'], ['t', 'string', 'the string to reach; it is as long as s']],
    output: ['boolean', 'true if such a plan exists, otherwise false'],
    limits: ['1 ≤ s.length ≤ 5 × 10⁴', 't.length = s.length', 'The strings may hold any ASCII characters, so digits and signs are possible too.'],
    fits: d => d.s.length >= 1 && d.s.length <= 5e4 && d.s.length === d.t.length && [...(d.s + d.t)].every(c => c.charCodeAt(0) < 128),
    notes: [
      'The plan is p to t, a to i, e to l and r to e. Both copies of p become t, and no two characters become the same one.',
      'The first character says that b stays b. The third one would need d to become b as well, and two characters may not become the same one.',
      'The first o would have to become a, and the second o would have to become r. One character cannot become two different ones.',
    ],
  },
  ask: 'Two strings have the same length. Decide whether you can turn the first into the second by replacing characters. Each character must always become the same one, and two different characters may not become the same one.',
  signals: ['Two sequences must have the same shape, whatever the actual letters are.', 'The words "every a becomes the same b" and "no two share one" describe a one-to-one mapping.'],
  hints: ['Walk both strings together. The letters at one position form a pair. When can a new pair disagree with an earlier one?', 'A letter of s may meet a different partner than before. But a letter of t may also get claimed by a second letter of s.', 'Keep two maps, s to t and t to s. At each position, return false if either map already holds a different partner. Otherwise record the pair in both.'],
  idea: 'A valid replacement is a rule that works in both directions. The first map proves each letter of s has one partner. The second proves no letter of t is used by two letters of s. If no position breaks either map, the rule exists.',
  steps: ['Make two empty maps: st for s to t and ts for t to s.', 'For each position, read a from s and b from t.', 'If st has a with a partner other than b, return false.', 'If ts has b with a partner other than a, return false.', 'Record a → b and b → a.', 'If the loop ends, return true.'],
  key: 'Each letter needs one fixed partner, and the rule must hold in both directions.',
  recap: ['Keep two maps: one from the first string to the second, one back.', 'Read both strings together: one pair of letters at a time.', 'A letter already has another partner: return false. Check both maps.', 'No clash until the end: return true.'],
  cx: 'O(n) time: two lookups and two stores per position. O(k) space for k different characters, because each is stored once per map.',
  traps: ['Using one map only. "ab" and "aa" pass the s to t check, but a and b both become a.', 'Comparing how often each letter appears. "aba" and "baa" have the same counts but different shapes.', 'Using two arrays of 26 zeros in place of the maps, where 0 means "no partner yet". The digit "1" has no slot there and reads undefined, not 0. Then "13" and "42" return false, but the answer is true.'],
  follow: 'A second way stores places, not partners. For each string, remember the last index where each character was seen. At every position both characters must have the same last index, or both must be new.',
  fn: 'isIsomorphic',
  code: [
    'function isIsomorphic(s, t) {',
    '  const st = new Map(), ts = new Map();      // s letter -> t letter, and back',
    '  for (let i = 0; i < s.length; i++) {',
    '    const a = s[i], b = t[i];',
    '    if (st.has(a) && st.get(a) !== b) return false;   // a has another partner',
    '    if (ts.has(b) && ts.get(b) !== a) return false;   // b belongs to another letter',
    '    st.set(a, b);',
    '    ts.set(b, a);',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.s, d.t),
  presets: [{ s: 'paper', t: 'title' }, { s: 'badc', t: 'baba' }, { s: 'foo', t: 'bar' }],
  gen: () => {
    const n = 1 + Math.floor(Math.random() * 6), s = Array.from({ length: n }, () => pick(['a', 'b', 'c'])).join('');
    if (Math.random() < 0.5) return { s, t: Array.from({ length: n }, () => pick(['a', 'b', 'c'])).join('') };
    const to = pick([['x', 'y', 'z'], ['b', 'c', 'a'], ['c', 'c', 'a'], ['a', 'b', 'c']]);
    return { s, t: s.split('').map(ch => to[ch.charCodeAt(0) - 97]).join('') };
  },
  tests: [[{ s: 'egg', t: 'add' }, true], [{ s: 'foo', t: 'bar' }, false], [{ s: 'paper', t: 'title' }, true], [{ s: 'badc', t: 'baba' }, false], [{ s: 'a', t: 'a' }, true], [{ s: 'ab', t: 'aa' }, false], [{ s: 'aa', t: 'ab' }, false], [{ s: '13', t: '42' }, true]],
  // Slow and independent: replace every character by the index of its first appearance and compare the two shapes.
  brute: d => { const shape = w => w.split('').map(ch => w.indexOf(ch)).join(','); return shape(d.s) === shape(d.t); },
  run(d) {
    const F = [], s = rec(F);
    s(2, 'Two empty maps. st remembers the partner of each letter of s. ts remembers which letter of s owns each letter of t.', [A('s', d.s.split('')), A('t', d.t.split('')), L('st: letter of s → its letter of t', []), L('ts: letter of t → its letter of s', [])], []);
    F.res = pairWalk(F, d.s.split(''), d.t.split(''), { xn: 's', yn: 't', m1: 'st', m2: 'ts', k1: 'letter of s', p1: 'letters of s', k2: 'letter of t', an: 'a', bn: 'b', ln: [4, 5, 6, 8, 10] });
    return F;
  },
});

DSA.problem({
  num: 290,
  full: {
    text: [
      'You get a string of letters called pattern and a sentence called s. The sentence is a list of words with one space between them. Decide whether the words follow the pattern.',
      'The first letter belongs to the first word, the second letter to the second word, and so on. The words follow the pattern when all these rules hold:',
      ['There are as many words as letters.', 'The same letter always stands for the same word.', 'Two different letters always stand for two different words.'],
    ],
    input: [['pattern', 'string', 'one letter for each word'], ['s', 'string', 'the words, with one space between two words']],
    output: ['boolean', 'true if the words follow the pattern, otherwise false'],
    limits: ['1 ≤ pattern.length ≤ 300', '1 ≤ s.length ≤ 3000', 'pattern and the words use only the lowercase letters a to z.', 's has no space at the start or the end, and never two spaces in a row.'],
    fits: d => /^[a-z]{1,300}$/.test(d.pattern) && d.s.length <= 3000 && /^[a-z]+( [a-z]+)*$/.test(d.s),
    notes: [
      'The letter a stands for "dog" at both places, and b stands for "cat" at both places.',
      'a and b are different letters, but both would stand for "dog". That is not allowed.',
      'The pattern has 3 letters, but the sentence has only 2 words. The last letter has no word.',
    ],
  },
  ask: 'You get a pattern of letters and a sentence of words separated by single spaces. Decide whether the words follow the pattern: the same letter always stands for the same word, and different letters stand for different words.',
  signals: ['Letters on one side and words on the other must pair up position by position.', 'The pairing must hold in both directions, which means a one-to-one mapping.'],
  hints: ['Cut the sentence into words. What must be true about the number of words before anything else?', 'Pair letter number i with word number i. A letter must keep its word, and a word must keep its letter.', 'Split the sentence and compare the lengths. Then keep two maps, letter to word and word to letter. Return false when either map holds a different partner.'],
  idea: 'The words follow the pattern exactly when letters and words pair up one-to-one. One map checks that a letter never gets two words. The other checks that a word never gets two letters. Equal lengths make sure nothing is left unpaired.',
  steps: ['Split the sentence at spaces.', 'If the number of words differs from the number of letters, return false.', 'For each position, read letter c and word w.', 'If c already has a different word, return false.', 'If w already has a different letter, return false.', 'Record c → w and w → c. Return true after the loop.'],
  key: 'Letters and words must pair up one to one, so check in both directions.',
  recap: ['Split the sentence into words: the number of words must equal the number of letters.', 'Keep two maps: letter to word, and word to letter.', 'Check each pair: if either side already has a different partner, return false.', 'No clash until the end: return true.'],
  cx: 'O(n) time for a sentence of n characters: split and the maps read each word a fixed number of times. O(n) space for the list of words.',
  traps: ['Skipping the length check. The loop runs over the words, so "aab" with "dog dog" passes: the b is never read.', 'Using one map only. "abba" with "dog dog dog dog" passes the letter to word check.', 'Using a plain object for words. The name "constructor" is already there before you store anything, so "ab" with "constructor dog" returns false. Use a Map.'],
  follow: 'Word Pattern II (291) gives the sentence without spaces. Then you must try every way to cut it, with backtracking and the same two maps.',
  fn: 'wordPattern',
  code: [
    'function wordPattern(pattern, s) {',
    "  const words = s.split(' ');",
    '  if (words.length !== pattern.length) return false;',
    '  const toWord = new Map(), toLetter = new Map();',
    '  for (let i = 0; i < words.length; i++) {',
    '    const c = pattern[i], w = words[i];',
    '    if (toWord.has(c) && toWord.get(c) !== w) return false;     // c has another word',
    '    if (toLetter.has(w) && toLetter.get(w) !== c) return false; // w has another letter',
    '    toWord.set(c, w);',
    '    toLetter.set(w, c);',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.pattern, d.s),
  presets: [{ pattern: 'abba', s: 'dog cat cat dog' }, { pattern: 'abba', s: 'dog dog dog dog' }, { pattern: 'aab', s: 'sun sun' }],
  gen: () => {
    const n = 1 + Math.floor(Math.random() * 5), pattern = Array.from({ length: n }, () => pick(['a', 'b', 'c'])).join(''), w = ['dog', 'cat', 'sun', 'fig'];
    const r = Math.random();
    if (r < 0.45) { const to = pick([['dog', 'cat', 'sun'], ['cat', 'fig', 'dog'], ['sun', 'sun', 'cat']]); return { pattern, s: pattern.split('').map(ch => to[ch.charCodeAt(0) - 97]).join(' ') }; }
    const m = r < 0.6 ? 1 + Math.floor(Math.random() * 5) : n;
    return { pattern, s: Array.from({ length: m }, () => pick(w)).join(' ') };
  },
  tests: [[{ pattern: 'abba', s: 'dog cat cat dog' }, true], [{ pattern: 'abba', s: 'dog cat cat fish' }, false], [{ pattern: 'aaaa', s: 'dog cat cat dog' }, false], [{ pattern: 'abba', s: 'dog dog dog dog' }, false], [{ pattern: 'a', s: 'dog' }, true], [{ pattern: 'aaa', s: 'dog dog' }, false], [{ pattern: 'ab', s: 'constructor dog' }, true]],
  // Slow and independent: turn both sides into "index of first appearance" shapes and compare them.
  brute: d => { const ws = d.s.split(' '), ls = d.pattern.split(''); const shape = list => list.map(x => list.indexOf(x)).join(','); return ws.length === ls.length && shape(ws) === shape(ls); },
  run(d) {
    const F = [], s = rec(F), words = d.s.split(' '), letters = d.pattern.split('');
    const start = [A('pattern', letters), A('words', words), L('toWord: letter → its word', []), L('toLetter: word → its letter', [])];
    s(2, `Split the sentence at spaces: ${times(words.length).replace('time', 'word')}.`, start, [['words', words.length], ['letters', letters.length]]);
    const lenAsk = { q: `The sentence has ${words.length} word${words.length === 1 ? '' : 's'} and the pattern has ${letters.length} letter${letters.length === 1 ? '' : 's'}. What happens?`, right: words.length !== letters.length ? 'Return false: they cannot pair up' : 'Go on: pair them by position', wrong: [words.length !== letters.length ? 'Go on: pair them by position' : 'Return false: they cannot pair up'] };
    if (words.length !== letters.length) {
      s(3, `There are ${words.length} word${words.length === 1 ? '' : 's'} but ${letters.length} letter${letters.length === 1 ? '' : 's'}. They cannot pair up one to one, so return false.`, start, [['words', words.length], ['letters', letters.length]], { end: true, ask: lenAsk });
      F.res = false; return F;
    }
    s(4, `The lengths match: ${letters.length} and ${words.length}. Two empty maps will hold the pairs, one for each direction.`, start, [], { ask: lenAsk });
    F.res = pairWalk(F, letters, words, { xn: 'pattern', yn: 'words', m1: 'toWord', m2: 'toLetter', k1: 'letter', p1: 'letters', k2: 'word', an: 'c', bn: 'w', ln: [6, 7, 8, 10, 12] });
    return F;
  },
});

DSA.problem({
  num: 36,
  full: {
    text: [
      'You get a Sudoku board with 9 rows and 9 columns. Some cells hold a digit from 1 to 9, and the others are empty. Decide whether the digits on the board follow the rules so far:',
      ['No digit appears twice in the same row.', 'No digit appears twice in the same column.', 'No digit appears twice in the same box. The 9 boxes have 3 × 3 cells and cover the board without overlap. The first box holds rows 0 to 2 and columns 0 to 2.'],
      'Only the digits that are already there count. Empty cells never break a rule. The board does not need to have a solution, and you do not have to fill anything in.',
    ],
    input: [['board', 'string[]', 'the 9 rows from top to bottom, each a string of 9 characters; a dot means an empty cell']],
    output: ['boolean', 'true if no rule is broken, otherwise false'],
    limits: ['The board has exactly 9 rows, and every row has exactly 9 characters.', 'Every character is a digit from 1 to 9 or a dot.'],
    fits: d => d.board.length === 9 && d.board.every(r => /^[1-9.]{9}$/.test(r)),
    notes: [
      'The digit 7 stands in row 4, column 6 and in row 5, column 7, counted from 0. The rows and columns are different, but both cells lie in the same box, the right one in the middle.',
      'The digit 5 stands on the board nine times. Each one has its own row, its own column and its own box, so no rule is broken.',
      'The first column holds the digit 8 twice, in row 0 and in row 3. These cells are in different rows and boxes, but one broken rule is enough.',
    ],
  },
  ask: 'A 9 × 9 Sudoku board is partly filled with digits. Decide whether it is valid so far. No digit may repeat in a row, in a column or in one of the nine 3 × 3 boxes. Empty cells are ignored.',
  signals: ['Every item belongs to several groups at once, and no group may hold a repeat.', 'You only check the rules. You do not have to solve the puzzle.'],
  hints: ['Each filled cell sits in exactly three groups. Which three?', 'One pass is enough if you remember what each row, each column and each box has seen so far.', 'Keep 9 sets for rows, 9 for columns and 9 for boxes. The box number is floor(r / 3) × 3 + floor(c / 3). A digit already in one of its three sets means false.'],
  idea: 'A board is invalid exactly when some digit appears twice in one group. Each set holds what its group has seen so far. So the second copy of a digit always finds the first one waiting in a set, whichever group they share.',
  steps: ['Create 9 row sets, 9 column sets and 9 box sets.', 'Visit every cell. Skip the empty ones.', 'Compute the box number b = floor(r / 3) × 3 + floor(c / 3).', 'If the digit is in the set of row r, column c or box b, return false.', 'Otherwise add it to all three sets.', 'If every cell passes, return true.'],
  key: 'Give every row, column and box its own set. A repeated digit finds itself there.',
  recap: ['Make 27 sets: 9 for rows, 9 for columns, 9 for boxes.', 'Find the box of a cell: divide row and column by 3, rounded down. Box is 3 × that row plus that column.', 'Look in the three sets: if the digit is already in one of them, return false.', 'Otherwise add it to all three: after the last cell, return true.'],
  cx: 'O(1) time: the board always has 81 cells. O(1) space: there are always 27 sets with at most 9 digits each. For an n × n board both are O(n²).',
  traps: ['A wrong box number. Without the "× 3", boxes in different bands get the same number.', 'Treating the empty mark "." as a digit. It repeats everywhere and every board fails.', 'Returning false because the board has no solution. Put 1 to 8 in row 0 and a 9 below its empty last cell. No digit fits there, but no rule is broken, so the answer is true.'],
  follow: 'One set of strings also works: store "5 in row 4", "5 in column 7" and "5 in box 5". For speed, use one number per group and one bit per digit.',
  fn: 'isValidSudoku',
  code: [
    'function isValidSudoku(board) {',
    '  const rows = [], cols = [], boxes = [];',
    '  for (let i = 0; i < 9; i++) {',
    '    rows.push(new Set()); cols.push(new Set()); boxes.push(new Set());',
    '  }',
    '  for (let r = 0; r < 9; r++) {',
    '    for (let c = 0; c < 9; c++) {',
    '      const v = board[r][c];',
    "      if (v === '.') continue;                 // empty cell: nothing to check",
    '      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);     // box number 0..8',
    '      if (rows[r].has(v) || cols[c].has(v) || boxes[b].has(v)) return false;',
    '      rows[r].add(v);',
    '      cols[c].add(v);',
    '      boxes[b].add(v);',
    '    }',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.board.map(row => row.split(''))),
  presets: [
    { board: ['5...7....', '.6.......', '..9....6.', '....6...3', '4.....7..', '.......7.', '.........', '.........', '.........'] },
    { board: ['5........', '...5.....', '......5..', '.5.......', '....5....', '.......5.', '..5......', '.....5...', '........5'] },   // the same digit nine times, and still valid
    { board: ['8...7....', '.6.1.....', '..9....6.', '8...6....', '.........', '.........', '.........', '.........', '.........'] },
  ],
  gen: () => {
    const g = Array.from({ length: 9 }, () => new Array(9).fill('.')), cells = [];
    const k = 4 + Math.floor(Math.random() * 8);
    for (let n = 0; n < k; n++) { const r = Math.floor(Math.random() * 9), c = Math.floor(Math.random() * 9); g[r][c] = String((r * 3 + Math.floor(r / 3) + c) % 9 + 1); cells.push([r, c]); }
    if (Math.random() < 0.5) {
      const [r, c] = pick(cells), o = Math.floor(Math.random() * 9), way = Math.floor(Math.random() * 3);
      const [r2, c2] = way === 0 ? [r, o] : way === 1 ? [o, c] : [Math.floor(r / 3) * 3 + Math.floor(o / 3), Math.floor(c / 3) * 3 + o % 3];
      g[r2][c2] = g[r][c];
    }
    return { board: g.map(row => row.join('')) };
  },
  tests: [
    [{ board: ['.........', '.........', '.........', '.........', '.........', '.........', '.........', '.........', '.........'] }, true],
    [{ board: ['53..7....', '6..195...', '.98....6.', '8...6...3', '4..8.3..1', '7...2...6', '.6....28.', '...419..5', '....8..79'] }, true],
    [{ board: ['83..7....', '6..195...', '.98....6.', '8...6...3', '4..8.3..1', '7...2...6', '.6....28.', '...419..5', '....8..79'] }, false],
    [{ board: ['1.......1', '.........', '.........', '.........', '.........', '.........', '.........', '.........', '.........'] }, false],
    [{ board: ['.........', '.2.......', '.........', '.........', '.........', '.........', '.........', '.2.......', '.........'] }, false],
    [{ board: ['7........', '.........', '..7......', '.........', '.........', '.........', '.........', '.........', '.........'] }, false],
    [{ board: ['7........', '.........', '.........', '.7.......', '.........', '.........', '.........', '.........', '........7'] }, true],
  ],
  // Slow and independent: list the 27 groups one by one and look for a repeat inside each list.
  brute: d => {
    const groups = [];
    for (let i = 0; i < 9; i++) {
      groups.push(d.board[i].split(''));
      groups.push(d.board.map(row => row[i]));
      const cells = []; for (let k = 0; k < 9; k++) cells.push(d.board[Math.floor(i / 3) * 3 + Math.floor(k / 3)][(i % 3) * 3 + k % 3]);
      groups.push(cells);
    }
    return groups.every(g => { const digits = g.filter(ch => ch !== '.'); return digits.every((ch, i) => digits.indexOf(ch) === i); });
  },
  run(d) {
    const bd = d.board, F = [], s = rec(F), idx = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    const rows = idx.map(() => new Map()), cols = idx.map(() => new Map()), boxes = idx.map(() => new Map());   // digit -> cell where it was seen
    const done = new Set(); let asked = 0, toldEmpty = false;
    const chips = m => [...m.keys()];
    const show = (cr, cc, cb, clash) => {
      const panels = [G('board (row numbers on the left, column numbers on top)', idx.map(r => idx.map(c => ({ v: bd[r][c] === '.' ? '·' : bd[r][c], c: r === cr && c === cc ? 'on' : clash && clash[0] === r && clash[1] === c ? 'bad' : cr >= 0 && (r === cr || c === cc || Math.floor(r / 3) * 3 + Math.floor(c / 3) === cb) ? 'sel' : done.has(r * 9 + c) ? 'pre' : '' }))), { rh: idx, ch: idx })];
      if (cr >= 0) panels.push(L(`set of row ${cr}`, chips(rows[cr])), L(`set of column ${cc}`, chips(cols[cc])), L(`set of box ${cb}`, chips(boxes[cb])));
      return panels;
    };
    s(4, 'Create 27 empty sets: one for each row, each column and each 3 × 3 box. Each set will hold the digits its group has seen.', show(-1, -1, -1), []);
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const v = bd[r][c];
        if (v === '.') {
          if (!toldEmpty) { toldEmpty = true; s(9, `Cell (${r}, ${c}) is empty, so there is nothing to check. Empty cells are skipped like this from now on.`, show(r, c, Math.floor(r / 3) * 3 + Math.floor(c / 3)), [['r', r], ['c', c], ['v', '.']]); }
          continue;
        }
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3), vars = [['r', r], ['c', c], ['v', v], ['b', b]];
        s(10, `Cell (${r}, ${c}) holds ${v}. Its box is floor(${r} / 3) × 3 + floor(${c} / 3) = ${Math.floor(r / 3) * 3} + ${Math.floor(c / 3)} = ${b}. The cell belongs to row ${r}, column ${c} and box ${b}.`, show(r, c, b), vars);
        const where = rows[r].has(v) ? ['row ' + r, rows[r].get(v)] : cols[c].has(v) ? ['column ' + c, cols[c].get(v)] : boxes[b].has(v) ? ['box ' + b, boxes[b].get(v)] : null;
        const opts = ['No: add it to all three sets', `Yes, in the set of row ${r}`, `Yes, in the set of column ${c}`, `Yes, in the set of box ${b}`];
        const right = !where ? opts[0] : where[0].startsWith('row') ? opts[1] : where[0].startsWith('col') ? opts[2] : opts[3];
        const ask = where || asked++ < 3 ? { ask: { q: `Digit ${v} at cell (${r}, ${c}). Row ${r} has ${setText(rows[r])}, column ${c} has ${setText(cols[c])}, box ${b} has ${setText(boxes[b])}. Is ${v} a repeat?`, right, wrong: opts.filter(x => x !== right) } } : {};
        if (where) {
          s(11, `${v} is already in the set of ${where[0]}: it came from cell (${where[1][0]}, ${where[1][1]}). The same digit twice in one group breaks the rule. Return false.`, show(r, c, b, where[1]), vars, { end: true, ...ask });
          F.res = false; return F;
        }
        rows[r].set(v, [r, c]); cols[c].set(v, [r, c]); boxes[b].set(v, [r, c]); done.add(r * 9 + c);
        s(14, `${v} was in none of the three sets, so the check passed. Add ${v} to the sets of row ${r}, column ${c} and box ${b}.`, show(r, c, b), vars, ask);
      }
    }
    s(17, done.size ? `All ${done.size} filled cells passed. No group holds a digit twice, so return true.` : 'The board has no digits at all, so no rule can be broken. Return true.', show(-1, -1, -1), [], { end: true });
    F.res = true; return F;
  },
});

DSA.problem({
  num: 2215,
  full: {
    text: [
      'You get two arrays of whole numbers, nums1 and nums2. Return two lists:',
      ['The first list holds every value that is in nums1 but not in nums2.', 'The second list holds every value that is in nums2 but not in nums1.'],
      'A value stands at most once in a list, even if the array holds it several times. The values inside each list may come in any order. But the list for nums1 must come first. A list can be empty.',
    ],
    input: [['nums1', 'number[]', 'the first array; values may repeat'], ['nums2', 'number[]', 'the second array; values may repeat']],
    output: ['number[][]', 'exactly two lists: the values only in nums1, then the values only in nums2'],
    limits: ['1 ≤ nums1.length, nums2.length ≤ 1000', '−1000 ≤ every value ≤ 1000'],
    fits: d => [d.nums1, d.nums2].every(a => a.length >= 1 && a.length <= 1000 && a.every(v => Number.isInteger(v) && Math.abs(v) <= 1000)),
    notes: [
      'The arrays share the value 2. So 1 and 3 are only in nums1, and 4 and 6 are only in nums2. The 3 appears twice but is listed once.',
      '1 and 2 are in both arrays. Only 3 is left for the first list, and nothing is left for the second.',
      'Both arrays hold only the value 5. How often it appears does not matter, so both lists are empty.',
    ],
  },
  ask: 'Given two arrays of numbers, return two lists. The first holds the different values that are in the first array but not in the second. The second list holds the opposite. A value appears at most once in each list.',
  signals: ['The question is about which values each collection holds, not about order or how often.', 'You need a fast "is this value in the other array?" check, many times.'],
  hints: ['Repeats do not matter here. Which structure throws repeats away for you?', 'Turn each array into a set. Then one question per value is enough: does the other set have it?', 'Build set1 and set2. Walk set1 and keep the values that set2 lacks. Walk set2 and keep the values that set1 lacks.'],
  idea: 'A set holds each value once, so the answer lists cannot contain repeats. A set also answers "do you have this value?" in one step. The first walk meets every value of nums1 and the second every value of nums2, so no value is missed.',
  steps: ['Build set1 from nums1 and set2 from nums2.', 'For each value in set1, add it to the first list if set2 does not have it.', 'For each value in set2, add it to the second list if set1 does not have it.', 'Return both lists.'],
  key: 'Turn both arrays into sets, then ask each set what the other one lacks.',
  recap: ['Make two sets: repeated values disappear.', 'First list: values of set 1 that set 2 does not have.', 'Second list: values of set 2 that set 1 does not have.'],
  cx: 'O(m + n) time for lengths m and n: each value goes into a set once and is looked up once. O(m + n) space for the two sets.',
  traps: ['Walking the arrays in place of the sets. A value that repeats in nums1 then lands in the answer twice.', 'Using includes on the other array. Each check is a full scan, so the total is O(m × n).', 'Walking over one set only. With [1] and [1, 2], a walk over the first set never meets the 2, so the second list stays empty.'],
  follow: 'If both arrays are sorted, two pointers find the same lists in O(1) extra space. The smaller of the two values is only in its own array: list it once and move past its copies. At equal values, move both past all copies.',
  fn: 'findDifference',
  code: [
    'function findDifference(nums1, nums2) {',
    '  const set1 = new Set(nums1), set2 = new Set(nums2);   // repeats are gone',
    '  const only1 = [], only2 = [];',
    '  for (const v of set1) if (!set2.has(v)) only1.push(v);',
    '  for (const v of set2) if (!set1.has(v)) only2.push(v);',
    '  return [only1, only2];',
    '}',
  ],
  call: (f, d) => f(d.nums1, d.nums2),
  presets: [{ nums1: [1, 2, 3, 3], nums2: [2, 4, 6, 2] }, { nums1: [1, 2, 3, 3], nums2: [1, 1, 2, 2] }, { nums1: [5, 5], nums2: [5] }],
  gen: () => ({ nums1: R(1 + Math.floor(Math.random() * 6), 1, 6), nums2: R(1 + Math.floor(Math.random() * 6), 1, 6) }),
  tests: [[{ nums1: [1, 2, 3], nums2: [2, 4, 6] }, [[1, 3], [4, 6]]], [{ nums1: [1, 2, 3, 3], nums2: [1, 1, 2, 2] }, [[3], []]], [{ nums1: [1], nums2: [1] }, [[], []]], [{ nums1: [-1, 0, -1], nums2: [7] }, [[-1, 0], [7]]], [{ nums1: [1, 1, 2], nums2: [2, 2, 3, 3] }, [[1], [3]]]],
  // Slow and independent: scan the other array for every value, then drop repeats with indexOf.
  brute: d => { const diff = (a, b) => a.filter(v => !b.includes(v)).filter((v, i, list) => list.indexOf(v) === i); return [diff(d.nums1, d.nums2), diff(d.nums2, d.nums1)]; },
  same: (got, want) => Array.isArray(got) && got.length === 2 && DSA.same.unordered(got[0], want[0]) && DSA.same.unordered(got[1], want[1]),
  run(d) {
    const F = [], s = rec(F), set1 = new Set(d.nums1), set2 = new Set(d.nums2), l1 = [...set1], l2 = [...set2], only1 = [], only2 = [];
    const kept = (list, only, x, at, mine) => (mine && x === at ? 'on' : mine && x < at ? (only.includes(list[x]) ? 'hit' : 'out') : '');
    // side: 0 = nothing yet, 1 = walking set1, 2 = walking set2, 3 = finished. at = index in the walked set, found = index in the other set.
    const show = (side, at, found) => [
      A('nums1', d.nums1), A('nums2', d.nums2),
      A('set1: the different values of nums1', l1, { cls: x => (side === 1 ? kept(l1, only1, x, at, true) : side >= 2 ? (only1.includes(l1[x]) ? 'hit' : side === 2 && x === found ? 'r2' : 'out') : ''), ptrs: side === 1 ? [{ n: 'v', i: at, c: 'p1' }] : [] }),
      A('set2: the different values of nums2', l2, { cls: x => (side === 2 ? kept(l2, only2, x, at, true) : side === 3 ? (only2.includes(l2[x]) ? 'hit' : 'out') : side === 1 && x === found ? 'r2' : ''), ptrs: side === 2 ? [{ n: 'v', i: at, c: 'p1' }] : [] }),
      L('only1: in nums1, not in nums2', only1), L('only2: in nums2, not in nums1', only2),
    ];
    s(2, `Build one set per array. Repeats disappear: nums1 has ${l1.length} different value${l1.length === 1 ? '' : 's'}, nums2 has ${l2.length}.`, show(0, -1, -1), []);
    s(3, 'Two empty lists will collect the answer. Each set is walked once and checked against the other set.', show(0, -1, -1), []);
    let asked = 0;
    l1.forEach((v, i) => {
      const has = set2.has(v), ask = asked++ < 3 ? { ask: { q: `Value ${v} from set1. set2 holds ${setText(set2)}. What happens?`, right: has ? 'Skip it: set2 has it too' : 'Add it to only1', wrong: [has ? 'Add it to only1' : 'Skip it: set2 has it too', 'Add it to only2'] } } : {};
      if (!has) only1.push(v);
      s(4, has ? `set2 has ${v} too, so ${v} is not a difference. Skip it.` : `set2 does not have ${v}. It is only in nums1, so add it to only1.`, show(1, i, l2.indexOf(v)), [['v', v], ['set2.has(v)', has]], ask);
    });
    l2.forEach((v, i) => {
      const has = set1.has(v), ask = i === 0 ? { ask: { q: `Now the other direction. Value ${v} from set2. set1 holds ${setText(set1)}. What happens?`, right: has ? 'Skip it: set1 has it too' : 'Add it to only2', wrong: [has ? 'Add it to only2' : 'Skip it: set1 has it too', 'Add it to only1'] } } : {};
      if (!has) only2.push(v);
      s(5, has ? `set1 has ${v} too, so skip it.` : `set1 does not have ${v}. It is only in nums2, so add it to only2.`, show(2, i, l1.indexOf(v)), [['v', v], ['set1.has(v)', has]], ask);
    });
    s(6, `Return both lists: [${only1.join(', ')}] and [${only2.join(', ')}].`, show(3, -1, -1), [], { end: true });
    F.res = [only1, only2]; return F;
  },
});

DSA.problem({
  num: 1207,
  full: {
    text: [
      'You get an array of whole numbers called arr. For each different value, look at how many times it appears in the array. Decide whether all these counts are different from each other.',
      ['Return true if no two different values appear the same number of times.', 'Return false if at least two different values have the same count.', 'If the array holds only one different value, there is nothing to compare, so the answer is true.'],
    ],
    input: [['arr', 'number[]', 'whole numbers in no special order']],
    output: ['boolean', 'true if every value has its own count, otherwise false'],
    limits: ['1 ≤ arr.length ≤ 1000', '−1000 ≤ arr[i] ≤ 1000'],
    fits: d => d.arr.length >= 1 && d.arr.length <= 1000 && d.arr.every(v => Number.isInteger(v) && Math.abs(v) <= 1000),
    notes: [
      '1 appears 3 times, 2 appears 2 times and 3 appears once. The counts 3, 2 and 1 are all different.',
      '4 and 7 both appear 2 times, so two values share a count.',
      'Only the value 3 is in the array. Its count has nothing to be equal to.',
    ],
  },
  ask: 'Count how many times each value appears in an array. Return true if all these counts are different from each other, and false if two values appear the same number of times.',
  signals: ['The answer depends only on how often each value appears, not on where.', 'After counting, the question is "are these numbers all different?", which a set answers.'],
  hints: ['Forget the positions. Which numbers does the question really compare?', 'First count each value with a map. Then look only at the counts and ask whether any count repeats.', 'Count with a map. Put each count into a set. If a count is already in the set, return false. If all go in, return true.'],
  idea: 'The map reduces the array to exactly one count per value. So when a count is already in the set, a different value put it there, and the two values share it. If every count is new, no two values share one.',
  steps: ['Count each value with a map.', 'Make an empty set called seen.', 'For each count in the map: if seen has it, return false.', 'Otherwise add the count to seen.', 'Return true after the loop.'],
  key: 'First count the values. Then check that no two counts are equal.',
  recap: ['Count every value: use a map.', 'Put the counts in a set: look before you add.', 'A count is already there: two values share it, so return false. Otherwise return true.'],
  cx: 'O(n) time: one pass over the array and one over the counts. O(k) space for k different values, one count each.',
  traps: ['Putting the values into the set in place of the counts. The values in a map are always different, so that check says nothing.', 'Writing count.get(v) + 1 for a new value. That gives NaN, so start from 0 first.', 'Comparing only neighbours without sorting. Equal counts can sit far apart in the map.'],
  follow: 'A one-line ending: build a set from all the counts and compare its size with the size of the map. A related problem, 1647, asks how many deletions make the counts different.',
  fn: 'uniqueOccurrences',
  code: [
    'function uniqueOccurrences(arr) {',
    '  const count = new Map();',
    '  for (const v of arr) count.set(v, (count.get(v) || 0) + 1);',
    '  const seen = new Set();                 // counts that are already used',
    '  for (const c of count.values()) {',
    '    if (seen.has(c)) return false;        // two values appear c times',
    '    seen.add(c);',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.arr),
  presets: [{ arr: [1, 2, 2, 1, 1, 3] }, { arr: [4, 7, 7, 4, 5] }, { arr: [3, 3, 3] }],
  gen: () => ({ arr: R(1 + Math.floor(Math.random() * 8), 1, 4) }),
  tests: [[{ arr: [1, 2, 2, 1, 1, 3] }, true], [{ arr: [1, 2] }, false], [{ arr: [-3, 0, 1, -3, 1, 1, 1, -3, 10, 0] }, true], [{ arr: [5] }, true], [{ arr: [2, 2, 9, 9] }, false]],
  // Slow and independent: sort, measure each run of equal values, then compare every pair of run lengths.
  brute: d => { const a = d.arr.slice().sort((x, y) => x - y), runs = []; for (let i = 0; i < a.length; i++) { if (i > 0 && a[i] === a[i - 1]) runs[runs.length - 1]++; else runs.push(1); } for (let i = 0; i < runs.length; i++) for (let j = i + 1; j < runs.length; j++) if (runs[i] === runs[j]) return false; return true; },
  run(d) {
    const a = d.arr, F = [], s = rec(F), count = new Map(), seen = new Map();   // seen: count -> the value that has it
    const keys = () => [...count.keys()];
    const show = (i, at, bad) => [
      A('arr', a, { cls: x => (x === i ? 'on' : x < i || i < 0 ? 'pre' : ''), ptrs: i >= 0 ? [{ n: 'v', i, c: 'p1' }] : [] }),
      G('count: how many times each value appears', [keys().map((k, x) => ({ v: count.get(k), c: x === at ? (bad ? 'bad' : 'on') : at >= 0 && x < at ? 'pre' : i >= 0 && k === a[i] ? 'on' : '' }))], { rh: ['times'], ch: keys().map(k => 'value ' + k) }),
      L('seen: counts already used', [...seen.keys()]),
    ];
    s(2, 'An empty map will count how many times each value appears.', [A('arr', a), L('count', []), L('seen: counts already used', [])], []);
    a.forEach((v, i) => { count.set(v, (count.get(v) || 0) + 1); s(3, count.get(v) === 1 ? `${v} is new: its count starts at 1.` : `${v} again: its count goes up to ${count.get(v)}.`, show(i, -1), [['v', v], ['count of ' + v, count.get(v)]]); });
    s(4, `Counting is done. From here only the counts matter: ${[...count.values()].join(', ')}. The set seen will remember each count that is already used.`, show(-1, -1), []);
    let k = 0;
    for (const [v, c] of count) {
      const has = seen.has(c), ask = { ask: { q: `Value ${v} appears ${times(c)}. seen holds ${setText(new Set(seen.keys()))}. What happens?`, right: has ? `Return false: ${c} is already used` : `Add ${c} to seen`, wrong: [has ? `Add ${c} to seen` : `Return false: ${c} is already used`, 'Return true now'] } };
      if (has) {
        s(6, `Value ${v} appears ${times(c)}, but ${c} is already in seen: value ${seen.get(c)} has the same count. Return false.`, show(-1, k, true), [['c', c]], { end: true, ...ask });
        F.res = false; return F;
      }
      seen.set(c, v);
      s(7, `Value ${v} appears ${times(c)}. No other value had the count ${c} so far, so add ${c} to seen.`, show(-1, k), [['c', c]], ask);
      k++;
    }
    s(9, `Every count went into seen without a repeat: ${[...seen.keys()].join(', ')}. Return true.`, show(-1, count.size), [], { end: true });
    F.res = true; return F;
  },
});

DSA.problem({
  num: 1657,
  full: {
    text: [
      'You get two words, word1 and word2. You may change word1 with two kinds of moves:',
      ['Pick two positions and let their letters change places. For example, "train" can become "nrait".', 'Pick two letters that are both in the word and exchange them everywhere. Every copy of the first becomes the second, and every copy of the second becomes the first. For example, with a and n, "banana" becomes "bnanan".'],
      'You may use each kind as often as you like, in any order, or not at all. Decide whether word1 can become equal to word2.',
      'No move can add a letter, remove a letter or bring in a letter that is not yet in the word.',
    ],
    input: [['word1', 'string', 'the word to change'], ['word2', 'string', 'the word to reach']],
    output: ['boolean', 'true if word1 can become word2, otherwise false'],
    limits: ['1 ≤ word1.length, word2.length ≤ 10⁵', 'Both words use only the lowercase letters a to z. Their lengths may differ.'],
    fits: d => [d.word1, d.word2].every(w => w.length <= 1e5 && /^[a-z]+$/.test(w)),
    notes: [
      'Exchange a and c everywhere: "cabbba" becomes "acbbbc". Then exchange b and c: it becomes "abcccb". Now change the places of the letters until it reads "abbccc".',
      '"aabb" has two copies of each letter. New places do not change that, and neither does exchanging a and b. So a word with one a and three b cannot be reached.',
      '"ccd" needs the letters c and d, but "aab" has neither. A move can only use letters that are already in the word.',
    ],
  },
  ask: 'You may change a word in two ways, as often as you like. Swap any two of its letters. Or pick two letters it contains and exchange them everywhere. Decide whether the first word can become the second.',
  signals: ['The allowed moves let you reorder freely, so positions do not matter at all.', 'Moves act on whole letters at once, so think about letter counts, not single characters.'],
  hints: ['The first move lets you reach any order. So what is left to describe a word?', 'Only its letter counts are left. The second move hands the count of one letter to another letter, but creates no new letter.', 'Count the letters of both words. They must use the same set of letters. Then sort the two lists of counts and compare them.'],
  idea: 'Swapping positions reaches every order, so a word is only its letter counts. Exchanging two letters swaps their two counts, and repeated exchanges give the counts to the used letters in any order. No move changes which letters are used or which counts exist. So these two things must match, and that is enough.',
  steps: ['If the lengths differ, return false.', 'Count the letters of each word in an array of 26.', 'If some letter is used by one word only, return false.', 'Sort both arrays of counts.', 'If the sorted arrays differ at any place, return false. Otherwise return true.'],
  key: 'Order is free and counts can be traded. Only the letters used and the list of counts must match.',
  recap: ['Compare the lengths: they must be equal.', 'Count the letters of both words: 26 counters each.', 'Compare which letters are used: a letter in only one word means false.', 'Sort both lists of counts: they must be the same.'],
  cx: 'O(n) time: every letter is counted once, and sorting 26 numbers is constant work. O(1) extra space: two lists of 26 counts, however long the words are.',
  traps: ['Comparing only the sorted counts. "aab" and "ccd" have the same counts, but the second move cannot create a new letter.', 'Comparing the counts letter by letter. "aab" and "abb" are close: exchange a and b everywhere, then reorder.', 'Comparing only which letters are used. "aabb" and "abbb" use the same letters, but the counts 2, 2 can never become 1, 3.'],
  follow: 'Can you do it without sorting? For each word, count how many letters have each count: "aab" has one letter with count 2 and one with count 1. The two tables must be equal. The check for the used letters stays.',
  fn: 'closeStrings',
  code: [
    'function closeStrings(word1, word2) {',
    '  if (word1.length !== word2.length) return false;',
    '  const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);',
    '  for (const ch of word1) c1[ch.charCodeAt(0) - 97]++;',
    '  for (const ch of word2) c2[ch.charCodeAt(0) - 97]++;',
    '  for (let i = 0; i < 26; i++)',
    '    if ((c1[i] === 0) !== (c2[i] === 0)) return false;   // a letter only one word uses',
    '  c1.sort((a, b) => a - b);',
    '  c2.sort((a, b) => a - b);',
    '  for (let i = 0; i < 26; i++)',
    '    if (c1[i] !== c2[i]) return false;                   // the count lists differ',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.word1, d.word2),
  presets: [{ word1: 'cabbba', word2: 'abbccc' }, { word1: 'aabb', word2: 'abbb' }, { word1: 'aab', word2: 'ccd' }],
  gen: () => {
    const n = 1 + Math.floor(Math.random() * 6), word1 = Array.from({ length: n }, () => pick(['a', 'b', 'c'])).join(''), r = Math.random();
    if (r < 0.45) { const to = pick(['abc', 'bca', 'cab', 'acb', 'bac']); const w = word1.split('').map(ch => to[ch.charCodeAt(0) - 97]); for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; } return { word1, word2: w.join('') }; }
    const m = r < 0.55 ? 1 + Math.floor(Math.random() * 6) : n;
    return { word1, word2: Array.from({ length: m }, () => pick(['a', 'b', 'c', 'd'])).join('') };
  },
  tests: [[{ word1: 'abc', word2: 'bca' }, true], [{ word1: 'a', word2: 'aa' }, false], [{ word1: 'cabbba', word2: 'abbccc' }, true], [{ word1: 'a', word2: 'a' }, true], [{ word1: 'uau', word2: 'ssx' }, false], [{ word1: 'aab', word2: 'ccd' }, false], [{ word1: 'aabb', word2: 'abbb' }, false], [{ word1: 'abbzzca', word2: 'babzzcz' }, false], [{ word1: 'aab', word2: 'abb' }, true]],
  // Slow and independent: really try the two moves. Search every word that can be reached from word1.
  brute: d => {
    if (d.word1.length !== d.word2.length) return false;
    const seen = new Set([d.word1]), todo = [d.word1];
    while (todo.length) {
      const cur = todo.pop(), next = [], letters = [...new Set(cur)];
      if (cur === d.word2) return true;
      for (let i = 0; i < cur.length; i++) for (let j = i + 1; j < cur.length; j++) { const w = cur.split(''); [w[i], w[j]] = [w[j], w[i]]; next.push(w.join('')); }
      for (const x of letters) for (const y of letters) if (x < y) next.push(cur.split('').map(ch => (ch === x ? y : ch === y ? x : ch)).join(''));
      for (const w of next) if (!seen.has(w)) { seen.add(w); todo.push(w); }
    }
    return false;
  },
  run(d) {
    const w1 = d.word1, w2 = d.word2, F = [], s = rec(F), c1 = {}, c2 = {};
    const used = [...new Set((w1 + w2).split(''))].sort(); used.forEach(ch => { c1[ch] = 0; c2[ch] = 0; });
    let sorted = null;
    // word: 1 or 2 while counting (at = index in that word); col = column of the letter table to mark; pos = index in the sorted lists.
    const show = (word, at, col, bad, pos) => {
      const panels = [
        A('word1', w1.split(''), { cls: x => (word === 1 ? (x === at ? 'on' : x < at ? 'pre' : '') : word > 1 ? 'pre' : ''), ptrs: word === 1 ? [{ n: 'ch', i: at, c: 'p1' }] : [] }),
        A('word2', w2.split(''), { cls: x => (word === 2 ? (x === at ? 'on' : x < at ? 'pre' : '') : word > 2 ? 'pre' : ''), ptrs: word === 2 ? [{ n: 'ch', i: at, c: 'p1' }] : [] }),
      ];
      if (word) panels.push(G(`letter counts${sorted ? ' before sorting' : ''} (letters that no word uses are left out)`, [c1, c2].map(cnt => used.map((ch, x) => ({ v: cnt[ch], c: x === col ? (bad ? 'bad' : 'on') : sorted ? 'pre' : '' }))), { rh: ['c1 (word1)', 'c2 (word2)'], ch: used }));
      if (sorted) panels.push(A('c1 sorted, zeros left out', sorted[0], { cls: x => (x === pos ? (bad ? 'bad' : 'on') : x < pos ? 'hit' : ''), ptrs: pos >= 0 && pos < sorted[0].length ? [{ n: 'i', i: pos, c: 'p1' }] : [] }), A('c2 sorted, zeros left out', sorted[1], { cls: x => (x === pos ? (bad ? 'bad' : 'on') : x < pos ? 'hit' : '') }));
      return panels;
    };
    if (w1.length !== w2.length) {
      s(2, `word1 has ${w1.length} letter${w1.length === 1 ? '' : 's'} and word2 has ${w2.length}. No move adds or removes a letter, so return false.`, show(0), [], { end: true });
      F.res = false; return F;
    }
    s(2, `Both words have ${w1.length} letter${w1.length === 1 ? '' : 's'}, so the length check passes.`, show(0), []);
    s(3, 'Two arrays of 26 zeros, one slot per letter. Order can always be fixed by swapping positions, so only the counts matter.', show(3), []);
    w1.split('').forEach((ch, i) => { c1[ch]++; s(4, `"${ch}" in word1: c1 for "${ch}" is now ${c1[ch]}.`, show(1, i, used.indexOf(ch)), [['ch', ch]]); });
    w2.split('').forEach((ch, i) => { c2[ch]++; s(5, `"${ch}" in word2: c2 for "${ch}" is now ${c2[ch]}.`, show(2, i, used.indexOf(ch)), [['ch', ch]]); });
    for (let x = 0; x < used.length; x++) {
      const ch = used[x], one = (c1[ch] === 0) !== (c2[ch] === 0);
      const ask = x === 0 || one ? { ask: { q: `Letter "${ch}": word1 has it ${times(c1[ch])}, word2 has it ${times(c2[ch])}. Does this letter alone prove that the answer is false?`, right: one ? 'Yes: only one word uses it' : 'No: both words use it', wrong: one ? ['No: an exchange can bring in the letter', 'No: only the sorted counts matter'] : [`Yes: no move can change how often "${ch}" appears`, c1[ch] === c2[ch] ? 'Yes: the counts must differ' : 'Yes: its two counts are not equal'] } } : {};
      if (one) {
        s(7, `"${ch}" is used by ${c1[ch] ? 'word1' : 'word2'} only. An exchange needs both letters to be present, so no move brings in a new letter or removes one. Return false.`, show(3, -1, x, true), [['i', ch.charCodeAt(0) - 97], ['letter', ch]], { end: true, ...ask });
        F.res = false; return F;
      }
      s(7, `"${ch}" is used by both words (${times(c1[ch])} and ${times(c2[ch])}). This check does not compare the counts.${x === 0 ? ' Letters used by no word also pass.' : ''}`, show(3, -1, x), [['i', ch.charCodeAt(0) - 97], ['letter', ch]], ask);
    }
    const nz = cnt => used.map(ch => cnt[ch]).sort((a, b) => a - b);
    sorted = [nz(c1), nz(c2)];
    const k = used.length;
    s(9, `Both words use the same letters. Sort both count arrays: c1 gives ${sorted[0].join(', ')} and c2 gives ${sorted[1].join(', ')}.${k < 26 ? ' The zeros in front are not shown.' : ''}`, show(3, -1, -1, false, -1), []);
    for (let j = 0; j < k; j++) {
      const i = 26 - k + j, a = sorted[0][j], b = sorted[1][j];
      if (a !== b) {
        s(11, `At index ${i} the sorted counts are ${a} and ${b}. Exchanging letters only moves counts around and never changes a count, so return false.`, show(3, -1, -1, true, j), [['i', i], ['c1[i]', a], ['c2[i]', b]], { end: true });
        F.res = false; return F;
      }
      s(11, `Index ${i}: both sorted lists hold ${a}.${j === 0 && k < 26 ? ' The ' + (26 - k) + ' places before it are 0 in both lists.' : ''}`, show(3, -1, -1, false, j), [['i', i], ['c1[i]', a], ['c2[i]', b]]);
    }
    s(12, 'Same letters in use and the same collection of counts. Exchanging letters can line the counts up, and swapping positions fixes the order. Return true.', show(3, -1, -1, false, k), [], { end: true });
    F.res = true; return F;
  },
});
})();
