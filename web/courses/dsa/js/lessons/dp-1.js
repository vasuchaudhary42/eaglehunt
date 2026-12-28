// Full lessons for js/problems/dp-1.js: the first dynamic programming problems. 70 explains the idea from zero; the others add one point each.
(() => {
// One table of stored numbers. cols: the headings. rows: lists of values, null = not known yet. cls(row, column) -> class.
const table = (label, cols, rows, cls = () => '', rh) => G(label, rows.map((r, i) => r.map((v, j) => ({ v: v === null ? '·' : v, c: cls(i, j) || '' }))), { ch: cols, rh });
const mark = m => (i, j) => m[`${i}${j}`] || '';   // { '02': 'on' } -> row 0, column 2
const tight = t => String(t).replace(/ /g, '\u00a0');   // keeps a text in a cell on one line
const upTo = n => Array.from({ length: n + 1 }, (_, i) => i);
const fib = n => { let a = 0, b = 1; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; return a; };   // counts the calls of the plain recursions

// 70: the calls of ways(4). The number in a circle is the step that the call asks about. Places in the tree, row by row:
// 0: 4 | 1: 3, 2: 2 | 3: 2, 4: 1, 5: 1, 6: 0 | 7: 1, 8: 0
const calls70 = (label, cls) => TR(label, buildTree([4, 3, 2, 2, 1, 1, 0, 1, 0]), i => cls[i]);
const last70 = (label, c1, c2) => G(label, [['1 + 1 + 1', 1], ['1 + 2', 1], ['2 + 1', 1], ['1 + 1', 2], ['2', 2]].map(([a, b]) => [{ v: tight(a), c: b === 1 ? c1 : c2 }, { v: b, c: b === 1 ? c1 : c2 }]), { ch: ['moves before', 'last move'].map(tight) });

DSA.lesson(70, {
  hand: {
    preset: 1,
    ask: 'The top is 3 steps up. How many different ways are there to climb it?',
    why: 'The ways are 1 + 1 + 1, 1 + 2 and 2 + 1. No other list of 1s and 2s adds up to 3.',
    wrong: [
      [2, 'This counts 1 + 2 and 2 + 1 as one way. The order of the moves matters here, so they are two ways.'],
      [4, 'This also counts 2 + 2. That list climbs 4 steps, and you must land exactly on step 3.'],
    ],
  },
  ideas: [
    {
      name: 'Ask about the last move', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'How did you get onto step n? Your last move came from step n − 1 or from step n − 2. So let the function ask itself for these two counts and add them. Step 0 needs no climbing, so return 0.',
      code: ['function climbStairs(n) {', '  if (n === 0) return 0;', '  if (n === 1) return 1;', '  return climbStairs(n - 1) + climbStairs(n - 2);', '}'],
      fails: { d: { n: 3 }, why: 'The rule is right, but one start value is wrong. A 2-step move from step 0 lands on step 2, and that is a real way. With 0 for step 0 it is never counted, and every larger answer gets too small.' },
      learn: 'Step 0 counts as 1 way: you stand there without any move.',
    },
    {
      name: 'Store each answer', cx: ['O(n)', 'O(n)'],
      say: 'With 1 for step 0 the answers are right. But step 5 asks for steps 4 and 3, and step 4 asks for step 3 again. For 45 steps this makes over 3 billion calls. So write down each answer the first time.',
      code: ['function climbStairs(n) {', '  const known = [1, 1];               // known[i] = ways to reach step i', '  const ways = i => {', '    if (known[i] === undefined) known[i] = ways(i - 1) + ways(i - 2);', '    return known[i];', '  };', '  return ways(n);', '}'],
      extra: 'It is right and fast. But it keeps all n answers, and up to n calls wait for each other.',
      learn: 'The answer for a step needs only the answers for the two steps before it.',
    },
  ],
  best: { name: 'Two numbers', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'How do you find the rule? Ask: what was the last move? Here are all 5 ways to reach step 4, one in each line. Three of them end with a 1-step move, which starts on step 3. Two end with a 2-step move, which starts on step 2.', panels: [last70('all ways to step 4, sorted by the last move', 'sel', 'r2')] },
    { ask: { q: 'We want to add the sizes of the two groups. Why is no way missing and no way counted twice?', right: 'Every way has exactly one last move', wrong: ['Every way uses both kinds of moves', 'Ways in different groups have different lengths'] },
      note: 'Read only the moves before the last one. Above are all 3 ways to reach step 3. Below are both ways to reach step 2. So ways(4) = ways(3) + ways(2) = 3 + 2 = 5. The same is true for every step from 2 on.', panels: [last70('ways(3) = 3 above, ways(2) = 2 below', 'sel', 'r2')] },
    { ask: { q: 'Plain recursion works out ways(4) with this rule. ways(1) and ways(0) are given. How often does it ask for ways(2)?', right: '2 times', wrong: ['1 time', '3 times'] },
      note: 'Each circle is one call, and its number is the step it asks about. Below it stand the two calls it makes. Both ways(4) and ways(3) ask for ways(2). The red part does work that was done before.', panels: [calls70('the calls for ways(4)', { 0: 'on', 3: 'sel', 7: 'sel', 8: 'sel', 2: 'bad', 5: 'bad', 6: 'bad' })] },
    { note: 'For 4 steps that is only a little waste. But ways(5) needs this whole tree and all calls for ways(3) once more. Each new step makes the number of calls about 1.6 times larger. Yet there are only n + 1 different questions.', panels: [G('how much is asked', [5, 10, 20, 45].map(n => [{ v: (2 * fib(n + 1) - 1).toLocaleString('en-US'), c: 'bad' }, { v: n + 1, c: 'hit' }]), { rh: ['n = 5', 'n = 10', 'n = 20', 'n = 45'].map(tight), ch: ['calls', 'different'] })] },
    { note: 'Now each answer is stored when it is found. The first ways(2) does the work and stores 2. The second ways(2) only reads that 2, so its two calls are gone. This is called dynamic programming: build a large answer from smaller ones, and work out each smaller one only once.', panels: [TR('with stored answers', buildTree([4, 3, 2, 2, 1, null, null, 1, 0]), i => ({ 0: 'on', 2: 'hit', 3: 'sel' }[i]), i => ({ 2: 'read' }[i]))] },
    { ask: { q: 'Write the stored answers in a row, one place for each step. The place for step 3 holds a 3. What does this 3 say?', right: '3 different ways lead from the ground to step 3', wrong: ['You need 3 moves to get to step 3', '3 different ways lead from step 3 to the top'], show: [table('one stored number for each step', upTo(4), [[1, 1, 2, 3, null]], mark({ '03': 'on' }))] },
      note: 'The three ways are 1 + 1 + 1, 1 + 2 and 2 + 1. The row does not keep the ways, only how many there are. That is enough, because the rule only adds counts. In every such problem, first say in words what one stored number means.', panels: [table('ways to reach each step', upTo(4), [[1, 1, 2, 3, null]], mark({ '03': 'on' })), L('the 3 ways behind the 3', ['1 + 1 + 1', '1 + 2', '2 + 1'].map(tight))] },
    { ask: { q: 'We can also fill this row with a loop, without recursion. In which order must the loop go?', right: 'From step 0 up to step n', wrong: ['From step n down to step 0', 'Any order, because each answer is stored'] },
      note: 'Each number needs the two before it, so the loop goes upwards. Steps 0 and 1 do not have two steps before them, so we write their 1s by hand. Everything else follows: 1 + 1 = 2, 2 + 1 = 3, and ways[4] = 3 + 2 = 5.', panels: [table('ways to reach each step', upTo(6), [[1, 1, 2, 3, 5, null, null]], mark({ '02': 'r2', '03': 'sel', '04': 'on' }))] },
    { ask: { q: 'Next comes step 5. Which stored numbers can we forget after that, if we want only the last answer?', right: 'All but those for steps 4 and 5', wrong: ['None, because step 6 is built from all of them', 'Only those for steps 0 and 1'] },
      note: 'ways[5] = 5 + 3 = 8. The next sum reads only 5 and 8. So two variables are enough: prev is the older number and cur is the newest one. For each new step, both move one place to the right.', panels: [table('prev = 5, cur = 8', upTo(6), [[1, 1, 2, 3, 5, 8, null]], (i, j) => (j < 4 ? 'out' : j === 4 ? 'r2' : j === 5 ? 'sel' : ''))] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 2], what: 'prev is the count for step 0 and cur is the count for step 1. Both are 1.', why: 'These two steps have no two steps before them, so the rule cannot give their counts.' },
    { name: 'Go up', lines: [3, 5], what: 'For each step, the new count is prev + cur. Then both variables move up one step.', why: 'The last move was 2 steps, from prev, or 1 step, from cur. Both sides change in one line, so the sum still uses the old values.' },
    { name: 'Answer', lines: [6, 6], what: 'Return cur.', why: 'After the round for i, cur is the count for step i. The last round is i = n. For n = 1 the loop never runs, and cur is already right.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'With which counts do we start?', wrong: ['let prev = 0, cur = 1;', 'let prev = 1, cur = 2;'], why: ['Step 0 then has no way, so the single 2-step move to step 2 is not counted. n = 2 gives 1.', 'These are the counts for steps 1 and 2. But the loop also starts at 2, so every answer is one step ahead.'] },
      { line: 3, q: 'For which steps does the loop run?', wrong: ['for (let i = 2; i < n; i++) {', 'for (let i = 1; i <= n; i++) {'], why: ['The top step itself is never worked out. cur is still the count for step n − 1.', 'The count for step 1 is already in cur. One round too many gives the count for step n + 1.'] },
      { line: 4, q: 'How do the two numbers change for step i?', wrong: ['[prev, cur] = [cur, 2 * cur];', '[prev, cur] = [prev + cur, cur];'], why: ['Two choices for a move do not double the count. The ways that end with a 2-step move come from step i − 2, which has fewer ways.', 'The sum goes into prev, and cur never changes. So the function always returns 1.'] },
    ],
  },
  say: [
    'I look at the last move, which was 1 step or 2 steps. So I add the ways to reach the two steps before.',
    'Plain recursion asks for the same step again and again, so its time grows exponentially with n.',
    'There are only n + 1 different questions. I answer each one once, from the smallest step up. Step 0 and step 1 have one way each.',
    'Each sum reads only the last two counts, so I keep two variables. That is O(n) time and O(1) space.',
  ],
});

