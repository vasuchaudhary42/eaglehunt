// Full lessons for js/problems/graph-3.js: arrows that say "first this, then that" (207, 210, 269), and cheapest ways (743, 787, 778).
(() => {
const lg = n => Math.ceil(Math.log2(n + 1));
// A graph with arrows. spots: { id: [x, y] }, edges: [[from, to, weight?]], lab: { id: text below }, cls: { id: colour }, hot: { 'from>to': colour }.
const net = (label, spots, edges, lab = {}, cls = {}, hot = {}) => GR(label,
  Object.keys(spots).map(k => ({ id: k, v: k, x: spots[k][0], y: spots[k][1], c: cls[k] || '', lab: lab[k] === undefined ? '' : String(lab[k]) })),
  edges.map(([a, b, w]) => ({ a: String(a), b: String(b), dir: true, c: hot[`${a}>${b}`] || '', ...(w === undefined ? {} : { w }) })));
const queue = items => L('queue: free courses', items.map(String), 'queue');

// ---------- 207 ----------
const S207 = { 0: [0, 0.5], 1: [0.35, 0.05], 2: [0.35, 0.95], 3: [0.68, 0.5], 4: [1, 0.5] }, E207 = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]];
const C207 = { 0: [0, 0.5], 1: [0.4, 0.5], 2: [0.7, 0.05], 3: [1, 0.7] }, K207 = [[0, 1], [1, 2], [2, 3], [3, 1]];
const counts = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? `in ${v}` : v]));

DSA.lesson(207, {
  hand: {
    preset: 1,
    ask: 'The pair [1, 0] means: finish course 0 before course 1. Can all four courses be finished?',
    why: 'Only course 0 can be taken. Course 1 needs 3, course 3 needs 2, and course 2 needs 1. Each of the three waits for another one.',
    wrong: [
      [true, 'This stops at the pair [1, 0]. Course 0 is done, but course 1 stands in a second pair, [1, 3], and course 3 can never come first.'],
    ],
  },
  ideas: [
    {
      name: 'Seen twice is a circle', cx: ['O(V × (V + E))', 'O(V + E)'],
      say: 'Walk from a course to the courses it needs, and on to what those need. If the walk meets a course again, the rules go in a circle.',
      code: ['function canFinish(n, prerequisites) {', '  const needs = Array.from({ length: n }, () => []);', '  for (const [a, b] of prerequisites) needs[a].push(b);', '  const seen = new Set();', '  const circle = c => {', '    if (seen.has(c)) return true;', '    seen.add(c);', '    return needs[c].some(b => circle(b));', '  };', '  for (let c = 0; c < n; c++) {', '    seen.clear();', '    if (circle(c)) return false;', '  }', '  return true;', '}'],
      fails: { d: { n: 5, pre: [[1, 0], [2, 0], [3, 1], [3, 2], [4, 3]] }, why: 'Course 3 needs 1 and 2, and both of them need 0. The walk from 3 meets course 0 twice, on two different ways. That is no circle: two courses need course 0, and that is allowed.' },
      learn: 'Meeting a course twice proves nothing. Ask instead: does every course get its turn at some time?',
    },
    {
      name: 'Look for free courses', cx: ['O(V × (V + E))', 'O(V + E)'],
      say: 'Go over all courses and take each one whose needs are done. Do this again and again, until a whole round takes nothing.',
      code: ['function canFinish(n, prerequisites) {', '  const needs = Array.from({ length: n }, () => []);', '  for (const [a, b] of prerequisites) needs[a].push(b);', '  const done = new Set();', '  let moved = true;', '  while (moved) {', '    moved = false;', '    for (let c = 0; c < n; c++)', '      if (!done.has(c) && needs[c].every(b => done.has(b))) {', '        done.add(c);', '        moved = true;', '      }', '  }', '  return done.size === n;', '}'],
      slow: { steps: n => n * (n + 1) / 2, why: 'The table shows a bad case: course 0 needs 1, course 1 needs 2, and so on. Each round takes only one course, but looks at all the others again.' },
      learn: 'Taking a course can free only the courses that need it. So look at those, and at no others.',
    },
  ],
  best: { name: 'Count what is missing', cx: ['O(V + E)', 'O(V + E)'], steps: n => 2 * n - 1 },
  sizes: { of: 'courses, each one needs the next', n: [10, 100, 2000] },
  see: () => [
    { note: 'Draw each course as a circle. The pair [1, 0] becomes an arrow from 0 to 1, because course 0 comes first. So an arrow means "this one before that one", and it counts only in its own direction. A graph with such arrows is called a directed graph.', panels: [net('example 1: five pairs, five arrows', S207, E207, {}, { 0: 'on', 1: 'sel' }, { '0>1': 'on' })] },
    { ask: { q: 'Two arrows point into course 3. What do they tell us?', right: 'Which courses 3 needs directly', wrong: ['Which courses must wait for 3', 'All the courses that come before 3, near and far'] },
      note: 'The number of arrows that point into a course is its in-degree. Course 3 has 2, for courses 1 and 2. In the code this is indeg[3]. A course with in-degree 0 needs nothing, so it is free. Only course 0 is free now. It goes into the queue, the line of courses that we may take next.', panels: [net('below each course: its in-degree', S207, E207, counts({ 0: 0, 1: 1, 2: 1, 3: 2, 4: 1 }), { 0: 'sel', 3: 'on' }, { '1>3': 'on', '2>3': 'on' }), queue([0])] },
    { ask: { q: 'We take course 0. Whose number changes now?', right: 'Only those of courses 1 and 2', wrong: ['Those of courses 1, 2, 3 and 4, because all of them come later', 'Only that of course 0'] },
      note: 'Course 0 is done, so its two arrows ask for nothing more. We follow just these arrows and take 1 off at each end. From now on, indeg says how many needed courses are still missing. Courses 1 and 2 reach 0 and join the queue.', panels: [net('course 0 is taken', S207, E207, counts({ 0: 'taken', 1: 0, 2: 0, 3: 2, 4: 1 }), { 0: 'pre', 1: 'sel', 2: 'sel' }, { '0>1': 'on', '0>2': 'on' }), queue([1, 2])] },
    { ask: { q: 'Next we take course 1. What happens to course 3?', right: 'It goes down to 1 and keeps waiting', wrong: ['It joins the queue, because a course it needs is done', 'It joins the queue now, and once more after course 2'] },
      note: 'Course 2 is still missing. Only the last missing course brings the number to 0, so course 3 joins the queue exactly once. Here the first idea saw a circle, but two arrows into one course are only two things to wait for.', panels: [net('course 1 is taken', S207, E207, counts({ 0: 'taken', 1: 'taken', 2: 0, 3: 1, 4: 1 }), { 0: 'pre', 1: 'pre', 2: 'sel', 3: 'on' }, { '0>1': 'pre', '0>2': 'pre', '1>3': 'on' }), queue([2])] },
    { ask: { q: 'We take course 2, and then all that gets free. How does example 1 end?', right: 'All five courses are taken', wrong: ['Course 3 is taken, course 4 is not', 'Course 3 is taken twice, once for each arrow'] },
      note: 'Course 2 brings course 3 from 1 to 0, and course 3 brings course 4 to 0. The code counts each course it takes in taken. At the end taken is 5, as large as n, so the answer is true.', panels: [net('every course had its turn', S207, E207, counts({ 0: 'taken', 1: 'taken', 2: 'taken', 3: 'taken', 4: 'taken' }), { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'pre', 4: 'pre' }), queue([]), L('result', ['taken = 5', 'n = 5', 'true'])] },
    { ask: { q: 'Now example 2, where 1, 2 and 3 form a circle. Course 0 was free at the start, and we take it. What is in the queue after that?', right: 'Nothing', wrong: ['Course 1', 'Course 3'], show: [net('example 2 at the start', C207, K207, counts({ 0: 0, 1: 2, 2: 1, 3: 1 }), { 0: 'sel' }), queue([0])] },
      note: 'Course 1 goes from 2 to 1. The arrow from course 0 is used up, but the arrow from course 3 is still there. No course has 0, so the queue is empty and the loop ends.', panels: [net('stuck: every course left has an arrow into it', C207, K207, counts({ 0: 'taken', 1: 1, 2: 1, 3: 1 }), { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'bad' }, { '0>1': 'pre' }), queue([])] },
    { ask: { q: 'One of the courses 1, 2, 3 would have to be taken before the other two. Why can none of them be that one?', right: 'Each has an arrow from another of the three', wrong: ['Course 0 was taken too early', 'We looked at them in the wrong order'] },
      note: 'Course 1 needs 3, 2 needs 1, and 3 needs 2. So a circle never empties. We need no search for the circle, the count shows it: taken is 1 and n is 4. They differ, so the answer is false.', panels: [net('nobody in the circle can be first', C207, K207, { 0: 'taken' }, { 0: 'out', 1: 'bad', 2: 'bad', 3: 'bad' }, { '0>1': 'pre', '1>2': 'bad', '2>3': 'bad', '3>1': 'bad' }), L('result', ['taken = 1', 'n = 4', 'false'])] },
  ],
  parts: [
    { name: 'Two lists', lines: [2, 3], what: 'adj[x] will hold the courses that need x. indeg[x] will hold how many courses x still needs.', why: 'When x is done, adj[x] says whom to tell. indeg[x] says whether x is free.' },
    { name: 'Draw the arrows', lines: [4, 7], what: 'For each pair [a, b], add the arrow from b to a and count it at a.', why: 'The needed course b comes first, so the arrow starts there.' },
    { name: 'Start with the free ones', lines: [8, 9], what: 'Put every course with in-degree 0 into the queue.', why: 'There can be several of them, in any place of the list.' },
    { name: 'Take a course', lines: [10, 13], what: 'Take a course u out of the queue and count it.', why: 'Everything in the queue is free, so any of them may be taken now.' },
    { name: 'Tell the ones that wait', lines: [14, 18], what: 'Follow each arrow of u, take 1 off, and push a course that reaches 0.', why: 'Each arrow is followed once in the whole run. This is what makes it fast.' },
    { name: 'Compare', lines: [19, 19], what: 'Return whether all n courses were taken.', why: 'When the queue is empty, the courses left all wait for each other or behind a circle.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'The pair [a, b]: which list gets a new entry?', wrong: ['adj[a].push(b);'], why: ['This turns the arrow around, but the count is still added at a. Taking b then does not lower the count of a, so a never becomes free.'] },
      { line: 9, q: 'Who starts in the queue?', wrong: ['if (indeg[0] === 0) queue.push(0);', 'for (let i = 0; i < n; i++) if (adj[i].length === 0) queue.push(i);'], why: ['Course 0 is not always the start. Other courses can be free too, and course 0 may need something.', 'An empty adj[i] means that nobody waits for i. The question is whether i itself waits for something.'] },
      { line: 16, q: 'When does v go into the queue?', wrong: ['queue.push(v);', 'if (indeg[v] === 1) queue.push(v);'], why: ['A course that needs two others is pushed twice. taken then counts it twice and does not match n.', 'Here one needed course is still missing. And a course with a single need goes straight from 1 to 0, so it is never pushed.'] },
      { line: 19, q: 'The queue is empty. What is the answer?', wrong: ['return queue.length === 0;'], why: ['The queue is always empty after the loop, also when a circle is left over. So this is always true.'] },
    ],
  },
  say: [
    'I draw an arrow from each needed course to the course that needs it, and I count the arrows into every course.',
    'A course with count 0 is free. I take it, follow its arrows and lower the counts. A course that reaches 0 joins the queue.',
    'In a circle each course waits for another one of the circle. So its counts never reach 0, and those courses are never taken.',
    'So the answer is true exactly when I took all n courses. Every course and every pair is handled once: O(V + E) time and space.',
  ],
});

