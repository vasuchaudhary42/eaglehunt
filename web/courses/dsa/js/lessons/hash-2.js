// Full lessons for js/problems/hash-2.js. See section 3d of the dsa-course skill.
(() => {
// Two sequences under each other, one column per index. cls: { index: class }.
const two = (label, n1, x, n2, y, cls = {}) => {
  const n = Math.max(x.length, y.length), row = v => Array.from({ length: n }, (_, i) => (i < v.length ? { v: v[i], c: cls[i] || '' } : { v: '–', c: 'bad' }));
  return G(label, [row(x), row(y)], { rh: [n1, n2], ch: Array.from({ length: n }, (_, i) => i) });
};
// A map as a table: keys on top, the stored value under each key. ps: [[key, value, class], ...]
const map = (label, kn, vn, ps) => (ps.length ? G(label, [ps.map(([k, , c]) => ({ v: k, c: c || '' })), ps.map(([, v, c]) => ({ v, c: c || '' }))], { rh: [kn, vn] }) : L(label, []));

// ---------- 205 ----------
const st = (...ps) => map('st: what a letter of s becomes', 'key: s', 'value: t', ps);
const ts = (...ps) => map('ts: where a letter of t comes from', 'key: t', 'value: s', ps);
const word = (label, s, t, cls) => two(label, 's', s.split(''), 't', t.split(''), cls);

DSA.lesson(205, {
  hand: {
    ask: 'Can one fixed plan turn "paper" into "title"?',
    why: 'Yes. p becomes t, a becomes i, e becomes l and r becomes e. Both copies of p become t, and no two letters become the same one.',
    wrong: [[false, 'Perhaps the letter e looked like a clash: it becomes l, and r becomes e. But all letters change at the same moment. The e of s and the e of t have nothing to do with each other.']],
  },
  ideas: [{
    name: 'One map', cx: ['O(n)', 'O(k)'],
    say: 'Write down what each letter of s becomes. If a letter comes again and needs another partner, return false.',
    code: ['function isIsomorphic(s, t) {', '  const st = new Map();', '  for (let i = 0; i < s.length; i++) {', '    const a = s[i], b = t[i];', '    if (st.has(a) && st.get(a) !== b) return false;', '    st.set(a, b);', '  }', '  return true;', '}'],
    fails: { d: { s: 'badc', t: 'baba' }, why: 'All four letters of s are different, so no letter ever comes again and the check never runs. But b and d both become b, and a and c both become a.' },
    learn: 'One letter with two partners is found. Two letters with the same partner are not.',
  }],
  best: { name: 'One map per direction', cx: ['O(n)', 'O(k)'] },
  see: () => [
    { note: 'A shorter example with the same fault: "bad" and "non". After two places the map st says that b becomes n and a becomes o. So far all is fine.', panels: [word('two places are read', 'bad', 'non', { 0: 'pre', 1: 'pre' }), st(['b', 'n'], ['a', 'o'])] },
    { ask: { q: 'At index 2, d meets n. We look up d in st. What does the map tell us?', right: 'Only that d is new', wrong: ['That n is already taken', 'That d must become another letter'] },
      note: 'A map can be asked only about its keys, and the keys of st are letters of s. The clash is about n. That n is in the map, but on the value side, where a lookup does not see it.', panels: [word('d wants n', 'bad', 'non', { 0: 'pre', 1: 'pre', 2: 'on' }), st(['b', 'n', 'bad'], ['a', 'o'])] },
    { ask: { q: 'We want to ask in one step: which letter of s already became n? What should we have stored at index 0?', right: 'Also n → b', wrong: ['b → n a second time', 'n → 1, a count of the n'] },
      note: 'A second map, ts, holds each pair turned around. Now n is a key. It says b, but we stand on d. Two letters of s want the same n, so the answer is false.', panels: [word('n belongs to b already', 'bad', 'non', { 0: 'r2', 2: 'bad' }), ts(['n', 'b', 'bad'], ['o', 'a'])] },
    { ask: { q: 'Now take "foo" and "bar". At index 2, o meets r. We ask only ts, with the key r. What does it tell us?', right: 'Nothing: r is new to it', wrong: ['That o has the partner a already', 'That r belongs to another letter'], show: [word('o meets r', 'foo', 'bar', { 0: 'pre', 1: 'pre', 2: 'on' })] },
      note: 'ts knows a and o as a pair, but only under the key a. Here st helps: it knows that o became a. Each map sees the fault that the other one misses, so we need both.', panels: [word('o already became a', 'foo', 'bar', { 1: 'r2', 2: 'bad' }), st(['f', 'b'], ['o', 'a', 'bad']), ts(['b', 'f'], ['a', 'o'])] },
    { ask: { q: 'Back to "paper" and "title". At index 2, p meets t. Both letters are already in the maps. What decides if this is a fault?', right: 'Whether the stored partners are different ones', wrong: ['Nothing more: a used letter is always a fault', 'Whether p and t appear equally often'], show: [word('p and t come again', 'paper', 'title', { 0: 'pre', 1: 'pre', 2: 'on' }), st(['p', 't'], ['a', 'i']), ts(['t', 'p'], ['i', 'a'])] },
      note: 'A letter may come again. Here st gives t for p, and ts gives p for t. It is the same pair, so we go on. So each check has two halves: the letter is known, and its partner is not this one.', panels: [word('the same pair again', 'paper', 'title', { 0: 'hit', 1: 'pre', 2: 'hit' }), st(['p', 't', 'hit'], ['a', 'i']), ts(['t', 'p', 'hit'], ['i', 'a'])] },
    { ask: { q: 'What happens if we put the pairs of both directions into one single map?', right: 'The letter e would need two values', wrong: ['It works, and we save one map', 'Letters that come again are stored twice'] },
      note: 'As a letter of s, e becomes l. As a letter of t, e comes from r. In one map the second entry would replace the first. In two maps both can stand.', panels: [word('the end: no clash', 'paper', 'title', { 3: 'on', 4: 'r2' }), st(['p', 't'], ['a', 'i'], ['e', 'l', 'on'], ['r', 'e']), ts(['t', 'p'], ['i', 'a'], ['l', 'e'], ['e', 'r', 'r2'])] },
  ],
  parts: [
    { name: 'Two maps', lines: [2, 2], what: 'st goes from s to t. ts goes from t back to s.', why: 'A map answers only for its keys, so each side needs its own.' },
    { name: 'Read one pair', lines: [3, 4], what: 'Take the two letters at the same index: a from s and b from t.', why: 'The order never changes, so a has to become exactly this b.' },
    { name: 'Check both sides', lines: [5, 6], what: 'Return false if a has another partner, or if b has another partner.', why: 'The first line finds one letter with two partners. The second finds two letters with one partner.' },
    { name: 'Store the pair', lines: [7, 8], what: 'Write a → b into st and b → a into ts.', why: 'This comes after the checks. Before them, it would write over the old partner that we want to compare.' },
    { name: 'Answer', lines: [10, 10], what: 'Return true after the last pair.', why: 'st is now the plan, and ts proves that no two letters share a partner.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When does the letter a break the plan?', wrong: ['if (st.has(a)) return false;', 'if (st.get(a) !== b) return false;'], why: ['A letter may come again with the same partner. This line refuses "egg" and "add" at the second g.', 'For a new letter, get gives undefined. That is never equal to b, so the very first letter returns false.'] },
      { line: 6, q: 'How do we find out that b belongs to another letter?', wrong: ['if (st.has(b) && st.get(b) !== a) return false;', 'if (st.has(a) && ts.has(b)) return false;'], why: ['The keys of st are letters of s. In "paper" and "title" it finds the e of s when we ask about the e of t.', 'This refuses a pair that comes again, such as p and t. And it misses a new letter that wants a taken partner.'] },
      { line: 8, q: 'What do we store for the way back?', wrong: ['ts.set(a, b);'], why: ['This makes ts a copy of st. Its keys are letters of s again, so it cannot say who owns b.'] },
    ],
  },
  say: [
    'I walk over both strings together. The two letters at one index form a pair.',
    'With one map I see a letter that needs two partners. I do not see two letters that share one partner.',
    'So I keep a second map in the other direction. If either map holds a different partner, I return false.',
    'That is O(n) time, and O(k) space for k different characters.',
  ],
});

// ---------- 290 ----------
const pat = (label, p, s, cls) => two(label, 'letter', p.split(''), 'word', s.split(' '), cls);
const toWord = (...ps) => map('toWord', 'letter', 'word', ps), toLetter = (...ps) => map('toLetter', 'word', 'letter', ps);

DSA.lesson(290, {
  hand: {
    preset: 1,
    ask: 'Do the words "dog dog dog dog" follow the pattern "abba"?',
    why: 'No. The letters a and b are different, so they must stand for two different words. Here both stand for "dog".',
    wrong: [[true, 'This checks one direction only: each letter keeps its word. The other direction counts too: each word must keep its letter.']],
  },
  ideas: [
    {
      name: 'Two plain objects', cx: ['O(n)', 'O(n)'],
      say: 'It is the task of 205, with words on one side. So split the sentence and remember the partners in both directions. The keys are strings, so plain objects look good enough.',
      code: ['function wordPattern(pattern, s) {', "  const words = s.split(' ');", '  const toWord = {}, toLetter = {};', '  for (let i = 0; i < words.length; i++) {', '    const c = pattern[i], w = words[i];', '    if (toWord[c] && toWord[c] !== w) return false;', '    if (toLetter[w] && toLetter[w] !== c) return false;', '    toWord[c] = w;', '    toLetter[w] = c;', '  }', '  return true;', '}'],
      fails: { d: { pattern: 'ab', s: 'constructor dog' }, why: 'Every plain object already answers to the name "constructor", because it gets that from JavaScript itself. So the word looks taken before we stored anything.' },
      learn: 'The words come from the input, so any word can come. A Map holds only the keys we put into it.',
    },
    {
      name: 'Two Maps, as in 205', cx: ['O(n)', 'O(n)'],
      say: 'Change the objects to Maps. The walk over the words and the two checks stay the same.',
      code: ['function wordPattern(pattern, s) {', "  const words = s.split(' ');", '  const toWord = new Map(), toLetter = new Map();', '  for (let i = 0; i < words.length; i++) {', '    const c = pattern[i], w = words[i];', '    if (toWord.has(c) && toWord.get(c) !== w) return false;', '    if (toLetter.has(w) && toLetter.get(w) !== c) return false;', '    toWord.set(c, w);', '    toLetter.set(w, c);', '  }', '  return true;', '}'],
      fails: { d: { pattern: 'aab', s: 'sun sun' }, why: 'There are only two words, so the loop runs two times. Both pairs are fine. The letter b is never read, and nobody notices that it has no word.' },
      learn: 'In 205 both strings had the same length. Here nobody promises that.',
    },
  ],
  best: { name: 'Lengths, then two Maps', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { ask: { q: 'Can we save the length check by walking over the letters? What happens at index 2 then?', right: 'b is stored with undefined, and the result is true', wrong: ['words[2] stops the code with an error', 'The checks see that b has no word: false'], show: [pat('three letters, two words', 'aab', 'sun sun', { 0: 'pre', 1: 'pre' })] },
      note: 'Reading behind the end of an array gives undefined, not an error. The maps have never seen b or undefined, so both checks pass. A missing word looks like a new word.', panels: [pat('the missing word is stored like a real one', 'aab', 'sun sun', { 0: 'pre', 1: 'pre', 2: 'on' }), toWord(['a', 'sun'], ['b', '(no word)', 'bad'])] },
    { ask: { q: 'Now there are more words than letters: "ab" with "dog cat sun". The loop still walks over the letters. What does it do with "sun"?', right: 'It never reads it', wrong: ['It stores it with the letter undefined', 'It finds no letter for it and returns false'] },
      note: 'The loop ends after two letters, and the result is true. So a loop over one list can always miss something in the other. One comparison before the loop closes both holes.', panels: [pat('two letters, three words', 'ab', 'dog cat sun', { 0: 'pre', 1: 'pre', 2: 'bad' })] },
    { note: 'With equal lengths, each index has exactly one letter and one word. Nothing is left over. Now the two maps can do the same work as in 205.', panels: [pat('4 letters, 4 words', 'abba', 'dog cat cat dog', { 0: 'on', 1: 'r2', 2: 'r2', 3: 'on' })] },
    { ask: { q: 'One word is changed: "abba" with "dog cat car dog". At index 2, b meets "car". Which map finds the fault?', right: 'toWord, by asking for b', wrong: ['toLetter, by asking for "car"', 'Neither of them, because "car" is a new word'] },
      note: 'toWord says that b stands for "cat". For the map the whole word is one value. That "cat" and "car" share two letters means nothing: they are two different words.', panels: [pat('b has another word', 'abba', 'dog cat car dog', { 1: 'r2', 2: 'bad' }), toWord(['a', 'dog'], ['b', 'cat', 'bad']), toLetter(['dog', 'a'], ['cat', 'b'])] },
    { ask: { q: 'Now one letter is changed: "abbc" with "dog cat cat dog". At index 3, c meets "dog". Which map finds the fault?', right: 'Only toLetter', wrong: ['Only toWord', 'Both of them'] },
      note: 'c is new, so toWord has nothing to compare. toLetter knows that "dog" belongs to a. A fault is always found by the side that has come before.', panels: [pat('"dog" has another letter', 'abbc', 'dog cat cat dog', { 0: 'r2', 3: 'bad' }), toWord(['a', 'dog'], ['b', 'cat']), toLetter(['dog', 'a', 'bad'], ['cat', 'b'])] },
  ],
  parts: [
    { name: 'Words, not characters', lines: [2, 3], what: 'Split the sentence. Return false if there are not as many words as letters.', why: 'A letter or a word without a partner would not be seen by the loop.' },
    { name: 'Two maps', lines: [4, 4], what: 'toWord is asked with a letter, toLetter with a whole word.', why: 'They are Maps and not plain objects, because a word can be any name, also "constructor".' },
    { name: 'Read one pair', lines: [5, 6], what: 'Take letter c and word w at the same index.', why: 'The lengths are equal, so neither of them can be undefined.' },
    { name: 'Check both sides', lines: [7, 8], what: 'Return false if c has another word, or if w has another letter.', why: 'Only the side that was seen before can report a fault, and that can be either one.' },
    { name: 'Store the pair', lines: [9, 10], what: 'Write the pair into both maps.', why: 'Later pairs are compared with it.' },
    { name: 'Answer', lines: [12, 12], what: 'Return true.', why: 'Every letter and every word was read, and no pair broke a rule.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What must be true before we start the loop?', wrong: ['if (s.length !== pattern.length) return false;', 'if (words.length > pattern.length) return false;'], why: ['s is the whole sentence, so its length counts characters. "dog cat cat dog" has 15 of them, but only 4 words.', 'This stops only extra words. With "aab" and "sun sun" the b is still never read.'] },
      { line: 7, q: 'How do we see that the letter c has another word already?', wrong: ['if (toWord.has(c)) return false;', 'if (toLetter.has(c) && toLetter.get(c) !== w) return false;'], why: ['A letter may come again with its own word. This line refuses "abba" and "dog cat cat dog" at the second b.', 'The keys of toLetter are words, so it does not find the letter b. Then "abba" with "dog cat car dog" passes.'] },
      { line: 8, q: 'How do we see that the word w is taken by another letter?', wrong: ['if (toLetter.has(w)) return false;', 'if (toWord.has(w) && toWord.get(w) !== c) return false;'], why: ['A word may come again with its own letter. This line refuses "dog cat cat dog" at the second "cat".', 'The keys of toWord are letters, so it does not find "dog". Then "abba" with four times "dog" passes.'] },
    ],
  },
  say: [
    'I split the sentence into words. If there are not as many words as letters, I return false at once.',
    'I need that check because a loop over one list does not see what is left over in the other.',
    'Then I keep two maps, letter to word and word to letter. If either one holds a different partner, I return false.',
    'I use Maps, because a plain object already has names such as "constructor".',
    'Time and space are O(n) for a sentence of n characters.',
  ],
});

