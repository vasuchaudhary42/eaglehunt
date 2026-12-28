// Full lessons for js/problems/tree-3.js. See section 3d of the dsa-course skill.
(() => {
// Classes of a tree node: on (blue), sel (violet), r2 (orange), hit (green), pre (grey), out (faded), bad (red).
// A tree from its level list. c and l give a class and a small label by the value of a node.
const T = (label, lv, c = {}, l = {}) => { const t = buildTree(lv); return TR(label, t, i => c[t.nodes[i].v], i => l[t.nodes[i].v]); };
// The same class for several values: paint('sel', 1, 2) -> { 1: 'sel', 2: 'sel' }.
const paint = (c, ...vals) => Object.fromEntries(vals.map(v => [v, c]));
const vars = (label, o, c = {}) => G(label, [Object.keys(o).map(k => ({ v: o[k], c: c[k] || '' }))], { ch: Object.keys(o) });

// ---------- 1161 ----------
const TIE = [5, 2, 3, null, 4, 1, null, -6];

DSA.lesson(1161, {
  pic: d => [T('root', d.lv)],
  hand: {
    preset: 1,
    ask: 'Add up every level of this tree. Which number do we return?',
    why: 'The sums are 5, 2 + 3 = 5, 4 + 1 = 5 and −6. Three levels share the largest sum, so the smallest level number wins: 1.',
    wrong: [
      [3, 'Level 3 has the largest sum too. But levels 1 and 2 have the same sum, and the smallest number is asked for.'],
      [5, '5 is the largest sum. The task asks for the number of the level, not for its sum.'],
    ],
  },
  ideas: [
    {
      name: 'A number on each node', cx: ['O(n)', 'O(n)'],
      say: 'Put each node into a queue together with its level number. Add its value to the sum of that level. At the end, look for the largest sum.',
      code: ['function maxLevelSum(root) {', '  const q = [[root, 1]], sums = [];', '  for (const [node, level] of q) {', '    sums[level] = (sums[level] || 0) + node.val;', '    if (node.left) q.push([node.left, level + 1]);', '    if (node.right) q.push([node.right, level + 1]);', '  }', '  let best = 1, bestSum = 0;', '  sums.forEach((sum, level) => {', '    if (sum > bestSum) { bestSum = sum; best = level; }', '  });', '  return best;', '}'],
      fails: { d: { lv: [-5, -1, -2] }, why: 'The sums are −5 and −3. Level 2 is better, but −3 is not larger than the 0 we started with. So no level ever wins, and the first value of best comes back.' },
      learn: 'Sums can be negative. Start with −Infinity, so that the first level always wins.',
    },
    {
      name: 'The same, repaired', cx: ['O(n)', 'O(n)'],
      say: 'Only the start value changes. Now every level can win.',
      code: ['function maxLevelSum(root) {', '  const q = [[root, 1]], sums = [];', '  for (const [node, level] of q) {', '    sums[level] = (sums[level] || 0) + node.val;', '    if (node.left) q.push([node.left, level + 1]);', '    if (node.right) q.push([node.right, level + 1]);', '  }', '  let best = 1, bestSum = -Infinity;', '  sums.forEach((sum, level) => {', '    if (sum > bestSum) { bestSum = sum; best = level; }', '  });', '  return best;', '}'],
      extra: 'It is right and fast. But at the end the queue holds all n nodes, each with a level number, and there is a list with every sum.',
      learn: 'The queue meets the levels one after the other. So finish one level, compare its sum, and forget it.',
    },
  ],
  best: { name: 'One level at a time', cx: ['O(n)', 'O(widest level)'] },
  see: () => {
    const tree = (label, cls) => TR(label, buildTree(TIE), i => cls[i]);
    return [
      { note: 'Say the list q holds level 2 and nothing else: the nodes 2 and 3. Then no node needs a level number. We add up the whole list, and 5 is the sum of the level.', panels: [tree('level 2 is violet', { 1: 'sel', 2: 'sel' }), L('q', [2, 3]), vars('the variables', { level: 2, sum: 5 }, { sum: 'on' })] },
      { ask: { q: 'While we read 2 and 3, we put their children into a second list, next. What does next hold when the loop is done?', right: 'All of level 3, and nothing else', wrong: ['Only a part of level 3', 'All nodes below level 2'] },
        note: 'Every node of level 3 hangs on a node of level 2, so none is missing. And a child is always exactly one level lower, so nothing else gets in.', panels: [tree('q is violet, next is blue', { 1: 'sel', 2: 'sel', 3: 'on', 4: 'on' }), L('q', [2, 3]), L('next', [4, 1])] },
      { ask: { q: 'Why a second list? What happens if we put the children into q itself, while the loop reads q?', right: 'The loop reads them too, and one sum mixes levels', wrong: ['Nothing changes, because they stand at the end of q', 'The children are read before their parents'] },
        note: 'The loop runs on until q has no more nodes. It would add 2 + 3 + 4 + 1 − 6, which is the sum of three levels. With next, the list q stays one level until its sum is complete.', panels: [tree('without next, all of these are added', { 1: 'bad', 2: 'bad', 3: 'bad', 4: 'bad', 5: 'bad' }), L('q grows while we read it', [2, 3, 4, 1, -6])] },
      { ask: { q: 'The sum of level 2 is ready: 5. Level 1 had 5 as well, so bestSum is 5 and best is 1. What do we do?', right: 'Keep best = 1', wrong: ['Set best to 2', 'Keep both levels in a list'] },
        note: 'The levels come in the order 1, 2, 3. So the level we already have is always the smaller number. A new level must be really larger to win.', panels: [tree('level 2 does not win', { 0: 'hit', 1: 'sel', 2: 'sel' }), vars('the variables', { level: 2, sum: 5, best: 1, bestSum: 5 }, { best: 'hit', bestSum: 'hit' })] },
      { note: 'Now level 2 is not needed any more. next becomes the new q, and level goes up to 3. We are back at the start of the same round. When q is empty, there is no lower level.', panels: [tree('q is level 3 now', { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'sel', 4: 'sel' }), L('q', [4, 1]), vars('the variables', { level: 3, best: 1, bestSum: 5 }, { level: 'on' })] },
    ];
  },
  parts: [
    { name: 'Before level 1', lines: [2, 3], what: 'q holds only the root, and that is level 1. No sum is known yet.', why: 'With −Infinity, level 1 wins its comparison even when its sum is negative.' },
    { name: 'A new level', lines: [4, 6], what: 'Start with the sum 0 and an empty list for the children.', why: 'Both belong to one level only, so they are made new in each round.' },
    { name: 'Read the level', lines: [7, 11], what: 'Add every value of q, and collect the children.', why: 'One walk does both jobs: it finishes this level and prepares the next one.' },
    { name: 'Compare', lines: [12, 12], what: 'Keep the sum and the level number if the sum is larger.', why: 'With > and not >=, an equal sum from a lower level changes nothing.' },
    { name: 'Go down', lines: [13, 15], what: 'The children become the current level. When there are none, return best.', why: 'The level number goes up together with the list, so the two always fit.' },
  ],
  build: {
    blocks: [[5, 6], [7, 11], [12, 12], [13, 13]],
    tips: [[1, 0, 'The loop uses sum and next before they exist.'], [2, 1, 'The comparison runs before the values are added. It does not see the sum of this level.'], [3, 2, 'level is raised before the comparison, so the number belongs to the level below.']],
  },
  say: [
    'I walk the tree level by level. My list always holds exactly one level, so its sum is the sum of the level.',
    'While I add the values, I collect the children in a second list. That list is the complete next level.',
    'I start the best sum at minus infinity, because all sums can be negative. I compare with "larger", so the first level wins a tie.',
    'Each node is read once, so it is O(n) time. The space is the widest level.',
  ],
});

// ---------- 235 ----------
const S9 = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5];

DSA.lesson(235, {
  pic: d => [T('root: a search tree', d.lv, paint('sel', d.p, d.q), { [d.p]: 'p', [d.q]: 'q' })],
  hand: {
    preset: 2,
    ask: 'p is 5 and q is 2. Which node is their lowest common ancestor?',
    why: 'The way down to 5 is 6, 2, 4, 5. So 2 is above 5, and a node counts as its own ancestor. No lower node is above both.',
    wrong: [
      [6, 'Node 6 is above both, but it is not the lowest. Node 2 is an ancestor of 5 and also of itself.'],
      [4, 'Node 4 is above 5. But 2 is not below 4, so 4 is not an ancestor of 2.'],
    ],
  },
  ideas: [
    {
      name: 'Compare two paths', cx: ['O(h)', 'O(h)'],
      say: 'Walk from the root to p and write down every node on the way. Do the same for q. The last node that both lists share is the answer.',
      code: ['function lowestCommonAncestor(root, p, q) {', '  const pathTo = target => {', '    const path = [];', '    let node = root;', '    while (node !== target) {', '      path.push(node);', '      node = target.val < node.val ? node.left : node.right;', '    }', '    return path.concat(target);', '  };', '  const a = pathTo(p), b = pathTo(q);', '  let i = 0;', '  while (a[i] === b[i]) i++;', '  return a[i - 1];', '}'],
      extra: 'It is right, and as fast as the best answer. But it stores two paths, and we read them only up to the place where they differ.',
      learn: 'The two walks go together at first. We only need the node where they part.',
    },
  ],
  best: { name: 'Walk to the split', cx: ['O(h)', 'O(1)'] },
  see: () => {
    const pq = paint('sel', 3, 5), lab = { 3: 'p', 5: 'q' };
    return [
      { note: 'Now p is 3 and q is 5. We stand at 6. Both values are smaller than 6, and in a search tree all smaller values are on the left. So we know where both nodes are, without searching.', panels: [T('both are in the left part of 6', S9, { ...pq, 6: 'on' }, lab)] },
      { ask: { q: 'Node 6 is above both p and q. Can it be the answer?', right: 'No, node 2 is above both too, and lower', wrong: ['Yes, it is the first common ancestor we meet', 'No, the root is never the answer'] },
        note: 'The whole left part hangs on node 2. When both nodes are in that part, 2 is above both of them. So 6 is not the lowest, and we move down to 2.', panels: [T('node is 2, and the faded nodes are ruled out', S9, { ...paint('out', 6, 8, 7, 9), ...pq, 2: 'on' }, lab)] },
      { note: 'At 2 the same thing happens on the other side. 3 and 5 are both larger than 2, so both are in its right part. That part hangs on 4, so we move to 4.', panels: [T('node is 4', S9, { ...paint('out', 6, 8, 7, 9, 2, 0), ...pq, 4: 'on' }, lab)] },
      { ask: { q: 'At 4 the values disagree: 3 is smaller and 5 is larger. What happens if we take one more step down?', right: 'One of the two nodes is no longer below us', wrong: ['We find a lower common ancestor', 'Nothing bad, both nodes stay below us'] },
        note: 'p is on the left and q is on the right. A node in the left part has no way to q, and a node in the right part has no way to p. So 4 is the lowest node that has both.', panels: [T('the paths part at 4', S9, { ...paint('out', 6, 8, 7, 9, 2, 0), ...pq, 4: 'hit' }, lab)] },
      { ask: { q: 'Other nodes: p is 5 and q is 2. We stand at 2, which is q itself, and 5 is larger. Where do we go?', right: 'We stay, and return 2', wrong: ['To the right, because 5 is there', 'Back up to 6, because 2 cannot be its own ancestor'], show: [T('node is 2, and 2 is q', S9, { ...paint('out', 6, 8, 7, 9), 5: 'sel', 2: 'on' }, { 5: 'p', 2: 'q' })] },
        note: 'One step to the right, and q is above us, not below. So we may move only when both values are really larger, or both really smaller. An equal value stops the walk.', panels: [T('2 is the answer', S9, { ...paint('out', 6, 8, 7, 9), 5: 'sel', 2: 'hit' }, { 5: 'p', 2: 'q' })] },
    ];
  },
  parts: [
    { name: 'Start at the root', lines: [2, 3], what: 'One pointer, node, begins at the top.', why: 'The root is above every node, so it is a common ancestor for sure.' },
    { name: 'Both smaller', lines: [4, 4], what: 'If both values are smaller than the node, go left.', why: 'The left child is a common ancestor too, and it is lower.' },
    { name: 'Both larger', lines: [5, 5], what: 'If both values are larger, go right.', why: 'It is the same reason on the other side.' },
    { name: 'The split', lines: [6, 6], what: 'In every other case, return the node.', why: 'Either the two sides differ, or the node is p or q. In both cases a lower node would lose one of them.' },
    { name: 'Never reached', lines: [8, 8], what: 'Return null after the loop.', why: 'p and q are promised to be in the tree, so the walk always stops before it falls out.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When may we go left?', wrong: ['if (p.val < node.val || q.val < node.val) node = node.left;', 'if (q.val < node.val) node = node.left;'], why: ['At the split, one of the two is smaller as well. This line walks past the answer.', 'This looks at q only. When p is larger than the node, the walk moves away from p.'] },
      { line: 5, q: 'When may we go right?', wrong: ['else if (p.val >= node.val && q.val >= node.val) node = node.right;', 'else if (p.val > node.val || q.val > node.val) node = node.right;'], why: ['When the node is p and q is below it on the right, p is the answer. The = walks past it.', 'At the split, one of the two is larger as well. This line walks past the answer.'] },
      { line: 6, q: 'And when neither is true?', wrong: ['else if (node === p || node === q) return node;'], why: ['At a split between p and q, no line fits. The node never changes, and the loop never ends.'] },
    ],
  },
  say: [
    'Both walks from the root, to p and to q, are the same until one node. That node is the lowest common ancestor.',
    'In a search tree I see the direction from the values. If both are smaller I go left, and if both are larger I go right.',
    'Otherwise the two sides differ, or the node is p or q itself. Then I return the node, because one more step would lose one of them.',
    'I move one pointer down one path. That is O(h) time and O(1) space.',
  ],
});