// ---------- 210 ----------
const S210 = { 0: [0, 0.5], 1: [0.32, 0.05], 2: [0.32, 0.95], 3: [0.64, 0.5], 4: [1, 0.05], 5: [1, 0.95] }, E210 = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]];
const C210 = { 0: [0, 0.2], 1: [0.32, 0.2], 2: [0.68, 0.2], 3: [1, 0.2], 4: [0, 0.95] }, K210 = [[0, 1], [1, 2], [2, 1], [2, 3]];
const orderRow = (label, items, n, cls = {}) => A(label, Array.from({ length: n }, (_, i) => (i < items.length ? items[i] : '')), { cls: i => cls[i] || (i < items.length ? 'pre' : '') });

DSA.lesson(210, {
  call: (f, d) => f(d.n, d.pre),
  hand: {
    ask: 'The pair [1, 0] means: course 0 comes before course 1. Which list is a possible order?',
    why: 'Go through the pairs: 0 stands before 1 and 2, both of these before 3, and 3 before 4 and 5. Other orders are right too, for example 0, 2, 1, 3, 5, 4.',
    wrong: [
      [[5, 4, 3, 2, 1, 0], 'This reads each pair from left to right. But in [1, 0] the second number comes first.'],
      [[0, 1, 3, 2, 4, 5], 'Course 3 stands in two pairs, [3, 1] and [3, 2]. Having taken 1 is not enough, 2 must come before it too.'],
    ],
  },
  ideas: [
    {
      name: 'Fewest needs first', cx: ['O(E + V log V)', 'O(V)'],
      say: 'Count how many courses each course needs. Sort by this number, so the courses with few needs come first.',
      code: ['function findOrder(n, prerequisites) {', '  const count = new Array(n).fill(0);', '  for (const [a] of prerequisites) count[a]++;', '  const order = Array.from({ length: n }, (_, i) => i);', '  return order.sort((x, y) => count[x] - count[y]);', '}'],
      fails: { d: { n: 6, pre: [[1, 0], [2, 0], [3, 1], [3, 2], [4, 3], [5, 3]] }, why: 'Courses 4 and 5 need only one course, so they stand before course 3, which needs two. But that one course is 3 itself.' },
      learn: 'How many needs a course has says little. What matters is whether they are already in the order.',
    },
    {
      name: 'Needs first, then me', cx: ['O(V + E)', 'O(V + E)'],
      say: 'Before a course goes into the order, visit all the courses it needs. Skip a course that was visited before.',
      code: ['function findOrder(n, prerequisites) {', '  const needs = Array.from({ length: n }, () => []);', '  for (const [a, b] of prerequisites) needs[a].push(b);', '  const seen = new Set(), order = [];', '  const visit = c => {', '    if (seen.has(c)) return;', '    seen.add(c);', '    for (const b of needs[c]) visit(b);', '    order.push(c);', '  };', '  for (let c = 0; c < n; c++) visit(c);', '  return order;', '}'],
      fails: { d: { n: 4, pre: [[1, 0], [2, 1], [0, 2], [3, 0]] }, why: 'Without a circle, this order is right. But here courses 0, 1 and 2 form a circle. Course 1 needs 0, finds it in seen and goes into the order. But the visit of 0 had only begun, 0 was not in the order yet.' },
      learn: 'Place a course only when nothing it needs is missing. Then a circle shows itself: its courses are never placed.',
    },
  ],
  best: { name: 'Place what is free', cx: ['O(V + E)', 'O(V + E)'] },
  see: () => [
    { ask: { q: 'Take an order that keeps all the rules and write it as a row. What is true for every arrow of the graph?', right: 'Its start stands somewhere left of its end', wrong: ['Its start stands directly beside its end', 'Its start has a smaller number than its end'], show: [net('example 1: an arrow means "before"', S210, E210)] },
      note: 'The arrow from 1 to 3 jumps over 2 here, and that is fine. Such a row, where every arrow goes from left to right, is called a topological order.', panels: [net('the arrow from 1 to 3', S210, E210, {}, { 1: 'on', 3: 'on' }, { '1>3': 'on' }), orderRow('one possible order', [0, 1, 2, 3, 4, 5], 6, { 1: 'on', 3: 'on' })] },
    { ask: { q: 'We fill the row from the left. Which course can stand at the first place?', right: 'One with no arrow into it', wrong: ['One with no arrow out of it', 'One with the most arrows out of it'] },
      note: 'As in problem 207, indeg counts the arrows into a course that are still open. Course 0 has none, so nothing has to stand left of it. We place it, and its arrows are used up. Now 1 and 2 are free.', panels: [net('below: the open arrows into a course', S210, E210, counts({ 0: 'placed', 1: 0, 2: 0, 3: 2, 4: 1, 5: 1 }), { 0: 'pre', 1: 'sel', 2: 'sel' }, { '0>1': 'pre', '0>2': 'pre' }), orderRow('order', [0], 6)] },
    { ask: { q: 'Courses 1 and 2 are both free. What if we place 2 before 1?', right: 'We get another order, and it is right too', wrong: ['Course 3 gets free before 1 is placed', 'Course 1 has to wait until 3 is placed'] },
      note: 'All that a free course needs is already on its left, so it breaks no rule. And if one goes first, the other stays free, because no new arrows ever appear. So there is no bad choice, and we never go back. Our queue gives 1, then 2. Another choice gives another right order.', panels: [net('1 and 2 are placed', S210, E210, counts({ 0: 'placed', 1: 'placed', 2: 'placed', 3: 0, 4: 1, 5: 1 }), { 0: 'pre', 1: 'pre', 2: 'pre', 3: 'sel' }, { '0>1': 'pre', '0>2': 'pre', '1>3': 'pre', '2>3': 'pre' }), orderRow('order', [0, 1, 2], 6)] },
    { note: 'Cut away what is placed. Courses 3, 4 and 5 are left, and again we look for a course with no open arrow into it. It is the same task with fewer courses. So the same step works until the row is full: 3 comes next, then 4 and 5 in any order.', panels: [net('what is left', { 3: S210[3], 4: S210[4], 5: S210[5] }, [[3, 4], [3, 5]], counts({ 3: 0, 4: 1, 5: 1 }), { 3: 'sel' }), orderRow('order', [0, 1, 2], 6)] },
    { ask: { q: 'Now example 3. Courses 0 and 4 are placed, and the queue is empty. Course 3 is not on the circle. Why is it not placed?', right: 'It needs 2, and 2 never comes', wrong: ['No arrow leaves it, so nobody asks for it', 'It was not free at the start'], show: [net('example 3: 1 and 2 need each other', C210, K210, counts({ 0: 'placed', 1: 1, 2: 1, 3: 1, 4: 'placed' }), { 0: 'pre', 1: 'bad', 2: 'bad', 4: 'pre' }, { '0>1': 'pre' })] },
      note: 'A circle also blocks everything behind it. The row keeps 3 empty places, so order has length 2 and n is 5. Half an order is no answer: the code compares the lengths and returns an empty list.', panels: [net('the circle blocks course 3 too', C210, K210, counts({ 0: 'placed', 1: 1, 2: 1, 3: 1, 4: 'placed' }), { 0: 'pre', 1: 'bad', 2: 'bad', 3: 'on', 4: 'pre' }, { '0>1': 'pre', '1>2': 'bad', '2>1': 'bad', '2>3': 'on' }), orderRow('order', [0, 4], 5)] },
  ],
  parts: [
    { name: 'Start', lines: [2, 3], what: 'Get the arrows and the counts. Put every free course into the queue q.', why: 'indeg.map((_, v) => v) makes the list of all course numbers. The filter keeps those with count 0.' },
    { name: 'Place a course', lines: [4, 5], what: 'Take a free course u and write it at the end of the order.', why: 'All that u needs was placed before, so it stands on its left.' },
    { name: 'Free others', lines: [6, 8], what: 'Take 1 off at each course that waited for u. If nothing is missing any more, it joins the queue.', why: '--indeg[v] lowers the count first and then gives the new value to the test.' },
    { name: 'Check the length', lines: [9, 9], what: 'Return the order if it holds all n courses, else an empty list.', why: 'A short order means that some courses wait for ever.' },
    { name: 'Build the graph', lines: [11, 14], what: 'For each pair [a, b], add the arrow from b to a and count it at a.', why: 'It is the same preparation as in 207, moved into its own function.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Which courses start in q?', wrong: ['const q = indeg.map((_, v) => v).filter(v => adj[v].length === 0), order = [];', 'const q = [0], order = [];'], why: ['These are the courses that nobody needs. They belong to the end of the order, not to its start.', 'Course 0 may need others itself, and other courses can be free too. Those would never get in.'] },
      { line: 7, q: 'u is placed. What happens to v?', wrong: ['if (indeg[v]-- === 0) q.push(v);', 'if (--indeg[v] >= 0) q.push(v);'], why: ['This tests the old count and lowers it afterwards. When the last needed course is placed, the old count is 1, so v is not pushed.', 'This is true for every arrow. A course that needs two others gets in after the first one, and then again.'] },
      { line: 9, q: 'The queue is empty. What do we return?', wrong: ['return order;', 'return order.length === n ? order.reverse() : [];'], why: ['With a circle, order holds only a part of the courses. The task wants an empty list then.', 'We placed the courses from first to last. Turned around, every arrow points the wrong way.'] },
      { line: 13, q: 'How does a pair [a, b] become an arrow?', wrong: ['for (const [a, b] of pre) { adj[a].push(b); indeg[b]++; }'], why: ['Every arrow is turned around, so the order comes out backward. In 207 this mistake stays hidden, because a turned circle is still a circle.'] },
    ],
  },
  say: [
    'The order must be a row in which every arrow points to the right. That is a topological order.',
    'At any moment I may place any course that has no open arrow into it. Everything it needs already stands on its left.',
    'Placing it uses up its arrows. A course whose count reaches 0 joins the queue.',
    'If the order has fewer than n courses at the end, the rest is blocked by a circle, and I return an empty list. The time and space are O(V + E).',
  ],
});

