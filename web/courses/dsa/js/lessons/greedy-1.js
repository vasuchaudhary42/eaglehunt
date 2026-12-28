// Full lessons for js/problems/greedy-1.js. The rules are in section 3d of the dsa-course skill.
(() => {
// marks({ 1: 'hit', 2: 'out' }) gives a cls function for one row; upTo(n, c) colours the places 0 to n.
const marks = m => i => m[i] || '';
const upTo = (n, more = {}) => i => more[i] || (i <= n ? 'sel' : '');
const at = (n, i, c = 'p1') => ({ n, i, c });
const cell = x => (Array.isArray(x) ? { v: x[0], c: x[1] } : { v: x, c: '' });
const table = (label, ch, rh, rows) => G(label, rows.map(r => r.map(cell)), { ch, rh });
const sortSteps = n => n * Math.ceil(Math.log2(n));

// 455: children and cookies in sorted order, and a plan as a table (one column per child).
const kids = (i, cls = {}) => A('g, greed of the children, sorted', [2, 3, 5], { cls: marks(cls), ptrs: i < 3 ? [at('i', i)] : [] });
const cookies = (cls, j) => A('s, sizes of the cookies, sorted', [1, 3, 6], { cls: marks(cls), ptrs: [at('size', j, 'p2')] });
const plan = (label, rh, rows) => table(label, ['greed 2', 'greed 3', 'greed 5'], rh, rows);

DSA.lesson(455, {
  call: (f, d) => f(d.g, d.s),
  hand: {
    ask: 'The first list holds the greed of four children, the second the sizes of five cookies. How many children can be happy?',
    why: 'Greed 2 gets the 2, greed 3 gets a 4, greed 5 gets the 6. For greed 7 every cookie is too small. So 3.',
    wrong: [
      [4, 'There are enough cookies for four children, but the size counts too. Even the largest cookie, 6, is too small for greed 7.'],
      [0, 'This compares each child with the cookie at the same place in the list. But you decide who gets which cookie.'],
    ],
  },
  ideas: [
    {
      name: 'First cookie that fits', cx: ['O(g × s)', 'O(s)'],
      say: 'Go through the children. Give each one the first free cookie that is big enough.',
      code: ['function findContentChildren(g, s) {', '  const used = new Set();', '  for (const greed of g) {', '    const j = s.findIndex((size, k) => !used.has(k) && size >= greed);', '    if (j >= 0) used.add(j);', '  }', '  return used.size;', '}'],
      fails: { d: { g: [2, 5], s: [6, 2] }, why: 'The child with greed 2 takes the 6, because it comes first. Now only the 2 is left, and the child with greed 5 gets nothing. The 2 was enough for the first child.' },
      learn: 'A big cookie on a child who wants little is a waste. Take the smallest cookie that fits.',
    },
    {
      name: 'Smallest that fits', cx: ['O(g × s)', 'O(s)'],
      say: 'For each child, look at all free cookies and take the smallest one that is big enough.',
      code: ['function findContentChildren(g, s) {', '  const used = new Set();', '  for (const greed of g) {', '    let best = -1;', '    for (let j = 0; j < s.length; j++)', '      if (!used.has(j) && s[j] >= greed && (best < 0 || s[j] < s[best])) best = j;', '    if (best >= 0) used.add(best);', '  }', '  return used.size;', '}'],
      slow: { steps: n => n * n, why: 'Every child looks at all cookies again, also at those that were too small for a child before.' },
      learn: 'If both lists are sorted, the smallest cookie that fits is the next one in the row. No search is needed.',
    },
  ],
  best: { name: 'Sort both lists', cx: ['O(g log g + s log s)', 'O(1)'], steps: n => 2 * sortSteps(n) },
  sizes: { of: 'children and cookies', n: [10, 1000, 30000] },
  see: () => [
    { ask: { q: 'Both lists are sorted. The first cookie has size 1, and the least greedy child wants 2. What do we do with this cookie?', right: 'Drop it, it fits nobody', wrong: ['Keep it, a later child may take it', 'Drop the child, it gets nothing'], show: [kids(0, { 0: 'on' }), cookies({ 0: 'on' }, 0)] },
      note: 'These two lists are new and shorter, because they show the hard case. The other children want even more than 2, so the 1 is useless. The child stays and waits. i is the place of this child.', panels: [kids(0, { 0: 'on' }), cookies({ 0: 'out', 1: 'on' }, 1)] },
    { note: 'The next cookie, 3, fits greed 2, so our rule gives it to that child. Is this safe? We cannot look at every plan. So we take any other plan and try to change it into ours. Here is the plan of a friend, and it does not begin like ours.', panels: [plan('the plan of the friend: 2 happy', ['cookie'], [[['6', 'on'], ['3', 'hit'], ['none', 'out']]])] },
    { ask: { q: 'We put our choice into the plan of the friend: greed 2 now gets the 3. What happens to the child with greed 3?', right: 'It takes the 6 that is free now', wrong: ['It goes home with nothing', 'It must share the 3'] },
      note: 'The two children swap cookies, and this always works. We chose the smallest cookie that fits greed 2, so its old cookie cannot be smaller than the 3. The 3 was enough for greed 3, so the old one is enough too. And if nobody had the 3, greed 2 would just take it. No other child would notice.', panels: [plan('two children swap', ['before', 'after'], [['6', '3', ['none', 'out']], [['3', 'on'], ['6', 'on'], ['none', 'out']]])] },
    { ask: { q: 'Another friend gives nothing to greed 2. Greed 3 gets the 3 and greed 5 gets the 6. We give the 3 to greed 2 instead. How many are happy now?', right: 'Still 2', wrong: ['Only 1', 'All 3'] },
      note: 'Greed 2 is happy now and greed 3 is not. One for one, so the count stays the same. There is no third case: in the other plan, greed 2 has a cookie or it has none. So every plan can be changed to begin with our choice, and the count never falls.', panels: [plan('one child replaces another', ['before', 'after'], [[['none', 'out'], '3', '6'], [['3', 'on'], ['none', 'bad'], '6']])] },
    { ask: { q: 'The first child is settled, so i moves to 1. The next cookie is 6. Who gets it by our rule?', right: 'Greed 3, the least greedy one left', wrong: ['Greed 5, because it needs a big one', 'Greed 2, it can use a bigger one'] },
      note: 'Greed 2 and the 3 are settled. What is left is the same question with shorter lists, so the same two cases prove the next choice. Now i = 2: two children are happy, and no cookie is left.', panels: [kids(2, { 0: 'hit', 1: 'hit' }), cookies({ 0: 'out', 1: 'hit', 2: 'hit' }, 2)] },
    { ask: { q: 'We change the plan of the second friend, one choice at a time, until it is our plan. Say it was the best plan of all. How good is our plan?', right: 'It makes just as many children happy', wrong: ['It can be one child worse', 'It makes more children happy'] },
      note: 'Each step puts in one of our choices, and the count stays at 2. We can do this with any plan, also with the best one. So no plan beats ours. Remember this thought for all greedy problems: change any other plan into yours, step by step, and show that nothing gets worse.', panels: [plan('from the plan of the friend to ours', ['friend', 'step 1', 'ours'], [[['none', 'out'], '3', '6'], [['3', 'on'], ['none', 'out'], '6'], [['3', 'hit'], ['6', 'on'], ['none', 'out']]])] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 2], what: 'Put the children and the cookies in order, smallest first.', why: 'Then one comparison speaks for all children behind this one.' },
    { name: 'Next child', lines: [3, 3], what: 'i is the place of the least greedy child who has no cookie yet.', why: 'All children before i are happy, so i is also the count.' },
    { name: 'Offer each cookie', lines: [4, 5], what: 'If the cookie is big enough for child i, go on to the next child.', why: 'If it is too small, only the loop moves on. The cookie is dropped and the child waits for a bigger one.' },
    { name: 'Answer', lines: [6, 6], what: 'Return i.', why: 'i moved once for each happy child.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which order do the lists need?', wrong: ['s.sort((a, b) => a - b);', 'g.sort((a, b) => b - a); s.sort((a, b) => b - a);'], why: ['The children are not sorted. A greedy child at the front then blocks all children behind it.', 'The greediest child stands first. If no cookie fits it, i never moves, and nobody gets a cookie.'] },
      { line: 5, q: 'When is child i happy with this cookie?', wrong: ['if (i < g.length && size > g[i]) i++;', 'if (i < g.length && s[i] >= g[i]) i++;'], why: ['A cookie of exactly the wanted size is enough. With > it is dropped.', 'This looks at the cookie at place i, not at the current one. If that cookie is too small, the child waits forever.'] },
    ],
  },
  say: [
    'I sort the children by greed and the cookies by size.',
    'The smallest cookie that fits the least greedy child goes to that child. If it fits nobody, I drop it.',
    'This is safe. I can change any other plan into mine, one choice at a time, and the number of happy children never falls. So no plan is better.',
    'After the two sorts it is one walk over the cookies. So the sorts decide the time, and I need one index.',
  ],
});

