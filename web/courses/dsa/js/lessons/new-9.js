// Full lessons for js/problems/new-9.js: reading a number by a format, lonely brackets, counting in a merge, and a cache by number of uses.
(() => {
const minus = v => String(v).replace('-', '−'), ptr = (n, i, c = 'p1') => ({ n, i, c });
// Colour the places from a to b: [a, b, class], the later one wins.
const zones = z => i => z.reduce((c, [a, b, k]) => (i >= a && i <= b ? k : c), '');

// ---------- 8 ----------
const text = (label, t, z = [], ptrs = []) => A(label, [...t].map(c => (c === ' ' ? '␣' : c)), { cls: zones(z), ptrs });
const LIMITS = ['  const MAX = 2 ** 31 - 1, MIN = -(2 ** 31);'];

DSA.lesson(8, {
  pic: d => [text('s (␣ = a space)', d.s)],
  hand: {
    ask: 'Read the number at the front of this text. What is the answer?',
    why: 'Two spaces are skipped. The "-" is the sign. The digits 0250 make 250, because the zero in front changes nothing. The space after them ends the number. So the answer is −250.',
    wrong: [
      [0, 'The whole text is not a number, but that is not asked. We read the number at its front and ignore the rest.'],
      [-25, 'The zero in front changes nothing. But the zero at the end makes the number ten times larger, so it counts.'],
      [250, 'The "-" stands directly in front of the digits. So it is the sign of the number.'],
    ],
  },
  ideas: [
    {
      name: 'Ask Number', cx: ['O(n)', 'O(1)'],
      say: 'JavaScript can turn a text into a number. So call Number, give 0 when it fails, and cut the result to the limits.',
      code: ['function myAtoi(s) {', ...LIMITS, '  const num = Number(s);', '  if (Number.isNaN(num)) return 0;', '  return Math.max(MIN, Math.min(MAX, num));', '}'],
      fails: { d: { s: '  -0250 g' }, why: 'Number wants the whole text to be a number. The " g" at the end spoils it, so Number gives NaN, which means "not a number". But only the front of the text matters here.' },
      learn: 'We must stop at the first character that does not fit. So we read the text one character at a time.',
    },
    {
      name: 'One loop, many ifs', cx: ['O(n)', 'O(1)'],
      say: 'Walk over the characters. Skip a space, note a sign, add a digit, and stop at anything else.',
      code: ['function myAtoi(s) {', ...LIMITS, '  let sign = 1, num = 0;', '  for (const c of s) {', "    if (c === ' ') continue;", "    if (c === '+' || c === '-') { sign = c === '-' ? -1 : 1; continue; }", "    if (c < '0' || c > '9') break;", '    num = num * 10 + Number(c);', '  }', '  return Math.max(MIN, Math.min(MAX, sign * num));', '}'],
      fails: { d: { s: '4-2' }, why: 'The number is over after the 4. This loop takes the "-" for a sign, although the digits have begun, and then reads the 2 as well. In the same way "1 2" becomes 12.' },
      learn: 'What a character means depends on the place. Spaces come first, then one sign, then digits, and nothing comes twice.',
    },
    {
      name: 'A pattern', cx: ['O(n)', 'O(n)'],
      say: 'This order can be written as a pattern (a regular expression): spaces, maybe one sign, one or more digits. Take the part that fits and turn it into a number.',
      code: ['function myAtoi(s) {', ...LIMITS, '  const found = s.match(/^ *([+-]?\\d+)/);', '  if (!found) return 0;', '  return Math.max(MIN, Math.min(MAX, Number(found[1])));', '}'],
      extra: 'In daily work this is a good answer. In an interview the reading itself is the task. And with 32-bit numbers, a long text would be too large before we can cut it.', but: 'it skips the task',
      learn: 'The pattern shows the plan: three parts in a fixed order. Now write one step for each part.',
    },
  ],
  best: { name: 'Three steps, one index', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'The text has three parts, always in this order: spaces, one sign, digits. Each part may be missing. One index i walks through all three and never goes back. What stands behind the digits is not read.', panels: [text('spaces, sign, digits, rest', '  -0250 g', [[0, 1, 'pre'], [2, 2, 'on'], [3, 6, 'sel'], [7, 8, 'out']])] },
    { ask: { q: 'A new text: 4-2. The index stands on the "-". What does this "-" mean?', right: 'The number is over', wrong: ['The number is negative', 'Skip it, and the 2 is the next digit'], show: [text('the 4 is read already', '4-2', [[0, 0, 'sel'], [1, 1, 'on']], [ptr('i', 1)])] },
      note: 'We are in the third step, and it accepts only digits. So the answer is 4. The second step, which looks for a sign, is over. That is the reason for steps: the place in our code says what a character means.', panels: [text('the answer is 4', '4-2', [[0, 0, 'hit'], [1, 2, 'out']], [ptr('i', 1)])] },
    { ask: { q: 'Another text: +-12. The "+" was the sign. What does the code give?', right: '0, no digit follows the sign', wrong: ['−12, the last sign counts', '12, the first sign counts'], show: [text('the + is read', '+-12', [[0, 0, 'sel'], [1, 1, 'on']], [ptr('i', 1)])] },
      note: 'Spaces are skipped with a while, because there can be many. The sign is read with an if, because one is the most. Then the third step meets the "-" and stops at once. num is still 0.', panels: [text('no digit at index 1', '+-12', [[0, 0, 'sel'], [1, 3, 'out']], [ptr('i', 1)])] },
    { ask: { q: 'Back to the digits 0250. We have read 0, 2 and 5, so num is 25. The next digit is 0. How does num become 250?', right: '25 × 10 + 0', wrong: ['25 + 0', '25 + 0 × 10'], show: [text('three digits are read', '  -0250 g', [[0, 2, 'pre'], [3, 5, 'sel'], [6, 6, 'on']], [ptr('i', 6)])] },
      note: 'One more digit moves all others one place to the left. That is times 10. The new digit takes the free place at the end. The zero at the front needs no extra rule: 0 × 10 + 2 is just 2.', panels: [G('num after each digit', [[0, 2, 5, 0].map((v, i) => ({ v, c: i === 3 ? 'on' : '' })), [0, 2, 25, 250].map((v, i) => ({ v, c: i === 3 ? 'hit' : '' }))], { rh: ['digit', 'num'] })] },
    { ask: { q: 'The largest allowed number is MAX = 2147483647. Say num is 214748364 now. Which next digits still fit?', right: '0 to 7', wrong: ['0 to 9', '0 to 8'], show: [L('num now', ['214748364']), L('MAX', ['2147483647'])] },
      note: 'With a 7 we get exactly MAX. With an 8 we are one too high. We ask before the step: is num above (MAX − digit) ÷ 10? For 7 this border is 214748364, and num is not above it. For 8 it is 214748363.9, and num is above.', panels: [G('num = 214748364', [[{ v: '214748364', c: '' }, { v: 'fits', c: 'hit' }], [{ v: '214748363.9', c: '' }, { v: 'too large', c: 'bad' }]], { rh: ['digit 7', 'digit 8'], ch: ['(MAX − digit) ÷ 10', 'num × 10 + digit'] })] },
    { ask: { q: 'Now with a minus: "-2147483648". This is exactly MIN, the lowest allowed number. At the last digit, 8, the test says "too large". What does the code return?', right: 'MIN, and that is right', wrong: ['MIN, but it is one too low', 'MAX with a minus sign'] },
      note: 'The negative side goes one further than the positive side. So −2147483648 is still allowed, and the test already stops there. But it returns MIN, which is this very number. For everything beyond it, MIN is right too. One test is enough for both signs.', panels: [G('the last digit is 8, so the test stops', [[{ v: '2147483647', c: '' }, { v: '2147483648', c: 'bad' }], [{ v: '−2147483648', c: '' }, { v: '−2147483648', c: 'hit' }]], { rh: ['sign +', 'sign −'], ch: ['returned', 'in the text'] })] },
  ],
  parts: [
    { name: 'Start', lines: [2, 3], what: 'Write down the two limits. Set i to the front of the text, the sign to +, and num to 0.', why: 'If no digit comes, num is still 0, and that is the right answer.' },
    { name: 'Step 1: spaces', lines: [4, 4], what: 'Move i on while there is a space.', why: 'A while, because there can be many. Behind the end of the text s[i] is undefined, so the loop stops there too.' },
    { name: 'Step 2: one sign', lines: [5, 8], what: 'If there is a sign, note it and move i on.', why: 'An if, because only one sign is allowed. A second one must stop the reading.' },
    { name: 'Step 3: digits', lines: [9, 10], what: 'As long as there is a digit, take its value.', why: 'Anything else ends the number: a letter, a space, a sign, a point or the end of the text.' },
    { name: 'Stop at the limit', lines: [11, 11], what: 'If the next step would go above MAX, return the limit for this sign.', why: 'The test comes before the step. So num never holds a number that is too large.' },
    { name: 'Add the digit', lines: [12, 13], what: 'Multiply num by 10, add the digit, and move i on.', why: 'The old digits move one place to the left, and the new one takes the last place.' },
    { name: 'The sign at the end', lines: [15, 15], what: 'Return num with its sign.', why: 'num grows without a sign, so one rule works for both directions. The case 0 avoids −0, a special value in JavaScript.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How do we skip the spaces at the front?', wrong: ["if (s[i] === ' ') i++;", "while (s[i] === ' ' || s[i] === '0') i++;"], why: ['This skips only one space. With two of them, the second stands where a sign or a digit is expected, and the answer is 0.', 'Now "0-5" loses its 0, and the "-" is taken as a sign. The answer must be 0, not −5.'] },
      { line: 5, q: 'How do we read the sign?', wrong: ["while (s[i] === '+' || s[i] === '-') {"], why: ['This takes several signs. "+-12" gives −12, but after one sign a digit must come.'] },
      { line: 9, q: 'How long does the third step go on?', wrong: ['while (!isNaN(s[i])) {', 'while (i < s.length) {'], why: ['isNaN(" ") is false, because a space becomes 0. So "4 2" is read as 402.', 'This never stops at a letter. Number("x") is NaN, and from then on num is NaN too.'] },
      { line: 11, q: 'When must we stop, and with which answer?', wrong: ['if (num > MAX / 10) return sign === 1 ? MAX : MIN;', 'if (num * 10 + digit > MAX) return MAX;'], why: ['This forgets the digit. For "2147483648" the last step is still allowed, and the result is one too high.', 'A large negative number gives MAX here. It must give MIN.'] },
    ],
  },
  say: [
    'The text has a fixed format: spaces, then at most one sign, then digits. So I write three steps with one shared index.',
    'The index only moves forward. That way a sign after the digits is not taken as a sign, it ends the number.',
    'For each digit I multiply by 10 and add. Before that, I test if the result would be above the limit.',
    'If it would, I return the limit for this sign at once. So the code also works in a language with 32-bit numbers.',
    'Each character is read once: O(n) time and O(1) space.',
  ],
});