// ---------- 269 ----------
const S269 = { w: [0, 0.2], e: [0.25, 0.65], r: [0.5, 0.2], t: [0.75, 0.65], f: [1, 0.2] }, E269 = [['t', 'f'], ['w', 'e'], ['r', 't'], ['e', 'r']];
// Two words, one under the other; j is the place where they are compared.
const twoWords = (label, a, b, cls) => { const n = Math.max(a.length, b.length), row = (w, k) => Array.from({ length: n }, (_, i) => (i < w.length ? { v: w[i], c: cls(i, k) } : { v: '', c: 'none' })); return G(label, [row(a, 0), row(b, 1)], { rh: ['a', 'b'], ch: Array.from({ length: n }, (_, i) => String(i)) }); };
const free = items => L('queue: letters with count 0', items, 'queue');

DSA.lesson(269, {
  hand: {
    ask: 'These words are sorted by an alphabet that we do not know. Which order of the letters fits?',
    why: 'wrt, wrf: t before f. wrf, er: w before e. er, ett: r before t. ett, rftt: e before r. Together: w, e, r, t, f.',
    wrong: [
      ['wrtfe', 'This is the order in which the letters appear when we read the list. But ett stands before rftt, so e must come before r.'],
      ['werft', 'Here f comes before t. Then wrf would have to stand before wrt.'],
    ],
  },
  ideas: [
    {
      name: 'First letters', cx: ['O(C)', 'O(1)'],
      say: 'The words are sorted, so their first letters are sorted too. Read these from top to bottom, then add the letters that are left.',
      code: ['function alienOrder(words) {', '  const order = new Set();', '  for (const w of words) order.add(w[0]);', '  for (const w of words)', '    for (const c of w) order.add(c);', '  return [...order].join(\'\');', '}'],
      fails: { d: { words: ['ac', 'ab', 'b'] }, why: 'The first letters say only that a comes before b. But ac stands before ab, and both start with a. So the second letters decided, and c comes before b.' },
      learn: 'When two words begin with the same letters, a later place decides. So compare words in pairs, letter by letter.',
    },
    {
      name: 'Every difference', cx: ['O(C)', 'O(1)'],
      say: 'Compare each word with the next one. Wherever their letters differ, the upper letter comes first. Then order the letters like the courses in 210.',
      code: ['function alienOrder(words) {', '  const adj = new Map(), indeg = new Map();', '  for (const w of words) for (const c of w) { adj.set(c, new Set()); indeg.set(c, 0); }', '  for (let i = 0; i + 1 < words.length; i++) {', '    const a = words[i], b = words[i + 1];', '    for (let j = 0; j < a.length && j < b.length; j++)', '      if (a[j] !== b[j] && !adj.get(a[j]).has(b[j])) {', '        adj.get(a[j]).add(b[j]);', '        indeg.set(b[j], indeg.get(b[j]) + 1);', '      }', '  }', '  const queue = [...indeg.keys()].filter(c => indeg.get(c) === 0);', '  let order = \'\';', '  for (const c of queue) {', '    order += c;', '    for (const d of adj.get(c)) {', '      indeg.set(d, indeg.get(d) - 1);', '      if (indeg.get(d) === 0) queue.push(d);', '    }', '  }', '  return order.length === indeg.size ? order : \'\';', '}'],
      fails: { d: { words: ['ba', 'bc', 'ac', 'cab'] }, why: 'ac and cab differ at the first place: a before c. The code also reads the second place and adds c before a. Now a and c wait for each other, so a good list looks impossible.' },
      learn: 'Each pair of neighbours gives at most one rule: the one at the first place where they differ.',
    },
  ],
  best: { name: 'First difference only', cx: ['O(C)', 'O(1)'] },
  see: () => [
    { ask: { q: 'The word a = wrt stands directly before b = wrf in the sorted list. What does this tell us?', right: 't comes before f', wrong: ['w comes before r, and r before t', 'Nothing, because both words start with w'], show: [twoWords('two neighbour words', 'wrt', 'wrf', () => '')] },
      note: 'j walks to the right as long as the letters are equal. It stops at place 2, where t stands over f. This difference alone put wrt first. So we draw an arrow from t to f. As in 210, an arrow means "before".', panels: [twoWords('first difference at j = 2', 'wrt', 'wrf', i => (i === 2 ? 'on' : 'pre')), net('the first arrow', S269, [['t', 'f']], {}, { t: 'on', f: 'on' }, { 't>f': 'on' })] },
    { ask: { q: 'Which pairs of words do we have to compare to find all the rules?', right: 'Each word with the next one', wrong: ['Each word with every other word', 'The first word with each other word'] },
      note: 'A list is sorted when every word fits to the next one. So the neighbours hold all the facts, and a pair like wrt and ett adds nothing new. Five words give four pairs, and here four arrows.', panels: [L('neighbours', ['wrt, wrf: t → f', 'wrf, er: w → e', 'er, ett: r → t', 'ett, rftt: e → r']), net('all arrows, with in-degrees', S269, E269, counts({ w: 0, e: 1, r: 1, t: 1, f: 1 }), { w: 'sel' }), free(['w'])] },
    { ask: { q: 'Say the second word was wrfq. No pair gives an arrow for q. What do we do with q in the answer?', right: 'It may stand anywhere, but it must be there', wrong: ['We leave it out, because no rule names it', 'We put it at the end, because the other letters have rules'] },
      note: 'The answer needs every letter that appears. So the code first gives each letter a place in adj and indeg, before it looks at any pair. q has no open arrow into it, so it starts in the queue beside w.', panels: [net('a letter without arrows', { ...S269, q: [0, 0.95] }, E269, counts({ w: 0, e: 1, r: 1, t: 1, f: 1, q: 0 }), { w: 'sel', q: 'on' }), free(['w', 'q'])] },
    { ask: { q: 'Now example 2: ba, bc, ac, cab. The first pair says a before c, and the last pair says it again. What if we add 1 to the count of c both times?', right: 'c never gets down to 0', wrong: ['c stands in the answer twice', 'Nothing, it is the same rule'], show: [L('neighbours', ['ba, bc: a → c', 'bc, ac: b → a', 'ac, cab: a → c'])] },
      note: 'adj.get(a) is a Set, so it holds c only once. When a is placed, c goes down by 1 and not by 2. So the code adds an arrow and its count only when the arrow is new.', panels: [L('neighbours', ['ba, bc: a → c', 'bc, ac: b → a', 'ac, cab: a → c']), net('two arrows, not three', { b: [0, 0.4], a: [0.5, 0.4], c: [1, 0.4] }, [['b', 'a'], ['a', 'c']], counts({ b: 0, a: 1, c: 1 }), { b: 'sel', c: 'on' }, { 'a>c': 'on' })] },
    { ask: { q: 'The list is z, x, z. What will the code notice?', right: 'No letter is free, so the queue starts empty', wrong: ['The word z stands in the list twice, which is not allowed', 'The second arrow is old, so it is not added'] },
      note: 'This is the first impossible case. The arrows z → x and x → z form a circle: each letter must come before the other. The order stays shorter than the number of letters, so the answer is an empty string.', panels: [L('neighbours', ['z, x: z → x', 'x, z: x → z']), net('a circle of two letters', { z: [0.2, 0.4], x: [0.8, 0.4] }, [['z', 'x'], ['x', 'z']], counts({ z: 1, x: 1 }), { z: 'bad', x: 'bad' }, { 'z>x': 'bad', 'x>z': 'bad' }), free([])] },
    { ask: { q: 'The list is abc, ab. Which arrow do we get, and is the list possible?', right: 'No arrow, and the list is impossible', wrong: ['No arrow, so any order of the letters fits', 'An arrow from c to b, so the list is possible'], show: [twoWords('two neighbour words', 'abc', 'ab', () => '')] },
      note: 'This is the second impossible case. j reaches the end of b without a difference, and a still goes on. The shorter word must always stand first. No arrow can show this fault, so the code needs its own check. The other way round, ab before abc, is fine.', panels: [twoWords('b ends at j = 2, a goes on', 'abc', 'ab', i => (i === 2 ? 'bad' : 'pre'))] },
  ],
  parts: [
    { name: 'All letters', lines: [2, 5], what: 'Give each letter an empty set of arrows and the count 0.', why: 'A letter that no rule names must still get into the answer.' },
    { name: 'First difference', lines: [6, 9], what: 'Take two neighbour words and move j over their equal letters.', why: 'Equal letters at the same place decide nothing.' },
    { name: 'Impossible words', lines: [10, 10], what: 'If b has ended and a has not, return an empty string.', why: 'The longer word stands before its own beginning. No alphabet allows that.' },
    { name: 'One arrow', lines: [11, 14], what: 'If there is a difference and the arrow is new, add it and count it.', why: 'j = a.length means that a is the beginning of b, or equal to it. That gives no rule.' },
    { name: 'Free letters', lines: [16, 17], what: 'Start the queue with every letter that has no arrow into it.', why: 'Nothing has to come before these letters.' },
    { name: 'Order the letters', lines: [18, 25], what: 'Place a free letter, take 1 off at each letter behind it, and push those that reach 0.', why: 'It is the method of 210, with letters in place of courses.' },
    { name: 'Check the length', lines: [26, 26], what: 'Return the order if every letter is in it, else an empty string.', why: 'Missing letters mean a circle: the rules speak against each other.' },
  ],
  build: {
    gaps: [
      { line: 9, q: 'Where does j have to stop?', wrong: ['while (j < a.length && j < b.length && a[j] !== b[j]) j++;'], why: ['This stops at the first equal letter. For wrt and wrf the arrow goes from w to w, so w waits for itself.'] },
      { line: 10, q: 'Which pair of words is impossible?', wrong: ['if (j === b.length) return \'\';', 'if (j === a.length && j < b.length) return \'\';'], why: ['This also refuses two equal words. The same word may stand in the list twice.', 'This refuses ab before abc, and that pair is right: the shorter word stands first.'] },
      { line: 11, q: 'When do we add an arrow and its count?', wrong: ['if (j < a.length) {'], why: ['The same rule can come from two pairs. The Set keeps one arrow, but the count goes up twice and never gets back to 0.'] },
    ],
  },
  say: [
    'Two neighbour words are ordered by the first place where they differ. That gives one arrow between two letters, and nothing more.',
    'A longer word directly before its own beginning is impossible, so I return an empty string at once.',
    'Then I place the letters that have no open arrow into them, one after another. This is a topological sort.',
    'If some letters are never placed, the rules form a circle, and the answer is empty too.',
    'I read each letter a fixed number of times, so the time is O(C) for C letters in all words. There are at most 26 letters, so the extra space is O(1).',
  ],
});

