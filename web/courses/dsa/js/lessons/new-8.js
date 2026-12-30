// Full lessons for js/problems/new-8.js: the median of a moving window, and the links that hold a network together.
(() => {
// ---------- 480 ----------
const ROW = [8, 3, 2, 7, 4, 9, 5];
// One half as a row of its values, sorted. The heading is the index. Grey = left the window, coloured = on top.
const half = (label, idx, start, top, cls = {}) => (idx.length ? G(label, [idx.map((i, p) => ({ v: ROW[i], c: cls[i] || (i < start ? 'out' : p === top ? 'on' : '') }))], { rh: ['value'], ch: idx.map(i => `at ${i}`) }) : L(label, []));
const both = (lo, hi, start, cls) => [half('lo: small half, top on the right', lo, start, lo.length - 1, cls), half('hi: large half, top on the left', hi, start, 0, cls)];
const win = (label, from, to, cls = {}) => A(label, ROW, { cls: i => cls[i] || (i >= from && i <= to ? 'sel' : i < from ? 'out' : '') });

DSA.lesson(480, {
  hand: {
    ask: 'A window of 3 values moves over this row. What is the median of each window?',
    why: 'There are five windows. Sorted they are 2 3 8, then 2 3 7, then 2 4 7, then 4 7 9, then 4 5 9. The middle values are 3, 3, 4, 7 and 5.',
    wrong: [
      [[3, 2, 7, 4, 9], 'This takes the value that stands in the middle place of each window. The median is the middle after sorting.'],
      [[3, 5, 4, 5.5, 5], 'These are the medians of all values so far. But the window also loses a value at each move: the 8 is gone in the second window.'],
      [[3, 7], 'This cuts the row into separate groups. The window moves by one place, so there are five windows.'],
    ],
  },
  ideas: [
    {
      name: 'Sort every window', cx: ['O(n × k log k)', 'O(k)'],
      say: 'Copy the k values of a window, sort the copy and read the middle. Do this for each window.',
      code: ['function medianSlidingWindow(nums, k) {', '  const out = [];', '  for (let start = 0; start + k <= nums.length; start++) {', '    const win = nums.slice(start, start + k).sort((a, b) => a - b);', '    const m = k >> 1;', '    out.push(k % 2 ? win[m] : (win[m - 1] + win[m]) / 2);', '  }', '  return out;', '}'],
      slow: { steps: n => (n / 2) * (n / 2) * Math.log2(n), why: 'The table uses a window half as long as the row. Two neighbour windows differ in two values only, but we sort all of them again.' },
      learn: 'Keep the order from one window to the next. Only one value comes in, and only one goes out.',
    },
    {
      name: 'Keep the window sorted', cx: ['O(n × k)', 'O(k)'],
      say: 'Hold the window as a sorted array. Find the place of a value with binary search. Insert the new value there, and cut the old one out.',
      code: ['function medianSlidingWindow(nums, k) {', '  const win = [], out = [], m = k >> 1;', '  const place = x => {', '    let lo = 0, hi = win.length;', '    while (lo < hi) {', '      const mid = (lo + hi) >> 1;', '      if (win[mid] < x) lo = mid + 1; else hi = mid;', '    }', '    return lo;', '  };', '  for (let i = 0; i < nums.length; i++) {', '    if (i >= k) win.splice(place(nums[i - k]), 1);', '    win.splice(place(nums[i]), 0, nums[i]);', '    if (i >= k - 1) out.push(k % 2 ? win[m] : (win[m - 1] + win[m]) / 2);', '  }', '  return out;', '}'],
      slow: { steps: n => n * n / 4, why: 'The search is fast, but each insert and each cut shifts up to k values. JavaScript shifts quickly, so this can still pass. The number of steps grows with n × k.' },
      learn: 'We never read the whole order, only the middle. Two heaps give the middle of a growing stream (295).',
    },
    {
      name: 'Two heaps, clean tops', cx: ['O(n log n)', 'O(n)'],
      say: 'Take the two heaps of 295 and store indexes. A heap cannot remove a value from its middle. So throw an old value away only when it is on top.',
      uses: ['Heap'],
      code: ['function medianSlidingWindow(nums, k) {', '  const lo = new Heap((i, j) => nums[j] - nums[i]);', '  const hi = new Heap((i, j) => nums[i] - nums[j]);', '  const out = [];', '  const clean = (heap, start) => { while (heap.size && heap.peek() < start) heap.pop(); };', '  for (let i = 0; i < nums.length; i++) {', '    lo.push(i);', '    hi.push(lo.pop());', '    if (hi.size > lo.size) lo.push(hi.pop());', '    clean(lo, i - k + 1); clean(hi, i - k + 1);', '    if (i < k - 1) continue;', '    out.push(k % 2 ? nums[lo.peek()] : (nums[lo.peek()] + nums[hi.peek()]) / 2);', '  }', '  return out;', '}'],
      fails: { d: { nums: ROW, k: 3 }, why: 'The window 7, 4, 9 gives 4, not 7. Both heaps have the size 3, so they look balanced. But lo holds the old 2 and 3, and hi holds the old 8. In the window, lo has one value and hi has two.' },
      learn: 'Waiting to remove a value is fine. Counting it while it waits is the mistake.',
    },
  ],
  best: { name: 'Count only the window', cx: ['O(n log n)', 'O(n)'], steps: n => 4 * n * Math.log2(n) },
  sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => [
    { note: 'This is the first window, 8, 3, 2. lo holds its small half and shows the largest value of it. hi holds the large half and shows the smallest. With three values, lo has one more, so its top is the median: 3. The heading of each value is its index.', panels: [win('the first window', 0, 2), ...both([2, 1], [0], 0)] },
    { ask: { q: 'The 7 comes in and is above 3, so it goes into hi. The 8 leaves the window, but it is not on top of hi. What harm can it do there?', right: 'It makes hi look too large', wrong: ['It will be read as the median', 'It keeps the 7 away from the top'] },
      note: 'We read only the tops, so a hidden 8 is never read. But hi has two entries now, and only the 7 is in the window. So we do not ask a heap for its size. We keep our own number: extra = window values in lo minus window values in hi. Here it is 2 − 1 = 1.', panels: [win('the 8 is out, the 7 is in', 1, 3, { 3: 'on' }), ...both([2, 1], [3, 0], 1)] },
    { ask: { q: 'Next, 4 comes in and goes into hi. The 3 leaves, and it is on top of lo. What do we do with it?', right: 'Throw it away at once', wrong: ['Leave it until the balance is right', 'Move it to hi, so lo gets smaller'] },
      note: 'An old value on top would be read, so it must go. Now lo has the 2, and hi has the 4 and the 7. extra is 1 − 2 = −1. The large half has too many, and the median is not at the top of lo.', panels: [win('the 3 is out, the 4 is in', 2, 4, { 4: 'on' }), ...both([2], [4, 3, 0], 2)] },
    { note: 'Move the top of hi, the 4, to lo. One side loses a value and the other gets one, so extra changes by 2, from −1 to 1. The halves stay in order, because the 4 was the smallest of hi. The median is 4.', panels: [win('window 2, 7, 4', 2, 4), ...both([2, 4], [3, 0], 2, { 4: 'hit' })] },
    { ask: { q: 'Now 9 comes in and the 2 leaves. This is the window where the last idea failed. How many window values are in each heap?', right: 'One in lo, two in hi', wrong: ['Two in lo, two in hi', 'Two in lo, three in hi'], show: [win('the window is 7, 4, 9', 3, 5, { 5: 'on' }), G('lo', [[2, 4].map(v => ({ v, c: '' }))], { rh: ['value'], ch: ['at 2', 'at 4'] }), G('hi', [[7, 8, 9].map(v => ({ v, c: '' }))], { rh: ['value'], ch: ['at 3', 'at 0', 'at 5'] })] },
      note: 'The window begins at index 3, so the entries from index 2 and index 0 are old. They are grey here. extra is 1 − 2 = −1, and we see that a value must go from hi to lo. The sizes 2 and 3 count the old values too.', panels: [win('the 2 is out, the 9 is in', 3, 5, { 5: 'on' }), ...both([2, 4], [3, 0, 5], 3)] },
    { ask: { q: 'The 7 moves from hi to lo. Which value comes to the top of hi, and what follows?', right: 'The old 8, so we throw it away', wrong: ['The 9, so nothing more is needed', 'The old 8, so we move it to lo too'] },
      note: 'The 8 left the window two moves ago. It becomes the top only now, and now it goes. So we clean a heap after each move out of it, not only when the window moves. The median is the top of lo: 7.', panels: [win('window 7, 4, 9', 3, 5), ...both([2, 4, 3], [5], 3, { 3: 'hit' })] },
  ],
  parts: [
    { name: 'Two heaps of indexes', lines: [2, 5], what: 'Make both heaps, the note inLo for each index, and extra, the difference of the two counts.', why: 'The order comes from the values. The index tells later if an entry is old and in which half it is.' },
    { name: 'Clean a top', lines: [6, 6], what: 'While the top index is left of the window, throw it away.', why: 'A while, not an if: under one old value there can be another one.' },
    { name: 'Move a top across', lines: [7, 13], what: 'Take the top of one heap to the other. Note its new half, and change extra by 2. Then clean the heap it left.', why: 'The value under it can be an old one, and it would be read next.' },
    { name: 'The new value', lines: [14, 17], what: 'Compare it with the top of lo to find its half. Count it there.', why: 'The top of lo is never an old value here. So it marks the true border of the halves.' },
    { name: 'The old value', lines: [18, 22], what: 'Take it out of the count of its half. Then clean both tops.', why: 'Its entry can be deep inside a heap. The count must be right now, the entry can wait.' },
    { name: 'Repair the balance', lines: [23, 24], what: 'If extra is not 0 or 1, move one top across.', why: 'After one value in and one out, extra is between −2 and 3. One move changes it by 2, so it is enough.' },
    { name: 'Read the median', lines: [25, 28], what: 'For a full window, take the top of lo, or the average of both tops.', why: 'extra is 1 for an odd k and 0 for an even k.' },
  ],
  build: {
    gaps: [
      { line: 12, q: 'A top has moved away. Which heap can now have an old value on top?', wrong: ['clean(to);'], why: ['The other heap got a value from the window, so its top is fine. The heap that lost its top is not checked.'] },
      { line: 15, q: 'How do we choose the half for a new value?', wrong: ['inLo[i] = extra <= 0;', 'inLo[i] = lo.size === 0 || nums[i] <= nums[i - 1];'], why: ['This looks only at the counts. A small value can then land in the large half.', 'The value before it is no border. It can be the largest or the smallest value of the window.'] },
      { line: 19, q: 'A value leaves the window. How does extra change?', wrong: ['extra--;', 'if (lo.peek() === i - k) extra--;'], why: ['When the value was in hi, hi loses one, so extra must go up.', 'This counts only a value on top of lo. A value deeper inside, or in hi, leaves the window too.'] },
      { line: 23, q: 'When does lo have too many values?', wrong: ['if (lo.size > hi.size + 1) move(lo, hi);', 'if (extra > 0) move(lo, hi);'], why: ['The sizes also count old values that wait inside the heaps.', 'lo may have one more: it holds the median when k is odd. This moves the median away.'] },
    ],
  },
  say: [
    'The median is the border between the small half and the large half. Two heaps show me this border at their tops.',
    'A heap cannot remove a value from its middle. So an old value may stay inside until it comes to the top.',
    'But I stop counting it at once. I balance with the number of window values in each half, not with the heap sizes.',
    'I store indexes, so I can see which entries are old. After each move I clean the top again.',
    'Each step makes at most two pushes, and every push has at most one pop. That is O(n log n) time and O(n) space.',
  ],
});

// ---------- 1192 ----------
const PLACE = [[0.02, 0.08], [0.5, 0.5], [0.02, 0.9], [0.72, 0.95], [0.26, 0.5], [1, 0.6], [0.72, 0.05]];
const CON = [[0, 4], [4, 2], [2, 0], [4, 1], [1, 6], [6, 3], [3, 1], [3, 5]];
const NUM = [0, 3, 2, 5, 1, 6, 4], LOW = [0, 3, 0, 3, 0, 6, 3], EXTRA = ['2-0', '3-1'];
// cls: { class: [nodes] }; lab: node -> text; line: 'a-b' -> class; dir: draw the DFS steps as arrows
const net = (label, cls = {}, lab = () => '', line = {}, dir = true, also = []) => GR(label, PLACE.map(([x, y], i) => ({ id: i, v: i, x, y, c: Object.keys(cls).find(k => cls[k].includes(i)) || '', lab: lab(i) })), CON.concat(also).map(([a, b]) => { const key = `${a}-${b}`, step = dir && !EXTRA.includes(key) && !also.some(e => e[0] === a && e[1] === b); return { a, b, dir: step, c: line[key] || (step ? 'sel' : dir ? 'r2' : '') }; }));
const nums = i => String(NUM[i]), pair = i => `${NUM[i]} | ${LOW[i]}`;
const table = (label, known, cls = {}) => G(label, [NUM.map((v, i) => ({ v, c: cls['n' + i] || '' })), LOW.map((v, i) => ({ v: known.includes(i) ? v : '·', c: cls['l' + i] || '' }))], { rh: ['num', 'low'], ch: PLACE.map((_, i) => `node ${i}`) });
const NEAR = ['  const near = Array.from({ length: n }, () => []);', '  for (const [a, b] of connections) { near[a].push(b); near[b].push(a); }'];

DSA.lesson(1192, {
  pic: d => [d.n === 7 ? net('the network', {}, () => '', {}, false) : L('connections', d.connections.map(e => e.join(' – ')))],
  hand: {
    ask: 'Which cables must not fail? Find every cable whose loss cuts this network into two parts.',
    why: 'Take away 4–1, and the three computers on the left lose the others. Take away 3–5, and computer 5 is alone. Every other cable lies on a circle, so there is a way around it.',
    wrong: [
      [[[3, 5]], 'This finds only the cable to a computer with one link. The cable 4–1 joins two circles. Both of its ends have more links, and it is still the only way across.'],
      [[[4, 1]], 'The part that is cut off may be a single computer. Without 3–5, computer 5 cannot reach anybody.'],
      [[[4, 1], [3, 5], [1, 6]], 'Without 1–6 there is still the way 1–3–6. So this cable may fail.'],
    ],
  },
  ideas: [
    {
      name: 'Take out each cable', cx: ['O(c × (n + c))', 'O(n + c)'],
      say: 'Leave out one cable. Walk from computer 0 and count how many computers you reach. If some are missing, the cable is critical. Repeat this for all c cables.',
      code: ['function criticalConnections(n, connections) {', ...NEAR, '  return connections.filter(([a, b]) => {', '    const seen = new Set([0]), todo = [0];', '    while (todo.length) {', '      const u = todo.pop();', '      for (const v of near[u]) {', '        if ((u === a && v === b) || (u === b && v === a)) continue;', '        if (!seen.has(v)) { seen.add(v); todo.push(v); }', '      }', '    }', '    return seen.size < n;', '  });', '}'],
      slow: { steps: n => 2 * n * n, why: 'Every cable needs a walk through the whole network. With 100,000 cables that is far too much. All these walks look at nearly the same network.' },
      learn: 'One walk must be enough. While we walk, each part should tell us if it has another way back.',
    },
    {
      name: 'Ask the next computer', cx: ['O(n + c)', 'O(n + c)'],
      say: 'Walk with DFS. When we step from u to a new computer v, look at the links of v. If v has no other link to a visited computer, call u–v critical.',
      code: ['function criticalConnections(n, connections) {', ...NEAR, '  const seen = new Array(n).fill(false), out = [];', '  const visit = (u, parent) => {', '    seen[u] = true;', '    let back = false;                  // has u itself another link back?', '    for (const v of near[u]) {', '      if (v === parent) continue;', '      if (seen[v]) back = true;', '      else if (!visit(v, u)) out.push([u, v]);', '    }', '    return back;', '  };', '  visit(0, -1);', '  return out;', '}'],
      fails: { d: { n: 3, connections: [[0, 1], [1, 2], [2, 0]] }, why: 'In this circle the walk goes 0, 1, 2. Computer 1 has no direct link back, so 0–1 is reported. But computer 2, one step further, is joined to 0. The way back began deeper.' },
      learn: 'The way back can begin anywhere behind the cable. So a child must report for its whole part.',
    },
    {
      name: 'Pass a yes or no up', cx: ['O(n + c)', 'O(n + c)'],
      say: 'Now a child also says yes when any computer behind it has a link back. Only a part without any link back makes a critical cable.',
      code: ['function criticalConnections(n, connections) {', ...NEAR, '  const seen = new Array(n).fill(false), out = [];', '  const visit = (u, parent) => {', '    seen[u] = true;', '    let back = false;', '    for (const v of near[u]) {', '      if (v === parent) continue;', '      if (seen[v]) { back = true; continue; }', '      const below = visit(v, u);', '      if (!below) out.push([u, v]);', '      back = back || below;            // the whole part of v counts', '    }', '    return back;', '  };', '  visit(0, -1);', '  return out;', '}'],
      fails: { d: { n: 7, connections: CON }, why: 'The cable 4–1 is missing in the answer. Computer 3 has a link back, so its part says yes. But this link ends at 1. It never gets back to 4, so it does not help the cable 4–1.' },
      learn: 'Yes or no is not enough. We must know how far back the link goes. A number can say that.',
    },
  ],
  best: { name: 'Pass up how far back', cx: ['O(n + c)', 'O(n + c)'], steps: n => 4 * n },
  sizes: { of: 'computers', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'The arrows are the steps of one DFS that starts at 0. It did not need the links 2–0 and 3–1. Can one of these two be critical?', right: 'Neither, the arrows join all nodes', wrong: ['Only 2–0, because it leads to the start', 'Both, because no arrow uses them'], show: [net('arrows = steps of the DFS')] },
      note: 'The arrows alone reach every node. So without 2–0 or 3–1 the network still holds together. Only an arrow can be critical, and we test each one. The number under a node, num, says in which order the DFS met it. A smaller number means an older node.', panels: [net('num = order of the visit', {}, nums)] },
    { ask: { q: 'Cut the arrow from 1 to 6. The nodes 6, 3 and 5 are behind it. What can still save them?', right: 'Any link from 6, 3 or 5 to the rest', wrong: ['Only a second link of node 6 itself', 'Nothing, because the arrow is gone'] },
      note: 'Node 3 has the extra link to 1. So the part behind the cut is still joined to the rest: 6 goes over 3 to 1. The link does not begin at 6. That is why a node must answer for everything behind it.', panels: [net('the arrow 1–6 is cut', { on: [6, 3, 5] }, nums, { '1-6': 'bad', '3-1': 'hit' })] },
    { ask: { q: 'Say there was one more link, 2–5. The DFS stands at 2 and has not met 5 yet. What would it do?', right: 'Step to 5 at once', wrong: ['Skip 5 and meet it later, from 3', 'Note 2–5 as an extra link'] },
      note: 'So 2–5 would be an arrow. No link is ever left over between two separate branches: the first branch would have stepped along it. So an extra link always leads back to a node on the way from the start. That is why a smaller number means further back.', panels: [net('green: extra links lead back along the arrows', {}, nums, { '2-0': 'hit', '3-1': 'hit' })] },
    { ask: { q: 'We need one value for a node: the oldest number that its part can reach. We call it low. The DFS is at 3 and sees the extra link to 1. What is low of 3?', right: '3, the number of node 1', wrong: ['1, the name of the node', '5, its own number'] },
      note: 'Node 3 has number 5. By its extra link it reaches node 1, which has number 3. So low falls from 5 to 3. Node 5 is a dead end: its low stays 6, its own number. Under the nodes we now write num | low.', panels: [net('num | low', { on: [3], sel: [1] }, i => (i === 3 || i === 5 ? pair(i) : nums(i)), { '3-1': 'on' }), table('the two numbers', [3, 5], { l3: 'on', n1: 'sel' })] },
    { ask: { q: 'We step back from 3 to 6, and from 6 to 1. Node 6 has number 4 and no extra link of its own. What is low of 6?', right: '3', wrong: ['4', '5'] },
      note: 'What node 3 reaches, node 6 reaches too: it goes down the arrow first. So 6 takes over the 3. Now test the arrow 1–6. low of 6 is 3, and num of 1 is 3. The part gets back to node 1 itself, so 1–6 is safe.', panels: [net('6 takes over low from 3', { on: [6], sel: [1] }, i => ([3, 5, 6].includes(i) ? pair(i) : nums(i)), { '1-6': 'on', '6-3': 'on' }), table('test 1–6: 3 is not above 3', [3, 5, 6], { l6: 'on', n1: 'sel' })] },
    { ask: { q: 'Back at 4. low of 1 is 3, and num of 4 is 1. What does this say about the link 4–1?', right: 'Critical: no way leads back to 4', wrong: ['Safe: the part of 1 has a link back', 'Critical: node 1 has no extra link'] },
      note: 'The oldest number behind this link is 3, and node 4 has number 1. So nothing from there comes back to 4 or to an older node. The link is the only way. The yes or no of the last idea could not see this.', panels: [net('4–1 is critical', { on: [1, 6, 3, 5], sel: [4] }, i => (i === 0 || i === 4 || i === 2 ? nums(i) : pair(i)), { '4-1': 'hit' }), table('test 4–1: 3 is above 1', [1, 3, 5, 6], { l1: 'on', n4: 'sel' })] },
    { note: 'On the left, the link 2–0 gave low 0 to 2 and 4. For each arrow, compare low at its tip with num at its start. Low is larger only twice: 4–1 with 3 above 1, and 3–5 with 6 above 5. These two links are critical. Such a link is called a bridge.', panels: [net('num | low, green = critical', {}, pair, { '4-1': 'hit', '3-5': 'hit' }), table('the final numbers', [0, 1, 2, 3, 4, 5, 6])] },
  ],
  parts: [
    { name: 'Neighbours', lines: [2, 3], what: 'Write every connection into the lists of both of its ends.', why: 'Data goes both ways, and the DFS asks each node for all its links.' },
    { name: 'Two numbers per node', lines: [4, 7], what: 'num is the order of the visit, and low is the oldest number the part can reach. next is the next free number.', why: '−1 in num also says "not visited yet", so no extra list is needed.' },
    { name: 'Enter a node', lines: [8, 9], what: 'Give it the next number, and set low to the same number.', why: 'Before it has seen a link back, the oldest node it reaches is itself.' },
    { name: 'Skip the way in', lines: [10, 11], what: 'Look at each neighbour, but not at the parent.', why: 'We ask what is left when this very link fails. It cannot count as its own second way.' },
    { name: 'A new neighbour', lines: [12, 15], what: 'Visit it first. Take over its low if it is smaller. Then test the link to it.', why: 'low of the child is final only after the visit, when its whole part is done.' },
    { name: 'An extra link', lines: [16, 18], what: 'The neighbour has a number already. Keep the smaller of low and this number.', why: 'If the neighbour is older, this is a way back. If it is younger, its number is larger and changes nothing.' },
    { name: 'Start and answer', lines: [21, 22], what: 'Start at node 0, which has no parent, and return the bridges.', why: 'All nodes are joined, so one start reaches everybody.' },
  ],
  build: {
    gaps: [
      { line: 11, q: 'Which neighbour may we leave out?', wrong: ['if (num[v] !== -1) continue;', 'if (num[v] > num[u]) continue;'], why: ['This also skips the extra links, and they are the ways back. Now every DFS step looks critical.', 'This skips younger nodes, which do no harm. The parent is older, so it is counted as a way back, and no bridge is found.'] },
      { line: 14, q: 'The child v is done. What does u learn from it?', wrong: ['low[u] = low[v];', 'low[u] = Math.min(low[u], num[v]);'], why: ['A smaller low that u had before is lost. A child that is a dead end would write its large number over it.', 'num of v is always above num of u, so nothing is passed on. A way back that begins deeper stays unknown.'] },
      { line: 15, q: 'When is the link from u to v a bridge?', wrong: ['if (low[v] >= num[u]) bridges.push([u, v]);', 'if (low[v] > low[u]) bridges.push([u, v]);'], why: ['With equal numbers the part gets back to u itself. The first link of every circle would be reported.', 'low of u can come from another circle. The part of v only has to get back to u, not as far as u gets.'] },
    ],
  },
  say: [
    'A link is critical when it lies on no circle. So I ask for each link if the part behind it has another way back.',
    'I walk once with DFS and number the nodes in the order I meet them. Small numbers are old nodes.',
    'Each node also gets low, the smallest number its whole part can reach by an extra link. A child passes its low up.',
    'If low of the child is greater than the number of the node, the part cannot get back. This link is a bridge.',
    'I never count the link I came by. Each link is seen twice, so the time is O(n + c).',
  ],
});
})();
