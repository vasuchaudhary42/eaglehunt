// Full lessons for js/problems/bt-1.js: subsets, combinations and permutations. 78 explains the tree of choices; the others add one point each.
(() => {
// A choice tree. spec: id -> [parent, value, x, y, text on its line]. open: ids of the calls that are open now, top first.
// cls and lab: id -> class or text under the circle. Only the ids in `only` are drawn, when it is given.
// Text is centred on its spot, so spaces before or after it (sp) push it aside, away from the lines.
const sp = n => '\u00a0'.repeat(n);
const tree = (label, spec, open = [], { cls = {}, lab = {}, only } = {}) => {
  const ids = Object.keys(spec).filter(k => !only || only.includes(k));
  const beside = k => {   // the text under a circle must not lie on the lines to the circles below
    const t = lab[k], dx = ids.filter(c => spec[c][0] === k).map(c => spec[c][2] - spec[k][2]);
    return !t ? '' : !dx.length ? t : dx.some(x => x > 0) ? t + sp(28) : sp(13) + t;
  };
  return GR(label,
    ids.map(k => ({ id: k, v: spec[k][1], x: spec[k][2], y: spec[k][3], c: cls[k] || (open.includes(k) ? 'on' : ''), lab: beside(k) })),
    ids.filter(k => spec[k][0]).map(k => { const e = { a: spec[k][0], b: k, c: open.includes(k) ? 'on' : cls[k] === 'bad' ? 'bad' : '' }; if (spec[k][4]) e.w = spec[k][2] < spec[spec[k][0]][2] ? spec[k][4] + sp(3) : sp(20) + spec[k][4]; return e; }));
};
const path = (...xs) => L('path', xs);
const saved = (...xs) => L('out', xs.map(x => `[${x.join(', ')}]`));

// 78: a = [4, 5]. The number in a circle is i. A left line takes a[i], a right line leaves it. Texts on lines are short: a phone draws the tree 300 px wide.
const T78 = {
  r: ['', 0, 0.5, 0], y: ['r', 1, 0.24, 0.45, '+4'], n: ['r', 1, 0.76, 0.45, 'no'],
  yy: ['y', 2, 0.08, 0.92, '+5'], yn: ['y', 2, 0.4, 0.92, 'no'], ny: ['n', 2, 0.62, 0.92, '+5'], nn: ['n', 2, 0.94, 0.92, 'no'],
};
const S78 = { yy: '[4, 5]', yn: '[4]', ny: '[5]', nn: '[ ]' };   // what each way down saves
DSA.lesson(78, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Which list holds every subset of these numbers exactly once?',
    why: 'One subset has three numbers, three have two, three have one, and one is empty. Together 8.',
    wrong: [
      [[[1, 2, 3], [1, 2], [1], [2, 3], [2], [3], []], '[1, 3] is missing. The numbers of a subset do not have to be neighbours.'],
      [[[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3]], 'The empty subset is missing. Taking nothing is a choice too.'],
    ],
  },
  ideas: [
    {
      name: 'Two loops', cx: ['O(n³)', 'O(n)'],
      say: 'Start at every number. Go right, add one number at a time, and save the list after each step.',
      code: ['function subsets(a) {', '  const out = [[]];', '  for (let i = 0; i < a.length; i++) {', '    const part = [];', '    for (let j = i; j < a.length; j++) {', '      part.push(a[j]);', '      out.push([...part]);', '    }', '  }', '  return out;', '}'],
      fails: { d: { a: [1, 2, 3] }, why: 'The inner loop never jumps over a number. So it finds only neighbours, and [1, 3] is lost. More loops do not help, because a subset can have any size.' },
      learn: 'Each number needs its own answer: take it or leave it.',
    },
    {
      name: 'A new list per call', cx: ['O(n × 2ⁿ)', 'O(n²)'],
      say: 'Let one call decide one number. It calls itself twice: once with the number added to a new list, and once with the old list.',
      code: ['function subsets(a) {', '  const out = [];', '  const go = (i, list) => {', '    if (i === a.length) { out.push(list); return; }', '    go(i + 1, [...list, a[i]]);', '    go(i + 1, list);', '  };', '  go(0, []);', '  return out;', '}'],
      extra: 'It is right. But every "take" makes a new list, even for a subset that is only half built. Up to n lists wait at the same time.',
      learn: 'One shared list is enough, if every call gives it back as it was.',
    },
  ],
  best: { name: 'One path with undo', cx: ['O(n × 2ⁿ)', 'O(n)'] },
  see: () => [
    { note: 'Here a = [4, 5]. Each circle is one call go(i), and the number in it is i. The call decides about a[i]. The left line takes the number: +4. The right line leaves it: no. There are four ways from top to bottom, so there are four subsets.', panels: [tree('the tree of choices', T78)] },
    { ask: { q: 'We take 4, then we take 5. Now go(2) runs, but the last index of a is 1. What should this call do?', right: 'Save the path as one subset', wrong: ['Return without saving, because a[2] does not exist', 'Go back to 4 and leave it out'] },
      note: 'i has passed the last number, so every number has its answer. [4, 5] is saved. The marked circles are the calls that are open now: go(0) and go(1) wait until go(2) returns. All of them use the same list, path.', panels: [tree('three calls are open', T78, ['r', 'y', 'yy'], { cls: { yy: 'hit' }, lab: { yy: S78.yy } }), path(4, 5), saved([4, 5])] },
    { ask: { q: 'go(2) has returned to go(1). Suppose go(1) now goes right, to leave the 5, and nobody has touched path. What is saved there?', right: '[4, 5] a second time', wrong: ['[4], because this way leaves the 5', 'Nothing, because path was saved before'] },
      note: 'The 5 is still in path. All calls share one list, and a return does not take anything out of it. So the way that should leave the 5 saves it again, and [4] is never found.', panels: [tree('without an undo: a wrong subset', T78, ['r', 'y', 'yn'], { cls: { yy: 'pre', yn: 'bad' }, lab: { yy: S78.yy, yn: '[4, 5]' } }), path(4, 5), saved([4, 5], [4, 5])] },
    { note: 'So go(1) calls path.pop() before it goes right. Now path is [4], as it was when go(1) began. Both answers start from the same path, and [4] is saved. This step back is the "undo".', panels: [tree('with the undo', T78, ['r', 'y', 'yn'], { cls: { yy: 'pre', yn: 'hit' }, lab: { yy: S78.yy, yn: S78.yn } }), path(4), saved([4, 5], [4])] },
    { ask: { q: 'go(1) is done and returns to go(0). go(0) calls path.pop() once. What does this pop remove?', right: 'The 4 that go(0) added', wrong: ['The last number that a deeper call has added', 'All numbers that were added since go(0) began'] },
      note: 'Each call removes exactly what it added. So after go(1), path is [4] again, and the last number is the 4 that go(0) put in. One pop is enough, even after a very deep branch. Now path is empty again.', panels: [tree('back at the top', T78, ['r'], { cls: { y: 'pre', yy: 'pre', yn: 'pre' }, lab: { yy: S78.yy, yn: S78.yn } }), path(), saved([4, 5], [4])] },
    { ask: { q: 'Look back at the first save. Suppose out got path itself and not a copy, when path was [4, 5]. Then 5 and 4 were popped. What does out[0] show now?', right: 'An empty list', wrong: ['[4, 5], as at the moment of saving', '[4], as at the second save'] },
      note: 'Without a copy, out[0] is the same list as path, so every pop changes it too. At the end, every place in out would show the same empty list. [...path] makes a new list, and no later pop can touch it.', panels: [G('what out[0] shows', [[{ v: '[4,\u00a05]', c: '' }, { v: '[4,\u00a05]', c: '' }, { v: '[4,\u00a05]', c: 'hit' }], [{ v: '[4]', c: '' }, { v: '[4]', c: 'bad' }, { v: '[4,\u00a05]', c: 'hit' }], [{ v: '[ ]', c: '' }, { v: '[ ]', c: 'bad' }, { v: '[4,\u00a05]', c: 'hit' }]], { rh: ['save', 'pop\u00a05', 'pop\u00a04'], ch: ['path', 'no\u00a0copy', 'copy'] })] },
    { note: 'The right half works in the same way. It begins with an empty path, so nothing from the left half gets into it. Now every way down has saved its own subset, and path is empty at the end.', panels: [tree('every way down is saved once', T78, [], { cls: { yy: 'hit', yn: 'hit', ny: 'hit', nn: 'hit' }, lab: S78 }), path(), saved([4, 5], [4], [5], [])] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'out collects the subsets. path is the one shared list. go(i) decides about a[i].', why: 'All calls work on the same path, so no list is copied on the way down.' },
    { name: 'Save', lines: [4, 4], what: 'When i has passed the last number, save a copy of path.', why: 'Only here does every number have an answer. An empty input gets here at once and saves [].' },
    { name: 'Take', lines: [5, 5], what: 'Add a[i], let the next call decide the rest, then remove a[i].', why: 'The pop gives path back as it was, so the next line starts clean.' },
    { name: 'Leave', lines: [6, 6], what: 'Let the next call decide the rest, this time without a[i].', why: 'Nothing was added here, so there is nothing to undo.' },
    { name: 'Start', lines: [8, 9], what: 'Begin with the first number and return all saved subsets.', why: 'At the start path is empty and no number is decided.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When is a subset ready, and what do we save?', wrong: ['if (i === a.length - 1) { out.push([...path]); return; }', 'if (i === a.length) { out.push(path); return; }'], why: ['This stops one call too early. The last number never gets its answer, so no subset holds it.', 'out then holds the same list many times. After the last undo that list is empty.'] },
      { line: 5, q: 'How do we try the subsets that take a[i]?', wrong: ['path.push(a[i]); go(i + 1);', 'path.push(a[i]); go(i + 1); path.length = 0;'], why: ['a[i] stays in path. The next line should leave it out, but its subsets still hold it.', 'This also removes the numbers that earlier calls put in. After [1, 2, 3] it saves [] and not [1, 2].'] },
    ],
  },
  say: [
    'Every number is either in a subset or not. So I decide one number per call, and each call has two branches: take or leave.',
    'When all numbers are decided, I save a copy of the path. It must be a copy, because the path changes later.',
    'All calls share one path. After the take branch I remove the number, so the leave branch starts from the same state.',
    'There are 2ⁿ subsets and each copy costs up to n, so the time is O(n × 2ⁿ). The extra space is O(n).',
  ],
});

