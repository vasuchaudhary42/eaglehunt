// Full lessons for js/problems/math-2.js: 9, 66, 67, 43, 190, 137.
(() => {
// A small table. Each row is [heading, values, colours]; a colour is one letter per cell, '.' for none.
const COL = { o: 'on', s: 'sel', h: 'hit', p: 'pre', b: 'bad', r: 'r2', x: 'out', n: 'none' };
const cells = (vals, cs = '') => [...vals].map((v, i) => ({ v: v === ' ' ? '' : v, c: COL[cs[i]] || '' }));
const tab = (label, ch, rows) => G(label, rows.map(r => cells(r[1], r[2])), { ch: ch ? [...ch] : undefined, rh: rows.map(r => r[0]) });
const row = (label, vals, cs = '', ptrs = []) => A(label, [...vals], { cls: i => COL[cs[i]] || '', ptrs });

// ---------------------------------------------------------------- 9
// The rounds of the loop: x gets shorter, half gets longer.
const rounds = (label, list) => tab(label, ['x', 'half'], list);

DSA.lesson(9, {
  hand: {
    preset: 2,
    ask: 'Does 1231 read the same from both sides?',
    why: 'The outer digits are 1 and 1, so that pair is fine. The inner digits are 2 and 3. They differ, so the answer is false.',
    wrong: [[true, 'The first and the last digit are equal, but that is only one pair. Each digit must match its partner on the other side.']],
  },
  ideas: [
    {
      name: 'Turn the text round', cx: ['O(d)', 'O(d)'],
      say: 'Make a text from x, turn it round and compare the two texts.',
      code: ['function isPalindrome(x) {', '  const text = String(x);', "  return text === text.split('').reverse().join('');", '}'],
      extra: 'It is right, also for a minus sign. But it builds texts and a list with all d digits, and the task asks us to try without a text.',
      learn: 'Reading from the right means taking digits from the end. Numbers can do that too.',
    },
    {
      name: 'Turn the whole number', cx: ['O(d)', 'O(1)'],
      say: 'Take the last digit off x, put it behind a second number, and repeat until x is empty. Then compare.',
      code: ['function isPalindrome(x) {', '  let back = 0;', '  while (x > 0) {', '    back = back * 10 + x % 10;', '    x = Math.floor(x / 10);', '  }', '  return x === back;', '}'],
      fails: { d: { x: 121 }, why: 'back is 121, as it should be. But x is 0 now, because we took all its digits. A saved copy of x repairs this, but in a language with 32-bit integers the full reverse may not fit.' },
      learn: 'If we stop in the middle, x still holds its front half, and the two halves can be compared.',
    },
  ],
  best: { name: 'Turn only half', cx: ['O(d)', 'O(1)'] },
  see: () => [
    { note: 'One round moves one digit. x % 10 reads the last digit of 1221, which is 1. Math.floor(x / 10) cuts it off, and 122 stays.', panels: [rounds('x = 1221 (example 2): one digit moves to half', [['start', [1221, 0]], ['round 1', [122, 1], 'oo']])] },
    { ask: { q: 'The next digit is 2, and half is 1. How do we get 12?', right: 'half * 10 + 2', wrong: ['2 * 10 + half', 'half + 2'] },
      note: 'Times 10 makes a free place at the end, and the 2 goes there. The digit that was last in x is first in half. So half is the back of x, read from the right.', panels: [rounds('the 2 goes behind the 1', [['start', [1221, 0]], ['round 1', [122, 1]], ['round 2', [12, 12], 'oo']])] },
    { ask: { q: 'Here we must stop. Nobody counted the digits. What can the loop look at to know this?', right: 'x is no longer bigger than half', wrong: ['x has no digits left', 'The digit that just moved was equal to the one before'] },
      note: 'A number with more digits is always bigger. So when x is no longer bigger, it has no more digits than half: at least half of them have moved. Both parts are 12, so 1221 is a palindrome.', panels: [rounds('x > half: 1221 > 0, then 122 > 1, then 12 > 12 is false', [['start', [1221, 0]], ['round 1', [122, 1]], ['stop', [12, 12], 'hh']])] },
    { ask: { q: 'Now 12321, with five digits. After two rounds x is 123 and half is 12. What happens to the middle digit 3?', right: 'It moves to half', wrong: ['It stays in x, and the loop stops', 'It is cut off and lost'], show: [rounds('12321 after two rounds', [['start', [12321, 0]], ['round 1', [1232, 1]], ['round 2', [123, 12], 'oo']])] },
      note: '123 > 12, so one more round runs. The middle digit has no partner, and now it is the last digit of half. Math.floor(123 / 10) drops it, and 12 is equal to 12.', panels: [rounds('an odd number of digits', [['round 2', [123, 12]], ['stop', [12, 123], 'oo'], ['drop 3', [12, 12], 'hh']])] },
    { note: 'What if x is still bigger in the middle, as in 1321? Then one round too many runs. That is safe: the halves 13 and 12 were different, so the answer is false. After the extra round, x has fewer digits than 123 and also fewer than 12. So no test can say true.', panels: [rounds('1321 goes one round too far', [['round 1', [132, 1]], ['round 2', [13, 12], 'oo'], ['stop', [1, 123], 'bb']])] },
    { ask: { q: 'Try 10. The loop ends with x = 0 and half = 1. Which two numbers does the test for an odd count compare?', right: '0 and 0', wrong: ['0 and 1', '1 and 1'], show: [rounds('10, round by round', [['start', [10, 0]], ['round 1', [1, 0]], ['stop', [0, 1], 'oo']])] },
      note: 'Math.floor(1 / 10) is 0, so the test would say true, and that is wrong. The 0 we moved first is lost, because half cannot show a 0 in front. No number except 0 itself starts with 0, so a number that ends in 0 gets false before the loop.', panels: [rounds('10 would pass by mistake', [['round 1', [1, 0]], ['stop', [0, 1]], ['drop 1', [0, 0], 'bb']])] },
  ],
  parts: [
    { name: 'Quick no', lines: [2, 2], what: 'Return false for a negative number, and for a number that ends in 0 but is not 0.', why: 'The minus sign stands only in front. And a last 0 has no partner, because no number starts with 0.' },
    { name: 'Start empty', lines: [3, 3], what: 'half has no digits yet, so it is 0.', why: 'It will collect the back digits in reversed order.' },
    { name: 'Move digits', lines: [4, 7], what: 'While x is bigger, move its last digit behind half.', why: 'x gets shorter and half gets longer, so they meet in the middle without counting.' },
    { name: 'Compare', lines: [8, 8], what: 'Compare x with half, and also with half without its last digit.', why: 'The first test is for an even count. The second is for an odd count, where half also holds the middle digit.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which numbers can we refuse at once?', wrong: ['if (x < 0) return false;', 'if (x < 0 || x % 10 === 0) return false;'], why: ['10 goes into the loop and comes out as x = 0, half = 1. The odd test then says true.', '0 ends in 0 as well, but it has one digit and is a palindrome.'] },
      { line: 4, q: 'How long do we move digits?', wrong: ['while (x > 0) {', 'while (x >= half) {'], why: ['This moves all digits. For 1221 x is then 0, and the front half is gone.', 'With 12 and 12 the halves are ready. One more round makes 1 and 122, so 1221 gives false.'] },
      { line: 5, q: 'How does the last digit of x get behind half?', wrong: ['half = half + x % 10;', 'half = x % 10 * 10 + half;'], why: ['This adds the digits up. From 1 and 2 it makes 3, not 12.', 'Now the new digit gets the higher place. For 1221 half is 10 after the first round, not 1.'] },
      { line: 8, q: 'When are the two halves equal?', wrong: ['return x === half;', 'return x === Math.floor(half / 10);'], why: ['With an odd count half has the middle digit too. 121 ends with 1 and 12.', 'With an even count there is no middle digit to drop. 1221 ends with 12 and 12.'] },
    ],
  },
  say: [
    'A palindrome has a back half that is the front half backwards. So I turn only the back half and compare.',
    'I take the last digit off x and put it behind half, as long as x is bigger than half. That stops at the middle.',
    'With an odd number of digits the middle one ends up in half, so I also compare with half divided by 10.',
    'Negative numbers are false, and so are numbers that end in 0, except 0 itself.',
    'It moves about half of the d digits: O(d) time and O(1) space.',
  ],
});

// ---------------------------------------------------------------- 66
const NUM = [1, 9, 2, 9, 9, 9, 9];
const pi = i => [{ n: 'i', i, c: 'p1' }];

DSA.lesson(66, {
  hand: {
    ask: 'The digits stand for 1929999. Which digits come out when you add 1?',
    why: 'The four 9s at the end turn into 0. The 2 becomes 3 and takes the carry. The 1 and the 9 in front of it stay.',
    wrong: [
      [[1, 9, 2, 9, 9, 9, 10], 'Each place holds one digit, from 0 to 9. A 10 must become 0, and 1 goes to the left.'],
      [[2, 0, 3, 0, 0, 0, 0], 'Here the 9 at index 1 also changed. But the carry never gets there: the 2 becomes 3 and sends nothing on.'],
    ],
  },
  ideas: [
    {
      name: 'Make one number', cx: ['O(n)', 'O(n)'],
      say: 'Join the digits into one number, add 1 and split the result into digits again.',
      code: ['function plusOne(digits) {', "  const n = Number(digits.join('')) + 1;", "  return String(n).split('').map(Number);", '}'],
      fails: { d: { digits: [9, 0, 0, 7, 1, 9, 9, 2, 5, 4, 7, 4, 0, 9, 9, 3] }, why: 'A JavaScript number holds only about 15 digits exactly. This input has 16, so its last digit is already changed when we read it. The input may have 100 digits.' },
      learn: 'Leave the digits in the array and add as on paper, from the last digit to the left.',
    },
  ],
  best: { name: 'Carry on the digits', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'We add 1 to the last digit, a 9. What do we write there?', right: '0, and 1 goes to the left', wrong: ['10, because 9 + 1 = 10', '9, and the digit before it grows by 1'], show: [row('i starts at the last digit', NUM, '......o', pi(6))] },
      note: '9 + 1 = 10. The place keeps the 0. The 1 is worth ten here, and that is 1 in the next place to the left. This 1 is the carry.', panels: [row('index 6 is done, the carry goes to index 5', [1, 9, 2, 9, 9, 9, 0], '.....op', pi(5))] },
    { note: 'At index 5 we have the same job again: add 1 to a digit. So one loop is enough, and i moves left. We only go on when there is a carry, so no variable is needed for it.', panels: [row('each 9 becomes 0', [1, 9, 2, 0, 0, 0, 0], '..opppp', pi(2))] },
    { ask: { q: 'Now the carry reaches the 2 at index 2. What does this mean for the 9 at index 1?', right: 'It stays 9', wrong: ['It becomes 0, like the other 9s', 'It becomes 0, and index 0 becomes 2'] },
      note: '2 + 1 = 3 is still one digit, so nothing is left to carry. All digits further left stay as they are, and we can return at once.', panels: [row('the carry stops at the 2', [1, 9, 3, 0, 0, 0, 0], '..hpppp', pi(2))] },
    { note: 'So there are only two kinds of digits. Any digit below 9 ends the work. Only a 9 passes the carry on.', panels: [tab('what adding 1 does to one digit', ['write', 'then'], [['0 to 8', ['digit + 1', 'return'], 'hh'], ['9', ['0', 'go left'], 'oo']])] },
    { ask: { q: 'What if no digit is below 9, as in [9, 9, 9]? What is in the array when the loop is over?', right: '[0, 0, 0]', wrong: ['[1, 0, 0]', '[1, 0, 0, 0]'] },
      note: 'Every 9 became 0, and i ran off the front. The carry is still there, but the array has no place for it.', panels: [row('[9, 9, 9] after the loop: a carry without a place', [0, 0, 0], 'ppp')] },
    { note: 'So we put a new 1 in front of all digits. The rest needs no work. The loop can only end this way when every digit was a 9, so all of them are 0 now.', panels: [row('999 + 1 = 1000', [1, 0, 0, 0], 'hppp')] },
  ],
  parts: [
    { name: 'From the back', lines: [2, 2], what: 'Walk from the last digit to the first.', why: 'We add 1 to the ones, and a carry only moves to the left.' },
    { name: 'A digit below 9', lines: [3, 6], what: 'Make it one bigger and return the array.', why: 'The result is one digit, so there is no carry and the left part does not change.' },
    { name: 'A 9', lines: [7, 7], what: 'Write 0. The loop then moves one place left.', why: 'Being in the next round means that there is a carry of 1.' },
    { name: 'All 9s', lines: [9, 10], what: 'Put a 1 in front and return.', why: 'We only get here when no digit stopped the carry.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which digit can take the 1 without a carry?', wrong: ['if (digits[i] <= 9) {'], why: ['This is true for a 9 too, so the array gets a 10 in one place.'] },
      { line: 5, q: 'The digit has grown by 1. What now?', wrong: ['continue;', 'break;'], why: ['The walk goes on and adds 1 to the next digits too, although the carry is used up.', 'This only leaves the loop. The code below still puts a 1 in front, so 123 gives 1124.'] },
      { line: 7, q: 'What do we write in the place of a 9?', wrong: ['digits[i] = 10;'], why: ['10 is two digits. The place keeps the 0, and the next round adds the 1.'] },
      { line: 9, q: 'All digits were 9. How do we finish?', wrong: ['digits[0] = 1;', 'digits.push(1);'], why: ['This writes over a 0 that we need: 99 gives 10, not 100.', 'push adds at the end. 99 gives 001, not 100.'] },
    ],
  },
  say: [
    'The number can have 100 digits, so I do not turn it into a number. I add on the digits, from the back.',
    'A digit below 9 grows by 1 and I return, because there is no carry any more.',
    'A 9 becomes 0, and the carry goes one place left.',
    'If the loop ends, every digit was a 9, so I put a 1 in front.',
    'That is O(n) time in the worst case and O(1) extra space.',
  ],
});