// ---------- 236 ----------
const MIX = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4];
// The page knows the nodes of this problem by their number in the level list. So the picture of the input shows only the numbers,
// in the circles, and no values: a number and a value cannot be mixed up.
const numbered = d => {
  const t = buildTree(d.lv), P = Math.min(d.p, t.nodes.length - 1), Q = Math.min(d.q, t.nodes.length - 1);
  t.nodes.forEach((n, i) => { n.v = i; });
  return TR('root: the nodes are numbered level by level, and their values are hidden', t, i => (i === P || i === Q ? 'sel' : ''), i => (i === P ? 'p' : i === Q ? 'q' : ''));
};

DSA.lesson(236, {
  call: (f, d) => { const root = DSA.tree.from(d.lv), all = [root]; for (const n of all) for (const c of [n.left, n.right]) if (c) all.push(c); const at = i => all[Math.min(i, all.length - 1)]; return all.indexOf(f(root, at(d.p), at(d.q))); },
  pic: d => [numbered(d)],
  hand: {
    preset: 1,
    ask: 'Each circle shows the number of a node, not its value. Which node is the lowest common ancestor of p and q?',
    why: 'q is below p: the way down is number 1, number 4, number 8. A node is its own ancestor, so the answer is node number 1. Its value is 5, and that is what example 2 shows.',
    wrong: [
      [0, 'Number 0 is the root. It is above both, but number 1 is lower and counts as an ancestor of itself.'],
      [4, 'Number 4 is the parent of q. But p is not below it.'],
    ],
  },
  ideas: [
    {
      name: 'Search before each step', cx: ['O(n²)', 'O(h)'],
      say: 'Walk down from the root while one side has both nodes. The values have no order, so search each side to see where p and q are.',
      code: ['function lowestCommonAncestor(root, p, q) {', '  const has = (node, x) =>', '    node ? node === x || has(node.left, x) || has(node.right, x) : false;', '  let node = root;', '  while (true) {', '    if (has(node.left, p) && has(node.left, q)) node = node.left;', '    else if (has(node.right, p) && has(node.right, q)) node = node.right;', '    else return node;', '  }', '}'],
      slow: { steps: n => n * n, why: 'After each step down, the part below is searched again. In a tree that is one long chain, that is n searches of up to n nodes.' },
      learn: 'One search already passes every node on the way. So search once, and let each node pass up what it found.',
    },
  ],
  best: { name: 'Report to the parent', cx: ['O(n)', 'O(h)'], steps: n => n },
  sizes: { of: 'nodes in a chain', n: [10, 1000, 100000] },
  see: () => {
    const pq = paint('sel', 6, 7);
    return [
      { note: 'From here on, a circle shows the value again. p is 6 and q is 7. The value 3 at the root says nothing about where they are. So node 3 asks its left child and its right child: "What did you find?" Then it waits. Every node does the same.', panels: [T('p = 6, q = 7', MIX, { ...pq, 3: 'on' }, { 3: 'asks both', 6: 'p', 7: 'q' })] },
      { ask: { q: 'The question reaches node 6, and node 6 is p. What should it give back to its parent?', right: 'Itself, node 6', wrong: ['null, because q is still missing', 'Its parent, node 5'] },
        note: 'Node 6 reports itself, and node 7 reports itself too. Node 4 is neither p nor q and has nothing below it, so it reports null. null means "nothing found here".', panels: [T('the first reports', MIX, { ...pq, 4: 'pre' }, { 6: '→ 6', 7: '→ 7', 4: '→ null' })] },
      { ask: { q: 'Node 2 gets 7 from the left and null from the right. What does it report?', right: '7, the node it received', wrong: ['2, because q is below it', 'null, because one side is empty'] },
        note: 'Only one of the two nodes is below 2, so 2 is not a common ancestor. It passes the 7 up without a change.', panels: [T('node 2 passes the 7 up', MIX, { ...pq, 4: 'pre', 2: 'on' }, { 6: '→ 6', 7: '→ 7', 4: '→ null', 2: '→ 7' })] },
      { ask: { q: 'Node 5 gets 6 from the left and 7 from the right. What do we know now?', right: 'The two paths meet here', wrong: ['The answer is above node 5', 'One of the two reports is wrong'] },
        note: 'p is on one side of 5 and q is on the other. So 5 is above both, and no lower node is. It reports itself, and this report is the answer.', panels: [T('both sides of 5 found something', MIX, { ...pq, 4: 'pre', 2: 'pre', 5: 'hit' }, { 6: '→ 6', 2: '→ 7', 5: '→ 5' })] },
      { ask: { q: 'The right side of the root finds nothing. So node 3 gets 5 and null. What does the root report?', right: '5', wrong: ['3', 'null'] },
        note: 'The root follows the same rule as node 2: one report, so pass it up. A node does not need to know if it carries p, q or the finished answer.', panels: [T('the answer travels up', MIX, { ...pq, 5: 'hit', 3: 'on', ...paint('pre', 1, 0, 8, 2, 4) }, { 5: '→ 5', 1: '→ null', 3: '→ 5' })] },
      { ask: { q: 'Other nodes: p is 5 and q is 4. Node 5 reports itself at once, so nobody looks below it. When do we find q?', right: 'Never, and we do not need to', wrong: ['In a second search below node 5', 'When the right side of the root is searched'], show: [T('p = 5, q = 4', MIX, paint('sel', 5, 4), { 5: 'p', 4: 'q' })] },
        note: 'Both nodes are promised to be in the tree. The right side of the root reports null, so q can only be below 5. Then 5 is above q and above itself: it is the answer.', panels: [T('the faded nodes are never visited', MIX, { ...paint('out', 6, 2, 7, 4), ...paint('pre', 1, 0, 8), 5: 'hit', 3: 'on' }, { 5: '→ 5', 4: 'q', 1: '→ null', 3: '→ 5' })] },
    ];
  },
  parts: [
    { name: 'A quick report', lines: [2, 2], what: 'An empty place reports null. p and q report themselves.', why: 'In all three cases, nothing below can change the report.' },
    { name: 'Ask both sides', lines: [3, 4], what: 'Search the left part, then the right part, and keep both reports.', why: 'The values have no order, so nobody can say in advance which side is the right one.' },
    { name: 'The meeting point', lines: [5, 5], what: 'If both sides found something, report this node.', why: 'Each side can only have found one of the two. So p and q are on different sides.' },
    { name: 'Pass it on', lines: [6, 6], what: 'Else report the side that found something, or null.', why: 'The parent needs the report to see if its other side found the second node.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'When does a node report without asking its children?', wrong: ['if (!root) return null;', 'if (!root || root === p) return root;'], why: ['Nobody ever reports p or q. Every call gives null. The page writes −1 for null.', 'q is never reported. When q is not below p, the search ends with p alone.'] },
      { line: 5, q: 'When is this node the answer?', wrong: ['if (L || R) return root;', 'if (L && R) return L;'], why: ['One report is not enough. Every node above p would report itself, up to the root.', 'L is only what the left side found. The node where both sides meet is root.'] },
      { line: 6, q: 'What do we report in all other cases?', wrong: ['return L;', 'return root;'], why: ['Everything found on the right side is lost.', 'Now nodes with nothing below them report themselves, as if they were p or q.'] },
    ],
  },
  say: [
    'The tree has no order, so I cannot choose a side. Each node asks both of its children.',
    'A call reports p or q when it finds one, null when it finds nothing, and the common ancestor when it is known.',
    'If both sides report something, p and q are on different sides, so this node is the answer. If only one side does, I pass that report up.',
    'I may stop at p, even if q is below it, because then p is the answer.',
    'Each node is visited at most once, so it is O(n) time. The call stack takes O(h) space.',
  ],
});

