// Full lessons for js/problems/ll-3.js. See section 3d of the dsa-course skill.
(() => {
// A chain in list order. nx: where each node points (index or −1); without it every node points to the next one.
// marks: index -> colour class. ptrs: name -> index, in the order p1, p2, p3.
const chain = (label, vals, marks = {}, ptrs = {}, nx) => CH(label, vals, nx || vals.map((_, i) => (i < vals.length - 1 ? i + 1 : -1)),
  { cls: i => marks[i] || '', ptrs: Object.entries(ptrs).map(([n, i], k) => ({ n, i, c: `p${k + 1}` })) });
const all = (from, to, c) => { const o = {}; for (let i = from; i <= to; i++) o[i] = c; return o; };
const cells = (vals, marks = {}) => vals.map((v, i) => ({ v, c: marks[i] || '' }));

// ---------- 234 ----------
const PAL = [1, 2, 3, 2, 1], TURNED = [1, 2, -1, 2, 3];
DSA.lesson(234, {
  hand: {
    ask: 'Does this list read the same in both directions?',
    why: 'Forward it is 1, 2, 3, 2, 1. Backward it is also 1, 2, 3, 2, 1. So the answer is true.',
    wrong: [[false, 'This comes from the idea that every value needs a partner. The 3 stands in the middle, so it is in the same place in both directions.']],
  },
  ideas: [
    {
      name: 'Copy into an array', cx: ['O(n)', 'O(n)'],
      say: 'A list cannot be read from its end, but an array can. Copy the values and compare them from both ends.',
      code: ['function isPalindrome(head) {', '  const vals = [];', '  for (let p = head; p; p = p.next) vals.push(p.val);', '  let l = 0, r = vals.length - 1;', '  while (l < r) {', '    if (vals[l] !== vals[r]) return false;', '    l++;', '    r--;', '  }', '  return true;', '}'],
      extra: 'It is right and fast. But it copies the whole list only to read it backward, and the task asks for O(1) extra space.',
      learn: 'We need a way to walk from the last node to the first. Turning the links round gives us that without a copy.',
    },
    {
      name: 'Reverse the whole list', cx: ['O(n)', 'O(1)'],
      say: 'Turn all links round. Then walk from the old first node and from the old last node, and compare.',
      code: ['function isPalindrome(head) {', '  let prev = null, cur = head;', '  while (cur) {', '    const next = cur.next;', '    cur.next = prev;', '    prev = cur;', '    cur = next;', '  }', '  let left = head, right = prev;', '  while (left && right) {', '    if (left.val !== right.val) return false;', '    left = left.next;', '    right = right.next;', '  }', '  return true;', '}'],
      fails: { d: { a: [1, 2, 3, 1] }, why: 'The nodes were turned, not copied. The old first node is now the end of the list, so left stops after one step. Only 1 and 1 are compared, and nobody looks at 2 and 3.' },
      learn: 'The left walk needs the old links of the first half. So turn only the second half round.',
    },
  ],
  best: { name: 'Reverse the second half', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'We compare from the outside to the middle. The walk through the first half goes along the arrows. The walk through the second half goes against them. So first we must find where the second half begins.', panels: [chain('first half, middle, second half', PAL, { 0: 'sel', 1: 'sel', 3: 'r2', 4: 'r2' })] },
    { ask: { q: 'We do not know the length. slow and fast start on the first node. slow makes one step while fast makes two. When fast is on the last node, where is slow?', right: 'On the 3', wrong: ['On the first 2', 'On the second 2'] },
      note: 'fast made 4 steps, so slow made 2, which is half of the way. slow now stands on the middle node. We turn the links from here to the end. prev is the last node that we turned, so it starts as null.', panels: [chain('after two rounds', PAL, { 2: 'on' }, { slow: 2, fast: 4 })] },
    { ask: { q: 'prev is null, and the link of the 3 will now point to prev. What must we do before that?', right: 'Save the node after the 3', wrong: ['Cut the link from the first 2 to the 3', 'Move fast back to the first node'] },
      note: 'The link of the 3 was the only way to the rest. The variable next kept that way. Now prev is on the 3, slow is on the second 2, and the same step can be done again.', panels: [chain('the 3 is turned', PAL, { 2: 'pre', 3: 'on' }, { prev: 2, slow: 3 }, [1, 2, -1, 4, -1])] },
    { ask: { q: 'All nodes from the 3 to the end get turned. Where does the first 2 point after that?', right: 'Still to the 3', wrong: ['To null', 'To the second 2'] },
      note: 'Nobody touched the first half. So both walks end at the 3: left goes 1, 2, 3 and right also goes 1, 2, 3. right starts at prev, the old last node.', panels: [chain('two walks that meet', PAL, { 0: 'sel', 1: 'sel', 2: 'pre', 3: 'r2', 4: 'r2' }, { left: 0, right: 4 }, TURNED)] },
    { note: '1 equals 1, and 2 equals 2. Then both pointers stand on the same node, the 3. It is compared with itself, which can never be wrong. After it both are null.', panels: [chain('after two equal pairs', PAL, { 0: 'hit', 1: 'hit', 2: 'on', 3: 'hit', 4: 'hit' }, { left: 2, right: 2 }, TURNED)] },
    { ask: { q: 'This list has an even length. Its second half, from index 2 on, is turned. How many nodes does each walk have?', right: 'left has 3, right has 2', wrong: ['Both have 2', 'left has 2, right has 3'], show: [chain('another list: 1, 2, 2, 1', [1, 2, 2, 1], {}, { left: 0, right: 3 }, [1, 2, -1, 2])] },
      note: 'The node at index 1 still points to index 2. After two pairs right is null, but left stands on index 2. So the loop must ask right. When right is done, every pair was compared.', panels: [chain('after two pairs: right is null', [1, 2, 2, 1], { 0: 'hit', 1: 'hit', 2: 'on', 3: 'hit' }, { left: 2 }, [1, 2, -1, 2])] },
  ],
  parts: [
    { name: 'Find the second half', lines: [2, 6], what: 'Move slow by one and fast by two until fast cannot go on.', why: 'slow then stands on the middle node, or on the first node of the second half when the length is even.' },
    { name: 'Turn it round', lines: [7, 13], what: 'From slow to the end, make each node point to the node before it.', why: 'Now the second half can be read from the last node to the middle.' },
    { name: 'Start at both ends', lines: [14, 14], what: 'left begins at head, right begins at prev.', why: 'When slow became null, prev stayed on the last node it had turned. That is the old last node.' },
    { name: 'Compare the pairs', lines: [15, 19], what: 'Compare two values, then move both pointers one step.', why: 'One different pair is enough for the answer false.' },
    { name: 'No difference', lines: [20, 20], what: 'Return true.', why: 'This line is reached only when all pairs were equal. An empty list has no pairs, so it comes here too.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do slow and fast walk?', wrong: ['while (fast.next && fast.next.next) {'], why: ['In an empty list fast is null, and null.next stops with an error. With an even length, slow also stops one node too early.'] },
      { line: 12, q: 'How do we go to the next node of the second half?', wrong: ['slow = slow.next;'], why: ['This link was just turned, so it leads back. For the first node it is null, and the loop ends after one node.'] },
      { line: 15, q: 'When are all pairs compared?', wrong: ['while (left) {'], why: ['With an even length, left has one node more. Then right is already null, and right.val stops with an error.'] },
      { line: 16, q: 'When is the list no palindrome?', wrong: ['if (left !== right) return false;'], why: ['This asks if both are the same node. Two different nodes with the value 1 are never the same node.'] },
    ],
  },
  say: [
    'I must compare the first half with the second half read backward, but the links lead only forward.',
    'Copying the values into an array works, with O(n) extra space.',
    'To save the space, I find the middle with a slow and a fast pointer and reverse the second half in place.',
    'Then I walk from both ends and compare values, until the reversed half has no more nodes.',
    'That is O(n) time and O(1) space. If the caller still needs the list, I reverse the second half back.',
  ],
});

