// Bit manipulation and math, part 1: XOR, removing the lowest 1 bit, bit DP, fast power, exact slopes, digits.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/math-1.js
(() => {
// x as a list of binary digits, w digits wide.
const bin = (x, w) => (x >>> 0).toString(2).padStart(w, '0').slice(-w).split('');
const heads = w => Array.from({ length: w }, (_, k) => String(2 ** (w - 1 - k)));
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list, spare) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : [String(spare)]; };

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 136, anim: 'xor',
  full: {
    text: [
      'You get an array of whole numbers with at least one element. One value appears in it exactly once. Every other value appears exactly twice.',
      'Return the value that appears once. The numbers are in no special order, so the two copies of a value can be far apart. Values can be negative.',
      'Required cost: O(n) time and only O(1) extra memory. So a second array, a set or a map is not allowed.',
    ],
    input: [['nums', 'number[]', 'the values, in any order']],
    output: ['number', 'the value that appears only once'],
    limits: ['1 ≤ nums.length ≤ 3 × 10⁴', '−3 × 10⁴ ≤ nums[i] ≤ 3 × 10⁴', 'Exactly one value appears once, and all others appear exactly twice.'],
    fits: d => { const n = new Map(); d.a.forEach(v => n.set(v, (n.get(v) || 0) + 1)); const c = [...n.values()]; return d.a.length >= 1 && d.a.length <= 3e4 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 3e4) && c.filter(x => x === 1).length === 1 && c.every(x => x <= 2); },
    notes: [
      'The values 1 and 2 appear twice each. The 4 appears only once.',
      'The values 7 and 3 appear twice each, at different places. The 5 in the middle has no second copy.',
      'The array has a single element, so 9 is the value that appears once.',
    ],
  },
  ask: 'Every value in an array appears exactly twice, except one value that appears once. Find that one value. Use O(n) time and O(1) extra space.',
  signals: ['Everything comes in pairs except one item.', 'A set or a map would solve it, but they ask for constant extra space.'],
  hints: ['A set works: add a value the first time and remove it the second time. Could one number do the job of the whole set?', 'You need an operation where using the same value twice undoes itself. The order of the values must not matter.', 'XOR does that. Start with 0 and XOR every value into it. Pairs cancel, and the single value is what remains.'],
  idea: 'XOR of a value with itself is 0, and XOR with 0 changes nothing. The order does not matter either. So the two copies of every pair cancel, wherever they stand, and only the single value is left.',
  steps: ['Set acc = 0.', 'For each value x, set acc = acc ^ x.', 'Return acc.'],
  key: 'A number XOR itself is 0, so all pairs disappear.',
  recap: ['Start with 0: XOR changes nothing when one side is 0.', 'XOR every value: the order does not matter.', 'What stays: the value that has no partner.'],
  cx: 'O(n) time: each value is used once. O(1) space: one number replaces the set.',
  traps: ['Starting acc at the first value and still looping from index 0. The first value is then used one time too many: [4, 1, 2, 1, 2] gives 0, not 4.', 'Using the sum trick with a set, 2 × sum of set − sum of array, needs O(n) space.', 'Using XOR when the other values appear three times. One copy of each is then left over: [2, 2, 3, 2] gives 1, not 3.'],
  follow: 'Single Number II: every other value appears three times. Count each bit position modulo 3. The bits with a remainder of 1 form the answer.',
});
DSA.problem({
  num: 191, anim: 'pop',
  full: {
    text: [
      'You get a positive whole number n. Written in binary, it is a row of digits that are all 0 or 1. Return how many of these digits are 1.',
      'For example, 5 is 101 in binary, so it has two 1 bits. Zeros do not count, and it does not matter where in the row the ones stand.',
    ],
    input: [['n', 'number', 'the number, given as a normal decimal number']],
    output: ['number', 'how many 1 bits n has in binary'],
    limits: ['1 ≤ n ≤ 2³¹ − 1'],
    fits: d => Number.isInteger(d.x) && d.x >= 1 && d.x <= 2 ** 31 - 1,
    notes: [
      '22 is 10110 in binary, because 22 = 16 + 4 + 2. Three of the digits are 1.',
      '128 is 10000000 in binary. It is a power of 2, so only one digit is 1.',
      '237 is 11101101 in binary: 128 + 64 + 32 + 8 + 4 + 1. That makes six ones.',
    ],
  },
  ask: 'Return how many 1 bits a positive whole number has when it is written in binary.',
  signals: ['The question is about the binary digits of one number.', 'You want to visit only the 1 bits, not all 32 positions.'],
  hints: ['Checking all 32 positions works. Could a loop run only once for each 1 bit instead?', 'Subtract 1 from the number and look at both in binary. The lowest 1 bit and all zeros below it are flipped.', 'AND the number with itself minus 1. That removes the lowest 1 bit. Count how many times you can do it before the number is 0.'],
  idea: 'Subtracting 1 turns the lowest 1 bit into 0 and the zeros below it into ones. Everything above stays the same. So the AND of both keeps the upper part and clears exactly that one bit. Each round removes one 1 bit.',
  steps: ['Set count = 0.', 'While x is not 0: set x = x & (x − 1) and add 1 to count.', 'Return count.'],
  key: 'A number AND the number minus 1 removes its lowest 1 bit.',
  recap: ['Start the count at 0: repeat while the number is not 0.', 'Remove the lowest 1 bit: with this trick.', 'Count 1 each time: the number of rounds is the answer.'],
  cx: 'O(number of 1 bits) time, because each round removes one: at most 31 rounds, because n is below 2³¹. O(1) space, only the number and a counter.',
  traps: ['Testing x % 2 === 1 and then using x / 2 without Math.floor. 22 becomes 11, then 5.5, and no later 1 is counted. The result is 1, not 3.', 'Shifting with >> when the input may use all 32 bits. >> turns a value from 2³¹ to 2³² − 1 into a negative number, and never into 0. A loop with while (x) then never ends, and while (x > 0) stops too early. Shift with >>>. Our loop has no such problem.'],
  follow: 'Power of Two uses the same trick: x is a power of two exactly when x > 0 and x & (x − 1) is 0. A power of two has a single 1 bit.',
});
DSA.problem({
  num: 338, anim: 'cbits',
  full: {
    text: [
      'You get a whole number n that is 0 or larger. For every number i from 0 to n, both included, count how many 1 digits i has when it is written in binary.',
      'Return all counts in one array. The count of i stands at index i, so the array has n + 1 elements. The number 0 has no 1 digit, so the first element is always 0.',
      'Try to reach O(n) time for the whole array.',
    ],
    input: [['n', 'number', 'the last number to count for']],
    output: ['number[]', 'n + 1 counts; index i holds the number of 1 bits of i'],
    limits: ['0 ≤ n ≤ 10⁵'],
    fits: d => Number.isInteger(d.n) && d.n >= 0 && d.n <= 1e5,
    notes: [
      'In binary, the numbers 0 to 8 are 0, 1, 10, 11, 100, 101, 110, 111, 1000. Counting the ones gives 0, 1, 1, 2, 1, 2, 2, 3, 1.',
      'There are 16 numbers, from 0 to 15. The last one is 1111 in binary, so the array ends with 4. At index 8 stands 1, because 8 is 1000.',
      'The only number is 0, and it has no 1 bit. The array has one element.',
    ],
  },
  ask: 'Given n, return a list of n + 1 numbers. The number at index i is how many 1 bits i has in binary, for every i from 0 to n.',
  signals: ['The same count is asked for every number from 0 to n.', 'A smaller number, whose answer is already known, is hidden inside each number.'],
  hints: ['Counting the bits of each number alone costs O(n log n). Can the answer for a smaller number help?', 'Remove the last binary digit of i. You get a smaller number, and you already know its answer.', 'The answer for i is the answer for i shifted right by one, plus the last bit of i. Fill the list from 1 up to n.'],
  idea: 'Shifting i right by one drops its last bit and keeps all the others. So i has the same 1 bits as that smaller number, plus its own last bit. The smaller number was filled earlier, so each entry costs one step.',
  steps: ['Start the list with r[0] = 0.', 'For i from 1 to n: r[i] = r[i >> 1] + (i & 1).', 'Return the list.'],
  key: 'A number has the same 1 bits as its half, plus its own last bit.',
  recap: ['Start: 0 has no 1 bits.', 'For each number: read the answer of its half, rounded down.', 'Number is odd: add 1. Even: add nothing.'],
  cx: 'O(n) time: one lookup and one addition for each number. O(n) space for the answer itself.',
  traps: ['Writing r[i >> 1] + i & 1 without brackets. Plus is done before &, so only the last bit of the sum stays. For i = 3 we get 0, not 2.', 'Starting the loop at 0 when r already holds r[0]. The 0 is in the list twice, so every later entry stands one place too far. The lookups then read wrong entries too: n = 2 gives [0, 0, 1, 0].', 'Starting with an empty list and the loop at 0. The half of 0 is 0 itself, so its entry is read before it exists, and every entry becomes NaN.'],
  follow: 'A second formula removes the lowest 1 bit: r[i] = r[i & (i − 1)] + 1. It is the same idea as problem 191, used as a table.',
});
DSA.problem({
  num: 50, anim: 'fpow',
  // The task allows a tiny rounding error, measured against the size of the result.
  same: (got, want) => typeof got === 'number' && typeof want === 'number' && Math.abs(got - want) <= 1e-9 * Math.max(1e-3, Math.abs(want)),
  full: {
    text: [
      'You get a decimal number x and a whole number n. Return x to the power n. For a positive n, this is the product of n factors that are all x. So 2 to the power 3 is 2 × 2 × 2 = 8.',
      ['If n is 0, the result is 1.', 'If n is negative, the result is 1 divided by x to the power −n. So 2 to the power −3 is 1 / 8.'],
      'n can be as large as two billion, so the number of steps matters. Do not use a ready-made power function such as Math.pow or the ** operator. The result may differ from the exact value by a tiny rounding error.',
    ],
    input: [['x', 'number', 'the base; it can be negative and can have decimals'], ['n', 'number', 'the exponent, a whole number; it can be negative or 0']],
    output: ['number', 'x to the power n'],
    limits: ['−100 < x < 100', '−2³¹ ≤ n ≤ 2³¹ − 1, and n is a whole number', 'x is not 0 when n is 0 or negative.', '−10⁴ ≤ result ≤ 10⁴'],
    fits: d => d.x > -100 && d.x < 100 && Number.isInteger(d.n) && d.n >= -(2 ** 31) && d.n <= 2 ** 31 - 1 && (d.x !== 0 || d.n > 0) && Math.abs(d.x ** d.n) <= 1e4,
    notes: [
      'The result is the product of ten factors 2: 2 × 2 × 2 and so on, which gives 1024.',
      'Thirteen factors of −2 give 8192 without the sign. The number of factors is odd, so the result is negative: −8192.',
      'The exponent is negative, so the result is 1 / (2 × 2 × 2) = 1 / 8 = 0.125.',
    ],
  },
  ask: 'Compute x raised to the power n. x is a decimal number and n is a whole number that can be negative or very large.',
  signals: ['The exponent can be about two billion, so multiplying n times is too slow.', 'A power can be split: x to the 10 is x to the 5, squared.'],
  hints: ['Multiplying x by itself n times is O(n). How can one multiplication double the exponent you have reached?', 'Squaring does it: x, x², x⁴, x⁸. Any n is a sum of such powers of two, given by its binary digits.', 'Keep a result of 1. While n > 0: if n is odd, multiply the result by x. Then square x and halve n. For a negative n, start with 1 / x.'],
  idea: 'Multiplying powers of x adds their exponents: x⁸ × x² = x¹⁰. Every n is a sum of different powers of two, and its binary digits say which ones. So x to the n is the product of those of x, x², x⁴, x⁸ that have a 1 bit. Squaring gives the next of them in one step, so each binary digit costs one or two multiplications.',
  steps: ['If n is negative, replace x by 1 / x and n by −n.', 'Set result = 1.', 'While n > 0: if the lowest bit of n is 1, multiply result by x.', 'Square x and halve n, rounding down.', 'Return result.'],
  key: 'Square the base and halve the power. That needs very few steps.',
  recap: ['Negative power: use 1 divided by x, and make the power positive.', 'Power is odd: multiply the result by the current base.', 'Then square the base and halve the power: round down.', 'Power is 0: return the result.'],
  cx: 'O(log n) time, because every round halves n. O(1) space: only result, x and n are kept.',
  traps: ['Forgetting the negative exponent. The loop never runs for n = −3, and the result is 1 for every x.', 'Using n >> 1 to halve. For n = −2³¹ the sign change gives 2³¹, which does not fit in 32 bits. The shift makes it negative and the loop stops: 2 to that power gives 1, not 0. Math.floor(n / 2) is safe.', 'Looping n times. With n near two billion that is far too slow.'],
  follow: 'They may ask for powers modulo m. Take the remainder after every multiplication. In JavaScript use BigInt when the products pass 2⁵³.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 268,
  full: {
    text: [
      'You get an array nums with n different numbers. All of them come from the range 0 to n, both ends included. This range has n + 1 numbers, one more than the array has places, so exactly one of them is not in the array.',
      'Return the missing number. The array is in no special order. The missing number can be 0, it can be n itself, or anything between them.',
      'Try to solve it in O(n) time with only O(1) extra memory.',
    ],
    input: [['nums', 'number[]', 'n different numbers from the range 0 to n, where n is the length of the array']],
    output: ['number', 'the one number from 0 to n that is not in nums'],
    limits: ['1 ≤ n ≤ 10⁴, where n = nums.length', '0 ≤ nums[i] ≤ n', 'All numbers in nums are different.'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e4 && new Set(d.nums).size === d.nums.length && d.nums.every(v => Number.isInteger(v) && v >= 0 && v <= d.nums.length),
    notes: [
      'The array has 5 numbers, so the range is 0 to 5. The numbers 0, 1, 2, 4 and 5 are there. Only 3 is not.',
      'The array has 3 numbers, so the range is 0 to 3. The numbers 0, 1 and 3 are there, and 2 is missing.',
      'The array has 2 numbers, so the range is 0 to 2. Both 0 and 1 are there. The missing number is 2, the end of the range.',
    ],
  },
  ask: 'An array holds n different numbers taken from 0 to n. Exactly one number of that range is not in the array. Return it. Aim for O(n) time and O(1) extra space.',
  signals: ['The values come from a known range, 0 to n, and one of them is absent.', 'The indexes 0 to n − 1 are a free second copy of almost the whole range.'],
  hints: ['Write down the full range 0 to n next to the array. Which numbers appear in both lists?', 'Every number except the missing one appears twice: once in the range and once in the array. Which bit operation makes two equal numbers cancel?', 'XOR all indexes 0 to n − 1, the number n and all values together. Every pair cancels. The result is the missing number.'],
  idea: 'Put the range 0 to n and the array into one bag. Each number that is present is in the bag twice, and the missing number only once, from the range. XOR of two equal numbers is 0, XOR with 0 changes nothing, and the order does not matter. So all pairs cancel, and the missing number stays.',
  steps: ['Start acc at n, because the loop reaches the indexes 0 to n − 1 only.', 'For each index i, XOR both i and nums[i] into acc.', 'Return acc.'],
  key: 'XOR all indexes and all values. Each present number meets its partner and disappears.',
  recap: ['Start with n: the indexes only go up to n − 1.', 'XOR each index and each value: into one number.', 'What stays: the missing number.'],
  cx: 'O(n) time: each index and each value is used once. O(1) space: one number holds everything.',
  traps: ['Starting acc at 0. Then the number n from the range is never put in, and the answer is always wrong: for [3, 0, 1] we get 1, not 2.', 'Letting the loop run to i = n. Then n is put in twice and cancels: [3, 0, 1] gives 1, not 2.', 'Returning the first index i where nums[i] is not i. This needs a sorted array: [3, 0, 1] gives 0. Sorting first costs O(n log n), and when every index fits, the answer is n.'],
  follow: 'The sum version: n × (n + 1) / 2 minus the sum of the array. It is also O(n) and O(1). With 32-bit integers the product n × (n + 1) overflows from n = 46,341 on, far above our limit. XOR never overflows.',
  fn: 'missingNumber',
  code: [
    'function missingNumber(nums) {',
    '  let acc = nums.length;          // n itself: no index in the loop equals n',
    '  for (let i = 0; i < nums.length; i++) {',
    '    acc ^= i ^ nums[i];           // an index and an equal value cancel',
    '  }',
    '  return acc;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [4, 2, 0, 5, 1] }, { nums: [3, 0, 1] }, { nums: [0, 1] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 7), all = Array.from({ length: n + 1 }, (_, k) => k).sort(() => Math.random() - 0.5); all.pop(); return { nums: all }; },
  tests: [[{ nums: [3, 0, 1] }, 2], [{ nums: [0, 1] }, 2], [{ nums: [9, 6, 4, 2, 3, 5, 7, 0, 1] }, 8], [{ nums: [0] }, 1], [{ nums: [1] }, 0]],
  brute: d => { for (let v = 0; v <= d.nums.length; v++) if (!d.nums.includes(v)) return v; return -1; },
  run(d) {
    const a = d.nums, n = a.length, w = Math.max(3, n.toString(2).length), F = [], s = rec(F); let acc = n;
    let odd = [n];
    const flip = v => { odd = odd.includes(v) ? odd.filter(x => x !== v) : odd.concat([v]).sort((p, q) => p - q); };
    const grid = rows => G('the same step in binary', rows.map(r => bin(r[1], w).map(v => ({ v, c: v === '1' ? 'sel' : '' }))), { rh: rows.map(r => r[0]), ch: heads(w) });
    const show = (i, rows) => [A('nums', a, { cls: k => (k === i ? 'on' : k < i ? 'pre' : ''), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }), grid(rows), L('numbers put into acc an odd number of times', odd)];
    s(2, `acc starts at n = ${n}. The loop will XOR in ${n === 1 ? 'the index 0' : n === 0 ? 'no index' : 'the indexes 0 to ' + (n - 1)}, so together they give the full range 0 to ${n}.`, show(-1, [[`acc = ${acc}`, acc]]), [['acc', acc]]);
    for (let i = 0; i < n; i++) {
      const before = acc, v = a[i], hadI = odd.includes(i), hadV = i !== v && odd.includes(v); acc ^= i ^ v; flip(i); flip(v);
      const why = i === v ? `Index ${i} and value ${v} are equal, so they cancel at once.` : `${hadI ? `Index ${i} cancels the ${i} put in earlier.` : `Index ${i} waits for an equal value.`} ${hadV ? `Value ${v} cancels the ${v} put in earlier.` : `Value ${v} waits for an equal index.`}`;
      const ask = i < 2 ? { ask: { q: `acc is ${before}. XOR it with the index ${i} and the value ${a[i]}. What is acc now?`, right: String(acc), wrong: others(acc, [before ^ i, before ^ a[i], before + i + a[i], before], acc + 1) } } : {};
      s(4, `${before} ^ ${i} ^ ${a[i]} = ${acc}. ${why}`, show(i, [[`acc = ${before}`, before], [`i = ${i}`, i], [`nums[i] = ${a[i]}`, a[i]], [`acc = ${acc}`, acc]]), [['i', i], ['nums[i]', a[i]], ['acc', acc]], ask);
    }
    s(6, `Every number from 0 to ${n} went in twice and cancelled, except ${acc}. It came from the range only, so ${acc} is missing.`, show(n, [[`acc = ${acc}`, acc]]), [['acc', acc]], { end: true });
    F.res = acc; return F;
  },
});

DSA.problem({
  num: 201,
  full: {
    text: [
      'You get two whole numbers, left and right, with left not larger than right. Take all whole numbers from left to right, both ends included, and combine them with the bitwise AND.',
      'Bitwise AND compares numbers in binary, place by place. A place of the result is 1 only if every one of the numbers has a 1 there. If a single number has a 0 at this place, the result has a 0.',
      'Return the result as a normal number. If left and right are equal, the range holds one number, and the result is that number. The range can hold up to two billion numbers, so combining them one after another is too slow.',
    ],
    input: [['left', 'number', 'the first number of the range'], ['right', 'number', 'the last number of the range, also included']],
    output: ['number', 'the bitwise AND of all numbers in the range'],
    limits: ['0 ≤ left ≤ right ≤ 2³¹ − 1'],
    fits: d => Number.isInteger(d.left) && Number.isInteger(d.right) && d.left >= 0 && d.left <= d.right && d.right <= 2 ** 31 - 1,
    notes: [
      'In binary, the numbers are 1010, 1011, 1100, 1101, 1110 and 1111. All of them have a 1 in the first place. Every other place has a 0 in at least one of them. 1000 is 8.',
      'The numbers are 0101, 0110, 0111 and 1000. The last one has its only 1 where the others have a 0. No place is 1 in all of them.',
      'The range holds only the number 12, so the result is 12.',
    ],
  },
  ask: 'Return the bitwise AND of every whole number from left to right, both ends included. The range can hold billions of numbers, so you cannot AND them one at a time.',
  signals: ['An AND over a whole range of numbers that follow each other.', 'A bit survives only if no number in the range has a 0 there.'],
  hints: ['A bit of the answer is 1 only if it is 1 in every number of the range. Which bits change most often as you count up?', 'The low bits change all the time. If right is above left, the range holds right and right − 1. What does their AND look like?', 'Their AND is right without its lowest 1 bit. Keep removing the lowest 1 bit of right while it is above left. Then return right.'],
  idea: 'When right is above left, right − 1 is in the range too. The AND of those two is right without its lowest 1 bit. Counting up from this smaller value to right changes only the places behind its last 1 bit. So every number in between has all its 1 bits, and the jump loses nothing. At the end right is not above left. So the whole range lies between the final right and the first right, and every number in it has all 1 bits of the final right.',
  steps: ['While right is greater than left, set right = right & (right − 1).', 'Return right.'],
  key: 'Remove the lowest 1 bit of the right end until it is not above the left end.',
  recap: ['Compare left and right: is right larger?', 'Yes: remove the lowest 1 bit of right, and compare again.', 'No: return right. Only the bits shared by the whole range are left.'],
  cx: 'O(number of 1 bits in right) time, because each round removes one: at most 31 rounds. O(1) space, only two numbers.',
  traps: ['A loop over every number in the range. It can be two billion steps.', 'Stopping only when right equals left. Right can jump below left, go on to 0 and stay there, so the loop never ends. The test must be right > left.', 'Thinking the answer is left & right. For 5 and 7 that gives 5, but 6 is in the range and the answer is 4.'],
  follow: 'The other well-known version shifts both numbers right until they are equal, counting the shifts, then shifts back. Both find the common binary prefix of left and right.',
  fn: 'rangeBitwiseAnd',
  code: [
    'function rangeBitwiseAnd(left, right) {',
    '  while (right > left) {',
    '    right &= right - 1;      // remove the lowest 1 bit of right',
    '  }',
    '  return right;',
    '}',
  ],
  call: (f, d) => f(d.left, d.right),
  presets: [{ left: 10, right: 15 }, { left: 5, right: 8 }, { left: 12, right: 12 }],
  gen: () => { const left = Math.floor(Math.random() * 100), right = left + (Math.random() < 0.3 ? Math.floor(Math.random() * 3) : Math.floor(Math.random() * 40)); return { left, right }; },
  tests: [[{ left: 5, right: 7 }, 4], [{ left: 0, right: 0 }, 0], [{ left: 1, right: 2147483647 }, 0], [{ left: 2147483646, right: 2147483647 }, 2147483646], [{ left: 26, right: 30 }, 24], [{ left: 8, right: 8 }, 8]],
  // Slow and independent: bit b survives only if left and right agree above b and no number in between clears it.
  brute: d => { let out = 0; for (let b = 0; b < 31; b++) { const size = 2 ** b, block = Math.floor(d.left / size); if (block === Math.floor(d.right / size) && block % 2 === 1) out += size; } return out; },
  run(d) {
    const left = d.left, w = Math.max(4, d.right.toString(2).length), F = [], s = rec(F), hist = []; let right = d.right;
    const low = v => bin(v, w).lastIndexOf('1');
    const show = (final) => { const rows = [[`left = ${left}`, left, -1]].concat(hist.map(v => [`right was ${v}`, v, low(v)]), [[`right = ${right}`, right, -1]]); return [G('left and right in binary', rows.map((r, ri) => bin(r[1], w).map((v, k) => ({ v, c: k === r[2] ? 'bad' : final && ri === rows.length - 1 && v === '1' ? 'hit' : v === '1' ? 'sel' : '' }))), { rh: rows.map(r => r[0]), ch: heads(w) })]; };
    let round = 0;
    while (true) {
      const go = right > left;
      const ask = go ? {} : round === 0 ? { ask: { q: `right is ${right} and left is ${left}. Does the loop body run?`, right: 'No: right is not above left', wrong: ['Yes: right is above left'] } } : { ask: { q: `right is now ${right} and left is ${left}. What should the loop do?`, right: `Stop: ${right} is the answer`, wrong: right === left ? ['Remove one more 1 bit'] : ['Go on until right equals left', 'Go back to the value before'] } };
      s(2, go ? `${right} > ${left}. So ${right - 1} is in the range too, and ${right} & ${right - 1} loses the lowest 1 bit of ${right}.` : `${right} is not above ${left}, so the loop stops. No more bits need to be removed.`, show(false), [['left', left], ['right', right]], ask);
      if (!go) break;
      const before = right; hist.push(before); right &= right - 1;
      const ask2 = round < 2 ? { ask: { q: `right is ${before}, in binary ${before.toString(2)}. What is right & (right − 1)?`, right: String(right), wrong: others(right, [before - 1, before >> 1, before, left & before], right + 1) } } : {};
      s(3, `${before} & ${before - 1} = ${right}. The lowest 1 bit of ${before}, worth ${before - right}, is gone. Every bit above it stays.`, show(false), [['left', left], ['right', right]], ask2);
      round++;
    }
    s(5, `Return ${right}. ${right === 0 ? 'No bit is 1 in every number of the range.' : left === d.right ? 'The range holds one number, so nothing was removed.' : 'These bits are 1 in every number from ' + left + ' to ' + d.right + '.'}`, show(true), [['answer', right]], { end: true });
    F.res = right; return F;
  },
});

DSA.problem({
  num: 149,
  full: {
    text: [
      'You get a list of points in the plane. Each point is a pair [x, y] of whole numbers, and no point appears twice.',
      'Choose one straight line so that as many of the points as possible lie exactly on it. The line can have any direction: flat, vertical or sloped. The points on it do not have to be next to each other in the list, and the line goes on without end in both directions.',
      'Return the number of points on the best line. Through two points there is always a line, so with two or more points the answer is at least 2. With a single point it is 1.',
    ],
    input: [['points', 'number[][]', 'the points, each one as [x, y]']],
    output: ['number', 'the largest number of points on one straight line'],
    limits: ['1 ≤ points.length ≤ 300', '−10⁴ ≤ x, y ≤ 10⁴', 'All points are different.'],
    fits: d => d.points.length >= 1 && d.points.length <= 300 && d.points.every(p => p.length === 2 && p.every(v => Number.isInteger(v) && Math.abs(v) <= 1e4)) && new Set(d.points.map(p => p.join())).size === d.points.length,
    notes: [
      'The points (0, 0), (2, 1) and (4, 2) lie on one line. So do (0, 0), (1, 2) and (2, 4). No line holds four of the points.',
      'The points (3, 2), (4, 1), (2, 3) and (1, 4) lie on one line: x + y is 5 for each of them. No line holds five of the points.',
      'The points (1, 0), (3, 0) and (2, 0) lie on a flat line. The points (1, 3), (1, 0) and (1, 1) lie on a vertical line. Both hold three points, and no line holds four.',
    ],
  },
  ask: 'You get a list of different points with whole-number coordinates. Return the largest number of points that lie on one straight line.',
  signals: ['Points must be grouped by the line they share.', 'Slopes must be compared exactly, so decimals are risky.', 'There are at most a few hundred points, so O(n²) pairs are allowed.'],
  hints: ['Fix one point. Two other points are on one line with it exactly when they lie in the same direction from it.', 'A direction is a slope: the step in y over the step in x. How do you store 2 over 4 and 1 over 2 as the same thing without decimals?', 'For each point, reduce the steps to every later point by their gcd and fix the sign. Count equal pairs in a map. The best count plus one is the result of that round. Keep the largest.'],
  idea: 'Every line through the fixed point is known by its direction alone. Dividing the two steps by their gcd and fixing the sign gives one exact key for each line. So the map counts the points of a line without rounding errors. Later points are enough: in the round of its first point, the best line has all its other points still ahead.',
  steps: ['For each point i, start an empty map.', 'For each later point j, compute dx and dy from i to j.', 'Divide both by their gcd. If dx is negative, or dx is 0 and dy is negative, flip both signs.', 'Count the key made of dx and dy in the map and remember the largest count.', 'Add 1 to the largest count, for point i itself. This is the result of the round. Keep the largest result over all i.'],
  key: 'Points on one line through a fixed point all have the same direction.',
  recap: ['Fix one point: look at all points after it.', 'Compute the direction: steps in x and y, divided by their greatest common divisor.', 'Make the sign the same for both directions: then count each direction in a map.', 'Best line: highest count plus 1 for the fixed point. Keep the largest.'],
  cx: 'O(n² log m) time: every pair of points is handled once, and its gcd takes O(log m) steps for coordinates up to m. O(n) space for the map.',
  traps: ['Using dy / dx as a decimal key. A vertical line divides by zero and gives Infinity or −Infinity, so one line can get two keys. With very large coordinates two slopes can also round to the same number.', 'Not fixing the sign. The steps 1, 2 and −1, −2 are the same line but give different keys. It fails when the fixed point stands between two others.', 'Forgetting to add 1 for the fixed point itself. Two points then give 1, not 2.', 'Keeping one map for all points. Parallel lines then share a key: (0, 0), (1, 1), (0, 1), (1, 2) give 3, not 2.'],
  follow: 'What if equal points are allowed? Both steps are then 0, so there is no direction and the gcd is 0. Count the copies of the fixed point apart, and add them to the best line through it.',
  fn: 'maxPoints',
  code: [
    'function maxPoints(points) {',
    '  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));',
    '  let best = 0;',
    '  for (let i = 0; i < points.length; i++) {',
    '    const count = new Map();          // direction from point i -> points seen there',
    '    let most = 0;',
    '    for (let j = i + 1; j < points.length; j++) {',
    '      let dx = points[j][0] - points[i][0];',
    '      let dy = points[j][1] - points[i][1];',
    '      const g = gcd(Math.abs(dx), Math.abs(dy));',
    '      dx /= g; dy /= g;                 // smallest whole-number form',
    '      if (dx < 0 || (dx === 0 && dy < 0)) { dx = -dx; dy = -dy; }   // one sign per line',
    "      const key = dx + ',' + dy;",
    '      count.set(key, (count.get(key) || 0) + 1);',
    '      most = Math.max(most, count.get(key));',
    '    }',
    '    best = Math.max(best, most + 1);    // + 1 for point i itself',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.points),
  presets: [{ points: [[0, 0], [2, 1], [1, 2], [4, 2], [2, 4]] }, { points: [[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]] }, { points: [[1, 3], [1, 0], [3, 0], [1, 1], [2, 0]] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 6), seen = new Set(), points = []; while (points.length < n) { const p = R(2, 0, 4); if (!seen.has(p.join())) { seen.add(p.join()); points.push(p); } } return { points }; },
  tests: [[{ points: [[0, 0], [1, 1], [1, -1]] }, 2], [{ points: [[1, 1], [2, 2], [3, 3]] }, 3], [{ points: [[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]] }, 4], [{ points: [[0, 0]] }, 1], [{ points: [[0, 0], [5, -7]] }, 2], [{ points: [[2, 0], [2, 5], [2, -3], [1, 1]] }, 3], [{ points: [[0, 0], [-1, -1], [1, 1], [2, 3]] }, 3], [{ points: [[0, 0], [4, 6], [-2, -3], [2, 3], [1, 1]] }, 4]],
  // Slow and independent: take every pair, then test every point with a cross product. No slopes, no map.
  brute: d => { const p = d.points, n = p.length; let best = Math.min(n, 1); for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { let c = 0; for (let k = 0; k < n; k++) if ((p[b][0] - p[a][0]) * (p[k][1] - p[a][1]) === (p[b][1] - p[a][1]) * (p[k][0] - p[a][0])) c++; best = Math.max(best, c); } return best; },
  run(d) {
    const p = d.points, n = p.length, F = [], s = rec(F);
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), xr = Math.max(...xs) - x0, yr = Math.max(...ys) - y0;
    const P = k => `point ${k} (${p[k][0]}, ${p[k][1]})`;
    let best = 0, count = new Map(), keys = {}, asks = 0;
    const show = (i, j, key) => [
      GR('points (number = index)', p.map((q, k) => ({ id: k, v: k, x: xr ? 0.08 + 0.84 * (q[0] - x0) / xr : 0.5, y: yr ? 0.92 - 0.84 * (q[1] - y0) / yr : 0.5, c: k === i ? 'hit' : k === j ? 'on' : k < i ? 'pre' : key !== undefined && keys[k] === key ? 'sel' : '', lab: `(${q[0]}, ${q[1]})` })),
        Object.keys(keys).map(Number).filter(k => k !== j || key !== undefined).map(k => ({ a: i, b: k, c: key !== undefined && keys[k] === key ? 'on' : '' })).concat(j >= 0 && key === undefined ? [{ a: i, b: j, c: 'on' }] : [])),
      L(i >= 0 && i < n ? `count: direction from point ${i} → points seen there` : 'count', [...count].map(([k, v]) => `${k} → ${v}`)),
    ];
    s(3, `best = 0. ${n === 1 ? 'The only point takes' : `Each of the ${n} points takes`} a turn as the fixed point. Lines through it are told apart by direction.`, show(-1, -1), [['best', best]]);
    for (let i = 0; i < n; i++) {
      count = new Map(); keys = {}; let most = 0;
      s(6, `Now ${P(i)} is the fixed point. A new map counts the directions to the later points.${i === n - 1 ? ' No later point is left.' : ''}`, show(i, -1), [['i', i], ['most', most], ['best', best]]);
      for (let j = i + 1; j < n; j++) {
        let dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1]; const rx = dx, ry = dy, g = gcd(Math.abs(dx), Math.abs(dy));
        dx /= g; dy /= g; const flipped = dx < 0 || (dx === 0 && dy < 0);
        if (flipped) { dx = -dx + 0; dy = -dy + 0; }
        const key = dx + ',' + dy;
        const ask = (g > 1 || flipped || (i === 0 && j === 1)) && asks++ < 5 ? { ask: { q: `dx = ${rx}, dy = ${ry} and their gcd is ${g}. Which key is stored for this direction?`, right: key, wrong: others(key, [`${rx},${ry}`, `${rx / g},${ry / g}`, `${dy},${dx}`, `${-dx + 0},${-dy + 0}`], `${dx + 1},${dy}`) } } : {};
        s(13, `From ${P(i)} to ${P(j)}: dx = ${rx}, dy = ${ry}. ${g > 1 ? `Their gcd is ${g}, so divide both: ${rx / g} and ${ry / g}.` : 'Their gcd is 1, so there is nothing to divide.'}${flipped ? ' Flip both signs, so that opposite steps look the same.' : ''} The key is "${key}".`, show(i, j), [['i', i], ['j', j], ['dx', dx], ['dy', dy], ['key', key]], ask);
        count.set(key, (count.get(key) || 0) + 1); most = Math.max(most, count.get(key)); 
        const c = count.get(key), mates = Object.keys(keys).filter(k => keys[k] === key); keys[j] = key;
        s(15, `count["${key}"] = ${c}. ${c > 1 ? `Point ${j} is on one line with point ${i} and point${c > 2 ? 's' : ''} ${mates.join(', ')}.` : `Point ${j} is the first point of this round in this direction.`} most = ${most}.`, show(i, j, key), [['key', key], ['most', most], ['best', best]]);
      }
      const was = best; best = Math.max(best, most + 1);
      s(17, `${i === n - 1 ? `No point comes after point ${i}, so this round counts only point ${i} itself: 0 + 1 = 1.` : `Counting only point ${i} and the points after it, the fullest line through it has ${most} + 1 = ${most + 1} points.`} best ${best > was ? 'rises to' : 'stays'} ${best}.`, show(i, -1), [['i', i], ['most', most], ['best', best]]);
    }
    count = new Map(); keys = {};
    s(19, `Every point had its turn. At most ${best} point${best === 1 ? ' lies' : 's lie'} on one line.`, show(n, -1), [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 7,
  full: {
    text: [
      'You get a whole number x that fits in a signed 32-bit number. Write its digits in the opposite order and return the number you get.',
      ['The sign stays: −123 becomes −321.', 'Zeros that land at the front disappear: 120 becomes 21.', 'If the turned number is smaller than −2³¹ or larger than 2³¹ − 1, return 0.'],
      'Work as if your machine had no type larger than 32 bits. So a value outside this range must not appear at any step of the calculation, not even for a moment.',
    ],
    input: [['x', 'number', 'the number to turn around; it can be negative or 0']],
    output: ['number', 'the number with its digits in the opposite order, or 0 if it does not fit in 32 bits'],
    limits: ['−2³¹ ≤ x ≤ 2³¹ − 1'],
    fits: d => Number.isInteger(d.x) && d.x >= -(2 ** 31) && d.x <= 2 ** 31 - 1,
    notes: [
      'The digits 1, 2, 3, 4 in the opposite order are 4, 3, 2, 1. The number 4321 fits, so it is the answer.',
      'The digits turn into 021. The zero at the front disappears and the minus sign stays, so the result is −21.',
      'The turned number would be 9646324351. The largest allowed number is 2147483647, so the answer is 0.',
    ],
  },
  ask: 'Reverse the digits of a signed 32-bit whole number and keep its sign. If the reversed number does not fit in 32 bits, return 0. Assume you cannot store anything bigger than 32 bits.',
  signals: ['A number must be taken apart digit by digit.', 'The result can leave the 32-bit range, and you must notice that before it happens.'],
  hints: ['Which digit of the number is the easiest to read with arithmetic alone?', 'The remainder after dividing by 10 is the last digit. Dividing by 10 and rounding down removes it.', 'Take digits off the end and push each onto the result: result × 10 + digit. Before each push, check that the new value will not pass the 32-bit limit.'],
  idea: 'The last digit of the input becomes the first digit of the result. Each push moves the earlier digits one place left, so they end in reverse order. The limit test is done on the value before the push, so no push ever builds a number above the limit. Only the positive form of −2³¹ is above it: see the trap about it.',
  steps: ['Work on the absolute value and remember the sign.', 'Take the last digit: digit = rest % 10, then rest = floor of rest / 10.', 'If rev is greater than (MAX − digit) / 10, the push would pass the limit: return 0.', 'Otherwise rev = rev × 10 + digit.', 'When rest is 0, return rev with the sign of x.'],
  key: 'Take digits from the end and put them on the new number. Check the limit before each step.',
  recap: ['Remember the sign: work with the positive number.', 'Take the last digit off: it is the next digit of the result.', 'Check first: if one more digit would pass the 32-bit limit, return 0.', 'Result times 10 plus the digit: repeat until nothing is left. Then put the sign back.'],
  cx: 'O(number of digits) time, because each round removes one digit: at most 10 rounds. O(1) space, only a few numbers.',
  traps: ['Checking the limit after the push. In a 32-bit language the value has already overflowed by then.', 'Using Math.floor on a negative number. It rounds away from zero: −12 becomes −2, then −1, and it stays −1 forever. Work on the absolute value or use Math.trunc.', 'Dividing by 10 without rounding down. 12 becomes 1.2, the digits become fractions, and even 12 gives 0.', 'Forgetting that the positive form of −2³¹ does not fit in 32 bits. JavaScript has room for it, so our code works. In a 32-bit language, test for this input first and return 0.', 'Turning the text around with its sign. −12 becomes "21-", which is not a number.'],
  follow: 'Is one limit enough for both signs? Yes. The negative limit is one larger, but a reversed number that large would need an input outside the 32-bit range. Palindrome Number (9) uses the same loop.',
  fn: 'reverse',
  code: [
    'function reverse(x) {',
    '  const MAX = 2 ** 31 - 1;',
    '  let rest = Math.abs(x), rev = 0;',
    '  while (rest > 0) {',
    '    const digit = rest % 10;                  // read the last digit',
    '    rest = Math.floor(rest / 10);             // and remove it',
    '    if (rev > (MAX - digit) / 10) return 0;   // rev * 10 + digit would not fit',
    '    rev = rev * 10 + digit;',
    '  }',
    '  return x < 0 ? -rev : rev;',
    '}',
  ],
  call: (f, d) => f(d.x),
  presets: [{ x: 1234 }, { x: -120 }, { x: 1534236469 }],
  gen: () => { const r = Math.random(); if (r < 0.6) return { x: Math.floor(Math.random() * 20001) - 10000 }; if (r < 0.8) return { x: Math.floor(Math.random() * 4294967296) - 2147483648 }; return { x: (Math.random() < 0.5 ? -1 : 1) * (1000000000 + Math.floor(Math.random() * 1147483647)) }; },
  tests: [[{ x: 123 }, 321], [{ x: -123 }, -321], [{ x: 120 }, 21], [{ x: 0 }, 0], [{ x: 7 }, 7], [{ x: 1534236469 }, 0], [{ x: 2147483647 }, 0], [{ x: -2147483648 }, 0], [{ x: 1463847412 }, 2147483641], [{ x: -2147483412 }, -2143847412], [{ x: 1563847412 }, 0]],
  // Slow and independent: reverse the text of the number, then test the range.
  brute: d => { const v = Number(String(Math.abs(d.x)).split('').reverse().join('')) * (d.x < 0 ? -1 : 1); return v > 2147483647 || v < -2147483648 || v === 0 ? 0 : v; },
  run(d) {
    const x = d.x, MAX = 2 ** 31 - 1, F = [], s = rec(F); let rest = Math.abs(x), rev = 0, round = 0, res = null;
    const digits = v => String(v).split('').map(Number);
    const show = (takeLast, bad) => [A('rest (digits still to move)', digits(rest), { cls: k => (rest === 0 ? 'out' : takeLast && k === digits(rest).length - 1 ? 'on' : '') }), A('rev (digits moved so far)', digits(rev), { cls: k => (bad ? 'bad' : rev === 0 ? 'out' : k === digits(rev).length - 1 ? 'hit' : 'pre') })];
    s(3, x < 0 ? `x = ${x} is negative. Work on ${rest} and put the minus sign back at the end. rev starts at 0.` : `rest = ${rest} holds the digits still to move. rev starts at 0.`, show(true), [['rest', rest], ['rev', rev]]);
    while (rest > 0) {
      const from = rest, digit = rest % 10; rest = Math.floor(rest / 10);
      s(6, `The last digit of ${from} is ${digit}. Removing it leaves rest = ${rest}.`, show(false), [['digit', digit], ['rest', rest], ['rev', rev]]);
      const over = rev > (MAX - digit) / 10;
      if (round === 0) s(7, `The limit test: rev = 0 is far below ${MAX}, so the push is safe. The test can only fail when rev is ${Math.floor(MAX / 10)} or more.`, show(false), [['digit', digit], ['rev', rev]]);
      if (rev >= 100000000) {
        const ask = { ask: { q: `rev is ${rev} and the digit is ${digit}. The limit is ${MAX}. Does rev × 10 + ${digit} still fit?`, right: over ? 'No: return 0' : 'Yes: push the digit', wrong: [over ? 'Yes: push the digit' : 'No: return 0'] } };
        if (over) { res = 0; s(7, `${rev} × 10 + ${digit} = ${rev * 10 + digit} is above the limit ${MAX}. The test sees this before the push, so return 0.`, show(false, true), [['digit', digit], ['rev', rev]], Object.assign({ end: true }, ask)); break; }
        s(7, `${rev} × 10 + ${digit} = ${rev * 10 + digit} is not above the limit ${MAX}. The push is safe.`, show(false), [['digit', digit], ['rev', rev]], ask);
      }
      const old = rev; rev = rev * 10 + digit;
      const ask8 = round === 1 || round === 2 ? { ask: { q: `rev is ${old} and the digit is ${digit}. What is rev after the push?`, right: String(rev), wrong: others(rev, [old + digit, Number(String(digit) + String(old)), old * 10], rev + 1) } } : {};
      s(8, `Push the digit: ${old} × 10 + ${digit} = ${rev}.${rest === 0 ? ' rest is 0, so every digit has moved.' : ''}`, show(true), [['rest', rest], ['rev', rev]], ask8);
      round++;
    }
    if (res === null) {
      res = x < 0 ? -rev : rev;
      s(10, x < 0 ? `x was negative, so the answer is −${rev}.` : x === 0 ? 'x is 0. The loop never ran, and the answer is 0.' : `x was positive, so the answer is ${rev}.`, show(false), [['answer', res]], x < 0 ? { end: true, ask: { q: `rest is 0 and rev is ${rev}. x was ${x}. What is returned?`, right: String(res), wrong: others(res, [x, rev, rev + 1], rev + 2) } } : { end: true });
    }
    F.res = res; return F;
  },
});
})();