// ---------- 743 ----------
const S743 = { 2: [0, 0.5], 1: [0.38, 0.05], 3: [0.74, 0.8], 4: [1, 0.3] }, E743 = [[2, 1, 1], [2, 3, 4], [1, 3, 2], [3, 4, 1]];
const times = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v === null ? '∞' : `t ${v}`]));
const heap743 = items => L('heap: (time, node), earliest first', items);

DSA.lesson(743, {
  hand: {
    ask: 'Node 2 sends a signal at time 0. The link [2, 3, 4] needs 4 units of time. When has the last node got the signal?',
    why: 'Node 1 has it at 1. Node 3 gets it through node 1 at 1 + 2 = 3. Node 4 gets it from node 3 at 3 + 1 = 4.',
    wrong: [
      [5, 'This uses the direct link to node 3, which brings the signal at 4. The way through node 1 is earlier, at 3.'],
      [8, 'This adds the times of all links. But the signal runs over many links at the same time.'],
    ],
  },
  ideas: [
    {
      name: 'Fewest links first', cx: ['O(V + E)', 'O(V + E)'],
      say: 'Use BFS from node k. The first time we reach a node, we write down its time and never change it.',
      code: ['function networkDelayTime(times, n, k) {', '  const adj = Array.from({ length: n + 1 }, () => []);', '  for (const [u, v, w] of times) adj[u].push([v, w]);', '  const dist = new Array(n + 1).fill(Infinity), queue = [k];', '  dist[k] = 0;', '  for (const u of queue)', '    for (const [v, w] of adj[u])', '      if (dist[v] === Infinity) {', '        dist[v] = dist[u] + w;', '        queue.push(v);', '      }', '  const last = Math.max(...dist.slice(1));', '  return last === Infinity ? -1 : last;', '}'],
      fails: { d: { times: [[2, 1, 1], [2, 3, 4], [1, 3, 2], [3, 4, 1]], n: 4, k: 2 }, why: 'BFS reaches node 3 over one link and keeps time 4. The way through node 1 has two links but needs only 3. BFS orders nodes by the number of links, not by time.' },
      learn: 'The first offer for a node may not be its best one. A better offer must be able to replace it.',
    },
    {
      name: 'Repeat all links', cx: ['O(V × E)', 'O(V)'],
      say: 'Go over all links. When a link gives an earlier time, write it down. Repeat until a whole round changes nothing.',
      code: ['function networkDelayTime(times, n, k) {', '  const dist = new Array(n + 1).fill(Infinity);', '  dist[k] = 0;', '  let changed = true;', '  while (changed) {', '    changed = false;', '    for (const [u, v, w] of times)', '      if (dist[u] + w < dist[v]) {', '        dist[v] = dist[u] + w;', '        changed = true;', '      }', '  }', '  const last = Math.max(...dist.slice(1));', '  return last === Infinity ? -1 : last;', '}'],
      slow: { steps: n => n * Math.min(6000, n * (n - 1)), why: 'It passes on times that are not final. When such a time gets better, the work behind it must be done again. The table counts the worst case of n rounds.' },
      learn: 'Work is lost only when we pass on a time that gets better later. So pass on a time only when it is final.',
    },
  ],
  best: { name: 'Earliest node first', cx: ['O((V + E) log V)', 'O(V + E)'], steps: n => { const e = Math.min(6000, n * (n - 1)); return (n + e) * lg(n); } },
  sizes: { of: 'nodes, with up to 6,000 links', n: [10, 50, 100] },
  see: () => [
    { note: 'The number on an arrow is its time w. Below each node stands dist, the earliest time we know so far. Node 2 has sent its signal: it can reach node 1 at 1 and node 3 at 4. Both offers wait in a heap, a list that always gives us its smallest entry first.', panels: [net('node 2 has passed the signal on', S743, E743, times({ 2: 0, 1: 1, 3: 4, 4: null }), { 2: 'pre', 1: 'sel', 3: 'sel' }, { '2>1': 'on', '2>3': 'on' }), heap743(['(1, 1)', '(4, 3)'])] },
    { ask: { q: 'Node 1 has time 1 and node 3 has time 4. Which of these two times can no longer get better?', right: 'Time 1 of node 1', wrong: ['Time 4 of node 3', 'Neither of them, not all links are read yet'] },
      note: 'Node 2 has used all its links. So any other way into node 1 goes through another waiting node, here node 3 with 4. As a test, the picture turns the link 1 → 3 around: it only adds time. So the earliest entry is final. We take it and call it (t, u).', panels: [net('a link from 3 to 1 could not help', S743, E743.concat([[3, 1, '?']]).filter(([a, b]) => !(a === 1 && b === 3)), times({ 2: 0, 1: 1, 3: 4, 4: null }), { 2: 'pre', 1: 'hit', 3: 'sel' }, { '3>1': 'bad' }), heap743(['(1, 1)', '(4, 3)'])] },
    { ask: { q: 'Another network, where one link has the time −4. Node 1 sends. Node 2 has the earliest entry, 3. Is that time final?', right: 'No, through node 3 it can be 1', wrong: ['Yes, the smallest entry is always final', 'No, node 3 must be taken first because its link is negative'], show: [net('a link that takes time away', { 1: [0, 0.5], 2: [1, 0.1], 3: [0.5, 0.95] }, [[1, 2, 3], [1, 3, 5], [3, 2, '−4']], times({ 1: 0, 2: 3, 3: 5 }), { 1: 'pre', 2: 'sel', 3: 'sel' })] },
      note: 'Node 3 is later with 5, but its link gives 5 − 4 = 1. Our reason was "more links can only add time", and here it is false: the earliest entry was not final. So this method, called Dijkstra, needs weights that are 0 or more. In our problem w is never negative.', panels: [net('5 − 4 = 1 beats 3', { 1: [0, 0.5], 2: [1, 0.1], 3: [0.5, 0.95] }, [[1, 2, 3], [1, 3, 5], [3, 2, '−4']], times({ 1: 0, 2: 1, 3: 5 }), { 1: 'pre', 2: 'bad', 3: 'on' }, { '1>3': 'on', '3>2': 'bad' })] },
    { ask: { q: 'Back to our network. Node 1 is final with time 1 and passes the signal on to node 3. What is dist of node 3 after that?', right: '3', wrong: ['4', '2'], show: [net('node 1 passes on', S743, E743, times({ 2: 0, 1: 1, 3: 4, 4: null }), { 2: 'pre', 1: 'on', 3: 'sel' }, { '1>3': 'on' }), heap743(['(4, 3)'])] },
      note: '1 + 2 = 3 is earlier than 4, so dist of node 3 becomes 3. Node 3 was still waiting, so nobody had used its old time. We push the new entry (3, 3). The old entry (4, 3) stays in the heap, because searching for it would cost time.', panels: [net('a waiting node gets better', S743, E743, times({ 2: 0, 1: 1, 3: 3, 4: null }), { 2: 'pre', 1: 'pre', 3: 'sel' }, { '1>3': 'on' }), heap743(['(3, 3)', '(4, 3)'])] },
    { ask: { q: 'Node 3 is taken at 3 and offers node 4 the time 4. Later the entry (4, 3) comes out of the heap, but dist of node 3 is 3. What do we do with it?', right: 'Skip it', wrong: ['Set dist of node 3 back to 4', 'Pass the signal on from node 3 once more'] },
      note: 'Its time 4 is later than dist, so a better entry for node 3 was handled before. In the code: t > dist[u] means "old entry". Sending again would not make a time wrong, it is only lost work. Then node 4 is taken at 4. All nodes are final, and the largest time is the answer: 4.', panels: [net('all times are final', S743, E743, times({ 2: 0, 1: 1, 3: 3, 4: 4 }), { 2: 'pre', 1: 'pre', 3: 'pre', 4: 'hit' }), heap743([])] },
  ],
  parts: [
    { name: 'Links by node', lines: [2, 3], what: 'For every node u, list where its links go and how long they take.', why: 'The nodes start at 1, so there are n + 1 lists and list 0 stays empty.' },
    { name: 'Start at k', lines: [4, 6], what: 'All times are Infinity, only node k has 0. Its entry goes into the heap.', why: 'Infinity means "not reached". Any real time is smaller.' },
    { name: 'Take the earliest', lines: [7, 9], what: 'Pop the entry with the smallest time. Skip it if the node has a better time by now.', why: 'What is left after this test is final, because every other waiting entry is at least as late. Another order would still end with the right times, but nodes would send again and again.' },
    { name: 'Pass the signal on', lines: [10, 12], what: 'For each link of u, offer the time t + w. Keep it if it is earlier, and push it.', why: 'Only final times are passed on, so no node has to do this twice.' },
    { name: 'Who is last?', lines: [13, 14], what: 'Take the largest time of the nodes 1 to n. If it is Infinity, return −1.', why: 'slice(1) leaves out place 0, which belongs to no node.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Who can use the link [u, v, w]?', wrong: ['for (const [u, v, w] of times) { adj[u].push([v, w]); adj[v].push([u, w]); }'], why: ['This opens each link in both directions. A node that has only a link going out would then get the signal.'] },
      { line: 9, q: 'Which entries do we skip?', wrong: ['if (t >= dist[u]) continue;'], why: ['A good entry has exactly t = dist[u]. This skips it too, and already the start node never passes anything on.'] },
      { line: 11, q: 'When does v get a new time, and which one?', wrong: ['if (dist[v] === Infinity) { dist[v] = t + w; heap.push([dist[v], v]); }', 'if (w < dist[v]) { dist[v] = w; heap.push([w, v]); }'], why: ['This keeps the first offer for ever. A node that is still waiting can get a better one, like node 3 in example 1.', 'w is the time of the last link only. The time t to get to u is lost.'] },
      { line: 13, q: 'All times are known. Which number do we need?', wrong: ['const last = dist.slice(1).reduce((sum, x) => sum + x, 0);', 'const last = Math.max(...dist);'], why: ['The nodes do not wait for each other. The signal travels on all links at once, so nothing is added up.', 'Place 0 belongs to no node and is still Infinity. So the answer would always be −1.'] },
    ],
  },
  say: [
    'I need the earliest time of every node, and then the largest of these times.',
    'A min-heap gives me the waiting node with the earliest time. This time is final: every other way goes through a later node, and links never take time away.',
    'So I pass on only final times. If a neighbour gets an earlier time, I store it and push a new entry.',
    'Old entries stay in the heap, and I skip them when they come out. With negative weights this reasoning fails, and I would use Bellman-Ford.',
    'Each link pushes at most one entry, so the time is O((V + E) log V).',
  ],
});

