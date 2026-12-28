// Full lessons for js/problems/tree-5.js: solve the children, then combine. How to trust a call is taught in 104; each lesson here adds its own point.
(() => {
// A tree with colours and labels given by node index (level order, missing nodes not counted): { 1: 'on' }, { 1: '[4]' }.
const tree = (label, lv, cls = {}, lab = {}) => TR(label, buildTree(lv), i => cls[i] || '', i => lab[i] || '');
const all = (c, ...ids) => Object.fromEntries(ids.map(i => [i, c]));

// 226: example 1. Node 1 is the one we follow.
const INV = [4, 2, 7, 1, 3, 6, 9];

DSA.lesson(226, {
  hand: {
    ask: 'Draw the mirror image of this tree. Which list is right?',
    why: '2 and 7 change places, and each of them takes its children along. Then 9 and 6 change places, and so do 3 and 1.',
    wrong: [
      [[4, 7, 2, 1, 3, 6, 9], 'Only the values 2 and 7 were exchanged. The nodes below them must move together with their parent.'],
      [[4, 7, 2, 6, 9, 1, 3], 'Only the children of the root changed places. The children of 7 and of 2 must change places too.'],
    ],
  },
  ideas: [
    {
      name: 'Write each side at once', cx: ['O(n)', 'O(h)'],
      say: 'The new left side is the mirrored right side, and the new right side is the mirrored left side. Write exactly these two lines.',
      code: ['function invertTree(root) {', '  if (!root) return null;', '  root.left = invertTree(root.right);', '  root.right = invertTree(root.left);', '  return root;', '}'],
      fails: { d: { lv: [2, 1, 3] }, why: 'The first line puts 3 on the left. The second line then reads root.left and finds this 3, not the 1. So 3 stands on both sides, and 1 is lost.' },
      learn: 'Keep both children in variables before you change a link of the node.',
    },
  ],
  best: { name: 'Hold both, then swap', cx: ['O(n)', 'O(h)'] },
  see: () => [
    { ask: { q: 'Node 1 stands at the far left. We swap only the two children of the root. Where is node 1 then?', right: 'In the right half, but still a left child', wrong: ['At the far right, where it belongs', 'Still at the far left'], show: [tree('before', INV, { 3: 'on' })] },
      note: 'Node 2 moved and took 1 and 3 along. But inside this half nothing changed, so 1 still stands on the left of 3.', panels: [tree('only the root has swapped', [4, 7, 2, 6, 9, 1, 3], { 1: 'sel', 2: 'sel', 5: 'on' })] },
    { note: 'Node 2 must swap its children as well. Now 1 is at the far right. On the way down to 1 there were two left turns, and each turn needed its own swap. So every node swaps its two children once.', panels: [tree('node 2 has swapped too', [4, 7, 2, 6, 9, 3, 1], { 2: 'sel', 6: 'hit' })] },
    { ask: { q: 'Now the way of the code. The call for the root first calls both children and waits. Both are done. What has changed in the tree?', right: 'Each half is mirrored, but on its old side', wrong: ['2 and 7 have changed places already', 'Nothing, the calls return copies'], show: [tree('the call for the root is open', INV, { 0: 'on', 1: 'sel', 2: 'sel' })] },
      note: 'The calls changed the links inside the two halves. They gave back node 2 and node 7, and the root keeps them in left and right. Only the root itself still has to swap.', panels: [tree('both calls are done, the root is open', [4, 2, 7, 3, 1, 9, 6], { 0: 'on', ...all('pre', 1, 2, 3, 4, 5, 6) }), L('left', ['node 2']), L('right', ['node 7'])] },
    { ask: { q: 'The next line is root.left = right. Which link of the root leads to node 2 after it?', right: 'None of its two links', wrong: ['root.right, they change together', 'root.left, as before'] },
      note: 'Both links of the root lead to node 7 now, so it is drawn twice. Only our variable left still knows node 2. Without this variable, half of the tree would be gone.', panels: [tree('after root.left = right', [4, 7, 7, 9, 6, 9, 6], { 0: 'on', 1: 'hit', 2: 'bad' }, { 1: 'node 7', 2: 'same node' }), L('left', ['node 2']), L('right', ['node 7'])] },
    { note: 'The last link takes node 2 from the variable. The root now has its two mirrored halves on opposite sides, and it is finished. It returns itself, because its own parent needs a node to link to.', panels: [tree('after root.right = left', [4, 7, 2, 9, 6, 3, 1], { 0: 'on', 1: 'hit', 2: 'hit' })] },
  ],
  parts: [
    { name: 'Nothing here', lines: [2, 2], what: 'A missing node gives back null.', why: 'An empty place moves to the other side like a real child. This also ends the calls.' },
    { name: 'Mirror both halves', lines: [3, 4], what: 'Call both children and keep what they return.', why: 'The variables still know both children when the links change.' },
    { name: 'Change sides', lines: [5, 6], what: 'Put the right half on the left and the left half on the right.', why: 'Each half is already mirrored inside, so this one swap completes the node.' },
    { name: 'Give it back', lines: [7, 7], what: 'Return the same node.', why: 'The parent hangs what it gets into its own link.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What goes to the left side?', wrong: ['root.left = left;', 'root.left = invertTree(root.right);'], why: ['The left half stays on the left. Line 6 puts it on the right too, and the right half is lost.', 'The right half is mirrored already. A second call turns it back to its old order.'] },
      { line: 6, q: 'What goes to the right side?', wrong: ['root.right = root.left;', 'root.right = invertTree(left);'], why: ['root.left changed one line above. It leads to the old right half now.', 'The left half is mirrored already. A second call turns it back to its old order.'] },
      { line: 7, q: 'What does the parent get?', wrong: ['return left;', 'return right;'], why: ['The parent links to the old left child in place of this node, so this node is lost.', 'The parent links to the old right child in place of this node, so this node is lost.'] },
    ],
  },
  say: [
    'In the mirror image, every node has its two children on opposite sides.',
    'I let the recursion mirror both halves, and I keep the two results in variables.',
    'Then I swap them. I need the variables, because the first assignment writes over a link.',
    'Each node is handled once, so it is O(n) time. The call stack takes O(h) space.',
  ],
});

// 572: a big tree where the left 4 has one node too many and the right 4 matches. Indexes: 0:5 1:4 2:4 3:1 4:2 5:1 6:2 7:0.
const BIG = [5, 4, 4, 1, 2, 1, 2, null, null, 0], SMALL = [4, 1, 2];
const SKIP = [1, 3, null, 2];

DSA.lesson(572, {
  hand: {
    preset: 1,
    ask: 'Is the second tree a complete subtree of the first one?',
    why: 'Only node 4 can be the start. But a 0 hangs below its 2, and the second tree has nothing there.',
    wrong: [
      [true, 'The values 4, 1 and 2 do match. But a subtree includes everything down to the leaves, so the 0 belongs to it.'],
    ],
  },
  ideas: [
    {
      name: 'One function for all', cx: ['O(2^m) at worst', 'O(h)'],
      say: 'If the two values are equal, compare the children with the same function. If that fails, look for the small tree in the left and in the right child.',
      code: ['function isSubtree(root, subRoot) {', '  if (!root || !subRoot) return root === subRoot;', '  if (root.val === subRoot.val && isSubtree(root.left, subRoot.left)', '      && isSubtree(root.right, subRoot.right)) return true;', '  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);', '}'],
      fails: { d: { lv: SKIP, sub: [1, 2] }, why: 'The 1 matches. Then the call has to compare 3 with 2. They differ, so it searches below the 3 and finds a 2 there. It says true, but the 3 was skipped.' },
      learn: 'To search is one job, to compare is another. A comparison may never skip a node.',
    },
  ],
  best: { name: 'Search and compare', cx: ['O(m × n)', 'O(h)'] },
  see: () => [
    { ask: { q: 'We compare from the top: 1 fits 1. Next is the pair 3 and 2. What must the comparison do?', right: 'Answer false at once', wrong: ['Look for the 2 below the 3', 'Go one step down in both trees'], show: [tree('big tree of the first idea', SKIP, { 0: 'hit', 1: 'on' }), tree('small tree of the first idea', [1, 2], { 0: 'hit', 1: 'on' })] },
      note: 'So we write a function sameTree(a, b) only for comparing. a and b go down together, always to the same side. If a pair differs, the two trees are not equal.', panels: [tree('first idea, big tree: a stands on 3', SKIP, { 0: 'hit', 1: 'bad' }, { 1: 'a' }), tree('first idea, small tree: b stands on 2', [1, 2], { 0: 'hit', 1: 'bad' }, { 1: 'b' })] },
    { note: 'Now a larger tree of our own, with two nodes of value 4. We start a comparison at the left 4. The pairs 4 and 4, 1 and 1, 2 and 2 are all equal. But sameTree does not stop here. It also visits the empty places below.', panels: [tree('our own big tree, start at the left 4', BIG, { 1: 'hit', 3: 'hit', 4: 'hit' }), tree('small tree', SMALL, all('hit', 0, 1, 2))] },
    { ask: { q: 'The comparison comes to a pair where at least one side is empty. When are the two sides equal?', right: 'Only when both are empty', wrong: ['When the small tree is empty there', 'Always, there is nothing left to compare'] },
      note: 'Below the 2, a is the node 0 and b is empty. The big tree has one node more, so the answer is false. This is why sameTree must go down to the empty places.', panels: [tree('our own big tree: a is the 0', BIG, { 1: 'hit', 3: 'hit', 4: 'hit', 7: 'bad' }, { 7: 'a' }), tree('small tree: b is empty', SMALL, all('hit', 0, 1, 2))] },
    { ask: { q: 'sameTree says false for the left 4. What does the search do with this answer?', right: 'It tries the other nodes as a start', wrong: ['It returns false, the 4 was found', 'It leaves out the 0 and compares again'] },
      note: 'A false closes one start only. The search goes on to 1, 2 and 0, and then to the right 4. This is the job of isSubtree: it moves the start in the big tree, and the small tree is always the whole one.', panels: [tree('our own big tree, pale: starts that failed', BIG, { ...all('out', 0, 1, 3, 4, 7), 2: 'on' }, { 2: 'start' }), tree('small tree', SMALL)] },
    { note: 'From the right 4, all three pairs are equal, and below them both sides are empty everywhere. sameTree says true. One true is enough, so isSubtree passes it up to the root.', panels: [tree('our own big tree: the right 4 matches', BIG, { ...all('out', 0, 1, 3, 4, 7), ...all('hit', 2, 5, 6) }), tree('small tree', SMALL, all('hit', 0, 1, 2))] },
  ],
  parts: [
    { name: 'Compare: an empty side', lines: [2, 2], what: 'If one side is empty, the trees are equal only when the other is empty too.', why: 'Here an extra node below a leaf is found.' },
    { name: 'Compare: two nodes', lines: [3, 3], what: 'The values must be equal, and so must the left sides and the right sides.', why: 'Both trees step down together, so no node can be skipped.' },
    { name: 'Search: the end', lines: [5, 6], what: 'An empty place in the big tree gives false.', why: 'The small tree has at least one node, so it cannot start here.' },
    { name: 'Search: start here', lines: [7, 7], what: 'Compare the whole small tree with the tree at this node.', why: 'If they are equal, nothing else has to be tried.' },
    { name: 'Search: start lower', lines: [8, 8], what: 'Try the same in the left child, then in the right child.', why: 'Only root changes. subRoot stays the top of the small tree.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What does sameTree say when a side is empty?', wrong: ['if (!a || !b) return true;', 'if (!a && !b) return true;'], why: ['An extra node beside an empty place is accepted. In example 2 nobody would notice the 0.', 'If only one side is empty, the next line reads val of null and stops with an error.'] },
      { line: 7, q: 'When has the search found a match?', wrong: ['if (root.val === subRoot.val) return true;', 'if (root.val === subRoot.val) return sameTree(root, subRoot);'], why: ['This looks at one value. The nodes below are never compared.', 'A node with the right value then decides for everything below it. A deeper start is never tried.'] },
      { line: 8, q: 'Where does the search go next?', wrong: ['return isSubtree(root.left, subRoot.left) || isSubtree(root.right, subRoot.right);', 'return isSubtree(root.left, subRoot) && isSubtree(root.right, subRoot);'], why: ['This searches for a part of the small tree. We need all of it, so subRoot must not move.', 'Now the small tree must be in both sides. One place is enough.'] },
    ],
  },
  say: [
    'I need two functions: one picks a start in the big tree, the other compares two trees.',
    'The comparison goes down in both trees together. It stops with false at the first pair that differs.',
    'It goes to the empty places too, because one extra node below makes the match wrong.',
    'If a start fails, I try the left and the right child. Values can repeat, so I cannot stop at the first equal value.',
    'That is O(m × n) time in the worst case, and O(h) space for the calls.',
  ],
});