// 1137: the numbers by position.
const T3 = [0, 1, 1, 2, 4, 7, 13];
DSA.lesson(1137, {
  hand: {
    ask: 'The list starts with 0, 1, 1. Which number stands at position 7?',
    why: 'The list goes on with 2, 4, 7, 13 and 24. Positions start at 0, so 24 stands at position 7.',
    wrong: [
      [13, 'This is the seventh number of the list. But it stands at position 6, because the first number has position 0.'],
      [44, 'This is one sum too many. The last given number stands at position 2, so position 7 needs only five sums.'],
    ],
  },
  ideas: [
    {
      name: 'Keep the whole list', cx: ['O(n)', 'O(n)'],
      say: 'As in Climbing Stairs, store each answer once and go from small to large. t[i] is the number at position i. The first three are given.',
      code: ['function tribonacci(n) {', '  const t = [0, 1, 1];', '  for (let i = 3; i <= n; i++) {', '    t[i] = t[i - 1] + t[i - 2] + t[i - 3];', '  }', '  return t[n];', '}'],
      extra: 'It is right and fast. But at the end it holds n + 1 numbers, and only one of them is asked for.',
      learn: 'The rule reads three numbers back, so keep only three numbers.',
    },
    {
      name: 'Shift one by one', cx: ['O(n)', 'O(1)'],
      say: 'Use a, b and c for the last three numbers. For each new position, move every variable one place on, and then put the new sum into c.',
      code: ['function tribonacci(n) {', '  if (n === 0) return 0;', '  let a = 0, b = 1, c = 1;', '  for (let i = 3; i <= n; i++) {', '    a = b;', '    b = c;', '    c = a + b + c;', '  }', '  return c;', '}'],
      fails: { d: { n: 4 }, why: 'When c is worked out, a and b are already new. For position 3 the code adds 1 + 1 + 1 and not 0 + 1 + 1. The oldest number was overwritten before the sum had read it.' },
      learn: 'Work out the sum from the three old values, and only then replace them.',
    },
  ],
  best: { name: 'Three numbers', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'One stored number means: the number at this position. There is no choice to think about here, because the task gives the rule. The positions 0, 1 and 2 are the start values. We go from left to right, so the three numbers before a place are always ready.', panels: [table('the numbers by position', upTo(6), [[0, 1, 1, null, null, null, null]], (i, j) => (j < 3 ? 'pre' : ''))] },
    { ask: { q: 'We have filled the list up to position 5. Which numbers does position 6 read?', right: 'Those at positions 3, 4 and 5', wrong: ['All numbers from position 0 to 5', 'Those at positions 4 and 5'] },
      note: 'Position 6 is 2 + 4 + 7 = 13. The numbers at positions 0, 1 and 2 are not read. No later position reads them either, because later sums only move to the right.', panels: [table('position 6 reads three numbers', upTo(6), [T3], (i, j) => (j < 3 ? 'out' : j < 6 ? 'sel' : 'on'))] },
    { note: 'Go back to the moment before that sum. The three numbers that we still need get names: a is the oldest, c is the newest. Here a = 2, b = 4 and c = 7. All other places can go.', panels: [table('before position 6', ['a', 'b', 'c', 'new'], [[2, 4, 7, 13]], (i, j) => (j < 3 ? 'sel' : 'on'))] },
    { ask: { q: 'The new number is 13. For position 7 we again need three numbers. Which one leaves?', right: 'The 2 in a', wrong: ['The 7 in c, because 13 takes its place', 'None, we now need a fourth variable'] },
      note: 'Each number moves one name to the left: a = 4, b = 7, c = 13. Only the old 2 is lost, and no later sum needs it. In code, one line does it all: the right side is read completely before a, b and c change.', panels: [table('before and after the shift', ['a', 'b', 'c'], [[2, 4, 7], [4, 7, 13]], mark({ '00': 'out', '01': 'sel', '02': 'sel', '10': 'sel', '11': 'sel', '12': 'on' }), ['before', 'after'])] },
  ],
  parts: [
    { name: 'Small positions', lines: [2, 3], what: 'Position 0 gives 0. Positions 1 and 2 give 1.', why: 'These numbers are given. The loop starts at 3, so it does not handle them.' },
    { name: 'Three start values', lines: [4, 4], what: 'a, b and c are the numbers at positions 0, 1 and 2.', why: 'They are the three numbers just before position 3, where the loop begins.' },
    { name: 'Add and shift', lines: [5, 7], what: 'The sum becomes the new c. The old b and c move one name back.', why: 'After each round, a, b and c are again the last three numbers. So the next round can do the same.' },
    { name: 'Answer', lines: [8, 8], what: 'Return c.', why: 'c is always the newest number. After the last round that is the number at position n.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which three numbers do we start with?', wrong: ['let a = 1, b = 1, c = 1;', 'let a = 1, b = 1, c = 2;'], why: ['The number at position 0 is 0. With 1 in its place, position 3 becomes 3 and not 2.', 'These are the numbers at positions 1, 2 and 3. The loop also begins at 3, so every answer is one position ahead.'] },
      { line: 5, q: 'Which positions does the loop fill?', wrong: ['for (let i = 3; i < n; i++) {', 'for (let i = 0; i < n; i++) {'], why: ['The loop stops before position n. c still holds the number at position n − 1.', 'This makes n rounds. But position 2 is already in c, so only n − 2 rounds are needed.'] },
      { line: 6, q: 'What happens in one round?', wrong: ['[a, b, c] = [b, c, b + c];', '[a, b, c] = [a + b + c, a, b];'], why: ['This adds two numbers, as in Climbing Stairs. The oldest one, a, is left out.', 'This shifts the wrong way. The newest number goes into a, and the old c is lost.'] },
    ],
  },
  say: [
    'The rule is given: each number is the sum of the three before it. The first three numbers are my start values.',
    'I fill from small positions to large ones, so all three numbers are ready when I need them.',
    'No sum looks back more than three places. So I keep three variables and not the whole list.',
    'I read all three old values before I change them. That is O(n) time and O(1) space.',
  ],
});

