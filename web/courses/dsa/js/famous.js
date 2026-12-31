// Famous algorithms (#algos, #a-<id>): every algorithm an interviewer may ask for by name, one page each.
// The animation and the code come from a problem (`num`), an older animation (`anim`), or stand here (`own`: the
// same contract as in js/problems/*.js). `ps`: problems to practise. `vs`: algorithms that are easy to mix up with it.
// lv: 1 must know, 2 good to know, 3 advanced. Rules and check: section 3f of the dsa-course skill.
const FAMOUS = [];
(() => {
const rnd = n => Math.floor(Math.random() * n), letters = (n, abc) => Array.from({ length: n }, () => pick([...abc])).join('');
const add = (g, list) => list.forEach(x => FAMOUS.push(Object.assign({ g }, x)));
const OWN = {};

// ---------- insertion sort ----------
OWN.insertion = {
  fn: 'insertionSort',
  code: [
    'function insertionSort(a) {',
    '  for (let i = 1; i < a.length; i++) {',
    '    const x = a[i];              // the next value to place',
    '    let j = i - 1;',
    '    while (j >= 0 && a[j] > x) {',
    '      a[j + 1] = a[j];           // move the bigger value right',
    '      j--;',
    '    }',
    '    a[j + 1] = x;',
    '  }',
    '  return a;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [5, 2, 8, 1, 4] }, { nums: [1, 2, 4, 3, 5] }, { nums: [3, 1, 3] }],
  gen: () => ({ nums: R(3 + rnd(5), 1, 20) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [3, -1, 3, 0] }, [-1, 0, 3, 3]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length;
    const show = (done, at, c) => [A('nums (green = sorted part)', a, { cls: i => (i === at ? c || 'on' : i < done ? 'hit' : '') })];
    s(1, n ? `The first value, ${a[0]}, is a sorted part of length 1.` : 'The list is empty, so there is nothing to sort.', show(1), []);
    for (let i = 1; i < n; i++) {
      const x = a[i]; let j = i - 1;
      s(3, `Take ${x} from index ${i}. Everything on its left is already sorted.`, show(i, i), [['i', i], ['x', x]]);
      if (a[j] <= x) s(5, `${a[j]} is not bigger than ${x}, so ${x} stays where it is.`, show(i + 1, i, 'sel'), [['i', i], ['x', x]], { ask: { q: `x is ${x} and its left neighbour is ${a[j]}. How many values must move?`, right: 'none', wrong: ['one', 'all of the sorted part'] } });
      while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; s(6, `${a[j]} is bigger than ${x}: copy it from index ${j} to index ${j + 1}. Index ${j} is now free.`, show(i + 1, j, 'out'), [['i', i], ['x', x], ['j', j]]); j--; }
      a[j + 1] = x; s(9, `Put ${x} at index ${j + 1}. The first ${i + 1} values are sorted.`, show(i + 1, j + 1, 'sel'), [['i', i], ['x', x]]);
    }
    s(11, `Sorted: [${a.join(', ')}].`, show(n), [], { end: true }); F.res = a; return F;
  },
};

// ---------- quick sort ----------
OWN.quick = {
  fn: 'quickSort',
  code: [
    'function quickSort(a, lo = 0, hi = a.length - 1) {',
    '  if (lo >= hi) return a;                  // 0 or 1 value',
    '  const mid = (lo + hi) >> 1;',
    '  [a[mid], a[hi]] = [a[hi], a[mid]];       // park the pivot at the end',
    '  const pivot = a[hi];',
    '  let w = lo;                              // place for the next smaller value',
    '  for (let i = lo; i < hi; i++) {',
    '    if (a[i] < pivot) { [a[i], a[w]] = [a[w], a[i]]; w++; }',
    '  }',
    '  [a[w], a[hi]] = [a[hi], a[w]];           // the pivot is now in its final place',
    '  quickSort(a, lo, w - 1);',
    '  quickSort(a, w + 1, hi);',
    '  return a;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [7, 2, 9, 4, 1, 8, 3] }, { nums: [1, 2, 3, 4, 5] }, { nums: [2, 2, 1, 2] }],
  gen: () => ({ nums: R(2 + rnd(7), 1, 20) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [4, 4, 0, -2] }, [-2, 0, 4, 4]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), fixed = new Set();
    const show = (lo, hi, i, w) => [A('nums (violet = the part being sorted, green = final place)', a, { cls: k => (fixed.has(k) ? 'hit' : k === i ? 'on' : k >= lo && k <= hi ? 'sel' : ''), ptrs: w === undefined || w > hi ? [] : [{ n: 'w', i: w, c: 'p2' }] })];
    s(1, `Sort the whole list of ${a.length} value${a.length === 1 ? '' : 's'}.`, show(0, a.length - 1), []);
    const go = (lo, hi) => {
      if (lo >= hi) { if (lo === hi) { fixed.add(lo); s(2, `Only ${a[lo]} is left in this part, so it is in its final place.`, show(lo, hi), [['lo', lo], ['hi', hi]]); } return; }
      const mid = (lo + hi) >> 1, p = a[mid]; [a[mid], a[hi]] = [a[hi], a[mid]];
      s(4, `The part from index ${lo} to ${hi}. The middle value ${p} is the pivot. Park it at index ${hi}.`, show(lo, hi, hi, lo), [['lo', lo], ['hi', hi], ['pivot', p]]);
      let w = lo;
      for (let i = lo; i < hi; i++) {
        const v = a[i], less = v < p, ask = { q: `The pivot is ${p}. Where does ${v} belong?`, right: less ? 'on the left side' : 'on the right side', wrong: [less ? 'on the right side' : 'on the left side'] };
        if (less) { [a[i], a[w]] = [a[w], a[i]]; w++; }
        s(8, less ? `${v} is smaller than ${p}: put it at index ${w - 1}, then w moves to ${w}.` : `${v} is not smaller than ${p}: leave it. w stays at ${w}.`, show(lo, hi, less ? w - 1 : i, w), [['i', i], ['w', w], ['pivot', p]], { ask });
      }
      [a[w], a[hi]] = [a[hi], a[w]]; fixed.add(w);
      s(10, `Put the pivot ${p} at index ${w}. Smaller values are on its left, all others on its right. It never moves again.`, show(lo, hi), [['w', w], ['pivot', p]]);
      go(lo, w - 1); go(w + 1, hi);
    };
    go(0, a.length - 1);
    s(13, `Sorted: [${a.join(', ')}].`, show(0, -1), [], { end: true }); F.res = a; return F;
  },
};

// ---------- heap sort ----------
OWN.heapsort = {
  fn: 'heapSort',
  code: [
    'function heapSort(a) {',
    '  const n = a.length;',
    '  for (let i = (n >> 1) - 1; i >= 0; i--) sink(a, i, n);   // heapify',
    '  for (let end = n - 1; end > 0; end--) {',
    '    [a[0], a[end]] = [a[end], a[0]];       // the biggest value goes to the end',
    '    sink(a, 0, end);',
    '  }',
    '  return a;',
    '}',
    'function sink(a, i, size) {',
    '  for (;;) {',
    '    const l = 2 * i + 1, r = l + 1;        // the two children',
    '    let big = i;',
    '    if (l < size && a[l] > a[big]) big = l;',
    '    if (r < size && a[r] > a[big]) big = r;',
    '    if (big === i) return;                 // parent is the biggest: done',
    '    [a[i], a[big]] = [a[big], a[i]];',
    '    i = big;',
    '  }',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [4, 1, 7, 3, 9, 5] }, { nums: [1, 2, 3, 4] }, { nums: [2, 2, 1] }],
  gen: () => ({ nums: R(2 + rnd(6), 1, 20) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [5, -3, 5, 0] }, [-3, 0, 5, 5]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let size = n;
    const show = on => [TR('the heap as a tree', buildTree(a.slice(0, size)), i => (on.includes(i) ? 'on' : '')), A('the same values in the array (green = final place)', a, { cls: i => (i >= size ? 'hit' : on.includes(i) ? 'on' : '') })];
    const sink = i => { for (;;) {
      const l = 2 * i + 1, r = l + 1; let big = i; if (l < size && a[l] > a[big]) big = l; if (r < size && a[r] > a[big]) big = r;
      if (l >= size) return;
      const kids = r < size ? `${a[l]} and ${a[r]}` : `${a[l]}`;
      if (big === i) { s(16, `${a[i]} is not smaller than its child${r < size ? 'ren' : ''} ${kids}. It stays.`, show([i]), [['i', i], ['size', size]]); return; }
      const ask = { q: `${a[i]} has the child${r < size ? 'ren' : ''} ${kids}. What happens?`, right: `it changes places with ${a[big]}`, wrong: ['it stays', ...(r < size && a[l] !== a[r] ? [`it changes places with ${a[big === l ? r : l]}`] : [])] };
      [a[i], a[big]] = [a[big], a[i]]; s(17, `${a[i]} is the biggest of the three, so it moves up and ${a[big]} sinks to index ${big}.`.replace('of the three', r < size ? 'of the three' : 'of the two').replace('biggest of the two', 'bigger of the two'), show([i, big]), [['i', i], ['big', big], ['size', size]], { ask }); i = big;
    } };
    s(2, n ? 'Read the array as a tree: the children of index i are at 2i + 1 and 2i + 2. No extra memory is needed.' : 'The list is empty, so there is nothing to sort.', show([]), [['n', n]]);
    for (let i = (n >> 1) - 1; i >= 0; i--) { s(3, `Heapify: let ${a[i]} at index ${i} sink. The parts below it are heaps already.`, show([i]), [['i', i], ['size', size]]); sink(i); }
    for (let end = n - 1; end > 0; end--) { [a[0], a[end]] = [a[end], a[0]]; size = end; s(5, `The top ${a[end]} is the biggest value left. Swap it to index ${end} and take it out of the heap.`, show([0]), [['end', end], ['size', size]]); sink(0); }
    size = 0; s(8, `Sorted: [${a.join(', ')}].`, show([]).slice(1), [], { end: true }); F.res = a; return F;
  },
};

// ---------- KMP ----------
const firstAt = d => { for (let i = 0; i + d.word.length <= d.text.length; i++) if (d.text.slice(i, i + d.word.length) === d.word) return i; return -1; };
OWN.kmp = {
  fn: 'kmp',
  code: [
    'function kmp(text, word) {',
    '  const fall = Array(word.length).fill(0);',
    '  for (let i = 1, k = 0; i < word.length; i++) {',
    '    while (k > 0 && word[i] !== word[k]) k = fall[k - 1];',
    '    if (word[i] === word[k]) k++;',
    '    fall[i] = k;               // longest shorter start that also ends at i',
    '  }',
    '  for (let i = 0, k = 0; i < text.length; i++) {',
    '    while (k > 0 && text[i] !== word[k]) k = fall[k - 1];',
    '    if (text[i] === word[k]) k++;',
    '    if (k === word.length) return i - k + 1;',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.text, d.word), presets: [{ text: 'ababac', word: 'abac' }, { text: 'aaaab', word: 'aab' }, { text: 'abcabd', word: 'abe' }],
  gen: () => ({ text: letters(3 + rnd(8), 'aab'), word: letters(1 + rnd(4), 'aab') }), tests: [[{ text: '', word: 'a' }, -1], [{ text: 'abc', word: 'abc' }, 0], [{ text: 'aabaabaaf', word: 'aabaaf' }, 3]],
  brute: firstAt,
  run(d) {
    const { text, word } = d, m = word.length, fall = Array(m).fill(0), F = [], s = rec(F);
    const table = (i, k) => [A('word', [...word], { cls: x => (x === i ? 'on' : x < k ? 'sel' : '') }), A('fall', fall, { cls: x => (x === i ? 'on' : '') })];
    s(2, `First a table for the word "${word}". fall[0] is 0: one letter has no shorter start to fall back to.`, table(0, 0), [['m', m]]);
    for (let i = 1, k = 0; i < m; i++) {
      while (k > 0 && word[i] !== word[k]) { const was = k; k = fall[k - 1]; s(4, `After "${word.slice(0, was)}" the word goes on with "${word[was]}", not with "${word[i]}". Fall back to k = ${k}.`, table(i, k), [['i', i], ['k', k]]); }
      if (word[i] === word[k]) k++;
      fall[i] = k; s(6, k ? `"${word.slice(0, i + 1)}" ends with "${word.slice(0, k)}", and the word starts with it too. So fall[${i}] = ${k}.` : `No shorter start of the word ends at index ${i}. So fall[${i}] = 0.`, table(i, k), [['i', i], ['k', k]]);
    }
    const show = (i, k, c) => [A('text', [...text], { cls: x => (x === i ? c || 'on' : x < i && x >= i - k ? 'sel' : ''), ptrs: [{ n: 'i', i, c: 'p1' }] }), A(`word (violet = ${k} matched)`, [...word], { cls: x => (x < k ? 'sel' : '') }), A('fall', fall)];
    for (let i = 0, k = 0; i < text.length; i++) {
      while (k > 0 && text[i] !== word[k]) { const was = k; k = fall[k - 1]; s(9, `"${text[i]}" is not "${word[was]}". ${was === 1 ? 'One letter matched' : `The last ${was} letters matched`}, ${k ? `and their end "${word.slice(0, k)}" is a start of the word. Keep ${k}` : 'but no end of that is a start of the word. Keep 0'}. i does not go back.`, show(i, k, 'bad'), [['i', i], ['k', k]], { ask: { q: `${was} letter${was === 1 ? '' : 's'} matched, then "${text[i]}" does not fit. How many matched letters stay?`, right: String(k), wrong: [String(was), String(k + 1 === was ? k + 2 : k + 1)] } }); }
      const hit = text[i] === word[k]; if (hit) k++;
      s(10, hit ? `"${text[i]}" fits: ${k} of ${m} letters match now.` : `"${text[i]}" is not the first letter "${word[0]}". Go to the next letter.`, show(i, hit ? k - 1 : 0, hit ? 'hit' : 'out'), [['i', i], ['k', k]], hit ? { ask: { q: `${k - 1} letter${k === 2 ? '' : 's'} matched. The next letter of the text is "${text[i]}". What is k now?`, right: String(k), wrong: [String(k - 1), String(k + 1)] } } : { ask: { q: `No letter is matched. The next letter of the text is "${text[i]}". What is k now?`, right: '0', wrong: ['1', '2'] } });
      if (k === m) { const at = i - k + 1; s(11, `All ${m} letter${m === 1 ? '' : 's'} match. The word starts at index ${i} − ${k} + 1 = ${at}.`, [A('text', [...text], { cls: x => (x >= at && x <= i ? 'hit' : '') })], [['answer', at]], { end: true }); F.res = at; return F; }
    }
    s(13, `The text has ended, and "${word}" was not found. Return −1.`, [A('text', [...text], { cls: () => 'out' })], [['answer', -1]], { end: true }); F.res = -1; return F;
  },
};

// ---------- Rabin–Karp ----------
OWN.rabin = {
  fn: 'rabinKarp',
  code: [
    'function rabinKarp(text, word) {',
    '  const B = 26, M = 997, m = word.length;    // long texts: a bigger prime M',
    '  if (m > text.length) return -1;',
    '  const code = (s, i) => s.charCodeAt(i) - 96;',
    '  let want = 0, have = 0, top = 1;',
    '  for (let i = 0; i < m; i++) {',
    '    want = (want * B + code(word, i)) % M;',
    '    have = (have * B + code(text, i)) % M;',
    '    if (i > 0) top = (top * B) % M;          // the weight of the first letter',
    '  }',
    '  for (let i = 0; ; i++) {',
    '    if (have === want && text.startsWith(word, i)) return i;',
    '    if (i + m >= text.length) return -1;',
    '    have = (have + M - (code(text, i) * top) % M) % M;     // first letter out',
    '    have = (have * B + code(text, i + m)) % M;             // next letter in',
    '  }',
    '}',
  ],
  call: (f, d) => f(d.text, d.word), presets: [{ text: 'cabcab', word: 'bca' }, { text: 'cupbig', word: 'big' }, { text: 'abcd', word: 'bd' }],
  gen: () => ({ text: letters(3 + rnd(8), 'abc'), word: letters(1 + rnd(3), 'abc') }), tests: [[{ text: '', word: 'a' }, -1], [{ text: 'abc', word: 'abc' }, 0], [{ text: 'zzzzy', word: 'zzy' }, 2]],
  brute: firstAt,
  run(d) {
    const { text, word } = d, B = 26, M = 997, m = word.length, n = text.length, F = [], s = rec(F), code = (t, i) => t.charCodeAt(i) - 96;
    if (m > n) { s(3, 'The word is longer than the text, so it cannot be inside. Return −1.', [A('text', [...text]), A('word', [...word])], [['answer', -1]], { end: true }); F.res = -1; return F; }
    let want = 0, have = 0, top = 1;
    const show = (i, c) => [A('text (violet = the window)', [...text], { cls: x => (x >= i && x < i + m ? c || 'sel' : '') }), A('word', [...word])];
    s(2, `Turn every window of ${m} letter${m === 1 ? '' : 's'} into one number. Then compare numbers, not letters.`, show(0), [['m', m]]);
    for (let i = 0; i < m; i++) { want = (want * B + code(word, i)) % M; have = (have * B + code(text, i)) % M; if (i > 0) top = (top * B) % M; s(8, `Read letter ${i + 1}: the word adds "${word[i]}", the first window adds "${text[i]}". Each step: old number × 26 + the place of the letter in the alphabet. Keep the remainder after dividing by ${M}.`, show(0), [['want', want], ['have', have]]); }
    for (let i = 0; ; i++) {
      const same = have === want, real = same && text.startsWith(word, i), ask = { q: `The word has the number ${want}, this window has ${have}. What do you know?`, right: same ? 'they may be equal: compare the letters' : 'they are different for sure', wrong: [same ? 'they are different for sure' : 'they may be equal: compare the letters', 'they are equal for sure'] };
      if (real) { s(12, `Both numbers are ${want}, and the letters are the same too. The word starts at index ${i}.`, show(i, 'hit'), [['want', want], ['have', have]], { ask, end: true }); F.res = i; return F; }
      s(12, same ? `Both numbers are ${want}, but the letters differ: two texts can share a number. Go on.` : `${have} is not ${want}. Different numbers mean different letters, so this window is out.`, show(i, 'out'), [['i', i], ['want', want], ['have', have]], { ask });
      if (i + m >= n) { s(13, 'There is no further window. Return −1.', show(n, 'out'), [['answer', -1]], { end: true }); F.res = -1; return F; }
      have = (have + M - (code(text, i) * top) % M) % M; have = (have * B + code(text, i + m)) % M;
      s(15, `Slide: take "${text[i]}" out, multiply by 26, add "${text[i + m]}", keep the remainder by ${M}. The new number is ${have}. This cost the same for any window length.`, show(i + 1), [['i', i + 1], ['want', want], ['have', have]]);
    }
  },
};

// ---------- segment tree ----------
const show8 = v => (v === Infinity ? '∞' : v);
OWN.segment = {
  fn: 'SegmentTree',
  code: [
    'class SegmentTree {                          // the smallest value of any range',
    '  constructor(nums) {',
    '    this.n = nums.length;',
    '    this.t = Array(4 * this.n).fill(Infinity);',
    '    nums.forEach((v, i) => this.update(i, v));',
    '  }',
    '  update(i, value, node = 1, lo = 0, hi = this.n - 1) {',
    '    if (lo === hi) { this.t[node] = value; return; }',
    '    const mid = (lo + hi) >> 1;',
    '    if (i <= mid) this.update(i, value, 2 * node, lo, mid);',
    '    else this.update(i, value, 2 * node + 1, mid + 1, hi);',
    '    this.t[node] = Math.min(this.t[2 * node], this.t[2 * node + 1]);',
    '  }',
    '  query(l, r, node = 1, lo = 0, hi = this.n - 1) {',
    '    if (r < lo || hi < l) return Infinity;       // nothing of the range is here',
    '    if (l <= lo && hi <= r) return this.t[node]; // all of this part is wanted',
    '    const mid = (lo + hi) >> 1;',
    '    return Math.min(this.query(l, r, 2 * node, lo, mid),',
    '                    this.query(l, r, 2 * node + 1, mid + 1, hi));',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, { init: [d.nums], ops: d.ops }), presets: [{ nums: [5, 2, 7, 4], ops: [['query', 0, 2], ['update', 1, 9], ['query', 0, 2]] }, { nums: [3, 8, 6], ops: [['query', 1, 2], ['update', 2, 1], ['query', 0, 2]] }, { nums: [4], ops: [['query', 0, 0], ['update', 0, 6], ['query', 0, 0]] }],
  gen: () => { const n = 1 + rnd(6); return { nums: R(n, 1, 20), ops: Array.from({ length: 3 }, () => { if (Math.random() < 0.4) return ['update', rnd(n), 1 + rnd(20)]; const l = rnd(n); return ['query', l, l + rnd(n - l)]; }) }; },
  tests: [[{ nums: [2], ops: [['query', 0, 0]] }, [2]], [{ nums: [3, 1, 2], ops: [['query', 0, 2], ['update', 1, 5], ['query', 0, 2]] }, [1, null, 2]], [{ nums: [4, 4, 0, 9], ops: [['query', 0, 1], ['query', 3, 3]] }, [4, 9]]],
  brute: d => { const a = d.nums.slice(); return d.ops.map(([k, x, y]) => { if (k === 'update') { a[x] = y; return null; } return a.slice(x, y + 1).sort((p, q) => p - q)[0]; }); },
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F), out = [], nodes = [], key = {};
    const make = (node, lo, hi, dep) => { const id = nodes.length, mid = (lo + hi) >> 1; nodes.push({ lo, hi, y: dep, l: -1, r: -1, v: 0 }); key[node] = id; if (lo < hi) { nodes[id].l = make(2 * node, lo, mid, dep + 1); nodes[id].r = make(2 * node + 1, mid + 1, hi, dep + 1); } nodes[id].x = lo + hi; return id; };
    make(1, 0, n - 1, 0);
    const fill = id => { const x = nodes[id]; x.v = x.l < 0 ? a[x.lo] : Math.min(fill(x.l), fill(x.r)); return x.v; }; fill(0);
    const span = x => (x.lo === x.hi ? `index ${x.lo}` : `${x.lo} to ${x.hi}`), part = x => (x.lo === x.hi ? 'The leaf of ' : 'The part ') + span(x);
    const show = (cls, lo = 0, hi = -1) => [TR('each node holds the smallest value of its part', { nodes, root: 0 }, i => cls[i] || '', i => (nodes[i].lo === nodes[i].hi ? `[${nodes[i].lo}]` : `[${nodes[i].lo}–${nodes[i].hi}]`)), A('nums', a, { cls: i => (i >= lo && i <= hi ? 'sel' : '') })];
    s(5, `Build the tree. ${n === 1 ? `There is one value, so the root is also the only leaf: ${nodes[0].v}.` : `The root holds the smallest of all ${n} values: ${nodes[0].v}. Each child covers one half.`}`, show({ 0: 'on' }), [['n', n]]);
    for (const [k, x, y] of d.ops) {
      if (k === 'update') {
        a[x] = y; const cls = {}; const up = id => { const q = nodes[id]; if (q.l < 0) { q.v = y; cls[id] = 'on'; s(8, `update(${x}, ${y}): go down to the leaf of index ${x} and write ${y}.`, show({ ...cls }, x, x), [['i', x], ['value', y]]); return; } up(x <= nodes[q.l].hi ? q.l : q.r); const was = q.v; q.v = Math.min(nodes[q.l].v, nodes[q.r].v); cls[id] = 'on'; s(12, `Back up: the part ${span(q)} is now the smaller of ${nodes[q.l].v} and ${nodes[q.r].v}, so ${q.v}${was === q.v ? ' as before' : ''}.`, show({ ...cls }, x, x), [['i', x], ['value', y]]); };
        up(0); out.push(null); continue;
      }
      const cls = {}, used = [];
      const ask = id => { const q = nodes[id];
        if (y < q.lo || q.hi < x) { cls[id] = 'out'; s(15, `${part(q)} has nothing of ${x} to ${y}. It answers ∞, which never wins a minimum.`, show({ ...cls }, x, y), [['l', x], ['r', y]]); return Infinity; }
        if (x <= q.lo && q.hi <= y) { cls[id] = 'hit'; used.push(q.v); s(16, `${part(q)} is completely inside ${x} to ${y}. Take its ${q.v} and do not go deeper.`, show({ ...cls }, x, y), [['l', x], ['r', y]], { ask: { q: `The query asks for ${x} to ${y}. This node covers ${span(q)}. What now?`, right: 'use its value and stop here', wrong: ['go down to its children', 'skip it'] } }); return q.v; }
        cls[id] = 'on'; s(17, `${part(q)} is only partly inside ${x} to ${y}. Ask both children.`, show({ ...cls }, x, y), [['l', x], ['r', y]]); return Math.min(ask(q.l), ask(q.r)); };
      const v = ask(0); out.push(v); s(used.length > 1 ? 18 : 16, `query(${x}, ${y}) = ${v}${used.length > 1 ? `, the smallest of ${used.join(', ')}` : ''}.`, show({ ...cls }, x, y), [['answer', v]]);
    }
    s(1, `Done. The results in order: ${out.map(v => (v === null ? '–' : v)).join(', ')}. Each call touched only about log n levels.`, show({}), [], { end: true }); F.res = out; return F;
  },
};