// ---------- 36 ----------
const B1 = ['5...7....', '.6.......', '..9....6.', '....6...3', '4.....7..', '.......7.', '.........', '.........', '.........'];
const nine = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const board = (label, cls) => G(label, B1.map((row, r) => row.split('').map((v, c) => ({ v: v === '.' ? '·' : v, c: cls(r, c) || '' }))), { rh: nine, ch: nine });
const inGroups = (r, c, r0, c0) => r === r0 || c === c0 || (Math.floor(r / 3) === Math.floor(r0 / 3) && Math.floor(c / 3) === Math.floor(c0 / 3));
const small = (label, rows, rh, ch) => G(label, rows.map(r => r.map(x => (Array.isArray(x) ? { v: x[0], c: x[1] } : { v: x, c: '' }))), { rh, ch });

DSA.lesson(36, {
  hand: {
    ask: 'Do the digits on this board follow all three rules?',
    why: 'No. There is a 7 in row 4, column 6, and another in row 5, column 7. Both stand in the same 3 × 3 box, the right one in the middle.',
    wrong: [[true, 'No row and no column holds a digit twice, that is right. But the third rule is broken: two 7s stand in one box.']],
  },
  ideas: [{
    name: 'Search for each digit', cx: ['O(n³)', 'O(1)'],
    say: 'Take each digit. Walk over its row, its column and its box, and look for the same digit in another cell. Here n is the number of rows, 9.',
    code: ['function isValidSudoku(board) {', '  for (let r = 0; r < 9; r++)', '    for (let c = 0; c < 9; c++) {', '      const v = board[r][c];', "      if (v === '.') continue;", '      const top = r - r % 3, left = c - c % 3;     // first cell of the box', '      for (let k = 0; k < 9; k++) {', '        const y = top + Math.floor(k / 3), x = left + k % 3;', '        if (k !== c && board[r][k] === v) return false;', '        if (k !== r && board[k][c] === v) return false;', '        if ((y !== r || x !== c) && board[y][x] === v) return false;', '      }', '    }', '  return true;', '}'],
    slow: { steps: n => 3 * n * n * n, why: 'It is right. But a row with nine digits is read nine times, once for each of its digits. The same happens to every column and box.' },
    learn: 'A group should be read once and remember its digits. Then nobody has to search it again.',
  }],
  best: { name: 'One set per group', cx: ['O(n²)', 'O(n²)'], steps: n => 3 * n * n }, sizes: { of: 'rows', n: [4, 9] },
  see: () => [
    { ask: { q: 'We read row by row, from left to right, and do the same at every digit. Now we stand on the 7 in row 4. What is the least we must look at in its row, column and box?', right: 'The cells we have already read', wrong: ['All cells, before and after it', 'The cells that touch it'], show: [board('we stand on row 4, column 6', (r, c) => (r === 4 && c === 6 ? 'on' : ''))] },
      note: 'If the same digit comes later, that later digit will look back and find this 7. So each group needs to remember only what was read so far.', panels: [board('green cells are read, pale ones come later', (r, c) => (r === 4 && c === 6 ? 'on' : inGroups(r, c, 4, 6) ? (r < 4 || (r === 4 && c < 6) ? 'hit' : 'out') : ''))] },
    { ask: { q: 'The groups of this 7 have seen 4 (row), nothing (column) and 3 (box). So the 7 is allowed. Where must we write it down?', right: 'In all three groups', wrong: ['In its box only, the smallest group', 'In one list for the whole board'] },
      note: 'We cannot know in which group a second 7 will come, so all three must remember it. Each group gets a set, which answers "seen before?" in one step. One list for the whole board would be too strict: a 7 may stand again in another row, column and box.', panels: [L('set of row 4', [4, 7]), L('set of column 6', [7]), L('set of its box', [3, 7])] },
    { ask: { q: 'The next digit is the 7 in row 5, column 7. Which set stops it?', right: 'The set of its box', wrong: ['The set of row 5', 'The set of column 7'], show: [board('we stand on row 5, column 7', (r, c) => (r === 5 && c === 7 ? 'on' : ''))] },
      note: 'Row 5 has seen nothing and column 7 has seen only a 6. But the box has seen a 7. One "yes" from three sets is enough to return false.', panels: [board('the second 7', (r, c) => (r === 5 && c === 7 ? 'bad' : r === 4 && c === 6 ? 'r2' : r > 2 && r < 6 && c > 5 ? 'sel' : '')), L('set of row 5', []), L('set of column 7', [6]), L('set of its box', [3, 7])] },
    { ask: { q: 'Row and column numbers are given, but the box number is not. Rows 3, 4 and 5 run through the same three boxes. What gives one number for these three rows?', right: 'r / 3, rounded down', wrong: ['r % 3', 'r − 3'] },
      note: 'The rows fall into three bands, and r / 3 rounded down is the number of the band. r % 3 gives 0, 1, 2 inside one band, so it keeps the rows apart. For columns, c / 3 rounded down works in the same way.', panels: [small('which rows form a band', [[0, 1, 2], [[3, 'sel'], [4, 'sel'], [5, 'sel']], [6, 7, 8]], ['band 0', 'band 1', 'band 2'])] },
    { ask: { q: 'A box has a band, and a place in that band. Both numbers go from 0 to 2. Can we add the two to get the box number?', right: 'No, different boxes get the same sum', wrong: ['Yes, each box gets its own sum', 'No, some sums are larger than 8'], show: [small('the nine boxes', [['?', '?', '?'], ['?', '?', '?'], ['?', '?', '?']], ['band 0', 'band 1', 'band 2'], ['place 0', 'place 1', 'place 2'])] },
      note: 'Band 0, place 1 and band 1, place 0 both give 1. Two boxes would share one set, and a digit that is allowed in both would look like a repeat.', panels: [small('band + place: the same number again and again', [[0, [1, 'bad'], 2], [[1, 'bad'], 2, 3], [2, 3, 4]], ['band 0', 'band 1', 'band 2'], ['place 0', 'place 1', 'place 2'])] },
    { note: 'One band holds three boxes, so one band down must add 3: band × 3 + place. Now every box has its own number. Row 5, column 7 is band 1, place 2, so its box is 1 × 3 + 2 = 5.', panels: [small('band × 3 + place', [[0, 1, 2], [3, 4, [5, 'hit']], [6, 7, 8]], ['band 0', 'band 1', 'band 2'], ['place 0', 'place 1', 'place 2'])] },
  ],
  parts: [
    { name: 'The memory', lines: [2, 5], what: 'Make 27 empty sets: one for each row, each column and each box.', why: 'Each group remembers its own digits, so equal digits in different groups do not disturb each other.' },
    { name: 'Read the digits', lines: [6, 9], what: 'Visit each cell once and go past the empty ones.', why: 'A dot stands on the board many times. As a digit it would break every rule.' },
    { name: 'Find the box', lines: [10, 10], what: 'Three boxes for each band above, plus the place inside this band.', why: 'This gives each of the nine boxes its own number from 0 to 8.' },
    { name: 'Ask three sets', lines: [11, 11], what: 'Return false if one of the three groups has seen this digit.', why: 'One broken rule is enough.' },
    { name: 'Tell three sets', lines: [12, 14], what: 'Add the digit to its row, its column and its box.', why: 'It comes after the question. Otherwise each digit would find itself.' },
    { name: 'Answer', lines: [17, 17], what: 'Return true when all cells are read.', why: 'A repeated digit would have been found at its second copy.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'What do we do with an empty cell?', wrong: ["if (v === '.') break;"], why: ['break leaves the whole row at its first empty cell. The digits behind it are never read.'] },
      { line: 10, q: 'Which box does the cell belong to?', wrong: ['const b = Math.floor(r / 3) + Math.floor(c / 3);', 'const b = Math.floor(r / 3) * 3 + c % 3;'], why: ['Different boxes get the same number, so their digits land in one set and a good board fails.', 'c % 3 is the place inside a box. Columns 0, 3 and 6 lie in three boxes, but here they share one set.'] },
      { line: 11, q: 'When is the board invalid?', wrong: ['if (rows[r].has(v) && cols[c].has(v) && boxes[b].has(v)) return false;', 'if (rows[r].has(v) || cols[c].has(v)) return false;'], why: ['This waits until all three rules are broken at once. One is enough.', 'Two equal digits can stand in different rows and columns, and still share a box.'] },
    ],
  },
  say: [
    'Every digit belongs to three groups: its row, its column and its box.',
    'I give each of the 27 groups a set. At each digit I ask its three sets if they have seen it. If one says yes, the board is invalid.',
    'It is enough to look back, because a pair of equal digits is always found at the second one.',
    'The box number is the row band times 3 plus the column band.',
    'The board has a fixed size, so time and space are O(1). For an n × n board both are O(n²).',
  ],
});

