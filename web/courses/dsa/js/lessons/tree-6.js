// Full lessons for js/problems/tree-6.js: a value carried down a path, two values handed up, and links that change. See section 3d of the dsa-course skill.
(() => {
// A tree from its level list. The nodes are named by their number in that list (0 is the root), because values can repeat.
// cls: { on: [0, 3] }; lab: { 3: 'text' }.
const T = (label, lv, cls = {}, lab = {}) => TR(label, buildTree(lv), i => Object.keys(cls).find(c => cls[c].includes(i)) || '', i => (lab[i] === undefined ? '' : String(lab[i])));

// ---------- 112 ----------
// Numbers: 5 is 0, 4 is 1, 8 is 2, 11 is 3, 13 is 4, the lower 4 is 5, 7 is 6, 2 is 7.
const P9 = [5, 4, 8, 11, null, 13, 4, 7, 2];

DSA.lesson(112, {
  hand: {
    preset: 1,
    ask: 'The target is 3. Is there a path from the root to a leaf with this sum?',
    why: 'Only node 3 is a leaf, so there is one path: 1 → 2 → 3. Its sum is 6, not 3.',
    wrong: [
      [true, '1 + 2 is 3, but node 2 has a child. A path must go on until it reaches a leaf.'],
    ],
  },
  ideas: [
    {
      name: 'Test when the tree ends', cx: ['O(n)', 'O(h)'],
      say: 'Go down and take each value away from the target. When there is no node any more, the path is over. Then look if 0 is left.',
      code: ['function hasPathSum(root, target) {', '  if (!root) return target === 0;', '  const rest = target - root.val;', '  return hasPathSum(root.left, rest) || hasPathSum(root.right, rest);', '}'],
      fails: { d: { lv: [1, 2, null, 3], target: 3 }, why: 'Node 2 has a left child but no right child. After 1 and 2 nothing is left of the target, so the empty place on the right says true. But no path ends at node 2.' },
      learn: 'Taking values away on the way down is fine. Only the test stands in the wrong place: a path ends at a leaf.',
    },
  ],
  best: { name: 'Test at the leaf', cx: ['O(n)', 'O(h)'] },
  see: () => [
    { ask: { q: 'The target is 22, and every path begins with the 5. What must the nodes after the 5 add up to?', right: '17', wrong: ['22', '27'], show: [T('target = 22', P9, { on: [0] })] },
      note: 'So both children get the same question as the root, with a smaller number: is there a path from here to a leaf with the sum 17? We call this number rest.', panels: [T('label = rest after the node', P9, { on: [0], sel: [1, 2] }, { 0: 17 })] },
    { note: 'Each node takes its own value away. 17 − 4 is 13, and 13 − 11 is 2. Node 11 does not have to know the values above it. The one number, rest, says all that matters about them.', panels: [T('label = rest after the node', P9, { sel: [0, 1], on: [3] }, { 0: 17, 1: 13, 3: 2 })] },
    { ask: { q: 'Take another target for a moment: 9. Now rest is 0 at node 4, and 4 has one child, 11. What must node 4 do?', right: 'Ask its child 11, with rest 0', wrong: ['Return true, because 5 + 4 is 9', 'Return true, because its right side is empty'], show: [T('target = 9', P9, { sel: [0], on: [1] }, { 0: 4, 1: 0 })] },
      note: 'No path ends at node 4, so its 0 proves nothing yet. The empty place on its right is not a leaf, so it always answers false. And a rest below 0 is no reason to stop: a negative value could bring it back.', panels: [T('target = 9: the path goes on', P9, { sel: [0, 1], on: [3] }, { 0: 4, 1: 0, 3: -11 })] },
    { ask: { q: 'Back to the target 22. Node 11 hands rest = 2 to its children 7 and 2. Both are leaves. What do they return?', right: '7 returns false, 2 returns true', wrong: ['7 returns true, 2 returns false', 'Both return false'], show: [T('target = 22', P9, { sel: [0, 1, 3], on: [6, 7] }, { 0: 17, 1: 13, 3: 2 })] },
      note: 'A leaf takes its own value away first, and then it tests. At 7 the rest is 2 − 7 = −5. At 2 it is 2 − 2 = 0, so this path has the sum 22.', panels: [T('the test happens at the leaves', P9, { sel: [0, 1, 3], bad: [6], hit: [7] }, { 0: 17, 1: 13, 3: 2, 6: -5, 7: 0 })] },
    { ask: { q: 'Node 11 gets false from 7 and true from 2. What does it tell node 4?', right: 'true', wrong: ['false', 'its rest, 2'] },
      note: 'One good path is enough, so the two answers are joined with "or". The true goes up to 4 and to the root. The root does not ask its right side any more, so 8 and the nodes below it are never visited.', panels: [T('label = what the call returns', P9, { hit: [0, 1, 3, 7], bad: [6], out: [2, 4, 5] }, { 0: 'true', 1: 'true', 3: 'true', 6: 'false', 7: 'true' })] },
  ],
  parts: [
    { name: 'No node', lines: [2, 2], what: 'An empty place answers false, whatever the target is.', why: 'There is no leaf here, so no path ends here. This also covers an empty tree with target 0.' },
    { name: 'Take the value away', lines: [3, 3], what: 'rest is what the nodes below still have to add up to.', why: 'The node belongs to every path that goes through it.' },
    { name: 'The leaf decides', lines: [4, 4], what: 'If both children are missing, say whether rest is exactly 0.', why: 'Only here is a path complete.' },
    { name: 'Ask both sides', lines: [5, 5], what: 'Give rest to the children. One true is enough.', why: 'Each child answers the same question for a smaller tree.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What does an empty place answer?', wrong: ['if (!root) return target === 0;'], why: ['A node with one child has an empty place too. The path would end there, although the node is not a leaf.'] },
      { line: 4, q: 'When is a path complete?', wrong: ['if (rest === 0) return true;', 'if (!root.left || !root.right) return rest === 0;'], why: ['The sum can fit at a node that still has children. No path ends there.', 'With "or", a node with one child counts as a leaf. The path below that child is never tried.'] },
      { line: 5, q: 'What do we ask the children?', wrong: ['return hasPathSum(root.left, rest) && hasPathSum(root.right, rest);', 'return hasPathSum(root.left, target) || hasPathSum(root.right, target);'], why: ['This wants a good path on both sides. One path is enough.', 'The value of this node is lost, so in the end each leaf is compared with the full target.'] },
    ],
  },
  say: [
    'I do not add the path up at the end. I take each value away from the target on the way down.',
    'So a child gets the same question with a smaller number, and it does not need to know the path above it.',
    'I test only at a leaf, when both children are missing. An empty place returns false, because a node with one child is not the end of a path.',
    'I join the two sides with "or". Each node is visited at most once: O(n) time, and O(h) space for the calls.',
  ],
});

// ---------- 129 ----------
// Numbers: 4 is 0, 9 is 1, 0 is 2, 5 is 3, 1 is 4.
const DIG = [4, 9, 0, 5, 1], ONE = [1, 2, 3, null, 5];

DSA.lesson(129, {
  hand: {
    ask: 'Each path from the root to a leaf spells a number. What is the sum of these numbers?',
    why: 'There are three leaves: 5, 1 and 0. Their paths spell 495, 491 and 40. Together that is 1026.',
    wrong: [
      [36, 'This adds up the digits of each path: 18 + 14 + 4. But the digits stand next to each other, so 4, 9, 5 is 495.'],
      [1075, 'This also adds 49. But node 9 has children, so no path ends there.'],
    ],
  },
  ideas: [
    {
      name: 'Write the paths down', cx: ['O(n × h)', 'O(n × h)'],
      say: 'Carry the path down as a text and put one digit behind it at each node. Keep the text of each leaf. At the end, turn all texts into numbers and add them.',
      code: ['function sumNumbers(root) {', '  const paths = [];', '  const walk = (node, text) => {', '    if (!node) return;', '    text += node.val;', '    if (!node.left && !node.right) paths.push(text);', '    walk(node.left, text);', '    walk(node.right, text);', '  };', "  walk(root, '');", '  return paths.reduce((sum, p) => sum + Number(p), 0);', '}'],
      extra: 'It is right. But it keeps a text with all digits for every leaf, and reads each text once more at the end only to add it.',
      learn: 'We want one sum, not a list of texts. So let us carry the number itself, and add at once.',
    },
  ],
  best: { name: 'Carry the number', cx: ['O(n)', 'O(h)'] },
  see: () => [
    { ask: { q: 'At node 9 the path spells the number 49. The next digit is 5. How do we get 495 without any text?', right: '49 × 10 + 5', wrong: ['49 + 5 × 10', '49 + 5'], show: [T('label = num, the number so far', DIG, { sel: [0], on: [1] }, { 0: 4, 1: 49 })] },
      note: 'Times 10 moves every digit one place to the left: 49 becomes 490. Now the last place is free for the 5. We need only the number of the parent and the own digit.', panels: [T('label = num, the number so far', DIG, { sel: [0, 1], on: [3] }, { 0: 4, 1: 49, 3: 495 })] },
    { ask: { q: 'The call for 5 is over. Now node 9 calls its other child, 1. Which number does it hand down?', right: '49', wrong: ['495', '4'] },
      note: 'num is a parameter, so every call has its own copy. The 495 was made in the call for 5, and it is gone with that call. In the call for 9, num is still 49. So the leaf 1 gets 491, and there is nothing to undo.', panels: [T('label = num in each call', DIG, { sel: [0, 1], pre: [3], on: [4] }, { 0: 4, 1: 49, 3: 495, 4: 491 })] },
    { ask: { q: 'Both leaves give their number back to node 9. What does node 9 give back to node 4?', right: '986, the sum of both', wrong: ['49, its own number', '1035, the sum of both and its own 49'] },
      note: 'Two different things travel here. Down goes the number of one path. Up comes a sum: all finished numbers below this node. The 49 is not finished, so it is not in the sum.', panels: [T('label = what the call gives back', DIG, { sel: [0], on: [1], hit: [3, 4] }, { 1: 986, 3: 495, 4: 491 })] },
    { note: 'The leaf 0 spells 4 × 10 + 0 = 40 and gives that back. The root adds its two sides: 986 + 40 = 1026.', panels: [T('label = what the call gives back', DIG, { on: [0], pre: [1, 3, 4], hit: [2] }, { 0: 1026, 1: 986, 2: 40, 3: 495, 4: 491 })] },
    { ask: { q: 'Now example 2. Node 2 spells 12. It has a right child but no left child. What must the empty place on its left give back?', right: '0', wrong: ['12', '120'], show: [T('label = num, the number so far', ONE, { sel: [0], on: [1] }, { 0: 1, 1: 12 })] },
      note: 'The 12 goes on to 125, so it must not enter the sum by itself. An empty place ends no number. It gives 0, and 0 changes nothing: 0 + 125 = 125. With the 13 on the other side, the answer is 138.', panels: [T('label = what the call gives back', ONE, { on: [0], pre: [1], hit: [2, 3] }, { 0: 138, 1: 125, 2: 13, 3: 125 })] },
  ],
  parts: [
    { name: 'No node', lines: [2, 3], what: 'walk gets a node and the number above it. An empty place gives back 0.', why: 'No number ends at an empty place, and 0 does not change a sum.' },
    { name: 'One more digit', lines: [4, 4], what: 'Move the number one place to the left and add the digit.', why: 'The digits above stand in front of this one, so each of them is worth ten times as much now.' },
    { name: 'A finished number', lines: [5, 5], what: 'At a leaf, give the number back.', why: 'The path ends here. This is the only place where a number enters the sum.' },
    { name: 'Add the two sides', lines: [6, 6], what: 'Hand num to both children and add what they give back.', why: 'Every leaf below this node is on one of the two sides, and never on both.' },
    { name: 'Start', lines: [8, 8], what: 'Begin at the root with the number 0.', why: '0 × 10 plus the first digit is the first digit itself.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What does an empty place give back?', wrong: ['if (!node) return num;'], why: ['A node with one child would add its unfinished number to the sum.'] },
      { line: 4, q: 'How does the new digit join the number?', wrong: ['num = num + node.val;', 'num = num + node.val * 10;'], why: ['This is the sum of the digits. Their places are lost.', 'The number must move to the left, not the new digit. The new digit stands in the last place.'] },
      { line: 6, q: 'What does a node with children give back?', wrong: ['return num + walk(node.left, num) + walk(node.right, num);', 'return Math.max(walk(node.left, num), walk(node.right, num));'], why: ['This adds the unfinished number of the node too.', 'This keeps only the larger side. The task wants all numbers.'] },
    ],
  },
  say: [
    'One more digit means number times 10 plus the digit. So a node needs only the number of its parent.',
    'I pass that number down as a parameter. Each call has its own copy, so the second child starts from the right number.',
    'A leaf returns its number, an empty place returns 0, and every other node returns the sum of its two sides.',
    'Each node is visited once: O(n) time. The calls need O(h) space.',
  ],
});

