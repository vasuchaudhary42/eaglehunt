// Arrays and strings, part 2: the array as a notebook, marks inside a matrix, best so far, building a string.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/arrays-2.js
(() => {
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const num = v => String(v).replace('-', '−');                // a real minus sign in notes

DSA.problem({
  num: 41,
  full: {
    text: [
      'You get an array called nums with whole numbers in no special order. Return the smallest positive whole number that is not in it. The positive whole numbers are 1, 2, 3 and so on.',
      'nums can hold negative numbers, zeroes and repeated values. The answer itself does not have to be close to any value in the array.',
      'Your solution must use O(n) time and only O(1) extra memory. You may change nums.',
    ],
    input: [['nums', 'number[]', 'whole numbers in any order']],
    output: ['number', 'the smallest number from 1 upwards that is missing in nums'],
    limits: ['1 ≤ nums.length ≤ 10⁵', '−2³¹ ≤ nums[i] ≤ 2³¹ − 1'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 1e5 && d.nums.every(v => Number.isInteger(v) && v >= -(2 ** 31) && v < 2 ** 31),
    notes: [
      '1 is in the array, but 2 is not. So the answer is 2, although 3 and 4 are there.',
      'The smallest positive whole number is 1, and it is not in the array.',
      '1, 2 and 3 are all in the array. 4 is the first one that is missing.',
    ],
  },
  ask: 'Find the smallest positive whole number that is not in an unsorted array. The array can hold negatives, zeroes and repeats. Use O(n) time and no extra array.',
  signals: ['They ask for a missing number and forbid both sorting and extra space.', 'With n values, the answer is always between 1 and n + 1.'],
  hints: ['The array has n places. How large can the answer be at most? Think about the best case, 1 to n all present.', 'Only values from 1 to n matter. Each of them can have a home inside the array: value v lives at index v − 1.', 'Swap the value at index i into its home. Repeat until its home already holds that value, or it has no home. Then the first index i not holding i + 1 gives the answer.'],
  idea: 'At best, the n places hold exactly 1 to n, and then the answer is n + 1. So the answer is never larger, and only values 1 to n matter. After every such value sits at its home index, the array is its own record of what exists. The first index with the wrong value names the missing number.',
  steps: ['For each index i, look at the value v = nums[i].', 'While v is between 1 and n and index v − 1 does not hold v yet, swap v into index v − 1.', 'Walk the array again. The first index i where nums[i] is not i + 1 gives the answer i + 1.', 'If every index is right, the answer is n + 1.'],
  key: 'Send every value home: value 1 to place 0, value 2 to place 1, and so on.',
  recap: ['Ignore useless values: only 1 to n can matter in an array of n places.', 'Swap each value into its home: repeat until this place holds a value that cannot move.', 'Walk again: the first place with the wrong value gives the missing number.', 'Everything is home: the answer is n + 1.'],
  cx: 'O(n) time: each swap puts one value in its final home, so there are at most n swaps. O(1) extra space: the input array does the bookkeeping.',
  traps: ['Using "if" in place of "while". The value that arrives by the swap also needs to go home. [3, 4, −1, 1] then gives 1, not 2.', 'Testing nums[i] !== i + 1 as the loop condition. With a repeat such as [1, 1], the swap changes nothing and the loop never ends.', 'Writing nums[i] first in the swap and reading nums[i] − 1 again for the second place. It now points somewhere else, and [2, 1] loops forever. Save the home index first.'],
  follow: 'A second accepted way marks with signs. First replace every value outside 1 to n by n + 1. Then read each value without its sign. If this v is at most n, make nums[v − 1] negative, if it is not negative yet. The first index i with a positive number gives i + 1. If there is none, the answer is n + 1.',
  fn: 'firstMissingPositive',
  code: [
    'function firstMissingPositive(nums) {',
    '  const n = nums.length;',
    '  for (let i = 0; i < n; i++) {',
    '    // send nums[i] to its home, index nums[i] - 1, if that home does not hold it yet',
    '    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {',
    '      const home = nums[i] - 1;',
    '      [nums[i], nums[home]] = [nums[home], nums[i]];',
    '    }',
    '  }',
    '  for (let i = 0; i < n; i++) {',
    '    if (nums[i] !== i + 1) return i + 1;      // index i should hold i + 1',
    '  }',
    '  return n + 1;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [3, 4, -1, 1] }, { nums: [7, 8, 9, 11, 12] }, { nums: [2, 1, 2, 3] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 7), -1, 8) }),
  tests: [[{ nums: [1] }, 2], [{ nums: [1, 2, 0] }, 3], [{ nums: [3, 4, -1, 1] }, 2], [{ nums: [7, 8, 9, 11, 12] }, 1], [{ nums: [1, 1] }, 2], [{ nums: [2, 1] }, 3], [{ nums: [-1, -2] }, 1], [{ nums: [2, 2] }, 1], [{ nums: [1, 2, 3] }, 4], [{ nums: [0] }, 1]],
  brute: d => { let k = 1; while (d.nums.includes(k)) k++; return k; },
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let asks = 0, res = n + 1;
    const show = (i, home, done) => [A('nums', a, { cls: x => (done !== undefined && x === done ? 'bad' : a[x] === x + 1 ? 'hit' : x === i ? 'on' : x === home ? 'r2' : ''), ptrs: (i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : []).concat(home >= 0 && home < n && home !== i ? [{ n: 'home', i: home, c: 'p2' }] : []) }), A('wanted', a.map((_, x) => x + 1), { cls: x => (a[x] === x + 1 ? 'hit' : '') })];
    const SWAP = 'Swap it to its home index', NOHOME = 'Leave it: no index is its home', TAKEN = 'Leave it: its home already holds that value';
    s(2, `n = ${n}, so the answer is between 1 and ${n + 1}. Index x is the home of value x + 1.`, show(-1, -1), [['n', n]]);
    for (let i = 0; i < n; i++) {
      for (;;) {
        const v = a[i], inRange = v >= 1 && v <= n, go = inRange && a[v - 1] !== v;
        const ask = asks++ < 6 ? { ask: { q: `Index ${i} holds ${num(v)}, and n is ${n}. What happens?`, right: go ? SWAP : inRange ? TAKEN : NOHOME, wrong: [SWAP, NOHOME, TAKEN].filter(o => o !== (go ? SWAP : inRange ? TAKEN : NOHOME)) } } : {};
        if (!go) {
          s(5, !inRange ? `Index ${i} holds ${num(v)}. It is not between 1 and ${n}, so it has no home. Move on.` : v === i + 1 ? `Index ${i} holds ${v}, which is already at home. Move on.` : `Index ${i} holds ${v}, but its home, index ${v - 1}, already holds ${v}. It is a repeat. Move on.`, show(i, inRange ? v - 1 : -1), [['i', i], ['nums[i]', v]], ask);
          break;
        }
        const home = v - 1, other = a[home];
        a[i] = other; a[home] = v;
        s(7, `${v} belongs at index ${home}. Swap: index ${home} now holds ${v}, and index ${i} got ${num(other)}. Check index ${i} again.`, show(i, home), [['i', i], ['home', home], ['nums[i]', a[i]]], ask);
      }
    }
    for (let i = 0; i < n; i++) {
      if (a[i] !== i + 1) { res = i + 1; s(11, `Index ${i} should hold ${i + 1} but holds ${num(a[i])}. So ${i + 1} is missing: return ${i + 1}.`, show(i, -1, i), [['i', i]], { end: true }); break; }
      s(11, `Index ${i} holds ${i + 1}, so ${i + 1} is present.`, show(i, -1), [['i', i]]);
    }
    if (res === n + 1) s(13, `Every value from 1 to ${n} is at home, so the answer is n + 1 = ${n + 1}.`, show(-1, -1), [['n', n]], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 289,
  full: {
    text: [
      'You get a grid called board. Every cell is alive (1) or dead (0). The cells around a cell are its neighbours: up to 8 of them, left, right, up, down and on the four diagonals. A cell at the border has fewer.',
      'The board moves to its next state by these rules:',
      ['A live cell with 0 or 1 live neighbours dies.', 'A live cell with 2 or 3 live neighbours stays alive.', 'A live cell with 4 or more live neighbours dies.', 'A dead cell with exactly 3 live neighbours becomes alive. Every other dead cell stays dead.'],
      'All cells change at the same moment, so every count uses the board as it was before the step. Write the next state into the same board, without a second grid.',
    ],
    input: [['board', 'number[][]', 'the current state, one inner array per row; 1 is alive and 0 is dead']],
    output: ['number[][]', 'the same board, now holding the next state'],
    limits: ['1 ≤ number of rows, number of columns ≤ 25', 'Every cell is 0 or 1.'],
    fits: d => d.board.length >= 1 && d.board.length <= 25 && d.board[0].length >= 1 && d.board[0].length <= 25 && d.board.every(r => r.length === d.board[0].length && r.every(v => v === 0 || v === 1)),
    notes: [
      'The middle cell has 2 live neighbours, so it lives. The cells above and below it have only 1, so they die. The dead cells left and right of the middle have 3, so they become alive.',
      'In the top row, the live cell has 1 live neighbour and dies. The first cell of the second row is dead with 3 live neighbours, so it becomes alive.',
      'The dead corner has exactly 3 live neighbours and becomes alive. Each live cell has 2, so nothing dies.',
    ],
  },
  ask: 'A grid holds live cells (1) and dead cells (0). Compute the next step inside the same grid, all cells at once. A live cell survives with 2 or 3 live neighbours out of eight. A dead cell is born with exactly 3.',
  signals: ['Every cell changes at the same moment, but you can only write one cell at a time.', 'The new value of a cell depends on the old values around it, and no second grid is allowed.'],
  hints: ['If you write the new value at once, the next cell can count a wrong neighbour. What must a changed cell still remember?', 'A cell can hold more than 0 and 1. Pick two new numbers that mean "was alive, now dead" and "was dead, now alive".', 'Write 2 for a live cell that dies and 3 for a dead cell that is born. Count 1 and 2 as live neighbours. In a second pass, turn 2 into 0 and 3 into 1.'],
  idea: 'The values 1 and 2 mean "alive before", and 1 and 3 mean "alive after". So one number keeps both states. Counting looks only for 1 and 2, so a cell that was already changed still counts correctly. After the last count nobody needs the old state, and a second pass keeps only the new one.',
  steps: ['For each cell, count the neighbours whose old state is alive: values 1 and 2.', 'A live cell with fewer than 2 or more than 3 live neighbours gets the mark 2.', 'A dead cell with exactly 3 live neighbours gets the mark 3.', 'Second pass: replace every value by its remainder after dividing by 2. So 2 becomes 0 and 3 becomes 1.'],
  key: 'Store the old and the new state in one number, so you can change the board while reading it.',
  recap: ['Count live neighbours: use the old state only. The values 1 and 2 were alive before.', 'A live cell that dies becomes 2: it has fewer than 2 or more than 3 live neighbours.', 'A dead cell that wakes up becomes 3: it has exactly 3 live neighbours.', 'Clean up in a second pass: 2 becomes 0 and 3 becomes 1.'],
  cx: 'O(rows × columns) time: each cell looks at 8 neighbours. O(1) extra space: the old and the new state share one number in the grid.',
  traps: ['Writing 0 or 1 directly in the first pass. Later cells then count the new state of a neighbour.', 'Counting only the value 1 as alive. A cell marked 2 was alive in the old grid and must be counted.', 'Counting the cell itself. In [[1, 1]] each cell then counts 2 in place of 1, and both wrongly stay alive.', 'Reading a row above or below the grid. That row is undefined, so reading a cell of it crashes.'],
  follow: 'The real task returns nothing and only changes the grid; we return it here to check it. For an endless board, keep a set of live cells and look only at them and their neighbours.',
  fn: 'gameOfLife',
  code: [
    'function gameOfLife(board) {',
    '  const rows = board.length, cols = board[0].length;',
    '  for (let r = 0; r < rows; r++) {',
    '    for (let c = 0; c < cols; c++) {',
    '      let live = 0;                     // neighbours that were alive before this step',
    '      for (let i = r - 1; i <= r + 1; i++) {',
    '        for (let j = c - 1; j <= c + 1; j++) {',
    '          if (i < 0 || j < 0 || i >= rows || j >= cols || (i === r && j === c)) continue;',
    '          if (board[i][j] === 1 || board[i][j] === 2) live++;     // 2 was alive too',
    '        }',
    '      }',
    '      if (board[r][c] === 1 && (live < 2 || live > 3)) board[r][c] = 2;   // alive, dies',
    '      if (board[r][c] === 0 && live === 3) board[r][c] = 3;               // dead, is born',
    '    }',
    '  }',
    '  for (let r = 0; r < rows; r++) {',
    '    for (let c = 0; c < cols; c++) board[r][c] %= 2;     // 2 becomes 0, 3 becomes 1',
    '  }',
    '  return board;',
    '}',
  ],
  call: (f, d) => f(d.board),
  presets: [{ board: [[0, 1, 0], [0, 1, 0], [0, 1, 0]] }, { board: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]] }, { board: [[1, 1], [1, 0]] }],
  gen: () => { const rows = 1 + Math.floor(Math.random() * 4), cols = 1 + Math.floor(Math.random() * 4); return { board: Array.from({ length: rows }, () => R(cols, 0, 1)) }; },
  tests: [[{ board: [[1]] }, [[0]]], [{ board: [[1, 1], [1, 0]] }, [[1, 1], [1, 1]]], [{ board: [[0, 1, 0], [0, 1, 0], [0, 1, 0]] }, [[0, 0, 0], [1, 1, 1], [0, 0, 0]]], [{ board: [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]] }, [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]]], [{ board: [[1, 1, 1]] }, [[0, 1, 0]]], [{ board: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] }, [[1, 0, 1], [0, 0, 0], [1, 0, 1]]], [{ board: [[0]] }, [[0]]]],
  // Independent: read from an untouched copy, with a list of the eight directions.
  brute: d => { const old = d.board, dirs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]; return old.map((row, r) => row.map((cell, c) => { const k = dirs.filter(([dr, dc]) => (old[r + dr] || [])[c + dc] === 1).length; return k === 3 || (cell === 1 && k === 2) ? 1 : 0; })); },
  run(d) {
    const b = d.board.map(row => row.slice()), rows = b.length, cols = b[0].length, F = [], s = rec(F); let asks = 0;
    const show = (r, c, doneRows) => [G('board', b.map((row, i) => row.map((v, j) => ({ v, c: i === r && j === c ? 'on' : r >= 0 && Math.abs(i - r) <= 1 && Math.abs(j - c) <= 1 ? 'sel' : v === 2 ? 'bad' : v === 3 ? 'hit' : doneRows !== undefined && i <= doneRows ? 'pre' : '' }))), { rh: b.map((_, i) => 'r' + i), ch: b[0].map((_, j) => 'c' + j) }), L('marks', ['0 dead', '1 alive', '2 was alive, now dead', '3 was dead, now alive'])];
    s(2, `The board has ${plural(rows, 'row')} and ${plural(cols, 'column')}. Each cell will keep its old state readable while it is changed.`, show(-1, -1), [['rows', rows], ['cols', cols]]);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      let live = 0;
      for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) {
        if (i < 0 || j < 0 || i >= rows || j >= cols || (i === r && j === c)) continue;
        if (b[i][j] === 1 || b[i][j] === 2) live++;
      }
      const cell = b[r][c];
      s(9, `Cell (${r}, ${c}) is ${cell === 1 ? 'alive' : 'dead'}. Around it, ${plural(live, 'neighbour')} had the old state alive (value 1 or 2).`, show(r, c), [['r', r], ['c', c], ['live', live]]);
      const dies = cell === 1 && (live < 2 || live > 3), born = cell === 0 && live === 3;
      const opts = cell === 1 ? ['Stays alive: keep 1', 'Dies: write 2', 'Dies: write 0'] : ['Stays dead: keep 0', 'Is born: write 3', 'Is born: write 1'];
      const right = opts[dies || born ? 1 : 0];
      const ask = asks++ < 6 ? { ask: { q: `Cell (${r}, ${c}) is ${cell === 1 ? 'alive' : 'dead'} with ${plural(live, 'live neighbour')}. What does the code do?`, right, wrong: opts.filter(o => o !== right) } } : {};
      if (dies) { b[r][c] = 2; s(12, `${plural(live, 'live neighbour')} ${live === 1 ? 'is' : 'are'} ${live < 2 ? 'too few' : 'too many'}, so cell (${r}, ${c}) dies. Write 2, not 0, so later cells still count it as alive.`, show(r, c), [['r', r], ['c', c], ['live', live]], ask); }
      else if (born) { b[r][c] = 3; s(13, `Exactly 3 live neighbours, so cell (${r}, ${c}) is born. Write 3, not 1, so later cells still count it as dead.`, show(r, c), [['r', r], ['c', c], ['live', live]], ask); }
      else s(13, cell === 1 ? `A live cell needs 2 or 3 live neighbours, and cell (${r}, ${c}) has ${live}. It stays alive and keeps 1.` : `A dead cell needs exactly 3 live neighbours, and cell (${r}, ${c}) has ${live}. It stays dead and keeps 0.`, show(r, c), [['r', r], ['c', c], ['live', live]], ask);
    }
    for (let r = 0; r < rows; r++) {
      const before = b[r].slice();
      for (let c = 0; c < cols; c++) b[r][c] %= 2;
      s(17, `Row ${r}: [${before.join(', ')}] becomes [${b[r].join(', ')}].${r ? '' : ' The remainder after dividing by 2 keeps only the new state.'}`, show(-1, -1, r), [['r', r]]);
    }
    s(19, 'Every cell now holds its new state. All cells changed as if at the same moment.', [G('board', b.map(row => row.map(v => ({ v, c: v ? 'hit' : '' }))), { rh: b.map((_, i) => 'r' + i), ch: b[0].map((_, j) => 'c' + j) })], [], { end: true });
    F.res = b; return F;
  },
});

