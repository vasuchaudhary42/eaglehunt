// Full lessons for js/problems/intervals-2.js (253, 57, 452, 986, 1851). See section 3d of the dsa-course skill.
(() => {
const name = x => `[${x[0]}, ${x[1]}]`;
// Intervals on a time line. cls and lab take an index, mark is the dashed line.
const line = (label, list, lo, hi, cls = () => '', mark, lab = i => name(list[i])) => TM(label, list.map((x, i) => ({ a: x[0], b: x[1], c: cls(i), lab: lab(i) })), lo, hi, mark);
const nlogn = n => Math.round(n * Math.log2(n));

// 253: the meetings of example 1, and the sorted events with the count after each one.
const M = [[1, 6], [2, 4], [4, 8], [5, 7]], EV = [[1, 1], [2, 1], [4, -1], [4, 1], [5, 1], [6, -1]], CUR = [1, 2, 1, 2, 3, 2];
const run253 = t => i => (M[i][0] <= t && t < M[i][1] ? 'on' : '');
const events = (label, done, mark = {}) => G(label, [
  EV.map((e, i) => ({ v: e[0], c: i === done - 1 ? 'on' : '' })),
  EV.map((e, i) => ({ v: e[1] > 0 ? '+1' : '−1', c: i === done - 1 ? 'on' : '' })),
  ...(done ? [EV.map((e, i) => (i < done ? { v: CUR[i], c: mark[i] || '' } : { v: '', c: 'out' }))] : []),
], { rh: done ? ['time', 'd', 'cur'] : ['time', 'd'] });

DSA.lesson(253, {
  call: (f, d) => f(d.iv),
  hand: {
    ask: 'How many rooms are enough for these four meetings?',
    why: 'Between 5 and 6 three meetings run: [1, 6], [4, 8] and [5, 7]. So fewer than 3 rooms cannot work. Three are enough, because [4, 8] takes the room that [2, 4] leaves.',
    wrong: [
      [4, 'This gives every meeting its own room. But [2, 4] is over at 4, so [4, 8] can use that room.'],
      [2, 'Two rooms work until time 5. Then [5, 7] starts while [1, 6] and [4, 8] are both still running.'],
    ],
  },
  ideas: [
    {
      name: 'Count the overlaps', cx: ['O(n²)', 'O(1)'],
      say: 'Take one meeting and count all meetings that overlap it, with itself. They cannot share a room, so the highest count is the answer.',
      code: ['function minMeetingRooms(iv) {', '  let best = 0;', '  for (const [a, b] of iv) {', '    let count = 0;', '    for (const [c, d] of iv)', '      if (c < b && a < d) count++;', '    best = Math.max(best, count);', '  }', '  return best;', '}'],
      fails: { d: { iv: [[0, 9], [1, 2], [3, 4], [5, 6]] }, why: 'All three short meetings overlap [0, 9], so the count is 4. But they do not overlap each other. They run one after another and can share one room.' },
      learn: 'Meetings need different rooms only when they run at the same moment.',
    },
    {
      name: 'Count at each start', cx: ['O(n²)', 'O(1)'],
      say: 'The number of running meetings goes up only when one starts. So look at each start time and count the meetings that run at that moment.',
      code: ['function minMeetingRooms(iv) {', '  let best = 0;', '  for (const [t] of iv) {', '    let count = 0;', '    for (const [a, b] of iv)', '      if (a <= t && t < b) count++;', '    best = Math.max(best, count);', '  }', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'Every start asks all meetings again, also those that ended long ago or have not begun.' },
      learn: 'Each start adds one to the count and each end takes one away. So keep the count and update it.',
    },
  ],
  best: { name: 'Count along the time', cx: ['O(n log n)', 'O(n)'], steps: n => nlogn(2 * n) },
  sizes: { of: 'meetings', n: [10, 1000, 10000] },
  see: () => [
    { note: 'Cut each meeting into two events: +1 at its start and −1 at its end. The row d shows this change. Put the events in order of time. Here are the first six. After them only ends follow, so the count cannot rise again.', panels: [line('meetings', M, 1, 8), events('the first six events', 0)] },
    { ask: { q: 'One meeting is running. At time 2 the next event is +1. What must we look at to get the new count?', right: 'Only the old count', wrong: ['All meetings that started before 2', 'The end of the meeting that is running'] },
      note: 'cur is the number of meetings running now. It was 1, so it becomes 2. If the first meeting had ended before, its −1 would already be in cur.', panels: [line('meetings at time 2', M, 1, 8, run253(2), 2), events('cur after two events', 2)] },
    { ask: { q: 'At time 4 one meeting ends and another one starts. cur is 2. How should cur move?', right: '2, then 1, then 2', wrong: ['2, then 3, then 2', 'Both orders are fine, it ends at 2'] },
      note: 'The room is free at 4, so the end counts first. The other order would show 3 for a moment. We keep the highest count, so a false 3 could become the answer.', panels: [line('meetings at time 4', M, 1, 8, run253(4), 4), events('at the same time, −1 comes before +1', 4, { 2: 'hit' })] },
    { note: 'At time 5 one more meeting starts and cur becomes 3. This is the highest count so far, so best = 3. From now on, 3 rooms are surely needed.', panels: [line('meetings at time 5', M, 1, 8, run253(5), 5), events('cur after five events', 5, { 4: 'hit' })] },
    { ask: { q: 'cur never goes over 3, and we have 3 rooms. Could a meeting start and find every room taken?', right: 'No, at most 2 others are running then', wrong: ['Yes, when long meetings block the rooms', 'No, but only if we choose the rooms with care'] },
      note: 'With the new one, at most 3 meetings run. So at most 2 rooms are taken when it comes, and it may take any free one. The highest count is needed, and it is also enough.', panels: [line('one way to give out 3 rooms', M, 1, 8, () => 'hit', null, i => `room ${[1, 2, 2, 3][i]}`)] },
  ],
  parts: [
    { name: 'Make events', lines: [2, 3], what: 'Write +1 at the start and −1 at the end of each meeting.', why: 'These are the only moments when the number of running meetings changes.' },
    { name: 'Put them in order', lines: [4, 4], what: 'Sort by time. At the same time, −1 comes before +1.', why: 'A room that becomes free at 4 can be used by a meeting that starts at 4.' },
    { name: 'Walk and count', lines: [5, 6], what: 'Add each change to cur, and remember the highest cur in best.', why: 'After each event, cur is the number of rooms in use at that moment.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the highest count.', why: 'cur itself is 0 at the end, because every meeting is over.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which two events does a meeting from a to b make?', wrong: ['for (const [a, b] of iv) ev.push([a, 1], [b + 1, -1]);', 'for (const [a, b] of iv) ev.push([a, 1], [b, 1]);'], why: ['The room now becomes free one step too late. Then [1, 3] and [3, 5] seem to need two rooms.', 'An end must take one meeting away. Here the count only grows, and ends at two for each meeting.'] },
      { line: 4, q: 'In which order do we go through the events?', wrong: ['ev.sort((x, y) => x[0] - y[0] || y[1] - x[1]);', 'ev.sort((x, y) => x[1] - y[1] || x[0] - y[0]);'], why: ['At the same time, +1 now comes first. Two meetings that only touch are then counted as running together.', 'This puts all ends before all starts. The count goes far below 0 first and never gets above 0.'] },
      { line: 6, q: 'What do we do with each event?', wrong: ['for (const [, d] of ev) { cur += d; best = cur; }', 'for (const [, d] of ev) { if (d > 0) cur += d; best = Math.max(best, cur); }'], why: ['best is now only the last count. When all meetings are over, that is 0.', 'The ends are ignored, so no room ever becomes free. The answer is the number of meetings.'] },
    ],
  },
  say: [
    'I need as many rooms as there are meetings running at the same moment, at the busiest moment.',
    'The count changes only at a start or an end. So I make a +1 and a −1 event for each meeting and sort them by time.',
    'At the same time, ends come first, because a room is free again at the moment its meeting ends.',
    'Then I keep a running sum and its highest value. The sort costs O(n log n) time, and the events take O(n) space.',
  ],
});

// 57: the list of example 1. The new interval and the output stand under it.
const IV = [[1, 2], [3, 4], [6, 8], [9, 10], [12, 14]];
const insert = (label, cls, nw, out) => [line(label, IV, 1, 14, i => cls[i] || ''), line('nw, the new interval', [nw], 1, 14, () => 'on'), ...(out ? [line('out', out, 1, 14, () => 'hit')] : [])];
const gapPic = out => [line('another list', [[1, 2], [8, 9]], 1, 9, i => (out && i === 0 ? 'pre' : '')), line('nw, the new interval', [[4, 5]], 1, 9, () => 'on'), ...(out ? [line('out', out, 1, 9, () => 'hit')] : [])];

DSA.lesson(57, {
  call: (f, d) => f(d.iv, d.nw),
  hand: {
    ask: 'The new interval [7, 9] goes into this list. What is the list after that?',
    why: '[7, 9] overlaps [6, 8] and shares the point 9 with [9, 10]. The three together go from 6 to 10. The other intervals stay as they are.',
    wrong: [
      [[[1, 2], [3, 4], [6, 9], [9, 10], [12, 14]], '[6, 9] and [9, 10] both contain the point 9. One shared point is enough to join them.'],
      [[[1, 2], [3, 4], [6, 9], [12, 14]], '[9, 10] was joined, but its end was lost. The joined interval must reach the largest end, 10.'],
    ],
  },
  ideas: [
    {
      name: 'Add, sort, merge', cx: ['O(n log n)', 'O(n)'],
      say: 'Put the new interval into the list and sort by start. Then join neighbours that share a point, as in Merge Intervals.',
      code: ['function insert(iv, nw) {', '  const all = [...iv, nw].sort((a, b) => a[0] - b[0]);', '  const out = [];', '  for (const [a, b] of all) {', '    const last = out[out.length - 1];', '    if (last && a <= last[1]) last[1] = Math.max(last[1], b);', '    else out.push([a, b]);', '  }', '  return out;', '}'],
      slow: { steps: nlogn, why: 'The list was already sorted. A normal sort costs O(n log n), and we pay it for one interval without a place.' },
      learn: 'Only the new interval can cause a join. One walk over the sorted list is enough.',
    },
  ],
  best: { name: 'Before, joined, after', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'intervals', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Walk from left to right. Which comparison proves that an interval lies fully before [7, 9]?', right: 'Its end is smaller than 7', wrong: ['Its start is smaller than 7', 'Its end is smaller than 9'], show: insert('the list', [], [7, 9]) },
      note: '[1, 2] and [3, 4] end before 7, so they are copied to out. A start before 7 proves nothing: [6, 8] starts before 7 too, and it overlaps.', panels: insert('two intervals end before 7', ['pre', 'pre'], [7, 9], [[1, 2], [3, 4]]) },
    { ask: { q: '[6, 8] does not end before 7. For an interval like this, which check decides in every case if it meets [7, 9]?', right: 'Its start is not after 9', wrong: ['Its start is not after 7', 'Its end is not after 9'] },
      note: 'An interval can miss the new one in two ways: it ends before it, or it starts after it. The first is ruled out. The start 6 is not after 9, so they meet.', panels: insert('[6, 8] meets the new interval', ['pre', 'pre', 'on'], [7, 9], [[1, 2], [3, 4]]) },
    { note: 'nw takes in [6, 8]: the smaller start is 6 and the larger end is 9. We do not write nw to out yet. The next interval could make it longer.', panels: insert('[6, 8] is now part of nw', ['pre', 'pre', 'pre'], [6, 9], [[1, 2], [3, 4]]) },
    { note: '[9, 10] starts at 9, and nw ends at 9. They share this one point, so nw grows again, to [6, 10].', panels: insert('[9, 10] is now part of nw', ['pre', 'pre', 'pre', 'pre'], [6, 10], [[1, 2], [3, 4]]) },
    { ask: { q: 'The next interval, [12, 14], starts after 10. Say 1,000 more intervals follow it. How many of them can still meet nw?', right: 'None', wrong: ['Only the first one', 'Every one that is long enough'] },
      note: 'All later intervals start even further right. So nw is final. Write it now, and then copy the rest without any check.', panels: insert('the rest is copied', ['pre', 'pre', 'pre', 'pre', 'on'], [6, 10], [[1, 2], [3, 4], [6, 10], [12, 14]]) },
    { ask: { q: 'Another list: the new interval [4, 5] meets nothing. What does the joining step do here?', right: 'It runs zero times', wrong: ['It needs an extra if for this case', 'It joins [4, 5] with the closest interval'], show: gapPic() },
      note: '[8, 9] starts after 5, so nothing is joined. nw is still written, between the two copy steps. That is why writing nw is a step of its own, outside the loops.', panels: gapPic([[1, 2], [4, 5], [8, 9]]) },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'An empty output, and one index i for the whole walk.', why: 'All three loops go on with the same i, so each interval is used exactly once.' },
    { name: 'Before', lines: [3, 3], what: 'Copy the intervals that end before the new one starts.', why: 'They share no point with it, so they cannot change.' },
    { name: 'Join', lines: [4, 6], what: 'While the next interval starts no later than nw ends, take it into nw.', why: 'The loop before stopped at an interval that does not end too early. So only its start needs a check.' },
    { name: 'Write the new one', lines: [7, 7], what: 'Add nw to the output once.', why: 'Now it cannot grow any more. If nothing was joined, it is still the interval we were given.' },
    { name: 'After', lines: [8, 9], what: 'Copy what is left and return the output.', why: 'These intervals start after nw ends.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which intervals are copied before the new one?', wrong: ['while (i < iv.length && iv[i][0] < nw[0]) out.push(iv[i++]);', 'while (i < iv.length && iv[i][1] <= nw[0]) out.push(iv[i++]);'], why: ['An interval can start before the new one and still reach into it. Here it is copied and never joined.', 'With ≤, an interval that ends exactly where the new one starts is copied. They share a point, so they must be joined.'] },
      { line: 4, q: 'How long do we go on joining?', wrong: ['while (i < iv.length && iv[i][1] <= nw[1]) {', 'while (i < iv.length && iv[i][0] < nw[1]) {'], why: ['This stops at an interval that starts inside the new one but ends after it. That one must be joined too.', 'With <, an interval that starts exactly at the end of the new one is left out. One shared point is enough.'] },
      { line: 5, q: 'How does the new interval change in a join?', wrong: ['nw = [Math.min(nw[0], iv[i][0]), iv[i][1]]; i++;', 'nw = [nw[0], Math.max(nw[1], iv[i][1])]; i++;'], why: ['The new interval may reach further than the one it takes in. Then this makes it shorter.', 'When the joined interval starts earlier than the new one, its front part is lost.'] },
    ],
  },
  say: [
    'The list is sorted, so the intervals that meet the new one stand next to each other. I walk through three groups.',
    'First I copy everything that ends before the new interval starts.',
    'Then, while the next interval starts no later than the new end, I join it: smaller start, larger end.',
    'After that I write the joined interval once and copy the rest. That is one walk, O(n) time, and O(n) space for the output.',
  ],
});

