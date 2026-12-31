// New problems, part 11: the first problem of four strategies. Each one shows its method alone.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js dsa --file js/problems/new-11.js
(() => {
const rnd = n => Math.floor(Math.random() * n);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Wrong answers for a Predict question: all different, and none equal to the right one.
const others = (right, list) => [...new Set(list.map(String))].filter(x => x !== String(right)).slice(0, 2);

// ---------- 733 ----------
DSA.problem({
  num: 733,
  full: {
    text: [
      'You get a picture as a grid of numbers. Each number is the colour of one cell. You also get a start cell (row sr, column sc) and a new colour. Fill the region of the start cell with the new colour, like the paint bucket in a drawing program.',
      ['Two cells touch when they stand side by side: left, right, up or down. Touching at a corner does not count.', 'The old colour is the colour of the start cell before the fill.', 'The start cell belongs to the region. A cell with the old colour that touches a cell of the region belongs to it too.', 'Every cell of the region gets the new colour. All other cells stay as they are, also cells of the same colour that you cannot reach.', 'The new colour may be equal to the old one. Then nothing changes.'],
      'Return the grid after the fill. You may change the given grid.',
    ],
    input: [['grid', 'number[][]', 'the picture, one inner array per row; each number is a colour'], ['sr', 'number', 'the row of the start cell, counted from 0'], ['sc', 'number', 'the column of the start cell, counted from 0'], ['color', 'number', 'the new colour']],
    output: ['number[][]', 'the grid after the fill'],
    limits: ['1 ≤ number of rows, number of columns ≤ 50', '0 ≤ grid[r][c], color < 65536', '0 ≤ sr < number of rows', '0 ≤ sc < number of columns'],
    fits: d => {
      const g = d.grid, col = v => Number.isInteger(v) && v >= 0 && v < 65536;
      return g.length >= 1 && g.length <= 50 && g[0].length >= 1 && g[0].length <= 50 && g.every(r => r.length === g[0].length && r.every(col)) && col(d.color) && d.sr >= 0 && d.sr < g.length && d.sc >= 0 && d.sc < g[0].length;
    },
    notes: [
      'The start cell (1, 1) has the colour 1. Five more cells with a 1 are joined to it, so these six cells become 2. The 1 at the top right and the 1 at the bottom left touch the region only at a corner, so they stay.',
      'The three cells with a 1 are joined, so they become 2. The other cells had the colour 2 before.',
      'The start cell has the colour 1 already, and the new colour is 1 too. Nothing changes.',
    ],
  },
  ask: 'A grid holds colours. Start at one cell and give a new colour to every cell that is joined to it, side by side, through cells of the same old colour. Return the grid.',
  signals: ['A grid where neighbour cells with the same value belong together.', 'You start at one cell and need everything that can be reached from it.'],
  hints: ['After you paint the start cell, which cells can be next?', 'Each new cell of the region has neighbours of its own. You need a place to keep the cells whose neighbours you have not looked at yet.', 'Remember the old colour. Paint the start cell and put it on a stack. Take a cell off, paint each neighbour that has the old colour, and put it on the stack too. Stop when the stack is empty.'],
  idea: 'Each cell is a node, and its neighbours are the cells side by side with it. The walk looks at all neighbours of every cell it paints, so no cell of the region is missed. It steps only onto cells with the old colour, so it never leaves the region. A painted cell no longer has the old colour. So the paint is also the mark: no cell is put on the stack twice.',
  steps: ['Remember the old colour of the start cell.', 'If the old colour is the new colour, return the grid at once.', 'Paint the start cell and put it on a stack.', 'While the stack is not empty, take a cell off and look at its 4 neighbours.', 'Skip a neighbour that is outside the grid or does not have the old colour.', 'Paint any other neighbour and put it on the stack at once.', 'Return the grid.'],
  key: 'Paint a cell, then do the same for every neighbour that still has the old colour.',
  recap: ['Remember the old colour: it tells you which cells belong to the region.', 'Old and new colour are equal: stop, there is nothing to do.', 'Paint the start and put it on a stack: its neighbours are not checked yet.', 'Take a cell, paint its neighbours with the old colour: they go on the stack too.', 'The stack is empty: the whole region is painted.'],
  cx: 'O(rows × columns) time: each cell goes on the stack at most once and looks at 4 neighbours. O(rows × columns) space: in a large region, many cells can wait on the stack.',
  traps: ['No test for equal colours. The paint then marks nothing: on [[1, 1]] with the new colour 1, the two cells put each other on the stack forever.', 'Painting every neighbour that does not have the new colour yet. On [[1, 0]] with the new colour 2, the 0 is painted too.', 'Reading the old colour after the start cell is painted. Old and new are then equal, and only the start cell changes.', 'No test for the edge of the grid. Row −1 does not exist, so reading a cell in it crashes.'],
  follow: 'Can you write it with recursion? Yes: paint the cell, then call the function for each neighbour. It is shorter, but every cell opens one more call. In Node, a 100 × 100 grid of one colour ends with "Maximum call stack size exceeded".',
  fn: 'floodFill',
  code: [
    'function floodFill(grid, sr, sc, color) {',
    '  const old = grid[sr][sc];',
    '  if (old === color) return grid;             // nothing to do',
    '  grid[sr][sc] = color;',
    '  const stack = [[sr, sc]];                   // painted, neighbours not checked yet',
    '  while (stack.length) {',
    '    const [r, c] = stack.pop();',
    '    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {',
    '      if (a < 0 || b < 0 || a >= grid.length || b >= grid[0].length) continue;',
    '      if (grid[a][b] !== old) continue;       // another colour, or painted before',
    '      grid[a][b] = color;                     // the paint is the mark',
    '      stack.push([a, b]);',
    '    }',
    '  }',
    '  return grid;',
    '}',
  ],
  call: (f, d) => f(d.grid, d.sr, d.sc, d.color),
  presets: [{ grid: [[1, 1, 0, 1], [0, 1, 1, 3], [1, 0, 1, 1]], sr: 1, sc: 1, color: 2 }, { grid: [[1, 2, 2], [1, 1, 2]], sr: 0, sc: 0, color: 2 }, { grid: [[0, 0, 0], [0, 1, 1]], sr: 1, sc: 1, color: 1 }],
  gen: () => {
    const rows = 1 + rnd(4), cols = 1 + rnd(5), grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (Math.random() < 0.6 ? 1 : pick([0, 2, 3]))));
    return { grid, sr: rnd(rows), sc: rnd(cols), color: rnd(4) };
  },
  tests: [
    [{ grid: [[1, 1, 0, 1], [0, 1, 1, 3], [1, 0, 1, 1]], sr: 1, sc: 1, color: 2 }, [[2, 2, 0, 1], [0, 2, 2, 3], [1, 0, 2, 2]]],
    [{ grid: [[7]], sr: 0, sc: 0, color: 0 }, [[0]]],
    [{ grid: [[1, 1]], sr: 0, sc: 0, color: 1 }, [[1, 1]]],
    [{ grid: [[1, 0, 1]], sr: 0, sc: 2, color: 5 }, [[1, 0, 5]]],
    [{ grid: [[0, 3], [3, 0]], sr: 0, sc: 0, color: 3 }, [[3, 3], [3, 0]]],
    [{ grid: [[1, 1, 1], [1, 0, 1], [1, 1, 1]], sr: 2, sc: 1, color: 4 }, [[4, 4, 4], [4, 0, 4], [4, 4, 4]]],
  ],
  // Independent: no stack. Go over the whole grid again and again, and let the region grow until nothing changes.
  brute: d => {
    const g = d.grid, old = g[d.sr][d.sc], inside = g.map((row, r) => row.map((_, c) => r === d.sr && c === d.sc)), is = (r, c) => !!(inside[r] && inside[r][c]);
    for (let changed = true; changed;) {
      changed = false;
      g.forEach((row, r) => row.forEach((v, c) => { if (v === old && !inside[r][c] && (is(r - 1, c) || is(r + 1, c) || is(r, c - 1) || is(r, c + 1))) { inside[r][c] = true; changed = true; } }));
    }
    return g.map((row, r) => row.map((v, c) => (inside[r][c] ? d.color : v)));
  },
  run(d) {
    const g = d.grid.map(row => row.slice()), F = [], s = rec(F), { sr, sc, color } = d, old = g[sr][sc], name = ([r, c]) => `(${r}, ${c})`, stack = [], done = new Set();
    let cur = null, asks = 0;
    const waits = (r, c) => stack.some(x => x[0] === r && x[1] === c);
    const show = () => [
      G('grid', g.map((row, r) => row.map((v, c) => ({ v, c: cur && cur[0] === r && cur[1] === c ? 'on' : waits(r, c) ? 'sel' : done.has(`${r},${c}`) ? 'hit' : '' }))), { rh: g.map((_, r) => r), ch: g[0].map((_, c) => c) }),
      L('stack', stack.map(name), 'stack')];
    const vars = () => [['old', old], ['color', color]].concat(cur ? [['cell', name(cur)]] : []);
    s(2, `The start cell ${name([sr, sc])} has the colour ${old}. So we look for joined cells with a ${old}. The new colour is ${color}.`, show(), vars());
    if (old === color) { s(3, `The old and the new colour are both ${old}. There is nothing to paint, so return the grid as it is.`, show(), vars(), { end: true }); F.res = g; return F; }
    g[sr][sc] = color; stack.push([sr, sc]);
    s(5, `Paint the start cell with ${color}. Put it on the stack, because its neighbours are not checked yet.`, show(), vars());
    while (stack.length) {
      cur = stack.pop();
      const [r, c] = cur;
      s(7, `Take ${name(cur)} from the top of the stack. Now look at the cells below, above, right and left of it.`, show(), vars());
      const fresh = [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < g.length && b < g[0].length && g[a][b] === old), n = fresh.length;
      const ask = asks++ < 5 ? { ask: { q: `We stand on ${name(cur)}. Which of its neighbours do we paint now?`, right: n ? fresh.map(name).join(' and ') : 'None of them', wrong: n ? ['None of them', 'Every neighbour inside the grid'].slice(0, n === 4 ? 1 : 2) : ['Every neighbour inside the grid', 'Only the one we came from'] } } : {};
      if (!n) s(10, `No neighbour of ${name(cur)} inside the grid has the old colour ${old}. So nothing new goes on the stack.`, show(), vars(), ask);
      fresh.forEach(([a, b], i) => {
        g[a][b] = color; stack.push([a, b]);
        s(12, `${name([a, b])} has the old colour ${old}. Paint it with ${color} and put it on the stack.`, show(), vars(), i ? {} : ask);
      });
      done.add(`${r},${c}`);
    }
    cur = null;
    s(15, `The stack is empty, so no painted cell has an unchecked neighbour. The region is complete: ${plural(done.size, 'cell')} changed from ${old} to ${color}.`, show(), vars(), { end: true });
    F.res = g; return F;
  },
});

