// Full lessons for js/problems/new-4.js: the middle of a tree, a game for two players, and a stack that knows its counts.
(() => {
// ---------- 310 ----------
// Example 1. The places are chosen by hand; node 3 is the middle.
const AT = [[0, 0.1], [0.25, 0.5], [0, 0.95], [0.55, 0.5], [0.78, 0.5], [1, 0.5], [0.72, 0.05]], LINKS = [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [3, 6]];
const HIGH = [4, 3, 4, 2, 3, 4, 3];   // the height of the whole tree with this node as the root
// cls: { class: [nodes] }; lab: node -> text; gone: removed nodes
const seven = (label, cls = {}, lab = () => '', gone = []) => GR(label, AT.map(([x, y], i) => ({ id: i, v: i, x, y, c: gone.includes(i) ? 'out' : Object.keys(cls).find(k => cls[k].includes(i)) || '', lab: gone.includes(i) ? '' : lab(i) })), LINKS.map(([a, b]) => ({ a, b, c: gone.includes(a) || gone.includes(b) ? 'pre' : '' })));
const AT2 = [[0, 0.1], [0.33, 0.5], [0.67, 0.5], [1, 0.5], [0, 0.95]];
const five = (label, cls, lab, gone) => GR(label, AT2.map(([x, y], i) => ({ id: i, v: i, x, y, c: gone.includes(i) ? 'out' : cls(i), lab: gone.includes(i) ? '' : lab(i) })), [[0, 1], [1, 2], [2, 3], [1, 4]].map(([a, b]) => ({ a, b, c: gone.includes(a) || gone.includes(b) ? 'pre' : '' })));
const path3 = (label, cls) => GR(label, ['a', 'b', 'c'].map((v, i) => ({ id: i, v, x: i / 2, y: 0.4, c: cls(i), lab: '' })), [{ a: 0, b: 1, c: '' }, { a: 1, b: 2, c: '' }]);
const START = ['function findMinHeightTrees(n, edges) {', '  if (n === 1) return [0];', '  const near = Array.from({ length: n }, () => new Set());', '  for (const [a, b] of edges) { near[a].add(b); near[b].add(a); }'];

DSA.lesson(310, {
  pic: d => [d.n === 7 ? seven('the tree', {}) : L('edges', d.edges.map(e => e.join(' – ')))],
  hand: {
    ask: 'Which node must be the root, so that the farthest node is as near as possible?',
    why: 'From 3, the nodes 0, 2 and 5 are two edges away, and nothing is farther. Every other node has some node at three or more edges.',
    wrong: [
      [[1], '1 has three neighbours, just like 3. But from 1 down to 5 there are three edges, over 3 and 4.'],
      [[1, 3, 4], 'These are all nodes that are not leaves. From 1 and from 4 the longest way has three edges, from 3 only two.'],
      [[2], 'This is the smallest height itself. The task asks for the roots that give it.'],
    ],
  },
  ideas: [
    {
      name: 'Try every root', cx: ['O(n²)', 'O(n)'],
      say: 'Take each node as the root. Walk outwards level by level and count the levels: that is the height. Keep the roots with the smallest one.',
      code: ['function findMinHeightTrees(n, edges) {', '  const near = Array.from({ length: n }, () => []);', '  for (const [a, b] of edges) { near[a].push(b); near[b].push(a); }', '  let low = Infinity, best = [];', '  for (let root = 0; root < n; root++) {', '    const seen = new Set([root]);', '    let level = [root], height = -1;', '    while (level.length) {', '      const next = [];', '      for (const u of level)', '        for (const v of near[u]) if (!seen.has(v)) { seen.add(v); next.push(v); }', '      level = next;', '      height++;', '    }', '    if (height < low) { low = height; best = []; }', '    if (height === low) best.push(root);', '  }', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'Every root needs a walk over the whole tree. With 20,000 nodes that is 400 million visits. Most of these roots stand at the edge of the tree and never had a chance.' },
      learn: 'Do not measure all roots. Find out which nodes can never be the best root, and drop them.',
    },
    {
      name: 'Drop leaf by leaf', cx: ['O(n)', 'O(n)'],
      say: 'The nodes at the outside are the leaves. Put them in a queue. Remove one leaf at a time, add new leaves at the end, and stop at two nodes.',
      code: [...START, '  const queue = [];', '  for (let i = 0; i < n; i++) if (near[i].size === 1) queue.push(i);', '  for (let left = n; left > 2; left--) {', '    const leaf = queue.shift(), [inner] = near[leaf];', '    near[inner].delete(leaf);', '    if (near[inner].size === 1) queue.push(inner);', '  }', '  return queue;', '}'],
      fails: { d: { n: 7, edges: LINKS }, why: 'The code drops 0, 2, 5, 6 and then 1. Two nodes are left, 3 and 4, so it stops. But 4 became a leaf in the same round as 1. It should have gone too: as a root it gives height 3, not 2.' },
      learn: 'Leaves that are leaves at the same time must go at the same time. So count in whole layers.',
    },
  ],
  best: { name: 'Peel whole layers', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'nodes', n: [10, 1000, 20000] },
  see: () => [
    { ask: { q: 'Node 5 is a leaf, and 4 is its only neighbour. Which nodes are farther away from 4 than from 5?', right: 'Only 5 itself', wrong: ['0 and 2, at the other end', 'None'], show: [seven('compare 5 with its neighbour 4', { on: [5], sel: [4] })] },
      note: 'Every way out of 5 begins with the step to 4. So 4 is one step closer to all the others. Only 5 itself is farther, and just one step. The largest number falls from 4 to 3. So with three or more nodes, the neighbour is always the better root.',
      panels: [seven('green: one step nearer to 4 than to 5', { on: [5], sel: [4], hit: [0, 1, 2, 3, 6] }), G('steps to each node', [[4, 3, 4, 2, 1, 0, 3], [3, 2, 3, 1, 0, 1, 2]].map((r, k) => r.map(v => ({ v, c: v === (k ? 3 : 4) ? 'bad' : '' }))), { rh: ['from 5', 'from 4'], ch: ['0', '1', '2', '3', '4', '5', '6'] })] },
    { note: 'This holds for every leaf, so 0, 2, 5 and 6 are all out. The number h under a node is the height of the tree with this node as the root. Each leaf has one more than its neighbour. We still need a reason why we may forget the leaves when we compare the other nodes.', panels: [seven('h = height with this root', { bad: [0, 2, 5, 6] }, i => 'h=' + HIGH[i])] },
    { ask: { q: 'Now remove all four leaves. In the small tree that is left, how high is the tree with root 3?', right: '1', wrong: ['2, as before', '0'] },
      note: 'For the nodes 1, 3 and 4, h was 3, 2 and 3. Now it is 2, 1 and 2: exactly 1 less. The reason: the farthest node of any root is a leaf, and all leaves are gone. The node just before it is still there. So the best root of the small tree is the best of all.', panels: [seven('the rest, with its own heights', { sel: [1, 3, 4] }, i => 'h=' + (HIGH[i] - 1), [0, 2, 5, 6])] },
    { ask: { q: '1 and 4 are leaves of the small tree. What goes wrong if we remove 1 now and then compare 3 with 4?', right: '3 and 4 look equal', wrong: ['4 looks better than 3', 'Nothing, the order never matters'] },
      note: 'The longest way from 4 went to 1, and it was cut. The way from 3 to 4 was not. So h fell from 2 to 1 for node 4 and stayed 1 for node 3. The comparison is not fair any more. Only a full layer takes one step away from every node.', panels: [seven('only 1 was removed: a false tie', { bad: [3, 4] }, () => 'h=1', [0, 1, 2, 5, 6])] },
    { note: 'So 1 and 4 go together, in one round. Node 3 is left alone, and it is the answer. Removing 1 left 3 with one neighbour, so 3 was noted for the next layer at that moment. Then 4 went as well, and 3 has no neighbour now. That is fine, because nothing more is removed.', panels: [seven('two layers are gone', { hit: [3] }, () => '', [0, 1, 2, 4, 5, 6])] },
    { ask: { q: 'Another tree. Its leaves 0, 3 and 4 are gone, and 1 and 2 are left. What is right now?', right: 'Stop: both are best roots', wrong: ['Remove both: they are leaves', 'Keep only 1: it had more neighbours'], show: [five('two nodes are left', i => 'sel', () => '', [0, 3, 4])] },
      note: 'With only two nodes, neither is better: each has the other one at distance 1. The rule from the first picture needs a third node. In the whole tree both give height 2. So the loop must stop at two nodes.', panels: [five('h in the whole tree', i => (i === 1 || i === 2 ? 'hit' : ''), i => 'h=' + [3, 2, 2, 3, 3][i], [])] },
    { ask: { q: 'Say three nodes are left. Can all three be best roots?', right: 'Never: one of them is in the middle', wrong: ['Only if all three have the same height', 'Always, when their number is odd'], show: [path3('three nodes in a tree', () => 'sel')] },
      note: 'Three nodes in a tree always form a path, so one more round leaves only b. In a larger tree, some node must join the others together. It has two or more neighbours, so it survives the round. Every round removes something, but never everything. So we end with one or two nodes.', panels: [path3('a and c go, b stays', i => (i === 1 ? 'hit' : 'bad'))] },
  ],
  parts: [
    { name: 'One node', lines: [2, 2], what: 'For n = 1, return node 0 at once.', why: 'This node has no neighbour. The search for nodes with one neighbour would not find it.' },
    { name: 'Neighbours', lines: [3, 4], what: 'Keep a set for each node, and write every edge into both sets.', why: 'We must cut a leaf off quickly and ask how many neighbours are left. A set does both in one step.' },
    { name: 'The first layer', lines: [5, 6], what: 'Collect all nodes with exactly one neighbour. left counts the nodes that are still in the tree.', why: 'These are the leaves of the whole tree.' },
    { name: 'One round', lines: [7, 9], what: 'While more than 2 nodes are left, take the whole layer off the count.', why: 'With one or two nodes left, no node is better than another one.' },
    { name: 'Cut the leaves off', lines: [10, 13], what: 'Remove each leaf from its neighbour. If the neighbour now has one neighbour left, note it for the next layer.', why: 'It became a leaf, but it belongs to the next round. Its height must be compared after this layer is gone.' },
    { name: 'Next layer or answer', lines: [15, 17], what: 'The new leaves become the current layer. After the loop, return this layer.', why: 'When the loop ends, the layer holds exactly the nodes that are left.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which tree needs its own answer before the loop?', wrong: ['if (n === 1) return [];', 'if (n <= 2) return [0];'], why: ['The tree has one node, and this node is a root of height 0. The answer cannot be empty.', 'With two nodes, both roots give height 1. So node 1 is missing in the answer.'] },
      { line: 7, q: 'How long do we go on peeling?', wrong: ['while (left > 1) {', 'while (leaves.length > 2) {'], why: ['Two middle nodes would lose each other in one more round. The code crashes at the second one, because it has no neighbour to read.', 'This counts the leaves, not the nodes that are left. A long path has only two leaves, so the loop never starts and both ends are returned.'] },
      { line: 13, q: 'When does the neighbour go into the next layer?', wrong: ['if (near[inner].size <= 1) next.push(inner);', 'next.push(inner);'], why: ['The last middle node falls from 1 to 0 neighbours in the same round. It is then collected twice, and the answer holds it twice.', 'A node with two or more neighbours is not a leaf yet. It would be removed too early, and once for each of its leaves.'] },
    ],
  },
  say: [
    'A leaf is never the best root, because its neighbour is one step closer to every other node. So I can remove the leaves.',
    'I remove a whole layer at once. Then every height falls by exactly one, and the best roots stay the same.',
    'I repeat this while more than two nodes are left. The one or two nodes at the end are the middle of the tree.',
    'One node alone has no leaf, so I return it at the start.',
    'Each node and each edge is removed at most once. That is O(n) time and O(n) space.',
  ],
});

// ---------- 877 ----------
const lead = p => { const n = p.length, t = p.map(() => Array(n).fill(0)); for (let i = n - 1; i >= 0; i--) { t[i][i] = p[i]; for (let j = i + 1; j < n; j++) t[i][j] = Math.max(p[i] - t[i + 1][j], p[j] - t[i][j - 1]); } return t; };
const minus = v => String(v).replace('-', '−');
const P4 = [3, 9, 1, 2];
const row = (label, p, i, j, cls = {}) => A(label, p, { cls: x => cls[x] || (x < i || x > j ? 'out' : ''), ptrs: i === j ? [{ n: 'i = j', i, c: 'p1' }] : [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] });
// known(i, j): is this value there already? cls and text: { 'i,j': ... }
const table = (label, p, known, cls = {}, text = {}) => G(label, lead(p).map((r, i) => r.map((v, j) => ({ v: text[`${i},${j}`] || (i > j ? '' : known(i, j) ? minus(v) : '·'), c: cls[`${i},${j}`] || (i > j ? 'out' : '') }))), { rh: p.map((v, i) => `${i}: ${v}`), ch: p.map((v, i) => `${i}: ${v}`) });
const places = (label, p, cls) => A(label, p, { cls });

DSA.lesson(877, {
  hand: {
    ask: 'The piles are 3, 9, 1, 2, and both play their best. By how much does the first player lead at the end?',
    why: 'Take the 2 first. Then 3, 9, 1 are left. The other player must take the 3 or the 1, and you get the 9. That is 11 against 4.',
    wrong: [
      [-5, 'Here everybody takes the larger end: 3, then 9, 2 and 1. But the first 3 opens the way to the 9.'],
      [11, 'These are the stones of the first player. The lead is what is left after you subtract the 4 stones of the second player.'],
      [3, 'This would be 9 against 6. The first player cannot be stopped from getting the 9 and the 2 together.'],
    ],
  },
  ideas: [
    {
      name: 'Take the larger end', cx: ['O(n)', 'O(1)'],
      say: 'Put one pointer at each end. The player to move takes the larger of the two piles. Add it for the first player and subtract it for the second.',
      code: ['function stoneGame(piles) {', '  let l = 0, r = piles.length - 1, lead = 0, sign = 1;', '  while (l <= r) {', '    const take = piles[l] > piles[r] ? piles[l++] : piles[r--];', '    lead += sign * take;', '    sign = -sign;', '  }', '  return lead;', '}'],
      fails: { d: { piles: P4 }, why: 'The first player takes the 3, because it is larger than 2. Now the 9 stands at the end, and the other player takes it. The small 2 was the better move. It leaves 3, 9, 1, and there the other player has to open the way.' },
      learn: 'A move is worth its stones and also what it leaves for the other player. So we must look at the rest.',
    },
    {
      name: 'Play every game', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Try both moves at every turn. The function returns the lead of the first player. On their own turn they take the larger result, and the second player takes the smaller one.',
      code: ['function stoneGame(piles) {', '  const play = (i, j, first) => {', '    if (i > j) return 0;', '    const left = play(i + 1, j, !first), right = play(i, j - 1, !first);', '    if (first) return Math.max(left + piles[i], right + piles[j]);', '    return Math.min(left - piles[i], right - piles[j]);', '  };', '  return play(0, piles.length - 1, true);', '}'],
      slow: { steps: n => 2 ** n, why: 'Each turn doubles the number of games. But left and then right leaves the same piles as right and then left. So the same rests are played again and again.' },
      learn: 'What is left is always one part of the row, fixed by its two ends. Store one number for each part.',
    },
  ],
  best: { name: 'A table of leads', cx: ['O(n²)', 'O(n²)'], steps: n => n * n / 2 },
  sizes: { of: 'piles', n: [10, 20, 500] },
  see: () => [
    { note: 'Row i and column j stand for the piles from i to j. The cell holds the lead of the player whose turn it is. That is own stones minus the stones of the other, only on this part. For 3 and 9, this player takes the 9, and the other one gets the 3. The lead is 6.', panels: [row('the part from i = 0 to j = 1', P4, 0, 1, { 0: 'sel', 1: 'on' }), table('dp[i][j]: one cell per part', P4, () => false, { '0,1': 'on', '0,3': 'hit' }, { '0,1': '6', '0,3': '?' })] },
    { ask: { q: 'Now the second player has the turn, and the same part 3, 9 is left. What does the cell hold?', right: '6 again', wrong: ['−6, because the first player falls behind', 'It depends on the stones taken before'] },
      note: 'The second player has the same two moves and also wants to get ahead. So the best lead on this part is 6 for anybody who has the turn. We do not need "first" or "second" in the table. Stones from earlier turns do not change which move is best now.', panels: [row('6 for the player to move, first or second', P4, 0, 1, { 0: 'sel', 1: 'on' })] },
    { ask: { q: 'Now the whole row. You take the 3 on the left. On the rest 9, 1, 2 the player to move leads by 8. What is your lead over the whole row?', right: '−5', wrong: ['11', '5'], show: [row('you take pile 0', P4, 0, 3, { 0: 'on', 1: 'sel', 2: 'sel', 3: 'sel' })] },
      note: 'After your move it is the turn of the other player. So the 8 is the lead of the other player over you. You have 3 from this move, and then you fall behind by 8: 3 − 8 = −5. This is why the rest is subtracted. A plus would mean that you also play the rest yourself.', panels: [row('take the 3: 3 − 8 = −5', P4, 0, 3, { 0: 'on', 1: 'bad', 2: 'bad', 3: 'bad' })] },
    { ask: { q: 'Or you take the 2 on the right. On the rest 3, 9, 1 the player to move has the lead −5. What is your lead now?', right: '7', wrong: ['−3', '−7'] },
      note: 'A lead of −5 means that the player to move falls behind by 5. That is the other player, so you gain: 2 − (−5) = 7. Now compare the two moves, −5 and 7. You choose, so the cell gets the larger one. The smaller pile was the better move.', panels: [row('take the 2: 2 − (−5) = 7', P4, 0, 3, { 3: 'on', 0: 'hit', 1: 'hit', 2: 'hit' }), table('the cell reads below and on the left', P4, (i, j) => i === 1 && j === 3 || i === 0 && j === 2, { '0,3': 'on', '1,3': 'sel', '0,2': 'sel' }, { '0,3': '7' })] },
    { ask: { q: 'A cell needs the cell below it and the one on its left. Which cells can we fill without reading any other?', right: 'The parts with one pile', wrong: ['The parts with two piles', 'The top row, from left to right'] },
      note: 'With one pile left, the player to move takes it, and the game is over. The lead is the whole pile. These cells form the diagonal. From there, go through the rows from the bottom to the top, each from left to right. Then the cell below and the cell on the left are always ready.', panels: [table('row 0 is next: rows 1 to 3 are ready', P4, (i, j) => i > 0 || j === 0, { '0,0': 'on', '1,1': 'pre', '2,2': 'pre', '3,3': 'pre' })] },
    { note: 'The full table. Look at the top row: 3, 6, −5, 7. The part 3, 9, 1 is bad for the player to move, because every move there opens the way to the 9. The cell for the whole row is at the top right. The first player leads by 7.', panels: [table('all parts of the row', P4, () => true, { '0,3': 'hit', '0,2': 'sel', '1,3': 'sel' })] },
    { ask: { q: 'LeetCode 877 always has an even number of piles. You take the 2 at place 3. The places 0 to 2 are left. Which places can the other player take from now?', right: 'Only even ones: 0 or 2', wrong: ['Only odd ones: 1', 'One even place and one odd place'], show: [places('you took place 3', P4, i => (i === 3 ? 'on' : i === 1 ? 'hit' : 'sel'))] },
      note: 'Say place 0 goes. Now one end is odd again, and you take it. This works on every turn, so you can get all odd places. If you begin with place 0, you get all even places in the same way. An odd total means that the two sums differ. Choose the larger one and win.', panels: [row('place 0 went too: the odd place 1 is free for you', P4, 1, 2, { 1: 'hit', 2: 'sel' }), places('odd places 9 + 2 = 11, even places 3 + 1 = 4', P4, i => (i % 2 ? 'hit' : 'sel'))] },
    { ask: { q: 'Three piles: 2, 7, 3. Both ends stand on even places. Who gets the 7?', right: 'The second player', wrong: ['The first player, as always', 'The one who took more stones before'], show: [places('an odd number of piles', [2, 7, 3], () => '')] },
      note: 'The first player must take an end, and then the 7 is open: the lead is −2. So "the first player always wins" is true only for an even number of piles and an odd total. On LeetCode 877, "return true" passes for this reason. The table gives the lead for every row.', panels: [table('piles 2, 7, 3: the first player loses by 2', [2, 7, 3], () => true, { '0,2': 'bad' })] },
  ],
  parts: [
    { name: 'The table', lines: [2, 3], what: 'One row for each first pile i, one column for each last pile j.', why: 'The two ends say everything about the rest of the game. The turn and the old scores are not needed.' },
    { name: 'One pile', lines: [4, 5], what: 'Go from the last row up to the first. The cell on the diagonal gets the size of its pile.', why: 'The player to move takes this pile, and nothing is left for the other one.' },
    { name: 'The two moves', lines: [6, 7], what: 'Move the end j to the right. Take pile i or pile j, subtract the lead on the rest, and keep the larger result.', why: 'The rest belongs to the other player first. The choice between the moves is yours.' },
    { name: 'Answer', lines: [10, 11], what: 'Return the cell in row 0 and the last column. On LeetCode 877, use the line in the comment: it returns true or false.', why: 'This cell stands for the whole row, with the first player to move. A lead above 0 means that this player wins.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'In which order do we fill the rows?', wrong: ['for (let i = 0; i < n; i++) {', 'for (let i = n - 1; i > 0; i--) {'], why: ['Row 0 then reads row 1 before it is filled. The lead of the other player is read as 0, so 5, 1 gives 5 and not 4.', 'Row 0 is never filled, and the answer stands there. The result is always 0.'] },
      { line: 5, q: 'One pile is left. What is the lead of the player to move?', wrong: ['dp[i][i] = 0;', 'dp[i][i] = -piles[i];'], why: ['The pile is not worth nothing: the player to move takes it. A single pile of 7 would give 0.', 'This thinks of the second player, who takes the last pile of an even row. But a cell is always seen from the player to move.'] },
      { line: 7, q: 'Which value does the cell get?', wrong: ['dp[i][j] = Math.max(piles[i] + dp[i + 1][j], piles[j] + dp[i][j - 1]);', 'dp[i][j] = Math.min(piles[i] - dp[i + 1][j], piles[j] - dp[i][j - 1]);'], why: ['The rest is the lead of the other player. With plus, all stones go to one side, and the result is the total.', 'The player to move chooses, and takes the better move. The smaller value belongs to the worse move.'] },
    ],
  },
  say: [
    'For each part of the row I store the lead of the player to move. Then I do not need to know who that is.',
    'The player takes the left or the right pile. After that the other one moves, so I subtract the lead on the rest and keep the better move.',
    'One pile alone gives its own size. I fill the rows from the bottom up, so both shorter parts are ready.',
    'That is O(n²) time and space, and one row would be enough.',
    'For an even number of piles and an odd total, the first player always wins, by taking all even or all odd places. The table works for any row.',
  ],
});

// ---------- 895 ----------
const said = ([m, v]) => (m === 'push' ? `push ${v}` : 'pop');
// rows: { count: [values] }, highest first; cls: { 'count,index': class }
const stacks = (label, rows, cls = {}) => { const ks = Object.keys(rows).map(Number).sort((a, b) => b - a), wide = Math.max(1, ...ks.map(k => rows[k].length)); return G(label, ks.map(k => Array.from({ length: wide }, (_, i) => (i < rows[k].length ? { v: rows[k][i], c: cls[`${k},${i}`] || '' } : { v: '', c: 'none' }))), { rh: ks.map(k => `count ${k}`) }); };
const copies = (label, vals, nums, cls = () => '') => G(label, [vals.map((v, i) => ({ v, c: cls(i) })), nums.map((v, i) => ({ v, c: cls(i) }))], { rh: ['value', 'copy no.'] });

DSA.lesson(895, {
  pic: d => [L('the calls, in this order', d.ops.map(said))],
  hand: {
    ask: 'What do these nine calls return? push returns nothing, which is shown as null.',
    why: '8 and 3 are inside twice, and the last 3 is above the last 8. So 3 leaves, then 8. Now all three values are inside once: the top is 5, and after it 3.',
    wrong: [
      [[null, null, null, null, null, 5, 3, 8, 3], 'This is a usual stack, which always takes the top. But 5 is inside only once, and 3 and 8 are inside twice.'],
      [[null, null, null, null, null, 8, 3, 8, 3], 'Here the oldest value wins each tie. The rule is the other way round: the one nearest to the top goes first.'],
      [[null, null, null, null, null, 3, 3, 8, 8], 'After the first pop, 3 is inside only once. 8 is inside twice, so it is next.'],
    ],
  },
  ideas: [
    {
      name: 'Count and search', cx: ['O(n) per pop', 'O(n)'],
      say: 'Keep all values in one array, and a count for each value. For a pop, find the highest count. Then walk down from the top to the first value that has it.',
      code: ['class FreqStack {', '  constructor() {', '    this.all = [];', '    this.count = new Map();', '  }', '  push(val) {', '    this.all.push(val);', '    this.count.set(val, (this.count.get(val) || 0) + 1);', '  }', '  pop() {', '    let most = 0, i = this.all.length - 1;', '    for (const c of this.count.values()) most = Math.max(most, c);', '    while (this.count.get(this.all[i]) < most) i--;', '    this.count.set(this.all[i], most - 1);', '    return this.all.splice(i, 1)[0];', '  }', '}'],
      slow: { steps: n => n * n / 4, why: 'It follows the rule word by word, so it is right. But take 10,000 pushes of different values and then 10,000 pops. Each pop looks at all 10,000 counts again.' },
      learn: 'Do not search at pop. Decide at push: this copy is the first, second or third one of its value, and that sets its turn.',
    },
    {
      name: 'A heap of copies', cx: ['O(log n) per call', 'O(n)'], uses: ['Heap'],
      say: 'Store the number of the copy and the time of the push with each copy. A heap lets the highest number out first. Among equal numbers, the latest push wins.',
      code: ['class FreqStack {', '  constructor() {', '    this.count = new Map();', '    this.time = 0;', '    this.heap = new Heap((x, y) => y.no - x.no || y.at - x.at);', '  }', '  push(val) {', '    const no = (this.count.get(val) || 0) + 1;', '    this.count.set(val, no);', '    this.heap.push({ val, no, at: this.time++ });', '  }', '  pop() {', '    const { val, no } = this.heap.pop();', '    this.count.set(val, no - 1);', '    return val;', '  }', '}'],
      but: 'O(log n), not O(1)',
      extra: 'This is a good interview answer, and fast enough. But each copy carries two more numbers. And the heap sorts what already comes in order: the time only grows, and a value gets its numbers one by one.',
      learn: 'Among copies with the same number, the last one in goes first. That is a stack, so use one stack per number.',
    },
  ],
  best: { name: 'One stack per count', cx: ['O(1) per call', 'O(n)'], steps: n => n },
  sizes: { of: 'calls', n: [10, 1000, 20000] },
  see: () => [
    { note: 'The five pushes of example 1, from bottom to top. Under each value is its copy number: is it the first or the second copy of this value? The number is set when the copy comes in, and it never changes. The second copy always leaves before the first one, because it is nearer to the top.', panels: [copies('inside after the five pushes', [8, 3, 8, 3, 5], [1, 1, 2, 2, 1])] },
    { ask: { q: 'We make one stack for each copy number. 8 was pushed twice. Where does 8 stand?', right: 'In stack 1 and in stack 2', wrong: ['Only in stack 2', 'Twice in stack 2'] },
      note: 'Each copy stands in the stack of its own number: the first 8 in stack 1, the second 8 in stack 2. So stack 2 holds every value that is inside at least twice. The highest stack holds exactly the values with the most copies. The variable max is its number, here 2.', panels: [stacks('left = bottom, right = top', { 1: [8, 3, 5], 2: [8, 3] }, { '1,0': 'on', '2,0': 'on' })] },
    { ask: { q: '8 and 3 are both inside twice. How does the top of stack 2 settle the tie?', right: 'The later second copy is on top', wrong: ['The larger value is on top', 'The value that came in first is on top'] },
      note: 'Stack 2 has the second copies in the order in which they came. For the values in the highest stack, this copy is also their newest one. So the top of the stack is the copy nearest to the top of the whole structure. Here that is 3. No comparison is needed.', panels: [copies('inside', [8, 3, 8, 3, 5], [1, 1, 2, 2, 1], i => (i === 3 ? 'bad' : i === 2 ? 'sel' : '')), stacks('pop takes the top of stack 2', { 1: [8, 3, 5], 2: [8, 3] }, { '2,1': 'bad', '2,0': 'sel' })] },
    { ask: { q: 'The second 3 is gone, and one 3 is still inside. What must we change in stack 1?', right: 'Nothing at all', wrong: ['Put a 3 on top of it', 'Take the 3 out of it'] },
      note: 'The first 3 was in stack 1 the whole time, below the 5, as in the real order. If the second push had moved it up to stack 2, this place would be lost now. So a push adds a copy and never moves one. We only lower the count of 3 to 1.', panels: [copies('inside', [8, 3, 8, 5], [1, 1, 2, 1], i => (i === 1 ? 'on' : '')), stacks('the 3 is still at its old place', { 1: [8, 3, 5], 2: [8] }, { '1,1': 'on' })] },
    { ask: { q: 'The next pop takes the 8, and stack 2 is empty. Where will the pop after that find its value?', right: 'In stack 1, for sure', wrong: ['We must search all lower stacks', 'Nowhere, all values are gone'] },
      note: 'The 8 that left was copy 2, so copy 1 is still inside, one stack lower. It is the same for every number c above 1: a value that leaves stack c still stands in stack c − 1. So max falls by one at most. While stack c is not empty, max stays.', panels: [stacks('max falls from 2 to 1', { 1: [8, 3, 5], 2: [] }, { '1,0': 'on' })] },
    { ask: { q: 'Two more pops take 5 and 3. Only one 8 is inside. Now 8 is pushed again. On which stack does it go?', right: 'Stack 2', wrong: ['Stack 1', 'Stack 3'], show: [stacks('before the push', { 1: [8] })] },
      note: '8 was pushed three times in total, but only one copy was inside. So the new one is the second copy. We know this because every pop lowered the count of its value. The number 2 is higher than max = 1, so max is 2 again, and stack 2 gets the 8.', panels: [stacks('after the push', { 1: [8], 2: [8] }, { '2,0': 'on' })] },
  ],
  parts: [
    { name: 'Three things to keep', lines: [2, 5], what: 'A count for each value, the list of stacks, and the highest count.', why: 'The count tells a push where to go. The highest count tells a pop where to look.' },
    { name: 'Count the new copy', lines: [7, 9], what: 'c is the number of this copy: one more than the copies inside now.', why: 'A value that is not in the map has 0 copies, so its first copy gets number 1.' },
    { name: 'Put it on its stack', lines: [10, 11], what: 'If c is a new highest count, open an empty stack for it. Then push the value on stack c.', why: 'c can be only one above max, so no stack is ever left out. Older copies are not touched.' },
    { name: 'Take the most frequent', lines: [13, 15], what: 'Pop from the highest stack, and lower the count of the value.', why: 'The value had max copies, so max − 1 are left. The top of the stack also settles the tie.' },
    { name: 'Go one lower', lines: [16, 17], what: 'If this stack is empty now, lower max by one. Return the value.', why: 'No value has max copies any more. If max was above 1, the popped value still stands in the stack below.' },
  ],
  build: {
    gaps: [
      { line: 11, q: 'Where does the new copy go?', wrong: ['this.stacks[this.max].push(val);', 'this.stacks[c].unshift(val);'], why: ['This always uses the highest stack. A value with one copy would then leave before values with two copies.', 'This puts the value at the bottom of the stack. In a tie, the oldest value would leave first.'] },
      { line: 15, q: 'One copy has left. What happens to the count of its value?', wrong: ['this.count.set(val, this.max);', 'this.count.delete(val);'], why: ['The count stays too high. The next push of this value goes one stack too high.', 'The older copies are still inside. The next push would count from 1 again and land in a stack that is too low.'] },
      { line: 16, q: 'When does the highest count fall?', wrong: ['this.max--;', 'if (this.count.get(val) === 0) this.max--;'], why: ['Another value may still have the same count. It must leave next, but nobody looks at its stack any more.', 'This asks about one value, but the stack decides. Push 1 twice and pop: stack 2 is empty, one copy of 1 is left, and max stays 2.'] },
    ],
  },
  say: [
    'When a value comes in, I know which copy it is: the first, the second and so on. I keep one stack for each of these numbers.',
    'A second copy goes on stack 2, and the first copy stays on stack 1. It will be needed when the second one has gone.',
    'pop takes the top of the highest stack. This value has the most copies, and in a tie it is the one nearest to the top.',
    'If this stack is empty then, the highest count falls by exactly one, because an older copy of the value is one stack lower.',
    'Every call is O(1), and each copy is stored once, so the space is O(n).',
  ],
});
})();