// 90: a = [1, 2, 2]. A circle is a number that was added; its index stands under it.
const T90 = {
  r: ['', '[ ]', 0.52, 0], a: ['r', 1, 0.22, 0.3], b: ['r', 2, 0.66, 0.3], c: ['r', 2, 0.95, 0.3],
  ab: ['a', 2, 0.08, 0.62], ac: ['a', 2, 0.38, 0.62], bc: ['b', 2, 0.66, 0.62], abc: ['ab', 2, 0.08, 0.94],
};
const N90 = Object.fromEntries(Object.entries(T90).map(([k, x]) => [k, k.endsWith('c') ? [x[0], 3, x[2], x[3]] : x]));   // the same tree for [1, 2, 3]
const I90 = { a: 'i = 0', b: 'i = 1', c: 'i = 2', ab: 'i = 1', ac: 'i = 2', bc: 'i = 2', abc: 'i = 2' };
DSA.lesson(90, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'The 2 stands in the list twice. Which output is right?',
    why: 'A subset holds no 2, one 2 or two 2s, each time with or without the 1. That makes 3 × 2 = 6.',
    wrong: [
      [[[], [1], [1, 2], [1, 2, 2], [1, 2], [2], [2, 2], [2]], 'This counts the two 2s as different numbers. [1, 2] and [2] are listed twice, but each subset may come once.'],
      [[[], [1], [1, 2], [2]], 'This removes the second 2 from the input. But both 2s may be used, so [2, 2] and [1, 2, 2] are missing.'],
    ],
  },
  ideas: [
    {
      name: '78 as it is', cx: ['O(n × 2ⁿ)', 'O(n)'],
      say: 'Take the code of Subsets. One call decides one number: take it, undo, then leave it.',
      code: ['function subsetsWithDup(a) {', '  const out = [], path = [];', '  const go = i => {', '    if (i === a.length) { out.push([...path]); return; }', '    path.push(a[i]); go(i + 1); path.pop();', '    go(i + 1);', '  };', '  go(0);', '  return out;', '}'],
      fails: { d: { a: [1, 2, 2] }, why: 'We can take the first 2 and leave the second, or leave the first 2 and take the second. These are two different ways down, but both give the same subset. So [2] and [1, 2] come twice.' },
      learn: 'Equal numbers give two ways to the same subset. We can only stop the second way if one call sees both.',
    },
    {
      name: 'Pick the next number', cx: ['O(n × 2ⁿ)', 'O(n)'],
      say: 'In 78 a call asks: take a[i] or leave it? Now it asks: which number comes next? A loop tries each index from start on. The next call starts behind the chosen index. Every path is a subset, so each call saves it at once.',
      code: ['function subsetsWithDup(a) {', '  const out = [], path = [];', '  const go = start => {', '    out.push([...path]);', '    for (let i = start; i < a.length; i++) {', '      path.push(a[i]); go(i + 1); path.pop();', '    }', '  };', '  go(0);', '  return out;', '}'],
      fails: { d: { a: [1, 2, 2] }, why: 'The repeats are still there. But now both copies of [2] come from one loop: it tries the 2 at index 1 and later the 2 at index 2. After the 1, the same happens with [1, 2].' },
      learn: 'Two equal numbers in the same loop put the same value at the same place of the path.',
    },
    {
      name: 'Drop repeats with a set', cx: ['O(n × 2ⁿ)', 'O(n × 2ⁿ)'],
      say: 'Sort first, so equal subsets have the same text. Then build everything as before, and save a path only when its text is not in the set yet.',
      code: ['function subsetsWithDup(a) {', '  a.sort((x, y) => x - y);', '  const out = [], path = [], seen = new Set();', '  const go = start => {', '    const text = path.join(",");', '    if (!seen.has(text)) { seen.add(text); out.push([...path]); }', '    for (let i = start; i < a.length; i++) {', '      path.push(a[i]); go(i + 1); path.pop();', '    }', '  };', '  go(0);', '  return out;', '}'],
      slow: { steps: n => 2 ** n, why: 'The set hides the repeats, but the code still builds every one of them. The table counts calls. Ten equal numbers have only 11 different subsets, and this makes 1,024 calls.' },
      learn: 'Stop a repeated branch before it starts. Do not clean up after it.',
    },
  ],
  best: { name: 'Skip equal choices', cx: ['O(n × 2ⁿ)', 'O(n)'], steps: n => n + 1 },
  sizes: { of: 'equal numbers', n: [3, 6, 10] },
  see: () => [
    { note: 'First three different numbers: a = [1, 2, 3]. A circle is a number that was added, with its index i near it. In 78 only the last row was saved. Here every circle is one saved subset: read the numbers from the top down to it. Below a circle, the loop starts at the next index: that is start.', panels: [tree('all choices for [1, 2, 3]', N90, [], { lab: I90 })] },
    { note: 'Now the 3 becomes a 2. The marked circles are two pairs. At the top, both 2s give [2]. Below the 1, both 2s give [1, 2]. The two circles of a pair hang under the same circle, so the same loop makes both.', panels: [tree('two pairs for [1, 2, 2]', T90, [], { lab: I90, cls: { b: 'r2', c: 'r2', ab: 'sel', ac: 'sel' } }), saved([], [1], [1, 2], [1, 2, 2], [1, 2], [2], [2, 2], [2])] },
    { ask: { q: 'Two branches at the top begin with a 2. Which one can we cut without losing a subset?', right: 'The one at index 2', wrong: ['The one at index 1', 'Either one, they give the same'] },
      note: 'The first 2 gives [2] and [2, 2]. The second 2 gives only [2], because no number stands behind it. The first copy can use all numbers that the second one can use, and more. So the second branch never brings anything new.', panels: [tree('the second 2 at the top is cut', T90, ['r'], { lab: I90, cls: { a: 'pre', ab: 'pre', ac: 'pre', abc: 'pre', b: 'pre', bc: 'pre', c: 'bad' } }), path()] },
    { ask: { q: 'Look at the calls below the 1. The path is [1] and start is 1. Which index must be cut in this loop?', right: 'Index 2', wrong: ['Index 1', 'Index 1 and index 2'] },
      note: 'The rule is the same in every loop: the first 2 is tried, the next 2 is cut. In code: i is bigger than start, and a[i] equals a[i − 1]. So this loop has already tried that value.', panels: [tree('the same cut one level deeper', T90, ['r', 'a'], { lab: I90, cls: { ab: 'pre', abc: 'pre', ac: 'bad', c: 'bad' } }), path(1)] },
    { ask: { q: 'The path is [1, 2] with the 2 from index 1. The next loop begins at index 2, where another 2 stands. Take it or cut it?', right: 'Take it, this loop has tried nothing yet', wrong: ['Cut it, because a[2] equals a[1]', 'Cut it, because the path already has a 2'] },
      note: 'Here i equals start. The equal number on the left is in the path. It was not tried for this place. So [1, 2, 2] is new. That is why the test says i > start and not i > 0.', panels: [tree('a second 2 goes deeper', T90, ['r', 'a', 'ab', 'abc'], { lab: I90, cls: { ac: 'bad', c: 'bad', abc: 'hit' } }), path(1, 2, 2)] },
    { ask: { q: 'Suppose nobody sorts, and a is [2, 1, 2]. The top loop reaches i = 2. What does our test do?', right: 'It lets this 2 through, so [2] comes twice', wrong: ['It cuts this 2, because index 0 was a 2 as well', 'It ends the loop, because the numbers are in a wrong order'], show: [A('not sorted', [2, 1, 2], { cls: i => (i === 2 ? 'on' : ''), ptrs: [{ n: 'i', i: 2, c: 'p1' }] })] },
      note: 'The test looks only one step to the left, and there it sees a 1. After sorting, equal numbers are neighbours, so one look to the left is enough.', panels: [A('sorted', [1, 2, 2], { cls: i => (i === 2 ? 'bad' : ''), ptrs: [{ n: 'i', i: 2, c: 'p1' }] })] },
  ],
  parts: [
    { name: 'Sort and set up', lines: [2, 3], what: 'Bring equal numbers together. go(start) may add numbers from index start on.', why: 'The test below compares only neighbours.' },
    { name: 'Save', lines: [4, 4], what: 'Save a copy of path at the start of every call.', why: 'Each call after the first comes right after a new number was added, so each path is a new subset.' },
    { name: 'Skip', lines: [5, 6], what: 'Try each later index, but skip a value that this loop has already tried.', why: 'The first copy has built all subsets that the second copy could build.' },
    { name: 'Take and undo', lines: [7, 7], what: 'Add the number, go on behind it, and remove it.', why: 'i + 1 lets a second equal number follow, but never the same index twice.' },
    { name: 'Start', lines: [10, 11], what: 'Start with all indexes open and return the subsets.', why: 'The first call saves the empty subset.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When do we save the path?', wrong: ['if (start === a.length) out.push([...path]);'], why: ['That fits 78, where every number gets an answer. Here only paths with the last index reach the end, so [] and [1] are lost.'] },
      { line: 6, q: 'Which numbers does the loop skip?', wrong: ['if (i > 0 && a[i] === a[i - 1]) continue;', 'if (a[i] === a[i + 1]) continue;'], why: ['This also blocks the second copy one level deeper, so [2, 2] is lost.', 'This keeps only the last copy. No equal number stands behind it, so [2, 2] can never be built.'] },
      { line: 7, q: 'Take a[i]. Where does the next call go on?', wrong: ['path.push(a[i]); go(start + 1); path.pop();'], why: ['start does not move with the loop. When i is ahead of start, the next call can take the same index again, so [2, 2, 2] appears.'] },
    ],
  },
  say: [
    'I build subsets by choosing the next number from a start index, and I save the path at every call.',
    'Equal numbers would start equal branches. So I sort, and in one loop I try each value only once.',
    'The test is i > start, not i > 0. A second equal number may still follow the first one deeper in the path.',
    'The worst case stays O(n × 2ⁿ) time, when all numbers differ. The path and the call stack need O(n) space.',
  ],
});