// ---------------------------------------------------------------- 67
const W5 = [16, 8, 4, 2, 1];
const add = (label, carry, out, ca = '', co = '', cd = '') => tab(label, W5, [['carry', carry, cd], ['a', ' 1011', ca], ['b', '  110', co], ['out', out[0], out[1]]]);

DSA.lesson(67, {
  hand: {
    ask: 'Add the binary numbers 1011 and 110. What is the sum in binary?',
    why: '1011 is 8 + 2 + 1 = 11, and 110 is 4 + 2 = 6. The sum is 17 = 16 + 1, written 10001.',
    wrong: [
      ['1121', 'A binary place holds only 0 or 1. The 2 must become 0, and 1 goes to the left.'],
      ['1101', 'The places with 1 + 1 became 0, but the 1 that goes to the left was forgotten.'],
      ['10111', 'Here the texts were lined up on the left. The last characters must stand under each other, because both are worth 1.'],
    ],
  },
  ideas: [
    {
      name: 'Turn texts into numbers', cx: ['O(m + n)', 'O(m + n)'],
      say: 'Let parseInt read both texts as binary, add the numbers and write the sum as binary.',
      code: ['function addBinary(a, b) {', '  const sum = parseInt(a, 2) + parseInt(b, 2);', '  return sum.toString(2);', '}'],
      fails: { d: { a: '1' + '0'.repeat(52) + '1', b: '1' }, why: 'The first text has 54 bits. A JavaScript number holds 53 bits exactly, so the last 1 is lost when we read it. The texts can have 10,000 bits.' },
      learn: 'Never hold the whole number. Hold one place at a time, and what it sends to the next place.',
    },
  ],
  best: { name: 'Add place by place', cx: ['O(max(m, n))', 'O(max(m, n))'] },
  see: () => [
    { note: 'On paper we put the last digits under each other. Only places with the same worth can be added. So i starts at the end of a, j at the end of b, and both walk left.', panels: [add('the number on top is the worth of the place', '     ', ['     '], '....o', '....o')] },
    { ask: { q: 'The last place is done: 1 + 0 = 1. In the next place we add 1 + 1. What do we write there?', right: '0, and carry 1', wrong: ['2, and carry 0', '1, and carry 1'] },
      note: 'Two 2s make one 4. So nothing stays in the place worth 2, and 1 goes to the place worth 4. In binary, two is written 10.', panels: [add('1 + 1 = 2', '  1  ', ['   01', '...op'], '...op', '...op', '..s..')] },
    { ask: { q: 'A place adds one bit of a, one bit of b and the carry. Which bits can go to the next place?', right: 'Only 0 or 1', wrong: ['0, 1 or 2', '0, 1, 2 or 3'] },
      note: 'The sum is at most 1 + 1 + 1 = 3, written 11. The right bit stays: that is sum % 2. The left bit is the carry: sum >> 1 pushes the bits one place right, so only the left one is left.', panels: [tab('all four sums', ['binary', 'stays', 'carry'], [['sum 0', ['00', 0, 0]], ['sum 1', ['01', 1, 0]], ['sum 2', ['10', 0, 1], '..s'], ['sum 3', ['11', 1, 1], '..s']])] },
    { ask: { q: 'The place worth 4 gives 0 + 1 + 1 = 2: write 0, carry 1. Now b has no digit left. What do we do in the place worth 8?', right: 'Add only the bit of a and the carry', wrong: ['Copy the rest of a in front of the result', 'Take the last bit of b again'] },
      note: 'A missing bit counts as 0. Copying the rest of a would forget the carry. Here 1 + 0 + 1 = 2, so we write 0 and carry 1 again.', panels: [add('b is used up, a is not', '1    ', [' 0001', '.oppp'], '.oppp', '..ppp', 's....')] },
    { ask: { q: 'Now a and b are both used up. What does the loop do next?', right: 'One more round', wrong: ['It stops, because all digits are added', 'It goes back and adds 1 to the last place'] },
      note: 'The carry is still 1, and it is worth 16. Without another round the result would be 0001. So the loop runs while a has a bit, or b has a bit, or there is a carry.', panels: [add('the last carry gets its own place', '     ', ['10001', 'hpppp'], '.pppp', '..ppp')] },
    { note: 'We find the last bit of the answer first. push puts it at the start of the array, so out is in the wrong order. For 11 + 1 it holds 0, 0, 1. One reverse at the end repairs this.', panels: [row('out for 11 + 1, as it was pushed', [0, 0, 1], 'ppp'), row('after reverse: 100', [1, 0, 0], 'hhh')] },
  ],
  parts: [
    { name: 'Start at the ends', lines: [2, 3], what: 'One index at the end of each text, no carry yet, and an empty result.', why: 'The last characters are both worth 1, also when the lengths differ.' },
    { name: 'Work left', lines: [4, 4], what: 'Go on while a bit is left in a or b, or a carry is left.', why: 'Each of the three can be the only one that is left.' },
    { name: 'Add one place', lines: [5, 7], what: 'Start with the carry and add the bits that exist. Each index moves left when it is used.', why: 'The two ifs treat a missing bit as 0.' },
    { name: 'Split the sum', lines: [8, 9], what: 'Write the right bit of the sum and carry the left bit.', why: 'The sum is at most 3, so two bits are enough.' },
    { name: 'Turn round', lines: [11, 11], what: 'Reverse the bits and join them into a text.', why: 'The bits were found from right to left.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is there still something to add?', wrong: ['while (i >= 0 || j >= 0) {', 'while (i >= 0 && j >= 0) {'], why: ['The last carry is never written: 1 + 1 gives 0, not 10.', 'This stops when the shorter text ends. The rest of the longer one is lost.'] },
      { line: 8, q: 'What stays in this place?', wrong: ['out.push(sum);', 'out.push(sum >> 1);'], why: ['The sum can be 2 or 3, and that is not a binary digit.', 'This is the bit that belongs to the next place on the left.'] },
      { line: 9, q: 'What goes to the next place?', wrong: ['carry = sum === 2 ? 1 : 0;', 'carry = sum;'], why: ['1 + 1 + 1 = 3 sends a 1 as well. Here it would be lost.', 'The next place is worth twice as much, so it gets only half of the sum, rounded down.'] },
      { line: 11, q: 'How do the bits become the answer?', wrong: ["return out.join('');"], why: ['The bit worth 1 was pushed first. Without the reverse, 11 + 1 gives 001.'] },
    ],
  },
  say: [
    'The texts can be very long, so I add bit by bit from the right, as on paper.',
    'In each place I add the two bits and the carry. A missing bit counts as 0.',
    'The sum is at most 3. I write sum modulo 2 and carry the half, rounded down.',
    'The loop also runs for a last carry. I push the bits and reverse once at the end.',
    'Time and space are O(max(m, n)): one step and one bit for each place.',
  ],
});

