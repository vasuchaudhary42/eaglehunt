// Full lessons for js/problems/tp-2.js. Format: section 3d of the dsa-course skill.
(() => {
const lr = (l, r) => [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }];
// Colours by place: mark({ hit: [0, 6], out: [5] }) gives cls(i).
const mark = m => i => Object.keys(m).find(c => m[c].includes(i)) || '';
const row = (label, values, m = {}, ptrs = []) => A(label, values, { cls: mark(m), ptrs });
const bars = (label, values, m = {}, ptrs = []) => B(label, values, { cls: mark(m), ptrs });

// 345: only the places that hold a vowel take part.
DSA.lesson(345, {
  hand: {
    ask: 'Turn around the order of the vowels only. What does the word become?',
    why: 'The vowels are I, e, e, A. Backwards they are A, e, e, I. They go into the same four places, and c, C, r and m stay.',
    wrong: [
      ['maerCecI', 'This turns the whole word around. Only the vowels may move.'],
      ['IceCreAm', 'This looks at small vowels only. The two e trade places and nothing changes. But I and A are vowels too.'],
    ],
  },
  ideas: [
    {
      name: 'Reverse as usual', cx: ['O(n)', 'O(n)'],
      say: 'You know how to reverse a word: swap both ends and move both pointers inward. Do the same here, but swap only when both ends are vowels.',
      code: ['function reverseVowels(s) {', "  const vowels = new Set('aeiouAEIOU');", "  const a = s.split('');", '  let l = 0, r = a.length - 1;', '  while (l < r) {', '    if (vowels.has(a[l]) && vowels.has(a[r]))', '      [a[l], a[r]] = [a[r], a[l]];', '    l++; r--;', '  }', "  return a.join('');", '}'],
      fails: { d: { s: 'IceCreAm' }, why: 'The I stands at the first place, the A one place before the end. In round 1 the I faces m, so nothing is swapped and both pointers leave. In round 2 the A faces c. The I and the A never meet.' },
      learn: 'A pointer that has found a vowel must wait until the other one has found its vowel.',
    },
  ],
  best: { name: 'Pointers that wait', cx: ['O(n)', 'O(n)'] },
  see: () => {
    const a = [...'IceCreAm'], b = [...'AceCreIm'], no = [1, 3, 4, 7];
    return [
      { ask: { q: 'Which character must end up at place 0?', right: 'A, the last vowel', wrong: ['m, the last character of the word', 'e, the vowel that comes next'], show: [row('the word', a)] },
        note: 'Look only at the vowel places: 0, 2, 5 and 6. The first trades with the last, the second with the second last. The other places take no part.', panels: [row('vowel places', a, { sel: [0, 2, 5, 6], out: no })] },
      { note: 'Put one pointer at each end. l stands on the vowel I. r stands on m, which is not a vowel.', panels: [row('l and r at the ends', a, { on: [0] }, lr(0, 7))] },
      { ask: { q: 'l has found a vowel, r has not. Who moves?', right: 'Only r', wrong: ['Both, one step inward', 'Only l'] },
        note: 'r steps over m and finds the A. l waited on the I. Now the first vowel and the last vowel face each other, although they are not equally far from the ends.', panels: [row('two vowels face each other', a, { on: [0, 6], out: [7] }, lr(0, 6))] },
      { ask: { q: 'We swap the I and the A. What happens if l and r then stay where they are?', right: 'The next round swaps them back', wrong: ['Nothing, two finished vowels are left alone', 'The loop ends too early'] },
        note: 'Places 0 and 6 are finished, so both pointers leave them. Now l stands on c and r on e. This time r waits and l has to search.', panels: [row('after the swap', b, { hit: [0, 6], on: [5], out: [7] }, lr(1, 5))] },
      { note: 'l steps over c and finds an e. The two e trade places, which you cannot see. Between them are only C and r, so no pair is left.', panels: [row('the second pair', b, { hit: [0, 6], on: [2, 5], out: [1, 7] }, lr(2, 5))] },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'Store the ten vowels in a set, turn the string into an array, and put a pointer at each end.', why: 'The set tells in one step if a letter is a vowel. The array can be changed, a JavaScript string cannot.' },
    { name: 'Search', lines: [5, 7], what: 'If l is not on a vowel, move l. Otherwise, if r is not on a vowel, move r.', why: 'Only one pointer moves in a round. The other one keeps the vowel it has found.' },
    { name: 'Swap', lines: [8, 11], what: 'Both stand on vowels: swap them and move both pointers.', why: 'These two places now hold their final letters.' },
    { name: 'Answer', lines: [13, 13], what: 'Join the array into a string again.', why: 'The task asks for a string, not for a list of letters.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we do when l is not on a vowel?', wrong: ['if (!vowels.has(a[l])) { l++; r--; }', 'if (vowels.has(a[l])) l++;'], why: ['r moves too, so it can walk away from a vowel that still needs its partner.', 'This steps over the vowels and stops on the other letters.'] },
      { line: 7, q: 'And when do we move r?', wrong: ['if (!vowels.has(a[r])) r--;', 'else if (!vowels.has(a[r])) l++;'], why: ['Without else, this also runs right after l has moved. The swap below can then take a letter that nobody has tested.', 'r is the pointer without a vowel. If l moves, the vowel at l loses its turn.'] },
      { line: 10, q: 'What follows after the swap?', wrong: ['l++;', 'break;'], why: ['r stays on a vowel that is already in its final place, and that vowel is swapped a second time.', 'This stops after the first pair. The vowels further inside keep their old order.'] },
    ],
  },
  say: [
    'The first vowel trades places with the last one, the second with the second last. That sounds like two pointers from both ends.',
    'The vowels are not equally far from the ends, so the pointers cannot always move together.',
    'If one pointer is not on a vowel, only that one moves. When both are on vowels, I swap and move both.',
    'Every round moves at least one pointer, so it is O(n) time. The character array takes O(n) space.',
  ],
});

