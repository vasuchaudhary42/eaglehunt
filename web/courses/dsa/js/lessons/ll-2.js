// Full lessons for js/problems/ll-2.js: linked lists with two pointers. See section 3d of the dsa-course skill.
(() => {
// A pointer keeps its colour in all pictures.
const FIRST = ['slow', 'pA', 'odd', 'head', 'newTail'], SECOND = ['fast', 'pB', 'even', 'tail', 'newHead'];
// One list. ptrs: { name: index }, an index one past the end is null. on: { index: class }. back: where the last node leads (-1 = null).
const list = (label, vals, ptrs = {}, on = {}, back = -1) => CH(label, vals, vals.map((_, i) => (i + 1 < vals.length ? i + 1 : back)),
  { cls: i => on[i] || '', ptrs: Object.keys(ptrs).map(n => ({ n, i: ptrs[n], c: FIRST.includes(n) ? 'p1' : SECOND.includes(n) ? 'p2' : 'p3' })) });
// One list with free links: next[i] is the index that node i leads to.
const links = (label, vals, next, ptrs = {}, on = {}) => Object.assign(list(label, vals, ptrs, on), { next });
// A table: rows of values, on: { 'row,column': class }.
const table = (label, rows, rh, ch, on = {}) => G(label, rows.map((r, i) => r.map((v, j) => ({ v, c: on[`${i},${j}`] || '' }))), { rh, ch });

// 141: the list of example 1. Its last node leads back to index 1.
const ring = (label, slow, fast, on) => list(label, [3, 2, 0, 4, 7], { slow, fast }, on, 1);

DSA.lesson(141, {
  pic: d => [list('the list, with the link of its last node', d.a, {}, {}, d.pos)],
  hand: {
    ask: 'Start at node 3 and follow the links. Is there a cycle?',
    why: 'The walk is 3, 2, 0, 4, 7, and then 2 again. It is the same node 2, so the walk goes round and never reaches null.',
    wrong: [[false, 'All five values are different, but the values do not decide. Look at the link of the last node: it leads back to node 2, not to null.']],
  },
  ideas: [
    {
      name: 'Remember every node', cx: ['O(n)', 'O(n)'],
      say: 'Walk along the list and put each node into a set. If a node is already in the set, you went round. If you reach null, there is no cycle.',
      code: ['function hasCycle(head) {', '  const seen = new Set();', '  for (let cur = head; cur; cur = cur.next) {', '    if (seen.has(cur)) return true;', '    seen.add(cur);', '  }', '  return false;', '}'],
      extra: 'It is right and fast. The set holds the nodes themselves, so equal values do no harm. But it grows to n nodes, and we want O(1) space.',
      learn: 'We do not need to know which nodes we saw. We only need a sign that the walk goes round.',
    },
  ],
  best: { name: 'Slow and fast pointer', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'One pointer alone sees 2, 0, 4, 7, 2, 0 and so on. Without a memory it cannot know that it was here before. So we take two pointers. In each move, slow takes one step and fast takes two.', panels: [ring('both start on the head', 0, 0)] },
    { ask: { q: 'First a list without a cycle, after one move. What happens to the distance between slow and fast from here on?', right: 'It grows until the loop stops', wrong: ['It grows, and then it shrinks to 0 at the end', 'It stays at one node'], show: [list('no cycle, after one move', [1, 2, 3, 4, 5], { slow: 1, fast: 2 })] },
      note: 'Fast is ahead and comes to the end first. Here it stands on the last node, so fast.next is null and there is no second step. The loop stops at once, before slow can come closer. The answer is false.', panels: [list('no cycle, after two moves', [1, 2, 3, 4, 5], { slow: 2, fast: 4 })] },
    { ask: { q: 'With 5 nodes, fast stopped on the last node. Where does it stop with 4 nodes?', right: 'On null, behind the last node', wrong: ['On the last node again', 'On node 3, one node before the last'] },
      note: 'From node 3, two steps lead over 4 to null. So a list can end for fast in two ways: fast is null, or fast.next is null. We must test both before each move.', panels: [list('no cycle, 4 nodes', [1, 2, 3, 4], { slow: 2, fast: 4 })] },
    { ask: { q: 'Back to the list with a cycle, after one move. Slow has just entered the cycle. If slow waited on node 2, how many steps would fast need to reach it?', right: '3', wrong: ['1', 'It can never reach it, because it is in front'], show: [ring('slow enters the cycle, fast is already in it', 1, 2)] },
      note: 'Links lead only forward: from 0 to 4, to 7, and then to 2. So in a cycle, fast is in front of slow and also behind it. From now on, distance means this: the steps fast needs to reach the place of slow. Fast is never later in the cycle than slow, so this way always exists.', panels: [ring('distance 3: over 4 and 7 to 2', 1, 2, { 1: 'sel', 3: 'sel', 4: 'sel' })] },
    { ask: { q: 'The distance is 3. Now slow takes one step and fast takes two. What is the distance after that?', right: '2', wrong: ['1', '4'] },
      note: 'Slow goes away by one step: 3 + 1. Fast comes closer by two: 4 − 2 = 2. The same happens in every move, so each move makes the distance exactly one smaller.', panels: [ring('distance 2: over 2 to 0', 2, 4, { 1: 'sel', 2: 'sel' })] },
    { ask: { q: 'Suppose fast took three steps in each move. Then the distance would shrink by 2 each time. What could happen at distance 1?', right: 'Fast jumps over slow', wrong: ['They meet in the middle of the move', 'Fast stops, because the way is too short'] },
      note: 'From 1, minus 2 goes past 0. With two steps this cannot happen. The distance goes down by one: 3, 2, 1, 0. It cannot leave out 0, and 0 means that both stand on the same node. Here it is 1, so the next move is the last one.', panels: [ring('distance 1: fast is right behind slow', 3, 2, { 3: 'sel' })] },
    { ask: { q: 'A cycle has c nodes, and slow has just entered it. How many more moves until they meet?', right: 'c at most', wrong: ['Up to c × c', 'There is no limit we can give'] },
      note: 'The distance is at most c − 1, and each move takes away one. Here c is 4: distance 3 took three moves. If the head is in the cycle, the first move makes the distance c − 1, so it takes c moves. Slow enters after fewer than n moves, so all of it is O(n).', panels: [ring('distance 0: slow and fast meet', 4, 4, { 4: 'hit' })] },
  ],
  parts: [
    { name: 'Start', lines: [2, 2], what: 'Put both pointers on the head.', why: 'No memory is needed besides these two.' },
    { name: 'Can fast move?', lines: [3, 3], what: 'Go on only while fast is a node and has a next node.', why: 'Fast is the first to reach an end. If it can take two steps, slow can take one.' },
    { name: 'Move', lines: [4, 5], what: 'Slow takes one step, fast takes two.', why: 'The difference of one step is what closes the distance in a cycle.' },
    { name: 'Compare', lines: [6, 6], what: 'If both are the same node, return true.', why: 'We compare after the move, because at the start both stand on the head in every list.' },
    { name: 'No cycle', lines: [8, 8], what: 'The loop ended, so return false.', why: 'Only a list with an end lets fast run out of nodes.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When may fast take two steps?', wrong: ['while (fast) {', 'while (fast.next) {'], why: ['If fast is on the last node, fast.next is null. Then fast.next.next stops the program with an error.', 'If fast has gone past the last node, fast itself is null, and reading fast.next is an error.'] },
      { line: 5, q: 'How does fast move?', wrong: ['fast = fast.next;', 'fast = slow.next;'], why: ['Both now move at the same speed from the same node. They are always equal, so a list without a cycle gives true too.', 'Fast stays one step in front of slow for ever. The distance does not shrink, so they never meet in a longer cycle.'] },
      { line: 6, q: 'What proves that there is a cycle?', wrong: ['if (slow.next === fast) return true;', 'if (slow.val === fast.val) return true;'], why: ['After the first move, fast is one step in front of slow in every list. So this says true without a cycle.', 'Two different nodes can hold the same value. The list 5, 5, 5 has no cycle, but this returns true.'] },
    ],
  },
  say: [
    'I could store every node in a set, but that needs O(n) space.',
    'So I use two pointers. Slow takes one step at a time, and fast takes two. Without a cycle, fast reaches the end.',
    'In a cycle, look at the steps that fast needs to reach slow. Each move makes this distance one smaller, so it must become 0.',
    'It cannot skip 0, so fast never jumps over slow. They meet before slow starts a second round. So it is O(n) time and O(1) space.',
  ],
});

