// Full lessons for js/problems/tp-3.js: a read pointer and a write pointer that move the same way.
(() => {
// 287: nums = [2, 5, 1, 1, 4, 3] as arrows from index to index. on: { index: class }, lab: { index: text under it }, hot: arrows into 1.
const N287 = [2, 5, 1, 1, 4, 3];
const spots = { 0: [0, 0.4], 2: [0.24, 0.4], 1: [0.48, 0.4], 5: [0.8, 0.1], 3: [0.8, 0.7], 4: [0.1, 0.9] };
const arrows = (label, on = {}, lab = {}) => GR(label,
  Object.keys(spots).map(k => ({ id: Number(k), v: Number(k), x: spots[k][0], y: spots[k][1], c: on[k] || '', lab: lab[k] || (k === '4' ? 'to itself' : '') })),
  [[0, 2], [2, 1], [1, 5], [5, 3], [3, 1]].map(([a, b]) => ({ a, b, c: '', dir: true })));

DSA.lesson(287, {
  hand: {
    preset: 2,
    ask: 'One number in this array appears more than once. What do we return?',
    why: 'The 1 stands at index 2 and at index 3. All other numbers appear once.',
    wrong: [
      [3, 'This is the index where the 1 appears again. The task asks for the number, not for its place.'],
      [2, 'This is how many times the 1 appears. The task asks for the number itself.'],
    ],
  },
  ideas: [
    {
      name: 'Remember all numbers', cx: ['O(n)', 'O(n)'],
      say: 'Put each number into a set. The first number that is already in the set is the answer.',
      code: ['function findDuplicate(nums) {', '  const seen = new Set();', '  for (const x of nums) {', '    if (seen.has(x)) return x;', '    seen.add(x);', '  }', '}'],
      extra: 'It is right and fast. But the set can hold n numbers, and only O(1) extra space is allowed. Sorting is no way out, because it changes the array.',
      learn: 'There is one fact we have not used: every value lies between 1 and n, so every value is also an index.',
    },
    {
      name: 'Walk by index', cx: ['O(n)', 'O(n)'],
      say: 'Read each value as the next index to visit. Start at index 0 and jump. Stop at the first index that you reach twice.',
      code: ['function findDuplicate(nums) {', '  const visited = new Set();', '  let i = 0;', '  while (!visited.has(i)) {', '    visited.add(i);', '    i = nums[i];', '  }', '  return i;', '}'],
      extra: 'It is right, but the set is still there. It has only one job now: to tell us where the walk starts to go round.',
      learn: 'The walk runs into a loop, and the first index of that loop is the answer. We must find it without a set.',
    },
  ],
  best: { name: 'Slow and fast pointer', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'Index 0 holds 2, so an arrow goes from 0 to 2, and so on. Follow the arrows from 0. There are only six places, so you must come back to one of them: the walk ends in a loop. Index 4 is never reached.', panels: [A('nums', N287), arrows('each index points to the index it holds')] },
    { ask: { q: 'The 1 stands in the array twice. What does that mean for the arrows?', right: 'Two arrows end at index 1', wrong: ['Two arrows start at index 1', 'Index 1 points to itself'] },
      note: 'No value is 0, so no arrow comes back to 0. The walk starts outside the loop. So two arrows end at the entrance: one from the path (index 2), one from the loop (index 3). Two places hold the same value, so the entrance is the repeated number.', panels: [A('nums', N287, { cls: i => (i === 2 || i === 3 ? 'on' : '') }), arrows('two arrows into 1', { 1: 'hit', 2: 'on', 3: 'on' }, { 1: 'entrance' })] },
    { note: 'To find the entrance without a set, we first need two pointers inside the loop. slow makes one step at a time, fast makes two. After two moves slow is at 1 and fast is at 3, one step behind slow.', panels: [arrows('after two moves', { 1: 'on', 3: 'r2' }, { 1: 'slow', 3: 'fast' })] },
    { ask: { q: 'Both now go round the loop, and fast is one step behind slow. In any loop, what does one move do to the gap behind slow?', right: 'It makes the gap one smaller', wrong: ['It makes the gap one bigger', 'It can jump from 1 to −1, past slow'] },
      note: 'Fast gains exactly one step per move. So the gap behind slow goes down by one until it is 0. Here they meet at 5. This is a place in the loop, but it is not the entrance.', panels: [arrows('after three moves slow and fast are both at 5', { 5: 'hit' })] },
    { ask: { q: 'slow made 3 steps, fast made 6. So fast went 3 steps further, and still both stand on 5. What do we know about these 3 steps?', right: 'They are full rounds of the loop', wrong: ['They lead from index 0 to the entrance', 'They are half of the loop'] },
      note: 'Here is the walk, with the step number under each index. From 5 you only get back to 5 by full rounds. Here 3 steps are one round, in another array they can be several. Fast is always twice as fast, so the steps of slow are always full rounds.', panels: [A('the walk from index 0', [0, 2, 1, 5, 3, 1, 5], { cls: i => (i === 3 || i === 6 ? 'hit' : ''), ptrs: [{ n: 'slow', i: 3, c: 'p1' }, { n: 'fast', i: 6, c: 'p2' }] })] },
    { note: 'Now slow goes back to index 0, and fast stays on 5. The walk reaches 5 at step 3, so fast is 3 steps ahead: full rounds. From now on both make single steps, so this distance never changes.', panels: [A('the same walk, fast is 3 steps ahead', [0, 2, 1, 5, 3, 1, 5], { cls: i => (i === 0 ? 'on' : i === 3 ? 'r2' : ''), ptrs: [{ n: 'slow', i: 0, c: 'p1' }, { n: 'fast', i: 3, c: 'p2' }] })] },
    { ask: { q: 'Where do slow and fast stand on the same index for the first time?', right: 'At the entrance, index 1', wrong: ['At index 5, where they met before', 'Nowhere, the distance of 3 steps never closes'] },
      note: 'On the path they cannot be equal: slow is outside the loop, fast is inside. The first loop place that slow reaches is the entrance. Fast is full rounds ahead, so it stands on the same place. The answer is 1.', panels: [A('two steps later', [0, 2, 1, 5, 3, 1, 5], { cls: i => (i === 2 || i === 5 ? 'hit' : ''), ptrs: [{ n: 'slow', i: 2, c: 'p1' }, { n: 'fast', i: 5, c: 'p2' }] }), arrows('both reach the entrance', { 1: 'hit' }, { 1: 'slow, fast' })] },
  ],
  parts: [
    { name: 'First steps', lines: [2, 2], what: 'From index 0, slow takes one step and fast takes two.', why: 'If both began on 0, they would be equal at once, and the first loop would not run.' },
    { name: 'Meet in the loop', lines: [3, 6], what: 'Move slow by one and fast by two until they stand on the same index.', why: 'Now fast is ahead by full rounds only. The second phase needs exactly this.' },
    { name: 'Restart one', lines: [7, 7], what: 'Put slow back on index 0. Leave fast where they met.', why: 'The distance between them is now a number of full rounds.' },
    { name: 'Walk to the entrance', lines: [8, 11], what: 'Move both by one step until they are equal.', why: 'Until slow enters the loop, they cannot be equal. When it does, fast is full rounds ahead, so on the same index.' },
    { name: 'Answer', lines: [12, 12], what: 'Return the index where they stand.', why: 'Two places hold this index as their value, so it is the repeated number.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where do the two pointers stand before the first test?', wrong: ['let slow = 0, fast = 0;', 'let slow = 0, fast = nums[0];'], why: ['Both are equal already, so no loop runs and the answer is 0.', 'Fast must have made twice as many steps as slow. Here it is one step too far, and the second phase misses the entrance.'] },
      { line: 7, q: 'They have met. What does slow do now?', wrong: ['slow = nums[0];', 'slow = fast;'], why: ['That is one step after the start. The distance to fast is no longer a number of full rounds.', 'They are equal then, so the second loop does not run. You return the meeting place, not the entrance.'] },
      { line: 10, q: 'How does fast move in the second phase?', wrong: ['fast = nums[nums[fast]];'], why: ['With two steps the distance changes on every move. The pointers can then miss each other at the entrance.'] },
    ],
  },
  say: [
    'Every value lies between 1 and n, so I can read it as an arrow to an index.',
    'Nothing points to index 0, so the walk from 0 enters a loop. The entrance has two arrows into it, so it is the repeated number.',
    'A slow and a fast pointer meet inside the loop, because fast comes one step closer on every move.',
    'At that moment fast is ahead by full rounds. I restart slow at 0 and move both by one. When slow enters the loop, fast stands on the same index: the entrance.',
    'That is O(n) time and O(1) space, and the array is never changed.',
  ],
});