// 77: n = 4, k = 3. First the branches that cannot be finished, then the branch of 1 with its limit.
const T77 = { r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.14, 0.45], b: ['r', 2, 0.38, 0.45], c: ['r', 3, 0.64, 0.45], d: ['r', 4, 0.9, 0.45], cd: ['c', 4, 0.64, 0.92] };
const U77 = { r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.36, 0.3], b: ['r', 2, 0.86, 0.3], ab: ['a', 2, 0.2, 0.62], ac: ['a', 3, 0.56, 0.62], abc: ['ab', 3, 0.08, 0.94], abd: ['ab', 4, 0.32, 0.94], acd: ['ac', 4, 0.56, 0.94] };
const nums4 = (label, cls, last) => {   // a table and not a row, because a row would show indexes from 0 under the numbers from 1
  const top = [1, 2, 3, 4].map((v, x) => ({ v, c: cls[x] || '' }));
  return last === undefined ? G(label, [top]) : G(label, [top, top.map((c, x) => ({ v: x === last ? 'last\u00a0i' : '', c: x === last ? 'on' : 'none' }))]);
};
DSA.lesson(77, {
  hand: {
    ask: 'Pick k numbers from 1 to n. Which output is right?',
    why: '1 goes with 2, 3 and 4. 2 goes with 3 and 4. 3 goes with 4. That makes 3 + 2 + 1 = 6 pairs.',
    wrong: [
      [[[1, 2], [1, 3], [1, 4], [2, 1], [2, 3], [2, 4], [3, 1], [3, 2], [3, 4], [4, 1], [4, 2], [4, 3]], 'Here the order counts. But [1, 2] and [2, 1] are the same pick.'],
      [[[1, 2], [2, 3], [3, 4]], 'These are only neighbours. 1 and 3 may be picked together too.'],
    ],
  },
  ideas: [
    {
      name: 'Try every number', cx: ['O(k × nᵏ)', 'O(k)'],
      say: 'Fill k places. For each place try all numbers from 1 to n, and skip a number that is already in the path.',
      code: ['function combine(n, k) {', '  const out = [], path = [];', '  const go = () => {', '    if (path.length === k) { out.push([...path]); return; }', '    for (let i = 1; i <= n; i++) {', '      if (path.includes(i)) continue;', '      path.push(i); go(); path.pop();', '    }', '  };', '  go();', '  return out;', '}'],
      fails: { d: { n: 3, k: 2 }, why: 'After 2 the loop goes back to 1. So the pick 1 and 2 is saved as [1, 2] and again as [2, 1].' },
      learn: 'Build each pick in rising order. Then it can appear in one form only.',
    },
    {
      name: 'Only bigger numbers', cx: ['O(k × 2ⁿ)', 'O(k)'],
      say: 'Give each call a start value. After i, the next call starts at i + 1, so a smaller number never comes back. The loop runs up to n.',
      code: ['function combine(n, k) {', '  const out = [], path = [];', '  const go = start => {', '    if (path.length === k) { out.push([...path]); return; }', '    for (let i = start; i <= n; i++) {', '      path.push(i); go(i + 1); path.pop();', '    }', '  };', '  go(1);', '  return out;', '}'],
      slow: { steps: n => 2 ** n, why: 'Many paths can never get k numbers, because too few bigger numbers are left. To pick 20 of 20 there is one answer, but this code makes over a million calls.' },
      learn: 'Before a choice, ask: are enough numbers left to finish?',
    },
  ],
  best: { name: 'Stop in time', cx: ['O(k × C(n, k))', 'O(k)'], steps: n => n + 1 },
  sizes: { of: 'numbers, pick all', n: [5, 10, 20] },
  see: () => [
    { ask: { q: 'Now n = 4 and k = 3. The first number is 3, and only bigger numbers may follow. Which picks does this branch give?', right: 'None', wrong: ['[3, 4]', '[3, 4] and then one smaller number'], show: [nums4('the first number is 3', { 2: 'on' })] },
      note: 'After 3 only the 4 is left. The path gets stuck at [3, 4] with two numbers, and we need three. The branch of 4 is even shorter. These calls are wasted.', panels: [tree('the open path [3, 4] is a dead end', T77, ['r', 'c', 'cd'], { cls: { a: 'pre', b: 'pre', cd: 'bad' } }), path(3, 4)] },
    { ask: { q: 'The path is empty again. Which first numbers have enough bigger numbers behind them?', right: '1 and 2', wrong: ['Only 1', '1, 2 and 3'] },
      note: 'need is how many numbers are still missing: k − path.length = 3. The number we choose now is one of these three. So the last useful choice is 2, because 2, 3, 4 are exactly three numbers.', panels: [nums4('the last three numbers', { 1: 'sel', 2: 'sel', 3: 'sel' }, 1)] },
    { ask: { q: 'We want this limit for any n. The last "need" numbers end at n. With which number do they begin?', right: 'n − need + 1', wrong: ['n − need', 'n − k'] },
      note: 'Test it here: 4 − 3 + 1 = 2. The count from 2 to 4 is three, because both ends count. That is the reason for the + 1.', panels: [nums4('from n − need + 1 to n', { 0: 'out', 1: 'on', 2: 'sel', 3: 'sel' }, 1)] },
    { ask: { q: 'We choose 1, so the path is [1]. What happens to the limit in the next call?', right: 'It moves up to 3', wrong: ['It stays at 2', 'It goes up to 4'] },
      note: 'Now only two numbers are missing: 4 − 2 + 1 = 3. So the second number may be 2 or 3. With each number we add, need gets smaller and the limit moves one step right.', panels: [nums4('path is [1], need is 2', { 0: 'out', 2: 'sel', 3: 'sel' }, 2), path(1)] },
    { note: 'This is the tree below [1] with the limit. The open path is [1, 3, 4]. Each way down ends with three numbers, so no call is wasted. The branch of 2 follows later and gives [2, 3, 4].', panels: [tree('n = 4, k = 3, the branch of 1', U77, ['r', 'a', 'ac', 'acd'], { cls: { abc: 'hit', abd: 'hit', acd: 'hit', ab: 'pre' }, lab: { b: 'later' } }), path(1, 3, 4)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'go(start) may add only numbers from start on.', why: 'The numbers of a pick then always rise.' },
    { name: 'Save', lines: [4, 4], what: 'When the path has k numbers, save a copy and go back.', why: 'The size is fixed, so shorter paths are not answers.' },
    { name: 'Limit', lines: [5, 6], what: 'Count the missing numbers. Loop only while enough numbers remain.', why: 'From n − need + 1 up to n there are exactly need numbers. A later start cannot fill the path.' },
    { name: 'Choose and undo', lines: [7, 9], what: 'Add i, continue with bigger numbers, and remove i.', why: 'After the pop the path is ready for the next i of this loop.' },
    { name: 'Start', lines: [12, 13], what: 'Start with all numbers from 1 and return the picks.', why: 'The numbers begin at 1, not at 0.' },
  ],
  build: {
    gaps: [
      { line: 6, q: 'From where to where does the loop run?', wrong: ['for (let i = start; i <= n - need; i++) {', 'for (let i = start; i <= n - k + 1; i++) {', 'for (let i = 1; i <= n - need + 1; i++) {'], why: ['This stops one number too early. For n = 4 the number 4 is never used.', 'This limit fits only the empty path. Later fewer numbers are missing, so the loop must go further.', 'Every place starts at 1 again. Then [1, 1] and [2, 1] appear.'] },
      { line: 8, q: 'i is in the path. What may the next call use?', wrong: ['go(start + 1);', 'go(i);'], why: ['start does not move with the loop. When i is 2, the next call starts at 2 again and builds [2, 2].', 'The next call may take i once more, so [1, 1] appears.'] },
    ],
  },
  say: [
    'The order inside a pick does not count, so I build each pick in rising order. After i, only bigger numbers may follow.',
    'When the path has k numbers, I save a copy.',
    'I stop early. If need numbers are missing, the last useful choice is n − need + 1, because after it too few numbers remain.',
    'With that limit no branch is wasted. The time is k times the number of picks, and the extra space is O(k).',
  ],
});

// 39: c = [2, 3, 6, 7], t = 7. The text under a circle is what is still missing after that choice.
const C39 = [2, 3, 6, 7];
const T39 = {
  r: ['', '[ ]', 0.5, 0], a: ['r', 2, 0.3, 0.3], b: ['r', 3, 0.62, 0.3], c: ['r', 6, 0.79, 0.3], d: ['r', 7, 0.96, 0.3],
  aa: ['a', 2, 0.16, 0.62], ab: ['a', 3, 0.46, 0.62], aaa: ['aa', 2, 0.04, 0.94], aab: ['aa', 3, 0.28, 0.94],
};
const M39 = { a: 'rem 5', aa: 'rem 3', ab: 'rem 2', aaa: 'rem 1', aab: 'rem 0' };
const cand = (label, cls, ptrs) => A(label, C39, { cls: i => cls[i] || '', ptrs });
DSA.lesson(39, {
  call: (f, d) => f(d.c, d.t),
  hand: {
    ask: 'Each number may be used many times. Which groups have the sum 7?',
    why: '2 + 2 + 3 = 7 uses the 2 twice, and 7 stands alone. A group is listed once, in any order.',
    wrong: [
      [[[7]], 'This uses each number at most once. But the 2 may come twice, so [2, 2, 3] is a group too.'],
      [[[2, 2, 3], [2, 3, 2], [3, 2, 2], [7]], 'The first three hold the same numbers. The order does not count, so they are one group.'],
    ],
  },
  ideas: [
    {
      name: 'All numbers each time', cx: ['O(n^(t/m))', 'O(t/m)'],
      say: 'Every number may come again, so try all of them at every step. Keep the missing amount in rem. With target t and smallest number m, a path has at most t/m numbers.',
      code: ['function combinationSum(c, target) {', '  const out = [], path = [];', '  const go = rem => {', '    if (rem === 0) { out.push([...path]); return; }', '    for (let i = 0; i < c.length; i++) {', '      if (c[i] > rem) continue;', '      path.push(c[i]); go(rem - c[i]); path.pop();', '    }', '  };', '  go(target);', '  return out;', '}'],
      fails: { d: { c: [2, 3, 6, 7], t: 7 }, why: 'After a 3, the loop starts at 2 again. So the group 2, 2, 3 is built in three orders and saved three times.' },
      learn: 'A number may come again, but the path may never go back to an earlier one.',
    },
  ],
  best: { name: 'Stay at the same index', cx: ['O(n^(t/m))', 'O(t/m)'] },
  see: () => [
    { ask: { q: 'We took the 3 at index 1. Which numbers may the next call try?', right: '3, 6 and 7', wrong: ['2, 3, 6 and 7', '6 and 7'], show: [cand('3 was just taken', { 1: 'on' }, [{ n: 'i', i: 1, c: 'p1' }])] },
      note: 'The 3 may come again, so the next call starts at i, not at i + 1. The 2 may not follow a 3. All groups with a 2 are built in the branch that begins with 2.', panels: [cand('the next call starts at the same index', { 0: 'out', 1: 'sel', 2: 'sel', 3: 'sel' }, [{ n: 'start', i: 1, c: 'p1' }]), path(3)] },
    { ask: { q: 'If start can stay the same, the calls could go on forever. What stops them?', right: 'rem gets smaller with every number', wrong: ['start reaches the end of the list at some point', 'A number can be used only as often as it is in the list'] },
      note: 'Take 2, 2 and 2: rem goes from 7 to 5, 3 and 1. All numbers are positive, so rem always falls. Now even the smallest number is bigger than rem. This call saves nothing and returns.', panels: [tree('the open path is [2, 2, 2]', T39, ['r', 'a', 'aa', 'aaa'], { lab: M39, cls: { aaa: 'bad' }, only: ['r', 'a', 'aa', 'aaa'] }), path(2, 2, 2)] },
    { note: 'The last 2 is removed, and rem is 3 again. The loop goes on with the 3. Now rem is 0, so [2, 2, 3] is saved.', panels: [tree('the open path is [2, 2, 3]', T39, ['r', 'a', 'aa', 'aab'], { lab: M39, cls: { aaa: 'pre', aab: 'hit' }, only: ['r', 'a', 'aa', 'aaa', 'aab'] }), path(2, 2, 3)] },
    { ask: { q: 'Back at the path [2, 2], rem is 3. The next number in the sorted list is 6. What does the loop do?', right: 'It ends, without a look at 7', wrong: ['It skips 6 and tries 7', 'It takes 6, and the next call sees that it is too much'] },
      note: '6 is bigger than 3, and in a sorted list every later number is at least as big. So the whole loop can stop. In a list that is not sorted, a smaller number could still come.', panels: [cand('rem is 3', { 0: 'pre', 1: 'pre', 2: 'bad', 3: 'out' }, [{ n: 'i', i: 2, c: 'p1' }]), path(2, 2)] },
    { ask: { q: 'After [2, 2], the call for the path [2] takes the 3. rem is now 2. Will this call try the 2 again?', right: 'No, the 2 stands before start', wrong: ['Yes, 2 fits exactly into rem', 'No, the 2 has been used already'] },
      note: '[2, 3, 2] would be the group [2, 2, 3] again. start is 1 here, and 3 is bigger than 2, so the call returns at once. The other first numbers follow later.', panels: [tree('the open path is [2, 3]', T39, ['r', 'a', 'ab'], { lab: { ...M39, b: 'later', c: 'later', d: 'later' }, cls: { aa: 'pre', aaa: 'pre', aab: 'hit', ab: 'bad' } }), path(2, 3)] },
  ],
  parts: [
    { name: 'Sort and set up', lines: [2, 3], what: 'Sort the numbers. go gets the first allowed index and the amount that is missing.', why: 'The sort makes the early end of the loop safe.' },
    { name: 'Save', lines: [4, 4], what: 'When nothing is missing, save a copy of the path.', why: 'More numbers would only make the sum too big.' },
    { name: 'Loop', lines: [5, 5], what: 'Try the numbers from start on, as long as they fit into rem.', why: 'Earlier numbers would build an old group in a new order. After the first number that is too big, none can fit.' },
    { name: 'Take and undo', lines: [6, 6], what: 'Add the number, call go with the same index and a smaller rem, then remove it.', why: 'The same index allows the number again. The smaller rem makes sure that this ends.' },
    { name: 'Start', lines: [9, 10], what: 'Start with all numbers allowed and the full target missing.', why: 'If nothing fits, out stays empty, and that is the right answer.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which numbers does this call try?', wrong: ['for (let i = 0; i < c.length && c[i] <= rem; i++) {', 'for (let i = start; i < c.length && c[i] < rem; i++) {'], why: ['Smaller numbers come back after bigger ones, so [2, 3, 2] and [3, 2, 2] are saved too.', 'The last number of a group is always equal to rem. This refuses it, so no group is ever finished.'] },
      { line: 6, q: 'Take c[i]. Where does the next call start?', wrong: ['path.push(c[i]); go(i + 1, rem - c[i]); path.pop();', 'path.push(c[i]); go(start, rem - c[i]); path.pop();'], why: ['Each number can then be used only once, and [2, 2, 3] is lost.', 'start does not follow the loop. After a 3 the next call may take a 2 again, so old groups come back.'] },
    ],
  },
  say: [
    'I build each group in the order of the sorted list, so the same group cannot appear in two orders.',
    'A number may be used again. So after index i, the next call starts at i and not at i + 1.',
    'I pass the missing amount down. At 0 I save a copy. If a number is bigger than that amount, the loop ends, because later numbers are bigger too.',
    'The time is exponential. The path holds at most target divided by the smallest number, and that is also the extra space.',
  ],
});