// ---------- 437 ----------
// Numbers: the root 1 is 0, 2 is 1, the upper 3 is 2, the leaf 1 is 3, the leaf 3 is 4. Sums from the root: 1, 3, 4, 4, 7.
const Q5 = [1, 2, 3, 1, null, 3], BACK = [1, 2, null, -2, 5];
const seenBox = (label, sums, times, cls = {}) => G(label, [times.map((v, i) => ({ v, c: cls[i] || '' }))], { rh: ['times'], ch: sums.map(s => 'sum ' + s) });

DSA.lesson(437, {
  hand: {
    preset: 1,
    ask: 'The target is 3. A path may start and end at any node, but it only goes down. How many paths have the sum 3?',
    why: 'There are four: 1 → 2 from the root, 2 → 1 below it, and each of the two nodes with the value 3 alone.',
    wrong: [
      [1, 'This counts only the path from the root, 1 → 2. A path may start at any node.'],
      [3, 'This counts the value 3 only once. The two nodes with a 3 are different nodes, so they are two paths.'],
    ],
  },
  ideas: [
    {
      name: 'Start at every node', cx: ['O(n²)', 'O(h)'],
      say: 'Take each node as the start of a path. Go down from it, and count every node where the sum is exactly the target.',
      code: ['function pathSum(root, target) {', '  const from = (node, rest) => {', '    if (!node) return 0;', '    rest -= node.val;', '    return (rest === 0 ? 1 : 0) + from(node.left, rest) + from(node.right, rest);', '  };', '  if (!root) return 0;', '  return from(root, target) + pathSum(root.left, target) + pathSum(root.right, target);', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'A node is visited again for every start above it. In a tree that is one long chain, this adds up to about n² / 2 visits.' },
      learn: 'Problem 560 had the same trouble in an array. There we fixed the end of the piece and looked up earlier totals in a map.',
    },
    {
      name: 'The map from 560', cx: ['O(n)', 'O(n)'],
      say: 'In 560, a map held every earlier total and how often it came. Do the same here: carry the sum from the root down. At each node, look up the sum minus the target, then store the own sum.',
      code: ['function pathSum(root, target) {', '  const seen = new Map([[0, 1]]);', '  let count = 0;', '  const walk = (node, sum) => {', '    if (!node) return;', '    sum += node.val;', '    count += seen.get(sum - target) || 0;', '    seen.set(sum, (seen.get(sum) || 0) + 1);', '    walk(node.left, sum);', '    walk(node.right, sum);', '  };', '  walk(root, 0);', '  return count;', '}'],
      fails: { d: { lv: [1, 2, 3, 1, null, 3], target: 3 }, why: 'It finds the four paths and one more that does not exist. An array has one way through it. A tree has many, and here all of them write into the same map.' },
      learn: 'The lookup is right. But the map must know only the sums that stand above the current node.',
    },
  ],
  best: { name: 'A map that forgets', cx: ['O(n)', 'O(n)'], steps: n => n }, sizes: { of: 'nodes', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'Under each node stands the sum from the root down to it. How do these sums give us the path from node 2 to the leaf 1?', right: '4 − 1, the root is taken away', wrong: ['4 − 3, node 2 is taken away', '3 + 4, both sums together'], show: [T('label = sum from the root', Q5, { sel: [1, 3] }, { 0: 1, 1: 3, 3: 4 })] },
      note: 'The sum 4 holds the whole way 1 → 2 → 1. The part above our path has the sum 1. Take it away, and 2 → 1 is left: 3. So every downward path is one sum minus an earlier sum on the same way.', panels: [T('4 − 1 = 3', Q5, { r2: [0], sel: [1], on: [3] }, { 0: 1, 1: 3, 3: 4 })] },
    { ask: { q: 'We stand at node 2. The sum is 3 and the target is 3. Which earlier sum gives a path that ends here?', right: '0, the sum before the root', wrong: ['1, the sum at the root', '3, the sum at node 2'], show: [T('sum = 3, target = 3', Q5, { sel: [0], on: [1] }, { 0: 1, 1: 3 })] },
      note: 'Sum minus earlier sum must be 3, so the earlier sum is 3 − 3 = 0. That is the start, before any node. The map seen holds each sum and how many times it is there. No node writes the 0, so we put it in ourselves. count is 1.', panels: [T('look up 3 − 3 = 0', Q5, { sel: [0, 1] }, { 0: 1, 1: 3 }), seenBox('seen, before node 2 stores its sum', [0, 1], [1, 1], { 0: 'hit' })] },
    { note: 'At the leaf 1 the sum is 4. We look up 4 − 3 = 1, and the root has written a 1. So count is 2. Then the leaf stores its own sum, 4. Up to here it is the same as in an array.', panels: [T('look up 4 − 3 = 1', Q5, { r2: [0], sel: [1, 3] }, { 0: 1, 1: 3, 3: 4 }), seenBox('seen, after the leaf stored its sum', [0, 1, 3, 4], [1, 1, 1, 1], { 1: 'hit', 3: 'on' })] },
    { ask: { q: 'The left side is done, and we enter the right child of the root. Which of the four sums in seen belong to the way from the root to this node?', right: 'Only 0 and 1', wrong: ['0, 1 and 3', 'All four'], show: [T('we enter the right side', Q5, { sel: [0], pre: [1, 3], on: [2] }, { 0: 1, 1: 3, 3: 4 }), seenBox('seen, if nothing is removed', [0, 1, 3, 4], [1, 1, 1, 1])] },
      note: 'In an array, every earlier total lies on the one way to us, so 560 never took anything out. Here 3 and 4 come from the left side, and no path leads from there to us. They must be out of the map.', panels: [T('no way leads from left to right', Q5, { sel: [0], bad: [1, 3], on: [2] }, { 0: 1, 1: 3, 3: 4 }), seenBox('two sums do not belong here', [0, 1, 3, 4], [1, 1, 1, 1], { 2: 'bad', 3: 'bad' })] },
    { ask: { q: 'So each node must take its own sum back. What is the right moment for that?', right: 'After both of its children are done', wrong: ['Directly after its own lookup', 'Between its left and its right child'] },
      note: 'While we are below a node, it is on our way, so its sum must stay. When both children are done, we leave it. The leaf 1 lowers the count of 4 to 0, then node 2 does the same with 3.', panels: [T('back at the root', Q5, { on: [0], pre: [1, 3] }, { 0: 1 }), seenBox('seen, before the right side starts', [0, 1, 3, 4], [1, 1, 0, 0], { 2: 'pre', 3: 'pre' })] },
    { note: 'Now the right side. At the upper 3 the sum is 4, and 4 − 3 = 1 is there once: count is 3. At the leaf the sum is 7, and 7 − 3 = 4 is there once, from its parent: count is 4. A 4 left over from the left side would have counted a second time.', panels: [T('look up 7 − 3 = 4', Q5, { sel: [0], pre: [1, 3], r2: [2], on: [4] }, { 0: 1, 2: 4, 4: 7 }), seenBox('seen at the leaf 3', [0, 1, 3, 4], [1, 1, 0, 1], { 3: 'hit' })] },
    { ask: { q: 'Another tree. The root and node −2 both have the sum 1. Node −2 is done, and node 5 comes next. What do we do with the sum 1?', right: 'Lower its number from 2 to 1', wrong: ['Delete the sum 1 from seen', 'Keep the 2, as the root has a 1 too'], show: [T('label = sum from the root', BACK, { sel: [0, 1], on: [2] }, { 0: 1, 1: 3, 2: 1 }), seenBox('seen at node −2', [0, 1, 3], [1, 2, 1])] },
      note: 'One of the two belongs to the root, and the root is still above node 5. If we delete the sum, paths that start under the root are lost. So a node takes back exactly the one that it added.', panels: [T('the root is still on the way', BACK, { sel: [0, 1], pre: [2], on: [3] }, { 0: 1, 1: 3, 3: 8 }), seenBox('seen at node 5', [0, 1, 3], [1, 1, 1], { 1: 'on' })] },
  ],
  parts: [
    { name: 'The start', lines: [2, 3], what: 'seen begins with the sum 0, there one time.', why: 'A path that starts at the root has nothing above it. Its earlier sum is 0.' },
    { name: 'The sum here', lines: [4, 6], what: 'Add the value to the sum of the parent.', why: 'sum is a parameter, so each call has its own and does not have to repair it.' },
    { name: 'Count the starts above', lines: [7, 7], what: 'Look up sum − target, and add how often it is there.', why: 'Each time is one place above where a path can start that ends at this node.' },
    { name: 'Write', lines: [8, 8], what: 'Store the own sum, after the lookup.', why: 'With target 0, a node would find itself if it stored first.' },
    { name: 'Go down', lines: [9, 10], what: 'Walk through both sides with the same map.', why: 'This node is above all of them, so all of them may use its sum.' },
    { name: 'Undo', lines: [11, 11], what: 'Lower the number of this sum by one.', why: 'All calls share one map. The next side must find it as if we had never been here.' },
    { name: 'Run and answer', lines: [13, 14], what: 'Start above the root with the sum 0, then return the count.', why: 'Each path has one last node, and it was counted there.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What is in the map before the root?', wrong: ['const seen = new Map();'], why: ['Paths that start at the root find no earlier sum. A tree with one node that fits would give 0.'] },
      { line: 7, q: 'How many paths end at this node?', wrong: ['count += seen.get(target - sum) || 0;', 'count += seen.has(sum - target) ? 1 : 0;'], why: ['Sum minus the earlier sum is the target. So the earlier one is sum − target, not the other way round.', 'With zeros or negative values, the same sum can stand above us more than once. Each one is another start. Also, a sum that was taken back is still a key, with the number 0.'] },
      { line: 11, q: 'What do we do before we leave the node?', wrong: ['sum -= node.val;', 'seen.delete(sum - target);'], why: ['sum is only the copy of this call, and it ends with the call. The old sum is still in the shared map.', 'This removes the sum that we looked up. The own sum stays in the map for the other side.'] },
    ],
  },
  say: [
    'A downward path is the sum from the root to its end minus the sum from the root to the place above its start.',
    'So at each node I look up how often the sum minus the target is above me. This is the prefix sum idea from arrays.',
    'In a tree the map must hold only the current way from the root. So after both children I take my own sum out again.',
    'I lower the count and do not delete the key, because the same sum can stand on the way twice.',
    'One lookup per node makes O(n) time. The map needs O(n) space and the calls O(h).',
  ],
});

