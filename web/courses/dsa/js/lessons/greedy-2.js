// Full lessons for js/problems/greedy-2.js (605, 334, 763, 1899, 678). See section 3d of the dsa-course skill.
(() => {
// 605: a row of plots. put = new flowers, lost = plots that cannot take one any more.
const plots = (label, bed, put = [], lost = [], ptrs = []) => A(label, bed.map((v, i) => (put.includes(i) ? 1 : v)), { cls: i => (put.includes(i) ? 'hit' : bed[i] ? 'sel' : lost.includes(i) ? 'out' : ''), ptrs });
const ROW = [1, 0, 0, 0, 0, 0, 0, 0], BED = [1, 0, 0, 0, 0, 0, 1, 0, 0];

DSA.lesson(605, {
  hand: {
    ask: 'There are two flowers in this row. Can you plant 3 more, with no two flowers side by side?',
    why: 'Plots 2 and 4 fit into the long gap, and plot 8 is free at the end of the row. That makes 3.',
    wrong: [[false, 'You get this when you plant at 3, in the middle of the gap. That flower blocks 2 and 4, and then only plot 8 is left.']],
  },
  ideas: [
    {
      name: 'Count the free plots', cx: ['O(n)', 'O(1)'],
      say: 'A plot is free when it is empty and has no flower beside it. Count the free plots and compare the count with n.',
      code: ['function canPlaceFlowers(bed, n) {', '  let free = 0;', '  for (let i = 0; i < bed.length; i++)', '    if (!bed[i] && !bed[i - 1] && !bed[i + 1]) free++;', '  return free >= n;', '}'],
      fails: { d: { bed: [1, 0, 0, 0, 0, 1], n: 2 }, why: 'Plots 2 and 3 are both free, so the count is 2. But they are side by side. When one gets a flower, the other is not free any more.' },
      learn: 'Each new flower changes the row, so write it down before you look at the next plot.',
    },
    {
      name: 'Keep far from flowers', cx: ['O(n³)', 'O(1)'],
      say: 'Plant one flower at a time. Always take the plot that is farthest from every flower, because there it seems to disturb nobody.',
      code: ['function canPlaceFlowers(bed, n) {', '  for (; n > 0; n--) {', '    let best = -1, far = 1;', '    for (let i = 0; i < bed.length; i++) {', '      let d = Infinity;', '      bed.forEach((v, j) => { if (v) d = Math.min(d, Math.abs(i - j)); });', '      if (d > far) { far = d; best = i; }', '    }', '    if (best < 0) return false;', '    bed[best] = 1;', '  }', '  return true;', '}'],
      fails: { d: { bed: [1, 0, 0, 0, 0, 0, 1], n: 2 }, why: 'Plot 3 is the farthest, so it gets the first flower. Now every empty plot has a flower beside it. Plots 2 and 4 would have given two.' },
      learn: 'Wide space around a flower is wasted space. We want the plot that takes the least from the others.',
    },
  ],
  best: { name: 'Earliest free plot', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'Another row, with one old flower at plot 0. A friend plants at 3 and 6. The plan keeps the rule. But plot 2 was free too, and it comes earlier. Let us move the friend\'s first flower there.', panels: [plots('a plan of a friend: 3 and 6', ROW, [3, 6])] },
    { ask: { q: 'We move the flower from 3 to 2, the earliest plot that can take one. What does this do to the rest of the plan?', right: 'Nothing, the rest is only farther away', wrong: ['The flower at 6 must move one plot too', 'It may block a plot that the friend uses later'] },
      note: 'Plot 2 was free, so its left side is fine. On its right, all other flowers of the plan are now farther away. The count stays the same. This works for any plan, because no plan can start before the earliest free plot.', panels: [plots('the plan after the move: 2 and 6', ROW, [2, 6])] },
    { ask: { q: 'Forget the friend\'s flower at 6 and keep only the one at 2. Which empty plots could take a flower before, but cannot because of it?', right: 'Only plot 3', wrong: ['Plots 1 and 3', 'Plots 3 and 4'] },
      note: 'Plot 1 stands beside the old flower, so it was never free. On the left there is nothing to lose. An early flower takes one free plot from us, the next one. The flower at 3 took two: 2 and 4.', panels: [plots('what the flower at 2 costs', ROW, [2], [1, 3])] },
    { ask: { q: 'From plot 4 on it is the same question again. If we always take the earliest free plot, how many new flowers fit in this row?', right: '3', wrong: ['2', '4'] },
      note: 'They go to 2, 4 and 6. The friend had only 2. So moving left never loses a flower, and here it even makes room for one more.', panels: [plots('always the earliest: 2, 4 and 6', ROW, [2, 4, 6], [1, 3, 5, 7])] },
    { ask: { q: 'Now example 1. The walk is at the last plot, i = 8, and plot 7 is empty. rightFree says if the right side has no flower. What must it be here?', right: 'true', wrong: ['false', 'the value of bed[9]'], show: [plots('example 1, plots 2 and 4 are planted', BED, [2, 4], [], [{ n: 'i', i: 8, c: 'p1' }])] },
      note: 'Outside the row there is no flower, so an edge counts as free. bed[9] is undefined, and that is not equal to 0. So the code asks about the edge first. leftFree does the same for plot 0.', panels: [plots('plot 8 gets the third flower', BED, [2, 4, 8], [], [{ n: 'i', i: 8, c: 'p1' }])] },
  ],
  parts: [
    { name: 'Walk', lines: [2, 2], what: 'Go from left to right while flowers are left to plant.', why: 'This order meets the earliest free plot first. n counts the flowers that still need a place.' },
    { name: 'Skip old flowers', lines: [3, 3], what: 'Go on if the plot already has a flower.', why: 'Its neighbours will see it by themselves when they look left and right.' },
    { name: 'Look at both sides', lines: [4, 5], what: 'A side is free if it is outside the row or holds 0.', why: 'The left side can hold an old flower or one that we have just planted.' },
    { name: 'Plant at once', lines: [6, 8], what: 'If both sides are free, write 1 and lower n.', why: 'Waiting for a later plot cannot give more flowers. The 1 tells the next plot that it is blocked.' },
    { name: 'Answer', lines: [11, 11], what: 'Return true if no flower is left to plant.', why: 'The walk plants as many as any plan can. If some are left over, no plan places them all.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How long do we walk?', wrong: ['for (let i = 0; i < bed.length; i++) {', 'for (let i = 1; i < bed.length - 1 && n > 0; i++) {'], why: ['If there is room for more than n flowers, the code plants them too. n falls below 0, and the last line returns false.', 'The first and the last plot are never tried. A row with one empty plot could then take no flower.'] },
      { line: 6, q: 'When can this plot take a flower?', wrong: ['if (leftFree || rightFree) {', 'if (leftFree) {'], why: ['One free side is not enough. The new flower would touch the one on the other side.', 'An old flower may stand on the right. The walk has not reached it yet, but it counts.'] },
      { line: 7, q: 'What do we write into the row?', wrong: ['bed[i + 1] = 1;'], why: ['This closes the next plot, but with a flower that is not there. The plot after it then sees a flower too and stays empty.'] },
    ],
  },
  say: [
    'I walk from left to right and plant in every plot that has no flower on either side.',
    'This is safe: take any plan and move its first flower to the earliest free plot. The other flowers stand farther right, so nothing breaks.',
    'I write each new flower into the row, so the next plot sees it. The edges of the row count as free.',
    'Each plot is visited once, so it is O(n) time and O(1) extra space.',
  ],
});

