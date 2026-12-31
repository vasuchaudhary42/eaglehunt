// Intervals, part 1: sort by start and compare with the one before; sort by end and pick.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/intervals-1.js
(() => {
const iv2 = x => `[${x[0]}, ${x[1]}]`;
// The time line needs finite ends, also when there are no intervals at all.
const span = iv => (iv.length ? [Math.min(...iv.map(x => x[0])), Math.max(...iv.map(x => x[1]))] : [0, 1]);

// Used by the fits tests: do the inputs keep the limits of the statement?
const ints = (q, lo, hi) => q.every(v => Number.isInteger(v) && v >= lo && v <= hi);
const pairs = (q, lo, hi, strict) => q.every(x => x.length === 2 && ints(x, lo, hi) && (strict ? x[0] < x[1] : x[0] <= x[1]));

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 56, anim: 'mergeiv',
  full: {
    text: [
      'You get a list of intervals in any order. An interval [start, end] covers all points from start to end, both ends included.',
      'Two intervals belong together when they share at least one point. Touching at one point is enough: [1, 3] and [3, 5] become [1, 5]. But [1, 2] and [3, 4] share no point, so they stay apart.',
      'Join intervals that belong together into one, from the smallest start to the largest end. Go on until no two intervals share a point. Return the result, ordered by start. It must cover exactly the same points as the input.',
    ],
    input: [['intervals', 'number[][]', 'pairs [start, end], in any order']],
    output: ['number[][]', 'the joined intervals, from the smallest start to the largest'],
    limits: ['1 ≤ intervals.length ≤ 10⁴', '0 ≤ start ≤ end ≤ 10⁴'],
    fits: d => d.iv.length >= 1 && d.iv.length <= 1e4 && pairs(d.iv, 0, 1e4),
    notes: [
      '[5, 9] contains [6, 7] and touches [9, 11], so these three become [5, 11]. [1, 3] and [13, 15] share no point with any other interval.',
      '[0, 2] and [1, 4] overlap, and [4, 5] touches [1, 4]. Together they become [0, 5]. [6, 7] starts after 5, so it stays alone.',
      '[1, 10] contains both other intervals, so it is the only one left.',
    ],
  },
  ask: 'You get a list of intervals in any order. Join all intervals that overlap or touch, and return the intervals that are left. No two of them may overlap.',
  signals: ['The input is a list of ranges, each with a start and an end.', 'Ranges that share any point must become one range.'],
  hints: ['In a random order, an interval can overlap any other one. Which order would bring overlapping intervals next to each other?', 'Sort by start. Then a new interval can only overlap the last merged interval, never an older one.', 'Sort by start. Keep an output list. If the start is at most the last end, stretch the last end. Otherwise add a new interval.'],
  idea: 'After sorting by start, every later interval starts at or after the last merged one. So it overlaps that one exactly when its start is not past the last end. Older merged intervals ended before the last one even started, so nothing can reach them any more.',
  steps: ['Sort the intervals by start.', 'Take the next interval [a, b] and look at the last interval in the output.', 'If a is at most the last end, set the last end to the larger of itself and b.', 'Otherwise push [a, b] as a new output interval.', 'Return the output.'],
  key: 'Sort by start. Then each interval can only touch the last one you saved.',
  recap: ['Sort by start: save the first interval.', 'Next one starts before the last saved one ends, or exactly there: join them. Keep the larger end.', 'No overlap: save it as a new interval.'],
  cx: 'O(n log n) time: sorting n intervals, then one pass. O(n) space: the output can hold all of them.',
  traps: ['Setting the last end to b without Math.max. A short interval inside a long one would shrink it.', 'Comparing with < instead of <=. Intervals that only touch, such as [1, 4] and [4, 5], must also merge.', 'Comparing with the previous input interval instead of the last merged one. The merged one can reach further right.'],
  follow: 'Insert Interval (57) gives a list that is already sorted and one new interval. Then no sort is needed and one pass in O(n) is enough.',
});

