// Bit manipulation and math, part 3: adding with XOR and AND, bit columns, counting factors, the circle game,
// a cycle of numbers, and a class that counts squares.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/math-3.js
(() => {
// The lowest w bits of x as a list of '0' and '1'. Negative numbers show their two's complement bits.
const bin = (x, w) => (x >>> 0).toString(2).padStart(32, '0').slice(-w).split('');
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, none equal to the right one, never empty.
const others = (right, list, spare) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : [String(spare)]; };
// "1² + 9²" for 19.
const squares = x => String(x).split('').map(c => c + '²').join(' + ');
const digitSquareSum = x => String(x).split('').reduce((t, c) => t + Number(c) * Number(c), 0);

DSA.problem({
  num: 371,
  full: {
    text: [
      'You get two whole numbers, a and b. Return their sum.',
      'You may not use the operators + and − anywhere in your code, and also not their short forms such as ++ and −=. Do not use a built-in function that adds for you.',
      'Both numbers can be negative, zero or positive. They and their sum always fit into 32 bits.',
    ],
    input: [['a', 'number', 'the first whole number'], ['b', 'number', 'the second whole number']],
    output: ['number', 'the sum of a and b'],
    limits: ['−1000 ≤ a, b ≤ 1000'],
    fits: d => [d.a, d.b].every(v => Number.isInteger(v) && Math.abs(v) <= 1000),
    notes: [
      '5 + 3 = 8. In bits this is 101 + 011 = 1000, so the result needs one more bit than the inputs.',
      '9 + 7 = 16. In bits this is 1001 + 0111 = 10000. The carry from the last column runs through all four columns.',
      '6 + (−2) = 4. b is negative, so the result is smaller than a.',
    ],
  },
  ask: 'Add two integers without using the + or − operators. Both numbers can be negative.',
  signals: ['Arithmetic is asked for, but the usual operators are forbidden.', 'Adding in binary has two parts: the digit of each column and the carry.'],
  hints: ['Add 5 and 3 in binary on paper. In each column you write a digit and sometimes carry a 1. Which bit operations give these two things?', 'XOR gives the digit of every column when carries are ignored. AND finds the columns where both bits are 1, and each of those sends a carry one place to the left.', 'Compute the carry as AND shifted left by one. Replace a by a XOR b and b by the carry. Repeat until the carry is 0.'],
  idea: 'In one bit column, 1 + 1 writes 0 and sends a 1 to the next column. In all other cases the digit is a XOR b, and nothing is carried. So a + b equals a XOR b plus the carries, which are a AND b shifted left by one. Replacing the pair by these two numbers keeps the sum. Each round adds at least one more 0 at the right end of b, so after at most 32 rounds b is 0.',
  steps: ['While b is not 0:', 'Compute carry = (a & b) << 1.', 'Set a = a ^ b, the sum without carries.', 'Set b = carry, the part still to add.', 'Return a.'],
  key: 'XOR adds without carry. AND shows where the carries are.',
  recap: ['Find the carries: a AND b, moved one place left.', 'Add without carries: a XOR b.', 'Repeat with these two numbers: until there is no carry left.'],
  cx: 'O(1) time: at most 32 rounds for 32-bit numbers. O(1) space: only the carry is stored besides a and b.',
  traps: ['Changing a before the carry is computed. For 3 + 1, a becomes 2 first. Then (2 & 1) << 1 is 0, so the result is 2, not 4.', 'Forgetting the shift. A carry belongs to the next column on the left. Without the shift, 2 + 3 gives 3.', 'Using the same code in Python. Integers have no fixed width there, so for −1 + 1 the carry grows and the loop never ends. A 32-bit mask is needed.'],
  follow: 'Subtraction: add a and the negative of b. The negative of b is ~b + 1, and that + 1 can use the same function.',
  fn: 'getSum',
  code: [
    'function getSum(a, b) {',
    '  while (b !== 0) {',
    '    const carry = (a & b) << 1;   // columns where both bits are 1 send a carry left',
    '    a = a ^ b;                    // the sum of each column without the carry',
    '    b = carry;                    // the carry still has to be added',
    '  }',
    '  return a;',
    '}',
  ],
  call: (f, d) => f(d.a, d.b),
  presets: [{ a: 5, b: 3 }, { a: 9, b: 7 }, { a: 6, b: -2 }],
  gen: () => ({ a: Math.floor(Math.random() * 31) - 12, b: Math.floor(Math.random() * 31) - 12 }),
  tests: [[{ a: 1, b: 2 }, 3], [{ a: 2, b: 3 }, 5], [{ a: 0, b: 0 }, 0], [{ a: -1, b: 1 }, 0], [{ a: -5, b: -7 }, -12], [{ a: -1, b: -1 }, -2], [{ a: -12, b: 5 }, -7], [{ a: 1000, b: -1000 }, 0], [{ a: 7, b: 0 }, 7]],
  // Slow and independent: count up or down one unit at a time.
  brute: d => { let t = d.a; for (let i = 0; i < Math.abs(d.b); i++) t = d.b > 0 ? t + 1 : t - 1; return t; },
  run(d) {
    let a = d.a, b = d.b, round = 0, skipped = 0; const F = [], s = rec(F), W = 8;
    const ch = Array.from({ length: W }, (_, k) => String(W - 1 - k));
    const show = (carry, both) => { const rows = [bin(a, W), bin(b, W)], rh = ['a', 'b']; if (carry !== null) { rows.push(bin(carry, W)); rh.push('carry'); } const ba = bin(a, W), bb = bin(b, W); return [G('the lowest 8 bits (bit number on top)', rows.map((r, ri) => r.map((v, k) => ({ v, c: both && ri < 2 && ba[k] === '1' && bb[k] === '1' ? 'on' : ri === 2 && v === '1' ? 'sel' : '' }))), { rh, ch })]; };
    const neg = d.a < 0 || d.b < 0;
    s(2, `a = ${a} and b = ${b}. b is the part that still has to be added. ${b !== 0 ? 'It is not 0, so the loop runs.' : 'It is already 0, so the loop does not run.'}${neg ? ' A negative number is stored in two\'s complement, so its high bits are all 1.' : ''}`, show(null, false), [['a', a], ['b', b]]);
    while (b !== 0) {
      round++;
      const carry = (a & b) << 1, quiet = round > 6;
      if (!quiet) {
        const ask = round <= 2 ? { ask: { q: `a = ${a} and b = ${b}, so a & b = ${a & b}. What is the carry, (a & b) << 1?`, right: String(carry), wrong: others(carry, [a & b, a ^ b, a | b], carry + 1) } } : {};
        s(3, carry === 0 ? `No column has a 1 in both a and b, so a & b = 0 and the carry is 0.` : `a & b = ${a & b}: these columns have a 1 in both numbers. Each sends a carry one place left, so carry = ${carry}.`, show(carry, true), [['a', a], ['b', b], ['carry', carry]], ask);
      } else skipped++;
      const sum = a ^ b;
      a = sum; b = carry;
      if (!quiet) s(5, `a = a ^ b = ${a}: the sum of each column without carries. b = carry = ${b}.${b === 0 ? ' Nothing is left to add.' : ' a + b is still ' + (d.a + d.b) + ', the sum we want.'}`, show(null, false), [['a', a], ['b', b]]);
    }
    if (skipped) s(5, `The carry kept moving left through the higher bits for ${plural(skipped, 'more round')}. Then it fell off the top bit, so b = 0 and a = ${a}.`, show(null, false), [['a', a], ['b', b]]);
    s(7, `b is 0, so a holds the whole sum: ${d.a} + ${d.b < 0 ? '(' + d.b + ')' : d.b} = ${a}.`, show(null, false), [['a', a]], { end: true });
    F.res = a; return F;
  },
});

DSA.problem({
  num: 1318,
  full: {
    text: [
      'You get three whole numbers a, b and c. Think of them as rows of binary digits (bits), with as many zeroes in front as you need.',
      'One flip changes a single bit of a or a single bit of b: a 0 becomes 1, or a 1 becomes 0. You may not change c.',
      'a OR b is the number that has a 1 in every place where a or b or both have a 1. Return the smallest number of flips after which a OR b is equal to c. If it is equal from the start, return 0.',
    ],
    input: [['a', 'number', 'the first number; its bits can be flipped'], ['b', 'number', 'the second number; its bits can be flipped'], ['c', 'number', 'the result that a OR b must have']],
    output: ['number', 'the smallest number of flips'],
    limits: ['0 ≤ a, b, c ≤ 10⁹'],
    fits: d => [d.a, d.b, d.c].every(v => Number.isInteger(v) && v >= 0 && v <= 1e9),
    notes: [
      'In binary a is 010, b is 110 and c must be 101. The middle bit is 1 in both a and b and must go: 2 flips. The last bit is 0 in both and must be 1: 1 flip.',
      'In binary a is 100 and b is 010, so a OR b is 110. c is 111, so only the last bit is missing: 1 flip.',
      'In binary a is 1101, b is 1011 and c is 0010. All bits outside the third place must become 0. That is 2 flips in a and 1 in b for the left two places, and 2 flips for the last place.',
    ],
  },
  ask: 'You get three numbers a, b and c, none of them negative. One flip changes one bit of a or of b. Return the smallest number of flips that makes a OR b equal to c.',
  signals: ['The rule is about OR, and OR works on each bit column alone.', 'A flip changes one bit, so the cost can be counted column by column.'],
  hints: ['Does a flip in one bit column change the OR result in any other column?', 'No. So look at one column at a time: one bit of a, one of b and the bit c wants. There are only a few cases.', 'If c wants 1, you need one flip only when both bits are 0. If c wants 0, every 1 in a or b costs one flip. Read the lowest bits, then shift all three right.'],
  idea: 'OR never mixes columns, so the columns are separate small problems and their costs add up. In one column, a wanted 1 needs any single 1. A wanted 0 needs both bits to be 0, so each 1 there must be flipped.',
  steps: ['Set flips = 0.', 'While a, b or c still has a 1 bit: read the lowest bit of each.', 'If the bit of c is 1 and both other bits are 0, add 1.', 'If the bit of c is 0, add the bit of a plus the bit of b.', 'Shift a, b and c right by one.'],
  key: 'Look at each bit place alone and count the flips it needs.',
  recap: ['Read the last bit of a, b and c: c is the wanted result.', 'Wanted is 1: if both bits are 0, one flip is needed.', 'Wanted is 0: every 1 must be flipped, so this can be two flips.', 'Shift all three numbers right: repeat until all are 0.'],
  cx: 'O(number of bits) time: one round for each bit column, at most 30 here. O(1) space: only the count of flips.',
  traps: ['Adding only 1 when c wants 0 and both a and b have a 1. Both must be flipped, so that column costs 2.', 'Stopping when c becomes 0. Higher 1 bits left in a or b still have to be flipped to 0.', 'Adding a flip when c wants 1 and both bits are already 1. Nothing is needed there.'],
  follow: 'A one-line version: count the 1 bits of (a | b) ^ c, plus the 1 bits of a & b & ~c. The second part is the columns that cost 2.',
  fn: 'minFlips',
  code: [
    'function minFlips(a, b, c) {',
    '  let flips = 0;',
    '  while (a > 0 || b > 0 || c > 0) {',
    '    const x = a & 1, y = b & 1, z = c & 1;   // the lowest bit of each number',
    '    if (z === 1) {',
    '      if (x === 0 && y === 0) flips++;       // c wants a 1: one flip gives it',
    '    } else {',
    '      flips += x + y;                        // c wants a 0: every 1 must go',
    '    }',
    '    a >>= 1; b >>= 1; c >>= 1;               // move to the next column',
    '  }',
    '  return flips;',
    '}',
  ],
  call: (f, d) => f(d.a, d.b, d.c),
  presets: [{ a: 2, b: 6, c: 5 }, { a: 4, b: 2, c: 7 }, { a: 13, b: 11, c: 2 }],
  gen: () => ({ a: Math.floor(Math.random() * 32), b: Math.floor(Math.random() * 32), c: Math.floor(Math.random() * 32) }),
  tests: [[{ a: 2, b: 6, c: 5 }, 3], [{ a: 4, b: 2, c: 7 }, 1], [{ a: 1, b: 2, c: 3 }, 0], [{ a: 1, b: 1, c: 1 }, 0], [{ a: 7, b: 7, c: 0 }, 6], [{ a: 1, b: 1, c: 8 }, 3], [{ a: 0, b: 0, c: 0 }, 0]],
  // Slow and independent: try every pair of new values whose OR is c and count the changed bits.
  brute: d => { const ones = v => v.toString(2).split('').filter(ch => ch === '1').length; let lim = 1; while (lim <= Math.max(d.a, d.b, d.c)) lim *= 2; let best = Infinity; for (let p = 0; p < lim; p++) for (let q = 0; q < lim; q++) if ((p | q) === d.c) best = Math.min(best, ones(p ^ d.a) + ones(q ^ d.b)); return best; },
  run(d) {
    let a = d.a, b = d.b, c = d.c, flips = 0, k = 0; const F = [], s = rec(F), cost = [];
    const W = Math.max(1, Math.max(d.a, d.b, d.c).toString(2).length), col = bit => W - 1 - bit;
    const ch = Array.from({ length: W }, (_, i) => 'bit ' + (W - 1 - i));
    const show = cur => [G('one column per bit, lowest bit on the right', [bin(d.a, W), bin(d.b, W), bin(d.c, W)].map(r => r.map((v, i) => ({ v, c: i === col(cur) ? 'on' : i > col(cur) && cur >= 0 ? 'pre' : '' }))).concat([Array.from({ length: W }, (_, i) => ({ v: cost[W - 1 - i] === undefined ? '' : cost[W - 1 - i], c: cost[W - 1 - i] ? 'bad' : cost[W - 1 - i] === 0 ? 'hit' : '' }))]), { rh: ['a', 'b', 'c wants', 'flips'], ch })];
    s(2, `flips = 0. OR works on each bit column alone, so each column of a = ${a}, b = ${b} and c = ${c} is judged alone.`, show(-1), [['flips', flips]]);
    while (a > 0 || b > 0 || c > 0) {
      const x = a & 1, y = b & 1, z = c & 1, need = z === 1 ? (x === 0 && y === 0 ? 1 : 0) : x + y;
      s(4, `Bit ${k}: a has ${x}, b has ${y}, and c wants ${z}.`, show(k), [['x', x], ['y', y], ['z', z], ['flips', flips]], { ask: { q: `Bit ${k}: a has ${x}, b has ${y}, and c wants ${z}. How many flips does this column need?`, right: String(need), wrong: [0, 1, 2].filter(v => v !== need).map(String) } });
      cost[k] = need;
      if (z === 1) {
        if (x === 0 && y === 0) { flips++; s(6, `c wants a 1 but both bits are 0. Flip one of them: flips = ${flips}.`, show(k), [['x', x], ['y', y], ['z', z], ['flips', flips]]); }
        else s(6, `c wants a 1 and ${x && y ? 'both a and b have' : x ? 'a already has' : 'b already has'} one. The OR is already 1, so no flip.`, show(k), [['x', x], ['y', y], ['z', z], ['flips', flips]]);
      } else {
        flips += x + y;
        s(8, x + y === 0 ? `c wants a 0 and both bits are 0. Nothing to flip: flips stays ${flips}.` : `c wants a 0, so every 1 must be flipped. Add ${x} + ${y} = ${x + y}: flips = ${flips}.`, show(k), [['x', x], ['y', y], ['z', z], ['flips', flips]]);
      }
      a >>= 1; b >>= 1; c >>= 1; k++;
      const more = a > 0 || b > 0 || c > 0;
      s(10, `Shift all three right: a = ${a}, b = ${b}, c = ${c}. ${more ? 'A 1 bit is still left, so go on with bit ' + k + '.' : 'All three are 0, so the loop stops.'}`, show(more ? k : W), [['a', a], ['b', b], ['c', c], ['flips', flips]]);
    }
    s(12, `The smallest number of flips is ${flips}.`, show(W), [['flips', flips]], { end: true });
    F.res = flips; return F;
  },
});

DSA.problem({
  num: 172,
  full: {
    text: [
      'You get a whole number n. The factorial n! is the product of all whole numbers from 1 to n. For example, 5! = 1 × 2 × 3 × 4 × 5 = 120. By rule, 0! is 1.',
      'Return how many zeroes stand at the end of n!, counted from the right until the first digit that is not 0. Zeroes in the middle of the number do not count.',
      'n! gets far too large for a normal number type. Try to find an answer that is faster than O(n).',
    ],
    input: [['n', 'number', 'the number whose factorial is meant']],
    output: ['number', 'how many zeroes stand at the end of n!'],
    limits: ['0 ≤ n ≤ 10⁴'],
    fits: d => Number.isInteger(d.n) && d.n >= 0 && d.n <= 1e4,
    notes: [
      '130! has 220 digits. The last 32 of them are zeroes, and the digit before them is a 6.',
      '30! = 265252859812191058636308480000000. The last 7 digits are zeroes.',
      '4! = 1 × 2 × 3 × 4 = 24. The last digit is not 0, so the answer is 0.',
    ],
  },
  ask: 'Return how many zeroes stand at the end of n factorial, the product 1 × 2 × … × n. Do not compute the huge product.',
  signals: ['The product is far too large to build, so a number fact must replace it.', 'A zero at the end means a factor of 10, and 10 is 2 times 5.'],
  hints: ['What must a number be divisible by to end in a zero? Break that divisor into primes.', 'Each zero needs one factor 2 and one factor 5. Factors of 2 are everywhere, so the factors of 5 decide the answer.', 'Count the multiples of 5 up to n. Then the multiples of 25, because they hold a second 5. Then 125, and so on. Add the counts.'],
  idea: 'Every zero at the end is one pair of 2 and 5. Every second number brings a 2 and only every fifth brings a 5, so the 2s never run out and the answer is the number of 5s. A multiple of 25 has a second 5, a multiple of 125 a third, so the multiples of 25, 125 and so on are counted again. Every fifth multiple of 5 is a multiple of 25, so dividing the last count by 5 gives the next one.',
  steps: ['Set count = 0.', 'While n is at least 5: divide n by 5 and round down.', 'Add the new n to count. It is the number of multiples of the next power of 5.', 'Return count.'],
  key: 'Each zero at the end needs a 5. So count the fives.',
  recap: ['Divide n by 5, rounded down: this counts the multiples of 5.', 'Divide again and again: multiples of 25 have one more 5, multiples of 125 one more.', 'Add up all results: that is the answer.'],
  cx: 'O(log n) time: each round makes n five times smaller. O(1) space: only the count.',
  traps: ['Returning only n / 5 rounded down. That misses the second 5 in 25, 50, 75 and the third in 125.', 'Building the factorial and counting zeroes. A 64-bit integer overflows after 20!, and a JavaScript number soon loses exact digits.', 'Multiplying a power of 5 upward (5, 25, 125 …) with 32-bit integers. That is safe for n up to 10⁴. When n is close to 2³¹, the power overflows before it passes n. Dividing n down never overflows.'],
  follow: 'The reverse question (793) asks how many n give exactly k zeroes. The answer is 5 or 0. The count is the same for five values of n in a row, and at a multiple of 25 it jumps over some k. The count never goes down, so a binary search on n finds out if k is reached.',
  fn: 'trailingZeroes',
  code: [
    'function trailingZeroes(n) {',
    '  let count = 0;',
    '  while (n >= 5) {',
    '    n = Math.floor(n / 5);   // how many multiples of 5, then of 25, then of 125 …',
    '    count += n;              // each of them gives one more factor 5',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.n),
  presets: [{ n: 130 }, { n: 30 }, { n: 4 }],
  gen: () => ({ n: Math.floor(Math.random() * 61) }),
  tests: [[{ n: 3 }, 0], [{ n: 5 }, 1], [{ n: 0 }, 0], [{ n: 25 }, 6], [{ n: 30 }, 7], [{ n: 100 }, 24], [{ n: 1000 }, 249]],
  // Slow and independent: build the real factorial with BigInt and count the zeroes at its end.
  brute: d => { let f = 1n; for (let i = 2n; i <= BigInt(d.n); i++) f *= i; const t = f.toString(); let z = 0; while (t[t.length - 1 - z] === '0') z++; return z; },
  run(d) {
    const n0 = d.n, F = [], s = rec(F), added = []; let n = n0, count = 0, p = 1;
    const CAP = 13, mult = []; for (let m = 5; m <= n0 && mult.length < CAP; m += 5) mult.push(m);
    const cut = Math.floor(n0 / 5) > mult.length;
    const fives = m => { let c = 0; while (m % 5 === 0) { m /= 5; c++; } return c; };
    const fact = () => { let f = 1n; for (let i = 2n; i <= BigInt(n0); i++) f *= i; return f.toString(); };
    // When the multiples of 5 do not fit in one row, a later round shows the multiples of its own power.
    const show = () => {
      const own = cut && p > 5, row = own ? Array.from({ length: Math.min(CAP, Math.floor(n0 / p)) }, (_, i) => (i + 1) * p) : mult, all = Math.floor(n0 / (own ? p : 5)) <= row.length;
      return (row.length ? [A(`multiples of ${own ? p : 5} up to ${n0}${all ? '' : ' (the first ' + CAP + ')'}`, row, { cls: i => (p > 1 && row[i] % p === 0 ? 'on' : '') }), A('how many times 5 divides it', row.map(fives), { cls: i => (p > 1 && row[i] % p === 0 ? 'on' : '') })] : [L(`multiples of 5 up to ${n0}`, ['none'])]).concat([L('added to count', added)]);
    };
    s(2, `A zero at the end needs a factor 2 and a factor 5. There are plenty of 2s in ${n0}!, so count the 5s. count = 0.`, show(), [['n', n], ['count', count]]);
    if (n < 5) s(3, `${n} is below 5. No number from 1 to ${n0} is a multiple of 5, so the loop does not run.`, show(), [['n', n], ['count', count]]);
    while (n >= 5) {
      const before = n; n = Math.floor(n / 5); p *= 5;
      const q = p === 5 ? `How many numbers from 1 to ${n0} are multiples of 5?` : `Multiples of ${p} hold one more 5 than counted so far. How many are there from 1 to ${n0}?`;
      s(4, `${before} / 5 rounded down is ${n}. So ${plural(n, 'number')} from 1 to ${n0} ${n === 1 ? 'is a multiple' : 'are multiples'} of ${p}.`, show(), [['n', n], ['count', count]], { ask: { q, right: String(n), wrong: others(n, [n + 1, before, n + 5, n - 1 > 0 ? n - 1 : n + 2], n + 3) } });
      count += n; added.push(`multiples of ${p}: +${n}`);
      s(5, `Each of them gives one ${p === 5 ? '' : 'more '}factor 5. count = ${count}.${n >= 5 ? '' : ' Now n = ' + n + ' is below 5, so the loop stops.'}`, show(), [['n', n], ['count', count]]);
    }
    p = 1;
    s(7, `${n0}! ends with ${count} ${count === 1 ? 'zero' : 'zeroes'}.${n0 <= 22 ? ' Check: ' + n0 + '! = ' + fact() + '.' : ''}`, show(), [['count', count]], { end: true });
    F.res = count; return F;
  },
});

DSA.problem({
  num: 1823,
  full: {
    text: [
      'n friends sit in a circle, numbered 1 to n in clockwise order. Friend 1 also sits next to friend n. They play this game:',
      ['Start at friend 1.', 'Count k friends clockwise. The friend where you start is number one of the count.', 'The last friend counted leaves the circle and loses.', 'Start again at the next friend clockwise who is still in the circle, and count k friends again.', 'Stop when only one friend is left. This friend wins.'],
      'If fewer than k friends are left, the count goes around the circle, and some friends are counted more than once. Return the number of the winner.',
    ],
    input: [['n', 'number', 'how many friends play'], ['k', 'number', 'how many friends are counted in each round']],
    output: ['number', 'the number of the friend who wins, from 1 to n'],
    limits: ['1 ≤ k ≤ n ≤ 500'],
    fits: d => Number.isInteger(d.n) && Number.isInteger(d.k) && d.k >= 1 && d.k <= d.n && d.n <= 500,
    notes: [
      'The friends leave in the order 2, 4, 6, 3, 1. Friend 5 is left.',
      'The first count is 1, 2, 3, 4, 5, so friend 5 leaves. The next count is 6, 1, 2, 3, 4, so friend 4 leaves. Then 6, 2 and 3 leave. Friend 1 is left.',
      'With k = 1 the friend where the count starts leaves at once. So 1, 2, 3 and 4 leave in this order, and friend 5 is left.',
    ],
  },
  ask: 'n friends sit in a circle, numbered 1 to n. Start at friend 1 and count k friends clockwise. The last one counted leaves. Counting starts again at the next friend. Return the friend who is left at the end.',
  signals: ['People leave a circle at a fixed count until one is left. This is the Josephus problem.', 'A follow-up asks for O(n) time and O(1) space, so a formula must replace the simulation.'],
  hints: ['After the first friend leaves, n − 1 friends are left and counting starts again. What smaller problem is that?', 'It is the same game with n − 1 friends, only starting at a different seat. If you know who wins the smaller game, you only need to shift that seat.', 'Number seats from 0. The winner of one friend is seat 0. For each size from 2 to n, the winner seat is the old seat plus k, modulo the size. Add 1 at the end.'],
  idea: 'Count the seats from 0. Seat k − 1 leaves and counting restarts at seat k. When k is larger than the circle, both seats are found by going around. So seat k of this circle is seat 0 of the smaller game. Every seat of the smaller game, also its winner, is k seats further here, wrapped around the circle. With one friend seat 0 wins, and from there the circle can grow.',
  steps: ['Set winner = 0. That is the answer for one friend, with seats counted from 0.', 'For size = 2 up to n: winner = (winner + k) % size.', 'Return winner + 1, because friends are numbered from 1.'],
  key: 'Start with one friend and grow the circle. The winner moves k seats each time.',
  recap: ['One friend, seats counted from 0: the winner is seat 0.', 'Add one friend: the winner’s seat moves k places, around the new circle.', 'Repeat until there are n friends: then add 1, because friends are counted from 1.'],
  cx: 'O(n) time: one step for each circle size. O(1) space: only the winner seat is kept.',
  traps: ['Taking the modulo with n in every round. Each round must use its own circle size.', 'Forgetting the + 1 at the end. The formula counts seats from 0.', 'In a simulation, moving k friends before removing one. The friend where counting starts is number 1, so only k − 1 friends are passed.'],
  follow: 'The simulation with a queue is the easy answer: move k − 1 friends from the front to the back, then remove the front one. It costs O(n × k) time. Say it first, then give the formula.',
  fn: 'findTheWinner',
  code: [
    'function findTheWinner(n, k) {',
    '  let winner = 0;                      // one friend: seat 0 wins',
    '  for (let size = 2; size <= n; size++) {',
    '    winner = (winner + k) % size;      // one more friend: every seat shifts by k',
    '  }',
    '  return winner + 1;                   // friends are numbered from 1',
    '}',
  ],
  call: (f, d) => f(d.n, d.k),
  presets: [{ n: 6, k: 2 }, { n: 6, k: 5 }, { n: 5, k: 1 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 8); return { n, k: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ n: 5, k: 2 }, 3], [{ n: 6, k: 5 }, 1], [{ n: 1, k: 1 }, 1], [{ n: 4, k: 4 }, 2], [{ n: 3, k: 1 }, 3], [{ n: 2, k: 2 }, 1], [{ n: 7, k: 3 }, 4]],
  // Slow and independent: play the real game with a list of friends.
  brute: d => { const ring = Array.from({ length: d.n }, (_, i) => i + 1); let at = 0; while (ring.length > 1) { for (let c = 1; c < d.k; c++) at = (at + 1) % ring.length; ring.splice(at, 1); if (at === ring.length) at = 0; } return ring[0]; },
  run(d) {
    const { n, k } = d, F = [], s = rec(F), table = ['1 friend: seat 0']; let winner = 0;
    const show = (size, out) => [A(`seats of a circle of ${size}`, Array.from({ length: size }, (_, i) => i), { cls: i => (i === winner ? 'hit' : i === out ? 'bad' : ''), ptrs: (out >= 0 ? [{ n: 'leaves', i: out, c: 'p2' }] : []).concat([{ n: 'winner', i: winner, c: 'p1' }]) }), L('winner seat for each circle size', table)];
    s(2, `With one friend there is nobody to count out. Seats are numbered from 0, so winner = 0. Now grow the circle up to ${n}.`, show(1, -1), [['winner', winner]]);
    for (let size = 2; size <= n; size++) {
      const old = winner, out = (k - 1) % size, restart = k % size;
      winner = (winner + k) % size; table.push(`${size} friends: seat ${winner}`);
      const ask = size >= 3 && size <= 5 ? { ask: { q: `In a circle of ${size - 1}, seat ${old} wins. One more friend joins, and k = ${k}. Which seat wins in the circle of ${size}?`, right: String(winner), wrong: others(winner, [(winner + 1) % size, old, old + k, (winner + size - 1) % size], size) } } : {};
      s(4, `Circle of ${size}: seat ${out} leaves and counting restarts at seat ${restart}. That seat is seat 0 of the smaller game. So the smaller winner, seat ${old}, is here at (${old} + ${k}) % ${size} = ${winner}.`, show(size, out), [['size', size], ['k', k], ['winner', winner]], ask);
    }
    const ring = Array.from({ length: n }, (_, i) => i + 1), gone = []; let at = 0;
    while (ring.length > 1) { at = (at + k - 1) % ring.length; gone.push(ring.splice(at, 1)[0]); if (at === ring.length) at = 0; }
    s(6, `Seat ${winner} of the full circle wins. Friends are numbered from 1, so the answer is friend ${winner + 1}.${gone.length ? ' Playing the real game gives the same friend.' : ''}`, [A(`seats of a circle of ${n}`, Array.from({ length: n }, (_, i) => i), { cls: i => (i === winner ? 'hit' : ''), ptrs: [{ n: 'winner', i: winner, c: 'p1' }] }), L('friends in the order they leave in the real game', gone.length ? gone : ['nobody leaves'])], [['answer', winner + 1]], { end: true });
    F.res = winner + 1; return F;
  },
});

