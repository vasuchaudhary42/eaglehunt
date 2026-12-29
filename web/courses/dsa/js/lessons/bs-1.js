// Full lessons for js/problems/bs-1.js. See section 3d of the dsa-course skill.
(() => {
// How many rounds a search needs when each round halves n places (and the answer may also be "after the last one").
const halvings = n => Math.ceil(Math.log2(n + 1));
// A sorted row with one more place at the end. Grey: too small. Second colour: from hi on. o: { mid, hit, no 'end' }.
const range = (label, vals, lo, hi, o = {}) => A(label, vals.concat([o.last || 'end']), {
  cls: i => (o.hit === i ? 'hit' : o.mid === i ? 'on' : i < lo ? 'out' : i >= hi ? 'r2' : ''),
  ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(o.mid === undefined ? [] : [{ n: 'mid', i: o.mid, c: 'p3' }]),
});
// A table: each row is [heading, values, colours by column].
const table = (label, heads, rows) => G(label, rows.map(([, vals, c = {}]) => vals.map((v, i) => ({ v, c: c[i] || '' }))), { rh: rows.map(r => r[0]), ch: heads });
const from = (a, b, c) => Object.fromEntries(Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => [a + k, c]));

// ---------- 704 ----------
const N704 = [-1, 0, 3, 5, 9, 12];
DSA.lesson(704, {
  hand: {
    ask: 'The array is sorted. What do we return for the target 9?',
    why: 'Counting from 0, the 9 stands at index 4.',
    wrong: [
      [5, 'This counts the places from 1. The first index is 0.'],
      [9, 'This is the value itself. The task asks for its index.'],
    ],
  },
  ideas: [{
    name: 'Look at every value', cx: ['O(n)', 'O(1)'],
    say: 'Walk from left to right. Return the index when the value is the target. After the last value, return −1.',
    code: ['function search(nums, target) {', '  for (let i = 0; i < nums.length; i++)', '    if (nums[i] === target) return i;', '  return -1;', '}'],
    slow: { steps: n => n, why: 'A missing large target makes the loop read all values. Each look settles only one place. The loop does not use the order of the values.' },
    learn: 'The values are sorted. So one look can settle many places, not only one.',
  }],
  best: { name: 'Halve the range', cx: ['O(log n)', 'O(1)'], steps: halvings },
  sizes: { of: 'values', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'The target is 9. We have looked at one value only: the 5 at index 3. What do we know about indexes 0 to 2?', right: 'All three values are too small', wrong: ['Nothing, we have not looked there', 'Only the value at index 2 is too small'], show: [A('one look, in the middle', ['?', '?', '?', 5, '?', '?'], { cls: i => (i === 3 ? 'on' : '') })] },
      note: 'Values rise from left to right. So everything before the 5 is below 5, and 5 is already below 9. One look rules out four places.', panels: [A('four places are ruled out', ['?', '?', '?', 5, '?', '?'], { cls: i => (i <= 3 ? 'out' : '') })] },
    { note: 'Two borders keep this knowledge. Left of lo, every value is too small: lo stands one place after the 5. From hi on, every value is at least 9. We know no such value yet, so hi stands after the last index. Only the places from lo to hi − 1 are unknown.', panels: [range('unknown: index 4 and 5', N704, 4, 6)] },
    { ask: { q: 'The middle of the unknown part is (4 + 6) / 2 = 5. The value there is 12. Where does hi go?', right: 'To 5, onto the 12', wrong: ['To 4, because index 5 is done', 'It stays at 6, because 12 is not the target'] },
      note: '"From hi on" includes hi itself, so hi goes onto the 12. At 4 it would say that index 4 is large enough, and we do not know that yet. "Left of lo" does not include lo. This is why lo goes one place past a value, and hi does not.', panels: [range('unknown: index 4', N704, 4, 5)] },
    { ask: { q: 'The next middle is (4 + 5) / 2 = 4.5, rounded down to 4. The value there is exactly 9. On which side of the borders does it belong?', right: 'From hi on: it is not too small', wrong: ['Left of lo: we have looked at it now', 'On neither side: a match needs a third group'] },
      note: 'The 9 is at least 9, so hi moves to 4. Now lo and hi stand on the same place, and no place is unknown. The loop is finished, and the target was never thrown away.', panels: [range('nothing is unknown', N704, 4, 4, { hit: 4 })] },
    { ask: { q: 'Now we search for 2 in the same array. The borders meet at index 2, and the 3 stands there. What follows for the 2?', right: 'It is not in the array', wrong: ['It must stand further left', 'We must go on to the right'], show: [range('the target is 2', N704, 2, 2)] },
      note: 'Left of the meeting place all values are too small, so 2 is not there. Right of it all values are above 3. Only the meeting place itself could hold the target. One comparison after the loop decides: 3 is not 2, so return −1.', panels: [range('one last comparison: 3 is not 2', N704, 2, 2, { mid: 2 })] },
  ],
  parts: [
    { name: 'Borders', lines: [2, 2], what: 'lo starts at the first index, hi one place after the last index.', why: 'At the start nothing is known. No place is left of lo, and no value stands from hi on.' },
    { name: 'Take the middle', lines: [3, 4], what: 'While a place is unknown, take the middle one. >> 1 divides by 2 and rounds down.', why: 'The middle settles about half of the unknown places, whatever the answer is.' },
    { name: 'Move one border', lines: [5, 6], what: 'A value that is large enough moves hi to mid. A value that is too small moves lo past mid.', why: 'Both sentences about the borders stay true. And mid itself is settled in every round, so the unknown part always gets smaller and the loop ends.' },
    { name: 'Compare once', lines: [8, 8], what: 'Return lo if the target stands there, else −1.', why: 'If lo is after the last index, nums[lo] is undefined. That is not the target, so −1 is right there too.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do we go on?', wrong: ['while (lo <= hi) {', 'while (lo < hi - 1) {'], why: ['When lo and hi meet on a value that is large enough, hi = mid moves nothing. The loop never ends.', 'This stops while one place is still unknown. In [1, 3] the target 3 is then not found.'] },
      { line: 5, q: 'When does hi move to mid?', wrong: ['if (nums[mid] > target) hi = mid;', 'if (nums[mid] <= target) hi = mid;'], why: ['If the middle value is the target itself, lo now jumps past it, and the target is lost.', 'This keeps the side with the small values. A larger target is thrown away.'] },
      { line: 8, q: 'The borders have met. What do we return?', wrong: ['return lo;', 'return lo < nums.length ? lo : -1;'], why: ['lo is only the place where the target should stand. A missing target must give −1.', 'A place inside the array is not enough. A larger value can stand there when the target is missing.'] },
    ],
  },
  say: [
    'The array is sorted, so one comparison with the middle value settles half of the places.',
    'I keep two borders. Left of lo everything is too small, and from hi on everything is at least the target.',
    'When the borders meet, only that place can hold the target. I compare once and return the index or −1.',
    'Each round halves the unknown part, so it is O(log n) time and O(1) space.',
  ],
});

