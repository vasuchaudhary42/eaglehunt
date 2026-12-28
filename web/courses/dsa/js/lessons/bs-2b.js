// Full lessons for js/problems/bs-2.js, second half: search for a limit (410, 1011) and search by a sign in the array (153, 540).
(() => {
// 410 and 1011: fill group after group up to a limit. Gives the group number of each value and the sum of each group.
const fill = (a, limit) => { const g = [], sums = [0]; for (const x of a) { if (sums[sums.length - 1] + x > limit) sums.push(0); sums[sums.length - 1] += x; g.push(sums.length - 1); } return { g, sums }; };
const COL = ['sel', 'r2', 'hit', 'pre', 'on', ''];
const groups = (label, a, g, extra = {}) => A(label, a, { cls: i => extra[i] || COL[g[i] % COL.length] });
// A small table of limits: how many groups each one needs, and if that is allowed. known: false draws a "?" for it.
const table = (label, a, max, limits, names, known = () => true) => {
  const n = limits.map(x => fill(a, x).sums.length);
  return G(label, [n.map((v, i) => (known(limits[i]) ? { v, c: '' } : { v: '?', c: 'out' })), n.map((v, i) => (known(limits[i]) ? { v: v <= max ? 'yes' : 'no', c: v <= max ? 'hit' : 'bad' } : { v: '?', c: 'out' }))], { rh: names, ch: limits });
};
const range = (lo, hi, what) => L(what, [`lo = ${lo}`, `hi = ${hi}`], 'list');

const N = [7, 2, 5, 10, 8];
const cut = limit => { const { g, sums } = fill(N, limit); return [groups(`limit ${limit}: ${sums.length} parts, one colour each`, N, g), L('sums of the parts', sums, 'list')]; };

DSA.lesson(410, {
  hand: {
    ask: 'Cut this array into two parts. How small can the larger of the two sums be?',
    why: 'There are only four places for the cut. 7 + 2 + 5 = 14 and 10 + 8 = 18 is the best one. The other three cuts give 25, 23 and 24.',
    wrong: [
      [16, 'This is half of the total, 32. But no cut gives 16 and 16, because the numbers cannot be split.'],
      [17, '7 + 10 = 17 and 2 + 5 + 8 = 15. But 7 and 10 are not neighbours, and each part must be a block of neighbours.'],
      [14, 'This is the smaller sum of the best cut. We are asked for the larger one.'],
    ],
  },
  ideas: [
    {
      name: 'Try every cut', cx: ['O(nᵏ)', 'O(k)'],
      say: 'Try every end for the first part. The rest is the same problem with one part less. Keep the cut whose largest sum is the smallest.',
      code: ['function splitArray(nums, k) {', '  const best = (start, parts) => {', '    if (parts === 1) return nums.slice(start).reduce((s, x) => s + x, 0);', '    let sum = 0, min = Infinity;', '    for (let i = start; i <= nums.length - parts; i++) {', '      sum += nums[i];', '      min = Math.min(min, Math.max(sum, best(i + 1, parts - 1)));', '    }', '    return min;', '  };', '  return best(0, k);', '}'],
      slow: { steps: n => { let c = 1; for (let i = 1; i <= 5; i++) c = c * (n - i) / i; return c; }, why: 'The table counts only the different cuts, and only for k = 6. With k = 50 the number of cuts is far too big for any computer.' },
      learn: 'A cut is judged by one number: its largest sum. So look for that number, not for the cut.',
    },
    {
      name: 'Try every limit', cx: ['O(n × S)', 'O(1)'],
      say: 'Choose a limit that no sum may pass. Fill a part until the next number does not fit, then start a new part. If this makes too many parts, raise the limit by 1.',
      code: ['function splitArray(nums, k) {', '  let limit = Math.max(...nums);', '  while (partsNeeded(nums, limit) > k) limit++;', '  return limit;', '}', '', 'function partsNeeded(nums, limit) {', '  let parts = 1, sum = 0;', '  for (const x of nums) {', '    if (sum + x > limit) { parts++; sum = x; }', '    else sum += x;', '  }', '  return parts;', '}'],
      slow: { steps: n => n * 1e6 * Math.ceil(n / 6 - 1), why: 'S is the total of all numbers. The number of cuts no longer matters, and one limit is quick to test. But numbers go up to a million, so there can be millions of limits. The table uses the largest numbers and k = 6.' },
      learn: 'Testing one limit is cheap. Now we need a way to test only a few of them.',
    },
  ],
  best: { name: 'Halve the limits', cx: ['O(n log S)', 'O(1)'], steps: n => n * Math.ceil(Math.log2(n * 1e6)) },
  sizes: { of: 'numbers', n: [20, 100, 1000] },
  see: () => [
    { note: 'The answer lies between 10, the largest number, and 32, the total. We test the middle, 21. The first part takes 7, 2 and 5. The 10 does not fit, so it starts part two. Ending a part earlier never helps: it only gives the next part more to hold.', panels: [...cut(21), range(10, 32, 'limits still possible')] },
    { ask: { q: 'We may use 2 parts, and limit 21 needs 2. Which limits can we stop thinking about?', right: 'All limits above 21', wrong: ['All limits below 21', '21 and all limits above it'] },
      note: '21 works, so nothing above it can be the smallest. But 21 itself may be the answer until we find a smaller one. So it stays: hi = 21.', panels: [table('limits and the parts they need', N, 2, [15, 17, 19, 21, 23, 25], ['parts', '2 or less?'], x => x === 21), range(10, 21, 'limits still possible')] },
    { note: 'The next middle is 15. Now 10 and 8 do not fit together, and three parts are needed. That is one too many, so 15 is too small.', panels: [...cut(15), range(10, 21, 'limits still possible')] },
    { ask: { q: 'Limit 15 needs 3 parts. Could limit 12 do it with 2?', right: 'No, then 15 could do it too', wrong: ['Maybe, we have not counted it', 'Yes, small sums need fewer parts'] },
      note: 'A cut whose sums are at most 12 also keeps the limit 15. So if 12 worked, 15 would work. One "no" rules out every smaller limit as well: lo = 16.', panels: [table('limits and the parts they need', N, 2, [11, 12, 13, 14, 15, 21], ['parts', '2 or less?'], x => x === 15 || x === 21), range(16, 21, 'limits still possible')] },
    { note: 'Here are all limits that are left. The answers are first "no" and then only "yes". They change once. Binary search closes in on the first "yes", which is 18.', panels: [table('limits and the parts they need', N, 2, [16, 17, 18, 19, 20, 21], ['parts', '2 or less?'])] },
    { ask: { q: 'Limit 17 failed and limit 18 works. We fill the parts with limit 18. What do we know about their largest sum before we add anything up?', right: 'It is exactly 18', wrong: ['It is 18 or less, we must add to find out', 'Nothing, a limit is not a real sum'] },
      note: 'With a largest sum of 17 or less, limit 17 would have worked too. So the first limit that works is always a real sum, and we can return it. Here the parts are 14 and 18.', panels: cut(18) },
    { ask: { q: 'Another input: [5, 1, 1, 1] with k = 3. Limit 5 needs only 2 parts, but we must make exactly 3. Does limit 5 work?', right: 'Yes', wrong: ['No, the count must be exactly 3', 'We cannot know before we test limit 4'], show: [A('another input, k = 3', [5, 1, 1, 1])] },
      note: 'Cut 1, 1, 1 once more, into 1 and 1, 1. A piece of a part never has a bigger sum than the part, because no number is negative. So the test is "k parts or fewer".', panels: [groups('2 parts, cut once more to make 3', [5, 1, 1, 1], [0, 1, 2, 2]), L('sums of the parts', [5, 1, 2], 'list')] },
  ],
  parts: [
    { name: 'The range of limits', lines: [2, 2], what: 'Start at the largest number and end at the total sum.', why: 'Each number must fit into some part. And with the total as the limit, one part holds everything.' },
    { name: 'Test the middle', lines: [3, 4], what: 'While more than one limit is left, take the middle one.', why: 'When lo and hi are equal, only one limit is left, and it is the answer.' },
    { name: 'Keep one half', lines: [5, 6], what: 'If mid works, keep mid and what is below it. If not, continue above mid.', why: 'A limit that works may be the answer, so it stays in the range. A limit that fails never is.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the one limit that is left.', why: 'Everything below it failed, and it works itself.' },
    { name: 'Count the parts', lines: [11, 18], what: 'Fill a part until the next number would pass the limit. Then this number starts a new part.', why: 'Full parts leave the least for later, so this is the smallest count for the limit.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which limits do we search?', wrong: ['let lo = 0, hi = nums.reduce((s, x) => s + x, 0);'], why: ['A number above the limit just gets its own part, and the count does not complain. So a limit that is too small can look fine.'] },
      { line: 5, q: 'When does mid work, and what do we keep?', wrong: ['if (partsNeeded(nums, mid) === k) hi = mid;', 'if (partsNeeded(nums, mid) <= k) hi = mid - 1;'], why: ['A big limit may need fewer than k parts. This line then takes it for too small and goes up.', 'mid works, so it may be the answer. This line throws it away.'] },
      { line: 14, q: 'The next number is x. When does a new part start, and with what sum?', wrong: ['if (sum + x > limit) { parts++; sum = 0; }', 'if (sum + x >= limit) { parts++; sum = x; }'], why: ['x belongs to the new part. With sum = 0 it is counted in no part at all.', 'A sum equal to the limit is allowed. Here such a part is cut too early, so the count is too high.'] },
    ],
  },
  say: [
    'Trying all cuts is hopeless. But a cut is judged by its largest sum only, so I search for that number.',
    'For one limit I fill each part as far as it goes. That gives the fewest parts in one pass.',
    'If a limit works, every bigger one works too. So I can binary search between the largest number and the total.',
    'Fewer than k parts is fine, because I can always cut a part again. The time is O(n log S), where S is the total, and the space is O(1).',
  ],
});

// 1011: one plan is a day number for each package. gone: how many packages have left after each day.
const W = [3, 2, 2, 4, 1, 4];
const plan = (label, g, extra) => groups(label, W, g, extra);
const load = cap => { const { g, sums } = fill(W, cap); return [plan(`capacity ${cap}: ${sums.length} days, one colour each`, g), L('load of each day', sums, 'list')]; };
const SMALL = [1, 2, 3, 1, 1];

DSA.lesson(1011, {
  hand: {
    ask: 'The packages leave in this order, in at most 3 days. What is the smallest ship that can do it?',
    why: 'Capacity 6 works: 3 + 2, then 2 + 4, then 1 + 4. Capacity 5 is not enough: three days carry at most 15, and the total is 16.',
    wrong: [
      [7, 'A ship of 7 does it: 3 + 2 + 2, then 4 + 1, then 4. But a ship of 6 can do it too, with other loads.'],
      [5, '16 divided by 3 is a little more than 5. Three days with 5 carry only 15, so one unit stays on land.'],
    ],
  },
  ideas: [
    {
      name: 'Share the weight', cx: ['O(n)', 'O(1)'],
      say: 'Divide the total weight by the days and round up. The ship must also hold the heaviest package, so take the larger of the two numbers.',
      code: ['function shipWithinDays(weights, days) {', '  const total = weights.reduce((s, w) => s + w, 0);', '  return Math.max(Math.max(...weights), Math.ceil(total / days));', '}'],
      fails: { d: { weights: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days: 5 }, why: 'The total is 55, so the formula says 11 a day. But after 1 + 2 + 3 + 4 the ship holds 10, and the 5 does not fit. One unit of room stays empty. The later days waste more, and 11 needs six days.' },
      learn: 'No formula knows how much room stays empty. We must load a ship to see if it is big enough.',
    },
  ],
  best: { name: 'Halve the ship sizes', cx: ['O(n log S)', 'O(1)'] },
  see: () => [
    { note: 'Take a ship of 7. Each day we load until the next package does not fit. The days carry 7, 5 and 4. Is this really the best use of the ship?', panels: load(7) },
    { ask: { q: 'Another plan for the ship of 7 leaves room on day 1. It carries 5, 6 and 5. After which day are more packages gone than in the full plan?', right: 'After none of the three days', wrong: ['After day 2, because it carries 6 then and not 5', 'After day 3, because its loads are more equal'], show: [plan('the full plan: 7, 5, 4', fill(W, 7).g), plan('the plan that leaves room: 5, 6, 5', [0, 0, 1, 1, 2, 2])] },
      note: 'The full plan is not behind after day 1. So on day 2 it starts at the same package or a later one, and gets at least as far again. This is true for every day. So no plan needs fewer days than the full one.', panels: [plan('the plan that leaves room', [0, 0, 1, 1, 2, 2]), G('packages gone after each day', [[3, 5, 6].map(v => ({ v, c: 'hit' })), [2, 4, 6].map(v => ({ v, c: '' }))], { rh: ['full', 'with room'], ch: ['day 1', 'day 2', 'day 3'] })] },
    { ask: { q: 'We have 3 days. A ship of 10 needs only 2. What does this tell us?', right: 'The answer is 10 or smaller', wrong: ['10 is wrong, because one day is left over', 'The answer is larger than 10'], show: load(10) },
      note: 'Finishing early is fine, so 10 is enough. Every bigger ship can use the same loads, so it is enough too. We keep 10 and look below it.', panels: [table('ship sizes and days', W, 3, [6, 7, 8, 9, 10, 11], ['days', '3 or less?'], x => x >= 10), range(4, 10, 'sizes still possible')] },
    { ask: { q: 'Next we test 7. It is enough, so 4 to 7 are left. Then we test 5, and it needs 4 days. Which sizes are left now?', right: '6 and 7', wrong: ['5, 6 and 7', 'Only 4'] },
      note: '5 is too small, and a ship smaller than 5 can only be slower. So lo moves to 6. The last test, 6, is enough, and 6 is the answer.', panels: [table('ship sizes and days', W, 3, [4, 5, 6, 7, 8, 9], ['days', '3 or less?'], x => x !== 4), range(6, 7, 'sizes still possible')] },
    { ask: { q: 'Another input, with 4 days. Our loading rule counts 4 days for a ship of 2. Is a ship of 2 enough?', right: 'No, one package is too heavy for it', wrong: ['Yes, 4 days are allowed', 'No, 4 days are one too many'], show: [groups('capacity 2: the rule counts 4 days', SMALL, fill(SMALL, 2).g)] },
      note: 'The 3 goes into an empty ship, and nobody checks that it fits. So the count is wrong for ships below the heaviest package. That is why the search starts at the heaviest one.', panels: [groups('the 3 is heavier than the ship', SMALL, fill(SMALL, 2).g, { 2: 'bad' }), range(3, 8, 'the right range for this input')] },
  ],
  parts: [
    { name: 'The range of ships', lines: [2, 2], what: 'The smallest ship to try holds the heaviest package. The largest holds everything at once.', why: 'Below lo the count would be wrong. At hi one day is enough, so an answer always exists.' },
    { name: 'Take the middle ship', lines: [3, 4], what: 'While more than one size is left, test the one in the middle.', why: 'Each test removes about half of the sizes.' },
    { name: 'Load it', lines: [5, 9], what: 'Walk over the packages once. If a package does not fit, start a new day with an empty ship. Then load it.', why: 'The load line runs in both cases, so the package that did not fit goes onto the new ship.' },
    { name: 'Keep one half', lines: [10, 11], what: 'Enough days: keep this ship and try smaller ones. Too many days: only bigger ships are left.', why: 'A bigger ship never needs more days, so one test speaks for a whole side.' },
    { name: 'Answer', lines: [13, 13], what: 'Return the size where lo and hi meet.', why: 'It is enough, and every smaller size was ruled out.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we know before the first package is loaded?', wrong: ['let need = 0, load = 0;'], why: ['The first ship already uses day 1. Counting from 0 forgets this day, so a ship that is too small passes.'] },
      { line: 7, q: 'The next package is w, and line 8 loads it. What happens before that?', wrong: ['if (load + w > cap) { need++; load = w; }', 'if (load > cap) { need++; load = 0; }'], why: ['Line 8 adds w as well, so this package would count twice.', 'This looks only at what is already loaded. The ship is too full before the new day starts.'] },
      { line: 11, q: 'This ship needs too many days. Where do we continue?', wrong: ['else lo = cap;'], why: ['With lo = 5 and hi = 6 the middle is 5 again. Nothing changes, and the loop never ends.'] },
    ],
  },
  say: [
    'Total divided by days is only a lower bound, because packages cannot be split and room stays empty.',
    'For one ship size I load as much as fits each day. This plan is never behind any other plan, so it gives the fewest days.',
    'A bigger ship never needs more days. So I binary search the size, from the heaviest package to the total weight.',
    'Each test is one pass. That makes O(n log S) time, where S is the total weight, and O(1) space.',
  ],
});