// 872: 2 has only a right child, and the leaf 3 stands higher than the leaves 5 and 6.
const LF = [1, 2, 3, null, 4, null, null, 5, 6], LF2 = [9, 5, 7, null, null, 6, 4, null, null, 3, 8];

DSA.lesson(872, {
  hand: {
    ask: 'Read the leaves of both trees from left to right. Are the two sequences equal?',
    why: 'Both trees have the leaves 4, 5, 3 in this order. In the first tree, 4 and 5 hang under node 2, and 3 is the right child of the root.',
    wrong: [
      [false, 'The shapes and the upper nodes are different. But only the leaves count, and they are 4, 5, 3 in both trees.'],
    ],
  },
  ideas: [
    {
      name: 'Level by level', cx: ['O(n)', 'O(n)'],
      say: 'Walk through each tree with a queue. Each time a node has no children, write its value down. Then compare the two lists.',
      code: ['function leafSimilar(root1, root2) {', '  const leaves = root => {', '    const out = [], q = root ? [root] : [];', '    for (const node of q) {', '      if (!node.left && !node.right) out.push(node.val);', '      if (node.left) q.push(node.left);', '      if (node.right) q.push(node.right);', '    }', '    return out;', '  };', "  return leaves(root1).join(',') === leaves(root2).join(',');", '}'],
      fails: { d: { a: [1, 2, 3, 4, 5], b: [7, 4, 8, null, null, 5, 3] }, why: 'In the first tree the leaf 3 stands one level higher than 4 and 5. The queue meets it first and writes 3, 4, 5. The second tree gives 4, 5, 3.' },
      learn: 'The level of a leaf does not matter. Only left and right decide the order.',
    },
  ],
  best: { name: 'Join the lists', cx: ['O(n × h) at worst', 'O(n)'] },
  see: () => [
    { ask: { q: 'Here is a tree of our own with the leaves 3, 5 and 6. Which place does the 3 have in the sequence?', right: 'The last, it is on the right side of 1', wrong: ['The first, it stands higher than 5 and 6', 'The last, it has the smallest value'], show: [tree('our own tree, three leaves', LF, all('on', 2, 4, 5))] },
      note: 'All leaves under the left child of 1 come first. All leaves under the right child come after them. This is true at every node, so a node only has to join two lists: left, then right.', panels: [tree('our own tree: left side of 1, then right side', LF, { 0: 'on', ...all('sel', 1, 3, 4, 5), 2: 'r2' })] },
    { ask: { q: 'A leaf gives back a list with its own value. So node 4 gets [5] and [6]. What does node 4 give back?', right: '[5, 6]', wrong: ['[4, 5, 6]', '[5, 4, 6]'] },
      note: 'Node 4 is not a leaf, so its own value does not count. It only puts the two lists behind each other.', panels: [tree('our own tree, label = list given back', LF, { 3: 'on', 4: 'hit', 5: 'hit' }, { 3: '[5, 6]', 4: '[5]', 5: '[6]' })] },
    { ask: { q: 'Node 2 has no left child, but the code calls both sides anyway. What should the empty side give back?', right: 'An empty list', wrong: ['null, for no node', 'A list with a 0 in it'] },
      note: 'Joining [] and [5, 6] gives [5, 6]. So a node with one child needs no special line.', panels: [tree('our own tree, label = list given back', LF, { 1: 'on', ...all('pre', 3, 4, 5) }, { 1: '[5, 6]', 3: '[5, 6]', 4: '[5]', 5: '[6]' })] },
    { ask: { q: 'Someone tests for a leaf with "no left child" only. What does node 2 give back then?', right: '[2], and the leaves 5 and 6 are lost', wrong: ['[5, 6], as before', '[2, 5, 6], one value too many'] },
      note: 'Node 2 is taken for a leaf and returns at once. Nobody visits the nodes below it. A leaf has no left child and no right child, so the test needs both.', panels: [tree('our own tree with the wrong test', LF, { 1: 'bad', ...all('out', 3, 4, 5) }, { 1: '[2]' })] },
    { ask: { q: 'With the right test, tree 1 gives a = [5, 6, 3]. Tree 2 gives b = [5, 6, 3, 8]. We compare each value of a with b. What is the result?', right: 'All equal, the 8 is never read', wrong: ['Not equal, because of the 8', 'An error, because a is too short'], show: [tree('our own tree 1', LF, all('hit', 2, 4, 5)), tree('our own tree 2', LF2, all('hit', 1, 3, 5, 6))] },
      note: 'The walk through a ends before the 8. So we compare the two lengths first. Here they are 3 and 4, and the answer is false.', panels: [tree('our own tree 1', LF, all('hit', 2, 4, 5)), L('a', [5, 6, 3]), tree('our own tree 2', LF2, { ...all('hit', 1, 3, 5), 6: 'bad' }), L('b', [5, 6, 3, 8])] },
  ],
  parts: [
    { name: 'No node', lines: [2, 3], what: 'leaves(node) gives back the leaves under a node. A missing node has none.', why: 'An empty list changes nothing when it is joined.' },
    { name: 'A leaf', lines: [4, 4], what: 'If both children are missing, give back a list with this one value.', why: 'Only here does a value enter a list.' },
    { name: 'Join', lines: [5, 6], what: 'Put the list of the right side behind the list of the left side.', why: 'Every leaf on the left stands before every leaf on the right.' },
    { name: 'Compare', lines: [7, 8], what: 'Get both lists. They need equal lengths and equal values at each index.', why: 'The shapes of the trees are gone now. Only the order of the leaves is left.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is a node a leaf, and what does it give back?', wrong: ['if (!node.left || !node.right) return [node.val];', 'if (!node.left && !node.right) return node.val;'], why: ['A node with one child is taken for a leaf. The leaves below it are lost.', 'The parent calls concat on what its left child gave back. A number has no concat, so the code stops with an error.'] },
      { line: 5, q: 'What does any other node give back?', wrong: ['return [node.val].concat(leaves(node.left), leaves(node.right));', 'return leaves(node.left).concat(leaves(node.right)).sort();'], why: ['The upper nodes enter the list too. Then trees with equal leaves can give different lists.', 'Sorting throws the order away. In example 2 the leaves 2, 3 and 3, 2 would look equal.'] },
      { line: 8, q: 'When are the two lists equal?', wrong: ['return a.every((v, i) => v === b[i]);', 'return a === b;'], why: ['If b is longer, its last values are never read. An empty first tree would fit any tree.', 'This asks if a and b are the same array. They are two arrays, so it is always false.'] },
    ],
  },
  say: [
    'I make the list of leaves for each tree and compare the two lists.',
    'Going level by level gives a wrong order, because leaves can be on different levels.',
    'So I use recursion: a leaf returns a list with its value, and any other node joins left and right.',
    'I compare the lengths too, because one list can be the beginning of the other.',
    'Joining copies values, up to O(n × h). If I push into one shared list instead, it is O(n).',
  ],
});