// 27, 26, 80, 283: a row with the write place w and the read place r. cls colours the cells.
const row = (label, a, w, r, cls) => A(label, a, { cls, ptrs: [{ n: 'w', i: w, c: 'p2' }, { n: 'r', i: r, c: 'p1' }].filter(p => p.i < a.length) });
// Kept values in front of w are green, places between w and r are free, r is the current one. more: { index: class } wins.
const kept = (w, r, free = 'out', more = {}) => i => more[i] || (i < w ? 'hit' : i === r ? 'on' : i < r ? free : '');

DSA.lesson(27, {
  hand: {
    ask: 'Remove every 2 from this array. Which values are kept?',
    why: 'Only the three 2s go. The values 0, 1, 3, 0 and 4 stay, so k is 5.',
    wrong: [
      [[0, 1, 3, 4], 'Here one 0 is lost as well. Only copies of val are removed. Other values may repeat.'],
      [[2, 2, 2], 'These are the values that must go. The front of the array must hold the others.'],
    ],
  },
  ideas: [
    {
      name: 'Delete in the loop', cx: ['O(n²)', 'O(1)'],
      say: 'Walk over the array. When you see val, cut it out with splice. At the end the length is the answer.',
      code: ['function removeElement(nums, val) {', '  for (let i = 0; i < nums.length; i++) {', '    if (nums[i] === val) nums.splice(i, 1);', '  }', '  return nums.length;', '}'],
      fails: { d: { nums: [0, 1, 2, 2, 3, 0, 4, 2], val: 2 }, why: 'The cut at index 2 moves the second 2 from index 3 to index 2. Then i goes on to 3, so nobody looks at that 2. Each cut also shifts the whole rest, so the work grows as n² on long arrays.' },
      learn: 'Cutting moves values that we have not read yet. Do not take the bad values out. Collect the good ones.',
    },
    {
      name: 'Collect in a new list', cx: ['O(n)', 'O(n)'],
      say: 'Put every value that is not val into a new list. Then copy the list to the front of nums.',
      code: ['function removeElement(nums, val) {', '  const kept = [];', '  for (const x of nums) {', '    if (x !== val) kept.push(x);', '  }', '  for (let i = 0; i < kept.length; i++) nums[i] = kept[i];', '  return kept.length;', '}'],
      extra: 'It is right and fast. But the list can be as long as nums, and the task forbids a second array.',
      learn: 'We already know where a kept value will end: its place is the number of values kept before it.',
    },
  ],
  best: { name: 'Read and write pointer', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'Let the list grow inside nums. r reads and w is the next place to write. 0 and 1 are kept, so w is 2. That is also the number of kept values.', panels: [row('two values are kept', [0, 1, 2, 2, 3, 0, 4, 2], 2, 2, kept(2, 2))] },
    { note: 'r passes both 2s, and w waits. Now r stands on the 3. This value stays, and its place is index 2.', panels: [row('w waits, r goes on', [0, 1, 2, 2, 3, 0, 4, 2], 2, 4, kept(2, 4))] },
    { ask: { q: 'We write the 3 at index 2. What about the value that stands there now?', right: 'It is not needed, we can write over it', wrong: ['It must be saved first, so we swap the two values', 'It must move, so we shift the rest to the right'] },
      note: 'r has already read index 2 and decided about it. So the write loses nothing. The old 3 at index 4 may stay there, because that place is free now too.', panels: [row('3 is written at index 2', [0, 1, 3, 2, 3, 0, 4, 2], 3, 5, kept(3, 5))] },
    { ask: { q: 'Could w ever pass r and write over a value that nobody has read?', right: 'No, w moves at most once per step of r', wrong: ['Yes, when many good values stand in a row', 'No, because r starts one place ahead of w'] },
      note: 'w counts the kept values and r counts the values read. You cannot keep more than you read. The gap between them is the number of 2s passed so far: here 6 − 4 = 2.', panels: [row('the gap is the number of removed values', [0, 1, 3, 0, 3, 0, 4, 2], 4, 6, kept(4, 6))] },
    { ask: { q: 'r still has to read the 4 and the last 2. What will stand behind the kept values at the end?', right: 'Old values, and nobody reads them', wrong: ['All three copies of 2, moved to the end', 'Zeroes, because these places are empty'] },
      note: 'The 4 goes to index 4 and the last 2 is skipped. w is 5, so the answer is the first 5 places. The rest needs no cleaning.', panels: [row('the end: w = 5', [0, 1, 3, 0, 4, 0, 4, 2], 5, 8, kept(5, 8))] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'The first kept value will go to index 0.', why: 'Nothing is kept yet, and w is always the number of kept values.' },
    { name: 'Read all', lines: [3, 3], what: 'r visits every place once.', why: 'No value is cut out, so nothing shifts and no value is missed.' },
    { name: 'Keep the good ones', lines: [4, 6], what: 'If the value is not val, write it at w and move w on.', why: 'For a copy of val nothing happens. w stays, so the next good value takes the free place.' },
    { name: 'Answer', lines: [9, 9], what: 'Return w.', why: 'It went up once for each kept value, so it is the count k.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which values do we write to the front?', wrong: ['if (nums[r] === val) {', 'if (nums[w] !== val) {'], why: ['This collects the values that must go.', 'w is the place to write. The question is about the value that r reads. Once w stands on a val, nothing is written any more.'] },
      { line: 5, q: 'How does the value get to its place?', wrong: ['nums[r] = nums[w];', 'nums[w] = val;'], why: ['This is the wrong direction. It writes an old value over the one we want to keep.', 'val is the number we remove. The value to keep stands at r.'] },
      { line: 9, q: 'What is k at the end?', wrong: ['return w - 1;', 'return nums.length;'], why: ['w − 1 is the index of the last kept value. The count is one more.', 'The array keeps its old length. The places from w on do not count.'] },
    ],
  },
  say: [
    'I do not delete anything, because each delete shifts the rest of the array.',
    'One pointer reads every value. The other marks where the next kept value goes.',
    'The write pointer never passes the read pointer, so I only write over values that I have already read.',
    'At the end the write pointer is the number of kept values. That is O(n) time and O(1) space.',
  ],
});