// 40: c = [1, 2, 2, 2, 5] after sorting, target 5. The text under a circle is its index.
const C40 = [1, 2, 2, 2, 5];
const T40 = {
  r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.1, 0.3], b: ['r', 2, 0.32, 0.3], c: ['r', 2, 0.56, 0.3], d: ['r', 2, 0.74, 0.3], e: ['r', 5, 0.94, 0.3],
  ab: ['a', 2, 0.1, 0.62], bb: ['b', 2, 0.32, 0.62], abb: ['ab', 2, 0.1, 0.94],
};
const I40 = { a: 'i = 0', b: 'i = 1', c: 'i = 2', d: 'i = 3', e: 'i = 4', ab: 'i = 1', bb: 'i = 2', abb: 'i = 2' };
// All ways below the 1 when nothing is skipped: three of them read 1, 2, 2.
const D40 = {
  r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.5, 0.3], b: ['a', 2, 0.24, 0.62], c: ['a', 2, 0.66, 0.62], d: ['a', 2, 0.94, 0.62],
  bc: ['b', 2, 0.08, 0.94], bd: ['b', 2, 0.4, 0.94], cd: ['c', 2, 0.66, 0.94],
};
const J40 = { b: 'i = 1', c: 'i = 2', d: 'i = 3', bc: 'i = 2', bd: 'i = 3', cd: 'i = 3' };
const row40 = (label, cls, ptrs) => A(label, C40, { cls: i => cls[i] || '', ptrs });
const ones = n => { let sum = 0, c = 1; for (let j = 0; j <= Math.min(n, 30); j++) { sum += c; c = c * (n - j) / (j + 1); } return Math.round(sum); };   // calls for n ones and target 30
DSA.lesson(40, {
  hand: {
    ask: 'Each place of the list may be used once. Which groups have the sum 5?',
    why: '1 + 2 + 2 = 5 and 5 = 5. There are three 2s to choose from, but the group is the same each time.',
    wrong: [
      [[[1, 2, 2], [1, 2, 2], [1, 2, 2], [5]], 'Two of the three 2s can be chosen in three ways. But all three groups hold the same numbers, so only one counts.'],
      [[[1, 1, 1, 1, 1], [1, 1, 1, 2], [1, 2, 2], [5]], 'This uses the 1 many times, as in problem 39. Here the list has only one 1.'],
      [[[5]], 'This uses each value once. But the list has three 2s, so two of them may be in one group.'],
    ],
  },
  ideas: [
    {
      name: '39 with i + 1', cx: ['O(n × 2ⁿ)', 'O(n)'],
      say: 'Take the code of Combination Sum. Each place may be used only once, so the next call starts at i + 1.',
      code: ['function combinationSum2(c, target) {', '  c.sort((x, y) => x - y);', '  const out = [], path = [];', '  const go = (start, rem) => {', '    if (rem === 0) { out.push([...path]); return; }', '    for (let i = start; i < c.length && c[i] <= rem; i++) {', '      path.push(c[i]); go(i + 1, rem - c[i]); path.pop();', '    }', '  };', '  go(0, target);', '  return out;', '}'],
      fails: { d: { c: [2, 5, 2, 1, 2], target: 5 }, why: 'No place is used twice, and that part is right. But three pairs of 2s can follow the 1, so [1, 2, 2] is saved three times.' },
      learn: 'i + 1 protects a place from being used twice. It does not protect a group from being built twice.',
    },
    {
      name: 'Add a set', cx: ['O(n × 2ⁿ)', 'O(n × 2ⁿ)'],
      say: 'Keep the text of every saved group in a set. Save a new group only when its text is not there yet.',
      code: ['function combinationSum2(c, target) {', '  c.sort((x, y) => x - y);', '  const out = [], path = [], seen = new Set();', '  const go = (start, rem) => {', '    if (rem === 0) {', '      const text = path.join(",");', '      if (!seen.has(text)) { seen.add(text); out.push([...path]); }', '      return;', '    }', '    for (let i = start; i < c.length && c[i] <= rem; i++) {', '      path.push(c[i]); go(i + 1, rem - c[i]); path.pop();', '    }', '  };', '  go(0, target);', '  return out;', '}'],
      slow: { steps: ones, why: 'The table counts calls for a list of ones with target 30. The code tries every choice of places, and all choices of one size give the same group. With 100 ones it never finishes.' },
      learn: 'The repeats must not be built at all.',
    },
  ],
  best: { name: 'Try each value once', cx: ['O(n × 2ⁿ)', 'O(n)'], steps: n => Math.min(n, 30) + 1 },
  sizes: { of: 'ones', n: [10, 20, 30] },
  see: () => [
    { ask: { q: 'The list is sorted, and the path is [1, 2] with the 2 at index 1. rem is 2. Can the group still get a second 2?', right: 'Yes, the next call starts at index 2', wrong: ['Yes, the next call starts at index 1 again', 'No, a value may be used only once'], show: [row40('path is [1, 2]', { 0: 'sel', 1: 'sel' }, [])] },
      note: 'Index 1 is used up. But index 2 is another place with a 2, so it may be taken. Now rem is 0, and [1, 2, 2] is saved.', panels: [tree('the open path is [1, 2, 2]', D40, ['r', 'a', 'b', 'bc'], { lab: J40, cls: { bc: 'hit' }, only: ['r', 'a', 'b', 'bc'] }), path(1, 2, 2)] },
    { note: 'Without a skip, the loops go on to all later 2s. Then three ways down read 1, 2, 2: with the 2s from indexes 1 and 2, from 1 and 3, and from 2 and 3. We want to keep only the first way. So we must find the loops that begin the other two.', panels: [tree('three ways to the same group', D40, [], { lab: J40, cls: { bc: 'hit', bd: 'bad', cd: 'bad' } })] },
    { ask: { q: 'First the loop for the path [1, 2]. It has tried the 2 at index 2 and comes to index 3, which holds a 2 as well. What now?', right: 'Skip it, but stay in the loop', wrong: ['End the loop, nothing new can come', 'Take it, because index 3 is a new place'] },
      note: 'This loop has already tried a 2 for the third number, so another 2 gives the same group. It is the skip of 90: i is bigger than start, and c[i] equals its left neighbour. A bigger number behind it could still fit, so the loop goes on.', panels: [row40('start is 2, i is 3', { 0: 'sel', 1: 'sel', 2: 'pre', 3: 'bad' }, [{ n: 'start', i: 2, c: 'p2' }, { n: 'i', i: 3, c: 'p1' }]), path(1, 2)] },
    { ask: { q: 'The loop reaches the 5 at index 4, and rem is 2. What is different from the skipped 2?', right: 'Too big: here the loop may end', wrong: ['No difference: skip it and stay in the loop', 'It has no equal neighbour, so it is taken'] },
      note: 'So one loop has two tests with two different results. An equal value means: skip this one and go on. A value that is too big means: stop, because all later numbers are at least as big.', panels: [row40('rem is 2', { 0: 'sel', 1: 'sel', 2: 'pre', 3: 'pre', 4: 'bad' }, [{ n: 'start', i: 2, c: 'p2' }, { n: 'i', i: 4, c: 'p1' }]), path(1, 2)] },
    { ask: { q: 'Now one level up: the path is [1], start is 1, and index 1 is done. Which of the other 2s may this loop still try?', right: 'None of them', wrong: ['Only the one at index 2', 'Both, because each is a new place'] },
      note: 'At index 2 and at index 3, i is bigger than start and the left neighbour is equal. So both are skipped, and the way with indexes 2 and 3 never begins. Of the three ways, only the first one is left.', panels: [tree('two cuts leave one way', D40, ['r', 'a'], { lab: J40, cls: { b: 'pre', bc: 'hit', bd: 'bad', c: 'bad', d: 'bad' }, only: ['r', 'a', 'b', 'c', 'd', 'bc', 'bd'] }), path(1)] },
    { ask: { q: 'The branch of 1 is done. The top loop now meets the three 2s. How many of them start a branch?', right: 'One', wrong: ['Three', 'None, they were used after the 1'] },
      note: 'Groups that begin with 2 are new, so the first 2 is tried. It ends at [2, 2] with rem 1, so nothing is saved there. The other two 2s are skipped. Then 5 fits exactly and is saved.', panels: [tree('the open path is [5]', T40, ['r', 'e'], { lab: I40, cls: { a: 'pre', ab: 'pre', abb: 'hit', b: 'pre', bb: 'pre', c: 'bad', d: 'bad', e: 'hit' } }), path(5)] },
  ],
  parts: [
    { name: 'Sort and set up', lines: [2, 4], what: 'Sort the numbers. go gets the first allowed index and the missing amount.', why: 'Both tests in the loop need sorted numbers: the stop and the skip.' },
    { name: 'Save', lines: [5, 5], what: 'When nothing is missing, save a copy of the path.', why: 'All numbers are positive, so a longer path would be too much.' },
    { name: 'Stop or skip', lines: [6, 7], what: 'End the loop at a number that is too big. Skip a value that this loop has tried.', why: 'After a number that is too big nothing fits. After an equal number something else may still fit.' },
    { name: 'Choose and undo', lines: [8, 10], what: 'Add the number, go on behind its index, and remove it.', why: 'i + 1 uses each place once, but another place with the same value stays open.' },
    { name: 'Start', lines: [13, 14], what: 'Start with every place allowed and the full target missing.', why: 'If no group fits, the empty list is returned.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'What do we do with an equal value in the same loop?', wrong: ['if (i > 0 && c[i] === c[i - 1]) continue;', 'if (i > start && c[i] === c[i - 1]) break;'], why: ['This also refuses the second 2 one level deeper, so [1, 2, 2] is lost.', 'This ends the whole loop. The 5 behind the equal 2s is never tried.'] },
      { line: 9, q: 'c[i] is in the path. How does the next call go on?', wrong: ['go(i, rem - c[i]);', 'go(start + 1, rem - c[i]);'], why: ['The same place can be used again, as in 39. Then [1, 1, 1, 2] appears.', 'start does not follow the loop. With [1, 1, 6, 7] and target 8, a 1 can follow the 7, so [7, 1] is saved too.'] },
    ],
  },
  say: [
    'It is Combination Sum with two changes. Each place is used once, so I call with i + 1.',
    'The input has equal numbers, so I sort and skip a value that the same loop has already tried.',
    'A second equal number deeper in the path is fine. That is why the test compares i with start.',
    'If a number is bigger than the missing amount, I stop the loop. The worst case is O(n × 2ⁿ) time and O(n) extra space.',
  ],
});