// ---------- 1249 ----------
const ROW = 'a)b((c)d', wait = list => L('open: positions of "(" that wait', list, 'stack');

DSA.lesson(1249, {
  hand: {
    ask: 'Delete as few brackets as possible, so that the rest is valid. What is left?',
    why: 'The first ")" has nothing before it that it could close. Then there are two "(" but only one ")". So two brackets go, and "ab(c)d" is left.',
    wrong: [
      ['a)b(c)d', 'Only one "(" was deleted. But the ")" at index 1 still has no "(" before it.'],
      ['ab((c)d', 'The lonely ")" is gone. But two "(" are left, and only one ")" comes after them.'],
      ['abcd', 'This is valid, but four brackets were deleted. The pair around the c can stay, so two deletions are enough.'],
    ],
  },
  ideas: [
    {
      name: 'Make the counts equal', cx: ['O(n)', 'O(n)'],
      say: 'A valid text has as many "(" as ")". So count both kinds, and delete from the kind that has too many.',
      code: ['function minRemoveToMakeValid(s) {', '  let extra = 0;                 // number of "(" minus number of ")"', "  for (const c of s) extra += c === '(' ? 1 : c === ')' ? -1 : 0;", "  let out = '';", '  for (const c of s) {', "    if (c === '(' && extra > 0) extra--;", "    else if (c === ')' && extra < 0) extra++;", '    else out += c;', '  }', '  return out;', '}'],
      fails: { d: { s: ROW }, why: 'There are two "(" and two ")", so nothing is deleted. But the first ")" stands before all the "(". Equal counts say nothing about the order.' },
      learn: 'The order matters. Read from left to right, and ask at each ")": does a "(" still wait for it?',
    },
    {
      name: 'Count the waiting ones', cx: ['O(n)', 'O(n)'],
      say: 'Count how many "(" wait. Leave out a ")" when nobody waits. If some "(" still wait at the end, delete that many of them.',
      code: ['function minRemoveToMakeValid(s) {', "  let waiting = 0, out = '';", '  for (const c of s) {', "    if (c === ')' && waiting === 0) continue;", "    if (c === '(') waiting++;", "    if (c === ')') waiting--;", '    out += c;', '  }', '  for (; waiting > 0; waiting--)', "    out = out.replace('(', '');     // deletes the first one", '  return out;', '}'],
      fails: { d: { s: '()(' }, why: 'One "(" is left over: the last one. The count says only "one too many", so the code deletes the first "(". That one had a partner, and ")(" is not valid.' },
      learn: 'A count says how many "(" are left over, but not which ones. So write down their positions.',
    },
  ],
  best: { name: 'Positions on a stack', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { ask: { q: 'We read from the left and meet the ")" at index 1. No "(" came before it. What can still save this ")"?', right: 'Nothing that comes later', wrong: ['The "(" at index 3', 'Any "(" that is left over at the end'], show: [A('we have read index 0 and 1', [...ROW], { cls: zones([[0, 0, 'pre'], [1, 1, 'on']]), ptrs: [ptr('i', 1)] })] },
      note: 'A partner must stand before the ")", and everything before it has been read. So this one is lost, whatever comes. We delete it at once. A ")" can always be judged on the spot.', panels: [A('index 1 is deleted', [...ROW], { cls: zones([[0, 0, 'pre'], [1, 1, 'bad']]), ptrs: [ptr('i', 1)] })] },
    { ask: { q: 'Now we meet the "(" at index 3. What do we know about it at this moment?', right: 'Nothing yet, its partner may come', wrong: ['It goes, because nothing has closed it', 'It stays, because letters follow it'] },
      note: 'A "(" looks for its partner on the right, and we have not read that part. So it has to wait. We put its position on a stack that we call open. At the end, the position tells us which character to delete.', panels: [A('index 3 waits', [...ROW], { cls: zones([[0, 2, 'pre'], [1, 1, 'bad'], [3, 3, 'sel']]), ptrs: [ptr('i', 3)] }), wait([3])] },
    { note: 'Index 4 is a "(" too, so 4 goes on top of the stack. The c is a letter and stays. Now two brackets wait for a partner.', panels: [A('3 and 4 wait', [...ROW], { cls: zones([[0, 2, 'pre'], [1, 1, 'bad'], [3, 4, 'sel'], [5, 5, 'pre']]), ptrs: [ptr('i', 5)] }), wait([3, 4])] },
    { ask: { q: 'The ")" at index 6 comes. By the usual rule for brackets, which "(" does it close?', right: 'Index 4, the one opened last', wrong: ['Index 3, the one that waits longest', 'Both, because both stand before it'] },
      note: 'What was opened last is closed first. This is the top of the stack, so we pop 4. The two brackets at 4 and 6 are a pair now, and nothing can happen to them any more. Index 3 waits on.', panels: [A('4 and 6 are a pair', [...ROW], { cls: zones([[0, 5, 'pre'], [1, 1, 'bad'], [3, 3, 'sel'], [4, 4, 'hit'], [6, 6, 'hit']]), ptrs: [ptr('i', 6)] }), wait([3])] },
    { ask: { q: 'The text is over, and 3 is still on the stack. What follows?', right: 'Delete the character at index 3', wrong: ['Nothing, every ")" has a partner', 'Add a ")" at the end of the text'] },
      note: 'Nobody can close index 3 any more. The stack holds exactly the "(" without a partner, and we know their places. The rest, "ab(c)d", is valid.', panels: [A('two deletions', [...ROW], { cls: zones([[0, 7, 'pre'], [1, 1, 'bad'], [3, 3, 'bad'], [4, 4, 'hit'], [6, 6, 'hit']]) }), A('the answer', [...'ab(c)d'], { cls: () => 'hit' })] },
    { ask: { q: 'Could one deletion be enough? Cut the text after the deleted ")". What does the count of each part prove?', right: 'Each part needs a deletion of its own', wrong: ['One deletion can repair both parts', 'The right part is valid already'] },
      note: 'The left part "a)" has a ")" and no "(" before it. So a ")" must go there. After it stand two "(" but one ")", so a "(" must go there too. Each deletion was forced. That is why nobody can do it with fewer.', panels: [G('brackets in the two parts', [[{ v: 0, c: '' }, { v: 1, c: 'bad' }], [{ v: 2, c: 'bad' }, { v: 1, c: '' }]], { rh: ['a)', 'b((c)d'], ch: ['"("', '")"'] })] },
  ],
  parts: [
    { name: 'A list and a stack', lines: [2, 3], what: 'Split the text into characters. Make an empty stack for positions.', why: 'A string cannot be changed in place, a list can. An empty text in a cell means "deleted", and all positions stay the same.' },
    { name: 'Opening bracket', lines: [4, 5], what: 'Push its position.', why: 'Its partner can only come later, so it has to wait.' },
    { name: 'Closing bracket', lines: [6, 8], what: 'If a "(" waits, pop one: they are a pair. If nobody waits, delete this ")".', why: 'Everything before it is known. So we can decide now, and never look at it again.' },
    { name: 'Those who still wait', lines: [11, 11], what: 'Delete the character at each position on the stack.', why: 'The text is over, so no partner will come for them.' },
    { name: 'Join', lines: [12, 12], what: 'Make one text from the list.', why: 'The empty cells add nothing, so the deleted brackets are gone.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we remember about a "("?', wrong: ['if (chars[i] === \'(\') open.push(chars[i]);'], why: ['The stack holds only "(" signs now. At the end nobody knows where they stand, so nothing is deleted.'] },
      { line: 8, q: 'A ")" comes and nobody waits. What now?', wrong: ['else open.push(i);', 'else chars.splice(i, 1);'], why: ['A later ")" would find this one on the stack and take it for its partner. "))" would stay as it is.', 'All later characters move one place to the left. So the loop jumps over the next one, and "))" becomes ")".'] },
      { line: 11, q: 'The text is over. Which characters must still go?', wrong: ["for (let k = 0; k < open.length; k++) chars[k] = '';", 'for (const i of open) chars.splice(i, 1);'], why: ['k counts the entries of the stack: 0, 1, 2. The places in the text are the values open[k].', 'After the first splice all later characters stand one place further left. The next position is then wrong.'] },
    ],
  },
  say: [
    'A closing bracket needs an open one before it. So I read from left to right and decide about it at once.',
    'An opening bracket has to wait for its partner. I put its position on a stack.',
    'A closing bracket pops the last position. If the stack is empty, I delete the bracket.',
    'What is still on the stack at the end has no partner, so I delete these positions too.',
    'Each deletion is forced, so it is the smallest number. Time and space are O(n).',
  ],
});

