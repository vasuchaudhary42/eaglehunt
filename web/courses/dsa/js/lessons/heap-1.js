// Full lessons for js/problems/heap-1.js. See section 3d of the dsa-course skill.
(() => {
// A heap as a tree. arr is the heap's own array, so arr[0] is the top. cls and lab belong to places in arr.
const heap = (label, arr, cls = {}, lab = []) => TR(label, buildTree(arr), i => cls[i] || '', i => lab[i] || '');

// ---------- 215 ----------
// One round of the partition: lo..hi is the open range, the pivot stands at hi.
const row = (label, a, cls = {}, ptrs = []) => A(label, a, { cls: i => cls[i] || '', ptrs });
const wi = (w, i) => [{ n: 'w', i: w, c: 'p1' }, { n: 'i', i, c: 'p2' }];

DSA.lesson(215, {
  call: (f, d) => f(d.a, d.k),
  hand: {
    preset: 1,
    ask: 'Here k is 4. Which value is the 4th largest?',
    why: 'From large to small the values begin with 9, 9, 7, 7. Place 4 holds the second 7.',
    wrong: [
      [4, 'This counts equal values only once: 9, 7, 5, 4. But they count one by one, so 9, 9, 7, 7 already fill four places.'],
      [2, 'This is the 4th value of the input as it stands. The places count from large to small, not in the given order.'],
    ],
  },
  ideas: [
    {
      name: 'Sort everything', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort the values from large to small. Place k is index k − 1.',
      code: ['function findKthLargest(a, k) {', '  const sorted = [...a].sort((x, y) => y - x);', '  return sorted[k - 1];', '}'],
      slow: { steps: n => n * Math.log2(n), why: 'The sort finds the right place of all n values. Then we read one place and throw the rest of that work away.' },
      learn: 'We do not need the order of all values. It is enough to know which k values are the largest.',
    },
    {
      name: 'A heap of k values', cx: ['O(n log k)', 'O(k)'],
      say: 'A heap stores values and shows only one of them: the top. In a min-heap the top is the smallest. Push each value. When the heap has more than k values, pop the top.',
      uses: ['Heap'],
      code: ['function findKthLargest(a, k) {', '  const heap = new Heap((x, y) => x - y);   // smallest on top', '  for (const x of a) {', '    heap.push(x);', '    if (heap.size > k) heap.pop();', '  }', '  return heap.peek();', '}'],
      extra: 'It is right, and many interviewers expect exactly this code, so learn to write it. But a large k makes the heap large, and then each value also costs up to log k steps. The last idea needs no heap and is faster on average.',
      learn: 'Only one value has to reach its sorted place. The values on each side of it may stay in any order.',
    },
  ],
  best: { name: 'Quickselect', cx: ['O(n) on average', 'O(1)'], steps: n => 3 * n },
  sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { note: 'First the heap, because it is the answer many interviewers expect. Its only rule: no value is larger than the values below it. So the smallest is on top. Nothing else is promised: 8 stands left of 5 here. A push or a pop repairs one path from top to bottom, about log n steps.', panels: [heap('a min-heap', [3, 8, 5, 14, 20, 11], { 0: 'hit' })] },
    { ask: { q: 'Now we want to keep only the k largest values. New values come in, so one must leave again and again. Which kept value must we find fast?', right: 'The smallest one', wrong: ['The largest one', 'The one that came first'] },
      note: 'Take k = 2. The heap held 3 and 8, and now 14 came in. Two values are larger than the 3, so it can never be one of the 2 largest. The smallest must go, so it has to be on top. The rule is: push first, and pop only when more than k values are inside.', panels: [heap('three values, one too many', [3, 8, 14], { 0: 'bad' })] },
    { ask: { q: 'All six values went through the heap. It still holds the 2 largest, 14 and 20. Where is the 2nd largest?', right: 'On top', wrong: ['Below the top', 'It was the last value to be popped'], show: [row('a, with k = 2', [8, 3, 14, 5, 20, 11], { 2: 'sel', 4: 'sel' })] },
      note: 'The smallest of the 2 largest values is the 2nd largest. So the top is the answer. The topic Heaps comes back to this picture. Now we look for a way that needs no heap at all.', panels: [heap('the 2 largest values', [14, 20], { 0: 'hit' })] },
    { ask: { q: 'Think of the six values sorted from small to large. At which index does the 2nd largest stand?', right: 'Index 4', wrong: ['Index 5', 'Index 1'], show: [row('the same six values in another order', [14, 5, 20, 3, 8, 11])] },
      note: 'The largest stands at the last index, 5. The 2nd largest stands one before it. In general this is index n − k, and the code calls it target. We need the right value at this one index.', panels: [row('sorted, small to large: only one place matters', ['', '', '', '', '?', ''], { 4: 'on' }, [{ n: 'target', i: 4, c: 'p3' }])] },
    { ask: { q: 'Take the last value, 11, and call it the pivot p. Three values are smaller than 11. Where will the 11 stand in the sorted order?', right: 'At index 3', wrong: ['At index 4', 'We only know it after sorting'], show: [row('the pivot is the last value', [14, 5, 20, 3, 8, 11], { 5: 'r2' })] },
      note: 'The three smaller values fill the indexes 0, 1 and 2, in any order. So 11 belongs at index 3. One pass moves the smaller values to the front and puts 11 behind them. The 11 is now at its final place, and nothing was sorted.', panels: [row('after one pass', [5, 3, 8, 11, 20, 14], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'hit' })] },
    { note: 'How does the pass do that? Here we are in the middle of it. i walks over the values. w is the place for the next smaller value. Before w stand the smaller ones. From w up to i stand those that are not smaller: 14 and 20. Now i has found the 3.', panels: [row('i looks at the 3', [5, 14, 20, 3, 8, 11], { 0: 'sel', 5: 'r2', 3: 'on' }, wi(1, 3))] },
    { ask: { q: 'The 3 is smaller than the pivot, so it belongs in the front part. Which value does it change places with?', right: 'With the 14, at w', wrong: ['With the 20, its neighbour', 'With the 11, the pivot'] },
      note: 'The 14 is not smaller than 11, so it may stand further right. Then w moves one step. At the end of the pass w is 3, because it moved once for each smaller value. The pivot goes to that place.', panels: [row('3 and 14 changed places', [5, 3, 20, 14, 8, 11], { 0: 'sel', 1: 'sel', 5: 'r2' }, wi(2, 3))] },
    { ask: { q: 'The pivot 11 stands at index 3, and target is 4. Where do we look now?', right: 'Only right of the 11', wrong: ['Only left of the 11', 'On both sides, they are not sorted'], show: [row('after one pass', [5, 3, 8, 11, 20, 14], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'hit' }, [{ n: 'w', i: 3, c: 'p1' }, { n: 'target', i: 4, c: 'p3' }])] },
      note: 'Index 4 lies to the right, so four values drop out at once. In the next round the pivot 14 lands at index 4: done. Each round reads only the part that is left. On average that part shrinks so fast that all rounds together cost O(n).', panels: [row('the second round has only two values', [5, 3, 8, 11, 14, 20], { 0: 'out', 1: 'out', 2: 'out', 3: 'out', 4: 'hit' }, [{ n: 'target', i: 4, c: 'p3' }])] },
  ],
  parts: [
    { name: 'The index we want', lines: [2, 2], what: 'The open range is the whole array. target is n − k.', why: 'Places count from the largest value, but indexes count from the smallest.' },
    { name: 'Take a pivot', lines: [3, 4], what: 'Take the last value of the range. w starts at the front of the range.', why: 'No smaller value has been found yet, so the first one will go to lo.' },
    { name: 'Smaller ones first', lines: [5, 6], what: 'Walk over the range. Swap each smaller value to w and move w on.', why: 'A swap keeps both values. Writing over the one at w would lose it.' },
    { name: 'Place the pivot', lines: [7, 7], what: 'Swap the pivot with the value at w.', why: 'Everything before w is smaller. So w is the final place of the pivot.' },
    { name: 'Stop or cut', lines: [8, 9], what: 'If w is the target, return the value. Else keep only the side with the target.', why: 'The pivot is settled, so the new range starts or ends beside it: w + 1 or w − 1.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which range do we start with, and which index do we want?', wrong: ['let lo = 0, hi = a.length - 1; const target = k - 1;', 'let lo = 0, hi = a.length - 1; const target = a.length - k - 1;'], why: ['Small values go to the front here, so index k − 1 holds the k-th smallest value.', 'Place 1 is index n − 1, so this is one index too far left. For k = n it is even −1, and no pivot ever lands there.'] },
      { line: 6, q: 'What do we do with the value at i?', wrong: ['if (a[i] > p) { [a[i], a[w]] = [a[w], a[i]]; w++; }', 'if (a[i] < p) { a[w] = a[i]; w++; }'], why: ['This puts the large values first. But target counts from the small end.', 'The value that stood at w is written over and lost.'] },
      { line: 9, q: 'The pivot is not at the target. Which part do we keep?', wrong: ['if (w < target) hi = w - 1; else lo = w + 1;', 'if (w < target) lo = w; else hi = w;'], why: ['This throws away the side that holds the target. No later pivot can land on the target, and only that ends the loop.', 'After hi = w the old pivot is the pivot again, and the largest value in the range. It lands at hi again. Nothing is cut off, so this round repeats forever.'] },
    ],
  },
  say: [
    'Sorting works in O(n log n), but I need only one place of the sorted order: index n minus k.',
    'One option is a min-heap with the k largest values. Its top is the smallest of them, so it is the answer. That is O(n log k).',
    'Quickselect is faster on average. I partition around a pivot, and then the pivot is at its final index.',
    'If that index is the target, I am done. If not, I continue only on the side that holds the target.',
    'That is O(n) on average and O(1) space. The worst case is O(n²). A random pivot makes it very unlikely, unless many values are equal.',
  ],
});

