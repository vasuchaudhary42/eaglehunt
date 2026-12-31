// Heaps and priority queues, part 1: a heap of size k, two heaps for the median, merging k sorted lists.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/heap-1.js
(() => {
// The same heap as the tested Heap template, kept here so the animation pops in the same order as the code.
const miniHeap = (cmp = (x, y) => x - y) => {
  const a = [];
  return {
    a,
    get size() { return a.length; },
    peek: () => a[0],
    push(x) { a.push(x); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (cmp(a[i], a[p]) >= 0) break; [a[i], a[p]] = [a[p], a[i]]; i = p; } },
    pop() { const top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && cmp(a[l], a[m]) < 0) m = l; if (r < a.length && cmp(a[r], a[m]) < 0) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; } } return top; },
    sorted: () => a.slice().sort(cmp),
  };
};
// 1-based number of the first code line that contains `part`. 0 (which the check rejects) if there is none.
const lineOf = (code, part) => code.findIndex(l => l.includes(part)) + 1;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const rnd = n => Math.floor(Math.random() * n);
const byNum = (x, y) => x - y;
// A number for a note: a real minus sign, and brackets when it is squared.
const num = v => (v < 0 ? '−' + -v : String(v));
const sq = v => (v < 0 ? `(${num(v)})²` : `${v}²`);
// Wrong answers for a Predict question: all different, none equal to the right one, never empty.
const others = (right, list, spare) => { const out = [...new Set(list)].filter(x => x !== right).slice(0, 2); return out.length ? out : [spare]; };

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 215, anim: 'qsel',
  full: {
    text: [
      'You get an array of numbers in any order and a number k. Imagine the array sorted from large to small. Return the value that stands at place k, where the largest value has place 1.',
      'Equal values count one by one. In 5, 5, 4 the largest value is 5, the second largest is also 5, and the third largest is 4.',
      'Sorting the whole array gives the answer, but it does more work than needed. Try to find a way without a full sort.',
    ],
    input: [['nums', 'number[]', 'the values, in any order'], ['k', 'number', 'which place to return, counted from 1 for the largest']],
    output: ['number', 'the k-th largest value'],
    limits: ['1 ≤ k ≤ nums.length ≤ 10⁵', '−10⁴ ≤ nums[i] ≤ 10⁴'],
    fits: d => d.k >= 1 && d.k <= d.a.length && d.a.length <= 1e5 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e4),
    notes: [
      'From large to small the values are 20, 14, 11, 8, 5, 3. The value at place 2 is 14.',
      'From large to small the values begin with 9, 9, 7, 7. Both 9s and both 7s count, so the value at place 4 is 7.',
      'There are 5 values, so the 5th largest is the smallest one: 1.',
    ],
  },
  ask: 'Return the k-th largest value of an unsorted array. Equal values count separately: it is the value at place k when the array is sorted from large to small.',
  signals: ['Only one place of the sorted order is needed, not the whole order.', 'The words "k-th largest" or "top k" with no need for the other values in order.'],
  hints: ['Sorting gives the answer in O(n log n). Which part of that work is wasted?', 'In sorted order the answer sits at index n − k. One partition step puts one pivot at its final index.', 'Partition around a pivot. If index n − k holds the pivot, return it. Otherwise repeat only on the side that holds that index.'],
  idea: 'Split the range around a pivot: smaller values, then the values equal to it, then larger ones. The equal ones are now at their final sorted places. So index n − k lies on one known side, and the other side can be dropped without sorting it.',
  steps: ['Set target = n − k, the index of the answer in sorted order.', 'Take a random value of the current range as the pivot.', 'Walk with i. Swap a smaller value to the front, and a larger one to the end. Equal values stay in the middle.', 'If the target is in the middle part, return the pivot.', 'Otherwise keep only the side that holds the target and repeat.'],
  key: 'Put one value in its final place. Then look only at the side that holds the answer.',
  recap: ['Work out the place of the answer: in sorted order it is n − k.', 'Pick a random pivot: smaller values go to the front, larger ones to the end, equal ones stay in the middle.', 'The middle holds the wanted place: return the pivot.', 'Otherwise: repeat on the left or the right side only.'],
  cx: 'O(n) time on average, because the range shrinks by a good part each round. O(n²) only with very bad luck, because the pivot is random. O(1) extra space.',
  traps: ['Always taking the last value as the pivot. On sorted input with k = n, each round drops only one value: O(n²).', 'Splitting only into smaller values and the rest. With equal values only and k = 1, each round drops just one value, even with a random pivot.', 'Moving i after a swap with the right end. The value that came from there is not read yet.', 'Mixing up k-th largest and k-th smallest. The target index is n − k, not k − 1.', 'The array is reordered. Copy it first if the caller still needs the old order.'],
  follow: 'The other standard answer is a min-heap of size k. Push each value and pop when the size passes k. It costs O(n log k) and also works when values arrive one by one. Problem 703 shows it.',
});
DSA.problem({
  num: 703,
  full: {
    text: [
      'Write a class that watches a growing collection of numbers. It gets a fixed number k and some start values. Later, more values are added one at a time.',
      'After every new value, the class must say which value is the k-th largest of all values so far. This is the value at place k when all values are sorted from large to small. The largest value has place 1.',
      'Equal values count one by one. In 8, 8, 5 the second largest value is 8. No value is ever removed from the collection.',
    ],
    methods: [
      ['KthLargest(k, nums)', 'makes the object with the number k and the start values nums, which can be an empty list'],
      ['add(val)', 'adds val to the collection and returns the k-th largest value after that'],
    ],
    limits: ['1 ≤ k ≤ 10⁴', '0 ≤ nums.length ≤ 10⁴', '−10⁴ ≤ nums[i], val ≤ 10⁴', 'nums has at least k − 1 values, so after every add a k-th largest value exists.', 'At most 10⁴ calls of add.'],
    fits: d => { const [k, nums] = d.init, ok = v => Number.isInteger(v) && Math.abs(v) <= 1e4; return k >= 1 && k <= 1e4 && nums.length <= 1e4 && nums.length >= k - 1 && nums.every(ok) && d.ops.length <= 1e4 && d.ops.every(o => o[0] === 'add' && ok(o[1])); },
    notes: [
      'With 3 added, the values are 8, 5, 4, 3, 2, and the third largest is 4. With another 5 they begin 8, 5, 5, so it is 5. After 10 and 9 they begin 10, 9, 8, so it is 8.',
      'With k = 1 the answer is always the largest value so far: first 7, still 7 after 2, then 9.',
      'After the second 6, the values are 6, 6, and the second largest is 6. Adding 3 changes nothing. With 8 the values begin 8, 6, so the answer is still 6.',
    ],
  },
  ask: 'Values arrive one at a time. After each new value, report the k-th largest value seen so far.',
  signals: ['The k-th largest is asked again and again while new values keep coming.', 'Only the k biggest values matter. Everything smaller can be forgotten for good.'],
  hints: ['A new value arrives. Which of the old values can still be the k-th largest later?', 'Only the k largest values seen so far matter. Among those k, the answer is the smallest one.', 'Keep a min-heap with at most k values. Push each new value. When the size passes k, pop the smallest. The top is the answer.'],
  idea: 'The heap holds the k largest values seen so far. A popped value has k others at least as large, and later values cannot change that. So it can never be the k-th largest again. The smallest kept value, on top of the min-heap, is the answer.',
  steps: ['Constructor: keep k and an empty min-heap. Send every first value through add.', 'add: push the new value.', 'If the heap now has more than k values, pop the smallest.', 'Return the top of the heap. It is the k-th largest.'],
  key: 'Keep only the k largest values in a min-heap. The answer is on top.',
  recap: ['Keep a min-heap: with at most k values.', 'New value: put it in.', 'More than k values: take the smallest one out. It can never be the answer again.', 'Return the top: the smallest of the k largest is the k-th largest.'],
  cx: 'O(log k) time for each value, because the heap never holds more than k + 1 values. That is O(n log k) for n values. O(k) space: only the kept values are stored.',
  traps: ['Using a max-heap of all values. Reading the k-th largest then needs k pops every time.', 'Popping when the size equals k, not when it is above k. The heap then keeps only k − 1 values.'],
  follow: 'What if values can also be removed? Then k values are not enough: after a removal, a smaller value that was thrown away can become the k-th largest. All values must be kept, for example in a balanced search tree that knows its subtree sizes.',
  fn: 'KthLargest',
  uses: ['Heap'],
  code: [
    'class KthLargest {',
    '  constructor(k, nums) {',
    '    this.k = k;',
    '    this.heap = new Heap((a, b) => a - b);          // min-heap of the k largest',
    '    for (const x of nums) this.add(x);',
    '  }',
    '  add(x) {',
    '    this.heap.push(x);',
    '    if (this.heap.size > this.k) this.heap.pop();   // drop the smallest of k + 1',
    '    return this.heap.peek();                        // the k-th largest so far',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [{ init: [3, [4, 5, 8, 2]], ops: [['add', 3], ['add', 5], ['add', 10], ['add', 9], ['add', 4]] }, { init: [1, []], ops: [['add', 7], ['add', 2], ['add', 9]] }, { init: [2, [6]], ops: [['add', 6], ['add', 3], ['add', 8]] }],
  gen: () => { const k = 1 + Math.floor(Math.random() * 3); return { init: [k, R(k - 1 + Math.floor(Math.random() * 3), 1, 20)], ops: R(4, 1, 20).map(x => ['add', x]) }; },
  tests: [
    [{ init: [3, [4, 5, 8, 2]], ops: [['add', 3], ['add', 5], ['add', 10], ['add', 9], ['add', 4]] }, [4, 5, 5, 8, 8]],
    [{ init: [1, []], ops: [['add', -3], ['add', -2], ['add', -4], ['add', 0]] }, [-3, -2, -2, 0]],
    [{ init: [2, [0]], ops: [['add', -1], ['add', 1]] }, [-1, 0]],
  ],
  // Slow and independent: sort everything seen so far after each new value.
  brute: d => { const all = d.init[1].slice(); return d.ops.map(([, x]) => { all.push(x); return all.slice().sort((a, b) => b - a)[d.init[0] - 1]; }); },
  run(d) {
    const [k, nums] = d.init, kept = [], out = [], F = [], s = rec(F);
    const show = (x, i = -1) => [A(`min-heap, drawn in sorted order (at most ${k})`, kept, { cls: j => (j === i ? 'on' : j === 0 && kept.length === k ? 'hit' : 'sel') }), L('answers of add', out)];
    const sort = () => kept.sort((a, b) => a - b);
    s(4, `Keep only the ${k} largest value${k === 1 ? '' : 's'} seen so far. A min-heap has the smallest of them on top.`, show(), [['k', k]]);
    const add = (x, first) => {
      kept.push(x); sort();
      s(8, `${first ? 'First values: push' : 'add: push'} ${x}. The heap has ${kept.length} value${kept.length === 1 ? '' : 's'}.`, show(x, kept.lastIndexOf(x)), [['x', x], ['size', kept.length]]);
      if (kept.length > k) {
        const low = kept.shift();
        s(9, `${k + 1} values are one too many. Pop the smallest, ${low}: ${kept.join(', ')} ${k === 1 ? 'is' : 'are'} at least as large, so this ${low} is never needed again.`, show(), [['popped', low], ['size', kept.length]], { ask: { q: `The heap holds ${[low].concat(kept).join(', ')}, but k is ${k}. Which value leaves?`, right: `The smallest: ${low}`, wrong: [`The largest: ${kept[kept.length - 1]}`, 'None of them'] } });
      }
    };
    nums.forEach(x => add(x, true));
    d.ops.forEach(([, x], i) => {
      add(x, false); out.push(kept[0]);
      s(10, `After ${x}, the ${k === 1 ? 'largest value is' : `${k} largest values are`} ${kept.join(', ')}. ${k === 1 ? 'It' : 'The smallest of them'} is on top, so add returns ${kept[0]}.`, show(null, 0), [['returned', kept[0]]], Object.assign(i === d.ops.length - 1 ? { end: true } : {}, kept[kept.length - 1] !== kept[0] ? { ask: { q: `The heap holds ${kept.join(', ')}. What does add return?`, right: `The smallest kept value: ${kept[0]}`, wrong: [`The largest kept value: ${kept[kept.length - 1]}`] } } : {}));
    });
    F.res = out; return F;
  },
});
DSA.problem({
  num: 295, anim: 'median',
  full: {
    text: [
      'Numbers arrive one after another. Write a class that stores them and can give the median of all numbers so far at any moment.',
      'The median is the middle value when the numbers are sorted. With an odd count there is one middle value. With an even count there are two, and the median is their average, which may have a decimal part.',
      'Equal numbers count one by one. Many numbers can arrive, and the median can be asked after each of them. So a full sort for every question is too slow.',
    ],
    methods: [
      ['MedianFinder()', 'makes an empty object with no numbers'],
      ['addNum(num)', 'adds the number num; it returns nothing'],
      ['findMedian()', 'returns the median of all numbers added so far; do not round it'],
    ],
    limits: ['−10⁵ ≤ num ≤ 10⁵', 'findMedian is called only when at least one number was added.', 'At most 5 × 10⁴ calls of addNum and findMedian in all.'],
    fits: d => d.xs.length >= 1 && 2 * d.xs.length <= 5e4 && d.xs.every(v => Number.isInteger(v) && Math.abs(v) <= 1e5),
    notes: [
      'After 5 and 15 the median is (5 + 15) ÷ 2 = 10. After 1 the sorted numbers are 1, 5, 15, so it is 5. At the end they are 1, 3, 5, 7, 8, 15, and (5 + 7) ÷ 2 = 6.',
      'One number is its own median: 2. For 2 and 3 the average is 2.5. For 2, 3, 4 the middle value is 3.',
      'The two 6s count one by one, so the median stays 6. With all four numbers sorted, −4, −4, 6, 6, the middle values are −4 and 6. Their average is 1.',
    ],
  },
  ask: 'Design a structure that takes numbers one at a time and can return the median of all numbers so far. With an even count, the median is the average of the two middle numbers.',
  signals: ['The middle value is asked while values keep arriving.', 'Only the one or two middle values are needed, never the full sorted order.'],
  hints: ['A sorted array gives the median at once, but each insert costs O(n). Which values does the median really need?', 'Split the numbers into a smaller half and a larger half. The median needs only the largest of the first and the smallest of the second.', 'Keep the smaller half in a max-heap and the larger half in a min-heap. After each insert, move one value across so the sizes differ by at most one.'],
  idea: 'Every value in lo is at most every value in hi, and lo has the same size as hi or one more. Then the middle of the sorted order is exactly at the two tops. Only the largest of lo moves up and only the smallest of hi moves down. So after each insert, no value in lo is above a value in hi.',
  steps: ['lo is a max-heap for the smaller half. hi is a min-heap for the larger half.', 'To add x: push x into lo.', 'Move the largest value of lo into hi.', 'If hi is now bigger than lo, move the smallest value of hi back into lo.', 'Median: the top of lo if lo is bigger, otherwise the average of the two tops.'],
  key: 'Split the numbers into a small half and a large half. The median is where they meet.',
  recap: ['Keep two heaps: a max-heap for the small half, a min-heap for the large half.', 'New number: put it in the small half, then move the largest of it to the large half.', 'Large half has more numbers: move its smallest one back.', 'Median: the top of the small half, or the average of both tops when they have equal size.'],
  cx: 'O(log n) time for each insert: at most three pushes and two pops, whatever the size. O(1) for each median, because it reads only the tops. O(n) space.',
  traps: ['Pushing x into the heap with fewer values, or into lo when the sizes are equal, without comparing. After 2, 3, 4 the 4 lands in lo, and the median comes out as 4, not 3.', 'Forgetting to move a value back when hi is bigger. Every number then ends up in hi, lo stays empty, and the median is NaN.', 'Dividing with integer division in other languages. The average of 2 and 3 is 2.5.'],
  follow: 'If all values are between 0 and 100, keep 101 counters and walk them to the middle. For a sliding window median (480), the two heaps also need lazy deletion of values that left the window.',
});
DSA.problem({
  num: 23, anim: 'kmerge',
  full: {
    text: [
      'You get an array of k linked lists. In each list the values are sorted from small to large, and equal values are allowed. A list can also be empty.',
      'Merge all of them into one linked list that holds every node of every list, sorted from small to large. If a value appears several times, it also appears that many times in the result.',
      'Return the head of the merged list. If there are no lists, or if all lists are empty, return an empty list. The examples write each linked list as an array of its values.',
    ],
    input: [['lists', 'ListNode[]', 'the heads of the sorted lists; an empty list is null']],
    output: ['ListNode', 'the head of the merged, sorted list'],
    limits: ['0 ≤ k ≤ 10⁴, where k = lists.length', '0 ≤ length of each list ≤ 500', 'All lists together have at most 10⁴ nodes.', '−10⁴ ≤ value ≤ 10⁴', 'Every list is sorted from small to large.'],
    fits: d => d.ls.length <= 1e4 && d.ls.reduce((t, l) => t + l.length, 0) <= 1e4 && d.ls.every(l => l.length <= 500 && l.every((v, i) => Number.isInteger(v) && Math.abs(v) <= 1e4 && (i === 0 || l[i - 1] <= v))),
    notes: [
      'The three lists have 3 + 3 + 2 = 8 nodes, so the result has 8. The values 1 and 4 appear in two lists, so each of them stands twice in the result.',
      'The lists have different lengths. All 8 values stand in one sorted list. The smallest one, 1, comes from the third list.',
      'The first list is empty and adds nothing. The other two give 1, 3, 5.',
    ],
  },
  ask: 'You get k linked lists, each sorted from small to large. Merge them into one sorted list.',
  signals: ['Many sorted inputs must become one sorted output.', 'At any moment, the next value of the answer is the front of one of the lists.'],
  hints: ['With two lists you compare the two front nodes. With k lists, where can the smallest remaining value be?', 'It is always one of the k front nodes. You need a fast way to find the smallest of k values again and again.', 'Put the front node of every list in a min-heap. Pop the smallest, add it to the answer, and push the node after it.'],
  idea: 'Each list is sorted, so its smallest unused value is its front node. The smallest unused value overall is the smallest of the k front nodes. The heap holds exactly those nodes, so each pop gives the next value of the answer.',
  steps: ['Push the head of every list that is not empty into a min-heap ordered by value.', 'Pop the smallest node and join it behind the last node of the answer. A dummy node in front makes the first join easy.', 'If that node has a next node, push it.', 'Repeat until the heap is empty.'],
  key: 'The next value is always one of the k front nodes. A heap finds the smallest of them.',
  recap: ['Put the first node of every list in a min-heap: skip empty lists.', 'Take the smallest node out: attach it to the result.', 'Put the next node of that list into the heap: if there is one.', 'Repeat: until the heap is empty.'],
  cx: 'O(N log k) time for N nodes in total: each node enters and leaves a heap of at most k nodes once. O(k) space for the heap.',
  traps: ['Pushing every node of every list at the start. That is a plain sort, O(N log N), and ignores that the lists are sorted.', 'Pushing an empty list. Its head is null, and reading the value of null stops the code with an error.', 'Forgetting to move tail to the new node. Each node is then joined to the dummy again, and only the last one is left in the answer.'],
  follow: 'Without a heap: merge the lists in pairs, then merge the results in pairs, until one is left. That is also O(N log k), with O(1) extra space, because a loop only changes the links between the nodes.',
});

// ---- Problems with their own code and animation.
const closestCode = [
  'function kClosest(points, k) {',
  '  const dist = p => p[0] * p[0] + p[1] * p[1];           // squared: no square root needed',
  '  const heap = new Heap((a, b) => dist(b) - dist(a));    // max-heap: farthest on top',
  '  for (const p of points) {',
  '    heap.push(p);',
  '    if (heap.size > k) heap.pop();      // the farthest of k + 1 points is not needed',
  '  }',
  '  const out = [];',
  '  while (heap.size) out.push(heap.pop());',
  '  return out;',
  '}',
];
const dist2 = p => p[0] * p[0] + p[1] * p[1];
// true when no tie decides which k points are the nearest
const oneChoice = d => { const D = d.points.map(dist2).sort((a, b) => a - b); return d.k === D.length || D[d.k - 1] < D[d.k]; };
// Any order is right. The points must come from the input and have the right distances.
const sameClosest = (got, want, d) => {
  if (!Array.isArray(got) || !Array.isArray(want) || got.length !== want.length) return false;
  const pool = d.points.map(p => p.join(','));
  for (const p of got) { if (!Array.isArray(p)) return false; const at = pool.indexOf(p.join(',')); if (at < 0) return false; pool.splice(at, 1); }
  return JSON.stringify(got.map(dist2).sort(byNum)) === JSON.stringify(want.map(dist2).sort(byNum));
};
DSA.problem({
  num: 973,
  full: {
    text: [
      'You get points on a plane, each written as [x, y], and a number k. Return the k points that are nearest to the origin, the point [0, 0].',
      ['The distance is the straight line between a point and the origin: the square root of x² + y².', 'You may return the points in any order.', 'The answer is always clear: a tie never decides which point belongs to the nearest k. Two points inside the answer may be equally far away.', 'The same point can stand in the list more than once. Each one counts.'],
    ],
    input: [['points', 'number[][]', 'the points, each [x, y]'], ['k', 'number', 'how many points to return']],
    output: ['number[][]', 'the k nearest points'],
    limits: ['1 ≤ k ≤ points.length ≤ 10⁴', '−10⁴ ≤ x, y ≤ 10⁴', 'Only one choice of k points is correct, apart from the order.'],
    fits: d => d.k >= 1 && d.k <= d.points.length && d.points.length <= 1e4 && d.points.every(p => p.length === 2 && p.every(v => Number.isInteger(v) && Math.abs(v) <= 1e4)) && oneChoice(d),
    notes: [
      'The values of x² + y² are 18, 5, 26, 4 and 1. The two smallest are 4 and 1, from [−2, 0] and [0, 1].',
      'For [1, 3] the value of x² + y² is 1 + 9 = 10. For [−2, 2] it is 4 + 4 = 8, so this point is nearer.',
      'The values of x² + y² are 8, 2, 16, 9, 1 and 18. The three smallest are 1, 2 and 8, from [1, 0], [−1, 1] and [2, 2].',
    ],
  },
  ask: 'You get points on a plane and a number k. Return the k points nearest to the origin (0, 0), in any order.',
  signals: ['The k smallest or k nearest items are asked, in any order.', 'k can be much smaller than n, so a full sort does more work than needed.'],
  hints: ['You hold k points and one more arrives. Which single point can you throw away safely?', 'It is the farthest of the k + 1 points. So you need fast access to the farthest point you keep, not the nearest.', 'Keep a max-heap ordered by squared distance. Push each point, and pop the top when the heap holds more than k points.'],
  idea: 'The heap always holds the k nearest points seen so far. A popped point has k points that are at least as near, so it is never needed in the answer. The max-heap puts the point to throw away on top.',
  steps: ['Compare points by x² + y². The square root is not needed to compare.', 'Make a max-heap ordered by that squared distance.', 'Push each point.', 'If the heap now holds more than k points, pop the farthest.', 'The points left in the heap are the answer.'],
  key: 'Keep the k nearest points in a max-heap, with the farthest of them on top.',
  recap: ['Measure the distance: x times x plus y times y. The root is not needed.', 'Put each point in the heap: the farthest one is on top.', 'More than k points: take the farthest out.', 'At the end: the points in the heap are the answer.'],
  cx: 'O(n log k) time: each point is pushed once and popped at most once, in a heap of at most k + 1 points. O(k) space for that heap.',
  traps: ['Using a min-heap of size k. It would throw away the nearest point each time. For the k smallest, keep a max-heap.', 'Comparing x + y without squares. A negative value makes the sum small, so [−3, 3] would look nearer than [1, 0].', 'Emptying the heap with a loop from i = 0 while i < heap.size. Each pop makes the size smaller while i grows, so about half of the points stay inside.'],
  follow: 'Quickselect on the squared distance gives O(n) on average. The heap is better when points arrive as a stream, because it never needs all points at once.',
  fn: 'kClosest', uses: ['Heap'], code: closestCode,
  call: (f, d) => f(d.points, d.k),
  same: sameClosest,
  presets: [{ points: [[3, 3], [1, 2], [5, -1], [-2, 0], [0, 1]], k: 2 }, { points: [[1, 3], [-2, 2]], k: 1 }, { points: [[2, 2], [-1, 1], [4, 0], [0, -3], [1, 0], [-3, 3]], k: 3 }],
  gen: () => { for (;;) { const n = 1 + rnd(7), d = { points: Array.from({ length: n }, () => [rnd(9) - 4, rnd(9) - 4]), k: 1 + rnd(n) }; if (oneChoice(d)) return d; } },
  tests: [[{ points: [[1, 3], [-2, 2]], k: 1 }, [[-2, 2]]], [{ points: [[3, 3], [5, -1], [-2, 4]], k: 2 }, [[3, 3], [-2, 4]]], [{ points: [[0, 0]], k: 1 }, [[0, 0]]], [{ points: [[1, 0], [0, 1], [2, 2]], k: 3 }, [[2, 2], [1, 0], [0, 1]]]],
  brute: d => d.points.slice().sort((p, q) => dist2(p) - dist2(q)).slice(0, d.k),
  run(d) {
    const P = d.points, k = d.k, D = P.map(dist2), F = [], s = rec(F), gone = new Set(), C = closestCode;
    const heap = miniHeap((x, y) => D[y] - D[x]);       // holds point indexes
    const name = i => `(${num(P[i][0])}, ${num(P[i][1])})`;
    let cur = -1;
    const cls = i => (i === cur ? 'on' : gone.has(i) ? 'out' : heap.a.includes(i) ? 'sel' : '');
    const show = () => [A('points', P.map((_, i) => name(i)), { cls, ptrs: cur >= 0 && cur < P.length ? [{ n: 'p', i: cur, c: 'p1' }] : [] }), A('squared distance x² + y²', D, { cls }), L(`max-heap: at most ${k} kept, farthest first`, heap.sorted().map(i => `${name(i)} dist ${D[i]}`))];
    s(lineOf(C, 'const heap'), `The heap will keep the ${k} nearest ${k === 1 ? 'point' : 'points'} seen so far. It is a max-heap by squared distance, so the farthest kept point is on top.`, show(), [['k', k]]);
    for (let i = 0; i < P.length; i++) {
      cur = i; heap.push(i);
      s(lineOf(C, 'heap.push(p);'), `Push ${name(i)}. Its squared distance is ${sq(P[i][0])} + ${sq(P[i][1])} = ${D[i]}.`, show(), [['k', k], ['heap size', heap.size]]);
      if (heap.size > k) {
        const top = heap.peek(), right = `${name(top)}, dist ${D[top]}`;
        const ask = { q: `The heap holds ${heap.size} points but k is ${k}. Which point is removed?`, right, wrong: others(right, heap.a.filter(x => D[x] !== D[top]).sort((x, y) => D[x] - D[y]).map(x => `${name(x)}, dist ${D[x]}`), 'No point: the heap may grow') };
        heap.pop(); gone.add(top);
        s(lineOf(C, 'if (heap.size > k)'), `Size ${heap.size + 1} is above k = ${k}. Pop the farthest point ${name(top)}, dist ${D[top]}. ${top === i ? 'The new point itself was the farthest.' : `${plural(k, 'point')} at least as near ${k === 1 ? 'remains' : 'remain'}, so it cannot be in the answer.`}`, show(), [['k', k], ['heap size', heap.size]], { ask });
      } else s(lineOf(C, 'if (heap.size > k)'), `The heap holds ${plural(heap.size, 'point')}. That is not above k = ${k}, so nothing is removed.`, show(), [['k', k], ['heap size', heap.size]]);
    }
    cur = P.length;
    const kept = heap.sorted(), out = [];
    while (heap.size) out.push(P[heap.pop()]);
    s(lineOf(C, 'out.push(heap.pop())'), `All points are read. Empty the heap into out, farthest first: ${out.map(p => `(${num(p[0])}, ${num(p[1])})`).join(', ')}.`, [A('points', P.map((_, i) => name(i)), { cls: i => (kept.includes(i) ? 'hit' : 'out') }), A('squared distance x² + y²', D, { cls: i => (kept.includes(i) ? 'hit' : 'out') }), L('out', out.map(p => `(${num(p[0])}, ${num(p[1])})`))], [['k', k]]);
    s(lineOf(C, 'return out'), `Return the ${k} nearest ${k === 1 ? 'point' : 'points'}: ${out.map(p => `(${num(p[0])}, ${num(p[1])})`).join(', ')}. Any order is accepted.`, [A('points', P.map((_, i) => name(i)), { cls: i => (kept.includes(i) ? 'hit' : 'out') }), A('squared distance x² + y²', D, { cls: i => (kept.includes(i) ? 'hit' : 'out') }), L('out', out.map(p => `(${num(p[0])}, ${num(p[1])})`))], [], { end: true });
    F.res = out; return F;
  },
});

const buildingCode = [
  'function furthestBuilding(heights, bricks, ladders) {',
  '  const heap = new Heap();                 // min-heap: the climbs that use a ladder now',
  '  for (let i = 0; i + 1 < heights.length; i++) {',
  '    const climb = heights[i + 1] - heights[i];',
  '    if (climb <= 0) continue;              // going down or staying level is free',
  '    heap.push(climb);                      // give every climb a ladder first',
  '    if (heap.size > ladders) bricks -= heap.pop();   // too many: smallest climb gets bricks',
  '    if (bricks < 0) return i;              // building i + 1 cannot be reached',
  '  }',
  '  return heights.length - 1;',
  '}',
];
DSA.problem({
  num: 1642,
  full: {
    text: [
      'You stand on building 0 and walk from each building to the next one, from left to right. You have some bricks and some ladders.',
      ['If the next building is lower or has the same height, you can go there for free.', 'If the next building is higher by h, you need h bricks or one ladder. You cannot mix them for one climb.', 'One ladder is enough for any climb, however high.', 'Bricks and ladders are used up. You cannot take them along again.'],
      'You choose at each climb what to use. Return the index of the furthest building you can reach when you choose in the best way. Buildings are counted from 0, and you cannot skip one.',
    ],
    input: [['heights', 'number[]', 'the heights of the buildings from left to right'], ['bricks', 'number', 'how many bricks you have'], ['ladders', 'number', 'how many ladders you have']],
    output: ['number', 'the index of the furthest building you can reach'],
    limits: ['1 ≤ heights.length ≤ 10⁵', '1 ≤ heights[i] ≤ 10⁶', '0 ≤ bricks ≤ 10⁹', '0 ≤ ladders ≤ 10⁵'],
    fits: d => d.heights.length >= 1 && d.heights.length <= 1e5 && d.heights.every(v => Number.isInteger(v) && v >= 1 && v <= 1e6) && d.bricks >= 0 && d.bricks <= 1e9 && d.ladders >= 0 && d.ladders <= 1e5,
    notes: [
      'The climbs are 5, 3 and 5. Use the ladder for the first and 3 bricks for the second. You reach building 4. The next climb needs 5 bricks, and only 2 are left.',
      'The climbs are 4, 1, 6, 1 and 7. Use the two ladders for 6 and 7. The others need 4 + 1 + 1 = 6 bricks, exactly what you have. So you reach the last building.',
      'The first climb is 6. You have only 2 bricks and no ladder, so you stay on building 0.',
    ],
  },
  ask: 'You walk over buildings from left to right. A step down or level is free. A step up of h costs h bricks or one ladder. Given the bricks and ladders you have, return the index of the furthest building you can reach.',
  signals: ['A few free passes exist, and they should go to the most expensive steps.', 'You do not know the later steps yet, so earlier choices must be changeable.'],
  hints: ['A ladder covers a climb of any size. For which climbs is a ladder worth the most?', 'Ladders belong on the biggest climbs seen so far. When a bigger climb arrives, an earlier ladder can be traded for bricks.', 'Keep the climbs that use ladders in a min-heap. When it holds more climbs than ladders, pop the smallest and pay it with bricks.'],
  idea: 'A ladder saves as many bricks as its climb is high, so the best plan puts the ladders on the largest climbs. The heap keeps exactly those, as many as there are ladders. So bricks always pays the smallest possible total. If even that is too much, no plan gets past this climb.',
  steps: ['Make an empty min-heap for the climbs that use a ladder.', 'For each step, compute the climb. Skip it if it is not above 0.', 'Push the climb into the heap.', 'If the heap holds more climbs than ladders, pop the smallest and subtract it from bricks.', 'If bricks is below 0, return the current index.', 'If the loop ends, return the last index.'],
  key: 'Ladders go to the highest climbs. Bricks pay for the rest.',
  recap: ['Walk from building to building: going down costs nothing.', 'Climb: give it a ladder first, and store its height in a min-heap.', 'More climbs than ladders: take the smallest climb out and pay it with bricks.', 'Bricks are below 0: stop. You cannot leave this building.'],
  cx: 'O(n log L) time for n buildings and L ladders: each climb enters a heap of at most L + 1 climbs once. O(L) space for that heap.',
  traps: ['Using bricks first and a ladder only when bricks run out. A ladder may then be spent on a small climb.', 'Using a max-heap. The climb to move from a ladder to bricks is the smallest one, so it must be on top.', 'Returning i + 1 when bricks go below 0. Building i + 1 was not reached, so the answer is i.'],
  follow: 'The mirror version keeps the climbs paid with bricks in a max-heap. When bricks run out, it gives a ladder to the largest of them. Binary search on the answer also works, in O(n log² n).',
  fn: 'furthestBuilding', uses: ['Heap'], code: buildingCode,
  call: (f, d) => f(d.heights, d.bricks, d.ladders),
  presets: [{ heights: [4, 2, 7, 6, 9, 14, 12], bricks: 5, ladders: 1 }, { heights: [1, 5, 6, 12, 13, 20], bricks: 6, ladders: 2 }, { heights: [3, 9, 4, 6], bricks: 2, ladders: 0 }],
  gen: () => ({ heights: R(1 + rnd(8), 1, 9), bricks: rnd(9), ladders: rnd(3) }),
  tests: [[{ heights: [4, 2, 7, 6, 9, 14, 12], bricks: 5, ladders: 1 }, 4], [{ heights: [4, 12, 2, 7, 3, 18, 20, 3, 19], bricks: 10, ladders: 2 }, 7], [{ heights: [14, 3, 19, 3], bricks: 17, ladders: 0 }, 3], [{ heights: [1, 6, 7, 11], bricks: 5, ladders: 1 }, 3], [{ heights: [5], bricks: 0, ladders: 0 }, 0], [{ heights: [1, 2], bricks: 0, ladders: 0 }, 0]],
  // Independent: at every climb try both choices, bricks and a ladder, and keep the better result.
  brute: d => { const h = d.heights, go = (i, b, l) => { if (i === h.length - 1) return i; const c = h[i + 1] - h[i]; if (c <= 0) return go(i + 1, b, l); let best = i; if (b >= c) best = Math.max(best, go(i + 1, b - c, l)); if (l > 0) best = Math.max(best, go(i + 1, b, l - 1)); return best; }; return go(0, d.bricks, d.ladders); },
  run(d) {
    const h = d.heights, n = h.length, ladders = d.ladders, F = [], s = rec(F), heap = miniHeap(), paid = [], C = buildingCode;
    let bricks = d.bricks, at = 0, res = n - 1, stopped = false;
    const show = () => [B('heights', h, { cls: x => (x === at ? 'on' : x === at + 1 && !stopped ? 'r2' : x < at ? 'pre' : ''), ptrs: [{ n: 'i', i: Math.min(at, n - 1), c: 'p1' }] }), L(`min-heap: climbs on a ladder (${plural(ladders, 'ladder')}), smallest first`, heap.sorted()), L('climbs paid with bricks', paid)];
    const vars = extra => [['bricks', bricks], ['ladders', ladders]].concat(extra || []);
    s(lineOf(C, 'const heap'), `Start on building 0 with ${plural(bricks, 'brick')} and ${plural(ladders, 'ladder')}. The heap will hold the climbs that use a ladder, smallest on top.`, show(), vars());
    for (let i = 0; i + 1 < n; i++) {
      at = i;
      const climb = h[i + 1] - h[i];
      s(lineOf(C, 'const climb'), `From building ${i} to ${i + 1}: ${h[i + 1]} − ${h[i]} = ${num(climb)}.`, show(), vars([['climb', climb]]));
      if (climb <= 0) { s(lineOf(C, 'continue;'), `${num(climb)} is not above 0, so this step is free. Move on.`, show(), vars([['climb', climb]])); continue; }
      heap.push(climb);
      s(lineOf(C, 'heap.push(climb)'), `Give the climb of ${climb} a ladder for now: push it into the heap.`, show(), vars([['climb', climb]]));
      if (heap.size > ladders) {
        const small = heap.peek(), big = Math.max(...heap.a), right = `The smallest climb, ${small}`;
        const ask = { q: `The heap holds ${plural(heap.size, 'climb')} but there ${ladders === 1 ? 'is 1 ladder' : `are ${ladders} ladders`}. Which climb is paid with bricks?`, right, wrong: others(right, [climb !== small ? `The newest climb, ${climb}` : right, big !== small && big !== climb ? `The largest climb, ${big}` : right], 'None: one more ladder is used') };
        heap.pop(); bricks -= small; paid.push(small);
        s(lineOf(C, 'bricks -= heap.pop()'), `${plural(heap.size + 1, 'climb')} for ${plural(ladders, 'ladder')}. Pop the smallest climb, ${small}, and pay it with bricks: ${bricks + small} − ${small} = ${num(bricks)}.`, show(), vars([['climb', climb]]), { ask });
      } else s(lineOf(C, 'bricks -= heap.pop()'), `${plural(heap.size, 'climb')} in the heap and ${plural(ladders, 'ladder')}: each of these climbs can have its own ladder. No bricks are needed.`, show(), vars([['climb', climb]]));
      if (bricks < 0) { res = i; stopped = true; s(lineOf(C, 'return i;'), `bricks is ${num(bricks)}, below 0. Even the best plan cannot pay for building ${i + 1}. Return ${i}.`, show(), vars(), { end: true }); break; }
    }
    if (!stopped) { at = n - 1; s(lineOf(C, 'return heights.length - 1'), n === 1 ? 'There is only one building, so the answer is index 0.' : `Every step was paid for. Return the last index, ${n - 1}.`, show(), vars(), { end: true }); }
    F.res = res; return F;
  },
});

const scoreCode = [
  'function maxScore(nums1, nums2, k) {',
  '  const order = nums1.map((_, i) => i);',
  '  order.sort((a, b) => nums2[b] - nums2[a]);    // indexes, biggest nums2 first',
  '  const heap = new Heap();                      // min-heap of the nums1 values we keep',
  '  let sum = 0, best = 0;',
  '  for (const i of order) {                      // nums2[i] is the smallest nums2 so far',
  '    heap.push(nums1[i]);',
  '    sum += nums1[i];',
  '    if (heap.size > k) sum -= heap.pop();       // drop the smallest nums1 value',
  '    if (heap.size === k) best = Math.max(best, sum * nums2[i]);',
  '  }',
  '  return best;',
  '}',
];
DSA.problem({
  num: 2542,
  full: {
    text: [
      'You get two arrays, nums1 and nums2, of the same length, and a number k. Choose exactly k different indexes. The same indexes are used for both arrays.',
      ['Add up the values of nums1 at the chosen indexes.', 'Find the smallest value of nums2 at the chosen indexes.', 'The score is the sum times this smallest value.'],
      'Return the largest score that any choice of k indexes can give. The indexes need not stand next to each other.',
    ],
    input: [['nums1', 'number[]', 'the values that are added up'], ['nums2', 'number[]', 'the values whose minimum is the factor'], ['k', 'number', 'how many indexes to choose']],
    output: ['number', 'the largest possible score'],
    limits: ['1 ≤ k ≤ n ≤ 10⁵, where n = nums1.length = nums2.length', '0 ≤ nums1[i], nums2[i] ≤ 10⁵'],
    fits: d => d.k >= 1 && d.k <= d.nums1.length && d.nums1.length <= 1e5 && d.nums1.length === d.nums2.length && d.nums1.concat(d.nums2).every(v => Number.isInteger(v) && v >= 0 && v <= 1e5),
    notes: [
      'Choose the indexes 0, 2 and 3. The sum is 1 + 3 + 2 = 6, the smallest nums2 value is 2, and 6 × 2 = 12. With index 1, the smallest value is 1 and the sum is at most 8.',
      'With k = 1 the score is nums1[i] × nums2[i]. Index 2 gives 3 × 10 = 30, more than 4 × 7 = 28 at index 0.',
      'The indexes 0 and 2 give (2 + 14) × 11 = 176. The two largest nums1 values, 14 and 12, give only 26 × 6 = 156.',
    ],
  },
  ask: 'Two arrays have the same length. Choose k indexes. The score is the sum of the chosen nums1 values times the smallest chosen nums2 value. Return the largest score.',
  signals: ['The score is a sum times a minimum, taken over the same chosen items.', 'Fixing the minimum turns the rest into "take the k largest", which is a heap of size k.'],
  hints: ['Two things change at once, the sum and the minimum. What if you fix which index gives the minimum?', 'Sort the indexes by nums2 from large to small. Then the current index always has the smallest nums2 among those read so far.', 'Read in that order. Keep the k largest nums1 values so far in a min-heap, with their sum. With k values, try sum times the current nums2.'],
  idea: 'Take each index as the one with the smallest nums2. The other k − 1 indexes must have nums2 at least as large, so they come earlier in the sorted order. Among those, the largest nums1 values give the best sum. The heap keeps them. Sometimes it drops the current index itself. The kept indexes all have a nums2 at least as large, so this score is never too high.',
  steps: ['Sort the indexes by nums2, largest first.', 'For each index in that order, push its nums1 value into a min-heap and add it to sum.', 'If the heap holds more than k values, pop the smallest and subtract it from sum.', 'If the heap holds exactly k values, compare sum × nums2 of the current index with best.', 'Return best.'],
  key: 'Go from the largest multiplier down and keep the k largest numbers in a min-heap.',
  recap: ['Sort the pairs by the second array: largest first. The current one is then the smallest multiplier so far.', 'Put its number from the first array in a min-heap: add it to the sum too.', 'More than k numbers: take the smallest out and subtract it.', 'Exactly k numbers: sum times the current multiplier. Keep the best.'],
  cx: 'O(n log n) time: the sort costs this, and each heap step costs only O(log k). O(n) space: the list of sorted indexes, and the heap with about k values.',
  traps: ['Sorting each array on its own. The two values of one index must stay together, so sort the indexes.', 'Scoring before the heap holds k values. A choice of fewer than k indexes is not allowed.', 'Sorting nums2 from small to large. The current nums2 is then the largest so far, not the smallest. Example 3 gives 338 and not 176.'],
  follow: 'The same pattern solves 1383 Maximum Performance of a Team: sort by efficiency from large to small and keep the k largest speeds in a min-heap.',
  fn: 'maxScore', uses: ['Heap'], code: scoreCode,
  call: (f, d) => f(d.nums1, d.nums2, d.k),
  presets: [{ nums1: [1, 3, 3, 2], nums2: [2, 1, 3, 4], k: 3 }, { nums1: [4, 2, 3, 1, 1], nums2: [7, 5, 10, 9, 6], k: 1 }, { nums1: [2, 1, 14, 12], nums2: [11, 7, 13, 6], k: 2 }],
  gen: () => { const n = 1 + rnd(7); return { nums1: R(n, 0, 9), nums2: R(n, 0, 9), k: 1 + rnd(n) }; },
  tests: [[{ nums1: [1, 3, 3, 2], nums2: [2, 1, 3, 4], k: 3 }, 12], [{ nums1: [4, 2, 3, 1, 1], nums2: [7, 5, 10, 9, 6], k: 1 }, 30], [{ nums1: [5], nums2: [3], k: 1 }, 15], [{ nums1: [2, 1, 14, 12], nums2: [11, 7, 13, 6], k: 3 }, 168]],
  // Independent: try every set of exactly k indexes.
  brute: d => { const n = d.nums1.length; let best = 0; for (let m = 1; m < (1 << n); m++) { let cnt = 0, sum = 0, low = Infinity; for (let i = 0; i < n; i++) if (m >> i & 1) { cnt++; sum += d.nums1[i]; low = Math.min(low, d.nums2[i]); } if (cnt === d.k) best = Math.max(best, sum * low); } return best; },
  run(d) {
    const a = d.nums1, b = d.nums2, k = d.k, F = [], s = rec(F), C = scoreCode, dropped = new Set();
    const heap = miniHeap((x, y) => a[x] - a[y]);       // holds indexes, ordered by nums1
    const order = a.map((_, i) => i);
    order.sort((x, y) => b[y] - b[x]);
    let pos = -1, sum = 0, best = 0, sorted = false;
    const cols = () => (sorted ? order : a.map((_, i) => i));
    const cc = (i, p) => (p === pos ? 'on' : dropped.has(i) ? 'out' : heap.a.includes(i) ? 'sel' : '');
    const show = () => { const c = cols(); return [G(sorted ? 'indexes sorted by nums2, biggest first' : 'the input', [c.map((i, p) => ({ v: i, c: cc(i, p) })), c.map((i, p) => ({ v: a[i], c: cc(i, p) })), c.map((i, p) => ({ v: b[i], c: cc(i, p) }))], { rh: ['index i', 'nums1[i]', 'nums2[i]'] }), L(`min-heap of kept nums1 values (at most ${k}), smallest first`, heap.sorted().map(i => a[i]))]; };
    const vars = extra => [['k', k], ['sum', sum], ['best', best]].concat(extra || []);
    s(lineOf(C, 'const order'), `Choose ${k} ${k === 1 ? 'index' : 'indexes'}. The score is the sum of their nums1 values times their smallest nums2 value. order starts as the list of all indexes.`, show(), [['k', k]]);
    sorted = true;
    s(lineOf(C, 'order.sort'), `Sort the indexes by nums2, biggest first: [${order.join(', ')}]. Reading in this order, the current index always has the smallest nums2 so far.`, show(), [['k', k]]);
    s(lineOf(C, 'let sum = 0'), 'The heap is empty. sum is the total of the values in the heap, and best is the best score so far.', show(), vars());
    for (let p = 0; p < order.length; p++) {
      const i = order[p]; pos = p;
      heap.push(i); sum += a[i];
      s(lineOf(C, 'sum += nums1[i]'), `Index ${i}: nums1 = ${a[i]}, nums2 = ${b[i]}. Push ${a[i]} into the heap and add it: sum = ${sum}.`, show(), vars());
      if (heap.size > k) {
        const top = heap.peek(), right = `${a[top]}, the smallest`, big = Math.max(...heap.a.map(x => a[x]));
        const ask = { q: `The heap holds ${heap.size} values but k is ${k}. Which nums1 value leaves?`, right, wrong: others(right, [big !== a[top] ? `${big}, the largest` : right, a[i] !== a[top] && a[i] !== big ? `${a[i]}, the newest` : right], 'None: the heap may grow') };
        heap.pop(); sum -= a[top]; dropped.add(top);
        s(lineOf(C, 'sum -= heap.pop()'), `Size ${heap.size + 1} is above k = ${k}. Pop the smallest value, ${a[top]}${top === i ? ', which is the one just pushed' : ` (index ${top})`}: sum = ${sum + a[top]} − ${a[top]} = ${sum}.`, show(), vars(), { ask });
      }
      if (heap.size === k) {
        const score = sum * b[i], better = score > best, self = dropped.has(i);
        const ask = p < 5 ? { ask: { q: `sum is ${sum} and nums2 of index ${i} is ${b[i]}. best is ${best}. What is best after the update?`, right: String(Math.max(best, score)), wrong: others(String(Math.max(best, score)), [String(better ? best : score), String(sum + b[i]), String(best + score)], String(Math.max(best, score) + 1)) } } : {};
        if (better) best = score;
        s(lineOf(C, 'best = Math.max'), `The heap holds exactly ${k}. ${self ? `Index ${i} itself was popped, so the real minimum is at least ${b[i]}` : `Score with nums2 = ${b[i]} as the minimum`}: ${sum} × ${b[i]} = ${score}. ${better ? `That beats the old best, so best = ${best}.` : `Not above best = ${best}.`}`, show(), vars([['score', score]]), ask);
      } else s(lineOf(C, 'best = Math.max'), `The heap holds ${plural(heap.size, 'value')}, fewer than k = ${k}. No score yet.`, show(), vars());
    }
    pos = -1;
    s(lineOf(C, 'return best'), `Every index was tried as the one with the smallest nums2. The largest score is ${best}.`, show(), vars(), { end: true });
    F.res = best; return F;
  },
});

const twitterCode = [
  'class Twitter {',
  '  constructor() {',
  '    this.time = 0;',
  '    this.tweets = new Map();       // user -> list of [time, tweetId], oldest first',
  '    this.follows = new Map();      // user -> set of the users they follow',
  '  }',
  '  postTweet(userId, tweetId) {',
  '    if (!this.tweets.has(userId)) this.tweets.set(userId, []);',
  '    this.tweets.get(userId).push([this.time++, tweetId]);',
  '  }',
  '  getNewsFeed(userId) {',
  '    const heap = new Heap((a, b) => b[0] - a[0]);          // newest tweet on top',
  '    const users = new Set(this.follows.get(userId) || []).add(userId);',
  '    for (const u of users) {                               // one sorted list per user',
  '      const list = this.tweets.get(u) || [];',
  '      if (list.length) heap.push([...list[list.length - 1], u, list.length - 1]);',
  '    }',
  '    const feed = [];',
  '    while (heap.size && feed.length < 10) {',
  '      const [, tweetId, u, at] = heap.pop();               // newest tweet not used yet',
  '      feed.push(tweetId);',
  '      if (at > 0) heap.push([...this.tweets.get(u)[at - 1], u, at - 1]);   // next older one',
  '    }',
  '    return feed;',
  '  }',
  '  follow(followerId, followeeId) {',
  '    if (!this.follows.has(followerId)) this.follows.set(followerId, new Set());',
  '    this.follows.get(followerId).add(followeeId);',
  '  }',
  '  unfollow(followerId, followeeId) {',
  '    if (this.follows.has(followerId)) this.follows.get(followerId).delete(followeeId);',
  '  }',
  '}',
];
const tweetOps = n => ({ init: [], ops: Array.from({ length: n }, (_, i) => ['postTweet', 1, 100 + i]).concat([['getNewsFeed', 1]]) });
DSA.problem({
  num: 355,
  full: {
    text: [
      'Write a class for a very small version of Twitter. Users have numbers. They can post tweets, follow other users and stop following them. Every tweet has its own id.',
      'The news feed of a user shows tweets of that user and of all users that this user follows at that moment. It shows the newest tweets first, and never more than 10. A later call of postTweet always makes a newer tweet.',
      'A user does not have to be created first. A user who has never posted or followed anyone has an empty feed.',
    ],
    methods: [
      ['Twitter()', 'makes the object, with no tweets and no one following anyone'],
      ['postTweet(userId, tweetId)', 'the user posts a new tweet with this id; it returns nothing'],
      ['getNewsFeed(userId)', 'returns the ids of the newest tweets in the feed of this user: at most 10, newest first'],
      ['follow(followerId, followeeId)', 'the first user now follows the second; if this was already so, nothing changes'],
      ['unfollow(followerId, followeeId)', 'the first user stops following the second; if there was nothing to stop, nothing changes'],
    ],
    limits: ['1 ≤ userId, followerId, followeeId ≤ 500', '0 ≤ tweetId ≤ 10⁴, and no id is used twice', 'A user never follows or unfollows themselves.', 'At most 3 × 10⁴ calls in all.'],
    fits: d => { const ids = d.ops.filter(o => o[0] === 'postTweet').map(o => o[2]), user = u => Number.isInteger(u) && u >= 1 && u <= 500; return d.init.length === 0 && d.ops.length <= 3e4 && new Set(ids).size === ids.length && ids.every(t => t >= 0 && t <= 1e4) && d.ops.every(o => user(o[1]) && (!/follow/.test(o[0]) || (user(o[2]) && o[1] !== o[2]))); },
    notes: [
      'User 1 follows user 2, so the first feed holds the tweets of both, newest first: 7, 6, 5. After unfollow, tweet 6 is gone from the feed. The new tweet 9 stands at the front.',
      'User 3 follows users 1 and 2 and also posted tweet 13. So all five tweets are in the feed. User 2 follows nobody and sees only 14 and 12.',
      'At the first call user 2 has not posted anything, so the feed is empty. After tweet 8, user 1 sees it, because user 1 follows user 2.',
    ],
  },
  ask: 'Design a small Twitter. Users post tweets, follow and unfollow other users. The news feed of a user returns the 10 newest tweet ids from that user and the users they follow, newest first.',
  signals: ['Each user has a list of tweets that is already sorted by time.', 'The feed needs only the 10 newest items across several sorted lists.'],
  hints: ['The tweets of one user are already in time order. How many such lists does one feed read from?', 'One list for the user and one for each followed user. The newest tweet overall is the last tweet of one of these lists.', 'Push the newest tweet of each list into a max-heap by time. Pop one, add it to the feed, and push the next older tweet of the same user. Stop at 10.'],
  idea: 'Every list is sorted by time, so its newest unused tweet is at its end. The newest unused tweet overall is the newest among those list ends. The heap holds exactly those, so each pop gives the next tweet of the feed.',
  steps: ['Keep a counter as the clock. Store each tweet as a pair of time and id in the list of its user.', 'Store for each user the set of users they follow.', 'For a feed, collect the user and the followed users.', 'Push the newest tweet of each of them into a max-heap ordered by time, with the user and the position in the list.', 'Pop a tweet, add its id to the feed, and push the tweet just before it from the same list.', 'Stop when the feed has 10 ids or the heap is empty.'],
  key: 'Each user has a list sorted by time. The feed takes the newest tweet of all lists again and again.',
  recap: ['Store tweets per user: with a clock number that always grows.', 'Store who follows whom: a set for each user.', 'Feed: put the newest tweet of the user and of each followed user in a max-heap.', 'Take the newest one out: then put in the tweet before it from the same user.', 'Stop: after 10 tweets or when the heap is empty.'],
  cx: 'Post, follow and unfollow are O(1). A feed is O(f log f) for f followed users: f pushes, then at most 10 pops with one push each. Space grows with the stored tweets and follows.',
  traps: ['Leaving the user out of their own feed. Add the user to the set of lists.', 'Collecting all tweets of all followed users and sorting them. That grows with every tweet ever posted.', 'Ordering by tweet id. Ids say nothing about time, so keep your own counter.', 'Calling unfollow for a user who has never followed anyone. This user has no set yet, so delete crashes. Check that the set exists first.'],
  follow: 'How would it scale? Keep only the 10 newest tweets per user, since no feed needs more. Real systems also build feeds at post time for users with few followers.',
  fn: 'Twitter', uses: ['Heap'], code: twitterCode,
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['postTweet', 1, 5], ['postTweet', 2, 6], ['postTweet', 1, 7], ['follow', 1, 2], ['getNewsFeed', 1], ['unfollow', 1, 2], ['postTweet', 1, 9], ['getNewsFeed', 1]] },
    { init: [], ops: [['postTweet', 1, 11], ['postTweet', 2, 12], ['postTweet', 3, 13], ['postTweet', 2, 14], ['postTweet', 1, 15], ['follow', 3, 1], ['follow', 3, 2], ['getNewsFeed', 3], ['getNewsFeed', 2]] },
    { init: [], ops: [['follow', 1, 2], ['getNewsFeed', 1], ['postTweet', 2, 8], ['getNewsFeed', 1]] },
  ],
  gen: () => { const n = 3 + rnd(6), ops = []; let id = 10; for (let x = 0; x < n; x++) { const r = Math.random(), a = 1 + rnd(3), c = Math.random() < 0.5 ? a % 3 + 1 : (a + 1) % 3 + 1; ops.push(r < 0.45 ? ['postTweet', a, id++] : r < 0.7 ? ['follow', a, c] : r < 0.8 ? ['unfollow', a, c] : ['getNewsFeed', a]); } ops.push(['getNewsFeed', 1 + rnd(3)]); return { init: [], ops }; },
  tests: [
    [{ init: [], ops: [['getNewsFeed', 1]] }, [[]]],
    [{ init: [], ops: [['postTweet', 1, 5], ['getNewsFeed', 1], ['follow', 1, 2], ['postTweet', 2, 6], ['getNewsFeed', 1], ['unfollow', 1, 2], ['getNewsFeed', 1]] }, [null, [5], null, null, [6, 5], null, [5]]],
    [tweetOps(12), [null, null, null, null, null, null, null, null, null, null, null, null, [111, 110, 109, 108, 107, 106, 105, 104, 103, 102]]],
    [{ init: [], ops: Array.from({ length: 12 }, (_, i) => ['postTweet', 1 + i % 2, 200 + i]).concat([['follow', 1, 2], ['getNewsFeed', 1], ['getNewsFeed', 2]]) }, [null, null, null, null, null, null, null, null, null, null, null, null, null, [211, 210, 209, 208, 207, 206, 205, 204, 203, 202], [211, 209, 207, 205, 203, 201]]],
    [{ init: [], ops: [['unfollow', 1, 2], ['postTweet', 2, 9], ['postTweet', 1, 3], ['follow', 2, 1], ['follow', 2, 1], ['getNewsFeed', 2], ['getNewsFeed', 1]] }, [null, null, null, null, null, [3, 9], [3]]],
  ],
  // Independent: one log of all tweets and a flat list of follow pairs. A feed scans the log from the newest end.
  brute: d => { const log = [], pairs = []; return d.ops.map(([m, x, y]) => { if (m === 'postTweet') { log.push([x, y]); return null; } if (m === 'follow') { if (!pairs.includes(x + '>' + y)) pairs.push(x + '>' + y); return null; } if (m === 'unfollow') { const at = pairs.indexOf(x + '>' + y); if (at >= 0) pairs.splice(at, 1); return null; } const feed = []; for (let i = log.length - 1; i >= 0 && feed.length < 10; i--) if (log[i][0] === x || pairs.includes(x + '>' + log[i][0])) feed.push(log[i][1]); return feed; }); },
  run(d) {
    const ops = d.ops, F = [], s = rec(F), C = twitterCode, tweets = new Map(), follows = new Map(), res = [];
    const short = { postTweet: 'post', getNewsFeed: 'feed', follow: 'follow', unfollow: 'unfollow' };
    const ids = [...new Set(ops.flatMap(o => (o[0] === 'postTweet' ? [o[1]] : o.slice(1))))].sort(byNum);
    let time = 0, now = -1, heap = null, feed = null, asked = 0;
    const show = () => [
      A('operations', ops.map(o => `${short[o[0]]}(${o.slice(1).join(', ')})`), { cls: i => (i === now ? 'on' : i < now ? 'pre' : ''), ptrs: now >= 0 ? [{ n: 'now', i: now, c: 'p1' }] : [] }),
      G('what the class stores', ids.map(u => [{ v: 'user ' + u, c: '' }, { v: follows.has(u) && follows.get(u).size ? [...follows.get(u)].join(', ') : '–', c: '' }, { v: (tweets.get(u) || []).map(t => `${t[1]} (t${t[0]})`).join(', ') || '–', c: '' }]), { ch: ['user', 'follows', 'tweets, oldest first: id (time)'] }),
    ].concat(heap ? [L('heap: one tweet per user, newest first', heap.sorted().map(e => `tweet ${e[1]} (t${e[0]}, user ${e[2]})`)), L('feed', feed)] : [], [L('results so far', res.map(r => (r === null ? 'null' : `[${r.join(', ')}]`)))]);
    const vars = () => [['time', time]];
    // The last frame of the last operation ends the animation.
    const fin = (line, note, last) => s(line, last ? `${note} All operations are done.` : note, show(), vars(), last ? { end: true } : {});
    s(lineOf(C, 'this.follows = new Map()'), 'An empty Twitter. time is a counter that stamps each tweet. Each user gets a list of tweets and a set of followed users.', show(), vars());
    ops.forEach((op, x) => {
      const [m, u, v] = op, last = x === ops.length - 1;
      now = x;
      if (m === 'postTweet') {
        if (!tweets.has(u)) tweets.set(u, []);
        tweets.get(u).push([time++, v]); res.push(null);
        fin(lineOf(C, 'push([this.time++, tweetId])'), `User ${u} posts tweet ${v}. It is stored at the end of the list of user ${u} with time ${time - 1}. The clock moves to ${time}.`, last);
      } else if (m === 'follow') {
        if (!follows.has(u)) follows.set(u, new Set());
        follows.get(u).add(v); res.push(null);
        fin(lineOf(C, 'add(followeeId)'), `User ${u} now follows user ${v}. The set of user ${u} is [${[...follows.get(u)].join(', ')}].`, last);
      } else if (m === 'unfollow') {
        const had = follows.has(u) && follows.get(u).has(v);
        if (had) follows.get(u).delete(v);
        res.push(null);
        fin(lineOf(C, 'delete(followeeId)'), had ? `User ${u} stops following user ${v}. Tweets of user ${v} no longer reach this feed.` : `User ${u} was not following user ${v}, so nothing changes.`, last);
      } else {
        heap = miniHeap((p, q) => q[0] - p[0]); feed = [];
        const users = new Set(follows.get(u) || []).add(u), fl = [...users].filter(w => w !== u);
        s(lineOf(C, 'const users'), `Feed for user ${u}. It reads the tweets of user ${u}${fl.length ? ` and of the followed ${fl.length === 1 ? 'user' : 'users'} ${fl.join(', ')}` : ' only, because nobody is followed'}. That is ${plural(users.size, 'sorted list')}.`, show(), vars());
        for (const w of users) {
          const list = tweets.get(w) || [];
          if (list.length) { heap.push([...list[list.length - 1], w, list.length - 1]); s(lineOf(C, 'if (list.length) heap.push'), `The newest tweet of user ${w} is ${list[list.length - 1][1]}, posted at time ${list[list.length - 1][0]}. Push it. ${list.length > 1 ? `Older tweets of user ${w} wait.` : `User ${w} has no other tweet.`}`, show(), vars()); }
          else s(lineOf(C, 'if (list.length) heap.push'), `User ${w} has no tweets, so nothing is pushed for this list.`, show(), vars());
        }
        while (heap.size && feed.length < 10) {
          const top = heap.peek(), right = `Tweet ${top[1]}, time ${top[0]}`;
          const ask = heap.size > 1 && asked < 4 ? { ask: { q: `The heap holds ${plural(heap.size, 'tweet')}. Which one goes into the feed next?`, right, wrong: others(right, heap.a.filter(e => e !== top).map(e => `Tweet ${e[1]}, time ${e[0]}`), 'None') } } : {};
          if (ask.ask) asked++;
          const [t, id, w, at] = heap.pop();
          feed.push(id);
          s(lineOf(C, 'feed.push(tweetId)'), `Pop the newest tweet in the heap: tweet ${id} of user ${w}, time ${t}. The feed is now [${feed.join(', ')}].`, show(), vars(), ask);
          if (at > 0) { const older = tweets.get(w)[at - 1]; heap.push([...older, w, at - 1]); s(lineOf(C, 'if (at > 0) heap.push'), `User ${w} has an older tweet, ${older[1]} at time ${older[0]}. It joins the heap as the new end of that list.`, show(), vars()); }
          else s(lineOf(C, 'if (at > 0) heap.push'), `Tweet ${id} was the oldest tweet of user ${w}. That list is finished, so nothing is pushed.`, show(), vars());
        }
        res.push(feed.slice());
        const why = feed.length >= 10 ? 'The feed has 10 tweets, so the loop stops.' : feed.length ? 'The heap is empty, so every list is used up.' : 'The heap is empty: there are no tweets to show.';
        fin(lineOf(C, 'return feed'), `${why} Return [${feed.join(', ')}].`, last);
        heap = null; feed = null;
      }
    });
    F.res = res; return F;
  },
});