// ---------- 2215 ----------
const n1 = [1, 2, 3, 3], n2 = [2, 4, 6, 2];
const arrs = (c1 = () => '', c2 = () => '') => [A('nums1', n1, { cls: c1 }), A('nums2', n2, { cls: c2 })];
const who = (label, r1, r2, cls = {}) => G(label, [r1, r2].map(r => r.map((v, i) => ({ v, c: cls[i] || '' }))), { rh: ['in set1', 'in set2'], ch: [1, 2, 3, 4, 6] });

DSA.lesson(2215, {
  hand: {
    ask: 'Which two lists are right for these arrays?',
    why: 'Only 2 is in both arrays. From nums1 the values 1 and 3 are left, and from nums2 the values 4 and 6. Each is listed once.',
    wrong: [
      [[[1, 3, 3], [4, 6]], 'The 3 stands in nums1 two times, but a value may be only once in a list.'],
      [[[1, 2, 3], [2, 4, 6]], 'This only takes out the repeats. The 2 is in both arrays, so it belongs to neither list.'],
    ],
  },
  ideas: [
    {
      name: 'Filter both arrays', cx: ['O(m × n)', 'O(1) extra'],
      say: 'Keep the values of nums1 that nums2 does not include. Then do the same the other way round.',
      code: ['function findDifference(nums1, nums2) {', '  const only1 = nums1.filter(v => !nums2.includes(v));', '  const only2 = nums2.filter(v => !nums1.includes(v));', '  return [only1, only2];', '}'],
      fails: { d: { nums1: [1, 2, 3, 3], nums2: [2, 4, 6, 2] }, why: 'filter looks at places, not at values. The 3 stands at two places in nums1, and both of them pass.' },
      learn: 'The task asks about values, not places. Each value should be looked at once.',
    },
    {
      name: 'Filter, then a set', cx: ['O(m × n)', 'O(m + n)'],
      say: 'A set holds each value once. So put the filtered values into a set and make a list of it.',
      code: ['function findDifference(nums1, nums2) {', '  const only1 = new Set(nums1.filter(v => !nums2.includes(v)));', '  const only2 = new Set(nums2.filter(v => !nums1.includes(v)));', '  return [[...only1], [...only2]];', '}'],
      slow: { steps: n => 2 * n * n, why: 'The result is right now. But includes walks over the other array for every single value, and in the worst case to its end.' },
      learn: 'We ask "do you have this value?" again and again. A set answers that in one step.',
    },
  ],
  best: { name: 'Two sets', cx: ['O(m + n)', 'O(m + n)'], steps: n => 4 * n }, sizes: { of: 'values in each', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'We turn nums2 into a set before we ask it anything. What gets lost?', right: 'How often each value was there', wrong: ['The values that were there only once', 'Nothing, it is the same list again'], show: arrs() },
      note: 'nums2 has the 2 two times, set2 has it once. The task asks only if a value is there, so nothing we need is gone. And set2.has(v) takes one step.', panels: [...arrs(() => '', i => (n2[i] === 2 ? 'sel' : '')), A('set2', [2, 4, 6], { cls: i => (i === 0 ? 'sel' : '') })] },
    { ask: { q: 'Now we walk over the values of nums1 and ask set2 about each one. What changes if we make nums1 a set before this walk?', right: 'The 3 is asked about only once', wrong: ['Nothing: the answer list is the same', 'The 2 is not asked about any more'] },
      note: 'In this walk nothing is looked up in set1. It has another job: it takes the repeats out before the loop. The answer list then needs no cleaning.', panels: [A('nums1', n1, { cls: i => (n1[i] === 3 ? 'sel' : '') }), A('set1', [1, 2, 3], { cls: i => (i === 2 ? 'sel' : '') })] },
    { note: 'The first loop walks over set1 and asks set2 each time. 1 and 3 are not there, so they go into only1. The 2 is there, so it is dropped.', panels: [who('the loop over set1 has seen three values', ['yes', 'yes', 'yes', '', ''], ['no', 'yes', 'no', '', ''], { 0: 'hit', 1: 'out', 2: 'hit' })] },
    { ask: { q: 'Two values are still missing: 4 and 6. Why did the first loop not find them?', right: 'It never meets them', wrong: ['It dropped them, because set2 has them', 'It stopped too early, after the 3'] },
      note: 'A loop over set1 meets only values of set1. So we need a second loop over set2, and now set1 gives the answers. Here set1 is used with has too.', panels: [who('the loop over set2 brings 4 and 6', ['yes', 'yes', 'yes', 'no', 'no'], ['no', 'yes', 'no', 'yes', 'yes'], { 0: 'pre', 1: 'out', 2: 'pre', 3: 'hit', 4: 'hit' })] },
  ],
  parts: [
    { name: 'Two sets', lines: [2, 2], what: 'Make a set of each array.', why: 'This takes the repeats out and makes every later question one step.' },
    { name: 'Two empty lists', lines: [3, 3], what: 'Prepare one answer list for each side.', why: 'The result must say which array a value came from.' },
    { name: 'Only in the first', lines: [4, 4], what: 'Walk over set1 and keep what set2 does not have.', why: 'Each different value of nums1 is asked about exactly once.' },
    { name: 'Only in the second', lines: [5, 5], what: 'Walk over set2 and keep what set1 does not have.', why: 'The first loop never meets a value that is only in nums2.' },
    { name: 'Answer', lines: [6, 6], what: 'Return both lists, the one for nums1 first.', why: 'The order inside a list is free, but the order of the two lists is fixed.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How do we fill the list for nums1?', wrong: ['for (const v of nums1) if (!set2.has(v)) only1.push(v);', 'for (const v of set1) if (set2.has(v)) only1.push(v);'], why: ['The array still has its repeats, so the 3 lands in the list two times.', 'This collects the values that are in both arrays. We want the ones that set2 does not have.'] },
      { line: 5, q: 'How do we fill the list for nums2?', wrong: ['for (const v of set1) if (!set2.has(v)) only2.push(v);', 'for (const v of set2) if (!set2.has(v)) only2.push(v);'], why: ['This is the first question again. It never meets a value that is only in nums2.', 'Every value of set2 is in set2, so this list always stays empty.'] },
      { line: 6, q: 'What do we give back?', wrong: ['return [...only1, ...only2];'], why: ['This puts all values into one list. Nobody can see any more which array they came from.'] },
    ],
  },
  say: [
    'The task asks which values are there, not how often. So I turn both arrays into sets.',
    'I walk over the first set and keep what the second one does not have. Then I do the same the other way round.',
    'The sets take out the repeats, and each lookup is one step instead of a walk over the other array.',
    'That is O(m + n) time and O(m + n) space.',
  ],
});

