// Full lessons for js/problems/math-3.js: a chain of numbers that goes round, counting factors, bits column by column,
// the circle game and counting squares. See section 3d of the dsa-course skill.
(() => {
// A small table. rows: [[name, values, { column: class }], ...], ch: the headings of the columns.
// Short headings stay on one line.
const oneLine = x => (String(x).length < 9 ? String(x).replace(/ /g, '\u00a0') : x);
const T = (label, ch, rows) => G(label, rows.map(([, vals, c = {}]) => vals.map((v, i) => ({ v, c: c[i] || '' }))), { rh: rows.map(r => oneLine(r[0])), ch: ch.map(oneLine) });
// Numbers as bits, one column per place (8 4 2 1). rows: [[name, number, { place value: class }], ...]. A text stands for an empty row.
const bits = (label, w, rows) => {
  const places = Array.from({ length: w }, (_, i) => 2 ** (w - 1 - i));
  return T(label, places, rows.map(([name, x, c = {}]) => [name, places.map(p => (typeof x === 'number' ? ((x & p) ? 1 : 0) : x)), Object.fromEntries(places.map((p, i) => [i, c[p] || '']))]));
};

// ---------- 202 ----------
// The chain of 2: the 2 stands in front, the other eight numbers form a circle.
const ROUND = [4, 16, 37, 58, 89, 145, 42, 20];
const circle = (label, cls = {}, lab = {}) => GR(label,
  [{ id: 2, v: 2, x: 0, y: 0.45, c: cls[2] || '', lab: lab[2] || '' }].concat(ROUND.map((v, i) => { const t = Math.PI + i * Math.PI / 4; return { id: v, v, x: 0.62 + 0.36 * Math.cos(t), y: 0.45 + 0.42 * Math.sin(t), c: cls[v] || '', lab: lab[v] || '' }; })),
  [{ a: 2, b: 4, c: '', dir: true }].concat(ROUND.map((v, i) => ({ a: v, b: ROUND[(i + 1) % 8], c: '', dir: true }))));
const SEVEN = [7, 49, 97, 130, 10, 1];
const happy = (label, cls, slow, fast) => CH(label, SEVEN, [1, 2, 3, 4, 5, 5], { cls: i => cls[i] || '', ptrs: slow === undefined ? [] : [{ n: 'slow', i: slow, c: 'p1' }, { n: 'fast', i: fast, c: 'p2' }] });
const NEXT = ['  const next = x => {', '    let sum = 0;', '    while (x > 0) {', '      sum += (x % 10) ** 2;', '      x = Math.floor(x / 10);', '    }', '    return sum;', '  };'];

DSA.lesson(202, {
  hand: {
    preset: 1,
    ask: 'Start with 2 and follow the rule. Is 2 a happy number?',
    why: 'The numbers are 2, 4, 16, 37, 58, 89, 145, 42, 20 and then 4 again. From this 4 on, everything repeats, and 1 was not among them.',
    wrong: [[true, 'The numbers go up and down, so it looks as if 1 may still come. But after 20 comes 4, and the same eight numbers start again.']],
  },
  ideas: [
    {
      name: 'Stop at one digit', cx: ['O(log n)', 'O(1)'],
      say: 'Repeat the step while the number has more than one digit. If the last digit left is 1, the number is happy.',
      code: ['function isHappy(n) {', ...NEXT, '  while (n > 9) n = next(n);', '  return n === 1;', '}'],
      fails: { d: { n: 7 }, why: 'A number with one digit is not the end of the chain. 7 goes on: 49, 97, 130, 10, 1. So 7 is happy, but this code stops before the first step.' },
      learn: 'Only 1 is a good end. For all other numbers we must go on, until we know that the chain repeats.',
    },
    {
      name: 'Remember every number', cx: ['O(log n)', 'O(log n)'],
      say: 'Put each number into a set. Stop at 1, or when a number is already in the set.',
      code: ['function isHappy(n) {', ...NEXT, '  const seen = new Set();', '  while (n !== 1 && !seen.has(n)) {', '    seen.add(n);', '    n = next(n);', '  }', '  return n === 1;', '}'],
      extra: 'It is right and fast, and a good first answer. But it stores the numbers of the chain, and the usual next question is: can you do it without the set?',
      learn: 'Each number leads to exactly one next number, like a node in a linked list.',
    },
  ],
  best: { name: 'Slow and fast', cx: ['O(log n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'A number has three digits. How large can the next number be at most?', right: '243', wrong: ['999', '27'], show: [T('the largest number with three digits', ['digit', 'digit', 'digit'], [['999', [9, 9, 9]]])] },
      note: 'Each digit gives at most 9 × 9 = 81, so three digits give at most 243. A number with four or more digits always becomes smaller. After two steps, every allowed n is at 243 or below, and it stays there.', panels: [T('the largest possible next number', ['3 digits', '4 digits', 'largest n'], [['from', [999, 9999, '10 digits']], ['to at most', [243, 324, 730], { 0: 'hit' }]])] },
    { ask: { q: 'The chain never stops, but it has only 243 different values to use. What must happen?', right: 'Some number comes a second time', wrong: ['It must reach 1 at some point', 'It visits each of the 243 values once'] },
      note: 'Here 4 comes a second time. The same number always has the same next number, so from there everything repeats. The chain has run into a circle.', panels: [circle('the chain of 2', { 4: 'on' })] },
    { ask: { q: 'Now a happy number: 7, 49, 97, 130, 10, 1. We go on with the rule. What comes after 1?', right: '1 again, for ever', wrong: ['0, because no digits are left', 'Nothing, the chain has an end'] },
      note: '1² is 1, so the 1 leads to itself. This is a circle too, with only one number in it. So every chain ends in a circle. The question is only: is it the circle of 1?', panels: [happy('the chain of 7', { 5: 'hit' })] },
    { note: 'So we can use the two runners from Linked List Cycle (141). Slow takes one step per round, fast takes two. There is no list here: "one step" means calling next. After one round, slow enters the circle at 4 and fast is on 37.', panels: [circle('the chain of 2, after one round', { 4: 'sel', 37: 'r2' }, { 4: 'slow', 37: 'fast' })] },
    { ask: { q: 'Follow the arrows: fast needs 6 steps to reach the place of slow. Both keep running. After how many more rounds do they meet?', right: '6', wrong: ['3', 'Perhaps never: fast may jump over slow'] },
      note: 'Slow goes away by one step and fast comes closer by two. So the way gets shorter by exactly one in each round: 6, 5, 4, 3, 2, 1, 0. It cannot leave out the 0, so fast never jumps over slow. They meet on 42. That is not 1, so 2 is not happy.', panels: [circle('the chain of 2, after seven rounds', { 42: 'hit' }, { 42: 'both' })] },
    { ask: { q: 'Back to 7, a happy number. When is the answer sure?', right: 'When fast is on 1', wrong: ['When slow is on 1 too', 'When fast has left 1 and come back'] },
      note: 'Fast runs ahead, so it finds the 1 first. No other number can follow a 1, so we do not wait for slow. The loop has two ways to end: fast is on 1, or both runners meet.', panels: [happy('the chain of 7, after two rounds', { 5: 'hit' }, 2, 5)] },
  ],
  parts: [
    { name: 'The next number', lines: [2, 9], what: 'x % 10 is the last digit. Add its square, then cut this digit off.', why: 'This small function plays the part of the link "next" in a linked list.' },
    { name: 'Start', lines: [10, 10], what: 'Slow stands on n, fast is already one step ahead.', why: 'The loop compares them before the first move. On the same number they would look as if they had met.' },
    { name: 'Run', lines: [11, 14], what: 'Move slow one step and fast two steps, until fast is on 1 or they meet.', why: 'One of the two must happen, because every chain ends in a circle.' },
    { name: 'Which circle?', lines: [15, 15], what: 'Return true only if fast stands on 1.', why: 'If they met on another number, the circle does not contain 1.' },
  ],
  build: {
    gaps: [
      { line: 10, q: 'Where do the two runners start?', wrong: ['let slow = n, fast = n;'], why: ['They are equal before the first move, so the loop never runs. Then every number except 1 gives false, also 7.'] },
      { line: 11, q: 'How long do they run?', wrong: ['while (fast !== 1) {', 'while (fast !== 1 || slow !== fast) {'], why: ['In the circle of 2 there is no 1, so this loop never ends.', 'With ||, the loop stops only when both are true: fast on 1 and slow there too. For an unhappy number that never happens.'] },
      { line: 13, q: 'How does fast move?', wrong: ['fast = next(fast);', 'fast = next(next(slow));'], why: ['Fast stays exactly one step in front of slow. In the circle of eight numbers they never meet.', 'Fast is always two steps in front of slow. The way between them does not get shorter, so they never meet.'] },
      { line: 15, q: 'The loop has ended. When is n happy?', wrong: ['return slow === fast;', 'return slow === 1;'], why: ['They also meet when n is not happy. For 2 they meet on 42, and this returns true.', 'Fast reaches 1 first, and slow is still behind. For 7, slow is only on 97.'] },
    ],
  },
  say: [
    'After a few steps the number is at most 243, so the chain must repeat a value. It always ends in a circle.',
    'A happy number ends in the circle of 1, because 1 leads to itself. All others go round without a 1.',
    'I could keep a set of seen numbers. Without a set, I use the slow and fast runners of linked list cycle.',
    'If fast reaches 1, the answer is true. If they meet on another number, it is false. That is O(log n) time and O(1) space.',
  ],
});

// ---------- 172 ----------
const TEN = [2, 4, 5, 6, 8, 10];
const factors = (label, c2 = {}, c5 = {}) => T(label, TEN, [['2s in it', [1, 2, 0, 1, 3, 1], c2], ['5s in it', [0, 0, 1, 0, 0, 1], c5]]);
const M130 = [25, 50, 75, 100, 125, 130];

DSA.lesson(172, {
  hand: {
    preset: 1,
    ask: '30! is 1 × 2 × 3 and so on, up to 30. How many zeroes stand at its end? Try it without the full product.',
    why: 'A zero comes from 2 × 5. The numbers 5, 10, 15, 20 and 30 bring one 5 each, and 25 = 5 × 5 brings two. That makes 7, and there are more than enough 2s.',
    wrong: [
      [3, 'This counts only 10, 20 and 30. But 5 × 2 makes a zero too, so 5, 15 and 25 also count.'],
      [6, 'Six numbers up to 30 can be divided by 5. But 25 is 5 × 5 and brings two 5s, not one.'],
    ],
  },
  ideas: [
    {
      name: 'Build the factorial', cx: ['O(n)', 'O(1)'],
      say: 'Multiply all the numbers. Then cut zeroes off the end and count them.',
      code: ['function trailingZeroes(n) {', '  let f = 1;', '  for (let i = 2; i <= n; i++) f *= i;', '  let count = 0;', '  while (f % 10 === 0) {', '    f /= 10;', '    count++;', '  }', '  return count;', '}'],
      fails: { d: { n: 30 }, why: '30! has 33 digits, but a JavaScript number keeps only about 16 digits exactly. The digits at the end are lost, and the zeroes are exactly there.' },
      learn: 'Do not build the number. A zero at the end is a factor 10, and 10 = 2 × 5, so count factors.',
    },
    {
      name: 'Collect the 5s', cx: ['O(n)', 'O(1)'],
      say: 'The 5s are the rare part of 2 × 5. Visit 5, 10, 15 and so on. Divide each number by 5 as often as possible, and count.',
      code: ['function trailingZeroes(n) {', '  let count = 0;', '  for (let i = 5; i <= n; i += 5) {', '    let x = i;', '    while (x % 5 === 0) {', '      x /= 5;', '      count++;', '    }', '  }', '  return count;', '}'],
      slow: { steps: n => Math.round(n / 4), why: 'It is right. But it visits every multiple of 5, and the task asks for something faster than O(n).' },
      learn: 'We need only how many multiples there are. One division tells us that, without a visit.',
    },
  ],
  best: { name: 'Divide by 5 again', cx: ['O(log n)', 'O(1)'], steps: n => Math.max(1, Math.floor(Math.log(n) / Math.log(5) + 1e-9)) },
  sizes: { of: 'numbers', n: [30, 1000, 10000] },
  see: () => [
    { ask: { q: 'Look at 10!. The numbers that are not shown have no 2 and no 5. All together there are eight 2s and two 5s. How many zeroes stand at the end?', right: '2', wrong: ['8', '10'], show: [factors('the 2s and 5s inside 10!')] },
      note: 'Each zero uses up one 2 and one 5. After two pairs the 5s are gone: 10! = 3628800. Every second number brings a 2, but only every fifth brings a 5. So the 2s never run out, and we count only the 5s.', panels: [factors('two pairs, and six 2s are left over', {}, { 2: 'hit', 5: 'hit' })] },
    { ask: { q: 'Now 30!. There are 30 / 5 = 6 multiples of 5, but the answer is 7. Which number brings the seventh 5?', right: '25', wrong: ['30', '10'] },
      note: '25 is 5 × 5. One 5 is counted because 25 is a multiple of 5. The other one is still missing in the 6. Numbers like this need a second count.', panels: [T('multiples of 5 up to 30', [5, 10, 15, 20, 25, 30], [['5s in it', [1, 1, 1, 1, 2, 1], { 4: 'on' }]])] },
    { ask: { q: 'A bigger n: 130. The first 5 of each multiple gives 130 / 5 = 26. Which numbers bring one more 5?', right: 'The multiples of 25', wrong: ['Only 25 itself', 'The multiples of 10'] },
      note: 'Read this table row by row. The first row has 26 ones in full. The second row has 5: 25, 50, 75, 100 and 125. The third has one, because 125 = 5 × 5 × 5. Together 26 + 5 + 1 = 32.', panels: [T('some of the 26 multiples of 5', M130, [['first 5', [1, 1, 1, 1, 1, 1]], ['second 5', [1, 1, 1, 1, 1, ''], { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'sel', 4: 'sel' }], ['third 5', ['', '', '', '', 1, ''], { 4: 'hit' }]])] },
    { ask: { q: 'Take the first 5 out of all 26 multiples: 5, 10, 15 up to 130 become 1, 2, 3 up to 26. How do we find the second 5s now?', right: 'Count the multiples of 5 up to 26', wrong: ['Count the multiples of 25 up to 26', 'Count all the numbers up to 26 again'] },
      note: '25 has become 5, and 50 has become 10. What was a multiple of 25 is now a multiple of 5. So it is the same question again, with n = 26 in place of 130.', panels: [T('the first 5 is taken out', [5, 10, 25, 50, 125, 130], [['divided by 5', [1, 2, 5, 10, 25, 26], { 2: 'sel', 3: 'sel', 4: 'sel' }]])] },
    { ask: { q: '26 / 5 is 5.2, and we round down to 5. What do we leave out with the .2?', right: 'Only the 26, which holds no 5', wrong: ['Part of a zero, to add at the end', 'The second 5 of the number 25'] },
      note: 'The multiples of 5 up to 26 are 5, 10, 15, 20 and 25. The 26 adds none. So each round divides n by 5, rounds down and adds the new n. At n = 1 no multiple of 5 is left, and we stop.', panels: [T('the rounds for n = 130', ['start', 'round 1', 'round 2', 'round 3'], [['n', [130, 26, 5, 1], { 3: 'on' }], ['count', [0, 26, 31, 32], { 3: 'hit' }]])] },
  ],
  parts: [
    { name: 'Start', lines: [2, 2], what: 'No 5s are counted yet.', why: 'For n below 5 this 0 is already the answer.' },
    { name: 'Is there a 5?', lines: [3, 3], what: 'Go on while n is at least 5.', why: 'Below 5 there is no multiple of 5 left, so no more 5s can come.' },
    { name: 'Count one layer', lines: [4, 5], what: 'Divide n by 5, round down, and add the result.', why: 'The new n is the number of multiples. It is also the n of the next, smaller question.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the number of 5s.', why: 'Each 5 finds a 2, and each pair is one zero.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When do we count another layer?', wrong: ['if (n >= 5) {', 'while (n > 5) {'], why: ['Only the first layer is counted. The second 5 of 25 is missing, so 25 gives 5 and not 6.', 'It stops at n = 5, but 5 itself is a multiple of 5. So 5! = 120 would get no zero.'] },
      { line: 4, q: 'What becomes of n?', wrong: ['n = n / 5;', 'n = Math.floor(n / 10);'], why: ['Without rounding, parts of a number are counted. n = 7 would give 1.4 zeroes.', 'This counts multiples of 10. The 5 in 5! finds a 2 in another number, so 5 and 15 count as well.'] },
      { line: 5, q: 'What do we add for this layer?', wrong: ['count++;', 'count = n;'], why: ['This counts the rounds. But one round can stand for many multiples: 5 and 10 are both counted in the only round of n = 10.', 'This forgets the layers before. For 25 the first layer has 5, the second has 1, and only the 1 is left.'] },
    ],
  },
  say: [
    'The factorial is far too large to build. A zero at the end is one factor 10, so one 2 and one 5.',
    'There are always more 2s than 5s, so the answer is the number of 5s.',
    'Every multiple of 5 gives one. Every multiple of 25 gives one more, every multiple of 125 another one.',
    'I divide n by 5 again and again and add the results. n gets five times smaller each round, so it is O(log n) time and O(1) space.',
  ],
});

// ---------- 371 ----------
// All pairs (a, b) that the loop of the page goes through.
const rounds = (a, b) => { const out = [[a, b]]; while (b !== 0) { [a, b] = [a ^ b, (a & b) << 1]; out.push([a, b]); } return out; };
const minus = x => String(x).replace('-', '−');
// The four cases of one column. cols: the headings after a and b, f: the values under them, c: colours for each row.
const cases = (label, cols, f, c = {}) => T(label, ['a', 'b', ...cols], [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b], i) => ['', [a, b, ...f(a, b)], c[i] || {}]));