// 198: houses with 9, 1, 1, 9 and the two totals for each house.
const row198 = (label, a, take, skip, cls) => table(label, a.map((_, i) => i), [a, take, skip], cls, ['money', 'take', 'skip']);
DSA.lesson(198, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Two houses next to each other may not both be robbed. What is the largest total?',
    why: 'Take the houses with 2, 9 and 1. No two of them are neighbours, and together they hold 12.',
    wrong: [
      [16, 'This is 7 + 9, the two richest houses. They stand next to each other, so only one of them is allowed.'],
      [11, 'This is 2 + 9. The last house is not a neighbour of the 9, so its 1 can be added.'],
    ],
  },
  ideas: [
    {
      name: 'Every second house', cx: ['O(n)', 'O(1)'],
      say: 'Neighbours are not allowed, so jump over one house each time. Add up the houses at even places and at odd places. Return the larger sum.',
      code: ['function rob(nums) {', '  let even = 0, odd = 0;', '  for (let i = 0; i < nums.length; i++) {', '    if (i % 2 === 0) even += nums[i];', '    else odd += nums[i];', '  }', '  return Math.max(even, odd);', '}'],
      fails: { d: { a: [9, 1, 1, 9] }, why: 'Both sums are 9 + 1 = 10. The best plan takes the first and the last house and leaves two houses in a row. A fixed pattern can never do that.' },
      learn: 'There is no fixed pattern. Each house needs its own decision: take it or leave it.',
    },
    {
      name: 'Try both choices', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'best(i) is the largest total from house i to the end. Leave house i and go on with i + 1. Or take it and go on with i + 2. Keep the larger one.',
      code: ['function rob(nums) {', '  const best = i => {', '    if (i >= nums.length) return 0;', '    return Math.max(best(i + 1), nums[i] + best(i + 2));', '  };', '  return best(0);', '}'],
      slow: { steps: n => 2 * fib(n + 2) - 1, why: 'As in Climbing Stairs, the same questions come back: best(0) and best(1) both ask for best(2). Each new house makes the work about 1.6 times larger. For the limit of 100 houses it would run for thousands of years.' },
      learn: 'Answer each question once, from the first house on. To decide about a house, we must know only: was the house before it taken?',
    },
  ],
  best: { name: 'Take and skip', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'houses', n: [10, 20, 40] },
  see: () => {
    const a = [9, 1, 1, 9], x = null;
    return [
      { note: 'One best total for each house is not enough: it does not say if this house was robbed. So we store two. Both are the best total for the houses up to this one. take: this house is robbed. skip: this house is left. For house 0, take = 9 and skip = 0.', panels: [row198('house 0', a, [9, x, x, x], [0, x, x, x], mark({ '00': 'on', 10: 'on', 20: 'on' }))] },
      { ask: { q: 'We want to rob house 1, which holds 1. To which number may we add it?', right: 'To skip of house 0', wrong: ['To take of house 0', 'To the larger one of take and skip'] },
        note: 'If house 1 is robbed, house 0 must be left. Only skip promises that. So take = 0 + 1 = 1. It is a poor total, but we keep it, because it answers its own question.', panels: [row198('rob house 1', a, [9, 1, x, x], [0, x, x, x], mark({ '01': 'on', 20: 'sel', 11: 'on' }))] },
      { ask: { q: 'Now we leave house 1 instead. Which total of house 0 do we carry on as skip of house 1?', right: 'The larger one of take and skip', wrong: ['take, because house 0 must then be robbed', 'skip, as for robbing house 1'] },
        note: 'If house 1 is left, house 0 may be robbed or left. Both plans are allowed, so keep the better one: skip = max(9, 0) = 9. Here nothing is added, because house 1 is not robbed.', panels: [row198('leave house 1', a, [9, 1, x, x], [0, 9, x, x], mark({ '01': 'on', 10: 'sel', 20: 'sel', 21: 'on' }))] },
      { ask: { q: 'House 2 holds 1. If we leave it, skip is the larger of 1 and 9. What does the plan behind this 9 look like?', right: 'House 0 is robbed, houses 1 and 2 are left', wrong: ['House 1 is robbed, house 2 is left', 'Houses 0 and 2 are robbed'] },
        note: 'take = 9 + 1 = 10 and skip = max(1, 9) = 9. This skip leaves two houses in a row. That is the plan which "every second house" could not find.', panels: [row198('house 2', a, [9, 1, 10, x], [0, 9, 9, x], mark({ '02': 'on', 11: 'sel', 21: 'sel', 12: 'on', 22: 'on' }))] },
      { note: 'House 3: take = 9 + 9 = 18, and skip = max(10, 9) = 10. The last house may be robbed or left, so the answer is the larger number, 18. Each house read only the two numbers of the house before, so two variables are enough.', panels: [row198('house 3', a, [9, 1, 10, 18], [0, 9, 9, 10], mark({ '03': 'on', 12: 'sel', 22: 'sel', 13: 'hit', 23: 'on' }))] },
    ];
  },
  parts: [
    { name: 'Start values', lines: [2, 2], what: 'take and skip are both 0 before the first house.', why: 'No house has been seen, so no money is collected. The first round then gives take = its money and skip = 0.' },
    { name: 'One house', lines: [3, 5], what: 'The new take is the old skip plus this house. The new skip is the larger old number.', why: 'Robbing needs the house before to be left. Leaving has no such rule. Both read the old values, so they change together in one line.' },
    { name: 'Answer', lines: [6, 6], what: 'Return the larger of the two.', why: 'The best plan may end with the last house or without it.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How do take and skip change at a house with x?', wrong: ['[take, skip] = [skip + x, take];', '[take, skip] = [Math.max(take, skip) + x, Math.max(take, skip)];'], why: ['This forces us to rob the house before each house we leave. Two empty houses in a row are then impossible, and 9, 1, 1, 9 gives 10.', 'The larger number may be take, where the house before is robbed. Then two neighbours are robbed.'] },
      { line: 6, q: 'Which total is the answer?', wrong: ['return take;', 'return take + skip;'], why: ['take always contains the last house. When the house before it is much richer, leaving the last one is better.', 'These are two different plans for the same houses. You can follow only one of them.'] },
    ],
  },
  say: [
    'For each house there are two choices: take it or leave it. There is no fixed pattern, because two houses in a row may be left.',
    'I keep two best totals: one where the last house is taken, and one where it is skipped.',
    'To take a house I add it to skip. To leave it I keep the larger of the two old totals.',
    'Both start at 0, and I go from the first house to the last. That is O(n) time and O(1) space.',
  ],
});

