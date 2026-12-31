// Stacks, part 2: the sorted (monotonic) stack for the next bigger value, both borders at once, and expressions.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/stack-2.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => { const out = [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2); return out.length ? out : ['None of these']; };
// A number of hours for a note: whole numbers stay whole, others get two decimals.
const hrs = h => (Number.isInteger(h) ? String(h) : h.toFixed(2));
const hw = h => `${hrs(h)} ${h === 1 ? 'hour' : 'hours'}`;

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 739,
  full: {
    text: [
      'You get an array temperatures with one value per day. Day i has the temperature temperatures[i], and the days are in order.',
      'For each day, find out how many days pass until the first later day that is warmer. If the very next day is warmer, the answer is 1. A day with the same temperature is not warmer.',
      'If no later day is warmer, the answer for this day is 0.',
      'Return an array of the same length, where place i holds the answer for day i.',
    ],
    input: [['temperatures', 'number[]', 'the temperature of each day, in order']],
    output: ['number[]', 'for each day, the days until a warmer one, or 0'],
    limits: ['1 ≤ temperatures.length ≤ 10⁵', '30 ≤ temperatures[i] ≤ 100'],
    fits: d => d.temperatures.length >= 1 && d.temperatures.length <= 100000 && d.temperatures.every(v => Number.isInteger(v) && v >= 30 && v <= 100),
    notes: [
      'After 73 comes 74, so the first answer is 1. Day 2 has 75, and the first warmer day is day 6 with 76: 6 − 2 = 4. After the 76 no day is warmer, so the last two answers are 0.',
      'Each day is followed by a warmer one, so the answer is 1. The last day has no later day, so it gets 0.',
      'Day 0 has 50, and no later day is warmer. Day 1 has 40. Day 2 is equal and does not count, so day 1 waits 2 days for the 45. Day 2 waits 1 day.',
    ],
  },
  ask: 'You get the temperature of each day. For every day, return how many days you must wait for a warmer day. If no warmer day comes, the answer for that day is 0.',
  signals: ['For each position you need the nearest later position with a bigger value.', 'A day cannot be answered when you read it. It must wait for a later day.'],
  hints: ['Checking every later day for every day is O(n²). Which days are still waiting for an answer at any moment?', 'From the oldest to the newest, the waiting days never get warmer. A warm new day answers the coldest waiting days first.', 'Keep a stack of waiting indexes. While the new day is warmer than the day on top, pop that day and write its answer. Then push the new day.'],
  idea: 'A day stays on the stack only while no warmer day has come. So the values on the stack never go up from bottom to top. A new day that is warmer than the top is its first warmer day, because an earlier warmer day would have popped it already. When the top is not colder than the new day, no day below it is colder either. So the search can stop there.',
  steps: ['Keep a stack of indexes that still wait for a warmer day.', 'For each day i: while the day on top of the stack is colder than day i, pop it. Call it j.', 'Day i is the first warmer day for day j. Write the wait, i − j, at index j.', 'Push i.', 'Days left on the stack never get a warmer day. Their answer stays 0.'],
  key: 'Let each day wait on a stack until a warmer day arrives.',
  recap: ['Keep a stack of waiting days: store the index, not the temperature.', 'A warmer day comes: take every colder day off the stack. Its answer is the distance between the two days.', 'Put the new day on the stack: now it waits too.', 'Days left at the end: they never get warmer, so their answer stays 0.'],
  cx: 'O(n) time for n days: each index is pushed once and popped at most once. O(n) space: when it never gets warmer, all days wait on the stack.',
  traps: ['Storing temperatures on the stack. You need indexes, because the answer is a distance between two days.', 'Popping on an equal temperature. An equal day is not warmer, so the comparison must be strict.', 'Writing the warmer temperature in place of the wait. The answer is a number of days, i − j.'],
  follow: 'They may ask for O(1) extra space. Walk from the right and use the answers already written to jump forward to the next warmer candidate.',
  fn: 'dailyTemperatures',
  code: [
    'function dailyTemperatures(t) {',
    '  const days = new Array(t.length).fill(0), st = [];   // st: days still waiting',
    '  for (let i = 0; i < t.length; i++) {',
    '    while (st.length && t[st[st.length - 1]] < t[i]) {',
    '      const j = st.pop();',
    '      days[j] = i - j;                                 // day i is the first warmer day',
    '    }',
    '    st.push(i);',
    '  }',
    '  return days;',
    '}',
  ],
  call: (f, d) => f(d.temperatures),
  presets: [{ temperatures: [73, 74, 75, 71, 69, 72, 76, 73] }, { temperatures: [30, 40, 50, 60] }, { temperatures: [50, 40, 40, 45] }],
  gen: () => ({ temperatures: R(4 + Math.floor(Math.random() * 5), 30, 45) }),
  tests: [[{ temperatures: [73, 74, 75, 71, 69, 72, 76, 73] }, [1, 1, 4, 2, 1, 1, 0, 0]], [{ temperatures: [30, 40, 50, 60] }, [1, 1, 1, 0]], [{ temperatures: [30] }, [0]], [{ temperatures: [40, 40, 41] }, [2, 1, 0]]],
  // Slow and independent: for each day, look for the first later day that is warmer.
  brute: d => d.temperatures.map((v, i) => { const w = d.temperatures.slice(i + 1).findIndex(x => x > v); return w + 1; }),
  run(d) {
    const t = d.temperatures, n = t.length, days = new Array(n).fill(0), st = [], F = [], s = rec(F);
    const show = (i, j = -1) => [A('temperature of each day', t, { cls: x => (x === i ? 'on' : x === j ? 'hit' : st.includes(x) ? 'sel' : ''), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }), L('days still waiting (day: temperature)', st.map(x => `${x}: ${t[x]}`), 'stack'), A('days to wait', days, { cls: x => (x === j ? 'on' : days[x] ? 'hit' : '') })];
    s(2, 'Every answer starts at 0. The stack will hold the days that still wait for a warmer day.', show(-1), []);
    let fresh = 0;
    for (let i = 0; i < n; i++) {
      const wait = st.slice(), done = wait.filter(x => t[x] < t[i]).length;   // who waits when day i arrives
      while (st.length && t[st[st.length - 1]] < t[i]) {
        const top = st[st.length - 1];
        s(4, `Day ${i} has ${t[i]}. Day ${top} on top of the stack has ${t[top]}, which is colder. Its wait is over.`, show(i, top), [['i', i], ['top day', top]], done > 1 && done < wait.length && !fresh++ ? { ask: { q: `Day ${i} has ${t[i]}. Waiting are ${wait.map(x => `day ${x} (${t[x]})`).join(', ')}. Which of them get their answer now?`, right: `Days ${wait.slice(-done).reverse().join(' and ')}`, wrong: [`Only day ${wait[wait.length - 1]}, the one on top`, `All ${wait.length} of them`] } } : {});
        const j = st.pop(); days[j] = i - j;
        s(6, `Pop day ${j}. It waited from day ${j} to day ${i}: ${i} − ${j} = ${i - j}.`, show(i, j), [['i', i], ['j', j]], { ask: { q: `Day ${j} meets its first warmer day, day ${i}. What is the answer for day ${j}?`, right: `${i - j}`, wrong: [`${t[i]}`, `${i - j + 1}`] } });
      }
      const why = st.length ? `Day ${st[st.length - 1]} on top is not colder than ${t[i]}, so it keeps waiting.` : 'Nobody is waiting on the stack.';
      st.push(i);
      s(8, `${why} Push day ${i}: now it waits for a warmer day.`, show(i), [['i', i]]);
    }
    s(10, `${st.length === 1 ? 'The day left on the stack never gets a warmer day, so its answer stays 0' : `The ${st.length} days left on the stack never get a warmer day, so their answers stay 0`}. Result: [${days.join(', ')}].`, show(-1), [], { end: true });
    F.res = days; return F;
  },
});
DSA.problem({
  num: 84, anim: 'histo',
  full: {
    text: [
      'You get an array heights. It describes bars that stand side by side on a flat line. Each bar is 1 wide, and heights[i] is the height of bar i. There is no gap between the bars.',
      'Find the largest rectangle that fits inside the shape of the bars. The sides of the rectangle are straight up and flat, and no part of it may stick out over a bar. It may cover one bar or several bars that stand next to each other.',
      'Return the area of this rectangle, which is its width times its height. If all heights are 0, the answer is 0.',
    ],
    input: [['heights', 'number[]', 'the height of each bar, from left to right']],
    output: ['number', 'the area of the largest rectangle'],
    limits: ['1 ≤ heights.length ≤ 10⁵', '0 ≤ heights[i] ≤ 10⁴'],
    fits: d => d.h.length >= 1 && d.h.length <= 100000 && d.h.every(v => Number.isInteger(v) && v >= 0 && v <= 10000),
    notes: [
      'The bars with heights 6 and 7 stand next to each other. A rectangle of height 6 fits into both, so its area is 2 × 6 = 12.',
      'The bar of height 5 alone gives 1 × 5 = 5. Both bars together give 2 × 3 = 6, and that is more.',
      'All bars are equal, so one rectangle covers them all: 3 × 3 = 9.',
    ],
  },
  ask: 'Bars of width 1 stand next to each other, each with its own height. Find the area of the largest rectangle that fits inside the bars.',
  signals: ['For each bar you need the nearest lower bar on both sides.', 'The best rectangle always has the full height of its lowest bar.'],
  hints: ['Fix one bar as the lowest bar of the rectangle. How far can the rectangle grow to the left and to the right?', 'It grows until it meets a lower bar on each side. So each bar needs its nearest lower bar on the left and on the right.', 'Keep a stack of indexes with rising heights. When a lower bar arrives, pop the top. The new bar is its right border and the new top is its left border.'],
  idea: 'Every rectangle has a lowest bar, so trying each bar as the lowest one covers all rectangles. In a rising stack, the bar under the top is the nearest lower bar on its left. All bars between them were popped before, so none of them is lower than the top. The bar that causes the pop is the nearest lower bar on its right. One pop gives both borders. An equal bar also causes a pop: that area may be too small, but the last of the equal bars is measured with the full width.',
  steps: ['Add a bar of height 0 at the end, so every bar gets popped.', 'Keep a stack of indexes whose heights go up.', 'For each bar i: while the top bar is at least as high as bar i, pop it.', 'Its left border is the new top of the stack, or −1 if the stack is empty.', 'Its width is i − left − 1. Compare height × width with the best area.', 'Push i.'],
  key: 'For each bar, find the nearest lower bar on both sides. That is how wide it can grow.',
  recap: ['Keep a stack of rising bars: add a bar of height 0 at the end to clear it.', 'A lower bar comes: take the higher bars off. Their right border is this lower bar.', 'Left border: the bar that is now on top of the stack.', 'Area: height times the width between the two borders. Keep the largest.'],
  cx: 'O(n) time for n bars: each bar is pushed once and popped once. O(n) space: when the heights rise, all bars wait on the stack.',
  traps: ['Using the popped index as the left edge. The rectangle reaches back to the bar after the new top, so the width is i − left − 1.', 'Forgetting the 0 bar at the end. Bars that only rise are then never popped and never measured.', 'Reading the new top before the pop. Pop first, then look at the top.'],
  follow: 'Maximal Rectangle (85) uses this as a helper. Treat each row of the grid as the ground of a histogram and run this function on every row.',
});
DSA.problem({
  num: 150, anim: 'rpn',
  full: {
    text: [
      'You get an expression as an array of strings called tokens. Each token is a whole number or one of the operators "+", "-", "*" and "/".',
      'The expression is in reverse Polish notation: an operator stands after its two values, not between them. So 2 1 + means 2 + 1. A value can be a number or the result of an earlier part. For example, 2 1 + 3 * means (2 + 1) * 3. No brackets are needed.',
      'For "-" and "/", the order counts: 5 3 - means 5 − 3. A division drops the part after the decimal point, so 7 / 2 is 3 and −7 / 2 is −3.',
      'The expression is always correct, and it never divides by 0. Return its value. If there is only one number, that number is the value.',
    ],
    input: [['tokens', 'string[]', 'the numbers and operators, in order']],
    output: ['number', 'the value of the expression, a whole number'],
    limits: ['1 ≤ tokens.length ≤ 10⁴', 'Every number is between −200 and 200.', 'The answer and every result on the way fit in 32 bits with a sign.'],
    fits: d => { if (d.t.length < 1 || d.t.length > 10000) return false; const st = []; for (const x of d.t) { if (/^-?\d+$/.test(x)) { if (Math.abs(+x) > 200) return false; st.push(+x); continue; } if (!/^[-+*/]$/.test(x) || st.length < 2) return false; const b = st.pop(), a = st.pop(); if (x === '/' && b === 0) return false; const v = x === '+' ? a + b : x === '-' ? a - b : x === '*' ? a * b : Math.trunc(a / b); if (v < -2147483648 || v > 2147483647) return false; st.push(v); } return st.length === 1; },
    notes: [
      '"+" adds 2 and 1, which is 3. "*" then multiplies this 3 by the 3 after it: 3 × 3 = 9.',
      '"+" adds 1 and 2, which is 3. "-" then takes this 3 from the 5: 5 − 3 = 2.',
      '−7 / 2 is −3.5, and without the part after the point it is −3. Then 4 + (−3) = 1.',
    ],
  },
  ask: 'An expression is given as a list of tokens in postfix form: each operator comes after its two numbers. Work out its value. Division drops the part after the decimal point.',
  signals: ['Each operator uses the two most recent values.', 'There are no brackets, and the order of the tokens already fixes the order of the work.'],
  hints: ['When you read an operator, which two numbers does it need? Where were they seen?', 'They are the two most recent values not yet used. A result is a new value that later operators can use.', 'Push every number on a stack. For an operator, pop two values, apply it, and push the result. The last value left is the answer.'],
  idea: 'An operator stands right after its two values, and a value can be a finished part of the expression. So both values are known when the operator is read, and the right one came last. They are the two newest unused values, and a stack gives exactly those two. Pushing the result back makes it a normal value for the operators that follow.',
  steps: ['Make an empty stack.', 'A token that is a number is pushed.', 'For an operator, pop b first and then a.', 'Push a op b. For division, cut the result toward zero.', 'At the end the stack holds one value: the answer.'],
  key: 'An operator always uses the last two numbers. A stack gives exactly those.',
  recap: ['Number: put it on the stack.', 'Operator: take two numbers off. The first one off is the right side.', 'Put the result back: cut a division toward zero.', 'At the end: one number is left, and it is the answer.'],
  cx: 'O(n) time: each token does one push and at most two pops. O(n) space, because the numbers can all come before the operators.',
  traps: ['Swapping the two values. The first pop is the right side, so 4 2 − means 4 − 2.', 'Using Math.floor for division. −7 / 2 must give −3, and Math.floor gives −4. Use Math.trunc.', 'Testing for a number with the first character only. "-11" starts with a minus sign but is a number.'],
  follow: 'Basic Calculator (224) has brackets and normal order. Keep a running result and a sign, and push both on a stack at each opening bracket.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 503,
  full: {
    text: [
      'You get an array nums. Think of it as a circle: after the last number, the first one comes again.',
      'For each number, start at its place and walk forward around the circle. The first number that is bigger is its answer. An equal number is not bigger. You may walk past the end of the array and go on at the front, but not further than one full circle.',
      'If no bigger number exists, the answer is −1.',
      'Return an array of the same length, where place i holds the answer for nums[i]. The answer is the bigger number itself, not its index.',
    ],
    input: [['nums', 'number[]', 'the numbers of the circle; repeats are allowed']],
    output: ['number[]', 'for each number, the next bigger one, or −1'],
    limits: ['1 ≤ nums.length ≤ 10⁴', '−10⁹ ≤ nums[i] ≤ 10⁹'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 10000 && d.nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1e9),
    notes: [
      'After the first 1 comes 2. Nothing is bigger than 2, so it gets −1. The last 1 goes on at the front, passes the 1 there and finds the 2.',
      '3 passes 1 and 2 and finds 4. 1 finds 2, and 2 finds 4. Nothing is bigger than 4. The last 2 goes on at the front and finds 3.',
      '5 is the biggest number. Each of the others finds no bigger number up to the end, goes on at the front and finds the 5.',
    ],
  },
  ask: 'The array is a circle: after the last value comes the first one again. For every value, find the first bigger value met when walking forward around the circle. Use −1 if no bigger value exists.',
  signals: ['Next bigger value for every position: a stack of waiting indexes.', 'The array is circular, so the search may continue from the start.'],
  hints: ['Without the circle this is the plain next bigger value problem. What is still missing after one pass?', 'The indexes left on the stack may find their answer at the start of the array. A second walk over the same values can answer them.', 'Run the loop for 2n steps and read index k % n. Pop while the top is smaller. Push an index only during the first n steps.'],
  idea: 'Walking the array twice is the same as walking the circle once from every start. A waiting index meets the values in the order of the circle, so the first bigger one is its answer. After the second walk it has met every other value. If it still waits, no bigger value exists. Pushing only in the first walk means each index is answered once.',
  steps: ['Fill the result with −1 and make an empty stack of indexes.', 'Loop k from 0 to 2n − 1 and set i = k % n.', 'While the value at the top index is smaller than nums[i], pop it and store nums[i] as its answer.', 'If k < n, push i.', 'Indexes still on the stack hold the largest value. They keep −1.'],
  key: 'Walk the circle twice, so every value sees all the others.',
  recap: ['Start with −1 everywhere: it means "no greater value".', 'Keep a stack of waiting indexes: go around the array two times.', 'A greater value comes: it answers every smaller value on top of the stack.', 'Push only in the first round: in the second round the waiting ones just get answers.'],
  cx: 'O(n) time for n numbers: the loop runs 2n times, and each index is pushed once and popped at most once. O(n) space: the stack holds at most n indexes, and the result has n values.',
  traps: ['Walking the array only once. An index whose bigger value stands before it in the array then keeps −1 by mistake.', 'Popping on equal values. An equal value is not bigger, so use a strict comparison.', 'Reading nums[k] in place of nums[k % n]. In the second round that value does not exist, so no waiting index gets its answer.'],
  follow: 'Next Greater Element I (496) asks the same for a list of queries. Run the stack once on the big array and store each answer in a map.',
  fn: 'nextGreaterElements',
  code: [
    'function nextGreaterElements(nums) {',
    '  const n = nums.length, res = new Array(n).fill(-1), st = [];   // st: waiting indexes',
    '  for (let k = 0; k < 2 * n; k++) {',
    '    const i = k % n;                       // the second round starts again at 0',
    '    while (st.length && nums[st[st.length - 1]] < nums[i]) res[st.pop()] = nums[i];',
    '    if (k < n) st.push(i);                 // each index is pushed once only',
    '  }',
    '  return res;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 2, 1] }, { nums: [3, 1, 2, 4, 2] }, { nums: [5, 4, 3, 2] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 6), 1, 9) }),
  tests: [[{ nums: [1, 2, 1] }, [2, -1, 2]], [{ nums: [1, 2, 3, 4, 3] }, [2, 3, 4, -1, 4]], [{ nums: [5] }, [-1]], [{ nums: [2, 2, 2] }, [-1, -1, -1]], [{ nums: [5, 4, 3, 2, 1] }, [-1, 5, 5, 5, 5]]],
  brute: d => d.nums.map((v, i) => { for (let step = 1; step < d.nums.length; step++) { const w = d.nums[(i + step) % d.nums.length]; if (w > v) return w; } return -1; }),
  run(d) {
    const a = d.nums, n = a.length, F = [], s = rec(F), res = new Array(n).fill(-1), st = [];
    const show = i => [A('nums (after the last value comes the first again)', a, { cls: x => (x === i ? 'on' : st.includes(x) ? 'sel' : ''), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }), L('stack of waiting indexes (index: value)', st.map(x => `${x}: ${a[x]}`), 'stack'), A('res', res, { cls: x => (res[x] !== -1 ? 'hit' : '') })];
    s(2, 'res is −1 everywhere. The stack will hold the indexes that still wait for a bigger value.', show(-1), [['n', n]]);
    for (let k = 0; k < 2 * n; k++) {
      const i = k % n;
      s(4, k < n ? `First round: i = ${i}, value ${a[i]}.` : `Second round: k = ${k}, so i = ${k} % ${n} = ${i}. Value ${a[i]} is read again.`, show(i), [['k', k], ['i', i]]);
      let first = true, popped = 0;
      const top0 = st.length ? st[st.length - 1] : -1;
      const ask = top0 >= 0 && k < 6 ? { ask: { q: `The new value is ${a[i]}. The top of the stack is index ${top0} with value ${a[top0]}. What happens to index ${top0}?`, right: a[top0] < a[i] ? `It is popped: its answer is ${a[i]}` : 'It stays and keeps waiting', wrong: [a[top0] < a[i] ? 'It stays and keeps waiting' : `It is popped: its answer is ${a[i]}`, 'It is popped with the answer −1'] } } : {};
      while (st.length && a[st[st.length - 1]] < a[i]) {
        const j = st.pop(); res[j] = a[i]; popped++;
        s(5, `${a[j]} < ${a[i]}: index ${j} waited for a bigger value, and ${a[i]} is the first one. Pop it and set res[${j}] = ${a[i]}.`, show(i), [['k', k], ['i', i]], first ? ask : {});
        first = false;
      }
      if (k < n) { st.push(i); s(6, `${popped ? '' : top0 >= 0 ? `${a[top0]} on top is not smaller than ${a[i]}, so nothing is popped. ` : 'The stack is empty, so nothing is popped. '}k < n: push index ${i}. It now waits for a bigger value.`, show(i), [['k', k], ['i', i]], first ? ask : {}); }
      else s(6, `${popped ? '' : top0 >= 0 ? `${a[top0]} on top is not smaller than ${a[i]}, so nothing is popped. ` : 'The stack is empty. '}k = ${k} is not below n = ${n}, so index ${i} is not pushed a second time.`, show(i), [['k', k], ['i', i]], first ? ask : {});
    }
    s(8, st.length ? `${st.length === 1 ? '1 index stayed on the stack. It holds' : st.length + ' indexes stayed on the stack. They hold'} the largest value, so no value in the circle is bigger and res keeps −1 there. Return [${res.join(', ')}].` : `Return [${res.join(', ')}].`, show(-1), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 853,
  full: {
    text: [
      'Some cars drive on a road with one lane to the same target. Car i starts at position[i] and drives at speed[i]. All cars start at the same moment and drive toward target.',
      ['A car can never pass another car.', 'A faster car that reaches a slower car in front stays with it and drives at the speed of the slower car from then on.', 'Cars that drive together like this are one fleet. A car alone is a fleet too.', 'When a car reaches a fleet exactly at the target, it still belongs to this fleet.'],
      'Return how many fleets arrive at the target. Cars have no length: cars in one fleet are at the same place.',
    ],
    input: [['target', 'number', 'the place where the road ends'], ['position', 'number[]', 'the start place of each car, in any order'], ['speed', 'number[]', 'the speed of each car, in the same order as position']],
    output: ['number', 'how many fleets arrive at the target'],
    limits: ['1 ≤ number of cars ≤ 10⁵', '1 ≤ target ≤ 10⁶', '0 ≤ position[i] < target', 'No two cars start at the same place.', '1 ≤ speed[i] ≤ 10⁶', 'position and speed have the same length.'],
    fits: d => d.position.length >= 1 && d.position.length <= 100000 && d.position.length === d.speed.length && Number.isInteger(d.target) && d.target >= 1 && d.target <= 1000000 && d.position.every(v => Number.isInteger(v) && v >= 0 && v < d.target) && new Set(d.position).size === d.position.length && d.speed.every(v => Number.isInteger(v) && v >= 1 && v <= 1000000),
    notes: [
      'The cars from 10 and 8 meet exactly at the target at time 1: one fleet. The car from 3 reaches the slow car from 5: the second fleet. The car from 0 reaches nobody: the third fleet.',
      'The car from 4 is slow and arrives at time 6. The cars from 2 and 0 are faster and reach it on the way, so all three arrive together.',
      'There is only one car, and a car alone is one fleet.',
    ],
  },
  ask: 'Cars drive on one lane toward a target. Each has a start position and a speed. A car cannot pass. It slows down behind a slower car, and they continue as one fleet. Count the fleets that arrive.',
  signals: ['Things move in one direction and cannot pass each other.', 'Each car is blocked only by cars in front of it, so the order by position matters.'],
  hints: ['Forget the meetings on the road. If a car drove alone, when would it reach the target?', 'Compare that time with the car in front. A car that would arrive earlier or at the same time gets blocked and joins.', 'Sort the cars by position, nearest to the target first. Keep a stack of fleet arrival times. Push a time only if it is larger than the top.'],
  idea: 'The car nearest the target is never blocked. Look at a car behind it whose own time is not larger than the time of the fleet in front. Alone it would be at the target first or at the same moment, but it cannot pass. So it must reach that fleet and arrive with it. If its time is larger, it never reaches that fleet and leads a new one.',
  steps: ['For each car, compute the hours it needs alone: the distance left divided by its speed.', 'Sort the cars by start position, nearest to the target first.', 'Keep a stack with the arrival time of each fleet.', 'A car with more hours than the top cannot catch up. Push its hours as a new fleet.', 'Any other car joins the fleet on top, so nothing is pushed.', 'The answer is the size of the stack.'],
  key: 'A car joins the fleet in front if it would arrive earlier or at the same time.',
  recap: ['Sort the cars: nearest to the target first.', 'Compute the time each car needs alone: distance left divided by speed.', 'Longer than the fleet in front: it never catches up, so it starts a new fleet.', 'Not longer: it joins that fleet. The number of fleets is the answer.'],
  cx: 'O(n log n) time: the sort costs the most, and the loop after it is O(n). O(n) space for the sorted cars and the stack.',
  traps: ['Comparing a car with the car right in front of it. Compare with the fleet in front, which may be slower than that car.', 'Using a strict test for joining. Equal times mean they meet exactly at the target, and that counts as one fleet.', 'Rounding the hours down to whole numbers. A car with 2.5 hours behind a fleet with 2 hours is a new fleet, but after rounding it joins.'],
  follow: 'Only the top of the stack is ever read. So one variable with the slowest time so far is enough, and the extra space besides the sorted cars drops to O(1).',
  fn: 'carFleet',
  code: [
    'function carFleet(target, position, speed) {',
    '  const cars = position.map((p, i) => [p, (target - p) / speed[i]]);   // [start, hours]',
    '  cars.sort((a, b) => b[0] - a[0]);        // nearest to the target first',
    '  const st = [];                            // arrival hour of each fleet',
    '  for (const [, hours] of cars) {',
    '    if (!st.length || hours > st[st.length - 1]) st.push(hours);   // cannot catch up',
    '  }',
    '  return st.length;',
    '}',
  ],
  call: (f, d) => f(d.target, d.position, d.speed),
  presets: [{ target: 12, position: [10, 8, 0, 5, 3], speed: [2, 4, 1, 1, 3] }, { target: 10, position: [0, 4, 2], speed: [2, 1, 3] }, { target: 10, position: [3], speed: [3] }],
  gen: () => { const target = 8 + Math.floor(Math.random() * 8), n = 1 + Math.floor(Math.random() * 5), pos = []; while (pos.length < n) { const p = Math.floor(Math.random() * target); if (!pos.includes(p)) pos.push(p); } return { target, position: pos, speed: R(n, 1, 4) }; },
  tests: [[{ target: 12, position: [10, 8, 0, 5, 3], speed: [2, 4, 1, 1, 3] }, 3], [{ target: 10, position: [3], speed: [3] }, 1], [{ target: 100, position: [0, 2, 4], speed: [4, 2, 1] }, 1], [{ target: 10, position: [6, 8], speed: [3, 2] }, 2], [{ target: 10, position: [0, 4, 2], speed: [2, 1, 3] }, 1], [{ target: 10, position: [8, 6], speed: [1, 2] }, 1]],
  // Independent: no sort, no stack and no division. A car leads a fleet when every car in front of it needs strictly less time.
  brute: d => { let fleets = 0; for (let i = 0; i < d.position.length; i++) { let leads = true; for (let j = 0; j < d.position.length; j++) if (d.position[j] > d.position[i] && (d.target - d.position[j]) * d.speed[i] >= (d.target - d.position[i]) * d.speed[j]) leads = false; if (leads) fleets++; } return fleets; },
  run(d) {
    const T = d.target, F = [], s = rec(F), st = [], fleet = [];
    const cars = d.position.map((p, i) => [p, (T - p) / d.speed[i], d.speed[i]]);
    const show = at => [G(`cars (target at ${T})`, cars.map((c, r) => [{ v: c[0], c: r === at ? 'on' : '' }, { v: c[2], c: r === at ? 'on' : '' }, { v: hrs(c[1]), c: r === at ? 'on' : '' }, { v: fleet[r] === undefined ? '' : fleet[r], c: fleet[r] === undefined ? '' : 'hit' }]), { ch: ['start', 'speed', 'hours alone', 'fleet'] }), L('stack: arrival hour of each fleet', st.map(hrs), 'stack')];
    s(2, cars.length ? `Hours alone = (target − start) / speed. The first car in the input needs (${T} − ${cars[0][0]}) / ${cars[0][2]} = ${hw(cars[0][1])}.` : 'There are no cars.', show(-1), [['target', T]]);
    cars.sort((x, y) => y[0] - x[0]);
    s(3, 'Sort by start, nearest to the target first. Each car can only be blocked by cars above it in the table.', show(-1), [['target', T]]);
    s(4, 'The stack is empty. It will hold one arrival hour per fleet.', show(-1), [['fleets', 0]]);
    cars.forEach((c, r) => {
      const hours = c[1], top = st.length ? st[st.length - 1] : null, lead = top === null || hours > top;
      const ask = top !== null && r <= 4 ? { ask: { q: `The car at ${c[0]} needs ${hw(hours)} alone. The fleet in front arrives after ${hw(top)}. What happens?`, right: lead ? 'It never catches up: a new fleet' : 'It catches up and joins that fleet', wrong: [lead ? 'It catches up and joins that fleet' : 'It never catches up: a new fleet', 'It passes the fleet in front'] } } : {};
      if (lead) { st.push(hours); fleet[r] = st.length; s(6, top === null ? `The car at ${c[0]} is nearest to the target, so nothing blocks it. Push ${hrs(hours)}: fleet 1.` : `The car at ${c[0]} needs ${hw(hours)}, more than ${hrs(top)}. It cannot catch the fleet in front. Push ${hrs(hours)}: fleet ${st.length}.`, show(r), [['hours', hrs(hours)], ['fleets', st.length]], ask); }
      else { fleet[r] = st.length; s(6, `The car at ${c[0]} needs ${hw(hours)}, not more than ${hrs(top)}. It catches fleet ${st.length} and arrives with it after ${hw(top)}. Nothing is pushed.`, show(r), [['hours', hrs(hours)], ['fleets', st.length]], ask); }
    });
    s(8, `The stack holds ${plural(st.length, 'arrival hour')}, so ${st.length === 1 ? '1 fleet arrives' : st.length + ' fleets arrive'}.`, show(-1), [['fleets', st.length]], { end: true });
    F.res = st.length; return F;
  },
});

DSA.problem({
  num: 901,
  full: {
    text: [
      'Write a class that gets the price of a stock, one price per day. For each new price it must answer at once with the span of this day.',
      'The span is the length of the longest run of days that ends today and has no price above the price of today. The run has no gaps: go back day by day and stop before the first day with a higher price. Today itself always counts, so a span is at least 1. A day with an equal price counts too.',
      'Every call of next is one new day, right after the day of the call before.',
    ],
    methods: [['StockSpanner()', 'starts with no days'], ['next(price)', 'adds today with this price and returns the span of today']],
    limits: ['1 ≤ price ≤ 10⁵', 'At most 10⁴ calls of next are made.'],
    fits: d => d.ops.length <= 10000 && d.ops.every(([m, p]) => m === 'next' && Number.isInteger(p) && p >= 1 && p <= 100000),
    notes: [
      'For the price 75, the days with 75, 60, 70 and 60 count, and the 80 stops the run: span 4. For 85, only the first day with 100 is higher, so the span is 6.',
      'The second 3 is equal to the first one, so its span is 2. Both days with 5 count every day before them, because no price is above 5.',
      'The price falls every day, so the day before is always higher. Each span is 1.',
    ],
  },
  ask: 'Build a class that receives one stock price per day. For each new price, return its span: the number of days in a row, ending today, with a price not above today’s price.',
  signals: ['Values arrive one at a time and each needs an answer at once.', 'The span ends at the nearest earlier day with a bigger price.'],
  hints: ['The span stops at the last earlier day with a higher price. Which earlier days can still be that day for a future price?', 'A day with a price not above today’s can never stop a later span, because today stops it first. Such days can be thrown away.', 'Keep a stack of pairs: a price and its span. Pop every pair with a price not above the new price and add its span. Then push the new pair.'],
  idea: 'A popped day lies inside the span of the new day, and so do all days that the popped day had covered. So its stored span can be added whole. The prices left on the stack go down. So after the pops, the top is the nearest earlier day with a higher price.',
  steps: ['Keep a stack of pairs: price and span. The prices go down from bottom to top.', 'For a new price, start with span = 1 for today.', 'While the top price is not above the new price, pop it and add its span.', 'Push the new price with its span.', 'Return the span.'],
  key: 'A higher price swallows the lower days before it, together with their spans.',
  recap: ['Keep a stack of prices with their spans: the prices go down toward the top.', 'New price: its span starts at 1 for today.', 'Top price is lower or equal: take it off and add its whole span.', 'Push the new price: with its span, and return the span.'],
  cx: 'O(1) amortised time for each call, which means on average over all calls: every price is pushed once and popped at most once. O(n) space for n calls: when the price falls every day, no pair is popped.',
  traps: ['Popping only smaller prices. An equal price belongs to the span, so the test must pop equal prices too.', 'Storing only prices. Without the stored span, the days already popped are lost and the count is too small.', 'Starting span at 0. Today always counts.'],
  follow: 'You can store indexes in place of spans: after the pops, the span is today’s index minus the index on top. For an empty stack, use −1 as that index. Both versions are O(1) amortised.',
  fn: 'StockSpanner',
  code: [
    'class StockSpanner {',
    '  constructor() {',
    '    this.st = [];                  // pairs [price, span]; prices go down toward the top',
    '  }',
    '  next(price) {',
    '    let span = 1;                  // today counts',
    '    while (this.st.length && this.st[this.st.length - 1][0] <= price) {',
    '      span += this.st.pop()[1];    // take over all days that price covered',
    '    }',
    '    this.st.push([price, span]);',
    '    return span;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['next', 100], ['next', 80], ['next', 60], ['next', 70], ['next', 60], ['next', 75], ['next', 85]] },
    { init: [], ops: [['next', 3], ['next', 3], ['next', 5], ['next', 2], ['next', 5]] },
    { init: [], ops: [['next', 9], ['next', 7], ['next', 4]] },
  ],
  gen: () => ({ init: [], ops: R(1 + Math.floor(Math.random() * 7), 1, 9).map(p => ['next', p]) }),
  tests: [
    [{ init: [], ops: [['next', 100], ['next', 80], ['next', 60], ['next', 70], ['next', 60], ['next', 75], ['next', 85]] }, [1, 1, 1, 2, 1, 4, 6]],
    [{ init: [], ops: [['next', 5]] }, [1]],
    [{ init: [], ops: [['next', 3], ['next', 3], ['next', 3]] }, [1, 2, 3]],
    [{ init: [], ops: [['next', 1], ['next', 2], ['next', 3], ['next', 1]] }, [1, 2, 3, 1]],
  ],
  // Independent: keep every price and count backward from today.
  brute: d => { const seen = []; return d.ops.map(op => { seen.push(op[1]); let count = 0; for (let j = seen.length - 1; j >= 0 && seen[j] <= op[1]; j--) count++; return count; }); },
  run(d) {
    const prices = d.ops.map(op => op[1]), F = [], s = rec(F), st = [], out = []; let pops = 0;
    const show = (day, span) => [B('prices, one call to next for each day', prices, { cls: x => (x === day ? 'on' : x < day && x > day - span ? 'sel' : x < day || day < 0 ? 'pre' : ''), ptrs: day >= 0 && day < prices.length ? [{ n: 'today', i: day, c: 'p1' }] : [] }), L('stack (price × span)', st.map(p => `${p[0]} × ${p[1]}`), 'stack'), L('returned spans', out)];
    s(3, 'The constructor makes an empty stack. It will hold pairs of a price and its span.', show(prices.length ? 0 : -1, 0).slice(1), []);
    prices.forEach((price, day) => {
      let span = 1, first = true;
      s(6, `next(${price}): today always counts, so span = 1.`, show(day, span), [['price', price], ['span', span]]);
      const top0 = st.length ? st[st.length - 1] : null;
      const ask = top0 && day <= 5 && (top0[0] > price || pops++) ? { ask: { q: `The new price is ${price}. The top of the stack is price ${top0[0]} with span ${top0[1]}. What happens?`, right: top0[0] <= price ? `Pop it and add ${top0[1]} to span` : 'It stays: the span stops here', wrong: others(top0[0] <= price ? `Pop it and add ${top0[1]} to span` : 'It stays: the span stops here', ['It stays: the span stops here', `Pop it and add ${top0[1]} to span`, 'Pop it and add 1 to span', 'Pop it and add nothing']) } } : {};
      while (st.length && st[st.length - 1][0] <= price) {
        const p = st.pop(); span += p[1];
        s(8, `${p[0]} is not above ${price}. Pop it and take over the ${plural(p[1], 'day')} it covered: span = ${span}.`, show(day, span), [['price', price], ['span', span]], first ? ask : {});
        first = false;
      }
      const stop = st.length ? `${st[st.length - 1][0]} on top is above ${price}, so the span stops there.` : 'The stack is empty: no earlier price is higher.';
      st.push([price, span]);
      s(10, `${stop} Push ${price} with span ${span}.`, show(day, span), [['price', price], ['span', span]], first ? ask : {});
      out.push(span);
      s(11, `Return ${span}: ${span > 1 ? `the last ${span} days have a price not above ${price}` : day ? `the day before has the higher price ${prices[day - 1]}, so only today counts` : 'today is the first day'}.`, show(day, span), [['price', price], ['span', span]]);
    });
    s(11, `All calls are done. The returned spans are [${out.join(', ')}].`, show(-1, 0), [], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 907,
  full: {
    text: [
      'You get an array arr of positive numbers.',
      'A subarray is a part of the array without gaps: one or more numbers that stand next to each other. Two subarrays with different start or end places are both counted, even when they hold the same numbers.',
      'Take the smallest number of every subarray and add all of them together.',
      'The sum can be very big, so return the remainder after dividing it by 1,000,000,007.',
    ],
    input: [['arr', 'number[]', 'the numbers; repeats are allowed']],
    output: ['number', 'the sum of the smallest numbers, modulo 1,000,000,007'],
    limits: ['1 ≤ arr.length ≤ 3 × 10⁴', '1 ≤ arr[i] ≤ 3 × 10⁴'],
    fits: d => d.arr.length >= 1 && d.arr.length <= 30000 && d.arr.every(v => Number.isInteger(v) && v >= 1 && v <= 30000),
    notes: [
      'The four single numbers add 3 + 1 + 2 + 4 = 10. The pairs add 1 + 1 + 2 = 4. The two parts of length 3 add 1 + 1, and the whole array adds 1. Together that is 17.',
      'The single numbers add 7. The pairs add 2 + 1 + 1 = 4. The parts of length 3 add 1 + 1, and the whole array adds 1. Together that is 14.',
      'The single numbers add 6. The pairs [1, 2] and [2, 3] add 1 + 2, and the whole array adds 1. Together that is 10.',
    ],
  },
  ask: 'A subarray is a part of an array without gaps. Take every subarray and write down its smallest value. Return the sum of all these smallest values, modulo 1,000,000,007.',
  signals: ['A sum over all subarrays, where listing them is O(n²).', 'Each value is the minimum of a block that ends at the nearest smaller value on each side.'],
  hints: ['Turn the question around. Do not ask for the minimum of each subarray. Ask in how many subarrays each value is the minimum.', 'A value is the minimum while the subarray does not reach a smaller value on either side. So it needs a left border and a right border.', 'Keep a stack of indexes with rising values. A popped index has its right border at i and its left border at the new top. Add value × left choices × right choices.'],
  idea: 'Every subarray has one minimum, so counting per value covers each subarray once. A subarray with minimum at mid may start anywhere after the left border and end anywhere before the right border. The right side stops at an equal value and the left side does not. So a subarray with several equal minimums counts only for the last one.',
  steps: ['Keep a stack of indexes whose values go up.', 'Loop i from 0 to n. At i = n use a value below all others, so every index gets popped.', 'While the top value is not below the current value, pop it. Call it mid.', 'The new top is the left border, or −1 if the stack is empty. The right border is i.', 'Add arr[mid] × (mid − left) × (i − mid) to the total, modulo 1e9 + 7.', 'Push i.'],
  key: 'For each value, count the subarrays in which it is the minimum.',
  recap: ['Find the nearest smaller value on both sides: a stack with rising values gives both.', 'A value leaves the stack: the new value is its right border, the one below it is its left border.', 'Count its subarrays: choices for the start times choices for the end.', 'Add value times count: use the remainder of 1 000 000 007.'],
  cx: 'O(n) time for n numbers: each index is pushed once and popped once. O(n) space: when the values rise, all indexes wait on the stack.',
  traps: ['Treating equal values the same way on both sides. For [2, 2] the answer is 6. If both sides stop at an equal value, you get 4. If both go past it, you get 8.', 'Multiplying by the width between the borders. That counts cells, not subarrays: 2 starts and 3 ends make 6 subarrays, but the width is only 4.', 'Forgetting the modulo, because small tests pass without it. 300 values of 30,000 already add up to 1,354,500,000. With 32-bit integers, one product can be too big even before the modulo.'],
  follow: 'Sum of Subarray Ranges (2104) is the sum of maximums minus the sum of minimums. Run this twice without the modulo. For the maximums, turn the comparison around and use +Infinity at the end.',
  fn: 'sumSubarrayMins',
  code: [
    'function sumSubarrayMins(arr) {',
    '  const MOD = 1e9 + 7, n = arr.length, st = [];       // st: indexes, values going up',
    '  let total = 0;',
    '  for (let i = 0; i <= n; i++) {',
    '    const cur = i < n ? arr[i] : -Infinity;            // the last round empties the stack',
    '    while (st.length && arr[st[st.length - 1]] >= cur) {',
    '      const mid = st.pop();                             // i is its right border',
    '      const left = st.length ? st[st.length - 1] : -1;  // the new top is its left border',
    '      total = (total + arr[mid] * (mid - left) * (i - mid)) % MOD;',
    '    }',
    '    st.push(i);',
    '  }',
    '  return total;',
    '}',
  ],
  call: (f, d) => f(d.arr),
  presets: [{ arr: [3, 1, 2, 4] }, { arr: [2, 2, 1, 2] }, { arr: [1, 2, 3] }],
  gen: () => ({ arr: R(1 + Math.floor(Math.random() * 6), 1, 9) }),
  tests: [[{ arr: [3, 1, 2, 4] }, 17], [{ arr: [11, 81, 94, 43, 3] }, 444], [{ arr: [7] }, 7], [{ arr: [2, 2] }, 6], [{ arr: [1, 1, 1] }, 6], [{ arr: [30000, 29999, 29998, 29997] }, 299980],
    // The modulo needs about 260 values within the limits, too many frames for a test here. 300 times 30000 gives 354499993.
    [{ arr: [1, 3, 1] }, 8]],
  brute: d => { let total = 0n; for (let i = 0; i < d.arr.length; i++) for (let j = i; j < d.arr.length; j++) total += BigInt(Math.min(...d.arr.slice(i, j + 1))); return Number(total % 1000000007n); },
  run(d) {
    const a = d.arr, n = a.length, MOD = 1e9 + 7, F = [], s = rec(F), st = [], parts = []; let total = 0, asked = 0, first = true;
    const show = (i, mid, left) => [A('arr', a, { cls: x => (x === mid ? 'on' : mid >= 0 && x > left && x < i ? 'sel' : st.includes(x) ? 'r2' : ''), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }), L('stack (index: value)', st.map(x => (x < n ? `${x}: ${a[x]}` : `${x}: end`)), 'stack'), L('added to total (value × subarrays)', parts)];
    s(3, 'The stack will hold indexes whose values go up. An index is popped when both of its borders are known.', show(-1, -1, -1), [['total', total]]);
    for (let i = 0; i <= n; i++) {
      const cur = i < n ? a[i] : -Infinity;
      s(5, i < n ? `cur = arr[${i}] = ${cur}.` : `i = ${n} is past the end. cur is below every value, so everything left on the stack gets popped.`, show(i, -1, -1), [['i', i], ['cur', i < n ? cur : '−∞'], ['total', total]]);
      while (st.length && a[st[st.length - 1]] >= cur) {
        const mid = st.pop(), left = st.length ? st[st.length - 1] : -1, lc = mid - left, rc = i - mid, cnt = lc * rc;
        const ask = asked < 3 && !first && cnt > 1 ? { ask: { q: `Index ${mid} (value ${a[mid]}) is popped. A subarray with this minimum can start in ${plural(lc, 'place')} and end in ${plural(rc, 'place')}. How many subarrays is that?`, right: String(cnt), wrong: others(cnt, [lc + rc, i - left - 1, cnt + 1, cnt + 2]) } } : {};
        if (ask.ask) asked++; first = false;
        total = (total + a[mid] * lc * rc) % MOD; parts.push(`${a[mid]} × ${cnt}`);
        s(9, `Pop index ${mid}, value ${a[mid]}. Left border ${left === -1 ? '−1 (none)' : left}, right border ${i}: it is the minimum of ${lc} × ${rc} = ${plural(cnt, 'subarray')} inside the marked cells. Add ${a[mid]} × ${cnt} = ${a[mid] * cnt}. total = ${total}.${a[mid] === cur ? ` Subarrays that reach the equal ${cur} at index ${i} are counted later.` : ''}`, show(i, mid, left), [['i', i], ['mid', mid], ['left', left], ['total', total]], ask);
      }
      st.push(i);
      s(11, i < n ? `Push index ${i}. The values on the stack still go up.` : `Push ${n} as the code does. The loop ends now, so it is never read.`, show(i, -1, -1), [['i', i], ['total', total]]);
    }
    s(13, `Every subarray was counted once, for its minimum. The sum is ${total}.`, [A('arr', a, { cls: () => 'pre' }), L('added to total (value × subarrays)', parts)], [['total', total]], { end: true });
    F.res = total; return F;
  },
});
})();