// 452: the balloons of example 1, sorted by their right edge.
const P = [[1, 6], [2, 8], [7, 12], [10, 16]];
const balloons = (label, cls, mark) => line(label, P, 1, 16, i => cls[i] || '', mark);

DSA.lesson(452, {
  hand: {
    ask: 'How many arrows burst all four balloons?',
    why: 'One arrow at 6 bursts [1, 6] and [2, 8]. One arrow at 11 bursts [7, 12] and [10, 16]. One arrow alone cannot hit both [1, 6] and [10, 16].',
    wrong: [
      [1, 'Each balloon overlaps the next one, like a chain. But one arrow needs a single point that lies in all four.'],
      [3, 'This happens when the first arrow goes to 7, for [2, 8] and [7, 12]. Then [1, 6] and [10, 16] need one arrow each.'],
    ],
  },
  ideas: [
    {
      name: 'Most hits first', cx: ['O(n³)', 'O(n)'],
      say: 'Shoot where the most balloons hang over each other. Take the burst ones away and do the same with the rest. The code tries each right edge as a place.',
      code: ['function findMinArrowShots(points) {', '  let left = points, arrows = 0;', '  while (left.length) {', '    let best = [];', '    for (const [, x] of left) {', '      const hit = left.filter(([s, e]) => s <= x && x <= e);', '      if (hit.length > best.length) best = hit;', '    }', '    left = left.filter(p => !best.includes(p));', '    arrows++;', '  }', '  return arrows;', '}'],
      fails: { d: { points: [[1, 3], [2, 6], [3, 6], [6, 9], [6, 10], [9, 12]] }, why: 'The arrow at 6 bursts four balloons. But [1, 3] and [9, 12] are left, one on each side, and each needs its own arrow. Arrows at 3 and at 9 burst all six.' },
      learn: 'The best single shot can leave balloons on both sides. So work from one side, and leave nothing behind.',
    },
    {
      name: 'Sort by the left edge', cx: ['O(n log n)', 'O(1)'],
      say: 'Go from left to right by start. When the last arrow misses a balloon, shoot a new one at the right edge of that balloon, as far right as it allows.',
      code: ['function findMinArrowShots(points) {', '  points.sort((a, b) => a[0] - b[0]);', '  let arrows = 0, x = -Infinity;', '  for (const [start, end] of points) {', '    if (start > x) {', '      arrows++;', '      x = end;', '    }', '  }', '  return arrows;', '}'],
      fails: { d: { points: [[1, 9], [2, 3], [5, 6], [8, 12]] }, why: '[1, 9] starts first, so the arrow goes to 9. But [2, 3] and [5, 6] have already ended there. The code sees that they start before 9 and takes them as burst.' },
      learn: 'The balloon that ends first sets the limit, not the one that starts first.',
    },
  ],
  best: { name: 'Sort by the right edge', cx: ['O(n log n)', 'O(1)'] },
  see: () => [
    { note: 'The balloons are now sorted by their right edge. [1, 6] ends first. Some arrow must burst it, so one arrow has to stand between 1 and 6. We only choose where.', panels: [balloons('sorted by the right edge', ['on'])] },
    { ask: { q: 'Say this arrow stands at 3. We move it to the right, up to 6. Which balloons can it lose on the way?', right: 'None', wrong: ['Those that start before 3', '[2, 8], because 6 is far from its start'], show: [balloons('the arrow stands at 3', ['hit', 'hit'], 3)] },
      note: 'To lose a balloon, the arrow must pass its right edge. The first right edge of all is at 6. So the move to 6 loses nothing, and it can only gain balloons.', panels: [balloons('the arrow moves from 3 to 6', ['hit', 'hit'], 6)] },
    { ask: { q: 'Why do we not go one step further, to 7, where [7, 12] begins?', right: '[1, 6] would be missed', wrong: ['[2, 8] would be missed', 'An arrow can hit only two balloons'] },
      note: 'So the right edge, 6, is the best place for this arrow: x = 6. No other place between 1 and 6 bursts more balloons.', panels: [balloons('x = 6, arrows = 1', ['hit', 'on'], 6)] },
    { ask: { q: '[2, 8] is next. We know that it ends at 6 or later, because of the sorting. What else decides if the arrow at 6 has burst it?', right: 'Only its start', wrong: ['Its start and its end', 'Only its length'] },
      note: 'It starts at 2, so 6 lies inside it. For every balloon that comes, one test is enough: if start > x, the last arrow missed it.', panels: [balloons('2 is not after 6: already burst', ['hit', 'hit'], 6)] },
    { note: '[7, 12] starts after 6, so it needs a new arrow. Of the balloons that are left, it ends first. The same reason holds again: shoot at its right edge, 12. This also bursts [10, 16].', panels: [balloons('x = 12, arrows = 2', ['pre', 'pre', 'hit', 'hit'], 12)] },
    { note: 'Could any other plan use fewer arrows? Look at the two balloons that made us shoot. The second one starts after the first one ends, so no arrow hits both. At least 2 are needed.', panels: [balloons('[1, 6] and [7, 12] share no point', ['on', '', 'on'])] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 2], what: 'Put the balloon with the smallest right edge first.', why: 'Then every balloon that comes later ends at x or after it.' },
    { name: 'Set up', lines: [3, 3], what: 'No arrow yet. x is the place of the last arrow.', why: 'With x at minus infinity, the first balloon always counts as missed.' },
    { name: 'Missed?', lines: [4, 5], what: 'Check if the balloon starts after the last arrow.', why: 'A balloon that starts at x or before is already burst, so we do nothing.' },
    { name: 'Shoot', lines: [6, 7], what: 'Count a new arrow and put it at the right edge of this balloon.', why: 'This is the furthest place that still bursts it, so it reaches as many later balloons as possible.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the number of arrows.', why: 'The balloons that caused a new arrow share no point, so no plan can use fewer.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which balloon do we look at first?', wrong: ['points.sort((a, b) => a[0] - b[0]);', 'points.sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]));'], why: ['A long balloon that starts first pulls the arrow too far right. Short balloons inside it are missed, but not counted.', 'The shortest balloon can stand far right. Balloons left of that arrow start before it, so the code takes them as burst.'] },
      { line: 5, q: 'When do we need a new arrow?', wrong: ['if (start >= x) {', 'if (end > x) {'], why: ['A balloon that starts exactly at x is hit on its edge. This counts one arrow too many.', 'A balloon can end after x and still contain x. This wastes an arrow on it.'] },
      { line: 7, q: 'Where does the new arrow go?', wrong: ['x = start;', 'x = Math.floor((start + end) / 2);'], why: ['At the left edge the arrow misses balloons that start a little later but still overlap this one.', 'The middle is safe for this balloon, but it misses balloons that start between the middle and the right edge.'] },
    ],
  },
  say: [
    'I look at the balloon that ends first. Some arrow must hit it.',
    'The best place for that arrow is its right edge. Moving the arrow there loses nothing, because no balloon ends earlier.',
    'So I sort by the right edge and remember the last arrow. A balloon that starts after it needs a new arrow, at its own right edge.',
    'The sort costs O(n log n) time, the walk is O(n), and I keep only two numbers.',
  ],
});