// 222: nine nodes, the last level ends in the left half. In example 1 it ends in the right half.
const NINE = [1, 2, 3, 4, 5, 6, 7, 8, 9], SIX = [1, 2, 3, 4, 5, 6];
// Edge steps of the page's code for a complete tree with n nodes: the real number, not a formula.
const edgeSteps = n => {
  if (!n) return 0;
  const lh = Math.floor(Math.log2(n)) + 1, rh = Math.floor(Math.log2(n + 1)); if (lh === rh) return lh + rh;
  const half = 2 ** (lh - 2), last = n - (2 ** (lh - 1) - 1);          // places of one half on the last level, nodes on the last level
  return lh + rh + edgeSteps(half - 1 + Math.min(last, half)) + edgeSteps(half - 1 + Math.max(0, last - half));
};

DSA.lesson(222, {
  hand: {
    ask: 'How many nodes does this tree have?',
    why: 'The levels hold 1, 2 and 3 nodes. 1 + 2 + 3 = 6.',
    wrong: [
      [7, 'This is the size when all three levels are full. The last place on the right is empty here.'],
      [3, 'This is the number of levels, not the number of nodes.'],
    ],
  },
  ideas: [
    {
      name: 'Visit every node', cx: ['O(n)', 'O(log n)'],
      say: 'Ask both children for their number of nodes, add the two numbers, and add 1 for the node itself.',
      code: ['function countNodes(root) {', '  if (!root) return 0;', '  return 1 + countNodes(root.left) + countNodes(root.right);', '}'],
      slow: { steps: n => n, why: 'The count is right for any tree. But the task asks for less than O(n), and this code never uses that the tree is complete. In a tiny tree it is still the quicker way.' },
      learn: 'A full tree needs no visit: its height tells its size. So look for full parts.',
    },
  ],
  best: { name: 'Compare the two edges', cx: ['O(log² n)', 'O(log n)'], steps: edgeSteps },
  sizes: { of: 'nodes', n: [10, 1000, 50000] },
  see: () => [
    { ask: { q: 'We walked down the left edge and down the right edge of a complete tree. Each has 3 nodes. What do we know about the two places marked "?"', right: 'Both hold a node', wrong: ['Both may be empty', 'Only the left one is certain to hold a node'], show: [tree('another tree: only the edges are known', [1, 2, 3, 4, '?', '?', 7], all('sel', 0, 1, 2, 3, 6))] },
      note: 'The last level is filled from the left. The right edge reaches 7, the last place of this level. So every place before it is filled as well. Two short walks prove that the whole tree is full.', panels: [tree('another tree: all places are filled', [1, 2, 3, 4, 5, 6, 7], { ...all('sel', 0, 1, 2, 3, 6), ...all('hit', 4, 5) })] },
    { note: 'How many nodes does a full tree have? The levels hold 1, 2 and 4 nodes, always twice as many as before. Their sum, 7, is one less than the next level would hold, which is 8. So h full levels have 2^h − 1 nodes.', panels: [L('nodes on each level', [1, 2, 4]), L('the next level would hold', [8]), L('sum of three levels', ['8 − 1 = 7'])] },
    { ask: { q: 'This is a tree of our own. The left edge has lh = 4 nodes, the right edge rh = 3. What can we say about the size, only from these two numbers?', right: 'It is one of 8 to 14', wrong: ['It is exactly 2^4 − 1 = 15', 'It is exactly 2^3 − 1 = 7'], show: [tree('our own tree with nine nodes', NINE, { 0: 'on', ...all('sel', 1, 3, 7), ...all('r2', 2, 6) })] },
      note: 'Three levels are full, which makes 7. The fourth level holds at least 1 node and at most 7. The edges cannot tell more. So node 1 counts itself and asks its two children.', panels: [tree('our own tree: the edges have different lengths', NINE, { 0: 'on', ...all('sel', 1, 3, 7), ...all('r2', 2, 6) }, { 0: 'lh 4, rh 3' })] },
    { ask: { q: 'The last level ends at node 9, in the left half. Which half of the tree is certainly full?', right: 'The right half', wrong: ['The left half', 'Neither of the two'] },
      note: 'The last level never reaches the right half. So that half has only the levels above, and these are always full. Node 3 has two edges of 2 nodes and answers 2² − 1 = 3 at once.', panels: [tree('our own tree, label = count given back', NINE, { 0: 'on', ...all('hit', 2, 5, 6), ...all('r2', 7, 8) }, { 2: '3' })] },
    { ask: { q: 'Now example 1. The last level ends at node 6, in the right half. What changes?', right: 'The left half is full now', wrong: ['The right half is full again', 'Both halves have a gap'], show: [tree('example 1', SIX, { 0: 'on', 5: 'r2' })] },
      note: 'To reach the right half, the last level had to fill the left half first. So at every node, at least one of the two children answers with the formula.', panels: [tree('example 1: label = count given back', SIX, { 0: 'on', ...all('hit', 1, 3, 4), 5: 'r2' }, { 1: '3' })] },
    { ask: { q: 'Back to nine nodes. On each level, how many calls have to ask their own children?', right: 'At most one', wrong: ['At most two', 'About half of them'], show: [tree('our own tree with nine nodes', NINE, all('r2', 7, 8))] },
      note: 'Only 1 and 2 had to ask further. 3, 4 and 5 answered at once, and 6 to 9 were never called. So there are about log n levels, and on each one we walk a few edges of at most log n nodes.', panels: [tree('our own tree, label = count given back', NINE, { ...all('on', 0, 1), ...all('hit', 2, 3, 4), ...all('out', 5, 6, 7, 8) }, { 0: '9', 1: '5', 2: '3', 3: '3', 4: '1' })] },
  ],
  parts: [
    { name: 'Nothing here', lines: [2, 2], what: 'An empty tree has 0 nodes.', why: 'A node on the last but one level can have a missing child.' },
    { name: 'Walk the edges', lines: [3, 5], what: 'Count the nodes on the way left, left, left and on the way right, right, right.', why: 'These two walks are short: a complete tree has only about log n levels.' },
    { name: 'Full: use the formula', lines: [6, 6], what: 'If both edges are equally long, return 2 to the power of lh, minus 1.', why: 'Equal edges in a complete tree mean that every level is full.' },
    { name: 'Not full: ask', lines: [7, 7], what: 'Count this node and add the counts of both children.', why: 'One of the two calls is always a full tree, so only one goes on.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we measure the right edge?', wrong: ['for (let n = root; n; n = n.right || n.left) rh++;'], why: ['This turns left where the right child is missing. In example 3 both edges then have 2 nodes, and the formula gives 3.'] },
      { line: 6, q: 'What do we return when the edges are equal?', wrong: ['if (lh === rh) return 2 ** lh;', 'if (lh === rh) return 2 ^ lh - 1;'], why: ['That is the size of the next level. All levels above it together have one node less.', 'In JavaScript ^ is not a power. It works on bits (XOR), and a single node would give 2.'] },
      { line: 7, q: 'What do we return when the edges differ?', wrong: ['return 1 + countNodes(root.left) + 2 ** (rh - 1) - 1;', 'return countNodes(root.left) + countNodes(root.right);'], why: ['This takes the right half as always full. In example 1 the last level ends in that half.', 'The node itself is not counted. Each node that asks its children is then missing.'] },
    ],
  },
  say: [
    'Counting every node is O(n). I want to use that the tree is complete.',
    'If the left edge and the right edge are equally long, the tree is full. Then its size is 2 to the power h, minus 1.',
    'If not, I add 1 and ask both children. One of them is always full and answers at once.',
    'So only one path goes down: log n levels, with edge walks of log n on each. That is O(log² n) time.',
    'The call stack takes O(log n) space.',
  ],
});