// ---------- 143 ----------
const FIVE = [1, 2, 3, 4, 5];
DSA.lesson(143, {
  hand: {
    ask: 'Take the nodes from the two ends in turn, and begin with the first one. Which list do you get?',
    why: 'First node 1, last node 5, second node 2, second to last node 4. The 3 is left, so it comes last.',
    wrong: [
      [[1, 4, 2, 5, 3], 'Here the second half is taken from its front: 4, then 5. It must be taken from the end of the list: 5, then 4.'],
      [[1, 5, 2, 3, 4], 'Here only the last node moved. The taking in turn goes on until no node is left.'],
      [[5, 1, 4, 2, 3], 'This begins with the last node. The first node must stay the first.'],
    ],
  },
  ideas: [
    {
      name: 'Fetch the last node', cx: ['O(n²)', 'O(1)'],
      say: 'Stand on the first node. Walk to the last node, take it out and put it behind the first. Then do the same from the second node.',
      code: ['function reorderList(head) {', '  let cur = head;', '  while (cur.next && cur.next.next) {', '    let before = cur;', '    while (before.next.next) before = before.next;', '    const last = before.next;', '    before.next = null;', '    last.next = cur.next;', '    cur.next = last;', '    cur = last.next;', '  }', '  return head;', '}'],
      slow: { steps: n => Math.round(n * n / 4), why: 'For each node that we fetch, we walk through all the nodes in between again.' },
      learn: 'We need the last node, then the one before it, and so on. One preparation should give us all of them in this order.',
    },
    {
      name: 'Nodes in an array', cx: ['O(n)', 'O(n)'],
      say: 'Put all nodes into an array. Now two indexes can take a node from the left and a node from the right in turn.',
      code: ['function reorderList(head) {', '  const nodes = [];', '  for (let p = head; p; p = p.next) nodes.push(p);', '  let l = 0, r = nodes.length - 1;', '  while (l < r) {', '    nodes[l].next = nodes[r];', '    l++;', '    nodes[r].next = nodes[l];', '    r--;', '  }', '  nodes[l].next = null;', '  return head;', '}'],
      extra: 'It is right and fast. But the array holds every node, and the task asks for O(1) extra space.',
      learn: 'The left index only goes forward, and links can do that. Only the second half is needed backward.',
    },
  ],
  best: { name: 'Cut, reverse, weave', cx: ['O(n)', 'O(1)'], steps: n => Math.round(1.5 * n) },
  sizes: { of: 'nodes', n: [10, 1000, 50000] },
  see: () => [
    { note: 'Look at the answer below. One colour is 1, 2, 3: the first half in its old order. The other colour is 5, 4: the second half backward. So we need two lists, and then we take from them in turn.', panels: [chain('the list', FIVE, { ...all(0, 2, 'sel'), 3: 'r2', 4: 'r2' }), chain('the answer', [1, 5, 2, 4, 3], { 0: 'sel', 1: 'r2', 2: 'sel', 3: 'r2', 4: 'sel' })] },
    { ask: { q: 'The second half begins with the 4. But we want the pointer slow to stop on the 3. Why one node earlier?', right: 'The link that leaves the 3 must be cut', wrong: ['The 3 must be turned round with the second half', 'From the 4 we could not reach the 5'] },
      note: 'slow makes one step while fast makes two. fast stops when it cannot make two more steps. Then slow is on the last node of the first half. We keep slow.next, the 4, in cur, and then cut.', panels: [chain('slow found the end of the first half', FIVE, { 2: 'on' }, { slow: 2, fast: 4 })] },
    { ask: { q: 'Say we forget the cut, so the 3 keeps its link to the 4. In the answer the 4 must point to the 3. What do we get?', right: 'A list that never ends: 4, 3, 4, 3, …', wrong: ['The right list, because the 3 comes last', 'A list that ends at the 4, so the 3 is lost'] },
      note: 'The 3 will be the last node, so its next must be null. We write that null now, and it does two jobs: it cuts the list and it ends the answer.', panels: [chain('first half', [1, 2, 3], all(0, 2, 'sel')), chain('second half', [4, 5], all(0, 1, 'r2'), { cur: 0 })] },
    { note: 'Now turn the links of the second half, one node at a time. prev is always the last node that we turned, so at the end it is the 5. Now we have two lists that can both be read forward: a starts at the 1, b starts at the 5.', panels: [chain('first half', [1, 2, 3], all(0, 2, 'sel'), { a: 0 }), chain('second half, turned', [5, 4], all(0, 1, 'r2'), { b: 0 })] },
    { ask: { q: 'We make the 1 point to the 5, and then the 5 point to the 2. Which nodes must be saved before that?', right: 'The 2 and the 4', wrong: ['Only the 2', 'Only the 4'] },
      note: 'Both links are overwritten. The 1 was the only way to the 2, and the 5 was the only way to the 4. So an keeps the 2 and bn keeps the 4. Then a and b move to them.', panels: [chain('after one round', [1, 5, 2, 3], { 0: 'hit', 1: 'hit', 2: 'sel', 3: 'sel' }, { a: 2 }), chain('what is left of the second half', [4], { 0: 'r2' }, { b: 0 })] },
    { ask: { q: 'The next round puts the 4 between the 2 and the 3. Then b is null and a stands on the 3. What is still to do?', right: 'Nothing', wrong: ['Link the 4 to the 3', 'Set the next of the 3 to null'] },
      note: 'The round itself linked the 4 to the 3, and the cut gave the 3 its null. The first half has the same number of nodes or one more, so b always ends first. The loop asks b.', panels: [chain('after two rounds: b is null', [1, 5, 2, 4, 3], all(0, 4, 'hit'), { a: 4 })] },
  ],
  parts: [
    { name: 'Find the end of half one', lines: [2, 6], what: 'Move slow by one and fast by two while fast can make two steps.', why: 'With 5 nodes slow stops on the third one, with 4 nodes on the second one.' },
    { name: 'Cut', lines: [7, 8], what: 'Keep the first node of the second half in cur. Then end the first half with null.', why: 'The order matters: after the cut, slow.next no longer leads to the second half.' },
    { name: 'Reverse half two', lines: [9, 14], what: 'Make each node of the second half point to the node before it.', why: 'The old last node becomes the front, so the nodes come in the order we need.' },
    { name: 'Weave', lines: [15, 22], what: 'Save both next nodes. Link a to b, and b to the saved node of the first half. Then move on.', why: 'Each round uses one node of each half, and each node gets its final link.' },
    { name: 'Answer', lines: [23, 23], what: 'Return head.', why: 'The first node never changed its place.' },
  ],
  build: {
    gaps: [
      { line: 8, q: 'How do we cut the list after slow?', wrong: ['slow = null;'], why: ['This only empties the variable. The link inside the node stays, and the answer goes round in a loop.'] },
      { line: 15, q: 'Where do the two walks begin?', wrong: ['let a = head, b = slow.next;'], why: ['slow.next is null since the cut. So b is null, nothing is woven, and half of the nodes are lost.'] },
      { line: 16, q: 'How long do we weave?', wrong: ['while (a) {'], why: ['With an odd length, a still has the middle node when b is null. Reading b.next then stops with an error.'] },
      { line: 19, q: 'Where does the node b point now?', wrong: ['b.next = a.next;', 'b.next = bn;'], why: ['The line before has just set a.next to b. So the node would point to itself.', 'Then b keeps its old link, and the list never comes back to the first half.'] },
    ],
  },
  say: [
    'The answer takes one node from the front and one from the back in turn. Finding the last node each time would be O(n²).',
    'I see that the answer is the first half mixed with the second half in reverse order.',
    'So I find the middle with slow and fast, cut the list there, and reverse the second half.',
    'Then I weave: I save both next nodes, link one node from each half, and stop when the reversed half is empty.',
    'Every walk covers at most the list once, so it is O(n) time, and only links change, so O(1) space.',
  ],
});

