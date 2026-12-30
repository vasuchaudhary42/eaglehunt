// Problems added after the comparison with NeetCode 250: 94, 142.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-5.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// ---------- 94 ----------
const ROOT = 'The root node, or null for an empty tree. Every node has val, left and right. The examples write a tree level by level, from left to right, with null for a missing child. Nothing is written below a missing child, and nulls at the end are left out.';
// For `fits`: a well-formed level-order list with at most max nodes, whole values from lo to hi, and no value below a missing node.
const isTree = (lv, max, lo, hi) => {
  const vals = lv.filter(v => v !== null); let n = 0; const go = t => { if (t) { n++; go(t.left); go(t.right); } }; go(DSA.tree.from(lv));
  return n === vals.length && n <= max && vals.every(v => Number.isInteger(v) && v >= lo && v <= hi);
};
// A random tree with n different values, in no special order.
const anyTree = n => {
  const vals = Array.from({ length: 20 }, (_, i) => i + 1).sort(() => Math.random() - 0.5).slice(0, n); let root = null;
  const put = (t, v) => { if (!t) return { val: v, left: null, right: null }; const side = Math.random() < 0.5 ? 'left' : 'right'; t[side] = put(t[side], v); return t; };
  vals.forEach(v => { root = put(root, v); });
  return root ? DSA.tree.to(root) : [];
};

