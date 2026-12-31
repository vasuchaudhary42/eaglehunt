// Full lessons for js/problems/stack-2.js: values that wait on a sorted stack, and a calculator for postfix.
(() => {
// The stack as "index: value", bottom first.
const stack = (label, vals, ids) => L(label, ids.map(i => `${i}: ${vals[i]}`), 'stack');
// Colours by index: { hit: [1, 2], on: [3] }. The first class that names the index wins.
const by = o => i => Object.keys(o).find(k => o[k].includes(i)) || '';
const at = (n, i) => ({ n, i, c: n === 'i' ? 'p1' : n === 'left' ? 'p3' : 'p2' });

// ---------- 739 ----------
const T = [73, 74, 75, 71, 69, 72, 76, 73];
const temps = (label, c, i) => A(label, T, { cls: by(c), ptrs: [at('i', i)] });
const wait = ids => stack('st, days still waiting (day: temperature)', T, ids);
const days = (vals, now = []) => A('days, the answers', vals, { cls: by({ hit: now }) });

DSA.lesson(739, {
  hand: {
    ask: 'For each day, how many days must it wait until the first warmer day?',
    why: 'Day 2 has 75. Days 3, 4 and 5 are not warmer, and day 6 with 76 is: 6 − 2 = 4. The last two days never see a warmer day, so they get 0.',
    wrong: [
      [[6, 5, 4, 3, 2, 1, 0, 0], 'This waits for the warmest later day, the 76. The task asks for the first warmer day.'],
      [[0, 0, 3, 1, 0, 0, 0, 0], 'This counts only the days in between. If the very next day is warmer, the answer is 1.'],
      [[74, 75, 76, 72, 72, 76, 0, 0], 'This gives the warmer temperature. The task asks for the number of days.'],
    ],
  },
  ideas: [
    {
      name: 'Look ahead', cx: ['O(n²)', 'O(1)'],
      say: 'Take one day at a time. Walk to the right until a warmer day comes, and write down the distance.',
      code: ['function dailyTemperatures(t) {', '  const days = new Array(t.length).fill(0);', '  for (let j = 0; j < t.length; j++) {', '    for (let i = j + 1; i < t.length; i++) {', '      if (t[i] > t[j]) { days[j] = i - j; break; }', '    }', '  }', '  return days;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'If all days are equally warm, no walk ever finds a warmer day. Each walk then goes to the end of the array.' },
      learn: 'One warm day can end the wait of many days. So let the new day look back and answer them.',
    },
    {
      name: 'A list of waiting days', cx: ['O(n²)', 'O(n)'],
      say: 'Keep a list of the days without an answer. Each new day checks the whole list and answers every colder day in it.',
      code: ['function dailyTemperatures(t) {', '  const days = new Array(t.length).fill(0);', '  let waiting = [];', '  for (let i = 0; i < t.length; i++) {', '    const still = [];', '    for (const j of waiting) {', '      if (t[j] < t[i]) days[j] = i - j;', '      else still.push(j);', '    }', '    still.push(i);', '    waiting = still;', '  }', '  return days;', '}'],
      slow: { steps: n => n * (n - 1) / 2, why: 'If it never gets warmer, the list only grows. Each new day then reads all of it and answers nobody.' },
      learn: 'The list is right, but reading all of it is a waste. Does it have an order that tells us where to look?',
    },
  ],
  best: { name: 'Sorted waiting list', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'days', n: [10, 1000, 100000] },
  see: () => [
    { note: 'Stop just before day 5. Days 0 and 1 have their answer already. Days 2, 3 and 4 still wait. Their numbers stand in a list called st, the oldest day first.', panels: [temps('day 5 is next', { sel: [2, 3, 4], pre: [0, 1] }, 5), wait([2, 3, 4]), days([1, 1, 0, 0, 0, 0, 0, 0])] },
    { ask: { q: 'From old to new, the waiting days have 75, 71, 69. Could a waiting list ever read 75, 69, 71?', right: 'No, the 71 ends the wait of the 69', wrong: ['Yes, if the days come in this order', 'No, the 75 ends the wait of both'] },
      note: 'When the 71 comes, the colder 69 before it gets its answer and leaves. So the temperatures in the list never go up from old to new. This order comes for free: we never sort.', panels: [A('this waiting list cannot exist', [75, 69, 71], { cls: by({ bad: [1], on: [2] }) })] },
    { ask: { q: 'Day 5 comes with 72. Which waiting day should it check first, so that it can stop as early as possible?', right: 'Day 4, the newest', wrong: ['Day 2, because it has waited longest', 'Day 3, because 71 is closest to 72'], show: [temps('day 5 is next', { sel: [2, 3, 4], pre: [0, 1] }, 5), wait([2, 3, 4])] },
      note: 'The coldest waiting day is always the newest one, at the end of the list. Here it is day 4 with 69. The 72 is warmer, so call this day j and write i − j = 5 − 4 = 1.', panels: [temps('72 answers the 69', { on: [5], hit: [4], sel: [2, 3], pre: [0, 1] }, 5), wait([2, 3, 4]), days([1, 1, 0, 0, 1, 0, 0, 0], [4])] },
    { ask: { q: 'Day 4 has its answer. May we throw it out of the list for ever?', right: 'Yes, nothing later can change or need it', wrong: ['No, a warmer day than 72 may still come', 'Yes, but only if day 3 leaves as well'] },
      note: 'The first warmer day stays the first, whatever comes later. And later days look only for days warmer than themselves that come after them. So day 4 is finished. Now day 3 is at the end: 71 is below 72, so it leaves too, with 5 − 3 = 2.', panels: [temps('72 answers the 71', { on: [5], hit: [3], sel: [2], out: [4], pre: [0, 1] }, 5), wait([2]), days([1, 1, 0, 2, 1, 0, 0, 0], [3])] },
    { ask: { q: 'Now the 75 is at the end, and 72 is not warmer. Suppose 50 more days waited in front of the 75. How many must day 5 check?', right: 'None', wrong: ['All 50', 'Only the oldest one'] },
      note: 'All days in front are at least as warm as the 75, so 72 cannot answer them. We stop, and day 5 joins the end. The list reads 75, 72, so the order is still right. We add and remove only at the end: that is a stack.', panels: [temps('day 5 starts to wait', { on: [5], sel: [2], out: [3, 4], pre: [0, 1] }, 5), wait([2, 5]), days([1, 1, 0, 2, 1, 0, 0, 0])] },
    { ask: { q: 'Day 6 with 76 removes both waiting days. One day can remove many. How many removals can all 8 days cause together?', right: 'At most 8', wrong: ['Up to 8 × 8', 'Up to 8 for each warm day'] },
      note: 'Each day joins once and leaves at most once. So the loop inside the loop still costs only O(n) in total. Days 6 and 7 are never removed. Their answer stays at the 0 from the start.', panels: [temps('at the end', { sel: [6, 7], out: [0, 1, 2, 3, 4, 5] }, 7), wait([6, 7]), days([1, 1, 4, 2, 1, 1, 0, 0], [2, 5])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'All answers start at 0, and nobody waits yet.', why: 'A day that never sees a warmer day keeps the 0. No extra step is needed for it.' },
    { name: 'Find who is answered', lines: [3, 4], what: 'For each new day, go on while the top of the stack is colder.', why: 'The top is the coldest waiting day. If the new day cannot answer it, it can answer nobody.' },
    { name: 'Write the wait', lines: [5, 7], what: 'Take day j off the stack and store the distance i − j.', why: 'No day between j and i was warmer, or j would have left earlier. So i is the first.' },
    { name: 'Start to wait', lines: [8, 11], what: 'Put the new day on top. At the end, return the answers.', why: 'All colder days are gone, so from bottom to top the stack still never gets warmer.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which waiting days does day i answer?', wrong: ['while (st.length && t[st[st.length - 1]] <= t[i]) {', 'if (st.length && t[st[st.length - 1]] < t[i]) {'], why: ['An equal day is not warmer. With <= it would end the wait too early.', 'With if, only one day leaves. The colder days under it get no answer from day i.'] },
      { line: 6, q: 'What do we write down when day j leaves?', wrong: ['days[j] = t[i];', 'days[i] = i - j;'], why: ['That is the warmer temperature. The answer is a number of days.', 'The answer belongs to day j, which was waiting. Day i has only just arrived.'] },
      { line: 8, q: 'What goes on the stack for the new day?', wrong: ['st.push(t[i]);'], why: ['The code reads t[...] with what is on the stack. In example 1 it reads t[73], and there is no such day. So nobody gets an answer.'] },
    ],
  },
  say: [
    'Looking ahead from each day is O(n²). So I turn it around: a new day answers the earlier days that wait for it.',
    'The waiting days stand on a stack. From bottom to top they never get warmer, because a warmer day removes the colder ones first.',
    'So I look only at the top. While it is colder than today, I pop it and store the distance in days.',
    'A popped day is finished for ever. Each day is pushed once and popped at most once, so it is O(n) time and O(n) space.',
  ],
});

// ---------- 503 ----------
const C5 = [3, 8, 1, 6, 4];
const ring = (label, c, i) => A(label, C5, { cls: by(c), ptrs: i === undefined ? [] : [at('i', i)] });
const wait5 = ids => stack('st, waiting (index: value)', C5, ids);
const res5 = (vals, now = []) => A('res', vals, { cls: by({ hit: now }) });

DSA.lesson(503, {
  hand: {
    preset: 1,
    ask: 'The array is a circle: after the last number, the first one comes again. Find the first bigger number for each place.',
    why: '3 passes 1 and 2 and finds 4. 1 finds 2, and 2 finds 4. Nothing is bigger than 4. The last 2 goes on at the front and finds 3.',
    wrong: [
      [[4, 2, 4, -1, -1], 'This stops at the end of the array. The last 2 may go on at the front, where the 3 stands.'],
      [[4, 4, 4, -1, 4], 'This takes the biggest number. The task asks for the first bigger one, so the 1 stops at the 2.'],
      [[3, 2, 3, -1, 0], 'These are the places of the bigger numbers. The task asks for the numbers themselves.'],
    ],
  },
  ideas: [
    {
      name: 'One walk with a stack', cx: ['O(n)', 'O(n)'],
      say: 'Let each index wait on a stack. A new number answers every smaller number on top of it. This works on a straight row, so try it here.',
      code: ['function nextGreaterElements(nums) {', '  const res = new Array(nums.length).fill(-1), st = [];', '  for (let i = 0; i < nums.length; i++) {', '    while (st.length && nums[st[st.length - 1]] < nums[i]) res[st.pop()] = nums[i];', '    st.push(i);', '  }', '  return res;', '}'],
      fails: { d: { nums: [3, 8, 1, 6, 4] }, why: 'The 6 and the 4 are still waiting when the array ends. Their bigger number, the 8, stands in front of them. In a circle it comes after them.' },
      learn: 'The indexes left on the stack are not finished. They still have to see the front of the array.',
    },
    {
      name: 'Glue a copy behind it', cx: ['O(n)', 'O(n)'],
      say: 'Put a second copy of the array behind the first one. Now the front comes after the end. Run the same walk and keep the first n answers.',
      code: ['function nextGreaterElements(nums) {', '  const two = nums.concat(nums);', '  const res = new Array(two.length).fill(-1), st = [];', '  for (let i = 0; i < two.length; i++) {', '    while (st.length && two[st[st.length - 1]] < two[i]) res[st.pop()] = two[i];', '    st.push(i);', '  }', '  return res.slice(0, nums.length);', '}'],
      extra: 'It is right and fast. But it stores every number twice, and it also works out answers for the copy that nobody asked for.',
      learn: 'The copy holds nothing new. It is enough to read the same array a second time.',
    },
  ],
  best: { name: 'Two rounds, no copy', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { ask: { q: 'Take 3, 8, 1, 6, 4 again, where the first idea failed. Round one is over, and three indexes still wait. For which of them is −1 the right final answer?', right: 'Only for the 8', wrong: ['For all three, no bigger number came', 'For none of them'], show: [ring('the array of the first idea, after round one', { sel: [1, 3, 4] }), wait5([1, 3, 4]), res5([8, -1, 6, -1, -1])] },
      note: 'Going on at the front, the 6 and the 4 would meet the 8. Only the 8 has nothing bigger. The code does not know this yet. So it leaves all three on the stack and walks on.', panels: [ring('the 8 comes again after the 4', { hit: [1], sel: [3, 4] }), wait5([1, 3, 4]), res5([8, -1, 6, -1, -1])] },
    { ask: { q: 'A counter k goes on after the end: 5, 6, 7 and so on. The array has n = 5 places. How does k become a place in it again?', right: 'k % n', wrong: ['k − 1', 'n − k'] },
      note: 'k % n is the rest after dividing by n. For k = 5 it is 0, so i = 0 and the first number comes again. It is 3. The top of the stack is 4, so the 3 answers nobody.', panels: [ring('k = 5, so i = 0', { on: [0], sel: [1, 3, 4] }, 0), wait5([1, 3, 4]), res5([8, -1, 6, -1, -1])] },
    { ask: { q: 'Next is k = 6, so i = 1 with the 8. Which waiting indexes take 8 as their answer?', right: 'Index 4 and index 3', wrong: ['Index 4 only, it is on top', 'All three: 4, 3 and 1'] },
      note: 'The 4 and the 6 are smaller than 8, so both leave with the answer 8. Then the 8 meets itself on the stack. It is not smaller than itself, so it stays.', panels: [ring('k = 6, so i = 1', { on: [1], hit: [3, 4] }, 1), wait5([1]), res5([8, -1, 6, 8, 8], [3, 4])] },
    { ask: { q: 'Round two still reads 1, 6 and 4. In round one we pushed every index after reading it. Which of these must be pushed again?', right: 'None of them', wrong: ['All three, or the 8 finds no answer', 'Only the 4, it stood at the end'] },
      note: 'Each index already had its turn on the stack in round one. Round two only answers those that still wait. So the code pushes only while k < n.', panels: [ring('k = 9, the last step', { on: [4], sel: [1] }, 4), wait5([1]), res5([8, -1, 6, 8, 8])] },
    { ask: { q: 'Index 1 is still waiting. Could a third round find an answer for it?', right: 'No, it has already met every other number', wrong: ['Yes, it joined after index 0 was read', 'No, because the 8 stands near the front'] },
      note: 'Index 1 joined at k = 1 and met itself again at k = 6. In between it saw the whole circle. The last index joins at k = n − 1 and is back at 2n − 1. So 2n steps are enough, and what is left keeps its −1.', panels: [ring('index 1 has seen the whole circle', { sel: [1], pre: [0, 2, 3, 4] }), res5([8, -1, 6, 8, 8], [1])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'All answers start at −1, and the stack of waiting indexes is empty.', why: 'The biggest number never finds a bigger one, so its −1 must be there from the start.' },
    { name: 'Two rounds', lines: [3, 4], what: 'k counts 2n steps, and i is the real place in the array.', why: 'This reads the array twice without a second copy.' },
    { name: 'Answer the waiting', lines: [5, 5], what: 'While the top is smaller than the new number, pop it and store the number.', why: 'From bottom to top the numbers never go up. So the first one that is not smaller ends the search.' },
    { name: 'Push in round one', lines: [6, 9], what: 'An index joins the stack only while k < n. At the end, return res.', why: 'In round two, every index is either answered or already on the stack.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'How many steps does the loop take?', wrong: ['for (let k = 0; k < n; k++) {', 'for (let k = 0; k <= n; k++) {'], why: ['This is one round. Indexes that need the front of the array keep −1.', 'This reads only the first number again. The bigger number may stand further on.'] },
      { line: 4, q: 'Which place do we read in step k?', wrong: ['const i = k;'], why: ['In round two, nums[k] does not exist. A comparison with undefined is false, so no waiting index gets an answer.'] },
      { line: 5, q: 'Who leaves the stack, and with which answer?', wrong: ['while (st.length && nums[st[st.length - 1]] <= nums[i]) res[st.pop()] = nums[i];', 'while (st.length && nums[st[st.length - 1]] < nums[i]) res[st.pop()] = i;'], why: ['An equal number is not bigger. With <=, the biggest number would even take itself as its answer.', 'This stores the place. The task asks for the bigger number itself.'] },
    ],
  },
  say: [
    'On a straight row, one walk with a stack of waiting indexes finds the next bigger number.',
    'In a circle, the indexes left on the stack must also see the front. So I walk the array a second time, with k modulo n.',
    'I push only in the first round. The second round only answers the indexes that still wait.',
    'After 2n steps each index has met every other number. So it is O(n) time and O(n) space, and the rest keep −1.',
  ],
});

// ---------- 901 ----------
const P9 = [100, 80, 60, 70, 60, 75, 85];
const prices = (label, now, c) => A(label, P9.slice(0, now + 1), { cls: by(c), ptrs: [{ n: 'today', i: now, c: 'p1' }] });
const groups = list => L('st, groups (price × span)', list.map(([p, s]) => `${p} × ${s}`), 'stack');

DSA.lesson(901, {
  pic: d => [A('price of each day, one call of next per day', d.ops.map(o => o[1]))],
  hand: {
    ask: 'For each day, count the days in a row, ending today, whose price is not above the price of today.',
    why: 'Take the 75: the days with 75, 60, 70 and 60 count, and the 80 stops the run. That is 4. For the 85 only the 100 is higher, so it gets 6.',
    wrong: [
      [[1, 1, 1, 2, 2, 4, 6], 'Here the second 60 jumps over the 70 to the first 60. The run has no gaps, so it stops at the 70.'],
      [[1, 1, 1, 2, 1, 2, 3], 'This counts only while the price rises from day to day. The days are compared with today, not with their neighbours.'],
      [[0, 0, 0, 1, 0, 3, 5], 'This forgets today. The run ends with today, so a span is at least 1.'],
    ],
  },
  ideas: [
    {
      name: 'Walk back each day', cx: ['O(n) per call', 'O(n)'],
      say: 'Keep all prices. For each new price, go back day by day and count, until a higher price stops you.',
      code: ['class StockSpanner {', '  constructor() {', '    this.prices = [];', '  }', '  next(price) {', '    this.prices.push(price);', '    let i = this.prices.length - 1, span = 0;', '    while (i >= 0 && this.prices[i] <= price) { span++; i--; }', '    return span;', '  }', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'If the price rises every day, each call walks back to the first day and counts the same days again.' },
      learn: 'We walk over the same low days again and again. Remove them, so that nobody walks over them twice.',
    },
    {
      name: 'Remove the lower days', cx: ['O(1) on average', 'O(n)'],
      say: 'Keep the prices on a stack. A new price removes every price from the top that is not higher, and counts how many it removed.',
      code: ['class StockSpanner {', '  constructor() {', '    this.st = [];', '  }', '  next(price) {', '    let span = 1;', '    while (this.st.length && this.st[this.st.length - 1] <= price) {', '      this.st.pop();', '      span++;', '    }', '    this.st.push(price);', '    return span;', '  }', '}'],
      fails: { d: { init: [], ops: [['next', 60], ['next', 70], ['next', 75]] }, why: 'The 70 removes the 60. When the 75 comes, only the 70 is there to be counted. The day with the 60 is lost, so the span is 2 and not 3.' },
      learn: 'We may remove a day, but its number of days must stay. Who can keep that number?',
    },
  ],
  best: { name: 'Groups with a span', cx: ['O(1) on average', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'calls', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'The 70 has just passed the 60 behind it. Which later prices can pass the 70 and then be stopped by this 60?', right: 'None', wrong: ['Those between 60 and 70', 'Only those equal to 60'], show: [prices('today is day 3', 3, { on: [3], sel: [2] })] },
      note: 'A later price meets the 70 first. If it passes the 70, it passes the lower 60 as well. So these two days always count together. We keep them as one group: price 70, span 2.', panels: [prices('days 2 and 3 are one group', 3, { sel: [2, 3] }), groups([[100, 1], [80, 1], [70, 2]])] },
    { ask: { q: 'The next price is 60, and the 70 stops it. What happens to the stack?', right: 'A new group goes on top: 60 × 1', wrong: ['Nothing, because the 70 is higher', 'The top group becomes 70 × 3'] },
      note: 'The 60 needs its own group. A later 65 would pass the 60 but stop at the 70. The group prices go down toward the top, so the top is always the lowest one.', panels: [prices('today is day 4', 4, { on: [4], sel: [2, 3] }), groups([[100, 1], [80, 1], [70, 2], [60, 1]])] },
    { ask: { q: 'Now 75 comes. It passes the groups 60 × 1 and 70 × 2, and stops at the 80. What is its span?', right: '4', wrong: ['3', '2'] },
      note: 'Today is 1 day. The group of the 60 adds 1, and the group of the 70 adds 2. Together 4. Counting each group as one day would give only 3. The four days become one new group.', panels: [prices('75 takes over two groups', 5, { on: [5], sel: [2, 3, 4] }), groups([[100, 1], [80, 1], [75, 4]])] },
    { ask: { q: 'Add the spans on the stack: 1 + 1 + 4 = 6. What does this 6 always stand for?', right: 'All days so far', wrong: ['The days that were removed', 'The number of different prices'] },
      note: 'Every day lies in exactly one group, and the groups stand side by side without a gap. So after we take a group, the next group on the stack begins exactly where the run has to go on.', panels: [A('day 0, day 1, then days 2 to 5', P9.slice(0, 6), { cls: by({ pre: [0], r2: [1], sel: [2, 3, 4, 5] }) }), groups([[100, 1], [80, 1], [75, 4]])] },
    { ask: { q: 'The last price is 85, and its span is 6. With how many prices is it compared?', right: '3', wrong: ['6', '5'] },
      note: 'It takes the 75 with 4 days and the 80 with 1 day, and stops at the 100. That makes 1 + 4 + 1 = 6. One call can remove many groups, but each price is removed only once. So a call costs O(1) on average.', panels: [prices('85 takes over two groups', 6, { on: [6], sel: [1, 2, 3, 4, 5] }), groups([[100, 1], [85, 6]])] },
  ],
  parts: [
    { name: 'The stack', lines: [2, 4], what: 'The object keeps a stack of pairs: a price and its span.', why: 'It must live in the object, because each call needs what the calls before it left.' },
    { name: 'Count today', lines: [5, 6], what: 'The span of the new day starts at 1.', why: 'Today always belongs to its own run.' },
    { name: 'Take over groups', lines: [7, 9], what: 'While the top price is not higher, remove it and add its span.', why: 'Its span holds all the days it took over before. An equal price does not stop the run, so it goes too.' },
    { name: 'Leave one group', lines: [10, 13], what: 'Put today on the stack with its full span, and return the span.', why: 'A later price can now take over all these days in one step.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'Which groups does the new price take over?', wrong: ['while (this.st.length && this.st[this.st.length - 1][0] < price) {', 'if (this.st.length && this.st[this.st.length - 1][0] <= price) {'], why: ['An equal price is not above today, so it belongs to the run. With < it stops the run.', 'A price can take over several groups. With if, the run ends after the first one.'] },
      { line: 8, q: 'What does a removed group add to the span?', wrong: ['this.st.pop(); span += 1;', 'span = this.st.pop()[1];'], why: ['A group can stand for many days. This counts it as one day.', 'This forgets today and the groups taken before. The spans must be added.'] },
      { line: 10, q: 'What do we leave on the stack for later calls?', wrong: ['this.st.push([price, 1]);'], why: ['The days taken over are now lost. A later, higher price would count this group as one day.'] },
    ],
  },
  say: [
    'Walking back for each price can be O(n) per call, and it passes the same low days again and again.',
    'A low day behind a higher or equal one can never stop anybody. So I join them into one group with a price and a number of days.',
    'A new price takes over all groups on top that are not higher. It adds their spans to its own 1.',
    'Each price is pushed once and popped at most once. So a call is O(1) on average, with O(n) space.',
  ],
});

// ---------- 853 ----------
const CARS = [[8, 2, 1], [4, 1, 6], [2, 4, 2], [0, 2, 5]];   // start, speed, hours alone; target 10
const road = (label, arrive, now) => G(label, CARS.map(([p, s, h], i) => [{ v: p, c: i === now ? 'on' : '' }, { v: s, c: '' }, { v: h, c: i === now ? 'on' : '' }, { v: arrive[i] === undefined ? '' : arrive[i], c: arrive[i] === undefined ? '' : arrive[i] === h ? 'hit' : 'r2' }]), { ch: ['start', 'speed', 'hours alone', 'arrives after'] });
const fleets = list => L('st, arrival hour of each fleet', list, 'stack');

DSA.lesson(853, {
  hand: {
    ask: 'The cars cannot pass each other. The target is at 12. How many groups of cars arrive there?',
    why: 'The cars from 10 and 8 meet exactly at the target. The car from 3 reaches the slow car from 5. The car from 0 reaches nobody. That makes 3 fleets.',
    wrong: [
      [4, 'The cars from 10 and 8 both need 1 hour, so they meet exactly at the target. That still counts as one fleet.'],
      [2, 'The car from 0 is no faster than the car from 5, and it starts behind. It never reaches the others.'],
      [5, 'This counts the cars. The cars from 8 and 3 reach a slower car in front and join it.'],
    ],
  },
  ideas: [
    {
      name: 'Compare the speeds', cx: ['O(n log n)', 'O(n)'],
      say: 'Sort the cars, nearest to the target first. A car that is faster than the car in front catches it. Every other car leads a new fleet.',
      code: ['function carFleet(target, position, speed) {', '  const cars = position.map((p, i) => [p, speed[i]]);', '  cars.sort((a, b) => b[0] - a[0]);', '  let fleets = 0;', '  for (let i = 0; i < cars.length; i++) {', '    if (i === 0 || cars[i][1] <= cars[i - 1][1]) fleets++;', '  }', '  return fleets;', '}'],
      fails: { d: { target: 10, position: [6, 8], speed: [3, 2] }, why: 'The car from 6 is faster, but the road is too short. The car from 8 arrives after 1 hour. The faster car needs 1.33 hours, so it comes too late to catch it.' },
      learn: 'A higher speed is not enough. What counts is the hour of arrival: (target − start) / speed.',
    },
    {
      name: 'Compare with next car', cx: ['O(n log n)', 'O(n)'],
      say: 'Work out the hours that each car needs alone. A car joins the car in front if it needs no more hours than that car.',
      code: ['function carFleet(target, position, speed) {', '  const cars = position.map((p, i) => [p, (target - p) / speed[i]]);', '  cars.sort((a, b) => b[0] - a[0]);', '  let fleets = 0;', '  for (let i = 0; i < cars.length; i++) {', '    if (i === 0 || cars[i][1] > cars[i - 1][1]) fleets++;', '  }', '  return fleets;', '}'],
      fails: { d: { target: 10, position: [8, 4, 2, 0], speed: [2, 1, 4, 2] }, why: 'The car from 0 needs 5 hours, and the car from 2 needs 2 hours alone. But the car from 2 is held up behind the car from 4. So the car from 0 does reach them.' },
      learn: 'A car that is held up does not arrive at its own hour. So its own hours are the wrong number to compare with.',
    },
  ],
  best: { name: 'Compare with the fleet', cx: ['O(n log n)', 'O(n)'] },
  see: () => [
    { ask: { q: 'Take the four cars where the last idea failed. The target is at 10. For which car do we know the hour of arrival without looking at any other car?', right: 'The car from 8', wrong: ['The car from 2, it is the fastest', 'The car from 0, nobody is behind it'], show: [G('four cars, target at 10', CARS.map(([p, s]) => [{ v: p, c: '' }, { v: s, c: '' }]), { ch: ['start', 'speed'] })] },
      note: 'Only the road in front can hold a car up, and in front of this car the road is free. It needs (10 − 8) / 2 = 1 hour. So we go through the cars from the target backwards. The stack st gets the first fleet: hour 1.', panels: [road('nearest to the target first', [1], 0), fleets([1])] },
    { ask: { q: 'The car from 4 needs 6 hours alone. The fleet in front arrives after 1 hour. Do they meet on the road?', right: 'No, else they would arrive together', wrong: ['Yes, because it starts behind that fleet', 'Nobody can say without following them on the road'] },
      note: 'Cars that meet stay together and arrive at the same time. This car cannot arrive before hour 6, so it never met the first fleet. It leads a new fleet, and 6 goes on the stack.', panels: [road('the car from 4 leads a new fleet', [1, 6], 1), fleets([1, 6])] },
    { ask: { q: 'The car from 2 needs only 2 hours alone. The fleet in front of it needs 6. When does this car arrive?', right: 'After 6 hours', wrong: ['After 2 hours', 'After 4 hours, in the middle'] },
      note: 'To arrive after 2 hours it would have to pass the fleet, and passing is not allowed. So it must catch it somewhere on the road. The place does not matter. It joins, and we do not push its 2: no car will arrive at hour 2.', panels: [road('the car from 2 joins', [1, 6, 6], 2), fleets([1, 6])] },
    { ask: { q: 'The car from 0 needs 5 hours alone. With which number do we compare the 5?', right: 'With 6, from the top of the stack', wrong: ['With 2, from the car right in front', 'With 1, from the first fleet'] },
      note: 'The car right in front now drives with the fleet that arrives after 6 hours. 5 is not more than 6, so the car from 0 reaches them and joins too.', panels: [road('the car from 0 joins', [1, 6, 6, 6], 3), fleets([1, 6])] },
    { ask: { q: 'In this problem we never pop. Why does no car need to look at the fleets under the top?', right: 'The top fleet blocks the way to them', wrong: ['They have the same hour as the top', 'They arrive later than the top fleet'] },
      note: 'The fleets further on also arrive earlier, so the hours on the stack always rise. A new car either joins the top fleet or arrives even later. The number of entries is the answer: 2 fleets.', panels: [road('two fleets', [1, 6, 6, 6]), fleets([1, 6])] },
  ],
  parts: [
    { name: 'Hours alone', lines: [2, 2], what: 'For each car, keep its start and the hours it would need on an empty road.', why: 'The hour of arrival joins distance and speed in one number that we can compare.' },
    { name: 'Nearest first', lines: [3, 3], what: 'Sort the cars by start, nearest to the target first.', why: 'A car can only be held up by cars in front. These must be settled before it.' },
    { name: 'Join or lead', lines: [4, 7], what: 'Push the hours of a car only if they are more than those of the top fleet.', why: 'If not, the car catches that fleet and takes its hour. Equal hours mean that they meet exactly at the target.' },
    { name: 'Count', lines: [8, 8], what: 'Return the size of the stack.', why: 'Each entry is the leading car of one fleet.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which number do we keep for each car, next to its start?', wrong: ['const cars = position.map((p, i) => [p, speed[i]]);', 'const cars = position.map((p, i) => [p, Math.floor((target - p) / speed[i])]);'], why: ['The speed alone does not say when a car arrives. A fast car that starts far back can come last.', 'Rounding makes different hours equal. A car with 1.33 hours then joins a car with 1 hour.'] },
      { line: 3, q: 'In which order do we take the cars?', wrong: ['cars.sort((a, b) => a[0] - b[0]);', 'cars.sort((a, b) => a[1] - b[1]);'], why: ['This starts with the car at the back. The cars that can hold it up are not known yet.', 'This sorts by hours, so we no longer know who stands in front of whom.'] },
      { line: 6, q: 'When does a car lead a new fleet?', wrong: ['if (!st.length || hours >= st[st.length - 1]) st.push(hours);', 'if (!st.length || hours < st[st.length - 1]) st.push(hours);'], why: ['With equal hours they meet exactly at the target, and that is one fleet.', 'A car with fewer hours is the one that catches up. It joins and leads nothing.'] },
    ],
  },
  say: [
    'I do not follow the cars on the road. I compare the hours that each car would need alone.',
    'The car nearest to the target is never held up. So I sort by start and go from the target backwards.',
    'If a car needs no more hours than the fleet in front, it must catch it, because it cannot pass. Else it leads a new fleet.',
    'I compare with the fleet, not with the next car, because that car may be held up itself.',
    'Sorting makes it O(n log n) time. The stack takes O(n) space, but one variable for the last fleet would do.',
  ],
});

// ---------- 84 ----------
const H = [3, 1, 6, 7, 2, 4], H0 = H.concat([0]);
const bars = (label, c, ptrs = [], h = H) => B(label, h, { cls: by(c), ptrs: ptrs.map(([n, i]) => at(n, i)) });
const wait8 = ids => stack('st, waiting bars (index: height)', H, ids);

DSA.lesson(84, {
  call: (f, d) => f(d.h),
  pic: d => [B('the bars', d.h)],
  hand: {
    ask: 'How big is the largest rectangle that fits inside these bars?',
    why: 'The bars 6 and 7 stand side by side. A rectangle of height 6 fits into both, so its area is 2 × 6 = 12.',
    wrong: [
      [14, 'This is 2 × 7. But the bar of height 6 is too low, so a corner would stick out above it.'],
      [7, 'This takes only the highest bar. A lower rectangle can be wider and win.'],
      [23, 'This adds up all bars. The whole shape is not a rectangle.'],
    ],
  },
  ideas: [
    {
      name: 'Widen from each bar', cx: ['O(n²)', 'O(1)'],
      say: 'A rectangle is as high as its lowest bar. So take each bar once as the lowest one. Walk left and right as long as the bars are high enough.',
      code: ['function largestRectangleArea(h) {', '  let best = 0;', '  for (let k = 0; k < h.length; k++) {', '    let left = k, right = k;', '    while (left >= 0 && h[left] >= h[k]) left--;', '    while (right < h.length && h[right] >= h[k]) right++;', '    best = Math.max(best, h[k] * (right - left - 1));', '  }', '  return best;', '}'],
      slow: { steps: n => n * n, why: 'If all bars are equally high, both walks together pass every bar, and this happens again for each bar.' },
      learn: 'A bar needs only two places: the nearest lower bar on its left and the nearest lower bar on its right.',
    },
    {
      name: 'Wait for a lower bar', cx: ['O(n)', 'O(n)'],
      say: 'Let the bars wait on a stack. When a lower bar comes, it ends the higher bars on top. Measure each of them from its own place to here.',
      code: ['function largestRectangleArea(h) {', '  const st = [], H = h.concat([0]);', '  let best = 0;', '  for (let i = 0; i < H.length; i++) {', '    while (st.length && H[st[st.length - 1]] >= H[i]) {', '      const k = st.pop();', '      best = Math.max(best, H[k] * (i - k));', '    }', '    st.push(i);', '  }', '  return best;', '}'],
      fails: { d: { h: [2, 1, 2] }, why: 'The bar 1 is measured from its own place to the end: 2 wide. But the 2 on its left is higher, so there is room on that side too. The rectangle is 3 wide.' },
      learn: 'The new bar gives the right border. The left border can lie further back than the bar itself.',
    },
  ],
  best: { name: 'Both borders in one pop', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'bars', n: [10, 1000, 100000] },
  see: () => [
    { ask: { q: 'Take the bar 6 at index 2 as the lowest bar of a rectangle, and widen it to the right. Where must it stop?', right: 'Before index 4', wrong: ['Before index 3', 'At the end of the row'], show: [bars('widen from the 6', { on: [2] })] },
      note: 'The 7 is higher, so the rectangle fits into it too. The 2 at index 4 is too low. On the left, the 1 at index 1 is too low as well. Between these two borders stand 2 bars: 2 × 6 = 12.', panels: [bars('the 6 between its two borders', { sel: [2, 3], bad: [1, 4] })] },
    { ask: { q: 'Now read from left to right. We are at i = 3, the 7. When can we measure the rectangle of the 6?', right: 'When a lower bar comes', wrong: ['Now, its left border is known', 'Now, before the 7 covers it'] },
      note: 'The bars 1, 6 and 7 wait, because none of them has met a lower bar yet. Their heights rise from bottom to top. The first bar, 3, was ended by the 1.', panels: [bars('three bars wait', { on: [3], sel: [1, 2], out: [0] }, [['i', 3]]), wait8([1, 2, 3])] },
    { ask: { q: 'At i = 4 the height is 2. First the 7 is popped. Its right border is i. Which bar is its left border?', right: 'Index 2, now on top of the stack', wrong: ['Index 1, the lowest bar', 'Index 3, the place of the 7 itself'] },
      note: 'Below the 7 on the stack is the 6, the nearest lower bar on its left. So left = 2. Between left and i there are 4 − 2 − 1 = 1 bars. The area is 1 × 7 = 7.', panels: [bars('the 7 is measured', { sel: [3], on: [4] }, [['left', 2], ['i', 4]]), wait8([1, 2])] },
    { ask: { q: 'Next the 6 is popped, and index 1 is on top. The 7 is already gone from the stack. Which places does the rectangle of the 6 cover?', right: 'Its own and that of the 7', wrong: ['Its own only, the 7 has been measured', 'Its own, that of the 7 and that of the 2'] },
      note: 'A bar leaves the stack, but it still stands in the row. Everything between left and i is at least 6 high. So the width is 4 − 1 − 1 = 2, and the area is 12.', panels: [bars('the 6 is measured', { sel: [2, 3], on: [4] }, [['left', 1], ['i', 4]]), wait8([1])] },
    { ask: { q: 'The row ends, and the bars of height 1, 2 and 4 still wait. What can we add to end all of them?', right: 'A bar of height 0 at the end', wrong: ['A bar as high as the highest one', 'Nothing, waiting bars cannot win'] },
      note: 'A 0 is never higher than a waiting bar, so it ends them all with the same loop. The 4 goes first: left = 4 and i = 6, so it is 1 wide. Its area is 4.', panels: [bars('a 0 at index 6', { sel: [5], on: [6] }, [['left', 4], ['i', 6]], H0), wait8([1, 4])] },
    { ask: { q: 'Now the 2 at index 4 is popped. The new top is index 1, and i is 6. How wide is its rectangle?', right: '4', wrong: ['2', '5'] },
      note: 'It covers indexes 2 to 5, so 6 − 1 − 1 = 4. Measured from its own place it would be only 2 wide. It reaches back under the 6 and the 7, which it ended itself. The area is 8, and 12 stays the best.', panels: [bars('the 2 reaches back', { sel: [2, 3, 4, 5], on: [6] }, [['left', 1], ['i', 6]], H0), wait8([1])] },
    { note: 'Last comes the 1. The stack is empty after this pop, so no bar on the left is lower. The border is the place before the row: left = −1. The width is 6 − (−1) − 1 = 6, the whole row. The area is 6.', panels: [bars('the 1 is as wide as the row', { sel: [0, 1, 2, 3, 4, 5], on: [6] }, [['i', 6]], H0), wait8([])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 2], what: 'An empty stack, a copy of the bars with a 0 at the end, and the best area.', why: 'The 0 ends every bar that is still waiting, so there is no extra loop after the main one.' },
    { name: 'Meet a lower bar', lines: [3, 4], what: 'While the bar on top is at least as high as the new one, its right border is i.', why: 'An equal bar ends it too. Its area may be too small, but the last of the equal bars gets the full width. A test with > would be right as well.' },
    { name: 'Measure', lines: [5, 8], what: 'Pop the bar, read the new top as the left border, and count the bars in between.', why: 'All bars between the new top and the popped one were higher or equal. So that top is the nearest lower bar.' },
    { name: 'Wait', lines: [9, 12], what: 'Put the new bar on the stack. At the end, return the best area.', why: 'All bars that are not lower are gone, so the heights still rise. Each bar goes in once and out once, so both loops together are O(n).' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'What must the setup prepare?', wrong: ['const st = [], H = h; let best = 0;'], why: ['Without the 0, bars that never meet a lower bar stay on the stack and are never measured.'] },
      { line: 4, q: 'When is the bar on top measured?', wrong: ['while (st.length && H[st[st.length - 1]] <= H[i]) {'], why: ['A higher bar does not stop a rectangle. This measures the low bars while they can still get wider.'] },
      { line: 6, q: 'Where is the left border?', wrong: ['const left = st.length ? st[st.length - 1] : 0;'], why: ['With no lower bar on the left, bar 0 belongs to the rectangle. The border is one place before it.'] },
      { line: 7, q: 'How big is the rectangle?', wrong: ['best = Math.max(best, top * (i - left));', 'best = top * (i - left - 1);'], why: ['Both borders are too low, so neither belongs to the rectangle. This counts one of them.', 'This keeps the area of the last bar measured, not the largest one.'] },
    ],
  },
  say: [
    'The best rectangle is as high as its lowest bar. So I find the widest rectangle for each bar as the lowest one.',
    'For that I need the nearest lower bar on both sides. A stack with rising heights gives me both.',
    'When a lower bar comes, it is the right border of the bar on top. After the pop, the new top is the left border.',
    'A 0 at the end pops all bars that are left. Each bar goes in and out once, so it is O(n) time and O(n) space.',
  ],
});

// ---------- 907 ----------
const M = [1, 5, 3, 4, 6, 2], E = [4, 2, 5, 2];
const row = (label, vals, c, ptrs = []) => A(label, vals, { cls: by(c), ptrs: ptrs.map(([n, i]) => at(n, i)) });

DSA.lesson(907, {
  hand: {
    ask: 'Take the smallest number of every part without gaps, and add all of them. What is the sum?',
    why: 'The four single numbers give 10. The pairs give 1 + 1 + 2 = 4. The two parts of length 3 give 1 + 1, and the whole array gives 1. Together 17.',
    wrong: [
      [10, 'This counts only the parts with one number. The longer parts have a smallest number too.'],
      [26, 'This also takes parts with gaps, like 3 and 2 without the 1. The numbers of a part must stand side by side.'],
      [30, 'This adds the largest number of every part. The task asks for the smallest one.'],
    ],
  },
  ideas: [
    {
      name: 'Try every subarray', cx: ['O(n²)', 'O(1)'],
      say: 'Fix a start and move the end to the right. Keep the smallest number so far and add it for each end.',
      code: ['function sumSubarrayMins(arr) {', '  const MOD = 1e9 + 7;', '  let total = 0;', '  for (let s = 0; s < arr.length; s++) {', '    let min = arr[s];', '    for (let e = s; e < arr.length; e++) {', '      min = Math.min(min, arr[e]);', '      total = (total + min) % MOD;', '    }', '  }', '  return total;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'An array of 30,000 numbers has about 450 million subarrays, and we visit each one.' },
      learn: 'There are many subarrays but only n numbers. Ask each number: in how many subarrays are you the smallest?',
    },
    {
      name: 'Count for each number', cx: ['O(n²)', 'O(1)'],
      say: 'From each number, walk left and right until a smaller one stops you. Multiply the possible starts by the possible ends.',
      code: ['function sumSubarrayMins(arr) {', '  const MOD = 1e9 + 7, n = arr.length;', '  let total = 0;', '  for (let mid = 0; mid < n; mid++) {', '    let left = mid, right = mid;', '    while (left >= 0 && arr[left] >= arr[mid]) left--;', '    while (right < n && arr[right] >= arr[mid]) right++;', '    total = (total + arr[mid] * (mid - left) * (right - mid)) % MOD;', '  }', '  return total;', '}'],
      fails: { d: { arr: [4, 2, 5, 2] }, why: 'Some subarrays, like 2, 5, 2, hold both 2s. Each 2 walks past the other one and counts these subarrays for itself. So they are counted twice.' },
      learn: 'Counting per number works, but equal numbers need a rule. And the walks to both borders are still slow.',
    },
  ],
  best: { name: 'Borders from a stack', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'numbers', n: [10, 1000, 30000] },
  see: () => [
    { ask: { q: 'Here is a longer array. Look for the subarrays in which the 3 at index 2 is the smallest number. At which indexes may they start?', right: 'At 1 or 2', wrong: ['At 2 only', 'At 0, 1 or 2'], show: [row('another array than before', M, { on: [2] })] },
      note: 'The 5 is bigger, so it may be inside. The 1 is smaller, so it may not. The last smaller number on the left is the border: left = 0. This gives 2 − 0 = 2 starts.', panels: [row('two possible starts', M, { sel: [1, 2], bad: [0] }, [['left', 0], ['mid', 2]])] },
    { ask: { q: 'On the right, the 2 at index 5 is the border. So the subarray may end at 2, 3 or 4. In how many subarrays is the 3 the smallest?', right: '6', wrong: ['5', '4'] },
      note: 'Each of the 2 starts goes with each of the 3 ends, so we multiply: 2 × 3 = 6. Adding would give 5. The number of cells between the borders is 4, and that is not the answer either. The 3 adds 3 × 6 = 18.', panels: [G('all subarrays in which 3 is the smallest', [[{ v: '5 3', c: 'sel' }, { v: '5 3 4', c: 'sel' }, { v: '5 3 4 6', c: 'sel' }], [{ v: '3', c: 'sel' }, { v: '3 4', c: 'sel' }, { v: '3 4 6', c: 'sel' }]], { rh: ['start 1', 'start 2'], ch: ['end 2', 'end 3', 'end 4'] })] },
    { ask: { q: 'Numbers wait on a stack until a smaller one comes. At i = 5 the 2 has popped the 6 and the 4. Next it pops the 3. What are the borders of the 3?', right: 'Index 0 and index 5', wrong: ['Index 1 and index 5', 'Index 0 and index 3'], show: [row('the 2 ends the numbers before it', M, { on: [5], out: [1, 3, 4], sel: [0, 2] }, [['i', 5]]), stack('st (index: number)', M, [0, 2])] },
      note: 'The new number at i is the right border. What is under the 3 on the stack is the left border. The 5 between them left earlier, because it is bigger. So (mid − left) × (i − mid) = 2 × 3, without any walk.', panels: [row('both borders of the 3', M, { hit: [2], bad: [0, 5] }, [['left', 0], ['mid', 2], ['i', 5]]), stack('st (index: number)', M, [0])] },
    { ask: { q: 'Now 4, 2, 5, 2 again: in the part 2, 5, 2 the smallest number stands twice. We make one of them the owner of this subarray, say the last one. Where must the subarrays of the first 2 end?', right: 'Before the second 2', wrong: ['At the second 2', 'Anywhere, also after the second 2'], show: [row('the array where the last idea failed', E, { on: [1, 3] })] },
      note: 'If a subarray reaches the second 2, that one is the owner. So for the first 2, an equal number on the right is a border too. It has 2 starts and 2 ends: 4 subarrays. In the code, >= makes an equal number pop it.', panels: [row('what the first 2 owns', E, { hit: [1], sel: [0, 2], bad: [3] }, [['mid', 1], ['i', 3]])] },
    { ask: { q: 'And the second 2, at index 3: may its subarrays reach back over the first 2?', right: 'Yes, it owns all that hold both', wrong: ['No, an equal number is a border on both sides', 'Yes, but they must start at the first 2'] },
      note: 'The first 2 has left the stack, so it cannot be the left border. Nothing smaller stands there, so left = −1. That is 4 starts × 1 end = 4. With one each for the 4 and the 5, all 10 subarrays are counted exactly once.', panels: [row('what the second 2 owns', E, { hit: [3], sel: [0, 1, 2] }, [['mid', 3]])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'The number for the remainder, an empty stack and the total.', why: 'The sum can be very big, so the task wants only the remainder.' },
    { name: 'One extra round', lines: [4, 5], what: 'Go one step past the end. There, cur is smaller than every number.', why: 'Numbers without a smaller one on the right still wait. This round ends them all.' },
    { name: 'Find both borders', lines: [6, 8], what: 'While the top is at least cur, pop it as mid. The new top is its left border.', why: 'The test takes equal numbers too, so an equal number is a border on the right but never on the left.' },
    { name: 'Add its share', lines: [9, 10], what: 'Add the number, times its starts, times its ends.', why: 'Every start before or at mid goes with every end from mid on.' },
    { name: 'Wait', lines: [11, 14], what: 'Put the new index on the stack. After the last round, return the total.', why: 'Its right border is not known yet, so it cannot be counted now.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How far does the loop go?', wrong: ['for (let i = 0; i < n; i++) {'], why: ['The extra round is missing. Numbers that never meet a smaller or equal one are not counted.'] },
      { line: 8, q: 'Where is the left border of the popped number?', wrong: ['const left = mid - 1;', 'const left = st.length ? st[st.length - 1] : 0;'], why: ['This allows only one start. Bigger numbers on the left were popped before, and a subarray may start there too.', 'If nothing smaller stands on the left, index 0 is also a start. So the border must be −1.'] },
      { line: 9, q: 'What does the popped number add to the total?', wrong: ['total = (total + arr[mid] * (i - left - 1)) % MOD;', 'total = (total + arr[mid] * ((mid - left) + (i - mid))) % MOD;'], why: ['This is the number of cells between the borders, not the number of subarrays.', 'Each start goes with each end, so the two counts are multiplied, not added.'] },
    ],
  },
  say: [
    'There are about n² / 2 subarrays, so I do not visit them. I ask each number in how many subarrays it is the smallest.',
    'That is the number of possible starts times the number of possible ends, up to the nearest smaller number on each side.',
    'A stack with rising numbers gives both borders when a number is popped: the new number on the right, the new top on the left.',
    'For equal numbers, only the right side stops at an equal one. So each subarray has exactly one owner.',
    'Each index goes in and out once: O(n) time and O(n) space.',
  ],
});

// ---------- 150 ----------
const K = ['8', '6', '1', '2', '+', '/', '-'];
const toks = (label, done, now) => A(label, K, { cls: i => (i === now ? 'on' : i < done ? 'pre' : '') });
const vals = (...x) => L('st, the values', x, 'stack');

DSA.lesson(150, {
  call: (f, d) => f(d.t),
  hand: {
    preset: 2,
    ask: 'An operator stands after its two values. A division drops the part after the point. What is the value?',
    why: 'The "/" stands after −7 and 2. That is −3.5, and without the part after the point it is −3. Then "+" gives 4 + (−3) = 1.',
    wrong: [
      [0, 'This rounds −3.5 down to −4. The task drops the part after the point, and that gives −3.'],
      [-1, 'This works from the left: 4 + (−7) first, then divided by 2. But "/" stands right after −7 and 2, so it uses those two.'],
      [0.5, 'This keeps −3.5. A division must drop the part after the point.'],
    ],
  },
  ideas: [
    {
      name: 'One running result', cx: ['O(n)', 'O(1)'],
      say: 'Keep one result and the last number read. When an operator comes, apply it to these two.',
      code: ['function evalRPN(tokens) {', '  let result = Number(tokens[0]), last = 0;', '  for (const t of tokens.slice(1)) {', '    if (t === "+") result = result + last;', '    else if (t === "-") result = result - last;', '    else if (t === "*") result = result * last;', '    else if (t === "/") result = Math.trunc(result / last);', '    else last = Number(t);', '  }', '  return result;', '}'],
      fails: { d: { t: ['5', '1', '2', '+', '-'] }, why: 'Three numbers come before the first operator, but there is room for only two. The 1 is overwritten by the 2. So "+" adds 5 and 2 in place of 1 and 2.' },
      learn: 'A number may have to wait while a later part is worked out. So no number may be overwritten.',
    },
    {
      name: 'Shorten the list', cx: ['O(n²)', 'O(n)'],
      say: 'Do it as on paper. Find the first operator. Replace it and the two values before it by their result. Repeat until one value is left.',
      code: ['function evalRPN(tokens) {', '  const list = tokens.slice();', '  while (list.length > 1) {', '    const i = list.findIndex(t => "+-*/".includes(t)), t = list[i];', '    const a = Number(list[i - 2]), b = Number(list[i - 1]);', '    const r = t === "+" ? a + b : t === "-" ? a - b : t === "*" ? a * b : Math.trunc(a / b);', '    list.splice(i - 2, 3, String(r));', '  }', '  return Number(list[0]);', '}'],
      slow: { steps: n => n * n / 4, why: 'After each step the search starts again at the front. It reads the same waiting numbers again, and the rest of the list has to move.' },
      learn: 'Before the first operator there are only numbers, and only the last two of them are used.',
    },
  ],
  best: { name: 'Stack of values', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'tokens', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'Here is a longer expression. We read 8, 6, 1 and 2, and no operator has come yet. What must we remember?', right: 'All four, in this order', wrong: ['The last two, an operator needs no more', 'All four, sorted by size'], show: [toks('another expression than before', 4)] },
      note: 'The next operator needs two of them, but the operators after it need the others. So each number goes on top of a stack called st.', panels: [toks('four numbers are read', 4), vals(8, 6, 1, 2)] },
    { ask: { q: 'Now "+" comes. Which two values does it use?', right: '1 and 2', wrong: ['8 and 6', '2 and the token after the "+"'] },
      note: 'An operator stands directly after its two values. So it takes the two newest ones, and they are on top. We take 2 and 1 off the stack. 1 + 2 = 3.', panels: [toks('"+" takes two values', 4, 4), vals(8, 6)] },
    { ask: { q: 'Where do we put the result 3?', right: 'On top of the stack', wrong: ['In a variable for the final answer', 'At the bottom, under the 8'] },
      note: 'The part 1 2 + is now one value, and it stands directly before the next operator. So it must be the newest value. From now on it is a number like any other.', panels: [toks('the result is a new value', 5), vals(8, 6, 3)] },
    { ask: { q: 'Then "/" comes. The first pop gives 3, the second pop gives 6. What do we calculate?', right: '6 / 3', wrong: ['3 / 6', 'Either one, the order does not matter'] },
      note: 'The stack gives the values back in reverse order. The one written last comes out first, and it is the right side. So b = 3 comes first, then a = 6, and we push a / b = 2.', panels: [toks('b comes out first, then a', 5, 5), vals(8, 2)] },
    { ask: { q: 'The last token is "-". How many values are on the stack after it?', right: 'One, the answer', wrong: ['None, all are used up', 'Two, the 8 and the 2'] },
      note: '8 − 2 = 6. Each operator takes two values and gives one back, so there is one value less each time. 4 numbers and 3 operators always leave 4 − 3 = 1 value. That is st[0].', panels: [toks('one value is left', 6, 6), vals(6)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'Start with an empty stack and read the tokens from left to right.', why: 'The writer of the expression has already put the operators in the right order.' },
    { name: 'A number waits', lines: [4, 4], what: 'If the token is not one of the four operators, push it as a number.', why: 'Asking for the operators is the safe way. A number like "-7" also begins with a minus sign.' },
    { name: 'Take two values', lines: [5, 5], what: 'The first pop is b, the right side. The second pop is a, the left side.', why: 'For + and * the order makes no difference, but for - and / it does.' },
    { name: 'Push the result', lines: [6, 7], what: 'Calculate a and b with the operator and push the result.', why: 'Math.trunc drops the part after the point. That is the rule of the task for negative values too.' },
    { name: 'Answer', lines: [8, 8], what: 'Return the only value left.', why: 'This is also right when there is one number and no operator.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'What do we do with a number?', wrong: ['if (t[0] >= "0") { st.push(Number(t)); continue; }', 'if (!"+-*/".includes(t)) { st.push(t); continue; }'], why: ['"-7" begins with "-", which is smaller than "0". So a negative number is taken for an operator.', 'The tokens are strings. With strings, "2" + "1" gives "21" and not 3.'] },
      { line: 5, q: 'Which value comes off the stack first?', wrong: ['const a = st.pop(), b = st.pop();'], why: ['The top is the value written last, so it is the right side. This calculates 2 − 4 for 4 2 −.'] },
      { line: 6, q: 'What goes back on the stack?', wrong: ['st.push(t === "+" ? a + b : t === "-" ? a - b : t === "*" ? a * b : Math.floor(a / b));', 'st.push(t === "+" ? a + b : t === "-" ? a - b : t === "*" ? a * b : a / b);'], why: ['Math.floor goes down, so −3.5 becomes −4. The task wants −3.', 'This keeps the part after the point. The task wants it dropped after each division.'] },
    ],
  },
  say: [
    'In this notation an operator always uses the two values directly before it.',
    'So numbers wait on a stack. An operator pops two values, calculates, and pushes the result as a new value.',
    'The first pop is the right side. That matters for minus and for division, and division cuts toward zero.',
    'Each token is handled once, so it is O(n) time. The stack can hold O(n) numbers. At the end one value is left, the answer.',
  ],
});
})();