// ---------- 2130 ----------
const TW = [4, 2, 6, 3, 9, 1];
DSA.lesson(2130, {
  hand: {
    ask: 'The first and the last node are twins, the second and the second to last, and so on. What is the largest sum of two twins?',
    why: 'The pairs are 4 + 1 = 5, 2 + 9 = 11 and 6 + 3 = 9. The largest sum is 11.',
    wrong: [
      [15, 'This is 6 + 9, the two largest values. But they are not twins: the twin of 6 is 3, and the twin of 9 is 2.'],
      [12, 'This is 3 + 9, two neighbours. Twins have the same distance from the two ends.'],
    ],
  },
  ideas: [
    {
      name: 'Copy into an array', cx: ['O(n)', 'O(n)'],
      say: 'With an array we can reach the twin by its index: the twin of i stands at n − 1 − i.',
      code: ['function pairSum(head) {', '  const vals = [];', '  for (let p = head; p; p = p.next) vals.push(p.val);', '  let best = 0;', '  for (let i = 0; i < vals.length / 2; i++) {', '    best = Math.max(best, vals[i] + vals[vals.length - 1 - i]);', '  }', '  return best;', '}'],
      extra: 'It is right and fast. But it copies all n values, although only the twin of one node is needed at a time.',
      learn: 'While one walk goes forward, the other must go backward. Only one half has to be kept for that.',
    },
    {
      name: 'Stack of the first half', cx: ['O(n)', 'O(n)'],
      say: 'Push the first half on a stack. Then walk through the second half. The stack gives the last pushed value first, and that is always the twin.',
      code: ['function pairSum(head) {', '  const stack = [];', '  let slow = head, fast = head;', '  while (fast && fast.next) {', '    stack.push(slow.val);', '    slow = slow.next;', '    fast = fast.next.next;', '  }', '  let best = 0;', '  while (slow) {', '    best = Math.max(best, stack.pop() + slow.val);', '    slow = slow.next;', '  }', '  return best;', '}'],
      extra: 'It is right and does not change the list. But the stack still holds n / 2 values.',
      learn: 'The stack has one job: it turns half of the values round. The links of the nodes can do this without extra space.',
    },
  ],
  best: { name: 'Reverse the second half', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'Nodes with the same colour are twins. In every pair, one node stands in the first half and the other in the second half.', panels: [chain('three pairs of twins', TW, { 0: 'on', 1: 'sel', 2: 'r2', 3: 'r2', 4: 'sel', 5: 'on' })] },
    { ask: { q: 'One pointer reads the first half in order: 4, 2, 6. In which order must a second pointer read the other half?', right: '1, 9, 3', wrong: ['3, 9, 1', '9, 3, 1'] },
      note: 'This is the second half from its end to its start. The links lead the other way. If we turn them round, two pointers can walk side by side and always stand on twins.', panels: [G('twins stand above each other', [cells([4, 2, 6], { 0: 'on', 1: 'sel', 2: 'r2' }), cells([1, 9, 3], { 0: 'on', 1: 'sel', 2: 'r2' })], { rh: ['first half', 'twin'] })] },
    { ask: { q: 'To find the second half, slow makes one step while fast makes two. Both start on the 4. After three rounds, where is slow?', right: 'On the 3', wrong: ['On the 6', 'On the 9'], show: [chain('both start here', TW, {}, { slow: 0, fast: 0 })] },
      note: 'fast made six steps, so it has left the list and is null. slow made three steps. The number of nodes n is always even, so slow made n / 2 steps and stands on the first node of the second half. From here we turn the links. prev will be the last turned node.', panels: [chain('fast is null', TW, { 3: 'on' }, { slow: 3 })] },
    { ask: { q: 'We turn the link of the 3 first, then the link of the 9. After that, no link leads to the 1. How do we still get there?', right: 'We saved the 1 before we turned the 9', wrong: ['We walk from head to the end again', 'We go back to the 3 and follow its link'] },
      note: 'Each round first saves the next node, then turns the link, then moves on. Here prev is on the 9 and slow is on the 1, so one round is left.', panels: [chain('the 3 and the 9 are turned', TW, { 3: 'pre', 4: 'pre', 5: 'on' }, { prev: 4, slow: 5 }, [1, 2, 3, -1, 3, -1])] },
    { note: 'Now right starts at the 1, where prev stopped, and left starts at the 4. They stand on twins, and after each step they are on twins again. The first pair gives 5, the second gives 11, so best is 11 now.', panels: [chain('second pair: 2 + 9 = 11', TW, { 0: 'pre', 1: 'hit', 4: 'hit', 5: 'pre' }, { left: 1, right: 4 }, [1, 2, 3, -1, 3, 4])] },
    { ask: { q: 'best is 11 now. When may the loop stop?', right: 'When right is null', wrong: ['When a sum is smaller than best', 'When left is null'] },
      note: 'The values have no order, so a small sum says nothing about the pairs after it. We must add every pair. After the last one, right is null. But left is on the 3, because the 6 still points there. So the loop asks right.', panels: [chain('right is null, all pairs are done', TW, { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'on', 4: 'pre', 5: 'pre' }, { left: 3 }, [1, 2, 3, -1, 3, 4])] },
  ],
  parts: [
    { name: 'Find the second half', lines: [2, 6], what: 'Move slow by one and fast by two until fast is null.', why: 'The length is even, so slow stops exactly on the first node of the second half.' },
    { name: 'Turn it round', lines: [7, 13], what: 'From slow to the end, make each node point to the node before it.', why: 'Now a pointer can start on the last node and go toward the middle.' },
    { name: 'Start on twins', lines: [14, 14], what: 'left begins at the first node, right at the old last node.', why: 'All values are at least 1, so 0 is a safe start for best.' },
    { name: 'Add each pair', lines: [15, 19], what: 'Compare the sum of the two values with best, then move both pointers.', why: 'One step away from both ends leads from one pair of twins to the next.' },
    { name: 'Answer', lines: [20, 20], what: 'Return best.', why: 'The loop saw each pair exactly once.' },
  ],
  build: {
    gaps: [
      { line: 10, q: 'Where does the node slow point now?', wrong: ['slow.next = next;'], why: ['This is its old link, so nothing is turned. right starts on the last node, and after one pair there is no way on.'] },
      { line: 14, q: 'Where do the two walks begin?', wrong: ['let best = 0, left = head, right = slow;'], why: ['slow has left the list and is null. The loop never runs, and the answer is 0.'] },
      { line: 15, q: 'When are all pairs added?', wrong: ['while (left) {'], why: ['left still goes from the first half to one node more. Then right is null, and right.val stops with an error.'] },
      { line: 16, q: 'What do we do with one pair?', wrong: ['best = left.val + right.val;', 'best = Math.max(best, left.val + left.next.val);'], why: ['Each pair overwrites the one before it. At the end best holds only the innermost pair.', 'This adds a node and its neighbour. The twin of left is the node at right.'] },
    ],
  },
  say: [
    'Twins stand at the same distance from the two ends, so I must read the first half forward and the second half backward.',
    'An array or a stack can do that, but both need O(n) space.',
    'Instead I find the middle with slow and fast pointers and reverse the second half in place.',
    'Then I walk from both ends at the same time, add each pair and keep the largest sum. That is O(n) time and O(1) space.',
  ],
});