// ---------- 344 ----------
DSA.problem({
  num: 344,
  full: {
    text: [
      'You get a string as an array of characters called s. Turn the order around: the last character comes first, and the first one comes last.',
      ['Change the array s itself. The caller looks at s after your function has run.', 'Return nothing. The examples show how s looks at the end.', 'Use O(1) extra space, so do not build a second array.'],
    ],
    input: [['s', 'string[]', 'the characters, one per place']],
    output: ['string[]', 's after your function has changed it'],
    limits: ['1 ≤ s.length ≤ 10⁵', 'Each s[i] is one printable ASCII character: a letter, a digit, a space or a sign.'],
    fits: d => d.s.length >= 1 && d.s.length <= 1e5 && d.s.every(c => typeof c === 'string' && /^[ -~]$/.test(c)),
    notes: [
      'Read "smart" from the end and you get "trams". The a stands in the middle, so it keeps its place.',
      'Four characters have no middle one, so every character moves. "draw" becomes "ward".',
      'One character is the same from both sides, so nothing changes.',
    ],
  },
  ask: 'Reverse an array of characters. Change the array itself and use only O(1) extra space.',
  signals: ['The first item belongs to the place of the last item, and the last item to the place of the first.', 'The array must be changed in place.'],
  hints: ['Which character must stand at the first place at the end? And where does the first character go?', 'These two trade places. Then the same is true for the second character and the second last one.', 'Put one pointer at each end. Swap the two characters and move both pointers one step inwards. Stop when the pointers meet or pass each other.'],
  idea: 'The first character goes to the last place, and the last one goes to the first place. So one swap settles both ends. What is left between them is the same task on a shorter row. When at most one character is left, it is already in its place.',
  steps: ['Set l to the first index and r to the last index.', 'While l is smaller than r, swap the characters at l and r.', 'Move l one step to the right and r one step to the left.', 'Stop when l and r meet or pass each other. Nothing is returned.'],
  key: 'Swap the two ends, step inwards, and stop in the middle.',
  recap: ['One pointer at each end: these two characters trade places.', 'After a swap, both step inwards: the two outer places are finished.', 'The pointers meet or pass each other: stop, or you swap everything back.'],
  cx: 'O(n) time: n characters need n / 2 swaps, rounded down. O(1) space: only two indexes are kept.',
  traps: ['Letting l run to the end of the array. Every pair is then swapped twice, and the row looks as it did before.', 'Two plain lines: s[l] = s[r], then s[r] = s[l]. The first line has overwritten s[l], so ["a", "b"] becomes ["b", "b"].', 'Starting r at s.length. The last index is s.length − 1, so the first swap brings undefined into the array.', 'Building a new reversed array and storing it in s. The caller still holds the old array, and that one did not change.'],
  follow: 'Can you reverse only a part of the row, for example from index 2 to index 5? Yes: start l at 2 and r at 5. The loop stays the same.',
  fn: 'reverseString',
  code: [
    'function reverseString(s) {',
    '  let l = 0, r = s.length - 1;',
    '  while (l < r) {',
    '    [s[l], s[r]] = [s[r], s[l]];   // both ends are finished now',
    '    l++; r--;',
    '  }',
    '}',
  ],
  call: (f, d) => { f(d.s); return d.s; },
  presets: [{ s: ['s', 'm', 'a', 'r', 't'] }, { s: ['d', 'r', 'a', 'w'] }, { s: ['k'] }],
  gen: () => ({ s: Array.from({ length: 1 + rnd(8) }, () => pick([...'abcdeXY7'])) }),
  tests: [[{ s: ['s', 'm', 'a', 'r', 't'] }, ['t', 'r', 'a', 'm', 's']], [{ s: ['k'] }, ['k']], [{ s: ['a', 'b'] }, ['b', 'a']], [{ s: ['a', 'b', 'c'] }, ['c', 'b', 'a']], [{ s: ['N', 'o', ' ', '1'] }, ['1', ' ', 'o', 'N']]],
  // Independent: a new list, each character is put in front of the ones before it.
  brute: d => d.s.reduce((out, c) => [c, ...out], []),
  run(d) {
    const a = d.s.slice(), n = a.length, F = [], s = rec(F), lit = c => (c === ' ' ? '␣' : c); let l = 0, r = n - 1, asks = 0;
    const show = end => [A('s', a.map(lit), { cls: i => (end || i < l || i > r ? 'hit' : i === l || i === r ? 'on' : ''), ptrs: [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }].filter(p => p.i >= 0 && p.i < n) })];
    const vars = () => [['l', l], ['r', r]];
    const over = () => (l === r ? `l and r are both ${l}. One character is left, and it is in its place already.` : `l = ${l} is larger than r = ${r}. The pointers have passed each other, so no character is left.`);
    s(2, n === 1 ? 'There is only one character, so l and r both start at index 0.' : `l starts at index 0, on "${lit(a[0])}". r starts at the last index ${r}, on "${lit(a[r])}".`, show(), vars());
    while (l < r) {
      s(3, `l = ${l} is smaller than r = ${r}, so two characters wait for a swap.`, show(), vars());
      const x = lit(a[l]), y = lit(a[r]), right = `"${y}", from index ${r}`;
      const ask = asks++ < 3 ? { ask: { q: `l = ${l} and r = ${r}. Which character must stand at index ${l} at the end?`, right, wrong: others(right, [`"${x}", it stays there`, `"${lit(a[l + 1])}", from index ${l + 1}`]) } } : {};
      [a[l], a[r]] = [a[r], a[l]];
      s(4, `Swap "${x}" and "${y}". Now "${y}" stands at index ${l} and "${x}" at index ${r}. Both places are finished.`, show(), vars(), ask);
      l++; r--;
      s(5, `Both pointers step inwards: l = ${l} and r = ${r}.`, show(), vars());
    }
    s(3, `${over()} The loop ends, and s is reversed.`, show(true), vars(), Object.assign({ end: true }, n > 1 ? { ask: { q: `Now l = ${l} and r = ${r}. What happens next?`, right: 'The loop ends', wrong: ['One more swap', 'The pointers go back to the ends'] } } : {}));
    F.res = a; return F;
  },
});