// 153: bars. The left run stands before the drop, the right run after it. Places outside lo..hi are grey.
const M = [8, 9, 2, 3, 5, 6, 7];
const bars = (label, a, lo, hi, mid, colour = () => 'sel') => B(label, a, { cls: i => (i < lo || i > hi ? 'out' : i === mid ? 'on' : colour(i)), ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }, ...(mid === undefined ? [] : [{ n: 'mid', i: mid, c: 'p3' }])] });
const run = i => (i < 2 ? 'r2' : 'sel');

DSA.lesson(153, {
  hand: {
    ask: 'This array was sorted, and then a block moved from the front to the end. What is its smallest value?',
    why: 'The values rise from 8 to 9, then drop to 2, and rise again. The smallest value stands right after the drop.',
    wrong: [
      [8, 'The first value is the smallest only if nothing was moved. Here the array starts in the middle of the old order.'],
      [9, 'This is the last value before the drop. It is the largest value. The smallest one comes right after it.'],
    ],
  },
  ideas: [
    {
      name: 'Look at every value', cx: ['O(n)', 'O(1)'],
      say: 'Walk over the array and keep the smallest value.',
      code: ['function findMin(nums) {', '  let min = nums[0];', '  for (const x of nums) min = Math.min(min, x);', '  return min;', '}'],
      slow: { steps: n => n, why: 'It is right, but it would be the same code for an unsorted array. The task asks for O(log n), so we must use the order.' },
      learn: 'The array is still nearly sorted: it rises, drops at most once, and rises again. The smallest value stands after the drop.',
    },
    {
      name: 'Compare with the first', cx: ['O(log n)', 'O(1)'],
      say: 'Use binary search. If the middle value is larger than the first one, the left part rises, so the drop must be on the right.',
      code: ['function findMin(nums) {', '  let lo = 0, hi = nums.length - 1;', '  while (lo < hi) {', '    const mid = (lo + hi) >> 1;', '    if (nums[mid] > nums[lo]) lo = mid + 1;', '    else hi = mid;', '  }', '  return nums[lo];', '}'],
      fails: { d: { nums: [11, 13, 15, 17] }, why: 'Nothing was moved here, so there is no drop. 13 is larger than 11, and the search goes right. But the smallest value is the first one, and it is now lost.' },
      learn: 'A middle above the first value can mean two things: go right, or no drop at all. We need a comparison with one meaning.',
    },
  ],
  best: { name: 'Compare with the last', cx: ['O(log n)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'values', n: [10, 1000, 5000] },
  see: () => [
    { note: 'There are two rising runs. The left run, 8 and 9, was the end of the sorted array. So each of its values is larger than every value in the right run. The last value, 7, is always in the run that holds the smallest value.', panels: [bars('two runs', M, 0, 6, undefined, run)] },
    { ask: { q: 'The middle value is 3, and the last value is 7. Where can the smallest value be?', right: 'At mid or left of it', wrong: ['Only left of mid', 'Right of mid'], show: [bars('compare 3 with 7', M, 0, 6, 3)] },
      note: '3 is smaller than 7, so there is no drop between them. The values from 3 to 7 only rise, and 5, 6 and 7 are out. But 3 itself could be the smallest, so it stays: hi = mid.', panels: [bars('hi moves to mid', M, 0, 3)] },
    { ask: { q: 'Now the middle value is 9, and the last value of the range is 3. Where is the smallest value?', right: 'Right of mid', wrong: ['At mid or right of it', 'Left of mid'], show: [bars('compare 9 with 3', M, 0, 3, 1)] },
      note: '9 is larger than 3, so the drop lies between them. The smallest value comes after the drop. And 9 cannot be it, because 3 is smaller. So mid goes out too: lo = mid + 1.', panels: [bars('lo moves past mid', M, 2, 3)] },
    { note: 'Two values are left, and mid is the left one of them. 2 is smaller than 3, so hi moves to mid. Both pointers stand on 2, the smallest value.', panels: [bars('lo and hi meet', M, 2, 2)] },
    { ask: { q: 'lo and hi stand on the same place. What would happen if the loop ran once more?', right: 'Nothing would change, so it would run forever', wrong: ['lo would move past the smallest value', 'It would check the value and then stop'] },
      note: 'mid would be the same place too. The value is not larger than itself, so hi = mid changes nothing. That is why the loop runs only while lo is smaller than hi.', panels: [bars('mid is lo and hi', M, 2, 2, 2)] },
    { ask: { q: 'This array was not rotated, and the comparison with the first value failed here. Where does the comparison of 13 with the last value send us?', right: 'To the left, with 13 still in the range', wrong: ['To the right, because 13 is larger than 11', 'Nowhere, a sorted array needs its own test first'], show: [bars('no drop: compare 13 with 17', [11, 13, 15, 17], 0, 3, 1)] },
      note: '13 is smaller than 17, so everything from 13 on only rises. The smallest value is at 13 or left of it. That is true with a drop and without one, so no extra test is needed.', panels: [bars('hi moves to mid', [11, 13, 15, 17], 0, 1)] },
  ],
  parts: [
    { name: 'The range', lines: [2, 2], what: 'Start with the whole array.', why: 'The smallest value is somewhere between lo and hi. Every step keeps this true.' },
    { name: 'Halve it', lines: [3, 4], what: 'While two or more places are left, take the middle one.', why: 'With one place left there is nothing to compare.' },
    { name: 'Drop on the right', lines: [5, 5], what: 'The middle is larger than the last value: continue after mid.', why: 'A smaller value stands to the right, so mid cannot be the smallest.' },
    { name: 'No drop on the right', lines: [6, 6], what: 'Otherwise cut off everything after mid, but keep mid.', why: 'The values after mid are all larger than mid. Mid itself may be the smallest.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the value at the last place.', why: 'The task asks for the value, not for the index.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How long do we search?', wrong: ['while (lo <= hi) {'], why: ['With one place left, hi = mid changes nothing. The loop never ends.'] },
      { line: 5, q: 'When do we go right, and where does the range start then?', wrong: ['if (nums[mid] > nums[lo]) lo = mid + 1;', 'if (nums[mid] > nums[hi]) lo = mid;'], why: ['In a sorted range the middle is also larger than the first value. The search then leaves the smallest value behind.', 'With two places left, mid is lo. Then lo = mid changes nothing, and the loop never ends.'] },
      { line: 6, q: 'The part from mid to hi only rises. What is left to search?', wrong: ['else hi = mid - 1;'], why: ['mid can hold the smallest value itself. This line throws it out of the range.'] },
    ],
  },
  say: [
    'A rotated sorted array is two rising runs with one drop, and the smallest value stands right after the drop.',
    'I compare the middle with the last value, because the last value is always in the run of the smallest one.',
    'If the middle is larger, the drop is to its right, and mid is out. If not, nothing after mid can be the smallest, but mid can.',
    'This also works when the array was not rotated. Each step halves the range, so it is O(log n) time and O(1) space.',
  ],
});

// 540: boxes of two places, (0, 1), (2, 3) and so on. known(b) says if box b was already compared.
const P = [1, 1, 3, 3, 4, 4, 6, 7, 7, 9, 9];
const boxes = (label, known, cls = () => '') => {
  const at = P.flatMap((v, i) => (i % 2 ? [] : [i]));
  return G(label, [at.map((i, b) => ({ v: i + 1 < P.length ? `${P[i]} ${P[i + 1]}` : `${P[i]}`, c: cls(b) })), at.map((i, b) => { const eq = P[i] === P[i + 1]; return known(b) ? { v: eq ? 'yes' : 'no', c: eq ? 'hit' : 'bad' } : { v: '?', c: 'out' }; })], { rh: ['values', 'a pair?'], ch: at.map(i => (i + 1 < P.length ? `${i}, ${i + 1}` : `${i}`)) });
};
const row = (label, lo, hi, mid) => A(label, P, { cls: i => (i < lo || i > hi ? 'out' : i === mid ? 'on' : 'sel'), ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }, ...(mid === undefined ? [] : [{ n: 'mid', i: mid, c: 'p3' }])] });