DSA.problem({
  num: 1431,
  full: {
    text: [
      'Some kids have candies: candies[i] is the number that kid i has. You also hold extraCandies more.',
      'For each kid, imagine that you give all the extra candies to this one kid, and nothing to the others. Would this kid then have the most candies of all? Having as many as another kid at the top also counts.',
      'Each kid is a separate question. The candies are never really given away. Return one true or false for each kid, in the order of the kids.',
    ],
    input: [['candies', 'number[]', 'how many candies each kid has'], ['extraCandies', 'number', 'the extra candies that one kid would get']],
    output: ['boolean[]', 'for each kid, true if no other kid would have more'],
    limits: ['2 ≤ candies.length ≤ 100', '1 ≤ candies[i] ≤ 100', '1 ≤ extraCandies ≤ 50'],
    fits: d => d.candies.length >= 2 && d.candies.length <= 100 && d.candies.every(v => Number.isInteger(v) && v >= 1 && v <= 100) && Number.isInteger(d.extra) && d.extra >= 1 && d.extra <= 50,
    notes: [
      'With 3 more, the kids would have 5, 6, 8, 4 and 6. The most that a kid has now is 5. Only 4 is below it, so only that kid gets false.',
      'With 1 more, the kids would have 5, 3, 2, 2 and 3. The first kid passes everybody. The others stay below the 4 of the first kid.',
      'With 10 more, the first and the last kid would have 22. The middle kid would have 11, which is still less than 12.',
    ],
  },
  ask: 'Each kid has some candies, and you have a few extra ones. For each kid, say whether getting all the extra candies would give that kid the most candies. A tie for first place counts.',
  signals: ['Every item is compared with the largest value of the whole array.', 'The largest value does not change between questions, so find it once.'],
  hints: ['To decide for one kid, do you need to look at every other kid again?', 'A kid only has to reach the kid with the most candies. Everyone else is passed at the same time.', 'Find the largest pile in one pass. Then, for each kid, test whether their pile plus the extra candies reaches that largest pile.'],
  idea: 'A kid who reaches the largest pile reaches every other pile too, because no pile is larger. A kid who stays below it is not at the top, because the owner of that pile has more. So one comparison decides for each kid. The largest pile is the same for all kids, so it is found once.',
  steps: ['Set most to the first pile.', 'Walk the other piles. A pile bigger than most becomes the new most.', 'For each kid, push true if pile + extra ≥ most, otherwise false.'],
  key: 'A kid can be the top one only if their pile plus the extra reaches today’s biggest pile.',
  recap: ['Find the biggest pile: one walk over the array.', 'Add the extra candies to each kid: compare the sum with the biggest pile.', 'Write true or false: equal to the biggest also counts as true.'],
  cx: 'O(n) time: one walk finds the largest pile, a second one answers for each kid. O(1) extra space besides the answer: one number.',
  traps: ['Using > in the final test. A tie with the largest pile also counts.', 'Raising the largest pile when a kid passes it. With piles 5 and 4 and 3 extra, kid 0 raises it to 8. Kid 1 reaches 7 and wrongly gets false.', 'Adding the extra candies to the largest pile too. With piles 2 and 3 and 1 extra, kid 0 would need 4 and wrongly gets false. The other kids keep what they have.'],
  follow: 'Can one loop find the largest pile and answer at the same time? No, because the largest pile may come last. With piles 1 and 9 and 2 extra, kid 0 looks like the top until the 9 is read. In 121 each day needs only the earlier days, so there one loop is enough.',
  fn: 'kidsWithCandies',
  code: [
    'function kidsWithCandies(candies, extraCandies) {',
    '  let most = candies[0];',
    '  for (let i = 1; i < candies.length; i++) {',
    '    if (candies[i] > most) most = candies[i];       // a new largest pile',
    '  }',
    '  const out = [];',
    '  for (const c of candies) out.push(c + extraCandies >= most);',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.candies, d.extra),
  presets: [{ candies: [2, 3, 5, 1, 3], extra: 3 }, { candies: [4, 2, 1, 1, 2], extra: 1 }, { candies: [12, 1, 12], extra: 10 }],
  gen: () => ({ candies: R(2 + Math.floor(Math.random() * 6), 1, 9), extra: 1 + Math.floor(Math.random() * 5) }),
  tests: [[{ candies: [5, 5], extra: 1 }, [true, true]], [{ candies: [2, 3, 5, 1, 3], extra: 3 }, [true, true, true, false, true]], [{ candies: [4, 2, 1, 1, 2], extra: 1 }, [true, false, false, false, false]], [{ candies: [12, 1, 12], extra: 10 }, [true, false, true]]],
  // Independent: compare each kid with every other kid, one pair at a time.
  brute: d => d.candies.map((c, i) => d.candies.every((o, j) => j === i || c + d.extra >= o)),
  run(d) {
    const p = d.candies, ex = d.extra, F = [], s = rec(F), out = []; let most = p[0], at = 0, asks = 0;
    const show = (i, phase2) => [B('candies', p, { cls: x => (x === i ? 'on' : x === at ? 'sel' : phase2 && x < out.length ? (out[x] ? 'hit' : 'out') : !phase2 && x < i ? 'pre' : ''), ptrs: [{ n: 'most', i: at, c: 'p2' }].concat(i >= 0 && i < p.length && i !== at ? [{ n: phase2 ? 'kid' : 'i', i, c: 'p1' }] : []) }), L('out', out)];
    s(2, `Start with the first pile: most = ${most}.`, show(0, false), [['most', most], ['extra', ex]]);
    for (let i = 1; i < p.length; i++) {
      const old = most;
      if (p[i] > most) { most = p[i]; at = i; s(4, `Kid ${i} has ${p[i]}, more than ${old}. So most = ${most}.`, show(i, false), [['i', i], ['most', most]]); }
      else s(4, `Kid ${i} has ${p[i]}, not more than ${most}. most stays ${most}.`, show(i, false), [['i', i], ['most', most]]);
    }
    s(6, `The largest pile is ${most}. Each kid now needs one comparison with it.`, show(-1, true), [['most', most], ['extra', ex]]);
    for (let k = 0; k < p.length; k++) {
      const ok = p[k] + ex >= most;
      const ask = asks++ < 5 ? { ask: { q: `Kid ${k} has ${p[k]} and would get ${ex} extra. The largest pile is ${most}. What is pushed?`, right: String(ok), wrong: [String(!ok)] } } : {};
      out.push(ok);
      s(7, `Kid ${k}: ${p[k]} + ${ex} = ${p[k] + ex}, which ${ok ? (p[k] + ex === most ? 'equals' : 'is more than') : 'is less than'} ${most}${ok && p[k] + ex === most ? '. A tie counts' : ''}. Push ${ok}.`, show(k, true), [['c', p[k]], ['most', most]], ask);
    }
    const yes = out.filter(Boolean).length;
    s(8, `${plural(yes, 'kid')} out of ${p.length} can reach the top. Return the list.`, show(-1, true), [['most', most]], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 6,
  full: {
    text: [
      'You get a string s and a number numRows. Write the characters of s one by one into numRows rows, in a zigzag:',
      ['The first character goes into the top row.', 'Each next character goes one row lower, until the bottom row is reached.', 'Then each next character goes one row higher, until the top row is reached. After that it goes down again, and so on.'],
      'Each new character stands to the right of the ones before it, or straight below. Now read the top row from left to right, then the second row, and so on. Return these characters as one string, without gaps.',
      'With numRows = 1 all characters are in the same row, so the result is s.',
    ],
    input: [['s', 'string', 'the text to write in a zigzag'], ['numRows', 'number', 'how many rows the zigzag has']],
    output: ['string', 'the characters read row by row, from the top row to the bottom row'],
    limits: ['1 ≤ s.length ≤ 1000', 's holds only English letters, commas and full stops.', '1 ≤ numRows ≤ 1000'],
    fits: d => d.s.length >= 1 && d.s.length <= 1000 && /^[a-zA-Z,.]+$/.test(d.s) && Number.isInteger(d.numRows) && d.numRows >= 1 && d.numRows <= 1000,
    notes: [
      'P goes to the top row, A to the middle and Y to the bottom. The next P is in the middle again, and the next A at the top. The three rows are PAHN, APLSIIG and YIR.',
      'A, B, C, D go down the four rows. E and F go up again, and G is back at the top. The rows are AG, BFH, CEI and DJ.',
      'With two rows the characters go up and down in turns. The top row gets H, L, O and the bottom row gets E, L.',
    ],
  },
  ask: 'Write a string in a zigzag over a given number of rows: straight down, then up along a diagonal, then down again. Return the rows read one after another from top to bottom.',
  signals: ['Letters are spread over rows in a pattern that moves down and up.', 'The answer reads row by row, so only the row of each letter matters, not its column.'],
  hints: ['Do you need the real picture with its gaps? Ask what the answer keeps from it.', 'Only the row of each letter matters. Inside one row, letters keep the order in which they were read.', 'Keep one string per row, a current row and a direction. Add each letter to the current row. Flip the direction at the top row and at the bottom row.'],
  idea: 'The writing never moves to the left. So a later letter of a row always stands to the right of the earlier ones, and each row only grows at its end. The gaps are not part of the answer, so columns are not needed. The row index moves like a ball between the top and the bottom.',
  steps: ['If there is one row, or at least as many rows as letters, return the string unchanged.', 'Make one empty string per row. Start at row 0, moving down.', 'Add each letter to the current row.', 'At the top row set the step to +1, at the bottom row to −1. Then move the row by the step.', 'Join the rows from top to bottom.'],
  key: 'Send the letters down and up the rows like a bouncing ball, then read row by row.',
  recap: ['Make one empty string per row: with only one row, return the text unchanged.', 'Add each letter to the current row: then move one row in the current direction.', 'Turn around at the edges: go down from the top row and up from the bottom row.', 'Join the rows: from top to bottom.'],
  cx: 'O(n) time: each letter is added to one row. O(n) space: together the rows hold every letter once.',
  traps: ['Leaving out the test for one row. Row 0 is then the top and the bottom at once. The step goes to row 1, and "AB" gives "AundefinedB".', 'Writing step = −step at both ends while the step starts at +1. The flip at row 0 sends the first move to row −1, and "ABC" in 2 rows gives only "A". Set the step as shown, or start it at −1.', 'Testing r === numRows for the bottom row. The last row is numRows − 1, so the turn comes one row too late. "ABC" in 2 rows gives "ABundefinedC".'],
  follow: 'Without the row strings: with two rows or more, the pattern repeats every 2 × rows − 2 letters, called one period. The top and the bottom row have one letter in each period. A middle row has two: one on the way down and one on the way up. Jump from period to period and read them directly.',
  fn: 'convert',
  code: [
    'function convert(s, numRows) {',
    '  if (numRows === 1 || numRows >= s.length) return s;   // nothing to fold',
    "  const rows = new Array(numRows).fill('');",
    '  let r = 0, step = 1;',
    '  for (const ch of s) {',
    '    rows[r] += ch;',
    '    if (r === 0) step = 1;                        // top row: go down',
    '    else if (r === numRows - 1) step = -1;        // bottom row: go up',
    '    r += step;',
    '  }',
    "  return rows.join('');",
    '}',
  ],
  call: (f, d) => f(d.s, d.numRows),
  presets: [{ s: 'PAYPALISHIRING', numRows: 3 }, { s: 'ABCDEFGHIJ', numRows: 4 }, { s: 'HELLO', numRows: 2 }],
  gen: () => ({ s: Array.from({ length: 1 + Math.floor(Math.random() * 10) }, () => pick(['A', 'B', 'C', 'D', 'E', 'F', 'G'])).join(''), numRows: 1 + Math.floor(Math.random() * 4) }),
  tests: [[{ s: 'A', numRows: 1 }, 'A'], [{ s: 'PAYPALISHIRING', numRows: 3 }, 'PAHNAPLSIIGYIR'], [{ s: 'PAYPALISHIRING', numRows: 4 }, 'PINALSIGYAHRPI'], [{ s: 'AB', numRows: 1 }, 'AB'], [{ s: 'ABCDE', numRows: 2 }, 'ACEBD'], [{ s: 'ABC', numRows: 5 }, 'ABC']],
  // Independent: no walking. The row of letter i comes from its place inside one period of the pattern.
  brute: d => { const n = d.numRows, period = Math.max(1, 2 * n - 2); let out = ''; for (let row = 0; row < n; row++) for (let i = 0; i < d.s.length; i++) { const k = i % period; if (Math.min(k, period - k) === row) out += d.s[i]; } return out; },
  run(d) {
    const str = d.s, nr = d.numRows, F = [], s = rec(F);
    if (nr === 1 || nr >= str.length) {
      s(2, nr === 1 ? 'With one row, the zigzag is the string itself. Return it unchanged.' : `There are ${plural(nr, 'row')} for ${plural(str.length, 'letter')}. The letters only go down once, so the string is returned unchanged.`, [A('s', str.split(''), { cls: () => 'hit' })], [['numRows', nr]], { end: true });
      F.res = str; return F;
    }
    // Where each letter sits in the picture: the column grows by one on every step up.
    const place = []; { let r = 0, st = 1, col = 0; for (let i = 0; i < str.length; i++) { place.push([r, col]); if (r === 0) st = 1; else if (r === nr - 1) st = -1; if (st === -1) col++; r += st; } }
    const width = place[place.length - 1][1] + 1, rows = new Array(nr).fill('');
    let r = 0, step = 1, asks = 0;
    const show = (i, placed) => {
      const g = Array.from({ length: nr }, (_, y) => Array.from({ length: width }, () => ({ v: '', c: y === r ? 'sel' : '' })));
      for (let k = 0; k < placed; k++) g[place[k][0]][place[k][1]] = { v: str[k], c: k === i ? 'on' : 'hit' };
      return [A('s', str.split(''), { cls: x => (x === i ? 'on' : x < placed ? 'pre' : ''), ptrs: i >= 0 && i < str.length ? [{ n: 'ch', i, c: 'p1' }] : [] }), G('zigzag', g, { rh: g.map((_, y) => 'row ' + y) }), L('rows', rows.map((t, y) => `${y}: "${t}"`))];
    };
    s(4, `One empty string for each of the ${nr} rows. Start at row 0 and move down.`, show(-1, 0), [['r', r], ['step', step]]);
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      rows[r] += ch;
      const was = r, oldStep = step;
      // A letter in a middle row takes one step: nothing is decided there.
      if (was > 0 && was < nr - 1) {
        r += step;
        s(9, `Add "${ch}" to row ${was}, which is now "${rows[was]}". It is a middle row, so keep going ${step === 1 ? 'down' : 'up'}, to row ${r}.`, show(i, i + 1), [['ch', ch], ['r', r], ['step', step]]);
        continue;
      }
      s(6, `Add "${ch}" to row ${r}. That row is now "${rows[r]}".`, show(i, i + 1), [['ch', ch], ['r', r], ['step', step]]);
      if (r === 0) step = 1; else if (r === nr - 1) step = -1;
      r += step;
      // Ask at the two ends only: that is where the direction is decided. The first frame already told the way from the first letter.
      const ask = i > 0 && asks++ < 4 ? { ask: { q: `"${ch}" went to row ${was}, the ${was === 0 ? 'top' : 'bottom'} row. Which row comes next?`, right: 'Row ' + r, wrong: [...new Set([was, was === 0 ? nr - 1 : 0])].filter(x => x !== r).map(x => 'Row ' + x) } } : {};
      s(9, was === 0 ? `"${ch}" stands in the top row, so step = 1${oldStep === 1 ? '' : ': the direction flips'}. Move down to row ${r}.` : `"${ch}" stands in row ${was}, the bottom, so step = −1: the direction flips. Move up to row ${r}.`, show(i, i + 1), [['r', r], ['step', step]], ask);
    }
    const res = rows.join('');
    r = -1;
    s(11, `Join the rows from top to bottom: ${rows.map(t => '"' + t + '"').join(' + ')} = "${res}".`, show(-1, str.length), [], { end: true });
    F.res = res; return F;
  },
});

DSA.problem({
  num: 14,
  full: {
    text: [
      'You get a list of strings called strs. Return the longest text that every string in the list starts with.',
      'The text must stand at the very beginning of each string. A shared piece in the middle does not count. The shared text can also be a whole string from the list.',
      'If the strings do not even share their first letter, return the empty string "". If the list has only one string, return that string.',
    ],
    input: [['strs', 'string[]', 'the strings to compare']],
    output: ['string', 'the longest shared beginning, or ""'],
    limits: ['1 ≤ strs.length ≤ 200', '0 ≤ strs[i].length ≤ 200', 'The strings hold only lowercase English letters. A string can be empty.'],
    fits: d => d.strs.length >= 1 && d.strs.length <= 200 && d.strs.every(x => x.length <= 200 && /^[a-z]*$/.test(x)),
    notes: [
      'All three strings start with "plan". The second string ends there, so nothing longer is shared.',
      'All three strings start with "sun", and "sun" itself is the whole first string.',
      'The first letters are d, r and c. They differ, so the strings share no beginning.',
    ],
  },
  ask: 'Return the longest piece of text that every string in a list starts with. Return an empty string if they share no start.',
  signals: ['All strings must agree, position by position, from the left.', 'The answer can never be longer than the shortest string.'],
  hints: ['Write the strings under each other. In which direction do you read to compare them?', 'Read column by column. The prefix grows while every string has the same letter in that column.', 'Take the letters of the first string one by one. Compare each with the same position in every other string. Stop at the first difference or when a string ends.'],
  idea: 'A prefix is shared only if every string agrees at every position of it. Checking positions from the left, the first disagreement ends the prefix for good. Everything before it was agreed by all strings.',
  steps: ['Use the first string as the reference.', 'For each position i of it, look at position i of every other string.', 'If one differs or is already finished, return the first i letters of the reference.', 'If no position fails, the whole first string is the prefix.'],
  key: 'Compare all strings one position at a time and stop at the first difference.',
  recap: ['Take the first string as the guide: the prefix can never be longer than it.', 'Check one position in all strings: they must all have the same letter there.', 'First difference, or one string ends: return the letters before this position.', 'No difference at all: the whole first string is the answer.'],
  cx: 'O(total letters) time in the worst case: each letter of the other strings is read at most once. O(1) extra space: two counters, besides the answer.',
  traps: ['Leaving with break in place of return. break ends only the inner loop, so the walk goes on, and "ab" and "ac" give "ab".', 'Returning one letter too many. When column i fails, only the first i letters are shared, so the cut ends before index i.', 'Shortening a prefix until every string includes it. "cab" includes "ab" but does not start with it. The shared text must stand at the start.'],
  follow: 'Another way: sort the strings and compare only the first and the last one. In sorted order, every string between them also starts with what these two share. It is shorter to write, but sorting costs more time.',
  fn: 'longestCommonPrefix',
  code: [
    'function longestCommonPrefix(strs) {',
    '  const first = strs[0];',
    '  for (let i = 0; i < first.length; i++) {',
    '    for (let k = 1; k < strs.length; k++) {',
    '      // a string that has ended gives undefined here, which is also a mismatch',
    '      if (strs[k][i] !== first[i]) return first.slice(0, i);',
    '    }',
    '  }',
    '  return first;',
    '}',
  ],
  call: (f, d) => f(d.strs),
  presets: [{ strs: ['planet', 'plan', 'planes'] }, { strs: ['sun', 'sunny', 'sunday'] }, { strs: ['dog', 'racecar', 'car'] }],
  gen: () => { const str = n => Array.from({ length: n }, () => pick(['a', 'b'])).join(''); const pre = str(Math.floor(Math.random() * 4)); return { strs: Array.from({ length: 1 + Math.floor(Math.random() * 4) }, () => pre + str(Math.floor(Math.random() * 3))) }; },
  tests: [[{ strs: [''] }, ''], [{ strs: ['a'] }, 'a'], [{ strs: ['flower', 'flow', 'flight'] }, 'fl'], [{ strs: ['dog', 'racecar', 'car'] }, ''], [{ strs: ['ab', 'a'] }, 'a'], [{ strs: ['abc', 'abc'] }, 'abc'], [{ strs: ['a', 'ab'] }, 'a'], [{ strs: ['', 'b'] }, ''], [{ strs: ['ab', 'ac', 'ab'] }, 'a']],
  // Independent: try whole prefixes of the first string, longest first.
  brute: d => { for (let len = d.strs[0].length; len > 0; len--) { const pre = d.strs[0].slice(0, len); if (d.strs.every(t => t.startsWith(pre))) return pre; } return ''; },
  run(d) {
    const strs = d.strs, first = strs[0], F = [], s = rec(F), width = Math.max(1, ...strs.map(t => t.length)); let asks = 0;
    // good = number of agreed columns, col = column being checked, row = the string compared now, broke = it disagrees
    const show = (good, col, row, broke) => [G('strings', strs.map((t, k) => Array.from({ length: width }, (_, x) => ({ v: x < t.length ? t[x] : '', c: x < good ? 'hit' : x === col && k <= row ? (k === row ? (broke ? 'bad' : 'on') : k ? 'pre' : 'sel') : x >= t.length ? 'out' : '' }))), { rh: strs.map((_, k) => 'strs[' + k + ']'), ch: Array.from({ length: width }, (_, x) => String(x)) }), L('prefix so far', ['"' + first.slice(0, good) + '"'])];
    s(2, `Use the first string, "${first}", as the reference. Compare the others with it, one column at a time.`, show(0, -1, -1, false), [['first', '"' + first + '"']]);
    for (let i = 0; i < first.length; i++) {
      if (strs.length === 1) s(4, `Column ${i}: there is no other string to compare with, so "${first[i]}" is kept.`, show(i + 1, -1, -1, false), [['i', i]]);
      for (let k = 1; k < strs.length; k++) {
        const ok = strs[k][i] === first[i], ended = i >= strs[k].length, has = ended ? 'has already ended' : `has "${strs[k][i]}"`, last = k === strs.length - 1;
        const opts = ['They agree: check the next one', 'Stop: the prefix ends before this column', 'Skip this string and go on'];
        const ask = asks++ < 12 ? { ask: { q: `Column ${i}: the reference has "${first[i]}", and strs[${k}] ${has}. What happens?`, right: opts[ok ? 0 : 1], wrong: opts.filter((_, x) => x !== (ok ? 0 : 1)) } } : {};
        if (!ok) {
          const res = first.slice(0, i);
          s(6, `Column ${i}: strs[${k}] ${has}, but the reference has "${first[i]}". ${i ? `Return the first ${plural(i, 'letter')}: "${res}".` : 'No column agreed, so return the empty string.'}`, show(i, i, k, true), [['i', i], ['k', k]], Object.assign({ end: true }, ask));
          F.res = res; return F;
        }
        s(6, `Column ${i}: strs[${k}] ${has}, like the reference. ${last ? `All strings agree, so the shared prefix is now "${first.slice(0, i + 1)}".` : 'Check the next string.'}`, show(last ? i + 1 : i, i, k, false), [['i', i], ['k', k]], ask);
      }
    }
    s(9, first.length ? `No column failed, so the whole reference "${first}" is the prefix.` : 'The reference is empty, so the prefix is the empty string.', show(first.length, -1, -1, false), [], { end: true });
    F.res = first; return F;
  },
});
})();