// ---------- 230 ----------
const K6 = [5, 3, 6, 2, 4, null, null, 1], K9 = [4, 2, 8, 1, 3, 6, 9, null, null, null, null, 5, 7];

DSA.lesson(230, {
  call: (f, d) => f(DSA.tree.from(d.lv), d.k),
  pic: d => [T('root: a search tree', d.lv), vars('', { k: d.k })],
  hand: {
    ask: 'Which value do we return for k = 3?',
    why: 'From small to large the values are 1, 2, 3, 4, 5, 6. The third one is 3.',
    wrong: [
      [4, 'This counts the places from 0. Here k = 1 means the smallest value, so k = 3 is the third one.'],
      [6, 'This is the third value of the tree, read level by level. The task counts in sorted order.'],
    ],
  },
  ideas: [
    {
      name: 'Collect and sort', cx: ['O(n log n)', 'O(n)'],
      say: 'Walk over the tree in any order and put all values into an array. Sort it and take place k.',
      code: ['function kthSmallest(root, k) {', '  const vals = [];', '  const walk = node => {', '    if (!node) return;', '    vals.push(node.val);', '    walk(node.left);', '    walk(node.right);', '  };', '  walk(root);', '  vals.sort((a, b) => a - b);', '  return vals[k - 1];', '}'],
      extra: 'It is right for any tree. But it copies all values and sorts them, although a search tree is already in order.',
      learn: 'In a search tree: first the left part, then the node, then the right part. That is the sorted order.',
    },
    {
      name: 'List in sorted order', cx: ['O(n)', 'O(n)'],
      say: 'Go left first, then write down the node, then go right. This is an in-order walk, and the array comes out sorted.',
      code: ['function kthSmallest(root, k) {', '  const vals = [];', '  const walk = node => {', '    if (!node) return;', '    walk(node.left);', '    vals.push(node.val);', '    walk(node.right);', '  };', '  walk(root);', '  return vals[k - 1];', '}'],
      extra: 'No sorting any more. But for k = 1 it still visits all nodes and stores all values, and we need only one.',
      learn: 'Count the visits and stop at number k. For that we steer the walk ourselves, with a loop and a stack.',
    },
  ],
  best: { name: 'Stop at visit k', cx: ['O(h + k)', 'O(h)'] },
  see: () => [
    { note: 'The pointer cur begins at the root, 5. Smaller values are on its left, so 5 must wait. We put it on the stack st, and cur goes left. The same happens at 3, 2 and 1. Left of 1 there is nothing, so cur is null.', panels: [T('all four are on the stack', K6, { ...paint('sel', 5, 3, 2), 1: 'on' }), L('st', [5, 3, 2, 1], 'stack'), vars('k = visits still to go', { cur: 'null', k: 3 })] },
    { ask: { q: 'We take 1 from the stack: visit number one. It has no right child. Where is the next larger value?', right: 'On top of the stack: 2', wrong: ['At the bottom of the stack: 5', 'We must search from the root again'] },
      note: '2 lies on the left of 3, and 3 lies on the left of 5. So the top is always the smallest of the waiting nodes. We take 2, and that was the second visit.', panels: [T('1 and 2 are visited', K6, { ...paint('sel', 5, 3), 1: 'pre', 2: 'on' }), L('st', [5, 3], 'stack'), vars('k = visits still to go', { cur: 2, k: 1 })] },
    { ask: { q: 'k is 1, and we take 3 from the stack. Nodes 4, 5 and 6 are not visited yet. Must we look at them?', right: 'No, they are all larger than 3', wrong: ['Only at 4, because it is a child of 3', 'Yes, one of them may be smaller'] },
      note: 'k becomes 0, so 3 is the answer. The values come in sorted order, so later visits cannot change it. That is why we may stop in the middle of the walk.', panels: [T('the walk stops at 3', K6, { 5: 'sel', ...paint('pre', 1, 2), 3: 'hit' }), L('st', [5], 'stack'), vars('k = visits still to go', { cur: 3, k: 0 }, { k: 'hit' })] },
    { ask: { q: 'Example 2, with k = 5. Values 1 to 4 are visited, we stand at 4, and the stack is empty. Which node is next?', right: '5: go to 8, then left to the end', wrong: ['8: the right child of 4', '6: the left child of 8'], show: [T('4 was just visited', K9, { ...paint('pre', 1, 2, 3), 4: 'on' }), L('st', [], 'stack')] },
      note: 'Everything right of 4 is larger than 4, and the smallest value there is at its left end. So we go right once, and then left as far as possible. It is the same step as at the start: 8 and 6 must wait.', panels: [T('from 8 to the left end', K9, { ...paint('pre', 1, 2, 3, 4), ...paint('sel', 8, 6), 5: 'on' }), L('st', [8, 6, 5], 'stack'), vars('k = visits still to go', { cur: 'null', k: 1 })] },
  ],
  parts: [
    { name: 'Nothing waits yet', lines: [2, 2], what: 'An empty stack, and cur stands on the root.', why: 'cur is the part we still have to enter. The stack holds the nodes we passed but did not count.' },
    { name: 'Go to the left end', lines: [3, 4], what: 'Put each node on the stack and move to its left child.', why: 'Every value on the left is smaller, so the node must wait for them.' },
    { name: 'Visit and count', lines: [5, 6], what: 'Take the top node. If it is visit number k, return its value.', why: 'The top is the smallest value that was not visited yet.' },
    { name: 'Then the right part', lines: [7, 7], what: 'Move to the right child. It may be null.', why: 'Its values come before those of all waiting nodes. If it is null, the next round takes the top of the stack.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long does the walk go on?', wrong: ['while (cur) {', 'while (st.length) {'], why: ['A visited node often has no right child, so cur is null. The loop ends although nodes still wait on the stack.', 'The stack is empty at the start, so the loop never begins.'] },
      { line: 4, q: 'What do we do before we take a node from the stack?', wrong: ['if (cur) { st.push(cur); cur = cur.left; }'], why: ['This goes only one step to the left. The root is then taken first, before the smaller values.'] },
      { line: 6, q: 'When is the current node the answer?', wrong: ['if (k-- === 0) return cur.val;'], why: ['This compares first and subtracts after that. It stops one visit too late.'] },
      { line: 7, q: 'Where does the walk go after a visit?', wrong: ['if (cur.right) cur = cur.right;', 'cur = null;'], why: ['Without a right child, cur stays on the visited node. The next round puts it on the stack again.', 'All right parts are skipped, so their values are never counted.'] },
    ],
  },
  say: [
    'In a search tree, the order left, node, right gives the values from small to large. So I need visit number k.',
    'I do the walk with a loop and a stack, because then I can return in the middle.',
    'I go left as far as I can and put the nodes on the stack. The top is always the next smallest value. After a visit I go to its right part.',
    'It takes O(h + k) time: one way down and k visits. The stack needs O(h) space.',
  ],
});