// ---------- 703 ----------
DSA.lesson(703, {
  pic: d => [L(`k = ${d.init[0]}, start values`, d.init[1]), L('the calls, in this order', d.ops.map(([m, x]) => `${m}(${x})`))],
  hand: {
    ask: 'The object starts with k = 3 and four values. Then add is called five times. What do the five calls return?',
    why: 'After add(3) the values begin 8, 5, 4, so the answer is 4. After the second 5 they begin 8, 5, 5. After 10 they begin 10, 8, 5, and after 9 they begin 10, 9, 8. The last 4 changes nothing.',
    wrong: [
      [[4, 4, 5, 8, 8], 'After add(5) this counts the two 5s as one value. Equal values count one by one, so 8, 5, 5 fill three places.'],
      [[4, 4, 4, 4, 4], 'This is the third smallest value each time. Place 1 is the largest value.'],
    ],
  },
  ideas: [
    {
      name: 'Sort on each call', cx: ['O(n log n) per add', 'O(n)'],
      say: 'Keep all values in an array. On each add, put the new value in, sort from large to small and read place k.',
      code: ['class KthLargest {', '  constructor(k, nums) {', '    this.k = k;', '    this.all = [...nums];', '  }', '  add(x) {', '    this.all.push(x);', '    this.all.sort((a, b) => b - a);', '    return this.all[this.k - 1];', '  }', '}'],
      slow: { steps: n => n * n * Math.log2(n), why: 'Every call puts the whole collection in order again, although only one new value came in.' },
      learn: 'Values are only added, never removed. So a value behind place k can never come back to it. Keep only the k largest.',
    },
    {
      name: 'A sorted list of k', cx: ['O(k) per add', 'O(k)'],
      say: 'Keep the k largest values in a sorted list. Find the place of the new value and move the others back. If there is one too many, drop the last.',
      code: ['class KthLargest {', '  constructor(k, nums) {', '    this.k = k;', '    this.top = [...nums].sort((a, b) => b - a).slice(0, k);', '  }', '  add(x) {', '    let i = 0;', '    while (i < this.top.length && this.top[i] >= x) i++;', '    this.top.splice(i, 0, x);', '    if (this.top.length > this.k) this.top.pop();', '    return this.top[this.top.length - 1];', '  }', '}'],
      slow: { steps: n => n * n, why: 'Finding the place and moving the others touches up to k values per call. The table takes k as large as the number of calls.' },
      learn: 'We read and drop only the smallest kept value. The order of the other values is work that nobody uses.',
    },
  ],
  best: { name: 'Min-heap of k values', cx: ['O(log k) per add', 'O(k)'], steps: n => 2 * n * Math.log2(n) },
  sizes: { of: 'calls of add', n: [10, 1000, 10000] },
  see: () => [
    { note: 'This is the heap after the start values 4, 5, 8, 2 with k = 3. The 2 went in and came out again, because four values are one too many. A min-heap shows only its smallest value, and here that is the third largest of all: 4.', panels: [heap('the 3 largest values', [4, 5, 8], { 0: 'hit' })] },
    { ask: { q: 'We threw the 2 away for good, but more values will come. When could the 2 become the third largest?', right: 'Never', wrong: ['When only smaller values follow', 'When the 4 is popped from the heap'] },
      note: 'Three larger values are in the collection: 8, 5 and 4. A new value can push the 2 further back, but nothing can pull it forward. When we pop the 4 later, we only stop storing it. It still counts in the collection.', panels: [row('the whole collection, large to small', [8, 5, 4, 2], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'out' })] },
    { ask: { q: 'After some more calls the heap holds 5, 10 and 8. Now add(9) is called. What does it return?', right: '8', wrong: ['5', '9'], show: [heap('before add(9)', [5, 10, 8], { 0: 'hit' })] },
      note: 'With 9 inside there are four values, so the smallest, 5, is popped. Now 8, 9 and 10 are the three largest, and 8 is on top. After the pop, the heap itself brings the next smallest value to the top.', panels: [heap('after add(9)', [8, 9, 10], { 0: 'hit' })] },
    { ask: { q: 'Next comes add(4). It is pushed like every other value. Which value does the pop take out?', right: 'The new 4', wrong: ['The 8, because it was on top', 'The 10, because it is the largest'] },
      note: 'The 4 is the smallest of the four, so it moves up to the top and leaves at once. The answer stays 8. So we need no extra test for small values: push first, then pop.', panels: [heap('the 4 is in, before the pop', [4, 8, 10, 9], { 0: 'bad' })] },
    { ask: { q: 'Another object has k = 2 and one start value, 6. Now add(3) is called. What does it return?', right: '3', wrong: ['6', 'Nothing, there are too few values'], show: [heap('k = 2, before add(3)', [6])] },
      note: 'The heap has 2 values now, and 2 are allowed. So nothing is popped, and the top is 3. We pop only when the size is above k. A pop at size 2 would leave only the 6, and that is the largest value, not the second largest.', panels: [heap('k = 2, after add(3)', [3, 6], { 0: 'hit' })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'Remember k and make an empty min-heap.', why: 'The order a − b puts the smallest value on top. That is the one to read and the one to drop.' },
    { name: 'Start values', lines: [5, 5], what: 'Send each start value through add.', why: 'There can be more than k of them. add already knows how to keep only k.' },
    { name: 'Let it in', lines: [7, 8], what: 'Push the new value, large or small.', why: 'The heap finds out by itself if the value is one of the smallest.' },
    { name: 'One too many', lines: [9, 9], what: 'If there are more than k values, pop the top.', why: 'k others are at least as large as the top, so it is no longer needed.' },
    { name: 'Answer', lines: [10, 10], what: 'Read the top and leave it in the heap.', why: 'The smallest of the k largest values is the k-th largest.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which value should be on top of the heap?', wrong: ['this.heap = new Heap((a, b) => b - a);'], why: ['Now the largest value is on top. Each pop throws away a value that we must keep.'] },
      { line: 5, q: 'How do the start values get into the heap?', wrong: ['for (const x of nums) this.heap.push(x);'], why: ['With more than k start values the heap is too big. Later, each add pops only one value, so it stays too big.'] },
      { line: 9, q: 'When does a value leave?', wrong: ['if (this.heap.size >= this.k) this.heap.pop();', 'if (x > this.heap.peek()) this.heap.pop();'], why: ['Now only k − 1 values stay. The k-th largest is thrown away before we read it.', 'The size decides, not the new value. Here a small x stays in the heap, and it grows above k.'] },
      { line: 10, q: 'How do we give the answer?', wrong: ['return this.heap.pop();'], why: ['The value is right this time, but it is gone now. The next call has one value too few.'] },
    ],
  },
  say: [
    'Values only come in. So once k others are at least as large as a value, I can forget it.',
    'I keep the k largest values in a min-heap. The top is the smallest of them, and that is the k-th largest.',
    'On add I push the value. If the size is above k, I pop the top. Then I return the new top.',
    'Each add costs O(log k), and the heap needs O(k) space.',
  ],
});