// 122: the prices as bars with the change of each day below. Place 0 has no day before it.
const P = [2, 3, 6, 1, 5, 4], CH_ = ['', '+1', '+3', '−5', '+4', '−1'];
const prices = (cls = {}, ptrs = []) => B('prices', P, { cls: marks(cls), ptrs });
const change = (label, cls) => A(label, CH_, { cls: marks(cls) });

DSA.lesson(122, {
  hand: {
    ask: 'You may trade as often as you like, but hold only one share at a time. What is the largest total profit?',
    why: 'Buy at 2 and sell at 6, then buy at 1 and sell at 5. Each trade earns 4, together 8.',
    wrong: [
      [4, 'This is the best single trade. After the sale at 6 you may buy again, at 1.'],
      [11, 'This also buys at 3 while it still holds the share from 2. Only one share at a time is allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Buy low, sell high', cx: ['O(n)', 'O(1)'],
      say: 'Remember the lowest price so far. For each day, see what a sale today would earn, and keep the best.',
      code: ['function maxProfit(prices) {', '  let low = prices[0], best = 0;', '  for (const p of prices) {', '    low = Math.min(low, p);', '    best = Math.max(best, p - low);', '  }', '  return best;', '}'],
      fails: { d: { prices: [2, 3, 6, 1, 5, 4] }, why: 'This finds one trade, from 2 to 6. The climb from 1 to 5 is lost, although it comes later and does not disturb the first trade.' },
      learn: 'One trade is not enough. We must choose several, and they may not overlap.',
    },
    {
      name: 'Try every pair of days', cx: ['O(n²)', 'O(n)'],
      say: 'Let best[d] be the largest profit up to day d. For each day to sell, try every earlier day to buy.',
      code: ['function maxProfit(prices) {', '  const best = Array(prices.length).fill(0);', '  for (let sell = 1; sell < prices.length; sell++) {', '    best[sell] = best[sell - 1];', '    for (let buy = 0; buy < sell; buy++)', '      best[sell] = Math.max(best[sell], best[buy] + prices[sell] - prices[buy]);', '  }', '  return best[prices.length - 1];', '}'],
      slow: { steps: n => n * n / 2, why: 'It tests all pairs of a buying day and a selling day. With 30,000 days that is 450 million pairs.' },
      learn: 'Whole trades are too many to compare. So ask a smaller question: what does one single day add to a trade?',
    },
  ],
  best: { name: 'Take every rise', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'days', n: [10, 1000, 30000] },
  see: () => [
    { note: 'Below each price stands its change from the day before. The trade from 2 to 6 earns 4. The changes on the way are +1 and +3, and they also make 4. The price 3 in the middle does not matter.', panels: [prices({ 0: 'on', 1: 'sel', 2: 'on' }), change('change from the day before', { 1: 'sel', 2: 'sel' })] },
    { ask: { q: 'A friend buys at 2 on day 0 and sells at 5 on day 4. Which changes does this trade collect?', right: '+1, +3, −5 and +4', wrong: ['+1, +3 and +4', 'Only +4, the last one'] },
      note: 'You hold the share all the time, so you collect every change, the falls too: 1 + 3 − 5 + 4 = 3. That is the same as 5 − 2. A trade is nothing more than a row of days on which you hold.', panels: [prices({ 0: 'on', 1: 'sel', 2: 'sel', 3: 'sel', 4: 'on' }), change('the friend collects 3', { 1: 'sel', 2: 'sel', 3: 'bad', 4: 'sel' })] },
    { ask: { q: 'We want to leave out the −5 and keep all the rest. What must the friend do?', right: 'Sell at 6 and buy again at 1', wrong: ['Buy at 1 and drop the first climb', 'It cannot be done in one plan'] },
      note: 'One long trade becomes two, and the profit grows from 3 to 8. In the same way every plan can drop a fall or add a rise. The other days stay as they were, so it never gets worse.', panels: [prices({ 0: 'on', 1: 'sel', 2: 'on', 3: 'on', 4: 'on' }), change('without the fall: 8', { 1: 'hit', 2: 'hit', 3: 'out', 4: 'hit' })] },
    { ask: { q: 'Why can no other plan earn more than 8 with these prices?', right: 'It would need a rise that we do not have', wrong: ['It would need more than two trades', 'It would have to buy below 1, the lowest price'] },
      note: 'Every plan is a sum of some changes. The rises are +1, +3 and +4, and we have them all. The other changes only take money away. So the answer is the sum of all rises.', panels: [change('all rises are taken', { 1: 'hit', 2: 'hit', 3: 'out', 4: 'hit', 5: 'out' })] },
    { note: 'So the code needs no buying day and no selling day. For each day i it compares prices[i] with the day before and adds only a rise. On day 4 it adds 4, and profit goes from 4 to 8.', panels: [prices({ 3: 'sel', 4: 'on' }, [at('i', 4)]), A('profit after each day', [0, 1, 4, 4, 8, 8], { cls: marks({ 4: 'on', 5: 'out' }) })] },
  ],
  parts: [
    { name: 'Start on day 1', lines: [2, 3], what: 'Begin with profit 0 and walk from the second day on.', why: 'Day 0 has no day before it, so it has no change.' },
    { name: 'Take a rise', lines: [4, 5], what: 'If today is higher than yesterday, add the difference.', why: 'A fall is a day on which we do not hold. Leaving it out needs no code.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the sum.', why: 'If the price only falls, nothing was added and the answer is 0.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'On which days do we want to hold the share?', wrong: ['if (prices[i] > prices[0])', 'if (prices[i + 1] > prices[i])'], why: ['After a fall the price can still be above day 0. Then the loss of that day is added.', 'This asks if tomorrow is higher, but the next line adds the change from yesterday to today. The two belong to different days.'] },
      { line: 5, q: 'What does such a day add?', wrong: ['profit = Math.max(profit, prices[i] - prices[i - 1]);', 'profit += prices[i];'], why: ['This keeps only the largest rise of one day. We want all of them.', 'This is the money of the sale only. The price you paid must be taken away.'] },
    ],
  },
  say: [
    'The profit of a trade is the sum of the daily changes while I hold the share.',
    'So a plan is only a yes or no for each day. One day does not limit another, because I may sell and buy again on the same day.',
    'The best plan holds on every rise and on no fall. So I add each positive difference to the day before.',
    'That is one walk, O(n) time and O(1) space.',
  ],
});

// 55: the block of indexes that can be entered.
const J1 = [2, 0, 3, 0, 1, 0], J2 = [2, 1, 0, 3, 1];
const block = (label, a, reach, i, cls = {}) => A(label, a, { cls: upTo(reach, cls), ptrs: [at('i', i), at('reach', reach, 'p2')] });

DSA.lesson(55, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Each value is the longest jump you may take from its index. Can you get from index 0 to the last index?',
    why: 'Yes. Jump 2 steps to index 2. There the value is 3, and 3 steps lead to index 5, the last one.',
    wrong: [[false, 'The zeroes look like walls. But a 0 stops you only if you land on it, and you may jump over it.']],
  },
  ideas: [
    {
      name: 'Always jump far', cx: ['O(n)', 'O(1)'],
      say: 'The end is on the right, so take the longest jump each time. If you land on a 0 before the end, give up.',
      code: ['function canJump(a) {', '  let i = 0;', '  while (i < a.length - 1) {', '    if (a[i] === 0) return false;', '    i += a[i];', '  }', '  return true;', '}'],
      fails: { d: { a: [2, 2, 0, 1] }, why: 'The longest jump from index 0 lands on index 2, and the 0 there is a dead end. The shorter jump to index 1 was the good one: from there 2 steps lead to the end.' },
      learn: 'One path is not enough. We must keep every index that we could stand on.',
    },
    {
      name: 'Mark every index', cx: ['O(n²)', 'O(n)'],
      say: 'Keep a yes or no for each index. From each index with a yes, mark all indexes you can jump to.',
      code: ['function canJump(a) {', '  const can = Array(a.length).fill(false);', '  can[0] = true;', '  for (let i = 0; i < a.length; i++)', '    if (can[i])', '      for (let j = i + 1; j <= i + a[i] && j < a.length; j++) can[j] = true;', '  return can[a.length - 1];', '}'],
      slow: { steps: n => n * n / 2, why: 'With large values, each index marks almost all indexes behind it again.' },
      learn: 'Look at the marks while they grow. The yes values stand side by side. If that is always so, their right end is enough.',
    },
  ],
  best: { name: 'Remember the reach', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'indexes', n: [10, 1000, 10000] },
  see: () => [
    { note: 'Example 1. From index 0 you may land on 1 or 2. So the indexes 0 to 2 are open. We call the furthest open index reach. Now reach = 2.', panels: [block('open: 0 to 2', J1, 2, 0)] },
    { ask: { q: 'Now i = 1, and the value there is 0. What happens to reach?', right: 'It stays 2', wrong: ['It falls to 1', 'It no longer counts, we are stuck'] },
      note: 'Index 1 is a dead end, but nobody says we must stand on it. Index 2 is open as well. We follow no path, we only collect what is open. So reach never goes down.', panels: [block('a dead end inside the block', J1, 2, 1, { 1: 'on' })] },
    { ask: { q: 'Now i = 2 with the value 3. One jump can go straight to index 5. What about the indexes 3 and 4?', right: 'They are open too', wrong: ['They stay closed, the jump passes them', 'Only one of them is open'] },
      note: 'Swap the long jump for a shorter one, and you land on 3 or on 4. So every index that a jump passes is open. The open indexes never have a gap, and one number, reach, describes them all.', panels: [block('open: 0 to 5', J1, 5, 2, { 2: 'on', 3: 'hit', 4: 'hit', 5: 'hit' })] },
    { note: 'Example 2. After the indexes 0, 1 and 2, reach is still 2: 0 + 2, 1 + 1 and 2 + 0 are all 2. We have used every open index.', panels: [block('open: 0 to 2', J2, 2, 2)] },
    { ask: { q: 'The loop goes on to i = 3, where the value is 3. What does this 3 change?', right: 'Nothing, nobody can stand there', wrong: ['reach becomes 6, past the end', 'reach becomes 4, the last index'] },
      note: 'i is larger than reach, so index 3 is closed. Every jump from an open index ends at 2 or before. So all indexes from here on are closed, the last one too. The answer is false.', panels: [block('i is beyond reach', J2, 2, 3, { 3: 'bad', 4: 'out' })] },
  ],
  parts: [
    { name: 'Start', lines: [2, 2], what: 'Only index 0 is open, so reach is 0.', why: 'You stand there without any jump.' },
    { name: 'Is this index open?', lines: [3, 4], what: 'For each index, first ask if it lies beyond reach. If so, return false.', why: 'This must come before the value is used. The value of a closed index helps nobody.' },
    { name: 'Push reach', lines: [5, 5], what: 'The furthest landing from i is i + a[i]. Keep the larger of this and the old reach.', why: 'A short jump from i does not close what an earlier index has opened.' },
    { name: 'Answer', lines: [7, 7], what: 'Return true after the loop.', why: 'The loop also tested the last index, and it was open.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When are we stuck?', wrong: ['if (a[i] === 0) return false;', 'if (i >= reach) return false;'], why: ['A 0 can be jumped over, and a 0 on the last index does no harm.', 'An index equal to reach is still open. With >= even index 0 is refused at the start.'] },
      { line: 5, q: 'What does index i do to reach?', wrong: ['reach = i + a[i];', 'reach = Math.max(reach, a[i]);'], why: ['A small value makes reach fall, as if the earlier long jump did not exist.', 'a[i] is a number of steps, not an index. The steps start at i, so i must be added.'] },
    ],
  },
  say: [
    'Always taking the longest jump can end on a zero, so I do not follow one path.',
    'A shorter jump is always allowed. So the indexes I can stand on form one block from 0, without gaps, and I only keep its right end.',
    'I walk over the array. If i is beyond the reach, I return false. If not, I push the reach to i plus its value.',
    'Each index is read once: O(n) time and O(1) space.',
  ],
});