DSA.lesson(540, {
  hand: {
    ask: 'Which value in this sorted array has no partner?',
    why: '1, 3, 4, 7 and 9 each stand there twice, side by side. Only 6 stands alone.',
    wrong: [
      [4, '4 stands in the middle, and its right neighbour is 6. But its partner is the 4 on its left.'],
      [5, '5 is missing between 4 and 6. The task does not ask for a gap. It asks for a value of the array that has no partner.'],
    ],
  },
  ideas: [
    {
      name: 'Walk in steps of two', cx: ['O(n)', 'O(1)'],
      say: 'The array is sorted, so partners stand side by side. Compare places 0 and 1, then 2 and 3, and so on. The first two that differ give the answer.',
      code: ['function singleNonDuplicate(nums) {', '  for (let i = 0; i < nums.length; i += 2)', '    if (nums[i] !== nums[i + 1]) return nums[i];', '}'],
      slow: { steps: n => Math.ceil(n / 2), why: 'It is right and short. But the single value may stand at the end, and then every pair is read. The task asks for O(log n).' },
      learn: 'We look for the first broken pair. Maybe we can jump to it and not walk.',
    },
    {
      name: 'Halve and compare', cx: ['O(log n)', 'O(1)'],
      say: 'Look at the middle and its right neighbour. If they are equal, this pair is fine, so go right. If not, go left.',
      code: ['function singleNonDuplicate(nums) {', '  let lo = 0, hi = nums.length - 1;', '  while (lo < hi) {', '    const mid = (lo + hi) >> 1;', '    if (nums[mid] === nums[mid + 1]) lo = mid + 2;', '    else hi = mid;', '  }', '  return nums[lo];', '}'],
      fails: { d: { nums: [2, 5, 5, 8, 8] }, why: 'The second look compares places 1 and 2. Both hold 5, so the code goes right and leaves the 2 behind. But a pair at 1 and 2 means that one value before it has no partner.' },
      learn: '"Equal" alone tells us nothing. It matters if the pair starts at an even or an odd place.',
    },
  ],
  best: { name: 'Halve the pairs', cx: ['O(log n)', 'O(1)'], steps: n => Math.ceil(Math.log2(n)) },
  sizes: { of: 'values', n: [11, 1001, 99999] },
  see: () => [
    { note: 'Put the array into boxes of two places: 0 and 1, 2 and 3, and so on. Each box starts at an even place. Before the 6, each box holds one full pair.', panels: [boxes('boxes of two places', b => b < 3, b => (b < 3 ? 'sel' : ''))] },
    { ask: { q: 'The 6 takes one place alone. What does this do to the boxes after it?', right: 'None of them holds a full pair', wrong: ['Nothing, they hold full pairs again', 'Only the box of the 6 is broken'] },
      note: 'The 6 shares its box with the first 7. The second 7 shares a box with a 9, and the last 9 stands alone. Every later pair starts one place late. The boxes say yes, yes, yes, and then only no.', panels: [boxes('one single value breaks all later boxes', () => true, b => (b === 3 ? 'on' : ''))] },
    { ask: { q: 'We want the first "no" and start in the middle, at place 5. Which two places do we compare?', right: '4 and 5', wrong: ['5 and 6', '4 and 6'], show: [row('mid is 5', 0, 10, 5)] },
      note: 'Place 5 is the second place of its box. Places 5 and 6 belong to two boxes, so comparing them says nothing. We move an odd mid one step back, to the start of its box.', panels: [row('mid moves back to 4', 0, 10, 4), boxes('the box we compare', b => b === 2, b => (b === 2 ? 'on' : ''))] },
    { ask: { q: 'Places 4 and 5 are equal. Where does the search go on?', right: 'From place 6', wrong: ['From place 5', 'From place 4'] },
      note: 'This box is a "yes", so all boxes before it are too. The first "no" comes later. We skip both places of the box: lo = mid + 2. So lo is the start of a box again.', panels: [row('lo jumps over the whole box', 6, 10)] },
    { ask: { q: 'The next mid is 8. Places 8 and 9 hold 7 and 9, so this box is a "no". Which places can still hold the single value?', right: '6 or 8', wrong: ['6, 7, 8 or 9', 'Only 6'], show: [row('mid is 8', 6, 10, 8)] },
      note: 'This is the first "no", or the first one stands before it. All boxes before the first "no" are full pairs. So the single value is always the first place of its box, never the second. We keep 8 and drop 9: hi = mid.', panels: [row('hi moves to mid', 6, 8)] },
    { note: 'The middle of 6 and 8 is 7. That is odd, so mid becomes 6. The values 6 and 7 differ, so hi moves to 6. Now lo and hi meet at the start of the first broken box, and 6 is the answer.', panels: [row('lo and hi meet', 6, 6), boxes('the first "no"', () => true, b => (b === 3 ? 'on' : ''))] },
  ],
  parts: [
    { name: 'The range', lines: [2, 3], what: 'Start with the whole array and search while two or more places are left.', why: 'The length is odd, so lo and hi both start at an even place. All later moves keep them even.' },
    { name: 'Go to the start of a box', lines: [4, 5], what: 'Take the middle. If it is odd, move one step back.', why: 'Then mid and mid + 1 are always the two places of one box.' },
    { name: 'The box is a pair', lines: [6, 6], what: 'Continue after this box.', why: 'A full pair at an even place means that nothing before it is broken.' },
    { name: 'The box is broken', lines: [7, 7], what: 'Cut off everything after mid, but keep mid.', why: 'The single value is at mid or at an earlier even place.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the value where lo and hi meet.', why: 'This is the start of the first broken box, and the single value stands there.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we bring mid to the start of a box?', wrong: ['if (mid % 2 === 1) mid++;', 'if (mid % 2 === 0) mid--;'], why: ['This also gives an even place. But it can be hi itself, and then hi = mid changes nothing. The loop never ends.', 'Boxes start at even places. This line moves the places that were already right.'] },
      { line: 6, q: 'Which two places do we compare, and where do we go on?', wrong: ['if (nums[mid] === nums[mid + 1]) lo = mid + 1;', 'if (nums[mid] === nums[mid - 1]) lo = mid + 2;'], why: ['lo then stands on the second place of the box. The step back to an even mid can find the same box again, and the loop never ends.', 'mid is the first place of its box. The place before it belongs to another box.'] },
    ],
  },
  say: [
    'Partners stand side by side. Before the single value every pair starts at an even index, and after it at an odd one.',
    'So I look at boxes of two places. The full pairs come first, then only broken boxes. I search for the first broken one.',
    'I make mid even and compare it with its right neighbour. Equal means go right, past the pair. Different means stay at mid or go left.',
    'Each look removes about half of the range, so it takes O(log n) time and O(1) space.',
  ],
});
})();