// ---------- 973 ----------
// Points of example 3 on the plane, x from -3 to 4 and y from -3 to 3. The number under a point is x² + y².
const PTS = [[2, 2], [-1, 1], [4, 0], [0, -3], [1, 0], [-3, 3]];
const pt = ([x, y]) => `${x},${y}`.replace(/-/g, '−');
const plane = (label, cls = {}) => GR(label, [{ id: 'o', v: '0,0', x: 3 / 7, y: 0.5, c: 'out' }].concat(PTS.map((p, i) => ({ id: i, v: pt(p), x: (p[0] + 3) / 7, y: (3 - p[1]) / 6, c: cls[i] || '', lab: String(p[0] * p[0] + p[1] * p[1]) }))), []);
const SQ = { 8: '2,2', 2: '−1,1', 16: '4,0', 9: '0,−3', 1: '1,0', 18: '−3,3' };
const far = (label, arr, cls) => heap(label, arr, cls, arr.map(v => SQ[v]));

DSA.lesson(973, {
  hand: {
    preset: 2,
    ask: 'Here k is 3. Which three points are nearest to [0, 0]? The order does not matter.',
    why: 'x² + y² gives 8, 2, 16, 9, 1 and 18. The three smallest are 1, 2 and 8. They belong to [1, 0], [−1, 1] and [2, 2].',
    wrong: [
      [[[1, 0], [-1, 1], [0, -3]], 'This adds the steps along x and y: 3 for [0, −3] and 4 for [2, 2]. The straight line to [2, 2] is shorter, about 2.8.'],
      [[1, 2, 8], 'These are the squared distances of the right points. The task asks for the points.'],
    ],
  },
  ideas: [
    {
      name: 'Sort by distance', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort all points by their distance to [0, 0]. Take the first k.',
      code: ['function kClosest(points, k) {', '  const dist = p => p[0] * p[0] + p[1] * p[1];', '  const sorted = [...points].sort((a, b) => dist(a) - dist(b));', '  return sorted.slice(0, k);', '}'],
      extra: 'It is right, and for 10,000 points it is fast enough. But it holds all n points and puts all of them in order. We need only k points, in any order.',
      learn: 'Hold only k points. When one more comes, throw one away.',
    },
    {
      name: 'Min-heap of k points', cx: ['O(n log k)', 'O(k)'],
      say: 'For the k largest numbers a min-heap of size k works. Do the same here: order the heap by distance, push each point, and pop when there are more than k.',
      uses: ['Heap'],
      code: ['function kClosest(points, k) {', '  const dist = p => p[0] * p[0] + p[1] * p[1];', '  const heap = new Heap((a, b) => dist(a) - dist(b));', '  for (const p of points) {', '    heap.push(p);', '    if (heap.size > k) heap.pop();', '  }', '  const out = [];', '  while (heap.size) out.push(heap.pop());', '  return out;', '}'],
      fails: { d: { points: [[1, 3], [-2, 2]], k: 1 }, why: 'The squared distances are 10 and 8. The nearest point, [−2, 2], is on top, and the top is what pop throws away. So the farthest point stays.' },
      learn: 'The top is the item that leaves. So the worst item must be on top.',
    },
  ],
  best: { name: 'Max-heap of k points', cx: ['O(n log k)', 'O(k)'] },
  see: () => [
    { note: 'These are the points of example 3. Under each point stands x² + y², the square of its distance to [0, 0]. We only ask which of two distances is larger. The larger distance also has the larger square, so we need no square root.', panels: [plane('the points, with x² + y² below')] },
    { ask: { q: 'k is 3. We hold the first three points, with the squares 8, 2 and 16. The next point has 9. Which of the four can we forget for good?', right: 'The one with 16', wrong: ['The one with 9, because we have three already', 'The one with 2'], show: [plane('three points are held, 0,−3 comes next', { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'on' })] },
      note: 'Three points are nearer than the 16. So it cannot be one of the nearest three, whatever comes later. This is the farthest of the four, and the heap must show it to us. So we need a max-heap: the largest distance on top.', panels: [far('max-heap with one point too many', [16, 9, 8, 2], { 0: 'bad' })] },
    { ask: { q: 'After the pop, 9 is on top. The next point has the square 1. Which square is on top at the end of this round?', right: '8', wrong: ['9', '1'], show: [far('after the pop', [9, 2, 8], { 0: 'hit' })] },
      note: 'The 1 goes in, and the farthest of the four, 9, goes out. Now the points with 8, 2 and 1 are left, and 8 is the farthest of them. The top falls from 16 to 9 to 8: the kept points come closer and closer.', panels: [far('the new farthest point is on top', [8, 2, 1], { 0: 'hit' })] },
    { ask: { q: 'The last point has the square 18. Which squares are in the heap after this round?', right: '8, 2 and 1', wrong: ['18, 2 and 1', '18, 8 and 2'] },
      note: 'The 18 is pushed. It is the farthest of the four, so it moves up to the top, and the pop takes it out again. A bad point leaves in the same round in which it came.', panels: [far('the 18 is in, before the pop', [18, 8, 1, 2], { 0: 'bad' })] },
    { note: 'The heap now holds the answer. It gives the points out from far to near, and that is fine, because any order is allowed. Remember the pair: for the k largest, the smallest is on top. For the k smallest, the largest is on top.', panels: [plane('the three nearest points', { 0: 'hit', 1: 'hit', 4: 'hit', 2: 'out', 3: 'out', 5: 'out' })] },
  ],
  parts: [
    { name: 'Measure', lines: [2, 2], what: 'dist gives x² + y² for a point.', why: 'Squares have the same order as the distances, and they stay whole numbers.' },
    { name: 'Farthest on top', lines: [3, 3], what: 'Make a heap that compares two points by dist, b before a.', why: 'Heap puts the item on top that comes first in this order. Here that is the largest distance.' },
    { name: 'Push and pop', lines: [4, 6], what: 'Push each point. When there are more than k, pop the farthest.', why: 'k points are at least as near as the popped one, so the answer does not need it.' },
    { name: 'Collect', lines: [8, 10], what: 'Empty the heap into an array.', why: 'Exactly the k nearest points are left, and the order is free.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How do we measure how far a point is?', wrong: ['const dist = p => p[0] + p[1];', 'const dist = p => Math.abs(p[0]) + Math.abs(p[1]);'], why: ['A negative value makes the sum small. [−3, 3] would look as near as [0, 0].', 'This is the way along the axes, not the straight line. [0, −3] gets 3 and [2, 2] gets 4, but [2, 2] is nearer.'] },
      { line: 3, q: 'Which order puts the right point on top?', wrong: ['const heap = new Heap((a, b) => dist(a) - dist(b));', 'const heap = new Heap((a, b) => b - a);'], why: ['The nearest point is on top now, so each pop throws away a point we want.', 'a and b are points, not numbers. b − a gives NaN, so the heap has no real order.'] },
      { line: 6, q: 'When does a point leave the heap?', wrong: ['if (heap.size >= k) heap.pop();'], why: ['This leaves only k − 1 points at the end.'] },
      { line: 9, q: 'How do we empty the heap?', wrong: ['for (let i = 0; i < heap.size; i++) out.push(heap.pop());'], why: ['Each pop makes the size smaller while i grows. They meet halfway, and the other points stay in the heap.'] },
    ],
  },
  say: [
    'I compare squared distances. The order is the same, and I avoid the square root.',
    'I keep the k nearest points so far. When one more comes, the farthest of them must leave.',
    'So I use a max-heap by distance: the farthest point is on top, and I pop it when the size passes k.',
    'Each point goes in once and out at most once, so it is O(n log k) time and O(k) space.',
  ],
});

