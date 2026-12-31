// Full lessons for js/problems/intervals-1.js. The rules are in section 3d of the dsa-course skill.
(() => {
// Intervals on a time line. cls is a list of classes, one per interval.
const nm = x => `[${x[0]}, ${x[1]}]`;
const line = (label, iv, cls = [], lo = null, hi = null, mark = null) =>
  TM(label, iv.map((x, i) => ({ a: x[0], b: x[1], c: cls[i] || '', lab: nm(x) })), lo === null ? Math.min(...iv.map(x => x[0])) : lo, hi === null ? Math.max(...iv.map(x => x[1])) : hi, mark);
const sortSteps = n => n * Math.ceil(Math.log2(n));

DSA.lesson(56, {
  call: (f, d) => f(d.iv),
  hand: {
    ask: 'Join the intervals that share a point. What is left?',
    why: '[6, 7] lies inside [5, 9], and [9, 11] touches it at 9. They become [5, 11]. The other two share no point with anything.',
    wrong: [
      [[[1, 3], [5, 9], [9, 11], [13, 15]], 'Here [5, 9] and [9, 11] stay apart. Both contain the point 9, so they belong together.'],
      [[[1, 15]], 'This takes the smallest start and the largest end of the whole list. But no interval covers the points between 3 and 5.'],
    ],
  },
  ideas: [
    {
      name: 'Join what you meet', cx: ['O(n²)', 'O(n)'],
      say: 'Take the intervals as they come. If one shares a point with a saved interval, join the two. If not, save it as a new one.',
      code: ['function merge(intervals) {', '  const out = [];', '  for (const [a, b] of intervals) {', '    const hit = out.find(x => a <= x[1] && b >= x[0]);', '    if (hit) {', '      hit[0] = Math.min(hit[0], a);', '      hit[1] = Math.max(hit[1], b);', '    } else out.push([a, b]);', '  }', '  return out.sort((x, y) => x[0] - y[0]);', '}'],
      fails: { d: { iv: [[1, 3], [6, 8], [2, 7]] }, why: '[1, 3] and [6, 8] are saved as two separate intervals. Then [2, 7] comes and shares points with both. The code joins it to the first one only, so two results overlap.' },
      learn: 'A later interval can still fill a gap between two saved ones. We need an order in which a gap stays a gap.',
    },
    {
      name: 'Sort, compare neighbours', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort by start. Compare each interval with the one before it in the list. If they share a point, stretch the last saved one.',
      code: ['function merge(intervals) {', '  intervals.sort((x, y) => x[0] - y[0]);', '  const out = [[...intervals[0]]];', '  for (let i = 1; i < intervals.length; i++) {', '    const [a, b] = intervals[i], last = out[out.length - 1];', '    if (a <= intervals[i - 1][1]) last[1] = Math.max(last[1], b);', '    else out.push([a, b]);', '  }', '  return out;', '}'],
      fails: { d: { iv: [[1, 10], [2, 3], [4, 6]] }, why: '[4, 6] is compared with [2, 3], and 4 is past 3, so it looks like a gap. But [1, 10] came earlier and still covers 4.' },
      learn: 'The order is right. But the partner must be the last saved interval, because it remembers how far we have reached.',
    },
  ],
  best: { name: 'Sort, compare with last', cx: ['O(n log n)', 'O(n)'] },
  see: () => {
    const iv = [[1, 3], [5, 9], [6, 7], [9, 11], [13, 15]];
    const two = (cls, out, oc) => [line('sorted by start', iv, cls), line('out, the saved intervals', out, oc, 1, 15)];
    return [
      { note: 'Example 1, sorted by start. We call the new interval [a, b]. The first one is saved in out. From now on, no new interval starts before a saved one. So a saved start never changes, only an end can grow.', panels: two(['on'], [[1, 3]], ['hit']) },
      { ask: { q: 'The next interval is [5, 9]. Its start 5 is past the saved end 3. What do we know about [1, 3] now?', right: 'It is finished, nothing can join it', wrong: ['A long interval later can still join it', 'We know it only at the end of the walk'] },
        note: 'An interval reaches only to the right of its start, and all later starts are 5 or more. So [1, 3] is finished for good. [5, 9] is saved, and it is now last: the only saved interval that can still grow.', panels: two(['pre', 'on'], [[1, 3], [5, 9]], ['pre', 'hit']) },
      { ask: { q: 'Now a = 6 and b = 7. last is [5, 9]. What is last after this step?', right: '[5, 9]', wrong: ['[5, 7]', '[6, 9]'] },
        note: '6 is not past 9, so the two share points. The end must be the larger of 9 and 7. A new interval may lie completely inside last, and then nothing changes.', panels: two(['pre', 'pre', 'on'], [[1, 3], [5, 9]], ['pre', 'hit']) },
      { ask: { q: 'Now a = 9, and last ends at 9. What should happen?', right: 'last becomes [5, 11]', wrong: ['[9, 11] is saved as a new interval', 'last stays [5, 9]'] },
        note: 'Touching is enough, so equal numbers also join. See that the list neighbour [6, 7] ends at 7. A check against 7 would show a gap that is not there.', panels: two(['pre', 'pre', 'pre', 'on'], [[1, 3], [5, 11]], ['pre', 'hit']) },
      { note: '13 is past 11. This is a real gap, so [5, 11] is finished too, and [13, 15] is saved. Each interval needed one comparison, always with last.', panels: two(['pre', 'pre', 'pre', 'pre', 'on'], [[1, 3], [5, 11], [13, 15]], ['pre', 'pre', 'hit']) },
    ];
  },
  parts: [
    { name: 'Sort', lines: [2, 3], what: 'Order the intervals by start and open an empty output.', why: 'After this, only the end of the last saved interval can still change.' },
    { name: 'Take the next one', lines: [4, 5], what: 'Read the new interval as a and b, and look up the last saved one.', why: 'All saved intervals before it are finished.' },
    { name: 'Join', lines: [6, 6], what: 'If a is not past the last end, keep the larger of the two ends.', why: 'The first test, last, is there for the first interval: at that moment nothing is saved.' },
    { name: 'Save a new one', lines: [7, 7], what: 'If there is a gap, put [a, b] into the output.', why: 'It becomes the new last interval, and the next rounds compare with it.' },
    { name: 'Answer', lines: [9, 9], what: 'Return the saved intervals.', why: 'They were saved in the order of their starts, so no second sort is needed.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which order makes a gap final?', wrong: ['intervals.sort((x, y) => x[1] - y[1]);', 'intervals.sort();'], why: ['By end, [1, 10] comes after [2, 3] and [4, 6]. It covers both, but it is joined only to the last one.', 'Without a compare function JavaScript sorts as text. Then [13, 15] comes before [5, 9]. 5 is not past 15, so [5, 9] is joined and lost.'] },
      { line: 5, q: 'Which interval do we compare the new one with?', wrong: ['const last = out[0];'], why: ['The first saved interval is finished after the first gap. Every later interval is then saved as new, even when it overlaps.'] },
      { line: 6, q: 'When do we join, and what is the new end?', wrong: ['if (last && a < last[1]) last[1] = Math.max(last[1], b);', 'if (last && a <= last[1]) last[1] = b;'], why: ['Intervals that only touch, such as [5, 9] and [9, 11], would stay apart.', 'A short interval inside a long one makes it shorter: [5, 9] and [6, 7] would become [5, 7].'] },
    ],
  },
  say: [
    'In a random order, a late interval can connect two groups. So I sort by start first.',
    'Then every new interval starts at or after the saved ones. If it starts past the last end, that saved interval is closed for good.',
    'If it starts at or before the last end, I join them and keep the larger end, because the new one may lie inside.',
    'The sort costs O(n log n) and the walk O(n). The output needs O(n) space.',
  ],
});

DSA.lesson(435, {
  call: (f, d) => f(d.iv),
  hand: {
    ask: 'What is the smallest number of intervals you must remove, so that no two overlap?',
    why: 'Keep [1, 3], [4, 7] and [7, 10]. The last two only touch, and that is allowed. No four intervals fit together, so 3 must go.',
    wrong: [
      [7, 'This counts the pairs that overlap. One removed interval can end several overlaps at once.'],
      [4, 'This treats [4, 7] and [7, 10] as an overlap. They only touch at 7, so both may stay.'],
    ],
  },
  ideas: [
    {
      name: 'First start first', cx: ['O(n log n)', 'O(1)'],
      say: 'Go through the intervals in the order of their starts, like a day in a calendar. Keep each one that does not overlap the last kept one. Count the others.',
      code: ['function eraseOverlapIntervals(iv) {', '  iv.sort((a, b) => a[0] - b[0]);', '  let end = -Infinity, removed = 0;', '  for (const [s, e] of iv) {', '    if (s >= end) end = e;', '    else removed++;', '  }', '  return removed;', '}'],
      fails: { d: { iv: [[1, 20], [2, 5], [6, 9], [10, 12]] }, why: '[1, 20] starts first, so the code keeps it. It blocks the three short ones, and all three are removed. Removing only [1, 20] was enough.' },
      learn: 'An early start says nothing about how much an interval blocks.',
    },
    {
      name: 'Shortest first', cx: ['O(n²)', 'O(n)'],
      say: 'Long intervals block a lot, so begin with the shortest. Keep each one that overlaps none of the kept ones.',
      code: ['function eraseOverlapIntervals(iv) {', '  iv.sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]));', '  const kept = [];', '  for (const [s, e] of iv)', '    if (kept.every(k => e <= k[0] || s >= k[1])) kept.push([s, e]);', '  return iv.length - kept.length;', '}'],
      fails: { d: { iv: [[1, 5], [4, 7], [6, 10]] }, why: '[4, 7] is the shortest, so it is kept. But it lies across the border of the two others and blocks both. Removing only [4, 7] was enough.' },
      learn: 'Think from left to right. For everything that comes later, only one thing matters: where the kept interval ends.',
    },
  ],
  best: { name: 'Earliest end first', cx: ['O(n log n)', 'O(1)'] },
  see: () => {
    const iv = [[1, 3], [2, 5], [4, 7], [6, 8], [7, 10], [5, 12]];
    return [
      { note: 'To remove as few as possible, keep as many as possible. Here is example 1, sorted by end. Say a friend keeps [2, 5] and [7, 10]. Was [2, 5] a good first choice?', panels: [line('a plan of a friend', iv, ['', 'hit', '', '', 'hit', ''])] },
      { ask: { q: 'In this plan we swap [2, 5] for [1, 3], the interval that ends first of all. What can go wrong with the rest of the plan?', right: 'Nothing, the rest starts at 5 or later', wrong: ['[1, 3] starts earlier, so it can overlap more', 'A long interval in the rest can overlap [1, 3]'] },
        note: 'Everything after [2, 5] had to wait until 5, and [1, 3] is over by then. No plan can begin with an interval that ends before 3. So this swap works for every plan, and the interval that ends first is always safe to keep.', panels: [line('the plan after the swap', iv, ['hit', 'bad', '', '', 'hit', ''])] },
      { ask: { q: 'Now we build our own plan. We keep [1, 3], so end = 3 and keep = 1. Which intervals can no longer stay?', right: 'Only [2, 5]', wrong: ['[2, 5] and [4, 7]', 'All except [7, 10]'] },
        note: 'An interval overlaps the kept one when its start s is smaller than end. Only [2, 5] starts before 3. The line shows end.', panels: [line('end = 3, keep = 1', iv, ['hit', 'out'], 1, 12, 3)] },
      { ask: { q: 'Four intervals are left, and all of them start at 3 or later. Which one do we keep next?', right: '[4, 7]', wrong: ['[6, 8]', '[5, 12]'] },
        note: 'It is the same question again, only for a shorter list. So the same swap gives the same answer: of those left, keep the one that ends first. Now end = 7 and keep = 2.', panels: [line('end = 7, keep = 2', iv, ['hit', 'out', 'hit'], 1, 12, 7)] },
      { ask: { q: 'end is 7. What happens with [6, 8] and [7, 10]?', right: '[6, 8] goes, [7, 10] stays', wrong: ['[6, 8] stays, [7, 10] goes', 'Both of them go'] },
        note: '6 is before 7, so [6, 8] overlaps. 7 is not before 7, so [7, 10] only touches. Now end = 10, and [5, 12] starts too early. We keep 3 of 6, so 3 are removed.', panels: [line('end = 10, keep = 3', iv, ['hit', 'out', 'hit', 'out', 'hit', 'out'], 1, 12, 10)] },
    ];
  },
  parts: [
    { name: 'Sort', lines: [2, 2], what: 'Put the interval with the earliest end first.', why: 'Then the next interval that fits is always the one that ends first of those left.' },
    { name: 'Nothing kept yet', lines: [3, 3], what: 'end is the end of the last kept interval, keep is how many we kept.', why: 'With minus infinity the first interval always fits, even when its start is negative.' },
    { name: 'Keep or skip', lines: [4, 5], what: 'If the interval starts at end or later, count it and move end. If not, do nothing.', why: 'The last kept interval has the largest end of all kept ones. So one number is enough to check against all of them.' },
    { name: 'Answer', lines: [7, 7], what: 'Return all intervals minus the kept ones.', why: 'We counted the largest number that can stay, so the rest is the smallest number to remove.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'In which order do we choose?', wrong: ['iv.sort((a, b) => a[0] - b[0]);', 'iv.sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]));'], why: ['A long interval that starts first is kept and blocks all the short ones under it.', 'A short interval can lie across two others. In example 1 this keeps [6, 8], which overlaps both [4, 7] and [7, 10].'] },
      { line: 5, q: 'When do we keep an interval, and what changes then?', wrong: ['if (s > end) { keep++; end = e; }', 'if (s >= end) keep++; end = e;'], why: ['[1, 2] and [2, 3] only touch. With > the second one would be removed.', 'Here end moves for skipped intervals too. A removed interval is gone, so it must not block others.'] },
      { line: 7, q: 'What does the task ask for?', wrong: ['return keep;'], why: ['keep is how many stay. The task asks how many must go.'] },
    ],
  },
  say: [
    'Removing as few as possible is the same as keeping as many as possible.',
    'It is always safe to keep the interval that ends first. In any other plan I can swap the first interval for it, and nothing after it is disturbed.',
    'So I sort by end, and keep each interval that starts at or after the last kept end.',
    'The answer is the total minus the kept ones. The sort costs O(n log n), and I store only two numbers.',
  ],
});