// ---------- 148 ----------
// Rows of the halving picture: 4 columns, neighbours with the same colour are one piece.
const pieces = (label, rows, rh) => G(label, rows.map(([vals, cls]) => vals.map((v, i) => ({ v, c: cls[i] }))), { rh });
DSA.lesson(148, {
  hand: {
    preset: 1,
    ask: 'Sort this list from small to large. What is the result?',
    why: 'The 1 is the smallest, so it comes first. The value 3 stands in two nodes, and both stay.',
    wrong: [
      [[1, 3], 'One node with the value 3 is missing. Sorting changes the order, but it never removes a node.'],
      [[3, 3, 1], 'This goes from large to small. The task asks for small to large.'],
    ],
  },
  ideas: [
    {
      name: 'Sort in an array', cx: ['O(n log n)', 'O(n)'],
      say: 'Put the nodes into an array, use the built-in sort, and link the nodes again in the new order.',
      code: ['function sortList(head) {', '  const nodes = [];', '  for (let p = head; p; p = p.next) nodes.push(p);', '  nodes.sort((x, y) => x.val - y.val);', '  nodes.forEach((node, i) => { node.next = nodes[i + 1] || null; });', '  return nodes[0] || null;', '}'],
      extra: 'It is fast enough. But it needs an array as long as the list, and the sort itself is hidden. The interviewer wants to see you sort with the links.',
      learn: 'We work with links only. So we can go forward and change a link, but we cannot jump to an index.',
    },
    {
      name: 'Insert one by one', cx: ['O(n²)', 'O(1)'],
      say: 'Build a second, sorted list. Take the nodes one by one. For each one, walk from the front to its place and link it in.',
      code: ['function sortList(head) {', '  const dummy = { next: null };       // stands before the sorted list', '  while (head) {', '    const node = head;', '    head = head.next;', '    let p = dummy;', '    while (p.next && p.next.val <= node.val) p = p.next;', '    node.next = p.next;', '    p.next = node;', '  }', '  return dummy.next;', '}'],
      slow: { steps: n => n * n / 2, why: 'The walk to the right place gets longer with every node. When the list is already sorted, each new node walks to the very end.' },
      learn: 'One long walk places only one node. We need a way in which each comparison places a node.',
    },
  ],
  best: { name: 'Merge sort', cx: ['O(n log n)', 'O(log n)'], steps: n => Math.round(n * Math.log2(n)) },
  sizes: { of: 'nodes', n: [10, 1000, 50000] },
  see: () => [
    { ask: { q: 'Say we already have two sorted lists, a and b. Where can the smallest node of all stand?', right: 'Only at the front of a or b', wrong: ['Always at the front of a', 'Anywhere, so we must walk through both'], show: [chain('a, sorted', [2, 4], all(0, 1, 'sel')), chain('b, sorted', [1, 3], all(0, 1, 'r2'))] },
      note: 'One comparison, 2 with 1, places one node: the 1. This step is called a merge. The new list begins with D, a dummy node, so that even the first link has a node before it. tail is the last node of the new list.', panels: [chain('merged so far', ['D', 1], { 0: 'pre', 1: 'hit' }, { tail: 1 }), chain('a', [2, 4], { 0: 'on', 1: 'sel' }), chain('b', [3], { 0: 'on' })] },
    { ask: { q: 'The next steps take the 2 and the 3. Now b is empty, and a still holds the 4. What do we do with the rest of a?', right: 'Link it behind tail as it is', wrong: ['Compare it with the merged nodes', 'Sort it, then link it node by node'] },
      note: 'The rest is sorted, and nothing in it is smaller than the merged nodes. So one link is enough, even for a long rest. Merging is cheap, but it needs two sorted halves. Where do they come from?', panels: [chain('merged', ['D', 1, 2, 3, 4], { 0: 'pre', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'on' }, { tail: 3 })] },
    { ask: { q: 'Which list is always sorted, without any work?', right: 'A list with one node', wrong: ['A list with two nodes', 'Half of a list'] },
      note: 'So we cut the list in half, and cut the halves again, until each piece has one node. Now every piece is sorted. From here we merge the pieces again, two at a time.', panels: [pieces('one row is one round of cuts', [[[4, 2, 1, 3], ['sel', 'sel', 'sel', 'sel']], [[4, 2, 1, 3], ['sel', 'sel', 'r2', 'r2']], [[4, 2, 1, 3], ['sel', 'r2', 'sel', 'r2']]], ['1 piece', '2 pieces', '4 pieces'])] },
    { ask: { q: 'To find the middle, slow makes one step while fast makes two. Then we cut behind slow. The piece is 4 → 2. Where must slow stop?', right: 'On the 4', wrong: ['On the 2', 'Behind the 2, on null'], show: [chain('a piece with two nodes', [4, 2])] },
      note: 'If fast also began on the 4, slow would move to the 2. The cut behind the 2 cuts nothing: the first half is 4 → 2 again, for ever. So fast begins one node ahead, and slow stays on the 4.', panels: [chain('fast starts one node ahead', [4, 2], { 0: 'on' }, { slow: 0, fast: 1 }), chain('first half', [4], { 0: 'sel' }), chain('second half', [2], { 0: 'r2' })] },
    { ask: { q: 'sortList(4 → 2 → 1 → 3) first calls itself for its first half. Which call is the first one that merges two lists?', right: 'sortList(4 → 2)', wrong: ['sortList(4 → 2 → 1 → 3)', 'sortList(1 → 3)'] },
      note: 'The long call must wait for its halves. The call for 4 → 2 gets back 4 and 2, each with one node. It merges them and gives back 2 → 4. Then 1 → 3 is sorted in the same way.', panels: [L('open calls', ['sortList(4 → 2 → 1 → 3)', 'sortList(4 → 2)'], 'stack'), chain('what the top call gives back', [2, 4], all(0, 1, 'hit'))] },
    { note: 'Each round of merges handles every node once: n steps. The length of the pieces doubles each time, from 1 to 2 to 4, so there are only log n rounds. Together that is n log n. Even 50,000 nodes need only 16 rounds.', panels: [pieces('the merges, from top to bottom', [[[4, 2, 1, 3], ['sel', 'r2', 'sel', 'r2']], [[2, 4, 1, 3], ['sel', 'sel', 'r2', 'r2']], [[1, 2, 3, 4], ['hit', 'hit', 'hit', 'hit']]], ['4 pieces', '2 pieces', '1 piece'])] },
  ],
  parts: [
    { name: 'Stop', lines: [2, 2], what: 'Give back a list of 0 or 1 node as it is.', why: 'It is sorted already, and it cannot be cut into two smaller lists.' },
    { name: 'Find the middle', lines: [3, 7], what: 'Move slow by one and fast by two. fast starts one node ahead.', why: 'So slow stops on the last node of the first half, also when there are only two nodes.' },
    { name: 'Cut', lines: [8, 9], what: 'Keep the start of the second half in mid. Then end the first half with null.', why: 'Without the null, the first half would still run on into the second.' },
    { name: 'Sort both, then merge', lines: [10, 10], what: 'Call sortList for each half and merge the two results.', why: 'Both halves are shorter than the list, so the calls always reach one node.' },
    { name: 'Start the merge', lines: [12, 14], what: 'Make a dummy node and let tail stand on it.', why: 'The first real node can now be linked like all others, without a special case.' },
    { name: 'Take the smaller front', lines: [15, 19], what: 'Link the smaller of the two front nodes behind tail, and move on in that list.', why: 'When the fronts are equal we take a, so equal nodes keep their old order.' },
    { name: 'Link the rest', lines: [20, 21], what: 'Link the list that still has nodes. Return the node behind the dummy.', why: 'The loop ends when one list is empty. The other one is sorted and only needs one link.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Where do slow and fast start?', wrong: ['let slow = head, fast = head;'], why: ['With two nodes slow then ends on the last one. The first half is the whole list again, and the calls never end.'] },
      { line: 9, q: 'How do we cut the list?', wrong: ['slow = null;'], why: ['This only empties the variable. The first half still holds all nodes, so the calls never end.'] },
      { line: 10, q: 'What do we merge?', wrong: ['return merge(head, mid);'], why: ['These halves are cut but not sorted. The merge looks only at the fronts, so it needs sorted lists.'] },
      { line: 20, q: 'One list is empty. What do we do with the other?', wrong: ['tail.next = null;', 'tail.next = a;'], why: ['The nodes that are left in the other list are lost.', 'When a is the empty one, the nodes left in b are lost.'] },
    ],
  },
  say: [
    'A list has no index, so I choose merge sort. A merge only looks at the front nodes and changes links.',
    'I find the middle with slow and fast, cut the list there, sort both halves with the same function, and merge them.',
    'fast starts one node ahead. Otherwise a list of two nodes would never get smaller.',
    'There are log n levels, and each one merges n nodes, so the time is O(n log n).',
    'The recursion needs O(log n) space. With loops from the bottom up it could be O(1).',
  ],
});