// 216: k = 2, n = 4. The text under a circle is what is still missing.
const T216 = { r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.2, 0.45], b: ['r', 2, 0.46, 0.45], c: ['r', 3, 0.7, 0.45], d: ['r', 4, 0.94, 0.45], ab: ['a', 2, 0.06, 0.92], ac: ['a', 3, 0.34, 0.92] };
const M216 = { a: 'rem 3', b: 'rem 2', c: 'rem 1', d: 'rem 0', ab: 'rem 1', ac: 'rem 0' };
DSA.lesson(216, {
  hand: {
    ask: 'Take exactly k different numbers from 1 to 9 with the sum n. Which output is right?',
    why: 'Two numbers with the sum 5 are 1 + 4 and 2 + 3. The order inside a group does not count.',
    wrong: [
      [[[1, 4], [2, 3], [5]], 'The 5 alone has the right sum, but it is one number. The group must have exactly two.'],
      [[[1, 4], [2, 3], [3, 2], [4, 1]], '[1, 4] and [4, 1] are the same group. Each group is listed once.'],
    ],
  },
  ideas: [
    {
      name: 'Stop at the sum', cx: ['O(k × 2⁹)', 'O(k)'],
      say: 'Use the pattern of Combination Sum. Try the numbers 1 to 9 in rising order, each once, and save the path when nothing is missing.',
      code: ['function combinationSum3(k, n) {', '  const out = [], path = [];', '  const go = (start, rem) => {', '    if (rem === 0) { out.push([...path]); return; }', '    for (let i = start; i <= 9 && i <= rem; i++) {', '      path.push(i); go(i + 1, rem - i); path.pop();', '    }', '  };', '  go(1, n);', '  return out;', '}'],
      fails: { d: { k: 2, n: 5 }, why: 'The code never looks at k. It saves every group with the right sum, so the 5 alone is saved too.' },
      learn: 'There are two rules now, the size and the sum. A path is saved only when both are right.',
    },
  ],
  best: { name: 'Size first, then sum', cx: ['O(k × 2⁹)', 'O(k)'] },
  see: () => [
    { ask: { q: 'Now k = 2 and n = 4. The path is [1, 2], and rem says that 1 is still missing. What do we do?', right: 'Go back without saving', wrong: ['Add one more number', 'Save it, because it has two numbers'], show: [tree('the open path is [1, 2]', T216, ['r', 'a', 'ab'], { lab: M216, only: ['r', 'a', 'ab'] }), path(1, 2)] },
      note: 'The path is full, so no number may follow. But the sum is not 4, so it is not an answer. A full path always returns, and the sum only decides if it is saved.', panels: [tree('full, but the sum is wrong', T216, ['r', 'a', 'ab'], { lab: M216, cls: { ab: 'bad' }, only: ['r', 'a', 'ab'] }), path(1, 2)] },
    { note: 'The 2 is removed and the loop tries 3. Now the path has two numbers and rem is 0. Both rules hold, so [1, 3] is saved.', panels: [tree('full, and the sum is right', T216, ['r', 'a', 'ac'], { lab: M216, cls: { ab: 'pre', ac: 'hit' }, only: ['r', 'a', 'ab', 'ac'] }), path(1, 3), saved([1, 3])] },
    { ask: { q: 'Back at the top, the 1 is replaced by 2. The path is [2], and rem is 2. What is the smallest number that may follow?', right: '3', wrong: ['1', '2'] },
      note: 'The group of 1 and 2 was already tried below the 1. So we never go back to smaller numbers: the next call gets start = 3. But 3 is more than rem, and all later numbers are bigger still. The loop ends at once.', panels: [tree('nothing fits below the 2', T216, ['r', 'b'], { lab: M216, cls: { a: 'pre', ab: 'pre', ac: 'hit' }, only: ['r', 'a', 'ab', 'ac', 'b'] }), path(2), saved([1, 3])] },
    { ask: { q: 'Later the top loop takes the 4. rem is 0, but the path has only one number. What does the next call do?', right: 'It tries nothing and saves nothing', wrong: ['It saves [4], because the sum is right', 'It adds 5 to get a second number'] },
      note: 'The path is not full, so the save is not reached. The loop does not start either: every number is bigger than 0. So this case needs no test of its own.', panels: [tree('the sum is right, but the path is too short', T216, ['r', 'd'], { lab: M216, cls: { a: 'pre', ab: 'pre', ac: 'hit', b: 'pre', c: 'pre', d: 'bad' } }), path(4), saved([1, 3])] },
    { ask: { q: 'Another input: k = 2 and n = 18. The path is [9], and rem is 9. What does the next call try?', right: 'Nothing, because start is 10', wrong: ['9, because it fits into rem', '1, because all smaller numbers are free'] },
      note: 'So the loop needs two limits. For a small rem, the test i <= rem ends it. For a large rem, the test i <= 9 ends it. Here the answer is an empty list.', panels: [G('1 to 9, the 9 is in the path', [[1, 2, 3, 4, 5, 6, 7, 8, 9].map(v => ({ v, c: v === 9 ? 'sel' : 'out' }))]), path(9)] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'go gets the smallest allowed number and the missing amount.', why: 'Rising numbers build each group in one way only.' },
    { name: 'Full path', lines: [4, 7], what: 'With k numbers in the path, save it if nothing is missing. Return in both cases.', why: 'The size is checked first, so a short path with the right sum is never saved.' },
    { name: 'Loop', lines: [8, 8], what: 'Try the numbers from start up to 9, as long as they fit into rem.', why: 'The numbers rise. If one is more than rem, all later ones are too.' },
    { name: 'Choose and undo', lines: [9, 11], what: 'Add i, go on with i + 1 and a smaller rem, then remove i.', why: 'All numbers must be different, so i may not come again.' },
    { name: 'Start', lines: [14, 15], what: 'Start with 1 as the smallest number and the full sum missing.', why: 'If no group fits, out stays empty.' },
  ],
  build: {
    gaps: [
      { line: 4, q: 'When do we stop adding numbers and look at the sum?', wrong: ['if (path.length === k || rem === 0) {', 'if (path.length >= k && rem === 0) {'], why: ['A short path with the right sum gets in too. For k = 2 and n = 5 the group [5] is saved.', 'A full path with a wrong sum goes on growing. For k = 2 and n = 18 the group [1, 8, 9] is saved.'] },
      { line: 8, q: 'Which numbers does this call try?', wrong: ['for (let i = start; i <= rem; i++) {', 'for (let i = start; i <= 9 && i < rem; i++) {'], why: ['Numbers over 9 get in. For k = 2 and n = 18 the group [1, 17] is saved.', 'The last number of a group is always equal to rem. This refuses it, so nothing is ever saved.'] },
      { line: 10, q: 'i is in the path. How does the next call go on?', wrong: ['go(i, rem - i);', 'go(i + 1, rem - 1);'], why: ['The same number can come twice. For k = 2 and n = 18 the group [9, 9] is saved.', 'rem then counts how many numbers were taken. It must fall by the value of the number, else the sum is never checked.'] },
    ],
  },
  say: [
    'I pick numbers from 1 to 9 in rising order, so each group is built once and no number repeats.',
    'There are two rules. When the path has k numbers I stop, and I save it only if nothing is missing.',
    'The loop ends at 9, or earlier when a number is bigger than the missing amount.',
    'There are at most 2⁹ = 512 paths, so the search is small. The extra space is O(k).',
  ],
});