DSA.lesson(228, {
  hand: {
    ask: 'Write this list as ranges. Which list of texts is right?',
    why: '6 and 10 are missing, so the list has three runs: 3 to 5, 8 to 9, and the 12 alone. One number alone is written without an arrow.',
    wrong: [
      [['3->5', '8->9', '12->12'], 'A range with one number is written as that number only, so the last text must be "12".'],
      [['3->12'], 'This takes only the first and the last number. But 6 and 10 are not in the list, so the range must break there.'],
    ],
  },
  ideas: [
    {
      name: 'Write at each gap', cx: ['O(n)', 'O(1)'],
      say: 'Remember where the range started. Compare each number with the one before it. When there is a gap, write the finished range and start a new one.',
      code: ['function summaryRanges(nums) {', '  const out = [];', '  let start = nums[0];', '  for (let i = 1; i < nums.length; i++) {', '    const prev = nums[i - 1];', '    if (nums[i] !== prev + 1) {', '      out.push(start === prev ? `${start}` : `${start}->${prev}`);', '      start = nums[i];', '    }', '  }', '  return out;', '}'],
      fails: { d: { nums: [3, 4, 5, 8, 9, 12] }, why: 'The range of the 12 starts at the last gap. No gap comes after it, so nothing ever writes it. The last range is always lost.' },
      learn: 'A range ends at a gap or at the end of the list. In both cases it must be written.',
    },
  ],
  best: { name: 'Look one step ahead', cx: ['O(n)', 'O(1)'] },
  see: () => {
    const N = [3, 4, 5, 8, 9, 12];
    const pic = (label, start, i, out) => [A(label, N, { cls: x => (x >= start && x <= i ? 'sel' : x < start ? 'pre' : ''), ptrs: (start === i ? [] : [{ n: 'start', i: start, c: 'p2' }]).concat([{ n: 'i', i, c: 'p1' }]) }), L('out', out)];
    return [
      { note: 'We do not look back for a gap. We stand on a number and look at the next one. i is on the first number of a range, and start keeps its value, 3. The next number is 4, and that is 3 + 1. So i may move.', panels: pic('start = 3, i = 0', 0, 0, []) },
      { ask: { q: 'We compare the next number with nums[i] + 1. When would start + 1 be right as well?', right: 'Only for the first step of a range', wrong: ['Always, both are the same number', 'Only when the range starts at 1'] },
        note: 'start stays 3, so start + 1 stays 4. But the numbers go up, and i goes with them. Each number is compared with its own neighbour. That is how i got to the 5.', panels: pic('start = 3, i = 2', 0, 2, []) },
      { ask: { q: 'i is on the 5, and the next number is 8. What should we do before i moves again?', right: 'Write the range from start to nums[i]', wrong: ['Write the range from start to the next number', 'Set start to 5'] },
        note: '8 is not 5 + 1, so i stays where it is. Now both ends are known: start is 3 and nums[i] is 5. We write "3->5".', panels: pic('the range is complete', 0, 2, ['3->5']) },
      { note: 'Only now i steps over the gap. It lands on the 8, the first number of the next range, so start becomes 8. The 9 joins. The next number is 12, so there is a gap. We write "8->9".', panels: pic('start = 8, i = 4', 3, 4, ['3->5', '8->9']) },
      { ask: { q: 'i steps onto the 12, so start is 12. There is no next number. What happens?', right: 'The range ends here, write "12"', wrong: ['Nothing, we write only at a gap', 'The range ends here, write "12->12"'] },
        note: 'The end of the list stops i in the same way as a gap, and the same line writes the range. No range can get lost. start and nums[i] are equal, so there is no arrow.', panels: pic('start = 12, i = 5', 5, 5, ['3->5', '8->9', '12']) },
    ];
  },
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'An empty output, and i on the first number.', why: 'For an empty list the outer loop never runs, and the empty output is the right answer.' },
    { name: 'Open a range', lines: [4, 5], what: 'As long as numbers are left, save the current number as start.', why: 'i will move away from it, and we still need this value for the text.' },
    { name: 'Grow', lines: [6, 6], what: 'Move i while a next number exists and is exactly one larger.', why: 'The length is checked first, so we never read past the end.' },
    { name: 'Write', lines: [7, 7], what: 'Write one number, or start and nums[i] with an arrow.', why: 'This line runs once for every range, whatever stopped the inner loop.' },
    { name: 'Go to the next range', lines: [8, 8], what: 'Move i one step.', why: 'i was on the last number of the range. Without this step the loop would write the same number for ever.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the texts.', why: 'We walked from left to right, so they are already in rising order.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we remember about the start of the range?', wrong: ['const start = i;'], why: ['This is the place, not the number. The second range would be written as "3->9", because the 8 stands at place 3.'] },
      { line: 6, q: 'How long does the range grow?', wrong: ['while (i + 1 < nums.length && nums[i + 1] === start + 1) i++;', 'while (i + 1 < nums.length && nums[i + 1] > nums[i]) i++;'], why: ['start does not move, so a range could never hold more than two numbers.', 'The list is sorted, so the next number is always larger. The whole list would become one range.'] },
      { line: 7, q: 'Which text do we write?', wrong: ['out.push(`${start}->${nums[i]}`);', 'out.push(start === nums[i] ? `${start}` : `${start}->${nums[i + 1]}`);'], why: ['A number that stands alone would be written as "12->12".', 'i is still on the last number of the range. nums[i + 1] is already behind the gap.'] },
    ],
  },
  say: [
    'The list is sorted and has no repeats, so a range is a run where each number is one more than the number before it.',
    'I save the first number of the range and move i while the next number is exactly one larger.',
    'When i stops, at a gap or at the end of the list, I write the range. So the last range needs no extra code.',
    'There are two loops, but both move the same i forward. That is O(n) time and O(1) extra space.',
  ],
});