DSA.lesson(26, {
  hand: {
    ask: 'Keep each different value once. What stands at the front of the array?',
    why: 'The different values are 0, 1, 2 and 3. Each one stays once, so k is 4.',
    wrong: [
      [[3], 'This keeps only the value that has no copy. But a value with copies stays too, once.'],
      [[0, 0, 1, 1, 2, 2, 3], 'Here a value may stay twice. This task allows one copy of each value.'],
    ],
  },
  ideas: [
    {
      name: 'Use a set', cx: ['O(n)', 'O(n)'],
      say: 'A set holds each value once. Put all values into a set, then copy the set to the front of nums.',
      code: ['function removeDuplicates(nums) {', '  const kept = [...new Set(nums)];', '  for (let i = 0; i < kept.length; i++) nums[i] = kept[i];', '  return kept.length;', '}'],
      extra: 'It is right and fast. But it stores all the different values a second time. It would do the same for an unsorted array, so it does not use what the task gives us.',
      learn: 'The set answers one question: did I keep this value before? In a sorted array there must be a cheaper way to know.',
    },
  ],
  best: { name: 'Read and write pointer', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [0, 0, 1, 1, 1, 2, 2, 3];
    return [
      { note: 'The array is sorted, so all copies of a value stand side by side. We need one value from each group.', panels: [A('four groups', a, { cls: (i, v) => (v % 2 ? 'sel' : 'pre') })] },
      { note: 'The first value always stays. So w, the next place to write, starts at 1. r reads the second 0. It is equal to the kept 0, so it is a copy and w waits.', panels: [row('the second 0 is a copy', a, 1, 1, kept(1, 1))] },
      { note: 'Then r reads a 1. It is not equal to the kept 0, so a new group begins. We write the 1 at index 1, and w moves to 2.', panels: [row('1 is new', [0, 1, 1, 1, 1, 2, 2, 3], 2, 2, kept(2, 2))] },
      { ask: { q: 'Next r reads the 1 at index 3. The kept values are 0 and 1. With which of them must we compare it?', right: 'Only with the last one kept', wrong: ['With all of them, any one could be equal', 'Only with the first one kept'] },
        note: 'The values never go down. The last kept value is the largest so far, so every older one is smaller than what r reads now. One comparison does the work of the set. The 1s at index 3 and 4 are copies.', panels: [row('compare with the last kept value', [0, 1, 1, 1, 1, 2, 2, 3], 2, 4, kept(2, 4, 'out', { 1: 'sel' }))] },
      { ask: { q: 'r moves on to the 2 at index 5. It is new. Where do we write it?', right: 'At index 2, over an old 1', wrong: ['Nowhere, it can stay at index 5', 'At index 1, over the last kept value'] },
        note: 'The 1 at index 2 was read before, and its value is safe at index 1. So index 2 is free, and the kept part has no hole.', panels: [row('2 is written at index 2', [0, 1, 2, 1, 1, 2, 2, 3], 3, 5, kept(3, 5))] },
      { note: 'The second 2 is a copy. The 3 is new and goes to index 3. Now w is 4: four values are kept, and the places from index 4 on do not matter.', panels: [row('the end: w = 4', [0, 1, 2, 3, 1, 2, 2, 3], 4, 8, kept(4, 8))] },
    ];
  },
  parts: [
    { name: 'Keep the first', lines: [2, 2], what: 'Start with w = 1, so nums[0] is already kept.', why: 'The first value has nothing before it, so it cannot be a copy.' },
    { name: 'Read the rest', lines: [3, 3], what: 'r goes from index 1 to the end.', why: 'Index 0 is done.' },
    { name: 'Keep a new value', lines: [4, 6], what: 'If the value differs from nums[w − 1], write it at w and move w on.', why: 'nums[w − 1] is the last kept value. Equal means copy, different means a new group.' },
    { name: 'Answer', lines: [9, 9], what: 'Return w.', why: 'The kept values fill the places 0 to w − 1, and that is w values.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where will the next new value be written?', wrong: ['let w = 0;'], why: ['Index 0 already holds a kept value. With w = 0 there is no last kept value, and the first write destroys nums[0].'] },
      { line: 4, q: 'When is the value at r new?', wrong: ['if (nums[r] !== nums[w]) {', 'if (nums[r] !== nums[0]) {'], why: ['nums[w] is the free place, not a kept value. In [4, 5, 6] w and r both start on the 5. It is compared with itself, so it is lost.', 'This only finds copies of the first value. All copies of later values are kept.'] },
      { line: 5, q: 'Where does the new value go?', wrong: ['nums[w - 1] = nums[r];', 'nums[w + 1] = nums[r];'], why: ['That place holds the last kept value, and it would be lost.', 'This leaves a hole at w, with an old value in it.'] },
    ],
  },
  say: [
    'The array is sorted, so copies stand together.',
    'That means a value is new exactly when it differs from the last value I kept. I need no set.',
    'I read with one pointer and write new values to the front with a second one. The write place is always already read.',
    'The write pointer ends as the count. O(n) time, O(1) extra space.',
  ],
});