// 160: a smaller pair for the pictures. The nodes 8 and 9 are shared.
const listA = (ptrs, more) => list('list A (shared nodes are ringed)', [4, 8, 9], ptrs, Object.assign({ 1: 'r2', 2: 'r2' }, more));
const listB = (ptrs, more) => list('list B (the same nodes 8 and 9)', [5, 6, 8, 9], ptrs, Object.assign({ 2: 'r2', 3: 'r2' }, more));

DSA.lesson(160, {
  pic: d => [['list A', d.a], ['list B', d.b]].map(([n, front]) => list(`${n} (shared nodes are ringed)`, front.concat(d.common), {}, Object.fromEntries(d.common.map((_, i) => [front.length + i, 'r2'])))),
  hand: {
    ask: 'The ringed nodes are the same objects in both lists. We return the first shared node. Which list starts there?',
    why: 'Node 8 is the first node that is in both lists. From there on they are one list: 8, 4, 5.',
    wrong: [
      [[1, 8, 4, 5], 'Both lists have a 1 before the 8, but these are two different nodes with the same value. Only the same object counts.'],
      [[], 'This compares place by place. Node 8 is third in list A and fourth in list B. The shared node may stand at different places.'],
    ],
  },
  ideas: [
    {
      name: 'Remember list A', cx: ['O(m + n)', 'O(m)'],
      say: 'Put all nodes of list A into a set. Then walk along list B. The first node that is in the set is the answer.',
      code: ['function getIntersectionNode(headA, headB) {', '  const seen = new Set();', '  for (let p = headA; p; p = p.next) seen.add(p);', '  for (let p = headB; p; p = p.next) {', '    if (seen.has(p)) return p;', '  }', '  return null;', '}'],
      extra: 'It is right and fast. But the set holds every node of list A, and the task asks for O(1) extra space.',
      learn: 'Without a set, we can only compare two pointers. They must stand on the shared node at the same moment.',
    },
    {
      name: 'Walk side by side', cx: ['O(m + n)', 'O(1)'],
      say: 'Put one pointer on each head. Move both one step at a time. When they are the same node, that is the answer.',
      code: ['function getIntersectionNode(headA, headB) {', '  let pA = headA, pB = headB;', '  while (pA && pB) {', '    if (pA === pB) return pA;', '    pA = pA.next;', '    pB = pB.next;', '  }', '  return null;', '}'],
      fails: { d: { a: [4, 1], b: [5, 6, 1], common: [8, 4, 5] }, why: 'pA needs 2 steps to node 8, but pB needs 3. When pB arrives there, pA is already one node further. It stays one node further until the end.' },
      learn: 'The parts in front have different lengths. We must give both pointers the same distance to the shared node.',
    },
  ],
  best: { name: 'Walk both lists', cx: ['O(m + n)', 'O(1)'] },
  see: () => [
    { note: 'Here is a smaller pair. The part in front of the shared node 8 has 1 node in list A and 2 nodes in list B. So pA is one step nearer to 8 than pB.', panels: [listA({ pA: 0 }), listB({ pB: 0 })] },
    { ask: { q: 'Both move one step at a time. After three steps, pA has left list A and is null. Where is pB?', right: 'On 9, one step before null', wrong: ['On null too', 'On 8, two steps before null'] },
      note: 'From node 8 to the end, the way is the same for both. So pB is still exactly one step late. The whole difference comes from the parts in front: 1 node against 2.', panels: [listA({ pA: 3 }), listB({ pB: 3 })] },
    { ask: { q: 'pA has walked the short front, pB the long one. Where should pA go on from null, so that both walk equally far to node 8?', right: 'At the head of list B', wrong: ['At the head of list A, its own list', 'Nowhere, it waits on null for pB'] },
      note: 'Then pA also walks the front that pB had to walk. And pB, when it is null, goes on at headA and walks the front of A. Here pA has just moved to headB, and pB is now null.', panels: [listA({}), listB({ pA: 0, pB: 4 })] },
    { ask: { q: 'One step later pB is on headA. Before the pointers come to 8 again, how many front nodes does each one walk in total?', right: '3 and 3', wrong: ['pA 2, pB 1', 'pA 3, pB 4'] },
      note: 'pA walked 4, then 5 and 6: that is 1 + 2. pB walked 5 and 6, then 4: that is 2 + 1. The sum is the same for any two lengths. All the rest was equal too: both took the shared part once and null once. So both now stand one step before 8.', panels: [listA({ pB: 0 }), listB({ pA: 1 })] },
    { note: 'Here are the two walks, step by step. Both reach 8 in step 6. Could they meet for the first time on 9, behind it? No. Only 8 leads to 9 here, so one step earlier both were on 8 already. That is why the first meeting is the first shared node.', panels: [table('the two walks (∅ is null)', [[4, 8, 9, '∅', 5, 6, 8], [5, 6, 8, 9, '∅', 4, 8]], ['pA', 'pB'], [0, 1, 2, 3, 4, 5, 6], { '0,0': 'sel', '0,4': 'sel', '0,5': 'sel', '1,0': 'sel', '1,1': 'sel', '1,5': 'sel', '0,6': 'hit', '1,6': 'hit' })] },
    { ask: { q: 'Now two lists that share nothing. The pointers change lists in the same way. How does it end?', right: 'Both become null in the same step', wrong: ['They change lists again and again and never stop', 'One is null, and the other stands on a last node'], show: [list('list A', [2, 6]), list('list B', [5])] },
      note: 'Each pointer has walked all nodes of both lists, so both are at the end together. null equals null, and the loop stops with the right answer. This works only because null is a step of its own in each walk.', panels: [table('the two walks, nothing is shared', [[2, 6, '∅', 5, '∅'], [5, '∅', 2, 6, '∅']], ['pA', 'pB'], [0, 1, 2, 3, 4], { '0,4': 'hit', '1,4': 'hit' })] },
  ],
  parts: [
    { name: 'Start', lines: [2, 2], what: 'Put one pointer on each head.', why: 'Each pointer begins with its own list.' },
    { name: 'Until they are equal', lines: [3, 3], what: 'Go on while the pointers are different.', why: 'Equal means one of two things: the first shared node, or null for both.' },
    { name: 'Step or change lists', lines: [4, 5], what: 'Take one step. A pointer that is null goes to the head of the other list.', why: 'So each pointer walks both front parts. If these parts are equally long, the pointers meet before any change.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the place where they are equal.', why: 'If the lists share nothing, this is null. No extra test is needed.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do the pointers walk?', wrong: ['while (pA && pB) {', 'while (pA.val !== pB.val) {'], why: ['The loop stops when the first list ends. At that moment no pointer has changed lists yet.', 'Two different nodes can hold the same value. And when a pointer is null, reading its value is an error.'] },
      { line: 4, q: 'How does pA move?', wrong: ['pA = pA ? pA.next : headA;', 'pA = pA.next ? pA.next : headB;'], why: ['pA walks the front of A again and never the front of B. Its distance does not become equal to that of pB.', 'Now pA skips the null step, but pB does not. The two walks are not equally long any more, so the loop may never end.'] },
      { line: 5, q: 'How does pB move?', wrong: ['pB = pB ? pB.next : null;', 'pB = pB ? pB.next : headB;'], why: ['pB waits on null at the end of its list. If the fronts have different lengths, the shared node is missed.', 'pB starts its own list again. It must walk the front of A to make the distances equal.'] },
    ],
  },
  say: [
    'A set of nodes finds the shared node, but it needs O(m) space.',
    'Two pointers that start together do not arrive together, because the parts in front can have different lengths.',
    'So each pointer walks its own list and then the other one. Then both have walked both front parts, and they reach the first shared node in the same step.',
    'If nothing is shared, both become null in the same step. That is O(m + n) time and O(1) space.',
  ],
});