// ---------- 787 ----------
const S787 = { 0: [0, 0.5], 1: [0.42, 0.02], 2: [0.42, 0.95], 3: [1, 0.5] }, E787 = [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 2, 5], [1, 3, 6]];
const X = '∞';
const prices = (label, cost, next, cls = {}) => G(label, [cost, next].filter(Boolean).map((row, r) => row.map((v, c) => ({ v, c: cls[`${r},${c}`] || '' }))), { rh: ['cost', 'next'].slice(0, next ? 2 : 1), ch: ['city 0', 'city 1', 'city 2', 'city 3'] });
const map787 = (label, cls, hot) => net(label, S787, E787, {}, cls, hot);

DSA.lesson(787, {
  hand: {
    ask: 'Fly from city 0 to city 3 with at most one stop (k = 1). What is the lowest price?',
    why: 'Two routes have one stop: 0, 2, 3 costs 5 + 1 = 6, and 0, 1, 3 costs 1 + 6 = 7. The lower price is 6.',
    wrong: [
      [3, 'This is the route 0, 1, 2, 3. It is cheap, but it has two stops, city 1 and city 2.'],
      [7, 'The route 0, 1, 3 is allowed, and its first flight is the cheapest. But the route 0, 2, 3 costs less in total.'],
    ],
  },
  ideas: [
    {
      name: 'Dijkstra with a counter', cx: ['O(V × E)', 'O(V + E)'],
      say: 'Always take the cheapest city from a heap, as in 743. Count the flights in each entry, and do not fly on after k + 1 flights.',
      code: ['function findCheapestPrice(n, flights, src, dst, k) {', '  const done = new Set();', '  const heap = new Heap((a, b) => a[0] - b[0]);   // [price, city, flights used]', '  heap.push([0, src, 0]);', '  while (heap.size) {', '    const [price, u, used] = heap.pop();', '    if (u === dst) return price;', '    if (done.has(u)) continue;', '    done.add(u);', '    if (used === k + 1) continue;', '    for (const [from, to, p] of flights)', '      if (from === u) heap.push([price + p, to, used + 1]);', '  }', '  return -1;', '}'],
      uses: ['Heap'],
      fails: { d: { n: 4, flights: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 2, 5], [1, 3, 6]], src: 0, dst: 3, k: 1 }, why: 'City 2 is taken for 2, but this way already used both flights. The way for 5 used only one and could go on to city 3. It is thrown away, because city 2 is done.' },
      learn: 'With a limit, the cheapest way to a city is not always the useful one. Prices must be kept apart by the number of flights.',
    },
    {
      name: 'k + 1 rounds, one list', cx: ['O(k × E)', 'O(V)'],
      say: 'Go in rounds, and let each round allow one more flight. In a round, try every flight and lower the price of its end city.',
      code: ['function findCheapestPrice(n, flights, src, dst, k) {', '  const cost = new Array(n).fill(Infinity);', '  cost[src] = 0;', '  for (let round = 0; round <= k; round++)', '    for (const [from, to, price] of flights)', '      if (cost[from] + price < cost[to]) cost[to] = cost[from] + price;', '  return cost[dst] === Infinity ? -1 : cost[dst];', '}'],
      fails: { d: { n: 4, flights: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 2, 5], [1, 3, 6]], src: 0, dst: 3, k: 1 }, why: 'The flights stand in the order 0 → 1, 1 → 2, 2 → 3. Each one reads the price that the flight before it has just written. So the first round already makes three flights.' },
      learn: 'One round may add only one flight to a route. So it must not read what it has written itself.',
    },
  ],
  best: { name: 'Read old, write new', cx: ['O(k × (V + E))', 'O(V)'] },
  see: () => [
    { note: 'cost holds one price per city: the cheapest way with the flights allowed so far. Before the first round no flight is allowed. So city 0, our start, costs 0, and the others are not reached. That is what ∞ means.', panels: [map787('five flights with their prices', { 0: 'sel', 3: 'hit' }), prices('at most 0 flights', [0, X, X, X], null, { '0,0': 'on' })] },
    { ask: { q: 'Round 1 writes into next, a copy of cost. The flight 0 → 1 has just written 1 there. Now comes the flight 1 → 2. Which price of city 1 must it use?', right: '∞, the one in cost', wrong: ['1, the one in next', 'The smaller one of the two'], show: [map787('now the flight 1 → 2', { 0: 'pre', 1: 'on' }, { '1>2': 'on' }), prices('round 1, after the flight 0 → 1', [0, X, X, X], [0, 1, X, X], { '1,1': 'hit' })] },
      note: 'The 1 in next already contains one flight. Adding the flight 1 → 2 would make two flights in one round. In cost, city 1 is still ∞. So the flight 1 → 2 does nothing now, and the order of the flights in the list no longer matters.', panels: [map787('no second flight in this round', { 0: 'pre', 1: 'on' }, { '1>2': 'bad' }), prices('read above, write below', [0, X, X, X], [0, 1, X, X], { '0,1': 'on', '1,1': 'hit' })] },
    { note: 'At the end of round 1, next holds the direct flights: 1 for city 1 and 5 for city 2. City 3 has no direct flight from 0. Then next becomes the new cost.', panels: [map787('direct flights only', { 0: 'pre', 1: 'sel', 2: 'sel' }, { '0>1': 'on', '0>2': 'on' }), prices('at most 1 flight', [0, 1, 5, X], null, { '0,1': 'hit', '0,2': 'hit' })] },
    { ask: { q: 'Round 2 allows two flights. A route to city 3 with two flights ends with 1 → 3 or 2 → 3. What do we need to know about the part before that last flight?', right: 'Its lowest price with at most 1 flight', wrong: ['Its lowest price with at most 2 flights', 'All its possible routes'] },
      note: 'These prices stand in cost. City 1 offers 1 + 6 = 7 and city 2 offers 5 + 1 = 6. So one look at every flight is enough to find the best route with one more flight.', panels: [map787('two last flights into city 3', { 1: 'on', 2: 'on', 3: 'hit' }, { '1>3': 'on', '2>3': 'on' }), prices('cost before round 2', [0, 1, 5, X], null, { '0,1': 'on', '0,2': 'on' })] },
    { ask: { q: 'In round 2 the flight 1 → 2 writes 1 + 1 = 2 for city 2. Then comes the flight 2 → 3 with price 1. What does it write for city 3?', right: '6', wrong: ['3', '2'], show: [map787('now the flight 2 → 3', { 2: 'on' }, { '2>3': 'on' }), prices('round 2, after the flight 1 → 2', [0, 1, 5, X], [0, 1, 2, X], { '1,2': 'hit' })] },
      note: 'It reads 5 from cost, so it writes 5 + 1 = 6. With the new 2 it would write 2 + 1 = 3. But that is the route 0, 1, 2, 3 with three flights, and round 2 allows only two. So the 2 has to wait for round 3.', panels: [map787('5 + 1 = 6', { 2: 'on', 3: 'hit' }, { '0>2': 'on', '2>3': 'on' }), prices('city 2 has two prices', [0, 1, 5, X], [0, 1, 2, 6], { '0,2': 'on', '1,2': 'out', '1,3': 'hit' })] },
    { ask: { q: 'We have done two rounds, and k is 1. Do we need one more round?', right: 'No, one stop lies between two flights', wrong: ['Yes, city 3 could still get cheaper', 'No, every city already has a price'] },
      note: 'A route with k stops has k + 1 flights, so there are k + 1 rounds. A third round would find the price 3, but with two stops. The answer is 6.', panels: [map787('one stop, two flights', { 0: 'sel', 2: 'on', 3: 'hit' }, { '0>2': 'on', '2>3': 'on' }), prices('at most 2 flights', [0, 1, 2, 6], null, { '0,3': 'hit' })] },
  ],
  parts: [
    { name: 'No flight yet', lines: [2, 3], what: 'Only src has a price, and it is 0.', why: 'With 0 flights we can be in no other city.' },
    { name: 'One round, one flight', lines: [4, 5], what: 'Do k + 1 rounds. Each one starts with a copy of the prices.', why: 'The copy keeps the shorter routes: "at most" allows fewer flights too.' },
    { name: 'Try every flight', lines: [6, 9], what: 'Read the price of from in cost. If the new sum is lower than next[to], write it into next.', why: 'cost has the prices from before this round, so a route grows by one flight only.' },
    { name: 'Close the round', lines: [10, 11], what: 'The new list becomes the list that the next round reads.', why: 'Only now may the new prices be used.' },
    { name: 'Answer', lines: [12, 12], what: 'Return the price of dst, or −1 if it is still Infinity.', why: 'Infinity means that no route with so few flights exists.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'How many rounds do we need?', wrong: ['for (let round = 0; round < k; round++) {', 'for (let round = 0; round < n; round++) {'], why: ['This makes only k flights. With k = 0 it does not even try the direct flight.', 'This finds the cheapest route of any length and ignores the limit k.'] },
      { line: 5, q: 'What does next start with?', wrong: ['const next = cost;', 'const next = new Array(n).fill(Infinity);'], why: ['This is a second name for the same list, not a copy. The round reads its own new prices and chains several flights.', 'This forgets the shorter routes. Only routes with exactly k + 1 flights would be left at the end.'] },
      { line: 8, q: 'When does a flight improve the price of its end city?', wrong: ['if (cost[from] + price < cost[to]) next[to] = cost[from] + price;', 'if (next[from] + price < next[to]) next[to] = next[from] + price;'], why: ['This compares with the old price. Two flights into one city can both beat it, and the later one overwrites a better one.', 'next[from] may already hold a flight of this round. Then the route grows by two flights at once.'] },
    ],
  },
  say: [
    'Plain Dijkstra keeps one best price per city. With a limit, a dearer way with fewer flights can still be the one I need.',
    'So I go in rounds. After r rounds I know the cheapest price to every city with at most r flights.',
    'Each round reads the old prices and writes into a copy. Otherwise one round could chain several flights.',
    'k stops means k + 1 flights, so I do k + 1 rounds. That is O(k × (V + E)) time and O(V) space.',
  ],
});