DSA.problem({
  num: 94,
  full: {
    text: [
      'You get the root of a binary tree. Return the values of all its nodes in inorder.',
      'Inorder is a rule for every node of the tree:',
      ['First come all values of its left subtree.', 'Then comes the value of the node itself.', 'Last come all values of its right subtree.'],
      'The same rule is used inside each subtree. A missing child adds nothing.',
      'The tree does not have to be a search tree, so the result is not always sorted. Values may repeat. An empty tree gives an empty list.',
      'With recursion this is a short task. The real task here is to do it with a loop, without recursion.',
    ],
    input: [['root', 'TreeNode', ROOT]],
    output: ['number[]', 'the values of all nodes, in inorder'],
    limits: ['0 ≤ number of nodes ≤ 100', '−100 ≤ value of a node ≤ 100'],
    fits: d => isTree(d.lv, 100, -100, 100),
    notes: [
      'The left subtree of 1 gives 4, 2, 5. Then comes 1 itself. The right subtree gives 3, 6, because 3 has no left child.',
      'The root 7 has no left child, so 7 comes first. In its right subtree, 9 is the left child of 4, so 9 comes before 4.',
      'The tree has no nodes, so there is no value to return.',
    ],
  },
  ask: 'Return the values of a binary tree in inorder: for every node, first its left subtree, then the node, then its right subtree. Use a loop, not recursion.',
  signals: ['You need the order left, node, right.', 'Recursion is not allowed, or the tree may be very deep.', 'The walk must be able to pause after each value.'],
  hints: [
    'Which node of the tree is written first? What do you pass on the way to it?',
    'You pass each parent before its turn. It must wait until its left subtree is written. Which waiting parent is needed first: the oldest or the newest?',
    'Keep the parents on a stack. Go left and push every node. At the end, pop one, write its value, and go to its right child. Then do the same from there.',
  ],
  idea: 'A node goes on the stack when we pass it on the way to its left child. All nodes of its left subtree are pushed later, so they lie above it and leave before it. So when a node is on top and there is nothing more to enter, its left subtree is fully written, and the node is next. After it, inorder asks for its right subtree. We walk that subtree in the same way, before any node that still waits below. Every waiting node has this whole part on its left.',
  steps: [
    'Start with an empty result, an empty stack, and cur on the root.',
    'While cur is a node, push it and move cur to its left child.',
    'Pop the top node into cur and write its value to the result.',
    'Move cur to its right child, which may be null.',
    'Repeat from step 2 while cur is a node or the stack is not empty.',
  ],
  key: 'Go left and let the parents wait on a stack. The top one is always next, and then its right side.',
  recap: ['Go left to the end: every node you pass waits on the stack.', 'Take the top node: its left side is done, so write it.', 'Go to its right child: and start again from there.', 'Stop: when there is no node to enter and nobody waits.'],
  cx: 'O(n) time: each of the n nodes is pushed once and popped once. O(h) space: the waiting nodes all lie on one way down from the root, and h is the height of the tree. The result list is not counted.',
  traps: [
    'Looping only while cur is a node. In example 1 the loop then stops after the first value, 4, because 4 has no right child. Nodes 1 and 2 still wait on the stack.',
    'Going right only when there is a right child, with if (cur.right). Without one, cur stays on the node just written. It is pushed again, and the loop never ends.',
    'Writing the value when the node is pushed. That is preorder: example 1 gives 1, 2, 4, 5, 3, 6.',
  ],
  follow: 'Can you do it with O(1) extra space? Yes, with Morris traversal. Before you go left, the last node of the left subtree gets a link back to the current node. You return over this link and remove it. It takes O(n) time, but it changes the tree for a while.',
  fn: 'inorderTraversal',
  code: [
    'function inorderTraversal(root) {',
    '  const res = [], st = [];       // st: nodes that wait for their left side',
    '  let cur = root;                // the subtree we enter next',
    '  while (cur || st.length) {',
    '    while (cur) {                // go left as far as possible',
    '      st.push(cur);',
    '      cur = cur.left;',
    '    }',
    '    cur = st.pop();              // its left side is finished',
    '    res.push(cur.val);',
    '    cur = cur.right;             // now its right side, or null',
    '  }',
    '  return res;',
    '}',
  ],
  call: (f, d) => f(DSA.tree.from(d.lv)),
  presets: [{ lv: [1, 2, 3, 4, 5, null, 6] }, { lv: [7, null, 4, 9] }, { lv: [] }],
  gen: () => ({ lv: anyTree(rnd(9)) }),
  tests: [
    [{ lv: [] }, []],
    [{ lv: [1] }, [1]],
    [{ lv: [1, 2] }, [2, 1]],
    [{ lv: [1, null, 2] }, [1, 2]],
    [{ lv: [1, 2, 3, 4, 5, null, 6] }, [4, 2, 5, 1, 3, 6]],
    [{ lv: [7, null, 4, 9] }, [7, 9, 4]],
    [{ lv: [3, 1, null, null, 2] }, [1, 2, 3]],
    [{ lv: [5, 4, null, 3, null, 2] }, [2, 3, 4, 5]],
    [{ lv: [2, 2, 2] }, [2, 2, 2]],
  ],
  // The definition itself, with recursion: left list + node + right list.
  brute: d => { const go = t => (t ? go(t.left).concat(t.val, go(t.right)) : []); return go(DSA.tree.from(d.lv)); },
  run(d) {
    const tr = buildTree(d.lv), N = tr.nodes, F = [], s = rec(F), st = [], done = [], V = i => (i >= 0 ? N[i].v : 'null');
    let cur = N.length ? tr.root : -1, askPush = true, askRight = true, askTop = true;
    const show = () => [TR('tree', tr, i => (i === cur ? 'on' : done.includes(i) ? 'pre' : st.includes(i) ? 'sel' : '')), L('st (nodes that wait)', st.map(V), 'stack'), L('res', done.map(V))];
    const vars = () => [['cur', V(cur)], ['nodes on the stack', st.length]];
    // The values below node i on one side, in the order they were written.
    const part = i => (i < 0 ? [] : part(N[i].l).concat(N[i].v, part(N[i].r)));
    const top = () => V(st[st.length - 1]);
    s(3, cur < 0 ? 'The tree is empty: cur is null and nothing waits on the stack. So the loop will not run.' : `cur is the root, ${V(cur)}. The stack and the result are empty. ${N[cur].l >= 0 ? `The left side of ${V(cur)} must be written before ${V(cur)} itself.` : `${V(cur)} has no left side, so it will be the first value.`}`, show(), vars());
    while (cur >= 0 || st.length) {
      while (cur >= 0) {
        const v = V(cur), l = N[cur].l;
        const ask = l >= 0 && askPush ? { ask: { q: `cur is ${v}, and it has the left child ${V(l)}. What happens to ${v} now?`, right: 'It waits on the stack', wrong: ['Its value goes into res', 'Nothing: we only move on to its child'] } } : {};
        if (l >= 0) askPush = false;
        st.push(cur); cur = l;
        s(7, l >= 0 ? `Push ${v}: it must wait for its left side. cur moves to its left child, ${V(l)}.` : `Push ${v}. It has no left child, so cur is null and the way to the left ends here.`, show(), vars(), ask);
      }
      cur = st.pop(); done.push(cur);
      const v = V(cur), left = part(N[cur].l), r = N[cur].r;
      s(10, `Pop ${v} and write it. ${left.length ? `Its left side is finished: ${left.join(', ')} ${left.length === 1 ? 'is' : 'are'} already in res.` : `${v} has no left side, so nothing had to come before it.`}`, show(), vars());
      let ask = {};
      if (r >= 0 && st.length && askRight) { askRight = false; ask = { ask: { q: `${v} is written. Its right child is ${V(r)}, and ${top()} is on top of the stack. Where does the walk go now?`, right: `To ${V(r)}, the right child`, wrong: [`To ${top()}, the top of the stack`, 'Nowhere: the loop ends'] } }; }
      if (r < 0 && st.length && askTop) { askTop = false; ask = { ask: { q: `${v} is written and has no right child. What does the code do next?`, right: `It pops ${top()} from the stack`, wrong: ['It stops, because cur is null', `It pushes ${v} again`] } }; }
      cur = r;
      s(11, r >= 0 ? `cur moves to the right child of ${v}, which is ${V(r)}. ${st.length ? `${top()} must wait longer, because ${V(r)} is on its left side too.` : `Nobody waits on the stack, but there is still ${V(r)} to enter.`}` : `${v} has no right child, so cur is null. ${st.length ? `The next node in order is the top of the stack, ${top()}.` : 'The stack is empty too, so the loop ends.'}`, show(), vars(), ask);
    }
    const res = done.map(V);
    s(13, res.length ? `Return [${res.join(', ')}]. ${res.length === 1 ? 'The one node was' : `Each of the ${res.length} nodes was`} pushed once and popped once.` : 'Return the empty list.', show(), vars(), { end: true });
    F.res = res; return F;
  },
});