// ---------- 138 ----------
const RV = [7, 13, 11, 10], CP = ['7′', '13′', '11′', '10′'];
// The originals with their random links as a table: one column per node.
const originals = (label, vals, rnd, marks = {}, rm = {}) => G(label, [cells(vals, marks), cells(rnd.map(x => (x === null ? 'null' : '#' + x)), rm)], { rh: ['value', 'random'], ch: vals.map((_, i) => '#' + i) });
const mapPic = (label, keys, vals, km = {}, vm = {}) => G(label, [cells(keys, km), cells(vals, vm)], { rh: ['original', 'its copy'] });
DSA.lesson(138, {
  pic: d => [originals('the list: # is the index of a node', d.a, d.rnd)],
  hand: {
    ask: 'Each node is written as [value, index of random]. What does the right copy look like?',
    why: 'The copy has the same pattern. The random of 13 leads to index 0, that of 11 to index 3 and that of 10 to index 1. The 7 has none.',
    wrong: [
      [[[7, null], [13, 7], [11, 10], [10, 13]], 'Here random is written as the value of the other node. Values can repeat, so the index is used.'],
      [[[7, null], [13, 0], [11, null], [10, 1]], 'The random of 11 leads forward to index 3. A random link can go in both directions, so it must be copied too.'],
    ],
  },
  ideas: [
    {
      name: 'Copy the links too', cx: ['O(n)', 'O(1)'],
      say: 'Walk along the list. For each node make a new one, and take over its value and its random link.',
      code: ['function copyRandomList(head) {', '  const dummy = { next: null };', '  let tail = dummy;', '  for (let cur = head; cur; cur = cur.next) {', '    tail.next = { val: cur.val, next: null, random: cur.random };', '    tail = tail.next;', '  }', '  return dummy.next;', '}'],
      fails: { d: { a: [7, 13], rnd: [null, 0] }, why: 'The random of the old 13 leads to the old 7. We copied this link, so the new 13 also leads to the old 7. A link of a copy must lead to a copy.' },
      learn: 'For every original that a random link leads to, we must find the copy of that node.',
    },
    {
      name: 'Find it by counting', cx: ['O(n²)', 'O(1)'],
      say: 'First copy the list without random. Then, for each random link, walk through both lists side by side until the first walk reaches the target.',
      code: ['function copyRandomList(head) {', '  const dummy = { next: null };', '  let tail = dummy;', '  for (let cur = head; cur; cur = cur.next) {', '    tail.next = { val: cur.val, next: null, random: null };', '    tail = tail.next;', '  }', '  let copy = dummy.next;', '  for (let cur = head; cur; cur = cur.next) {', '    if (cur.random) {', '      let p = head, q = dummy.next;', '      while (p !== cur.random) { p = p.next; q = q.next; }', '      copy.random = q;', '    }', '    copy = copy.next;', '  }', '  return dummy.next;', '}'],
      slow: { steps: n => n * n, why: 'Each random link starts a new walk from the head. In the worst case it goes through the whole list.' },
      learn: 'All these walks answer one question: which copy belongs to this original? Write the answer down once, when the copy is made.',
    },
  ],
  best: { name: 'Map to the copies', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'nodes', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'We make the copies in list order and are now at the 11. Its random leads to #3, the 10. Why can we not set the random of the new 11 yet?', right: 'The copy of the 10 does not exist yet', wrong: ['The 10 has a random link of its own', 'The new 11 has no next link yet'], show: [originals('the list, we are at the 11', RV, [null, 0, 3, 1], { 2: 'on' }, { 2: 'on' })] },
      note: 'A random link can lead forward to a node that we have not copied. So we use two walks. The first walk makes all copies, without links. The second walk sets the links. We write 7′ for the copy of 7.', panels: [chain('originals', RV, { 2: 'on', 3: 'bad' }, { cur: 2 }), G('copies so far', [cells([...CP.slice(0, 3), '?'], { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'bad' })])] },
    { ask: { q: 'The first walk stores which copy belongs to which original, in a map. In this list all values are 3. What must the key be?', right: 'The original node itself', wrong: ['The value of the original', 'The copy'], show: [originals('another list', [3, 3, 3], [null, 0, null])] },
      note: 'Values can repeat, but every node is its own object. A Map can take an object as key. Here is the map for our list after the first walk. The code calls it copyOf.', panels: [mapPic('copyOf after the first walk', RV, CP, {}, all(0, 3, 'hit'))] },
    { ask: { q: 'Second walk: cur is the old 11. Which expression gives the node that the random of 11′ must lead to?', right: 'copyOf.get(cur.random)', wrong: ['cur.random', 'copyOf.get(cur).random'] },
      note: 'Two steps. cur.random leads from the old 11 to the old 10. The map leads from the old 10 to 10′. The next link works in the same way, with cur.next. The original nodes are only read.', panels: [originals('cur is the 11: its random leads to #3', RV, [null, 0, 3, 1], { 2: 'on', 3: 'sel' }, { 2: 'on' }), mapPic('the map leads from 10 to 10′', RV, CP, { 3: 'sel' }, { 3: 'hit' })] },
    { ask: { q: 'The last node has next = null, and the 7 has random = null. The map holds only the four nodes. What does copyOf.get(null) give?', right: 'undefined', wrong: ['null', 'An error'] },
      note: 'A link that leads nowhere must be null, not undefined. So we put one more pair into the map at the start: null belongs to null. Then every link goes through the map, without an if.', panels: [mapPic('copyOf with one more pair', ['null', ...RV], ['null', ...CP], { 0: 'on' }, { 0: 'on' })] },
    { note: 'After the second walk, every link of a copy leads to a copy or to null. The answer is the copy of head: copyOf.get(head). For an empty list head is null, and the map gives null.', panels: [chain('the copies and their next links', CP, all(0, 3, 'hit')), G('the random links of the copies', [cells(CP, all(0, 3, 'hit')), cells(['null', '7′', '10′', '13′'])], { rh: ['copy', 'random'] })] },
    { ask: { q: 'Interviewers often ask for a way without a map. Say each copy stands right behind its original. cur is the old 13, and its random leads to the 7. Which expression gives 7′?', right: 'cur.random.next', wrong: ['cur.next.random', 'cur.random'], show: [chain('a shorter list: 7, 13, 11', ['7', '7′', '13', '13′', '11', '11′'], { 1: 'hit', 3: 'hit', 5: 'hit' }, { cur: 2 })] },
      note: 'Now the place in the list does the work of the map: the copy of a node is always its next. A random that is null needs an if. First set all random links in this way. Only then pull the two lists apart, so that the original is as before.', panels: [chain('the originals again', ['7', '13', '11'], all(0, 2, 'sel')), chain('the copies', ['7′', '13′', '11′'], all(0, 2, 'hit'))] },
  ],
  parts: [
    { name: 'A map with null', lines: [2, 2], what: 'Make the map from original to copy, with the pair null and null.', why: 'A link that is null then needs no special case.' },
    { name: 'Make all copies', lines: [3, 5], what: 'For each original, make a new node with the same value and store it under the original.', why: 'After this walk, every target of a random link has its copy, also the ones further on.' },
    { name: 'Connect them', lines: [6, 10], what: 'For each original, look up the copies of its two targets and link its own copy to them.', why: 'Every link gets its node from the map, so it can only lead to a copy or to null.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the copy of head.', why: 'The head is an original. The caller wants the new list.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What is in the map at the start?', wrong: ['const copyOf = new Map();'], why: ['For a link that is null the map then gives undefined. The end of the copy must be null.'] },
      { line: 4, q: 'What do we store for each original?', wrong: ['copyOf.set(cur.val, { val: cur.val, next: null, random: null });'], why: ['The second walk asks with the node and finds nothing. Asking with the value is no help: two nodes can have the same value.'] },
      { line: 8, q: 'Where does the next link of the copy lead?', wrong: ['copy.next = cur.next;'], why: ['cur.next is an original node. The copy would run into the old list after one node.'] },
      { line: 9, q: 'And the random link?', wrong: ['copy.random = cur.random;', 'copy.random = copyOf.get(cur).random;'], why: ['This is an original node. A full copy may not lead into the old list.', 'This reads the random of the copy itself. It was never set, so it stays null.'] },
    ],
  },
  say: [
    'The hard part is random. It leads to an original node, but my copy must lead to the copy of that node.',
    'That copy may not exist yet, so I use two walks: first make all copies, then set the links.',
    'A map from original node to copy tells me at once where each link must lead. The key is the node, because values can repeat.',
    'It takes O(n) time and O(n) space. To save the map, I could put each copy right behind its original, set the random links, and then separate the two lists.',
  ],
});

