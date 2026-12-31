// Arrays and strings, part 1. The model file: every other file in js/problems follows this shape.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/arrays-1.js
(() => {
const chars = s => s.split('').map(c => (c === ' ' ? '␣' : c));

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 189, anim: 'rotate',
  full: {
    text: [
      'You get an array called nums and a whole number k. Rotate the array to the right by k steps.',
      'One step moves every value to the next index. The value at the last index has no next index, so it goes to index 0. Do this step k times.',
      'k can be larger than the array. With k = 0 nothing moves.',
      'Change nums itself and use only O(1) extra memory. The original task returns nothing. Here the changed array is shown as the output.',
    ],
    input: [['nums', 'number[]', 'the values to rotate; repeats are allowed'], ['k', 'number', 'how many steps to the right']],
    output: ['number[]', 'the same array nums, after k steps'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '−2³¹ ≤ nums[i] ≤ 2³¹ − 1', '0 ≤ k ≤ 10⁵'],
    fits: d => d.a.length >= 1 && d.a.length <= 1e5 && d.a.every(v => Number.isInteger(v) && v >= -(2 ** 31) && v < 2 ** 31) && Number.isInteger(d.k) && d.k >= 0 && d.k <= 1e5,
    notes: [
      'The steps give [7, 1, 2, 3, 4, 5, 6], then [6, 7, 1, 2, 3, 4, 5], then [5, 6, 7, 1, 2, 3, 4].',
      'The first four steps give [4, 1, 2, 3], [3, 4, 1, 2], [2, 3, 4, 1] and [1, 2, 3, 4]. Steps five and six give [4, 1, 2, 3] and [3, 4, 1, 2].',
      'The three steps give [2, 5, 8], [8, 2, 5] and [5, 8, 2]. The array looks the same as at the start.',
    ],
  },
  ask: 'Move every value of an array k places to the right. Values that fall off the end come back at the front. Do it inside the same array.',
  signals: ['The words "rotate" and "in place" together.', 'A block from the end must move to the front without a second array.'],
  hints: ['After the rotation, which values sit at the front? Look at where they were before.', 'Reversing the whole array brings those last k values to the front, but in the wrong order.', 'Reverse the whole array, then reverse the first k values, then reverse the rest.'],
  idea: 'The rotation makes two blocks change places: the last k values and the values before them. Reversing everything puts each block in its new place, but backwards. Reversing a block again restores its order, and no value leaves its block. So every value ends in its final place.',
  steps: ['Set k = k % n, because rotating n times changes nothing.', 'Reverse the whole array.', 'Reverse the first k values.', 'Reverse the remaining n − k values.'],
  key: 'Three reversals: the whole array, then the first k, then the rest.',
  recap: ['Make k small: use the remainder of k divided by n, because n steps change nothing.', 'Reverse the whole array: the last k values are now in front, but backwards.', 'Reverse the first k values: their order is right again.', 'Reverse the rest: its order is right again too.'],
  cx: 'O(n) time: every value is moved at most twice. O(1) extra space: each swap works inside the same array.',
  traps: ['Forgetting k % n: k can be larger than the array, and then the reversal runs past its end.', 'Reversing the whole array last instead of first. That rotates to the left: [1, 2, 3, 4, 5] with k = 2 becomes [3, 4, 5, 1, 2].'],
  follow: 'They may ask for a second way: write each value into a new array at index (i + k) % n, then copy that array back into nums. It is easier but uses O(n) space.',
});
DSA.problem({
  num: 54, anim: 'spiral',
  full: {
    text: [
      'You get a grid of numbers called matrix. Return all its values in one list, in the order of a spiral that starts at the top left cell and turns clockwise:',
      ['go right along the top row', 'go down the last column', 'go left along the bottom row', 'go up the first column, and stop below the top row', 'continue in the same way with the cells that are left inside'],
      'Every cell appears in the list exactly once, also when only one row or one column is left. The matrix does not have to be square.',
    ],
    input: [['matrix', 'number[][]', 'the grid, one inner array per row; all rows have the same length']],
    output: ['number[]', 'every value of the matrix, in spiral order'],
    limits: ['1 ≤ number of rows, number of columns ≤ 10', '−100 ≤ matrix[i][j] ≤ 100'],
    fits: d => d.r >= 1 && d.r <= 10 && d.c >= 1 && d.c <= 10 && d.r * d.c <= 100,
    notes: [
      'The outer ring gives 1, 2, 3, 4, then 8, 12, then 11, 10, 9, then 5. The cells left inside are 6 and 7.',
      'The outer ring gives 1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5. The inner square then gives 6, 7, 11, 10.',
      'There is only one column. The top row is the 1, and then the way goes down over 2 and 3. No cell is left for the way back.',
    ],
  },
  ask: 'Return all values of a matrix in spiral order. Go along the top row, down the right side, back along the bottom and up the left side. Then do the same for the inner part.',
  signals: ['You must visit a grid layer by layer, from the outside in.', 'The path turns each time it reaches an edge or a visited cell.'],
  hints: ['Think of the cells not yet visited as a rectangle. What changes after you walk its top row?', 'Keep four numbers: top, bottom, left and right. Each walk along one side moves one of them inward.', 'Walk top row, right column, bottom row, left column. Before the last two walks, check that a row or column is still left.'],
  idea: 'Four borders describe the rectangle that is still unvisited. Walking one side uses it up, so its border moves inward, and the rest is a rectangle again. The top and right walks can use up the last row or column. The two checks then stop the way back from reading it twice. When the borders cross, nothing is left.',
  steps: ['Set top, bottom, left and right to the edges of the matrix.', 'Walk the top row left to right, then top++.', 'Walk the right column top to bottom, then right−−.', 'If top ≤ bottom, walk the bottom row right to left, then bottom−−.', 'If left ≤ right, walk the left column bottom to top, then left++.', 'Repeat while top ≤ bottom and left ≤ right.'],
  key: 'Walk around the edge, move that edge inward, and repeat on the smaller rectangle.',
  recap: ['Set four borders: top, bottom, left and right.', 'Walk the top row, then the right column: after each walk, move that border inward.', 'Check that a row and a column are left: without this check, a single row is read twice.', 'Walk the bottom row back, then the left column up: move those two borders inward too.', 'Repeat: stop when the borders cross.'],
  cx: 'O(rows × columns) time: every cell is read once. O(1) extra space besides the answer: four borders are all we remember.',
  traps: ['Leaving out the check before the left column: the single column [[1], [2], [3]] gives [1, 2, 3, 2]. A single row needs the check before the bottom row in the same way.', 'Moving the wrong border. After the right column, right moves and not bottom. If bottom moves, [[1, 2], [3, 4]] gives [1, 2, 4] and the 3 is lost.'],
  follow: 'Spiral Matrix II asks you to fill a matrix in spiral order. The same four borders work.',
});
DSA.problem({
  num: 73, anim: 'zeroes',
  full: {
    text: [
      'You get a grid of numbers called matrix. For every cell that is 0 in the given matrix, set all cells of its row and all cells of its column to 0.',
      'Only the zeroes of the given matrix count. A cell that you change to 0 on the way does not clear another row or column. All other cells keep their value.',
      'Change the matrix itself. The best answer uses only O(1) extra memory. The original task returns nothing. Here the changed matrix is shown as the output.',
    ],
    input: [['matrix', 'number[][]', 'the grid, one inner array per row; all rows have the same length']],
    output: ['number[][]', 'the same matrix, with the rows and columns cleared'],
    limits: ['1 ≤ number of rows, number of columns ≤ 200', '−2³¹ ≤ matrix[i][j] ≤ 2³¹ − 1'],
    fits: d => d.m.length >= 1 && d.m.length <= 200 && d.m[0].length >= 1 && d.m[0].length <= 200 && d.m.every(r => r.length === d.m[0].length && r.every(v => Number.isInteger(v) && v >= -(2 ** 31) && v < 2 ** 31)),
    notes: [
      'Counted from 0, the zeroes are at row 0, column 2 and at row 2, column 1. So rows 0 and 2 and columns 1 and 2 are cleared. Only the 5 and the 8 are in none of them.',
      'Both zeroes are in row 0, one in column 0 and one in column 3. That row and those two columns are cleared. The cells 4, 5, 3 and 1 keep their values.',
      'The only 0 is in the middle. The middle row and the middle column are cleared, and the four corners stay 1.',
    ],
  },
  ask: 'If a cell of a matrix is 0, set its whole row and whole column to 0. Change the matrix itself.',
  signals: ['You must remember facts about rows and columns but may not use extra arrays.', 'Changing cells too early would create new zeroes that were not in the input.'],
  hints: ['If you set zeroes while scanning, later cells see zeroes that you created. So first remember, then change.', 'You need one mark per row and one per column. The first row and first column have exactly that many cells.', 'Use the first row and column as the marks. Keep two extra flags to remember whether they themselves had a zero.'],
  idea: 'The first cell of each row and the top cell of each column become the marks. The marks are written first and read later, so no new zero is mistaken for an original one. A marked cell loses nothing: its whole row or column must become 0 anyway. Only the first row and column stay in doubt, because a mark there looks like a zero of the input. So two flags save their own state before the first mark.',
  steps: ['Remember whether the first row has a zero, and whether the first column has one.', 'For every other cell that is 0, write 0 into the start of its row and the top of its column.', 'For every other cell, set it to 0 if its row mark or column mark is 0.', 'Last, clear the first row and first column if their flags say so.'],
  key: 'Use the first row and the first column as a notebook for which lines must become zero.',
  recap: ['Check the notebook first: remember if the first row or first column already has a zero.', 'Mark: for every zero inside, put a zero at the start of its row and the top of its column.', 'Fill the inside: a cell becomes zero if its row mark or its column mark is zero.', 'The first row and column come last: clear them only if they had a zero at the start.'],
  cx: 'O(rows × columns) time: each cell is visited a few times at most. O(1) extra space: the marks sit in the matrix, and only two flags are added.',
  traps: ['Clearing the first row before the marks are used: all its cells are 0 then, so every column looks marked. [[0, 3], [2, 2]] becomes all zeroes, and the last 2 is lost.', 'Using one flag for both the first row and the first column. In [[3, 1], [0, 2]] only the first column has a zero. A shared flag clears the first row too, and the 1 is lost.'],
  follow: 'A simpler version with two arrays of marks uses O(rows + columns) space. Say it first, then improve it. You can also save one flag by letting the corner cell speak for the first row and filling from the bottom row up.',
});
DSA.problem({
  num: 169, anim: 'bm',
  full: {
    text: [
      'You get an array called nums with n values. One value fills more than half of the array: it appears more than n / 2 times. Return that value.',
      'Such a value always exists, so you do not have to handle an input without one. There can be only one, because two values cannot both fill more than half.',
      'The values are in no special order. Try to use O(n) time and O(1) extra memory.',
    ],
    input: [['nums', 'number[]', 'the values, in any order']],
    output: ['number', 'the value that appears more than n / 2 times'],
    limits: ['1 ≤ nums.length ≤ 5 × 10⁴', '−10⁹ ≤ nums[i] ≤ 10⁹', 'One value appears more than nums.length / 2 times.'],
    fits: d => d.a.length >= 1 && d.a.length <= 5e4 && d.a.every(v => Number.isInteger(v) && Math.abs(v) <= 1e9) && d.a.some(v => d.a.filter(x => x === v).length > d.a.length / 2),
    notes: [
      'The value 2 appears 4 times in 7 places, and half of 7 is 3.5. The value 1 appears only 3 times.',
      'The value 4 appears 3 times in 5 places, and half of 5 is 2.5.',
      'The array has one place, and 6 fills it. One is more than half of one.',
    ],
  },
  ask: 'Find the value that appears more than half the time in an array. Such a value always exists.',
  signals: ['One value is guaranteed to fill more than half of the array.', 'They ask for O(1) extra space. A map of counts gives the right answer, but it needs O(n).'],
  hints: ['A map of counts works, but it needs O(n) space. The majority has more copies than all other values together. How could you use that lead?', 'Pair each copy of the majority value with a different value and remove both. Some majority copies are always left.', 'Keep one candidate and a count. Same value: count up. Different value: count down. At zero, take the current value as the new candidate.'],
  idea: 'Each step down cancels a pair of two different values. Such a pair holds at most one copy of the majority value. The majority fills more than half of the array, so there are too few pairs to use up all its copies. All values that are not cancelled at the end are equal to the candidate. So the candidate is the majority.',
  steps: ['Start with count = 0.', 'For each value: if count is 0, make it the candidate.', 'Add 1 to count if the value equals the candidate, otherwise subtract 1.', 'Return the candidate.'],
  key: 'Let different values cancel each other. The majority has too many copies to be cancelled.',
  recap: ['Keep one candidate and a count: start with a count of 0.', 'Count is 0: the current value becomes the new candidate.', 'Same value adds 1, a different value takes 1 away: this is the cancelling.', 'Return the candidate: it is the one that survives.'],
  cx: 'O(n) time: one pass over the array. O(1) space: only one candidate and one count.',
  traps: ['Leaving out the second pass when a majority is not promised. For [1, 2] the code returns 1, but 1 does not fill more than half.', 'Changing the candidate only when the count is below 0. At 0, no copy of the old candidate is left, so the next value must take over. With this bug, [2] returns null.'],
  follow: 'Majority Element II (more than n/3 times) keeps two candidates and two counts, then checks both.',
});
DSA.problem({
  num: 448,
  same: DSA.same.unordered, anim: 'disap',
  full: {
    text: [
      'You get an array called nums of length n. Every value in it is a whole number from 1 to n. Some values may appear more than once, so others may not appear at all.',
      'Return all numbers from 1 to n that do not appear in nums. If every number is there, return an empty list. Any order is accepted; here the list goes from small to large.',
      'Try to use O(n) time and no extra memory besides the returned list. You may change nums.',
    ],
    input: [['nums', 'number[]', 'n values between 1 and n, in any order']],
    output: ['number[]', 'the numbers from 1 to n that are missing in nums'],
    limits: ['1 ≤ n ≤ 10⁵, where n = nums.length', '1 ≤ nums[i] ≤ n'],
    fits: d => d.a.length >= 1 && d.a.length <= 1e5 && d.a.every(v => Number.isInteger(v) && v >= 1 && v <= d.a.length),
    notes: [
      'There are 8 values, so the numbers 1 to 8 are asked for. 1, 2, 4, 5, 6 and 7 appear. 3 and 8 do not.',
      'There are 3 values, so the numbers are 1, 2 and 3. Only 3 appears.',
      'There are 3 values, and 1, 2 and 3 all appear. Nothing is missing, so the list is empty.',
    ],
  },
  ask: 'An array of length n holds values from 1 to n, some of them more than once. Return the values from 1 to n that never appear.',
  signals: ['Values are in the range 1 to n and the array has n places.', 'They ask for no extra space, so a set is not allowed.'],
  hints: ['There are n places, and the values go from 1 to n. How could the array itself remember which values you have seen?', 'Value v points at index v − 1. You can leave a mark there without losing the number stored there.', 'Make the number at index v − 1 negative. In a second pass, every index that is still positive was never pointed at.'],
  idea: 'Each value v owns the place at index v − 1. All numbers start positive, so a minus sign there can say that v was seen. The number itself stays readable with Math.abs. A place that is still positive at the end was never pointed at, so its value is missing.',
  steps: ['For each value v, take i = |v| − 1.', 'If a[i] is positive, make it negative.', 'Walk the array again: every index i with a positive a[i] gives the missing value i + 1.'],
  key: 'Use the minus sign as a tick: a negative value means "this number was seen".',
  recap: ['Read a value without its sign: value 4 belongs to place 3.', 'Tick that place: make the number stored there negative. The size of the number stays readable.', 'Walk again: every place that is still positive belongs to a missing number.'],
  cx: 'O(n) time: two passes over the array. O(1) extra space besides the answer: the marks are the signs of the input itself.',
  traps: ['Reading a value without Math.abs after it has been made negative. The index is then outside the array, and the mark is lost.', 'Flipping the sign again when a value appears a second time: the mark is gone. For [2, 2] the code then reports 1 and 2, but only 1 is missing.'],
  follow: 'Find All Duplicates uses the same marks: a place that is already negative means the value was seen before.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 151,
  full: {
    text: [
      'You get a text s made of words and spaces. A word is a run of characters without a space. Return the same words in the opposite order: the last word comes first.',
      'The input may have spaces before the first word, after the last word, and more than one space between two words. The result must not. It has exactly one space between two words, and no space at the start or at the end.',
      'The letters inside each word keep their order.',
    ],
    input: [['s', 'string', 'the text; it may have extra spaces']],
    output: ['string', 'the words in opposite order, joined by single spaces'],
    limits: ['1 ≤ s.length ≤ 10⁴', 's holds letters, digits, punctuation marks and spaces.', 's has at least one word.'],
    fits: d => d.s.length >= 1 && d.s.length <= 1e4 && /^[\x20-\x7e]*$/.test(d.s) && /[^ ]/.test(d.s),
    notes: [
      'The words are the, sky, is, blue. From last to first they are blue, is, sky, the.',
      'The words are hello and world. The spaces at both ends and the double space in the middle are not kept.',
      'There is only one word, so the result is that word.',
    ],
  },
  ask: 'Return the words of a sentence in reverse order, joined by single spaces. The input can have extra spaces at the start, at the end and between words.',
  signals: ['Word order is reversed but the letters inside each word stay the same.', 'Extra spaces must disappear from the result.'],
  hints: ['The last word of the input is the first word of the answer. From which end should you read?', 'Reading from the right, skip spaces until you hit a letter. That letter is the end of a word.', 'Keep moving left until the next space to find where the word starts. Copy the word, then repeat from there.'],
  idea: 'Reading from the right meets the words in exactly the order the answer needs. Skipping spaces before each word removes all the extra ones, so no cleanup is needed later.',
  steps: ['Start i at the last character.', 'Move i left over spaces. If i is before the start now, no word is left, so stop.', 'Set j = i and move j left until a space or the start.', 'The word is s[j + 1 .. i]. Add it to the list.', 'Continue from i = j. At the end, join the list with single spaces.'],
  key: 'Read from the right and collect whole words. They come out in the order you need.',
  recap: ['Skip spaces: start at the end and move left to the last letter of a word.', 'Find the start of the word: keep moving left until a space.', 'Save the word: add it to the list, then look for the next one.', 'Join the list with one space: extra spaces are already gone.'],
  cx: 'O(n) time: i and j only move left, so no character is scanned again and again. O(n) space for the words and the answer.',
  traps: ['Joining with a space after every word leaves one extra space at the end.', 'split(" ") keeps empty strings between double spaces. Filter them out if you use it.', 'Not stopping when only the spaces before the first word are left. An empty word then goes into the list, and the answer ends with a space.'],
  follow: 'With an array of characters and O(1) extra space: remove the extra spaces in place, reverse the whole array, then reverse each word. That is the "reverse three times" idea from 189.',
  fn: 'reverseWords',
  code: [
    'function reverseWords(s) {',
    '  const out = [];',
    '  let i = s.length - 1;',
    '  while (i >= 0) {',
    "    while (i >= 0 && s[i] === ' ') i--;     // skip spaces",
    '    if (i < 0) break;',
    '    let j = i;',
    "    while (j >= 0 && s[j] !== ' ') j--;     // walk to the start of the word",
    '    out.push(s.slice(j + 1, i + 1));',
    '    i = j;',
    '  }',
    "  return out.join(' ');",
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'the sky is blue' }, { s: '  hello  world ' }, { s: 'a' }],
  gen: () => { const w = ['go', 'sun', 'a', 'code', 'is', 'fun', 'ok']; const sp = () => ' '.repeat(Math.floor(Math.random() * 3)); const n = 1 + Math.floor(Math.random() * 4); let s = sp(); for (let k = 0; k < n; k++) s += pick(w) + (k < n - 1 ? ' ' + sp() : sp()); return { s }; },
  tests: [[{ s: 'the sky is blue' }, 'blue is sky the'], [{ s: '  hello world  ' }, 'world hello'], [{ s: 'a good   example' }, 'example good a'], [{ s: 'a' }, 'a']],
  brute: d => d.s.split(' ').filter(w => w !== '').reverse().join(' '),
  run(d) {
    const s0 = d.s, F = [], s = rec(F), out = []; let i = s0.length - 1, j = i;
    const show = (lo, hi) => [A('s', chars(s0), { cls: x => (x >= lo && x <= hi ? 'sel' : x > i ? 'pre' : ''), ptrs: [{ n: 'i', i, c: 'p1' }].concat(j >= 0 && j !== i ? [{ n: 'j', i: j, c: 'p2' }] : []).filter(p => p.i >= 0) }), L('out', out)];
    s(3, 'Start at the right end. The last word of the input must come first in the answer.', show(1, 0), [['i', i]]);
    while (i >= 0) {
      const before = i; while (i >= 0 && s0[i] === ' ') i--; j = i;
      if (before !== i) s(5, `Skipped ${before - i > 1 ? `${before - i} spaces` : `the space at index ${before}`}. ${i < 0 ? 'Nothing is left to read.' : `i is on "${s0[i]}" now, the last letter of the next word.`}`, show(1, 0), [['i', i]], before - i > 1 ? { ask: { q: `i is at index ${before}, and ${before - i} spaces stand side by side here. What do they add to out?`, right: 'Nothing', wrong: ['One empty word', 'One space'] } } : {});
      if (i < 0) { s(6, 'Only spaces were left, so the loop stops.', show(1, 0), [['i', i]]); break; }
      while (j >= 0 && s0[j] !== ' ') j--;
      const word = s0.slice(j + 1, i + 1);
      s(8, `j walked left to ${j < 0 ? 'before the start' : 'the space at index ' + j}. The word is s[${j + 1}..${i}].`, show(j + 1, i), [['i', i], ['j', j]], { ask: { q: `i stays at index ${i}. j moves left and stops ${j < 0 ? 'before the start, at −1' : `on the space at index ${j}`}. Which indexes belong to the word?`, right: `${j + 1} to ${i}`, wrong: [`${j < 0 ? '−1' : j} to ${i}`, `${j + 1} to ${i + 1}`] } });
      out.push(word);
      s(9, `Add "${word}" to out. ${j < 0 ? 'The start of the text is reached.' : `Then i jumps to index ${j}, where j stopped.`}`, show(j + 1, i), [['i', i], ['j', j]]);
      i = j;
    }
    s(12, `Join with single spaces: "${out.join(' ')}".`, [A('s', chars(s0), { cls: () => 'pre' }), L('out', out)], [], { end: true });
    F.res = out.join(' '); return F;
  },
});