// 45: ranges of indexes, one range per number of jumps.
const K = [2, 4, 1, 1, 2, 1, 1];
const range = (label, cls, ptrs) => A(label, K, { cls: marks(cls), ptrs });
const path = (label, stops, c) => A(label, K, { cls: i => (stops.includes(i) ? c : '') });

DSA.lesson(45, {
  hand: {
    ask: 'Each value is the longest jump you may take from its index. What is the smallest number of jumps to the last index?',
    why: 'Go 0 → 1 → 5 → 6. With two jumps, index 5 is the furthest you can get, so 3 is the smallest number.',
    wrong: [
      [4, 'This takes the longest jump each time: 0 → 2 → 3 → 4 → 6. A shorter first jump, to index 1, saves one.'],
      [2, 'Two jumps lead to index 5, from 0 over 1. The last index is 6, one step further.'],
    ],
  },
  ideas: [
    {
      name: 'Always jump far', cx: ['O(n)', 'O(1)'],
      say: 'Few jumps means long jumps. So take the longest jump each time and count.',
      code: ['function jump(a) {', '  let i = 0, jumps = 0;', '  while (i < a.length - 1) {', '    i += a[i];', '    jumps++;', '  }', '  return jumps;', '}'],
      fails: { d: { a: [2, 4, 1, 1, 2, 1, 1] }, why: 'The first jump goes to index 2, where the value is only 1. Index 1 has a 4 and was passed. On other inputs it is even worse: in [2, 3, 0, 1, 4] it lands on the 0, adds 0 again and again, and runs forever.' },
      learn: 'The longest jump is not the best one. What counts is how far you can go after the landing.',
    },
    {
      name: 'Jumps for every index', cx: ['O(n²)', 'O(n)'],
      say: 'Let least[i] be the smallest number of jumps to index i. From each index, offer least[i] + 1 to all indexes it can jump to.',
      code: ['function jump(a) {', '  const n = a.length, least = Array(n).fill(Infinity);', '  least[0] = 0;', '  for (let i = 0; i < n; i++)', '    for (let j = i + 1; j <= i + a[i] && j < n; j++)', '      least[j] = Math.min(least[j], least[i] + 1);', '  return least[n - 1];', '}'],
      slow: { steps: n => n * Math.min(n, 1000), why: 'Each index offers a number to up to 1,000 others, and most of them already have a better one.' },
      learn: 'The finished list for example 1 is 0, 1, 1, 2, 2, 2, 3. Equal numbers stand together. The end of each group is enough.',
    },
  ],
  best: { name: 'Range by range', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'indexes', n: [10, 1000, 10000] },
  see: () => [
    { note: 'At the start i = 0. One jump lands on 1 or 2, so we count it: jumps = 1. The indexes 1 to 2 are the range of this jump, and end = 2 is its last index.', panels: [range('the range of jump 1', { 0: 'pre', 1: 'sel', 2: 'sel' }, [at('end', 2, 'p2')])] },
    { ask: { q: 'We have not chosen a landing yet, 1 or 2. What is the furthest index that two jumps can reach?', right: '5', wrong: ['3', '6'] },
      note: 'We ask both: 1 + 4 = 5 and 2 + 1 = 3. far keeps the larger one, 5. So far is the best end with one jump more. The two values 2 and 4 do not add up to 6, because a jump of 2 does not land on the 4.', panels: [range('far after asking 1 and 2', { 0: 'pre', 1: 'on', 2: 'sel', 5: 'hit' }, [at('end', 2, 'p2'), at('far', 5, 'p3')])] },
    { ask: { q: 'A friend goes 0 → 2 → 3. We move the first landing from 2 to 1. What else must change in this plan?', right: 'Nothing, 3 can be reached from 1 too', wrong: ['One more jump is needed, 1 is further from 3', 'The second jump must now go to 5'] },
      note: 'The rest of the plan stays as it was, and the number of jumps too. Index 1 reaches further than index 2, so every plan over 2 can go over 1. The swap never costs a jump.', panels: [path('the friend', [0, 2, 3], 'r2'), path('after the swap', [0, 1, 3], 'hit')] },
    { ask: { q: 'At i = 1 far became 5. The loop goes on from there. When may the code count the second jump and set end to far?', right: 'At index 2, when i is equal to end', wrong: ['At index 1, when far grows', 'At index 3, after the next landing'], show: [range('the range of jump 1', { 0: 'pre', 1: 'on', 2: 'sel' }, [at('i', 1), at('end', 2, 'p2'), at('far', 5, 'p3')])] },
      note: 'Before i reaches end, a later index of the range could still push far. At i = 2 all landings of jump 1 have been asked. So now jumps = 2 and end = 5. The new range is 3 to 5.', panels: [range('the range of jump 2', { 0: 'pre', 1: 'pre', 2: 'on', 3: 'sel', 4: 'sel', 5: 'sel' }, [at('i', 2), at('end', 5, 'p2')])] },
    { note: 'The indexes 3, 4 and 5 offer 4, 6 and 6, so far = 6. At i = 5 the range is used up: jumps = 3 and end = 6. The last index lies in this range.', panels: [range('the range of jump 3', { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'pre', 4: 'pre', 5: 'on', 6: 'hit' }, [at('i', 5), at('end', 6, 'p2')])] },
    { ask: { q: 'end is 6, the last index. What would the code do if the loop also ran for i = 6?', right: 'Count a fourth jump', wrong: ['Nothing, far cannot grow', 'Set jumps back to 2'] },
      note: 'i would be equal to end, so jumps would become 4. But we already stand on the last index. So the loop stops one index earlier. The list below shows the jumps for each index.', panels: [range('i stops at 5', { 6: 'hit' }, [at('i', 5), at('end', 6, 'p2')]), A('jumps for each index', [0, 1, 1, 2, 2, 2, 3], { cls: marks({ 1: 'sel', 2: 'sel', 3: 'r2', 4: 'r2', 5: 'r2', 6: 'hit' }) })] },
  ],
  parts: [
    { name: 'Three numbers', lines: [2, 2], what: 'jumps is the count, end the last index of the current range, far the best end with one jump more.', why: 'At the start the range is only index 0, so all three are 0.' },
    { name: 'Ask each landing', lines: [3, 4], what: 'Walk over the indexes and push far to the furthest landing seen.', why: 'No landing is chosen. Every index of the range gives its offer.' },
    { name: 'Range used up', lines: [5, 7], what: 'When i stands on end, count one jump and take far as the new end.', why: 'To go past end, one more jump is needed, whatever landing was used.' },
    { name: 'Answer', lines: [10, 10], what: 'Return the count.', why: 'The last index lies in the last range, and no smaller number of jumps reached it.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which indexes does the loop visit?', wrong: ['for (let i = 0; i < a.length; i++) {'], why: ['If a range ends exactly on the last index, one more jump is counted there. With one value the result is 1, not 0.'] },
      { line: 4, q: 'How is the best next end found?', wrong: ['far = i + a[i];', 'far = Math.max(far, end + a[end]);'], why: ['A later index with a small value overwrites the good offer of an earlier one.', 'Only the last index of the range is asked. That is the longest jump again.'] },
      { line: 5, q: 'When is one more jump counted?', wrong: ['if (far > end) {'], why: ['This counts as soon as any index can go past end. [3, 3, 0, 0] needs one jump, but index 1 would add a second one.'] },
      { line: 7, q: 'Where does the new range end?', wrong: ['end = i + a[i];'], why: ['This uses only the index i, the last one of the range. An earlier index may have reached further.'] },
    ],
  },
  say: [
    'The longest jump is not always best, so I do not choose a landing. I look at all landings of one jump together, as a range.',
    'While I walk over the range, I keep the furthest index that one more jump can reach.',
    'At the end of the range I must take one more jump. I count it, and the furthest index becomes the new end.',
    'I stop before the last index, so no extra jump is counted. It is O(n) time and O(1) space.',
  ],
});