DSA.lesson(19, {
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a), d.n)),
  hand: {
    ask: 'Remove node number n = 2, counted from the end. Which list is left?',
    why: 'From the end, node 5 is number 1 and node 4 is number 2. So node 4 goes.',
    wrong: [
      [[1, 3, 4, 5], 'This counts from the front. Number 2 from the end is node 4.'],
      [[1, 2, 4, 5], 'This starts counting at 0. The last node is number 1, so number 2 is the node before it.'],
    ],
  },
  ideas: [
    {
      name: 'Nodes in an array', cx: ['O(n)', 'O(n)'],
      say: 'Put all nodes into an array. Now the length is known, and every node can be reached by its index. Link the node before the target to the node after it.',
      code: ['function removeNthFromEnd(head, n) {', '  const nodes = [];', '  for (let cur = head; cur; cur = cur.next) nodes.push(cur);', '  const i = nodes.length - n;', '  if (i === 0) return head.next;', '  nodes[i - 1].next = nodes[i].next;', '  return head;', '}'],
      extra: 'It is right, with one walk. But the array stores every node, and we use only two of them.',
      learn: 'We need only one place in the list, and it is counted from the end.',
    },
    {
      name: 'Two pointers, gap n', cx: ['O(n)', 'O(1)'],
      say: 'Send fast n steps ahead. Then move both together until fast is null. Now slow is n steps before the end, so remove there.',
      code: ['function removeNthFromEnd(head, n) {', '  let fast = head, slow = head;', '  for (let i = 0; i < n; i++) fast = fast.next;', '  while (fast) { fast = fast.next; slow = slow.next; }', '  slow.next = slow.next.next;', '  return head;', '}'],
      fails: { d: { a: [1, 2, 3, 4, 5], n: 2 }, why: 'Slow does stop on node 4, the target. But slow.next = slow.next.next takes out the node after slow, so node 5 is gone. The link that leads to 4 is in node 3, and we cannot walk back.' },
      learn: 'To remove a node, stand on the node in front of it.',
    },
  ],
  best: { name: 'Gap of n + 1', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [1, 2, 3, 4, 5], D = ['D', ...a];
    return [
      { note: 'Count the steps from each node to null. The last node needs 1 step, the node before it 2. So number n from the end is always n steps before null. For n = 2 that is node 4.', panels: [table('steps from each node to null', [[1, 2, 3, 4, 5], [5, 4, 3, 2, 1]], ['node', 'steps'], undefined, { '0,3': 'bad', '1,3': 'bad' })] },
      { ask: { q: 'fast will stop on null. How many steps behind it must slow be, so that we can remove number n?', right: 'n + 1 steps', wrong: ['n steps', 'n − 1 steps'] },
        note: 'The target is n steps before null. The node in front of it is one step more: n + 1. Here n + 1 is 3, and three steps before null stands node 3. It holds the link to 4.', panels: [list('where both must be at the end', a, { slow: 2, fast: 5 }, { 3: 'bad' })] },
      { ask: { q: 'We do not know the length. How do we get a distance of 3 at the end?', right: 'Make it at the start, then move both together', wrong: ['Let fast take two steps for each step of slow', 'Move slow until it is 3 steps before null'] },
        note: 'fast goes 3 steps ahead while slow waits. From now on both take one step at a time, so the distance stays 3. Two moves later fast is null, and slow is on node 3.', panels: [list('the gap is made at the start', a, { slow: 0, fast: 3 })] },
      { ask: { q: 'Now take n = 5 in the same list, so node 1 must go. On which node should slow stand?', right: 'There is no such node yet', wrong: ['On node 1', 'On node 5'] },
        note: 'Node 1 has no node in front of it. And from node 1, fast could take only 5 steps, not n + 1 = 6. So we put a node of our own in front: D, the dummy. Its next is the head. Now both pointers start on D, for every n.', panels: [list('n = 5, with the dummy D', D, { slow: 0, fast: 0 }, { 0: 'pre', 1: 'bad' })] },
      { note: 'fast goes n + 1 = 6 steps and is already null. So slow stays on D, right in front of node 1. Its link jumps over node 1. The same line of code works for the first node too.', panels: [links('n = 5, D now leads to 2', D, [2, 2, 3, 4, 5, -1], { slow: 0, fast: 6 }, { 0: 'pre', 1: 'bad' })] },
      { ask: { q: 'Node 1 is removed. What must the function return?', right: 'dummy.next', wrong: ['head', 'dummy'] },
        note: 'The variable head still holds the removed node 1. But dummy.next always leads to the first node that is left. Here is the case n = 2: slow walked from D to 3, and dummy.next is still node 1.', panels: [links('n = 2, node 3 now leads to 5', D, [1, 2, 3, 5, 5, -1], { slow: 3, fast: 6 }, { 0: 'pre', 4: 'bad' })] },
    ];
  },
  parts: [
    { name: 'Dummy', lines: [2, 2], what: 'Put a dummy node in front of the head, and start both pointers on it.', why: 'Now every real node has a node in front of it, the first one too.' },
    { name: 'Open the gap', lines: [3, 3], what: 'Move fast n + 1 steps. The loop counts from 0 to n.', why: 'The node in front of the target is n + 1 steps before null.' },
    { name: 'Move together', lines: [4, 4], what: 'Move both by one step until fast is null.', why: 'Equal steps keep the gap, so slow stops at the right place without knowing the length.' },
    { name: 'Remove', lines: [5, 5], what: 'Let the link of slow jump over the next node.', why: 'No other link leads to the target, so it is out of the list.' },
    { name: 'Answer', lines: [6, 6], what: 'Return the node after the dummy.', why: 'It is right even when the old head was removed.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How far ahead does fast go?', wrong: ['for (let i = 0; i < n; i++) fast = fast.next;', 'for (let i = 0; i < n - 1; i++) fast = fast.next;'], why: ['This gap has only n steps. Slow stops on the target itself, and its link removes the node behind it.', 'This gap has n − 1 steps. Slow stops one node behind the target.'] },
      { line: 4, q: 'How do both pointers reach their final place?', wrong: ['while (fast.next) { fast = fast.next; slow = slow.next; }', 'while (fast) { fast = fast.next.next; slow = slow.next; }'], why: ['Fast stops on the last node, one step before null. So slow is one node too early. And if fast is null already, this is an error.', 'The gap must stay n + 1, but now it grows on every move. Fast can also be on the last node, and then its second step is an error.'] },
      { line: 5, q: 'How is the target removed?', wrong: ['slow = slow.next.next;'], why: ['This only moves our pointer. No link in the list changes, so the target is still there.'] },
      { line: 6, q: 'Which node is the first one now?', wrong: ['return head;'], why: ['If the first node was the target, head still holds this removed node.'] },
    ],
  },
  say: [
    'Number n from the end is n steps before null. To remove it, I need the node in front of it, which is n + 1 steps before null.',
    'I send fast n + 1 steps ahead and then move both pointers together. The gap stays the same, so when fast is null, slow is on that node.',
    'A dummy node in front of the head gives the first node a node before it. So removing the head is no special case.',
    'Counting the nodes first would work too, but it needs a second walk. This is one walk: O(length) time and O(1) space.',
  ],
});