// ---------- 315 ----------
const NUMS = [4, 7, 2, 5, 2, 3];
// A sorted half: values with their index as the heading. cls: class by place in the row.
const half = (label, idx, cls = () => '') => G(label, [idx.map((i, p) => ({ v: NUMS[i], c: cls(p) }))], { rh: ['value'], ch: idx.map(i => `at ${i}`) });
const LEFT = [2, 0, 1], RIGHT = [4, 5, 3];
const merge = (l, r, note) => [half('left half, sorted (blue = taken now)', LEFT, p => (p < l ? 'out' : p === l ? 'on' : 'sel')), half(`right half, sorted: r = ${r} taken`, RIGHT, p => (p < r ? 'out' : 'r2')), A(note, l < 0 ? [1, 1, 0] : [l >= 1 ? 3 : 1, l >= 2 ? 4 : 1, 0], { cls: i => (l >= 0 && i === LEFT[l] ? 'hit' : '') })];

DSA.lesson(315, {
  hand: {
    ask: 'For each number, count the smaller numbers that stand after it. What is the list of counts?',
    why: 'After the 4 stand 2, 2 and 3: count 3. After the 7 all four are smaller: count 4. After the first 2 nothing is smaller. After the 5 stand 2 and 3: count 2. The last two have 0.',
    wrong: [
      [[3, 4, 1, 2, 0, 0], 'The first 2 got a 1 for the other 2. But equal is not smaller, so it does not count.'],
      [[2, 3, 0, 2, 0, 0], 'This counts the value 2 only once. But each copy counts: after the 4 there are two of them.'],
      [[3, 5, 0, 4, 0, 2], 'This also counts smaller numbers on the left. Only those that stand after a number count.'],
    ],
  },
  ideas: [
    {
      name: 'Look at all later ones', cx: ['O(n²)', 'O(1)'],
      say: 'Take each number. Walk over everything behind it and count what is smaller.',
      code: ['function countSmaller(nums) {', '  return nums.map((x, i) => {', '    let count = 0;', '    for (let j = i + 1; j < nums.length; j++) if (nums[j] < x) count++;', '    return count;', '  });', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'With 100,000 numbers that is 5 billion comparisons. And each one settles only one pair.' },
      learn: 'If the later numbers were sorted, one look would tell how many of them are smaller.',
    },
    {
      name: 'Keep them sorted', cx: ['O(n²)', 'O(n)'],
      say: 'Walk from the right, and keep all numbers seen so far in a sorted list. Find the place of the new number with binary search. What stands before this place is smaller. Then insert it there.',
      code: ['function countSmaller(nums) {', '  const sorted = [], count = [];', '  for (let i = nums.length - 1; i >= 0; i--) {', '    let lo = 0, hi = sorted.length;', '    while (lo < hi) {', '      const mid = (lo + hi) >> 1;', '      if (sorted[mid] < nums[i]) lo = mid + 1; else hi = mid;', '    }', '    count[i] = lo;', '    sorted.splice(lo, 0, nums[i]);', '  }', '  return count;', '}'],
      slow: { steps: n => n * n / 4, why: 'The search is fast, but each insert moves many numbers: on average half of the list. JavaScript moves them quickly, so this can still pass. The number of moves grows with n².' },
      learn: 'Sorted order makes counting easy, but inserting one number at a time is expensive. Merge sort puts whole halves in order.',
    },
  ],
  best: { name: 'Count while merging', cx: ['O(n log n)', 'O(n)'], steps: n => 2 * n * Math.log2(n) },
  sizes: { of: 'numbers', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Cut the row in the middle, and look at the 4. The smaller numbers after it are 2, 2 and 3. One of them stands in the same half, two stand in the other half. So its count comes in two parts, 1 + 2. Each half can count its own part first.', panels: [A('violet = left half, orange = right half', NUMS, { cls: i => (i === 0 ? 'on' : i < 3 ? 'sel' : 'r2') }), A('counts inside each half', [1, 1, 0, 2, 0, 0])] },
    { ask: { q: 'Now we sort each half. The numbers inside a half change their order. Why do the pairs across the middle still come out right?', right: 'Right ones still stand after all left ones', wrong: ['The sorted halves are put back afterwards', 'Sorting never moves a number far away'] },
      note: 'Pairs inside a half are counted already, so their order is not needed any more. And no number has crossed the middle. For a number on the left, everything on the right still counts as "after". So now only the size matters.', panels: [half('left half, sorted by value', LEFT, () => 'sel'), half('right half, sorted by value', RIGHT, () => 'r2')] },
    { ask: { q: 'Merge: the smaller of the two fronts goes first. Both fronts are 2. Which one goes?', right: 'The left one, the right is not smaller', wrong: ['The right one, so that it counts', 'It does not matter, they are equal'] },
      note: 'r is the number of right values that are taken already. The left 2 goes while r is 0, so its count grows by 0. If the right 2 went first, it would be counted as smaller, and that is wrong.', panels: merge(0, 0, 'counts of index 0, 1 and 2') },
    { ask: { q: 'The next left value is 4. The right values 2 and 3 are smaller, so they go first. Then the 4 goes. How much does its count grow?', right: 'By 2, the right values taken so far', wrong: ['By 1, for the value taken last', 'By 3, for all values taken so far'] },
      note: 'Exactly the values that went before the 4 are smaller. The 5 still waits, and it is not smaller. Everything behind the 5 would be larger still. So r = 2 answers it without a second look. With the 1 from its own half, the 4 has 3.', panels: merge(1, 2, 'counts of index 0, 1 and 2') },
    { ask: { q: 'Then the 5 goes, and after it the 7. The code only looked at the 5 for this step. How much does the count of the 7 grow?', right: 'By 3', wrong: ['By 1', 'By 5'] },
      note: 'r is 3 now. The 2 and the 3 were smaller than 4, so they are smaller than 7 too. We never look at them again: r only goes forward. That is why one merge costs only as many steps as it has values.', panels: merge(2, 3, 'counts of index 0, 1 and 2') },
    { ask: { q: 'The 5 at index 3 and the 3 at index 5 are a pair too. In which merge is it counted?', right: 'In the one that builds the right half', wrong: ['In the last one, like all other pairs', 'In the last one and in the right half'] },
      note: 'Two places stay together until one cut separates them. The merge of this cut counts the pair, because one is left and the other is right. After it both are in one sorted list and never meet again. So each pair counts exactly once.', panels: [G('the cut that separates index 3 from 4 and 5', [[{ v: 5, c: 'on' }, { v: 2, c: 'r2' }, { v: 3, c: 'hit' }]], { rh: ['value'], ch: ['at 3', 'at 4', 'at 5'] }), A('counts after all merges', [3, 4, 0, 2, 0, 0], { cls: i => (i === 3 ? 'hit' : '') })] },
  ],
  parts: [
    { name: 'One count per number', lines: [2, 2], what: 'Make a list of zeros.', why: 'The count of one number comes in parts from several merges, so we add to it again and again.' },
    { name: 'Sort the indexes', lines: [3, 4], what: 'sort gets a list of indexes and returns it ordered by value. A list with one index is sorted.', why: 'An index leads to the value and also to the place of its count.' },
    { name: 'Cut and sort', lines: [5, 6], what: 'Cut the list in the middle, and sort both halves with the same function.', why: 'When these calls are done, all pairs inside each half are counted.' },
    { name: 'Smaller right ones first', lines: [7, 10], what: 'Before a left value is taken, take all right values that are smaller. r counts them.', why: 'Strictly smaller: an equal value has to wait, so it is not counted.' },
    { name: 'Count', lines: [11, 12], what: 'Add r to the count of this left value. Then take the value.', why: 'The r values that went first are smaller, and they all stand after it.' },
    { name: 'The rest', lines: [14, 14], what: 'Add the right values that are left, and return the sorted list.', why: 'The merge one level higher needs the whole part in order.' },
    { name: 'Start', lines: [16, 17], what: 'Sort all indexes, 0 to n − 1. Then return the counts.', why: 'The sorted list itself is not used. We only wanted what was counted on the way.' },
  ],
  build: {
    gaps: [
      { line: 10, q: 'Which right values go before the left value of index i?', wrong: ['while (r < right.length && nums[right[r]] <= nums[i]) merged.push(right[r++]);', 'while (r < right.length && right[r] < i) merged.push(right[r++]);'], why: ['An equal value goes first here and is counted. But it is not smaller.', 'This compares the indexes, not the values. Every right index is larger than i, so nothing ever goes first.'] },
      { line: 11, q: 'The left value is taken now. What happens to its count?', wrong: ['count[i] = r;', 'count[i] += merged.length;'], why: ['This throws away what the deeper merges have counted for this number.', 'merged also holds left values. They stand in the same half and are not part of this count.'] },
      { line: 14, q: 'The left half is used up. What do we return?', wrong: ['return merged;'], why: ['The right values that are left get lost. The next merge does not see them, so later counts are too small.'] },
      { line: 16, q: 'What do we give to sort?', wrong: ['sort(nums);'], why: ['sort reads its list as indexes. The value 7 would mean "the number at index 7", and there is none.'] },
    ],
  },
  say: [
    'I need pairs: a larger number that stands before a smaller one. Comparing all pairs is O(n²).',
    'I use merge sort on the indexes. Two places fall into different halves in exactly one cut, and I count the pair in that merge.',
    'In the merge, smaller right values go first. When a left value is taken, the number of right values already taken is its new part of the count.',
    'I test strictly smaller, so equal numbers do not count.',
    'The counting adds one step per value, so the time stays O(n log n), with O(n) space.',
  ],
});