// ---------- 1372 ----------
// Numbers: 1 is 0, 2 is 1, 3 is 2, 6 is 3, 4 is 4, 5 is 5. The best path starts at 2, not at the root.
const Z6 = [1, 2, null, 3, 6, null, 4, null, null, 5];

DSA.lesson(1372, {
  hand: {
    preset: 1,
    ask: 'Count steps, not nodes. How long is the longest zigzag path in this tree?',
    why: 'Start at the right child of the root. Go right, left, right. These are 3 steps, and no path is longer.',
    wrong: [
      [4, 'This also counts the step from the root to its right child. But then two steps to the right follow each other.'],
      [2, 'This looks only at paths from the root: right, then left. A path may start at any node.'],
    ],
  },
  ideas: [
    {
      name: 'Follow from every node', cx: ['O(n²)', 'O(h)'],
      say: 'From each node, follow two paths: one that starts to the left and one that starts to the right. Change the side after each step, and count until the child is missing.',
      code: ['function longestZigZag(root) {', '  let best = 0;', '  const follow = (node, left) => {', '    let steps = -1;', '    while (node) {', '      node = left ? node.left : node.right;', '      left = !left;', '      steps++;', '    }', '    return steps;', '  };', '  const visit = node => {', '    if (!node) return;', '    best = Math.max(best, follow(node, true), follow(node, false));', '    visit(node.left);', '    visit(node.right);', '  };', '  visit(root);', '  return best;', '}'],
      slow: { steps: n => n * n / 2, why: 'In a tree that is one long zigzag, every node follows the same path down to the end again. That is about n² / 2 steps.' },
      learn: 'The path from a node is one step plus a path from its child. So the child should give its length back.',
    },
    {
      name: 'One length per node', cx: ['O(n)', 'O(h)'],
      say: 'Every call gives back the longest zigzag path from its node. The parent takes the longer side and adds one step.',
      code: ['function longestZigZag(root) {', '  let best = 0;', '  const walk = node => {', '    if (!node) return -1;', '    const a = walk(node.left), b = walk(node.right);', '    const len = 1 + Math.max(a, b);', '    best = Math.max(best, len);', '    return len;', '  };', '  walk(root);', '  return best;', '}'],
      fails: { d: { lv: [1, 2, null, 3] }, why: 'Node 2 says 1, but that step goes to the left. Node 1 also steps to the left and adds 1. The result is two steps to the same side.' },
      learn: 'A length alone is not enough. The parent must also know to which side that path starts.',
    },
  ],
  best: { name: 'Two lengths per node', cx: ['O(n)', 'O(h)'], steps: n => n }, sizes: { of: 'nodes', n: [10, 1000, 50000] },
  see: () => [
    { ask: { q: 'In this tree of our own, a path starts at node 1 and steps to its left child 2. Which node may come next?', right: 'Only 6', wrong: ['Only 3', '3 or 6'], show: [T('our own tree: the first step goes left', Z6, { sel: [0], on: [1] })] },
      note: 'After a step to the left, the next one must go right. So node 1 can use only the paths of node 2 that start to the right. A longer path through 3 would not help it.', panels: [T('our own tree: left, then right', Z6, { sel: [0, 1], on: [3], out: [2, 4, 5] })] },
    { ask: { q: 'The call for a node does not know if it is a left or a right child. What should it give back, so that any parent can go on?', right: 'One length for each first side', wrong: ['Its longer length and the side of it', 'Only the length that starts right'] },
      note: 'A left child is asked for the path that starts right. A right child is asked for the one that starts left. So each call gives back both, as a pair: [goLeft, goRight].', panels: [T('our own tree, the pair is [goLeft, goRight]', Z6, { on: [1] }, { 1: '[?, ?]' })] },
    { ask: { q: 'The leaf 5 cannot make any step, so its pair must be [0, 0]. The code always adds 1 for the step to a child. What must a missing child give back?', right: '−1 for both sides', wrong: ['0 for both sides', '1 for both sides'] },
      note: 'There is no step to a missing child. 1 + (−1) = 0 takes that step away again. So the same line works for a real child and for a missing one.', panels: [T('our own tree, label = [goLeft, goRight]', Z6, { on: [5] }, { 5: '[0, 0]' })] },
    { note: 'Node 4 has only a left child, 5. goLeft is one step plus the path of 5 that starts right: 1 + 0 = 1. goRight is 1 + (−1) = 0, because there is no right child.', panels: [T('our own tree, label = [goLeft, goRight]', Z6, { on: [4], pre: [5] }, { 5: '[0, 0]', 4: '[1, 0]' })] },
    { ask: { q: 'Node 3 has only a right child, 4, with the pair [1, 0]. Which pair does node 3 give back?', right: '[0, 2]', wrong: ['[0, 1]', '[2, 0]'] },
      note: 'It steps to the right, so node 4 must go on to the left. That is the first number of its pair: 1 + 1 = 2. The path is 3 → 4 → 5. Always take the other side of the child.', panels: [T('our own tree, label = [goLeft, goRight]', Z6, { on: [2], pre: [4, 5] }, { 5: '[0, 0]', 4: '[1, 0]', 2: '[0, 2]' })] },
    { note: 'Node 2 has two children. To the left: 1 + 2 = 3, over 3, 4 and 5. To the right: 1 + 0 = 1, only the step to 6. The largest number so far is 3, and we keep it in best.', panels: [T('our own tree, label = [goLeft, goRight]', Z6, { on: [1], pre: [2, 3, 4, 5] }, { 5: '[0, 0]', 4: '[1, 0]', 2: '[0, 2]', 3: '[0, 0]', 1: '[3, 1]' }), L('best', [3])] },
    { ask: { q: 'Node 1 steps to its left child 2, which gave back [3, 1]. What is goLeft of node 1?', right: '2', wrong: ['3', '4'] },
      note: 'Only the 1 may be used, so goLeft is 1 + 1 = 2. The path of length 3 starts at node 2 and cannot get longer at the top. So the answer is not in the pair of the root. It is in best.', panels: [T('our own tree, label = [goLeft, goRight]', Z6, { on: [0], hit: [1, 2, 4, 5], pre: [3] }, { 5: '[0, 0]', 4: '[1, 0]', 2: '[0, 2]', 3: '[0, 0]', 1: '[3, 1]', 0: '[2, 0]' }), L('best', [3])] },
  ],
  parts: [
    { name: 'The best so far', lines: [2, 2], what: 'best stands outside of walk, so every call can raise it.', why: 'The longest path can start at any node.' },
    { name: 'A missing child', lines: [4, 5], what: 'It gives back −1 for both sides.', why: 'The parent adds 1 for a step that does not exist. Together that is 0.' },
    { name: 'Children first', lines: [6, 6], what: 'Get the pair of the left child and the pair of the right child.', why: 'Both of our lengths are built on theirs.' },
    { name: 'Turn at the child', lines: [7, 8], what: 'A step left goes on with the right length of that child. A step right goes on with the left length.', why: 'Two steps to the same side are not allowed.' },
    { name: 'Record and hand up', lines: [9, 10], what: 'Raise best with both lengths, then give both to the parent.', why: 'best remembers paths that start here. The pair is for paths that start higher.' },
    { name: 'Run and answer', lines: [12, 13], what: 'Walk the whole tree, then return best.', why: 'The pair of the root knows only the paths that start at the root.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What does a missing child give back?', wrong: ['if (!node) return [0, 0];'], why: ['The parent adds 1 for a step to a child that is not there. A single node would give 1.'] },
      { line: 7, q: 'We step to the left. How long is the path?', wrong: ['const goLeft = 1 + a[0];', 'const goLeft = 1 + b[0];'], why: ['a[0] starts to the left again. That is two steps to the same side.', 'b belongs to the right child. After a step to the left we stand on the left child.'] },
      { line: 8, q: 'We step to the right. How long is the path?', wrong: ['const goRight = 1 + b[1];', 'const goRight = 1 + a[1];'], why: ['b[1] starts to the right again, so the path does not turn.', 'a belongs to the left child. After a step to the right we stand on the right child.'] },
      { line: 9, q: 'What do we keep for the answer?', wrong: ['best = Math.max(goLeft, goRight);'], why: ['Each node writes over the value of the nodes before. The root comes last, so only its paths would count.'] },
    ],
  },
  say: [
    'A zigzag path from a node is one step to a child, and then a path of that child that starts to the other side.',
    'One length per node is not enough, because the parent must know to which side it starts. So each call returns two lengths.',
    'For a step to the left I use the right length of the left child. For a step to the right it is the other way round.',
    'A missing child returns −1, so the step to it does not count. I keep the largest length of all nodes in best.',
    'Each node is visited once: O(n) time and O(h) space for the calls.',
  ],
});