DSA.lesson(2095, {
  hand: {
    preset: 1,
    ask: 'This list has 4 nodes. Remove the middle node. Which list is left?',
    why: 'The middle is at index 4 / 2 = 2. Counted from 0, that is node 3.',
    wrong: [
      [[1, 3, 4], 'With an even number of nodes there are two in the middle: 2 and 3. The rule n / 2 takes the second one.'],
      [[1, 4], 'Only one node goes. With an even number of nodes it is the second of the two in the middle.'],
    ],
  },
  ideas: [
    {
      name: 'Nodes in an array', cx: ['O(n)', 'O(n)'],
      say: 'Put all nodes into an array. The length gives the middle index. Then link the node before the middle to the node after it.',
      code: ['function deleteMiddle(head) {', '  const nodes = [];', '  for (let cur = head; cur; cur = cur.next) nodes.push(cur);', '  const mid = Math.floor(nodes.length / 2);', '  if (mid === 0) return null;', '  nodes[mid - 1].next = nodes[mid].next;', '  return head;', '}'],
      extra: 'It is right, but it stores all n nodes to find one of them.',
      learn: 'Half of the way is enough to know. A pointer with half the speed finds it without counting.',
    },
    {
      name: 'Slow and fast', cx: ['O(n)', 'O(1)'],
      say: 'Start two pointers on the head. Slow takes one step, fast takes two. When fast is at the end, slow is in the middle. Remove there.',
      code: ['function deleteMiddle(head) {', '  let slow = head, fast = head;', '  while (fast && fast.next) {', '    slow = slow.next;', '    fast = fast.next.next;', '  }', '  slow.next = slow.next.next;', '  return head;', '}'],
      fails: { d: { a: [1, 3, 4, 7, 1, 2, 6] }, why: 'Slow stops on 7, and that is the middle. But the last line takes out the node after slow, so the 1 behind it is gone. The link to 7 is in the node before, and slow has already passed it.' },
      learn: 'The speeds are right. Slow must only stop one node earlier.',
    },
  ],
  best: { name: 'Fast starts ahead', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [1, 3, 4, 7, 1, 2, 6];
    return [
      { note: 'This is the end of the last idea. Both started at index 0, and three moves were made. Slow is on the middle, index 3. We want it at index 2, so slow must make one move less.', panels: [list('both started on the head', a, { slow: 3, fast: 6 }, { 3: 'bad' })] },
      { ask: { q: 'Slow and fast always move together. How do we save exactly one move in this list?', right: 'Fast starts two nodes ahead', wrong: ['Fast starts one node ahead', 'Slow starts one node ahead'] },
        note: 'One move is two nodes for fast. If fast starts at index 2, its first move is already done. It needs only two more moves to the end, so slow makes only two as well.', panels: [list('the new start', a, { slow: 0, fast: 2 })] },
      { ask: { q: 'Compare slow with the point halfway to fast. How does this change from move to move?', right: 'Slow is always one node before it', wrong: ['Slow falls back one node more with each move', 'Slow stands exactly on it after the first move'] },
        note: 'Each column is one moment. Fast grows by 2, so its half grows by 1, just like slow. The difference of one node from the start never changes.', panels: [table('indexes after each move', [[2, 4, 6], [1, 2, 3], [0, 1, 2]], ['fast', 'half of fast', 'slow'], ['start', 'move 1', 'move 2'], { '1,2': 'bad', '2,2': 'hit' })] },
      { note: 'With 7 nodes, fast stops at index 6. Half of it is 3, the middle. Slow is one node before it, on the node 4. Its link now jumps over 7.', panels: [links('node 4 now leads to 1', a, [1, 2, 4, 4, 5, 6, -1], { slow: 2, fast: 6 }, { 3: 'bad' })] },
      { ask: { q: 'Now 4 nodes. Fast starts at index 2. Where does it stop?', right: 'On null, behind the last node', wrong: ['On node 4, the last node', 'On node 3, because it cannot take two steps'], show: [list('4 nodes, the start', [1, 2, 3, 4], { slow: 0, fast: 2 })] },
        note: 'Two steps lead over node 4 to null. That would be index 4, and half of it is 2: the middle by the rule. Slow is at index 1, again one node before it. So odd and even need no separate code.', panels: [list('4 nodes, fast is null', [1, 2, 3, 4], { slow: 1, fast: 4 }, { 2: 'bad' })] },
      { ask: { q: 'A list has only the node 5. What do we return, and why?', right: 'null, because the head is the middle', wrong: ['null, because the loop never runs', 'The head, because no node stands before it'], show: [list('one node', [5])] },
        note: 'The only node is at index 0, and that is the middle. No node stands in front of it, and fast cannot start two nodes ahead. So we test this case first.', panels: [list('the only node is removed', [5], {}, { 0: 'bad' })] },
    ];
  },
  parts: [
    { name: 'One node', lines: [2, 2], what: 'If the head has no next node, return null.', why: 'The head is the middle here, and the next line needs a second node.' },
    { name: 'Head start', lines: [3, 3], what: 'Slow starts on the head, fast two nodes ahead.', why: 'This saves one move, so slow stops one node before the middle.' },
    { name: 'Move', lines: [4, 7], what: 'Slow takes one step and fast two, until fast has no two steps left.', why: 'Fast ends on the last node if the length is odd, and on null if it is even. The loop tests both.' },
    { name: 'Remove', lines: [8, 8], what: 'Let the link of slow jump over the middle.', why: 'Slow holds the only link that leads to the middle node.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the head.', why: 'With two or more nodes, the head is never the middle, so it is still the first node.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Where do the two pointers start?', wrong: ['let slow = head, fast = head;', 'let slow = head, fast = head.next;'], why: ['Slow makes one move too many and stops on the middle. Its link then removes the node behind it.', 'With an even length this works. With an odd length fast still needs as many moves as from the head, so slow stops on the middle.'] },
      { line: 4, q: 'When can fast take two more steps?', wrong: ['while (fast) {', 'while (fast.next) {'], why: ['With an odd length, fast stops on the last node. fast.next is null there, and fast.next.next is an error.', 'With an even length, fast becomes null, and reading fast.next is an error.'] },
      { line: 8, q: 'How is the middle removed?', wrong: ['slow.next = fast;', 'slow = slow.next.next;'], why: ['Fast is at the end of the list. This removes the middle and also the nodes between it and fast.', 'This only moves the pointer. No link changes, so the middle is still in the list.'] },
    ],
  },
  say: [
    'Fast moves two nodes for each node of slow, so slow finds the middle without counting.',
    'To delete a node I need the one before it. So I start fast two nodes ahead, and slow stops one node before the middle.',
    'This holds for odd and even lengths, because slow is always one node before the halfway point to fast.',
    'A list with one node becomes empty, so I handle it first. It is O(n) time and O(1) space.',
  ],
});