// ---------- Bellman–Ford ----------
const names = i => String.fromCharCode(65 + i);
const ring = (n, f) => circ(n).map((p, i) => Object.assign({ id: i, v: names(i) }, p, f(i)));
OWN.bellman = {
  fn: 'bellmanFord',
  code: [
    'function bellmanFord(n, edges, start) {',
    '  const dist = Array(n).fill(Infinity);',
    '  dist[start] = 0;',
    '  for (let round = 1; round < n; round++) {',
    '    let changed = false;',
    '    for (const [a, b, w] of edges) {',
    '      if (dist[a] + w < dist[b]) { dist[b] = dist[a] + w; changed = true; }',
    '    }',
    '    if (!changed) break;                       // nothing got better: done early',
    '  }',
    '  for (const [a, b, w] of edges) {',
    '    if (dist[a] + w < dist[b]) return null;    // a cycle that gets cheaper forever',
    '  }',
    '  return dist;',
    '}',
  ],
  call: (f, d) => { const r = f(d.n, d.edges, d.start); return r && r.map(show8); },
  presets: [{ n: 4, edges: [[0, 1, 5], [2, 1, -3], [0, 2, 4], [1, 3, 2]], start: 0 }, { n: 3, edges: [[0, 1, 1], [1, 2, -2], [2, 1, 1]], start: 0 }, { n: 3, edges: [[0, 1, 2]], start: 0 }],
  gen: () => { const n = 2 + rnd(4), seen = new Set(), edges = []; for (let k = 0; k < 2 + rnd(6); k++) { const a = rnd(n), b = rnd(n); if (a === b || seen.has(a * 9 + b)) continue; seen.add(a * 9 + b); edges.push([a, b, rnd(10) - 2]); } return { n, edges, start: 0 }; },
  tests: [[{ n: 1, edges: [], start: 0 }, [0]], [{ n: 2, edges: [[1, 0, 1]], start: 0 }, [0, '∞']], [{ n: 2, edges: [[0, 1, 1], [1, 0, -2]], start: 0 }, null]],
  brute: d => { const D = Array.from({ length: d.n }, (_, i) => Array.from({ length: d.n }, (_, j) => (i === j ? 0 : Infinity))); d.edges.forEach(([a, b, w]) => { D[a][b] = Math.min(D[a][b], w); }); for (let k = 0; k < d.n; k++) for (let i = 0; i < d.n; i++) for (let j = 0; j < d.n; j++) D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]); for (let k = 0; k < d.n; k++) if (D[k][k] < 0 && D[d.start][k] < Infinity) return null; return D[d.start].map(show8); },
  run(d) {
    const { n, edges, start } = d, dist = Array(n).fill(Infinity), F = [], s = rec(F); dist[start] = 0;
    const show = (k, c) => [GR('graph (an arrow shows its cost)', ring(n, i => ({ c: k >= 0 && edges[k][1] === i ? c : i === start ? 'pre' : '', lab: show8(dist[i]) })), edges.map(([a, b, w], i) => ({ a, b, w, dir: true, c: i === k ? 'on' : '' }))), A('cheapest known cost', dist.map((v, i) => `${names(i)} ${show8(v)}`))];
    s(3, `Only the start ${names(start)} is known, with cost 0. All others are ∞.`, show(-1), [['n', n]]);
    for (let round = 1; round < n; round++) {
      let changed = false;
      edges.forEach(([a, b, w], k) => {
        const was = dist[b], now = dist[a] + w, ok = now < was, ask = dist[a] === Infinity ? {} : { ask: { q: `${names(a)} costs ${dist[a]}, the arrow ${names(a)}→${names(b)} costs ${w}, and ${names(b)} is ${show8(was)}. What is ${names(b)} after this step?`, right: String(show8(ok ? now : was)), wrong: [String(show8(ok ? was : now === was ? was + 1 : now))] } };
        if (ok) { dist[b] = now; changed = true; }
        s(7, dist[a] === Infinity ? `Round ${round}: ${names(a)} is not reached yet, so ${names(a)}→${names(b)} cannot help.` : ok ? `Round ${round}: ${names(a)}→${names(b)} gives ${now - w} + ${w} = ${now}. That is less than ${show8(was)}, so write it down.`.replace('+ -', '− ') : `Round ${round}: ${names(a)}→${names(b)} gives ${now}. ${names(b)} already has ${was}, so nothing changes.`, show(k, ok ? 'hit' : 'out'), [['round', round], ['changed', changed]], ask);
      });
      if (!changed) { s(9, `Round ${round} changed nothing. More rounds would not change anything either, so stop.`, show(-1), [['round', round]]); break; }
    }
    const bad = edges.findIndex(([a, b, w]) => dist[a] + w < dist[b]);
    if (bad >= 0) { const [a, b] = edges[bad]; s(12, `After ${n - 1} round${n === 2 ? '' : 's'}, ${names(a)}→${names(b)} still makes ${names(b)} cheaper. So there is a cycle with a negative sum, and no cheapest cost exists. Return null.`, show(bad, 'bad'), [['answer', 'null']], { end: true }); F.res = null; return F; }
    s(14, `No arrow can improve anything. The cheapest costs are ${dist.map((v, i) => `${names(i)} ${show8(v)}`).join(', ')}.`, show(-1), [], { end: true }); F.res = dist.map(show8); return F;
  },
};