// ---------- 114 ----------
// The tree of example 1 while its links change. In P6 the numbers are: 1 is 0, 2 is 1, 5 is 2, 3 is 3, 4 is 4, 6 is 5.
const P6 = [1, 2, 5, 3, 4, null, 6], HUNG = [1, 2, null, 3, 4, null, null, null, 5, null, 6], MOVED = [1, null, 2, 3, 4, null, null, null, 5, null, 6];
const LINE6 = [1, null, 2, null, 3, null, 4, null, 5, null, 6], EX2 = [1, 2, 3, 4, null, null, 5], EX2B = [1, null, 2, 4, 3, null, null, null, 5];

DSA.lesson(114, {
  hand: {
    preset: 1,
    ask: 'The chain must have the preorder of the tree: a node, then its whole left part, then its right part. Which result is right?',
    why: 'After 1 comes its whole left part: 2 and then 4. Only then comes the right part: 3 and then 5.',
    wrong: [
      [[1, null, 2, null, 3, null, 4, null, 5], 'This goes level by level: 2 and 3 first, then 4 and 5. In preorder the 4 comes directly after 2.'],
      [[1, null, 3, null, 5, null, 2, null, 4], 'Here the right part comes first. The left part must stand before it.'],
    ],
  },
  ideas: [
    {
      name: 'Collect, then link', cx: ['O(n)', 'O(n)'],
      say: 'Walk the tree in preorder and put all nodes into an array. Then link each node to the next one in the array.',
      code: ['function flatten(root) {', '  const nodes = [];', '  const walk = node => {', '    if (!node) return;', '    nodes.push(node);', '    walk(node.left);', '    walk(node.right);', '  };', '  walk(root);', '  for (let i = 0; i < nodes.length; i++) {', '    nodes[i].left = null;', '    nodes[i].right = nodes[i + 1] || null;', '  }', '  return root;', '}'],
      extra: 'It is right and fast. But the array holds every node, and the task asks if O(1) memory is possible.',
      learn: 'Most neighbours in the chain are neighbours in the tree already. Find the few links that are missing.',
    },
  ],
  best: { name: 'Hang the right part', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'Write the preorder of this tree in your head. Which node stands directly before 5?', right: '4', wrong: ['1', '2'], show: [T('node 1 with its two parts', P6, { on: [0], sel: [1, 3, 4], r2: [2, 5] })] },
      note: 'The order is 1, then the left part 2, 3, 4, then the right part 5, 6. So the missing link goes from the last node of the left part to the first node of the right part: from 4 to 5.', panels: [T('4 is the end of the left part, 5 begins the right part', P6, { sel: [1, 3], hit: [4], r2: [2, 5] })] },
    { note: 'How do we find the 4? A right side always comes last in preorder. So we start at 2 and go right as long as we can. The code calls this node last. Its right link is empty, so there is room for 5.', panels: [T('from cur = 1: one step left, then right to the end', P6, { on: [0], sel: [1], hit: [4], r2: [2, 5] }, { 0: 'cur', 4: 'last' })] },
    { ask: { q: 'Now 1 should point right to 2. But its right link still holds the 5. What if we write the 2 there first?', right: 'Nothing would point to 5 any more', wrong: ['We could not find 4 any more', 'The left part would be lost'] },
      note: 'So we save the 5 first: we hang it under last. The 6 below it comes along by itself. The right link of 1 still leads to 5 too (not drawn), but now we may write over it.', panels: [T('last.right = 5', HUNG, { on: [0], sel: [1, 2], hit: [3], r2: [4, 5] }, { 0: 'cur', 3: 'last' })] },
    { ask: { q: 'Now the whole left part of 1 moves to its right side, and its left link becomes null. What is the preorder of the tree after that?', right: 'Still 1, 2, 3, 4, 5, 6', wrong: ['1, 2, 4, 5, 6, 3', '1, 5, 6, 2, 3, 4'] },
      note: 'The order is the same as in the first tree. This is why the method is allowed: a move changes links, but never the preorder. And node 1 is finished: no left child, and 2 is on its right.', panels: [T('1 is finished', MOVED, { pre: [0], on: [1] }, { 0: 'done', 1: 'cur' })] },
    { note: 'cur goes one step right and does the same at 2. Its left part is only the 3, so 3 is last. The old right part, 4 with 5 and 6, goes under 3. The nodes after that have no left child, so cur only walks on.', panels: [T('the finished chain', LINE6, { pre: [0, 1], hit: [2], r2: [3, 4, 5] })] },
    { ask: { q: 'One hard case, example 2. Here 2 has a left child, 4, but no right child. Under which node does the code hang the 3?', right: 'Under 2', wrong: ['Under 4', 'Under 1, it stays where it is'], show: [T('cur is 1', EX2, { on: [0], sel: [1, 3], r2: [2, 4] }, { 0: 'cur' })] },
      note: 'Going right from 2 ends at once, so last is 2. The real end of the left part is 4. Is that wrong? No: the preorder is still 1, 2, 4, 3, 5. When cur comes to 2, the 3 moves on and goes under 4.', panels: [T('4 stands left, so it still comes before 3', EX2B, { pre: [0], on: [1], sel: [2], r2: [3, 4] }, { 0: 'done', 1: 'cur' })] },
  ],
  parts: [
    { name: 'Walk along the chain', lines: [2, 3], what: 'cur starts at the root and stops after the last node.', why: 'Everything above cur is a finished chain already.' },
    { name: 'Find the place', lines: [4, 6], what: 'If there is a left part, start at its top and go right to the end.', why: 'That node has a free right link, and the old right part must come after the left part.' },
    { name: 'Save the right part', lines: [7, 7], what: 'Hang the old right part under last.', why: 'It must hang somewhere before its link in cur is written over.' },
    { name: 'Move the left part', lines: [8, 9], what: 'Put the left part on the right side and clear the left link.', why: 'The next node in preorder is the top of the left part.' },
    { name: 'Go on', lines: [11, 11], what: 'Step to the next node of the chain.', why: 'cur has no left child now, so it is finished.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the root.', why: 'The first node of the preorder is always the root, so it never changes.' },
  ],
  build: {
    blocks: [[5, 6], [7, 7], [8, 8], [9, 9]],
    tips: [
      [1, 0, 'last is used before it was found.'],
      [2, 1, 'The right link of cur is written over too early. Nothing points to the old right part any more.'],
      [3, 2, 'The left link is cleared before the left part was moved, so the left part is lost.'],
      [3, 0, 'The left link is cleared first, so the search for last has no place to start.'],
      [2, 0, 'The left part was moved before last was found, so the old right part is already lost.'],
    ],
  },
  say: [
    'In preorder the right part of a node comes directly after its whole left part.',
    'So I go to the rightmost node of the left part and hang the right part there. Then I move the left part to the right side.',
    'This never changes the preorder. So I can step to the right and repeat until the chain ends.',
    'The old right part must be saved before I write over its link, else it is lost.',
    'Each link is walked at most twice, once by last and once by cur. That is O(n) time and O(1) space.',
  ],
});

