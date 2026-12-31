// Full lessons for js/problems/graph-4.js: union-find (323 comes first on the learning path, so 323 and 547 both explain it from zero; 684 and 721 build on them), trees, two colours, and the path with the smallest largest step.
(() => {
// spots: id -> [x, y] in the picture, both from 0 to 1. Undirected edges: [a, b, class, text].
const net = (label, spots, edges, cls = {}, val = {}) => GR(label,
  Object.keys(spots).map(k => ({ id: +k, v: val[k] || k, x: spots[k][0], y: spots[k][1], c: cls[k] || '', lab: '' })),
  edges.map(([a, b, c, w]) => { const e = { a, b, c: c || '' }; if (w !== undefined) e.w = w; return e; }));
// The arrows of a parent list. A root points to itself: it gets no arrow and is green. on: node -> class of its arrow.
const forest = (label, spots, parent, on = {}, cls = {}) => GR(label,
  Object.keys(spots).map(k => ({ id: +k, v: k, x: spots[k][0], y: spots[k][1], c: cls[k] || (parent[k] === +k ? 'hit' : ''), lab: '' })),
  Object.keys(spots).filter(k => parent[k] !== +k).map(k => ({ a: +k, b: parent[k], c: on[k] || '', dir: true })));
const ring = ids => Object.fromEntries(ids.map((k, i) => { const t = 2 * Math.PI * i / ids.length - Math.PI / 2; return [k, [0.5 + 0.42 * Math.cos(t), 0.5 + 0.45 * Math.sin(t)]]; }));
const upTo = (n, from = 0) => Array.from({ length: n }, (_, i) => i + from);
const par = (p, cls = () => '') => A('parent (index = node)', p, { cls: (i, v) => cls(i) || (v === i ? 'hit' : '') });
const pairs = es => es.map(([a, b]) => `[${a}, ${b}]`);

// 547: roads 0-3, 1-2, 1-3, 2-3; city 4 is alone.
const M547 = [[1, 0, 0, 1, 0], [0, 1, 1, 1, 0], [0, 1, 1, 1, 0], [1, 1, 1, 1, 0], [0, 0, 0, 0, 1]];
const S547 = { 0: [0.12, 0.45], 1: [0.5, 0.05], 2: [0.72, 0.6], 3: [0.12, 1], 4: [0.95, 0.05] };
const F547 = (label, p, on, cls) => forest(label + ' (green = root)', S547, p, on, cls);
DSA.lesson(547, {
  pic: d => {
    const n = d.m.length, es = [];
    d.m.forEach((r, i) => r.forEach((v, j) => { if (v && i < j) es.push([i, j]); }));
    return [G('isConnected', d.m.map((r, i) => r.map((v, j) => ({ v, c: i === j ? 'out' : v ? 'sel' : '' }))), { rh: upTo(n), ch: upTo(n) }), net('the same input as a map', ring(upTo(n)), es)];
  },
  hand: {
    ask: 'How many provinces do these five cities form?',
    why: 'Cities 0, 1 and 3 are joined by roads. City 2 has a road to 3, so it belongs to them as well. City 4 is alone. That makes 2.',
    wrong: [
      [3, 'This gives city 2 its own province, because it has no road to 0 or 1. But you can drive there through city 3.'],
      [1, 'This leaves out city 4. A city without roads is a province of its own.'],
    ],
  },
  ideas: [
    {
      name: 'Copy the label', cx: ['O(n²)', 'O(n)'],
      say: 'Give each city its own label. For each road, copy the label of one city to the other. At the end, count the different labels.',
      code: ['function findCircleNum(isConnected) {', '  const n = isConnected.length;', '  const label = Array.from({ length: n }, (_, i) => i);', '  for (let i = 0; i < n; i++)', '    for (let j = i + 1; j < n; j++)', '      if (isConnected[i][j] === 1) label[j] = label[i];', '  return new Set(label).size;', '}'],
      fails: { d: { m: [[1, 1, 0, 1, 0], [1, 1, 0, 1, 0], [0, 0, 1, 1, 0], [1, 1, 1, 1, 0], [0, 0, 0, 0, 1]] }, why: 'After the first roads, cities 0, 1 and 3 have label 0. Then road 2–3 gives city 3 the label 2. Cities 0 and 1 keep label 0, so one province is torn into two.' },
      learn: 'A road joins two whole groups, not only the two cities at its ends.',
    },
    {
      name: 'Relabel the whole group', cx: ['O(n³)', 'O(n)'],
      say: 'For each road, look at every city. Each one that has the label of the second city gets the label of the first.',
      code: ['function findCircleNum(isConnected) {', '  const n = isConnected.length;', '  const label = Array.from({ length: n }, (_, i) => i);', '  for (let i = 0; i < n; i++)', '    for (let j = i + 1; j < n; j++) {', '      if (isConnected[i][j] === 0) continue;', '      const from = label[j], to = label[i];', '      for (let k = 0; k < n; k++)', '        if (label[k] === from) label[k] = to;', '    }', '  return new Set(label).size;', '}'],
      slow: { steps: n => n * n * n / 2, why: 'Each road walks over all n labels, even a road inside one group. If we skip those roads, this becomes O(n²) too. But each real join still walks over all cities. That hurts when the roads come as a list, as in 323.' },
      learn: 'Joining two groups should be one write. So the cities of a group must share one leader, and only the leader changes.',
    },
  ],
  best: { name: 'Union-find', cx: ['O(n²)', 'O(n)'], steps: n => n * n / 2 },
  sizes: { of: 'cities', n: [10, 50, 200] },
  see: () => [
    { note: 'A new example, with all the cases we need. A row and a column are two cities. The diagonal is each city with itself. The part below it repeats the part above. So we read only the cells above it: roads 0–3, 1–2, 1–3 and 2–3.', panels: [G('isConnected', M547.map((r, i) => r.map((v, j) => ({ v, c: j <= i ? 'out' : v ? 'sel' : '' }))), { rh: upTo(5), ch: upTo(5) }), net('the four roads', S547, [[0, 3], [1, 2], [1, 3], [2, 3]])] },
    { note: 'Now we forget the roads and read them one by one. Every city gets one arrow, stored in parent. At the start it points to the city itself. Such a city is a root, the leader of its group. Five roots are five groups, so count = 5.', panels: [F547('no road read yet', [0, 1, 2, 3, 4]), par([0, 1, 2, 3, 4])] },
    { note: 'Roads 0–3 and 1–2 are read. City 3 now points to 0, and city 2 points to 1. To find the leader of a city, follow the arrows until a root: find(3) is 0 and find(2) is 1. Two roots are gone, so count = 3.', panels: [F547('two joins', [0, 1, 1, 0, 4]), par([0, 1, 1, 0, 4])] },
    { ask: { q: 'Next comes road 1–3. Suppose we turn the arrow of city 3 to city 1. What happens to city 0?', right: 'It is left behind, alone', wrong: ['It comes along with city 3', 'It becomes the root of all four cities'] },
      note: 'City 3 has only one arrow. When it points to 1, nothing links it to 0 any more. City 0 is alone, although road 0–3 exists. This is the fault of the first idea again.', panels: [F547('wrong: the arrow of 3 was moved', [0, 1, 1, 1, 4], { 3: 'bad' }, { 0: 'bad' })] },
    { ask: { q: 'Go back to 3 → 0 and 2 → 1. Which arrow can we turn to join the groups and lose nobody?', right: 'The arrow of 0, to city 1', wrong: ['The arrow of 2, to city 3', 'The arrow of 3, to city 2'] },
      note: 'City 0 is a root, so its arrow is still free. Now 3 → 0 → 1: city 3 came along without a change of its own. One write moved the whole group. So we join the two roots, never the two cities. The code calls them ra and rb and writes parent[rb] = ra. count = 2.', panels: [F547('right: root 0 points to root 1', [1, 1, 1, 0, 4], { 0: 'on' }), par([1, 1, 1, 0, 4], i => (i === 0 ? 'on' : ''))] },
    { ask: { q: 'The last road is 2–3. What happens to count?', right: 'It stays 2: both walks end at root 1', wrong: ['It goes down to 1, as for every road', 'It goes down to 1, because 2 and 3 have different parents'] },
      note: 'Follow the arrows: 2 → 1, and 3 → 0 → 1. The roots are equal, so 2 and 3 were in one province before. You could already drive there through city 1. The road is a second way and joins nothing.', panels: [F547('both walks end at 1', [1, 1, 1, 0, 4], { 0: 'on', 2: 'on', 3: 'on' }), par([1, 1, 1, 0, 4])] },
    { ask: { q: 'Look closer at that walk. find(3) must ask find(0), and find(0) must ask find(1). Which call knows its answer first?', right: 'find(1), because 1 is its own parent', wrong: ['find(3), because it was called first', 'find(0), because it is the parent of 3'] },
      note: 'find(1) gives back 1. Then find(0) writes this 1 into parent[0] and gives it back. Then find(3) writes it into parent[3]. So every city on the way now points straight at the root. The groups are the same, but the next walk from 3 has only one step.', panels: [G('the three calls', [['find(3)', 'find(0)', '1'], ['find(0)', 'find(1)', '1'], ['find(1)', 'nobody', '1']].map((r, i) => r.map((v, j) => ({ v, c: i === 2 ? 'hit' : j === 2 ? 'on' : '' }))), { ch: ['call', 'asks', 'gives'] }), F547('3 now points straight to its root', [1, 1, 1, 1, 4], { 3: 'on' }), par([1, 1, 1, 1, 4], i => (i === 3 ? 'on' : ''))] },
    { ask: { q: 'Suppose there were also a road 3–4. Roots 1 and 4 must be joined. Which one should get the new arrow, so that later walks stay short?', right: 'Root 4, it leads only one city', wrong: ['Root 1, it leads four cities', 'Either one, the walks are equally long'] },
      note: 'Under root 1, only city 4 gets one step farther from its root. The other way round, four cities would. So size holds the number of cities at each root, and the smaller group goes under the larger one. Then size[1] is 4 + 1 = 5. The old sizes of cities that are no roots are never read.', panels: [F547('with a road 3–4: small under large', [1, 1, 1, 1, 1], { 4: 'on' }), A('size (only read at a root)', [2, 5, 1, 1, 1], { cls: i => (i === 1 ? 'hit' : 'out') })] },
  ],
  parts: [
    { name: 'Everyone alone', lines: [2, 4], what: 'Each city is its own root, and each group has size 1.', why: 'Before the first road, no two cities are joined.' },
    { name: 'Find the root', lines: [5, 5], what: 'Ask the parent, and its parent, up to the root. On the way back, point every city straight at the root.', why: 'The root is the name of the group. Two cities are in one group when their roots are equal.' },
    { name: 'Read each road once', lines: [6, 9], what: 'Start count at n and look only at cells above the diagonal.', why: 'The other half holds the same roads, and the diagonal holds none.' },
    { name: 'Compare the roots', lines: [10, 11], what: 'Find both roots. When they are equal, go to the next road.', why: 'A road inside one province joins nothing.' },
    { name: 'Join the roots', lines: [12, 15], what: 'Put the root of the smaller group under the other root, add the sizes, and lower count.', why: 'One root is gone, so there is exactly one province less.' },
    { name: 'Answer', lines: [18, 18], what: 'Return count.', why: 'Every province has exactly one root, and count is the number of roots.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'How do we find the leader of a city?', wrong: ['const find = x => parent[x];'], why: ['This goes up only one step. For 3 → 0 → 1 it says 0, and for city 2 it says 1. So two cities of one group seem to have different leaders.'] },
      { line: 6, q: 'With which count do we begin?', wrong: ['let count = 0;', 'let count = 1;'], why: ['The loop only lowers count, so it ends at 0 or below. Without roads there are n provinces.', 'Without roads every city is a province, so three lonely cities must give 3 and not 1.'] },
      { line: 11, q: 'Which roads change nothing?', wrong: ['if (i === j) continue;', 'if (ra !== rb) continue;'], why: ['i and j are never equal here. A road inside one province then lowers count too, so three joined cities give 0.', 'This skips exactly the roads that join two groups. No group is ever joined, and count stays n.'] },
      { line: 13, q: 'How do two groups become one?', wrong: ['parent[i] = j;'], why: ['City i loses the arrow to its old group. Later a road inside that province looks like a join, and count gets too low.'] },
    ],
  },
  say: [
    'I need the number of groups, so I use union-find. Each city points to a parent, and the root is the leader of the group.',
    'I start with n groups. For each road I find both roots. If they differ, I join the roots and lower the count.',
    'If the roots are the same, the road is a second way inside one province, so it changes nothing.',
    'Reading the table costs O(n²). With short paths and union by size each find is nearly constant. The space is O(n). A DFS from every new city costs the same.',
  ],
});

// 323: example 1.
const S323 = { 0: [0.42, 1], 1: [0.12, 0.5], 2: [0.42, 0.02], 3: [0.72, 0.6], 4: [0.72, 0.02], 5: [0.97, 0.02] };
const F323 = (label, p, on, cls) => forest(label + ' (green = root)', S323, p, on, cls);
DSA.lesson(323, {
  pic: d => [net('the graph', ring(upTo(d.n)), d.edges), L('edges', pairs(d.edges))],
  hand: {
    ask: 'How many components does this graph have?',
    why: '0, 1 and 2 are joined. 3 and 4 are joined. Node 5 has no edge, and it counts as a component too.',
    wrong: [
      [2, 'This forgets node 5. It stands in no edge of the list, but it is one of the n nodes.'],
      [4, 'This is the number of edges. Three of them lie inside one component.'],
    ],
  },
  ideas: [
    {
      name: 'n minus the edges', cx: ['O(1)', 'O(1)'],
      say: 'Without edges there are n components. Each edge joins two of them, so take one away for each edge.',
      code: ['function countComponents(n, edges) {', '  return n - edges.length;', '}'],
      fails: { d: { n: 6, edges: [[0, 1], [1, 2], [3, 4], [0, 2]] }, why: 'Nodes 0 and 2 are already joined through 1 when the edge [0, 2] comes. It joins nothing new, but the formula takes one away for it too.' },
      learn: 'Only an edge between two groups that are still separate makes one less.',
    },
    {
      name: 'Search before each edge', cx: ['O(E × (n + E))', 'O(n + E)'],
      say: 'Add the edges one by one. Before each one, walk from a over the edges added so far. If the walk does not reach b, the edge joins two groups.',
      code: ['function countComponents(n, edges) {', '  const adj = Array.from({ length: n }, () => []);', '  let count = n;', '  for (const [a, b] of edges) {', '    const seen = new Set([a]), stack = [a];', '    while (stack.length)', '      for (const v of adj[stack.pop()])', '        if (!seen.has(v)) { seen.add(v); stack.push(v); }', '    if (!seen.has(b)) count--;', '    adj[a].push(b); adj[b].push(a);', '  }', '  return count;', '}'],
      slow: { steps: e => e * e, why: 'Every edge starts a new walk over the same nodes and edges. The walk before it already found out who belongs together, but nothing of it was kept.' },
      learn: 'We need no way from a to b, only whether they are in one group. One leader for each group can tell us that.',
    },
  ],
  best: { name: 'Union-find on the list', cx: ['O(n + E × log n)', 'O(n)'], steps: e => e * 12 },
  sizes: { of: 'edges', n: [100, 1000, 5000] },
  see: () => [
    { note: 'Every node gets one arrow, stored in parent. At the start it points to the node itself. Such a node is a root, the leader of its group. Six roots are six groups. Node 5 is in no edge at all, so count starts from n, not from the nodes we meet.', panels: [F323('no edge read yet', [0, 1, 2, 3, 4, 5]), L('edges', pairs([[0, 1], [1, 2], [3, 4], [0, 2]]))] },
    { note: 'Three edges are read. For each one, the root of a got an arrow to the root of b. So one root was gone each time: count = 6 − 3 = 3. To find the root of a node, follow the arrows: 0 → 1 → 2.', panels: [F323('after [0, 1], [1, 2], [3, 4]', [1, 2, 2, 4, 4, 5]), par([1, 2, 2, 4, 4, 5])] },
    { ask: { q: 'Now comes [0, 2]. How do we find out if 0 and 2 are in one group?', right: 'Compare where the two walks end', wrong: ['Compare parent[0] with parent[2]', 'Look for an arrow from 0 straight to 2'] },
      note: 'parent[0] is 1 and parent[2] is 2. They differ, and still both nodes are in one group. Only the roots decide: find(0) and find(2) are both 2. The edge joins nothing, so count stays 3.', panels: [F323('both walks end at 2', [1, 2, 2, 4, 4, 5], { 0: 'on', 1: 'on' }), par([1, 2, 2, 4, 4, 5], i => (i === 0 ? 'bad' : ''))] },
    { ask: { q: 'The walk from 0 had two steps. Which change makes the next walk shorter and keeps the groups as they are?', right: 'Point 0 to the parent of its parent', wrong: ['Point 0 to itself', 'Point the root 2 to node 0'] },
      note: 'Inside find, parent[x] = parent[parent[x]] skips one node. 0 now points to 2, which was above it already. So the root is the same and the group too. Every find shortens its way like this, so the ways stay short.', panels: [F323('0 skips node 1', [2, 2, 2, 4, 4, 5], { 0: 'on' }), par([2, 2, 2, 4, 4, 5], i => (i === 0 ? 'on' : ''))] },
    { ask: { q: 'Suppose the list began with [0, 2], and [0, 1] and [1, 2] came later. Which of these three edges would join nothing?', right: 'The one that is read last', wrong: ['It would still be [0, 2]', 'None, each one would join two groups'] },
      note: 'The first two always join three nodes, and the third finds them joined. Here that is [1, 2]. So the order decides which edge is useless, but not how many are. Two of the three edges count in any order, so the answer is always 3.', panels: [forest('after [0, 2], [0, 1], [3, 4]: 1 and 2 share a root', { ...S323, 1: [0.42, 0.02], 2: [0.2, 0.5] }, [2, 1, 1, 4, 4, 5]), L('edges in the new order', pairs([[0, 2], [0, 1], [3, 4], [1, 2]]))] },
  ],
  parts: [
    { name: 'Everyone alone', lines: [2, 2], what: 'Make each of the n nodes its own root.', why: 'This includes the nodes that stand in no edge.' },
    { name: 'Find the root', lines: [3, 9], what: 'Walk up until a node points to itself. On the way, let nodes skip their parent.', why: 'The skip never leaves the group. It only makes the next walk shorter.' },
    { name: 'Read the edges', lines: [10, 12], what: 'Start with n groups. For each edge, find the roots of both ends.', why: 'The two roots are the names of the two groups.' },
    { name: 'Same group', lines: [13, 13], what: 'Equal roots: go to the next edge.', why: 'The two ends were already joined by earlier edges.' },
    { name: 'Join', lines: [14, 15], what: 'Point one root to the other and lower count.', why: 'One root disappears, and with it one component.' },
    { name: 'Answer', lines: [17, 17], what: 'Return the number of groups that are left.', why: 'Every edge has been read, so no two of them can still be joined.' },
  ],
  build: {
    gaps: [
      { line: 10, q: 'How many groups are there before the first edge?', wrong: ['let count = new Set(edges.flat()).size;', 'let count = edges.length;'], why: ['This counts only nodes that stand in an edge. A node without edges is a component too, and it gets lost.', 'The start has nothing to do with the edges. Four nodes without an edge are 4 components, not 0.'] },
      { line: 12, q: 'What do we compare for the two ends?', wrong: ['const ra = parent[a], rb = parent[b];', 'const ra = a, rb = b;'], why: ['A parent is not always the root. For 0 → 1 → 2, the nodes 0 and 2 have different parents but one root.', 'The two nodes always differ, so every edge lowers count, even one inside a group.'] },
      { line: 14, q: 'How are the two groups joined?', wrong: ['parent[a] = rb;'], why: ['Only a moves. The nodes above a stay behind with the old root, and a later edge inside the component counts as a join.'] },
    ],
  },
  say: [
    'I start with n components, because every node is alone at first. That also covers nodes without edges.',
    'For each edge I find the roots of both ends. Different roots mean two groups become one, so I lower the count.',
    'Equal roots mean the two ends were joined before, so this edge changes nothing. That is why n minus the number of edges is wrong.',
    'Each find takes O(log n) steps or fewer on average, because it shortens its path. So the time is about O(n + E × log n), and the space is O(n).',
  ],
});

// 261: a tree, and two graphs that are none.
const S261 = { 0: [0.45, 0.02], 1: [0.12, 0.5], 2: [0.45, 0.6], 3: [0.85, 0.5], 4: [0.25, 1] };
const T261 = { 0: [0.05, 0.1], 1: [0.5, 0.1], 2: [0.28, 0.85], 3: [0.85, 0.1], 4: [0.85, 0.85] };
const K261 = { 0: [0.05, 0.1], 1: [0.4, 0.1], 2: [0.4, 0.85], 3: [0.85, 0.5], 4: [0.8, 0.02] };
DSA.lesson(261, {
  pic: d => [net('the graph', ring(upTo(d.n)), d.edges), L('edges', pairs(d.edges))],
  hand: {
    preset: 2,
    ask: 'Is this graph a tree?',
    why: 'All five nodes are joined. But 1, 2 and 3 form a circle, which is the cycle of the task: you can go 1, 2, 3 and back to 1. So it is not a tree.',
    wrong: [[true, 'It is true that every node can be reached. But a tree must also have no circle, and 1, 2, 3 is one.']],
  },
  ideas: [
    {
      name: 'Count the edges', cx: ['O(1)', 'O(1)'],
      say: 'Draw a few trees: 5 nodes always have 4 edges. So check only that there are n − 1 edges.',
      code: ['function validTree(n, edges) {', '  return edges.length === n - 1;', '}'],
      fails: { d: { n: 5, edges: [[0, 1], [1, 2], [2, 0], [3, 4]] }, why: 'There are 4 edges for 5 nodes, so the number is right. But three of them form a circle, and nodes 3 and 4 are not joined to it.' },
      learn: 'Every tree has n − 1 edges. But a graph with n − 1 edges need not be a tree.',
    },
    {
      name: 'Walk, look for circles', cx: ['O(n + E)', 'O(n + E)'],
      say: 'Walk from node 0. For each node, remember from where we came. If we meet a known node on any other edge, there is a circle. At the end, all nodes must be reached.',
      code: ['function validTree(n, edges) {', '  const adj = Array.from({ length: n }, () => []);', '  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }', '  const from = new Array(n).fill(null);', '  from[0] = -1;', '  const stack = [0];', '  let reached = 1;', '  while (stack.length) {', '    const u = stack.pop();', '    for (const v of adj[u]) {', '      if (v === from[u]) continue;', '      if (from[v] !== null) return false;', '      from[v] = u;', '      reached++;', '      stack.push(v);', '    }', '  }', '  return reached === n;', '}'],
      extra: 'It is right. But it stores all E edges before it looks at one, even when there are far too many. It also needs a special rule for the edge we came by, and that rule is easy to forget.',
      learn: 'The number of edges is known before any walk. Perhaps it can do the search for circles for us.',
    },
  ],
  best: { name: 'Count, then walk', cx: ['O(n)', 'O(n)'] },
  see: () => [
    { ask: { q: 'Five nodes without edges are five groups. One edge joins two groups at most. How many edges do we need until all nodes are in one group?', right: 'At least 4', wrong: ['At least 5', 'At least 3'], show: [net('five nodes, no edge', S261, [])] },
      note: 'From five groups to one we need four joins. The numbers show how many groups are left after each edge. In general n nodes need n − 1 edges, and then every single edge must join two groups.', panels: [net('groups left after each edge', S261, [[0, 1, '', '4'], [0, 2, '', '3'], [0, 3, '', '2'], [1, 4, '', '1']])] },
    { ask: { q: 'All five nodes are joined now. We add one more edge, between 3 and 4. What does it do?', right: 'It closes a circle', wrong: ['It joins two groups', 'It cuts one node off'] },
      note: 'There was already a way from 3 to 4: over 0 and 1. The new edge is a second way, so both together form a circle. This holds for every edge inside one group: it joins nothing and closes a circle.', panels: [net('one edge too many', S261, [[0, 1, 'on'], [0, 2], [0, 3, 'on'], [1, 4, 'on'], [3, 4, 'bad']])] },
    { ask: { q: 'Another graph with 5 nodes has the edges [0, 1], [1, 2], [2, 0] and [3, 4]. How many groups are left at the end?', right: '2', wrong: ['1', '3'] },
      note: 'Three edges join groups: 5 − 3 = 2. The edge [2, 0] was wasted, because it closed a circle. Four edges were just enough, so with one wasted, two parts stay separate.', panels: [net('groups left after each edge', T261, [[0, 1, '', '4'], [1, 2, '', '3'], [2, 0, 'bad', '3'], [3, 4, '', '2']])] },
    { ask: { q: 'Take any graph with n nodes, n − 1 edges and a circle somewhere. We walk from node 0. What do we know for sure?', right: 'The walk will miss a node', wrong: ['The walk will come back to node 0', 'The walk will reach all nodes, one of them twice'] },
      note: 'The circle wastes an edge, so the rest cannot join everything. Here the walk reaches only 0, 1 and 2: reached is 3, not 5. So with n − 1 edges we need not look for circles. If all nodes are reached, no edge was wasted.', panels: [net('the walk from 0', T261, [[0, 1], [1, 2], [2, 0], [3, 4]], { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'bad', 4: 'bad' }), L('reached', [3])] },
    { note: 'This is the graph from the first question of the lesson. It is all in one piece, so reached would be 5. The walk alone would say true. But 5 edges are one more than n − 1, so one of them closes a circle. That is why the edge count comes first.', panels: [net('all reached, but 5 edges', K261, [[0, 1], [1, 2, 'bad'], [2, 3, 'bad'], [1, 3, 'bad'], [1, 4]], { 0: 'hit', 1: 'hit', 2: 'hit', 3: 'hit', 4: 'hit' })] },
  ],
  parts: [
    { name: 'Count the edges', lines: [2, 2], what: 'Return false unless there are exactly n − 1 edges.', why: 'With fewer, some node is cut off. With more, there is a circle.' },
    { name: 'Neighbour lists', lines: [3, 4], what: 'Write each edge into the lists of both ends.', why: 'An edge can be used in both directions.' },
    { name: 'Start the walk', lines: [5, 8], what: 'Mark node 0 as seen, put it in the queue and set reached to 1.', why: 'Any start is fine: in a tree every node reaches all others.' },
    { name: 'Walk', lines: [9, 15], what: 'For each node in the queue, mark, count and add its new neighbours. Skip the seen ones.', why: 'A seen neighbour needs no special rule here. The edge count takes care of circles.' },
    { name: 'Answer', lines: [18, 18], what: 'It is a tree when all n nodes were reached.', why: 'All joined with n − 1 edges means that no edge was wasted on a circle.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Which graphs can we refuse before the walk?', wrong: ['if (edges.length < n - 1) return false;', 'if (edges.length !== n) return false;'], why: ['This lets graphs with too many edges through. They can be all in one piece and still hold a circle.', 'A tree has one edge less than nodes. This refuses every real tree.'] },
      { line: 12, q: 'What do we do with a neighbour that was seen before?', wrong: ['if (seen[v]) return false;'], why: ['The node we came from is a seen neighbour too. So every tree with two or more nodes would give false.'] },
      { line: 18, q: 'What must be true after the walk?', wrong: ['return true;', 'return reached === edges.length;'], why: ['The number of edges is right, but nodes may be cut off. A triangle and a separate pair would pass.', 'A tree has n nodes and n − 1 edges, so these two numbers are never equal in a tree.'] },
    ],
  },
  say: [
    'A tree is in one piece and has no cycle. I check both with two cheap tests.',
    'Joining n nodes needs at least n − 1 edges, and then each edge must join two separate groups. A cycle would waste one.',
    'So I first check that there are exactly n − 1 edges. Then I walk from node 0 and count the nodes I reach.',
    'If all n are reached, it is a tree. The walk runs only with n − 1 edges, so time and space are O(n).',
  ],
});

// 684: example 3. The numbers on the edges are their places in the list.
const S684 = { 1: [0.08, 0.1], 2: [0.55, 0.1], 3: [0.08, 0.9], 4: [0.55, 0.9], 5: [0.98, 0.9] };
const E684 = [[1, 2], [3, 4], [2, 4], [4, 5], [1, 3]];
const list684 = (label, k, spots, es, last = '', cls = {}) => net(label, spots, es.slice(0, k).map(([a, b], i) => [a, b, i === k - 1 ? last : '', String(i + 1)]), cls);
DSA.lesson(684, {
  call: (f, d) => f(d.e),
  pic: d => [net('the graph (number = place in the list)', ring(upTo(d.e.length, 1)), d.e.map(([a, b], i) => [a, b, '', String(i + 1)])), L('edges', pairs(d.e))],
  hand: {
    ask: 'Which edge must be returned?',
    why: 'The circle (the task says cycle) is 1, 2, 3, 4. Each of its four edges could go, and [1, 4] is the last of them in the list.',
    wrong: [
      [[1, 5], 'This is the last edge of the list. But it is not on the circle: without it, node 5 is cut off.'],
      [[1, 2], 'It is on the circle, so removing it leaves a tree. But another edge of the circle stands later in the list.'],
    ],
  },
  ideas: [
    {
      name: 'Both nodes are known', cx: ['O(n)', 'O(n)'],
      say: 'Read the edges in order and collect the nodes in a set. An edge between two nodes that we both know must be the extra one.',
      code: ['function findRedundantConnection(edges) {', '  const known = new Set();', '  for (const [a, b] of edges) {', '    if (known.has(a) && known.has(b)) return [a, b];', '    known.add(a);', '    known.add(b);', '  }', '}'],
      fails: { d: { e: [[1, 2], [3, 4], [2, 4], [4, 5], [1, 3]] }, why: 'After [1, 2] and [3, 4] all four nodes are known. But they are two separate pairs. The edge [2, 4] joins the pairs, and without it the graph falls into two parts.' },
      learn: 'It is not enough that both nodes are known. The question is if they are already joined to each other.',
    },
    {
      name: 'Leave one edge out', cx: ['O(n²)', 'O(n)'],
      say: 'Try the edges from the last to the first. Leave one out and walk from node 1. If all nodes are still reached, this edge is the answer.',
      code: ['function findRedundantConnection(edges) {', '  const n = edges.length;', '  for (let skip = n - 1; skip >= 0; skip--) {', '    const adj = Array.from({ length: n + 1 }, () => []);', '    edges.forEach(([a, b], i) => {', '      if (i !== skip) { adj[a].push(b); adj[b].push(a); }', '    });', '    const seen = new Set([1]), stack = [1];', '    while (stack.length)', '      for (const v of adj[stack.pop()])', '        if (!seen.has(v)) { seen.add(v); stack.push(v); }', '    if (seen.size === n) return edges[skip];', '  }', '}'],
      slow: { steps: n => n * n, why: 'Each try builds the graph and walks over it again. When the circle stands early in the list, nearly every edge is tried.' },
      learn: 'We want the last edge of the circle in the list. Reading from the front should show when the circle closes.',
    },
  ],
  best: { name: 'Union-find', cx: ['O(n log n)', 'O(n)'], steps: n => n * Math.ceil(Math.log2(n)) },
  sizes: { of: 'edges', n: [10, 100, 1000] },
  see: () => [
    { ask: { q: 'This is example 3. The number on each edge is its place in the list. Which edges could we remove without cutting a node off?', right: 'Edges 1, 2, 3 and 5', wrong: ['Any one of the five', 'Only edge 5'], show: [list684('example 3', 5, S684, E684)] },
      note: 'They form the circle 1, 2, 4, 3. When one edge of a circle goes, the way round the other side is still there. Edge 4 is the only way to node 5, so it must stay. Of the four, edge 5 stands last.', panels: [net('the circle', S684, E684.map(([a, b], i) => [a, b, i === 3 ? '' : 'on', String(i + 1)]))] },
    { ask: { q: 'Now read the list from the front. Edges 1 and 2 are in. Edge 3 joins the nodes 2 and 4, and both have an edge already. What does it do?', right: 'It joins two groups', wrong: ['It closes a circle', 'It gives a second way from 2 to 4'], show: [list684('after two edges', 2, S684, E684)] },
      note: 'Before edge 3 there was no way from 2 to 4: the groups were 1, 2 and 3, 4. In union-find their roots differ, so we join them, as in 547 and 323. Edge 3 lies on the circle, but it does not close it: a later edge will.', panels: [list684('edge 3 joins the two pairs', 3, S684, E684, 'on')] },
    { note: 'After edge 4 all five nodes are in one group. These are the arrows of parent. The walk from 1 goes 1 → 2 → 4 → 5, and the walk from 3 goes 3 → 4 → 5. Nodes are numbered from 1, so place 0 of the array is not used.', panels: [forest('parent after four edges (green = root)', { 5: [0.5, 0.02], 4: [0.5, 0.45], 2: [0.25, 0.75], 3: [0.8, 0.9], 1: [0.02, 1] }, [0, 2, 4, 4, 5, 5]), A('parent (index = node)', ['–', 2, 4, 4, 5, 5], { cls: i => (i === 0 ? 'out' : i === 5 ? 'hit' : '') })] },
    { ask: { q: 'Edge 5 is [1, 3], and both walks end at root 5. What does this tell us about the edge?', right: 'Its ends had a way already, so it closes a circle', wrong: ['It leads to node 5, so it must stay', 'It joins the two groups of 1 and 3'] },
      note: 'The old way from 1 to 3 goes over 2 and 4. The new edge leads straight back, so the circle is closed. Two equal roots show this without searching for the way. We return [1, 3].', panels: [list684('edge 5 closes the circle', 5, S684, E684, 'bad')] },
    { ask: { q: 'The task wants the edge of the circle that stands last in the list. We return the first one that closes a circle. Why is it the same edge?', right: 'A circle closes only when its last edge is read', wrong: ['The extra edge always stands at the end of the list', 'All edges of a circle stand side by side in the list'] },
      note: 'Example 1: when we read edge 4, the other three edges of the circle are already in. Without them, 1 and 4 would not be joined. A tree with one more edge has only one circle, so we can stop here. We never read edge 5.', panels: [net('example 1: edge 4 closes the circle', { 1: [0.45, 0.1], 2: [0.95, 0.1], 3: [0.95, 0.9], 4: [0.45, 0.9], 5: [0.03, 0.1] }, [[1, 2, '', '1'], [2, 3, '', '2'], [3, 4, '', '3'], [1, 4, 'bad', '4']], { 5: 'out' })] },
  ],
  parts: [
    { name: 'Everyone alone', lines: [2, 2], what: 'Make n + 1 places, and let each node be its own root.', why: 'There are as many edges as nodes, and the nodes are numbered from 1 to n.' },
    { name: 'Find the root', lines: [3, 3], what: 'Follow parent to the root, and point the nodes on the way straight to it.', why: 'Equal roots mean that the two nodes are already joined.' },
    { name: 'Read in list order', lines: [4, 5], what: 'For each edge, find the roots of both ends.', why: 'The order matters: the last edge of the circle is the one that closes it.' },
    { name: 'Closed', lines: [6, 6], what: 'Equal roots: return this edge.', why: 'There was a way between its ends, so this edge can go and nobody is cut off.' },
    { name: 'Join', lines: [7, 7], what: 'Different roots: point one root to the other.', why: 'From now on, any second edge between these two groups will show equal roots.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'What do we need to know about the two ends?', wrong: ['const ra = parent[a], rb = parent[b];', 'const ra = a, rb = b;'], why: ['A parent may stand in the middle of a chain. Two joined nodes can have different parents, and the closing edge is missed.', 'The two ends of an edge always differ, so no edge is ever returned.'] },
      { line: 6, q: 'When is the edge the answer?', wrong: ['if (ra !== rb) return [a, b];', 'if (ra === a && rb === b) return [a, b];'], why: ['Different roots are the normal case: the edge joins two groups. This returns the first edge of the list.', 'Here both ends are roots, so they stand in two separate groups. This also returns the first edge.'] },
      { line: 7, q: 'How are the two groups joined?', wrong: ['parent[a] = b;'], why: ['Node a loses the arrow to its old group. The rest stays behind, and the closing edge later looks like a join.'] },
    ],
  },
  say: [
    'I add the edges in list order and keep the groups of joined nodes with union-find.',
    'If the two ends have different roots, the edge joins two groups, so it is needed.',
    'If the roots are equal, there was already a way between the ends. This edge closes the cycle, so I return it.',
    'All other edges of the cycle came before it, so it is the last one in the list. Time is O(n log n) at worst, and nearly O(n) in practice. Space is O(n).',
  ],
});

// 721: example 2. The nodes are accounts 0 to 3.
const S721 = { 0: [0.1, 0.1], 1: [0.55, 0.1], 2: [0.95, 0.1], 3: [0.32, 0.9] };
const own = (...xs) => L('owner: email → first account', xs);
const START721 = ['a1 → 0', 'a2 → 0', 'a3 → 1', 'a4 → 1', 'b1 → 2'];
DSA.lesson(721, {
  hand: {
    ask: 'Three accounts have the name John. Which output is right?',
    why: 'The first and the last account share js@m.co, so they are one John. The account with jb@m.co shares nothing, so it is another person.',
    wrong: [
      [[['John', 'j0@m.co', 'jb@m.co', 'jn@m.co', 'js@m.co'], ['Mary', 'mary@m.co']], 'This merges by name. Two people can both be called John. Only a shared email proves that it is one person.'],
      [[['John', 'jn@m.co', 'js@m.co'], ['John', 'jb@m.co'], ['Mary', 'mary@m.co'], ['John', 'j0@m.co', 'js@m.co']], 'Here nothing is merged. The email js@m.co stands in two accounts, so these two belong to one person.'],
    ],
  },
  ideas: [
    {
      name: 'Add to the first match', cx: ['O(n × N)', 'O(N)'],
      say: 'Keep a list of merged people. For each account, look for a person who has one of its emails. Add the emails there, or start a new person.',
      code: ['function accountsMerge(accounts) {', '  const people = [];', '  for (const [name, ...emails] of accounts) {', '    const match = people.find(p => emails.some(e => p.emails.has(e)));', '    if (match) emails.forEach(e => match.emails.add(e));', '    else people.push({ name, emails: new Set(emails) });', '  }', '  return people.map(p => [p.name, ...[...p.emails].sort()]);', '}'],
      fails: { d: { accounts: [['Ann', 'a1@m.co', 'a2@m.co'], ['Ann', 'a3@m.co', 'a4@m.co'], ['Bob', 'b1@m.co'], ['Ann', 'a4@m.co', 'a2@m.co']] }, why: 'The last account shares a2 with the first person and a4 with the second. So all three are one Ann. The code adds it only to the first match, and the second person stays separate.' },
      learn: 'A new account can join people that looked separate until now. So we need groups that can be joined later.',
    },
    {
      name: 'Compare every pair', cx: ['O(n × N)', 'O(N)'],
      say: 'Use union-find with the accounts as nodes. Compare every two accounts, and join them when they share an email. Then collect the emails of each group.',
      code: ['function accountsMerge(accounts) {', '  const parent = accounts.map((_, i) => i);', '  const find = x => (parent[x] === x ? x : (parent[x] = find(parent[x])));', '  const sets = accounts.map(acc => new Set(acc.slice(1)));', '  for (let i = 0; i < accounts.length; i++)', '    for (let j = 0; j < i; j++)', '      if ([...sets[i]].some(e => sets[j].has(e))) parent[find(i)] = find(j);', '  const groups = new Map();', '  accounts.forEach((acc, i) => {', '    const root = find(i);', '    if (!groups.has(root)) groups.set(root, new Set());', '    for (const e of sets[i]) groups.get(root).add(e);', '  });', '  return [...groups].map(([root, set]) => [accounts[root][0], ...[...set].sort()]);', '}'],
      slow: { steps: n => 9 * n * (n - 1) / 2, why: 'Every two accounts are compared, and for each pair up to 9 emails are looked up. With 1,000 accounts that is about half a million pairs, and most of them share nothing.' },
      learn: 'Do not ask two accounts what they share. Ask each email who had it before.',
    },
  ],
  best: { name: 'Union-find with a map', cx: ['O(N log N)', 'O(N)'], steps: n => n * 9 },
  sizes: { of: 'accounts', n: [10, 100, 1000] },
  see: () => {
    const rows = [['0', 'Ann', 'a1', 'a2'], ['1', 'Ann', 'a3', 'a4'], ['2', 'Bob', 'b1', ''], ['3', 'Ann', 'a4', 'a2']];
    const table = (label, cls = () => '') => G(label, rows.map((r, i) => r.slice(1).map((v, j) => ({ v, c: cls(i, j) }))), { rh: rows.map(r => r[0]), ch: ['name', '', ''] });
    return [
      { ask: { q: 'This is example 2, with short emails. We want union-find groups, one for each person. What should be the nodes?', right: 'The accounts, by their index', wrong: ['The names, because an account starts with one', 'The persons, one node for each'], show: [table('accounts')] },
        note: 'Each account is one node: 0, 1, 2 and 3. A name cannot be a node, because two different Anns would be the same node from the start. And the persons are what we want to find. An edge is an email that two accounts share: a4 and a2.', panels: [net('nodes = accounts, edges = shared emails', S721, [[1, 3, '', 'a4'], [0, 3, '', 'a2']])] },
      { ask: { q: 'We read the accounts from top to bottom. How can we notice a shared email without comparing two accounts?', right: 'Remember for each email who had it first', wrong: ['Sort the accounts by name, so equal names stand together', 'Count how often each email stands in the input'] },
        note: 'The map owner stores email → first account. Accounts 0, 1 and 2 are read, and each of their emails was new. So no join happened, and each account is still its own root.', panels: [own(...START721), A('parent (index = account)', [0, 1, 2, 3], { cls: () => 'hit' })] },
      { note: 'Account 3 has a4. The map already knows it: the owner is 1. So 3 and 1 are the same person, and we join their roots: 3 points to 1. The owner of a4 stays 1. One known account is enough to find the group.', panels: [table('a4 was seen before', (i, j) => ((i === 1 && j === 2) || (i === 3 && j === 1) ? 'on' : '')), A('parent (index = account)', [0, 1, 2, 1], { cls: (i, v) => (i === 3 ? 'on' : v === i ? 'hit' : '') })] },
      { ask: { q: 'The next email of account 3 is a2, and its owner is 0. But 3 already points to 1. What do we do?', right: 'Point root 1 to root 0', wrong: ['Point 3 to 0 in place of 1', 'Nothing, 3 has found its person'] },
        note: 'As in 547, we join the roots and not the nodes. find(3) is 1 and find(0) is 0, so 1 now points to 0. Account 1 comes along, although it shares no email with account 0. That is what the first idea could not do.', panels: [forest('3 → 1 → 0 (green = root)', { 0: [0.3, 0.02], 1: [0.3, 0.5], 3: [0.3, 1], 2: [0.85, 0.02] }, { 0: 0, 1: 0, 2: 2, 3: 1 }, { 1: 'on' }), A('parent (index = account)', [0, 0, 2, 1], { cls: (i, v) => (i === 1 ? 'on' : v === i ? 'hit' : '') })] },
      { ask: { q: 'Now we collect the emails. The map says a3 → 1. In whose list does a3 belong?', right: 'In the list of 0, the root of 1', wrong: ['In the list of 1, its owner', 'In the lists of 0 and 1'] },
        note: 'The owner was only the first account with that email. The person is the root of the owner. We walk over the map and not over the accounts, so a2 and a4 come only once. Then we sort, and take the name from the root account.', panels: [L('groups: root → emails', ['0 → a1, a2, a3, a4', '2 → b1'])] },
    ];
  },
  parts: [
    { name: 'Accounts are nodes', lines: [2, 3], what: 'Each account index starts as its own root. find gives the root of an account.', why: 'An index is always different, but a name is not.' },
    { name: 'Join by email', lines: [4, 10], what: 'A new email gets this account as owner. For a known email, join this account with the owner.', why: 'All accounts with the same email are joined with its first owner, so they end in one group.' },
    { name: 'Collect', lines: [11, 16], what: 'Go over the map, find the root of each owner, and add the email to the list of this root.', why: 'This starts after all joins, because a later account can still join two groups.' },
    { name: 'Name and sort', lines: [17, 17], what: 'For each root, put its name first and then the sorted emails.', why: 'All accounts of a group have the same name, so the root can give it.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'The email is known. How do we join the two accounts?', wrong: ['if (owner.has(email)) parent[i] = owner.get(email);', 'if (owner.has(email)) owner.set(email, i);'], why: ['A second shared email turns the arrow of account i away from the first group. Only one of the two groups stays joined.', 'This only changes the owner. No account is ever joined with another one.'] },
      { line: 12, q: 'Over what do we walk to collect the emails?', wrong: ['for (const [i, acc] of accounts.entries()) for (const email of acc.slice(1)) {'], why: ['An email that stands in two accounts is added twice. The map holds every email once.'] },
      { line: 13, q: 'To which group does this email belong?', wrong: ['const root = i;', 'const root = accounts[i][0];'], why: ['The owner may have been joined with another account. Its emails would then form a separate person.', 'This is a name, not an account number. In the last line accounts[root] finds no account, so the code stops with an error.'] },
    ],
  },
  say: [
    'The accounts are the nodes, and a shared email is an edge. One person is one connected group.',
    'I cannot use the name, because two people can have the same one.',
    'I keep a map from each email to the first account that had it. When an email comes again, I join the two accounts with union-find.',
    'Then I go over the map and add each email to the list of its root. I sort each list and put the name in front.',
    'With N emails, the sort costs O(N log N). The map and the groups need O(N) space.',
  ],
});

// 785: colours are written behind the node number.
const S785 = { 0: [0.05, 0.1], 1: [0.5, 0.1], 2: [0.5, 0.9], 3: [0.05, 0.9], 4: [0.95, 0.1], 5: [0.95, 0.9] };
const R785 = { 1: [0.5, 0.02], 2: [0.95, 0.4], 3: [0.78, 1], 4: [0.22, 1], 5: [0.05, 0.4] };
const E785 = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5]], O785 = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 1]];
const paint = (label, spots, edges, col, on = []) => net(label, spots, edges.map(([a, b]) => [a, b, on[0] === a && on[1] === b ? on[2] : '']),
  Object.fromEntries(Object.keys(col).map(k => [k, col[k] === 'A' ? 'sel' : 'hit'])), Object.fromEntries(Object.keys(col).map(k => [k, `${k}\u00a0${col[k]}`])));