// 134: the stations as columns.
const ST = ['0', '1', '2', '3', '4', '5'], GAIN = ['2', '−1', '−3', '4', '−2', '1'];
const road = (label, rh, rows) => table(label, ST, rh, rows);
const paint = (row, m) => row.map((v, i) => [v, m[i] || '']);

DSA.lesson(134, {
  call: (f, d) => f(d.g, d.c),
  hand: {
    ask: 'The first list is the gas at each station, the second the cost of the drive to the next one. From which station can you drive the whole circle?',
    why: 'From station 3 the tank holds 4, 2, 3, 5, 4 and 1 after the drives. It is never below 0.',
    wrong: [
      [0, 'From station 0 the first two drives work. At station 2 the tank holds 1 + 1 = 2, but the drive costs 4.'],
      [-1, 'This gives up when station 0 fails. A later station can still work, and station 3 does.'],
    ],
  },
  ideas: [
    {
      name: 'Start at the best gain', cx: ['O(n)', 'O(1)'],
      say: 'Start where gas minus cost is largest, so the tank is as full as possible. If all gas together is too little, return −1.',
      code: ['function canCompleteCircuit(gas, cost) {', '  let total = 0, start = 0;', '  for (let i = 0; i < gas.length; i++) {', '    total += gas[i] - cost[i];', '    if (gas[i] - cost[i] > gas[start] - cost[start]) start = i;', '  }', '  return total < 0 ? -1 : start;', '}'],
      fails: { d: { g: [5, 1, 4, 4, 1], c: [2, 5, 2, 2, 4] }, why: 'Station 0 gains 3, more than any other. But the next drive loses 4, so the car stops at once. Station 2 gains only 2, but the station after it gains 2 as well.' },
      learn: 'One good station says little. What counts is the sum of the gains along the way.',
    },
    {
      name: 'Try every start', cx: ['O(n²)', 'O(1)'],
      say: 'Take each station as the start and drive. If the tank falls below 0, try the next station.',
      code: ['function canCompleteCircuit(gas, cost) {', '  const n = gas.length;', '  for (let start = 0; start < n; start++) {', '    let tank = 0, k = 0;', '    for (; k < n; k++) {', '      const i = (start + k) % n;', '      tank += gas[i] - cost[i];', '      if (tank < 0) break;', '    }', '    if (k === n) return start;', '  }', '  return -1;', '}'],
      slow: { steps: n => n * n / 2, why: 'A drive can fail late. Then the next start drives almost the same road again.' },
      learn: 'A failed drive has already passed many stations. Maybe it tells us something about them too.',
    },
  ],
  best: { name: 'Skip what failed', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'stations', n: [10, 1000, 100000] },
  see: () => [
    { note: 'At each station only the gain counts: d = gas − cost. The tank is the sum of the gains since the start.', panels: [road('example 1', ['gas', 'cost', 'd'], [['4', '2', '1', '6', '1', '5'], ['2', '3', '4', '2', '3', '4'], paint(GAIN, { 0: 'hit', 1: 'bad', 2: 'bad', 3: 'hit', 4: 'bad', 5: 'hit' })])] },
    { note: 'We start at 0. After the drives the tank would hold 2, 1 and −2. So the car does not get past station 2. It passed station 1 on the way.', panels: [road('tank after each drive', ['d', 'from 0'], [GAIN, paint(['2', '1', '−2', '', '', ''], { 0: 'on', 1: 'on', 2: 'bad' })])] },
    { ask: { q: 'Now start at station 1 instead. How does the tank compare with the first drive?', right: 'It is 2 lower at every station', wrong: ['It is higher, because station 0 is left out', 'It is the same from station 1 on'] },
      note: 'The first car came to station 1 with 2 units in the tank. A car that starts there has 0. From here on both get the same gains, so the new car stays 2 behind. It fails too, at station 2 or before.', panels: [road('tank after each drive', ['d', 'from 0', 'from 1'], [GAIN, paint(['2', '1', '−2', '', '', ''], { 0: 'on', 1: 'on', 2: 'bad' }), paint(['', '−1', '−4', '', '', ''], { 1: 'bad', 2: 'bad' })])] },
    { ask: { q: 'A car starts somewhere, passes many stations and then fails. Which of the passed stations can still be a good start?', right: 'None of them', wrong: ['Those with a positive gain', 'The last one before the failure'] },
      note: 'The first car came to each of them with 0 or more, or it would have failed earlier. Even with this gas it failed at 2. A new car starts there with only 0, so it does no better. A failure at i rules out every station up to i. Now start = 3 and tank = 0.', panels: [road('0 to 2 are ruled out', ['d', 'from 0', 'from 1', 'from 2'], [paint(GAIN, { 0: 'out', 1: 'out', 2: 'out', 3: 'on' }), paint(['2', '1', '−2', '', '', ''], { 2: 'bad' }), paint(['', '−1', '−4', '', '', ''], { 1: 'bad', 2: 'bad' }), paint(['', '', '−3', '', '', ''], { 2: 'bad' })])] },
    { ask: { q: 'From station 3 the tank holds 4, 2 and 3, and the list ends. The car still has to drive at 0, 1 and 2. What is the lowest the tank gets there?', right: '1, after station 2', wrong: ['−2, as in the first drive', '−1, after station 1'] },
      note: 'The tank goes on with 5, 4 and 1. The first car fell below 0 only at the end of this part, so the end is the lowest point. There the circle is closed, and the tank holds the sum of all six gains: 1. So if this sum is 0 or more, no drive on the way fails.', panels: [road('once around from 3', ['d', 'tank'], [paint(GAIN, { 0: 'pre', 1: 'pre', 2: 'pre' }), paint(['5', '4', '1', '4', '2', '3'], { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'on', 4: 'on', 5: 'on' })])] },
    { ask: { q: 'A new circle with two stations. The gains are −1 and 0. The loop ends with start = 1 and tank = 0. What is the answer?', right: '−1, no start works', wrong: ['1, its tank never fell below 0', '0, the loop goes around to it'], show: [table('a circle with two stations', ['0', '1'], ['gas', 'cost', 'd'], [['1', '2'], ['2', '2'], ['−1', '0']])] },
      note: 'start only means "not ruled out yet". The whole circle loses 1, so nobody can finish it. For this we keep total, the sum of all gains, and never set it back. If total is 0 or more, start is right.', panels: [table('total = −1', ['0', '1'], ['gas', 'cost', 'd'], [['1', '2'], ['2', '2'], [['−1', 'bad'], ['0', 'on']]])] },
  ],
  parts: [
    { name: 'Three numbers', lines: [2, 2], what: 'total is the gain of the whole circle, tank the gain since start.', why: 'tank answers "does this start fail?". total answers "can any start work?".' },
    { name: 'Drive on', lines: [3, 5], what: 'Add the gain of station i to both sums.', why: 'Both sums need the same gain. They differ only when the tank is set back.' },
    { name: 'Failure', lines: [6, 6], what: 'If the tank is below 0, start again behind station i with an empty tank.', why: 'All stations from the old start to i are ruled out together, so we never go back.' },
    { name: 'Answer', lines: [8, 8], what: 'Return −1 if the circle loses gas, else the last start.', why: 'There can be several ruled out parts. Each loses gas and is lowest at its end. So the lowest point of all is the end of the last part. There the tank holds total.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we do with the gain d of this station?', wrong: ['total += d; tank = d;'], why: ['The tank forgets the gas that was left before. Then one bad station stops the car, even with a full tank.'] },
      { line: 6, q: 'What follows when the tank falls below 0?', wrong: ['if (tank < 0) { start = i; tank = 0; }', 'if (d < 0) { start = i + 1; tank = 0; }'], why: ['The car failed at station i, so i is ruled out as well.', 'A station that gives less than its drive costs is no failure. The gas left in the tank can pay for it.'] },
      { line: 8, q: 'When is start the answer?', wrong: ['return tank < 0 ? -1 : start;', 'return total <= 0 ? -1 : start;'], why: ['The tank was set back to 0 after each failure, so it is never below 0 here. Only total knows the whole circle.', 'A total of exactly 0 is enough. The car then comes back with an empty tank.'] },
    ],
  },
  say: [
    'Only gas minus cost counts. The tank is the sum of these gains since the start.',
    'If a car fails at station i, no station it passed can be the start. The car came there with zero or more, and a new start has zero.',
    'So after a failure I jump to i + 1 and set the tank back. No station is driven twice.',
    'If all gains together are below zero, the answer is −1. If not, the last start works, because its tank can pay for all the parts that failed before it.',
    'It is one walk: O(n) time and O(1) space.',
  ],
});