// ---------- 700 ----------
// Numbers: 8 is 0, 4 is 1, 12 is 2, 2 is 3, 6 is 4, 10 is 5, 14 is 6, 5 is 7, 7 is 8.
const S9 = [8, 4, 12, 2, 6, 10, 14, null, null, 5, 7];

DSA.lesson(700, {
  hand: {
    ask: 'Find the node with the value 6. What is the output?',
    why: 'The output is node 6 itself. Its children 5 and 7 still hang below it, so they are shown too.',
    wrong: [
      [[6], 'This is only the value. The task wants the node, and a node brings everything below it.'],
      [[5, 6, 7], 'These are the right three nodes, but in sorted order. The found node stands first, then its children.'],
    ],
  },
  ideas: [
    {
      name: 'Search both sides', cx: ['O(n)', 'O(h)'],
      say: 'Look at the node. If it is not the right one, search in the left part, and then in the right part. This works in every binary tree.',
      code: ['function searchBST(root, val) {', '  if (!root || root.val === val) return root;', '  return searchBST(root.left, val) || searchBST(root.right, val);', '}'],
      slow: { steps: n => n, why: 'If the value is missing or stands far to the right, it visits all nodes, or nearly all. The best numbers here are for a tree with full levels.' },
      learn: 'We only ask "is it equal?" and get a yes or no. In a search tree, "smaller or larger?" tells us much more.',
    },
  ],
  best: { name: 'Follow the order', cx: ['O(h)', 'O(1)'], steps: n => Math.ceil(Math.log2(n + 1)) }, sizes: { of: 'nodes', n: [10, 1000, 5000] },
  see: () => [
    { ask: { q: 'We look for 6 and stand at 8. What do we know about the two hidden nodes below 12?', right: 'Both are larger than 8', wrong: ['One of them could still be 6', 'Nothing, before we go there'], show: [T('val = 6', [8, 4, 12, 2, 6, '?', '?', null, null, 5, 7], { on: [0] }, { 0: 'node' })] },
      note: 'The rule holds for the whole right part, not only for the child 12. All of it is larger than 8, and 6 is smaller. So one comparison rules out 8 and everything on its right.', panels: [T('6 is smaller than 8: go left', S9, { out: [0, 2, 5, 6], on: [1] }, { 1: 'node' })] },
    { ask: { q: 'Now 6 is larger than 4, so we go right. In a plain tree we would have to come back later for the other side. What is left to do there?', right: 'Nothing, so we never come back', wrong: ['Look at 2, after the right side', 'Look at 12, if 6 is not found'] },
      note: 'The 2 is smaller than 4, so it cannot be 6. No open side is left behind. That is why we need no recursion and no stack: one pointer that goes down is enough.', panels: [T('6 is larger than 4: go right', S9, { out: [0, 1, 2, 3, 5, 6], on: [4] }, { 4: 'node' })] },
    { note: 'The values are equal, so the loop stops. We return the pointer itself. The nodes 5 and 7 come with it, because they hang on this node.', panels: [T('return this node', S9, { out: [0, 1, 2, 3, 5, 6], hit: [4], sel: [7, 8] }, { 4: 'node' })] },
    { ask: { q: 'Now we look for 9. We go 8, 12, 10. The 9 is smaller than 10, but 10 has no left child. What does this prove?', right: '9 is nowhere in the tree', wrong: ['Only that 9 is not on this path', '9 can still be under 14'], show: [T('val = 9', S9, { out: [0, 1, 2, 3, 4, 6, 7, 8], on: [5] }, { 5: 'node' })] },
      note: 'Each step ruled out all other places. The empty place under 10 was the only one where 9 could stand. So node is null, the loop stops, and null is the right answer.', panels: [T('node is null', S9, { out: [0, 1, 2, 3, 4, 5, 6, 7, 8] })] },
    { ask: { q: 'This is a search tree too. How long does a search take in a tree of this form with n nodes?', right: 'Up to n steps', wrong: ['About log n steps', 'About n / 2 steps at most'], show: [T('all nodes on the right', [1, null, 2, null, 3, null, 4])] },
      note: 'One step goes down one level. So the cost is the height h, and here h is n. When every level is full, h is about log n: 5000 nodes then have only 13 levels. Say O(h), and name both cases.', panels: [T('one node per level', [1, null, 2, null, 3, null, 4], { sel: [0, 1, 2], on: [3] })] },
  ],
  parts: [
    { name: 'Start', lines: [2, 2], what: 'The pointer node begins at the root.', why: 'If the value exists, it is somewhere below this pointer. That stays true in every round.' },
    { name: 'Go on or stop', lines: [3, 3], what: 'Go on while there is a node and it is not the right one.', why: 'The test for a missing node comes first, because null has no val.' },
    { name: 'Choose the side', lines: [4, 4], what: 'Smaller goes left, larger goes right.', why: 'The other side holds only values that cannot be equal to val.' },
    { name: 'Answer', lines: [6, 6], what: 'Return the pointer.', why: 'It is the found node, or null if we fell out of the tree. One line serves both cases.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do we go on?', wrong: ['while (node) {', 'while (node.val !== val) {'], why: ['This never stops at the right node. It walks past it and always ends with null.', 'If the value is missing, node becomes null, and null has no val. The code crashes.'] },
      { line: 4, q: 'Where do we go next?', wrong: ['node = val > node.val ? node.left : node.right;', 'node = node.left || node.right;'], why: ['This is the wrong way round. Smaller values stand on the left.', 'This does not use the value. It follows one fixed path and misses the rest of the tree.'] },
      { line: 6, q: 'What do we return?', wrong: ['return root;', 'return node.val;'], why: ['root is still the top of the tree. We moved node.', 'The task wants the node, not its value. And if nothing was found, this crashes.'] },
    ],
  },
  say: [
    'In a search tree, one comparison tells me which side can hold the value. The other side is out completely.',
    'So I never come back, and I need no recursion. One pointer walks down.',
    'It stops at the right node or at null. In both cases I return the pointer.',
    'The cost is O(h) time and O(1) space. h is about log n in a balanced tree, and n in a chain.',
  ],
});