// ---------- 295 ----------
// All numbers in sorted order, cut into the two halves. The tops of the two heaps stand at the cut.
const halves = (label, lo, hi, cls = {}) => A(label, lo.concat(hi), { cls: i => cls[i] || (i < lo.length ? 'sel' : 'r2'),
  ptrs: [{ n: 'top of lo', i: lo.length - 1, c: 'p1' }, { n: 'top of hi', i: lo.length, c: 'p2' }] });

DSA.lesson(295, {
  call: (C, d) => { const o = new C(); return d.xs.map(x => { o.addNum(x); return o.findMedian(); }); },
  pic: d => [L('the calls: findMedian() follows after each one', d.xs.map(x => `addNum(${x})`))],
  hand: {
    ask: 'After each new number we ask for the median. Which list of answers is right?',
    why: 'Sort the numbers each time. 5 gives 5. 5, 15 gives 10. 1, 5, 15 gives 5. 1, 3, 5, 15 gives 4. With 8 it is 5, and with 7 it is (5 + 7) ÷ 2 = 6.',
    wrong: [
      [[5, 10, 15, 8, 1, 2], 'This takes the middle of the numbers in the order in which they came. The median is the middle of the sorted numbers.'],
      [[5, 5, 5, 3, 5, 5], 'With an even count there are two middle values. This takes only the smaller one, not their average.'],
      [[5, 10, 7, 6, 6.4, 6.5], 'This is the average of all numbers. The median looks only at the middle.'],
    ],
  },
  ideas: [
    {
      name: 'Sort for each question', cx: ['O(n log n) per median', 'O(n)'],
      say: 'Put each number into an array. When the median is asked, sort the array and read the middle.',
      code: ['class MedianFinder {', '  constructor() { this.all = []; }', '  addNum(x) {', '    this.all.push(x);', '  }', '  findMedian() {', '    this.all.sort((a, b) => a - b);', '    const n = this.all.length, m = n >> 1;', '    return n % 2 ? this.all[m] : (this.all[m - 1] + this.all[m]) / 2;', '  }', '}'],
      slow: { steps: n => n * n * Math.log2(n), why: 'Each question sorts all numbers again, although they were already in order after the last question.' },
      learn: 'Do not lose the order between two questions. Only the new number has to find its place.',
    },
    {
      name: 'Keep the array sorted', cx: ['O(n) per addNum', 'O(n)'],
      say: 'Insert each new number at its right place, so the array is always sorted. Then the median is read at once.',
      code: ['class MedianFinder {', '  constructor() { this.all = []; }', '  addNum(x) {', '    let i = this.all.length;', '    while (i > 0 && this.all[i - 1] > x) i--;', '    this.all.splice(i, 0, x);', '  }', '  findMedian() {', '    const n = this.all.length, m = n >> 1;', '    return n % 2 ? this.all[m] : (this.all[m - 1] + this.all[m]) / 2;', '  }', '}'],
      slow: { steps: n => n * n / 2, why: 'A small number moves almost all other numbers one place back. Finding its place faster with binary search does not save these moves.' },
      learn: 'We read only the largest value of the small half and the smallest of the large half. A heap shows such a value at once.',
    },
    {
      name: 'Two heaps, equal sizes', cx: ['O(log n) per addNum', 'O(n)'],
      say: 'One heap shows only one end, so we need two. A max-heap lo keeps the small half, and a min-heap hi keeps the large half. The two tops are the middle. Put each new number into the heap that has fewer values.',
      uses: ['Heap'],
      code: ['class MedianFinder {', '  constructor() { this.lo = new Heap((a, b) => b - a); this.hi = new Heap((a, b) => a - b); }', '  addNum(x) {', '    if (this.lo.size <= this.hi.size) this.lo.push(x);', '    else this.hi.push(x);', '  }', '  findMedian() {', '    return this.lo.size > this.hi.size ? this.lo.peek()', '         : (this.lo.peek() + this.hi.peek()) / 2;', '  }', '}'],
      fails: { d: { xs: [2, 3, 4] }, why: '2 is in lo and 3 is in hi. The sizes are equal, so 4 goes into lo. But 4 belongs to the large half. Now the top of lo is 4, and the real middle, 3, is in hi.' },
      learn: 'Equal sizes are not enough. No value in lo may be larger than a value in hi.',
    },
  ],
  best: { name: 'Two heaps, in order', cx: ['O(log n) per addNum', 'O(n)'], steps: n => 5 * n * Math.log2(n) },
  sizes: { of: 'numbers', n: [10, 1000, 25000] },
  see: () => [
    { note: 'The numbers 5, 15 and 1 are in. We draw them sorted and cut in the middle. lo holds the small half and shows its largest value. hi holds the large half and shows its smallest. So both tops stand at the cut. With an odd count lo holds one more, and its top is the median: 5.', panels: [halves('three numbers, cut into two halves', [1, 5], [15])] },
    { ask: { q: 'Now 3 comes. We put it into lo, so lo holds 1, 3 and 5. One of them must move to hi. Which one keeps the two halves in order?', right: 'The 5', wrong: ['The 3, because it is new', 'The 1, because it is the smallest'] },
      note: 'Only the largest of lo may go: nothing that stays is above it. That is why every new number passes through lo. The code need not ask where it belongs. lo compares it with the small half and gives its largest value to hi. Now the median is (3 + 5) ÷ 2 = 4.', panels: [halves('5 moved to hi', [1, 3], [5, 15], { 2: 'on' })] },
    { ask: { q: 'Next comes 8. It goes into lo, is the largest there and moves on to hi. Now hi has 3 values and lo has 2. How do we repair the sizes?', right: 'Move the 5 back to lo', wrong: ['Move the 8 back to lo', 'Move the 15 back to lo'], show: [halves('hi has one value too many', [1, 3], [5, 8, 15], { 3: 'on' })] },
      note: 'The smallest of hi may go back, because everything that stays in hi is at least as large. And hi has it on top. Now lo has 3 values and hi has 2, so the median is the top of lo: 5.', panels: [halves('5 moved back to lo', [1, 3, 5], [8, 15], { 2: 'on' })] },
    { ask: { q: 'The last number is 7. Which two values are on top after addNum(7)?', right: '5 and 7', wrong: ['7 and 8', '5 and 8'] },
      note: 'The 7 goes into lo, is the largest there and moves to hi. Both heaps have 3 values, so nothing comes back. There are two middle values, and the median is (5 + 7) ÷ 2 = 6.', panels: [halves('3 values in each half', [1, 3, 5], [7, 8, 15], { 3: 'on' })] },
    { note: 'This is what the object really stores. Below the tops the values are not sorted, and we never ask for them. Each addNum makes at most three pushes and two pops, and each one repairs a single path: O(log n). findMedian only looks at the tops.', panels: [heap('lo, a max-heap', [5, 1, 3], { 0: 'hit' }), heap('hi, a min-heap', [7, 15, 8], { 0: 'hit' })] },
  ],
  parts: [
    { name: 'Two halves', lines: [2, 2], what: 'lo has its largest value on top. hi has its smallest value on top.', why: 'These are the two values beside the cut, and the median needs only them.' },
    { name: 'In through lo', lines: [3, 4], what: 'Push the new number into lo, whatever it is.', why: 'We do not know yet which half it belongs to. The next line finds out.' },
    { name: 'Pass one on', lines: [5, 5], what: 'Move the top of lo to hi.', why: 'If x is too large for lo, x itself is on top and leaves. If not, the old top leaves.' },
    { name: 'Repair the sizes', lines: [6, 6], what: 'If hi has more values than lo, move its top back.', why: 'Then lo has the same size as hi or one more, so the cut is in the middle.' },
    { name: 'Read the middle', lines: [8, 10], what: 'If lo has one more, return its top. Else return the average of the two tops.', why: 'An odd count has one middle value, an even count has two.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What must be on top of each heap?', wrong: ['constructor() { this.lo = new Heap((a, b) => a - b); this.hi = new Heap((a, b) => a - b); }'], why: ['Now lo also has its smallest value on top. That value is not beside the cut, and lo passes on the wrong one.'] },
      { line: 5, q: 'What goes to hi?', wrong: ['this.hi.push(x);'], why: ['Now x is in both heaps, so it counts two times. And a small x lands in the large half.'] },
      { line: 6, q: 'When does a value go back to lo?', wrong: ['if (this.hi.size >= this.lo.size) this.lo.push(this.hi.pop());', 'if (this.lo.size > this.hi.size) this.hi.push(this.lo.pop());'], why: ['With equal sizes nothing has to move. Here lo gets two values more than hi, so its top is no longer the middle.', 'After line 5 lo is never the bigger one, so this never runs. All numbers end up in hi.'] },
      { line: 9, q: 'Which test tells us that there is one middle value, and where is it?', wrong: ['return this.lo.size > this.hi.size ? this.hi.peek()', 'return this.lo.size === this.hi.size ? this.lo.peek()'], why: ['With an odd count the extra value is in lo. The top of hi is one place too far.', 'Equal sizes mean an even count, and then there are two middle values.'] },
    ],
  },
  say: [
    'The median is where the small half and the large half of the numbers meet. I need only the values at this border.',
    'So I keep the small half in a max-heap and the large half in a min-heap. The two tops are the border.',
    'To add a number I push it into the small half and move the largest of that half across. So the halves stay in order.',
    'If the large half is now bigger, its smallest value goes back. The median is the top of the small half or the average of both tops.',
    'Adding is O(log n), the median is O(1), and the space is O(n).',
  ],
});