// 213: the circle 2, 7, 9, 3, 1. The number in a circle is the money.
const C5 = [[0.5, 0], [0.95, 0.36], [0.78, 0.92], [0.22, 0.92], [0.05, 0.36]];
const ring = (label, cls, cut = []) => GR(label, [2, 7, 9, 3, 1].map((v, i) => ({ id: i, v, x: C5[i][0], y: C5[i][1], c: cls[i] || '' })),
  [0, 1, 2, 3, 4].filter(i => !cut.includes(i) && !cut.includes((i + 1) % 5)).map(i => ({ a: i, b: (i + 1) % 5, c: cls[i] && cls[i] === cls[(i + 1) % 5] && cls[i] === 'bad' ? 'bad' : '' })));
const row213 = (label, from, a, take, skip) => table(label, a.map((_, i) => from + i), [a, take, skip], (i, j) => (i && j === a.length - 1 ? 'on' : ''), ['money', 'take', 'skip']);
DSA.lesson(213, {
  hand: {
    ask: 'These houses stand in a circle, so the last one is next to the first one. What is the largest total?',
    why: 'Take 2 and 9, which gives 11. The house with 1 stands next to the 2 in the circle, so it cannot be added.',
    wrong: [
      [12, 'This is 2 + 9 + 1, the best plan for a row. In the circle the 2 and the 1 are neighbours.'],
      [10, 'This is 7 + 3, a plan without the first and the last house. But one of the two may be robbed, and 2 + 9 is more.'],
    ],
  },
  ideas: [
    {
      name: 'The row method', cx: ['O(n)', 'O(1)'],
      say: 'Use House Robber as it is. take is the best total with the last seen house, and skip is the best total without it.',
      code: ['function rob(nums) {', '  let take = 0, skip = 0;', '  for (const x of nums) {', '    [take, skip] = [skip + x, Math.max(take, skip)];', '  }', '  return Math.max(take, skip);', '}'],
      fails: { d: { nums: [2, 3, 2] }, why: 'It robs the first and the last house: 2 + 2 = 4. In a circle they are neighbours. When the loop reaches the last house, take and skip no longer know if the first one was robbed.' },
      learn: 'The first and the last house may not both be robbed. So at least one of them stays out.',
    },
    {
      name: 'Drop the poorer end', cx: ['O(n)', 'O(1)'],
      say: 'One of the two ends must stay out. Remove the one with less money. Then use the row method on the rest.',
      code: ['function rob(nums) {', '  if (nums.length === 1) return nums[0];', '  const row = nums[0] < nums[nums.length - 1] ? nums.slice(1) : nums.slice(0, -1);', '  let take = 0, skip = 0;', '  for (const x of row) {', '    [take, skip] = [skip + x, Math.max(take, skip)];', '  }', '  return Math.max(take, skip);', '}'],
      fails: { d: { nums: [3, 10, 1, 2] }, why: 'The 2 is the poorer end, so it is removed. But the best plan is 10 + 2 = 12. The richer end, 3, stands next to the 10 and is not used at all.' },
      learn: 'We cannot know in advance which end stays out. So try both and keep the better result.',
    },
  ],
  best: { name: 'Two rows', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'The houses 2, 7, 9, 3, 1 in their circle. The row method would choose 2, 9 and 1. The line between the 1 and the 2 is the only thing that a row does not have. It makes this plan wrong.', panels: [ring('the best row plan breaks the rule', { 0: 'bad', 4: 'bad', 2: 'sel' })] },
    { ask: { q: 'Say we look only at plans that leave out the last house, the 1. Which rule can we then forget?', right: 'That the first and the last house are neighbours', wrong: ['That two houses side by side may not both be robbed', 'None, the other houses still stand in a circle'] },
      note: 'Without the last house, the circle opens. What is left is a normal row: 2, 7, 9, 3. Every plan that leaves the 1 out is a plan for this row, and every plan for this row is allowed in the circle.', panels: [ring('without the last house', { 4: 'out' }, [4])] },
    { note: 'This row is a problem we can solve. take and skip have the same meaning as in House Robber, start at 0, and go from left to right. The best total without the last house is max(10, 11) = 11.', panels: [row213('row 1: houses 0 to 3', 0, [2, 7, 9, 3], [2, 7, 11, 10], [0, 2, 7, 11])] },
    { ask: { q: 'Row 1 is solved. Which allowed plans have we not looked at yet?', right: 'The plans that rob the last house', wrong: ['The plans that rob the first house', 'The plans that rob neither end'] },
      note: 'A plan that robs the last house must leave the first one out. So remove the first house now. The circle opens at the other place, and we get the row 7, 9, 3, 1.', panels: [ring('without the first house', { 0: 'out' }, [0])] },
    { note: 'Row 2 gives max(10, 10) = 10. Row 1 gave 11, so the answer is 11. Plans that rob neither end, such as 7 + 3, are in both rows. That does no harm, because we look for the largest total and do not count plans.', panels: [row213('row 2: houses 1 to 4', 1, [7, 9, 3, 1], [7, 9, 10, 10], [0, 7, 9, 10]), L('best of each row', ['row 1: 11', 'row 2: 10'])] },
    { ask: { q: 'Now a circle with one house: [5]. Row 1 leaves out the last house and row 2 leaves out the first. What do the two rows give?', right: '0 and 0', wrong: ['5 and 5', '5 and 0'] },
      note: 'The only house is the first and the last one at the same time. Both rows are empty and give 0. But this house has no neighbour, so we may take its 5. This case needs its own line in the code.', panels: [L('nums', [5]), L('row 1', []), L('row 2', [])] },
  ],
  parts: [
    { name: 'One house', lines: [2, 2], what: 'With one house, return its money.', why: 'Both rows would be empty here, and the answer would be 0.' },
    { name: 'Solve one row', lines: [3, 9], what: 'House Robber for the houses lo to hi. It keeps take and skip and starts both at 0.', why: 'Inside such a row the two ends are not neighbours. So the row method is right.' },
    { name: 'Two rows', lines: [10, 11], what: 'Solve the row without the last house and the row without the first. Return the larger result.', why: 'Every allowed plan leaves out one of these two houses, so it is in one of the rows.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which small case needs its own line?', wrong: ['if (nums.length === 0) return 0;', 'if (nums.length <= 2) return nums[0];'], why: ['There is always at least one house. With exactly one, both rows are empty and the answer becomes 0.', 'With two houses the second one may be the richer one. The two rows handle that case correctly.'] },
      { line: 5, q: 'Which houses does one run look at?', wrong: ['for (let i = 0; i < nums.length; i++) {', 'for (let i = lo; i < hi; i++) {'], why: ['Every run then sees all houses. It can rob the first and the last one together, and [2, 3, 2] gives 4.', 'hi is the last house of the row, so it belongs to it. This loop leaves out one house too many.'] },
      { line: 11, q: 'Which rows do we solve, and what do we return?', wrong: ['return robRow(1, n - 2);', 'return robRow(0, n - 2) + robRow(1, n - 1);'], why: ['This removes both ends. But a plan may rob one of them: [1, 2, 3, 1] gives 3 and not 4.', 'The two results are two different plans for the same circle. We can follow only one of them.'] },
    ],
  },
  say: [
    'In a circle the first and the last house are neighbours. So every plan leaves out at least one of them.',
    'If I remove one of the two, the circle becomes a row, and I can use the method of House Robber.',
    'I solve the row without the last house and the row without the first, and return the larger result. A single house is a special case.',
    'That is two passes: O(n) time and O(1) space.',
  ],
});

