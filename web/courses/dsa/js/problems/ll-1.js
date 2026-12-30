// Linked lists, part 1: reversing with three pointers, and the dummy head.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/ll-1.js
(() => {
// A list is drawn from node ids. vals[id] is the value, nx[id] is the id of the next node (−1 for null).
const walk = (nx, from) => { const out = []; for (let p = from, g = 0; p !== -1 && g < 99; p = nx[p], g++) out.push(p); return out; };
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list)].filter(x => x !== right).slice(0, 2); return out.length ? out : ['Nothing changes']; };
// Draws the nodes in the order `ord`. The chain panel can draw a link only between neighbours,
// so every other link (a jump over nodes, or null in the middle) is listed in a second panel.
const drawList = (label, vals, nx, ord, o = {}) => {
  const pos = {}; ord.forEach((id, p) => { pos[id] = p; });
  const next = ord.map(id => (nx[id] === -1 || pos[nx[id]] === undefined ? -1 : pos[nx[id]]));
  const far = [];
  ord.forEach((id, p) => { const t = next[p], drawn = t === p + 1 || (t === p - 1 && t >= 0) || (t === -1 && p === ord.length - 1); if (!drawn) far.push(`${vals[id]} → ${t === -1 ? 'null' : vals[nx[id]]}`); });
  const ptrs = (o.ptrs || []).filter(q => q.i !== -1 && pos[q.i] !== undefined).map(q => ({ n: q.n, i: pos[q.i], c: q.c }));
  const panels = [CH(label, ord.map(id => vals[id]), next, { cls: p => (o.cls ? o.cls(ord[p]) : ''), ptrs })];
  if (far.length) panels.push(L('links not drawn above', far));
  return panels;
};

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 206, anim: 'revll',
  full: {
    text: [
      'You get head, the first node of a singly linked list. Every node holds a value (val) and a link to the node after it (next). The next of the last node is null.',
      'Reverse the list: the last node becomes the first one, and every link leads to the node that stood in front before.',
      ['Use the nodes you are given and change their links. Aim for O(1) extra space.', 'The old first node becomes the last one, so its next must be null.', 'The list may be empty. Then head is null and you return null.'],
      'Return the first node of the reversed list.',
    ],
    input: [['head', 'ListNode', 'the first node of the list; the examples show the values in order']],
    output: ['ListNode', 'the first node of the reversed list'],
    limits: ['0 ≤ number of nodes ≤ 5000', '−5000 ≤ node value ≤ 5000'],
    fits: d => d.a.length <= 5000 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 5000),
    notes: [
      'The list 1 → 2 → 3 → 4 → 5 becomes 5 → 4 → 3 → 2 → 1. Node 5 is the new first node.',
      'Node 9 now leads to node 7, and node 7 is the end of the list.',
      'A list with one node is the same in both directions.',
    ],
  },
  ask: 'Reverse a singly linked list and return its new head. The last node becomes the first, and every link points the other way.',
  signals: ['The order of a list must be turned around without building a second list.', 'It is a building block: many harder list problems reverse a part of the list.'],
  hints: ['Each node only knows the node after it. What must change inside a node so that the list runs the other way?', 'Every link must point at the node before. If you change a link too early, you can no longer reach the rest of the list.', 'Keep prev and cur. Save cur.next, point cur back at prev, then move both one step forward. When cur is null, prev is the new head.'],
  idea: 'The nodes before cur always form a finished reversed list, and prev is its head. Each step moves one more node to the front of that list. When cur runs off the end, prev is the head of the whole reversed list.',
  steps: ['Set prev = null and cur = head.', 'While cur is not null, repeat the next three steps.', 'Save next = cur.next.', 'Set cur.next = prev.', 'Move prev to cur and cur to next.', 'When cur is null, return prev.'],
  key: 'Turn one arrow at a time. Always save the next node before you turn.',
  recap: ['Use two pointers: the node before, empty at first, and the current node.', 'Save the next node: otherwise the rest of the list is lost.', 'Turn the arrow: current now points to the node before.', 'Move both one step: at the end, the node before is the new head.'],
  cx: 'O(n) time: each arrow is turned once. O(1) space: only the pointers prev, cur and next.',
  traps: ['Setting cur.next = prev before saving cur.next. The rest of the list is lost.', 'Returning cur at the end. cur is null then; the new head is prev.', 'Starting prev at head instead of null. The old head then points at itself, and the new list never ends.'],
  follow: 'They often ask for the recursive version too: reverse the rest, then set head.next.next = head and head.next = null. It uses O(n) stack space.',
});
DSA.problem({
  num: 21, anim: 'merge2',
  full: {
    text: [
      'You get the first nodes of two linked lists, list1 and list2. The values in each list go from small to large. Join both lists into one list that is also sorted from small to large.',
      ['The result is made of the nodes you are given. Change their links, and do not copy the values into new nodes.', 'Every node of both lists is in the result. Equal values all stay.', 'One list may be empty, or both. If one is empty, the result is the other list. If both are empty, return null.'],
      'Return the first node of the joined list.',
    ],
    input: [['list1', 'ListNode', 'the first node of the first sorted list, or null'], ['list2', 'ListNode', 'the first node of the second sorted list, or null']],
    output: ['ListNode', 'the first node of the joined, sorted list'],
    limits: ['0 ≤ number of nodes in each list ≤ 50', '−100 ≤ node value ≤ 100', 'Both lists are sorted from small to large.'],
    fits: d => [d.a, d.b].every(x => x.length <= 50 && x.every((v, i) => Number.isInteger(v) && Math.abs(v) <= 100 && (!i || x[i - 1] <= v))),
    notes: [
      'All six nodes stand in one list, in order of value. The values 1 and 4 are in both lists, so they appear twice.',
      'The nodes 1 and 8 of list2 go to their places among 2, 6, 7 and 9.',
      'list1 is empty, so the answer is list2 as it is.',
    ],
  },
  ask: 'Join two sorted linked lists into one sorted list and return its head. Reuse the given nodes by changing their links.',
  signals: ['Two inputs are already sorted and the output must be sorted too.', 'The first node of the result is not known in advance, so a dummy head helps.'],
  hints: ['Both lists are sorted. Where is the smallest value of all? Look only at the two front nodes.', 'Compare the two front nodes, take the smaller one into the result and step forward in that list. Repeat.', 'Start with a dummy node and a tail pointer. Attach the smaller front node after tail and move tail. When one list ends, attach the rest of the other.'],
  idea: 'Both lists are sorted, so the smallest value not yet used is always at the front of one of them. Taking the smaller front node each time builds the result in sorted order. When one list is empty, the rest of the other is already sorted and can be attached whole.',
  steps: ['Make a dummy node and set tail to it.', 'While both lists have nodes, attach the smaller front node after tail and step forward in that list.', 'Move tail to the node just attached.', 'Attach whatever is left of the list that is not empty.', 'Return dummy.next.'],
  key: 'Always attach the smaller of the two front nodes.',
  recap: ['Start with a dummy node: then the first node needs no special case.', 'Compare the two fronts: attach the smaller one and move on in that list.', 'One list is empty: attach the rest of the other in one step.', 'Return the node after the dummy: it is the real head.'],
  cx: 'O(m + n) time for lengths m and n: each round attaches one node. O(1) extra space: the given nodes are reused.',
  traps: ['Forgetting to attach the rest when one list ends. Those nodes are lost.', 'Returning dummy instead of dummy.next. The result then starts with the fake node.', 'Forgetting to move tail after attaching a node. The next node then overwrites the same link.'],
  follow: 'Merge k Sorted Lists (23) is next. Keep the front node of every list in a min-heap, or merge the lists in pairs.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 92,
  full: {
    text: [
      'You get head, the first node of a singly linked list, and two positions, left and right. Reverse only the part of the list from position left to position right. Both ends belong to the part.',
      ['Positions count from 1, so the first node is at position 1.', 'The nodes before the part and after the part keep their places and their order.', 'The part may start at the first node. Then the list gets a new first node.', 'If left and right are equal, the part is one node and the list stays the same.', 'Change the links of the given nodes. Do not write new values into them.'],
      'Return the first node of the changed list.',
    ],
    input: [['head', 'ListNode', 'the first node of the list; the examples show the values in order'], ['left', 'number', 'the position of the first node of the part'], ['right', 'number', 'the position of the last node of the part']],
    output: ['ListNode', 'the first node of the list after the change'],
    limits: ['1 ≤ number of nodes ≤ 500', '−500 ≤ node value ≤ 500', '1 ≤ left ≤ right ≤ number of nodes'],
    fits: d => d.a.length >= 1 && d.a.length <= 500 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 500) && d.left >= 1 && d.left <= d.right && d.right <= d.a.length,
    notes: [
      'Positions 2 to 4 hold 2, 3, 4. Reversed they are 4, 3, 2. Node 1 stays in front and node 5 stays behind.',
      'The part is the whole list, so 7, 8, 9 becomes 9, 8, 7 and node 9 is the new first node.',
      'left and right are both 2, so the part is the single node 6. Nothing changes.',
    ],
  },
  ask: 'Reverse only the part of a linked list from position left to position right, counted from 1. The nodes before and after that part keep their places. Return the head.',
  signals: ['Only a middle part of the list is reversed.', 'The head changes when left is 1, so a dummy head helps.'],
  hints: ['Two links connect the part to the rest of the list. Which nodes own those two links after the reversal?', 'Walk to the node just in front of position left and keep it. From there, the reversal is the same as for a whole list.', 'Use a dummy head. Stop a pointer on the node in front of the part. Reverse right − left + 1 nodes with prev, cur and next. Then fix the two outer links.'],
  idea: 'Inside the part, the plain three-pointer reversal works unchanged. When it ends, prev is the new first node of the part and cur is the first node after it. The node in front still points at the old first node, so both outer links can be fixed from there.',
  steps: ['Put a dummy node in front of the head.', 'Move a pointer called before left − 1 steps from the dummy.', 'Reverse right − left + 1 nodes starting at before.next, with prev starting at null.', 'Point the old first node, which is still before.next, at cur.', 'Point before at prev.', 'Return dummy.next.'],
  key: 'Walk to the node before the part, reverse the part, then repair the two outer links.',
  recap: ['Put a dummy node in front: the part may start at the head.', 'Walk to the node just before the part: and stay there.', 'Reverse the nodes of the part: the normal way, one arrow at a time.', 'Repair two links: the node before points to the new first, and the old first points to the rest.'],
  cx: 'O(n) time: one pass, and each node of the part turns one link. O(1) extra space: only four pointers and the dummy.',
  traps: ['No dummy head: when left is 1 there is no node in front of the part, and the code needs a special case.', 'Fixing the outer links in the wrong order. If before.next is set first, before.next.next belongs to the new first node, and the old first node is lost.', 'Running the loop only right − left times. The last node of the part is then not turned: positions 2 to 4 of 1, 2, 3, 4, 5 give 1, 3, 2, 4, 5.'],
  follow: 'A second way moves one node at a time to the front of the part and needs no fixing step. Both are one pass. The next question is often 25, which reverses every group of k.',
  fn: 'reverseBetween',
  code: [
    'function reverseBetween(head, left, right) {',
    '  const dummy = { next: head };',
    '  let before = dummy;',
    '  for (let i = 1; i < left; i++) before = before.next;   // node in front of the part',
    '  let prev = null, cur = before.next;',
    '  for (let i = left; i <= right; i++) {',
    '    const next = cur.next;     // save the rest first',
    '    cur.next = prev;           // turn the link around',
    '    prev = cur;',
    '    cur = next;',
    '  }',
    '  before.next.next = cur;      // old first node is now the last of the part',
    '  before.next = prev;          // prev is the new first node of the part',
    '  return dummy.next;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a), d.left, d.right)),
  presets: [{ a: [1, 2, 3, 4, 5], left: 2, right: 4 }, { a: [7, 8, 9], left: 1, right: 3 }, { a: [4, 6], left: 2, right: 2 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7), left = 1 + Math.floor(Math.random() * n), right = left + Math.floor(Math.random() * (n - left + 1)); return { a: R(n, 1, 9), left, right }; },
  tests: [[{ a: [1, 2, 3, 4, 5], left: 2, right: 4 }, [1, 4, 3, 2, 5]], [{ a: [5], left: 1, right: 1 }, [5]], [{ a: [3, 5], left: 1, right: 2 }, [5, 3]], [{ a: [1, 2, 3], left: 2, right: 3 }, [1, 3, 2]], [{ a: [1, 2, 3], left: 2, right: 2 }, [1, 2, 3]]],
  brute: d => d.a.slice(0, d.left - 1).concat(d.a.slice(d.left - 1, d.right).reverse(), d.a.slice(d.right)),
  run(d) {
    const { left, right } = d, n = d.a.length, vals = ['D'].concat(d.a), nx = vals.map((_, i) => (i < n ? i + 1 : -1)), F = [], s = rec(F);
    const N = i => (i === -1 ? 'null' : i === 0 ? 'the dummy D' : 'node ' + vals[i]), V = i => (i === -1 ? 'null' : vals[i]);
    let ord = vals.map((_, i) => i), before = 0, prev = -1, cur = -1, started = false;
    const show = () => drawList('list (D = dummy head)', vals, nx, ord, { cls: id => (id >= left && id <= right ? 'r2' : ''), ptrs: [{ n: 'before', i: before, c: 'p3' }].concat(started ? [{ n: 'prev', i: prev, c: 'p1' }, { n: 'cur', i: cur, c: 'p2' }] : []) });
    const vars = () => [['before', V(before)]].concat(started ? [['prev', V(prev)], ['cur', V(cur)]] : []);
    s(2, `A dummy node D is put in front of the head. The part to reverse is position ${left} to ${right}, marked with a ring.`, show(), [['left', left], ['right', right]]);
    s(3, left === 1 ? 'before starts on D. left is 1, so D is already the node in front of the part.' : `before starts on D. It must stop on the node in front of position ${left}.`, show(), vars());
    for (let i = 1; i < left; i++) { before = nx[before]; s(4, `before moves to node ${vals[before]} at position ${i}.${i === left - 1 ? ' The part starts right after it.' : ''}`, show(), vars()); }
    cur = nx[before]; started = true; const first = cur, len = right - left + 1;
    s(5, `prev = null and cur = node ${vals[cur]}, the first node of the part. Now reverse ${plural(len, 'node')} the usual way.`, show(), vars());
    for (let i = left; i <= right; i++) {
      const next = nx[cur];
      s(7, next === -1 ? `Save next = null: node ${vals[cur]} is the last node of the list.` : `Save next = ${V(next)}. After the next line, node ${vals[cur]} no longer leads there.`, show(), vars().concat([['next', V(next)]]));
      nx[cur] = prev;
      s(8, `cur.next = prev: node ${vals[cur]} now points at ${N(prev)}.`, show(), vars().concat([['next', V(next)]]));
      prev = cur; cur = next;
      s(10, `Move forward: prev = ${V(prev)}, cur = ${V(cur)}.${i === right ? ' The loop ran ' + plural(len, 'time') + ', so the part is reversed.' : ''}`, show(), vars());
    }
    const ask = { q: `before.next is still node ${vals[first]}, the old first node of the part. It is now the last one. Where must it point?`, right: cur === -1 ? 'At null: the part reached the end of the list' : `At node ${vals[cur]}, the first node after the part`, wrong: others('', [prev !== first ? `Back at node ${vals[prev]}, the new first node of the part` : 'At itself', cur === -1 ? 'At the dummy D' : 'At null']) };
    nx[first] = cur;
    s(12, `before.next is still node ${vals[first]}, the old first node. It now points at ${cur === -1 ? 'null, the end of the list' : 'node ' + vals[cur] + ', the first node after the part'}.`, show(), vars(), { ask });
    nx[before] = prev; ord = walk(nx, 0);
    s(13, `before.next = prev: ${N(before)} now points at node ${vals[prev]}, the new first node of the part. The list is drawn again in its new order.`, show(), vars());
    const res = walk(nx, nx[0]).map(i => vals[i]);
    started = false;
    s(14, `Return dummy.next: ${res.join(' → ')}.`, drawList('result (D = dummy head)', vals, nx, ord, { cls: id => (id >= left && id <= right ? 'r2' : '') }), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 25,
  full: {
    text: [
      'You get head, the first node of a singly linked list, and a number k. Cut the list, from the front, into groups of k nodes. Reverse the order of the nodes inside each group.',
      ['The groups keep their order. The first group stays first.', 'If fewer than k nodes are left at the end, they do not form a group. They keep their order.', 'If k is 1, nothing changes.', 'Change the links of the nodes. Do not write new values into them.', 'Aim for O(1) extra space.'],
      'Return the first node of the changed list.',
    ],
    input: [['head', 'ListNode', 'the first node of the list; the examples show the values in order'], ['k', 'number', 'the number of nodes in a group']],
    output: ['ListNode', 'the first node of the list after the change'],
    limits: ['1 ≤ k ≤ number of nodes ≤ 5000', '0 ≤ node value ≤ 1000'],
    fits: d => d.k >= 1 && d.k <= d.a.length && d.a.length <= 5000 && d.a.every(v => Number.isInteger(v) && v >= 0 && v <= 1000),
    notes: [
      'The groups are 1, 2 and 3, 4. They become 2, 1 and 4, 3. Node 5 is alone, so it stays at the end.',
      'The groups 1, 2, 3 and 4, 5, 6 are reversed. Node 7 is left over and stays at the end.',
      'Each group is one node, and a single node looks the same reversed. The list does not change.',
    ],
  },
  ask: 'Reverse the nodes of a linked list k at a time and return the new head. If fewer than k nodes are left at the end, leave them in their order. Change the links, not the values.',
  signals: ['A list must be reversed in blocks of a fixed size.', 'Each reversed block must be joined to the block before it and to the nodes after it.'],
  hints: ['You know how to reverse a whole list. What else must you know to reverse only the next k nodes?', 'Before touching a group, check that k nodes really exist. Also remember the node in front of the group and the node after it.', 'Use a dummy head. Find the kth node. Reverse the group with prev starting at the node after it. Then point the node in front at kth and move on.'],
  idea: 'Each group is reversed with the usual three pointers. Starting prev at the node after the group makes the old first node point past the group, so that end is joined at once. The node in front then needs only one new link, to the kth node.',
  steps: ['Put a dummy node in front. groupPrev = dummy is the node in front of the next group.', 'Walk k nodes from groupPrev to find kth. If the list ends first, stop.', 'Remember groupNext = kth.next.', 'Reverse the group with prev = groupNext and cur = groupPrev.next, until cur reaches groupNext.', 'Save the old first node, point groupPrev at kth, and make the old first node the new groupPrev.', 'Return dummy.next.'],
  key: 'Take k nodes, reverse them, connect both ends, and go to the next group.',
  recap: ['Put a dummy node in front: it is the node before the first group.', 'Find the last node of the group: if fewer than k nodes are left, stop.', 'Reverse the group: its old first node must point to the node after the group.', 'Connect the node before: to the new first node of the group.', 'Move on: the old first node is now the node before the next group.'],
  cx: 'O(n) time: each node is visited at most twice, once to count and once to reverse. O(1) extra space: only links change.',
  traps: ['Starting prev at null, as in the plain reversal. Then the group is cut off from the rest of the list.', 'Reversing the last group when it has fewer than k nodes. Count first, then reverse.', 'Reading groupPrev.next after setting it to kth. Save the old first node before that line.'],
  follow: 'They may ask for the recursive version. Count k nodes first; if fewer are left, return them as they are. Otherwise call the function on the rest, reverse this group and link its end to that result. It uses O(n / k) stack space.',
  fn: 'reverseKGroup',
  code: [
    'function reverseKGroup(head, k) {',
    '  const dummy = { next: head };',
    '  let groupPrev = dummy;                 // node in front of the next group',
    '  while (true) {',
    '    let kth = groupPrev;',
    '    for (let i = 0; i < k && kth; i++) kth = kth.next;   // walk k nodes ahead',
    '    if (!kth) break;                     // fewer than k nodes left',
    '    const groupNext = kth.next;',
    '    let prev = groupNext, cur = groupPrev.next;',
    '    while (cur !== groupNext) {',
    '      const next = cur.next;',
    '      cur.next = prev;',
    '      prev = cur;',
    '      cur = next;',
    '    }',
    '    const first = groupPrev.next;        // old first node, now the last of its group',
    '    groupPrev.next = kth;                // kth is the new first node',
    '    groupPrev = first;',
    '  }',
    '  return dummy.next;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a), d.k)),
  presets: [{ a: [1, 2, 3, 4, 5], k: 2 }, { a: [1, 2, 3, 4, 5, 6, 7], k: 3 }, { a: [4, 8], k: 1 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7); return { a: R(n, 1, 9), k: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ a: [1, 2, 3, 4, 5], k: 2 }, [2, 1, 4, 3, 5]], [{ a: [1, 2, 3, 4, 5], k: 3 }, [3, 2, 1, 4, 5]], [{ a: [1], k: 1 }, [1]], [{ a: [1, 2, 3, 4], k: 4 }, [4, 3, 2, 1]], [{ a: [1, 2, 3, 4, 5, 6], k: 1 }, [1, 2, 3, 4, 5, 6]]],
  brute: d => { const out = []; for (let i = 0; i < d.a.length; i += d.k) { const part = d.a.slice(i, i + d.k); out.push(...(part.length === d.k ? part.reverse() : part)); } return out; },
  run(d) {
    const k = d.k, n = d.a.length, vals = ['D'].concat(d.a), nx = vals.map((_, i) => (i < n ? i + 1 : -1)), F = [], s = rec(F), done = new Set();
    const N = i => (i === -1 ? 'null' : i === 0 ? 'the dummy D' : 'node ' + vals[i]), V = i => (i === -1 ? 'null' : vals[i]);
    let ord = vals.map((_, i) => i), gp = 0, kth = -1, gNext = -1, prev = -1, cur = -1, group = [], round = 0, phase = 0;
    // phase 0: only groupPrev. 1: kth is known. 2: prev and cur are live.
    const show = () => drawList('list (D = dummy head)', vals, nx, ord, { cls: id => (group.includes(id) ? 'r2' : done.has(id) ? 'pre' : ''), ptrs: [{ n: 'groupPrev', i: gp, c: 'p3' }].concat(phase === 1 ? [{ n: 'kth', i: kth, c: 'p2' }] : [], phase === 2 ? [{ n: 'prev', i: prev, c: 'p1' }, { n: 'cur', i: cur, c: 'p2' }] : []) });
    const vars = () => [['k', k], ['groupPrev', V(gp)]].concat(phase >= 1 ? [['kth', V(kth)]] : [], phase === 2 ? [['groupNext', V(gNext)], ['prev', V(prev)], ['cur', V(cur)]] : []);
    s(3, `A dummy node D is put in front of the head. groupPrev = D is the node in front of the next group of ${k}.`, show(), vars());
    while (true) {
      round++; kth = gp; let steps = 0;
      for (let i = 0; i < k && kth !== -1; i++) { kth = nx[kth]; if (kth !== -1) steps++; }
      phase = 1;
      if (kth !== -1) group = walk(nx, nx[gp]).slice(0, k);
      const ask = round === 1 || kth === -1 ? { ask: { q: kth !== -1 ? `kth walked ${plural(k, 'step')} from ${N(gp)} and still stands on a node. What happens?` : `kth tried to walk ${plural(k, 'step')} from ${N(gp)}, but ${steps ? `only ${plural(steps, 'node')} ${steps === 1 ? 'is' : 'are'}` : 'no node is'} left. What happens?`, right: kth !== -1 ? (k === 1 ? 'Reverse this group of one node' : `Reverse the next ${k} nodes`) : 'Stop: the rest stays as it is', wrong: [kth !== -1 ? 'Stop: the rest stays as it is' : steps ? (steps === 1 ? 'Reverse the last node too' : `Reverse the last ${steps} nodes`) : 'Reverse one more group'] } } : {};
      s(6, kth !== -1 ? `kth walked ${plural(k, 'step')} from ${N(gp)} and stands on node ${vals[kth]}. So a full group of ${k} exists.` : `kth walked from ${N(gp)} and fell off the end after ${plural(steps, 'node')}. That is fewer than ${k}.`, show(), vars(), ask);
      if (kth === -1) { s(7, steps ? `kth is null, so the loop stops. ${steps === 1 ? 'The last node stays where it is.' : 'The last ' + steps + ' nodes keep their order.'}` : 'kth is null and no nodes are left, so the loop stops.', show(), vars()); break; }
      gNext = nx[kth];
      s(8, `groupNext = ${V(gNext)}: what comes after this group. Remember it now, because the link from node ${vals[kth]} is about to change.`, show(), vars().concat([['groupNext', V(gNext)]]));
      prev = gNext; cur = nx[gp]; phase = 2; const firstId = cur;
      s(9, `prev starts at groupNext, ${gNext === -1 ? 'which is null here: no node follows this group' : `node ${vals[gNext]}, not at null`}. cur = node ${vals[cur]}, the first node of the group.`, show(), vars());
      while (cur !== gNext) {
        const next = nx[cur], isFirst = cur === firstId;
        s(11, `Save next = ${V(next)} before the link of node ${vals[cur]} changes.`, show(), vars().concat([['next', V(next)]]));
        const ask2 = isFirst && round === 1 ? { ask: { q: `Node ${vals[cur]} is the first node of the group. After the reversal it is the last. Where does cur.next = prev make it point?`, right: gNext === -1 ? 'At null: nothing comes after the group' : `At node ${vals[gNext]}, the first node after the group`, wrong: others('', ['At the dummy D', gNext === -1 ? 'At itself' : 'At null']) } } : {};
        nx[cur] = prev;
        s(12, `cur.next = prev: node ${vals[cur]} now points at ${N(prev)}${isFirst ? ', past the group. That end is joined already.' : '.'}`, show(), vars().concat([['next', V(next)]]), ask2);
        prev = cur; cur = next;
        s(14, `Move forward: prev = ${V(prev)}, cur = ${V(cur)}.${cur === gNext ? ' cur reached groupNext, so the group is reversed.' : ''}`, show(), vars());
      }
      const first = nx[gp];
      s(16, `first = groupPrev.next = node ${vals[first]}. It was the first node of the group and is now the last.`, show(), vars().concat([['first', V(first)]]));
      nx[gp] = kth; ord = walk(nx, 0);
      s(17, `groupPrev.next = kth: ${N(gp)} now points at node ${vals[kth]}, the new first node. The list is drawn again in its new order.`, show(), vars().concat([['first', V(first)]]));
      group.forEach(id => done.add(id)); group = []; gp = first; phase = 0;
      s(18, `groupPrev = first: node ${vals[gp]} is now the node in front of the next group.`, show(), vars());
    }
    const res = walk(nx, nx[0]).map(i => vals[i]);
    s(20, `Return dummy.next: ${res.join(' → ')}.`, drawList('result (D = dummy head)', vals, nx, ord, { cls: id => (done.has(id) ? 'pre' : '') }), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 2,
  full: {
    text: [
      'You get two whole numbers, but each one is stored as a linked list. Every node holds one digit. The digits stand in reverse order: the first node is the ones digit, the next node is the tens digit, and so on.',
      'Add the two numbers. Return the sum as a new linked list in the same form, ones digit first.',
      ['The two lists may have different lengths.', 'A number has no extra zeros at its large end, which is the end of the list. Only the number 0 itself is a list with the single digit 0.', 'The sum can have one digit more than the longer number.'],
      'A list can hold up to 100 digits. That is too long for a normal number type.',
    ],
    input: [['l1', 'ListNode', 'the first number, ones digit first'], ['l2', 'ListNode', 'the second number, ones digit first']],
    output: ['ListNode', 'the first node of the sum, ones digit first'],
    limits: ['1 ≤ number of nodes in each list ≤ 100', '0 ≤ node value ≤ 9', 'The last node of a list is not 0, except for the number 0.'],
    fits: d => [d.a, d.b].every(x => x.length >= 1 && x.length <= 100 && x.every(v => Number.isInteger(v) && v >= 0 && v <= 9) && (x.length === 1 || x[x.length - 1] !== 0)),
    notes: [
      'The lists stand for 342 and 465. The sum is 807, which is stored as 7, 0, 8.',
      'The lists stand for 9999 and 99. The sum is 10098, which is stored as 8, 9, 0, 0, 1. It has one digit more than 9999.',
      '5 + 5 = 10, which is stored as 0, 1.',
    ],
  },
  ask: 'Two numbers are stored as linked lists, one digit per node, with the ones digit first. Add them and return the sum as a list in the same form.',
  signals: ['The digits are stored in reverse order, so each list starts where adding on paper starts.', 'The result is built node by node, so a dummy head removes the special case for its first node.'],
  hints: ['How do you add two numbers on paper? Where do you start, and what do you take along to the next column?', 'The lists already start at the ones digit. Walk both together, add the two digits and the carry, and write one digit.', 'Loop while either list has a node or the carry is not 0. A finished list counts as 0. Attach sum % 10 after a tail pointer and carry Math.floor(sum / 10).'],
  idea: 'This is addition on paper, column by column, starting at the ones digit. Each column needs only its two digits and the carry from the column before. The largest sum is 9 + 9 + 1 = 19, so the carry is always 0 or 1. So one pass with one carry value gives every digit of the sum.',
  steps: ['Make a dummy node, set tail to it, and set carry = 0.', 'While l1 or l2 has a node, or carry is not 0: add the two digits and the carry. A missing digit is 0.', 'The new carry is the sum divided by 10, rounded down.', 'Attach a new node with sum % 10 after tail and move tail to it.', 'Step forward in each list that still has nodes.', 'Return dummy.next.'],
  key: 'Add like on paper: digit by digit, with a carry.',
  recap: ['Start with a dummy node and carry 0: the lists already begin with the ones digit.', 'Add the two digits and the carry: a missing digit counts as 0.', 'Write the last digit of the sum: as a new node. The rest is the next carry.', 'Go on while there is a node or a carry: a last carry gives one more node.'],
  cx: 'O(max(m, n)) time for lists of m and n nodes: one round for each column, plus one for a last carry. O(1) extra space besides the answer list: only tail and carry.',
  traps: ['Stopping when both lists end and forgetting the last carry. 5 + 5 must give 0 → 1.', 'Reading val from a list that has already ended. Use 0 for the missing digit.', 'Turning the lists into numbers first. A long list does not fit into a normal number.'],
  follow: 'In 445 the highest digit comes first, also in the answer. Push the digits of both lists on two stacks and add from the top. Put each new digit in front of the answer. Or reverse both lists, add as here, and reverse the sum.',
  fn: 'addTwoNumbers',
  code: [
    'function addTwoNumbers(l1, l2) {',
    '  const dummy = { next: null };',
    '  let tail = dummy, carry = 0;',
    '  while (l1 || l2 || carry) {',
    '    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;',
    '    carry = Math.floor(sum / 10);',
    '    tail.next = { val: sum % 10, next: null };   // one new digit',
    '    tail = tail.next;',
    '    if (l1) l1 = l1.next;',
    '    if (l2) l2 = l2.next;',
    '  }',
    '  return dummy.next;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a), DSA.ll.from(d.b))),
  presets: [{ a: [2, 4, 3], b: [5, 6, 4] }, { a: [9, 9, 9, 9], b: [9, 9] }, { a: [5], b: [5] }],
  gen: () => { const num = () => { const v = R(1 + Math.floor(Math.random() * 7), 0, 9); if (v.length > 1 && v[v.length - 1] === 0) v[v.length - 1] = 1 + Math.floor(Math.random() * 9); return v; }; return { a: num(), b: num() }; },
  tests: [[{ a: [2, 4, 3], b: [5, 6, 4] }, [7, 0, 8]], [{ a: [0], b: [0] }, [0]], [{ a: [9, 9, 9, 9, 9, 9, 9], b: [9, 9, 9, 9] }, [8, 9, 9, 9, 0, 0, 0, 1]], [{ a: [5], b: [5] }, [0, 1]]],
  // Independent: read each list as one whole number, add the numbers, and split the sum into digits again.
  brute: d => { const num = v => BigInt(v.slice().reverse().join('')); return String(num(d.a) + num(d.b)).split('').reverse().map(Number); },
  run(d) {
    const a = d.a, b = d.b, F = [], s = rec(F), out = ['D']; let i = 0, j = 0, carry = 0, tail = 0, round = 0;
    const row = (lab, name, v, p, c) => CH(lab, v, v.map((_, x) => (x + 1 < v.length ? x + 1 : -1)), { cls: x => (x < p ? 'pre' : ''), ptrs: p < v.length ? [{ n: name, i: p, c }] : [] });
    const show = () => [row('l1 (ones digit first)', 'l1', a, i, 'p1'), row('l2 (ones digit first)', 'l2', b, j, 'p2'), CH('answer (D = dummy head)', out, out.map((_, x) => (x + 1 < out.length ? x + 1 : -1)), { cls: x => (x === 0 ? 'pre' : ''), ptrs: [{ n: 'tail', i: tail, c: 'p3' }] })];
    const vars = extra => [['l1', i < a.length ? a[i] : 'null'], ['l2', j < b.length ? b[j] : 'null'], ['carry', carry]].concat(extra || []);
    s(3, 'D is a dummy head for the answer, and tail marks the last node of the answer. carry starts at 0.', show(), vars());
    while (i < a.length || j < b.length || carry) {
      round++;
      const hasA = i < a.length, hasB = j < b.length, x = hasA ? a[i] : 0, y = hasB ? b[j] : 0, sum = x + y + carry, digit = sum % 10, c = Math.floor(sum / 10);
      const why = !hasA && !hasB ? `Both lists are finished, but carry is ${carry}. So one more column is needed: ` : !hasA ? 'l1 is finished and counts as 0. ' : !hasB ? 'l2 is finished and counts as 0. ' : '';
      const right = `Write ${digit}, carry ${c}`;
      const ask = round <= 4 ? { ask: { q: `This column adds up to ${sum}. Which digit is written, and what is carried?`, right, wrong: others(right, [`Write ${digit}, carry ${1 - c}`, `Write ${sum}, carry 0`, `Write ${c}, carry ${digit}`]) } } : {};
      s(5, `${why}${x} + ${y} + carry ${carry} = ${sum}.`, show(), vars([['sum', sum]]), ask);
      carry = c;
      s(6, sum >= 10 ? `${sum} has two digits. carry = 1 goes to the next column.` : `${sum} is below 10, so carry = 0.`, show(), vars([['sum', sum]]));
      out.push(digit);
      s(7, `sum % 10 = ${digit}. A new node ${digit} is attached after ${tail === 0 ? 'the dummy D' : 'node ' + out[tail]}.`, show(), vars([['sum', sum]]));
      tail++;
      s(8, `tail moves to the new node ${digit}, so the next digit goes after it.`, show(), vars());
      if (hasA) i++; if (hasB) j++;
      if (hasA || hasB) s(hasB ? 10 : 9, `${hasA && hasB ? 'Both lists step' : hasA ? 'Only l1 has a node, so only l1 steps' : 'Only l2 has a node, so only l2 steps'} forward: l1 = ${i < a.length ? a[i] : 'null'}, l2 = ${j < b.length ? b[j] : 'null'}.`, show(), vars());
    }
    const res = out.slice(1);
    s(12, `Both lists are finished and carry is 0, so the loop stops. Return dummy.next: ${res.join(' → ')}, which is the number ${res.slice().reverse().join('')}.`, show(), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 82,
  full: {
    text: [
      'You get head, the first node of a linked list whose values are sorted from small to large. Some values may stand in the list more than once.',
      ['If a value stands there two or more times, remove all nodes with this value. Not even one copy stays.', 'A value that stands there exactly once stays.', 'The nodes that stay keep their order.', 'The first node may be removed too. Then the list gets a new first node.'],
      'Return the first node of the list that is left. If nothing is left, or if the list was empty, return null.',
    ],
    input: [['head', 'ListNode', 'the first node of the sorted list, or null; the examples show the values in order']],
    output: ['ListNode', 'the first node of the list with only the single values'],
    limits: ['0 ≤ number of nodes ≤ 300', '−100 ≤ node value ≤ 100', 'The values are sorted from small to large.'],
    fits: d => d.a.length <= 300 && d.a.every((v, i, a) => Number.isInteger(v) && Math.abs(v) <= 100 && (!i || a[i - 1] <= v)),
    notes: [
      'The values 3 and 4 stand there twice, so all four of these nodes go. 1, 2 and 5 stand there once and stay.',
      'The 1 stands there three times, so the first three nodes go. The list now starts with 2.',
      'The only value is repeated. Both nodes go, and the list is empty.',
    ],
  },
  ask: 'A sorted linked list may hold the same value several times. Remove every node whose value appears more than once, so only values that appear exactly once remain. Return the head.',
  signals: ['The list is sorted, so equal values sit next to each other.', 'The head itself may be removed, so a dummy head helps.'],
  hints: ['Equal values sit side by side. Standing on one node, how can you tell that its value is repeated?', 'Compare a node with the node after it. If they are equal, the whole run of that value must go, not only the extra copies.', 'Keep prev on the last node you are sure to keep, starting on a dummy. On a repeated value, move cur past the whole run and set prev.next = cur. Otherwise move prev forward.'],
  idea: 'prev always stands on the last node that is known to stay. cur always starts on the first node of a value. Because the list is sorted, that value is repeated exactly when the next node is equal. Linking prev past the whole run removes it in one step, even when the run starts at the head.',
  steps: ['Put a dummy node in front. Set prev = dummy and cur = head.', 'While cur is not null, compare it with the node after it.', 'Same value: remember it and move cur past all nodes with this value.', 'Then set prev.next = cur to cut the run out. Do not move prev.', 'Not the same value, or no node after it: move prev to cur and cur one step forward.', 'Return dummy.next.'],
  key: 'Stand on the last safe node and cut out every group of equal values.',
  recap: ['Put a dummy node in front: the head may be removed too.', 'Next two values are equal: walk past all nodes with this value.', 'Link the safe node to the node after them: but do not move the safe node yet.', 'Value appears once: the safe node moves onto it.'],
  cx: 'O(n) time: cur passes each node once and never goes back. O(1) extra space: only links change.',
  traps: ['Moving prev after cutting out a run. The node cur stands on is not checked yet and may start another run.', 'Keeping one copy of each repeated value. That is problem 83, not this one.', 'No dummy head: a list such as 1 → 1 → 2 loses its head and needs special code.'],
  follow: 'In 83 one copy of each value stays, so prev is not needed: unlink cur.next while it equals cur. If the list is not sorted, count the values in a map first.',
  fn: 'deleteDuplicates',
  code: [
    'function deleteDuplicates(head) {',
    '  const dummy = { next: head };',
    '  let prev = dummy, cur = head;      // prev: last node that surely stays',
    '  while (cur) {',
    '    if (cur.next && cur.next.val === cur.val) {',
    '      const dup = cur.val;',
    '      while (cur && cur.val === dup) cur = cur.next;   // skip the whole run',
    '      prev.next = cur;                                  // cut the run out',
    '    } else {',
    '      prev = cur;',
    '      cur = cur.next;',
    '    }',
    '  }',
    '  return dummy.next;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a))),
  presets: [{ a: [1, 2, 3, 3, 4, 4, 5] }, { a: [1, 1, 1, 2, 3] }, { a: [2, 2] }],
  gen: () => ({ a: R(1 + Math.floor(Math.random() * 7), 1, 4).sort((p, q) => p - q) }),
  tests: [[{ a: [1, 2, 3, 3, 4, 4, 5] }, [1, 2, 5]], [{ a: [1, 1, 1, 2, 3] }, [2, 3]], [{ a: [] }, []], [{ a: [1] }, [1]], [{ a: [1, 1] }, []], [{ a: [1, 2, 2] }, [1]]],
  brute: d => d.a.filter(v => d.a.indexOf(v) === d.a.lastIndexOf(v)),
  run(d) {
    const n = d.a.length, vals = ['D'].concat(d.a), nx = vals.map((_, i) => (i < n ? i + 1 : -1)), F = [], s = rec(F), removed = [];
    const N = i => (i === -1 ? 'null' : i === 0 ? 'the dummy D' : 'node ' + vals[i]), V = i => (i === -1 ? 'null' : vals[i]);
    let prev = 0, cur = n ? 1 : -1, run = [], round = 0;
    const show = () => { const ord = walk(nx, 0), kept = ord.indexOf(prev); return drawList('list (D = dummy head)', vals, nx, ord, { cls: id => (run.includes(id) ? 'r2' : ord.indexOf(id) <= kept ? 'pre' : ''), ptrs: [{ n: 'prev', i: prev, c: 'p1' }, { n: 'cur', i: cur, c: 'p2' }] }).concat([L('removed', removed)]); };
    const vars = () => [['prev', V(prev)], ['cur', V(cur)]];
    s(3, n ? `D points at the head. prev = D is the last node that surely stays. cur = node ${vals[cur]} is the node being checked.` : 'The list is empty. prev = D and cur is null, so there is nothing to check.', show(), vars());
    while (cur !== -1) {
      round++;
      const after = nx[cur], v = vals[cur], isDup = after !== -1 && vals[after] === v;
      const ask = round <= 4 ? { ask: { q: `cur is ${v} and the node after it is ${V(after)}. What happens to ${v}?`, right: isDup ? `Every ${v} is removed` : `${v} stays in the list`, wrong: isDup ? [`${v} stays in the list`, `One ${v} stays, the other copies go`] : [`Every ${v} is removed`] } } : {};
      if (isDup) run = [cur, after];
      s(5, isDup ? `cur is ${v} and the node after it is also ${v}. So ${v} is a repeated value, and every ${v} must go.` : `cur is ${v} and the node after it is ${V(after)}. In a sorted list a second ${v} would sit right there, so ${v} appears once.`, show(), vars(), ask);
      if (isDup) {
        run = [];
        while (cur !== -1 && vals[cur] === v) { run.push(cur); cur = nx[cur]; }
        s(7, `dup = ${v}. cur skipped ${plural(run.length, 'node')} with the value ${v} and stopped on ${N(cur)}.`, show(), vars().concat([['dup', v]]));
        nx[prev] = cur; run.forEach(id => removed.push(vals[id])); run = [];
        s(8, `prev.next = cur: ${N(prev)} now points at ${N(cur)}, so every ${v} is cut out. prev stays, because ${cur === -1 ? 'nothing is left to check' : 'node ' + vals[cur] + ' is not checked yet'}.`, show(), vars());
      } else {
        prev = cur; cur = after;
        s(11, `Node ${v} stays, so prev moves onto it. cur moves on to ${N(cur)}.`, show(), vars());
      }
    }
    const res = walk(nx, nx[0]).map(i => vals[i]);
    s(14, res.length ? `cur is null, so the loop stops. Return dummy.next: ${res.join(' → ')}.` : `cur is null, so the loop stops. ${n ? 'Every value was repeated, so no node is left.' : 'The list was empty from the start.'} Return dummy.next, which is null.`, drawList('result (D = dummy head)', vals, nx, walk(nx, 0), {}).concat([L('removed', removed)]), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 86,
  full: {
    text: [
      'You get head, the first node of a linked list, and a number x. Change the order of the nodes so that all small values come before all other values.',
      ['A node is small if its value is less than x. A node with the value x or more belongs to the second group.', 'Inside the group of small nodes, the order stays as it was. The same is true inside the other group.', 'The list does not have to be sorted afterwards.', 'x itself does not have to be in the list. One of the two groups may be empty.', 'Use the nodes you are given and change their links.'],
      'Return the first node of the changed list, or null if the list is empty.',
    ],
    input: [['head', 'ListNode', 'the first node of the list, or null; the examples show the values in order'], ['x', 'number', 'the border: smaller values go to the front']],
    output: ['ListNode', 'the first node of the list after the change'],
    limits: ['0 ≤ number of nodes ≤ 200', '−100 ≤ node value ≤ 100', '−200 ≤ x ≤ 200'],
    fits: d => d.a.length <= 200 && Math.abs(d.x) <= 200 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 100),
    notes: [
      'Smaller than 3 are 1, 2 and 0, in this order. The others are 4, 3 and 5, in this order. The 3 is equal to x, so it is in the second group.',
      'Smaller than 5 are 2 and 1. They come first, still with the 2 before the 1. Then 6 and 7 follow.',
      'Only the 1 is smaller than 2. The 2 is equal to x, so it goes behind the 1.',
    ],
  },
  ask: 'Given a linked list and a value x, move all nodes smaller than x in front of all nodes that are x or larger. Inside each of the two groups, keep the original order.',
  signals: ['Nodes are split into two groups by a test, and the order inside each group must not change.', 'Building two lists and joining them is easier than moving nodes inside one list.'],
  hints: ['Moving nodes around inside one list is hard to get right. What if each node goes to one of two new lists?', 'Walk the list once. Add each node to the end of a small list or of a big list. Adding at the end keeps the order.', 'Give each list a dummy head and a tail pointer. At the end, set the big tail to null and point the small tail at the first big node.'],
  idea: 'Each node is added to the end of its own list in the order it is met, so the order inside each group stays. Joining the small list to the big list then puts every smaller node first. With two dummy heads, neither list needs special code for its first node.',
  steps: ['Make two dummy nodes, small and big, with tail pointers s and b.', 'Walk the list. A node below x goes after s, and s moves onto it.', 'Any other node goes after b, and b moves onto it.', 'Set b.next = null, because the last big node may still point into the old list.', 'Set s.next = big.next to join the two lists.', 'Return small.next.'],
  key: 'Build two lists, small and big, then join them.',
  recap: ['Make two dummy nodes: one for the small list, one for the big list.', 'Walk the list: add each node to the end of its list. The order stays the same.', 'End the big list: its last node must point to nothing.', 'Join them: the small list first, then the big one.'],
  cx: 'O(n) time: each node is looked at once. O(1) extra space: no new nodes besides the two dummies.',
  traps: ['Forgetting b.next = null. The last big node can still point at a small node, and then the list runs in a circle.', 'Using ≤ instead of <. Nodes equal to x belong to the big list.', 'Joining with s.next = big instead of big.next. That puts the dummy node into the answer.'],
  follow: 'The same two-list idea solves 328 Odd Even Linked List. There the test is the position of a node, not its value.',
  fn: 'partition',
  code: [
    'function partition(head, x) {',
    '  const small = { next: null }, big = { next: null };   // two dummy heads',
    '  let s = small, b = big;                               // the two tails',
    '  for (let cur = head; cur; cur = cur.next) {',
    '    if (cur.val < x) { s.next = cur; s = cur; }         // goes to the small list',
    '    else { b.next = cur; b = cur; }                     // goes to the big list',
    '  }',
    '  b.next = null;          // the last big node may still point into the old list',
    '  s.next = big.next;      // join: small list first, then big list',
    '  return small.next;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a), d.x)),
  presets: [{ a: [1, 4, 3, 2, 5, 0], x: 3 }, { a: [6, 2, 7, 1], x: 5 }, { a: [2, 1], x: 2 }],
  gen: () => ({ a: R(1 + Math.floor(Math.random() * 7), 1, 9), x: 1 + Math.floor(Math.random() * 10) }),
  tests: [[{ a: [1, 4, 3, 2, 5, 2], x: 3 }, [1, 2, 2, 4, 3, 5]], [{ a: [2, 1], x: 2 }, [1, 2]], [{ a: [], x: 0 }, []], [{ a: [1], x: 1 }, [1]], [{ a: [3, 1, 2], x: 5 }, [3, 1, 2]]],
  brute: d => d.a.filter(v => v < d.x).concat(d.a.filter(v => v >= d.x)),
  run(d) {
    // Node ids: 0..n−1 are the input nodes, n is the dummy S, n + 1 is the dummy B. nx holds the real links.
    const a = d.a, x = d.x, n = a.length, S = n, B = n + 1, vals = a.concat(['S', 'B']), nx = vals.map((_, i) => (i < n - 1 ? i + 1 : -1)), F = [], s = rec(F);
    const N = i => (i === -1 ? 'null' : i === S ? 'the dummy S' : i === B ? 'the dummy B' : 'node ' + vals[i]), V = i => (i === -1 ? 'null' : vals[i]);
    let st = S, bt = B, cur = n ? 0 : -1, joined = false;
    // Each list is drawn by following the real links from its dummy. Nodes after the tail are old links: shaded.
    const chain = (label, head, tail, name, c) => { const ord = walk(nx, head), end = ord.indexOf(tail); return drawList(label, vals, nx, ord, { cls: id => (ord.indexOf(id) > end && !(joined && head === S) ? 'pre' : ''), ptrs: [{ n: name, i: tail, c }] }); };
    const input = () => (n ? CH('input in its original order', a, a.map((_, i) => (i < n - 1 ? i + 1 : -1)), { cls: i => (i === cur ? 'r2' : cur === -1 || i < cur ? 'pre' : ''), ptrs: cur !== -1 ? [{ n: 'cur', i: cur, c: 'p3' }] : [] }) : L('input in its original order', []));
    const show = () => [input()].concat(chain(`small list: values below ${x} (S = dummy${joined ? '' : ', shaded = old links after s'})`, S, st, 's', 'p1'), chain(`big list: values ${x} or more (B = dummy, shaded = old links after b)`, B, bt, 'b', 'p2'));
    const vars = () => [['x', x], ['cur', V(cur)], ['s', V(st)], ['b', V(bt)]];
    s(3, 'Two empty lists, each with a dummy head. s and b mark the last node of the small list and of the big list.', show(), vars());
    for (; cur !== -1; cur = cur + 1 < n ? cur + 1 : -1) {
      const v = vals[cur], isSmall = v < x;
      const ask = cur < 4 ? { ask: { q: `cur is ${v} and x is ${x}. Which list gets this node?`, right: isSmall ? 'The small list' : 'The big list', wrong: [isSmall ? 'The big list' : 'The small list'] } } : {};
      const old = cur + 1 < n ? ` Node ${v} itself still points at ${vals[cur + 1]}, its old next node.` : '';
      if (isSmall) { nx[st] = cur; const was = st; st = cur; s(5, `${v} < ${x}: ${N(was)} now points at node ${v}, and s moves onto it.${old}`, show(), vars(), ask); }
      else { nx[bt] = cur; const was = bt; bt = cur; s(6, `${v} is not below ${x}: ${N(was)} now points at node ${v}, and b moves onto it.${old}`, show(), vars(), ask); }
    }
    const stale = nx[bt];
    nx[bt] = -1;
    s(8, bt === B ? 'No node went to the big list, so b is still the dummy B. Its next is set to null again, which changes nothing.' : stale === -1 ? `b is node ${vals[bt]}. It already pointed at null, so this line changes nothing here.` : `b is node ${vals[bt]}. It still pointed at ${vals[stale]} from the old list. Now it points at null, so the answer ends here.`, show(), vars());
    nx[st] = nx[B]; joined = true;
    s(9, `s.next = big.next: ${N(st)} now points at ${nx[B] === -1 ? 'null, because the big list is empty' : 'node ' + vals[nx[B]] + ', the first big node'}. The two lists are joined.`, show(), vars());
    const res = walk(nx, nx[S]).map(i => vals[i]);
    s(10, res.length ? `Return small.next: ${res.join(' → ')}. Every value below ${x} comes first, and each group kept its order.` : 'Return small.next, which is null: the list was empty.', drawList('result (S = dummy head)', vals, nx, walk(nx, S), { cls: id => (id !== S && vals[id] >= x ? 'r2' : '') }), [], { end: true });
    F.res = res; return F;
  },
});
})();