DSA.lesson(252, {
  hand: {
    ask: 'Can one person go to all of these meetings from start to end?',
    why: '[13, 16] and [11, 14] both run between 13 and 14. One clash is enough for false.',
    wrong: [[true, '[13, 16] and [11, 14] do not stand side by side in the list, so the clash is easy to miss. Both run between 13 and 14.']],
  },
  ideas: [
    {
      name: 'Compare all pairs', cx: ['O(n²)', 'O(1)'],
      say: 'Take every pair of meetings. Two meetings clash when each one starts before the other one ends.',
      code: ['function canAttendMeetings(intervals) {', '  for (let i = 0; i < intervals.length; i++)', '    for (let j = i + 1; j < intervals.length; j++) {', '      const [a, b] = intervals[i], [c, d] = intervals[j];', '      if (a < d && c < b) return false;', '    }', '  return true;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'A meeting in the morning is compared with every meeting of the evening. These pairs are far apart in time and can never clash.' },
      learn: 'If we know which of two meetings starts first, one question is enough: does the second one start before the first one ends?',
    },
  ],
  best: { name: 'Sort, check neighbours', cx: ['O(n log n)', 'O(1)'], steps: sortSteps },
  sizes: { of: 'meetings', n: [10, 1000, 10000] },
  see: () => {
    const iv = [[1, 2], [2, 4], [5, 6], [6, 8], [8, 10], [11, 14], [13, 16]], far = [[1, 10], [2, 3], [4, 5]];
    return [
      { note: 'Example 1, sorted by start. i is the current meeting and i − 1 is the one before it, so we know which of the two starts first. For i = 1: [2, 4] starts at 2, and [1, 2] ends at 2. That is allowed.', panels: [line('i = 1, compared with i − 1', iv, ['sel', 'on'])] },
      { ask: { q: 'i = 2. [5, 6] starts at 5, after [2, 4] has ended. Which meetings further down must we still compare with [2, 4]?', right: 'None of them', wrong: ['The long ones', 'All of them, to be safe'] },
        note: 'The list is sorted, so no later meeting starts before 5. By then [2, 4] is over. One good check settles [2, 4] against all the meetings that follow.', panels: [line('i = 2, the line stands at 4', iv, ['pre', 'sel', 'on'], 1, 16, 4)] },
      { ask: { q: 'i = 6. [13, 16] starts at 13, but [11, 14] ends at 14. What may the code do now?', right: 'Return false at once', wrong: ['Go on, and decide after the loop', 'First compare [13, 16] with the older meetings'] },
        note: '13 is before 14, so both run at the same time. Nothing that comes later can repair this.', panels: [line('i = 6, a clash', iv, ['pre', 'pre', 'pre', 'pre', 'pre', 'bad', 'bad'])] },
      { ask: { q: 'A different list. [1, 10] clashes with [4, 5], but they are not neighbours. We check only neighbours. Do we get the right answer?', right: 'Yes, a pair of neighbours clashes too', wrong: ['No, we miss this clash and return true', 'Only when no two meetings start together'], show: [line('another list, sorted by start', far, ['bad', '', 'bad'])] },
        note: '[2, 3] stands between the two, so it starts no later than [4, 5]. [4, 5] starts before 10, so [2, 3] does too. So [1, 10] already clashes with its own neighbour.', panels: [line('the clash is found at i = 1', far, ['bad', 'bad', 'pre'])] },
      { note: 'Example 2, sorted. Every meeting is over when the next one starts, so it is also over for all that follow. When no neighbours clash, no two meetings clash, and the answer is true.', panels: [line('no check fails', [[2, 4], [4, 6], [7, 10]], ['hit', 'hit', 'hit'])] },
    ];
  },
  parts: [
    { name: 'Sort', lines: [2, 2], what: 'Order the meetings by their start.', why: 'Now a clash anywhere in the list also shows between two neighbours. A sort by end works here too, with the same check.' },
    { name: 'Check neighbours', lines: [3, 4], what: 'Compare each start with the end of the meeting before it. Stop at the first clash.', why: 'i begins at 1, because the first meeting has nothing before it.' },
    { name: 'Answer', lines: [6, 6], what: 'Return true after the loop.', why: 'A true needs all checks. With 0 or 1 meetings the loop does not run, and true is right.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which sort makes the neighbour check right?', wrong: ['intervals.sort();', 'intervals.sort((x, y) => y[0] - x[0]);'], why: ['This compares as text, so [10, 12] comes before [9, 10]. Then 9 is before 12, and that looks like a clash.', 'The latest meeting comes first. The next one starts earlier, so it always looks like a clash.'] },
      { line: 4, q: 'When do two neighbours clash?', wrong: ['if (intervals[i][0] <= intervals[i - 1][1]) return false;', 'if (intervals[i][1] < intervals[i - 1][1]) return false;'], why: ['A meeting may start at the moment the last one ends. With <= this counts as a clash.', 'This compares two ends. [11, 14] and [13, 16] would pass, because 16 is after 14.'] },
    ],
  },
  say: [
    'Checking all pairs works, but it is O(n²), and most pairs are far apart in time.',
    'I sort by start. Then I only ask if a meeting starts before the one in front of it has ended.',
    'Neighbours are enough. If each meeting is over when the next one starts, it is also over for all later ones.',
    'The sort costs O(n log n) and the walk O(n). I need no extra list.',
  ],
});

