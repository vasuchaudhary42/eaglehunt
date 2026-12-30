// Full lessons for js/problems/new-6.js: the middle of a list with two speeds, and the first bad version with few calls.
(() => {
// ---------- 876 ----------
// One list. ptrs: { slow, fast }; an index one past the end is null. on: { index: class }.
const list = (label, vals, ptrs = {}, on = {}) => CH(label, vals, vals.map((_, i) => (i + 1 < vals.length ? i + 1 : -1)), { cls: i => on[i] || '', ptrs: Object.keys(ptrs).map(n => ({ n, i: ptrs[n], c: n === 'slow' ? 'p1' : 'p2' })) });
// A table: rows of values, on: { 'row,column': class }.
const table = (label, rows, rh, ch, on = {}) => G(label, rows.map((r, i) => r.map((v, j) => ({ v, c: on[`${i},${j}`] || '' }))), { rh, ch });
const SEVEN = [20, 50, 90, 40, 70, 10, 60], FOUR = [30, 80, 60, 90];

DSA.lesson(876, {
  pic: d => [list('the list', d.head)],
  hand: {
    preset: 1,
    ask: 'This list has 4 nodes. We return its middle node. Which list starts at this node?',
    why: '80 and 60 share the middle, and the rule takes the second one. Node 60 still leads to 90.',
    wrong: [
      [[80, 60, 90], 'This starts at the first of the two middle nodes. The task asks for the second one.'],
      [[80, 60], 'These are both middle nodes. We return only one node, and the list after it comes along.'],
      [[60], 'The node is right, but nobody cut the list. Node 60 still points to node 90.'],
    ],
  },
  ideas: [
    {
      name: 'Nodes in an array', cx: ['O(n)', 'O(n)'],
      say: 'An array has a length and an index, and a list has neither. So put all nodes into an array and take the one at half of the length.',
      code: ['function middleNode(head) {', '  const nodes = [];', '  for (let cur = head; cur; cur = cur.next) nodes.push(cur);', '  return nodes[Math.floor(nodes.length / 2)];', '}'],
      extra: 'It is right, but it stores all n nodes and uses only one of them.',
      learn: 'The middle is at index n / 2, rounded down. Only the number n is missing.',
    },
    {
      name: 'Count, then walk', cx: ['O(n)', 'O(1)'],
      say: 'Walk to the end and count the nodes. Then start again at the head and take half as many steps.',
      code: ['function middleNode(head) {', '  let n = 0;', '  for (let cur = head; cur; cur = cur.next) n++;', '  let node = head;', '  for (let i = 0; i < Math.floor(n / 2); i++) node = node.next;', '  return node;', '}'],
      extra: 'It is right and fast, and a good first answer. But it needs two loops, and it can look for the middle only after it has seen the end.', but: 'walks twice',
      learn: 'The second walk takes one step for every two steps of the first. So both walks can run at the same time.',
    },
  ],
  best: { name: 'Slow and fast', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'Both walks start together on the head. fast is the walk to the end, and slow is the walk to the middle. In each round, slow takes one step and fast takes two. The code does not know that there are 7 nodes.', panels: [list('the start', SEVEN, { slow: 0, fast: 0 })] },
    { ask: { q: 'In a very long list, slow has reached index 10. Where is fast?', right: 'At index 20', wrong: ['At index 12, two nodes ahead', 'At index 11, one node ahead'] },
      note: 'Each round adds 1 to the index of slow and 2 to the index of fast. Both began at 0. So fast is always at twice the index of slow. The gap between them is not fixed: it grows by one in each round.', panels: [table('indexes after each round', [[0, 1, 2, 3], [0, 2, 4, 6]], ['slow', 'fast'], ['start', '1', '2', '3'], { '0,3': 'sel', '1,3': 'sel' })] },
    { ask: { q: 'After round 3, fast is on the last node, index 6. How many nodes stand before slow, and how many after it?', right: '3 before and 3 after', wrong: ['3 before and 4 after', '2 before and 4 after'] },
      note: 'slow is at index 3, so 3 nodes stand before it. From index 3 to index 6 there are 3 more. fast needed 6 steps and slow made half of them, so the two sides are equal. slow is on the middle, node 40.', panels: [list('an odd length: fast ends on the last node', SEVEN, { slow: 3, fast: 6 }, { 3: 'hit' })] },
    { ask: { q: 'Now a list with 4 nodes. After round 1, fast is at index 2. Can it take two more steps, and where does it stop?', right: 'Yes, it stops on null', wrong: ['No, it stays at index 2', 'Yes, it stops on the last node'], show: [list('4 nodes, after round 1', FOUR, { slow: 1, fast: 2 })] },
      note: 'The first step leads to node 90 at index 3, and the second one leads behind it, to null. If we count on, null is place 4. Half of 4 is 2. So slow is at index 2, on the second of the two middle nodes.', panels: [list('an even length: fast ends on null', FOUR, { slow: 2, fast: 4 }, { 2: 'hit' })] },
    { ask: { q: 'The list gets a fifth node, 50, at its end. Which node is the middle now?', right: 'Still 60', wrong: ['Now 80', 'Now 90'] },
      note: 'Now fast ends on the new node at index 4. That is the same place where null was before. So slow stops at index 2 again. With 4 or 5 nodes, half of the length rounded down is 2. One loop does both cases.', panels: [list('5 nodes: the same place, but now with a node', FOUR.concat([50]), { slow: 2, fast: 4 }, { 2: 'hit' })] },
    { ask: { q: 'A list has only one node. Why must the loop not start?', right: 'fast.next is null', wrong: ['fast is null', 'slow and fast are equal'], show: [list('one node', [50], { slow: 0, fast: 0 })] },
      note: 'So there are two signs of the end. With an odd length, fast.next is null. With an even length, fast itself is null. The loop needs both tests. It must test fast first, because null has no next to read.', panels: [table('where fast ends', [['last node', 'exists', 'null'], ['null', 'null', 'not read']], ['odd', 'even'], ['fast is on', 'fast', 'fast.next'], { '0,2': 'hit', '1,1': 'hit' })] },
  ],
  parts: [
    { name: 'Start', lines: [2, 2], what: 'Put both pointers on the head.', why: 'Index 0 is twice index 0. So the rule "fast is at twice the index of slow" is true from the beginning.' },
    { name: 'Are two steps left?', lines: [3, 3], what: 'Go on while fast is a node and has a next node.', why: 'The first test catches even lengths, the second one odd lengths. The order keeps us from reading null.next.' },
    { name: 'One round', lines: [4, 5], what: 'Move slow by one node and fast by two.', why: 'This adds 1 and 2 to the indexes, so fast stays at twice the index of slow.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the node where slow stands.', why: 'fast has done the whole way, so slow has done half of it.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where do the two pointers start?', wrong: ['let slow = head, fast = head.next;'], why: ['fast is one place ahead of twice the index of slow. With an even length it ends one round earlier, and slow stops on the first middle node.'] },
      { line: 3, q: 'When can fast take two more steps?', wrong: ['while (fast.next) {', 'while (fast) {'], why: ['With an even length, fast becomes null. The next test then reads null.next and crashes.', 'With an odd length, fast stands on the last node. fast.next is null there, so fast.next.next crashes.'] },
      { line: 5, q: 'How does fast move in a round?', wrong: ['fast = fast.next;', 'fast = slow.next;'], why: ['Now both pointers have the same speed. When fast is on the last node, slow is there too.', 'Now fast is only one node ahead of slow in every round. So slow walks almost to the end of the list.'] },
    ],
  },
  say: [
    'I do not know the length, so I use two pointers. Both start on the head. One moves one node per round, the other moves two.',
    'fast is always at twice the index of slow. So when fast reaches the end, slow is in the middle.',
    'With an odd length fast ends on the last node, and with an even length on null. So I test fast first and then fast.next.',
    'With two middle nodes this gives the second one, as the task asks.',
    'It is one loop, O(n) time, and O(1) space.',
  ],
});