// ---------- 35 ----------
const N35 = [1, 3, 5, 6], H35 = [0, 1, 2, 3, 'end'];
DSA.lesson(35, {
  call: (f, d) => f(d.a, d.x),
  hand: {
    ask: 'The target 4 is not in this array. Which index would it get?',
    why: '4 belongs between 3 and 5. It takes index 2, and the 5 and all later values move one place to the right.',
    wrong: [
      [-1, 'A plain search returns −1 for a missing value. Here a missing target still has a place.'],
      [1, 'Index 1 is the place of the 3. The 4 is larger, so it must come after the 3.'],
      [3, 'This counts the places from 1. The first index is 0.'],
    ],
  },
  ideas: [
    {
      name: 'Walk to the place', cx: ['O(n)', 'O(1)'],
      say: 'Walk from left to right. Stop at the first value that is at least the target. If there is none, the place is after the last value.',
      code: ['function searchInsert(a, x) {', '  for (let i = 0; i < a.length; i++)', '    if (a[i] >= x) return i;', '  return a.length;', '}'],
      slow: { steps: n => n, why: 'The rule is right. But for a large target the loop reads every value before it, and the task asks for O(log n).' },
      learn: 'One rule covers both cases: find the first value that is at least the target.',
    },
    {
      name: 'Drop mid every time', cx: ['O(log n)', 'O(1)'],
      say: 'Halve the range with the same rule. We have looked at mid already, so leave it out, whichever side we keep.',
      code: ['function searchInsert(a, x) {', '  let lo = 0, hi = a.length;', '  while (lo < hi) {', '    const mid = (lo + hi) >> 1;', '    if (a[mid] >= x) hi = mid - 1;', '    else lo = mid + 1;', '  }', '  return lo;', '}'],
      fails: { d: { a: [1, 3, 5, 6], x: 5 }, why: 'The first middle is index 2, where the 5 stands. This is the answer. But hi = mid − 1 moves hi to index 1, and the search can never come back to index 2.' },
      learn: 'We may drop a place only when it cannot be the answer. "Already looked at" is not a reason.',
    },
  ],
  best: { name: 'Keep a possible answer', cx: ['O(log n)', 'O(1)'], steps: halvings },
  sizes: { of: 'values', n: [10, 1000, 10000] },
  see: () => [
    { note: 'This is example 3, with the target 5. Ask each place: "is your value at least 5?" The values rise, so the answers change only once, from no to yes. The end has no value. We count it as yes, so a first yes always exists.', panels: [table('we look for the first yes', H35, [['value', [...N35, '']], ['≥ 5?', ['no', 'no', 'yes', 'yes', 'yes'], { 2: 'hit' }]])] },
    { ask: { q: 'The code does not know this row. It asks index 2 first and gets a yes. Which places can it drop now?', right: 'Only the places after index 2', wrong: ['Index 2 and the places after it', 'The places before index 2'], show: [table('one answer is known', H35, [['value', [...N35, '']], ['≥ 5?', ['?', '?', 'yes', '?', '?'], { 2: 'on' }]])] },
      note: 'A place after a yes cannot be the first yes. But index 2 itself can be. So hi moves onto mid and not past it. One sentence is true in every round: the first yes is somewhere from lo to hi, both included.', panels: [range('a yes at mid: hi = mid', N35, 0, 2)] },
    { ask: { q: 'The next middle is index 1. Its value 3 is too small, so the answer is no. Where does lo go?', right: 'To index 2', wrong: ['To index 1, so that mid is kept again', 'It stays at 0, and hi goes to index 1'] },
      note: 'A no can never be the first yes, so lo skips mid. This is why the two moves are different. Now lo and hi meet at index 2. Only one possible answer is left, so it is the first yes.', panels: [range('a no at mid: lo = mid + 1', N35, 2, 2, { hit: 2 })] },
    { ask: { q: 'With the target 2, the borders come to lo = 0 and hi = 1. The middle is 0.5, rounded down to 0. When does the loop end?', right: 'After this round, with a yes or a no', wrong: ['After this round, but only with a yes', 'Never, because mid is lo itself'], show: [range('two possible answers are left', N35, 0, 1, { mid: 0 })] },
      note: 'A yes sets hi to 0, a no sets lo to 1. Both ways the borders meet. In larger ranges it is the same: rounded down, mid is always below hi. So hi = mid and lo = mid + 1 both make the range smaller, and the loop must end. Here 1 is too small: a no.', panels: [range('a no: lo = 0 + 1', N35, 1, 1, { hit: 1 })] },
    { ask: { q: 'Now the target is 9, so all four values say no. What would the loop return if hi had started at 3, the last index?', right: '3', wrong: ['4', '−1'], show: [table('the target is 9', H35, [['value', [...N35, '']], ['≥ 9?', ['no', 'no', 'no', 'no', 'yes']]])] },
      note: 'lo only moves until it meets hi, so the result is never larger than the first hi. The 9 belongs at index 4, after the 6. So hi must start at 4, the length of the array.', panels: [range('hi starts at the end, and lo meets it there', N35, 4, 4, { hit: 4 })] },
  ],
  parts: [
    { name: 'All possible answers', lines: [2, 2], what: 'The answer can be any index from 0 to a.length.', why: 'With n values there are n + 1 places to insert.' },
    { name: 'Take the middle', lines: [3, 4], what: 'While more than one answer is possible, ask the place in the middle.', why: 'mid is always below hi, so the loop never reads the place after the last value.' },
    { name: 'A yes or a no', lines: [5, 6], what: 'On a yes, mid stays as a possible answer. On a no, mid is dropped as well.', why: 'Only the first yes is wanted. A yes at mid can be the first one, a no cannot.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the place where the borders meet.', why: 'No last comparison is needed. Found or missing, the first yes is the right index.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Between which two places can the answer be?', wrong: ['let lo = 0, hi = a.length - 1;'], why: ['If the target is larger than all values, the answer is a.length. This range does not contain it.'] },
      { line: 5, q: 'What does a yes at mid do?', wrong: ['if (a[mid] >= x) hi = mid - 1;', 'if (a[mid] > x) hi = mid;'], why: ['mid can be the first yes. This move throws it away.', 'If x is in the array, its own place now counts as a no. The result is one place too far.'] },
      { line: 6, q: 'What does a no at mid do?', wrong: ['else lo = mid;'], why: ['When hi is lo + 1, mid is lo itself. Then lo = mid changes nothing, and the loop never ends.'] },
    ],
  },
  say: [
    'Found or missing, the answer is the first index whose value is at least the target.',
    'I ask the middle that question. A yes can be the answer, so hi becomes mid. A no cannot, so lo becomes mid + 1.',
    'hi starts at the length of the array, because the target can belong after the last value.',
    'The range halves each time: O(log n) time and O(1) space.',
  ],
});

