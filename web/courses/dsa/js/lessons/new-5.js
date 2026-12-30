// Full lessons for js/problems/new-5.js: a tree walk with an own stack, and the start of a cycle.
(() => {
// ---------- 94 ----------
const SIX = [1, 2, 3, 4, 5, null, 6];
// The tree with cur (blue), waiting nodes (violet) and written nodes (grey), the stack and the result. All given by value.
const walk = (label, cur, st, res, lv = SIX) => { const t = buildTree(lv), v = i => t.nodes[i].v;
  return [TR(label, t, i => (v(i) === cur ? 'on' : st.includes(v(i)) ? 'sel' : res.includes(v(i)) ? 'pre' : '')), L('st (nodes that wait)', st, 'stack'), L('res', res), G('', [[{ v: cur === null ? 'null' : cur, c: '' }]], { ch: ['cur'] })]; };

DSA.lesson(94, {
  pic: d => [TR('root', buildTree(d.lv), () => '')],
  hand: {
    ask: 'Write the values of this tree in inorder: left subtree, node, right subtree. Which list do you get?',
    why: 'Left of 1 is the subtree 2, 4, 5. In inorder it gives 4, 2, 5. Then comes 1. On the right, 3 has no left child, so 3 comes before 6.',
    wrong: [
      [[1, 2, 4, 5, 3, 6], 'Here each node comes before its left subtree. That order is called preorder.'],
      [[4, 5, 2, 6, 3, 1], 'Here each node comes after both of its subtrees. That order is called postorder. In inorder the node stands between them.'],
      [[4, 2, 1, 5, 3, 6], 'Node 5 is the right child of 2, but it is also in the left subtree of 1. So 5 must come before 1.'],
    ],
  },
  ideas: [
    {
      name: 'Recursion', cx: ['O(n)', 'O(h)'],
      say: 'Write the rule as a function: walk the left side, write the node, walk the right side.',
      code: ['function inorderTraversal(root) {', '  const res = [];', '  const walk = node => {', '    if (!node) return;', '    walk(node.left);', '    res.push(node.val);', '    walk(node.right);', '  };', '  walk(root);', '  return res;', '}'],
      extra: 'It is short, and good for 100 nodes. But each open call uses the call stack, and a chain of 100,000 nodes overflows it. A recursive walk is also hard to pause.',
      but: 'a very deep tree crashes it',
      learn: 'While walk(node.left) runs, the call stack remembers node. Without recursion, we must keep such nodes ourselves.',
    },
    {
      name: 'Pop, write, push', cx: ['O(n)', 'O(h)'],
      say: 'Use a stack of our own. Pop a node and write it. Then push its right child and its left child, so that the left one is on top.',
      code: ['function inorderTraversal(root) {', '  const res = [], st = root ? [root] : [];', '  while (st.length) {', '    const node = st.pop();', '    res.push(node.val);', '    if (node.right) st.push(node.right);', '    if (node.left) st.push(node.left);', '  }', '  return res;', '}'],
      fails: { d: { lv: SIX }, why: 'It visits every node, but in the wrong order. The root leaves the stack first and is written first. Inorder wants its whole left subtree before it.' },
      learn: 'A node may leave the stack only when its left side is written. So push it, go left, and pop it later.',
    },
  ],
  best: { name: 'Go left, pop, go right', cx: ['O(n)', 'O(h)'], tag: 'No recursion' },
  see: () => [
    { note: 'cur is the node we enter next, and it began at the root, 1. The left side of 1 comes first, so 1 cannot be written yet. But we need it later. We put it on the stack st, and cur goes left to 2.', panels: walk('1 waits, cur is on 2', 2, [1], []) },
    { ask: { q: 'We go on in this way until cur is null. Which nodes are on the stack then?', right: '1, 2 and 4', wrong: ['Only 4', '1, 2, 4 and 5'] },
      note: '2 must wait for 4. And 4 is pushed too, although it has no left child: the code finds that out one step later. Node 5 is not there, because we only went left.', panels: walk('cur is null: no way further left', null, [1, 2, 4], []) },
    { ask: { q: 'cur is null, and three nodes wait. Which one can be written now?', right: '4, the top', wrong: ['1, the node that waits longest', '5, because it is next to 4'] },
      note: 'Nothing is left of 4, so no value has to come before it. We pop it into cur and write it. For 1 and 2 this is not true yet: 4 is on the left side of both.', panels: walk('4 is written', 4, [1, 2], [4]) },
    { ask: { q: '4 has no right child, so cur becomes null, and we pop again. Now 2 comes out. Why may we write it?', right: 'Its left side is finished', wrong: ['Its right child 5 is finished', 'It is smaller than 5'] },
      note: 'We left 2 to walk its left side. The nodes of that side were all above 2 on the stack. Now they are gone, so they are written. This is true for every node that comes to the top when cur is null.', panels: walk('2 is written', 2, [1], [4, 2]) },
    { ask: { q: 'Now 2 is written. Its right child is 5, and 1 is on top of the stack. Which value comes next?', right: '5, because it is left of 1 as well', wrong: ['1, because it is on top of the stack', '3, because it is the right child of 1'] },
      note: 'So after a pop we first move cur to the right child. From 5 the same work starts again: push, go left, pop. Node 1 is popped only when cur is null again. And 2 is finished: it never comes back.', panels: walk('cur goes right to 5, and 1 waits', 5, [1], [4, 2]) },
    { ask: { q: '5 and then 1 are written, and cur moves to 3. The stack is empty. Is the walk over?', right: 'No, cur is a node to enter', wrong: ['Yes, nobody waits any more', 'No, 2 must be checked again'] },
      note: 'There are two kinds of open work: a node to enter (cur), and nodes that wait (st). The walk is over only when both are empty. That is why the loop tests cur || st.length.', panels: walk('the stack is empty, but 3 is still open', 3, [], [4, 2, 5, 1]) },
    { ask: { q: '3 and 6 follow in the same way. How often was each node put on the stack in the whole walk?', right: 'Once', wrong: ['Twice: on the way down and on the way back', 'Once for each of its children'] },
      note: 'One push and one pop for each node: that is O(n). The waiting nodes always lie on one way down from the root. So the stack never holds more nodes than the tree has levels: here 3.', panels: walk('cur is null and nobody waits: finished', null, [], [4, 2, 5, 1, 3, 6]) },
  ],
  parts: [
    { name: 'Two kinds of open work', lines: [2, 3], what: 'An empty result, an empty stack, and cur on the root.', why: 'cur is a subtree we have not entered. st holds nodes we passed but did not write.' },
    { name: 'Go left', lines: [4, 8], what: 'Push cur and move to its left child, until there is none.', why: 'Each node must wait until its left side is written.' },
    { name: 'Write the top', lines: [9, 10], what: 'Pop the newest waiting node and write its value.', why: 'Everything that lay above it is written, and that was its left side.' },
    { name: 'Go right', lines: [11, 11], what: 'Move cur to the right child. It may be null.', why: 'If it is null, the inner loop does nothing, and the next pop gives the next node. So no test is needed.' },
    { name: 'Finish', lines: [13, 13], what: 'Return the list.', why: 'No node is left to enter, and none waits.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How long is there work to do?', wrong: ['while (cur) {', 'while (st.length) {'], why: ['After a node without a right child, cur is null. The loop stops, although parents still wait on the stack.', 'The stack is empty at the start. The loop never begins, and the result is always empty.'] },
      { line: 5, q: 'How far do we go left before we pop?', wrong: ['if (cur) {'], why: ['This goes only one step. Then the pop overwrites cur, so a left child that was not pushed is lost.'] },
      { line: 9, q: 'Which waiting node is next?', wrong: ['cur = st.shift();'], why: ['shift takes the oldest node. That is the root, and its left side is not written yet.'] },
      { line: 11, q: 'The node is written. Where do we go?', wrong: ['cur = cur.left;', 'cur = null;'], why: ['The left side is already written. This writes it again, and the right side is never entered.', 'All right subtrees are skipped, so their values are missing.'] },
    ],
  },
  say: [
    'Inorder means left side, node, right side. With recursion, the call stack remembers the nodes that wait.',
    'In a loop I keep them on my own stack. I go left as far as I can and push every node.',
    'Then I pop one. Its left side was above it on the stack, so it is finished, and I can write the node.',
    'After that I go to its right child and do the same. I stop when there is no node to enter and the stack is empty.',
    'Each node is pushed and popped once, so it is O(n) time. The stack needs O(h) space.',
  ],
});

// ---------- 142 ----------
// A list whose last node leads back to index back (-1 = null). ptrs: { name: index }, on: { index: class }.
const list = (label, vals, back, ptrs = {}, on = {}) => CH(label, vals, vals.map((_, i) => (i + 1 < vals.length ? i + 1 : back)), { cls: i => on[i] || '', ptrs: Object.keys(ptrs).map(n => ({ n, i: ptrs[n], c: n === 'slow' ? 'p1' : 'p2' })) });
const five = (label, ptrs, on) => list(label, [5, 8, 6, 9, 7], 2, ptrs, on);
// The walk from the head, one cell per step: the cell holds the index of the node, the number under it is the step.
const steps = (label, slow, fast, on = {}, path = [0, 1, 2, 3, 4, 2, 3]) => A(label, path, { cls: i => on[i] || '', ptrs: [{ n: 'slow', i: slow, c: 'p1' }, { n: 'fast', i: fast, c: 'p2' }] });

DSA.lesson(142, {
  pic: d => [list('the list, with the link of its last node', d.head, d.pos)],
  hand: {
    ask: 'Where does the cycle start? Give the index of the node, counted from 0.',
    why: 'The walk goes over the indexes 0, 1, 2, 3, 4 and then 2 again. Index 2 is the first one that you reach twice.',
    wrong: [
      [6, 'This is the value of the right node. The page shows the index, because values can repeat.'],
      [4, 'This is the last node. The walk turns back there, but the cycle starts at the node it leads to.'],
      [1, 'This is the last node before the cycle. The walk comes here only once.'],
    ],
  },
  ideas: [
    {
      name: 'Remember every node', cx: ['O(n)', 'O(n)'],
      say: 'Walk along the list and put each node into a set. The first node that is already in the set is the start of the cycle.',
      code: ['function detectCycle(head) {', '  const seen = new Set();', '  for (let cur = head; cur; cur = cur.next) {', '    if (seen.has(cur)) return cur;', '    seen.add(cur);', '  }', '  return null;', '}'],
      extra: 'It is right and fast, and a good first answer in an interview. But the set grows to n nodes, and we want O(1) space.',
      learn: 'We know a way to find a cycle without a set: a slow and a fast pointer. Can they also tell us where it starts?',
    },
    {
      name: 'Return the meeting node', cx: ['O(n)', 'O(1)'],
      say: 'Slow takes one step, fast takes two. In a cycle they meet. Return the node where they meet.',
      code: ['function detectCycle(head) {', '  let slow = head, fast = head;', '  while (fast && fast.next) {', '    slow = slow.next;', '    fast = fast.next.next;', '    if (slow === fast) return slow;', '  }', '  return null;', '}'],
      fails: { d: { head: [5, 8, 6, 9, 7], pos: 2 }, why: 'They meet at index 3, one node after the start. The meeting node is in the cycle, but it can be any node of it.' },
      learn: 'The meeting node is not the answer. But we learn a fact there: fast made exactly twice as many steps as slow.',
    },
  ],
  best: { name: 'Meet, then restart one', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'The start is the node with two links coming in: one from index 1, and one from the last node. The ringed nodes are the cycle. Slow and fast both begin on the head. Slow takes one step per move, fast takes two.', panels: [five('the cycle starts at index 2', { slow: 0, fast: 0 }, { 2: 'r2', 3: 'r2', 4: 'r2' })] },
    { note: 'After three moves they meet at index 3. Inside a cycle, fast comes one step closer to slow in each move. So it cannot jump over slow, and they always meet.', panels: [five('they meet, but not at the start', { slow: 3, fast: 3 }, { 2: 'r2', 3: 'sel', 4: 'r2' })] },
    { ask: { q: 'Slow made 3 steps and fast made 6. Fast made 3 steps more, and still both are on the same node. What do we know about these 3 steps?', right: 'They are full laps of the cycle', wrong: ['They are the way from the head to the start', 'They are the way from the meeting node to the start'] },
      note: 'Here is the whole walk. A cell holds the index of a node, and the number under it is the step. Slow is at step 3, fast at step 6, and both cells hold index 3. Between them lies one full lap: 3, 4, 2, and back to 3.', panels: [steps('the walk from the head', 3, 6, { 3: 'sel', 4: 'r2', 5: 'r2', 6: 'sel' })] },
    { ask: { q: 'We put slow back on the head, which is step 0. Fast stays on index 3. How far is fast ahead of slow on the walk now?', right: '3 steps: full laps again', wrong: ['6 steps: that is what fast has walked', '2 steps: as far as the start is from the head'] },
      note: 'Index 3 is also step 3 of the walk, because slow got there in 3 steps. And fast made just as many extra steps as slow made steps. So the lead is always the number we know: full laps.', panels: [steps('slow restarts, and fast is 3 steps ahead', 0, 3, { 0: 'on', 3: 'sel' })] },
    { ask: { q: 'From now on both move one step at a time. When are they on the same node for the first time?', right: 'When slow reaches index 2', wrong: ['When slow reaches index 3', 'Never, because the lead stays 3 steps'] },
      note: 'The lead stays 3 steps, one full lap. Outside the cycle that means two different nodes. But when slow enters the cycle, a node one full lap ahead is the same node. So they meet at the start.', panels: [steps('two moves later both are on index 2', 2, 5, { 2: 'hit', 5: 'hit' }), five('the same moment in the list', { slow: 2, fast: 2 }, { 2: 'hit' })] },
    { ask: { q: 'Example 2 has a cycle of only 2 nodes. They meet when slow has made 4 steps and fast 8. How many laps is fast ahead?', right: '2', wrong: ['1', '4'], show: [list('they meet at index 4', [5, 1, 8, 6, 2], 3, { slow: 4, fast: 4 }, { 3: 'r2', 4: 'sel' })] },
      note: '4 extra steps in a cycle of 2 nodes are 2 laps. It does not matter how many laps it is. Slow now needs 3 steps to index 3. Fast goes 4 → 3 → 4 → 3 in the same time, so they meet there.', panels: [list('slow and fast at the start of the cycle', [5, 1, 8, 6, 2], 3, { slow: 3, fast: 3 }, { 3: 'hit' })] },
    { ask: { q: 'Now the last node leads back to the head, so all 3 nodes are the cycle. Where do slow and fast meet the first time?', right: 'On the head', wrong: ['On the last node', 'On index 1'], show: [list('the whole list is the cycle', [5, 8, 6], 0, { slow: 0, fast: 0 }, { 0: 'r2', 1: 'r2', 2: 'r2' })] },
      note: 'The extra steps are full laps, so here they meet after 3 moves: one lap for slow, two for fast. We set slow to the head, and it is there already. The second loop does not run, and the answer is the head.', panels: [list('slow and fast meet on the head', [5, 8, 6], 0, { slow: 0, fast: 0 }, { 0: 'hit' })] },
  ],
  parts: [
    { name: 'Same start', lines: [2, 2], what: 'Put both pointers on the head.', why: 'Only then has fast made exactly twice as many steps when they meet.' },
    { name: 'Two speeds', lines: [3, 5], what: 'Slow moves one node, fast moves two, as long as fast can.', why: 'Fast is the first to find an end. In a cycle, it catches slow.' },
    { name: 'Meeting and restart', lines: [6, 7], what: 'If both are the same node, put slow back on the head.', why: 'Fast stays, because it is full laps ahead of the head. That is all we need.' },
    { name: 'One speed', lines: [8, 11], what: 'Move both one node until they are the same.', why: 'With equal speed, the lead stays full laps. So they become equal when slow enters the cycle.' },
    { name: 'The start', lines: [12, 12], what: 'Return this node.', why: 'It is the first node of the cycle that slow has reached.' },
    { name: 'No cycle', lines: [15, 15], what: 'The first loop ended, so return null.', why: 'Fast found an end, and a list with a cycle has none.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where do the pointers begin?', wrong: ['let slow = head, fast = head && head.next;'], why: ['Fast then makes one step too many. Its lead is not a number of full laps, so the second loop can run for ever.'] },
      { line: 6, q: 'How do we see that they met?', wrong: ['if (slow.val === fast.val) {'], why: ['Two different nodes can hold the same value. The list 7, 7, 7 has no cycle, but this finds a meeting.'] },
      { line: 7, q: 'They have met. What now?', wrong: ['slow = head.next;', 'return slow;'], why: ['Slow is then one step too far, so the lead of fast is one step short of full laps.', 'This is the meeting node. It is in the cycle, but often it is not the start.'] },
      { line: 10, q: 'How does fast move in the second loop?', wrong: ['fast = fast.next.next;'], why: ['The lead then grows with every move. When slow reaches the start, fast can be on another node.'] },
    ],
  },
  say: [
    'A set of visited nodes finds the start at once, but it needs O(n) space.',
    'So I use a slow and a fast pointer. If fast reaches the end, there is no cycle, and I return null.',
    'If they meet after k steps of slow, fast has made 2k. Both are on the same node, so the k extra steps are full laps.',
    'I put slow back on the head and move both one node at a time. Fast stays full laps ahead, so when slow enters the cycle, they are on the same node.',
    'That node is the start of the cycle. It is O(n) time and O(1) space.',
  ],
});
})();