DSA.lesson(371, {
  hand: {
    preset: 1,
    ask: 'Add 9 and 7 in bits, column by column. The columns are worth 8, 4, 2 and 1, so 9 is 1001 and 7 is 0111. What is the sum?',
    why: 'The right column is 1 + 1: write 0, carry 1. With this carry, each of the other three columns also has two 1s. The last carry makes a new column: 10000, which is 16.',
    wrong: [
      [14, 'This is 1110. The right column wrote 0 for 1 + 1, but nobody carried the 1 to the left.'],
      [15, 'This is 1111. It writes 1 where any of the two bits is 1. But 1 + 1 must write 0 and carry 1.'],
    ],
  },
  ideas: [
    {
      name: 'XOR alone', cx: ['O(1)', 'O(1)'],
      say: 'XOR, written ^, looks at each place alone and gives 1 where the two bits are different. 0 + 1 is 1, and 0 + 0 is 0. That looks like adding.',
      code: ['function getSum(a, b) {', '  return a ^ b;', '}'],
      fails: { d: { a: 5, b: 3 }, why: '5 is 101 and 3 is 011. In the right column both bits are 1. XOR writes 0 there, which is right, but the carry is lost. So we get 110, which is 6.' },
      learn: 'XOR writes the right digit in every column. Only the carries are missing.',
    },
    {
      name: 'Put the carry in once', cx: ['O(1)', 'O(1)'],
      say: 'A carry comes from a column where both bits are 1. AND, written &, gives 1 only there. << 1 moves all bits one place left. Then put the carries in with XOR.',
      code: ['function getSum(a, b) {', '  const sum = a ^ b;', '  const carry = (a & b) << 1;', '  return sum ^ carry;', '}'],
      fails: { d: { a: 9, b: 7 }, why: 'The sum without carry is 1110 and the carry is 0010. They have a 1 in the same column again. That gives a new carry, and this code does not look for it.' },
      learn: 'Putting in a carry is an addition too, and it can make new carries.',
    },
  ],
  best: { name: 'Until no carry is left', cx: ['O(1)', 'O(1)'] },
  see: () => {
    const N = rounds(6, -2), all = rounds(5, 3);
    return [
      { ask: { q: 'These are all cases for one column. The sum of two bits is 0, 1 or 2. How do we get it from a ^ b and a & b?', right: 'a ^ b, plus 2 times a & b', wrong: ['a ^ b, plus a & b', '2 times a ^ b, plus a & b'], show: [cases('one column', ['a + b'], (a, b) => [a + b], { 3: { 2: 'on' } })] },
        note: 'XOR is the digit and AND is the carry. A carry is worth 2, because it stands for two 1s. So in every column the digit and the carry together hold the full sum, and nothing is lost. Both operators do this for all columns at the same time.', panels: [cases('one column: digit and carry', ['a ^ b', 'a & b', 'a + b'], (a, b) => [a ^ b, a & b, a + b], { 1: { 2: 'sel' }, 2: { 2: 'sel' }, 3: { 3: 'on' } })] },
      { ask: { q: 'Now 5 + 3. Both have a 1 in the column of 1. Where must this carry be added?', right: 'In the column of 2', wrong: ['In the column of 1', 'In the column of 8'], show: [bits('5 + 3', 4, [['a = 5', 5, { 1: 'on' }], ['b = 3', 3, { 1: 'on' }], ['a ^ b', 6]])] },
        note: 'Two 1s make one 2, so the carry goes one place left. That is what << 1 does. Now we have two numbers again: 6 without the carries, and 2 for the carries. And 6 + 2 is the same as 5 + 3.', panels: [bits('5 + 3 became 6 + 2', 4, [['a ^ b', 6], ['carry', 2, { 2: 'on' }]])] },
      { ask: { q: '6 and 2 must still be added, and we have no +. What do we do?', right: 'Do the same two steps with 6 and 2', wrong: ['Join them with XOR and stop', 'Join them with OR and stop'] },
        note: 'XOR would give 4 and OR would give 6, both wrong. So 6 is the new a, and the carry 2 is the new b. The same two steps make 4 and 4 from them. The sum is still 8.', panels: [bits('6 + 2 became 4 + 4', 4, [['a = 6', 6, { 2: 'on' }], ['b = 2', 2, { 2: 'on' }], ['new a', 4], ['new b', 4, { 4: 'sel' }]])] },
      { ask: { q: 'a and b change in every round, but their sum does not. When can we read the answer from a?', right: 'When b is 0', wrong: ['When a and b are equal', 'When a is 0'] },
        note: 'With b = 0 there is no carry left, and a + 0 is a. The pair 4 and 4 is equal and is not the end. In the next pair a is 0, but the 8 still waits in b.', panels: [T('all rounds of 5 + 3', ['a', 'b'], all.map(([a, b], i) => [i ? `round ${i}` : 'start', [a, b], i === all.length - 1 ? { 0: 'hit', 1: 'on' } : {}]))] },
      { ask: { q: 'b was 3, 2, 4, 8 and then 0. It grew on the way. Why can we be sure that it reaches 0 for any input?', right: 'Each round adds a 0 at the right end of b', wrong: ['The carry becomes smaller in each round', 'a takes one 1 away from b in each round'] },
        note: 'The carry is always moved one place left, so its right end fills with zeroes. After round 3 the last three bits must be 0. A number here has 32 bits, so after at most 32 rounds all of them are 0.', panels: [bits('b, round by round', 4, all.map(([, b], i) => [i ? `round ${i}` : 'start', b, Object.fromEntries([1, 2, 4, 8].slice(0, i).map(p => [p, 'pre']))]))] },
      { ask: { q: 'There is no minus sign in the bits. −2 is stored as the pattern that gives 0 when we add 2. With 8 bits, which pattern is it?', right: '11111110', wrong: ['10000010', '11111101'] },
        note: 'Add 2 to it. The column of 2 has two 1s and sends a carry. The carry then runs through all the 1s, and every column becomes 0. At the left end it falls out. So negative numbers need no rule of their own.', panels: [bits('2 + (−2), here with 8 bits', 8, [['2', 2, { 2: 'on' }], ['−2', -2, { 2: 'on' }], ['sum', 0]])] },
      { ask: { q: 'Now 6 + (−2) with the real 32 bits. What does b look like on the way?', right: 'Its 1s walk left and fall out', wrong: ['It stays negative until the end', 'It goes back to −2 again and again'] },
        note: `After round 1, b is 12. Then it is 16, 32, 64 and so on. After round ${N.length - 1} the 1 has left the 32 bits, so b is 0 and a is 4. Look at any row: a + b is always 4.`, panels: [T('rounds of 6 + (−2)', ['a', 'b'], [0, 1, 2, 3].map(i => [i ? `round ${i}` : 'start', N[i].map(minus)]).concat([['…', ['…', '…']], [`round ${N.length - 1}`, N[N.length - 1], { 0: 'hit', 1: 'on' }]]))] },
    ];
  },
  parts: [
    { name: 'Is a carry left?', lines: [2, 2], what: 'b holds what must still be added. Go on until it is 0.', why: 'We test for "not 0" and not for "above 0", because b can be negative.' },
    { name: 'Find the carries', lines: [3, 3], what: 'AND finds the columns with two 1s, and << 1 moves them one place left.', why: 'This stands first, because it needs the old a. The next line changes a.' },
    { name: 'New pair', lines: [4, 5], what: 'a becomes the sum without carries, b becomes the carries.', why: 'The new pair has the same sum as the old pair.' },
    { name: 'Answer', lines: [7, 7], what: 'Return a.', why: 'b is 0 now, so the whole sum stands in a.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'How long do we repeat?', wrong: ['while (b > 0) {', 'while (a !== 0) {'], why: ['A negative b stops the loop too early. For 6 and −2 it does not run at all and returns 6.', 'For 5 + 3, a becomes 0 while the 8 is still in b. The loop stops there and returns 0.'] },
      { line: 3, q: 'What is the carry?', wrong: ['const carry = a & b;', 'const carry = (a | b) << 1;'], why: ['The carry is put back into the column it came from. It belongs one place left: 2 + 3 gives 3 here.', 'OR also takes columns with a single 1, and they have no carry. For 1 + 2, b never becomes 0.'] },
      { line: 4, q: 'What is the new a?', wrong: ['a = a | b;', 'a = a ^ carry;'], why: ['Where both bits are 1, OR leaves a 1, and the carry holds them too. So they count twice: 5 + 3 gives 15.', 'The bits of b that made no carry never reach a. For 1 + 2 the result is 1.'] },
    ],
  },
  say: [
    'In one column, XOR gives the digit and AND gives the carry.',
    'So a + b is the same as a XOR b, plus the carries moved one place left.',
    'That is again an addition of two numbers, so I repeat it until the carry is 0.',
    'The carry gets one more 0 at its right end each round, so there are at most 32 rounds. That is O(1) time and space.',
    'Negative numbers work with the same code, because the last carry falls out of the 32 bits. In Python I would need a 32-bit mask.',
  ],
});

// ---------- 1318 ----------
// The four cases of one column: x is the bit of a, y is the bit of b. cost: the flips, c: colours for each row.
const four = (label, cost, c) => T(label, ['x', 'y', 'x | y', 'flips'], [[0, 0], [0, 1], [1, 0], [1, 1]].map(([x, y], i) => ['', [x, y, x | y, cost[i]], c[i] || {}]));

DSA.lesson(1318, {
  hand: {
    ask: 'In bits (places 4, 2, 1), a is 010, b is 110 and c is 101. How many single bits must be flipped, so that a OR b is c?',
    why: 'Left column: b has the wanted 1. Middle column: c wants 0, but a and b both have a 1, so 2 flips. Right column: c wants 1 and both have 0, so 1 flip.',
    wrong: [
      [2, 'Two columns are wrong, but the middle one costs two flips. With only one flip there, the other 1 is still in the way.'],
      [4, 'This flips both bits in the right column. One 1 is enough there, in a or in b.'],
    ],
  },
  ideas: [
    {
      name: 'Count wrong columns', cx: ['O(bits)', 'O(1)'],
      say: 'Work out a OR b, written a | b. XOR, written ^, looks at each place alone and gives 1 where the two bits are different. So XOR with c marks the wrong columns. Count these 1s.',
      code: ['function minFlips(a, b, c) {', '  let diff = (a | b) ^ c, flips = 0;', '  while (diff > 0) {', '    flips += diff & 1;', '    diff >>= 1;', '  }', '  return flips;', '}'],
      fails: { d: { a: 2, b: 6, c: 5 }, why: 'Two columns are different, so it says 2. But a OR b hides how many 1s stand in a column. In the middle column there are two, and both must go.' },
      learn: 'A wrong column can cost one flip or two. So look at the bits of a and b, not only at a OR b.',
    },
  ],
  best: { name: 'Column by column', cx: ['O(bits)', 'O(1)'] },
  see: () => [
    { ask: { q: 'We flip the 1 of b in the column of 4. Which columns of a OR b can change?', right: 'Only the column of 4', wrong: ['The column of 4 and all columns left of it', 'All columns'], show: [bits('a = 2, b = 6', 3, [['a', 2], ['b', 6, { 4: 'on' }], ['a OR b', 6]])] },
      note: 'OR looks at one column at a time. In a sum a carry can move to the left, but here nothing moves. So each column is a small problem of its own, and we add up the costs.', panels: [bits('only one column has changed', 3, [['a', 2], ['b', 2, { 4: 'on' }], ['a OR b', 2, { 4: 'on' }]])] },
    { ask: { q: 'Take one column where c wants a 1. The bits of a and b can be 0 or 1. When must we flip something?', right: 'Only if both are 0', wrong: ['If they are different', 'If at least one is 0'] },
      note: 'One 1 is enough for OR. So three of the four cases are fine already. If both bits are 0, we flip one of them, and it does not matter which one. In the table, x is the bit of a and y is the bit of b.', panels: [four('c wants 1', [1, 0, 0, 0], { 0: { 2: 'bad', 3: 'on' } })] },
    { ask: { q: 'Now c wants a 0, and a and b both have a 1. We flip the bit of a. What is a OR b in this column now?', right: 'Still 1', wrong: ['0, as we want', '1, but in the next column'] },
      note: 'The 1 of b is still there. OR gives 0 only if both bits are 0, so every 1 must go. The cost is the number of 1s in the column, and that is x + y.', panels: [four('c wants 0', [0, 1, 1, 2], { 1: { 2: 'bad' }, 2: { 2: 'bad' }, 3: { 2: 'bad', 3: 'on' } })] },
    { note: 'Now all columns of the example. We read them from the right, because "& 1" gives the last bit. Then ">> 1" moves the next column to the end. The costs are 1, 2 and 0, together 3.', panels: [T('a = 2, b = 6, c = 5', [4, 2, 1], [['a', [0, 1, 0]], ['b', [1, 1, 0]], ['c wants', [1, 0, 1]], ['flips', [0, 2, 1], { 1: 'on', 2: 'on' }]])] },
    { ask: { q: 'Another input: a = 13, b = 11, c = 2. After two columns from the right, only zeroes are left in c. What about the columns that remain?', right: 'They can still cost flips', wrong: ['They are free, because c is finished', 'They cost one flip each'], show: [T('a = 13, b = 11, c = 2: two columns are done', [8, 4, 2, 1], [['a', [1, 1, 0, 1]], ['b', [1, 0, 1, 1]], ['c wants', [0, 0, 1, 0]], ['flips', ['?', '?', 0, 2], { 2: 'pre', 3: 'pre' }]])] },
      note: 'A 0 in front of c is also a wish: no 1 may stand there. The two columns cost 1 and 2 more flips, so the result is 5. We stop only when a, b and c are all 0.', panels: [T('a = 13, b = 11, c = 2: all columns are done', [8, 4, 2, 1], [['a', [1, 1, 0, 1]], ['b', [1, 0, 1, 1]], ['c wants', [0, 0, 1, 0]], ['flips', [2, 1, 0, 2], { 0: 'on', 1: 'on', 2: 'pre', 3: 'pre' }]])] },
  ],
  parts: [
    { name: 'Is a bit left?', lines: [2, 3], what: 'Go on while any of the three numbers still has a 1.', why: 'A 1 left in a or b must be removed, and a 1 left in c must be made.' },
    { name: 'Read one column', lines: [4, 4], what: 'x, y and z are the last bits of a, b and c.', why: 'AND, written &, keeps a 1 only where both numbers have a 1. The number 1 has only the last bit, so "& 1" reads that bit.' },
    { name: 'c wants 1', lines: [5, 6], what: 'One flip, but only if both bits are 0.', why: 'A single 1 in the column makes OR give 1.' },
    { name: 'c wants 0', lines: [7, 9], what: 'Add x + y, so 0, 1 or 2 flips.', why: 'Every 1 in this column must become 0.' },
    { name: 'Next column', lines: [10, 10], what: 'Move all three numbers one place to the right.', why: 'They must move together, so that the last bits belong to the same column.' },
    { name: 'Answer', lines: [12, 12], what: 'Return the sum of all costs.', why: 'No flip helps two columns, so the smallest costs can be added.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When is there still a column to look at?', wrong: ['while (c > 0) {', 'while (a > 0 && b > 0 && c > 0) {'], why: ['When c is finished, 1s can be left in a and b. For 7, 7 and 0 the loop does not even start.', 'It stops when the shortest number is finished. For 1, 1 and 8 it never reaches the 1 of c.'] },
      { line: 6, q: 'c wants a 1. When do we pay for a flip?', wrong: ['if (x === 0 || y === 0) flips++;', 'if (x !== y) flips++;'], why: ['If only one bit is 0, the other is 1, and that is enough. This pays for nothing.', 'If the bits are different, one is 1 and all is fine. And two 0s, the only bad case, cost nothing here.'] },
      { line: 8, q: 'c wants a 0. What does the column cost?', wrong: ['flips += x | y;', 'flips += 2;'], why: ['x | y is at most 1. If both bits are 1, one flip is missing.', 'Only two 1s cost 2. A column with one 1 costs 1, and a column with no 1 is free.'] },
    ],
  },
  say: [
    'OR never moves anything to another column, so I can solve each bit column alone and add the costs.',
    'If c wants a 1, one flip is enough, and only when both bits are 0.',
    'If c wants a 0, every 1 must go, so the cost is the bit of a plus the bit of b. It can be 2.',
    'I read the last bits with "& 1" and shift all three numbers until all are 0. That is one round per bit, and O(1) space.',
  ],
});

// ---------- 1823 ----------
// Seats in a circle, clockwise. An even circle starts at the upper left, an odd one at the top, so that no arrow runs through the text under a seat. gone: the seat that has left; the arrows go around it.
const ring = (label, n, { cls = {}, lab = {}, gone = -1 } = {}) => {
  const p = Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n - (n % 2 ? Math.PI / 2 : 2 * Math.PI / 3); return { x: 0.5 + 0.5 * Math.cos(t), y: 0.5 + (n % 2 ? 0.26 : 0.38) * Math.sin(t) }; }), here = p.map((_, i) => i).filter(i => i !== gone);
  return GR(label, p.map((q, i) => ({ id: i, v: i, x: q.x, y: q.y, c: i === gone ? 'bad' : cls[i] || '', lab: i === gone ? 'out' : lab[i] || '' })), here.map((a, i) => ({ a, b: here[(i + 1) % here.length], c: '', dir: true })));
};
const sizes = (label, seats, c = {}) => T(label, [1, 2, 3, 4, 5, 6], [['winner seat', seats, c]]);

