// Problems added after the comparison with NeetCode's courses: 480, 1192.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-8.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const minus = v => String(v).replace('-', '−');

// ---------- 480 ----------
// One heap of indexes, drawn sorted from small to large. The heading of a column is the index. Grey = left the window.
const half = (label, idx, nums, start, top) => (idx.length
  ? G(label, [idx.map((i, p) => ({ v: minus(nums[i]), c: i < start ? 'out' : p === (top === 'right' ? idx.length - 1 : 0) ? 'on' : '' }))], { rh: ['value'], ch: idx.map(i => `at ${i}`) })
  : L(label, []));

DSA.problem({
  num: 480,
  full: {
    text: [
      'You get a row of numbers and a window that covers k neighbours. The window begins at the left end and moves one place to the right at a time, until it reaches the right end.',
      ['The median is the middle value of the window when its values are sorted.', 'If k is odd, there is one middle value.', 'If k is even, there are two middle values. The median is their average, which may end in .5. Do not round it.', 'Equal numbers count one by one.', 'Only full windows count. So there are nums.length − k + 1 answers.'],
      'Return the medians of all windows, from left to right. The row itself must not be sorted, because the window moves over its original order. Both the row and the window can be long.',
    ],
    input: [['nums', 'number[]', 'the row of numbers'], ['k', 'number', 'how many numbers the window covers']],
    output: ['number[]', 'the median of each window, from left to right'],
    limits: ['1 ≤ k ≤ nums.length ≤ 10⁵', '−2³¹ ≤ nums[i] ≤ 2³¹ − 1', 'An answer counts as right when it is at most 10⁻⁵ away.'],
    fits: d => d.k >= 1 && d.k <= d.nums.length && d.nums.length <= 1e5 && d.nums.every(x => Number.isInteger(x) && x >= -(2 ** 31) && x < 2 ** 31),
    notes: [
      'The first window 8, 3, 2 is 2, 3, 8 when sorted, so its median is 3. The fourth window is 7, 4, 9. Sorted it is 4, 7, 9, and the median is 7.',
      'k is even, so each answer is an average. The first window sorted is −2, 5, 5, 6. Its two middle values are 5 and 5, so the median is 5. The second window sorted is −2, −1, 5, 6, and (−1 + 5) ÷ 2 = 2.',
      'A window with one number has that number as its median. So the answer is the row itself.',
    ],
  },
  ask: 'A window of k numbers moves over a row, one place at a time. Return the median of every full window. With an even k, the median is the average of the two middle values.',
  signals: ['The middle value is asked again and again, while one value comes in and one goes out.', 'The solution for a growing stream (295) nearly fits, but here old values must also leave.'],
  hints: [
    'Two windows next to each other differ in only two numbers. What could you keep, so that you do not sort every window again?',
    'Keep a small half and a large half, as for the median of a stream. An old value deep inside a heap is hard to take out. Does it do any harm while it is not on top?',
    'Store indexes in the two heaps. Count only the values that are in the window. Throw an old index away when it comes to the top, and move one top across when the counts do not fit.',
  ],
  idea: 'A median needs only the values at the border of the two halves, and these are the tops of the heaps. An old value below the top changes no answer, so it may stay there. Two rules keep this true. The counts include only values in the window, so the border is in the right place. And an old value is removed as soon as it is on top, so we never read one.',
  steps: [
    'lo is a max-heap for the small half, and hi is a min-heap for the large half. Both store indexes. extra = window values in lo minus window values in hi.',
    'New index i: put it into lo if its value is at most the top of lo, else into hi. Update extra.',
    'If an index leaves the window, update extra for the half it is in. Then remove old indexes from both tops.',
    'If extra is above 1, move the top of lo to hi. If it is below 0, move the top of hi to lo. Clean the heap that gave a value.',
    'When the window is full, write the median: the top of lo if extra is 1, else the average of both tops.',
  ],
  key: 'Two heaps meet at the median. Stop counting a value when it leaves, and throw it away when it reaches the top.',
  recap: [
    'Keep two heaps of places: the small half shows its largest value, the large half its smallest.',
    'New value: compare it with the top of the small half to choose its side.',
    'Value leaves: only the count changes now. It is thrown away later, when it is on top.',
    'Balance: move one top across, so the small half has the same count or one more.',
    'Median: the top of the small half, or the average of both tops.',
  ],
  cx: 'O(n log n) time: each step makes at most two pushes, and each pushed index is popped at most once. O(n) space: old values can stay in the heaps for a long time.',
  traps: [
    'Using the size of a heap to balance. The size also counts old values that are still inside. For 8, 3, 2, 7, 4, 9 and k = 3, a version of 295 that does this ends with 4, not 7.',
    'Cleaning only when a value leaves the window. When a top moves to the other heap, an old value may be the next top. It must go before you read the median. Without this, the last answer for 3, 1, 2, 6 and k = 2 is 2.5, not 4.',
    'Storing values in place of indexes. With the value alone you cannot see whether it is still in the window, and equal values cannot be told apart.',
    'Lowering extra by 1 for every value that leaves. A value that leaves hi must raise extra by 1.',
    'Adding the two middle values in Java or C++ with int. Two values near 2³¹ do not fit. JavaScript numbers have no problem here.',
  ],
  follow: 'Can the space be O(k)? Yes, with two balanced search trees in place of the heaps, for example two TreeSets of indexes in Java, ordered by value and then by index. A tree can delete any entry in O(log k), so no old value has to wait. JavaScript has no such tree built in. A sorted array of k values is short to write, but each step can shift k values.',
  fn: 'medianSlidingWindow',
  code: [
    'function medianSlidingWindow(nums, k) {',
    '  const lo = new Heap((i, j) => nums[j] - nums[i]);   // small half: largest on top',
    '  const hi = new Heap((i, j) => nums[i] - nums[j]);   // large half: smallest on top',
    '  const inLo = [], out = [];                  // inLo[i]: is index i in the small half?',
    '  let start = 0, extra = 0;                   // extra: window values in lo minus in hi',
    '  const clean = heap => { while (heap.size && heap.peek() < start) heap.pop(); };',
    '  const move = (from, to) => {',
    '    const i = from.pop();',
    '    to.push(i);',
    '    inLo[i] = to === lo;',
    '    extra += to === lo ? 2 : -2;              // one side loses 1, the other gets 1',
    '    clean(from);                              // an old value may be on top now',
    '  };',
    '  for (let i = 0; i < nums.length; i++) {',
    '    inLo[i] = lo.size === 0 || nums[i] <= nums[lo.peek()];',
    '    (inLo[i] ? lo : hi).push(i);',
    '    extra += inLo[i] ? 1 : -1;',
    '    if (i >= k) {',
    '      extra -= inLo[i - k] ? 1 : -1;          // not counted now, but still in its heap',
    '      start = i - k + 1;',
    '      clean(lo); clean(hi);',
    '    }',
    '    if (extra > 1) move(lo, hi);',
    '    else if (extra < 0) move(hi, lo);',
    '    if (i < k - 1) continue;                  // the first window is not full yet',
    '    out.push(extra === 1 ? nums[lo.peek()] : (nums[lo.peek()] + nums[hi.peek()]) / 2);',
    '  }',
    '  return out;',
    '}',
  ],
  uses: ['Heap'],
  call: (f, d) => f(d.nums, d.k),
  presets: [{ nums: [8, 3, 2, 7, 4, 9, 5], k: 3 }, { nums: [5, -2, 5, 6, -1, 5, 0], k: 4 }, { nums: [4, -1, 9], k: 1 }],
  gen: () => { const n = 1 + rnd(9); return { nums: R(n, -4, 9), k: 1 + rnd(n) }; },
  tests: [
    [{ nums: [7], k: 1 }, [7]], [{ nums: [7, 7, 4, 5], k: 3 }, [7, 5]], [{ nums: [2, 3], k: 2 }, [2.5]], [{ nums: [4, 4, 4, 1], k: 3 }, [4, 4]], [{ nums: [3, 1, 2, 6], k: 2 }, [2, 1.5, 4]], [{ nums: [1, 2, 3, 4, 5, 6], k: 2 }, [1.5, 2.5, 3.5, 4.5, 5.5]],
    [{ nums: [9, 8, 7, 6, 5], k: 3 }, [8, 7, 6]], [{ nums: [2147483647, 2147483647], k: 2 }, [2147483647]], [{ nums: [8, 3, 2, 7, 4, 9, 5], k: 3 }, [3, 3, 4, 7, 5]],
  ],
  // Slow and independent: copy each window, sort it, read the middle.
  brute: d => Array.from({ length: d.nums.length - d.k + 1 }, (_, s) => { const w = d.nums.slice(s, s + d.k).sort((a, b) => a - b); return (w[(d.k - 1) >> 1] + w[d.k >> 1]) / 2; }),
  run(d) {
    const { nums, k } = d, n = nums.length, F = [], s = rec(F), out = [], inLo = []; let lo = [], hi = [], start = 0, extra = 0, now = -1;   // lo and hi: indexes, sorted by value
    const val = i => minus(nums[i]), topLo = () => lo[lo.length - 1], old = i => i < start;
    const put = (i, low) => { inLo[i] = low; const h = low ? lo : hi; let p = low ? h.length : 0; if (low) while (p > 0 && nums[h[p - 1]] > nums[i]) p--; else while (p < h.length && nums[h[p]] < nums[i]) p++; h.splice(p, 0, i); };
    const clean = low => { const gone = []; if (low) while (lo.length && old(topLo())) gone.push(lo.pop()); else while (hi.length && old(hi[0])) gone.push(hi.shift()); return gone; };
    const show = () => [A('nums (coloured = the window)', nums.map(minus), { cls: i => (i === now ? 'on' : i > now ? '' : i < start ? 'out' : 'sel'), ptrs: now < 0 ? [] : [{ n: 'i', i: now, c: 'p1' }] }), half('lo: small half, top on the right', lo, nums, start, 'right'), half('hi: large half, top on the left', hi, nums, start, 'left'), L('medians', out.map(minus))];
    const vars = () => [['i', now < 0 ? '–' : now], ['start', start], ['extra', minus(extra)]];
    const thrown = g => (g.length === 1 ? `the ${val(g[0])} from index ${g[0]}` : g.map(i => `${val(i)} (index ${i})`).join(' and '));
    s(5, `lo will hold the small half of the window, hi the large half. Both store indexes. We draw them sorted, but the code sees only the tops. Before we read a median, extra must be 0 or 1.`, show(), vars());
    for (let i = 0; i < n; i++) {
      now = i; const first = !lo.length, t = first ? 0 : topLo(), low = first || nums[i] <= nums[t];
      put(i, low); extra += low ? 1 : -1;
      s(17, `${val(i)} comes in at index ${i}. ${first ? 'Both heaps are empty, so it goes into lo.' : low ? `It is not above ${val(t)}, the top of lo. So it goes into lo.` : `It is above ${val(t)}, the top of lo. So it goes into hi.`} extra is ${minus(extra)}.`, show(), vars());
      if (i >= k) {
        const g = i - k, side = inLo[g], name = side ? 'lo' : 'hi', other = side ? 'hi' : 'lo'; extra -= side ? 1 : -1; start = i - k + 1; const top = side ? topLo() === g : hi[0] === g;
        s(20, `${val(g)} at index ${g} leaves the window. It was counted for ${name}, so extra ${side ? 'falls' : 'rises'} to ${minus(extra)}. ${top ? `It is on top of ${name}, so it cannot stay there.` : `It is not on top of ${name}, so it may stay inside for now.`}`, show(), vars(),
          { ask: { q: `Index ${g} with the value ${val(g)} leaves the window. It is in ${name}. What changes first?`, right: `extra ${side ? 'falls' : 'rises'} by 1`, wrong: [`extra ${side ? 'rises' : 'falls'} by 1`, `A value moves from ${other} to ${name}`] } });
        const a = clean(true), b = clean(false);
        if (a.length + b.length) s(21, `Clean the tops. ${[[a, 'lo'], [b, 'hi']].filter(x => x[0].length).map(([x, h]) => `Throw ${thrown(x)} out of ${h}.`).join(' ')} ${[a, b].flat().length > 1 ? `Every index below ${start} is old.` : `Its index is below start = ${start}.`}`, show(), vars());
      }
      if (extra > 1 || extra < 0) {
        const was = extra, toLo = extra < 0, m = toLo ? hi.shift() : lo.pop(); put(m, toLo); extra += toLo ? 2 : -2; const g = clean(!toLo), from = toLo ? 'hi' : 'lo', to = toLo ? 'lo' : 'hi';
        s(toLo ? 24 : 23, `extra was ${minus(was)}, so ${from} has too many window values. Move its top, ${val(m)}, to ${to}. Now extra is ${extra}.${g.length ? ` In ${from}, an old value came to the top: throw away ${thrown(g)}.` : ''}`, show(), vars(),
          { ask: { q: `extra is ${minus(was)}. What must happen before we read the median?`, right: `The top of ${from} moves to ${to}`, wrong: [`The top of ${to} moves to ${from}`, 'Nothing, the halves fit'] } });
      }
      if (i < k - 1) continue;
      const one = extra === 1, a = nums[topLo()], med = one ? a : (a + nums[hi[0]]) / 2; out.push(med);
      s(26, `Window ${i - k + 1} to ${i}: ${one ? `lo has one window value more, so its top is the median: ${minus(med)}.` : `both halves have the same count. The median is (${minus(a)} + ${val(hi[0])}) ÷ 2 = ${minus(med)}.`}`, show(), vars().concat([['median', minus(med)]]));
    }
    s(28, `The window is at the right end. The medians are ${out.map(minus).join(', ')}.`, show(), vars(), { end: true });
    F.res = out; return F;
  },
});