// ---------- 146 ----------
// The entries of the cache in order of use, the oldest on the left.
const order = (label, entries, marks = {}) => G(label, [cells(entries.map(e => e[0]), marks), cells(entries.map(e => e[1]), marks)], { rh: ['key', 'value'] });
// A doubly linked list as a table: one column per node, its two links below. pm, nm: marks of the prev and next cells.
const links = (label, names, prev, next, pm = {}, nm = {}) => G(label, [cells(prev, pm), cells(next, nm)], { rh: ['prev', 'next'], ch: names });
const NODES = ['head', 1, 2, 3, 'tail'];
const CALLS = n => n * Math.min(n, 3000);
DSA.lesson(146, {
  pic: d => [L(`the calls, in this order. The cache has room for ${d.init[0]} key${d.init[0] === 1 ? '' : 's'}`, d.ops.map(([m, ...x]) => `${m}(${x.join(', ')})`), 'list')],
  hand: {
    ask: 'Go through the calls one by one. put gives null. Which list of results is right?',
    why: 'get(1) uses key 1, so put(3, 3) removes key 2. Then get(2) gives −1. After that key 1 is the oldest, so put(4, 4) removes it.',
    wrong: [
      [[null, null, 1, null, 2, null, -1, 3, 4], 'Here put(3, 3) removed key 1, because it was added first. But get(1) had just used it. Key 2 was unused for longer.'],
      [[null, null, 1, null, 2, null, 1, 3, 4], 'Here nothing was removed. There is room for only two keys, so put(3, 3) and put(4, 4) must each remove one.'],
    ],
  },
  ideas: [
    {
      name: 'A list alone', cx: ['O(capacity)', 'O(capacity)'],
      say: 'Keep the entries in an array in order of use, the oldest first. After each use, take the entry out and put it at the end.',
      code: ['class LRUCache {', '  constructor(capacity) {', '    this.cap = capacity;', '    this.items = [];                 // [key, value], the oldest first', '  }', '  get(key) {', '    const i = this.items.findIndex(e => e[0] === key);', '    if (i === -1) return -1;', '    const [entry] = this.items.splice(i, 1);', '    this.items.push(entry);', '    return entry[1];', '  }', '  put(key, value) {', '    const i = this.items.findIndex(e => e[0] === key);', '    if (i !== -1) this.items.splice(i, 1);', '    this.items.push([key, value]);', '    if (this.items.length > this.cap) this.items.shift();', '  }', '}'],
      slow: { steps: CALLS, why: 'The oldest key is easy to see: it is the first. But to find a key, every call searches the list, and that can be 3,000 entries.' },
      learn: 'A list knows the order, but it must search for a key. A map finds a key at once.',
    },
    {
      name: 'A map alone', cx: ['O(capacity)', 'O(capacity)'],
      say: 'Store each key in a map, with its value and the time of its last use. When the cache is too full, look for the smallest time.',
      code: ['class LRUCache {', '  constructor(capacity) {', '    this.cap = capacity;', '    this.map = new Map();            // key -> value and time of last use', '    this.time = 0;', '  }', '  get(key) {', '    const e = this.map.get(key);', '    if (!e) return -1;', '    e.time = ++this.time;', '    return e.value;', '  }', '  put(key, value) {', '    this.map.set(key, { value, time: ++this.time });', '    if (this.map.size <= this.cap) return;', '    let oldest = null, min = Infinity;', '    for (const [k, e] of this.map) if (e.time < min) { min = e.time; oldest = k; }', '    this.map.delete(oldest);', '  }', '}'],
      slow: { steps: CALLS, why: 'Now get is fast. But a full cache must look at every entry to find the oldest one, and this happens on each put of a new key.' },
      learn: 'We need both at once: a map to find the key, and a list that is always in order of use.',
    },
    {
      name: 'Map and linked list', cx: ['O(1)', 'O(capacity)'],
      say: 'Each entry is an object, a node, with a link to its older and to its newer neighbour. Such a chain is a linked list. The map leads from a key to its node. unlink takes a node out, addLast puts it last.',
      code: ['class LRUCache {', '  constructor(capacity) {', '    this.cap = capacity;', '    this.map = new Map();            // key -> node', '    this.head = {}; this.tail = {};  // two dummy nodes, the entries stand between them', '    this.head.next = this.tail; this.tail.prev = this.head;', '  }', '  unlink(n) { n.prev.next = n.next; n.next.prev = n.prev; }', '  addLast(n) {', '    const last = this.tail.prev;', '    n.prev = last; n.next = this.tail;   // the two links of the node', '    last.next = n; this.tail.prev = n;   // the links of its two neighbours', '  }', '  get(key) {', '    const n = this.map.get(key);', '    if (!n) return -1;', '    this.unlink(n); this.addLast(n);', '    return n.value;', '  }', '  put(key, value) {', '    if (this.map.has(key)) this.unlink(this.map.get(key));', '    const n = { key, value };', '    this.map.set(key, n); this.addLast(n);', '    if (this.map.size > this.cap) {', '      const oldest = this.head.next;', '      this.unlink(oldest); this.map.delete(oldest.key);', '    }', '  }', '}'],
      extra: 'It is right, and every call is O(1). Many interviewers want exactly this version, so learn to write it. It only costs two more links per key and more code.',
      learn: 'The first five pictures explain this version link by link. The last three show how one JavaScript Map can replace both parts.',
    },
  ],
  best: { name: 'An ordered Map', cx: ['O(1)', 'O(capacity)'], steps: n => n },
  sizes: { of: 'calls', n: [10, 1000, 200000] },
  see: () => [
    { note: 'Three keys in order of use: 1 is the oldest, 3 is the newest. Every node has two links. next leads to the newer neighbour, prev to the older one. head and tail are dummy nodes: they hold no entry and never leave.', panels: [chain('the list, along next', NODES, { 0: 'pre', 4: 'pre' }), links('both links of each node', NODES, ['–', 'head', 1, 2, 3], [1, 2, 3, 'tail', '–'])] },
    { ask: { q: 'Key 2 is used, and the map gives us its node. We want to take it out. What would this cost if nodes had only next?', right: 'A walk from head to find the 1', wrong: ['Nothing more: 2.next leads to the 3', 'One more look into the map'] },
      note: 'The next of the 1 must change, but the 2 would not know who stands before it. With prev it is one step back. So unlink writes two links: 1.next is now 3, and 3.prev is now 1.', panels: [chain('without the 2', ['head', 1, 3, 'tail'], { 0: 'pre', 3: 'pre' }), links('after unlink: two links are new', NODES, ['–', 'head', 1, 1, 3], [1, 3, 3, 'tail', '–'], { 2: 'out', 3: 'hit' }, { 1: 'hit', 2: 'out' })] },
    { ask: { q: 'Now the 2 goes between the 3 and tail. How many links must addLast write?', right: '4', wrong: ['2', '3'] },
      note: 'Two are its own: 2.prev is 3, 2.next is tail. Two belong to its new neighbours: 3.next and tail.prev are both 2. With unlink, a move writes six links, for 3 keys or for 3,000. last keeps the 3, because tail.prev gets a new value.', panels: [chain('the 2 is the newest', ['head', 1, 3, 2, 'tail'], { 0: 'pre', 3: 'on', 4: 'pre' }), links('after addLast: four links are new', NODES, ['–', 'head', 3, 1, 2], [1, 3, 'tail', 2, '–'], { 2: 'hit', 4: 'hit' }, { 2: 'hit', 3: 'hit' })] },
    { ask: { q: 'Say there is no head and no tail. The cache holds only key 7, and we call unlink for its node. What happens?', right: 'An error: it has no neighbours', wrong: ['The list is empty, as we want', 'The node stays in the list, without an error'], show: [chain('a list without dummy nodes', [7], { 0: 'on' })] },
      note: 'n.prev is missing, so n.prev.next fails. We would need an extra if for the first node, for the last node and for the empty list. With head and tail, every entry always has two neighbours. The same lines work for all.', panels: [links('with dummy nodes: before', ['head', 7, 'tail'], ['–', 'head', 7], [7, 'tail', '–']), links('after unlink: an empty list', ['head', 'tail'], ['–', 'head'], ['tail', '–'], { 1: 'hit' }, { 0: 'hit' })] },
    { ask: { q: 'The cache has room for 3 keys, and key 4 was just added. We unlink head.next, the oldest node. What must this node tell us, so that the map can forget it too?', right: 'Its key', wrong: ['Its value', 'Its place in the list'], show: [chain('one key too many', ['head', 1, 3, 2, 4, 'tail'], { 0: 'pre', 1: 'bad', 4: 'on', 5: 'pre' })] },
      note: 'The map leads from a key to a node, but not back. So the node stores its key as well, and we call map.delete(oldest.key). If we forget this, get(1) still finds the removed node, and the map only grows.', panels: [chain('the list', ['head', 3, 2, 4, 'tail'], { 0: 'pre', 4: 'pre' }), G('the map: key 1 must go here too', [cells([1, 3, 2, 4], { 0: 'bad' }), cells(['node 1', 'node 3', 'node 2', 'node 4'], { 0: 'bad' })], { rh: ['key', 'leads to'] })] },
    { ask: { q: 'Now the short version: one JavaScript Map and no list. It holds the keys 1, 2, 3, added in this order. We call set(1, 99). Where does key 1 stand after that?', right: 'Still in the first place', wrong: ['In the last place, because it was just set', 'In both places, with two values'], show: [order('the Map: the oldest key is on the left', [[1, 10], [2, 20], [3, 30]])] },
      note: 'A Map keeps the order in which keys were added. A new value for an old key does not change its place. So key 1 has just been used, but it still looks like the oldest.', panels: [order('after set(1, 99)', [[1, 99], [2, 20], [3, 30]], { 0: 'bad' })] },
    { ask: { q: 'How can we get key 1 to the newest end of the Map?', right: 'Delete it, then set it again', wrong: ['Read it with get, then set it', 'Set it two times'] },
      note: 'After the delete, the Map does not know key 1 any more. So set adds it as a new key, and new keys go to the end. Every use does this, in get and in put.', panels: [order('after delete(1) and set(1, 99)', [[2, 20], [3, 30], [1, 99]], { 2: 'hit' })] },
    { ask: { q: 'There is room for 3 keys, so the cache is full. Now come put(2, 22) and then put(4, 40). Which key is removed?', right: '3', wrong: ['2', '1'] },
      note: 'Key 2 was there already, so it only moves to the end and nothing must go. Then 4 is one key too many. The first key of the Map is the one that was unused for longest: now it is 3.', panels: [order('after put(2, 22)', [[3, 30], [1, 99], [2, 22]], { 2: 'hit' }), order('4 is added, so the first key must go', [[3, 30], [1, 99], [2, 22], [4, 40]], { 0: 'bad', 3: 'on' })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 5], what: 'Remember the capacity and make an empty Map.', why: 'The Map holds the values and also the order of use.' },
    { name: 'Look for the key', lines: [6, 8], what: 'Return −1 when the key is missing. Otherwise read its value.', why: 'A get for a missing key does not count as a use, so it changes nothing. The value must be read before the key is deleted.' },
    { name: 'A read is a use', lines: [9, 11], what: 'Delete the key and set it again with the same value.', why: 'This moves the key to the newest end, so it will not be the next one to go.' },
    { name: 'Write as the newest', lines: [13, 15], what: 'Delete the old entry, if there is one. Then set the new value.', why: 'A known key is taken out first, so it moves to the end and is not counted twice. For a new key, delete does nothing.' },
    { name: 'Make room', lines: [16, 19], what: 'When there is one key too many, remove the first key of the Map.', why: 'keys().next().value reads only the first key, so this is O(1). One put adds at most one key, so removing one is enough.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'get has read the value. What comes before the key is set again?', wrong: ['this.map.set(key, value);'], why: ['set does not move a key that is still in the Map. The key was just read, but it can be the next one to go.'] },
      { line: 14, q: 'How does put begin?', wrong: ['if (this.map.has(key)) return;'], why: ['Then a put for a known key does nothing. It must store the new value and count as a use.'] },
      { line: 16, q: 'The key was added. When must another one go?', wrong: ['if (this.map.size >= this.cap) {'], why: ['This removes a key when the cache is just full. One place would always stay empty.'] },
      { line: 17, q: 'Which key goes?', wrong: ['const oldest = [...this.map.keys()].pop();', 'const oldest = this.map.keys()[0];'], why: ['pop takes the last key. That is the newest one, the key we have just added.', 'keys() gives an iterator, not an array, so [0] is undefined. No key is removed, and the cache grows.'] },
    ],
  },
  say: [
    'I need two things in O(1): find a key, and know which key was not used for the longest time.',
    'A map from key to node finds the key. A doubly linked list between two dummy nodes keeps the order of use.',
    'On each use I unlink the node and add it before the dummy tail. When there are too many keys, I remove the node after the dummy head, and its stored key tells me what to delete from the map.',
    'In JavaScript, one Map can do both jobs, because it keeps its keys in the order they were added. On each use I delete the key and set it again, and the first key is the oldest.',
    'Both versions take O(1) per call on average and O(capacity) space. I can write either one.',
  ],
});
})();
