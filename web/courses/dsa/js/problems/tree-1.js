// Trees, part 1: return one thing and update another, pass the limits downward, level by level with a queue.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/tree-1.js
(() => {
// How every statement describes a tree given by its root.
const ROOT = 'The root node. Every node has val, left and right. The examples write a tree level by level, from left to right, with null for a missing child. Nothing is written below a missing child, and nulls at the end are left out.';
// For `fits`: a well-formed level-order list with min to max nodes, whole values from lo to hi, and no value below a missing node.
const isTree = (lv, min, max, lo, hi) => {
  const vals = lv.filter(v => v !== null); let n = 0; const go = t => { if (t) { n++; go(t.left); go(t.right); } }; go(DSA.tree.from(lv));
  return n === vals.length && n >= min && n <= max && vals.every(v => Number.isInteger(v) && v >= lo && v <= hi);
};
const cap = t => t[0].toUpperCase() + t.slice(1);
const inf = x => (x === Infinity ? '∞' : x === -Infinity ? '−∞' : String(x));
// A name for the node at index i that cannot be confused when a value appears twice in the tree.
const namer = tr => {
  const par = {}, cnt = {};
  tr.nodes.forEach((n, i) => { cnt[n.v] = (cnt[n.v] || 0) + 1; if (n.l >= 0) par[n.l] = [i, 'left']; if (n.r >= 0) par[n.r] = [i, 'right']; });
  return i => { const v = tr.nodes[i].v; return i === tr.root ? `the root ${v}` : cnt[v] > 1 ? `node ${v} (${par[i][1]} child of ${tr.nodes[par[i][0]].v})` : `node ${v}`; };
};
// A random tree with 1 to maxN nodes as a level-order array. Nodes are hung on random free places, so deep and lopsided shapes appear.
const randTree = (maxN, lo, hi) => {
  const mk = () => ({ val: R(1, lo, hi)[0], left: null, right: null });
  const n = 1 + Math.floor(Math.random() * maxN), root = mk(), all = [root];
  while (all.length < n) { const p = pick(all), side = Math.random() < 0.5 ? 'left' : 'right'; if (!p[side]) { p[side] = mk(); all.push(p[side]); } }
  return DSA.tree.to(root);
};
// Every node of a tree object with its parent, for the slow answers.
const withParents = root => { const out = []; const go = (n, parent) => { if (!n) return; const e = { n, parent }; out.push(e); go(n.left, e); go(n.right, e); }; go(root, null); return out; };

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 543, anim: 'diam',
  full: {
    text: [
      'You get the root of a binary tree. Take any two of its nodes. There is exactly one way to walk from one to the other along the links without visiting a node twice. That walk is the path between them.',
      'The length of a path is the number of links on it, not the number of nodes. Return the length of the longest path in the tree.',
      'The longest path may pass through the root, but it does not have to. It can also lie completely inside one side of the tree. In a tree with a single node there is no link to walk, so the answer is 0.',
    ],
    input: [['root', 'TreeNode', ROOT]],
    output: ['number', 'the number of links on the longest path between two nodes'],
    limits: ['1 ≤ number of nodes ≤ 10⁴', '−100 ≤ value of a node ≤ 100'],
    fits: d => isTree(d.lv, 1, 1e4, -100, 100),
    notes: [
      'The path 4 → 2 → 1 → 3 has 3 links. The path from 5 to 3 is just as long, and no path is longer.',
      'The longest path is 7 → 5 → 3 → 2 → 4 → 6 with 5 links. It turns at node 2 and never touches the root.',
      'The tree is one chain. The path 1 → 2 → 3 uses both links.',
    ],
  },
  ask: 'Return the length of the longest path between any two nodes of a binary tree. The length is the number of edges. The path does not have to pass through the root.',
  signals: ['The best path may bend at any node and use both of its sides.', 'A parent can continue a path from a child on one side only.'],
  hints: ['Pick one node as the highest point of a path. How long can the path be on each side of it?', 'On each side the path can go down as far as the height of that side. So the longest path that bends here is left height plus right height.', 'Write a function that returns the height of a node. Before it returns, compare left height + right height with a shared best value.'],
  idea: 'A path cannot go up again after it went down, so it has one highest node, where it bends. A side with h levels gives h edges, one for each node on its deepest way down. So the longest path that bends at a node has left height + right height edges. The height function visits every node, so no path is missed.',
  steps: ['Keep a shared value best = 0.', 'height of a missing node is 0.', 'At a node, get L and R, the heights of the left and right sides.', 'Update best with L + R.', 'Return 1 + max(L, R) to the parent.', 'After the walk, return best.'],
  key: 'The longest path through a node is its left height plus its right height.',
  recap: ['Write a function for the height: an empty place has height 0.', 'At every node: get the height of both sides.', 'Update the best path: left height plus right height.', 'Return 1 plus the larger height: the parent can use only one side.'],
  cx: 'O(n) time: each node is visited once and gets a fixed amount of work. O(h) space for the call stack, where h is the height of the tree.',
  traps: ['Returning 1 + L + R to the parent. The parent can use only one side. For a root whose only child has two leaves, the answer becomes 3, not 2.', 'Taking only the path through the root. The longest path can sit fully inside one subtree.', 'Adding 1 to L + R in the update. That counts nodes, but the question counts edges, so the answer is too big by 1.'],
  follow: 'Maximum Path Sum (124) has the same shape with sums in place of heights. A side with a negative sum is dropped there. A chain of 10,000 nodes can overflow the call stack in plain Node. Then list the nodes with a stack of your own, parents first, and work out the heights from the end of that list.',
});
DSA.problem({
  num: 98, anim: 'isbst',
  tests: [[{ lv: [5, 5] }, false], [{ lv: [5, null, 5] }, false]],
  full: {
    text: [
      'You get the root of a binary tree. Decide whether it is a valid binary search tree. It is valid when these rules hold at every node:',
      ['Every value in its left subtree is smaller than the value of the node.', 'Every value in its right subtree is larger than the value of the node.'],
      'The rules are about whole subtrees, not only about the two children. Equal values are not allowed: a value that appears twice makes the tree invalid. A tree with one node is valid.',
    ],
    input: [['root', 'TreeNode', ROOT]],
    output: ['boolean', 'true if the tree is a valid binary search tree, otherwise false'],
    limits: ['1 ≤ number of nodes ≤ 10⁴', '−2³¹ ≤ value of a node ≤ 2³¹ − 1'],
    fits: d => isTree(d.lv, 1, 1e4, -(2 ** 31), 2 ** 31 - 1),
    notes: [
      'Left of 5 stand 3, 1 and 4, all smaller. Right of 5 stand 8, 7 and 9, all larger. Nodes 3 and 8 keep the rules with their own children too.',
      'Node 4 is in the right subtree of 5, but 4 is smaller than 5. The tree is not valid.',
      'Node 6 is smaller than its parent 15, which is fine. But 6 is also in the right subtree of 10, where every value must be larger than 10.',
    ],
  },
  ask: 'Decide whether a binary tree is a valid binary search tree. Every value in the left subtree of a node must be smaller than the node, and every value in the right subtree must be larger.',
  signals: ['A rule about a node depends on all nodes above it, not only on its parent.', 'Each step down makes the allowed range of values smaller.'],
  hints: ['Is it enough to compare each node with its two children? Try a small tree where a grandchild breaks the rule.', 'Each node has a range of allowed values. Going left lowers the upper limit. Going right raises the lower limit.', 'Pass lo and hi down with each call. A value that is not strictly between lo and hi makes the tree invalid. The left child gets hi = the node value, the right child gets lo = the node value.'],
  idea: 'A node deep in the tree must respect every node above it. Each right turn on the way asks for a larger value, each left turn for a smaller one. A later node already lies inside the range of the earlier ones, so its limit is the strictest of its kind. So lo and hi, the last limit of each kind, stand for all the rules above.',
  steps: ['Start at the root with the range from −∞ to ∞.', 'A missing node is valid.', 'If the value is not strictly between lo and hi, return false.', 'Check the left child with the range lo to the node value.', 'Check the right child with the range from the node value to hi.'],
  key: 'Every node must fit between a low and a high border that come from the nodes above.',
  recap: ['Start with no borders: everything is allowed.', 'Node is not strictly between the borders: return false.', 'Go left: the node becomes the high border.', 'Go right: the node becomes the low border.'],
  cx: 'O(n) time: each node is visited at most once and gets a fixed amount of work. O(h) space for the call stack, where h is the height of the tree.',
  traps: ['Comparing a node only with its direct children. A value deep in the left subtree can still be larger than the root.', 'Allowing equal values. The rule is strict, so the failing test needs ≤ and ≥. With < and > the tree [5, 5] passes.', 'Starting with the smallest and largest 32-bit numbers as limits. A node may hold exactly that value. Use −∞ and ∞, or null.'],
  follow: 'A second way: an inorder walk of a valid BST gives strictly rising values. Keep the previous value and compare. A chain of 10,000 nodes can overflow the call stack in plain Node. A stack of your own that holds node, lo and hi avoids that.',
});
DSA.problem({
  num: 102, anim: 'level',
  full: {
    text: [
      'You get the root of a binary tree. The root is on the first level, its children are on the second level, their children are on the third level, and so on.',
      'Return the values of the tree grouped by level. The result holds one inner list for each level, from the top level to the bottom level. Inside a list, the values stand in the order in which the nodes appear from left to right.',
      'Missing children leave no trace in the result. For an empty tree, return an empty list.',
    ],
    input: [['root', 'TreeNode or null', ROOT + ' An empty tree is null, written as [].']],
    output: ['number[][]', 'one list of values per level, from top to bottom'],
    limits: ['0 ≤ number of nodes ≤ 2000', '−1000 ≤ value of a node ≤ 1000'],
    fits: d => isTree(d.lv, 0, 2000, -1000, 1000),
    notes: [
      'The first level has only 3. Below it are 9 and 20. Node 9 has no children, so the last level holds the children of 20: 15 and 7.',
      'The third level has 4 and 5 under node 2 and 6 under node 3. The only node on the fourth level is 7, the left child of 4.',
      'The tree has no nodes, so it has no levels. The result is an empty list, not a list that holds an empty list.',
    ],
  },
  ask: 'Return the values of a binary tree level by level, from top to bottom. Each level is one list, read from left to right.',
  signals: ['The answer is grouped by depth.', 'Nodes closer to the root must be handled before deeper ones: breadth-first search.'],
  hints: ['A depth-first walk dives down one branch. Which data structure lets you finish one whole level first?', 'Keep the nodes of the current level together. Their children, taken in order, are exactly the next level.', 'Start with a list holding the root. Record the values of the list, build a new list from all the children, and repeat until the list is empty.'],
  idea: 'Suppose the list holds one whole level in left to right order. Every node of the next level has its parent in this list, so its children are the whole next level. Children of a left parent stand before those of a right parent, so the order stays right. The root alone is a whole level, so this is true at every step.',
  steps: ['If the root is missing, return an empty list.', 'Set q to a list with the root.', 'Add the values of q to the answer as one level.', 'Build next from the left and right children of every node in q.', 'Set q = next and repeat while q is not empty.'],
  key: 'Work on one whole level at a time.',
  recap: ['Put the root in a list: this is the first level.', 'Save the values of the level: from left to right.', 'Collect all children: left before right. They are the next level.', 'Repeat: until a level is empty.'],
  cx: 'O(n) time: each node is put into a list once and read once. O(w) extra space, because a list holds at most the widest level, with w nodes.',
  traps: ['Pushing the children into the list you are still looping over. If the same loop writes the values, all levels run together into one list.', 'Leaving out the test for an empty tree. The list then holds null, and reading its value crashes.', 'Returning [[]] for an empty tree. It has no level at all, so the answer is [].'],
  follow: 'With one queue, read its length at the start of each level and take exactly that many nodes. Move a head index forward, because shift can cost O(n) on a long array. A depth-first walk that passes the depth along also works.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 110,
  full: {
    text: [
      'You get the root of a binary tree. The height of a tree is the number of nodes on its longest way down from the top node to a leaf. An empty tree has height 0.',
      'A node is balanced when the heights of its left subtree and its right subtree differ by at most 1. A missing child counts as an empty tree.',
      'Decide whether every node of the tree is balanced. One node that breaks the rule is enough to make the answer false, wherever it stands. An empty tree is balanced.',
    ],
    input: [['root', 'TreeNode or null', ROOT + ' An empty tree is null, written as [].']],
    output: ['boolean', 'true if every node is balanced, otherwise false'],
    limits: ['0 ≤ number of nodes ≤ 5000', '−10⁴ ≤ value of a node ≤ 10⁴'],
    fits: d => isTree(d.lv, 0, 5000, -1e4, 1e4),
    notes: [
      'At the root, the left side has height 1 and the right side has height 2. The difference is 1, which is allowed. At every other node both sides are equally high.',
      'At the root, the left side has height 3 and the right side has height 1. They differ by 2, so the answer is false.',
      'Both sides of the root have height 3, so the root is balanced. But node 2 has a left side of height 2 and nothing on its right, a difference of 2. Node 3 breaks the rule as well.',
    ],
  },
  ask: 'Decide whether a binary tree is height-balanced. That means: at every node, the heights of the left and right subtrees differ by at most 1.',
  signals: ['A rule must hold at every node, and it needs the heights of both sides.', 'The parent needs one value from a child, but the final answer is a different value.'],
  hints: ['To test one node you need two heights. Who can give you those heights cheaply?', 'A function that computes the height already visits every node, and it knows the heights of both sides there. So the test can be done inside that function.', 'Write height so that it returns the height. Before it returns, compare the two side heights and set a shared flag to false if they differ by more than 1.'],
  idea: 'The height of a node is built from the heights of its two sides, so the two numbers for the test are already there. Testing inside the height function checks every node once, with no extra walk. The flag remembers a failure while the function goes on returning heights.',
  steps: ['Keep a shared flag ok = true.', 'The height of a missing node is 0.', 'At a node, get L and R, the heights of the two sides.', 'If L and R differ by more than 1, set ok = false.', 'Return 1 + max(L, R) to the parent.', 'After the walk, return ok.'],
  key: 'While you measure the heights, check that both sides differ by at most 1.',
  recap: ['Write a function for the height: an empty place has height 0.', 'At every node: get the height of both sides.', 'Difference is more than 1: remember that the tree is not balanced.', 'Return 1 plus the larger height: the parent needs it.'],
  cx: 'O(n) time: each node is visited once and gets a fixed amount of work. O(h) space for the call stack, where h is the height of the tree.',
  traps: ['Testing only the root. A tree can have equal side heights at the root and still lean badly deeper down.', 'Calling a separate height function from every node. The answer is right, but a chain of n nodes takes about n² / 2 steps when the walk visits every node.', 'Returning the flag from the recursive function. The parent subtracts what it gets, and true counts as 1. So no difference is ever above 1, and the answer is always true.'],
  follow: 'A common version has no flag: height returns −1 for an unbalanced subtree, and every parent passes −1 upward. If it tests the left result before it calls the right side, it also stops early. It is still O(n).',
  fn: 'isBalanced',
  code: [
    'function isBalanced(root) {',
    '  let ok = true;',
    '  const height = n => {',
    '    if (!n) return 0;',
    '    const L = height(n.left), R = height(n.right);',
    '    if (Math.abs(L - R) > 1) ok = false;     // this node leans too much',
    '    return 1 + Math.max(L, R);               // the parent needs the height',
    '  };',
    '  height(root);',
    '  return ok;',
    '}',
  ],
  call: (f, d) => f(DSA.tree.from(d.lv)),
  presets: [{ lv: [3, 9, 20, null, null, 15, 7] }, { lv: [1, 2, 2, 3, 3, null, null, 4, 4] }, { lv: [1, 2, 3, 4, null, null, 5, 6, null, null, 7] }],
  gen: () => ({ lv: Math.random() < 0.08 ? [] : randTree(8, 1, 9) }),
  tests: [[{ lv: [] }, true], [{ lv: [1] }, true], [{ lv: [3, 9, 20, null, null, 15, 7] }, true], [{ lv: [1, 2, 2, 3, 3, null, null, 4, 4] }, false], [{ lv: [1, null, 2, null, 3] }, false], [{ lv: [1, 2, 3, 4, null, null, 5, 6, null, null, 7] }, false]],
  // Slow and independent: the definition from the top down. Every node measures both of its subtrees from scratch.
  brute: d => { const h = n => (n ? 1 + Math.max(h(n.left), h(n.right)) : 0); const bal = n => !n || (Math.abs(h(n.left) - h(n.right)) <= 1 && bal(n.left) && bal(n.right)); return bal(DSA.tree.from(d.lv)); },
  run(d) {
    const tr = buildTree(d.lv), F = [], s = rec(F), H = {}, bad = new Set(), nm = tr.nodes.length ? namer(tr) : null; let ok = true, firstBad = -1;
    const show = cur => [TR('tree (label = height returned)', tr, i => (bad.has(i) ? 'bad' : i === cur ? 'on' : H[i] !== undefined ? 'pre' : ''), i => (H[i] !== undefined ? `h=${H[i]}` : ''))];
    s(2, 'ok starts as true. height will return a height to each parent. On the way it sets ok to false at any node that leans too much.', show(-1), [['ok', ok]]);
    const h = i => {
      if (i < 0) return 0;
      const n = tr.nodes[i];
      s(4, `Visit ${nm(i)}. It is not null, so its height is needed.${n.l < 0 && n.r < 0 ? ' It has no children: both sides will return 0.' : ''}`, show(i), [['ok', ok]]);
      const l = h(n.l), r = h(n.r), diff = Math.abs(l - r);
      s(5, `Back at ${nm(i)}: the left side has height L = ${l}, the right side has height R = ${r}.${(n.l < 0) !== (n.r < 0) ? ' A missing child counts as height 0.' : ''}`, show(i), [['L', l], ['R', r], ['ok', ok]]);
      const ask = (n.l >= 0 || n.r >= 0 || i === tr.root) && { q: `At ${nm(i)} the left height is ${l} and the right height is ${r}. Does this node break the rule?`, right: diff > 1 ? 'Yes, they differ by more than 1' : 'No, they differ by at most 1', wrong: [diff > 1 ? 'No, they differ by at most 1' : 'Yes, they differ by more than 1'] };
      if (diff > 1) { const again = !ok; ok = false; bad.add(i); if (firstBad < 0) firstBad = i; s(6, `${cap(nm(i))}: ${l} and ${r} differ by ${diff}, which is more than 1. So ok ${again ? 'is set to false again' : 'becomes false'}. The walk still goes on.`, show(i), [['L', l], ['R', r], ['ok', ok]], ask ? { ask } : {}); }
      else s(6, `${cap(nm(i))}: ${l} and ${r} differ by ${diff}, which is at most 1. This node is fine, so ok is not touched.`, show(i), [['L', l], ['R', r], ['ok', ok]], ask ? { ask } : {});
      H[i] = 1 + Math.max(l, r);
      s(7, `${cap(nm(i))} returns 1 + max(${l}, ${r}) = ${H[i]}. ${i === tr.root ? 'This is the height of the whole tree. Nobody uses it: only ok matters now.' : 'The parent gets the height, not the flag.'}`, show(i), [['L', l], ['R', r], ['ok', ok]]);
      return H[i];
    };
    h(tr.root);
    s(10, !tr.nodes.length ? 'The tree is empty. height returned 0 at once and ok was never changed, so the answer is true.' : ok ? 'No node had side heights that differ by more than 1. ok is still true: the tree is balanced.' : `ok is false. The first node that broke the rule was ${nm(firstBad)}. The tree is not balanced.`, show(-1), [['ok', ok]], { end: true });
    F.res = ok; return F;
  },
});