// ---------- Kruskal ----------
OWN.kruskal = {
  fn: 'kruskal', uses: ['DSU'],
  code: [
    'function kruskal(n, edges) {',
    '  const sorted = edges.slice().sort((x, y) => x[2] - y[2]);',
    '  const groups = new DSU(n);                 // Union-Find: who is connected?',
    '  let total = 0, used = 0;',
    '  for (const [a, b, w] of sorted) {',
    '    if (!groups.union(a, b)) continue;       // same group: this edge makes a cycle',
    '    total += w;',
    '    used++;',
    '    if (used === n - 1) break;               // the tree is complete',
    '  }',
    '  return used === n - 1 ? total : -1;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges), presets: [{ n: 5, edges: [[0, 1, 4], [1, 2, 2], [0, 2, 1], [2, 3, 7], [3, 4, 3], [1, 3, 5]] }, { n: 4, edges: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]] }, { n: 3, edges: [[0, 1, 2]] }],
  gen: () => { const n = 2 + rnd(4), edges = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.random() < 0.65 && edges.length < 8) edges.push([a, b, 1 + rnd(9)]); return { n, edges: edges.sort(() => Math.random() - 0.5) }; },
  tests: [[{ n: 1, edges: [] }, 0], [{ n: 2, edges: [] }, -1], [{ n: 3, edges: [[0, 1, 5], [1, 2, 1], [0, 2, 2]] }, 3]],
  // Slow and independent: every choice of n − 1 edges that connects all nodes.
  brute: d => { let best = -1; const E = d.edges; for (let mask = 0; mask < 1 << E.length; mask++) { const use = E.filter((_, i) => mask >> i & 1); if (use.length !== d.n - 1) continue; const seen = new Set([0]); for (let k = 0; k < d.n; k++) use.forEach(([a, b]) => { if (seen.has(a)) seen.add(b); if (seen.has(b)) seen.add(a); }); const sum = use.reduce((x, e) => x + e[2], 0); if (seen.size === d.n && (best < 0 || sum < best)) best = sum; } return best; },
  run(d) {
    const { n } = d, E = d.edges.slice().sort((x, y) => x[2] - y[2]), g = Array.from({ length: n }, (_, i) => i), state = E.map(() => ''), F = [], s = rec(F); let total = 0, used = 0;
    const groups = () => [...new Set(g)].map(x => g.map((y, i) => (y === x ? names(i) : '')).filter(Boolean).join(' '));
    const show = k => [GR('graph (green = in the tree)', ring(n, i => ({ c: k >= 0 && E[k].slice(0, 2).includes(i) ? 'on' : '' })), E.map(([a, b, w], i) => ({ a, b, w, c: i === k && !state[i] ? 'on' : state[i] }))), L('groups', groups())];
    s(2, E.length ? `Sort the edges by cost: ${E.map(e => `${names(e[0])}${names(e[1])} ${e[2]}`).join(', ')}. Try the cheapest first.` : 'There are no edges.', show(-1), [['total', 0], ['used', 0]]);
    s(3, `At the start every node is a group of its own: ${n} group${n === 1 ? '' : 's'}.`, show(-1), [['total', 0], ['used', 0]]);
    for (let k = 0; k < E.length && used < n - 1; k++) {
      const [a, b, w] = E[k], nm = `${names(a)}–${names(b)}`, same = g[a] === g[b], ask = { q: `The next edge is ${nm} with cost ${w}. The groups are: ${groups().join(' | ')}. Take it?`, right: same ? 'no, both ends are connected already' : 'yes, it joins two groups', wrong: [same ? 'yes, it joins two groups' : 'no, both ends are connected already'] };
      if (same) { state[k] = 'out'; s(6, `${nm} costs ${w}, but ${names(a)} and ${names(b)} are in one group. The edge would close a cycle, so skip it.`, show(k), [['total', total], ['used', used]], { ask }); continue; }
      const from = g[b], to = g[a]; g.forEach((x, i) => { if (x === from) g[i] = to; }); state[k] = 'hit'; total += w; used++;
      s(7, `${nm} costs ${w} and joins two groups. Take it: total ${total}, ${used} of ${n - 1} edge${n === 2 ? '' : 's'}.`, show(k), [['total', total], ['used', used]], { ask });
    }
    const ok = used === n - 1; F.res = ok ? total : -1;
    s(11, ok ? `${used} edge${used === 1 ? '' : 's'} connect${used === 1 ? 's' : ''} all ${n} node${n === 1 ? '' : 's'}. The smallest total is ${total}.` : `No edges are left, but there are still ${groups().length} groups. The graph is not connected: return −1.`, show(-1), [['total', total], ['used', used]], { end: true }); return F;
  },
};


// ---------- counting sort ----------
OWN.counting = {
  fn: 'countingSort',
  code: [
    'function countingSort(a) {',
    '  if (a.length === 0) return [];',
    '  const max = Math.max(...a);',
    '  const count = Array(max + 1).fill(0);      // one counter for each value 0 to max',
    '  for (const x of a) count[x]++;',
    '  const out = [];',
    '  for (let v = 0; v <= max; v++) {',
    '    for (let c = 0; c < count[v]; c++) out.push(v);',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [4, 1, 3, 1, 0, 4] }, { nums: [2, 2, 2] }, { nums: [7, 0] }],
  gen: () => ({ nums: R(1 + rnd(8), 0, 7) }), tests: [[{ nums: [] }, []], [{ nums: [0] }, [0]], [{ nums: [5, 0, 5, 2] }, [0, 2, 5, 5]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums, F = [], s = rec(F), out = [];
    if (!a.length) { s(2, 'The list is empty, so there is nothing to sort.', [A('nums', [])], [], { end: true }); F.res = []; return F; }
    const max = Math.max(...a), count = Array(max + 1).fill(0);
    const show = (i, v, c) => [A('nums', a, { cls: k => (k === i ? 'on' : i !== null && k < i ? 'pre' : '') }), A('count (the index is the value)', count, { cls: k => (k === v ? c || 'on' : '') }), L('out', out)];
    s(4, `The biggest value is ${max}. Make ${max + 1} counter${max ? 's' : ''}, one for each value from 0 to ${max}.`, show(null), [['max', max]]);
    a.forEach((x, i) => { count[x]++; s(5, `Read ${x}: add 1 to count[${x}]. It is ${count[x]} now. No values were compared.`, show(i, x), [['x', x]]); });
    for (let v = 0; v <= max; v++) {
      const n = count[v]; for (let c = 0; c < n; c++) out.push(v);
      s(n ? 8 : 7, n ? `count[${v}] is ${n}: write ${v} ${n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times'}.` : `count[${v}] is 0: the list has no ${v}, so write nothing.`, show(null, v, n ? 'hit' : 'out'), [['v', v]], { ask: { q: `count[${v}] is ${n}. How many values are written in this step?`, right: String(n), wrong: [String(n + 1), n === 0 ? '2' : '0'] } });
    }
    s(10, `Sorted: [${out.join(', ')}].`, [A('out', out, { cls: () => 'hit' })], [], { end: true }); F.res = out; return F;
  },
};

// ---------- strongly connected components (Kosaraju) ----------
OWN.scc = {
  fn: 'strongGroups',
  code: [
    'function strongGroups(n, edges) {',
    '  const out = Array.from({ length: n }, () => []);    // where the arrows go',
    '  const back = Array.from({ length: n }, () => []);   // where they come from',
    '  for (const [a, b] of edges) { out[a].push(b); back[b].push(a); }',
    '',
    '  const walk = (a, next, seen, list) => {             // DFS from a',
    '    seen.add(a);',
    '    for (const b of next[a]) if (!seen.has(b)) walk(b, next, seen, list);',
    '    list.push(a);                                     // all ways from a are done',
    '    return list;',
    '  };',
    '  const seen = new Set(), order = [];',
    '  for (let a = 0; a < n; a++) if (!seen.has(a)) walk(a, out, seen, order);',
    '',
    '  const placed = new Set(), groups = [];',
    '  for (const a of order.reverse()) {                  // done last comes first',
    '    if (!placed.has(a)) groups.push(walk(a, back, placed, []));',
    '  }',
    '  return groups;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges),
  same: DSA.same.unordered2,       // the order of the groups, and inside a group, does not matter
  presets: [{ n: 5, edges: [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 3]] }, { n: 3, edges: [[2, 0], [0, 1], [1, 0]] }, { n: 3, edges: [[0, 1], [1, 2]] }],
  gen: () => { const n = 1 + rnd(6), seen = new Set(), edges = []; for (let k = 0; k < rnd(11); k++) { const a = rnd(n), b = rnd(n); if (a === b || seen.has(a * 9 + b)) continue; seen.add(a * 9 + b); edges.push([a, b]); } return { n, edges }; },
  tests: [[{ n: 1, edges: [] }, [[0]]], [{ n: 2, edges: [[0, 1]] }, [[0], [1]]], [{ n: 2, edges: [[0, 1], [1, 0]] }, [[0, 1]]], [{ n: 4, edges: [[0, 1], [1, 2], [2, 3], [3, 0]] }, [[0, 1, 2, 3]]], [{ n: 4, edges: [[3, 2], [2, 3], [2, 0], [0, 1]] }, [[2, 3], [0], [1]]]],
  // Slow and independent: find out who reaches whom, then put a and b together when both ways exist.
  brute: d => { const R = Array.from({ length: d.n }, (_, i) => Array.from({ length: d.n }, (_, j) => i === j)); d.edges.forEach(([a, b]) => { R[a][b] = true; }); for (let k = 0; k < d.n; k++) for (let i = 0; i < d.n; i++) for (let j = 0; j < d.n; j++) if (R[i][k] && R[k][j]) R[i][j] = true; const out = []; for (let i = 0; i < d.n; i++) if (!out.some(g => g.includes(i))) out.push(R.map((_, j) => j).filter(j => R[i][j] && R[j][i])); return out; },
  run(d) {
    const { n, edges } = d, F = [], s = rec(F), to = Array.from({ length: n }, () => []), from = Array.from({ length: n }, () => []), seen = new Set(), order = [], placed = new Set(), groups = [], path = [], word = l => l.map(names).join(', '), ink = ['hit', 'r2', 'sel'];
    edges.forEach(([a, b]) => { to[a].push(b); from[b].push(a); });
    let turned = false; const home = i => groups.findIndex(g => g.includes(i));
    const show = (at, e = []) => [GR(turned ? 'the same graph, every arrow turned round' : 'graph', ring(n, i => ({ c: i === at ? 'on' : turned ? (home(i) >= 0 ? ink[home(i) % 3] : '') : order.includes(i) ? 'pre' : path.includes(i) ? 'sel' : '' })), edges.map(([a, b]) => (turned ? { a: b, b: a, dir: true, c: e[0] === b && e[1] === a ? 'on' : '' } : { a, b, dir: true, c: e[0] === a && e[1] === b ? 'on' : '' }))),
      L('order (done last stands last)', order.map(names))].concat(turned ? L('groups', groups.map(g => word(g))) : []);
    s(4, `${n} node${n === 1 ? '' : 's'}. Which of them can reach each other in both directions? First we walk along the arrows, and write each node down when all its ways are done.`, show(-1), [['n', n]]);
    const first = (a, by) => {
      seen.add(a); path.push(a);
      s(7, by === undefined ? `Start at ${names(a)}, because it was not visited yet.` : `Follow the arrow ${names(by)}→${names(a)}. ${names(a)} is new.`, show(a, by === undefined ? [] : [by, a]), [['a', names(a)]]);
      for (const b of to[a]) if (!seen.has(b)) first(b, a);
      order.push(a); path.pop();
      const why = to[a].length ? `${to[a].length > 1 ? `The arrows of ${names(a)} lead` : `The only arrow of ${names(a)} leads`} to ${word(to[a])}, and ${to[a].length > 1 ? 'all of them were' : `${word(to[a])} was`} visited.` : `No arrow starts at ${names(a)}.`;
      s(9, `${why} So ${names(a)} is done: write it down as number ${order.length}.`, show(a), [['a', names(a)], ['done', order.length]]);
    };
    for (let a = 0; a < n; a++) if (!seen.has(a)) first(a);
    turned = true; const last = order[n - 1], others = [...new Set([order[0], order[n > 2 ? 1 : 0]])].filter(x => x !== last);
    s(16, `${names(last)} was done last. So no other group leads into the group of ${names(last)}. Now walk against the arrows, and start there.`, show(-1), [['next', names(last)]], others.length === 2 ? { ask: { q: `Everything is written down: ${word(order)}. In the second round we walk against the arrows. Where do we start?`, right: `At ${names(last)}, it was done last`, wrong: others.map((x, i) => (i ? `At ${names(x)}, it is in the middle` : `At ${names(x)}, it was done first`)) } } : {});
    const second = (a, by) => {
      placed.add(a); groups[groups.length - 1].push(a);
      if (by !== undefined) s(8, `Against the arrow ${names(a)}→${names(by)} we come to ${names(a)}. ${names(a)} can reach ${names(by)}, and it is not in a group yet, so it belongs here.`, show(a, [by, a]), [['a', names(a)], ['group', word(groups[groups.length - 1])]]);
      for (const b of from[a]) if (!placed.has(b)) second(b, a);
    };
    for (const a of order.slice().reverse()) {
      if (placed.has(a)) continue;
      groups.push([]); const g = groups[groups.length - 1], open = from[a].filter(b => !placed.has(b));
      g.push(a); s(17, `${names(a)} is the next one without a group, so it starts group ${groups.length}. ${open.length ? 'Who else leads here?' : from[a].length ? `Only ${word(from[a])} lead${from[a].length === 1 ? 's' : ''} here, and ${from[a].length === 1 ? 'it has' : 'they have'} a group already. So ${names(a)} stays alone.` : `No arrow leads to ${names(a)}, so it stays alone.`}`, show(a), [['a', names(a)], ['group', names(a)]]); g.pop();
      second(a);
    }
    s(19, `${groups.length} group${groups.length === 1 ? '' : 's'}: ${groups.map(word).join(' / ')}. Inside a group every node can reach every other one.`, show(-1), [['groups', groups.length]], { end: true }); F.res = groups; return F;
  },
};