// ---------- 203 ----------
DSA.problem({
  num: 203,
  full: {
    text: [
      'You get head, the first node of a linked list, and a number val. Every node holds a value (val) and a link to the node after it (next). The next of the last node is null.',
      ['Remove every node whose value is equal to val.', 'The nodes that stay keep their order.', 'The first node may be removed too. Then the list has a new first node.', 'The list may be empty. Then head is null.'],
      'Return the first node of the list that is left. If no node is left, return null.',
    ],
    input: [['head', 'ListNode or null', 'the first node of the list; the examples show the values in order'], ['val', 'number', 'the value to remove']],
    output: ['ListNode or null', 'the first node of the list that is left; an empty list is written as []'],
    limits: ['0 ≤ number of nodes ≤ 10⁴', '1 ≤ value of a node ≤ 50', '0 ≤ val ≤ 50'],
    fits: d => d.head.length <= 1e4 && d.head.every(v => Number.isInteger(v) && v >= 1 && v <= 50) && Number.isInteger(d.val) && d.val >= 0 && d.val <= 50,
    notes: [
      'Three nodes hold a 7. Two of them stand at the front, so the list now starts with 3.',
      'Both nodes with a 4 go. One of them was the last node, so the list now ends with 2.',
      'Every node holds a 5, so no node is left. The answer is null, written as [].',
    ],
  },
  ask: 'Remove every node with a given value from a linked list. The first node may go too. Return the first node of the list that is left.',
  signals: ['Nodes must be taken out of a linked list.', 'The first node may be one of them, so the list can get a new first node.'],
  hints: ['To take a node out, a link must change. In which node does this link stand?', 'It stands in the node before. Only the first node has no node before it. Can you give it one?', 'Put a node of your own in front and start on it. Look at the next node. If it must go, link past it and stay where you are. Otherwise step onto it.'],
  idea: 'A node is taken out by the node in front of it. The dummy stands in front of the first node, so every real node can be taken out in the same way. prev always stands on the last node that surely stays, and we check only the node after it. Each round removes that node or keeps it, so every node is checked once.',
  steps: ['Put a dummy node in front of the list. Set prev to the dummy.', 'While there is a node after prev, look at its value.', 'If it must go, link prev to the node behind it. prev stays where it is.', 'Otherwise move prev onto it.', 'Return dummy.next.'],
  key: 'Stand on the last safe node, and look at the next one before you step onto it.',
  recap: ['Put a dummy in front: now the first node is like all others.', 'Next node must go: link past it, and wait.', 'Next node stays: step onto it.', 'At the end: the list starts after the dummy.'],
  cx: 'O(n) time: each node is checked once. O(1) space: one extra node and one pointer.',
  traps: ['Moving prev after a removal. Take the 7s out of 7 → 7 → 3: prev steps onto the second 7, which is then never checked. The result is 7 → 3.', 'Returning head. If the first node was removed, head still leads to it, and it is back in the answer.', 'Looping while prev is not null. At the end there is no next node, so reading its value crashes.'],
  follow: 'Can you do it without a dummy? Yes: first move head forward while it holds val. Then remove from the rest in the same way. That is two loops, and the empty list needs care.',
  fn: 'removeElements',
  code: [
    'function removeElements(head, val) {',
    '  const dummy = { val: 0, next: head };',
    '  let prev = dummy;                  // the last node that surely stays',
    '  while (prev.next) {',
    '    if (prev.next.val === val) {',
    '      prev.next = prev.next.next;    // take it out, prev waits',
    '    } else {',
    '      prev = prev.next;              // keep it, step on',
    '    }',
    '  }',
    '  return dummy.next;                 // the old head may be gone',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.head), d.val)),
  presets: [{ head: [7, 7, 3, 7, 5], val: 7 }, { head: [1, 4, 2, 4], val: 4 }, { head: [5, 5], val: 5 }],
  gen: () => ({ head: R(rnd(8), 1, 4), val: 1 + rnd(4) }),
  tests: [[{ head: [7, 7, 3, 7, 5], val: 7 }, [3, 5]], [{ head: [], val: 1 }, []], [{ head: [1], val: 1 }, []], [{ head: [1], val: 2 }, [1]], [{ head: [1, 4, 2, 4], val: 4 }, [1, 2]], [{ head: [5, 5], val: 5 }, []], [{ head: [2, 3, 3, 2], val: 3 }, [2, 2]]],
  brute: d => d.head.filter(v => v !== d.val),
  run(d) {
    const list = ['D', ...d.head], F = [], s = rec(F), val = d.val, removed = []; let p = 0, asks = 0;
    // The list as it is now. Nodes up to prev surely stay.
    const show = (look, end) => [CH('list (D = dummy)', list, list.map((_, i) => (i + 1 < list.length ? i + 1 : -1)), { cls: i => (end ? (i ? 'hit' : '') : i <= p ? 'pre' : look && i === p + 1 ? 'on' : ''), ptrs: end ? [] : [{ n: 'prev', i: p, c: 'p1' }] })].concat(removed.length ? [L('removed', removed)] : []);
    const vars = () => [['val', val], ['prev', list[p]], ['prev.next', p + 1 < list.length ? list[p + 1] : 'null']];
    const here = () => (p ? `node ${list[p]}` : 'the dummy');
    s(3, `Put a dummy D in front of the list. prev starts on it. We remove every ${val}.`, show(), vars());
    while (p + 1 < list.length) {
      const v = list[p + 1], k = d.head.length - (list.length - p - 2);
      s(5, `Look at the node after prev. In the input it was node number ${k}. It holds ${v}. Is that equal to val = ${val}?`, show(true), vars());
      const ask = asks++ < 4 ? { ask: { q: `prev stands on ${here()}. The next node holds ${v}, and val is ${val}. What happens?`, right: v === val ? 'The node goes, prev waits' : 'prev steps onto the node', wrong: v === val ? ['The node goes, prev steps on', 'prev steps onto the node'] : ['The node goes, prev waits', 'The node stays, prev waits'] } } : {};
      if (v === val) {
        list.splice(p + 1, 1); removed.push(v);
        s(6, `${v} is equal to val, so ${here()} now links past node number ${k}. prev waits${p + 1 < list.length ? ', because the new next node is not checked yet' : '. No node is left after it'}.`, show(), vars(), ask);
      } else { p++; s(8, `${v} is not ${val}, so node number ${k} stays. prev steps onto it.`, show(), vars(), ask); }
    }
    const res = list.slice(1);
    s(11, `There is no node after prev, so the loop ends. Return dummy.next: ${res.length ? res.join(' → ') : 'null, because no node is left'}.`, show(false, true), vars(), { end: true });
    F.res = res; return F;
  },
});