// ---------- 1207 ----------
const A7 = [4, 7, 4, 7, 7, 5, 5];
const counts = (label, c1, c2, cs = [2, 3, 2]) => G(label, [[4, 7, 5].map((v, i) => ({ v, c: c1[i] || '' })), cs.map((v, i) => ({ v, c: c2[i] || '' }))], { rh: ['value', 'count'] });

DSA.lesson(1207, {
  hand: {
    ask: 'Do all different values of this array have different counts?',
    why: 'Yes. The value 1 is there 3 times, 2 is there 2 times and 3 is there once. The counts 3, 2 and 1 are all different.',
    wrong: [[false, 'The values 1 and 2 repeat, but that is allowed. The counts must not repeat.']],
  },
  ideas: [{
    name: 'Compare neighbours', cx: ['O(n)', 'O(k)'],
    say: 'Count each value in a map. Then walk over the counts and compare each one with the count before it.',
    code: ['function uniqueOccurrences(arr) {', '  const count = new Map();', '  for (const v of arr) count.set(v, (count.get(v) || 0) + 1);', '  const list = [...count.values()];', '  for (let i = 1; i < list.length; i++)', '    if (list[i] === list[i - 1]) return false;', '  return true;', '}'],
    fails: { d: { arr: [4, 7, 4, 7, 7, 5, 5] }, why: 'The counts are 2, 3, 2. The two equal counts do not stand side by side. Comparing neighbours is enough only in a sorted list.' },
    learn: 'Counting was right. But each count must be compared with all counts before it, not only with the last one.',
  }],
  best: { name: 'A set of counts', cx: ['O(n)', 'O(k)'] },
  see: () => [
    { ask: { q: 'What do we have to know about this array to give the answer?', right: 'How often each value is there', wrong: ['Which equal values stand side by side', 'How many different values there are'], show: [A('arr', A7)] },
      note: 'Put the values into another order, and the answer stays the same. Only one number per value matters: its count. So we store these numbers in a map called count and can forget the array.', panels: [A('arr', A7, { cls: () => 'pre' }), counts('the map count', [], [])] },
    { ask: { q: 'The task is now: does something repeat? In which row of this table must we look?', right: 'In the counts', wrong: ['In the values', 'In both rows'] },
      note: 'The values are the keys of the map, and keys never repeat. A repeat can only be among the counts. So the counts 2, 3, 2 are a new small list, and we ask: is there a repeat in it?', panels: [counts('the values are always different', ['out', 'out', 'out'], ['sel', 'sel', 'sel'])] },
    { note: 'We walk over this new list and keep every count we meet in a set called seen. The counts 2 and 3 are new, so both go in.', panels: [counts('two counts are read', ['out', 'out', 'out'], ['pre', 'pre', '']), L('seen', [2, 3])] },
    { ask: { q: 'Next is the count of the value 5. It is 2, and seen holds a 2. What does that 2 in seen mean?', right: 'An earlier value also appears 2 times', wrong: ['The value 2 is in the array', 'The value 5 was read before'] },
      note: 'seen holds counts, not values. The 2 came from the value 4. So 4 and 5 appear equally often, and we return false. It does not matter that the 3 stands between them.', panels: [counts('4 and 5 share a count', ['r2', 'out', 'on'], ['bad', 'pre', 'bad']), L('seen', [2, 3])] },
  ],
  parts: [
    { name: 'Count the values', lines: [2, 3], what: 'The map holds how often each value appears. A new value starts from 0.', why: 'After this step the order of the array no longer matters.' },
    { name: 'Remember the counts', lines: [4, 4], what: 'Make an empty set for the counts we have met.', why: 'Equal counts can stand far apart, so all earlier ones must be kept.' },
    { name: 'Look for a repeat', lines: [5, 8], what: 'Walk over the counts. Return false if one is already in seen, otherwise add it.', why: 'A count that is already there belongs to another value, because each value has only one count.' },
    { name: 'Answer', lines: [9, 9], what: 'Return true.', why: 'Every count was new when we met it.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How do we count the values?', wrong: ['for (const v of arr) count.set(v, count.get(v) + 1);', 'for (const v of arr) count.set(v, 1);'], why: ['A new value gives undefined + 1, and that is NaN. Then every value has the same count, NaN.', 'This only notes that the value is there. Every count stays 1.'] },
      { line: 5, q: 'What do we walk over now?', wrong: ['for (const c of count.keys()) {', 'for (const c of arr) {'], why: ['The keys are the values. They never repeat, so the answer would always be true.', 'This looks for repeated values in the array. Repeated values are allowed.'] },
      { line: 6, q: 'How do we see that a count is used twice?', wrong: ['if (count.has(c)) return false;'], why: ['The keys of count are values. This asks if the number c is a value in the array.'] },
    ],
  },
  say: [
    'I solve it in two steps. First I count how often each value appears, with a map.',
    'Then the counts are a new list, and I only ask if this list has a repeat.',
    'I keep each count in a set. If a count is already there, two values share it and I return false.',
    'That is O(n) time, and O(k) space for k different values.',
  ],
});

