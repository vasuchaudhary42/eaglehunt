// Full lessons for js/problems/sw-3.js: windows of a fixed length, and counting pieces with "exactly k".
(() => {
// Colours one stretch of a row. More stretches may follow; the last one that fits wins.
const span = (...parts) => i => { let c = ''; for (const [a, b, k] of parts) if (i >= a && i <= b) c = k; return c; };
const ends = (left, right) => (left === right ? [{ n: 'left, right', i: left, c: 'p1' }] : [{ n: 'left', i: left, c: 'p1' }, { n: 'right', i: right, c: 'p2' }]);

// 239: the row, and the list of places that can still win.
const W = [1, 3, -1, -3, 2, 5, 4];
const wrow = (label, parts, i) => A(label, W, { cls: span(...parts), ptrs: i === undefined ? [] : [{ n: 'new', i, c: 'p1' }] });
const wait = places => L('waiting list, as place: value', places.map(i => `${i}: ${W[i]}`), 'queue');

DSA.lesson(239, {
  call: (f, d) => f(d.a, d.k),
  hand: {
    ask: 'A window of 3 values moves over this row, one place at a time. Write down the largest value of each window.',
    why: 'There are five windows. Their largest values are 3, 3, 2, 5 and 5. The third window is −1, −3, 2, so the 3 is no longer in it.',
    wrong: [
      [[3, 5, 4], 'This cuts the row into separate groups of 3. The window moves by one place, so neighbour windows overlap.'],
      [[3, 3, 3, 5, 5], 'This keeps the largest value seen so far. In the third window the 3 has already gone out on the left.'],
      [[1, 3, 3, 3, 2, 5, 5], 'This writes an answer for each value, also before the first window is full. Only complete windows count.'],
    ],
  },
  ideas: [
    {
      name: 'Search each window', cx: ['O(n × k)', 'O(1)'],
      say: 'Take the windows one by one. Read all k values of the window and keep the largest.',
      code: ['function maxSlidingWindow(a, k) {', '  const out = [];', '  for (let start = 0; start + k <= a.length; start++) {', '    let best = a[start];', '    for (let j = start; j < start + k; j++) best = Math.max(best, a[j]);', '    out.push(best);', '  }', '  return out;', '}'],
      slow: { steps: n => (n - n / 2 + 1) * (n / 2), why: 'The table uses a window half as long as the row. Two neighbour windows share almost all values, and we read all of them again.' },
      learn: 'Do not start from zero in each window. Take something along from the window before.',
    },
    {
      name: 'Take the largest along', cx: ['O(n × k)', 'O(1)'],
      say: 'Remember where the largest value stands. A new value only has to beat that one. Search the whole window again only when the largest has gone out.',
      code: ['function maxSlidingWindow(a, k) {', '  const out = [];', '  let best = -1;                       // place of the largest value', '  for (let start = 0; start + k <= a.length; start++) {', '    const end = start + k - 1;', '    if (best < start) {                // it has gone out: search again', '      best = start;', '      for (let j = start; j <= end; j++) if (a[j] >= a[best]) best = j;', '    } else if (a[end] >= a[best]) best = end;', '    out.push(a[best]);', '  }', '  return out;', '}'],
      slow: { steps: n => (n - n / 2 + 1) * (n / 2), why: 'It is quick on many rows. But in a falling row like 9, 8, 7, 6 the largest is always the first to go out. Then every move needs a full search.' },
      learn: 'One value is not enough. When the largest goes out, the next largest must be ready.',
    },
  ],
  best: { name: 'List of possible winners', cx: ['O(n)', 'O(k)'], steps: n => 2 * n },
  sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'This is the first window. The 1 stands to the left of the 3. Can the 1 be the largest in a later window?', right: 'No, the 3 is there as long as the 1 is', wrong: ['Yes, as soon as the 3 has gone out', 'Yes, if only smaller values follow'], show: [wrow('the first window', [[0, 2, 'sel']])] },
      note: 'The 1 goes out before the 3. So each window with the 1 has the 3 as well, and the 3 is larger. We can forget the 1 for good.', panels: [wrow('the 1 is beaten', [[0, 0, 'out'], [1, 2, 'sel']])] },
    { ask: { q: 'The −1 is smaller than the 3 too, but it stands to the right of it. Can we forget the −1?', right: 'No, it stays longer than the 3', wrong: ['Yes, the 3 beats it in every window', 'Yes, it is not the largest now'] },
      note: 'The 3 goes out first. After that, the −1 could be the largest. So it must wait. We keep a list of all values that can still win.', panels: [wrow('3 and −1 can still win', [[0, 0, 'out'], [1, 2, 'sel']]), wait([1, 2])] },
    { note: 'The window moves and −3 comes in. It is the smallest, but also the one that stays longest, so it joins at the back. The values in the list always fall from front to back. So the front is the largest: 3.', panels: [wrow('window at places 1 to 3', [[1, 3, 'sel'], [3, 3, 'on']], 3), wait([1, 2, 3])] },
    { ask: { q: 'Now the 2 comes in. Which waiting values can never win again?', right: '−1 and −3', wrong: ['Only −3, the last one', 'All three, because 2 is the newest'] },
      note: 'They are smaller than 2 and go out before it. We remove from the back and stop at the first larger value, the 3. All values in front of it would be larger still, so we need not look at them.', panels: [wrow('the 2 beats −3 and −1', [[1, 1, 'sel'], [2, 3, 'out'], [4, 4, 'on']], 4), wait([1, 4])] },
    { ask: { q: 'The window now covers places 2 to 4. The front of the list is the 3 from place 1. Is 3 the answer?', right: 'No, it has gone out of the window', wrong: ['Yes, the front is always the answer', 'Yes, because it is larger than 2'] },
      note: 'Place 1 is left of the window, so the 3 is dropped at the front. The next largest is ready: 2. We can see this only because the list keeps places. The value 3 alone does not tell where it stood.', panels: [wrow('window at places 2 to 4', [[2, 3, 'out'], [4, 4, 'hit']], 4), wait([4])] },
    { ask: { q: 'One new value can remove many waiting values. How many removals can all 7 values cause together?', right: 'At most 7', wrong: ['Up to 7 × 7', 'Up to 7 for each window'] },
      note: 'The 5 removes the 2 and waits alone. A removed value never comes back. Each value joins once and is removed at most once, so 7 values need at most 14 moves, for any window length.', panels: [wrow('window at places 3 to 5', [[3, 4, 'out'], [5, 5, 'hit']], 5), wait([5])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'dq is the waiting list and holds places. head says where its front is.', why: 'To drop the front we only raise head. Calling shift could move the whole array each time.' },
    { name: 'Remove beaten values', lines: [3, 4], what: 'Remove from the back each value that is not larger than the new one.', why: 'They go out earlier and are not larger, so they can never be the answer again.' },
    { name: 'Join at the back', lines: [5, 5], what: 'Put the place of the new value at the end, always.', why: 'Even a small value can win later, when the larger ones have gone out.' },
    { name: 'Drop the old front', lines: [6, 6], what: 'If the front place is left of the window, move head on by one.', why: 'The window moves by one place, so at most one value goes out. One if is enough.' },
    { name: 'Write the answer', lines: [7, 9], what: 'From the first full window on, write the front value.', why: 'The list falls from front to back, so its front is the largest value of the window.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'A new value a[i] comes in. What do we remove?', wrong: ['if (dq.length > head && a[dq[dq.length - 1]] <= a[i]) dq.pop();', 'while (dq.length > head && a[dq[head]] <= a[i]) head++;'], why: ['One new value can beat many waiting values. With if, only one of them goes.', 'This starts at the front. A large front value stops it, and beaten values behind it stay in the list.'] },
      { line: 6, q: 'When is the front too old?', wrong: ['if (dq[head] < i - k) head++;', 'if (dq.length - head > k) head++;'], why: ['The window starts at i − k + 1. Place i − k is already outside, so it must go too.', 'The list is often shorter than the window. Its length does not tell if the front place is still inside.'] },
      { line: 7, q: 'What do we write, and from when on?', wrong: ['if (i >= k) out.push(a[dq[head]]);', 'if (i >= k - 1) out.push(a[dq[dq.length - 1]]);'], why: ['The first window is full at i = k − 1. This line misses its answer.', 'The back is always the newest value. The largest value stands at the front.'] },
    ],
  },
  say: [
    'Searching every window again is O(n × k). If I keep only the largest value, I am lost when it goes out.',
    'So I keep a list of all values that can still become the largest.',
    'When a new value comes in, I remove smaller or equal values from the back. They go out earlier, so they can never win.',
    'The list falls from front to back, so the front is the answer. I store places, to see when the front goes out of the window.',
    'Each value joins once and is removed at most once. That is O(n) time. With a real deque it is O(k) space, because at most k values wait.',
  ],
});