DSA.lesson(80, {
  hand: {
    ask: 'Each value may stay at most twice. What stands at the front of the array?',
    why: 'The third 1 goes. Both 2s stay, and so does the single 3. That makes k = 5.',
    wrong: [
      [[1, 2, 3], 'This keeps one copy of each value. Here two copies are allowed.'],
      [[1, 1, 2, 2], 'This keeps only values that appear at least twice. "At most twice" allows one copy too, so the 3 stays.'],
    ],
  },
  ideas: [
    {
      name: 'Count every value', cx: ['O(n)', 'O(n)'],
      say: 'Keep a counter for each value in a map. Write a value to the front only while its counter is 2 or less.',
      code: ['function removeDuplicates(nums) {', '  const count = new Map();', '  let w = 0;', '  for (const x of nums) {', '    count.set(x, (count.get(x) || 0) + 1);', '    if (count.get(x) <= 2) nums[w++] = x;', '  }', '  return w;', '}'],
      extra: 'It is right and fast. But the map holds a counter for each different value. The array is sorted, so most of these counters are never used again.',
      learn: 'A value may enter while fewer than two copies of it are kept. This is the only thing we must know.',
    },
    {
      name: 'Look two places back', cx: ['O(n)', 'O(1)'],
      say: 'In a sorted array the third copy is equal to the value two places before it. So compare nums[r] with nums[r − 2].',
      code: ['function removeDuplicates(nums) {', '  let w = 0;', '  for (let r = 0; r < nums.length; r++) {', '    if (r < 2 || nums[r] !== nums[r - 2]) {', '      nums[w] = nums[r];', '      w++;', '    }', '  }', '  return w;', '}'],
      fails: { d: { nums: [1, 1, 1, 2, 2, 3] }, why: 'The first 2 is written at index 2, over the third 1. Then r is 4 and looks at index 2. It finds the 2 that we wrote, not the old 1. So the second 2 looks like a third copy and is lost.' },
      learn: 'Places behind r may hold new values already. The places before w hold exactly what we kept, so ask them.',
    },
  ],
  best: { name: 'Ask the kept part', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const a = [0, 0, 1, 1, 1, 1, 2, 3, 3];
    return [
      { note: 'This is example 2. Four values are kept: 0, 0, 1, 1. Now r reads the third 1. Are there two 1s in the green part already?', panels: [row('may the third 1 stay?', a, 4, 4, kept(4, 4))] },
      { ask: { q: 'The kept part is sorted. Which one place answers the question?', right: 'Index 2, two places before w', wrong: ['Index 3, the last kept place', 'Index 0, the first kept place'] },
        note: 'Index 2 holds a 1. Whatever stands after it in the kept part cannot be smaller, so index 3 is a 1 too. Two copies are kept, and this one must go. Index 3 alone would prove only one copy.', panels: [row('nums[w − 2] is a 1 as well', a, 4, 4, kept(4, 4, 'out', { 2: 'sel', 3: 'sel', 4: 'bad' }))] },
      { ask: { q: 'The 1 at index 5 goes too. Then r reads the 2, and nums[w − 2] is a 1. What does this difference prove?', right: 'At most one 2 is kept', wrong: ['The 2 has no other copy in the array', 'Exactly one 2 is kept already'] },
        note: 'Two kept 2s would fill the last two green places. They do not, so there is room for this 2. It is written at index 4, and w moves to 5.', panels: [row('2 is written at index 4', [0, 0, 1, 1, 2, 1, 2, 3, 3], 5, 6, kept(5, 6))] },
      { note: 'The first 3 goes to index 5. For the second 3, two places before w stands the 2, so it stays as well. A third 3 would find a 3 there. The end: k = 7.', panels: [row('the end: w = 7', [0, 0, 1, 1, 2, 3, 3, 3, 3], 7, 9, kept(7, 9))] },
      { ask: { q: 'Back to the start. For the first two values there is no place w − 2. What should happen to them?', right: 'Both stay, without a test', wrong: ['The second stays only if it differs from the first', 'Both are skipped, and r starts at index 2'], show: [row('the start', a, 0, 0, kept(0, 0))] },
        note: 'Two values can never be three copies. So the first two always stay. In the code this is the test w < 2.', panels: [row('the first two are kept', a, 2, 2, kept(2, 2))] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'Nothing is kept, so w is 0.', why: 'w is the next place to write and the number of kept values at the same time.' },
    { name: 'Read all', lines: [3, 3], what: 'r visits every value once.', why: 'Every value needs its own decision.' },
    { name: 'Is there room?', lines: [4, 4], what: 'Keep the value if fewer than two are kept, or if it differs from nums[w − 2].', why: 'If nums[w − 2] is equal, nums[w − 1] is equal too. Then two copies are already there.' },
    { name: 'Keep it', lines: [5, 6], what: 'Write the value at w and move w on.', why: 'w is never ahead of r, so this place has been read.' },
    { name: 'Answer', lines: [9, 9], what: 'Return w.', why: 'The first w places are the result.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How many values are kept before the loop starts?', wrong: ['let w = 2;'], why: ['The loop starts at r = 0 and reads the first two values again. In [1, 2] the 2 differs from the 1, so it is kept a second time.'] },
      { line: 4, q: 'When may the value at r stay?', wrong: ['if (w < 2 || nums[r] !== nums[w - 1]) {', 'if (w < 2 || nums[r] !== nums[r - 2]) {'], why: ['The last kept value shows only one copy. This rule drops the second copy of most values.', 'The place r − 2 may be written over already. Then you compare with a new value, not with the old one.'] },
      { line: 5, q: 'Where is the value written?', wrong: ['nums[w - 2] = nums[r];', 'nums[r] = nums[w];'], why: ['That place is only for comparing. It holds a kept value, which would be lost.', 'This is the wrong direction: the front never gets the value.'] },
    ],
  },
  say: [
    'I need to know one thing: are two copies of this value kept already?',
    'The kept part is sorted, so I compare with the value two places before the write pointer. If it is equal, both kept neighbours are equal, and I skip.',
    'I must look in the kept part and not behind the read pointer, because those places may be written over.',
    'It is one pass with one comparison per value: O(n) time and O(1) space. For at most k copies I replace the 2 with k.',
  ],
});