// ---------- 34 ----------
const N34 = [1, 3, 5, 6, 7, 8, 8, 8, 10], M34 = [5, 7, 7, 8, 8, 10];
const run34 = (label, cls, ptrs = []) => A(label, N34, { cls: i => cls[i] || '', ptrs });
DSA.lesson(34, {
  hand: {
    ask: 'Where do the copies of 8 begin and end? Give the first and the last index.',
    why: 'The three copies stand at the indexes 5, 6 and 7. So the pair is [5, 7].',
    wrong: [
      [[5, 8], 'Index 8 holds the 10. The second number must be the index of the last 8, not the place after it.'],
      [[6, 8], 'This counts the places from 1. The first index is 0.'],
      [[5, 3], 'The second number is the count of copies here. The task asks for the last index.'],
    ],
  },
  ideas: [{
    name: 'Find one, then walk', cx: ['O(n)', 'O(1)'],
    say: 'Use binary search to find any copy of the target. Then walk left and right while the value is still the same.',
    code: ['function searchRange(nums, target) {', '  let lo = 0, hi = nums.length - 1;', '  while (lo <= hi) {', '    const mid = (lo + hi) >> 1;', '    if (nums[mid] === target) {', '      let first = mid, last = mid;', '      while (nums[first - 1] === target) first--;', '      while (nums[last + 1] === target) last++;', '      return [first, last];', '    }', '    if (nums[mid] < target) lo = mid + 1;', '    else hi = mid - 1;', '  }', '  return [-1, -1];', '}'],
    slow: { steps: n => n, why: 'The search is fast, but the walk is not. When all values are equal, the walk visits every one of them.' },
    learn: 'Finding some copy does not help much. We must search for the two ends directly.',
  }],
  best: { name: 'Two border searches', cx: ['O(log n)', 'O(1)'], steps: n => 2 * halvings(n) },
  sizes: { of: 'equal values', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'The middle of the range is index 7, and an 8 stands there. What do we know about the first 8?', right: 'It is here or further left', wrong: ['It is exactly here', 'It is one place further left'], show: [range('the target is 8 (– is the end of the row)', N34, 5, 9, { mid: 7, last: '–' })] },
      note: 'A match is not the end of the search. We ask only: "is this value at least 8?" Every copy says yes. So hi moves to mid, the search goes on to the left, and it stops at the first yes: index 5.', panels: [run34('the first value that is at least 8', { ...from(0, 4, 'out'), 5: 'hit', ...from(6, 8, 'r2') }, [{ n: 'first', i: 5, c: 'p1' }])] },
    { ask: { q: 'Our search can only find the first value of some kind. Which first value shows us where the 8s end?', right: 'The first value larger than 8', wrong: ['The first value that is at least 8', 'The first value smaller than 8'] },
      note: 'The first larger value is the 10 at index 8. All 8s stand before it, with nothing between. So the last 8 is one place earlier: 8 − 1 = 7.', panels: [run34('the first value larger than 8', { ...from(0, 4, 'out'), ...from(5, 7, 'sel'), 8: 'hit' }, [{ n: 'last', i: 7, c: 'p2' }])] },
    { ask: { q: 'We have a helper that finds the first value that is at least x. Which x makes it stop at the first value larger than 8?', right: '9', wrong: ['8', '7'] },
      note: 'All values are whole numbers, and none lies between 8 and 9. So "larger than 8" and "at least 9" mean the same. The 9 does not have to be in the array. One helper, called with 8 and with 9, finds both ends.', panels: [table('the same helper, two questions', [4, 5, 6, 7, 8, 'end'], [['value', [7, 8, 8, 8, 10, '']], ['≥ 8?', ['no', 'yes', 'yes', 'yes', 'yes', 'yes'], { 1: 'hit' }], ['≥ 9?', ['no', 'no', 'no', 'no', 'yes', 'yes'], { 4: 'hit' }]])] },
    { ask: { q: 'Example 2: the target 6 is missing. The helper runs with x = 6 and with x = 7. Where does it stop?', right: 'Both times at index 1', wrong: ['At index 1 and at index 3', 'Both times at the end'], show: [A('the target is 6', M34.concat(['end']))] },
      note: 'Both searches stop at the first 7. The pair would be [1, 1 − 1] = [1, 0], which makes no sense. So we check after the first search: does the target stand there? A 7 is not a 6, so return [−1, −1].', panels: [A('no 6 at this place', M34.concat(['end']), { cls: i => (i === 1 ? 'bad' : ''), ptrs: [{ n: 'first', i: 1, c: 'p1' }] })] },
  ],
  parts: [
    { name: 'The helper', lines: [2, 10], what: 'Find the first index whose value is at least x. If there is none, return the length.', why: 'A value at mid that is large enough can be the first one, so hi = mid keeps it. One that is too small cannot, so lo = mid + 1 drops it.' },
    { name: 'First copy', lines: [11, 12], what: 'Search for the target, and check that it really stands there.', why: 'The helper gives an index even when the target is missing. Past the end, nums[first] is undefined, so the check works there too.' },
    { name: 'Last copy', lines: [13, 14], what: 'Search for target + 1 and go one step back.', why: 'At least one copy exists here, so the step back always lands on a copy.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'In the helper: when does hi move to mid?', wrong: ['if (nums[mid] === x) hi = mid;', 'if (nums[mid] > x) hi = mid;'], why: ['A value larger than x now moves lo to the right. But the place we look for is at mid or further left.', 'Now the helper finds the first value larger than x. It jumps over all copies.'] },
      { line: 12, q: 'How do we notice that the target is missing?', wrong: ['if (first === -1) return [-1, -1];', 'if (first === nums.length) return [-1, -1];'], why: ['The helper never returns −1. For a missing target it returns the place where it would stand.', 'This finds only targets above all values. A missing 6 stops at the 7, inside the array.'] },
      { line: 13, q: 'Where is the last copy?', wrong: ['const last = lowerBound(target + 1);', 'const last = lowerBound(target) + 1;'], why: ['This is the place after the last copy.', 'This is the place after the first copy. It is right only when there are exactly two copies.'] },
    ],
  },
  say: [
    'Finding one copy and walking to both sides is O(n) when all values are equal. So I search for the two ends.',
    'My helper finds the first index whose value is at least x. It does not stop at a match.',
    'With x = target I get the first copy, and I check that the target is really there.',
    'With x = target + 1 I get the first larger value. The last copy is one place before it.',
    'Two searches are still O(log n), and the space is O(1).',
  ],
});