// ---------- 278 ----------
// The replies for versions 1 to n, as far as they are known. known: versions with a known reply. cls: { version: class }. lo and hi stand in the last row.
const SEVEN_V = [1, 2, 3, 4, 5, 6, 7], from = (a, b, c) => Object.fromEntries(Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => [a + k, c]));
const replies = (label, n, bad, known, cls = {}, lo, hi) => {
  const vs = Array.from({ length: n }, (_, i) => i + 1), row = f => vs.map(v => ({ v: f(v), c: cls[v] || '' }));
  return G(label, [row(v => v), row(v => (known.includes(v) ? (v >= bad ? 'bad' : 'ok') : '?'))].concat(lo ? [vs.map(v => ({ v: v === lo && v === hi ? 'lo hi' : v === lo ? 'lo' : v === hi ? 'hi' : '', c: 'none' }))] : []), { rh: ['version', 'reply'].concat(lo ? [''] : []) });
};
// The versions that the finished code tests.
const tested = d => { const out = []; let lo = 1, hi = d.n; while (lo < hi) { const mid = lo + Math.floor((hi - lo) / 2); out.push(mid); if (mid >= d.bad) hi = mid; else lo = mid + 1; } return out; };

DSA.lesson(278, {
  pic: d => [replies('the known replies (ok = good)', d.n, d.bad, tested(d))],
  hand: {
    ask: 'There are 7 versions, and three of them were tested. What must our function return?',
    why: 'Version 4 is good and version 5 is bad. Nothing stands between them, so the fault came in with 5.',
    wrong: [
      [4, 'This is the last good version. We need the first bad one, directly after it.'],
      [6, 'Version 6 is bad, but 5 is bad too, and it comes earlier.'],
      [3, 'This is how many versions are bad: 5, 6 and 7. The task asks for the number of the first one.'],
    ],
  },
  ideas: [
    {
      name: 'Test 1, 2, 3, …', cx: ['O(n)', 'O(1)'],
      say: 'Test version 1, then 2, then 3. The first one that is bad is the answer.',
      code: ['function firstBadVersion(n, isBadVersion) {', '  let version = 1;', '  while (!isBadVersion(version)) version++;', '  return version;', '}'],
      slow: { steps: n => n, why: 'If only the newest version is bad, we make n calls. With two billion versions and one slow test for each, this never gets done.' },
      learn: 'One good version tells us about all versions before it. So we can jump and do not have to test each one.',
    },
    {
      name: 'Halve, stop when bad', cx: ['O(log n)', 'O(1)'],
      say: 'Use the binary search that everybody knows. Test the middle. If it is bad, we have found it. If it is good, search on the right.',
      code: ['function firstBadVersion(n, isBadVersion) {', '  let lo = 1, hi = n;', '  while (lo <= hi) {', '    const mid = lo + Math.floor((hi - lo) / 2);', '    if (isBadVersion(mid)) return mid;', '    lo = mid + 1;', '  }', '  return -1;', '}'],
      fails: { d: { n: 7, bad: 5 }, why: 'Version 4 is good, so the search goes on with 5 to 7. The middle is 6, and it is bad, so the code returns 6. But more than one version can be bad. Nobody looked at 5, and that is the first bad one.' },
      learn: 'A bad version is not the end of the search. It is only the best candidate so far.',
    },
  ],
  best: { name: 'Halve to the border', cx: ['O(log n)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'versions', n: [10, 1000, 2147483647] },
  see: () => [
    { note: 'These are all replies, if we could see them: first only good ones, then only bad ones. They change once. We look for the place of this change. The code sees no reply before it pays for a call.', panels: [replies('all replies (ok = good)', 7, 5, SEVEN_V, { ...from(1, 4, 'out'), 5: 'hit', ...from(6, 7, 'r2') })] },
    { ask: { q: 'Nothing is tested yet, but one version is surely bad before the first call. Which one?', right: 'Version 7', wrong: ['Version 1', 'Version 4, the middle'], show: [replies('no call yet', 7, 5, [])] },
      note: 'The task promises a bad version, and all versions after it are bad as well. So the newest one is bad in any case. We put lo on 1 and hi on 7. The first bad version is always one of lo to hi.', panels: [replies('the start: no call was made', 7, 5, [7], { 7: 'r2' }, 1, 7)] },
    { ask: { q: 'We test the middle, version 4, and it is good. Where does lo go?', right: 'To 5', wrong: ['To 4', 'It stays on 1, and hi goes to 4'] },
      note: 'A good version cannot be the answer, and neither can the versions before it. So lo goes past it. From now on we can say: every version before lo is good.', panels: [replies('call 1: version 4 is good', 7, 5, [4, 7], { ...from(1, 4, 'out'), 7: 'r2' }, 5, 7)] },
    { ask: { q: 'The next middle is 6, and it is bad. Which versions can still be the first bad one?', right: '5 and 6', wrong: ['Only 6', 'Only 5'] },
      note: 'If 5 turns out to be good, then 6 is the first bad one. So 6 must stay in the range: hi = 6, not 5. Version 7 is out, because a bad one comes before it. We can still say: version hi is bad.', panels: [replies('call 2: version 6 is bad', 7, 5, [4, 6, 7], { ...from(1, 4, 'out'), ...from(6, 7, 'r2') }, 5, 6)] },
    { ask: { q: 'The middle of 5 and 6, rounded down, is 5. We test it now. How many more calls come after this one?', right: 'None, whatever the reply is', wrong: ['One for 6, if 5 is good', 'One for 4, if 5 is bad'] },
      note: 'Version 5 is bad, so hi = 5. lo and hi have met. Every version before 5 is good, and 5 is bad. With the other reply, lo would go to 6, and hi already stands there. We know that hi is bad, so 6 needs no second test.', panels: [replies('call 3: version 5 is bad', 7, 5, [4, 5, 6, 7], { ...from(1, 4, 'out'), 5: 'hit', ...from(6, 7, 'r2') }, 5, 5)] },
    { ask: { q: '1,000 versions need at most 10 calls. How many do 2,000 versions need?', right: 'At most 11', wrong: ['At most 20', 'At most 1,010'] },
      note: 'One call on 2,000 versions leaves 1,000, and from there we know the number. So twice as many versions cost one more call. That is what O(log n) means here.', panels: [table('calls in the worst case', [['10', '4'], ['1,000', '10'], ['2,000', '11'], ['1,000,000', '20'], ['2,147,483,647', '31']], null, ['versions', 'calls'], { '1,1': 'sel', '2,1': 'sel' })] },
  ],
  parts: [
    { name: 'Range', lines: [2, 2], what: 'The answer can be any version from 1 to n.', why: 'These are version numbers and not indexes. hi may stand on n, because n is bad by the promise.' },
    { name: 'Take the middle', lines: [3, 4], what: 'While two or more versions are left, take the middle one, rounded down.', why: 'Rounded down, mid is below hi, so every round makes the range smaller. In Java or C++, this form also avoids a sum that is too large.' },
    { name: 'Bad', lines: [5, 5], what: 'Make the one call of this round. If mid is bad, hi moves onto it.', why: 'All later versions are out. mid stays, because it is the earliest bad version that we know.' },
    { name: 'Good', lines: [6, 6], what: 'If mid is good, lo moves one past it.', why: 'mid and all versions before it are good, so none of them is the answer.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the version where lo and hi have met.', why: 'It is bad because hi stands on it. All versions before it are good because lo stands on it.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which versions can be the answer at the start?', wrong: ['let lo = 1, hi = n - 1;'], why: ['Version n is missing. If it is the only bad one, the code returns n − 1, and that is a good version.'] },
      { line: 3, q: 'How long do we search?', wrong: ['while (lo <= hi) {'], why: ['When lo and hi have met, mid is this same bad version. hi = mid changes nothing, so the loop never ends.'] },
      { line: 5, q: 'What happens when the middle is bad?', wrong: ['if (isBadVersion(mid)) hi = mid - 1;', 'if (isBadVersion(mid)) return mid;'], why: ['If mid is the first bad version, it is thrown away. If smaller versions are left in the range, the code then returns a good one.', 'This is some bad version. An earlier one can be bad too, and nobody has looked.'] },
      { line: 6, q: 'And when the middle is good?', wrong: ['else lo = mid;'], why: ['With two versions left, mid is lo. If it is good, lo = mid changes nothing, and the loop never ends.'] },
    ],
  },
  say: [
    'The versions are good up to some point and bad after it. So I look for a border, and binary search finds it.',
    'If the middle is bad, it may be the first bad one, so I keep it: hi = mid. If it is good, I go past it: lo = mid + 1.',
    'All versions before lo are good, and hi is always bad. When they meet, that is the first bad version.',
    'Each call halves the range. So it takes O(log n) calls, at most 31 for two billion versions, and O(1) space.',
  ],
});
})();
