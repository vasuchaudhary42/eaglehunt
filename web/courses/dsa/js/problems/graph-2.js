// Graphs, part 2: BFS for the fewest steps (genes, a board game, grids).
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/graph-2.js
(() => {
const P = (r, c) => `(${r}, ${c})`;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : ['None of these']; };
// A grid panel from a function that gives { v, c } for each cell.
const cells = (label, rows, cols, fn) => G(label, Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => fn(r, c))));
const at = (p, r, c) => Boolean(p) && p[0] === r && p[1] === c;

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 994, anim: 'rot',
  full: {
    text: [
      'You get a grid that shows a box of oranges. Each cell holds one of these numbers:',
      ['0: the cell is empty.', '1: a fresh orange.', '2: a rotten orange.'],
      'In every minute, each fresh orange that has a rotten orange directly on its left, right, above or below becomes rotten. All of this happens at the same moment. An orange that rots in this minute can spread the rot only from the next minute on.',
      'Return the number of minutes until no fresh orange is left. If there is no fresh orange at the start, return 0. If some orange can never rot, return −1.',
    ],
    input: [['grid', 'number[][]', 'the box, one inner array per row, with the numbers 0, 1 and 2']],
    output: ['number', 'the minutes until no orange is fresh, or −1'],
    limits: ['1 ≤ number of rows, number of columns ≤ 10', 'Every cell is 0, 1 or 2.'],
    fits: d => d.g.length >= 1 && d.g.length <= 10 && d.g[0].length >= 1 && d.g[0].length <= 10 && d.g.every(r => r.length === d.g[0].length && r.every(v => v === 0 || v === 1 || v === 2)),
    notes: [
      'The rot spreads from the top left corner. The orange at the bottom right is 4 steps away and rots last, in minute 4.',
      'The orange at the bottom left has only empty cells beside it, so it can never rot. The answer is −1.',
      'Two oranges are rotten at the start and spread at the same time. The orange at [2, 1] is the last one: it is 3 steps from the top left corner.',
    ],
  },
  ask: 'A grid holds empty cells, fresh oranges and rotten oranges. Each minute, every fresh orange next to a rotten one becomes rotten. Return the minutes until no fresh orange is left, or −1 if some orange can never rot.',
  signals: ['Something spreads one step per minute from many starting cells at once.', 'They ask for the time until everything is reached, which is the largest distance from any source.'],
  hints: ['One rotten orange alone is a plain BFS. What changes when several oranges are rotten at the start?', 'Put every rotten orange in the queue before the first step. Then all of them spread together, one ring per minute.', 'Count the fresh oranges first. Process the queue one whole level per minute and lower the count for each orange that rots. At the end, a count above 0 means −1.'],
  idea: 'One round of the loop does exactly what one minute does. The oranges that rotted in the last minute rot their fresh neighbours. Older rotten ones have no fresh neighbour left, so they can be dropped. So an orange rots in round k exactly when it rots in minute k.',
  steps: ['Put every rotten cell in the queue and count the fresh oranges.', 'While the queue has cells and fresh oranges remain, process one whole level.', 'For each cell of the level, rot every fresh neighbour, lower the count and add it to the next level.', 'After each level, add one minute.', 'Return −1 if fresh oranges remain, otherwise the minutes.'],
  key: 'All rotten oranges spread at the same time, one minute per level.',
  recap: ['Put every rotten orange in the queue: and count the fresh ones.', 'Work on one whole level: every fresh neighbour becomes rotten and joins the next level.', 'One level is one minute: stop when no fresh orange is left.', 'Fresh oranges remain but the queue is empty: return −1.'],
  cx: 'O(rows × columns) time: each cell enters the queue at most once and looks at four neighbours. O(rows × columns) space: if every orange is rotten at the start, all of them are in the queue.',
  traps: ['Running one BFS after another, one per rotten orange. The first one also takes the oranges beside the second one. For [[2, 1, 1, 2]] the answer becomes 2, but it is 1.', 'Going on until the queue is empty. The oranges that rotted last get a round of their own, and it adds a minute in which nothing rots. Stop when no fresh orange is left.', 'Forgetting the case with no fresh orange at the start. A loop that only looks at the queue returns 1 for [[0, 2]], but the answer is 0.'],
  follow: 'The same idea with many sources solves 542 (01 Matrix) and 286 (Walls and Gates): start from all targets and let the distances grow outward.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 433,
  full: {
    text: [
      'A gene is written as a string of the letters A, C, G and T. One mutation changes exactly one letter of a gene into another of these four letters.',
      'You get a start gene, an end gene and a bank, which is the list of valid genes. Every gene you reach by a mutation must be in the bank. This is also true for the end gene. The start gene is always valid, even when it is not in the bank.',
      'Return the smallest number of mutations that turns the start gene into the end gene. If the two genes are equal, the answer is 0. If it is not possible, return −1.',
    ],
    input: [['startGene', 'string', 'the gene you start from'], ['endGene', 'string', 'the gene you must reach'], ['bank', 'string[]', 'the valid genes, all different; it may be empty']],
    output: ['number', 'the smallest number of mutations, or −1 if the end gene cannot be reached'],
    limits: ['1 ≤ startGene.length ≤ 8, and all genes have the same length', '0 ≤ bank.length ≤ 10', 'All genes use only the letters A, C, G and T.'],
    fits: d => d.start.length >= 1 && d.start.length <= 8 && d.bank.length <= 10 && new Set(d.bank).size === d.bank.length && [d.start, d.end, ...d.bank].every(g => g.length === d.start.length && /^[ACGT]+$/.test(g)),
    notes: [
      'Change the last T to A: AACCGGTA. Then change the third letter to A: AAACGGTA. Both genes are in the bank. The start and the end differ in 2 letters, so 2 is the smallest number.',
      'AAAC can go to AACC, then ACCC, then CCCC: 3 mutations. Three letters must change, so fewer is not possible.',
      'TTTT is in the bank, but it differs from ACGT in three letters and from ACGA in four. No single mutation leads to it, so the answer is −1.',
    ],
  },
  ask: 'A gene is a string of the letters A, C, G and T. One mutation changes one letter, and the new gene must be in a given bank. Return the fewest mutations from a start gene to an end gene, or −1.',
  signals: ['The fewest changes from one word to another, where every step in between must be an allowed word.', 'Each change costs the same, so this is a shortest path with edges of cost 1.'],
  hints: ['Think of each gene as a point. Which genes are connected by one move?', 'Two genes are connected when they differ in one letter. The fewest moves between two points is a job for BFS.', 'Start a BFS at the start gene. For each gene, try every letter at every position. Keep a new gene only if it is in the bank and not reached before.'],
  idea: 'All genes that need k mutations are in level k. A gene that needs k + 1 is one letter away from one of them, so it is found when level k is done, not later. So the first level that holds the end gene gives the fewest mutations. A reached gene leaves the set, so it is visited only once.',
  steps: ['Put the bank in a set of genes not reached yet. If the end gene is not in it and is not the start gene, return −1.', 'The first level holds only the start gene, and steps is 0.', 'For each gene of the level: if it is the end gene, return steps.', 'Otherwise build every gene that differs in one letter. If it is in the set, remove it and add it to the next level.', 'When the level is done, the next level takes its place and steps grows by 1.', 'If a level is empty, return −1.'],
  key: 'Each gene is a node, and changing one letter is a step. Go level by level.',
  recap: ['Put the bank in a set: the end gene must be in it or equal the start, otherwise return −1.', 'Start with the first gene: 0 steps.', 'Change each letter to A, C, G and T: a gene in the set joins the next level. Remove it from the set.', 'End gene is reached: return the steps. No level left: return −1.'],
  cx: 'O(B × L²) time: each of the B bank genes and the start gene gives 4 × L changed strings, and building one costs O(L). O(B) space: the set and the levels hold each gene at most once. B is the size of the bank and L the length of a gene.',
  traps: ['Stopping at the end gene without looking in the bank. From AA to AC with an empty bank this returns 1, but the answer is −1.', 'Returning −1 whenever the end gene is not in the bank. If the start and the end are equal, the answer is 0, even with an empty bank.', 'Returning the first way that a DFS finds. It can be a detour with more mutations than needed.'],
  follow: 'Word Ladder (127) is the same search with 26 letters. But it counts the words on the way, not the changes, so its result is one larger, and 0 means no way. With a small bank you can also compare each gene with every bank gene instead of building all changes.',
  fn: 'minMutation',
  code: [
    'function minMutation(start, end, bank) {',
    '  const left = new Set(bank);             // bank genes not reached yet',
    '  if (!left.has(end) && start !== end) return -1;',
    '  left.delete(start);',
    '  let level = [start], steps = 0;',
    '  while (level.length) {',
    '    const next = [];',
    '    for (const gene of level) {',
    '      if (gene === end) return steps;',
    '      for (let i = 0; i < gene.length; i++) {',
    "        for (const ch of 'ACGT') {",
    '          const cand = gene.slice(0, i) + ch + gene.slice(i + 1);   // change one letter',
    '          if (left.has(cand)) { left.delete(cand); next.push(cand); }',
    '        }',
    '      }',
    '    }',
    '    level = next; steps++;',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.start, d.end, d.bank),
  presets: [{ start: 'AACCGGTT', end: 'AAACGGTA', bank: ['AACCGGTA', 'AACCGCTA', 'AAACGGTA'] }, { start: 'AAAC', end: 'CCCC', bank: ['AACC', 'CAAC', 'ACCC', 'CCCC', 'GGGG'] }, { start: 'ACGT', end: 'TTTT', bank: ['ACGA', 'TTTT'] }],
  gen: () => { const g = () => Array.from({ length: 3 }, () => pick(['A', 'C'])).join(''); const bank = [...new Set(Array.from({ length: 2 + Math.floor(Math.random() * 5) }, g))]; const start = g(); return { start, end: Math.random() < 0.85 ? pick(bank) : g(), bank }; },
  tests: [[{ start: 'AACCGGTT', end: 'AACCGGTA', bank: ['AACCGGTA'] }, 1], [{ start: 'AACCGGTT', end: 'AAACGGTA', bank: ['AACCGGTA', 'AACCGCTA', 'AAACGGTA'] }, 2], [{ start: 'AAAAACCC', end: 'AACCCCCC', bank: ['AAAACCCC', 'AAACCCCC', 'AACCCCCC'] }, 3], [{ start: 'AACCGGTT', end: 'AACCGGTA', bank: [] }, -1], [{ start: 'AAAA', end: 'CCAA', bank: ['CCAA', 'GAAA'] }, -1], [{ start: 'ACGT', end: 'ACGT', bank: [] }, 0], [{ start: 'AC', end: 'AC', bank: ['AC', 'CC'] }, 0]],
  // Independent: no queue. Relax every pair of genes again and again until no distance gets smaller.
  brute: d => {
    if (d.start === d.end) return 0;
    const nodes = [d.start].concat(d.bank), INF = 1e9, dist = nodes.map((g, i) => (i === 0 || g === d.start ? 0 : INF));
    const one = (a, b) => { let k = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) k++; return k === 1; };
    for (let round = 0; round <= nodes.length; round++) for (let a = 0; a < nodes.length; a++) for (let b = 1; b < nodes.length; b++) if (one(nodes[a], nodes[b]) && dist[a] + 1 < dist[b]) dist[b] = dist[a] + 1;
    const e = d.bank.indexOf(d.end);
    return e === -1 || dist[e + 1] >= INF ? -1 : dist[e + 1];
  },
  run(d) {
    const { start, end, bank } = d, F = [], s = rec(F), left = new Set(bank);
    let level = [], next = [], steps = 0, cur = null, fresh = null, pos = -1, round = 0;
    const show = () => [A(`bank (the target is ${end})`, bank, { cls: (x, g) => (g === fresh ? 'hit' : g === cur ? 'on' : !left.has(g) ? 'pre' : g === end ? 'sel' : '') })]
      .concat(cur ? [A('gene', cur.split(''), { cls: x => (x === pos ? 'on' : ''), ptrs: pos >= 0 ? [{ n: 'i', i: pos, c: 'p1' }] : [] })] : [], [L(`level: ${plural(steps, 'mutation')} from the start`, level), L('next', next)]);
    const vars = () => [['steps', steps]].concat(cur ? [['gene', cur]] : []);
    s(2, `left holds the ${plural(bank.length, 'bank gene')}. A gene leaves this set when it is reached for the first time.`, show(), []);
    if (!left.has(end) && start !== end) { s(3, `${end} is not in the bank, so no valid mutation can produce it. Return −1.`, show(), [], { end: true }); F.res = -1; return F; }
    left.delete(start); level = [start];
    s(5, `The first level holds only the start gene ${start}. It needs 0 mutations.`, show(), vars());
    while (level.length) {
      next = [];
      for (const gene of level) {
        cur = gene; fresh = null; pos = -1; round++;
        if (gene === end) { s(9, `${gene} is the target. Its level is ${plural(steps, 'mutation')} from the start, so return ${steps}.`, show(), vars(), { end: true }); F.res = steps; return F; }
        s(9, `Take ${gene} from the level. It is not the target ${end}, so try every one-letter change of it.`, show(), vars());
        const hits = [], seen = new Set();
        for (let i = 0; i < gene.length; i++) for (const ch of 'ACGT') { const cand = gene.slice(0, i) + ch + gene.slice(i + 1); if (left.has(cand) && !seen.has(cand)) { seen.add(cand); hits.push([i, ch, cand]); } }
        const ask = round <= 4 ? { ask: { q: `How many bank genes are one letter away from ${gene} and not reached yet?`, right: String(hits.length), wrong: others(hits.length, [0, 1, 2, 3]) } } : {};
        if (!hits.length) s(13, `No one-letter change of ${gene} is a bank gene that is still in left. Nothing is added.`, show(), vars(), ask);
        hits.forEach(([i, ch, cand], k) => {
          left.delete(cand); next.push(cand); fresh = cand; pos = i;
          s(13, `Change the letter at index ${i} from ${gene[i]} to ${ch}: ${cand} is in left. Remove it from left and add it to next.`, show(), vars().concat([['i', i], ['ch', ch]]), k === 0 ? ask : {});
        });
      }
      cur = null; fresh = null; pos = -1; level = next; next = []; steps++;
      s(17, level.length ? `The level is done. The ${plural(level.length, 'gene')} found ${level.length === 1 ? 'becomes' : 'become'} the new level, and steps = ${steps}.` : `The level is done and nothing new was found. steps = ${steps}, but the new level is empty, so the loop stops.`, show(), vars());
    }
    s(19, `Every gene that can be reached was tried, and ${end} was not among them. Return −1.`, show(), [], { end: true });
    F.res = -1; return F;
  },
});