// 1679: what a sum that misses k tells about one end.
DSA.lesson(1679, {
  hand: {
    ask: 'Each move removes two numbers with the sum 7. How many moves are possible?',
    why: 'Remove 6 and 1, then 3 and 4. Now 2, 6 and 3 are left, and no two of them make 7.',
    wrong: [
      [4, 'This counts every pair that makes 7. But the 1 stands in two of these pairs, and so does the 4. A removed number is gone.'],
      [3, 'After 6 + 1 and 3 + 4, the second 3 would need a 4 again. There is only one 4.'],
    ],
  },
  ideas: [
    {
      name: 'Search a partner', cx: ['O(n²)', 'O(n)'],
      say: 'Take each number and walk over the ones behind it until you find a free partner. Mark both as used.',
      code: ['function maxOperations(nums, k) {', '  const used = Array(nums.length).fill(false);', '  let count = 0;', '  for (let i = 0; i < nums.length; i++) {', '    if (used[i]) continue;', '    for (let j = i + 1; j < nums.length; j++)', '      if (!used[j] && nums[i] + nums[j] === k) {', '        used[i] = used[j] = true;', '        count++;', '        break;', '      }', '  }', '  return count;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'A number without a partner walks over the whole rest of the array. With 100,000 numbers that is billions of steps.' },
      learn: 'A number x can only go with k − x. We look for one exact value.',
    },
    {
      name: 'Store who waits', cx: ['O(n)', 'O(n)'],
      say: 'Keep a map of numbers that wait for a partner. For each x, ask if k − x is waiting. If yes, use it. If no, x waits too.',
      code: ['function maxOperations(nums, k) {', '  const wait = new Map();', '  let count = 0;', '  for (const x of nums) {', '    const free = wait.get(k - x) || 0;', '    if (free > 0) {', '      wait.set(k - x, free - 1);', '      count++;', '    } else wait.set(x, (wait.get(x) || 0) + 1);', '  }', '  return count;', '}'],
      extra: 'This is a very good answer, and faster than sorting. Its price is a map that can hold every number. When memory matters, we need a way without the map.',
      learn: 'To drop the map, we must see from the numbers themselves who has no partner. Sorted order can show that.',
    },
  ],
  best: { tag: 'Least memory', name: 'Sort, then two ends', cx: ['O(n log n)', 'O(1)'], steps: n => n * Math.log2(n) },
  sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => {
    const a = [1, 2, 3, 3, 4, 6, 6];
    return [
      { ask: { q: 'May we sort the array first, although that changes the positions?', right: 'Yes, only the values decide a move', wrong: ['No, the pairs must keep their positions', 'Only when no value stands there twice'], show: [row('nums, k = 7', [2, 6, 3, 4, 1, 6, 3])] },
        note: 'We only count moves, so the order is free. Now the smallest number is at l and the largest at r.', panels: [row('nums (sorted), k = 7', a, {}, lr(0, 6))] },
      { ask: { q: '1 + 6 = 7. Say we save this 6 for later. Which number could it still make a pair with?', right: 'Another 1', wrong: ['The 2, the next number in the row', 'Any number that is smaller than 6'] },
        note: 'Only a 1 can use a 6, and only a 6 can use a 1. So nothing is lost when we take the pair now. Both are used up, and both pointers move.', panels: [row('one pair', a, { hit: [0, 6] }, lr(1, 5))] },
      { ask: { q: 'Now 2 + 6 = 8, which is too big. Which number surely has no partner left?', right: 'The 6', wrong: ['The 2', 'Both of them'] },
        note: 'The 2 is the smallest number left. If the 6 is too big even with the 2, it is too big with everyone. So r leaves the 6.', panels: [row('the 6 is ruled out', a, { hit: [0, 6], out: [5] }, lr(1, 4))] },
      { ask: { q: '2 + 4 = 6 is too small. What does that prove?', right: 'The 2 has no partner left', wrong: ['The 4 has no partner left', 'No pair at all is left'] },
        note: 'The 4 is the largest number left, so the 2 can never reach 7. Now l moves and leaves the 2.', panels: [row('the 2 is ruled out', a, { hit: [0, 6], out: [1, 5] }, lr(2, 4))] },
      { note: '3 + 4 = 7 is the second pair. Then l and r stand on the same 3. One number is not a pair, so we stop with 2 moves.', panels: [row('two pairs', a, { hit: [0, 2, 4, 6], out: [1, 5] }, lr(3, 3))] },
    ];
  },
  parts: [
    { name: 'Sort', lines: [2, 3], what: 'Sort the numbers, then put l on the smallest and r on the largest.', why: 'The largest number is the best hope for a small one, and the smallest for a large one. So a miss proves something.' },
    { name: 'Add the ends', lines: [4, 5], what: 'While two different places are left, add the two end numbers.', why: 'When l equals r, only one number is left, and it cannot be paired with itself.' },
    { name: 'Take a pair', lines: [6, 6], what: 'The sum is k: count one move and leave both numbers.', why: 'Both are removed from the array, so neither may be used again.' },
    { name: 'Drop one end', lines: [7, 8], what: 'Sum too small: leave the left number. Sum too big: leave the right number.', why: 'That number has just failed with the best partner it could still get.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the number of pairs.', why: 'Every number is now paired, ruled out, or alone in the middle.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How long do we go on?', wrong: ['while (l <= r) {'], why: ['When l equals r, one number is added to itself. A single 2 would count as a pair for k = 4.'] },
      { line: 6, q: 'What happens when the sum is k?', wrong: ['if (sum === k) { count++; l++; }', 'if (sum === k) count++;'], why: ['The right number stays in the game, so a second equal left number can use it again.', 'No pointer moves, so the same pair is counted forever.'] },
      { line: 7, q: 'When may we leave the left number?', wrong: ['else if (sum > k) l++;', 'else if (sum < k) { l++; r--; }'], why: ['A sum above k needs a smaller number. Moving l makes the sum larger or keeps it.', 'Only the left number is ruled out. The right one may still fit with a larger number.'] },
    ],
  },
  say: [
    'I sort the numbers and put a pointer on the smallest and on the largest.',
    'If the sum is too small, the left number has failed with its largest possible partner, so I drop it. If the sum is too big, I drop the right one.',
    'If the sum is k, I count one move and drop both. Any other partner would have the same value.',
    'The sort costs O(n log n) and the walk is O(n). A hash map gives O(n) time, but it needs O(n) space.',
  ],
});