// 91: the digits of s and the stored counts. Column k holds the k-th digit and the ways for the first k digits.
const cut = (label, s, ways, cls) => table(label, upTo(s.length), [['', ...s], ways.concat(Array(s.length + 1 - ways.length).fill(null))], cls, ['digit', 'ways']);
DSA.lesson(91, {
  hand: {
    preset: 1,
    ask: 'Each piece must be a number from 1 to 26 and may not start with 0. In how many ways can you cut this string?',
    why: 'The 0 can only be used in 20. So the first 1 stands alone. 63 is too large, so 6 and 3 stand alone. The only way is 1 20 6 3.',
    wrong: [
      [2, 'This also counts 12 06 3. But 06 starts with 0, so it is not a piece.'],
      [0, 'A 0 does not make the whole string impossible. It can be the second digit of 10 or 20.'],
    ],
  },
  ideas: [
    {
      name: 'Climbing with a limit', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'It looks like Climbing Stairs. The last piece has one digit or two digits. Two digits are allowed only up to 26. ways(k) counts the cuts of the first k digits.',
      code: ['function numDecodings(s) {', '  const ways = k => {', '    if (k <= 1) return 1;', '    let sum = ways(k - 1);', '    if (Number(s.slice(k - 2, k)) <= 26) sum += ways(k - 2);', '    return sum;', '  };', '  return ways(s.length);', '}'],
      fails: { d: { s: '12063' }, why: 'The code never checks for 0. It accepts 0 as a piece of its own. It also accepts 06, because Number turns "06" into 6. So it counts 5 ways, and only one of them is allowed.' },
      learn: 'Check both choices: one digit may not be 0, and two digits must be from 10 to 26.',
    },
    {
      name: 'Check both choices', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Add ways(k − 1) only if the last digit is not 0. Add ways(k − 2) only if the last two digits are from 10 to 26. No digits at all can be cut in one way.',
      code: ['function numDecodings(s) {', '  const ways = k => {', '    if (k === 0) return 1;', '    let sum = 0;', '    if (s[k - 1] !== \'0\') sum += ways(k - 1);', '    const two = k >= 2 ? Number(s.slice(k - 2, k)) : 0;', '    if (two >= 10 && two <= 26) sum += ways(k - 2);', '    return sum;', '  };', '  return ways(s.length);', '}'],
      slow: { steps: n => fib(n + 3) - 1, why: 'The table is for a string of 1s, where both choices are always allowed. ways(k) and ways(k − 1) both ask for ways(k − 2). At the limit of 100 digits, a 0 and then 99 times 1 would take thousands of years.' },
      learn: 'Go from the short beginnings to the long ones, and store each count once.',
    },
  ],
  best: { name: 'Two numbers', cx: ['O(n)', 'O(1)'], steps: n => n },
  sizes: { of: 'digits', n: [10, 20, 40] },
  see: () => [
    { note: 'One stored number says in how many ways the first k digits can be cut. ways[0] is 1: with no digits there is nothing to cut, and that is one way. ways[1] is 1, because the digit 1 is a piece.', panels: [cut('s = 12063', '12063', [1, 1], mark({ 10: 'pre', '01': 'on', 11: 'on' }))] },
    { ask: { q: 'Now the first two digits, 12. The last piece can be 2 or 12. Which stored numbers do we add?', right: 'ways[1] for the 2 and ways[0] for the 12', wrong: ['Only ways[1], because nothing is left before the 12', 'ways[0] for the 2 and ways[1] for the 12'] },
      note: 'Take the last piece away and count the cuts of what is left. Without the 2 one digit is left. Without the 12 no digit is left. So ways[2] = 1 + 1 = 2. In the code, cur is ways[k − 1] and prev is ways[k − 2].', panels: [cut('k = 2: both choices are allowed', '12063', [1, 1, 2], mark({ '01': 'on', '02': 'on', 10: 'r2', 11: 'sel', 12: 'on' }))] },
    { ask: { q: 'The third digit is 0. What can the last piece be?', right: 'Only 20', wrong: ['Only 0', '0 or 20'] },
      note: 'One digit is not allowed, so ways[2] is not added. Two digits are allowed, so ways[3] = ways[1] = 1. The count goes down from 2 to 1: the cut 12 is lost, because the 0 needs the 2.', panels: [cut('k = 3: only two digits', '12063', [1, 1, 2, 1], mark({ '02': 'on', '03': 'on', 11: 'r2', 12: 'out', 13: 'on' }))] },
    { ask: { q: 'The next digit is 6. The last two digits are 06. Which choices are allowed?', right: 'Only the 6 alone', wrong: ['Only 06, because the 0 needs a partner', 'The 6 alone and also 06, because 06 is 6'] },
      note: '06 starts with 0, so it is no piece. That is why a pair must be at least 10. The 6 alone is fine, so ways[4] = ways[3] = 1.', panels: [cut('k = 4: only one digit', '12063', [1, 1, 2, 1, 1], mark({ '03': 'out', '04': 'on', 12: 'out', 13: 'sel', 14: 'on' }))] },
    { note: 'The last digit is 3. The pair 63 is above 26, so again only the single digit is allowed. ways[5] = ways[4] = 1. All digits are used, so this is the answer.', panels: [cut('k = 5: 63 is too large', '12063', [1, 1, 2, 1, 1, 1], mark({ '04': 'out', '05': 'on', 13: 'out', 14: 'sel', 15: 'hit' }))] },
    { ask: { q: 'Another string: 1001. At the second 0, neither 0 nor 00 is a piece, so ways[3] is 0. What is ways[4], after the last digit 1?', right: '0, no cut of the digits before it exists', wrong: ['1, because the digit 1 is a piece', '1, because the count starts again after a 0'] },
      note: 'The 1 alone is allowed, but it adds ways[3], and that is 0. The pair 01 is not allowed. So a dead end stays a dead end, and the code needs no special line for it.', panels: [cut('s = 1001', '1001', [1, 1, 1, 0, 0], mark({ '04': 'on', 12: 'out', 13: 'bad', 14: 'bad' }))] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 2], what: 'cur is 1, the count for no digits. prev also starts at 1, but the first round does not use it.', why: 'When a pair fills the whole beginning, such as 12, nothing is left. That must count as one way.' },
    { name: 'One digit', lines: [3, 5], what: 'For the first i digits, start with 0 ways. If the last digit is not 0, add cur.', why: 'cur counts the cuts of all digits before the last one. If the last digit is 0, this choice adds nothing.' },
    { name: 'Two digits', lines: [6, 7], what: 'Read the last two digits as a number. If it is from 10 to 26, add prev.', why: 'The lower limit 10 keeps out pairs like 06. In the first round there is no pair, so two is 0 and fails the test.' },
    { name: 'Move on', lines: [8, 10], what: 'The old cur becomes prev, and the new count becomes cur.', why: 'The next round looks back one digit and two digits, never further.' },
    { name: 'Answer', lines: [11, 11], what: 'Return cur.', why: 'After the last round it counts the cuts of the whole string.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which counts do we start with?', wrong: ['let prev = 1, cur = 0;', 'let prev = 0, cur = 0;'], why: ['cur is the count for no digits, and that is one way. With 0, the first digit adds nothing, and 7 gives 0.', 'If all counts start at 0, every sum stays 0.'] },
      { line: 5, q: 'When may the last digit stand alone, and what does it add?', wrong: ['ways += cur;', 'if (s[i - 1] !== \'0\') ways += 1;'], why: ['A 0 is no letter. Without the check, 10 gives 2 ways: 10, and 1 0.', 'The digit can follow every cut of the digits before it. So it adds cur, not 1. 226 gives 2 and not 3.'] },
      { line: 7, q: 'When are the last two digits one piece, and what do they add?', wrong: ['if (two >= 1 && two <= 26) ways += prev;', 'if (two >= 10 && two <= 26) ways += cur;'], why: ['Number turns 06 into 6, so 06 would be accepted. The pair must be at least 10.', 'cur counts cuts that already use the first digit of the pair. We need the count from before both digits.'] },
    ],
  },
  say: [
    'I look at the last piece. It has one digit or two digits, so this is Climbing Stairs with a check on each choice.',
    'One digit is allowed if it is not 0. Two digits are allowed if they make a number from 10 to 26. That also stops 06.',
    'An allowed choice adds the count for the digits before the piece. No digits at all count as one way.',
    'I go from left to right and keep only the last two counts. That is O(n) time and O(1) space.',
  ],
});

