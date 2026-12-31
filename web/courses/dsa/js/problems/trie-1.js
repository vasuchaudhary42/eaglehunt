// Tries, part 1: the basic trie, a trie walked with DFS, words under a prefix, and a trie of bits.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/trie-1.js
(() => {
// A trie is drawn from a list of nodes. nodes[i] = { ch, kids: { key: index }, end }. Node 0 is the root.
// Children are drawn left to right in the order they were added (keys "0" and "1" always come out as 0, 1).
// cls(i) gives the colour of node i. A node where a word ends gets the small label "end".
const drawTrie = (label, nodes, cls) => {
  const kids = nodes.map(x => Object.keys(x.kids).map(c => x.kids[c])), pos = []; let k = 0;
  const lay = (i, dep) => { const ks = kids[i]; if (!ks.length) { pos[i] = { x: k++, y: dep }; return; } ks.forEach(c => lay(c, dep + 1)); pos[i] = { x: (pos[ks[0]].x + pos[ks[ks.length - 1]].x) / 2, y: dep }; };
  lay(0, 0);
  return { t: 'tree', label, nodes: nodes.map((x, i) => ({ id: i, v: x.ch, x: pos[i].x, y: pos[i].y, c: (cls && cls(i)) || '', lab: x.end ? 'end' : '' })), edges: kids.flatMap((ks, i) => ks.map(c => [i, c])) };
};
const newTrie = () => [{ ch: '·', kids: {}, end: false }];
// Adds a word to the node list. Returns the path of node indexes and how many nodes were created.
const addTo = (nodes, keys) => { let cur = 0, made = 0; const path = [0]; for (const c of keys) { if (nodes[cur].kids[c] === undefined) { nodes.push({ ch: String(c), kids: {}, end: false }); nodes[cur].kids[c] = nodes.length - 1; made++; } cur = nodes[cur].kids[c]; path.push(cur); } return { path, made, last: cur }; };
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const spot = prefix => (prefix === '' ? 'the root' : `the node for "${prefix}"`);

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 208, anim: 'trie',
  full: {
    text: [
      'A trie, also called a prefix tree, is a tree that stores words letter by letter. Words with the same first letters share the start of their path.',
      'Write a class Trie that stores words and answers two kinds of questions: was exactly this word inserted, and does any inserted word start with these letters?',
      'A prefix of a word is its first letters, as many as you like. The whole word is also a prefix of itself.',
      'The calls come in any order, so a question can come before the first insert. A question sees only the words that were inserted before it. Inserting the same word again changes nothing. Words are never removed.',
    ],
    methods: [['Trie()', 'makes an empty trie'], ['insert(word)', 'stores word; returns nothing'], ['search(word)', 'returns true if exactly this word was inserted before, else false'], ['startsWith(prefix)', 'returns true if at least one inserted word starts with prefix, else false']],
    limits: ['1 ≤ word.length, prefix.length ≤ 2000', 'word and prefix hold only small English letters.', 'At most 3 × 10⁴ calls are made in total.'],
    fits: d => d.words.concat(d.q).every(w => /^[a-z]{1,2000}$/.test(w)) && d.words.length + 2 * d.q.length <= 30000,
    notes: [
      '"app" was inserted, so both answers are true. "ap" was never inserted as a word, but "app" starts with it. No word starts with "bad", because "bat" differs in the third letter.',
      '"te" and "in" are only the start of inserted words, so search says false and startsWith says true. "ten" is an inserted word and also a prefix of itself.',
      '"app" is only the start of "apple". "apples" is longer than the only word, so nothing starts with it. "apple" itself was inserted.',
    ],
  },
  ask: 'Build a trie, a tree that stores words letter by letter. It must insert a word, tell whether a whole word was inserted, and tell whether any inserted word starts with a given prefix.',
  signals: ['Many words are stored, and the questions are about prefixes.', 'A hash set can answer "is this word stored" but not "does any word start with this".'],
  hints: ['The words "app" and "apple" start with the same three letters. How could they share storage?', 'Make a tree where each step down is one letter. A path from the root spells a prefix. You also need a mark for where a whole word ends.', 'Each node is an object from letter to child node. To insert, walk and create missing children, then set an end mark. To search, walk and check the end mark. For a prefix, the walk alone is enough.'],
  idea: 'Every prefix of every stored word has exactly one node, reached by reading its letters from the root. So a prefix exists if and only if the walk does not break. The end mark separates whole words from prefixes that are only on the way to a longer word.',
  steps: ['The root is an empty object.', 'insert: start at the root. For each letter, go to that child and create it first if it is missing.', 'After the last letter, set end = true on the node.', 'walk: follow the letters from the root and return null as soon as a child is missing.', 'search: the walk must succeed and the last node must have the end mark.', 'startsWith: the walk must succeed. The end mark does not matter.'],
  key: 'A tree of letters: words with the same beginning share the same path.',
  recap: ['Insert: walk letter by letter and make missing nodes. Mark the last node as a word end.', 'Search: walk letter by letter. The last node must have the mark.', 'startsWith: walk letter by letter. Reaching the last letter is enough.'],
  cx: 'O(L) time: each call takes one step per letter of a word of length L, however many words are stored. O(total letters inserted) space: each letter makes at most one new node.',
  traps: ['No end mark: after inserting only "apple", search for "app" wrongly returns true.', 'Returning n && n.end from search, without the !! in front. For a missing word the result is then null or undefined, not false.', 'Creating missing children in walk too. A question then changes the trie, and startsWith returns true for every prefix.'],
  follow: 'They may ask how to delete a word: clear the end mark, then remove nodes that have no children and no mark, from the bottom up. They may also ask for an array of 26 children in place of an object. It works the same way, but every node then holds 26 places, and most stay empty.',
});
DSA.problem({
  num: 212,
  same: DSA.same.unordered, anim: 'wsearch2',
  full: {
    text: [
      'You get a grid of letters called board, and a list words. Find out which words of the list can be found in the grid.',
      'A word is found when a path through the grid spells it, one letter per cell, in the right order:',
      ['The path may start at any cell.', 'Each move goes one cell up, down, left or right. Diagonal moves are not allowed.', 'One word may not use the same cell twice. Another word may use that cell again.'],
      'Return the words that can be found, in any order. Each word is returned once, even when several paths spell it. If no word can be found, return an empty list.',
    ],
    input: [['board', 'string[][]', 'the grid, one inner array per row; each cell holds one letter'], ['words', 'string[]', 'the words to look for, all different']],
    output: ['string[]', 'the words of the list that can be found, in any order'],
    limits: ['1 ≤ number of rows, number of columns ≤ 12', '1 ≤ words.length ≤ 3 × 10⁴', '1 ≤ words[i].length ≤ 10', 'All words are different.', 'board and words hold only small English letters.'],
    fits: d => d.b.length >= 1 && d.b.length <= 12 && d.b[0].length >= 1 && d.b[0].length <= 12 && d.b.every(r => r.length === d.b[0].length && /^[a-z]+$/.test(r)) && d.w.length >= 1 && d.w.length <= 30000 && d.w.every(w => /^[a-z]{1,10}$/.test(w)) && new Set(d.w).size === d.w.length,
    notes: [
      '"oath" starts in the top left corner: o, right to a, down to t, down to h. "eat" starts at the right end of the second row and goes left. There is no p for "pea", and no a stands next to the r for "rain".',
      'The letters a, b, c and d stand in a circle, so "ab", "abc" and "abcd" can be walked in this order. "cb" goes up from c to b.',
      '"ba" goes from b to a. "aba" needs two a cells, but the grid has only one, and a cell may not be used twice.',
    ],
  },
  ask: 'You get a grid of letters and a list of words. A word is made by moving up, down, left or right, and no cell is used twice in one word. Return every word of the list that can be made.',
  signals: ['Many words must be searched in the same grid.', 'The words share prefixes, so one walk over the grid can test all of them together.'],
  hints: ['Searching the grid once per word works, but it repeats the same walks. What do words with the same start have in common?', 'Put all words in a trie. Then walk the grid and the trie together. If the trie has no child for the next letter, no word can continue that way.', 'Start a DFS from every cell with the trie root. Step to the child for the letter of the cell, or stop. Report a word stored on that node once. Mark the cell, visit four neighbours, restore it.'],
  idea: 'A trie node stands for one prefix of the word list. The DFS tries every path from every cell and keeps the node for the letters on that path. It cuts a path only when that node is missing, and then no word starts this way. So no word is missed, and one walk tests all words.',
  steps: ['Build a trie of the words. Store the full word on the node where it ends.', 'dfs gets a cell and a trie node. Read the letter of the cell and take that child. If the cell is outside or the child is missing, return.', 'If the child holds a word, add it to the answer and clear it.', 'Mark the cell as used, call dfs for the four neighbours with the child node, then put the letter back.', 'Call dfs from every cell with the root.'],
  key: 'Put all words in one trie and walk the grid and the trie together.',
  recap: ['Build a trie from the words: store the word at its last node.', 'Start at every cell: go on only if the trie has a child for this letter.', 'Node holds a word: save it, and remove it from the node so it is not found twice.', 'Mark the cell, visit the four neighbours, then put the letter back: as in Word Search.'],
  cx: 'O(total letters + rows × columns × 4 × 3^(L − 1)) time: build the trie, then walk from every cell. L is the length of the longest word. A path has 4 ways from its start cell and then at most 3, because it cannot step back. O(total letters) space: the trie has at most one node per letter of the words.',
  traps: ['Not putting the letter back after the four calls. Later paths then see a blocked cell.', 'Not clearing a found word. The same word is reported again from another path.', 'Looking for a stored word only at the start of the next call, after the tests for the grid and for a used cell. A word that ends on a cell with no free neighbour is then never reported.'],
  follow: 'A common follow-up is more pruning: after a word is found, delete trie nodes that have no word and no children left. The search gets faster as words are found.',
});
DSA.problem({
  num: 1268, anim: 'suggest',
  full: {
    text: [
      'A shop has a list of product names. A person types searchWord into the search box, one letter at a time.',
      'After each letter, the shop suggests products that start with all the letters typed so far:',
      ['If more than three products fit, suggest the three that come first in dictionary order.', 'If three or fewer fit, suggest all of them.', 'If no product fits, the suggestion is an empty list.'],
      'Dictionary order compares letter by letter. When one name is the start of another, the shorter one comes first.',
      'Return one list for each letter of searchWord, in the order of typing. The products inside each list must be in dictionary order.',
    ],
    input: [['products', 'string[]', 'the product names, all different, in any order'], ['searchWord', 'string', 'the word that is typed letter by letter']],
    output: ['string[][]', 'one list of at most three names for each typed letter'],
    limits: ['1 ≤ products.length ≤ 1000', '1 ≤ products[i].length ≤ 3000', 'All product names together have at most 2 × 10⁴ letters.', 'All product names are different.', '1 ≤ searchWord.length ≤ 1000', 'All names hold only small English letters.'],
    fits: d => d.p.length >= 1 && d.p.length <= 1000 && d.p.every(w => /^[a-z]{1,3000}$/.test(w)) && d.p.join('').length <= 20000 && new Set(d.p).size === d.p.length && /^[a-z]{1,1000}$/.test(d.w),
    notes: [
      'All five names start with "m" and "mo", so the first three in dictionary order are taken. From "mou" on, only "mouse" and "mousepad" fit.',
      'Four names start with "b", and "box" is the last of them, so it is left out. Three start with "ba", two with "bag", and only "bags" fits the whole word.',
      'Both names start with "c", and "car" comes before "cat". No name starts with "co", so the last two lists are empty.',
    ],
  },
  ask: 'You get a list of product names and a search word. After each typed letter of the search word, suggest at most three products that start with the text typed so far. Choose the three smallest in dictionary order.',
  signals: ['Words must be listed by a prefix that grows one letter at a time.', 'Only the first few matches in sorted order are wanted.'],
  hints: ['After one more typed letter, the matches are a part of the earlier matches. Which structure moves one step per letter?', 'In a trie, the node for the typed text has every matching product below it. Typing a letter moves one level down.', 'Build a trie of the products. For each typed letter, step to that child. From there run a DFS that visits children in letter order and stops after three words. If the child is missing, all later lists are empty.'],
  idea: 'All products with a given prefix end at one trie node or below it. The DFS first saves the word of a node, because a shorter name comes before the longer ones that start with it. Then it takes the children in letter order. So it meets the words in dictionary order, and the first three are the three smallest matches.',
  steps: ['Insert every product into a trie.', 'Start with node = root.', 'For each letter of the search word, move node to the child for that letter. A missing child makes node empty for good.', 'If node exists, collect up to three words below it with a DFS in letter order. Otherwise add an empty list.', 'Return the list of lists.'],
  key: 'All products with the same beginning are under one trie node.',
  recap: ['Put all products in a trie: letter by letter.', 'Type one letter: go down to that child.', 'Collect the first three words below: visit the children in letter order.', 'Child is missing: this letter and all later ones get an empty list.'],
  cx: 'O(total letters + typed letters × 3L) time, where L is the longest name. Building the trie takes one step per letter of the products. Then each typed letter costs one step down and a DFS over at most three names. O(total letters) space: at most one node per letter.',
  traps: ['Visiting children in insertion order. The suggestions are then not in dictionary order.', 'Not stopping the DFS at three words. The lists get too long, and the DFS walks the whole subtree for every letter.', 'Continuing from the root after a missing child. Once the walk breaks, every later list must be empty.'],
  follow: 'Say the simpler way too: sort the products. After each letter, two pointers or a binary search find the first name that still fits. Suggest it and the next two names, as long as they fit. Sorting n names takes O(n log n) comparisons, and no trie is needed.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 211,
  full: {
    text: [
      'Write a class that stores words and can search for them. A search may hold dots. A dot stands for any one letter.',
      'A search matches a stored word when both have the same length and agree at every place. At a place with a dot, every letter agrees. A dot never stands for an empty place or for two letters.',
      'The calls come in any order. A search sees only the words added before it, and it must match a whole word, not only the start of one. Adding the same word again changes nothing.',
    ],
    methods: [['WordDictionary()', 'makes an empty store'], ['addWord(word)', 'stores word; returns nothing'], ['search(word)', 'returns true if at least one stored word matches, else false; word may hold dots']],
    limits: ['1 ≤ word.length ≤ 25', 'In addWord, word holds only small English letters.', 'In search, word holds small English letters and any number of dots.', 'At most 10⁴ calls are made.'],
    fits: d => d.ops.length <= 10000 && d.ops.every(([m, w]) => (m === 'addWord' ? /^[a-z]{1,25}$/ : /^[a-z.]{1,25}$/).test(w)),
    notes: [
      'No stored word is "pad". For ".ad", the dot can be b, d or m, so all three words match. "b.." needs three letters starting with b, and "bad" fits.',
      '"a" is only the start of the stored words, so it does not match. ".n" matches "an". "a.d." has four places, but no stored word has four letters.',
      '"c.t" matches "cat" with the dot as a. ".." needs a word with two letters, and both stored words have three.',
    ],
  },
  ask: 'Design a word store with two calls. One adds a word. The other searches for a word in which a dot can stand for any one letter, and returns true if some added word matches.',
  signals: ['Words are added and searched many times, letter by letter.', 'A wildcard can match any letter, so one search may have to follow more than one path.'],
  hints: ['Without dots this is a plain trie search. What is different at a dot?', 'At a dot you do not know which child to take, so every child is a candidate. The search branches there.', 'Search with a recursive function that takes an index and a trie node. For a letter, go to that child or fail. For a dot, try every child. At the end of the word, check the end mark.'],
  idea: 'A trie node stands for the letters matched so far. A letter allows only one next node, and a dot allows all children. The DFS tries each allowed node. So it finds a matching word if one exists, and it leaves a path at the first letter that does not fit.',
  steps: ['addWord is the usual trie insert: create missing children and set the end mark on the last node.', 'search calls dfs with index 0 and the root.', 'If the index is at the end of the word, return whether the node has the end mark.', 'If the character is a letter, return false when that child is missing. Otherwise continue in that child with the next index.', 'If the character is a dot, call dfs for every child. Return true as soon as one call returns true.', 'If no child worked, return false.'],
  key: 'A normal trie, but a dot tries every child.',
  recap: ['Add a word: walk letter by letter, make missing nodes, mark the end.', 'Search a letter: go to that child. If it is missing, return false.', 'Search a dot: try all children. One success is enough.', 'End of the word: true only if the node has the end mark.'],
  cx: 'O(L) time: addWord and a search without dots take one step for each of the L letters. Each dot may try 26 children, so a search with many dots can visit the whole trie. O(total letters added) space: at most one node per letter.',
  traps: ['Returning true when the index reaches the end without checking the end mark. Then ".a" wrongly returns true when only "bad" is stored, because "ba" is a prefix of it.', 'Stopping at the first child that fails at a dot. You must try the other children before returning false.', 'Going on without checking that the child exists. A search for "pad" then reads a letter of a missing node, and the code throws an error.'],
  follow: 'They may ask for a design without a trie. Keep one set of words for each length. A search without dots is one set lookup. A search with dots compares the pattern with every word of that length, which is slow when many words share a length.',
  fn: 'WordDictionary',
  code: [
    'class WordDictionary {',
    '  constructor() { this.root = {}; }',
    '  addWord(word) {',
    '    let node = this.root;',
    '    for (const c of word) node = node[c] || (node[c] = {});   // create missing nodes',
    '    node.end = true;',
    '  }',
    '  search(word) { return this.dfs(word, 0, this.root); }',
    '  dfs(word, i, node) {',
    '    if (i === word.length) return node.end === true;   // every character is matched',
    '    const c = word[i];',
    "    if (c !== '.') {",
    '      if (!node[c]) return false;                      // no such child: this path fails',
    '      return this.dfs(word, i + 1, node[c]);',
    '    }',
    '    for (const k in node) {                            // a dot: try every child',
    "      if (k !== 'end' && this.dfs(word, i + 1, node[k])) return true;",
    '    }',
    '    return false;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['addWord', 'bad'], ['addWord', 'dad'], ['addWord', 'mad'], ['search', 'pad'], ['search', '.ad'], ['search', 'b..']] },
    { init: [], ops: [['addWord', 'at'], ['addWord', 'and'], ['addWord', 'an'], ['search', 'a'], ['search', '.n'], ['search', 'a.d.']] },
    { init: [], ops: [['addWord', 'cab'], ['addWord', 'cat'], ['search', 'c.t'], ['search', '..']] },
  ],
  gen: () => {
    const word = (n, dots) => Array.from({ length: n }, () => (Math.random() < dots ? '.' : pick(['a', 'b', 'c']))).join('');
    const ops = [], n = 3 + Math.floor(Math.random() * 5);
    for (let k = 0; k < n; k++) ops.push(k === 0 || Math.random() < 0.45 ? ['addWord', word(1 + Math.floor(Math.random() * 3), 0)] : ['search', word(1 + Math.floor(Math.random() * 3), 0.4)]);
    return { init: [], ops };
  },
  tests: [
    [{ init: [], ops: [['search', 'a']] }, [false]],
    [{ init: [], ops: [['search', '.'], ['addWord', 'a'], ['addWord', 'ab'], ['addWord', 'a'], ['search', 'a'], ['search', 'a.'], ['search', '.'], ['search', '.b'], ['search', 'ab.'], ['search', '..']] }, [false, null, null, null, true, true, true, true, false, true]],
    [{ init: [], ops: [['addWord', 'bad'], ['addWord', 'dad'], ['addWord', 'mad'], ['search', 'pad'], ['search', 'bad'], ['search', '.ad'], ['search', 'b..']] }, [null, null, null, false, true, true, true]],
    [{ init: [], ops: [['addWord', 'a'], ['search', '.'], ['search', '..'], ['search', 'a'], ['search', 'b']] }, [null, true, false, true, false]],
    [{ init: [], ops: [['addWord', 'bad'], ['search', 'ba'], ['search', '.a'], ['search', 'bad.'], ['search', '...']] }, [null, false, false, false, true]],
    [{ init: [], ops: [['addWord', 'ab'], ['addWord', 'cd'], ['search', '.d'], ['search', '.b'], ['search', 'a.'], ['search', 'c.'], ['search', '.c']] }, [null, null, true, true, true, true, false]],
  ],
  // Slow and independent: keep a plain list of words and compare the pattern with every word, letter by letter.
  brute: d => { const words = []; return d.ops.map(([m, w]) => { if (m === 'addWord') { words.push(w); return null; } return words.some(x => x.length === w.length && w.split('').every((c, i) => c === '.' || c === x[i])); }); },
  run(d) {
    const nodes = newTrie(), F = [], s = rec(F), out = [], log = [];
    const show = (path, bad, w, i) => [drawTrie('trie ("end" = a word ends here)', nodes, x => (path && path.includes(x) ? (bad && x === path[path.length - 1] ? 'bad' : 'on') : nodes[x].end ? 'hit' : ''))]
      .concat(w === undefined ? [] : [A('word being searched', w.split(''), { cls: x => (x < i ? 'hit' : x === i ? 'on' : ''), ptrs: i < w.length ? [{ n: 'i', i, c: 'p1' }] : [] })], [L('calls so far', log)]);
    let last = 2, asked = false;
    s(2, 'The trie starts as one empty root node. Each step down from the root will be one letter.', show(), []);
    for (const [m, w] of d.ops) {
      if (m === 'addWord') {
        const r = addTo(nodes, w.split(''));
        s(5, `addWord("${w}"): walk one node per letter from the root. ${r.made ? plural(r.made, 'new node') + (r.made === 1 ? ' was' : ' were') + ' created.' : 'Every node was already there.'}`, show(r.path), [['word', w]]);
        nodes[r.last].end = true; out.push(null); log.push(`addWord("${w}")`);
        s(6, `Mark ${spot(w)} as the end of a word. Without this mark, "${w}" would only be a prefix.`, show(r.path), [['word', w]]);
        last = 6; continue;
      }
      const dfs = (i, node, path, pre) => {
        const vars = [['word', w], ['i', i], ['node', pre === '' ? 'root' : pre]];
        if (i === w.length) {
          const ok = nodes[node].end;
          s(10, `i = ${i} is the length of "${w}", so every character is matched. ${ok ? `A word ends at ${spot(pre)}: return true.` : `No word ends at ${spot(pre)}: return false.`}`, show(path, !ok, w, i), vars,
            { ask: { q: `Every character of "${w}" is matched and the walk stands on ${spot(pre)}. What does this call return?`, right: ok ? 'true: a word ends on this node' : 'false: no word ends on this node', wrong: [ok ? 'false: no word ends on this node' : 'true: a word ends on this node'] } });
          return ok;
        }
        const c = w[i];
        if (c !== '.') {
          const nx = nodes[node].kids[c];
          if (nx === undefined) { s(13, `Index ${i} is the letter "${c}". ${spot(pre)[0].toUpperCase() + spot(pre).slice(1)} has no child "${c}", so this path fails.`, show(path, true, w, i), vars); return false; }
          s(14, `Index ${i} is the letter "${c}". The child "${c}" exists, so continue from it with index ${i + 1}.`, show(path.concat(nx), false, w, i), vars);
          return dfs(i + 1, nx, path.concat(nx), pre + c);
        }
        const ks = Object.keys(nodes[node].kids);
        for (const k of ks) {
          const nx = nodes[node].kids[k], ask = asked || ks.length < 2 ? {} : { ask: { q: `Index ${i} of "${w}" is a dot. ${spot(pre)[0].toUpperCase() + spot(pre).slice(1)} has ${ks.length} children. What does the search do?`, right: 'Try each child until one returns true', wrong: ['Take the first child only', 'Return false: a dot is not a letter'] } };
          if (ks.length > 1) asked = true;
          s(17, `Index ${i} is a dot, so any letter fits. Try the child "${k}" of ${spot(pre)} with index ${i + 1}.`, show(path.concat(nx), false, w, i), vars.concat([['k', k]]), ask);
          if (dfs(i + 1, nx, path.concat(nx), pre + k)) return true;
        }
        s(19, ks.length ? `Index ${i} is a dot, and no child of ${spot(pre)} led to a word. Return false.` : `Index ${i} is a dot, but ${spot(pre)} has no child to try. Return false.`, show(path, true, w, i), vars);
        return false;
      };
      const ok = dfs(0, 0, [0], '');
      out.push(ok); log.push(`search("${w}") = ${ok}`);
      s(8, ok ? `search("${w}") returns true: one path through the trie matched every character.` : `search("${w}") returns false: every path that was tried failed.`, show(), [['word', w], ['result', ok]]);
      last = 8;
    }
    s(last, `All calls are done. Results: ${out.length ? out.map(String).join(', ') : 'none'}.`, show(), [], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 648,
  full: {
    text: [
      'You get a list of short words called roots, and a sentence. A root fits a word when the word starts with this root. A word that is equal to a root fits too.',
      'Go through the sentence and change its words by these rules:',
      ['If one root fits the word, put the root in place of the whole word.', 'If several roots fit, use the shortest one.', 'If no root fits, keep the word as it is.'],
      'Return the new sentence. The words stay in the same order, with one space between them.',
    ],
    input: [['dictionary', 'string[]', 'the roots, in any order'], ['sentence', 'string', 'words with one space between them']],
    output: ['string', 'the sentence after all replacements'],
    limits: ['1 ≤ dictionary.length ≤ 1000', '1 ≤ dictionary[i].length ≤ 100', '1 ≤ sentence.length ≤ 10⁶', 'sentence has 1 to 1000 words, each with 1 to 1000 letters, and no space at the start or the end.', 'All words hold only small English letters.'],
    fits: d => d.dict.length >= 1 && d.dict.length <= 1000 && d.dict.every(w => /^[a-z]{1,100}$/.test(w)) && d.s.length <= 1000000 && d.s.split(' ').length <= 1000 && d.s.split(' ').every(w => /^[a-z]{1,1000}$/.test(w)),
    notes: [
      '"cattle" starts with "cat", "rattled" with "rat" and "battery" with "bat". The other words do not start with a root, so they stay.',
      '"about" starts with "a" and with "ab", and "a" is shorter. "boat" becomes "bo". "be" starts with b, but no root fits it.',
      '"car" starts with "ca". "cares" starts with "care" and with "ca", and "ca" is shorter. "c" is shorter than every root, so it stays.',
    ],
  },
  ask: 'You get a list of short root words and a sentence. Replace each word of the sentence by a root that it starts with. If several roots fit, use the shortest. Words without a fitting root stay unchanged.',
  signals: ['Each word is compared with a list of possible prefixes.', 'The shortest matching prefix wins, so the search can stop at the first match.'],
  hints: ['A root fits a word when the word starts with it. How do you test all roots at once while reading the word once?', 'Put the roots in a trie and read the word from the root of the trie. The first end mark you meet belongs to the shortest root.', 'Insert every root. For each word, walk the trie letter by letter. If a child is missing, keep the word. If the node has an end mark, return the letters read so far.'],
  idea: 'Walking the trie with a word visits the prefixes of that word from short to long. An end mark on the way means that prefix is a root. The first mark is the shortest root, so the walk can stop there. A missing child means no root can fit any more.',
  steps: ['Insert every root into a trie and set an end mark on its last node.', 'Split the sentence into words.', 'For each word, start at the root and step to the child for each letter.', 'If the child is missing, the word stays as it is.', 'If the node has an end mark, replace the word with the letters read so far.', 'Join the words with single spaces.'],
  key: 'Walk each word through a trie of roots and stop at the first end mark.',
  recap: ['Put all roots in a trie: mark where each one ends.', 'Walk each word of the sentence: letter by letter.', 'End mark reached: replace the word with these letters. It is the shortest root.', 'Letter is missing in the trie: keep the word as it is.'],
  cx: 'O(R + S) time: each of the R letters in the roots and the S letters in the sentence is read a fixed number of times. O(R) space: the trie has at most one node per letter of the roots.',
  traps: ['Walking to the end of the word and taking the last end mark. That gives the longest root, not the shortest.', 'Checking the end mark before stepping to the child, but still cutting the word at i + 1. The check is then one node behind, and the result has one letter too many.', 'No return after the loop. A word that ends inside the trie then gives undefined, and it disappears from the sentence.'],
  follow: 'Without a trie: put the roots in a set and test each prefix of a word, shortest first. It is shorter to write, but every lookup reads its prefix from the first letter again. So a word of L letters can cost O(L²).',
  fn: 'replaceWords',
  code: [
    'function replaceWords(dictionary, sentence) {',
    '  const root = {};',
    '  for (const w of dictionary) {',
    '    let node = root;',
    '    for (const c of w) node = node[c] || (node[c] = {});',
    '    node.end = true;',
    '  }',
    '  const shortestRoot = word => {',
    '    let node = root;',
    '    for (let i = 0; i < word.length; i++) {',
    '      node = node[word[i]];',
    '      if (!node) return word;                       // no root starts like this',
    '      if (node.end) return word.slice(0, i + 1);    // first end mark = shortest root',
    '    }',
    '    return word;',
    '  };',
    "  return sentence.split(' ').map(shortestRoot).join(' ');",
    '}',
  ],
  call: (f, d) => f(d.dict, d.s),
  presets: [{ dict: ['cat', 'bat', 'rat'], s: 'the cattle was rattled by the battery' }, { dict: ['a', 'ab', 'bo'], s: 'about a boat be' }, { dict: ['care', 'ca'], s: 'car cares c' }],
  gen: () => { const word = n => Array.from({ length: n }, () => pick(['a', 'b'])).join(''); return { dict: Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => word(1 + Math.floor(Math.random() * 3))), s: Array.from({ length: 1 + Math.floor(Math.random() * 4) }, () => word(1 + Math.floor(Math.random() * 4))).join(' ') }; },
  tests: [
    [{ dict: ['a'], s: 'b' }, 'b'],
    [{ dict: ['cat', 'bat', 'rat'], s: 'the cattle was rattled by the battery' }, 'the cat was rat by the bat'],
    [{ dict: ['a', 'b', 'c'], s: 'aadsfasf absbs bbab cadsfafs' }, 'a a b c'],
    [{ dict: ['cat', 'ca'], s: 'cats cat c' }, 'ca ca c'],
    [{ dict: ['catt'], s: 'cat catt cattle' }, 'cat catt catt'],
    [{ dict: ['ab', 'abc', 'b'], s: 'abcd a ba xab' }, 'ab a b xab'],
  ],
  // Slow and independent: test every root against every word with startsWith and keep the shortest.
  brute: d => d.s.split(' ').map(w => { let best = w; for (const r of d.dict) if (w.startsWith(r) && r.length < best.length) best = r; return best; }).join(' '),
  run(d) {
    const nodes = newTrie(), F = [], s = rec(F), words = d.s.split(' '), out = []; let asks = 0;
    const show = (path, bad, wi) => [drawTrie('trie of roots ("end" = a root ends here)', nodes, x => (path && path.includes(x) ? (bad ? 'bad' : 'on') : nodes[x].end ? 'hit' : '')), L('sentence', words.map((w, k) => (k === wi ? `[${w}]` : w))), L('result so far', out)];
    s(2, 'Start with an empty trie. Every root goes in first.', show(), []);
    for (const r of d.dict) { const a = addTo(nodes, r.split('')); nodes[a.last].end = true; s(6, `Insert the root "${r}": one node per letter, then an end mark on the last node.`, show(a.path), [['w', r]]); }
    s(8, 'The trie is ready. Each word of the sentence now walks down from the root of the trie.', show(), []);
    words.forEach((word, wi) => {
      let node = 0, res = word, done = false; const path = [0];
      for (let i = 0; i < word.length && !done; i++) {
        const c = word[i], pre = word.slice(0, i + 1), nx = nodes[node].kids[c], vars = [['word', word], ['i', i], ['read so far', pre]];
        if (nx === undefined) { out.push(word); done = true; s(12, `"${word}": no node for "${pre}", so no root starts like this. The word stays "${word}".`, show(path, true, wi), vars); break; }
        node = nx; path.push(nx);
        const isEnd = nodes[nx].end, ask = asks < 4 && (isEnd || i < word.length - 1) ? { ask: { q: `"${word}": the walk reached the node for "${pre}". What does it do now?`, right: isEnd ? `A root ends here: return "${pre}"` : 'No root ends here: go on with the word', wrong: [isEnd ? 'No root ends here: go on with the word' : `A root ends here: return "${pre}"`, 'Give up here: keep the whole word'] } } : {};
        asks++;
        if (isEnd) { res = pre; out.push(res); done = true; s(13, `"${word}": the node for "${pre}" has an end mark. It is the first mark on the way, so "${pre}" is the shortest root.${pre === word ? ' The word is the root itself.' : ` Replace "${word}" with "${pre}".`}`, show(path.slice(), false, wi), vars, ask); }
        else s(11, `"${word}": step to the node for "${pre}". It exists and has no end mark, ${i === word.length - 1 ? 'and no letter is left' : 'so read the next letter'}.`, show(path.slice(), false, wi), vars, ask);
      }
      if (!done) { out.push(word); s(15, word === '' ? 'This word is empty, so it stays empty.' : `"${word}": all letters are read and no end mark was met. Every root on this path is longer, so the word stays.`, show(path.slice(), true, wi), [['word', word]]); }
    });
    const ans = out.join(' ');
    s(17, `Join the words with single spaces: "${ans}".`, show(), [], { end: true });
    F.res = ans; return F;
  },
});

DSA.problem({
  num: 421,
  full: {
    text: [
      'You get an array nums of whole numbers that are 0 or bigger.',
      'XOR compares two numbers in binary, bit by bit. A bit of the result is 1 when the two bits are different, and 0 when they are equal. For example, 5 is 101 and 1 is 001, so 5 XOR 1 is 100, which is 4.',
      'Choose two positions of the array and take the XOR of their numbers. Return the largest result that is possible. Both positions may be the same one, and this gives 0. So the answer for an array with one number is 0.',
    ],
    input: [['nums', 'number[]', 'the numbers to choose from; repeats are allowed']],
    output: ['number', 'the largest XOR of two numbers of the array'],
    limits: ['1 ≤ nums.length ≤ 2 × 10⁵', '0 ≤ nums[i] ≤ 2³¹ − 1'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 200000 && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= 2147483647),
    notes: [
      '10 is 1010 and 5 is 0101. All four bits are different, so the XOR is 1111, which is 15.',
      '6 is 110 and 1 is 001. All three bits are different, so the XOR is 111, which is 7.',
      'Two equal numbers have no different bit, so every XOR in this array is 0.',
    ],
  },
  ask: 'Given an array of non-negative whole numbers, return the largest value of a XOR b, where a and b are any two numbers of the array. They may be the same one, which gives 0.',
  signals: ['The words "maximum" and "XOR" together, for a pair of numbers.', 'Trying all pairs is too slow, but every number has only about 31 bits.'],
  hints: ['A high bit is worth more than all lower bits together. So which bit of the answer should be decided first?', 'The best partner for x differs from x in the highest bit, if any number allows that. Then in the next bit, and so on. Which structure tells you whether a number with given top bits exists?', 'Store each number as a path of bits in a trie, highest bit first. For each x, walk from the root. Take the opposite bit when that child exists, and set that bit in the result.'],
  idea: 'A 1 in a higher place beats any pattern in the lower places. So the greedy choice is safe: take the opposite bit whenever some stored number allows it. The trie node holds exactly the numbers that agree with the choices made so far. So each walk gives the best partner for x among the numbers inserted so far. In every pair, the later number meets the earlier one, so no pair is missed.',
  steps: ['Count how many bits the largest number has.', 'For each number x, insert it into the trie from the highest bit to the lowest.', 'Then walk from the root with x again. At each bit, look for the child with the opposite bit.', 'If it exists, go there and set this bit in cur. Otherwise go to the child with the same bit.', 'After the last bit, cur is the best XOR of x with a number seen so far. Keep the largest cur.'],
  key: 'From the highest bit down, always try to take the opposite bit.',
  recap: ['Store each number in a trie: bit by bit, from the highest to the lowest.', 'For each number: walk the trie again and look for the opposite bit.', 'Opposite bit exists: go there. This bit of the answer is 1.', 'It does not exist: take the same bit. Keep the largest result over all numbers.'],
  cx: 'O(n × B) time: each of the n numbers is inserted and then walked, one step for each of its B bits, at most 31. O(n × B) space: each insert makes at most B new nodes.',
  traps: ['Starting from the lowest bit. High bits are worth more, so they must be decided first. For [3, 5, 8] the result is then 11, not 13.', 'Storing numbers with different lengths. 3 is then 11 and 5 is 101, so bits of different value are compared. Every number needs the same count of bits, with zeros in front.', 'Walking with x before any number is inserted. The first walk then finds no child, and with two or more bits the code throws an error.', 'Writing Math.max(...nums) for the largest number. With 200,000 numbers, the call gets too many arguments, and Node throws an error.'],
  follow: 'There is a version without a trie: build the answer bit by bit with a set of prefixes. For each bit, try a 1 there and test whether two prefixes XOR to this value. It also takes O(n × B) time, but only O(n) space, because it keeps one set at a time.',
  fn: 'findMaximumXOR',
  code: [
    'function findMaximumXOR(nums) {',
    '  const bits = nums.reduce((a, b) => Math.max(a, b)).toString(2).length;   // bits needed',
    '  const root = {};',
    '  let best = 0;',
    '  for (const x of nums) {',
    '    let node = root;',
    '    for (let b = bits - 1; b >= 0; b--) {      // insert x, highest bit first',
    '      const bit = (x >> b) & 1;',
    '      node = node[bit] || (node[bit] = {});',
    '    }',
    '    node = root;',
    '    let cur = 0;',
    '    for (let b = bits - 1; b >= 0; b--) {      // find the best partner for x',
    '      const bit = (x >> b) & 1;',
    '      if (node[1 - bit]) {                     // opposite bit: the XOR gets a 1 here',
    '        cur |= 1 << b;',
    '        node = node[1 - bit];',
    '      } else node = node[bit];                 // only the same bit exists: a 0 here',
    '    }',
    '    best = Math.max(best, cur);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [3, 10, 5, 8] }, { nums: [5, 6, 1] }, { nums: [7, 7] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 5), 0, 15) }),
  tests: [
    [{ nums: [0] }, 0],
    [{ nums: [3, 10, 5, 25, 2, 8] }, 28],
    [{ nums: [14, 70, 53, 83, 49, 91, 36, 80, 2, 4] }, 127],
    [{ nums: [5, 5] }, 0],
    [{ nums: [8, 1] }, 9],
    [{ nums: [1, 2, 4, 8] }, 12],
    [{ nums: [0, 1] }, 1],
    [{ nums: [2147483647, 0] }, 2147483647],
  ],
  brute: d => { let best = 0; for (let i = 0; i < d.nums.length; i++) for (let j = i; j < d.nums.length; j++) best = Math.max(best, Number(BigInt(d.nums[i]) ^ BigInt(d.nums[j]))); return best; },
  run(d) {
    const nums = d.nums, big = Math.max(...nums), bits = big.toString(2).length, nodes = newTrie(), F = [], s = rec(F);
    const bin = v => v.toString(2).padStart(bits, '0'), bitOf = (v, b) => Math.floor(v / 2 ** b) % 2, small = bits <= 6;
    let best = 0, bestPair = [nums[0], nums[0]], asks = 0;
    const show = (xi, path, b, curBits) => [A('nums', nums, { cls: k => (k === xi ? 'on' : k < xi ? 'pre' : ''), ptrs: xi >= 0 && xi < nums.length ? [{ n: 'x', i: xi, c: 'p1' }] : [] })]
      .concat(small ? [drawTrie('trie of bits (highest bit at the top)', nodes, k => (path && path.includes(k) ? 'on' : ''))] : [L('trie', [`${nodes.length} nodes (too large to draw)`])],
        xi >= 0 && xi < nums.length && small ? [G('bits', [bin(nums[xi]).split('').map((v, k) => ({ v, c: bits - 1 - k === b ? 'on' : '' })), (curBits || '').padEnd(bits, '·').split('').map((v, k) => ({ v, c: v === '1' ? 'hit' : bits - 1 - k === b ? 'on' : '' }))], { rh: ['x', 'cur'], ch: Array.from({ length: bits }, (_, k) => 'bit ' + (bits - 1 - k)) })] : []);
    s(2, `The largest number is ${big} = ${big.toString(2)} in binary. So ${plural(bits, 'bit')} ${bits === 1 ? 'is' : 'are'} enough for every number.`, show(-1), [['bits', bits]]);
    s(4, 'The trie starts empty and best = 0. Each number is inserted first and then looks for its best partner.', show(-1), [['best', best]]);
    nums.forEach((x, xi) => {
      const ins = addTo(nodes, bin(x).split(''));
      s(9, `Insert x = ${x} as the path ${bin(x)}, highest bit first. ${ins.made ? plural(ins.made, 'new node') + '.' : 'The whole path was already there.'}`, show(xi, ins.path, -1, ''), [['x', `${x} = ${bin(x)}`], ['best', best]]);
      let node = 0, cur = 0, curBits = ''; const path = [0];
      s(12, `Back to the root with cur = 0. Now walk with x = ${x} again and try to take the opposite bit each time.`, show(xi, path.slice(), -1, ''), [['x', `${x} = ${bin(x)}`], ['cur', 0], ['best', best]]);
      for (let b = bits - 1; b >= 0; b--) {
        const bit = bitOf(x, b), opp = nodes[node].kids[1 - bit], took = opp !== undefined;
        const ask = xi >= 1 && asks < 5 && small ? { ask: { q: `Bit ${b} of ${x} is ${bit}. Look at the children of the lowest highlighted node in the trie. Where does the walk go?`, right: took ? `To child ${1 - bit}: this bit of the XOR is 1` : `To child ${bit}: this bit of the XOR is 0`, wrong: [took ? `To child ${bit}: this bit of the XOR is 0` : `To child ${1 - bit}: this bit of the XOR is 1`] } } : {};
        if (ask.ask) asks++;
        if (took) { cur += 2 ** b; curBits += '1'; node = opp; path.push(node); }
        else { curBits += '0'; node = nodes[node].kids[bit]; path.push(node); }
        if (small || b >= bits - 2 || b === 0) s(took ? 17 : 18, took ? `Bit ${b} of ${x} is ${bit}. The child ${1 - bit} exists, so go there. The bits differ, so bit ${b} of cur becomes 1. cur = ${cur}.` : `Bit ${b} of ${x} is ${bit}. There is no child ${1 - bit}, so follow the child ${bit}. The bits are equal, so bit ${b} of cur stays 0.`, show(xi, path.slice(), b, curBits), [['x', `${x} = ${bin(x)}`], ['b', b], ['bit', bit], ['cur', cur]], ask);
      }
      const partner = nums.slice(0, xi + 1).find(v => bin(v) === path.slice(1).map(k => nodes[k].ch).join(''));
      const isNew = cur > best;
      if (isNew) { best = cur; bestPair = [x, partner]; }
      s(20, `The path spells ${partner}, the best partner for ${x}: ${x} XOR ${partner} = ${cur}. ${isNew ? 'That is a new best.' : `best stays ${best}.`}`, show(xi, path.slice(), -1, curBits), [['cur', cur], ['best', best]]);
    });
    s(22, best ? `The answer is ${best}, from ${bestPair[0]} XOR ${bestPair[1]}.` : 'No two numbers differ in any bit, so the answer is 0.', show(nums.length), [['best', best]], { end: true });
    F.res = best; return F;
  },
});
})();