// 977: the squares form a valley, so the ends know the largest one.
const N = [-7, -3, 2, 3, 11], SQ = [49, 9, 4, 9, 121];
const out = (values, k) => row('out', values, { hit: [k] }, [{ n: 'k', i: k, c: 'p3' }]);

DSA.lesson(977, {
  hand: {
    preset: 1,
    ask: 'Square every number and put the squares in order. What is the result?',
    why: 'The squares are 49, 9, 4, 9 and 121. In order: 4, 9, 9, 49, 121.',
    wrong: [
      [[49, 9, 4, 9, 121], 'These are the right squares, but in the old order. −7 is the smallest number, and its square is one of the largest.'],
      [[4, 9, 49, 121], 'One 9 is missing. −3 and 3 give the same square, and both stay in the result.'],
      [[-49, -9, 4, 9, 121], 'A negative number times itself is positive: −7 × −7 = 49.'],
    ],
  },
  ideas: [
    {
      name: 'Square, then sort', cx: ['O(n log n)', 'O(n)'],
      say: 'Do exactly what the task says: square each number, then sort the squares.',
      code: ['function sortedSquares(nums) {', '  return nums.map(x => x * x).sort((a, b) => a - b);', '}'],
      slow: { steps: n => n * Math.log2(n), why: 'It is short and right. But the sort starts from zero, as if the numbers came in any order. The task asks for O(n).' },
      learn: 'The input is already sorted. That must save us the sort.',
    },
    {
      name: 'Take the smaller end', cx: ['O(n)', 'O(n)'],
      say: 'Negative numbers on the left, positive ones on the right. So compare the two ends, write the smaller square first, and move inward.',
      code: ['function sortedSquares(nums) {', '  const out = [];', '  let l = 0, r = nums.length - 1;', '  while (l <= r) {', '    if (Math.abs(nums[l]) < Math.abs(nums[r])) {', '      out.push(nums[l] * nums[l]);', '      l++;', '    } else {', '      out.push(nums[r] * nums[r]);', '      r--;', '    }', '  }', '  return out;', '}'],
      fails: { d: { nums: [-7, -3, 2, 3, 11] }, why: 'The ends are −7 and 11, so the code writes 49 first. But the smallest square is 4, from the 2 in the middle. The ends do not know it.' },
      learn: 'The smallest square hides somewhere in the middle. So ask the ends for something they do know.',
    },
  ],
  best: { name: 'Fill from the back', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'numbers', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'The numbers are sorted. Where can the largest square come from?', right: 'From one of the two ends', wrong: ['Always from the right end', 'From any place, we must look at all'], show: [row('nums', N)] },
      note: 'The squares make a valley. They fall until the numbers reach zero, then they rise. The bottom can be anywhere, but the top is always at an end.', panels: [bars('the squares', SQ, { sel: [0, 4] })] },
    { ask: { q: 'The ends are 49 and 121. The 121 is the first square we are sure about. Where do we write it?', right: 'At the last place', wrong: ['At the first place', 'Nowhere yet, a larger one may come'] },
      note: 'No square is larger than 121, so its final place is the last one. That is why out is filled from the back. r moves in.', panels: [bars('the squares', SQ, { hit: [4] }, lr(0, 3)), out(['·', '·', '·', '·', 121], 4)] },
    { ask: { q: 'Now the ends are 49 and 9. We write 49. Which pointer moves?', right: 'l', wrong: ['r', 'Both'] },
      note: 'Only the 49 is used, so only l moves. The 9 at r has lost this round, but it may win the next one. What is left between l and r is still a valley.', panels: [bars('the squares', SQ, { hit: [0], pre: [4] }, lr(1, 3)), out(['·', '·', '·', 49, 121], 3)] },
    { ask: { q: 'Both ends give 9, from −3 and from 3. Which one do we write?', right: 'Either one, the other comes next', wrong: ['It must be the left one', 'One of them, and we drop the other'] },
      note: 'Our code takes the right one when they are equal. The other 9 is still the largest of the rest, so it is written in the next round.', panels: [bars('the squares', SQ, { hit: [3], pre: [0, 4] }, lr(1, 2)), out(['·', '·', 9, 49, 121], 2)] },
    { note: 'After the second 9, l and r stand on the same number. It is still not written. So we count the places of out, down to place 0, and the 4 gets the last free one.', panels: [bars('the squares', SQ, { on: [2], pre: [0, 1, 3, 4] }, lr(2, 2)), out(['·', 9, 9, 49, 121], 1)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Make an empty answer of the same size and put a pointer at each end of nums.', why: 'We write into the answer from its last place, so all places must exist.' },
    { name: 'Compare the ends', lines: [4, 5], what: 'For each place k, from the last to the first, compare the two ends without their sign.', why: 'The number further from zero has the larger square.' },
    { name: 'Write and move', lines: [6, 10], what: 'Write the larger square at place k and move the pointer it came from.', why: 'The other end is not used yet, so it stays for the next round.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the filled array.', why: 'Each round filled one place, so no place is empty.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'In which order do we fill the answer?', wrong: ['for (let k = 0; k < n; k++) {', 'for (let k = n - 1; k > 0; k--) {'], why: ['The ends give the largest square first. From the front, the result runs from large to small.', 'Place 0 is never filled. The last number, where l meets r, is missing.'] },
      { line: 5, q: 'When does the left end win?', wrong: ['if (nums[l] > nums[r]) {', 'if (Math.abs(nums[l]) < Math.abs(nums[r])) {'], why: ['In a sorted array the left number is never larger. So −7 would lose against 3, although 49 is more than 9.', 'This takes the smaller square, but place k needs the largest one that is left.'] },
    ],
  },
  say: [
    'Squaring and sorting works in O(n log n), but it does not use that the input is sorted.',
    'The squares fall towards zero and then rise again. So the largest one is always at one of the two ends.',
    'I compare the ends, write the larger square at the back of the answer, and move that pointer inward.',
    'Each round writes one value, so it is O(n) time. The only O(n) space is the answer itself.',
  ],
});

// 881: the heaviest person costs a boat anyway; the lightest partner is always a safe one.
const P = [1, 2, 3, 3, 4, 5];

DSA.lesson(881, {
  hand: {
    ask: 'Each boat takes at most two people and at most weight 5. How many boats are needed?',
    why: '5 goes alone. 4 goes with 1, and 3 goes with 2. The other 3 goes alone. That makes 4 boats.',
    wrong: [
      [3, 'Six people in three pairs would be nice. But nobody fits beside the 5, not even the 1.'],
      [5, 'This takes the people in the given order: 3, then 5, then 3, then 4 with 1, then 2. But you may choose who shares a boat.'],
    ],
  },
  ideas: [
    {
      name: 'Pair the lightest', cx: ['O(n log n)', 'O(1)'],
      say: 'Sort the people. Put the two lightest in one boat if they fit, then the next two, and so on.',
      code: ['function numRescueBoats(people, limit) {', '  people.sort((a, b) => a - b);', '  let i = 0, boats = 0;', '  while (i < people.length) {', '    if (i + 1 < people.length && people[i] + people[i + 1] <= limit) i++;', '    i++;', '    boats++;', '  }', '  return boats;', '}'],
      fails: { d: { people: [3, 5, 3, 4, 1, 2], limit: 5 }, why: '1 and 2 share the first boat. After that nobody light is left, so 3, 3, 4 and 5 all go alone. The 1 could have helped the 4, and the 2 could have helped a 3.' },
      learn: 'Light people can fill the free seat beside a heavy one. So start with the heavy ones.',
    },
    {
      name: 'Best partner', cx: ['O(n²)', 'O(n)'],
      say: 'Start with the heaviest person. Search for the heaviest partner who still fits, so that little room is wasted.',
      code: ['function numRescueBoats(people, limit) {', '  people.sort((a, b) => b - a);', '  const gone = Array(people.length).fill(false);', '  let boats = 0;', '  for (let i = 0; i < people.length; i++) {', '    if (gone[i]) continue;', '    boats++;', '    for (let j = i + 1; j < people.length; j++)', '      if (!gone[j] && people[i] + people[j] <= limit) {', '        gone[j] = true;', '        break;', '      }', '  }', '  return boats;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'For each heavy person we may walk over all the others, only to find the partner who fits best.' },
      learn: 'The heaviest person costs one boat anyway. The only question is who takes the second seat.',
    },
  ],
  best: { name: 'Heaviest with lightest', cx: ['O(n log n)', 'O(1)'], steps: n => n * Math.log2(n) },
  sizes: { of: 'people', n: [10, 1000, 50000] },
  see: () => [
    { ask: { q: 'The limit is 5. The heaviest weighs 5 and the lightest weighs 1. Who can sit beside the heaviest?', right: 'Nobody', wrong: ['The lightest', 'Perhaps someone in the middle'], show: [bars('people (sorted), limit 5', P, { on: [0, 5] }, lr(0, 5))] },
      note: '5 + 1 = 6 is too much, and everyone else weighs at least 1. One look at the lightest settles it: the 5 goes alone. That is boat 1.', panels: [bars('the 5 has left', P, { out: [5] }, lr(0, 4)), L('boats', ['5'], 'list')] },
    { note: 'Now the 4 is the heaviest. 4 + 1 = 5 fits, so they share boat 2. The 4 needed that boat anyway, so the 1 travels for free.', panels: [bars('the 4 and the 1 have left', P, { out: [0, 4, 5] }, lr(1, 3)), L('boats', ['5', '4 + 1'], 'list')] },
    { note: 'Is the lightest always the right partner? Take another group: 1, 2, 3, 4 with limit 6. The best partner for the 4 seems to be the 2, because it fills the boat.', panels: [bars('another group, limit 6', [1, 2, 3, 4], { on: [3], sel: [1] }), L('plan A', ['4 + 2', '3 + 1'], 'list')] },
    { ask: { q: 'In plan A, let the 1 and the 2 change seats. Now the 2 sits beside the 3. How do we know that they fit, without adding?', right: 'The 2 did fit beside the heavier 4', wrong: ['The 2 is one of the two lightest', 'The four people weigh the same as before'] },
      note: 'Whoever fits beside the heaviest fits beside anyone. So this change of seats always works, and the number of boats stays the same. The lightest partner is never a mistake.', panels: [L('plan A', ['4 + 2', '3 + 1'], 'list'), L('plan B', ['4 + 1', '3 + 2'], 'list'), bars('another group, limit 6', [1, 2, 3, 4], { on: [3], sel: [0] })] },
    { ask: { q: 'Back to our group. The 3 at r takes the 2 at l. Then l and r stand on the same person. What now?', right: 'One more boat is needed', wrong: ['Nothing, everyone has left', 'This person joins an earlier boat'], show: [bars('the 3 and the 2 have left', P, { out: [0, 1, 3, 4, 5] }, lr(2, 2)), L('boats', ['5', '4 + 1', '3 + 2'], 'list')] },
      note: 'The last 3 is alone and still has to cross. So the loop must also run when l equals r. The answer is 4 boats.', panels: [bars('everyone has left', P, { out: [0, 1, 2, 3, 4, 5] }), L('boats', ['5', '4 + 1', '3 + 2', '3'], 'list')] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 3], what: 'Sort by weight. l is the lightest person left, r the heaviest.', why: 'These are the only two people we ever have to look at.' },
    { name: 'Offer the seat', lines: [4, 5], what: 'While someone is left, let the lightest join if both weights fit. Then l moves.', why: 'If the lightest is too heavy for this boat, nobody else fits either.' },
    { name: 'Send the boat', lines: [6, 7], what: 'The heaviest leaves and one boat is counted, with or without a partner.', why: 'These lines stand outside the if, because this boat is needed in both cases.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the number of boats.', why: 'Each round sent one boat, and nobody is left.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How long do we send boats?', wrong: ['while (l < r) {'], why: ['When l equals r, one person is still waiting. They get no boat.'] },
      { line: 5, q: 'Who may take the second seat?', wrong: ['if (people[l] + people[r] < limit) l++;', 'if (people[l] + people[l + 1] <= limit) l += 2;'], why: ['A boat that is exactly full is allowed.', 'This puts two light people together and still sends the heaviest in the same boat.'] },
      { line: 6, q: 'When does the heaviest person leave?', wrong: ['else r--;'], why: ['With else, the heaviest stays behind when the lightest joins. The boat is counted, but it carries only the lightest.'] },
    ],
  },
  say: [
    'The heaviest person needs a boat in any case. I only decide who gets the second seat.',
    'If the lightest does not fit, nobody does, and the heaviest goes alone.',
    'If the lightest fits, I take them. Any other partner who fits here also fits beside anyone else, so nothing is lost.',
    'After sorting, two pointers do this in one pass. That is O(n log n) time and O(1) extra space.',
  ],
});

// 611: with the longest side fixed, one test counts a whole block.
const S = [2, 2, 3, 4, 7];
const lrk = (l, r, k) => [...lr(l, r), { n: 'k', i: k, c: 'p3' }];

DSA.lesson(611, {
  pic: d => [row('nums', d.nums)],
  hand: {
    ask: 'In how many ways can you choose three sticks that form a triangle?',
    why: '2, 2, 3 is one way. 2, 3, 4 works with the first 2 and also with the second 2. Together 3.',
    wrong: [
      [2, 'This counts 2, 3, 4 only once. There are two sticks of length 2, and each one gives its own choice.'],
      [5, 'This also counts 2, 2, 4 and 3, 4, 7. There the two short sticks are only as long as the third, so the triangle is flat.'],
    ],
  },
  ideas: [
    {
      name: 'Try every three', cx: ['O(n³)', 'O(1)'],
      say: 'Three loops choose three sticks. Test if each two of them together are longer than the third.',
      code: ['function triangleNumber(nums) {', '  const n = nums.length;', '  let count = 0;', '  for (let i = 0; i < n; i++)', '    for (let j = i + 1; j < n; j++)', '      for (let k = j + 1; k < n; k++) {', '        const a = nums[i], b = nums[j], c = nums[k];', '        if (a + b > c && a + c > b && b + c > a) count++;', '      }', '  return count;', '}'],
      slow: { steps: n => n * (n - 1) * (n - 2) / 6, why: 'Every triangle is found alone, one by one. With 1000 sticks there are more than 160 million choices to test.' },
      learn: 'Only one of the three tests matters: the two shorter sides against the longest. After sorting we know which side that is.',
    },
    {
      name: 'Fix the shortest', cx: ['O(n²)', 'O(1)'],
      say: 'Sort. Fix the shortest side i, as in 3Sum, and let two pointers run over the rest. If the sides fit, count the whole block between l and r.',
      code: ['function triangleNumber(nums) {', '  nums.sort((a, b) => a - b);', '  let count = 0;', '  for (let i = 0; i < nums.length - 2; i++) {', '    let l = i + 1, r = nums.length - 1;', '    while (l < r) {', '      if (nums[i] + nums[l] > nums[r]) {', '        count += r - l;', '        l++;', '      } else r--;', '    }', '  }', '  return count;', '}'],
      fails: { d: { nums: [2, 2, 3, 4, 7] }, why: 'With the first 2 fixed, the code tests 2 + 2 > 4. That fails, so it drops the 4. But 2, 3, 4 is a triangle. A larger l would have helped, and the 4 was dropped too early.' },
      learn: 'Here both moves help the test, so a failed test rules out nobody. We need moves that pull against each other.',
    },
  ],
  best: { name: 'Fix the longest', cx: ['O(n²)', 'O(1)'], steps: n => n * (n - 1) / 2 },
  sizes: { of: 'sticks', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'Fix the longest side, 7. The test is 2 + 4 > 7, and it fails. What does this one test prove?', right: 'The first 2 fits no triangle with the 7', wrong: ['The 4 fits no triangle with the 7', 'Nothing yet, as with the shortest side fixed'], show: [bars('nums (sorted)', S, { sel: [4], on: [0, 3] }, lrk(0, 3, 4))] },
      note: 'The 4 is the longest partner this 2 can get. If that is too short, every partner is. Now a failed test rules somebody out, so l moves on.', panels: [bars('the first 2 is ruled out', S, { sel: [4], out: [0] }, lrk(1, 3, 4))] },
    { note: 'The second 2 fails in the same way. The 3 fails too, because 3 + 4 is only equal to 7. So no triangle has the 7 as its longest side.', panels: [bars('nothing fits the 7', S, { sel: [4], out: [0, 1, 2] }, lrk(3, 3, 4))] },
    { ask: { q: 'Next, the longest side is 4. The test 2 + 3 > 4 passes. How many triangles does this one test prove?', right: '2', wrong: ['1', '3'], show: [bars('nums (sorted)', S, { sel: [3], on: [0, 2], out: [4] }, lrk(0, 2, 3))] },
      note: 'If the first 2 is long enough beside the 3, then every stick between l and r is too, because none is shorter. The places 0 and 1 both work with r. That is r − l = 2.', panels: [bars('a whole block works with r', S, { sel: [3], hit: [0, 1], on: [2], out: [4] }, lrk(0, 2, 3))] },
    { ask: { q: 'We have added 2. Which pointer moves now?', right: 'r, because the 3 has all its partners', wrong: ['l, because the first 2 is used up', 'Both, as after a match in Two Sum'] },
      note: 'All pairs with the 3 are counted, so r leaves it. The first 2 stays, because it may also work with a shorter r. Here 2 + 2 is only equal to 4, so this round ends.', panels: [bars('r has moved', S, { sel: [3], on: [0, 1], out: [2, 4] }, lrk(0, 1, 3))] },
    { note: 'Last, the longest side is 3. 2 + 2 = 4 is more than 3, and r − l is 1. The total is 2 + 1 = 3.', panels: [bars('the longest side is 3', S, { sel: [2], hit: [0], on: [1], out: [3, 4] }, lrk(0, 1, 2))] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 3], what: 'Sort the sticks by length and start the count at 0.', why: 'In a sorted row, the stick at the highest place is the longest of the three.' },
    { name: 'Fix the longest', lines: [4, 5], what: 'Let k go from the last stick down to place 2. l and r start at the two ends of the part before k.', why: 'Two more sticks must stand before k, so k stops at 2.' },
    { name: 'Count a block', lines: [6, 9], what: 'If the ends together beat the longest side, add r − l and move r.', why: 'Every place from l to r − 1 works with r, so r is finished.' },
    { name: 'Drop a short side', lines: [10, 12], what: 'If the sum is not enough, move l.', why: 'This side has just failed with its longest partner.' },
    { name: 'Answer', lines: [15, 15], what: 'Return the count.', why: 'Each triangle has one place for its longest side, so it is counted once.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'Which test shows a triangle?', wrong: ['if (nums[l] + nums[r] >= nums[k]) {', 'if (nums[l] + nums[k] > nums[r]) {'], why: ['An equal sum gives a flat line, not a triangle.', 'The longest side plus another one beats the third almost always. This test says nothing.'] },
      { line: 8, q: 'How many triangles do we add?', wrong: ['count++;', 'count += r - l + 1;'], why: ['One test proves a whole block. This counts only one triangle of it.', 'Partners stand at l up to r − 1. The stick at r cannot be its own partner.'] },
      { line: 9, q: 'What moves after counting?', wrong: ['l++;', 'l++; r--;'], why: ['r stays, so its pairs with the next l are counted a second time.', 'l may still work with a shorter r. If it leaves now, those triangles are lost.'] },
    ],
  },
  say: [
    'I sort the sticks. Then only one test matters: the two shorter sides together must be longer than the longest.',
    'I fix the longest side and put two pointers at the ends of the part before it.',
    'If the ends are long enough, every stick between them works with the right one too. I add r minus l at once and move r.',
    'If they are too short, the left stick has no partner, so I move l.',
    'One pass for each longest side gives O(n²) time, with O(1) extra space besides the sort.',
  ],
});