// ---------- 460 ----------
const said = ([m, ...x]) => `${m}(${x.join(', ')})`;
// Groups of keys as a table: rows = [[uses, [keys]], ...]; cls: key -> class.
const groups = (label, rows, cls = {}) => { const wide = Math.max(...rows.map(r => r[1].length), 1); return G(label, rows.map(([, ks]) => Array.from({ length: wide }, (_, i) => (i < ks.length ? { v: ks[i], c: cls[ks[i]] || '' } : { v: '', c: 'none' }))), { rh: rows.map(([n]) => `${n} use${n === 1 ? '' : 's'}`) }); };
const least = v => L('least: the smallest number of uses', [v]);

DSA.lesson(460, {
  pic: d => [L(`the calls, in this order. There is room for ${d.init[0]} key${d.init[0] === 1 ? '' : 's'}`, d.ops.map(said))],
  hand: {
    preset: 1,
    ask: 'Go through the calls one by one. put gives null. Which list of results is right?',
    why: 'put(1, 7) finds key 1 in the store, so it counts as a second use. Key 2 has only 1 use, so put(3, 8) removes key 2. Then get(2) gives −1, and get(1) gives the new value 7.',
    wrong: [
      [[null, null, null, null, 6, -1], 'Here key 1 left, because it came first. But put(1, 7) was a use of key 1, so key 2 has fewer uses.'],
      [[null, null, null, null, -1, 5], 'The right key left. But put(1, 7) gave key 1 a new value, so the 5 is gone.'],
      [[null, null, null, null, 6, 7], 'Here nobody left. There is room for two keys only, so key 3 needs the place of an old one.'],
    ],
  },
  ideas: [
    {
      name: 'Search for the loser', cx: ['O(capacity) per put', 'O(capacity)'],
      say: 'Keep for each key its value, its number of uses and the time of its last use. When the store is full, look at all keys and find the one that must go.',
      code: ['class LFUCache {', '  constructor(capacity) {', '    this.capacity = capacity;', '    this.items = new Map();          // key -> { value, uses, last }', '    this.time = 0;', '  }', '  get(key) {', '    const x = this.items.get(key);', '    if (!x) return -1;', '    x.uses++;', '    x.last = ++this.time;', '    return x.value;', '  }', '  put(key, value) {', '    if (this.get(key) !== -1) { this.items.get(key).value = value; return; }', '    if (this.items.size === this.capacity) {', '      let old, a = { uses: Infinity };', '      for (const [k, b] of this.items)', '        if (b.uses < a.uses || (b.uses === a.uses && b.last < a.last)) { old = k; a = b; }', '      this.items.delete(old);', '    }', '    this.items.set(key, { value, uses: 1, last: ++this.time });', '  }', '}'],
      slow: { steps: n => 20 * n * n, why: 'With room for 10,000 keys, each put of a new key looks at all 10,000. The table counts 20 such puts for each place in the store: 200,000 calls at the end.' },
      learn: 'We never need the full order of all keys. We only ask for the first one: fewest uses, then oldest use.',
    },
    {
      name: 'A heap', cx: ['O(log n) per put', 'O(capacity)'], uses: ['Heap'],
      say: 'A heap always has the smallest entry on top. Order the entries by uses and then by last use. To make room, pop the top.',
      code: ['class LFUCache {', '  constructor(capacity) {', '    this.capacity = capacity;', '    this.items = new Map();', '    this.time = 0;', '    this.heap = new Heap((a, b) => a.uses - b.uses || a.last - b.last);', '  }', '  get(key) {', '    const x = this.items.get(key);', '    if (!x) return -1;', '    x.uses++;                        // the entry changes inside the heap', '    x.last = ++this.time;', '    return x.value;', '  }', '  put(key, value) {', '    if (this.get(key) !== -1) { this.items.get(key).value = value; return; }', '    if (this.items.size === this.capacity) this.items.delete(this.heap.pop().key);', '    const x = { key, value, uses: 1, last: ++this.time };', '    this.items.set(key, x);', '    this.heap.push(x);', '  }', '}'],
      fails: { d: { init: [2], ops: [['put', 1, 10], ['put', 2, 20], ['get', 1], ['put', 3, 30], ['get', 1]] }, why: 'Key 1 is on top of the heap. get(1) gives it a second use, but the heap does not notice a change inside an entry. So put(3, 30) pops key 1, the most used one, and the last get(1) finds nothing.' },
      learn: 'The counts change all the time, but always by exactly 1. So a key never jumps, it moves to the next count.',
    },
  ],
  best: { name: 'One group per count', cx: ['O(1) per call', 'O(capacity + c)'], steps: n => 20 * n * 5 },
  sizes: { of: 'keys in the store', n: [10, 1000, 10000] },
  see: () => [
    { note: 'There is room for 3 keys. We called put for 1, 2 and 3, and then get(1). Put all keys with the same number of uses into one group. In a group, new keys join on the right. So the left one is the key whose last use is the longest time ago.', panels: [groups('groups of keys, left = oldest use', [[1, [2, 3]], [2, [1]]]), least(1)] },
    { ask: { q: 'put(4, 40) comes, and the store is full. Which key leaves?', right: 'Key 2, first in the lowest group', wrong: ['Key 1, it came into the store first', 'Key 3, the newest of the lowest group'] },
      note: 'We need two looks: least says which group is the lowest, and the left end of this group says who leaves. No search. Then key 4 joins group 1 with its first use.', panels: [groups('2 is gone, 4 has come', [[1, [3, 4]], [2, [1]]], { 4: 'hit' }), least(1)] },
    { ask: { q: 'Now get(3). Key 3 has 2 uses after it. Where does it go?', right: 'To the right end of group 2', wrong: ['To the left end of group 2', 'It stays, only its number changes'] },
      note: 'Key 3 was used just now, so it is the newest of its group. Key 1 was used before it and stays on the left. Every key joins at the moment of its last use. So a group is always in order of time, and nobody has to sort it.', panels: [groups('3 moves one group on', [[1, [4]], [2, [1, 3]]], { 3: 'on' }), least(1)] },
    { ask: { q: 'Next is get(4). Key 4 is the only key of group 1. What is least after that?', right: '2, key 4 itself is there now', wrong: ['1, a new key will come soon', 'We must search the groups for it'] },
      note: 'Group 1 is empty, and it was the lowest one. The key that left it has exactly one use more, so the next group cannot be empty. That is why least grows by 1, and no search is needed.', panels: [groups('group 1 is empty', [[2, [1, 3, 4]]], { 4: 'on' }), least(2)] },
    { ask: { q: 'Say key 1 is used once more and goes to group 3. Then key 1 is used again, so group 3 becomes empty. What happens to least?', right: 'It stays 2', wrong: ['It becomes 3', 'It becomes 4'], show: [groups('key 1 is alone in group 3', [[2, [3, 4]], [3, [1]]], { 1: 'on' }), least(2)] },
      note: 'Group 3 is empty now, but it was not the lowest group. The keys 3 and 4 still have 2 uses. So the code needs both tests: the group is empty, and it is the group least.', panels: [groups('group 3 is empty, group 2 is not', [[2, [3, 4]], [4, [1]]], { 1: 'on' }), least(2)] },
    { ask: { q: 'put(5, 50) comes, and the store is full. least is 2. Who leaves, and what is least afterwards?', right: 'Key 3 leaves, and least is 1', wrong: ['Key 3 leaves, and least stays 2', 'Nobody leaves, and least is 1'] },
      note: 'First remove the left key of group 2. Only then store key 5 and set least to 1. A new key has 1 use, and nothing can be lower. So least changes in only two ways: up by 1, or down to 1.', panels: [groups('3 is gone, 5 has come', [[1, [5]], [2, [4]], [4, [1]]], { 5: 'hit' }), least(1)] },
  ],
  parts: [
    { name: 'Three notes', lines: [2, 7], what: 'items leads from a key to its value and uses. groups leads from a number of uses to its keys. least is the lowest number.', why: 'items finds a key, groups knows the order, and least says where to look.' },
    { name: 'get', lines: [8, 12], what: 'A missing key gives −1. Otherwise count the use and return the value.', why: 'touch does the counting, because put needs the same work.' },
    { name: 'put, known key', lines: [13, 18], what: 'Write the new value, count the use, and stop.', why: 'No new key comes in, so nobody has to leave, even when the store is full.' },
    { name: 'Make room', lines: [19, 24], what: 'When the store is full, take the first key of the lowest group out of both maps.', why: 'A Set gives its keys in the order in which they were added. So the first one has the oldest use.' },
    { name: 'Store the new key', lines: [25, 28], what: 'Store it with 1 use, put it into group 1, and set least to 1.', why: 'This comes after making room. Otherwise the new key could be removed at once.' },
    { name: 'touch: one more use', lines: [29, 35], what: 'Take the key out of its group. If this was the last key of the lowest group, raise least. Then join the next group.', why: 'A use changes the count by exactly 1, so the next group is the right one.' },
    { name: 'join a group', lines: [36, 39], what: 'Make the group if it is missing, and add the key at its end.', why: 'The end is the place of the newest use.' },
  ],
  build: {
    gaps: [
      { line: 16, q: 'put meets a key that is stored already. What else must happen?', wrong: ['this.join(key, 1);'], why: ['The key now stands in group 1 as well, although it has more uses. It can be removed much too early.'] },
      { line: 21, q: 'The store is full. Which key leaves?', wrong: ['const old = [...group].pop();', 'const old = this.items.keys().next().value;'], why: ['This is the last key of the group, the one used most recently. In a tie the oldest use must go.', 'This is the key that was stored first. It may have many uses.'] },
      { line: 32, q: 'The key has left its group. When does the lowest count grow?', wrong: ['if (group.size === 0) this.least++;', 'if (this.least === item.uses) this.least++;'], why: ['Another group can become empty too. Then least points to a group without keys, and nobody can leave.', 'Other keys may still be in the lowest group. They would be skipped, and a key with more uses would leave.'] },
      { line: 38, q: 'Where does the key stand in its new group?', wrong: ['this.groups.set(uses, new Set([key]));', 'this.groups.set(uses, new Set([key, ...this.groups.get(uses)]));'], why: ['This makes a new group with one key. All others that had this count are lost from it.', 'This puts the key at the front, as if its last use were the oldest. It would leave first.'] },
    ],
  },
  say: [
    'I keep one group of keys for each number of uses. In a group the keys stand in order of their last use.',
    'A use raises the count by exactly 1, so a key moves to the end of the next group. That is O(1).',
    'The key to remove is the first one of the lowest group, and a variable holds the number of that group.',
    'It grows by 1 when the lowest group becomes empty, because the key that left is in the next one. A new key sets it to 1.',
    'So get and put need no search: O(1) on average.',
  ],
});
})();