// ---------- 530 ----------
const D6 = [10, 4, 20, 1, 9, 14], D6S = [1, 4, 9, 10, 14, 20];

DSA.lesson(530, {
  pic: d => [T('root: a search tree', d.lv)],
  hand: {
    ask: 'Take any two nodes of this tree. What is the smallest difference between two values?',
    why: 'The closest values are 9 and 10, so the answer is 1. Node 9 is not a child of 10, but any two nodes are allowed.',
    wrong: [
      [3, 'This is 4 − 1, the smallest difference between a parent and its child. The two nodes do not have to be linked.'],
      [19, 'This is 20 − 1, the largest difference. The smallest one is asked for.'],
    ],
  },
  ideas: [
    {
      name: 'Parent and child', cx: ['O(n)', 'O(h)'],
      say: 'Visit each node and compare it with its two children. Keep the smallest difference.',
      code: ['function getMinimumDifference(root) {', '  let best = Infinity;', '  const visit = node => {', '    for (const child of [node.left, node.right]) {', '      if (!child) continue;', '      best = Math.min(best, Math.abs(node.val - child.val));', '      visit(child);', '    }', '  };', '  visit(root);', '  return best;', '}'],
      fails: { d: { lv: [10, 4, 20, 1, 9, 14] }, why: 'The closest pair is 9 and 10. Node 9 is two steps below 10, so this code never compares them.' },
      learn: 'The closest value can stand anywhere in the tree. Links between nodes do not tell us which pairs matter.',
    },
    {
      name: 'All pairs', cx: ['O(n²)', 'O(n)'],
      say: 'Put all values into an array, and compare every value with every other one.',
      code: ['function getMinimumDifference(root) {', '  const vals = [];', '  const visit = node => {', '    if (!node) return;', '    vals.push(node.val);', '    visit(node.left);', '    visit(node.right);', '  };', '  visit(root);', '  let best = Infinity;', '  for (let i = 0; i < vals.length; i++)', '    for (let j = i + 1; j < vals.length; j++)', '      best = Math.min(best, Math.abs(vals[i] - vals[j]));', '  return best;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'It compares far too many pairs. It even compares the smallest value with the largest one.' },
      learn: 'Most pairs can never win. Find out which ones can, and look only at them.',
    },
  ],
  best: { name: 'Neighbours in order', cx: ['O(n)', 'O(h)'], steps: n => n }, sizes: { of: 'nodes', n: [10, 1000, 10000] },
  see: () => [
    { note: 'Here are the values of the tree in sorted order. Take the pair 4 and 14, with the difference 10. The value 9 lies between them, so 9 is closer to 4 than 14 is. The pair 4 and 14 can never win.', panels: [A('all values, sorted', D6S, { cls: i => (i === 1 || i === 4 ? 'on' : i === 2 ? 'sel' : '') })] },
    { ask: { q: 'A pair with a value between them always loses to a closer pair. Which pairs are left?', right: 'Neighbours in sorted order', wrong: ['Parents and their children', 'Nodes on the same level'] },
      note: 'Between two sorted neighbours stands nothing. So 6 values have only 5 pairs that can win, not 15. The smallest of these five differences is the answer.', panels: [A('all values, sorted', D6S, { cls: i => (i === 2 || i === 3 ? 'hit' : '') }), G('the difference to the next value', [[3, 5, 1, 4, 6].map(v => ({ v, c: v === 1 ? 'hit' : '' }))], { ch: ['1, 4', '4, 9', '9, 10', '10, 14', '14, 20'] })] },
    { ask: { q: 'We need the values in sorted order. In which order must we visit this tree?', right: 'Left part, node, right part', wrong: ['Node, left part, right part', 'Level by level'], show: [T('the search tree', D6)] },
      note: 'Smaller values are on the left and larger ones on the right, at every node. So this order, called in-order, meets 1, 4, 9, 10, 14, 20. No array and no sorting are needed.', panels: [T('the number of each visit', D6, {}, { 1: '1st', 4: '2nd', 9: '3rd', 10: '4th', 14: '5th', 20: '6th' })] },
    { ask: { q: 'The walk stands at 10. Which one value do we compare it with?', right: 'The one we visited just before', wrong: ['Its left child, 4', 'Its right child, 20'] },
      note: 'That value is 9. It stands two levels lower, but the walk comes straight from there. So one variable is enough: prev, the value of the last visit.', panels: [T('10 is compared with prev', D6, { ...paint('pre', 1, 4), 9: 'sel', 10: 'on' }, { 9: 'prev' }), vars('after this comparison', { prev: 9, best: 1 }, { prev: 'sel', best: 'hit' })] },
    { ask: { q: 'Go back to the very first visit, node 1. What do we compare it with?', right: 'With nothing, we only store it', wrong: ['With 0, the start value of prev', 'With 4, because that is its parent'] },
      note: 'Before 1 there is no value, so there is no pair. That is why prev starts as null. We cannot use 0 for "nothing yet", because 0 can be a value in the tree.', panels: [T('the first visit', D6, { 1: 'on' }), vars('before the first visit', { prev: 'null', best: 'Infinity' })] },
  ],
  parts: [
    { name: 'Outside the walk', lines: [2, 2], what: 'prev is the last visited value, and best is the smallest difference.', why: 'All calls of visit share these two. A variable inside visit would start new in each call.' },
    { name: 'First the left part', lines: [3, 5], what: 'Stop at an empty place. Else visit everything on the left.', why: 'All smaller values must come before this node.' },
    { name: 'Compare', lines: [6, 6], what: 'If there was a visit before, compare with it.', why: 'The values rise, so node.val − prev is never negative and needs no Math.abs.' },
    { name: 'Step on', lines: [7, 8], what: 'This value becomes prev. Then visit the right part.', why: 'The next visit is the next larger value, and it must be compared with this one.' },
    { name: 'Run it', lines: [10, 11], what: 'Start at the root and return best.', why: 'Now every pair of neighbours was compared once.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What do we know before the first visit?', wrong: ['let prev = 0, best = Infinity;'], why: ['The smallest value is then compared with a 0 that is not in the tree.'] },
      { line: 6, q: 'What do we do with the current value?', wrong: ['if (prev) best = Math.min(best, node.val - prev);', 'if (prev !== null) best = node.val - prev;'], why: ['0 counts as false. When the smallest value is 0, its pair is skipped.', 'This keeps the last difference, not the smallest one.'] },
      { line: 7, q: 'What must prev hold for the next visit?', wrong: ['if (prev === null) prev = node.val;'], why: ['prev stays on the smallest value for ever. Every node is compared with that one.'] },
    ],
  },
  say: [
    'If a value lies between two others, those two are not the closest pair. So only neighbours in sorted order can win.',
    'An in-order walk of a search tree meets the values in sorted order.',
    'So I keep the value of the last visit in prev, compare it with the current value, and keep the smallest difference.',
    'Each node is visited once: O(n) time. The space is the call stack, O(h).',
  ],
});

