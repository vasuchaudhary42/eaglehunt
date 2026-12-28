// Full lessons for js/problems/ll-1.js: which arrow is saved before another one changes, and what a dummy head is for.
(() => {
// One list. next: where each node points (index, −1 = null), left out when it is a plain list.
// cls: { index: class }. ptrs: [name, index, colour] for every variable that stands on a node.
const line = n => Array.from({ length: n }, (_, i) => (i + 1 < n ? i + 1 : -1));
const list = (label, vals, next, cls = {}, ptrs = []) => CH(label, vals, next || line(vals.length), { cls: i => cls[i] || '', ptrs: ptrs.map(([n, i, c]) => ({ n, i, c })) });

DSA.lesson(206, {
  // A list that never ends is shown up to the node where it goes round, so the learner can read it.
  call: (f, d) => { const out = [], seen = new Set(); let p = f(DSA.ll.from(d.a)); while (p) { if (seen.has(p)) { out.push(`back to ${p.val}, and round again`); break; } seen.add(p); out.push(p.val); p = p.next; } return out; },
  hand: {
    ask: 'Every arrow must turn around. In which order do we read the list afterwards?',
    why: '5 was the last node, so it is the first one now. It leads to 4, then 3, then 2. Node 1 is the new end.',
    wrong: [
      [[5, 1, 2, 3, 4], 'Only the last node was moved to the front here. The arrows between 1, 2, 3 and 4 must turn as well.'],
      [[1, 5, 4, 3, 2], 'Here node 1 kept its place at the front. It was the first node, so it must become the last one.'],
    ],
  },
  ideas: [
    {
      name: 'Turn each arrow', cx: ['O(n)', 'O(1)'],
      say: 'Walk over the list and remember the node before. At each node, turn the arrow to that node and step on.',
      code: ['function reverseList(head) {', '  let prev = null, cur = head;', '  while (cur) {', '    cur.next = prev;', '    prev = cur;', '    cur = cur.next;', '  }', '  return prev;', '}'],
      fails: { d: { a: [1, 2, 3, 4, 5] }, why: 'The step cur = cur.next comes after the turn. So it reads the new arrow. In the first round that arrow is null, and the loop ends after one node.' },
      learn: 'We use the same arrow twice: to go on and to turn it. After the turn, the way on is gone.',
    },
    {
      name: 'Keep all nodes', cx: ['O(n)', 'O(n)'],
      say: 'First put all nodes into an array, so none can get lost. Then link them from back to front.',
      code: ['function reverseList(head) {', '  const nodes = [];', '  for (let p = head; p; p = p.next) nodes.push(p);', '  for (let i = 0; i < nodes.length; i++) {', '    nodes[i].next = i > 0 ? nodes[i - 1] : null;', '  }', '  return nodes.length ? nodes[nodes.length - 1] : null;', '}'],
      extra: 'It is right and fast. But it keeps all n nodes, while each round needs only the one before and the one after.',
      learn: 'Three nodes are enough at any moment: the one before, the current one, and the next one.',
    },
  ],
  best: { name: 'Three pointers', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [1, 2, 3, 4, 5];
    return [
      { note: 'Each arrow is the next of a node. We are given only head, which is node 1. cur, the node we work on, starts there too. prev is the node before cur, so it starts at null. Look at the arrow 1 → 2: it is the only way to the nodes 2 to 5.', panels: [list('before the first turn', a, null, { 0: 'on' }, [['head', 0, 'p3'], ['cur', 0, 'p2']]), L('prev', ['null'])] },
      { ask: { q: 'Now we turn the arrow of node 1 to null and save nothing. Which variable still leads to node 2?', right: 'None of them', wrong: ['head, it holds the whole list', 'cur, through cur.next'] },
        note: 'head and cur are both node 1, and node 1 leads to null now. The nodes 2 to 5 still exist, but no variable can reach them. They are lost.', panels: [list('turned without saving: four nodes are lost', a, [-1, 2, 3, 4, -1], { 0: 'on', 1: 'bad', 2: 'bad', 3: 'bad', 4: 'bad' }, [['head', 0, 'p3'], ['cur', 0, 'p2']]), L('prev', ['null'])] },
      { note: 'The cure is one more variable, next. First next = cur.next keeps node 2. Only then does cur.next = prev turn the arrow. Node 1 leads to null now, as the last node must. The list is in two pieces, and we hold both of them.', panels: [list('saved first, then turned', a, [-1, 2, 3, 4, -1], { 0: 'on' }, [['cur', 0, 'p2'], ['next', 1, 'p3']]), L('prev', ['null'])] },
      { ask: { q: 'Both pointers must step on: prev to node 1, cur to node 2. What happens if cur moves first?', right: 'prev = cur then puts prev on node 2', wrong: ['Nothing, the order is free here', 'Node 3 is lost'] },
        note: 'So prev moves first, onto the node we just finished. Then cur goes to the saved node. From now on prev leads the turned piece, and cur leads the rest.', panels: [list('after round 1', a, [-1, 2, 3, 4, -1], { 0: 'pre', 1: 'on' }, [['prev', 0, 'p1'], ['cur', 1, 'p2']])] },
      { ask: { q: 'Round 2 does the same: save, turn, step on. After it we start at prev and follow the arrows. Which nodes do we meet?', right: '2, then 1', wrong: ['1, then 2', '2, then 3'] },
        note: 'next kept node 3, and the arrow of node 2 was turned to node 1. So the turned piece now begins with 2. Every round puts one more node at its front.', panels: [list('after round 2', a, [-1, 0, 3, 4, -1], { 0: 'pre', 1: 'pre', 2: 'on' }, [['prev', 1, 'p1'], ['cur', 2, 'p2']])] },
      { ask: { q: 'The loop stops when cur is null. Which variable is the first node of the answer?', right: 'prev', wrong: ['head', 'next'] },
        note: 'prev always leads the turned piece, and after round 5 that piece is the whole list. cur and next are null. head is still node 1, which has become the last node.', panels: [list('the end: cur is null', a, [-1, 0, 1, 2, 3], { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'pre', 4: 'hit' }, [['head', 0, 'p2'], ['prev', 4, 'p1']])] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'prev is null and cur is the first node. Go on while there is a node.', why: 'The first node gets prev as its new target. It becomes the last node, so that must be null.' },
    { name: 'Save', lines: [4, 4], what: 'Keep the next node in a variable.', why: 'The following line destroys the only arrow that leads there.' },
    { name: 'Turn', lines: [5, 5], what: 'Point the current node at the node before it.', why: 'This is the only line that changes the list. Each arrow is changed once.' },
    { name: 'Step on', lines: [6, 7], what: 'Move prev onto the current node, then move cur onto the saved one.', why: 'prev needs the old value of cur, so prev goes first.' },
    { name: 'Answer', lines: [9, 9], what: 'Return prev.', why: 'It is the last node that was turned. For an empty list it is still null, which is right too.' },
  ],
  build: {
    blocks: [[4, 4], [5, 5], [6, 6], [7, 7]],
    tips: [[1, 0, 'The arrow turns before the next node is saved, so the rest of the list is lost.'], [2, 1, 'prev moves onto cur before the arrow turns. The node would then point at itself.'], [3, 2, 'cur moves before prev has taken its old value. prev then lands one node too far.']],
  },
  say: [
    'I walk over the list once and turn each arrow to the node before.',
    'The arrow I turn is also my only way to the rest, so I save the next node first.',
    'After each round, prev leads the part that is already reversed, and cur leads the part that is still untouched.',
    'When cur is null, prev is the new head. That is O(n) time and O(1) space.',
  ],
});

DSA.lesson(92, {
  hand: {
    ask: 'Reverse only the nodes from position 2 to position 4. What is the new list?',
    why: 'Positions 2 to 4 hold 2, 3 and 4. They become 4, 3, 2. Node 1 stays in front and node 5 stays behind.',
    wrong: [
      [[1, 2, 5, 4, 3], 'This counts positions from 0, like array indexes. Here the first node is at position 1.'],
      [[5, 4, 3, 2, 1], 'The whole list is reversed here. Nodes outside the part must keep their places.'],
    ],
  },
  ideas: [
    {
      name: 'Nodes in an array', cx: ['O(n)', 'O(n)'],
      say: 'Put all nodes into an array. Reverse the part there, and then link all nodes again in the new order.',
      code: ['function reverseBetween(head, left, right) {', '  const nodes = [];', '  for (let p = head; p; p = p.next) nodes.push(p);', '  const part = nodes.slice(left - 1, right).reverse();', '  nodes.splice(left - 1, part.length, ...part);', '  for (let i = 0; i < nodes.length; i++) nodes[i].next = nodes[i + 1] || null;', '  return nodes[0];', '}'],
      extra: 'It is right and fast. But it stores every node and writes every link again, also those far away from the part.',
      learn: 'Inside the part this is the plain reversal of problem 206, and that one needs only three pointers.',
    },
    {
      name: 'Reverse the part only', cx: ['O(n)', 'O(1)'],
      say: 'Walk to the first node of the part. Then turn the arrows inside the part, exactly as in problem 206.',
      code: ['function reverseBetween(head, left, right) {', '  let cur = head, prev = null;', '  for (let i = 1; i < left; i++) cur = cur.next;', '  for (let i = left; i <= right; i++) {', '    const next = cur.next;', '    cur.next = prev;', '    prev = cur;', '    cur = next;', '  }', '  return head;', '}'],
      fails: { d: { a: [1, 2, 3, 4, 5], left: 2, right: 4 }, why: 'The part is reversed, but nobody joined it to the rest. Node 1 still leads to 2, and 2 now leads to null. So 4, 3 and 5 cannot be reached.' },
      learn: 'Two links are left to repair: the one into the part and the one out of it.',
    },
  ],
  best: { name: 'Reverse, then join', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [1, 2, 3, 4, 5], part = { 1: 'sel', 2: 'sel', 3: 'sel' };
    return [
      { note: 'The nodes 2, 3 and 4 are the part. We stop one node earlier: before stands on node 1. Its arrow leads into the part and must change later, so we have to keep this node.', panels: [list('before the reversal', a, null, part, [['before', 0, 'p3'], ['cur', 1, 'p2']])] },
      { ask: { q: 'The loop turns the arrows of 2, 3 and 4. prev starts at null. Where do prev and cur stand after it?', right: 'prev on 4, cur on 5', wrong: ['prev on 3, cur on 4', 'prev on 4, cur on 2'] },
        note: 'prev is the last node we turned, so it is the new front of the part. cur is the first node after the part. The arrow of 2 is null, and node 1 still leads to 2.', panels: [list('the part is turned, but not joined', a, [1, -1, 1, 2, -1], part, [['before', 0, 'p3'], ['prev', 3, 'p1'], ['cur', 4, 'p2']])] },
      { ask: { q: 'Node 2 is the end of the part now, so it must lead to 5. No variable stands on node 2. How do we reach it?', right: 'before.next is still node 2', wrong: ['prev.next is node 2', 'head is node 2'] },
        note: 'The old arrow 1 → 2 is wrong for the answer, but it is useful once more. before.next is node 2, so before.next.next = cur joins the end of the part to node 5.', panels: [list('the way out is joined: 2 → 5', a, [1, 4, 1, 2, -1], { ...part, 1: 'on' }, [['before', 0, 'p3'], ['prev', 3, 'p1'], ['cur', 4, 'p2']])] },
      { ask: { q: 'Go one step back. Suppose we first set before.next = prev. Which node gets the arrow in before.next.next = cur?', right: 'Node 4', wrong: ['Node 2, as before', 'Node 1'] },
        note: 'This is the wrong order. before.next is already node 4, so 4 gets the arrow to 5 and loses its arrow to 3. The nodes 3 and 2 drop out of the list.', panels: [list('wrong order: 3 and 2 are lost', a, [3, -1, 1, 4, -1], { 1: 'bad', 2: 'bad' }, [['before', 0, 'p3'], ['prev', 3, 'p1'], ['cur', 4, 'p2']])] },
      { note: 'In the right order, node 2 is joined first. Then before.next = prev writes over the old arrow, which nobody needs any more. Here are the nodes in their new order.', panels: [list('both links are repaired', [1, 4, 3, 2, 5], null, { 1: 'sel', 2: 'sel', 3: 'sel' }, [['before', 0, 'p3'], ['prev', 1, 'p1'], ['cur', 4, 'p2']])] },
      { ask: { q: 'Another list: 7, 8, 9 with positions 1 to 2. The part starts at the first node. What should before stand on?', right: 'On an extra node that we put in front', wrong: ['On the first node, 7', 'On nothing: before is null'], show: [list('another list: the part is 7, 8', [7, 8, 9], null, { 0: 'sel', 1: 'sel' })] },
        note: 'We make a node D, the dummy, and link it to the first node. Now every real node has a node in front, and the same lines work. The first node may change, so we return dummy.next.', panels: [list('D stands in front, so nothing is special', ['D', 8, 7, 9], null, { 0: 'pre', 1: 'sel', 2: 'sel' }, [['before', 0, 'p3'], ['prev', 1, 'p1'], ['cur', 3, 'p2']])] },
    ];
  },
  parts: [
    { name: 'Find the node before', lines: [2, 4], what: 'Start on the dummy and take left − 1 steps.', why: 'With left = 1 there are no steps, and before stays on the dummy.' },
    { name: 'Reverse the part', lines: [5, 11], what: 'The reversal with three pointers, for exactly right − left + 1 nodes.', why: 'Here we count and do not wait for null, because the list goes on after the part.' },
    { name: 'Join the way out', lines: [12, 12], what: 'Link the old first node of the part to cur.', why: 'It is found through before.next, so this must happen while that link is still old.' },
    { name: 'Join the way in', lines: [13, 13], what: 'Link the node before the part to prev.', why: 'prev is the node that was turned last, so it is the new front of the part.' },
    { name: 'Answer', lines: [14, 14], what: 'Return the node after the dummy.', why: 'head may be inside the part. Then it is no longer the first node.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How far does before walk from the dummy?', wrong: ['for (let i = 1; i <= left; i++) before = before.next;'], why: ['This is one step too far. before then stands on the first node of the part, not in front of it.'] },
      { line: 6, q: 'How many arrows do we turn?', wrong: ['for (let i = left; i < right; i++) {', 'while (cur) {'], why: ['This leaves out the last node of the part. Both ends belong to it.', 'This runs to the end of the list, so the nodes after the part are reversed too.'] },
      { line: 12, q: 'The part is turned. Which link do we write first?', wrong: ['before.next = prev;', 'prev.next = cur;'], why: ['This destroys the only way to the old first node. That node keeps null as its next, so the nodes after the part are lost.', 'prev is the new front of the part. It would jump over all other nodes of the part.'] },
      { line: 13, q: 'Which link do we write last?', wrong: ['before.next.next = cur;', 'dummy.next = prev;'], why: ['before still leads to the old first node. The other nodes of the part are never reached.', 'This is right only when the part starts at the first node. Otherwise all nodes in front of the part are lost.'] },
    ],
  },
  say: [
    'I walk to the node before the part, because its link has to change at the end.',
    'Then I reverse right minus left plus one nodes with the usual three pointers.',
    'After that, prev is the new front of the part and cur is the first node after it.',
    'I first link the old front to cur, which I reach through before.next. Only then I link before to prev.',
    'A dummy head covers the case where the part starts at the first node. It is O(n) time and O(1) space.',
  ],
});

DSA.lesson(25, {
  hand: {
    ask: 'k is 2. Reverse each group of two nodes. What is the new list?',
    why: 'The groups are 1, 2 and 3, 4. Each one is turned in its place. Node 5 is not a full group, so it stays as it is.',
    wrong: [
      [[3, 4, 1, 2, 5], 'Here the groups changed places, and the nodes inside kept their order. It must be the other way round.'],
      [[5, 4, 3, 2, 1], 'This reverses the whole list. Only the nodes inside one group change their order.'],
    ],
  },
  ideas: [
    {
      name: 'Reverse and recurse', cx: ['O(n)', 'O(n / k)'],
      say: 'Reverse the first k nodes. Then let the same function do the rest, and link the end of the group to its result.',
      code: ['function reverseKGroup(head, k) {', '  let prev = null, cur = head;', '  for (let i = 0; i < k && cur; i++) {', '    const next = cur.next;', '    cur.next = prev;', '    prev = cur;', '    cur = next;', '  }', '  if (cur) head.next = reverseKGroup(cur, k);', '  return prev;', '}'],
      fails: { d: { a: [1, 2, 3, 4, 5], k: 3 }, why: 'The second group has only the nodes 4 and 5. The code turns them, and only then finds out that a third node is missing.' },
      learn: 'Count k nodes first. Turn the arrows only when the group is full.',
    },
    {
      name: 'Count, then recurse', cx: ['O(n)', 'O(n / k)'],
      say: 'Walk to the kth node first. If it does not exist, return the nodes as they are. Else solve the rest and reverse this group in front of it.',
      code: ['function reverseKGroup(head, k) {', '  let kth = head;', '  for (let i = 1; i < k && kth; i++) kth = kth.next;', '  if (!kth) return head;', '  let prev = reverseKGroup(kth.next, k), cur = head;', '  for (let i = 0; i < k; i++) {', '    const next = cur.next;', '    cur.next = prev;', '    prev = cur;', '    cur = next;', '  }', '  return prev;', '}'],
      extra: 'It is right and fast. But every group waits until all groups behind it are done. That is up to n / k open calls on the stack.',
      learn: 'To work from front to back, we must hold the end of the finished part. The next group is joined there.',
    },
  ],
  best: { name: 'Group by group', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = ['D', 1, 2, 3, 4, 5];
    return [
      { note: 'k is 2. D is the dummy, an extra node in front of the list. groupPrev is always the node in front of the next group. From there kth takes 2 steps and lands on node 2, so the group 1, 2 is full.', panels: [list('the first group is full', a, null, { 0: 'pre', 1: 'sel', 2: 'sel' }, [['groupPrev', 0, 'p3'], ['kth', 2, 'p1']])] },
      { ask: { q: 'Node 1 will be the last node of its group. Its arrow is turned first. Where should it lead right away?', right: 'To node 3', wrong: ['To null, as in problem 206', 'To D'] },
        note: 'So we save node 3 as groupNext, and prev starts there, not at null. cur starts on node 1. The first turn, cur.next = prev, then joins this group to the rest.', panels: [list('ready to turn: prev starts behind the group', a, null, { 0: 'pre', 1: 'sel', 2: 'sel' }, [['cur', 1, 'p2'], ['prev', 3, 'p1'], ['groupNext', 3, 'p3']])] },
      { ask: { q: 'The arrows of node 1 and node 2 are turned. Which arrow is still wrong?', right: 'The arrow of D', wrong: ['The arrow of node 1', 'The arrow of node 2'] },
        note: 'Node 1 leads to 3 and node 2 leads to 1. But D still leads to node 1, so node 2 would be missing. D must lead to kth. Before that, we keep node 1 in first: D is our direct way to it.', panels: [list('the group is turned, the front is still old', a, [1, 3, 1, 4, 5, -1], { 0: 'on', 1: 'sel', 2: 'sel' }, [['groupPrev', 0, 'p3'], ['first', 1, 'p2'], ['kth', 2, 'p1']])] },
      { ask: { q: 'After groupPrev.next = kth the list reads D, 2, 1, 3, 4, 5. Where must groupPrev stand for the next group?', right: 'On node 1', wrong: ['On node 2', 'On node 3'] },
        note: 'groupPrev must stand in front of node 3. That is node 1, the old first node. It has moved to the end of its group. This is why we saved it.', panels: [list('one group is done', ['D', 2, 1, 3, 4, 5], null, { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'sel', 4: 'sel' }, [['groupPrev', 2, 'p3'], ['kth', 4, 'p1']])] },
      { note: 'The group 3, 4 goes the same way. While it is turned, node 1 still leads to 3. At the end groupPrev.next = kth sets 1 → 4. So the two groups are joined only now.', panels: [list('the second group is done', ['D', 2, 1, 4, 3, 5], null, { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'pre', 4: 'pre' }, [['groupPrev', 4, 'p3']])] },
      { note: 'kth starts on node 3 and tries 2 steps: node 5, then null. The group is not full, so we stop. Node 3 leads to 5 since the last reversal, so there is nothing to repair. We return D.next.', panels: [list('the rest is already joined', ['D', 2, 1, 4, 3, 5], null, { 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit', 5: 'hit' }, [['groupPrev', 4, 'p3']])] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Put a dummy in front. groupPrev starts on it.', why: 'The first group then has a node in front, like every later group.' },
    { name: 'Look ahead', lines: [4, 7], what: 'Walk k nodes on from groupPrev. Stop if the list ends first.', why: 'Nothing has changed yet, so a short group keeps its order.' },
    { name: 'Prepare', lines: [8, 9], what: 'Save the node after the group. prev starts there, cur on the first node of the group.', why: 'The first arrow we turn then joins the back of the group.' },
    { name: 'Turn the group', lines: [10, 15], what: 'The usual reversal, until cur reaches the node after the group.', why: 'That node belongs to the next group, so its arrow must stay.' },
    { name: 'Join the front', lines: [16, 18], what: 'Save the old first node, link groupPrev to kth, then move groupPrev on.', why: 'The old first node is the last of its group now, so it stands in front of the next one.' },
    { name: 'Answer', lines: [20, 20], what: 'Return the node after the dummy.', why: 'After the first group is turned, head is no longer the first node.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'Where do prev and cur start for one group?', wrong: ['let prev = null, cur = groupPrev.next;', 'let prev = groupNext, cur = kth;'], why: ['The old first node then leads to null. All nodes after this group are cut off.', 'Only the kth node is turned. The nodes of the group in front of it drop out of the list.'] },
      { line: 17, q: 'The group is turned. How is it joined to the part in front?', wrong: ['groupPrev.next = cur;', 'groupPrev = kth;'], why: ['cur is the node after the group, so the whole group is left out.', 'This moves our variable, but no arrow changes. The node in front still leads to the old first node.'] },
      { line: 18, q: 'Which node stands in front of the next group?', wrong: ['groupPrev = kth;', 'groupPrev = groupNext;'], why: ['kth is at the front of its group now. The next round would turn nodes that are already done.', 'This node is the first one of the next group, not the one in front. It would be left out of its own group.'] },
    ],
  },
  say: [
    'For each group I first walk k nodes ahead. If the group is not full, I stop and change nothing.',
    'Then I reverse the group with three pointers. prev starts at the node after the group, so the back is joined at once.',
    'After the reversal I link the node in front of the group to the kth node.',
    'The old first node is now the end of the group, so it is the node in front of the next one.',
    'Every node is counted once and turned once: O(n) time, and O(1) space because there is no recursion.',
  ],
});

DSA.lesson(21, {
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a), DSA.ll.from(d.b))),
  hand: {
    ask: 'Join both sorted lists into one sorted list. What is the result?',
    why: 'All six nodes are in the result. The values 1 and 4 stand in both lists, so each of them appears twice.',
    wrong: [
      [[1, 2, 3, 4], 'Equal values were dropped here. Every node of both lists must stay.'],
      [[1, 2, 4, 1, 3, 4], 'The second list was put behind the first one. But the result must be sorted.'],
    ],
  },
  ideas: [
    {
      name: 'Collect and sort', cx: ['O((m + n) log(m + n))', 'O(m + n)'],
      say: 'Put all nodes into one array, sort it by value, and link the nodes in that order.',
      code: ['function mergeTwoLists(a, b) {', '  const nodes = [];', '  for (let p = a; p; p = p.next) nodes.push(p);', '  for (let p = b; p; p = p.next) nodes.push(p);', '  nodes.sort((x, y) => x.val - y.val);', '  for (let i = 0; i < nodes.length; i++) nodes[i].next = nodes[i + 1] || null;', '  return nodes[0] || null;', '}'],
      extra: 'It is right. But it needs an array for all nodes, and it sorts values that already came in sorted order.',
      learn: 'Both lists are sorted already. We should only have to choose between them.',
    },
  ],
  best: { name: 'Take the smaller front', cx: ['O(m + n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'Another example: 2, 6 and 1, 7, 9. Which nodes must we compare to find the smallest of all?', right: 'Only the two front nodes', wrong: ['All five nodes', 'The front and the end of each list'], show: [list('list a', [2, 6]), list('list b', [1, 7, 9])] },
      note: 'Behind a front node there are no smaller values, because the list is sorted. So the smallest node is one of the two fronts. a and b stand on them. Here it is the 1.', panels: [list('list a', [2, 6], null, { 0: 'on' }, [['a', 0, 'p1']]), list('list b', [1, 7, 9], null, { 0: 'hit' }, [['b', 0, 'p2']])] },
    { note: 'To add a node, we write its address into the arrow of the last node: tail.next. But the result has no node yet. So we start with an extra node D, the dummy. tail stands on it, and the first node is added like all others.', panels: [list('the result', ['D'], null, { 0: 'pre' }, [['tail', 0, 'p3']]), list('list a', [2, 6], null, {}, [['a', 0, 'p1']]), list('list b', [1, 7, 9], null, {}, [['b', 0, 'p2']])] },
    { note: 'Node 1 hangs on D now. We did not touch the arrow of node 1, so it still leads to 7. b uses this arrow to step on to 7. Then tail moves to node 1.', panels: [list('result, with list b still behind it', ['D', 1, 7, 9], null, { 0: 'pre', 1: 'hit' }, [['tail', 1, 'p3'], ['b', 2, 'p2']]), list('list a', [2, 6], null, {}, [['a', 0, 'p1']])] },
    { ask: { q: 'The smaller front is now 2. tail.next = a changes the arrow 1 → 7 to 1 → 2. Is node 7 lost?', right: 'No, b stands on it', wrong: ['Yes, that was the only way to it', 'No, node 2 leads to it'] },
      note: 'Writing over this arrow is safe, because b has already moved. Only then a steps on to 6 and tail to 2. In every round the node behind tail is held by a or by b.', panels: [list('result, with list a still behind it', ['D', 1, 2, 6], null, { 0: 'pre', 1: 'hit', 2: 'hit' }, [['tail', 2, 'p3'], ['a', 3, 'p1']]), list('list b', [7, 9], null, {}, [['b', 0, 'p2']])] },
    { note: 'In the next round 6 is smaller than 7, so 6 is added too. a is null now, because 6 was the last node of its list. b still holds 7 and 9.', panels: [list('the result', ['D', 1, 2, 6], null, { 0: 'pre', 1: 'hit', 2: 'hit', 3: 'hit' }, [['tail', 3, 'p3']]), list('list b', [7, 9], null, {}, [['b', 0, 'p2']])] },
    { ask: { q: 'Two nodes are left, 7 and 9. How many arrows must we still write?', right: 'One', wrong: ['Two, one for each node', 'None, they are already in the result'] },
      note: '7 already leads to 9, and both are at least as big as 6. So tail.next = b brings the whole rest along. We return the node after D, because D is not part of the answer.', panels: [list('one arrow, 6 → 7, joins the rest', ['D', 1, 2, 6, 7, 9], null, { 0: 'pre', 1: 'hit', 2: 'hit', 3: 'on', 4: 'hit', 5: 'hit' }, [['tail', 3, 'p3'], ['b', 4, 'p2']])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Make the dummy and put tail on it.', why: 'Now there is always a last node to write to, even before the first real one.' },
    { name: 'Take the smaller front', lines: [3, 5], what: 'While both lists have a node, link the smaller front and move on in that list.', why: 'Link first, then move. After the move, the variable no longer stands on the node we want.' },
    { name: 'Move the tail', lines: [6, 6], what: 'Step onto the node that was just added.', why: 'The next node must hang on this one.' },
    { name: 'Attach the rest', lines: [8, 8], what: 'Link the list that still has nodes.', why: 'At most one list has nodes left, and it is sorted and linked already.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the node after the dummy.', why: 'If both lists are empty, this is null, as the task asks.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do we compare two fronts?', wrong: ['while (a || b) {'], why: ['When one list has ended, there is nothing to compare with. Reading val from null stops the code with an error.'] },
      { line: 4, q: 'When do we take the front of a?', wrong: ['if (a.val >= b.val) { tail.next = a; a = a.next; }', 'if (a.val <= tail.val) { tail.next = a; a = a.next; }'], why: ['This takes the larger front, so the result is not sorted.', 'tail is already in the result. The choice is between the two nodes that still wait, a and b.'] },
      { line: 6, q: 'What prepares tail for the next round?', wrong: ['tail = dummy.next;'], why: ['tail goes back to the first node in every round. The next link then writes over the one we made before.'] },
      { line: 8, q: 'One list is empty. What is left to do?', wrong: ['tail.next = a;', 'tail.next = null;'], why: ['If a is the list that ended, this links null. The rest of b is lost.', 'The nodes left in the other list belong to the result too. This cuts them off.'] },
    ],
  },
  say: [
    'Both lists are sorted, so the smallest node left is always one of the two front nodes.',
    'I link the smaller one behind the tail, move on in its list, and move the tail.',
    'I start from a dummy node, so the first node needs no special case.',
    'When one list ends, one link attaches the rest of the other. That is O(m + n) time and O(1) space, because I reuse the nodes.',
  ],
});

DSA.lesson(2, {
  hand: {
    ask: 'The first node is the ones digit. Which list is the sum?',
    why: 'The lists stand for 342 and 465. The sum is 807. With the ones digit first, that is 7, 0, 8.',
    wrong: [
      [[8, 0, 7], 'The digits stand in the order in which we write 807. The answer must start with the ones digit.'],
      [[7, 10, 7], 'Each pair is added alone. But a node holds one digit, so the 1 of 10 must go on to the next column.'],
    ],
  },
  ideas: [
    {
      name: 'Turn into numbers', cx: ['O(m + n)', 'O(max(m, n))'],
      say: 'Read each list as a normal number, add the two numbers, and write the digits of the sum into a new list.',
      code: ['function addTwoNumbers(l1, l2) {', '  const read = l => {', '    let n = 0;', '    for (let place = 1; l; l = l.next, place *= 10) n += l.val * place;', '    return n;', '  };', '  const digits = String(BigInt(read(l1) + read(l2)));', '  let head = null;', '  for (const c of digits) head = { val: Number(c), next: head };', '  return head;', '}'],
      fails: { d: { a: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], b: [1] }, why: 'The first list has 18 digits. A normal JavaScript number is exact only up to about 16 digits, so the small digits get lost. A list may even have 100 digits.' },
      learn: 'Never build the whole number. Work on one digit at a time, as on paper.',
    },
    {
      name: 'Add pair by pair', cx: ['O(min(m, n))', 'O(1)'],
      say: 'Walk both lists together. Add the two digits and the carry, which is the 1 that goes on to the next column. Write one digit per step.',
      code: ['function addTwoNumbers(l1, l2) {', '  let head = null, tail = null, carry = 0;', '  while (l1 && l2) {', '    const sum = l1.val + l2.val + carry;', '    carry = sum > 9 ? 1 : 0;', '    const node = { val: sum % 10, next: null };', '    if (tail) tail.next = node; else head = node;', '    tail = node;', '    l1 = l1.next; l2 = l2.next;', '  }', '  return head;', '}'],
      fails: { d: { a: [9, 9, 9], b: [9, 9] }, why: 'This is 999 + 99 = 1098. The loop ends with the shorter list. So the last 9 of the first list and the carry are never added.' },
      learn: 'The work is done only when three things are used up: both lists and the carry.',
    },
  ],
  best: { name: 'Column by column', cx: ['O(max(m, n))', 'O(1)'] },
  see: () => {
    const heads = ['ones', 'tens', '100s', '1000s'], rows = ['carry', 'l1', 'l2', 'sum'];
    // c = the column we work on; carry and sum are filled up to where we are.
    const paper = (label, carry, sum, c) => G(label, [carry, [9, 9, 9, ''], [9, 9, '', ''], sum].map((r, k) => heads.map((_, j) => ({ v: r[j] === undefined ? '' : r[j], c: j === c ? (k === 3 ? 'hit' : 'on') : j < c ? 'pre' : '' }))), { rh: rows, ch: heads });
    return [
      { note: 'Another example: 999 + 99. On paper we start with the ones digits, and the lists start with them too. So one walk from the front meets the columns in the right order. The carry starts at 0.', panels: [paper('999 + 99, the ones digit on the left', [0], [], 0)] },
      { ask: { q: 'In the first column 9 + 9 = 18. What do we write, and what do we carry?', right: 'Write 8, carry 1', wrong: ['Write 1, carry 8', 'Write 18, carry 0'] },
        note: 'sum % 10 gives the digit 8. Math.floor(sum / 10) gives the carry 1. The carry can never be more than 1, because the largest sum of a column is 9 + 9 + 1 = 19.', panels: [paper('the ones column is done', [0, 1], [8], 0)] },
      { note: 'The tens column is 9 + 9 + 1 = 19: write 9, carry 1. Every digit becomes a new node behind tail. D is a dummy, an extra first node. With it, the first digit needs no if as in the code before.', panels: [paper('two columns are done', [0, 1, 1], [8, 9], 1), list('the answer list', ['D', 8, 9], null, { 0: 'pre', 1: 'hit', 2: 'hit' }, [['tail', 2, 'p3']])] },
      { ask: { q: 'l2 has ended, and l1 still has a 9. When we merge two lists, we attach the rest whole. Can we do this here?', right: 'No, the carry can still change it', wrong: ['Yes, l2 has nothing more to add', 'No, both lists must first get the same length'] },
        note: 'A missing digit counts as 0, so the column is 9 + 0 + 1 = 10: write 0, carry 1. Attaching the 9 would have been wrong.', panels: [paper('the missing digit counts as 0', [0, 1, 1, 1], [8, 9, 0], 2), list('the answer list', ['D', 8, 9, 0], null, { 0: 'pre', 1: 'hit', 2: 'hit', 3: 'hit' }, [['tail', 3, 'p3']])] },
      { ask: { q: 'Now both lists have ended, and the answer list reads 8, 9, 0. What is still to do?', right: 'Add one more node, 1', wrong: ['Nothing, all digits are added', 'Change the last node from 0 to 10'] },
        note: 'The carry is still 1. One more column gives 0 + 0 + 1 = 1. Then the carry is 0 and nothing is left. The answer after D reads 8, 9, 0, 1, which is 1098.', panels: [paper('the carry gets its own column', [0, 1, 1, 1], [8, 9, 0, 1], 3), list('the answer list', ['D', 8, 9, 0, 1], null, { 0: 'pre', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit' }, [['tail', 4, 'p3']])] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'A dummy with tail on it, and a carry of 0.', why: 'The first digit is then added in the same way as all others.' },
    { name: 'Go on while work is left', lines: [4, 4], what: 'Run while l1, l2 or the carry has something.', why: 'Each of the three alone is reason enough for one more column.' },
    { name: 'Add one column', lines: [5, 6], what: 'Add both digits and the old carry. Then work out the new carry.', why: 'A list that has ended gives 0. That changes nothing in the sum.' },
    { name: 'Write one digit', lines: [7, 8], what: 'Hang a new node behind tail and step onto it.', why: 'The node takes only the last digit of the sum. The rest is in the carry.' },
    { name: 'Next column', lines: [9, 10], what: 'Move on in each list that still has a node.', why: 'A list that has ended is null, and null has no next.' },
    { name: 'Answer', lines: [12, 12], what: 'Return the node after the dummy.', why: 'The dummy holds no digit.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is there still a column to add?', wrong: ['while (l1 && l2) {', 'while (l1 || l2) {'], why: ['This stops with the shorter list. The other digits of the longer list are lost.', 'If the last column gives a carry, it is never written. 5 + 5 would give only 0.'] },
      { line: 5, q: 'What belongs to the sum of one column?', wrong: ['const sum = l1.val + l2.val + carry;', 'const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0);'], why: ['One list may have ended. Reading val from null stops the code with an error.', 'The 1 from the column before is missing, so 10 or more in one column never reaches the next.'] },
      { line: 6, q: 'What goes on to the next column?', wrong: ['carry = sum > 10 ? 1 : 0;'], why: ['A sum of exactly 10 has a carry too: write 0, carry 1.'] },
      { line: 7, q: 'What does the new node hold?', wrong: ['tail.next = { val: sum, next: null };', 'tail.next = { val: carry, next: null };'], why: ['The sum can be 10 or more, but a node holds one digit.', 'The carry belongs to the next column. This column keeps the last digit of the sum.'] },
    ],
  },
  say: [
    'The lists start with the ones digit, so I can add column by column in one walk, as on paper.',
    'In each column I add both digits and the carry. I write sum modulo 10 and carry the rest, which is 0 or 1.',
    'If one list is shorter, its missing digits count as 0.',
    'I go on while there is a digit in either list or a carry. Otherwise 5 plus 5 would lose its 1.',
    'That is O(max(m, n)) time, and only O(1) space besides the answer.',
  ],
});

DSA.lesson(82, {
  hand: {
    ask: 'Remove every value that appears more than once. Which nodes are left?',
    why: 'The 3 and the 4 appear twice, so all four of these nodes go. 1, 2 and 5 appear once and stay.',
    wrong: [
      [[1, 2, 3, 4, 5], 'One copy of 3 and of 4 was kept here. In this task a repeated value goes completely.'],
      [[3, 4], 'These are the values that must go. The answer has the other ones.'],
    ],
  },
  ideas: [
    {
      name: 'Count the values', cx: ['O(n)', 'O(n)'],
      say: 'Count each value in a map. Then build the list again from the nodes whose value has the count 1.',
      code: ['function deleteDuplicates(head) {', '  const count = new Map();', '  for (let p = head; p; p = p.next) count.set(p.val, (count.get(p.val) || 0) + 1);', '  const kept = [];', '  for (let p = head; p; p = p.next) if (count.get(p.val) === 1) kept.push(p);', '  for (let i = 0; i < kept.length; i++) kept[i].next = kept[i + 1] || null;', '  return kept[0] || null;', '}'],
      extra: 'It is right and fast. But the map and the list can hold n entries. It would work in the same way on an unsorted list.',
      learn: 'The list is sorted, so equal values stand side by side. A look at the next node replaces the map.',
    },
    {
      name: 'Drop equal neighbours', cx: ['O(n)', 'O(1)'],
      say: 'Compare each node with the next one. If they are equal, take the node out. Else keep it and go on.',
      code: ['function deleteDuplicates(head) {', '  let prev = null, cur = head;', '  while (cur) {', '    if (cur.next && cur.next.val === cur.val) {', '      if (prev) prev.next = cur.next; else head = cur.next;', '    } else prev = cur;', '    cur = cur.next;', '  }', '  return head;', '}'],
      fails: { d: { a: [1, 2, 3, 3, 4, 4, 5] }, why: 'The first 3 is taken out, because another 3 follows it. But the second 3 is followed by a 4. It looks like a single value, so it stays.' },
      learn: 'Decide once for the whole group. If the first two nodes are equal, remember the value and drop every copy.',
    },
  ],
  best: { name: 'Cut out whole groups', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = ['D', 2, 2, 3, 3, 4];
    return [
      { note: 'Another example: 2, 2, 3, 3, 4. Here even the first node must go. So we put an extra node D, the dummy, in front. prev is the last node that surely stays. No real node is safe yet, so prev is on D. cur is on the first node of a group.', panels: [list('a group of 2s begins', a, null, { 0: 'pre', 1: 'on', 2: 'sel' }, [['prev', 0, 'p1'], ['cur', 1, 'p2']])] },
      { ask: { q: 'cur walks on to the first node that is not 2. Which arrow must change to remove the group?', right: 'Only the arrow of D', wrong: ['The arrow of the last 2', 'The arrows of both 2s'] },
        note: 'prev.next = cur makes D lead to the first 3. From D nobody reaches the 2s any more, so they are out. This is why prev waits in front of the group: a node cannot tell who points at it.', panels: [list('one arrow jumps over the group', a, [3, 2, 3, 4, 5, -1], { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'on' }, [['prev', 0, 'p1'], ['cur', 3, 'p2']])] },
      { ask: { q: 'cur is on a 3 now, and D leads to it. Should prev move onto this 3?', right: 'No, this 3 is not checked yet', wrong: ['Yes, it is part of the list now', 'No, prev moves only at the end of the list'] },
        note: 'The next node is a 3 too, so this group goes as well. If prev stood on the first 3, that 3 would stay in the list. So after a cut, prev does not move.', panels: [list('the list now: prev waits on D', ['D', 3, 3, 4], null, { 0: 'pre', 1: 'on', 2: 'sel' }, [['prev', 0, 'p1'], ['cur', 1, 'p2']])] },
      { note: 'cur walks over the 3s to node 4. The same arrow of D is written again and leads to 4. The first jump was only for the moment.', panels: [list('the arrow of D changes again', ['D', 3, 3, 4], [3, 2, 3, -1], { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'on' }, [['prev', 0, 'p1'], ['cur', 3, 'p2']])] },
      { ask: { q: 'Is node 4 single? With which node must we compare it?', right: 'Only with the node after it', wrong: ['Only with the node before it', 'With both of its neighbours'] },
        note: 'cur always starts on the first node of a group, so no equal node can stand before it. No equal node follows either. The 4 stays, and now prev may move onto it.', panels: [list('4 is safe, prev moves', ['D', 4], null, { 0: 'pre', 1: 'hit' }, [['prev', 1, 'p1']])] },
      { note: 'Which node do we return? head is still the first 2, and that node was cut out. But D always leads to the first node that stayed. So the answer is dummy.next.', panels: [list('head is not in the answer', ['D', 2, 2, 3, 3, 4], [5, 2, 3, 4, 5, -1], { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'bad', 4: 'bad', 5: 'hit' }, [['head', 1, 'p2']])] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Put a dummy in front. prev starts on it, cur on the first node.', why: 'The first node may go too. Then the dummy is the node in front of the cut.' },
    { name: 'Is it a group?', lines: [4, 5], what: 'Compare the value of cur with the next node, if there is one.', why: 'The list is sorted, so every copy stands directly behind the first one.' },
    { name: 'Cut the group', lines: [6, 8], what: 'Remember the value, walk past all its copies, and link prev to the node after them.', why: 'prev stays where it is, because the new cur may begin another group.' },
    { name: 'Keep a single node', lines: [9, 12], what: 'Move prev onto cur, and cur to the next node.', why: 'This is the only place where prev moves, so prev never stands on a node that goes.' },
    { name: 'Answer', lines: [14, 14], what: 'Return the node after the dummy.', why: 'If nothing is left, this is null.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'How far does cur walk in a group?', wrong: ['while (cur.next && cur.next.val === dup) cur = cur.next;'], why: ['cur stops on the last copy, not behind it. That copy then looks like a single value and stays.'] },
      { line: 8, q: 'cur is behind the group. How is the group taken out?', wrong: ['prev.next = cur; prev = cur;', 'prev = cur;'], why: ['prev moves onto a node that nobody has checked. If a second group begins there, its first copy stays.', 'Only our variable moves. No arrow changes, so the group stays in the list.'] },
      { line: 10, q: 'cur is a single node. What does prev do?', wrong: ['prev.next = cur;'], why: ['prev never moves then. The next link is written at the same place and drops the nodes we wanted to keep.'] },
    ],
  },
  say: [
    'The list is sorted, so all copies of a value stand together. One look at the next node tells me if a group begins.',
    'prev stands on the last node that surely stays. cur walks past the whole group, and then I link prev to cur.',
    'After a cut, prev must not move, because the node under cur may begin the next group.',
    'The first node may be removed as well, so I start with a dummy head.',
    'It is one pass: O(n) time and O(1) space.',
  ],
});

DSA.lesson(86, {
  // A list that never ends is shown up to the node where it goes round, so the learner can read it.
  call: (f, d) => { const out = [], seen = new Set(); let p = f(DSA.ll.from(d.a), d.x); while (p) { if (seen.has(p)) { out.push(`back to ${p.val}, and round again`); break; } seen.add(p); out.push(p.val); p = p.next; } return out; },
  hand: {
    ask: 'x is 3. All values below 3 come first. Which list is right?',
    why: 'Below 3 are 1, 2 and 0, in this order. The others are 4, 3 and 5, in this order. No group changes its own order.',
    wrong: [
      [[0, 1, 2, 3, 4, 5], 'This is sorted. The task only makes two groups, and inside each group the old order stays.'],
      [[1, 2, 0, 3, 4, 5], 'The 3 was put between the two groups. But it belongs to the second group, and there it stands behind the 4.'],
    ],
  },
  ideas: [
    {
      name: 'Swap the values', cx: ['O(n)', 'O(1)'],
      say: 'As in quicksort: keep the place for the next small value. When you find a small value, swap it into that place.',
      code: ['function partition(head, x) {', '  let place = head;', '  for (let cur = head; cur; cur = cur.next) {', '    if (cur.val < x) {', '      const v = place.val;', '      place.val = cur.val;', '      cur.val = v;', '      place = place.next;', '    }', '  }', '  return head;', '}'],
      fails: { d: { a: [1, 4, 3, 2, 5, 0], x: 3 }, why: 'The small values are right. But the swap with 2 throws the 4 behind the 3, and the swap with 0 throws the 3 behind the 5. The second group lost its order.' },
      learn: 'Do not swap. When each node goes to the end of its own group, the order stays.',
    },
    {
      name: 'Two arrays', cx: ['O(n)', 'O(n)'],
      say: 'Put the small nodes into one array and the others into a second one. Then link all nodes in this order.',
      code: ['function partition(head, x) {', '  const small = [], big = [];', '  for (let p = head; p; p = p.next) (p.val < x ? small : big).push(p);', '  const nodes = small.concat(big);', '  for (let i = 0; i < nodes.length; i++) nodes[i].next = nodes[i + 1] || null;', '  return nodes[0] || null;', '}'],
      extra: 'It is right and fast. But it stores all n nodes a second time, although we only ever add at the end of a group.',
      learn: 'To add at the end, we need only the last node. So each group can be a linked list with a tail pointer.',
    },
  ],
  best: { name: 'Two lists, then join', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [1, 4, 3, 2, 5, 0];
    return [
      { note: 'Both groups start empty. S and B are dummies, extra nodes in front of the small list and the big list. In the code they are small and big. s and b always stand on the last node of their list.', panels: [list('input, x = 3', a, null, { 0: 'on' }, [['cur', 0, 'p2']]), list('small list', ['S'], null, { 0: 'pre' }, [['s', 0, 'p1']]), list('big list', ['B'], null, { 0: 'pre' }, [['b', 0, 'p3']])] },
      { ask: { q: 'We hang node 1 behind S. In a reversal we saved cur.next first. Is this needed here?', right: 'No, only the arrow of S changes', wrong: ['Yes, the rest of the input is lost otherwise', 'No, because node 1 is small'] },
        note: 'Adding a node changes the arrow of the last node, not the arrow of cur. Node 1 still leads to 4, so cur can go on. Then 4 is added behind B in the same way. No arrow between the input nodes has changed yet.', panels: [list('all nodes, after 1 and 4 are placed', a, null, { 0: 'sel', 1: 'r2', 2: 'on' }, [['s', 0, 'p1'], ['b', 1, 'p3'], ['cur', 2, 'p2']]), L('small list', ['S', 1]), L('big list', ['B', 4])] },
      { note: 'Then come 3 and 2. For the 2, s is on node 1, so s.next = cur turns the old arrow 1 → 4 into 1 → 2. Node 4 is not lost, because B leads to it. An old arrow is written over when the next node of the same group comes.', panels: [list('all nodes, after 3 and 2 are placed', a, [3, 2, 3, 4, 5, -1], { 0: 'sel', 1: 'r2', 2: 'r2', 3: 'sel', 4: 'on' }, [['s', 3, 'p1'], ['b', 2, 'p3'], ['cur', 4, 'p2']]), L('small list', ['S', 1, 2]), L('big list', ['B', 4, 3])] },
      { ask: { q: 'The last two nodes, 5 and 0, are placed in the same way. Which node keeps an old arrow that is wrong?', right: '5, the last big node', wrong: ['2, because it led to 5', 'None, every arrow was written again'] },
        note: 'The 2 got a new arrow when 0 came. But no big node came after 5, so nobody wrote over its arrow. It still leads to 0, its neighbour in the input. And 0 is in the small list.', panels: [list('small list', ['S', 1, 2, 0], null, { 0: 'pre', 1: 'sel', 2: 'sel', 3: 'sel' }, [['s', 3, 'p1']]), list('big list, with the old arrow 5 → 0', ['B', 4, 3, 5, 0], null, { 0: 'pre', 1: 'r2', 2: 'r2', 3: 'r2', 4: 'bad' }, [['b', 3, 'p3']])] },
      { ask: { q: 'Now we join the lists: 0 gets an arrow to 4. What happens if 5 → 0 stays?', right: 'The list goes round for ever', wrong: ['The nodes 1 and 2 are lost', 'The 0 stands in the list twice, then it ends'] },
        note: 'From 0 we go to 4, 3, 5 and back to 0. Nobody who reads this list comes to an end. So the last big node must get null: b.next = null.', panels: [list('without b.next = null: a circle (0 stands at index 2)', [1, 2, 0, 4, 3, 5], [1, 2, 3, 4, 5, 2], { 2: 'bad', 5: 'bad' })] },
      { note: 'With 5 → null the join is safe. s.next = big.next links 0 to node 4, the first real node of the big list, and not to the dummy B. The answer starts at small.next.', panels: [list('the answer', [1, 2, 0, 4, 3, 5], null, { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'r2', 4: 'r2', 5: 'r2' }, [['s', 2, 'p1'], ['b', 5, 'p3']])] },
    ];
  },
  parts: [
    { name: 'Two empty lists', lines: [2, 3], what: 'One dummy for each group, and a tail on each dummy.', why: 'We do not know which node comes first in a group. With a dummy we need not ask.' },
    { name: 'Hand out the nodes', lines: [4, 7], what: 'Hang each node behind the tail of its group, and move that tail.', why: 'The nodes come in input order and are added at the end. So each group keeps its order.' },
    { name: 'End the big list', lines: [8, 8], what: 'Set the arrow of the last big node to null.', why: 'It is the last node of the answer. Its old arrow may lead back to a small node.' },
    { name: 'Join', lines: [9, 9], what: 'Link the last small node to the first real big node.', why: 'If there is no small node, s is still the dummy. The answer then starts with the big list.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the node after the small dummy.', why: 'head may be a big node, and then it is no longer the first one.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which nodes go to the small list?', wrong: ['if (cur.val <= x) { s.next = cur; s = cur; }', 'if (cur.val > x) { s.next = cur; s = cur; }'], why: ['A node equal to x belongs to the second group. Small means less than x.', 'This puts the large values in front.'] },
      { line: 8, q: 'All nodes are placed. What must happen before the join?', wrong: ['b = null;', 's.next = null;'], why: ['This only empties our variable. The arrow of the last big node stays, and the list can go round in a circle.', 'The join writes s.next anyway. The old arrow of the last big node is the danger.'] },
      { line: 9, q: 'How are the two lists joined?', wrong: ['s.next = big;', 'small.next = big.next;'], why: ['big is the dummy. It holds no value and must not be in the answer.', 'This writes over the arrow to the first small node. All small nodes are lost.'] },
      { line: 10, q: 'Where does the answer start?', wrong: ['return head;', 'return small;'], why: ['head may be a big node. Then the small nodes in front of it are missing.', 'small is the dummy, so the answer would start with a node that has no value.'] },
    ],
  },
  say: [
    'Each group must keep its order, so I do not swap. I add every node to the end of its own list.',
    'I use two dummy heads and two tails, one for the small nodes and one for the rest.',
    'At the end, the last big node may still point at a small node. I set its next to null, or the list becomes a circle.',
    'Then I link the small list to the first real node of the big list. That is O(n) time and O(1) space.',
  ],
});
})();
