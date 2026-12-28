// Full lessons for js/problems/stack-3.js: a stack that knows its minimum, two kinds of queues, and a calculator with brackets.
(() => {
// at({ 3: 'on' }): colours cells by place. vars([name, value], ...): one row of variables.
const at = map => i => map[i] || '';
const neg = v => String(v).replace('-', '−');
const vars = (...list) => G('variables', [list.map(([, v]) => ({ v: neg(v), c: '' }))], { ch: list.map(([n]) => n) });
const span = (from, to, c) => Object.fromEntries(Array.from({ length: to - from + 1 }, (_, k) => [from + k, c]));

// ---------- 155 ----------
// The stack lies on its side: bottom left, top right. mins is the second number of each entry.
const pairs = (label, vals, mins, map = {}) => G(label, [vals, ...(mins ? [mins] : [])].map(r => r.map((v, i) => ({ v, c: map[i] || '' }))), { rh: ['value', 'smallest'].slice(0, mins ? 2 : 1), ch: vals.map((_, i) => (i === vals.length - 1 ? 'top' : i ? '' : 'bottom')) });
const said = ([m, ...a]) => `${m}(${a.map(neg).join(', ')})`;

DSA.lesson(155, {
  pic: d => [L('the calls, in this order', d.ops.map(said))],
  hand: {
    ask: 'What do these eight calls return? push and pop return nothing, which is shown as null.',
    why: 'At the first getMin the stack holds 5, 3 and 7, so it returns 3. The two pops take off 7 and then 3. Only 5 is left, so getMin and top both return 5.',
    wrong: [
      [[null, null, null, 3, null, null, 3, 5], 'The second getMin still says 3. But the 3 was taken off by the second pop. Only values that are in the stack now count.'],
      [[null, null, null, 3, null, null, 7, 7], 'Here pop takes the oldest value, so 5 and 3 are gone. A stack takes off the value that was put on last.'],
    ],
  },
  ideas: [
    {
      name: 'One minimum', cx: ['O(1)', 'O(n)'],
      say: 'Keep the smallest value in one variable. Each push compares the new value with it. Then getMin only has to read it.',
      code: ['class MinStack {', '  constructor() {', '    this.stack = [];', '    this.min = Infinity;', '  }', '  push(val) {', '    this.stack.push(val);', '    this.min = Math.min(this.min, val);', '  }', '  pop() {', '    this.stack.pop();', '  }', '  top() {', '    return this.stack[this.stack.length - 1];', '  }', '  getMin() {', '    return this.min;', '  }', '}'],
      fails: { d: { init: [], ops: [['push', 5], ['push', 3], ['pop'], ['getMin']] }, why: 'The pop takes off the 3, but min still says 3. The right answer is 5 again. The code wrote 3 over the 5, so it cannot go back.' },
      learn: 'When the minimum leaves, we need the minimum that was there before it.',
    },
    {
      name: 'Search on every getMin', cx: ['O(n) per getMin', 'O(n)'],
      say: 'Do not store a minimum at all. When getMin is called, look at every value in the stack.',
      code: ['class MinStack {', '  constructor() {', '    this.stack = [];', '  }', '  push(val) {', '    this.stack.push(val);', '  }', '  pop() {', '    this.stack.pop();', '  }', '  top() {', '    return this.stack[this.stack.length - 1];', '  }', '  getMin() {', '    let min = this.stack[0];', '    for (const x of this.stack) min = Math.min(min, x);', '    return min;', '  }', '}'],
      slow: { steps: n => n * n / 4, why: 'Take 15,000 pushes and then 15,000 getMin calls. Each call walks over the same 15,000 values and finds the same minimum. The task allows only O(1) per call.' },
      learn: 'The same search is done again and again. Find out when its result can change, and store it until then.',
    },
  ],
  best: { name: 'A minimum per entry', cx: ['O(1)', 'O(n)'], steps: n => n },
  sizes: { of: 'calls', n: [10, 1000, 30000] },
  see: () => [
    { ask: { q: '5, 3 and 7 are in the stack. More values may be pushed on the 7 and popped again. What can happen to 5 and 3 while the 7 is there?', right: 'Nothing at all', wrong: ['The 3 may be popped before the 7', 'New values may come between them'], show: [pairs('the stack, lying on its side', [5, 3, 7], null, { 2: 'on' })] },
      note: 'A stack changes only at the top, and the 7 is in the way. So as long as the 7 is in the stack, exactly 5 and 3 are under it. The smallest of these three values is 3 the whole time.', panels: [pairs('the part from the 7 down stays the same', [5, 3, 7], null, { 0: 'sel', 1: 'sel', 2: 'on' })] },
    { note: 'So each entry gets a second number: the smallest value from this entry down to the bottom. We write it once, at the push, and it stays right as long as the entry is there. The top covers the whole stack, so getMin reads the second number of the top: 3.', panels: [pairs('each entry is a pair', [5, 3, 7], [5, 3, 3], { 2: 'on' })] },
    { ask: { q: 'Now we push 4. Its second number must cover 4, 7, 3 and 5. Which two numbers do we compare?', right: '4 and the smallest of the 7 entry, 3', wrong: ['4 and 7, the value directly under it', '4 and 5, the first value of the stack'] },
      note: 'The second number of the 7 already covers 7, 3 and 5. In the code this number has the name "below". So one comparison is enough: the smaller of 4 and 3 is 3. We never walk down the stack.', panels: [pairs('after push(4)', [5, 3, 7, 4], [5, 3, 3, 3], { 2: 'sel', 3: 'on' }), vars(['val', 4], ['below', 3])] },
    { ask: { q: 'Three pops take off 4, 7 and 3. Now the minimum itself is gone. What must we repair before the next getMin?', right: 'Nothing', wrong: ['The second number of the new top', 'The second number of every entry that is left'] },
      note: 'The 5 is the top again, and its second number is 5. We wrote it when the 5 was pushed, and the stack is now the same as at that moment. This is the old minimum that one variable had lost.', panels: [pairs('after three pops', [5], [5], { 0: 'on' })] },
    { ask: { q: 'One more pop, and the stack is empty. Then we push 8. What is its second number?', right: '8', wrong: ['5, the last minimum', '0, because nothing is under it'] },
      note: 'Nothing is under the 8, so it is the smallest value itself. There is no top to read here. The code must check this first, and then "below" gets the value of val.', panels: [pairs('push(8) on an empty stack', [8], [8], { 0: 'on' }), vars(['val', 8], ['below', 8])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'Start with one empty stack.', why: 'We need no variable for the minimum. It will stand inside the entries.' },
    { name: 'push', lines: [5, 8], what: 'Read the minimum of the old stack. Then push the value together with the smaller of the two.', why: 'The old top already knows the smallest value under the new one.' },
    { name: 'pop', lines: [9, 11], what: 'Take off the top entry.', why: 'The value and its minimum leave together, so the two can never get out of step.' },
    { name: 'top and getMin', lines: [12, 17], what: 'Read the first or the second number of the top entry.', why: 'Both are one read at a known place, so they cost O(1).' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'What is the smallest value under the new one?', wrong: ['const below = this.getMin();', 'const below = this.stack.length ? this.top() : val;'], why: ['The first push finds an empty stack. There is no top entry to read, so the program stops with an error.', 'This looks only at the neighbour. After 3, 7 and 5, the 5 is compared with the 7, and the 3 is forgotten.'] },
      { line: 7, q: 'What do we put on the stack?', wrong: ['this.stack.push([val, below]);', 'if (val <= below) this.stack.push([val, val]);'], why: ['The new value is not compared. After 5 and 3, getMin says 5.', 'A bigger value is not stored at all. After 3 and 7, top gives 3, and a pop removes the 3.'] },
    ],
  },
  say: [
    'One variable for the minimum is not enough. When the minimum is popped, I need the one before it.',
    'A stack changes only at the top. So the smallest value from an entry down to the bottom is fixed when I push it.',
    'I store pairs: the value and that minimum. For a new value I compare it only with the minimum of the old top.',
    'A pop needs no repair, because the next pair already has the right minimum. Every call is O(1), and the space is O(n).',
  ],
});

// ---------- 933 ----------
// calls(n, head): the first n calls. Grey is too old, coloured still counts, the last one is the new call.
const PINGS = [1, 100, 3001, 3002, 7000];
const calls = (label, n, head, map = {}) => A(label, PINGS.slice(0, n), { cls: at({ ...span(0, head - 1, 'out'), ...span(head, n - 2, 'sel'), [n - 1]: 'on', ...map }), ptrs: [{ n: 'head', i: head, c: 'p1' }] });

DSA.lesson(933, {
  pic: d => [A('the time t of each ping, in this order', d.ops.map(([, t]) => t))],
  hand: {
    ask: 'ping is called at these five times. What does each call return?',
    why: 'At 3001 the range is 1 to 3001, so all three calls count. At 3002 it is 2 to 3002, and the call at 1 is out. At 7000 it begins at 4000, so only the new call counts.',
    wrong: [
      [[1, 2, 2, 3, 1], 'At 3001 the call at 1 is left out. It is exactly 3000 earlier, and both ends of the range count.'],
      [[1, 2, 3, 4, 5], 'This counts every call since the beginning. A call that is more than 3000 earlier does not count.'],
      [[0, 1, 2, 2, 0], 'This leaves out the new call. It is recorded first, and then we count.'],
    ],
  },
  ideas: [
    {
      name: 'Check every call', cx: ['O(n) per ping', 'O(n)'],
      say: 'Write each time into a list. On every ping, walk over the whole list and count the times that are not too old.',
      code: ['class RecentCounter {', '  constructor() {', '    this.times = [];', '  }', '  ping(t) {', '    this.times.push(t);', '    let count = 0;', '    for (const x of this.times) if (x >= t - 3000) count++;', '    return count;', '  }', '}'],
      slow: { steps: n => n * n / 2, why: 'Every ping looks at all older calls again. With 10,000 pings that is about 50 million checks, and most of them are about calls that were too old long ago.' },
      learn: 'Many calls are checked again and again. Find out which ones we never have to look at any more.',
    },
  ],
  best: { name: 'Move the front', cx: ['O(1) on average', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'pings', n: [10, 1000, 10000] },
  see: () => [
    { note: 'This is ping(3001). The range goes from 3001 − 3000 = 1 up to 3001. All three calls are in it. head is the index of the oldest call that still counts. Now it is 0.', panels: [calls('times, range 1 to 3001', 3, 0)] },
    { ask: { q: 'Now ping(3002) comes. The range starts at 2, so the call at 1 is too old. When can a later ping count it again?', right: 'Never', wrong: ['When the next ping comes very soon', 'When the next ping comes much later'] },
      note: 'Each t is bigger than the last one, so the start of the range only moves to the right. What is too old once stays too old. So head steps over the call at 1, and we never look at it again.', panels: [calls('times, range 2 to 3002', 4, 1)] },
    { ask: { q: 'head stands on 100 now. 100 is not before 2, so this call counts. Which calls after it must we check?', right: 'None', wrong: ['All of them', 'Only its neighbour, 3001'] },
      note: 'The calls stand in the order they came. Everything after 100 is newer, so it counts too. The walk stops at the first call that still counts. From head to the end there are 4 − 1 = 3 calls, and that is the answer.', panels: [calls('from head to the end, every call counts', 4, 1), vars(['times.length', 4], ['head', 1], ['answer', 3])] },
    { ask: { q: 'ping(7000) comes and is added at the end. The range starts at 4000. Where does head stop?', right: 'On 7000', wrong: ['On 3001, one step further', 'Behind 7000, after the last call'] },
      note: 'One ping can make many calls too old, here three at once. So head moves in a loop, not just one step. It can never pass the new call, because 7000 is not before 4000. The answer is 5 − 4 = 1.', panels: [calls('times, range 4000 to 7000', 5, 4), vars(['times.length', 5], ['head', 4], ['answer', 1])] },
    { ask: { q: 'That ping moved head three times. We make n pings. How many moves can there be in total?', right: 'At most n', wrong: ['At most 3 for each ping', 'About n × n, for a loop in every ping'] },
      note: 'head never goes back, so it steps over each call at most once. A long loop is possible, but only when many pings before it had little to do. Shared by all pings, this is O(1) per ping.', panels: [calls('each grey call cost one move', 5, 4)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 5], what: 'An empty list of times, and head at index 0.', why: 'Old calls stay in the list, and head only steps over them. Taking them out with shift would move all other values.' },
    { name: 'Record the call', lines: [6, 7], what: 'Add the new time at the end.', why: 'The new call counts too. It is also the place where the loop must stop.' },
    { name: 'Step over old calls', lines: [8, 8], what: 'While the call at head is before t − 3000, move head on.', why: 'The oldest call is always at head, so it is the first one to become too old.' },
    { name: 'Count', lines: [9, 9], what: 'Take the length of the list minus head.', why: 'head is also the number of calls that are too old.' },
  ],
  build: {
    gaps: [
      { line: 8, q: 'How do the old calls leave?', wrong: ['if (this.times[this.head] < t - 3000) this.head++;', 'while (this.times[this.head] <= t - 3000) this.head++;'], why: ['Only one old call leaves on each ping. At 7000 three calls are too old, and two of them are still counted.', 'A call exactly 3000 earlier is thrown out. At ping(3001) the call at 1 is lost, but it still counts.'] },
      { line: 9, q: 'How many calls are in the range?', wrong: ['return this.times.length;', 'return this.times.length - this.head - 1;'], why: ['The calls before head are still in the list. They are counted here, although they are too old.', 'head stands on a call that counts. This leaves one call out, so the first ping gives 0.'] },
    ],
  },
  say: [
    'The times only grow, so the start of the range only moves forward. A call that is too old never counts again.',
    'Calls get too old in the order they came. That is a queue: new calls at the end, old ones leave at the front.',
    'I keep all times in a list and an index head for the front. head moves on while its call is too old. The answer is the length minus head.',
    'Each call is added once and passed at most once. So a ping is O(1) on average, and the space is O(n).',
  ],
});

// ---------- 649 ----------
// "RDDRD": the two lists of the code, with r and d at the fronts. Grey entries are behind the front.
const SEN = [...'RDDRD'];
const seats = (label, map) => A(label, SEN, { cls: at(map) });
const line = (name, turns, i, p, map = {}) => A(`${name}${i < turns.length ? '' : `, ${p} is past the end`}`, turns, { cls: at({ ...span(0, i - 1, 'out'), ...map }), ptrs: i < turns.length ? [{ n: p, i, c: p === 'r' ? 'p1' : 'p2' }] : [] });

DSA.lesson(649, {
  hand: {
    ask: 'Every senator makes the best choice for their party. Which party wins?',
    why: 'The R at place 0 removes the D at place 1. The D at place 2 removes the R at place 3. The D at place 4 removes the R at place 0. Only D is left, so Dire wins.',
    wrong: [
      ['Radiant', 'This happens when a senator may only remove someone who stands later. Then the last D cannot reach the first R. But any senator of the other party is allowed.'],
    ],
  },
  ideas: [
    {
      name: 'Count the letters', cx: ['O(n)', 'O(1)'],
      say: 'Each turn removes one senator. So the party with more senators should win. If both have the same number, the party of the first senator wins.',
      code: ['function predictPartyVictory(senate) {', '  let diff = 0;', "  for (const c of senate) diff += c === 'R' ? 1 : -1;", "  if (diff === 0) diff = senate[0] === 'R' ? 1 : -1;", "  return diff > 0 ? 'Radiant' : 'Dire';", '}'],
      fails: { d: { senate: 'DDRRR' }, why: 'Radiant has three senators and Dire only two. But the two D act first and remove two R. The last R removes one D. In the next round the other D removes this R, and Dire wins.' },
      learn: 'It matters who acts first. A removed senator loses their turns, so we must play in order.',
    },
    {
      name: 'Play the rounds', cx: ['O(n²)', 'O(n)'],
      say: 'Keep all letters in a list and give each one its turn. The senator walks on to the next opponent and removes them. After the last place, go on at the first.',
      code: ['function predictPartyVictory(senate) {', '  const left = [...senate];', '  let i = 0;', "  while (left.includes('R') && left.includes('D')) {", '    let j = i;', '    while (left[j] === left[i]) j = (j + 1) % left.length;', '    left.splice(j, 1);', '    if (j > i) i++;', '    i %= left.length;', '  }', "  return left[0] === 'R' ? 'Radiant' : 'Dire';", '}'],
      slow: { steps: n => n * n / 2, why: 'Put 5,000 R before 5,000 D. Every R walks over all the other R to find a D. Then removing it moves everything behind it.' },
      learn: 'All the time goes into finding the next opponent. Each party needs its own line, with its next senator at the front.',
    },
  ],
  best: { name: 'Two queues', cx: ['O(n)', 'O(n)'], steps: n => 2 * n },
  sizes: { of: 'senators', n: [10, 1000, 10000] },
  see: () => [
    { ask: { q: 'It is the turn of the R at place 0. Which D should it remove?', right: 'The D at place 1', wrong: ['The D at place 4', 'Any D, the number left is the same'], show: [seats('senate', { 0: 'on' })] },
      note: 'Two D are left in both cases. But look at when they act. If the D at 1 goes, the first D turn comes at place 2. If the D at 4 goes, it comes already at place 1. Removing the next opponent makes the others wait longest, so it is always best.', panels: [seats('without the D at 1: the next D acts at 2', { 0: 'on', 1: 'bad', 2: 'r2' }), seats('without the D at 4: the next D acts at 1', { 0: 'on', 4: 'bad', 1: 'r2' })] },
    { note: 'So only the next senator of each party matters. We write the places of the R in rad and the places of the D in dire. r and d mark the fronts. The code calls the two front numbers a and b. The smaller one acts first: a = 0 removes b = 1.', panels: [line('rad', [0, 3], 0, 'r', { 0: 'on' }), line('dire', [1, 2, 4], 0, 'd', { 0: 'bad' })] },
    { ask: { q: 'The D at 1 is out. The R from place 0 has used its turn, but it is still in the game. Where does it go?', right: 'To the end of rad', wrong: ['It stays at the front of rad', 'Out of rad, like the D'] },
      note: 'It acts again in the next round, after everybody who still waits in this one. So its next turn gets the number 0 + n = 0 + 5 = 5. That is bigger than every place in the string. Both fronts move on.', panels: [line('rad', [0, 3, 5], 1, 'r', { 2: 'hit' }), line('dire', [1, 2, 4], 1, 'd')] },
    { note: 'Now a = 3 and b = 2. The D acts first and removes the R at 3. The D gets its next turn: 2 + 5 = 7. One comparison settles one turn, and nobody has to search.', panels: [line('rad', [0, 3, 5], 2, 'r', { 1: 'bad' }), line('dire', [1, 2, 4, 7], 2, 'd', { 3: 'hit' })] },
    { ask: { q: 'The fronts are a = 5 and b = 4. The 5 is the R from place 0. Who acts first?', right: 'The D at place 4', wrong: ['The R, because it stands at place 0', 'The R, because it won its last turn'] },
      note: 'The D at 4 still has its turn in round one. The R must wait for round two, and its number 5 says so. With its old number 0, it would act too early and remove this D. That is why we add n.', panels: [line('rad', [0, 3, 5], 3, 'r', { 2: 'bad' }), line('dire', [1, 2, 4, 7, 9], 3, 'd', { 4: 'hit' })] },
    { ask: { q: 'Now r is past the end of rad. What does that tell us?', right: 'No R is left, so Dire wins', wrong: ['Round one is over, so r goes back to 0', 'All R have acted, so the D act next'] },
      note: 'Every senator who is still in the game has a place in a line, because a winner is always pushed again. So an empty line means an empty party. The loop ends, and the other party is the answer.', panels: [line('rad', [0, 3, 5], 3, 'r'), line('dire', [1, 2, 4, 7, 9], 3, 'd', { 3: 'hit', 4: 'hit' })] },
  ],
  parts: [
    { name: 'Two lines', lines: [2, 3], what: 'Write the place of each R in rad and the place of each D in dire.', why: 'We walk from left to right, so both lines are sorted by turn from the beginning.' },
    { name: 'Take the fronts', lines: [4, 6], what: 'While both lines have somebody, take the next senator of each party.', why: 'Moving r and d on takes both out. The one who acts first comes back in the next step.' },
    { name: 'Settle one turn', lines: [7, 8], what: 'The smaller number acts. This senator goes to the end of their line with the place plus n.', why: 'The other one is not pushed again, so they are out of the game.' },
    { name: 'Answer', lines: [10, 10], what: 'The party that still has somebody in line wins.', why: 'Each step pushes one winner back, so the two lines are never empty together.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'Which two senators meet next?', wrong: ['const a = rad.pop(), b = dire.pop();'], why: ['pop takes the last senator of each party. But the first ones in line act before them, so they must be settled first.'] },
      { line: 7, q: 'When does the R win this turn, and what happens to it?', wrong: ['if (a < b) rad.push(a);', 'if (a > b) rad.push(a + n);'], why: ['It comes back with its old number. In "RDDRD" the first R then acts before the last D, and Radiant wins.', 'The bigger number acts later. Here the senator who waits longer removes the one whose turn it is.'] },
      { line: 8, q: 'And when the D acts first?', wrong: ['else dire.push(b);', 'else rad.push(a + n);'], why: ['It keeps its old number. In "DRR" the D then acts twice before the second R gets its turn.', 'This keeps the R, who was just removed, and loses the D, who acted.'] },
    ],
  },
  say: [
    'A senator should always remove the next opponent. The number that is left is the same, but the others act later.',
    'So I keep two queues with the places of the R and of the D. Only the two fronts matter.',
    'The smaller number acts first and removes the other one. It goes back into its queue with n added, because its next turn is in the next round.',
    'When one queue is empty, the other party wins. Each step removes one senator, so it is O(n) time and O(n) space.',
  ],
});

// ---------- 224 ----------
// "9-(5-(1+2))+4" is 9 - 2 + 4 = 11.
const CALC = '9-(5-(1+2))+4';
const text = (s, i) => A('s', [...s], { cls: at({ ...span(0, i - 1, 'pre'), [i]: 'on' }), ptrs: [{ n: 'ch', i, c: 'p1' }] });
const saved = items => L('stack (a result, then a sign, for each open bracket)', items.map(neg), 'stack');
const state = (result, num, sign) => vars(['result', result], ['num', num], ['sign', sign]);
const calc = (i, stack, result, num, sign) => [text(CALC, i), saved(stack), state(result, num, sign)];

DSA.lesson(224, {
  hand: {
    ask: 'Work this out with pen and paper. What is the value?',
    why: 'The bracket comes first: 2 + 3 = 5. Then we go from left to right: 7 − 5 = 2, and 2 + 10 = 12.',
    wrong: [
      [18, 'Here the minus is used only for the 2: 7 − 2 + 3 + 10. But it stands in front of the bracket, so the whole 5 is taken away.'],
      [-8, 'Here the minus also takes the 10 away. But the 10 stands after the bracket and has its own plus.'],
    ],
  },
  ideas: [
    {
      name: 'Skip the brackets', cx: ['O(n)', 'O(1)'],
      say: 'Begin with plus and minus only. Keep the result so far, the number we are reading, and the sign in front of it. Let us see what happens if we skip the brackets.',
      code: ['function calculate(s) {', '  let result = 0, num = 0, sign = 1;', '  for (const ch of s) {', "    if (ch >= '0' && ch <= '9') {", '      num = num * 10 + Number(ch);', "    } else if (ch === '+' || ch === '-') {", '      result += sign * num;', '      num = 0;', "      sign = ch === '+' ? 1 : -1;", '    }', '  }', '  return result + sign * num;', '}'],
      fails: { d: { s: '7 - (2 + 3)' }, why: 'The code works out 7 − 2 + 3 = 8. The minus reaches only the 2, because the plus inside the bracket sets a new sign. The right answer is 7 − 5 = 2.' },
      learn: 'The loop is fine without brackets. With them, the sign in front belongs to the value of the whole bracket.',
    },
    {
      name: 'Replace each bracket', cx: ['O(n²)', 'O(n)'],
      say: 'Find a bracket with no other bracket inside. Work it out with plus and minus only, and write its value into the text in its place. Repeat until no bracket is left.',
      code: ['function calculate(s) {', '  // no brackets here: join double signs, then add up all numbers with their signs', "  const flat = t => t.replaceAll('--', '+').replaceAll('+-', '-').match(/[+-]?\\d+/g)", '    .reduce((sum, x) => sum + Number(x), 0);', "  s = s.replaceAll(' ', '');", "  let close = s.indexOf(')');", '  while (close >= 0) {', "    const open = s.lastIndexOf('(', close);", '    s = s.slice(0, open) + flat(s.slice(open + 1, close)) + s.slice(close + 1);', "    close = s.indexOf(')');", '  }', '  return flat(s);', '}'],
      slow: { steps: n => n * n / 4, why: 'For every bracket, the code searches from the front and builds nearly the whole text again. A long text can have more than 100,000 brackets.' },
      learn: 'A closed bracket is only one number. We can go on with it directly, if we still know what stood in front.',
    },
  ],
  best: { name: 'Stack of paused sums', cx: ['O(n)', 'O(n)'], steps: n => n },
  sizes: { of: 'characters', n: [10, 1000, 300000] },
  see: () => [
    { ask: { q: 'First a text without brackets. We read one character at a time and have just read the 2. When is it right to add num to result?', right: 'When the next symbol comes', wrong: ['Now, because 12 is a whole number', 'After each digit, so also after the 1'], show: [text('12-5', 1), state(0, 12, 1)] },
      note: 'After the 2, one more digit could come. Only the next symbol tells us that the number is complete. At the minus we do result += sign × num, which gives 12. num goes back to 0. The minus itself belongs to the next number, so it is kept in sign as −1.', panels: [text('12-5', 2), state(12, 0, -1)] },
    { ask: { q: 'We read the 5, and the text ends. What does result hold after the loop?', right: '12', wrong: ['7', '17'] },
      note: 'No symbol comes after the 5, so it still waits in num. After the loop we must add sign × num one last time: 12 − 5 = 7.', panels: [text('12-5', 3), state(12, 5, -1)] },
    { ask: { q: 'Now a text with brackets. A "(" comes. What will we need from here when this bracket closes?', right: 'result and sign', wrong: ['Only result', 'Only sign'], show: calc(2, [], 9, 0, -1) },
      note: 'Say the bracket has the value v. Then the outer sum goes on with 9 + (−1) × v. So we save the 9 and the −1 on a stack. The inside is a new small sum, and it starts like the whole text did: result = 0, sign = 1.', panels: calc(2, [9, -1], 0, 0, 1) },
    { ask: { q: 'Inside we read "5-". Then the next "(" comes, while the first bracket is still open. Which of the two closes first?', right: 'The one opened last', wrong: ['The one opened first', 'We cannot know yet'], show: calc(4, [9, -1], 5, 0, -1) },
      note: 'So the numbers saved last are needed first, and that is what a stack gives us. We push 5 and −1 on top. The 9 and the −1 of the outer sum stay safe under them. Then the inner sum starts at 0.', panels: calc(5, [9, -1, 5, -1], 0, 0, 1) },
    { ask: { q: 'We have read "1+2", and now the first ")" comes. What must happen before we use the stack?', right: 'The 2 must be added to result', wrong: ['result must go back to 0', 'The 5 must be added to result'], show: calc(9, [9, -1, 5, -1], 1, 2, 1) },
      note: 'A ")" ends a number too, just like a plus or a minus. So first result += sign × num gives 1 + 2 = 3, and num is 0 again. Now 3 is the value of the inner bracket.', panels: calc(9, [9, -1, 5, -1], 3, 0, 1) },
    { ask: { q: 'result is 3. How do we put it back into the sum "5 − ( … )"?', right: '3 × (−1), then + 5', wrong: ['3 + 5, then × (−1)', '3 × 5, then + (−1)'] },
      note: 'The sign was pushed last, so the first pop gives the sign: 3 × (−1) = −3. The second pop gives the older result: −3 + 5 = 2. Now result is the value of "5-(1+2)", and we are back in the outer bracket.', panels: calc(9, [9, -1], 2, 0, 1) },
    { ask: { q: 'The next character is ")" again. As before, we first do result += sign × num. What is result after this step?', right: '2, because num is already 0', wrong: ['4, because the 2 is added once more', '−2, because the sign in front is a minus'] },
      note: 'num is 0, because we clear it each time a number is used. So result stays 2. Then the two pops give 2 × (−1) + 9 = 7. The stack is empty, and "+4" is read as usual. The answer is 7 + 4 = 11.', panels: calc(10, [], 7, 0, 1) },
    { ask: { q: 'One case is left: a text can start with a minus. No number stands before it. What must we add to the code?', right: 'Nothing', wrong: ['A test that starts sign at −1', 'A step that writes a 0 in front of the text'], show: [text('-(3-12)', 0), state(0, 0, 1)] },
      note: 'result and num are both 0, so adding changes nothing. sign becomes −1. The "(" then saves 0 and −1. The bracket is 3 − 12 = −9, and −9 × (−1) + 0 = 9.', panels: [text('-(3-12)', 0), state(0, 0, -1)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'An empty stack, and one sum with its result, its number and its sign.', why: 'These three variables always belong to the innermost open bracket. The outer sums wait on the stack.' },
    { name: 'Digit', lines: [4, 6], what: 'Take one character. A digit moves num one place to the left and is added.', why: 'A number can have many digits. After 1 and 2, num is 1 × 10 + 2.' },
    { name: 'Plus or minus', lines: [7, 10], what: 'Add the finished number, clear num, and remember the new sign.', why: 'The old sign must be used before the new one is written over it.' },
    { name: 'Open a bracket', lines: [11, 14], what: 'Push result and sign. Then start a new sum with 0 and plus.', why: 'num needs no saving. A number never stands directly before a bracket, so it is 0 here.' },
    { name: 'Close a bracket', lines: [15, 19], what: 'Add the last number inside. Then multiply by the saved sign and add the saved result.', why: 'After this, the bracket is part of the outer sum, as if it had been one number.' },
    { name: 'Last number', lines: [22, 22], what: 'Add the number that still waits, and return.', why: 'If the text ends with a bracket, num is 0 and this changes nothing.' },
  ],
  build: {
    gaps: [
      { line: 12, q: 'What do we save when a bracket opens?', wrong: ['stack.push(sign, result);', 'stack[0] = result; stack[1] = sign;'], why: ['Now the result lies on top. At the ")" the bracket is multiplied by the older result, and the sign is added.', 'There is room for only one open bracket. An inner bracket writes over what the outer one has saved.'] },
      { line: 14, q: 'A new sum starts. What else must be reset?', wrong: ['num = 0;'], why: ['num is 0 already, but the old minus stays in sign and hits the first number inside. "7-(2+3)" becomes 7 − (−2 + 3) = 6.'] },
      { line: 18, q: 'result is now the value of the bracket. How do we use the first number from the stack?', wrong: ['sign *= stack.pop();', 'result *= stack.shift();'], why: ['sign belongs to the next number, but the bracket is already in result. So the minus in front of it is lost: "7-(2+3)" gives 5 + 7 = 12.', 'shift takes the bottom of the stack. That is a saved result, not the sign.'] },
      { line: 22, q: 'The loop is over. What do we return?', wrong: ['return result;'], why: ['A number is added only when a symbol follows it. In "1 + 1" the last 1 is still in num, so this gives 1.'] },
    ],
  },
  say: [
    'Without brackets I need only three things: the result so far, the number I am reading, and the sign in front of it.',
    'When a bracket opens, the outer sum must wait. I push its result and the sign of the bracket, and start a new sum at 0.',
    'When it closes, I multiply its value by the saved sign and add the saved result. The last opened bracket closes first, so I need a stack.',
    'A number is added when the next symbol comes. So I add the last one after the loop.',
    'Each character is read once, so it is O(n) time. The stack takes O(n) space when the brackets are deep.',
  ],
});
})();