// ---------------------------------------------------------------- 43
const IDX = [0, 1, 2, 3, 4];
const facs = (i, j) => tab('the two digits we multiply', null, [['a', '123', '...'.slice(0, i) + 'o'], ['b', '45', '..'.slice(0, j) + 'o']]);

DSA.lesson(43, {
  hand: {
    ask: 'Multiply 123 by 45 on paper. What is the result?',
    why: '3 × 45 = 135, 20 × 45 = 900 and 100 × 45 = 4500. Together that is 5535.',
    wrong: [
      ['1107', 'This is 123 × 5 plus 123 × 4. But the 4 stands for 40, so its row must move one place to the left.'],
      ['05535', 'The digits are right, but the result must have no extra zero in front.'],
    ],
  },
  ideas: [
    {
      name: 'Turn texts into numbers', cx: ['O(m + n)', 'O(m + n)'],
      say: 'Turn both texts into numbers, multiply them and make a text again.',
      code: ['function multiply(a, b) {', '  return String(Number(a) * Number(b));', '}'],
      fails: { d: { a: '123456789', b: '987654321' }, why: 'The product has 18 digits. A JavaScript number holds only about 15 exactly, so the last digits come out wrong. The task forbids it too.' },
      learn: 'Multiply digit by digit, as on paper.',
    },
    {
      name: 'Keep all rows', cx: ['O(m × n)', 'O(m × n)'],
      say: 'Do what we do on paper. Write one row for each digit of a, with zeroes behind it, and add all rows at the end.',
      code: ['function multiply(a, b) {', "  if (a === '0' || b === '0') return '0';", '  const m = a.length, n = b.length, rows = [], out = [];', '  for (let i = m - 1; i >= 0; i--) {', '    const row = new Array(m - 1 - i).fill(0);   // lowest digit first', '    let carry = 0;', '    for (let j = n - 1; j >= 0; j--) {', '      const sum = Number(a[i]) * Number(b[j]) + carry;', '      row.push(sum % 10);', '      carry = Math.floor(sum / 10);', '    }', '    row.push(carry);', '    rows.push(row);', '  }', '  let carry = 0;', '  for (let p = 0; p < m + n; p++) {', '    let sum = carry;', '    for (const row of rows) sum += row[p] || 0;', '    out.push(sum % 10);', '    carry = Math.floor(sum / 10);', '  }', '  if (out[out.length - 1] === 0) out.pop();', "  return out.reverse().join('');", '}'],
      extra: 'It is right. But it stores a whole row for each digit of a, only to add the rows later.',
      learn: 'If we know the final place of each small product, we can add it there at once. Then one row is enough.',
    },
  ],
  best: { name: 'One shared result', cx: ['O(m × n)', 'O(m + n)'] },
  see: () => [
    { ask: { q: 'On paper, 123 × 45 has one row for each digit of 123. Why does the row of the 2 stand one place further left than the row of the 3?', right: 'The 2 stands for 20', wrong: ['Its product is a smaller number', 'It needs room for a carry'], show: [tab('the row of the 3', IDX, [['3 × 45', '  135']])] },
      note: '20 × 45 = 900. We write 90 and leave the last place empty. So the place of a digit decides the place of its row.', panels: [tab('the paper method; index on top', IDX, [['3 × 45', '  135'], ['2 × 45', '  90 ', '..oo.'], ['1 × 45', ' 45  '], ['sum', ' 5535', '.hhhh']])] },
    { ask: { q: 'Now take one small product: the 2 of 123 times the 4 of 45. Each of them has one digit behind it. How many places come behind the product 8?', right: 'Two', wrong: ['One', 'None'] },
      note: 'Call the index in 123 i, and the index in 45 j. Here i = 1 and j = 0. The product is really 20 × 40 = 800. Each digit brings its own zeroes, so the two counts are added: 1 + 1 = 2 places behind the 8.', panels: [facs(1, 0), row('the 8 has two places behind it', [' ', ' ', 8, ' ', ' '], '..opp')] },
    { ask: { q: 'The last digits, i = 2 and j = 1, have nothing behind them. Their product ends at index 4, the last one. Where does the product for i = 1 and j = 1 end?', right: 'At index 3', wrong: ['At index 2', 'At index 4'] },
      note: 'One step left in a or in b moves the product one step left. So i + j and the index go down together, and the index is always i + j + 1. The lowest line is our 2 × 4: index 1 + 0 + 1 = 2.', panels: [tab('where a small product ends', ['i', 'j', 'index'], [['3 × 5', [2, 1, 4], '..o'], ['2 × 5', [1, 1, 3], '..o'], ['3 × 4', [2, 0, 3], '..o'], ['2 × 4', [1, 0, 2], '..o']])] },
    { note: 'A small product can have two digits. In 3 × 5 = 15 the 5 stays at index 4, that is i + j + 1. The 1 goes one place left, to i + j = 3. So each pair of digits touches exactly two places.', panels: [facs(2, 1), row('15 goes to indexes 3 and 4', [0, 0, 0, 1, 5], '...so')] },
    { ask: { q: 'Next is 3 × 4 = 12, which ends at index 3. A 1 already stands there. Which digit is at index 3 after this step?', right: '3', wrong: ['2', '1'] },
      note: 'We first add what is there: 12 + 1 = 13. The 3 stays, and the 1 goes to index 2. The first row is ready: 3 × 45 = 135.', panels: [facs(2, 0), row('12 + 1 = 13', [0, 0, 1, 3, 5], '..so.')] },
    { ask: { q: 'Then 2 × 5 = 10 ends at index 3: 10 + 3 = 13. The 3 stays, and the 1 goes to index 2. What do we do with the 1 that stands there from the row before?', right: 'Add the carry to it', wrong: ['Write the carry over it', 'Move it one place to the left'] },
      note: 'The old 1 is a part of 135, so it must stay in the sum: 1 + 1 = 2. This is why the carry is added with += and never written with =.', panels: [facs(1, 1), row('index 2 grows from 1 to 2', [0, 0, 2, 3, 5], '..so.')] },
    { note: 'The other three products go the same way, and the array holds 05535. Three digits times two digits give five digits or four. So at most one zero stands in front, and we remove it.', panels: [row('all six products are added', [0, 5, 5, 3, 5], 'bhhhh')] },
  ],
  parts: [
    { name: 'Zero first', lines: [2, 2], what: 'If one number is 0, the answer is "0".', why: 'Otherwise the result would be a row of zeroes, and only one of them is removed at the end.' },
    { name: 'Room for the answer', lines: [3, 4], what: 'Make one array with m + n places, all 0.', why: 'The product never has more digits, and all rows are added into this one array.' },
    { name: 'Multiply two digits', lines: [5, 7], what: 'Take every pair of digits from the back. Add what already stands at i + j + 1.', why: 'Earlier products and carries may have left a value there.' },
    { name: 'Split the sum', lines: [8, 9], what: 'Keep the last digit at i + j + 1 and add the rest to i + j.', why: 'The place on the left is worth ten times as much, so it gets the tens.' },
    { name: 'Clean up', lines: [12, 13], what: 'Remove a zero in front and join the digits.', why: 'The first place stays empty when the product has only m + n − 1 digits.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How many places does the result need?', wrong: ['const res = new Array(m + n - 1).fill(0);'], why: ['The last digits meet at index m + n − 1. This array ends one place earlier, so that sum is not a number.'] },
      { line: 7, q: 'What do we add up for one pair of digits?', wrong: ['const sum = Number(a[i]) * Number(b[j]);', 'const sum = Number(a[i]) * Number(b[j]) + res[i + j];'], why: ['The value that already stands in the place is lost in the next line.', 'i + j is the place for the carry. The product ends one place further right.'] },
      { line: 8, q: 'What stays at the place of the product?', wrong: ['res[i + j + 1] += sum % 10;'], why: ['The old value is already a part of sum. This counts it a second time.'] },
      { line: 9, q: 'What happens to the tens?', wrong: ['res[i + j] = Math.floor(sum / 10);', 'res[i + j] += sum;'], why: ['Index i + j may hold a digit from an earlier row. This writes over it.', 'The last digit of sum stays on the right. Only the tens go to the left.'] },
    ],
  },
  say: [
    'The numbers are too long for a number type, so I multiply digit by digit, as on paper.',
    'The product of digit i and digit j ends at index i + j + 1, and its carry goes to i + j.',
    'So I need no rows. I add every small product into one array of m + n places.',
    'I treat 0 first, and at the end I remove one zero in front if there is one.',
    'Every pair of digits is used once: O(m × n) time and O(m + n) space.',
  ],
});