DSA.problem({
  num: 909,
  full: {
    text: [
      'You play on a board with n rows and n columns. The squares have the numbers 1 to n². Square 1 is at the bottom left. The numbers run to the right in the bottom row, to the left in the row above, and so on. The direction turns around in every row.',
      'You start on square 1 and want to reach square n². In each move you roll a die with the values 1 to 6 and go forward by that many squares. You may choose the value, but you cannot go past square n².',
      ['A cell with −1 is a plain square.', 'Any other number is the start of a snake or a ladder. If your roll ends there, you must go to the square with that number at once. This costs no extra roll.', 'You take at most one snake or ladder per roll. If it ends on the start of another one, you stay there.', 'Squares that you only pass during a roll do nothing.'],
      'Return the smallest number of rolls that brings you to square n². If you can never get there, return −1.',
    ],
    input: [['board', 'number[][]', 'the board as you see it, with the top row first; each cell holds −1 or the square it sends you to']],
    output: ['number', 'the smallest number of rolls, or −1'],
    limits: ['2 ≤ n ≤ 20, where n is the number of rows and of columns', 'Every cell is −1 or a number from 1 to n².', 'Square 1 and square n² hold −1.'],
    fits: d => { const b = d.board, n = b.length; return n >= 2 && n <= 20 && b.every(r => r.length === n && r.every(v => v === -1 || (Number.isInteger(v) && v >= 1 && v <= n * n))) && b[n - 1][0] === -1 && b[0][n % 2 ? n - 1 : 0] === -1; },
    notes: [
      'Roll 5 to land on square 6. Its ladder goes to square 15. Then roll 1 to reach square 16, the last one. A single roll cannot get there, so the answer is 2.',
      'Roll 2 to land on square 3, whose ladder goes straight to square 9. That is the last square, so 1 roll is enough.',
      'Squares 2 to 8 all send you back to square 1. One roll from square 1 reaches at most square 7, so you can never land on square 9.',
    ],
  },
  ask: 'Squares are numbered from 1 at the bottom-left, and the direction turns around on every row. A roll moves you 1 to 6 squares. A snake or ladder then sends you to another square. Return the fewest rolls to reach the last square, or −1.',
  signals: ['The fewest moves in a game where every move costs one roll.', 'Each square leads to at most six other squares: a graph you never need to build.'],
  hints: ['Forget the board shape for a moment. Squares are points, and one roll connects a square to at most six others. What do you search for?', 'It is a shortest path where every edge costs 1, so use BFS on square numbers. Only a snake or ladder needs the row and the column.', 'Keep dist for each square and a queue that starts with square 1. For each roll, follow a snake or ladder once, then record the target if it is new.'],
  idea: 'Each roll is an edge of cost 1 from a square to the square where the move ends. A square with d rolls adds squares with d + 1 rolls at the end of the queue. So squares leave the queue in order of their rolls, and the first number a square gets is its smallest.',
  steps: ['Write a helper that turns a square number into its row and column and reads the board there.', 'Set dist of square 1 to 0 and put square 1 in the queue.', 'Take a square from the queue. If it is the last square, return its dist.', 'For each of the next six squares, follow its snake or ladder if it has one.', 'If the square where the move ends has no dist yet, give it dist + 1 and add it to the queue.', 'If the queue runs empty, return −1.'],
  key: 'Each square is a node and each throw of the dice is one step. The first time you arrive is the fastest.',
  recap: ['Turn a square number into row and column: rows go from bottom to top and change direction.', 'Start at square 1: with 0 throws.', 'Try the next six squares: follow a snake or ladder once if there is one.', 'New square: store its throws and add it to the queue.', 'Last square reached: return its throws. Queue is empty: return −1.'],
  cx: 'O(n²) time: each of the n² squares enters the queue at most once and tries six rolls. O(n²) space: dist and the queue hold at most one entry per square. n is the number of rows.',
  traps: ['Following a second snake or ladder from the end of the first. Only one is taken per roll, so the answer can come out too small or too large.', 'Writing dist for the square you land on, but pushing the square where the move ends. That square then leaves the queue without a number of rolls.', 'Getting the numbering wrong. Row 0 of the array is the top, and every second row counted from the bottom runs right to left.'],
  follow: 'A common follow-up asks for the path too. Store for each square the square it was reached from, then walk back from the last square.',
  fn: 'snakesAndLadders',
  code: [
    'function snakesAndLadders(board) {',
    '  const n = board.length, last = n * n;',
    '  const jump = sq => {                    // what the board holds at square sq',
    '    const r = Math.floor((sq - 1) / n), c = (sq - 1) % n;',
    '    return board[n - 1 - r][r % 2 === 0 ? c : n - 1 - c];',
    '  };',
    '  const dist = new Array(last + 1).fill(-1);    // fewest rolls to reach each square',
    '  dist[1] = 0;',
    '  const queue = [1];',
    '  for (let head = 0; head < queue.length; head++) {',
    '    const sq = queue[head];',
    '    if (sq === last) return dist[sq];',
    '    for (let next = sq + 1; next <= Math.min(sq + 6, last); next++) {',
    '      const to = jump(next) === -1 ? next : jump(next);   // snake or ladder, once',
    '      if (dist[to] === -1) { dist[to] = dist[sq] + 1; queue.push(to); }',
    '    }',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.board),
  presets: [{ board: [[-1, -1, -1, -1], [-1, 3, -1, -1], [-1, -1, 15, -1], [-1, -1, -1, -1]] }, { board: [[-1, -1, -1], [-1, 9, 8], [-1, 8, 9]] }, { board: [[1, 1, -1], [1, 1, 1], [-1, 1, 1]] }],
  gen: () => { const n = 2 + Math.floor(Math.random() * 3), last = n * n, flat = Array.from({ length: last }, (_, i) => { if (i === 0 || i === last - 1 || Math.random() > 0.22) return -1; let t = 1 + Math.floor(Math.random() * last); if (t === i + 1) t = t === last ? 1 : t + 1; return t; }); return { board: Array.from({ length: n }, (_, i) => { const r = n - 1 - i, row = flat.slice(r * n, r * n + n); return r % 2 === 0 ? row : row.reverse(); }) }; },
  tests: [[{ board: [[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, 35, -1, -1, 13, -1], [-1, -1, -1, -1, -1, -1], [-1, 15, -1, -1, -1, -1]] }, 4], [{ board: [[-1, -1, 2, -1], [-1, -1, -1, -1], [-1, 14, -1, -1], [-1, -1, -1, -1]] }, 2], [{ board: [[-1, -1], [-1, 3]] }, 1], [{ board: [[-1, -1], [-1, -1]] }, 1], [{ board: [[-1, -1, -1], [-1, 9, 8], [-1, 8, 9]] }, 1], [{ board: [[1, 1, -1], [1, 1, 1], [-1, 1, 1]] }, -1]],
  // Independent: lay the board out as one flat list by walking it, then relax all squares until nothing improves.
  brute: d => {
    const n = d.board.length, last = n * n, flat = [];
    for (let i = n - 1, k = 0; i >= 0; i--, k++) flat.push(...(k % 2 ? d.board[i].slice().reverse() : d.board[i]));
    const best = new Array(last + 1).fill(Infinity); best[1] = 0;
    for (let round = 0; round < last; round++) for (let a = 1; a < last; a++) for (let roll = 1; roll <= 6 && a + roll <= last; roll++) { const b = flat[a + roll - 1] === -1 ? a + roll : flat[a + roll - 1]; if (best[a] + 1 < best[b]) best[b] = best[a] + 1; }
    return best[last] === Infinity ? -1 : best[last];
  },
  run(d) {
    const board = d.board, n = board.length, last = n * n, F = [], s = rec(F);
    const jump = sq => { const r = Math.floor((sq - 1) / n), c = (sq - 1) % n; return board[n - 1 - r][r % 2 === 0 ? c : n - 1 - c]; };
    const sqAt = (i, j) => { const r = n - 1 - i; return r * n + (r % 2 === 0 ? j : n - 1 - j) + 1; };
    const dist = new Array(last + 1).fill(-1), queue = [1]; let head = 0, cur = -1, landed = -1, tgt = -1; const asked = new Set();
    const cls = q => (q === cur ? 'on' : q === tgt ? 'hit' : q === landed ? 'sel' : dist[q] !== -1 ? 'pre' : '');
    const show = () => [
      cells('board: square numbers (a→b is a snake or ladder from a to b)', n, n, (i, j) => { const q = sqAt(i, j); return { v: board[i][j] === -1 ? q : `${q}→${board[i][j]}`, c: cls(q) }; }),
      cells('dist: fewest rolls to reach each square', n, n, (i, j) => { const q = sqAt(i, j); return { v: dist[q] === -1 ? '·' : dist[q], c: cls(q) }; }),
      L('queue', queue.slice(head), 'queue')];
    const vars = () => (cur === -1 ? [['last', last]] : [['sq', cur], ['dist[sq]', dist[cur]]]);
    dist[1] = 0;
    s(9, `Square 1 is the start: dist[1] = 0, and it goes into the queue. The goal is square ${last}.`, show(), vars());
    for (; head < queue.length; head++) {
      const sq = queue[head]; cur = sq; landed = -1; tgt = -1;
      if (sq === last) { s(12, `Square ${last} is the last square. BFS reached it with ${plural(dist[sq], 'roll')}, and no way is shorter. Return ${dist[sq]}.`, show(), vars(), { end: true }); F.res = dist[sq]; return F; }
      const hi = Math.min(sq + 6, last);
      s(11, `Take square ${sq} from the queue. It needs ${plural(dist[sq], 'roll')}. One more roll lands on ${hi === sq + 1 ? 'square ' + hi : 'squares ' + (sq + 1) + ' to ' + hi}.`, show(), vars());
      for (let next = sq + 1; next <= hi; next++) {
        const j = jump(next), to = j === -1 ? next : j, isNew = dist[to] === -1, roll = next - sq, kind = to > next ? 'ladder' : 'snake';
        landed = next; tgt = to;
        const v = vars().concat([['next', next], ['to', to]]);
        const ask = j !== -1 && asked.size < 2 && !asked.has(next) ? { ask: { q: `A roll of ${roll} from square ${sq} lands on square ${next}, which has a ${kind} to ${to}. On which square does this move end?`, right: `Square ${to}`, wrong: others(`Square ${to}`, [`Square ${next}`, `Square ${sq}`, 'The player may choose']) } } : {};
        if (j !== -1 && (isNew || ask.ask)) s(14, `Roll ${roll} lands on square ${next}, which has a ${kind} to ${to}. The move ends on square ${to}, so to = ${to}.`, show(), v, ask);
        const told = j !== -1 && (isNew || Boolean(ask.ask)); if (j !== -1) asked.add(next);
        if (isNew) { dist[to] = dist[sq] + 1; queue.push(to); s(15, `Square ${to} is reached for the first time${j === -1 ? ' with a roll of ' + roll : ''}: dist[${to}] = ${dist[sq]} + 1 = ${dist[to]}. Add it to the queue.`, show(), v); }
        else if (j !== -1) s(15, `${told ? '' : 'Roll ' + roll + ' lands on square ' + next + ', and its ' + kind + ' leads to ' + to + '. '}Square ${to} already has dist ${dist[to]}. BFS reached it earlier, so this way is not shorter. Skip it.`, show(), v);
      }
    }
    cur = -1; landed = -1; tgt = -1;
    s(18, `The queue is empty and square ${last} was never reached. Return −1.`, show(), [], { end: true });
    F.res = -1; return F;
  },
});

