// Full lessons for js/problems/tree-1.js: walks that go down with a limit and come back with a value, and walks level by level.
(() => {
// A tree with colours and labels given by node value: T('...', lv, { on: [2] }, { 4: 1 }). All values in these pictures are different.
const T = (label, lv, cls = {}, lab = {}) => {
  const t = buildTree(lv), v = i => t.nodes[i].v;
  return TR(label, t, i => Object.keys(cls).find(c => cls[c].includes(v(i))) || '', i => (lab[v(i)] === undefined ? '' : String(lab[v(i)])));
};

// 110: the tree of example 3. The top node is fine, but 2 and 3 are not.
const LEAN = [1, 2, 3, 4, null, null, 5, 6, null, null, 7];

DSA.lesson(110, {
  hand: {
    preset: 2,
    ask: 'Look at every node, not only at the top. Is this tree balanced?',
    why: 'Node 2 has two levels on its left and nothing on its right. The difference is 2, so the tree is not balanced.',
    wrong: [
      [true, 'This looks only at node 1. Both of its sides are 3 high, but the rule must hold at every node, and node 2 breaks it.'],
    ],
  },
  ideas: [
    {
      name: 'Measure at every node', cx: ['O(n²)', 'O(h)'],
      say: 'Write a function that measures the height of a subtree. Then visit every node, measure its two sides and compare them.',
      code: ['function isBalanced(root) {', '  const height = n => (n ? 1 + Math.max(height(n.left), height(n.right)) : 0);', '  let ok = true;', '  const visit = n => {', '    if (!n) return;', '    if (Math.abs(height(n.left) - height(n.right)) > 1) ok = false;', '    visit(n.left);', '    visit(n.right);', '  };', '  visit(root);', '  return ok;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'Each visit walks through the whole subtree below the node again. In a tree that is one long chain, this adds up to about n² / 2 steps.' },
      learn: 'To measure the top node, height already walks through every other node. Can it do the test on the way?',
    },
  ],
  best: { name: 'Test while measuring', cx: ['O(n)', 'O(h)'], steps: n => n },
  sizes: { of: 'nodes', n: [10, 1000, 5000] },
  see: () => [
    { ask: { q: 'The first idea measures both sides of node 1, then of node 2, then of node 4, and so on. How often is node 6 measured?', right: 'Once for each node above it', wrong: ['Once, like every other node', 'Twice, once for each side'], show: [T('example 3', LEAN, { on: [6] })] },
      note: 'Node 6 lies below 4, below 2 and below 1, so it is measured 3 times. Its height is 1 every time. We want to find it once and hand it up.', panels: [T('label = how often a node is measured', LEAN, { on: [6], sel: [1, 2, 4] }, { 1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 3 })] },
    { ask: { q: 'Node 2 wants to compare its two sides. What must the call for node 4 give back to it?', right: 'The height of node 4', wrong: ['True or false: is node 4 balanced?', 'The heights of all nodes below 4'] },
      note: 'One number is enough. Node 6 gave back 1. Node 4 adds itself to its higher side and gives back 1 + 1 = 2. So the lower nodes must finish before the upper ones.', panels: [T('label = height given back', LEAN, { on: [4], pre: [6] }, { 6: 1, 4: 2 }), L('ok', ['true'])] },
    { ask: { q: 'Node 2 has L = 2 and R = 0, so it breaks the rule. Node 1 still waits for a height to compare. What does node 2 give back?', right: '3, its real height', wrong: ['false, because the rule is broken', '2, the difference it found'] },
      note: 'Two things happen at node 2. It writes the bad news into ok, which stands outside all calls. And it gives back 1 + 2 = 3, because its parent asked for a height.', panels: [T('label = height given back', LEAN, { bad: [2], pre: [4, 6] }, { 6: 1, 4: 2, 2: 3 }), L('ok', ['false'])] },
    { ask: { q: 'The right side is done too. Node 1 gets L = 3 and R = 3. What is ok after its test?', right: 'false, nothing sets it back', wrong: ['true, the last test went well', 'false, because 3 is too high'] },
      note: 'Node 1 itself is fine. But ok only ever changes from true to false, so one bad node anywhere decides the answer. The 4 that node 1 gives back is not used by anybody.', panels: [T('label = height given back', LEAN, { on: [1], bad: [2, 3], pre: [4, 5, 6, 7] }, { 1: 4, 2: 3, 3: 3, 4: 2, 5: 2, 6: 1, 7: 1 }), L('ok', ['false'])] },
  ],
  parts: [
    { name: 'The shared answer', lines: [2, 2], what: 'ok says whether every node tested so far is balanced.', why: 'It stands outside height, so every call can write to it.' },
    { name: 'Ask both sides', lines: [3, 5], what: 'A missing node has height 0. A real node first gets the heights of its two sides.', why: 'The test needs both numbers, so the children must finish first.' },
    { name: 'Record', lines: [6, 6], what: 'If L and R differ by more than 1, set ok to false.', why: 'Both heights are here already, so the test costs no extra walk.' },
    { name: 'Return', lines: [7, 7], what: 'Give the height to the parent: the higher side plus this node.', why: 'The parent needs a height for its own test, even when this node failed.' },
    { name: 'Start and answer', lines: [9, 10], what: 'Measure the whole tree once, then return ok.', why: 'The height of the root is thrown away. We wanted only the tests made on the way.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What does a node do with its test?', wrong: ['ok = Math.abs(L - R) <= 1;', 'if (Math.abs(L - R) > 1) return false;', 'if (L !== R) ok = false;'], why: ['Every later test writes over the earlier ones. The root is tested last, so only the root counts.', 'ok stays true, so the answer is always true. And the parent gets false where it needs a height.', 'This is too strict. A difference of 1 is allowed.'] },
      { line: 7, q: 'What does the parent get?', wrong: ['return Math.max(L, R);', 'return 1 + L + R;', 'return ok;'], why: ['The node does not count itself. Every height is then 0, and no difference is ever found.', 'This counts all nodes of the subtree. In example 1 the sides have 1 and 3 nodes, but the heights are 1 and 2.', 'In the subtraction above, true counts as 1. So every real subtree looks 1 high, and no difference is found.'] },
    ],
  },
  say: [
    'A tree is balanced only if every node passes the test, so checking the root is not enough.',
    'If I measure the heights again at every node, a long chain costs O(n²).',
    'A height function visits all nodes anyway. At each node it has both heights, so I test there.',
    'The call returns the height, because the parent needs it. A failure goes into a flag outside.',
    'Each node is visited once: O(n) time, and O(h) space for the call stack.',
  ],
});

// 543: the tree of example 2. The longest path turns at node 2 and does not touch the root.
const BEND = [1, 2, null, 3, 4, 5, null, null, 6, 7];

DSA.lesson(543, {
  call: (f, d) => f(DSA.tree.from(d.lv)),
  hand: {
    ask: 'How many links does the longest path in this tree have?',
    why: 'Walk from 4 up to 2, up to 1 and down to 3. That is 3 links, and no path is longer.',
    wrong: [
      [4, 'This counts the nodes 4, 2, 1 and 3. The task counts the links between them.'],
      [2, 'This is the longest way down from the root. A path may also come up from one side and go down the other.'],
    ],
  },
  ideas: [
    {
      name: 'Through the root', cx: ['O(n)', 'O(h)'],
      say: 'The longest path should go through the top. So measure the left side and the right side of the root, and add the two heights.',
      code: ['function diameterOfBinaryTree(root) {', '  const height = n => (n ? 1 + Math.max(height(n.left), height(n.right)) : 0);', '  return height(root.left) + height(root.right);', '}'],
      fails: { d: { lv: BEND }, why: 'The root has nothing on its right, so this finds only the way down with 4 links. The path 7, 5, 3, 2, 4, 6 stays below the root and has 5.' },
      learn: 'Any node can be the top of the longest path, so every node must add its two heights.',
    },
    {
      name: 'Try every node', cx: ['O(n²)', 'O(h)'],
      say: 'Visit every node. Measure its two sides, add the heights and keep the largest sum.',
      code: ['function diameterOfBinaryTree(root) {', '  const height = n => (n ? 1 + Math.max(height(n.left), height(n.right)) : 0);', '  let best = 0;', '  const visit = n => {', '    if (!n) return;', '    best = Math.max(best, height(n.left) + height(n.right));', '    visit(n.left);', '    visit(n.right);', '  };', '  visit(root);', '  return best;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'The height of a low node is measured again for every node above it. In a long chain that is about n² / 2 steps.' },
      learn: 'One height walk from the root already gets both heights at every node. It can add them right there.',
    },
  ],
  best: { name: 'Add while measuring', cx: ['O(n)', 'O(h)'], steps: n => n },
  sizes: { of: 'nodes', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Follow the marked path from 7 to 6. It goes up first and then down. How often can a path turn from up to down?', right: 'Once at most', wrong: ['Once on every level', 'Once on each side of the root'], show: [T('example 2 and its longest path', BEND, { sel: [7, 5, 3, 2, 4, 6] })] },
      note: 'After a step down, the only way up is the same link back, and that is not allowed. So every path has one highest node. Here it is node 2. If each node tests the paths that have it on top, no path is missed.', panels: [T('node 2 is the top of this path', BEND, { on: [2], sel: [7, 5, 3, 4, 6] })] },
    { ask: { q: 'Below node 2, the left side has height 3 and the right side has height 2. How many links has the longest path with node 2 on top?', right: '3 + 2 = 5', wrong: ['3 + 2 + 1 = 6', '3, the higher side'] },
      note: 'Going down from 2 to 7 uses one link for each node it reaches: 3, 5 and 7. So a side of height 3 gives exactly 3 links. The other side gives 2. best becomes 5.', panels: [T('label = height given back', BEND, { on: [2], sel: [7, 5, 3, 4, 6] }, { 7: 1, 5: 2, 3: 3, 6: 1, 4: 2 }), L('best', [5])] },
    { ask: { q: 'Now node 1 wants a path that comes down into node 2. Which part below node 2 can this path use?', right: 'Only one side, the higher one', wrong: ['Both sides, all 5 links', 'Neither side, node 2 is its end'] },
      note: 'A path from node 1 enters node 2 from above. It can go on to 3 or to 4, but not to both. So node 2 gives back 1 + 3 = 4. The 5 is only recorded in best.', panels: [T('label = height given back', BEND, { on: [2], sel: [1, 3, 5, 7], out: [4, 6] }, { 7: 1, 5: 2, 3: 3, 6: 1, 4: 2, 2: 4 }), L('best', [5])] },
    { ask: { q: 'Node 1 gets L = 4 and R = 0, so its own sum is 4. What is the answer for the whole tree?', right: '5, the value in best', wrong: ['4, since node 1 comes last', '9, since both paths count'] },
      note: 'best keeps the largest sum of all nodes. Node 1 also gives back a 5, but that is its height, 1 + 4. The two numbers are equal here only by chance.', panels: [T('label = height given back', BEND, { on: [1], hit: [2], pre: [3, 4, 5, 6, 7] }, { 7: 1, 5: 2, 3: 3, 6: 1, 4: 2, 2: 4, 1: 5 }), L('best', [5])] },
  ],
  parts: [
    { name: 'The best so far', lines: [2, 2], what: 'best holds the most links found at any node.', why: 'It starts at 0, which is right for a tree with one node.' },
    { name: 'Ask both sides', lines: [3, 5], what: 'A missing side has height 0. Otherwise get the height of each side first.', why: 'The sum at this node needs both numbers.' },
    { name: 'Record', lines: [6, 6], what: 'Test the longest path that has this node on top.', why: 'It goes as deep as possible on both sides, so it has L + R links.' },
    { name: 'Return', lines: [7, 7], what: 'Give the parent the higher side plus this node.', why: 'A path that comes from the parent can go down only one side.' },
    { name: 'Start and answer', lines: [9, 10], what: 'Start the walk at the root, then return best.', why: 'What height(root) returns is a height, not the longest path.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What does each node record?', wrong: ['best = L + R;', 'best = Math.max(best, L + R + 1);', 'best = Math.max(best, 1 + Math.max(L, R));'], why: ['The root comes last and writes over a longer path from below.', 'This counts the nodes on the path. There is always one link less.', 'This is the height. It uses one side only, so a path that turns is never tested.'] },
      { line: 7, q: 'What does each node give to its parent?', wrong: ['return 1 + L + R;', 'return Math.max(L, R);', 'return best;'], why: ['The parent would build a path that goes down both sides of this node. No path can do that.', 'The node does not count itself, so every height is 0 and best stays 0.', 'At a leaf best is still 0, so the parent gets 0 for a real side. Every height is then 0, and so is every sum.'] },
    ],
  },
  say: [
    'Every path has one highest node, where it turns. So I look for the best path at each node.',
    'With a node on top, the longest path has left height plus right height links.',
    'One height walk has both numbers at every node, so I record the sum there.',
    'What I return is different: one plus the higher side, because the parent can go down only one side.',
    'That is one visit per node: O(n) time, and O(h) space for the call stack.',
  ],
});

// 124: example 1 for "record and return", example 3 for the negative side.
const SUM1 = [-10, 9, 20, null, null, 15, 7], SUM3 = [5, -8, 4, 3, null, null, -2];

DSA.lesson(124, {
  hand: {
    ask: 'Which sum is the largest that one path can have here?',
    why: 'The path 15, 20, 7 has the sum 42. Going up from 20 means leaving out one side and adding −10.',
    wrong: [
      [34, 'This is 9 − 10 + 20 + 15, the best path through the root. A path does not have to touch the root.'],
      [41, 'This adds all five nodes. That is not a path: at node 20 it would go up, left and right at once.'],
      [35, 'This goes only down, from 20 to 15. A path may come up on one side and go down the other.'],
    ],
  },
  ideas: [
    {
      name: 'Join the two answers', cx: ['O(n)', 'O(h)'],
      say: 'Ask each side for its best path sum. Then take the best of: one side alone, the node alone, or the node joined with one or both sides.',
      code: ['function maxPathSum(root) {', '  if (!root) return -Infinity;', '  const L = maxPathSum(root.left), R = maxPathSum(root.right), v = root.val;', '  return Math.max(L, R, v, v + L, v + R, v + L + R);', '}'],
      fails: { d: { lv: SUM3 }, why: 'The best path on the left of 5 is the 3 alone. The code adds 3 + 5 + 4 = 12. But −8 stands between 3 and 5, so these nodes are not linked.' },
      learn: 'A node can only join a path that starts at its child and goes down. Call its best sum the gain.',
    },
    {
      name: 'Gains at every node', cx: ['O(n²)', 'O(h)'],
      say: 'Write a function for the gain. Visit every node as the top of a path, and add the gains of its two sides. A gain below 0 is left out.',
      code: ['function maxPathSum(root) {', '  const gain = n => (n ? n.val + Math.max(0, gain(n.left), gain(n.right)) : 0);', '  let best = -Infinity;', '  const visit = n => {', '    if (!n) return;', '    const L = Math.max(0, gain(n.left)), R = Math.max(0, gain(n.right));', '    best = Math.max(best, n.val + L + R);', '    visit(n.left);', '    visit(n.right);', '  };', '  visit(root);', '  return best;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'The gain of a low node is worked out again for every node above it. In a long chain that is about n² / 2 steps.' },
      learn: 'gain(root) already gets both gains at every node. So it can test the joined sum there, in the same walk.',
    },
  ],
  best: { name: 'Record while returning', cx: ['O(n)', 'O(h)'], steps: n => n },
  sizes: { of: 'nodes', n: [10, 1000, 30000] },
  see: () => [
    { ask: { q: 'Node 20 gets the gains 15 and 7. What is the best path that has node 20 on top?', right: '15 + 20 + 7 = 42', wrong: ['20 + 15 = 35', '−10 + 20 + 15 = 25'], show: [T('label = gain given back', SUM1, { on: [20], pre: [15, 7] }, { 15: 15, 7: 7 })] },
      note: 'With 20 on top, the path may use both sides: up from 15, over 20, down to 7. The node records this sum: best = 42. Every path has one highest node, so testing each node as the top misses nothing.', panels: [T('best path with 20 on top', SUM1, { on: [20], sel: [15, 7] }, { 15: 15, 7: 7 }), L('best', [42])] },
    { ask: { q: 'A path from −10 comes down into node 20. How much can it collect from there on?', right: '35, from 20 and 15', wrong: ['42, from 20, 15 and 7', '20, from node 20 alone'] },
      note: 'The path enters 20 from above, so it can leave only to one side. The better one is 15. So node 20 gives back 20 + 15 = 35, although it recorded 42.', panels: [T('label = gain given back', SUM1, { on: [20], sel: [-10, 15], out: [7] }, { 15: 15, 7: 7, 20: 35 }), L('best', [42])] },
    { note: 'At the root the gains are 9 and 35. Its own sum is −10 + 9 + 35 = 34, which does not beat 42. The root gives back 25, but nobody uses it. The answer is in best.', panels: [T('label = gain given back', SUM1, { on: [-10], hit: [15, 20, 7], pre: [9] }, { 15: 15, 7: 7, 20: 35, 9: 9, '-10': 25 }), L('best', [42])] },
    { ask: { q: 'This is example 3. Node −8 gives back −8 + 3 = −5. What should node 5 do with this gain?', right: 'Count this side as 0', wrong: ['Add it, since −8 is linked to 5', 'Add the 3 and skip the −8'], show: [T('label = gain given back', SUM3, { on: [5], bad: [-8], pre: [3] }, { 3: 3, '-8': -5 })] },
      note: 'A path may end anywhere, so 5 does not have to go left at all. Leaving the side out adds 0, and that is better than −5. The −2 below 4 is left out in the same way. The best path is 5 + 4 = 9.', panels: [T('label = gain given back', SUM3, { on: [5], sel: [4], out: [-8, 3, -2] }, { 3: 3, '-8': -5, '-2': -2, 4: 4, 5: 9 }), L('best', [9])] },
    { ask: { q: 'This tree has only −2 and −1. What happens if best starts at 0?', right: 'We return 0, but no path has that sum', wrong: ['Nothing bad, −1 replaces the 0', 'We return −3, the sum of both nodes'], show: [T('only negative values', [-2, -1])] },
      note: 'A side may be left out, but the top node may not. A path has at least one node. So best starts at −∞, and the first real sum replaces it. The answer here is −1.', panels: [T('label = gain given back', [-2, -1], { hit: [-1], on: [-2] }, { '-1': -1, '-2': -2 }), L('best', [-1])] },
  ],
  parts: [
    { name: 'The best so far', lines: [2, 2], what: 'best holds the largest path sum found at any node.', why: 'All sums can be negative, so it must start below every possible sum.' },
    { name: 'What gain means', lines: [3, 4], what: 'gain(n) is the best sum of a path that starts at n and goes down. A missing node gives 0.', why: 'Only such a path can be made longer by the parent.' },
    { name: 'Two gains', lines: [5, 6], what: 'Get the gain of each side, and replace a negative one by 0.', why: 'The path may stop at n, so a side that costs something is never needed.' },
    { name: 'Record', lines: [7, 7], what: 'Test the best path that has n on top. It may use both sides.', why: 'n.val is always in the sum, so the path is never empty.' },
    { name: 'Return', lines: [8, 8], what: 'Give the parent n.val plus the better side.', why: 'A path that comes from above can go on to one side only.' },
    { name: 'Start and answer', lines: [10, 11], what: 'Start the walk at the root and return best.', why: 'The gain of the root covers only paths that start at the root.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What is best before the first node?', wrong: ['let best = 0;'], why: ['When all values are negative, 0 is never beaten. But no path has the sum 0.'] },
      { line: 7, q: 'What does each node record?', wrong: ['best = Math.max(best, n.val + Math.max(L, R));', 'best = Math.max(best, L + R);', 'best = n.val + L + R;'], why: ['A path with n on top may use both sides. This never tests a path that turns.', 'The two sides are linked only through n. Its value must be in the sum.', 'The root comes last and writes over a better path from below.'] },
      { line: 8, q: 'What does each node give to its parent?', wrong: ['return n.val + L + R;', 'return best;'], why: ['This path already goes down both sides of n. The parent cannot be linked to it as well.', 'The best path below may not touch n. Then the parent adds nodes that are not linked to it.'] },
    ],
  },
  say: [
    'Every path has one highest node, so I test the best path at every node.',
    'A node needs one number from each child: the best sum of a path that starts there and goes down.',
    'If that number is negative, I use 0, because the path can stop before that side.',
    'At the node I record its value plus both sides. I return its value plus the better side only.',
    'Each node is visited once: O(n) time, and O(h) space for the call stack.',
  ],
});

// 1448: our own tree. The largest value above 4 is not its parent, and the left side holds a value that must not reach the right side.
const GOOD = [2, 5, 3, 1, null, null, 6, null, 4];

DSA.lesson(1448, {
  hand: {
    ask: 'A node is good when no value above it on its path is larger. How many good nodes are there?',
    why: 'Good are the root 3, the 4, the 5, and the lower 3, because an equal value does no harm. Both 1s have a larger value above them.',
    wrong: [
      [3, 'Here the lower 3 is missing. The largest value above it is also 3. It is equal, not larger, so the node is good.'],
      [2, 'This counts only the 4 and the 5. The root has nothing above it, so it is always good, and the lower 3 is good too.'],
    ],
  },
  ideas: [
    {
      name: 'Ask the parent', cx: ['O(n)', 'O(h)'],
      say: 'Walk through the tree and give each node the value of its parent. Count the node when it is not smaller.',
      code: ['function goodNodes(root) {', '  const count = (n, parent) => {', '    if (!n) return 0;', '    const good = n.val >= parent ? 1 : 0;', '    return good + count(n.left, n.val) + count(n.right, n.val);', '  };', '  return count(root, -Infinity);', '}'],
      fails: { d: { lv: [3, 1, 4, 2, null, 1, 5] }, why: 'The 2 stands below a 1, and the 1 stands below the root 3. The code compares 2 only with 1 and counts it. The 3 higher up is larger.' },
      learn: 'A node must be compared with the whole path above it, not only with its parent.',
    },
    {
      name: 'Carry the whole path', cx: ['O(n²)', 'O(n²)'],
      say: 'Give each node a list of all values above it. Compare the node with every one of them.',
      code: ['function goodNodes(root) {', '  const count = (n, path) => {', '    if (!n) return 0;', '    const good = path.every(v => v <= n.val) ? 1 : 0;', '    const next = [...path, n.val];', '    return good + count(n.left, next) + count(n.right, next);', '  };', '  return count(root, []);', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'A deep node has many nodes above it, and each of them is copied and compared. In a long chain that is about n² / 2 steps.' },
      learn: 'We ask only one thing about the path: does it hold a value larger than this node?',
    },
  ],
  best: { name: 'Carry the largest value', cx: ['O(n)', 'O(h)'], steps: n => n },
  sizes: { of: 'nodes', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'This is our own tree. The values above node 4 are 2, 5 and 1. Which of them is enough to judge node 4?', right: 'The 5, the largest one', wrong: ['The 1, the nearest one', 'None alone, it takes all three'], show: [T('the path to node 4', GOOD, { on: [4], sel: [2, 5, 1] })] },
      note: 'A node that is not smaller than the largest value is not smaller than any of them. So one number stands for the whole path. Here 4 is smaller than 5, so it is not good.', panels: [T('5 decides about node 4', GOOD, { on: [4], r2: [5], pre: [2, 1] })] },
    { ask: { q: 'We call this number maxSoFar. Node 5 receives the 2 from above. Which number does it give to its child?', right: '5, the larger of 2 and 5', wrong: ['2, the number it received', '7, the sum of 2 and 5'] },
      note: 'For the child, node 5 is part of the path too. So m = max(2, 5) = 5 goes down. Nothing is above the root, so it receives −∞, and any value passes.', panels: [T('label = maxSoFar received', GOOD, { on: [5], sel: [1] }, { 2: '−∞', 5: 2, 1: 5 })] },
    { ask: { q: 'Node 1 receives 5 and is not good. Which number does it give to node 4?', right: '5 again', wrong: ['1, its own value', 'None, the walk stops here'] },
      note: 'max(5, 1) is 5. A small node never lowers the limit. And the walk must go on below a node that is not good: a 7 in place of the 4 would be good.', panels: [T('label = maxSoFar received', GOOD, { on: [1], sel: [4], pre: [2, 5] }, { 2: '−∞', 5: 2, 1: 5, 4: 5 })] },
    { ask: { q: 'The left side is done, and its largest value was 5. Which number does node 3 on the right receive?', right: '2, from the root', wrong: ['5, the largest value seen', '3, its own value'] },
      note: 'The 5 is not above node 3, so it must not count here. The root gave its own m = 2 to both children. Each call has its own copy, so the left side cannot change it. Node 3 is good, and it gives 3 to node 6.', panels: [T('label = maxSoFar received', GOOD, { on: [3], sel: [6], pre: [2, 5, 1, 4] }, { 2: '−∞', 5: 2, 1: 5, 4: 5, 3: 2, 6: 3 })] },
    { note: 'The limits went down. The counts come back up. Each call returns the good nodes of its whole subtree: itself, if it is good, plus the counts of both sides. The root returns 1 + 1 + 2 = 4.', panels: [T('label = count given back', GOOD, { hit: [2, 5, 3, 6], out: [1, 4] }, { 4: 0, 1: 0, 5: 1, 6: 1, 3: 2, 2: 4 })] },
  ],
  parts: [
    { name: 'What a call gets', lines: [2, 3], what: 'A call gets a node and the largest value above it. A missing node counts 0.', why: 'This one number replaces the list of the whole path.' },
    { name: 'Judge the node', lines: [4, 4], what: 'The node is good when it is at least as large as maxSoFar.', why: 'If it is not smaller than the largest value above, it is not smaller than any other.' },
    { name: 'The new limit', lines: [5, 5], what: 'm is the larger one of maxSoFar and this value.', why: 'For the children, this node is part of the path.' },
    { name: 'Go down and add up', lines: [6, 6], what: 'Give m to both children, and return the good nodes of this subtree.', why: 'Both sides start from the same m. What happens on the left does not reach the right.' },
    { name: 'Start', lines: [8, 8], what: 'Start at the root with −∞.', why: 'Nothing stands above the root, so it must always pass.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is a node good?', wrong: ['const good = n.val > maxSoFar ? 1 : 0;'], why: ['An equal value above does no harm. In example 1 this misses the lower 3.'] },
      { line: 5, q: 'Which limit do the children get?', wrong: ['const m = n.val;', 'const m = maxSoFar;'], why: ['A small node would lower the limit, and larger values higher up are forgotten.', 'The limit stays −∞ on every level, so every node counts as good.'] },
      { line: 6, q: 'What does a call return?', wrong: ['return good + Math.max(count(n.left, m), count(n.right, m));', 'return good ? 1 + count(n.left, m) + count(n.right, m) : 0;'], why: ['That is the pattern for heights. Here the good nodes of both sides count.', 'Below a node that is not good, there can still be good nodes.'] },
      { line: 8, q: 'With which limit does the root start?', wrong: ['return count(root, 0);'], why: ['Values can be negative. A root of −4 would then not be good.'] },
    ],
  },
  say: [
    'A node is good when it is not smaller than the largest value above it.',
    'So I do not need the whole path. I pass one number down: the largest value so far.',
    'Each node compares itself with that number, then gives the larger one of the two to its children.',
    'The number is a parameter, so the left side cannot change it for the right side.',
    'The counts add up on the way back: O(n) time, and O(h) space for the call stack.',
  ],
});