// ---------- 69 ----------
const M69 = [0, 1, 2, 3, 4, 5, 6], S69 = M69.map(m => m * m);
const roots = (label, x, known, cls, lo, hi) => table(label, null, [['m', M69, cls], ['m × m', S69], [`> ${x}?`, M69.map(m => (known.includes(m) ? (m * m > x ? 'yes' : 'no') : '?')), cls],
  ...(lo === undefined ? [] : [['', M69.map(m => (m === lo && m === hi ? 'lo hi' : m === lo ? 'lo' : m === hi ? 'hi' : '')), from(0, 6, 'none')]])]);
DSA.lesson(69, {
  hand: {
    ask: 'What is the square root of 8, rounded down?',
    why: '2 × 2 = 4 fits into 8. 3 × 3 = 9 is already too big. So 2 is the largest number that fits.',
    wrong: [
      [3, 'The exact root is about 2.83. That is closer to 3, but we must always round down.'],
      [4, 'This is half of 8. The root is the number that is multiplied by itself: 4 × 4 is 16.'],
    ],
  },
  ideas: [{
    name: 'Try 1, 2, 3, …', cx: ['O(√x)', 'O(1)'],
    say: 'Start at 0. While the square of the next number still fits into x, go one step up.',
    code: ['function mySqrt(x) {', '  let r = 0;', '  while ((r + 1) * (r + 1) <= x) r++;', '  return r;', '}'],
    slow: { steps: n => Math.floor(Math.sqrt(n)) + 1, why: 'It is right, but it tests every number up to the root. If 1,000 fits, all numbers below 1,000 fit too. Those tests were not needed.' },
    learn: 'Squares only grow. So "is it too big?" changes once, from no to yes, like in a sorted array.',
  }],
  best: { name: 'Halve the numbers', cx: ['O(log x)', 'O(1)'], steps: halvings },
  sizes: { of: 'value of x', n: [100, 1000000, 2147483647] },
  see: () => [
    { note: 'No array is given, but we can think of one. Each place is a number m, and its value is m × m. For x = 8 we ask: "is m × m larger than 8?" We never store this row. The code works out one square when it needs it.', panels: [roots('x = 8, the first seven numbers', 8, M69, { 3: 'hit' })] },
    { note: 'We search for the first yes, from lo = 0 to hi = x + 1 = 9. The last picture shows why. The middle is 4.5, rounded down to 4. Its square 16 is too big, so no later number can be the first yes. But 4 itself can be, so hi moves onto 4.', panels: [roots('lo = 0, hi = 4', 8, [4, 5, 6], from(4, 6, 'r2'), 0, 4)] },
    { ask: { q: 'The next middle is 2. Its square 4 fits into 8, so 2 could be the root. What may lo do?', right: 'Move to 3', wrong: ['Stay at 2, or the root could get lost', 'Nothing: the loop can stop with 2'] },
      note: 'lo looks for the first number that is too big, and 2 is not too big. So lo moves past it. If 2 is the root, it is not lost: it stands directly before lo.', panels: [roots('lo = 3, hi = 4', 8, [0, 1, 2, 4, 5, 6], { ...from(0, 2, 'out'), ...from(4, 6, 'r2') }, 3, 4)] },
    { note: 'The last middle is 3.5, rounded down to 3, and 9 is larger than 8. So hi = 3. Now lo and hi are both 3. This is the first number that is too big. The number before it is the last one that fits, so we return lo − 1 = 2.', panels: [roots('lo = hi = 3', 8, M69, { ...from(0, 1, 'out'), 2: 'hit', ...from(3, 6, 'r2') }, 3, 3)] },
    { ask: { q: 'The first number that is too big must lie inside our range. What is the smallest start for hi that works for x = 1?', right: '2', wrong: ['1', '0'], show: [table('x = 1', null, [['m', [0, 1, 2, 3]], ['m × m', [0, 1, 4, 9]]])] },
      note: '1 × 1 = 1 still fits, so the first number that is too big is 2. That is x + 1. For x = 0 it is 1, again x + 1. For every larger x it comes before x + 1. So hi = x + 1 is a safe start for all x.', panels: [table('x = 1', null, [['m', [0, 1, 2, 3], { 2: 'hit' }], ['m × m', [0, 1, 4, 9]], ['> 1?', ['no', 'no', 'yes', 'yes'], { 2: 'hit' }]])] },
  ],
  parts: [
    { name: 'Range', lines: [2, 2], what: 'The first number that is too big is somewhere from 0 to x + 1.', why: '(x + 1) × (x + 1) is always larger than x. So the range always holds a number that is too big.' },
    { name: 'Take the middle', lines: [3, 4], what: 'Work out the middle with a division and round it down.', why: 'The usual >> 1 works only with 32-bit numbers. For the largest x, lo + hi does not fit.' },
    { name: 'Test the square', lines: [5, 6], what: 'If the square is too big, hi moves to mid. If it fits, lo moves past mid.', why: 'mid can be the first number that is too big only if its square is too big. An exact square, such as 4 × 4 for x = 16, still fits.' },
    { name: 'One step back', lines: [8, 8], what: 'Return the number before the meeting place.', why: '0 always fits, so lo is at least 1 and the answer is never negative.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'In which range is the first number that is too big?', wrong: ['let lo = 0, hi = x;'], why: ['For x = 1 the first number that is too big is 2. With hi = 1 the result is 0.'] },
      { line: 4, q: 'How do we get the middle, also for the largest x?', wrong: ['const mid = (lo + hi) >> 1;'], why: ['For x = 2³¹ − 1 the sum is 2³¹. The shift reads it as a negative number, and the result is −1.'] },
      { line: 5, q: 'When is mid too big?', wrong: ['if (mid * mid >= x) hi = mid;', 'if (mid > x) hi = mid;'], why: ['An exact square fits. For x = 16 this calls 4 too big and returns 3.', 'This compares mid itself with x. The square of mid is what must fit.'] },
      { line: 8, q: 'lo and hi have met. What is the root?', wrong: ['return lo;'], why: ['lo is the first number that is too big. The root is the last number that fits.'] },
    ],
  },
  say: [
    'I look for the largest number whose square fits into x. Squares only grow, so I can use binary search without an array.',
    'I search for the first number whose square is too big. The range is 0 to x + 1, so it always exists.',
    'When mid fits, lo may jump past it, because the answer is lo − 1 at the end.',
    'That is about 31 tests for the largest x: O(log x) time and O(1) space.',
  ],
});