// ---------------------------------------------------------------- 190
// All 32 bits in four rows of 8. on: the places to colour, by the number of the place (0 is the last one).
const b32 = (label, n, on = {}) => { const s = n.toString(2).padStart(32, '0'); return G(label, [0, 1, 2, 3].map(r => [...s.slice(r * 8, r * 8 + 8)].map((v, k) => ({ v, c: COL[on[31 - r * 8 - k]] || '' })))); };
const RB = 3489660928, TOP = { 31: 'h', 30: 'h', 29: 'h', 28: 'h' };

DSA.lesson(190, {
  hand: {
    ask: '11 is 1011 in binary, with 28 zeroes in front. Turn all 32 bits round. Which number is it?',
    why: 'The bits 1101 now stand at the front, with 28 zeroes behind them. That is 13 × 2²⁸ = 3489660928.',
    wrong: [
      [13, 'Only the four bits 1011 were turned. The 28 zeroes in front take part too, and they end up behind.'],
      [-805306368, 'These are the right 32 bits, but the first one was read as a minus sign. The result is never negative.'],
    ],
  },
  ideas: [
    {
      name: 'Turn the text', cx: ['O(1)', 'O(1)'],
      say: 'Write n as a binary text, turn the text round and read it as a number again.',
      code: ['function reverseBits(n) {', "  const bits = n.toString(2).split('');", "  return parseInt(bits.reverse().join(''), 2);", '}'],
      fails: { d: { n: 11 }, why: 'toString(2) writes no zeroes in front, so only the four digits 1011 are turned. The answer is 13.' },
      learn: 'All 32 places take part, also the zeroes in front.',
    },
    {
      name: 'Text with 32 places', cx: ['O(1)', 'O(1)'],
      say: 'Fill the text with zeroes up to 32 characters first. Then turn it round.',
      code: ['function reverseBits(n) {', "  const bits = n.toString(2).padStart(32, '0').split('');", "  return parseInt(bits.reverse().join(''), 2);", '}'],
      but: 'builds texts to move bits',
      extra: 'It is right, and it is O(1) too, because the length is always 32. But it builds texts and a list of 32 characters only to move bits. The interviewer wants to see bit steps on the number itself.',
      learn: 'Reading a number from the back needs no text: take its last bit, 32 times.',
    },
  ],
  best: { name: 'Move the bits', cx: ['O(1)', 'O(1)'], tag: 'No text needed' },
  see: () => [
    { note: 'Here are the last four bits of n = 11. n & 1 keeps only the last bit: that is the bit we take. n >>> 1 pushes all bits one place right. The used bit falls out, and the next one is last.', panels: [tab('taking bits from the back', null, [['n', '1011', '...o'], ['n & 1', '0001', '...o'], ['n >>> 1', '0101', '...s']])] },
    { ask: { q: 'After one round res holds 1. The next bit we take is also 1. It must go behind the first one. Which step makes room for it?', right: 'res << 1', wrong: ['res >>> 1', 'res + 1'] },
      note: 'res << 1 pushes all bits one place left, and a 0 comes in at the end. Then | 1 writes the new bit into this free place. | gives 1 where at least one of the two bits is 1.', panels: [tab('push left, then drop the bit in', null, [['res', '0001', '...s'], ['res << 1', '0010', '..so'], ['| 1', '0011', '..so']])] },
    { ask: { q: 'After four rounds n is 0, and res ends in 1101. What do the other 28 rounds do?', right: 'They push 1101 up to the top', wrong: ['Nothing, because n has no 1 left', 'They turn 1101 back into 1011'], show: [tab('after four rounds', null, [['n', '0000'], ['res', '1101', 'ssss']])] },
      note: 'Each round drops in a 0 and pushes 1101 one place further. These 28 zeroes are the zeroes from the front of n. So the loop counts to 32 and does not ask if n is 0.', panels: [b32('res after 32 rounds, 8 bits in a row', RB, TOP)] },
    { ask: { q: 'Is every bit in its right place? The bit taken in round i = 3 drops in at the last place. How many rounds are left to push it?', right: '28', wrong: ['29', '32'] },
      note: 'After round 3 come the rounds 4 to 31. So this bit ends at place 28, counted from the right with 0. The first bit gets the most pushes and ends on top. The last one gets none. That is the reversed order.', panels: [tab('how far a bit travels', ['from', 'pushes', 'to'], [['i = 0', [0, 31, 31], '..h'], ['i = 1', [1, 30, 30], '..h'], ['i = 3', [3, 28, 28], '..h'], ['i = 31', [31, 0, 0], '..h']])] },
    { ask: { q: 'The bits of res are right now, and the top bit is 1. What does JavaScript show if we return res?', right: 'A negative number', wrong: ['3489660928', '13'] },
      note: 'After << and |, JavaScript reads the 32 bits as a number with a sign. Then the top place is worth −2³¹, not +2³¹. The other bits are read as usual.', panels: [tab('two ways to read 1101 and 28 zeroes', ['top place', 'number'], [['sign', ['−2³¹', '−805306368'], 'bb'], ['no sign', ['+2³¹', '3489660928'], 'hh']])] },
    { note: 'res >>> 0 pushes the bits by 0 places, so no bit changes. But the result of >>> is always read without a sign. This is the last step, after all rounds.', panels: [b32('the same bits, read as 3489660928', RB, TOP)] },
  ],
  parts: [
    { name: 'Empty result', lines: [2, 2], what: 'Start with 32 zeroes in res.', why: 'The taken bits come in from the right.' },
    { name: 'Move one bit', lines: [3, 4], what: 'Do this 32 times: push res one place left and drop in the last bit of n.', why: 'A bit that came in earlier is pushed more often, so it ends further left.' },
    { name: 'Next bit', lines: [5, 5], what: 'Push n one place right.', why: 'The bit that was used falls out, and n & 1 can read the next one.' },
    { name: 'Read without a sign', lines: [7, 7], what: 'Return res >>> 0.', why: 'If the top bit is 1, JavaScript would show res as a negative number.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How often do we move a bit?', wrong: ['while (n !== 0) {', 'for (let i = 0; i < 31; i++) {'], why: ['For 11 this stops after four rounds and gives 13. The bits still need 28 pushes to reach the top.', 'One round is missing. Every bit ends one place too low, and the top bit of n is never read.'] },
      { line: 4, q: 'How does the last bit of n get into res?', wrong: ['res = (res | (n & 1)) << 1;', 'res = (res >>> 1) | (n & 1);'], why: ['This pushes after the bit is in. All bits end one place too high, and the first one falls out.', 'This pushes the bits we collected out on the right, so only the newest bit is left.'] },
      { line: 7, q: 'What do we return?', wrong: ['return res;', 'return Math.abs(res);'], why: ['For 11 this is −805306368, because the top bit is read as a sign.', 'Removing the minus gives 805306368. That number has other bits. We need the same bits, read without a sign.'] },
    ],
  },
  say: [
    'I take bits from the right end of n and push them into the result from the right.',
    'Each round moves the result one place left, so the first bit I take ends on top.',
    'I always do 32 rounds, because the zeroes in front of n take part too.',
    'In JavaScript bit steps give a number with a sign, so I return the result with >>> 0.',
    'The work is the same for every n: O(1) time and O(1) space.',
  ],
});