DSA.lesson(283, {
  hand: {
    ask: 'Move every 0 to the end. What does the array look like?',
    why: '1, 3 and 12 keep their order and stand first. The two 0s stand at the end.',
    wrong: [
      [[1, 3, 12], 'The zeroes are moved, not removed. The array must keep its five values.'],
      [[0, 0, 1, 3, 12], 'This is the sorted array, with the zeroes in front. They must stand at the end.'],
    ],
  },
  ideas: [
    {
      name: 'Swap with the end', cx: ['O(n)', 'O(1)'],
      say: 'One pointer at each end. When the left one finds a 0, swap it with the last value and move the right end in.',
      code: ['function moveZeroes(nums) {', '  let left = 0, right = nums.length - 1;', '  while (left < right) {', '    if (nums[left] === 0) {', '      [nums[left], nums[right]] = [nums[right], nums[left]];', '      right--;', '    } else left++;', '  }', '  return nums;', '}'],
      fails: { d: { nums: [0, 1, 0, 3, 12] }, why: 'The zeroes do reach the end. But the 12 jumps from the last place to the first, over the 1 and the 3. The other values must keep their order.' },
      learn: 'No value may jump over another non-zero value. So the first non-zero value goes to place 0, the second to place 1.',
    },
    {
      name: 'Collect, then fill', cx: ['O(n)', 'O(n)'],
      say: 'Collect the non-zero values in a new list, in their order. Write them back to the front, and fill the rest with 0.',
      code: ['function moveZeroes(nums) {', '  const rest = nums.filter(x => x !== 0);', '  for (let i = 0; i < nums.length; i++) {', '    nums[i] = i < rest.length ? rest[i] : 0;', '  }', '  return nums;', '}'],
      extra: 'It is right and fast. But the list is a second array, and the task wants the change inside nums.',
      learn: 'To work without the list, the front of nums must be free when a non-zero value arrives. What stands there at that moment?',
    },
  ],
  best: { name: 'Swap to the front', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const zero = (w, r) => i => (i < w ? 'hit' : i < r ? 'r2' : i === r ? 'on' : '');
    return [
      { note: 'This is example 2. The 4 is the first non-zero value and stands at place 0 already. So w, the place for the next one, is 1. r goes on reading.', panels: [row('4 has its place', [4, 0, 0, 2, 5, 0], 1, 1, zero(1, 1))] },
      { ask: { q: 'r goes on until it finds the next non-zero value. What can stand between w and r then?', right: 'Only zeroes', wrong: ['Any values that r has read', 'Zeroes and some values that still wait'] },
        note: 'A non-zero value never waits: it goes to the front as soon as r reads it. So only zeroes are left behind. Here they are the two 0s at index 1 and 2.', panels: [row('a block of zeroes from w to r', [4, 0, 0, 2, 5, 0], 1, 3, zero(1, 3))] },
      { ask: { q: 'We swap the 2 with the 0 at w. Is the order of the non-zero values still right?', right: 'Yes, the 2 jumps only over zeroes', wrong: ['No, a swap always changes the order', 'Yes, but only because 2 is smaller than 4'] },
        note: 'The 2 stands right behind the 4, as before. The 0 lands at index 3, at the end of the block. So the zeroes still stand together, one place further right.', panels: [row('after the swap', [4, 2, 0, 0, 5, 0], 2, 4, zero(2, 4))] },
      { note: 'The 5 swaps with the 0 at index 2. The last value is a 0, so r passes it and the block grows. When r is at the end, the block is at the end too.', panels: [row('the end: all zeroes are behind w', [4, 2, 5, 0, 0, 0], 3, 6, zero(3, 6))] },
      { ask: { q: 'In [1, 2] there is no 0. Then w and r stand on the same place. What does the swap do?', right: 'It swaps a value with itself', wrong: ['It moves the value one place too far', 'It fails, so we must first look for a 0'], show: [row('no zero so far', [1, 2], 0, 0, zero(0, 0))] },
        note: 'Nothing changes, and both pointers move on together. The first 0 pulls them apart. So the code needs no special case.', panels: [row('w and r move together', [1, 2], 1, 1, zero(1, 1))] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'The first non-zero value will go to index 0.', why: 'No value has its final place yet.' },
    { name: 'Find a non-zero value', lines: [3, 4], what: 'r reads every value. Only a non-zero one is moved.', why: 'A 0 needs no action. r passes it, and the block of zeroes grows by one.' },
    { name: 'Swap it to the front', lines: [5, 6], what: 'Swap the value with nums[w], then move w on.', why: 'nums[w] is the first 0 of the block. It takes the place that the value leaves.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the same array.', why: 'Before w are all the non-zero values, and from w on there are only zeroes.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'For which values do we act?', wrong: ['if (nums[r] === 0) {', 'if (nums[w] === 0) {'], why: ['This brings the zeroes to the front.', 'The choice depends on the value that r reads. A 0 at w alone does not mean that r has something to bring.'] },
      { line: 5, q: 'How does the value get to the front?', wrong: ['nums[w] = nums[r];', '[nums[w], nums[w + 1]] = [nums[w + 1], nums[w]];'], why: ['The value now stands in two places, and one 0 is lost.', 'The next non-zero value stands at r. There may be more than one 0 between w and r.'] },
      { line: 6, q: 'Where will the next non-zero value go?', wrong: ['w = r;'], why: ['This jumps over the other zeroes of the block. They stay in the middle.'] },
    ],
  },
  say: [
    'The non-zero values must keep their order, so I cannot swap zeroes with the last value.',
    'I read from left to right. A write pointer marks the place for the next non-zero value.',
    'Between the two pointers there are only zeroes. So a swap jumps over zeroes only, and the order is safe.',
    'Each value is read once and swapped at most once: O(n) time and O(1) space.',
  ],
});

// 75: the four zones. Green 0s, then the 1s, then the unknown part from mid to high, then the 2s.
const zones = (label, a, low, mid, high) => A(label, a, { cls: i => (i < low ? 'hit' : i < mid ? 'sel' : i > high ? 'r2' : i === mid ? 'on' : ''), ptrs: [{ n: 'low', i: low, c: 'p1' }, { n: 'mid', i: mid, c: 'p2' }, { n: 'high', i: high, c: 'p3' }] });

DSA.lesson(75, {
  hand: {
    ask: 'Put the colours in order: 0, then 1, then 2. What does the array look like?',
    why: 'There are three 0s, two 1s and two 2s. All of them stay, in colour order.',
    wrong: [
      [[0, 1, 2], 'This shows each colour once. No value may get lost: seven values go in and seven come out.'],
      [[2, 2, 1, 1, 0, 0, 0], 'This is the opposite order. The 0s must stand first and the 2s last.'],
    ],
  },
  ideas: [
    {
      name: 'One list per colour', cx: ['O(n)', 'O(n)'],
      say: 'Put each value into the list of its colour. Then write the three lists back, one after the other.',
      code: ['function sortColors(nums) {', '  const lists = [[], [], []];', '  for (const x of nums) lists[x].push(x);', '  const sorted = lists.flat();', '  for (let i = 0; i < nums.length; i++) nums[i] = sorted[i];', '  return nums;', '}'],
      extra: 'It is right, but the lists hold all n values again. Three counters would save this memory. But you would still walk twice: once to count and once to write.',
      learn: '0s belong at the front and 2s at the back. So a value can go there as soon as we read it.',
    },
    {
      name: 'Swap and move on', cx: ['O(n)', 'O(1)'],
      say: 'Walk once. Swap a 0 to the front and a 2 to the back. Leave a 1 where it is. After each value go to the next one.',
      code: ['function sortColors(nums) {', '  let low = 0, high = nums.length - 1;', '  for (let i = 0; i <= high; i++) {', '    if (nums[i] === 0) {', '      [nums[low], nums[i]] = [nums[i], nums[low]];', '      low++;', '    } else if (nums[i] === 2) {', '      [nums[i], nums[high]] = [nums[high], nums[i]];', '      high--;', '    }', '  }', '  return nums;', '}'],
      fails: { d: { nums: [1, 2, 0, 0, 2, 1, 0] }, why: 'The 2 at index 1 swaps with the 0 at the end. Then i moves on, and nobody looks at the 0 that came to index 1. It is not counted as a 0, so in the end a 0 stands behind a 1.' },
      learn: 'A swap also brings a value to you. Move on only when you know what that value is.',
    },
  ],
  best: { name: 'Four zones, one pass', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'At the start all values are unknown. We will read at mid. The 0s will collect before low and the 2s after high. The 1s will stand from low up to mid.', panels: [zones('everything is unknown', [1, 2, 0, 0, 2, 1, 0], 0, 0, 6)] },
    { note: 'The first value is a 1. It already stands in the middle zone, so mid only moves on. Now mid stands on a 2, which belongs to the back.', panels: [zones('mid is on a 2', [1, 2, 0, 0, 2, 1, 0], 0, 1, 6)] },
    { ask: { q: 'The 2 swaps with the value at high. What do we know about the value that comes to mid?', right: 'Nothing, it was never checked', wrong: ['It is a 1, since mid is in the middle', 'It is not a 2, since the 2s are behind high'] },
      note: 'It comes from the unknown zone, so it can be 0, 1 or 2. Here it is a 0. The 2 is settled, so high moves in. But mid stays and checks the new value.', panels: [zones('after the swap with high', [1, 0, 0, 0, 2, 1, 2], 0, 1, 5)] },
    { ask: { q: 'Now mid is on a 0, and it swaps with the value at low. May mid move on this time?', right: 'Yes, the value it gets was checked before', wrong: ['No, the value it gets is unknown again', 'Yes, after a swap mid always moves on'] },
      note: 'From low up to the place before mid there are only 1s. So a 1 comes back, and both pointers may move on. If there are no 1s yet, low and mid are the same place, and the 0 swaps with itself.', panels: [zones('after the swap with low', [0, 1, 0, 0, 2, 1, 2], 1, 2, 5)] },
    { note: 'The next two 0s move in the same way. Now three 0s stand in front, then a 1. Only the 2 at index 4 and the 1 at index 5 are unknown.', panels: [zones('two unknown values are left', [0, 0, 0, 1, 2, 1, 2], 3, 4, 5)] },
    { ask: { q: 'The 2 swaps to the back, and high moves in. Then mid and high stand on the same place. How many values are still unknown?', right: 'One, the value at mid', wrong: ['None, all three zones are complete', 'Two, one at mid and one at high'] },
      note: 'mid to high is the unknown zone, and it still holds one value. Here it is a 1, but it could be a 0 that belongs to the front. So the loop runs until mid has passed high.', panels: [zones('the last unknown value', [0, 0, 0, 1, 1, 2, 2], 3, 4, 4)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'low and mid start at the front, high at the back.', why: 'The zones for 0, 1 and 2 are empty. All values lie between mid and high.' },
    { name: 'While something is unknown', lines: [3, 3], what: 'Go on as long as mid has not passed high.', why: 'When mid equals high, one value is still unchecked.' },
    { name: 'A 0 goes to the front', lines: [4, 6], what: 'Swap it with the value at low, then move low and mid.', why: 'The value that comes back is a 1, or the 0 itself. It needs no second look.' },
    { name: 'A 1 stays', lines: [7, 8], what: 'Only mid moves on.', why: 'The 1 stands right behind the other 1s, so its zone grows by one.' },
    { name: 'A 2 goes to the back', lines: [9, 11], what: 'Swap it with the value at high, then move only high.', why: 'The value that comes back is unchecked, so mid must look at it next.' },
    { name: 'Answer', lines: [14, 14], what: 'Return the same array.', why: 'Nothing is unknown any more, and the three zones stand in colour order.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long must the loop run?', wrong: ['while (mid < high) {', 'while (low < high) {'], why: ['It stops while one value is still unchecked. That value can be a 0.', 'low marks the end of the 0s. It says nothing about how many values are still unknown.'] },
      { line: 6, q: 'A 0 went to the front. Which pointers move?', wrong: ['low++;', 'mid++;'], why: ['When low and mid are the same place, low runs past mid, and the zones break.', 'The next 0 would then swap this 0 out of the front again.'] },
      { line: 11, q: 'A 2 went to the back. Which pointers move?', wrong: ['high--; mid++;'], why: ['The value that came from high is skipped. If it is a 0, it stays in the middle.'] },
    ],
  },
  say: [
    'The simple way is to count the colours and write them back. That takes two passes, and I can do it in one.',
    'I keep four zones: 0s, 1s, unknown values and 2s. mid always reads the first unknown value.',
    'A 0 swaps with low and brings back a 1, so mid moves on. A 1 stays where it is.',
    'A 2 swaps with high and brings back an unknown value, so mid does not move.',
    'Each step makes the unknown zone one smaller: O(n) time and O(1) space.',
  ],
});
})();