// ---------- 173 ----------
const IT = [5, 2, 8, 1, 4, null, null, null, null, 3];
const stack = items => L('this.stack', items, 'stack');

DSA.lesson(173, {
  pic: d => [T('the search tree for the constructor', d.init[0]), L('the calls, in this order', d.ops.map(([m]) => `${m}()`))],
  hand: {
    preset: 1,
    ask: 'The iterator gets this tree. Which results do the six calls give?',
    why: 'The sorted order is 1, 2, 3, 4, 5, 8. Four calls give 1 to 4. Then 5 and 8 are left, so hasNext gives true, and next gives 5.',
    wrong: [
      [[5, 2, 1, 4, true, 3], 'This gives each node before its left part. But the left part holds smaller values, so they must come first.'],
      [[1, 2, 4, 3, true, 5], 'After 2 this takes the right child 4 at once. But 4 has a smaller value on its own left: 3.'],
      [[1, 2, 3, 4, 5, 8], 'hasNext does not give a value. It only says if one is left, and moves nothing.'],
    ],
  },
  ideas: [
    {
      name: 'Copy into a list', cx: ['O(1) per call', 'O(n)'],
      say: 'Walk over the whole tree in the constructor: left part, node, right part. Store the values. Then next only reads the next place.',
      code: ['class BSTIterator {', '  constructor(root) {', '    this.vals = [];', '    this.i = 0;', '    const walk = node => {', '      if (!node) return;', '      walk(node.left);', '      this.vals.push(node.val);', '      walk(node.right);', '    };', '    walk(root);', '  }', '  next() {', '    return this.vals[this.i++];', '  }', '  hasNext() {', '    return this.i < this.vals.length;', '  }', '}'],
      extra: 'It is right and fast. But it stores all n values, and only O(h) memory is allowed. It also walks the whole tree, even if next is called only once.',
      learn: 'Do not finish the walk at the start. Go one step for each next, and pause in between.',
    },
  ],
  best: { name: 'A walk that pauses', cx: ['O(1) on average', 'O(h)'] },
  see: () => [
    { note: 'The smallest value is at the left end. On the way there we pass 5 and 2. They cannot be given out yet, because smaller values are on their left. So they wait on a stack, and 1 comes on top.', panels: [T('after the constructor', IT, { ...paint('sel', 5, 2), 1: 'on' }), stack([5, 2, 1])] },
    { ask: { q: 'The nodes 3, 4 and 8 are not on the stack. How can we still reach them later?', right: 'Each is in the right part of a waiting node', wrong: ['By a new search from the root each time', 'We cannot, so they must go on the stack now'] },
      note: '4 and 3 are in the right part of 2, and 8 is in the right part of 5. So the stack is all we must remember during a pause. It is a part of one path down, so it has at most h nodes.', panels: [T('each blue node is in the right part of a violet one', IT, { ...paint('sel', 5, 2, 1), ...paint('on', 4, 3, 8) }), stack([5, 2, 1])] },
    { ask: { q: 'Two calls gave 1 and 2. Node 2 has the right child 4. What must the stack be before the next call?', right: '5, 4, 3 with 3 on top', wrong: ['5, 4 with 4 on top', '5, 3, 4 with 4 on top'], show: [T('2 was just taken from the stack', IT, { 1: 'pre', 2: 'on', 5: 'sel' }), stack([5])] },
      note: 'The next value is the smallest one in the right part of 2. We find it as at the start: push 4, go left, push 3. Now the third call only takes the top.', panels: [T('the right part of 2 is opened', IT, { ...paint('pre', 1, 2), ...paint('sel', 5, 4), 3: 'on' }), stack([5, 4, 3])] },
    { ask: { q: 'The third call takes 3, which has no right child. Why is the new top, 4, surely the smallest value left?', right: '4 is on the left of 5, so it comes before 5', wrong: ['The stack sorts its nodes when we push', 'The last pushed node is always the largest one'] },
      note: '4 came from the right part of 2, and all of that part is on the left of 5. The 8 is on the right of 5, so it comes even later. In the same way, every node on the stack is smaller than the one under it.', panels: [T('4 is next, then 5', IT, { ...paint('pre', 1, 2, 3), 5: 'sel', 4: 'on' }), stack([5, 4])] },
    { ask: { q: 'One call pushed two nodes, others pushed none. The tree has n nodes. How many pushes do all calls make together?', right: 'n', wrong: ['n × h', 'It depends on the order of the calls'] },
      note: 'Every node is pushed once and taken once. Here that is 6 pushes for 6 nodes. One call can be slow, but n calls share n pushes. So next is O(1) on average.', panels: [G('nodes pushed by the constructor (new) and by each next', [[3, 0, 2, 0, 0, 1, 0].map(v => ({ v, c: v ? 'sel' : '' }))], { ch: ['new', '→ 1', '→ 2', '→ 3', '→ 4', '→ 5', '→ 8'] })] },
  ],
  parts: [
    { name: 'Before the first value', lines: [2, 5], what: 'Make an empty stack and push the left path from the root.', why: 'Now the smallest value is on top, and the first next can take it at once.' },
    { name: 'Push a left path', lines: [6, 11], what: 'Push a node, go to its left child, and repeat until there is none.', why: 'It is needed twice: once for the root and later for every right part. An empty part pushes nothing.' },
    { name: 'next', lines: [12, 16], what: 'Take the top node, push the left path of its right child, return the value.', why: 'The values of the right part come next. They must be on the stack before the following call.' },
    { name: 'hasNext', lines: [17, 19], what: 'Say if the stack still has a node.', why: 'Every node not given out is on the stack, or in the right part of a node there. So an empty stack means the end.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What does the constructor put on the stack?', wrong: ['this.stack.push(root);'], why: ['Only the root is on the stack, so the root comes out first. The smaller values on its left are missed.'] },
      { line: 13, q: 'Which node is given out?', wrong: ['const node = this.stack.shift();'], why: ['shift takes the bottom node. That is the largest waiting one, not the smallest.'] },
      { line: 14, q: 'What must happen before the next call?', wrong: ['if (node.right) this.stack.push(node.right);', 'this.pushLeft(node);'], why: ['The right child can have smaller values on its own left. They are missed.', 'The node that we give out goes back on the stack, so the same value comes again.'] },
    ],
  },
  say: [
    'The values must come in sorted order, so this is an in-order walk that pauses after each value.',
    'During a pause I keep only the nodes that still wait, on a stack. The smallest one is on top.',
    'next takes the top node. Then it goes to the right child and pushes the whole left path from there.',
    'One call can push many nodes. But each node is pushed once and popped once, so next is O(1) on average, and the space is O(h).',
  ],
});