DSA.problem({
  num: 934,
  full: {
    text: [
      'You get a square grid in which 1 is land and 0 is water. Land cells that touch side by side (left, right, up or down) belong to one island. Cells that touch only at a corner are not joined.',
      'The grid holds exactly two islands. You may turn water cells into land. Do this so that the two islands are joined into one island, side by side and without a gap.',
      'Return the smallest number of water cells you have to turn into land.',
    ],
    input: [['grid', 'number[][]', 'the map, one inner array per row; 1 is land and 0 is water']],
    output: ['number', 'the smallest number of water cells to change'],
    limits: ['2 ≤ n ≤ 100, where n is the number of rows and of columns', 'Every cell is 0 or 1.', 'There are exactly two islands.'],
    fits: d => { const g = d.grid.map(r => r.slice()), n = g.length; if (n < 2 || n > 100 || !g.every(r => r.length === n && r.every(v => v === 0 || v === 1))) return false; let k = 0; for (let i = 0; i < n * n; i++) { if (g[Math.floor(i / n)][i % n] !== 1) continue; k++; const st = [[Math.floor(i / n), i % n]]; while (st.length) { const [r, c] = st.pop(); if (r < 0 || c < 0 || r >= n || c >= n || g[r][c] !== 1) continue; g[r][c] = 0; st.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]); } } return k === 2; },
    notes: [
      'Change [0, 2], [0, 3] and [1, 3]. They lead from the land at [0, 1] to the land at [2, 3]. No way across has fewer than 3 water cells.',
      'Change [1, 1] and [1, 2]. Then [0, 1] and [2, 2] are joined. One changed cell cannot touch both islands.',
      'The water cell [0, 1] lies between the two islands and touches both, so changing this one cell is enough.',
    ],
  },
  ask: 'A grid of 0 and 1 holds exactly two islands of land. Return the fewest water cells you must turn into land so that the two islands become one.',
  signals: ['The shortest distance between two groups of cells, not between two single cells.', 'Every cell of one group is a possible start: BFS with many sources.'],
  hints: ['The bridge can start at any cell of one island. How do you search from all of them at the same time?', 'First find one whole island and paint it. Then let it grow outward one ring of water at a time.', 'Paint the first island with DFS and push each of its cells with distance 0. Run BFS over water. The first unpainted land cell you touch gives the answer.'],
  idea: 'A bridge is a chain of water cells from one island to the other. With every cell of the first island in the queue at distance 0, BFS takes water cells in order of their distance from the island. So the first time it touches other land, it has crossed the fewest water cells.',
  steps: ['Scan for the first land cell.', 'From it, paint the whole island with 2 using DFS. Push every painted cell with distance 0.', 'Take a cell from the queue and look at its four neighbours.', 'A neighbour that is still 1 belongs to the other island: return the distance of the current cell.', 'A water neighbour is painted 2 and pushed with distance + 1.'],
  key: 'Mark one island completely, then let it grow until it touches the other one.',
  recap: ['Find the first land cell: it belongs to island one.', 'Mark the whole island: put all its cells in a queue with distance 0.', 'Grow over the water: one ring at a time.', 'Touch land that is not marked: it is the other island. Return the water cells crossed.'],
  cx: 'O(rows × columns) time: each cell is painted once and looks at four neighbours. O(rows × columns) space: the queue and the calls of the DFS can hold every cell.',
  traps: ['Returning d + 1 when land is touched. That land is there already, only the water cells before it count. So every answer is one too large.', 'Pushing only the first land cell found. The shortest bridge may start at another cell of the island, so all of them must be sources.', 'Marking the first island only in a set that the BFS does not look at. If this island has two or more cells, the BFS takes its own land for the other island and returns 0.'],
  follow: 'In plain Node, an island of nearly 100 × 100 cells already overflows the call stack. Paint the first island with a stack or a queue of your own instead.',
  fn: 'shortestBridge',
  code: [
    'function shortestBridge(grid) {',
    '  const rows = grid.length, cols = grid[0].length;',
    '  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]], queue = [];',
    '  const mark = (r, c) => {                 // DFS: paint the first island with 2',
    '    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== 1) return;',
    '    grid[r][c] = 2;',
    '    queue.push([r, c, 0]);                 // every cell of it is a BFS source',
    '    for (const [dr, dc] of dirs) mark(r + dr, c + dc);',
    '  };',
    '  let found = false;',
    '  for (let r = 0; r < rows && !found; r++)',
    '    for (let c = 0; c < cols && !found; c++)',
    '      if (grid[r][c] === 1) { mark(r, c); found = true; }',
    '  for (let head = 0; head < queue.length; head++) {',
    '    const [r, c, d] = queue[head];',
    '    for (const [dr, dc] of dirs) {',
    '      const nr = r + dr, nc = c + dc;',
    '      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc] === 2) continue;',
    '      if (grid[nr][nc] === 1) return d;    // touched the second island',
    '      grid[nr][nc] = 2;',
    '      queue.push([nr, nc, d + 1]);         // one more water cell on the way',
    '    }',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.grid),
  presets: [{ grid: [[1, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 1]] }, { grid: [[0, 1, 0], [0, 0, 0], [0, 0, 1]] }, { grid: [[1, 0, 1, 1], [1, 0, 0, 1], [1, 1, 0, 0], [0, 0, 0, 0]] }],
  gen: () => {
    const count = g => { const m = g.map(r => r.slice()); let k = 0; const fill = (r, c) => { if (r < 0 || c < 0 || r >= m.length || c >= m[0].length || m[r][c] !== 1) return; m[r][c] = 0; fill(r + 1, c); fill(r - 1, c); fill(r, c + 1); fill(r, c - 1); }; m.forEach((row, r) => row.forEach((v, c) => { if (m[r][c] === 1) { k++; fill(r, c); } })); return k; };
    for (let t = 0; t < 200; t++) { const n = 2 + Math.floor(Math.random() * 3), g = Array.from({ length: n }, () => Array.from({ length: n }, () => (Math.random() < 0.38 ? 1 : 0))); if (count(g) === 2) return { grid: g }; }
    return { grid: [[1, 0, 0], [0, 0, 0], [0, 0, 1]] };
  },
  tests: [[{ grid: [[0, 1], [1, 0]] }, 1], [{ grid: [[0, 1, 0], [0, 0, 0], [0, 0, 1]] }, 2], [{ grid: [[1, 1, 1, 1, 1], [1, 0, 0, 0, 1], [1, 0, 1, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 1]] }, 1], [{ grid: [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 1]] }, 5]],
  // Independent: label the islands, then compare every cell of one with every cell of the other.
  brute: d => {
    const g = d.grid, id = g.map(r => r.map(() => 0)); let k = 0;
    g.forEach((row, r) => row.forEach((v, c) => { if (v !== 1 || id[r][c]) return; k++; const st = [[r, c]]; id[r][c] = k; while (st.length) { const [a, b] = st.pop(); [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]].forEach(([x, y]) => { if (g[x] && g[x][y] === 1 && !id[x][y]) { id[x][y] = k; st.push([x, y]); } }); } }));
    let best = Infinity;
    g.forEach((row, r) => row.forEach((v, c) => { if (id[r][c] !== 1) return; g.forEach((row2, r2) => row2.forEach((v2, c2) => { if (id[r2][c2] === 2) best = Math.min(best, Math.abs(r - r2) + Math.abs(c - c2) - 1); })); }));
    return best === Infinity ? -1 : best;
  },
  run(d) {
    const g = d.grid.map(r => r.slice()), rows = g.length, cols = g[0].length, dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]], F = [], s = rec(F);
    const queue = [], isA = g.map(r => r.map(() => false)), dOf = g.map(r => r.map(() => 0));
    let head = 0, cur = null, hit = null, asked = 0;
    const show = () => [
      cells('grid: A = first island, B = second island, number = water flipped at that distance', rows, cols, (r, c) => ({ v: isA[r][c] ? 'A' : g[r][c] === 1 ? 'B' : dOf[r][c] ? dOf[r][c] : '', c: at(cur, r, c) ? 'on' : at(hit, r, c) ? 'hit' : isA[r][c] ? 'isl0' : g[r][c] === 1 ? 'isl1' : dOf[r][c] ? 'r2' : 'water' })),
      L('queue (cell: distance)', queue.slice(head).map(([r, c, k]) => `${P(r, c)}: ${k}`), 'queue')];
    s(10, 'Nothing is painted yet. Scan the grid row by row for the first land cell.', show(), []);
    const mark = (r, c) => {
      if (r < 0 || c < 0 || r >= rows || c >= cols || g[r][c] !== 1) return;
      g[r][c] = 2; isA[r][c] = true; queue.push([r, c, 0]); cur = [r, c];
      s(7, `${P(r, c)} is land. Paint it 2 and push it with distance 0. Then try its four neighbours.`, show(), [['r', r], ['c', c]]);
      for (const [dr, dc] of dirs) mark(r + dr, c + dc);
    };
    let found = false, first = null;
    for (let r = 0; r < rows && !found; r++) for (let c = 0; c < cols && !found; c++) if (g[r][c] === 1) { first = [r, c]; mark(r, c); found = true; }
    cur = null;
    if (found) s(13, `The scan met land at ${P(first[0], first[1])} and mark painted its whole island: ${plural(queue.length, 'cell')}. ${queue.length === 1 ? 'It is' : 'All of them are'} in the queue. found = true stops the scan.`, show(), [['found', true]]);
    for (; head < queue.length; head++) {
      const [r, c, k] = queue[head]; cur = [r, c]; hit = null;
      s(15, `Take ${P(r, c)} from the queue. ${k === 0 ? 'It is part of the first island, so d = 0.' : 'It is water flipped at distance ' + k + ', so d = ' + k + '.'} Look at its four neighbours.`, show(), [['r', r], ['c', c], ['d', k]]);
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || g[nr][nc] === 2) continue;
        hit = [nr, nc];
        const v = [['r', r], ['c', c], ['d', k], ['nr', nr], ['nc', nc]];
        if (g[nr][nc] === 1) {
          s(19, `${P(nr, nc)} is land that was never painted, so it is the second island. The way here crossed ${plural(k, 'water cell')}. Return ${k}.`, show(), v, { end: true, ask: { q: `${P(nr, nc)} is land of the second island. It is touched from ${P(r, c)}, which has d = ${k}. What is returned?`, right: String(k), wrong: [String(k + 1), String(k + 2)] } });
          F.res = k; return F;
        }
        g[nr][nc] = 2; dOf[nr][nc] = k + 1; queue.push([nr, nc, k + 1]);
        const ask = asked++ < 2 ? { ask: { q: `${P(nr, nc)} is water. It is reached from ${P(r, c)}, which has d = ${k}. Which distance is pushed with it?`, right: String(k + 1), wrong: others(k + 1, [k, k + 2]) } } : {};
        s(21, `${P(nr, nc)} is water. Paint it 2 and push it with distance ${k} + 1 = ${k + 1}.`, show(), v, ask);
      }
    }
    cur = null; hit = null;
    s(24, 'The queue is empty and no second island was touched. Return −1. A valid input never gets here.', show(), [], { end: true });
    F.res = -1; return F;
  },
});

