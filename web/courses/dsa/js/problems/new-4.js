// Problems added after the comparison with NeetCode 250: 310, 877, 895.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-4.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// "2, 3 and 5"
const list = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const minus = v => String(v).replace('-', '−');

// ---------- 310 ----------
// Steps from one node to every other node.
const reach = (n, edges, from) => { const dist = Array(n).fill(-1), q = [from]; dist[from] = 0; for (const u of q) for (const [a, b] of edges) { const v = a === u ? b : b === u ? a : -1; if (v >= 0 && dist[v] < 0) { dist[v] = dist[u] + 1; q.push(v); } } return dist; };
// Places for the drawing: the longest path runs from left to right, every branch end gets its own height.
const place = (n, edges) => {
  const far = dist => dist.indexOf(Math.max(...dist)), top = far(reach(n, edges, 0)), depth = reach(n, edges, top), deep = Math.max(1, ...depth), y = Array(n).fill(0); let ends = 0;
  const go = u => { const kids = edges.flatMap(([a, b]) => (a === u ? [b] : b === u ? [a] : [])).filter(v => depth[v] > depth[u]); if (!kids.length) { y[u] = ends++; return; } kids.forEach(go); y[u] = (y[kids[0]] + y[kids[kids.length - 1]]) / 2; };
  go(top);
  return y.map((v, i) => ({ x: n === 1 ? 0.5 : depth[i] / deep, y: ends < 2 ? 0.45 : v / (ends - 1) }));
};