// ---------- 105 ----------
const PRE = [1, 2, 4, 5, 3, 6], INO = [4, 2, 5, 1, 3, 6];
// The next unused value of preorder or postorder at p; used: the indexes that are done.
const order = (name, vals, p, used, more = {}) => A(name, vals, { cls: i => (i === p ? 'on' : used.includes(i) ? 'pre' : more[i] || ''), ptrs: [{ n: 'p', i: p, c: 'p1' }] });
// Inorder: root index m, its left part lo..m-1 and its right part m+1..hi.
const split = (vals, lo, m, hi) => A('inorder', vals, { cls: i => (i === m ? 'hit' : i >= lo && i < m ? 'sel' : i > m && i <= hi ? 'r2' : '') });

DSA.lesson(105, {
  call: (f, d) => DSA.tree.to(f(d.pre, d.ino)),
  pic: d => [A('preorder: node, left part, right part', d.pre), A('inorder: left part, node, right part', d.ino)],
  hand: {
    ask: 'Both lists come from one tree. Which tree is it, written level by level?',
    why: 'Preorder begins with the root, 3. In inorder only 9 stands before 3, so 9 is alone on the left. On the right, 20 comes first in preorder, with 15 before it and 7 after it in inorder.',
    wrong: [
      [[3, 9, 20, 15, 7], 'This writes preorder level by level, so 15 and 7 hang under 9. But in inorder they stand after 3, so they belong to its right side.'],
      [[3, 9, 20, null, null, 7, 15], 'The root and its two sides are right. But inorder has 15 before 20, so 15 is on the left of 20, not on the right.'],
    ],
  },
  ideas: [
    {
      name: 'Cut the lists', cx: ['O(n²)', 'O(n²)'],
      say: 'The first preorder value is the root. Search it in inorder: the left part stands before it, the right part after it. Cut both lists and do the same with each part.',
      code: ['function buildTree(pre, ino) {', '  if (!pre.length) return null;', '  const root = { val: pre[0] };', '  const m = ino.indexOf(root.val);', '  root.left = buildTree(pre.slice(1, m + 1), ino.slice(0, m));', '  root.right = buildTree(pre.slice(m + 1), ino.slice(m + 1));', '  return root;', '}'],
      slow: { steps: n => n * n, why: 'Every call searches in inorder and copies parts of both lists. When the tree is one long chain, each call copies almost everything again.' },
      learn: 'The rule is right. Only the searching and the copying are slow, so leave both lists whole.',
    },
  ],
  best: { name: 'A pointer and a range', cx: ['O(n)', 'O(n)'], steps: n => 2 * n }, sizes: { of: 'values', n: [10, 1000, 3000] },
  see: () => [
    { ask: { q: 'Another pair of lists, from example 2. The root is 1, the first value of preorder. Which values are in its left part?', right: '2, 4 and 5', wrong: ['Only 2', '2, 4, 5 and 3'], show: [A('preorder', PRE), A('inorder', INO)] },
      note: 'Preorder does not say where the left part ends, but inorder does. There the root is at index 3, and we call this place m. Before m stands the left part, 4, 2, 5. After m stands the right part, 3, 6. In preorder, the pointer p marks the root.', panels: [order('preorder', PRE, 0, []), split(INO, 0, 3, 5)] },
    { ask: { q: 'We build the left part first: index 0 to 2 of inorder, the values 4, 2, 5. Which of them is its root?', right: '2, the next value in preorder', wrong: ['4, the first value of the range', '5, the last value of the range'] },
      note: 'After the root, preorder writes the whole left part, and that part begins with its own root. So p moves one place, to 2. We did not cut a list: two numbers, lo and hi, say which part we build.', panels: [order('preorder', PRE, 1, [0]), split(INO, 0, 1, 2), T('the tree so far', [1, 2], { 2: 'on' })] },
    { ask: { q: 'The left part has 3 values. When all of it is built, where does p stand?', right: 'On 3', wrong: ['On 4', 'On 6'] },
      note: 'The left part used its own three values, 2, 4 and 5, and no other. So p stands on 3, the first value of the right part. That is its root. Nobody had to count, as long as the left part is built first.', panels: [order('preorder', PRE, 4, [0, 1, 2, 3]), split(INO, 4, 4, 5), T('the tree so far', [1, 2, 3, 4, 5], { 3: 'on' })] },
    { ask: { q: 'We build index 4 to 5, and its root 3 stands at index 4. Which range is left of 3?', right: 'Index 4 to 3, which is empty', wrong: ['Index 3 to 3, the value 1', 'Index 5 to 5, the value 6'] },
      note: 'lo is larger than hi, so 3 has no left child. The empty range takes no value from preorder. So p moves to 6 only for the right side, and 6 goes to the correct place.', panels: [order('preorder', PRE, 5, [0, 1, 2, 3, 4]), split(INO, 5, 5, 5), T('the tree is complete', [1, 2, 3, 4, 5, null, 6], { 6: 'on' })] },
  ],
  parts: [
    { name: 'Places in inorder', lines: [2, 2], what: 'Store the index of each inorder value in a map. p starts at the first preorder value.', why: 'The map finds a root in one step. The slow idea searched for it in every call.' },
    { name: 'A range to build', lines: [3, 4], what: 'build makes the part of the tree from ino[lo] to ino[hi].', why: 'An empty range means that there is no child here.' },
    { name: 'Root and cut', lines: [5, 6], what: 'Take the next preorder value as the root and find its place m.', why: 'p++ marks the value as used, so each value becomes a root exactly once.' },
    { name: 'Left, then right', lines: [7, 9], what: 'Build the range before m, then the range after m.', why: 'This is the order in which preorder lists the two parts, so p always stands on the correct root.' },
    { name: 'Start', lines: [11, 11], what: 'Build the whole inorder list.', why: 'At the beginning every value belongs to the tree.' },
  ],
  build: {
    blocks: [[5, 6], [7, 7], [8, 8], [9, 9]],
    tips: [[1, 0, 'This line needs root and m, and they are not known yet.'], [2, 1, 'The right part is built too early. p still stands on the root of the left part.'], [3, 2, 'The function returns before the right part is built, so that part is missing.']],
  },
  say: [
    'Preorder begins with the root. Inorder shows which values are left of the root and which are right of it.',
    'I do not cut the lists. A range in inorder says which part I build, and one pointer in preorder gives the next root.',
    'I build the left part first, because preorder lists it first. When it is done, the pointer stands on the root of the right part.',
    'A map from value to inorder index avoids the search. So it is O(n) time and O(n) space.',
  ],
});