// ---------- 1192 ----------
const EX1 = [[0, 1], [1, 2], [2, 3], [3, 1], [3, 4]], EX2 = [[0, 4], [4, 2], [2, 0], [4, 1], [1, 6], [6, 3], [3, 1], [3, 5]];
const PLACE1 = [[0.02, 0.5], [0.34, 0.5], [0.64, 0.05], [0.64, 0.92], [0.98, 0.92]], PLACE2 = [[0.02, 0.08], [0.5, 0.5], [0.02, 0.9], [0.72, 0.95], [0.26, 0.5], [1, 0.6], [0.72, 0.05]];   // by node
const place = con => [[EX1, PLACE1], [EX2, PLACE2]].filter(([e]) => JSON.stringify(e) === JSON.stringify(con)).map(x => x[1])[0];
const at = (n, con) => (place(con) ? place(con).map(([x, y]) => ({ x, y })) : Array.from({ length: n }, (_, i) => ({ x: 0.5 + 0.44 * Math.cos(2 * Math.PI * i / n - Math.PI / 2), y: 0.45 + 0.42 * Math.sin(2 * Math.PI * i / n - Math.PI / 2) })));
const sorted = list => JSON.stringify(list.map(([a, b]) => (a < b ? `${a}-${b}` : `${b}-${a}`)).sort());
// How many nodes a walk from node 0 reaches when the connection with index `cut` is missing.
const reached = (n, con, cut) => { const seen = new Set([0]); for (let grew = true; grew;) { grew = false; con.forEach(([a, b], i) => { if (i !== cut && seen.has(a) !== seen.has(b)) { seen.add(a); seen.add(b); grew = true; } }); } return seen.size; };

