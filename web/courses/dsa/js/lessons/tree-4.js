// Full lessons for js/problems/tree-4.js: what a recursive call promises, one call for two trees, and building a tree from a range or a text.
(() => {
// A tree with colours and labels given by node index. buildTree numbers the nodes level by level, from left to right.
const T = (label, lv, cls = {}, lab = {}) => TR(label, buildTree(lv), i => Object.keys(cls).find(c => cls[c].includes(i)) || '', i => (lab[i] === undefined ? '' : String(lab[i])));
const E = '∅';   // an empty place, drawn like a node

// 104: example 3. Index: 0 is node 1, 1 is 2, 2 is 3, 3 is 4, 4 is 5, 5 is 6.
const WAY = [1, 2, 3, 4, 5, null, null, null, null, 6];
const open = (...v) => L('calls still open', v.map(x => `node ${x}`), 'stack');
const got = (v, l, r, back) => L(`inside the call for node ${v}`, [`L = ${l}`, `R = ${r}`, `gives back ${back}`]);

DSA.lesson(104, {
  pic: d => [T('the tree', d.lv)],
  hand: {
    ask: 'What is the maximum depth of this tree?',
    why: 'The way 3, 20, 15 has three nodes. No way down has more.',
    wrong: [
      [2, 'This counts the links between the nodes. The task counts the nodes, and the root is one of them.'],
      [5, 'This counts every node of the tree. One way down never passes both 9 and 20.'],
    ],
  },
  ideas: [
    {
      name: 'One shared counter', cx: ['O(n)', 'O(h)'],
      say: 'Walk through the whole tree. Every time you step on a node, you are one deeper, so add 1 to a counter.',
      code: ['function maxDepth(root) {', '  let depth = 0;', '  const walk = n => {', '    if (!n) return;', '    depth++;', '    walk(n.left);', '    walk(n.right);', '  };', '  walk(root);', '  return depth;', '}'],
      fails: { d: { lv: [3, 9, 20, null, null, 15, 7] }, why: 'The walk comes back up from 9 and then enters 20, but the counter keeps the 1 for node 9. So all nodes are counted, on every side.' },
      learn: 'One counter mixes the two sides. Each side needs a number of its own.',
    },
  ],
  best: { name: 'Ask both sides', cx: ['O(n)', 'O(h)'] },
  see: () => [
    { ask: { q: 'You stand at node 1. A friend tells you: the left side is 3 deep, the right side is 1 deep. How deep is the whole tree?', right: '4', wrong: ['3', '5'], show: [T('example 3, label = what the friend tells you', WAY, { on: [0] }, { 1: 3, 2: 1 })] },
      note: 'The longest way goes down the deeper side, and node 1 is one more node on it: 1 + 3 = 4. You needed only two numbers. You did not need to know how your friend found them.', panels: [T('label = depth of the tree below, with this node', WAY, { on: [0], sel: [1] }, { 0: 4, 1: 3, 2: 1 })] },
    { ask: { q: 'The friend is maxDepth itself. Which nodes does the call maxDepth(root.left) measure?', right: '2, 4, 5 and 6', wrong: ['Only node 2', 'All six, but it starts on the left'] },
      note: 'The function makes a promise: "Give me the top node of a tree, and I return its depth." Node 2 is the top of a smaller tree. So we may ask the same question there. We call the answer L, and the answer of the right side R.', panels: [T('the smaller tree with node 2 on top', WAY, { on: [0], sel: [1, 3, 4, 5] })] },
    { ask: { q: 'The calls go left first, so node 4 is the first leaf we reach. It asks two empty trees. What must an empty tree answer, so that node 4 gets depth 1?', right: '0', wrong: ['1', '−1'] },
      note: 'An empty tree has no nodes, so its depth is 0. This is the only answer that needs no other call. Node 4 gives back 1 + 0 = 1, so a leaf needs no rule of its own. The calls for 1 and 2 still wait.', panels: [T('label = depth given back', WAY, { on: [3], sel: [0, 1] }, { 3: 1 }), got(4, 0, 0, 1), open(1, 2, 4)] },
    { ask: { q: 'Node 6 is a leaf too, so node 5 gets L = 1. On the right of node 5 there is nothing. What does node 5 give back?', right: '2, a missing side cannot win', wrong: ['1, a missing side counts as the end', '3, both sides and node 5 count'], show: [T('label = depth given back', WAY, { on: [4], sel: [0, 1], pre: [3, 5] }, { 3: 1, 5: 1 }), open(1, 2, 5)] },
      note: 'R is 0, and the larger of 1 and 0 is 1. Then node 5 adds itself: 1 + 1 = 2. A node with one child needs no extra case.', panels: [T('label = depth given back', WAY, { on: [4], sel: [0, 1], pre: [3, 5] }, { 3: 1, 5: 1, 4: 2 }), got(5, 1, 0, 2), open(1, 2, 5)] },
    { ask: { q: 'Node 2 now has L = 1 from node 4 and R = 2 from node 5. What does it do with the 1?', right: 'It drops it', wrong: ['It adds it: 1 + 1 + 2', 'It hands both numbers up to node 1'] },
      note: 'Node 1 asked one question, the depth of this side, so it gets one number. That is how two answers become one: take the larger, then add this node. 1 + 2 = 3.', panels: [T('label = depth given back', WAY, { on: [1], sel: [0], pre: [4, 5], out: [3] }, { 5: 1, 4: 2, 3: 1, 1: 3 }), got(2, 1, 2, 3), open(1, 2)] },
    { ask: { q: 'Node 1 gets its 3 and its 1, just as the friend said. Why can such calls not go on forever?', right: 'Every call gets a smaller tree', wrong: ['JavaScript stops calls that repeat', 'Each call counts how many nodes are left'] },
      note: 'A side always has fewer nodes than its tree, so the calls must reach empty trees. There the answer 0 is right. That makes the leaves right, then node 5, then node 2, then node 1. Each answer stands on right answers for smaller trees.', panels: [T('label = depth given back', WAY, { on: [0], pre: [1, 2, 3, 4, 5] }, { 5: 1, 4: 2, 3: 1, 1: 3, 2: 1, 0: 4 }), got(1, 3, 1, 4), open(1)] },
    { ask: { q: 'You write such a function yourself. Which check shows that it is right for every tree?', right: 'The empty tree, and one node whose L and R are taken as right', wrong: ['All calls of one large tree, followed down to the leaves and back up', 'A tree with one node, and a tree where every node has two children'] },
      note: 'Ask three things. Is the answer for the empty tree right? Does each call get a smaller tree? If L and R are right, is this answer right? Three times yes, and every tree is covered. So do not follow the calls in your head: trust them, and think about one node.', panels: [T('all you have to think about', ['node', 'L', 'R'], { on: [0], sel: [1, 2] }, { 0: '1 + larger', 1: 'trust', 2: 'trust' })] },
  ],
  parts: [
    { name: 'The empty tree', lines: [2, 2], what: 'If there is no node, answer 0.', why: 'It must come first. The next lines read root.left, which a missing node does not have.' },
    { name: 'Ask both sides', lines: [3, 4], what: 'Get the depth of the left side and of the right side.', why: 'L and R belong to this call only, so the two sides are never mixed.' },
    { name: 'Two answers become one', lines: [5, 5], what: 'Take the larger number and add 1 for this node.', why: 'This keeps the promise: the caller gets the depth of the whole tree under this node.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'When does a call answer without asking anyone?', wrong: ['if (!root) return 1;', 'if (!root.left && !root.right) return 1;'], why: ['Now an empty place counts as a node. Every answer is too big by 1.', 'It stops at leaves only. When just one child is missing, the call for that child reads null.left and throws an error.'] },
      { line: 5, q: 'How do two answers become one?', wrong: ['return 1 + L + R;', 'return Math.max(L, R);', 'return 1 + Math.min(L, R);'], why: ['This adds both sides, so it counts all nodes, like the first idea.', 'No node ever counts itself. The empty trees give 0, and so does everything above them.', 'This follows the shorter side. A node with one child then gives 1, because the missing side is 0 deep.'] },
    ],
  },
  say: [
    'My function promises one thing: for the top node of a tree, it returns the depth of that tree.',
    'An empty tree has depth 0. That is the case that ends the recursion.',
    'For a real node I ask the same question for the left side and the right side, and I trust the two answers.',
    'The longest way uses only one side. So the result is one plus the larger answer.',
    'Each node is visited once: O(n) time. The open calls take O(h) space, where h is the height.',
  ],
});

// 100: our own pair of trees. Everything fits until the children of 3. Empty places are drawn, so both pictures have the same seven places.
const P0 = [1, 2, 3, null, null, 4], Q0 = [1, 2, 3, null, null, null, 4], P1 = [1, 2, 3, E, E, 4, E], Q1 = [1, 2, 3, E, E, E, 4];
const two = (cls, lab) => [T(`p (${E} = empty place)`, P1, cls, lab), T('q', Q1, cls, lab)];

DSA.lesson(100, {
  pic: d => [T('p', d.p), T('q', d.q)],
  hand: {
    preset: 2,
    ask: 'Compare the two trees place by place. Are they the same?',
    why: 'The right child of 4 is 1 in p and 2 in q. One different value is enough, so the answer is false.',
    wrong: [
      [true, 'This looks only at the shape, and the shapes do agree. But the values at each place must be equal too.'],
    ],
  },
  ideas: [
    {
      name: 'Compare two lists', cx: ['O(n)', 'O(n)'],
      say: 'Walk through each tree and write its values into a list: the node, its left side, its right side. Then compare the two lists.',
      code: ['function isSameTree(p, q) {', '  const list = (n, out) => {', '    if (!n) return out;', '    out.push(n.val);', '    list(n.left, out);', '    return list(n.right, out);', '  };', "  return list(p, []).join(',') === list(q, []).join(',');", '}'],
      fails: { d: { p: [1, 2], q: [1, null, 2] }, why: 'Both lists are 1, 2. But the 2 is a left child in p and a right child in q. The lists do not say where a value stood.' },
      learn: 'The values are not enough. The empty places must agree too.',
    },
    {
      name: 'Lists with empty marks', cx: ['O(n)', 'O(n)'],
      say: 'Keep the lists, but write a # for every missing child. Now the shape is in the list as well.',
      code: ['function isSameTree(p, q) {', '  const list = (n, out) => {', "    if (!n) { out.push('#'); return out; }", '    out.push(n.val);', '    list(n.left, out);', '    return list(n.right, out);', '  };', "  return list(p, []).join(',') === list(q, []).join(',');", '}'],
      extra: 'It is right. But it writes down both trees in full, even when the two roots already differ.',
      learn: 'Both walks visit the places in the same order. So walk both trees at the same time and compare on the way.',
    },
  ],
  best: { name: 'Walk both together', cx: ['O(n)', 'O(h)'] },
  see: () => [
    { ask: { q: 'Both roots are 1. What else must be true if the two trees are the same?', right: 'Left sides are the same, and right sides are the same', wrong: ['Every value of p also appears somewhere in q', 'In each tree, the left side is the same as the right side'], show: [T('p', P0, { on: [0] }), T('q', Q0, { on: [0] })] },
      note: '"Are the left sides the same?" is our own question again, for two smaller trees. So isSameTree can answer it. One call holds one pair: the node of p and the node of q at the same place.', panels: [T('p', P0, { on: [0], sel: [1], r2: [2, 3] }), T('q', Q0, { on: [0], sel: [1], r2: [2, 3] })] },
    { ask: { q: 'The pair 2 and 2 is equal, and both nodes are leaves. The next pair is two empty places. What if that call answered false?', right: 'No two trees would ever be the same', wrong: ['Only trees with a different shape would give false', 'Nothing changes, because leaves have no children'] },
      note: 'Every way down ends at empty places. Nothing against nothing is a match, so the answer is true. Now the pair 2 and 2 has true from both sides and gives back true.', panels: two({ on: [3, 4], sel: [0], pre: [1] }, { 1: 'true', 3: 'true', 4: 'true' }) },
    { ask: { q: 'The pair 3 and 3 is equal. Its left pair is a 4 in p and an empty place in q. What happens if the code reads both values now?', right: 'It stops with an error', wrong: ['It gives false, since 4 is not null', 'It gives true, since q has a 4 too'] },
      note: 'An empty place has no val to read. So the empty places are tested before the values. Two empty places were already answered, so here exactly one is empty. The shapes differ: false.', panels: two({ bad: [5], sel: [0, 2], pre: [1, 3, 4] }, { 1: 'true', 5: 'false' }) },
    { ask: { q: 'The left pair of 3 gave false. What happens to its right pair?', right: 'Nobody looks at it', wrong: ['It is compared too, to be sure', 'It may turn the answer into true'] },
      note: 'Both sides must be the same, so one false decides. With && the second call is not even made. The false goes up through the pair 3 to the roots, and that is the answer.', panels: two({ bad: [0, 2, 5], pre: [1, 3, 4], out: [6] }, { 0: 'false', 1: 'true', 2: 'false', 5: 'false' }) },
  ],
  parts: [
    { name: 'Both empty', lines: [2, 2], what: 'If neither tree has a node here, answer true.', why: 'Two empty trees are the same. This also ends the recursion.' },
    { name: 'One empty', lines: [3, 3], what: 'If one of the two is missing, answer false.', why: 'The line above took the case "both missing". So this test now means "only one".' },
    { name: 'Values', lines: [4, 4], what: 'If the two values differ, answer false.', why: 'After the two tests above, both nodes are real, so val can be read.' },
    { name: 'Both sides', lines: [5, 5], what: 'Left with left, right with right. Both answers must be true.', why: 'This node is fine, so only the smaller trees below it can still differ.' },
  ],
  build: {
    blocks: [[2, 2], [3, 3], [4, 4], [5, 5]],
    tips: [[3, 2, 'The last return leaves the function. Nothing below it runs, so the values are never compared.'], [2, 1, 'val is read before we know that both nodes exist. With one empty place this throws an error.'], [1, 0, 'Two empty places also pass the test "one is missing". They give false, and so does every pair of trees.']],
  },
  say: [
    'Two trees are the same if the roots are equal, the left sides are the same and the right sides are the same.',
    'So one call takes a pair of nodes that stand at the same place in both trees.',
    'I test the empty places first: both empty is true, only one empty is false. After that I may read the values.',
    'Then I ask the same question for the two left children and the two right children, joined with and.',
    'That is O(n) time, and O(h) space for the open calls. It stops at the first difference.',
  ],
});

// 101: letters name the places, so that a pair cannot be guessed from equal values.
const FOLD = ['1', 'A', 'B', 'C', 'D', 'E', 'F'], DEEP = ['1', 'A', 'B', 'C', null, null, 'F', 'G', 'H', 'I', 'J'], LOP = [1, 2, 2, E, 3, E, 3];

DSA.lesson(101, {
  pic: d => [T('the tree', d.lv)],
  hand: {
    preset: 1,
    ask: 'Fold this tree along a vertical line through node 1. Does the left half land exactly on the right half?',
    why: 'The left 3 is a right child, close to the line. The other 3 is a right child too, so it stands far from the line. They do not meet.',
    wrong: [
      [true, 'The levels are 1, then 2 2, then 3 3, and that looks even. But this skips the empty places, and a 3 must not land on an empty place.'],
    ],
  },
  ideas: [
    {
      name: 'Same tree on both sides', cx: ['O(n)', 'O(h)'],
      say: 'The two halves must be equal. We know how to compare two trees: left with left, right with right. Use that on the two children of the root.',
      code: ['function isSymmetric(root) {', '  const same = (a, b) => {', '    if (!a || !b) return a === b;', '    if (a.val !== b.val) return false;', '    return same(a.left, b.left) && same(a.right, b.right);', '  };', '  return !root || same(root.left, root.right);', '}'],
      fails: { d: { lv: [1, 2, 2, 3, 4, 4, 3] }, why: 'It compares the left child of one 2 with the left child of the other 2. These are 3 and 4, so it says false. A fold does not put them on each other.' },
      learn: 'The right half is not a copy of the left half. It is a copy with left and right swapped.',
    },
    {
      name: 'Turn one half', cx: ['O(n)', 'O(n)'],
      say: 'Make a new right half in which every node has its left and right swapped. Now the plain comparison is correct.',
      code: ['function isSymmetric(root) {', '  const turn = n => (n ? { val: n.val, left: turn(n.right), right: turn(n.left) } : null);', '  const same = (a, b) => {', '    if (!a || !b) return a === b;', '    if (a.val !== b.val) return false;', '    return same(a.left, b.left) && same(a.right, b.right);', '  };', '  return !root || same(root.left, turn(root.right));', '}'],
      extra: 'It is right and fast. But it builds half of the tree a second time, only to read it once.',
      learn: 'Leave the tree as it is. Swap left and right while reading one of the halves.',
    },
  ],
  best: { name: 'Compare crosswise', cx: ['O(n)', 'O(h)'] },
  see: () => [
    { ask: { q: 'The letters only name the places. Fold the tree along the line through 1. On which place does C land?', right: 'F', wrong: ['D', 'E'], show: [T('letters name the places', FOLD, { on: [3] })] },
      note: 'C is the left child of A, on the outside. After the fold it meets the outside place of the other half: F, the right child of B. In the same way D and E meet, close to the line.', panels: [T('partners have the same colour', FOLD, { on: [3, 6], sel: [4, 5] })] },
    { ask: { q: 'One call holds the partners A and B under the names a and b. Which two pairs must it test next?', right: 'a.left with b.right, a.right with b.left', wrong: ['a.left with b.left, a.right with b.right', 'a.left with a.right, b.left with b.right'] },
      note: 'So the function takes two nodes. mirror(a, b) promises: I say true if the trees under a and b are mirror images. The outer pair and the inner pair ask the same question for smaller trees.', panels: [T('a and b, the outer pair and the inner pair', FOLD, { hit: [1, 2], on: [3, 6], sel: [4, 5] }, { 1: 'a', 2: 'b', 3: 'outer', 6: 'outer', 4: 'inner', 5: 'inner' })] },
    { ask: { q: 'Another tree, one level deeper. Now a call holds C as a and F as b. What is the partner of H?', right: 'I', wrong: ['G', 'J'], show: [T('one level deeper', DEEP, { hit: [3, 4], on: [6] }, { 3: 'a', 4: 'b' })] },
      note: 'H is a.right, so its partner is b.left, which is I. The call does not need to know its level or its distance from the line. It gets two partners, and crosswise steps lead to partners again.', panels: [T('the same rule one level deeper', DEEP, { hit: [3, 4], on: [5, 8], sel: [6, 7] }, { 3: 'a', 4: 'b', 5: 'outer', 8: 'outer', 6: 'inner', 7: 'inner' })] },
    { ask: { q: 'This is example 2, with its empty places drawn. The outer pair is an empty place and a 3. What follows from this pair?', right: 'The whole tree is not symmetric', wrong: ['The inner pair must decide', 'This 3 is compared with the other 3'], show: [T(`example 2 (${E} = empty place)`, LOP, { hit: [1, 2], on: [3, 6] }, { 1: 'a', 2: 'b' })] },
      note: 'A node lands on nothing, so this pair gives false. Every pair must fit, so one false is the answer for the whole tree. Two empty places would be fine: nothing lands on nothing.', panels: [T(`example 2 (${E} = empty place)`, LOP, { bad: [3, 6], hit: [1, 2], out: [4, 5] }, { 1: 'a', 2: 'b', 3: 'false' })] },
  ],
  parts: [
    { name: 'A question for two', lines: [2, 2], what: 'mirror gets two nodes that should land on each other.', why: 'The partner of a node can be far away in the other half. A call with one node could not see it.' },
    { name: 'This pair', lines: [3, 5], what: 'Both missing: true. One missing: false. Different values: false.', why: 'The empty places come first, because only a real node has a val.' },
    { name: 'Crosswise', lines: [6, 6], what: 'Test the outer pair and the inner pair. Both must be true.', why: 'The fold swaps left and right, so the left child on one side meets the right child on the other.' },
    { name: 'Start', lines: [8, 9], what: 'An empty tree is symmetric. Otherwise start with the two children of the root.', why: 'The root lies on the line. Its children are the first two partners.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which pair is a match at once?', wrong: ['if (!a || !b) return true;', 'if (!a && !b) return false;'], why: ['Now a node may land on an empty place. Example 2 gives true.', 'Every way down ends with two empty places. If they give false, even one single pair of leaves fails.'] },
      { line: 6, q: 'Which pairs come next?', wrong: ['return mirror(a.left, b.left) && mirror(a.right, b.right);', 'return mirror(a.left, a.right) && mirror(b.left, b.right);', 'return mirror(a.left, b.right) || mirror(a.right, b.left);'], why: ['This asks whether both halves are the same tree. In example 1 it compares 3 with 4.', 'This folds each half on its own. The two halves are never compared below a and b.', 'With "or", one good pair is enough and hides a bad one. Both pairs must fit.'] },
    ],
  },
  say: [
    'A tree is symmetric if its right half is the mirror image of its left half.',
    'I compare two nodes at a time, because the partner of a node is in the other half.',
    'Two trees are mirror images if their roots are equal and their children match crosswise: outer with outer, inner with inner.',
    'Two empty places match. A node and an empty place do not.',
    'Each node is in one pair at most, so it is O(n) time, and O(h) space for the open calls.',
  ],
});

// 108: example 2, six values. The code takes the lower of the two middle values.
const SIX = [1, 2, 3, 4, 5, 6];
const six = (label, cls, ptrs) => A(label, SIX, { cls: i => Object.keys(cls).find(c => cls[c].includes(i)) || '', ptrs });
const ends = (lo, hi, mid) => [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(mid === undefined ? [] : [{ n: 'mid', i: mid, c: 'p3' }]);

DSA.lesson(108, {
  hand: {
    ask: 'The options are trees, written level by level. Which one is a balanced search tree with these values?',
    why: 'Left of 0 stand −10 and −3, right of 0 stand 5 and 9. Both sides are 2 high. Some other trees would be right as well.',
    wrong: [
      [[-10, null, -3, null, 0, null, 5, null, 9], 'The order is right, but every node has only a right child. At −10 the sides are 0 and 4 high.'],
      [[0, -10, 9, -3, null, 5], 'The heights are fine, but −3 is the left child of −10. The left side may hold only smaller values.'],
    ],
  },
  ideas: [
    {
      name: 'Insert one by one', cx: ['O(n²)', 'O(n)'],
      say: 'Start with an empty tree. Take the values in order and put each one in: smaller goes left, larger goes right.',
      code: ['function sortedArrayToBST(nums) {', '  const add = (n, v) => {', '    if (!n) return { val: v, left: null, right: null };', '    if (v < n.val) n.left = add(n.left, v);', '    else n.right = add(n.right, v);', '    return n;', '  };', '  let root = null;', '  for (const v of nums) root = add(root, v);', '  return root;', '}'],
      fails: { d: { nums: [1, 2, 3] }, why: 'The 1 comes first, so it is the root for good. Every later value is larger and goes to the right. The tree becomes a chain.' },
      learn: 'The root decides how many values go to each side. So choose the root well, and do not just take the first value.',
    },
    {
      name: 'Middle, then copy halves', cx: ['O(n log n)', 'O(n)'],
      say: 'Take the middle value as the root. Copy the values before it and build the left side from them. Do the same with the values after it.',
      code: ['function sortedArrayToBST(nums) {', '  if (!nums.length) return null;', '  const mid = nums.length >> 1;', '  const node = { val: nums[mid], left: null, right: null };', '  node.left = sortedArrayToBST(nums.slice(0, mid));', '  node.right = sortedArrayToBST(nums.slice(mid + 1));', '  return node;', '}'],
      extra: 'The tree is right. But slice makes new arrays on every level of the tree, and each level copies almost all values again.',
      learn: 'A half is a part of nums without holes. Two indexes, its first and its last, describe it.',
    },
  ],
  best: { name: 'Middle of a range', cx: ['O(n)', 'O(log n)'] },
  see: () => [
    { ask: { q: 'Which value should be the root, so that both sides get almost the same number of values?', right: '3 or 4', wrong: ['Only 3', 'Any value, they are sorted'], show: [six('example 2', {}, [])] },
      note: 'With 3, the sides get 2 and 3 values. With 4, they get 3 and 2. We take index mid = (0 + 5) >> 1 = 2, half of 5 rounded down. The array is sorted, so smaller values already stand on the left of mid and larger ones on the right.', panels: [six('lo and hi are the ends of the range', { hit: [2], sel: [0, 1], r2: [3, 4, 5] }, ends(0, 5, 2))] },
    { ask: { q: 'The rule is about heights, not about numbers of values. One side has 2 values, the other has 3. How high are they, if each is built as low as possible?', right: 'Both are 2 high', wrong: ['2 and 3 high', '1 and 2 high'] },
      note: 'Each level has room for twice as many nodes as the one above. So one value more adds at most one level. The sizes differ by at most 1, and then the heights do too.', panels: [T('the side with 2 values', [1, null, 2], { sel: [0, 1] }), T('the side with 3 values', [5, 4, 6], { r2: [0, 1, 2] }), G('levels needed', [[1, 2, 3, 4, 5, 6, 7].map(v => ({ v, c: v === 2 ? 'sel' : v === 3 ? 'r2' : '' })), [1, 2, 2, 3, 3, 3, 3].map((v, i) => ({ v, c: i === 1 ? 'sel' : i === 2 ? 'r2' : '' }))], { rh: ['values', 'levels'] })] },
    { ask: { q: 'build(lo, hi) promises: "I return the top of a balanced tree with the values from lo to hi." The root 3 stands at mid = 2. Which range does it ask for its left side?', right: '0 to 1', wrong: ['0 to 2', '1 to 2'], show: [six('the root is chosen', { hit: [2] }, ends(0, 5, 2))] },
      note: 'The 3 is already in the tree, so it belongs to neither side. Left is lo to mid − 1, right is mid + 1 to hi, here 3 to 5. We hang the two trees that come back under the 3.', panels: [six('two smaller ranges', { hit: [2], sel: [0, 1], r2: [3, 4, 5] }, ends(0, 5, 2)), T('each side is still a range of indexes', [3, '0–1', '3–5'], { hit: [0], sel: [1], r2: [2] })] },
    { ask: { q: 'The range 0 to 1 has mid = 0, so its top is the value 1. Which range does this node ask for its left side?', right: '0 to −1', wrong: ['0 to 0', '0 to 1'] },
      note: 'Here lo is larger than hi: no values are left, so the call returns null. The right side of 1 is the range 1 to 1: lo equals hi, and one value, the 2, is still there. So only lo > hi means empty.', panels: [six('the call for 0 to 1', { on: [0], sel: [1], out: [2, 3, 4, 5] }, ends(0, 1, 0)), T(`${E} = the empty range 0 to −1`, [3, 1, '3–5', E, 2], { hit: [0], on: [1], out: [3], sel: [4], r2: [2] })] },
    { note: 'The range 3 to 5 gives 5 with 4 and 6 below it. Every value became one node, and no value was copied or compared. Each range is at most half of the one above it, so only about log n calls are open at once.', panels: [T('the finished tree', [3, 1, 5, null, 2, 4, 6], { hit: [0], sel: [1, 3], r2: [2, 4, 5] })] },
  ],
  parts: [
    { name: 'The empty range', lines: [2, 3], what: 'build returns the tree for the indexes lo to hi. No values means no tree: null.', why: 'This ends the recursion. It also answers for an empty array.' },
    { name: 'Choose the root', lines: [4, 5], what: 'Take the middle index and make a node with its value.', why: 'The other values are split into two groups that differ by at most one value.' },
    { name: 'Build both sides', lines: [6, 7], what: 'Ask for a tree from the values before mid, and one from the values after mid.', why: 'Both ranges leave mid out, so they get smaller and no value is used twice.' },
    { name: 'Hand it back', lines: [8, 10], what: 'Return the node with both sides. The first call gets the whole array.', why: 'The caller hangs this node under its own node. The last one is the root.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When is the range empty?', wrong: ['if (lo >= hi) return null;', 'if (lo === hi) return null;'], why: ['When lo equals hi, one value is left. It is thrown away, so the leaves are missing.', 'That range still has one value. And a really empty range is not stopped, so the calls never end.'] },
      { line: 4, q: 'Which value becomes the root?', wrong: ['const mid = lo;', 'const mid = (hi - lo) >> 1;'], why: ['The smallest value is on top, so everything goes to the right. This is the chain again.', 'This is half the length, counted from 0. For a range on the right it points to an index outside that range.'] },
      { line: 6, q: 'What goes to the left?', wrong: ['node.left = build(lo, mid);', 'node.left = build(0, mid - 1);'], why: ['mid is in its own left side again. The range stops getting smaller, so the calls never end.', 'In the right half, this goes back to the start of the array. Values are used twice.'] },
      { line: 7, q: 'What goes to the right?', wrong: ['node.right = build(mid, hi);', 'node.right = build(mid + 1, nums.length - 1);'], why: ['With one value left, mid equals lo, and the same range is asked for again and again.', 'In the left half, this runs on to the end of the array. Values are used twice.'] },
    ],
  },
  say: [
    'The order rule is easy, because the array is sorted. The choice of the root decides the balance.',
    'I take the middle value, so the two sides differ by at most one value. Then their heights differ by at most one level.',
    'Each side is again a sorted range, so the same function builds it.',
    'I pass two indexes and copy nothing. An empty range returns null.',
    'Every value becomes one node: O(n) time. The recursion is O(log n) deep.',
  ],
});

// 297: example 1 and its pieces. Index: 0 is node 1, 1 is 2, 2 is 3, 3 is 4, 4 is 5.
const EX = [1, 2, 3, null, null, 4, 5], PIECES = ['1', '2', '#', '#', '3', '4', '#', '#', '5', '#', '#'];
const span = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const pieces = (label, cls, p) => A(label, PIECES, { cls: i => Object.keys(cls).find(c => cls[c].includes(i)) || '', ptrs: p === undefined ? [] : [{ n: 'p', i: p, c: 'p1' }] });
const WRITE = ['function serialize(root) {', '  const out = [];', '  const walk = n => {', "    if (!n) { out.push('#'); return; }", '    out.push(n.val);', '    walk(n.left);', '    walk(n.right);', '  };', '  walk(root);', "  return out.join(',');", '}'];
const PAIR = 'const codec = { serialize, deserialize };';

DSA.lesson(297, {
  pic: d => [T('the tree', d.lv)],
  hand: {
    preset: 1,
    ask: 'Each option is a text, and the tree built from it. Which one gives our tree back? Here # stands for an empty place.',
    why: 'Four nodes come back, and each one hangs on the left, as before. The text is only one possible format.',
    wrong: [
      [['5,#,3,#,3,#,7,#,#', [5, null, 3, null, 3, null, 7]], 'The values and their order are right, but now every child is a right child. Left and right are part of the tree.'],
      [['5,3,7,#,#,#,#', [5, 3, null, 7]], 'One 3 is missing. Equal values are still two different nodes, and both must come back.'],
    ],
  },
  ideas: [
    {
      name: 'Only the values', cx: ['O(n)', 'O(n)'],
      say: 'Do we need marks for empty places? Write only the values, level by level. When reading, give each node the next two values as its children.',
      code: ['function serialize(root) {', '  const out = [], queue = root ? [root] : [];', '  for (const n of queue) {', '    out.push(n.val);', '    if (n.left) queue.push(n.left);', '    if (n.right) queue.push(n.right);', '  }', "  return out.join(',');", '}', 'function deserialize(data) {', '  if (!data) return null;', "  const nodes = data.split(',').map(v => ({ val: Number(v), left: null, right: null }));", '  nodes.forEach((n, i) => {', '    n.left = nodes[2 * i + 1] || null;', '    n.right = nodes[2 * i + 2] || null;', '  });', '  return nodes[0];', '}', PAIR],
      fails: { d: { lv: EX }, why: 'The text is 1,2,3,4,5. The reader hangs 4 and 5 under node 2, but they were children of node 3. Nothing in the text says that node 2 has no children.' },
      learn: 'The text must also say where a child is missing.',
    },
    {
      name: 'Marks, then find the end', cx: ['O(n²)', 'O(n)'],
      say: 'Write the node, its whole left side, its whole right side, and # for an empty place. The reader counts forward to find where the left side ends.',
      code: [...WRITE, 'function deserialize(data) {', "  const parts = data.split(',');", '  const build = at => {', "    if (parts[at] === '#') return null;", '    let end = at + 1, open = 1;          // open: places that still wait for a piece', "    while (open > 0) open += parts[end++] === '#' ? -1 : 1;   // a value fills 1, opens 2", '    const n = { val: Number(parts[at]), left: null, right: null };', '    n.left = build(at + 1);', '    n.right = build(end);                // the right side starts after the left side', '    return n;', '  };', '  return build(0);', '}', PAIR],
      slow: { steps: n => n * n, why: 'In a long chain to the left, the left side is almost the whole rest of the text. Every node counts through it again.' },
      learn: 'The call for the left side reads all of its pieces anyway. When it is done, it knows where they end.',
    },
  ],
  best: { name: 'One shared index', cx: ['O(n)', 'O(n)'], steps: n => 2 * n + 1 },
  sizes: { of: 'nodes', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'The pieces are written in the order node, left side, right side. The first piece is the root 1. What comes directly after it?', right: 'All pieces of its left side', wrong: ['Its two children, 2 and 3', 'All pieces of the next level'], show: [T('example 1', EX, { on: [0] }), pieces('its pieces', { on: [0] })] },
      note: 'So the pieces of a tree are: its value, one block for the left side, one block for the right side. The same is true inside each block.', panels: [T('example 1', EX, { on: [0], sel: [1], r2: [2, 3, 4] }), pieces('value, left block, right block', { on: [0], sel: [1, 2, 3], r2: span(4, 10) })] },
    { ask: { q: 'The left block is 2 # #. No length is written anywhere. What tells a reader that it is complete after the second #?', right: 'Both sides of the 2 are filled', wrong: ['Two # in a row always end a block', 'The next piece is a larger value'] },
      note: 'After a value, two blocks must follow. A # is a complete block of one piece. So 2 takes # as its left side and # as its right side, and nothing more. Every block ends by itself.', panels: [pieces('one complete block', { on: [1], hit: [2, 3] }), T(`the block as a tree (${E} = #)`, [2, E, E], { on: [0], hit: [1, 2] })] },
    { ask: { q: 'build() promises: "I read one block from index p on, return its tree, and leave p behind the block." The 1 is read, so p is 1. Where is p after the call for the left side?', right: '4', wrong: ['2', '3'], show: [pieces('p = the next piece to read', { pre: [0] }, 1), T('built so far (? = not read yet)', [1, '?', '?'], { on: [0] })] },
      note: 'The call used the pieces at index 1, 2 and 3. Now p stands at index 4, where the right block starts. Node 1 did not have to look for this place. It only trusts the call.', panels: [pieces('the left block is used up', { pre: [0], hit: [1, 2, 3] }, 4), T('built so far (? = not read yet)', [1, 2, '?'], { on: [0], hit: [1] })] },
    { ask: { q: 'Node 3 is read and calls build() twice, for its left and its right side. Both calls look the same. Why do they not read the same pieces?', right: 'The first call moves p', wrong: ['Each call has a p of its own', 'The second call skips to the next value'] },
      note: 'p stands outside build, so all calls share it. Every call takes one piece and moves p one step forward. The first call used 4 # #, so the second one begins at the 5.', panels: [pieces('the right side of 3 starts at p', { pre: span(0, 4), hit: [5, 6, 7] }, 8), T('built so far (? = not read yet)', [1, 2, 3, null, null, 4, '?'], { on: [2], pre: [0, 1], hit: [3] })] },
    { ask: { q: 'What if build asked for the right side first and for the left side second?', right: 'Left and right would be swapped everywhere', wrong: ['The same tree, because both sides are read', 'An error, because a # comes too early'] },
      note: 'The next pieces are always the left block. If we hang it on the right, the tree comes back as its mirror image. The reader must use the same order as the writer.', panels: [T('read in the wrong order', [1, 3, 2, 5, 4], { bad: [1, 2, 3, 4] }), T('the tree we wrote', EX)] },
  ],
  parts: [
    { name: 'Write', lines: [2, 8], what: 'walk writes one block: # for an empty place, else the value and then both sides.', why: 'The # marks keep the shape. They are also what makes a block end.' },
    { name: 'Make the text', lines: [9, 10], what: 'Start at the root and join all pieces with commas.', why: 'Without commas, 1 and 23 would look like 12 and 3.' },
    { name: 'Get ready to read', lines: [12, 14], what: 'Cut the text into pieces again. p is the next piece to read.', why: 'p stands outside build, so every call goes on where the last one stopped.' },
    { name: 'Take one piece', lines: [15, 17], what: 'Read the piece at p and move p. For a # return null.', why: 'A # is a whole block, so this call is done.' },
    { name: 'Build one block', lines: [18, 21], what: 'Make the node. Then read its left block and its right block.', why: 'The pieces stand in exactly this order. The first call leaves p at the start of the second block.' },
    { name: 'Start', lines: [23, 25], what: 'One call reads the whole text and returns the root. codec holds both functions.', why: 'The whole text is one block: the block of the root.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What does serialize do at an empty place?', wrong: ['if (!n) return;', "if (!n) out.push('#');"], why: ['The empty place is not in the text. The reader never meets a #, so it goes on building until it crashes.', 'Without return, the next line reads n.val, and here n is null.'] },
      { line: 16, q: 'How does a call take its piece?', wrong: ['const t = parts[p];', 'const t = parts[++p];'], why: ['p never moves. Every call reads the root again and builds without end.', 'p moves before reading, so the root at index 0 is skipped.'] },
      { line: 18, q: 'What does a value piece become?', wrong: ['const n = { val: t, left: null, right: null };', 'const n = { val: Number(parts[p]), left: null, right: null };'], why: ['split gives texts. The tree would hold "5" and not the number 5.', 'p has already moved on. This is the value of the next piece, which may be a #.'] },
    ],
  },
  say: [
    'The values alone do not fix the shape, so I also write a mark for every empty place.',
    'I write in preorder: the node, its left side, its right side. Then each subtree is one block that ends by itself.',
    'To read, I use one shared index. A # gives null. A value makes a node, and then I build its left and its right side.',
    'After the left side is built, the index already stands at the start of the right side.',
    'A tree of n nodes has n + 1 empty places, so there are 2n + 1 pieces. Each is written and read once: O(n) time and O(n) space.',
  ],
});
})();