// ---------- shuffle ----------
OWN.shuffle = {
  fn: 'shuffle',
  code: [
    'function shuffle(a, random = Math.random) {',
    '  for (let i = a.length - 1; i > 0; i--) {',
    '    const j = Math.floor(random() * (i + 1));   // 0 to i, i included',
    '    [a[i], a[j]] = [a[j], a[i]];',
    '  }',
    '  return a;',
    '}',
  ],
  // The random numbers are part of the input, so that a run can be repeated.
  call: (f, d) => { let k = 0; return f(d.nums, () => d.random[k++]); },
  presets: [{ nums: [1, 2, 3, 4, 5], random: [0.3, 0.8, 0.1, 0.6] }, { nums: [1, 2, 3], random: [0.9, 0.2] }, { nums: [7, 8, 9, 10], random: [0, 0, 0] }],
  gen: () => { const n = 1 + rnd(7); return { nums: Array.from({ length: n }, (_, i) => i + 1), random: Array.from({ length: n - 1 }, () => rnd(10) / 10) }; },
  tests: [[{ nums: [], random: [] }, []], [{ nums: [4], random: [] }, [4]], [{ nums: [1, 2], random: [0] }, [2, 1]], [{ nums: [1, 2], random: [0.5] }, [1, 2]]],
  brute: d => { const bag = d.nums.slice(), out = []; for (let k = 0; bag.length; k++) { const j = bag.length === 1 ? 0 : Math.floor(d.random[k] * bag.length), last = bag.length - 1; out.unshift(bag[j]); bag[j] = bag[last]; bag.pop(); } return out; },
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length; let k = 0;
    const show = (i, j, done) => [A('nums (green = final place)', a, { cls: x => (x >= done ? 'hit' : x === j ? 'on' : x <= i ? 'sel' : ''), ptrs: i > 0 ? [{ n: 'i', i, c: 'p1' }] : [] })];
    s(1, n > 1 ? `Fill the places from the end. Every value that is still open gets the same chance.` : 'With fewer than two values there is only one order.', show(n - 1, -1, n), []);
    for (let i = n - 1; i > 0; i--) {
      const r = d.random[k++], j = Math.floor(r * (i + 1));
      s(3, `Place ${i} is next. ${i + 1} values are open. The random number ${r} gives j = ${j}.`, show(i, j, i + 1), [['i', i], ['j', j]], { ask: { q: `Place ${i} is next. How many values can still land there?`, right: String(i + 1), wrong: [String(i), String(i + 2)] } });
      [a[i], a[j]] = [a[j], a[i]]; s(4, i === j ? `i and j are both ${i}, so ${a[i]} stays. That must be possible too.` : `Swap: ${a[i]} goes to place ${i} and is finished. ${a[j]} moves to place ${j} and is still open.`, show(i, i === j ? -1 : j, i), [['i', i], ['j', j]]);
    }
    s(6, `Shuffled: [${a.join(', ')}].`, show(-1, -1, 0), [], { end: true }); F.res = a; return F;
  },
};

// ---------- 0/1 knapsack ----------
OWN.knapsack = {
  fn: 'knapsack',
  code: [
    'function knapsack(weights, values, limit) {',
    '  const best = Array(limit + 1).fill(0);     // best[c] = most value with weight at most c',
    '  for (let i = 0; i < weights.length; i++) {',
    '    for (let c = limit; c >= weights[i]; c--) {      // from high to low',
    '      const take = best[c - weights[i]] + values[i];',
    '      best[c] = Math.max(best[c], take);',
    '    }',
    '  }',
    '  return best[limit];',
    '}',
  ],
  call: (f, d) => f(d.weights, d.values, d.limit),
  presets: [{ weights: [1, 3, 4], values: [2, 5, 6], limit: 5 }, { weights: [2, 2, 3], values: [3, 3, 5], limit: 4 }, { weights: [5], values: [9], limit: 3 }],
  gen: () => { const n = 1 + rnd(4); return { weights: R(n, 1, 5), values: R(n, 1, 9), limit: 1 + rnd(8) }; },
  tests: [[{ weights: [], values: [], limit: 4 }, 0], [{ weights: [2], values: [5], limit: 4 }, 5], [{ weights: [1, 2, 3], values: [6, 10, 12], limit: 5 }, 22]],
  brute: d => { let best = 0; for (let mask = 0; mask < 1 << d.weights.length; mask++) { let w = 0, v = 0; d.weights.forEach((x, i) => { if (mask >> i & 1) { w += x; v += d.values[i]; } }); if (w <= d.limit) best = Math.max(best, v); } return best; },
  run(d) {
    const { weights, values, limit } = d, best = Array(limit + 1).fill(0), F = [], s = rec(F);
    const show = (i, c, from, cl) => [L('items: weight → value (the current one is marked)', weights.map((w, k) => `${k === i ? '▸ ' : ''}${w} → ${values[k]}`)), A('best (the index is the weight limit c)', best, { cls: x => (x === c ? cl || 'on' : x === from ? 'sel' : '') })];
    s(2, `No item is allowed yet, so the best value is 0 for every limit up to ${limit}.`, show(-1, -1, -1), [['limit', limit]]);
    weights.forEach((w, i) => {
      const v = values[i];
      if (w > limit) { s(4, `The item weighs ${w}. That is more than ${limit}, so it never fits.`, show(i, -1, -1), [['i', i]]); return; }
      for (let c = limit; c >= w; c--) {
        const old = best[c], take = best[c - w] + v; best[c] = Math.max(old, take);
        s(6, `Limit ${c}. Leave the item: ${old}. Take it: ${v} plus best[${c - w}] = ${best[c - w]}, so ${take}. Keep ${best[c]}.`, show(i, c, c - w, take > old ? 'hit' : 'on'), [['i', i], ['c', c], ['take', take]], { ask: { q: `Limit ${c}. Without this item the best is ${old}. With it: ${v} plus ${best[c - w]}. What is kept?`, right: String(Math.max(old, take)), wrong: take === old ? [String(old + 1), String(old + v)] : [String(Math.min(old, take)), String(old + take)] } });
      }
    });
    s(9, `best[${limit}] = ${best[limit]} is the most value with weight at most ${limit}.`, show(-1, limit, -1, 'hit'), [['answer', best[limit]]], { end: true }); F.res = best[limit]; return F;
  },
};

