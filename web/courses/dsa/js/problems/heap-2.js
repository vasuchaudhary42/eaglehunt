// Heaps, part 2: always take the best option (greedy by priority).
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/heap-2.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list, spare) => { const out = [...new Set(list.filter(x => x !== undefined && x !== null))].filter(x => x !== right).slice(0, 2); return out.length ? out : [spare || 'Nothing happens']; };
// A small heap for the animations: the same sift up / sift down as the Heap class the shown code uses,
// so equal priorities leave it in the same order. sorted() gives the items in priority order for drawing.
class MiniHeap {
  constructor(cmp) { this.a = []; this.cmp = cmp; }
  get size() { return this.a.length; }
  peek() { return this.a[0]; }
  push(x) { const a = this.a; a.push(x); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (this.cmp(a[i], a[p]) >= 0) break; [a[i], a[p]] = [a[p], a[i]]; i = p; } }
  pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && this.cmp(a[l], a[m]) < 0) m = l; if (r < a.length && this.cmp(a[r], a[m]) < 0) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; } } return top; }
  sorted() { return this.a.slice().sort(this.cmp); }
}
const tally = list => { const count = {}; for (const x of list) count[x] = (count[x] || 0) + 1; return count; };

// ---- A problem that reuses an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 1046, anim: 'stones',
  full: {
    text: [
      'You get a list of stones. Each number is the weight of one stone. As long as at least two stones are left, the two heaviest ones are thrown against each other.',
      ['If both have the same weight, both break and are gone.', 'If not, only the lighter one breaks. The heavier one loses as much weight as the lighter one had, and goes back to the other stones.', 'If more than two stones are the heaviest, take any two of them. The result is the same.'],
      'At the end, at most one stone is left. Return its weight. If no stone is left, return 0.',
    ],
    input: [['stones', 'number[]', 'the weight of each stone, in any order']],
    output: ['number', 'the weight of the last stone, or 0'],
    limits: ['1 ≤ stones.length ≤ 30', '1 ≤ stones[i] ≤ 1000'],
    fits: d => d.st.length >= 1 && d.st.length <= 30 && d.st.every(v => Number.isInteger(v) && v >= 1 && v <= 1000),
    notes: [
      '8 and 7 leave 1. Then 4 and 2 leave 2. Then 2 and 1 leave 1. Now three stones of weight 1 are left. Two of them vanish together, and one stays.',
      'The two stones of weight 6 vanish together, and then the two of weight 3. No stone is left, so the answer is 0.',
      'There is only one stone, so nothing happens to it. The answer is its weight, 1.',
    ],
  },
  ask: 'You have stones with weights. Each turn, smash the two heaviest together. Equal stones both vanish. Otherwise the lighter one vanishes and the heavier one loses that much weight. Return the weight of the last stone, or 0 if none is left.',
  signals: ['Every round needs the largest items of a collection that keeps changing.', 'A new item, the difference, goes back into the collection after each round.'],
  hints: ['Each turn needs the two heaviest stones. How do you find them again after the stones have changed?', 'Sorting again every turn works but is slow. A max-heap gives the heaviest stone in O(log n) and accepts new stones.', 'Push all stones into a max-heap. While two or more are left, pop two. If they differ, push the difference. Return the last stone or 0.'],
  idea: 'The rules already say which option to take: the two heaviest. So the only real work is finding them fast while the set changes. A max-heap does exactly that: pop twice, push at most once.',
  steps: ['Push every stone into a max-heap.', 'While the heap has more than one stone, pop the heaviest y and the next heaviest x.', 'If y and x differ, push y − x back.', 'Return the stone that is left, or 0 if the heap is empty.'],
  key: 'Always take the two heaviest stones. A max-heap gives them quickly.',
  recap: ['Put all stones in a max-heap: the heaviest is on top.', 'Take the two heaviest out: smash them.', 'They differ: put the difference back.', 'At most one stone is left: return it, or 0 if there is none.'],
  cx: 'O(n log n) time: at most n − 1 rounds, each with two pops and at most one push of O(log n). O(n) space for the heap.',
  traps: ['Returning the top without a check for an empty heap. When all stones vanish, as in [3, 3], this gives undefined and not 0.', 'Using a min-heap by mistake. Then y is the lighter stone and y − x goes below 0: [2, 3, 4] gives −5 instead of 1.', 'Sorting all stones again in every round. The answer is right, but only one stone is new. A heap moves about log n stones, a sort goes through all of them.'],
  follow: 'They may ask how to get a max-heap from a min-heap library. Push the negative of each weight and flip the sign when you pop.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 502,
  full: {
    text: [
      'A company has some money, its capital w, and a list of projects. Project i needs a capital of at least capital[i] to start, and it brings a profit of profits[i].',
      ['You do one project after another, at most k in total. Each project can be done only once.', 'You can start a project only when your capital at that moment is at least capital[i].', 'The needed capital is not spent. You must only have it.', 'When a project is done, its profit is added to your capital.'],
      'Choose the projects so that you end with as much capital as possible, and return this final capital. You may do fewer than k projects, for example when no project is affordable.',
    ],
    input: [['k', 'number', 'the largest number of projects you may do'], ['w', 'number', 'the capital you start with'], ['profits', 'number[]', 'the profit of each project'], ['capital', 'number[]', 'the capital each project needs']],
    output: ['number', 'the largest capital you can end with'],
    limits: ['1 ≤ k ≤ 10⁵', '0 ≤ w ≤ 10⁹', '1 ≤ number of projects ≤ 10⁵, and profits.length = capital.length', '0 ≤ profits[i] ≤ 10⁴', '0 ≤ capital[i] ≤ 10⁹'],
    fits: d => d.k >= 1 && d.k <= 1e5 && d.w >= 0 && d.w <= 1e9 && d.profits.length >= 1 && d.profits.length <= 1e5 && d.profits.length === d.capital.length && d.profits.every(v => Number.isInteger(v) && v >= 0 && v <= 1e4) && d.capital.every(v => Number.isInteger(v) && v >= 0 && v <= 1e9),
    notes: [
      'With capital 0 only the first project is possible. It brings the capital to 1. Then the project with profit 3 is affordable, and the result is 1 + 3 = 4.',
      'Start with 1. The project with profit 3 gives 4, and the one with profit 2 gives 6. Now the project that needs 5 is open, and its profit 4 gives 10.',
      'The cheapest project needs a capital of 2, but you have 0. No project can start, so the capital stays 0.',
    ],
  },
  ask: 'You start with capital w and may finish at most k projects, one after another. A project needs some capital to start and adds its profit to your capital when done. Return the largest capital you can end with.',
  signals: ['Options unlock as a number grows, and you always want the best unlocked one.', 'A limit of k picks with "maximise the total" suggests a greedy choice from a heap.'],
  hints: ['Starting a project costs nothing: its capital is only a minimum you must own. So which affordable project is the best one to do next?', 'Take the affordable project with the largest profit. Your capital never falls, so a project that was affordable once stays affordable.', 'Sort projects by capital needed. Before each pick, push the profits of all newly affordable projects into a max-heap. Pop the largest and add it to w.'],
  idea: 'Take any best plan, and call the most profitable affordable project P. If the plan does P later, do P first: you then have at least as much capital before every other project. If the plan never does P, put P in place of its first project, which brings no more profit. Either way every step stays affordable and the end is not worse. So starting with P is always safe.',
  steps: ['Sort the project indexes by the capital they need.', 'Before each pick, move the pointer forward while the next project is affordable. Push each such profit into a max-heap.', 'If the heap is empty, stop: nothing can be started.', 'Otherwise pop the largest profit, add it to w and use up one pick.', 'After k picks, or after an early stop, return w.'],
  key: 'Of all projects you can afford now, do the one with the highest profit.',
  recap: ['Sort the projects: by the capital they need.', 'Unlock projects: put the profit of every affordable one in a max-heap.', 'Take the highest profit: add it to your capital. Now you may afford more.', 'Repeat k times: stop early if the heap is empty.'],
  cx: 'O(n log n) time for n projects: one sort, and each project enters and leaves the heap at most once. O(n) space for the order and the heap.',
  traps: ['Subtracting the needed capital from w. The capital is a condition, not a price.', 'Scanning all projects for the best one before each pick. That is O(n × k) and too slow for large inputs.', 'Forgetting the early stop. If the heap is empty, popping gives undefined and w becomes NaN.'],
  follow: 'What if the capital is paid and does not come back? If each profit arrives before the next project starts, the gain is profit minus capital. Take the affordable project with the largest gain and skip losses. If all profits arrive only at the end, greedy fails: one expensive project can block two cheaper ones. That is a knapsack problem for dynamic programming.',
  fn: 'findMaximizedCapital',
  uses: ['Heap'],
  code: [
    'function findMaximizedCapital(k, w, profits, capital) {',
    '  const order = capital.map((c, i) => i).sort((a, b) => capital[a] - capital[b]);',
    '  const heap = new Heap((a, b) => b - a);    // profits we can afford, biggest first',
    '  let i = 0;                                 // first project that is still locked',
    '  while (k > 0) {',
    '    while (i < order.length && capital[order[i]] <= w) {',
    '      heap.push(profits[order[i]]);          // this project is affordable now',
    '      i++;',
    '    }',
    '    if (!heap.size) break;                   // nothing affordable is left',
    '    w += heap.pop();                         // do the most profitable one',
    '    k--;',
    '  }',
    '  return w;',
    '}',
  ],
  call: (f, d) => f(d.k, d.w, d.profits, d.capital),
  presets: [{ k: 2, w: 0, profits: [1, 2, 3], capital: [0, 1, 1] }, { k: 3, w: 1, profits: [4, 2, 6, 3], capital: [5, 1, 9, 0] }, { k: 2, w: 0, profits: [5, 4], capital: [2, 3] }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 6); return { k: 1 + Math.floor(Math.random() * 4), w: Math.floor(Math.random() * 4), profits: R(n, 1, 9), capital: R(n, 0, 7) }; },
  tests: [[{ k: 2, w: 0, profits: [1, 2, 3], capital: [0, 1, 1] }, 4], [{ k: 3, w: 0, profits: [1, 2, 3], capital: [0, 1, 2] }, 6], [{ k: 1, w: 0, profits: [5], capital: [1] }, 0], [{ k: 2, w: 1, profits: [5], capital: [1] }, 6], [{ k: 1, w: 2, profits: [1, 2, 3], capital: [1, 1, 2] }, 5]],
  // Slow and independent: try every order of affordable projects, up to k deep.
  brute: d => { const used = []; const go = (k, w) => { let best = w; if (k) d.profits.forEach((p, x) => { if (!used[x] && d.capital[x] <= w) { used[x] = true; best = Math.max(best, go(k - 1, w + p)); used[x] = false; } }); return best; }; return go(d.k, d.w); },
  run(d) {
    const { profits, capital } = d, n = profits.length, F = [], s = rec(F), done = [];
    let k = d.k, w = d.w, i = 0, asks = 0;
    const order = capital.map((c, x) => x).sort((a, b) => capital[a] - capital[b]);
    const heap = new MiniHeap((a, b) => b[0] - a[0]);     // [profit, position in order]
    const state = order.map(() => '');
    const show = () => [G('projects, sorted by the capital they need', [order.map((p, x) => ({ v: capital[p], c: state[x] })), order.map((p, x) => ({ v: profits[p], c: state[x] }))], { rh: ['capital', 'profit'] }), L('max-heap: profits we can afford, biggest first', heap.sorted().map(e => e[0])), L('profits collected', done)];
    const vars = () => [['w', w], ['k', k], ['i', i]];
    s(2, `Sort the projects by the capital they need: ${order.map(p => capital[p]).join(', ')}. The cheapest ones become affordable first.`, show(), [['w', w], ['k', k]]);
    s(4, `The max-heap will hold the profits of affordable projects. i = 0 is the first project that is still locked. w = ${w}.`, show(), vars());
    while (k > 0) {
      let pushed = 0;
      while (i < n && capital[order[i]] <= w) {
        const p = order[i]; heap.push([profits[p], i]); state[i] = 'sel'; i++; pushed++;
        s(8, `This project needs ${capital[p]}, and w is ${w}. It is affordable, so its profit ${profits[p]} goes into the heap. i = ${i}.`, show(), vars());
      }
      if (!pushed) s(6, i < n ? `The next locked project needs ${capital[order[i]]}. That is more than w = ${w}, so nothing new goes into the heap.` : 'Every project is unlocked already, so nothing new goes into the heap.', show(), vars());
      if (!heap.size) { s(10, `The heap is empty: no project can be started with w = ${w}. Stop early.`, show(), vars(), { ask: { q: `The heap is empty and k = ${k}. What happens now?`, right: 'Stop: w can never grow again', wrong: ['Use up one pick and try again', 'Start the project that needs the least'] } }); break; }
      const top = heap.peek()[0], inHeap = heap.sorted().map(e => e[0]);
      const right = `The one with profit ${top}`;
      const ask = asks++ < 4 ? { ask: { q: `w = ${w}. Affordable profits: ${inHeap.join(', ')}. Which project is done now?`, right, wrong: others(right, inHeap.slice(1).map(x => `The one with profit ${x}`).concat(i < n && profits[order[i]] !== top ? [`The locked one with profit ${profits[order[i]]}`] : []), 'None: stop here') } } : {};
      const [p, pos] = heap.pop(); w += p; state[pos] = 'hit'; done.push(p);
      s(11, `Pop the biggest affordable profit, ${p}. w = ${w - p} + ${p} = ${w}. The capital it needed is not spent.`, show(), vars(), ask);
      k--;
      s(12, k ? `One pick is used. k = ${k}, so the loop goes on.` : 'One pick is used. k = 0, so the loop stops.', show(), vars());
    }
    s(14, `Return w = ${w}. ${done.length ? 'Profits collected: ' + done.join(' + ') + '.' : 'No project could be started.'}`, show(), [['w', w]], { end: true });
    F.res = w; return F;
  },
});