// ---------- 74 ----------
const M74 = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], COLS = ['col 0', 'col 1', 'col 2', 'col 3'], ROWS = ['row 0', 'row 1', 'row 2'];
// cls gets the place in reading order.
const cells = (label, cls = () => '', show = (v, i) => v) => G(label, M74.map((r, y) => r.map((v, x) => ({ v: show(v, y * 4 + x), c: cls(y * 4 + x) }))), { rh: ROWS, ch: COLS });
DSA.lesson(74, {
  hand: {
    preset: 1,
    ask: 'Is the target 13 in this grid?',
    why: 'By its size, 13 could only stand in row 1, between 11 and 16. But no value stands between them.',
    wrong: [[true, 'Row 1 goes from 10 to 20, so 13 lies in its range. But a row does not hold every number of its range.']],
  },
  ideas: [
    {
      name: 'Look at every cell', cx: ['O(rows × cols)', 'O(1)'],
      say: 'Go through the rows. Ask each row if it holds the target.',
      code: ['function searchMatrix(matrix, target) {', '  for (const row of matrix)', '    if (row.includes(target)) return true;', '  return false;', '}'],
      slow: { steps: n => n * n, why: 'includes compares the target with one value after the other. If the target is missing, every cell is read. The two rules about the order are not used.' },
      learn: 'Each row begins above the end of the row before it. So row after row, the values only rise.',
    },
    {
      name: 'Make one long list', cx: ['O(rows × cols)', 'O(rows × cols)'],
      say: 'Put all rows behind each other in one array. It is sorted, so a normal binary search can find the target.',
      code: ['function searchMatrix(matrix, target) {', '  const list = matrix.flat();', '  let lo = 0, hi = list.length;', '  while (lo < hi) {', '    const mid = (lo + hi) >> 1;', '    if (list[mid] >= target) hi = mid;', '    else lo = mid + 1;', '  }', '  return list[lo] === target;', '}'],
      extra: 'The search itself is fast. But flat() reads and copies every cell first. So the time is as bad as before, and the copy needs memory too.',
      learn: 'The search reads only a few places of the list. We need those cells, not the whole copy.',
    },
  ],
  best: { name: 'Search without a copy', cx: ['O(log(rows × cols))', 'O(1)'], steps: n => halvings(n * n) },
  sizes: { of: 'rows and columns', n: [10, 50, 100] },
  see: () => [
    { note: 'The second grid shows the place of each cell in the long list. We count from 0, row after row. This list exists only in our heads. The search works with the places 0 to 11. When it wants a value, we must find the cell.', panels: [cells('the values'), cells('the place of each cell', () => 'pre', (v, i) => i)] },
    { ask: { q: 'We want the row of place 6 without counting cells. By which number do we divide 6?', right: 'By 4, the number of columns', wrong: ['By 3, the number of rows', 'By 12, the number of all cells'] },
      note: 'One row holds 4 cells. 6 ÷ 4 is 1, and 2 is left over. So one full row lies before place 6, and it is in row 1. The 2 left over is the column. A small helper at(i) does this for every place i. at(6) is 16.', panels: [cells('place 6 is row 1, column 2', i => (i < 4 ? 'pre' : i === 6 ? 'on' : i < 6 ? 'sel' : ''))] },
    { ask: { q: 'The target is 13, and the first middle is place 6, with the value 16. We look for the first value that is at least 13. Which cells can we drop?', right: 'The 20 and all of row 2', wrong: ['Only the 20, because it is in the same row', 'All of row 1 and all of row 2'] },
      note: 'Every place after 6 holds a larger value, also in the next row. The 16 itself stays: it can be the first value that is at least 13. So the code says hi = 6. It never asks where a row ends, because it moves places and not rows.', panels: [cells('lo = 0, hi = 6', i => (i === 6 ? 'on' : i > 6 ? 'r2' : ''))] },
    { note: 'The next middle is place 3 with the 7. It is too small, so it is dropped too: lo = 4. Then comes place 5 with the 11, also too small: lo = 6. The borders meet at place 6. The value there is 16 and not 13, so the answer is false.', panels: [cells('lo = hi = 6', i => (i < 6 ? 'out' : i === 6 ? 'on' : 'r2'))] },
    { ask: { q: 'Now the target is 61, larger than all values. lo ends at place 12. What happens if we call at(12)?', right: 'It asks for row 3, and there is none', wrong: ['It reads the last cell again, the 60', 'It starts again at the first cell'], show: [cells('the target is 61', () => 'out')] },
      note: '12 ÷ 4 is 3, with nothing left over. But the last row is row 2. Reading a column of a missing row stops the program with an error. So we first check that lo is below 12, and only then read the cell.', panels: [G('place 12 is outside the grid', [...M74.map(r => r.map(v => ({ v, c: 'out' }))), [{ v: '?', c: 'bad' }, { v: '', c: 'none' }, { v: '', c: 'none' }, { v: '', c: 'none' }]], { rh: [...ROWS, 'row 3'], ch: COLS })] },
  ],
  parts: [
    { name: 'From place to cell', lines: [2, 3], what: 'at(i) turns a place in the long list into a row and a column and reads that cell.', why: 'The number of full rows before place i is the row. What is left over is the column.' },
    { name: 'Search the places', lines: [4, 9], what: 'A normal search for the first value that is at least the target. It reads values only with at(mid).', why: 'The rest of the code does not know that there is a grid.' },
    { name: 'Check the cell', lines: [10, 10], what: 'The place must exist, and the target must stand there.', why: 'The order matters. && stops at the first false, so at(lo) is not called for a place outside the grid.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which cell is place i?', wrong: ['const at = i => matrix[Math.floor(i / rows)][i % rows];', 'const at = i => matrix[i % cols][Math.floor(i / cols)];'], why: ['A row holds cols cells, so we must divide by cols. This works only when rows and cols are equal.', 'Row and column have changed places. The full rows before the cell give the row.'] },
      { line: 4, q: 'Which places do we search?', wrong: ['let lo = 0, hi = cols;', 'let lo = 0, hi = rows + cols;'], why: ['These are only the places of the first row.', 'The long list has one place for each cell. That is rows times cols.'] },
      { line: 10, q: 'When is the target in the grid?', wrong: ['return at(lo) === target;', 'return lo < rows * cols;'], why: ['If all values are too small, lo is outside the grid. Reading that row is an error.', 'This says only that some value is at least the target. It can be a larger one.'] },
    ],
  },
  say: [
    'Each row continues the row before it, so the grid is one sorted list, only cut into rows.',
    'I do not build that list. I divide a place by the number of columns. The result, rounded down, is the row, and the remainder is the column.',
    'Then I run a normal binary search over the places 0 to rows times columns.',
    'At the end I check that the place exists and holds the target. That is O(log(rows × cols)) time and O(1) space.',
  ],
});