// 46: a = [1, 2, 3]. Only the branch that begins with 2 is drawn below the first place.
const T46 = {
  r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.14, 0.3], b: ['r', 2, 0.5, 0.3], c: ['r', 3, 0.86, 0.3],
  ba: ['b', 1, 0.34, 0.62], bc: ['b', 3, 0.66, 0.62], bac: ['ba', 3, 0.34, 0.94], bca: ['bc', 1, 0.66, 0.94],
};
const used = (vals, ...ys) => G('used: is the number in the path?', [vals.map((v, i) => ({ v, c: ys[i] ? 'sel' : '' })), vals.map((v, i) => ({ v: ys[i] ? 'yes' : 'no', c: ys[i] ? 'sel' : '' }))], { rh: ['number', 'used'] });
DSA.lesson(46, {
  call: (f, d) => f(d.a),
  hand: {
    ask: 'Which list holds every order of these three numbers?',
    why: 'Each number can stand first, and the other two can follow in two orders. That makes 3 × 2 = 6.',
    wrong: [
      [[[1, 2, 3], [2, 3, 1], [3, 1, 2]], 'This only moves the first number to the end. After a 1 the 3 may come before the 2, so [1, 3, 2] is missing.'],
      [[[1, 2, 3]], 'This treats all orders as the same. Here a different order is a different answer.'],
    ],
  },
  ideas: [
    {
      name: 'A start index', cx: ['O(2ⁿ)', 'O(n)'],
      say: 'Use the start index of Subsets II: after index i, go on with i + 1. Save the path when it holds all numbers.',
      code: ['function permute(a) {', '  const out = [], path = [];', '  const go = start => {', '    if (path.length === a.length) { out.push([...path]); return; }', '    for (let i = start; i < a.length; i++) {', '      path.push(a[i]); go(i + 1); path.pop();', '    }', '  };', '  go(0);', '  return out;', '}'],
      fails: { d: { a: [1, 2, 3] }, why: 'start only moves to the right. After the 2, the 1 can never come, so [2, 1, 3] cannot be built. Only one order is left.' },
      learn: 'Any number may come next, except the ones that are in the path now.',
    },
    {
      name: 'A list of free numbers', cx: ['O(n × n!)', 'O(n²)'],
      say: 'Give each call the numbers that are still free. Try each of them, and pass a new list without it to the next call.',
      code: ['function permute(a) {', '  const out = [], path = [];', '  const go = free => {', '    if (free.length === 0) { out.push([...path]); return; }', '    for (let i = 0; i < free.length; i++) {', '      path.push(free[i]);', '      go(free.filter((x, j) => j !== i));', '      path.pop();', '    }', '  };', '  go(a);', '  return out;', '}'],
      extra: 'It is right. But every call makes a new list of free numbers, and up to n of these lists wait at the same time.',
      learn: 'One yes or no per number is enough: is it in the path?',
    },
  ],
  best: { name: 'One used list', cx: ['O(n × n!)', 'O(n)'] },
  see: () => [
    { ask: { q: 'The path is [2]. Which numbers may stand in the second place?', right: '1 and 3', wrong: ['Only 3', '1, 2 and 3'], show: [used([1, 2, 3], 0, 1, 0), path(2)] },
      note: 'The 1 stands left of the 2 in the input, but in an order it may come after it. So every loop starts at index 0 again. The used list tells which numbers to skip.', panels: [tree('the branch of 2', T46, ['r', 'b'], { only: ['r', 'a', 'b', 'c', 'ba', 'bc'] }), used([1, 2, 3], 0, 1, 0)] },
    { note: 'We take 1, and then only 3 is free. The path has three numbers, so [2, 1, 3] is saved. Each choice changed two things: path got the number, and used got a yes.', panels: [tree('the open path is [2, 1, 3]', T46, ['r', 'b', 'ba', 'bac'], { cls: { bac: 'hit', a: 'pre' }, only: ['r', 'a', 'b', 'c', 'ba', 'bc', 'bac'] }), used([1, 2, 3], 1, 1, 1)] },
    { ask: { q: 'We go back to [2]. Suppose 3 and 1 are removed from path, but used still says yes for 1. What happens next?', right: '3 is taken, and then no number is free', wrong: ['1 is taken again for the second place', '[2, 3, 1] is still found, because path is right'] },
      note: 'path and used say the same thing in two forms, so both must be undone. With used[i] = false the 1 is free again. After 2 and 3 it can take the last place, and [2, 3, 1] is saved.', panels: [tree('the open path is [2, 3, 1]', T46, ['r', 'b', 'bc', 'bca'], { cls: { a: 'pre', ba: 'pre', bac: 'hit', bca: 'hit' } }), used([1, 2, 3], 1, 1, 1)] },
    { ask: { q: 'The first place has 3 choices, the second has 2, the last has 1. How many orders do four numbers have?', right: '24', wrong: ['10', '16'] },
      note: 'Each place has one free number less than the place before it, and the choices multiply: 4 × 3 × 2 × 1 = 24. It is written 4!, and n! for n numbers. Six numbers already give 720 orders.', panels: [G('choices for four numbers', [[4, 3, 2, 1].map(v => ({ v, c: '' }))], { rh: ['choices'], ch: ['place 1', 'place 2', 'place 3', 'place 4'] })] },
  ],
  parts: [
    { name: 'Set up', lines: [2, 3], what: 'used holds one yes or no for each index. go needs no start value.', why: 'Any free number may come next, wherever it stands in the input.' },
    { name: 'Save', lines: [4, 4], what: 'When all places are filled, save a copy of the path.', why: 'An order must use every number.' },
    { name: 'Find a free number', lines: [5, 6], what: 'Go over all indexes from 0 and skip the ones that are in the path.', why: 'A number on the left may still be free, so the loop cannot start later.' },
    { name: 'Choose, explore, undo', lines: [7, 9], what: 'Mark and add the number, fill the other places, then take both changes back.', why: 'After the undo the number is free for a later place.' },
    { name: 'Start', lines: [12, 13], what: 'Start with an empty path and return all orders.', why: 'At the start every number is free.' },
  ],
  build: {
    gaps: [
      { line: 5, q: 'Which indexes does the loop look at?', wrong: ['for (let i = path.length; i < a.length; i++) {'], why: ['Numbers on the left are missed. After the 2 the loop starts at index 1, so [2, 1, 3] is lost.'] },
      { line: 6, q: 'Which numbers must be skipped?', wrong: ['if (path[path.length - 1] === a[i]) continue;', 'if (i < path.length) continue;'], why: ['This stops only the newest number. An older one can come again, so [1, 2, 1] appears.', 'The length of the path does not tell which numbers are in it. [2, 2, 3] appears, and [2, 1, 3] is lost.'] },
      { line: 9, q: 'What must be undone after the call?', wrong: ['path.pop();', 'path.pop(); used.fill(false);'], why: ['The number stays marked. After the first order nothing is free any more, so only one order is found.', 'This also frees numbers that are still in the path. They come a second time, as in [1, 3, 1].'] },
    ],
  },
  say: [
    'I fill the places one by one. For each place I try every number that is not in the path yet.',
    'I cannot use a start index, because a number on the left may come later in the order. So I keep a used list.',
    'After the call I undo both changes: I remove the number from the path and mark it as free.',
    'There are n! orders and each copy costs n, so the time is O(n × n!). The path, the used list and the stack need O(n).',
  ],
});