// ---------- 106 ----------
const POST = [4, 5, 2, 6, 3, 1], INO2 = [4, 2, 5, 1, 6, 3];

DSA.lesson(106, {
  pic: d => [A('inorder', d.inorder), A('postorder', d.postorder)],
  hand: {
    preset: 1,
    ask: 'Both lists come from one tree. Which tree is it, written level by level?',
    why: 'Postorder ends with the root, 1. In inorder, 4, 2, 5 are left of it and 6, 3 are right. The root of 6, 3 is 3, and 6 is on its left.',
    wrong: [
      [[1, 2, 3, 4, 5, null, 6], 'Here 6 is the right child of 3. But inorder has 6 before 3, so 6 is on the left.'],
      [[1, 3, 2, 6, null, 4, 5], 'Here the two sides of 1 are exchanged. What stands before 1 in inorder belongs to the left side.'],
    ],
  },
  ideas: [
    {
      name: 'Left side first', cx: ['O(n)', 'O(n)'],
      say: 'Postorder ends with the root, so read it from the end with a pointer p. Find each root in inorder. Build the range before it, then the range after it.',
      code: ['function buildTree(inorder, postorder) {', '  const at = new Map();', '  inorder.forEach((v, i) => at.set(v, i));', '  let p = postorder.length - 1;', '  const build = (lo, hi) => {', '    if (p < 0 || lo > hi) return null;   // p < 0: no value is left', '    const root = { val: postorder[p--], left: null, right: null };', '    const m = at.get(root.val);', '    root.left = build(lo, m - 1);', '    root.right = build(m + 1, hi);', '    return root;', '  };', '  return build(0, inorder.length - 1);', '}'],
      fails: { d: { inorder: [2, 1, 3], postorder: [2, 3, 1] }, why: 'The root 1 is right, and the left range holds only the 2. But p now stands on 3, so the code puts 3 on the left side.' },
      learn: 'The range does not choose the root, p does. So we must build the parts in the order in which p meets them.',
    },
  ],
  best: { name: 'Right side first', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { note: 'Postorder writes the left part, then the right part, then the node. So the root 1 is the last value, and p starts there. In inorder 1 stands at index m = 3: violet is its left part, orange its right part.', panels: [order('postorder', POST, 5, []), split(INO2, 0, 3, 5)] },
    { ask: { q: 'We read postorder from the end. In which order do we meet the parts of a tree?', right: 'Node, right part, left part', wrong: ['Node, left part, right part', 'Right part, left part, node'] },
      note: 'Reading backwards turns the whole order around. Just before the 1 stands the right part, 6, 3, and in front of that the left part, 4, 5, 2. So the next root belongs to the right part.', panels: [order('postorder, with the parts of 1', POST, 5, [], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'r2', 4: 'r2' }), split(INO2, 0, 3, 5)] },
    { ask: { q: 'We build the right part, index 4 to 5. p stands on 3, and 3 is at index 5. What is the right child of 3?', right: 'There is none', wrong: ['The next value at p, 6', 'The value 1'] },
      note: 'Nothing stands after 3 in the range, so its right side is empty and takes no value from p. Then comes the left side of 3, and it takes the 6.', panels: [order('postorder', POST, 3, [4, 5]), split(INO2, 4, 4, 4), T('the tree so far', [1, null, 3, 6], { 6: 'on' })] },
    { ask: { q: 'The right part of 1 is finished. It used 3 and 6. What is at p now?', right: '2, the root of the left part', wrong: ['4, the first value of the left part', '5, the right child of 2'] },
      note: 'The right part used exactly its own values. So p stands on the last value of the left part, and postorder has the root of a part at its end.', panels: [order('postorder', POST, 2, [3, 4, 5]), split(INO2, 0, 1, 2), T('the tree so far', [1, 2, 3, null, null, 6], { 2: 'on' })] },
    { ask: { q: 'Node 2 has a value on each side: 4 and 5. Which one is built first?', right: '5, on the right side', wrong: ['4, on the left side', 'Both orders give the same tree'] },
      note: 'The rule holds in every small part too. p meets 5 first and 4 at the very end. So each call of build must do its right side before its left side.', panels: [order('postorder', POST, 0, [1, 2, 3, 4, 5]), split(INO2, 0, 0, 0), T('the tree is complete', [1, 2, 3, 4, 5, 6], { 4: 'on' })] },
  ],
  parts: [
    { name: 'Places in inorder', lines: [2, 3], what: 'Store the index of each inorder value in a map.', why: 'Each root must be found in inorder. A search in every call would make it O(n²).' },
    { name: 'Start at the end', lines: [4, 4], what: 'p stands on the last value of postorder.', why: 'That value is the root of the whole tree.' },
    { name: 'A range to build', lines: [5, 6], what: 'lo and hi mark a part of inorder. An empty part gives null.', why: 'It returns before p is touched, so an empty side uses no value.' },
    { name: 'Root and cut', lines: [7, 8], what: 'Take the value at p, move p one place to the front, and find the root in inorder.', why: 'The index m divides the range into a left part and a right part.' },
    { name: 'Right, then left', lines: [9, 11], what: 'Build the range after m, then the range before m.', why: 'p moves backwards, so it meets the values of the right part first.' },
    { name: 'Start', lines: [13, 13], what: 'Build the whole inorder list.', why: 'All values belong to the tree.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Where does the reading of postorder begin?', wrong: ['let p = 0;'], why: ['Postorder writes the root last. The first value is the root only when the tree has a single node.'] },
      { line: 7, q: 'Which value is the root of this range?', wrong: ['const root = { val: postorder[hi], left: null, right: null };', 'const root = { val: inorder[hi], left: null, right: null };'], why: ['hi is a place in inorder. The right part has the same hi, so it takes the same root again and never ends.', 'This takes the value at the right end of the range. It is the root only if the root has no right part.'] },
      { line: 9, q: 'Which side is built first?', wrong: ['root.left = build(lo, m - 1);'], why: ['p stands on the root of the right part. The left side would take that value.'] },
      { line: 10, q: 'Which side is built second?', wrong: ['root.right = build(m + 1, hi);'], why: ['Read from the end, the left part comes last. So the left side must be built here, after the right one.'] },
    ],
  },
  say: [
    'Postorder ends with the root. Inorder tells me which values are left and right of that root.',
    'I read postorder from the end with one pointer. Backwards, the order is node, right part, left part.',
    'So I must build the right side before the left side. Otherwise the left side takes the roots of the right side.',
    'With a map for the places in inorder, each value costs one step: O(n) time and O(n) space.',
  ],
});
})();