DSA.lesson(1823, {
  hand: {
    ask: 'Six friends stand in a circle and k is 2. Play the game. Which friend is left?',
    why: 'Count 1, 2: friend 2 leaves. Count 3, 4: friend 4 leaves. Count 5, 6: friend 6 leaves. Then 3 leaves, then 1. Friend 5 is left.',
    wrong: [
      [1, 'This passes two friends and takes the next one, so 3 leaves first. But the friend at the start is number one of the count, so 2 leaves first.'],
      [4, 'This is the place of the winner if we count places from 0. The friends have the numbers 1 to 6.'],
    ],
  },
  ideas: [
    {
      name: 'Play the game', cx: ['O(n × k)', 'O(n)'],
      say: 'Keep the friends in a queue. Move k − 1 friends from the front to the back. Then the friend at the front leaves.',
      code: ['function findTheWinner(n, k) {', '  const queue = [];', '  for (let i = 1; i <= n; i++) queue.push(i);', '  while (queue.length > 1) {', '    for (let i = 1; i < k; i++) queue.push(queue.shift());', '    queue.shift();', '  }', '  return queue[0];', '}'],
      slow: { steps: n => n * n, why: 'It is right, and a good first answer. But each friend who leaves costs k moves, and k can be as large as n.' },
      learn: 'When one friend has left, the rest play the same game with one friend less.',
    },
  ],
  best: { name: 'Grow the circle', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'friends', n: [10, 100, 500] },
  see: () => [
    { ask: { q: 'We number the seats from 0, so friend 1 is on seat 0. k is 2 and the count begins at seat 0. Which seat leaves first?', right: 'Seat 1', wrong: ['Seat 2', 'Seat 0'], show: [ring('six friends, seats 0 to 5', 6, { lab: { 0: 'start' } })] },
      note: 'Seat 0 is number one of the count and seat 1 is number two. So seat k − 1 leaves, and the next count begins at seat k. Here that is seat 2.', panels: [ring('seat 1 leaves, seat 2 is next', 6, { gone: 1, cls: { 2: 'on' }, lab: { 2: 'start' } })] },
    { ask: { q: 'Five friends are left. Compare this with a fresh game of five friends and the same k. What is different?', right: 'Only the numbers on the seats', wrong: ['Who is counted after whom', 'How many friends each count takes'] },
      note: 'In a fresh game the count begins at seat 0. So we give new numbers: seat 2 becomes new 0, seat 3 becomes new 1, and so on around the circle. The people do not move. They only get another number.', panels: [ring('the new number stands under each seat', 6, { gone: 1, cls: { 2: 'on' }, lab: { 2: 'new 0', 3: 'new 1', 4: 'new 2', 5: 'new 3', 0: 'new 4' } })] },
    { ask: { q: 'We know a new number and want the old one back. What do we do?', right: 'Add 2, and go round after seat 5', wrong: ['Add 1, and go round after seat 5', 'Add 2, and go round after seat 4'] },
      note: 'New 0 was seat 2, and seat 2 is seat k. So everybody is k seats further in the old numbers. New 4 gives 6, but the old circle has only seats 0 to 5, so we take 6 % 6 = 0. Nobody gets seat 1: it is empty.', panels: [T('from new to old, with k = 2', ['', '', '', '', ''], [['new', [0, 1, 2, 3, 4]], ['new + 2', [2, 3, 4, 5, 6], { 4: 'on' }], ['old seat', [2, 3, 4, 5, 0], { 4: 'on' }]])] },
    { ask: { q: 'Suppose we already know: with five friends, seat 2 wins. Which seat wins with six friends?', right: 'Seat 4', wrong: ['Seat 2', 'Seat 3'] },
      note: 'After the first friend has left, it is the game of five. Its winner has the new number 2. The same person had the old number (2 + 2) % 6 = 4. That is friend 5, as we found by hand.', panels: [ring('new 2 is old seat 4', 6, { gone: 1, cls: { 4: 'hit' }, lab: { 4: 'new 2' } })] },
    { ask: { q: 'The game of six needs the winner of five. Five needs four, and so on. Which game can we answer without any other?', right: 'The game with one friend', wrong: ['The game with k friends', 'None, so one game must be played'] },
      note: 'One friend alone has won, on seat 0. So we begin there and let the circle grow. With two friends: (0 + 2) % 2 = 0. With three: (0 + 2) % 3 = 2.', panels: [sizes('number of friends, k = 2', [0, 0, 2, '?', '?', '?'], { 0: 'hit', 2: 'on' })] },
    { ask: { q: 'With three friends seat 2 wins. Now a fourth friend stands in the circle, and k is still 2. Which seat wins?', right: 'Seat 0', wrong: ['Seat 4', 'Seat 2'] },
      note: '2 + 2 is 4, and a circle of four has only seats 0 to 3. So we go round: 4 % 4 = 0. Each step uses the size of its own circle. Then come seats 2 and 4. Seat 4 is friend 5.', panels: [sizes('number of friends, k = 2', [0, 0, 2, 0, 2, 4], { 3: 'on', 5: 'hit' })] },
    { ask: { q: 'k can be larger than a small circle. Take k = 5 and three friends: the count is 0, 1, 2, 0, 1. Seat 1 leaves. Where does the next count begin?', right: 'At seat 2, which is 5 % 3', wrong: ['At seat 0, because each count begins there', 'At seat 1, which is (5 − 1) % 3'], show: [ring('another game: three friends, k = 5', 3, { lab: { 0: 'start' } })] },
      note: 'So seat 2 becomes new 0, and seat 0 becomes new 1. The rule gives the same: (0 + 5) % 3 = 2 and (1 + 5) % 3 = 0. The % also takes away the extra rounds of the count, so a large k needs no case of its own.', panels: [ring('k = 5: seat 1 has left', 3, { gone: 1, cls: { 2: 'on' }, lab: { 2: 'new 0', 0: 'new 1' } })] },
  ],
  parts: [
    { name: 'One friend', lines: [2, 2], what: 'In a circle of one, seat 0 wins.', why: 'This is the only game we can answer without playing.' },
    { name: 'One friend more', lines: [3, 5], what: 'For each size from 2 to n, move the winner k seats further, around the circle of this size.', why: 'It is the same person. We only go back from the new numbers to the old ones.' },
    { name: 'Seat to friend', lines: [6, 6], what: 'Add 1 to the seat.', why: 'Seats begin at 0 because % gives results from 0. Friends begin at 1.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which circles do we go through?', wrong: ['for (let size = 2; size < n; size++) {', 'for (let size = n; size >= 2; size--) {'], why: ['The circle with all n friends is missing. This gives the winner of n − 1 friends.', 'We know the winner only for one friend. So the circle must grow from there, and not shrink.'] },
      { line: 4, q: 'Where is the winner in the bigger circle?', wrong: ['winner = (winner + k) % n;', 'winner = (winner + k - 1) % size;'], why: ['A small circle has fewer than n seats. With % n the winner can get a seat that is not there.', 'Seat k − 1 is the one that leaves. New 0 is the seat after it, seat k, so the shift is k.'] },
      { line: 6, q: 'What do we return?', wrong: ['return winner;'], why: ['This is a seat, counted from 0. For one friend it would return 0, and there is no friend 0.'] },
    ],
  },
  say: [
    'I can play the game with a queue. That is O(n × k) time and O(n) space.',
    'For the fast way I number the seats from 0. Seat k − 1 leaves, and the count begins again at seat k.',
    'From there it is the same game with one friend less. Only the numbers are different: each seat is shifted by k.',
    'So the winner of a circle is the winner of the smaller circle plus k, modulo the size of this circle.',
    'I start with one friend, seat 0, and grow to n. That is O(n) time and O(1) space. At the end I add 1.',
  ],
});