DSA.lesson(785, {
  call: (f, d) => { const adj = Array.from({ length: d.n }, () => []); for (const [a, b] of d.e) { adj[a].push(b); adj[b].push(a); } return f(adj); },
  pic: d => [net('the graph', ring(upTo(d.n)), d.e)],
  hand: {
    preset: 2,
    ask: 'Can the nodes be split into two groups, so that every edge goes from one group to the other?',
    why: 'Go round the ring from 1 and change the group at each step. Then 1, 3 and 5 are in one group. But 5 and 1 share an edge, so no split works.',
    wrong: [[true, 'Did you put 1, 3, 5 on one side and 2, 4 on the other? The edge between 5 and 1 then has both ends in the same group.']],
  },
  ideas: [
    {
      name: 'Colour in number order', cx: ['O(V + E)', 'O(V)'],
      say: 'Give the nodes two colours, 0 and 1. Go from node 0 up. Each node takes the first colour that none of its neighbours has. If both are taken, return false.',
      code: ['function isBipartite(adj) {', '  const color = new Array(adj.length).fill(-1);', '  for (let u = 0; u < adj.length; u++) {', '    const taken = new Set(adj[u].map(v => color[v]));', '    if (!taken.has(0)) color[u] = 0;', '    else if (!taken.has(1)) color[u] = 1;', '    else return false;', '  }', '  return true;', '}'],
      fails: { d: { n: 4, e: [[0, 2], [2, 3], [3, 1]] }, why: 'The graph is the line 0, 2, 3, 1. Nodes 0 and 1 have no coloured neighbour yet, so both get 0. But they stand three steps apart, so they need different colours. Node 3 then finds both colours taken.' },
      learn: 'Do not choose a colour before a neighbour decides it. So follow the edges, not the numbers.',
    },
    {
      name: 'Walk from node 0', cx: ['O(V + E)', 'O(V)'],
      say: 'Colour node 0. Then walk along the edges. Each new neighbour gets the other colour, and a neighbour with the same colour means false.',
      code: ['function isBipartite(adj) {', '  const color = new Array(adj.length).fill(-1);', '  color[0] = 0;', '  const q = [0];', '  for (const u of q)', '    for (const v of adj[u]) {', '      if (color[v] === -1) { color[v] = 1 - color[u]; q.push(v); }', '      else if (color[v] === color[u]) return false;', '    }', '  return true;', '}'],
      fails: { d: { n: 6, e: [[1, 2], [2, 3], [3, 4], [4, 5], [5, 1]] }, why: 'Node 0 has no edge, so the walk ends at once. The ring with the clash is never visited, and the code says true.' },
      learn: 'A walk sees only one part of the graph. Every part needs its own start.',
    },
  ],
  best: { name: 'Two colours, every part', cx: ['O(V + E)', 'O(V)'] },
  see: () => [
    { ask: { q: 'The code writes 0 and 1. The pictures say A and B. Node 0 gets A. Which colours are possible for its neighbours 1 and 3?', right: 'Only B, for both', wrong: ['A or B, we must try both', 'B for one and A for the other'], show: [paint('node 0 has A', S785, E785, { 0: 'A' })] },
      note: 'An edge must have two different colours. So both neighbours of an A must be B. Nothing is chosen here. The first colour forces the next ones.', panels: [paint('1 and 3 are forced', S785, E785, { 0: 'A', 1: 'B', 3: 'B' })] },
    { ask: { q: 'Node 1 gave node 2 the colour A. Now the walk stands at 2 and looks at 3, which already has B. What should the code do?', right: 'Go on, this edge is fine', wrong: ['Return false, 3 was visited before', 'Change the colour of 3'] },
      note: 'This is a circle, but with four nodes. The two ways round meet at the edge 2–3, and its ends are A and B. So a coloured neighbour is no problem. Only an equal colour is.', panels: [paint('the edge 2–3 has two colours', S785, E785, { 0: 'A', 1: 'B', 2: 'A', 3: 'B' }, [2, 3, 'on'])] },
    { ask: { q: 'The queue is empty, but 4 and 5 have no colour yet. Which colour may node 4 get?', right: 'A or B, nothing decides it', wrong: ['Only B, because 4 comes after a B', 'Only A, because 4 is an even number'] },
      note: 'No edge leads from the first part to 4. So its colour cannot clash with anything there. The outer loop finds 4 without a colour and starts a new walk with A. Then 5 must be B.', panels: [paint('the second part has its own start', S785, E785, { 0: 'A', 1: 'B', 2: 'A', 3: 'B', 4: 'A', 5: 'B' })] },
    { ask: { q: 'Now a ring of five nodes. Node 1 gets A, and the colours go round on both sides. What will we find where the two sides meet?', right: 'An edge with the same colour twice', wrong: ['An edge with A and B, as before', 'A node that gets no colour'] },
      note: 'From 1 the walk colours 2 and 5 with B, then 3 and 4 with A. But 3 and 4 share an edge. Both colours were forced, so the code returns false. This happens on every circle with an odd number of nodes (an odd cycle).', panels: [paint('3 and 4 are both A', R785, O785, { 1: 'A', 2: 'B', 3: 'A', 4: 'A', 5: 'B' }, [3, 4, 'bad'])] },
    { ask: { q: 'Perhaps A was a bad start for node 1. What changes if we begin with B?', right: 'All colours flip, and 3–4 clashes again', wrong: ['The clash goes away', 'The clash moves to another edge, but one stays'] },
      note: 'The first colour is the only free choice in a part. The other choice is the same picture with A and B exchanged. So one try for each part is enough, and a clash is a proof that no split exists.', panels: [paint('the same clash with B first', R785, O785, { 1: 'B', 2: 'A', 3: 'B', 4: 'B', 5: 'A' }, [3, 4, 'bad'])] },
  ],
  parts: [
    { name: 'No colours yet', lines: [2, 2], what: 'Fill color with −1.', why: 'We need three states: no colour, 0 and 1. A yes or no for "visited" would not show a clash.' },
    { name: 'Start each part', lines: [3, 5], what: 'A node without a colour starts a new walk with colour 0.', why: 'Earlier walks did not reach it, so it lies in another part and its colour is free.' },
    { name: 'Take a node', lines: [6, 8], what: 'Take the next node from the queue and look at all its neighbours.', why: 'Its colour is known, so it can decide or check each neighbour.' },
    { name: 'Colour or compare', lines: [9, 10], what: 'A new neighbour gets the other colour and joins the queue. An equal colour returns false.', why: 'Every colour was forced, so an equal pair cannot be repaired.' },
    { name: 'Answer', lines: [14, 14], what: 'Return true when all parts are done.', why: 'Every edge was looked at, and none has two equal ends.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which nodes start a new walk?', wrong: ['if (s > 0) break; color[s] = 0;', 'color[s] = 0;'], why: ['Only the part of node 0 is checked. A triangle in another part is never seen.', 'A node that already has colour 1 is painted 0 again. Then it clashes with its own neighbours.'] },
      { line: 9, q: 'What happens to a neighbour without a colour?', wrong: ['if (color[v] === -1) { color[v] = 1 - color[s]; q.push(v); }', 'if (color[v] === -1) { color[v] = color[u]; q.push(v); }'], why: ['s is the start of the walk. Then all other nodes of this part get colour 1, even two that share an edge.', 'Both ends of the edge get the same colour. When v is handled, it finds this clash with u.'] },
      { line: 10, q: 'When is a split impossible?', wrong: ['else return false;', 'else if (color[v] !== color[u]) return false;'], why: ['Each edge is seen from both ends, so v always sees the coloured node it came from. One single edge would already give false.', 'Different colours are what we want on every edge.'] },
    ],
  },
  say: [
    'I colour the nodes with two colours, so that the ends of every edge differ.',
    'After the first node of a part, all other colours are forced. So there is nothing to try, I only follow the edges.',
    'A neighbour without a colour gets the opposite one. A neighbour with the same colour means that no split exists.',
    'The graph can have several parts, so each node without a colour starts a new walk. Time is O(V + E) and space is O(V).',
  ],
});