// 98: example 1 with a 6 in place of the 4. 6 fits below 3, but not below 5.
const DEEP = [5, 3, 8, 1, 6, 7, 9], FINE = [5, 3, 8, 1, 4, 7, 9];

DSA.lesson(98, {
  call: (f, d) => f(DSA.tree.from(d.lv)),
  hand: {
    preset: 1,
    ask: 'Is this a valid binary search tree?',
    why: 'Node 4 is the right child of 5, but it is smaller than 5. Its child 3 is on the wrong side of 5 as well.',
    wrong: [
      [true, 'Node 4 does fit its own children, 3 and 6. But everything on the right of 5 must be larger than 5.'],
    ],
  },
  ideas: [
    {
      name: 'Check the children', cx: ['O(n)', 'O(h)'],
      say: 'At every node, look at the two children. The left one must be smaller and the right one must be larger.',
      code: ['function isValidBST(n) {', '  if (!n) return true;', '  if (n.left && n.left.val >= n.val) return false;', '  if (n.right && n.right.val <= n.val) return false;', '  return isValidBST(n.left) && isValidBST(n.right);', '}'],
      fails: { d: { lv: [10, 5, 15, null, null, 6, 20] }, why: 'Node 6 is smaller than its parent 15, so this check is happy. But 6 is also on the right of 10, where every value must be larger than 10.' },
      learn: 'The rule is about whole subtrees. A node far below can break the rule of a node far above.',
    },
    {
      name: 'Check whole subtrees', cx: ['O(n²)', 'O(h)'],
      say: 'At every node, walk through its whole left side and its whole right side, and compare every value with the node.',
      code: ['function isValidBST(root) {', '  const all = (n, test) => !n || (test(n.val) && all(n.left, test) && all(n.right, test));', '  const valid = n => {', '    if (!n) return true;', '    if (!all(n.left, v => v < n.val)) return false;', '    if (!all(n.right, v => v > n.val)) return false;', '    return valid(n.left) && valid(n.right);', '  };', '  return valid(root);', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'A low node is compared with every node above it, one walk for each. In a long chain that is about n² / 2 steps.' },
      learn: 'Turn the question around. Let each node bring its rule down to the nodes below it.',
    },
  ],
  best: { name: 'Carry two borders', cx: ['O(n)', 'O(h)'], steps: n => n },
  sizes: { of: 'nodes', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'This is example 1 with a 6 in place of the 4. Which rules must node 6 keep?', right: 'Larger than 3 and smaller than 5', wrong: ['Larger than 3, nothing else', 'Larger than 3 and smaller than 8'], show: [T('which nodes have a rule for 6?', DEEP, { on: [6] })] },
      note: 'Each node above 6 has one rule. 6 is on the right of 3, so it must be larger than 3. It is also on the left of 5, so it must be smaller than 5. The 8 is not above 6.', panels: [T('label = the rule for node 6', DEEP, { on: [6], sel: [3, 5] }, { 3: '> 3', 5: '< 5' })] },
    { ask: { q: 'We carry the rules as two borders, lo and hi. The root starts with −∞ and ∞. Which border changes when we go left from 5?', right: 'hi becomes 5', wrong: ['lo becomes 5', 'Both become 5'] },
      note: 'Everything on the left must be smaller than 5, so 5 is the new upper border. There is still no lower border. Node 3 lies between −∞ and 5, so it is fine.', panels: [T('label = lo, hi', DEEP, { on: [3], pre: [5] }, { 5: '−∞, ∞', 3: '−∞, 5' })] },
    { ask: { q: 'Now we go right from 3 to the 6. What are lo and hi there?', right: 'lo is 3, hi is 5', wrong: ['lo is 3, hi is ∞', 'lo is −∞, hi is 3'] },
      note: 'A step to the right changes only lo. hi still remembers the 5, although it is two levels up. 6 is not below 5, so the tree is not valid. Its parent alone could not tell us.', panels: [T('label = lo, hi', DEEP, { bad: [6], pre: [5, 3, 1] }, { 5: '−∞, ∞', 3: '−∞, 5', 1: '−∞, 3', 6: '3, 5' })] },
    { ask: { q: 'A deep node can have many nodes above it. Why are two borders enough?', right: 'A new border is always stricter than the old one', wrong: ['Only the last two nodes above have a rule for it', 'Each node has at most two children to check'] },
      note: 'Look at 7 in example 1. At 8 we go left, so hi changes from ∞ to 8. In general, a node lies between its own borders. So its value is a stricter border, and the old rule needs no place of its own.', panels: [T('label = lo, hi', FINE, { on: [7], sel: [8], pre: [5, 3, 1, 4] }, { 5: '−∞, ∞', 3: '−∞, 5', 1: '−∞, 3', 4: '3, 5', 8: '5, ∞', 7: '5, 8' })] },
    { note: 'Back to the tree with the 6. The borders went down, and the answers come up. Node 6 returns false. Node 3 is fine itself, but it needs true from both sides, so it returns false too. The right side of 5 is not even visited.', panels: [T('label = answer given back', DEEP, { bad: [6, 3, 5], pre: [1], out: [8, 7, 9] }, { 1: 'true', 6: 'false', 3: 'false', 5: 'false' })] },
  ],
  parts: [
    { name: 'Two borders', lines: [1, 1], what: 'Each call gets a node and its borders. The root starts with −∞ and ∞.', why: 'No node stands above the root, so it may hold any value.' },
    { name: 'Nothing to check', lines: [2, 2], what: 'A missing node is valid.', why: 'It has no value that could break a rule.' },
    { name: 'Test the node', lines: [3, 3], what: 'The value must lie between lo and hi. It may not be equal to them.', why: 'This one line checks the rules of all nodes above. A value that appears twice is not allowed.' },
    { name: 'Go down', lines: [4, 5], what: 'On the left, n.val becomes the upper border. On the right, it becomes the lower one.', why: 'The other border stays, so the rules from higher up are not lost. Both sides must be valid.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When does a node break the rules?', wrong: ['if (n.val < lo || n.val > hi) return false;', 'if (n.val <= lo && n.val >= hi) return false;', 'if (n.left && n.left.val >= n.val) return false;'], why: ['This lets equal values pass. With a 5 below a 5, the lower one is equal to its border, and that is not allowed.', 'One broken border is enough. No value can break both, so this never says false.', 'This looks at the left child only. The rules of the nodes above are in lo and hi, and nobody reads them.'] },
      { line: 4, q: 'Which borders does the left side get?', wrong: ['return isValidBST(n.left, n.val, hi)', 'return isValidBST(n.left, -Infinity, n.val)'], why: ['This asks the left side to be larger than n.val.', 'This forgets the lower border from higher up. In example 3 the 6 then passes, although it is on the right of 10.'] },
      { line: 5, q: 'And the right side?', wrong: ['&& isValidBST(n.right, lo, n.val);', '|| isValidBST(n.right, n.val, hi);'], why: ['This asks the right side to be smaller than n.val.', 'With "or", one good side hides a bad one. Both sides must be valid.'] },
    ],
  },
  say: [
    'Checking only the two children is not enough, because the rule covers whole subtrees.',
    'So each node gets two borders from above. Its value must lie strictly between them.',
    'Going left, the value of the node becomes the upper border. Going right, it becomes the lower border.',
    'Two numbers are enough, because each new border is stricter than the one it replaces.',
    'Each node is checked at most once: O(n) time, and O(h) space for the call stack.',
  ],
});