// 334: the part that is read; the rest is hidden as "?". f and s are the places of first and second.
const seq = (label, a, read, f, s, cls = {}, x = -1) => A(label, a.map((v, i) => (i < read ? v : '?')), { cls: i => cls[i] || '', ptrs: [{ n: 'first', i: f, c: 'p2' }].concat(s >= 0 ? [{ n: 'second', i: s, c: 'p3' }] : [], x >= 0 ? [{ n: 'x', i: x, c: 'p1' }] : []) });
const P = [4, 6, 1, 8], Q = [4, 6, 1, 2, 3], ABC = ['a', '…', 'b', '…', 'c'];

DSA.lesson(334, {
  hand: {
    preset: 2,
    ask: 'Can you find three values that grow from left to right?',
    why: 'After the 2, only the 6 is larger, and nothing is larger than 6. After a 1 there is also only a 6. So we never get more than two growing values.',
    wrong: [[true, 'This takes 1, 1, 6 or 1, 2, 6. But two equal values do not grow, and both ones stand after the 2.']],
  },
  ideas: [
    {
      name: 'Restart when smaller', cx: ['O(n)', 'O(1)'],
      say: 'Build one chain. Keep its first and its second value. When a smaller first value comes, start again from it, because a low start leaves more room.',
      code: ['function increasingTriplet(nums) {', '  let first = Infinity, second = Infinity;', '  for (const x of nums) {', '    if (x <= first) { first = x; second = Infinity; }', '    else if (x <= second) second = x;', '    else return true;', '  }', '  return false;', '}'],
      fails: { d: { nums: [4, 6, 1, 8] }, why: 'The pair 4, 6 is found. Then the 1 comes and the pair is thrown away. The 8 would have finished 4, 6, 8, but now it is only the second value after the 1.' },
      learn: 'A low start may help later, but a pair that we already have must not be lost.',
    },
    {
      name: 'Look to both sides', cx: ['O(n)', 'O(n)'],
      say: 'Look at each value as the middle one. Store the smallest value up to each place, and the largest from each place on. The middle must lie between them.',
      code: ['function increasingTriplet(nums) {', '  const n = nums.length, low = Array(n), high = Array(n);', '  for (let i = 0; i < n; i++) low[i] = Math.min(i ? low[i - 1] : Infinity, nums[i]);', '  for (let i = n - 1; i >= 0; i--) high[i] = Math.max(i < n - 1 ? high[i + 1] : -Infinity, nums[i]);', '  return nums.some((x, i) => low[i] < x && x < high[i]);', '}'],
      extra: 'It is right and fast. But it stores two numbers for each value, and the task asks for O(1) memory.',
      learn: 'A middle value is good as soon as something smaller stands before it. We need not remember what that was.',
    },
  ],
  best: { name: 'Two smallest ends', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'We have read 4 and 6. first is the smallest value so far. second is the smallest value that has a smaller one before it. So second = 6 is a promise: a growing pair ends in 6.', panels: [seq('first = 4, second = 6', P, 2, 0, 1)] },
    { ask: { q: 'The next value is 1, so first moves to it. Now first stands behind second. What does second = 6 still tell us?', right: 'Something smaller stands before the 6', wrong: ['first is the smaller value before the 6', 'Nothing, until a new pair is found'] },
      note: 'first = 1 and second = 6 are not a pair, their order is wrong. But the promise of second was made when first was 4. The 4 still stands in the array before the 6. So the promise stays true, whatever first does later.', panels: [seq('first = 1, second = 6', P, 3, 2, 1, { 0: 'sel', 1: 'sel' })] },
    { ask: { q: 'The next value is 8. It is larger than second, so we return true. Which three values prove it?', right: '4, 6, 8', wrong: ['1, 6, 8', '1, 4, 8'] },
      note: 'The proof is the 6, the 8, and the old value before the 6. first is not part of it. Our two variables have forgotten the 4, but the task wants only true or false. So when the code says true, a triplet really exists.', panels: [seq('the triplet does not use first', P, 4, 2, 1, { 0: 'hit', 1: 'hit', 3: 'hit' }, 3)] },
    { ask: { q: 'Then why move first at all? Take a row where 2 comes in place of 8. What does first = 1 make possible?', right: 'second can go down to 2', wrong: ['The triplet 1, 6, 2 is complete', 'first can go up to 2'], show: [seq('another row: first = 1, second = 6, x = 2', Q, 4, 2, 1, {}, 3)] },
      note: '2 is above first and not above second, so it becomes second. The new pair is 1, 2. Before, only a value above 6 could finish. Now every value above 2 can.', panels: [seq('first = 1, second = 2', Q, 4, 2, 3, { 2: 'sel', 3: 'sel' })] },
    { note: 'The 3 finishes 1, 2, 3. If first had stayed at 4, this triplet would be missed. So first goes down to prepare a better pair, and second keeps the old pair until the better one is real.', panels: [seq('3 is above second', Q, 5, 2, 3, { 2: 'hit', 3: 'hit', 4: 'hit' }, 4)] },
    { ask: { q: 'Can a triplet slip through? Say a < b < c stands somewhere in the array. We have just read b and have not returned yet. What is true for second?', right: 'It is b or smaller', wrong: ['It is always exactly b', 'It may be larger than b'], show: [A('any triplet a < b < c', ABC, { cls: i => (i === 0 ? 'sel' : i === 2 ? 'on' : i > 2 ? 'out' : '') })] },
      note: 'After a, first is a or smaller. So b is above first. Then b becomes second, unless b is above second already, and that returns true. Later c is above b, so it is above second as well. So when the code says false, there is no triplet.', panels: [A('c is above second', ABC, { cls: i => (i % 2 ? '' : 'hit') })] },
  ],
  parts: [
    { name: 'Nothing found yet', lines: [2, 2], what: 'Both numbers start at infinity.', why: 'Then the first value always becomes first, and nothing can be above second before a pair exists.' },
    { name: 'A new lowest value', lines: [3, 4], what: 'If x is not above first, it becomes first. Leave second alone.', why: 'An equal value also stops here, so it can never count as a growing step.' },
    { name: 'A better middle', lines: [5, 5], what: 'If x is above first but not above second, it becomes second.', why: 'x has a smaller value before it, so the promise holds. A lower second is easier to pass.' },
    { name: 'The third value', lines: [6, 6], what: 'If x is above both, return true.', why: 'The pair that ends in second lies before x, so x completes it.' },
    { name: 'No triplet', lines: [8, 8], what: 'Return false when the array ends.', why: 'If a triplet existed, its last value would have been above second.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What are the two numbers before we read anything?', wrong: ['let first = nums[0], second = nums[1];'], why: ['nums[1] may have nothing smaller before it, so it is no middle value yet. [3, 1, 2] would return true.'] },
      { line: 4, q: 'What do we do with a low value?', wrong: ['if (x < first) first = x;', 'if (x <= first) { first = x; second = Infinity; }'], why: ['An equal value goes on to the next line and becomes second. Then 1, 1, 6 looks like a triplet.', 'This throws a real pair away. In [5, 1, 6, 0, 7] the pair 1, 6 is lost, and the 7 finds nothing to complete.'] },
      { line: 5, q: 'When does x become the middle value?', wrong: ['else if (x < second) second = x;', 'else if (second === Infinity) second = x;'], why: ['A value equal to second reaches the last line. Then 1, 6, 6 returns true.', 'Only the first middle value is taken. Every later value above first then returns true, even when it is below second.'] },
    ],
  },
  say: [
    'I keep two numbers: the smallest value so far, and the smallest value that has a smaller one before it.',
    'If a new value is above the second number, three growing values exist and I return true.',
    'first may move behind second. That is fine, because second was set when a smaller value stood before it, and that value is still there.',
    'I never reset second. A lower first only helps to find a lower second later.',
    'It is one pass, so O(n) time and O(1) space.',
  ],
});