// 2824: one passing test proves r - l pairs.
const V = [-7, -6, -2, -1, 2, 3, 5];

DSA.lesson(2824, {
  hand: {
    ask: 'How many pairs have a sum below 2?',
    why: 'The −1 goes with the first 1, with the 2 and with the other 1. −1 + 3 is exactly 2, so it does not count. That makes 3.',
    wrong: [
      [5, 'This also counts −1 + 3 and 1 + 1. Both sums are exactly 2, and the sum must be below 2.'],
      [2, 'This counts the pair −1 and 1 only once. The value 1 stands at two positions, so it gives two pairs.'],
      [6, 'This counts each pair from both sides. A pair counts only once, with i < j.'],
    ],
  },
  ideas: [
    {
      name: 'Test every pair', cx: ['O(n²)', 'O(1)'],
      say: 'Two loops go over all pairs. Count each one whose sum is below the target.',
      code: ['function countPairs(nums, target) {', '  let count = 0;', '  for (let i = 0; i < nums.length; i++)', '    for (let j = i + 1; j < nums.length; j++)', '      if (nums[i] + nums[j] < target) count++;', '  return count;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'For the 50 values of this task it is fast enough. But interviewers ask what you do with a long list, and there the number of pairs explodes.' },
      learn: 'We need only the number of pairs. A pair stays a pair in any order, so we may sort.',
    },
    {
      name: 'Two ends, one by one', cx: ['O(n log n)', 'O(1)'],
      say: 'Sort and use two pointers, as in Two Sum. If the sum is below the target, count the pair and move l. If not, move r.',
      code: ['function countPairs(nums, target) {', '  nums.sort((a, b) => a - b);', '  let l = 0, r = nums.length - 1, count = 0;', '  while (l < r) {', '    if (nums[l] + nums[r] < target) {', '      count++;', '      l++;', '    } else r--;', '  }', '  return count;', '}'],
      fails: { d: { nums: [-1, 1, 2, 3, 1], target: 2 }, why: 'Sorted, the values are −1, 1, 1, 2, 3. The code counts −1 with 2, then l leaves the −1. Its pairs with the two 1s are never counted.' },
      learn: 'The moves are fine, but the count is not. Before l leaves a number, all its pairs must be counted.',
    },
  ],
  best: { name: 'Count whole blocks', cx: ['O(n log n)', 'O(1)'], steps: n => n * Math.log2(n) },
  sizes: { of: 'values', n: [50, 1000, 100000] },
  see: () => [
    { ask: { q: 'A longer list, with target −2. The ends give −7 + 5 = −2, which is not below −2. Which number can go?', right: 'The 5', wrong: ['The −7', 'Both of them'], show: [row('nums (sorted), target −2', V, { on: [0, 6] }, lr(0, 6))] },
      note: 'The −7 is the smallest number there is. If the 5 is too big beside it, the 5 is too big beside everyone. So r moves in.', panels: [row('the 5 is ruled out', V, { out: [6] }, lr(0, 5))] },
    { ask: { q: 'Now −7 + 3 = −4 is below −2. What do we know about −7 with the numbers between l and r?', right: 'They all pass too', wrong: ['Nothing, each pair needs its own test', 'Only the negative ones are sure to pass'] },
      note: 'No number between them is larger than 3, so no sum is larger than −4. One test proves the pairs with places 1 to 5. That is r − l = 5.', panels: [row('5 pairs from one test', V, { on: [0], hit: [1, 2, 3, 4, 5], out: [6] }, lr(0, 5)), L('count', ['5'], 'list')] },
    { ask: { q: 'All pairs of the −7 are counted. Which pointer moves?', right: 'l moves, and r stays on the 3', wrong: ['r moves, and l stays on the −7', 'Both move, because the 3 is used up too'] },
      note: 'The −7 is finished. The 3 is not: it may also pass beside −6. It does, because −6 + 3 = −3. So 4 more pairs are proved.', panels: [row('4 more pairs', V, { pre: [0], on: [1], hit: [2, 3, 4, 5], out: [6] }, lr(1, 5)), L('count', ['5', '+ 4'], 'list')] },
    { note: 'l moves to −2. With 3 the sum is 1, with 2 it is 0. Both are too big, so r drops them. −2 + −1 = −3 passes and adds 1. The total is 10.', panels: [row('the last pair', V, { pre: [0, 1], on: [2], hit: [3], out: [4, 5, 6] }, lr(2, 3)), L('count', ['5', '+ 4', '+ 1'], 'list')] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 3], what: 'Sort the values and put a pointer at each end.', why: 'Now everything between l and r is at most as large as the value at r.' },
    { name: 'Test the ends', lines: [4, 5], what: 'While two values are left, ask if the two ends together are below the target.', why: 'This one test speaks for many pairs, whichever way it ends.' },
    { name: 'Count a block', lines: [6, 7], what: 'It passes: add r − l pairs, then move l.', why: 'l passes with every place from l + 1 to r. After that it has no pair left to count.' },
    { name: 'Drop the largest', lines: [8, 10], what: 'It fails: move r.', why: 'The value at r fails even with the smallest partner.' },
    { name: 'Answer', lines: [12, 12], what: 'Return the count.', why: 'Every pair was either counted in a block or ruled out with its larger value.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When does a pair count?', wrong: ['if (nums[l] + nums[r] <= target) {'], why: ['A sum equal to the target does not count.'] },
      { line: 6, q: 'How many pairs do we add?', wrong: ['count++;', 'count += nums.length - 1 - l;'], why: ['l is about to leave. Its pairs with the numbers in between would be lost.', 'This also counts the numbers to the right of r. They were dropped because they are too big.'] },
      { line: 7, q: 'What moves after counting?', wrong: ['r--;', 'l++; r--;'], why: ['l stays, so its pairs with the numbers in between are counted again.', 'r may still pass with the next l. If it leaves now, that pair is lost.'] },
    ],
  },
  say: [
    'Only the number of pairs matters, not their order, so I can sort first.',
    'I look at the smallest and the largest value. If their sum is below the target, the smallest also fits with everything between them.',
    'So I add r minus l pairs at once and move the left pointer. If the sum is too big, I drop the largest value.',
    'The sort takes O(n log n) and the pointers take O(n). The extra space is O(1) besides the sort.',
  ],
});
})();