// ---------- 2013 ----------
// The points from x = 0 to 3 and y = 0 to 3, y goes up. cells: { 'x,y': [text, class] }.
const plane = (label, cells) => G(label, [3, 2, 1, 0].map(y => [0, 1, 2, 3].map(x => { const [v, c] = cells[`${x},${y}`] || ['·', '']; return { v, c: c || '' }; })), { rh: [3, 2, 1, 0].map(y => `y=${y}`), ch: [0, 1, 2, 3].map(x => `x=${x}`) });

DSA.lesson(2013, {
  pic: d => [L('the calls, in this order', d.ops.map(([m, [x, y]]) => `${m}([${x}, ${y}])`))],
  hand: {
    ask: 'Answer the calls one by one. add gives back null, count gives back a number. Which list is right?',
    why: 'The three points and [0, 0] are the corners of a square with side 3: 1 way. [1, 2] has no square. Then [3, 0] is stored twice, and either copy can be the corner: 2 ways.',
    wrong: [
      [[null, null, null, 1, 0, null, 1], 'Here the second [3, 0] is ignored. But each copy is a point of its own, and picking the other copy is another way.'],
      [[null, null, null, 0, 0, null, 0], 'Here [0, 0] is not accepted, because it was never added. But the point in the question does not have to be stored.'],
    ],
  },
  ideas: [
    {
      name: 'Pick three points', cx: ['O(p³) per count', 'O(p)'],
      say: 'Store all points in a list. For a count, pick one point in the same row, one in the same column, and one for the last corner.',
      code: ['class DetectSquares {', '  constructor() {', '    this.points = [];', '  }', '  add(point) {', '    this.points.push(point);', '  }', '  count([qx, qy]) {', '    let total = 0;', '    for (const [ax, ay] of this.points) {', '      if (ay !== qy || ax === qx) continue;          // a: same row', '      for (const [bx, by] of this.points) {', '        if (bx !== qx || Math.abs(by - qy) !== Math.abs(ax - qx)) continue;   // b: same column', '        for (const [cx, cy] of this.points) if (cx === ax && cy === by) total++;', '      }', '    }', '    return total;', '  }', '}'],
      slow: { steps: n => n * n * n, why: 'It is right, copies too. But it can go through the whole list inside a loop inside a loop, and this for every single count.' },
      learn: 'We do not have to search for all three points. Once some corners are chosen, the others have fixed places.',
    },
  ],
  best: { name: 'Try the opposite corner', cx: ['O(p) per count', 'O(p)'], steps: n => n },
  sizes: { of: 'stored points', n: [10, 100, 2000] },
  see: () => [
    { ask: { q: 'q is the point of the question, [0, 0]. We choose p = [3, 3] as the corner opposite to it. Where can the other two corners be?', right: 'Only at [3, 0] and [0, 3]', wrong: ['At any two free points between q and p', 'At [1, 2] and [2, 1]'], show: [plane('q and its opposite corner p', { '0,0': ['q', 'on'], '3,3': ['p', 'sel'] })] },
      note: 'The sides go straight along x and y. So one corner has the x of p and the y of q, and the other has the x of q and the y of p. No search is needed. We only look up these two places.', panels: [plane('the other two corners are fixed', { '0,0': ['q', 'on'], '3,3': ['p', 'sel'], '3,0': ['c1', 'hit'], '0,3': ['c2', 'hit'] })] },
    { ask: { q: 'What if we choose a corner beside q instead? q is [0, 1] and p is [1, 1]. How many squares have this side?', right: '2', wrong: ['1', '4'], show: [plane('q and a corner beside it', { '0,1': ['q', 'on'], '1,1': ['p', 'sel'] })] },
      note: 'One square lies above the side and one below it. An opposite corner is better: it belongs to exactly one square with q. And each square has only one corner opposite to q, so we count no square twice.', panels: [plane('one square above, one below', { '0,1': ['q', 'on'], '1,1': ['p', 'sel'], '0,2': ['up', 'hit'], '1,2': ['up', 'hit'], '0,0': ['low', 'r2'], '1,0': ['low', 'r2'] })] },
    { ask: { q: 'Now q is [1, 1]. Which of these points can be the opposite corner of a square?', right: '[0, 2]', wrong: ['[3, 2]', '[1, 3]'], show: [plane('q in the middle', { '1,1': ['q', 'on'] })] },
      note: 'From q it must be as many steps sideways as up or down, in any direction. [3, 2] is 2 sideways and 1 up: no square. [1, 3] is 0 sideways. q itself has 0 and 0, which is equal, so we must rule it out.', panels: [plane('all places for an opposite corner', { '1,1': ['q', 'on'], '0,0': ['p', 'sel'], '0,2': ['p', 'sel'], '2,0': ['p', 'sel'], '2,2': ['p', 'sel'], '3,3': ['p', 'sel'], '3,2': ['·', 'bad'], '1,3': ['·', 'bad'] })] },
    { ask: { q: 'q is [0, 0] again. [3, 3] is stored once, [0, 3] three times and [3, 0] twice. In how many ways can we pick the three points?', right: '6', wrong: ['5', '1'], show: [plane('how often each point is stored', { '0,0': ['q', 'on'], '3,3': [1, 'sel'], '0,3': [3], '3,0': [2] })] },
      note: 'The task says that each copy is a point of its own. Each of the 3 copies at [0, 3] can go with each of the 2 copies at [3, 0]: 3 × 2 = 6. If one corner is missing, its count is 0, and so is the product.', panels: [plane('3 × 2 ways', { '0,0': ['q', 'on'], '3,3': [1, 'sel'], '0,3': [3, 'hit'], '3,0': [2, 'hit'] })] },
    { ask: { q: 'Now [3, 3] is added once more, so it is stored twice as well. How many ways are there now?', right: '12', wrong: ['6', '7'] },
      note: 'Both copies of [3, 3] can be the opposite corner. Our list holds every added point, copies too, so the loop meets [3, 3] twice and adds 6 each time. The list gives us p, and a map gives us the two counts.', panels: [plane('6 ways for each copy of [3, 3]', { '0,0': ['q', 'on'], '3,3': [2, 'sel'], '0,3': [3, 'hit'], '3,0': [2, 'hit'] })] },
  ],
  parts: [
    { name: 'Two stores', lines: [2, 5], what: 'A map with the count of each place, and a list of all added points.', why: 'The list is for trying opposite corners. The map answers "how many points are here?" at once.' },
    { name: 'Add a point', lines: [6, 10], what: 'Raise the count of its place by one, and put it into the list.', why: 'The key is a text like "3,0". Two arrays with the same numbers would be two different keys in a map.' },
    { name: 'Find opposite corners', lines: [11, 15], what: 'Go through all points. Skip a point if its two distances to the query are different, or if they are 0.', why: 'If the distances are equal, one test against 0 is enough: x === qx.' },
    { name: 'Look up the other two', lines: [16, 19], what: 'Read the counts of the two fixed corners and add their product.', why: 'Every copy of one goes with every copy of the other. A place without a point counts as 0.' },
    { name: 'Answer', lines: [20, 20], what: 'Return the sum over all opposite corners.', why: 'Each way has exactly one point opposite to the query, so it was added exactly once.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'When does the new point go into the list?', wrong: ['if (this.cnt.get(key) === 1) this.points.push(point);'], why: ['Now the list has no copies. If the opposite corner is stored twice, the loop meets it only once, and half of the ways are missing.'] },
      { line: 15, q: 'Which points do we skip?', wrong: ['if (Math.abs(x - qx) !== Math.abs(y - qy)) continue;', 'if (x - qx !== y - qy || x === qx) continue;'], why: ['If the query point is stored, it passes this test with distances 0 and 0. It is then counted as a square without area.', 'Without Math.abs, a corner up and to the left is lost: −2 and 2 are not equal, but the distances are.'] },
      { line: 18, q: 'How many ways does this opposite corner give?', wrong: ['total += c1 + c2;', 'if (c1 && c2) total++;'], why: ['With one corner missing, 1 + 0 still counts a way, but there is no square.', 'This counts the square once. With two copies of a corner there are two ways to pick the points.'] },
    ],
  },
  say: [
    'A square with straight sides is fixed by two opposite corners. The query is one of them.',
    'So I try every stored point as the opposite corner. It fits if it is equally far in x and in y, and not at distance 0.',
    'The other two corners are then known. I look up how often each was added, and multiply the two counts.',
    'The list keeps copies, so copies of the opposite corner are counted too.',
    'add is O(1). count is O(p) for p stored points, and the space is O(p).',
  ],
});
})();