DSA.lesson(328, {
  hand: {
    preset: 1,
    ask: 'Put the nodes at odd positions first, then the nodes at even positions. Which list comes out?',
    why: 'Positions 1, 3, 5 hold 2, 3, 6. Positions 2, 4, 6 hold 1, 5, 4. Both groups keep their order.',
    wrong: [
      [[1, 3, 5, 2, 6, 4], 'This sorts by the value: first the odd numbers, then the even ones. The task asks for the position of the node.'],
      [[1, 5, 4, 2, 3, 6], 'Here the even positions come first. This happens when you count positions from 0. The first node has position 1, which is odd.'],
    ],
  },
  ideas: [
    {
      name: 'Two arrays', cx: ['O(n)', 'O(n)'],
      say: 'Walk along the list and put the nodes into two arrays in turn. Then join the arrays and link all nodes in this new order.',
      code: ['function oddEvenList(head) {', '  const odds = [], evens = [];', '  let isOdd = true;', '  for (let cur = head; cur; cur = cur.next) {', '    (isOdd ? odds : evens).push(cur);', '    isOdd = !isOdd;', '  }', '  const all = odds.concat(evens);', '  all.forEach((node, i) => { node.next = all[i + 1] || null; });', '  return all[0] || null;', '}'],
      extra: 'It is right and fast. But the arrays hold all n nodes, and only O(1) extra space is allowed.',
      learn: 'We only add at the end of a group. So the nodes can form two chains, and we remember the last node of each.',
    },
  ],
  best: { name: 'Two chains', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [1, 2, 3, 4, 5];
    return [
      { note: 'The first two nodes are placed. D1 and D2 are our own start nodes (oddDummy and evenDummy). odd is the last node of the odd chain, even the last node of the even chain. cur is the next node to place.', panels: [list('the nodes, all links are still the old ones', a, { odd: 0, even: 1, cur: 2 }), table('the two chains', [['D1', 1], ['D2', 2]], ['odd chain', 'even chain'], undefined, { '0,0': 'pre', '1,0': 'pre' })] },
      { ask: { q: 'Node 3 goes to the odd chain: the link 1 → 2 becomes 1 → 3. Why is node 2 not lost?', right: 'The even chain already leads to it', wrong: ['cur comes back to it in a second walk', 'Node 3 has a link back to it'] },
        note: 'D2 leads to node 2. The walk is safe too: only node 1, behind cur, got a new link. Node 3 still has its old link to 4, so cur can go on.', panels: [links('odd.next = cur, then odd moves to 3', a, [2, 2, 3, 4, -1], { odd: 2, even: 1, cur: 2 }, { 0: 'on' }), table('the two chains', [['D1', 1, 3], ['D2', 2, '']], ['odd chain', 'even chain'], undefined, { '0,0': 'pre', '1,0': 'pre', '0,2': 'on', '1,2': 'none' })] },
      { ask: { q: 'The walk goes on until all 5 nodes are placed. Which node still has an old link that leads into the other chain?', right: 'Node 4, the last even one', wrong: ['Node 5, the last odd one', 'Node 2, the first even one'] },
        note: 'A node gets a new link when the next node of its chain arrives. After node 4 no even node came, so 4 still leads to 5. And 5 is in the odd chain.', panels: [links('all nodes are placed', a, [2, 3, 4, 4, -1], { odd: 4, even: 3 }, { 3: 'bad' })] },
      { ask: { q: 'Now we join the chains: 5 gets a link to 2. What happens if 4 still leads to 5?', right: 'The list never ends', wrong: ['Node 5 stands in the list twice, then it ends', 'The list ends at 4, because it is the last node'] },
        note: 'After 5 come 2 and 4, and then 5 again: a loop. So the even chain must be closed with even.next = null.', panels: [links('joined without closing', [1, 3, 5, 2, 4], [1, 2, 3, 4, 2], { odd: 2, even: 4 }, { 2: 'bad', 4: 'bad' })] },
      { ask: { q: 'The even chain is closed. Which link joins the two chains in the right way?', right: 'odd.next = evenDummy.next', wrong: ['odd.next = evenDummy', 'odd.next = even'] },
        note: 'evenDummy.next is node 2, the first real node of the even chain. evenDummy is only our helper D2, and even is the last node of that chain. For the same reason we return oddDummy.next.', panels: [list('the answer', [1, 3, 5, 2, 4], { odd: 2, even: 4 }, { 0: 'hit', 1: 'hit', 2: 'hit' })] },
    ];
  },
  parts: [
    { name: 'Two empty chains', lines: [2, 4], what: 'Make a dummy for each chain. odd and even start on the dummies, and the first node counts as odd.', why: 'With a dummy, a chain always has a last node. Adding the first node needs no special case.' },
    { name: 'Share out the nodes', lines: [5, 9], what: 'Hang each node behind the last node of its chain, make it the new last node, and switch the flag.', why: 'We add only at the end, so each group keeps its order.' },
    { name: 'Close', lines: [10, 10], what: 'End the even chain with null.', why: 'If the number of nodes is odd, the last even node still leads to the last odd node.' },
    { name: 'Join', lines: [11, 11], what: 'Link the last odd node to the first real even node.', why: 'If there is no even node, this link is null, and that is right as well.' },
    { name: 'Answer', lines: [12, 12], what: 'Return the first node after the odd dummy.', why: 'For an empty list this is null.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'When does a node go to the odd chain, and how?', wrong: ['if (cur.val % 2 === 1) { odd.next = cur; odd = cur; }', 'if (isOdd) { odd = cur; odd.next = cur; }'], why: ['This looks at the value. The task groups by position.', 'odd is already cur when the link is set. So the node gets a link to itself, and the walk never ends.'] },
      { line: 7, q: 'What happens to a node at an even position?', wrong: ['else { even = cur; }', 'else { even.next = cur; }'], why: ['No link to this node is made in the even chain. evenDummy.next stays null, and all even nodes are lost.', 'even stays on the dummy. The closing line even.next = null then cuts the only link of the dummy, and all even nodes are lost.'] },
      { line: 10, q: 'What must be done before the chains are joined?', wrong: ['even = null;', 'odd.next = null;'], why: ['This only empties our variable. The old link in the last even node stays, and the list goes round.', 'The next line sets odd.next anyway. The old link is at the end of the even chain.'] },
      { line: 11, q: 'How are the two chains joined?', wrong: ['odd.next = evenDummy;', 'odd.next = even;'], why: ['The dummy is only our helper. Now it stands in the result as an extra node.', 'even is the last node of its chain. All even nodes before it are lost.'] },
    ],
  },
  say: [
    'I split the list into two chains, one for odd positions and one for even positions, and then I join them.',
    'For each chain I keep only the last node. New nodes go to the end, so the order stays the same.',
    'Links change only behind the current node, so the walk is never broken.',
    'Before I join, I close the even chain with null. Its last node may still lead to an odd node, and that would make a loop.',
    'Each node is placed once: O(n) time. Two dummies and a few pointers are O(1) space.',
  ],
});