// 427: all cells are 1 but the last one, so three quarters are leaves with 1 and the last quarter is a node.
const Q = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 0]];
const grid = (label, cls = () => '') => G('our own grid: ' + label, Q.map((r, i) => r.map((v, j) => ({ v, c: cls(i, j) }))), { rh: ['r0', 'r1', 'r2', 'r3'], ch: ['c0', 'c1', 'c2', 'c3'] });
const block = (r, c, size, cl) => (i, j) => (i >= r && i < r + size && j >= c && j < c + size ? cl : '');
const mix = (...fs) => (i, j) => fs.reduce((c, f) => f(i, j) || c, '');
const four = (...xs) => L('answers: tl, tr, bl, br', xs);

DSA.lesson(427, {
  hand: {
    ask: 'Write the quad tree as lists: a number for a leaf, four children for a node. Which one is right?',
    why: 'Three quarters have equal cells: 1, 0 and 1. The bottom left quarter holds a 0 and three 1s, so it needs four children.',
    wrong: [
      [[1, 0, 1, 1], 'The bottom left quarter is not all 1. It holds one 0, so it cannot be a leaf.'],
      [[[1, 1, 1, 1], [0, 0, 0, 0], [0, 1, 1, 1], [1, 1, 1, 1]], 'Here every block is cut down to single cells. A block with equal cells must stay one leaf.'],
      [[1, [0, 1, 1, 1], 0, 1], 'The order of the children is top left, top right, bottom left, bottom right. Here the two in the middle are exchanged.'],
    ],
  },
  ideas: [
    {
      name: 'Look, then cut', cx: ['O(n² log n)', 'O(log n)'],
      say: 'Add up the cells of the block. If the sum is 0 or the number of cells, the block is a leaf. If not, cut it and do the same with each quarter.',
      code: ['function construct(grid) {', '  const build = (r, c, size) => {', '    let sum = 0;', '    for (let i = r; i < r + size; i++)', '      for (let j = c; j < c + size; j++) sum += grid[i][j];', '    if (sum === 0 || sum === size * size) return { val: sum > 0, isLeaf: true };', '    const h = size / 2;', '    return { val: true, isLeaf: false,', '      topLeft: build(r, c, h), topRight: build(r, c + h, h),', '      bottomLeft: build(r + h, c, h), bottomRight: build(r + h, c + h, h) };', '  };', '  return build(0, 0, grid.length);', '}'],
      slow: { steps: n => n * n * (Math.log2(n) + 1), why: 'In a grid like a chessboard, a cell is read for the whole grid, for its quarter, for the quarter of that, and so on. That is once for every block size.' },
      learn: 'If the four quarters are built first, they already know if their cells are equal. Ask them.',
    },
  ],
  best: { name: 'Build, then merge', cx: ['O(n²)', 'O(log n)'], steps: n => n * n },
  sizes: { of: 'rows', n: [4, 16, 64] },
  see: () => [
    { ask: { q: 'This grid is not example 1. All cells are 1 except one. How often does the first idea read the 0 in the corner?', right: '3 times', wrong: ['Once', '16 times'], show: [grid('one 0 in the corner', block(3, 3, 1, 'on'))] },
      note: 'It reads the 0 in the block of size 4, in the quarter of size 2 and in the cell of size 1. We want to read it only in the last one, and get the larger blocks from the smaller ones.', panels: [grid('three blocks around the 0', mix(block(0, 0, 4, 'pre'), block(2, 2, 2, 'sel'), block(3, 3, 1, 'on')))] },
    { ask: { q: 'A block is given by its top left cell (r, c) and its size. The marked block is r = 2, c = 2, size = 2. Where does its top right quarter start?', right: 'Row 2, column 3', wrong: ['Row 0, column 1', 'Row 3, column 2'], show: [grid('the block r = 2, c = 2, size = 2', block(2, 2, 2, 'sel'))] },
      note: 'Half the size is h = 1. Going right adds h to the column, going down adds h to the row. Both start from the corner of this block, not from the corner of the grid.', panels: [grid('top right quarter: r, c + h', mix(block(2, 2, 2, 'sel'), block(2, 3, 1, 'on')))] },
    { ask: { q: 'In the top left quarter, the four cells gave back leaf 1, leaf 1, leaf 1, leaf 1. What does the call for this quarter give back?', right: 'One leaf 1', wrong: ['A node with four leaves', 'A list of four values'], show: [grid('the top left quarter', block(0, 0, 2, 'sel'))] },
      note: 'Four equal leaves mean that all cells of the block are equal, so they merge into one leaf. We read no cell again. The code calls the four answers tl, tr, bl and br: top left, top right, bottom left, bottom right.', panels: [grid('this block is one leaf', block(0, 0, 2, 'hit')), four('leaf 1', 'leaf 1', 'leaf 1', 'leaf 1')] },
    { ask: { q: 'The bottom right quarter gets leaf 1, leaf 1, leaf 1, leaf 0. It becomes a node with four children, and our code writes val = true into it. What does this val tell us?', right: 'Nothing, val counts only in a leaf', wrong: ['All cells below are 1', 'Most cells below are 1'] },
      note: 'The block is mixed, so it has no single value. But the field val must hold something, and any value is allowed. The important field is isLeaf = false.', panels: [grid('this block is a node', block(2, 2, 2, 'bad')), four('leaf 1', 'leaf 1', 'leaf 1', 'leaf 0')] },
    { ask: { q: 'Now the whole grid. The four answers all have val = true. What stops them from merging?', right: 'br is not a leaf', wrong: ['Nothing, they become one leaf 1', 'The code reads the 0 in the corner again'] },
      note: 'If we compared only val, the 0 in the corner would disappear. So the test has two parts for each quarter: it is a leaf, and its val is the same as the val of tl.', panels: [grid('three leaves and one node', mix(block(0, 0, 4, 'hit'), block(2, 2, 2, 'bad'))), four('leaf 1', 'leaf 1', 'leaf 1', 'node, val true')] },
    { note: 'The finished tree. The three merged quarters are single leaves. Only the mixed quarter keeps its four children, in the order tl, tr, bl, br.', panels: [GR('quad tree: * is a node with four children', [
      { id: 0, v: '*', x: 0.5, y: 0, c: 'on' }, { id: 1, v: 1, x: 0.05, y: 0.45, c: 'hit', lab: 'tl' }, { id: 2, v: 1, x: 0.3, y: 0.45, c: 'hit', lab: 'tr' }, { id: 3, v: 1, x: 0.55, y: 0.45, c: 'hit', lab: 'bl' }, { id: 4, v: '*', x: 0.8, y: 0.45, c: 'bad', lab: 'br' },
      { id: 5, v: 1, x: 0.4, y: 0.9, c: '', lab: 'tl' }, { id: 6, v: 1, x: 0.6, y: 0.9, c: '', lab: 'tr' }, { id: 7, v: 1, x: 0.8, y: 0.9, c: '', lab: 'bl' }, { id: 8, v: 0, x: 1, y: 0.9, c: '', lab: 'br' },
    ], [1, 2, 3, 4].map(b => ({ a: 0, b, c: '' })).concat([5, 6, 7, 8].map(b => ({ a: 4, b, c: '' }))))] },
  ],
  parts: [
    { name: 'One cell', lines: [2, 3], what: 'build works on the block at row r, column c. A block of size 1 is a leaf.', why: 'This is the only place where a cell of the grid is read.' },
    { name: 'Four quarters', lines: [4, 6], what: 'Build the four quarters of half the size, and keep the four answers.', why: 'The block can decide only after its quarters have answered.' },
    { name: 'Merge', lines: [7, 9], what: 'If all four are leaves with the same val, return one leaf.', why: 'Then all cells of the block are equal, and such a block must not be cut.' },
    { name: 'Or keep them', lines: [10, 12], what: 'If not, return a node with the four answers as its children.', why: 'The quarters are finished already, so they only have to be linked.' },
    { name: 'Start', lines: [13, 13], what: 'Build the block that starts at (0, 0) and has the size of the grid.', why: 'The whole grid follows the same rule as every smaller block.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Where do the two upper quarters start?', wrong: ['const tl = build(r, c, h), tr = build(r + h, c, h);', 'const tl = build(0, 0, h), tr = build(0, h, h);'], why: ['r + h goes down. So tr becomes the bottom left quarter.', 'These corners are right for the whole grid only. A smaller block would read cells outside of itself.'] },
      { line: 6, q: 'Where do the two lower quarters start?', wrong: ['const bl = build(r, c + h, h), br = build(r + h, c + h, h);', 'const bl = build(h, c, h), br = build(h, c + h, h);'], why: ['c + h goes to the right. So bl becomes the top right quarter.', 'The row must be counted from this block: r + h. The row h alone is right only for blocks that start at row 0.'] },
      { line: 7, q: 'When do the four quarters merge?', wrong: ['if ([tl, tr, bl, br].every(q => q.val === tl.val)) {', 'if ([tl, tr, bl, br].every(q => q.isLeaf)) {'], why: ['A mixed quarter has val = true, so it looks like a leaf 1. Its 0s would disappear.', 'Four leaves can hold different values. The cells 0, 1, 1, 0 would become one leaf.'] },
    ],
  },
  say: [
    'If I look at every block before I cut it, I read each cell once for every block size.',
    'So I go the other way: a single cell is a leaf, and I build each block from its four quarters.',
    'If all four are leaves with the same value, I return one leaf. If not, I return a node with four children.',
    'I must test isLeaf too, because the val of a mixed block means nothing.',
    'Each cell is read once, so it is O(n²) time for an n by n grid. The stack is only O(log n) deep.',
  ],
});