DSA.problem({
  num: 621,
  full: {
    text: [
      'A computer has a list of tasks to run. Each task is a capital letter, and equal letters are tasks of the same kind. Every task takes one time slot. In each slot the computer runs one task or does nothing (it is idle).',
      ['You may run the tasks in any order.', 'After a task of some kind, at least n other slots must pass before a task of the same kind runs again. These slots can hold other tasks or be idle.', 'Tasks of different kinds do not affect each other.'],
      'Return the smallest number of slots in which all tasks can be done. Idle slots between tasks count too. Nothing has to wait after the last task.',
    ],
    input: [['tasks', 'string[]', 'the tasks, one capital letter each'], ['n', 'number', 'the smallest number of slots between two tasks of the same kind']],
    output: ['number', 'the smallest number of slots, idle ones included'],
    limits: ['1 ≤ tasks.length ≤ 10⁴', 'Every task is a letter from A to Z.', '0 ≤ n ≤ 100'],
    fits: d => d.tasks.length >= 1 && d.tasks.length <= 1e4 && d.tasks.every(t => /^[A-Z]$/.test(t)) && Number.isInteger(d.n) && d.n >= 0 && d.n <= 100,
    notes: [
      'One best plan is A, B, idle, A, B, idle, A, B. Between two equal letters there are always 2 other slots. It takes 8 slots.',
      'The plan A, B, A, C, A has one slot between any two As. No slot is idle, so 5 slots are enough for 5 tasks.',
      'With n = 0 there is no waiting at all. The three tasks run one after another in 3 slots.',
    ],
  },
  ask: 'A CPU runs one task per time slot, or stays idle. Tasks have letters. Two tasks with the same letter need at least n slots between them. Return the smallest number of slots needed to run all tasks.',
  signals: ['The same kind of item must be kept apart by a gap.', 'At every step you choose among the items that are allowed right now.'],
  hints: ['Which letter causes the most idle slots: one with many copies or one with few?', 'The letter with the most copies left is the hardest to fit. Run it as early as you can, and fill its gaps with other letters.', 'Keep counts in a max-heap. Each slot, pop the largest count and run it. Park it in a queue with the slot its cooling ends, then push it back.'],
  idea: 'Let m be the largest count, and let c letters have it. From its first to its last copy, such a letter needs m − 1 steps of n + 1 slots. The c letters start in different slots, so the last of them starts in slot c or later. So no plan is shorter than (m − 1) × (n + 1) + c, or than the number of tasks. Our plan starts these letters first. One of them waits longer than it must only while a letter with at least as many copies left runs, so no slot is wasted. That is why it reaches the larger limit.',
  steps: ['Count the copies of each letter and push the counts into a max-heap.', 'Each slot: add 1 to time.', 'If the heap is not empty, pop the letter with the most copies and run it.', 'If it still has copies, put it in the wait queue with the last slot of its cooling, time + n.', 'If the front of the wait queue finishes cooling in this slot, move it back to the heap.', 'When heap and queue are both empty, return time.'],
  key: 'Always run the task with the most copies left. A task that just ran must wait.',
  recap: ['Count each task: put the counts in a max-heap.', 'Each moment: take the task with the most copies left and run it.', 'Copies are left: put it in a waiting line, with the time when it may run again.', 'Its waiting time is over: put it back in the heap.', 'Nothing left in the heap and in the line: return the time.'],
  cx: 'O(T) time: T is the answer in slots. Each slot does at most one pop and one push, and the heap has at most 26 entries. O(1) extra space: at most 26 letters are stored.',
  traps: ['Running tasks in the order given. The order is free; only the counts matter.', 'Off by one in the cooling. A task run in slot t may run again in slot t + n + 1, not t + n.', 'Stopping when the heap is empty. Tasks in the wait queue still have to run, so the CPU idles.'],
  follow: 'Can you do it without a heap? Yes. Count the letters and return the larger of the two limits: tasks.length and (m − 1) × (n + 1) + c. Here m is the largest count, and c letters have it.',
  fn: 'leastInterval',
  uses: ['Heap'],
  code: [
    'function leastInterval(tasks, n) {',
    '  const count = {};',
    '  for (const t of tasks) count[t] = (count[t] || 0) + 1;',
    '  const heap = new Heap((a, b) => b[0] - a[0]);   // [copies left, task], most copies first',
    '  for (const t in count) heap.push([count[t], t]);',
    '  const wait = [];                                // [copies left, task, last cooling slot]',
    '  let time = 0;',
    '  while (heap.size || wait.length) {',
    '    time++;',
    '    if (heap.size) {',
    '      const [left, t] = heap.pop();               // run the ready task with most copies',
    '      if (left > 1) wait.push([left - 1, t, time + n]);',
    '    }',
    '    if (wait.length && wait[0][2] === time) {     // its cooling ends with this slot',
    '      const [left, t] = wait.shift();',
    '      heap.push([left, t]);',
    '    }',
    '  }',
    '  return time;',
    '}',
  ],
  call: (f, d) => f(d.tasks, d.n),
  presets: [{ tasks: ['A', 'A', 'A', 'B', 'B', 'B'], n: 2 }, { tasks: ['A', 'A', 'A', 'B', 'C'], n: 1 }, { tasks: ['A', 'B', 'A'], n: 0 }],
  gen: () => ({ tasks: Array.from({ length: 1 + Math.floor(Math.random() * 7) }, () => pick(['A', 'A', 'B', 'B', 'C', 'D'])), n: Math.floor(Math.random() * 4) }),
  tests: [[{ tasks: ['A', 'A', 'A', 'B', 'B', 'B'], n: 2 }, 8], [{ tasks: ['A', 'A', 'A', 'B', 'B', 'B'], n: 0 }, 6], [{ tasks: ['A'], n: 3 }, 1], [{ tasks: ['A', 'A', 'B'], n: 3 }, 5], [{ tasks: ['A', 'A', 'A', 'B', 'B', 'B', 'C', 'C', 'D'], n: 2 }, 9]],
  // Slow and independent: search every schedule. cool[x] is how many coming slots letter x must still rest.
  brute: d => {
    const letters = [...new Set(d.tasks)], memo = {};
    const go = (cnt, cool) => {
      if (cnt.every(c => !c)) return 0;
      const key = cnt.join(',') + '|' + cool.join(','); if (key in memo) return memo[key];
      const tick = cool.map(c => Math.max(0, c - 1)); let best = Infinity;
      cnt.forEach((c, x) => { if (c && !cool[x]) { const c2 = cnt.slice(), k2 = tick.slice(); c2[x]--; k2[x] = d.n; best = Math.min(best, 1 + go(c2, k2)); } });
      if (cool.some((c, x) => c && cnt[x])) best = Math.min(best, 1 + go(cnt, tick));     // an idle slot
      return (memo[key] = best);
    };
    return go(letters.map(l => d.tasks.filter(t => t === l).length), letters.map(() => 0));
  },
  run(d) {
    const { tasks, n } = d, F = [], s = rec(F), count = tally(tasks), wait = [], line = [];
    const heap = new MiniHeap((a, b) => b[0] - a[0]); let time = 0, asks = 0, idle = 0;
    const tag = e => `${e[1]} × ${e[0]}`;
    const show = () => [G('schedule: which task runs in each slot (– = nothing yet)', [line.length ? line.map((v, x) => ({ v, c: x === line.length - 1 ? 'on' : v === 'idle' ? 'bad' : 'pre' })) : [{ v: '–', c: '' }]], { ch: line.length ? line.map((_, x) => x + 1) : [1] }), L('max-heap: tasks ready to run, most copies first', heap.sorted().map(tag)), L('wait: tasks that are cooling down', wait.map(e => `${tag(e)}, until slot ${e[2]} ends`), 'queue')];
    const vars = () => [['time', time], ['n', n]];
    s(3, `Count the copies of each task: ${Object.keys(count).map(t => `${t} × ${count[t]}`).join(', ')}.`, [L('tasks', tasks)], [['n', n]]);
    for (const t in count) heap.push([count[t], t]);
    s(5, 'Every task is ready at the start, so all of them go into the max-heap. Its top is the task with the most copies left.', show(), [['n', n]]);
    s(7, `wait will hold tasks that are cooling down. After a task runs, it must rest for n = ${n} slot${n === 1 ? '' : 's'}. time = 0.`, show(), vars());
    while (heap.size || wait.length) {
      time++;
      if (heap.size) {
        const ready = heap.sorted(), single = ready.length === 1, clear = single || ready[0][0] > ready[1][0];
        const ask = clear && (!single || wait.length) && asks < 4 && ++asks ? { ask: { q: `Slot ${time}. Ready: ${ready.map(tag).join(', ')}.${wait.length ? ' Cooling: ' + wait.map(tag).join(', ') + '.' : ''} What runs?`, right: ready[0][1], wrong: others(ready[0][1], [single ? undefined : ready[1][1], wait.length ? wait[0][1] : undefined, 'Nothing: the CPU idles']) } } : {};
        const [left, t] = heap.pop(); line.push(t);
        s(11, `Slot ${time}: run ${t}. ${single ? 'It is the only ready task.' : clear ? `It has the most copies left (${left}) of the ready tasks.` : `No ready task has more copies left than its ${left}.`}`, show(), vars().concat([['left', left], ['t', t]]), ask);
        if (left > 1) { wait.push([left - 1, t, time + n]); s(12, n ? `${t} has ${left - 1} left. It must rest for ${plural(n, 'slot')}, so it waits until slot ${time + n} ends.` : `${t} has ${left - 1} left. n is 0, so its rest ends with this same slot.`, show(), vars()); }
        else s(12, `That was the last copy of ${t}, so nothing goes into wait.`, show(), vars());
      } else {
        const w0 = wait[0]; line.push('idle'); idle++;
        const ask = asks < 4 && ++asks ? { ask: { q: `Slot ${time}. No task is ready. ${w0[1]} is cooling until slot ${w0[2]} ends. What happens in this slot?`, right: 'The CPU idles', wrong: [`${w0[1]} runs early`, 'The schedule ends here'] } } : {};
        s(10, `Slot ${time}: the heap is empty. ${w0[1]} is still cooling until slot ${w0[2]} ends, so the CPU idles.`, show(), vars(), ask);
      }
      if (wait.length && wait[0][2] === time) {
        const [left, t] = wait.shift(); heap.push([left, t]);
        s(16, `Slot ${time} is over, and the cooling of ${t} ends with it. ${t} goes back into the heap with ${left} left.`, show(), vars());
      }
    }
    s(19, `The heap and wait are both empty. All ${plural(tasks.length, 'task')} ran in ${plural(time, 'slot')}${idle ? ', with ' + idle + ' idle' : ', with no idle slot'}. Return ${time}.`, show(), vars(), { end: true });
    F.res = time; return F;
  },
});

