// Full lessons for js/problems/tp-1.js. The model file for "the first idea is right but slow": see section 3d of the dsa-course skill.
(() => {
// 42: the bars, the water known so far, and the pointers.
const H = [3, 1, 0, 4, 0, 2, 1];
const lr = (l, r) => [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }];
const bars = (label, water, on, ptrs) => WB(label, H, water, { cls: i => (on.includes(i) ? 'on' : ''), ptrs });

DSA.lesson(42, {
  pic: d => [WB('the bars from the side', d.height, [])],
  hand: {
    ask: 'It rains on these bars. How many units of water stay?',
    why: 'Between 3 and 4 the water stands at height 3: 2 + 3 = 5 units. Between 4 and 2 it stands at height 2: 2 units. Together 7.',
    wrong: [
      [5, 'This counts only the dip between 3 and 4. The dip between 4 and 2 holds 2 more units.'],
      [14, 'This fills everything right of the 4 up to height 4. But the last bars are low, so that water runs off at the right end.'],
    ],
  },
  ideas: [
    {
      name: 'Look both ways', cx: ['O(n²)', 'O(1)'],
      say: 'Take one bar at a time. Walk left and right to find the highest bar on each side. The water reaches the lower of the two.',
      code: ['function trap(height) {', '  let water = 0;', '  for (let i = 0; i < height.length; i++) {', '    let left = 0, right = 0;', '    for (let j = 0; j <= i; j++) left = Math.max(left, height[j]);', '    for (let j = i; j < height.length; j++) right = Math.max(right, height[j]);', '    water += Math.min(left, right) - height[i];', '  }', '  return water;', '}'],
      slow: { steps: n => n * n, why: 'Every bar walks over the whole row again, and finds the same highest bars again and again.' },
      learn: 'Water on a bar = the lower of its two highest sides, minus the bar.',
    },
    {
      name: 'Store the highest', cx: ['O(n)', 'O(n)'],
      say: 'Find the highest bar to the left of every place in one walk, and to the right in a second walk. Keep both in arrays.',
      code: ['function trap(height) {', '  const n = height.length, left = Array(n).fill(0), right = Array(n).fill(0);', '  for (let i = 0; i < n; i++) left[i] = Math.max(i ? left[i - 1] : 0, height[i]);', '  for (let i = n - 1; i >= 0; i--) right[i] = Math.max(i < n - 1 ? right[i + 1] : 0, height[i]);', '  let water = 0;', '  for (let i = 0; i < n; i++) water += Math.min(left[i], right[i]) - height[i];', '  return water;', '}'],
      extra: 'It is right and fast. But it stores two numbers for each bar, and each of them is used only once.',
      learn: 'We never need both sides exactly. We only need to know the lower one.',
    },
  ],
  best: { name: 'Two pointers', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'bars', n: [10, 1000, 20000] },
  see: () => [
    { ask: { q: 'Look at the 0 at place 2. The highest bar on its left is 3, on its right 4. How high does the water stand?', right: '3, the lower side decides', wrong: ['4, the higher side decides', '7, both sides together'], show: [bars('look at place 2', [], [2])] },
      note: 'The water would run over the lower side, so it stands at height 3. The bar itself is 0 high, so it holds 3 units.', panels: [bars('water above one bar', [0, 0, 3], [2])] },
    { note: 'Now put one pointer at each end. We know only the bars at l and r. Everything between them is still unknown.', panels: [bars('l and r at the ends', [], [0, 6], lr(0, 6))] },
    { ask: { q: 'The bar at l is 3 high and the bar at r is 1 high. For which bar do we know that the other side is high enough?', right: 'The bar at r', wrong: ['The bar at l', 'None, the middle is unknown'] },
      note: 'On the left of r there is a bar of height 3 or more. So the right side is the lower one for r, whatever stands in the middle. The highest bar on the right is 1, so no water stays here.', panels: [bars('the lower end is settled first', [], [6], lr(0, 6))] },
    { note: 'r moves in. The bar 2 is the new highest from the right. Then comes the 0: the left side has at least 3, so the level is 2. It holds 2 units, and we have not even looked at the 4 yet.', panels: [bars('rightMax is 2', [0, 0, 0, 0, 2], [4], lr(0, 4))] },
    { ask: { q: 'r moves on and stands on the bar 4. l is still on the bar 3. Which side do we work on?', right: 'The left side, because 3 is lower', wrong: ['The right side, because r moved last', 'Both sides at the same time'] },
      note: 'The left end is the lower one now, so we settle the bar 3. leftMax becomes 3, and no water stands on this bar. Then l moves in, and r waits on the 4.', panels: [bars('leftMax is 3, l moves in', [0, 0, 0, 0, 2], [1], lr(1, 3))] },
    { note: 'The code compares the bars 1 and 4, but the water rises to leftMax = 3. Is the right side that high? Yes: l left the 3 only because r stood on a higher bar. The higher end always waits, so it is at least as high as every bar passed.', panels: [bars('the bar 1 gets 3 − 1 = 2 units', [0, 2, 0, 0, 2], [1], lr(1, 3))] },
    { note: 'The 0 is settled in the same way and gets 3 units. Then l meets r on the 4, and the loop ends. The total is 2 + 2 + 3 = 7.', panels: [bars('l and r meet', [0, 2, 3, 0, 2], [3], lr(3, 3))] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'One pointer at each end, and the highest bar passed so far on each side.', why: 'These two maximums replace the two arrays.' },
    { name: 'Choose the lower end', lines: [4, 5], what: 'Compare the two bars and work on the lower one.', why: 'The higher end has waited there, so it is as high as every bar passed. The lower side decides the water level.' },
    { name: 'Settle the left bar', lines: [6, 8], what: 'Raise leftMax first, then add leftMax minus the bar, then move in.', why: 'If the bar itself is the highest, the difference is 0 and never negative.' },
    { name: 'Settle the right bar', lines: [9, 12], what: 'The same three steps, seen from the other end.', why: 'The rule does not depend on the direction.' },
    { name: 'Answer', lines: [15, 15], what: 'Return the sum when the pointers meet.', why: 'They meet at a highest bar, and no water stands on it.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'When do we work on the left side?', wrong: ['if (height[l] > height[r]) {', 'if (leftMax > rightMax) {'], why: ['The higher end is not safe: the other side may be the lower one.', 'leftMax starts at 0 and only grows on the left side. This test is never true, so the left side never gets its turn.'] },
      { line: 7, q: 'How much water stands on the left bar?', wrong: ['water += rightMax - height[l];', 'water += leftMax;'], why: ['rightMax knows only the bars that r has left, not the higher bar at r. On the left side, leftMax sets the level.', 'The bar takes space too. Its own height must be taken away.'] },
      { line: 8, q: 'Which pointer moves after that?', wrong: ['r--;'], why: ['The left bar is settled, so l must move. If r moves, a bar is skipped.'] },
    ],
  },
  say: [
    'Water on a bar is the lower of its highest left bar and its highest right bar, minus its own height.',
    'Looking both ways for every bar is O(n²). Two arrays of maximums make it O(n), with O(n) space.',
    'I only need the lower side. If the left end is lower, leftMax is enough, because the higher end is as high as every bar passed.',
    'So two pointers move in from the ends. Each round settles one bar: O(n) time and O(1) space.',
  ],
});
})();