// 986: two rows of intervals. i and j are the intervals we look at; everything before them is dropped.
const F1 = [[1, 4], [7, 12], [16, 20]], S1 = [[2, 7], [10, 14], [18, 25]];
const two = (label, i, j, out, f = F1, s = S1, hi = 25) => [
  line(`first, i = ${i}`, f, 0, hi, k => (k === i ? 'on' : k < i ? 'pre' : '')),
  line(`second, j = ${j}`, s, 0, hi, k => (k === j ? 'on' : k < j ? 'pre' : '')),
  ...(out ? [line(label, out, 0, hi, () => 'hit')] : []),
];
const F2 = [[1, 9]], S2 = [[2, 3], [5, 6], [8, 12]];

DSA.lesson(986, {
  hand: {
    ask: 'Which points are covered by both lists?',
    why: '[1, 4] and [2, 7] share [2, 4]. [7, 12] shares the point 7 with [2, 7], and [10, 12] with [10, 14]. The last two intervals share [18, 20].',
    wrong: [
      [[[2, 4], [10, 12], [18, 20]], 'The point 7 is missing. [2, 7] and [7, 12] both contain it, so [7, 7] is a result.'],
      [[[1, 14], [16, 25]], 'These points are covered by at least one list. We want the points covered by both.'],
    ],
  },
  ideas: [
    {
      name: 'Compare every pair', cx: ['O(n × m)', 'O(1)'],
      say: 'Take each interval of the first list with each interval of the second. They share the part from the later start to the earlier end, if there is one.',
      code: ['function intervalIntersection(first, second) {', '  const out = [];', '  for (const [a, b] of first)', '    for (const [c, d] of second) {', '      const lo = Math.max(a, c), hi = Math.min(b, d);', '      if (lo <= hi) out.push([lo, hi]);', '    }', '  return out;', '}'],
      slow: { steps: n => n * n, why: 'Most pairs are far apart and share nothing. The lists are sorted, but this idea does not use it.' },
      learn: 'Both lists go from left to right. So walk through both at the same time.',
    },
    {
      name: 'Step both together', cx: ['O(min(n, m))', 'O(1)'],
      say: 'Compare the first interval of one list with the first of the other, then the second with the second, and so on.',
      code: ['function intervalIntersection(first, second) {', '  const out = [];', '  for (let k = 0; k < first.length && k < second.length; k++) {', '    const lo = Math.max(first[k][0], second[k][0]);', '    const hi = Math.min(first[k][1], second[k][1]);', '    if (lo <= hi) out.push([lo, hi]);', '  }', '  return out;', '}'],
      fails: { d: { first: [[1, 9]], second: [[2, 3], [5, 6], [8, 12]] }, why: '[1, 9] meets all three intervals of the second list. But after the first pair both lists move on, so [1, 9] is gone too early.' },
      learn: 'After each pair, only one interval may go. We must know which one is finished.',
    },
  ],
  best: { name: 'Drop what ends first', cx: ['O(n + m)', 'O(1)'], steps: n => 2 * n },
  sizes: { of: 'intervals in each list', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: '[1, 4] and [2, 7] overlap. The shared part begins at the later start. Where does it stop?', right: 'At the earlier end', wrong: ['At the later end', 'At the end of the one that starts later'], show: two('', 0, 0) },
      note: 'A point is shared only while both intervals cover it. So lo is the later start, 2, and hi is the earlier end, 4.', panels: two('out', 0, 0, [[2, 4]]) },
    { ask: { q: 'This pair is done. Which of the two can still meet another interval?', right: '[2, 7]', wrong: ['[1, 4]', 'Neither of them'] },
      note: 'The next intervals of the second list start after 7, so [1, 4] can meet none of them. It is finished: i moves. [2, 7] reaches further and stays.', panels: two('out', 1, 0, [[2, 4]]) },
    { note: 'Because [2, 7] stayed, we find the point 7: lo = 7 and hi = 7. Now [2, 7] is the one that ends first, so j moves.', panels: two('out', 1, 0, [[2, 4], [7, 7]]) },
    { ask: { q: 'A few steps later we compare [16, 20] and [10, 14]. The later start is 16, the earlier end is 14. What does this tell us?', right: 'There is a gap between them', wrong: ['They share the points 14 to 16', 'We moved the wrong pointer before'], show: two('out', 2, 1, [[2, 4], [7, 7], [10, 12]]) },
      note: 'lo > hi means that they share nothing, so we write nothing. The rule for moving stays the same: [10, 14] ends first, so j moves on to [18, 25]. There we find the last shared part, [18, 20].', panels: two('out', 2, 2, [[2, 4], [7, 7], [10, 12], [18, 20]]) },
    { ask: { q: 'Another input. The shared part [2, 3] is written. Which interval do we drop?', right: '[2, 3], it ends first', wrong: ['[1, 9], it starts first', 'Both, because their overlap is found'], show: two('out', 0, 0, [[2, 3]], F2, S2, 12) },
      note: '[1, 9] still meets [5, 6] and a part of [8, 12]. If we dropped it because it starts first, we would lose both. What has started says nothing. What has ended decides.', panels: two('out', 0, 2, [[2, 3], [5, 6], [8, 9]], F2, S2, 12) },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'An empty output, and one pointer for each list.', why: 'i and j are the first intervals that are not finished yet.' },
    { name: 'While both have one', lines: [4, 4], what: 'Go on until one of the lists is used up.', why: 'A shared part needs an interval from each list.' },
    { name: 'The shared part', lines: [5, 7], what: 'Take the later start and the earlier end. Write them if lo is not after hi.', why: 'When lo and hi are equal, the two intervals share exactly one point, and that counts.' },
    { name: 'Drop one', lines: [8, 9], what: 'Move the pointer of the interval that ends first.', why: 'It can meet nothing more. If both end together, both are finished, so either one may go first.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the shared parts.', why: 'They are already in rising order, because both lists were read from left to right.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'Where does the shared part stop?', wrong: ['const hi = Math.max(first[i][1], second[j][1]);', 'const hi = first[i][1];'], why: ['After the earlier end only one of the two still covers the points. They are not shared.', 'This is right only when the interval of the first list ends first.'] },
      { line: 7, q: 'When do the two intervals share something?', wrong: ['if (lo < hi) out.push([lo, hi]);', 'if (first[i][1] >= second[j][0]) out.push([lo, hi]);'], why: ['Two intervals that only touch share one point. There lo and hi are equal, and this skips it.', 'This is only half of the test. If the second interval lies fully before the first, it writes a part with lo > hi.'] },
      { line: 8, q: 'When may the interval of the first list go?', wrong: ['if (first[i][0] < second[j][0]) i++;', 'if (first[i][1] > second[j][1]) i++;'], why: ['The one that starts first may be long and still meet later intervals.', 'This drops the interval that reaches further, although it can still meet the next one.'] },
    ],
  },
  say: [
    'Two intervals share the part from the later start to the earlier end. If that start is after that end, they share nothing.',
    'I keep one pointer in each list and compare the two intervals there.',
    'Then I drop the one that ends first. Everything that follows in the other list starts later than that end, so it can meet nothing more.',
    'Each step drops one interval, so it is O(n + m) time and O(1) extra space besides the answer.',
  ],
});