DSA.problem({
  num: 767,
  full: {
    text: [
      'You get a string s. Put its letters into a new order so that no two equal letters stand next to each other.',
      ['Use every letter exactly as often as it appears in s. You cannot add or drop letters.', 'If several orders are right, you may return any of them.', 'If no order is right, return an empty string.'],
      'A string with only one letter is already right.',
    ],
    input: [['s', 'string', 'the letters to put into a new order']],
    output: ['string', 'a right order of the letters, or an empty string'],
    limits: ['1 ≤ s.length ≤ 500', 's holds only the letters a to z.'],
    fits: d => d.s.length <= 500 && /^[a-z]+$/.test(d.s),
    notes: [
      '"abacba" uses three a, two b and one c, as in s, and no two equal letters touch. Others, such as "ababac", are right too.',
      'The three a need at least two other letters between them, but there is only one b. So no order works.',
      'With two a and one b, the b must stand between them. "aba" is the only right order.',
    ],
  },
  ask: 'Rearrange the letters of a string so that no two neighbours are the same letter. Return any such arrangement, or an empty string if none exists.',
  signals: ['Equal items must be kept apart.', 'The item with the most copies decides whether an answer exists at all.'],
  hints: ['Which letter is the hardest to place: one with many copies or one with few?', 'Always write the letter with the most copies left. The only exception: it must not be the letter you wrote last.', 'Keep counts in a max-heap. Pop the top and write it. Hold that letter out of the heap for one turn, then push it back if copies remain.'],
  idea: 'A letter with x copies needs x − 1 other letters between them. So no letter may have more copies left than all other letters together, plus one. The letter just written may not even have that one more, because it cannot come next. Writing the allowed letter with the most copies keeps these limits: every other allowed letter has at most as many copies. So letters are left over only when s broke the limit at the start.',
  steps: ['Count each letter and push the pairs of count and letter into a max-heap.', 'Pop the letter with the most copies left, write it and lower its count.', 'Push back the letter held out from the turn before, if it still has copies.', 'Hold the letter just written out of the heap for the next turn.', 'When the heap is empty, return the result if it has every letter. Otherwise return an empty string.'],
  key: 'Always write the letter with the most copies left, but never the one you just wrote.',
  recap: ['Count the letters: put them in a max-heap.', 'Take the most common letter out: write it.', 'Keep it out for one turn: then put it back if copies are left.', 'Heap is empty: if some letters are missing, no order works, so return an empty text.'],
  cx: 'O(n log k) time: each of the n letters needs one pop and at most one push, in a heap of k different letters. With k at most 26 that is O(n). O(k) extra space: the counts and the heap, besides the answer.',
  traps: ['Pushing the written letter straight back into the heap. It can be popped again at once, and two equal letters meet: "aaab" gives "aaba".', 'Pushing prev back without checking its count. A letter with 0 copies is then written again and again. For "ab" the loop never ends.', 'Forgetting the impossible case. When the heap runs empty early, the result is too short and you must return an empty string.'],
  follow: 'A quick test tells if an answer exists: the largest count must be at most half the length, rounded up. Then you can do it without a heap in O(n). Write the most common letter at indexes 0, 2, 4 and so on. Go on with the other letters, one kind after the other. When the even indexes are full, continue at index 1.',
  fn: 'reorganizeString',
  uses: ['Heap'],
  code: [
    'function reorganizeString(s) {',
    '  const count = {};',
    '  for (const c of s) count[c] = (count[c] || 0) + 1;',
    '  const heap = new Heap((a, b) => b[0] - a[0]);   // [copies left, letter], most first',
    '  for (const c in count) heap.push([count[c], c]);',
    "  let out = '', prev = null;                      // prev: written last, kept out one turn",
    '  while (heap.size) {',
    '    const cur = heap.pop();                       // most copies left, and it is not prev',
    '    out += cur[1];',
    '    cur[0]--;',
    '    if (prev && prev[0] > 0) heap.push(prev);     // prev may be written again next turn',
    '    prev = cur;',
    '  }',
    "  return out.length === s.length ? out : '';",
    '}',
  ],
  call: (f, d) => f(d.s),
  presets: [{ s: 'aaabbc' }, { s: 'aaab' }, { s: 'aab' }],
  gen: () => ({ s: Array.from({ length: 1 + Math.floor(Math.random() * 8) }, () => pick(['a', 'a', 'a', 'b', 'b', 'c'])).join('') }),
  tests: [[{ s: 'aab' }, 'aba'], [{ s: 'aaab' }, ''], [{ s: 'a' }, 'a'], [{ s: 'aa' }, ''], [{ s: 'aabbcc' }, 'abcabc'], [{ s: 'aaabb' }, 'ababa']],
  // Any valid arrangement is accepted. An empty string is right only when no arrangement exists.
  same: (got, want, d) => typeof got === 'string' && (want === '' ? got === '' : got.length === d.s.length && got.split('').sort().join('') === d.s.split('').sort().join('') && !/(.)\1/.test(got)),
  // Slow and independent: try every arrangement letter by letter and back up on a dead end.
  brute: d => { const cnt = tally(d.s), keys = Object.keys(cnt).sort(); const go = out => { if (out.length === d.s.length) return out; for (const c of keys) if (cnt[c] && c !== out[out.length - 1]) { cnt[c]--; const r = go(out + c); cnt[c]++; if (r !== null) return r; } return null; }; const r = go(''); return r === null ? '' : r; },
  run(d) {
    const str = d.s, F = [], s = rec(F), count = tally(str), heap = new MiniHeap((a, b) => b[0] - a[0]);
    let out = '', prev = null, asks = 0;
    const tag = e => `${e[1]} × ${e[0]}`;
    const show = () => [L('out', out.split('')), L('max-heap: letters that may be written now, most copies first', heap.sorted().map(tag)), L('prev: written last, held out of the heap', prev ? [tag(prev)] : [])];
    s(3, `Count the letters: ${Object.keys(count).map(c => `${c} × ${count[c]}`).join(', ')}.`, [A('s', str.split(''))], []);
    for (const c in count) heap.push([count[c], c]);
    s(5, 'All letters go into a max-heap. The letter with the most copies left is the hardest to place, so it comes out first.', show(), []);
    s(6, 'out is empty. prev will hold the letter written last, so the same letter cannot be taken twice in a row.', show(), []);
    while (heap.size) {
      const ready = heap.sorted(), clear = ready.length === 1 || ready[0][0] > ready[1][0], held = prev && prev[0] > 0;
      let ask = {};
      if (asks < 3 && held) { asks++; ask = { ask: { q: `${prev[1]} was written last and has ${prev[0]} left. The heap holds ${ready.map(tag).join(', ')}. Which letter is written now?`, right: heap.peek()[1], wrong: others(heap.peek()[1], [prev[1], clear && ready[1] ? ready[1][1] : undefined]) } }; }
      const cur = heap.pop();
      s(8, `Pop ${cur[1]}: ${ready.length === 1 ? 'it is the only letter in the heap' : clear ? `it has the most copies left (${cur[0]}) in the heap` : `no letter in the heap has more copies left than its ${cur[0]}`}.${held ? ` ${prev[1]} is held out, so it cannot be taken now.` : ''}`, show(), [['cur', tag(cur)], ['prev', prev ? tag(prev) : 'null']], ask);
      out += cur[1]; cur[0]--;
      s(10, `Write ${cur[1]}: out = "${out}". ${cur[1]} now has ${cur[0]} left.`, show(), [['cur', tag(cur)], ['prev', prev ? tag(prev) : 'null']]);
      if (held) { heap.push(prev); s(11, `${prev[1]} sat out one turn and has ${prev[0]} left. It goes back into the heap.`, show(), [['cur', tag(cur)], ['prev', tag(prev)]]); }
      else s(11, prev ? `${prev[1]} has no copies left, so it does not go back into the heap.` : 'There is no earlier letter yet, so nothing goes back into the heap.', show(), [['cur', tag(cur)], ['prev', prev ? tag(prev) : 'null']]);
      prev = cur;
      s(12, `prev = ${cur[1]}. It stays out of the heap for the next turn${cur[0] ? '' : ', and it has no copies left anyway'}.`, show(), [['prev', tag(prev)]]);
    }
    const ok = out.length === str.length;
    s(14, ok ? `The heap is empty and out has all ${plural(str.length, 'letter')}. No two neighbours are equal. Return "${out}".` : `The heap is empty, but ${prev[1]} still has ${prev[0]} left. It could only go next to itself. out has ${out.length} of ${str.length} letters, so return "".`, show(), [['out', `"${out}"`]], { end: true });
    F.res = ok ? out : ''; return F;
  },
});