DSA.lesson(61, {
  hand: {
    ask: 'Rotate this list to the right by k = 2 places. Which list comes out?',
    why: 'In each place, the last node moves to the front. First 5 moves, then 4 moves in front of it.',
    wrong: [
      [[3, 4, 5, 1, 2], 'This rotates to the left: the first two nodes went to the end. To the right means that the last nodes come to the front.'],
      [[5, 4, 1, 2, 3], 'The right two nodes are in front, but in the wrong order. 4 moves after 5, so it stands before 5.'],
    ],
  },
  ideas: [
    {
      name: 'One place at a time', cx: ['O(k × n)', 'O(1)'],
      say: 'Do what the task says. Walk to the last node, move it to the front, and repeat this k times.',
      code: ['function rotateRight(head, k) {', '  if (!head || !head.next) return head;', '  for (let i = 0; i < k; i++) {', '    let prev = head;', '    while (prev.next.next) prev = prev.next;   // the node before the last one', '    const last = prev.next;', '    prev.next = null;', '    last.next = head;', '    head = last;', '  }', '  return head;', '}'],
      slow: { steps: k => k * 500, why: 'The list has at most 500 nodes, but k can be 2 billion. For each place we walk over the whole list again.' },
      learn: 'We walk k times only to move the start of the list. Find the final start directly.',
    },
  ],
  best: { name: 'Ring and one cut', cx: ['O(n)', 'O(1)'], steps: () => 1000 },
  sizes: { of: 'places k, with 500 nodes', n: [10, 1000, 2000000000] },
  see: () => {
    const a = [1, 2, 3, 4, 5];
    return [
      { note: 'Here are the first two rotations. In each row, start at 1 and read to the right. At the end of the row, go on at its beginning. You always read 1, 2, 3, 4, 5. Only the start of the row is different.', panels: [table('one place at a time', [a, [5, 1, 2, 3, 4], [4, 5, 1, 2, 3]], ['k = 0', 'k = 1', 'k = 2'], undefined, { '0,0': 'on', '1,1': 'on', '2,2': 'on' })] },
      { ask: { q: 'The rotated rows contain one link that the first list does not have. Which one?', right: 'From 5 to 1', wrong: ['From 1 to 5', 'From 3 to 4'] },
        note: 'So we add this link: the last node, tail, now leads to the head. The list is a ring. Every rotated list is this ring, cut open at one place.', panels: [list('tail.next = head', a, { head: 0, tail: 4 }, {}, 0)] },
      { ask: { q: 'We want the answer for k = 2. Which link of the ring must we cut?', right: 'From 3 to 4', wrong: ['From 2 to 3', 'From 4 to 5'] },
        note: 'The last 2 nodes, 4 and 5, come to the front. So the list must start at 4, and the cut is before it. Node 3 becomes the new last node, so we call it newTail. Node 4 is newHead.', panels: [links('the ring is cut after 3', a, [1, 2, -1, 4, 0], { newTail: 2, newHead: 3 }, { 3: 'hit', 4: 'hit' })] },
      { ask: { q: 'newTail starts on the head. How many steps must it take, for a list of n nodes?', right: 'n − k − 1', wrong: ['n − k', 'n − k + 1'] },
        note: 'k nodes go to the front, so n − k = 3 nodes stay before the cut. newTail must be the third one. It already stands on the first one, so it takes 2 steps. That is why the loop starts at i = 1.', panels: [list('three nodes stay before the cut', a, { newTail: 2 }, { 0: 'sel', 1: 'sel', 2: 'sel' }, 0)] },
      { ask: { q: 'Now k = 7, still with 5 nodes. Which smaller k gives the same list?', right: 'k = 2', wrong: ['k = 1', 'k = 3'] },
        note: 'After 5 places every node is back where it was. So 7 places are one full turn and 2 more. The remainder k % n removes all full turns. If it is 0, the list does not change at all.', panels: [table('full turns change nothing', [[4, 5, 1, 2, 3], a, [4, 5, 1, 2, 3]], ['k = 2', 'k = 5', 'k = 7'], undefined, { '0,0': 'hit', '0,1': 'hit', '2,0': 'hit', '2,1': 'hit' })] },
      { ask: { q: 'The cut is newTail.next = null. What must we do just before it?', right: 'Save newTail.next in a variable', wrong: ['Set tail.next back to null', 'Move newTail one node further'] },
        note: 'Only this link tells us where the new list starts. So we save it first, in newHead. Then we cut and return newHead.', panels: [list('the answer for k = 2', [4, 5, 1, 2, 3], { newHead: 0, newTail: 4 }, { 0: 'hit', 1: 'hit' })] },
    ];
  },
  parts: [
    { name: 'Short lists', lines: [2, 2], what: 'A list with no node or one node is returned as it is.', why: 'No rotation can change it. And an empty list has no last node that we could find.' },
    { name: 'Tail and length', lines: [3, 4], what: 'Walk to the last node and count the nodes.', why: 'One walk gives both: tail for the ring and n for the remainder and the cut.' },
    { name: 'Remove full turns', lines: [5, 6], what: 'Keep only the remainder of k. If it is 0, return the list.', why: 'We return before the ring is closed. A ring without a cut would never end.' },
    { name: 'Close the ring', lines: [7, 7], what: 'Link the last node to the head.', why: 'This is the only new link that a rotated list needs.' },
    { name: 'Find the cut', lines: [8, 9], what: 'Walk from the head to node number n − k.', why: 'It is the last of the nodes that stay behind the k moved ones.' },
    { name: 'Cut', lines: [10, 12], what: 'Save the node after newTail, end the list at newTail, and return the saved node.', why: 'After the cut, no link from newTail leads to the new head any more.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we make a large k small?', wrong: ['k = Math.min(k, n);', 'k = n % k;'], why: ['4 places in a list of 3 nodes are the same as 1 place, not as 3.', 'The remainder is taken the wrong way round. For n = 5 and k = 2 it gives 1.'] },
      { line: 9, q: 'How far does newTail walk?', wrong: ['for (let i = 0; i < n - k; i++) newTail = newTail.next;', 'for (let i = 1; i < k; i++) newTail = newTail.next;'], why: ['This is n − k steps. newTail already stands on node number 1, so it goes one node too far.', 'This stops on node number k from the front. That is a rotation to the left.'] },
      { line: 11, q: 'How is the ring opened?', wrong: ['tail.next = null;', 'newTail = null;'], why: ['This opens the ring at the old end. The result starts at newHead and stops at the old last node, so the first nodes are lost.', 'This only empties our variable. No link changes, so the ring stays closed and the list never ends.'] },
    ],
  },
  say: [
    'A rotation does not change the order round the list. It only changes where the list starts.',
    'So I find the last node and the length n, and link the last node to the head. Now it is a ring.',
    'Every n places bring the list back to its start, so I use k % n. If that is 0, I return the list before I make the ring.',
    'The last k nodes come to the front, so I cut after node number n − k. The node behind the cut is the new head.',
    'That is at most two walks over the list: O(n) time and O(1) space.',
  ],
});
})();
