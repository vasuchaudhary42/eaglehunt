// Full lessons for js/problems/new-11.js: the first problem of four strategies. Format: section 3d of the dsa-course skill.
(() => {
const mark = m => i => Object.keys(m).find(c => m[c].includes(i)) || '';
// A grid with row and column numbers. c: { class: ['r,c', ...] }.
const grid = (label, rows, c = {}) => G(label, rows.map((row, i) => row.map((v, j) => ({ v, c: mark(c)(`${i},${j}`) }))), { rh: rows.map((_, i) => i), ch: rows[0].map((_, j) => j) });
// A row of characters with the pointers l and r.
const row = (label, text, m = {}, l, r) => A(label, [...text], { cls: mark(m), ptrs: l === undefined ? [] : [{ n: 'l', i: l, c: 'p1' }, { n: 'r', i: r, c: 'p2' }] });
// A list. next: where each node points, left out when it is a plain list. at: the node under prev.
const list = (label, vals, m = {}, at, next) => CH(label, vals, next || vals.map((_, i) => (i + 1 < vals.length ? i + 1 : -1)), { cls: mark(m), ptrs: at === undefined ? [] : [{ n: 'prev', i: at, c: 'p1' }] });
// A tree from its level list. The classes and labels name the nodes by their value.
const tree = (label, lv, m = {}) => { const t = buildTree(lv); return TR(label, t, i => mark(m)(t.nodes[i].v), () => ''); };

// ---------- 733 ----------
DSA.lesson(733, {
  hand: {
    ask: 'Start at row 1, column 1, and fill with the colour 2. What does the grid look like?',
    why: 'The start cell has the colour 1. From there you reach five more cells with a 1, going only left, right, up or down. These six cells become 2.',
    wrong: [
      [[[2, 2, 0, 2], [0, 2, 2, 3], [2, 0, 2, 2]], 'This paints every 1 in the grid. The 1 at the top right and the 1 at the bottom left touch the region only at a corner.'],
      [[[1, 2, 0, 1], [0, 2, 2, 3], [1, 0, 1, 1]], 'This paints only the start cell and its neighbours. But the neighbours have neighbours with the old colour too.'],
      [[[1, 1, 0, 1], [0, 2, 1, 3], [1, 0, 1, 1]], 'This paints the start cell only. The whole region must change.'],
    ],
  },
  ideas: [
    {
      name: 'Four straight lines', cx: ['O(rows + columns)', 'O(1)'],
      say: 'Paint the start cell. Then go up, down, left and right from it. Paint each cell on the way, and stop at the first cell with another colour.',
      code: ['function floodFill(grid, sr, sc, color) {', '  const old = grid[sr][sc];', '  grid[sr][sc] = color;', '  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {', '    let r = sr + dr, c = sc + dc;', '    while (r >= 0 && c >= 0 && r < grid.length && c < grid[0].length && grid[r][c] === old) {', '      grid[r][c] = color;', '      r += dr; c += dc;', '    }', '  }', '  return grid;', '}'],
      fails: { d: { grid: [[1, 1, 0, 1], [0, 1, 1, 3], [1, 0, 1, 1]], sr: 1, sc: 1, color: 2 }, why: 'The region turns a corner at (1, 2) and goes down. No straight line from the start comes to (2, 2), (2, 3) or (0, 0).' },
      learn: 'A region can turn at every cell. So every painted cell must look at its own four neighbours.',
    },
  ],
  best: { name: 'Walk from cell to cell', cx: ['O(rows × columns)', 'O(rows × columns)'] },
  see: () => {
    const a = [[1, 1, 0, 1], [0, 2, 1, 3], [1, 0, 1, 1]], b = [[1, 2, 0, 1], [0, 2, 2, 3], [1, 0, 1, 1]], c = [[1, 2, 0, 1], [0, 2, 2, 3], [1, 0, 2, 1]], e = [[1, 2, 0, 1], [0, 2, 2, 3], [1, 0, 2, 2]], z = [[2, 2, 0, 1], [0, 2, 2, 3], [1, 0, 2, 2]];
    return [
      { note: 'Paint the start cell (1, 1). Then look at its four neighbours. The cells above and right of it have the old colour 1, so they belong to the region. The other two hold a 0.', panels: [grid('the start cell is painted', a, { on: ['1,1'], sel: ['0,1', '1,2'] })] },
      { ask: { q: 'We paint these two neighbours. What must happen with (1, 2) after that?', right: 'We look at its own neighbours', wrong: ['Nothing, a painted cell is finished', 'We only go on to the right from it'] },
        note: 'The cell below (1, 2) has the old colour too. Here the region turns a corner. The straight lines missed exactly this.', panels: [grid('we stand on (1, 2)', b, { on: ['1,2'], sel: ['2,2'], hit: ['1,1'] })] },
      { ask: { q: 'We paint (2, 2). But we have not looked at the neighbours of (0, 1) yet. How do we remember that?', right: 'It waits in a list', wrong: ['Its colour shows it', 'The start cell leads us there again'] },
        note: 'Finished and waiting cells have the same colour, so the colour cannot tell. We use a stack: a pile where you always take the top one. Each painted cell goes on it, until we look at its neighbours.', panels: [grid('two cells wait', c, { sel: ['0,1', '2,2'], hit: ['1,1', '1,2'] }), L('stack', ['(0, 1)', '(2, 2)'], 'stack')] },
      { ask: { q: 'We take (2, 2) from the stack. The cell above it is (1, 2), where we came from. Why do we not go back there?', right: 'It no longer has the old colour', wrong: ['The code remembers the direction', 'A stack never takes the same cell twice'] },
        note: 'We only step onto cells with the old colour. So the paint is also a mark, and each cell goes on the stack once. Here only (2, 3) on the right is new.', panels: [grid('we stand on (2, 2)', e, { on: ['2,2'], sel: ['0,1', '2,3'], hit: ['1,1', '1,2'] }), L('stack', ['(0, 1)', '(2, 3)'], 'stack')] },
      { ask: { q: 'In the end the stack is empty. The 1 at (0, 3) was not painted. What is the reason?', right: 'No painted cell stands side by side with it', wrong: ['The stack was empty too early', 'It is too far away from the start cell'] },
        note: 'Its neighbours hold a 0 and a 3, so no way leads there. An empty stack means: we looked at the neighbours of every painted cell. So nothing is missing.', panels: [grid('the region is complete', z, { hit: ['0,0', '0,1', '1,1', '1,2', '2,2', '2,3'], out: ['0,3', '2,0'] }), L('stack', [], 'stack')] },
      { ask: { q: 'A new grid: two cells, both 1. The new colour is 1 too. We paint the left cell and go to the right one. What does the right cell see on its left?', right: 'A cell with the old colour', wrong: ['A cell that is marked', 'The edge of the grid'], show: [grid('old colour 1, new colour 1', [[1, 1]], { on: ['0,1'] })] },
        note: 'When both colours are equal, the paint is no mark. The two cells would put each other on the stack forever. But there is nothing to do anyway, so we test this first and return.', panels: [grid('test this before you paint', [[1, 1]])] },
    ];
  },
  parts: [
    { name: 'Old colour', lines: [2, 3], what: 'Remember the colour of the start cell. If it is the new colour already, return.', why: 'After the first paint, the grid itself does not show the old colour of the start cell any more.' },
    { name: 'Start', lines: [4, 5], what: 'Paint the start cell and put it on the stack.', why: 'Paint and stack always go together. So every cell on the stack is painted.' },
    { name: 'Take a cell', lines: [6, 7], what: 'As long as cells wait, take the top one.', why: 'The order does not matter here, because every waiting cell gets its turn.' },
    { name: 'Which neighbours?', lines: [8, 10], what: 'Look at the four neighbours. Skip those outside the grid and those without the old colour.', why: 'The edge test comes first, because a row outside the grid cannot be read.' },
    { name: 'Paint and wait', lines: [11, 12], what: 'Paint the neighbour and put it on the stack.', why: 'It is marked at once, so no other cell can put it there again.' },
    { name: 'Answer', lines: [15, 15], what: 'Return the grid.', why: 'We painted the given grid itself, so no copy is needed.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'When is there nothing to do?', wrong: ['if (old === 0) return grid;'], why: ['0 is a colour like all others and can be filled. And equal colours are not caught, so the loop never ends.'] },
      { line: 10, q: 'Which neighbours do we skip?', wrong: ['if (grid[a][b] === color) continue;', 'if (grid[a][b] !== grid[r][c]) continue;'], why: ['Only cells with the new colour are skipped. So we also paint cells with a third colour and leave the region.', 'The cell (r, c) is painted already. So its neighbours with the old colour look different, and we skip them.'] },
      { line: 11, q: 'The neighbour (a, b) belongs to the region. What do we paint?', wrong: ['grid[r][c] = color;'], why: ['This paints the cell we stand on, not the neighbour. The last cell of a path has no new neighbour, so it keeps the old colour.'] },
    ],
  },
  say: [
    'I read the grid as a graph: each cell is a node, and its neighbours are the cells side by side with it.',
    'I start at the given cell and walk to every joined cell with the old colour.',
    'I paint a cell when I put it on the stack. The paint is also my mark, so no cell waits twice.',
    'If the new colour is the old one, the paint marks nothing. So I return at once in that case.',
    'Each cell goes on the stack at most once. That is O(rows × columns) time and space.',
  ],
});

// ---------- 344 ----------
DSA.lesson(344, {
  hand: {
    ask: 'Turn the order of these characters around. What does the row look like?',
    why: 'Read from the end: t, r, a, m, s. The a is in the middle and keeps its place.',
    wrong: [
      [['t', 'm', 'a', 'r', 's'], 'Here only the first and the last character changed places. The m and the r must do the same.'],
      [['t', 's', 'r', 'm', 'a'], 'This is sorted from z to a. The task asks for the same row, read from the end.'],
    ],
  },
  ideas: [
    {
      name: 'Build a second row', cx: ['O(n)', 'O(n)'],
      say: 'Read s from the end and collect the characters in a new array. Then copy them back into s.',
      code: ['function reverseString(s) {', '  const out = [];', '  for (let i = s.length - 1; i >= 0; i--) out.push(s[i]);', '  for (let i = 0; i < s.length; i++) s[i] = out[i];', '}'],
      extra: 'It is right, but the second array needs as much memory as s. The task allows only O(1).',
      learn: 'The character at index i goes to index n − 1 − i. The one that stands there goes to index i.',
    },
    {
      name: 'Swap at every index', cx: ['O(n)', 'O(1)'],
      say: 'These two trade places, so no second array is needed. Go over all indexes and swap each character with its partner.',
      code: ['function reverseString(s) {', '  const n = s.length;', '  for (let i = 0; i < n; i++) {', '    [s[i], s[n - 1 - i]] = [s[n - 1 - i], s[i]];', '  }', '}'],
      fails: { d: { s: ['s', 'm', 'a', 'r', 't'] }, why: 'Index 0 swaps with index 4. Later index 4 swaps with index 0, and both are back where they were. So the word does not change at all.' },
      learn: 'One swap settles two places. So we must stop in the middle.',
    },
  ],
  best: { name: 'Two pointers inwards', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { ask: { q: 'We swap the first and the last character. How many characters are then in their final place?', right: '2', wrong: ['1', '0, later swaps can move them again'], show: [row('before the swap', 'smart', { on: [0, 4] }, 0, 4)] },
      note: 'The t belongs at the front and the s at the end. Both are there now. So we never touch these two places again.', panels: [row('one swap, two finished places', 'tmars', { hit: [0, 4] })] },
    { ask: { q: 'What is left to do now?', right: 'The same task on the row m, a, r', wrong: ['Check all five characters again', 'Swap the t with the m'] },
      note: 'Both pointers step inwards. l stands on m and r on r. They are the two ends of a shorter row, so the same step works again.', panels: [row('the row between the finished places', 'tmars', { hit: [0, 4], on: [1, 3] }, 1, 3)] },
    { ask: { q: 'We swap m and r and step inwards again. Where are l and r then?', right: 'Both on the a', wrong: ['l is on the a, r is on the m', 'They have passed each other'] },
      note: 'One character is left. From the left and from the right it has the same place, so it is right already. That is why the loop needs l < r: two different places.', panels: [row('l and r meet', 'trams', { hit: [0, 1, 3, 4], on: [2] }, 2, 2)] },
    { ask: { q: 'With "draw" there is no middle character. After two swaps, l and r step inwards again. Where are they?', right: 'l is at 2 and r is at 1', wrong: ['Both are at 2', 'l is at 1 and r is at 2'], show: [row('before the second swap', 'wrad', { hit: [0, 3], on: [1, 2] }, 1, 2)] },
      note: 'They have passed each other. Again l < r is false, so the same test ends the loop. One more swap here would undo the last one.', panels: [row('l and r have passed each other', 'ward', { hit: [0, 1, 2, 3] }, 2, 1)] },
  ],
  parts: [
    { name: 'Both ends', lines: [2, 2], what: 'l starts at the first index, r at the last one.', why: 'Counting starts at 0, so the last index is s.length − 1.' },
    { name: 'How long?', lines: [3, 3], what: 'Go on while l is smaller than r.', why: 'Only then are two different places left.' },
    { name: 'Swap', lines: [4, 4], what: 'The two characters trade places.', why: 'JavaScript reads both values on the right first and writes them after that. So none is lost.' },
    { name: 'Step inwards', lines: [5, 5], what: 'l goes one step right, r one step left.', why: 'The two outer places are finished.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'Where do the pointers start?', wrong: ['let l = 0, r = s.length;'], why: ['There is nothing at index s.length. The first swap brings undefined into the array and makes it longer.'] },
      { line: 3, q: 'How long do we go on?', wrong: ['while (l < s.length) {', 'while (l + 1 < r) {'], why: ['After the middle, the same pairs are swapped again. The row ends up as it was.', 'This stops too early when the number of characters is even. The two in the middle are not swapped.'] },
      { line: 4, q: 'How do the two characters trade places?', wrong: ['s[l] = s[r]; s[r] = s[l];', 's[l] = s[r];'], why: ['The first part overwrites s[l]. The second part then copies the new value back, so one character is lost.', 'Only one side changes. The old character at l is lost.'] },
    ],
  },
  say: [
    'The first character and the last one trade places, then the second and the second last.',
    'So I put one pointer at each end, swap, and move both inwards.',
    'After each swap two places are finished. I stop when the pointers meet or pass each other.',
    'That is about n / 2 swaps, so O(n) time, and O(1) space because I change the array itself.',
  ],
});

// ---------- 203 ----------
DSA.lesson(203, {
  hand: {
    ask: 'Remove every 7 from the list. Which values are left?',
    why: 'The first, the second and the fourth node hold a 7. Without them the list is 3 → 5.',
    wrong: [
      [[7, 3, 7, 5], 'Here only the first 7 was removed. The task says every node with this value.'],
      [[7, 3, 5], 'One 7 is still at the front. The first node may be removed too.'],
      [[7, 7, 7], 'These are the nodes that must go. The answer has the other ones.'],
    ],
  },
  ideas: [
    {
      name: 'Look one node ahead', cx: ['O(n)', 'O(1)'],
      say: 'A node is taken out by the node before it. So stand on a node and look at the next one. If it must go, link past it. Otherwise step onto it.',
      code: ['function removeElements(head, val) {', '  let prev = head;', '  while (prev && prev.next) {', '    if (prev.next.val === val) prev.next = prev.next.next;', '    else prev = prev.next;', '  }', '  return head;', '}'],
      fails: { d: { head: [7, 7, 3, 7, 5], val: 7 }, why: 'We start on the first node and look only at nodes after it. So nobody checks the first 7, and it stays.' },
      learn: 'The first node is never checked, because no node stands before it. So we put one there.',
    },
  ],
  best: { name: 'A dummy in front', cx: ['O(n)', 'O(1)'] },
  see: () => [
    { note: 'We make a node of our own, the dummy D, and link it to the first node. prev starts on D. Now the first 7 is a next node like all others.', panels: [list('D stands before the first node', ['D', 7, 7, 3, 7, 5], { pre: [0], on: [1] }, 0)] },
    { ask: { q: 'The first 7 must go. Which link do we change?', right: 'The link of D', wrong: ['The link of the first 7', 'The link of the second 7'] },
      note: 'D now leads to the second 7. No link leads to the first 7 any more, so it is out of the list. Its own link did not have to change.', panels: [list('D links past the first 7', ['D', 7, 7, 3, 7, 5], { pre: [0], bad: [1] }, 0, [2, 2, 3, 4, 5, -1])] },
    { ask: { q: 'D now leads to the second 7. What would happen if prev stepped onto this node now?', right: 'This 7 would never be checked', wrong: ['The first 7 would come back', 'The 3 would be lost'] },
      note: 'prev looks only at the node after it. So prev may stand only on nodes that surely stay. After a removal it waits on D and looks again: this 7 goes too.', panels: [list('prev waits and looks at the next node', ['D', 7, 3, 7, 5], { pre: [0], on: [1] }, 0)] },
    { ask: { q: 'Now the 3 is the next node. It stays. What do we do?', right: 'prev steps onto the 3', wrong: ['prev waits on D', 'D links past the 3'] },
      note: 'The 3 is checked, so prev may stand on it. From here prev looks at the 7 behind it. This one goes in the same way: now the 3 links past it.', panels: [list('the 3 stays, prev steps on', ['D', 3, 7, 5], { pre: [0, 1], on: [2] }, 1)] },
    { ask: { q: 'The 5 stays too, and the loop is over. head still leads to the first 7 of the input. What do we return?', right: 'The node after D', wrong: ['head', 'D itself'] },
      note: 'D always leads to the first node that stayed. So dummy.next is the answer: 3 → 5. If no node stays, dummy.next is null, and that is right as well.', panels: [list('the answer starts after D', ['D', 3, 5], { hit: [1, 2] })] },
  ],
  parts: [
    { name: 'Dummy', lines: [2, 3], what: 'Put a dummy in front of the list. prev starts on it.', why: 'Now the first real node has a node before it. This also works for an empty list.' },
    { name: 'Is there a next node?', lines: [4, 5], what: 'As long as a node follows prev, compare its value with val.', why: 'We look at the node before we step onto it. Only from here can it be taken out.' },
    { name: 'Take it out', lines: [6, 6], what: 'Link prev to the node behind the next one.', why: 'prev does not move, because its new next node is not checked yet.' },
    { name: 'Keep it', lines: [7, 9], what: 'Otherwise prev steps onto the next node.', why: 'This is the only place where prev moves. So it stands only on nodes that stay.' },
    { name: 'Answer', lines: [11, 11], what: 'Return the node after the dummy.', why: 'It is the first node that stayed, or null.' },
  ],
  build: {
    gaps: [
      { line: 3, q: 'Where does prev start?', wrong: ['let prev = head;', 'let prev = dummy.next;'], why: ['prev then starts on the first real node, and nobody checks that node. An empty list crashes.', 'This is head again. The dummy is there, but we do not use it.'] },
      { line: 6, q: 'The next node must go. How do we take it out?', wrong: ['prev.next = prev.next.next; prev = prev.next;', 'prev = prev.next.next;'], why: ['prev steps onto a node that nobody has checked. If there is no such node, prev is null and the loop test crashes.', 'Only our variable moves. No link changes, so the node stays in the list.'] },
      { line: 11, q: 'What do we return?', wrong: ['return head;', 'return prev;'], why: ['If the first node was removed, head still leads to it and to the old list.', 'prev stands on the last node that stayed. The answer starts at the first one.'] },
    ],
  },
  say: [
    'To take a node out, I change the link of the node before it.',
    'The first node has no node before it. So I put a dummy in front, and then all nodes are handled in the same way.',
    'I stand on the last node that surely stays and look at the next one. If it goes, I link past it and wait.',
    'If it stays, I step onto it. At the end I return dummy.next, because the old head may be gone.',
    'Each node is checked once: O(n) time and O(1) space.',
  ],
});

// ---------- 701 ----------
const S5 = [8, 4, 12, 2, 6], S6 = [8, 4, 12, 2, 6, null, null, null, null, 5];
DSA.lesson(701, {
  hand: {
    ask: 'Add 5 to this search tree. Smaller values stand on the left of a node, larger ones on the right. Which tree is right?',
    why: '5 is smaller than 8, larger than 4 and smaller than 6. So it can stand on the left of 6.',
    wrong: [
      [[8, 4, 12, 2, 6, 5], 'Here 5 stands below 12, in the first empty place. But then it is on the right of 8, and 5 is smaller than 8.'],
      [[8, 4, 12, 2, 6, null, null, null, null, null, 5], 'Here 5 is the right child of 6. But 5 is smaller than 6, so it must stand on its left.'],
      [[8, 4, 12, 2, 5], 'Here 5 took the place of 6, and the 6 is lost. All old values must stay.'],
    ],
  },
  ideas: [
    {
      name: 'Walk down with a loop', cx: ['O(h)', 'O(1)'],
      say: 'Search for the value. Smaller goes left, larger goes right. When node is null, we have found the empty place. Put the new node there.',
      code: ['function insertIntoBST(root, val) {', '  let node = root;', '  while (node) {', '    node = val < node.val ? node.left : node.right;', '  }', '  node = { val, left: null, right: null };', '  return root;', '}'],
      fails: { d: { lv: [8, 4, 12, 2, 6], val: 5 }, why: 'The walk finds the right place. But the last step only gives the variable node a new value. Node 6 still has null on its left, so the tree is the same as before.' },
      learn: 'The place is right. But the node above it must store the new node.',
    },
  ],
  best: { name: 'Return and store', cx: ['O(h)', 'O(h)'] },
  see: () => [
    { ask: { q: 'We want to add 5 and stand at 8. Which part of the tree can we forget?', right: 'The 12 and all places below it', wrong: ['The 4 and all places below it', 'Nothing yet, both sides have empty places'], show: [tree('add 5', S5, { on: [8] })] },
      note: '5 is smaller than 8, so it must stand somewhere on the left. The right side is out. We do not even look at 12.', panels: [tree('5 is smaller than 8: go left', S5, { on: [4], sel: [8], out: [12] })] },
    { ask: { q: 'Now we stand at 4, and then at 6. Where does this walk end?', right: 'At the empty place on the left of 6', wrong: ['At 6, because 6 is a leaf', 'At the empty place on the right of 2'] },
      note: '5 is larger than 4: go right. It is smaller than 6: go left, and there is no node. A search for 5 always comes to this place. So here it will be found later.', panels: [tree('left of 6 is empty', S5, { on: [6], sel: [8, 4], out: [12, 2] })] },
    { ask: { q: 'The new node must hang on the left of 6. Whose link must change?', right: 'The link of node 6', wrong: ['The link of the new node', 'No link, the place is found'] },
      note: 'The first idea stood at the empty place and could not reach node 6 any more. So we let each call answer to the node above it. The call for the empty place returns the new node.', panels: [tree('the call for the empty place returns 5', S5, { on: [6], sel: [8, 4], out: [12, 2] }), L('returned', [5])] },
    { note: 'Node 6 made this call, so it gets the 5 back. It stores the 5 as its left child. Now the new node is in the tree. Then node 6 returns itself to node 4.', panels: [tree('6 stores what it got', S6, { on: [6], hit: [5], sel: [8, 4], out: [12, 2] })] },
    { ask: { q: 'Node 4 gets node 6 back and stores it as its right child. What changes there?', right: 'Nothing, 6 was its right child before', wrong: ['6 and 4 trade places', '4 now links to 5'] },
      note: 'Every node on the path stores what it gets back. Only the last link is new, all others stay as they are. This costs nothing, and the same rule fits every node: store the result.', panels: [tree('4 stores 6 again, 8 stores 4 again', S6, { on: [4], hit: [5], sel: [8], out: [12, 2] })] },
    { ask: { q: 'We never compared 5 with 2 or 12. How do we know that the tree is still right?', right: 'The nodes on the path stand between them and 5', wrong: ['A new leaf is right in every place', 'The way back up compares them'] },
      note: '2 is smaller than 4, and 5 is larger than 4. So 2 and 5 are in the right order. In the same way, 8 stands between 5 and 12. The nodes on the path are enough.', panels: [tree('left to right: 2, 4, 5, 6, 8, 12', S6, { hit: [5], sel: [8, 4, 6] })] },
  ],
  parts: [
    { name: 'Empty place', lines: [2, 2], what: 'If there is no node here, return a new node.', why: 'The value fits here. An empty tree needs no extra code: its root is the empty place.' },
    { name: 'Go left', lines: [3, 3], what: 'If the value is smaller, call the function for the left child and store the result.', why: 'The result is the left part with the new node in it.' },
    { name: 'Go right', lines: [4, 4], what: 'Otherwise do the same with the right child.', why: 'The value is not in the tree yet, so it can only be larger here.' },
    { name: 'Answer to the parent', lines: [5, 5], what: 'Return this node.', why: 'The parent stores it. The first call has no parent, so its result is the root of the whole tree.' },
  ],
  build: {
    gaps: [
      { line: 2, q: 'The place is empty. What do we do?', wrong: ['if (!root) return null;', 'if (!root) root = { val, left: null, right: null };'], why: ['No new node is made. The parent stores null again, and the tree stays as it was.', 'The new node is not returned here, so the code goes on. The value is not smaller than itself, so it adds a new node on the right, again and again.'] },
      { line: 3, q: 'The value is smaller than this node. What do we do?', wrong: ['if (val < root.val) insertIntoBST(root.left, val);', 'if (val < root.val) return insertIntoBST(root.left, val);'], why: ['The result is thrown away. The new node is made, but no parent links to it.', 'This gives back only the lower part. This node and its right side are lost.'] },
      { line: 4, q: 'And when it is larger?', wrong: ['else root.right = { val, left: null, right: null };', 'else root = insertIntoBST(root.right, val);'], why: ['The right side may hold nodes already. The new node takes their place, and they are lost.', 'This goes on with the right part as the root. This node and its left side are lost.'] },
    ],
  },
  say: [
    'In a search tree, one comparison tells me the only side where the new value can stand.',
    'So I walk down as in a search. The value is not there, so the walk ends at an empty place.',
    'There I return a new node. Every node above stores what its call returned, so the new node gets linked.',
    'No old node moves, so the order stays right.',
    'It costs O(h) time, and O(h) space for the open calls. h is about log n in a balanced tree, and n in a chain.',
  ],
});
})();