// 983: days 1, 3, 4, 8, 9 with prices 2, 5, 15. dp for the days 0 to 9; a trip day has a star in the first row.
const D9 = [1, 3, 4, 8, 9], P9 = [0, 2, 2, 4, 5, 5, 5, 5, 7, 7];
const cost = (label, from, to, known, cls = {}) => table(label, upTo(to).slice(from), [upTo(to).slice(from).map(d => (D9.includes(d) ? '★' : '')), upTo(to).slice(from).map(d => (d <= known ? P9[d] : null))], (i, j) => (i ? cls[from + j] : D9.includes(from + j) ? 'pre' : 'none'));
const pass = (label, items) => TM(label, items, 0, 10);
DSA.lesson(983, {
  hand: {
    ask: 'A pass for 1 day costs 2, for 7 days 7, for 30 days 15. What is the lowest price for all these trips?',
    why: 'Buy a 1-day pass for day 1, a 7-day pass for days 4 to 10 and a 1-day pass for day 12. That is 2 + 7 + 2 = 11.',
    wrong: [
      [12, 'This buys six 1-day passes. The four trips on days 4, 6, 7 and 8 cost 8 that way, but one 7-day pass costs 7.'],
      [7, 'This takes the 7-day pass for seven trips. It is valid for seven days in a row, so it cannot cover day 1 and day 12.'],
    ],
  },
  ideas: [
    {
      name: 'Best price per trip', cx: ['O(n)', 'O(1)'],
      say: 'Go to the first trip without a pass. For each pass that starts there, divide its price by the trips it covers. Buy the one with the lowest price per trip.',
      code: ['function mincostTickets(days, costs) {', '  let paid = 0, i = 0;', '  while (i < days.length) {', '    let low = Infinity, price = 0, next = i;', '    [1, 7, 30].forEach((len, p) => {', '      let j = i;', '      while (j < days.length && days[j] < days[i] + len) j++;', '      if (costs[p] / (j - i) < low) { low = costs[p] / (j - i); price = costs[p]; next = j; }', '    });', '    paid += price;', '    i = next;', '  }', '  return paid;', '}'],
      fails: { d: { days: [1, 3, 4, 8, 9], costs: [2, 5, 15] }, why: 'It starts with a 7-day pass on day 1 for three trips. Then days 8 and 9 cost 2 each, together 9. It is better to pay 2 for day 1 and let the 7-day pass cover days 3 to 9.' },
      learn: 'One good buy can spoil the rest. So store the lowest cost for each shorter part, and compare all three passes.',
    },
    {
      name: 'Look back by trips', cx: ['O(n)', 'O(n)'],
      say: 'dp[k] is the lowest cost for the first k trips. The last pass covers the last trip, the last 7 trips or the last 30 trips. Take the cheapest of the three.',
      code: ['function mincostTickets(days, costs) {', '  const dp = [0];', '  for (let k = 1; k <= days.length; k++) {', '    dp[k] = Math.min(', '      dp[k - 1] + costs[0],', '      dp[Math.max(0, k - 7)] + costs[1],', '      dp[Math.max(0, k - 30)] + costs[2]);', '  }', '  return dp[days.length];', '}'],
      fails: { d: { days: [1, 4, 6, 7, 8, 12], costs: [2, 7, 15] }, why: 'There are 6 trips, so the code lets one 7-day pass cover all of them for 7. But the trips go from day 1 to day 12. A pass counts days of the year, not trips.' },
      learn: 'A pass reaches back a number of days. So give every day its own stored cost, also the days without a trip.',
    },
  ],
  best: { name: 'One cost per day', cx: ['O(D)', 'O(D)'] },
  see: () => [
    { note: 'These are the trips where the first idea failed: days 1, 3, 4, 8 and 9, each with a star. The passes cost 2, 5 and 15. dp[d] is the lowest cost for all trips from day 1 to day d. dp[0] is 0, because before day 1 there is no trip to pay. Day 1 costs 2.', panels: [cost('trips 1, 3, 4, 8, 9: dp by day', 0, 7, 1, { 0: 'pre', 1: 'on' })] },
    { ask: { q: 'There is no trip on day 2. What is dp[2]?', right: '2, the same as dp[1]', wrong: ['0, because this day costs nothing', '4, because one more day has passed'] },
      note: 'Nothing new has to be covered on day 2, so the cost up to here stays 2. dp[d] is a total, not the price of one day. It is copied, so later days can look back at any day.', panels: [cost('trips 1, 3, 4, 8, 9: day 2 is a copy', 0, 7, 2, { 1: 'sel', 2: 'on' })] },
    { ask: { q: 'Now go to day 9. Some pass must cover this trip. Why is it enough to try passes whose last valid day is day 9?', right: 'Ending on day 9 covers the most earlier days', wrong: ['A pass is cheaper when it ends on a trip day', 'A pass must end on a day with a trip'] },
      note: 'dp[9] does not care about days after 9. So let each pass end today. The 1-day pass covers only day 9. The 7-day pass covers days 3 to 9. The 30-day pass covers everything back to day 1.', panels: [pass('trips 1, 3, 4, 8, 9: passes that end on day 9', [{ a: 8.6, b: 9.4, c: 'sel', lab: '1' }, { a: 2.6, b: 9.4, c: 'r2', lab: '7 days: 3 to 9' }, { a: 0, b: 9.4, c: 'pre', lab: '30 days' }])] },
    { ask: { q: 'We choose the 7-day pass for days 3 to 9. Which stored cost do we add to its price?', right: 'dp[2]', wrong: ['dp[3]', 'dp[8]'] },
      note: 'Day 2 is the last day that this pass does not cover. dp[2] has the lowest cost for everything up to there. 9 − 7 = 2, so one subtraction finds the place. The total is 2 + 5 = 7.', panels: [cost('trips 1, 3, 4, 8, 9: dp[9 − 7] and the days of the pass', 2, 9, 8, { 2: 'r2', 3: 'out', 4: 'out', 5: 'out', 6: 'out', 7: 'out', 8: 'out', 9: 'on' })] },
    { ask: { q: 'The 30-day pass ends on day 9 too. 9 − 30 is below 0. Which stored cost do we use?', right: 'dp[0]', wrong: ['dp[1]', 'None, this pass is not allowed yet'] },
      note: 'The pass covers all days back to day 1, so nothing is left to pay before it. That is dp[0] = 0. Math.max(0, d − 30) gives this place. Now compare: 7 + 2 = 9, 2 + 5 = 7, and 0 + 15 = 15. So dp[9] = 7.', panels: [G('trips 1, 3, 4, 8, 9: three choices for day 9', [['dp[8] = 7', '+ 2', 9], ['dp[2] = 2', '+ 5', 7], ['dp[0] = 0', '+ 15', 15]].map((r, i) => r.map(v => ({ v: tight(v), c: i === 1 ? 'hit' : '' }))), { rh: ['1 day', '7 days', '30 days'].map(tight), ch: ['before', 'pass', 'total'] })] },
    { note: 'All choices look back to smaller days. So the loop goes from day 1 up to the last trip day, and every cost it reads is ready. The answer is dp[9] = 7.', panels: [cost('trips 1, 3, 4, 8, 9: the last one is on day 9', 2, 9, 9, { 9: 'hit' })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'Put the trip days in a set, find the last trip day, and make one place per day, filled with 0.', why: 'The set answers "is there a trip today?" at once. dp[0] = 0 is the start value: nothing to cover.' },
    { name: 'No trip today', lines: [5, 6], what: 'Go through the days in order. On a day without a trip, copy the cost of the day before.', why: 'Nothing new must be covered. But the place must be filled, because a later pass may look back to it.' },
    { name: 'Three passes', lines: [7, 9], what: 'For each pass that ends today, add its price to the cost of the last day it does not cover.', why: 'That day is 1, 7 or 30 days back. If it lies before day 1, Math.max makes it 0.' },
    { name: 'Keep the cheapest', lines: [10, 12], what: 'Store the lowest of the three totals. At the end return the cost for the last trip day.', why: 'One of these three passes must cover today. Later days bring no more trips.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What do we do on a day without a trip?', wrong: ['if (!travel.has(d)) continue;', 'if (!travel.has(d)) { dp[d] = dp[d - 1] + costs[0]; continue; }'], why: ['The place keeps its 0. Later days read it as "nothing paid so far", so all earlier trips become free.', 'No pass is needed on this day. This pays for a trip that does not exist.'] },
      { line: 8, q: 'What is the total when a 7-day pass ends today?', wrong: ['const week = dp[Math.max(0, d - 6)] + costs[1];', 'const week = dp[d - 7] + costs[1];'], why: ['Day d − 6 is the first day of the pass. Its trip would be paid twice.', 'Before day 7 this place does not exist. The sum is then not a number, and it spoils the minimum.'] },
      { line: 9, q: 'What is the total when a 30-day pass ends today?', wrong: ['const month = costs[2];', 'const month = dp[d - 1] + costs[2];'], why: ['That is right only up to day 30. On day 31 the pass no longer reaches day 1, and older trips must be paid too.', 'This uses the pass for one day only. The days before it are already covered by the pass and are paid again.'] },
    ],
  },
  say: [
    'dp[d] is the lowest cost for all trips up to day d. I use days of the year and not trips, because a pass is valid for days.',
    'If there is no trip on day d, I copy the cost of the day before.',
    'If there is a trip, one pass covers it, and it may as well end today. So I look back 1, 7 or 30 days, add the price, and take the minimum.',
    'dp[0] is 0, and looking back before day 1 also gives dp[0]. With D as the last trip day, time and space are O(D).',
  ],
});