// ---------- 450 ----------
// Numbers in D8: 10 is 0, 5 is 1, 12 is 2, 3 is 3, 8 is 4, 6 is 5, 9 is 6, 7 is 7.
const D8 = [10, 5, 12, 3, 8, null, null, null, null, 6, 9, null, 7];
const NO6 = [10, 5, 12, 3, 8, null, null, null, null, 7, 9];                    // 6 deleted: 7 is node 5, 9 is node 6
const COPY = [10, 6, 12, 3, 8, null, null, null, null, 6, 9, null, 7], DONE = [10, 6, 12, 3, 8, null, null, null, null, 7, 9];

DSA.lesson(450, {
  hand: {
    ask: 'Delete the 5. Which tree is a right result? More than one can be right.',
    why: 'Only the 5 is gone, and the 6 stands in its place. The 3 on its left is smaller, and 8, 7 and 9 on its right are larger. Other right trees exist.',
    wrong: [
      [[10, null, 12], 'Everything below the 5 is gone too. Only the 5 may go.'],
      [[10, 8, 12, 3, 9, null, null, null, null, 6, null, null, 7], 'The 8 moved up. Now 6 and 7 stand on its right side, but they are smaller than 8.'],
    ],
  },
  ideas: [
    {
      name: 'Move the child up', cx: ['O(h)', 'O(h)'],
      say: 'Search for the key. A node with one child is replaced by that child. With two children, take the value of the right child, and delete that value below.',
      code: ['function deleteNode(root, key) {', '  if (!root) return null;', '  if (key < root.val) root.left = deleteNode(root.left, key);', '  else if (key > root.val) root.right = deleteNode(root.right, key);', '  else {', '    if (!root.left) return root.right;', '    if (!root.right) return root.left;', '    root.val = root.right.val;', '    root.right = deleteNode(root.right, root.val);', '  }', '  return root;', '}'],
      fails: { d: { lv: [10, 5, 12, 3, 8, null, null, null, null, 6, 9, null, 7], key: 5 }, why: 'The 8 is larger than 5, but it is not the next larger value. The 6 and the 7 were on its left. Now they are in the right part below the new 8, and a search for 6 fails.' },
      learn: 'The plan is good, only the value is wrong. The new value must be smaller than everything that stays on the right.',
    },
  ],
  best: { name: 'Take the next larger', cx: ['O(h)', 'O(h)'] },
  see: () => [
    { ask: { q: 'First an easy case: delete the 6. It has one child, 7. Which node can take its place under 8?', right: '7', wrong: ['5', '9'], show: [T('key = 6', D8, { bad: [5] })] },
      note: 'The 7 was below the 6, so it was already in the left part of 8 and in the right part of 5. It can move up one level, with all that hangs on it, and the order still holds.', panels: [T('7 took the place of 6', NO6, { hit: [5] })] },
    { ask: { q: 'The link from 8 must change from 6 to 7. A node does not know its parent. Which call can write that link?', right: 'The call for 8, with what comes back', wrong: ['The call for 6, before it ends', 'The call for 7, when it moves up'], show: [T('the link above 6 must change', D8, { on: [4], bad: [5], sel: [7] })] },
      note: 'Each call gives back the top of its part after the delete. The call for 6 gives back 7, and the call for 8 stores it in root.left. Without a child, null comes back, and the link becomes empty.', panels: [T('label = what the call gives back', D8, { on: [4], bad: [5], sel: [7] }, { 5: 'gives 7' })] },
    { ask: { q: 'Now delete the 5, with two children. We write another value into its place, and all other nodes stay on their side. Which values keep the order?', right: '3 or 6', wrong: ['3 or 8', '6 or 8'], show: [T('key = 5', D8, { bad: [1], sel: [3], r2: [4, 5, 6, 7] })] },
      note: 'In sorted order, 3 and 6 are the neighbours of 5. With the 8, the smaller 6 and 7 would stand on the wrong side. With the 6, everything that stays on the right is larger. We take the 6, the next larger value.', panels: [A('all values in sorted order', [3, 5, 6, 7, 8, 9, 10, 12], { cls: i => (i === 1 ? 'bad' : i === 2 ? 'hit' : i === 0 ? 'sel' : '') }), T('the 6 is the smallest value on the right', D8, { bad: [1], sel: [3], hit: [5], r2: [4, 6, 7] })] },
    { ask: { q: 'We stand at 5. How do we reach the smallest value of its right part?', right: 'One step right, then left to the end', wrong: ['One step left, then right to the end', 'One step right, and we are there'] },
      note: 'Smaller values are always on the left. So we go to 8, and then left as long as there is a left child. We stop at 6. The code calls this node next.', panels: [T('right once, then left to the end', D8, { bad: [1], sel: [4], hit: [5] }, { 5: 'next' })] },
    { ask: { q: 'We copy the 6 into the upper node. Now the old 6 must go. What do we know about it, in every tree?', right: 'It has no left child', wrong: ['It has no children at all', 'It has two children, like the 5'] },
      note: 'With a left child, there would be a smaller value and we would have gone on. So the old 6 has one child at most. To delete it is the easy case that we know already.', panels: [T('the 6 is here twice now', COPY, { hit: [1], bad: [5], sel: [7] })] },
    { note: 'So we call the same function on the right part, with the key 6. It must start at 8. If it started at the upper node, it would find the new 6 at once. The call puts 7 in the place of the old 6.', panels: [T('done: all other values are still here', DONE, { hit: [1], sel: [5] })] },
  ],
  parts: [
    { name: 'Not found', lines: [2, 2], what: 'An empty place gives back null.', why: 'The key is not in the tree, so the empty link stays empty.' },
    { name: 'Search', lines: [3, 4], what: 'Go to the side that can hold the key, and store what comes back.', why: 'The top of that side can be another node after the delete.' },
    { name: 'One child or none', lines: [5, 7], what: 'Give back the other side. It can be null.', why: 'The parent stores it, and the deleted node is out of the tree.' },
    { name: 'Find the next larger', lines: [8, 9], what: 'Go right once, then left to the end.', why: 'It is larger than all of the left part and smaller than the rest of the right part.' },
    { name: 'Copy, then delete below', lines: [10, 11], what: 'Write that value here, and delete its old node in the right part.', why: 'Without the second step the value would be there twice.' },
    { name: 'Give the top back', lines: [13, 13], what: 'Return the node itself.', why: 'This node stays, so the parent keeps the same link.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'The node has no left child. What do we give back?', wrong: ['if (!root.left) return null;', 'if (!root.left) return root;'], why: ['If there is a right child, it is lost with everything below it.', 'The parent stores the same node again, so nothing was deleted.'] },
      { line: 9, q: 'Which way do we go inside the right part?', wrong: ['while (next.right) next = next.right;'], why: ['This finds the largest value. The other values of the right part are then on the wrong side of it.'] },
      { line: 10, q: 'How does the next larger value get into this place?', wrong: ['root = next;'], why: ['This only moves the variable to the lower node. The left part of the deleted node is lost.'] },
      { line: 11, q: 'How do we remove the old copy?', wrong: ['deleteNode(root.right, next.val);', 'root.right = deleteNode(root.right, key);'], why: ['The result is not stored. If the old copy is the right child itself, the link to it never changes.', 'The key is not in the right part, so nothing is deleted there. The copied value stays in the tree twice.'] },
    ],
  },
  say: [
    'Each call returns the top of its part after the delete, and the parent stores it. So links change without a parent pointer.',
    'With one child or none, I return the other side.',
    'With two children, I copy the next larger value into the node. It is the leftmost node of the right part.',
    'That node has no left child, so deleting it from the right part is the easy case.',
    'I only walk down, so it is O(h) time, and O(h) space for the calls.',
  ],
});
})();