// ---------- LRU cache ----------
OWN.lru = {
  fn: 'LRUCache',
  code: [
    'class LRUCache {',
    '  constructor(capacity) {',
    '    this.cap = capacity;',
    '    this.map = new Map();              // key -> its node in the list',
    '    this.head = {};                    // two sentinel nodes: they hold no key',
    '    this.tail = {};',
    '    this.head.next = this.tail;',
    '    this.tail.prev = this.head;',
    '  }',
    '  cut(node) {                          // take a node out of the list',
    '    node.prev.next = node.next;',
    '    node.next.prev = node.prev;',
    '  }',
    '  addFront(node) {                     // put it right after head: the newest place',
    '    node.prev = this.head;',
    '    node.next = this.head.next;',
    '    node.next.prev = node;             // the old first node looks back at it',
    '    this.head.next = node;',
    '  }',
    '  get(key) {',
    '    const node = this.map.get(key);',
    '    if (!node) return -1;',
    '    this.cut(node);',
    '    this.addFront(node);               // a read is a use',
    '    return node.value;',
    '  }',
    '  put(key, value) {',
    '    let node = this.map.get(key);',
    '    if (node) {',
    '      node.value = value;',
    '      this.cut(node);',
    '    } else {',
    '      node = { key, value };',
    '      this.map.set(key, node);',
    '    }',
    '    this.addFront(node);',
    '    if (this.map.size > this.cap) {',
    '      const old = this.tail.prev;      // the last real node: used longest ago',
    '      this.cut(old);',
    '      this.map.delete(old.key);        // this is why a node stores its key',
    '    }',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [2], ops: [['put', 1, 10], ['put', 2, 20], ['get', 1], ['put', 3, 30], ['get', 2]] },
    { init: [2], ops: [['put', 1, 10], ['put', 2, 20], ['put', 1, 15], ['put', 3, 30], ['get', 2], ['get', 1]] },
    { init: [1], ops: [['get', 5], ['put', 5, 50], ['get', 5], ['put', 6, 60], ['get', 5]] },
  ],
  gen: () => ({ init: [1 + rnd(3)], ops: Array.from({ length: 3 + rnd(7) }, () => (Math.random() < 0.6 ? ['put', 1 + rnd(4), 1 + rnd(50)] : ['get', 1 + rnd(4)])) }),
  tests: [
    [{ init: [1], ops: [['get', 1]] }, [-1]],
    [{ init: [2], ops: [['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['get', 1], ['get', 3]] }, [null, null, 1, null, -1, 1, 3]],
    [{ init: [2], ops: [['put', 1, 1], ['put', 2, 2], ['put', 1, 9], ['put', 3, 3], ['get', 1], ['get', 2]] }, [null, null, null, null, 9, -1]],
    [{ init: [3], ops: [['put', 1, 1], ['put', 2, 2], ['put', 3, 3], ['get', 2], ['put', 4, 4], ['get', 1], ['get', 3]] }, [null, null, null, 2, null, -1, 3]],
  ],
  // Slow and different: no list. Each entry has the time of its last use, and every call scans all entries.
  brute: d => { const all = []; return d.ops.map(([m, k, v], t) => { const e = all.find(x => x.k === k); if (e) e.t = t; if (m === 'get') return e ? e.v : -1; if (e) { e.v = v; return null; } if (all.length === d.init[0]) { const old = Math.min(...all.map(x => x.t)); all.splice(all.findIndex(x => x.t === old), 1); } all.push({ k, v, t }); return null; }); },
  run(d) {
    const cap = d.init[0], F = [], s = rec(F), res = [], map = new Map(), head = { id: 'head' }, tail = { id: 'tail' };
    head.next = tail; tail.prev = head;
    let row = [head, tail], q = -1;                 // row: the nodes in the order they are drawn
    const id = x => (x ? x.id : '–'), many = n => `${n} ${n === 1 ? 'key' : 'keys'}`, call = ([m, ...a]) => `${m}(${a.join(', ')})`;
    // marks: node -> colour. links: the links that changed in this step, as [node, 'next' or 'prev'].
    const show = (node, c, links = []) => {
      const line = [], ch = (x, k) => (links.some(([y, l]) => x === y && k === l) ? 'on' : '');
      row.forEach((x, i) => {
        line.push({ v: x.key === undefined ? x.id : `${x.key}: ${x.value}`, c: x === node ? c : x.key === undefined ? 'pre' : '' });
        const y = row[i + 1]; if (!y) return;
        const r = x.next === y, l = y.prev === x;
        line.push({ v: r && l ? '⇄' : r ? '→' : l ? '←' : ' ', c: (r && ch(x, 'next')) || (l && ch(y, 'prev')) || '' });
      });
      return [
        G('calls (the marked one runs now)', [d.ops.map((o, i) => ({ v: call(o), c: i === q ? 'on' : i < q ? 'pre' : '' })), d.ops.map((_, i) => ({ v: i < res.length ? (res[i] === null ? 'null' : res[i]) : '', c: i < res.length && res[i] !== null ? 'hit' : '' }))], { rh: ['call', 'returns'] }),
        L(`map: from a key to its node (capacity ${cap})`, [...map].map(([k, x]) => `${k} → ${x.id}`)),
        G('the list as key: value, newest on the left', [line]),
        G('all links (marked = changed in this step)', ['prev', 'next'].map(k => row.map(x => ({ v: id(x[k]), c: ch(x, k) }))), { ch: row.map(id), rh: ['prev', 'next'] }),
      ];
    };
    const vars = (...more) => [['cap', cap], ['size', map.size], ...more];
    const cut = (x, why) => {
      const a = x.prev, b = x.next; a.next = b; b.prev = a;
      s(12, `cut(${x.id})${why}: two links change. ${a.id}.next is now ${b.id}, and ${b.id}.prev is now ${a.id}. No node leads to ${x.id} any more.`, show(x, 'out', [[a, 'next'], [b, 'prev']]), vars());
    };
    const addFront = x => {
      const b = head.next; row = [head, x, ...row.filter(y => y !== head && y !== x)];
      x.prev = head; x.next = b;
      s(16, `addFront(${x.id}): first its own links. prev leads to head, and next leads to ${b.id}, which head.next still holds.`, show(x, 'on', [[x, 'prev'], [x, 'next']]), vars());
      b.prev = x; head.next = x;
      s(18, `Now its neighbours: ${b.id}.prev and head.next lead to ${x.id}. It is the newest node.`, show(x, 'hit', [[b, 'prev'], [head, 'next']]), vars());
    };
    s(8, `The list has only its two sentinel nodes, head and tail. They hold no key and never leave, so every real node always has two neighbours.`, show(null, '', [[head, 'next'], [tail, 'prev']]), vars());
    d.ops.forEach(([m, key, value], i) => {
      q = i; const x = map.get(key), order = row.filter(y => y.key !== undefined);
      if (m === 'get') {
        const ask = { q: `The cache holds ${order.length ? `the keys ${order.map(y => y.key).join(', ')} (newest first)` : 'no keys'}. What does get(${key}) do?`, right: x ? `it returns ${x.value} and moves ${x.id} to the front` : 'it returns −1 and changes nothing', wrong: x ? [`it returns ${x.value} and changes nothing`, 'it returns −1'] : ['it adds the key', 'it removes the oldest key'] };
        if (!x) { res.push(-1); s(22, `get(${key}): the map does not know key ${key}. Return −1. The list stays as it is.`, show(), vars(['key', key]), { ask }); return; }
        s(21, `get(${key}): the map leads straight to ${x.id}, with no walk along the list. Its value is ${x.value}.`, show(x, 'on'), vars(['key', key]), { ask });
        cut(x, ''); addFront(x); res.push(x.value);
        s(25, `Return ${x.value}. ${x.id} was used just now, so it stands at the front.`, show(x, 'hit'), vars(['key', key]));
        return;
      }
      let n = x;
      if (x) { const was = x.value; x.value = value; s(30, `put(${key}, ${value}): key ${key} is there already. Its value changes from ${was} to ${value}. This is a use, so the node must move.`, show(x, 'on'), vars(['key', key])); cut(x, ''); }
      else { n = { id: `n${key}`, key, value }; map.set(key, n); s(34, `put(${key}, ${value}): key ${key} is new. Make a node for it, ${n.id}, and store it in the map. It is not in the list yet.`, show(), vars(['key', key])); }
      addFront(n);
      if (map.size > cap) {
        const old = tail.prev, right = `${old.id}, the one before tail`;
        s(38, `${many(map.size)}, but room for ${cap}. The node before tail was used longest ago: ${old.id}. tail.prev finds it in one step.`, show(old, 'bad'), vars(['old', old.id]), { ask: { q: `There is room for ${many(cap)}, and the map has ${map.size}. Which node must go?`, right, wrong: [`${n.id}, the one after head`, 'tail, the last node'] } });
        cut(old, '');
        map.delete(old.key); row = row.filter(y => y !== old);
        s(40, `Delete key ${old.key} from the map too. The map needs the key, and ${old.id} has stored it.`, show(), vars());
      }
      res.push(null);
    });
    q = d.ops.length;
    s(F[F.length - 1].line, `All calls are done. The answers are ${res.map(x => (x === null ? 'null' : x)).join(', ')}. put returns nothing, shown as null.`, show(), vars(), { end: true });
    F.res = res; return F;
  },
};

add('Sorting', [
{ id: 'insertion-sort', n: 'Insertion sort', lv: 2, t: 'O(n²)', s: 'O(1)', own: OWN.insertion, ps: [912, 88],
  one: 'Take the next value and slide it left to its place among the sorted ones.',
  when: 'The list is short or almost sorted. Real sort functions use it for small pieces.',
  idea: 'The left part is always sorted. One new value needs only one free place in it, so bigger values move one step right.',
  steps: ['Start with the first value: one value is sorted.', 'Take the next value x.', 'Move every bigger value on its left one step right.', 'Put x into the free place. Repeat for all values.'],
  trap: 'Compare with the saved x, not with a[i]. The first move to the right has already overwritten that place.',
  say: 'It is O(n²) in the worst case, but O(n) on an almost sorted list, and it is stable.',
  vs: [['merge-sort', 'much faster on long lists, but it needs extra memory']] },
{ id: 'merge-sort', n: 'Merge sort', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 912, ps: [912, 148, 88, 23],
  one: 'Merge short sorted pieces into longer ones until one piece is left.',
  when: 'You need a sure O(n log n), a stable order, or you sort a linked list.',
  idea: 'Two sorted pieces merge in one pass, because the smallest value left is always at one of the two fronts. The length doubles each round, so there are log n rounds.',
  steps: ['See each value as a sorted piece of length 1.', 'Merge neighbouring pieces: always take the smaller front value.', 'Double the piece length.', 'Stop when one piece holds everything.'],
  trap: 'On equal values, take the one from the left piece. Otherwise equal items change their order.',
  say: 'It is always O(n log n) and stable. The price is O(n) extra memory for an array.',
  vs: [['quick-sort', 'needs no second array, but its worst case is O(n²)'], ['heap-sort', 'the same time with O(1) memory, but not stable']] },
{ id: 'quick-sort', n: 'Quick sort', lv: 1, t: 'O(n log n) on average, O(n²) worst', s: 'O(log n) on average, O(n) worst', own: OWN.quick, ps: [912, 215, 75],
  one: 'Pick a pivot, put smaller values on its left, then sort both sides.',
  when: 'You sort an array in place and the average speed matters more than the worst case.',
  idea: 'After one pass the pivot stands in its final place: smaller values are on its left, all others on its right. The two sides never need to be compared with each other again.',
  steps: ['Take the middle value as pivot and park it at the end.', 'Walk through the part. Swap each smaller value to the front.', 'Put the pivot right after the smaller values.', 'Do the same for both sides, until a part has at most one value.'],
  trap: 'Always taking the last value as pivot makes a sorted list the worst case. Take the middle or a random one.',
  say: 'The average is O(n log n). Bad pivots give O(n²), and so do many equal values. A random pivot and a split into three groups help.',
  vs: [['merge-sort', 'never slower than O(n log n), but it needs O(n) memory'], ['quickselect', 'the same split, but it goes into one side only']] },
{ id: 'heap-sort', n: 'Heap sort and heapify', lv: 2, t: 'O(n log n)', s: 'O(1)', own: OWN.heapsort, ps: [912, 215, 703],
  one: 'Turn the array into a max heap, then move the top to the end again and again.',
  when: 'You need O(n log n) in every case and no extra memory. Heapify alone builds a heap in O(n).',
  idea: 'In a max heap the biggest value is always at index 0. Swap it to the end, make the heap one shorter, and let the new top sink.',
  steps: ['Heapify: from the last parent back to index 0, let each value sink.', 'Swap the top with the last value of the heap.', 'Make the heap one shorter and let the new top sink.', 'Repeat until one value is left.'],
  trap: 'Sink must compare with both children and take the bigger one. With the smaller one, the heap rule breaks.',
  say: 'Building the heap is only O(n), because most nodes are near the bottom and sink very little.',
  vs: [['merge-sort', 'stable, but needs a second array'], ['two-heaps', 'uses heaps to follow a changing middle, not to sort']] },
{ id: 'counting-sort', n: 'Counting sort and buckets', lv: 2, t: 'O(n + k), k = biggest value', s: 'O(k), plus the output', own: OWN.counting, ps: [451, 347, 274, 164],
  one: 'Count how often each value appears, then write the values out in order.',
  when: 'The values are whole numbers in a small range, such as ages, letters or counts up to n.',
  idea: 'A value can be its own place in a count array, so no two values are ever compared. Buckets work the same way, but each place holds a list of things.',
  steps: ['Find the biggest value.', 'Make one counter for each value from 0 up to it.', 'Walk through the list and count.', 'Walk through the counters. Write each value as often as it was counted.'],
  trap: 'The range decides the cost. Ten numbers up to a billion need a billion counters.',
  say: 'Sorting by comparing cannot beat O(n log n). This does not compare, so it can be linear.',
  vs: [['quick-sort', 'works for any values, not only a small range']] },
{ id: 'count-inversions', n: 'Counting inversions with merge sort', lv: 2, t: 'O(n log n)', s: 'O(n)', num: 315, ps: [315, 912, 148],
  one: 'While two sorted halves merge, count the smaller right values that go before each left value.',
  when: 'You count pairs where a larger value stands before a smaller one: how far a list is from sorted.',
  idea: 'Every pair is split by exactly one cut, one value left and one right. In that merge, all smaller right values go before the left one. So one counter answers for many pairs at once.',
  steps: ['Cut the list in two halves, and sort and count each half.', 'Merge the halves, the smaller front value first.', 'Count how many right values were taken so far.', 'A left value is taken: add this count.', 'The sum of all counts is the number of inversions.'],
  trap: 'On equal values take the left one first. Otherwise equal pairs are counted as inversions.',
  say: 'Comparing all pairs is O(n²). Merge sort counts whole blocks of pairs, so it is O(n log n).',
  vs: [['merge-sort', 'the same cuts and merges, but it counts nothing'], ['fenwick-tree', 'goes from the right and counts the smaller values seen so far']] },
]);

add('Searching', [
{ id: 'binary-search', n: 'Binary search', lv: 1, t: 'O(log n)', s: 'O(1)', num: 704, ps: [704, 278, 35, 74, 33],
  one: 'Look at the middle, then throw away the half that cannot hold the answer.',
  when: 'The data is sorted, or a yes/no question changes its answer only once.',
  idea: 'If the middle value is too small, everything on its left is too small as well. If not, the first match is at the middle or left of it. Each question removes half of the list.',
  steps: ['Set lo = 0 and hi = n, one past the end.', 'The middle value is too small: lo = mid + 1.', 'Otherwise it may be the answer, so keep it: hi = mid.', 'When lo meets hi, compare that one value with the target.'],
  trap: 'Writing lo = mid can loop forever, because mid may be equal to lo.',
  say: 'A million values need about 20 questions, because each question halves what is left.',
  vs: [['lower-bound', 'the same loop, but it returns the place even when the value is missing']] },
{ id: 'lower-bound', n: 'Lower bound (first place that fits)', lv: 1, t: 'O(log n)', s: 'O(1)', anim: 'lbound', ps: [278, 35, 34, 981, 300],
  one: 'Binary search for the first index whose value is at least x.',
  when: 'You need the first or last copy, the place to insert, or the first "yes" in a row of no and yes.',
  idea: 'Everything left of lo is too small, and everything from hi on is good enough. When lo meets hi, that is the border.',
  steps: ['Set lo = 0 and hi = n, one past the end.', 'If the middle fits, keep it: hi = mid.', 'If it does not fit, drop it: lo = mid + 1.', 'When lo equals hi, that index is the answer.'],
  trap: 'hi must start at n, not n − 1. Otherwise "no value fits" cannot be answered.',
  say: 'The number of copies of x is lowerBound(x + 1) minus lowerBound(x), for whole numbers.',
  vs: [['binary-search', 'asks if a value is there. Many versions stop at any copy, not at the first']] },
{ id: 'search-answer', n: 'Binary search on the answer', lv: 1, t: 'O(n log r), r = number of possible answers', s: 'O(1)', num: 875, ps: [875, 1011, 410],
  one: 'Guess the answer, test it in one pass, and halve the range of guesses.',
  when: 'The question is "the smallest speed, size or number of days that is enough".',
  idea: 'If a speed is enough, every higher speed is enough too. So the guesses are a row of no, no, yes, yes, and you look for the first yes.',
  steps: ['Find the smallest and the biggest possible answer.', 'Write a check: is this guess enough?', 'Enough: try smaller, keep this guess. Not enough: go higher.', 'The point where both ends meet is the answer.'],
  trap: 'When a guess is enough, write hi = mid, not mid − 1. That guess may be the answer.',
  say: 'I do not search the array. I search the range of answers, because the check changes only once.',
  vs: [['lower-bound', 'the same border search, but over places in a sorted array']] },
{ id: 'quickselect', n: 'Quickselect', lv: 2, t: 'O(n) on average, O(n²) worst', s: 'O(1)', num: 215, ps: [215, 973, 347],
  one: 'Split like quick sort, but go only into the side that holds the k-th value.',
  when: 'You need the k-th largest value once, and the order of the others does not matter.',
  idea: 'After a split the pivot stands in its final place. If that is not the place you want, you still know which side to look at.',
  steps: ['Work out the index of the wanted value in sorted order.', 'Take the last value as pivot and split the part.', 'Pivot at that index: done.', 'Otherwise repeat in the side that holds the index.'],
  trap: 'The k-th largest value stands at index n − k in rising order, not at index k.',
  say: 'With good pivots the work is about n + n/2 + n/4 and so on, together 2n. A random pivot makes this likely.',
  vs: [['quick-sort', 'sorts both sides, so it costs O(n log n)'], ['heap-sort', 'a heap of size k is better when the values keep coming']] },
]);

add('Arrays and strings', [
{ id: 'two-pointers', n: 'Two pointers', lv: 1, t: 'O(n)', s: 'O(1)', num: 167, ps: [167, 15, 11, 125, 42],
  one: 'Start at both ends and move the end that cannot help any more.',
  when: 'A sorted array and a question about pairs, or a text read from both ends.',
  idea: 'When the sum is too small, the left value is too small even with the biggest partner. So it can be dropped for good.',
  steps: ['Put one pointer at each end.', 'Look at the pair.', 'Too small: move the left pointer. Too big: move the right one.', 'Stop when they meet.'],
  trap: 'It works for sums only when the array is sorted. If it is not, use a hash map or sort first.',
  say: 'Every step drops one value, so there are at most n steps in place of n² pairs.',
  vs: [['sliding-window', 'both pointers move to the right, and what lies between them matters']] },
{ id: 'sliding-window', n: 'Sliding window', lv: 1, t: 'O(n)', s: 'O(k), k = different letters in the text', num: 3, ps: [3, 76, 209, 424, 239],
  one: 'Grow a window on the right and shrink it on the left when it breaks the rule.',
  when: 'The question asks for the longest or shortest piece without gaps that follows a rule.',
  idea: 'When a window breaks the rule, every longer window with the same left end breaks it too. So the left end never moves back.',
  steps: ['Take the next value into the window.', 'Rule broken: move the left end until it holds again. Here it jumps past the older copy.', 'The window is valid now: update the best answer.', 'Go on until the end.'],
  trap: 'With negative numbers a longer window can have a smaller sum. Then use prefix sums.',
  say: 'Even when the left end moves in an inner loop, each value enters once and leaves at most once. So it is O(n).',
  vs: [['two-pointers', 'the pointers come from both ends'], ['prefix-sum', 'also works with negative numbers']] },
{ id: 'monotonic-queue', n: 'Monotonic queue (window maximum)', lv: 2, t: 'O(n)', s: 'O(n), O(k) with a real deque', num: 239, ps: [239],
  one: 'A queue that keeps only values that can still become the biggest one.',
  when: 'You need the biggest or smallest value of every window while it slides.',
  idea: 'An older value that is not bigger than the new one leaves the window first. So it can never be the biggest again, and you may drop it.',
  steps: ['Drop values at the back that are not bigger than the new one.', 'Add the index of the new value at the back.', 'Drop the front when it has left the window.', 'The front is the biggest value of the window.'],
  trap: 'Store indexes. With values alone you cannot tell when the front has left the window.',
  say: 'A heap gives O(n log n). Here each index goes in once and out at most once, so it is O(n).',
  vs: [['monotonic-stack', 'the same idea without a window: only one end is used']] },
{ id: 'prefix-sum', n: 'Prefix sums', lv: 1, t: 'O(n) to build, O(1) for each question', s: 'O(n)', num: 303, ps: [303, 560, 724, 974, 304],
  one: 'Store the running totals once. A range sum is then one subtraction.',
  when: 'Many questions about sums of ranges, or counting the pieces that have a certain sum.',
  idea: 'The sum from l to r is the total up to r minus the total before l. All common values cancel.',
  steps: ['Make an array with one more place than the values, starting with 0.', 'Each place is the one before it plus the next value.', 'The sum from l to r is pre[r + 1] − pre[l].'],
  trap: 'Without the 0 at the start, ranges that begin at index 0 need a special case.',
  say: 'With a hash map of the totals seen so far, I can also count pieces with sum k in one pass.',
  vs: [['fenwick-tree', 'for values that change between the questions']] },
{ id: 'difference-array', n: 'Difference array', lv: 2, t: 'O(n + m), m = length of the line', s: 'O(m)', num: 1094, ps: [1094, 253],
  one: 'Write only the start and the end of each change, then add everything up once.',
  when: 'Many updates add a number to a whole range, and you read the result at the end.',
  idea: 'The running sum carries a change forward on its own. It begins at the start of the range, and the minus sign stops it at the end.',
  steps: ['Make an array of zeros.', 'For each range, add the number at its start.', 'Take it away at the first place after the range.', 'The running sum gives the final value of each place.'],
  trap: 'Check if the end belongs to the range. If it does, the minus sign goes one place later.',
  say: 'Each update costs two writes, however long the range is. It is a prefix sum backwards.',
  vs: [['prefix-sum', 'fast questions on fixed values, not fast updates'], ['fenwick-tree', 'when updates and questions are mixed']] },
{ id: 'cyclic-sort', n: 'Cyclic sort (value to its index)', lv: 2, t: 'O(n)', s: 'O(1)', num: 41, ps: [41, 448, 268, 287],
  one: 'Swap every value to the index that belongs to it. Wrong places show what is missing.',
  when: 'The values are 1 to n, and you look for a missing or repeated one without extra memory.',
  idea: 'Each swap brings one value home for good, so there are at most n swaps. After that, the array itself says which values exist.',
  steps: ['Look at the value of this place.', 'It belongs elsewhere: swap it to its own place.', 'Repeat until the value fits or has no place.', 'Walk once more. The first wrong place names the missing value.'],
  trap: 'Compare with the value at the target place, not with the index. Two equal values would swap forever.',
  say: 'There is a loop inside a loop, but the total number of swaps is at most n.' },
{ id: 'kadane', n: 'Kadane’s algorithm', lv: 1, t: 'O(n)', s: 'O(1)', num: 53, ps: [53, 918, 152, 121],
  one: 'Extend the piece, or start again here if the old sum only hurts.',
  when: 'You need the biggest sum of a piece without gaps, and values can be negative.',
  idea: 'The best piece that ends here is this value alone, or this value added to the best piece that ended just before.',
  steps: ['Start with the first value as current sum and as best.', 'At each value: current = the bigger of value and current + value.', 'Keep the biggest current sum you have seen.'],
  trap: 'Starting with best = 0 is wrong when all numbers are negative.',
  say: 'It is dynamic programming with one variable: the best sum that ends at this index.',
  vs: [['prefix-sum', 'answers many ranges, or a certain sum'], ['sliding-window', 'needs a rule that stays broken when a bad window grows']] },
{ id: 'dutch-flag', n: 'Dutch national flag', lv: 2, t: 'O(n)', s: 'O(1)', num: 75, ps: [75, 215],
  one: 'Three pointers split an array into three groups in one pass.',
  when: 'There are only three kinds of values, or a quick sort has many copies of the pivot.',
  idea: 'Everything before low is small, and everything after high is big. From low up to mid stand the middle values. Only the part from mid to high is still open.',
  steps: ['Set low and mid to the start, high to the end.', 'Small value: swap it to low, then move low and mid.', 'Middle value: move mid.', 'Big value: swap it to high and move only high.', 'Stop when mid passes high.'],
  trap: 'After a swap with high, do not move mid. The value that came back was never looked at.',
  say: 'One pass and no counting. The invariant, the rule that always stays true, is the three zones.',
  vs: [['quick-sort', 'uses a split into two groups for any values']] },
{ id: 'boyer-moore', n: 'Boyer–Moore majority vote', lv: 2, t: 'O(n)', s: 'O(1)', num: 169, ps: [169],
  one: 'Different values cancel each other. A real majority is what stays.',
  when: 'One value fills more than half of the list, and you may not use extra memory.',
  idea: 'Remove two different values together. The majority loses at most one copy each time, so it cannot die out.',
  steps: ['Keep one candidate and a counter that starts at 0.', 'Counter at 0: the current value becomes the candidate.', 'Same value: add 1. Different value: take 1 away.', 'The last candidate is the majority.'],
  trap: 'If a majority is not promised, count the candidate once more at the end.',
  say: 'A hash map is also O(n) in time. This one needs only two variables.' },
{ id: 'kmp', n: 'KMP (find a word in a text)', lv: 2, t: 'O(n + m), m = length of the word', s: 'O(m)', own: OWN.kmp, ps: [28, 572],
  one: 'When a letter does not fit, use what already matched and never go back in the text.',
  when: 'You look for one word in a long text and need a sure linear time.',
  idea: 'The letters that matched are known. Their end may be a start of the word again, and a small table says how long that start is.',
  steps: ['Build the table: for each place in the word, the longest shorter start that also ends there.', 'Read the text from left to right. k is the number of matched letters.', 'Letter does not fit: set k to the table value before it, and try again.', 'Letter fits: add 1 to k. When k is the full length, the word is found.'],
  trap: 'Falling back is a while loop, not an if. One step back may still not fit.',
  say: 'The text pointer never goes back, so the search is O(n), plus O(m) for the table.',
  vs: [['rabin-karp', 'compares numbers for whole windows, and also handles many words of one length at once']] },
{ id: 'rabin-karp', n: 'Rabin–Karp (rolling hash)', lv: 2, t: 'O(n + m) on average, O(n · m) worst, m = length of the word', s: 'O(1)', own: OWN.rabin, ps: [28, 572],
  one: 'Give each window a number and update it in O(1) when the window slides.',
  when: 'You look for a word, for several words of one length, or for pieces that repeat.',
  idea: 'Two equal texts always have the same number. So a different number proves a different text, and only equal numbers need a real check.',
  steps: ['Work out the number of the word and of the first window.', 'Numbers differ: this window cannot match.', 'Numbers are equal: compare the letters to be sure.', 'Slide: take the first letter out of the number, add the next one.'],
  trap: 'Equal numbers do not prove equal texts. Skipping the letter check gives wrong hits.',
  say: 'The new number comes from the old one in O(1). Without that, each window costs O(m).',
  vs: [['kmp', 'never has false hits, so its worst case is linear']] },
{ id: 'monotonic-stack', n: 'Monotonic stack', lv: 1, t: 'O(n)', s: 'O(n)', num: 739, ps: [739, 901, 84, 503, 402],
  one: 'Values wait on a stack until a bigger one comes and answers them.',
  when: 'For each value you need the next bigger or smaller one.',
  idea: 'The waiting values never rise from the bottom to the top. A new bigger value is the first answer for everything smaller on top.',
  steps: ['Walk through the values with an empty stack of indexes.', 'While the new value is bigger than the top, pop it: this is its answer.', 'Push the new index.', 'What is left at the end has no bigger value.'],
  trap: 'Store indexes, not values. You often need the distance, and values can repeat.',
  say: 'Each index is pushed once and popped at most once, so the inner loop is O(n) in total.' },
{ id: 'expand-centre', n: 'Expand around the centre', lv: 1, t: 'O(n²)', s: 'O(1)', num: 5, ps: [5, 647],
  one: 'Start at each middle and grow while both sides are equal.',
  when: 'You look for the longest palindrome inside a text, or count all of them. A palindrome reads the same both ways.',
  idea: 'Every palindrome has a middle, and without its two end letters it is still one. So growing from the middle finds all of them.',
  steps: ['Take each letter as a middle, and each gap between two letters.', 'Move left and right while both letters are equal.', 'Keep the longest piece found.'],
  trap: 'Texts with an even length have their middle between two letters. Forgetting it misses "abba".',
  say: 'There are 2n − 1 middles. Manacher’s algorithm does it in O(n), but it is rarely asked.',
  vs: [['two-pointers', 'checks if one whole text is a palindrome, from outside to inside']] },
{ id: 'merge-intervals', n: 'Merge intervals', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 56, ps: [56, 57, 435, 253],
  one: 'Sort by start. Then each interval joins the last one or starts a new one.',
  when: 'You get time ranges that may overlap, such as meetings or bookings.',
  idea: 'After sorting, a later interval cannot start earlier. So only the end of the last merged one matters.',
  steps: ['Sort by start.', 'Keep the first interval as the last one.', 'Next one starts before the last one ends, or exactly there: take the bigger end.', 'Otherwise it is a new interval.'],
  trap: 'The new end is the bigger of both ends. A long interval can hold the next one completely.',
  say: 'The sort costs O(n log n), and the merge after it is one pass.' },
{ id: 'sweep-line', n: 'Sweep line', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 253, ps: [253, 1094],
  one: 'Turn each interval into a start and an end event, then walk through time.',
  when: 'You ask how many things run at the same time: meetings, calls or guests.',
  idea: 'The number can change only at a start or at an end. So it is enough to look at those moments.',
  steps: ['Make an event +1 for each start and −1 for each end.', 'Sort the events by time.', 'Add them up one by one.', 'The highest sum on the way is the answer.'],
  trap: 'At the same time, ends must come before starts, if one meeting may begin when another ends.',
  say: 'A min heap with the end times gives the same answer, also in O(n log n).',
  vs: [['merge-intervals', 'joins ranges, but does not count how many overlap'], ['difference-array', 'the same idea without sorting, for a short line']] },
]);

add('Linked lists', [
{ id: 'reverse-list', n: 'Reverse a linked list', lv: 1, t: 'O(n)', s: 'O(1)', num: 206, ps: [206, 92, 25, 143],
  one: 'Turn one arrow at a time, and always save the next node first.',
  when: 'A list must run backwards, completely or in part. It is a step in many harder list tasks.',
  idea: 'The part behind you is reversed, the part in front is untouched. One arrow moves the border one node on.',
  steps: ['Set prev to null and cur to the head.', 'Save the next node.', 'Point cur back to prev.', 'Move prev and cur one step. At the end, prev is the new head.'],
  trap: 'Turning the arrow before saving the next node loses the rest of the list.',
  say: 'The loop needs O(1) memory. The recursive version needs O(n) for its calls.' },
{ id: 'fast-slow', n: 'Floyd’s cycle detection (fast and slow)', lv: 1, t: 'O(n)', s: 'O(1)', num: 142, ps: [141, 142, 876, 287, 202],
  one: 'A fast pointer meets a slow one if there is a loop. A second walk finds its start.',
  when: 'You must find a loop, its first node, or the middle of a list, without extra memory.',
  idea: 'Inside a loop the fast pointer comes one node closer each step, so they must meet. From there and from the head, the loop start is equally far, apart from full rounds.',
  steps: ['Move slow by one and fast by two.', 'Fast reaches the end: there is no loop.', 'They meet: put one pointer back at the head.', 'Move both by one. They meet at the start of the loop.'],
  trap: 'Test fast and fast.next before the jump. Without a loop, one of them is null at the end: fast for an even length, fast.next for an odd one.',
  say: 'A set of visited nodes is also O(n) in time, but it needs O(n) memory. This needs only two pointers.' },
{ id: 'lru-cache', n: 'LRU cache with a doubly linked list', lv: 1, t: 'O(1) on average for get and put', s: 'O(capacity)', own: OWN.lru, ps: [146, 460],
  one: 'A map finds the node, and a doubly linked list keeps the nodes in order of last use.',
  when: 'A store has room for a fixed number of keys, and the key that was not used for the longest time must go.',
  idea: 'A node with two links knows both neighbours, so it can leave the list without a walk. Every use moves a node to the front. So the node before tail was used longest ago.',
  steps: ['Make two empty nodes, head and tail, and link them to each other.', 'cut: link the two neighbours of a node to each other.', 'addFront: put a node between head and the first node.', 'get and put: find the node in the map, cut it, and add it at the front.', 'Too many keys: cut the node before tail and delete its key from the map.'],
  trap: 'Removing the old node from the list only. Its key stays in the map, so get still finds a value that should be gone.',
  say: 'The map gives O(1) search and the list gives O(1) moves. Two sentinel nodes save every test for an empty list or a missing neighbour.' },
]);

add('Trees and heaps', [
{ id: 'dfs-tree', n: 'Tree traversal (in-order, own stack)', lv: 1, t: 'O(n)', s: 'O(h), h = height of the tree', num: 94, ps: [94, 104, 230, 98],
  one: 'Go left as far as you can, visit the node, then go right.',
  when: 'You must visit every node. In-order gives the values of a search tree in sorted order.',
  idea: 'A node waits on the stack while its left side is being visited. When it comes off the stack, the left side is done.',
  steps: ['Push nodes while you go left.', 'Pop one node and visit it.', 'Go to its right child and start again.', 'Stop when there is no node and the stack is empty.'],
  trap: 'The loop needs both tests: a current node or a stack that is not empty.',
  say: 'Recursion does the same with a hidden stack. An own stack is safe for very deep trees.',
  vs: [['level-order', 'visits row by row with a queue']] },
{ id: 'level-order', n: 'Level order (BFS on a tree)', lv: 1, t: 'O(n)', s: 'O(w), w = widest level', num: 102, ps: [102, 199, 103, 117],
  one: 'Visit the tree row by row with a queue.',
  when: 'The question talks about levels, rows, or the nearest leaf.',
  idea: 'All nodes of one level stand in the queue together. Their children are exactly the next level.',
  steps: ['Put the root into the queue.', 'Take out the whole level.', 'Collect the children for the next level.', 'Repeat until no node is left.'],
  trap: 'With one shared queue, save the size of the level before you add children. The code here uses a second list, next, in place of that.',
  say: 'The queue holds at most one level and its children, so memory depends on the width.',
  vs: [['dfs-tree', 'goes deep first and needs memory for the height']] },
{ id: 'lca', n: 'Lowest common ancestor', lv: 1, t: 'O(n)', s: 'O(h), h = height of the tree', num: 236, ps: [236, 235],
  one: 'The lowest node that has both p and q in its part of the tree.',
  when: 'You need the nearest shared parent of two nodes, or the path between them.',
  idea: 'Each node reports whether p or q was found below it. The node that hears "yes" from both sides is the answer.',
  steps: ['Empty node, p or q: return it.', 'Ask the left side and the right side.', 'Both found something: this node is the answer.', 'Otherwise pass up the side that found something.'],
  trap: 'When p lies above q, the answer is p, and the search stops there. So it gives a wrong answer when q is not in the tree.',
  say: 'In a binary search tree it is simpler: go down until p and q no longer lie on the same side.' },
{ id: 'trie', n: 'Trie (prefix tree)', lv: 1, t: 'O(length of the word)', s: 'O(all letters)', num: 208, ps: [208, 211, 212, 1268],
  one: 'A tree of letters: words with the same start share the same path.',
  when: 'You search by the start of a word, such as in auto-complete, or test many words at once.',
  idea: 'Each step down is one letter. So the cost depends on the word, not on how many words are stored.',
  steps: ['Insert: walk letter by letter and create missing nodes.', 'Mark the last node as the end of a word.', 'Search: walk the letters. A missing node means no.', 'A full word also needs the end mark. A prefix does not.'],
  trap: 'Without the end mark, "app" is found when only "apple" was stored.',
  say: 'A hash set finds whole words as fast, but it cannot answer "which words start with this".' },
{ id: 'two-heaps', n: 'Two heaps (running median)', lv: 1, t: 'O(log n) to add, O(1) to read', s: 'O(n)', num: 295, ps: [295, 480, 502],
  one: 'One heap for the small half, one for the big half. The middle is on top.',
  when: 'Numbers keep coming, and you need the middle value after each one.',
  idea: 'The median needs only the biggest of the small half and the smallest of the big half. Those are the two tops.',
  steps: ['Keep a max heap for the small half and a min heap for the big half.', 'Add a number and pass one top to the other heap.', 'Keep the sizes equal, or let the small half have one more.', 'Read the median from one top or from both.'],
  trap: 'Pushing into a heap without passing a value on can put a big number into the small half.',
  say: 'A sorted array also reads in O(1), but every new number costs O(n) to insert.' },
{ id: 'k-way-merge', n: 'K-way merge', lv: 1, t: 'O(N log k), N = all values', s: 'O(k)', num: 23, ps: [23, 373, 355],
  one: 'A heap holds the front of each list. Take the smallest again and again.',
  when: 'Several sorted lists must become one, or you need the first few values of all of them.',
  idea: 'The next value of the result is always one of the k fronts. The heap finds the smallest front in log k.',
  steps: ['Put the first value of each list into a min heap.', 'Pop the smallest and add it to the result.', 'Push the next value of the same list.', 'Repeat until the heap is empty.'],
  trap: 'With arrays, store the list and the index beside each value. Otherwise you do not know what to push next. A linked node knows its next.',
  say: 'Comparing all fronts by hand costs k for each value. The heap makes it log k.',
  vs: [['merge-sort', 'merges two lists at a time']] },
{ id: 'segment-tree', n: 'Segment tree', lv: 3, t: 'O(log n) for a question or a change', s: 'O(n)', own: OWN.segment, ps: [307, 239],
  one: 'Each node knows the answer for one part of the array.',
  when: 'You ask for the smallest, biggest or sum of ranges, and values change in between.',
  idea: 'Any range is made of a few complete parts. A change touches only one leaf and the parts above it.',
  steps: ['The root covers the whole array, each child one half.', 'Change: write the leaf, then repair the nodes on the way up.', 'Question: a part completely inside gives its value.', 'A part outside gives nothing. A part in between asks its children.'],
  trap: 'A part outside must return a value that never wins: ∞ for a minimum, 0 for a sum.',
  say: 'It works for any operation that can join two halves, such as minimum, maximum or sum.',
  vs: [['fenwick-tree', 'much shorter code, but made for sums'], ['prefix-sum', 'enough when the values never change']] },
{ id: 'fenwick-tree', n: 'Fenwick tree (binary indexed tree)', lv: 3, t: 'O(log n) for a sum or a change', s: 'O(n)', num: 307, ps: [307],
  one: 'Running totals cut into blocks, so that one change touches few of them.',
  when: 'You need sums of ranges, and single values change in between.',
  idea: 'The lowest 1 bit of an index says how many values its slot covers. Removing that bit jumps to the block before it.',
  steps: ['Count places from 1.', 'Change: add the difference, then add the lowest 1 bit to the index. Repeat.', 'Total up to i: add the slot, then remove the lowest 1 bit. Repeat.', 'The sum of a range is one total minus another.'],
  trap: 'The index must start at 1. Index 0 has no 1 bit, so the loop of a change never ends.',
  say: 'It is a prefix sum that can change: about ten lines, and both operations are O(log n).',
  vs: [['segment-tree', 'longer, but also does minimum and maximum'], ['prefix-sum', 'O(1) for a question, but O(n) for a change']] },
]);

add('Graphs', [
{ id: 'dfs-flood', n: 'DFS and flood fill', lv: 1, t: 'O(V + E), or O(rows · columns)', s: 'O(V)', num: 200, ps: [200, 695, 417, 547, 133],
  one: 'Start at one place and visit everything that is connected to it.',
  when: 'You count groups or islands, test if two places are connected, or fill an area.',
  idea: 'One walk finds a whole group. So the number of starts is the number of groups.',
  steps: ['Go through all places.', 'A place that is new starts a group: count it.', 'Visit its neighbours, then their neighbours.', 'Mark each place when you first see it.'],
  trap: 'Mark a place when you put it on the stack, not when you take it off. Otherwise it can be added twice.',
  say: 'Every place and every link is looked at a fixed number of times, so it is O(V + E).',
  vs: [['bfs', 'the same places, but in order of distance'], ['union-find', 'better when links arrive one by one']] },
{ id: 'bfs', n: 'BFS (fewest steps)', lv: 1, t: 'O(V + E)', s: 'O(V)', num: 994, ps: [994, 127, 433, 1091, 286],
  one: 'Spread out in rings: first all places one step away, then two steps.',
  when: 'You need the fewest steps, and every step costs the same.',
  idea: 'The queue gives out near places before far ones. So the first time you reach a place is also the shortest way.',
  steps: ['Put all start places into the queue.', 'Take out one whole ring.', 'Add every new neighbour and mark it.', 'Count one step for each ring.'],
  trap: 'With different costs per step, the first arrival may not be the cheapest. Then use Dijkstra.',
  say: 'With several starts, I put all of them into the queue at the beginning. It is still one BFS.',
  vs: [['dijkstra', 'for steps with different costs'], ['dfs-flood', 'finds a way, but not the shortest one']] },
{ id: 'topological-sort', n: 'Topological sort (Kahn)', lv: 1, t: 'O(V + E)', s: 'O(V + E)', num: 207, ps: [207, 210, 269],
  one: 'Always take a task that waits for nothing.',
  when: 'Tasks depend on other tasks: courses, build steps, or the order of letters.',
  idea: 'Without a cycle, some task always has nothing before it. Doing it frees others. In a cycle, tasks wait for each other, so none ever becomes free.',
  steps: ['Count for each task how many tasks come before it.', 'Put all tasks with count 0 into a queue.', 'Take one out and lower the counts of its followers.', 'A count that reaches 0 goes into the queue.'],
  trap: 'Compare the number of finished tasks with all tasks. Fewer means there is a cycle.',
  say: 'It gives an order and finds a cycle in the same pass. The code here only counts. For the order, save each task you take out.' },
{ id: 'bipartite', n: 'Bipartite check (two colours)', lv: 2, t: 'O(V + E)', s: 'O(V)', num: 785, ps: [785],
  one: 'Give neighbours the other colour. A clash means that two groups are not possible.',
  when: 'You must split things into two groups, and some pairs may not be together.',
  idea: 'After the first colour, all other colours in that piece are forced. So a clash cannot be repaired by a better choice.',
  steps: ['Take a node without a colour and give it colour 0.', 'Give each neighbour the other colour.', 'A neighbour has the same colour already: the answer is no.', 'Start again for each piece that has no colour yet.'],
  trap: 'The graph may have several pieces. Starting only at node 0 misses the others.',
  say: 'A graph can be split exactly when it has no cycle with an odd number of nodes.' },
{ id: 'union-find', n: 'Union-Find (disjoint set)', lv: 1, t: 'almost O(1) with joining by size, O(log n) on average without', s: 'O(n)', num: 684, ps: [684, 547, 323, 721],
  one: 'Each group has one leader. Joining two groups means one leader follows the other.',
  when: 'Links arrive one by one, and you ask whether two things are in one group.',
  idea: 'Two things are in one group exactly when they have the same leader. Shorter paths to the leader make each question fast.',
  steps: ['Everybody starts as their own leader.', 'Find: follow the parents up to the leader, and shorten the path.', 'Union: find both leaders. If they differ, join them.', 'Same leader before joining: the new link closes a cycle.'],
  trap: 'Join the leaders, not the two nodes. Otherwise a part of a group is cut off.',
  say: 'The code here only shortens paths. If I also hang the smaller group under the bigger one, an operation is almost constant.',
  vs: [['dfs-flood', 'simpler when all links are known from the start']] },
{ id: 'dijkstra', n: 'Dijkstra', lv: 1, t: 'O(E log V)', s: 'O(V + E)', num: 743, ps: [743, 1631, 778],
  one: 'Always finish the nearest open node. Its distance is final.',
  when: 'You need the cheapest way from one start, and no cost is negative.',
  idea: 'Any other way to the nearest open node goes through an open node that is at least as far away. With no negative costs it cannot be cheaper.',
  steps: ['Give the start distance 0 and put it into a min heap.', 'Pop the nearest node. Skip it if a shorter way to it is known already.', 'For each neighbour, try the way through this node.', 'Shorter: store it and push the neighbour.'],
  trap: 'Do not use it with negative costs. A finished node could still become cheaper.',
  say: 'It is BFS with a heap in place of the queue, so near nodes come first even when costs differ.',
  vs: [['bfs', 'enough when every step costs the same'], ['bellman-ford', 'also works with negative costs, but slower'], ['floyd-warshall', 'for all pairs of nodes at once'], ['prim', 'looks alike, but builds the cheapest tree']] },
{ id: 'bellman-ford', n: 'Bellman–Ford', lv: 2, t: 'O(V · E)', s: 'O(V)', own: OWN.bellman, ps: [787, 743],
  one: 'Try every edge again and again: V − 1 rounds are enough.',
  when: 'Costs can be negative, or the number of steps is limited.',
  idea: 'A cheapest way without a cycle has at most V − 1 edges. Each round makes at least one more edge of it right.',
  steps: ['Give the start 0 and all others ∞.', 'Go through all edges. If a way becomes cheaper, write it down.', 'Do this V − 1 times, or stop when nothing changes.', 'One more round that still improves something proves a negative cycle: a round trip with a sum below 0.'],
  trap: 'For "at most k edges", each round must read the costs of the round before. Work on a copy.',
  say: 'I take it in place of Dijkstra only for negative costs or a limit on the number of edges.',
  vs: [['dijkstra', 'faster, but only without negative costs']] },
{ id: 'floyd-warshall', n: 'Floyd–Warshall', lv: 2, t: 'O(V³)', s: 'O(V²)', num: 1334, ps: [1334, 399],
  one: 'Allow one more node as a stop, and improve every pair.',
  when: 'You need the cheapest way between all pairs, and there are at most a few hundred nodes.',
  idea: 'With a new stop k, the best way from i to j either avoids k, or is the way i to k plus the way k to j.',
  steps: ['Fill a table with the direct costs, 0 on the diagonal and ∞ elsewhere.', 'Take each node k as a new stop.', 'For each pair, compare the old cost with the way through k.', 'After the last k the table is final. The code here then counts the near cities.'],
  trap: 'The loop over k must be the outermost one. Otherwise pairs are finished too early.',
  say: 'Three short loops. For a large graph with few edges, Dijkstra from each node is faster.',
  vs: [['dijkstra', 'one start only, but much faster on big graphs']] },
{ id: 'prim', n: 'Prim (cheapest tree)', lv: 2, t: 'O(V²), or O(E log V) with a heap', s: 'O(V)', num: 1584, ps: [1584],
  one: 'Grow one tree. Always add the point that is cheapest to reach.',
  when: 'All places must be connected for the lowest total cost, and there are many edges.',
  idea: 'Some edge must join the tree with the rest. The cheapest of those edges is always safe to take.',
  steps: ['Start with any node.', 'For each node outside, keep the cheapest edge into the tree.', 'Add the node with the cheapest edge.', 'Update the others and repeat until all are inside.'],
  trap: 'Compare the cost of the single edge, not the distance from the start. That would be Dijkstra.',
  say: 'For a graph where every pair has an edge, the O(V²) version needs no heap.',
  vs: [['kruskal', 'sorts all edges, better when there are few'], ['dijkstra', 'cheapest ways from one start, not the cheapest tree']] },
{ id: 'kruskal', n: 'Kruskal (cheapest tree)', lv: 2, t: 'O(E log E)', s: 'O(V + E) with the sorted copy', own: OWN.kruskal, ps: [1584, 684],
  one: 'Take the cheapest edge that does not close a cycle.',
  when: 'All places must be connected for the lowest total cost, and you get a list of edges.',
  idea: 'The cheapest edge between two groups is always safe: any other connection between them costs at least as much.',
  steps: ['Sort the edges by cost.', 'Take the next edge.', 'Both ends in one group: skip it.', 'Otherwise take it and join the groups. Stop after V − 1 edges.'],
  trap: 'Fewer than V − 1 edges at the end means the graph is not connected.',
  say: 'The sort is the expensive part. Union-Find makes each cycle check almost free.',
  vs: [['prim', 'grows one tree, better when there are very many edges'], ['union-find', 'the helper inside it']] },
{ id: 'bridges', n: 'Tarjan’s bridges', lv: 3, t: 'O(V + E)', s: 'O(V + E)', num: 1192, ps: [1192],
  one: 'An edge is a bridge if nothing behind it can come back another way.',
  when: 'You look for links whose loss cuts the network in two.',
  idea: 'Number the nodes in visiting order. If the part behind an edge has no other link to the node before it or to an earlier one, that edge is the only way in.',
  steps: ['Walk with DFS and give each node the next number.', 'low is the smallest number that can be reached from here without the edge you came by.', 'New neighbour: visit it, then take over its low if it is smaller.', 'Neighbour with a number already: low may go down to that number.', 'low of the child is bigger than your number: the edge to it is a bridge.'],
  trap: 'Do not go back over the edge you came by. Otherwise no edge ever looks like a bridge.',
  say: 'Removing each edge and testing again costs O(E · (V + E)). This needs one DFS.' },
{ id: 'scc', n: 'Strongly connected components (Kosaraju)', lv: 3, t: 'O(V + E)', s: 'O(V + E)', own: OWN.scc, ps: [207, 210],
  one: 'Two DFS rounds, one along the arrows and one against them, find the groups that reach each other.',
  when: 'The arrows have a direction, and you need the groups in which every node reaches every other.',
  idea: 'The node that is done last is in a group that no other group leads into. So walking against the arrows from there cannot leave its group. Take this group away, and the same is true for the rest.',
  steps: ['Walk along the arrows with DFS. Write a node down when all its ways are done.', 'Turn all arrows round.', 'Take the written nodes from the last to the first.', 'No group yet? Walk from it against the arrows. All new nodes are one group.'],
  trap: 'Write a node down when it is done, not when you arrive. And start the second round with the last one.',
  say: 'Each round visits every node and arrow once, so it is O(V + E). Tarjan needs only one round, but Kosaraju is easier to explain.',
  vs: [['topological-sort', 'needs a graph without cycles. The groups together always form such a graph'], ['bridges', 'for links without a direction: which one holds two parts together'], ['union-find', 'joins nodes too, but it knows no direction']] },
{ id: 'euler-path', n: 'Eulerian path (Hierholzer)', lv: 3, t: 'O(E log E) with sorted neighbours', s: 'O(E)', num: 332, ps: [332],
  one: 'Use every edge once: walk until stuck, and write the way backwards.',
  when: 'Every ticket, road or edge must be used exactly once.',
  idea: 'You can get stuck only at the end of the path. Side trips are written before the main way, so the reversed list is right.',
  steps: ['Go along unused edges as long as you can.', 'Stuck: write this node down and go back one.', 'Go on from there if edges are left.', 'Reverse the written list.'],
  trap: 'Write a node when it has no edges left, not when you arrive at it.',
  say: 'The task is to use all edges once, not to visit all nodes once. The second one is very hard.' },
]);

add('Backtracking', [
{ id: 'subsets', n: 'Subsets', lv: 1, t: 'O(n · 2ⁿ)', s: 'O(n)', num: 78, ps: [78, 90, 39],
  one: 'Two choices for each value: take it or leave it.',
  when: 'You need every possible group, and n is at most about 20.',
  idea: 'Each value doubles the number of groups. Walking through all choices visits each group exactly once.',
  steps: ['Look at the next value.', 'Take it and go on.', 'Remove it again.', 'Leave it and go on. At the end, copy the group.'],
  trap: 'Store a copy of the group. The same list is changed again after that.',
  say: 'There are 2ⁿ results, so no method can be faster than that.',
  vs: [['permutations', 'the order matters there'], ['knapsack', 'when only the best sum is asked, not all groups']] },
{ id: 'combinations', n: 'Combinations', lv: 1, t: 'grows very fast with the target', s: 'O(depth)', num: 39, ps: [39, 77, 40, 216],
  one: 'Choose values from left to right, so that no group appears twice.',
  when: 'You need all groups of a size or a sum, and the order does not matter.',
  idea: 'A start index forbids going back. So [2, 3] is built, but [3, 2] never is.',
  steps: ['Sort the values.', 'Try each value from the start index on.', 'Too big: stop, because the later ones are bigger.', 'Take it, go deeper, then remove it.'],
  trap: 'If a value may be used again, go deeper with the same index, not with the next one.',
  say: 'Sorting first lets me stop a loop early. That removes most of the work.',
  vs: [['permutations', 'has no start index, because the order counts']] },
{ id: 'permutations', n: 'Permutations', lv: 1, t: 'O(n · n!)', s: 'O(n)', num: 46, ps: [46, 47, 31],
  one: 'Fill the places one by one with any value that is still free.',
  when: 'You need every order of the values, and n is at most about 9.',
  idea: 'The first place has n choices, the next one n − 1. A list of used values keeps each one from appearing twice.',
  steps: ['Go through all values that are free.', 'Take one and mark it as used.', 'Fill the next place in the same way.', 'All places are full: store a copy.', 'Go back: free the value and try the next one.'],
  trap: 'Undo both things after the call: the list and the used mark.',
  say: 'There are n! orders. For n = 10 that is already 3.6 million.',
  vs: [['subsets', 'the order does not matter there']] },
{ id: 'n-queens', n: 'N-Queens', lv: 2, t: 'about O(n!)', s: 'O(n)', num: 51, ps: [51, 52],
  one: 'One queen per row. Skip squares that are attacked, and go back when stuck.',
  when: 'You place things under strict rules and must find all solutions. Sudoku works the same way.',
  idea: 'A bad square makes every board below it bad. Testing before placing cuts whole branches.',
  steps: ['Go row by row.', 'Try each column. Skip it if the column or a diagonal is taken.', 'Place the queen and mark its lines.', 'Go to the next row, then take the queen away.'],
  trap: 'Squares on one diagonal share row − column, on the other one row + column. Both are needed.',
  say: 'Three sets make each test O(1), so I do not scan the board.' },
]);

add('Dynamic programming', [
{ id: 'knapsack', n: '0/1 knapsack', lv: 1, t: 'O(n · limit)', s: 'O(limit)', own: OWN.knapsack, ps: [416, 494],
  one: 'For each item: take it or leave it, and remember the best value for every limit.',
  when: 'Each item can be used once, and there is a weight limit or an exact sum.',
  idea: 'Only the limit that is left matters, not which items used up the rest. So 2ⁿ groups become a short row of numbers.',
  steps: ['Make a row with 0 for every limit.', 'Take the items one by one.', 'Go through the limits from high to low.', 'Keep the better one: leave the item, or take it and use the best for the limit that is left.'],
  trap: 'Going from low to high uses the same item more than once.',
  say: 'The cost grows with the limit, so a huge limit is a problem. For yes or no questions, each cell only stores if the sum is reachable.',
  vs: [['unbounded-knapsack', 'the same row from low to high: items can repeat'], ['subsets', 'needed when all groups must be listed']] },
{ id: 'unbounded-knapsack', n: 'Unbounded knapsack (coin change)', lv: 1, t: 'O(coins · amount)', s: 'O(amount)', num: 322, ps: [322, 518],
  one: 'The best result for an amount comes from the best results for smaller amounts.',
  when: 'You may use each item as often as you want.',
  idea: 'The last coin is one of the coins. Without it, a smaller amount is left, and its best answer is known already.',
  steps: ['Amount 0 needs 0 coins. All others start at ∞.', 'Go through the amounts from low to high.', 'Try each coin: 1 + the best for amount − coin.', 'Still ∞ at the end: it is not possible.'],
  trap: 'Taking the biggest coin first can fail. For 6 with coins 1, 3, 4 it gives three coins in place of two.',
  say: 'To count the ways, the loop over coins must be outside. Otherwise 1 + 2 and 2 + 1 count twice.',
  vs: [['knapsack', 'each item only once: sums from high to low']] },
{ id: 'lis', n: 'Longest increasing subsequence', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 300, ps: [300, 673],
  one: 'For each length, remember the smallest value that can end such a sequence.',
  when: 'You need the longest rising sequence, and values may be left out.',
  idea: 'A smaller end leaves more room for later values. The list of ends is always sorted, so binary search works on it.',
  steps: ['Start with an empty list of ends.', 'Find the first end that is not smaller than the value.', 'Replace it, or add the value if there is none.', 'The length of the list is the answer.'],
  trap: 'The list of ends is not the sequence itself. Only its length is right.',
  say: 'The first version is O(n²): for each value, look at all earlier ones. Binary search improves it.',
  vs: [['lower-bound', 'the search that is used inside'], ['lcs', 'compares two sequences']] },
{ id: 'lcs', n: 'Longest common subsequence', lv: 1, t: 'O(m · n)', s: 'O(m · n)', num: 1143, ps: [1143, 97, 115],
  one: 'Compare the last letters of two texts: take both, or drop one.',
  when: 'You compare two texts or lists and want what they share in the same order. File comparison uses it.',
  idea: 'Equal last letters can always be used together. If they differ, at least one of them is not needed.',
  steps: ['Make a table with one row and one column more, filled with 0.', 'Equal letters: the diagonal cell plus 1.', 'Different: the bigger of the cell above and the cell on the left.', 'The last cell is the answer.'],
  trap: 'Row i belongs to letter i − 1. Mixing them up is the most common bug.',
  say: 'I need only the row before, so the memory can go down to O(n).',
  vs: [['edit-distance', 'counts the changes in place of the shared letters']] },
{ id: 'edit-distance', n: 'Edit distance (Levenshtein)', lv: 1, t: 'O(m · n)', s: 'O(m · n)', num: 72, ps: [72, 1143],
  one: 'The fewest inserts, deletes and replacements from one word to another.',
  when: 'You measure how similar two texts are, for example in spell checking.',
  idea: 'Look at the last letters. If they differ, one of three edits comes last, and each leaves a smaller task that is already solved.',
  steps: ['First row and column: 0, 1, 2 and so on, because one word is empty.', 'Equal letters: copy the diagonal cell.', 'Different: 1 + the smallest of diagonal, above and left.', 'The last cell is the answer.'],
  trap: 'The first row and column are not zero. To delete three letters costs three.',
  say: 'Diagonal means replace, above means delete, left means insert.',
  vs: [['lcs', 'the same table with other rules']] },
{ id: 'bitmask-dp', n: 'Bitmask DP (DP over sets)', lv: 3, t: 'O(n · 2ⁿ)', s: 'O(2ⁿ)', num: 698, ps: [698],
  one: 'One result for each set of used items, and the set is written as the bits of a number.',
  when: 'Each item is used exactly once, n is at most about 16 to 20, and only the used ones matter.',
  idea: 'n items have n! orders, but only 2ⁿ sets. If the rest of the work depends only on which items are used, one result per set is enough. Adding an item makes the number larger, so counting upwards is a safe order.',
  steps: ['Say what you store for a set of used items.', 'Give the empty set its start value.', 'Go through the masks from 0 to 2ⁿ − 1.', 'From each one, add every free item and update the larger set.', 'Read the answer at the mask with all bits 1.'],
  trap: 'Put brackets around the bit tests. In JavaScript === comes before &, and minus comes before <<.',
  say: 'If n is at most about 20 and every item is used once, I think of a DP over sets of used items.',
  vs: [['subsets', 'lists all groups. Here each set gets one result that later sets use'], ['knapsack', 'keeps only a sum. That is enough when you fill a single group']] },
]);

add('Numbers and bits', [
{ id: 'euclid', n: 'Euclid’s algorithm (GCD)', lv: 1, t: 'O(log of the smaller number)', s: 'O(1)', anim: 'gcd', ps: [1071, 149],
  one: 'Replace the pair by the smaller number and the remainder until 0 is left.',
  when: 'You need the biggest number that divides both, for example to shorten a fraction.',
  idea: 'Whatever divides a and b also divides the remainder of a / b. It works the other way round too. So the answer does not change while the numbers shrink.',
  steps: ['Take two numbers a and b. Here they are the smallest and the biggest value of the list.', 'Divide a by b and keep the remainder.', 'Go on with b and the remainder.', 'When the second number is 0, the first one is the answer.'],
  trap: 'The end is b = 0, and then a is the answer, not b.',
  say: 'The remainder at least halves every two steps, so it is very fast. The LCM is a / gcd · b.' },
{ id: 'sieve', n: 'Sieve of Eratosthenes', lv: 1, t: 'O(n log log n)', s: 'O(n)', num: 204, ps: [204],
  one: 'Each prime crosses out its multiples. What stays is prime.',
  when: 'You need all primes up to n, not only a test for one number.',
  idea: 'Every number that is not prime has a prime factor that is not bigger than its square root. So it gets crossed out early.',
  steps: ['Mark all numbers from 2 on as prime.', 'Take the next number that is still marked.', 'Cross out its multiples, starting at its square.', 'Stop when the square reaches n. The code here counts the primes below n.'],
  trap: 'Start crossing at p · p. Smaller multiples are out already, and starting at p deletes the prime.',
  say: 'Testing one single number is different: try divisors up to its square root.' },
{ id: 'fast-power', n: 'Fast power (repeated squaring)', lv: 1, t: 'O(log n)', s: 'O(1)', num: 50, ps: [50],
  one: 'Square the base and halve the power.',
  when: 'You need a high power, often with a remainder at each step.',
  idea: 'x¹⁰ is (x²)⁵. Each squaring halves the power, and the binary digits of the power say which squares you need.',
  steps: ['Start with result 1.', 'Power is odd: multiply the result by the base.', 'Square the base and halve the power.', 'Stop when the power is 0.'],
  trap: 'A negative power means 1 / x. Turn it around before the loop.',
  say: 'A power of a billion needs about 30 rounds.' },
{ id: 'xor', n: 'XOR trick', lv: 1, t: 'O(n)', s: 'O(1)', num: 136, ps: [136, 268, 137],
  one: 'Equal numbers cancel each other, so the single one stays.',
  when: 'Everything appears twice except one, or one number is missing.',
  idea: 'A number XOR itself is 0, and the order does not matter. So all pairs disappear, wherever they stand.',
  steps: ['Start with 0.', 'XOR every number into it.', 'What is left is the single number.'],
  trap: 'It needs pairs. If the others appear three times, count each bit on its own.',
  say: 'A set would also work in O(n) time, but it needs O(n) memory.' },
{ id: 'shuffle', n: 'Fisher–Yates shuffle', lv: 2, t: 'O(n)', s: 'O(1)', own: OWN.shuffle, ps: [380, 528],
  one: 'From the end, swap each place with a random place that is still open.',
  when: 'You need a fair random order, where each order has the same chance.',
  idea: 'The last place gets each of the n values with the same chance, the next one each of the n − 1 others. That gives every one of the n! orders the same chance.',
  steps: ['Start at the last place.', 'Pick a random index from 0 up to this place, this place included.', 'Swap the two values.', 'Go one place left and repeat.'],
  trap: 'Picking from all n places every time looks fine, but some orders then come more often.',
  say: 'Sorting with a random comparator is not fair, and it is slower.' },
{ id: 'reservoir-sampling', n: 'Reservoir sampling', lv: 2, t: 'O(n) for one pass', s: 'O(1), or O(m) for m items', num: 382, ps: [382, 528, 380],
  one: 'Keep one pick. Item number k takes over with the chance 1/k.',
  when: 'You choose fairly from a stream or a long list, and you do not know how many items will come.',
  idea: 'Item k takes over with the chance 1/k. An older item had 1/(k − 1) and stays with (k − 1)/k, and the product is 1/k. So all are equal after every item.',
  steps: ['The first item is the pick.', 'Count each new item: it is number k.', 'With the chance 1/k it replaces the pick.', 'At the end, return the pick.', 'For m items: keep the first m. Item k comes in with the chance m/k and replaces a random one.'],
  trap: 'The same chance for every item is not fair. The later items then win too often.',
  say: 'It needs one pass and no length. If everything fits into an array, one random index is faster.',
  vs: [['shuffle', 'puts all values in a random order, so it needs all of them in memory']] },
]);

self.FAMOUS = FAMOUS;
// What the player plays on an algorithm's page.
self.famousAlgo = x => {
  const a = x.num ? DSA.playable(x.num) || XALG.find(y => y.lc === x.num) : x.anim ? XALG.find(y => y.id === x.anim) : x.own;
  return a && Object.assign({}, a, x.own ? { id: 'fa-' + x.id } : {}, { num: x.num, title: x.n, grp: x.g });
};
})();