// ---------- 374 ----------
// The numbers 1 to 7 with the pick 6: the replies that were asked, and lo and hi under them.
const N374 = [1, 2, 3, 4, 5, 6, 7], reply = m => (m === 6 ? 0 : m < 6 ? 1 : '−1');
const asked = (label, known, cls = {}, lo, hi) => table(label, null, [
  ['number', N374, cls], ['reply', N374.map(m => (known.includes(m) ? reply(m) : '?')), cls],
  ...(lo ? [['', N374.map(m => (m === lo && m === hi ? 'lo hi' : m === lo ? 'lo' : m === hi ? 'hi' : '')), from(0, 6, 'none')]] : []),
]);
DSA.lesson(374, {
  pic: d => [L(`one of these ${d.n} numbers is the pick`, Array.from({ length: d.n }, (_, i) => i + 1), 'list')],
  hand: {
    ask: 'guess(5) replies 1, and guess(7) replies −1. What does our function return?',
    why: 'The reply 1 says that the pick is higher than 5. The reply −1 says that it is lower than 7. Only 6 is left.',
    wrong: [
      [0, '0 is what guess replies when we ask about the pick. Our function must return the pick itself.'],
      [4, 'This reads the replies the wrong way round. 1 means that the pick is higher than our number.'],
    ],
  },
  ideas: [{
    name: 'Ask 1, 2, 3, …', cx: ['O(n)', 'O(1)'],
    say: 'Ask about 1, then 2, then 3. Stop when the reply is 0.',
    code: ['function guessNumber(n, guess) {', '  let num = 1;', '  while (guess(num) !== 0) num++;', '  return num;', '}'],
    slow: { steps: n => n, why: 'If the pick is n, we ask n questions. With two billion numbers that takes far too long. We treat the reply 1 only as "not this one".' },
    learn: 'A reply says more than "wrong". It says on which side the pick is.',
  }],
  best: { name: 'Ask the middle', cx: ['O(log n)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'numbers', n: [10, 1000000, 2147483647] },
  see: () => [
    { note: 'A small game: n is 7, and the pick is 6. The row shows what guess would reply for each number. Our code cannot see this row. Each reply costs one question.', panels: [asked('all replies, if we could see them', N374, { 5: 'hit' })] },
    { ask: { q: 'Our loop has only two moves: hi = mid, or lo = mid + 1. But there are three replies. Which move is right for the reply 0?', right: 'hi = mid', wrong: ['lo = mid + 1', 'Either one, the pick is found anyway'] },
      note: 'The reply 0 means that mid is the pick, so mid must stay in the range. hi = mid keeps it. lo = mid + 1 would lose it. So 0 goes together with −1: the pick is mid or lower. Only the reply 1 moves lo.', panels: [table('three replies, two moves', null, [['number', N374], ['reply', N374.map(reply)], ['move', N374.map(m => (m < 6 ? 'lo' : 'hi')), { ...from(0, 4, 'out'), ...from(5, 6, 'r2') }]])] },
    { note: 'Now we play. One sentence stays true all the time: the pick is one of the numbers from lo to hi, both included. The first middle is 4, and the reply is 1. So 1 to 4 are out, and lo = 5.', panels: [asked('lo = 5, hi = 7', [4], from(0, 3, 'out'), 5, 7)] },
    { note: 'The middle of 5 and 7 is 6. The reply is 0, so hi = 6. The code does not stop here. It only notes that the pick is 6 or lower.', panels: [asked('lo = 5, hi = 6', [4, 6], { ...from(0, 3, 'out'), 6: 'out' }, 5, 6)] },
    { ask: { q: 'Two numbers are left, 5 and 6. The middle is 5.5. Which rounding makes the range smaller after every reply?', right: 'Down, to 5', wrong: ['Up, to 6', 'Both do'] },
      note: 'If we ask 6 and get 0, then hi = 6 changes nothing, and the loop runs forever. If we ask 5, either hi becomes 5 or lo becomes 6. Here the reply is 1, so lo = 6.', panels: [asked('lo = 6, hi = 6', [4, 5, 6], { ...from(0, 4, 'out'), 5: 'hit', 6: 'out' }, 6, 6)] },
    { note: 'One number is left. The pick was never thrown away, and the task promises that a pick exists. So this number is the pick. We need no last question.', panels: [asked('the pick is 6', [4, 5, 6], { ...from(0, 4, 'out'), 5: 'hit', 6: 'out' })] },
  ],
  parts: [
    { name: 'Range', lines: [2, 2], what: 'The pick can be every number from 1 to n.', why: 'These are numbers and not indexes. So 1 and n are both possible answers.' },
    { name: 'Take the middle', lines: [3, 4], what: 'While two or more numbers are left, ask about the middle one, rounded down.', why: 'Rounded down, mid is always below hi. So hi = mid makes the range smaller. Math.floor also works for sums above 2³¹.' },
    { name: 'Use the reply', lines: [5, 6], what: 'For 0 or −1 the pick is mid or lower. For 1 it is above mid.', why: 'Three replies become one yes or no question. The pick stays in the range each time.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the only number that is left.', why: 'A pick always exists, so it cannot be a wrong number.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which numbers are possible at the start?', wrong: ['let lo = 0, hi = n - 1;'], why: ['These are the indexes of an array. If the pick is n, this range does not contain it.'] },
      { line: 4, q: 'Which number do we ask about?', wrong: ['const mid = Math.ceil((lo + hi) / 2);'], why: ['With two numbers left, mid is hi. If the reply is 0 or −1, hi = mid changes nothing, and the loop never ends.'] },
      { line: 5, q: 'For which replies does hi move to mid?', wrong: ['if (guess(mid) < 0) hi = mid;', 'if (guess(mid) >= 0) hi = mid;'], why: ['The reply 0 now moves lo past mid. So the pick itself is thrown away.', 'The reply 1 says that the pick is higher. This keeps the lower side.'] },
    ],
  },
  say: [
    'Each reply tells me the side of the pick, so asking the middle number removes half of the numbers.',
    'guess has three replies, but I need two moves. 0 and −1 both mean that the pick is mid or lower, so mid stays.',
    'I round the middle down. Then the range gets smaller in every round, and the loop ends.',
    'One number is left, and it must be the pick. That is O(log n) questions and O(1) space.',
  ],
});

// ---------- 981 ----------
const T981 = [2, 4, 6, 9], V981 = ['cold', 'mild', 'warm', 'hot'];
// at: the place where lo and hi have met. It adds a column for the place after the last entry.
const temps = (label, t, cls = {}, known = [0, 1, 2, 3], at) => table(label, at === undefined ? [0, 1, 2, 3] : [0, 1, 2, 3, 'end'], [...(at === undefined ? [] : [['', [0, 1, 2, 3, 4].map(i => (i === at ? 'lo hi' : '')), from(0, 4, 'none')]]), ['time', T981, cls], ['value', V981, cls], [`later than ${t}?`, T981.map((x, i) => (known.includes(i) ? (x > t ? 'yes' : 'no') : '?')), cls]]);
const say981 = c => `${c[0]}(${c.slice(1).map(x => (typeof x === 'string' ? `"${x}"` : x)).join(', ')})`;
DSA.lesson(981, {
  pic: d => [L('the calls, in this order', d.ops.map(say981), 'list')],
  hand: {
    ask: 'What do these seven calls return? A set call returns nothing, which is shown as null.',
    why: 'At time 5 the value from time 4 is still valid: "mild". At time 9 "hot" was just saved. At time 1 nothing was saved yet, so "".',
    wrong: [
      [[null, null, null, null, '', 'hot', ''], 'This accepts only the exact time. Nothing was saved at time 5, but the value from time 4 is still valid.'],
      [[null, null, null, null, 'warm', 'hot', 'cold'], 'This takes the next saved value when the time is not found. But "warm" came at time 6, which is after 5.'],
    ],
  },
  ideas: [
    {
      name: 'Key plus time', cx: ['O(1)', 'O(n)'],
      say: 'A Map finds things fast. So join the key and the time to one text and save the value under it.',
      code: ['class TimeMap {', '  constructor() {', '    this.store = new Map();', '  }', '  set(key, value, timestamp) {', "    this.store.set(key + '@' + timestamp, value);", '  }', '  get(key, timestamp) {', "    return this.store.get(key + '@' + timestamp) || '';", '  }', '}'],
      fails: { d: { init: [], ops: [['set', 'temp', 'mild', 4], ['get', 'temp', 5]] }, why: 'The value was saved under "temp@4", and we ask for "temp@5". A Map finds only exact keys. It cannot tell us which saved time comes just before 5.' },
      learn: 'The asked time is often between two saved times. We need the latest saved time that is not after it.',
    },
    {
      name: 'Walk back in a list', cx: ['O(n) per get', 'O(n)'],
      say: 'Give each key a list, and add each new value at its end. For get, walk from the newest entry back to the first one that is not too new.',
      code: ['class TimeMap {', '  constructor() {', '    this.store = new Map();', '  }', '  set(key, value, timestamp) {', '    if (!this.store.has(key)) this.store.set(key, []);', '    this.store.get(key).push([timestamp, value]);', '  }', '  get(key, timestamp) {', '    const list = this.store.get(key) || [];', '    for (let i = list.length - 1; i >= 0; i--)', '      if (list[i][0] <= timestamp) return list[i][1];', "    return '';", '  }', '}'],
      slow: { steps: n => n, why: 'A question about an early time walks over nearly the whole list. With 100,000 entries and 100,000 such questions, that is ten billion steps.' },
      learn: 'Each set comes later than the one before. So every list is already sorted by time, and we never sort it.',
    },
  ],
  best: { name: 'Search in the list', cx: ['O(log n) per get', 'O(n)'], steps: halvings },
  sizes: { of: 'entries of one key', n: [10, 1000, 100000] },
  see: () => [
    { note: 'This is the list of "temp". The question is get("temp", 5). Ask each entry: "were you saved later than 5?" The times rise, so the answers are first no, then yes. A no is allowed, a yes is too new.', panels: [temps('get("temp", 5)', 5, { ...from(2, 3, 'r2') })] },
    { ask: { q: 'Two entries say no, so both are allowed. Which entry is the answer for time 5?', right: 'The last no', wrong: ['The first no', 'The first yes'] },
      note: 'The newest allowed value is the right one: "mild", from time 4. It stands directly before the first yes. So we search for the first yes and take the entry before it.', panels: [temps('the entry before the first yes', 5, { 1: 'hit', ...from(2, 3, 'r2') })] },
    { note: 'The search starts with lo = 0 and hi = 4. Entry 2 says yes. It can be the first yes, so hi goes onto it: hi = 2. Entry 1 says no. It cannot be the first yes, so lo goes past it: lo = 2. They have met, and the answer is entry lo − 1 = 1.', panels: [temps('only entries 2 and 1 were asked', 5, { 0: 'out', 1: 'hit', ...from(2, 3, 'r2') }, [1, 2], 2)] },
    { ask: { q: 'Now we ask for time 9, and "hot" was saved exactly at 9. Where does lo end?', right: 'At 4, after the last entry', wrong: ['At 3, on the entry "hot"', 'At 2, on the entry "warm"'], show: [table('get("temp", 9)', [0, 1, 2, 3], [['time', T981], ['value', V981]])] },
      note: '9 is not later than 9, so "hot" is allowed. Entry 2 and entry 3 both say no, so lo moves to 4. Then lo − 1 = 3 gives "hot". This is why the test is "larger than" and not "at least".', panels: [temps('no entry is too new', 9, { ...from(0, 2, 'out'), 3: 'hit' }, [2, 3], 4)] },
    { ask: { q: 'Now we ask for time 1. All entries are too new, so lo stays 0. Which entry is the one before lo?', right: 'There is none', wrong: ['"cold", the oldest one', '"hot", the last one'], show: [table('get("temp", 1)', [0, 1, 2, 3], [['time', T981], ['value', V981]])] },
      note: 'lo = 0 means that no entry is allowed. We must return "" and not read list[−1]. A key that was never set gets an empty list. There lo is 0 as well, so the same check covers it.', panels: [temps('every entry is too new', 1, from(0, 3, 'r2'), [0, 1, 2], 0)] },
  ],
  parts: [
    { name: 'One list per key', lines: [2, 4], what: 'The Map leads from a key to its list of entries.', why: 'A question about one key never has to look at the entries of another key.' },
    { name: 'set', lines: [5, 8], what: 'Make an empty list for a new key. Then add the pair of time and value at the end.', why: 'The newest time always belongs at the end. So set costs O(1).' },
    { name: 'Get the list', lines: [9, 11], what: 'Take the list of the key, or an empty one. The borders go around all entries.', why: 'With an empty list lo and hi are both 0, and the loop does not run.' },
    { name: 'Find the border', lines: [12, 16], what: 'Halve the list until lo and hi meet at the first entry that is too new, or after the last entry.', why: 'An entry that is too new can be the first one, so hi keeps it. An allowed entry cannot, so lo goes past it.' },
    { name: 'One entry back', lines: [17, 17], what: 'Return the value before the border, or "" if nothing stands there.', why: 'Of all allowed entries, this is the newest.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What happens before we add an entry?', wrong: ['this.store.set(key, []);'], why: ['This starts a new list at every set, so all older values of the key are lost.'] },
      { line: 10, q: 'Which list do we search?', wrong: ['const list = this.store.get(key);'], why: ['For a key that was never set this is undefined. Reading its length is an error.'] },
      { line: 14, q: 'When is the middle entry too new?', wrong: ['if (list[mid][0] >= timestamp) hi = mid;', 'if (list[mid][0] < timestamp) hi = mid;'], why: ['An entry saved exactly at the asked time is allowed. Here it counts as too new.', 'This entry is older than the asked time, so it is allowed. The search goes to the wrong side.'] },
      { line: 17, q: 'Which value do we return?', wrong: ["return lo === 0 ? '' : list[lo][1];", 'return list[lo - 1][1];'], why: ['lo is the first entry that is too new, or the place after the last entry. The answer is the entry before it.', 'If no entry is allowed, lo is 0. There is no entry at −1, so this is an error.'] },
    ],
  },
  say: [
    'Each key has its own list of pairs, time and value. The times only rise, so adding at the end keeps the list sorted.',
    'For get I need the latest entry that is not after the asked time. An exact match is not needed.',
    'I search for the first entry that is too new and return the one before it.',
    'If there is no entry before it, or the key is unknown, I return an empty string.',
    'set is O(1), and get is O(log n) for the n entries of that key. The space is O(n) for all entries.',
  ],
});
})();