// ---------- 23 ----------
// The lists as rows. at[i] is the place of the front node of list i: grey before it, coloured at it.
const LS = [[1, 4, 5], [1, 3, 4], [2, 6]];
const fronts = (label, at) => G(label, LS.map((l, r) => [0, 1, 2].map(c => ({ v: c < l.length ? l[c] : '', c: c >= l.length ? 'none' : !at ? '' : c < at[r] ? 'pre' : c === at[r] ? 'on' : '' }))), { rh: ['list 0', 'list 1', 'list 2'] });
const kheap = (label, pairs, cls) => heap(label, pairs.map(p => p[0]), cls, pairs.map(p => `list ${p[1]}`));

DSA.lesson(23, {
  call: (f, d) => DSA.ll.to(f(d.ls.map(l => DSA.ll.from(l)))),
  hand: {
    ask: 'Merge the three sorted lists. Which result is right?',
    why: 'All 8 nodes must be there, from small to large. 1 and 4 each stand in two lists, so each comes twice.',
    wrong: [
      [[1, 2, 3, 4, 5, 6], 'Here equal values are joined into one. Every node must be in the result.'],
      [[1, 1, 2, 4, 3, 6, 5, 4], 'This takes the first node of each list, then the second ones, then the third ones. But the 3 must come before the 4.'],
    ],
  },
  ideas: [
    {
      name: 'Collect and sort', cx: ['O(N log N)', 'O(N)'],
      say: 'Walk through all lists and put every node into one array. Sort the array by value and join the nodes in that order. N is the number of all nodes.',
      code: ['function mergeKLists(lists) {', '  const all = [];', '  for (let node of lists)', '    for (; node; node = node.next) all.push(node);', '  all.sort((a, b) => a.val - b.val);', '  all.forEach((n, i) => { n.next = all[i + 1] || null; });', '  return all[0] || null;', '}'],
      extra: 'It is right. But it must hold all N nodes before the first one of the answer is known. And it sorts from zero, although each list is already sorted.',
      learn: 'In a sorted list nothing is smaller than the front node. So only the front nodes can be next.',
    },
    {
      name: 'Compare all fronts', cx: ['O(N × k)', 'O(k)'],
      say: 'Keep the front node of each list. In every round, look at all k fronts, take the smallest and move on in that list.',
      code: ['function mergeKLists(lists) {', '  const front = [...lists], dummy = { next: null };', '  let tail = dummy;', '  while (true) {', '    let best = -1;', '    for (let i = 0; i < front.length; i++)', '      if (front[i] && (best < 0 || front[i].val < front[best].val)) best = i;', '    if (best < 0) return dummy.next;', '    tail.next = front[best]; tail = tail.next;', '    front[best] = front[best].next;', '  }', '}'],
      slow: { steps: n => n * n, why: 'Each value of the answer costs a look at all k lists. The table shows the worst case, where every list has one node.' },
      learn: 'After one round only one front is new. The others were compared before, so remember them in a heap.',
    },
  ],
  best: { name: 'Heap of the fronts', cx: ['O(N log k)', 'O(k)'], steps: n => 2 * n * Math.log2(n) },
  sizes: { of: 'lists with one node', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Each list is sorted. Which of the 8 nodes can be the first one of the result?', right: 'Only the first node of a list', wrong: ['Any of them, until we have compared all 8', 'Only the first node of list 0'], show: [fronts('three sorted lists')] },
      note: 'Every other node has a node before it that is as small or smaller. So 3 candidates are enough, one per list. We call them the front nodes.', panels: [fronts('the front nodes', [0, 0, 0])] },
    { note: 'The front nodes go into a min-heap, ordered by value. The smallest front is on top. Below each value you see the list it comes from. Two fronts have the value 1. Either of them may come first, the result looks the same.', panels: [fronts('the front nodes', [0, 0, 0]), kheap('the heap h', [[1, 0], [1, 1], [2, 2]], { 0: 'hit' })] },
    { ask: { q: 'The 1 of list 0 leaves the heap and joins the result. Which node must come into the heap now?', right: 'The 4 of list 0', wrong: ['The 3 of list 1, because it is smaller', 'None, the heap still has two nodes'] },
      note: 'List 0 lost its front, so its next node becomes the front. The 3 is smaller, but it waits behind a 1 that is still in the heap. The rule is: the heap holds one front for each list that is not finished.', panels: [fronts('list 0 has a new front', [1, 0, 0]), kheap('the heap h', [[1, 1], [2, 2], [4, 0]], { 0: 'hit', 2: 'on' }), L('the result', [1])] },
    { ask: { q: 'Some rounds later the 4 of list 1 is on top. It is the last node of its list. What comes into the heap after it?', right: 'Nothing', wrong: ['The next node of list 0', 'An empty node for list 1'], show: [fronts('the front nodes', [2, 2, 1]), kheap('the heap h', [[4, 1], [6, 2], [5, 0]], { 0: 'hit' }), L('the result', [1, 1, 2, 3, 4])] },
      note: 'List 1 is finished, so the heap gets smaller. The other two fronts, 5 and 6, are in it already. When the heap is empty, all lists are finished. That is the end of the loop.', panels: [fronts('list 1 is finished', [2, 3, 1]), kheap('the heap h', [[5, 0], [6, 2]], { 0: 'hit' }), L('the result', [1, 1, 2, 3, 4, 4])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'A min-heap that compares nodes by val, and a dummy node in front of the result.', why: 'The heap stores nodes, so from each one we can reach the next. tail is always the last node of the result.' },
    { name: 'First fronts', lines: [3, 3], what: 'Push the head of each list that is not empty.', why: 'An empty list is null and has no front node.' },
    { name: 'Take the smallest', lines: [4, 6], what: 'While there are fronts, pop the smallest and join it behind tail.', why: 'All nodes that are still waiting stand behind a front, so none of them is smaller.' },
    { name: 'Next of that list', lines: [7, 7], what: 'Push the node behind it, if there is one.', why: 'Only this list lost its front. The other fronts did not change.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the node behind the dummy.', why: 'Every node went into the heap once and came out once.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which front node should be on top?', wrong: ['const h = new Heap((a, b) => b.val - a.val), dummy = { next: null }; let tail = dummy;'], why: ['Now the largest front leaves first, and smaller fronts come after it.'] },
      { line: 3, q: 'What goes into the heap at the start?', wrong: ['for (const node of lists) h.push(node);', 'for (let n of lists) for (; n; n = n.next) h.push(n);'], why: ['An empty list is null. The code later reads the val of null and stops with an error.', 'All nodes are in the heap now, and line 7 pushes most of them again. Values appear too often.'] },
      { line: 6, q: 'How does n join the result?', wrong: ['tail.next = n;', 'tail = n;'], why: ['tail stays on the dummy. Each new node replaces the one before it, and only the last node is left.', 'tail moves, but nothing links the dummy to the first node. The answer is an empty list.'] },
      { line: 7, q: 'What happens after n is taken?', wrong: ['h.push(n.next);', 'if (n.next) { tail.next = n.next; tail = tail.next; }'], why: ['At the end of a list n.next is null. The null goes into the heap, and reading its val stops the code with an error.', 'The next node goes into the result without a look at the other fronts. And the nodes behind it are never reached.'] },
    ],
  },
  say: [
    'Each list is sorted, so the next value of the result is always one of the k front nodes.',
    'Comparing all fronts each time costs N times k. A min-heap of the fronts gives me the smallest one faster.',
    'I pop the smallest node, join it behind a tail pointer that starts at a dummy node, and push the next node of the same list.',
    'The heap never holds more than k nodes. So it is O(N log k) time and O(k) extra space.',
  ],
});
})();