// 643: the row with one piece of 4 marked, and the sum of that piece.
const V = [1, 12, -5, -6, 50, 3];
const vrow = (label, ...parts) => A(label, V, { cls: span(...parts) });

DSA.lesson(643, {
  hand: {
    ask: 'k is 4. What is the largest average of 4 neighbours in this row?',
    why: 'There are three pieces of 4 neighbours, with the sums 2, 51 and 42. The best one is 51 / 4 = 12.75.',
    wrong: [
      [16.5, 'This takes the four largest values: 50, 12, 3 and 1. But a piece is unbroken, so its values must be neighbours.'],
      [51, 'This is the sum of the best piece. The average is the sum divided by 4.'],
      [50, 'This takes the 50 alone. A piece must have exactly 4 values, not fewer.'],
    ],
  },
  ideas: [
    {
      name: 'Add up each piece', cx: ['O(n × k)', 'O(1)'],
      say: 'Take each start. Add the k values from there, divide by k, and keep the largest average.',
      code: ['function findMaxAverage(nums, k) {', '  let best = -Infinity;', '  for (let start = 0; start + k <= nums.length; start++) {', '    let sum = 0;', '    for (let j = start; j < start + k; j++) sum += nums[j];', '    best = Math.max(best, sum / k);', '  }', '  return best;', '}'],
      slow: { steps: n => (n - n / 2 + 1) * (n / 2), why: 'The table uses a piece half as long as the row. Most values stand in thousands of pieces, and each time we add them again.' },
      learn: 'Two neighbour pieces share all their values except one at each end.',
    },
  ],
  best: { name: 'Sliding sum', cx: ['O(n)', 'O(1)'], steps: n => 1.5 * n },
  sizes: { of: 'values', n: [10, 1000, 100000] },
  see: () => [
    { note: 'The first piece has no piece before it, so we add its four values one by one. The sum is 2.', panels: [vrow('the first piece', [0, 3, 'sel']), L('sum', [2])] },
    { ask: { q: 'The piece moves one place to the right. How does the sum change?', right: 'Plus 50, minus 1', wrong: ['Plus 50, minus 12', 'Only plus 50'] },
      note: '50 comes in and 1 goes out: 2 + 50 − 1 = 51. The values 12, −5 and −6 were in the old sum and stay in the new one. We did not read them again.', panels: [vrow('one in, one out', [0, 0, 'bad'], [1, 3, 'sel'], [4, 4, 'on']), L('sum', [51])] },
    { ask: { q: 'Imagine a piece of 1000 values. How many values must we read to move it by one place?', right: '2', wrong: ['1000', '999'] },
      note: 'The middle always stays, whether it has 3 values or 999. Here is the last move: 51 + 3 − 12 = 42.', panels: [vrow('the last move', [1, 1, 'bad'], [2, 4, 'sel'], [5, 5, 'on']), L('sum', [42])] },
    { ask: { q: 'We have the sums 2, 51 and 42. Must we divide each one to find the best average?', right: 'No, the largest sum is enough', wrong: ['Yes, a smaller sum may have a larger average', 'Yes, because some values are negative'] },
      note: 'All pieces have 4 values, so every sum is divided by the same number. That never changes which one is the largest. We compare sums and divide once, at the end.', panels: [G('same order in both columns', [[2, 0.5], [51, 12.75], [42, 10.5]].map((r, i) => r.map(v => ({ v, c: i === 1 ? 'hit' : '' }))), { rh: ['piece 1', 'piece 2', 'piece 3'], ch: ['sum', 'average'] })] },
    { ask: { q: 'A new row, with k = 1. The code starts with best = 0. What does it return?', right: '0, which is wrong', wrong: ['−1, the largest value', '−4, the last value'], show: [A('a row with only negative values', [-3, -1, -4])] },
      note: 'None of these sums is larger than 0, so best never changes. But no piece has the sum 0. The first best must be a real sum: the one of the first piece.', panels: [A('best starts with −3, then becomes −1', [-3, -1, -4], { cls: i => (i === 1 ? 'hit' : '') })] },
  ],
  parts: [
    { name: 'First piece', lines: [2, 3], what: 'Add the first k values.', why: 'This is the only piece we add up in full. All others grow out of it.' },
    { name: 'First best', lines: [4, 4], what: 'The first sum is the best one so far.', why: 'A real sum is a safe start, even when all values are negative.' },
    { name: 'Move by one place', lines: [5, 6], what: 'Add the value that comes in and take away the value that goes out.', why: 'The new piece ends at i and starts at i − k + 1. So the value at i − k has just gone out.' },
    { name: 'Compare', lines: [7, 8], what: 'Keep the larger sum.', why: 'Now the sum covers exactly k values again, so the comparison is fair.' },
    { name: 'Answer', lines: [9, 9], what: 'Divide the best sum by k.', why: 'One division at the end is enough, because k is the same for all pieces.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What is the best sum before the piece moves?', wrong: ['let best = 0;', 'let best = -Infinity;'], why: ['If all sums are negative, 0 wins, but no piece has that sum.', 'The loop below starts with the second piece. So the first piece would never be compared.'] },
      { line: 6, q: 'The piece moves so that it ends at i. How does the sum change?', wrong: ['sum += nums[i] - nums[i - k + 1];', 'sum += nums[i];'], why: ['Place i − k + 1 is the first value of the new piece. It must stay in the sum.', 'Nothing goes out here, so the piece gets longer and longer.'] },
    ],
  },
  say: [
    'All pieces have the same length, so the largest sum also gives the largest average.',
    'Adding up each piece again costs O(n × k). But neighbour pieces differ in only two values.',
    'So I add up the first piece once. Then for each move I add the new value and subtract the old one.',
    'That is O(n) time and O(1) space. I start best with the first sum, because all values may be negative.',
  ],
});