// 763: a short string where the end of the first part moves twice, and the reach of each letter as a line.
const W = 'abacbcdd', REACH = [['a', 0, 2], ['b', 1, 4], ['c', 3, 5], ['d', 6, 7]];
const word = (label, start, end, i, seen, c = 'sel') => [
  A(label, W.split(''), { cls: k => (k < start ? 'pre' : k === i ? 'on' : k <= end ? c : ''), ptrs: [{ n: 'start', i: start, c: 'p2' }, { n: 'end', i: end, c: 'p3' }, { n: 'i', i, c: 'p1' }] }),
  TM('from first to last copy', REACH.map(([v, a, b]) => ({ a, b, c: seen.includes(v) ? 'sel' : '', lab: v })), 0, 7, i),
];

DSA.lesson(763, {
  hand: {
    ask: 'Cut this string into as many parts as you can. No letter may be in two parts. How long are the parts?',
    why: 'The last a stands at index 8, and all b and c lie before it. So the first part has 9 letters. In the rest, d and e hold everything together.',
    wrong: [
      [[5, 4, 7], 'This cuts after the first c: "ababc" and "baca". But a, b and c then stand on both sides of the cut.'],
      [[16], 'One part breaks no rule, but we want as many parts as possible. After index 8 no a, b or c comes again, so a cut is allowed there.'],
    ],
  },
  ideas: [
    {
      name: 'Cut at a last copy', cx: ['O(n)', 'O(1)'],
      say: 'Store the last index of each letter. Walk over the string. When a letter stands at its last index, it is finished, so cut there.',
      code: ['function partitionLabels(s) {', '  const last = {};', '  for (let i = 0; i < s.length; i++) last[s[i]] = i;', '  const sizes = [];', '  let start = 0;', '  for (let i = 0; i < s.length; i++) {', '    if (last[s[i]] === i) { sizes.push(i - start + 1); start = i + 1; }', '  }', '  return sizes;', '}'],
      fails: { d: { s: 'abba' }, why: 'The second b is the last b, so the code cuts after index 2. But the a at index 0 is in that part too, and it comes again at index 3.' },
      learn: 'It is not enough that one letter is finished. Every letter in the part must be finished.',
    },
    {
      name: 'Search the rest', cx: ['O(n²)', 'O(1)'],
      say: 'Keep the set of letters in the part. After each step, search the rest of the string for them. If none comes again, cut.',
      code: ['function partitionLabels(s) {', '  const sizes = [];', '  let start = 0, part = new Set();', '  for (let i = 0; i < s.length; i++) {', '    part.add(s[i]);', '    if ([...part].some(c => s.indexOf(c, i + 1) >= 0)) continue;', '    sizes.push(i - start + 1);', '    start = i + 1;', '    part = new Set();', '  }', '  return sizes;', '}'],
      slow: { steps: n => n * n, why: 'At every index the search runs over the rest again. It asks the same thing each time: does this letter come again?' },
      learn: 'The last index of a letter answers that question for good. So a part can know how far it must reach.',
    },
  ],
  best: { name: 'Reach the last copies', cx: ['O(n)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'letters', n: [10, 100, 500] },
  see: () => [
    { note: 'A shorter string shows the hard case. Each line below goes from the first to the last copy of a letter. The part starts with a, and the last a is at 2. So the part must reach index 2 at least. We call this place end.', panels: word('start = 0, end = 2', 0, 2, 0, ['a']) },
    { ask: { q: 'i = 1 shows a b, and its last copy is at 4. What does that mean for the part?', right: 'It must reach index 4', wrong: ['It must stop before the b', 'It still ends at 2, and b goes on in the next part'] },
      note: 'The part cannot stop before index 2, so this b is inside. Then all other copies of b must come inside too. end moves from 2 to 4.', panels: word('end moves to 4', 0, 4, 1, ['a', 'b']) },
    { note: 'At index 2 the letter a is finished, but end is 4, so we walk on. At index 3 a c comes in, and it moves end to 5. A letter on the way can always move end again. So we find the real end only by walking.', panels: word('end moves to 5', 0, 5, 3, ['a', 'b', 'c']) },
    { ask: { q: 'i = 4 shows the last b. This letter needs the part to reach 4 only. What is end now?', right: '5', wrong: ['4', '7'] },
      note: 'The c still needs index 5. A letter can move end to the right, but never back. So end is the larger of the old end and the last copy of this letter.', panels: word('end stays at 5', 0, 5, 4, ['a', 'b', 'c']) },
    { ask: { q: 'Now i = 5, the same as end. What do we know about the letters to the right of index 5?', right: 'None of them is in this part', wrong: ['Each of them appears only once', 'One of them may still be a b or a c'] },
      note: 'We have read every letter of the part, and none of them reaches past 5. So a cut after index 5 is allowed. The size is 5 − 0 + 1 = 6.', panels: word('i has reached end', 0, 5, 5, ['a', 'b', 'c'], 'hit') },
    { ask: { q: 'We could also not cut here and walk on to a later cut. What would we gain?', right: 'Nothing, the later cuts stay allowed anyway', wrong: ['More parts, because the next part gets shorter', 'A safer cut, because more letters have been seen'] },
      note: 'A cut is allowed when no letter stands on both sides of it. Our other cuts do not change that. So taking this cut blocks no later one, and each allowed cut gives one part more. The next part starts at 6, and the sizes are 6 and 2.', panels: word('the next part: start = 6, end = 7', 6, 7, 6, ['d']) },
  ],
  parts: [
    { name: 'Last copies', lines: [2, 3], what: 'Walk once and store the index of each letter. A later copy replaces the earlier one.', why: 'What stays in the table is the last index of each letter.' },
    { name: 'Open the first part', lines: [4, 5], what: 'start is where the part begins, end is how far it must reach.', why: 'Both are 0, because the first part begins with the first letter.' },
    { name: 'Stretch the part', lines: [6, 7], what: 'For each letter, move end to its last copy if that is farther.', why: 'The letter is in the part, so all its copies must be in it.' },
    { name: 'Cut', lines: [8, 10], what: 'When i reaches end, save the size and start the next part after i.', why: 'This is the first allowed cut. Taking it never blocks a later one.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the sizes.', why: 'The last letter is always a last copy, so the last part is closed inside the loop.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What must the table hold for each letter?', wrong: ['for (let i = 0; i < s.length; i++) if (!(s[i] in last)) last[s[i]] = i;'], why: ['This keeps the first copy. The part then ends there, and all later copies are cut off.'] },
      { line: 7, q: 'How far must the part reach now?', wrong: ['end = last[s[i]];', 'end = Math.max(end, i);'], why: ['A letter that is finished early pulls end back. In "abcab" the c moves it from 4 to 2, and the code cuts there.', 'Now end always equals i, so the code cuts after every letter.'] },
      { line: 8, q: 'When may we cut?', wrong: ['if (i === last[s[i]]) {', 'if (end === last[s[i]]) {'], why: ['This asks only about the current letter. Another letter of the part may still come again.', 'This is already true when a letter has just moved end. Its last copy is then still ahead of us.'] },
      { line: 10, q: 'Where does the next part start?', wrong: ['start = i;'], why: ['The letter at i belongs to the part that we have closed. Every later size would be one too large.'] },
    ],
  },
  say: [
    'If a letter is in a part, all its copies are in it. So the part must reach the last copy of each of its letters.',
    'I store the last index of each letter first. Then I walk and keep end, the farthest last copy in this part.',
    'When the index reaches end, no letter of the part comes again, so I cut there.',
    'Cutting at once is best: it blocks no later cut, and every cut gives one more part.',
    'Two walks make O(n) time. The table has at most 26 letters, so the extra space is O(1).',
  ],
});

// 1899: the triplets as rows. cls maps "row,column" or "row" to a class.
const TG = [4, 6, 5], TS = [[4, 3, 2], [1, 6, 7], [2, 6, 1], [3, 2, 5]], POS = ['pos 0', 'pos 1', 'pos 2'];
const trip = (label, cls = {}) => G(label, TS.concat([TG]).map((t, i) => t.map((v, k) => ({ v, c: cls[`${i},${k}`] || cls[i] || '' }))), { rh: ['A', 'B', 'C', 'D', 'target'], ch: POS });
const one = (label, rows, heads) => G(label, rows, { rh: heads, ch: POS });
const marks = (label, g) => one(label, [g.map(x => ({ v: x ? 'yes' : 'no', c: x ? 'hit' : 'pre' }))], ['got']);

DSA.lesson(1899, {
  hand: {
    ask: 'A merge keeps the larger value in each position. Can you make the target from these triplets?',
    why: 'Merge [2, 5, 3] and [1, 7, 5]. The larger values are 2, 7 and 5, and that is the target.',
    wrong: [[false, 'It is true that no triplet in the list is the target. But its values may come from different triplets: the 2 from one, the 7 and the 5 from another.']],
  },
  ideas: [
    {
      name: 'Try every pair', cx: ['O(n²)', 'O(1)'],
      say: 'Merge each triplet with each other one, and compare the result with the target. A triplet with itself covers the case without a merge.',
      code: ['function mergeTriplets(triplets, target) {', '  for (const a of triplets)', '    for (const b of triplets)', '      if (target.every((v, k) => Math.max(a[k], b[k]) === v)) return true;', '  return false;', '}'],
      fails: { d: { triplets: [[5, 1, 1], [1, 5, 1], [1, 1, 5]], target: [5, 5, 5] }, why: 'Each triplet brings only one 5, so all three must be merged. No pair is enough.' },
      learn: 'Any number of triplets may join. We cannot try all groups, so we need a rule for a single triplet.',
    },
    {
      name: 'Each position alone', cx: ['O(n)', 'O(1)'],
      say: 'The target needs three values. For each position, check if some triplet holds the right value there.',
      code: ['function mergeTriplets(triplets, target) {', '  return target.every((v, k) => triplets.some(t => t[k] === v));', '}'],
      fails: { d: { triplets: [[5, 9, 1], [1, 2, 3]], target: [5, 2, 3] }, why: 'The 5 is there, but only in [5, 9, 1]. Whoever takes the 5 takes the 9 too, and the target has 2 in that position.' },
      learn: 'A triplet joins with all three values. The good one comes together with the bad one.',
    },
  ],
  best: { name: 'Merge all safe ones', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'B has the 6 that the target needs. We merge A and B. What stands in position 2 of the result?', right: '7', wrong: ['5', '2'], show: [trip('four triplets and the target', { '1,1': 'hit', 4: 'sel' })] },
      note: 'The 7 of B wins, but the target has 5 there. Every later merge keeps the larger value again, so this position stays at 7 or more forever.', panels: [trip('B has a value above the target', { '1,2': 'bad', 4: 'sel' }), one('A and B merged', [[{ v: 4, c: '' }, { v: 6, c: '' }, { v: 7, c: 'bad' }]], ['A + B'])] },
    { note: 'So B can never be part of a way to the target, and its 6 is lost with it. A, C and D have no value above the target. We call them safe.', panels: [trip('B is out; A, C and D are safe', { 1: 'out', 4: 'sel' })] },
    { ask: { q: 'Now we merge some of the safe triplets, in any order. What can we say about position 0 of the result?', right: 'It is never above 4', wrong: ['It passes 4 if enough of them join', 'It depends on the order of the merges'] },
      note: 'A merge makes no new numbers. It takes the largest one, and every safe value in position 0 is 4 or less. The other positions are the same. So merging all the safe ones does no harm, and we need not choose among them.', panels: [trip('no safe value is above the target', { 1: 'out', '0,0': 'on', '2,0': 'on', '3,0': 'on', 4: 'sel' })] },
    { ask: { q: 'We merge all safe triplets. When does position 1 reach the 6 of the target?', right: 'When one of them holds a 6 there', wrong: ['When all of them hold a 6 there', 'When their values there add up to 6 or more'] },
      note: 'C holds it. A brings the 4 and D brings the 5. So there is no need to do the merge. One yes or no for each position is enough. We call these marks got.', panels: [trip('who brings what', { 1: 'out', '0,0': 'hit', '2,1': 'hit', '3,2': 'hit', 4: 'sel' }), marks('all three are found: true', [1, 1, 1])] },
    { ask: { q: 'Take C out of the list. A, B and D are left. Which positions of got are yes?', right: '0 and 2', wrong: ['0, 1 and 2', 'Only 1'] },
      note: 'The 6 of B does not count, because the 7 beside it makes B useless. So we must check a whole triplet before we set any mark. Without C the answer is false.', panels: [trip('without C', { 1: 'out', 2: 'out', '0,0': 'hit', '3,2': 'hit', 4: 'sel' }), marks('position 1 is missing: false', [1, 0, 1])] },
  ],
  parts: [
    { name: 'Three marks', lines: [2, 2], what: 'Start with no for each position.', why: 'got[k] turns true when a safe triplet brings the target value for position k.' },
    { name: 'Drop the unsafe ones', lines: [3, 4], what: 'Skip a triplet if any of its values is above the target.', why: 'Its large value would stay in every merge. This check comes before the marks, for the whole triplet.' },
    { name: 'Mark what it brings', lines: [5, 7], what: 'For each position, set the mark if the value equals the target.', why: 'A smaller value changes nothing, because another triplet can still bring the larger one.' },
    { name: 'Answer', lines: [9, 9], what: 'Return true if all three marks are set.', why: 'Then the merge of all safe triplets is exactly the target.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which triplets must we skip?', wrong: ['if (t[0] >= target[0] || t[1] >= target[1] || t[2] >= target[2]) continue;', 'if (t[0] > target[0] && t[1] > target[1] && t[2] > target[2]) continue;'], why: ['A value equal to the target is the one we look for. Here its triplet is skipped, so no mark is ever set.', 'One value above the target is enough to spoil a merge. This skips a triplet only when all three are too large.'] },
      { line: 6, q: 'When does a safe triplet set a mark?', wrong: ['if (t[k] <= target[k]) got[k] = true;', 'got[k] = t[k] === target[k];'], why: ['Every value of a safe triplet is small enough, so all marks are set at once. But nobody may have brought the target value.', 'A later triplet with a smaller value sets the mark back to false. What was found once stays found.'] },
    ],
  },
  say: [
    'A merge keeps the larger value, so a position can only grow. A triplet with a value above the target can never be used.',
    'All other triplets are safe, even together, because the largest of values up to the target is not above the target.',
    'So I need not choose. I only check that each target value is in some safe triplet, in the right position.',
    'That is one pass with three marks: O(n) time and O(1) space.',
  ],
});