// ---------- 778 ----------
// A grid where the lowest sum and the lowest highest cell belong to different ways.
const Q = [[0, 4, 5], [8, 7, 6], [1, 2, 3]];
const land = (label, cls = {}) => G(label, Q.map((row, r) => row.map((v, c) => ({ v, c: cls[`${r},${c}`] || '' }))), { rh: ['r0', 'r1', 'r2'], ch: ['c0', 'c1', 'c2'] });
const heap778 = items => L('heap: lowest level first', items.map(([lev, r, c]) => `level ${lev} (${r}, ${c})`));

DSA.lesson(778, {
  hand: {
    ask: 'At time t the water stands at height t. You swim only over cells that are under water. When can you be in the bottom right cell?',
    why: 'The way 0, 1, 3, 4, 5 opens when the water stands at 5. The last cell has height 5 itself, so no way opens earlier.',
    wrong: [
      [13, 'This adds the heights 0 + 1 + 3 + 4 + 5. But you do not wait once for each cell: at time 5, all five are under water.'],
      [4, 'At time 4 you can reach the cell beside the end. The end has height 5 and is still dry.'],
    ],
  },
  ideas: [
    {
      name: 'Try every time', cx: ['O(n⁴)', 'O(n²)'],
      say: 'For t = 0, 1, 2 and so on, search from the start over all cells of height at most t. Stop when the search reaches the end.',
      code: ['function swimInWater(grid) {', '  const n = grid.length;', '  const canReach = t => {', '    if (grid[0][0] > t) return false;', '    const seen = grid.map(row => row.map(() => false)), todo = [[0, 0]];', '    seen[0][0] = true;', '    for (const [r, c] of todo)', '      for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]])', '        if (nr >= 0 && nc >= 0 && nr < n && nc < n && !seen[nr][nc] && grid[nr][nc] <= t) {', '          seen[nr][nc] = true;', '          todo.push([nr, nc]);', '        }', '    return seen[n - 1][n - 1];', '  };', '  let t = 0;', '  while (!canReach(t)) t++;', '  return t;', '}'],
      slow: { steps: n => n ** 4, why: 'There are up to n² times to try, and each search can visit all n² cells. Every search forgets what the one before it has found.' },
      learn: 'Search only once. Keep the cells at the edge of the search, and always enter the one that opens first.',
    },
    {
      name: 'Lowest sum', cx: ['O(n² log n)', 'O(n²)'],
      say: 'Use Dijkstra as in 743, with the heights as weights. Find the way with the lowest sum and return its highest cell.',
      code: ['function swimInWater(grid) {', '  const n = grid.length, done = new Set();', '  const heap = new Heap((a, b) => a[0] - b[0]);   // [sum, highest cell, row, col]', '  heap.push([grid[0][0], grid[0][0], 0, 0]);', '  while (heap.size) {', '    const [sum, high, r, c] = heap.pop();', '    if (r === n - 1 && c === n - 1) return high;', '    if (done.has(r * n + c)) continue;', '    done.add(r * n + c);', '    for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {', '      if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue;', '      const h = grid[nr][nc];', '      heap.push([sum + h, Math.max(high, h), nr, nc]);', '    }', '  }', '}'],
      uses: ['Heap'],
      fails: { d: { grid: Q }, why: 'The way 0, 8, 1, 2, 3 has the sum 14, and the way 0, 4, 5, 6, 3 has 18. The code takes the lower sum. But the first way opens at time 8 and the second one already at time 6.' },
      learn: 'The sum says nothing about waiting. The cost of a way is its highest cell, so that is what the heap must compare.',
    },
  ],
  best: { name: 'Lowest level first', cx: ['O(n² log n)', 'O(n²)'], steps: n => n * n * lg(n * n) },
  sizes: { of: 'rows and columns', n: [5, 20, 50] },
  see: () => [
    { note: 'We use the grid where the lowest sum failed. The level of a way is its highest cell so far. We stand on 0, so the level is 0. The two cells beside it wait in the heap: the way to the 4 has level 4, and the way to the 8 has level 8.', panels: [land('start at (0, 0)', { '0,0': 'on', '0,1': 'sel', '1,0': 'sel' }), heap778([[4, 0, 1], [8, 1, 0]])] },
    { ask: { q: 'Could a longer way reach the 4 with a level lower than 4?', right: 'No, any other way already has level 8 or more', wrong: ['Yes, a longer way may avoid the high cells', 'No, a longer way always has a higher level than a short one'] },
      note: 'Every other way must go over another waiting cell, and here that is the 8. Then its level is 8, and a level never goes down. So the lowest entry of the heap is final when we take it. It is the reason from 743: there more links never made a time smaller.', panels: [land('level 4 is final', { '0,0': 'pre', '0,1': 'hit', '1,0': 'bad' }), heap778([[4, 0, 1], [8, 1, 0]])] },
    { note: 'We take the 4 and push its neighbours: the 5 with level 5 and the 7 with level 7. Then level 5 is the lowest, so we take the 5 and push the 6 below it. Now the levels 6, 7 and 8 wait.', panels: [land('two cells further', { '0,0': 'pre', '0,1': 'pre', '0,2': 'pre', '1,2': 'sel', '1,1': 'sel', '1,0': 'sel' }), heap778([[6, 1, 2], [7, 1, 1], [8, 1, 0]])] },
    { ask: { q: 'We take the 6. The end is below it and has height 3. Which level does the end get?', right: '6', wrong: ['3', '9'], show: [land('we stand on the 6', { '0,0': 'pre', '0,1': 'pre', '0,2': 'pre', '1,2': 'on', '1,1': 'sel', '1,0': 'sel' }), heap778([[7, 1, 1], [8, 1, 0]])] },
      note: 'To stand on the 6 we already waited until time 6. The end is only 3 high, so it asks for no more waiting. The new level is the larger one of the two: max(6, 3) = 6.', panels: [land('the end gets level 6', { '0,0': 'pre', '0,1': 'pre', '0,2': 'pre', '1,2': 'pre', '1,1': 'sel', '1,0': 'sel', '2,2': 'on' }), heap778([[6, 2, 2], [7, 1, 1], [8, 1, 0]])] },
    { ask: { q: 'The 7 in the middle was pushed from the 4. The cell 6 also touches it. Must we push the 7 again from there?', right: 'No, the 6 cannot offer a lower level', wrong: ['Yes, a second offer can be better, as in 743', 'No, the 7 has already been taken from the heap'] },
      note: 'Levels leave the heap from low to high. So the first cell that offers the 7 has the lowest level of all its neighbours, and the 7 adds the same height for each of them. The first offer is the best one. We mark a cell in seen when we push it.', panels: [land('one push for each cell', { '0,0': 'pre', '0,1': 'hit', '0,2': 'pre', '1,1': 'on', '1,2': 'pre', '1,0': 'sel', '2,2': 'sel' }), L('offers for the 7', ['from the 4: max(4, 7) = 7', 'from the 6: max(6, 7) = 7'])] },
    { note: 'Next we take the end with level 6, and that is the answer. The cells 7, 8, 1 and 2 were never entered. One search was enough, and we did not try one time after the other.', panels: [land('the way opens at time 6', { '0,0': 'hit', '0,1': 'hit', '0,2': 'hit', '1,2': 'hit', '2,2': 'hit', '1,0': 'out', '1,1': 'out', '2,0': 'out', '2,1': 'out' }), heap778([[7, 1, 1], [8, 1, 0]])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 4], what: 'A table of seen cells, and a heap that gives the lowest level first.', why: 'An entry also holds the row and the column, so we know which cell it means.' },
    { name: 'The start cell', lines: [5, 6], what: 'Push the start with its own height as level, and mark it.', why: 'You cannot leave the start before the water covers it.' },
    { name: 'Take the lowest', lines: [7, 9], what: 'Pop the lowest level. If the cell is the end, return this level.', why: 'All other ways that wait have at least this level already.' },
    { name: 'Look around', lines: [10, 12], what: 'Go to the four neighbours. Skip those outside the grid and those already seen.', why: 'A seen cell got its best level with the first push.' },
    { name: 'Push the neighbour', lines: [13, 14], what: 'Mark it and push it with the larger one of the level and its height.', why: 'A low cell never makes the level smaller, and a high cell raises it.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which entry should come out first?', wrong: ['const heap = new Heap((a, b) => b[0] - a[0]);', 'const heap = new Heap((a, b) => (b[1] + b[2]) - (a[1] + a[2]));'], why: ['This enters the highest cell first, so the way climbs over hills that it could avoid.', 'This runs to the cell nearest to the end and does not ask how high it is.'] },
      { line: 5, q: 'With which level do we start?', wrong: ['heap.push([0, 0, 0]);'], why: ['The start cell has a height too. If it is the highest cell of the way, this answer is too low.'] },
      { line: 14, q: 'Which level does the neighbour get?', wrong: ['heap.push([level + grid[nr][nc], nr, nc]);', 'heap.push([grid[nr][nc], nr, nc]);'], why: ['This adds up heights. You wait for the highest cell only, not for each cell again.', 'This forgets the way. A low cell behind a high one would look as if it opened early.'] },
    ],
  },
  say: [
    'I can use a way as soon as its highest cell is under water. So the cost of a way is its highest cell, not the sum.',
    'I keep the edge of my search in a min-heap and always enter the cell with the lowest level.',
    'A level never goes down when a way gets longer. So the lowest entry is final, and Dijkstra works.',
    'A neighbour gets the larger one of my level and its own height. When the end comes out of the heap, its level is the answer.',
    'Each of the n² cells enters the heap once, so the time is O(n² log n) and the space is O(n²).',
  ],
});
})();