// 1456: the letters with 1 for a vowel and 0 for any other letter below them.
const S = 'abciiidef'.split(''), vowel = c => ('aeiou'.includes(c) ? 1 : 0);
const letters = (label, word, cls = () => '') => G(label, [word.map((v, i) => ({ v, c: cls(i) })), word.map((v, i) => ({ v: vowel(v), c: cls(i) }))], { rh: ['letter', 'vowel?'], ch: word.map((v, i) => i) });

DSA.lesson(1456, {
  hand: {
    ask: 'k is 3. What is the largest number of vowels in 3 neighbour letters?',
    why: 'The piece "iii" has 3 vowels. Each i counts, and 3 letters cannot hold more than 3 vowels.',
    wrong: [
      [5, 'This counts the vowels of the whole string: a, i, i, i, e. Only 3 neighbour letters may be used at a time.'],
      [2, 'This counts different vowels, like i and e in "ide". But every copy counts, so "iii" has 3.'],
    ],
  },
  ideas: [
    {
      name: 'Count in each piece', cx: ['O(n × k)', 'O(1)'],
      say: 'Take each start. Look at the k letters from there and count the vowels. Keep the largest count.',
      code: ['function maxVowels(s, k) {', '  let best = 0;', '  for (let start = 0; start + k <= s.length; start++) {', '    let count = 0;', '    for (let j = start; j < start + k; j++)', "      if ('aeiou'.includes(s[j])) count++;", '    best = Math.max(best, count);', '  }', '  return best;', '}'],
      slow: { steps: n => (n - n / 2 + 1) * (n / 2), why: 'The table uses a piece half as long as the string. The same letter is asked "are you a vowel?" once for each piece it stands in.' },
      learn: 'When the piece moves by one, only two letters change. All the others were already counted.',
    },
  ],
  best: { name: 'Sliding count', cx: ['O(n)', 'O(1)'], steps: n => 1.5 * n },
  sizes: { of: 'letters', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Write 1 below each vowel and 0 below every other letter. The number of vowels in a piece is now the sum of its numbers. The first piece "abc" has 1 + 0 + 0 = 1.', panels: [letters('letters as 1 and 0', S, span([0, 2, 'sel'])), L('count', [1])] },
    { ask: { q: 'The piece moves from "abc" to "bci". What is the new count?', right: '1, the same as before', wrong: ['2, because a vowel came in', '0, because a vowel went out'] },
      note: 'The i comes in: plus 1. The a goes out: minus 1. Both ends must be checked. The letters b and c are not looked at again.', panels: [letters('i comes in, a goes out', S, span([0, 0, 'bad'], [1, 2, 'sel'], [3, 3, 'on'])), L('count', [1])] },
    { ask: { q: 'Think of any single move, with any k. By how much can the count change?', right: 'By 1 at most', wrong: ['By 2 at most', 'By k at most'] },
      note: 'These are all the cases. The letter that comes in can only add 1, and the letter that goes out can only take 1 away. So two small checks are enough for every move.', panels: [G('change of the count in one move', [[{ v: '0', c: '' }, { v: '+1', c: 'hit' }], [{ v: '−1', c: 'bad' }, { v: '0', c: '' }]], { rh: ['vowel comes in', 'other letter comes in'], ch: ['vowel goes out', 'other letter goes out'] })] },
    { ask: { q: 'A new string: "aba" with k = 2. The last a has come in, and the first a has not gone out yet. The count is 2. May we save 2 as the best?', right: 'No, three letters are counted now', wrong: ['Yes, it is the largest count so far', 'Yes, the next step cannot change it'], show: [letters('in the middle of a move', ['a', 'b', 'a'], span([0, 1, 'sel'], [2, 2, 'on'])), L('count', [2])] },
      note: 'When the first a has gone out, the count is 1, and that is the right answer. So do both checks first and compare after them.', panels: [letters('the move is complete', ['a', 'b', 'a'], span([0, 0, 'bad'], [1, 2, 'sel'])), L('count', [1])] },
    { note: 'Back to "abciiidef". These are the counts after each complete move. The largest one is 3, for the piece "iii".', panels: [A('count of each piece, by its first letter', [1, 1, 2, 3, 2, 2, 1], { cls: i => (i === 3 ? 'hit' : '') })] },
  ],
  parts: [
    { name: 'Vowel test', lines: [2, 2], what: 'A small helper that says if a letter is a vowel.', why: 'We need the same test in three places.' },
    { name: 'First piece', lines: [3, 5], what: 'Count the vowels in the first k letters. This is the first best.', why: 'The loop below only changes a count. It needs a correct one to start from.' },
    { name: 'Move by one letter', lines: [6, 8], what: 'Add 1 if the new letter is a vowel. Take 1 away if the old letter was one.', why: 'These two letters are the only difference between the two pieces.' },
    { name: 'Compare', lines: [9, 10], what: 'Keep the larger count.', why: 'It stands after both checks, when the count covers exactly k letters.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the best count.', why: 'Every piece of k letters was compared once.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'The first piece is counted. What is the best so far?', wrong: ['let best = 0;'], why: ['The loop below starts with the second piece. If the first piece is the best one, its count is lost.'] },
      { line: 7, q: 'What does the new letter do to the count?', wrong: ['if (isVowel(s[i])) best++;', 'count += isVowel(s[i]) ? 1 : -1;'], why: ['A new vowel does not always give a new best. An old vowel may go out in the same move.', 'A letter that is no vowel adds nothing. It does not take a counted vowel away.'] },
      { line: 8, q: 'Which letter goes out, and what does it change?', wrong: ['if (isVowel(s[i - k + 1])) count--;', 'count--;'], why: ['Place i − k + 1 is the first letter of the new piece, so it stays.', 'The letter that goes out may be no vowel. Then the count must not fall.'] },
    ],
  },
  say: [
    'I count the vowels in the first k letters. Then I move the piece one letter at a time.',
    'Only two letters change in a move. If the new one is a vowel, I add 1. If the old one was a vowel, I subtract 1.',
    'I compare with the best only after both checks, when the count covers exactly k letters.',
    'Each letter comes in once and goes out at most once. So it is O(n) time and O(1) space, for any k.',
  ],
});

