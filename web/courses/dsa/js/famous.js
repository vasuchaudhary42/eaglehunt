// Algorithms (#algos, #a-<id>): every algorithm an interviewer may ask for by name, one page each.
// The animation and the code come from a problem (`num`), an older animation (`anim`), or stand here (`own`: the
// same contract as in js/problems/*.js). `ps`: problems to practise. `vs`: algorithms that are easy to mix up with it.
// lv: 1 must know, 2 good to know, 3 advanced. Rules and check: section 3f of the dsa-course skill.
const FAMOUS = [];
(() => {
const rnd = n => Math.floor(Math.random() * n), letters = (n, abc) => Array.from({ length: n }, () => pick([...abc])).join('');
const add = (g, list) => list.forEach(x => FAMOUS.push(Object.assign({ g }, x)));
const OWN = {};

// ---------- bubble sort ----------
OWN.bubble = {
  fn: 'bubbleSort',
  code: [
    'function bubbleSort(a) {',
    '  for (let end = a.length - 1; end > 0; end--) {',
    '    let swapped = false;',
    '    for (let i = 0; i < end; i++) {',
    '      if (a[i] > a[i + 1]) {',
    '        [a[i], a[i + 1]] = [a[i + 1], a[i]];',
    '        swapped = true;',
    '      }',
    '    }',
    '    if (!swapped) break;           // no swap in a whole pass: sorted',
    '  }',
    '  return a;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [6, 2, 9, 4, 3] }, { nums: [1, 2, 5, 3, 7] }, { nums: [4, 4, 1] }],
  gen: () => ({ nums: R(2 + rnd(6), 1, 20) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [3, -1, 3, 0] }, [-1, 0, 3, 3]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length; let done = n;
    const show = (i, c) => [A('nums (green = final place)', a, { cls: k => (k >= done ? 'hit' : i >= 0 && (k === i || k === i + 1) ? c : ''), ptrs: i >= 0 ? [{ n: 'i', i, c: 'p1' }] : [] })];
    s(1, n > 1 ? `Compare neighbours and swap each pair that is in the wrong order. One pass over the list carries the biggest value to the end.` : 'With fewer than two values the list is sorted already.', show(-1), []);
    for (let end = n - 1; end > 0; end--) {
      let swapped = false;
      s(3, `A new pass over the indexes 0 to ${end}. There was no swap in this pass yet.`, show(-1), [['end', end], ['swapped', false]]);
      for (let i = 0; i < end; i++) {
        const l = a[i], r = a[i + 1], ask = { q: `The neighbours are ${l} and ${r}. What happens?`, right: l > r ? 'they are swapped' : 'they stay', wrong: [l > r ? 'they stay' : 'they are swapped'] };
        if (l > r) { [a[i], a[i + 1]] = [r, l]; swapped = true; s(7, `${l} is bigger than ${r}: swap them. ${l} is now at index ${i + 1}.`, show(i, 'on'), [['end', end], ['i', i], ['swapped', true]], { ask }); }
        else s(5, `${l} is not bigger than ${r}: leave both where they are.`, show(i, 'sel'), [['end', end], ['i', i], ['swapped', swapped]], { ask });
      }
      if (!swapped) { done = 0; s(10, `No swap in the whole pass, so every value is in order with its neighbour. Stop early.`, show(-1), [['end', end], ['swapped', false]]); break; }
      done = end; s(10, `There was a swap, so go on. ${a[end]} was the biggest value of this pass and is in its final place, index ${end}.`, show(-1), [['end', end], ['swapped', true]]);
    }
    done = 0; s(12, `Sorted: [${a.join(', ')}].`, show(-1), [], { end: true }); F.res = a; return F;
  },
};

// ---------- selection sort ----------
OWN.selection = {
  fn: 'selectionSort',
  code: [
    'function selectionSort(a) {',
    '  for (let i = 0; i < a.length - 1; i++) {',
    '    let min = i;                          // index of the smallest value so far',
    '    for (let j = i + 1; j < a.length; j++) {',
    '      if (a[j] < a[min]) min = j;',
    '    }',
    '    [a[i], a[min]] = [a[min], a[i]];      // one swap for each place',
    '  }',
    '  return a;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [7, 3, 9, 2, 5] }, { nums: [1, 2, 3, 4] }, { nums: [3, 3, 1] }],
  gen: () => ({ nums: R(2 + rnd(6), 1, 20) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [3, 1, 2, -4] }, [-4, 1, 2, 3]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length;
    const show = (done, min, j) => [A('nums (green = final place, violet = smallest so far)', a, { cls: k => (k < done ? 'hit' : k === min ? 'sel' : k === j ? 'on' : ''), ptrs: [...(min >= 0 ? [{ n: 'min', i: min, c: 'p2' }] : []), ...(j >= 0 ? [{ n: 'j', i: j, c: 'p1' }] : [])] })];
    s(1, n > 1 ? 'Fill the places from left to right. Each place gets the smallest value that is left.' : 'With fewer than two values the list is sorted already.', show(0, -1, -1), []);
    for (let i = 0; i < n - 1; i++) {
      let min = i; s(3, `Index ${i} is next. Its value ${a[i]} is the smallest one seen so far.`, show(i, min, -1), [['i', i], ['min', min]]);
      for (let j = i + 1; j < n; j++) {
        const old = a[min], less = a[j] < old, ask = { q: `The smallest value so far is ${old}. Now comes ${a[j]}. Does min change?`, right: less ? `yes, to index ${j}` : `no, it stays ${min}`, wrong: [less ? `no, it stays ${min}` : `yes, to index ${j}`] };
        if (less) min = j;
        s(5, less ? `${a[j]} is smaller than ${old}, so it is the smallest so far: min = ${j}. Nothing moves yet.` : `${a[j]} is not smaller than ${old}. min stays ${min}.`, show(i, min, j), [['i', i], ['j', j], ['min', min]], { ask });
      }
      const x = a[i], m = a[min]; [a[i], a[min]] = [m, x];
      s(7, min === i ? `${m} is the smallest value left and stands at index ${i} already. It stays.` : `Swap ${m} from index ${min} with ${x} from index ${i}. ${m} is in its final place.`, show(i + 1, -1, -1), [['i', i], ['min', min]]);
    }
    s(9, `Sorted: [${a.join(', ')}].`, show(n, -1, -1), [], { end: true }); F.res = a; return F;
  },
};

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
    'function kmp(text, word) {     // word has at least 1 letter',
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
    '  const code = (s, i) => s.charCodeAt(i) - 96;    // only a to z: 1 to 26',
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
  call: (C, d) => DSA.ops(C, d), presets: [{ init: [[5, 2, 7, 4]], ops: [['query', 0, 2], ['update', 1, 9], ['query', 0, 2]] }, { init: [[3, 8, 6]], ops: [['query', 1, 2], ['update', 2, 1], ['query', 0, 2]] }, { init: [[4]], ops: [['query', 0, 0], ['update', 0, 6], ['query', 0, 0]] }],
  gen: () => { const n = 1 + rnd(6); return { init: [R(n, 1, 20)], ops: Array.from({ length: 3 }, () => { if (Math.random() < 0.4) return ['update', rnd(n), 1 + rnd(20)]; const l = rnd(n); return ['query', l, l + rnd(n - l)]; }) }; },
  tests: [[{ init: [[2]], ops: [['query', 0, 0]] }, [2]], [{ init: [[3, 1, 2]], ops: [['query', 0, 2], ['update', 1, 5], ['query', 0, 2]] }, [1, null, 2]], [{ init: [[4, 4, 0, 9]], ops: [['query', 0, 1], ['query', 3, 3]] }, [4, 9]]],
  brute: d => { const a = d.init[0].slice(); return d.ops.map(([k, x, y]) => { if (k === 'update') { a[x] = y; return null; } return a.slice(x, y + 1).sort((p, q) => p - q)[0]; }); },
  run(d) {
    const a = d.init[0].slice(), n = a.length, F = [], s = rec(F), out = [], nodes = [], key = {};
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
    s(F[F.length - 1].line, `All calls are done. The queries returned ${out.filter(v => v !== null).join(', ') || 'nothing, there were only updates'}. A call goes down once and opens only a few nodes on each level.`, show({}), [], { end: true }); F.res = out; return F;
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
    s(3, `${asLetters(n)} Only the start ${names(start)} is known, with cost 0. All others are ∞.`, show(-1), [['n', n]]);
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
    s(2, E.length ? `${asLetters(n)} Sort the edges by cost: ${E.map(e => `${names(e[0])}${names(e[1])} ${e[2]}`).join(', ')}. Try the cheapest first.` : 'There are no edges.', show(-1), [['total', 0], ['used', 0]]);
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
    '  const max = a.reduce((m, x) => Math.max(m, x), 0);',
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

// ---------- counting inversions ----------
OWN.inversions = {
  fn: 'countInversions',
  code: [
    'function countInversions(nums) {',
    '  const a = nums.slice();                  // leave the input as it is',
    '  let count = 0;',
    '  for (let w = 1; w < a.length; w *= 2)',
    '    for (let lo = 0; lo < a.length - w; lo += 2 * w)',
    '      count += merge(a, lo, lo + w, Math.min(lo + 2 * w, a.length));',
    '  return count;',
    '}',
    'function merge(a, lo, mid, hi) {           // sorts lo to hi − 1 and counts',
    '  const L = a.slice(lo, mid), R = a.slice(mid, hi);',
    '  let i = 0, j = 0, k = lo, found = 0;',
    '  while (i < L.length && j < R.length) {',
    '    if (L[i] <= R[j]) a[k++] = L[i++];',
    '    else { a[k++] = R[j++]; found += L.length - i; }   // all left ones still waiting',
    '  }',
    '  while (i < L.length) a[k++] = L[i++];',
    '  while (j < R.length) a[k++] = R[j++];',
    '  return found;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [5, 2, 6, 1, 3] }, { nums: [1, 2, 3, 4] }, { nums: [4, 3, 3, 1] }],
  gen: () => ({ nums: R(2 + rnd(7), 1, 12) }), tests: [[{ nums: [] }, 0], [{ nums: [2, 2] }, 0], [{ nums: [3, 2, 1] }, 3], [{ nums: [1, 4, 2, 0] }, 4]],
  brute: d => d.nums.reduce((t, x, i) => t + d.nums.slice(i + 1).filter(y => y < x).length, 0),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length; let count = 0;
    const all = (lo, hi) => A('the list', a, { cls: k => (k >= lo && k < hi ? 'sel' : '') });
    s(3, n > 1 ? 'Sort with merge sort and count on the way. Each value alone is a sorted run of length 1.' : 'With fewer than two values there is no pair.', [all(0, 0)], [['count', 0]]);
    for (let w = 1; w < n; w *= 2) for (let lo = 0; lo < n - w; lo += 2 * w) {
      const mid = lo + w, hi = Math.min(lo + 2 * w, n), Lf = a.slice(lo, mid), Rt = a.slice(mid, hi); let i = 0, j = 0, k = lo, found = 0;
      const show = (blk) => [all(lo, hi), A('L, the left run', Lf, { cls: x => (x < i ? 'pre' : blk ? 'bad' : x === i ? 'on' : ''), ptrs: i < Lf.length ? [{ n: 'i', i, c: 'p1' }] : [] }), A('R, the right run', Rt, { cls: x => (x < j ? 'pre' : x === j ? 'on' : ''), ptrs: j < Rt.length ? [{ n: 'j', i: j, c: 'p2' }] : [] })];
      const vars = () => [['w', w], ['found', found], ['count', count]];
      s(11, `Merge the runs [${Lf.join(', ')}] and [${Rt.join(', ')}]. ${w === 1 && lo === 0 ? 'In the input, every value of the left run stands before every value of the right run.' : 'Left still stands before right in the input.'}`, show(), vars());
      while (i < Lf.length && j < Rt.length) {
        const x = Lf[i], y = Rt[j], left = Lf.length - i;
        const ask = { q: `The fronts are ${x} and ${y}. How many inversions does this step add?`, right: x <= y ? '0' : String(left), wrong: x <= y ? [String(left)] : ['0', String(left + 1)] };
        if (x <= y) { a[k++] = x; i++; s(13, `${x} is not bigger than ${y}, so ${x} goes first. That is the right order: nothing to count.`, show(), vars(), { ask }); }
        else { a[k++] = y; j++; found += left; s(14, `${y} goes before ${Lf.slice(i).join(', ')} from the left run. ${left === 1 ? 'That is 1 inversion' : `They are all bigger than ${y}: ${left} inversions at once`}. found = ${found}.`, show(true), vars(), { ask }); }
      }
      const restL = Lf.slice(i), restR = Rt.slice(j); while (i < Lf.length) a[k++] = Lf[i++]; while (j < Rt.length) a[k++] = Rt[j++];
      s(restL.length ? 16 : 17, `Copy the rest: ${restL.concat(restR).join(', ')}. ${restL.length ? 'These pairs were counted already.' : 'Nothing on the left is waiting, so there is nothing to count.'}`, show(), vars());
      count += found; s(6, `This merge found ${found}. The count is ${count} now.`, [all(lo, hi)], [['w', w], ['count', count]]);
    }
    s(7, `The list is sorted, and it had ${count} inversion${count === 1 ? '' : 's'}.`, [all(0, n)], [['count', count]], { end: true }); F.res = count; return F;
  },
};

// ---------- GCD ----------
OWN.gcd = {
  fn: 'gcd',
  code: [
    'function gcd(a, b) {',
    '  while (b !== 0) {',
    '    const rest = a % b;',
    '    a = b;',
    '    b = rest;',
    '  }',
    '  return a;',
    '}',
  ],
  call: (f, d) => f(d.a, d.b), presets: [{ a: 84, b: 30 }, { a: 18, b: 48 }, { a: 35, b: 12 }],
  gen: () => ({ a: 1 + rnd(90), b: 1 + rnd(90) }), tests: [[{ a: 7, b: 0 }, 7], [{ a: 0, b: 5 }, 5], [{ a: 9, b: 9 }, 9], [{ a: 13, b: 21 }, 1]],
  brute: d => { for (let g = Math.max(d.a, d.b); g > 0; g--) if (d.a % g === 0 && d.b % g === 0) return g; return 0; },
  run(d) {
    let { a, b } = d; const F = [], s = rec(F), rows = [];
    const table = () => G('the pairs so far', [...rows.map(r => r.map(v => ({ v, c: 'pre' }))), [a, b, ''].map(v => ({ v, c: v === '' ? '' : 'on' }))], { ch: ['a', 'b', 'rest'] });
    s(1, `Find the biggest number that divides both ${a} and ${b}.`, [table()], [['a', a], ['b', b]]);
    while (b !== 0) {
      const rest = a % b, times = (a - rest) / b, many = times > 6;
      const cells = many ? [b, b, '…', b] : Array(times).fill(b); if (rest || !times) cells.push(rest);
      const cut = A(`a = ${a}, cut into pieces of b = ${b} (yellow = rest)`, cells, { cls: k => ((rest || !times) && k === cells.length - 1 ? 'on' : 'sel') });
      s(3, `${a} = ${times} × ${b} + ${rest}. ${rest ? `So a number that divides ${a} and ${b} must divide the rest ${rest} too.` : `There is no rest: ${b} divides ${a}.`}`, [cut, table()], [['a', a], ['b', b], ['rest', rest]], { ask: { q: `What is the rest of ${a} divided by ${b}?`, right: String(rest), wrong: [String(rest + 1), String(rest + 1 === b ? b + 1 : b)] } });
      rows.push([a, b, rest]); a = b; b = rest;
      s(5, `Go on with the pair ${a} and ${b}. It has the same common divisors as the pair before.`, [table()], [['a', a], ['b', b]]);
    }
    s(7, `b is 0, and every number divides 0. So the answer is a = ${a}.`, [table()], [['a', a], ['b', b]], { end: true }); F.res = a; return F;
  },
};

// ---------- BFS on a graph ----------
const list = l => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`), asLetters = n => (n === 1 ? 'The picture calls node 0 A.' : `The picture calls node 0 A${n > 2 ? ', node 1 B, and so on' : ' and node 1 B'}.`);
const randEdges = (n, tries, w) => { const seen = new Set(), out = []; for (let k = 0; k < tries; k++) { const a = rnd(n), b = rnd(n); if (a === b || seen.has(a * 9 + b)) continue; seen.add(a * 9 + b); out.push(w ? [a, b, w()] : [a, b]); } return out; };
OWN.bfs = {
  fn: 'bfs',
  code: [
    'function bfs(n, edges, start) {',
    '  const near = Array.from({ length: n }, () => []);',
    '  for (const [a, b] of edges) { near[a].push(b); near[b].push(a); }',
    '  const steps = Array(n).fill(-1);          // -1 = not reached yet',
    '  steps[start] = 0;',
    '  const queue = [start];',
    '  for (let head = 0; head < queue.length; head++) {',
    '    const a = queue[head];                  // the node that waits longest',
    '    for (const b of near[a]) {',
    '      if (steps[b] !== -1) continue;        // reached before, so not later than now',
    '      steps[b] = steps[a] + 1;              // this also marks b',
    '      queue.push(b);',
    '    }',
    '  }',
    '  return steps;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges, d.start),
  presets: [{ n: 6, edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [4, 5]], start: 0 }, { n: 5, edges: [[0, 1], [1, 2], [2, 3]], start: 1 }, { n: 4, edges: [[0, 1], [1, 2], [2, 3], [3, 0]], start: 2 }],
  gen: () => { const n = 1 + rnd(6), edges = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.random() < 0.4) edges.push([a, b]); return { n, edges, start: rnd(n) }; },
  tests: [[{ n: 1, edges: [], start: 0 }, [0]], [{ n: 2, edges: [], start: 1 }, [-1, 0]], [{ n: 4, edges: [[0, 1], [1, 2], [2, 3], [0, 3]], start: 0 }, [0, 1, 2, 1]]],
  // Slow and independent: lower the numbers along every edge until nothing changes.
  brute: d => { const D = Array(d.n).fill(99); D[d.start] = 0; for (let k = 0; k < d.n; k++) d.edges.forEach(([a, b]) => { D[a] = Math.min(D[a], D[b] + 1); D[b] = Math.min(D[b], D[a] + 1); }); return D.map(x => (x === 99 ? -1 : x)); },
  run(d) {
    const { n, edges, start } = d, near = Array.from({ length: n }, () => []), steps = Array(n).fill(-1), queue = [start], F = [], s = rec(F); edges.forEach(([a, b]) => { near[a].push(b); near[b].push(a); }); steps[start] = 0;
    const st = x => `${x} step${x === 1 ? '' : 's'}`;
    const show = (at, head, fresh = []) => [GR('graph (below each node: its steps)', ring(n, i => ({ c: i === at ? 'on' : fresh.includes(i) ? 'hit' : steps[i] < 0 ? '' : queue.indexOf(i) < head ? 'pre' : 'sel', lab: steps[i] < 0 ? '–' : steps[i] })), edges.map(([a, b]) => ({ a, b, c: (a === at && fresh.includes(b)) || (b === at && fresh.includes(a)) ? 'on' : '' }))), L('queue', queue.slice(head).map(i => `${names(i)} (${steps[i]})`), 'queue')];
    s(6, `${asLetters(n)} The start ${names(start)} is 0 steps away and waits in the queue. No other node is reached yet.`, show(-1, 0), [['start', names(start)]]);
    for (let head = 0; head < queue.length; head++) {
      const a = queue[head], fresh = near[a].filter(b => steps[b] < 0), old = near[a].filter(b => steps[b] >= 0), rest = queue.length - head - 1;
      s(8, `Take ${names(a)} from the front of the queue. It is ${st(steps[a])} away. ${rest ? 'The nodes that still wait are not nearer.' : 'Nothing else waits.'}`, show(a, head + 1), [['a', names(a)], ['steps[a]', steps[a]]]);
      fresh.forEach(b => { steps[b] = steps[a] + 1; queue.push(b); });
      const known = old.length ? `${list(old.map(names))} ${old.length === 1 ? 'has a number' : 'have numbers'} already` : '';
      if (fresh.length) s(12, `${list(fresh.map(names))} ${fresh.length === 1 ? 'is' : 'are'} new and next to ${names(a)}: ${steps[a]} + 1 = ${st(steps[a] + 1)}. Put ${fresh.length === 1 ? 'it' : 'them'} at the end of the queue.${known ? ` ${known}.` : ''}`, show(a, head + 1, fresh), [['a', names(a)], ['steps[a]', steps[a]]], { ask: { q: `${names(a)} is ${st(steps[a])} away. Its neighbour ${names(fresh[0])} is not reached yet. What happens to ${names(fresh[0])}?`, right: `It gets ${steps[a] + 1} and joins the queue`, wrong: [`It gets ${steps[a] + 2} and joins the queue`, 'It gets its number later, when it leaves the queue'] } });
      else s(old.length ? 10 : 9, old.length ? `${known}, and ${steps[a]} + 1 cannot be less. So ${names(a)} adds nothing.` : `${names(a)} has no neighbours, so it adds nothing.`, show(a, head + 1), [['a', names(a)], ['steps[a]', steps[a]]], old.length ? { ask: { q: `${names(a)} is ${st(steps[a])} away, and its neighbour ${names(old[0])} has the number ${steps[old[0]]}. What happens to ${names(old[0])}?`, right: 'Nothing, it was reached before', wrong: [`It gets ${steps[a] + 1}`, 'It joins the queue again'] } } : {});
    }
    const lost = steps.map((x, i) => i).filter(i => steps[i] < 0);
    s(15, `The queue is empty. ${lost.length ? `No way leads to ${list(lost.map(names))}, so ${lost.length === 1 ? 'its number stays' : 'their numbers stay'} −1.` : 'Every node has its fewest steps.'} Return the numbers.`, show(-1, queue.length), [], { end: true }); F.res = steps; return F;
  },
};

// ---------- cycle in a directed graph (three colours) ----------
OWN.cycle = {
  fn: 'hasCycle',
  code: [
    'function hasCycle(n, edges) {',
    '  const next = Array.from({ length: n }, () => []);',
    '  for (const [a, b] of edges) next[a].push(b);',
    '  const state = Array(n).fill(0);          // 0 = new, 1 = on the path, 2 = done',
    '  const visit = a => {',
    '    state[a] = 1;',
    '    for (const b of next[a]) {',
    '      if (state[b] === 1) return true;     // back on our own path: a cycle',
    '      if (state[b] === 0 && visit(b)) return true;',
    '    }',
    '    state[a] = 2;                          // no cycle can be reached from a',
    '    return false;',
    '  };',
    '  for (let a = 0; a < n; a++) if (state[a] === 0 && visit(a)) return true;',
    '  return false;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges),
  presets: [{ n: 5, edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [4, 0]] }, { n: 4, edges: [[0, 1], [0, 2], [1, 3], [2, 3]] }, { n: 4, edges: [[0, 1], [2, 1], [2, 3], [3, 2]] }],
  gen: () => { const n = 1 + rnd(6); return { n, edges: randEdges(n, rnd(8)) }; },
  tests: [[{ n: 1, edges: [] }, false], [{ n: 1, edges: [[0, 0]] }, true], [{ n: 2, edges: [[0, 1], [1, 0]] }, true], [{ n: 3, edges: [[0, 1], [1, 2], [0, 2]] }, false]],
  // Slow and independent: does any node reach itself again?
  brute: d => { const R = Array.from({ length: d.n }, () => Array(d.n).fill(false)); d.edges.forEach(([a, b]) => { R[a][b] = true; }); for (let k = 0; k < d.n; k++) for (let i = 0; i < d.n; i++) for (let j = 0; j < d.n; j++) if (R[i][k] && R[k][j]) R[i][j] = true; return R.some((r, i) => r[i]); },
  run(d) {
    const { n, edges } = d, next = Array.from({ length: n }, () => []), state = Array(n).fill(0), path = [], F = [], s = rec(F); edges.forEach(([a, b]) => next[a].push(b));
    const show = (at, e = [], c = 'on') => [GR('graph (violet = on the path, grey = done)', ring(n, i => ({ c: c === 'bad' && path.indexOf(i) >= path.indexOf(e[1]) && state[i] === 1 ? 'bad' : i === at ? 'on' : ['', 'sel', 'pre'][state[i]] })), edges.map(([a, b]) => ({ a, b, dir: true, c: a === e[0] && b === e[1] ? c : '' }))), A('state', state.map((x, i) => `${names(i)} ${x}`), { cls: i => ['', 'sel', 'pre'][state[i]] }), L('path', path.map(names))];
    const vars = a => [['a', names(a)], ['path', path.map(names).join(' → ')]];
    s(4, `${asLetters(n)} All nodes are new, so every state is 0.`, show(-1), [['n', n]]);
    const visit = (a, by) => {
      state[a] = 1; path.push(a);
      s(6, by === undefined ? `${names(a)} is new. Start a path here: its state becomes 1.` : `${names(by)}→${names(a)}: ${names(a)} is new, so go there. It joins the path: state 1.`, show(a, by === undefined ? [] : [by, a]), vars(a));
      for (const b of next[a]) {
        const ask = { q: `The path is ${path.map(names).join(' → ')}. An arrow leads from ${names(a)} to ${names(b)}, and ${names(b)} has state ${state[b]}. What now?`, right: ['Visit it', 'It is a cycle', 'Skip it, no cycle goes through it'][state[b]], wrong: ['Visit it', 'It is a cycle', 'Skip it, no cycle goes through it'].filter((_, i) => i !== state[b]) };
        if (state[b] === 1) { const ringPath = path.slice(path.indexOf(b)).concat(b).map(names).join(' → '); s(8, `${names(a)}→${names(b)}: ${names(b)} has state 1, so it is on our own path. We came back: ${ringPath} is a cycle. Return true.`, show(a, [a, b], 'bad'), vars(a), { ask, end: true }); return true; }
        if (state[b] === 2) { s(9, `${names(a)}→${names(b)}: ${names(b)} has state 2. We were there before, and no cycle can be reached from it. Skip it.`, show(a, [a, b]), vars(a), { ask }); continue; }
        if (visit(b, a)) return true;
      }
      state[a] = 2; path.pop();
      s(11, `${next[a].length ? `All arrows of ${names(a)} are checked` : `No arrow starts at ${names(a)}`}. It leaves the path and is done: state 2.`, show(a), [['a', names(a)], ['path', path.map(names).join(' → ') || 'empty']]);
      return false;
    };
    for (let a = 0; a < n; a++) if (state[a] === 0 && visit(a)) { F.res = true; return F; }
    s(15, `Every node is done, and no arrow led back to the path. There is no cycle: return false.`, show(-1), [], { end: true }); F.res = false; return F;
  },
};

// ---------- Union-Find ----------
OWN.union = {
  fn: 'UnionFind',
  code: [
    'class UnionFind {',
    '  constructor(n) {',
    '    this.parent = Array.from({ length: n }, (_, i) => i);   // everybody leads themselves',
    '    this.size = Array(n).fill(1);',
    '  }',
    '  find(x) {                                 // the leader of the group of x',
    '    if (this.parent[x] === x) return x;',
    '    this.parent[x] = this.find(this.parent[x]);   // shorten: point to the leader',
    '    return this.parent[x];',
    '  }',
    '  union(a, b) {',
    '    a = this.find(a);',
    '    b = this.find(b);',
    '    if (a === b) return false;              // one group already',
    '    if (this.size[a] < this.size[b]) [a, b] = [b, a];',
    '    this.parent[b] = a;                     // the smaller group goes under the bigger one',
    '    this.size[a] += this.size[b];',
    '    return true;',
    '  }',
    '  same(a, b) {',
    '    return this.find(a) === this.find(b);',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, { init: [d.n], ops: d.ops }),
  presets: [{ n: 5, ops: [['union', 0, 1], ['union', 2, 3], ['union', 1, 3], ['same', 0, 4], ['union', 3, 4], ['union', 4, 1]] }, { n: 4, ops: [['union', 0, 1], ['union', 2, 1], ['same', 0, 2], ['same', 2, 3]] }, { n: 3, ops: [['union', 0, 1], ['union', 1, 0]] }],
  gen: () => { const n = 2 + rnd(5); return { n, ops: Array.from({ length: 2 + rnd(5) }, () => { const a = rnd(n), b = (a + 1 + rnd(n - 1)) % n; return [Math.random() < 0.7 ? 'union' : 'same', a, b]; }) }; },
  tests: [[{ n: 1, ops: [['same', 0, 0]] }, [true]], [{ n: 2, ops: [['same', 0, 1], ['union', 0, 1], ['same', 1, 0]] }, [false, true, true]], [{ n: 4, ops: [['union', 0, 1], ['union', 2, 3], ['same', 1, 2], ['union', 1, 2], ['union', 0, 3]] }, [true, true, false, true, false]]],
  // Slow and independent: every node carries the number of its group, and a union rewrites all of them.
  brute: d => { const g = Array.from({ length: d.n }, (_, i) => i); return d.ops.map(([k, a, b]) => { const x = g[a], y = g[b]; if (k === 'same') return x === y; g.forEach((v, i) => { if (v === y) g[i] = x; }); return x !== y; }); },
  run(d) {
    const { n, ops } = d, p = Array.from({ length: n }, (_, i) => i), size = Array(n).fill(1), F = [], s = rec(F), out = [];
    const show = (on = [], c = 'on') => [GR('an arrow leads to the parent, a leader has none', circ(n).map((q, i) => Object.assign({ id: i, v: i, c: on.includes(i) ? c : p[i] === i ? 'sel' : '', lab: p[i] === i ? `size ${size[i]}` : '' }, q)), p.map((x, i) => ({ a: i, b: x, dir: true, c: '' })).filter(e => e.a !== e.b)), A('parent', p, { cls: i => (on.includes(i) ? c : '') })];
    s(3, `${n} nodes, and each one is its own leader. So there are ${n} groups of size 1.`, show(), [['n', n]]);
    const find = (x, call) => {
      const way = [x]; while (p[way[way.length - 1]] !== way[way.length - 1]) way.push(p[way[way.length - 1]]);
      const lead = way[way.length - 1], far = way.slice(0, -2), text = way.length === 1 ? `${x} is its own parent, so it is the leader.` : `Follow the parents: ${way.join(' → ')}. The leader is ${lead}.`;
      far.forEach(y => { p[y] = lead; });
      s(way.length === 1 ? 7 : 8, `${call}: find(${x}). ${text}${far.length ? ` Now ${list(far)} point${far.length === 1 ? 's' : ''} straight to ${lead}, so the next search is shorter.` : ''}`, show(way), [['x', x], ['leader', lead]]); return lead;
    };
    for (const [k, x, y] of ops) {
      const call = `${k}(${x}, ${y})`; let a = find(x, call), b = find(y, call); const eq = a === b;
      const ask = { q: `${call}: the leader of ${x} is ${a} and the leader of ${y} is ${b}. ${k === 'same' ? 'What is the answer?' : 'What does union do?'}`, right: k === 'same' ? String(eq) : eq ? 'Nothing, it is one group already' : 'It joins the two leaders', wrong: k === 'same' ? [String(!eq)] : [eq ? 'It joins the two leaders' : 'Nothing, it is one group already'].concat(a === x && b === y ? [] : [`It sets the parent of ${y} to ${x}`]) };
      if (k === 'same') { out.push(eq); s(21, `${call}: the leaders are ${a} and ${b}. ${eq ? 'It is the same leader, so one group: true.' : 'They differ, so these are two groups: false.'}`, show([a, b], eq ? 'hit' : 'out'), [['answer', eq]], { ask }); continue; }
      if (eq) { out.push(false); s(14, `${call}: both have the leader ${a}. They are in one group already, so this link would close a cycle. Return false.`, show([a], 'out'), [['a', a], ['b', b]], { ask }); continue; }
      const sa = size[a], sb = size[b]; if (sa < sb) [a, b] = [b, a]; p[b] = a; size[a] += size[b]; out.push(true);
      s(17, `${call}: ${sa === sb ? `both groups have size ${sa}, so leader ${a} stays leader` : `${a} leads the bigger group`}. Leader ${b} now points to leader ${a}, and the group of ${a} has size ${size[a]}. Return true.`, show([a, b], 'hit'), [['a', a], ['b', b]], { ask });
    }
    const left = p.filter((x, i) => x === i).length;
    s(1, `Done. The answers in order: ${out.join(', ')}. ${left} group${left === 1 ? ' is' : 's are'} left.`, show(), [['groups', left]], { end: true }); F.res = out; return F;
  },
};

// ---------- Dijkstra ----------
OWN.dijkstra = {
  fn: 'dijkstra', uses: ['Heap'],
  code: [
    'function dijkstra(n, edges, start) {',
    '  const next = Array.from({ length: n }, () => []);',
    '  for (const [a, b, w] of edges) next[a].push([b, w]);   // from a to b for cost w',
    '  const dist = Array(n).fill(Infinity);',
    '  dist[start] = 0;',
    '  const heap = new Heap((x, y) => x[0] - y[0]);   // [cost, node], cheapest on top',
    '  heap.push([0, start]);',
    '  while (heap.size) {',
    '    const [cost, a] = heap.pop();',
    '    if (cost > dist[a]) continue;           // old entry: a cheaper way is known',
    '    for (const [b, w] of next[a]) {',
    '      if (cost + w < dist[b]) {',
    '        dist[b] = cost + w;',
    '        heap.push([dist[b], b]);',
    '      }',
    '    }',
    '  }',
    '  return dist;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges, d.start).map(show8),
  presets: [{ n: 5, edges: [[0, 1, 6], [0, 2, 2], [2, 1, 3], [1, 3, 1], [2, 3, 8], [3, 4, 5]], start: 0 }, { n: 4, edges: [[1, 0, 4], [0, 1, 4], [1, 2, 7], [0, 2, 1]], start: 1 }, { n: 3, edges: [[0, 1, 2], [1, 2, 3], [0, 2, 5]], start: 0 }],
  gen: () => { const n = 1 + rnd(6); return { n, edges: randEdges(n, 2 + rnd(9), () => rnd(10)), start: rnd(n) }; },
  tests: [[{ n: 1, edges: [], start: 0 }, [0]], [{ n: 2, edges: [[1, 0, 3]], start: 0 }, [0, '∞']], [{ n: 3, edges: [[0, 1, 9], [0, 2, 1], [2, 1, 1]], start: 0 }, [0, 2, 1]]],
  // Slow and independent: try every way that visits no node twice.
  brute: d => { const best = Array(d.n).fill(Infinity), go = (a, sum, used) => { best[a] = Math.min(best[a], sum); d.edges.forEach(([x, b, w]) => { if (x === a && !used.includes(b)) go(b, sum + w, used.concat(b)); }); }; go(d.start, 0, [d.start]); return best.map(show8); },
  run(d) {
    const { n, edges, start } = d, dist = Array(n).fill(Infinity), done = new Set(), F = [], s = rec(F); let H = [[0, start]]; dist[start] = 0;
    const show = (at, k = -1, c = 'on') => [GR('graph (below each node: its cheapest known cost)', ring(n, i => ({ c: k >= 0 && edges[k][1] === i ? c : i === at ? 'on' : done.has(i) ? 'pre' : dist[i] < Infinity ? 'sel' : '', lab: show8(dist[i]) })), edges.map(([a, b, w], i) => ({ a, b, w, dir: true, c: i === k ? 'on' : '' }))), L('heap, cheapest first', H.map(([c, i]) => `${names(i)} ${c}`))];
    s(7, `${asLetters(n)} The start ${names(start)} costs 0 and goes into the heap. All other costs are ∞.`, show(-1), [['start', names(start)]]);
    while (H.length) {
      const all = H.slice(), [cost, a] = H.shift(), other = all.find(e => e[1] !== a && e[0] > cost), ask = other ? { ask: { q: `The heap holds ${list(all.map(([c, i]) => `${names(i)} ${c}`))}. Which entry comes out?`, right: `${names(a)} ${cost}`, wrong: [`${names(other[1])} ${other[0]}`] } } : {};
      if (cost > dist[a]) { s(10, `Pop ${names(a)} with cost ${cost}. That is an old entry: ${names(a)} already has the cheaper cost ${dist[a]}. Skip it.`, show(a), [['cost', cost], ['a', names(a)]]); continue; }
      done.add(a); const out = edges.map((e, k) => k).filter(k => edges[k][0] === a);
      s(9, `Pop ${names(a)} with cost ${cost}, ${H.length ? `the cheapest entry. Every other open way costs at least ${cost} already` : 'the only entry. No other way is open'}, so this cost is final.${out.length ? '' : ` No arrow starts at ${names(a)}.`}`, show(a), [['cost', cost], ['a', names(a)]], ask);
      for (const k of out) {
        const [, b, w] = edges[k], was = dist[b], now = cost + w, ok = now < was;
        if (ok) { dist[b] = now; H.push([now, b]); H.sort((x, y) => x[0] - y[0]); }
        s(ok ? 14 : 12, `${names(a)}→${names(b)}: ${cost} + ${w} = ${now}. ${ok ? `That is less than ${show8(was)}. Write it down and push ${names(b)} ${now}.` : `${names(b)} already has ${was}, so nothing changes.`}`, show(a, k, ok ? 'hit' : 'out'), [['cost', cost], ['a', names(a)], ['b', names(b)], ['w', w]], { ask: { q: `${names(a)} costs ${cost}, the arrow ${names(a)}→${names(b)} costs ${w}, and ${names(b)} has ${show8(was)}. What does ${names(b)} have after this step?`, right: String(show8(ok ? now : was)), wrong: [String(show8(ok ? was : now === was ? was + 1 : now))] } });
      }
    }
    s(18, `The heap is empty. The cheapest costs are ${dist.map((v, i) => `${names(i)} ${show8(v)}`).join(', ')}.`, show(-1), [], { end: true }); F.res = dist.map(show8); return F;
  },
};

// ---------- Floyd–Warshall ----------
OWN.floyd = {
  fn: 'floydWarshall',
  code: [
    'function floydWarshall(n, edges) {',
    '  const dist = Array.from({ length: n }, () => Array(n).fill(Infinity));',
    '  for (let i = 0; i < n; i++) dist[i][i] = 0;',
    '  for (const [a, b, w] of edges) dist[a][b] = w;',
    '  for (let k = 0; k < n; k++) {               // k may now be a stop',
    '    for (let i = 0; i < n; i++) {',
    '      for (let j = 0; j < n; j++) {',
    '        const way = dist[i][k] + dist[k][j];  // from i to j through k',
    '        if (way < dist[i][j]) dist[i][j] = way;',
    '      }',
    '    }',
    '  }',
    '  return dist;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges).map(r => r.map(show8)),
  presets: [{ n: 4, edges: [[0, 1, 3], [0, 2, 8], [1, 2, 2], [2, 3, 1], [3, 0, 4]] }, { n: 4, edges: [[0, 2, 1], [2, 1, 1], [1, 3, 1], [0, 3, 9]] }, { n: 3, edges: [[0, 1, 1], [2, 1, 6]] }],
  gen: () => { const n = 1 + rnd(4); return { n, edges: randEdges(n, 2 + rnd(9), () => 1 + rnd(9)) }; },
  tests: [[{ n: 1, edges: [] }, [[0]]], [{ n: 2, edges: [[0, 1, 5]] }, [[0, 5], ['∞', 0]]], [{ n: 3, edges: [[0, 2, 9], [0, 1, 1], [1, 2, 1]] }, [[0, 1, 2], ['∞', 0, 1], ['∞', '∞', 0]]]],
  // Slow and independent: from every node, try every way that visits no node twice.
  brute: d => Array.from({ length: d.n }, (_, i) => { const best = Array(d.n).fill(Infinity), go = (a, sum, used) => { best[a] = Math.min(best[a], sum); d.edges.forEach(([x, b, w]) => { if (x === a && !used.includes(b)) go(b, sum + w, used.concat(b)); }); }; go(i, 0, [i]); return best.map(show8); }),
  run(d) {
    const { n, edges } = d, D = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))), F = [], s = rec(F), abc = Array.from({ length: n }, (_, i) => names(i)); edges.forEach(([a, b, w]) => { D[a][b] = w; });
    const show = (k = -1, i = -1, j = -1) => [G('cost from the row to the column', D.map((r, x) => r.map((v, y) => ({ v: show8(v), c: x === i && y === j ? 'hit' : i >= 0 && ((x === i && y === k) || (x === k && y === j)) ? 'on' : i < 0 && k >= 0 && (x === k || y === k) ? 'sel' : '' }))), { rh: abc, ch: abc }), GR('graph', ring(n, x => ({ c: x === k ? 'on' : x === i || x === j ? 'sel' : '' })), edges.map(([a, b, w]) => ({ a, b, w, dir: true, c: '' })))];
    s(4, `${asLetters(n)} The table holds the direct arrows, 0 from a node to itself, and ∞ where no arrow leads.`, show(), [['n', n]]);
    for (let k = 0; k < n; k++) {
      s(5, `Now ${names(k)} may be a stop. The marked column says what it costs to reach ${names(k)}, and the marked row what it costs to go on from there.`, show(k), [['k', names(k)]]);
      let hits = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const way = D[i][k] + D[k][j], was = D[i][j]; if (way >= was) continue; D[i][j] = way; hits++;
        s(9, `${names(i)} to ${names(j)} through ${names(k)}: ${D[i][k]} + ${D[k][j]} = ${way}. That is less than ${show8(was)}, so write ${way}.`, show(k, i, j), [['k', names(k)], ['i', names(i)], ['j', names(j)], ['way', way]], { ask: { q: `${names(i)} to ${names(k)} costs ${D[i][k]}, ${names(k)} to ${names(j)} costs ${D[k][j]}. The table says ${show8(was)} for ${names(i)} to ${names(j)}. What does it say after this step?`, right: String(way), wrong: [String(show8(was)), String(way + 1)].filter((x, q, l) => l.indexOf(x) === q) } }); }
      if (!hits) s(9, `No pair gets cheaper with the stop ${names(k)}, so the table stays as it is.`, show(k), [['k', names(k)]], { ask: { q: `${names(k)} may now be a stop. Which pairs can get cheaper?`, right: `Only pairs with a way to ${names(k)} and a way on from ${names(k)}`, wrong: ['All pairs in the table'] } });
    }
    s(13, `Every node was allowed as a stop. The table now holds the cheapest cost for each pair${D.flat().includes(Infinity) ? ', and ∞ means that no way exists' : ''}.`, show(), [], { end: true }); F.res = D.map(r => r.map(show8)); return F;
  },
};

// ---------- Prim ----------
OWN.prim = {
  fn: 'prim', uses: ['Heap'],
  code: [
    'function prim(n, edges) {',
    '  const near = Array.from({ length: n }, () => []);',
    '  for (const [a, b, w] of edges) { near[a].push([b, w]); near[b].push([a, w]); }',
    '  const inTree = Array(n).fill(false);',
    '  const heap = new Heap((x, y) => x[0] - y[0]);   // [cost of one edge, node behind it]',
    '  heap.push([0, 0]);                        // start at node 0, for free',
    '  let total = 0, count = 0;',
    '  while (heap.size && count < n) {',
    '    const [w, a] = heap.pop();',
    '    if (inTree[a]) continue;                // a cheaper edge has brought it in',
    '    inTree[a] = true;',
    '    total += w;',
    '    count++;',
    '    for (const [b, cost] of near[a]) if (!inTree[b]) heap.push([cost, b]);',
    '  }',
    '  return count === n ? total : -1;          // -1: not all nodes can be connected',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges), presets: [{ n: 5, edges: [[0, 1, 4], [1, 2, 2], [0, 2, 1], [2, 3, 7], [3, 4, 3], [1, 3, 5]] }, { n: 4, edges: [[0, 1, 6], [1, 2, 2], [2, 3, 3], [3, 0, 1]] }, { n: 3, edges: [[0, 1, 2]] }],
  gen: OWN.kruskal.gen, tests: OWN.kruskal.tests, brute: OWN.kruskal.brute,
  run(d) {
    const { n, edges } = d, inTree = Array(n).fill(false), tree = new Set(), F = [], s = rec(F); let H = [[0, 0, -1]], total = 0, count = 0;
    const name = ([w, a, k]) => (k < 0 ? `start ${names(a)} 0` : `${names(edges[k][0] === a ? edges[k][1] : edges[k][0])}–${names(a)} ${w}`);
    const show = (at, k = -1) => [GR('graph (green = in the tree)', ring(n, i => ({ c: i === at ? 'on' : inTree[i] ? 'hit' : '' })), edges.map(([a, b, w], i) => ({ a, b, w, c: tree.has(i) ? 'hit' : i === k ? 'out' : H.some(e => e[2] === i) ? 'sel' : '' }))), L('heap: edges to try, cheapest first', H.map(name))];
    const vars = () => [['total', total], ['count', count]];
    s(7, `${asLetters(n)} The tree will grow from ${names(0)}. ${names(0)} needs no edge, so it costs 0.`, show(-1), vars());
    while (H.length && count < n) {
      const all = H.slice(), top = H.shift(), [w, a, k] = top, other = all.find(e => e[0] > w);
      if (inTree[a]) { s(10, `The next edge is ${name(top)}, but ${names(a)} is in the tree already. The edge would close a cycle, so skip it.`, show(-1, k), vars()); continue; }
      inTree[a] = true; total += w; count++; if (k >= 0) tree.add(k);
      s(13, k < 0 ? `Pop ${names(a)}. The tree is ${names(a)} alone, and the total is 0.` : `${name(top)} is the cheapest edge that waits, and ${names(a)} is still outside. Take it: total ${total - w} + ${w} = ${total}.`, show(a), vars(), other ? { ask: { q: `The heap holds ${list(all.map(name))}. Which edge is tried next?`, right: name(top), wrong: [name(other)] } } : {});
      const add = edges.map((e, i) => [e, i]).filter(([[x, y]]) => (x === a && !inTree[y]) || (y === a && !inTree[x])).map(([[x, y, c], i]) => [c, x === a ? y : x, i]);
      if (add.length) { H = H.concat(add).sort((x, y) => x[0] - y[0]); s(14, `From ${names(a)}, ${add.length === 1 ? 'this edge leads' : 'these edges lead'} out of the tree: ${add.map(name).join(', ')}. Push ${add.length === 1 ? 'it' : 'them'}.`, show(a), vars()); }
    }
    const ok = count === n, missing = inTree.map((x, i) => i).filter(i => !inTree[i]).map(names); F.res = ok ? total : -1;
    s(16, ok ? `All ${n} node${n === 1 ? ' is' : 's are'} in the tree. The smallest total is ${total}.` : `No edges are left, but ${list(missing)} ${missing.length === 1 ? 'is' : 'are'} still outside. The graph is not connected: return −1.`, show(-1), vars(), { end: true }); return F;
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
    s(4, `${asLetters(n)} Which nodes can reach each other in both directions? First we walk along the arrows, and write each node down when all its ways are done.`, show(-1), [['n', n]]);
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

// ---------- sliding window ----------
OWN.window = {
  fn: 'longestPiece',
  code: [
    'function longestPiece(nums, limit) {          // no value is negative',
    '  let left = 0, sum = 0, best = 0;',
    '  for (let right = 0; right < nums.length; right++) {',
    '    sum += nums[right];                       // the next value comes in',
    '    while (sum > limit) {                     // the rule is broken',
    '      sum -= nums[left];                      // the oldest value goes out',
    '      left++;',
    '    }',
    '    best = Math.max(best, right - left + 1);  // the rule holds again',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.limit), presets: [{ nums: [2, 4, 1, 3, 1, 2, 7], limit: 8 }, { nums: [3, 9, 2, 2], limit: 5 }, { nums: [1, 0, 2], limit: 4 }],
  gen: () => ({ nums: R(3 + rnd(6), 0, 9), limit: rnd(16) }), tests: [[{ nums: [], limit: 3 }, 0], [{ nums: [5], limit: 4 }, 0], [{ nums: [4, 1, 1, 1, 5], limit: 3 }, 3]],
  brute: d => { let b = 0; d.nums.forEach((_, i) => { for (let j = i + 1; j <= d.nums.length; j++) if (d.nums.slice(i, j).reduce((x, y) => x + y, 0) <= d.limit) b = Math.max(b, j - i); }); return b; },
  run(d) {
    const { nums, limit } = d, n = nums.length, F = [], s = rec(F); let left = 0, sum = 0, best = 0;
    const show = (right, c) => [A(`nums (${c === 'bad' ? 'red' : 'violet'} = the window)`, nums, { cls: i => (i >= left && i <= right ? c || 'sel' : i < left ? 'out' : ''), ptrs: right < 0 ? [] : [{ n: 'left', i: left, c: 'p1' }, { n: 'right', i: right, c: 'p2' }].filter(p => p.i < n) })];
    const vars = right => [['left', left], ['right', right], ['sum', sum], ['best', best]];
    s(2, `Find the longest piece without gaps with a sum of at most ${limit}. The window starts empty.`, show(-1), [['left', 0], ['sum', 0], ['best', 0]]);
    for (let right = 0; right < n; right++) {
      sum += nums[right];
      s(4, `${nums[right]} comes in. The sum is ${sum}. ${sum > limit ? `That is over ${limit}, so the window must shrink.` : `The limit is ${limit}, so the window is fine.`}`, show(right, sum > limit ? 'bad' : ''), vars(right), { ask: { q: `The sum is ${sum - nums[right]} and the limit is ${limit}. Now ${nums[right]} comes in. What happens next?`, right: sum > limit ? 'the left end must move' : 'nothing has to leave', wrong: [sum > limit ? 'nothing has to leave' : 'the left end must move', 'the window starts again from index 0'] } });
      while (sum > limit) {
        const x = nums[left]; sum -= x; left++;
        s(7, `${x} goes out on the left. The sum is ${sum}, ${sum > limit ? `still over ${limit}` : `not over ${limit}`}.${left > right ? ' The window is empty now.' : ''}`, show(right, sum > limit ? 'bad' : ''), vars(right));
      }
      const len = right - left + 1, up = len > best; best = Math.max(best, len);
      s(9, up ? `The window has length ${len}. That is a new best.` : `The window has length ${len}. The best stays ${best}.`, show(right, up ? 'hit' : ''), vars(right));
    }
    s(11, best ? `The longest piece with a sum of at most ${limit} has length ${best}.` : `No single value fits under ${limit}. The answer is 0.`, [A('nums', nums)], [['best', best]], { end: true }); F.res = best; return F;
  },
};

// ---------- difference array ----------
OWN.difference = {
  fn: 'addToRanges',
  code: [
    'function addToRanges(n, updates) {',
    '  const diff = Array(n + 1).fill(0);          // one extra place for ranges up to the end',
    '  for (const [from, to, add] of updates) {    // from and to both belong to the range',
    '    diff[from] += add;                        // the change begins here',
    '    diff[to + 1] -= add;                      // and stops here',
    '  }',
    '  const out = [];',
    '  let sum = 0;',
    '  for (let i = 0; i < n; i++) {',
    '    sum += diff[i];                           // all changes that reach index i',
    '    out.push(sum);',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.n, d.updates), presets: [{ n: 6, updates: [[1, 3, 5], [2, 5, 2], [0, 2, 1]] }, { n: 4, updates: [[0, 3, 4], [1, 2, -4]] }, { n: 3, updates: [[1, 1, 7]] }],
  gen: () => { const n = 3 + rnd(5); return { n, updates: Array.from({ length: 1 + rnd(4) }, () => { const a = rnd(n), b = rnd(n); return [Math.min(a, b), Math.max(a, b), rnd(12) - 3]; }) }; },
  tests: [[{ n: 3, updates: [] }, [0, 0, 0]], [{ n: 1, updates: [[0, 0, 5]] }, [5]], [{ n: 5, updates: [[0, 4, 1], [3, 4, 2]] }, [1, 1, 1, 3, 3]]],
  brute: d => Array.from({ length: d.n }, (_, i) => d.updates.filter(([a, b]) => a <= i && i <= b).reduce((t, u) => t + u[2], 0)),
  run(d) {
    const { n, updates } = d, diff = Array(n + 1).fill(0), out = [], F = [], s = rec(F);
    const show = (at, c) => [A('diff', diff, { cls: i => (i === at ? c : '') })];
    s(2, `There are ${n} places, all 0. diff gets one place more. It holds only the changes, not the values.`, show(-1), [['n', n]]);
    updates.forEach(([from, to, add], k) => {
      const v = [['from', from], ['to', to], ['add', add]];
      diff[from] += add; s(4, `Update ${k + 1}: add ${add} to index ${from} up to ${to}. Write ${add} at the start, index ${from}.`, show(from, 'hit'), v);
      diff[to + 1] -= add; s(5, `Index ${to} is the last one of this range. So take ${add} away at index ${to + 1}.`, show(to + 1, 'bad'), v, { ask: { q: `The range goes from index ${from} to ${to}, and both belong to it. Where does the change stop?`, right: `at index ${to + 1}`, wrong: [`at index ${to}`, `at index ${to + 2}`] } });
    });
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const was = sum; sum += diff[i]; out.push(sum);
      s(11, diff[i] ? `diff[${i}] is ${diff[i]}: the sum goes from ${was} to ${sum}. So index ${i} gets ${sum}.` : `diff[${i}] is 0: nothing begins or stops here. Index ${i} also gets ${sum}.`, [A('diff', diff, { cls: x => (x === i ? 'on' : x < i ? 'pre' : '') }), A('out', out, { cls: x => (x === i ? 'hit' : '') })], [['i', i], ['sum', sum]], { ask: { q: `The running sum is ${was}, and diff[${i}] is ${diff[i]}. Which value does index ${i} get?`, right: String(sum), wrong: [...new Set([diff[i], was, sum + 1, sum - 1, sum + 2])].filter(x => x !== sum).slice(0, 2).map(String) } });
    }
    s(13, `Done: [${out.join(', ')}]. Each update cost two writes, and the values came from one pass.`, [A('out', out, { cls: () => 'hit' })], [], { end: true }); F.res = out; return F;
  },
};

// ---------- cyclic sort ----------
OWN.cyclic = {
  fn: 'findMissing',
  code: [
    'function findMissing(nums) {                   // every value is from 1 to n',
    '  for (let i = 0; i < nums.length; i++) {',
    '    while (nums[nums[i] - 1] !== nums[i]) {    // its own place does not hold it yet',
    '      const home = nums[i] - 1;                // first: the swap changes nums[i]',
    '      [nums[i], nums[home]] = [nums[home], nums[i]];',
    '    }',
    '  }',
    '  const missing = [];',
    '  for (let i = 0; i < nums.length; i++) {',
    '    if (nums[i] !== i + 1) missing.push(i + 1);',
    '  }',
    '  return missing;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [3, 5, 4, 3, 1] }, { nums: [2, 3, 1] }, { nums: [2, 2, 2, 2] }],
  gen: () => { const n = 3 + rnd(5); return { nums: R(n, 1, n) }; }, tests: [[{ nums: [] }, []], [{ nums: [1] }, []], [{ nums: [4, 4, 1, 1] }, [2, 3]]],
  brute: d => d.nums.map((_, i) => i + 1).filter(v => !d.nums.includes(v)),
  run(d) {
    const nums = d.nums.slice(), n = nums.length, missing = [], F = [], s = rec(F);
    const show = (i, home) => [A('nums (green = in its own place)', nums, { cls: x => (x === home ? 'sel' : nums[x] === x + 1 ? 'hit' : x === i ? 'on' : ''), ptrs: i < 0 ? [] : [{ n: 'i', i, c: 'p1' }] })];
    if (n) s(2, `The values are 1 to ${n}. Value 1 belongs at index 0, value 2 at index 1, and so on.`, show(0), [['i', 0]]);
    for (let i = 0; i < n; i++) {
      while (nums[nums[i] - 1] !== nums[i]) {
        const x = nums[i], home = x - 1, y = nums[home]; nums[i] = y; nums[home] = x;
        s(5, `${x} belongs at index ${home}, where ${y} stands. Swap them: ${x} is home, and ${y} is now at index ${i}.`, show(i, home), [['i', i], ['home', home]], { ask: { q: `Index ${i} holds ${x}. Where does ${x} belong?`, right: `at index ${home}`, wrong: [`at index ${home + 1}`, `it stays at index ${i}`] } });
      }
      const x = nums[i];
      s(3, x === i + 1 ? `Index ${i} holds ${x}, its own value. Go on.` : `Index ${i} holds ${x}, but index ${x - 1} has a ${x} already. This one is a copy, so leave it here.`, show(i), [['i', i]]);
    }
    for (let i = 0; i < n; i++) if (nums[i] !== i + 1) { missing.push(i + 1); s(10, `Second walk: index ${i} should hold ${i + 1}, but it holds ${nums[i]}. So ${i + 1} is missing.`, [A('nums', nums, { cls: x => (x === i ? 'bad' : x < i ? 'pre' : '') }), L('missing', missing)], [['i', i]]); }
    s(12, !n ? 'The list is empty, so nothing is missing.' : missing.length ? `Missing: ${missing.join(', ')}.` : `Every place holds its own value, so nothing is missing.`, [A('nums', nums, { cls: x => (nums[x] === x + 1 ? 'hit' : 'bad') }), L('missing', missing)], [], { end: true }); F.res = missing; return F;
  },
};

// ---------- interval scheduling ----------
OWN.scheduling = {
  fn: 'mostMeetings',
  code: [
    'function mostMeetings(meetings) {',
    '  meetings.sort((x, y) => x[1] - y[1]);       // earliest end first',
    '  let free = -Infinity, count = 0;            // free: when the room is free again',
    '  for (const [start, end] of meetings) {',
    '    if (start >= free) {                      // no overlap with the last one we took',
    '      count++;',
    '      free = end;',
    '    }',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.meetings), presets: [{ meetings: [[1, 9], [2, 4], [3, 6], [4, 7], [8, 10]] }, { meetings: [[1, 5], [4, 7], [6, 10]] }, { meetings: [[2, 6], [3, 5], [4, 8]] }],
  gen: () => ({ meetings: Array.from({ length: 2 + rnd(5) }, () => { const a = rnd(10); return [a, a + 1 + rnd(5)]; }) }),
  tests: [[{ meetings: [] }, 0], [{ meetings: [[1, 2]] }, 1], [{ meetings: [[1, 10], [2, 3], [4, 5]] }, 2]],
  // Slow and independent: every group of meetings in which no two overlap.
  brute: d => { const m = d.meetings; let b = 0; for (let g = 0; g < 1 << m.length; g++) { const t = m.filter((_, i) => g >> i & 1); if (t.every((x, i) => t.every((y, j) => i === j || x[1] <= y[0] || y[1] <= x[0]))) b = Math.max(b, t.length); } return b; },
  run(d) {
    const m = d.meetings.map(x => x.slice()).sort((x, y) => x[1] - y[1]), F = [], s = rec(F), c = m.map(() => ''); let free = -Infinity, count = 0;
    const lo = Math.min(0, ...m.map(x => x[0])), hi = Math.max(1, ...m.map(x => x[1])), name = x => `[${x[0]}, ${x[1]}]`;
    const show = at => (m.length ? [TM('meetings, earliest end first (green = taken)', m.map((x, i) => ({ a: x[0], b: x[1], c: c[i] || (i === at ? 'on' : ''), lab: name(x) })), lo, hi)] : [L('meetings', [])]);
    s(2, m.length ? `Sort by end. ${name(m[0])} ends first, so it leaves the most time for the others.` : 'There are no meetings.', show(-1), [['count', 0]]);
    m.forEach((x, i) => {
      const ok = x[0] >= free, extra = i ? { ask: { q: `The room is free again at ${free}. The next meeting is ${name(x)}. Take it?`, right: ok ? 'yes, it does not overlap' : 'no, it starts too early', wrong: [ok ? 'no, it starts too early' : 'yes, it does not overlap', ok ? 'no, it ends too late' : 'yes, and drop the last one'] } } : {};
      if (ok) { const was = free; count++; free = x[1]; c[i] = 'hit'; s(7, `${i ? `${name(x)} starts at ${x[0]}, and the room is free from ${was}` : `The room is free, so take ${name(x)}`}${i ? ': take it' : ''}. Now it is free again at ${free}.`, show(i), [['free', free], ['count', count]], extra); }
      else { c[i] = 'out'; s(5, `${name(x)} starts at ${x[0]}, but the room is taken until ${free}. Skip it. It ends no earlier than the one we took, so a change would not help.`, show(i), [['free', free], ['count', count]], extra); }
    });
    s(10, `${count} meeting${count === 1 ? '' : 's'} fit${count === 1 ? 's' : ''} into one room.`, show(-1), [['count', count]], { end: true }); F.res = count; return F;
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
        s(6, `Limit ${c}. Leave the item: ${old}. Take it: ${v} plus best[${c - w}] = ${best[c - w]}, so ${take}. Keep ${best[c]}.${c > w && c === limit ? ` best[${c - w}] does not hold this item yet, so it counts once.` : ''}`, show(i, c, c - w, take > old ? 'hit' : 'on'), [['i', i], ['c', c], ['take', take]], old ? { ask: { q: `Limit ${c}. Without this item the best is ${old}. With it: ${v} plus ${best[c - w]}. What is kept?`, right: String(Math.max(old, take)), wrong: [...new Set([Math.min(old, take), old + take, old + v + 1])].filter(x => x !== Math.max(old, take)).slice(0, 2).map(String) } } : {});
      }
    });
    s(9, `best[${limit}] = ${best[limit]} is the most value with weight at most ${limit}.`, show(-1, limit, -1, 'hit'), [['answer', best[limit]]], { end: true }); F.res = best[limit]; return F;
  },
};

// ---------- memoization and table (Fibonacci) ----------
OWN.memo = {
  fn: '{ fibMemo, fibTable }',
  code: [
    '// 1. Memo: recursion from n down, and every answer is stored.',
    'function fibMemo(n, memo = new Map()) {',
    '  if (n < 2) return n;                       // fib(0) = 0, fib(1) = 1',
    '  if (memo.has(n)) return memo.get(n);       // asked before: no new work',
    '  const value = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);',
    '  memo.set(n, value);',
    '  return value;',
    '}',
    '// 2. Table: the same answers in a loop, from small to large.',
    'function fibTable(n) {',
    '  const table = [0, 1];                      // the two start values',
    '  for (let i = 2; i <= n; i++) {',
    '    table[i] = table[i - 1] + table[i - 2];',
    '  }',
    '  return table[n];',
    '}',
  ],
  // Both functions run. They must agree, or the pair of answers fails the test.
  call: (f, d) => { const a = f.fibMemo(d.n), b = f.fibTable(d.n); return a === b ? a : [a, b]; },
  presets: [{ n: 6 }, { n: 4 }, { n: 1 }],
  gen: () => ({ n: Math.random() < 0.7 ? rnd(9) : rnd(25) }), tests: [[{ n: 0 }, 0], [{ n: 1 }, 1], [{ n: 2 }, 1], [{ n: 10 }, 55], [{ n: 24 }, 46368]],
  brute: d => { const slow = n => (n < 2 ? n : slow(n - 1) + slow(n - 2)); return slow(d.n); },
  run(d) {
    const n = d.n, F = [], s = rec(F), memo = new Map(), open = [], nodes = [], table = [0, 1]; let calls = 0;
    // A call on n stands on the left arm of the picture, the second call of its parent stands to the right of it.
    const cells = (label, get, cls) => A(label, Array.from({ length: Math.max(n, 1) + 1 }, (_, k) => get(k)), { cls });
    const show = (at, c, read = -1) => [
      n <= 8 ? TR('calls so far (the number is n; green = answer known, violet = read from the memo)', { nodes }, i => (i === at ? c || 'on' : nodes[i].c), i => nodes[i].lab) : L('calls that are waiting for an answer', open.map(k => `fib(${k})`), 'stack'),
      cells('memo (the index is n)', k => (memo.has(k) ? memo.get(k) : '·'), k => (k === read ? 'sel' : memo.has(k) ? 'hit' : '')),
    ];
    const go = (k, x, y, up, side) => {
      calls++; const me = nodes.length; nodes.push({ v: k, l: -1, r: -1, x, y, c: '', lab: '' }); if (up >= 0) nodes[up][side] = me;
      const v = () => [['n', k], ['calls so far', calls]];
      if (k < 2) { nodes[me].c = 'hit'; nodes[me].lab = `= ${k}`; s(3, `fib(${k}) is a start value. Return ${k}.`, show(me, 'hit'), v()); return k; }
      if (memo.has(k)) {
        nodes[me].c = 'sel'; nodes[me].lab = `= ${memo.get(k)}`;
        s(4, `fib(${k}) was asked before. Read ${memo.get(k)} from the memo. Nothing below it is worked out again.`, show(me, 'sel', k), v(), { ask: { q: `fib(${k}) is needed a second time. What happens?`, right: 'Its answer is read from the memo', wrong: [`fib(${k - 1}) and fib(${k - 2}) are called again`, 'It returns 0, because it was used already'] } });
        return memo.get(k);
      }
      open.push(k); s(5, `fib(${k}) is not in the memo. It needs fib(${k - 1}) and fib(${k - 2}). Call fib(${k - 1}) first.`, show(me), v());
      const a = go(k - 1, x - 1, y + 1, me, 'l'), b = go(k - 2, x + 1, y + 1, me, 'r'), value = a + b;
      open.pop(); memo.set(k, value); nodes[me].c = 'hit'; nodes[me].lab = `= ${value}`;
      s(6, `Both answers are here: ${a} + ${b} = ${value}. Store fib(${k}) = ${value} in the memo.`, show(me, 'hit'), [['n', k], ['value', value], ['calls so far', calls]]); return value;
    };
    const res = go(n, Math.max(n - 1, 0), 0, -1);
    const row = (i, end) => [cells('table (the index is n)', k => (table[k] === undefined ? '·' : table[k]), k => (end ? (k === n ? 'hit' : '') : k === i ? 'on' : i > 1 && (k === i - 1 || k === i - 2) ? 'sel' : ''))];
    s(11, `The memo way is done: fib(${n}) = ${res}, with ${calls} call${calls === 1 ? '' : 's'}. Now the table. Write down the start values 0 and 1.`, row(-1), [['n', n]]);
    for (let i = 2; i <= n; i++) {
      table[i] = table[i - 1] + table[i - 2];
      s(13, `table[${i}] = ${table[i - 1]} + ${table[i - 2]} = ${table[i]}. Both cells were filled before.`, row(i), [['i', i], ['table[i]', table[i]]]);
    }
    s(15, `table[${n}] = ${table[n]}. Memo and table give the same answer.`, row(-1, true), [['answer', table[n]]], { end: true });
    F.res = res; return F;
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

// ---------- binary search tree ----------
OWN.bst = {
  fn: 'BST',
  code: [
    'class BST {                                  // left: smaller values, right: bigger ones',
    '  constructor(values = []) {',
    '    this.root = null;',
    '    for (const x of values) this.insert(x);',
    '  }',
    '  search(x) {',
    '    let node = this.root;',
    '    while (node && node.val !== x) node = x < node.val ? node.left : node.right;',
    '    return node !== null;',
    '  }',
    '  insert(x) { this.root = this.add(this.root, x); }',
    '  add(node, x) {                             // returns the top of this part',
    '    if (!node) return { val: x, left: null, right: null };',
    '    if (x < node.val) node.left = this.add(node.left, x);',
    '    else if (x > node.val) node.right = this.add(node.right, x);',
    '    return node;                             // x is here already: nothing changes',
    '  }',
    '  delete(x) { this.root = this.cut(this.root, x); }',
    '  cut(node, x) {                             // returns the top of this part',
    '    if (!node) return null;                  // x is not in the tree',
    '    if (x < node.val) node.left = this.cut(node.left, x);',
    '    else if (x > node.val) node.right = this.cut(node.right, x);',
    '    else {',
    '      if (!node.left) return node.right;     // no child, or only a right one',
    '      if (!node.right) return node.left;     // only a left one',
    '      let next = node.right;',
    '      while (next.left) next = next.left;    // the next bigger value',
    '      node.val = next.val;                   // it takes the place of x',
    '      node.right = this.cut(node.right, next.val);',
    '    }',
    '    return node;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [[20, 9, 31, 4, 15, 26, 12]], ops: [['search', 15], ['insert', 17], ['delete', 9], ['delete', 31], ['search', 9]] },
    { init: [[1, 2, 3, 4, 5]], ops: [['search', 5], ['delete', 1], ['insert', 1]] },
    { init: [[]], ops: [['insert', 7], ['insert', 7], ['delete', 7], ['search', 7]] },
  ],
  gen: () => ({ init: [R(rnd(8), 1, 15)], ops: Array.from({ length: 2 + rnd(4) }, () => [pick(['search', 'insert', 'delete', 'delete']), 1 + rnd(15)]) }),
  tests: [
    [{ init: [[]], ops: [['search', 1], ['delete', 1]] }, [false, null]],
    [{ init: [[5]], ops: [['delete', 5], ['search', 5], ['insert', 6], ['search', 6]] }, [null, false, null, true]],
    [{ init: [[5, 2, 8, 6, 9]], ops: [['delete', 5], ['search', 5], ['search', 6], ['search', 9], ['delete', 6], ['search', 6]] }, [null, false, true, true, null, false]],
  ],
  // Slow and different: no tree, only a list of the values that are stored.
  brute: d => { let all = d.init[0].slice(); return d.ops.map(([m, x]) => { if (m === 'search') return all.includes(x); all = all.filter(y => y !== x); if (m === 'insert') all.push(x); return null; }); },
  run(d) {
    const F = [], s = rec(F), res = []; let root = null, q = -1;
    const plain = (t, x) => { if (!t) return { val: x, left: null, right: null }; if (x < t.val) t.left = plain(t.left, x); else if (x > t.val) t.right = plain(t.right, x); return t; };
    d.init[0].forEach(x => { root = plain(root, x); });
    const sorted = t => (t ? [...sorted(t.left), t, ...sorted(t.right)] : []), call = ([m, x]) => `${m}(${x})`;
    // on: the node of this step. c: its colour. also: a second marked node.
    const show = (on, c = 'on', also) => {
      const row = sorted(root), id = new Map(row.map((n, i) => [n, i])), at = n => (n ? id.get(n) : -1), nodes = row.map((n, i) => ({ v: n.val, l: at(n.left), r: at(n.right), x: i, y: 0 }));
      const deep = (n, y) => { if (n) { nodes[at(n)].y = y; deep(n.left, y + 1); deep(n.right, y + 1); } }; deep(root, 0);
      const cls = i => (row[i] === on ? c : row[i] === also ? 'r2' : '');
      return [
        G('calls (the marked one runs now)', [d.ops.map((o, i) => ({ v: call(o), c: i === q ? 'on' : i < q ? 'pre' : '' })), d.ops.map((_, i) => ({ v: i < res.length ? String(res[i]) : '', c: i < res.length && res[i] !== null ? 'hit' : '' }))], { rh: ['call', 'returns'] }),
        TR('the tree', { nodes, root: at(root) }, cls),
        A('its values from left to right: always sorted', row.map(n => n.val), { cls }),
      ];
    };
    const v = n => (n ? n.val : 'null'), side = (x, n) => (x < n.val ? 'left' : 'right');
    const down = (line, x, n, vars = []) => { const go = side(x, n), other = go === 'left' ? 'right' : 'left';
      s(line, `${x} is ${go === 'left' ? 'smaller' : 'bigger'} than ${n.val}, so go ${go}. Every value on the ${other} is ${go === 'left' ? 'bigger' : 'smaller'} than ${n.val}: ${x} cannot be there.`, show(n), [['x', x], ['node', n.val], ...vars],
        { ask: { q: `x is ${x}, and this node holds ${n.val}. Where can ${x} be?`, right: `only on the ${go}`, wrong: [`only on the ${other}`, 'on both sides'] } }); };
    s(4, root ? `The tree after inserting ${d.init[0].join(', ')}, one after the other. At every node, smaller values are on the left and bigger ones on the right.` : 'The tree is empty. root is null.', show(null), [['root', v(root)]]);
    const add = (n, x) => {
      if (!n) { const made = { val: x, left: null, right: null }; s(13, `This place is empty, so ${x} belongs here. Make its node. The caller stores it as ${root ? 'a child of the node above' : 'the root'}.`, show(null), [['x', x], ['node', 'null']]); return made; }
      if (x === n.val) { s(16, `${x} is in the tree already. Return the node as it is.`, show(n, 'hit'), [['x', x], ['node', x]]); return n; }
      down(x < n.val ? 14 : 15, x, n); const k = side(x, n), was = n[k]; n[k] = add(was, x);
      if (!was) s(k === 'left' ? 14 : 15, `node.${k} of ${n.val} now leads to ${x}. A new value always starts as a leaf, so no other link changes.`, show(n[k], 'hit', n), [['x', x], ['node', n.val]]);
      return n;
    };
    const cut = (n, x) => {
      if (!n) { s(20, `This place is empty, so ${x} is not in the tree. Nothing changes.`, show(null), [['x', x], ['node', 'null']]); return null; }
      if (x !== n.val) { down(x < n.val ? 21 : 22, x, n); const k = side(x, n); n[k] = cut(n[k], x); return n; }
      if (!n.left || !n.right) {
        const up = n.left || n.right;
        s(!n.left ? 24 : 25, up ? `${x} has only a ${n.left ? 'left' : 'right'} child, ${up.val}. Return ${up.val}: it moves up to the place of ${x}, with everything below it.` : `${x} has no child. Return null, so the place becomes empty.`, show(n, 'bad', up), [['x', x], ['node', x]]);
        return up;
      }
      let next = n.right; while (next.left) next = next.left;
      let low = n.left; while (low.right) low = low.right;
      const wrong = sorted(n.left).concat(sorted(n.right)).filter(y => y !== next && y !== low).slice(-2).map(y => String(y.val));
      s(27, `${x} has two children. Take the next bigger value: one step right, then left to the end. That is ${next.val}.`, show(n, 'bad', next), [['x', x], ['node', x], ['next', next.val]],
        wrong.length ? { ask: { q: `${x} has two children. Which value can take its place, so that the order stays right?`, right: String(next.val), wrong } } : {});
      n.val = next.val;
      s(28, `Write ${next.val} over ${x}. It is bigger than all on the left and smaller than all others on the right. For a moment ${next.val} is in the tree twice.`, show(n, 'hit', next), [['node', n.val], ['next', next.val]]);
      // Only the old node of next must go. The way to it is known, so the frames show the result in one step.
      const drop = t => { if (t === next) return t.right; t.left = drop(t.left); return t; }; n.right = drop(n.right);
      s(29, `Delete the old ${next.val} from the right part. It had no left child, so this was the easy case.`, show(n, 'hit'), [['node', n.val]]);
      return n;
    };
    d.ops.forEach(([m, x], i) => {
      q = i;
      if (m === 'search') {
        let n = root; while (n && n.val !== x) { down(8, x, n); n = x < n.val ? n.left : n.right; }
        res.push(n !== null); s(9, n ? `Here is ${x}. Return true.` : `This place is empty, and ${x} could be nowhere else. Return false.`, show(n, 'hit'), [['x', x], ['node', v(n)]]); return;
      }
      root = m === 'insert' ? add(root, x) : cut(root, x); res.push(null);
      s(m === 'insert' ? 11 : 18, `${m}(${x}) is done. ${root ? `The root is ${root.val}, and the values are still in order.` : 'The tree is empty.'}`, show(null), [['root', v(root)]]);
    });
    s(F[F.length - 1].line, `All calls are done. ${res.some(x => x !== null) ? `The searches returned ${res.filter(x => x !== null).join(', ')}.` : 'insert and delete return nothing.'} Each call walked down one path only.`, show(null), [['root', v(root)]], { end: true });
    F.res = res; return F;
  },
};

// ---------- binary heap ----------
OWN.heap = {
  fn: 'MinHeap',
  code: [
    'class MinHeap {',
    '  constructor() { this.a = []; }               // children of index i: 2i + 1 and 2i + 2',
    '  peek() { return this.a[0]; }',
    '  push(x) {',
    '    const a = this.a;',
    '    a.push(x);                                 // the next free place in the tree',
    '    let i = a.length - 1;',
    '    while (i > 0) {',
    '      const parent = (i - 1) >> 1;',
    '      if (a[parent] <= a[i]) break;            // the order is right again',
    '      [a[parent], a[i]] = [a[i], a[parent]];   // the smaller value goes up',
    '      i = parent;',
    '    }',
    '  }',
    '  pop() {',
    '    const a = this.a, top = a[0], last = a.pop();',
    '    if (!a.length) return top;                 // last was the only value',
    '    a[0] = last;                               // the last value fills the hole',
    '    let i = 0;',
    '    for (;;) {',
    '      const l = 2 * i + 1, r = l + 1;',
    '      let small = i;',
    '      if (l < a.length && a[l] < a[small]) small = l;',
    '      if (r < a.length && a[r] < a[small]) small = r;',
    '      if (small === i) return top;             // no child is smaller',
    '      [a[i], a[small]] = [a[small], a[i]];     // the smaller child goes up',
    '      i = small;',
    '    }',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['push', 6], ['push', 9], ['push', 4], ['push', 7], ['push', 2], ['pop'], ['peek'], ['pop']] },
    { init: [], ops: [['push', 4], ['push', 3], ['push', 2], ['push', 1], ['pop']] },
    { init: [], ops: [['push', 5], ['push', 5], ['pop'], ['pop']] },
  ],
  // Never asks an empty heap for a value.
  gen: () => { let n = 0; return { init: [], ops: Array.from({ length: 4 + rnd(7) }, () => { if (!n || Math.random() < 0.6) { n++; return ['push', 1 + rnd(20)]; } if (Math.random() < 0.3) return ['peek']; n--; return ['pop']; }) }; },
  tests: [
    [{ init: [], ops: [['push', 3], ['pop'], ['push', 1], ['peek']] }, [null, 3, null, 1]],
    [{ init: [], ops: [['push', 5], ['push', 1], ['push', 4], ['pop'], ['pop'], ['pop']] }, [null, null, null, 1, 4, 5]],
    [{ init: [], ops: [['push', 2], ['push', 0], ['push', -3], ['push', 0], ['pop'], ['pop'], ['pop'], ['peek']] }, [null, null, null, null, -3, 0, 0, 2]],
  ],
  // Slow and different: a list that is searched for its smallest value in every call.
  brute: d => { const all = []; return d.ops.map(([m, x]) => { if (m === 'push') { all.push(x); return null; } const low = Math.min(...all); if (m === 'pop') all.splice(all.indexOf(low), 1); return low; }); },
  run(d) {
    const a = [], F = [], s = rec(F), res = []; let q = -1;
    const show = (on = [], c = 'on') => { const cls = i => (on.includes(i) ? c : ''); return [
      G('calls (the marked one runs now)', [d.ops.map(([m, x], i) => ({ v: `${m}(${x === undefined ? '' : x})`, c: i === q ? 'on' : i < q ? 'pre' : '' })), d.ops.map((_, i) => ({ v: i < res.length ? String(res[i]) : '', c: i < res.length && res[i] !== null ? 'hit' : '' }))], { rh: ['call', 'returns'] }),
      TR('the heap as a tree (small number = index in the array)', buildTree(a), cls, i => String(i)), A('the same values in the array a', a, { cls })]; };
    s(2, 'The heap starts empty. The tree is only a picture: the values stand in one array, level by level.', show(), [['size', 0]]);
    d.ops.forEach(([m, x], k) => {
      q = k;
      if (m === 'peek') { res.push(a[0]); s(3, `peek(): the smallest value is always at index 0. Return ${a[0]} and change nothing.`, show([0], 'hit'), [['size', a.length]]); return; }
      if (m === 'push') {
        a.push(x); let i = a.length - 1;
        s(6, `push(${x}): put ${x} at the end, index ${i}. ${i ? 'So the tree has no gap. Only the order may be wrong now.' : 'It is the only value.'}`, show([i]), [['size', a.length], ['i', i]]);
        while (i > 0) {
          const p = (i - 1) >> 1, ask = { q: `${a[i]} stands at index ${i}, and its parent at index ${p} is ${a[p]}. Swap them?`, right: a[p] <= a[i] ? 'no, the parent is not bigger' : 'yes, the parent is bigger', wrong: [a[p] <= a[i] ? 'yes, a new value must go up' : 'no, a new value stays at the end'] };
          if (a[p] <= a[i]) { s(10, `The parent ${a[p]} is not bigger than ${a[i]}, so stop. All parents above are not bigger either.`, show([i, p], 'hit'), [['i', i], ['parent', p]], { ask }); break; }
          [a[p], a[i]] = [a[i], a[p]]; s(11, `The parent ${a[i]} is bigger than ${a[p]}: swap them. ${a[p]} is now at index ${p}${p ? '' : ', the top'}.`, show([p]), [['i', i], ['parent', p]], { ask }); i = p;
        }
        res.push(null); return;
      }
      const top = a[0], last = a.pop();
      if (!a.length) { res.push(top); s(17, `pop(): ${top} was the only value. Return it. The heap is empty.`, show(), [['top', top], ['size', 0]]); return; }
      a[0] = last; let i = 0;
      s(18, `pop(): keep ${top} as the answer. The last value, ${last}, fills the hole at index 0, so the tree has no gap.`, show([0]), [['top', top], ['i', 0], ['size', a.length]]);
      for (;;) {
        const l = 2 * i + 1, r = l + 1, n = a.length; let c = i; if (l < n && a[l] < a[c]) c = l; if (r < n && a[r] < a[c]) c = r;
        const kids = l >= n ? 'has no child' : `is not bigger than its child${r < n ? `ren ${a[l]} and ${a[r]}` : ` ${a[l]}`}`;
        const ask = r < n && a[l] !== a[r] && c !== i ? { ask: { q: `${a[i]} has the children ${a[l]} and ${a[r]}. What happens?`, right: `${a[i]} changes places with ${a[c]}`, wrong: [`${a[i]} changes places with ${a[c === l ? r : l]}`, `${a[i]} stays`] } } : {};
        if (c === i) { res.push(top); s(25, `${a[i]} ${kids}, so it stays at index ${i}. Return ${top}.`, show([i], 'hit'), [['top', top], ['i', i]]); return; }
        [a[i], a[c]] = [a[c], a[i]]; s(26, `${a[i]} is ${r < n ? (a[l] === a[r] ? 'as small as the other child' : 'the smaller child') : 'the only child'} and smaller than ${a[c]}. Swap them: ${a[c]} sinks to index ${c}.`, show([c]), [['top', top], ['i', i], ['small', c]], ask); i = c;
      }
    });
    const got = res.filter(x => x !== null);
    s(F[F.length - 1].line, `All calls are done. ${got.length ? `The answers are ${got.join(', ')}. ` : ''}push returns nothing. Each push or pop moved one value along one path.`, show(), [['size', a.length]], { end: true });
    F.res = res; return F;
  },
};

add('Sorting', [
{ id: 'bubble-sort', n: 'Bubble sort', lv: 2, t: 'O(n²), O(n) when the list is sorted already', s: 'O(1)', own: OWN.bubble, ps: [912],
  one: 'Swap neighbours that are in the wrong order until a whole pass needs no swap.',
  when: 'The interviewer asks for it by name, or wants you to compare the simple sorts. In real work you would not choose it.',
  idea: 'The biggest value wins every comparison, so one pass carries it to the end. The next pass does the same for the values that are left. If no neighbours are in the wrong order, the whole list is sorted.',
  why: 'A pass compares each pair of neighbours that is left, and up to n − 1 passes are needed. That is about n² / 2 comparisons. A sorted list needs one pass. The swaps happen inside the list.',
  steps: ['Go through the list and compare each value with its right neighbour.', 'The left one is bigger: swap them.', 'After the pass the biggest value is at the end. Leave it out of the next pass.', 'Stop when a pass makes no swap.'],
  trap: 'Forgetting the swapped flag. The result is right, but 1,000 sorted values cost 499,500 comparisons and not 999.',
  say: 'Bubble sort is easy to write and stable, but it is O(n²). For real data I would use the built-in sort or merge sort.',
  vs: [['selection-sort', 'also O(n²), but it makes only one swap for each place'], ['insertion-sort', 'also moves values one step at a time, but stops when the value is in place']] },
{ id: 'selection-sort', n: 'Selection sort', lv: 2, t: 'O(n²), also when the list is sorted already', s: 'O(1)', own: OWN.selection, ps: [912],
  one: 'Find the smallest value that is left and swap it to the front.',
  when: 'The interviewer asks for it by name, or moving an item is expensive and the list is short: it makes at most n − 1 swaps.',
  idea: 'The first place must hold the smallest value of all, so put it there. The next place must hold the smallest of the rest. A value that was placed this way never has to move again.',
  why: 'To find the smallest value you must read all the values that are left: n, then n − 1, and so on. That is about n² / 2 reads, for every input. Only two indexes are stored.',
  steps: ['Start at the first place. Its own value is the smallest so far.', 'Read all values on its right and remember the index of the smallest.', 'Swap that value into the place.', 'Go to the next place and repeat.'],
  trap: 'Comparing a[j] with a[i] and not with a[min]. Then min is the last smaller value, not the smallest: 3, 1, 2 becomes 2, 1, 3.',
  say: 'It always needs about n² / 2 comparisons, but at most n − 1 swaps. The far swaps can change the order of equal items, so it is not stable.',
  vs: [['bubble-sort', 'swaps neighbours many times, but it can stop early'], ['insertion-sort', 'finds the place for the next value. Selection sort finds the value for the next place'], ['heap-sort', 'the same idea with the biggest value, but a heap finds it in O(log n)']] },
{ id: 'insertion-sort', n: 'Insertion sort', lv: 2, t: 'O(n²), O(n) when the list is almost sorted', s: 'O(1)', own: OWN.insertion, ps: [912],
  one: 'Take the next value and slide it left to its place among the sorted ones.',
  when: 'The list is short or almost sorted. Many built-in sort functions use it for small pieces.',
  idea: 'The left part is always sorted. All values bigger than x stand together at its end. Move them one step right, and the free place is exactly where x belongs. So the left part is sorted again, and one longer.',
  why: 'A value moves past every bigger value on its left. In a reversed list that is all of them, together about n² / 2 moves. In a sorted list each value needs one comparison. Only x is stored.',
  steps: ['Start with the first value: one value is sorted.', 'Take the next value and save it as x.', 'Move every bigger value on its left one step right.', 'Put x into the free place. Repeat for all values.'],
  trap: 'Comparing with a[i] and not with the saved x. The first move has already overwritten a[i], so 2, 3, 1 becomes 2, 1, 3.',
  say: 'It is O(n²) in the worst case, but close to O(n) on an almost sorted list. It is stable and needs no extra memory.',
  vs: [['selection-sort', 'always O(n²), but it needs at most n − 1 swaps'], ['merge-sort', 'much faster on long lists, but it needs extra memory']] },
{ id: 'merge-sort', n: 'Merge sort', lv: 1, t: 'O(n log n), always', s: 'O(n)', num: 912, ps: [88, 912, 148, 23],
  one: 'Merge short sorted pieces into longer ones until one piece is left.',
  when: 'You need O(n log n) for every input, equal items must keep their order, or you sort a linked list.',
  idea: 'In a sorted piece the smallest value is at the front. So the smallest value of two sorted pieces is one of the two fronts. Take it, and the same is true for what is left. That is why a merge gives a sorted piece.',
  why: 'Each round reads and writes all n values once. The piece length doubles each round, so there are about log n rounds. The memory is for the copies of the two pieces: n values in the last merge.',
  steps: ['See each value as a sorted piece, called a run, of length 1.', 'Merge neighbouring runs: always take the smaller front value.', 'One run is used up: copy the rest of the other one.', 'Double the run length. Stop when one run holds everything.'],
  trap: 'Taking the right value when both fronts are equal. The sort is then not stable: equal items change their order. Use <= for the left one.',
  say: 'I choose merge sort when I need a stable sort and O(n log n) for every input. The price is O(n) extra memory for an array.',
  vs: [['quick-sort', 'needs no second array, but its worst case is O(n²)'], ['heap-sort', 'the same time with O(1) memory, but not stable'], ['k-way-merge', 'merges many sorted lists at once. Here it is always two']] },
{ id: 'quick-sort', n: 'Quick sort', lv: 1, t: 'O(n log n) on average, O(n²) worst', s: 'O(log n) on average, O(n) worst', own: OWN.quick, ps: [912, 75, 215],
  one: 'Pick a pivot, put smaller values on its left, then sort both sides.',
  when: 'You sort an array without a second array, the average speed matters more than the worst case, and equal items may change their order.',
  idea: 'After one split the pivot is in its final place: smaller values are on its left, all others on its right. No value has to cross the pivot again. So each side can be sorted alone.',
  why: 'A split compares every value of its part with the pivot. Good pivots halve the parts: about log n levels with n comparisons each. A bad pivot removes only itself, so there are n levels. The memory is the open calls.',
  steps: ['Take the middle value as pivot and park it at the end.', 'Walk through the part. Swap each smaller value to the front.', 'Put the pivot right after the smaller values.', 'Do the same for both sides, until a part has at most one value.'],
  trap: 'Always taking the last value as pivot. A sorted list is then the worst case: 499,500 comparisons for 1,000 values, and about 8,000 with the middle value.',
  say: 'I would pick a random pivot, so that no fixed input is always slow. With many equal values I would split into three groups: smaller, equal, bigger.',
  vs: [['merge-sort', 'never slower than O(n log n), but it needs O(n) memory'], ['quickselect', 'the same split, but it goes into one side only'], ['dutch-flag', 'the split into three groups, which helps with many equal values']] },
{ id: 'heap-sort', n: 'Heap sort and heapify', lv: 2, t: 'O(n log n)', s: 'O(1)', own: OWN.heapsort, ps: [703, 912, 215],
  one: 'Turn the array into a max heap, then move the top to the end again and again.',
  when: 'You need O(n log n) in every case and no extra memory. Heapify, the first part, also builds a heap for other tasks.',
  idea: 'In a max heap no child is bigger than its parent, so the biggest value is at the top. Its final place is the end, so swap it there. Only the new top can now be wrong, and sinking repairs it.',
  why: 'Each of the n values goes to the end once, and the new top sinks at most log n levels. Building the heap costs only O(n), because most values are near the bottom. All swaps happen inside the array.',
  steps: ['Heapify: from the last parent back to index 0, let each value sink.', 'Swap the top with the last value of the heap.', 'Make the heap one shorter and let the new top sink.', 'Repeat until one value is left.'],
  trap: 'Swapping with any bigger child, not with the biggest one. The smaller child then stands above the bigger one, and the result is not sorted.',
  say: 'Heap sort is O(n log n) in every case with O(1) memory. It is not stable, and quick sort is usually faster in practice.',
  vs: [['merge-sort', 'stable, but needs a second array'], ['quick-sort', 'usually faster, but O(n²) in the worst case'], ['two-heaps', 'uses heaps to follow a changing middle, not to sort']] },
{ id: 'counting-sort', n: 'Counting sort and buckets', lv: 2, t: 'O(n + k), k = biggest value', s: 'O(k), plus the output', own: OWN.counting, ps: [75, 274, 347, 451, 164],
  one: 'Count how often each value appears, then write the values out in order.',
  when: 'The values are whole numbers from 0 to a small limit, such as ages, letters or counts up to n.',
  idea: 'The index of a counter is the value itself, and indexes are in order already. So no two values are ever compared. Buckets work the same way, but each place holds a list of items and not a count.',
  why: 'One pass counts the n values. One pass goes over the k + 1 counters and writes n values. The counters are the extra memory. With values up to a billion there would be a billion counters.',
  steps: ['Find the biggest value.', 'Make one counter for each value from 0 up to it.', 'Walk through the list and count.', 'Walk through the counters. Write each value as often as it was counted.'],
  trap: 'Negative values. There is no counter with the index −1, so 3, −1, 2 becomes 2, 3 without any error. Subtract the smallest value first.',
  say: 'A sort that compares values cannot beat O(n log n). This one only counts, so it is O(n + k). I use it only when the range k is small.',
  vs: [['quick-sort', 'works for any values, not only for a small range'], ['dutch-flag', 'sorts three kinds of values in one pass, with swaps and no counters']] },
{ id: 'count-inversions', n: 'Counting inversions with merge sort', lv: 2, t: 'O(n log n)', s: 'O(n)', own: OWN.inversions, ps: [315],
  one: 'Merge sort, and each time a right value goes first, count the left values still waiting.',
  when: 'You count pairs where a bigger value stands before a smaller one, or you are asked how far a list is from sorted.',
  idea: 'Such a pair is called an inversion. Its two values meet in exactly one merge, one in the left run and one in the right. There the smaller right value goes first while the bigger one waits. So each pair is counted once.',
  why: 'It is merge sort with one addition in the merge: log n rounds of n steps. One addition can count many pairs, because the left run is sorted. The memory is for the copies of the runs.',
  steps: ['Merge sorted runs of length 1, 2, 4 and so on, as in merge sort.', 'The left front is not bigger: take it and count nothing.', 'The right front is smaller: take it. Add the number of left values still waiting.', 'Add up what all merges found.'],
  trap: 'Taking the right value when both fronts are equal. Then 2, 2 gives 1 inversion, but the right answer is 0.',
  say: 'Comparing all pairs is O(n²). In a merge, one smaller right value forms a pair with all waiting left values, so I count them together in O(n log n).',
  vs: [['merge-sort', 'the same merges, but it counts nothing'], ['fenwick-tree', 'goes from the right and counts the smaller values seen so far']] },
]);

add('Searching', [
{ id: 'binary-search', n: 'Binary search', lv: 1, t: 'O(log n)', s: 'O(1)', num: 704, ps: [704, 278, 35, 74, 33],
  one: 'Look at the middle, then throw away the half that cannot hold the answer.',
  when: 'The data is sorted, or a yes/no question changes its answer only once from left to right.',
  idea: 'The list is sorted. If the middle value is too small, everything on its left is too small as well. If not, the first match is at the middle or left of it. So the half you drop can never hold the answer.',
  why: 'Each round reads one value and drops half of the places. You can halve n only about log n times: 20 times for a million values. Only the borders and the middle are stored.',
  steps: ['Set lo = 0 and hi = n, one past the end.', 'The middle value is too small: lo = mid + 1.', 'Otherwise it may be the answer, so keep it: hi = mid.', 'When lo meets hi, compare that one value with the target.'],
  trap: 'Writing lo = mid. With lo = 0 and hi = 1 the middle is 0 again, so nothing changes and the loop never ends.',
  say: 'The list is sorted, so I can drop half of it with each comparison. For one search in an unsorted list, a plain scan is cheaper than sorting first.',
  vs: [['lower-bound', 'the same loop, but it returns the place even when the value is missing'], ['search-answer', 'halves a range of possible answers, not the places of a list']] },
{ id: 'lower-bound', n: 'Lower bound (first place that fits)', lv: 1, t: 'O(log n)', s: 'O(1)', anim: 'lbound', ps: [35, 278, 34, 981, 300],
  one: 'Binary search for the first index whose value is at least x.',
  when: 'The list is sorted, and you need the first or last copy of a value, or the place to insert it.',
  idea: 'Two facts stay true: every value left of lo is too small, and every value from hi on is big enough. When lo meets hi, no place is unknown. So this index is the first one that fits.',
  why: 'Each round reads one value and halves the part between lo and hi. So there are about log n rounds. It does not stop early when it sees x, because an earlier copy may exist. Only three indexes are stored.',
  steps: ['Set lo = 0 and hi = n, one past the end.', 'If the middle value is at least x, keep it: hi = mid.', 'If it is smaller, drop it: lo = mid + 1.', 'When lo equals hi, that index is the answer.'],
  trap: 'Starting with hi = n − 1. For 2, 4, 6 and x = 9 you get index 2, but the right place is 3, after the end.',
  say: 'I search for a border, not for a value. For whole numbers, the count of x is lowerBound(x + 1) minus lowerBound(x).',
  vs: [['binary-search', 'asks if a value is there. Many versions stop at any copy, not at the first'], ['search-answer', 'the same border search, but over possible answers']] },
{ id: 'search-answer', n: 'Binary search on the answer', lv: 1, t: 'O(n log r), r = number of possible answers', s: 'O(1)', num: 875, ps: [875, 1011, 410],
  one: 'Guess the answer, test it in one pass, and halve the range of guesses.',
  when: 'You look for the smallest speed, size or number of days that is enough, and more of it is always enough too.',
  idea: 'If a speed is enough, every higher speed is enough too. If it is too slow, every lower one is too slow. So the guesses are a row of no, no, yes, yes, and you look for the first yes.',
  why: 'Testing one guess reads all n items once. Each test halves the r possible answers, so there are about log r tests. A test keeps only a running sum, so the memory does not grow.',
  steps: ['Find the smallest and the biggest possible answer.', 'Write a check: is this guess enough?', 'Enough: keep this guess and try smaller. Not enough: go higher.', 'The point where both ends meet is the answer.'],
  trap: 'Writing hi = mid − 1 when a guess is enough. It may drop the answer: one pile of 4 in 2 hours gives speed 1, but it needs 2.',
  say: 'I search the range of answers, not the list. This works because the check changes only once, from no to yes.',
  vs: [['lower-bound', 'the same border search, but over places in a sorted list'], ['binary-search', 'needs a sorted list. Here the list may have any order']] },
{ id: 'quickselect', n: 'Quickselect', lv: 2, t: 'O(n) on average, O(n²) worst', s: 'O(1)', num: 215, ps: [215, 973, 347],
  one: 'Split like quick sort, but go only into the side that holds the k-th value.',
  when: 'You need the k-th largest value or the k largest ones once, all values are in memory, and their order does not matter.',
  idea: 'After a split the pivot is at its final index in sorted order. If you want a higher index, the value is on the right side, otherwise on the left. The other side can never hold it.',
  why: 'A split reads its part once, and only one side is left. When the parts halve, that is n + n/2 + n/4 and so on, below 2n. A bad pivot removes only itself: n rounds. It is a loop, so no memory grows.',
  steps: ['The k-th largest value has the index n − k in sorted order.', 'Take the last value as pivot and split the part.', 'The pivot is at that index: done.', 'Otherwise repeat in the side that holds the index.'],
  trap: 'Looking for index k. The k-th largest has the index n − k in rising order. In 3, 5, 8, 11 the largest is at index 3, not 1.',
  say: 'I need only one value, so I do not sort everything. It is O(n) on average, and a random pivot makes the O(n²) case very unlikely.',
  vs: [['quick-sort', 'sorts both sides, so it costs O(n log n) on average'], ['heap-sort', 'a heap of size k is better when the values keep coming: O(n log k)']] },
]);

add('Arrays and strings', [
{ id: 'two-pointers', n: 'Two pointers', lv: 1, t: 'O(n)', s: 'O(1)', num: 167, ps: [125, 977, 167, 11, 15, 42],
  one: 'Start at both ends and move the end that cannot help any more.',
  when: 'The array is sorted and you look for a pair, or you compare a text from both ends. Each look must rule out one end.',
  idea: 'When the sum is too small, the left value is too small even with the biggest partner still open. So no pair needs it, and it can go for good. When the sum is too big, the same is true for the right value.',
  why: 'The pointers start n − 1 places apart, and each step brings them one place closer. So there are at most n − 1 steps, and a step is one addition. Memory is two indexes. If you must sort first, that costs O(n log n).',
  steps: ['Put l on the first value and r on the last one.', 'Add the two values. Is it the right sum? Then this is the pair.', 'Too small: move l to the right.', 'Too big: move r to the left.', 'Stop when l and r meet. No pair has this sum.'],
  trap: 'Using it for a sum when the array is not sorted. In [4, 1, 3] with target 4 it finds nothing, but 1 + 3 is a pair.',
  say: 'The array is sorted, so every step rules out one value. That is O(n) time and O(1) memory. A hash map would need O(n) memory.',
  vs: [['sliding-window', 'both pointers move to the right, and what lies between them matters'], ['binary-search', 'finds one value you know. Searching a partner for each value costs O(n log n)']] },
{ id: 'sliding-window', n: 'Sliding window', lv: 1, t: 'O(n)', s: 'O(1) for a sum, O(k) when you count k different letters', own: OWN.window, ps: [209, 3, 1004, 424, 76],
  one: 'Grow a window on the right. Shrink it on the left while it breaks the rule.',
  when: 'You need the longest or shortest piece without gaps that follows a rule. A piece that is too big must stay too big when it grows.',
  idea: 'When the window breaks the rule, every longer window from the same left end breaks it too. So this left end is finished and never comes back. As soon as the rule holds again, the window is the longest one that ends here.',
  why: 'The right end visits n values. The left end only moves forward, so the inner loop runs at most n times in total, not n times for each value. A sum is one number. Counting letters needs one counter for each different letter.',
  steps: ['Take the next value into the window and add it to sum.', 'While sum is over the limit, take the value at left out and move left.', 'The rule holds again. Update best with the length of the window.', 'Go on until right has visited every value.', 'For the shortest piece: shrink while the rule holds, and update best before each value goes out.'],
  trap: 'Using it for sums with negative numbers. For [5, −4, 2] and limit 3 it drops the 5 and says 2. But all three values together are 3.',
  say: 'No value is negative, so a sum that is too big stays too big. The left end never moves back, and that gives O(n), not O(n²).',
  vs: [['two-pointers', 'the pointers start at both ends and come together'], ['prefix-sum', 'with a hash map it counts pieces with an exact sum, also with negative numbers'], ['kadane', 'the biggest sum without any limit, made for negative numbers']] },
{ id: 'prefix-sum', n: 'Prefix sums', lv: 1, t: 'O(n) to build, O(1) for each question', s: 'O(n)', num: 303, ps: [303, 724, 560, 974, 304],
  one: 'Store the running totals once. A range sum is then one subtraction.',
  when: 'Many questions about sums of ranges, and the values do not change. Or you count the pieces that have a certain sum.',
  idea: 'pre[i] is the sum of the first i values. Take the total up to the right end, and take away the total before the left end. The values before the left end are in both, so only the range stays.',
  why: 'Building visits each of the n values once and stores n + 1 totals. After that, a question is two reads and one subtraction, however long the range is. A loop over the range would cost O(n) for each question.',
  steps: ['Start pre with a 0: the sum of no values.', 'For each value, add it to the last total and store the new total.', 'The sum from left to right is pre[right + 1] − pre[left].'],
  trap: 'Writing pre[right] − pre[left]. The last value is missing then: for [4, 1, 6] from index 0 to 2 it gives 5, not 11.',
  say: 'I pay O(n) time and memory once, and then every range sum is O(1). With a hash map of the totals, I can also count pieces with sum k.',
  vs: [['fenwick-tree', 'for values that change between the questions. Both then cost O(log n)'], ['difference-array', 'the other way round: many updates of ranges, one read at the end'], ['sliding-window', 'needs no extra array, but a sum with negative numbers breaks it']] },
{ id: 'difference-array', n: 'Difference array', lv: 2, t: 'O(n + m), n = places, m = updates', s: 'O(n)', own: OWN.difference, ps: [1094, 253],
  one: 'Write only the start and the end of each change, then add everything up once.',
  when: 'Many updates add a number to a whole range, and you read the values only at the end.',
  idea: 'The running sum carries a number on to every later place. So one write at the start of a range reaches all places after it. The opposite write, one place after the range, cancels it from there on.',
  why: 'Each of the m updates costs two writes, however long its range is. The running sum then visits the n places once. The array has n + 1 numbers. Changing every place of every range would cost O(n · m).',
  steps: ['Make diff with n + 1 zeros.', 'For each update, add the number at the start of its range.', 'Take the same number away one place after the end.', 'Walk once with a running sum. It gives the final value of each place.'],
  trap: 'Taking the number away at the last index of the range. This index then misses the change. Read the problem: does the end belong to the range?',
  say: 'Each update costs two writes, and one pass at the end gives all values. If questions come between the updates, I use a Fenwick tree.',
  vs: [['prefix-sum', 'fast questions on fixed values, not fast updates'], ['fenwick-tree', 'when updates and questions are mixed'], ['sweep-line', 'the same idea with sorted events, when the numbers on the line are large']] },
{ id: 'kadane', n: 'Kadane’s algorithm', lv: 1, t: 'O(n)', s: 'O(1)', num: 53, ps: [121, 53, 918, 152],
  one: 'Extend the piece, or start again here if the old sum only hurts.',
  when: 'You need the biggest sum of a piece without gaps, and values can be negative.',
  idea: 'A piece that ends here is this value alone, or this value after a piece that ended just before. For the second kind, the best earlier sum is always the right one. The answer ends somewhere, so it is the biggest of these sums.',
  why: 'One pass, and each value costs one addition and two comparisons. Only cur and best are stored, not the earlier sums. Trying every start with every end would cost O(n²).',
  steps: ['Start with the first value as cur and as best.', 'At each next value: cur is the bigger one of the value alone and cur + value.', 'If cur is bigger than best, it is the new best.', 'After the last value, return best.'],
  trap: 'Starting with best = 0. For [−3, −1, −2] it gives 0, but the answer is −1: the piece needs at least one value.',
  say: 'It is dynamic programming with one variable: the best sum that ends at this index. So it takes O(n) time and O(1) memory.',
  vs: [['prefix-sum', 'answers many ranges, or finds pieces with an exact sum'], ['sliding-window', 'for the longest or shortest piece under a limit, not for the biggest sum']] },
{ id: 'cyclic-sort', n: 'Cyclic sort (value to its index)', lv: 2, t: 'O(n)', s: 'O(1), without the answer', own: OWN.cyclic, ps: [448, 268, 41],
  one: 'Swap every value to the index that belongs to it. Wrong places show what is missing.',
  when: 'The values are 1 to n, and you look for missing or repeated ones without extra memory. You may change the array.',
  idea: 'Each value has one fixed place, so nothing must be compared to sort them. When the swaps end, every value that exists stands at its own place. So a place with another value tells you that its own value is missing.',
  why: 'Each swap brings one value home, and it never leaves again. So all rounds of the inner loop together make fewer than n swaps. The second walk visits n places. Everything happens inside the array.',
  steps: ['Look at the value at index i. Its home is index value − 1.', 'The home does not hold this value yet: swap it there.', 'Repeat with the value that came back, until the home of the value at i is right.', 'Then move i. Walk once more at the end: each wrong place names a missing value.'],
  trap: 'Swapping while nums[i] is not i + 1. With two equal values, as in [1, 1], the loop never ends. Check what the home already holds.',
  say: 'There is a loop inside a loop, but each swap puts one value in its final place. So there are fewer than n swaps, and it is O(n).',
  vs: [['counting-sort', 'also uses the value as an index, but needs a second array for the counters'], ['fast-slow', 'finds a repeated value without changing the array'], ['xor', 'finds one missing number without changing the array']] },
{ id: 'dutch-flag', n: 'Dutch national flag', lv: 2, t: 'O(n)', s: 'O(1)', num: 75, ps: [283, 75, 215],
  one: 'Three pointers split an array into three groups in one pass.',
  when: 'There are only three kinds of values and you sort them in place. Or a quick sort has many copies of the pivot.',
  idea: 'Small values stand before low, middle values from low up to mid, big values after high. This is true after every step. Only the part from mid to high is unknown. When it is empty, everything is in its group.',
  why: 'Each step moves mid up or high down, so the unknown part gets one shorter. After n steps it is empty. Memory is three indexes, and all swaps stay inside the array.',
  steps: ['Set low and mid to the start, high to the end.', 'Small value (0) at mid: swap it with low, then move low and mid.', 'Middle value (1): move only mid.', 'Big value (2): swap it with high, then move only high.', 'Stop when mid passes high.'],
  trap: 'Moving mid after a swap with high. Nobody has looked at the value that came back: [1, 2, 0] ends as [1, 0, 2].',
  say: 'One pass, in place. Counting the three kinds is also O(n), but it needs a second pass that writes all values again.',
  vs: [['quick-sort', 'sorts any values. Three groups help it when many values are equal'], ['counting-sort', 'counts any small range of whole numbers, with more memory']] },
{ id: 'boyer-moore', n: 'Boyer–Moore majority vote', lv: 2, t: 'O(n)', s: 'O(1)', num: 169, ps: [169],
  one: 'Different values cancel each other. A real majority is what stays.',
  when: 'One value fills more than half of the list, and you may not use extra memory. Exactly half is not enough.',
  idea: 'When the counter goes down, one copy of the candidate and one other value cancel each other. The majority has more copies than all other values together. So they cannot cancel all of them, and it is the candidate at the end.',
  why: 'One pass, and each value costs one comparison and one addition. Only the candidate and the counter are stored, however many different values there are.',
  steps: ['Keep one candidate and a counter that starts at 0.', 'Counter at 0: the current value becomes the candidate.', 'Same value as the candidate: add 1. Different value: take 1 away.', 'The last candidate is the majority.'],
  trap: 'Trusting the result when no majority is promised. For [1, 1, 2, 2, 3] it gives 3. Then count the candidate in a second pass.',
  say: 'A hash map is also O(n) in time, but it needs O(n) memory. This needs two variables, as long as a majority exists.',
  vs: [['xor', 'cancels equal values, not different ones. It finds the value without a partner'], ['quickselect', 'the middle value in sorted order is the majority too, but finding it changes the array']] },
{ id: 'next-permutation', n: 'Next permutation', lv: 2, t: 'O(n)', s: 'O(1)', num: 31, ps: [31],
  one: 'Change the end of the list as little as possible to get the next bigger order.',
  when: 'You need the next order of the same values, or the next bigger number with the same digits.',
  idea: 'Find the longest tail that never rises. It is already the biggest order of its values, so the value before it must grow. Give this place the smallest bigger value from the tail. Then put the tail in its smallest order.',
  why: 'Two scans and one reversal come one after the other, and each passes over at most n values. Everything is a swap inside the array, so there is no second one.',
  steps: ['From the right, find the first value that is smaller than its right neighbour. Call it the dip.', 'From the right, find the first value bigger than the dip. Swap the two.', 'Reverse everything after the place of the dip.', 'No dip: this is the biggest order. Reverse the whole list to get the smallest.'],
  trap: 'Swapping the dip with its right neighbour. [2, 4, 3] then becomes [4, 3, 2], but the next order is [3, 2, 4].',
  say: 'The tail never rises, so I can reverse it and need no sort. That makes it O(n). Listing all orders would take n! steps.',
  vs: [['permutations', 'lists all orders. This one goes a single step from one order to the next']] },
{ id: 'kmp', n: 'KMP (find a word in a text)', lv: 2, t: 'O(n + m), n = length of the text, m = length of the word', s: 'O(m)', own: OWN.kmp, ps: [28, 572],
  one: 'When a letter does not fit, use what already matched and never go back in the text.',
  when: 'You look for one word in a long text, and the time must be linear even in the worst case.',
  idea: 'The matched letters are known, so there is no need to read them again. The word can start again only where the end of the matched part is also a start of the word. The table gives the longest such start, so no match is skipped.',
  why: 'Each letter of the text raises k by at most 1, and each fall back lowers it. So there are at most n fall backs in total. Building the table works the same way in O(m). It stores m numbers.',
  steps: ['Build the table fall: for each place in the word, the longest shorter start that also ends there.', 'Read the text from left to right. k is the number of matched letters.', 'Letter does not fit: set k to fall[k − 1] and try again, until it fits or k is 0.', 'Letter fits: add 1 to k. When k is the full length, the word is found.'],
  trap: 'Falling back with an if in place of the while. After one step back the letter may still not fit. The code then finds "aaa" in "aabaa", where it does not stand.',
  say: 'The simple search costs O(n · m) in the worst case. KMP never goes back in the text, so it is O(n + m), with a table of m numbers.',
  vs: [['rabin-karp', 'compares numbers of whole windows. It can look for many words of one length at once'], ['trie', 'for many words that you look up from their first letter']] },
{ id: 'rabin-karp', n: 'Rabin–Karp (rolling hash)', lv: 2, t: 'O(n + m) on average, O(n · m) worst, n = length of the text, m = length of the word', s: 'O(1)', own: OWN.rabin, ps: [28, 572],
  one: 'Give each window a number and update it in O(1) when the window slides.',
  when: 'You look for a word, for several words of one length, or for pieces that repeat.',
  idea: 'Two equal texts always have the same number. So a different number proves a different text, and no match is lost. Only equal numbers need a look at the letters.',
  why: 'The first two numbers cost O(m). Each slide is a few operations, however long the word is. Letters are compared only when the numbers are equal, which is rare with a big prime. If it happens at every window, each check can cost O(m).',
  steps: ['Work out want, the number of the word, and have, the number of the first window.', 'The numbers differ: this window cannot match.', 'The numbers are equal: compare the letters to be sure.', 'Slide: take the first letter out of have and add the next one.'],
  trap: 'Trusting equal numbers without the letter check. Here "cup" and "big" both have the number 596, so "big" would be found in "cup".',
  say: 'The new number comes from the old one in O(1). Two texts can share a number, so I still compare the letters when the numbers are equal.',
  vs: [['kmp', 'compares letters, not numbers, so its worst case is linear too'], ['sliding-window', 'the same slide, but with a sum or counters, not one number for a whole text']] },
{ id: 'monotonic-stack', n: 'Monotonic stack', lv: 1, t: 'O(n)', s: 'O(n)', num: 739, ps: [739, 503, 901, 402, 84],
  one: 'Values wait on a stack until a bigger one comes and answers them.',
  when: 'For each value you need the next bigger or smaller one, or how far away it is.',
  idea: 'A value stays on the stack only while nothing bigger has come. So the first bigger value that arrives is its answer. The values never rise from bottom to top. When the top is not smaller than the new value, nothing below it is either.',
  why: 'Each index is pushed once and popped at most once. So the inner loop runs at most n times in total, not n times for each value. When the values never rise, all n indexes wait on the stack.',
  steps: ['Walk through the values with an empty stack of indexes.', 'While the new value is bigger than the top, pop the top: this is its answer.', 'Push the new index.', 'What is left at the end has no bigger value.'],
  trap: 'An if in place of the while. One value can answer many: in [30, 20, 40] the 40 answers the 20, but the 30 gets nothing.',
  say: 'Looking ahead from each value costs O(n²). On the stack each index goes in once and out at most once, so it is O(n).',
  vs: [['monotonic-queue', 'for windows: old values also leave at the front'], ['two-pointers', 'solves a few of the same problems with O(1) memory, such as Trapping Rain Water']] },
{ id: 'monotonic-queue', n: 'Monotonic queue (window maximum)', lv: 2, t: 'O(n)', s: 'O(n) here, O(k) with a real deque, k = window size', num: 239, ps: [239],
  one: 'A queue that keeps only values that can still become the biggest one.',
  when: 'You need the biggest or smallest value of every window while it slides.',
  idea: 'An older value that is not bigger than the new one also leaves the window earlier. So it can never be the biggest again, and you may drop it. The values left get smaller from front to back, so the front is the biggest.',
  why: 'Each index goes in once and out at most once, so all windows together cost O(n), however big k is. A deque, a queue open at both ends, needs O(k). This code only moves head, so used indexes stay in the array.',
  steps: ['Drop values at the back that are not bigger than the new one.', 'Add the index of the new value at the back.', 'Drop the front when it has left the window.', 'The first window is full: from now on, the front is the biggest value of each window.'],
  trap: 'Storing values, not indexes. For [5, 5, 2] and k = 2 the old 5 leaves, and the 5 that is still inside goes with it.',
  say: 'A heap gives O(n log n). Here each index goes in once and out at most once, so it is O(n).',
  vs: [['monotonic-stack', 'the same idea without a window: only one end is used'], ['sliding-window', 'fine for a sum, which you can correct when a value leaves. A maximum needs this queue']] },
{ id: 'expand-centre', n: 'Expand around the centre', lv: 1, t: 'O(n²) worst, O(n) when no middle grows far', s: 'O(1)', num: 5, ps: [5, 647],
  one: 'Start at each middle and grow while both sides are equal.',
  when: 'You look for the longest palindrome inside a text, or count all of them. A palindrome reads the same both ways.',
  idea: 'Take the two end letters off a palindrome, and the rest is still one with the same middle. So growing from the middle never misses it. When two letters differ, nothing bigger around this middle can be a palindrome.',
  why: 'There are about 2n middles: the letters and the gaps between them. From one middle you can grow at most n/2 steps. In "aaaa" most middles grow far, so it is O(n²). Memory is only a few indexes.',
  steps: ['Take each letter as a middle, and each gap between two letters.', 'Move l and r outwards while both letters are equal.', 'If the piece is longer than the best one, keep its start and its length.', 'At the end, cut the best piece out of the text.'],
  trap: 'Growing only from letters. A palindrome of even length has its middle in a gap: in "abba" the code then finds only "a".',
  say: 'A table over all pieces is also O(n²), but it needs O(n²) memory. This needs O(1). Manacher’s algorithm is O(n), but few interviewers expect it.',
  vs: [['two-pointers', 'checks if one whole text is a palindrome, from outside to inside'], ['lcs', 'for a palindrome with gaps: compare the text with its reverse']] },
{ id: 'merge-intervals', n: 'Merge intervals', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 56, ps: [252, 56, 57, 1288],
  one: 'Sort by start. Then each interval joins the last one or starts a new one.',
  when: 'You get time ranges that may overlap, such as meetings or bookings, and want them without overlaps.',
  idea: 'After sorting, every next interval starts at the same time or later. If it does not reach the last merged one, it cannot reach an earlier one either. So only the end of the last one matters.',
  why: 'Sorting n intervals costs O(n log n). The pass after it looks at each interval once, so the sort decides the time. If they come sorted, O(n) is enough. When nothing overlaps, the result holds all n intervals.',
  steps: ['Sort by start.', 'The first interval goes into the result.', 'The next one starts before the last one ends, or exactly there: the last one gets the bigger end.', 'Otherwise there is a gap, so it goes into the result as a new one.'],
  trap: 'Always taking the end of the next interval. For [1, 9] and [2, 4] that gives [1, 4], but the first one holds the second completely.',
  say: 'I sort by start, so I only compare with the last merged interval. The sort costs O(n log n), and the merge is one pass.',
  vs: [['interval-scheduling', 'keeps some intervals and drops the others, so it sorts by end'], ['sweep-line', 'counts how many overlap at the same time']] },
{ id: 'interval-scheduling', n: 'Interval scheduling (earliest end first)', lv: 2, t: 'O(n log n)', s: 'O(1), without the memory of the sort', own: OWN.scheduling, ps: [435, 452],
  one: 'Always take the meeting that ends first. Skip what overlaps with it.',
  when: 'You have one room and want as many meetings as possible, or you remove as few as possible until none overlap.',
  idea: 'Take the best plan and look at its first meeting. Put the one that ends first in its place: it ends no later, so the rest still fits. So this choice is always safe. Then the same is true for the time that is left.',
  why: 'Sorting n meetings costs O(n log n). The pass after it looks at each one once, so the sort decides the time. The pass needs only two numbers: when the room is free, and the count.',
  steps: ['Sort the meetings by their end.', 'The next meeting starts when the room is free, or later: take it and count it.', 'The room is free again at its end.', 'It starts earlier: skip it.', 'To know how many to remove: all meetings minus the count.'],
  trap: 'Sorting by start. In [1, 10], [2, 3], [4, 5] the long first meeting blocks the other two: you get 1, not 2.',
  say: 'This is a greedy algorithm: it takes the best next step and never changes it. The earliest end is safe, because it leaves the most time.',
  vs: [['merge-intervals', 'sorts by start and joins what overlaps. Nothing is dropped'], ['sweep-line', 'keeps all meetings and counts the rooms they need']] },
{ id: 'sweep-line', n: 'Sweep line', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 253, ps: [253, 1094, 218],
  one: 'Turn each interval into a start and an end event, then walk through time.',
  when: 'You ask how many things run at the same time: meetings, calls or guests.',
  idea: 'The number can change only at a start or at an end. So it is enough to look at those moments. Each start adds one and each end takes one away, so the sum is what runs now.',
  why: 'n intervals make 2n events, and they are stored in a list. Sorting them costs O(n log n). The walk after it is one pass, so the sort decides the time.',
  steps: ['Make an event +1 for each start and −1 for each end.', 'Sort the events by time. At the same time, ends come first.', 'Add them up one by one.', 'The highest sum on the way is the answer.'],
  trap: 'No rule for equal times. With [3, 5] before [1, 3] in the input, the start at 3 comes before the end. You get 2 rooms, not 1.',
  say: 'I sort the starts and ends as events and keep one counter. A min heap with the end times gives the same answer, also in O(n log n).',
  vs: [['merge-intervals', 'joins ranges, but does not count how many overlap'], ['difference-array', 'the same idea without sorting, for whole numbers on a short line'], ['interval-scheduling', 'only one room: which meetings do you keep']] },
]);

add('Linked lists', [
{ id: 'reverse-list', n: 'Reverse a linked list', lv: 1, t: 'O(n)', s: 'O(1)', num: 206, ps: [206, 234, 92, 143, 25],
  one: 'Turn one arrow at a time, and always save the next node first.',
  when: 'A list, or a part of it, must run backwards. Or its end must be compared with its start, and each node knows only the next one.',
  idea: 'All nodes behind cur are reversed already, and prev is their first node. All nodes from cur on are untouched. Turning one arrow moves this border one node on. When cur is null, no node is left, so prev is the head of the whole reversed list.',
  why: 'The loop visits each node once and turns one arrow there. That is n small steps. No node is copied: only the three variables prev, cur and next are needed.',
  steps: ['Set prev to null and cur to the head.', 'Save the next node.', 'Point cur back to prev.', 'Move prev and cur one node on. Repeat until cur is null.', 'Return prev, the new head.'],
  trap: 'Turning the arrow before saving the next node. cur.next then leads backwards, the rest of the list is lost, and the result has only one node.',
  say: 'I turn the arrows in one pass with O(1) memory. Recursion is also O(n), but it keeps n calls open, so a very long list overflows the stack.',
  vs: [['fast-slow', 'also walks a list with pointers, but it changes no arrow'], ['two-pointers', 'reverses an array by swapping from both ends. A list with only next links cannot walk back']] },
{ id: 'fast-slow', n: 'Floyd’s cycle detection (fast and slow)', lv: 1, t: 'O(n)', s: 'O(1)', num: 142, ps: [141, 876, 202, 142, 287],
  one: 'A fast pointer meets a slow one if there is a loop. A second walk finds its start.',
  when: 'You must find a loop or its first node without extra memory. The first walk alone also finds the middle of a list.',
  idea: 'Inside a loop, fast comes one node closer each round, so it cannot jump over slow. When they meet, fast is whole laps ahead. Now slow starts again at the head, and both move by one. When slow enters the loop, fast is still whole laps ahead: the same node.',
  why: 'Slow needs at most n steps to reach the loop and be caught there. The second walk is not longer than the list. So the time is O(n), and the memory is two pointers.',
  steps: ['Start slow and fast at the head.', 'Move slow by one and fast by two.', 'Fast reaches the end: there is no loop.', 'They meet: put slow back at the head.', 'Move both by one. They meet at the start of the loop.'],
  trap: 'Testing only fast.next in the loop. In a list without a loop and with an even number of nodes, fast itself becomes null, and the code throws.',
  say: 'A set of visited nodes is also O(n) in time, but it needs O(n) memory. This needs only two pointers and does not change the list.',
  vs: [['two-pointers', 'the pointers move because of the values they see, not at two fixed speeds'], ['cyclic-sort', 'also finds a repeated number, but it moves the values of the array'], ['topological-sort', 'finds a loop in a graph, where a node can have many arrows']] },
{ id: 'lru-cache', n: 'LRU cache with a doubly linked list', lv: 1, t: 'O(1) on average for get and put', s: 'O(capacity)', own: OWN.lru, ps: [146, 460],
  one: 'A map finds the node, and a doubly linked list keeps the nodes in order of last use.',
  when: 'A store has room for a fixed number of keys. The key that was not used for the longest time must go (LRU: least recently used).',
  idea: 'Every use moves a node to the front, so the list is always sorted by last use. The node before tail was used longest ago. A node with two links knows both neighbours, so it can leave the list without a walk.',
  why: 'The map finds a node in O(1) on average. cut changes two links and addFront four, however long the list is. Map and list hold one node per key, so the memory grows with the capacity.',
  steps: ['Make two empty nodes (sentinels), head and tail, and link them to each other.', 'cut: link the two neighbours of a node to each other.', 'addFront: put a node between head and the first node.', 'get and put: find the node, cut it, and add it at the front. A new key gets a new node.', 'Too many keys: cut the node before tail and delete its key from the map.'],
  trap: 'Cutting the old node from the list, but not deleting its key from the map. get then still finds a value that should be gone.',
  say: 'A map and a doubly linked list give O(1) for both calls. In JavaScript a Map alone also works, because it remembers insertion order. May I use that?',
  vs: [['binary-heap', 'a heap ordered by last use also finds the oldest key, but each use costs O(log n)']] },
]);

add('Trees and heaps', [
{ id: 'dfs-tree', n: 'Tree traversal (in-order, own stack)', lv: 1, t: 'O(n)', s: 'O(h), h = height of the tree', num: 94, ps: [94, 104, 230, 98, 173],
  one: 'Go left as far as you can, visit the node, then go right.',
  when: 'You must visit every node. In-order gives the values of a search tree in sorted order. Post-order is for answers that need both children first.',
  idea: 'In-order means: left side, node, right side. The stack holds exactly the nodes that wait for their left side, the lowest one on top. When no way leads left, the left side of the top node is done, so it is next.',
  why: 'Each node is pushed once and popped once, so the two loops together cost O(n). The waiting nodes all stand on one path down, so there are at most h of them. In a chain, h is n.',
  steps: ['Push nodes while you go left.', 'Pop one node and visit it.', 'Go to its right child and start again.', 'Stop when there is no node and the stack is empty.'],
  trap: 'Writing while (cur) for the outer loop. After the first node without a right child, cur is null, and the loop ends while other nodes still wait.',
  say: 'Recursion is shorter and also O(n), but a very deep tree overflows the call stack. Pre-order visits the node before its two sides, post-order after them.',
  vs: [['level-order', 'visits row by row with a queue'], ['dfs-flood', 'the same idea on a graph or grid. It must mark visited places, a tree need not']] },
{ id: 'level-order', n: 'Level order (BFS on a tree)', lv: 1, t: 'O(n)', s: 'O(w), w = widest level', num: 102, ps: [637, 102, 199, 103, 117],
  one: 'Visit the tree row by row with a queue.',
  when: 'The question talks about levels, rows, the view from one side, or the leaf nearest to the root.',
  idea: 'The queue holds one complete level. The children of these nodes are exactly the next level, and they are collected from left to right. So every level comes out complete and in order.',
  why: 'Each node is in the queue once, and only its two children are looked at. The memory is one level and the next one. In a full tree the last level holds about half of all nodes, so w can be n / 2.',
  steps: ['Put the root into the queue q.', 'Write down the values in q: they are one whole level.', 'Collect the children of these nodes in next, from left to right.', 'Make next the new q. Repeat until q is empty.'],
  trap: 'One shared queue and a loop up to q.length. The queue changes inside the loop, so the levels mix. Save the size first, or use a second list as here.',
  say: 'I keep one list per level. That also avoids shift(), which can be slow on a long JavaScript array. The memory is the widest level.',
  vs: [['dfs-tree', 'goes deep first and needs memory for the height'], ['bfs', 'the same idea on a graph. It must mark visited nodes, a tree need not']] },
{ id: 'bst', n: 'Binary search tree (search, insert, delete)', lv: 1, t: 'O(h), h = height: log n if balanced, n in the worst case', s: 'O(1) for search, O(h) for insert and delete', own: OWN.bst, ps: [700, 701, 98, 450, 230],
  one: 'Smaller values go left, bigger ones go right, so one path leads to every value.',
  when: 'Values come and go, and you must search them and also keep them in order. The interviewer asks for “search, insert and delete in a BST”.',
  idea: 'At every node, all smaller values are on the left and all bigger ones on the right. So one comparison rules out a whole side. When a node with two children goes, the next bigger value takes its place: it still fits between both sides.',
  why: 'Each step goes one level down, so a call costs at most the height. A balanced tree has about log n levels. Values inserted in sorted order make a chain with n levels. Insert and delete keep one call open per level.',
  steps: ['Search: compare with the node, go left or right, until you find x or an empty place.', 'Insert: go the same way and put a new leaf into the empty place. If x is there already, change nothing.', 'Delete with at most one child: this child moves up.', 'Delete with two children: copy the next bigger value here, then delete it from the right side.'],
  trap: 'Calling this.add(node.left, x) without storing the result in node.left. The new node is made, but nothing leads to it, so search does not find it.',
  say: 'All three calls cost the height. That is O(log n) only while the tree is balanced. Real libraries use trees that balance themselves, such as red-black trees.',
  vs: [['binary-search', 'the same halving in a sorted array, but there an insert moves up to n values'], ['binary-heap', 'only the top value is easy to find. The rest is not sorted']] },
{ id: 'lca', n: 'Lowest common ancestor', lv: 1, t: 'O(n)', s: 'O(h), h = height of the tree', num: 236, ps: [236, 235],
  one: 'The lowest node that has both p and q in its part of the tree.',
  when: 'You need the nearest shared parent of two nodes, or the path between them. A node counts as its own ancestor.',
  idea: 'Each call reports what it found: p, q, the answer, or null. If both sides report something, p is on one side and q on the other. So no lower node has both. If p lies above q, p itself is the answer.',
  why: 'In the worst case each node is visited once, and the work there is one small test. Only the calls on the current path are open, so the memory is the height h. In a chain, h is n.',
  steps: ['Empty place, p or q: return it.', 'Ask the left side and the right side.', 'Both found something: this node is the answer.', 'Otherwise pass up the side that found something.'],
  trap: 'Using it when q may be missing. The code then returns p, which looks like a real answer. Check first that both nodes are in the tree.',
  say: 'I assume that both nodes are in the tree. In a binary search tree one walk down is enough: stop where p and q no longer lie on the same side.',
  vs: [['bst', 'there the values show the way, so the answer costs O(h), not O(n)'], ['dfs-tree', 'only visits the nodes. Here each call also returns what it found']] },
{ id: 'trie', n: 'Trie (prefix tree)', lv: 1, t: 'O(L) for each call, L = letters in the word', s: 'O(all letters stored)', num: 208, ps: [208, 648, 1268, 211, 212],
  one: 'A tree of letters: words with the same start share the same path.',
  when: 'You search by the start of a word, such as in auto-complete, or test many words at once.',
  idea: 'A path from the root spells the start of a word, and words with the same start use the same path. So if the path for “ca” breaks, no stored word starts with “ca”. If it exists, at least one does.',
  why: 'A call takes one step per letter, and each step is one lookup in an object. The number of stored words does not matter. In the worst case no words share a start, so every letter gets its own node.',
  steps: ['Insert: walk letter by letter and create missing nodes.', 'Mark the last node as the end of a word.', 'Search: walk the letters. A missing node means no.', 'A full word also needs the end mark. A prefix does not.'],
  trap: 'Search returns true as soon as the walk works, without a look at the end mark. Then “app” is found when only “apple” was stored.',
  say: 'A hash set finds whole words as fast. But for “which words start with this” it must look at every word. The trie pays with many small nodes.',
  vs: [['kmp', 'finds one word anywhere inside a long text'], ['binary-search', 'also finds a prefix, in a sorted list of words, but a new word is slow to insert']] },
{ id: 'binary-heap', n: 'Binary heap (priority queue)', lv: 1, t: 'O(log n) for push and pop, O(1) to peek', s: 'O(n) for the stored values', own: OWN.heap, ps: [1046, 703, 2336, 973],
  one: 'An array seen as a tree, with the smallest value always on top.',
  when: 'You need the smallest or biggest value again and again, while new values arrive. JavaScript has no heap of its own, so you may have to write it.',
  idea: 'The only rule: no parent is bigger than its children. So nothing is smaller than the top. A push or pop puts one value in a wrong place. Swaps along one path repair the rule, and the rest of the tree stays right.',
  why: 'The tree has no gaps, so n values stand on about log n levels. One value moves up or down, at most one swap per level. The place of a child is calculated, so no links are stored.',
  steps: ['Put the tree into an array: the children of index i are at 2i + 1 and 2i + 2.', 'Push: add the value at the end. While its parent is bigger, swap them.', 'Pop: keep the top as the answer and move the last value to index 0.', 'Let it sink: swap it with the smaller child, until no child is smaller.'],
  trap: 'Pop writes a[0] = a.pop() without a test for an empty array. With one value left, this puts it back, so the heap never gets empty.',
  say: 'JavaScript has no built-in heap, so I write a small one. For objects I pass a compare function. Turn it round, and the same code is a max heap.',
  vs: [['heap-sort', 'uses the same sinking to sort a whole array in place'], ['bst', 'can search any value and gives all values in order. A heap cannot'], ['quickselect', 'finds the k-th value once, when all values are known']] },
{ id: 'two-heaps', n: 'Two heaps (running median)', lv: 1, t: 'O(log n) to add, O(1) to read', s: 'O(n)', num: 295, ps: [295, 480],
  one: 'One heap for the small half, one for the big half. The middle is on top.',
  when: 'Numbers keep coming, and you need the median (the middle value in sorted order) after each one.',
  idea: 'The median needs only the biggest of the small half and the smallest of the big half. Those are the two tops. Each new number goes into the small half first, and then its biggest value moves over. So nothing in the small half is bigger than anything in the big half.',
  why: 'Adding a number makes at most three pushes and two pops, and each costs O(log n). The median is read from the two tops, without a search. All n numbers stay in the heaps.',
  steps: ['Keep a max heap lo for the small half and a min heap hi for the big half.', 'Push the new number into lo, then move the top of lo to hi.', 'If hi now has more values, move its top back to lo.', 'Read the median: the top of lo, or the mean of both tops when the sizes are equal.'],
  trap: 'Pushing each number straight into the shorter heap. A small number can land in the big half: 5, 1, 2 then gives 5, but the median is 2.',
  say: 'A sorted array also reads the median in O(1), but every insert can move n values. Two heaps make the insert O(log n).',
  vs: [['quickselect', 'finds the middle once, in O(n) on average, when all numbers are known'], ['binary-heap', 'one heap shows only the smallest or the biggest value, not the middle']] },
{ id: 'k-way-merge', n: 'K-way merge', lv: 1, t: 'O(N log k), N = all values, k = number of lists', s: 'O(k)', num: 23, ps: [23, 373, 355],
  one: 'A heap holds the front of each list. Take the smallest again and again.',
  when: 'Several sorted lists must become one, or you need the first few values of all of them.',
  idea: 'Each list is sorted, so its smallest unused value is its front. So the next value of the result is always one of the k fronts, and the heap has the smallest of them on top.',
  why: 'Each of the N values goes into the heap once and comes out once. The heap holds at most one value per list, so a push or pop costs log k, not log N. The nodes are linked again, not copied.',
  steps: ['Put the first node of each list into a min heap.', 'Pop the smallest and add it to the result.', 'Push the next node of the same list. With arrays, keep the list and the index beside each value.', 'Repeat until the heap is empty.'],
  trap: 'Pushing the front of an empty list. It is null, and the heap throws when it compares null.val. Test each list first.',
  say: 'Comparing all fronts by hand costs k for each value. The heap makes it log k. It can also stop early when only the first few values are needed.',
  vs: [['merge-sort', 'merges two lists at a time. For k lists this takes about log k rounds'], ['binary-heap', 'the tool inside: here it holds only the fronts, never all values']] },
{ id: 'segment-tree', n: 'Segment tree', lv: 3, t: 'O(log n) for a question or a change, O(n log n) to build here', s: 'O(n)', own: OWN.segment, ps: [307],
  one: 'Each node knows the answer for one part of the array.',
  when: 'You ask for the smallest, biggest or sum of ranges, and values change in between.',
  idea: 'Any range can be put together from a few complete parts, and their answers are stored already. A change touches only the leaf of this index and the parts above it, because no other part contains the index.',
  why: 'Each level halves the parts, so there are about log n levels. A change visits one node per level, a question at most four. Building here is n changes. The array t has room for 4n nodes.',
  steps: ['The root covers the whole array, each child one half.', 'Change: go down to the leaf and write it. Repair the nodes on the way up.', 'Build: do this once for each value.', 'Question: a part completely inside gives its value, a part outside gives nothing.', 'A part that is only partly inside asks its two children.'],
  trap: 'Returning 0 for a part outside. In a tree of minimums, 0 beats every positive value. Return ∞ for a minimum and 0 for a sum.',
  say: 'It works for any operation that can join two halves, such as minimum or sum. For sums alone I would write a Fenwick tree, which is shorter.',
  vs: [['fenwick-tree', 'much shorter code, but made for sums'], ['prefix-sum', 'enough for sums when the values never change'], ['monotonic-queue', 'enough when a window of fixed size only moves to the right']] },
{ id: 'fenwick-tree', n: 'Fenwick tree (binary indexed tree)', lv: 3, t: 'O(log n) for a sum or a change, O(n log n) to build here', s: 'O(n)', num: 307, ps: [307, 315],
  one: 'Running totals cut into blocks, so that one change touches few of them.',
  when: 'You need sums of ranges, and single values change in between.',
  idea: 'Slot i holds the sum of a block that ends at place i. The lowest 1 bit of i is its length: 6 is 110 in binary, so 2 places. Taking this bit away leads to the end of the block before. So the blocks of a total never overlap.',
  why: 'A total removes one 1 bit in each step, and a number up to n has about log n bits. A change moves the lowest 1 bit higher each time, so it is as short. Building here is n changes.',
  steps: ['Count places from 1.', 'Change: add the difference to the slot, then add the lowest 1 bit to the index. Repeat up to n.', 'Total up to i: add the slot, then remove the lowest 1 bit. Repeat down to 0.', 'The sum of a range is one total minus another.'],
  trap: 'Starting a change at index 0. 0 has no 1 bit, so i & -i is 0, the index never grows, and the loop never ends.',
  say: 'It is a prefix sum that can change: about ten lines, and both calls are O(log n). For a minimum of any range I would take a segment tree.',
  vs: [['segment-tree', 'longer, but also does minimum and maximum'], ['prefix-sum', 'O(1) for a question, but O(n) for a change']] },
]);

add('Graphs', [
{ id: 'dfs-flood', n: 'DFS and flood fill', lv: 1, t: 'O(V + E). On a grid: O(rows · columns)', s: 'O(V). On a grid: O(rows · columns)', num: 200, ps: [733, 200, 695, 547, 417],
  one: 'Start at one place and visit everything that is connected to it.',
  when: 'You count groups or islands, test if two places are connected, or fill an area. The shortest way is not asked.',
  idea: 'The walk goes only from neighbour to neighbour, so it never leaves the group. It tries every neighbour, so it misses no place of the group. One start marks one whole group. So the number of starts is the number of groups.',
  why: 'V is the number of places, E the number of links. Each place is marked once and then looks at its links once. A cell has at most four. In the worst case the marks and the stack hold all places.',
  steps: ['Go through all places.', 'A place that is land and has no mark starts a new group: count it, mark it and push it.', 'Pop a place. Mark and push each neighbour that is new.', 'The stack is empty: the whole group is marked. Go on with step 1.'],
  trap: 'Without marks, two neighbours send you back and forth forever. And a recursive version can overflow the call stack: 1,000 × 1,000 cells of land are too deep.',
  say: 'Each cell is marked when I first see it, so it is handled once. I use my own stack, because recursion can get too deep on a big grid.',
  vs: [['bfs', 'visits the same places, but in order of distance'], ['union-find', 'better when links arrive one by one']] },
{ id: 'bfs', n: 'BFS (fewest steps)', lv: 1, t: 'O(V + E)', s: 'O(V + E)', own: OWN.bfs, ps: [1926, 994, 1091, 433, 127],
  one: 'Spread out in rings: first all places one step away, then two steps.',
  when: 'You need the fewest steps, moves or changes, and every step costs the same.',
  idea: 'The queue gives out near places before far ones. When a new place is found, all nearer places have been found already. So the first time you reach a place is also the shortest way to it.',
  why: 'V is the number of nodes, E the number of edges. Each node enters the queue once. Each edge is looked at twice, once from each end. The neighbour lists hold every edge twice, so they need O(V + E) memory.',
  steps: ['Give the start the number 0 and put it into the queue.', 'Take the node at the front of the queue.', 'Each neighbour without a number gets the number of this node + 1.', 'Put these neighbours at the end of the queue. Repeat until it is empty.'],
  trap: 'Mark a node when it enters the queue, not when it leaves. Otherwise copies get in and spread again: a 10 × 10 grid gave 184,755 entries, not 100.',
  say: 'Every step costs the same, so BFS gives the shortest way. If there are several starts, I put all of them into the queue at the beginning.',
  vs: [['dijkstra', 'for steps with different costs'], ['dfs-flood', 'finds a way, but often not the shortest one']] },
{ id: 'cycle-directed', n: 'Cycle in a directed graph (three colours)', lv: 1, t: 'O(V + E)', s: 'O(V + E)', own: OWN.cycle, ps: [207, 210, 269],
  one: 'Walk with DFS. An arrow back to a node on your own path closes a cycle.',
  when: 'Things depend on each other, and you must find out whether they wait in a circle. Words: deadlock, circular import, impossible order.',
  idea: 'A node on the path leads to the node where you are now. So an arrow back to it closes a circle. A node that is done had all its ways checked, and none led to a cycle. So it is safe to skip it.',
  why: 'V is the number of nodes, E the number of arrows. Each node is visited once, because it is new only once. Each arrow is looked at once. The lists hold all arrows, and the path can hold all nodes.',
  steps: ['Give every node one of three states: new, on the path, or done. Books call them white, grey and black.', 'Arrive at a node: it is now on the path.', 'Look at each arrow. New: go there. On the path: it is a cycle. Done: skip it.', 'All arrows checked: the node is done.', 'Start again from every node that is still new.'],
  trap: 'One "visited" set is not enough. With A→B, A→C, B→D and C→D, you meet D twice, but there is no cycle.',
  say: 'I need three states, because meeting a done node is fine and only a node on the current path means a cycle.',
  vs: [['topological-sort', 'also finds a cycle, and gives an order of the tasks. It needs no recursion'], ['union-find', 'finds cycles only when the links have no direction'], ['fast-slow', 'enough when each node has only one next node, as in a linked list']] },
{ id: 'topological-sort', n: 'Topological sort (Kahn)', lv: 1, t: 'O(V + E)', s: 'O(V + E)', num: 210, ps: [207, 210, 310, 269],
  one: 'Always take a task that waits for nothing.',
  when: 'Tasks depend on other tasks, and you need an order: courses, build steps, or the order of letters. An order exists only without a cycle.',
  idea: 'A task that waits for nothing can safely come next. Taking it may free others. If no task is free, each one left waits for another one left. Follow these waits, and you must come back to a task: a cycle.',
  why: 'V is the number of tasks, E the number of arrows. Each task enters the queue once, and each arrow lowers a count once. The lists hold every arrow, so the memory is O(V + E) too.',
  steps: ['Count for each task how many tasks must come before it.', 'Put all tasks with count 0 into a queue.', 'Take one out and add it to the order.', 'Lower the count of each task that waited for it. A count that reaches 0 goes into the queue.', 'Fewer tasks in the order than in the input: there is a cycle.'],
  trap: 'Compare the length of the order with the number of tasks at the end. Without this test, a cycle gives a short order that looks fine.',
  say: 'Kahn gives an order and finds a cycle in one pass. Several orders can be right, so I would ask if a special one is wanted.',
  vs: [['cycle-directed', 'enough when only yes or no is asked'], ['bfs', 'also uses a queue, but a node goes in at first sight, not when nothing is missing']] },
{ id: 'bipartite', n: 'Bipartite check (two colours)', lv: 2, t: 'O(V + E)', s: 'O(V)', num: 785, ps: [785],
  one: 'Give neighbours the other colour. A clash means that two groups are not possible.',
  when: 'You must split things into two groups, and some pairs may not be together.',
  idea: 'After the first colour, all other colours in that piece are forced. So a clash cannot be repaired by a better choice. Starting with the other colour only swaps all colours.',
  why: 'V is the number of nodes, E the number of edges. Each node gets a colour once and enters the queue once. Each edge is looked at from both ends. The colours and the queue hold at most one entry per node.',
  steps: ['Take a node without a colour and give it colour 0.', 'Give each neighbour without a colour the other one, and put it into the queue.', 'A neighbour already has the same colour: the answer is no.', 'Start again for each piece that has no colour yet.'],
  trap: 'The graph may have several pieces. If you start only at node 0, a triangle in another piece is never seen, and the answer is a wrong yes.',
  say: 'The first colour is free and all others are forced, so one pass is enough. It fails exactly when a cycle has an odd number of nodes.',
  vs: [['bfs', 'the same walk, but it counts steps. Even and odd steps are the two colours'], ['union-find', 'can do it too: join all neighbours of a node. The node itself must stay outside']] },
{ id: 'union-find', n: 'Union-Find (disjoint set)', lv: 1, t: 'almost O(1) per call on average, O(log n) for a single one', s: 'O(n)', own: OWN.union, ps: [547, 323, 684, 721],
  one: 'Each group has one leader. Joining two groups means one leader follows the other.',
  when: 'Links arrive one by one, links are never removed, and you ask whether two things are in one group.',
  idea: 'Each member points towards its leader, so all members of a group find the same one. When one leader points to the other, all members of its group move with it. So two things are in one group exactly when their leaders are equal.',
  why: 'The smaller group goes under the bigger one. A path gets longer only when the group at least doubles, so it has at most log n steps. find also shortens paths, so later calls are almost direct. Memory: two numbers per node.',
  steps: ['Everybody starts as their own leader, with size 1.', 'Find: follow the parents up to the leader, and let the nodes on the way point straight to it.', 'Union: find both leaders. If they are equal, the link would close a cycle.', 'If they differ, the leader of the smaller group follows the other one. Add the sizes.'],
  trap: 'Join the leaders, not the two nodes. If 1 follows 0 and you set the parent of 1 to 2, then 0 is cut off from its group.',
  say: 'I shorten paths and join by size, so a call is almost constant. The number of groups is n minus the unions that returned true.',
  vs: [['dfs-flood', 'simpler when all links are known from the start'], ['cycle-directed', 'for cycles when the links have a direction'], ['kruskal', 'uses Union-Find inside to build the cheapest tree']] },
{ id: 'dijkstra', n: 'Dijkstra', lv: 1, t: 'O((V + E) log V)', s: 'O(V + E)', own: OWN.dijkstra, ps: [743, 1631, 778],
  one: 'Always finish the cheapest open node. Its cost is final.',
  when: 'You need the cheapest, shortest or fastest way from one start. The costs differ, and none is negative.',
  idea: 'Take the open node with the lowest cost. Any other way to it must first pass another open node, and that one costs at least as much already. No step has a negative cost, so the detour cannot be cheaper.',
  why: 'V is the number of nodes, E the number of edges. Each edge pushes at most one entry. Each push and pop costs O(log V). The neighbour lists and the heap can hold one entry for each edge.',
  steps: ['Give the start cost 0 and put it into a min heap. All others cost ∞.', 'Pop the cheapest entry. Skip it if a cheaper way to this node is known already.', 'For each neighbour, add the cost of the edge.', 'Cheaper than before: write it down and push the neighbour.'],
  trap: 'Do not mark a node as visited when you push it, as in BFS. With A→B 5, A→C 1 and C→B 1, B would keep 5, but 2 is right.',
  say: 'The costs differ and none is negative, so I take Dijkstra. JavaScript has no heap, so I would ask if I may assume one.',
  vs: [['bfs', 'enough when every step costs the same'], ['bellman-ford', 'also works with negative costs, but slower'], ['prim', 'looks alike, but compares single edges and builds the cheapest tree']] },
{ id: 'bellman-ford', n: 'Bellman–Ford', lv: 2, t: 'O(V · E), O(V + E) at best', s: 'O(V)', own: OWN.bellman, ps: [743, 787],
  one: 'Try every edge again and again: V − 1 rounds are enough.',
  when: 'You need the cheapest way from one start, and costs can be negative or the number of steps is limited.',
  idea: 'A cheapest way without a cycle has at most V − 1 edges. After round 1 its first edge is counted, after round 2 its first two. So after V − 1 rounds all of it is counted.',
  why: 'V is the number of nodes, E the number of edges. Each round looks at all edges, and there are at most V − 1 rounds. It stops early when a round changes nothing. Only one cost per node is stored.',
  steps: ['Give the start cost 0 and all others ∞.', 'Go through all edges. If a way becomes cheaper, write it down.', 'Do this V − 1 times, or stop when a round changes nothing.', 'Check all edges once more. If one still improves something, there is a negative cycle: a circle with a sum below 0.'],
  trap: 'For "at most k edges", read the costs of the round before from a copy. Otherwise one round can use two edges in a row.',
  say: 'It is slower than Dijkstra, so I take it only for negative costs, or when at most k edges are allowed.',
  vs: [['dijkstra', 'faster, but only without negative costs'], ['floyd-warshall', 'also allows negative costs, and gives all pairs']] },
{ id: 'floyd-warshall', n: 'Floyd–Warshall', lv: 2, t: 'O(V³)', s: 'O(V²)', own: OWN.floyd, ps: [1334, 399],
  one: 'Allow one more node as a stop, and improve every pair.',
  when: 'You need the cheapest way between all pairs, and there are at most a few hundred nodes.',
  idea: 'Say the table is right for all ways that stop only at earlier nodes. Now k is allowed too. The best way from i to j either avoids k, or goes from i to k and then to j. Both parts are in the table already.',
  why: 'V is the number of nodes. Three loops of V are inside each other, and the work inside is one sum and one comparison. The table holds one cost for each of the V² pairs.',
  steps: ['Fill a table with the direct costs, 0 on the diagonal and ∞ elsewhere.', 'Take each node k as a new stop.', 'For each pair i and j, add the cost from i to k and from k to j.', 'If this is cheaper, write it into the table.'],
  trap: 'The loop over the stop k must be the outermost one. With k inside, a pair is closed before its best stops are ready, and some costs stay too high.',
  say: 'For 400 nodes this is 64 million short steps, which is fine. For a big graph with few edges I would run Dijkstra from each node.',
  vs: [['dijkstra', 'one start only, but much faster on big graphs with few edges'], ['bellman-ford', 'one start only, also with negative costs']] },
{ id: 'prim', n: 'Prim (cheapest tree)', lv: 2, t: 'O((V + E) log V)', s: 'O(V + E)', own: OWN.prim, ps: [1584],
  one: 'Grow one tree. Always add the node that is cheapest to reach from it.',
  when: 'All places must be connected for the lowest total cost. The links have no direction. Words: cables, roads, minimum spanning tree.',
  idea: 'Some edge must join the tree with the rest. Take the cheapest one. If a best solution crosses there with another edge, it can swap that edge for ours. It still connects everything and costs no more.',
  why: 'V is the number of nodes, E the number of edges. Each edge is pushed at most once, and each push and pop costs O(log V). The neighbour lists and the heap hold the edges.',
  steps: ['Start with node 0. It costs nothing.', 'Pop the cheapest edge. Skip it if its node is in the tree already.', 'Otherwise add the node and the cost.', 'Push all edges from this node to nodes outside. Repeat until all nodes are in.'],
  trap: 'Push the cost of the single edge, not the total way from the start. That would be Dijkstra, and the tree can cost more than needed.',
  say: 'With a heap it is O(E log V). If every pair has an edge, as with points on a map, I search the minimum with a loop: O(V²).',
  vs: [['kruskal', 'sorts all edges first. Easier to write when you get a list of edges'], ['dijkstra', 'cheapest ways from one start, not the cheapest tree']] },
{ id: 'kruskal', n: 'Kruskal (cheapest tree)', lv: 2, t: 'O(V + E log E)', s: 'O(V + E)', own: OWN.kruskal, ps: [684, 1584],
  one: 'Take the cheapest edge that does not close a cycle.',
  when: 'All places must be connected for the lowest total cost, and you get a list of edges without a direction.',
  idea: 'Take the cheapest edge between two groups. Something must connect the first group with the rest, and every edge that does costs at least as much. So a best solution can swap one of those for ours and costs no more.',
  why: 'V is the number of nodes, E the number of edges. Sorting costs O(E log E), and that is the biggest part. Union-Find then checks each edge in almost constant time. The sorted copy and the groups need the memory.',
  steps: ['Sort the edges by cost.', 'Take the next edge.', 'Both ends in one group: skip it.', 'Otherwise take it and join the groups. Stop after V − 1 edges.', 'Fewer than V − 1 edges at the end: the graph is not connected.'],
  trap: 'A set of visited nodes is not enough for the cycle check. With A–B 1, C–D 1 and B–C 5, both ends of B–C are visited, but the edge is needed.',
  say: 'I sort the edges and use Union-Find for the cycle check. The sort is the expensive part.',
  vs: [['prim', 'grows one tree from a start. Better when there are very many edges'], ['union-find', 'the helper inside it: it only knows the groups, not the costs']] },
{ id: 'bridges', n: 'Tarjan’s bridges', lv: 3, t: 'O(V + E)', s: 'O(V + E)', num: 1192, ps: [1192],
  one: 'An edge is a bridge if nothing behind it can come back another way.',
  when: 'You look for links whose loss cuts a network in two. The links have no direction.',
  idea: 'Number the nodes in visiting order. DFS finishes everything behind an edge before it goes back. If nothing there has a link to the node before the edge or to an older one, the edge is the only connection.',
  why: 'V is the number of nodes, E the number of links. One DFS visits each node once and looks at each link from both ends. The neighbour lists need O(V + E) memory, the numbers and the call stack O(V).',
  steps: ['Walk with DFS and give each node the next number.', 'low is the smallest number that can be reached from here without the edge you came by.', 'New neighbour: visit it, then take over its low if it is smaller.', 'low of the child is bigger than your number: the edge to it is a bridge.', 'Neighbour with a number already: low may go down to that number.'],
  trap: 'Skip the edge you came by. Otherwise every child can reach its parent through that edge, and no edge ever looks like a bridge.',
  say: 'Removing each edge and testing again costs O(E · (V + E)). Tarjan finds all bridges in one DFS, so it is O(V + E).',
  vs: [['scc', 'for arrows with a direction: which nodes reach each other both ways'], ['union-find', 'tells if two nodes are connected, not which link they depend on']] },
{ id: 'scc', n: 'Strongly connected components (Kosaraju)', lv: 3, t: 'O(V + E)', s: 'O(V + E)', own: OWN.scc, ps: [207],
  one: 'Two DFS rounds, one along the arrows and one against them, find the groups that reach each other.',
  when: 'The arrows have a direction, and you need the groups in which every node reaches every other.',
  idea: 'The node that is done last is in a group that no other group leads into. So walking against the arrows from there cannot leave its group. Take this group away, and the same is true for the rest.',
  why: 'V is the number of nodes, E the number of arrows. Each of the two rounds visits every node once and looks at every arrow once. Both lists of arrows, forwards and backwards, are stored: O(V + E).',
  steps: ['Walk along the arrows with DFS. Write a node down when all its ways are done.', 'Take the written nodes from the last to the first.', 'No group yet? Walk from it against the arrows. All new nodes are one group.', 'Go on until every node has a group.'],
  trap: 'Write a node down when it is done, not when you arrive. With A→B, A→C and B→A, the other order puts all three into one group.',
  say: 'I do one DFS along the arrows and one against them. Tarjan needs only one round, but Kosaraju is easier to explain.',
  vs: [['cycle-directed', 'only says if a cycle exists. A group of two or more nodes always holds one'], ['bridges', 'for links without a direction: which one holds two parts together'], ['union-find', 'joins nodes too, but it knows no direction']] },
{ id: 'euler-path', n: 'Eulerian path (Hierholzer)', lv: 3, t: 'O(E log E) with sorted neighbours, O(E) without', s: 'O(E)', num: 332, ps: [332],
  one: 'Use every edge once: walk until stuck, and write the way backwards.',
  when: 'Every ticket, road or edge must be used exactly once, and such a path exists or is promised.',
  idea: 'The first time you are stuck, you are at the end of the path. Edges left over form round trips from places you passed. Going back, you walk each round trip before you write its place, so it lands in the right spot.',
  why: 'E is the number of edges. Each edge is removed when it is used, so it is walked once. Only sorting the neighbours adds the log. The lists, the call stack and the answer hold at most about E entries.',
  steps: ['Sort the neighbours of each place, only if the smallest order is asked.', 'Go along unused edges as long as you can, and remove each one.', 'Stuck: write this place down and go back one.', 'Go on from there if edges are left.', 'Reverse the written list.'],
  trap: 'Write a place when it has no edges left, not when you arrive. Otherwise a dead end that you take too early lands in the middle of the path.',
  say: 'All edges must be used once, so it is an Euler path and takes linear time. Visiting all nodes once is a different and very hard problem.',
  vs: [['dfs-flood', 'visits every node once. Here every edge is used once, and nodes may repeat'], ['topological-sort', 'orders the nodes. Here the edges must form one path']] },
]);

add('Backtracking', [
{ id: 'subsets', n: 'Subsets', lv: 1, t: 'O(n · 2ⁿ)', s: 'O(n), plus the output', num: 78, ps: [78, 90, 131],
  one: 'Two choices for each value: take it or leave it.',
  when: 'The problem says “all subsets”, “every possible group” or “power set”. There are few values: n is at most about 20.',
  idea: 'A subset is a list of answers: in or out, one for each value. If all values are different, two different lists of answers give two different subsets. The recursion goes through every list of answers once. So no subset is missing, and none comes twice.',
  why: 'Each value doubles the number of subsets, so there are 2ⁿ. Copying one costs up to n steps. That makes n · 2ⁿ. The path and the recursion are at most n deep.',
  steps: ['Look at the next value.', 'Take it: add it to the path and decide about the values after it.', 'Remove it again.', 'Leave it out, and decide about the values after it once more.', 'No value is left: store a copy of the path.'],
  trap: 'Storing the path itself and not a copy. It is one list that keeps changing. At the end every stored result is the same empty list.',
  say: 'For each value I decide: in or out. There are 2ⁿ subsets to list, so no method can avoid that. For n = 20 it is about a million.',
  vs: [['permutations', 'the order matters there: [1, 2] and [2, 1] are two results'], ['combinations', 'lists only the groups of one fixed size'], ['knapsack', 'asks only for the best value, so it need not list the groups']] },
{ id: 'combinations', n: 'Combinations', lv: 1, t: 'O(k · G), G = number of groups of size k', s: 'O(k), plus the output', num: 77, ps: [77, 216, 39, 40],
  one: 'Choose k values from left to right, so that no group comes twice.',
  when: 'You need all groups of a fixed size, and the order inside a group does not matter. With a small change: all groups with a given sum.',
  idea: 'The group of 2 and 4 can be written in two orders: [2, 4] and [4, 2]. We allow only the first one: after a value, only later values may follow. So each group is built in exactly one way, and none is missing.',
  why: 'The loop stops when too few values are left, so every choice leads to at least one full group. Each group costs at most k choices and a copy of k values. The path and the recursion are k deep.',
  steps: ['The group has k values: store a copy and go back.', 'Try each value from the start place on, while enough values are left to fill the group.', 'Choose it. The next choice starts one place after it.', 'Remove it and try the next one.'],
  trap: 'Going deeper with start + 1 in place of i + 1. For 2 of the numbers 1 to 4 you then also get [2, 2] and [3, 2].',
  say: 'The start index keeps each group in one order, so I need no check for doubles. If a value may be used again, I pass i, not i + 1.',
  vs: [['permutations', 'has no start index, because there every order counts'], ['subsets', 'lists the groups of every size'], ['unbounded-knapsack', 'asks for one number, such as the fewest coins, not for the groups']] },
{ id: 'permutations', n: 'Permutations', lv: 1, t: 'O(n · n!)', s: 'O(n), plus the output', num: 46, ps: [46, 47, 51],
  one: 'Fill the places one by one with any value that is still free.',
  when: 'The problem asks for “all orders” or “all arrangements” of the values. n is at most about 9.',
  idea: 'Every order starts with some value, and the loop gives each value its turn there. The free values then fill the other places in the same way. The used marks keep a value from coming twice. So each order is built exactly once.',
  why: 'There are n! orders (n · (n − 1) · … · 1), and copying one costs n steps. The loops over all values add a similar amount. The path, the marks and the recursion hold at most n entries each.',
  steps: ['All places are full: store a copy and go back.', 'Go through all values and skip the used ones.', 'Take one: mark it as used and add it to the path.', 'Fill the next place in the same way.', 'Go back: remove the value and its mark, then try the next one.'],
  trap: 'Removing the value from the path but not its used mark. The value is then never free again: three values give one order, not six.',
  say: 'There are n! orders. For n = 10 that is already 3.6 million, so I first ask how large n can be.',
  vs: [['combinations', 'has a start index, so each group comes in one order only'], ['subsets', 'the order does not matter there, and values may be left out']] },
{ id: 'n-queens', n: 'N-Queens', lv: 2, t: 'O(n!) at most', s: 'O(n), plus the boards', num: 51, ps: [51, 52],
  one: 'One queen per row. Skip squares that are attacked, and go back when stuck.',
  when: 'You place things one by one under strict rules, and you need one full solution or all of them. Sudoku works the same way.',
  idea: 'Two queens cannot share a row, so n queens fill n rows with one each. Queens placed later never make an attacked square free. So no board with a queen on that square can work, and skipping it loses nothing.',
  why: 'The first row has n columns, the next one at most n − 1, because one is taken. So there are at most n! ways, and the diagonals remove many more. The sets and the recursion hold one entry per row.',
  steps: ['All rows are full: store the board.', 'Try each column of the row. Skip it if the column or a diagonal is taken.', 'Place the queen: mark its column and its two diagonals.', 'Do the same for the next row.', 'Take the queen and its three marks away, then try the next column.'],
  trap: 'Checking only one diagonal direction. You need row − column for one and row + column for the other. With only the first, n = 4 gives 7 boards, not 2.',
  say: 'Three sets tell me in one step if a square is attacked. For n = 8 the search places about 2,000 queens. Trying every order of the columns means 40,320 boards.',
  vs: [['permutations', 'has one rule only: use each value once. Here the diagonals count too']] },
]);

add('Dynamic programming', [
{ id: 'memoization', n: 'Memoization and table (Fibonacci)', lv: 1, t: 'O(n)', s: 'O(n), or O(1) with two variables', own: OWN.memo, ps: [70, 1137, 746, 198],
  one: 'Solve each smaller question once and keep its answer. Fibonacci is the plainest example.',
  when: 'A recursion asks the same smaller questions again and again, and each answer depends only on its input. Interviewers say: “Can you make this recursion faster?”',
  idea: 'fib(4) is the same number each time you ask for it. So you may store it and read it later. The table gets the same answers without recursion. It goes from small to large, so the two answers that a cell needs are always ready.',
  why: 'There are only n + 1 different questions, and each is worked out once. Without the memo, fib(30) takes about 2.7 million calls; with it, 59. The memo or the table holds n + 1 numbers at most, and the recursion is n deep.',
  steps: ['Write the recursion with its start values: fib(0) = 0 and fib(1) = 1.', 'Memo: look there first. If the answer is stored, return it.', 'If not, work it out, store it and return it.', 'Table: write down the start values, then fill the cells from small to large.'],
  trap: 'Not passing the memo on: fibMemo(n − 1) without it. Each call then starts with an empty memo, and fib(30) takes 2.7 million calls again.',
  say: 'I start with the recursion and add a memo. A table avoids a deep call stack. Here each cell reads only the last two, so two variables are enough.',
  vs: [['unbounded-knapsack', 'the same idea, but each answer has to try every coin'], ['subsets', 'also a recursion, but every path is different, so no answer can be used again']] },
{ id: 'knapsack', n: '0/1 knapsack', lv: 1, t: 'O(n · limit)', s: 'O(limit)', own: OWN.knapsack, ps: [416, 494],
  one: 'For each item: take it or leave it, and remember the best value for every limit.',
  when: 'Each item can be used once or not at all (1 or 0 times). There is a weight limit or an exact sum, and it is not a huge number.',
  idea: 'The best choice either leaves the last item out or takes it. If it takes it, the other items must be the best choice for the limit that is left. Which items they are does not matter. So one number for each limit is enough.',
  why: 'For each of the n items we go through the row once. The row has one cell for each limit from 0 up, and a cell needs one comparison. This row is all the memory.',
  steps: ['Make a row with 0 for every limit.', 'Take the items one by one.', 'Go through the limits from high to low.', 'Keep the better one: leave the item, or take it and add the best for the limit that is left.'],
  trap: 'Going from low to high. The cell you read may already hold this item. One item of weight 2 and value 3 then gives 6 for limit 4.',
  say: 'I avoid trying all 2ⁿ groups. But the time grows with the limit itself, so with a limit of a billion I need another way.',
  vs: [['unbounded-knapsack', 'items can repeat, so the row goes from low to high'], ['subsets', 'needed when all groups must be listed']] },
{ id: 'unbounded-knapsack', n: 'Unbounded knapsack (coin change)', lv: 1, t: 'O(coins · amount)', s: 'O(amount)', num: 322, ps: [322, 518, 139],
  one: 'The best result for an amount comes from the best results for smaller amounts.',
  when: 'You may use each coin or item as often as you want. You need the fewest, the best, or the number of ways for an exact amount.',
  idea: 'Take one coin away from the best way to pay an amount. The other coins must be the best way to pay the smaller amount. We do not know which coin it is, so we try each one. Small amounts come first, so their answers are ready.',
  why: 'Each amount from 1 up tries every coin once, and one try is an addition and a comparison. The table has one number for each amount.',
  steps: ['Amount 0 needs 0 coins. All others start at ∞, which means “no way yet”.', 'Go through the amounts from low to high.', 'Try each coin that fits: 1 + the best for amount − coin. Keep the smallest.', 'Still ∞ at the end: no mix of coins fits, so return −1.'],
  trap: 'Taking the biggest coin first. For 6 with the coins 1, 3 and 4 it gives 4 + 1 + 1. But 3 + 3 needs only two coins.',
  say: 'Greedy can fail here, so I use a table. To count the ways, the loop over the coins goes outside, or 1 + 2 and 2 + 1 count twice.',
  vs: [['knapsack', 'each item only once, so the row goes from high to low'], ['combinations', 'lists the groups. Here one number is enough']] },
{ id: 'lis', n: 'Longest increasing subsequence', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 300, ps: [300, 673],
  one: 'For each length, remember the smallest value that can end such a sequence.',
  when: 'You need the longest rising sequence. You may leave values out, but you may not change their order.',
  idea: 'For one length, a smaller end is never worse: every value that can follow a big end can follow a small one too. A longer sequence needs a bigger end. So the list of ends is always sorted, and binary search works on it.',
  why: 'Each of the n values needs one binary search in the list of ends and one write. The list has at most n entries, so a search takes at most about log n steps. This list is all the memory.',
  steps: ['Start with an empty list of ends.', 'For each value, find the first end that is not smaller.', 'Put the value in its place. If there is no such end, add the value at the back.', 'The length of the list is the answer.'],
  trap: 'Returning the list of ends as the sequence. For 4, 9, 2 the list is [2, 9], but 2 comes after 9. Only its length is right.',
  say: 'The plain version is O(n²): for each value, look at all earlier ones. I start with it, then binary search on the ends brings it down to O(n log n).',
  vs: [['lower-bound', 'is the search used inside: the first end that is not smaller'], ['lcs', 'compares two lists. Here there is only one'], ['sliding-window', 'finds a run of neighbours. Here values may be left out']] },
{ id: 'lcs', n: 'Longest common subsequence', lv: 1, t: 'O(m · n), m and n = lengths of the two texts', s: 'O(m · n), or O(n) with two rows', num: 1143, ps: [1143, 516, 97, 115],
  one: 'Compare the last letters of two texts: use both, or drop one.',
  when: 'You want what two texts or lists share in the same order, and gaps are allowed. Tools that show the changes in a file use it.',
  idea: 'If the last letters are equal, pairing them never makes the result shorter. If they differ, at least one of them is not used, so we may drop it. We try both and keep the longer result. Each case leaves shorter texts, which are already solved.',
  why: 'The table has a cell for every pair: the first i letters of one text and the first j of the other. A cell reads at most two others, so it costs one step.',
  steps: ['Make a table with one extra row and one extra column, filled with 0.', 'Equal letters: the diagonal cell plus 1.', 'Different: the bigger of the cell above and the cell on the left.', 'The last cell is the answer.'],
  trap: 'Comparing s[i] with t[j]. Row i belongs to s[i − 1]. For "ab" and "cd" you then get 1, not 0: past the end, undefined equals undefined.',
  say: 'A cell reads only its own row and the one above. So two rows are enough for the length. To give back the text itself, I keep the whole table.',
  vs: [['edit-distance', 'counts the changes, not the shared letters'], ['lis', 'looks for rising values in one list']] },
{ id: 'edit-distance', n: 'Edit distance (Levenshtein)', lv: 1, t: 'O(m · n), m and n = lengths of the two words', s: 'O(m · n), or O(n) with two rows', num: 72, ps: [1143, 72, 115],
  one: 'The fewest inserts, deletes and replacements that turn one word into another.',
  when: 'You need the fewest single-letter changes between two texts, or how similar they are. Spell checkers use it.',
  idea: 'Look at the last letters. If they are equal, keeping them is free and never worse. If they differ, one of them must be replaced, deleted or inserted. Each choice leaves shorter words, and their answers are already in the table. The cheapest choice wins.',
  why: 'The table has a cell for every pair: the first i letters of one word and the first j of the other. A cell reads at most three others, so it costs one step.',
  steps: ['First row and column: 0, 1, 2 and so on, because one word is empty.', 'Equal letters: copy the diagonal cell.', 'Different: 1 + the smallest of diagonal, above and left.', 'The last cell is the answer.'],
  trap: 'Filling the first row and column with 0. Turning "abc" into an empty word then costs 0, not 3.',
  say: 'The diagonal means replace, above means delete, left means insert. A cell needs only its own row and the one above, so two rows are enough.',
  vs: [['lcs', 'finds the letters that stay. Here we count the changes, and a replacement counts as one']] },
{ id: 'bitmask-dp', n: 'Bitmask DP (DP over sets)', lv: 3, t: 'O(n · 2ⁿ)', s: 'O(2ⁿ)', num: 698, ps: [698],
  one: 'One result for each set of used items. The set is written as the bits of a number.',
  when: 'Each item is used exactly once, and n is at most about 16 to 20. For the rest of the work, only the set of used items matters.',
  idea: 'n items have n! orders, but only 2ⁿ sets. If the rest of the work depends only on which items are used, one result per set is enough. Adding an item makes the number larger. So counting upwards, a set is finished before we use it.',
  why: 'Each item is in or out, so there are 2ⁿ sets. From each set we try to add each of the n items. That makes n · 2ⁿ steps. The table holds one number for each set.',
  steps: ['Decide what to store for a set of used items. In this code: how much the open group holds.', 'Give the empty set its start value.', 'Go through the sets as numbers (masks) from 0 to 2ⁿ − 1.', 'From each one, add every free item that fits, and update the larger set.', 'Read the answer at the mask with all bits 1.'],
  trap: 'Leaving out the brackets. In JavaScript, mask & 1 << i === 0 compares first, so it is never true. And 1 << n − 1 means 1 << (n − 1).',
  say: 'n is small and every item is used once, so I store one result per set. That is a million steps for n = 16, but too slow for n = 30.',
  vs: [['permutations', 'tries all n! orders. Here orders with the same items share one result'], ['subsets', 'lists all groups. Here each set keeps one result'], ['knapsack', 'keeps only a sum. That is enough when you fill a single group']] },
]);

add('Numbers and bits', [
{ id: 'euclid', n: 'Euclid’s algorithm (GCD)', lv: 1, t: 'O(log of the smaller number)', s: 'O(1)', own: OWN.gcd, ps: [1071, 149],
  one: 'Replace the pair by the smaller number and the rest of the division, until the rest is 0.',
  when: 'You need the greatest common divisor (GCD), the biggest number that divides both. For example, to shorten a fraction.',
  idea: 'a is some copies of b plus the rest. So a number that divides a and b also divides the rest, and one that divides b and the rest also divides a. The common divisors never change while the numbers shrink.',
  why: 'The rest of a / b is always less than half of a, when a is the bigger number. So the numbers halve at least every two rounds, and the number of rounds is O(log n). Only three numbers are stored.',
  steps: ['Divide a by b and keep the rest.', 'b becomes the new a, and the rest becomes the new b.', 'Repeat until b is 0.', 'Then a is the answer.'],
  trap: 'Writing a = b and then b = a % b. The old a is lost, so b is always 0: 48 and 18 give 18, not 6. Save the rest first.',
  say: 'The rest is less than half of a, so it takes only O(log n) rounds. The smallest common multiple is then a / gcd · b.',
  vs: [['sieve', 'finds prime numbers. For a GCD you need no primes at all']] },
{ id: 'sieve', n: 'Sieve of Eratosthenes', lv: 1, t: 'O(n log log n), almost O(n)', s: 'O(n)', num: 204, ps: [204],
  one: 'Each prime crosses out its multiples. What stays is prime.',
  when: 'You need all primes below n, or you test many numbers. For one number, try the divisors up to its square root.',
  idea: 'A number that is not prime has a prime factor that is not bigger than its square root. That prime crosses it out. A prime has no such factor, so nobody crosses it out.',
  why: 'The prime p crosses out about n / p numbers. The sum n/2 + n/3 + n/5 and so on, over the primes, is about n log log n: for ten million, below 3n. The memory is one mark for each number.',
  steps: ['Mark all numbers below n as prime.', 'Take the next number p, from 2 on, that is still marked.', 'Cross out its multiples, starting at p · p.', 'Stop when p · p reaches n. Count the marks from 2 on.'],
  trap: 'Starting the crossing at p. That crosses out the prime itself: below 30 you count 7 primes, not 10. Start at p · p.',
  say: 'Testing each number alone costs up to √n steps for each. The sieve does all of them together in almost linear time, for O(n) memory.',
  vs: [['euclid', 'finds the common divisor of two numbers, without any primes']] },
{ id: 'fast-power', n: 'Fast power (repeated squaring)', lv: 1, t: 'O(log n), n = the power', s: 'O(1)', num: 50, ps: [50],
  one: 'Square the base and halve the power.',
  when: 'You need x to a high power, or the rest of such a power divided by m, and n multiplications are too many.',
  idea: 'x¹³ is x⁸ · x⁴ · x¹, because 13 = 8 + 4 + 1. Every power can be written as such a sum. Squaring gives x¹, x², x⁴, x⁸ one after the other, and each time the halved power is odd, you need that one.',
  why: 'Each round halves the power, so there are about log n rounds: 30 for a power of a billion. A round makes at most two multiplications. Only the result, the base and the power are stored.',
  steps: ['The power is negative: use 1 / x and make the power positive.', 'Start with result 1.', 'Power is odd: multiply the result by the base.', 'Square the base and halve the power, rounded down.', 'Stop when the power is 0.'],
  trap: 'Forgetting negative powers. The loop never starts, so 2⁻² gives 1, not 0.25. Use 1 / x and −n before the loop.',
  say: 'The plain loop needs n multiplications. I square the base and halve the power, so a power of a billion needs only about 30 rounds.' },
{ id: 'xor', n: 'XOR trick', lv: 1, t: 'O(n)', s: 'O(1)', num: 136, ps: [136, 268, 137],
  one: 'Equal numbers cancel each other, so the single one stays.',
  when: 'Every number appears twice except one. Or one number from 0 to n is missing: XOR all indexes and all values.',
  idea: 'XOR flips the bits where the number has a 1. The same number a second time flips them back. The order does not matter, so every pair disappears, wherever its two numbers stand. Only the single number is left.',
  why: 'Each number is read once, and one XOR is one step. All numbers go into one variable, so nothing else is stored.',
  steps: ['Start with 0, because 0 XOR x is x.', 'XOR every number into it.', 'What is left is the single number.'],
  trap: 'Using it when the others appear three times. Three times 5 and one 7 gives 2, not 7. Then count each bit on its own.',
  say: 'A set also finds it in O(n) time, but it needs O(n) memory. XOR needs one variable, because pairs cancel.',
  vs: [['boyer-moore', 'finds the value that fills more than half of the list. Here all others come in pairs'], ['cyclic-sort', 'also finds a missing number, but it moves the values to their own index']] },
{ id: 'shuffle', n: 'Fisher–Yates shuffle', lv: 2, t: 'O(n)', s: 'O(1)', own: OWN.shuffle, ps: [380],
  one: 'From the end, swap each place with a random place that is still open.',
  when: 'You need a fair random order: every possible order must have the same chance. For example, cards or a playlist.',
  idea: 'The last place gets each of the n values with the same chance. The next place gets each of the n − 1 others with the same chance, and so on. So every order has the same chance: 1/n · 1/(n − 1) · … · 1.',
  why: 'Each place needs one random number and one swap, and a finished place is never touched again. The swaps happen inside the list, so no second list is needed.',
  steps: ['Start at the last place.', 'Pick a random index from 0 up to this place, this place included.', 'Swap the two values.', 'Go one place left and repeat.'],
  trap: 'Picking from all n places every time. Three values then have 27 equal ways for 6 orders. 27 / 6 is not whole, so some orders come more often.',
  say: 'Sorting with a random comparator is not fair, and it costs O(n log n). Fisher–Yates is fair and O(n).',
  vs: [['reservoir-sampling', 'picks a few items while they arrive. It does not need the whole list in memory']] },
{ id: 'reservoir-sampling', n: 'Reservoir sampling', lv: 2, t: 'O(n) for one pick', s: 'O(1)', num: 382, ps: [382],
  one: 'Keep one pick. Item number k takes over with the chance 1/k.',
  when: 'You choose fairly from a stream or a linked list, and you do not know how many items will come.',
  idea: 'Item k is picked with the chance 1/k. Before it, each older item was the pick with the chance 1/(k − 1). It stays with the chance (k − 1)/k, and the product is 1/k. So all are equal after every item.',
  why: 'Without the length you must look at every item once, with one random number for each. Only the pick and a counter are stored, however many items come.',
  steps: ['Start with no pick and a counter of 0.', 'A new item comes: add 1 to the counter, now k.', 'With the chance 1/k the new item becomes the pick. The first one always does.', 'At the end, return the pick.'],
  trap: 'Using the same chance for every item. With 1/2 each time, the last item wins half of all runs, however long the list is.',
  say: 'One pass, O(1) memory, and I need no length. For m picks I keep the first m, and item k replaces a random one with the chance m/k.',
  vs: [['shuffle', 'puts all values in a random order, so it needs all of them in memory']] },
]);

self.FAMOUS = FAMOUS;
// What the player plays on an algorithm's page.
self.famousAlgo = x => {
  const a = x.num ? DSA.playable(x.num) || XALG.find(y => y.lc === x.num) : x.anim ? XALG.find(y => y.id === x.anim) : x.own;
  return a && Object.assign({}, a, x.own ? { id: 'fa-' + x.id } : {}, { num: x.num, title: x.n, grp: x.g });
};
})();