const pairsCode = [
  'function kSmallestPairs(nums1, nums2, k) {',
  '  const heap = new Heap((a, b) => a[0] - b[0]);      // [sum, i, j], smallest sum on top',
  '  for (let i = 0; i < nums1.length && i < k; i++) {',
  '    heap.push([nums1[i] + nums2[0], i, 0]);          // row i starts at its first pair',
  '  }',
  '  const out = [];',
  '  while (heap.size && out.length < k) {',
  '    const [, i, j] = heap.pop();                     // smallest sum not used yet',
  '    out.push([nums1[i], nums2[j]]);',
  '    if (j + 1 < nums2.length) heap.push([nums1[i] + nums2[j + 1], i, j + 1]);   // next pair',
  '  }',
  '  return out;',
  '}',
];
// Pairs with equal sums can replace each other, so compare the sums and check that each pair really exists.
const samePairs = (got, want, d) => {
  if (!Array.isArray(got) || !Array.isArray(want) || got.length !== want.length) return false;
  const left = {};
  for (const u of d.nums1) for (const v of d.nums2) left[u + ',' + v] = (left[u + ',' + v] || 0) + 1;
  for (const p of got) { if (!Array.isArray(p) || p.length !== 2 || !left[p.join(',')]) return false; left[p.join(',')]--; }
  const sums = list => JSON.stringify(list.map(p => p[0] + p[1]));   // the task asks for the smallest sum first
  return sums(got) === sums(want);
};
DSA.problem({
  num: 373,
  full: {
    text: [
      'You get two arrays, nums1 and nums2. Both are sorted from small to large. A pair [u, v] takes one value u from nums1 and one value v from nums2. Its sum is u + v.',
      ['Every place of nums1 can be combined with every place of nums2. A value may be used in many pairs.', 'If an array holds a value twice, both places count. So the result can hold two pairs that look the same.'],
      'Return the k pairs with the smallest sums, beginning with the smallest sum. Pairs with equal sums may stand in any order. If equal sums compete for the last places, any choice among them is right.',
    ],
    input: [['nums1', 'number[]', 'the first sorted array'], ['nums2', 'number[]', 'the second sorted array'], ['k', 'number', 'how many pairs to return']],
    output: ['number[][]', 'the k pairs, each [value from nums1, value from nums2]'],
    limits: ['1 ≤ nums1.length, nums2.length ≤ 10⁵', '−10⁹ ≤ nums1[i], nums2[i] ≤ 10⁹', 'Both arrays are sorted from small to large; equal values are allowed.', '1 ≤ k ≤ 10⁴, and k ≤ nums1.length × nums2.length'],
    fits: d => [d.nums1, d.nums2].every(a => a.length >= 1 && a.length <= 1e5 && a.every((v, i) => Number.isInteger(v) && Math.abs(v) <= 1e9 && (i === 0 || a[i - 1] <= v))) && d.k >= 1 && d.k <= 1e4 && d.k <= d.nums1.length * d.nums2.length,
    notes: [
      'The sums of the five pairs are 2, 3, 4, 5 and 5. The next smallest sum is 6, from [1, 5], so it is not needed.',
      'The three pairs with 1 have the sums 3, 5 and 7. The next smallest sum is 7 + 2 = 9.',
      'nums1 holds the value 1 twice, so [1, 1] appears twice with sum 2. The third pair has sum 3. [2, 1] also has sum 3 and would be right too.',
    ],
  },
  ask: 'Two arrays are sorted from small to large. A pair takes one value from each array. Return the k pairs with the smallest sums.',
  signals: ['Both inputs are sorted, and only the k smallest of n × m combinations are needed.', 'Each value of the first array gives its own sorted row of pairs.'],
  hints: ['Fix one value of nums1 and pair it with every value of nums2 in order. What can you say about those sums?', 'They only grow. So each value of nums1 gives a sorted row, and the task is to merge these rows and stop after k pairs.', 'Push the first pair of each row into a min-heap by sum. Pop the smallest, add it to the answer, and push the next pair of the same row.'],
  idea: 'Row i is nums1[i] paired with nums2 in order, so its sums only grow. The smallest unused pair overall is the first unused pair of some row. The heap holds one such pair per started row, so each pop is the next smallest pair. The first k rows are enough: their first pairs are already k sums that are no larger than any sum in a later row.',
  steps: ['Push the pair of nums1[i] and nums2[0] for the first k values of nums1, each with its sum and its two indexes.', 'Pop the entry with the smallest sum and add its pair to the answer.', 'If the row has a next pair, the same i with j + 1, push it.', 'Stop after k pairs or when the heap is empty.'],
  key: 'Every number of the first array makes one sorted row of pairs. Take the smallest front each time.',
  recap: ['Start each row: pair each of the first k numbers with the smallest number of the second array.', 'Put these pairs in a min-heap: ordered by their sum.', 'Take the smallest pair out: save it.', 'Put in the next pair of that row: same first number, next second number. Stop after k pairs.'],
  cx: 'O(k log min(k, n)) time for n values in nums1: at most k pops, each with at most one push. The heap holds at most one pair per started row. O(min(k, n)) space for that heap.',
  traps: ['Building all pairs and sorting them. With 100,000 values in each array that is 10 billion pairs.', 'Pushing both the pair to the right and the pair below after each pop. The same pair then enters twice unless you keep a visited set.', 'Starting k rows without checking the length of nums1. With [1], [1, 2] and k = 2 there is no row 1. Its sum is NaN, and the answer holds the pair [undefined, 1].'],
  follow: 'The same idea finds the k-th smallest value in a sorted matrix (378). Each matrix row is a sorted list, and the heap merges them.',
  fn: 'kSmallestPairs', uses: ['Heap'], code: pairsCode,
  call: (f, d) => f(d.nums1, d.nums2, d.k),
  same: samePairs,
  presets: [{ nums1: [1, 2, 4], nums2: [1, 3, 5, 9], k: 5 }, { nums1: [1, 7, 11], nums2: [2, 4, 6], k: 4 }, { nums1: [1, 1, 2], nums2: [1, 2], k: 3 }],
  gen: () => { const n = 1 + rnd(4), m = 1 + rnd(4); return { nums1: R(n, 0, 9).sort(byNum), nums2: R(m, 0, 9).sort(byNum), k: 1 + rnd(Math.min(n * m, 7)) }; },
  tests: [[{ nums1: [1, 7, 11], nums2: [2, 4, 6], k: 3 }, [[1, 2], [1, 4], [1, 6]]], [{ nums1: [1, 1, 2], nums2: [1, 2, 3], k: 2 }, [[1, 1], [1, 1]]], [{ nums1: [5], nums2: [8], k: 1 }, [[5, 8]]], [{ nums1: [1, 2], nums2: [3], k: 2 }, [[1, 3], [2, 3]]], [{ nums1: [1, 2, 3], nums2: [1, 10], k: 4 }, [[1, 1], [2, 1], [3, 1], [1, 10]]]],
  // Independent: build every pair, sort all of them by sum, keep the first k.
  brute: d => { const all = []; for (const u of d.nums1) for (const v of d.nums2) all.push([u, v]); return all.sort((p, q) => p[0] + p[1] - q[0] - q[1]).slice(0, d.k); },
  run(d) {
    const a = d.nums1, b = d.nums2, k = d.k, F = [], s = rec(F), C = pairsCode, heap = miniHeap((p, q) => p[0] - q[0]), out = [], used = new Set();
    let hot = '';
    const key = (i, j) => i + ',' + j, pr = (i, j) => `(${a[i]}, ${b[j]})`;
    const show = () => { const inHeap = new Set(heap.a.map(e => key(e[1], e[2]))); return [G('sum of each pair: one row per nums1 value, one column per nums2 value', a.map((u, i) => b.map((v, j) => ({ v: u + v, c: key(i, j) === hot ? 'on' : used.has(key(i, j)) ? 'hit' : inHeap.has(key(i, j)) ? 'sel' : '' }))), { rh: a.map((u, i) => `row ${i}: ${u}`), ch: b.map(String) }), L('min-heap: one waiting pair per row, smallest sum first', heap.sorted().map(e => `${pr(e[1], e[2])} sum ${e[0]}`)), L('out', out.map(p => `(${num(p[0])}, ${num(p[1])})`))]; };
    const vars = extra => [['k', k], ['pairs found', out.length]].concat(extra || []);
    s(lineOf(C, 'const heap'), `Each nums1 value makes a row of pairs, and the sums in a row only grow. So the ${k} smallest ${k === 1 ? 'pair comes' : 'pairs come'} from merging sorted rows with a min-heap.`, show(), vars());
    const rows = Math.min(a.length, k);
    for (let i = 0; i < rows; i++) {
      heap.push([a[i] + b[0], i, 0]); hot = key(i, 0);
      s(lineOf(C, 'heap.push([nums1[i] + nums2[0]'), `Row ${i} starts with its first pair ${pr(i, 0)}, sum ${a[i] + b[0]}. Push it.${i === rows - 1 && rows < a.length ? ` Only ${plural(k, 'row')} can matter for k = ${k}, so the other rows are skipped.` : ''}`, show(), vars([['i', i]]));
    }
    hot = '';
    while (heap.size && out.length < k) {
      const top = heap.peek(), right = `${pr(top[1], top[2])}, sum ${top[0]}`;
      const ask = out.length < 4 ? { ask: { q: `The heap holds ${plural(heap.size, 'pair')}. Which pair is taken next?`, right, wrong: others(right, heap.sorted().filter(e => e[0] !== top[0]).map(e => `${pr(e[1], e[2])}, sum ${e[0]}`), 'No pair: the loop stops') } } : {};
      const [sum, i, j] = heap.pop();
      out.push([a[i], b[j]]); used.add(key(i, j)); hot = key(i, j);
      s(lineOf(C, 'out.push([nums1[i], nums2[j]])'), `Pop the smallest sum, ${sum}: the pair ${pr(i, j)} from row ${i}. It is pair number ${out.length} of the answer.`, show(), vars([['i', i], ['j', j]]), ask);
      hot = '';
      if (j + 1 < b.length) { heap.push([a[i] + b[j + 1], i, j + 1]); hot = key(i, j + 1); s(lineOf(C, 'if (j + 1 < nums2.length)'), `The next pair of row ${i} is ${pr(i, j + 1)}, sum ${a[i] + b[j + 1]}. Push it, so row ${i} still has one pair waiting.`, show(), vars([['i', i], ['j', j]])); hot = ''; }
      else s(lineOf(C, 'if (j + 1 < nums2.length)'), `Row ${i} has no pair after ${pr(i, j)}. Nothing is pushed.`, show(), vars([['i', i], ['j', j]]));
    }
    s(lineOf(C, 'return out'), `${out.length === k ? `out holds ${plural(k, 'pair')}, so the loop stops.` : 'The heap is empty: every pair was used.'} Return ${out.map(p => `(${num(p[0])}, ${num(p[1])})`).join(', ')}.`, show(), vars(), { end: true });
    F.res = out; return F;
  },
});
})();