// 1851: the intervals of example 1, sorted by start. The dashed line is the query q.
const Q = [[2, 6], [3, 6], [5, 9], [6, 6]], SZ = [5, 4, 5, 1];
const swept = (label, q, cls, heap, ans, now) => [
  line(label, Q, 2, 9, i => cls[i] || '', q, i => `${name(Q[i])} size ${SZ[i]}`),
  L('heap, top first', heap.map(([s, e]) => `size ${s}, end ${e}`)),
  A('ans, in the order of the input: 6, 3, 7, 5', ans, { cls: i => (i === now ? 'hit' : '') }),
];

DSA.lesson(1851, {
  hand: {
    ask: 'For each query, find the smallest interval that contains it. Which list of sizes is right?',
    why: '6 lies in [6, 6], size 1. 3 lies in [2, 6] and [3, 6], so 4. 7 lies only in [5, 9], size 5. For 5 the smallest is [3, 6], size 4.',
    wrong: [
      [[4, 4, 1, 5], 'These are the answers for the queries 3, 5, 6, 7. They must stand in the order of the input: 6, 3, 7, 5.'],
      [[0, 3, 4, 3], 'Here the size is right − left. Both ends belong to the interval, so [6, 6] has size 1, not 0.'],
    ],
  },
  ideas: [
    {
      name: 'Check every interval', cx: ['O(n × q)', 'O(q)'],
      say: 'For each query, look at all intervals. Keep the smallest size among those that contain it.',
      code: ['function minInterval(intervals, queries) {', '  return queries.map(q => {', '    let best = Infinity;', '    for (const [l, r] of intervals)', '      if (l <= q && q <= r) best = Math.min(best, r - l + 1);', '    return best === Infinity ? -1 : best;', '  });', '}'],
      slow: { steps: n => n * n, why: 'Two queries that stand close together have nearly the same intervals. Still, each query looks at all of them again.' },
      learn: 'Keep only the open intervals: started, but not ended. A heap gives the smallest of them at once.',
    },
    {
      name: 'A heap, queries as given', cx: ['O((n + q) log n)', 'O(n + q)'],
      say: 'Sort the intervals by start. For each query, add those that have started to a heap, smallest size on top. Remove the top while it has already ended.',
      uses: ['Heap'],
      code: ['function minInterval(intervals, queries) {', '  intervals.sort((a, b) => a[0] - b[0]);', '  const heap = new Heap((a, b) => a[0] - b[0]);   // [size, end]', '  const ans = [];', '  let i = 0;', '  for (const q of queries) {', '    while (i < intervals.length && intervals[i][0] <= q) {', '      const [l, r] = intervals[i++];', '      heap.push([r - l + 1, r]);', '    }', '    while (heap.size && heap.peek()[1] < q) heap.pop();', '    ans.push(heap.size ? heap.peek()[0] : -1);', '  }', '  return ans;', '}'],
      fails: { d: { iv: [[2, 6], [3, 6], [5, 9], [6, 6]], qs: [6, 3, 7, 5] }, why: 'The query 6 adds [6, 6] to the heap. Then the query 3 comes. [6, 6] has not started at 3, but it is on top, so the answer is 1. The heap cannot go back.' },
      learn: 'The heap only works forward. So answer the queries from small to large.',
    },
  ],
  best: { name: 'Sorted queries, one heap', cx: ['O(n log n + q log q)', 'O(n + q)'], steps: n => 3 * nlogn(n) },
  sizes: { of: 'intervals and queries', n: [10, 1000, 100000] },
  see: () => [
    { note: 'The queries are sorted now: 3, 5, 6, 7. The dashed line stands at q = 3 and will only move right. Two intervals have started. The heap holds the size and the end of both, and the smallest size, 4, is the answer. It goes to the place of query 3.', panels: swept('q = 3', 3, ['on', 'hit'], [[4, 6], [5, 6]], [-1, 4, -1, -1], 1) },
    { ask: { q: '[3, 6] is in the heap. For which later queries must we check its start again?', right: 'For none of them', wrong: ['For all of them, a start can fail later', 'Only for those up to 6'] },
      note: 'The line never moves back, so all later queries are after this start too. That is why the heap stores no start. Only the end can still rule an interval out. At q = 5, [5, 9] comes in, and the size on top is still 4.', panels: swept('q = 5', 5, ['on', 'hit', 'on'], [[4, 6], [5, 6], [5, 9]], [-1, 4, -1, 4], 3) },
    { ask: { q: 'At q = 6, [6, 6] comes in with size 1. The bigger ones cannot win now. Why do we keep them?', right: 'Some may stay open longer than [6, 6]', wrong: ['We need to know how many contain 6', 'A repeated query would need the next size'] },
      note: 'The answer for 6 is 1. But an interval that loses now can win later, when the smaller ones have ended.', panels: swept('q = 6', 6, ['on', 'on', 'on', 'hit'], [[1, 6], [4, 6], [5, 9], [5, 6]], [1, 4, -1, 4], 0) },
    { ask: { q: 'Now q = 7. On top there is still size 1, end 6. What do we do with it?', right: 'Remove it for good', wrong: ['Skip it now, but keep it for later queries', 'Use it, because its size is the smallest'] },
      note: 'It ended before 7, and all later queries are 7 or more. So it can never be an answer again. The new top, size 4, has also ended at 6 and goes the same way. Then [5, 9] is on top, and the answer is its size, 5.', panels: swept('q = 7', 7, ['pre', 'pre', 'hit', 'pre'], [[5, 9], [5, 6]], [1, 4, 5, 4], 2) },
    { ask: { q: 'Below the top there is still size 5, end 6. This is [2, 6], and it has ended as well. What must we do before we read the answer?', right: 'Nothing', wrong: ['Search the heap and remove it', 'Pop the top to get to it'] },
      note: 'The top is open, and nothing below it is smaller. So an ended interval below cannot change the answer. If it comes to the top later, the same check removes it then.', panels: [L('heap, top first', ['size 5, end 9: open, read it', 'size 5, end 6: ended, no harm'])] },
  ],
  parts: [
    { name: 'Sort both', lines: [2, 3], what: 'Sort the intervals by start and the queries by value. Each query keeps its old place, idx.', why: 'The line then only moves right, and we still know where each answer belongs.' },
    { name: 'Set up', lines: [4, 6], what: 'An empty heap ordered by size, all answers −1, and i for the next interval that has not started.', why: 'A query that no interval contains keeps its −1.' },
    { name: 'Let in', lines: [7, 11], what: 'Push every interval that starts at q or before, as size and end.', why: 'i never goes back, so each interval is pushed only once.' },
    { name: 'Throw out', lines: [12, 12], what: 'Pop while the top has ended before q.', why: 'After this loop the top contains q, or the heap is empty.' },
    { name: 'Answer', lines: [13, 15], what: 'Write the size on top to the old place of the query.', why: 'We only look at the top and leave it in the heap. The next query may need it too.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which interval should be on top of the heap?', wrong: ['const heap = new Heap((a, b) => a[1] - b[1]);', 'const heap = new Heap((a, b) => b[0] - a[0]);'], why: ['Now the top is the one that ends first. It is open, but it need not be the smallest.', 'This puts the largest size on top. The task asks for the smallest.'] },
      { line: 12, q: 'How do we clean the heap before we read it?', wrong: ['if (heap.size && heap.peek()[1] < q) heap.pop();', 'while (heap.size && heap.peek()[1] <= q) heap.pop();'], why: ['One pop may not be enough. The next interval on top can have ended too.', 'The right end belongs to the interval. One that ends exactly at q still contains q.'] },
      { line: 13, q: 'How do we write the answer?', wrong: ['if (heap.size) ans[idx] = heap.pop()[0];', 'if (heap.size) ans[q] = heap.peek()[0];'], why: ['pop takes the interval away. The next query may lie in the same interval and would not find it.', 'q is the value of the query, not its place in the input.'] },
    ],
  },
  say: [
    'For one query I need the smallest interval that is open at that point. A heap ordered by size gives it.',
    'I sort the queries, so I only move right. What has started stays started, and what has ended is over for good.',
    'For each query I push the intervals that have started, and I pop the top while it has ended. Ended ones below the top do no harm.',
    'I write each answer to the original place of its query.',
    'Each interval goes in once and out at most once. With the two sorts that is O(n log n + q log q) time and O(n + q) space.',
  ],
});
})();