// 135: ratings as bars, needs as rows of a table.
const RT = [2, 5, 3, 1, 4, 6, 5], LEFT = [1, 2, 1, 1, 2, 3, 1], RIGHT = [1, 3, 2, 1, 1, 2, 1], BOTH = [1, 3, 2, 1, 2, 3, 1];
const rated = (label, cls = {}, ptrs = []) => B(label, RT, { cls: marks(cls), ptrs });
const needs = (label, rh, rows) => table(label, RT.map((_, i) => String(i)), rh, rows);

DSA.lesson(135, {
  call: (f, d) => f(d.r),
  hand: {
    ask: 'Each number is the rating of a child. Everyone gets a candy, and a higher rating than a neighbour means more candies than that neighbour. How few candies are enough?',
    why: 'Give 1, 2, 3, 1, 2, 1. That is 10. The two children with rating 5 are equal, so they may get 1 and 2.',
    wrong: [
      [9, 'This gives the last 5 only one candy. But it is rated higher than the 1 on its right, so it needs 2.'],
      [11, 'This gives both children with rating 5 the same number. Equal neighbours have no rule between them, so one of them may get less.'],
    ],
  },
  ideas: [
    {
      name: 'One walk', cx: ['O(n)', 'O(1)'],
      say: 'Walk from left to right. If the rating is higher than the one before, give one candy more. If not, start again with 1.',
      code: ['function candy(r) {', '  let last = 1, sum = 1;', '  for (let i = 1; i < r.length; i++) {', '    last = r[i] > r[i - 1] ? last + 1 : 1;', '    sum += last;', '  }', '  return sum;', '}'],
      fails: { d: { r: [3, 2, 1] }, why: 'Every child gets 1. But the first is rated above the second, and the second above the third. The counts must be 3, 2, 1, and the walk learns this too late.' },
      learn: 'The number of a child can depend on children further right, which the walk has not seen yet.',
    },
    {
      name: 'Repair until it fits', cx: ['O(n²)', 'O(n)'],
      say: 'Give everyone 1. Walk over the row again and again. Raise each child that breaks a rule, until a round changes nothing.',
      code: ['function candy(r) {', '  const c = new Array(r.length).fill(1);', '  let changed = true;', '  while (changed) {', '    changed = false;', '    for (let i = 0; i < r.length; i++)', '      for (const j of [i - 1, i + 1])', '        if (r[i] > r[j] && c[i] <= c[j]) { c[i] = c[j] + 1; changed = true; }', '  }', '  return c.reduce((a, b) => a + b, 0);', '}'],
      slow: { steps: n => n * n, why: 'In a long falling row, each round corrects the row only one child further to the left. So it needs as many rounds as there are children.' },
      learn: 'In a falling row the news comes from the right. A walk from the right would settle it in one round.',
    },
  ],
  best: { name: 'Two walks', cx: ['O(n)', 'O(n)'], steps: n => 3 * n },
  sizes: { of: 'children', n: [10, 1000, 20000] },
  see: () => [
    { ask: { q: 'A new row of ratings with two peaks. For now, only the left neighbour counts. How many candies does the child at index 5 need at least?', right: '3', wrong: ['2', '6'], show: [rated('ratings', { 5: 'on' })] },
      note: 'Index 3 gets 1, index 4 is higher and needs 2, index 5 is higher again and needs 3. Each child needs one more than the child before it on the climb. A walk from the left finds all these needs.', panels: [rated('ratings', { 3: 'sel', 4: 'sel', 5: 'on' }), needs('what the left neighbour asks for', ['left'], [paint(LEFT, { 3: 'sel', 4: 'sel', 5: 'on' })])] },
    { ask: { q: 'Now only the right neighbour counts. How many candies does the child at index 1 need?', right: '3', wrong: ['2', '1'] },
      note: 'From index 1 the ratings fall: 5, 3, 1. The lowest child gets 1, then 2, then 3. The count begins at the low end, on the right. So this walk must go from right to left.', panels: [rated('ratings', { 1: 'on', 2: 'sel', 3: 'sel' }), needs('what each neighbour asks for', ['left', 'right'], [LEFT, paint(RIGHT, { 1: 'on', 2: 'sel', 3: 'sel' })])] },
    { ask: { q: 'The child at index 1 needs 2 because of its left side and 3 because of its right side. How many does it get?', right: '3, the larger need', wrong: ['5, both needs together', '2, the left side came first'] },
      note: 'With 3 it has more than its left neighbour and more than its right one. With fewer than 3 the right rule breaks. So the larger need is enough, and nothing smaller is.', panels: [needs('index 1 gets the larger need', ['left', 'right', 'c'], [paint(LEFT, { 1: 'pre' }), paint(RIGHT, { 1: 'on' }), paint([1, 3, '', '', '', '', ''], { 1: 'hit', 0: '' })])] },
    { ask: { q: 'At index 5 the left side asks for 3 and the right side for 2. The second walk writes 2. What goes wrong?', right: 'It is no longer above index 4', wrong: ['It is no longer above index 6', 'Nothing, 2 is enough here'] },
      note: 'Index 4 has 2 candies and a lower rating, so 2 is not enough at index 5. The second walk may raise a count, but never lower it. That is why the code takes the maximum.', panels: [needs('if the second walk overwrites index 5', ['c'], [paint([1, 2, 1, 1, 2, 2, 1], { 4: 'on', 5: 'bad' })]), needs('with the maximum', ['c'], [paint(LEFT, { 4: 'on', 5: 'hit' })])] },
    { note: 'The whole row with the larger need for each child: 13 candies. A friend with fewer gives some child less than one of its two needs, and then a rule breaks. So no plan is cheaper.', panels: [rated('ratings'), needs('the larger need for each child', ['left', 'right', 'c'], [LEFT, RIGHT, paint(BOTH, { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit', 5: 'hit', 6: 'hit' })])] },
  ],
  parts: [
    { name: 'One for everyone', lines: [2, 2], what: 'c holds the candies of each child. All start with 1.', why: 'Nobody may get less, and a child above no neighbour needs no more.' },
    { name: 'Look left', lines: [3, 4], what: 'From left to right: a child above its left neighbour gets one more than it.', why: 'The left neighbour is already settled for this rule when we read it.' },
    { name: 'Look right', lines: [5, 6], what: 'From right to left: a child above its right neighbour needs one more than it. Keep the larger count.', why: 'A raise is safe for the right neighbour, because its rating is lower. The left neighbour is checked next.' },
    { name: 'Add up', lines: [7, 7], what: 'Return the sum of all counts.', why: 'The counts can still change in the second walk, so the sum comes last.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What does the left neighbour ask for?', wrong: ['if (r[i] >= r[i - 1]) c[i] = c[i - 1] + 1;', 'if (r[i] > r[i - 1]) c[i]++;'], why: ['Equal ratings have no rule. This gives candies that nobody asks for.', 'This always gives 2. The third child of a climb needs 3.'] },
      { line: 5, q: 'In which direction does the second walk go?', wrong: ['for (let i = 0; i < r.length - 1; i++)'], why: ['In a falling row this reads the right neighbour before its count is final. 3, 2, 1 would get 2, 2, 1.'] },
      { line: 6, q: 'What does the right neighbour ask for, and what stays?', wrong: ['if (r[i] > r[i + 1]) c[i] = c[i + 1] + 1;', 'if (r[i] > r[i + 1]) c[i] += c[i + 1];'], why: ['At the top of a long climb this can lower the count, and then the left rule breaks.', 'The two needs are not added. One number that is large enough for both sides will do.'] },
    ],
  },
  say: [
    'Each child has two rules, one for each side. I handle one side at a time.',
    'From left to right, a child above its left neighbour gets one more than it. From right to left, I do the same for the right neighbour.',
    'In the second walk I keep the maximum. The larger need satisfies both rules, and fewer candies would break one.',
    'That is O(n) time. I store one count per child, so it is O(n) space.',
  ],
});

// 1029: people as rows. Each row: price A, price B, and what changes when this person moves from B to A.
const people = (label, rows) => table(label, ['A', 'B', 'A − B'], rows.map(r => r[0]), rows.map(r => r.slice(1)));

DSA.lesson(1029, {
  hand: {
    ask: 'Each pair holds the flight prices of one person: city A, then city B. Half of the people must go to each city. What is the lowest total?',
    why: 'The second and third person fly to A for 3 + 8. The first and fourth fly to B for 2 + 3. Together 16.',
    wrong: [
      [13, 'This gives everyone the cheaper city: 2 + 3 + 5 + 3. But then three people are in B, and only two may go there.'],
      [17, 'This sends the two lowest A prices, 3 and 6, to A. Then the others pay 5 + 3 in B.'],
    ],
  },
  ideas: [
    {
      name: 'Lowest A price first', cx: ['O(n log n)', 'O(1)'],
      say: 'Sort by the price for A. The cheap half flies to A, the rest to B.',
      code: ['function twoCitySchedCost(costs) {', '  costs.sort((p, q) => p[0] - q[0]);', '  const n = costs.length / 2;', '  let total = 0;', '  for (let i = 0; i < costs.length; i++)', '    total += i < n ? costs[i][0] : costs[i][1];', '  return total;', '}'],
      fails: { d: { costs: [[6, 2], [3, 9], [8, 5], [10, 3]] }, why: 'The person with [6, 2] goes to A, because 6 is a low A price. But the same person could fly to B for only 2. The rule never looks at B.' },
      learn: 'A price alone says nothing. We must compare it with the price of the other city.',
    },
    {
      name: 'Cheaper city, then fix', cx: ['O(n log n)', 'O(n)'],
      say: 'Give everyone the cheaper city. If one city has too many people, move those for whom the move costs least.',
      code: ['function twoCitySchedCost(costs) {', '  const n = costs.length / 2, inA = [], inB = [];', '  let total = 0;', '  for (const p of costs) {', '    total += Math.min(p[0], p[1]);', '    (p[0] < p[1] ? inA : inB).push(p);', '  }', '  const full = inA.length > n ? inA : inB;', '  const moves = full.map(p => Math.abs(p[0] - p[1])).sort((x, y) => x - y);', '  for (let i = 0; i < full.length - n; i++) total += moves[i];', '  return total;', '}'],
      extra: 'It is right and just as fast. But it needs two lists and a repair step that must ask which city is too full.',
      learn: 'The price of a move is the difference of the two prices. Only this difference decides who goes where.',
    },
  ],
  best: { name: 'Sort by the difference', cx: ['O(n log n)', 'O(1)'] },
  see: () => [
    { note: 'Example 1. To compare plans we need a common start, so put everyone in B for a moment. That costs 2 + 9 + 5 + 3 = 19. But two people must go to A.', panels: [people('everyone in B: 19', [['P1', '6', ['2', 'sel'], ''], ['P2', '3', ['9', 'sel'], ''], ['P3', '8', ['5', 'sel'], ''], ['P4', '10', ['3', 'sel'], '']])] },
    { ask: { q: 'P1 moves from B to A. What happens to the total?', right: 'It grows by 4', wrong: ['It grows by 6', 'It falls by 2'] },
      note: 'P1 now pays 6 and no longer 2, so the move costs A − B = 4. For P2 the move costs 3 − 9 = −6: it saves money. The last column shows this number for everyone.', panels: [people('what a move to A costs', [['P1', '6', '2', ['4', 'on']], ['P2', '3', '9', ['−6', 'hit']], ['P3', '8', '5', ['3', 'pre']], ['P4', '10', '3', ['7', 'pre']]])] },
    { ask: { q: 'A friend moves P2 and P1 to A: 19 − 6 + 4 = 17. Now P1 and P3 swap their cities. What is the new total?', right: '16', wrong: ['19', '17'] },
      note: 'P1 goes back: minus 4. P3 goes to A: plus 3. So the total falls by 1, although 8 is a higher A price than 6. If someone in B has a smaller difference than someone in A, this swap always helps.', panels: [people('after the swap: 16', [['P1', '6', ['2', 'on'], '4'], ['P2', ['3', 'hit'], '9', '−6'], ['P3', ['8', 'on'], '5', '3'], ['P4', '10', ['3', 'hit'], '7']])] },
    { ask: { q: 'P3 pays 8 in A, and B would cost only 5. Why is A still right for P3?', right: 'A needs one more, and P3 costs least to move', wrong: ['8 is the lowest A price that is left', 'It is not right, P3 should fly to B'] },
      note: 'Every plan costs 19 plus the differences of the two people who go to A. So we want the two smallest: 19 − 6 + 3 = 16. Sorted by A − B, they are the first half of the list. The rest stays in B.', panels: [people('sorted by A − B, half and half', [['P2', ['3', 'hit'], '9', ['−6', 'sel']], ['P3', ['8', 'hit'], '5', ['3', 'sel']], ['P1', '6', ['2', 'hit'], ['4', 'pre']], ['P4', '10', ['3', 'hit'], ['7', 'pre']]])] },
  ],
  parts: [
    { name: 'Sort', lines: [2, 2], what: 'Order the people by price A minus price B, smallest first.', why: 'Those who save most by flying to A now stand at the front.' },
    { name: 'Half', lines: [3, 4], what: 'n is the number of people for each city.', why: 'The task fixes this number, so a cheap city cannot take more.' },
    { name: 'Add the prices', lines: [5, 6], what: 'The first n people pay their A price, the others their B price.', why: 'The order of the sort already decides who flies where. No more choices are left.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the total.', why: 'Only the price is asked, not the two groups.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Who should stand at the front?', wrong: ['costs.sort((p, q) => p[0] - q[0]);', 'costs.sort((p, q) => (q[0] - q[1]) - (p[0] - p[1]));'], why: ['A low A price does not help if the B price is even lower.', 'The sign is turned around. Now those who lose most in A are sent there.'] },
      { line: 6, q: 'What does person i pay?', wrong: ['total += Math.min(costs[i][0], costs[i][1]);', 'total += i < n ? costs[i][1] : costs[i][0];'], why: ['This gives everyone the cheaper city. One city may then get more than half.', 'The front of the list saves most in A, but here it is sent to B.'] },
    ],
  },
  say: [
    'I put everyone in city B first. Moving one person to A changes the total by the A price minus the B price.',
    'Half of the people must move, so I take those with the smallest difference.',
    'The proof is a swap. If someone in B has a smaller difference than someone in A, changing their cities lowers the total.',
    'So I sort by the difference, send the first half to A and add the prices. The sort costs O(n log n).',
  ],
});

// 846: the copies left of each card value.
const copies = (label, c, cls = {}) => table(label, ['1', '2', '3', '4', '5'], ['copies'], [paint(c.map(String), cls)]);

DSA.lesson(846, {
  hand: {
    ask: 'Put all cards into groups of 3, such as 4, 5, 6. Is it possible with these cards?',
    why: 'Yes. The groups are 1, 2, 3 and 2, 3, 4 and 6, 7, 8. Every card is used once.',
    wrong: [[false, 'In order, the cards are 1, 2, 2, 3, 3, 4, and that looks broken. But the second 2 can begin a group of its own.']],
  },
  ideas: [
    {
      name: 'Sort and cut', cx: ['O(n log n)', 'O(1)'],
      say: 'Sort the cards and cut the row into pieces of k cards. In each piece, every card must be one higher than the card before.',
      code: ['function isNStraightHand(hand, k) {', '  if (hand.length % k !== 0) return false;', '  hand.sort((a, b) => a - b);', '  for (let i = 0; i < hand.length; i++)', '    if (i % k !== 0 && hand[i] !== hand[i - 1] + 1) return false;', '  return true;', '}'],
      fails: { d: { hand: [1, 2, 3, 6, 2, 3, 4, 7, 8], k: 3 }, why: 'The first piece is 1, 2, 2, so the code says no. The two 2s stand side by side, but they belong to different groups.' },
      learn: 'Groups can overlap in the sorted row. So build one group at a time and take its cards out.',
    },
    {
      name: 'Take cards out', cx: ['O(n²)', 'O(1)'],
      say: 'Sort. Take the smallest card, then search for the next k − 1 numbers and take them out. Do this until no card is left.',
      code: ['function isNStraightHand(hand, k) {', '  hand.sort((a, b) => a - b);', '  while (hand.length) {', '    const start = hand.shift();', '    for (let c = start + 1; c < start + k; c++) {', '      const at = hand.indexOf(c);', '      if (at < 0) return false;', '      hand.splice(at, 1);', '    }', '  }', '  return true;', '}'],
      slow: { steps: n => n * n / 2, why: 'Each card that is taken out makes the array move all cards behind it.' },
      learn: 'We do not need the place of a card, only how many copies are left. And why is it right to begin with the smallest?',
    },
  ],
  best: { name: 'Count, smallest first', cx: ['O(n log n)', 'O(n)'], steps: sortSteps },
  sizes: { of: 'cards', n: [10, 1000, 10000] },
  see: () => [
    { note: 'A new hand for these pictures: 1, 1, 2, 2, 3, 3, 3, 4, 5, with k = 3. We only write down how many copies of each value we have.', panels: [copies('the hand as a count', [2, 2, 3, 1, 1])] },
    { ask: { q: 'We want to place one card with a 3. Which groups could it belong to?', right: '1-2-3, 2-3-4 or 3-4-5', wrong: ['Only 1-2-3', 'Only 3-4-5, a group starts with it'] },
      note: 'Three choices, so we would have to guess. Say a friend makes 2-3-4 first. Now there are two 1s but only one 2, and one of the 1s can never get a group. The guess was wrong.', panels: [copies('after the group 2-3-4', [2, 1, 2, 0, 1], { 0: 'bad', 1: 'bad' })] },
    { ask: { q: 'Back to the full hand. Which groups could a card with a 1 belong to?', right: 'Only 1-2-3', wrong: ['0-1-2 or 1-2-3', 'Any group with a free place'] },
      note: 'There is no 0, so nothing can stand before the 1. The smallest card must be the first of its group. This is no guess: every correct answer contains this group, so taking it can never hurt.', panels: [copies('the smallest has one place', [2, 2, 3, 1, 1], { 0: 'on', 1: 'sel', 2: 'sel' })] },
    { ask: { q: 'There are two cards with a 1. What does the second one force?', right: 'A second group 1-2-3', wrong: ['A group 1-1-2', 'Nothing, it can wait for a later group'] },
      note: 'Each copy of the smallest value begins its own group. So need = 2, and we take 2 copies of each of 1, 2 and 3 at once. If one of them had fewer than 2 copies, the answer would be false.', panels: [copies('two groups are gone', [0, 0, 1, 1, 1], { 0: 'out', 1: 'out', 2: 'on' })] },
    { ask: { q: 'The next value is 2, and it has 0 copies left. What should the code do?', right: 'Skip it and go on with 3', wrong: ['Return false, a 2 is missing', 'Start again from 1'] },
      note: 'All 2s already have their place. Now the smallest card left is 3, and it has nothing before it. So it must begin 3-4-5. No card is left, and the answer is true.', panels: [copies('every card has a group', [0, 0, 0, 0, 0], { 0: 'out', 1: 'out', 2: 'hit', 3: 'hit', 4: 'hit' })] },
  ],
  parts: [
    { name: 'Quick exit', lines: [2, 2], what: 'If the cards cannot be divided by k, return false.', why: 'Some cards would always be left over.' },
    { name: 'Count', lines: [3, 5], what: 'Count the copies of each value and sort the different values.', why: 'In this order, start is always the smallest value that may still have cards.' },
    { name: 'How many groups', lines: [6, 8], what: 'need is the number of copies left of start. Skip the value if it is 0.', why: 'Each copy must begin its own group, because all smaller cards are gone.' },
    { name: 'Take the groups', lines: [9, 11], what: 'For each of the k values, check that need copies are there and take them.', why: 'The groups are forced. If a card is missing, no other plan can help.' },
    { name: 'Answer', lines: [14, 14], what: 'Return true when all values are done.', why: 'Every copy was either taken by a smaller start or began a group itself.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'In which order do we go through the values?', wrong: ['const keys = [...count.keys()];'], why: ['A Map keeps the order of the hand. Then a middle card can come first, and it begins a group although a smaller card needs it.'] },
      { line: 7, q: 'How many groups begin at start?', wrong: ['const need = 1;'], why: ['With two copies of the smallest card, the second one gets no group. Or a value without copies is asked to begin one.'] },
      { line: 8, q: 'What if no copy of start is left?', wrong: ['if (need === 0) return false;'], why: ['Zero copies is good news: all of them are in groups already. In 1, 2, 3 this would fail at the 2.'] },
      { line: 10, q: 'When is a group impossible?', wrong: ['if (count.get(c) < need) return false;'], why: ['A value that is not in the hand gives undefined. Comparing undefined with a number is always false, so the missing card is not noticed.'] },
    ],
  },
  say: [
    'A middle card can belong to several groups. The smallest card cannot: it must be the first of its group.',
    'So I count the copies and go through the values from small to large.',
    'If the smallest value has three copies, three groups must begin there. I take three copies of each of the next values, or return false.',
    'The choice is forced at every step, so I never go back. The sort costs O(n log n), and the counts need O(n) space.',
  ],
});
})();