DSA.problem({
  num: 124,
  full: {
    text: [
      'You get the root of a binary tree. Its values can be negative. A path is a row of nodes in which each node is linked to the next one, as parent and child in either direction. No node appears twice in a path.',
      'A path may start and end anywhere. It does not have to touch the root or a leaf. It may go up to a node and then down the other side. A single node is a path too, but a path without nodes is not allowed.',
      'The sum of a path is the sum of the values of its nodes. Return the largest sum that any path of the tree has. If all values are negative, the answer is negative.',
    ],
    input: [['root', 'TreeNode', ROOT]],
    output: ['number', 'the largest path sum'],
    limits: ['1 ≤ number of nodes ≤ 3 × 10⁴', '−1000 ≤ value of a node ≤ 1000'],
    fits: d => isTree(d.lv, 1, 3e4, -1000, 1000),
    notes: [
      'The path 15 → 20 → 7 has the sum 42. Going on from 20 over the root to 9 would mean leaving out 7 and adding −10, which gives less.',
      'The path 2 → 1 → 3 uses all three nodes: 2 + 1 + 3 = 6.',
      'The path 5 → 4 has the sum 9. Going on to −2 or to −8 makes the sum smaller, and the 3 below −8 is too small to make up for it.',
    ],
  },
  ask: 'A path in a binary tree follows edges and uses each node at most once. It may start and end at any node. Return the largest sum of node values that a path can have. The path needs at least one node.',
  signals: ['The best path may bend at any node and use both of its sides.', 'Values can be negative, so a longer path is not always better.'],
  hints: ['Every path has one highest node. If you fix that node, what is the best the path can do on each side?', 'On each side the path goes only downward. Take the best downward sum of that side, or nothing at all if that sum is negative.', 'Write gain so that it returns the best downward sum from a node. Before it returns, update a shared best with node value + left gain + right gain.'],
  idea: 'A path cannot go up again after it went down, so it bends at exactly one node, its highest. The best path bending at a node is its value plus the best downward path on each side, where a negative side is left out. The recursion visits every node, so every possible highest node is tried once.',
  steps: ['Keep a shared value best = −∞.', 'The gain of a missing node is 0.', 'At a node, L and R are the gains of the two sides, but never below 0.', 'Update best with value + L + R: the path that bends here.', 'Return value + max(L, R): a parent can continue one side only.', 'After the walk, return best.'],
  key: 'At each node, join the best way down on both sides. To the parent, give only one side.',
  recap: ['Write a function for the best way down: an empty place gives 0.', 'Ask both sides: a negative answer counts as 0, because you can leave it out.', 'Update the best path: node plus left plus right.', 'Return the node plus the better side: a path cannot go down both sides and also up.'],
  cx: 'O(n) time: each node is visited once and gets a fixed amount of work. O(h) space for the call stack, where h is the height of the tree.',
  traps: ['Returning value + L + R to the parent. That path already bends, so the parent cannot extend it.', 'Starting best at 0. A tree with only negative values then gives 0, but the path needs at least one node.', 'Forgetting to replace a negative gain by 0. A bad side must be dropped, not added.'],
  follow: 'To return the path itself, remember the node where best was set. Then walk down from it on each side, always to the child with the larger gain, and stop when no gain is above 0. A chain of 10,000 nodes can overflow the call stack in plain Node. Then list the nodes with a stack of your own, parents first, and work out the gains from the end of that list.',
  fn: 'maxPathSum',
  code: [
    'function maxPathSum(root) {',
    '  let best = -Infinity;',
    '  const gain = n => {                    // best path sum that starts at n and goes down',
    '    if (!n) return 0;',
    '    const L = Math.max(0, gain(n.left));     // a negative side is left out',
    '    const R = Math.max(0, gain(n.right));',
    '    best = Math.max(best, n.val + L + R);    // the path that bends at n',
    '    return n.val + Math.max(L, R);           // the parent can use one side only',
    '  };',
    '  gain(root);',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(DSA.tree.from(d.lv)),
  presets: [{ lv: [-10, 9, 20, null, null, 15, 7] }, { lv: [1, 2, 3] }, { lv: [5, -8, 4, 3, null, null, -2] }],
  gen: () => ({ lv: randTree(8, -9, 9) }),
  tests: [[{ lv: [-3] }, -3], [{ lv: [1, 2, 3] }, 6], [{ lv: [-10, 9, 20, null, null, 15, 7] }, 42], [{ lv: [2, -1] }, 2], [{ lv: [-2, -1] }, -1], [{ lv: [1, -2, -3, 1, 3, -2, null, -1] }, 3], [{ lv: [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1] }, 48]],
  // Slow and independent: try every pair of end nodes. The path between two nodes is unique; walk it through the parents.
  brute: d => {
    const all = withParents(DSA.tree.from(d.lv)); let best = -Infinity;
    const up = e => { const chain = []; for (let x = e; x; x = x.parent) chain.push(x); return chain; };
    for (const a of all) for (const b of all) {
      const ca = up(a), cb = up(b), meet = ca.find(x => cb.includes(x));
      let sum = meet.n.val;
      for (const x of ca) { if (x === meet) break; sum += x.n.val; }
      for (const x of cb) { if (x === meet) break; sum += x.n.val; }
      best = Math.max(best, sum);
    }
    return best;
  },
  run(d) {
    const tr = buildTree(d.lv), F = [], s = rec(F), G = {}, nm = namer(tr); let best = -Infinity, bestAt = -1;
    const show = cur => [TR('tree (label = gain returned to the parent)', tr, i => (i === cur ? 'on' : i === bestAt ? 'hit' : G[i] !== undefined ? 'pre' : ''), i => (G[i] !== undefined ? `g=${G[i]}` : ''))];
    const side = (name, child, raw, got) => (child < 0 ? `there is no ${name} child, so ${got} = 0.` : raw < 0 ? `the ${name} side offers ${raw}. That is negative, so it is left out: ${got} = 0.` : `the ${name} side offers ${raw}, so ${got} = ${raw}.`);
    s(2, 'best starts at −∞, so a tree of only negative values still gets a real answer. gain will return the best downward sum from a node.', show(-1), [['best', inf(best)]]);
    const gain = i => {
      if (i < 0) return 0;
      const n = tr.nodes[i], v = n.v;
      s(4, `Visit ${nm(i)}. It is not null, so ask both sides for their gains.`, show(i), [['best', inf(best)]]);
      const gl = gain(n.l), L = Math.max(0, gl);
      s(5, `At ${nm(i)}: ${side('left', n.l, gl, 'L')}`, show(i), [['L', L], ['best', inf(best)]]);
      const gr = gain(n.r), R = Math.max(0, gr);
      s(6, `At ${nm(i)}: ${side('right', n.r, gr, 'R')}`, show(i), [['L', L], ['R', R], ['best', inf(best)]]);
      const through = v + L + R, old = best;
      if (through > best) { best = through; bestAt = i; }
      const wrong = [...new Set([v + Math.max(L, R), old, through].concat(best < 0 ? [0] : [], [through + 1]).filter(x => x !== best && x !== -Infinity).map(String))].slice(0, 2);
      const ask = n.l >= 0 || n.r >= 0 || i === tr.root ? { ask: { q: `At ${nm(i)}: the value is ${v}, L = ${L} and R = ${R}. best is ${inf(old)}. What is best after the update?`, right: String(best), wrong } } : {};
      s(7, `The path that bends at ${nm(i)} has the sum ${v} + ${L} + ${R} = ${through}. ${through > old ? `That beats ${inf(old)}, so best = ${through}.` : `That does not beat ${old}, so best stays ${best}.`}`, show(i), [['L', L], ['R', R], ['best', inf(best)]], ask);
      G[i] = v + Math.max(L, R);
      s(8, `Return ${v} + max(${L}, ${R}) = ${G[i]}. ${i === tr.root ? 'The root has no parent, so nobody uses this value.' : L && R ? 'A parent can continue one side only, so the smaller side is dropped.' : 'This is the best path a parent can continue through this node.'}`, show(i), [['L', L], ['R', R], ['best', inf(best)]]);
      return G[i];
    };
    gain(tr.root);
    s(11, `Every node was tried as the highest node of a path. The largest sum is ${best}, for the path that bends at ${nm(bestAt)}.`, show(-1), [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 1448,
  full: {
    text: [
      'You get the root of a binary tree. For every node, look at the path that leads from the root down to it. A node is good when no value on that path is larger than its own value.',
      'Equal values do no harm: a node that is as large as the largest value above it is still good. The root has nothing above it, so it is always good. Nodes beside or below a node play no part.',
      'Return how many good nodes the tree has.',
    ],
    input: [['root', 'TreeNode', ROOT]],
    output: ['number', 'the number of good nodes, including the root'],
    limits: ['1 ≤ number of nodes ≤ 10⁵', '−10⁴ ≤ value of a node ≤ 10⁴'],
    fits: d => isTree(d.lv, 1, 1e5, -1e4, 1e4),
    notes: [
      'Good are the root 3, the 4, the 5 below it, and the lower 3, whose path is 3, 1, 3. Both nodes with value 1 have a larger value above them.',
      'Good are both nodes with value 3 and the 4. The path to node 2 is 3, 3, 2, so larger values stand above it.',
      'Good are the root 2, the 4 under it, the 10 and the 8. The path to the lowest 4 is 2, 4, 8, 4, and 8 is larger than 4.',
    ],
  },
  ask: 'A node of a binary tree is called good if no node on the path from the root to it has a larger value. Count the good nodes. The root is always good.',
  signals: ['Whether a node counts depends on the nodes above it, not on the nodes below it.', 'Everything a node must know about its path fits in one number.'],
  hints: ['To judge one node, what do you need to know about the path above it? Do you need the whole path?', 'Only the biggest value on the path matters. A node is good when its value is at least that big.', 'Pass the biggest value so far down with each call. Count the node if its value is not smaller. Give both children the larger of the two numbers.'],
  idea: 'A node is good exactly when it is not smaller than the biggest value above it. That one number is known when the walk arrives, because the parent passes it down. So each node is judged in one step, with no look back up the path.',
  steps: ['Start at the root with the limit −∞.', 'A missing node counts 0.', 'The node is good if its value is at least the limit.', 'The limit for both children is the larger of the old limit and this value.', 'Return 1 or 0 for this node, plus the counts from both children.'],
  key: 'Carry the largest value of the path down with you.',
  recap: ['Start at the root: with no largest value yet.', 'Node is at least as large as that value: it is good, so count it.', 'Update the largest value: pass it to both children.', 'Add up: this node plus the counts from both sides.'],
  cx: 'O(n) time: each node is visited once and gets a fixed amount of work. O(h) space for the call stack, where h is the height of the tree.',
  traps: ['Comparing a node only with its parent. A bigger value higher up on the path is then missed.', 'Using > in place of ≥. A node equal to the biggest value above it is still good.', 'Keeping the limit in one shared variable and not restoring it. The limit from the left subtree then leaks into the right subtree.', 'Starting the limit at 0. Values can be negative, so start at −∞ or at the root value.'],
  follow: 'A tree here can be one chain of 100,000 nodes. Recursion overflows the call stack in plain Node on that, and already 10,000 can be too many. Keep a stack of pairs in its place: a node and the limit it received. It is the same idea, and the same O(n).',
  fn: 'goodNodes',
  code: [
    'function goodNodes(root) {',
    '  const count = (n, maxSoFar) => {         // maxSoFar: biggest value above n',
    '    if (!n) return 0;',
    '    const good = n.val >= maxSoFar ? 1 : 0;',
    '    const m = Math.max(maxSoFar, n.val);    // the limit for both children',
    '    return good + count(n.left, m) + count(n.right, m);',
    '  };',
    '  return count(root, -Infinity);',
    '}',
  ],
  call: (f, d) => f(DSA.tree.from(d.lv)),
  presets: [{ lv: [3, 1, 4, 3, null, 1, 5] }, { lv: [3, 3, null, 4, 2] }, { lv: [2, null, 4, 10, 8, null, null, 4] }],
  gen: () => ({ lv: randTree(8, Math.random() < 0.3 ? -5 : 1, 6) }),
  tests: [[{ lv: [1] }, 1], [{ lv: [3, 1, 4, 3, null, 1, 5] }, 4], [{ lv: [3, 3, null, 4, 2] }, 3], [{ lv: [2, null, 4, 10, 8, null, null, 4] }, 4], [{ lv: [9, null, 3, 6] }, 1], [{ lv: [-4, -5, -1] }, 2]],
  // Slow and independent: for each node, walk up through its parents and look for a bigger value.
  brute: d => withParents(DSA.tree.from(d.lv)).filter(e => { for (let x = e.parent; x; x = x.parent) if (x.n.val > e.n.val) return false; return true; }).length,
  run(d) {
    const tr = buildTree(d.lv), F = [], s = rec(F), M = {}, st = {}, nm = namer(tr); let found = 0;
    const show = cur => [TR('tree (label = biggest value above the node)', tr, i => (i === cur ? 'on' : st[i] === 1 ? 'hit' : st[i] === 0 ? 'out' : ''), i => (M[i] !== undefined ? `max ${inf(M[i])}` : ''))];
    s(2, 'count gets a node and maxSoFar, the biggest value on the path above it. The limit travels down; the count travels back up.', show(-1), [['good nodes found', found]]);
    const count = (i, mx) => {
      if (i < 0) return 0;
      const n = tr.nodes[i], v = n.v, good = v >= mx ? 1 : 0;
      M[i] = mx;
      const ask = { q: `${cap(nm(i))} has the value ${v}. The biggest value above it is ${inf(mx)}. Is it a good node?`, right: good ? 'Yes, it is good' : 'No, it is not good', wrong: [good ? 'No, it is not good' : 'Yes, it is good'] };
      found += good;
      s(4, i === tr.root ? `Nothing is above ${nm(i)}, so its limit is −∞. The root is always good.` : good ? `${cap(nm(i))}: ${v} is not smaller than ${mx}, the biggest value above it. It is a good node.` : `${cap(nm(i))}: ${v} is smaller than ${mx}, which sits higher on its path. It is not a good node.`, show(i), [['maxSoFar', inf(mx)], ['good', good], ['good nodes found', found]], i === tr.root ? {} : { ask });
      st[i] = good;
      const m = Math.max(mx, v);
      s(5, v > mx ? `${v} is now the biggest value on this path. Both children will get the limit m = ${m}.` : `The biggest value on this path is still ${m}. Both children will get the limit m = ${m}.`, show(i), [['maxSoFar', inf(mx)], ['m', m], ['good nodes found', found]]);
      const a = count(n.l, m), b = count(n.r, m), tot = good + a + b;
      s(6, `Back at ${nm(i)}: ${good} for itself + ${a} from the left + ${b} from the right. It returns ${tot}.${n.l < 0 && n.r < 0 ? ' A missing child counts 0.' : ''}`, show(i), [['good', good], ['left', a], ['right', b], ['returns', tot]]);
      return tot;
    };
    const res = count(tr.root, -Infinity);
    s(8, `The call on the root returned ${res}. ${res === 1 ? 'Only the root is good.' : `${res} nodes are good: no larger value sits above any of them.`}`, show(-1), [['answer', res]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 103,
  full: {
    text: [
      'You get the root of a binary tree. Return its values grouped by level, one inner list per level, from the top level to the bottom level.',
      'The reading direction changes from level to level:',
      ['The first level, the root, is read from left to right.', 'The second level is read from right to left.', 'The third level is read from left to right again, and so on.'],
      'Only the order inside each list changes. The levels themselves stay in order from top to bottom. For an empty tree, return an empty list.',
    ],
    input: [['root', 'TreeNode or null', ROOT + ' An empty tree is null, written as [].']],
    output: ['number[][]', 'one list of values per level, with alternating direction'],
    limits: ['0 ≤ number of nodes ≤ 2000', '−100 ≤ value of a node ≤ 100'],
    fits: d => isTree(d.lv, 0, 2000, -100, 100),
    notes: [
      'The second level is 9, 20 from left to right. It is read backward, so its list is [20, 9]. The third level is read forward again: [15, 7].',
      'The levels are 1, then 2 and 3, then 4 to 7, then 8. Only the second list is turned around here. The fourth level is also read from right to left, but it has a single value.',
      'The second level has only node 2, so reading it from right to left changes nothing. The third level is read from left to right: [3, 4].',
    ],
  },
  ask: 'Return the values of a binary tree level by level. Read the first level from left to right, the next from right to left, and keep changing direction at every level.',
  signals: ['The answer is grouped by depth: a level order walk.', 'Only the way a level is written changes. The way the tree is walked does not.'],
  hints: ['You already know how to get each level from left to right. What is the smallest change that gives the zigzag?', 'Walk the tree exactly as in a plain level order. Only the values of every second level are written in reverse.', 'Keep a flag that says left to right. For each level, take its values, reverse them if the flag is false, and flip the flag. Always collect the children from left to right.'],
  idea: 'The queue always holds one whole level in left to right order, as in a plain level order walk. The zigzag changes only how a level is written down, so reversing the copied values of every second level is enough. The queue itself is never reversed, so the next level stays in order.',
  steps: ['If the root is missing, return an empty list.', 'Set q to a list with the root, and leftToRight = true.', 'Copy the values of q. Reverse the copy if leftToRight is false.', 'Add the copy to the answer.', 'Build next from the children of every node in q, left child first.', 'Set q = next, flip leftToRight, and repeat while q is not empty.'],
  key: 'Normal level order, but write every second level backwards.',
  recap: ['Put the root in a list: this is the first level, read from left to right.', 'Copy the values of the level: reverse the copy on every second level.', 'Collect the children: always left before right. Only the copy is reversed.', 'Change the direction: and repeat until a level is empty.'],
  cx: 'O(n) time: each node is put into a list once and read once. O(w) extra space, because a list holds at most the widest level, with w nodes.',
  traps: ['Reversing the queue itself. This level comes out right, but its children are then collected in the wrong order.', 'Collecting the right child before the left one. Every level below the root then comes out the wrong way round.', 'Flipping the flag inside the loop over the nodes. A level with two nodes flips it twice, so the next level keeps the old direction.'],
  follow: 'To avoid the reverse, fill an array of the level size from the front or from the back by index. A deque gives the same result.',
  fn: 'zigzagLevelOrder',
  code: [
    'function zigzagLevelOrder(root) {',
    '  if (!root) return [];',
    '  const out = [];',
    '  let q = [root], leftToRight = true;',
    '  while (q.length) {',
    '    const vals = q.map(n => n.val);        // always read left to right',
    '    out.push(leftToRight ? vals : vals.reverse());',
    '    const next = [];',
    '    for (const n of q) {',
    '      if (n.left) next.push(n.left);',
    '      if (n.right) next.push(n.right);',
    '    }',
    '    q = next;',
    '    leftToRight = !leftToRight;            // the next level goes the other way',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(DSA.tree.from(d.lv)),
  presets: [{ lv: [3, 9, 20, null, null, 15, 7] }, { lv: [1, 2, 3, 4, 5, 6, 7, 8] }, { lv: [1, 2, null, 3, 4] }],
  gen: () => ({ lv: Math.random() < 0.08 ? [] : Math.random() < 0.5 ? randLevel(9, 1, 9) : randTree(9, 1, 9) }),
  tests: [[{ lv: [] }, []], [{ lv: [1] }, [[1]]], [{ lv: [3, 9, 20, null, null, 15, 7] }, [[3], [20, 9], [15, 7]]], [{ lv: [1, 2, 3, 4, null, null, 5] }, [[1], [3, 2], [4, 5]]], [{ lv: [1, 2, 3, 4, 5, 6, 7, 8] }, [[1], [3, 2], [4, 5, 6, 7], [8]]]],
  // Slow and independent: a depth-first walk drops each value into the list of its depth, then every second list is turned around.
  brute: d => { const levels = []; const go = (n, depth) => { if (!n) return; (levels[depth] = levels[depth] || []).push(n.val); go(n.left, depth + 1); go(n.right, depth + 1); }; go(DSA.tree.from(d.lv), 0); return levels.map((lvl, i) => (i % 2 ? lvl.slice().reverse() : lvl)); },
  run(d) {
    const tr = buildTree(d.lv), F = [], s = rec(F), out = [], done = new Set(), val = i => tr.nodes[i].v, fmt = a => `[${a.join(', ')}]`;
    let q = tr.root >= 0 ? [tr.root] : [], ltr = true, depth = 0;
    const show = next => [TR('tree', tr, i => (q.includes(i) ? 'on' : next && next.includes(i) ? 'sel' : done.has(i) ? 'pre' : '')), L('q: the current level, always left to right', q.map(val), 'queue'), L('out', out.map(fmt))];
    const vars = () => [['depth', depth], ['leftToRight', ltr]];
    if (!q.length) { s(2, 'The root is null, so there are no levels. Return an empty list.', show(), [], { end: true }); F.res = []; return F; }
    s(4, `q holds the first level: the root ${val(q[0])}. leftToRight is true, so this level is written from left to right.`, show(), vars());
    while (q.length) {
      const vals = q.map(val);
      s(6, `Level ${depth}, read from q: vals = ${fmt(vals)}. This copy is always in left to right order.`, show(), vars().concat([['vals', fmt(vals)]]));
      const ask = { q: `Level ${depth} is ${fmt(vals)}, read from q. How is it written to out?`, right: ltr ? 'As it is, left to right' : 'Reversed, right to left', wrong: [ltr ? 'Reversed, right to left' : 'As it is, left to right'] };
      const written = ltr ? vals : vals.slice().reverse();
      out.push(written); q.forEach(i => done.add(i));
      s(7, ltr ? `leftToRight is true, so ${fmt(written)} goes into out as it is.` : `leftToRight is false, so the copy is reversed: ${fmt(written)} goes into out.${vals.length === 1 ? ' With one value it looks the same.' : ' q itself is not reversed.'}`, show(), vars(), vals.length > 1 ? { ask } : {});
      const next = [];
      for (const i of q) { if (tr.nodes[i].l >= 0) next.push(tr.nodes[i].l); if (tr.nodes[i].r >= 0) next.push(tr.nodes[i].r); }
      s(11, next.length ? `Children of this level, left child first: next = ${fmt(next.map(val))}. They are collected left to right, whatever the direction is.` : 'No node of this level has a child, so next is empty.', show(next), vars());
      q = next; ltr = !ltr; depth++;
      s(14, q.length ? `q = next holds level ${depth}. The level is done, so the flag flips once: leftToRight = ${ltr}.` : `q = next, which is empty. The flag flips to ${ltr}, but no level is left to use it.`, show(), vars());
    }
    s(16, `q is empty, so the loop stops. out has ${out.length} level${out.length === 1 ? '' : 's'}: ${out.map(fmt).join(', ')}.`, show(), [], { end: true });
    F.res = out; return F;
  },
});
})();