// 102: the tree of example 2. Its third level has two parents.
const LEVELS = [1, 2, 3, 4, 5, null, 6, 7];

DSA.lesson(102, {
  call: (f, d) => f(DSA.tree.from(d.lv)),
  hand: {
    preset: 1,
    ask: 'Write one list for each level, from the top to the bottom.',
    why: 'Node 1 is alone at the top. Then come 2 and 3. Below them are 4, 5 and 6, and at the bottom is 7.',
    wrong: [
      [[[1], [2, 3], [4, 5], [6], [7]], 'This makes one list for each parent. 4, 5 and 6 have different parents, but they stand on the same level.'],
      [[[1], [2, 3], [4, 5, null, 6], [7]], 'This keeps a place for the missing child of 3. Only real nodes go into the result.'],
    ],
  },
  ideas: [
    {
      name: 'One list per parent', cx: ['O(n)', 'O(n)'],
      say: 'Take the nodes one by one from a queue. The children of a node stand next to each other, so write them down as the next list.',
      code: ['function levelOrder(root) {', '  if (!root) return [];', '  const out = [[root.val]], queue = [root];', '  for (const n of queue) {', '    const kids = [n.left, n.right].filter(Boolean);', '    if (kids.length) out.push(kids.map(k => k.val));', '    queue.push(...kids);', '  }', '  return out;', '}'],
      fails: { d: { lv: LEVELS }, why: 'In example 1 only one node of each level has children, so this looks right. Here 2 and 3 both have children, and their level is cut into two lists.' },
      learn: 'A level is finished only when all nodes of the level above have given their children.',
    },
    {
      name: 'A number on each node', cx: ['O(n)', 'O(n)'],
      say: 'Put each node into the queue together with its level number. The number says which list gets the value.',
      code: ['function levelOrder(root) {', '  if (!root) return [];', '  const out = [], queue = [[root, 0]];', '  for (const [n, level] of queue) {', '    if (!out[level]) out.push([]);', '    out[level].push(n.val);', '    if (n.left) queue.push([n.left, level + 1]);', '    if (n.right) queue.push([n.right, level + 1]);', '  }', '  return out;', '}'],
      extra: 'It is right and fast. But the queue keeps all n nodes to the end, and each one carries a number that is the same for its whole level.',
      learn: 'The nodes of one level come one after the other. If we keep them in a list of their own, they need no number.',
    },
  ],
  best: { name: 'One level at a time', cx: ['O(n)', 'O(w)'] },
  see: () => [
    { ask: { q: 'q holds 2 and 3, the whole second level. When have we found all nodes of the third level?', right: 'After the children of 2 and 3', wrong: ['After the children of 2', 'When we meet the first leaf'], show: [T('q holds one level', LEVELS, { on: [2, 3], pre: [1] }), L('q', [2, 3], 'queue')] },
      note: 'Every node of the third level has its parent on the second level. All those parents are in q. So when each of them has given its children, no node can be missing.', panels: [T('the children of q are the next level', LEVELS, { on: [2, 3], sel: [4, 5, 6], pre: [1] }), L('q', [2, 3], 'queue'), L('children found', [4, 5, 6])] },
    { ask: { q: 'Why not put these children at the end of q itself?', right: 'q would hold two levels at once', wrong: ['They would stand in the wrong order', 'Some children would be found twice'] },
      note: 'In 2, 3, 4, 5, 6 the order is right, but nothing shows where one level ends. So the children go into a new list, next. Then each list is exactly one level.', panels: [L('all in one list: where is the border?', [2, 3, 4, 5, 6], 'queue'), L('q', [2, 3], 'queue'), L('next', [4, 5, 6])] },
    { ask: { q: 'Nobody sorts next. Why does it run from left to right?', right: 'q runs from left to right, and each left child goes first', wrong: ['The values in the tree grow from left to right', 'A new list is always filled from left to right in the tree'] },
      note: 'The children of 2 stand to the left of the children of 3, because 2 stands to the left of 3. Inside one pair, the left child goes first. So if q is in order, next is in order too.', panels: [T('label = place in next', LEVELS, { on: [2, 3], sel: [4, 5, 6], pre: [1] }, { 4: '1st', 5: '2nd', 6: '3rd' }), L('next', [4, 5, 6])] },
    { ask: { q: 'Now next becomes q: 4, 5, 6. Nodes 5 and 6 have no children. Is this the last level?', right: 'No, because 4 still has a child', wrong: ['Yes, because the last node has no child', 'No, a level with three nodes is never the last'] },
      note: 'One child is enough for another level. The list next holds the 7. After that round next is empty, so q becomes empty, and only then the loop stops.', panels: [T('one more level', LEVELS, { on: [4, 5, 6], sel: [7], pre: [1, 2, 3] }), L('q', [4, 5, 6], 'queue'), L('next', [7]), L('out', ['[1]', '[2, 3]', '[4, 5, 6]'])] },
  ],
  parts: [
    { name: 'No tree', lines: [2, 2], what: 'An empty tree gives an empty list.', why: 'Without this line, q would hold a missing node, and reading its value fails.' },
    { name: 'The first level', lines: [3, 3], what: 'q starts with the root alone.', why: 'The root is the whole first level. From here on, q is always one full level.' },
    { name: 'Write the level', lines: [4, 5], what: 'As long as q holds nodes, add their values to out as one list.', why: 'q holds exactly one level, so no level number is needed.' },
    { name: 'Collect the next level', lines: [6, 7], what: 'Go through q and put every real child into next, the left one first.', why: 'All parents are in q, so next is complete and in order.' },
    { name: 'Move down', lines: [8, 8], what: 'next becomes q.', why: 'The old level is written and has given its children. It is not needed any more.' },
    { name: 'Answer', lines: [10, 10], what: 'Return all lists.', why: 'q is empty, so there is no deeper level.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What is the answer for an empty tree?', wrong: ['if (!root) return [[]];'], why: ['This says that there is one level with nothing in it. An empty tree has no level at all.'] },
      { line: 5, q: 'How does the level get into the result?', wrong: ['out.push(...q.map(n => n.val));', 'for (const n of q) out.push([n.val]);'], why: ['The three dots push the values one by one. The result is one flat list without levels.', 'This makes a new list for each node, not for each level.'] },
      { line: 7, q: 'How do we collect the children?', wrong: ['for (const n of q) { if (n.left) q.push(n.left); if (n.right) q.push(n.right); }', 'for (const n of q) { if (n.right) next.push(n.right); if (n.left) next.push(n.left); }'], why: ['The children go into the list that we are reading. next stays empty, so the loop ends after the first level.', 'The right child goes first, so the lists run from right to left.'] },
    ],
  },
  say: [
    'I keep one whole level in a list, starting with the root alone.',
    'I write its values as one list. Then I collect the children of all its nodes in a second list.',
    'Every node of the next level has its parent in this level, so the second list is complete.',
    'The second list becomes the current one, until there are no children left.',
    'Each node is handled once, so it is O(n) time. The lists need O(w) space, where w is the widest level.',
  ],
});

