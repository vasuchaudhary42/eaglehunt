// Full lessons for js/problems/heap-2.js: always take the best option there is now. See section 3d of the dsa-course skill.
(() => {
const nlogn = n => Math.round(n * Math.log2(n));

// ---------- 1046 ----------
// The heap as a tree. cls: value -> class (the values in these pictures are all different).
const heapTree = (label, lv, cls = {}) => { const t = buildTree(lv); return TR(label, t, i => cls[t.nodes[i].v] || ''); };

DSA.lesson(1046, {
  call: (f, d) => f(d.st),
  hand: {
    ask: 'Smash the two heaviest stones again and again. What does the last stone weigh?',
    why: '8 and 7 leave 1. Then 4 and 2 leave 2. Then 2 and 1 leave 1. Now 1, 1, 1 are left. Two of them vanish and one stays.',
    wrong: [
      [7, 'This smashes the stones in the order of the list: 2 with 7, the rest with 4, and so on. Each round must take the two heaviest.'],
      [0, 'Here the last three stones of weight 1 all vanish together. One round takes only two stones, so one stays.'],
    ],
  },
  ideas: [
    {
      name: 'Sort once', cx: ['O(n log n)', 'O(1)'],
      say: 'Sort the stones, heaviest first. Smash the first two, and put what is left of them back at the front. Go on like this to the end.',
      code: ['function lastStoneWeight(stones) {', '  stones.sort((a, b) => b - a);', '  while (stones.length > 1) {', '    const y = stones.shift(), x = stones.shift();', '    if (y !== x) stones.unshift(Math.abs(y - x));   // back to the front', '  }', '  return stones.length ? stones[0] : 0;', '}'],
      fails: { d: { st: [4, 12, 7, 2, 6, 3] }, why: 'Sorted, the row is 12, 7, 6, 4, 3, 2. The first round leaves a stone of 5, and it goes to the front. But 6 is heavier than 5. From here on the front is not the heaviest stone any more.' },
      learn: 'The new stone can belong anywhere in the order. One sort at the start is not enough.',
    },
    {
      name: 'Sort in every round', cx: ['O(n² log n)', 'O(1)'],
      say: 'Sort again at the start of each round. Then the two heaviest are always at the end of the row.',
      code: ['function lastStoneWeight(stones) {', '  while (stones.length > 1) {', '    stones.sort((a, b) => a - b);', '    const y = stones.pop(), x = stones.pop();', '    if (y !== x) stones.push(y - x);', '  }', '  return stones.length ? stones[0] : 0;', '}'],
      slow: { steps: n => n * nlogn(n), why: 'With 30 stones this still runs well. But only one stone is new in a round, and we sort all of them again for it.' },
      learn: 'We need the two heaviest, and a cheap way to add one stone. The order of the others does not matter.',
    },
  ],
  best: { name: 'Max-heap', cx: ['O(n log n)', 'O(n)'], steps: nlogn },
  sizes: { of: 'stones', n: [10, 20, 30] },
  see: () => [
    { ask: { q: 'These stones are sorted. 12 and 7 are smashed and leave 5. Where does the 5 belong?', right: 'Between 6 and 4', wrong: ['At the front, as the newest stone', 'At the end, behind the 2'], show: [B('round 1 takes 12 and 7', [12, 7, 6, 4, 3, 2], { cls: i => (i < 2 ? 'on' : '') })] },
      note: 'The rest of a big stone can be large or small. So it can land anywhere among the others. This is the real work in each round.', panels: [B('the 5 has found its place', [6, 5, 4, 3, 2], { cls: i => (i === 1 ? 'hit' : '') })] },
    { note: 'Here are the same stones in a max-heap, just before the 5 comes in. A heap promises one thing: no stone is heavier than the one above it. So the heaviest is on top. About the 4 and the 3, which stand side by side, it promises nothing.', panels: [heapTree('max-heap after 12 and 7 are out', [6, 4, 3, 2], { 6: 'hit' })] },
    { ask: { q: 'The 5 enters at the free place under the 4. With which stones is it compared?', right: 'With 4, then with 6', wrong: ['With all four stones', 'Only with 6, the top'] },
      note: '5 is heavier than 4, so they change places. 5 is lighter than 6, so it stops. The 3 and the 2 were not touched. A new stone climbs only one path, and that path has about log n stones.', panels: [heapTree('the 5 climbed one step', [6, 5, 3, 2, 4], { 5: 'hit', 4: 'on', 6: 'on' })] },
    { ask: { q: 'The next rounds are 6 with 5, 4 with 3, and 2 with 1. Each leaves a stone of 1. Which stones are in the heap then?', right: 'Two stones of weight 1', wrong: ['One stone of weight 1', 'Three stones of weight 1'] },
      note: '6 and 5 leave a 1. 4 and 3 leave a 1. Then 2 meets one of these, and leaves a 1 again. So two stones of 1 are left.', panels: [B('stones before the last round', [1, 1], { cls: () => 'on' })] },
    { note: 'Equal stones leave nothing, so nothing is pushed. Now the heap is empty. The loop can end with one stone or with none, and for none the answer is 0.', panels: [L('max-heap', [])] },
  ],
  parts: [
    { name: 'All stones in', lines: [2, 2], what: 'Build a heap whose compare function puts the larger number first.', why: 'The shared Heap keeps the smallest on top by default. b - a turns it round.' },
    { name: 'One round', lines: [3, 4], what: 'While two stones are left, pop twice. y is the heaviest and x the next one.', why: 'After the first pop, the second heaviest has moved to the top.' },
    { name: 'The rest goes back', lines: [5, 5], what: 'Push the difference, but only when the weights differ.', why: 'The push finds the right place for it, so the next round can trust the top again.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the last stone, or 0 when the heap is empty.', why: 'The top of an empty heap is undefined, not 0.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which heap do we need?', wrong: ['const h = new Heap((a, b) => a - b); stones.forEach(x => h.push(x));'], why: ['This one has the lightest stone on top, so each round smashes the two lightest.'] },
      { line: 5, q: 'What goes back into the heap?', wrong: ['if (y !== x) h.push(y);', 'if (y !== x) h.push(x);'], why: ['The heavier stone survives, but it must lose the weight of the lighter one.', 'x is the lighter stone, and that one breaks. The rest of y goes back.'] },
      { line: 7, q: 'What do we return?', wrong: ['return h.peek();', 'return h.size;'], why: ['When the last two stones are equal, the heap is empty and its top is undefined.', 'This is how many stones are left. The task asks for the weight.'] },
    ],
  },
  say: [
    'Each round needs the two heaviest stones, and it can add a new stone that belongs anywhere in the order.',
    'Sorting again in each round works, but it orders all stones for the sake of one new stone.',
    'A max-heap keeps only the heaviest on top. I pop two, and push the difference if it is not 0.',
    'There are at most n − 1 rounds with O(log n) work each, so O(n log n) time and O(n) space. For an empty heap I return 0.',
  ],
});

// ---------- 2336 ----------
// The numbers 1 to 7. Below next they are out, except those in back. The second row shows where next stands.
const numbers = (label, next, back = [], bad = []) => G(label, [[1, 2, 3, 4, 5, 6, 7].map(v => ({ v, c: bad.includes(v) ? 'bad' : back.includes(v) ? 'hit' : v < next ? 'out' : v === next ? 'on' : 'sel' })), [1, 2, 3, 4, 5, 6, 7].map(v => ({ v: v === next ? 'next' : '', c: 'none' }))]);

DSA.lesson(2336, {
  pic: d => [L('the calls, in this order', d.ops.map(([m, ...a]) => `${m}(${a.join(', ')})`))],
  hand: {
    ask: 'At the start all numbers 1, 2, 3 and so on are in the set. What does each call return? Write null for addBack.',
    why: 'The 2 is still in the set, so the first call changes nothing. Then 1, 2 and 3 go out. The 1 comes back and goes out again. 2 and 3 are still out, so 4 is next.',
    wrong: [
      [[null, 1, 2, 3, null, 1, 2], 'addBack(1) brings back only the 1. The 2 was taken out before and did not return.'],
      [[null, 1, 2, 2, null, 1, 3], 'This has two 2s after addBack(2). In a set each number is there once or not at all.'],
    ],
  },
  ideas: [
    {
      name: 'Remember what is out', cx: ['O(n) per pop', 'O(n)'],
      say: 'We cannot store a set without end. But we can store the numbers that are out. For a pop, count up from 1 until a number is not out.',
      code: ['class SmallestInfiniteSet {', '  constructor() {', '    this.out = new Set();', '  }', '  popSmallest() {', '    let x = 1;', '    while (this.out.has(x)) x++;', '    this.out.add(x);', '    return x;', '  }', '  addBack(num) {', '    this.out.delete(num);', '  }', '}'],
      slow: { steps: n => n * n / 2, why: 'After 500 pops, the next pop walks over 500 numbers that are out. The pop after it walks over all of them again.' },
      learn: 'Pops take the numbers in order. So one counter can say how far we have come.',
    },
    {
      name: 'Only a counter', cx: ['O(1)', 'O(1)'],
      say: 'Keep next, the number for the next pop. A pop returns it and adds 1. When a smaller number comes back, set next back to it.',
      code: ['class SmallestInfiniteSet {', '  constructor() {', '    this.next = 1;', '  }', '  popSmallest() {', '    return this.next++;', '  }', '  addBack(num) {', '    if (num < this.next) this.next = num;', '  }', '}'],
      fails: { d: { init: [], ops: [['popSmallest'], ['popSmallest'], ['popSmallest'], ['addBack', 1], ['popSmallest'], ['popSmallest']] }, why: 'After three pops, addBack(1) sets next to 1. The next two pops return 1 and 2. But only the 1 came back. The counter has forgotten that 2 and 3 are out.' },
      learn: 'The counter must never move back. The numbers that came back need a place of their own.',
    },
  ],
  best: { name: 'Counter and heap', cx: ['O(log n)', 'O(n)'], steps: nlogn }, sizes: { of: 'calls', n: [10, 100, 1000] },
  see: () => [
    { note: 'Five pops took 1 to 5. Now next is 6. This one number describes two parts: everything below it is out, and everything from it upward is still in. So the part without end costs no memory.', panels: [numbers('after 5 pops', 6)] },
    { ask: { q: 'Now 4 comes back. We leave next at 6. What is the least we must store besides next?', right: 'Only the 4', wrong: ['The 4 and the 5', 'All numbers that are still out: 1, 2, 3, 5'] },
      note: 'The rule "below next is out" now has one exception, the 4. We store the exceptions and nothing else.', panels: [numbers('4 is an exception', 6, [4]), L('came back', [4])] },
    { ask: { q: 'Then 2 comes back too. How do we find the smallest number of the whole set?', right: 'Take the smallest exception', wrong: ['Take the exception that came first', 'Take next, no number is smaller'] },
      note: 'An exception is always below next, so next cannot win while there is one. Among the exceptions we need the smallest, again and again, while new ones arrive. A min-heap does that.', panels: [numbers('2 and 4 came back', 6, [2, 4]), L('heap, smallest first', [2, 4], 'queue')] },
    { ask: { q: 'Now addBack(6) is called. What happens if we push the 6 into the heap?', right: '6 will be returned two times', wrong: ['Nothing bad, 6 is in the set anyway', '6 will be returned before 2 and 4'] },
      note: 'The heap would give 6 once, and later the counter would give it again. All numbers from next upward are already in the set. So a number like this is ignored.', panels: [numbers('6 would be there twice', 6, [2, 4], [6]), L('heap with the mistake', [2, 4, 6], 'queue')] },
    { ask: { q: 'addBack(4) is called a second time. The heap already holds a 4. How do we notice it?', right: 'With a Set of the same numbers', wrong: ['The heap refuses equal numbers', 'Look at the top of the heap'] },
      note: 'A heap keeps equal values, and it can only show its top quickly. So a Set called inHeap holds the same numbers and answers "is it there?" at once. Heap and Set must always change together.', panels: [numbers('4 is already back', 6, [2, 4]), L('heap, smallest first', [2, 4], 'queue'), L('inHeap', [4, 2])] },
    { note: 'Two pops take 2 and 4 out of the heap, and out of inHeap too. The heap is empty, so there is no exception left. The next pop returns 6 from the counter, and next becomes 7.', panels: [numbers('the counter works again', 7), L('heap, smallest first', [], 'queue'), L('inHeap', [])] },
  ],
  parts: [
    { name: 'Three fields', lines: [2, 6], what: 'A counter, a min-heap for the numbers that came back, and a Set with the same numbers.', why: 'The counter covers the endless part. The heap finds the smallest exception, the Set finds doubles.' },
    { name: 'Pop an exception', lines: [7, 12], what: 'If the heap has a number, take its top, remove it from inHeap too, and return it.', why: 'Each number in the heap is smaller than next. If it stayed in inHeap, it could never come back again.' },
    { name: 'Pop from the counter', lines: [13, 14], what: 'Without exceptions, return next and then raise it by 1.', why: 'All numbers below next are out now, so next is the smallest one.' },
    { name: 'Is it already there?', lines: [15, 16], what: 'Stop when num is next or larger, or when it is in inHeap.', why: 'These are the only two ways to be in the set.' },
    { name: 'Add it back', lines: [17, 18], what: 'Put the number into the heap and into inHeap.', why: 'Both hold the same numbers, one for the order and one for the check.' },
  ],
  build: {
    gaps: [
      { line: 10, q: 'x leaves the set. What else must change?', wrong: ['this.next = x + 1;'], why: ['The numbers after x may be out. If next moves back, they are returned a second time.'] },
      { line: 13, q: 'The heap is empty. What does the pop return?', wrong: ['return ++this.next;', 'return this.next;'], why: ['This adds 1 first and returns the new value. The number 1 is never returned.', 'The counter stays where it is, so each pop returns the same number.'] },
      { line: 16, q: 'When is there nothing to do?', wrong: ['if (this.inHeap.has(num)) return;', 'if (num > this.next || this.inHeap.has(num)) return;'], why: ['Numbers from next upward get into the heap, although the counter already covers them. They come out twice.', 'next itself is still in the set. It gets into the heap too, and is returned two times.'] },
    ],
  },
  say: [
    'I cannot store an endless set, so I store one counter. Every number from next upward is still in the set.',
    'Numbers below next are out, except those that came back. I keep these in a min-heap.',
    'A number in the heap is always smaller than next. So a pop takes the heap top if there is one, else the counter.',
    'On addBack I ignore a number that is still there: it is next or larger, or it is in my second Set.',
    'Both calls take O(log n) time, where n is how many numbers came back. The space is O(n).',
  ],
});

// ---------- 2462 ----------
// The row of workers. f, b: indexes in the front and the back group; gone: hired; p: [i, j].
const W = [5, 3, 8, 1, 9, 4, 6];
const workers = (label, f, b, gone, p, on) => A(label, W, { cls: x => (x === on ? 'on' : gone.includes(x) ? 'out' : f.includes(x) ? 'sel' : b.includes(x) ? 'r2' : ''), ptrs: p ? [{ n: 'i', i: p[0], c: 'p1' }, { n: 'j', i: p[1], c: 'p2' }] : [] });
const two = (l, r) => [L('left heap, cheapest first', l, 'queue'), L('right heap, cheapest first', r, 'queue')];

DSA.lesson(2462, {
  pic: d => [A('costs', d.costs), L('k (hires), candidates (from each end)', [`k = ${d.k}`, `candidates = ${d.candidates}`])],
  hand: {
    ask: 'Hire 3 workers, one in each round. Only the first 4 and the last 4 of the row can be chosen. What is the total cost?',
    why: 'Round 1 hires a 2 and round 2 hires the other 2. After that, the 7 stands in the first four and in the last four. It is the cheapest one: 2 + 2 + 7 = 11.',
    wrong: [
      [12, 'This is 2 + 2 + 8. When a worker leaves, the row closes up, so the 7 in the middle can be chosen too.'],
      [40, 'This hires one worker from each end in every round. A round hires only one worker, the cheapest of both ends.'],
    ],
  },
  ideas: [
    {
      name: 'Look at both ends', cx: ['O(k × n)', 'O(n)'],
      say: 'Do what the task says. In each round, look for the cheapest worker near the two ends, and take that worker out of the row.',
      code: ['function totalCost(costs, k, candidates) {', '  const row = costs.slice();', '  let total = 0;', '  for (let hired = 0; hired < k; hired++) {', '    let best = 0;', '    for (let x = 1; x < row.length; x++) {', '      const open = x < candidates || x >= row.length - candidates;', '      if (open && row[x] < row[best]) best = x;', '    }', '    total += row.splice(best, 1)[0];', '  }', '  return total;', '}'],
      slow: { steps: n => n * n / 2, why: 'Between two rounds only one worker leaves and at most one new worker can be chosen. Still, each round looks at all of them again.' },
      learn: 'Each group loses its cheapest and gets one new worker. That is a job for a min-heap.',
    },
    {
      name: 'Two full heaps', cx: ['O((c + k) log c)', 'O(c)'], uses: ['Heap'],
      say: 'Put the first c workers into one heap and the last c into another. Hire the cheaper top, and refill that heap from the middle.',
      code: ['function totalCost(costs, k, candidates) {', '  const left = new Heap(), right = new Heap();', '  costs.slice(0, candidates).forEach(x => left.push(x));', '  costs.slice(-candidates).forEach(x => right.push(x));', '  let i = candidates, j = costs.length - candidates - 1, total = 0;', '  for (let hired = 0; hired < k; hired++) {', '    const a = left.size ? left.peek() : Infinity;', '    const b = right.size ? right.peek() : Infinity;', '    if (a <= b) { total += left.pop(); if (i <= j) left.push(costs[i++]); }', '    else { total += right.pop(); if (i <= j) right.push(costs[j--]); }', '  }', '  return total;', '}'],
      fails: { d: { costs: [5, 1, 9], k: 2, candidates: 2 }, why: 'The first two are 5 and 1. The last two are 1 and 9. The worker with cost 1 stands in both heaps, so this code hires that worker two times: 1 + 1 = 2.' },
      learn: 'Each worker may enter only one heap, and only once.',
    },
  ],
  best: { name: 'Two heaps, two pointers', cx: ['O((c + k) log c)', 'O(c)'], steps: nlogn }, sizes: { of: 'workers and hires', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Another row, with 2 candidates from each end and k = 4. The front group and the back group are marked. i and j stand on the first and the last worker of the middle. The 1 is the cheapest of all, but nobody can choose that worker yet.', panels: [workers('two groups and the middle', [0, 1], [5, 6], [], [2, 4]), ...two([3, 5], [4, 6])] },
    { ask: { q: 'Round 1 hires the 3 from the front group. How do the two groups change?', right: 'Only the 8 joins the front group', wrong: ['The 8 joins the front, the 9 joins the back', 'No one joins, the front has one worker now'] },
      note: 'The row closes up, so the first two are now 5 and 8. The last two are the same as before. So one pop and one push are all the work of a round. i moves one step into the middle.', panels: [workers('the front group is full again', [0, 2], [5, 6], [1], [3, 4], 2), ...two([5, 8], [4, 6])] },
    { ask: { q: 'Round 2 hires the 4 from the back group. Who joins next?', right: 'The 9, where j stands', wrong: ['The 1, where i stands', 'The 1, because it is cheaper than the 9'] },
      note: 'The gap is in the back group, so the new worker comes from the right end of the middle. This is why we keep two heaps: the heap that gave the worker tells us which side to refill.', panels: [workers('the back group is full again', [0, 2], [4, 6], [1, 5], [3, 3], 4), ...two([5, 8], [6, 9])] },
    { ask: { q: 'Round 3 hires the 5, and the 1 joins the front. Now i is 4 and j is 3. What do we push after the next hire?', right: 'Nothing', wrong: ['The 9, where i stands now', 'The 1, where j stands now'] },
      note: 'i has passed j, so the middle is empty. The 9 at i is in the right heap already. A push would put that worker into both heaps. From now on the heaps only shrink. Round 4 hires the 1: 3 + 4 + 5 + 1 = 13.', panels: [workers('no middle left', [2, 3], [4, 6], [0, 1, 5], [4, 3]), ...two([1, 8], [6, 9])] },
    { ask: { q: 'Start again with candidates = 5. The left heap takes the first five workers. How many does the right heap take?', right: '2', wrong: ['5', '3'] },
      note: 'Only two workers are still in no heap. So the same test, i ≤ j, is needed while we fill the heaps at the start. Nothing is lost: all seven workers can be chosen, each from one heap.', panels: [workers('5 candidates from each end', [0, 1, 2, 3, 4], [5, 6], [], null), ...two([1, 3, 5, 8, 9], [4, 6])] },
    { ask: { q: 'Last point: a tie. The row is 2, 1, 9, 2 with 1 candidate and k = 2. What is the total if we hire the last 2 first?', right: '4', wrong: ['3', '11'], show: [A('both ends cost 2', [2, 1, 9, 2], { cls: i => (i === 0 ? 'sel' : i === 3 ? 'r2' : '') })] },
      note: 'After the last 2, the ends are 2 and 9, so the total is 4. After the first 2, the ends are 1 and 2, and the total is 3. The task says that the smaller index goes first, so 3 is right. A tie goes to the left heap.', panels: [A('the first 2 is hired, the 1 joins', [2, 1, 9, 2], { cls: i => ['out', 'on', '', 'r2'][i] })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Two min-heaps, and two pointers at the ends of the part that is in no heap.', why: 'Workers from i to j are free. All others are in a heap or hired.' },
    { name: 'Fill the groups', lines: [4, 5], what: 'Move up to c workers from the front into left, then up to c from the back into right.', why: 'The test i <= j stops the second loop where the first one ended.' },
    { name: 'Compare the tops', lines: [6, 8], what: 'In each round, read the cheapest worker of each heap. An empty heap counts as Infinity.', why: 'Then an empty heap never wins, and no special case is needed.' },
    { name: 'Hire from the front', lines: [9, 11], what: 'If the left top is cheaper or equal, hire it and refill left from i.', why: 'The front has the smaller indexes, so the tie belongs here.' },
    { name: 'Hire from the back', lines: [12, 14], what: 'Otherwise hire the right top and refill right from j.', why: 'The new last worker of the row stands at j.' },
    { name: 'Answer', lines: [17, 17], what: 'After k rounds, return the sum.', why: 'k is never larger than the number of workers, so each round finds one.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'When do we hire from the left heap?', wrong: ['if (a < b) {', 'if (left.size) {'], why: ['A tie now goes to the back. The hired cost is the same, but another worker joins, and later rounds can cost more.', 'This hires from the front as long as it can, even when the back is cheaper.'] },
      { line: 11, q: 'A worker left the front group. Who joins it?', wrong: ['left.push(costs[i++]);'], why: ['When the middle is empty, i walks into the back group. Those workers are then in both heaps.'] },
      { line: 14, q: 'A worker left the back group. Who joins it?', wrong: ['right.push(costs[j--]);', 'if (i <= j) right.push(costs[i++]);'], why: ['When the middle is empty, j walks into the front group. Those workers can be hired twice.', 'This takes the worker next to the front group. The new last candidate stands at j.'] },
    ],
  },
  say: [
    'In each round I need the cheapest worker of two groups, and each hire changes only one group by one worker.',
    'So I keep a min-heap for the front group and one for the back group, and hire the cheaper top.',
    'Two pointers mark the workers that are in no heap. I refill the heap that lost a worker from its own side, and only while i ≤ j.',
    'This way no worker is in both heaps, even when the groups meet. A tie goes to the front, because the index is smaller there.',
    'With c candidates per side it takes O((c + k) log c) time and O(c) space.',
  ],
});

// ---------- 502 ----------
// Projects as two rows. cls: column -> class.
const projects = (label, cap, pro, cls = []) => G(label, [cap.map((v, x) => ({ v, c: cls[x] || '' })), pro.map((v, x) => ({ v, c: cls[x] || '' }))], { rh: ['capital', 'profit'] });
const CS = [0, 1, 4, 6], PS = [2, 3, 1, 5];   // sorted by capital

DSA.lesson(502, {
  pic: d => [projects(`the projects: k = ${d.k}, w = ${d.w}`, d.capital, d.profits)],
  hand: {
    ask: 'You may do 2 projects and start with a capital of 0. How much capital can you have at the end?',
    why: 'Only the first project can start with 0. Its profit makes the capital 1. Now the project with profit 3 can start: 1 + 3 = 4.',
    wrong: [
      [3, 'This takes the 1 that the last project needs away from the capital. You must have that money, but you do not spend it.'],
      [5, 'This adds the two highest profits, 2 and 3. But with a capital of 0 neither of these projects can start.'],
    ],
  },
  ideas: [
    {
      name: 'Sort by profit', cx: ['O(n log n)', 'O(n)'],
      say: 'High profits are good. So go through the projects from the highest profit to the lowest, and do each one that you can afford.',
      code: ['function findMaximizedCapital(k, w, profits, capital) {', '  const order = profits.map((p, i) => i).sort((a, b) => profits[b] - profits[a]);', '  for (const i of order) {', '    if (k === 0) break;', '    if (capital[i] <= w) {', '      w += profits[i];', '      k--;', '    }', '  }', '  return w;', '}'],
      fails: { d: { k: 2, w: 0, profits: [1, 2, 3], capital: [0, 1, 1] }, why: 'The profits 3 and 2 come first, but both need a capital of 1, so the walk passes them. Then the profit 1 is done. Now 3 would be possible, but the walk never goes back.' },
      learn: 'A project that is locked now can open later. So choose again after each project.',
    },
    {
      name: 'Search before each pick', cx: ['O(n × k)', 'O(n)'],
      say: 'Before each pick, look at all projects. Take the highest profit among those that are not done and that you can afford.',
      code: ['function findMaximizedCapital(k, w, profits, capital) {', '  const done = profits.map(() => false);', '  while (k > 0) {', '    let best = -1;', '    for (let i = 0; i < profits.length; i++) {', '      if (done[i] || capital[i] > w) continue;', '      if (best < 0 || profits[i] > profits[best]) best = i;', '    }', '    if (best < 0) break;', '    done[best] = true;', '    w += profits[best];', '    k--;', '  }', '  return w;', '}'],
      slow: { steps: n => n * n, why: 'Each pick asks every project again: "Can I afford you?" With 100,000 projects and 100,000 picks this is 10 billion questions.' },
      learn: 'Do not ask the same project twice. Find what makes a second question useless.',
    },
  ],
  best: { name: 'Sort, then a max-heap', cx: ['O(n log n)', 'O(n)'], steps: nlogn }, sizes: { of: 'projects and picks', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'Four new projects, with w = 1 and k = 3. The marked ones are open. Why is it safe to do the one with profit 3 first?', right: 'More capital never closes a project', wrong: ['It needs the most capital of all', 'After it, every project is open'], show: [projects('w = 1: two are open', [6, 1, 4, 0], [5, 3, 1, 2], ['out', 'hit', 'out', 'hit'])] },
      note: 'The other open project stays open, so it can still be done later. And the higher profit opens at least as many new projects as the lower one. So the highest open profit is never a worse choice.', panels: [projects('do the project with profit 3', [6, 1, 4, 0], [5, 3, 1, 2], ['out', 'on', 'out', 'hit'])] },
    { ask: { q: 'We had 1, the project needed 1, and its profit is 3. What is w now?', right: '4', wrong: ['3', '2'] },
      note: 'The needed capital is not spent, so w only grows: 1 + 3 = 4. This is the fact we were looking for. A project that was open once stays open for ever, so we never need to ask it again.', panels: [projects('w = 4: the project that needs 4 opens', [6, 1, 4, 0], [5, 3, 1, 2], ['out', 'pre', 'hit', 'hit'])] },
    { ask: { q: 'We want to find newly opened projects without asking all of them. In which order should the projects stand?', right: 'By needed capital, smallest first', wrong: ['By profit, highest first', 'By profit minus needed capital'] },
      note: 'In this order, the open projects are at the front and the locked ones are behind them. One pointer i stands on the first locked project. It only moves right, so each project is asked once and opens once.', panels: [A('needed capital, sorted (w = 4)', CS, { cls: x => (x < 3 ? 'sel' : ''), ptrs: [{ n: 'i', i: 3, c: 'p1' }] }), A('profit of the same project', PS, { cls: x => (x === 1 ? 'pre' : x < 3 ? 'sel' : '') })] },
    { ask: { q: 'Profits 2 and 1 are open and not done. The 1 has just opened. Which project is next?', right: 'The 2, it is still open', wrong: ['The 1, it is at the end of the open part', 'The 5, it has the highest profit'] },
      note: 'Look at the open profits: 2, 3, 1. The order by capital says nothing about profit. So we need a second order, only for the open projects. New ones keep coming in, and we always want the highest. That is a max-heap.', panels: [A('needed capital, sorted (w = 4)', CS, { cls: x => (x < 3 ? 'sel' : ''), ptrs: [{ n: 'i', i: 3, c: 'p1' }] }), L('max-heap: open profits, highest first', [2, 1], 'queue')] },
    { note: 'The 2 makes w = 6. Now the last project opens, because 6 ≤ 6, and i has passed the end. Its profit 5 goes into the heap and is at once the highest. The third pick takes it: w = 11. The 1 stays in the heap, and that is fine.', panels: [A('needed capital, sorted (w = 6)', CS, { cls: () => 'sel' }), L('max-heap: open profits, highest first', [5, 1], 'queue')] },
    { ask: { q: 'Another case: w = 0, and the projects need 2 and 3. The heap is empty, but k is 2. What now?', right: 'Stop, nothing will ever open', wrong: ['Use up one pick and try again', 'Do the project that needs the least'], show: [projects('w = 0: all are locked', [2, 3], [5, 4], ['out', 'out'])] },
      note: 'Only a finished project can raise w. No project can start, so w stays 0 and all locks stay closed. An empty heap ends the loop, even when picks are left.', panels: [projects('w stays 0', [2, 3], [5, 4], ['out', 'out']), L('max-heap: open profits, highest first', [], 'queue')] },
  ],
  parts: [
    { name: 'First order: capital', lines: [2, 2], what: 'Sort the project numbers by the capital they need.', why: 'Then the projects open from left to right. We sort numbers, so we can still find the profit of each one.' },
    { name: 'Second order: profit', lines: [3, 4], what: 'An empty max-heap for open profits, and i on the first locked project.', why: 'The heap holds only projects that we can afford and have not done.' },
    { name: 'Open what we can', lines: [5, 9], what: 'While picks are left, move i over all projects that w can pay for, and push their profits.', why: 'w never goes down, so nothing in the heap can become locked again.' },
    { name: 'Nothing open', lines: [10, 10], what: 'Stop when the heap is empty.', why: 'Without a project w cannot grow, so waiting does not help.' },
    { name: 'Do the best one', lines: [11, 14], what: 'Add the highest open profit to w and use up one pick. At the end return w.', why: 'A larger w can open more projects in the next round.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'In which order does the pointer walk over the projects?', wrong: ['const order = capital.map((c, i) => i).sort((a, b) => profits[b] - profits[a]);', 'const order = capital.map((c, i) => i);'], why: ['The pointer stops at the first locked project. An open one with a lower profit behind it is never seen.', 'Without sorting, a locked project at the front hides all open ones behind it.'] },
      { line: 3, q: 'Which project should be on top of the heap?', wrong: ['const heap = new Heap();'], why: ['This keeps the lowest profit on top, so the picks go to the worst open projects.'] },
      { line: 6, q: 'Which projects open now?', wrong: ['while (i < order.length && capital[order[i]] < w) {', 'if (i < order.length && capital[order[i]] <= w) {'], why: ['Having exactly the needed capital is enough. This keeps such a project locked.', 'One profit can open several projects at once. This opens only one of them before the pick.'] },
      { line: 11, q: 'What does one pick do to w?', wrong: ['w += heap.peek();', 'w += heap.pop() - capital[order[i - 1]];'], why: ['peek leaves the project in the heap, so the same project can be done many times.', 'The needed capital is a condition, not a price. It is not taken away.'] },
    ],
  },
  say: [
    'The needed capital is not spent, so my capital only grows. A project that I can afford once stays affordable.',
    'So the best next step is the highest profit among the open projects. It blocks nothing and can open the most.',
    'I need two orders. Sorted by capital, one pointer opens the projects. A max-heap orders the open ones by profit.',
    'Before each pick I open all that w allows, then I pop the highest profit. If the heap is empty, I stop.',
    'Each project enters and leaves the heap at most once, so it is O(n log n) time and O(n) space.',
  ],
});

// ---------- 621 ----------
// The slots 1 to 7. text: one letter per slot, "-" is an idle slot, "." a slot that is not decided. on: the slot of this step.
const slots = (label, text, on) => G(label, [[...text].map((c, x) => ({ v: c === '-' ? 'idle' : c === '.' ? '' : c, c: x + 1 === on ? 'on' : c === '-' ? 'bad' : c === '.' ? '' : 'sel' }))], { ch: [...text].map((c, x) => x + 1) });
// The same plan in rows: each row begins with an A, so a row without its A is one gap. A space is a place that does not exist.
const rounds = (label, rows) => { const w = Math.max(...rows.map(r => r.length)); return G(label, rows.map(r => [...r.padEnd(w)].map((c, x) => ({ v: c === '-' ? 'idle' : c.trim(), c: c === ' ' ? 'none' : c === '-' ? 'bad' : x ? 'sel' : 'on' })))); };
const ready = items => L('heap: ready, most copies first', items, 'queue');
const waiting = items => L('wait: cooling down', items, 'queue');

DSA.lesson(621, {
  hand: {
    ask: 'Here n = 2, so two other slots must pass between equal letters. What is the smallest number of slots?',
    why: 'A, B, idle, A, B, idle, A, B. Three As need two gaps of 2 slots between them. The Bs fit into these gaps, except the last one.',
    wrong: [
      [6, 'This counts the six tasks only. Two kinds cannot fill all gaps, so two idle slots are needed too.'],
      [14, 'This runs all As first and then all Bs. The order is free, so the Bs can run while A has to wait.'],
      [9, 'This adds an idle slot after the last B. Nothing has to wait after the last task.'],
    ],
  },
  ideas: [
    {
      name: 'Any task that is ready', cx: ['O(T)', 'O(1)'],
      say: 'Go slot by slot. In each slot, run the first kind of task that is allowed now. If none is allowed, the slot is idle.',
      code: ['function leastInterval(tasks, n) {', '  const left = {}, free = {};       // copies left, first slot where it may run', '  for (const t of tasks) { left[t] = (left[t] || 0) + 1; free[t] = 1; }', '  let time = 0, todo = tasks.length;', '  while (todo > 0) {', '    time++;', '    const t = Object.keys(left).find(x => left[x] > 0 && free[x] <= time);', '    if (!t) continue;               // idle', '    left[t]--; todo--;', '    free[t] = time + n + 1;', '  }', '  return time;', '}'],
      fails: { d: { tasks: ['A', 'B', 'C', 'C'], n: 2 }, why: 'It runs A, B, C, and then the second C must wait for two idle slots. That makes 6. With C first, the plan is C, A, B, C: the single tasks stand between the two Cs, and 4 slots are enough.' },
      learn: 'It matters which ready task runs. The one with many copies should not start late.',
    },
  ],
  best: { name: 'Most copies first', cx: ['O(T), T = slots', 'O(1)'] },
  see: () => [
    { ask: { q: 'Take the tasks A, A, A, B, B, C with n = 2. Look only at the three As. How many slots do they need at least?', right: '7', wrong: ['9', '5'], show: [L('copies of each letter', ['A × 3', 'B × 2', 'C × 1'])] },
      note: 'Three As have two gaps between them, and each gap is 2 slots long: 3 + 2 × 2 = 7. After the last A there is no gap. No plan can be shorter, whatever the other letters do.', panels: [slots('the As and their gaps', 'A..A..A')] },
    { note: 'The other letters can stand in these gaps, where they cost no extra slot. B, C and B fill three of the four places. One place stays idle. So the letter with the most copies gives a frame, and the others fill it. The second picture is the same plan: each row is one A and the gap after it.', panels: [slots('the gaps are filled', 'ABCAB-A'), rounds('one row for each A', ['ABC', 'AB-', 'A'])] },
    { ask: { q: 'Another set, still with n = 2. The gaps between the As have four places, but five other tasks must go in. How many slots does the best plan need?', right: '8', wrong: ['7', '9'], show: [L('copies of each letter', ['A × 3', 'B × 2', 'C × 2', 'D × 1'])] },
      note: 'n is the smallest gap, and a gap may be longer. So D makes one row longer, and no slot is idle: 8 tasks in 8 slots. No plan can be shorter than its number of tasks. Idle slots are needed only when the other letters cannot fill the frame.', panels: [rounds('D makes the second gap longer', ['ABC', 'ABCD', 'A'])] },
    { ask: { q: 'Back to A × 3, B × 2 and C × 1. What if we run B and C first, and A starts in slot 3?', right: 'The plan needs 9 slots', wrong: ['It needs 7 slots too, the gaps still get filled', 'It needs 8 slots, one of them is idle'] },
      note: 'The As still need 7 slots, and now they begin two slots later: 2 + 7 = 9. So in each slot, take the ready task that has the most copies left. Its gaps are the hardest to fit in.', panels: [L('B and C first', ['B', 'C', 'A', 'B', 'idle', 'A', 'idle', 'idle', 'A'])] },
    { ask: { q: 'A runs in slot 1. With n = 2, during which slots must it wait?', right: 'Slots 2 and 3', wrong: ['Only slot 2', 'Slots 1 and 2'] },
      note: 'A leaves the heap and goes to a waiting list. We write down the last slot of its wait: 1 + n = 3. When slot 3 ends, A goes back to the heap, so it can run in slot 4.', panels: [slots('time = 1', 'A......', 1), ready(['B × 2', 'C × 1']), waiting(['A × 2, until 3'])] },
    { ask: { q: 'B runs in slot 2 and starts to wait too. Which of the two comes back first?', right: 'A, it began to wait earlier', wrong: ['B, it has fewer copies left', 'A, it has more copies left'] },
      note: 'All tasks wait equally long, so they come back in the order in which they went in. The waiting list needs no sorting. It is enough to look at its first item.', panels: [slots('time = 2', 'AB.....', 2), ready(['C × 1']), waiting(['A × 2, until 3', 'B × 1, until 4'])] },
    { note: 'C runs in slot 3. It has no copy left, so it does not wait. Slot 3 ends, and A goes back to the heap.', panels: [slots('time = 3', 'ABC....', 3), ready(['A × 2']), waiting(['B × 1, until 4'])] },
    { ask: { q: 'A runs in slot 4 and B in slot 5. At slot 6 the heap is empty, and the last A waits until 6. What happens?', right: 'Slot 6 passes without a task, but it counts', wrong: ['The loop ends here, because no task is ready', 'The last A runs in slot 6, because nothing else is there'] },
      note: 'Time goes on although nothing runs. This is an idle slot. When it ends, A comes back and runs in slot 7. Now heap and waiting list are both empty, so the answer is 7.', panels: [slots('time = 6', 'ABCAB-.', 6), ready(['A × 1']), waiting([])] },
  ],
  parts: [
    { name: 'Count the copies', lines: [2, 3], what: 'Count how often each letter occurs.', why: 'The order of the input does not matter. Only the counts do.' },
    { name: 'Ready and waiting', lines: [4, 7], what: 'All letters start in a max-heap by copies left. The waiting list is empty and time is 0.', why: 'Each kind that is not finished is always in one of these two places.' },
    { name: 'One slot begins', lines: [8, 9], what: 'While a task is ready or waiting, count one more slot.', why: 'time grows in every round, also when nothing can run. That is how idle slots are counted.' },
    { name: 'Run the best task', lines: [10, 13], what: 'Run the ready task with the most copies. If copies are left, it waits until slot time + n.', why: 'A finished letter does not wait, so it cannot make the plan longer.' },
    { name: 'The wait is over', lines: [14, 17], what: 'If the first waiting task ends its wait with this slot, put it back into the heap.', why: 'At most one task starts to wait in each slot, so at most one can come back.' },
    { name: 'Answer', lines: [19, 19], what: 'Return the number of slots.', why: 'Tasks and idle slots were both counted.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which ready task should be on top?', wrong: ['const heap = new Heap((a, b) => a[0] - b[0]);', 'const heap = new Heap((a, b) => (a[1] < b[1] ? -1 : 1));'], why: ['The task with the fewest copies runs first. The long one starts late and its gaps stay empty.', 'This goes by the alphabet. A letter with many copies can start too late.'] },
      { line: 8, q: 'How long does the loop go on?', wrong: ['while (heap.size) {'], why: ['The heap can be empty while tasks are still waiting. These tasks would never run.'] },
      { line: 12, q: 'The task has run. What happens to its other copies?', wrong: ['if (left > 1) heap.push([left - 1, t]);', 'if (left > 1) wait.push([left - 1, t, time + n + 1]);'], why: ['It is ready again at once, so equal tasks can run without a break.', 'The wait is one slot too long. The task comes back after n + 1 other slots.'] },
      { line: 14, q: 'When does a waiting task go back to the heap?', wrong: ['if (wait.length) {'], why: ['This does not look at the time. The task comes back before its wait is over.'] },
    ],
  },
  say: [
    'The letter with the most copies sets the frame: between its copies there must be gaps of n slots, and the other letters fill them.',
    'So in each slot I run the ready task with the most copies left. A max-heap gives it to me.',
    'A task that just ran goes to a waiting queue with the slot where its wait ends. All waits are equally long, so the first one in is the first one out.',
    'If nothing is ready, the slot is idle, but it still counts. The loop ends when heap and queue are empty.',
    'It takes O(T) time for T slots, because the heap has at most 26 entries. The extra space is O(1).',
  ],
});

// ---------- 767 ----------
// The text as a row of places. "?" is a place without a letter.
const places = (label, text, on = [], bad = []) => A(label, [...text], { cls: x => (bad.includes(x) ? 'bad' : on.includes(x) ? 'on' : text[x] === '?' ? '' : 'sel') });
const letters = items => L('heap: may be written now', items, 'queue');
const held = items => L('prev: written last, not in the heap', items);

DSA.lesson(767, {
  pic: d => [A('the letters of s', [...d.s])],
  hand: {
    ask: 'Put these letters into a new order, so that equal letters never touch. One right answer is enough.',
    why: 'The three a can stand at places 0, 2 and 4. Two b and one c go between and behind them. Other orders are right too.',
    wrong: [
      ['abcaab', 'Each letter is used the right number of times, but two a stand next to each other in the middle.'],
      ['ababa', 'No equal letters touch, but the c is missing. Every letter of s must be used.'],
      ['', 'The empty text means "no order works". Here it does work: there are enough other letters to stand between the a.'],
    ],
  },
  ideas: [
    {
      name: 'Repair by swapping', cx: ['O(n²)', 'O(n)'],
      say: 'Walk through the text. When a letter equals the one before it, swap it with the next letter that is different.',
      code: ['function reorganizeString(s) {', '  const a = [...s];', '  for (let i = 1; i < a.length; i++) {', '    if (a[i] !== a[i - 1]) continue;', '    let j = i + 1;', '    while (j < a.length && a[j] === a[i]) j++;', "    if (j === a.length) return '';      // no other letter behind it", '    [a[i], a[j]] = [a[j], a[i]];', '  }', "  return a.join('');", '}'],
      fails: { d: { s: 'abb' }, why: 'The two b at the end touch, and behind them there is no other letter to swap with. So the code gives up. But "bab" is right. The a was used too early.' },
      learn: 'Do not repair the given order. Count the letters and build a new text.',
    },
    {
      name: 'Write in rounds', cx: ['O(n + k log k)', 'O(k)'],
      say: 'Count the letters. Then write rounds: in each round, one copy of every letter that is left, the most common letter first.',
      code: ['function reorganizeString(s) {', '  const count = {};', '  for (const c of s) count[c] = (count[c] || 0) + 1;', '  const order = Object.keys(count).sort((a, b) => count[b] - count[a]);', "  let out = '';", '  while (out.length < s.length)', '    for (const c of order)', '      if (count[c] > 0) { out += c; count[c]--; }', '  return out;', '}'],
      fails: { d: { s: 'aaabc' }, why: 'The first round writes "abc" and uses up b and c together. Then only a is left, two times. The b and the c were needed one by one, each between two a: "abaca".' },
      learn: 'Other letters are separators. Spend them one at a time, and choose again after each letter.',
    },
  ],
  best: { name: 'Heap and one held back', cx: ['O(n log k)', 'O(k)'] },
  see: () => [
    { ask: { q: 'Take "aaabc". No place may stay empty. How many other letters do three a need between them at least?', right: '2', wrong: ['3', '1'], show: [L('copies of each letter', ['a × 3', 'b × 1', 'c × 1'])] },
      note: 'Three a have two gaps, and each gap needs at least one other letter. We have exactly two others, b and c. So none of them may be wasted.', panels: [places('the a and their gaps', 'a?a?a')] },
    { ask: { q: 'We write an a first. Two copies are left, more than of any other letter. How do we stop the heap from giving a again at once?', right: 'Keep a out of the heap for one turn', wrong: ['Put a back with its new count, 2', 'Put a back with a count of 0'] },
      note: 'Only one letter is forbidden: the one we wrote last. We hold it in a variable, prev. The heap then has only letters that may be written now, so its top is always allowed.', panels: [places('out', 'a????', [0]), letters(['b × 1', 'c × 1']), held(['a × 2'])] },
    { ask: { q: 'When may the held a go back into the heap?', right: 'Right after the next letter is popped', wrong: ['Right before the next letter is popped', 'When the heap has become empty'] },
      note: 'If a went back before the pop, it would be on top and be written twice in a row. So the heap gives b first. Now b is the letter written last, and a is free again. The b takes its place in prev, with 0 copies left.', panels: [places('out', 'ab???', [1]), letters(['a × 2', 'c × 1']), held(['b × 0'])] },
    { ask: { q: 'Now a and c are both allowed. What happens if we write the c?', right: 'Two a are left and will touch', wrong: ['Nothing bad, a can follow after it', 'The c is missing between b and a'] },
      note: 'After "abc", nothing is left to separate the last two a. So we write the letter with the most copies left. It needs the most separators, and it must not lose a turn. The c is saved for later.', panels: [places('out', 'aba??', [2]), letters(['c × 1']), held(['a × 1'])] },
    { ask: { q: 'b was in prev with 0 copies left. It did not go back into the heap. What if it had?', right: 'It could be written a second time', wrong: ['It would stay at the bottom for ever', 'It would push the a out of the heap'] },
      note: 'A letter returns only while it has copies left. Next comes c, and then the last a. The heap is empty and all 5 letters are written: "abaca".', panels: [places('out', 'abaca', [3, 4]), letters([]), held(['a × 0'])] },
    { ask: { q: 'Another text: "aaab". After "aba" the heap is empty, and prev holds the last a. What does this tell us?', right: 'No order can work', wrong: ['We must start again with b', 'The last a goes to the end'], show: [places('out for "aaab"', 'aba?'), letters([]), held(['a × 1'])] },
      note: 'The a was written at every allowed turn, from the first place on. If copies are still left, there are too few other letters. We see it at the end: out has 3 letters and s has 4. Then the answer is the empty text.', panels: [places('one letter is missing', 'aba?', [], [3]), held(['a × 1'])] },
  ],
  parts: [
    { name: 'Count', lines: [2, 3], what: 'Count the copies of each letter.', why: 'We build a new text, so the old order is not needed.' },
    { name: 'Most copies on top', lines: [4, 5], what: 'Put a pair of count and letter into a max-heap for each letter.', why: 'The letter with the most copies left is the hardest one to place.' },
    { name: 'Nothing held yet', lines: [6, 6], what: 'Start with an empty text and no held letter.', why: 'The first letter has no letter before it, so nothing is forbidden.' },
    { name: 'Write one letter', lines: [7, 10], what: 'Pop the top, add it to the text, and lower its count.', why: 'The letter written last is not in the heap, so equal letters cannot touch.' },
    { name: 'Change the held letter', lines: [11, 12], what: 'Put the old prev back if it has copies left. Then hold the letter just written.', why: 'One turn is enough: another letter now stands between, so the old one may follow.' },
    { name: 'Did all fit?', lines: [14, 14], what: 'Return the text if it is complete, else an empty string.', why: 'The loop also ends when only the held letter is left.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which letter should be on top?', wrong: ['const heap = new Heap((a, b) => a[0] - b[0]);'], why: ['The rare letters are written first. Then too few are left to separate the common one.'] },
      { line: 11, q: 'Which letter goes back into the heap now?', wrong: ['if (cur[0] > 0) heap.push(cur);', 'if (prev && prev[0] > 1) heap.push(prev);'], why: ['cur was just written. If it is on top again, it is written twice in a row.', 'prev[0] is the number of copies left. With this test the last copy is never written.'] },
      { line: 14, q: 'What do we return?', wrong: ['return out;', "return heap.size ? '' : out;"], why: ['When a letter is left over, this returns a text that is too short.', 'The heap is always empty here. The letter that is left over is in prev, not in the heap.'] },
    ],
  },
  say: [
    'The most common letter needs the most separators. So at each place I write the letter with the most copies left.',
    'Only the letter I wrote last is forbidden. I hold it outside the heap for one turn, so the top of the heap is always allowed.',
    'After the next letter is written, the held letter goes back, if it still has copies.',
    'If the heap runs empty while a copy is still held, no order exists, and I return an empty string.',
    'For n letters of k kinds this is O(n log k) time and O(k) extra space.',
  ],
});
})();
