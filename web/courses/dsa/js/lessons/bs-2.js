// Full lessons for js/problems/bs-2.js: search on the answer, rotated arrays, a peak, two arrays cut together, a border per spell (875, 33, 162, 4, 2300).
(() => {
const mark = (c, ...is) => Object.fromEntries(is.map(i => [i, c]));
const ptr = (n, i, c) => ({ n, i, c });
// lo, hi and sometimes a third pointer. When lo and hi meet they share one arrow.
const range = (lo, hi, m, name = 'mid') => (lo === hi ? [ptr('lo, hi', lo, 'p1')] : [ptr('lo', lo, 'p1'), ptr('hi', hi, 'p2')]).concat(m === undefined ? [] : [ptr(name, m, 'p3')]);
const row = (label, vals, cls = {}, ptrs = []) => A(label, vals, { cls: i => cls[i] || '', ptrs });
const bars = (label, vals, cls = {}, ptrs = []) => B(label, vals, { cls: i => cls[i] || '', ptrs });

// 875: piles 5, 9, 3 and 5 hours. The index of a cell is the speed, the cell holds the hours; '?' was not tested.
const HOURS = ['–', 17, 10, 6, 6, 4, 4, 4, 4, 3];
const speeds = (label, known, cls, ptrs) => row(label, HOURS.map((h, k) => (k === 0 || known.includes(k) ? h : '?')), { 0: 'out', ...cls }, ptrs);
// Which bananas are eaten in which hour at one speed.
const eat = (speed, piles) => { const w = Math.ceil(Math.max(...piles) / speed); return G(`speed ${speed}: bananas eaten in each hour of a pile`, piles.map(p => Array.from({ length: w }, (_, i) => { const v = Math.min(speed, p - i * speed); return v > 0 ? { v, c: v < speed ? 'on' : 'sel' } : { v: '', c: 'out' }; })), { rh: piles.map(p => `pile ${p}`), ch: Array.from({ length: w }, (_, i) => String(i + 1)) }); };

DSA.lesson(875, {
  call: (f, d) => f(d.p, d.h),
  hand: {
    ask: 'Koko has 6 hours for these piles. What is the smallest speed that is fast enough?',
    why: 'At speed 8 the piles take 1 + 1 + 2 + 1 = 5 hours. At speed 7 they take 2 + 1 + 2 + 2 = 7 hours, which is too long. So 8 is the smallest.',
    wrong: [
      [6, 'There are 33 bananas, and 33 ÷ 6 rounded up is 6. But this lets her eat from two piles in one hour, and that is not allowed.'],
      [7, 'Speed 7 leaves one banana in each pile of 8. Each of these two bananas costs a full hour, so she needs 7 hours.'],
      [14, 'Speed 14 is fast enough and needs only 4 hours. But the task asks for the smallest speed that works.'],
    ],
  },
  ideas: [
    {
      name: 'Use the average', cx: ['O(n)', 'O(1)'],
      say: 'Add up all bananas and divide by the hours. Round up, and that is the speed.',
      code: ['function minEatingSpeed(piles, h) {', '  let total = 0;', '  for (const p of piles) total += p;', '  return Math.ceil(total / h);', '}'],
      fails: { d: { p: [8, 3, 14, 8], h: 6 }, why: 'At speed 6 the piles take 2 + 1 + 3 + 2 = 8 hours. The pile of 3 fills only half of its hour, and the rest of that hour is lost. The average does not see this loss.' },
      learn: 'Every pile rounds up on its own. A formula cannot give us the speed, but we can test any speed we like.',
    },
    {
      name: 'Try every speed', cx: ['O(n × m)', 'O(1)'],
      say: 'Start with speed 1 and count the hours. If they are too many, try the next speed. The first speed that works is the smallest.',
      code: ['function minEatingSpeed(piles, h) {', '  for (let speed = 1; ; speed++) {', '    let hours = 0;', '    for (const p of piles) hours += Math.ceil(p / speed);', '    if (hours <= h) return speed;', '  }', '}'],
      slow: { steps: n => n, why: 'One step here is one tested speed, and each test walks over all piles. The answer can be as large as the largest pile, so there can be a billion tests.' },
      learn: 'When a speed is too slow, every smaller speed is too slow as well. So we may jump.',
    },
  ],
  best: { name: 'Search the speed', cx: ['O(n log m)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'bananas in the largest pile', n: [10, 1000, 1000000000] },
  see: () => [
    { note: 'A smaller input: piles 5, 9 and 3, with 5 hours. The index is the speed, and the cell will show the hours. The answer is between 1 and 9. At speed 9, each pile already takes one hour, so more speed saves nothing.', panels: [speeds('no speed is tested yet', [], {}, range(1, 9))] },
    { note: 'We test the middle speed, 5. Each row is one pile. An hour that is only partly used still counts, so we round up: 1 + 2 + 1 = 4 hours. She has 5, so speed 5 works.', panels: [eat(5, [5, 9, 3])] },
    { ask: { q: 'Speed 5 works. It needs 4 hours and 5 are allowed. Which speeds can still be the smallest one that works?', right: '1 to 5', wrong: ['1 to 4', '5 to 9'] },
      note: 'Speeds 6 to 9 work too, but they are not smaller than 5. The 5 itself must stay: maybe no slower speed works. So hi moves to mid, not past it.', panels: [speeds('hi moves to 5', [5], { 5: 'hit', ...mark('out', 6, 7, 8, 9) }, range(1, 5))] },
    { ask: { q: 'The new middle is 3. The piles take 2 + 3 + 1 = 6 hours, and only 5 are allowed. What is ruled out by this one test?', right: 'Speeds 1, 2 and 3', wrong: ['Only speed 3', 'Speeds 3, 4 and 5'], show: [eat(3, [5, 9, 3])] },
      note: 'With a slower speed, no pile gets finished earlier. So the total can only stay the same or grow. Speed 3 has failed, so lo moves one past it, to 4.', panels: [speeds('lo moves to 4', [3, 5], { 3: 'bad', 5: 'hit', ...mark('out', 1, 2, 6, 7, 8, 9) }, range(4, 5))] },
    { ask: { q: 'Speed 4 also needs 6 hours, so lo moves to 5. Now lo and hi are both 5. How do we know that speed 5 works?', right: 'hi moved there after a test that passed', wrong: ['lo moved there, and lo is always a speed that works', 'We do not know it yet, so we test it once more'] },
      note: 'Everything below lo has failed. hi is always a speed that works: a tested one, or the largest pile. When they meet, this is the smallest speed that works.', panels: [speeds('lo and hi meet', [3, 4, 5], { 3: 'bad', 4: 'bad', 5: 'hit', ...mark('out', 1, 2, 6, 7, 8, 9) }, range(5, 5))] },
    { note: 'Here are the hours for all speeds. They never go up, so there is one border between "too slow" and "fast enough". No speed needs exactly 5 hours. That is why the test is "at most h". We needed only 3 tests.', panels: [speeds('hours at every speed, 5 are allowed', [1, 2, 3, 4, 5, 6, 7, 8, 9], { ...mark('bad', 1, 2, 3, 4), ...mark('hit', 5, 6, 7, 8, 9) })] },
  ],
  parts: [
    { name: 'Possible speeds', lines: [2, 2], what: 'The answer is between 1 and the largest pile.', why: 'Speed 0 eats nothing. Above the largest pile, no hour can be saved.' },
    { name: 'Take the middle', lines: [3, 4], what: 'While more than one speed is left, take the one in the middle.', why: 'Whatever the test says, about half of the speeds will go.' },
    { name: 'Move one border', lines: [5, 6], what: 'If mid works, it becomes the new hi. If it is too slow, lo goes to the speed after it.', why: 'A speed that works may be the answer, so we keep it. A speed that failed is never the answer.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the only speed that is left.', why: 'All slower speeds have failed, and this one is known to work.' },
    { name: 'Test one speed', lines: [10, 12], what: 'Add up the hours of all piles, each one rounded up.', why: 'This is the only part that knows about bananas. Other problems of this kind change this test and the range of the search.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Between which speeds can the answer be?', wrong: ['let lo = 1, hi = h;', 'let lo = Math.min(...piles), hi = Math.max(...piles);'], why: ['h counts hours, not bananas. With few hours and big piles, the answer is larger than h.', 'With many hours, she can eat more slowly than the smallest pile. Then the answer is below lo.'] },
      { line: 5, q: 'When is mid fast enough, and where does hi go then?', wrong: ['if (hoursAt(piles, mid) <= h) hi = mid - 1;', 'if (hoursAt(piles, mid) === h) hi = mid;'], why: ['mid works, so it may be the smallest speed. This line throws it away.', 'A speed that needs fewer hours than h also works. Here it is treated as too slow.'] },
      { line: 6, q: 'mid is too slow. Where does lo go?', wrong: ['else lo = mid;'], why: ['With two speeds left, mid is lo itself. Then lo does not move, and the loop never ends.'] },
      { line: 11, q: 'How many hours do all piles need?', wrong: ['let hours = 0; for (const p of piles) hours += Math.floor(p / speed); return hours;', 'let hours = 0; for (const p of piles) hours += p / speed; return hours;'], why: ['The last few bananas of a pile are forgotten. They cost one more hour.', 'This lets her share one hour between two piles. A started hour is a full hour.'] },
    ],
  },
  say: [
    'I cannot calculate the speed directly, because each pile rounds up on its own. But I can test one speed in O(n).',
    'If a speed works, every faster speed works too. So the speeds are first all too slow, and then all fast enough.',
    'I use binary search for the first speed that works, between 1 and the largest pile m.',
    'When the middle speed works, I keep it and look at slower ones. When it fails, I continue after it.',
    'That makes about log m tests with n piles each: O(n log m) time and O(1) space.',
  ],
});

// 33: a rotated row. known: the places the code has looked at; the others are '?'.
const R3 = [6, 7, 1, 2, 3, 4, 5];
const seen = (label, vals, known, cls, ptrs) => row(label, vals.map((v, i) => (known.includes(i) ? v : '?')), cls, ptrs);

DSA.lesson(33, {
  call: (f, d) => f(d.a, d.x),
  hand: {
    ask: 'The target is 0. What is the output?',
    why: 'Counted from 0, the values 4, 5, 6 and 7 fill the indexes 0 to 3. The 0 comes next, at index 4.',
    wrong: [
      [0, 'This is the place of the 0 before the array was rotated. The task asks for its index in the array you got.'],
      [-1, 'This search stops at the 7 and looks only on its left, because 0 is smaller. After a rotation, small values can stand on the right.'],
      [5, 'This counts the places from 1. The indexes start at 0.'],
    ],
  },
  ideas: [
    {
      name: 'Walk along the array', cx: ['O(n)', 'O(1)'],
      say: 'Look at one value after the other until the target is found.',
      code: ['function search(a, x) {', '  for (let i = 0; i < a.length; i++)', '    if (a[i] === x) return i;', '  return -1;', '}'],
      slow: { steps: n => n, why: 'A wrong value rules out only itself. The task asks for O(log n), so each look must rule out half of what is left.' },
      learn: 'To rule out many values with one look, we must use the sorted order.',
    },
    {
      name: 'Plain binary search', cx: ['O(log n)', 'O(1)'],
      say: 'Look at the middle. If the target is smaller, go left. If it is bigger, go right.',
      code: ['function search(a, x) {', '  let lo = 0, hi = a.length - 1;', '  while (lo <= hi) {', '    const m = (lo + hi) >> 1;', '    if (a[m] === x) return m;', '    if (x < a[m]) hi = m - 1; else lo = m + 1;', '  }', '  return -1;', '}'],
      fails: { d: { a: [4, 5, 6, 7, 0, 1, 2], x: 0 }, why: 'The middle value is 7. The target 0 is smaller, so the code goes left and never comes back. But the smaller values 0, 1 and 2 stand on the right of the 7.' },
      learn: 'Comparing with the middle value is only safe where the order is not broken. So first find a half without the drop.',
    },
  ],
  best: { name: 'Trust the sorted half', cx: ['O(log n)', 'O(1)'], steps: n => Math.ceil(Math.log2(n + 1)) },
  sizes: { of: 'values', n: [10, 1000, 5000] },
  see: () => [
    { ask: { q: 'This is example 3, and the code has seen only three values. One place in the array has a drop from a big value to a small one. Where is it?', right: 'Between lo and m', wrong: ['Between m and hi', 'Three values are not enough to know'], show: [seen('6, 2 and 5 are known', R3, [0, 3, 6], { 3: 'on' }, range(0, 6, 3, 'm'))] },
      note: 'From 6 to 2 the values went down, so the drop is in the left half. There is only one drop. So the right half, from 2 to 5, rises all the way: it is sorted. We count m itself to both halves.', panels: [seen('the right half is sorted', R3, [0, 3, 6], { ...mark('sel', 3, 4, 5, 6) }, range(0, 6, 3, 'm')), bars('the whole array, to compare', R3, mark('sel', 3, 4, 5, 6))] },
    { ask: { q: 'We search for 6. The right half is sorted and goes from 2 to 5. Can the 6 be in it?', right: 'No, certainly not', wrong: ['Perhaps, two of its values are unknown', 'Yes, because 6 is bigger than the middle value 2'], show: [seen('the right half is sorted', R3, [0, 3, 6], { ...mark('sel', 3, 4, 5, 6) }, range(0, 6, 3, 'm'))] },
      note: 'In a sorted half, every value lies between its two ends. 6 is above 5, so the whole half goes out in one step. hi moves to m − 1.', panels: [seen('only the left part is left', R3, [0, 3, 6], mark('out', 3, 4, 5, 6), range(0, 2))] },
    { ask: { q: 'The new middle is the 7. The 6 stands at lo and the 1 at hi. Which half is sorted this time?', right: 'The left one, from 6 to 7', wrong: ['The right one, as in the last round', 'Neither, the drop is still in this range'], show: [seen('the range is 6, 7, 1', R3, [0, 1, 2], { 1: 'on', ...mark('out', 3, 4, 5, 6) }, range(0, 2, 1, 'm'))] },
      note: '6 ≤ 7, so there is no drop between lo and m. We must ask this again in each round. The target 6 is between the ends 6 and 7, so we go left, and there it is, at index 0.', panels: [seen('6 is in the sorted half', R3, [0, 1, 2], { 0: 'hit', 1: 'sel', ...mark('out', 2, 3, 4, 5, 6) }, range(0, 0))] },
    { ask: { q: 'The same range, but now we search for 1. The sorted half goes from 6 to 7, so 1 is not in it. What do we do with the other half?', right: 'Go on there: the 1 is there or nowhere', wrong: ['First compare 1 with the two ends of that half', 'Return −1'], show: [seen('the range is 6, 7, 1', R3, [0, 1, 2], { 0: 'sel', 1: 'sel', ...mark('out', 3, 4, 5, 6) }, range(0, 2, 1, 'm'))] },
      note: 'So we never have to ask the half with the drop. The sorted half says yes or no, and that settles both halves. Here lo moves to m + 1.', panels: [seen('lo moves past m', R3, [0, 1, 2], { 2: 'hit', ...mark('out', 0, 1, 3, 4, 5, 6) }, range(2, 2))] },
    { ask: { q: 'Another array, with two values. The middle is rounded down, so m is the same index as lo. The left half is the single 7. Which test finds that it is sorted?', right: 'a[lo] <= a[m]', wrong: ['a[lo] < a[m]', 'a[m] <= a[hi]'], show: [row('lo and m are both 0', [7, 1], { 0: 'on' }, range(0, 1, 0, 'm'))] },
      note: 'One value is always in order. But a[lo] and a[m] are the same value here, so the test needs the equals sign. Without it, the code would trust the right half, and that one drops from 7 to 1.', panels: [row('the left half is just the 7', [7, 1], { 0: 'sel', 1: 'bad' }, range(0, 1, 0, 'm'))] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'The range is the whole array. Go on while it holds at least one value.', why: 'The last single value can be the target too, so lo and hi may be equal. m is tested and then dropped in every round, so the range always gets smaller.' },
    { name: 'Look at the middle', lines: [4, 5], what: 'If the middle value is the target, return its index.', why: 'After this line, m itself is finished. Both moves below may step past it.' },
    { name: 'The left half is sorted', lines: [6, 7], what: 'If x lies from a[lo] up to a[m], go left. In every other case go right.', why: 'a[lo] <= a[m] means there is no drop between them, so these two ends tell the truth.' },
    { name: 'The right half is sorted', lines: [8, 10], what: 'If x lies above a[m] and up to a[hi], go right. In every other case go left.', why: 'The drop is on the left side, so now the ends a[m] and a[hi] can be trusted.' },
    { name: 'Not found', lines: [12, 12], what: 'Return −1 when the range is empty.', why: 'Each round drops only m and a half that cannot hold x. So when nothing is left, x is not in the array.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'The next line uses the left half. How do we know that it is sorted?', wrong: ['if (a[lo] < a[m]) {', 'if (a[lo] <= x) {'], why: ['When lo and m are the same index, the left half is one value, and it is sorted. This line then trusts the right half, which can have the drop.', 'This looks at the target, but the target says nothing about where the drop is. The left half can still have it.'] },
      { line: 7, q: 'The left half is sorted. When do we go left?', wrong: ['if (x < a[m]) hi = m - 1; else lo = m + 1;', 'if (a[lo] < x && x < a[m]) hi = m - 1; else lo = m + 1;'], why: ['The values after the drop are smaller than a[m] too, but they stand on the right.', 'x can be the value at lo itself. This line then goes right and loses it.'] },
      { line: 9, q: 'The right half is sorted. When do we go right?', wrong: ['if (a[m] < x) lo = m + 1; else hi = m - 1;', 'if (a[m] < x && x < a[hi]) lo = m + 1; else hi = m - 1;'], why: ['The big values before the drop are also above a[m], but they stand on the left.', 'x can be the value at hi itself. This line then goes left and loses it.'] },
    ],
  },
  say: [
    'Plain binary search fails, because after the rotation smaller values can stand on the right.',
    'But there is only one drop, so at least one half around the middle is sorted. If the first value is not bigger than the middle one, it is the left half.',
    'In the sorted half, I check the target against both ends. If it fits, I search there. If not, I search the other half.',
    'Each step removes half of the range, so it is O(log n) time and O(1) space.',
  ],
});

// 162: the heights, and what the code knows of them.
const H = [1, 4, 7, 5, 3, 9, 2];

DSA.lesson(162, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Any peak is accepted here. Which of these outputs is right?',
    why: 'Index 2 holds 7, and 7 is larger than its neighbours 4 and 5. Index 5, which holds 9, is right as well.',
    wrong: [
      [7, 'This is the value of a peak. The task asks for its index.'],
      [1, 'Index 1 holds 4. It is larger than the 1 on its left, but the 7 on its right is larger. A peak must win on both sides.'],
      [3, 'This counts the places from 1. The third value is the 7, but its index is 2.'],
    ],
  },
  ideas: [
    {
      name: 'Walk to the first drop', cx: ['O(n)', 'O(1)'],
      say: 'Start on the left. While the next value is higher, go on. The first value that is higher than the next one is a peak.',
      code: ['function findPeakElement(a) {', '  for (let i = 0; i < a.length - 1; i++)', '    if (a[i] > a[i + 1]) return i;', '  return a.length - 1;', '}'],
      slow: { steps: n => n, why: 'When the values only rise, the walk goes through the whole array. The task asks for O(log n).' },
      learn: 'Any peak is accepted, so the walk does not have to start at the left end. It can start anywhere and go uphill.',
    },
  ],
  best: { name: 'Halve towards the hill', cx: ['O(log n)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'values', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'We know only the 5 at mid and the 3 after it. From the 3 to the 5 it goes uphill, to the left. If we keep walking left while it goes up, how does the walk end?', right: 'On a peak, at index 0 at the latest', wrong: ['Perhaps without a peak, if it goes up all the way', 'Always on the largest value of the array'], show: [seen('only two values are known', H, [3, 4], { 3: 'on', 4: 'on' }, range(0, 6, 3))] },
      note: 'Either the values go down at some place, and we stand on a peak. Or they go up as far as index 0. Outside the array it is lower, so then index 0 is a peak. The indexes 0 to 3 surely hold a peak.', panels: [seen('a peak is somewhere in 0 to 3', H, [3, 4], mark('sel', 0, 1, 2, 3), range(0, 6, 3))] },
    { ask: { q: 'We keep the left side. Where should hi go?', right: 'To index 3, because the 5 may be the peak', wrong: ['To index 2, because mid was already tested', 'To index 4, because the 3 may be the peak'] },
      note: 'The 5 already beats its right neighbour. If the value before it is lower, the 5 is the peak. So hi moves to mid, and not to mid − 1.', panels: [seen('hi moves to index 3', H, [3, 4], { 3: 'on', ...mark('out', 4, 5, 6) }, range(0, 3))] },
    { ask: { q: 'We dropped the indexes 4 to 6 without looking at the last two values. Can we lose a peak there?', right: 'Yes, but we need only one peak', wrong: ['No, there is never a peak on the lower side', 'Yes, so we must come back later'] },
      note: 'Here are all values. We did lose the 9, and it is even the highest one. That is allowed, because the task accepts any peak. We are only sure about the side that we keep.', panels: [bars('the 9 is lost, the 7 is kept', H, mark('out', 4, 5, 6), range(0, 3))] },
    { ask: { q: 'The new middle is index 1. It holds 4, and the next value is 7. Where should lo go?', right: 'To index 2, because the 4 is not a peak', wrong: ['To index 1, because mid may be the peak', 'It stays, and hi moves to index 1'], show: [seen('4 is lower than 7', H, [1, 2, 3, 4], { 1: 'on', 2: 'on', ...mark('out', 4, 5, 6) }, range(0, 3, 1))] },
      note: 'Now it goes uphill to the right. Both ends of the range are safe: the 4 before lo is lower than the 7, and the 3 after hi is lower than the 5. So a walk uphill cannot leave the range.', panels: [seen('uphill from both sides', H, [1, 2, 3, 4], { 2: 'sel', 3: 'sel', 1: 'out', 0: 'out', 4: 'out', 5: 'out', 6: 'out' }, range(2, 3))] },
    { note: 'The last comparison: 7 is higher than 5, so hi moves to index 2. One value is left. The value before it is lower and the value after it is lower. This is a peak.', panels: [bars('index 2 is a peak', H, { 2: 'hit', ...mark('out', 0, 1, 3, 4, 5, 6) }, range(2, 2))] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'The range is the whole array.', why: 'Outside both ends it is lower, so there is a peak inside.' },
    { name: 'Take the middle', lines: [3, 4], what: 'While at least two values are left, take the middle index.', why: 'mid is rounded down, so mid + 1 is always inside the range.' },
    { name: 'Go uphill', lines: [5, 6], what: 'Compare mid with the value after it, and keep the higher side.', why: 'If mid is lower than its neighbour, it cannot be a peak and goes out. If it is higher, it can be one and stays.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the only index that is left.', why: 'The range has held a peak in every round, so this value is one.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do we go on?', wrong: ['while (lo <= hi) {'], why: ['When lo and hi meet, mid is the same index. Then hi = mid changes nothing, and the loop never ends.'] },
      { line: 5, q: 'When do we go right, and where does lo go?', wrong: ['if (a[mid] > a[mid + 1]) lo = mid + 1;', 'if (a[mid] < a[mid + 1]) lo = mid;'], why: ['This walks downhill, so the search can end on a low value.', 'mid is lower than the next value, so it is no peak. With two values left, lo stays on it and the loop never ends.'] },
      { line: 6, q: 'The value after mid is lower. What now?', wrong: ['else hi = mid - 1;', 'else lo = mid + 1;'], why: ['mid may be the peak itself. This line can throw away the only peak of the range.', 'Now both cases go right, whatever we compare. The search always ends at the last index.'] },
    ],
  },
  say: [
    'The array is not sorted. But I need only one peak, and a walk uphill always ends on a peak.',
    'So I look at the middle value and the value after it. If the next one is higher, there must be a peak on the right.',
    'If the next one is lower, there is a peak on the left, or the middle value is the peak. So I keep it in the range.',
    'One comparison removes half of the range: O(log n) time and O(1) space.',
  ],
});

// 4: both arrays with their left parts marked, the four values at the cut, and the choices for i.
const P = [1, 3, 8, 9, 15], Q = [7, 11, 18, 19, 21, 25];
const cut = (a, b, i, j, bad = {}) => [
  row(`A gives ${i} to the left part`, a, { ...mark('sel', ...[...a.keys()].filter(k => k < i)), ...(bad.a || {}) }),
  row(`B gives ${j} to the left part`, b, { ...mark('sel', ...[...b.keys()].filter(k => k < j)), ...(bad.b || {}) }),
];
const four = (Al, Ar, Bl, Br, c = {}) => G('the four values at the cut', [[{ v: `Al = ${Al}`, c: c.Al || '' }, { v: `Ar = ${Ar}`, c: c.Ar || '' }], [{ v: `Bl = ${Bl}`, c: c.Bl || '' }, { v: `Br = ${Br}`, c: c.Br || '' }]], { rh: ['A', 'B'], ch: ['last on the left', 'first on the right'] });
const choices = (lo, hi, i, cls = {}) => row('i: how many values A gives', [0, 1, 2, 3, 4, 5], { ...cls, ...(i === undefined ? {} : { [i]: cls[i] || 'on' }) }, range(lo, hi, i, 'i'));

DSA.lesson(4, {
  call: (f, d) => f(d.A, d.B),
  hand: {
    ask: 'What is the median of all values in these two arrays together?',
    why: 'In one sorted list: 1, 3, 7, 8, 9, 11, 15, 18, 19, 21, 25. There are 11 values, so the sixth one is the middle: 11.',
    wrong: [
      [13.25, 'This is the average of the two medians, 8 and 18.5. But the median depends on how all the values mix, not on two middles.'],
      [10, 'This is the average of the fifth and the sixth value, 9 and 11. Two middle values exist only when the total is even.'],
      [8, 'This is the median of the first array alone. The values of the second array count too.'],
    ],
  },
  ideas: [
    {
      name: 'Join and sort', cx: ['O((m + n) log(m + n))', 'O(m + n)'],
      say: 'Put all values into one array, sort it, and take the middle.',
      code: ['function findMedianSortedArrays(A, B) {', '  const all = [...A, ...B].sort((x, y) => x - y);', '  const mid = all.length >> 1;', '  return all.length % 2 ? all[mid] : (all[mid - 1] + all[mid]) / 2;', '}'],
      slow: { steps: n => n * Math.log2(n), why: 'It sorts values that were sorted already. And it puts every value in its place, but we use only one or two of them.' },
      learn: 'Both arrays are sorted, so the smallest value left is always at the front of one of them.',
    },
    {
      name: 'Walk to the middle', cx: ['O(m + n)', 'O(1)'],
      say: 'Always take the smaller front value, as in a merge. Stop at the middle. Remember only the last two values taken.',
      code: ['function findMedianSortedArrays(A, B) {', '  const total = A.length + B.length;', '  let i = 0, j = 0, before = 0, now = 0;', '  for (let k = 0; k <= total >> 1; k++) {', '    before = now;', '    if (j === B.length || (i < A.length && A[i] <= B[j])) now = A[i++];', '    else now = B[j++];', '  }', '  return total % 2 ? now : (before + now) / 2;', '}'],
      slow: { steps: n => Math.floor(n / 2) + 1, why: 'This is a good answer to say first. But it takes the values one by one, half of them all. The task asks for O(log(m + n)).' },
      learn: 'At the end, i values came from A and j from B. If we knew these two numbers, we could skip the whole walk.',
    },
  ],
  best: { name: 'Search the cut', cx: ['O(log min(m, n))', 'O(1)'], steps: n => Math.ceil(Math.log2(n / 2 + 1)) },
  sizes: { of: 'values in both arrays', n: [10, 100, 2000] },
  see: () => [
    { note: 'A small input first. With 5 values, the median is the third one. So the left part takes 3 values: 2, 3 and 4. One comes from A and two from B. Both arrays are sorted, so it is always a front piece of each. Its largest value, 4, is the median.', panels: [row('all values, sorted', [2, 3, 4, 6, 9], mark('sel', 0, 1, 2)), ...cut([2, 6], [3, 4, 9], 1, 2)] },
    { ask: { q: 'Example 1 has 11 values, so the left part must hold 6 of them. We try i = 2: A gives its first two values. How many must B give?', right: '4', wrong: ['2, the same number as A', 'Any number, so we must try them all'], show: [row('A', P), row('B', Q)] },
      note: 'B gives j values, and j is always 6 − i. So there is only one number to search. i can be 0 to 5, and lo and hi mark the choices that are left. We start in the middle, at 2.', panels: [choices(0, 5, 2), ...cut(P, Q, 2, 4)] },
    { ask: { q: 'The left part is right when none of its values is larger than a value on the right. Which comparisons are enough to check this?', right: '3 with 21, and 19 with 8', wrong: ['3 with 8, and 19 with 21', 'All 6 left values with all 5 right values'] },
      note: 'Inside one array the order is given. So we compare only across. Al and Bl are the largest left values, Ar and Br the smallest right ones. Here 3 ≤ 21 is fine, but 19 ≤ 8 is false.', panels: [...cut(P, Q, 2, 4, { a: { 2: 'bad' }, b: { 3: 'bad' } }), four(3, 8, 19, 21, { Al: 'sel', Ar: 'bad', Bl: 'bad', Br: '' })] },
    { ask: { q: 'The 19 is too large for the left, and the 8 is too small for the right. Suppose A gives one value fewer, so i = 1. What happens to Bl and Ar?', right: 'Bl grows to 21, and Ar falls to 3', wrong: ['Bl falls to 18, and Ar grows to 9', 'Bl stays 19, and Ar falls to 3'] },
      note: 'When A gives fewer, B must give more. So Bl moves right in B and can only grow. Ar moves left in A and can only fall. The failed test Bl ≤ Ar gets worse, so i = 0 and i = 1 are out together with 2. A must give more: lo = i + 1 = 3.', panels: [G('the failed test for i = 2 and below', [[6, 5, 4].map(v => ({ v, c: '' })), [25, 21, 19].map(v => ({ v, c: 'bad' })), [1, 3, 8].map(v => ({ v, c: 'bad' }))], { rh: ['j', 'Bl', 'Ar'], ch: ['i = 0', 'i = 1', 'i = 2'] }), choices(3, 5, undefined, mark('out', 0, 1, 2))] },
    { ask: { q: 'Before we go on, look at i = 5. A gives all its values, so nothing of A is on the right. Which value for Ar makes the test Bl ≤ Ar pass every time?', right: '∞', wrong: ['0', '−∞'], show: cut(P, Q, 5, 1) },
      note: 'An empty right side counts as ∞ and an empty left side as −∞, so they never fail a test. Here the other test fails: 15 is larger than 11. A gives too many, so hi would move to i − 1. The table shows all choices. Each test changes only once, so a "no" tells us the direction.', panels: [four(15, '∞', 7, 11, { Al: 'bad', Br: 'bad', Bl: 'sel' }), G('both tests for every i', [['no', 'no', 'no', 'no', 'yes', 'yes'], ['yes', 'yes', 'yes', 'yes', 'yes', 'no']].map(r => r.map(v => ({ v, c: v === 'yes' ? 'hit' : 'bad' }))), { rh: ['Bl ≤ Ar', 'Al ≤ Br'], ch: ['0', '1', '2', '3', '4', '5'] })] },
    { ask: { q: 'Back to the search. The middle of 3, 4, 5 is i = 4, so j = 2. Both tests pass: 9 ≤ 18 and 11 ≤ 15. Which value is the median?', right: '11, the largest one on the left', wrong: ['9, the last one that A gives', '15, the smallest one on the right'], show: [...cut(P, Q, 4, 2), four(9, 15, 11, 18, { Al: 'sel', Bl: 'sel' })] },
      note: 'The left part now holds the 6 smallest of the 11 values. The sixth one is the largest of them: the larger of Al and Bl. For an odd total, the left part gets the extra value. That is why its size, half, is (11 + 1) ÷ 2.', panels: [...cut(P, Q, 4, 2, { b: { 1: 'hit' } }), four(9, 15, 11, 18, { Al: 'sel', Bl: 'hit' })] },
    { ask: { q: 'Example 2 has an even total, 4 values. The cut is right: 1 and 2 are left, 3 and 4 are right. Which two values make the median?', right: 'The largest left one and the smallest right one', wrong: ['The two largest values of the left part', 'The last left value of A and the last left value of B'], show: cut([1, 2], [3, 4], 2, 0) },
      note: 'Both parts are equally long, so the two middle values stand on the two sides of the cut. (2 + 3) ÷ 2 = 2.5. The −∞ never wins as the largest, and the ∞ never wins as the smallest.', panels: [...cut([1, 2], [3, 4], 2, 0, { a: { 1: 'hit' }, b: { 0: 'hit' } }), four(2, '∞', '−∞', 3, { Al: 'hit', Br: 'hit' })] },
    { ask: { q: 'In example 3, A is the longer array. The left part needs 3 of the 5 values. What happens if we try i = 0?', right: 'B must give 3 values, but it has only one', wrong: ['B gives its one value, and the left part is ready', 'j becomes 0, so the left part is empty'], show: [row('A', [5, 9, 14, 20]), row('B', [7])] },
      note: 'So we swap the arrays when A is longer. The shorter one can never give too many, and the longer one always has enough for the rest. There are also fewer choices for i.', panels: [row('A, after the swap: gives 0 or 1', [7], mark('sel', 0)), row('B, after the swap: gives 3 or 2', [5, 9, 14, 20], mark('sel', 0, 1))] },
  ],
  parts: [
    { name: 'Shorter array first', lines: [2, 3], what: 'Make A the shorter array. half is the size of the left part.', why: 'Then half − i always fits into B. The + 1 gives the extra value to the left part when the total is odd.' },
    { name: 'All choices for i', lines: [4, 5], what: 'A can give 0, 1, 2 and so on, up to all m values.', why: 'hi is m and not m − 1. We search a number of values, not an index. A choice that fails is dropped, so the loop runs while lo <= hi.' },
    { name: 'Try one cut', lines: [6, 6], what: 'Take the middle choice for i. B gives the rest.', why: 'The left part must always hold exactly half values.' },
    { name: 'The four border values', lines: [7, 8], what: 'Read the last left and the first right value of each array.', why: 'If a side is empty, −∞ or ∞ takes its place, and no test can fail because of it.' },
    { name: 'Is the cut right?', lines: [9, 9], what: 'Compare across the arrays. If both tests pass, the median is next to the cut.', why: 'Odd total: the largest left value. Even total: the average of the largest left and the smallest right value.' },
    { name: 'Move i', lines: [10, 10], what: 'If Al is too big, A gives too many, so go down. If not, Bl is too big, so go up.', why: 'If Al > Br, a larger i makes Al grow and Br fall, or leaves them equal. So every larger i fails too. The other case is the mirror.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How many values belong to the left part?', wrong: ['const m = A.length, n = B.length, half = (m + n) >> 1;'], why: ['For an odd total, the middle value is now on the right. But line 9 returns the largest value on the left.'] },
      { line: 6, q: 'A gives i values. How many does B give?', wrong: ['const i = (lo + hi) >> 1, j = n >> 1;', 'const i = (lo + hi) >> 1, j = n - i;'], why: ['B is always cut in its own middle. Then the left part has the wrong size for most i.', 'The left part now holds n values. That is too many when B is much longer than A.'] },
      { line: 9, q: 'When is the cut right, and what is the median then?', wrong: ['if (Al <= Ar && Bl <= Br) return (m + n) % 2 ? Math.max(Al, Bl) : (Math.max(Al, Bl) + Math.min(Ar, Br)) / 2;', 'if (Al <= Br && Bl <= Ar) return Math.max(Al, Bl);'], why: ['This compares inside each array. Both are sorted, so it is always true, and the first cut is accepted.', 'This is right for an odd total. For an even total, the second middle value is on the right side.'] },
      { line: 10, q: 'The cut is wrong. Which way does i go?', wrong: ['if (Al > Br) lo = i + 1; else hi = i - 1;', 'if (Al > Br) hi = i; else lo = i;'], why: ['When Al is too big, A already gives too many. This line lets it give even more.', 'This i has failed, but it stays in the range. With two choices left, the same cut is tried forever.'] },
    ],
  },
  say: [
    'A merge up to the middle is O(m + n). But I only need to know how many values of the left half come from each array.',
    'If A gives i values, B gives half minus i. So I search one number, i, in the shorter array.',
    'The cut is right when the last left value of each array is not larger than the first right value of the other one.',
    'If the left value of A is too big, A must give fewer, because giving more only makes it worse. If the one of B is too big, A must give more.',
    'Then the median is the largest left value, or its average with the smallest right value. That is O(log min(m, n)) time and O(1) space.',
  ],
});

// 2300: the sorted potions with one more place, "end", and the products of one spell.
const T = [1, 2, 3, 4, 5];
const shelf = (label, cls, ptrs) => row(label, [...T, 'end'], cls, ptrs);

DSA.lesson(2300, {
  hand: {
    ask: 'For each spell, how many potions give a product of at least 7?',
    why: 'Spell 5 works with 2, 3, 4 and 5. Spell 1 gives at most 5, so it works with none. Spell 3 works with 3, 4 and 5. The counts are 4, 0, 3.',
    wrong: [
      [[1, 5, 2], 'These are the potions that are too weak for each spell. The task counts the ones that reach 7.'],
      [[0, 3, 4], 'The counts are right, but they belong to the spells in sorted order. The output must follow the input: 5, 1, 3.'],
    ],
  },
  ideas: [
    {
      name: 'Try all pairs', cx: ['O(n × m)', 'O(1)'],
      say: 'For each spell, multiply it with every potion and count the products that are large enough.',
      code: ['function successfulPairs(spells, potions, success) {', '  const out = [];', '  for (const spell of spells) {', '    let count = 0;', '    for (const potion of potions) if (spell * potion >= success) count++;', '    out.push(count);', '  }', '  return out;', '}'],
      slow: { steps: n => n * n, why: 'With 100,000 spells and as many potions, these are 10 billion products. And for every spell the code reads the potions as if it had never seen them.' },
      learn: 'If a potion is strong enough for a spell, every stronger potion is strong enough too.',
    },
  ],
  best: { name: 'Sort, find the border', cx: ['O((n + m) log m)', 'O(1)'], steps: n => 2 * n * Math.ceil(Math.log2(n)) },
  sizes: { of: 'spells, and as many potions', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'Take a spell of 2 and success = 7. The potions 4 and 5 work. We may change the order of the potions, because we only count. Where do the working ones stand after sorting?', right: 'Side by side at the right end', wrong: ['Side by side, but the place depends on the input order', 'Still mixed with the weak ones'], show: [row('potions, not sorted', [4, 1, 5, 2, 3], mark('hit', 0, 2))] },
      note: 'First come all potions that are too weak, then all that work. So we do not have to count one by one. We only need the border, the first potion that works.', panels: [row('potions, sorted', T, mark('hit', 3, 4))] },
    { ask: { q: 'Now spell 3 of example 1. The middle potion is 3, and 3 × 3 = 9 is at least 7. What does this one product tell us?', right: 'The first potion that works is here or further left', wrong: ['The first potion that works is exactly here', 'The first potion that works is further right'], show: [shelf('spell 3: test the middle', { 2: 'on' }, range(0, 5, 2))] },
      note: 'The potions 4 and 5 are stronger, so they work without a test. A weaker one may work too, so the search goes on to the left. hi moves to mid and keeps it as a possible border.', panels: [shelf('hi moves to index 2', mark('hit', 2, 3, 4), range(0, 2))] },
    { ask: { q: 'The new middle is index 1: 3 × 2 = 6 is too weak, so lo moves to 2 and meets hi. How many potions work for spell 3?', right: '3, which is 5 − lo', wrong: ['2, which is lo', '4, because the potion before lo counts too'] },
      note: 'lo is the index of the first potion that works. Before it stand exactly lo weak potions: here 2. All others work. With m for the number of potions, the count is m − lo = 5 − 2 = 3.', panels: [shelf('the border is at index 2', { ...mark('out', 0, 1), ...mark('hit', 2, 3, 4) }, range(2, 2))] },
    { ask: { q: 'Spell 1 is weak: even 1 × 5 = 5 is below 7. The count must be 0, and the count is 5 − lo. Where must lo end?', right: 'At index 5, one place after the last potion', wrong: ['At index 4, on the last potion', 'At index 0, because nothing was found'], show: [shelf('spell 1: no potion works', {}, range(0, 5))] },
      note: 'So the search must be able to reach this extra place. That is why hi starts at m, and not at the last index m − 1. No product is read there, because mid is always smaller than hi.', panels: [shelf('the border is after all potions', mark('out', 0, 1, 2, 3, 4), range(5, 5))] },
    { note: 'All products of example 1. Every spell has its own border, but they all use the same sorted potions. So we sort only once. The spells stay as they are, because the output follows their order.', panels: [G('spell × potion, at least 7 is marked', [5, 1, 3].map(s => T.map(p => ({ v: s * p, c: s * p >= 7 ? 'hit' : 'out' }))), { rh: ['spell 5', 'spell 1', 'spell 3'], ch: T.map(String) })] },
  ],
  parts: [
    { name: 'Sort the potions', lines: [2, 3], what: 'Sort the potions as numbers, once. out will hold one count for each spell.', why: 'After this, the weak potions stand before the strong ones for every spell.' },
    { name: 'Start one search', lines: [4, 5], what: 'For each spell, the border can be at any index from 0 to m.', why: 'Index 0 means that all potions work. Index m means that none does.' },
    { name: 'Look at the middle', lines: [6, 7], what: 'While more than one place is possible, take the middle one.', why: 'mid is always below hi, so potions[mid] exists.' },
    { name: 'Move one border', lines: [8, 9], what: 'If the potion works, keep it as hi. If it is too weak, continue after it.', why: 'We look for the first potion that works, not for just any of them.' },
    { name: 'Count', lines: [11, 11], what: 'Add m − lo to the output.', why: 'The potions from lo to the end all work, and nobody has to visit them.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the counts.', why: 'They were added in the order of the spells.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'At which places can the border be?', wrong: ['let lo = 0, hi = m - 1;'], why: ['When no potion works, lo stops on the last potion. It is then counted, although it is too weak.'] },
      { line: 8, q: 'When does the middle potion work, and where does hi go then?', wrong: ['if (spell * potions[mid] > success) hi = mid;', 'if (spell * potions[mid] >= success) hi = mid - 1;'], why: ['A product that is equal to success counts too. This line calls it too weak.', 'mid may be the first potion that works. This line drops it, so the border can end too far left.'] },
      { line: 11, q: 'The border is found. How many potions work?', wrong: ['out.push(lo);', 'out.push(m - lo - 1);'], why: ['lo is the number of potions that are too weak.', 'The potion at lo works too. This line forgets to count it.'] },
    ],
  },
  say: [
    'Testing all pairs is n times m, which is too much for 100,000 of each.',
    'For one spell, once a potion is strong enough, all stronger ones are too. So I sort the potions once.',
    'For each spell, I use binary search to find the first potion that works. The count is m minus that index.',
    'The search can end at m, which means that no potion works and the count is 0.',
    'That is O(m log m) for sorting and O(n log m) for the searches. The spells keep their order.',
  ],
});
})();
