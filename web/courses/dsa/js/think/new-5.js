// Developer questions for js/problems/new-5.js. The rules: section 3b of the dsa-course skill.
(() => {
// A list whose last node leads back to index pos.
const ring = (vals, pos) => { const nodes = vals.map(v => ({ val: v, next: null })); nodes.forEach((x, i) => { x.next = nodes[i + 1] || nodes[pos] || null; }); return nodes[0]; };

DSA.think(94, [
  { at: 0, q: 'A node knows its children, but not its parent. What must a loop remember to find its way back up?', right: 'The nodes it passed on the way left', wrong: ['The nodes whose values are already in the result', 'Only the right children it has not entered yet'], why: 'Recursion does this for us: every open call still holds its node. In a loop we need our own store for the same nodes.' },
  { at: 10, visit: 2, q: 'A node is popped and written at once. The code does not check its left child again. Why is that safe?', right: 'Its left side was above it on the stack', wrong: ['A node with a left child is never on top', 'Left children are written when they are pushed'], why: 'Everything on its left side came onto the stack later than the node. A stack gives back the later ones first, so they are all written already.' },
  { at: 'end', q: 'The inner while (cur) becomes if (cur). What does a root 1 with the left child 2 return?', right: '[1]', wrong: ['[2, 1]', '[1, 2]'], why: 'cur moves to node 2, but node 2 is not pushed. Then the pop puts node 1 into cur. Nothing leads to node 2 any more, so it is lost.', proof: { swap: ['while (cur) {', 'if (cur) {'], run: f => f(DSA.tree.from([1, 2])), gives: [1] } },
]);
DSA.think(142, [
  { at: 0, q: 'Suppose slow made k steps and fast made 2k, and they meet. What are the k extra steps of fast?', right: 'One or more full laps', wrong: ['Exactly one lap, never more', 'The way from the head to the start of the cycle'], why: 'After its first k steps, fast stood on the node where slow stands now. After k more it is there again. Inside a cycle, only full laps bring you back.' },
  { at: 10, q: 'Both pointers now move at the same speed. Why can they not meet before the start of the cycle?', right: 'Up to there, slow is outside the cycle', wrong: ['fast needs one more lap to catch up with slow', 'Two pointers with the same speed never meet'], why: 'fast can never leave the cycle. So the first node they can share is the first cycle node that slow reaches.' },
  { at: 'end', q: 'fast starts on head.next instead of head. The list is 1, 2, and node 2 leads back to node 1. What happens?', right: 'The second loop never ends', wrong: ['It still returns node 1', 'It returns null, because they never meet'], why: 'They meet on node 2, where fast is 3 steps from the head. A lap has 2 steps, so 3 is not a number of full laps. Single steps never change that.', proof: { swap: ['fast = head;', 'fast = head.next;'], run: f => f(ring([1, 2], 0)).val, gives: 'loops' } },
]);
})();