DSA.problem({
  num: 435, anim: 'erase',
  full: {
    text: [
      'You get a list of intervals [start, end] in any order. You may remove some of them.',
      'After that, no two of the remaining intervals may overlap. Two intervals that only touch, such as [1, 2] and [2, 3], do not overlap. Two equal intervals do overlap.',
      'Return the smallest number of intervals you must remove. Only the number is asked, not which ones.',
    ],
    input: [['intervals', 'number[][]', 'pairs [start, end], in any order']],
    output: ['number', 'the smallest number of intervals to remove'],
    limits: ['1 ≤ intervals.length ≤ 10⁵', '−5 × 10⁴ ≤ start < end ≤ 5 × 10⁴'],
    fits: d => d.iv.length >= 1 && d.iv.length <= 1e5 && pairs(d.iv, -5e4, 5e4, true),
    notes: [
      'Remove [2, 5], [5, 12] and [6, 8]. Then [1, 3], [4, 7] and [7, 10] are left, and the last two only touch. No four of the intervals fit together.',
      '[1, 20] overlaps each of the other three, and those three do not overlap each other. So it is enough to remove [1, 20].',
      'The intervals only touch at 2 and at 3. Nothing overlaps, so nothing is removed.',
    ],
  },
  ask: 'You get a list of intervals. Return the smallest number of intervals to remove so that the rest do not overlap. Intervals that only touch at one point do not overlap.',
  signals: ['Remove as few intervals as possible, which is the same as keeping as many as possible.', 'Only the count is asked, not which intervals stay.'],
  hints: ['Turn the question around. How many intervals can you keep at most without an overlap?', 'Of all intervals, one ends first. Keeping it leaves the most room for the others.', 'Sort by end. Keep an interval when its start is not before the end of the last kept one. The answer is the total minus the number kept.'],
  idea: 'The interval that ends first is always a safe choice. Any other first choice ends at the same time or later. So you can swap it for this one, and everything after it still fits. Repeating this choice keeps the largest possible number, and the rest must be removed.',
  steps: ['Sort the intervals by end.', 'Set end to minus infinity and keep to 0.', 'For each interval [s, e]: if s is at least end, keep it and set end to e.', 'Otherwise skip it. It overlaps the last kept interval.', 'Return the number of intervals minus keep.'],
  key: 'Always keep the interval that ends first. It leaves the most room for the others.',
  recap: ['Sort by end: the earliest end comes first.', 'Starts after or at the last kept end: keep it and remember its end.', 'Starts earlier: it overlaps, so it must be removed.', 'Return the number removed: all intervals minus the kept ones.'],
  cx: 'O(n log n) time: sorting n intervals, then one pass. O(1) extra space: only one end and one count are kept.',
  traps: ['Sorting by start and keeping the first interval that fits. One long early interval can then block many short ones.', 'Using s > end. Then [1, 2] and [2, 3] count as overlapping, but they only touch.', 'Returning keep. The question asks how many to remove.'],
  follow: 'You can also sort by start: on an overlap, remove the interval with the later end. Minimum Arrows to Burst Balloons (452) is the same greedy with a small change.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 228,
  full: {
    text: [
      'You get an array of different whole numbers in rising order. Describe it as a list of ranges.',
      'A range is a run of numbers in the array where each one is exactly 1 larger than the one before. Every range must be as long as possible, and every number belongs to exactly one range.',
      'Each range is written as a text:',
      ['"a->b" when it goes from a to b and holds at least two numbers', '"a" when it holds only the number a'],
      'Return the texts from the smallest range to the largest. For an empty array, return an empty list.',
    ],
    input: [['nums', 'number[]', 'different whole numbers in rising order']],
    output: ['string[]', 'the ranges as texts, in rising order'],
    limits: ['0 ≤ nums.length ≤ 20', '−2³¹ ≤ nums[i] ≤ 2³¹ − 1', 'nums is in rising order, and all values are different.'],
    fits: d => d.nums.length <= 20 && ints(d.nums, -(2 ** 31), 2 ** 31 - 1) && d.nums.every((v, i) => !i || d.nums[i - 1] < v),
    notes: [
      '3, 4, 5 is one run and 8, 9 is another. 6 and 10 are missing, so the runs end there. 12 stands alone.',
      '1 stands alone because 2 is missing. Then come the run 4, 5, 6, the single 8, and the run 10, 11.',
      '−2 is exactly 1 larger than −3, so they form one range. The next number is 5, which is not −1, so it stands alone.',
    ],
  },
  ask: 'You get a sorted array of different whole numbers. Group every run of neighbours that go up by exactly 1 into one range. Write a range as "a->b", or as "a" when it holds one number.',
  signals: ['The input is sorted and has no repeats.', 'Values that follow each other without a gap must be joined into one range.'],
  hints: ['The array is already sorted. What must be true about two neighbours that belong to the same range?', 'The next value must be exactly one more than the current value. The first pair that breaks this rule ends the range.', 'Remember the first value of the range. Move forward while the next value is one more. Then write the range and start again at the next index.'],
  idea: 'The array is sorted and has no repeats, so a range can only grow to the right, one step at a time. The first gap ends it for good. Each index is passed once, so one walk finds every range.',
  steps: ['Start i at index 0.', 'Remember start = nums[i].', 'Move i forward while the next value equals nums[i] + 1.', 'Write "start" if the range has one value, otherwise "start->nums[i]".', 'Move i one step and repeat until the array ends.'],
  key: 'Walk while the next number is exactly one bigger. A gap closes the range.',
  recap: ['Remember the start of the range: the current number.', 'Move on while the next number is one more: the range grows.', 'A gap comes: write the range. One number alone is written without an arrow.', 'Start again: at the number after the gap.'],
  cx: 'O(n) time: i only moves forward and passes each of the n numbers once. O(1) extra space: only i and start, besides the answer.',
  traps: ['Forgetting the last range. A loop that writes only when it sees a gap never writes the range that ends the array.', 'Writing "5->5" for a range with one value. It must be "5".', 'Moving i over the gap before the range is written. Then nums[i] is already the next range, or undefined at the end: [0] gives "0->undefined".'],
  follow: 'Missing Ranges (163) is the mirror problem: report the gaps instead of the runs. Use the same walk, but also check for a gap before the first number and after the last one.',
  fn: 'summaryRanges',
  code: [
    'function summaryRanges(nums) {',
    '  const out = [];',
    '  let i = 0;',
    '  while (i < nums.length) {',
    '    const start = nums[i];',
    '    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) i++;   // grow the range',
    '    out.push(start === nums[i] ? `${start}` : `${start}->${nums[i]}`);',
    '    i++;',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [3, 4, 5, 8, 9, 12] }, { nums: [1, 4, 5, 6, 8, 10, 11] }, { nums: [-3, -2, 5] }],
  gen: () => { const n = Math.floor(Math.random() * 9), nums = []; let v = Math.floor(Math.random() * 7) - 3; for (let k = 0; k < n; k++) { nums.push(v); v += Math.random() < 0.55 ? 1 : 2 + Math.floor(Math.random() * 3); } return { nums }; },
  tests: [[{ nums: [3, 4, 5, 8, 9, 12] }, ['3->5', '8->9', '12']], [{ nums: [1, 4, 5, 6, 8, 10, 11] }, ['1', '4->6', '8', '10->11']], [{ nums: [] }, []], [{ nums: [-1] }, ['-1']], [{ nums: [-3, -2, -1] }, ['-3->-1']], [{ nums: [1, 3] }, ['1', '3']]],
  // Slow and independent: a value starts a range when the value below it is missing. Then count up through a set.
  brute: d => { const set = new Set(d.nums), out = []; d.nums.forEach(v => { if (set.has(v - 1)) return; let e = v; while (set.has(e + 1)) e++; out.push(e === v ? String(v) : v + '->' + e); }); return out; },
  run(d) {
    const nums = d.nums, n = nums.length, F = [], s = rec(F), out = []; let i = 0, at = -1, asked = 0;
    const show = () => [A('nums', nums, { cls: x => (at >= 0 && x >= at && x <= i ? 'sel' : x < i ? 'pre' : ''), ptrs: (at >= 0 && at !== i ? [{ n: 'start', i: at, c: 'p2' }] : []).concat(i < n ? [{ n: 'i', i, c: 'p1' }] : []) }), L('out', out)];
    s(3, n ? 'Start at index 0. The array is sorted, so a range can only grow to the right.' : 'The array is empty, so there is nothing to group.', show(), [['i', i]]);
    while (i < n) {
      const start = nums[i], moved = at >= 0; at = i;
      s(5, `${moved ? 'i moved to index ' + i + '. ' : ''}A new range starts here: start = ${start}.`, show(), [['i', i], ['start', start]]);
      for (;;) {
        const grow = i + 1 < n && nums[i + 1] === nums[i] + 1, cur = nums[i], nxt = i + 1 < n ? nums[i + 1] : null;
        const ask = asked < 6 ? { ask: { q: `nums[${i}] is ${cur}. ${nxt === null ? 'There is no next value' : 'The next value is ' + nxt}. Does the range grow?`, right: grow ? 'Yes: move i forward' : 'No: the range ends here', wrong: [grow ? 'No: the range ends here' : 'Yes: move i forward'] } } : {};
        asked++;
        if (!grow) { s(6, nxt === null ? `${cur} is the last value, so the range ends at ${cur}.` : `The next value ${nxt} is not ${cur} + 1. There is a gap, so the range ends at ${cur}.`, show(), [['i', i], ['start', start]], ask); break; }
        i++;
        s(6, `${nxt} is ${cur} + 1, so it joins the range. i moves to index ${i}.`, show(), [['i', i], ['start', start]], ask);
      }
      const text = start === nums[i] ? `${start}` : `${start}->${nums[i]}`;
      out.push(text);
      s(7, start === nums[i] ? `The range holds only ${start}, so add "${text}" without an arrow.` : `The range runs from ${start} to ${nums[i]}, so add "${text}".`, show(), [['i', i], ['start', start]]);
      i++;
    }
    at = -1;
    s(10, out.length ? `Return ${out.length} range${out.length === 1 ? '' : 's'}: ${out.join(', ')}.` : 'Return an empty list.', show(), [], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 252,
  full: {
    text: [
      'You get a list of meetings in any order. Each meeting is a pair [start, end]. One person wants to go to all of them, from start to end.',
      'Return true if that is possible, and false if at least two meetings run at the same time.',
      'A meeting may start at the exact moment another one ends: [1, 3] and [3, 5] are fine together. With no meetings at all, the answer is true.',
    ],
    input: [['intervals', 'number[][]', 'one pair [start, end] for each meeting, in any order']],
    output: ['boolean', 'true if no two meetings overlap'],
    limits: ['0 ≤ intervals.length ≤ 10⁴', '0 ≤ start < end ≤ 10⁶'],
    fits: d => d.iv.length <= 1e4 && pairs(d.iv, 0, 1e6, true),
    notes: [
      '[11, 14] and [13, 16] both run between 13 and 14, so one person cannot attend both.',
      'In order of time: 2 to 4, then 4 to 6, then 7 to 10. One starts just when another ends, and that is allowed.',
      '[7, 10] and [7, 8] start at the same moment, so they overlap.',
    ],
  },
  ask: 'Each interval is a meeting with a start time and an end time. One person wants to attend all of them. Return true if no two meetings overlap. A meeting may start at the moment another one ends.',
  signals: ['A yes or no question: does any pair of intervals overlap?', 'Only one person, so there is no need to count rooms.'],
  hints: ['Checking every pair of meetings works but is slow. Which order would put a clashing pair next to each other?', 'Sort by start time. If any two meetings clash, then some meeting also clashes with the one right before it.', 'Sort by start. Walk the list once. If a meeting starts before the previous one ends, return false. If the walk finishes, return true.'],
  idea: 'Sort by start and suppose every meeting starts at or after the end of the one before it. Then the end times also rise, so every earlier meeting is over before a later one starts. So checking neighbours is enough to rule out every clash.',
  steps: ['Sort the meetings by start time.', 'For each meeting from the second one on, compare its start with the end of the meeting before it.', 'If the start is smaller, the two overlap. Return false.', 'If no pair of neighbours overlaps, return true.'],
  key: 'Sort by start and compare neighbours only.',
  recap: ['Sort the meetings: by start time.', 'Compare each start with the end before it: an earlier start means two meetings clash, so return false.', 'No clash: return true.'],
  cx: 'O(n log n) time: sorting n meetings, then one pass. O(1) extra space: each check needs only two neighbours.',
  traps: ['Using <= in the check. A meeting that starts exactly when the last one ends is allowed.', 'Skipping the sort. Neighbours in the input order say nothing about overlaps.', 'Sorting without a compare function. JavaScript then compares as text, so [10, 11] comes before [2, 4]. That looks like a clash, but there is none.'],
  follow: 'Meeting Rooms II (253) asks how many rooms are needed. Turn every start into +1 and every end into −1, and sort these events by time. At equal times −1 comes first, because touching is allowed. The largest running sum is the answer.',
  fn: 'canAttendMeetings',
  code: [
    'function canAttendMeetings(intervals) {',
    '  intervals.sort((x, y) => x[0] - y[0]);        // earliest start first',
    '  for (let i = 1; i < intervals.length; i++) {',
    '    if (intervals[i][0] < intervals[i - 1][1]) return false;   // starts too early',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.iv),
  presets: [{ iv: [[8, 10], [1, 2], [13, 16], [5, 6], [11, 14], [2, 4], [6, 8]] }, { iv: [[7, 10], [2, 4], [4, 6]] }, { iv: [[7, 10], [2, 4], [7, 8]] }],
  gen: () => { const n = Math.floor(Math.random() * 6); return { iv: Array.from({ length: n }, () => { const a = Math.floor(Math.random() * 16); return [a, a + 1 + Math.floor(Math.random() * 3)]; }) }; },
  tests: [[{ iv: [[0, 30], [5, 10], [15, 20]] }, false], [{ iv: [[7, 10], [2, 4]] }, true], [{ iv: [] }, true], [{ iv: [[1, 5]] }, true], [{ iv: [[5, 8], [1, 5]] }, true], [{ iv: [[1, 3], [6, 9], [2, 4]] }, false], [{ iv: [[1, 10], [2, 3], [4, 5]] }, false], [{ iv: [[3, 5], [3, 5]] }, false]],
  // Slow and independent: test every pair of meetings, with no sorting.
  brute: d => { for (let i = 0; i < d.iv.length; i++) for (let j = i + 1; j < d.iv.length; j++) if (Math.max(d.iv[i][0], d.iv[j][0]) < Math.min(d.iv[i][1], d.iv[j][1])) return false; return true; },
  run(d) {
    const iv = d.iv.map(x => x.slice()).sort((x, y) => x[0] - y[0]), n = iv.length, F = [], s = rec(F), [lo, hi] = span(iv); let res = true;
    const show = (cur, bad) => [TM('meetings, sorted by start', iv.map((x, k) => ({ a: x[0], b: x[1], c: bad && (k === cur || k === cur - 1) ? 'bad' : k === cur ? 'on' : k === cur - 1 ? 'sel' : k < cur ? 'pre' : '', lab: iv2(x) })), lo, hi, cur >= 1 && cur < n ? iv[cur - 1][1] : null)];
    s(2, n > 1 ? 'Sort by start time. Now a clash, if there is one, shows up between two neighbours.' : n ? 'There is only one meeting, so the sort changes nothing.' : 'There are no meetings, so the sort changes nothing.', show(-1), [['meetings', n]]);
    for (let i = 1; i < n; i++) {
      const st = iv[i][0], end = iv[i - 1][1], clash = st < end;
      const ask = { ask: { q: `${iv2(iv[i])} starts at ${st}. The meeting before it ends at ${end}. Do they clash?`, right: clash ? 'Yes: return false' : 'No: keep checking', wrong: [clash ? 'No: keep checking' : 'Yes: return false'] } };
      if (clash) { res = false; s(4, `${iv2(iv[i])} starts at ${st}, before ${iv2(iv[i - 1])} ends at ${end}. They overlap, so return false.`, show(i, true), [['i', i], ['start', st], ['previous end', end]], Object.assign({ end: true }, ask)); break; }
      s(4, `${iv2(iv[i])} starts at ${st}. That is not before the previous end ${end} (dashed line), so there is no clash.`, show(i), [['i', i], ['start', st], ['previous end', end]], ask);
    }
    if (res) s(6, n > 1 ? 'No meeting starts before the one before it ends. Return true.' : 'With fewer than two meetings nothing can clash. Return true.', show(n), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 1288,
  full: {
    text: [
      'You get a list of intervals [start, end] in any order. No two of them are the same.',
      'Interval [a, b] is covered by interval [c, d] when c ≤ a and b ≤ d. In words: the other one starts at the same point or earlier, and ends at the same point or later.',
      'Remove every interval that is covered by another single interval of the list. Two intervals that cover it only together do not count. Return how many intervals are left.',
    ],
    input: [['intervals', 'number[][]', 'different pairs [start, end], in any order']],
    output: ['number', 'how many intervals are not covered by another one'],
    limits: ['1 ≤ intervals.length ≤ 1000', '0 ≤ start < end ≤ 10⁵', 'All intervals are different.'],
    fits: d => d.iv.length >= 1 && d.iv.length <= 1000 && pairs(d.iv, 0, 1e5, true) && new Set(d.iv.map(String)).size === d.iv.length,
    notes: [
      '[2, 8] covers [3, 6] and [5, 7], and [1, 4] covers [1, 2]. The intervals [1, 4] and [2, 8] are left: neither covers the other.',
      '[1, 4] starts before [2, 3] and ends after it, so [2, 3] is removed.',
      '[5, 9] covers [6, 8]. [0, 3], [2, 5] and [5, 9] are left, because none of them lies fully inside another one.',
    ],
  },
  ask: 'You get a list of different intervals. An interval is covered when another interval starts at or before it and ends at or after it. Remove every covered interval and return how many are left.',
  signals: ['One interval can lie fully inside another one.', 'Only a count is asked, so the intervals do not need to be changed.'],
  hints: ['An interval that covers [a, b] must start at or before a. Which order puts all such intervals before it?', 'Sort by start. Then every earlier interval already starts early enough, so only the end times matter.', 'Sort by start, and for equal starts put the longer one first. Keep the largest end seen. An interval counts only if its end is beyond that.'],
  idea: 'After the sort, every earlier interval starts at or before the current one. So the current one is covered exactly when some earlier end reaches its end. The largest earlier end answers that in one comparison. A later interval cannot cover it: it starts later, or it starts at the same point and is shorter.',
  steps: ['Sort by start. For equal starts, put the larger end first.', 'Set count to 0 and maxEnd to minus infinity.', 'For each interval [a, b]: if b is larger than maxEnd, it is not covered. Add 1 to count and set maxEnd to b.', 'Otherwise it is covered, so skip it.', 'Return count.'],
  key: 'Sort by start. An interval is covered if an earlier one ends at the same place or later.',
  recap: ['Sort by start: with equal starts, the longer interval comes first.', 'Remember the largest end so far: at first there is none.', 'This end is larger: the interval is not covered. Count it and update the largest end.', 'This end is not larger: it is covered, so skip it.'],
  cx: 'O(n log n) time: sorting n intervals, then one pass. O(1) extra space: one largest end stands for all earlier intervals.',
  traps: ['Sorting equal starts with the shorter one first. Then [1, 2] comes before [1, 4], and both get counted.', 'Comparing only with the interval right before. The one that covers may be much earlier, so keep the largest end.', 'Using b >= maxEnd. An interval with the same end as an earlier one is covered.'],
  follow: 'They may ask you to return the intervals that stay. Push the interval where the count goes up. Without the rule for equal starts in the sort, compare the starts too: with the same start as the last saved interval, the longer one replaces it.',
  fn: 'removeCoveredIntervals',
  code: [
    'function removeCoveredIntervals(intervals) {',
    '  intervals.sort((x, y) => x[0] - y[0] || y[1] - x[1]);   // same start: longer first',
    '  let count = 0, maxEnd = -Infinity;',
    '  for (const [a, b] of intervals) {',
    '    if (b > maxEnd) {        // reaches past every earlier interval: not covered',
    '      count++;',
    '      maxEnd = b;',
    '    }',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.iv),
  presets: [{ iv: [[3, 6], [1, 4], [2, 8], [5, 7], [1, 2]] }, { iv: [[1, 4], [2, 3]] }, { iv: [[2, 5], [0, 3], [5, 9], [6, 8]] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 6), seen = new Set(), iv = []; while (iv.length < n) { const a = Math.floor(Math.random() * 9), b = a + 1 + Math.floor(Math.random() * 5); if (!seen.has(a + ',' + b)) { seen.add(a + ',' + b); iv.push([a, b]); } } return { iv }; },
  tests: [[{ iv: [[1, 4], [3, 6], [2, 8]] }, 2], [{ iv: [[1, 4], [2, 3]] }, 1], [{ iv: [[1, 2]] }, 1], [{ iv: [[1, 2], [1, 4], [3, 4]] }, 1], [{ iv: [[0, 10], [5, 12]] }, 2], [{ iv: [[2, 5], [1, 5]] }, 1], [{ iv: [[1, 2], [2, 3], [3, 4]] }, 3]],
  // Slow and independent: for each interval, look for any other interval that covers it. No sorting.
  brute: d => d.iv.filter((x, i) => !d.iv.some((y, j) => j !== i && y[0] <= x[0] && x[1] <= y[1])).length,
  run(d) {
    const iv = d.iv.map(x => x.slice()).sort((x, y) => x[0] - y[0] || y[1] - x[1]), F = [], s = rec(F), [lo, hi] = span(iv), state = iv.map(() => '');
    let count = 0, maxEnd = -Infinity, far = -1;
    const show = cur => [TM('intervals, sorted by start (same start: longer first)', iv.map((x, k) => ({ a: x[0], b: x[1], c: k === cur ? 'on' : state[k] === 'keep' ? 'hit' : state[k] === 'cov' ? 'pre' : '', lab: iv2(x) + (state[k] === 'cov' ? ' covered' : '') })), lo, hi, maxEnd === -Infinity ? null : maxEnd)];
    const vars = () => [['count', count], ['maxEnd', maxEnd === -Infinity ? '−∞' : maxEnd]];
    s(2, 'Sort by start. With equal starts the longer interval goes first. Now one walk from left to right is enough.', show(-1), []);
    s(3, 'count = 0. maxEnd is the largest end seen so far. It starts at minus infinity.', show(-1), vars());
    iv.forEach(([a, b], k) => {
      const keep = b > maxEnd;
      const ask = { ask: { q: `${iv2(iv[k])} ends at ${b}. The largest end before it is ${maxEnd === -Infinity ? 'minus infinity' : maxEnd}. Is it covered?`, right: keep ? 'No: count it' : 'Yes: skip it', wrong: [keep ? 'Yes: skip it' : 'No: count it'] } };
      if (keep) {
        const was = maxEnd; count++; maxEnd = b; far = k; state[k] = 'keep';
        s(7, `${b} is larger than ${was === -Infinity ? 'minus infinity' : 'maxEnd ' + was}, so no earlier interval reaches the end of ${iv2(iv[k])}. Count it: count = ${count}, maxEnd = ${b}.`, show(k), vars(), ask);
      } else {
        state[k] = 'cov';
        s(5, `${b} is not larger than maxEnd ${maxEnd}. ${iv2(iv[far])} starts at or before ${a} and ends at ${maxEnd}, so it covers ${iv2(iv[k])}. Skip it.`, show(k), vars(), ask);
      }
    });
    s(10, `${count} interval${count === 1 ? ' is' : 's are'} not covered. Return ${count}.`, show(-1), vars(), { end: true });
    F.res = count; return F;
  },
});
})();