DSA.problem({
  num: 2336,
  full: {
    text: [
      'Write a class for a set that at the start holds every positive whole number: 1, 2, 3, 4 and so on without end. Numbers can be taken out and put back.',
      'It is a set, so each number is either in it or not in it. No number can be in it twice.',
    ],
    methods: [
      ['SmallestInfiniteSet()', 'makes the set with all positive whole numbers'],
      ['popSmallest()', 'takes the smallest number out of the set and returns it'],
      ['addBack(num)', 'puts num back into the set; if num is already in the set, nothing changes; it returns nothing'],
    ],
    limits: ['1 ≤ num ≤ 1000', 'At most 1000 calls of popSmallest and addBack in all.'],
    fits: d => d.init.length === 0 && d.ops.length <= 1000 && d.ops.every(o => (o[0] === 'popSmallest' && o.length === 1) || (o[0] === 'addBack' && Number.isInteger(o[1]) && o[1] >= 1 && o[1] <= 1000)),
    notes: [
      'addBack(2) changes nothing, because 2 is still in the set. Three pops take out 1, 2 and 3. Then 1 comes back, so the next pop returns 1. After that the smallest number is 4.',
      'After 1, 2 and 3 are out, 2 comes back. The second addBack(2) changes nothing. Then 1 comes back too. So the next pops return 1, 2 and 4.',
      'addBack(5) changes nothing, because 5 was never taken out. addBack(1) puts 1 back, so the pops return 1 again and then 2.',
    ],
  },
  ask: 'A set starts with every positive whole number. Write a class with two methods. One removes and returns the smallest number in the set. The other puts a number back if it is missing.',
  signals: ['You must return the smallest item again and again while items come back.', 'The set is endless, so you cannot store all of it. Most of it never changes.'],
  hints: ['You cannot store an endless set. Which part of it is still in its starting state after some removals?', 'Numbers leave in order 1, 2, 3 and so on. One counter can stand for "everything from here upward". Only numbers that come back need real storage.', 'Keep a counter next, a min-heap of numbers added back below next, and a set to block doubles. popSmallest takes from the heap first, else returns next++.'],
  idea: 'Every number from next upward is in the set, and every number below next is out unless it was added back. Added-back numbers are all smaller than next. So the smallest number is the heap top if the heap has one, else next.',
  steps: ['Start with next = 1, an empty min-heap and an empty hash set.', 'popSmallest: if the heap is not empty, pop its top, delete it from the hash set and return it.', 'Otherwise return next and add 1 to next.', 'addBack: if the number is next or larger, or is in the hash set, do nothing.', 'Otherwise push it into the heap and add it to the hash set.'],
  key: 'A counter holds the numbers never taken. A heap holds the ones that came back.',
  recap: ['Keep a counter: it starts at 1. All numbers from there on are still in the set.', 'Pop: take the smallest from the heap. If the heap is empty, take the counter and raise it.', 'Add back: only if the number is below the counter and not already in the heap.', 'Use a set next to the heap: it tells quickly if a number is already there.'],
  cx: 'O(log n) time: popSmallest and addBack each do at most one push or pop. n is how many added-back numbers the heap holds. O(n) space: the heap and the hash set hold the same n numbers.',
  traps: ['Pushing an added-back number without checking for doubles. The heap then returns the same number twice.', 'Adding back a number that is next or larger. It is already in the set. In the heap, addBack(5) on a new set would make the first pop return 5 and not 1.', 'Returning next when the heap is not empty. Heap numbers are always smaller than next.'],
  follow: 'The limits are small (numbers up to 1000), so a sorted set or a boolean array with a scan also passes. Say that the heap version does not depend on that limit.',
  fn: 'SmallestInfiniteSet',
  uses: ['Heap'],
  code: [
    'class SmallestInfiniteSet {',
    '  constructor() {',
    '    this.next = 1;             // every number from next upward is still in the set',
    '    this.heap = new Heap();    // smaller numbers that were added back, smallest first',
    '    this.inHeap = new Set();   // the same numbers, for a fast "is it there" check',
    '  }',
    '  popSmallest() {',
    '    if (this.heap.size) {',
    '      const x = this.heap.pop();',
    '      this.inHeap.delete(x);',
    '      return x;',
    '    }',
    '    return this.next++;',
    '  }',
    '  addBack(num) {',
    '    if (num >= this.next || this.inHeap.has(num)) return;   // already in the set',
    '    this.heap.push(num);',
    '    this.inHeap.add(num);',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['addBack', 2], ['popSmallest'], ['popSmallest'], ['popSmallest'], ['addBack', 1], ['popSmallest'], ['popSmallest']] },
    { init: [], ops: [['popSmallest'], ['popSmallest'], ['popSmallest'], ['addBack', 2], ['addBack', 2], ['addBack', 1], ['popSmallest'], ['popSmallest'], ['popSmallest']] },
    { init: [], ops: [['popSmallest'], ['addBack', 5], ['addBack', 1], ['popSmallest'], ['popSmallest']] },
  ],
  gen: () => ({ init: [], ops: Array.from({ length: 3 + Math.floor(Math.random() * 6) }, () => (Math.random() < 0.6 ? ['popSmallest'] : ['addBack', 1 + Math.floor(Math.random() * 5)])) }),
  tests: [
    [{ init: [], ops: [['addBack', 2], ['popSmallest'], ['popSmallest'], ['popSmallest'], ['addBack', 1], ['popSmallest'], ['popSmallest'], ['popSmallest']] }, [null, 1, 2, 3, null, 1, 4, 5]],
    [{ init: [], ops: [['popSmallest']] }, [1]],
    [{ init: [], ops: [['popSmallest'], ['popSmallest'], ['addBack', 1], ['addBack', 1], ['addBack', 2], ['popSmallest'], ['popSmallest'], ['popSmallest']] }, [1, 2, null, null, null, 1, 2, 3]],
    [{ init: [], ops: [['popSmallest'], ['popSmallest'], ['popSmallest'], ['addBack', 3], ['addBack', 1], ['popSmallest'], ['popSmallest'], ['popSmallest']] }, [1, 2, 3, null, null, 1, 3, 4]],
  ],
  // Slow and independent: remember every removed number and scan upward from 1 on each pop.
  brute: d => { const gone = new Set(); return d.ops.map(([m, x]) => { if (m === 'addBack') { gone.delete(x); return null; } let v = 1; while (gone.has(v)) v++; gone.add(v); return v; }); },
  run(d) {
    const ops = d.ops, F = [], s = rec(F), res = [], heap = new MiniHeap((a, b) => a - b), inHeap = new Set();
    let next = 1, asks = 0, last = 5;
    const M = Math.max(ops.length + 2, ...ops.filter(o => o[0] === 'addBack').map(o => o[1]));
    const text = ops.map(o => (o[0] === 'addBack' ? `add ${o[1]}` : 'pop'));
    const show = k => [A('calls (pop = popSmallest, add = addBack)', text, { cls: x => (x === k ? 'on' : x < k ? 'pre' : '') }), G(`numbers 1 to ${M} (the set goes on for ever): faded = removed, marked = added back`, [Array.from({ length: M }, (_, x) => ({ v: x + 1, c: x + 1 === next ? 'on' : x + 1 > next ? '' : inHeap.has(x + 1) ? 'sel' : 'out' }))], { rh: ['number'] }), L('min-heap: numbers added back, smallest first', heap.sorted(), 'queue'), L('results', res.map(r => (r === null ? 'null' : r)))];
    const vars = () => [['next', next], ['heap size', heap.size]];
    const heapText = () => (heap.size ? `the heap holds ${heap.sorted().join(', ')}` : 'the heap is empty');
    s(5, 'A new set holds every positive number. next = 1 means: all numbers from 1 upward are in the set. Nothing has been added back, so the heap is empty.', show(-1), vars());
    ops.forEach((op, k) => {
      if (op[0] === 'popSmallest') {
        const fromHeap = heap.size > 0, right = String(fromHeap ? heap.peek() : next);
        const ask = asks < 3 && ++asks ? { ask: { q: `popSmallest: ${heapText()} and next = ${next}. What is returned?`, right, wrong: others(right, [String(next), String(next + 1), fromHeap ? String(heap.sorted()[heap.size - 1]) : String(Math.max(1, next - 1))]) } } : {};
        if (fromHeap) {
          s(8, `popSmallest: ${heapText()}. Heap numbers are all below next = ${next}, so the smallest number of the set is the heap top.`, show(k), vars(), ask);
          const x = heap.pop(); inHeap.delete(x); res.push(x); last = 11;
          s(11, `Pop ${x} from the heap and delete it from inHeap. Return ${x}. It is out of the set again.`, show(k), vars().concat([['x', x]]));
        } else {
          s(8, `popSmallest: the heap is empty. So no number below next = ${next} is in the set.`, show(k), vars(), ask);
          res.push(next); next++; last = 13;
          s(13, `Return ${next - 1}, the old value of next. next becomes ${next}.`, show(k), vars());
        }
      } else {
        const num = op[1], already = num >= next || inHeap.has(num);
        const ask = asks < 3 && ++asks ? { ask: { q: `addBack(${num}): next = ${next} and ${heapText()}. What happens?`, right: already ? `Nothing: ${num} is already in the set` : `${num} goes into the heap`, wrong: [already ? `${num} goes into the heap` : `Nothing: ${num} is already in the set`] } } : {};
        res.push(null); last = 16;
        s(16, already ? (num >= next ? `addBack(${num}): ${num} is not below next = ${next}, so it was never removed. Return without a change.` : `addBack(${num}): ${num} is already in the heap, so it is in the set. Return without a change.`) : `addBack(${num}): ${num} is below next = ${next} and not in the heap. So it is missing from the set.`, show(k), vars().concat([['num', num]]), ask);
        if (!already) { heap.push(num); inHeap.add(num); last = 18; s(18, `Push ${num} into the heap and note it in inHeap. ${num} is in the set again.`, show(k), vars().concat([['num', num]])); }
      }
    });
    s(last, `All ${plural(ops.length, 'call')} are done. Results: ${res.map(r => (r === null ? 'null' : r)).join(', ')}. addBack returns nothing, shown as null.`, show(ops.length), vars(), { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 2462,
  full: {
    text: [
      'You get a list called costs: costs[i] is the price for hiring worker i. You want to hire exactly k workers. This takes k rounds, with one new worker in each round.',
      ['In each round, look at the workers who are not hired yet, in the order of their indexes. You may choose only among the first candidates workers and the last candidates workers of this row.', 'Hire the cheapest of them. If several have the same lowest cost, take the one with the smallest index.', 'If fewer than candidates workers are left, you may choose among all of them.', 'A hired worker leaves the row, and the others move together.'],
      'Return the sum of the costs of all k hired workers.',
    ],
    input: [['costs', 'number[]', 'the cost of each worker'], ['k', 'number', 'how many workers to hire'], ['candidates', 'number', 'how many workers to look at from each end of the row']],
    output: ['number', 'the total cost of the k hired workers'],
    limits: ['1 ≤ costs.length ≤ 10⁵', '1 ≤ costs[i] ≤ 10⁵', '1 ≤ k ≤ costs.length', '1 ≤ candidates ≤ costs.length'],
    fits: d => { const n = d.costs.length; return n >= 1 && n <= 1e5 && d.costs.every(v => Number.isInteger(v) && v >= 1 && v <= 1e5) && d.k >= 1 && d.k <= n && d.candidates >= 1 && d.candidates <= n; },
    notes: [
      'Round 1: both ends offer a 2, and the one with the smaller index is hired. Round 2: the other 2 is hired. Round 3: the first four are 17, 12, 10, 7 and the last four 7, 11, 20, 8. So 7 is hired. The total is 11.',
      'With 3 candidates from each end, all four workers can be chosen. The two with cost 1 are hired first, then the one with cost 2: 1 + 1 + 2 = 4.',
      'Round 1 offers the first worker (3) and the last one (1), so the 1 is hired. Now both ends cost 3, and the first worker is hired. The cheap worker at index 1 is never offered: 1 + 3 = 4.',
    ],
  },
  ask: 'Each worker has a hiring cost. Hire k workers in k rounds. Each round looks at the first and the last “candidates” workers still unhired and hires the cheapest. A tie goes to the smaller index. Return the total cost.',
  signals: ['Each round takes the smallest item from two ends of a shrinking line.', 'After every pick, one new item joins the group that lost a member.'],
  hints: ['Each round only looks at two small groups. After a hire, how much do those groups change?', 'Only one worker leaves, and at most one new worker joins that same group. So you never need to build the groups again.', 'Keep a min-heap for the front group and one for the back group, with two pointers for the workers between them. Pop the smaller top, then refill that heap.'],
  idea: 'The rules fix the choice: the cheapest worker in the two groups, so one of the two heap tops. Every front worker has a smaller index than every back worker, so a tie goes to the front. Inside one group equal costs need no rule: the price is the same, and the same worker joins. The two pointers never hand out a worker twice, so nobody is in both heaps.',
  steps: ['Set i = 0 and j = n − 1. Push up to c workers from the front into one min-heap, moving i.', 'Push up to c workers from the back into a second min-heap, moving j. Stop when i passes j.', 'Each round, compare the two heap tops. An empty heap counts as Infinity.', 'If the front top is smaller or equal, hire it and refill the front heap from i.', 'Otherwise hire the back top and refill the back heap from j.', 'After k rounds, return the total.'],
  key: 'Keep one min-heap for each end. Hire the cheaper top, then refill that heap from its own side.',
  recap: ['Fill both heaps: with the first and the last candidates. Nobody may be in both.', 'Compare the two tops: hire the cheaper worker. If they are equal, take the front one.', 'Refill that heap: with the next worker from its side, if someone is left.', 'Repeat k times: add up the costs.'],
  cx: 'O((c + k) log c) time: c is the number of candidates per side. Filling the heaps takes up to 2 × c pushes, and each of the k rounds one pop and at most one push. O(c) space: each heap holds at most c workers.',
  traps: ['Putting the same worker into both heaps when 2 × c is larger than n. Always check i ≤ j before a push.', 'Breaking a tie towards the back heap. Equal costs go to the smaller index, which is the front group.', 'Comparing with the top of an empty back heap. It is undefined, so a <= b is false, the code pops from the empty heap, and the total becomes NaN. Count an empty heap as Infinity.'],
  follow: 'One heap of pairs of cost and index also works: the index tells which side to refill. If 2 × c ≥ n from the start, you can sort once and add up the k cheapest.',
  fn: 'totalCost',
  uses: ['Heap'],
  code: [
    'function totalCost(costs, k, candidates) {',
    '  const left = new Heap(), right = new Heap();   // cheapest of the front / back group',
    '  let i = 0, j = costs.length - 1, total = 0;    // workers i..j are in no group yet',
    '  for (let c = 0; c < candidates && i <= j; c++) left.push(costs[i++]);',
    '  for (let c = 0; c < candidates && i <= j; c++) right.push(costs[j--]);',
    '  for (let hired = 0; hired < k; hired++) {',
    '    const a = left.size ? left.peek() : Infinity;',
    '    const b = right.size ? right.peek() : Infinity;',
    '    if (a <= b) {                      // a tie goes to the smaller index: the front',
    '      total += left.pop();',
    '      if (i <= j) left.push(costs[i++]);         // the next worker joins the front group',
    '    } else {',
    '      total += right.pop();',
    '      if (i <= j) right.push(costs[j--]);        // the next worker joins the back group',
    '    }',
    '  }',
    '  return total;',
    '}',
  ],
  call: (f, d) => f(d.costs, d.k, d.candidates),
  presets: [{ costs: [17, 12, 10, 2, 7, 2, 11, 20, 8], k: 3, candidates: 4 }, { costs: [1, 2, 4, 1], k: 3, candidates: 3 }, { costs: [3, 1, 3, 1], k: 2, candidates: 1 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 8); return { costs: R(n, 1, 9), k: 1 + Math.floor(Math.random() * n), candidates: 1 + Math.floor(Math.random() * Math.min(4, n)) }; },
  tests: [[{ costs: [17, 12, 10, 2, 7, 2, 11, 20, 8], k: 3, candidates: 4 }, 11], [{ costs: [1, 2, 4, 1], k: 3, candidates: 3 }, 4], [{ costs: [5], k: 1, candidates: 1 }, 5], [{ costs: [3, 1, 3, 1], k: 2, candidates: 1 }, 4], [{ costs: [4, 9, 1, 8, 2], k: 5, candidates: 2 }, 24], [{ costs: [2, 1, 9, 2], k: 2, candidates: 1 }, 3]],
  // Slow and independent: keep the line of unhired workers and scan both ends in every round.
  brute: d => { const rest = d.costs.slice(); let total = 0; for (let h = 0; h < d.k; h++) { const m = rest.length; let best = -1; rest.forEach((c, p) => { if ((p < d.candidates || p >= m - d.candidates) && (best < 0 || c < rest[best])) best = p; }); total += rest[best]; rest.splice(best, 1); } return total; },
  run(d) {
    const { costs, k, candidates } = d, n = costs.length, F = [], s = rec(F), hiredList = [], st = costs.map(() => '');
    const cmp = (a, b) => a[0] - b[0] || a[1] - b[1], left = new MiniHeap(cmp), right = new MiniHeap(cmp);   // [cost, index]
    let i = 0, j = n - 1, total = 0, asks = 0;
    const ptrs = () => (i > j ? [] : i === j ? [{ n: 'i, j', i, c: 'p1' }] : [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }]);
    const show = () => [A('costs: front group and back group are marked, hired workers are done', costs, { cls: x => st[x], ptrs: ptrs() }), L('front heap, cheapest first', left.sorted().map(e => e[0]), 'queue'), L('back heap, cheapest first', right.sorted().map(e => e[0]), 'queue'), L('hired (cost)', hiredList)];
    const vars = () => [['i', i], ['j', j], ['total', total]];
    const fin = v => (v === Infinity ? 'Infinity' : v);
    s(3, `i = 0 and j = ${j} mark the workers that are in no group yet. total = 0. Each side may hold ${plural(candidates, 'candidate')}.`, show(), vars());
    let c = 0; for (; c < candidates && i <= j; c++) { left.push([costs[i], i]); st[i] = 'sel'; i++; }
    s(4, `${c === 1 ? 'The first worker goes' : 'The first ' + c + ' workers go'} into the front heap: ${costs.slice(0, c).join(', ')}. i = ${i}.`, show(), vars());
    for (c = 0; c < candidates && i <= j; c++) { right.push([costs[j], j]); st[j] = 'r2'; j--; }
    s(5, c ? `${c === 1 ? 'The last worker goes' : 'The last ' + c + ' workers go'} into the back heap: ${costs.slice(n - c).join(', ')}. j = ${j}.${i > j ? ' i has passed j, so every worker is in a group.' : ''}` : 'i has already passed j: the front group took every worker. The back heap stays empty, so nobody is in both heaps.', show(), vars());
    for (let hired = 0; hired < k; hired++) {
      const a = left.size ? left.peek()[0] : Infinity, b = right.size ? right.peek()[0] : Infinity, front = a <= b;
      const ask = asks < 4 && ++asks ? { ask: { q: `Round ${hired + 1}. Cheapest in the front heap: ${a === Infinity ? 'none' : a}. Cheapest in the back heap: ${b === Infinity ? 'none' : b}. Who is hired?`, right: front ? `The front worker for ${a}` : `The back worker for ${b}`, wrong: [front ? (b === Infinity ? 'Nobody: the back heap is empty' : `The back worker for ${b}`) : (a === Infinity ? 'Nobody: the front heap is empty' : `The front worker for ${a}`)] } } : {};
      s(9, front ? (a === b ? `Round ${hired + 1}: both tops cost ${a}. A tie goes to the smaller index, and the front group has the smaller indexes.` : `Round ${hired + 1}: a = ${a} and b = ${fin(b)}.${b === Infinity ? ' The back heap is empty, so it counts as Infinity.' : ''} a is smaller, so hire from the front.`) : `Round ${hired + 1}: a = ${fin(a)} and b = ${b}.${a === Infinity ? ' The front heap is empty, so it counts as Infinity.' : ''} b is smaller, so hire from the back.`, show(), vars().concat([['a', fin(a)], ['b', fin(b)]]), ask);
      const [cost, at] = (front ? left : right).pop(); total += cost; st[at] = 'hit'; hiredList.push(cost);
      s(front ? 10 : 13, `Hire the worker at index ${at} for ${cost}. total = ${total - cost} + ${cost} = ${total}.`, show(), vars());
      if (i <= j) {
        const at2 = front ? i : j;
        if (front) { left.push([costs[i], i]); st[i] = 'sel'; i++; } else { right.push([costs[j], j]); st[j] = 'r2'; j--; }
        s(front ? 11 : 14, `The worker at index ${at2} (cost ${costs[at2]}) was in no group. It joins the ${front ? 'front' : 'back'} heap. ${front ? 'i = ' + i : 'j = ' + j}.`, show(), vars());
      } else s(front ? 11 : 14, `i = ${i} has passed j = ${j}: no worker is outside the groups, so nothing is added.`, show(), vars());
    }
    s(17, `${plural(k, 'worker')} hired for ${hiredList.join(' + ')}. Return total = ${total}.`, show(), [['total', total]], { end: true });
    F.res = total; return F;
  },
});
})();