DSA.problem({
  num: 1091,
  full: {
    text: [
      'You get a square grid. A cell with 0 is free and a cell with 1 is blocked. Find a path from the top left corner to the bottom right corner.',
      ['The path uses only free cells. The first and the last cell must be free too.', 'From a cell you may step to any of the 8 cells around it: left, right, up, down and the four diagonals.', 'A diagonal step is allowed even when the cells on both sides of it are blocked.'],
      'The length of a path is the number of its cells, with the first and the last cell included. Return the length of a shortest path. If there is no path, return −1.',
    ],
    input: [['grid', 'number[][]', 'the cells, one inner array per row; 0 is free and 1 is blocked']],
    output: ['number', 'the number of cells on a shortest path, or −1'],
    limits: ['1 ≤ n ≤ 100, where n is the number of rows and of columns', 'Every cell is 0 or 1.'],
    fits: d => d.grid.length >= 1 && d.grid.length <= 100 && d.grid.every(r => r.length === d.grid.length && r.every(v => v === 0 || v === 1)),
    notes: [
      'The path [0, 0], [0, 1], [1, 2], [2, 2] has 4 cells. A path with 3 cells would need the middle cell, and that one is blocked.',
      'The path [0, 0], [1, 0], [2, 1], [3, 2], [3, 3] has 5 cells. Only the straight diagonal has 4 cells, but [1, 1] is blocked.',
      'All three cells around the start are blocked, so you cannot leave it. The answer is −1.',
    ],
  },
  ask: 'In a square grid, 0 is a free cell and 1 is blocked. Find the shortest path of free cells from the top-left corner to the bottom-right corner. You may step in all eight directions. Return the number of cells on the path, or −1.',
  signals: ['The shortest path in a grid where every step costs the same.', 'Eight directions, and the answer counts cells, not steps.'],
  hints: ['Every step costs the same. Which search reaches cells in order of distance from the start?', 'BFS from the top-left cell. A cell gets its distance the first time it is reached, and that distance is final.', 'Store the path length in a dist grid, starting with 1 at the top-left. For each cell from the queue, give every free, unreached neighbour of the eight dist + 1.'],
  idea: 'A cell with dist d adds cells with d + 1 at the end of the queue. So cells leave the queue in order of distance. When a cell is reached for the first time, no shorter way to it exists. The dist grid also works as the visited marks, because 0 means not reached yet.',
  steps: ['If the start or the goal is blocked, return −1.', 'Set dist of the start to 1, because the path length counts cells. Put the start in the queue.', 'Take a cell from the queue. If it is the goal, return its dist.', 'Look at all eight neighbours. Skip one that is outside, blocked or already reached.', 'Give each other neighbour dist + 1 and add it to the queue.', 'If the queue runs empty, return −1.'],
  key: 'All steps cost the same, so go level by level, in eight directions.',
  recap: ['Start or goal is blocked: return −1.', 'Start with length 1: the path counts cells, not steps.', 'Look at all eight neighbours: free cells without a length get one more than this cell.', 'Goal is reached: return its length. Queue is empty: return −1.'],
  cx: 'O(n²) time: each of the n² cells enters the queue at most once and looks at eight neighbours. O(n²) space: the dist grid and the queue. n is the number of rows.',
  traps: ['Counting steps, not cells. The start cell itself counts as 1, so a count from 0 gives a result that is one too small.', 'Not checking the start cell. The loop tests only the cells it adds, so the path would begin on a blocked cell.', 'Marking a cell when it leaves the queue, not when it enters. The result stays right, but on an empty 100 × 100 grid the queue passes 5 million entries at length 14.', 'Using only four directions. Example 1 then gives 5, but the answer is 4.'],
  follow: 'If asked to save memory, write the distance into the grid itself. For a faster search on a big grid, name A* with the larger of the row gap and the column gap as the estimate.',
  fn: 'shortestPathBinaryMatrix',
  code: [
    'function shortestPathBinaryMatrix(grid) {',
    '  const n = grid.length;',
    '  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;',
    '  const dist = grid.map(row => row.map(() => 0));   // 0 = not reached yet',
    '  dist[0][0] = 1;                                   // the path length counts cells',
    '  const queue = [[0, 0]];',
    '  for (let head = 0; head < queue.length; head++) {',
    '    const [r, c] = queue[head];',
    '    if (r === n - 1 && c === n - 1) return dist[r][c];',
    '    for (let dr = -1; dr <= 1; dr++) {',
    '      for (let dc = -1; dc <= 1; dc++) {',
    '        const nr = r + dr, nc = c + dc;',
    '        if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue;',
    '        if (grid[nr][nc] === 1 || dist[nr][nc] !== 0) continue;',
    '        dist[nr][nc] = dist[r][c] + 1;',
    '        queue.push([nr, nc]);',
    '      }',
    '    }',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.grid),
  presets: [{ grid: [[0, 0, 0], [1, 1, 0], [1, 1, 0]] }, { grid: [[0, 1, 0, 0], [0, 1, 0, 1], [0, 0, 1, 0], [1, 0, 0, 0]] }, { grid: [[0, 1, 0], [1, 1, 0], [0, 0, 0]] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 4), g = Array.from({ length: n }, () => Array.from({ length: n }, () => (Math.random() < 0.3 ? 1 : 0))); if (Math.random() < 0.9) { g[0][0] = 0; g[n - 1][n - 1] = 0; } return { grid: g }; },
  tests: [[{ grid: [[0, 1], [1, 0]] }, 2], [{ grid: [[0, 0, 0], [1, 1, 0], [1, 1, 0]] }, 4], [{ grid: [[1, 0, 0], [1, 1, 0], [1, 1, 0]] }, -1], [{ grid: [[0]] }, 1], [{ grid: [[0, 1, 0], [1, 1, 0], [0, 0, 0]] }, -1]],
  // Independent: no queue. Sweep the whole grid again and again, lowering each cell to its best neighbour + 1.
  brute: d => {
    const g = d.grid, n = g.length, best = g.map(r => r.map(() => Infinity));
    if (g[0][0] === 0) best[0][0] = 1;
    for (let changed = true; changed;) { changed = false; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { if (g[r][c] === 1) continue; for (let a = Math.max(0, r - 1); a <= Math.min(n - 1, r + 1); a++) for (let b = Math.max(0, c - 1); b <= Math.min(n - 1, c + 1); b++) if (best[a][b] + 1 < best[r][c]) { best[r][c] = best[a][b] + 1; changed = true; } } }
    return best[n - 1][n - 1] === Infinity ? -1 : best[n - 1][n - 1];
  },
  run(d) {
    const g = d.grid, n = g.length, F = [], s = rec(F), dist = g.map(r => r.map(() => 0)), queue = [];
    let head = 0, cur = null, hit = null, path = [], round = 0;
    const show = () => [
      cells('grid: ■ = blocked, number = cells on the shortest path to here', n, n, (r, c) => ({ v: g[r][c] === 1 ? '■' : dist[r][c] ? dist[r][c] : '·', c: path.some(p => at(p, r, c)) ? 'hit' : at(cur, r, c) ? 'on' : at(hit, r, c) ? 'hit' : g[r][c] === 1 ? 'out' : dist[r][c] ? 'pre' : '' })),
      L('queue', queue.slice(head).map(([r, c]) => P(r, c)), 'queue')];
    if (g[0][0] === 1 || g[n - 1][n - 1] === 1) { s(3, `${g[0][0] === 1 ? 'The start cell (0, 0)' : 'The goal cell ' + P(n - 1, n - 1)} is blocked, so no path exists. Return −1.`, show(), [], { end: true }); F.res = -1; return F; }
    dist[0][0] = 1; queue.push([0, 0]);
    s(6, `The start (0, 0) gets dist 1, because the path length counts cells. It goes into the queue. The goal is ${P(n - 1, n - 1)}.`, show(), [['n', n]]);
    for (; head < queue.length; head++) {
      const [r, c] = queue[head]; cur = [r, c]; hit = null; round++;
      if (r === n - 1 && c === n - 1) {
        let p = [r, c]; path = [p];
        while (dist[p[0]][p[1]] > 1) { let prev = null; for (let a = p[0] - 1; a <= p[0] + 1 && !prev; a++) for (let b = p[1] - 1; b <= p[1] + 1 && !prev; b++) if (dist[a] && dist[a][b] === dist[p[0]][p[1]] - 1) prev = [a, b]; p = prev; path.push(p); }
        s(9, `${P(r, c)} is the goal. BFS reached it with dist ${dist[r][c]}, and no shorter path exists. Return ${dist[r][c]}. One such path is marked.`, show(), [['r', r], ['c', c]], { end: true });
        F.res = dist[r][c]; return F;
      }
      const fresh = [];
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const nr = r + dr, nc = c + dc; if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue; if (g[nr][nc] === 1 || dist[nr][nc] !== 0) continue; fresh.push([nr, nc]); }
      const ask = round <= 4 ? { ask: { q: `${P(r, c)} leaves the queue with dist ${dist[r][c]}. How many of its eight neighbours are free and not reached yet?`, right: String(fresh.length), wrong: others(fresh.length, [fresh.length + 1, fresh.length > 0 ? fresh.length - 1 : 3, fresh.length + 2]) } } : {};
      s(9, `Take ${P(r, c)} from the queue. Its dist is ${dist[r][c]}. It is not the goal, so look at its eight neighbours.`, show(), [['r', r], ['c', c]], ask);
      if (!fresh.length) s(14, `Every neighbour of ${P(r, c)} is outside, blocked or already reached. Nothing is added.`, show(), [['r', r], ['c', c]]);
      for (const [nr, nc] of fresh) {
        dist[nr][nc] = dist[r][c] + 1; queue.push([nr, nc]); hit = [nr, nc];
        s(16, `${P(nr, nc)} is free and new${nr !== r && nc !== c ? ', one diagonal step away' : ''}: dist = ${dist[r][c]} + 1 = ${dist[nr][nc]}. Add it to the queue.`, show(), [['r', r], ['c', c], ['nr', nr], ['nc', nc]]);
      }
    }
    cur = null; hit = null;
    s(20, `The queue is empty and the goal ${P(n - 1, n - 1)} was never reached. Return −1.`, show(), [], { end: true });
    F.res = -1; return F;
  },
});