// 1631: example 1, heights and the lowest known effort beside them.
const H1631 = [[1, 2, 2], [3, 8, 2], [5, 3, 5]];
const land = (label, on = {}) => G(label, H1631.map((r, i) => r.map((v, j) => ({ v, c: on[`${i}${j}`] || '' }))));
const eff = (rows, on = {}) => G('effort (lowest known)', rows.map((r, i) => r.map((v, j) => ({ v, c: on[`${i}${j}`] || '' }))));
const X = '∞';
DSA.lesson(1631, {
  hand: {
    ask: 'You walk from the top left to the bottom right. What is the smallest effort?',
    why: 'Down and then right: 1, 3, 5, 3, 5. Every step has a difference of 2, so the effort is 2. No path does better.',
    wrong: [
      [8, 'This adds the differences 2 + 2 + 2 + 2. The effort is only the largest single one.'],
      [3, 'This takes the flat way 1, 2, 2, 2, 5. It starts well, but its last step has a difference of 3.'],
    ],
  },
  ideas: [
    {
      name: 'Only right and down', cx: ['O(R × C)', 'O(R × C)'],
      say: 'Fill a table row by row. A cell is reached from above or from the left. Take the way whose largest step is smaller.',
      code: ['function minimumEffortPath(h) {', '  const best = h.map(row => row.map(() => Infinity));', '  best[0][0] = 0;', '  for (let r = 0; r < h.length; r++)', '    for (let c = 0; c < h[0].length; c++) {', '      if (r > 0) best[r][c] = Math.min(best[r][c],', '        Math.max(best[r - 1][c], Math.abs(h[r][c] - h[r - 1][c])));', '      if (c > 0) best[r][c] = Math.min(best[r][c],', '        Math.max(best[r][c - 1], Math.abs(h[r][c] - h[r][c - 1])));', '    }', '  return best[h.length - 1][h[0].length - 1];', '}'],
      fails: { d: { heights: [[1, 3, 4], [1, 2, 5]] }, why: 'The best path is 1, 1, 2, 3, 4, 5. It goes down, right, up, right, down, and no step is larger than 1. The table never looks at a step up, so it finds only 2.' },
      learn: 'A path may turn in all four directions. So no fixed order of the cells is safe.',
    },
    {
      name: 'Repeat until no change', cx: ['O((R × C)²)', 'O(R × C)'],
      say: 'Use all four directions. Go over the whole grid again and again, until a full round changes nothing.',
      code: ['function minimumEffortPath(h) {', '  const R = h.length, C = h[0].length;', '  const best = h.map(row => row.map(() => Infinity));', '  best[0][0] = 0;', '  let changed = true;', '  while (changed) {', '    changed = false;', '    for (let r = 0; r < R; r++)', '      for (let c = 0; c < C; c++)', '        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {', '          const nr = r + dr, nc = c + dc;', '          if (nr < 0 || nc < 0 || nr >= R || nc >= C) continue;', '          const e = Math.max(best[r][c], Math.abs(h[nr][nc] - h[r][c]));', '          if (e < best[nr][nc]) { best[nr][nc] = e; changed = true; }', '        }', '  }', '  return best[R - 1][C - 1];', '}'],
      slow: { steps: n => n * n, why: 'Each round visits every cell, also those whose value is already final. When the best path goes left or up, one round moves it only one cell. So the number of rounds can grow with the number of cells.' },
      learn: 'We would save the rounds if we knew which cell is final already. Then we go on from that cell only.',
    },
  ],
  best: { name: 'Lowest effort first', cx: ['O(R × C × log(R × C))', 'O(R × C)'], steps: n => n * Math.ceil(Math.log2(n)) },
  sizes: { of: 'cells', n: [100, 1000, 10000] },
  see: () => [
    { ask: { q: 'The way along the top has the steps 1, 0, 0, 3. The way along the left has 2, 2, 2, 2. Which one has the lower effort?', right: 'The left way, its largest step is 2', wrong: ['The top way, its steps add up to only 4', 'The top way, three of its steps are smaller'], show: [land('heights', { '00': 'on', '01': 'sel', '02': 'sel', 12: 'sel', 22: 'on', 10: 'r2', 20: 'r2', 21: 'r2' })] },
      note: 'One large step decides the whole path. So when a path of effort e takes one more step, its new effort is the larger of e and that step. Small steps after a big one cost nothing more. And the effort never goes down again.', panels: [land('the better way', { '00': 'hit', 10: 'hit', 20: 'hit', 21: 'hit', 22: 'hit' })] },
    { ask: { q: 'From the start we can reach the 2 on the right with effort 1, and the 3 below with effort 2. For which of them can we be sure now, before we look at more cells?', right: 'Only for the 1', wrong: ['Only for the 2', 'For none of them yet'], show: [land('two cells are known', { '00': 'pre', '01': 'on', 10: 'on' }), eff([[0, 1, X], [2, X, X], [X, X, X]])] },
      note: 'Every other way out of the start goes through the cell with effort 2, and a path never gets cheaper. So nothing can beat the 1. That is the rule of Dijkstra: of all waiting cells, the one with the lowest effort is final. A min-heap gives us that cell.', panels: [land('the right cell is final', { '00': 'pre', '01': 'hit', 10: 'on' }), eff([[0, 1, X], [2, X, X], [X, X, X]], { '01': 'hit' }), L('heap: effort (row, col)', ['1 (0, 1)', '2 (1, 0)'])] },
    { ask: { q: 'We went on along the top, always from the lowest effort. Now the goal in the corner has got the effort 3. What is the next move?', right: 'Go on, a cell with effort 2 still waits', wrong: ['Return 3, the goal is reached', 'Go on from the goal, it is the newest cell'], show: [land('the top way is walked', { '00': 'pre', '01': 'pre', '02': 'pre', 12: 'pre', 22: 'on' }), eff([[0, 1, 1], [2, 6, 1], [X, X, 3]])] },
      note: 'The 3 is only the best way so far. From the cell with 2, a path with effort 2 may still reach the goal. So reaching the goal is not enough. We go on until the goal itself comes out of the heap.', panels: [eff([[0, 1, 1], [2, 6, 1], [X, X, 3]], { 10: 'on', 22: 'sel' }), L('heap: effort (row, col)', ['2 (1, 0)', '3 (2, 2)', '6 (1, 1)'])] },
    { note: 'From the 2 we go down the left side. Each step there is 2 again, and the larger of 2 and 2 is 2. So the effort stays 2 up to the goal. This is lower than 3, so the goal gets the new value and a second entry in the heap.', panels: [eff([[0, 1, 1], [2, 5, 1], [2, 2, 2]], { 10: 'pre', 20: 'pre', 21: 'pre', 22: 'on' }), L('heap: effort (row, col)', ['2 (2, 2)', '3 (2, 2)', '5 (1, 1)', '6 (1, 1)'])] },
    { ask: { q: 'The entry 2 (2, 2) comes out first, and we return 2. Why is it safe now?', right: 'Every entry left in the heap costs 2 or more', wrong: ['Every cell of the grid has come out of the heap', 'The goal has no other entry in the heap'] },
      note: 'A better path would have to go on from a waiting entry, and those start at 3. So 2 is final. The old entry 3 for the goal is still there, but we never need it. If such an old entry comes out during a longer run, the code skips it.', panels: [land('the answer is 2', { '00': 'hit', 10: 'hit', 20: 'hit', 21: 'hit', 22: 'hit' }), L('heap: effort (row, col)', ['3 (2, 2)', '5 (1, 1)', '6 (1, 1)'])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 6], what: 'Every effort is unknown, only the start has 0. It is the first entry in the min-heap.', why: 'The heap always gives the waiting entry with the lowest effort.' },
    { name: 'Take the lowest', lines: [7, 9], what: 'Take out the entry with the lowest effort. When it is the goal, return its effort.', why: 'All other entries cost at least as much, so no later path can be better.' },
    { name: 'Skip old entries', lines: [10, 10], what: 'Go on when the cell has a lower effort by now.', why: 'A cell can be in the heap more than once. Only its best entry counts.' },
    { name: 'Cost of one more step', lines: [11, 15], what: 'For each neighbour inside the grid, take the larger of e and the new step.', why: 'The effort of a path is its largest step.' },
    { name: 'Keep the better way', lines: [16, 19], what: 'When this is lower than the known effort, store it and push a new entry.', why: 'The first way to a cell need not be its best way.' },
    { name: 'End', lines: [22, 22], what: 'Return 0 after the loop.', why: 'The goal is always reached before, so this line only closes the function.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'Which entry must come out of the heap first?', wrong: ['const heap = new Heap((a, b) => b[0] - a[0]);'], why: ['This gives the highest effort first. The goal can then come out with a bad path before the good one is tried.'] },
      { line: 15, q: 'What does the path cost after this step?', wrong: ['const ne = e + step;', 'const ne = step;'], why: ['This adds the steps, as for the shortest way. Four steps of 2 would cost 8.', 'This forgets the path before. A large step at the start would be lost after the next small one.'] },
      { line: 16, q: 'When do we store the new effort?', wrong: ['if (effort[nr][nc] === Infinity) {'], why: ['Only the first way to a cell would count. In example 1 the goal keeps the 3 from the top way.'] },
    ],
  },
  say: [
    'The cost of a path is its largest step. So when I go one step on, the new cost is the maximum of the old cost and that step.',
    'This cost never goes down along a path. So the waiting cell with the lowest cost is final, and I can use Dijkstra with a min-heap.',
    'I return when the goal comes out of the heap, not when it is first reached. A better path may still wait.',
    'Each cell can enter the heap a few times, so the time is O(R × C × log(R × C)). The space is O(R × C).',
  ],
});
})();