DSA.problem({
  num: 310,
  full: {
    text: [
      'You get a tree with n nodes, numbered from 0 to n − 1. It comes as a list of edges, and no node is marked as the root.',
      ['A tree is connected and has no circle. An edge [a, b] joins a and b in both directions.', 'You may choose any node as the root. Think of the tree as hanging down from it.', 'The height is the number of edges on the longest way from the root down to a leaf.', 'Different roots can give different heights. Find the smallest height that is possible.', 'Return all nodes that give this smallest height when they are the root. Any order is fine.'],
      'A tree with one node has the height 0. n can be 20,000, so do not count on trying every root.',
    ],
    input: [['n', 'number', 'the number of nodes'], ['edges', 'number[][]', 'n − 1 pairs [a, b]; each one joins two nodes']],
    output: ['number[]', 'all roots with the smallest height, in any order'],
    limits: ['1 ≤ n ≤ 2 × 10⁴', 'edges.length = n − 1', '0 ≤ a, b < n and a ≠ b', 'The edges form one tree.'],
    fits: d => d.n >= 1 && d.n <= 2e4 && d.edges.length === d.n - 1 && d.edges.every(e => e.length === 2 && e[0] !== e[1] && e.every(x => Number.isInteger(x) && x >= 0 && x < d.n)) && reach(d.n, d.edges, 0).every(x => x >= 0),
    notes: [
      'From root 3, the longest ways go to 0, 2 and 5, with 2 edges each. So the height is 2. Every other root has a node that is at least 3 edges away.',
      'From root 1 the farthest node is 3, and from root 2 the farthest nodes are 0 and 4. That is 2 edges in both cases. The roots 0, 3 and 4 give the height 3.',
      'There is only one node, so it is the root. The height is 0, and nothing can be lower.',
    ],
  },
  ask: 'A tree is given as n nodes and a list of edges. Any node may be the root. Return all roots that make the tree as low as possible.',
  signals: ['A tree without a fixed root, given as edges, and a question about its best root or its middle.', 'A plain search from every node would repeat almost the same walk n times.'],
  hints: ['Compare a leaf with the one node it is joined to. Can the leaf ever be the better root when there are more than two nodes?', 'Take away all leaves at the same time. Every node that stays is now one step closer to its farthest node. So the best roots of the smaller tree are the best roots of the whole tree.', 'Count the neighbours of each node. Remove the nodes with one neighbour, layer by layer, while more than 2 nodes are left. The last one or two nodes are the answer.'],
  idea: 'Every way out of a leaf goes through its only neighbour. With more than two nodes, the neighbour is therefore the better root. So all leaves can go. The farthest node of any root is a leaf. When all leaves go at once, each height falls by exactly 1. The order of the roots stays the same, and we can repeat the step.',
  steps: ['If there is only one node, return it.', 'Store the neighbours of every node.', 'Collect all nodes with exactly one neighbour: the first layer of leaves.', 'While more than 2 nodes are left, remove the whole layer.', 'When a removed leaf leaves its neighbour with one neighbour, that node goes into the next layer.', 'Return the last layer. It holds the one or two nodes that are left.'],
  key: 'Peel the tree like an onion: remove all leaves at once, again and again, until one or two nodes are left.',
  recap: ['One node: it is the answer, because it has no leaf to start with.', 'Find the leaves: these are the nodes with one neighbour.', 'Remove the whole layer: a leaf is never better than its neighbour, and all heights fall by one.', 'Collect new leaves: a node joins the next layer when it has one neighbour left.', 'Stop at one or two nodes: they are the middle of the tree.'],
  cx: 'O(n) time: every node is removed at most once, and every edge is cut at most once. O(n) space: the sets of neighbours hold each edge twice.',
  traps: ['Removing one leaf at a time and stopping when two nodes are left. The run can end in the middle of a layer. A centre with three leaves then gives the centre and one leaf.', 'Forgetting n = 1. The only node has no neighbour, so it is not found as a leaf, and the answer is an empty list.', 'Peeling until one node is left. A tree can have two middle nodes. They are the only neighbours of each other, so the next round removes one and then crashes at the other.', 'Testing for "at most one neighbour" when new leaves are collected. The last middle node can fall from 1 neighbour to 0 in the same round. Then it is collected twice.', 'Adding new leaves to the list that the loop is walking over. The round then runs on to the very last node. That node has no neighbour to read, so the code crashes.'],
  follow: 'Another way: find the longest path of the tree. Search from any node to the farthest one, and from there to the farthest one again. The middle one or two nodes of this path are the answer. That is O(n) too. Peeling leaves is close to topological sort (207): there you remove nodes with no incoming arrow, here nodes with one neighbour.',
  fn: 'findMinHeightTrees',
  code: [
    'function findMinHeightTrees(n, edges) {',
    '  if (n === 1) return [0];                 // no edge, so no leaf',
    '  const near = Array.from({ length: n }, () => new Set());',
    '  for (const [a, b] of edges) { near[a].add(b); near[b].add(a); }',
    '  let leaves = [], left = n;',
    '  for (let i = 0; i < n; i++) if (near[i].size === 1) leaves.push(i);',
    '  while (left > 2) {',
    '    left -= leaves.length;                 // the whole layer goes',
    '    const next = [];',
    '    for (const leaf of leaves) {',
    '      const [inner] = near[leaf];          // its only neighbour',
    '      near[inner].delete(leaf);',
    '      if (near[inner].size === 1) next.push(inner);',
    '    }',
    '    leaves = next;',
    '  }',
    '  return leaves;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges),
  presets: [{ n: 7, edges: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [3, 6]] }, { n: 5, edges: [[0, 1], [1, 2], [2, 3], [1, 4]] }, { n: 1, edges: [] }],
  // Each new node joins an older one, half of the time the newest one, so that long and wide trees both come up. Then the numbers are mixed.
  gen: () => { const n = 1 + rnd(8), id = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5); return { n, edges: Array.from({ length: n - 1 }, (_, i) => { const e = [id[i + 1], id[Math.random() < 0.5 ? i : rnd(i + 1)]]; return Math.random() < 0.5 ? e : e.reverse(); }) }; },
  tests: [
    [{ n: 1, edges: [] }, [0]], [{ n: 2, edges: [[0, 1]] }, [0, 1]], [{ n: 3, edges: [[0, 1], [1, 2]] }, [1]], [{ n: 4, edges: [[0, 1], [0, 2], [0, 3]] }, [0]],
    [{ n: 4, edges: [[0, 1], [1, 2], [2, 3]] }, [1, 2]], [{ n: 5, edges: [[0, 1], [1, 2], [2, 3], [3, 4]] }, [2]], [{ n: 6, edges: [[3, 0], [3, 1], [3, 2], [3, 4], [5, 4]] }, [3, 4]],
  ],
  same: DSA.same.unordered,
  // Slow and independent: measure the height from every root and keep the smallest.
  brute: d => { const h = Array.from({ length: d.n }, (_, i) => Math.max(...reach(d.n, d.edges, i))), low = Math.min(...h); return h.flatMap((x, i) => (x === low ? [i] : [])); },
  run(d) {
    const { n, edges } = d, F = [], s = rec(F), pos = place(n, edges), near = Array.from({ length: n }, () => new Set()), gone = new Set();
    let leaves = [], next = [], left = n, counted = false;
    const graph = (label, cls) => GR(label, pos.map((p, i) => ({ id: i, v: i, x: p.x, y: p.y, c: cls(i) || '', lab: counted ? (gone.has(i) ? 'gone' : String(near[i].size)) : '' })), edges.map(([a, b]) => ({ a, b, c: gone.has(a) || gone.has(b) ? 'pre' : '' })));
    const show = (cur, inner) => [graph('tree (number under a node = neighbours it still has)', i => (i === cur ? 'bad' : i === inner ? 'on' : gone.has(i) ? 'out' : leaves.includes(i) ? 'sel' : next.includes(i) ? 'r2' : '')), L('leaves', leaves), L('next', next)];
    if (n === 1) { s(2, 'There is only one node. It is the root of the lowest tree, so return it.', [graph('tree', () => 'hit')], [['n', 1]], { end: true }); F.res = [0]; return F; }
    s(3, `The tree has ${n} nodes and no fixed root. Prepare an empty set of neighbours for each node.`, [graph('tree', () => '')], [['n', n]]);
    edges.forEach(([a, b]) => { near[a].add(b); near[b].add(a); }); counted = true;
    s(4, `Write every edge down at both of its ends. The number under a node says how many neighbours it has.`, show(), [['n', n], ['edges', edges.length]]);
    for (let i = 0; i < n; i++) if (near[i].size === 1) leaves.push(i);
    s(6, `${list(leaves)} have only one neighbour each. They are the leaves, and they form the first layer.`, show(), [['leaves', `[${leaves.join(', ')}]`], ['left', left]]);
    let round = 0;
    while (left > 2) {
      const was = left; round++; left -= leaves.length; next = [];
      s(8, `Round ${round}: ${was} nodes are more than 2, so the whole layer of ${leaves.length} goes. ${left === 1 ? 'Only 1 node' : `${left} nodes`} will be left.`, show(), [['left', left], ['leaves', `[${leaves.join(', ')}]`]]);
      for (const leaf of leaves) {
        const inner = [...near[leaf]][0]; near[inner].delete(leaf); const k = near[inner].size, vars = () => [['leaf', leaf], ['inner', inner], ['left', left], ['next', `[${next.join(', ')}]`]];
        const right = k === 1 ? 'It goes into the next layer' : k ? 'It stays, and it is not a leaf yet' : 'Nothing, it is already in next', wrong = k ? ['It goes into the next layer', 'It stays, and it is not a leaf yet', 'It is removed in this round too'].filter(x => x !== right).slice(-2) : ['It goes into next a second time', 'It is removed in this round too'];
        const ask = { ask: { q: `Leaf ${leaf} goes, and its neighbour ${inner} has ${plural(k, 'neighbour')} left. What happens to ${inner}?`, right, wrong } };
        if (k === 1) next.push(inner);
        gone.add(leaf);
        s(k === 1 ? 13 : 12, `Leaf ${leaf} goes. Its neighbour ${inner} ${k === 1 ? `has only one neighbour left now, so it is a leaf of the next layer` : k ? `still has ${k} neighbours, so it is not a leaf yet` : `has no neighbour left. It is in next already, and it is not added again`}.`, show(leaf, inner), vars(), ask);
      }
      leaves = next; next = [];
      s(15, `Round ${round} is done. The next layer is ${list(leaves)}. left = ${left}, so ${left > 2 ? 'another round follows' : 'the loop ends'}.`, show(), [['left', left], ['leaves', `[${leaves.join(', ')}]`]],
        left <= 2 ? { ask: { q: `left is ${left}. What does the loop do now?`, right: 'It stops', wrong: ['It removes this layer too', 'It looks for more leaves first'] } } : {});
    }
    const res = leaves, h = Math.max(...reach(n, edges, res[0]));
    s(17, `${n === 2 ? 'There are only 2 nodes, so the loop never ran. ' : ''}${res.length === 1 ? `Node ${res[0]} is the middle of the tree. As the root it gives` : `Nodes ${list(res)} are the middle of the tree. As the root, each of them gives`} the smallest height, ${h}.`, [graph('tree (green = the best roots)', i => (res.includes(i) ? 'hit' : gone.has(i) ? 'out' : '')), L('answer', res)], [['answer', `[${res.join(', ')}]`]], { end: true });
    F.res = res.slice(); return F;
  },
});