// ---------------------------------------------------------------- 137
const P3 = [2, 1, 0];

DSA.lesson(137, {
  hand: {
    ask: 'Which number appears only once in [5, 1, 5, 6, 1, 5, 1]?',
    why: '5 appears three times and 1 appears three times. 6 appears once.',
    wrong: [
      [5, '5 appears three times. We look for the value that has no copies, not for the most common one.'],
      [2, 'This is the XOR of all numbers, a trick for numbers that come in pairs. Of three equal numbers, one is left.'],
    ],
  },
  ideas: [
    {
      name: 'XOR everything', cx: ['O(n)', 'O(1)'],
      say: 'XOR, written ^, gives 0 for two equal numbers, and x ^ 0 is x. The order does not matter. So with pairs, XOR of all numbers leaves the single one, as in problem 136. Try the same here.',
      code: ['function singleNumber(nums) {', '  let ans = 0;', '  for (const x of nums) ans ^= x;', '  return ans;', '}'],
      fails: { d: { nums: [5, 1, 5, 6, 1, 5, 1] }, why: 'Two equal numbers cancel, but the third one stays. So we get 5 ^ 1 ^ 6 = 2, and that is not even in the list.' },
      learn: 'XOR can only tell odd from even. For triples we have to count to three.',
    },
    {
      name: 'Count each value', cx: ['O(n)', 'O(n)'],
      say: 'Count in a map how often each value appears. Then return the value with count 1.',
      code: ['function singleNumber(nums) {', '  const count = new Map();', '  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);', '  for (const [x, c] of count) if (c === 1) return x;', '}'],
      extra: 'It is right and fast. But it needs one counter for each different value, and the task allows only O(1) extra memory.',
      learn: 'Count something of which there are only a few. A number has just 32 bit places.',
    },
  ],
  best: { name: 'Count each bit place', cx: ['O(n)', 'O(1)'], tag: 'Least memory' },
  see: () => [
    { ask: { q: 'We count the ones in each bit place. Three times the same number: which counts are possible in one place?', right: '0 or 3', wrong: ['1 or 2', '0, 1, 2 or 3'], show: [tab('three times 5; the number of the place on top', P3, [['5', '101'], ['5', '101'], ['5', '101']])] },
      note: 'Equal numbers have equal bits. So a place has a 1 in all three of them, or in none of them.', panels: [tab('a triple counts 0 or 3', P3, [['5', '101'], ['5', '101'], ['5', '101'], ['count', '303', 'sss']])] },
    { note: 'A second triple also adds 0 or 3 to each count. So with triples alone, every count can be divided by 3, however many triples there are.', panels: [tab('two triples', P3, [['5, 5, 5', '303'], ['1, 1, 1', '003'], ['count', '306', 'sss']])] },
    { ask: { q: 'Now the single number 6 comes in, with the bits 110. What happens to the counts in places 2 and 1?', right: 'Divided by 3, they leave a rest of 1', wrong: ['They can be divided by 3 again', 'They are both exactly 1 now'] },
      note: 'The counts are 4, 1 and 6. The rest after dividing by 3 is 1, 1 and 0. The triples leave no rest, so the rest is exactly the bits of 6.', panels: [tab('the rest is the single number', P3, [['5, 5, 5', '303'], ['1, 1, 1', '003'], ['6', '110', 'oo.'], ['count', '416', 'sss'], ['count % 3', '110', 'hhh']])] },
    { ask: { q: 'In the real input the copies are mixed. What must we do before we count?', right: 'Nothing', wrong: ['Sort, so that copies stand together', 'Find out which numbers form a triple'] },
      note: 'A sum does not depend on the order. We never need to know who belongs to whom. For one place b we walk over all numbers and add their bits. Then we take the next place.', panels: [tab('b = 2: four numbers have a 1 here', P3, [['5', '101', 'o..'], ['1', '001', 'o..'], ['5', '101', 'o..'], ['6', '110', 'o..'], ['1', '001', 'o..'], ['5', '101', 'o..'], ['1', '001', 'o..'], ['count', '4  ', 's..']])] },
    { note: 'How does the code read one place? x >> b pushes the bits b places to the right, so place b becomes the last one. Then & 1 keeps only this last bit. For x = 6 and b = 1 we get 1.', panels: [tab('reading place 1 of 6', P3, [['x', '110', '.o.'], ['x >> 1', '011', '..o'], ['& 1', '001', '..o']])] },
    { note: 'Writing goes the other way. 1 << b is a single 1, pushed to place b. ans |= 1 << b puts it into the answer, and the other bits of ans stay. We do this only when the rest is 1.', panels: [tab('ans grows bit by bit', P3, [['b = 0', '000', '..p'], ['b = 1', '010', '.h.'], ['b = 2', '110', 'h..']])] },
    { ask: { q: 'In example 3, [−3, 4, 4, 4], the answer is −3. It has a 1 in each place from 31 down to 2. What comes out if we leave out place 31?', right: 'A big positive number', wrong: ['3, because only the sign is lost', '−3, because place 31 is never used'], show: [tab('the bits of −3; dots stand for more ones', [31, 30, '…', 2, 1, 0], [['−3', '11…101', 'o.....']])] },
      note: 'Place 31 is worth −2³¹. Without it, the other ones add up to 2147483645. So we count all 32 places, and the negative number comes out right without extra code.', panels: [tab('all 32 places are counted', [31, 30, '…', 2, 1, 0], [['−3', '11…101'], ['4, 4, 4', '00…300'], ['count', '11…401', 'ssssss'], ['count % 3', '11…101', 'hhhhhh']])] },
  ],
  parts: [
    { name: 'One place at a time', lines: [2, 3], what: 'Start with an empty answer and go through the 32 places.', why: 'The number of places is fixed, so the memory does not grow with the input.' },
    { name: 'Count the ones', lines: [4, 5], what: 'Count how many numbers have a 1 at place b.', why: 'The count starts at 0 again for each place, because the places do not depend on each other.' },
    { name: 'Write the bit', lines: [6, 6], what: 'If the rest after dividing by 3 is 1, put a 1 at place b of the answer.', why: 'Triples leave no rest, so this 1 can only come from the single number.' },
    { name: 'Answer', lines: [8, 8], what: 'Return ans.', why: 'All its bits are known now, and with place 31 also its sign.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What does the outer loop walk over?', wrong: ['for (let b = 0; b < nums.length; b++) {', 'for (let b = 0; b < 31; b++) {'], why: ['b is a bit place, not an index of nums. With one number, only one place would be read.', 'Place 31 holds the sign. Without it −3 comes out as 2147483645.'] },
      { line: 5, q: 'What does one number add to the count?', wrong: ['for (const x of nums) count += x >> b;', 'for (const x of nums) count += x & (1 << b);'], why: ['After the push, all higher bits are still there. They are added too.', 'This adds the worth of the place, not 1. At place 1 a single bit adds 2, so the rest is 2.'] },
      { line: 6, q: 'When does the single number have a 1 here?', wrong: ['if (count === 1) ans |= 1 << b;', 'if (count % 2 === 1) ans |= 1 << b;'], why: ['A triple can have a 1 in the same place. Then the count is 4 or more.', 'This is the rule for pairs. A triple alone gives 3, which is odd, so its bits get into the answer.'] },
    ],
  },
  say: [
    'With pairs I would use XOR, but of three equal numbers one is left.',
    'A map with counts works, but it needs O(n) memory.',
    'So I count the ones in each bit place. Triples add 0 or 3, so the count modulo 3 is the bit of the single number.',
    'I do this for all 32 places, also the sign place, so negative numbers work.',
    'That is 32 passes, so O(n) time, and O(1) space.',
  ],
});
})();
