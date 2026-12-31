// Foundations: how to count the cost of code, and how to solve a problem: everything on the topic page but the problems. The rules are in the dsa-course skill, section 3g.
DSA.topic('found', {
  n: 'Foundations: speed, memory and method',
  sum: 'Start here. You learn to say how fast a piece of code is and how much memory it needs, without running it. You learn to read from the problem how fast your code must be. And you get six steps for every new problem.',
  sig: [
    'How the number of steps grows when the input grows: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)',
    'How to count the steps of loops and of recursion',
    'What the limits in a problem tell you',
    'Which short JavaScript calls hide a whole loop',
  ],
  idea: [
    {
      h: 'Count steps, not seconds',
      p: [
        'Seconds depend on the computer. So we count steps: one read, one comparison or one addition is one step. The size of the input is called `n`, for example the length of an array.',
        'One question matters most: what happens to the steps when `n` doubles? The big O names the answer.',
      ],
      see: () => {
        const ns = [1, 2, 4, 8, 16], rows = [ns.map(() => 1), ns.map(n => Math.log2(n)), ns, ns.map(n => n * Math.log2(n)), ns.map(n => n * n), ns.map(n => 2 ** n)];
        const p = (k, note) => ({ note, panels: [G('Steps for each n', rows.slice(0, k + 1).map((r, i) => r.map(v => ({ v: v.toLocaleString('en-US'), c: i === k ? 'hit' : '' }))), { rh: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'].slice(0, k + 1), ch: ns.map(n => (n === 1 ? 'n = 1' : String(n))) })] });
        return [
          p(0, 'O(1), constant: n does not matter. Example: read one place of an array.'),
          p(1, 'O(log n): when n doubles, you need one step more. Example: throw away half of the values at every step.'),
          p(2, 'O(n): double the input, double the steps. Example: one walk over the array.'),
          p(3, 'O(n log n): for a large n, a little more than double. Example: a good sorting method.'),
          p(4, 'O(n²): double the input, four times the steps. Example: compare every value with every value.'),
          p(5, 'O(2ⁿ): one more value doubles the steps. Example: try every choice of items. With 16 values that is 65,536 choices.'),
        ];
      },
    },
    {
      h: 'The same costs for a large input',
      p: ['For a small n every method is fast. The difference shows when n is large.'],
      table: [
        ['Cost', 'n = 1,000', 'n = 1,000,000'],
        ['O(log n)', 'about 10', 'about 20'],
        ['O(n)', '1,000', '1 million'],
        ['O(n log n)', 'about 10,000', 'about 20 million'],
        ['O(n²)', '1 million', '1 million times 1 million'],
        ['O(2ⁿ)', 'a number with 302 digits', 'never ends'],
      ],
      keep: 'A better big O wins more than a faster computer.',
    },
    {
      h: 'The limits tell you the allowed cost',
      p: ['Plan with about 100 million simple steps in one second. Put the largest n into a cost, and you see what still fits. `n!` means 1 × 2 × 3 and so on up to n: the number of orders of n items.'],
      table: [
        ['n up to', 'Allowed', 'What you can do'],
        ['10', 'O(n!)', 'try every order'],
        ['20', 'O(2ⁿ)', 'try every choice of items'],
        ['500', 'O(n³)', 'three loops, one inside the other'],
        ['5,000', 'O(n²)', 'compare all pairs'],
        ['1,000,000', 'O(n log n) or O(n)', 'sort, or walk a few times'],
        ['1,000,000,000', 'O(log n) or O(1)', 'halve again and again, or use a formula'],
      ],
    },
    {
      h: 'Count a loop inside a loop',
      p: ['Do not only look at the shape of the code. Ask how often the innermost line runs in the whole run. Each coloured cell is one run of that line, for n = 5.'],
      see: () => {
        const g = (f, rh, ch) => G('', [0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4].map(c => ({ v: f(r, c) ? '•' : '', c: f(r, c) ? 'hit' : '' }))), { rh: [0, 1, 2, 3, 4].map(i => rh + i), ch: [0, 1, 2, 3, 4].map(i => ch + i) });
        const way = new Set(['0,0', '1,0', '2,0', '2,1', '3,1', '4,1', '4,2', '4,3', '4,4']);
        return [
          { note: 'Both loops go over all n values. 5 × 5 = 25 runs. In general n × n, so O(n²).', panels: [g(() => true, 'i', 'j')] },
          { note: 'The inner loop starts at i + 1, so each pair is met once. 10 runs, in general n(n − 1) / 2. That is about half of n², but it still grows about four times when n doubles. O(n²).', panels: [g((r, c) => c > r, 'i', 'j')] },
          { note: 'Here l never goes back. r moves right, and sometimes l moves too. The two make a path, not a full square. At most 2n runs: O(n), even with a while inside a for.', panels: [g((r, c) => way.has(r + ',' + c), 'r', 'l')] },
          { note: 'Here n is halved in each round: 16, 8, 4, 2, 1. Four halvings, and nothing is left to do. O(log n).', panels: [L('n', [16, 8, 4, 2, 1])] },
        ];
      },
      keep: 'Inside each other: multiply. One after another: add, and keep only the largest part.',
    },
    {
      h: 'Recursion: count the calls',
      p: ['A function that calls itself has no loop to count. So count the calls, and multiply by the work in one call. Here `f(n)` calls `f(n - 1)` twice and stops at `f(0)`.'],
      see: () => {
        const t = buildTree([2, 1, 1, 0, 0, 0, 0]), p = (note, on, cls) => ({ note, panels: [TR('f(2) and the calls it makes', t, i => (on(i) ? cls : ''))] });
        return [
          p('The first call is f(2). It calls f(1) twice.', i => i === 0, 'hit'),
          p('Each f(1) calls f(0) twice. The levels have 1, 2 and 4 calls: 7 in all.', () => true, 'hit'),
          p('Every larger n adds one level, twice as wide as the last one. f(10) makes 2,047 calls, f(20) more than 2 million. O(2ⁿ).', i => i > 2, 'hit'),
          p('Now the memory. A call waits until the calls inside it are finished. So only one path is open at a time: 3 calls here, n + 1 in general. O(n) memory.', i => i === 0 || i === 1 || i === 3, 'sel'),
        ];
      },
      keep: 'Time: all calls. Memory: only the calls that wait at the same time.',
    },
    {
      h: 'Memory: count what you keep',
      p: [
        'Memory grows like time, and has the same names. A few variables are O(1). A copy of the array, or a map with an entry for each value, is O(n). Waiting calls count too, as the last picture shows.',
        'The input and the answer are usually not counted. In an interview, say what you count. Often you pay memory to save time: remember values instead of searching for them again.',
      ],
    },
  ],
  groups: [
    { n: 'Speed and memory', hint: 'before and after you write code', s: [0, 1, 3] },
    { n: 'Solving a problem', hint: 'the same steps every time', s: [2] },
  ],
  core: [],
  strat: [
    {
      n: 'Read the speed limit from n',
      cue: 'The limits, before any method',
      when: 'Always, before you pick a method. Look for the lines with the limits, such as “1 ≤ n ≤ 10^5”. 10^5 means 100,000. In an interview, ask for them.',
      idea: 'Problems are made so that the good method fits the limits and the slow one does not. So the largest n tells you which cost you need. Plan with 100 million simple steps in one second. Real steps can be faster or slower, but the wrong cost is not a little too slow. It is often a thousand times too slow.',
      ex: 'n = 100,000. n² is 10 billion steps, by this rule about 100 seconds: too slow. n log n is about 1.7 million steps, about 0.02 seconds: fine.',
      cx: 'Thinking about the limits takes a minute. Writing a method that is too slow takes the whole interview.',
      trap: 'Coding the first idea and reading the limits later. Comparing all pairs is right on the small example. With n = 100,000 it makes about 5 billion comparisons and runs out of time.',
      steps: [
        'Read the limits: the largest n, the range of the values, the number of questions to answer.',
        'Put the largest n into the cost of your idea. How many steps is that?',
        'More than about 100 million: drop the idea before you write code.',
        'Take the allowed cost from the table in “The idea”. Look for a method with that cost.',
      ],
      anim: null,
    },
    {
      n: 'Count the steps in your code',
      cue: 'The cost of a solution, in time and memory',
      when: 'After you write any solution, and before you say its cost out loud.',
      idea: 'The line that runs most often decides the cost, because everything else adds less. A constant such as 2 or 10 is dropped, because it does not change what happens when n doubles. For the same reason only the largest part stays: for a large n, n² is far more than 3n.',
      ex: 'n = 1,000. Two nested loops: 1,000 × 1,000 = 1,000,000 steps, O(n²). Two loops one after another: 1,000 + 1,000 = 2,000 steps. That is 2n, so O(n).',
      cx: 'Three shapes of recursion. One call on half of the input: O(log n). Two calls on a half each, plus a walk over all n values: O(n log n). Two calls on n − 1: O(2ⁿ).',
      trap: 'Seeing a while loop inside a for loop and saying O(n²). If the inner index never goes back, it moves at most n times in the whole run. Together that is at most 2n steps, so O(n).',
      steps: [
        'Find the line that runs most often, usually in the innermost loop.',
        'Count its runs: nested loops multiply, loops one after another add.',
        'An index that only moves forward: count all its moves together, at most n.',
        'Recursion: number of calls × work in one call.',
        'Keep the largest part and drop constants: 2n² + 3n becomes O(n²).',
        'Memory: add up what you keep at the same time: copies, maps, and calls that wait.',
      ],
      anim: null,
    },
    {
      n: 'Six steps for every problem',
      cue: 'A new problem, and no idea yet',
      when: 'Every problem, at home and in the interview. Say the steps out loud: the interviewer can only judge what they hear.',
      idea: 'The slow solution is not a waste. It shows that you understood the problem, and its repeated work shows you what to improve. Most fast methods in this course are the slow one without the repeated work.',
      ex: 'Find two values with a given sum. The slow way checks every pair: n² steps. The repeated work: for each value we search the array again for its partner. The fix: keep the seen values in a map. One lookup per value makes O(n).',
      cx: 'In an interview of 45 minutes, plan about 2, 3, 5, 10, 15 and 8 minutes for the six steps.',
      trap: 'Starting to code straight away. You may solve a different problem, or finish a method that is too slow. Then there is no time left to start again.',
      steps: [
        'Say the problem in your own words with one example. Check what must be returned.',
        'Ask for the limits. Work out which cost is allowed.',
        'Say the slow solution and its cost.',
        'Name the work that is repeated. Pick a tool that removes it, and say why no answer is lost.',
        'Write the code.',
        'Walk through the example by hand. Then try the smallest input, such as an empty array. State time and memory.',
      ],
      anim: null,
    },
    {
      n: 'Hidden costs in JavaScript',
      cue: 'A built-in call inside a loop',
      when: 'A built-in call stands inside a loop, or you sort, or you use deep recursion.',
      idea: 'A short call can hide a whole loop. On an array of n values, shift, unshift, splice, includes, indexOf and slice can each cost n steps. Inside a loop you pay that again and again. sort costs O(n log n). A lookup in a Map or a Set costs O(1) on average.',
      ex: 'A queue of 160,000 values. Emptying it with shift() moves the other values forward each time, and took about 2 seconds in our test. Reading it with a head index took about 1 millisecond.',
      cx: 'One O(n) call inside a loop of n rounds makes O(n²). In the same test, 100,000 calls of includes took about 1 second, and a Set took 4 milliseconds.',
      trap: 'Calling sort() on numbers without a compare function: [10, 9, 1] becomes [1, 10, 9]. Another one is deep recursion: a small function that adds up an array crashed at about 10,000 calls with a RangeError.',
      steps: [
        'Look at every built-in call inside a loop. Ask: does it walk over the whole array?',
        'Replace shift() with a head index: read q[head], then head++.',
        'Replace includes or indexOf with a Set or a Map.',
        'Copies cost n steps too: slice, [...a] and concat.',
        'Sort numbers with (x, y) => x - y.',
        'If recursion can go thousands of calls deep, use a loop with your own stack.',
      ],
      anim: null,
    },
  ],
  traps: [
    'a.sort() without a compare function sorts as text: [10, 9, 1] becomes [1, 10, 9]',
    'Whole numbers are exact only up to 2^53 − 1. Above that, 2 ** 53 === 2 ** 53 + 1 is true. Use BigInt when you must',
    'Array(n).fill([]) puts the same inner array in every place',
    '-1 % 5 is −1 in JavaScript, not 4. To go around in a circle, use ((i % n) + n) % n',
    'Bit operators such as | and << work on 32-bit signed numbers: 1 << 31 is negative',
    'Math.max(...a) crashes for a very long array. In our test 120,000 values were fine, and 125,000 were too many. Use a loop',
  ],
  quiz: [
    { q: 'What is the time cost of this code?', code: ['for (let i = 0; i < n; i++) total += a[i];', 'for (let i = 0; i < n; i++) {', '  for (let j = i + 1; j < n; j++) if (a[i] === a[j]) pairs++;', '}'], right: 'O(n²)', wrong: ['O(n)', 'O(n log n)', 'O(n³)'], e: 'The first loop adds n steps. The two nested loops compare each pair once: n(n − 1) / 2 steps. The largest part stays, and the half is dropped.' },
    { q: 'What is the time cost of this loop?', code: ['let i = n;', 'while (i > 1) i = Math.floor(i / 2);'], right: 'O(log n)', wrong: ['O(n)', 'O(n / 2)', 'O(1)'], e: 'Each round throws away half. Even a million is down to 1 after 19 rounds. O(n / 2) would be a loop that goes in steps of 2, and that is O(n).' },
    { q: 'The array is sorted. What is the time cost?', code: ['let l = 0;', 'for (let r = 0; r < n; r++) {', '  while (a[r] - a[l] > 10) l++;', '}'], right: 'O(n), because l never goes back', wrong: ['O(n²), because a loop stands inside a loop', 'O(n log n), because the array is sorted', 'O(1), because there are only two variables'], e: 'Count the moves of l in the whole run, not in one round. l only grows and never passes r, so it moves less than n times. Together less than 2n steps.' },
    { q: 'All values in a are different. What is the time cost?', code: ['const out = [];', 'for (const x of a) {', '  if (!out.includes(x)) out.push(x);', '}'], right: 'O(n²)', wrong: ['O(n)', 'O(n log n)', 'O(1)'], e: 'includes walks over out, and out gets longer: 0, 1, 2 and so on up to n − 1 steps. A Set answers the same question in one step, so the loop becomes O(n).' },
    { q: 'n can be 100,000. Your idea compares all pairs. What does that mean?', right: 'About 5 billion comparisons: too slow', wrong: ['About 100,000 comparisons: fast', 'About 1.7 million comparisons: fast', 'About 50 million comparisons: still fine'], e: 'n(n − 1) / 2 is about 5 billion for n = 100,000. Look for a method with O(n log n) or O(n).' },
    { q: 'You must choose some of the items, and the problem says n ≤ 20. What does this small limit tell you?', right: 'Trying every choice is fast enough', wrong: ['Trying every order is fast enough', 'The method must be O(log n)', 'Any method is fast enough'], e: '2²⁰ is about 1 million choices. But 20 items have more than 2 billion billion orders, so O(n!) is far too slow.' },
    { q: 'How much extra memory does this function need for n values?', code: ['function sum(a, i = 0) {', '  if (i === a.length) return 0;', '  return a[i] + sum(a, i + 1);', '}'], right: 'O(n), because n calls wait at once', wrong: ['O(1), because it makes no array', 'O(n²), because each call copies a', 'O(log n), because calls are cheap'], e: 'Every call waits for the next one before it can add. The array is not copied: all calls look at the same one. For a long array this crashes, and a loop does not.' },
    { q: 'f(10) makes 2,047 calls. About how many calls does f(11) make?', code: ['function f(n) {', '  if (n === 0) return;', '  f(n - 1);', '  f(n - 1);', '}'], right: 'About 4,100', wrong: ['About 2,050', 'About 2,250', 'About 4 million'], e: 'f(11) calls f(10) twice, plus itself: 2 × 2,047 + 1 = 4,095. One more value doubles the work. That is what O(2ⁿ) means.' },
    { q: 'What does this code print?', code: ['console.log([10, 9, 1].sort());'], right: '[1, 10, 9]', wrong: ['[1, 9, 10]', '[10, 9, 1]', '[9, 10, 1]'], e: 'Without a compare function, sort compares the values as text, and "10" comes before "9". Write sort((x, y) => x - y).' },
    { q: 'In an interview you see only a slow solution. What do you do first?', right: 'Say it with its cost, and look for repeated work', wrong: ['Stay silent until you have a fast one', 'Write its full code at once, and improve that later', 'Say that you do not know the answer'], e: 'The slow solution shows that you understood the problem. Its repeated work points to the fast one. Code comes after the method is chosen.' },
  ],
});