// ---------- 1657 ----------
const tab = (label, letters, ...rows) => G(label, rows.map(([, vals, c = {}]) => vals.map((v, i) => ({ v, c: c[i] || '' }))), { rh: rows.map(r => r[0]), ch: letters ? letters.split('') : undefined });

DSA.lesson(1657, {
  hand: {
    preset: 1,
    ask: 'Can the moves turn "aabb" into "abbb"?',
    why: 'No. "aabb" has two a and two b. New places do not change that. Exchanging a and b everywhere also gives two of each.',
    wrong: [[true, 'This turns one single a into a b. That is not a move: an exchange changes every copy of both letters at the same time.']],
  },
  ideas: [
    {
      name: 'Same count per letter', cx: ['O(n)', 'O(1)'],
      say: 'The order is free, so count the letters. Every letter must appear equally often in both words.',
      code: ['function closeStrings(word1, word2) {', '  const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);', '  for (const ch of word1) c1[ch.charCodeAt(0) - 97]++;', '  for (const ch of word2) c2[ch.charCodeAt(0) - 97]++;', '  for (let i = 0; i < 26; i++)', '    if (c1[i] !== c2[i]) return false;', '  return true;', '}'],
      fails: { d: { word1: 'aab', word2: 'abb' }, why: 'This knows only the first kind of move. The second kind exchanges a and b: "aab" becomes "bba". Then new places make it "abb".' },
      learn: 'A count does not belong to one letter for ever. An exchange gives it to another letter.',
    },
    {
      name: 'Only sorted counts', cx: ['O(n)', 'O(1)'],
      say: 'If counts can move, the letters do not matter. Sort both lists of counts and compare them.',
      code: ['function closeStrings(word1, word2) {', '  const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);', '  for (const ch of word1) c1[ch.charCodeAt(0) - 97]++;', '  for (const ch of word2) c2[ch.charCodeAt(0) - 97]++;', '  c1.sort((a, b) => a - b);', '  c2.sort((a, b) => a - b);', '  for (let i = 0; i < 26; i++)', '    if (c1[i] !== c2[i]) return false;', '  return true;', '}'],
      fails: { d: { word1: 'aab', word2: 'ccd' }, why: 'Both words have the counts 2 and 1. But "aab" has no c and no d, and a move can never bring in a new letter.' },
      learn: 'Counts can move, but only between letters that are already in the word.',
    },
  ],
  best: { name: 'Same letters and counts', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'Here are the letter counts of "cabbba". Two letters change places, and the word is now "acbbba". What happens to the table?', right: 'Nothing', wrong: ['Two counts change places', 'One count goes up and one goes down'], show: [A('word1', 'cabbba'.split(''), { cls: i => (i < 2 ? 'on' : '') }), tab('its counts', 'abc', ['c1', [2, 3, 1]])] },
      note: 'With such moves we can put the right letter in the first place, then in the second, and so on. So every order can be reached. From now on a word is only its table of counts.', panels: [A('after the move', 'acbbba'.split(''), { cls: i => (i < 2 ? 'on' : '') }), tab('the same counts', 'abc', ['c1', [2, 3, 1]])] },
    { ask: { q: 'Now the other move: a and b are exchanged everywhere in "cabbba". What happens to the table?', right: 'The 2 and the 3 change places', wrong: ['Both letters get the count 5', 'Nothing, the word has the same length'] },
      note: 'The three b are now a, and the two a are now b. No count is new and none is lost. They only got other owners.', panels: [A('after the exchange', 'cbaaab'.split('')), tab('two counts have moved', 'abc', ['before', [2, 3, 1], { 0: 'on', 1: 'r2' }], ['after', [3, 2, 1], { 0: 'r2', 1: 'on' }])] },
    { ask: { q: 'We have the counts 2, 3, 1 and want 1, 2, 3. Is there always a way when the same numbers stand in another order?', right: 'Yes, we can settle one letter after another', wrong: ['Only if a single exchange is enough', 'No, each exchange spoils the letters done before'] },
      note: 'a needs the 1, and c has it: exchange a and c. Now a is done, and we do not touch it again. b needs the 2, and c has it: exchange b and c. The last letter gets what is left.', panels: [tab('from "cabbba" to the counts of "abbccc"', 'abc', ['start', [2, 3, 1]], ['a with c', [1, 3, 2], { 0: 'hit' }], ['b with c', [1, 2, 3], { 0: 'hit', 1: 'hit', 2: 'hit' }], ['wanted', [1, 2, 3]])] },
    { ask: { q: 'We do not need the exchanges themselves. How do we see quickly that two tables hold the same numbers?', right: 'Sort both and compare', wrong: ['Compare the sums', 'Compare the largest counts'] },
      note: 'After sorting it no longer matters who owns a count. The sum is not enough: "aabb" and "abbb" both have four letters, but 2, 2 is not 1, 3.', panels: [tab('"cabbba" and "abbccc", sorted', '', ['c1', [1, 2, 3], { 0: 'hit', 1: 'hit', 2: 'hit' }], ['c2', [1, 2, 3], { 0: 'hit', 1: 'hit', 2: 'hit' }]), tab('"aabb" and "abbb", sorted', '', ['c1', [2, 2], { 0: 'bad', 1: 'bad' }], ['c2', [1, 3], { 0: 'bad', 1: 'bad' }])] },
    { ask: { q: 'We must also check that both words use the same letters. What do the lists still tell us about this after sorting?', right: 'How many letters are used, not which ones', wrong: ['Which letters are used, by the places of the zeros', 'Nothing, not even how many letters are used'], show: [tab('"aab" and "ccd", the first 4 of 26 places', 'abcd', ['c1', [2, 1, 0, 0]], ['c2', [0, 0, 2, 1]])] },
      note: 'Before sorting we see it: c1 has a 2 where c2 has a 0. After sorting, both lists end in 1, 2 and the rest is 0. A place no longer means a letter. So the letters are compared first: a count must be 0 in both words or in neither.', panels: [tab('before: the zeros stand at different letters', 'abcd', ['c1', [2, 1, 0, 0], { 0: 'bad', 1: 'bad', 2: 'bad', 3: 'bad' }], ['c2', [0, 0, 2, 1], { 0: 'bad', 1: 'bad', 2: 'bad', 3: 'bad' }]), tab('after, the last 4 of 26 places: no difference is left', '', ['c1', [0, 0, 1, 2]], ['c2', [0, 0, 1, 2]])] },
  ],
  parts: [
    { name: 'Lengths', lines: [2, 2], what: 'Return false if the lengths differ.', why: 'No move adds or removes a letter. The counts would show it too, but this is faster.' },
    { name: 'Count', lines: [3, 5], what: 'Count the letters of each word in a list with 26 places.', why: 'The order inside a word is free, so the counts are all we need.' },
    { name: 'Same letters', lines: [6, 7], what: 'Return false if one count is 0 and the other is not.', why: 'This needs place i to mean letter i, so it stands before the sort.' },
    { name: 'Forget the owners', lines: [8, 9], what: 'Sort both lists of counts.', why: 'Exchanges can give the counts to the letters in any order.' },
    { name: 'Same counts', lines: [10, 12], what: 'Compare the sorted lists place by place. Return true if nothing differs.', why: 'The moves never make a new count, so both lists must hold the same numbers.' },
  ],
  build: {
    blocks: [[3, 5], [6, 7], [8, 9], [10, 11]],
    tips: [[1, 0, 'The counts are read before they exist.'], [2, 0, 'The lists are sorted before they exist.'], [3, 0, 'The counts are compared before they exist.'], [2, 1, 'The lists are sorted too early. Now place i is no longer letter i, so "aab" and "ccd" look the same.'], [3, 2, 'The counts are compared before sorting. That is letter by letter, so "aab" and "abb" fail.']],
  },
  say: [
    'The first move makes the order free, so a word is only its letter counts.',
    'The second move lets two letters trade their counts. With enough trades, the counts can go to the letters in any order.',
    'Two things never change: which letters are used, and which numbers are in the list of counts.',
    'So I compare the used letters first, then sort both lists of 26 counts and compare them.',
    'Counting is O(n). The lists always have 26 places, so sorting is constant work and the space is O(1).',
  ],
});
})();