// 103: the tree of example 2. Its second level has children on both sides, so a turned q shows its damage.
const ZIG = [1, 2, 3, 4, 5, 6, 7, 8];

DSA.lesson(103, {
  hand: {
    preset: 1,
    ask: 'Read the first level left to right, the next one right to left, and so on. What are the lists?',
    why: 'The second level is read backwards: 3, 2. The third is read from left to right again: 4, 5, 6, 7. The 8 is alone.',
    wrong: [
      [[[1], [3, 2], [7, 6, 5, 4], [8]], 'Here every level after the first is read from right to left. The direction must change again on the third level.'],
      [[[1], [2, 3], [7, 6, 5, 4], [8]], 'The directions are swapped. The first level goes left to right, so the second must go right to left.'],
    ],
  },
  ideas: [
    {
      name: 'Turn the queue', cx: ['O(n)', 'O(w)'],
      say: 'Take the normal walk, level by level. On every second level, turn the queue around before you read it.',
      code: ['function zigzagLevelOrder(root) {', '  if (!root) return [];', '  const out = [];', '  let q = [root], leftToRight = true;', '  while (q.length) {', '    if (!leftToRight) q.reverse();', '    out.push(q.map(n => n.val));', '    const next = [];', '    for (const n of q) {', '      if (n.left) next.push(n.left);', '      if (n.right) next.push(n.right);', '    }', '    q = next;', '    leftToRight = !leftToRight;', '  }', '  return out;', '}'],
      fails: { d: { lv: ZIG }, why: 'The second level comes out right: 3, 2. But then the children are collected in that order too. The children of 3 come before the children of 2.' },
      learn: 'q has two jobs: it gives the values of this level, and it finds the next level. Only the first job may be turned around.',
    },
  ],
  best: { name: 'Turn only the copy', cx: ['O(n)', 'O(w)'] },
  see: () => [
    { note: 'q holds the second level, from left to right. We copy its values into a list of their own, vals. leftToRight is false on this level.', panels: [T('the second level', ZIG, { on: [2, 3], pre: [1] }), L('q', [2, 3], 'queue'), L('vals', [2, 3]), L('out', ['[1]'])] },
    { ask: { q: 'We turn vals around and write 3, 2 into out. Which order does the next level have when we collect it from q?', right: '4, 5, 6, 7', wrong: ['6, 7, 4, 5', '7, 6, 5, 4'] },
      note: 'vals is only a copy of the numbers. q still holds node 2 before node 3, so their children come in the normal order.', panels: [T('children collected from q', ZIG, { on: [2, 3], sel: [4, 5, 6, 7], pre: [1] }), L('q', [2, 3], 'queue'), L('next', [4, 5, 6, 7]), L('out', ['[1]', '[3, 2]'])] },
    { ask: { q: 'The third level must be read from left to right again. How can the code know this?', right: 'The flag flips once after each level', wrong: ['The flag flips after each node', 'It looks at the order of the nodes in q'] },
      note: 'leftToRight was true, then false, now true again. q is in normal order on every level, so here vals goes into out as it is.', panels: [T('the third level', ZIG, { on: [4, 5, 6, 7], pre: [1, 2, 3] }), L('q', [4, 5, 6, 7], 'queue'), L('leftToRight on level 1, 2, 3', ['true', 'false', 'true']), L('out', ['[1]', '[3, 2]', '[4, 5, 6, 7]'])] },
    { ask: { q: 'This is example 3. Its second level has only node 2, so turning it around changes nothing. Does the flag still flip after it?', right: 'Yes, it counts levels, not nodes', wrong: ['No, nothing was turned around', 'Yes, but only because node 2 has two children'], show: [T('example 3', [1, 2, null, 3, 4], { on: [2], pre: [1] })] },
      note: 'The direction depends only on the number of the level. The second level used up the "right to left" turn, even with one node. So 3 and 4 are read from left to right.', panels: [T('the third level goes left to right', [1, 2, null, 3, 4], { on: [3, 4], pre: [1, 2] }), L('leftToRight on level 1, 2, 3', ['true', 'false', 'true']), L('out', ['[1]', '[2]', '[3, 4]'])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'An empty tree gives an empty list. Otherwise start with the root and the direction left to right.', why: 'The task says that the first level is read from left to right.' },
    { name: 'Copy the values', lines: [5, 6], what: 'As long as q holds a level, copy its values into vals.', why: 'vals is a new list. Turning it around later does not touch q.' },
    { name: 'Write the level', lines: [7, 7], what: 'Write vals as it is, or turned around when the flag is false.', why: 'This is the only line that differs from a normal walk by levels, apart from the flag.' },
    { name: 'Collect the next level', lines: [8, 13], what: 'Put the children into next, left before right. Then next becomes q.', why: 'q is always in normal order, so next is in normal order too.' },
    { name: 'Change the direction', lines: [14, 14], what: 'Flip the flag once for each level.', why: 'It stands after the inner loop, so the number of nodes plays no part.' },
    { name: 'Answer', lines: [16, 16], what: 'Return all lists.', why: 'The last level had no children, so nothing is left to read.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'How is a level written?', wrong: ['out.push(leftToRight ? vals : q.reverse().map(n => n.val));', 'out.push(leftToRight ? vals.reverse() : vals);'], why: ['reverse turns q itself. The list is right, but the children are then collected in the wrong order.', 'This turns the wrong levels: the first, the third and so on.'] },
      { line: 13, q: 'What is in q for the next round?', wrong: ['q = leftToRight ? next : next.reverse();'], why: ['The code expects q in normal order on every level. Here the third level starts turned around.'] },
      { line: 14, q: 'What happens to the direction?', wrong: ['leftToRight = false;', 'if (vals.length > 1) leftToRight = !leftToRight;'], why: ['Then every level after the first is read from right to left.', 'A level with one node counts too. After the root the direction must already change.'] },
    ],
  },
  say: [
    'This is a walk level by level, but every second level is written backwards.',
    'I must not turn the queue itself, because it also decides the order of the next level.',
    'So I copy the values of the level and turn only the copy around.',
    'A flag holds the direction. It flips once after each level, even if the level has one node.',
    'Each node is handled once: O(n) time, and O(w) extra space for the widest level.',
  ],
});
})();