DSA.lesson(1288, {
  hand: {
    ask: 'Remove every interval that another single one covers. How many are left?',
    why: '[2, 8] covers [3, 6] and [5, 7]. [1, 4] covers [1, 2]. So [1, 4] and [2, 8] are left.',
    wrong: [
      [3, 'This keeps [1, 2], because it starts at the same point as [1, 4]. But the same start is allowed, so [1, 4] covers it.'],
      [1, 'This also removes [1, 4], because it overlaps [2, 8]. But it starts before 2, so it is not covered.'],
    ],
  },
  ideas: [
    {
      name: 'Compare all pairs', cx: ['O(n²)', 'O(1)'],
      say: 'For each interval, look at all the others. If one of them starts no later and ends no earlier, the interval is covered. Count those that are not.',
      code: ['function removeCoveredIntervals(intervals) {', '  let count = 0;', '  for (let i = 0; i < intervals.length; i++) {', '    const [a, b] = intervals[i];', '    let covered = false;', '    for (let j = 0; j < intervals.length; j++) {', '      const [c, d] = intervals[j];', '      if (i !== j && c <= a && b <= d) covered = true;', '    }', '    if (!covered) count++;', '  }', '  return count;', '}'],
      slow: { steps: n => n * n, why: 'Each interval is compared with the whole list, also with intervals that start later and can never cover it.' },
      learn: 'A cover must start early enough and end late enough. A sort by start can settle the first of these two.',
    },
    {
      name: 'Check the one before', cx: ['O(n log n)', 'O(1)'],
      say: 'Sort by start. Now the interval before starts early enough. So compare only the two ends.',
      code: ['function removeCoveredIntervals(intervals) {', '  intervals.sort((x, y) => x[0] - y[0]);', '  let count = 1;', '  for (let i = 1; i < intervals.length; i++) {', '    if (intervals[i][1] > intervals[i - 1][1]) count++;', '  }', '  return count;', '}'],
      fails: { d: { iv: [[2, 8], [3, 6], [5, 7]] }, why: '[5, 7] is compared with [3, 6]. It ends later, so it is counted. But [2, 8], two places before, covers it.' },
      learn: 'The interval that covers can stand anywhere before. We need to know about all earlier ends, not only the last one.',
    },
  ],
  best: { name: 'Sort, keep furthest end', cx: ['O(n log n)', 'O(1)'], steps: sortSteps },
  sizes: { of: 'intervals', n: [10, 100, 1000] },
  see: () => {
    const iv = [[1, 2], [1, 4], [2, 8], [3, 6], [5, 7]], good = [[1, 4], [1, 2], [2, 8], [3, 6], [5, 7]];
    return [
      { note: 'Example 1, sorted by start only. Look at the last interval, [5, 7]. All the others stand before it, so each of them starts at 5 or earlier. For [5, 7] only one question is left: does one of them end at 7 or later?', panels: [line('is [5, 7] covered?', iv, ['', '', '', '', 'on'])] },
      { ask: { q: 'The earlier ends are 2, 4, 8 and 6. We want to store only one of them for this question. Which one?', right: 'The largest, 8', wrong: ['The latest one, 6', 'The smallest, 2'] },
        note: 'If the largest end does not reach 7, no other end does. If it reaches 7, we have found a cover. So one number, maxEnd, stands for all earlier intervals. Here 8 is past 7, so [5, 7] is covered.', panels: [line('maxEnd = 8', iv, ['pre', 'pre', 'hit', 'pre', 'out'], 1, 8, 8)] },
      { ask: { q: 'Go back to the moment when we reach [2, 8]. The ends before it are 2 and 4, so maxEnd is 4. Is [2, 8] covered?', right: 'No, we can count it now', wrong: ['Yes, [1, 4] starts before it', 'Not known, a later one may cover it'] },
        note: 'No earlier interval reaches 8. And the later ones start at 3 and at 5, too late to cover [2, 8]. So we count it, and maxEnd becomes 8.', panels: [line('8 is past maxEnd = 4', iv, ['pre', 'pre', 'on'], 1, 8, 4)] },
      { ask: { q: 'Now look at the very first step. No interval came before [1, 2], so it is counted. Which later interval covers it?', right: '[1, 4]', wrong: ['None, a cover always comes before', '[2, 8]'] },
        note: 'Both start at 1, so the sort by start may put the short one first. The loop never goes back to [1, 2], and the count ends at 3, not 2. Only with equal starts can a cover come later.', panels: [line('counted too early', iv, ['bad', 'on'])] },
      { note: 'So for equal starts, the longer one goes first. Now every cover stands before the interval it covers. [1, 4] is counted, then [1, 2] ends at 2 and does not get past maxEnd = 4. In the whole list only [1, 4] and [2, 8] are counted.', panels: [line('same start: longer first', good, ['hit', 'out', 'hit', 'out', 'out'])] },
    ];
  },
  parts: [
    { name: 'Sort', lines: [2, 2], what: 'Order by start. For equal starts, put the larger end first.', why: 'After this, only an earlier interval can cover the current one.' },
    { name: 'Nothing seen yet', lines: [3, 3], what: 'count is the number that stay, and maxEnd is the furthest end so far.', why: 'Minus infinity is below every end, so the first interval is always counted.' },
    { name: 'Test the end', lines: [4, 5], what: 'Ask if b goes past the furthest end so far.', why: 'The starts need no test here, because the sort has settled them.' },
    { name: 'Count it', lines: [6, 7], what: 'Add one and move maxEnd to b.', why: 'A covered interval does not reach past maxEnd, so it has nothing to update.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the count.', why: 'The task asks how many are left, and these are the ones we counted.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which order puts every cover before the interval it covers?', wrong: ['intervals.sort((x, y) => x[0] - y[0] || x[1] - y[1]);', 'intervals.sort((x, y) => (y[1] - y[0]) - (x[1] - x[0]));'], why: ['For equal starts the shorter one comes first. [1, 2] is counted before [1, 4] is seen.', 'By length, an earlier interval may start later. [1, 4] comes after [2, 8] and looks covered, but it is not.'] },
      { line: 5, q: 'When does the interval stay?', wrong: ['if (b >= maxEnd) {', 'if (a > maxEnd) {'], why: ['The same end still counts as covered: [1, 5] covers [2, 5]. With >= both would be counted.', 'This asks if there is a gap. [2, 8] overlaps [1, 4], but it is not covered, so it must be counted.'] },
    ],
  },
  say: [
    'An interval is covered when another one starts at the same point or earlier, and ends at the same point or later.',
    'I sort by start, so every earlier interval passes the first test. Then only the ends matter, and the largest earlier end is enough.',
    'For equal starts I put the longer one first. If not, the short one is counted before I see its cover.',
    'I count an interval when its end goes past the largest end so far. That is O(n log n) for the sort and O(1) extra space.',
  ],
});
})();
