// Prefix sums and difference arrays: everything on the topic page but the problems. The rules are in the dsa-course skill, section 3g.
DSA.topic('prefix', {
  n: 'Prefix sums and difference arrays',
  sum: 'A prefix sum is a running total. Add up the array once, and then the sum of any range costs one subtraction. With a map of earlier totals you can also count the pieces with a given sum, even with negative numbers. Used backwards, the same idea applies many changes to whole ranges at once.',
  sig: [
    'Many questions of the form “sum from l to r”, and the values do not change',
    '“How many subarrays have sum k”, or “a sum divisible by k”',
    'A rule on a sum, and values may be negative, so a sliding window fails',
    'Many changes of the form “add v to everything from l to r”, then one read at the end',
    '“For each place, the product of all the others”',
  ],
  idea: [
    {
      h: 'One subtraction in place of a loop',
      p: [
        'The slow way walks over the range again for every question. A prefix sum walks over the array once and keeps every running total: P[i] is the sum of the first i values.',
      ],
      see: () => {
        const a = [2, 4, 1, 3], P = [0, 2, 6, 7, 10];
        const f = (note, ca, cp, n = 5) => ({ note, panels: [A('a', a, { cls: ca }), A('P', P.slice(0, n), { cls: cp })] });
        const none = () => '';
        return [
          f('We want the sum from index 1 to index 2. First we fill P. It starts with 0, the sum of no values.', none, () => 'on', 1),
          f('The first value is 2, so P[1] = 0 + 2 = 2.', i => (i === 0 ? 'on' : ''), i => (i === 1 ? 'on' : ''), 2),
          f('Go on in the same way: 2 + 4 = 6, 6 + 1 = 7, 7 + 3 = 10. Each value is added once.', none, none),
          f('Now the question. P[3] = 7 is the sum of the first 3 values. It ends in the right place, but it holds too much in front.', i => (i <= 2 ? 'sel' : ''), i => (i === 3 ? 'sel' : '')),
          f('P[1] = 2 is the sum of everything before index 1. This is the part that is too much.', i => (i === 0 ? 'bad' : i <= 2 ? 'sel' : ''), i => (i === 1 ? 'bad' : i === 3 ? 'sel' : '')),
          f('7 − 2 = 5, and 4 + 1 = 5. For a longer range it is still one subtraction.', i => (i === 1 || i === 2 ? 'hit' : 'out'), i => (i === 1 || i === 3 ? 'on' : '')),
        ];
      },
      keep: 'Sum from l to r = P[r + 1] − P[l]: everything up to the end, minus everything before the start.',
    },
    {
      h: 'How many pieces have sum k?',
      p: [
        'Every piece is one total minus an earlier total. So stand at the end of a piece, where the total is p. The piece has sum k when the earlier total was p − k.',
        'A map holds how often each earlier total came. Then one look finds all pieces that end here. Below, k is 3.',
      ],
      see: () => {
        const a = [3, -1, 1, 3];
        const f = (i, map, note, from) => ({ note, panels: [A('a', a, { cls: x => (from !== undefined && x >= from && x <= i ? 'hit' : x === i ? 'on' : x < i ? 'pre' : ''), ptrs: i >= 0 ? [{ n: 'i', i, c: 'p1' }] : [] }), L('the map: total → how often', map, 'map')] });
        return [
          f(-1, ['0 → 1'], 'Before the first value the total is 0. It goes into the map, for pieces that begin at index 0.'),
          f(0, ['0 → 1', '3 → 1'], 'The total is 3. Look for 3 − 3 = 0: found once. That is the piece [3]. Then save the total 3.', 0),
          f(1, ['0 → 1', '3 → 1', '2 → 1'], 'The total is 2. Look for 2 − 3 = −1: not there. Save 2.'),
          f(2, ['0 → 1', '3 → 2', '2 → 1'], 'The total is 3 again. Look for 0: found once, the piece [3, −1, 1]. Now the total 3 came twice.', 0),
          f(3, ['0 → 1', '3 → 2', '2 → 1', '6 → 1'], 'The total is 6. Look for 3: found twice. These are two pieces with the same end: [−1, 1, 3] and [3]. The count is 1 + 1 + 2 = 4.', 1),
        ];
      },
      keep: 'No start is ever thrown away. That is why negative numbers do no harm here.',
    },
    {
      h: 'What you keep about earlier totals',
      p: ['Most problems of this topic differ only in what they keep.'],
      table: [
        ['Keep', 'It answers'],
        ['all totals, in an array', 'the sum of any range'],
        ['how often each total came', 'how many pieces have sum k'],
        ['the first index of each total', 'the longest piece with sum k'],
        ['how often each remainder came', 'how many pieces have a sum divisible by k'],
      ],
    },
    {
      h: 'The same idea backwards',
      p: [
        'Now there are many changes “add v from l to r”, and one read at the end. Do not write to every place. Note only where a change starts and where it stops, in an array d. A running total does the rest.',
      ],
      see: () => {
        const f = (d, out, note, cd, co) => ({ note, panels: [A('d', d, { cls: cd }), ...(out ? [A('values', out, { cls: co })] : [])] });
        return [
          f([0, 0, 0, 0, 0, 0], null, 'Five values, all 0. The array d has one place more, for a change that runs to the last index.', () => ''),
          f([0, 2, 0, 0, -2, 0], null, 'Add 2 from index 1 to index 3: write +2 at 1, and −2 at 4, just after the end.', i => (i === 1 || i === 4 ? 'on' : '')),
          f([0, 2, 0, 5, -2, -5], null, 'Add 5 from index 3 to index 4: +5 at 3, and −5 at 5.', i => (i === 3 || i === 5 ? 'on' : '')),
          f([0, 2, 0, 5, -2, -5], [0, 2, 2, 7, 5], 'The running total of d gives the values: 0, 2, 2, 7, 5. At index 3 both changes count, so it holds 2 + 5 = 7.', () => 'pre', i => (i === 3 ? 'hit' : '')),
        ];
      },
      keep: 'Prefix sums: many reads of fixed values. Difference array: many changes, then one read.',
    },
    {
      h: 'When it does not help',
      p: [
        'If one value changes, every total after it is wrong. For changes and questions in a mixed order, use a Fenwick tree, the last card on this page.',
        'It needs something you can take away again. A sum allows that, but a largest value does not. In [9, 1, 4] the largest of the first 1 and of the first 3 is 9. That says nothing about the 1 and the 4.',
        'If no value is negative and the rule is only a limit, a sliding window does the same with less memory.',
      ],
    },
    {
      h: 'The shape of the code',
      p: ['This answers a list of questions [l, r]. The loop runs once, before the first question.'],
      code: {
        fn: 'rangeSums',
        lines: [
          'function rangeSums(a, questions) {',
          '  const P = [0];                                      // the sum of no values',
          '  for (const x of a) P.push(P[P.length - 1] + x);     // 1. add up once',
          '  return questions.map(([l, r]) => P[r + 1] - P[l]);  // 2. one subtraction each',
          '}',
        ],
        tests: [[[[2, 4, 1, 3], [[1, 2], [0, 3], [3, 3]]], [5, 10, 3]], [[[-1, 1], [[0, 1]]], [0]], [[[5], []], []]],
      },
    },
  ],
  groups: [
    { n: 'Sum of a range', hint: 'add up once, then subtract', s: [0] },
    { n: 'Pieces with a given sum', hint: 'look for an earlier total in a map', s: [1, 2] },
    { n: 'Many changes, one read', hint: 'note the start and the stop', s: [3] },
    { n: 'From several sides', hint: 'two walks, or a grid', s: [4, 5] },
    { n: 'Sums while values change', hint: 'for a second round', s: [6], later: true },
  ],
  core: [303, 560, 525, 1094, 238, 304],
  strat: [
    {
      n: 'Prefix array',
      cue: 'Sum from l to r, asked many times',
      when: 'Many questions about the sum of a[l..r], and the data does not change. Or you compare the sum on the left with the sum on the right.',
      idea: 'P[i] is the sum of the first i values, so P[0] = 0. P[r + 1] holds everything up to r, and P[l] holds everything before l. Subtract, and only a[l..r] is left. The zero at the front means that l = 0 needs no special case.',
      ex: 'a = [2, 4, 1]: P = [0, 2, 6, 7]. Sum of a[1..2] = P[3] − P[1] = 7 − 2 = 5.',
      cx: 'O(n) time and space to build, O(1) per question.',
      trap: 'Using P[r] − P[l]. It loses the last value: in the example it gives 6 − 2 = 4, not 5. P has one more place than a, so the end is P[r + 1].',
      steps: [
        'P = [0].',
        'For each x in a: push the last value of P plus x.',
        'sum(l, r) = P[r + 1] − P[l].',
        'If you walk only once, one running sum is enough. The sum to the right of i is total − left − a[i].',
      ],
      anim: null,
    },
    {
      n: 'Prefix sums plus a map',
      cue: 'How many pieces have sum k, also with negative values',
      when: 'Count or find unbroken pieces with an exact sum, even with negative numbers. A sliding window is not safe there.',
      idea: 'Let p be the sum up to here. A piece that ends here has sum k exactly when an earlier prefix sum was p − k. So a map counts the earlier prefix sums, and one look finds all these pieces. It starts with {0: 1}, for the empty start.',
      ex: '[2, 1, 4, −1], k = 3: the prefix sums are 0, 2, 3, 7, 6. At 3, look for 0: found once, the piece [2, 1]. At 6, look for 3: found once, the piece [4, −1]. Count = 2.',
      tpl: 'subarraySumK',
      cx: 'O(n) time: one look per value. O(n) space for the map.',
      trap: 'Starting with an empty map. Then pieces that begin at index 0 are lost: the example gives 1, not 2. For the longest piece, store first positions instead, and start with {0: −1}.',
      steps: [
        'seen = a map with 0 → 1. p = 0, count = 0.',
        'For each x: p += x.',
        'Add seen.get(p − k) to count, or 0 if it is not there.',
        'Only then add 1 to seen for p. Else k = 0 would count empty pieces.',
        'For the longest piece: the map holds the first index of each p, and is never overwritten. The length is i − that index.',
      ],
      anim: 'subk',
    },
    {
      n: 'Change the values first',
      cue: 'As many 0s as 1s, or a sum divisible by k',
      when: 'The rule is not a plain sum, but can become one: as many 0s as 1s, or a sum divisible by k.',
      idea: 'Count each 0 as −1. Then “as many 0s as 1s” means “sum 0”. For “divisible by k”, keep only the remainder of each prefix sum. If two prefixes have the same remainder, it cancels when you subtract them. So the piece between them is divisible by k.',
      ex: '[0, 1, 0, 1] → [−1, 1, −1, 1]: the prefix sums are 0, −1, 0, −1, 0. The first 0 and the last 0 are 4 apart, so the whole array is balanced. Longest = 4.',
      cx: 'O(n) time. The map takes O(n) space, or O(k) for remainders.',
      trap: 'In JavaScript, −1 % 2 is −1, not 1. For [−1, 2] and k = 2, the prefix remainders become −1 and 1, and the piece [2] is missed. Use ((p % k) + k) % k.',
      steps: [
        'Find the change: 0 → −1, or remainders for “divisible by k”.',
        'p = 0. The map starts with 0 → 1 to count, or 0 → −1 to find the longest.',
        'For each x: p += changed x. For remainders: p = ((p + x) % k + k) % k.',
        'Look for the same p in the map. To count, add its number. For the longest, compare i − its first index.',
        'Then store p: raise its count, or save i only if p is new.',
      ],
      anim: null,
    },
    {
      n: 'Difference array',
      cue: 'Add v to a whole range, many times',
      when: 'Many updates “add v to every place from l to r”, and the values are read only at the end. Also people who get in at one point and out at another.',
      idea: 'Do not touch every place of the range. Note only where the change starts and where it stops: +v at l, −v at r + 1. A running sum from the left carries v through the range and drops it after r. One pass applies all updates together.',
      ex: 'n = 5, add 2 to [1, 3]: d = [0, 2, 0, 0, −2, 0]. Running sum: [0, 2, 2, 2, 0].',
      tpl: 'diffArray',
      cx: 'O(1) per update, then O(n) once. O(n) space.',
      trap: 'Taking v away at r, not at r + 1. In the example place 3 then gets 0, not 2. But if the end is not part of the range, as when passengers leave there, take v away at the end itself.',
      steps: [
        'd = n + 1 zeros. The extra place is for r + 1 when r is the last index.',
        'For each update (l, r, v): d[l] += v and d[r + 1] −= v.',
        'run = 0. For i from 0 to n − 1: run += d[i], and out[i] = run.',
        'For “is it ever too full?”, compare run with the limit at each i.',
      ],
      anim: 'diffarr',
    },
    {
      n: 'From the left, then from the right',
      cue: 'For each place: everything except itself',
      when: 'Each place needs something from all the others: the product of all the rest, or the largest value on the left and on the right.',
      idea: '“Everything except me” is everything on my left together with everything on my right. One walk from the left collects the first part for all places. One walk from the right collects the second. Each walk needs only one running value, and no division.',
      ex: '[2, 5, 1, 3]: left products [1, 2, 10, 10]; right products [15, 3, 3, 1]; answer [15, 6, 30, 10].',
      cx: 'O(n) time for two passes. O(1) extra space besides the answer.',
      trap: 'Dividing the total product by each value. For [0, 2] the total is 0. The first place becomes 0 / 0 = NaN, but the answer is [2, 0].',
      steps: [
        'left = 1. For i from 0 to the end: out[i] = left, then left *= a[i].',
        'right = 1. For i from the end to 0: out[i] *= right, then right *= a[i].',
        'Always write first and multiply after. Else a[i] is part of its own answer.',
      ],
      anim: null,
    },
    {
      n: 'Prefix sums in two directions',
      cue: 'Sum of a rectangle in a fixed grid',
      when: 'Many questions about the sum of a rectangle inside a grid that does not change.',
      idea: 'Store for every corner the sum of the whole rectangle from the top left down to it. For any rectangle, take the big corner sum, then remove the part above and the part on the left. Both parts hold the top left piece, so it was removed twice. Add it back once.',
      ex: 'Grid [[1, 2], [3, 4]]: the corner sums are 1, 3, 4 and 10. The cell 4 alone is 10 − 3 − 4 + 1 = 4.',
      cx: 'O(rows × cols) once to build, O(1) for each question.',
      trap: 'Forgetting to add the top left piece back. In the example this gives 10 − 3 − 4 = 3, but the cell holds 4.',
      steps: [
        'Make a table S of zeros with one more row and one more column than the grid.',
        'Fill it row by row: S[r + 1][c + 1] = cell + S[r][c + 1] + S[r + 1][c] − S[r][c].',
        'For rows r1 to r2 and columns c1 to c2, start with S[r2 + 1][c2 + 1].',
        'Subtract S[r1][c2 + 1] (above) and S[r2 + 1][c1] (left). Add S[r1][c1].',
      ],
      anim: null,
    },
    {
      n: 'Fenwick tree: sums while values change',
      cue: 'Range sums, and values change in between',
      when: 'Many range sums on one array, and the values change between the questions. A prefix array would need a full rebuild after every change.',
      idea: 'Let slot i hold the sum of a short block that ends at i. The length of the block is the lowest 1 bit of i. A prefix is then a few blocks put together, and one value lies in only a few blocks. Both numbers are at most about log n, because every step changes one more bit.',
      ex: '[2, 6, 3]: the slots 1 to 3 hold 2, 8 and 3. The sum of all is slot 3 + slot 2 = 11. Change 6 to 4: slot 2 becomes 6, and the sum is 9.',
      cx: 'O(log n) for a change and for a sum, because each step moves by one bit of the index. O(n) space for the slots.',
      trap: 'Starting at index 0. The lowest 1 bit of 0 is 0, so the update loop adds 0 to its index and never ends. Use slots 1 to n.',
      steps: [
        'Make n + 1 slots with 0. Slot 0 stays empty.',
        'add(i, change): start at slot i + 1. Add the change, then go to i + (i & −i), while it is at most n.',
        'prefix(i): start at slot i. Add the slot, then go to i − (i & −i), until i is 0.',
        'The sum from l to r is prefix(r + 1) − prefix(l).',
        'To set a value, add the difference between the new and the old value.',
      ],
      anim: null,
    },
  ],
  traps: [
    '% keeps the sign of the left number: −3 % 5 is −3, not 2. Use ((p % k) + k) % k before you look in the map',
    'A map with a first entry needs double brackets: new Map([[0, 1]]). With new Map([0, 1]) you get a TypeError',
    'seen.get(x) is undefined for a new total, and a number plus undefined is NaN. Write seen.get(x) || 0',
    'A number above 2^53 is no longer exact. Sums rarely get there, but products do',
  ],
  which: {
    start: { q: 'Do the values change?', o: [
      ['No', 'ask'],
      ['Yes: first many changes to whole ranges, or people who get in and out, then one read', { s: 3 }],
      ['Yes: changes and questions come in a mixed order', { s: 6 }],
    ] },
    ask: { q: 'What does the problem ask for?', o: [
      ['A running total, the sum of a range, or left side against right side', { s: 0 }],
      ['The sum of a rectangle in a grid', { s: 5 }],
      ['For each place, a result from all the others', { s: 4 }],
      ['Unbroken pieces that keep a rule about their sum', 'rule'],
    ] },
    rule: { q: 'What is the rule?', o: [
      ['The sum is exactly k', { s: 1 }],
      ['As many of one kind as of another, or a sum divisible by k', { s: 2 }],
      ['The sum has an upper or a lower limit, and no value is negative', { t: 'sw', why: 'Then a longer piece never has a smaller sum, so two moving ends are enough.' }],
    ] },
  },
  quiz: [
    { q: 'For a = [2, 4, 1] we have P = [0, 2, 6, 7]. Which expression is the sum of 4 and 1?', right: 'P[3] − P[1]', wrong: ['P[2] − P[1]', 'P[2] − P[0]', 'P[3] − P[2]'], e: 'The range goes from index 1 to index 2. So take P[2 + 1] = 7 and subtract P[1] = 2, the part before index 1.' },
    { q: 'You count the pieces with sum k. Why does the map start with 0 → 1?', right: 'For the pieces that begin at index 0', wrong: ['For the values that are 0', 'So that get never returns undefined', 'Because the empty piece is part of the answer'], e: 'Such a piece has nothing in front of it. The total before it is 0, and the map must know that total.' },
    { q: 'You want the longest piece with sum k. A total comes for the second time. What do you do with its entry in the map?', right: 'Leave it as it is', wrong: ['Write the new index into it', 'Add 1 to it', 'Delete it, because it is used up'], e: 'The map holds the first index of each total. The earliest start gives the longest piece, so a later index can only be worse.' },
    { q: 'This loop counts the pieces with sum k. What does it return for a = [1, 2] and k = 0?', code: ['const seen = new Map([[0, 1]]);', 'let p = 0, count = 0;', 'for (const x of a) {', '  p += x;', '  seen.set(p, (seen.get(p) || 0) + 1);', '  count += seen.get(p - k) || 0;', '}', 'return count;'], right: '2', wrong: ['0', '1', '3'], e: 'It saves p before it looks. With k = 0 it then finds the total it has just saved, once for each value. No piece has sum 0, so the right answer is 0. Look first, then save.' },
    { q: 'You count sums divisible by 5, with the key p % 5. Two totals are 2 and −3. What happens?', right: 'They get different keys, and a piece is missed', wrong: ['Both get the key 2, so all is well', 'They get different keys, and that is right', '−3 % 5 is NaN, so the count is NaN'], e: '2 − (−3) = 5, so the piece between them counts. But −3 % 5 is −3 in JavaScript. With ((p % 5) + 5) % 5 both get the key 2.' },
    { q: 'All values are positive. You want the shortest piece with a sum of at least k. What fits best?', right: 'A sliding window', wrong: ['Totals in a map, and a look for p − k', 'A difference array', 'A map with the first index of each total'], e: 'A map finds one exact earlier total. Here many totals would do. With positive values a window finds the shortest piece in O(n) time and O(1) space.' },
    { q: 'Passengers get in at stop 2 and get out at stop 5. You add them at 2. Where do you take them away?', right: 'At 5', wrong: ['At 6', 'At 4', 'Nowhere, the running total does it'], e: 'From stop 5 on they are not in the car. You use r + 1 only when the last place r still belongs to the range.' },
    { q: 'You have P for 10,000 values. Then the value at index 0 changes. How many totals must you repair?', right: '10,000', wrong: ['1', 'About 14', 'None'], e: 'The first value is part of every total except P[0]. If changes and questions are mixed, P is too slow. A Fenwick tree repairs about 14 slots.' },
    { q: 'You know the largest of the first 3 values and the largest of the first 7. Do you now know the largest of the values 4 to 7?', right: 'Not always', wrong: ['Yes, subtract the two', 'Yes, it is the larger of the two', 'Yes, if all values are positive'], e: 'In [9, 1, 1, 4, 2, 3, 1] both are 9, but the values 4 to 7 have the largest value 4. You can take a sum away again, but not a largest value.' },
    { q: 'Product of all the others: in the walk from the left you write left *= a[i] first, and out[i] = left after it. What goes wrong?', right: 'a[i] becomes part of its own answer', wrong: ['Nothing, the order is free', 'Only the first place is wrong', 'The products grow twice as fast'], e: 'out[i] must hold the product of the values before i. So write first and multiply after. For [2, 3] the wrong order leaves [2, 6], but it must be [1, 2].' },
  ],
});