// ---------- 877 ----------
DSA.problem({
  num: 877,
  full: {
    text: [
      'Some piles of stones stand in a row. Two players take turns, and the first player begins.',
      ['In a turn, a player takes one whole pile from the left end or from the right end of the row.', 'The game ends when no pile is left. The score of a player is the number of stones that this player took.', 'Both players see the whole row, and both always make the move that is best for themselves.', 'Return the lead of the first player: the score of the first player minus the score of the second. It is 0 for a draw, and below 0 when the second player wins.'],
      'Careful: LeetCode 877 has the same game, but it wants another answer.',
      ['Answer: here it is the lead, a number. On LeetCode it is only true or false: does the first player win?', 'Piles: here any number of piles is allowed. On LeetCode the number is always even, and the total of all stones is odd.', 'Before you submit there, change the last line of your code: return whether the lead is above 0, not the lead itself.'],
    ],
    input: [['piles', 'number[]', 'the number of stones in each pile, from left to right']],
    output: ['number', 'the lead of the first player when both play their best (LeetCode 877 wants true or false: is it above 0?)'],
    limits: ['1 ≤ piles.length ≤ 500', '1 ≤ piles[i] ≤ 500'],
    fits: d => d.piles.length >= 1 && d.piles.length <= 500 && d.piles.every(x => Number.isInteger(x) && x >= 1 && x <= 500),
    notes: [
      'The first player takes the 2. Now 3, 9 and 1 are left, and the second player must take the 3 or the 1. Then the 9 is free for the first player. The scores are 2 + 9 = 11 and 3 + 1 = 4, so the lead is 7.',
      'The first player must begin with the 2 or the 3. In both cases the second player then takes the 7, and the first player gets the last pile. The scores are 2 + 3 = 5 and 7, so the lead is −2.',
      'The first player takes the only pile. The second player gets nothing.',
    ],
  },
  ask: 'Two players take turns. Each takes the first or the last pile of a row, and both play their best. By how many stones does the first player lead at the end? LeetCode 877 asks only if this lead is above 0.',
  signals: ['Two players with the same moves, and both play their best.', 'Moves are allowed only at the two ends, so what is left is always one unbroken part of the row.'],
  hints: ['Taking the larger end can be a mistake. What does your move leave for the other player?', 'After your move, the other player stands before a shorter row and has the same kind of choice. So one question is enough: how far can the player to move get ahead on this row?', 'Let a cell (i, j) hold this lead for the piles i to j. Taking an end pile gives its stones minus the lead in the cell for the rest. Keep the larger of the two.'],
  idea: 'Look at one part of the row, and at the player whose turn it is. This player takes an end pile. Then the other player has the turn on the rest, and gets the best lead there. That lead counts against us, so we subtract it. The better of the two moves is the value of the part. Nobody needs to know whose turn it is, because both players think in the same way.',
  steps: ['Make a table. Cell (i, j) is the lead of the player to move on the piles i to j.', 'Go through i from the last pile to the first.', 'Set cell (i, i) to the size of pile i: the player to move takes it.', 'For each j to the right of i, work out both moves: the taken pile minus the lead of the other player on the rest.', 'Store the larger of the two.', 'Return the cell for the whole row, top right. On LeetCode 877, return whether it is above 0.'],
  key: 'Store the lead of the player to move. Your lead is what you take, minus the best lead of the other player on the rest.',
  recap: ['One cell is one part of the row: it holds the lead of the player to move.', 'One pile left: the lead is the whole pile.', 'Two moves: take the left end or the right end, and subtract the lead on the rest.', 'Keep the larger one: the player to move chooses.', 'Fill from the last start to the first: then both shorter parts are ready.'],
  cx: 'O(n²) time: there is one cell for each pair of ends, and a cell reads only two others. O(n²) space: the table has n rows of n cells.',
  traps: ['Adding the lead on the rest instead of subtracting it. It is the lead of the other player. With plus signs, the result is always the total of all piles.', 'Always taking the larger end pile. In 3, 9, 1, 2 that takes the 3 and gives the 9 away. The first player then loses by 5 and does not win by 7.', 'Filling the rows from the top down. The row below is still empty, so the lead of the other player is read as 0.', 'Starting the diagonal with 0. Then the last pile of every game is worth nothing, and a single pile of 6 gives 0.', 'Using the LeetCode shortcut "the first player always wins" for any row. With 2, 7, 3 the first player loses by 2. The shortcut needs an even number of piles and an odd total.'],
  follow: 'In LeetCode 877 you can return true at once. The number of piles is even, so one end is an even place and the other end is an odd place. Always take the odd end, and the other player finds only even ends. So the first player can get all odd places, or in the same way all even places. The total is odd, so one of these two sums is larger. Problem 486 (Predict the Winner) allows any number of piles, and there you need the table. A draw counts as a win there, so test for 0 or more. A cell reads only the row below and its left neighbour, so one row is enough: O(n) space.',
  fn: 'stoneGame',
  code: [
    'function stoneGame(piles) {',
    '  const n = piles.length;            // dp[i][j] = lead of the player to move on piles i..j',
    '  const dp = Array.from({ length: n }, () => new Array(n).fill(0));',
    '  for (let i = n - 1; i >= 0; i--) {',
    '    dp[i][i] = piles[i];             // one pile: take it',
    '    for (let j = i + 1; j < n; j++) {',
    '      dp[i][j] = Math.max(piles[i] - dp[i + 1][j], piles[j] - dp[i][j - 1]);',
    '    }',
    '  }',
    '  // On LeetCode 877 write: return dp[0][n - 1] > 0;',
    '  return dp[0][n - 1];',
    '}',
  ],
  call: (f, d) => f(d.piles),
  presets: [{ piles: [3, 9, 1, 2] }, { piles: [2, 7, 3] }, { piles: [6] }],
  gen: () => ({ piles: R(1 + rnd(7), 1, 9) }),
  tests: [[{ piles: [7] }, 7], [{ piles: [5, 1] }, 4], [{ piles: [1, 5] }, 4], [{ piles: [4, 4] }, 0], [{ piles: [1, 2, 3] }, 2], [{ piles: [3, 2, 1] }, 2], [{ piles: [2, 7, 3] }, -2], [{ piles: [5, 1, 1, 5] }, 0], [{ piles: [2, 1, 3, 5] }, 3], [{ piles: [3, 9, 1, 2] }, 7]],
  // Slow and independent: play out every game with both scores. The player to move wants the most stones; no lead, no table.
  brute: d => {
    const play = row => { if (!row.length) return [0, 0]; const [t1, m1] = play(row.slice(1)), [t2, m2] = play(row.slice(0, -1)), a = [m1 + row[0], t1], b = [m2 + row[row.length - 1], t2]; return a[0] >= b[0] ? a : b; };
    const [first, second] = play(d.piles); return first - second;
  },
  run(d) {
    const p = d.piles, n = p.length, F = [], s = rec(F), dp = Array.from({ length: n }, () => new Array(n).fill(0)), done = {}, heads = p.map((v, i) => `${i}: ${v}`);
    const part = (i, j) => `[${p.slice(i, j + 1).join(', ')}]`;
    const show = (i, j, marks = {}) => [
      A('piles', p, { cls: x => (i < 0 ? '' : x === i || x === j ? 'on' : x > i && x < j ? 'sel' : 'out'), ptrs: i < 0 ? [] : i === j ? [{ n: 'i', i, c: 'p1' }] : [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] }),
      G('dp: lead of the player to move; row = first pile i, column = last pile j (· = not filled yet)', dp.map((r, a) => r.map((v, b) => ({ v: a > b ? '' : done[`${a},${b}`] ? minus(v) : '·', c: marks[`${a},${b}`] || (a > b ? 'out' : '') }))), { rh: heads, ch: heads }),
    ];
    s(3, `One cell for each part of the row. A cell will hold the lead of the player whose turn it is on that part. The answer for the whole row ${part(0, n - 1)} will stand ${n > 1 ? 'at the top right' : 'in the only cell'}.`, show(-1, -1), [['n', n]]);
    for (let i = n - 1; i >= 0; i--) {
      dp[i][i] = p[i]; done[`${i},${i}`] = 1;
      s(5, `Row ${i} starts with pile ${i} alone. The player to move takes its ${plural(p[i], 'stone')}, and the other player gets nothing. The lead is ${p[i]}.`, show(i, i, { [`${i},${i}`]: 'on' }), [['i', i], [`dp[${i}][${i}]`, p[i]]]);
      for (let j = i + 1; j < n; j++) {
        const a = dp[i + 1][j], b = dp[i][j - 1], x = p[i] - a, y = p[j] - b, key = `${i},${j}`, sum = (u, v) => `${u} − ${v < 0 ? `(${minus(v)})` : v}`; dp[i][j] = Math.max(x, y); done[key] = 1;
        const right = minus(dp[i][j]), wrong = [...new Set([minus(Math.min(x, y)), String(Math.max(p[i] + a, p[j] + b)), minus(dp[i][j] + 1), minus(dp[i][j] - 1)])].filter(v => v !== right).slice(0, 2);
        s(7, `${part(i, j)}: take the ${p[i]} on the left: ${sum(p[i], a)} = ${minus(x)}. Or take the ${p[j]} on the right: ${sum(p[j], b)} = ${minus(y)}. ${x === y ? `Both moves give ${right}` : `The ${x > y ? 'left' : 'right'} move is better, so store ${right}`}.`,
          show(i, j, { [key]: 'on', [`${i + 1},${j}`]: 'sel', [`${i},${j - 1}`]: 'sel' }), [['i', i], ['j', j], ['take left', minus(x)], ['take right', minus(y)], [`dp[${i}][${j}]`, right]],
          { ask: { q: `The row is ${part(i, j)}. The other player's best lead is ${minus(a)} after you take the left pile, and ${minus(b)} after you take the right one. What is your best lead?`, right, wrong } });
      }
    }
    const res = dp[0][n - 1];
    s(11, `The cell for the whole row holds ${minus(res)}. ${res > 0 ? `With best play, the first player wins by ${res}` : res < 0 ? `With best play, the first player loses by ${-res}` : 'With best play, the game is a draw'}.`, show(-1, -1, { [`0,${n - 1}`]: 'hit' }), [['answer', minus(res)]], { end: true });
    F.res = res; return F;
  },
});

