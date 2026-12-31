// Intervals: everything on the topic page but the problems. The rules are in the dsa-course skill, section 3g.
DSA.topic('intervals', {
  n: 'Intervals',
  sum: 'An interval is a range with a start and an end, such as [2, 5]. Sort the intervals once, then walk through them once. Two decisions make each problem: do you sort by start or by end, and do two intervals overlap when they only touch?',
  sig: [
    '“Join all overlapping ranges”, “insert a new interval”',
    '“Can one person attend all meetings?”',
    '“The smallest number of rooms, platforms or arrows”',
    '“Remove as few as possible, so that no two overlap”',
    'Two sorted lists of intervals, and you need what they share',
  ],
  idea: [
    {
      h: 'Why sorting helps',
      p: [
        'Without an order, every interval can overlap every other one. For n intervals that is about n² / 2 pairs.',
        'Sorted by start, each new interval starts at the same place as the ones before, or further right. So one saved range is enough to compare with. Here we join what overlaps.',
      ],
      see: () => {
        const iv = [[1, 6], [2, 4], [5, 8], [10, 12]];
        const f = (cur, out, note) => ({ note, panels: [
          TM('sorted by start', iv.map((x, i) => ({ a: x[0], b: x[1], c: i === cur ? 'on' : i < cur ? 'pre' : '', lab: '[' + x[0] + ', ' + x[1] + ']' })), 0, 13),
          TM('saved ranges', out.map((x, i) => ({ a: x[0], b: x[1], c: i === out.length - 1 ? 'hit' : 'pre', lab: '[' + x[0] + ', ' + x[1] + ']' })), 0, 13),
        ] });
        return [
          f(0, [[1, 6]], 'The first interval is saved as it is.'),
          f(1, [[1, 6]], '[2, 4] starts at 2, and the saved range runs until 6. They overlap. The end stays 6, because 4 is smaller.'),
          f(2, [[1, 8]], '[5, 8] starts at 5, still before 6. They overlap, and the end grows to 8. The interval just before ended at 4, but the saved range remembers the 6.'),
          f(3, [[1, 8], [10, 12]], '[10, 12] starts after 8. This is a gap. All later intervals start at 10 or after it, so [1, 8] is finished for good.'),
        ];
      },
      keep: 'After the sort by start, a gap stays a gap. Only the last saved range can still grow.',
    },
    {
      h: 'By start or by end?',
      p: [
        'Sort by start when you build something from left to right: join, insert, or look for a clash.',
        'Sort by end when you must choose which intervals to keep. The one that ends first leaves the most room for the rest.',
      ],
      see: () => {
        const t = (label, iv, k) => TM(label, iv.map((x, i) => ({ a: x[0], b: x[1], c: k[i], lab: '[' + x[0] + ', ' + x[1] + ']' })), 0, 13);
        const S = [[1, 12], [2, 4], [3, 7], [8, 10]], E = [[2, 4], [3, 7], [8, 10], [1, 12]];
        return [
          { note: 'Keep as many as possible, with no overlap. Sorted by start, [1, 12] comes first. If we keep it, nothing else fits. That is 1 interval.', panels: [t('sorted by start', S, ['on', 'out', 'out', 'out'])] },
          { note: 'Sorted by end, [2, 4] comes first. Everything that starts at 4 or later still fits.', panels: [t('sorted by end', E, ['on', '', '', ''])] },
          { note: '[3, 7] starts before 4, so it is skipped. [8, 10] fits, so we keep it.', panels: [t('sorted by end', E, ['hit', 'out', 'on', ''])] },
          { note: '[1, 12] starts before 10, so it is skipped. We keep 2 intervals, and no plan keeps more.', panels: [t('sorted by end', E, ['hit', 'out', 'hit', 'out'])] },
        ];
      },
      keep: 'Take any best plan and swap its first interval for the one that ends first. The rest of the plan still fits.',
    },
    {
      h: 'Do touching ends overlap?',
      p: ['This decides between < and ≤, and it is the most common mistake here. The text of the problem tells you. Try your test on [1, 2] and [2, 3].'],
      table: [
        ['Problem', 'Do [1, 2] and [2, 3] overlap?', 'The test'],
        ['join ranges, insert one', 'yes', 'join when start ≤ last end'],
        ['meetings, rooms', 'no', 'clash when start < last end'],
        ['remove as few as possible', 'no', 'keep when start ≥ last end'],
        ['arrows, points', 'yes', 'new arrow when start > last arrow'],
        ['what two lists share', 'yes, the point 2', 'save when start ≤ end of the shared part'],
      ],
    },
    {
      h: 'How many at the same time?',
      p: ['Sometimes it does not matter which intervals are open, only how many. Then forget the pairs. Each start counts +1 and each end −1, in the order of time.'],
      see: () => {
        const iv = [[1, 6], [2, 4], [4, 8]];
        const f = (t, ev, note) => ({ note, panels: [TM('meetings', iv.map(x => ({ a: x[0], b: x[1], c: x[0] <= t && t < x[1] ? 'on' : '', lab: '[' + x[0] + ', ' + x[1] + ']' })), 0, 9, t), L('events so far', ev)] });
        return [
          f(1, ['1: +1'], 'A meeting starts at 1. Open now: 1.'),
          f(2, ['1: +1', '2: +1'], 'Another one starts at 2. Open now: 2.'),
          f(4, ['1: +1', '2: +1', '4: −1', '4: +1'], 'At 4 one ends and one starts. The end counts first: 1, then 2 again. So the room is free in time.'),
          f(8, ['1: +1', '2: +1', '4: −1', '4: +1', '6: −1', '8: −1'], 'Now only ends follow. The count was never above 2, so 2 rooms are enough.'),
        ];
      },
    },
    {
      h: 'When this is not enough',
      p: [
        '“Ends first” works because each interval counts as one. If intervals have a value and you want the largest total, one good interval can be worth more than three small ones. Then use dynamic programming.',
      ],
    },
  ],
  groups: [
    { n: 'Join and insert', hint: 'sort by start, remember the last range', s: [0, 3] },
    { n: 'Choose which to keep', hint: 'sort by end', s: [1] },
    { n: 'How many at the same time', hint: '+1 at a start, −1 at an end', s: [2] },
    { n: 'Two lists', hint: 'drop the interval that ends first', s: [4] },
    { n: 'Many questions about points', hint: 'for a second round', s: [5], later: true },
  ],
  core: [252, 56, 57, 435, 452, 253, 986],
  strat: [
    {
      n: 'Sort by start, then merge',
      cue: 'Join ranges that overlap, or find a clash',
      when: 'Join ranges that overlap, check if any two meetings clash, or drop ranges that lie inside others.',
      idea: 'Sort by start. Then every later interval starts at the same place or further right. So a new one can only touch the merged range with the furthest end, and that is the last one. If it starts inside, extend the end. If not, that range is finished, and a new one begins.',
      ex: '[1, 4], [3, 7], [9, 11]: 3 ≤ 4, so [3, 7] joins and the range is [1, 7]. 9 > 7, so [9, 11] is new. Result [1, 7], [9, 11].',
      tpl: 'mergeIntervals',
      cx: 'O(n log n) time for the sort, then one pass. O(n) space for the result.',
      trap: 'Setting the end to the end of the new interval. For [1, 10], [2, 3] this gives [1, 3] and loses a part. Take the larger end.',
      steps: [
        'Decide if touching counts as overlap: [1, 2] and [2, 3]. For merging it does. For meetings it does not.',
        'Sort by start.',
        'For each [a, b]: if there is no range yet, or a > the last end, push [a, b].',
        'Else set the last end to max(last end, b).',
        'Only checking for a clash: compare each start with the end before it.',
        'Dropping covered ranges: for equal starts, put the longer one first. A range is covered if its end is not above the largest end so far.',
      ],
      anim: 'mergeiv',
    },
    {
      n: 'Sort by end, then pick',
      cue: 'Keep as many as possible, or remove as few as possible',
      when: 'Keep as many intervals as possible without overlap, remove as few as possible, or hit all of them with as few points as possible.',
      idea: 'Of all intervals, keep the one that ends first: it leaves the most room for the rest. This is safe. Take any best answer and replace its first interval with this one. It ends no later, so everything after it still fits. Then skip what overlaps, and repeat.',
      ex: '[1, 3], [2, 4], [3, 5]: keep [1, 3]. [2, 4] starts before 3, so skip it. [3, 5] starts at 3, so keep it. Two kept, one removed.',
      tpl: 'eraseOverlap',
      cx: 'O(n log n) time for the sort, then one pass.',
      trap: 'Sorting by start. For [1, 10], [2, 3], [4, 5] it keeps only the long [1, 10]. Sorting by end keeps two.',
      steps: [
        'Sort by end.',
        'end = −∞, keep = 0.',
        'For each [a, b]: if a ≥ end, keep++ and set end = b. Else skip it.',
        'The number to remove is n − keep.',
        'Points or arrows: one point at each kept end. If touching counts as a hit, use a > end, and the answer is keep.',
      ],
      anim: 'erase',
    },
    {
      n: 'Sweep over start and end events',
      cue: 'How many at the same time',
      when: '“How many at the same time?”: rooms for all meetings, platforms for all trains, the busiest moment.',
      idea: 'The number of open intervals changes only at a start or an end. So turn each interval into two events: +1 at its start and −1 at its end. Walk through them in order of time. The running count is what is open now, and its highest value is the answer.',
      ex: '[1, 9], [2, 4], [5, 7]: events 1:+1, 2:+1, 4:−1, 5:+1, 7:−1, 9:−1. Counts 1, 2, 1, 2, 1, 0. Rooms = 2.',
      tpl: 'minRooms',
      cx: 'O(n log n) time to sort 2n events, O(n) space.',
      trap: 'Putting starts before ends at the same time. Meetings [1, 2] and [2, 3] then need 2 rooms, but one is enough. Process the end first, unless touching counts as overlap.',
      steps: [
        'For each [a, b], make two events: [a, +1] and [b, −1].',
        'Sort by time. At the same time, put −1 before +1.',
        'cur = 0, best = 0. For each event: add its +1 or −1 to cur.',
        'After each event, best = max(best, cur). Return best.',
        'If you need the largest open value and not the count (problem 218), keep the open intervals in a heap.',
      ],
      anim: 'rooms',
    },
    {
      n: 'Insert into a sorted list',
      cue: 'One new interval for a sorted list',
      when: 'The intervals are already sorted and do not overlap, and one new interval must go in.',
      idea: 'The sorted list falls into three parts: intervals that end before the new one starts, intervals that overlap it, and intervals that start after it ends. Only the middle part changes: it joins the new one into one bigger interval. One pass is enough, without sorting.',
      ex: 'Insert [5, 9] into [1, 3], [4, 6], [7, 8], [11, 12]: copy [1, 3]. [4, 6] and [7, 8] overlap the new one, so together they become [4, 9]. Copy [11, 12]. Result [1, 3], [4, 9], [11, 12].',
      cx: 'O(n) time: one pass. O(n) space for the new list.',
      trap: 'Copying with end ≤ new start. Insert [2, 5] into [1, 2]: the result is [1, 2], [2, 5], but they touch and must become [1, 5]. Use end < new start.',
      steps: [
        'i = 0. While the interval at i ends before the new start (<), copy it and go on.',
        'While the interval at i starts at or before the new end (≤): new = [smaller start, larger end], and go on.',
        'Push the new interval once, also when nothing overlapped.',
        'Copy the rest.',
        'Check i < n in every loop: the new one may belong at the very end.',
      ],
      anim: 'insertiv',
    },
    {
      n: 'Walk two interval lists together',
      cue: 'Two sorted lists: what do they share?',
      when: 'Two lists of intervals are each sorted, no two intervals of the same list overlap, and you need what the lists share.',
      idea: 'Keep one pointer in each list. The current two share the part from the larger start to the smaller end, if there is one. Then drop the interval that ends first. The next interval in the other list starts even later, so the dropped one cannot meet it.',
      ex: 'A = [1, 5], [8, 10] and B = [3, 9]. First: from 3 to 5, so [3, 5]. [1, 5] ends first, move in A. Next: from 8 to 9, so [8, 9]. B is used up. Result [3, 5], [8, 9].',
      cx: 'O(n + m) time: each step drops one interval. O(1) extra space besides the answer.',
      trap: 'Dropping the interval that ends later. With [1, 10] against [2, 3], [4, 5], you drop [1, 10] after the first overlap and lose [4, 5].',
      steps: [
        'i = 0 in the first list, j = 0 in the second.',
        'While both lists have intervals: lo = the larger start, hi = the smaller end.',
        'If lo ≤ hi, record [lo, hi]. With equal numbers they share one point.',
        'Move the pointer of the interval that ends first. If both end together, move either one.',
      ],
    },
    {
      n: 'Sort the queries, keep a heap',
      cue: 'Many points: the smallest interval around each',
      when: 'Many queries each ask for the best interval that covers one point.',
      idea: 'Answer the queries from small to large. Then intervals only need to come in once, when they have started. A heap keeps the smallest one on top. If the top ended before this query, it is too late for all later queries too, so remove it for good.',
      ex: 'Intervals [1, 5], [2, 4], [3, 9], queries 6 and 2. Query 2 first: [1, 5] and [2, 4] have started, sizes 5 and 3. Answer 3. Query 6: add [3, 9], size 7. The other two ended, remove them. Answer 7. Output [7, 3].',
      cx: 'O(n log n + q log q) time for n intervals and q queries: two sorts, and each interval enters and leaves the heap once. O(n + q) space.',
      trap: 'Giving the answers in sorted order of the queries. The example would return [3, 7], not [7, 3]. Keep the original index of each query.',
      steps: [
        'Sort the intervals by start. Sort the queries by value, each with its original index.',
        'For each query q: push [size, end] for every interval with start ≤ q that is not in yet. size = end − start + 1.',
        'While the top has end < q, pop it.',
        'If the heap has a top, its size is the answer. Else the answer is −1.',
        'Store it at the original index of the query.',
      ],
    },
  ],
  traps: [
    'sort() without a function compares as text, so [10, 12] comes before [9, 10]. Write sort((a, b) => a[0] - b[0])',
    'sort changes the array of the caller. If that array must stay as it is, sort a copy: iv.slice().sort(…)',
    'slice copies only the outer list. After last[1] = 9 the given interval has changed too. So save a new pair: out.push([a, b])',
    'Two rules in one sort: (a, b) => a[0] - b[0] || a[1] - b[1]. The second rule counts only when the first gives 0',
  ],
  which: {
    start: { q: 'What do you have to return?', o: [
      ['The joined ranges, whether any two clash, or which ones lie inside others', { s: 0 }],
      ['A sorted list after one new interval was added', { s: 3 }],
      ['How many can stay without overlap, how few must go, or how few points hit them all', { s: 1 }],
      ['How many are open at the same time, how many rooms are needed, or an outline of buildings', { s: 2 }],
      ['What two sorted lists have in common', { s: 4 }],
      ['For each of many points, the best interval that contains it', { s: 5 }],
      ['The largest total value, when each interval has its own value', { t: 'dp', s: 9, why: 'The interval that ends first may be worth very little.' }],
    ] },
  },
  quiz: [
    { q: 'Ranges that touch must be joined. The list is sorted by start. When does [a, b] join the last saved range?', right: 'When a ≤ the last saved end', wrong: ['When a < the last saved end', 'When b ≤ the last saved end', 'When a ≤ the end of the interval before it in the list'], e: 'With <, the ranges [1, 2] and [2, 3] would stay apart. The interval just before may be short and lie inside a longer one. Only the saved range knows how far you have come.' },
    { q: 'Sorted by start, a new interval begins after the last saved range. Why is that range finished?', right: 'No later interval starts further left', wrong: ['No later interval ends further left', 'Each interval can be joined only once', 'All later intervals are shorter'], e: 'A later interval would have to start inside the saved range to join it. After the sort, all later starts lie behind the gap.' },
    { q: 'You want to keep as many intervals as possible, without overlap. Which one is safe to keep first?', right: 'The one that ends first', wrong: ['The shortest one', 'The one that starts first', 'The one that overlaps the fewest others'], e: 'It leaves the most room. The shortest can be wrong: in [1, 5], [4, 7], [6, 10] the short [4, 7] blocks the two others.' },
    { q: 'What does this code return for [[1, 9], [2, 3], [4, 5]]?', code: ['iv.sort((a, b) => a[0] - b[0]);', 'let end = -Infinity, keep = 0;', 'for (const [a, b] of iv)', '  if (a >= end) { keep++; end = b; }', 'return keep;'], right: '1', wrong: ['2', '3', '0'], e: 'It sorts by start, so it keeps [1, 9] and skips the two short ones. Sorted by end, a[1] - b[1], it returns 2.' },
    { q: 'Can one person attend all meetings? You sort by start. Why is it enough to compare neighbours?', right: 'If no neighbours clash, all earlier meetings are over', wrong: ['Only neighbours can overlap', 'After the sort the ends are in order too', 'A long meeting always stands at the end'], e: 'In [1, 10], [2, 3], [4, 5] the first and the last overlap and are not neighbours. But then two neighbours clash as well, and one clash is enough for “no”.' },
    { q: 'How many rooms do the meetings need? Why is it not enough to compare neighbours here?', right: 'An older, longer meeting may still run', wrong: ['Two meetings may start at the same time', 'The meetings are not sorted by end', 'The first meeting has no neighbour'], e: 'In [1, 9], [2, 3], [4, 8], [5, 6] three meetings run between 5 and 6. A look at the neighbour alone forgets [1, 9].' },
    { q: 'One meeting ends at 10 and another starts at 10. They may share a room. Which event do you count first?', right: 'The end', wrong: ['The start', 'Either one', 'The one from the longer meeting'], e: 'With the start first, the count goes up for a moment, and the highest count would be one too large.' },
    { q: 'One new interval goes into a sorted list of n intervals without overlaps. What does the best way cost?', right: 'O(n), one walk', wrong: ['O(n log n), for the sort', 'O(log n), with binary search', 'O(n²), for all pairs'], e: 'The list is sorted already. Binary search finds the place faster, but the new list still has to be written, and that takes n steps.' },
    { q: 'Two sorted lists: you have saved what [1, 9] and [2, 3] share. Which one do you drop?', right: '[2, 3], because it ends first', wrong: ['[1, 9], because it starts first', '[1, 9], because it is longer', 'Both, because their shared part is saved'], e: 'Everything that follows in the first list starts after 9, so [2, 3] is finished. But [1, 9] can still meet the next interval of the second list.' },
    { q: 'Each job has a time range and a payment. You want the most money without overlap. Does “ends first” still work?', right: 'No, a job that ends later may pay much more', wrong: ['Yes, it always leaves the most room', 'Yes, if you sort equal ends by payment', 'No, here you must sort by start and join'], e: 'Take [1, 3] for 1 and [2, 4] for 9. “Ends first” takes the 1. When values differ, use dynamic programming, as in problem 1235.' },
  ],
});