DSA.problem({
  num: 202,
  full: {
    text: [
      'You get a positive whole number n. Replace it by the sum of the squares of its digits. Do the same with the result, again and again. For example, 25 becomes 2² + 5² = 29.',
      'Two things can happen. Either the number becomes 1 and stays 1, or the numbers go around in a loop forever and never reach 1.',
      'A number that reaches 1 is called happy. Return true if n is happy, and false if it is not. The number 1 itself is happy.',
    ],
    input: [['n', 'number', 'the positive number to test']],
    output: ['boolean', 'true if n reaches 1, otherwise false'],
    limits: ['1 ≤ n ≤ 2³¹ − 1'],
    fits: d => Number.isInteger(d.n) && d.n >= 1 && d.n < 2 ** 31,
    notes: [
      '19 becomes 1 + 81 = 82, then 64 + 4 = 68, then 36 + 64 = 100, then 1.',
      'The numbers are 2, 4, 16, 37, 58, 89, 145, 42, 20, and then 4 again. They repeat without reaching 1.',
      '7 becomes 49, then 97, then 130, then 10, then 1.',
    ],
  },
  ask: 'Replace a positive number by the sum of the squares of its digits, again and again. The number is happy if this reaches 1. Otherwise the numbers repeat forever. Return true if n is happy.',
  signals: ['A rule gives exactly one next value for each value, like the next pointer of a linked list.', 'The process ends at a target or runs in a loop forever, so you must detect a cycle.'],
  hints: ['Each number leads to exactly one next number. What data structure looks like that, and what can go wrong when you walk it?', 'It is a linked list that may have a cycle. The chain of numbers ends in 1, or it comes back to a number it has seen.', 'Move a slow value one step and a fast value two steps each round. If fast reaches 1, the number is happy. If fast equals slow first, there is a cycle without 1.'],
  idea: 'The sums stay small: a number below 1000 gives at most 243, and a longer number gets shorter in one step. So the chain must repeat a value, and from there it goes around in a loop. The 1 leads to itself, so it is a loop of its own. If fast reaches it, n is happy. If not, both runners get into the same loop without 1. There fast comes one step closer to slow in each round, so it cannot jump over slow, and they meet.',
  steps: ['Write a helper that returns the sum of the squares of the digits.', 'Set slow = n and fast = the next number after n.', 'While fast is not 1 and fast is not equal to slow: move slow one step and fast two steps.', 'Return whether fast is 1.'],
  key: 'The chain ends at 1 or runs in a loop. Two runners show which one it is.',
  recap: ['Next number: add the squares of all digits.', 'Use two runners: slow takes one step, fast takes two.', 'Fast arrives at 1: the number is happy.', 'Fast meets slow somewhere else: it is a loop, so return false.'],
  cx: 'O(log n) time: the first step reads every digit of n. After two steps an allowed n is at most 243, so the rest is bounded. O(1) space: only slow and fast are kept.',
  traps: ['Looping until the number is 1 with no cycle check. For an unhappy number the loop never ends.', 'Starting slow and fast on the same number. The loop condition is then false at once, and 7 gives false.', 'Returning slow === fast. The runners also meet when n is not happy, so 2 gives true.'],
  follow: 'A set of seen numbers is the easier answer and uses O(log n) space. They may also ask why the chain cannot grow forever: a number with three digits gives at most 243, and a longer one gets shorter.',
  fn: 'isHappy',
  code: [
    'function isHappy(n) {',
    '  const next = x => {              // the sum of the squares of the digits',
    '    let sum = 0;',
    '    while (x > 0) {',
    '      sum += (x % 10) ** 2;',
    '      x = Math.floor(x / 10);',
    '    }',
    '    return sum;',
    '  };',
    '  let slow = n, fast = next(n);',
    '  while (fast !== 1 && slow !== fast) {',
    '    slow = next(slow);             // one step',
    '    fast = next(next(fast));       // two steps',
    '  }',
    '  return fast === 1;',
    '}',
  ],
  call: (f, d) => f(d.n),
  presets: [{ n: 19 }, { n: 2 }, { n: 7 }],
  gen: () => ({ n: 1 + Math.floor(Math.random() * 60) }),
  tests: [[{ n: 19 }, true], [{ n: 2 }, false], [{ n: 1 }, true], [{ n: 7 }, true], [{ n: 4 }, false], [{ n: 100 }, true], [{ n: 116 }, false]],
  // Slow and independent: remember every number seen in a set and stop at the first repeat.
  brute: d => { const seen = new Set(); let x = d.n; while (x !== 1 && !seen.has(x)) { seen.add(x); x = String(x).split('').map(Number).reduce((t, v) => t + v * v, 0); } return x === 1; },
  run(d) {
    const n = d.n, F = [], s = rec(F);
    // The whole chain up to its first repeat, so the picture can show the loop. The code itself only keeps slow and fast.
    const seq = [n], at = new Map([[n, 0]]); let back = -1;
    while (back < 0) { const v = digitSquareSum(seq[seq.length - 1]); if (at.has(v)) back = at.get(v); else { at.set(v, seq.length); seq.push(v); } }
    const last = seq.length - 1, step = i => (i < last ? i + 1 : back), link = seq.map((_, i) => step(i));
    let slow = 0, fast = step(0);
    const show = () => [CH('the chain of numbers: each one leads to the sum of the squares of its digits', seq, link, { cls: i => (i === slow && i === fast ? 'on' : i === fast ? 'r2' : i === slow ? 'sel' : seq[i] === 1 ? 'hit' : ''), ptrs: [{ n: 'slow', i: slow, c: 'p1' }, { n: 'fast', i: fast, c: 'p2' }] })];
    const vars = () => [['slow', seq[slow]], ['fast', seq[fast]]];
    s(10, `slow starts at ${n}. fast starts one step ahead: ${squares(n)} = ${seq[fast]}. The picture shows the whole chain, but the code only knows slow and fast.`, show(), vars());
    let first = true;      // in the first round slow lands on the number where fast still stands
    while (seq[fast] !== 1 && slow !== fast) {
      const s0 = seq[slow]; slow = step(slow);
      s(12, `slow moves one step: ${squares(s0)} = ${seq[slow]}.`, show(), vars());
      const f0 = seq[fast], mid = step(fast); fast = step(mid);
      s(13, `fast moves two steps: ${f0} → ${seq[mid]} → ${seq[fast]}.${seq[fast] === 1 ? ' fast is on 1.' : fast === slow ? ' fast is on the same number as slow.' : ''}${first ? ' Only now, after both moves, the loop compares them.' : ''}`, show(), vars(), first ? { ask: { q: `slow has moved, so slow and fast are both ${f0} now. Has the code found a loop?`, right: 'No, fast moves before they are compared', wrong: ['Yes, they met, so the answer is false', 'Yes, but it goes on until they meet on 1'] } } : {});
      first = false;
    }
    const happy = seq[fast] === 1;
    s(11, happy ? 'fast is 1, so the loop stops. From 1 the next number is always 1.' : `slow and fast are both ${seq[slow]}, so the loop stops. They can only meet inside a loop of numbers, and 1 is not in it.`, show(), vars(), { ask: { q: happy ? 'fast reached 1. What does that tell us?' : `slow and fast met on ${seq[slow]}, which is not 1. What does that tell us?`, right: happy ? 'The number is happy' : 'The numbers repeat forever, so it is not happy', wrong: [happy ? 'The numbers repeat forever, so it is not happy' : 'The number is happy', 'Nothing yet: keep moving both'] } });
    s(15, happy ? `fast === 1 is true: ${n} is a happy number.` : `fast === 1 is false: ${n} is not a happy number.`, show(), vars(), { end: true });
    F.res = happy; return F;
  },
});