// ---------- 142 ----------
DSA.problem({
  num: 142,
  full: {
    text: [
      'You get head, the first node of a singly linked list. The list may have a cycle: then the last node does not lead to null, but back to a node of the list.',
      'Find the node where the cycle starts. This is the node that the last node leads back to. When you walk from head, it is the first node that you reach a second time.',
      ['The cycle may start at any node: at the head, in the middle, or at the last node, which then leads to itself.', 'If the list has no cycle, return null. An empty list has no cycle.', 'Values may repeat, so equal values prove nothing. Only the same node counts.', 'Do not change the list.'],
      'Your function returns the node itself. A node cannot be printed well, so this page shows its index, counted from 0. For no cycle it shows null.',
      'Try to use only O(1) extra space.',
    ],
    input: [['head', 'ListNode', 'the first node of the list, or null; the examples show the values in order'], ['pos', 'number', 'only for the examples: the index of the node that the last node leads to; −1 means no cycle. Your function does not get it']],
    output: ['ListNode or null', 'the node where the cycle starts, shown as its index; null if there is no cycle'],
    limits: ['0 ≤ number of nodes ≤ 10⁴', '−10⁵ ≤ node value ≤ 10⁵', 'pos is −1 or a valid index of the list.'],
    fits: d => d.head.length <= 1e4 && d.head.every(v => Number.isInteger(v) && Math.abs(v) <= 1e5) && Number.isInteger(d.pos) && d.pos >= -1 && d.pos < d.head.length,
    notes: [
      'The last node, 7, leads back to the node 6 at index 2. The walk is 5, 8, 6, 9, 7 and then 6 again. So 6 is the first node you reach twice.',
      'The last node, 2, leads back to the node 6 at index 3. The cycle has only these two nodes. The three nodes before it are visited once.',
      'The values are equal, but these are three different nodes. The last one leads to null, so there is no cycle.',
    ],
  },
  ask: 'The last node of a linked list may lead back to an earlier node, which makes a cycle. Return the node where the cycle starts, or null if there is none. Use O(1) extra space.',
  signals: ['You must find where a loop starts, not only that there is one.', 'Every step leads to exactly one next place.', 'O(1) extra space, so no set of visited nodes.'],
  hints: [
    'How do you find out that there is a cycle, without a set? What do you know at the end of that method, besides yes or no?',
    'When a slow and a fast pointer meet, fast has made twice as many steps as slow. Both stand on the same node. What must the extra steps be?',
    'The extra steps are full laps. Put slow back on the head and leave fast where they met. Then move both one step at a time. They meet where the cycle starts.',
  ],
  idea: 'When they meet, slow has made k steps and fast has made 2k. Both are on the same node, so the k extra steps of fast are full laps. Now slow goes back to the head. slow needed k steps from the head to the node where fast stands, so fast is k steps ahead on the same walk. Both take single steps, so this distance stays a number of full laps. When slow reaches the start of the cycle, fast is full laps ahead, so it stands on the same node. They cannot meet earlier: slow is still outside the cycle, and fast is inside.',
  steps: [
    'Put slow and fast on the head.',
    'While fast and fast.next exist, move slow one node and fast two nodes.',
    'If the loop ends without a meeting, there is no cycle: return null.',
    'If they meet, put slow back on the head and leave fast where it is.',
    'Move both one node at a time until they are the same node. Return it.',
  ],
  key: 'After the two pointers meet, restart one at the head. With equal speed, they meet where the cycle starts.',
  recap: ['Walk at two speeds: slow takes one step, fast takes two.', 'Fast finds the end: no cycle, so return null.', 'They meet: put slow back on the head, and fast stays.', 'Walk at one speed: the next meeting is the start of the cycle.'],
  cx: 'O(n) time: slow makes at most n steps until they meet, and then fewer than n steps to the start of the cycle. O(1) space: two pointers replace the set of visited nodes.',
  traps: [
    'Returning the first meeting point. It is only some node of the cycle: in example 1 they meet at index 3, but the cycle starts at index 2.',
    'Starting fast one node ahead, on head.next. That is fine for a yes or no answer. Here fast is then not full laps ahead. In example 1 the second loop never ends.',
    'Comparing values instead of nodes in the first test. In example 3 all values are 7. The test then finds a meeting without a cycle, and the second loop crashes at the end of the list.',
  ],
  follow: 'How long is the cycle? After the first meeting, leave slow there and move fast one node at a time until it is back. The number of steps is the length. Find the Duplicate Number (287) is this same method on an array: each value is read as a link to an index.',
  fn: 'detectCycle',
  code: [
    'function detectCycle(head) {',
    '  let slow = head, fast = head;',
    '  while (fast && fast.next) {',
    '    slow = slow.next;            // one node',
    '    fast = fast.next.next;       // two nodes',
    '    if (slow === fast) {         // they met, so there is a cycle',
    '      slow = head;               // fast stays where they met',
    '      while (slow !== fast) {    // now both move one node',
    '        slow = slow.next;',
    '        fast = fast.next;',
    '      }',
    '      return slow;               // the start of the cycle',
    '    }',
    '  }',
    '  return null;                   // fast found the end: no cycle',
    '}',
  ],
  // The function gets nodes. pos closes the cycle here, and the returned node is shown as its index.
  call: (f, d) => {
    const nodes = d.head.map(v => ({ val: v, next: null }));
    nodes.forEach((x, i) => { x.next = nodes[i + 1] || nodes[d.pos] || null; });
    const got = f(nodes[0] || null);
    return got ? nodes.indexOf(got) : null;
  },
  presets: [{ head: [5, 8, 6, 9, 7], pos: 2 }, { head: [5, 1, 8, 6, 2], pos: 3 }, { head: [7, 7, 7], pos: -1 }],
  gen: () => { const n = rnd(9); return { head: R(n, 1, 9), pos: n && Math.random() < 0.8 ? rnd(n) : -1 }; },
  tests: [
    [{ head: [], pos: -1 }, null],
    [{ head: [1], pos: -1 }, null],
    [{ head: [1], pos: 0 }, 0],
    [{ head: [1, 2], pos: 0 }, 0],
    [{ head: [1, 2], pos: 1 }, 1],
    [{ head: [5, 8, 6, 9, 7], pos: 2 }, 2],
    [{ head: [5, 1, 8, 6, 2], pos: 3 }, 3],
    [{ head: [7, 7, 7], pos: -1 }, null],
    [{ head: [4, 4, 4, 4], pos: 1 }, 1],
    [{ head: [1, 2, 3, 4, 5, 6], pos: 5 }, 5],
  ],
  // Follow the indexes and remember each one. The first index seen twice is the start.
  brute: d => { const seen = new Set(); let i = d.head.length ? 0 : -1; while (i !== -1) { if (seen.has(i)) return i; seen.add(i); i = i + 1 < d.head.length ? i + 1 : d.pos; } return null; },
  run(d) {
    const vals = d.head, n = vals.length, nx = vals.map((_, i) => (i + 1 < n ? i + 1 : d.pos)), F = [], s = rec(F), at = i => (i < 0 ? 'null' : `index ${i}`);
    let slow = n ? 0 : -1, fast = slow, k = 0, phase = 1, hit = -1;
    const show = () => [CH(d.pos >= 0 ? `list: the last node leads back to index ${d.pos}` : 'list: the last node leads to null', vals, nx.slice(), { cls: i => (i === hit ? 'hit' : d.pos >= 0 && i >= d.pos ? 'r2' : ''), ptrs: [{ n: 'slow', i: slow, c: 'p1' }, { n: 'fast', i: fast, c: 'p2' }].filter(p => p.i >= 0) })];
    const vars = () => [['slow', at(slow)], ['fast', at(fast)]].concat(phase === 1 ? [['steps of slow', k], ['steps of fast', 2 * k]] : [['fast is ahead by', plural(k, 'step')]]);
    s(2, n ? `slow and fast both start on the head, index 0.${d.pos >= 0 ? ' The ringed nodes form the cycle, but the code does not know that yet.' : ''}` : 'The list is empty, so slow and fast are both null.', show(), vars());
    while (fast !== -1 && nx[fast] !== -1) {
      const s0 = slow, f0 = fast, mid = nx[fast];
      slow = nx[slow]; fast = nx[mid]; k++;
      const met = slow === fast;
      if (met) {
        s(6, `slow: ${s0} → ${slow}. fast: ${f0} → ${mid} → ${fast}. They are on the same node, index ${slow}, so there is a cycle. slow made ${plural(k, 'step')}, fast made ${2 * k}.`, show(), vars());
        const meet = fast, c = n - d.pos; slow = 0; phase = 2;
        s(7, `slow goes back to the head, and fast stays on index ${meet}. fast made ${plural(k, 'extra step')}: ${k === c ? 'one full lap' : `${k / c} full laps`} of ${plural(c, 'node')}. On the walk from the head, fast is now exactly that far ahead of slow.`, show(), vars(), { ask: { q: `slow and fast have met on index ${meet}. What does the code do next?`, right: 'It puts slow back on the head', wrong: [`It returns index ${meet}`, 'It puts both back on the head'] } });
        while (slow !== fast) {
          const a = slow, b = fast, ask = b === n - 1 ? { ask: { q: `slow is on index ${a}, and fast is on index ${b}, the last node. Both move one node. Where do they stand?`, right: `slow on ${nx[a]}, fast on ${nx[b]}`, wrong: [`slow on ${nx[a]}, fast on null`, `slow on ${nx[a]}, fast on ${nx[nx[b]] === nx[b] ? 0 : nx[nx[b]]}`] } } : {};
          slow = nx[slow]; fast = nx[fast];
          s(10, `One node each. slow: ${a} → ${slow}. fast: ${b} → ${fast}. ${slow === fast ? 'Now they are on the same node.' : slow < d.pos ? 'slow is still outside the cycle, and fast is inside.' : 'They are not on the same node yet.'}`, show(), vars(), ask);
        }
        hit = slow;
        s(12, `Return the node at index ${slow}, which holds ${vals[slow]}. ${slow === 0 ? 'The cycle starts at the head, so slow did not have to move at all.' : `Seen from the head, it is the first node of the cycle: ${plural(slow, 'step')} away.`}`, show(), vars(), { end: true });
        F.res = slow; return F;
      }
      s(6, `slow: ${s0} → ${slow}. fast: ${f0} → ${mid} → ${fast < 0 ? 'null' : fast}. ${fast < 0 ? 'fast has left the list, so they are not equal.' : `Different nodes${vals[slow] === vals[fast] ? `, although both hold ${vals[slow]}` : ''}, so go on.`}`, show(), vars(), f0 === n - 1 || (f0 === n - 2 && d.pos >= 0) ? { ask: { q: `fast is on index ${f0}, and the last node is index ${n - 1}. Where is fast after two steps?`, right: `On index ${fast}`, wrong: ['On null, behind the last node', `On index ${fast === n - 1 ? 0 : n - 1}`] } } : {});
    }
    const last = fast;
    s(15, `${last < 0 ? 'fast is null' : `fast is on index ${last}, the last node, and fast.next is null`}, so the loop ${k ? 'ends' : 'does not run'}. A list with an end has no cycle. Return null.`, show(), vars(), Object.assign({ end: true }, k ? { ask: { q: `${last < 0 ? 'fast is null' : `fast is on index ${last}, and fast.next is null`}. What does that prove?`, right: 'The list has an end, so no cycle', wrong: ['Nothing yet: slow must also reach the end', 'The cycle starts at the last node'] } } : {}));
    F.res = null; return F;
  },
});
})();