DSA.problem({
  num: 121,
  full: {
    text: [
      'You get an array called prices. prices[i] is the price of one share of a stock on day i.',
      'You may buy one share on one day and sell it on a later day. You cannot sell before you buy, and you can do this only once. The profit is the selling price minus the buying price.',
      'Return the largest profit you can make. You may also do nothing, so the answer is 0 when no trade makes a profit.',
    ],
    input: [['prices', 'number[]', 'the price of each day, in the order of the days']],
    output: ['number', 'the largest profit from one buy and one later sale, or 0'],
    limits: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴'],
    fits: d => d.prices.length >= 1 && d.prices.length <= 1e5 && d.prices.every(v => Number.isInteger(v) && v >= 0 && v <= 1e4),
    notes: [
      'Buy at 2 and sell at 8 two days later: 8 − 2 = 6. The price 1 is lower, but no day comes after it.',
      'Buy at 3 and sell at 9 on the next day: 9 − 3 = 6. Buying at 1 and selling at 5 gives only 4. Buying at 1 and selling at 9 is not possible, because the 9 comes first.',
      'The price falls every day, so every trade loses money. The best choice is no trade, with profit 0.',
    ],
  },
  ask: 'You get the price of a stock for each day. Buy on one day and sell on a later day. Return the largest profit you can make, or 0 if no profit is possible.',
  signals: ['You need the best pair where the first item comes before the second.', 'One pass should be enough, because only the smallest earlier value matters.'],
  hints: ['If you sell on day i, which earlier day is the best one to have bought on?', 'It is the cheapest day so far. You do not need to remember any other day.', 'Walk left to right. Keep the lowest price seen so far, and compare today’s price minus that with the best profit.'],
  idea: 'For every selling day, the best buying day is the cheapest day before it. One number remembers that cheapest price, so every selling day is checked in one step.',
  steps: ['Set low to the first price and best to 0.', 'For each later price: if it is below low, it becomes the new low.', 'Otherwise compute price − low and keep the larger of that and best.', 'Return best.'],
  key: 'For every selling day, only the cheapest day before it matters.',
  recap: ['Remember the lowest price so far: start with the first day.', 'Sell in your head every day: profit is today’s price minus that lowest price.', 'Keep the best profit: if no day gives a profit, the answer stays 0.'],
  cx: 'O(n) time: one pass over the prices. O(1) space: only the lowest price and the best profit are kept.',
  traps: ['Taking the global maximum minus the global minimum: the minimum may come after the maximum. For [3, 9, 1, 5] that gives 8, but the answer is 6.', 'Starting best with the first difference instead of 0. When prices only fall, as in [7, 6, 4], that returns −1, but doing nothing gives 0.'],
  follow: 'With as many trades as you like (122), add up every rise from one day to the next.',
  fn: 'maxProfit',
  code: [
    'function maxProfit(prices) {',
    '  let low = prices[0], best = 0;',
    '  for (let i = 1; i < prices.length; i++) {',
    '    if (prices[i] < low) low = prices[i];                // a cheaper day to buy',
    '    else best = Math.max(best, prices[i] - low);         // sell today',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.prices),
  presets: [{ prices: [4, 6, 7, 2, 5, 8, 1] }, { prices: [3, 9, 1, 5] }, { prices: [7, 6, 4, 3, 1] }],
  gen: () => ({ prices: R(1 + Math.floor(Math.random() * 8), 1, 9) }),
  tests: [[{ prices: [7, 1, 5, 3, 6, 4] }, 5], [{ prices: [7, 6, 4, 3, 1] }, 0], [{ prices: [2, 4, 1] }, 2], [{ prices: [5] }, 0]],
  brute: d => { let best = 0; for (let i = 0; i < d.prices.length; i++) for (let j = i + 1; j < d.prices.length; j++) best = Math.max(best, d.prices[j] - d.prices[i]); return best; },
  run(d) {
    const p = d.prices, F = [], s = rec(F); let low = p[0], lowAt = 0, best = 0, buy = -1, sell = -1;
    const show = i => [B('prices', p, { cls: x => (x === i ? 'on' : x === lowAt ? 'sel' : x === buy || x === sell ? 'hit' : x > i ? '' : 'pre'), ptrs: [{ n: 'low', i: lowAt, c: 'p2' }].concat(i < p.length ? [{ n: 'i', i, c: 'p1' }] : []) })];
    s(2, `The first price, ${low}, is the lowest so far. No sale yet, so best = 0.`, show(0), [['low', low], ['best', best]]);
    for (let i = 1; i < p.length; i++) {
      const ask = i <= 4 ? { ask: { q: `Day ${i}: price ${p[i]}, lowest so far ${low}. What happens?`, right: p[i] < low ? 'It becomes the new lowest price' : 'Check the profit of selling today', wrong: [p[i] < low ? 'Check the profit of selling today' : 'It becomes the new lowest price'] } } : {};
      if (p[i] < low) { low = p[i]; lowAt = i; s(4, `${p[i]} is cheaper than every day before, so later days compare with ${p[i]}. The best profit so far, ${best}, stays.`, show(i), [['low', low], ['best', best]], ask); }
      else { const gain = p[i] - low; if (gain > best) { best = gain; buy = lowAt; sell = i; } s(5, `Selling today gives ${p[i]} − ${low} = ${gain}. ${gain === best && sell === i ? 'That is the best so far.' : 'Not better than ' + best + '.'}`, show(i), [['low', low], ['best', best]], ask); }
    }
    s(7, best ? `Best profit is ${best}: buy at ${p[buy]}, sell at ${p[sell]}.` : 'Prices never rose after a cheaper day, so the answer is 0.', show(p.length), [['best', best]], { end: true });
    F.res = best; return F;
  },
});