// 337: example 1. Indexes: 0:3 1:2 2:5 3:4 4:1. The best plan skips 3 and also its child 2.
const HR = [3, 2, 5, null, 4, null, 1];
const pairs = (label, cls, lab) => tree(label, HR, cls, lab);

DSA.lesson(337, {
  hand: {
    ask: 'What is the most money the thief can take here?',
    why: 'The thief takes 4 and 5. House 5 is a child of 3, house 4 is a child of 2, and both parents are skipped. 4 + 5 = 9.',
    wrong: [
      [8, 'This is 3 + 4 + 1: the top house and the last level. It is allowed, but 4 + 5 is more.'],
      [12, 'This is 3 + 4 + 5. But 5 is a direct child of 3, so the alarm goes off.'],
    ],
  },
  ideas: [
    {
      name: 'Every second level', cx: ['O(n)', 'O(h)'],
      say: 'Linked houses are always on neighbouring levels. So add up levels 0, 2, 4 and so on, and levels 1, 3, 5 and so on. Return the larger sum.',
      code: ['function rob(root) {', '  const sums = [0, 0];', '  const walk = (node, depth) => {', '    if (!node) return;', '    sums[depth % 2] += node.val;', '    walk(node.left, depth + 1);', '    walk(node.right, depth + 1);', '  };', '  walk(root, 0);', '  return Math.max(sums[0], sums[1]);', '}'],
      fails: { d: { lv: [4, 1, null, 2, null, 3] }, why: 'The levels hold 4, 1, 2, 3. The two sums are 4 + 2 = 6 and 1 + 3 = 4. But 4 + 3 = 7 is allowed too. It skips two levels in a row.' },
      learn: 'Decide for each house alone: rob it or skip it. A skipped house does not force its children.',
    },
    {
      name: 'Try both at each house', cx: ['O(2^n) at worst', 'O(h)'],
      say: 'Rob the house and add the best results of its grandchildren. Or skip it and add the best results of its children. Return the larger sum.',
      code: ['function rob(root) {', '  if (!root) return 0;', '  let take = root.val;', '  if (root.left) take += rob(root.left.left) + rob(root.left.right);', '  if (root.right) take += rob(root.right.left) + rob(root.right.right);', '  const skip = rob(root.left) + rob(root.right);', '  return Math.max(take, skip);', '}'],
      slow: { steps: n => { let a = 1, b = 3; for (let i = 2; i <= n; i++) [a, b] = [b, 3 + a + b]; return b; }, why: 'Each house is called by its parent and by its grandparent. In a chain of houses the calls grow by about 1.6 times per house. A tree can have 10,000 houses.' },
      learn: 'We asked the grandchildren only to get the best without the child. The child can report that number itself.',
    },
  ],
  best: { name: 'Two numbers per house', cx: ['O(n)', 'O(h)'], steps: n => 2 * n + 1 },
  sizes: { of: 'houses in a chain', n: [10, 20, 40] },
  see: () => [
    { ask: { q: 'Each half gives back one number, its best result: 4 on the left, 5 on the right. House 3 is robbed. Which of the two numbers may it add?', right: 'Only the 4', wrong: ['Both of them', 'Only the 5'], show: [pairs('label = best of this half', { 0: 'on', 1: 'sel', 2: 'sel' }, { 1: 'best 4', 2: 'best 5' })] },
      note: 'The 5 comes from robbing house 5, a child of 3. The 4 comes from house 4, and house 2 is skipped. One number does not tell us which case it was. So each house reports two: take, the best of its subtree if it is robbed, and skip, the best if it is not.', panels: [pairs('how the two results were made', { 0: 'on', 3: 'hit', 2: 'bad' }, { 1: 'skipped', 2: 'robbed' })] },
    { ask: { q: 'We write the two numbers as a pair: [take, skip]. First robbed, then skipped. What does the leaf 4 give back?', right: '[4, 0]', wrong: ['[4, 4]', '[0, 4]'] },
      note: 'Robbed, it brings 4. Skipped, there is nothing below, so 0. A missing child gives [0, 0], because there is nothing to win in both cases.', panels: [pairs('label = [take, skip]', { 3: 'on' }, { 3: '[4, 0]' })] },
    { ask: { q: 'House 2 gets [4, 0] from its child. For its own take, which number does it add to 2?', right: '0, the skip of the child', wrong: ['4, the larger number', '4 + 0, the whole pair'] },
      note: 'If 2 is robbed, 4 must be skipped: take = 2 + 0 = 2. If 2 is skipped, its child is free: skip = 4. House 2 cannot choose yet: it does not know if its parent 3 will be robbed. So it reports both, and the parent takes the one that fits.', panels: [pairs('label = [take, skip]', { 1: 'on', 3: 'pre' }, { 1: '[2, 4]', 3: '[4, 0]' })] },
    { note: 'The right half in the same way. House 1 is a leaf: [1, 0]. For house 5, take = 5 + 0 = 5, and skip = the larger of 1 and 0 = 1.', panels: [pairs('label = [take, skip]', { 2: 'on', ...all('pre', 1, 3, 4) }, { 1: '[2, 4]', 2: '[5, 1]', 3: '[4, 0]', 4: '[1, 0]' })] },
    { ask: { q: 'House 3 is skipped. The pairs of its children are [2, 4] and [5, 1]. What does skip add up to?', right: '4 + 5 = 9', wrong: ['2 + 5 = 7', '4 + 1 = 5'] },
      note: 'Each child is free, so each one gives the larger number of its pair. House 2 is skipped and house 5 is robbed. So a parent and its child can both be skipped. This is the case that the levels missed.', panels: [pairs('house 3 is skipped', { 0: 'on', 2: 'hit', 3: 'hit' }, { 0: 'skip 9', 1: '[2, 4]', 2: '[5, 1]' })] },
    { ask: { q: 'For its take, house 3 adds the two skips: 3 + 4 + 1 = 8. Suppose there were ten more levels below. How many numbers would it need from each child?', right: 'Still two', wrong: ['Two for each level', 'One for each house below'] },
      note: 'The rule links a house only to its direct children. Everything deeper is already inside the two numbers of the child. So one visit per house is enough. At the root we take the larger of 8 and 9.', panels: [pairs('label = [take, skip]', { 0: 'hit', ...all('pre', 1, 2, 3, 4) }, { 0: '[8, 9]', 1: '[2, 4]', 2: '[5, 1]', 3: '[4, 0]', 4: '[1, 0]' })] },
  ],
  parts: [
    { name: 'No house', lines: [2, 3], what: 'dfs gives back a pair: the best if robbed, the best if skipped. No house gives two zeroes.', why: 'So a house with one child needs no special line.' },
    { name: 'Ask the children', lines: [4, 5], what: 'Get the pair of the left child and the pair of the right child.', why: 'These four numbers hold all we need from below.' },
    { name: 'Rob this house', lines: [6, 6], what: 'Its own money plus the skip number of both children.', why: 'A direct child of a robbed house must be skipped.' },
    { name: 'Skip this house', lines: [7, 7], what: 'For each child, add the larger number of its pair.', why: 'Now the children are free, and each one chooses for itself.' },
    { name: 'Report and answer', lines: [8, 10], what: 'Return both numbers. After the last call, take the larger one of the root.', why: 'The root has no parent, so it may be robbed or skipped.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we get when this house is robbed?', wrong: ['const take = node.val + takeL + takeR;', 'const take = node.val + Math.max(takeL, skipL) + Math.max(takeR, skipR);'], why: ['The house and its children are robbed together. That sets off the alarm.', 'The larger number can be the one with the child robbed. Then two linked houses are robbed.'] },
      { line: 7, q: 'What do we get when this house is skipped?', wrong: ['const skip = takeL + takeR;', 'const skip = Math.max(takeL + takeR, skipL + skipR);'], why: ['This forces both children to be robbed. In example 1 it is better to skip house 2.', 'Both children must then do the same. In example 1 the best plan robs 5 and skips 2.'] },
      { line: 10, q: 'What is the answer for the whole tree?', wrong: ['return dfs(root)[0];', 'return dfs(root)[0] + dfs(root)[1];'], why: ['This always robs the root. In example 1 skipping it is better: 9 and not 8.', 'The two numbers are two different plans. We can follow only one of them.'] },
    ],
  },
  say: [
    'For each house there are two cases: I rob it or I skip it.',
    'If I return only the best number, the parent does not know if the child was robbed. So I return both.',
    'Robbed means its own money plus the skip number of both children.',
    'Skipped means that each child gives the larger of its two numbers.',
    'One visit per house: O(n) time, and O(h) space for the call stack.',
  ],
});
})();