// 678: the possible numbers of open brackets from −1 to 3, with lo and hi below them.
const neg = v => (v < 0 ? '−' + -v : String(v));
const open = (label, lo, hi, dead = []) => G(label, [
  [-1, 0, 1, 2, 3].map(v => ({ v: neg(v), c: dead.includes(v) ? 'bad' : v >= lo && v <= hi ? 'sel' : 'out' })),
  [-1, 0, 1, 2, 3].map(v => ({ v: v === lo && v === hi ? 'lo hi' : v === lo ? 'lo' : v === hi ? 'hi' : '', c: 'none' })),
], { rh: ['open', ''] });
const chars = (s, i) => A('the string', s.split(''), { cls: k => (k === i ? 'on' : k < i ? 'pre' : ''), ptrs: [{ n: 'c', i, c: 'p1' }] });

DSA.lesson(678, {
  hand: {
    ask: 'A star can be "(", ")" or nothing. Can this string become valid?',
    why: 'Read the star as "(". Then the string is "(())", and both closing brackets have a partner before them.',
    wrong: [[false, 'This reads the star as ")" or as nothing. Then a closing bracket is left over. But the star may also open a bracket.']],
  },
  ideas: [
    {
      name: 'Count the stars', cx: ['O(n)', 'O(1)'],
      say: 'Count the opening brackets, the closing brackets and the stars. If there are enough stars to fill the difference, the string is valid.',
      code: ['function checkValidString(s) {', '  let open = 0, close = 0, star = 0;', '  for (const c of s) {', '    if (c === \'(\') open++;', '    else if (c === \')\') close++;', '    else star++;', '  }', '  return Math.abs(open - close) <= star;', '}'],
      fails: { d: { s: '*(' }, why: 'One star for one bracket looks enough. But the star stands before the "(", and a closing bracket must come after it.' },
      learn: 'The order matters. So walk from left to right and count how many brackets are open now.',
    },
    {
      name: 'Close when you can', cx: ['O(n)', 'O(1)'],
      say: 'Keep the number of open brackets. A star closes a bracket if one is open. If none is open, the star is nothing.',
      code: ['function checkValidString(s) {', '  let open = 0;', '  for (const c of s) {', '    if (c === \'(\') open++;', '    else if (c === \')\') open--;', '    else if (open > 0) open--;', '    if (open < 0) return false;', '  }', '  return open === 0;', '}'],
      fails: { d: { s: '(*))' }, why: 'The star closes the first bracket, because one is open. Then two closing brackets come, and nothing is left for them. The star had to open one.' },
      learn: 'When we read a star, we cannot know yet what it must be. So do not decide. Keep all possible counts.',
    },
    {
      name: 'Keep every count', cx: ['O(n²)', 'O(n)'],
      say: 'Keep a set with every number of open brackets that is possible. A star makes three new counts from each old one. Drop counts below 0.',
      code: ['function checkValidString(s) {', '  let counts = new Set([0]);', '  for (const c of s) {', '    const next = new Set();', '    for (const k of counts) {', '      if (c !== \')\') next.add(k + 1);', '      if (c !== \'(\' && k > 0) next.add(k - 1);', '      if (c === \'*\') next.add(k);', '    }', '    counts = next;', '  }', '  return counts.has(0);', '}'],
      slow: { steps: n => n * n, why: 'With many stars the set grows with the string, and every step goes through all of it.' },
      learn: 'Print the set after each step. You will see something like 0, 1, 2 or 1, 2, 3: numbers side by side.',
    },
  ],
  best: { name: 'Lowest and highest', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'characters', n: [10, 50, 100] },
  see: () => [
    { note: 'The string is "(*))". After the first character exactly one bracket is open. The coloured numbers are the possible counts of open brackets. lo is the lowest of them and hi the highest.', panels: [chars('(*))', 0), open('only 1 is possible', 1, 1)] },
    { ask: { q: 'Next comes the star. Which counts of open brackets are possible after it?', right: '0, 1 and 2', wrong: ['0 and 2', '1 and 2'] },
      note: 'The star can close, be nothing, or open. So lo goes down by one, hi goes up by one, and the old counts stay. A plain bracket moves all counts by one. In neither case can a gap appear, so lo and hi tell us the whole set.', panels: [chars('(*))', 1), open('a star makes the range wider', 0, 2)] },
    { ask: { q: 'Next is ")", and every count goes down by one: 0, 1, 2 become −1, 0, 1. What does −1 mean?', right: 'In that reading, this ")" has no partner', wrong: ['In that reading, a later "(" must be the partner', 'No reading of the star can work any more'] },
      note: 'It is the reading where the star was ")", so the text is "())". A partner must stand before the closing bracket, so nothing later can repair this. That reading is dead. The readings with 0 and 1 go on.', panels: [chars('(*))', 2), open('one reading is dead', -1, 1, [-1])] },
    { ask: { q: 'What must lo be now, before we read on?', right: '0', wrong: ['−1', '1'] },
      note: 'lo is the lowest count that is still alive. If lo stayed at −1, a later "(" would lift it to 0, and the dead reading would look valid. "(*)(" would pass, but its last bracket is never closed.', panels: [chars('(*))', 2), open('lo stops at 0', 0, 1)] },
    { ask: { q: 'The last ")" moves the counts to −1 and 0, and lo stops at 0 again. The string ends. Which test gives the right answer for every string?', right: 'Is 0 one of the counts?', wrong: ['Is 0 the only count?', 'Is hi equal to 0?'] },
      note: 'Count 0 means that some reading closes every bracket. Other counts do not matter: "(*" ends with 0, 1 and 2 and is valid. lo is never below 0 here, so 0 is in the range exactly when lo is 0.', panels: [chars('(*))', 3), open('0 is possible: true', 0, 0)] },
    { ask: { q: 'Now put one more ")" at the end. The only count, 0, becomes −1, so hi is −1 too. What should the code do?', right: 'Return false at once', wrong: ['Set hi to 0, as it does with lo', 'Read on, a later star may open a bracket'] },
      note: 'hi belongs to the reading with the most open brackets. If even that one has a ")" without a partner, every reading is dead. So lo below 0 ends only the lowest count, but hi below 0 ends them all.', panels: [chars('(*)))', 4), open('nothing is left: false', -1, -1, [-1])] },
  ],
  parts: [
    { name: 'One count at the start', lines: [2, 2], what: 'lo and hi are the lowest and the highest possible number of open brackets.', why: 'Before the first character, 0 is the only possible count.' },
    { name: 'Plain brackets', lines: [3, 5], what: 'An opening bracket adds one to both ends, a closing one takes one from both.', why: 'There is no choice, so the whole range moves.' },
    { name: 'A star', lines: [6, 6], what: 'Lower lo and raise hi.', why: 'lo follows the choice "close", hi the choice "open". The choice "nothing" keeps the counts between them.' },
    { name: 'All readings dead', lines: [7, 7], what: 'Return false if hi is below 0.', why: 'This stands before the next line, because the range is empty then and lo has no meaning.' },
    { name: 'One reading dead', lines: [8, 8], what: 'If lo is below 0, set it to 0.', why: 'hi is 0 or more here, and the range has no gap. So 0 is really a possible count.' },
    { name: 'Answer', lines: [10, 10], what: 'Return whether lo is 0.', why: 'If lo is 1 or more, every reading still has an open bracket.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What does a star do to the range?', wrong: ['else hi++;', 'else lo--;'], why: ['The star can also close a bracket. Here "(*" ends with lo = 1 and returns false.', 'The star can also open a bracket. Here hi falls below 0 at the end of "(*))", and the code returns false.'] },
      { line: 7, q: 'When is the string lost for sure?', wrong: ['if (lo < 0) return false;', 'if (hi < 0) hi = 0;'], why: ['Only one reading is dead then. "(*)" would return false, but it is valid with the star as nothing.', 'This brings dead readings back to life. A single ")" would return true.'] },
      { line: 8, q: 'What happens when lo falls below 0?', wrong: ['if (lo < 0 && c === \')\') lo = 0;'], why: ['A star can push lo below 0 as well. In "*(" lo would go to −1 and then back to 0, so the code returns true.'] },
      { line: 10, q: 'What do we ask at the end?', wrong: ['return hi === 0;', 'return hi >= 0;'], why: ['hi reads every star as "(". For "(*" it is 2, but the star can close the bracket.', 'The loop has already made sure of that, so this is always true. A single "(" would pass.'] },
    ],
  },
  say: [
    'I cannot decide a star when I read it. So I keep all possible numbers of open brackets.',
    'These numbers never have a gap: a bracket moves them all by one, and a star adds one on each side. So the lowest and the highest are enough.',
    'If the lowest falls below 0, I set it to 0, because that reading has a closing bracket without a partner.',
    'If the highest falls below 0, no reading works and I return false. At the end, the lowest must be 0.',
    'It is one pass with two numbers: O(n) time and O(1) space.',
  ],
});
})();