DSA.problem({
  num: 2013,
  full: {
    text: [
      'Build a class that stores points [x, y] on a grid and answers questions about squares. The same point can be added many times. Each copy counts as a separate point.',
      'A question gives a query point. Count in how many ways you can pick three stored points that form a square together with the query point:',
      ['The sides of the square must be parallel to the x axis and the y axis.', 'The area must be larger than 0, so all four corners are at different places.', 'If a corner was added more than once, each copy gives another way.'],
      'The query point itself does not have to be stored, and a question does not store it. Points can be added again after a question.',
    ],
    methods: [['DetectSquares()', 'creates the object without any points'], ['add(point)', 'stores the point [x, y]; a point that is already there gets one more copy'], ['count(point)', 'returns the number of ways to pick three stored points that form such a square with this point; 0 if there is none']],
    limits: ['A point is [x, y] with 0 ≤ x, y ≤ 1000.', 'At most 3000 calls of add and count together.'],
    fits: d => d.init.length === 0 && d.ops.length <= 3000 && d.ops.every(([m, p]) => (m === 'add' || m === 'count') && p.length === 2 && p.every(v => Number.isInteger(v) && v >= 0 && v <= 1000)),
    notes: [
      'For [0, 0] the three stored points are the other corners of a square with side 3: 1 way. No square with [1, 2] exists. After [3, 0] is added again, either copy of it can be used: 2 ways.',
      '[3, 3] forms a square with [1, 1], [1, 3] and [3, 1]. [0, 3] forms one with [1, 3], [0, 2] and [1, 2]. [1, 3] forms one with [0, 3], [0, 2] and [1, 2].',
      '[2, 2] was added twice. So the square with [0, 0] can be built in 2 ways, and the square with [0, 4] too. For [2, 2] itself, every possible square misses a stored corner.',
    ],
  },
  ask: 'Build a class that stores points; the same point can be added many times. For a query point, count the ways to pick three stored points that form a square with it. Sides must be parallel to the axes, with positive area.',
  signals: ['One corner is given and the other corners must be found among stored items.', 'Once two opposite corners are fixed, the other two are fully decided: a lookup, not a search.'],
  hints: ['If you know the query corner and the corner opposite to it, where must the other two corners be?', 'They take one coordinate from each: one has the x of the first and the y of the second, the other the reverse. So you only need to look them up.', 'Keep a count for every point. Try each stored point as the opposite corner. It fits when the x distance equals the y distance and is not 0. Add the product of the two partner counts.'],
  idea: 'A square with sides along the axes is fixed by two opposite corners. So each stored point that can be the opposite corner gives exactly one square. Each square has only one corner opposite to the query, so none is counted twice. Copies of a point are different choices. So the ways are the product of the two partner counts, added once for each copy of the opposite corner.',
  steps: ['Keep a map from each point to how many times it was added, and a list of all added points.', 'add: raise the count of the point and push it to the list.', 'count: for each point in the list, skip it unless it is diagonal to the query with a side longer than 0.', 'Look up the counts of the two partner corners and add their product.'],
  key: 'A square is fixed by two opposite corners. Try every stored point as the opposite corner.',
  recap: ['Add: count each point in a map and also put it in a list.', 'Count: go through all points in the list.', 'Point is diagonal to the query point: same distance in x and in y, but not 0.', 'Look up the other two corners: multiply their counts and add the result.'],
  cx: 'O(1) time for add: one map update. O(p) time for count: it tries each of the p added points once. O(p) space: the map and the list hold the added points.',
  traps: ['Forgetting copies of a partner corner. With total++ in place of the product, two copies still give only 1 way.', 'Testing only that the two distances are equal. If the query point is stored, it passes with 0 and 0 and counts as a square without area.', 'Comparing x − qx with y − qy without Math.abs. Opposite corners at the upper left and the lower right are lost.', 'Using the array [x, y] itself as the map key. Two arrays are two different keys, so the lookups find nothing and every count is 0.', 'Looping over distinct points and forgetting to multiply by the count of the diagonal point as well.'],
  follow: 'What if the same few points are added very often? Loop over the different points in the map, and multiply three counts: the opposite corner and its two partners. Another way takes each different point on the row of the query as a partner, and tries the square above and the square below.',
  fn: 'DetectSquares',
  code: [
    'class DetectSquares {',
    '  constructor() {',
    "    this.cnt = new Map();      // 'x,y' -> how many times this point was added",
    '    this.points = [];          // every added point, copies too',
    '  }',
    '  add(point) {',
    "    const key = point[0] + ',' + point[1];",
    '    this.cnt.set(key, (this.cnt.get(key) || 0) + 1);',
    '    this.points.push(point);',
    '  }',
    '  count(point) {',
    '    const [qx, qy] = point;',
    '    let total = 0;',
    '    for (const [x, y] of this.points) {            // try it as the opposite corner',
    '      if (Math.abs(x - qx) !== Math.abs(y - qy) || x === qx) continue;',
    "      const c1 = this.cnt.get(x + ',' + qy) || 0;  // the two partner corners",
    "      const c2 = this.cnt.get(qx + ',' + y) || 0;",
    '      total += c1 * c2;',
    '    }',
    '    return total;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['add', [0, 3]], ['add', [3, 3]], ['add', [3, 0]], ['count', [0, 0]], ['count', [1, 2]], ['add', [3, 0]], ['count', [0, 0]]] },
    { init: [], ops: [['add', [1, 1]], ['add', [1, 3]], ['add', [3, 1]], ['add', [0, 2]], ['add', [1, 2]], ['add', [0, 3]], ['count', [3, 3]], ['count', [0, 3]], ['count', [1, 3]]] },
    { init: [], ops: [['add', [2, 2]], ['add', [2, 2]], ['add', [0, 2]], ['add', [2, 0]], ['add', [2, 4]], ['count', [0, 0]], ['count', [0, 4]], ['count', [2, 2]]] },
  ],
  gen: () => { const m = 5 + Math.floor(Math.random() * 5), ops = []; for (let i = 0; i < m; i++) ops.push([i < 3 || Math.random() < 0.65 ? 'add' : 'count', [Math.floor(Math.random() * 3), Math.floor(Math.random() * 3)]]); ops.push(['count', [Math.floor(Math.random() * 3), Math.floor(Math.random() * 3)]]); return { init: [], ops }; },
  tests: [
    [{ init: [], ops: [['add', [3, 10]], ['add', [11, 2]], ['add', [3, 2]], ['count', [11, 10]], ['count', [14, 8]], ['add', [11, 2]], ['count', [11, 10]]] }, [null, null, null, 1, 0, null, 2]],
    [{ init: [], ops: [['count', [0, 0]]] }, [0]],
    [{ init: [], ops: [['add', [0, 0]], ['add', [0, 0]], ['count', [0, 0]], ['add', [0, 1]], ['add', [1, 0]], ['count', [1, 1]], ['add', [1, 1]], ['count', [0, 0]]] }, [null, null, 0, null, null, 2, null, 1]],
    [{ init: [], ops: [['add', [0, 2]], ['add', [2, 0]], ['add', [2, 2]], ['add', [2, 2]], ['add', [0, 1]], ['add', [1, 0]], ['add', [1, 1]], ['count', [0, 0]], ['count', [1, 2]], ['count', [3, 3]]] }, [null, null, null, null, null, null, null, 3, 1, 0]],
    [{ init: [], ops: [['add', [5, 5]], ['add', [5, 7]], ['add', [7, 5]], ['add', [5, 3]], ['add', [7, 3]], ['count', [7, 7]], ['count', [5, 5]], ['count', [7, 4]]] }, [null, null, null, null, null, 1, 1, 0]],
  ],
  // Slow and independent: test every group of three added points directly against the shape of a square.
  brute: d => { const pts = []; return d.ops.map(([m, q]) => { if (m === 'add') { pts.push(q); return null; } let ways = 0; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) for (let k = j + 1; k < pts.length; k++) { const four = [q, pts[i], pts[j], pts[k]], xs = [...new Set(four.map(p => p[0]))], ys = [...new Set(four.map(p => p[1]))]; if (xs.length !== 2 || ys.length !== 2 || Math.abs(xs[0] - xs[1]) !== Math.abs(ys[0] - ys[1])) continue; if (new Set(four.map(p => p[0] + ':' + p[1])).size === 4) ways++; } return ways; }); },
  run(d) {
    const F = [], s = rec(F), cnt = new Map(), pts = [], res = [], key = (x, y) => x + ',' + y;
    // The drawing covers only the coordinates that are used, so large inputs still fit.
    const xs = [...new Set(d.ops.map(o => o[1][0]))].sort((p, q) => p - q), ys = [...new Set(d.ops.map(o => o[1][1]))].sort((p, q) => q - p);
    const small = xs.length && xs[xs.length - 1] <= 6 && ys[0] <= 6;
    const gx = small ? Array.from({ length: xs[xs.length - 1] + 1 }, (_, i) => i) : xs.length ? xs : [0], gy = small ? Array.from({ length: ys[0] + 1 }, (_, i) => ys[0] - i) : ys.length ? ys : [0];
    const show = cls => [G(`the plane: each cell shows how many times that point was added${small ? '' : ' (only the used rows and columns)'}`, gy.map(y => gx.map(x => ({ v: cnt.get(key(x, y)) || '·', c: cls(x, y) || '' }))), { rh: gy.map(y => 'y=' + y), ch: gx.map(x => 'x=' + x) }), L('results so far', res.map(String))];
    let lastLine = 4, asked = 0;
    s(4, 'Start empty. A map will count each point. A list will keep every added point, copies too.', show(() => ''), []);
    for (const [m, p] of d.ops) {
      if (m === 'add') {
        const [x, y] = p; cnt.set(key(x, y), (cnt.get(key(x, y)) || 0) + 1); pts.push(p); res.push(null); lastLine = 9;
        s(9, `add [${x}, ${y}]: its count is now ${cnt.get(key(x, y))}. The list of points now has ${pts.length} ${pts.length === 1 ? 'entry' : 'entries'}.`, show((cx, cy) => (cx === x && cy === y ? 'on' : '')), [['points', pts.length]]);
        continue;
      }
      const [qx, qy] = p; let total = 0;
      s(13, `count [${qx}, ${qy}]: total = 0. Try each of the ${plural(pts.length, 'added point')} as the corner opposite to the query.`, show((cx, cy) => (cx === qx && cy === qy ? 'sel' : '')), [['qx', qx], ['qy', qy], ['total', total]]);
      const skips = ([x, y]) => Math.abs(x - qx) !== Math.abs(y - qy) || x === qx;
      let group = 0;      // entries already covered by a frame for several skipped points
      pts.forEach(([x, y], i) => {
        if (group > 0) { group--; return; }
        let run = 0; while (i + run < pts.length && skips(pts[i + run])) run++;
        if (run > 1) {
          const some = pts.slice(i, i + run), self = some.some(q => q[0] === qx && q[1] === qy); group = run - 1;
          s(15, `List entries ${i} ${run === 2 ? 'and' : 'to'} ${i + run - 1} cannot be the opposite corner. For each, the distances in x and in y differ${self ? ', or it is the query point itself' : ''}. Skip them.`, show((cx, cy) => (cx === qx && cy === qy ? 'sel' : some.some(q => q[0] === cx && q[1] === cy) ? 'out' : '')), [['skipped', some.map(q => `[${q.join(', ')}]`).join(' ')], ['total', total]]);
          return;
        }
        const dx = Math.abs(x - qx), dy = Math.abs(y - qy), base = (cx, cy) => (cx === qx && cy === qy ? 'sel' : cx === x && cy === y ? 'on' : '');
        if (dx !== dy || x === qx) {
          s(15, dx === 0 && dy === 0 ? `List entry ${i} is [${x}, ${y}], the query point itself. A square needs a positive area, so skip it.` : `List entry ${i} is [${x}, ${y}]. It is ${dx} away in x and ${dy} away in y. The two distances differ, so it is not a diagonal corner. Skip it.`, show((cx, cy) => (cx === x && cy === y && !(cx === qx && cy === qy) ? 'out' : base(cx, cy))), [['x', x], ['y', y], ['total', total]]);
          return;
        }
        const c1 = cnt.get(key(x, qy)) || 0, c2 = cnt.get(key(qx, y)) || 0;
        const cls = (cx, cy) => ((cx === x && cy === qy) || (cx === qx && cy === y) ? ((cnt.get(key(cx, cy)) || 0) > 0 ? 'hit' : 'bad') : base(cx, cy));
        const ask = asked++ < 4 ? { ask: { q: `[${x}, ${y}] is opposite to the query. The partner [${x}, ${qy}] was added ${plural(c1, 'time')} and [${qx}, ${y}] ${plural(c2, 'time')}. How many squares does that give?`, right: String(c1 * c2), wrong: others(c1 * c2, [c1 + c2, c1 * c2 + 1, Math.max(c1, c2), 1], c1 * c2 + 2) } } : {};
        s(17, `List entry ${i} is [${x}, ${y}], a diagonal corner with side ${dx}. The partners must be [${x}, ${qy}] and [${qx}, ${y}]. Their counts are c1 = ${c1} and c2 = ${c2}.`, show(cls), [['x', x], ['y', y], ['c1', c1], ['c2', c2], ['total', total]], ask);
        total += c1 * c2;
        s(18, `total += ${c1} × ${c2}, so total = ${total}.${c1 * c2 === 0 ? ' A partner is missing, so no square here.' : ''}`, show(cls), [['c1', c1], ['c2', c2], ['total', total]]);
      });
      res.push(total); lastLine = 20;
      s(20, `Every added point was tried. count [${qx}, ${qy}] returns ${total}.`, show((cx, cy) => (cx === qx && cy === qy ? 'sel' : '')), [['total', total]]);
    }
    s(lastLine, `All calls are done. The results are [${res.map(String).join(', ')}].`, show(() => ''), [], { end: true });
    F.res = res; return F;
  },
});
})();
