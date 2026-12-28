// Full lessons for js/problems/tree-2.js: what one whole level in an array can tell us. Problem 102 teaches the walk itself.
(() => {
// A tree with colours and labels given by node index (level order, missing nodes not counted): { 1: 'on' }, { 1: '@ 0' }.
const tree = (label, lv, cls = {}, lab = {}) => TR(label, buildTree(lv), i => cls[i] || '', i => lab[i] || '');
const all = (c, ...ids) => Object.fromEntries(ids.map(i => [i, c]));

// 637: example 2, with the two arrays and the sum.
const AV = [4, 8, 1, 6, 2, 3];
const avg = (label, cls, q, next, sum, out) => [tree(label, AV, cls), L('q: this level', q, 'queue'), L('next: the level below', next, 'queue'), L('sum', [sum]), L('out', out)];

DSA.lesson(637, {
  hand: {
    ask: 'Work out one average for each level. Which list is right?',
    why: 'The levels are 3, then 9 and 20, then 15 and 7. That gives 3, 29 / 2 = 14.5 and 22 / 2 = 11.',
    wrong: [
      [[3, 14, 11], 'The decimals are cut off here. 29 / 2 is 14.5, and the task wants the exact average.'],
      [[3, 14.5, 5.5], 'This divides the last level by 4, as if 9 had two children of value 0. Missing children do not count.'],
    ],
  },
  ideas: [
    {
      name: 'Collect all values', cx: ['O(n)', 'O(n)'],
      say: 'Walk through the tree and put each value into the list of its level. At the end, work out the average of each list.',
      code: ['function averageOfLevels(root) {', '  const levels = [];', '  const walk = (node, depth) => {', '    if (!node) return;', '    if (depth === levels.length) levels.push([]);', '    levels[depth].push(node.val);', '    walk(node.left, depth + 1);', '    walk(node.right, depth + 1);', '  };', '  walk(root, 0);', '  return levels.map(vals => vals.reduce((a, b) => a + b, 0) / vals.length);', '}'],
      extra: 'It is right and fast. But all n values stay in memory until the end, and an average does not need the single values.',
      learn: 'An average needs only two numbers per level: the sum and the count.',
    },
  ],
  best: { name: 'One level at a time', cx: ['O(n)', 'O(w), w = widest level'] },
  see: () => [
    { note: 'This is example 2. The array q holds one whole level and nothing else. Here that is 8 and 1. So we never have to count nodes: q.length is the count, 2.', panels: avg('q is the second level', all('sel', 1, 2), [8, 1], [], 0, [4]) },
    { ask: { q: 'We add 8 to sum and find its children, 6 and 2. Why do we not push them into q?', right: 'q would then mix two levels', wrong: ['6 and 2 would stand in the wrong order', 'The loop would never reach them'] },
      note: 'A for...of loop also reads what is pushed while it runs. So 6 and 2 would get into this sum, and q.length would not be 2 any more. The children wait in a second array, next.', panels: avg('8 is read, its children wait', { 1: 'on', 2: 'sel', 3: 'r2', 4: 'r2' }, [8, 1], [6, 2], 8, [4]) },
    { note: 'After node 1, the sum is 9 and the level is finished. At the same moment, next is complete too. Now the two arrays have different lengths.', panels: avg('the level is read to its end', { 1: 'sel', 2: 'on', 3: 'r2', 4: 'r2', 5: 'r2' }, [8, 1], [6, 2, 3], 9, [4]) },
    { ask: { q: 'Two things are left to do: write the average, and make next the new q. Does their order matter?', right: 'Yes, the average must be written first', wrong: ['Yes, q must be replaced first', 'No, sum is 9 in both cases'] },
      note: 'The sum 9 belongs to the old q, so we divide by its length: 9 / 2 = 4.5. After q = next the length is 3, and 9 / 3 would give 3. Then the sum and the count come from different levels.', panels: avg('write 9 / 2 while q is still this level', { 1: 'hit', 2: 'hit', 3: 'r2', 4: 'r2', 5: 'r2' }, [8, 1], [6, 2, 3], 9, [4, 4.5]) },
    { ask: { q: 'Node 1 has no right child. What must we do about that on the last level?', right: 'Nothing, it was never pushed', wrong: ['Put a 0 in its place', 'Take 1 away from q.length'] },
      note: 'Only real nodes go into next. So the last level has the length 3, and its average is 11 / 3, about 3.67.', panels: avg('the last level', { 3: 'hit', 4: 'hit', 5: 'hit' }, [6, 2, 3], [], 11, [4, 4.5, '3.67']) },
  ],
  parts: [
    { name: 'First level', lines: [2, 3], what: 'Make the answer list, and put the root into q.', why: 'The root alone is the whole first level. An empty tree gives an empty q, so the loop never starts.' },
    { name: 'Start a level', lines: [4, 6], what: 'Set sum to 0 and next to an empty array.', why: 'Both belong to one level only, so they start new in every round.' },
    { name: 'Read the level', lines: [7, 11], what: 'Add each value to sum, and collect the real children in next.', why: 'One walk over q does both jobs, so each node is read once.' },
    { name: 'Write the average', lines: [12, 12], what: 'Divide the sum by the length of q.', why: 'q has not changed since the start of the round, so its length is still the count of this level.' },
    { name: 'Go down', lines: [13, 15], what: 'Make next the new q. When it is empty, return the answer.', why: 'An empty next means that no node had a child, so there is no level below.' },
  ],
  build: {
    blocks: [[5, 6], [7, 11], [12, 12], [13, 13]],
    tips: [[1, 0, 'The loop uses sum and next before they exist.'], [2, 0, 'The average uses sum before it exists.'], [3, 0, 'q takes over next before next exists.'], [2, 1, 'The average is written before any value was added, so the sum is still 0.'], [3, 1, 'q is replaced by the empty next, so this level is never read.'], [3, 2, 'q is already the level below. The sum is divided by the wrong count.']],
  },
  say: [
    'For an average I need the sum and the count of each level.',
    'I keep exactly one level in an array. Its length is the count, and one loop over it gives the sum.',
    'The same loop collects the children in a second array. I write the average before I swap the arrays.',
    'Every node is read once, so it is O(n) time. The arrays hold at most the widest level, so it is O(w) space.',
  ],
});

// 199: 6 is a visible left child, and 7 is visible in the left half.
const SV = [1, 2, 3, 4, 5, 6, null, null, null, 7];

DSA.lesson(199, {
  hand: {
    ask: 'You stand on the right side of this tree. Which nodes do you see, from top to bottom?',
    why: '1 is alone on its level. 3 stands to the right of 2, and 4 stands to the right of 5.',
    wrong: [
      [[1, 2, 5], 'This is the view from the left side.'],
      [[1, 3, 5, 4], '5 and 4 have different parents, but they stand on the same level. So 4 hides 5.'],
    ],
  },
  ideas: [
    {
      name: 'Follow the right edge', cx: ['O(h), h = levels', 'O(1)'],
      say: 'Start at the root and always step to the right child. If there is none, step to the left child. Write down every node on this way.',
      code: ['function rightSideView(root) {', '  const out = [];', '  let node = root;', '  while (node) {', '    out.push(node.val);', '    node = node.right || node.left;', '  }', '  return out;', '}'],
      fails: { d: { lv: SV }, why: 'The way goes 1, 3, 6 and ends there. But the left part of the tree has one more level. Its node 7 has nothing on its right, so we see it.' },
      learn: 'One path down can end too early. Every level has its own visible node.',
    },
  ],
  best: { name: 'Last node of each level', cx: ['O(n)', 'O(w), w = widest level'] },
  see: () => [
    { ask: { q: 'You look from the right. Which node hides node 7?', right: 'None, because 7 is alone on its level', wrong: ['Node 6, because it stands further right', 'Node 3, because it hides the whole left part'], show: [tree('look at node 7', SV, { 6: 'on' })] },
      note: 'A node can hide only nodes of its own level. So we can answer level by level, and no level cares about the others. The labels show the levels.', panels: [tree('one visible node per level', SV, all('hit', 0, 2, 5, 6), { 0: 'level 0', 2: 'level 1', 5: 'level 2', 6: 'level 3' })] },
    { note: 'Put one level into the array q, from left to right. Then the visible node is the last one in q. On this level it is 3.', panels: [tree('q is level 1', SV, { 1: 'sel', 2: 'hit' }), L('q: this level, left to right', [2, 3], 'queue'), L('out', [1, 3])] },
    { ask: { q: 'The loop now collects the children in next. Why is next in left to right order too?', right: 'q is in order, and left is pushed before right', wrong: ['The values of a tree grow from left to right', 'push puts each node at its place in the level'] },
      note: 'All children of 2 stand to the left of all children of 3. So the order passes from q to next, and from there to every level below.', panels: [tree('the order goes on to the next level', SV, { 1: 'sel', 2: 'sel', 3: 'r2', 4: 'r2', 5: 'r2' }), L('q: this level, left to right', [2, 3], 'queue'), L('next: the level below', [4, 5, 6], 'queue')] },
    { ask: { q: 'Now 4, 5, 6 is the new q. Which node goes into out?', right: '6, a left child', wrong: ['5, the last right child', '4, the first in q'] },
      note: 'It does not matter if a node is a left or a right child. Only its place in the level counts, and 6 is the last.', panels: [tree('q is level 2', SV, { 3: 'sel', 4: 'sel', 5: 'hit' }), L('q: this level, left to right', [4, 5, 6], 'queue'), L('out', [1, 3, 6])] },
    { ask: { q: '5 is hidden by 6. What do we do with 7, the child of 5?', right: 'Push it, it may be visible', wrong: ['Skip it, because its parent is hidden', 'Push it only if it is a right child'] },
      note: 'So we collect the children of all nodes in q, also of the hidden ones. That is how we reach 7, which the right edge missed.', panels: [tree('q is level 3', SV, { 4: 'out', 6: 'hit' }), L('q: this level, left to right', [7], 'queue'), L('out', [1, 3, 6, 7])] },
  ],
  parts: [
    { name: 'First level', lines: [2, 3], what: 'Make the answer list, and put the root into q.', why: 'q always holds one whole level. The root is the first one.' },
    { name: 'Take the visible node', lines: [4, 5], what: 'Add the value of the last node in q to the answer.', why: 'q is ordered from left to right, so nothing on this level stands further right.' },
    { name: 'Collect the level below', lines: [6, 10], what: 'Push the children of every node, left before right.', why: 'Hidden nodes give their children too. The order keeps the rightmost node at the end.' },
    { name: 'Go down', lines: [11, 13], what: 'Make next the new q, and return the answer after the last level.', why: 'Each round adds one value, so the answer has one value per level.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we take the visible node of this level?', wrong: ['out.push(q[0].val);', 'out.push(q.pop().val);'], why: ['The first node of the level is the one you see from the left.', 'pop also removes the node from q. The loop below never reads it, so its children are lost.'] },
      { line: 8, q: 'When does a left child go into next?', wrong: ['if (node.left && !node.right) next.push(node.left);'], why: ['The right child hides the left one, but not the levels below it. A deeper node under the left child would be lost.'] },
      { line: 9, q: 'Where does the right child go?', wrong: ['if (node.right) next.unshift(node.right);', 'if (node.right) next[0] = node.right;'], why: ['unshift puts it at the front. Then the last node in next is no longer the rightmost one.', 'This writes over the node that was at the front, so a whole part of the tree can be lost.'] },
    ],
  },
  say: [
    'From the right I see one node per level: the last one.',
    'Going down the right edge is not enough, because the left part can be deeper.',
    'So I go level by level. I push left before right, so each level is in order and I take its last node.',
    'It takes O(n) time and O(w) space for the widest level.',
    'A depth-first walk works too: go right first, and keep the first value at each new depth.',
  ],
});

// 662: a level with two empty places, a tree that only goes right, and a tree whose left side is empty.
const WD = [1, 2, 3, 4, null, null, 5], RT = [1, null, 2, null, 3, null, 4], SH = [1, null, 2, 3, 4, null, 5, 6];
const row = (label, vals) => A(label, vals, { cls: i => (vals[i] === '–' ? 'out' : 'sel') });

DSA.lesson(662, {
  hand: {
    preset: 1,
    ask: 'Look at the last level, with 6 and 7. How wide is the tree?',
    why: '6 stands in the first place of its level and 7 in the seventh. Both ends and the five empty places between them count: 7.',
    wrong: [
      [8, 'The last level has 8 places. But the place to the right of 7 is empty, and the width ends at the last node.'],
      [5, 'This counts only the empty places between 6 and 7. The two end nodes count as well.'],
    ],
  },
  ideas: [
    {
      name: 'Count the nodes', cx: ['O(n)', 'O(w), w = most nodes on a level'],
      say: 'Go level by level. The width of a level is the number of nodes in the array. Keep the largest one.',
      code: ['function widthOfBinaryTree(root) {', '  let best = 0;', '  let q = root ? [root] : [];', '  while (q.length) {', '    best = Math.max(best, q.length);', '    const next = [];', '    for (const node of q) {', '      if (node.left) next.push(node.left);', '      if (node.right) next.push(node.right);', '    }', '    q = next;', '  }', '  return best;', '}'],
      fails: { d: { lv: [1, 3, 2, 5, 3, null, 9] }, why: 'The last level has three nodes, 5, 3 and 9. But 2 has no left child, and this empty place lies between 3 and 9. It counts too.' },
      learn: 'The width is a distance between two places. It is not a number of nodes.',
    },
    {
      name: 'Fill the gaps', cx: ['O(2^h), h = levels', 'O(2^h)'],
      say: 'Put null into the array for every empty place, also below other empty places. Cut off the nulls at both ends. Then the length is the width.',
      code: ['function widthOfBinaryTree(root) {', '  let best = 0;', '  let q = root ? [root] : [];', '  while (q.length) {', '    best = Math.max(best, q.length);', '    const next = [];', '    for (const node of q) {', '      next.push(node ? node.left : null, node ? node.right : null);', '    }', '    while (next.length && !next[0]) next.shift();', '    while (next.length && !next[next.length - 1]) next.pop();', '    q = next;', '  }', '  return best;', '}'],
      slow: { steps: n => 2 ** n - 1, why: 'Take a tree with only a left edge and a right edge. The steps are all places in the arrays, and they double with each level. The table stops at 31 levels, because the task promises a width below 2³¹.' },
      learn: 'We only use the two ends of a level. So give each node the number of its place, and leave the gaps out.',
    },
  ],
  best: { name: 'Number the places', cx: ['O(n)', 'O(w), w = most nodes on a level'], steps: n => 2 * n },
  sizes: { of: 'levels', n: [5, 15, 31] },
  see: () => [
    { note: 'This is a small tree of our own. Below it you see all four places of the last level, numbered from 0. Places 1 and 2 are empty, but they have numbers too.', panels: [tree('nodes 4 and 5 are the ends', WD, all('sel', 3, 4)), row('all places of the last level', [4, '–', '–', 5])] },
    { ask: { q: 'We want these numbers without drawing the gaps. A node stands at place 5 of its level. At which place is its left child?', right: '10', wrong: ['6', '11'] },
      note: 'Each place before the node has two places below it, empty or not. So at place p, there are 2p places before its children. The left child gets 2p and the right child gets 2p + 1.', panels: [tree('the label is the place in the level', WD, { 2: 'on', 4: 'sel' }, { 0: '0', 1: '0', 2: 'p = 1', 3: '0', 4: '2p + 1 = 3' })] },
    { ask: { q: 'The array q now holds only the pairs 4 @ 0 and 5 @ 3. How wide is this level?', right: '3 − 0 + 1 = 4', wrong: ['3 − 0 = 3', '2, the length of q'] },
      note: 'Last minus first gives the steps from one end to the other. Both ends count, so we add 1. The gap is not in q, but the number 3 knows about it.', panels: [tree('the width comes from the two ends', WD, all('hit', 3, 4), { 3: 'first = 0', 4: 'last = 3' }), L('q: node @ place', ['4 @ 0', '5 @ 3'], 'queue')] },
    { ask: { q: 'This tree goes only to the right. What happens to the place numbers if it has 1000 levels?', right: 'They get too big to be exact', wrong: ['They stay small, with one node per level', 'They grow by 1 per level, up to 999'], show: [tree('only right children', RT)] },
      note: 'The numbers go 0, 1, 3, 7: they about double on each level. After some 50 levels, a JavaScript number cannot hold them exactly. Yet every level here has the width 1.', panels: [tree('the place about doubles', RT, { 3: 'bad' }, { 0: '0', 1: '1', 2: '3', 3: '7' })] },
    { note: 'Here is another tree with an empty left side. Its last level has 5 at place 5 and 6 at place 6, so the width is 2. The places before them are all empty.', panels: [tree('places counted from the left edge', SH, all('sel', 4, 5), { 0: '0', 1: '1', 2: '2', 3: '3', 4: '5', 5: '6' })] },
    { ask: { q: 'Before we go down from 3 and 4, we count them from the first one: 0 and 1, not 2 and 3. What happens to 5 and 6?', right: 'Both of their numbers drop by 4', wrong: ['Their distance is cut in half', 'They get the same number'] },
      note: 'Now 5 gets 2 · 0 + 1 = 1, and 6 gets 2 · 1 = 2. The distance is the same, so the width is still 2. If we take first away on every level, the numbers never get much larger than the width.', panels: [tree('count from the first node: p = pos − first', SH, { 2: 'on', 3: 'on', 4: 'hit', 5: 'hit' }, { 2: 'p = 0', 3: 'p = 1', 4: '1', 5: '2' })] },
  ],
  parts: [
    { name: 'First level', lines: [2, 3], what: 'Put the root into q together with its place, 0.', why: 'From now on each node carries its place with it, so the gaps need no entry.' },
    { name: 'Measure the level', lines: [4, 6], what: 'Read the first and the last place, and keep the largest width.', why: 'q goes from left to right, so the two ends of q are the two ends of the level.' },
    { name: 'Number the children', lines: [7, 12], what: 'Count each place from the first node, then give 2p to the left child and 2p + 1 to the right one.', why: 'Taking first away moves the whole level by the same amount. The distances stay, and the numbers stay small.' },
    { name: 'Go down', lines: [13, 15], what: 'Make next the new q. Return the best width after the last level.', why: 'The widest level can be anywhere, so every level must be measured.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'How wide is this level?', wrong: ['best = Math.max(best, last - first);', 'best = Math.max(best, q.length);'], why: ['This counts the steps between the ends. A level with one node would have the width 0.', 'This counts the nodes. The empty places between them are missing.'] },
      { line: 10, q: 'Which place does the left child get?', wrong: ['if (node.left) next.push([node.left, next.length]);', 'if (node.left) next.push([node.left, p]);'], why: ['next.length counts only the real nodes before it, so the gaps are lost.', 'Each of the p places before the node has two places below it, not one.'] },
      { line: 11, q: 'Which place does the right child get?', wrong: ['if (node.right) next.push([node.right, 2 * p]);', 'if (node.right) next.push([node.right, 2 * p + 2]);'], why: ['That is the place of the left child. Two nodes cannot share a place.', 'That is the first place below the next node. Two children side by side would then look like width 3.'] },
    ],
  },
  say: [
    'Empty places between two nodes count, so the number of nodes is not the width.',
    'I give every node its place in the level. The children of place p are at 2p and 2p + 1.',
    'The width is last minus first plus one. The gaps are inside the numbers, so I never store them.',
    'I count each level from its first node. Without that, the numbers double on every level and get too big in a deep tree.',
    'Each node is handled once: O(n) time, and O(w) space for the level with the most nodes.',
  ],
});

// 117: node 5 has no children, so 7 must reach 8 over it. The label says where next points.
const NX = [1, 2, 3, 4, 5, null, 6, 7, null, null, null, null, 8];
const qi = (label, vals, i) => A(label, vals, { cls: k => (k === i ? 'on' : ''), ptrs: [{ n: 'i', i, c: 'p1' }] });

DSA.lesson(117, {
  hand: {
    ask: 'Follow next on every level and write # at its end. What do you read?',
    why: '1 is alone. 2 points at 3. On the last level 4 points at 5, and 5 points over the gap at 7.',
    wrong: [
      [[1, '#', 2, 3, '#', 4, 5, '#'], 'Here 5 points at null because 7 has another parent. But next looks at the whole level, so 5 must reach 7.'],
      [[1, 2, 3, 4, 5, 7, '#'], 'Here the last node of a level goes on to the level below. It must point at null.'],
    ],
  },
  ideas: [
    {
      name: 'Ask the parent', cx: ['O(n)', 'O(h), h = levels'],
      say: 'At each node, join its left child to its right child. Join its right child to the first child of the parent beside it.',
      code: ['function connect(root) {', '  if (!root) return null;', '  if (root.left) root.left.next = root.right;', '  if (root.right && root.next) {', '    root.right.next = root.next.left || root.next.right;', '  }', '  connect(root.left);', '  connect(root.right);', '  return root;', '}'],
      fails: { d: { lv: [1, 2, 3, 4, null, null, 5] }, why: 'Node 4 is a left child without a right brother, so its next becomes null. But 5 stands further right on the same level, below another parent.' },
      learn: 'The right neighbour can be under any later parent. So look at the level, not at the parent.',
    },
    {
      name: 'One long queue', cx: ['O(n)', 'O(n)'],
      say: 'Put all nodes into one queue, level after level. Neighbours stand side by side there. So join each node to the one after it.',
      code: ['function connect(root) {', '  const q = root ? [root] : [];', '  for (let i = 0; i < q.length; i++) {', '    const node = q[i];', '    if (node.left) q.push(node.left);', '    if (node.right) q.push(node.right);', '    node.next = q[i + 1] || null;', '  }', '  return root;', '}'],
      fails: { d: { lv: [1, 2, 3] }, why: 'The queue is 1, 2, 3. So 1 points at 2, although 2 stands on the level below. Nothing in the queue says that a level ends after 1.' },
      learn: 'The order in the queue is right. Only the end of each level is missing.',
    },
  ],
  best: { name: 'One array per level', cx: ['O(n)', 'O(w), w = widest level'] },
  see: () => [
    { ask: { q: 'Node 5 is the right child of 2. The left child of 3 is missing. Where must 5 point?', right: 'At 6, on the same level', wrong: ['At null, as the last child of 2', 'At 3, the next parent'], show: [tree('a tree of our own', NX, { 4: 'on' })] },
      note: 'The array q holds just this one level: 4, 5, 6. The missing child has no entry. So the node after 5 in the array is also its neighbour in the tree.', panels: [tree('q is one level', NX, { 3: 'sel', 4: 'on', 5: 'sel' }), L('q: this level, left to right', [4, 5, 6], 'queue')] },
    { note: 'The index i walks over q. Each node points at q[i + 1], the node after it. The labels show where next points.', panels: [tree('4 and 5 point to the right', NX, { 3: 'pre', 4: 'on', 5: 'sel' }, { 3: '→ 5', 4: '→ 6' }), qi('q: this level, left to right', [4, 5, 6], 1)] },
    { ask: { q: 'Now i stands on 6, at the end of q. Where does 6 point?', right: 'At null', wrong: ['At 7, which is visited next', 'At 4, the start of the level'] },
      note: 'The end of the array is the end of the level. This is what the long queue could not tell us. So we check i + 1 < q.length first.', panels: [tree('6 is the last of its level', NX, { 3: 'pre', 4: 'pre', 5: 'on' }, { 3: '→ 5', 4: '→ 6', 5: '→ null' }), qi('q: this level, left to right', [4, 5, 6], 2)] },
    { ask: { q: '4 has the left child 7, 5 has no child, and 6 has the right child 8. What do we collect for the level below?', right: '7, 8', wrong: ['7, null, 8', '7, null, null, null, null, 8'] },
      note: 'Only real children go in, so the gap between 7 and 8 is closed without extra work. Take care with the names: the array next is the level below. The pointer node.next is the arrow to the right.', panels: [tree('the children of the whole level', NX, { 3: 'sel', 4: 'sel', 5: 'sel', 6: 'r2', 7: 'r2' }), L('q: this level', [4, 5, 6], 'queue'), L('next: the level below', [7, 8], 'queue')] },
    { note: 'The array next becomes q. 7 points at q[1], which is 8. The parents of 7 and 8 are not even neighbours, but the code did not have to know that.', panels: [tree('7 reaches 8 over the gap', NX, all('hit', 6, 7), { 6: '→ 8', 7: '→ null' }), qi('q: this level, left to right', [7, 8], 0)] },
  ],
  parts: [
    { name: 'First level', lines: [2, 2], what: 'Put the root into q.', why: 'The root is a whole level. If the tree is empty, the loop does not run.' },
    { name: 'Start a level', lines: [3, 4], what: 'Make an empty array for the level below.', why: 'Two arrays keep two levels apart. So the end of q is always the end of a level.' },
    { name: 'Join the neighbour', lines: [5, 7], what: 'Point each node at the one after it in q, or at null for the last one.', why: 'We need the index i here, because a node must know who comes after it.' },
    { name: 'Collect the children', lines: [8, 10], what: 'Push the children that exist, left before right.', why: 'This makes the next level ready to join: in order and without gaps.' },
    { name: 'Go down', lines: [11, 13], what: 'Make next the new q. At the end, return the root.', why: 'The tree was changed in place, so the root is all we give back.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'Where does the next pointer of q[i] go?', wrong: ['node.next = i + 1 < q.length ? q[i + 1] : next[0];', 'node.next = q[(i + 1) % q.length];'], why: ['next[0] is on the level below. The last node of a level must point at null.', 'The last node points back at the first one, so the level becomes a ring without an end.'] },
      { line: 8, q: 'What do we do with the left child?', wrong: ['next.push(node.left);', 'if (node.left && node.right) next.push(node.left);'], why: ['A missing child goes in as null. The next round takes it for a node and stops with an error.', 'A left child without a brother is left out, and its whole part of the tree is never joined.'] },
      { line: 9, q: 'What do we do with the right child?', wrong: ['if (node.right && !node.left) next.push(node.right);', 'if (node.right) next.unshift(node.right);'], why: ['With two children, the right one is left out. The left child then points past its own brother.', 'The right child goes to the front, so the arrows no longer run from left to right.'] },
    ],
  },
  say: [
    'The right neighbour can have a different parent, so I work with levels and not with parents.',
    'I keep one level in an array, from left to right and without gaps. The neighbour of q[i] is q[i + 1].',
    'The last node gets null. That is why I use one array per level and not one long queue.',
    'It takes O(n) time and O(w) space.',
    'For O(1) space, I can walk a finished level by its next pointers and join the level below with a dummy head.',
  ],
});

// 987: 9 on top is bigger than the nodes below it, and 6 and 5 share one place. One record per node: [col, row, val].
const VT = [9, 2, 3, 4, 6, 5, 7], REC = [[0, 0, 9], [-1, 1, 2], [1, 1, 3], [-2, 2, 4], [0, 2, 6], [0, 2, 5], [2, 2, 7]];
const minus = x => String(x).replace('-', '−');
// order: which records, by their place in REC. cls: colour for one record; key: the column of the table that is looked at.
const recs = (label, order, cls = {}, key = -1) => G(label, order.map(k => REC[k].map((v, j) => ({ v: minus(v), c: cls[k] && (key < 0 || key === j) ? cls[k] : '' }))), { ch: ['col', 'row', 'val'] });
const walk = last => ['function verticalTraversal(root) {', '  const cols = new Map();', '  let q = root ? [[root, 0]] : [];', '  while (q.length) {', '    const next = [];', '    for (const [node, col] of q) {', '      if (!cols.has(col)) cols.set(col, []);', '      cols.get(col).push(node.val);', '      if (node.left) next.push([node.left, col - 1]);', '      if (node.right) next.push([node.right, col + 1]);', '    }', '    q = next;', '  }', '  const order = [...cols.keys()].sort((a, b) => a - b);', last, '}'];

DSA.lesson(987, {
  hand: {
    ask: 'Read the tree column by column, from left to right. Which lists do you get?',
    why: '4 and 2 stand alone in the two left columns. Below 1, the nodes 6 and 5 share one place, so the smaller value comes first: 1, 5, 6.',
    wrong: [
      [[[1], [2, 3], [4, 6, 5, 7]], 'These are the levels, read row by row. The task groups by column.'],
      [[[1, 5, 6], [2], [3], [4], [7]], 'The groups are right, but the column of the root is not the first one. We start with the leftmost column.'],
    ],
  },
  ideas: [
    {
      name: 'One list per column', cx: ['O(n log n)', 'O(n)'],
      say: 'Go level by level and carry the column with each node. Put each value into the list of its column. At the end, sort the columns.',
      code: walk('  return order.map(c => cols.get(c));'),
      fails: { d: { lv: [1, 2, 3, 4, 6, 5, 7] }, why: '6 and 5 stand in the same row and the same column. The walk meets 6 first, because it is in the left part. But the smaller value must come first.' },
      learn: 'The walk puts higher rows first. But it does not order two nodes in the same place.',
    },
    {
      name: 'Sort each list', cx: ['O(n log n)', 'O(n)'],
      say: 'The values were in the wrong order. So sort the list of each column before you return it.',
      code: walk('  return order.map(c => cols.get(c).sort((a, b) => a - b));'),
      fails: { d: { lv: [9, 1, null, null, 2] }, why: '9 is the root and 2 stands two rows below it, in the same column. The sort sees only values, so it puts 2 above 9.' },
      learn: 'The value may decide only when column and row are equal. So we must keep the row too.',
    },
  ],
  best: { name: 'Sort by three keys', cx: ['O(n log n)', 'O(n)'] },
  see: () => [
    { ask: { q: 'The root is in column 0. A left step is −1 and a right step is +1. In which column is 6?', right: '0, one step each way', wrong: ['1, it is a right child', '−1, it is in the left part'], show: [tree('example 1, but with 9 as the root', VT, { 4: 'on' })] },
      note: 'Each node gets its place from its parent: one row down, and one column to the side. 6 and 5 come to the same place, column 0 and row 2.', panels: [tree('the label is column, row', VT, all('on', 4, 5), Object.fromEntries(REC.map((r, i) => [i, `${minus(r[0])}, ${r[1]}`])))] },
    { note: 'We write one record per node: column, row and value. The list of records is called cells. Now we can forget the tree, because these three numbers decide the whole order.', panels: [recs('cells, in the order of the walk', [0, 1, 2, 3, 4, 5, 6])] },
    { ask: { q: 'We sort the records. Which number must be compared first?', right: 'col', wrong: ['row', 'val'] },
      note: 'The answer has one list per column. So the column comes first, and all records of one column now stand together. Inside column 0 the order is still open.', panels: [recs('sorted by col only', [3, 1, 0, 4, 5, 2, 6], { 0: 'sel', 4: 'sel', 5: 'sel' })] },
    { ask: { q: '9 and 5 are in the same column. Which one must come first?', right: '9, it stands higher in the tree', wrong: ['5, its value is smaller', 'The task leaves this open'] },
      note: 'Rows 0 and 2 differ, so the row decides and nobody looks at the values. In code: a[0] - b[0] || a[1] - b[1]. When the first difference is 0, || goes on to the next one.', panels: [recs('9 against 5: the row decides', [3, 1, 0, 4, 5, 2, 6], { 0: 'hit', 5: 'on' }, 1)] },
    { ask: { q: 'Now compare 6 and 5. What does the sort do?', right: 'Two differences are 0, so it compares the values', wrong: ['It keeps 6 first, because the walk met it first', 'It stops at the row, because row 2 is equal'] },
      note: 'Only here the third key is used, and 5 moves before 6. That is the rule of the task: the value decides only between nodes in the same place.', panels: [recs('sorted by col, row, val', [3, 1, 0, 5, 4, 2, 6], { 5: 'hit', 4: 'hit' }, 2)] },
    { ask: { q: 'We read the sorted records from top to bottom. When does a new list start?', right: 'When col is not the same as in the record before', wrong: ['When row is smaller than in the record before', 'When val is smaller than in the record before'] },
      note: 'Equal columns stand together, so one look back is enough. The variable lastCol keeps the column of the record before. The row is no sign: from 3 to 7 it grows, but the column changes.', panels: [recs('cut where col changes', [3, 1, 0, 5, 4, 2, 6], { 3: 'sel', 1: 'pre', 0: 'sel', 5: 'sel', 4: 'sel', 2: 'pre', 6: 'sel' }, 0), L('out', ['[4]', '[2]', '[9, 5, 6]', '[3]', '[7]'])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Make the list of records. Put the root into q with column 0, and set row to 0.', why: 'The column travels with each node. The row is the same for a whole level, so one variable is enough.' },
    { name: 'Write the records', lines: [4, 13], what: 'Write column, row and value of each node. Send the children one column left or right.', why: 'After a whole level the row grows by one, so every record gets its correct row.' },
    { name: 'Sort', lines: [14, 14], what: 'Compare the column first, then the row, then the value.', why: 'A later key is used only when all keys before it are equal. This is exactly the rule of the task.' },
    { name: 'Cut into lists', lines: [15, 21], what: 'Start a new list when the column changes, and add each value to the last list.', why: 'This works with negative columns too, because a column is never used as an index.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'What do we write down for each node?', wrong: ['cells.push([row, col, node.val]);'], why: ['The code below takes the first number as the column. Now it is the row, so you get the levels of the tree.'] },
      { line: 14, q: 'In which order do the keys decide?', wrong: ['cells.sort((a, b) => a[0] - b[0] || a[2] - b[2]);', 'cells.sort((a, b) => a[0] - b[0] || a[1] - b[1]);'], why: ['The row is left out. A small value then comes before a larger one that stands above it.', 'Two nodes in the same place stay in the order of the walk, even when the first one is larger.'] },
      { line: 18, q: 'When does a new list start?', wrong: ['if (col !== lastCol) out.push([]);', 'if (lastCol === null) { out.push([]); lastCol = col; }'], why: ['lastCol is never updated and stays null. So every node gets a list of its own.', 'This is true only for the first record. All values end up in one list.'] },
    ],
  },
  say: [
    'Every node has a column and a row, and both follow from its parent.',
    'A list per column is not enough. Two nodes can share a place, and then the smaller value comes first.',
    'Sorting a column by value is wrong too, because a higher row must win. So I keep all three numbers.',
    'I write column, row and value for each node, sort by these keys, and cut the list where the column changes.',
    'The walk is O(n) and the sort is O(n log n). The records take O(n) space.',
  ],
});
})();