// ---------- 701 ----------
// For `fits` and `same`: every value lies between the limits that the nodes above it set.
const inorder = lv => { const out = [], go = t => { if (t) { go(t.left); out.push(t.val); go(t.right); } }; go(DSA.tree.from(lv)); return out; };
const isBST = lv => inorder(lv).every((v, i, a) => !i || a[i - 1] < v);
// A search tree as a level list, made by adding the values one after the other.
const grow = vals => {
  let root = null;
  for (const val of vals) { const n = { val, left: null, right: null }; if (!root) { root = n; continue; } let p = root; for (;;) { const side = val < p.val ? 'left' : 'right'; if (!p[side]) { p[side] = n; break; } p = p[side]; } }
  return DSA.tree.to(root);
};
DSA.problem({
  num: 701,
  full: {
    text: [
      'You get the root of a binary search tree and a number val. In a binary search tree, all values on the left of a node are smaller than the node, and all values on its right are larger. This is true at every node.',
      ['Add one node with the value val, so that the tree is still a binary search tree.', 'All old values must still be in the tree.', 'val is not in the tree yet.', 'The tree may be empty. Then the new node is the whole tree.', 'More than one tree can be right. Return any of them. The examples show one.'],
      'Return the root of the tree after the insert.',
    ],
    input: [['root', 'TreeNode or null', 'The root node. Every node has val, left and right. The examples write a tree level by level, with null for a missing child. Nulls at the end are left out.'], ['val', 'number', 'the value to add']],
    output: ['TreeNode', 'the root of the tree with the new node in it'],
    limits: ['0 ≤ number of nodes ≤ 10⁴', '−10⁸ ≤ value of a node, val ≤ 10⁸', 'All values are different, and val is not in the tree.', 'The tree is a valid binary search tree.'],
    fits: d => { const v = inorder(d.lv), ok = x => Number.isInteger(x) && Math.abs(x) <= 1e8; return v.length === d.lv.filter(x => x !== null).length && v.length <= 10000 && v.every(ok) && ok(d.val) && isBST(d.lv) && !v.includes(d.val); },
    notes: [
      '5 is smaller than 8, larger than 4 and smaller than 6. As the left child of 6 it keeps all three rules.',
      '7 is larger than 5 and smaller than 9, so it may stand on the left of 9. The 12 does not matter for it.',
      'The tree is empty, so the new node 4 is the whole tree.',
    ],
  },
  ask: 'Add a new value to a binary search tree, so that it is still a binary search tree. The value is not in the tree yet. Return the root.',
  signals: ['The tree is a binary search tree: smaller values are on the left, larger ones on the right.', 'One value must be added, and any valid tree is accepted.'],
  hints: ['Imagine that you search for the new value. Where does this search end?', 'It ends at an empty place, because the value is not there. A search that comes by later will take the same path. So the new node may stand in this place.', 'Go left if the value is smaller, and right if it is larger. At the empty place, return a new node. Every node above stores what the call for its child returns.'],
  idea: 'At each node, one comparison tells the only side where the value may stand. The walk goes on until that side is empty. The new node fits there, because it was compared with every node above it. No old node moves, so the order of the others stays right. The parent must store the new node, so each call returns the root of its part.',
  steps: ['If the place is empty, return a new node with the value.', 'If the value is smaller than the node, call the function for the left child and store the result as the left child.', 'If it is larger, do the same on the right.', 'Return the node itself.'],
  key: 'Search for the value, and put the new node where the search falls out of the tree.',
  recap: ['Value is smaller: go left. Value is larger: go right.', 'Empty place: return a new node.', 'On the way back: every parent stores what its child returned.'],
  cx: 'O(h) time: one step per level in a tree of height h. O(h) space: one open call per level. In a balanced tree h is about log n, in a chain it is n.',
  traps: ['Calling the function for a child without storing the result. Add 2 to 5 with the left child 3: a new node is made, but no parent links to it.', 'Forgetting to return the node at the end. The call then gives undefined, and the parent stores that as its child.', 'Taking the first empty place level by level. The value may then stand on the wrong side of a node above it.'],
  follow: 'Can you do it without recursion? Yes: walk down with a loop and keep the parent. At the empty place, link the new node to this parent. That needs O(1) space. It also works for a very long chain. In Node, the recursive code fails on a chain of 10,000 nodes, because too many calls are open.',
  fn: 'insertIntoBST',
  code: [
    'function insertIntoBST(root, val) {',
    '  if (!root) return { val, left: null, right: null };   // the empty place: the new node',
    '  if (val < root.val) root.left = insertIntoBST(root.left, val);',
    '  else root.right = insertIntoBST(root.right, val);',
    '  return root;                                          // the parent stores this',
    '}',
  ],
  call: (f, d) => DSA.tree.to(f(DSA.tree.from(d.lv), d.val)),
  presets: [{ lv: [8, 4, 12, 2, 6], val: 5 }, { lv: [5, null, 9, null, 12], val: 7 }, { lv: [], val: 4 }],
  gen: () => { const vals = [...new Set(R(1 + rnd(9), 1, 20))], val = vals.pop(); return { lv: grow(vals), val }; },
  tests: [[{ lv: [8, 4, 12, 2, 6], val: 5 }, [8, 4, 12, 2, 6, null, null, null, null, 5]], [{ lv: [], val: 4 }, [4]], [{ lv: [2], val: 1 }, [2, 1]], [{ lv: [2], val: 3 }, [2, null, 3]], [{ lv: [5, null, 9, null, 12], val: 7 }, [5, null, 9, 7, 12]], [{ lv: [5, 3], val: 2 }, [5, 3, null, 2]]],
  // Any search tree with exactly the right values is a right answer.
  same: (got, want) => { if (!Array.isArray(got)) return false; const v = inorder(got), w = inorder(want); return v.length === got.filter(x => x !== null).length && isBST(got) && JSON.stringify(v) === JSON.stringify(w); },
  // Independent: no walk by comparing. In sorted order the new value has a neighbour on each side, and one of them has the free place.
  brute: d => {
    const root = DSA.tree.from(d.lv), all = [], go = t => { if (t) { all.push(t); go(t.left); go(t.right); } }, n = { val: d.val, left: null, right: null }; go(root);
    if (!root) return [d.val];
    all.sort((x, y) => x.val - y.val);
    const after = all.find(t => t.val > d.val), before = all.filter(t => t.val < d.val).pop();
    if (before && !before.right) before.right = n; else after.left = n;
    return DSA.tree.to(root);
  },
  run(d) {
    const F = [], s = rec(F), val = d.val, root = DSA.tree.from(d.lv), path = [], out = new Set(); let node = root, cur = null, asks = 0;
    const under = t => { if (t) { out.add(t.val); under(t.left); under(t.right); } };
    const show = () => [TR('search tree', buildTree(DSA.tree.to(root)), i => { const v = buildTree(DSA.tree.to(root)).nodes[i].v; return v === cur ? 'on' : v === val ? 'hit' : path.some(p => p.val === v) ? 'sel' : out.has(v) ? 'out' : ''; }, i => (buildTree(DSA.tree.to(root)).nodes[i].v === cur ? 'root' : ''))];
    const vars = () => [['val', val], ['root', cur === null ? 'null' : cur]];
    if (!root) { s(2, `The tree is empty, so this is the empty place. Return a new node ${val}. It is the whole tree.`, [TR('search tree', buildTree([val]), () => 'hit', () => '')], vars(), { end: true }); F.res = [val]; return F; }
    cur = root.val;
    s(2, `The first call stands at the root ${cur}, so this place is not empty. We look for the place of ${val}.`, show(), vars());
    while (node) {
      const left = val < node.val, next = left ? node.left : node.right, side = left ? 'left' : 'right';
      under(left ? node.right : node.left); cur = node.val; path.push(node);
      s(left ? 3 : 4, `${val} is ${left ? 'smaller' : 'larger'} than ${cur}, so it must stand on the ${side}. ${next ? `Call the function for the ${side} child ${next.val}. Node ${cur} waits for its result.` : `There is no ${side} child. Call the function for this empty place.`}`, show(), vars(), asks++ < 3 ? { ask: { q: `The call stands at node ${cur}. Where must ${val} go?`, right: left ? 'To the left' : 'To the right', wrong: [left ? 'To the right' : 'To the left', 'To the side with fewer nodes'] } } : {});
      node = next;
    }
    const parent = path[path.length - 1], pl = val < parent.val, word = pl ? 'left' : 'right'; cur = null;
    const deep = path.length - 1;
    s(2, `The place is empty, so root is null here. Make a new node ${val} and return it. No node links to it yet.`, show().concat([L('new node, not linked yet', [val])]), vars());
    for (let k = deep; k >= 0; k--) {
      const p = path[k], last = k === deep, side = val < p.val ? 'left' : 'right', c = p[side] && p[side].val;
      if (last) p[side] = { val, left: null, right: null };
      cur = p.val; path.length = k;
      const tail = k ? `Return ${cur} to its parent.` : `Return the root ${cur}: the tree is complete.`;
      s(5, last ? `Node ${cur} stores the new node ${val} as its ${side} child. Now ${val} is in the tree. ${tail}` : `Node ${cur} gets its ${side} child ${c} back and stores it again. This link does not change. ${tail}`, show(), vars(),
        Object.assign({}, k ? {} : { end: true }, last ? { ask: { q: `The call for the empty place returned the new node ${val}. What must node ${parent.val} do?`, right: `Store it as its ${word} child`, wrong: ['Nothing, it is in the tree already', 'Give its own place to the new node'] } } : {}));
    }
    F.res = DSA.tree.to(root); return F;
  },
});
})();
