// Recursion and backtracking, part 1: subsets, permutations and combinations.
// Rules are in .claude/skills/dsa-course/SKILL.md. Check with: node tools/check.js --file js/problems/bt-1.js
(() => {
const fmt = x => `[${x.join(', ')}]`;
const results = out => L('results', out.map(x => `[${x.join(',')}]`));
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
// Order for lists of numbers: the first different value decides, like words in a dictionary.
const lex = (x, y) => { for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i]; return x.length - y.length; };
// Every different list you can make by picking some positions of `a` (kept in order) that passes `ok`.
const pickSome = (a, ok) => { const seen = new Set(), out = []; for (let m = 0; m < 1 << a.length; m++) { const p = a.filter((_, i) => (m >> i) & 1), key = p.join(','); if (ok(p) && !seen.has(key)) { seen.add(key); out.push(p); } } return out.sort(lex); };

// ---- Problems that reuse an existing animation: text only, the code comes from the animation.
DSA.problem({
  num: 78,
  same: DSA.same.unordered2, anim: 'subsets',
  full: {
    text: [
      'You get an array nums. All its numbers are different.',
      'A subset is any choice of numbers from the array: none of them, some of them, or all of them. Each number is either in the subset or not, so it is never used twice.',
      'Return a list of all subsets. Every subset must be in the list exactly once. The empty subset [] is always one of them, even when nums itself is empty.',
      'The order of the subsets does not matter, and the order of the numbers inside a subset does not matter.',
    ],
    input: [['nums', 'number[]', 'the numbers to choose from, all different']],
    output: ['number[][]', 'all subsets, in any order'],
    limits: ['0 ≤ nums.length ≤ 10', '−10 ≤ nums[i] ≤ 10', 'All numbers in nums are different.'],
    fits: d => d.a.length <= 10 && d.a.every(v => Number.isInteger(v) && v >= -10 && v <= 10) && new Set(d.a).size === d.a.length,
    notes: [
      'There is one subset with three numbers, three with two numbers, three with one number, and the empty one. That makes 8.',
      'You can take both numbers, only 4, only 5, or nothing. That makes 4 subsets.',
      'There is no number to choose. The only possible choice is to take nothing, so the list holds one subset, the empty one.',
    ],
  },
  ask: 'Given an array of different numbers, return every possible subset. The empty subset and the full array both count. The order of the subsets does not matter.',
  signals: ['The words "all subsets" or "every combination of any size".', 'The array is small, about 10 to 20 values, so 2ⁿ answers are expected.'],
  hints: ['Look at one number only. How many things can a subset do with it?', 'A number is either in the subset or not in it. Making that choice for every number, one after another, builds one subset.', 'Recurse on the index i. First add a[i] to the path and go to i + 1. Then remove it and go to i + 1 again. When i reaches the end, save a copy of the path.'],
  idea: 'Every subset is one list of yes or no answers, one answer per number. The numbers are all different, so two different lists of answers give two different subsets. The recursion tries both answers for each index, so it reaches every such list exactly once. No subset is missed and none is made twice.',
  steps: ['Keep one shared path and a list of results.', 'At index i, if i equals the length, save a copy of the path and return.', 'Add a[i] to the path and recurse on i + 1. This is the "take it" branch.', 'Remove a[i] from the path and recurse on i + 1. This is the "leave it" branch.', 'Start at index 0.'],
  key: 'For every number there are two choices: take it or leave it.',
  recap: ['Go through the numbers one by one: with one shared list for the current subset.', 'Take it: add the number and go to the next one.', 'Leave it: remove the number and go to the next one.', 'No numbers left: save a copy of the list.'],
  cx: 'O(n × 2ⁿ) time: there are 2ⁿ subsets of n numbers, and each copy costs up to n. O(n) extra space for the path and the call stack.',
  traps: ['Saving the path itself and not a copy. All results then point at one array, which is empty at the end.', 'Forgetting to remove the number after the first branch. The "leave it" branch then still contains it.', 'Stopping at the last index instead of one past it. The last number is then never decided.'],
  follow: 'A second well-known way uses a start index: save the path at every call, then loop over the later numbers. They may also ask for bit masks: count from 0 to 2ⁿ − 1 and read each bit as take or leave.',
});
DSA.problem({
  num: 46,
  same: DSA.same.unordered, anim: 'perm',
  full: {
    text: [
      'You get an array nums. All its numbers are different.',
      'A permutation is one way to put all the numbers in a row. It uses every number of the array exactly once. Two permutations are different when at least one place holds a different number, so [1, 2] and [2, 1] are two answers.',
      'Return a list of all permutations of nums. Each one must be in the list exactly once. The list itself may be in any order.',
    ],
    input: [['nums', 'number[]', 'the numbers to put in order, all different']],
    output: ['number[][]', 'all permutations, in any order'],
    limits: ['1 ≤ nums.length ≤ 6', '−10 ≤ nums[i] ≤ 10', 'All numbers in nums are different.'],
    fits: d => d.a.length >= 1 && d.a.length <= 6 && d.a.every(v => Number.isInteger(v) && v >= -10 && v <= 10) && new Set(d.a).size === d.a.length,
    notes: [
      'Each of the three numbers can stand first, and the other two can then follow in two orders. That gives 6 permutations.',
      'Two numbers have two orders: 5 before 7, or 7 before 5.',
      'One number has only one order.',
    ],
  },
  ask: 'Given an array of different numbers, return every possible ordering of them. Each ordering uses every number exactly once.',
  signals: ['The words "all orderings" or "all arrangements".', 'Order matters: [1, 2] and [2, 1] are two different answers.', 'The array is very small, at most about 8 values, because there are n! answers.'],
  hints: ['Think about the first place of an ordering. Which numbers may stand there?', 'Any number may stand first. After that, any number not used yet may stand second. So you must remember which numbers are in use.', 'Keep a path and a used flag per index. At each level, loop over all indexes and skip the used ones. Choose one, recurse, then undo the choice.'],
  idea: 'Each level of the recursion fills one place of the ordering with a number that is still free. Trying every free number at every place reaches each ordering exactly once. Undoing the choice after the call frees the number for the next branch.',
  steps: ['Keep a path, a used flag for each index, and a list of results.', 'If the path is as long as the array, save a copy and return.', 'Loop over every index. Skip an index whose flag is set.', 'Set the flag and add the number to the path.', 'Recurse, then remove the number and clear the flag.'],
  key: 'Fill the places one by one, each time with any number that is still free.',
  recap: ['Keep a list and a mark for each number: the mark means "already used".', 'Try every free number for this place: mark it and add it.', 'Go to the next place: when all places are full, save a copy.', 'Undo: remove the number and its mark, then try the next one.'],
  cx: 'O(n × n!) time: there are n! orderings of n numbers, each copied in O(n). There are fewer than 2 × n! calls with a shorter path, and each loops over n indexes. O(n) extra space for the path, the flags and the call stack.',
  traps: ['Looping from a start index, as for subsets. A number on the left can then never come next, so only the input order is found.', 'Popping the path but forgetting to clear the flag. Every number stays used, so only the first ordering is found.', 'Clearing the flag but forgetting to pop the path. The path grows past n numbers, so only the first ordering is saved.', 'Saving the path without copying it. Every result is then the same list, and it is empty at the end.'],
  follow: 'They may ask for a version without the used array: swap the chosen number into position k, recurse on k + 1, then swap back. The next question is 47, where the input has repeated values.',
});
DSA.problem({
  num: 39,
  same: DSA.same.unordered2, anim: 'combsum',
  full: {
    text: [
      'You get an array candidates of different positive numbers, and a positive number target.',
      'Find every group of candidates whose sum is exactly target. The same candidate may be used in a group as many times as you like.',
      'Two groups are the same when they use every number the same number of times. The order does not count: [2, 3, 3] and [3, 2, 3] are one group, and it may be in the answer only once.',
      'Return all different groups. The groups may come in any order, and so may the numbers inside a group. If no group has the right sum, return an empty list.',
    ],
    input: [['candidates', 'number[]', 'the numbers you may use, all different, in any order'], ['target', 'number', 'the sum that each group must have']],
    output: ['number[][]', 'all different groups with sum target, or [] if there are none'],
    limits: ['1 ≤ candidates.length ≤ 30', '2 ≤ candidates[i] ≤ 40', 'All candidates are different.', '1 ≤ target ≤ 40'],
    fits: d => d.c.length >= 1 && d.c.length <= 30 && d.c.every(v => Number.isInteger(v) && v >= 2 && v <= 40) && new Set(d.c).size === d.c.length && Number.isInteger(d.t) && d.t >= 1 && d.t <= 40,
    notes: [
      '2 + 2 + 3 = 7, where the 2 is used twice. The 7 alone is a group too. No other group has the sum 7.',
      'Four times 2 is 8, 2 + 3 + 3 is 8, and 3 + 5 is 8.',
      '5 is already bigger than 4. One 3 is too small and two of them make 6, so no group has the sum 4.',
    ],
  },
  ask: 'You get different positive numbers and a target. Return every group of these numbers that adds up to the target. A number may be used many times. Two groups with the same numbers in another order count as one.',
  signals: ['All groups that reach a sum, not only the count of them.', 'The same number may be reused without limit.', 'Order inside a group does not matter, so each group must appear once.'],
  hints: ['How can you make sure that 2, 2, 3 and 3, 2, 2 are not both produced?', 'Build each group in rising order only. After you choose a number, never go back to a smaller one. And if the numbers are sorted, when can a loop stop early?', 'Sort. Recurse with a start index and the amount still needed. Loop from start, stop when a number is bigger than the amount, and recurse with the same index to allow reuse.'],
  idea: 'Every group has exactly one sorted form. After a number, the start index allows the same number or a later one. So the search can build every sorted form, and each one in a single way. Sorting also makes the early stop safe: when one candidate is too big, every later one is too big as well.',
  steps: ['Sort the candidates.', 'Recurse with a start index and the remaining amount.', 'If the remaining amount is 0, save a copy of the path and return.', 'Loop i from start. Stop the loop when the candidate at i is bigger than the remaining amount.', 'Add the candidate, recurse with the same i and a smaller amount, then remove it.'],
  key: 'Pick numbers in sorted order, and allow the same number again.',
  recap: ['Sort the numbers: this makes it possible to stop early.', 'Pick a number: subtract it from the amount and go deeper. The same number may be picked again.', 'Never pick an earlier number: this keeps out the same group in another order.', 'Amount is 0: save a copy. Number is bigger than the amount: stop this loop.'],
  cx: 'O(n^(t/m)) time: a path has at most t/m numbers, and each place has up to n choices. Here n is the number of candidates, t the target and m the smallest candidate. O(t/m) extra space for the path and the stack.',
  traps: ['Recursing with i + 1. That forbids reuse and solves a different problem.', 'Starting each loop from 0. The same group then appears in every order.', 'Stopping early without sorting first. A smaller candidate may still come later.'],
  follow: 'If only the number of groups is asked, it becomes a dynamic programming problem like Coin Change II. If each number may be used once and the input has repeats, it is 40.',
});
DSA.problem({
  num: 90,
  same: DSA.same.unordered2, anim: 'subdup',
  full: {
    text: [
      'You get an array nums. The same number may stand in it more than once.',
      'A subset is any choice of positions of the array: none, some or all of them. It holds the numbers from these positions, so a number can be in a subset at most as often as it is in nums.',
      'Two subsets are the same when they hold the same numbers, each the same number of times. It does not matter which positions the numbers come from, and their order does not matter.',
      'Return all different subsets, each exactly once. The empty subset counts. The list may be in any order.',
    ],
    input: [['nums', 'number[]', 'the numbers to choose from; repeats are allowed']],
    output: ['number[][]', 'all different subsets, in any order'],
    limits: ['1 ≤ nums.length ≤ 10', '−10 ≤ nums[i] ≤ 10'],
    fits: d => d.a.length >= 1 && d.a.length <= 10 && d.a.every(v => Number.isInteger(v) && v >= -10 && v <= 10),
    notes: [
      'The subset [1, 2] can be made with either of the two 2s, but it is listed once. [1, 2, 2] uses both of them.',
      'A subset can hold zero, one, two or three 4s, each time with or without the 1. That makes 4 × 2 = 8 subsets.',
      'You can take no 5, one 5 or both. It does not matter which 5 is taken, so there are 3 subsets.',
    ],
  },
  ask: 'Given an array that may contain equal numbers, return every different subset. Two subsets with the same values count as one, so [1, 2] must appear only once.',
  signals: ['The input has repeated values but the answer must not have repeated results.', 'It looks like Subsets with one extra rule about duplicates.'],
  hints: ['With the input 1, 2, 2, why does the plain subsets code produce the subset 1, 2 twice?', 'One loop takes the first 2 in one turn and the second 2 in the next. The first branch already builds everything that the second one can build. With equal values side by side, the repeat is easy to see.', 'Sort. Save the path at every call. In the loop from start, skip index i when i > start and a[i] equals a[i − 1].'],
  idea: 'Inside one loop, every index is a different choice for the same position of the subset. The first of two equal values still has every later number open. So it builds all subsets that the second copy could build there, and only the first copy is tried. A deeper call may still take the second copy, which gives subsets with two equal values.',
  steps: ['Sort the array so equal values are neighbours.', 'On every call, save a copy of the path. Each call is one subset.', 'Loop i from start to the end.', 'If i is past start and a[i] equals a[i − 1], skip it.', 'Otherwise add a[i], recurse with start = i + 1, and remove it.'],
  key: 'Sort, and never start two branches at the same place with the same value.',
  recap: ['Sort the numbers: equal values stand together.', 'Save the list at every call: each call is one subset.', 'Try each number that comes after: add it, go deeper, remove it.', 'Same value as the one just tried in this loop: skip it.'],
  cx: 'O(n × 2ⁿ) time: when all n numbers differ, there are 2ⁿ subsets, and each copy costs up to n. The sort costs less than that. O(n) extra space for the path and the stack.',
  traps: ['Writing i > 0 where i > start is needed. That also blocks the second copy in deeper calls, so [2, 2] is lost.', 'Forgetting to sort. Equal values are then not neighbours and the skip misses them.', 'Removing repeats with a set of strings but without sorting. From [1, 2, 1] the set keeps both "1,2" and "2,1", although they are the same subset.'],
  follow: 'The same skip rule solves 40 Combination Sum II. They may ask you to explain the difference between i > start and i > 0 with a small example such as 1, 2, 2.',
});

// ---- Problems with their own code and animation.
DSA.problem({
  num: 47,
  same: DSA.same.unordered,
  full: {
    text: [
      'You get an array nums. The same number may stand in it more than once.',
      'A permutation is one way to put all the numbers of the array in a row, with every array position used exactly once. So a number that is in nums twice is also in every permutation twice.',
      'If two equal numbers change places, the row looks the same as before. Such rows count as one permutation.',
      'Return all different permutations, each exactly once. The list may be in any order.',
    ],
    input: [['nums', 'number[]', 'the numbers to put in order; repeats are allowed']],
    output: ['number[][]', 'all different permutations, in any order'],
    limits: ['1 ≤ nums.length ≤ 8', '−10 ≤ nums[i] ≤ 10'],
    fits: d => d.nums.length >= 1 && d.nums.length <= 8 && d.nums.every(v => Number.isInteger(v) && v >= -10 && v <= 10),
    notes: [
      'The 2 can stand in the third, the second or the first place, and the two 1s fill the rest. That makes 3 permutations.',
      'The array holds one 1 and two 2s. Only the place of the 1 can differ: first, second or third.',
      'All three numbers are equal, so every order looks the same. There is only one permutation.',
    ],
  },
  ask: 'Given an array that may contain equal numbers, return every different ordering of it. Each ordering uses every array position once, and the same ordering must not appear twice.',
  signals: ['All orderings, but the input has repeated values.', 'The result must contain no duplicates, and a set of strings is seen as a weak answer.'],
  hints: ['With the input 1, 1, 2, how many times does the plain permutations code produce 1, 1, 2? Why?', 'It puts the first 1 in front in one branch and the second 1 in front in another. So at one place of the ordering, each value should be tried only once.', 'Sort, then keep a used flag per index. Skip an index if it is used. Also skip it if its value equals the value before it and that earlier index is not used.'],
  idea: 'Equal values are forced into the path in their index order: a copy may go in only after the copy before it. So each ordering of values can be built in one way only. A free earlier copy means this value was already tried at this place in an earlier turn of the loop.',
  steps: ['Sort the array so equal values are neighbours.', 'Keep a path and a used flag for each index.', 'If the path is full, save a copy and return.', 'Loop over all indexes. Skip a used index.', 'Skip index i if nums[i] equals nums[i − 1] and index i − 1 is not used.', 'Otherwise choose it, recurse, and undo the choice.'],
  key: 'Sort, and use equal numbers only in their order from left to right.',
  recap: ['Sort the numbers: equal values stand together.', 'Fill each place with a free number: mark it as used.', 'Equal to the number before it, and that one is not used: skip it, or the order repeats.', 'All places are full: save a copy. Then undo the last choice.'],
  cx: 'O(n × n!) time: when all n values differ, there are n! orderings, and each is copied in O(n). Repeated values only make it fewer. O(n) extra space for the path, the flags and the call stack.',
  traps: ['Forgetting to sort. The check looks only at the neighbour, so equal values must be side by side.', 'Comparing values without looking at the used flag. Then the second copy is always skipped, the path never gets full, and the result is empty.', 'Writing break in place of continue at an equal value. The loop then never reaches the values behind it, so [1, 1, 2] loses [2, 1, 1].'],
  follow: 'A second way counts each value in a map and loops over the different values, lowering the count on a choice. They may also ask how many results there are: n! divided by the factorial of each count.',
  fn: 'permuteUnique',
  code: [
    'function permuteUnique(nums) {',
    '  nums.sort((x, y) => x - y);              // equal values become neighbours',
    '  const out = [], path = [], used = new Array(nums.length).fill(false);',
    '  const go = () => {',
    '    if (path.length === nums.length) { out.push([...path]); return; }',
    '    for (let i = 0; i < nums.length; i++) {',
    '      if (used[i]) continue;',
    '      // the copy before it is free, so this value was already tried at this place',
    '      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;',
    '      used[i] = true; path.push(nums[i]);     // choose',
    '      go();                                   // explore',
    '      path.pop(); used[i] = false;            // unchoose',
    '    }',
    '  };',
    '  go();',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums),
  presets: [{ nums: [1, 1, 2] }, { nums: [2, 1, 2] }, { nums: [3, 3, 3] }],
  gen: () => ({ nums: R(1 + Math.floor(Math.random() * 4), 1, 3) }),
  tests: [[{ nums: [1] }, [[1]]], [{ nums: [1, 1, 2] }, [[1, 1, 2], [1, 2, 1], [2, 1, 1]]], [{ nums: [2, 2] }, [[2, 2]]], [{ nums: [3, 1, 2] }, [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]], [{ nums: [0, 1, 0] }, [[0, 0, 1], [0, 1, 0], [1, 0, 0]]]],
  // Slow and independent: insert each value at every position of every shorter ordering, then drop repeats with a set.
  brute: d => { let all = [[]]; for (const v of d.nums) { const next = []; for (const p of all) for (let k = 0; k <= p.length; k++) next.push(p.slice(0, k).concat([v], p.slice(k))); all = next; } const seen = new Set(); return all.filter(p => { const key = p.join(','); if (seen.has(key)) return false; seen.add(key); return true; }).sort(lex); },
  run(d) {
    const a = d.nums.slice().sort((x, y) => x - y), n = a.length, F = [], s = rec(F), out = [], path = [], used = new Array(n).fill(false); let skips = 0;
    const show = i => [A('nums, sorted (violet = in the path)', a, { cls: k => (k === i ? 'on' : used[k] ? 'sel' : ''), ptrs: i >= 0 ? [{ n: 'i', i, c: 'p1' }] : [] }), L('path', path), results(out)];
    s(2, `Sort first: ${fmt(a)}. Equal values are neighbours now, so a repeated choice is easy to see.`, show(-1), []);
    const go = () => {
      if (path.length === n) { out.push([...path]); s(5, `${n > 1 ? `The path holds all ${n} values` : 'The path holds the only value'}. Save a copy: ${fmt(path)}.`, show(-1), [['results', out.length]]); return; }
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        const twin = i > 0 && a[i] === a[i - 1], skip = twin && !used[i - 1];
        const ask = twin && (!skip || skips++) ? { ask: { q: `Index ${i} holds ${a[i]}, the same value as index ${i - 1}. Index ${i - 1} is ${skip ? 'not in the path' : 'in the path'}. What happens?`, right: skip ? `Skip index ${i}` : `Choose index ${i}`, wrong: [skip ? `Choose index ${i}` : `Skip index ${i}`, 'Stop the whole loop'] } } : {};
        if (skip) { s(9, `nums[${i}] = ${a[i]} equals nums[${i - 1}], and index ${i - 1} is free. So this loop already tried ${a[i]} at position ${path.length} of the path. Skip this copy.`, show(i), [['i', i], ['depth', path.length]], ask); continue; }
        used[i] = true; path.push(a[i]);
        s(10, `Choose nums[${i}] = ${a[i]} for position ${path.length - 1} of the path.${twin ? ` The copy at index ${i - 1} is already in the path, so this is not a repeat.` : ''}`, show(i), [['i', i], ['depth', path.length]], ask);
        go();
        path.pop(); used[i] = false;
        s(12, `Back from the call. Take nums[${i}] = ${a[i]} out, so position ${path.length} can get another value.`, show(i), [['i', i], ['depth', path.length]]);
      }
    };
    go();
    s(16, `${plural(out.length, 'different ordering')} found. No ordering was built twice.`, show(-1), [['results', out.length]], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 77,
  same: DSA.same.unordered2,
  full: {
    text: [
      'You get two whole numbers, n and k. Look at the numbers 1, 2, 3 and so on up to n.',
      'Pick exactly k different numbers from them. The order of a pick does not count: [1, 2] and [2, 1] are the same pick.',
      'Return all possible picks, each exactly once. The picks may come in any order, and so may the numbers inside a pick. Because k is never bigger than n, there is always at least one pick.',
    ],
    input: [['n', 'number', 'the numbers to pick from are 1 to n'], ['k', 'number', 'how many numbers each pick has']],
    output: ['number[][]', 'all picks of k numbers, in any order'],
    limits: ['1 ≤ n ≤ 20', '1 ≤ k ≤ n'],
    fits: d => Number.isInteger(d.n) && Number.isInteger(d.k) && d.n >= 1 && d.n <= 20 && d.k >= 1 && d.k <= d.n,
    notes: [
      'The 1 can be paired with 2, 3 or 4, the 2 with 3 or 4, and the 3 with 4. That makes 6 pairs.',
      'Three of four numbers are picked, so each pick leaves one number out. There are 4 numbers to leave out, so there are 4 picks.',
      'All four numbers must be picked, and that is possible in one way only.',
    ],
  },
  ask: 'Given n and k, return every way to pick k different numbers from 1 to n. The order inside a pick does not matter, so [1, 2] and [2, 1] are the same pick.',
  signals: ['Choose k items out of n, and list all the ways.', 'Order does not matter, so each group must appear once.'],
  hints: ['How can you write each group in one fixed way, so that it cannot appear twice?', 'Write each group in rising order. After choosing a number, only larger numbers may follow. What is the largest number worth trying when you still need three more?', 'Recurse with a start value. Loop i from start, add i, recurse with i + 1, remove i. Stop the loop at n − need + 1, where need is how many numbers are still missing.'],
  idea: 'A group in rising order can be built in one way only, so the start value removes all repeats. The early stop is safe: if fewer numbers remain than are still needed, that branch can never fill the path.',
  steps: ['Keep a path and a list of results.', 'If the path has k numbers, save a copy and return.', 'Compute need = k − path length.', 'Loop i from start to n − need + 1.', 'Add i, recurse with start = i + 1, then remove i.', 'Begin with start = 1.'],
  key: 'Pick numbers in rising order until you have k of them.',
  recap: ['Pick a number: then pick only from the larger ones.', 'You have k numbers: save a copy.', 'Not enough numbers left to reach k: stop early.', 'Undo: remove the number and try the next one.'],
  cx: 'O(k × C(n, k)) time: C(n, k) is the number of picks, and each one is copied in O(k). With the early stop every call leads to a pick, so no branch is wasted. O(k) extra space for the path and the stack.',
  traps: ['Recursing with start + 1 where i + 1 is needed. Used and smaller numbers come back, so for n = 4 and k = 2 wrong groups like [2, 2] and [3, 2] appear.', 'Saving the path itself and not a copy. Every saved pick is then the same list, and it is empty at the end.', 'Stopping the loop one too early, at n − need. Every pick that holds the number n is then lost.', 'Stopping the loop one too late, at n − need + 2. The number n + 1 then gets into the picks.'],
  follow: 'They may ask what the early stop saves. Looping up to n gives the same picks, but it also visits paths that can never be filled. For n = 20 and k = 18 that is 1,048,555 calls in place of 1,330. 216 adds a sum rule on top of the same start-value pattern.',
  fn: 'combine',
  code: [
    'function combine(n, k) {',
    '  const out = [], path = [];',
    '  const go = start => {',
    '    if (path.length === k) { out.push([...path]); return; }',
    '    const need = k - path.length;',
    '    for (let i = start; i <= n - need + 1; i++) {   // enough numbers must remain',
    '      path.push(i);        // choose',
    '      go(i + 1);           // only larger numbers may follow',
    '      path.pop();          // unchoose',
    '    }',
    '  };',
    '  go(1);',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.n, d.k),
  presets: [{ n: 4, k: 2 }, { n: 4, k: 3 }, { n: 4, k: 4 }],
  gen: () => { const n = 1 + Math.floor(Math.random() * 6); return { n, k: 1 + Math.floor(Math.random() * n) }; },
  tests: [[{ n: 1, k: 1 }, [[1]]], [{ n: 4, k: 2 }, [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]], [{ n: 3, k: 3 }, [[1, 2, 3]]], [{ n: 3, k: 1 }, [[1], [2], [3]]], [{ n: 5, k: 4 }, [[1, 2, 3, 4], [1, 2, 3, 5], [1, 2, 4, 5], [1, 3, 4, 5], [2, 3, 4, 5]]]],
  // Slow and independent: try every one of the 2ⁿ yes/no patterns and keep those with exactly k numbers.
  brute: d => pickSome(Array.from({ length: d.n }, (_, i) => i + 1), p => p.length === d.k),
  run(d) {
    const { n, k } = d, nums = Array.from({ length: n }, (_, i) => i + 1), F = [], s = rec(F), out = [], path = []; let asks = 0;
    const show = (i, start, last) => [A('numbers 1 to n (grey = not allowed here)', nums, { cls: x => (x + 1 === i ? 'on' : path.includes(x + 1) ? 'sel' : x + 1 < start || (last && x + 1 > last) ? 'out' : ''), ptrs: i >= 1 && i <= n ? [{ n: 'i', i: i - 1, c: 'p1' }] : [] }), L('path', path), results(out)];
    s(2, `Pick ${k} of the numbers 1 to ${n}. The path will only grow with larger numbers, so each group can appear once.`, show(0, 0, 0), [['n', n], ['k', k]]);
    const go = start => {
      if (path.length === k) { out.push([...path]); s(4, `The path has ${plural(k, 'number')}. Save a copy: ${fmt(path)}.`, show(0, start, 0), [['results', out.length]]); return; }
      const need = k - path.length, last = n - need + 1;
      const ask = (path.length || need === n) && asks++ < 3 ? { ask: { q: `The path is ${fmt(path)} and needs ${need} more. The numbers end at ${n}. What is the largest value worth trying next?`, right: String(last), wrong: [...new Set([n, last - 1, last + 1])].filter(x => x !== last).slice(0, 2).map(String) } } : {};
      s(5, need === 1 ? `need = ${k} − ${path.length} = 1. Only one number is missing, so ${start === n ? `${n}, the last number, may be tried` : `every number from ${start} to ${n} may be tried`}.` : `need = ${k} − ${path.length} = ${need}. The next number can be at most ${n} − ${need} + 1 = ${last}, so that ${plural(need - 1, 'larger number')} can still follow it.`, show(0, start, last), [['start', start], ['need', need]], ask);
      for (let i = start; i <= last; i++) {
        path.push(i);
        s(7, `Choose ${i}. The path is ${fmt(path)}.`, show(i, start, last), [['start', start], ['i', i], ['need', need]]);
        go(i + 1);
        path.pop();
        s(9, `Back from the call. Remove ${i}, so the path is ${fmt(path)} again.`, show(i, start, last), [['start', start], ['i', i], ['need', need]]);
      }
      s(6, last === n ? `i = ${n + 1} is past n = ${n}. This loop is finished.` : `i = ${last + 1} is past the limit ${last}. From ${last + 1} on, only ${n - last === 1 ? '1 number remains' : (n - last) + ' numbers remain'}, but ${need} are needed. Stop early.`, show(0, start, last), [['start', start], ['need', need]]);
    };
    go(1);
    s(13, `${plural(out.length, 'group')} of ${k} from 1 to ${n}.`, show(0, 0, 0), [['results', out.length]], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 216,
  same: DSA.same.unordered2,
  full: {
    text: [
      'You get two whole numbers, k and n. You may use the numbers from 1 to 9.',
      'Find every group that follows all of these rules:',
      ['The group has exactly k numbers.', 'All its numbers are different.', 'The sum of its numbers is exactly n.'],
      'The order inside a group does not count: [1, 4] and [4, 1] are the same group, and it may be in the answer only once.',
      'Return all such groups, in any order. If there is none, return an empty list.',
    ],
    input: [['k', 'number', 'how many numbers each group has'], ['n', 'number', 'the sum that each group must have']],
    output: ['number[][]', 'all groups that follow the rules, or [] if there are none'],
    limits: ['1 ≤ k ≤ 9', '1 ≤ n ≤ 60'],
    fits: d => Number.isInteger(d.k) && Number.isInteger(d.n) && d.k >= 1 && d.k <= 9 && d.n >= 1 && d.n <= 60,
    notes: [
      '1 + 4 = 5 and 2 + 3 = 5. No other two different numbers from 1 to 9 have the sum 5.',
      '1 + 2 + 3 = 6. Any other three different numbers have a bigger sum.',
      'The smallest sum of three different numbers is 1 + 2 + 3 = 6. That is already more than 5, so there is no group.',
    ],
  },
  ask: 'Find every group of exactly k different numbers from 1 to 9 that adds up to n. Each number may be used once per group, and each group must appear once.',
  signals: ['Two rules at the same time: a fixed group size and a fixed sum.', 'The pool is tiny, only 1 to 9, so trying all groups is fine.', 'Each number is used at most once and order does not matter.'],
  hints: ['If you build each group in rising order, what do you need to remember besides the path?', 'Remember the next start value and the amount still missing. If the next number is already bigger than that amount, can any later number work?', 'Recurse with start and the remaining amount. When the path has k numbers, save it only if the amount is 0. Loop i from start while i ≤ 9 and i ≤ the amount.'],
  idea: 'Rising order makes each group appear once. The loop tries numbers from small to large, so when one number is more than the missing amount, all later ones are too. Stopping there loses no answer.',
  steps: ['Recurse with a start value and the remaining amount.', 'If the path has k numbers: save a copy when the remaining amount is 0, then return in both cases.', 'Loop i from start. Stop when i is past 9 or i is bigger than the remaining amount.', 'Add i, recurse with i + 1 and the amount minus i, then remove i.', 'Begin with start = 1 and the amount n.'],
  key: 'Pick k different digits from 1 to 9 in rising order that add up to n.',
  recap: ['Pick a digit: then pick only from the larger ones.', 'Subtract it from the amount: stop the loop when a digit is bigger than what is left.', 'You have k digits: save a copy only if the amount is exactly 0.', 'Undo: remove the digit and try the next one.'],
  cx: 'O(k × 2⁹) time: each of the 9 digits is in or out, so there are at most 512 paths, and saving one costs k steps. O(k) extra space for the path and the stack.',
  traps: ['Saving the path when the amount is 0 but the path is shorter than k. For k = 2 and n = 3 the group [3] gets in. Check the size first.', 'Recursing with i, which allows the same number twice. Use i + 1.', 'Stopping the loop when the number is equal to the amount. The last number of a group is always equal to it, so no group is ever found.'],
  follow: 'They may ask for more pruning: stop when even the k largest numbers cannot reach n. With only nine numbers, a loop over all 512 bit masks is also a fair answer.',
  fn: 'combinationSum3',
  code: [
    'function combinationSum3(k, n) {',
    '  const out = [], path = [];',
    '  const go = (start, rem) => {',
    '    if (path.length === k) {',
    '      if (rem === 0) out.push([...path]);   // right size and right sum',
    '      return;',
    '    }',
    '    for (let i = start; i <= 9 && i <= rem; i++) {   // i > rem: later ones are bigger',
    '      path.push(i);            // choose',
    '      go(i + 1, rem - i);      // each number once, so continue after i',
    '      path.pop();              // unchoose',
    '    }',
    '  };',
    '  go(1, n);',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.k, d.n),
  presets: [{ k: 2, n: 5 }, { k: 3, n: 6 }, { k: 3, n: 5 }],
  gen: () => { const k = 2 + Math.floor(Math.random() * 3); return { k, n: k + Math.floor(Math.random() * 10) }; },
  tests: [[{ k: 1, n: 1 }, [[1]]], [{ k: 3, n: 7 }, [[1, 2, 4]]], [{ k: 3, n: 9 }, [[1, 2, 6], [1, 3, 5], [2, 3, 4]]], [{ k: 4, n: 1 }, []], [{ k: 2, n: 18 }, []], [{ k: 3, n: 24 }, [[7, 8, 9]]], [{ k: 2, n: 17 }, [[8, 9]]]],
  // Slow and independent: all 512 yes/no patterns over 1..9, keep those with k numbers and sum n.
  brute: d => pickSome([1, 2, 3, 4, 5, 6, 7, 8, 9], p => p.length === d.k && p.reduce((x, y) => x + y, 0) === d.n),
  run(d) {
    const { k, n } = d, nums = [1, 2, 3, 4, 5, 6, 7, 8, 9], F = [], s = rec(F), out = [], path = []; let stopAsks = 0, takeAsks = 0, shortAsks = 0;
    const show = (i, start, rem) => [A('numbers 1 to 9 (grey = not allowed here)', nums, { cls: x => (x + 1 === i ? 'on' : path.includes(x + 1) ? 'sel' : x + 1 < start || x + 1 > rem ? 'out' : ''), ptrs: i >= 1 && i <= 9 ? [{ n: 'i', i: i - 1, c: 'p1' }] : [] }), L('path', path), results(out)];
    s(2, `Find ${plural(k, 'number')} from 1 to 9 with sum ${n}. The path grows in rising order, and rem is the amount still missing.`, show(0, 0, 9), [['k', k], ['n', n]]);
    const go = (start, rem) => {
      const vars = i => [['start', start], ['rem', rem]].concat(i ? [['i', i]] : []);
      if (path.length === k) {
        if (rem === 0) { out.push([...path]); s(5, `The path has ${plural(k, 'number')} and rem is 0. Save a copy: ${fmt(path)}.`, show(0, start, 9), [['results', out.length]]); }
        else s(6, `The path has ${plural(k, 'number')} but ${rem} is still missing. Dead end: return without saving.`, show(0, start, 9), vars(0));
        return;
      }
      let i = start;
      for (; i <= 9 && i <= rem; i++) {
        const ask = path.length >= 1 && i > start && takeAsks++ < 2 ? { ask: { q: `The path is ${fmt(path)} and rem is ${rem}. The next number is ${i}. What happens?`, right: `Choose ${i}`, wrong: ['Stop this loop', `Skip ${i} and try ${i + 1}`] } } : {};
        path.push(i);
        s(9, `Choose ${i}. Still missing: ${rem} − ${i} = ${rem - i}.`, show(i, start, rem), vars(i), ask);
        go(i + 1, rem - i);
        path.pop();
        s(11, `Back from the call. Remove ${i}. The path is ${fmt(path)} and rem is ${rem} again.`, show(i, start, rem), vars(i));
      }
      const ask = rem === 0 ? (shortAsks++ < 1 ? { ask: { q: `The path is ${fmt(path)}, k is ${k} and rem is 0. What happens?`, right: 'Nothing is saved, the path is too short', wrong: ['The path is saved, the sum is right', 'The loop goes on until the size is right'] } } : {}) : i <= 9 && stopAsks++ < 3 ? { ask: { q: `The path is ${fmt(path)} and rem is ${rem}. The next number is ${i}. What happens?`, right: 'Stop this loop', wrong: [`Choose ${i}`, `Skip ${i} and try ${i + 1}`] } } : {};
      s(8, i > 9 ? 'There is no number after 9. This loop is finished.' : rem === 0 ? `rem is 0, but the path has only ${path.length} of ${k} numbers. ${i} is bigger than 0, so stop this loop. This path is a dead end.` : `${i} is bigger than rem = ${rem}. Every later number is bigger too, so stop this loop.`, show(i, start, rem), vars(i <= 9 ? i : 0), ask);
    };
    go(1, n);
    s(15, out.length ? `${plural(out.length, 'group')} of ${k} with sum ${n}: ${out.map(fmt).join(', ')}.` : `No group of ${k} different numbers from 1 to 9 adds up to ${n}.`, show(0, 0, 9), [['results', out.length]], { end: true });
    F.res = out; return F;
  },
});

DSA.problem({
  num: 40,
  same: DSA.same.unordered2,
  full: {
    text: [
      'You get an array candidates of positive numbers, and a positive number target. The same number may stand in candidates more than once.',
      'Find every group of candidates whose sum is exactly target. Each position of the array may be used at most once in a group. So a number can be in a group at most as often as it is in the array.',
      'Two groups are the same when they hold the same numbers, each the same number of times. The order and the positions do not count. Each different group may be in the answer only once.',
      'Return the groups in any order. If no group has the right sum, return an empty list.',
    ],
    input: [['candidates', 'number[]', 'the numbers you may use, in any order; repeats are allowed'], ['target', 'number', 'the sum that each group must have']],
    output: ['number[][]', 'all different groups with sum target, or [] if there are none'],
    limits: ['1 ≤ candidates.length ≤ 100', '1 ≤ candidates[i] ≤ 50', '1 ≤ target ≤ 30'],
    fits: d => d.c.length >= 1 && d.c.length <= 100 && d.c.every(v => Number.isInteger(v) && v >= 1 && v <= 50) && Number.isInteger(d.target) && d.target >= 1 && d.target <= 30,
    notes: [
      '1 + 2 + 2 = 5, and the 5 alone is a group. The array has three 2s, but [1, 2, 2] is listed only once.',
      '1 + 1 + 6 = 8 uses both 1s. 1 + 7 = 8 can be made with either 1, but it is one group.',
      'One 3 is too small and two of them already make 6, so no group has the sum 5.',
    ],
  },
  ask: 'You get a list of positive numbers, with repeats allowed, and a target. Return every different group that adds up to the target. Each list position may be used once per group.',
  signals: ['All groups with a given sum, where each item is used at most once.', 'The input has equal values, but the output must have no equal groups.'],
  hints: ['With candidates 1, 1, 6 and target 7, the group 1, 6 can be built from either 1. How do you build it only once?', 'Sort so equal values are neighbours. Inside one loop, the first of two equal values builds every group that the second one could build. So only the first one needs to be tried.', 'Recurse with start and the amount left. In the loop, skip index i when i > start and its value equals the one before. Recurse with i + 1. Stop when a value is bigger than the amount.'],
  idea: 'One loop chooses the value for one position of the group. The first of two equal values still has every later candidate open. So it builds all groups that the second copy could build there, and only the first copy is tried. The second copy can still be taken one level deeper, where i equals start, so groups with two equal values are kept.',
  steps: ['Sort the candidates.', 'Recurse with a start index and the remaining amount.', 'If the remaining amount is 0, save a copy of the path and return.', 'Loop i from start. Stop when the candidate is bigger than the remaining amount.', 'Skip index i if i is past start and its value equals the value before it.', 'Add the candidate, recurse with i + 1, then remove it.'],
  key: 'Like Combination Sum, but each number is used once and equal values are tried once per place.',
  recap: ['Sort the numbers: equal values stand together.', 'Pick a number and go deeper: continue with the numbers after it.', 'Same value as the one just tried in this loop: skip it, or groups will repeat.', 'Amount is 0: save a copy. Number is bigger than the amount: stop this loop.'],
  cx: 'O(n × 2ⁿ) time: each of the n positions is in or out of a group, and saving a group costs up to n. The early stop cuts most of it in practice. O(n) extra space for the path and the stack.',
  traps: ['Writing i > 0 where i > start is needed. Then a group such as 1, 1, 6 is never built.', 'Recursing with i, as in 39. That uses one list position many times.', 'Removing equal groups afterwards with a set. With many equal candidates this is far too slow.', 'Skipping the sort. Both the duplicate check and the early stop depend on it.'],
  follow: 'They may ask you to compare 39, 40 and 216. 39 calls with i, because a number may be used again. 40 and 216 call with i + 1. 40 also skips equal neighbours, and 216 also fixes the size of a group. Explaining i > start with a small example is a common request.',
  fn: 'combinationSum2',
  code: [
    'function combinationSum2(c, target) {',
    '  c.sort((x, y) => x - y);',
    '  const out = [], path = [];',
    '  const go = (start, rem) => {',
    '    if (rem === 0) { out.push([...path]); return; }',
    '    for (let i = start; i < c.length && c[i] <= rem; i++) {   // too big: stop',
    '      if (i > start && c[i] === c[i - 1]) continue;   // same value, same branch',
    '      path.push(c[i]);             // choose',
    '      go(i + 1, rem - c[i]);       // i + 1: each position is used once',
    '      path.pop();                  // unchoose',
    '    }',
    '  };',
    '  go(0, target);',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.c, d.target),
  presets: [{ c: [2, 5, 2, 1, 2], target: 5 }, { c: [1, 1, 6, 7], target: 8 }, { c: [3, 3, 3], target: 5 }],
  gen: () => ({ c: R(2 + Math.floor(Math.random() * 5), 1, 5), target: 3 + Math.floor(Math.random() * 6) }),
  tests: [[{ c: [1], target: 1 }, [[1]]], [{ c: [2], target: 1 }, []], [{ c: [10, 1, 2, 7, 6, 1, 5], target: 8 }, [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]], [{ c: [2, 5, 2, 1, 2], target: 5 }, [[1, 2, 2], [5]]], [{ c: [1, 1, 1, 1], target: 2 }, [[1, 1]]]],
  // Slow and independent: every yes/no pattern over the sorted list, keep the right sums, drop repeats with a set.
  brute: d => pickSome(d.c.slice().sort((x, y) => x - y), p => p.length > 0 && p.reduce((x, y) => x + y, 0) === d.target),
  run(d) {
    const c = d.c.slice().sort((x, y) => x - y), n = c.length, F = [], s = rec(F), out = [], path = [], at = []; let skips = 0;
    const show = (i, start, rem) => [A('c, sorted (violet = in the path, grey = not allowed here)', c, { cls: x => (x === i ? 'on' : at.includes(x) ? 'sel' : x < start || c[x] > rem ? 'out' : ''), ptrs: i >= 0 && i < n ? [{ n: 'i', i, c: 'p1' }] : [] }), L('path', path), results(out)];
    s(2, `Sort first: ${fmt(c)}. Equal values are neighbours, and the loop can stop at the first value that is too big.`, show(-1, 0, d.target), [['target', d.target]]);
    const go = (start, rem) => {
      const vars = i => [['start', start], ['rem', rem]].concat(i >= 0 ? [['i', i]] : []);
      if (rem === 0) { out.push([...path]); s(5, `rem is 0, so the path adds up to ${d.target}. Save a copy: ${fmt(path)}.`, show(-1, start, rem), [['results', out.length]]); return; }
      let i = start;
      for (; i < n && c[i] <= rem; i++) {
        const twin = i > 0 && c[i] === c[i - 1], skip = twin && i > start;
        const ask = twin && (!skip || skips++) ? { ask: { q: `Index ${i} holds ${c[i]}, the same value as index ${i - 1}. This loop started at index ${start}. What happens?`, right: skip ? `Skip index ${i}` : `Choose index ${i}`, wrong: [skip ? `Choose index ${i}` : `Skip index ${i}`, 'Stop this loop'] } } : {};
        if (skip) { s(7, `c[${i}] = ${c[i]} equals c[${i - 1}]. This loop already tried ${c[i]} after the path ${fmt(path)}, so the same groups would come again. Skip it.`, show(i, start, rem), vars(i), ask); continue; }
        path.push(c[i]); at.push(i);
        s(8, `Choose c[${i}] = ${c[i]}. Still missing: ${rem} − ${c[i]} = ${rem - c[i]}.${twin ? ` It equals c[${i - 1}], but i is start here, so this is a second copy inside one group.` : ''}`, show(i, start, rem), vars(i), ask);
        go(i + 1, rem - c[i]);
        path.pop(); at.pop();
        s(10, `Back from the call. Remove c[${i}] = ${c[i]}. The path is ${fmt(path)} and rem is ${rem} again.`, show(i, start, rem), vars(i));
      }
      s(6, i >= n ? `No candidate is left after index ${n - 1}. This loop is finished.` : `c[${i}] = ${c[i]} is bigger than rem = ${rem}. Later candidates are not smaller, so stop this loop.`, show(i, start, rem), vars(i < n ? i : -1));
    };
    go(0, d.target);
    s(14, out.length ? `${plural(out.length, 'group')} with sum ${d.target}: ${out.map(fmt).join(', ')}.` : `No group adds up to ${d.target}.`, show(-1, 0, d.target), [['results', out.length]], { end: true });
    F.res = out; return F;
  },
});
})();