// 47: nums = [1, 1, 2]. The text under a circle is its index. Each picture draws only the branches it is about.
const T47 = {
  r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.16, 0.3], b: ['r', 1, 0.44, 0.3], c: ['r', 2, 0.82, 0.3],
  ab: ['a', 1, 0.16, 0.62], abc: ['ab', 2, 0.16, 0.94], ca: ['c', 1, 0.7, 0.62], cb: ['c', 1, 0.94, 0.62], cab: ['ca', 1, 0.7, 0.94],
};
const I47 = { a: 'i = 0', b: 'i = 1', c: 'i = 2', ab: 'i = 1', abc: 'i = 2', ca: 'i = 0', cb: 'i = 1', cab: 'i = 1' };
// The two branches of 46 that begin with a 1: the same values below both.
const D47 = {
  r: ['', '[ ]', 0.5, 0], a: ['r', 1, 0.24, 0.45], b: ['r', 1, 0.76, 0.45],
  aa: ['a', 1, 0.08, 0.92], ab: ['a', 2, 0.4, 0.92], ba: ['b', 1, 0.6, 0.92], bb: ['b', 2, 0.92, 0.92],
};
const J47 = { a: 'i = 0', b: 'i = 1', aa: 'i = 1', ab: 'i = 2', ba: 'i = 0', bb: 'i = 2' };
const calls47 = n => { let c = 1, sum = 1; for (let j = n; j > 0; j--) { c *= j; sum += c; } return sum; };   // calls of 46 for n numbers
DSA.lesson(47, {
  hand: {
    ask: 'The 1 stands in the list twice. Which output is right?',
    why: 'Only the place of the 2 can change: third, second or first. The two 1s fill the other places.',
    wrong: [
      [[[1, 1, 2], [1, 2, 1], [1, 1, 2], [1, 2, 1], [2, 1, 1], [2, 1, 1]], 'This counts the two 1s as different numbers. If they change places, the row looks the same.'],
      [[[1, 2], [2, 1]], 'This removes the second 1. But every row must use all three numbers.'],
    ],
  },
  ideas: [
    {
      name: '46 with a set', cx: ['O(n × n!)', 'O(n × n!)'],
      say: 'Use the code of Permutations. Before saving a row, look in a set if the same row is there already.',
      code: ['function permuteUnique(nums) {', '  nums.sort((x, y) => x - y);', '  const out = [], path = [], used = new Array(nums.length).fill(false), seen = new Set();', '  const go = () => {', '    if (path.length === nums.length) {', '      const text = path.join(",");', '      if (!seen.has(text)) { seen.add(text); out.push([...path]); }', '      return;', '    }', '    for (let i = 0; i < nums.length; i++) {', '      if (used[i]) continue;', '      used[i] = true; path.push(nums[i]);', '      go();', '      path.pop(); used[i] = false;', '    }', '  };', '  go();', '  return out;', '}'],
      slow: { steps: calls47, why: 'Eight equal numbers have one order only. This code builds it 40,320 times and throws away all but one.' },
      learn: 'Equal numbers must not be tried twice for the same place.',
    },
    {
      name: 'Skip equal neighbours', cx: ['O(n × n!)', 'O(n)'],
      say: 'Do it as in Subsets II: sort, and skip a number that equals its left neighbour. There is no start here, so test i > 0.',
      code: ['function permuteUnique(nums) {', '  nums.sort((x, y) => x - y);', '  const out = [], path = [], used = new Array(nums.length).fill(false);', '  const go = () => {', '    if (path.length === nums.length) { out.push([...path]); return; }', '    for (let i = 0; i < nums.length; i++) {', '      if (used[i]) continue;', '      if (i > 0 && nums[i] === nums[i - 1]) continue;', '      used[i] = true; path.push(nums[i]);', '      go();', '      path.pop(); used[i] = false;', '    }', '  };', '  go();', '  return out;', '}'],
      fails: { d: { nums: [1, 1, 2] }, why: 'The second 1 is skipped everywhere, also when the first 1 is already in the path. So no path ever gets three numbers, and nothing is saved.' },
      learn: 'The second 1 is sometimes a repeat and sometimes needed. We must tell the two cases apart.',
    },
  ],
  best: { name: 'Is the left copy free?', cx: ['O(n × n!)', 'O(n)'], steps: n => n + 1 },
  sizes: { of: 'equal numbers', n: [3, 5, 8] },
  see: () => [
    { ask: { q: 'First place: the branch of the 1 at index 0 is done, and that 1 is free again. Now the loop comes to the 1 at index 1. Which rows would it build?', right: 'The same rows again', wrong: ['New rows with the other 1 in front', 'None, because the path would stay too short'], show: [used([1, 1, 2], 0, 0, 0), path()] },
      note: 'Read both branches: each begins 1, 1 or 1, 2. Only the indexes differ, so both build the same rows. The second 1 is a repeat here, and we skip it. Note that its left copy is free at this moment.', panels: [tree('both branches that begin with a 1', D47, ['r'], { lab: J47, cls: { a: 'pre', aa: 'pre', ab: 'pre', b: 'bad', ba: 'bad', bb: 'bad' } }), used([1, 1, 2], 0, 0, 0)] },
    { ask: { q: 'Now the path is [1], with the 1 from index 0. For the second place the loop comes to index 1. What is different this time?', right: 'The left copy is in the path', wrong: ['Nothing, so it must be skipped again', 'The loop began at index 1, so it is the first try'] },
      note: 'The loop passed index 0 without trying it, because that 1 is in use. So no 1 was tried for the second place yet. The second 1 is needed, and [1, 1, 2] is saved.', panels: [tree('the open path is [1, 1, 2]', T47, ['r', 'a', 'ab', 'abc'], { lab: I47, cls: { b: 'bad', abc: 'hit' }, only: ['r', 'a', 'b', 'c', 'ab', 'abc'] }), used([1, 1, 2], 1, 1, 1)] },
    { ask: { q: 'Later the path is [2]. The loop for the second place comes to the 1 at index 1. Its left copy, index 0, is free. What does that tell us?', right: 'A 1 was already tried for this place', wrong: ['No row with a 1 has been saved yet', 'The left copy will be tried later in this loop'] },
      note: 'The loop was at the left copy one step ago. It was free, so it was tried and gave [2, 1, 1]. That is the whole test: equal to the left neighbour, and that neighbour is not used. Then skip.', panels: [tree('the second 1 after the 2', T47, ['r', 'c'], { lab: I47, cls: { a: 'pre', b: 'bad', ca: 'pre', cab: 'hit', cb: 'bad' }, only: ['r', 'a', 'b', 'c', 'ca', 'cb', 'cab'] }), used([1, 1, 2], 0, 0, 1)] },
    { ask: { q: 'In which saved rows does the 1 from index 1 stand before the 1 from index 0?', right: 'In no row', wrong: ['Only in rows with the 2 between them', 'Only in the row that begins with the 2'] },
      note: 'If the 1 from index 1 went in first, its left copy would still be free, and then it is skipped. So the copies always go in by index. Each row can be made in two ways, and only one of them is left.', panels: [G('which index fills each place', [[{ v: '0 1 2', c: 'hit' }, { v: '1 0 2', c: 'bad' }], [{ v: '0 2 1', c: 'hit' }, { v: '1 2 0', c: 'bad' }], [{ v: '2 0 1', c: 'hit' }, { v: '2 1 0', c: 'bad' }]], { rh: ['1 1 2', '1 2 1', '2 1 1'], ch: ['saved', 'skipped'] })] },
  ],
  parts: [
    { name: 'Sort and set up', lines: [2, 4], what: 'Bring equal numbers together. Prepare the path and the used list.', why: 'The test looks only at the left neighbour.' },
    { name: 'Save', lines: [5, 5], what: 'When all places are filled, save a copy of the path.', why: 'Every row uses all numbers.' },
    { name: 'Skip', lines: [6, 9], what: 'Skip a number that is in the path. Skip a second copy when its left copy is free.', why: 'A free left copy was tried for this place one step ago.' },
    { name: 'Choose, explore, undo', lines: [10, 12], what: 'Mark and add the number, fill the rest, and take both changes back.', why: 'The test reads used, so a mark that stays would make it wrong.' },
    { name: 'Start', lines: [15, 16], what: 'Start with an empty path and return the rows.', why: 'At the start all numbers are free.' },
  ],
  build: {
    gaps: [
      { line: 7, q: 'What do we do with a number that is in the path?', wrong: ['if (used[i]) break;'], why: ['This ends the loop at the first used number, but free ones may stand further right. For [1, 1, 2] no path gets full, so nothing is saved.'] },
      { line: 9, q: 'When is an equal number only a repeat?', wrong: ['if (i > 0 && nums[i] === nums[i - 1] && !used[i]) continue;', 'if (i > path.length && nums[i] === nums[i - 1]) continue;'], why: ['Here used[i] is always false, because line 7 has checked it. So the second copy is always skipped and nothing is saved.', 'The path length is no start index. After the 2, both 1s are tried for the second place, and [2, 1, 1] comes twice.'] },
      { line: 12, q: 'What must be undone after the call?', wrong: ['path.pop();'], why: ['The number stays marked as used. After the first row nothing is free any more.'] },
    ],
  },
  say: [
    'It is Permutations with a used list, but equal numbers would build the same row more than once.',
    'I sort, so equal numbers are neighbours. If a number equals its left neighbour and that neighbour is free, I skip it.',
    'A free left copy means that this value was already tried for this place. If the left copy is in the path, the second one is needed.',
    'So equal numbers always go in from left to right, and each row is built once. The worst case is O(n × n!) time and O(n) space.',
  ],
});
})();