DSA.problem({
  num: 13,
  full: {
    text: [
      'You get a Roman numeral as a string s. Return the number it stands for.',
      'Each letter has a value: I is 1, V is 5, X is 10, L is 50, C is 100, D is 500 and M is 1000. Normally the letters go from large to small, and their values are added. So VIII is 5 + 1 + 1 + 1 = 8.',
      'Six pairs are different. In them a smaller letter stands before a larger one and is subtracted:',
      ['IV is 4 and IX is 9', 'XL is 40 and XC is 90', 'CD is 400 and CM is 900'],
      'The input is always a correct Roman numeral, so you do not have to check it.',
    ],
    input: [['s', 'string', 'a correct Roman numeral in capital letters']],
    output: ['number', 'the value of the numeral'],
    limits: ['1 ≤ s.length ≤ 15', 's holds only the letters I, V, X, L, C, D and M.', 's is a correct numeral for a number from 1 to 3999.'],
    fits: d => d.s.length >= 1 && d.s.length <= 15 && /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(d.s),
    notes: [
      'M is 1000, CM is 900, XC is 90 and IV is 4. Together that is 1994.',
      'L is 50, V is 5, and the three letters I add 3. Together that is 58.',
      'I stands before the larger X, so this is the pair for 9.',
    ],
  },
  ask: 'Turn a Roman numeral such as "MCMXCIV" into a number. A smaller letter in front of a bigger one is subtracted, as in IV = 4.',
  signals: ['Each symbol has a fixed value: a lookup table.', 'One special rule depends only on the next symbol.'],
  hints: ['Most letters are added. When is a letter subtracted instead?', 'A letter is subtracted when the letter right after it is worth more.', 'Walk left to right with a table of values. Compare each value with the next one: smaller means subtract, otherwise add.'],
  idea: 'In a valid numeral, values go from big to small. The only break in that order is a subtracting pair, so looking one letter ahead is enough to decide between adding and subtracting.',
  steps: ['Make a table from each letter to its value.', 'For each letter, read its value and the value of the next letter (0 at the end).', 'If its value is smaller than the next, subtract it. Otherwise add it.'],
  key: 'A letter smaller than the next one is subtracted. Every other letter is added.',
  recap: ['Know the value of each letter: I 1, V 5, X 10, L 50, C 100, D 500, M 1000.', 'Look one letter ahead: compare this value with the next one.', 'Smaller than the next: subtract it, like the I in IV. Otherwise add it.'],
  cx: 'O(n) time: each letter is read once. O(1) space: the table always has seven entries.',
  traps: ['Comparing with the letter before instead of the letter after. The I in VI is smaller than the V before it, so VI becomes 4 instead of 6.', 'Adding the whole pair at once, and then the larger letter again on its own turn. IV becomes 4 + 5 = 9.'],
  follow: 'The opposite direction is 12 Integer to Roman: take the largest table entry that fits, again and again. The six pairs, such as CM = 900 and IV = 4, must be in that table too.',
  fn: 'romanToInt',
  code: [
    'function romanToInt(s) {',
    '  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };',
    '  let total = 0;',
    '  for (let i = 0; i < s.length; i++) {',
    '    const cur = val[s[i]], next = val[s[i + 1]] || 0;',
    '    if (cur < next) total -= cur;      // smaller before bigger: subtract',
    '    else total += cur;',
    '  }',
    '  return total;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'MCMXCIV' }, { s: 'LVIII' }, { s: 'IX' }],
  gen: () => { let n = 1 + Math.floor(Math.random() * 3999), s = ''; [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([v, r]) => { while (n >= v) { s += r; n -= v; } }); return { s }; },
  tests: [[{ s: 'III' }, 3], [{ s: 'LVIII' }, 58], [{ s: 'MCMXCIV' }, 1994], [{ s: 'I' }, 1]],
  // Slow and independent: write every number from 1 to 3999 as a numeral and find the one that matches.
  brute: d => { const ones = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'], tens = ['', 'X', 'XX', 'XXX', 'XL', 'L', 'LX', 'LXX', 'LXXX', 'XC'], hund = ['', 'C', 'CC', 'CCC', 'CD', 'D', 'DC', 'DCC', 'DCCC', 'CM'], thou = ['', 'M', 'MM', 'MMM']; for (let n = 1; n < 4000; n++) if (thou[Math.floor(n / 1000)] + hund[Math.floor(n / 100) % 10] + tens[Math.floor(n / 10) % 10] + ones[n % 10] === d.s) return n; return -1; },
  run(d) {
    const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, str = d.s, F = [], s = rec(F), sign = []; let total = 0;
    const show = i => [A('s', str.split(''), { cls: x => (x === i ? 'on' : x === i + 1 ? 'r2' : sign[x] === '−' ? 'bad' : sign[x] ? 'hit' : ''), ptrs: i < str.length ? [{ n: 'i', i, c: 'p1' }] : [] }), A('value', str.split('').map(c => val[c]), { cls: x => (x === i ? 'on' : x === i + 1 ? 'r2' : '') }), L('added or subtracted', sign.map((g, x) => g + val[str[x]]))];
    s(3, 'Each letter has a fixed value. Start with total = 0 and read from the left.', show(-2), [['total', total]]);
    for (let i = 0; i < str.length; i++) {
      const cur = val[str[i]], next = val[str[i + 1]] || 0, sub = cur < next;
      const ask = { ask: { q: `${str[i]} is ${cur}. ${next ? 'The next letter is worth ' + next : 'There is no next letter'}. Add or subtract ${cur}?`, right: sub ? 'Subtract' : 'Add', wrong: [sub ? 'Add' : 'Subtract'] } };
      if (sub) { total -= cur; sign[i] = '−'; s(6, `${cur} is smaller than the next value ${next}, so subtract it. total = ${total}.`, show(i), [['cur', cur], ['next', next], ['total', total]], ask); }
      else { total += cur; sign[i] = '+'; s(7, next ? `${cur} is not smaller than the next value ${next}, so add it. total = ${total}.` : `${str[i]} is the last letter, so nothing can be subtracted: add ${cur}. total = ${total}.`, show(i), [['cur', cur], ['next', next], ['total', total]], ask); }
    }
    s(9, `"${str}" = ${total}.`, show(str.length + 1), [['total', total]], { end: true });
    F.res = total; return F;
  },
});

DSA.problem({
  num: 28,
  full: {
    text: [
      'You get two strings, haystack and needle. Find the first place where needle appears inside haystack as one piece, with all its letters next to each other.',
      'Return the index in haystack where that piece begins, counted from 0. If needle appears more than once, return the smallest index. If it does not appear at all, return −1.',
      'needle may be longer than haystack. Then the answer is −1.',
    ],
    input: [['haystack', 'string', 'the text to search in'], ['needle', 'string', 'the text to look for']],
    output: ['number', 'the index of the first match, or −1'],
    limits: ['1 ≤ haystack.length, needle.length ≤ 10⁴', 'Both strings hold only lowercase English letters.'],
    fits: d => [d.hay, d.needle].every(x => x.length >= 1 && x.length <= 1e4 && /^[a-z]+$/.test(x)),
    notes: [
      'The letters at the indexes 4 to 8 are i, s, s, i, p. At index 1 the text goes "issis", so that is not a match.',
      'From index 1 the letters are a, a, b. From index 0 they are a, a, a, which is different.',
      'haystack has no letter o, so needle cannot appear in it.',
    ],
  },
  ask: 'Return the first index where the string needle appears inside the string haystack, or −1 if it never appears.',
  signals: ['Find one string inside another.', 'The inputs are small, so checking every start position is accepted.'],
  hints: ['At how many positions can needle start inside haystack?', 'Try each start position. Compare letter by letter and stop at the first letter that differs.', 'Stop trying starts when fewer letters remain than needle has. Return the first start where all letters match.'],
  idea: 'Every possible start is tried from left to right, so the first full match is the smallest index. A start is dropped at its first wrong letter, which keeps most attempts short.',
  steps: ['For each start i where needle still fits:', 'Count how many letters match from i, stopping at the first difference.', 'If the count equals the length of needle, return i.', 'If no start works, return −1.'],
  key: 'Try every start from left to right. The first full match wins.',
  recap: ['Pick a start: only places where the whole needle still fits.', 'Compare letter by letter: stop at the first wrong letter and try the next start.', 'All letters match: return this start.', 'No start works: return −1.'],
  cx: 'O(n × m) time in the worst case: about n starts, and each one may compare m letters. Here n is the length of haystack and m the length of needle. O(1) space: two counters.',
  traps: ['Reading on after a mismatch without going back to the next start: a match that begins inside the letters just read is missed. For "aab" in "aaab" that gives −1 instead of 1.', 'Leaving out j < needle.length in the inner loop. When both strings end together, both sides are undefined and so they are equal. JavaScript then loops forever.', 'Returning the first index where only the first letter matches. For "issip" in "mississippi" that gives 1 instead of 4.'],
  follow: 'For O(n + m), they expect the name KMP: a table tells how far to shift needle after a mismatch, so the code never goes back in haystack.',
  fn: 'strStr',
  code: [
    'function strStr(hay, needle) {',
    '  for (let i = 0; i + needle.length <= hay.length; i++) {',
    '    let j = 0;',
    '    while (j < needle.length && hay[i + j] === needle[j]) j++;',
    '    if (j === needle.length) return i;     // every letter matched',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.hay, d.needle),
  presets: [{ hay: 'mississippi', needle: 'issip' }, { hay: 'aaab', needle: 'aab' }, { hay: 'leet', needle: 'to' }],
  gen: () => { const str = n => Array.from({ length: n }, () => pick(['a', 'b'])).join(''); return { hay: str(1 + Math.floor(Math.random() * 8)), needle: str(1 + Math.floor(Math.random() * 3)) }; },
  tests: [[{ hay: 'sadbutsad', needle: 'sad' }, 0], [{ hay: 'leetcode', needle: 'leeto' }, -1], [{ hay: 'a', needle: 'a' }, 0], [{ hay: 'ab', needle: 'abc' }, -1], [{ hay: 'mississippi', needle: 'issip' }, 4]],
  brute: d => d.hay.indexOf(d.needle),
  run(d) {
    const h = d.hay, nd = d.needle, m = nd.length, F = [], s = rec(F); let res = -1;
    const show = (i, j) => [A('haystack', h.split(''), { cls: x => (x >= i && x < i + j ? 'hit' : x === i + j && j < m && i >= 0 ? 'bad' : x < i ? 'out' : ''), ptrs: i >= 0 && i < h.length ? [{ n: 'i', i, c: 'p1' }] : [] }), A('needle', nd.split(''), { cls: x => (x < j ? 'hit' : x === j && i >= 0 ? 'bad' : '') })];
    s(2, m > h.length ? 'needle is longer than haystack, so no start position fits.' : `haystack has ${h.length} letters and needle has ${m}. A start after index ${h.length - m} leaves too few letters, so try 0 to ${h.length - m}.`, show(-1, 0), [['last start', h.length - m]]);
    // Ask about the first start where at least one letter matches; without one, about start 0.
    const fit = h.split('').findIndex((c, i) => i + m <= h.length && c === nd[0]), askAt = Math.max(0, fit);
    for (let i = 0; i + m <= h.length; i++) {
      let j = 0; while (j < m && h[i + j] === nd[j]) j++;
      s(4, j === m ? `Start ${i}: all ${m} letters match.` : `Start ${i}: ${j} letter${j === 1 ? '' : 's'} matched, then "${h[i + j]}" is not "${nd[j]}".`, show(i, j), [['i', i], ['j', j]], i === askAt ? { ask: { q: `Try start ${i}. How many letters match before the comparison stops?`, right: String(j), wrong: [j + 1, j - 1, j + 2, j - 2].filter(x => x >= 0 && x <= m).slice(0, 2).map(String) } } : {});
      if (j === m) { res = i; s(5, `j reached the length of needle, so the answer is ${i}.`, show(i, j), [['i', i], ['j', j]], { end: true }); break; }
    }
    if (res < 0) s(7, 'No start position worked. Return −1.', show(h.length, 0), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 58,
  full: {
    text: [
      'You get a text s made of words and spaces. A word is a run of letters without a space. Return how many letters the last word has.',
      'There may be spaces before the first word, after the last word, and more than one space between two words. Spaces are never counted. The text always has at least one word.',
    ],
    input: [['s', 'string', 'the text, with letters and spaces']],
    output: ['number', 'the number of letters in the last word'],
    limits: ['1 ≤ s.length ≤ 10⁴', 's holds only English letters and spaces.', 's has at least one word.'],
    fits: d => d.s.length >= 1 && d.s.length <= 1e4 && /^[a-zA-Z ]*$/.test(d.s) && /[a-zA-Z]/.test(d.s),
    notes: [
      'The last word is "moon", and it has 4 letters. The two spaces after it do not count.',
      'The last word is "World", and it has 5 letters.',
      'The only word is "a", so it is also the last one. It has 1 letter.',
    ],
  },
  ask: 'Return the length of the last word in a string. Words are separated by spaces, and the string may end with spaces. There is at least one word.',
  signals: ['Only the end of the string matters.', 'Spaces at the end must be ignored.'],
  hints: ['You do not need the earlier words. From which end should you read?', 'From the right, first step over the spaces at the end.', 'Then count letters while moving left, until a space or the start of the string.'],
  idea: 'The last word is the first run of letters met when reading from the right. Two short loops find it: one skips spaces, one counts letters.',
  steps: ['Start i at the last character.', 'Move i left while it is on a space.', 'Count characters while moving left, until a space or the start.'],
  key: 'Start from the end: the last word is the first word you meet.',
  recap: ['Skip the spaces at the end: move left until you find a letter.', 'Count letters: keep moving left until a space or the start of the text.'],
  cx: 'O(n) time in the worst case: i only moves left. O(1) space: one position and one count.',
  traps: ['Starting the count at the last character when the string ends with spaces gives 0.', 'Leaving out i >= 0 in the second loop. In a text like "a", no space stands before the word. s[−1] is undefined, which is not a space, so JavaScript loops forever.'],
  follow: 'Using trim, then split, and taking the last piece also works. Without trim, spaces at the end make the last piece empty. Say why the scan from the right is cheaper: split builds an array of all words.',
  fn: 'lengthOfLastWord',
  code: [
    'function lengthOfLastWord(s) {',
    '  let i = s.length - 1;',
    "  while (s[i] === ' ') i--;                    // skip spaces at the end",
    '  let len = 0;',
    "  while (i >= 0 && s[i] !== ' ') { len++; i--; }",
    '  return len;',
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'fly me to the moon  ' }, { s: 'Hello World' }, { s: 'a' }],
  gen: () => { const w = ['go', 'sun', 'a', 'code', 'is']; const n = 1 + Math.floor(Math.random() * 3); return { s: ' '.repeat(Math.floor(Math.random() * 2)) + Array.from({ length: n }, () => pick(w)).join(' '.repeat(1 + Math.floor(Math.random() * 2))) + ' '.repeat(Math.floor(Math.random() * 3)) }; },
  tests: [[{ s: 'Hello World' }, 5], [{ s: '   fly me   to   the moon  ' }, 4], [{ s: 'a' }, 1], [{ s: 'day ' }, 3]],
  brute: d => d.s.trim().split(' ').pop().length,
  run(d) {
    const str = d.s, F = [], s = rec(F); let i = str.length - 1, len = 0; const end0 = i;
    const show = (lo, hi) => [A('s', chars(str), { cls: x => (x >= lo && x <= hi ? 'hit' : x > hi && x <= end0 && lo <= hi + 1 && x > i ? 'out' : ''), ptrs: i >= 0 ? [{ n: 'i', i, c: 'p1' }] : [] })];
    s(2, 'Start at the right end. Only the last word matters.', show(1, 0), [['i', i]]);
    while (str[i] === ' ') { i--; s(3, `Index ${i + 1} is a space after the last word, so step over it. i moves to index ${i}.`, show(i + 1, i), [['i', i]], i + 1 === end0 ? { ask: { q: `Index ${end0} holds a space, and no letter is counted yet. What does this space mean?`, right: 'We are not at the last word yet: step over it', wrong: ['The last word is finished: stop here', 'It is part of the last word: count it'] } } : {}); }
    const last = i;
    while (i >= 0 && str[i] !== ' ') { len++; i--; if (len <= 6 || i < 0 || str[i] === ' ') s(5, `Counted "${str[i + 1]}": len = ${len}. i moves to ${i < 0 ? '−1' : 'index ' + i}.`, show(i + 1, last), [['i', i], ['len', len]]); }
    s(6, `${i < 0 ? 'The start of the text is passed' : `Index ${i} holds a space`}, so the word is complete. The last word is "${str.slice(i + 1, last + 1)}", and the answer is ${len}.`, show(i + 1, last), [['len', len]], { end: true, ask: i < 0
      ? { q: `i is −1 now, and len is ${len}. What happens?`, right: 'Stop: the text has no more letters', wrong: ['Go on until a space comes', 'Return 0, because no space was found'] }
      : { q: `i is on the space at index ${i} now, and len is ${len}. What happens?`, right: 'Stop: the word is complete', wrong: ['Step over this space and count on', 'Set len back to 0 for the next word'] } });
    F.res = len; return F;
  },
});

DSA.problem({
  num: 48,
  full: {
    text: [
      'You get a square grid of numbers called matrix, with n rows and n columns. Turn it a quarter turn (90 degrees) clockwise, like a picture that you turn to the right.',
      'After the turn, the old top row is the right column, read from top to bottom. The old left column is the top row, read from right to left.',
      'Change the matrix itself, and do not build a second one. The original task returns nothing. Here the turned matrix is shown as the output.',
    ],
    input: [['matrix', 'number[][]', 'a square grid, one inner array per row']],
    output: ['number[][]', 'the same matrix, after the quarter turn'],
    limits: ['1 ≤ n ≤ 20, where n is the number of rows and also of columns', '−1000 ≤ matrix[i][j] ≤ 1000'],
    fits: d => d.m.length >= 1 && d.m.length <= 20 && d.m.every(r => r.length === d.m.length && r.every(v => Number.isInteger(v) && Math.abs(v) <= 1000)),
    notes: [
      'The top row 1, 2, 3 is now the right column. The left column 1, 4, 7 is now the top row, as 7, 4, 1. The 5 in the middle stays.',
      'Each value moves to the next corner in clockwise order: 1 to the top right and 2 to the bottom right. 4 goes to the bottom left and 3 to the top left.',
      'The top row 5, 1, 9, 11 is now the right column. The left column 5, 2, 13, 15 is now the top row, as 15, 13, 2, 5.',
    ],
  },
  ask: 'Turn a square matrix a quarter turn clockwise. Change the matrix itself; do not build a second one.',
  signals: ['A square grid must be turned or mirrored in place.', 'Every value moves to a new cell that you can compute from its row and column.'],
  hints: ['Look at where the first row ends up after the turn. It becomes a column.', 'Swapping rows with columns is a flip over the main diagonal. What is still wrong after that flip?', 'After the flip, each row is in reverse order. Reverse every row to finish.'],
  idea: 'A quarter turn sends cell (r, c) to (c, n − 1 − r). Flipping over the diagonal sends it to (c, r), and reversing the row then sends that to (c, n − 1 − r). Two easy moves make the hard one.',
  steps: ['For every pair i < j, swap m[i][j] with m[j][i].', 'Reverse each row.'],
  key: 'A clockwise quarter turn is two easy flips: over the diagonal, then left to right.',
  recap: ['Swap across the diagonal: row 1 becomes column 1, row 2 becomes column 2, and so on.', 'Reverse every row: the first value goes to the end of its row. The matrix is now turned.', 'Turning the other way: do the same swap, then reverse every column.'],
  cx: 'O(n²) time: every cell is moved at most twice. O(1) extra space: only one pair is swapped at a time.',
  traps: ['Looping j from 0 instead of i + 1 swaps every pair twice, so the flip undoes itself. Then only the rows are mirrored, and the grid is not turned.', 'Reversing columns instead of rows turns it the other way.'],
  follow: 'For a turn the other way, flip over the diagonal and then reverse each column. They may also ask for the version that moves four cells at a time, ring by ring.',
  fn: 'rotate',
  code: [
    'function rotate(m) {',
    '  const n = m.length;',
    '  for (let i = 0; i < n; i++)',
    '    for (let j = i + 1; j < n; j++)',
    '      [m[i][j], m[j][i]] = [m[j][i], m[i][j]];   // flip over the diagonal',
    '  for (const row of m) row.reverse();             // then mirror each row',
    '  return m;',
    '}',
  ],
  call: (f, d) => f(d.m),
  presets: [{ m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] }, { m: [[1, 2], [3, 4]] }, { m: [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 4); return { m: Array.from({ length: n }, () => R(n, 1, 9)) }; },
  tests: [[{ m: [[1]] }, [[1]]], [{ m: [[1, 2], [3, 4]] }, [[3, 1], [4, 2]]], [{ m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] }, [[7, 4, 1], [8, 5, 2], [9, 6, 3]]]],
  brute: d => { const n = d.m.length, out = d.m.map(r => r.slice()); for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out[c][n - 1 - r] = d.m[r][c]; return out; },
  run(d) {
    const m = d.m.map(r => r.slice()), n = m.length, F = [], s = rec(F);
    const show = cls => [G('matrix', m.map((row, i) => row.map((v, j) => ({ v, c: cls(i, j) || '' }))))];
    s(2, 'A direct turn would write over values that have not moved yet. So we use only swaps. The first move is a flip over the marked diagonal.', show((i, j) => (i === j ? 'sel' : '')), [['n', n]]);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { [m[i][j], m[j][i]] = [m[j][i], m[i][j]]; s(5, `Swap cell (${i}, ${j}) with cell (${j}, ${i}): the ${m[j][i]} goes down, the ${m[i][j]} goes up.${i === 0 && j === 1 ? ' Cells on the diagonal stay.' : ''}`, show((r, c) => ((r === i && c === j) || (r === j && c === i) ? 'on' : r === c ? 'sel' : '')), [['i', i], ['j', j]], i === Math.min(1, n - 2) && j === i + 1 ? { ask: { q: `Row ${i} is next. Which of its cells still need a swap?`, right: 'Only the cells right of the diagonal', wrong: ['Only the cells left of the diagonal', i ? 'All its cells except the one on the diagonal' : 'None: every cell is in place'] } } : {}); }
    for (let r = 0; r < n; r++) { m[r].reverse(); s(6, `Reverse row ${r}: [${m[r].join(', ')}].${r === 0 ? ' The old top row is the left column after the flip. Reversing every row brings it to the right side.' : ''}`, show(i => (i === r ? 'on' : i < r ? 'hit' : '')), [['row', r]]); }
    s(7, `Done. The old top row [${d.m[0].join(', ')}] is now the right column, read from top to bottom. That is a clockwise quarter turn.`, show(() => 'hit'), [['n', n]], { end: true });
    F.res = m; return F;
  },
});
})();