DSA.problem({
  num: 1926,
  full: {
    text: [
      'You get a maze as a grid. A dot (.) is an open cell and a plus sign (+) is a wall. You stand on an open cell called entrance.',
      ['One step goes to the next cell on the left, right, above or below. You cannot walk into a wall or out of the maze.', 'An exit is an open cell in the first or last row or in the first or last column.', 'The entrance itself never counts as an exit, even when it lies on the border.'],
      'Return the smallest number of steps from the entrance to an exit. If you cannot reach any exit, return −1.',
    ],
    input: [['maze', 'string[][]', 'the cells, one inner array per row; the examples write each row as one string'], ['entrance', 'number[]', 'your start cell as [row, column], both counted from 0']],
    output: ['number', 'the steps to the nearest exit, or −1'],
    limits: ['1 ≤ number of rows, number of columns ≤ 100', 'Every cell is "." or "+".', 'entrance lies inside the maze and is an open cell.'],
    fits: d => { const m = d.maze, [r, c] = d.entrance; return m.length >= 1 && m.length <= 100 && m[0].length >= 1 && m[0].length <= 100 && m.every(x => x.length === m[0].length && /^[.+]+$/.test(x)) && d.entrance.length === 2 && r >= 0 && r < m.length && c >= 0 && c < m[0].length && m[r][c] === '.'; },
    notes: [
      'Go 2 steps right, 2 steps down and 1 step right. You reach [3, 4] in the last column, the only exit, after 5 steps.',
      'The open cell above the entrance lies in the first row, so it is an exit 1 step away. The exit at [1, 0] is 2 steps away.',
      'The entrance [1, 0] is on the border but does not count. The other end of the row, [1, 2], is an exit and 2 steps away.',
    ],
  },
  ask: 'A maze has open cells and walls. You start at a given open cell and move up, down, left or right. An exit is an open cell on the border, but not your start cell. Return the fewest steps to an exit, or −1.',
  signals: ['The nearest of many possible targets in a grid, with steps of equal cost.', 'A target is known by a test on the cell, here: it lies on the border.'],
  hints: ['There are many exits, and you want the nearest one. Do you need one search per exit?', 'One BFS from the start is enough. It reaches cells in order of distance, so the first exit it meets is the nearest.', 'Mark the start as visited before the loop, so it never counts as an exit. Go level by level and return the level number when a new open cell lies on the border.'],
  idea: 'A cell that is k + 1 steps away lies beside a cell that is k steps away. So round k + 1 finds it, and no earlier round can. The first border cell that is found is therefore the nearest exit, and the number of the round is the answer. The start is marked before the search, so it is never tested as an exit.',
  steps: ['Turn the start cell into a wall. That marks it as visited.', 'The first level holds only the start, and steps is 0.', 'For each round, add 1 to steps and look at the neighbours of every cell in the level.', 'Skip a neighbour that is outside or a wall.', 'If an open neighbour lies on the border, return steps.', 'Otherwise turn it into a wall and add it to the next level.', 'If a level is empty, return −1.'],
  key: 'Go level by level from the entrance. The first border cell is the nearest exit.',
  recap: ['Mark the entrance as visited: it does not count as an exit.', 'Each level is one step: look at the four neighbours of every cell.', 'Open cell on the border: return the number of steps.', 'Other open cell: mark it at once and add it to the next level.', 'No level left: return −1.'],
  cx: 'O(rows × columns) time: each cell is added to a level at most once and looks at four neighbours. O(rows × columns) space: in a maze with many branches, one level can hold a large part of the cells.',
  traps: ['Testing for an exit when a cell is taken from the level. The start is the first cell taken, so a start on the border returns 0.', 'Not marking the start. The search can step back onto it in round 2 and take it for an exit.', 'Marking a cell when it is taken from the level, not when it is found. The answer stays right, but cells are added many times. In an open maze the level almost doubles in every round.'],
  follow: 'What if the maze must stay unchanged? Keep a separate visited grid. What if you need the answer for every inner cell? Start one BFS from all exits together: each inner cell then gets the distance to its nearest exit.',
  fn: 'nearestExit',
  code: [
    'function nearestExit(maze, entrance) {',
    '  const rows = maze.length, cols = maze[0].length;',
    '  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];',
    '  let level = [entrance], steps = 0;',
    "  maze[entrance[0]][entrance[1]] = '+';      // a visited cell becomes a wall",
    '  while (level.length) {',
    '    steps++;                                 // cells found in this round are this far',
    '    const next = [];',
    '    for (const [r, c] of level) {',
    '      for (const [dr, dc] of dirs) {',
    '        const nr = r + dr, nc = c + dc;',
    '        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;',
    "        if (maze[nr][nc] === '+') continue;  // wall or visited",
    '        if (nr === 0 || nc === 0 || nr === rows - 1 || nc === cols - 1) return steps;',
    "        maze[nr][nc] = '+';",
    '        next.push([nr, nc]);',
    '      }',
    '    }',
    '    level = next;',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.maze.map(row => row.split('')), d.entrance.slice()),
  presets: [{ maze: ['+++++', '+...+', '+.+.+', '+.+..', '+++++'], entrance: [1, 1] }, { maze: ['++.+', '...+', '+++.'], entrance: [1, 2] }, { maze: ['+++', '...', '+++'], entrance: [1, 0] }],
  gen: () => { const rows = 1 + Math.floor(Math.random() * 4), cols = 1 + Math.floor(Math.random() * 5), g = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (Math.random() < 0.35 ? '+' : '.'))), e = [Math.floor(Math.random() * rows), Math.floor(Math.random() * cols)]; g[e[0]][e[1]] = '.'; return { maze: g.map(r => r.join('')), entrance: e }; },
  tests: [[{ maze: ['++.+', '...+', '+++.'], entrance: [1, 2] }, 1], [{ maze: ['+++', '...', '+++'], entrance: [1, 0] }, 2], [{ maze: ['.+'], entrance: [0, 0] }, -1], [{ maze: ['.'], entrance: [0, 0] }, -1], [{ maze: ['+++++', '+...+', '+.+.+', '+.+..', '+++++'], entrance: [1, 1] }, 5]],
  // Independent: no queue. Sweep the grid until no distance improves, then take the best border cell.
  brute: d => {
    const m = d.maze, rows = m.length, cols = m[0].length, [er, ec] = d.entrance, best = m.map(r => r.split('').map(() => Infinity));
    best[er][ec] = 0;
    for (let changed = true; changed;) { changed = false; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (m[r][c] === '+') continue; [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].forEach(([a, b]) => { if (best[a] !== undefined && best[a][b] !== undefined && best[a][b] + 1 < best[r][c]) { best[r][c] = best[a][b] + 1; changed = true; } }); } }
    let out = Infinity;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if ((r === 0 || c === 0 || r === rows - 1 || c === cols - 1) && !(r === er && c === ec)) out = Math.min(out, best[r][c]);
    return out === Infinity ? -1 : out;
  },
  run(d) {
    const orig = d.maze.map(row => row.split('')), maze = orig.map(r => r.slice()), [er, ec] = d.entrance, rows = maze.length, cols = maze[0].length;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]], F = [], s = rec(F), seen = maze.map(r => r.map(() => -1));
    let level = [[er, ec]], next = [], steps = 0, cur = null, hit = null, asked = 0;
    const show = () => [
      cells('maze: + = wall, E = start, number = steps to that cell', rows, cols, (r, c) => ({ v: r === er && c === ec ? 'E' : orig[r][c] === '+' ? '+' : seen[r][c] >= 0 ? seen[r][c] : '·', c: at(cur, r, c) ? 'on' : at(hit, r, c) ? 'hit' : orig[r][c] === '+' ? 'out' : seen[r][c] >= 0 ? 'pre' : '' })),
      L('level', level.map(([r, c]) => P(r, c))), L('next', next.map(([r, c]) => P(r, c)))];
    const vars = () => [['steps', steps]].concat(cur ? [['r', cur[0]], ['c', cur[1]]] : []);
    maze[er][ec] = '+'; seen[er][ec] = 0;
    s(5, `The first level holds only the start ${P(er, ec)}. It is turned into a wall, so the search never comes back to it or counts it as an exit.`, show(), vars());
    while (level.length) {
      steps++; next = []; cur = null; hit = null;
      s(7, `A new round: steps = ${steps}. Every new cell found from this level is ${plural(steps, 'step')} from the start.`, show(), vars());
      for (const [r, c] of level) {
        cur = [r, c]; hit = null; let any = false;
        s(9, `Take ${P(r, c)} from the level and look at its four neighbours.`, show(), vars());
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
          if (maze[nr][nc] === '+') continue;
          any = true; hit = [nr, nc];
          const edge = nr === 0 || nc === 0 || nr === rows - 1 || nc === cols - 1;
          const yn = ['Yes: it lies on the border', 'No: it is inside the maze'];
          const ask = edge || asked++ < 4 ? { ask: { q: `${P(nr, nc)} is open and not visited. The maze has ${plural(rows, 'row')} and ${plural(cols, 'column')}. Is this cell an exit?`, right: yn[edge ? 0 : 1], wrong: [yn[edge ? 1 : 0]] } } : {};
          if (edge) { seen[nr][nc] = steps; s(14, `${P(nr, nc)} is open and lies on the border, so it is an exit. It is ${plural(steps, 'step')} from the start.`, show(), vars().concat([['nr', nr], ['nc', nc]]), ask);
            s(14, `Return ${steps}. ${steps > 1 ? 'An exit with fewer steps would have been found in an earlier round.' : 'No exit can be nearer than one step.'}`, show(), vars().concat([['nr', nr], ['nc', nc]]), { end: true }); F.res = steps; return F; }
          maze[nr][nc] = '+'; seen[nr][nc] = steps; next.push([nr, nc]);
          s(16, `${P(nr, nc)} is open but not on the border. Turn it into a wall and add it to next.`, show(), vars().concat([['nr', nr], ['nc', nc]]), ask);
        }
        if (!any) s(13, `Every neighbour of ${P(r, c)} is outside, a wall or already visited. Nothing is added.`, show(), vars());
      }
      level = next; next = []; cur = null; hit = null;
      s(19, level.length ? `The level is done. The ${plural(level.length, 'cell')} found ${level.length === 1 ? 'becomes' : 'become'} the new level.` : 'The level is done and nothing new was found. The new level is empty, so the loop stops.', show(), vars());
    }
    s(21, 'Every cell that can be reached was visited and none was an exit. Return −1.', show(), [], { end: true });
    F.res = -1; return F;
  },
});
})();