DSA.problem({
  num: 1192,
  full: {
    text: [
      'A network has n computers, numbered from 0 to n − 1. You get a list of cables. Each cable [a, b] joins the computers a and b, and data can go through it in both directions.',
      ['At the start, every computer can reach every other one, directly or through others.', 'A cable is critical when the network falls into two parts without it. Then some computers cannot reach each other any more.', 'Look at each cable alone: only this one is missing, and all others still work.', 'Return all critical cables. The order of the list does not matter, and a cable may be written as [a, b] or as [b, a].', 'If no cable is critical, return an empty list.'],
      'No two cables join the same pair of computers. The network can be large, so testing every cable with a full walk is too slow.',
    ],
    input: [['n', 'number', 'the number of computers'], ['connections', 'number[][]', 'the cables; each one is a pair [a, b]']],
    output: ['number[][]', 'all critical cables, in any order'],
    limits: ['2 ≤ n ≤ 10⁵', 'n − 1 ≤ connections.length ≤ 10⁵', '0 ≤ a, b < n and a ≠ b', 'No pair stands in the list twice, not even turned around.', 'All computers are joined.'],
    fits: d => d.n >= 2 && d.n <= 1e5 && d.connections.length >= d.n - 1 && d.connections.length <= 1e5 && new Set(JSON.parse(sorted(d.connections))).size === d.connections.length && d.connections.every(e => e.length === 2 && e[0] !== e[1] && e.every(x => Number.isInteger(x) && x >= 0 && x < d.n)) && reached(d.n, d.connections, -1) === d.n,
    notes: [
      'Without 0–1, computer 0 is alone. Without 3–4, computer 4 is alone. The computers 1, 2 and 3 form a circle, so each of its three cables has a way around it.',
      'Without 4–1, the computers 0, 2 and 4 cannot reach 1, 3, 5 and 6. Without 3–5, computer 5 is alone. Every other cable is part of a circle, so there is a way around it.',
      'The computers 0 to 4 form one circle, and the cable 1–3 is a short way through it. Any single cable can fail, and all computers still reach each other.',
    ],
  },
  ask: 'A network of n computers comes as a list of cables. Return every cable whose failure cuts the network into two parts. The order does not matter.',
  signals: ['You must find single links whose loss breaks a connected graph into parts.', 'Removing each link and walking through the graph again would be too slow.'],
  hints: [
    'Think of a cable that lies on a circle. Can the network fall apart when only this cable fails?',
    'Walk through the network with DFS and number the computers in the order you meet them. For each part you have walked, ask how far back it can get without the cable you came by.',
    'Give each node low, the smallest number its part can reach with one extra cable. After you come back from a child, compare the low of the child with the number of the node you stand on.',
  ],
  idea: 'Such a link is usually called a bridge. The steps of the DFS alone join all nodes, so a link that is no step is never a bridge. Now take a step from u to a new node v and cut it. The part behind v is lost, unless an extra link leads back to u or to an older node. low[v] is the smallest number this part gets back to. If it is above num[u], there is no way back, and u–v is a bridge.',
  steps: [
    'Store the neighbours of every node.',
    'Start a DFS at node 0. Give each new node the next number: num = low = this number.',
    'Skip the neighbour you came from.',
    'If a neighbour has a number already, set low of the node to the smaller of its low and that number.',
    'If a neighbour is new, visit it first. Then take its low if it is smaller.',
    'If the low of this child is greater than num of the node, the connection between them is a bridge.',
  ],
  key: 'Number the nodes as you meet them. A link is critical when the part behind it cannot get back to the near end.',
  recap: [
    'Walk with DFS: give every new node the next number.',
    'For each node keep low: the smallest number its part can reach by an extra link.',
    'Skip the link you came by: it is the one you are testing.',
    'Coming back from a child: take over its low when it is smaller.',
    'Test the link: if the low of the child is above your own number, there is no other way back.',
  ],
  cx: 'O(n + c) time, where c is the number of connections: the DFS enters each node once and looks at each connection from both ends. O(n + c) space for the neighbour lists, the two numbers per node and the open calls.',
  traps: [
    'Not skipping the parent. Every node then sees the number of its parent, so low is always small enough. The answer is always empty.',
    'Testing with ≥ in place of >. When low of the child equals num of the node, the part has a second way to exactly this node. That happens at the top of every circle.',
    'Comparing low of the child with low of the node, not with num. The low of the node may already be smaller because of another circle, and then a safe link is reported.',
    'Not passing low up from the child. In a circle 0–1–2, only node 2 sees node 0 again. Without passing it on, 0–1 looks like a bridge.',
    'Forgetting how deep the calls go. A chain of 100,000 nodes opens 100,000 calls, and a default JavaScript stack can overflow. Then write the DFS with your own stack.',
  ],
  follow: 'Which computers are critical? Node u, if it is not the start, cuts the network when some child has low[v] ≥ num[u]. The start is critical when it has two or more DFS children. If two cables may join the same pair, skip the cable you came by, not the node: the second cable is a real way back.',
  fn: 'criticalConnections',
  code: [
    'function criticalConnections(n, connections) {',
    '  const near = Array.from({ length: n }, () => []);',
    '  for (const [a, b] of connections) { near[a].push(b); near[b].push(a); }',
    '  const num = new Array(n).fill(-1);          // order of the visit; -1 = not visited',
    '  const low = new Array(n).fill(-1);          // oldest number this part can reach',
    '  const bridges = [];',
    '  let next = 0;',
    '  const visit = (u, parent) => {',
    '    num[u] = low[u] = next++;',
    '    for (const v of near[u]) {',
    '      if (v === parent) continue;             // the link we came by is no other way',
    '      if (num[v] === -1) {',
    '        visit(v, u);',
    '        low[u] = Math.min(low[u], low[v]);    // what the child reaches, u reaches too',
    '        if (low[v] > num[u]) bridges.push([u, v]);',
    '      } else {',
    '        low[u] = Math.min(low[u], num[v]);    // an extra link to a visited node',
    '      }',
    '    }',
    '  };',
    '  visit(0, -1);',
    '  return bridges;',
    '}',
  ],
  call: (f, d) => f(d.n, d.connections),
  presets: [{ n: 5, connections: EX1 }, { n: 7, connections: EX2 }, { n: 5, connections: [[0, 2], [2, 1], [1, 4], [4, 3], [3, 0], [1, 3]] }],
  // A random tree with a few extra links; the numbers are mixed.
  gen: () => {
    const n = 2 + rnd(6), id = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5), con = [], has = new Set();
    const add = (a, b) => { const key = `${Math.min(a, b)}-${Math.max(a, b)}`; if (a !== b && !has.has(key)) { has.add(key); con.push(Math.random() < 0.5 ? [a, b] : [b, a]); } };
    for (let i = 1; i < n; i++) add(id[i], id[Math.random() < 0.6 ? i - 1 : rnd(i)]);
    for (let i = rnd(4); i > 0; i--) add(rnd(n), rnd(n));
    return { n, connections: con.sort(() => Math.random() - 0.5) };
  },
  tests: [
    [{ n: 2, connections: [[0, 1]] }, [[0, 1]]], [{ n: 3, connections: [[0, 1], [1, 2], [2, 0]] }, []], [{ n: 3, connections: [[0, 1], [1, 2]] }, [[1, 2], [0, 1]]],
    [{ n: 4, connections: [[0, 1], [1, 2], [2, 0], [1, 3]] }, [[1, 3]]], [{ n: 5, connections: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 2]] }, []],
    [{ n: 6, connections: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3]] }, [[3, 2]]], [{ n: 7, connections: EX2 }, [[1, 4], [3, 5]]], [{ n: 4, connections: [[2, 0], [2, 1], [3, 2]] }, [[0, 2], [1, 2], [2, 3]]],
  ],
  // Any order, and each pair may be turned around.
  same: (got, want) => Array.isArray(got) && Array.isArray(want) && got.every(e => Array.isArray(e) && e.length === 2) && sorted(got) === sorted(want),
  // Slow and independent: take out each connection and see whether node 0 still reaches everybody.
  brute: d => d.connections.filter((_, i) => reached(d.n, d.connections, i) < d.n),
  run(d) {
    const { n, connections: con } = d, F = [], s = rec(F), pos = at(n, con), near = Array.from({ length: n }, () => []), num = Array(n).fill(-1), low = Array(n).fill(-1), bridges = [], open = [], tree = [], extra = []; let next = 0, asked = false;
    con.forEach(([a, b]) => { near[a].push(b); near[b].push(a); });
    const is = (list, a, b) => list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    const edge = (a, b, cur) => { const down = is(tree, a, b), [x, y] = down && !tree.some(t => t[0] === a && t[1] === b) ? [b, a] : [a, b]; return { a: x, b: y, dir: down, c: is(bridges, a, b) ? 'hit' : cur && is([cur], a, b) ? 'on' : down ? 'sel' : is(extra, a, b) ? 'r2' : '' }; };
    const show = (u = -1, v = -1) => [GR('under each node: num | low. Arrows = DFS steps, green = bridge', pos.map((p, i) => ({ id: i, v: i, x: p.x, y: p.y, c: i === u ? 'on' : i === v ? 'r2' : open.includes(i) ? 'sel' : num[i] >= 0 ? 'pre' : '', lab: num[i] >= 0 ? `${num[i]} | ${low[i]}` : '' })), con.map(([a, b]) => edge(a, b, v < 0 ? null : [u, v]))), L('open calls', open, 'stack'), L('bridges', bridges.map(([a, b]) => `${a} – ${b}`))];
    const vars = (u, v) => [['u', u], ['num[u]', num[u]], ['low[u]', low[u]]].concat(v === undefined ? [] : [['v', v], ['num[v]', num[v]], ['low[v]', low[v]]]);
    s(7, `The network has ${n} nodes and ${con.length} connection${con.length === 1 ? '' : 's'}. No node has a number yet. The first node we meet gets number 0, the next one 1. So a smaller number means an older node.`, show(), [['n', n], ['next', next]]);
    const visit = (u, parent) => {
      num[u] = low[u] = next++; open.push(u); if (parent >= 0) tree.push([parent, u]);
      s(9, `${parent < 0 ? 'Start at' : `Go from node ${parent} to`} node ${u}. It gets number ${num[u]}. ${num[u] < 2 ? `Its low is also ${num[u]}: it knows no way to an older node yet.` : `So num and low are both ${num[u]} for now.`}`, show(u), vars(u));
      for (const v of near[u]) {
        if (v === parent) { s(11, num[u] === 1 ? `Node ${u} has a link to node ${v}, but this is the link we came by. We want to know if there is another way, so skip it.` : `Skip the link from ${u} back to ${v}: we came by it.`, show(u, v), vars(u, v)); continue; }
        if (num[v] === -1) {
          visit(v, u); const was = low[u]; low[u] = Math.min(low[u], low[v]);
          s(14, `Node ${v} is done, back at node ${u}. ${low[v] === num[v] ? `The part behind this link gets back no further than ${v} itself` : `The part behind this link gets back to number ${low[v]}`}. ${low[u] < was ? `That is older than ${was}, so low of ${u} becomes ${low[u]}.` : `That is no better than ${was}, so low of ${u} stays ${low[u]}.`}`, show(u, v), vars(u, v));
          const opts = ['A bridge: that part cannot get back', `No bridge: that part has another way to ${u}`, `No bridge: that part gets past ${u} to an older node`], k = low[v] > num[u] ? 0 : low[v] === num[u] ? 1 : 2;
          if (!k) bridges.push([u, v]);
          s(15, k === 0 ? `low of ${v} is ${low[v]}, and num of ${u} is ${num[u]}. The low is greater, so nothing behind ${v} reaches ${u} or an older node. ${u}–${v} is a bridge.` : k === 1 ? `low of ${v} is ${low[v]}, the same as num of ${u}. The part behind ${v} has a second way to ${u} itself. So ${u}–${v} is not a bridge.` : `low of ${v} is ${low[v]}, and num of ${u} is ${num[u]}. The part behind ${v} reaches a node older than ${u}. So ${u}–${v} is not a bridge.`, show(u, v), vars(u, v),
            { ask: { q: `Test ${u}–${v}: low of ${v} is ${low[v]}, num of ${u} is ${num[u]}. What does this tell us?`, right: opts[k], wrong: opts.filter((_, i) => i !== k) } });
          continue;
        }
        const was = low[u], up = num[v] < num[u]; low[u] = Math.min(low[u], num[v]); if (!is(extra, u, v)) extra.push([u, v]);
        const ask = up && !asked ? { ask: { q: `Node ${u} has a link to node ${v}, which has number ${num[v]} already. What do we do?`, right: `Compare number ${num[v]} with low of ${u}`, wrong: [`Visit node ${v} once more`, `Report ${u}–${v} as a bridge`] } } : {}; if (up) asked = true;
        s(17, up ? `Node ${u} has an extra link to node ${v}, which has number ${num[v]}. ${low[u] < was ? `This is a way to an older node, so low of ${u} falls from ${was} to ${low[u]}.` : `Its low is ${was} already, so nothing changes.`}` : `Node ${u} looks at its link to node ${v}, number ${num[v]}. Node ${v} is younger and has looked at this link already. low of ${u} stays ${low[u]}.`, show(u, v), vars(u, v), ask);
      }
      open.pop();
    };
    visit(0, -1);
    s(22, bridges.length ? `Every node is done. ${bridges.length === 1 ? 'One link is a bridge' : `${bridges.length} links are bridges`}: ${bridges.map(([a, b]) => `${a}–${b}`).join(', ')}.` : 'Every node is done, and no link passed the test. Every link has a way around it, so the answer is empty.', show(), [['bridges', bridges.length]], { end: true });
    F.res = bridges; return F;
  },
});
})();