// 790: boards as small grids. A board is two texts, top and bottom; each letter is one piece, '.' is an empty square,
// '?' is the part that is still to count, ' ' is no square.
const TONE = { A: 'sel', B: 'r2', C: 'hit', D: 'pre', '?': 'out', ' ': 'none' };
const tiles = (label, board) => G(label, board.map(row => [...row].map(v => ({ v: v === '.' || v === ' ' ? '' : v, c: TONE[v] || '' }))));
const two790 = (label, full, half, cls) => table(label, upTo(4), [full, half], cls, ['full', 'half']);
DSA.lesson(790, {
  hand: {
    preset: 1,
    ask: 'The board has 2 rows and 3 columns. How many complete coverings are there?',
    why: 'Three use only dominoes: three upright ones, or two flat ones with an upright one on the left or on the right. Two more use two L pieces: one covering and its mirror image.',
    wrong: [
      [3, 'These are the coverings with dominoes only. Two L pieces fit together and fill the board too.'],
      [4, 'This counts the two L pieces once. The mirrored covering looks different, so it counts on its own.'],
    ],
  },
  ideas: [
    {
      name: 'Dominoes only', cx: ['O(n)', 'O(n)'],
      say: 'dp[i] counts the coverings of i columns. The end is one upright domino or two flat ones. So look back one column or two, as in Climbing Stairs.',
      code: ['function numTilings(n) {', '  const MOD = 1e9 + 7, dp = [1, 1];', '  for (let i = 2; i <= n; i++) {', '    dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;', '  }', '  return dp[n];', '}'],
      fails: { d: { n: 3 }, why: 'The two coverings with L pieces are missing. Take away the last L, and the column before it is only half covered. That rest is not a board with whole columns, so dp has no number for it.' },
      learn: 'An L leaves an end that is not straight. That shape needs a count of its own.',
    },
    {
      name: 'Two kinds of ends', cx: ['O(n)', 'O(n)'],
      say: 'full[i] counts the coverings of i whole columns. half[i] counts them for i whole columns plus one square of the next column. Each rule asks: which piece covers the end?',
      code: ['function numTilings(n) {', '  const MOD = 1e9 + 7, full = [1, 1], half = [0, 1];', '  for (let i = 2; i <= n; i++) {', '    full[i] = (full[i - 1] + full[i - 2] + 2 * half[i - 2]) % MOD;', '    half[i] = (full[i - 1] + half[i - 1]) % MOD;', '  }', '  return full[n];', '}'],
      extra: 'It is right and fast, and you can use it in an interview. It fills two tables. The pictures show where its rules come from, and how one table can do the same.',
      learn: 'These two rules are the whole idea. The shorter code on this page gives the same sums with one table.',
    },
  ],
  best: { name: 'One table', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { note: 'full[4] counts all coverings of 4 whole columns. Ask what covers the last column. An upright domino leaves 3 whole columns: full[3]. Two flat dominoes leave 2 whole columns: full[2]. The grey ? squares are the part that is still to cover.', panels: [tiles('one upright domino leaves full[3]', ['???A', '???A']), tiles('two flat dominoes leave full[2]', ['??AA', '??BB'])] },
    { ask: { q: 'Now one L covers the last column and one square of column 3. Which part is still to cover?', right: '2 whole columns and one square of column 3', wrong: ['3 whole columns', '2 whole columns'] },
      note: 'This rest has a half-filled end. No full number counts it, so we give it a name: half[2] is the number of coverings of 2 whole columns plus one square. That is the second kind of state.', panels: [tiles('an L leaves half[2]', ['??AA', '???A'])] },
    { ask: { q: 'The L can also lie the other way up, so the open square is above. How often does half[2] count in full[4]?', right: 'Twice: the mirrored shape has the same count', wrong: ['Once: the mirrored shape is the same covering', 'Not at all for the mirrored one: it needs a third kind of state'] },
      note: 'Mirror every covering of the first rest and you get every covering of the second. So both have the same count. There is no fifth ending: an L with two squares in column 3 leaves one square that no piece can fill. The rule is full[i] = full[i − 1] + full[i − 2] + 2 × half[i − 2].', panels: [tiles('open square below', ['??AA', '???A']), tiles('its mirror image: open square above', ['???A', '??AA'])] },
    { ask: { q: 'Now the half shape itself: 2 whole columns and the upper square of column 3. Which pieces can cover that single square?', right: 'A flat domino or an L', wrong: ['Only an L', 'An upright domino or an L'], show: [tiles('half[2]: all ? squares must be covered', ['???', '?? '])] },
      note: 'Nothing may stand out below it, so the piece must reach to the left. An L takes all of column 2 and leaves full[1]. A flat domino takes one square of column 2 and leaves half[1]. So half[i] = full[i − 1] + half[i − 1].', panels: [tiles('an L leaves full[1]', ['?AA', '?A ']), tiles('a flat domino leaves half[1]', ['?AA', '?? '])] },
    { ask: { q: 'We fill from small widths up. The start value full[0] is 1: an empty board is covered by placing nothing. What is half[0], a single square?', right: '0', wrong: ['1', '2'] },
      note: 'No piece fits on one square, so half[0] = 0. With full[1] = 1 and half[1] = 1, the rules fill the rest. full[4] = 5 + 2 + 2 × 2 = 11.', panels: [two790('both counts by width', [1, 1, 2, 5, 11], [0, 1, 2, 4, 9], mark({ '03': 'sel', '02': 'sel', 12: 'r2', '04': 'on' }))] },
    { ask: { q: 'half[2] = full[1] + half[1], and the rule for full[4] uses it two times. Which numbers are inside 2 × half[2]?', right: 'full[1] and half[1], each two times', wrong: ['full[1] and half[1], each once', 'Only full[1], two times'] },
      note: 'You could stop here: the two tables are a full answer. But the code of this page is shorter, and the sums for widths 3 and 4 show why. The 4 in the lower row is 2 × half[2]. It holds full[1] twice and half[1] twice: 1 + 1 + 2.', panels: [G('the rule for two widths', [[2, 1, 2], [5, 2, 4]].map((r, i) => r.map((v, j) => ({ v, c: i && j === 2 ? 'on' : '' }))), { rh: ['full[3] = 5', 'full[4] = 11'].map(tight), ch: ['1 back', '2 back', '2 × half'].map(tight) })] },
    { note: 'Now write 2 + 1 + 1 in place of the 4. Three numbers of the lower row, 2 + 1 + 2, are the whole upper row. Together they are full[3] once more. So full[4] is full[3] two times, and one full[1] is left over: 5 + 5 + 1 = 11.', panels: [G('the 4 is split: 2, 1 and 1', [['', 2, 1, 2, ''], [5, 2, 1, 2, 1]].map((r, i) => r.map((v, j) => ({ v, c: v === '' ? 'none' : j > 0 && j < 4 ? 'r2' : j ? 'on' : 'sel' }))), { rh: ['width 3', 'width 4'].map(tight), ch: ['full[3]', 'full[2]', 'full[1]', '2 × half[1]', 'full[1]'].map(tight) })] },
    { ask: { q: 'The same works for every width from 3 on: two times the count before, plus the count three columns back. What is the count for width 5?', right: '2 × 11 + 2 = 24', wrong: ['2 × 11 + 5 = 27', '2 × 11 + 1 = 23'], show: [table('counts so far', upTo(5), [[1, 1, 2, 5, 11, null]])] },
      note: 'Three columns back from 5 is width 2, with 2 coverings. The two tables agree: 11 + 5 + 2 × half[3] = 11 + 5 + 2 × 4 = 24. The code calls the row dp: dp[i] = 2 × dp[i − 1] + dp[i − 3].', panels: [table('dp[5] = 2 × dp[4] + dp[2]', upTo(5), [[1, 1, 2, 5, 11, 24]], mark({ '02': 'r2', '04': 'sel', '05': 'on' }))] },
  ],
  parts: [
    { name: 'Start values', lines: [2, 3], what: 'dp[i] counts the coverings of i whole columns. Widths 0, 1 and 2 have 1, 1 and 2 coverings.', why: 'The rule looks back three columns, so it needs three start values. Width 0 has one covering: no piece at all.' },
    { name: 'Fill upwards', lines: [4, 6], what: 'Each width is two times the width before, plus the count three widths back.', why: 'This is the rule with full and half, after half was put in. The remainder is taken in each round, so the numbers stay small and exact.' },
    { name: 'Answer', lines: [7, 7], what: 'Return the count for n columns.', why: 'For n = 1 and n = 2 the loop does not run, and the start values are the answer.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'What are the counts for widths 0, 1 and 2?', wrong: ['const dp = [0, 1, 2];', 'const dp = [1, 1, 1];'], why: ['The empty board has one covering: place nothing. With 0, width 3 gives 4 and not 5.', 'Two columns can be covered by two upright or by two flat dominoes. That is 2.'] },
      { line: 5, q: 'How do we get the count for i columns?', wrong: ['dp[i] = (2 * dp[i - 1] + dp[i - 2]) % MOD;', 'dp[i] = (dp[i - 1] + dp[i - 2] + 2 * dp[i - 3]) % MOD;', 'dp[i] = 2 * dp[i - 1] + dp[i - 3];'], why: ['The part that is left over lies three columns back. Here width 3 already gives 2 × 2 + 1 = 5, but width 4 gives 12 and not 11.', 'This knows only the pair of L pieces that fills 3 columns. Flat dominoes between two L pieces make longer blocks, so width 4 gives 9.', 'The remainder is missing. The count for 30 columns is already larger than 1,000,000,007.'] },
    ],
  },
  say: [
    'I ask which piece covers the last column. A domino ending leaves whole columns. An L leaves one extra square.',
    'So I need two counts: full for whole columns, and half for whole columns plus one square. Mirrored shapes have the same count, so half counts twice.',
    'full[i] is full[i − 1] + full[i − 2] + 2 × half[i − 2]. half[i] is full[i − 1] + half[i − 1].',
    'When I put half into the first rule, one table is left. Two times the count before, plus the count three widths back. I take the remainder in each round.',
    'That is O(n) time. The table takes O(n) space, and three variables would make it O(1).',
  ],
});
})();