// ---------- 895 ----------
const nth = c => (c === 1 ? 'first' : c === 2 ? 'second' : c === 3 ? 'third' : `${c}th`);

DSA.problem({
  num: 895,
  full: {
    text: [
      'Write a class FreqStack. It works like a stack, but pop does not always take the value on top. It takes the value that is inside most often.',
      ['push(val) puts one more copy of val on top.', 'pop() finds the value with the most copies inside. It removes the copy of this value that is nearest to the top, and returns the value.', 'If several values have the same highest number of copies, pop takes the one among them that has a copy nearest to the top.', 'Only copies that are inside now are counted. A removed copy does not count any more.'],
      'There can be many thousand calls, so neither push nor pop should walk over all values.',
    ],
    methods: [['FreqStack()', 'creates an empty stack'], ['push(val)', 'puts val on top; it returns nothing'], ['pop()', 'removes and returns the value with the most copies; in a tie, the one nearest to the top']],
    limits: ['0 ≤ val ≤ 10⁹', 'At most 2 × 10⁴ calls of push and pop are made.', 'pop is never called on an empty stack.'],
    fits: d => { let size = 0; return d.init.length === 0 && d.ops.length <= 2e4 && d.ops.every(([m, v]) => (m === 'push' ? (size++, Number.isInteger(v) && v >= 0 && v <= 1e9) : m === 'pop' && size-- > 0)); },
    notes: [
      '8 and 3 are inside twice, and 5 once. The last 3 is above the last 8, so 3 comes out, and then 8. Now 8, 3 and 5 are inside once each. The top is 5, and after it 3.',
      '1 is inside twice, so the first pop returns 1. Then 2 comes in again and is inside twice. The next pop returns 2. Now 1 and 2 are inside once each, and 2 is nearer to the top.',
      'All values are different, so each one is inside once. The tie rule always takes the top value, as in a usual stack.',
    ],
  },
  ask: 'Build a stack where pop returns the value that is inside most often. In a tie, it takes the value nearest to the top. Both calls should be fast.',
  signals: ['Each removal needs the most frequent value, and the counts change with every call.', 'A tie is decided by "the last one in", so the order of a stack must be kept.'],
  hints: ['When a value comes in, you can already say whether this is its first, second or third copy. Does this number ever change while the copy is inside?', 'Put all first copies in one stack, all second copies in another one, and so on. In which stack is the value that must leave next, and at which place?', 'Keep a count for each value, one stack for each count, and the highest count. Push to the stack of the new count. Pop from the highest stack, and go one lower when it is empty.'],
  idea: 'Give each copy a number when it comes in: is it the first, second or third copy of its value? Copies of one value leave in reverse order, so this number stays right. One stack holds all copies with the same number. The highest stack holds the values with the most copies, in the order in which they got there. Its top is the answer, also in a tie.',
  steps: ['Keep a map with the count of each value, a stack for each count, and the highest count.', 'On push, raise the count of the value by one. If it is a new highest count, open a new stack for it.', 'Put the value on the stack of its new count. Its older copies stay in the lower stacks.', 'On pop, take the top of the highest stack, and lower the count of this value by one.', 'If the highest stack is empty now, lower the highest count by one.'],
  key: 'Keep one stack for each count. Older copies stay in the lower stacks, and pop takes the top of the highest one.',
  recap: ['Count the copies: a map says how many copies of each value are inside.', 'Push: raise the count, and put the value on the stack with that number.', 'Leave older copies where they are: they are needed when the newer copy has gone.', 'Pop: take the top of the highest stack, which is also right in a tie.', 'Empty stack: go exactly one lower, because the popped value has a copy there.'],
  cx: 'O(1) time for each call: one look into the map and one step at the top of one stack. O(n) space for n copies: each copy stands in exactly one stack.',
  traps: ['Moving the value from the lower stack to the higher one. After the pop, its older copy is missing, and that copy still has its place in the order.', 'Forgetting to lower the count at pop. The next push of this value then goes into a stack that is too high.', 'Lowering the highest count at every pop. Other values may still be in that stack, and they must go first.', 'Breaking a tie by the first value found in the map. That is the value that came in first, but the task wants the one nearest to the top.', 'Searching the whole stack at each pop. It is right, but 10,000 pops over 10,000 values are 100 million steps.'],
  follow: 'A heap works too. Store the number of the copy and the time of the push with each copy, and let the largest pair out first. Then each call costs O(log n). LFU Cache (460) also keeps one list for each count. There a value has only one entry, so it really moves from list to list.',
  fn: 'FreqStack',
  code: [
    'class FreqStack {',
    '  constructor() {',
    '    this.count = new Map();     // value -> number of copies inside',
    '    this.stacks = [];           // stacks[c] = values that came in as copy number c',
    '    this.max = 0;               // highest count now',
    '  }',
    '  push(val) {',
    '    const c = (this.count.get(val) || 0) + 1;',
    '    this.count.set(val, c);',
    '    if (c > this.max) { this.max = c; this.stacks[c] = []; }',
    '    this.stacks[c].push(val);   // older copies stay in the lower stacks',
    '  }',
    '  pop() {',
    '    const val = this.stacks[this.max].pop();',
    '    this.count.set(val, this.max - 1);',
    '    if (this.stacks[this.max].length === 0) this.max--;',
    '    return val;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['push', 8], ['push', 3], ['push', 8], ['push', 3], ['push', 5], ['pop'], ['pop'], ['pop'], ['pop']] },
    { init: [], ops: [['push', 1], ['push', 1], ['push', 2], ['pop'], ['push', 2], ['pop'], ['pop']] },
    { init: [], ops: [['push', 7], ['push', 0], ['push', 4], ['pop'], ['pop']] },
  ],
  gen: () => { let size = 0; return { init: [], ops: Array.from({ length: 1 + rnd(12) }, () => { if (size && Math.random() < 0.4) { size--; return ['pop']; } size++; return ['push', 1 + rnd(3)]; }) }; },
  tests: [
    [{ init: [], ops: [['push', 5], ['pop']] }, [null, 5]],
    [{ init: [], ops: [['push', 1], ['push', 2], ['pop'], ['pop']] }, [null, null, 2, 1]],
    [{ init: [], ops: [['push', 4], ['push', 4], ['push', 6], ['pop'], ['pop'], ['pop']] }, [null, null, null, 4, 6, 4]],
    [{ init: [], ops: [['push', 1], ['push', 2], ['push', 1], ['push', 2], ['pop'], ['pop'], ['pop'], ['pop']] }, [null, null, null, null, 2, 1, 2, 1]],
    [{ init: [], ops: [['push', 7], ['push', 7], ['pop'], ['push', 7], ['push', 3], ['pop'], ['pop'], ['pop']] }, [null, null, 7, null, null, 7, 3, 7]],
    [{ init: [], ops: [['push', 9], ['push', 9], ['push', 9], ['push', 8], ['pop'], ['pop'], ['pop'], ['pop']] }, [null, null, null, null, 9, 9, 8, 9]],
  ],
  // Slow and independent: one plain array. Count everything again at each pop and search from the top.
  brute: d => { const a = []; return d.ops.map(([m, v]) => { if (m === 'push') { a.push(v); return null; } const n = x => a.filter(y => y === x).length, most = Math.max(...a.map(n)); let i = a.length - 1; while (n(a[i]) < most) i--; return a.splice(i, 1)[0]; }); },
  run(d) {
    const F = [], s = rec(F), count = new Map(), stacks = [], inside = [], res = [], log = []; let max = 0;
    const show = (c, k, cls, ghost) => {   // c, k: the cell to mark; ghost: a value that has just left stack c
      const rows = []; for (let r = Math.max(max, ghost === undefined ? 0 : c); r >= 1; r--) rows.push([r, stacks[r].concat(ghost !== undefined && r === c ? [ghost] : [])]);
      const wide = Math.max(1, ...rows.map(r => r[1].length));
      const cells = r => Array.from({ length: wide }, (_, i) => (i < r[1].length ? { v: r[1][i], c: r[0] === c && i === k ? cls : '' } : { v: '', c: 'none' }));
      return [A('inside, from bottom to top', inside.map(x => x[0])), G('one stack for each count (left = bottom, right = top)', rows.length ? rows.map(cells) : [[{ v: 'empty', c: '' }]], { rh: rows.length ? rows.map(r => `count ${r[0]}`) : ['–'] })].concat(log.length ? [L('returned', log)] : []);
    };
    s(5, 'Start with no counts and no stacks. The highest count is 0.', show(), [['max', 0]]);
    d.ops.forEach(([m, v], at) => {
      if (m === 'push') {
        const c = (count.get(v) || 0) + 1, fresh = c > max; count.set(v, c);
        if (fresh) { max = c; stacks[c] = []; }
        s(fresh ? 10 : 9, `Call ${at + 1}, push(${v}): this is the ${nth(c)} copy of ${v} inside. ${fresh ? `${c} is a new highest count, so open stack ${c}.` : `Stack ${c} is there already, and the highest count stays ${max}.`}`, show(), [['val', v], ['c', c], ['max', max]]);
        stacks[c].push(v); inside.push([v, c]); res.push(null);
        s(11, `Put ${v} on stack ${c}. ${c > 1 ? `The older ${c === 2 ? 'copy stays' : 'copies stay'} in ${c === 2 ? 'stack 1' : `the stacks 1 to ${c - 1}`}.` : 'It has no older copy inside.'} ${plural(inside.length, 'copy').replace('copys', 'copies')} inside now.`, show(c, stacks[c].length - 1, 'on'), [['val', v], ['c', c], ['max', max]],
          c > 1 ? { ask: { q: `The ${nth(c)} copy of ${v} comes in. What happens to stack ${c - 1}?`, right: `Nothing, it keeps its copy of ${v}`, wrong: [`Its copy of ${v} moves up to stack ${c}`, `It gets one more copy of ${v}`] } } : {});
        return;
      }
      const c = max, val = stacks[c].pop(), ties = stacks[c].length, other = [...new Set(stacks.slice(1).flat())].filter(x => x !== val);
      let i = inside.length - 1; while (inside[i][0] !== val) i--; inside.splice(i, 1); count.set(val, c - 1); res.push(val); log.push(val);
      s(15, `Call ${at + 1}, pop: the top of stack ${c} is ${val}. ${ties ? `${plural(ties, 'more value')} in this stack ${ties > 1 ? 'have' : 'has'} the same count, but ${val} came later. ` : ''}Its count falls to ${c - 1}.`, show(c, stacks[c].length, 'bad', val), [['val', val], ['count of val', c - 1], ['max', max]],
        other.length ? { ask: { q: `pop is called, and the highest count is ${c}. Which value comes out?`, right: String(val), wrong: other.slice(0, 2).map(String) } } : {});
      const empty = !stacks[c].length; if (empty) max--;
      s(16, empty ? `Stack ${c} is empty now, so the highest count falls to ${max}. ${max ? `Stack ${max} cannot be empty: it holds an older copy of ${val}.` : 'Nothing is left inside.'}` : `Stack ${c} still holds ${plural(stacks[c].length, 'value')}, so the highest count stays ${c}.`, show(), [['val', val], ['max', max]]);
    });
    const out = res.filter(x => x !== null);
    s(d.ops[d.ops.length - 1][0] === 'pop' ? 17 : 11, `All calls are done. ${out.length ? `The pops returned ${list(out)}.` : 'There was no pop, so nothing was returned.'}`, show(), [['calls', d.ops.length], ['max', max]], { end: true });
    F.res = res; return F;
  },
});
})();