// 1248: one right end at a time, and all starts for it.
const E = [2, 1, 2, 2, 1, 2];
const erow = (label, ptrs, ...parts) => A(label, E, { cls: span(...parts), ptrs });
const totals = (rows, names) => G('number of starts for each right end', rows.map((r, k) => [...r, r.reduce((a, b) => a + b, 0)].map((v, i) => ({ v, c: i === r.length ? 'on' : k === 2 ? 'hit' : '' }))), { rh: names, ch: [...rows[0].map((v, i) => `end ${i}`), 'total'] });

DSA.lesson(1248, {
  hand: {
    preset: 1,
    ask: 'k is 1. How many pieces of this row hold exactly one odd number?',
    why: 'With the 1 at place 1, there are 2 starts and 3 ends: 6 pieces. With the 1 at place 4, there are 3 starts and 2 ends: 6 more. Together 12.',
    wrong: [
      [2, 'This counts only the two pieces [1] and [1]. A piece may also hold even numbers on both sides.'],
      [8, 'This counts pieces with the same values only once. Two pieces are different when they stand at different places.'],
      [17, 'This also counts the 5 pieces with no odd number. Exactly one means not fewer than one.'],
    ],
  },
  ideas: [
    {
      name: 'Try every piece', cx: ['O(n²)', 'O(1)'],
      say: 'Take each right end. Walk to the left from there, count the odd numbers, and add 1 each time the count is exactly k.',
      code: ['function numberOfSubarrays(nums, k) {', '  let total = 0;', '  for (let right = 0; right < nums.length; right++) {', '    let odd = 0;', '    for (let start = right; start >= 0; start--) {', '      if (nums[start] % 2 === 1) odd++;', '      if (odd === k) total++;', '    }', '  }', '  return total;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'Each right end walks back to the start of the row. Neighbour ends count the same odd numbers again.' },
      learn: 'Take one right end at a time and ask: how many starts are good for it?',
    },
    {
      name: 'One window', cx: ['O(n)', 'O(1)'],
      say: 'Use a sliding window. Move left when there are more than k odd numbers. When there are exactly k, add 1.',
      code: ['function numberOfSubarrays(nums, k) {', '  let left = 0, odd = 0, total = 0;', '  for (let right = 0; right < nums.length; right++) {', '    if (nums[right] % 2 === 1) odd++;', '    while (odd > k) {', '      if (nums[left] % 2 === 1) odd--;', '      left++;', '    }', '    if (odd === k) total++;', '  }', '  return total;', '}'],
      fails: { d: { nums: [2, 1, 2], k: 1 }, why: 'For the end at place 1, both [2, 1] and [1] are good. The window stands on [2, 1] and adds only 1. The same happens for the end at place 2, so two pieces are missed.' },
      learn: 'One right end can have many good starts. We must add all of them in one step.',
    },
  ],
  best: { name: 'At most k, twice', cx: ['O(n)', 'O(1)'], steps: n => 4 * n },
  sizes: { of: 'values', n: [10, 1000, 50000] },
  see: () => [
    { ask: { q: 'k is 1, and the piece must end at place 3. Which starts give exactly one odd number?', right: 'Places 0 and 1', wrong: ['Only place 1', 'Places 0, 1, 2 and 3'], show: [erow('the end is fixed at place 3', [{ n: 'end', i: 3, c: 'p2' }], [0, 3, 'sel'])] },
      note: 'Below the row you see how many odd numbers each start gives. The good starts begin at place 0 and stop after place 1. These are two borders, and one left pointer can mark only one.', panels: [erow('good starts for the end at place 3', [{ n: 'end', i: 3, c: 'p2' }], [0, 1, 'hit']), A('odd numbers from this start to place 3', [1, 1, 0, 0], { cls: span([0, 1, 'hit']) })] },
    { ask: { q: 'Now an easier question: at most one odd number. Place 0 is a good start. What about the starts to the right of it?', right: 'All of them are good', wrong: ['Each one must be checked', 'Only those that stand on an odd number'] },
      note: 'A later start only cuts values off, and that never adds an odd number. So all starts from left to right are good. We get their number in one step: 3 − 0 + 1 = 4.', panels: [erow('at most 1 odd: 4 starts', ends(0, 3), [0, 3, 'sel'])] },
    { ask: { q: 'We wanted exactly one. Which of these 4 starts are too many?', right: 'Those with no odd number', wrong: ['Those that stand on an even number', 'All except the one at left'] },
      note: 'Those starts have at most 0 odd numbers. So the same easy question finds them, with the limit 0. Its left stands at place 2, and it counts 3 − 2 + 1 = 2 starts.', panels: [erow('at most 1 odd: 4 starts', ends(0, 3), [0, 3, 'sel']), erow('at most 0 odd: 2 starts', ends(2, 3), [2, 3, 'r2'])] },
    { note: 'Take the second group away from the first: 4 − 2 = 2. What stays is places 0 and 1, the starts with exactly one odd number.', panels: [erow('exactly 1 odd: 2 starts', [{ n: 'end', i: 3, c: 'p2' }], [0, 1, 'hit'], [2, 3, 'out'])] },
    { ask: { q: 'This works for each right end. Must both counts run together, end by end?', right: 'No, we can subtract the two totals', wrong: ['Yes, each end needs its own subtraction', 'Yes, both must share the same left'] },
      note: 'It does not matter if we subtract in each column or only at the end: 17 − 5 = 12. So one function with a limit is enough, and we call it twice.', panels: [totals([[1, 2, 3, 4, 3, 4], [1, 0, 1, 2, 0, 1], [0, 2, 2, 2, 3, 3]], ['at most 1', 'at most 0', 'exactly 1'])] },
  ],
  parts: [
    { name: 'Helper with a limit', lines: [2, 3], what: 'atMost counts the pieces with at most limit odd numbers.', why: 'We need the same count for two limits, so each call starts with fresh counters.' },
    { name: 'New value', lines: [4, 5], what: 'The window grows to the right. An odd value raises the count.', why: 'Each round settles all pieces that end at right.' },
    { name: 'Repair', lines: [6, 9], what: 'While there are too many odd numbers, cut from the left.', why: 'It stops as soon as the window is allowed. So left is the first good start.' },
    { name: 'Count the starts', lines: [10, 12], what: 'Add the number of places from left to right.', why: 'Every later start is good too. If the window is empty, this adds 0.' },
    { name: 'Subtract', lines: [14, 14], what: 'Take the pieces with at most k − 1 away from those with at most k.', why: 'Only the pieces with exactly k are left.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'When must the window get shorter?', wrong: ['if (odd > limit) {', 'while (odd > k) {'], why: ['The first value on the left may be even. Then one cut is not enough.', 'This uses k in both calls. The two counts are equal, and the result is always 0.'] },
      { line: 10, q: 'The window is allowed now. How many pieces end at right?', wrong: ['total++;', 'if (odd === limit) total++;'], why: ['This counts only the longest piece. Each start from left to right gives one more.', 'This is the single window again. It finds one start for each end, not all of them.'] },
      { line: 14, q: 'How do two easy counts give exactly k?', wrong: ['return atMost(k);', 'return atMost(k + 1) - atMost(k);'], why: ['Pieces with fewer than k odd numbers are still in this count.', 'This leaves the pieces with exactly k + 1 odd numbers.'] },
    ],
  },
  say: [
    'For one right end, many starts can give exactly k odd numbers. A single window finds only one of them.',
    'At most k is easier. If one start is good, every later start is good too, because cutting never adds an odd number.',
    'So for each right end I add right minus left plus 1.',
    'Exactly k is at most k minus at most k − 1. I run the same function twice.',
    'In each run left and right only move forward, so it is O(n) time and O(1) space.',
  ],
});

// 992: the same picture of starts, and the map that says how often each value stands in the window.
const Q = [1, 2, 1, 2, 3];
const qrow = (label, ptrs, ...parts) => A(label, Q, { cls: span(...parts), ptrs });
const copies = pairs => L('map, as value: copies in the window', pairs.map(([v, c]) => `${v}: ${c}`));

DSA.lesson(992, {
  hand: {
    ask: 'k is 2. How many pieces of this row hold exactly 2 different values?',
    why: 'Four pieces have length 2, two have length 3 and one has length 4: the piece 1, 2, 1, 2. Together 7.',
    wrong: [
      [4, 'This counts only the pieces of length 2. A longer piece like 1, 2, 1 also holds just 2 different values.'],
      [6, 'This counts 1, 2 only once. It stands at two places in the row, so it is two pieces.'],
      [12, 'This also counts the 5 pieces of a single value. They hold 1 different value, not 2.'],
    ],
  },
  ideas: [
    {
      name: 'Try every piece', cx: ['O(n²)', 'O(k)'],
      say: 'Take each start and walk to the right. Put the values in a Set. Its size is the number of different values.',
      code: ['function subarraysWithKDistinct(nums, k) {', '  let total = 0;', '  for (let start = 0; start < nums.length; start++) {', '    const seen = new Set();', '    for (let end = start; end < nums.length; end++) {', '      seen.add(nums[end]);', '      if (seen.size > k) break;', '      if (seen.size === k) total++;', '    }', '  }', '  return total;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'The break helps only if k is small. With a large k each start walks to the end of the row and builds a new Set.' },
      learn: 'Two neighbour pieces hold nearly the same values. Keep one window and change it.',
    },
    {
      name: 'Shrink and count', cx: ['O(n)', 'O(k)'],
      say: 'Let a window grow to the right. While it holds exactly k different values, add 1 and cut the first value off.',
      code: ['function subarraysWithKDistinct(nums, k) {', '  const count = new Map();', '  let left = 0, total = 0;', '  for (let right = 0; right < nums.length; right++) {', '    count.set(nums[right], (count.get(nums[right]) || 0) + 1);', '    while (count.size === k) {', '      total++;', '      const v = nums[left++];', '      if (count.get(v) === 1) count.delete(v);', '      else count.set(v, count.get(v) - 1);', '    }', '  }', '  return total;', '}'],
      fails: { d: { nums: [1, 2, 1], k: 2 }, why: 'For the end at place 1 it counts [1, 2] and cuts the first 1 off. But that start is still needed: with the end at place 2 it gives [1, 2, 1]. left cannot go back, so this piece is lost.' },
      learn: 'left may only pass a start that is bad for every later end too.',
    },
  ],
  best: { name: 'At most k, twice', cx: ['O(n)', 'O(k)'], steps: n => 4 * n },
  sizes: { of: 'values', n: [10, 1000, 20000] },
  see: () => [
    { ask: { q: 'k is 2, and the piece must end at place 3. How many starts give exactly 2 different values?', right: '3', wrong: ['1', '4'], show: [qrow('the end is fixed at place 3', [{ n: 'end', i: 3, c: 'p2' }], [0, 3, 'sel'])] },
      note: 'Starts 0, 1 and 2 are good, all for the same end. In one single window, left would have to stand at three places at the same time.', panels: [qrow('good starts for the end at place 3', [{ n: 'end', i: 3, c: 'p2' }], [0, 2, 'hit']), A('different values from this start to place 3', [2, 2, 2, 1], { cls: span([0, 2, 'hit']) })] },
    { ask: { q: 'Look at the numbers 2, 2, 2, 1. When the start moves right, can this number ever grow?', right: 'No, it stays or falls', wrong: ['Yes, in a row with more values', 'Yes, when a rare value comes to the front'] },
      note: 'Cutting a value off never brings a new one in. So with at most 2 different values, one good start makes all later starts good. A bad start stays bad for later ends, so left may pass it. Here we count 3 − 0 + 1 = 4.', panels: [qrow('at most 2 different: 4 starts', ends(0, 3), [0, 3, 'sel'])] },
    { ask: { q: 'We want 3 starts but have 4. What do we subtract?', right: 'The starts with at most 1 different value', wrong: ['Always 1, for the last start', 'The starts whose value appears twice'] },
      note: 'With the limit 1, left stands at place 3 and counts one start. 4 − 1 = 3. It is not always one start: in a row like 1, 2, 2 the last end has two of them.', panels: [qrow('at most 2 different: 4 starts', ends(0, 3), [0, 3, 'sel']), qrow('at most 1 different: 1 start', ends(3, 3), [3, 3, 'r2'])] },
    { ask: { q: 'The limit is 2 again, and the 3 comes in. That makes 3 different values. left passes the 1 at place 0. How many are in the window now?', right: 'Still 3', wrong: ['2, because the 1 is gone', '4, one for each place'], show: [qrow('the 3 has come in', ends(0, 4), [0, 3, 'sel'], [4, 4, 'on']), copies([[1, 2], [2, 2], [3, 1]])] },
      note: 'There is another 1 at place 2. So one cut does not always remove a value. The map must know how many copies of each value are in the window.', panels: [qrow('one copy of 1 is cut off', ends(1, 4), [0, 0, 'out'], [1, 4, 'sel']), copies([[1, 1], [2, 2], [3, 1]])] },
    { ask: { q: 'left goes on. It passes a 2 and then the last 1. What must happen to the 1 in the map?', right: 'Its entry must be deleted', wrong: ['Its count is set to 0 and it stays', 'Nothing, it may come back later'] },
      note: 'The code reads the size of the map as the number of different values. An entry with count 0 would still be part of the size. Now the size is 2, and left stops at place 3.', panels: [qrow('two different values again', ends(3, 4), [0, 2, 'out'], [3, 4, 'sel']), copies([[2, 1], [3, 1]])] },
    { note: 'These are the counts for all ends. The totals give the answer: 12 − 5 = 7. So we need one function with a limit, and we call it twice.', panels: [totals([[1, 2, 3, 4, 2], [1, 1, 1, 1, 1], [0, 1, 2, 3, 1]], ['at most 2', 'at most 1', 'exactly 2'])] },
  ],
  parts: [
    { name: 'Helper with a limit', lines: [2, 4], what: 'atMost counts the pieces with at most limit different values. It keeps a map from value to copies.', why: 'Both calls need an empty map and a left at 0.' },
    { name: 'New value', lines: [5, 6], what: 'Add one copy of the value at right.', why: 'If the value is new, the map gets a new entry and its size grows.' },
    { name: 'Repair', lines: [7, 11], what: 'While there are too many different values, take one copy away at left.', why: 'The entry is deleted only with its last copy, so the size stays correct.' },
    { name: 'Count the starts', lines: [12, 14], what: 'Add the number of places from left to right.', why: 'left is the first good start, and all starts after it are good too.' },
    { name: 'Subtract', lines: [16, 16], what: 'Take the count for k − 1 away from the count for k.', why: 'Pieces with fewer than k different values are in both counts, so they cancel out.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'One copy of v goes out. When does v leave the map?', wrong: ['if (count.has(v)) count.delete(v);', 'if (count.get(v) === 0) count.delete(v);'], why: ['More copies of v may still be in the window. Then the map forgets a value that is there.', 'This reads the count before the copy is taken away. The last copy is then set to 0, and the entry stays.'] },
      { line: 12, q: 'How many pieces that end at right are allowed?', wrong: ['if (count.size === limit) total++;', 'total += count.size;'], why: ['This finds one start for each end. All starts from left to right are allowed.', 'This adds the number of different values. We need the number of starts.'] },
      { line: 16, q: 'Which two counts give exactly k?', wrong: ['return atMost(k);', 'return atMost(k) - atMost(1);'], why: ['Pieces with fewer than k different values are still in this count.', 'This removes only the pieces with one value. For k = 3, pieces with 2 different values stay in.'] },
    ],
  },
  say: [
    'For one right end there can be many starts with exactly k different values, and later ends may need them again.',
    'At most k is easy for a window. Cutting from the left never adds a new value, so all starts from left to right are good.',
    'I count at most k and subtract at most k − 1. What is left has exactly k.',
    'A map holds the copies of each value. I delete an entry when its last copy goes out, so the size is right.',
    'Each pointer only moves forward, in two runs. That is O(n) time and O(k) space.',
  ],
});
})();
