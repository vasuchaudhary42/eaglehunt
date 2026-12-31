// Full lessons for js/problems/trie-1.js: a trie, and what one walk through it settles. See section 3d of the dsa-course skill.
(() => {
// A trie lying on its side: the root is left, each arrow adds one letter. The text in a circle is the whole start it stands for.
// cls: { start: class }, '' is the root. lab: { start: text under the circle }. Branches stand in the order of `words`.
const trie = (label, words, cls = {}, lab = {}) => {
  const kids = { '': [] }; words.forEach(w => [...w].forEach((_, i) => { const p = w.slice(0, i + 1); if (!kids[p]) { kids[p] = []; kids[w.slice(0, i)].push(p); } }));
  const ids = Object.keys(kids), deep = Math.max(...ids.map(p => p.length)), y = {}; let row = 0;
  const lay = p => { kids[p].forEach(lay); y[p] = kids[p].length ? (y[kids[p][0]] + y[kids[p][kids[p].length - 1]]) / 2 : row++; }; lay('');
  const h = Math.max(1, row - 1);
  return GR(label, ids.map(p => ({ id: p, v: p || 'root', x: p.length / deep, y: row > 1 ? 0.04 + 0.86 * y[p] / h : 0.4, c: cls[p] || '', lab: lab[p] || '' })),
    ids.filter(p => p).map(p => ({ a: p.slice(0, -1), b: p, c: '', dir: true, w: p[p.length - 1] })));
};
// The same class for several starts: paint('on', '', 'c') -> { '': 'on', c: 'on' }.
const paint = (c, ...ps) => Object.fromEntries(ps.map(p => [p, c]));
const ends = (...ps) => paint('end', ...ps);
const vars = (label, o, c = {}) => G(label, [Object.keys(o).map(k => ({ v: o[k], c: c[k] || '' }))], { ch: Object.keys(o) });

// ---------- 208 ----------
DSA.lesson(208, {
  call: (C, d) => { const t = new C(); d.words.forEach(w => t.insert(w)); return d.q.map(q => `search("${q}") = ${t.search(q)}, startsWith = ${t.startsWith(q)}`); },
  pic: d => [L('first these calls', d.words.map(w => `insert("${w}")`)), L('then both questions for', d.q.map(q => `"${q}"`))],
  hand: {
    preset: 2,
    ask: 'Only "apple" is inserted. Then we ask search and startsWith for three texts. Which answers are right?',
    why: '"apple" starts with "app", but "app" itself was never inserted. "apples" is longer than the only word, so nothing starts with it. "apple" was inserted, and it is also a start of itself.',
    wrong: [
      [['search("app") = true, startsWith = true', 'search("apples") = false, startsWith = false', 'search("apple") = true, startsWith = true'], 'Here search is happy with the start of a word. But search asks for exactly this word, and nobody inserted "app".'],
      [['search("app") = false, startsWith = true', 'search("apples") = false, startsWith = true', 'search("apple") = true, startsWith = true'], 'Here startsWith is turned round. "apples" starts with "apple", but we need an inserted word that starts with "apples".'],
    ],
  },
  ideas: [
    {
      name: 'A set of words', cx: ['O(n) for startsWith', 'O(all letters)'],
      say: 'Put every word into a Set. Then search is one lookup. For startsWith, go through the words and test each one.',
      code: ['class Trie {', '  constructor() {', '    this.words = new Set();', '  }', '  insert(w) {', '    this.words.add(w);', '  }', '  search(w) {', '    return this.words.has(w);', '  }', '  startsWith(p) {', '    for (const w of this.words) if (w.startsWith(p)) return true;', '    return false;', '  }', '}'],
      slow: { steps: n => n * n / 4, why: 'Take 15,000 words and then 15,000 startsWith calls that find nothing. Each call tests every word. The trie takes one step per letter, here with 10 letters in each text.' },
      learn: 'The set can find a whole word at once. It should be able to find the start of a word at once too.',
    },
    {
      name: 'Store every start', cx: ['O(L²) for insert', 'O(L²) per word'],
      say: 'Use a second set. For "cat", put "c", "ca" and "cat" into it. Then startsWith is one lookup as well.',
      code: ['class Trie {', '  constructor() {', '    this.words = new Set();', '    this.starts = new Set();', '  }', '  insert(w) {', '    this.words.add(w);', '    for (let i = 1; i <= w.length; i++) this.starts.add(w.slice(0, i));', '  }', '  search(w) {', '    return this.words.has(w);', '  }', '  startsWith(p) {', '    return this.starts.has(p);', '  }', '}'],
      extra: 'Both questions are fast now. But a word of 2,000 letters has 2,000 starts, and together they have about 2 million letters.',
      learn: 'Each start is the start before it plus one letter. So store only that one letter, and a link.',
    },
  ],
  best: { name: 'A tree of starts', cx: ['O(L) per call', 'O(all letters)'], steps: n => 10 * n },
  sizes: { of: 'calls', n: [10, 1000, 30000] },
  see: () => [
    { note: 'This is our own example, after insert("card"). Each circle, called a node, stands for one start: "c", "ca", "car", "card". The arrow into it is the letter that was added. The root is the empty start. The code stores only the arrows: a node is an object, and each letter in it leads to the next node.', panels: [trie('the trie after insert("card")', ['card'])] },
    { ask: { q: 'Now we call insert("cat"). How many new nodes does the trie need?', right: '1', wrong: ['3, one for each letter', '2, one for "t" and one for the end'] },
      note: 'The starts "c" and "ca" are already there, because "card" has them too. The variable n walks along them from the root. Only "cat" is missing, so only this node is made. Words with the same start share its nodes.', panels: [trie('insert("cat") walks c, a, t', ['card', 'cat'], { ...paint('on', '', 'c', 'ca'), cat: 'hit' })] },
    { ask: { q: 'Only "card" and "cat" were inserted, so search("car") must be false. But the walk c, a, r reaches a node. What tells a whole word from a start, in every trie?', right: 'Only a mark that insert sets', wrong: ['The arrows: a whole word has none after it', 'The walk: it breaks off when the text is only a start'] },
      note: 'The node "car" exists only because it is on the way to "card". The path alone cannot tell us which starts are whole words. So insert puts a mark on its last node: n.end = true. The node "car" has no such mark, so search gives false.', panels: [trie('"end" = a whole word ends here', ['card', 'cat'], { ...paint('on', '', 'c', 'ca'), car: 'bad' }, ends('card', 'cat'))] },
    { ask: { q: 'Now somebody really calls insert("car"). What changes in the trie?', right: 'One mark is added', wrong: ['One node is added after "car"', 'Nothing, "car" was already there'] },
      note: 'The walk finds all three nodes, so it makes no new one. It only sets the mark on "car". A mark can stand in the middle of a path: "car" is a whole word, and "card" goes on from it. So "no arrow after it" would be a wrong test for a word.', panels: [trie('after insert("car")', ['card', 'cat'], { ...paint('on', '', 'c', 'ca'), car: 'hit' }, ends('card', 'cat', 'car'))] },
    { ask: { q: 'startsWith("ca") reaches the node "ca". It has no mark. What do we know?', right: 'Some word starts with "ca"', wrong: ['No word starts with "ca"', 'Nothing yet, we must look at the nodes after it'] },
      note: 'Only insert makes nodes, and it makes them on the way to a word. So a node that exists is proof enough, and the answer is true. The mark matters for search only.', panels: [trie('startsWith("ca") stops at "ca"', ['card', 'cat'], paint('on', '', 'c', 'ca'), ends('card', 'cat', 'car'))] },
    { note: 'startsWith("cow") finds "c", but this node has no letter o. Each start has only one place in the trie, so no other place is left to look. The walk gives back null, and both questions answer false. Even with a million words, a walk takes at most one step per letter.', panels: [trie('the walk for "cow" stops at "c"', ['card', 'cat'], { '': 'on', c: 'bad' }, ends('card', 'cat', 'car'))] },
  ],
  parts: [
    { name: 'The root', lines: [2, 2], what: 'Start with one empty object.', why: 'It stands for the empty start. Every walk begins here.' },
    { name: 'insert', lines: [3, 7], what: 'Go down one node per letter and make a node that is missing. Then mark the last node.', why: 'Nodes that exist are used again, so words share their starts. The mark says that a whole word ends here.' },
    { name: 'search', lines: [8, 8], what: 'Walk to the node. It must exist and carry the mark.', why: 'Without the mark, the start of a longer word would count as a word. The !! turns the result into true or false.' },
    { name: 'startsWith', lines: [9, 9], what: 'Walk to the node. It only has to exist.', why: 'A node is made only on the way to an inserted word.' },
    { name: 'walk', lines: [10, 10], what: 'Follow the letters from the root. Give back the last node, or null when a letter is missing.', why: 'Both questions need the same walk. It never makes nodes, because a question must not change the trie.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How does insert go down one node per letter?', wrong: ['for (const c of w) n = n[c] = {};', 'for (const c of w) n[c] = n[c] || {};'], why: ['This makes a new empty node even when one is there. All words behind the old node are lost.', 'The node is made, but n never moves. All letters hang on the root, so their order is lost.'] },
      { line: 8, q: 'When is a text an inserted word?', wrong: ['search(w) { return !!this.walk(w); }', 'search(w) { return !!this.walk(w).end; }'], why: ['Now every start of a word counts as a word. The end mark is never read.', 'When a letter is missing, walk gives null. Reading the end mark of null is an error.'] },
      { line: 10, q: 'What does the walk do when a letter is missing?', wrong: ['walk(s) { let n = this.root; for (const c of s) if (n[c]) n = n[c]; return n; }', 'walk(s) { let n = this.root; for (const c of s) n = n[c]; return n; }'], why: ['It skips the missing letter and stays where it is. So it always reaches some node, and startsWith is always true.', 'After a missing letter n is undefined. If one more letter follows, reading it from undefined is an error.'] },
    ],
  },
  say: [
    'A set finds whole words, but for a prefix I would have to test every word.',
    'In a trie, each node stands for one start of a word, and each step adds one letter. Words with the same start share the nodes.',
    'Insert makes the missing nodes and puts an end mark on the last one. Without it I could not tell "car" from the start of "card".',
    'Search needs the node and the mark. For startsWith the node is enough.',
    'Each call is O(L) for L letters, however many words are stored. The space is O(all inserted letters).',
  ],
});

// ---------- 648 ----------
const R648 = ['care', 'cow'], E648 = ends('ca', 'care', 'cow');
const word648 = (w, i, cls = 'sel') => A('word', [...w], { cls: k => (k < i ? cls : k === i ? 'on' : ''), ptrs: i < w.length ? [{ n: 'i', i, c: 'p1' }] : [] });

DSA.lesson(648, {
  hand: {
    preset: 1,
    ask: 'Replace each word by the shortest root that it starts with. What is the new sentence?',
    why: '"about" starts with "a" and with "ab", and "a" is shorter. "a" is a root itself. "boat" starts with "bo". No root fits "be".',
    wrong: [
      ['ab a bo be', 'Here "about" got the longest root that fits. The rule asks for the shortest one.'],
      ['a a bo bo', 'Here "be" became "bo" because both begin with b. But the whole root must stand at the start of the word.'],
    ],
  },
  ideas: [
    {
      name: 'Test every root', cx: ['O(roots × letters)', 'O(1)'],
      say: 'Take each word of the sentence. Go through all roots, and keep the shortest one that the word starts with.',
      code: ['function replaceWords(dictionary, sentence) {', "  return sentence.split(' ').map(word => {", '    let best = word;', '    for (const root of dictionary)', '      if (word.startsWith(root) && root.length < best.length) best = root;', '    return best;', "  }).join(' ');", '}'],
      slow: { steps: n => 100 * n * n, why: '1,000 words and 1,000 roots make 1 million tests. The steps are letters read, when words and roots have 100 letters each. In the worst case, one test reads all 100.' },
      learn: 'Do not ask every root. Take the starts of the word itself, and ask which of them is a root.',
    },
    {
      name: 'A set of roots', cx: ['O(words × R²)', 'O(letters of roots)'],
      say: 'Put the roots into a Set. For each word, look up its first letter, then its first two letters, and so on. The first start that we find is the shortest root.',
      code: ['function replaceWords(dictionary, sentence) {', '  const roots = new Set(dictionary);', '  const longest = Math.max(...dictionary.map(r => r.length));', "  return sentence.split(' ').map(word => {", '    for (let i = 1; i <= word.length && i <= longest; i++)', '      if (roots.has(word.slice(0, i))) return word.slice(0, i);', '    return word;', "  }).join(' ');", '}'],
      slow: { steps: n => 5050 * n, why: 'R is the longest root, here 100 letters. The number of roots does not matter any more. But every lookup reads its start from the first letter again: 1 + 2 + ... + 100 = 5,050 letters for one word.' },
      learn: 'Each start is the one before it plus one letter. Read each letter once, and remember the place we have reached.',
    },
  ],
  best: { name: 'A trie of roots', cx: ['O(all letters)', 'O(letters of roots)'], steps: n => 200 * n },
  sizes: { of: 'roots, and as many words', n: [10, 100, 1000] },
  see: () => [
    { note: 'Our own example: the roots "care", "ca" and "cow" in one trie, built as in problem 208. Each circle is a start of some root. The word "end" under it says that a whole root ends there. The root of the trie is only the place where each walk begins.', panels: [trie('trie of the roots care, ca, cow', R648, {}, E648)] },
    { ask: { q: 'The word is "cares". We walk through the trie with its letters and stop at the first mark. Why can we not miss a shorter root?', right: 'Each step reads one letter more', wrong: ['The roots were inserted by length', 'Each node has only one mark'] },
      note: 'The walk meets the starts of the word from short to long. So "ca" must come before "care", in every trie. At i = 1 we see the first mark, so "ca" is the shortest root and we stop. The index is 1, but two letters are read: the answer is the first i + 1 letters.', panels: [word648('cares', 1), trie('the first mark on the way', R648, { ...paint('on', '', 'c'), ca: 'hit' }, E648)] },
    { ask: { q: 'The next word is "coat". We have read "co", and now comes the letter a. This node has no arrow a. What follows?', right: 'No root fits "coat"', wrong: ['The root is "co", the part we have read', 'We go back to "c" and take its arrow a'] },
      note: 'A root that fits and is longer than "co" must begin with "coa". There is no such node, so there is no such root. A shorter one would have shown its mark on the way. So we stop and keep the whole word.', panels: [word648('coat', 2), trie('no arrow a after "co"', R648, { ...paint('on', '', 'c'), co: 'bad' }, E648)] },
    { ask: { q: 'The last word is just "c". Its only letter is read. We met no mark and no missing letter. What goes into the new sentence?', right: '"c"', wrong: ['"ca", the nearest root', '"care", the first root of the dictionary'] },
      note: 'All roots after this node are longer than the word itself, so the word cannot start with them. The loop runs out of letters, and the word stays as it is.', panels: [word648('c', 1), trie('the word ends inside the trie', R648, paint('on', '', 'c'), E648)] },
  ],
  parts: [
    { name: 'Build the trie', lines: [2, 7], what: 'Put each root into the trie and mark its last node.', why: 'Roots with the same start share their nodes, so one walk can test all of them.' },
    { name: 'Step down', lines: [8, 11], what: 'Begin at the top of the trie. For each letter of the word, go to the next node.', why: 'After this step, node stands for the first i + 1 letters of the word.' },
    { name: 'Two reasons to stop', lines: [12, 13], what: 'Without a node, return the whole word. With a mark, return the letters read so far.', why: 'The missing node is tested first, because we cannot read a mark from nothing. The first mark belongs to the shortest root.' },
    { name: 'No letters left', lines: [14, 16], what: 'Return the word itself.', why: 'The walk met no mark, so every root on this path is longer than the word.' },
    { name: 'The sentence', lines: [17, 17], what: 'Do this for each word and put one space between the results.', why: 'map keeps the order of the words.' },
  ],
  build: {
    gaps: [
      { line: 11, q: 'Where do we go with the next letter?', wrong: ['node = root[word[i]];'], why: ['This begins at the top again for each letter, so the walk never gets deeper than one letter. Longer roots are never found.'] },
      { line: 12, q: 'The trie has no such letter here. What is the result?', wrong: ['if (!node) return word.slice(0, i);', 'if (!node) continue;'], why: ['The letters read so far are only a part of the word. No root ended there, because we met no mark.', 'There is no node to go on from. The next letter is then read from undefined, which is an error.'] },
      { line: 13, q: 'When do we replace the word, and by what?', wrong: ['if (node.end) return word.slice(0, i);', 'if (node.end && i === word.length - 1) return word.slice(0, i + 1);'], why: ['slice stops before its second number. The letter at index i belongs to the root, and here it is cut off.', 'This waits for the end of the word. But a root may end much earlier, and that is the case we look for.'] },
    ],
  },
  say: [
    'For each word I need the shortest root that it starts with. A set of roots works too, but it reads the first letters of a word again for each lookup.',
    'I put all roots into a trie and mark where each root ends. Then I walk down with the letters of the word.',
    'The walk meets the starts of the word from short to long. So the first mark is the shortest root, and I can stop.',
    'If a letter is missing, no root can fit any more, and the word stays.',
    'The time is O(all letters of the roots and the sentence). The space is O(letters of the roots).',
  ],
});

// ---------- 1268 ----------
const P1268 = ['bags', 'bat', 'be', 'by'], E1268 = ends('bag', 'bags', 'bat', 'be', 'by');
const out3 = (...w) => L('found for this letter', w);
const typed = (w, n) => A('typed so far', [...w], { cls: k => (k === n - 1 ? 'on' : k < n - 1 ? 'pre' : 'out') });

DSA.lesson(1268, {
  call: (f, d) => f(d.p, d.w),
  hand: {
    preset: 1,
    ask: 'The word "bags" is typed letter by letter. Which four lists does the shop suggest?',
    why: 'Four names start with "b", but only three may be shown, and "box" is the last in dictionary order. "baggage" stands before "bags", because g comes before s.',
    wrong: [
      [[['bags', 'baggage', 'banner'], ['bags', 'baggage', 'banner'], ['bags', 'baggage'], ['bags']], 'These names stand in the order of the input. Each list must be in dictionary order.'],
      [[['baggage', 'bags', 'banner', 'box'], ['baggage', 'bags', 'banner'], ['baggage', 'bags'], ['bags']], 'The order is right, but the first list has four names. At most three may be suggested.'],
    ],
  },
  ideas: [
    {
      name: 'Filter for each letter', cx: ['O(typed × n log n)', 'O(n)'],
      say: 'After each typed letter, take all products that start with the text so far. Sort them and keep the first three.',
      code: ['function suggestedProducts(products, word) {', '  const out = [];', '  for (let i = 1; i <= word.length; i++) {', '    const text = word.slice(0, i);', '    const fit = products.filter(p => p.startsWith(text));', '    out.push(fit.sort().slice(0, 3));', '  }', '  return out;', '}'],
      slow: { steps: n => n * n, why: 'With 1,000 products and 1,000 typed letters we test 1 million names, and the sorting is not even counted. The trie column is for names of 20 letters.' },
      learn: 'Each new letter only removes matches. So go on from the last ones, in a structure that keeps words with the same start together.',
    },
  ],
  best: { name: 'Walk and collect', cx: ['O(all letters + typed × 3L)', 'O(all letters)'], steps: n => 80 * n },
  sizes: { of: 'products, and as many typed letters', n: [10, 100, 1000] },
  see: () => [
    { note: 'Our own example: the products "by", "bat", "bags", "bag" and "be", inserted in this order. Under a circle with "end", a product ends. This time that node stores the whole name in node.word. So we can read the name when we get there.', panels: [trie('trie of five products', P1268, {}, E1268)] },
    { ask: { q: 'The letter b is typed, and node moves to "b". Where in the trie are the products that we may suggest?', right: 'After this node, and nowhere else', wrong: ['On the path from the root to this node', 'Anywhere, so we must look at the whole trie'] },
      note: 'Each name that starts with "b" was inserted through this node. So one step has found all matches, and no name had to be tested. There are five of them, and we want only three.', panels: [typed('ba', 1), trie('everything after "b" fits', P1268, { '': 'pre', b: 'on', ...paint('sel', 'ba', 'bag', 'bags', 'bat', 'be', 'by') }, E1268)] },
    { ask: { q: 'We collect names with a DFS: finish one branch, then take the next. "by" was inserted first. Which arrow of "b" do we follow first?', right: 'a', wrong: ['y, it was inserted first', 'Any, we sort the three names at the end'] },
      note: 'All names in the branch "ba" stand before all names in "be" and "by", because the second letter decides. So the DFS follows the letters in order. An object may keep its keys in the order of inserting, y first. That is why the code sorts the keys.', panels: [trie('first the branch with a', P1268, { b: 'on', ba: 'on', ...paint('out', 'be', 'by') }, E1268), out3()] },
    { ask: { q: 'The DFS stands on "bag". A name ends here, and there is also an arrow s to "bags". Which name do we save first?', right: '"bag", then "bags"', wrong: ['"bags", the DFS goes to the end first', 'Only "bag", this branch is then done'] },
      note: 'When one name is the start of another, the shorter one comes first. So a node saves its own name before it looks at its arrows. After "bag" and "bags" comes "bat". Now we have three, and the DFS stops. It never enters "be" or "by".', panels: [trie('the first three names', P1268, { ...paint('hit', 'bag', 'bags', 'bat'), ...paint('out', 'be', 'by') }, E1268), out3('bag', 'bags', 'bat')] },
    { ask: { q: 'Next, the letter a is typed. How do we find the matches for "ba"?', right: 'One step from "b", then a new DFS', wrong: ['One step from "bat", where the DFS stopped', 'Two steps from the root, then a new DFS'] },
      note: 'The DFS only looked around. The variable node still stands on "b", so one arrow is enough. "be" and "by" are now out, without a test. The walk makes one step per typed letter.', panels: [typed('ba', 2), trie('node moves from "b" to "ba"', P1268, { '': 'pre', b: 'pre', ba: 'on', ...paint('sel', 'bag', 'bags', 'bat'), ...paint('out', 'be', 'by') }, E1268)] },
    { ask: { q: 'Now x is typed, and then b. The node "ba" has no arrow x. What do we suggest for "bax" and for "baxb"?', right: 'An empty list, twice', wrong: ['An empty list, then the names with b', 'Both times the names for "ba"'] },
      note: 'No name starts with "bax", so no longer text can fit either. After the missing arrow, node is undefined, and it must stay so. If we began again at the root, the last b would bring back wrong names.', panels: [typed('baxb', 4), vars('the walk has ended', { node: 'missing', 'list for bax': '[ ]', 'list for baxb': '[ ]' }, { node: 'bad' })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Build the trie of all products. node starts at the root.', why: 'Before the first letter, nothing is typed. That is the empty start.' },
    { name: 'One typed letter', lines: [3, 7], what: 'Move node one step. Then collect up to three names after it, or add an empty list.', why: 'node && node[c] keeps a missing node missing. The task wants one list for every letter, also when it is empty.' },
    { name: 'Build the trie', lines: [9, 13], what: 'Insert each product and store its whole name on the last node.', why: 'The name takes the place of the end mark. The DFS can save it and need not put letters together.' },
    { name: 'Own name first', lines: [14, 15], what: 'If a name ends on this node, save it, as long as fewer than three are saved.', why: 'It is shorter than all names after it, so it stands before them.' },
    { name: 'Then the arrows', lines: [16, 18], what: 'Visit the next nodes in letter order while a place is free.', why: 'This gives dictionary order. The key "word" is skipped, because it holds a name and not a node.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How does node follow a typed letter?', wrong: ['node = node[c];', 'node = (node && node[c]) || root;'], why: ['After a missing letter node is undefined. The next typed letter is then read from undefined, which is an error.', 'After a missing letter this begins again at the root. It then suggests names that do not fit.'] },
      { line: 5, q: 'What do we add for this letter?', wrong: ['if (node) out.push(firstThree(node));'], why: ['When nothing fits, no list is added. The result must have one list for each typed letter.'] },
      { line: 15, q: 'A name ends on this node. What now?', wrong: ['if (node.word) { out.push(node.word); return out; }'], why: ['It leaves the node at once. Longer names after this one, like "bags" after "bag", are never seen.'] },
      { line: 16, q: 'How do we visit the next nodes?', wrong: ["for (const c of Object.keys(node)) if (c !== 'word' && out.length < 3) firstThree(node[c], out);", 'for (const c of Object.keys(node).sort()) if (out.length < 3) firstThree(node[c], out);'], why: ['The keys come in the order of inserting. The names are then not in dictionary order, and the three may be the wrong ones.', 'The key "word" holds a name, not a node. The DFS walks into the letters of that name and never comes back.'] },
    ],
  },
  say: [
    'All products that start with the typed text are after one node of the trie. Each new letter moves me one step further.',
    'From that node I run a DFS. It saves the name on a node first and then visits the letters in order, so the names come in dictionary order.',
    'It stops after three names. If a letter is missing, this list and all later ones are empty.',
    'Building the trie is O(all letters) in time and space. After that, each typed letter is one step and a DFS over at most three names.',
    'I would also mention a simpler way: sort once, and after each letter keep only the names that still fit. The trie is better when many words are searched.',
  ],
});

// ---------- 211 ----------
const W211 = ['bad', 'cat'], E211 = ends('bad', 'cat');
const find211 = (w, i) => A('searched word', [...w], { cls: k => (k < i ? 'pre' : k === i ? 'on' : ''), ptrs: i < w.length ? [{ n: 'i', i, c: 'p1' }] : [] });
const open211 = (...c) => L('open calls, the newest on top', c, 'stack');

DSA.lesson(211, {
  pic: d => [L('the calls, in this order', d.ops.map(([m, w]) => `${m}("${w}")`))],
  hand: {
    preset: 1,
    ask: 'What do these six calls return? addWord returns nothing, which is shown as null.',
    why: '"a" is only the start of the stored words. ".n" fits "an". "a.d." has four places, but the longest stored word has three letters.',
    wrong: [
      [[null, null, null, true, true, false], 'Here "a" counts as found, because stored words start with it. A search must match a whole word.'],
      [[null, null, null, false, true, true], 'Here the last dot of "a.d." stands for nothing, so "and" fits. But a dot always stands for exactly one letter.'],
    ],
  },
  ideas: [
    {
      name: 'Compare with each word', cx: ['O(n × L) per search', 'O(all letters)'],
      say: 'Keep the words in a list. For a search, compare the pattern with each word, place by place. A dot fits every letter.',
      code: ['class WordDictionary {', '  constructor() {', '    this.words = [];', '  }', '  addWord(word) {', '    this.words.push(word);', '  }', '  search(word) {', '    const fits = w => w.length === word.length &&', "      [...word].every((c, i) => c === '.' || c === w[i]);", '    return this.words.some(fits);', '  }', '}'],
      slow: { steps: n => n * n / 4, why: '5,000 words and 5,000 searches make 25 million comparisons. Most of these words already differ in the first letter. The trie column is for searches of 10 letters without dots.' },
      learn: 'One wrong letter should rule out all words with this start at once. That is what a trie does.',
    },
    {
      name: 'A trie with one walk', cx: ['O(L)', 'O(all letters)'],
      say: 'Store the words in a trie, as in problem 208. Walk down with the letters. At a dot any letter is fine, so take the first child.',
      code: ['class WordDictionary {', '  constructor() {', '    this.root = {};', '  }', '  addWord(word) {', '    let node = this.root;', '    for (const c of word) node = node[c] || (node[c] = {});', '    node.end = true;', '  }', '  search(word) {', '    let node = this.root;', '    for (const c of word) {', "      const first = Object.keys(node).find(k => k !== 'end');", "      node = node[c === '.' ? first : c];", '      if (!node) return false;', '    }', '    return node.end === true;', '  }', '}'],
      fails: { d: { init: [], ops: [['addWord', 'bad'], ['addWord', 'cat'], ['search', '.at']] }, why: 'The dot takes the first child, b. After "ba" there is no t, so the walk gives up. But the other child, c, leads to "cat".' },
      learn: 'At a dot, any child may be the right one. We must be able to come back and try the next.',
    },
  ],
  best: { name: 'Try every child at a dot', cx: ['O(L), more with dots', 'O(all letters)'], steps: n => 10 * n },
  sizes: { of: 'calls', n: [10, 1000, 10000] },
  see: () => [
    { note: 'The trie holds "bad" and "cat", and we search ".at". One call dfs(word, i, node) answers a small question. We stand at node: can the characters from index i on lead to the end of a stored word? The first call has i = 0 and the root.', panels: [find211('.at', 0), trie('the first call stands at the root', W211, { '': 'on' }, E211)] },
    { ask: { q: 'Index 0 is a dot, so any letter is fine. Which letters must we really try?', right: 'b and c', wrong: ['All 26 letters', 'Only b, the first child'] },
      note: 'A letter without an arrow begins no stored word, so it cannot help. The children b and c are enough. A loop takes them one after the other, and k is the child we try now. First k = b, with a new call for index 1.', panels: [find211('.at', 1), trie('the dot becomes b first', W211, paint('on', '', 'b'), E211), open211('i = 0, root, k = b', 'i = 1, node b')] },
    { ask: { q: 'The a fits too, and we stand on "ba". Now we need t, but this node has only d, so this call returns false. What does this false tell us?', right: 'Only that the dot is not b', wrong: ['That ".at" matches no stored word', 'That we may take d in place of t'] },
      note: 'The calls for "ba" and "b" return false. The first call is still open, and its loop has another child. So a false from one child only means: try the next one.', panels: [find211('.at', 2), trie('no t after "ba"', W211, { '': 'on', b: 'on', ba: 'bad' }, E211), open211('i = 0, root, k = b', 'i = 1, node b', 'i = 2, node ba')] },
    { ask: { q: 'With k = c the walk goes c, a, t. Now i is 3, and all characters are used. What is left to check?', right: 'If a word ends on this node', wrong: ['If this node has more children', 'If the root has more children'] },
      note: '"cat" has the end mark, so this call returns true. Each open call passes the true on at once. One matching word is enough, so no other child is tried.', panels: [find211('.at', 3), trie('the dot is c', W211, { '': 'on', c: 'on', ca: 'on', cat: 'hit', b: 'pre', ba: 'pre' }, E211), open211('i = 0, root, k = c', 'i = 1, node c', 'i = 2, node ca', 'i = 3, node cat')] },
    { ask: { q: 'Now we search "..". The two dots lead to "ba" first, and all characters are used. What happens?', right: 'false here, and then "ca" is tried', wrong: ['true, both dots found a letter', 'false, and the whole search ends'] },
      note: '"ba" has no end mark. It is only the start of "bad", and a search needs a whole word. "ca" fails in the same way. Only now, after its loop has tried every child, may the first call return false.', panels: [find211('..', 2), trie('two letters, but no word', W211, { ...paint('on', '', 'b', 'c'), ...paint('bad', 'ba', 'ca') }, E211)] },
  ],
  parts: [
    { name: 'Store words', lines: [2, 7], what: 'The insert of problem 208: make missing nodes, mark the last one.', why: 'Stored words have no dots, so nothing changes here.' },
    { name: 'Start the search', lines: [8, 8], what: 'Call dfs with index 0 and the root.', why: 'dfs needs its own i and node for each open call, so that we can come back at a dot.' },
    { name: 'All characters used', lines: [9, 10], what: 'Return true only if this node has the end mark.', why: 'Without the mark we have found only the start of a longer word.' },
    { name: 'A letter', lines: [11, 15], what: 'Go to the child with this letter, or return false when it is missing.', why: 'Here only one child can fit, so the answer of that child is the answer of this call.' },
    { name: 'A dot', lines: [16, 18], what: 'Ask each child about the rest of the word. Return true at the first success.', why: 'We do not know which letter the dot stands for. The key "end" is skipped, because it is a mark and not a letter.' },
    { name: 'No child worked', lines: [19, 20], what: 'Return false after the loop.', why: 'Only now has every possible letter for the dot been tried.' },
  ],
  build: {
    gaps: [
      { line: 10, q: 'All characters are used. What do we return?', wrong: ['if (i === word.length) return true;'], why: ['Then the start of a word counts as a word. With only "bad" stored, a search for "ba" would be true.'] },
      { line: 17, q: 'What do we do with each child at a dot?', wrong: ["if (k !== 'end') return this.dfs(word, i + 1, node[k]);", "if (k !== 'end' && this.dfs(word, i, node[k])) return true;"], why: ['It returns the answer of the first child, even when it is false. The other children are never tried.', 'The index stays on the dot, so the dot is never used up. The search goes down until no child is left, and returns false.'] },
      { line: 19, q: 'The loop has ended without a success. What do we return?', wrong: ['return node.end === true;'], why: ['The dot still needs a letter, and no child gave one. With only "a" stored, a search for "a." would be true.'] },
    ],
  },
  say: [
    'I store the words in a trie. A letter in the search allows only one child, so all other words are out at once.',
    'A dot can be any letter, so I try every child of the node. For that I use a recursive function with an index and a node.',
    'If one child returns true, I return true. If one returns false, I try the next one.',
    'When all characters are used, the node must have the end mark. Otherwise I have found only the start of a word.',
    'A search without dots is O(L). With many dots it can visit a large part of the trie, up to 26 ways per dot.',
  ],
});

// ---------- 212 ----------
// Own board: "oat" can be walked twice, "oath" goes on from it, "eat" is not there.
const W212 = ['oath', 'eat'], E212 = ends('oat', 'oath', 'eat');
const board212 = (label, rows, cls = {}) => G(label, rows.map((r, i) => [...r].map((v, j) => ({ v, c: cls[`${i}${j}`] || (v === '#' ? 'sel' : '') }))));
const found212 = (...w) => L('out', w);

DSA.lesson(212, {
  call: (f, d) => f(d.b.map(r => r.split('')), d.w),
  hand: {
    preset: 2,
    ask: 'The board has only two cells, a and b. Which words of the list can be found?',
    why: '"ba" starts at b and goes left to a. "aba" needs the letter a twice, but there is only one such cell.',
    wrong: [
      [['aba', 'ba'], 'For "aba" the path would go back to the a where it began. One word may not use a cell twice.'],
      [[], 'This reads the board only from left to right. A path may go left and up as well.'],
    ],
  },
  ideas: [
    {
      name: 'One search per word', cx: ['O(words × r × c × 3ᴸ)', 'O(L)'],
      say: 'We can already search one word: that is problem 79. So run this search for each word of the list.',
      code: ['function findWords(board, words) {', '  const rows = board.length, cols = board[0].length;', '  const dfs = (i, j, word, k) => {', '    if (k === word.length) return true;', '    if (i < 0 || j < 0 || i >= rows || j >= cols) return false;', '    if (board[i][j] !== word[k]) return false;', "    board[i][j] = '#';", '    const found = dfs(i + 1, j, word, k + 1) || dfs(i - 1, j, word, k + 1) ||', '                  dfs(i, j + 1, word, k + 1) || dfs(i, j - 1, word, k + 1);', '    board[i][j] = word[k];', '    return found;', '  };', '  const exist = word => {', '    for (let i = 0; i < rows; i++)', '      for (let j = 0; j < cols; j++)', '        if (dfs(i, j, word, 0)) return true;', '    return false;', '  };', '  return words.filter(exist);', '}'],
      slow: { steps: n => 170 * n, why: 'These are estimates, fitted to a count on a random board of 12 × 12 with words of 10 letters. Each word begins again at all 144 cells. Words with the same start walk the same paths again.' },
      learn: 'Words with the same start need the same path. Walk it once, and know at every cell which words are still possible.',
    },
  ],
  best: { name: 'One walk with a trie', cx: ['O(r × c × 3ᴸ)', 'O(letters of words)'], steps: n => 10 * n + 150 * n ** 0.4 },
  sizes: { of: 'words', n: [10, 1000, 30000] },
  see: () => [
    { note: 'Our own board, with the words "oat", "oath" and "eat" in a trie. Where a word ends, the node stores the whole word. The search has read o and a. It carries two things: its cell on the board, and the trie node for the letters of its path. Used cells hold #, as in problem 79.', panels: [board212('board, the path is o, a', ['##t', 'eth'], { '01': 'on' }), trie('the node for the same letters', W212, paint('on', '', 'o', 'oa'), E212)] },
    { ask: { q: 'In problem 79 a path tested one word. How many words of our list does this one path test now?', right: '2', wrong: ['1, a path can spell only one word', '3, all words of the list'] },
      note: 'All words after the node "oa" are still possible: "oat" and "oath". The word "eat" is not after this node, so it is out, and we never compared it. The node is the answer to our question: which words can still come?', panels: [board212('board, the path is o, a', ['##t', 'eth'], { '01': 'on' }), trie('two words are still possible', W212, { ...paint('on', '', 'o', 'oa'), ...paint('hit', 'oat', 'oath'), ...paint('out', 'e', 'ea', 'eat') }, E212)] },
    { ask: { q: 'We step down to the t. In the trie we stand on "oat", and a word ends here. We save it. What is the next step?', right: 'Go on to the neighbours of t', wrong: ['Return, because this path has its word', 'Begin again at the next start cell'] },
      note: 'After "oat" the trie has an arrow h, so a longer word may follow. The h stands next to the t. One more step finds "oath". In problem 79 the search ended with the first success. Here it goes on.', panels: [board212('one more step finds oath', ['##t', 'e##'], { 11: 'hit', 12: 'hit' }), trie('a word can end on the way', W212, { ...paint('on', '', 'o', 'oa'), ...paint('hit', 'oat', 'oath') }, E212), found212('oat', 'oath')] },
    { ask: { q: 'The search goes back to a and tries the other t, on the right. It spells "oat" once more. How do we avoid a second "oat"?', right: 'Clear the word on its node when we save it', wrong: ['Remove the node "oat" when we save the word', 'Keep the # on every cell of a found word'] },
      note: 'The node "oat" is still there, but its word is null now, so nothing is saved. The same holds for "oath". The node itself must stay, because longer words go through it. And the cells must get their letters back, because other words may need them.', panels: [board212('the other t', ['###', 'eth'], { '02': 'on' }), trie('no word is left on "oat"', W212, paint('on', '', 'o', 'oa', 'oat'), ends('eat')), found212('oat', 'oath')] },
    { ask: { q: 'All paths from o are done. A later start is the e. The cells around it hold o and t. How long does this path get?', right: 'One cell, the e itself', wrong: ['Two cells, e and t', 'Three cells, as long as "eat"'] },
      note: 'After "e" the trie has only the arrow a. Both neighbours are refused at the first test. A start at t or h ends even earlier, because the root has no such arrow. This is the saving: a path grows only while some word begins like it.', panels: [board212('neither o nor t is an a', ['oat', '#th'], { 10: 'on', '00': 'bad', 11: 'bad' }), trie('only a may follow', W212, { '': 'on', e: 'on', ea: 'sel' }, ends('eat'))] },
    { note: 'Count only the starts. With one search per word, each word may begin at every cell. With the trie, each cell is a start once, for all words together. More words make the trie bigger, but they add no new starts.', panels: [G('starts on our board of 6 cells', [[{ v: '18', c: 'bad' }, { v: '180,000', c: 'bad' }], [{ v: '6', c: 'hit' }, { v: '6', c: 'hit' }]], { ch: ['3 words', '30,000 words'], rh: ['word by word', 'with the trie'] })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Put all words into one trie. out collects the words we find.', why: 'The trie is built once and then guides every path.' },
    { name: 'May we enter?', lines: [3, 5], what: 'Read the letter and take the next node for it. Without a node, return.', why: 'This one test covers three cases: outside the board, a # of our own path, and a letter that no word needs here.' },
    { name: 'Save a word', lines: [6, 6], what: 'If a word ends on the node, save it and clear it there.', why: 'Another path can spell the same word. There is no return, because a longer word may go on.' },
    { name: 'Mark, go on, restore', lines: [7, 10], what: 'Write # into the cell, try the four neighbours with the new node, and put the letter back.', why: 'As in problem 79, a cell is blocked only while the path stands on it.' },
    { name: 'Every start', lines: [11, 12], what: 'Start once in each cell, always with the root.', why: 'At a start no letter is read yet, so every word is still possible.' },
    { name: 'Build the trie', lines: [14, 18], what: 'Insert each word and store it on its last node.', why: 'With the word on the node, the search need not collect the letters of its path.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When does a path stop?', wrong: ['if (c === "#") return;'], why: ['This stops only at cells of its own path. For a letter that no word needs, next is undefined, and reading its word is an error.'] },
      { line: 6, q: 'The node holds a word. What do we do?', wrong: ['if (next.word) out.push(next.word);', 'if (next.word) { out.push(next.word); next.word = null; return; }'], why: ['When a second path spells the same word, it is saved again.', 'The path ends too early. A longer word that begins with this one, like "oath" after "oat", is missed.'] },
      { line: 8, q: 'Which node do the four neighbours get?', wrong: ['for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) dfs(a, b, node);', 'for (const [a, b] of [[i + 1, j], [i, j + 1]]) dfs(a, b, next);'], why: ['node is the place before this cell. So the path stands on the root for ever, and only words of one letter are found.', 'These are only the cells below and on the right. A path may also go up and left.'] },
    ],
  },
  say: [
    'Searching the board once for every word repeats the same paths, because many words begin alike.',
    'I put all words into one trie. Then I walk the board and the trie together. The node tells me which words are still possible.',
    'If the node has no arrow for the next letter, I stop at once. If a word ends on the node, I save it, clear it, and go on.',
    'I mark a cell while my path uses it and put the letter back afterwards.',
    'The worst case is O(rows × columns × 3ᴸ), where L is the longest word. The trie needs O(all letters) space.',
  ],
});

// ---------- 421 ----------
const B421 = ['001', '101', '110'], N421 = { '001': '= 1', 101: '= 5', 110: '= 6' };
const xor3 = (x, y, r, at) => G('bit by bit', [[...x].map((v, k) => ({ v, c: k === at ? 'on' : '' })), [...y].map((v, k) => ({ v, c: k === at ? 'on' : '' })), [...r].map(v => ({ v, c: v === '1' ? 'hit' : '' }))], { rh: ['x', 'partner', 'cur'], ch: ['b = 2', 'b = 1', 'b = 0'] });
const worth = (rows, rh) => G('three bits', rows.map(r => r.map((v, k) => ({ v, c: k < 3 && v === '1' ? 'sel' : k === 3 ? 'hit' : '' }))), { rh, ch: ['worth 4', 'worth 2', 'worth 1', 'value'].slice(0, rows[0].length) });

DSA.lesson(421, {
  hand: {
    ask: 'XOR gives a 1 where two bits differ. What is the largest XOR of two of these numbers?',
    why: 'In binary, 10 is 1010 and 5 is 0101. They differ in all four bits. The result is 1111, which is 15.',
    wrong: [
      [2, 'This is 10 XOR 8, the two largest numbers. In binary they are 1010 and 1000, so only one bit differs.'],
      [9, 'This is 10 XOR 3, the largest and the smallest number. 1010 and 0011 differ in only two bits.'],
    ],
  },
  ideas: [
    {
      name: 'Try all pairs', cx: ['O(n²)', 'O(1)'],
      say: 'Take each number together with every number after it. Keep the largest XOR.',
      code: ['function findMaximumXOR(nums) {', '  let best = 0;', '  for (let i = 0; i < nums.length; i++)', '    for (let j = i + 1; j < nums.length; j++)', '      best = Math.max(best, nums[i] ^ nums[j]);', '  return best;', '}'],
      slow: { steps: n => n * n / 2, why: '200,000 numbers make 20 billion pairs. The trie takes two steps for each of 31 bits: one to insert the number, one to find its partner.' },
      learn: 'For each number x we need only one partner, the best one. Look for a way to go straight to it.',
    },
    {
      name: 'Always use the largest', cx: ['O(n)', 'O(1)'],
      say: 'A large result needs a large number. So take the largest number of the array and try it with all others.',
      code: ['function findMaximumXOR(nums) {', '  const big = nums.reduce((a, b) => Math.max(a, b));', '  let best = 0;', '  for (const y of nums) best = Math.max(best, big ^ y);', '  return best;', '}'],
      fails: { d: { nums: [6, 4, 3] }, why: 'In binary the numbers are 110, 100 and 011. The largest gives 6 XOR 3 = 101, which is 5. But 4 XOR 3 = 111, which is 7. The 6 has the same middle bit as the 3.' },
      learn: 'The size of the numbers does not decide. It matters in which bits they differ.',
    },
  ],
  best: { name: 'A trie of bits', cx: ['O(n × 31)', 'O(n × 31)'], steps: n => 62 * n },
  sizes: { of: 'numbers', n: [10, 1000, 200000] },
  see: () => [
    { ask: { q: 'Two XOR results with three bits. Result A has a 1 only in the highest place. Result B has a 1 in both other places. Which is larger?', right: 'A', wrong: ['B, it has more ones', 'Both are equal'], show: [worth([['1', '0', '0'], ['0', '1', '1']], ['A', 'B'])] },
      note: 'A is 4, and B is only 2 + 1 = 3. It is the same with more bits: one place is worth more than all lower places together. So if a partner can give a 1 in the highest place, no partner with a 0 there can win. Decide this place first, and never take it back.', panels: [worth([['1', '0', '0', '4'], ['0', '1', '1', '3']], ['A', 'B'])] },
    { note: 'So we want to choose numbers by their first bits. A trie does this. Here are 5, 6 and 1, each written with three bits. A circle stands for the first bits of a number. After the circle "1" are all numbers that begin with 1. In the code, b is the place of the bit: 2, 1, 0.', panels: [trie('trie of 5, 6 and 1', B421, {}, N421)] },
    { ask: { q: 'x is 5, which is 101. We look for its best partner and start at the root. How do we choose the arrow?', right: 'The opposite of the first bit of x', wrong: ['The same as the first bit of x', 'The side where more numbers are'] },
      note: 'x begins with 1, so we take the arrow 0. With a partner that begins with 0, the XOR has a 1 in the highest place. So cur is already 4. The numbers after "1" could give at most 3 with this x. They are out, and we need not look at them.', panels: [xor3('101', '0··', '1··', 0), trie('the opposite bit exists', B421, { ...paint('on', '', '0'), ...paint('out', '1', '10', '101', '11', '110') }, N421)] },
    { ask: { q: 'The next bit of x is 0, so we would like a 1. But "0" has only an arrow 0. What do we do?', right: 'Take the 0', wrong: ['Go back to the root and take the 1', 'Stop, because 5 has no partner'] },
      note: 'This bit of cur stays 0. Going back would lose the 4, and the lower places can never make up for it. In the last place x has 1, and again only the same bit is there. We arrive at 1: 5 XOR 1 is 100, so cur = 4.', panels: [xor3('101', '001', '100', 1), trie('only the same bit exists', B421, { ...paint('on', '', '0', '00', '001'), ...paint('out', '1', '10', '101', '11', '110') }, N421)] },
    { ask: { q: 'Now x is 6, which is 110. We walk again and take the opposite bit where we can. What is cur at the end?', right: '7', wrong: ['1, the number we arrive at', '5, the best partner in size'] },
      note: 'The opposite bit exists each time: 0, then 0, then 1. So cur gets a 1 in all three places: 4 + 2 + 1 = 7. The walk leads to the partner 1, but we do not need its value. cur was built on the way.', panels: [xor3('110', '001', '111', -1), trie('three times the opposite bit', B421, { ...paint('on', '', '0', '00', '001'), ...paint('out', '1', '10', '101', '11', '110') }, N421)] },
    { ask: { q: 'The code does not insert all numbers first. It inserts one and looks for its partner at once. When x is 6, the 1 is not in the trie yet. Who finds this pair?', right: 'The 1, when its turn comes', wrong: ['Nobody, so the order of nums matters', 'The 6, in a second round'] },
      note: 'When x is 1, the trie holds 5 and 6. The walk goes 1, 1, 0 and finds the 6: again 7. In every pair, the later number meets the earlier one. And x is inserted before its own walk, so there is always a path, even for the first number.', panels: [xor3('001', '110', '111', -1), trie('x = 1 finds the 6', B421, { ...paint('on', '', '1', '11', '110'), ...paint('pre', '0', '00', '001') }, N421)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'Count the bits of the largest number. Start with an empty trie and best = 0.', why: 'Every number gets the same count of bits, with zeros in front. So the same depth always means the same place.' },
    { name: 'Insert x', lines: [5, 10], what: 'Read the bits of x from the highest to the lowest, and go down one node for each.', why: 'The highest bit stands at the top, because it must be decided first.' },
    { name: 'Back to the root', lines: [11, 12], what: 'Start a new walk for the same x, with cur = 0.', why: 'cur collects the bits in which x and its partner differ.' },
    { name: 'Find the partner', lines: [13, 19], what: 'Take the opposite bit if it exists, and set this bit in cur. If not, take the same bit.', why: 'A 1 here is worth more than everything lower. And one of the two children always exists.' },
    { name: 'Keep the best', lines: [20, 22], what: 'Compare cur with the best result so far. Return it at the end.', why: 'Each walk finds the best partner of one x only.' },
  ],
  build: {
    gaps: [
      { line: 15, q: 'When can this bit of the XOR become 1?', wrong: ['if (node[bit]) {', 'if (bit === 0 && node[1]) {'], why: ['This asks for the same bit. Two equal bits give 0, and the opposite child may not even exist.', 'A 1 in x and a 0 in the partner differ too. This case is lost here.'] },
      { line: 16, q: 'The bits differ. How do we note this in cur?', wrong: ['cur += 1;', 'cur |= bit << b;'], why: ['This only counts the places that differ. A higher place is worth more than 1.', 'This writes the bit of x. When x has a 0 and the partner a 1, the bits differ, but nothing is written.'] },
      { line: 18, q: 'There is no opposite bit. What now?', wrong: ['} else break;'], why: ['The walk ends at the first equal bit. All lower places that could still give a 1 are lost.'] },
    ],
  },
  say: [
    'XOR has a 1 where two bits differ. So for each number I look for a partner that differs in the highest places.',
    'A higher bit is worth more than all lower bits together. So I decide from the highest bit down and never go back.',
    'I store the numbers in a trie of bits. At each bit I take the opposite child if it exists, and otherwise the same one.',
    'Each number is inserted and then walks once. That is O(n × 31) time and space, in place of O(n²) time for all pairs.',
  ],
});
})();
