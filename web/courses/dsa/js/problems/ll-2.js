// Linked lists, part 2: two chains with dummy heads, gap pointers, fast and slow, and the ring.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/ll-2.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list)].filter(x => x !== right).slice(0, 2); return out.length ? out : ['Nothing changes']; };
// next[] for a list drawn in order: every node points at its right neighbour, the last at null.
const seq = n => Array.from({ length: n }, (_, i) => (i + 1 < n ? i + 1 : -1));
const V = (vals, i) => (i === -1 ? 'null' : vals[i]);

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 19, anim: 'nthend',
  full: {
    text: [
      'You get head, the first node of a singly linked list, and a number n. Remove one node: the n-th node counted from the end.',
      ['Counting from the end starts at 1. So n = 1 means the last node.', 'n is never larger than the number of nodes, so the node always exists.', 'The node to remove may be the first one. Then the list gets a new first node.', 'You are not told how long the list is.'],
      'Return the first node of the list that is left, or null if it is empty now. Try to walk over the list only once.',
    ],
    input: [['head', 'ListNode', 'the first node of the list; the examples show the values in order'], ['n', 'number', 'which node to remove, counted from the end, starting at 1']],
    output: ['ListNode', 'the first node of the list without the removed node'],
    limits: ['1 ≤ number of nodes ≤ 30', '0 ≤ node value ≤ 100', '1 ≤ n ≤ number of nodes'],
    fits: d => d.a.length >= 1 && d.a.length <= 30 && d.n >= 1 && d.n <= d.a.length && d.a.every(v => Number.isInteger(v) && v >= 0 && v <= 100),
    notes: [
      'From the end, node 5 is number 1 and node 4 is number 2. Node 4 is removed.',
      'The list has one node, and it is number 1 from the end. After it is removed, the list is empty.',
      'Node 1 is number 2 from the end. It is the first node, so the list now starts with node 2.',
    ],
  },
  ask: 'Remove the n-th node counted from the end of a linked list and return the head. Try to do it in one pass, without counting the length first.',
  signals: ['A position is given from the end, but a singly linked list can only be walked from the front.', 'They ask for one pass, so you cannot measure the length first.'],
  hints: ['You cannot walk backwards, and you do not know the length. While you walk forward, how could you notice that a node is the n-th from the end?', 'Keep two pointers a fixed distance apart. When the front one leaves the list, the back one is that distance from the end.', 'Start both on a dummy node. Move fast n + 1 nodes ahead. Move both until fast is null. Now slow is just before the target, so skip over it.'],
  idea: 'The gap between the two pointers never changes while both move. When fast has left the list, slow is exactly n + 1 nodes from the end. That is the node in front of the target, and it owns the link that must change.',
  steps: ['Put a dummy node in front of the head. Start fast and slow on it.', 'Move fast forward n + 1 times.', 'Move fast and slow together until fast is null.', 'Set slow.next = slow.next.next to skip the target.', 'Return dummy.next.'],
  key: 'Keep two pointers n + 1 nodes apart. When the front one falls off, the back one stands before the target.',
  recap: ['Put a dummy node in front: it helps when the head itself is removed.', 'Move fast n + 1 steps ahead: slow stays on the dummy.', 'Move both together: until fast leaves the list.', 'Skip the next node of slow: that is the one to remove.'],
  cx: 'O(length) time: fast passes each node once, and slow never goes further than fast. O(1) space: two pointers and a dummy node.',
  traps: ['No dummy node, with both pointers starting on the head. When n is the length, fast cannot go n + 1 nodes ahead, and the code fails on null.', 'A gap of n instead of n + 1. Then slow stops on the target, and the node after it is removed. For n = 1 there is no node after it, and the code fails.', 'Returning head instead of dummy.next. When the head is removed, head is the wrong node.'],
  follow: 'The two-pass version counts the length first, then walks length − n steps from the dummy to the node in front of the target. It is the same O(length) time. Say it first if you get stuck, then give the gap version.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 328,
  full: {
    text: [
      'You get head, the first node of a singly linked list. Group the nodes by their position: first all nodes at odd positions, then all nodes at even positions.',
      ['Positions count from 1. The first node is at position 1, which is odd, and the second node is at position 2, which is even.', 'Only the position decides, never the value of the node.', 'Positions are those in the list before the change.', 'Inside each of the two groups, the nodes keep their order.'],
      'Change the links of the given nodes. Use O(1) extra space and O(n) time. Return the first node of the changed list, or null if the list is empty.',
    ],
    input: [['head', 'ListNode', 'the first node of the list, or null; the examples show the values in order']],
    output: ['ListNode', 'the first node of the list after the change'],
    limits: ['0 ≤ number of nodes ≤ 10⁴', '−10⁶ ≤ node value ≤ 10⁶'],
    fits: d => d.a.length <= 1e4 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e6),
    notes: [
      'Positions 1, 3 and 5 hold 1, 3, 5. Positions 2 and 4 hold 2, 4. The second group follows the first.',
      'Positions 1, 3 and 5 hold 2, 3, 6. Positions 2, 4 and 6 hold 1, 5, 4. The values are odd and even in both groups, because only the position matters.',
      'The only node is at position 1. There is no even position, so nothing changes.',
    ],
  },
  ask: 'Reorder a linked list so that the nodes at odd positions come first, then the nodes at even positions. Positions count from 1. Inside each group the order stays the same. Use O(1) extra space.',
  signals: ['One list must be split into two groups and joined again, keeping the order inside each group.', 'The group depends on the position of a node, not on its value.'],
  hints: ['If you had two separate lists, one per group, how would you finish the job?', 'Walk the list once. Add each node to the end of the odd chain or the even chain, in turn. An empty chain is a special case unless something stands in front of it.', 'Give each chain a dummy head and a tail pointer. Add nodes in turn. At the end set the even tail to null and point the odd tail at the first even node.'],
  idea: 'Every node goes to the end of one of two chains, so the order inside each chain is the input order. A dummy head means a chain is never empty, so adding a node is always the same two moves. Only nodes behind cur get new links, so the walk is never broken. Joining the chains needs one link.',
  steps: ['Make two dummy nodes. odd and even point at the last node of each chain.', 'Walk the list with cur. A flag says whether the position is odd.', 'Odd position: odd.next = cur, then odd = cur. Even position: the same with even.', 'Flip the flag after every node.', 'Set even.next = null.', 'Set odd.next = evenDummy.next and return oddDummy.next.'],
  key: 'Build one chain of odd places and one of even places, then join them.',
  recap: ['Make two chains: both start with a dummy node.', 'Walk the list: put nodes into the odd chain and the even chain in turn.', 'End the even chain: its last node must point to nothing.', 'Join them: the odd chain first, then the even one.'],
  cx: 'O(n) time: each node is added to a chain once. O(1) extra space: two dummies, and only links change.',
  traps: ['Forgetting even.next = null. The last even node can still point at the last odd node, and the list becomes a loop.', 'Splitting by value. The problem says odd and even positions, so a node with value 4 at position 1 is odd.', 'Joining with odd.next = evenDummy. The dummy itself must not be in the result; use evenDummy.next.'],
  follow: 'A well-known version uses no dummy nodes: odd = head, even = head.next, and each one jumps over the other. It is shorter, but the loop condition is easy to get wrong. The same two-chain idea solves Partition List (86).',
  fn: 'oddEvenList',
  code: [
    'function oddEvenList(head) {',
    '  const oddDummy = { next: null }, evenDummy = { next: null };',
    '  let odd = oddDummy, even = evenDummy;    // last node of each chain',
    '  let isOdd = true;                        // the first node is at position 1',
    '  for (let cur = head; cur; cur = cur.next) {',
    '    if (isOdd) { odd.next = cur; odd = cur; }',
    '    else { even.next = cur; even = cur; }',
    '    isOdd = !isOdd;',
    '  }',
    '  even.next = null;              // cut the old link after the last even node',
    '  odd.next = evenDummy.next;     // odd chain first, then the even chain',
    '  return oddDummy.next;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a))),
  presets: [{ a: [1, 2, 3, 4, 5] }, { a: [2, 1, 3, 5, 6, 4] }, { a: [7] }],
  gen: () => ({ a: R(Math.floor(Math.random() * 8), 1, 9) }),
  tests: [[{ a: [] }, []], [{ a: [1] }, [1]], [{ a: [1, 2] }, [1, 2]], [{ a: [1, 2, 3, 4, 5] }, [1, 3, 5, 2, 4]], [{ a: [2, 1, 3, 5, 6, 4, 7] }, [2, 3, 6, 7, 1, 5, 4]], [{ a: [4, 4, 6, 6] }, [4, 6, 4, 6]]],
  brute: d => d.a.filter((_, i) => i % 2 === 0).concat(d.a.filter((_, i) => i % 2 === 1)),
  run(d) {
    const vals = d.a, n = vals.length, F = [], s = rec(F), oddIds = [], evenIds = [];
    let cur = -1, isOdd = true;
    const chain = (label, tag, ids, name, c) => CH(label, [tag].concat(ids.map(i => vals[i])), seq(ids.length + 1), { cls: k => (k === 0 ? 'pre' : c), ptrs: [{ n: name, i: ids.length, c: name === 'odd' ? 'p1' : 'p2' }] });
    const show = () => (n ? [A('input nodes (position = index + 1)', vals, { cls: i => (i === cur ? 'on' : oddIds.includes(i) ? 'sel' : evenIds.includes(i) ? 'r2' : ''), ptrs: cur >= 0 ? [{ n: 'cur', i: cur, c: 'p3' }] : [] })] : [])
      .concat([chain('odd chain so far (D1 = oddDummy)', 'D1', oddIds, 'odd', 'sel'), chain('even chain so far (D2 = evenDummy)', 'D2', evenIds, 'even', 'r2')]);
    // When values repeat, a node is named with its position too, so two equal values cannot be confused.
    const dup = new Set(vals).size < n, nd = i => 'node ' + vals[i] + (dup ? ` (position ${i + 1})` : '');
    const tailOf = (ids, tag) => (ids.length ? vals[ids[ids.length - 1]] : tag), tailName = (ids, tag) => (ids.length ? nd(ids[ids.length - 1]) : tag);
    const vars = () => [['cur', cur === -1 ? 'null' : vals[cur]], ['isOdd', String(isOdd)], ['odd', tailOf(oddIds, 'D1')], ['even', tailOf(evenIds, 'D2')]];
    s(3, 'Two dummy nodes start two chains: D1 for odd positions, D2 for even positions. odd and even point at the last node of each chain. At the start that is the dummy itself.', show(), [['odd', 'D1'], ['even', 'D2']]);
    s(4, 'isOdd = true, because the first node is at position 1.', show(), [['isOdd', 'true'], ['odd', 'D1'], ['even', 'D2']]);
    const askAt = n >= 3 ? 2 : 0, cap = t => t[0].toUpperCase() + t.slice(1);
    for (let i = 0; i < n; i++) {
      cur = i;
      const ask = i === askAt ? { ask: { q: `cur is node ${vals[i]} at position ${i + 1}. Which node gets a new link that leads to it?`, right: `${cap(tailName(oddIds, 'D1'))}, the end of the odd chain`, wrong: [`${cap(tailName(evenIds, 'D2'))}, the end of the even chain`, i ? 'None: the node in front of it leads to it already' : 'None: it is the head already'] } } : {};
      if (isOdd) {
        const before = tailName(oddIds, 'D1'); oddIds.push(i);
        s(6, `Position ${i + 1} is odd. odd.next = cur links ${before} to node ${vals[i]}. Then odd moves onto node ${vals[i]}, the new end of the odd chain.`, show(), vars(), ask);
      } else {
        const before = tailName(evenIds, 'D2'); evenIds.push(i);
        s(7, `Position ${i + 1} is even. even.next = cur links ${before} to node ${vals[i]}. Then even moves onto node ${vals[i]}, the new end of the even chain.`, show(), vars(), ask);
      }
      isOdd = !isOdd;
      s(8, `isOdd flips to ${isOdd}. ${i + 1 < n ? `The next node is at position ${i + 2}.` : 'No node is left, so the loop ends.'}`, show(), vars());
    }
    cur = -1;
    const stale = n >= 3 && n % 2 === 1;
    s(10, stale ? `even.next = null. The last even node, ${tailName(evenIds, 'D2')}, still pointed at ${nd(n - 1)}, its old neighbour. Without this cut the result would be a loop.`
      : evenIds.length ? `even.next = null. The last even node, ${tailName(evenIds, 'D2')}, was the last node of the input, so its link was null already.` : 'even.next = null. The even chain has no node, so this only sets the link of D2.', show(), vars());
    const res = oddIds.concat(evenIds).map(i => vals[i]);
    const joinAsk = oddIds.length && evenIds.length ? { ask: { q: `The odd chain ends at node ${tailOf(oddIds, 'D1')}. Where must it point to join the two chains?`, right: `At node ${vals[evenIds[0]]} from position 2, the first even node`, wrong: ['At D2, the even dummy', evenIds.length > 1 ? `At node ${tailOf(evenIds, 'D2')} from position ${evenIds[evenIds.length - 1] + 1}, the last even node` : 'At null'] } } : {};
    s(11, evenIds.length ? `odd.next = evenDummy.next: node ${tailOf(oddIds, 'D1')} now points at node ${vals[evenIds[0]]}, the first even node. D2 itself stays out of the result.`
      : n ? `evenDummy.next is null, because no even node exists. Node ${vals[0]} stays the last node.` : 'Both chains are empty, so oddDummy.next stays null.', show(), vars(), joinAsk);
    s(12, n ? `Return oddDummy.next: ${res.join(' → ')}. Odd positions first, then even positions.` : 'Return oddDummy.next, which is null. An empty list stays empty.', [CH('result', res, seq(res.length), { cls: k => (k < oddIds.length ? 'sel' : 'r2') })], [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 160,
  full: {
    text: [
      'You get two singly linked lists. The examples call them listA and listB, and your function gets their first nodes, headA and headB. The two lists may join: from some node on, both use the very same nodes until the end. Find the first node that both lists share.',
      ['Shared means the same node object. Two different nodes with equal values are not shared.', 'After the first shared node, everything is shared, because a node has only one next link.', 'The parts before it may have different lengths, and either part may be empty.', 'No list has a cycle.', 'Do not change the lists. They must look the same afterwards.'],
      'Return the first shared node, or null if there is none. Aim for O(m + n) time and O(1) extra space, where m and n are the lengths.',
    ],
    input: [['listA', 'ListNode', 'the first list, from headA; the examples show all its values, with the shared ones at the end'], ['listB', 'ListNode', 'the second list, from headB, shown in the same way']],
    output: ['ListNode', 'the first node that both lists share, or null'],
    limits: ['0 ≤ number of nodes in each list ≤ 3 × 10⁴', '1 ≤ node value ≤ 10⁵'],
    fits: d => [d.a, d.b].every(x => x.length + d.common.length <= 3e4) && [...d.a, ...d.b, ...d.common].every(v => Number.isInteger(v) && v >= 1 && v <= 1e5),
    notes: [
      'The last three nodes, 8, 4 and 5, are the same nodes in both lists. Both lists also have a node 1 just before them, but those are two different nodes.',
      'The two lists have no node in common, so the answer is null.',
      'List B is made only of shared nodes. Its first node, with the value 2, is the second node of list A.',
    ],
  },
  ask: 'Two linked lists may join at some node and share every node from there to the end. Return the node where they join, or null if they never join. Do not change the lists.',
  signals: ['Two lists share the same tail nodes, not only equal values.', 'They want O(1) extra space, so a set of visited nodes is not the final answer.'],
  hints: ['If both lists had the same length, how would you find the first shared node?', 'The shared part has the same length in both lists. Only the parts in front differ. Remove that difference and two pointers will arrive together.', 'Walk one pointer on each list. When a pointer runs off the end, continue it at the head of the other list. Stop when the two pointers are the same.'],
  idea: 'Each pointer walks its own list and then the other one, so both cover the same total distance: m + n nodes. The shared part is the end of both walks, so both enter it in the same step. If the parts in front are equally long, this happens in the first round. If not, the difference keeps the pointers apart until both have changed lists. With no shared part, both become null in the same step.',
  steps: ['Start pA at the head of A and pB at the head of B.', 'While pA and pB are different nodes, move each one step.', 'A pointer that is null continues at the head of the other list.', 'When they are equal, return that node. It is the shared node, or null.'],
  key: 'Let each pointer walk both lists. Then both walk the same distance and meet at the shared node.',
  recap: ['Start one pointer on each list: at the head.', 'Move both one step at a time: together.', 'End of a list: continue at the head of the other list.', 'They are equal: this is the shared node, or nothing if there is none.'],
  cx: 'O(m + n) time for lists of m and n nodes: each pointer walks each list at most once. O(1) space: only two pointers.',
  traps: ['Comparing values. Two different nodes can hold the same value; compare the nodes themselves.', 'Switching when p.next is null instead of when p is null. Then lists that never join make the loop run forever.', 'Sending each pointer back to the head of its own list. The answer is still right, but it can take about m × n steps until both arrive together.'],
  follow: 'The same gap can be made by hand: measure both lengths, move the longer list ahead by the difference, then walk together. The real function gets two heads that already share nodes; here the test passes a, b and common and builds them.',
  fn: 'getIntersectionNode',
  code: [
    'function getIntersectionNode(headA, headB) {',
    '  let pA = headA, pB = headB;',
    '  while (pA !== pB) {',
    '    pA = pA ? pA.next : headB;   // end of A: continue on B',
    '    pB = pB ? pB.next : headA;   // end of B: continue on A',
    '  }',
    '  return pA;                     // the first shared node, or null',
    '}',
  ],
  // List A is a + common, list B is b + common. The common nodes are the same objects in both lists.
  call: (f, d) => {
    const join = (xs, tail) => { let h = tail; for (let i = xs.length - 1; i >= 0; i--) h = { val: xs[i], next: h }; return h; };
    const shared = DSA.ll.from(d.common);
    return DSA.ll.to(f(join(d.a, shared), join(d.b, shared)));
  },
  presets: [{ a: [4, 1], b: [5, 6, 1], common: [8, 4, 5] }, { a: [2, 6, 4], b: [1, 5], common: [] }, { a: [3], b: [], common: [2, 4] }],
  gen: () => ({ a: R(Math.floor(Math.random() * 4), 1, 9), b: R(Math.floor(Math.random() * 4), 1, 9), common: Math.random() < 0.3 ? [] : R(1 + Math.floor(Math.random() * 3), 1, 9) }),
  tests: [[{ a: [], b: [], common: [] }, []], [{ a: [4, 1], b: [5, 6, 1], common: [8, 4, 5] }, [8, 4, 5]], [{ a: [2, 6, 4], b: [1, 5], common: [] }, []], [{ a: [], b: [], common: [7] }, [7]], [{ a: [1, 2], b: [], common: [3] }, [3]], [{ a: [], b: [5], common: [] }, []], [{ a: [1, 9], b: [1, 9], common: [] }, []]],
  // Slow and clear: remember every node of list A in a set, then walk list B until a node is in the set.
  brute: d => {
    const shared = d.common.map(v => ({ val: v })), nodesA = d.a.map(v => ({ val: v })).concat(shared), nodesB = d.b.map(v => ({ val: v })).concat(shared);
    const seen = new Set(nodesA), at = nodesB.findIndex(x => seen.has(x));
    return at === -1 ? [] : nodesB.slice(at).map(x => x.val);
  },
  run(d) {
    const la = d.a.length, lb = d.b.length, lc = d.common.length, vals = d.a.concat(d.b, d.common), F = [], s = rec(F);
    const cids = d.common.map((_, i) => la + lb + i), lists = { A: d.a.map((_, i) => i).concat(cids), B: d.b.map((_, i) => la + i).concat(cids) };
    const headA = lists.A.length ? lists.A[0] : -1, headB = lists.B.length ? lists.B[0] : -1;
    const nextOf = (id, on) => { const k = lists[on].indexOf(id); return k + 1 < lists[on].length ? lists[on][k + 1] : -1; };
    let pA = headA, pB = headB, onA = 'A', onB = 'B', steps = 0, asked = false, switched = 0, mid = false;   // onA: the list pA is walking now
    const where = (p, on) => (p === -1 ? 'null' : `node ${vals[p]} at index ${lists[on].indexOf(p)} of list ${on}`);
    const panel = name => CH(`list ${name}: ${plural(lists[name].length, 'node')}${lc ? ', shared nodes are ringed' : ''}`, lists[name].map(id => vals[id]), seq(lists[name].length), {
      cls: k => (!mid && lists[name][k] === pA && pA === pB ? 'hit' : lists[name][k] >= la + lb ? 'r2' : ''),
      ptrs: (pA !== -1 && onA === name ? [{ n: 'pA', i: lists[name].indexOf(pA), c: 'p1' }] : []).concat(pB !== -1 && onB === name ? [{ n: 'pB', i: lists[name].indexOf(pB), c: 'p2' }] : []) });
    const show = () => [panel('A'), panel('B')];
    const vars = () => [['pA', V(vals, pA)], ['pB', V(vals, pB)], ['steps each', steps]];
    const move = (name, line) => {
      const isA = name === 'pA', p = isA ? pA : pB, on = isA ? onA : onB, own = isA ? 'A' : 'B', other = isA ? 'B' : 'A', headOther = isA ? headB : headA;
      let note, extra = {};
      // Equal values on two different nodes: the loop goes on, and the learner is told why.
      const twin = isA && pA !== -1 && pB !== -1 && vals[pA] === vals[pB];
      if (twin) extra = { ask: { q: `pA is on a node ${vals[pA]} of list ${onA}, and pB is on a node ${vals[pB]} of list ${onB}. Does the loop stop here?`, right: 'No: the values are equal, but the nodes are not the same', wrong: [`Yes: both pointers hold the value ${vals[pA]}`, 'Yes: both pointers have moved the same number of times'] } };
      if (p !== -1) {
        const np = nextOf(p, on);
        note = np === -1 ? `${name} leaves node ${vals[p]}, the last node of list ${on}. ${name} is null now. Null counts as one stop on the way.` : `${name} moves one node forward: ${where(np, on)}.`;
        if (isA) pA = np; else pB = np;
      } else {
        if (!asked) { asked = true; extra = { ask: { q: `${name} is null: it has walked off the end of list ${own}. Where does it go now?`, right: `To the head of list ${other}`, wrong: [`Back to the head of list ${own}`, 'Nowhere: the loop stops'] } }; }
        if (isA) { pA = headOther; onA = other; } else { pB = headOther; onB = other; }
        switched++;
        note = headOther === -1 ? `${name} was null, so it continues at the head of list ${other}. That list is empty, so ${name} stays null.` : `${name} was null: it finished list ${own}. It continues at the head of list ${other}: node ${vals[headOther]}.${switched === 2 ? ' Both pointers have now switched lists, so they will finish their walks together.' : ''}`;
      }
      if (twin) note = `Both nodes hold ${vals[p]}, but they are two different nodes, so the loop goes on. ${note}`;
      mid = isA;
      if (mid && pA === pB) note += ` Both pointers are ${pA === -1 ? 'null' : 'on the same node'} for a moment, but the loop compares them only after pB has moved too.`;
      s(line, note, show(), vars(), extra);
    };
    s(2, `pA starts at the head of list A and pB at the head of list B. List A has ${plural(lists.A.length, 'node')} and list B has ${lists.B.length}.${lists.A.length !== lists.B.length ? ' The lengths differ, so the pointers are not side by side yet.' : ''}`, show(), vars());
    while (pA !== pB) { steps++; move('pA', 4); move('pB', 5); }
    const res = pA === -1 ? [] : lists.A.slice(lists.A.indexOf(pA)).map(id => vals[id]);
    const ask = { q: 'The loop compares pA and pB again. What does it find?', right: pA !== -1 ? `The same node: node ${vals[pA]}, the first shared one` : 'Both are null: the lists never join', wrong: ['Two different nodes: keep walking', pA !== -1 ? 'Both are null: the lists never join' : 'The same node: a shared one'] };
    s(7, pA !== -1 && !steps ? `The two heads are already the same node, node ${vals[pA]}, so the loop never runs. Return it. The answer list is ${res.join(' → ')}.`
      : pA !== -1 ? `pA and pB are the same node: node ${vals[pA]}, after ${plural(steps, 'step')} each. It is the first shared node, so return it. The answer list is ${res.join(' → ')}.`
      : steps && !switched ? `pA and pB are both null after ${plural(steps, 'step')} each. The lists have the same length, so the pointers reached the end together and never stood on the same node. Return null.`
      : steps ? `pA and pB are both null after ${plural(steps, 'step')} each. They walked every node of both lists and never met, so the lists do not join. Return null.` : 'Both heads are null, so the loop never runs. Return null.', show(), vars(), steps ? { end: true, ask } : { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 2095,
  full: {
    text: [
      'You get head, the first node of a singly linked list. Remove the middle node and leave all other nodes in their order.',
      ['Let n be the number of nodes. Counted from 0, the middle node is at index n / 2, rounded down.', 'So with an odd number of nodes it is the one exactly in the middle. With an even number it is the second of the two in the middle.', 'You are not told how long the list is.'],
      'Return the first node of the list that is left. If the list had only one node, that node is the middle, and you return null.',
    ],
    input: [['head', 'ListNode', 'the first node of the list; the examples show the values in order']],
    output: ['ListNode', 'the first node of the list without its middle node'],
    limits: ['1 ≤ number of nodes ≤ 10⁵', '1 ≤ node value ≤ 10⁵'],
    fits: d => d.a.length >= 1 && d.a.length <= 1e5 && d.a.every(v => Number.isInteger(v) && v >= 1 && v <= 1e5),
    notes: [
      'There are 7 nodes, and 7 / 2 rounded down is 3. The node at index 3 has the value 7 and is removed.',
      'There are 4 nodes, and 4 / 2 is 2. The node at index 2 has the value 3 and is removed.',
      'There is 1 node, and 1 / 2 rounded down is 0. The only node is the middle, so the list becomes empty.',
    ],
  },
  ask: 'Delete the middle node of a linked list and return the head. For n nodes, the middle is the node at index n / 2 rounded down, counting from 0. A list with one node becomes empty.',
  signals: ['The target is the middle of a linked list, and the length is not given.', 'To delete a node you need the node in front of it.'],
  hints: ['Two passes work: count the nodes, then walk to the middle. Can one pass find it?', 'A pointer that moves two nodes per step reaches the end when a one-node pointer is halfway. To delete, the slow pointer must stop one node early.', 'Start slow at the head and fast two nodes ahead of it. Move slow by one and fast by two until fast runs out. Then slow.next is the middle; skip over it.'],
  idea: 'When slow is at index i, fast is at index 2i + 2. The loop stops with fast at index n − 1 when n is odd, or just past the end, at n, when n is even. In both cases i + 1 is n / 2 rounded down: the middle. So slow stands one node before it and owns the link that must change.',
  steps: ['If the list has one node, return null.', 'Set slow = head and fast = head.next.next.', 'While fast and fast.next exist: slow moves one node, fast moves two.', 'Set slow.next = slow.next.next.', 'Return head.'],
  key: 'Give fast a head start of two nodes, so slow stops just before the middle.',
  recap: ['Only one node: the result is an empty list.', 'Start fast two nodes ahead: slow starts at the head.', 'Move slow one step and fast two: until fast runs out.', 'Skip the next node of slow: that is the middle.'],
  cx: 'O(n) time: fast walks over the list once. O(1) space: two pointers and no counter.',
  traps: ['Starting fast at head. Then slow stops on the middle, and the link in front of it is out of reach.', 'Forgetting the list with one node. head.next.next fails when head.next is null.', 'Checking only fast in the loop. fast.next.next fails when fast is the last node.'],
  follow: 'A dummy node in front of the head removes the special case: start slow on the dummy and fast on the head. Finding the middle without deleting it is problem 876.',
  fn: 'deleteMiddle',
  code: [
    'function deleteMiddle(head) {',
    '  if (!head.next) return null;           // one node: the list becomes empty',
    '  let slow = head, fast = head.next.next;   // fast starts two nodes ahead',
    '  while (fast && fast.next) {',
    '    slow = slow.next;                    // one node',
    '    fast = fast.next.next;               // two nodes',
    '  }',
    '  slow.next = slow.next.next;            // slow is just before the middle',
    '  return head;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a))),
  presets: [{ a: [1, 3, 4, 7, 1, 2, 6] }, { a: [1, 2, 3, 4] }, { a: [5] }],
  gen: () => ({ a: R(1 + Math.floor(Math.random() * 8), 1, 9) }),
  tests: [[{ a: [5] }, []], [{ a: [2, 1] }, [2]], [{ a: [1, 2, 3] }, [1, 3]], [{ a: [1, 2, 3, 4] }, [1, 2, 4]], [{ a: [1, 3, 4, 7, 1, 2, 6] }, [1, 3, 4, 1, 2, 6]]],
  brute: d => { const out = d.a.slice(); out.splice(Math.floor(out.length / 2), 1); return out; },
  run(d) {
    const vals = d.a, n = vals.length, nx = seq(n), F = [], s = rec(F);
    let slow = 0, fast = -1, live = false, gone = -1;
    const show = () => [CH(`list of ${plural(n, 'node')}`, vals, nx.slice(), { cls: i => (i === gone ? 'bad' : ''), ptrs: live ? [{ n: 'slow', i: slow, c: 'p1' }].concat(fast !== -1 ? [{ n: 'fast', i: fast, c: 'p2' }] : []) : [] })];
    const vars = () => [['slow', `${vals[slow]} (index ${slow})`], ['fast', fast === -1 ? 'null' : `${vals[fast]} (index ${fast})`]];
    if (n === 1) {
      gone = 0;
      s(2, `head.next is null: the list has one node, node ${vals[0]}. It is its own middle, so the list becomes empty. Return null.`, show(), [], { end: true });
      F.res = []; return F;
    }
    s(2, 'head.next exists, so the list has at least two nodes. The head stays, and fast can start two nodes ahead without an error.', show(), [['head', vals[0]], ['head.next', vals[1]]]);
    fast = n > 2 ? 2 : -1; live = true;
    s(3, `slow starts on the head, node ${vals[0]}. fast starts two nodes ahead: ${fast === -1 ? 'that is past the end, so fast is null' : `node ${vals[fast]} at index 2`}.`, show(), vars());
    while (fast !== -1 && nx[fast] !== -1) {
      slow = nx[slow]; fast = nx[nx[fast]];
      s(6, `slow moves one node to index ${slow}. fast moves two nodes: ${fast === -1 ? 'it runs off the end and is null' : `to index ${fast}`}.`, show(), vars());
    }
    const mid = nx[slow];
    const ask = { q: `fast cannot take two more steps, so the loop stops with slow on index ${slow}. Which node does the code remove now?`, right: `Index ${mid}: node ${vals[mid]}`, wrong: others(`Index ${mid}: node ${vals[mid]}`, [`Index ${slow}: node ${vals[slow]}`, mid + 1 < n ? `Index ${mid + 1}: node ${vals[mid + 1]}` : 'No node: slow is the last one', `Index 0: node ${vals[0]}`]) };
    s(4, fast === -1 ? `fast is null, so the loop stops. slow is on index ${slow}, one node before the middle at index ${mid}.` : `fast is on the last node, so fast.next is null and the loop stops. slow is on index ${slow}, one node before the middle at index ${mid}.`, show(), vars(), { ask });
    nx[slow] = nx[mid]; gone = mid;
    // The chain panel draws a first node that points at null as a reversed list, so two nodes get their own drawing.
    s(8, `slow.next = slow.next.next: node ${vals[slow]} at index ${slow} now points ${nx[slow] === -1 ? 'at null' : `at node ${vals[nx[slow]]} at index ${nx[slow]}`}. Node ${vals[mid]} at index ${mid} is out of the list.`, n === 2 ? [CH('list after the change', [vals[0]], [-1], { ptrs: [{ n: 'slow', i: 0, c: 'p1' }] }), L('removed', [vals[1]])] : show(), vars());
    const res = vals.filter((_, i) => i !== mid);
    s(9, `Return head: ${res.join(' → ')}. One pass, and no counting.`, [CH('result', res, seq(res.length))], [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 141,
  full: {
    text: [
      'You get head, the first node of a singly linked list. Decide whether the list has a cycle.',
      'Normally the next link of the last node is null, so a walk along the links ends. In a list with a cycle, the last node leads back to a node of the list. A walk then never ends.',
      ['The last node may lead back to any node, also to itself.', 'Equal values say nothing. A cycle means that you reach the same node again.', 'An empty list has no cycle.'],
      'Return true if there is a cycle, otherwise false. Try to use only O(1) extra space.',
    ],
    input: [['head', 'ListNode', 'the first node of the list, or null; the examples show the values in order'], ['pos', 'number', 'only for the examples: the index, from 0, of the node the last node leads to; −1 means no cycle. Your function does not get it']],
    output: ['boolean', 'true if the list has a cycle, otherwise false'],
    limits: ['0 ≤ number of nodes ≤ 10⁴', '−10⁵ ≤ node value ≤ 10⁵', 'pos is −1 or a valid index of the list.'],
    fits: d => d.a.length <= 1e4 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e5) && Number.isInteger(d.pos) && d.pos >= -1 && d.pos < d.a.length,
    notes: [
      'The last node, 7, leads back to index 1, the node 2. From there the walk goes round and round.',
      'The last node leads to null, so the walk ends after node 5. There is no cycle.',
      'Node 2 leads back to node 1, and node 1 leads to node 2 again. Both nodes are in the cycle.',
    ],
  },
  ask: 'Decide whether a linked list has a cycle. A cycle exists when following next pointers brings you back to a node you have already visited. Return true or false.',
  signals: ['Following next pointers may never end.', 'They want O(1) extra space, so you cannot store the visited nodes.'],
  hints: ['A set of visited nodes solves it in O(n) space. What could show a loop without remembering anything?', 'Think of two runners on a round track. The faster one passes the slower one again and again. On a straight road it never happens.', 'Move slow one node and fast two nodes per step. If they ever stand on the same node, a cycle exists. If fast reaches null, it does not.'],
  idea: 'Without a cycle, fast stays ahead of slow and reaches the end, so the loop stops. With a cycle, both end up inside it. From then on, count the steps that fast needs to reach slow. In every move, slow adds one and fast takes away two, so this distance falls by exactly one. It cannot skip zero, so they must meet and fast never jumps over slow.',
  steps: ['Start slow and fast on the head.', 'While fast and fast.next exist: move slow one node and fast two nodes.', 'If slow and fast are the same node, return true.', 'If the loop ends, fast found the end of the list: return false.'],
  key: 'In a loop, the fast runner always catches the slow one.',
  recap: ['Start both at the head: slow takes one step, fast takes two.', 'They stand on the same node: there is a cycle, so return true.', 'Fast reaches the end: there is no cycle, so return false.'],
  cx: 'O(n) time: slow enters the cycle in fewer than n steps, and then fast catches it within one lap. O(1) space: two pointers replace the set of visited nodes.',
  traps: ['Comparing before moving. Both start on the head, so every list with two or more nodes gives true.', 'Checking only fast in the loop condition. fast.next.next fails when fast is the last node.', 'Comparing values instead of nodes. Two different nodes can hold the same value.'],
  follow: 'Linked List Cycle II asks where the cycle starts. After the meeting, move one pointer back to the head and step both by one; they meet at the start. The real input is only a head; here the test gives pos, the index the last node points back to, or −1.',
  fn: 'hasCycle',
  code: [
    'function hasCycle(head) {',
    '  let slow = head, fast = head;',
    '  while (fast && fast.next) {',
    '    slow = slow.next;                    // one node',
    '    fast = fast.next.next;               // two nodes',
    '    if (slow === fast) return true;      // fast caught slow: only a cycle allows that',
    '  }',
    '  return false;                          // fast reached the end: no cycle',
    '}',
  ],
  // pos is the index that the last node points back to, or -1 for a list that ends in null.
  call: (f, d) => {
    const nodes = d.a.map(v => ({ val: v, next: null }));
    nodes.forEach((x, i) => { x.next = i + 1 < nodes.length ? nodes[i + 1] : d.pos >= 0 ? nodes[d.pos] : null; });
    return f(nodes.length ? nodes[0] : null);
  },
  presets: [{ a: [3, 2, 0, 4, 7], pos: 1 }, { a: [1, 2, 3, 4, 5], pos: -1 }, { a: [1, 2], pos: 0 }],
  gen: () => { const n = Math.floor(Math.random() * 8); return { a: R(n, 1, 9), pos: n && Math.random() < 0.6 ? Math.floor(Math.random() * n) : -1 }; },
  tests: [[{ a: [], pos: -1 }, false], [{ a: [1], pos: -1 }, false], [{ a: [1], pos: 0 }, true], [{ a: [3, 2, 0, 4], pos: 1 }, true], [{ a: [1, 2], pos: 0 }, true], [{ a: [1, 2, 3, 4, 5], pos: -1 }, false], [{ a: [5, 5, 5], pos: -1 }, false], [{ a: [1, 2, 3], pos: 2 }, true]],
  // Slow and clear: follow the indexes and remember each one. Seeing an index twice means a cycle.
  brute: d => { const seen = new Set(); let i = d.a.length ? 0 : -1; while (i !== -1) { if (seen.has(i)) return true; seen.add(i); i = i + 1 < d.a.length ? i + 1 : d.pos; } return false; },
  run(d) {
    const vals = d.a, n = vals.length, nx = vals.map((_, i) => (i + 1 < n ? i + 1 : d.pos)), F = [], s = rec(F);
    let slow = n ? 0 : -1, fast = slow, met = false, round = 0;
    const show = () => [CH(d.pos >= 0 ? `list: the last node points back to index ${d.pos}` : 'list: the last node points at null', vals, nx.slice(), { cls: i => (met && i === slow ? 'hit' : d.pos >= 0 && i >= d.pos ? 'r2' : ''), ptrs: (slow !== -1 ? [{ n: 'slow', i: slow, c: 'p1' }] : []).concat(fast !== -1 ? [{ n: 'fast', i: fast, c: 'p2' }] : []) })];
    const at = i => (i === -1 ? 'null' : `index ${i}`);
    const vars = () => [['slow', at(slow)], ['fast', at(fast)]];
    s(2, n ? `slow and fast both start on the head, index 0.${d.pos >= 0 ? ' The ringed nodes form the cycle, but the code cannot see that.' : ''}` : 'The list is empty, so slow and fast are both null.', show(), vars());
    while (fast !== -1 && nx[fast] !== -1) {
      round++;
      const s0 = slow, f0 = fast;
      slow = nx[slow]; fast = nx[nx[fast]];
      const wrapped = d.pos < 0 ? '' : s0 === n - 1 ? ' Both went through the back link.' : f0 >= n - 2 ? ' fast went through the back link.' : '';
      const wrapAsk = f0 === n - 1 && n > 2 ? { ask: { q: `fast is on index ${f0}, the last node, and moves two nodes. Where does it land?`, right: `On index ${fast}`, wrong: ['On null, past the end', fast === d.pos ? 'It stays, because it cannot move' : `On index ${d.pos}`] } } : {};
      s(5, `slow moves one node: index ${s0} to ${at(slow)}. fast moves two nodes: index ${f0} to ${at(fast)}.${wrapped}`, show(), vars(), wrapAsk);
      met = slow === fast;
      const ask = round === 1 || met ? { ask: { q: `slow is on ${at(slow)} and fast is ${fast === -1 ? 'null' : 'on ' + at(fast)}. What does the check slow === fast do?`, right: met ? 'Same node: return true' : 'Different: keep going', wrong: [met ? 'Different: keep going' : 'Same node: return true', 'Return false'] } } : {};
      if (met) {
        s(6, `slow and fast are the same node, at index ${slow}, after ${plural(round, 'step')}. fast could only come back to slow through a cycle. Return true.`, show(), vars(), Object.assign({ end: true }, ask));
        F.res = true; return F;
      }
      s(6, fast === -1 ? 'slow is a node and fast is null. They are different, so the check fails.' : `Index ${slow} and index ${fast} are different nodes${vals[slow] === vals[fast] ? ', even though both hold ' + vals[slow] : ''}. Keep going.`, show(), vars(), ask);
    }
    s(3, n === 0 ? 'fast is null, so the loop does not run.' : fast === -1 ? 'fast is null: it ran off the end of the list. The loop stops.' : `fast is on index ${fast}, the last node, and fast.next is null. fast cannot take two more steps, so the loop stops.`, show(), vars(), n > 2 && fast !== -1 ? { ask: { q: `fast is on index ${fast}, the last node. Does the loop run once more?`, right: 'No: fast.next is null', wrong: ['Yes: fast moves one node, to null', 'Yes: slow has not reached the end yet'] } } : {});
    s(8, 'Return false. fast found the end of the list, and a list with a cycle has no end.', show(), vars(), { end: true });
    F.res = false; return F;
  },
});

DSA.problem({
  num: 61,
  full: {
    text: [
      'You get head, the first node of a singly linked list, and a number k. Rotate the list to the right by k places.',
      ['Rotating by one place means: the last node moves to the front, and all other nodes move one place back.', 'Rotating by k places means doing this k times.', 'k may be 0. Then nothing changes.', 'k may be much larger than the number of nodes.'],
      'Return the first node of the rotated list. If the list is empty, return null.',
    ],
    input: [['head', 'ListNode', 'the first node of the list, or null; the examples show the values in order'], ['k', 'number', 'how many places to rotate']],
    output: ['ListNode', 'the first node of the rotated list'],
    limits: ['0 ≤ number of nodes ≤ 500', '−100 ≤ node value ≤ 100', '0 ≤ k ≤ 2 × 10⁹'],
    fits: d => d.a.length <= 500 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 100) && Number.isInteger(d.k) && d.k >= 0 && d.k <= 2e9,
    notes: [
      'After one place the list is 5, 1, 2, 3, 4. After two places it is 4, 5, 1, 2, 3.',
      'The steps give 2, 0, 1, then 1, 2, 0, then 0, 1, 2, which is the start again. The fourth step gives 2, 0, 1.',
      'Three steps bring a list of 3 nodes back to its start. Six steps do this twice, so nothing changes.',
    ],
  },
  ask: 'Rotate a linked list to the right by k places: each time, the last node moves to the front. Return the new head. k can be much larger than the length of the list.',
  signals: ['The end of a list must move to the front, with the order inside both parts unchanged.', 'k can be much larger than the list, so some of the rotations repeat.'],
  hints: ['Rotating a list of n nodes n times gives the same list again. What does that say about a large k?', 'After the rotation, the last k nodes are in front. The list is only cut at one place and joined at another place.', 'Walk to the last node and count n. Link the last node to the head to make a ring. Walk n − k % n − 1 steps from the head to the new last node and cut after it.'],
  idea: 'A rotation changes no order inside the list; it only moves the starting point. Closing the list into a ring keeps every link correct. Then one cut, in front of the last k nodes, gives the answer. After n places every node is back where it was, so only k % n places count.',
  steps: ['If the list has fewer than two nodes, return it.', 'Walk to the last node and count the length n.', 'Set k = k % n. If k is 0, return the head.', 'Link the last node to the head: the list is a ring.', 'Walk n − k − 1 steps from the head. That node is the new last node.', 'The node after it is the new head. Cut the link between them and return the new head.'],
  key: 'Close the list into a ring, then cut it at the right place.',
  recap: ['Find the length and the last node: in one walk.', 'Make k small: use the remainder of k divided by the length. If it is 0, change nothing.', 'Link the last node to the head: now it is a ring.', 'Walk length minus k nodes: cut after that node. The next one is the new head.'],
  cx: 'O(n) time: one walk to the end and one walk to the cut. A huge k costs nothing after k % n. O(1) space: only pointers.',
  traps: ['Rotating one place at a time, k times. With k near 2 billion, that is 2 billion walks over the list.', 'Skipping k % n. When k is n or more, n − k is 0 or negative, and the loop does not run. The cut is then always after the first node, which is right only by luck.', 'Reading the new head after the cut. Save newTail.next first, then set it to null.', 'Linking the last node to the head and then returning early when k % n is 0. The ring stays closed and the list never ends.'],
  follow: 'Without the ring: walk two pointers with a gap of k, as in problem 19. When the front one is on the last node, the back one is on the new last node. The same two links change. For a left rotation by k, the new last node is k − 1 steps from the head.',
  fn: 'rotateRight',
  code: [
    'function rotateRight(head, k) {',
    '  if (!head || !head.next) return head;',
    '  let tail = head, n = 1;',
    '  while (tail.next) { tail = tail.next; n++; }   // find the last node and the length',
    '  k %= n;                                        // full turns change nothing',
    '  if (k === 0) return head;',
    '  tail.next = head;                              // close the list into a ring',
    '  let newTail = head;',
    '  for (let i = 1; i < n - k; i++) newTail = newTail.next;',
    '  const newHead = newTail.next;',
    '  newTail.next = null;                           // cut the ring',
    '  return newHead;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.a), d.k)),
  presets: [{ a: [1, 2, 3, 4, 5], k: 2 }, { a: [0, 1, 2], k: 4 }, { a: [1, 2, 3], k: 6 }],
  gen: () => ({ a: R(Math.floor(Math.random() * 8), 1, 9), k: Math.floor(Math.random() * 13) }),
  tests: [[{ a: [], k: 3 }, []], [{ a: [1], k: 5 }, [1]], [{ a: [1, 2, 3, 4, 5], k: 2 }, [4, 5, 1, 2, 3]], [{ a: [0, 1, 2], k: 4 }, [2, 0, 1]], [{ a: [1, 2], k: 2 }, [1, 2]], [{ a: [1, 2], k: 1 }, [2, 1]], [{ a: [1, 2, 3], k: 0 }, [1, 2, 3]], [{ a: [1, 2, 3], k: 7 }, [3, 1, 2]], [{ a: [1, 2, 3, 4], k: 3 }, [2, 3, 4, 1]]],
  // Slow and clear: do the rotation one place at a time, k times.
  brute: d => { const out = d.a.slice(); if (out.length) for (let t = 0; t < d.k; t++) out.unshift(out.pop()); return out; },
  run(d) {
    const vals = d.a, n = vals.length, nx = seq(n), F = [], s = rec(F);
    let k = d.k, tail = -1, newTail = -1, newHead = -1, count = 0;
    const show = () => [CH('list', vals, nx.slice(), { cls: i => (newHead !== -1 && i >= newHead ? 'r2' : ''), ptrs: (tail !== -1 ? [{ n: 'tail', i: tail, c: 'p2' }] : []).concat(newTail !== -1 ? [{ n: 'newTail', i: newTail, c: 'p1' }] : [], newHead !== -1 ? [{ n: 'newHead', i: newHead, c: 'p3' }] : []) })];
    const vars = () => [['k', k]].concat(count ? [['n', count]] : [], tail !== -1 ? [['tail', `${vals[tail]} (index ${tail})`]] : [], newTail !== -1 ? [['newTail', `${vals[newTail]} (index ${newTail})`]] : []);
    if (n < 2) {
      s(2, n ? `The list has one node, node ${vals[0]}. Any rotation gives the same list, so return head.` : 'The list is empty, so return head, which is null.', show(), vars(), { end: true });
      F.res = vals.slice(); return F;
    }
    s(2, `The list has at least two nodes, so there is work to do. k is ${k}.`, show(), vars());
    tail = 0; count = 1;
    s(3, `tail starts on the head, node ${vals[0]}, and n = 1 counts it.`, show(), vars());
    while (nx[tail] !== -1) { tail = nx[tail]; count++; s(4, `tail moves to node ${vals[tail]} at index ${tail}. n = ${count}.${nx[tail] === -1 ? ' tail.next is null, so this is the last node.' : ''}`, show(), vars()); }
    const k0 = k; k %= n;
    const lastK = k === 1 ? 'The last node' : `The last ${k} nodes`, lastk = 't' + lastK.slice(1);
    s(5, k0 >= n ? `k = ${k0} % ${n} = ${k}. Every ${n} rotations bring the list back, so ${k0} rotations give the same list as ${k}.` : `k = ${k0} % ${n} = ${k}. k was smaller than n, so nothing changes.`, show(), vars());
    if (k === 0) {
      s(6, `k is 0: the rotations are full turns${k0 === 0 ? ', or none at all' : ''}. Return head unchanged: ${vals.join(' → ')}.`, show(), vars(), { end: true });
      F.res = vals.slice(); return F;
    }
    s(6, `k is ${k}, not 0. ${lastK} must move to the front.`, show(), vars());
    nx[tail] = 0;
    s(7, `tail.next = head: node ${vals[tail]} at index ${tail} now points at the head. The list is a ring with no end.`, show(), vars());
    newTail = 0;
    const target = n - k - 1;
    const ask = { q: `n is ${n} and k is ${k}. ${lastK} ${k === 1 ? 'goes' : 'go'} to the front. Which index holds the new last node?`, right: `Index ${target}`, wrong: others(`Index ${target}`, [`Index ${n - k}`, `Index ${k}`, `Index ${k - 1}`, `Index ${n - 1}`]) };
    s(8, `newTail starts on the head. It must reach index ${n} − ${k} − 1 = ${target}, the node in front of ${lastk}.`, show(), vars(), { ask });
    for (let i = 1; i < n - k; i++) { newTail = nx[newTail]; s(9, `i = ${i}: newTail moves to node ${vals[newTail]} at index ${newTail}.${i === n - k - 1 ? ' The loop ends here: i would be ' + (n - k) + ', which is n − k.' : ''}`, show(), vars()); }
    if (target === 0) s(9, `n − k is 1, so the loop does not run. newTail stays on the head, index 0.`, show(), vars());
    newHead = nx[newTail];
    s(10, `newHead = newTail.next: node ${vals[newHead]} at index ${newHead}. Save it now, because the next line removes this link.`, show(), vars().concat([['newHead', `${vals[newHead]} (index ${newHead})`]]));
    nx[newTail] = -1;
    s(11, `newTail.next = null: the ring is cut after node ${vals[newTail]} at index ${newTail}. The list now ${newHead === n - 1 ? `starts at the old tail, index ${n - 1}` : `runs from index ${newHead} to the old tail at index ${n - 1}`}, then ${newTail === 0 ? 'ends at index 0' : `goes on from index 0 to index ${newTail}`}.`, show(), vars().concat([['newHead', `${vals[newHead]} (index ${newHead})`]]));
    const res = vals.slice(newHead).concat(vals.slice(0, newHead));
    s(12, `Return newHead: ${res.join(' → ')}. ${lastK} of the input ${k === 1 ? 'is' : 'are'} in front now.`, [CH('result, drawn in its new order', res, seq(res.length), { cls: i => (i < k ? 'r2' : '') })], [], { end: true });
    F.res = res; return F;
  },
});
})();
