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
      done = end; s(10, `There was a swap, so go on. ${a[end]} was the biggest value of this pass and is in its final place, index ${end}.`, show(-1), [['end', end], ['swapped', true]], end > 1 ? { ask: { q: `The pass over the indexes 0 to ${end} is over. What do you know for sure now?`, right: 'the biggest value of the pass is at its end', wrong: ['the smallest value is at the front', 'the whole list is sorted'] } } : {});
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
      s(7, min === i ? `${m} is the smallest value left and stands at index ${i} already. It stays.` : `Swap ${m} from index ${min} with ${x} from index ${i}. ${m} is in its final place.`, show(i + 1, -1, -1), [['i', i], ['min', min]], { ask: { q: `All values from index ${i} on are read. The smallest is ${m} at index ${min}. What happens?`, right: min === i ? 'nothing moves, it is in place already' : `${m} and ${x} change places`, wrong: [min === i ? 'it moves to the end' : `${m} goes in front, all others move one step right`] } });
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
      let to = i; while (to > 0 && a[to - 1] > x) to--;
      const left = a.slice(0, i), ask = i < 2 || to === i ? null : { q: `The sorted part is ${left.join(', ')}. Now x is ${x}. Where does it land?`, right: to ? `at index ${to}, right after ${left[to - 1]}` : 'at index 0, in front of all', wrong: [to ? 'at index 0, in front of all' : `at index ${i - 1}, one step to the left`, `at index ${i}, where it is`] };
      while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; s(6, `${a[j]} is bigger than ${x}: copy it from index ${j} to index ${j + 1}. Index ${j} is now free.`, show(i + 1, j, 'out'), [['i', i], ['x', x], ['j', j]], ask && j === i - 1 ? { ask } : {}); j--; }
      a[j + 1] = x; s(9, `Put ${x} at index ${j + 1}. The first ${i + 1} values are sorted.`, show(i + 1, j + 1, 'sel'), [['i', i], ['x', x]]);
    }
    s(11, `Sorted: [${a.join(', ')}].`, show(n), [], { end: true }); F.res = a; return F;
  },
};

// ---------- quick sort ----------
// One split into smaller, equal and bigger values, for quick sort and quickselect. `say(kind, v, state)` records a frame.
const split3 = (a, lo, hi, p, say) => {
  let lt = lo, i = lo, gt = hi;
  while (i <= gt) {
    const v = a[i];
    if (v < p) { [a[i], a[lt]] = [a[lt], a[i]]; lt++; i++; say(0, v, { lt, i, gt }); }
    else if (v > p) { [a[i], a[gt]] = [a[gt], a[i]]; gt--; say(1, v, { lt, i, gt }); }
    else { i++; say(2, v, { lt, i, gt }); }
  }
  return [lt, gt];
};
const splitNote = (k, v, p, a, q) => (k === 0 ? `${v} is smaller than ${p}${q.i === q.lt ? `. It stands at index ${q.lt - 1} already, so it stays there` : `: swap it to index ${q.lt - 1}`}. Both lt and i move on.` : k === 1 ? `${v} is bigger than ${p}${q.i <= q.gt ? `: swap it to index ${q.gt + 1}` : `. It stands at index ${q.gt + 1} already, so it stays there`}. ${q.i <= q.gt ? `Now ${a[q.i]} is at index ${q.i}. It was not read yet, so i stays.` : 'No value is left to read.'}` : `${v} is equal to the pivot: leave it in the middle. Only i moves on.`);
const splitAsk = (k, v, p) => { const o = ['to the front, and i moves on', 'to the end, and i stays', 'nowhere, only i moves on']; return { q: `The pivot is ${p}. The next value is ${v}. Where does it go?`, right: o[k], wrong: o.filter((_, x) => x !== k) }; };
const splitCls = (lo, hi, q) => k => (k < lo || k > hi ? 'out' : k < q.lt ? 'sel' : k > q.gt ? 'r2' : k < q.i ? 'hit' : k === q.i ? 'on' : '');
const splitPtrs = (q, n) => [{ n: 'lt', i: q.lt, c: 'p1' }, { n: 'i', i: q.i, c: 'p2' }, { n: 'gt', i: q.gt, c: 'p3' }].filter(x => x.i >= 0 && x.i < n);
OWN.quick = {
  fn: 'quickSort',
  code: [
    'function quickSort(a, lo = 0, hi = a.length - 1) {',
    '  if (lo >= hi) return a;                  // 0 or 1 value',
    '  const pivot = a[lo + Math.floor(Math.random() * (hi - lo + 1))];',
    '  let lt = lo, i = lo, gt = hi;            // i reads, lt and gt are the borders',
    '  while (i <= gt) {',
    '    if (a[i] < pivot) swap(a, lt++, i++);',
    '    else if (a[i] > pivot) swap(a, i, gt--);   // the new a[i] is not read yet',
    '    else i++;',
    '  }',
    '  quickSort(a, lo, lt - 1);                // the smaller values',
    '  quickSort(a, gt + 1, hi);                // the bigger values',
    '  return a;',
    '}',
    'function swap(a, i, j) { [a[i], a[j]] = [a[j], a[i]]; }',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [5, 2, 8, 5, 1, 9, 5] }, { nums: [1, 2, 3, 4, 5] }, { nums: [4, 4, 4, 4] }],
  gen: () => ({ nums: R(2 + rnd(7), 1, 12) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [4, 4, 0, -2] }, [-2, 0, 4, 4]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length, fixed = new Set();
    const rest = (lo, hi) => [A('nums (green = final place)', a, { cls: k => (fixed.has(k) ? 'hit' : k >= lo && k <= hi ? 'on' : '') })];
    s(1, `Sort the whole list of ${n} value${n === 1 ? '' : 's'}. Each call puts all copies of one value, the pivot, in their final place.`, rest(0, -1), []);
    const go = (lo, hi) => {
      if (lo >= hi) { if (lo === hi) { fixed.add(lo); s(2, `Only ${a[lo]} is left in this part, so it is in its final place.`, rest(0, -1), [['lo', lo], ['hi', hi]]); } return; }
      const at = lo + (hi * 5 + lo + 1) % (hi - lo + 1), p = a[at];
      const show = q => [A('left of lt: smaller. From lt to i: equal. After gt: bigger', a, { cls: splitCls(lo, hi, q), ptrs: splitPtrs(q, n) })];
      s(4, `Sort the indexes ${lo} to ${hi}. The random pick is index ${at} this time, so the pivot is ${p}.`, show({ lt: lo, i: lo, gt: hi }), [['lo', lo], ['hi', hi], ['pivot', p]]);
      const [lt, gt] = split3(a, lo, hi, p, (k, v, q) => s([6, 7, 8][k], splitNote(k, v, p, a, q), show(q), [['pivot', p], ['lt', q.lt], ['i', q.i], ['gt', q.gt]], { ask: splitAsk(k, v, p) }));
      for (let k = lt; k <= gt; k++) fixed.add(k);
      s(10, `${lt === gt ? `The pivot ${p} is in its final place, index ${lt}` : `All ${gt - lt + 1} copies of ${p} are in their final places, index ${lt} to ${gt}`}. ${lt > lo ? `Next, sort the smaller values: ${a.slice(lo, lt).join(', ')}.` : 'No value is smaller, so the left call has nothing to do.'}`, rest(lo, lt - 1), [['lt', lt], ['gt', gt]]);
      go(lo, lt - 1);
      if (gt < hi) s(11, `Now sort the values bigger than ${p}: ${a.slice(gt + 1, hi + 1).join(', ')}.`, rest(gt + 1, hi), [['lo', gt + 1], ['hi', hi]]);
      go(gt + 1, hi);
    };
    go(0, n - 1);
    s(12, `Sorted: [${a.join(', ')}].`, [A('nums', a, { cls: () => 'hit' })], [], { end: true }); F.res = a; return F;
  },
};

OWN.mergeSort = {
  fn: 'mergeSort',
  code: [
    'function mergeSort(a) {',
    '  if (a.length < 2) return a;              // one value is sorted',
    '  const mid = a.length >> 1;',
    '  return merge(mergeSort(a.slice(0, mid)), mergeSort(a.slice(mid)));',
    '}',
    'function merge(L, R) {                     // two sorted lists into one',
    '  const out = [];',
    '  let i = 0, j = 0;',
    '  while (i < L.length && j < R.length) {',
    '    if (L[i] <= R[j]) out.push(L[i++]);    // equal: the left one first',
    '    else out.push(R[j++]);',
    '  }',
    '  while (i < L.length) out.push(L[i++]);   // the rest is sorted already',
    '  while (j < R.length) out.push(R[j++]);',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [6, 3, 9, 2, 6, 5] }, { nums: [1, 2, 3, 4] }, { nums: [8, 4] }],
  gen: () => ({ nums: R(2 + rnd(6), 1, 20) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [4, 4, 0, -2, 4] }, [-2, 0, 4, 4, 4]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length, T = x => `[${x.join(', ')}]`; let leaf = false;
    const list = (lo, hi, c) => [A('the list (coloured = the part of this call)', a, { cls: k => (k >= lo && k < hi ? c : '') })];
    const go = (lo, hi) => {
      const part = a.slice(lo, hi); if (part.length < 2) { if (!leaf && n > 1) { leaf = true; s(2, `${T(part)} is one value, so it is sorted. This call returns at once.`, list(lo, hi, 'hit'), [['a', T(part)]]); } return part; }
      const m = part.length >> 1, l = part.slice(0, m), r = part.slice(m);
      s(3, `Split ${T(part)} into ${T(l)} and ${T(r)}. Sort each half first, then merge them.`, list(lo, hi, 'sel'), [['a', T(part)], ['mid', m]]);
      const Lf = go(lo, lo + m), Rt = go(lo + m, hi), out = [], top = hi - lo === n; let i = 0, j = 0;
      const show = () => [A('L, the sorted left half', Lf, { cls: x => (x < i ? 'pre' : x === i ? 'on' : ''), ptrs: i < Lf.length ? [{ n: 'i', i, c: 'p1' }] : [] }), A('R, the sorted right half', Rt, { cls: x => (x < j ? 'pre' : x === j ? 'on' : ''), ptrs: j < Rt.length ? [{ n: 'j', i: j, c: 'p2' }] : [] }), A('out', out, { cls: () => 'hit' })];
      while (i < Lf.length && j < Rt.length) {
        const x = Lf[i], y = Rt[j], left = x <= y;
        const ask = { q: `Merge ${T(Lf)} and ${T(Rt)}. The fronts are ${x} and ${y}. Which one goes out next?`, right: x === y ? `the ${x} of the left half` : `${left ? x : y}, the smaller front`, wrong: x === y ? [`the ${x} of the right half`, 'it makes no difference'] : [`${left ? y : x}, the bigger front`] };
        out.push(left ? x : y); if (left) i++; else j++;
        s(left ? 10 : 11, x === y ? `Both fronts are ${x}. Take the left one, so equal items keep their order. That makes the sort stable.` : `Merge ${T(Lf)} and ${T(Rt)}: ${left ? x : y} is smaller than ${left ? y : x}. Nothing behind the fronts is smaller, so ${left ? x : y} goes out.`, show(), [['i', i], ['j', j]], top ? { ask } : {});
      }
      const useL = i < Lf.length, rest = useL ? Lf.slice(i) : Rt.slice(j); out.push(...rest); i = Lf.length; j = Rt.length;
      s(useL ? 13 : 14, `The ${useL ? 'right' : 'left'} half is used up. Copy the rest of the other half: ${rest.join(', ')}. The merged part is ${T(out)}.`, show(), [['out', T(out)]]);
      out.forEach((v, k) => { a[lo + k] = v; }); return out;
    };
    s(1, n > 1 ? `Sort ${T(a)}: cut it in half, sort each half the same way, then merge the two sorted halves.` : 'With fewer than two values the list is sorted already.', list(0, n, 'sel'), []);
    const res = go(0, n);
    if (n > 3) F[2].ask = { q: `Both halves of ${T(d.nums)} must be sorted. What does the code do first?`, right: 'it sorts the whole left half', wrong: ['it merges the two halves', 'it sorts both halves in turns'] };
    s(n > 1 ? 4 : 2, `Sorted: ${T(res)}.`, list(0, n, 'hit'), [], { end: true }); F.res = res; return F;
  },
};

OWN.select = {
  fn: 'kthLargest',
  code: [
    'function kthLargest(a, k) {',
    '  const want = a.length - k;               // its index in sorted order',
    '  let lo = 0, hi = a.length - 1;',
    '  while (true) {',
    '    const pivot = a[lo + Math.floor(Math.random() * (hi - lo + 1))];',
    '    let lt = lo, i = lo, gt = hi;          // the split of quick sort',
    '    while (i <= gt) {',
    '      if (a[i] < pivot) swap(a, lt++, i++);',
    '      else if (a[i] > pivot) swap(a, i, gt--);',
    '      else i++;',
    '    }',
    '    if (want < lt) hi = lt - 1;            // it is one of the smaller values',
    '    else if (want > gt) lo = gt + 1;       // it is one of the bigger values',
    '    else return pivot;                     // lt to gt all hold the pivot',
    '  }',
    '}',
    'function swap(a, i, j) { [a[i], a[j]] = [a[j], a[i]]; }',
  ],
  call: (f, d) => f(d.nums, d.k), presets: [{ nums: [9, 4, 15, 7, 15, 21, 12], k: 2 }, { nums: [6, 1, 8, 3], k: 4 }, { nums: [5, 5, 5, 5], k: 3 }],
  gen: () => { const nums = R(2 + rnd(7), 1, 15); return { nums, k: 1 + rnd(nums.length) }; }, tests: [[{ nums: [7], k: 1 }, 7], [{ nums: [2, 9], k: 2 }, 2], [{ nums: [3, -1, 3, 0], k: 2 }, 3]],
  brute: d => d.nums.slice().sort((x, y) => y - x)[d.k - 1],
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length, want = n - d.k; let lo = 0, hi = n - 1;
    const part = () => [A('nums (grey = ruled out)', a, { cls: k => (k < lo || k > hi ? 'out' : ''), ptrs: [{ n: 'want', i: want, c: 'p1' }] })];
    s(2, `In sorted order the answer for k = ${d.k} stands at index ${n} − ${d.k} = ${want}. Find the value that belongs there.`, part(), [['want', want]]);
    for (;;) {
      const at = lo + (hi + lo * 2 + 1) % (hi - lo + 1), p = a[at];
      const show = q => [A('left of lt: smaller. From lt to i: equal. After gt: bigger', a, { cls: splitCls(lo, hi, q), ptrs: splitPtrs(q, n) })];
      s(6, `Look at the indexes ${lo} to ${hi}. The random pick is index ${at} this time, so the pivot is ${p}.`, show({ lt: lo, i: lo, gt: hi }), [['lo', lo], ['hi', hi], ['pivot', p]]);
      const [lt, gt] = split3(a, lo, hi, p, (k, v, q) => s([8, 9, 10][k], splitNote(k, v, p, a, q), show(q), [['pivot', p], ['lt', q.lt], ['i', q.i], ['gt', q.gt]]));
      const o = ['go on with the smaller values only', 'go on with the bigger values only', 'return the pivot'], r = want < lt ? 0 : want > gt ? 1 : 2;
      const ask = { q: `The pivot ${p} fills ${lt === gt ? `index ${lt}` : `the indexes ${lt} to ${gt}`}. You want index ${want}. What now?`, right: o[r], wrong: o.filter((_, x) => x !== r) }, vars = [['want', want], ['lt', lt], ['gt', gt]];
      if (r === 2) { s(14, `Index ${want} holds the pivot ${p}, so ${p} is the answer. The other values never had to be sorted.`, [A('nums', a, { cls: k => (k >= lt && k <= gt ? 'hit' : 'out'), ptrs: [{ n: 'want', i: want, c: 'p1' }] })], vars, { ask, end: true }); F.res = p; return F; }
      if (r) lo = gt + 1; else hi = lt - 1;
      s(r ? 13 : 12, `Index ${want} is ${r ? `right of ${gt}` : `left of ${lt}`}, so the answer is ${r ? 'bigger' : 'smaller'} than ${p}. Keep only the indexes ${lo} to ${hi}.`, part(), [['lo', lo], ['hi', hi], ['want', want]], { ask });
    }
  },
};

OWN.binary = {
  fn: 'binarySearch',
  code: [
    'function binarySearch(a, x) {',
    '  let lo = 0, hi = a.length - 1;           // x can only be at lo to hi',
    '  while (lo <= hi) {                       // at least one place is left',
    '    const mid = Math.floor((lo + hi) / 2);  // >> 1 fails when lo + hi reaches 2^31',
    '    if (a[mid] === x) return mid;',
    '    if (a[mid] < x) lo = mid + 1;          // mid and all left of it: too small',
    '    else hi = mid - 1;                     // mid and all right of it: too big',
    '  }',
    '  return -1;',
    '}',
  ],
  call: (f, d) => f(d.a, d.x), presets: [{ a: [3, 8, 12, 17, 21, 29, 34, 40, 55], x: 29 }, { a: [3, 8, 12, 17, 21], x: 10 }, { a: [7], x: 7 }],
  gen: () => ({ a: [...new Set(R(2 + rnd(8), 1, 20))].sort((p, q) => p - q), x: R(1, 0, 21)[0] }),
  tests: [[{ a: [], x: 4 }, -1], [{ a: [4, 7], x: 7 }, 1], [{ a: [-3, 0, 5], x: -3 }, 0], [{ a: [1, 3], x: 2 }, -1]],
  brute: d => d.a.indexOf(d.x),
  run(d) {
    const a = d.a, x = d.x, F = [], s = rec(F), n = a.length; let lo = 0, hi = n - 1;
    const show = (mid, c) => [A('a, sorted (grey = ruled out)', a, { cls: i => (i === mid ? c || 'on' : i < lo || i > hi ? 'out' : ''), ptrs: [['lo', lo, 'p1'], ['hi', hi, 'p2'], ['mid', mid, 'p3']].filter(p => p[1] >= 0 && p[1] < n).map(([k, i, z]) => ({ n: k, i, c: z })) })];
    s(2, n ? `Look for ${x} in ${n} sorted value${n === 1 ? '' : 's'}. If it is in the list, it is at an index from ${lo} to ${hi}.` : 'The list is empty: lo is 0 and hi is −1.', show(), [['x', x], ['lo', lo], ['hi', hi]]);
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, v = a[mid], k = v === x ? 0 : v < x ? 1 : 2;
      s(4, `${lo === hi ? `One place is left, index ${mid}` : `The middle of ${lo} and ${hi} is ${mid}`}. The value there is ${v}.`, show(mid), [['x', x], ['lo', lo], ['hi', hi], ['mid', mid]]);
      const o = ['return the index, it is found', 'drop the middle and all on its left', 'drop the middle and all on its right'], ask = { q: `You look for ${x}. The middle value is ${v}. What now?`, right: o[k], wrong: o.filter((_, i) => i !== k) };
      if (!k) { s(5, `${v} is the value you look for. Return its index ${mid}.`, show(mid, 'hit'), [['answer', mid]], { ask, end: true }); F.res = mid; return F; }
      if (k === 1) lo = mid + 1; else hi = mid - 1;
      s(k === 1 ? 6 : 7, k === 1 ? `${v} is smaller than ${x}. The list is sorted, so index ${mid} and everything on its left is too small: lo = ${lo}.` : `${v} is bigger than ${x}. The list is sorted, so index ${mid} and everything on its right is too big: hi = ${hi}.`, show(), [['x', x], ['lo', lo], ['hi', hi]], { ask });
    }
    s(9, `lo is ${lo} and hi is ${String(hi).replace('-', '−')}: no place is left. ${x} is not in the list, so return −1.`, show(), [['answer', -1]], { end: true }); F.res = -1; return F;
  },
};

OWN.lower = {
  fn: 'lowerBound',
  code: [
    'function lowerBound(a, x) {',
    '  let lo = 0, hi = a.length;               // the answer can be a.length, too',
    '  while (lo < hi) {',
    '    const mid = Math.floor((lo + hi) / 2);  // >> 1 fails when lo + hi reaches 2^31',
    '    if (a[mid] >= x) hi = mid;             // it fits: keep it, look further left',
    '    else lo = mid + 1;                     // mid and all left of it: too small',
    '  }',
    '  return lo;                               // the first index with a value >= x',
    '}',
  ],
  call: (f, d) => f(d.a, d.x), presets: [{ a: [2, 4, 4, 4, 7, 9, 9, 12], x: 4 }, { a: [2, 4, 6, 8], x: 9 }, { a: [1, 5, 8, 11], x: 6 }],
  gen: () => ({ a: R(1 + rnd(8), 1, 12).sort((p, q) => p - q), x: R(1, 0, 13)[0] }),
  tests: [[{ a: [], x: 4 }, 0], [{ a: [2, 4, 6], x: 9 }, 3], [{ a: [5, 5, 5], x: 5 }, 0], [{ a: [1, 3], x: 2 }, 1]],
  brute: d => d.a.filter(v => v < d.x).length,
  run(d) {
    const a = d.a, x = d.x, F = [], s = rec(F), n = a.length; let lo = 0, hi = n;
    const show = mid => [A('a, sorted (grey = too small, violet = fits)', a.concat('end'), { cls: i => (i === mid ? 'on' : i < lo ? 'out' : i >= hi ? 'sel' : ''), ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }, ...(mid === undefined ? [] : [{ n: 'mid', i: mid, c: 'p3' }])] })];
    s(2, `Find the first index with a value ≥ ${x}. If there is none, the answer is ${n}, the place after the end. So hi starts there.`, show(), [['x', x], ['lo', lo], ['hi', hi]]);
    while (lo < hi) {
      const mid = (lo + hi) >> 1, v = a[mid], o = [`keep it, and look further left`, `drop it and all on its left`];
      s(4, `The middle of ${lo} and ${hi} is ${mid}. The value there is ${v}.`, show(mid), [['x', x], ['lo', lo], ['hi', hi], ['mid', mid]]);
      const ask = { q: `You want the first value ≥ ${x}. a[${mid}] is ${v}. What now?`, right: v === x ? 'go on: an earlier copy may exist' : v > x ? o[0] : o[1], wrong: v === x ? [`stop: ${x} is found`, o[1]] : v > x ? [o[1]] : [o[0]] };
      if (v >= x) { hi = mid; s(5, v === x ? `${v} is found, but an earlier copy may exist. Keep index ${mid} as the best so far: hi = ${hi}. Go on to the left.` : `${v} ≥ ${x}: index ${mid} fits, but an earlier one may fit too. Keep it: hi = ${hi}.`, show(), [['x', x], ['lo', lo], ['hi', hi]], { ask }); }
      else { lo = mid + 1; s(6, `${v} < ${x}: index ${mid} and everything on its left is too small. lo = ${lo}.`, show(), [['x', x], ['lo', lo], ['hi', hi]], { ask }); }
    }
    s(8, `lo and hi meet at ${lo}. ${lo === n ? `Every value is smaller than ${x}, so its place is after the end` : a[lo] === x ? `Everything left of it is smaller than ${x}, so this is the first ${x}` : `${x} is not in the list. ${a[lo]} is the first bigger value, so ${x} would be inserted here`}.`, show(), [['answer', lo]], { end: true }); F.res = lo; return F;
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
      if (big === i) { s(16, `${a[i]} is not smaller than its child${r < size ? 'ren' : ''} ${kids}. It stays.`, show([i]), [['i', i], ['size', size]], { ask: { q: `${a[i]} has the child${r < size ? 'ren' : ''} ${kids}. What happens?`, right: 'it stays, no child is bigger', wrong: [`it changes places with ${a[l]}`, ...(r < size && a[l] !== a[r] ? [`it changes places with ${a[r]}`] : [])] } }); return; }
      const ask = { q: `${a[i]} has the child${r < size ? 'ren' : ''} ${kids}. What happens?`, right: `it changes places with ${a[big]}`, wrong: ['it stays', ...(r < size && a[l] !== a[r] ? [`it changes places with ${a[big === l ? r : l]}`] : [])] };
      [a[i], a[big]] = [a[big], a[i]]; s(17, `${a[i]} is the biggest of the three, so it moves up and ${a[big]} sinks to index ${big}.`.replace('of the three', r < size ? 'of the three' : 'of the two').replace('biggest of the two', 'bigger of the two'), show([i, big]), [['i', i], ['big', big], ['size', size]], { ask }); i = big;
    } };
    s(2, n ? 'Read the array as a tree: the children of index i are at 2i + 1 and 2i + 2. No extra memory is needed.' : 'The list is empty, so there is nothing to sort.', show([]), [['n', n]]);
    for (let i = (n >> 1) - 1; i >= 0; i--) { s(3, `Heapify: let ${a[i]} at index ${i} sink. The parts below it are heaps already.`, show([i]), [['i', i], ['size', size]]); sink(i); }
    for (let end = n - 1; end > 0; end--) { [a[0], a[end]] = [a[end], a[0]]; size = end; s(5, `The top ${a[end]} is the biggest value left. Swap it to index ${end} and take it out of the heap.`, show([0]), [['end', end], ['size', size]], n > 2 ? { ask: { q: `The heap has ${end + 1} values and ${a[end]} is at the top. Where does ${a[end]} go?`, right: `to index ${end}, its final place`, wrong: ['it stays at the top', 'to index 1'].filter(t => end > 1 || t !== 'to index 1') } } : {}); sink(0); }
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
  call: (f, d) => f(d.text, d.word), presets: [{ text: 'aabaaaab', word: 'aaab' }, { text: 'ababac', word: 'abac' }, { text: 'abcabd', word: 'abe' }],
  gen: () => ({ text: letters(3 + rnd(8), 'aab'), word: letters(1 + rnd(4), 'aab') }), tests: [[{ text: '', word: 'a' }, -1], [{ text: 'abc', word: 'abc' }, 0], [{ text: 'aabaabaaf', word: 'aabaaf' }, 3]],
  brute: firstAt,
  run(d) {
    const { text, word } = d, m = word.length, fall = Array(m).fill(0), F = [], s = rec(F), W = k => `${k} letter${k === 1 ? '' : 's'}`;
    const table = (i, k, done, c) => G(`word and fall (violet = ${k} matched)`, [[...word].map((v, x) => ({ v, c: x === i ? c || 'on' : x < k ? 'sel' : '' })), fall.map((v, x) => ({ v: x < done ? v : '', c: x === i ? 'on' : '' }))], { rh: ['word', 'fall'] });
    s(2, `First a table for "${word}". fall[i] says: of the letters up to index i, how many at the end are also a start of the word? One letter alone: 0.`, [table(0, 0, 1)], [['m', m]]);
    for (let i = 1, k = 0; i < m; i++) {
      while (k > 0 && word[i] !== word[k]) { const was = k; k = fall[k - 1]; s(4, `"${word[i]}" does not follow the start "${word.slice(0, was)}", because "${word[was]}" does. The next shorter start is fall[${was - 1}] = ${k}${k ? '. Try again there' : '. Nothing is left'}.`, [table(i, k, i, 'bad')], [['i', i], ['k', k]], { ask: { q: `Table, index ${i}: ${W(was)} matched, but "${word[i]}" is not "${word[was]}". Which shorter start do we try?`, right: `fall[${was - 1}], so k = ${k}`, wrong: [`fall[${i}], the place we fill now`, `none, we go on to index ${i + 1}`] } }); }
      const hit = word[i] === word[k]; if (hit) k++;
      fall[i] = k; const part = word.slice(0, i + 1);
      s(6, k ? `"${part}" ends with "${word.slice(0, k)}", and the word starts with it too. So fall[${i}] = ${k}.` : `No shorter start of the word ends at index ${i}. So fall[${i}] = 0.`, [table(i, k, i + 1)], [['i', i], ['k', k]], hit ? { ask: { q: `Look at "${part}". How many letters at its end are also its start, but not all of it?`, right: `${k}: "${word.slice(0, k)}"`, wrong: [`${i + 1}: "${part}"`, '0: there is no such part'] } } : {});
    }
    const show = (i, k, c) => [A('text', [...text], { cls: x => (x === i ? c || 'on' : x < i && x >= i - k ? 'sel' : ''), ptrs: [{ n: 'i', i, c: 'p1' }] }), table(-1, k, m)];
    for (let i = 0, k = 0; i < text.length; i++) {
      while (k > 0 && text[i] !== word[k]) { const was = k; k = fall[k - 1]; s(9, `${W(was)} matched, but "${text[i]}" is not "${word[was]}". fall[${was - 1}] = ${k}: ${k ? `the end "${word.slice(0, k)}" is a start of the word, so keep ${k}` : 'no part of them can be a new start, so keep 0'}. i does not go back.`, show(i, k, 'bad'), [['i', i], ['k', k]], { ask: { q: `Text: "${word.slice(0, was)}" matched, then "${text[i]}" does not fit. What do we do?`, right: `keep ${W(k)}, stay at index ${i}`, wrong: [`keep 0 letters, go back to index ${i - was + 1}`, `keep ${W(was)}, go on to index ${i + 1}`] } }); }
      const hit = text[i] === word[k]; if (hit) k++;
      s(10, hit ? `"${text[i]}" fits: ${k} of ${W(m)} match now.` : `"${text[i]}" is not the first letter "${word[0]}" either. Go to the next letter.`, show(i, hit ? k - 1 : 0, hit ? 'hit' : 'out'), [['i', i], ['k', k]]);
      if (k === m) { const at = i - k + 1; s(11, `${m === 1 ? 'The letter matches' : `All ${m} letters match`}. The word starts at index ${i} − ${k} + 1 = ${at}.`, [A('text', [...text], { cls: x => (x >= at && x <= i ? 'hit' : '') })], [['answer', at]], { end: true }); F.res = at; return F; }
    }
    s(13, `The text has ended, and "${word}" was not found. Return −1.`, [A('text', [...text], { cls: () => 'out' })], [['answer', -1]], { end: true }); F.res = -1; return F;
  },
};

// ---------- Rabin–Karp ----------
OWN.rabin = {
  fn: 'rabinKarp',
  code: [
    '// M is a big prime. M * B stays below 2 ** 53, so JavaScript numbers are exact.',
    'function rabinKarp(text, word, B = 1000003, M = 1000000007) {',
    '  const m = word.length;',
    '  if (m > text.length) return -1;',
    '  let want = 0, have = 0, top = 1;',
    '  for (let i = 0; i < m; i++) {',
    '    want = (want * B + word.charCodeAt(i)) % M;',
    '    have = (have * B + text.charCodeAt(i)) % M;',
    '    if (i > 0) top = (top * B) % M;        // the weight of the first letter',
    '  }',
    '  for (let i = 0; ; i++) {',
    '    if (have === want && text.startsWith(word, i)) return i;',
    '    if (i + m >= text.length) return -1;',
    '    have = (have + M - (text.charCodeAt(i) * top) % M) % M;   // letter out; + M: never < 0',
    '    have = (have * B + text.charCodeAt(i + m)) % M;           // next letter in',
    '  }',
    '}',
  ],
  call: (f, d) => f(d.text, d.word, d.B, d.M), presets: [{ text: 'cupcan', word: 'can', B: 10, M: 101 }, { text: 'abcd', word: 'bd' }, { text: '5 € + 2 €', word: '2 €', B: 10, M: 101 }],
  gen: () => Object.assign({ text: letters(3 + rnd(8), 'abc'), word: letters(1 + rnd(3), 'abc') }, pick([{}, { B: 10, M: 101 }, { B: 7, M: 13 }])), tests: [[{ text: '', word: 'a' }, -1], [{ text: 'abc', word: 'abc' }, 0], [{ text: 'Is it É?', word: 'É?' }, 6], [{ text: 'zzzzy', word: 'zzy' }, 2]],
  brute: firstAt,
  run(d) {
    const { text, word, B = 1000003, M = 1000000007 } = d, m = word.length, n = text.length, F = [], s = rec(F), code = (t, i) => t.charCodeAt(i);
    if (m > n) { s(4, 'The word is longer than the text, so it cannot be inside. Return −1.', [A('text', [...text]), A('word', [...word])], [['answer', -1]], { end: true }); F.res = -1; return F; }
    let want = 0, have = 0, top = 1;
    const show = (i, c) => [A('text (violet = the window)', [...text], { cls: x => (x >= i && x < i + m ? c || 'sel' : '') }), A('word', [...word])];
    s(5, `Turn every window of ${m} letter${m === 1 ? '' : 's'} into one number and compare numbers.${d.M ? ` To keep them short, this run uses B = ${B} and M = ${M}.` : ''}`, show(0), [['m', m]]);
    for (let i = 0; i < m; i++) { const old = want; want = (want * B + code(word, i)) % M; have = (have * B + code(text, i)) % M; if (i > 0) top = (top * B) % M; s(8, `"${word[i]}" has the code ${code(word, i)}. Word: ${old} × ${B} + ${code(word, i)}, and the remainder by ${M} is ${want}. The first window takes "${text[i]}" in the same way: ${have}.`, show(0), [['want', want], ['have', have]]); }
    for (let i = 0; ; i++) {
      const same = have === want, real = same && text.startsWith(word, i), ask = { q: `The word has the number ${want}, this window has ${have}. What do you know?`, right: same ? 'they may be equal: compare the letters' : 'they are different for sure', wrong: [same ? 'they are different for sure' : 'they may be equal: compare the letters', 'they are equal for sure'] };
      if (real) { s(12, `Both numbers are ${want}, and the letters are the same too. The word starts at index ${i}.`, show(i, 'hit'), [['want', want], ['have', have]], { ask, end: true }); F.res = i; return F; }
      s(12, same ? `Both numbers are ${want}, but "${text.slice(i, i + m)}" is not "${word}": two texts can share a number. Only the look at the letters shows it. Go on.` : `"${text.slice(i, i + m)}" has ${have}, not ${want}. Different numbers mean different letters, so this window is out.`, show(i, same ? 'bad' : 'out'), [['i', i], ['want', want], ['have', have]], { ask });
      if (i + m >= n) { s(13, 'There is no further window. Return −1.', show(n, 'out'), [['answer', -1]], { end: true }); F.res = -1; return F; }
      have = (have + M - (code(text, i) * top) % M) % M; have = (have * B + code(text, i + m)) % M;
      s(15, `Slide: take "${text[i]}" out, multiply by ${B}, add the code of "${text[i + m]}", keep the remainder by ${M}. The new number is ${have}. This costs the same for any window length.`, show(i + 1), [['i', i + 1], ['want', want], ['have', have]], m > 1 ? { ask: { q: `The window slides by one place. How do we get its new number?`, right: 'take one letter out, add one letter', wrong: ['read all letters of the window again', 'add the new letter only'] } } : {});
    }
  },
};

// The call that runs now, as one chip: a table of all calls is wider than a phone.
const nowCall = (d, q) => L('the call that runs now', [q < 0 ? 'the constructor' : q >= d.ops.length ? 'all calls are done' : `${q + 1} of ${d.ops.length}: ${d.ops[q][0]}(${d.ops[q].slice(1).join(', ')})`]);

// ---------- segment tree ----------
const show8 = v => (v === Infinity ? '∞' : v);
OWN.segment = {
  fn: 'SegmentTree',
  code: [
    'class SegmentTree {                          // the smallest value of any range',
    '  constructor(nums) {',
    '    this.n = nums.length;',
    '    this.t = Array(4 * this.n).fill(Infinity);',
    '    if (this.n) this.build(nums, 1, 0, this.n - 1);',
    '  }',
    '  build(nums, node, lo, hi) {                // the node covers lo to hi',
    '    if (lo === hi) { this.t[node] = nums[lo]; return; }',
    '    const mid = (lo + hi) >> 1;',
    '    this.build(nums, 2 * node, lo, mid);',
    '    this.build(nums, 2 * node + 1, mid + 1, hi);',
    '    this.t[node] = Math.min(this.t[2 * node], this.t[2 * node + 1]);',
    '  }',
    '  update(i, value, node = 1, lo = 0, hi = this.n - 1) {',
    '    if (lo === hi) { this.t[node] = value; return; }',
    '    const mid = (lo + hi) >> 1;',
    '    if (i <= mid) this.update(i, value, 2 * node, lo, mid);',
    '    else this.update(i, value, 2 * node + 1, mid + 1, hi);',
    '    this.t[node] = Math.min(this.t[2 * node], this.t[2 * node + 1]);',
    '  }',
    '  query(l, r, node = 1, lo = 0, hi = this.n - 1) {',
    '    if (r < lo || hi < l) return Infinity;   // nothing of the range is here',
    '    if (l <= lo && hi <= r) return this.t[node];',
    '    const mid = (lo + hi) >> 1;',
    '    return Math.min(this.query(l, r, 2 * node, lo, mid),',
    '                    this.query(l, r, 2 * node + 1, mid + 1, hi));',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [{ init: [[5, 2, 7, 4]], ops: [['query', 0, 2], ['update', 1, 9], ['query', 0, 2]] }, { init: [[3, 8, 6]], ops: [['query', 1, 2], ['update', 2, 1], ['query', 0, 2]] }, { init: [[4]], ops: [['query', 0, 0], ['update', 0, 6], ['query', 0, 0]] }],
  gen: () => { const n = 1 + rnd(6); return { init: [R(n, 1, 20)], ops: Array.from({ length: 3 }, () => { if (Math.random() < 0.4) return ['update', rnd(n), 1 + rnd(20)]; const l = rnd(n); return ['query', l, l + rnd(n - l)]; }) }; },
  tests: [[{ init: [[2]], ops: [['query', 0, 0]] }, [2]], [{ init: [[3, 1, 2]], ops: [['query', 0, 2], ['update', 1, 5], ['query', 0, 2]] }, [1, null, 2]], [{ init: [[4, 4, 0, 9]], ops: [['query', 0, 1], ['query', 3, 3]] }, [4, 9]], [{ init: [[-5, 3, -7, 8, 1]], ops: [['query', 0, 1], ['query', 2, 4], ['query', 3, 4]] }, [-5, -7, 1]]],
  brute: d => { const a = d.init[0].slice(); return d.ops.map(([k, x, y]) => { if (k === 'update') { a[x] = y; return null; } return a.slice(x, y + 1).sort((p, q) => p - q)[0]; }); },
  run(d) {
    const a = d.init[0].slice(), n = a.length, F = [], s = rec(F), out = [], nodes = [], asked = new Set(); let q = -1;
    const make = (lo, hi, dep) => { const id = nodes.length, mid = (lo + hi) >> 1; nodes.push({ lo, hi, y: dep, l: -1, r: -1, v: '' }); if (lo < hi) { nodes[id].l = make(lo, mid, dep + 1); nodes[id].r = make(mid + 1, hi, dep + 1); } nodes[id].x = lo + hi; return id; };
    make(0, n - 1, 0);
    const span = x => (x.lo === x.hi ? `index ${x.lo}` : `${x.lo} to ${x.hi}`), part = x => (x.lo === x.hi ? 'The leaf of ' : 'The part ') + span(x), once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask }));
    const show = (cls, lo = 0, hi = -1) => [nowCall(d, q), TR('each node: the smallest value of its part', { nodes, root: 0 }, i => cls[i] || '', i => (nodes[i].lo === nodes[i].hi ? `[${nodes[i].lo}]` : `[${nodes[i].lo}–${nodes[i].hi}]`)), A('nums', a, { cls: i => (i >= lo && i <= hi ? 'sel' : '') })];
    s(4, `The tree is still empty. The root stands for index 0 to ${n - 1}, and each child for one half of its parent.`, show({}), [['n', n]]);
    const build = id => { const x = nodes[id]; if (x.l < 0) { x.v = a[x.lo]; if (id === 0) s(8, `There is one value, so the root is also the only leaf: ${x.v}.`, show({ 0: 'on' }, 0, 0)); return; }
      build(x.l); build(x.r); const l = nodes[x.l], r = nodes[x.r], leaf = [l, r].filter(c => c.l < 0).length; x.v = Math.min(l.v, r.v);
      s(12, `Build ${span(x)}: ${leaf === 2 ? `the leaves take ${l.v} and ${r.v} from nums.` : 'both halves are ready.'} The smaller of ${l.v} and ${r.v} is ${x.v}.`, show({ [id]: 'on', [x.l]: 'sel', [x.r]: 'sel' }, x.lo, x.hi), [['lo', x.lo], ['hi', x.hi]]); };
    build(0);
    d.ops.forEach(([k, x, y], i) => {
      q = i;
      if (k === 'update') {
        a[x] = y; const cls = {}, up = id => { const p = nodes[id];
          if (p.l < 0) { p.v = y; cls[id] = 'on'; s(15, `update(${x}, ${y}): go down to the leaf of index ${x} and write ${y}.`, show({ ...cls }, x, x), [['i', x], ['value', y]], n > 1 ? once('up', { q: `nums[${x}] becomes ${y}. Which nodes can change?`, right: 'its leaf and the nodes above it', wrong: ['only its leaf', 'every node of the tree'] }) : {}); return; }
          up(x <= nodes[p.l].hi ? p.l : p.r); const was = p.v; p.v = Math.min(nodes[p.l].v, nodes[p.r].v); cls[id] = 'on';
          s(19, `Back up: ${span(p)} is now the smaller of ${nodes[p.l].v} and ${nodes[p.r].v}, so ${p.v}${was === p.v ? ' as before' : ''}.`, show({ ...cls }, x, x), [['i', x], ['value', y]]); };
        up(0); out.push(null); return;
      }
      const cls = {}, used = [], ask = id => { const p = nodes[id];
        if (y < p.lo || p.hi < x) { cls[id] = 'out'; s(22, `${part(p)} has nothing of ${x} to ${y}. It answers ∞, which never wins a minimum.`, show({ ...cls }, x, y), [['l', x], ['r', y]], once('none', { q: `This node covers ${span(p)}, and the question is ${x} to ${y}. What must it answer, so that it does no harm?`, right: '∞, it never wins a minimum', wrong: ['0', 'its own value'] })); return Infinity; }
        if (x <= p.lo && p.hi <= y) { cls[id] = 'hit'; used.push(p.v); s(23, `${part(p)} is completely inside ${x} to ${y}. Take its ${p.v} and do not go deeper.`, show({ ...cls }, x, y), [['l', x], ['r', y]], once('full', { q: `The question is ${x} to ${y}. This node covers ${span(p)}. What now?`, right: 'use its value and stop here', wrong: ['go down to its children', 'skip it'] })); return p.v; }
        cls[id] = 'on'; s(24, `${part(p)} is only partly inside ${x} to ${y}. Ask both children.`, show({ ...cls }, x, y), [['l', x], ['r', y]]); return Math.min(ask(p.l), ask(p.r)); };
      const v = ask(0); out.push(v); s(used.length > 1 ? 26 : 23, `query(${x}, ${y}) = ${v}${used.length > 1 ? `, the smallest of ${used.join(', ')}` : ''}.`, show({ ...cls }, x, y), [['answer', v]]);
    });
    q = d.ops.length;
    s(F[F.length - 1].line, `All calls are done. The queries returned ${out.filter(v => v !== null).join(', ') || 'nothing, there were only updates'}. A call opens only a few nodes on each level.`, show({}), [], { end: true }); F.res = out; return F;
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
  presets: [{ n: 4, edges: [[0, 1, 5], [2, 1, -3], [0, 2, 4], [1, 3, 2]], start: 0 }, { n: 4, edges: [[2, 3, 2], [1, 2, 1], [0, 1, 4], [2, 1, -3]], start: 0 }, { n: 3, edges: [[0, 1, 2]], start: 0 }],
  gen: () => { const n = 2 + rnd(4), seen = new Set(), edges = []; for (let k = 0; k < 2 + rnd(6); k++) { const a = rnd(n), b = rnd(n); if (a === b || seen.has(a * 9 + b)) continue; seen.add(a * 9 + b); edges.push([a, b, rnd(10) - 2]); } return { n, edges, start: 0 }; },
  tests: [[{ n: 1, edges: [], start: 0 }, [0]], [{ n: 2, edges: [[1, 0, 1]], start: 0 }, [0, '∞']], [{ n: 2, edges: [[0, 1, 1], [1, 0, -2]], start: 0 }, null]],
  brute: d => { const D = Array.from({ length: d.n }, (_, i) => Array.from({ length: d.n }, (_, j) => (i === j ? 0 : Infinity))); d.edges.forEach(([a, b, w]) => { D[a][b] = Math.min(D[a][b], w); }); for (let k = 0; k < d.n; k++) for (let i = 0; i < d.n; i++) for (let j = 0; j < d.n; j++) D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]); for (let k = 0; k < d.n; k++) if (D[k][k] < 0 && D[d.start][k] < Infinity) return null; return D[d.start].map(show8); },
  run(d) {
    const { n, edges, start } = d, once = asker(), dist = Array(n).fill(Infinity), F = [], s = rec(F); dist[start] = 0;
    const show = (k, c) => [GR('graph (an arrow shows its cost)', ring(n, i => ({ c: k >= 0 && edges[k][1] === i ? c : i === start ? 'pre' : '', lab: show8(dist[i]) })), edges.map(([a, b, w], i) => ({ a, b, w, dir: true, c: i === k ? 'on' : '' }))), A('cheapest known cost', dist.map((v, i) => `${names(i)} ${show8(v)}`))];
    s(3, `${asLetters(n)} Only the start ${names(start)} is known, with cost 0. All others are ∞.`, show(-1), [['n', n]]);
    for (let round = 1; round < n; round++) {
      let changed = false;
      edges.forEach(([a, b, w], k) => {
        const was = dist[b], now = dist[a] + w, ok = now < was, ask = dist[a] === Infinity ? (round === 1 ? once('far', `Round 1 looks at ${names(a)}→${names(b)}, but ${names(a)} is still ∞. Can this arrow help now?`, 'No, a later round must use it', `Yes, ${names(b)} becomes ${minus(w)}`) : {}) : was < Infinity && ok ? once('less', `${names(b)} costs ${minus(was)}. The arrow ${names(a)}→${names(b)} gives ${minus(now - w)} ${w < 0 ? '−' : '+'} ${Math.abs(w)}. What happens?`, `${names(b)} falls to ${minus(now)}`, `${names(b)} stays ${minus(was)}, its way is known`) : {};
        if (ok) { dist[b] = now; changed = true; }
        s(7, dist[a] === Infinity ? `Round ${round}: ${names(a)} is not reached yet, so ${names(a)}→${names(b)} cannot help.` : ok ? `Round ${round}: ${names(a)}→${names(b)} gives ${minus(now - w)} ${w < 0 ? '−' : '+'} ${Math.abs(w)} = ${minus(now)}. That is less than ${minus(was)}, so write it down.` : `Round ${round}: ${names(a)}→${names(b)} gives ${minus(now)}. ${names(b)} already has ${minus(was)}, so nothing changes.`, show(k, ok ? 'hit' : 'out'), [['round', round], ['changed', changed]], ask);
      });
      if (!changed) { s(9, `Round ${round} changed nothing. More rounds would not change anything either, so stop.`, show(-1), [['round', round]], once('stop', `Round ${round} changed no cost. What now?`, 'Stop, no later round can change anything', `Start again from ${names(start)}`)); break; }
    }
    const bad = edges.findIndex(([a, b, w]) => dist[a] + w < dist[b]);
    if (bad >= 0) { const [a, b] = edges[bad]; s(12, `After ${n - 1} round${n === 2 ? '' : 's'}, ${names(a)}→${names(b)} still makes ${names(b)} cheaper. So there is a cycle with a negative sum, and no cheapest cost exists. Return null.`, show(bad, 'bad'), [['answer', 'null']], Object.assign({ end: true }, once('cycle', `${n - 1} rounds are over, and ${names(a)}→${names(b)} still makes ${names(b)} cheaper. What does this mean?`, 'A circle of arrows costs less than 0', 'One more round is needed', 'The start was wrong'))); F.res = null; return F; }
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
    const { n } = d, once = asker(), E = d.edges.slice().sort((x, y) => x[2] - y[2]), g = Array.from({ length: n }, (_, i) => i), state = E.map(() => ''), F = [], s = rec(F); let total = 0, used = 0;
    const groups = () => [...new Set(g)].map(x => g.map((y, i) => (y === x ? names(i) : '')).filter(Boolean).join(' '));
    const show = k => [GR('graph (green = in the tree)', ring(n, i => ({ c: k >= 0 && E[k].slice(0, 2).includes(i) ? 'on' : '' })), E.map(([a, b, w], i) => ({ a, b, w, c: i === k && !state[i] ? 'on' : state[i] }))), L('groups', groups())];
    s(2, E.length ? `${asLetters(n)} Sort the edges by cost: ${E.map(e => `${names(e[0])}${names(e[1])} ${e[2]}`).join(', ')}. Try the cheapest first.` : 'There are no edges.', show(-1), [['total', 0], ['used', 0]]);
    s(3, `At the start every node is a group of its own: ${n} group${n === 1 ? '' : 's'}.`, show(-1), [['total', 0], ['used', 0]]);
    for (let k = 0; k < E.length && used < n - 1; k++) {
      const many = g.filter(x => x === g[E[k][0]]).length > 1 && g.filter(x => x === g[E[k][1]]).length > 1, [a, b, w] = E[k], nm = `${names(a)}–${names(b)}`, same = g[a] === g[b], ask = { q: `The next edge is ${nm} with cost ${w}. The groups are: ${groups().join(' | ')}. Take it?`, right: same ? 'no, both ends are connected already' : 'yes, it joins two groups', wrong: [same ? 'yes, it joins two groups' : 'no, both ends are connected already'] };
      if (same) { state[k] = 'out'; s(6, `${nm} costs ${w}, but ${names(a)} and ${names(b)} are in one group. The edge would close a cycle, so skip it.`, show(k), [['total', total], ['used', used]], { ask }); continue; }
      const from = g[b], to = g[a]; g.forEach((x, i) => { if (x === from) g[i] = to; }); state[k] = 'hit'; total += w; used++;
      s(7, `${nm} costs ${w} and joins two groups. Take it: total ${total}, ${used} of ${n - 1} edge${n === 2 ? '' : 's'}.`, show(k), [['total', total], ['used', used]], many || n < 4 ? { ask } : {});
    }
    const ok = used === n - 1; F.res = ok ? total : -1;
    s(11, ok ? `${used} edge${used === 1 ? '' : 's'} connect${used === 1 ? 's' : ''} all ${n} node${n === 1 ? '' : 's'}. The smallest total is ${total}.` : `No edges are left, but there are still ${groups().length} groups. The graph is not connected: return −1.`, show(-1), [['total', total], ['used', used]], Object.assign({ end: true }, ok && used < E.length && E.length > used + state.filter(x => x === 'out').length ? once('stop', `${used} edges join all ${n} nodes, but the list has more edges. Look at them?`, 'No, each of them would close a cycle', 'Yes, a cheaper one may come') : {})); return F;
  },
};


// ---------- counting sort ----------
OWN.counting = {
  fn: 'countingSort',
  code: [
    'function countingSort(a) {',
    '  const max = a.reduce((m, x) => Math.max(m, x), 0);',
    '  const count = Array(max + 1).fill(0);      // whole numbers from 0 up only',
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
    const max = Math.max(0, ...a), count = Array(max + 1).fill(0);
    const show = (i, v, c) => [A('nums', a, { cls: k => (k === i ? 'on' : i !== null && k < i ? 'pre' : '') }), A('count (the index is the value)', count, { cls: k => (k === v ? c || 'on' : '') }), L('out', out)];
    s(3, `${a.length ? `The biggest value is ${max}` : 'The list is empty, so max stays 0'}. Make ${max + 1} counter${max ? 's' : ''}, one for each value from 0 to ${max}.`, show(null), [['max', max]]);
    a.forEach((x, i) => { count[x]++; s(4, `Read ${x}: add 1 to count[${x}]. It is ${count[x]} now. No values were compared.`, show(i, x), [['x', x]], { ask: { q: `The value ${x} is read from index ${i}. Which counter grows by 1?`, right: `the one at index ${x}, the value`, wrong: [`the one at index ${i === x ? x + 1 : i}, ${i === x ? 'the next one' : 'its place in the list'}`] } }); });
    for (let v = 0; v <= max; v++) {
      const n = count[v]; for (let c = 0; c < n; c++) out.push(v);
      s(n ? 7 : 6, n ? `count[${v}] is ${n}: write ${v} ${n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times'}.` : `count[${v}] is 0: the list has no ${v}, so write nothing.`, show(null, v, n ? 'hit' : 'out'), [['v', v]], { ask: { q: `The counter at index ${v} holds ${n}. What is written to out?`, right: n ? `the value ${v}, ${n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times'}` : 'nothing', wrong: n ? [n === v || v === 0 ? 'nothing' : `the value ${n}, ${v === 1 ? 'once' : v === 2 ? 'twice' : v + ' times'}`] : [`the value ${v}, once`, 'the value 0'].filter(t => v || t !== 'the value 0') } });
    }
    s(9, `Sorted: [${out.join(', ')}].`, [A('out', out, { cls: () => 'hit' })], [], { end: true }); F.res = out; return F;
  },
};

// ---------- counting inversions ----------
OWN.inversions = {
  fn: 'countInversions',
  code: [
    'function countInversions(nums) {',
    '  let count = 0;',
    '  function sort(a) {                       // merge sort with one line more',
    '    if (a.length < 2) return a;',
    '    const mid = a.length >> 1;',
    '    const L = sort(a.slice(0, mid)), R = sort(a.slice(mid)), out = [];',
    '    let i = 0, j = 0;',
    '    while (i < L.length && j < R.length) {',
    '      if (L[i] <= R[j]) out.push(L[i++]);',
    '      else {',
    '        out.push(R[j++]);',
    '        count += L.length - i;             // every left value still waiting',
    '      }',
    '    }',
    '    while (i < L.length) out.push(L[i++]);',
    '    while (j < R.length) out.push(R[j++]);',
    '    return out;',
    '  }',
    '  sort(nums);',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [5, 2, 6, 1, 3] }, { nums: [1, 2, 3, 4] }, { nums: [4, 3, 3, 1] }],
  gen: () => ({ nums: R(2 + rnd(7), 1, 12) }), tests: [[{ nums: [] }, 0], [{ nums: [2, 2] }, 0], [{ nums: [3, 2, 1] }, 3], [{ nums: [1, 4, 2, 0] }, 4]],
  brute: d => d.nums.reduce((t, x, i) => t + d.nums.slice(i + 1).filter(y => y < x).length, 0),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F), n = a.length, T = x => `[${x.join(', ')}]`; let count = 0;
    const all = (lo, hi, c) => A('the list', a, { cls: k => (k >= lo && k < hi ? c || 'sel' : '') });
    s(2, n > 1 ? `Count the pairs in ${T(a)} where a bigger value stands before a smaller one. Merge sort finds them on the way.` : 'With fewer than two values there is no pair.', [all(0, 0)], [['count', 0]]);
    const go = (lo, hi) => {
      if (hi - lo < 2) return a.slice(lo, hi);
      const mid = lo + ((hi - lo) >> 1), Lf = go(lo, mid), Rt = go(mid, hi), out = []; let i = 0, j = 0;
      const show = blk => [A('L, sorted. In the input it stands before R', Lf, { cls: x => (x < i ? 'pre' : blk ? 'bad' : x === i ? 'on' : ''), ptrs: i < Lf.length ? [{ n: 'i', i, c: 'p1' }] : [] }), A('R, sorted', Rt, { cls: x => (x < j ? 'pre' : x === j ? 'on' : ''), ptrs: j < Rt.length ? [{ n: 'j', i: j, c: 'p2' }] : [] }), A('out', out, { cls: () => 'hit' })];
      s(7, hi - lo === 2 ? `Merge ${T(Lf)} and ${T(Rt)}, two single values. ${Lf[0]} stands before ${Rt[0]} in the input.` : `Merge ${T(Lf)} and ${T(Rt)}. Pairs inside a half are counted already. Now count the pairs with one value in each half.`, show(), [['count', count]]);
      while (i < Lf.length && j < Rt.length) {
        const x = Lf[i], y = Rt[j], left = Lf.length - i, wait = Lf.slice(i).join(' and ');
        const more = `${left}, one for each waiting left value`, one = '1, only the front one is waiting', none = 'none, this order is right';
        const ask = { q: `Waiting on the left: ${Lf.slice(i).join(', ')}. The fronts are ${x} and ${y}. How many inversions does this step add?`, right: x <= y ? none : left > 1 ? more : one, wrong: x <= y ? ['1, the two fronts'] : left > 1 ? [none, '1, the two fronts'] : [none] };
        if (x <= y) { out.push(x); i++; s(9, `${x} is not bigger than ${y}, so ${x} goes first. That is the right order: count nothing.`, show(), [['i', i], ['j', j], ['count', count]], { ask }); }
        else { out.push(y); j++; count += left; s(12, `${y} goes before ${wait}. ${left === 1 ? 'That is 1 inversion' : `Each of them is bigger than ${y}: ${left} inversions at once`}. count = ${count}.`, show(true), [['i', i], ['j', j], ['count', count]], { ask }); }
      }
      const useL = i < Lf.length, rest = useL ? Lf.slice(i) : Rt.slice(j); out.push(...rest); i = Lf.length; j = Rt.length;
      s(useL ? 15 : 16, `Copy the rest: ${rest.join(', ')}. ${useL ? 'The pairs with these values were counted when the smaller values went first.' : 'No left value is waiting, so there is nothing to count.'}`, show(), [['count', count]]);
      out.forEach((v, k) => { a[lo + k] = v; }); return out;
    };
    go(0, n);
    s(20, `The input ${T(d.nums)} had ${count} inversion${count === 1 ? '' : 's'}.`, [all(0, n, 'hit')], [['count', count]], { end: true }); F.res = count; return F;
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
      s(3, `${a} = ${times} × ${b} + ${rest}. ${rest ? `So a number that divides ${a} and ${b} must divide the rest ${rest} too.` : `There is no rest: ${b} divides ${a}.`}`, [cut, table()], [['a', a], ['b', b], ['rest', rest]], rest ? (rows.length ? { ask: { q: `Can the rest of ${a} / ${b} be ${b} or more?`, right: `No: then one more ${b} would fit`, wrong: ['Yes, when the first number is large', 'Yes, but only in the first round'] } } : { ask: { q: `${a} = ${times} × ${b} + ${rest}. Which smaller pair has the same common divisors?`, right: `${b} and ${rest}`, wrong: [`${a} and ${rest}`, `${times} and ${rest}`].filter(x => x !== `${b} and ${rest}`) } }) : {});
      rows.push([a, b, rest]); a = b; b = rest;
      s(5, b ? `Go on with the pair ${a} and ${b}. It has the same common divisors as the pair before.` : `The new pair is ${a} and 0.`, [table()], [['a', a], ['b', b]], b ? {} : { ask: { q: `The pair is ${a} and 0. What is the answer?`, right: `${a}, because every number divides 0`, wrong: ['0, the last rest', '1, because nothing is left'] } });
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
    const { n, edges, start } = d, once = asker(), near = Array.from({ length: n }, () => []), steps = Array(n).fill(-1), queue = [start], F = [], s = rec(F); edges.forEach(([a, b]) => { near[a].push(b); near[b].push(a); }); steps[start] = 0;
    const st = x => `${x} step${x === 1 ? '' : 's'}`;
    const show = (at, head, fresh = []) => [GR('graph (below each node: its steps)', ring(n, i => ({ c: i === at ? 'on' : fresh.includes(i) ? 'hit' : steps[i] < 0 ? '' : queue.indexOf(i) < head ? 'pre' : 'sel', lab: steps[i] < 0 ? '–' : steps[i] })), edges.map(([a, b]) => ({ a, b, c: (a === at && fresh.includes(b)) || (b === at && fresh.includes(a)) ? 'on' : '' }))), L('queue', queue.slice(head).map(i => `${names(i)} (${steps[i]})`), 'queue')];
    s(6, `${asLetters(n)} The start ${names(start)} is 0 steps away and waits in the queue. No other node is reached yet.`, show(-1, 0), [['start', names(start)]]);
    for (let head = 0; head < queue.length; head++) {
      const a = queue[head], fresh = near[a].filter(b => steps[b] < 0), old = near[a].filter(b => steps[b] >= 0), rest = queue.length - head - 1;
      s(8, `Take ${names(a)} from the front of the queue. It is ${st(steps[a])} away. ${rest ? 'The nodes that still wait are not nearer.' : 'Nothing else waits.'}`, show(a, head + 1), [['a', names(a)], ['steps[a]', steps[a]]], head && rest ? once('next', `${list(queue.slice(head).map(names))} wait in this order. Which one is next?`, `${names(a)}, it waits longest`, `${names(queue[queue.length - 1])}, it came last`) : {});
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
    const { n, edges } = d, once = asker(), next = Array.from({ length: n }, () => []), state = Array(n).fill(0), path = [], F = [], s = rec(F); edges.forEach(([a, b]) => next[a].push(b));
    const show = (at, e = [], c = 'on') => [GR('graph (violet = on the path, grey = done)', ring(n, i => ({ c: c === 'bad' && path.indexOf(i) >= path.indexOf(e[1]) && state[i] === 1 ? 'bad' : i === at ? 'on' : ['', 'sel', 'pre'][state[i]] })).map(o => ({ ...o, y: o.y * 0.75 })), edges.map(([a, b]) => ({ a, b, dir: true, c: a === e[0] && b === e[1] ? c : '' }))), A('state', state.map((x, i) => `${names(i)} ${x}`), { cls: i => ['', 'sel', 'pre'][state[i]] }), L('path', path.map(names))];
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
      s(11, `${next[a].length ? `All arrows of ${names(a)} are checked` : `No arrow starts at ${names(a)}`}. It leaves the path and is done: state 2.`, show(a), [['a', names(a)], ['path', path.map(names).join(' → ') || 'empty']], next[a].length ? {} : once('done', `No arrow starts at ${names(a)}, so all its ways are checked. What changes?`, 'It leaves the path and is done', 'It stays on the path', 'It becomes new again'));
      return false;
    };
    for (let a = 0; a < n; a++) if (state[a] === 0 && visit(a)) { F.res = true; return F; }
    s(15, `Every node is done, and no arrow led back to the path. There is no cycle: return false.`, show(-1), [], { end: true }); F.res = false; return F;
  },
};

// ---------- Union-Find ----------
OWN.union = {
  fn: 'DSU',
  code: [
    'class DSU {                                // disjoint set union',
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
      const call = `${k}(${x}, ${y})`; let a = find(x, call), b = find(y, call); const eq = a === b, deep = n < 4 || a !== x || b !== y;
      const ask = { q: `${call}: the leader of ${x} is ${a} and the leader of ${y} is ${b}. ${k === 'same' ? 'What is the answer?' : 'What does union do?'}`, right: k === 'same' ? String(eq) : eq ? 'Nothing, it is one group already' : 'It joins the two leaders', wrong: k === 'same' ? [String(!eq)] : [eq ? 'It joins the two leaders' : 'Nothing, it is one group already'].concat(a === x && b === y ? [] : [`It sets the parent of ${y} to ${x}`]) };
      if (k === 'same') { out.push(eq); s(21, `${call}: the leaders are ${a} and ${b}. ${eq ? 'It is the same leader, so one group: true.' : 'They differ, so these are two groups: false.'}`, show([a, b], eq ? 'hit' : 'out'), [['answer', eq]], { ask }); continue; }
      if (eq) { out.push(false); s(14, `${call}: both have the leader ${a}. They are in one group already, so this link would close a cycle. Return false.`, show([a], 'out'), [['a', a], ['b', b]], { ask }); continue; }
      const sa = size[a], sb = size[b]; if (sa < sb) [a, b] = [b, a]; p[b] = a; size[a] += size[b]; out.push(true);
      s(17, `${call}: ${sa === sb ? `both groups have size ${sa}, so leader ${a} stays leader` : `${a} leads the bigger group`}. Leader ${b} now points to leader ${a}, and the group of ${a} has size ${size[a]}. Return true.`, show([a, b], 'hit'), [['a', a], ['b', b]], deep ? { ask } : {});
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
    const { n, edges, start } = d, once = asker(), dist = Array(n).fill(Infinity), done = new Set(), F = [], s = rec(F); let H = [[0, start]]; dist[start] = 0;
    const show = (at, k = -1, c = 'on') => [GR('graph (below each node: its cheapest known cost)', ring(n, i => ({ c: k >= 0 && edges[k][1] === i ? c : i === at ? 'on' : done.has(i) ? 'pre' : dist[i] < Infinity ? 'sel' : '', lab: show8(dist[i]) })), edges.map(([a, b, w], i) => ({ a, b, w, dir: true, c: i === k ? 'on' : '' }))), L('heap, cheapest first', H.map(([c, i]) => `${names(i)} ${c}`))];
    s(7, `${asLetters(n)} The start ${names(start)} costs 0 and goes into the heap. All other costs are ∞.`, show(-1), [['start', names(start)]]);
    while (H.length) {
      const all = H.slice(), [cost, a] = H.shift(), other = all.find(e => e[1] !== a && e[0] > cost), ask = other ? once('pop', `The heap holds ${list(all.map(([c, i]) => `${names(i)} ${c}`))}. Which cost is final now?`, `${names(a)} ${cost}, no other way can cost less`, `${names(other[1])} ${other[0]}, it was found first`, 'None, a cheaper way may still come') : {};
      if (cost > dist[a]) { s(10, `Pop ${names(a)} with cost ${cost}. That is an old entry: ${names(a)} already has the cheaper cost ${dist[a]}. Skip it.`, show(a), [['cost', cost], ['a', names(a)]], once('old', `${names(a)} ${cost} comes out of the heap, but ${names(a)} costs only ${dist[a]} already. What now?`, 'Skip it, it is an old entry', 'Look at its arrows once more')); continue; }
      done.add(a); const out = edges.map((e, k) => k).filter(k => edges[k][0] === a);
      s(9, `Pop ${names(a)} with cost ${cost}, ${H.length ? `the cheapest entry. Every other open way costs at least ${cost} already` : 'the only entry. No other way is open'}, so this cost is final.${out.length ? '' : ` No arrow starts at ${names(a)}.`}`, show(a), [['cost', cost], ['a', names(a)]], ask);
      for (const k of out) {
        const [, b, w] = edges[k], was = dist[b], now = cost + w, ok = now < was;
        if (ok) { dist[b] = now; H.push([now, b]); H.sort((x, y) => x[0] - y[0]); }
        s(ok ? 14 : 12, `${names(a)}→${names(b)}: ${cost} + ${w} = ${now}. ${ok ? `That is less than ${show8(was)}. Write it down and push ${names(b)} ${now}.` : `${names(b)} already has ${was}, so nothing changes.`}`, show(a, k, ok ? 'hit' : 'out'), [['cost', cost], ['a', names(a)], ['b', names(b)], ['w', w]], was < Infinity ? once('way', `${names(b)} has the cost ${was}. The way through ${names(a)} costs ${cost} + ${w}. What happens to ${names(b)}?`, ok ? `It gets ${now}, the detour is cheaper` : `It keeps ${was}, the detour is not cheaper`, ok ? `It keeps ${was}, it was found first` : `It gets ${now}, the newest way counts`) : {});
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
    '  for (const [a, b, w] of edges) dist[a][b] = Math.min(dist[a][b], w);',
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
  presets: [{ n: 4, edges: [[0, 1, 3], [0, 2, 8], [1, 2, 2], [2, 3, 1], [3, 0, 4]] }, { n: 4, edges: [[0, 2, 1], [2, 1, 1], [1, 3, 1], [0, 3, 9], [0, 3, 5]] }, { n: 3, edges: [[0, 1, 1], [2, 1, 6]] }],
  gen: () => { const n = 1 + rnd(4); return { n, edges: Array.from({ length: rnd(10) }, () => [rnd(n), rnd(n), rnd(10)]) }; },
  tests: [[{ n: 1, edges: [] }, [[0]]], [{ n: 2, edges: [[0, 1, 2], [0, 1, 7], [1, 1, 4]] }, [[0, 2], ['∞', 0]]], [{ n: 3, edges: [[0, 1, 4], [1, 2, -3], [0, 2, 2]] }, [[0, 4, 1], ['∞', 0, -3], ['∞', '∞', 0]]], [{ n: 2, edges: [[0, 1, 5]] }, [[0, 5], ['∞', 0]]], [{ n: 3, edges: [[0, 2, 9], [0, 1, 1], [1, 2, 1]] }, [[0, 1, 2], ['∞', 0, 1], ['∞', '∞', 0]]]],
  // Slow and independent: from every node, try every way that visits no node twice.
  brute: d => Array.from({ length: d.n }, (_, i) => { const best = Array(d.n).fill(Infinity), go = (a, sum, used) => { best[a] = Math.min(best[a], sum); d.edges.forEach(([x, b, w]) => { if (x === a && !used.includes(b)) go(b, sum + w, used.concat(b)); }); }; go(i, 0, [i]); return best.map(show8); }),
  run(d) {
    const { n, edges } = d, once = asker(), D = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))), F = [], s = rec(F), abc = Array.from({ length: n }, (_, i) => names(i)); edges.forEach(([a, b, w]) => { D[a][b] = Math.min(D[a][b], w); });
    const show = (k = -1, i = -1, j = -1) => [G('cost from the row to the column', D.map((r, x) => r.map((v, y) => ({ v: show8(v), c: x === i && y === j ? 'hit' : i >= 0 && ((x === i && y === k) || (x === k && y === j)) ? 'on' : i < 0 && k >= 0 && (x === k || y === k) ? 'sel' : '' }))), { rh: abc, ch: abc }), GR('graph', ring(n, x => ({ c: x === k ? 'on' : x === i || x === j ? 'sel' : '' })).map(o => ({ ...o, y: o.y * 0.6 })), edges.filter(e => e[0] !== e[1]).map(([a, b, w]) => ({ a, b, w, dir: true, c: '' })))];
    s(4, `${asLetters(n)} The table holds the direct arrows, 0 from a node to itself, and ∞ where no arrow leads.`, show(), [['n', n]]);
    for (let k = 0; k < n; k++) {
      s(5, `Now ${names(k)} may be a stop. The marked column says what it costs to reach ${names(k)}, and the marked row what it costs to go on from there.`, show(k), [['k', names(k)]], once('stop', `${names(k)} may now be a stop. Which pairs can get cheaper?`, `Pairs with a way to ${names(k)} and a way on from it`, 'Only the pairs next to it', 'All pairs in the table'));
      let hits = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const way = D[i][k] + D[k][j], was = D[i][j]; if (way >= was) continue; D[i][j] = way; hits++;
        s(9, `${names(i)} to ${names(j)} through ${names(k)}: ${D[i][k]} + ${D[k][j]} = ${way}. That is less than ${show8(was)}, so write ${way}.`, show(k, i, j), [['k', names(k)], ['i', names(i)], ['j', names(j)], ['way', way]], i === j ? {} : was < Infinity ? once('better', `${names(i)} to ${names(j)} costs ${was} now. Through ${names(k)} it is ${D[i][k]} + ${D[k][j]}. What does the table keep?`, `${way}, the way through ${names(k)}`, `${was}, the direct way`) : k ? once('chain', `${names(i)} had no way to ${names(j)}. Now there is one through ${names(k)}. May parts of it have stops too?`, 'Yes, both parts are the best ways found so far', 'No, only single arrows are added') : {}); }
      if (!hits) s(9, `No pair gets cheaper with the stop ${names(k)}, so the table stays as it is.`, show(k), [['k', names(k)]]);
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
    const { n, edges } = d, once = asker(), inTree = Array(n).fill(false), tree = new Set(), F = [], s = rec(F); let H = [[0, 0, -1]], total = 0, count = 0;
    const name = ([w, a, k]) => (k < 0 ? `start ${names(a)} 0` : `${names(edges[k][0] === a ? edges[k][1] : edges[k][0])}–${names(a)} ${w}`);
    const show = (at, k = -1) => [GR('graph (green = in the tree)', ring(n, i => ({ c: i === at ? 'on' : inTree[i] ? 'hit' : '' })), edges.map(([a, b, w], i) => ({ a, b, w, c: tree.has(i) ? 'hit' : i === k ? 'out' : H.some(e => e[2] === i) ? 'sel' : '' }))), L('heap: edges to try, cheapest first', H.map(name))];
    const vars = () => [['total', total], ['count', count]];
    s(7, `${asLetters(n)} The tree will grow from ${names(0)}. ${names(0)} needs no edge, so it costs 0.`, show(-1), vars());
    while (H.length && count < n) {
      const all = H.slice(), top = H.shift(), [w, a, k] = top, other = all.find(e => e[0] > w);
      if (inTree[a]) { s(10, `The next edge is ${name(top)}, but ${names(a)} is in the tree already. The edge would close a cycle, so skip it.`, show(-1, k), vars(), once('skip', `${name(top)} is the cheapest edge, but both its ends are in the tree. What now?`, 'Skip it, it would close a cycle', 'Take it, it is the cheapest')); continue; }
      inTree[a] = true; total += w; count++; if (k >= 0) tree.add(k);
      s(13, k < 0 ? `Pop ${names(a)}. The tree is ${names(a)} alone, and the total is 0.` : `${name(top)} is the cheapest edge that waits, and ${names(a)} is still outside. Take it: total ${total - w} + ${w} = ${total}.`, show(a), vars(), other && count > 2 ? once('pick', `The heap holds ${list(all.map(name))}. Which edge joins the tree?`, `${name(top)}, the cheapest edge that waits`, `${name(other)}, another edge that waits`) : {});
      const add = edges.map((e, i) => [e, i]).filter(([[x, y]]) => (x === a && !inTree[y]) || (y === a && !inTree[x])).map(([[x, y, c], i]) => [c, x === a ? y : x, i]);
      if (add.length) { H = H.concat(add).sort((x, y) => x[0] - y[0]); s(14, `From ${names(a)}, ${add.length === 1 ? 'this edge leads' : 'these edges lead'} out of the tree: ${add.map(name).join(', ')}. Push ${add.length === 1 ? 'it' : 'them'}.`, show(a), vars(), total ? once('cost', `The way from ${names(0)} to ${names(a)} is paid already. Which cost is pushed for ${name(add[0])}?`, `${add[0][0]}, the cost of this edge alone`, `${total + add[0][0]}, the total with this edge`) : {}); }
    }
    const ok = count === n, missing = inTree.map((x, i) => i).filter(i => !inTree[i]).map(names); F.res = ok ? total : -1;
    s(16, ok ? `All ${n} node${n === 1 ? ' is' : 's are'} in the tree. The smallest total is ${total}.` : `No edges are left, but ${list(missing)} ${missing.length === 1 ? 'is' : 'are'} still outside. The graph is not connected: return −1.`, show(-1), vars(), { end: true }); return F;
  },
};

// ---------- helpers for the graph pages ----------
// A question of one kind is asked once in a run, at its first useful place.
const asker = () => { const used = new Set(); return (kind, q, right, ...wrong) => (used.has(kind) ? {} : (used.add(kind), { ask: { q, right, wrong } })); };
const minus = v => String(show8(v)).replace('-', '−');

// ---------- DFS and flood fill ----------
OWN.flood = {
  fn: 'countIslands',
  code: [
    'function countIslands(grid) {',
    '  const rows = grid.length, cols = grid[0].length;',
    '  const seen = grid.map(row => Array.from(row, () => false));',
    '  const visit = (r, c) => {',
    '    if (r < 0 || c < 0 || r >= rows || c >= cols) return;   // outside',
    "    if (grid[r][c] !== '1' || seen[r][c]) return;   // water, or marked",
    '    seen[r][c] = true;',
    '    visit(r + 1, c);              // down',
    '    visit(r - 1, c);              // up',
    '    visit(r, c + 1);              // right',
    '    visit(r, c - 1);              // left',
    '  };',
    '  let count = 0;',
    '  for (let r = 0; r < rows; r++) {',
    '    for (let c = 0; c < cols; c++) {',
    "      if (grid[r][c] !== '1' || seen[r][c]) continue;",
    '      count++;                    // land without a mark: a new island',
    '      visit(r, c);                // marks the whole island',
    '    }',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.grid),
  presets: [{ grid: ['0110', '1101', '0001'] }, { grid: ['111', '101', '111'] }, { grid: ['101', '010', '101'] }],
  gen: () => { const cols = 1 + rnd(4); return { grid: Array.from({ length: 1 + rnd(4) }, () => letters(cols, '0011')) }; },
  tests: [[{ grid: ['0'] }, 0], [{ grid: ['1'] }, 1], [{ grid: ['11', '11'] }, 1], [{ grid: ['10', '01'] }, 2]],
  // Slow and independent: give every land cell its own number, then spread the smaller number until nothing changes.
  brute: d => { const g = d.grid, id = g.map((r, i) => Array.from(r, (v, j) => (v === '1' ? i * 9 + j : -1))); for (let go = true; go;) { go = false; id.forEach((r, i) => r.forEach((v, j) => [[i + 1, j], [i, j + 1]].forEach(([a, b]) => { if (v < 0 || a >= g.length || b >= r.length || id[a][b] < 0 || id[a][b] === id[i][j]) return; id[a][b] = id[i][j] = Math.min(id[a][b], id[i][j]); go = true; }))); } return new Set(id.flat().filter(v => v >= 0)).size; },
  run(d) {
    const g = d.grid, seen = g.map(r => Array.from(r, () => 0)), open = [], F = [], s = rec(F), once = asker(); let count = 0;
    const at = (r, c) => `(${r}, ${c})`, ink = ['hit', 'r2', 'sel'];
    const show = (r = -1, c = -1) => [G('grid: 1 = land, a colour = marked', g.map((row, i) => Array.from(row, (v, j) => ({ v, c: i === r && j === c ? 'on' : seen[i][j] ? ink[(seen[i][j] - 1) % 3] : '' }))), { rh: g.map((_, i) => i), ch: Array.from(g[0], (_, j) => j) }), L('open calls', open.map(([a, b]) => at(a, b)), 'stack')];
    s(13, 'Read the grid row by row. No cell has a mark yet.', show(), [['count', 0]]);
    const visit = (r, c, by) => {
      seen[r][c] = count; open.push([r, c]);
      s(7, by ? `${at(r, c)} is new land ${by} ${at(...open[open.length - 2])}. Mark it. The call before it waits.` : `Mark ${at(r, c)} and look at its neighbours.`, show(r, c), [['r', r], ['c', c]]);
      for (const [a, b, w] of [[r + 1, c, 'below'], [r - 1, c, 'above'], [r, c + 1, 'right of'], [r, c - 1, 'left of']]) if (g[a] && g[a][b] === '1' && !seen[a][b]) visit(a, b, w);
      open.pop(); const up = open[open.length - 1];
      s(11, `All four sides of ${at(r, c)} are checked. ${up ? `Go back to ${at(...up)}, which still waits.` : `No call waits any more, so island ${count} is fully marked.`}`, show(r, c), [['r', r], ['c', c]], up ? once('back', `${at(r, c)} has no new land around it. What happens now?`, `Go back to ${at(...up)} and try its other sides`, 'The island is finished', 'Go on with the next cell of the grid') : {});
    };
    g.forEach((row, r) => Array.from(row).forEach((v, c) => {
      if (v !== '1') return;
      const q = `Reading the grid, we come to land at ${at(r, c)}. ${seen[r][c] ? 'It has a mark.' : 'It has no mark.'} Is it a new island?`;
      if (seen[r][c]) { s(16, `${at(r, c)} is land, but it is marked: it belongs to island ${seen[r][c]}. Do not count it again.`, show(r, c), [['count', count]], once('old', q, 'No, an earlier walk has been here', 'Yes, all land counts')); return; }
      count++; s(17, `${at(r, c)} is land without a mark. No walk came here, so it is a new island: count = ${count}.`, show(r, c), [['count', count]], count > 1 ? once('new', q, 'Yes, no earlier walk could reach it', 'No, it belongs to the island before') : {});
      visit(r, c);
    }));
    s(21, `The whole grid is read. ${count} walk${count === 1 ? '' : 's'} started, so there ${count === 1 ? 'is 1 island' : `are ${count} islands`}.`, show(), [['count', count]], { end: true }); F.res = count; return F;
  },
};

// ---------- topological sort (Kahn) ----------
// Every order is right in which each arrow points forwards; [] when there is none.
const goodOrder = (got, want, d) => Array.isArray(got) && got.length === want.length && (!want.length || (new Set(got).size === d.n && d.edges.every(([a, b]) => got.indexOf(a) < got.indexOf(b))));
OWN.topo = {
  fn: 'topoSort',
  code: [
    'function topoSort(n, edges) {               // [a, b]: a must come before b',
    '  const next = Array.from({ length: n }, () => []);',
    '  const missing = Array(n).fill(0);         // tasks that must still come first',
    '  for (const [a, b] of edges) { next[a].push(b); missing[b]++; }',
    '  const queue = [];                         // at the end it is the order',
    '  for (let a = 0; a < n; a++) if (missing[a] === 0) queue.push(a);',
    '  for (let head = 0; head < queue.length; head++) {',
    '    const a = queue[head];',
    '    for (const b of next[a]) {',
    '      missing[b]--;',
    '      if (missing[b] === 0) queue.push(b);  // nothing is missing for b',
    '    }',
    '  }',
    '  return queue.length === n ? queue : [];   // fewer than n: a cycle',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges), same: goodOrder,
  presets: [{ n: 5, edges: [[3, 0], [3, 1], [0, 2], [1, 2], [2, 4]] }, { n: 4, edges: [[0, 1], [1, 2], [2, 1], [2, 3]] }, { n: 4, edges: [[2, 0], [2, 3]] }],
  gen: () => { const n = 1 + rnd(6); return { n, edges: randEdges(n, rnd(8)) }; },
  tests: [[{ n: 1, edges: [] }, [0]], [{ n: 2, edges: [[1, 0]] }, [1, 0]], [{ n: 2, edges: [[0, 1], [1, 0]] }, []], [{ n: 3, edges: [[2, 1], [1, 0]] }, [2, 1, 0]]],
  // Slow and independent: again and again take any task whose earlier tasks all stand in the order.
  brute: d => { const go = o => { if (o.length === d.n) return o; for (let b = 0; b < d.n; b++) if (!o.includes(b) && d.edges.every(([x, y]) => y !== b || o.includes(x))) { const r = go(o.concat(b)); return r; } return []; }; return go([]); },
  run(d) {
    const { n, edges } = d, next = Array.from({ length: n }, () => []), miss = Array(n).fill(0), queue = [], F = [], s = rec(F), once = asker(); edges.forEach(([a, b]) => { next[a].push(b); miss[b]++; });
    const show = (at, head, b = -1, c = 'hit') => [GR('below each task: how many must still come first', ring(n, i => ({ c: i === at ? 'on' : i === b ? c : queue.indexOf(i) < 0 ? '' : queue.indexOf(i) < head ? 'pre' : 'sel', lab: miss[i] })), edges.map(([x, y]) => ({ a: x, b: y, dir: true, c: x === at && y === b ? 'on' : '' }))), A('queue (grey = taken)', queue.map(names), { cls: i => (i < head ? 'pre' : 'sel') })];
    s(4, `${asLetters(n)} An arrow A→B means: A must come before B. Count the arrows that arrive at each task.`, show(-1, 0), [['n', n]]);
    miss.forEach((m, a) => { if (!m) queue.push(a); }); const held = miss.findIndex(m => m > 0);
    s(6, queue.length ? `${list(queue.map(names))} wait${queue.length === 1 ? 's' : ''} for nothing: the count is 0. Put ${queue.length === 1 ? 'it' : 'them'} into the queue.` : 'Every task waits for another one, so nothing can start.', show(-1, 0), [['queue', queue.length]], queue.length && held >= 0 ? once('start', 'Look at the counts below the tasks. Which one can come first?', `${names(queue[0])}, nothing must come before it`, `${names(held)}, something waits for it`) : {});
    for (let head = 0; head < queue.length; head++) {
      const a = queue[head]; s(8, `Take ${names(a)}. All tasks it needed stand before it. It is number ${head + 1} in the order.${next[a].length ? '' : ' No task waits for it.'}`, show(a, head + 1), [['a', names(a)], ['head', head]]);
      for (const b of next[a]) {
        miss[b]--; const free = miss[b] === 0; if (free) queue.push(b);
        const q = `${names(a)} is done, and ${names(b)} waited for ${miss[b] + 1} task${miss[b] ? 's' : ''}. What happens to ${names(b)}?`, yes = 'Its count is 0 now, so it joins the queue', no = 'It still waits for another task';
        s(free ? 11 : 10, free ? `${names(b)} waited for ${names(a)}. Its count falls to 0, so nothing is missing: ${names(b)} joins the queue.` : `${names(b)} waited for ${names(a)}. Its count falls to ${miss[b]}, so ${names(b)} must wait on.`, show(a, head + 1, b, free ? 'hit' : 'r2'), [['a', names(a)], ['b', names(b)], ['missing[b]', miss[b]]], free ? once('free', q, yes, no) : once('wait', q, no, yes));
      }
    }
    const ok = queue.length === n, left = miss.map((_, i) => i).filter(i => !queue.includes(i)).map(names); F.res = ok ? queue : [];
    s(14, ok ? `All ${n} task${n === 1 ? ' is' : 's are'} in the queue, so it is a right order: ${queue.map(names).join(', ')}.` : `The queue is used up, but ${list(left)} never got to 0. The tasks left over hold a cycle, so no order exists: return [].`, show(-1, queue.length), [['queue', queue.length], ['n', n]], Object.assign({ end: true }, ok ? {} : once('end', `The queue is used up with ${queue.length} of ${n} tasks. What does this mean?`, 'Some tasks wait for each other in a circle', 'The tasks left over can stand at the end'))); return F;
  },
};

// ---------- bipartite check ----------
OWN.bipartite = {
  fn: 'isBipartite',
  code: [
    'function isBipartite(n, edges) {',
    '  const near = Array.from({ length: n }, () => []);',
    '  for (const [a, b] of edges) { near[a].push(b); near[b].push(a); }',
    '  const color = Array(n).fill(-1);            // -1 = no colour yet',
    '  for (let s = 0; s < n; s++) {               // each piece needs a start',
    '    if (color[s] !== -1) continue;',
    '    color[s] = 0;',
    '    const queue = [s];',
    '    for (let head = 0; head < queue.length; head++) {',
    '      const a = queue[head];',
    '      for (const b of near[a]) {',
    '        if (color[b] === color[a]) return false;     // a clash',
    '        if (color[b] === -1) { color[b] = 1 - color[a]; queue.push(b); }',
    '      }',
    '    }',
    '  }',
    '  return true;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges),
  presets: [{ n: 5, edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4]] }, { n: 5, edges: [[0, 1], [2, 3], [3, 4]] }, { n: 5, edges: [[0, 1], [2, 3], [3, 4], [4, 2]] }],
  gen: () => { const n = 1 + rnd(6), edges = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.random() < 0.33) edges.push([a, b]); return { n, edges }; },
  tests: [[{ n: 1, edges: [] }, true], [{ n: 2, edges: [[0, 1]] }, true], [{ n: 3, edges: [[0, 1], [1, 2], [2, 0]] }, false], [{ n: 4, edges: [[1, 2], [2, 3], [3, 1]] }, false]],
  // Slow and independent: try every split into two groups.
  brute: d => { for (let m = 0; m < 1 << d.n; m++) if (d.edges.every(([a, b]) => (m >> a & 1) !== (m >> b & 1))) return true; return false; },
  run(d) {
    const { n, edges } = d, near = Array.from({ length: n }, () => []), color = Array(n).fill(-1), F = [], s = rec(F), once = asker(); edges.forEach(([a, b]) => { near[a].push(b); near[b].push(a); }); let wait = [];
    const show = (a = -1, b = -1, bad) => [GR('below each node: its colour, 0 or 1', ring(n, i => ({ c: bad && (i === a || i === b) ? 'bad' : ['', 'hit', 'r2'][color[i] + 1], lab: color[i] < 0 ? '–' : color[i] })), edges.map(([x, y]) => ({ a: x, b: y, c: (x === a && y === b) || (x === b && y === a) ? (bad ? 'bad' : 'on') : '' }))), L('queue', wait.map(names), 'queue')];
    s(4, `${asLetters(n)} No node has a colour. The two ends of each link must get different colours.`, show(), [['n', n]]);
    for (let st = 0; st < n; st++) {
      if (color[st] !== -1) continue; color[st] = 0; const queue = [st]; wait = [st];
      s(7, `${names(st)} has no colour, so a new piece starts here. Its first colour is free: take 0.`, show(), [['s', names(st)]]);
      for (let head = 0; head < queue.length; head++) {
        const a = queue[head], ca = color[a]; wait = queue.slice(head + 1);
        for (const b of near[a]) {
          const cb = color[b], q = `${names(a)} has colour ${ca}. Its neighbour ${names(b)} has ${cb < 0 ? 'no colour yet' : `colour ${cb}`}. What now?`, o = [`It must get the other colour`, 'All fine, the colours differ', 'A clash: two groups are not possible'], v = [['a', names(a)], ['b', names(b)]];
          if (cb === ca) { s(12, `${names(a)}–${names(b)}: both have colour ${ca}. Each colour was forced from ${names(st)} on, so no other choice helps. Return false.`, show(a, b, true), v, Object.assign({ end: true }, once('clash', q, o[2], o[1], 'Give one of them another colour'))); F.res = false; return F; }
          if (cb < 0) { color[b] = 1 - ca; queue.push(b); wait.push(b); s(13, `${names(a)}–${names(b)}: ${names(a)} has ${ca}, so ${names(b)} must get ${1 - ca}. It joins the queue.`, show(a, b), v, once('new', q, o[0], 'It may take any colour')); }
          else s(12, `${names(a)}–${names(b)}: the colours are ${ca} and ${cb}. They differ, so this link is fine.`, show(a, b), v, once('fine', q, o[1], o[2]));
        }
      }
    }
    wait = []; s(17, 'Every node has a colour, and no link joins two equal ones. Two groups are possible: return true.', show(), [], { end: true }); F.res = true; return F;
  },
};

// ---------- bridges (Tarjan) ----------
OWN.bridges = {
  fn: 'findBridges',
  code: [
    'function findBridges(n, edges) {',
    '  const near = Array.from({ length: n }, () => []);',
    '  edges.forEach(([a, b], id) => { near[a].push([b, id]); near[b].push([a, id]); });',
    '  const num = Array(n).fill(-1);        // order of the visit, -1 = not visited',
    '  const low = Array(n).fill(-1);        // smallest number this part can reach',
    '  const bridges = [];',
    '  let count = 0;',
    '  const visit = (a, from) => {          // from = the edge we came by',
    '    num[a] = low[a] = count++;',
    '    for (const [b, id] of near[a]) {',
    '      if (id === from) continue;        // skip this edge only, not the node',
    '      if (num[b] !== -1) { low[a] = Math.min(low[a], num[b]); continue; }',
    '      visit(b, id);',
    '      low[a] = Math.min(low[a], low[b]);     // what b reaches, a reaches too',
    '      if (low[b] > num[a]) bridges.push(edges[id]);',
    '    }',
    '  };',
    '  for (let a = 0; a < n; a++) if (num[a] === -1) visit(a, -1);',
    '  return bridges;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges), same: DSA.same.unordered,
  presets: [{ n: 4, edges: [[0, 1], [1, 2], [2, 3], [3, 1]] }, { n: 3, edges: [[0, 1], [0, 1], [1, 2]] }, { n: 5, edges: [[0, 1], [2, 3], [3, 4], [4, 2]] }],
  gen: () => { const n = 2 + rnd(4), edges = []; for (let k = rnd(8); k > 0; k--) { const a = rnd(n), b = (a + 1 + rnd(n - 1)) % n; edges.push([a, b]); } return { n, edges }; },
  tests: [[{ n: 1, edges: [] }, []], [{ n: 2, edges: [[0, 1]] }, [[0, 1]]], [{ n: 2, edges: [[0, 1], [1, 0]] }, []], [{ n: 4, edges: [[2, 3], [0, 1]] }, [[0, 1], [2, 3]]]],
  // Slow and independent: take each edge away and test if its two ends are still connected.
  brute: d => d.edges.filter(([a, b], k) => { const seen = new Set([a]); for (let i = 0; i < d.n; i++) d.edges.forEach(([x, y], j) => { if (j === k) return; if (seen.has(x)) seen.add(y); if (seen.has(y)) seen.add(x); }); return !seen.has(b); }),
  run(d) {
    const { n, edges } = d, near = Array.from({ length: n }, () => []), num = Array(n).fill(-1), low = Array(n).fill(-1), found = [], open = [], F = [], s = rec(F), once = asker(); let count = 0; edges.forEach(([a, b], id) => { near[a].push([b, id]); near[b].push([a, id]); });
    const nm = id => edges[id].map(names).join('–'), kind = [];
    const show = (a = -1, id = -1) => [GR('below each node: num | low. Green = bridge', ring(n, i => ({ c: i === a ? 'on' : open.includes(i) ? 'sel' : num[i] >= 0 ? 'pre' : '', lab: num[i] < 0 ? '' : `${num[i]} | ${low[i]}` })), edges.map(([x, y], k) => ({ a: x, b: y, c: found.includes(k) ? 'hit' : k === id ? 'on' : kind[k] || '' }))), L('path (open calls)', open.map(names), 'stack')];
    const v = (a, b) => [['a', names(a)], ['num[a]', num[a]], ['low[a]', low[a]]].concat(b === undefined ? [] : [['b', names(b)], ['low[b]', low[b]]]);
    s(7, `${asLetters(n)} num is the order of the visit. low is the smallest number a part can reach without the edge we came by.`, show(), [['n', n]]);
    const visit = (a, from) => {
      num[a] = low[a] = count++; open.push(a); if (from >= 0) kind[from] = 'sel';
      s(9, `${from < 0 ? `Start at ${names(a)}` : `Take ${nm(from)} to ${names(a)}, which is new`}. It gets number ${num[a]}. It knows no older node yet, so low is ${num[a]} too.`, show(a, from), v(a));
      for (const [b, id] of near[a]) {
        if (id === from) continue;
        if (num[b] !== -1) {
          const was = low[a], twin = from >= 0 && edges[from].includes(b); low[a] = Math.min(was, num[b]); if (num[b] > num[a]) continue; kind[id] = 'r2';
          s(12, `${names(a)} has ${twin ? 'a second link' : 'another link'} to ${names(b)}, number ${num[b]}. ${low[a] < was ? `That is a way back to an older node: low of ${names(a)} falls from ${was} to ${low[a]}.` : `Its low is ${was} already, so nothing changes.`}`, show(a, id), v(a, b), low[a] < was ? once('back', `${names(a)} has another link to ${names(b)}, which was visited as number ${num[b]}. What does it tell us?`, `${names(a)} can get back to an older node`, `${nm(id)} is a bridge`, `${names(b)} must be visited again`) : {}); continue;
        }
        visit(b, id); const was = low[a]; low[a] = Math.min(was, low[b]); const cut = low[b] > num[a]; if (cut) found.push(id);
        const q = `Back at ${names(a)} with number ${num[a]}. The part behind ${nm(id)} has low ${low[b]}. Is the edge a bridge?`, yes = 'Yes, that part cannot get back without it', no = 'No, that part has another way back';
        s(cut ? 15 : 14, `Back at ${names(a)}, number ${num[a]}. The part behind ${nm(id)} has low ${low[b]}. ${cut ? `That is bigger than ${num[a]}, so it reaches neither ${names(a)} nor an older node another way. ${nm(id)} is a bridge.` : `So it gets back to number ${low[b]} without this edge: no bridge.${low[a] < was ? ` low of ${names(a)} becomes ${low[a]}.` : ''}`}`, show(a, id), v(a, b), cut ? once('yes', q, yes, no) : once('no', q, no, yes));
      }
      open.pop();
    };
    for (let a = 0; a < n; a++) if (num[a] === -1) visit(a, -1);
    s(19, found.length ? `Every node is done. ${found.length === 1 ? 'The only bridge is' : 'The bridges are'} ${list(found.map(nm))}.` : 'Every node is done. No edge is a bridge.', show(), [['bridges', found.length]], { end: true }); F.res = found.map(k => edges[k]); return F;
  },
};

// ---------- Eulerian path (Hierholzer) ----------
const usesAll = (path, edges) => { const left = edges.map(e => e.join('>')); return path.length === edges.length + 1 && path.every((b, i) => { if (!i) return true; const k = left.indexOf(`${path[i - 1]}>${b}`); if (k < 0) return false; left.splice(k, 1); return true; }); };
OWN.euler = {
  fn: 'eulerPath',
  code: [
    'function eulerPath(n, edges) {',
    '  const next = Array.from({ length: n }, () => []);',
    '  const extra = Array(n).fill(0);             // arrows out minus arrows in',
    '  for (const [a, b] of edges) { next[a].push(b); extra[a]++; extra[b]--; }',
    '  const starts = extra.filter(x => x === 1).length;',
    '  if (starts > 1 || extra.some(x => Math.abs(x) > 1)) return null;',
    '  let start = extra.indexOf(1);               // the only node with one more out',
    '  if (start === -1) start = edges.length ? edges[0][0] : 0;    // a round trip',
    '  const stack = [start], path = [];',
    '  while (stack.length) {',
    '    const a = stack[stack.length - 1];',
    '    if (next[a].length) stack.push(next[a].pop());   // use up one arrow',
    '    else path.push(stack.pop());              // stuck: write the node down',
    '  }',
    '  return path.length === edges.length + 1 ? path.reverse() : null;',
    '}',
  ],
  call: (f, d) => f(d.n, d.edges),
  same: (got, want, d) => (want === null ? got === null : Array.isArray(got) && usesAll(got, d.edges)),   // any path that uses every arrow once
  presets: [{ n: 4, edges: [[0, 1], [1, 2], [2, 0], [0, 3]] }, { n: 3, edges: [[1, 2], [2, 0], [0, 1]] }, { n: 3, edges: [[0, 1], [0, 2]] }],
  gen: () => { const n = 2 + rnd(3), edges = []; if (Math.random() < 0.7) { let a = rnd(n); for (let k = 1 + rnd(6); k > 0; k--) { const b = (a + 1 + rnd(n - 1)) % n; edges.push([a, b]); a = b; } } else for (let k = 1 + rnd(5); k > 0; k--) { const a = rnd(n); edges.push([a, (a + 1 + rnd(n - 1)) % n]); } return { n, edges: edges.sort(() => Math.random() - 0.5) }; },
  tests: [[{ n: 1, edges: [] }, [0]], [{ n: 2, edges: [[1, 0]] }, [1, 0]], [{ n: 3, edges: [[0, 1], [2, 1]] }, null], [{ n: 4, edges: [[0, 1], [1, 0], [2, 3], [3, 2]] }, null], [{ n: 3, edges: [[1, 2], [0, 1]] }, [0, 1, 2]]],
  // Slow and independent: try every way from every start.
  brute: d => { const go = (a, left, way) => { if (!left.length) return way; for (let k = 0; k < left.length; k++) if (left[k][0] === a) { const r = go(left[k][1], left.filter((_, i) => i !== k), way.concat(left[k][1])); if (r) return r; } return null; }; for (let a = 0; a < d.n; a++) { const r = go(a, d.edges, [a]); if (r) return r; } return null; },
  run(d) {
    const { n, edges } = d, next = Array.from({ length: n }, () => []), extra = Array(n).fill(0), used = new Set(), stack = [], path = [], F = [], s = rec(F), once = asker(); edges.forEach(([a, b], k) => { next[a].push(k); extra[a]++; extra[b]--; });
    const show = (at = -1, k = -1, lab) => [GR(lab ? 'below each node: arrows out minus arrows in' : 'graph (grey arrow = used)', ring(n, i => ({ c: i === at ? 'on' : lab && extra[i] ? 'sel' : '', lab: lab ? minus(extra[i]) : '' })), edges.map(([a, b], i) => ({ a, b, dir: true, c: i === k ? 'on' : used.has(i) ? 'out' : '' })))].concat(lab ? [] : [L('stack: the way we stand on', stack.map(names), 'stack'), L('path, written from its end', path.map(names))]);
    s(4, `${asLetters(n)} Count for each node: arrows out minus arrows in. A way that uses every arrow leaves each node as often as it enters it, except at its two ends.`, show(-1, -1, true), [['arrows', edges.length]]);
    const starts = extra.filter(x => x === 1).length;
    if (starts > 1 || extra.some(x => Math.abs(x) > 1)) { const i = extra.findIndex(x => Math.abs(x) > 1), two = extra.map((x, k) => (x === 1 ? names(k) : '')).filter(Boolean); s(6, i >= 0 ? `${names(i)} has the difference ${minus(extra[i])}. Only 1, 0 and −1 are allowed, so no such path exists: return null.` : `${list(two)} have one arrow more going out. A path has only one start, so none exists: return null.`, show(i, -1, true), [['answer', 'null']], Object.assign({ end: true }, once('none', 'Look at the differences below the nodes. Can one path use every arrow?', 'No, too many arrows start in one place', 'Yes, from any node'))); F.res = null; return F; }
    let start = extra.indexOf(1); const free = start < 0; if (free) start = edges.length ? edges[0][0] : 0; stack.push(start); const other = extra.findIndex((x, i) => i !== start && next[i].length);
    s(free ? 8 : 7, free ? `Every node is balanced, so the way is a round trip. It may start at any arrow: take ${names(start)}.` : `${names(start)} has one arrow more going out than coming in. So the path must start at ${names(start)}.`, show(start), [['start', names(start)]], !free && other >= 0 ? once('start', `The difference is ${extra.map((x, i) => `${names(i)} ${minus(x)}`).join(', ')}. Where must the path start?`, `At ${names(start)}, one arrow more goes out`, `At ${names(other)}`, 'Anywhere') : {});
    let back = false;
    while (stack.length) {
      const a = stack[stack.length - 1];
      if (next[a].length) {
        const k = next[a].pop(), b = edges[k][1]; used.add(k); stack.push(b);
        s(12, `${back ? `${names(a)} still has an unused arrow, so walk on from here: take` : 'Take'} ${names(a)}→${names(b)} and use it up. Now we stand at ${names(b)}.`, show(b, k), [['a', names(a)]], back ? once('on', `Back at ${names(a)}, which still has an unused arrow. What now?`, `Walk on from ${names(a)} before writing it down`, `Write ${names(a)} down and go back further`) : {}); back = false;
      } else {
        stack.pop(); path.push(a); const up = stack[stack.length - 1];
        s(13, `${names(a)} has no unused arrow: write it down.${path.length === 1 ? ' The first node written is the end of the path.' : ''}${stack.length ? ` Go back to ${names(up)}.` : ' The stack is empty.'}`, show(a), [['a', names(a)], ['written', path.length]], used.size < edges.length && stack.length ? once('stuck', `We are stuck at ${names(a)}, and some arrows are not used. What now?`, 'Write it down and go back one node', 'Give up: this way was wrong', 'Start again at another node') : {}); back = stack.length > 0;
      }
    }
    const ok = path.length === edges.length + 1; F.res = ok ? path.slice().reverse() : null;
    s(15, ok ? `Turn the written list round: ${F.res.map(names).join(' → ')}. Every arrow is used once.` : `Only ${path.length - 1} of ${edges.length} arrows were used. The others lie in another piece, so no such path exists: return null.`, show(), [['written', path.length]], { end: true }); return F;
  },
};

// The cheapest way between two nodes, for the versions of Dijkstra and Floyd–Warshall that give back the way.
const cheapWay = {
  gen: () => { const d = OWN.dijkstra.gen(); return Object.assign(d, { goal: rnd(d.n) }); },
  tests: [[{ n: 1, edges: [], start: 0, goal: 0 }, [0]], [{ n: 2, edges: [[1, 0, 3]], start: 0, goal: 1 }, []], [{ n: 3, edges: [[0, 1, 9], [0, 2, 1], [2, 1, 1]], start: 0, goal: 1 }, [0, 2, 1]]],
  // Several ways can be cheapest: compare the two ends and the cost.
  same: (got, want, d) => { const sum = p => p.slice(1).reduce((t, b, i) => { const e = d.edges.find(x => x[0] === p[i] && x[1] === b); return e ? t + e[2] : NaN; }, 0); return got.length && want.length ? got[0] === d.start && got[got.length - 1] === d.goal && sum(got) === sum(want) : got.length === want.length; },
  brute: d => { let best = Infinity, way = []; const go = (a, sum, used) => { if (a === d.goal && sum < best) { best = sum; way = used; } d.edges.forEach(([x, b, w]) => { if (x === a && !used.includes(b)) go(b, sum + w, used.concat(b)); }); }; go(d.start, 0, [d.start]); return way; },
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
    const { n, edges } = d, once = asker(), F = [], s = rec(F), to = Array.from({ length: n }, () => []), from = Array.from({ length: n }, () => []), seen = new Set(), order = [], placed = new Set(), groups = [], path = [], word = l => l.map(names).join(', '), ink = ['hit', 'r2', 'sel'];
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
      s(9, `${why} So ${names(a)} is done: write it down as number ${order.length}.`, show(a), [['a', names(a)], ['done', order.length]], to[a].length ? once('done', `${names(a)} leads only to nodes that were visited. When do we write ${names(a)} down?`, 'Now, all its ways are done', 'We did when we arrived', 'In the second round') : {});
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
      g.push(a); s(17, `${names(a)} is the next one without a group, so it starts group ${groups.length}. ${open.length ? 'Who else leads here?' : from[a].length ? `Only ${word(from[a])} lead${from[a].length === 1 ? 's' : ''} here, and ${from[a].length === 1 ? 'it has' : 'they have'} a group already. So ${names(a)} stays alone.` : `No arrow leads to ${names(a)}, so it stays alone.`}`, show(a), [['a', names(a)], ['group', names(a)]], groups.length > 1 ? once('next', `Against the arrows, no new node is left to reach from group ${groups.length - 1}. What does this mean?`, 'The group is complete', 'Every node has a group') : {}); g.pop();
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
      s(4, `${nums[right]} comes in. The sum is ${sum}. ${sum > limit ? `That is over ${limit}, so the window must shrink.` : `The limit is ${limit}, so the window is fine.`}`, show(right, sum > limit ? 'bad' : ''), vars(right), right ? { ask: { q: `The sum is ${sum - nums[right]} and the limit is ${limit}. Now ${nums[right]} comes in. What happens next?`, right: sum > limit ? 'the left end must move' : 'nothing has to leave', wrong: [sum > limit ? 'nothing has to leave' : 'the left end must move', 'the window starts again from index 0'] } } : {});
      while (sum > limit) {
        const x = nums[left], was = left, ask = { q: `The value at index ${was} goes out. Can a later window start at index ${was} again?`, right: 'no, every longer piece from there is too big as well', wrong: ['yes, as soon as small values come', 'yes, but only after a full pass'] }; sum -= x; left++;
        s(7, `${x} goes out on the left. The sum is ${sum}, ${sum > limit ? `still over ${limit}` : `not over ${limit}`}. Index ${was} is finished: a longer piece from there is too big too.${left > right ? ' The window is empty now.' : ''}`, show(right, sum > limit ? 'bad' : ''), vars(right), { ask });
      }
      const len = right - left + 1, up = len > best; best = Math.max(best, len);
      s(9, up ? `The window has length ${len}. That is a new best.` : `The window has length ${len}. The best stays ${best}.`, show(right, up ? 'hit' : ''), vars(right));
    }
    s(11, best ? `The longest piece with a sum of at most ${limit} has length ${best}.` : `No single value fits under ${limit}. The answer is 0.`, [A('nums', nums)], [['best', best]], { end: true }); F.res = best; return F;
  },
};

// ---------- prefix sums ----------
OWN.prefix = {
  fn: 'RangeSum',
  code: [
    'class RangeSum {',
    '  constructor(nums) {',
    '    this.pre = [0];                          // pre[i]: sum of the first i values',
    '    for (const x of nums) this.pre.push(this.pre[this.pre.length - 1] + x);',
    '  }',
    '  sum(left, right) {                         // both ends belong to the range',
    '    return this.pre[right + 1] - this.pre[left];',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d), presets: [{ init: [[4, 1, 6, -2, 5]], ops: [['sum', 1, 3], ['sum', 0, 4], ['sum', 2, 2]] }, { init: [[3, 3, -6, 8]], ops: [['sum', 0, 2], ['sum', 3, 3]] }, { init: [[9]], ops: [['sum', 0, 0]] }],
  gen: () => { const n = 1 + rnd(7); return { init: [R(n, -9, 9)], ops: Array.from({ length: 1 + rnd(4) }, () => { const a = rnd(n), b = rnd(n); return ['sum', Math.min(a, b), Math.max(a, b)]; }) }; },
  tests: [[{ init: [[5]], ops: [['sum', 0, 0]] }, [5]], [{ init: [[2, -2, 7]], ops: [['sum', 0, 1], ['sum', 1, 2]] }, [0, 5]], [{ init: [[1, 1, 1, 1]], ops: [['sum', 0, 3], ['sum', 3, 3]] }, [4, 1]]],
  brute: d => d.ops.map(([, l, r]) => d.init[0].slice(l, r + 1).reduce((x, y) => x + y, 0)),
  run(d) {
    const nums = d.init[0], pre = [0], F = [], s = rec(F), res = [], neg = x => (x < 0 ? `(${x})` : x);
    const show = (l, r, lo, hi) => [A('nums', nums, { cls: i => (i >= l && i <= r ? 'sel' : '') }), A('pre (pre[i] = sum of the first i values)', pre, { cls: i => (i === hi ? 'hit' : i === lo ? 'bad' : '') })];
    s(3, 'pre starts with 0: the sum of no values. So pre will have one place more than nums.', show(0, -1, -1, 0), [['pre.length', 1]]);
    nums.forEach((x, i) => { const last = pre[i]; pre.push(last + x); s(4, `Take ${x}: ${last} + ${neg(x)} = ${last + x}. So pre[${i + 1}] is the sum of the first ${i ? i + 1 + ' values' : 'value'}.`, show(0, i, -1, i + 1), [['x', x], ['pre.length', pre.length]]); });
    d.ops.forEach(([, l, r], k) => {
      const hi = pre[r + 1], lo = pre[l], v = hi - lo, len = r - l + 1; res.push(v);
      const ask = !k ? { q: `Sum of the values from index ${l} to ${r}, both included. Which subtraction gives it?`, right: `pre[${r + 1}] − pre[${l}]`, wrong: [`pre[${r}] − pre[${l}]`, `pre[${r + 1}] − pre[${l + 1}]`] }
        : !l ? { q: `The next range starts at index 0. What do we take away from pre[${r + 1}]?`, right: 'pre[0], and that is 0', wrong: ['pre[1], the first value', 'pre[−1], so this needs an extra if'] }
          : { q: `The next range has ${len} value${len === 1 ? '' : 's'}. What does this question cost?`, right: 'two reads and one subtraction, as always', wrong: ['one addition for each value in the range', 'one pass over pre'] };
      s(7, `sum(${l}, ${r}): pre[${r + 1}] = ${hi} holds everything up to index ${r}. pre[${l}] = ${lo} is the part before index ${l}. ${hi} − ${neg(lo)} = ${v}.`, show(l, r, l, r + 1), [['left', l], ['right', r], ['answer', v]], { ask });
    });
    s(7, `The answers are ${res.join(', ')}. Every question took one subtraction, for short and for long ranges.`, show(0, -1, -1, -1), [], { end: true }); F.res = res; return F;
  },
};

// ---------- Kadane ----------
OWN.kadane = {
  fn: 'maxSubArray',
  code: [
    'function maxSubArray(nums) {                 // at least one value',
    '  let cur = nums[0], best = nums[0];         // cur: best sum that ends right here',
    '  for (let i = 1; i < nums.length; i++) {',
    '    cur = Math.max(nums[i], cur + nums[i]);  // start again here, or extend',
    '    best = Math.max(best, cur);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [3, -5, 4, -1, 6, -7, 2] }, { nums: [-4, -2, -6] }, { nums: [5, -2, 4] }],
  gen: () => ({ nums: R(1 + rnd(8), -9, 9) }), tests: [[{ nums: [-7] }, -7], [{ nums: [2, 3] }, 5], [{ nums: [4, -9, 1, 1, 1] }, 4]],
  brute: d => { let b = -Infinity; d.nums.forEach((_, i) => { for (let j = i + 1; j <= d.nums.length; j++) b = Math.max(b, d.nums.slice(i, j).reduce((x, y) => x + y, 0)); }); return b; },
  run(d) {
    const { nums } = d, F = [], s = rec(F), low = Math.min(...nums), neg = x => (x < 0 ? `(${x})` : x); let cur = nums[0], best = cur, from = 0, win = [0, 0]; const curs = [cur];
    const show = (i, c) => [A('nums (violet = the piece that ends here)', nums, { cls: k => (k >= from && k <= i ? c || 'sel' : '') }), A('cur at each index (green = best)', nums.map((_, k) => (k < curs.length ? curs[k] : '')), { cls: k => (k === win[1] ? 'hit' : '') })];
    s(2, `Only [${nums[0]}] ends at index 0. So cur and best both start with ${nums[0]}.`, show(0), [['cur', cur], ['best', best]]);
    for (let i = 1; i < nums.length; i++) {
      const x = nums[i], old = cur, ext = old + x, again = x > ext, was = best; cur = Math.max(x, ext); if (again) from = i; curs.push(cur); const up = cur > best; best = Math.max(best, cur); if (up) win = [from, i];
      const ask = x === low && !up && ext > x ? { q: `cur is ${old}, best is ${was}, and ${x} comes. What happens to the two?`, right: `cur falls to ${cur}, best stays ${was}`, wrong: [`both fall to ${cur}`, `best falls to ${cur}, cur stays ${old}`] }
        : { q: `The best sum that ends just before is ${old}. Now ${x} comes. What is best here?`, right: again ? `start again: cur = ${x}` : `extend: cur = ${ext}`, wrong: [again ? `extend: cur = ${ext}` : `start again: cur = ${x}`, `leave ${x} out: cur stays ${old}`] };
      s(5, `${again ? `${old} + ${neg(x)} = ${ext} is less than ${x} alone. The old sum only hurts: start again, cur = ${x}.` : `${old} + ${neg(x)} = ${ext} is ${ext === x ? 'as good as' : 'more than'} ${x} alone. Extend: cur = ${ext}.`} ${up ? `That is a new best.` : `best stays ${best}.`}`, show(i), [['i', i], ['cur', cur], ['best', best]], { ask });
    }
    s(7, `The biggest sum is ${best}: the piece [${nums.slice(win[0], win[1] + 1).join(', ')}].`, [A('nums (green = the best piece)', nums, { cls: k => (k >= win[0] && k <= win[1] ? 'hit' : '') }), show(-1)[1]], [['best', best]], { end: true }); F.res = best; return F;
  },
};

// ---------- Dutch national flag ----------
OWN.flag = {
  fn: 'sortColors',
  code: [
    'function sortColors(nums) {                // only the values 0, 1 and 2',
    '  let low = 0, mid = 0, high = nums.length - 1;',
    '  while (mid <= high) {                    // mid to high is still unknown',
    '    if (nums[mid] === 0) {',
    '      [nums[low], nums[mid]] = [nums[mid], nums[low]];',
    '      low++; mid++;',
    '    } else if (nums[mid] === 1) {',
    '      mid++;',
    '    } else {',
    '      [nums[mid], nums[high]] = [nums[high], nums[mid]];',
    '      high--;                              // mid stays: the new value is unknown',
    '    }',
    '  }',
    '  return nums;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [1, 2, 0, 0, 2, 1, 0] }, { nums: [2, 1, 0] }, { nums: [1, 1, 1] }],
  gen: () => ({ nums: R(1 + rnd(8), 0, 2) }), tests: [[{ nums: [] }, []], [{ nums: [1, 2, 0] }, [0, 1, 2]], [{ nums: [2, 2, 0, 0, 1] }, [0, 0, 1, 2, 2]]],
  brute: d => d.nums.slice().sort((x, y) => x - y),
  run(d) {
    const a = d.nums.slice(), F = [], s = rec(F); let low = 0, mid = 0, high = a.length - 1;
    const show = () => [A('green 0s, violet 1s, blue 2s, plain = unknown', a, { cls: i => (i < low ? 'hit' : i < mid ? 'sel' : i > high ? 'r2' : ''), ptrs: [{ n: 'low', i: low, c: 'p1' }, { n: 'mid', i: mid, c: 'p2' }, { n: 'high', i: high, c: 'p3' }].filter(p => p.i >= 0 && p.i < a.length) })];
    const vars = () => [['low', low], ['mid', mid], ['high', high]], opts = ['only mid moves', 'swap with low, then low and mid move', 'swap with high, then only high moves'];
    s(2, a.length ? 'All values are unknown. 0s will stand before low, 2s after high. mid reads the unknown part.' : 'The list is empty, so it is sorted.', show(), vars());
    while (mid <= high) {
      const x = a[mid], right = opts[x === 1 ? 0 : x === 0 ? 1 : 2], ask = { q: `The value at mid is ${x}. What happens?`, right, wrong: opts.filter(o => o !== right) };
      if (x === 0) { const y = a[low], same = low === mid; [a[low], a[mid]] = [a[mid], a[low]]; low++; mid++; s(6, same ? `A 0 at mid. low stands here too, so it is in its place. low and mid move on.` : `A 0 at mid: swap it with the ${y} at low. That ${y} was read before, so mid may move on too.`, show(), vars(), { ask }); }
      else if (x === 1) { mid++; s(8, `A 1 at mid stands right already, behind the 0s. Only mid moves.`, show(), vars(), { ask }); }
      else { const y = a[high], same = high === mid; [a[mid], a[high]] = [a[high], a[mid]]; high--; s(11, same ? `A 2 at mid, and nothing unknown is left after it. high moves left.` : `A 2 at mid: swap it with the ${y} at high. Nobody has read that ${y} yet, so mid must stay.`, show(), vars(), { ask }); }
    }
    s(14, `mid has passed high, so nothing is unknown. Sorted: [${a.join(', ')}].`, show(), vars(), { end: true }); F.res = a; return F;
  },
};

// ---------- Boyer–Moore majority vote ----------
OWN.vote = {
  fn: 'majority',
  code: [
    'function majority(nums) {           // one value fills more than half',
    '  let cand = null, count = 0;',
    '  for (const x of nums) {',
    '    if (count === 0) cand = x;      // nobody is left: x is the new candidate',
    '    count += x === cand ? 1 : -1;   // one more copy, or a pair cancels',
    '  }',
    '  return cand;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [5, 5, 2, 8, 2, 5, 5] }, { nums: [1, 3, 3] }, { nums: [6] }],
  gen: () => { const m = 1 + rnd(5), n = 1 + rnd(8), k = Math.floor(n / 2) + 1, a = Array(k).fill(m).concat(R(n - k, 1, 5)); for (let i = n - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return { nums: a }; },
  tests: [[{ nums: [4] }, 4], [{ nums: [1, 2, 2] }, 2], [{ nums: [7, 7, 3, 3, 7] }, 7]],
  brute: d => d.nums.find(x => d.nums.filter(y => y === x).length * 2 > d.nums.length),
  run(d) {
    const { nums } = d, F = [], s = rec(F), out = new Set(); let cand = null, wait = [];
    const show = i => [A('nums (violet = copies of the candidate, grey = cancelled)', nums, { cls: k => (out.has(k) ? 'out' : wait.includes(k) ? 'sel' : ''), ptrs: i < 0 ? [] : [{ n: 'x', i, c: 'p1' }] })];
    const vars = () => [['cand', String(cand)], ['count', wait.length]], opts = ['the count goes up', 'the two cancel, the count goes down', 'it becomes the new candidate'];
    s(2, `One value fills more than half of these ${nums.length} place${nums.length === 1 ? '' : 's'}. Let two different values cancel each other and see who is left.`, show(-1), vars());
    nums.forEach((x, i) => {
      const kind = !wait.length ? 2 : x === cand ? 0 : 1, ask = i ? { ask: { q: `The candidate is ${cand} and the count is ${wait.length}. Now ${x} comes. What happens?`, right: opts[kind], wrong: opts.filter((_, k) => k !== kind) } } : {};
      if (kind === 1) { out.add(wait.pop()); out.add(i); s(5, `${x} is not ${cand}. One ${cand} and this ${x} cancel each other: count ${wait.length}.${wait.length ? '' : ' The rest starts from zero.'}`, show(i), vars(), ask); }
      else { cand = x; wait.push(i); s(5, kind ? `The count is 0, so ${x} is the new candidate, with count 1.` : `Another ${x}. The count goes up to ${wait.length}.`, show(i), vars(), ask); }
    });
    s(7, `${cand} is left. Each cancelled pair held at most one ${cand}, so the majority could not be cancelled completely.`, show(-1), vars(), { end: true }); F.res = cand; return F;
  },
};

// ---------- next permutation ----------
OWN.nextperm = {
  fn: 'nextPermutation',
  code: [
    'function nextPermutation(nums) {',
    '  let i = nums.length - 2;',
    '  while (i >= 0 && nums[i] >= nums[i + 1]) i--;    // find the dip from the right',
    '  if (i >= 0) {',
    '    let j = nums.length - 1;',
    '    while (nums[j] <= nums[i]) j--;                // the smallest one above the dip',
    '    [nums[i], nums[j]] = [nums[j], nums[i]];',
    '  }',
    '  let lo = i + 1, hi = nums.length - 1;',
    '  while (lo < hi) {                                // reverse the tail',
    '    [nums[lo], nums[hi]] = [nums[hi], nums[lo]];',
    '    lo++; hi--;',
    '  }',
    '  return nums;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [1, 4, 6, 5, 3, 2] }, { nums: [5, 3, 1] }, { nums: [2, 7, 2] }],
  gen: () => ({ nums: R(1 + rnd(5), 1, 5) }), tests: [[{ nums: [8] }, [8]], [{ nums: [1, 2] }, [2, 1]], [{ nums: [3, 3, 1] }, [1, 3, 3]], [{ nums: [1, 3, 2, 2] }, [2, 1, 2, 3]]],
  brute: d => { const all = []; const go = (p, r) => { if (!r.length) all.push(p); r.forEach((x, i) => go(p.concat(x), r.filter((_, k) => k !== i))); }; go([], d.nums); const l = [...new Set(all.map(x => x.join()))].sort(); return l[(l.indexOf(d.nums.join()) + 1) % l.length].split(',').map(Number); },
  run(d) {
    const a = d.nums.slice(), n = a.length, F = [], s = rec(F); let i = n - 2; const word = l => l.join(', ');
    const show = (o = {}) => [A('nums (blue = the tail, which never rises)', a, { cls: k => (k === o.dip ? 'on' : k === o.to ? 'hit' : k >= o.tail ? 'r2' : k < o.tail ? 'pre' : ''), ptrs: o.ptrs || [] })];
    s(2, n < 2 ? 'One value has only one order.' : `Look for the next bigger order of [${word(a)}]. Start at the right, where a change costs least.`, show({ tail: n - 1 }), [['i', i]]);
    while (i >= 0 && a[i] >= a[i + 1]) { i--; s(3, `${a[i + 1]} is not smaller than ${a[i + 2]}. So the tail [${word(a.slice(i + 1))}] never rises: no order of it is bigger.`, show({ tail: i + 1 }), [['i', i]]); }
    if (i >= 0) {
      const dip = a[i], tail = a.slice(i + 1); let j = n - 1;
      s(4, `${dip} is smaller than ${a[i + 1]}: this is the dip. The tail is at its biggest already, so ${dip} must grow.`, show({ dip: i, tail: i + 1 }), [['i', i]], i ? { ask: { q: `No order of the tail [${word(tail)}] is bigger. Which place must change now?`, right: `index ${i}, right before the tail`, wrong: ['index 0, the very first one', `index ${n - 1}, the last one`] } } : {});
      while (a[j] <= dip) { j--; s(6, `${a[j + 1]} is not bigger than ${dip}, so it cannot take that place. Go left.`, show({ dip: i, to: j, tail: i + 1 }), [['i', i], ['j', j]]); }
      const big = a[j], others = [...new Set(tail)].filter(x => x !== big), ask = others.length ? { ask: { q: `The dip is ${dip} and the tail is [${word(tail)}]. Which value takes the place of the dip?`, right: `${big}, the smallest one above ${dip}`, wrong: others.length > 1 ? [`${others[0]}, the first one of the tail`, `${others[others.length - 1]}, the last one that is left`] : [`${others[0]}, the other one`] } } : {};
      [a[i], a[j]] = [a[j], a[i]];
      s(7, `${big} is the smallest value above ${dip}: swap them. All right of ${dip} is at most ${dip}, all left of it at least ${big}. So the tail [${word(a.slice(i + 1))}] still never rises.`, show({ dip: i, to: j, tail: i + 1 }), [['i', i], ['j', j]], ask);
    }
    let lo = i + 1, hi = n - 1, first = true;
    while (lo < hi) {
      const x = a[lo], y = a[hi], was = a.slice(i + 1); [a[lo], a[hi]] = [y, x]; lo++; hi--;
      s(12, `${first ? 'Turn the tail round to get its smallest order. ' : ''}Swap ${x} and ${y}: the tail is [${word(a.slice(i + 1))}].`, show({ tail: i + 1 }), [['lo', lo], ['hi', hi]], first ? { ask: { q: `The tail is [${word(was)}]. It never rises. What gives its smallest order in O(n)?`, right: 'reverse it', wrong: ['sort it again', 'leave it as it is'] } } : {}); first = false;
    }
    s(14, i < 0 && n > 1 ? `There was no dip, so this was the biggest order. It starts again with the smallest: [${word(a)}].` : `The next order is [${word(a)}].`, [A('nums', a, { cls: () => 'hit' })], [], { end: true }); F.res = a; return F;
  },
};

// ---------- monotonic stack ----------
OWN.mstack = {
  fn: 'nextBigger',
  code: [
    'function nextBigger(nums) {',
    '  const ans = Array(nums.length).fill(-1);    // -1: no bigger value comes',
    '  const stack = [];                           // indexes that still wait',
    '  for (let i = 0; i < nums.length; i++) {',
    '    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {',
    '      ans[stack.pop()] = nums[i];             // the first bigger one has come',
    '    }',
    '    stack.push(i);',
    '  }',
    '  return ans;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [7, 4, 2, 5, 3, 9, 6] }, { nums: [3, 3, 8] }, { nums: [9, 6, 2] }],
  gen: () => ({ nums: R(1 + rnd(8), 1, 9) }), tests: [[{ nums: [] }, []], [{ nums: [5] }, [-1]], [{ nums: [1, 2, 3] }, [2, 3, -1]], [{ nums: [30, 20, 40] }, [40, 40, -1]]],
  brute: d => d.nums.map((x, i) => { const y = d.nums.slice(i + 1).find(v => v > x); return y === undefined ? -1 : y; }),
  run(d) {
    const { nums } = d, ans = nums.map(() => -1), st = [], F = [], s = rec(F), v = () => st.map(j => nums[j]), list = l => (l.length === 1 ? `only ${l[0]}` : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
    const show = (i, got) => [A('nums (violet = waiting)', nums, { cls: k => (k === i ? 'on' : k === got ? 'hit' : st.includes(k) ? 'sel' : ''), ptrs: i < 0 ? [] : [{ n: 'i', i, c: 'p1' }] }), L('stack (index: value)', st.map(j => `${j}: ${nums[j]}`), 'stack'), A('ans', ans, { cls: k => (k === got ? 'hit' : '') })];
    s(3, 'The stack holds the indexes that wait for a bigger value. Nobody waits yet.', show(-1), [['stack.length', 0]]);
    nums.forEach((x, i) => {
      const w = v(), out = w.filter(y => y < x).reverse(), all = out.length === w.length; let asked = !w.length;
      const ask = () => { if (asked) return {}; asked = true; const right = out.length ? list(out) : 'nobody', o = ['nobody', list([w[w.length - 1]]), w.length > 1 ? list(w.slice().reverse()) : 'the wrong end']; return { ask: { q: `Waiting from bottom to top: ${w.join(', ')}. Now ${x} comes. Who gets an answer?`, right, wrong: [...new Set(o)].filter(y => y !== right && y !== 'the wrong end') } }; };
      while (st.length && nums[st[st.length - 1]] < x) { const a = ask(), j = st.pop(); ans[j] = x; s(6, `${x} is bigger than ${nums[j]} on top. So ${x} is the first bigger value for index ${j}. Pop it.`, show(i, j), [['i', i], ['popped', j]], a); }
      const a = ask(), top = st.length ? nums[st[st.length - 1]] : 0; st.push(i);
      s(8, `${top ? `${top} on top is not smaller than ${x}, so nothing below it is. ` : all && w.length ? 'Nobody is left. ' : ''}Push index ${i}: now ${x} waits too.`, show(i), [['i', i]], a);
    });
    s(10, `${st.length ? `No bigger value came for ${v().join(', ')}, so ${st.length === 1 ? 'its answer stays' : 'their answers stay'} −1. ` : ''}Result: [${ans.join(', ')}].`, show(-1), [], { end: true }); F.res = ans; return F;
  },
};

// ---------- monotonic queue ----------
OWN.mqueue = {
  fn: 'windowMax',
  code: [
    'function windowMax(nums, k) {              // 1 <= k <= nums.length',
    '  const queue = [], out = [];              // queue: indexes, their values fall',
    '  let head = 0;                            // the front; queue.shift() can be slow',
    '  for (let i = 0; i < nums.length; i++) {',
    '    while (queue.length > head && nums[queue[queue.length - 1]] <= nums[i]) {',
    '      queue.pop();                         // older and not bigger: no chance left',
    '    }',
    '    queue.push(i);',
    '    if (queue[head] <= i - k) head++;      // the front has left the window',
    '    if (i >= k - 1) out.push(nums[queue[head]]);',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums, d.k), presets: [{ nums: [4, 2, 6, 5, 1, 3, 2], k: 3 }, { nums: [5, 1, 2], k: 2 }, { nums: [3, 3, 1], k: 2 }],
  gen: () => { const n = 1 + rnd(8); return { nums: R(n, -5, 9), k: 1 + rnd(n) }; }, tests: [[{ nums: [4], k: 1 }, [4]], [{ nums: [9, 8, 7], k: 1 }, [9, 8, 7]], [{ nums: [1, 2, 3, 2], k: 4 }, [3]]],
  brute: d => Array.from({ length: d.nums.length - d.k + 1 }, (_, i) => Math.max(...d.nums.slice(i, i + d.k))),
  run(d) {
    const { nums, k } = d, q = [], out = [], F = [], s = rec(F), list = l => (l.length === 1 ? String(l[0]) : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
    const show = (i, hit) => [A('nums (violet = the window)', nums, { cls: x => (x === hit ? 'hit' : x > i - k && x <= i ? 'sel' : ''), ptrs: i < 0 || i >= nums.length ? [] : [{ n: 'i', i, c: 'p1' }] }), L('queue (index: value)', q.map(x => `${x}: ${nums[x]}`), 'queue'), L('out', out)];
    s(3, `Find the biggest value of every window of ${k}. The queue holds only indexes that can still win.`, show(-1), [['k', k]]);
    nums.forEach((x, i) => {
      const w = q.map(j => nums[j]), drop = []; while (q.length && nums[q[q.length - 1]] <= x) drop.push(nums[q.pop()]); q.push(i);
      const right = drop.length ? list(drop) : 'nobody', ask = w.length && drop.length !== 1 ? { ask: { q: `From front to back the queue holds ${w.join(', ')}. Now ${x} comes. Who can never be the biggest again?`, right, wrong: [...new Set(['nobody', String(w[w.length - 1]), w.length > 1 && drop.length !== w.length ? list(w.slice().reverse()) : 'nobody'])].filter(y => y !== right) } } : {};
      s(8, `${drop.length ? `${list(drop)} ${drop.length > 1 ? 'are' : 'is'} not bigger than ${x} and ${drop.length > 1 ? 'leave' : 'leaves'} the window earlier: drop ${drop.length > 1 ? 'them' : 'it'}. ` : w.length ? `${w[w.length - 1]} at the back is bigger than ${x}. But ${x} stays longer, so it may win later. ` : ''}Put ${x} at the back.`, show(i), [['i', i]], ask);
      if (q[0] <= i - k) { const o = q.shift(); s(9, `The window starts at index ${i - k + 1} now. Index ${o} is outside, so the front leaves. ${nums[q[0]]} is the new front.`, show(i, q[0]), [['i', i], ['i − k', i - k]], { ask: { q: `The window goes from index ${i - k + 1} to ${i}. The front is index ${o} with value ${nums[o]}. What now?`, right: 'the front is too old, it leaves', wrong: [`${nums[o]} is still the biggest one`, 'empty the whole queue'] } }); }
      if (i >= k - 1) { out.push(nums[q[0]]); s(10, `The window [${nums.slice(i - k + 1, i + 1).join(', ')}] is full. Its biggest value is at the front: ${nums[q[0]]}.`, show(i, q[0]), [['i', i], ['front', nums[q[0]]]]); }
    });
    s(12, `The biggest values are [${out.join(', ')}]. Each index went in once and left at most once.`, show(nums.length + k), [], { end: true }); F.res = out; return F;
  },
};

// ---------- expand around the centre ----------
OWN.centre = {
  fn: 'longestPalindrome',
  code: [
    'function longestPalindrome(s) {',
    '  let start = 0, len = 0;',
    '  const grow = (l, r) => {                 // l and r begin at the middle',
    '    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }',
    '    // l and r are one step too far now: the piece is l + 1 to r - 1',
    '    if (r - l - 1 > len) { start = l + 1; len = r - l - 1; }',
    '  };',
    '  for (let i = 0; i < s.length; i++) {',
    '    grow(i, i);                            // the middle is a letter',
    '    grow(i, i + 1);                        // the middle is a gap',
    '  }',
    '  return s.slice(start, start + len);',
    '}',
  ],
  call: (f, d) => f(d.s), presets: [{ s: 'cabbad' }, { s: 'xyxz' }, { s: 'aaaa' }],
  gen: () => ({ s: letters(1 + rnd(7), 'aab') }), tests: [[{ s: '' }, ''], [{ s: 'q' }, 'q'], [{ s: 'abba' }, 'abba'], [{ s: 'noon!' }, 'noon']],
  brute: d => { const s = d.s, pal = t => t === [...t].reverse().join(''); for (let n = s.length; n > 0; n--) for (let i = 0; i + n <= s.length; i++) if (pal(s.slice(i, i + n))) return s.slice(i, i + n); return ''; },
  run(d) {
    const t = d.s, n = t.length, F = [], s = rec(F); let start = 0, len = 0; const word = k => `${k} letter${k === 1 ? '' : 's'}`;
    const show = (a, b, c) => [A('s (green = the best so far)', [...t], { cls: k => (k >= a && k < b ? c : k >= start && k < start + len ? 'hit' : '') })];
    s(2, `Every letter is a middle, and so is every gap between two letters. Grow from each one.`, show(0, 0), [['start', 0], ['len', 0]]);
    for (let i = 0; i < n; i++) for (const gap of [0, 1]) {
      if (gap && i + 1 >= n) { s(10, `After "${t[i]}" the text ends, so there is no gap left to try.`, show(0, 0), [['i', i], ['len', len]]); continue; }
      let l = i, r = i + gap; while (l >= 0 && r < n && t[l] === t[r]) { l--; r++; }
      const got = r - l - 1, up = got > len, where = gap ? `the gap between "${t[i]}" and "${t[i + 1]}"` : `"${t[i]}" at index ${i}`, stop = l < 0 || r >= n ? 'the text ends there' : `"${t[l]}" and "${t[r]}" differ`;
      if (up) { start = l + 1; len = got; }
      const right = got ? word(got) : 'none, it cannot even start', wrong = [...new Set(['none, it cannot even start', word(1), word(2), word(3), word(got + 2)])].filter(x => x !== right && (gap ? x !== word(1) && x !== word(3) : x !== word(2) && !x.startsWith('none'))).slice(0, 2);
      s(up ? 6 : 4, `Middle: ${where}. ${got ? `It grows to "${t.slice(l + 1, r)}", then ${stop}.` : `${stop[0].toUpperCase() + stop.slice(1)}, so it cannot start.`} ${up ? `New best: ${word(len)}.` : `The best stays ${len}.`}`, show(l + 1, r, up ? 'hit' : 'sel'), [['l', l], ['r', r], ['len', len]], i || gap ? { ask: { q: `The middle is ${where}. How long is the biggest palindrome around it?`, right, wrong } } : {});
    }
    s(12, n ? `All middles are done. The longest palindrome is "${t.slice(start, start + len)}".` : 'The text is empty, and so is the answer.', show(0, 0), [['start', start], ['len', len]], { end: true }); F.res = t.slice(start, start + len); return F;
  },
};

// ---------- sweep line ----------
OWN.sweep = {
  fn: 'roomsNeeded',
  code: [
    'function roomsNeeded(meetings) {                      // start < end in each one',
    '  const events = [];',
    '  for (const [start, end] of meetings) {',
    '    events.push([start, 1], [end, -1]);',
    '  }',
    '  events.sort((x, y) => x[0] - y[0] || x[1] - y[1]);   // same time: ends first',
    '  let running = 0, best = 0;',
    '  for (const [time, change] of events) {',
    '    running += change;',
    '    best = Math.max(best, running);',
    '  }',
    '  return best;',
    '}',
  ],
  call: (f, d) => f(d.meetings), presets: [{ meetings: [[1, 6], [2, 4], [4, 8], [6, 9]] }, { meetings: [[3, 5], [1, 3], [5, 8]] }, { meetings: [[0, 9], [1, 2], [3, 4]] }],
  gen: () => ({ meetings: Array.from({ length: 1 + rnd(5) }, () => { const a = rnd(10); return [a, a + 1 + rnd(5)]; }) }),
  tests: [[{ meetings: [] }, 0], [{ meetings: [[1, 3], [3, 5]] }, 1], [{ meetings: [[1, 9], [2, 4], [3, 6], [5, 7]] }, 3]],
  // Slow and independent: at every start, count the meetings that run at that moment.
  brute: d => Math.max(0, ...d.meetings.map(([a]) => d.meetings.filter(([x, y]) => x <= a && a < y).length)),
  run(d) {
    const m = d.meetings, F = [], s = rec(F), live = new Set(), ev = m.flatMap(([a, b], k) => [[a, 1, k], [b, -1, k]]), lo = Math.min(...m.map(x => x[0])), hi = Math.max(...m.map(x => x[1])); let sorted = false;
    const name = e => `${e[0]}: ${e[1] > 0 ? '+1' : '−1'}`, word = k => `${k} meeting${k === 1 ? '' : 's'}`;
    const show = (at = -1) => { const now = at < 0 ? null : ev[at];
      return m.length ? [TM('meetings (marked = running)', m.map(([a, b], k) => ({ a, b, c: live.has(k) ? 'on' : '', lab: `[${a}, ${b}]` })), lo, hi, now ? now[0] : null), L(sorted ? 'events by time' : 'events', ev.map((e, i) => (i === at ? '▶ ' : '') + name(e)))] : [L('meetings', [])]; };
    s(4, m.length ? `Each meeting makes two events: +1 at its start, −1 at its end. That is ${ev.length} events. Between two events nothing changes.` : 'There are no meetings, so there are no events.', show(), [['events', ev.length]]);
    ev.sort((x, y) => x[0] - y[0] || x[1] - y[1]); sorted = true;
    const tie = ev.find((e, i) => i && e[1] > 0 && ev[i - 1][1] < 0 && ev[i - 1][0] === e[0]);
    let r2 = 0, bad = 0; ev.slice().sort((x, y) => x[0] - y[0] || y[1] - x[1]).forEach(e => { r2 += e[1]; bad = Math.max(bad, r2); }); r2 = 0; let good = 0; ev.forEach(e => { r2 += e[1]; good = Math.max(good, r2); });
    s(6, tie ? `Sort by time. At time ${tie[0]} one meeting ends and one starts: the end comes first, so its room is free again.${bad > good ? ` With starts first we would count ${bad} rooms, one too many.` : ''}` : 'Sort by time. When an end and a start have the same time, the end would come first.', show(), [['events', ev.length]], tie ? { ask: { q: `At time ${tie[0]} one meeting ends and another one starts. Which event must come first?`, right: 'the end, its room can be used again', wrong: ['the start, or we miss a meeting', 'the one that came first in the input'] } } : {});
    let run = 0, best = 0;
    ev.forEach((e, i) => {
      const was = run, old = best; if (e[1] > 0) live.add(e[2]); else live.delete(e[2]); run += e[1]; best = Math.max(best, run); const vars = [['time', e[0]], ['running', run], ['best', best]];
      if (e[1] < 0) s(9, `Time ${e[0]}: a meeting ends and gives its room back. ${word(run)} still run${run === 1 ? 's' : ''}. best stays ${best}.`, show(i), vars);
      else s(10, `Time ${e[0]}: a meeting starts, so ${word(run)} run${run === 1 ? 's' : ''} now. ${run > old ? `Never so many before: best = ${best}.` : `We had ${old} room${old === 1 ? '' : 's'} already, and one is free. best stays ${best}.`}`, show(i), vars, i ? { ask: { q: `Time ${e[0]}: a meeting starts while ${was} run${was === 1 ? 's' : ''}. We have ${old} room${old === 1 ? '' : 's'} so far. Do we need one more?`, right: run > old ? 'yes, all rooms are busy' : 'no, a room is free', wrong: [run > old ? 'no, a room is free' : 'yes, all rooms are busy', 'yes, each meeting needs its own room'] } } : {});
    });
    s(12, `At most ${word(best)} ran at the same time. So ${best} room${best === 1 ? ' is' : 's are'} needed, and also enough.`, show(), [['best', best]], { end: true }); F.res = best; return F;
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
      diff[from] += add; s(4, `Update ${k + 1}: add ${add} to index ${from} up to ${to}. Write ${add} at the start, index ${from}.`, show(from, 'hit'), v, { ask: { q: `Add ${add} to ${to - from + 1} place${to === from ? '' : 's'}. How many places of diff do we write?`, right: 'two, for a range of any length', wrong: ['one for each place of the range', 'all places from the start to the end of diff'] } });
      diff[to + 1] -= add; s(5, `Index ${to} is the last one of this range. So take ${add} away at index ${to + 1}.`, show(to + 1, 'bad'), v, { ask: { q: `The range goes from index ${from} to ${to}, and both belong to it. Where does the change stop?`, right: `at index ${to + 1}`, wrong: [`at index ${to}`, `at index ${to + 2}`] } });
    });
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const was = sum; sum += diff[i]; out.push(sum);
      s(11, diff[i] ? `diff[${i}] is ${diff[i]}: the sum goes from ${was} to ${sum}. So index ${i} gets ${sum}.` : `diff[${i}] is 0: nothing begins or stops here. Index ${i} also gets ${sum}.`, [A('diff', diff, { cls: x => (x === i ? 'on' : x < i ? 'pre' : '') }), A('out', out, { cls: x => (x === i ? 'hit' : '') })], [['i', i], ['sum', sum]], !i ? {} : { ask: { q: `The running sum is ${was}, and diff[${i}] is ${diff[i]}. Which value does index ${i} get?`, right: String(sum), wrong: [...new Set([diff[i], was, sum + 1, sum - 1, sum + 2])].filter(x => x !== sum).slice(0, 2).map(String) } });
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
      s(3, x === i + 1 ? `Index ${i} holds ${x}, its own value. Go on.` : `Index ${i} holds ${x}, but index ${x - 1} has a ${x} already. This one is a copy, so leave it here.`, show(i), [['i', i]], x === i + 1 ? {} : { ask: { q: `Index ${i} holds ${x}, and index ${x - 1} already holds a ${x}. What now?`, right: 'leave the copy here and move i', wrong: ['swap the two anyway', 'stop, the array is broken'] } });
    }
    for (let i = 0; i < n; i++) if (nums[i] !== i + 1) { missing.push(i + 1); s(10, `Second walk: index ${i} should hold ${i + 1}, but it holds ${nums[i]}. So ${i + 1} is missing.`, [A('nums', nums, { cls: x => (x === i ? 'bad' : x < i ? 'pre' : '') }), L('missing', missing)], [['i', i]], { ask: { q: `The swaps are over. Index ${i} holds ${nums[i]}, not ${i + 1}. What does that tell us?`, right: `${i + 1} is nowhere in the array`, wrong: [`${i + 1} stands further to the right`, `${nums[i]} is missing`] } }); }
    s(12, !n ? 'The list is empty, so nothing is missing.' : missing.length ? `Missing: ${missing.join(', ')}.` : `Every place holds its own value, so nothing is missing.`, [A('nums', nums, { cls: x => (nums[x] === x + 1 ? 'hit' : 'bad') }), L('missing', missing)], [], { end: true }); F.res = missing; return F;
  },
};

// ---------- interval scheduling ----------
OWN.scheduling = {
  fn: 'mostMeetings',
  code: [
    'function mostMeetings(meetings) {             // start < end in each one',
    '  meetings.sort((x, y) => x[1] - y[1]);       // earliest end first',
    '  let free = -Infinity, count = 0;            // free: when the room is free again',
    '  for (const [start, end] of meetings) {',
    '    if (start >= free) {                      // touching is fine here; if not: >',
    '      count++;',
    '      free = end;',
    '    }',
    '  }',
    '  return count;',
    '}',
  ],
  call: (f, d) => f(d.meetings), presets: [{ meetings: [[1, 9], [8, 10], [3, 6], [2, 4], [4, 7]] }, { meetings: [[1, 5], [4, 7], [6, 10]] }, { meetings: [[2, 6], [3, 5], [4, 8]] }],
  gen: () => ({ meetings: Array.from({ length: 2 + rnd(5) }, () => { const a = rnd(10); return [a, a + 1 + rnd(5)]; }) }),
  tests: [[{ meetings: [] }, 0], [{ meetings: [[1, 2]] }, 1], [{ meetings: [[1, 10], [2, 3], [4, 5]] }, 2]],
  // Slow and independent: every group of meetings in which no two overlap.
  brute: d => { const m = d.meetings; let b = 0; for (let g = 0; g < 1 << m.length; g++) { const t = m.filter((_, i) => g >> i & 1); if (t.every((x, i) => t.every((y, j) => i === j || x[1] <= y[0] || y[1] <= x[0]))) b = Math.max(b, t.length); } return b; },
  run(d) {
    const raw = d.meetings, m = raw.map(x => x.slice()).sort((x, y) => x[1] - y[1]), F = [], s = rec(F), c = m.map(() => ''); let free = -Infinity, count = 0;
    const lo = Math.min(0, ...m.map(x => x[0])), hi = Math.max(1, ...m.map(x => x[1])), name = x => `[${x[0]}, ${x[1]}]`;
    const show = (at, l = m, t = 'by end (green = taken)') => (m.length ? [TM(`meetings, ${t}`, l.map((x, i) => ({ a: x[0], b: x[1], c: l === m ? c[i] || (i === at ? 'on' : '') : '', lab: name(x) })), lo, hi)] : [L('meetings', [])]);
    s(1, m.length ? `One room and ${m.length} meetings. Which ones do we take to fit in as many as possible?` : 'There are no meetings.', show(-1, raw, 'as given'), [['meetings', m.length]]);
    if (m.length) {
      const f = m[0], early = m.reduce((x, y) => (y[0] < x[0] ? y : x)), late = m[m.length - 1], ways = [`${name(early)}, it starts first`, `${name(late)}, it ends last`].filter(x => !x.startsWith(name(f)));
      s(2, `Sort by end. ${name(f)} ends first, so it leaves the most time for the others.`, show(0), [['count', 0]], ways.length ? { ask: { q: 'Which meeting is always a safe first choice?', right: `${name(f)}, it ends first`, wrong: ways } } : {});
    }
    m.forEach((x, i) => {
      const ok = x[0] >= free, extra = i ? { ask: { q: `The room is free again at ${free}. The next meeting is ${name(x)}. Take it?`, right: ok ? 'yes, it does not overlap' : 'no, it starts too early', wrong: [ok ? 'no, it starts too early' : 'yes, it does not overlap', ok ? 'no, it ends too late' : 'yes, and drop the last one'] } } : {};
      if (ok) { const was = free; count++; free = x[1]; c[i] = 'hit'; s(7, i ? `${name(x)} starts at ${x[0]}, and the room is free from ${was}: take it. Now it is free again at ${free}.` : `Take ${name(x)}. The room is free again at ${free}.`, show(i), [['free', free], ['count', count]], extra); }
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
      s(3, `Place ${i} is next. ${i + 1} values are open. The random number ${r} gives j = ${j}.`, show(i, j, i + 1), [['i', i], ['j', j]], i === n - 1 && n > 2 ? { ask: { q: `Place ${i} is next. From which places may its value come?`, right: `Places 0 to ${i}, itself included`, wrong: [`Places 0 to ${i - 1}: it must move`, 'Only from its two neighbours'] } } : i === n - 3 ? { ask: { q: `Place ${i} is next. May a value from the green places come back?`, right: 'No, a green place is finished', wrong: ['Yes, every place is open each time', 'Yes, but only from the last place'] } } : {});
      [a[i], a[j]] = [a[j], a[i]]; s(4, i === j ? `i and j are both ${i}, so ${a[i]} stays. That must be possible too.` : `Swap: ${a[i]} goes to place ${i} and is finished. ${a[j]} moves to place ${j} and is still open.`, show(i, i === j ? -1 : j, i), [['i', i], ['j', j]], i === j ? { ask: { q: `i and j are both ${i}. What happens?`, right: `${a[i]} stays, and that is fair`, wrong: ['Pick again until they differ', 'Swap with the first place'] } } : {});
    }
    s(6, `Shuffled: [${a.join(', ')}].`, show(-1, -1, 0), [], { end: true }); F.res = a; return F;
  },
};

// ---------- 0/1 knapsack ----------
OWN.knapsack = {
  fn: 'knapsack',
  code: [
    'function knapsack(weights, values, limit) {',
    '  const n = weights.length;',
    '  // best[i][c] = most value from the first i items with weight at most c',
    '  const best = Array.from({ length: n + 1 }, () => Array(limit + 1).fill(0));',
    '  for (let i = 1; i <= n; i++) {',
    '    const w = weights[i - 1], v = values[i - 1];',
    '    for (let c = 0; c <= limit; c++) {',
    '      best[i][c] = best[i - 1][c];                               // leave it',
    '      if (c >= w) {',
    '        best[i][c] = Math.max(best[i][c], best[i - 1][c - w] + v);   // take it',
    '      }',
    '    }',
    '  }',
    '  return best[n][limit];',
    '}',
  ],
  call: (f, d) => f(d.weights, d.values, d.limit),
  presets: [{ weights: [1, 3, 4], values: [2, 5, 6], limit: 5 }, { weights: [2, 2, 3], values: [3, 3, 5], limit: 4 }, { weights: [5], values: [9], limit: 3 }],
  gen: () => { const n = 1 + rnd(4); return { weights: R(n, 1, 5), values: R(n, 1, 9), limit: 1 + rnd(8) }; },
  tests: [[{ weights: [], values: [], limit: 4 }, 0], [{ weights: [2], values: [5], limit: 4 }, 5], [{ weights: [1, 2, 3], values: [6, 10, 12], limit: 5 }, 22]],
  brute: d => { let best = 0; for (let mask = 0; mask < 1 << d.weights.length; mask++) { let w = 0, v = 0; d.weights.forEach((x, i) => { if (mask >> i & 1) { w += x; v += d.values[i]; } }); if (w <= d.limit) best = Math.max(best, v); } return best; },
  run(d) {
    const { weights, values, limit } = d, n = weights.length, best = Array.from({ length: n + 1 }, () => Array(limit + 1).fill(0)), F = [], s = rec(F); let ci = 0, cc = limit, q1 = 0, q2 = 0, q3 = 0;
    const show = (i, c, from = [], cl = 'on') => [G('rows: items allowed so far (w = weight, v = value), columns: weight limit', best.map((row, a) => row.map((v, b) => ({ v: a < ci || (a === ci && b <= cc) ? v : '', c: a === i && b === c ? cl : from.some(x => x[0] === a && x[1] === b) ? 'sel' : '' }))), { rh: ['none', ...weights.map((w, k) => `+ w${w} v${values[k]}`)], ch: Array.from({ length: limit + 1 }, (_, c) => String(c)) })];
    s(4, 'Row 0: no item is allowed, so the value is 0 for every limit.', show(-1, -1), [['limit', limit]]);
    for (let i = 1; i <= n; i++) {
      const w = weights[i - 1], v = values[i - 1], up = best[i - 1]; ci = i;
      cc = Math.min(w - 1, limit); for (let c = 0; c <= cc; c++) best[i][c] = up[c];
      s(8, `A new item: weight ${w}, value ${v}. ${w > limit ? 'It is too heavy for every limit' : cc ? `For the limits 0 to ${cc} it is too heavy` : 'For limit 0 it is too heavy'}, so copy the row above.`, show(-1, -1), [['i', i], ['w', w], ['v', v]]);
      for (let c = w; c <= limit; c++) {
        cc = c; const old = up[c], take = up[c - w] + v; best[i][c] = Math.max(old, take); let ask = null;
        if (i > 1 && c - w > 0 && up[c - w] > 0 && !q2) { q2 = 1; ask = { q: `Limit ${c}: we take the item of weight ${w}. Which cell tells the best value for the rest?`, right: `Row above, limit ${c - w}`, wrong: [`Same row, limit ${c - w}`, `Row above, limit ${c}`] }; }
        else if (old > take && !q3) { q3 = 1; ask = { q: `Limit ${c}: leaving the item gives ${old}, taking it gives ${v} + ${up[c - w]} = ${take}. What is kept?`, right: `${old}: this item stays out`, wrong: [`${take}: the item fits, so it goes in`, `${old + take}: both together`] }; }
        else if (i > 1 && c - w === 0 && take > old && !q1) { q1 = 1; ask = { q: `Limit ${c}, weight ${w}: the new item fills the bag alone and brings ${v}. Without it we had ${old}. What now?`, right: 'Take it, and the older items make room', wrong: ['Leave it: older items were here first', 'Take it and keep the older items too'] }; }
        s(10, `Limit ${c}. Leave it: ${old}. Take it: ${v} + ${up[c - w]} for the ${c - w} that is left = ${take}. Keep ${best[i][c]}.`, show(i, c, [[i - 1, c], [i - 1, c - w]], take > old ? 'hit' : 'on'), [['i', i], ['c', c], ['take', take]], ask ? { ask } : {});
      }
    }
    ci = n; cc = limit; s(14, `All items are allowed, with limit ${limit}: the best value is ${best[n][limit]}.`, show(n, limit, [], 'hit'), [['answer', best[n][limit]]], { end: true }); F.res = best[n][limit]; return F;
  },
};

// ---------- memoization and table (Fibonacci) ----------
OWN.memo = {
  fn: '{ fibMemo, fibTable }',
  code: [
    '// 1. Memo (top-down): recursion from n down, and every answer is stored.',
    'function fibMemo(n, memo = new Map()) {',
    '  if (n < 2) return n;                       // fib(0) = 0, fib(1) = 1',
    '  if (memo.has(n)) return memo.get(n);       // asked before: no new work',
    '  const value = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);',
    '  memo.set(n, value);',
    '  return value;',
    '}',
    '// 2. Table (bottom-up): the same answers in a loop, from small to large.',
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
  presets: [{ n: 5 }, { n: 6 }, { n: 1 }],
  gen: () => ({ n: Math.random() < 0.4 ? rnd(9) : rnd(27) }), tests: [[{ n: 0 }, 0], [{ n: 1 }, 1], [{ n: 2 }, 1], [{ n: 10 }, 55], [{ n: 24 }, 46368]],
  brute: d => { const slow = n => (n < 2 ? n : slow(n - 1) + slow(n - 2)); return slow(d.n); },
  run(d) {
    const n = d.n, F = [], s = rec(F), memo = new Map(), open = [], nodes = [], table = [0, 1]; let calls = 0;
    // A call on n stands on the left arm of the picture, the second call of its parent stands to the right of it.
    const cells = (label, get, cls) => A(label, Array.from({ length: Math.max(n, 1) + 1 }, (_, k) => get(k)), { cls });
    const show = (at, c, read = -1) => [
      n <= 8 ? TR('calls so far (green = known, violet = from the memo)', { nodes }, i => (i === at ? c || 'on' : nodes[i].c), i => nodes[i].lab) : L('calls that are waiting for an answer', open.map(k => `fib(${k})`), 'stack'),
      cells('memo (the index is n)', k => (memo.has(k) ? memo.get(k) : '·'), k => (k === read ? 'sel' : memo.has(k) ? 'hit' : '')),
    ];
    const go = (k, x, y, up, side) => {
      calls++; const me = nodes.length; nodes.push({ v: k, l: -1, r: -1, x, y, c: '', lab: '' }); if (up >= 0) nodes[up][side] = me;
      const v = () => [['n', k], ['calls so far', calls]];
      if (k < 2) { nodes[me].c = 'hit'; nodes[me].lab = `= ${k}`; s(3, `fib(${k}) is a start value. Return ${k}.`, show(me, 'hit'), v()); return k; }
      if (memo.has(k)) {
        nodes[me].c = 'sel'; nodes[me].lab = `= ${memo.get(k)}`;
        s(4, `fib(${k}) was asked before. Read ${memo.get(k)} from the memo. Nothing below it is worked out again.`, show(me, 'sel', k), v(), k > 2 && k === n - 2 ? { ask: { q: `fib(${k}) is asked again. How many calls run below it this time?`, right: 'None: one look into the memo', wrong: ['As many as the first time', 'Two: the numbers just below it'] } } : { ask: { q: `fib(${k}) is needed a second time. What happens?`, right: 'Its answer is read from the memo', wrong: [`fib(${k - 1}) and fib(${k - 2}) are called again`, 'It returns 0, because it was used already'] } });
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
      s(13, `table[${i}] = ${table[i - 1]} + ${table[i - 2]} = ${table[i]}. Both cells were filled before.`, row(i), [['i', i], ['table[i]', table[i]]], i === 2 && n > 2 ? { ask: { q: 'Why does the table go from small to large?', right: 'A cell reads the two cells before it', wrong: ['Small numbers are asked more often', 'Because a loop cannot count down'] } } : {});
    }
    s(15, `table[${n}] = ${table[n]}. Memo and table give the same answer.`, row(-1, true), [['answer', table[n]]], { end: true });
    F.res = res; return F;
  },
};

// ---------- backtracking: subsets, combinations, permutations, N-Queens ----------
const inBr = l => `[${l.join(', ')}]`, some = (n, hi) => { const s = new Set(); while (s.size < n) s.add(1 + rnd(hi)); return [...s]; };
const every = (n, keep) => { const out = []; for (let m = 0; m < 1 << n; m++) { const at = []; for (let i = 0; i < n; i++) if (m >> i & 1) at.push(i); if (keep(at)) out.push(at); } return out; };
const savedL = out => L('saved so far', out.map(inBr));
OWN.subsets = {
  fn: 'subsets',
  code: [
    'function subsets(nums) {',
    '  const out = [], path = [];',
    '  const go = i => {',
    '    if (i === nums.length) { out.push([...path]); return; }',
    '    path.push(nums[i]);      // take nums[i]',
    '    go(i + 1);',
    '    path.pop();              // leave nums[i] out',
    '    go(i + 1);',
    '  };',
    '  go(0);',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums), same: DSA.same.unordered2,
  presets: [{ nums: [3, 5, 8] }, { nums: [4, 9] }, { nums: [7] }], gen: () => ({ nums: some(rnd(5), 20) }),
  tests: [[{ nums: [] }, [[]]], [{ nums: [6] }, [[6], []]], [{ nums: [1, 2] }, [[1, 2], [1], [2], []]]],
  brute: d => every(d.nums.length, () => true).map(at => at.map(i => d.nums[i])),
  run(d) {
    const { nums } = d, n = nums.length, F = [], s = rec(F), out = [], path = [], state = Array(n).fill('');
    const show = i => [A('nums (green = in, grey = left out)', nums, { cls: k => state[k], ptrs: i < n && i >= 0 ? [{ n: 'i', i, c: 'p1' }] : [] }), L('path', path), savedL(out)], vars = i => [['i', i], ['path', inBr(path)], ['saved', out.length]];
    s(2, n ? `Every value gets one of two answers: in or out. ${n} ${n === 1 ? 'value gives' : 'values give'} ${Array(n).fill(2).join(' × ')}${n > 1 ? ` = ${1 << n}` : ''} lists of answers.` : 'There is no value, so the only subset is the empty one.', show(-1), vars(0));
    const go = i => {
      if (i === n) { out.push([...path]); s(4, `Every value has its answer. Save ${inBr(path)}.${out.length === 1 ? ' Save a copy, because the path changes again.' : ''}`, show(i), vars(i)); return; }
      path.push(nums[i]); state[i] = 'hit'; s(5, `Take ${nums[i]}. The path is ${inBr(path)}.`, show(i), vars(i));
      go(i + 1);
      const was = inBr(path), last = nums[n - 1]; path.pop(); state[i] = 'out';
      const ask = n < 2 ? null : i === n - 1 ? { q: `${was} is saved. What happens next?`, right: `Take ${last} out and go on without it`, wrong: ['Empty the path and start again', 'Save the same path once more'] }
        : i === n - 2 && path.length ? { q: `5 is out now`.replace('5', nums[i]) + `, and the path is ${inBr(path)}. How many subsets come from here?`, right: `Two: with ${last} and without it`, wrong: ['One: the path as it is', 'None: they are saved already'] }
        : i === 0 ? { q: `All ${out.length} subsets with ${nums[0]} are saved. How many come without ${nums[0]}?`, right: `Again ${out.length}: the same ones without ${nums[0]}`, wrong: ['Only one: the empty subset', 'None: the first value must be in'] } : null;
      s(7, `Back from the call. Take ${nums[i]} out, so the path is ${inBr(path)}. Now go on without ${nums[i]}.`, show(i), vars(i), ask ? { ask } : {});
      go(i + 1); state[i] = '';
    };
    go(0); s(11, `${out.length} ${out.length === 1 ? 'subset' : 'subsets'}. Each list of answers came once, so none is missing and none comes twice.`, show(-1), [['saved', out.length]], { end: true }); F.res = out; return F;
  },
};
OWN.combinations = {
  fn: 'combine',
  code: [
    'function combine(n, k) {',
    '  const out = [], path = [];',
    '  const go = start => {',
    '    if (path.length === k) { out.push([...path]); return; }',
    '    const last = n - (k - path.length) + 1;   // after this, too few numbers are left',
    '    for (let i = start; i <= last; i++) {',
    '      path.push(i);',
    '      go(i + 1);           // only larger numbers may follow',
    '      path.pop();',
    '    }',
    '  };',
    '  go(1);',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.n, d.k), presets: [{ n: 4, k: 3 }, { n: 5, k: 2 }, { n: 3, k: 3 }],
  gen: () => { const n = 1 + rnd(8); return { n, k: 1 + rnd(n) }; }, same: DSA.same.unordered,
  tests: [[{ n: 1, k: 1 }, [[1]]], [{ n: 3, k: 2 }, [[1, 2], [1, 3], [2, 3]]], [{ n: 3, k: 1 }, [[1], [2], [3]]]],
  brute: d => every(d.n, at => at.length === d.k).map(at => at.map(i => i + 1)),
  run(d) {
    const { n, k } = d, F = [], s = rec(F), out = [], path = []; let gone = [];
    const show = (i, from = 0, to = n) => [A(`numbers 1 to ${n} (green = in the path, grey = not allowed now)`, Array.from({ length: n }, (_, x) => x + 1), { cls: x => (x + 1 === i ? 'on' : path.includes(x + 1) ? 'hit' : x + 1 < from || x + 1 > to ? 'out' : '') }), L('path', path), savedL(out)];
    s(2, `Choose ${k} of the numbers 1 to ${n}. Every group is built from small to large, so it can come only once.`, show(0), [['n', n], ['k', k]]);
    const go = start => {
      if (path.length === k) { out.push([...path]); s(4, `The path has ${k} ${k === 1 ? 'number' : 'numbers'}. Save a copy: ${inBr(path)}.`, show(0), [['saved', out.length]]); return; }
      const last = n - (k - path.length) + 1;
      for (let i = start; i <= last; i++) {
        if (gone.length) {
          const g = gone, ask = out.length === 1 && g.length === 1 ? { ask: { q: `${inBr(out[0])} is saved. What comes next?`, right: `Take ${g[0]} out and try ${i}`, wrong: ['Empty the path and start again', `Put ${i} behind ${g[0]}`] } } : {}; gone = [];
          s(9, `Back: take ${list(g)} out. The path is ${inBr(path)}, and ${i} is the next number for place ${path.length + 1}.`, show(0, i, last), [['start', start], ['last', last]], ask);
        }
        const gap = path.length > 1 && path[path.length - 1] - path[path.length - 2] > 1, skip = path[path.length - 1] - 1, before = inBr(path);
        path.push(i); s(7, `Put ${i} in place ${path.length}. ${path.length === k ? `The path is ${inBr(path)}.` : `From now on only numbers above ${i} may follow.`}`, show(i, i + 1), [['start', start], ['last', last], ['i', i]], gap ? { ask: { q: `The path is ${before}. Why is ${skip} not tried now?`, right: `The group with ${skip} is saved already`, wrong: [`${skip} is marked as used`, `${skip} is tried after ${i}`] } } : {});
        go(i + 1); path.pop(); gone.push(i);
      }
    };
    go(1); const max = n - k + 1;
    s(13, `${out.length} ${out.length === 1 ? 'group' : 'groups'} of ${k}.${max < n ? ` No group starts above ${max}, because ${k} numbers would not fit.` : ''}`, show(0), [['saved', out.length]], max < n ? { end: true, ask: { q: `Why does no group start with ${max + 1}?`, right: 'Too few larger numbers are left', wrong: [`${max + 1} stands in a group already`, 'The list of results is full'] } } : { end: true }); F.res = out; return F;
  },
};
OWN.permutations = {
  fn: 'permute',
  code: [
    'function permute(nums) {',
    '  const out = [], path = [], used = Array(nums.length).fill(false);',
    '  const go = () => {',
    '    if (path.length === nums.length) { out.push([...path]); return; }',
    '    for (let i = 0; i < nums.length; i++) {',
    '      if (used[i]) continue;                // it is in the path already',
    '      used[i] = true; path.push(nums[i]);',
    '      go();',
    '      used[i] = false; path.pop();          // free again for the next try',
    '    }',
    '  };',
    '  go();',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(d.nums), same: DSA.same.unordered,
  presets: [{ nums: [4, 7, 9] }, { nums: [2, 6] }, { nums: [5] }], gen: () => ({ nums: some(1 + rnd(4), 20) }),
  tests: [[{ nums: [8] }, [[8]]], [{ nums: [1, 2] }, [[1, 2], [2, 1]]], [{ nums: [1, 2, 3] }, [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]]],
  brute: d => { let all = [[]]; for (const v of d.nums) all = all.flatMap(p => Array.from({ length: p.length + 1 }, (_, i) => [...p.slice(0, i), v, ...p.slice(i)])); return all; },
  run(d) {
    const { nums } = d, n = nums.length, F = [], s = rec(F), out = [], path = [], at = [], used = Array(n).fill(false); let gone = [];
    const show = i => [A('nums (green = used)', nums, { cls: k => (k === i ? 'on' : used[k] ? 'hit' : '') }), L('path', path), savedL(out)], vars = () => [['path', inBr(path)], ['saved', out.length]];
    s(2, `Fill ${n} ${n === 1 ? 'place' : 'places'} from left to right. A value is free until it gets the mark “used”.`, show(-1), vars());
    const go = () => {
      if (path.length === n) { out.push([...path]); s(4, `All places are full. Save a copy: ${inBr(path)}.`, show(-1), vars()); return; }
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        const place = path.length + 1, now = inBr(path);
        if (gone.length) {
          const g = gone; gone = [];
          s(9, `Back to place ${place}: ${list(g)} ${g.length > 1 ? 'are' : 'is'} free again. The path is ${now}, and ${nums[i]} is the next value to try.`, show(-1), vars(), out.length === 1 && n > 2 ? { ask: { q: `${inBr(out[0])} is saved. No other value fits in place ${n}. What now?`, right: `Go back and change place ${place}`, wrong: ['Stop: every value has been used', 'Empty the path and start again'] } } : {});
        }
        const prev = at[at.length - 1]; let ask = null;
        if (n > 2 && path.length === n - 1 && i < prev) ask = { q: `The path is ${now}. Which value can fill the last place?`, right: `Only ${nums[i]}: it is free again`, wrong: [`None: nothing stands after ${nums[prev]}`, `${nums[prev]}: it was used last`] };
        else if (n > 2 && path.length === 1 && prev > 0 && i === 0) ask = { q: `The path is ${now}. Which value does the loop try first for place 2?`, right: `${nums[0]}, because it starts from the left again`, wrong: prev + 1 < n ? [`${nums[prev + 1]}, the one after ${nums[prev]}`, `${nums[prev]}, the one used last`] : ['None, the list is at its end', `${nums[prev]}, the one used last`] };
        used[i] = true; path.push(nums[i]); at.push(i);
        s(7, `Place ${place}: take ${nums[i]} and mark it as used. The path is ${inBr(path)}.`, show(i), vars(), ask ? { ask } : {});
        go(); used[i] = false; path.pop(); at.pop(); gone.push(nums[i]);
      }
    };
    go(); s(13, `${out.length} ${out.length === 1 ? 'order' : `orders: ${Array.from({ length: n }, (_, k) => n - k).join(' × ')}`}. Every value had its turn in every place.`, show(-1), [['saved', out.length]], { end: true }); F.res = out; return F;
  },
};
const cutsNone = q => q.every((c, r) => q.every((e, k) => k <= r || (e !== c && Math.abs(e - c) !== k - r)));
const ordersOf = n => { let all = [[]]; for (let r = 0; r < n; r++) all = all.flatMap(p => Array.from({ length: n }, (_, c) => c).filter(c => !p.includes(c)).map(c => [...p, c])); return all; };
OWN.queens = {
  fn: 'solveNQueens',
  code: [
    'function solveNQueens(n) {',
    '  const cols = new Set(), down = new Set(), up = new Set(), queens = [], boards = [];',
    "  const draw = c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1);",
    '  const place = r => {',
    '    if (r === n) { boards.push(queens.map(draw)); return; }',
    '    for (let c = 0; c < n; c++) {',
    '      if (cols.has(c) || down.has(r - c) || up.has(r + c)) continue;   // attacked',
    '      cols.add(c); down.add(r - c); up.add(r + c); queens.push(c);',
    '      place(r + 1);',
    '      cols.delete(c); down.delete(r - c); up.delete(r + c); queens.pop();',
    '    }',
    '  };',
    '  place(0);',
    '  return boards;',
    '}',
  ],
  call: (f, d) => f(d.n), presets: [{ n: 4 }, { n: 3 }, { n: 1 }], gen: () => ({ n: 1 + rnd(5), unused: rnd(99) }), same: DSA.same.unordered,   // boards above 5 are too slow to check often, and the check wants different inputs
  tests: [[{ n: 1 }, [['Q']]], [{ n: 2 }, []], [{ n: 3 }, []], [{ n: 4 }, [['.Q..', '...Q', 'Q...', '..Q.'], ['..Q.', 'Q...', '...Q', '.Q..']]]],
  brute: d => ordersOf(d.n).filter(cutsNone).map(q => q.map(c => Array.from({ length: d.n }, (_, k) => (k === c ? 'Q' : '.')).join(''))),
  run(d) {
    const n = d.n, F = [], s = rec(F), q = [], boards = []; let off = null, dead = 0, seen = 0;
    const hit = (r, c) => q.some((e, k) => e === c || k - e === r - c || k + e === r + c);
    const show = (r, c, bad) => [G('board (grey = attacked)', Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => ({ v: q[i] === j ? '♛' : '', c: i === r && (bad || j === c) ? (bad ? 'bad' : 'on') : q[i] === j ? 'hit' : i >= q.length && hit(i, j) ? 'out' : '' }))), { rh: Array.from({ length: n }, (_, i) => String(i)), ch: Array.from({ length: n }, (_, i) => String(i)) }), L('boards found', [String(boards.length)])];
    s(2, 'Each row gets one queen. The sets hold the taken columns, r − c for each diagonal that goes down to the right, and r + c for each one that goes down to the left.', show(-1, -1), [['n', n]]);
    const place = r => {
      if (r === n) { boards.push(q.map(c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1))); s(5, `Every row has a queen: ${list(q.map((c, k) => `(${k}, ${c})`))}. Save board ${boards.length}.`, show(-1, -1), [['r', r], ['boards', boards.length]]); return; }
      let any = false;
      for (let c = 0; c < n; c++) {
        if (hit(r, c)) continue; any = true; let ask = null, note = '';
        if (off) {
          const [a, b] = off, why = dead === 1 && !seen ? { q: `Row ${a + 1} has no free square. What now?`, right: `Go back and move the queen of row ${r}`, wrong: ['Take the least attacked square', `Leave row ${a + 1} empty and go on`] } : null;
          if (why) { seen = 1; s(10, `Back in row ${r}: take the queen off (${a}, ${b}) and delete its three marks. Column ${c} is the next free one.`, show(r, -1), [['r', r]], { ask: why }); }
          else { note = `Back in row ${r}: the queen of this row moves to the next free square. `; if (boards.length === 1 && seen < 2) { seen = 2; ask = { q: 'The first board is saved. What does the search do now?', right: 'It takes queens off and looks for more', wrong: ['It stops: one board is enough', 'It starts again at (0, 0)'] }; } }
          off = null;
        }
        if (n === 4 && r === 1 && q[0] === 0 && !ask && !note && c === 2 && !dead) ask = { q: 'A queen stands at (0, 0). Which columns of row 1 are free?', right: '2 and 3', wrong: ['1, 2 and 3', 'only 3'] };
        q.push(c); s(8, `${note}Place a queen at (${r}, ${c}). Mark column ${c}, r − c = ${String(r - c).replace('-', '−')} and r + c = ${r + c}.`, show(r, c), [['r', r], ['c', c]], ask ? { ask } : {});
        place(r + 1); q.pop(); off = [r, c];
      }
      if (!any) { dead++; s(7, `Every square of row ${r} is attacked. No later queen can free one, so this call ends.`, show(r, -1, true), [['r', r]]); }
    };
    place(0); s(14, `${boards.length} ${boards.length === 1 ? 'board' : 'boards'} for n = ${n}.${boards.length ? '' : ' Every try ended in a row without a free square.'}`, show(-1, -1), [['boards', boards.length]], { end: true }); F.res = boards; return F;
  },
};

// ---------- longest common subsequence, edit distance ----------
const pairTable = (s, t, dp, done) => (i, j, from = [], c = 'on') => [G(`rows: ${s || 'empty'}, columns: ${t || 'empty'}`, dp.map((row, a) => row.map((v, b) => ({ v: done(a, b) ? v : '', c: a === i && b === j ? c : from.some(x => x[0] === a && x[1] === b) ? 'sel' : '' }))), { rh: ['–', ...s], ch: ['–', ...t] })];
const inside = (a, s) => { let k = 0; for (const x of s) if (x === a[k]) k++; return k === a.length; };
const partsOf = s => every(s.length, () => true).map(at => at.map(i => s[i]).join(''));
OWN.lcs = {
  fn: 'lcsLength',
  code: [
    'function lcsLength(s, t) {',
    '  const m = s.length, n = t.length;',
    '  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));',
    '  for (let i = 1; i <= m; i++) {',
    '    for (let j = 1; j <= n; j++) {',
    '      if (s[i - 1] === t[j - 1]) {',
    '        dp[i][j] = dp[i - 1][j - 1] + 1;                   // use both letters',
    '      } else {',
    '        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);   // drop one letter',
    '      }',
    '    }',
    '  }',
    '  return dp[m][n];',
    '}',
  ],
  call: (f, d) => f(d.s, d.t), presets: [{ s: 'moon', t: 'mono' }, { s: 'cart', t: 'art' }, { s: 'up', t: 'dog' }],
  gen: () => ({ s: letters(rnd(6), 'abc'), t: letters(rnd(6), 'abc') }),
  tests: [[{ s: '', t: 'a' }, 0], [{ s: 'ab', t: 'ba' }, 1], [{ s: 'plane', t: 'lane' }, 4], [{ s: 'aa', t: 'a' }, 1]],
  brute: d => Math.max(...partsOf(d.s).filter(p => inside(p, d.t)).map(p => p.length)),
  run(d) {
    const { s: S, t: T } = d, m = S.length, n = T.length, dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)), F = [], s = rec(F); let ci = 0, cj = 0, q1 = 0, q2 = 0;
    const show = pairTable(S, T, dp, (a, b) => !a || !b || a < ci || (a === ci && b <= cj));
    s(3, 'Each cell compares the start of s with the start of t. The first row and column stand for an empty text, so they are 0.', show(-1, -1), [['m', m], ['n', n]]);
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      ci = i; cj = j; const a = S.slice(0, i), b = T.slice(0, j), x = S[i - 1], y = T[j - 1], up = dp[i - 1][j], left = dp[i][j - 1], dia = dp[i - 1][j - 1], v = [['i', i], ['j', j]]; let ask = null;
      if (x === y) {
        dp[i][j] = dia + 1; if (up > dia) ask = { q: `"${a}" and "${b}" both end in ${x}. Above is ${up}, the diagonal is ${dia}. What is written?`, right: `Diagonal plus 1 = ${dia + 1}`, wrong: [`Above plus 1 = ${up + 1}`, 'Always 1, for one pair'] };
        s(7, `"${a}" and "${b}" both end in ${x}. Use this pair: ${dia} + 1 = ${dia + 1}. The diagonal has not used either letter yet.`, show(i, j, [[i - 1, j - 1]], 'hit'), v.concat([['dp[i][j]', dp[i][j]]]), ask ? { ask } : {});
      } else {
        dp[i][j] = Math.max(up, left);
        if (!q1) { q1 = 1; ask = { q: `"${a}" and "${b}" end in different letters. What may we do?`, right: 'Drop one of them and keep the better result', wrong: ['Drop both letters', 'Write 0 and start again'] }; }
        else if (left > up && !q2) { q2 = 1; ask = { q: `"${a}" and "${b}": the left cell is bigger than the one above. Which letter is dropped?`, right: `The last letter of "${b}"`, wrong: ['Both last letters', `The first letter of "${a}"`] }; }
        s(9, `"${a}" ends in ${x}, "${b}" in ${y}. Without the ${x}: ${up} (above). Without the ${y}: ${left} (left). Keep ${dp[i][j]}.`, show(i, j, [[i - 1, j], [i, j - 1]]), v.concat([['dp[i][j]', dp[i][j]]]), ask ? { ask } : {});
      }
    }
    ci = m; cj = n; s(13, `The last cell covers both whole texts. They share ${dp[m][n]} ${dp[m][n] === 1 ? 'letter' : 'letters'} in the same order.`, show(m, n, [], 'hit'), [['answer', dp[m][n]]], { end: true }); F.res = dp[m][n]; return F;
  },
};
OWN.edit = {
  fn: 'editDistance',
  code: [
    'function editDistance(s, t) {',
    '  const m = s.length, n = t.length;',
    '  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));',
    '  for (let i = 0; i <= m; i++) dp[i][0] = i;      // delete all i letters',
    '  for (let j = 0; j <= n; j++) dp[0][j] = j;      // insert all j letters',
    '  for (let i = 1; i <= m; i++) {',
    '    for (let j = 1; j <= n; j++) {',
    '      if (s[i - 1] === t[j - 1]) {',
    '        dp[i][j] = dp[i - 1][j - 1];              // equal letters: free',
    '      } else {',
    '        const replace = dp[i - 1][j - 1], remove = dp[i - 1][j], insert = dp[i][j - 1];',
    '        dp[i][j] = 1 + Math.min(replace, remove, insert);',
    '      }',
    '    }',
    '  }',
    '  return dp[m][n];',
    '}',
  ],
  call: (f, d) => f(d.s, d.t), presets: [{ s: 'plan', t: 'lane' }, { s: 'cat', t: 'cut' }, { s: 'abc', t: '' }],
  gen: () => ({ s: letters(rnd(5), 'abc'), t: letters(rnd(5), 'abc') }),
  tests: [[{ s: '', t: '' }, 0], [{ s: 'abc', t: '' }, 3], [{ s: 'ab', t: 'ba' }, 2], [{ s: 'tea', t: 'ate' }, 2]],
  // Slow and different: try every edit, one round of edits after the other.
  brute: d => { const abc = [...new Set(d.t)], seen = new Set([d.s]); let now = [d.s], k = 0; for (;;) { if (now.includes(d.t)) return k; const next = []; for (const w of now) for (let i = 0; i <= w.length; i++) for (const x of [i < w.length ? w.slice(0, i) + w.slice(i + 1) : w, ...abc.map(c => w.slice(0, i) + c + w.slice(i)), ...abc.map(c => w.slice(0, i) + c + w.slice(i + 1))]) if (x.length <= 6 && !seen.has(x)) { seen.add(x); next.push(x); } now = next; k++; } },
  run(d) {
    const { s: S, t: T } = d, m = S.length, n = T.length, dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i ? (j ? 0 : i) : j))), F = [], s = rec(F), done = {}; let ci = 0, cj = 0;
    const show = pairTable(S, T, dp, (a, b) => !a || !b || a < ci || (a === ci && b <= cj));
    s(5, `First column: turn the start of "${S}" into nothing, so delete every letter. First row: ${T ? `make the start of "${T}" from nothing, so insert every letter` : 'both texts are empty, so 0'}.`, show(-1, -1), [['m', m], ['n', n]]);
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      ci = i; cj = j; const a = S.slice(0, i), b = T.slice(0, j), x = S[i - 1], y = T[j - 1], rep = dp[i - 1][j - 1], del = dp[i - 1][j], ins = dp[i][j - 1], v = [['i', i], ['j', j]], once = (k, q) => { if (done[k]) return {}; done[k] = 1; return { ask: q }; };
      if (x === y) { dp[i][j] = rep; s(9, `"${a}" → "${b}": both end in ${x}. Keep it for free and copy the diagonal: ${rep}.`, show(i, j, [[i - 1, j - 1]], 'hit'), v.concat([['dp[i][j]', rep]]), once('same', { q: `"${a}" → "${b}": both end in ${x}. What is written?`, right: 'The diagonal cell, with no extra cost', wrong: ['The diagonal cell plus 1', 'The smallest neighbour plus 1'] })); continue; }
      const low = Math.min(rep, del, ins); dp[i][j] = 1 + low;
      const how = rep === low ? `replace ${x} by ${y}` : del === low ? `delete ${x}` : `insert ${y}`, single = [rep, del, ins].filter(z => z === low).length === 1;
      const ask = !single || rep === low ? {} : del === low ? once('del', { q: `"${a}" → "${b}": the cell above is the smallest. Which edit is that?`, right: `Delete the ${x} of "${a}"`, wrong: [`Insert ${y} at the end`, `Replace ${x} by ${y}`] }) : once('ins', { q: `"${a}" → "${b}": the left cell is the smallest. Which edit is that?`, right: `Insert ${y} at the end`, wrong: [`Delete the ${x} of "${a}"`, `Replace ${x} by ${y}`] });
      s(12, `"${a}" → "${b}": replace ${rep}, delete ${del}, insert ${ins}. Cheapest: ${how}. So 1 + ${low} = ${low + 1}.`, show(i, j, [rep === low ? [i - 1, j - 1] : del === low ? [i - 1, j] : [i, j - 1]]), v.concat([['dp[i][j]', dp[i][j]]]), ask);
    }
    ci = m; cj = n; s(16, `The last cell covers both whole words: ${dp[m][n]} ${dp[m][n] === 1 ? 'edit' : 'edits'}.`, show(m, n, [], 'hit'), [['answer', dp[m][n]]], { end: true }); F.res = dp[m][n]; return F;
  },
};

// ---------- fast power, XOR, reservoir sampling ----------
const sup = v => String(v).replace(/[-\d]/g, c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])), short = v => (Number.isInteger(v) && Math.abs(v) < 1e9 ? v : Number(v.toPrecision(5)));
OWN.power = {
  fn: 'power',
  code: [
    'function power(x, n) {',
    '  if (n < 0) { x = 1 / x; n = -n; }',
    '  let result = 1;',
    '  while (n > 0) {',
    '    if (n % 2 === 1) result *= x;   // odd: one x is left over',
    '    x *= x;',
    '    n = Math.floor(n / 2);',
    '  }',
    '  return result;',
    '}',
  ],
  call: (f, d) => f(d.x, d.n), presets: [{ x: 3, n: 13 }, { x: 5, n: 8 }, { x: 2, n: -3 }], same: DSA.same.approx,
  gen: () => ({ x: pick([-3, -2, -1, 1, 2, 3, 4, 5]), n: rnd(20) - 6 }),
  tests: [[{ x: 7, n: 0 }, 1], [{ x: 2, n: -2 }, 0.25], [{ x: 5, n: 3 }, 125], [{ x: -2, n: 3 }, -8]],
  brute: d => { let p = 1; for (let k = 0; k < Math.abs(d.n); k++) p *= d.x; return d.n < 0 ? 1 / p : p; },
  run(d) {
    let { x, n } = d, result = 1, k = 1; const F = [], s = rec(F), rows = [], neg = n < 0, seen = {};
    const show = (c = 'on') => [G('one row for each round', rows.map((r, i) => r.map(v => ({ v, c: i === rows.length - 1 ? c : 'pre' }))), { ch: ['n', 'x', 'needed?', 'result'] })], vars = () => [['x', short(x)], ['n', n], ['result', short(result)]], once = (key, q) => { if (seen[key]) return {}; seen[key] = 1; return { ask: q }; };
    const bits = []; for (let v = Math.abs(n), p = 1; v; v = Math.floor(v / 2), p *= 2) if (v % 2) bits.unshift(p);
    if (neg) { x = 1 / x; n = -n; }
    s(neg ? 2 : 3, `${neg ? `A negative power: use 1 / ${d.x} = ${short(x)} and the power ${n}. ` : ''}${bits.length > 1 ? `${n} = ${bits.join(' + ')}, so we need only the powers ${bits.map(b => 'x' + sup(b)).join(' · ')}.` : 'The result starts at 1.'}`, [L('needed powers of x', bits.map(b => 'x' + sup(b)))], vars());
    while (n > 0) {
      const odd = n % 2 === 1; if (odd) result *= x; rows.push([n, short(x), odd ? 'yes' : 'no', short(result)]);
      s(5, odd ? `n = ${n} is odd: one x is left over when we make pairs. result · ${short(x)} = ${short(result)}.` : `n = ${n} is even: all x can be paired. result stays ${short(result)}.`, show(odd ? 'hit' : 'on'), vars(), odd ? once('odd', { q: `n is ${n}. Is x = ${short(x)} multiplied into the result now?`, right: `Yes: ${n} is odd, so one x has no partner`, wrong: ['No: only the last round does that', 'No: x must be squared first'] }) : once('even', { q: `n is ${n}. Is x = ${short(x)} multiplied into the result now?`, right: `No: ${n} is even, so every x has a partner`, wrong: ['Yes: every round does that', 'Yes, but twice'] }));
      const ox = x, on = n; x *= x; n = Math.floor(n / 2); k *= 2;
      s(7, n ? `Square x: ${short(ox)} · ${short(ox)} = ${short(x)}. Halve n: ${on} becomes ${n}. The pairs are now single numbers.` : `Square x and halve n: ${on} becomes 0. The loop ends, and this last square is not used.`, show(), vars(), !odd && n ? once('half', { q: `x was ${short(ox)} and n was ${on}. Now x = ${short(x)} and n = ${n}. Why is nothing lost?`, right: `${short(ox)}${sup(on)} and ${short(x)}${sup(n)} are the same number`, wrong: ['The rest is added after the loop', 'The result holds it already'] }) : {});
    }
    s(9, `${d.x}${sup(d.n)} = ${short(result)}. ${rows.length ? `${rows.length} ${rows.length === 1 ? 'round' : 'rounds'} with ${rows.length + bits.length} multiplications. The plain loop needs ${Math.abs(d.n)}.` : 'No round was needed.'}`, rows.length ? show('hit') : [L('result', [1])], [['result', short(result)]], { end: true }); F.res = result; return F;
  },
};
OWN.xor = {
  fn: 'singleNumber',
  code: [
    'function singleNumber(nums) {',
    '  let left = 0;',
    '  for (const x of nums) {',
    '    left ^= x;       // the second time, x takes itself out again',
    '  }',
    '  return left;',
    '}',
  ],
  call: (f, d) => f(d.nums), presets: [{ nums: [6, 3, 4, 3, 6] }, { nums: [9, 5, 9] }, { nums: [7] }],
  gen: () => { const v = some(1 + rnd(4), 15), one = v.pop(), all = [one, ...v, ...v]; for (let i = all.length - 1; i > 0; i--) { const j = rnd(i + 1); [all[i], all[j]] = [all[j], all[i]]; } return { nums: all }; },
  tests: [[{ nums: [8] }, 8], [{ nums: [2, 2, 5] }, 5], [{ nums: [1, 0, 1] }, 0]],
  brute: d => d.nums.find((x, i) => !d.nums.some((y, j) => j !== i && y === x)),
  run(d) {
    const { nums } = d, F = [], s = rec(F), w = Math.max(...nums, 1).toString(2).length, two = v => v.toString(2).padStart(w, '0'), ch = Array.from({ length: w }, (_, i) => String(2 ** (w - 1 - i))); let left = 0, back = 0;
    const row = (v, mark) => [...two(v)].map((b, k) => ({ v: b, c: mark && mark[k] === '1' ? 'on' : '' }));
    const top = i => A('nums', nums, { cls: k => (k === i ? 'on' : k < i ? 'pre' : '') });
    s(2, 'left starts at 0. XOR changes a bit of left where x has a 1, and keeps it where x has a 0.', [top(-1), G('left in bits', [row(0)], { rh: ['left'], ch })], [['left', 0]]);
    nums.forEach((x, i) => {
      const was = left, again = nums.indexOf(x) < i; left ^= x; let ask = null;
      if (i === 1 && !again) ask = { q: `left is ${two(was)} and x is ${two(x)}. What does XOR do?`, right: 'It flips the bits where x has a 1', wrong: ['It adds the two numbers', 'It keeps only the bits that both have'] };
      if (again && !back++) ask = { q: `${x} comes for the second time. What happens to left?`, right: `The bits of ${x} flip back, so ${x} is gone`, wrong: ['Nothing changes', `${x} now counts twice`] };
      s(4, again ? `x = ${x} again. The same bits flip back, so nothing of ${x} is left. left = ${left}.` : `x = ${x}: flip the bits where ${x} has a 1. ${was} ^ ${x} = ${left}.`, [top(i), G('bits (yellow = flipped)', [row(was), row(x), row(left, two(x))], { rh: ['before', `x = ${x}`, 'left'], ch })], [['x', x], ['left', left]], ask ? { ask } : {});
    });
    s(6, `Every pair took itself out. ${left} had no partner, so left = ${left}.`, [top(nums.length), G('left in bits', [row(left)], { rh: ['left'], ch })], [['left', left]], nums.length > 3 ? { end: true, ask: { q: 'The two numbers of a pair did not always stand side by side. Does that matter?', right: 'No, the order changes nothing', wrong: ['Yes, so the list must be sorted first', 'Yes, but only for large numbers'] } } : { end: true }); F.res = left; return F;
  },
};
OWN.reservoir = {
  fn: 'pickOne',
  code: [
    'function pickOne(stream, random = Math.random) {',
    '  let pick = null, seen = 0;',
    '  for (const item of stream) {',
    '    seen++;',
    '    if (random() < 1 / seen) pick = item;   // the new item takes over',
    '  }',
    '  return pick;',
    '}',
  ],
  // The random numbers are part of the input, so that a run can be repeated.
  call: (f, d) => { let k = 0; return f(d.stream, () => d.random[k++]); },
  presets: [{ stream: ['A', 'B', 'C', 'D'], random: [0.6, 0.4, 0.7, 0.1] }, { stream: ['A', 'B', 'C'], random: [0.5, 0.8, 0.9] }, { stream: ['A'], random: [0.9] }],
  gen: () => { const n = rnd(7); return { stream: [...'ABCDEFG'].slice(0, n), random: Array.from({ length: n }, () => rnd(100) / 100) }; },
  tests: [[{ stream: [], random: [] }, null], [{ stream: ['A', 'B'], random: [0.2, 0.5] }, 'A'], [{ stream: ['A', 'B'], random: [0.2, 0.4] }, 'B']],
  brute: d => { for (let k = d.stream.length; k > 0; k--) if (d.random[k - 1] * k < 1) return d.stream[k - 1]; return null; },
  run(d) {
    const { stream, random } = d, F = [], s = rec(F); let pick = null, seen = 0, at = -1;
    const show = k => [A('items so far (green = the pick)', k ? stream.slice(0, k).map(String) : ['·'], { cls: i => (i === at ? 'hit' : i === k - 1 ? 'on' : '') }), A('chance of each one to be the pick', k ? Array(k).fill(`1/${k}`) : ['·'])], vars = () => [['seen', seen], ['pick', pick === null ? 'none' : pick]];
    s(2, 'Items come one by one, and nobody knows how many. We keep one pick and a counter.', show(0), vars());
    stream.forEach((item, i) => {
      const r = random[i], old = pick; seen++; const k = seen, take = r < 1 / k; if (take) { pick = item; at = i; } let ask = null;
      if (k === 2) ask = { q: `${item} is item 2. With which chance must it take over, so that both are equal?`, right: '1/2', wrong: ['always', '1/4'] };
      if (k === 3) ask = { q: 'An older item is the pick with the chance 1/2. Item 3 takes over with 1/3. What is the chance of the older one now?', right: '1/2 × 2/3 = 1/3', wrong: ['1/2, as before', '1/2 − 1/3 = 1/6'] };
      s(5, `${item} is item ${k}, so its chance is 1/${k}. The random number is ${r}: ${take ? `below 1/${k}, so ${item} takes over.` : `not below 1/${k}, so ${old} stays.`}${k > 1 ? ` Each older item: 1/${k - 1} × ${k - 1}/${k} = 1/${k}.` : ' The first one always becomes the pick.'}`, show(k), vars(), ask ? { ask } : {});
    });
    s(7, pick === null ? 'Nothing came, so there is no pick.' : `The stream ends. The pick is ${pick}, and each of the ${seen} ${seen === 1 ? 'item' : 'items'} had the chance 1/${seen}.`, show(seen), vars(), seen > 2 ? { end: true, ask: { q: 'The stream could have ended earlier, without a warning. Is the pick fair at that moment?', right: 'Yes, it is fair after every item', wrong: ['No, only at the planned end', 'No, the first item is ahead until then'] } } : { end: true }); F.res = pick; return F;
  },
};

// ---------- coin change, longest increasing subsequence, one job per worker ----------
OWN.coins = {
  fn: 'coinChange',
  code: [
    'function coinChange(coins, amount) {',
    '  const fewest = Array(amount + 1).fill(Infinity);   // Infinity = no way yet',
    '  fewest[0] = 0;                                     // amount 0 needs no coin',
    '  for (let s = 1; s <= amount; s++) {',
    '    for (const coin of coins) {',
    '      if (coin <= s) fewest[s] = Math.min(fewest[s], fewest[s - coin] + 1);',
    '    }',
    '  }',
    '  return fewest[amount] === Infinity ? -1 : fewest[amount];',
    '}',
  ],
  call: (f, d) => f(d.coins, d.amount), presets: [{ coins: [1, 3, 4], amount: 6 }, { coins: [2, 5], amount: 8 }, { coins: [4], amount: 6 }],
  gen: () => ({ coins: some(1 + rnd(3), 7), amount: rnd(11) }), tests: [[{ coins: [2], amount: 0 }, 0], [{ coins: [2], amount: 3 }, -1], [{ coins: [1, 5, 8], amount: 10 }, 2]],
  brute: d => { let now = new Set([0]); for (let k = 0; k <= d.amount; k++) { if (now.has(d.amount)) return k; now = new Set([...now].flatMap(x => d.coins.map(c => x + c)).filter(x => x <= d.amount)); } return -1; },
  run(d) {
    const { coins, amount } = d, few = Array(amount + 1).fill(Infinity), F = [], s = rec(F), sh = v => (v === Infinity ? '∞' : v); let q1 = 0, q2 = 0; few[0] = 0;
    const show = (x, from = [], cl = 'on') => [L('coins', coins), A('fewest (the index is the amount)', few.map(sh), { cls: i => (i === x ? cl : from.includes(i) ? 'sel' : '') })];
    s(3, 'fewest[s] will hold the fewest coins for the amount s. Amount 0 needs none. ∞ means “no way yet”.', show(0), [['amount', amount]]);
    for (let x = 1; x <= amount; x++) {
      const fit = coins.filter(c => c <= x), from = fit.map(c => x - c); let ask = null;
      if (fit.length === 1 && x > 1 && few[from[0]] < Infinity && !q1) { q1 = 1; ask = { q: `Amount ${x}: we read fewest[${from[0]}]. Can that number still change later?`, right: 'No: smaller amounts are finished first', wrong: ['Yes, when a bigger coin comes', 'Yes, until the whole table is full'] }; }
      else if (fit.length > 1 && x === amount && !q2) { q2 = 1; ask = { q: `The last coin of ${x} can be ${fit.slice(0, -1).join(', ')} or ${fit[fit.length - 1]}. Which smaller amounts do we look at?`, right: `${list(from)}: one for each last coin`, wrong: [`Only ${x - Math.max(...fit)}, after the biggest coin`, `Only ${x - 1}, the amount before`] }; }
      from.forEach(y => { few[x] = Math.min(few[x], few[y] + 1); });
      s(6, `Amount ${x}. ${fit.length ? fit.map((c, k) => `Last coin ${c}: 1 + ${sh(few[from[k]])}.`).join(' ') : 'No coin is small enough.'} ${few[x] === Infinity ? 'There is no way, so it stays ∞.' : `Keep the smallest: ${few[x]}.`}`, show(x, from), [['s', x], ['fewest[s]', sh(few[x])]], ask ? { ask } : {});
    }
    let left = amount, greedy = 0; for (const c of coins.slice().sort((a, b) => b - a)) { greedy += Math.floor(left / c); left %= c; }
    const res = few[amount] === Infinity ? -1 : few[amount];
    s(9, res < 0 ? `fewest[${amount}] is still ∞: no mix of coins makes ${amount}. Return −1.` : `${amount} needs ${res} ${res === 1 ? 'coin' : 'coins'} at least.${!left && greedy > res ? ` The biggest coin first would need ${greedy}.` : ''}`, show(amount, [], 'hit'), [['answer', res]], !left && greedy > res ? { end: true, ask: { q: `The biggest coin first gives ${greedy} coins for ${amount}. Why does the table find ${res}?`, right: 'It tries every coin as the last one', wrong: ['It sorts the coins first', 'It uses each coin only once'] } } : { end: true }); F.res = res; return F;
  },
};
OWN.lis = {
  fn: '{ lisPlain, lisFast }',
  code: [
    '// 1. Plain, O(n²): the longest rise that ends at each place.',
    'function lisPlain(nums) {',
    '  const best = Array(nums.length).fill(1);       // each value alone',
    '  for (let i = 0; i < nums.length; i++) {',
    '    for (let j = 0; j < i; j++) {',
    '      if (nums[j] < nums[i]) best[i] = Math.max(best[i], best[j] + 1);',
    '    }',
    '  }',
    '  return Math.max(0, ...best);',
    '}',
    '// 2. Fast, O(n log n): the smallest end for each length.',
    'function lisFast(nums) {',
    '  const tails = [];                    // tails[k] = smallest end of length k + 1',
    '  for (const x of nums) {',
    '    let lo = 0, hi = tails.length;     // find the first end that is not smaller',
    '    while (lo < hi) {',
    '      const mid = (lo + hi) >> 1;',
    '      if (tails[mid] < x) lo = mid + 1;',
    '      else hi = mid;',
    '    }',
    '    tails[lo] = x;                     // a smaller end, or one place more',
    '  }',
    '  return tails.length;',
    '}',
  ],
  // Both functions run. They must agree, or the pair of answers fails the test.
  call: (f, d) => { const a = f.lisPlain(d.nums), b = f.lisFast(d.nums); return a === b ? a : [a, b]; },
  presets: [{ nums: [4, 9, 5, 7, 2, 8] }, { nums: [3, 6, 3, 6] }, { nums: [7, 7, 7] }], gen: () => ({ nums: R(rnd(9), 1, 9) }),
  tests: [[{ nums: [] }, 0], [{ nums: [9, 5, 1] }, 1], [{ nums: [4, 9, 5, 7] }, 3], [{ nums: [3, 3, 3] }, 1]],
  brute: d => Math.max(...every(d.nums.length, at => at.every((x, k) => !k || d.nums[at[k - 1]] < d.nums[x])).map(at => at.length)),
  run(d) {
    const { nums } = d, n = nums.length, F = [], s = rec(F), best = [], tails = []; let q1 = 0, q2 = 0;
    const top = (i, from = []) => A('nums', nums, { cls: k => (k === i ? 'on' : from.includes(k) ? 'sel' : k < i ? 'pre' : '') }), one = (i, from) => [top(i, from), A('best (longest rise that ends here)', n ? nums.map((_, k) => (k < best.length ? best[k] : '·')) : ['·'], { cls: k => (k === i ? 'hit' : from && from.includes(k) ? 'sel' : '') })];
    s(3, 'First the plain way. Each value alone is a rise of length 1.', one(-1), []);
    nums.forEach((x, i) => {
      const small = nums.map((_, k) => k).filter(k => k < i && nums[k] < x), m = Math.max(0, ...small.map(k => best[k])); best.push(m + 1);
      s(6, small.length ? `${x}: ${small.length > 1 ? `the smaller values before it are ${list(small.map(k => nums[k]))}` : `the only smaller value before it is ${nums[small[0]]}`}. The longest rise there has length ${m}, so best = ${m} + 1 = ${m + 1}.` : `${x}: no smaller value stands before it, so best stays 1.`, one(i, small), [['i', i], ['best[i]', m + 1]], small.length > 1 && !q1++ ? { ask: { q: `${x} comes, with ${list(small.map(k => nums[k]))} before it. Which rise does it make longer?`, right: 'The longest one that ends with a smaller value', wrong: ['The one that ends right before it', 'All of them together'] } } : {});
    });
    const show = (i, at, cl) => [top(i), A('tails (smallest end for length 1, 2, …)', tails.length ? tails : ['·'], { cls: k => (k === at ? cl || 'hit' : '') })];
    s(13, `The plain answer is ${Math.max(0, ...best)}. Now the fast way: for each length, keep only the smallest end.`, show(-1), []);
    nums.forEach((x, i) => {
      let lo = 0; while (lo < tails.length && tails[lo] < x) lo++; const old = tails[lo], was = `[${tails.join(', ')}]`; tails[lo] = x;
      s(21, old === undefined ? `${x} is above every end, so it makes a rise of length ${lo + 1}. The list grows.` : old === x ? `${x} is there already. Equal values do not rise, so nothing changes.` : `${old} is the first end that is not below ${x}. A rise of length ${lo + 1} can now end with ${x}, and more values can follow it.`, show(i, lo), [['x', x], ['lo', lo]], old > x && !q2++ ? { ask: { q: `tails is ${was}, and ${x} comes. What happens?`, right: `${x} takes the place of ${old}: a smaller end is better`, wrong: [`${x} is dropped: it makes nothing longer`, `${x} goes to the back of the list`] } } : {});
    });
    const real = tails.length && inside(tails, nums);
    s(23, `tails has ${tails.length} ${tails.length === 1 ? 'entry' : 'entries'}, so the answer is ${tails.length}.${n && !real ? ` [${tails.join(', ')}] itself does not stand in nums in this order.` : ''}`, show(n, -1), [['answer', tails.length]], n && !real ? { end: true, ask: { q: `tails is [${tails.join(', ')}]. Is this the longest rise itself?`, right: 'No, only its length is right', wrong: ['Yes, it is sorted, so it is a rise', 'Yes, but read from the back'] } } : { end: true }); F.res = tails.length; return F;
  },
};
OWN.jobs = {
  fn: 'cheapestJobs',
  code: [
    'function cheapestJobs(cost) {                 // cost[w][j]: worker w does job j',
    '  const n = cost.length, best = Array(1 << n).fill(Infinity);',
    '  best[0] = 0;                                // no job is given yet',
    '  for (let mask = 0; mask < 1 << n; mask++) { // bit j is 1: job j is given',
    '    let w = 0;                                // given jobs = number of the next worker',
    '    for (let j = 0; j < n; j++) w += mask >> j & 1;',
    '    for (let j = 0; j < n; j++) {',
    '      if (mask >> j & 1) continue;            // job j is given already',
    '      const next = mask | 1 << j;             // the set with job j added',
    '      best[next] = Math.min(best[next], best[mask] + cost[w][j]);',
    '    }',
    '  }',
    '  return best[(1 << n) - 1];                  // all bits are 1: every job is given',
    '}',
  ],
  call: (f, d) => f(d.cost), presets: [{ cost: [[2, 3, 9], [1, 6, 8], [7, 4, 5]] }, { cost: [[1, 2], [1, 5]] }, { cost: [[4]] }],
  gen: () => { const n = 1 + rnd(4); return { cost: Array.from({ length: n }, () => R(n, 1, 9)) }; }, tests: [[{ cost: [[4]] }, 4], [{ cost: [[1, 2], [1, 5]] }, 3], [{ cost: [[9, 2, 7], [6, 4, 3], [5, 8, 1]] }, 9]],
  brute: d => Math.min(...ordersOf(d.cost.length).map(p => p.reduce((a, j, w) => a + d.cost[w][j], 0))),
  run(d) {
    const { cost } = d, n = cost.length, all = (1 << n) - 1, best = Array(1 << n).fill(Infinity), F = [], s = rec(F), name = m => { const x = [...'ABCD'].filter((_, j) => m >> j & 1).join(''); return x || 'none'; }, low = Math.min(2, n), sh = v => (v === Infinity ? '∞' : v); let q2 = 0; best[0] = 0;
    const show = (w, m, to = [], cl = 'on') => [G('cost: rows = workers, columns = jobs', cost.map((r, a) => r.map((v, j) => ({ v, c: a === w && !(m >> j & 1) ? 'on' : '' }))), { rh: cost.map((_, a) => String(a)), ch: [...'ABCD'].slice(0, n) }), G('best for each set of given jobs', Array.from({ length: 1 << (n - low) }, (_, r) => Array.from({ length: 1 << low }, (_, c) => { const x = r << low | c; return { v: sh(best[x]), c: x === m ? cl : to.includes(x) ? 'hit' : '' }; })), { rh: Array.from({ length: 1 << (n - low) }, (_, r) => (r ? '+ ' + name(r << low) : '–')), ch: Array.from({ length: 1 << low }, (_, c) => name(c)) })];
    s(3, `${n} ${n === 1 ? 'worker, one job' : 'workers, one job each'}. best holds the lowest cost for each set of given jobs. No job is given yet, so best[none] = 0.`, show(-1, 0), [['sets', 1 << n]]);
    for (let m = 0; m < all; m++) {
      const w = [...name(m)].filter(x => 'ABCD'.includes(x)).length, to = [], say = []; let ask = null;
      for (let j = 0; j < n; j++) { if (m >> j & 1) continue; const x = m | 1 << j, old = best[x], v = best[m] + cost[w][j]; best[x] = Math.min(old, v); to.push(x); say.push(`${name(1 << j)}: ${best[m]} + ${cost[w][j]} = ${v}${old === Infinity ? '' : v < old ? `, better than ${old}` : `, not better than ${old}`}`); }
      if (n > 2 && m === 1) ask = { q: 'Job A is given. Which worker is next?', right: 'Worker 1, because one job is given', wrong: ['Worker 0, who may take a second job', 'Any worker: we must try them all'] };
      else if (w === 2 && n > 2 && !q2++) ask = { q: `Jobs ${name(m)[0]} and ${name(m)[1]} are given, and best is ${best[m]}. Must we know who did which one?`, right: 'No: the next worker and the free jobs are the same', wrong: ['Yes: the cost of the next job depends on it', 'Yes, or a job may be given twice'] };
      else if (m === 0 && n > 2) ask = { q: 'Worker 0 is first. May we fix the cheapest job for them now?', right: 'No, that can make a later job expensive', wrong: ['Yes, the cheapest first is always best', 'Yes, but only for the first worker'] };
      s(10, `Given: ${name(m)}. Next is worker ${w}. ${say.join('. ')}.`, show(w, m, to), [['mask', m.toString(2).padStart(n, '0')], ['w', w], ['best[mask]', best[m]]], ask ? { ask } : {});
    }
    s(13, `Every job is given. The lowest cost is ${best[all]}.`, show(-1, all, [], 'hit'), [['answer', best[all]]], { end: true }); F.res = best[all]; return F;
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
    { init: [2], ops: [['put', 4, 40], ['put', 7, 70], ['get', 4], ['put', 9, 90], ['get', 7]] },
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
    const id = x => (x ? x.id : '–'), many = n => `${n} ${n === 1 ? 'key' : 'keys'}`, asked = new Set(), once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask }));
    // marks: node -> colour. links: the links that changed in this step, as [node, 'next' or 'prev'].
    const show = (node, c, links = []) => {
      const ch = (x, k) => (links.some(([y, l]) => x === y && k === l) ? 'on' : ''), mark = x => (x === node ? c : x.key === undefined ? 'pre' : '');
      return [
        nowCall(d, q),
        G('the list, newest first (marked = changed now)', [row.map(x => ({ v: x.key === undefined ? '' : x.value, c: mark(x) })), ...['prev', 'next'].map(k => row.map(x => ({ v: id(x[k]), c: ch(x, k) })))], { ch: row.map(id), rh: ['value', 'prev', 'next'] }),
        L(`map: the keys it knows (room for ${cap})`, [...map].map(([k, x]) => `${k} → ${x.id}`)),
      ];
    };
    const vars = (...more) => [['cap', cap], ['size', map.size], ...more];
    const cut = x => {
      const a = x.prev, b = x.next; a.next = b; b.prev = a;
      s(12, `cut(${x.id}): two links change. ${a.id}.next is now ${b.id}, and ${b.id}.prev is now ${a.id}. No node leads to ${x.id} any more.`, show(x, 'out', [[a, 'next'], [b, 'prev']]), vars(),
        once('cut', { q: `${x.id} must leave its place in the list. Which links change?`, right: 'one link in each of its two neighbours', wrong: ['the links of all nodes behind it', `only the links of ${x.id} itself`] }));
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
        const ask = { q: `The cache holds ${order.length ? `the keys ${order.map(y => y.key).join(', ')} (newest first)` : 'no keys'}. What does get(${key}) do?`, right: x ? `returns ${x.value}, and ${x.id} moves to the front` : 'it returns −1 and changes nothing', wrong: x ? [`returns ${x.value}, and nothing moves`, 'it returns −1'] : ['it adds the key', 'it removes the oldest key'] };
        if (!x) { res.push(-1); s(22, `get(${key}): the map does not know key ${key}. Return −1. The list stays as it is.`, show(), vars(['key', key]), { ask }); return; }
        s(21, `get(${key}): the map leads straight to ${x.id}, with no walk along the list. Its value is ${x.value}.`, show(x, 'on'), vars(['key', key]), { ask });
        cut(x); addFront(x); res.push(x.value);
        s(25, `Return ${x.value}. ${x.id} was used just now, so it stands at the front.`, show(x, 'hit'), vars(['key', key]));
        return;
      }
      let n = x;
      if (x) { const was = x.value; x.value = value; s(30, `put(${key}, ${value}): key ${key} is there already. Its value changes from ${was} to ${value}. This is a use, so the node must move.`, show(x, 'on'), vars(['key', key])); cut(x); }
      else { n = { id: `n${key}`, key, value }; map.set(key, n); s(34, `put(${key}, ${value}): key ${key} is new. Make a node for it, ${n.id}, and store it in the map. It is not in the list yet.`, show(), vars(['key', key])); }
      addFront(n);
      if (map.size > cap) {
        const old = tail.prev, right = `${old.id}, the one before tail`;
        s(38, `${many(map.size)}, but room for ${cap}. The node before tail was used longest ago: ${old.id}. tail.prev finds it in one step.`, show(old, 'bad'), vars(['old', old.id]), { ask: { q: `There is room for ${many(cap)}, and the map has ${map.size}. Which node must go?`, right, wrong: [`${n.id}, the one after head`, 'tail, the last node'] } });
        cut(old);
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
    { init: [[20, 9, 31, 4, 15, 26]], ops: [['search', 15], ['insert', 12], ['delete', 9]] },
    { init: [[20, 9, 31, 4, 15, 26]], ops: [['delete', 31], ['delete', 4], ['delete', 20]] },
    { init: [[1, 2, 3, 4]], ops: [['search', 4], ['search', 5]] },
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
    const F = [], s = rec(F), res = [], asked = new Set(), once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask })); let root = null, q = -1;
    const plain = (t, x) => { if (!t) return { val: x, left: null, right: null }; if (x < t.val) t.left = plain(t.left, x); else if (x > t.val) t.right = plain(t.right, x); return t; };
    d.init[0].forEach(x => { root = plain(root, x); });
    const sorted = t => (t ? [...sorted(t.left), t, ...sorted(t.right)] : []);
    // on: the node of this step. c: its colour. also: a second marked node.
    const show = (on, c = 'on', also) => {
      const row = sorted(root), id = new Map(row.map((n, i) => [n, i])), at = n => (n ? id.get(n) : -1), nodes = row.map((n, i) => ({ v: n.val, l: at(n.left), r: at(n.right), x: i, y: 0 }));
      const deep = (n, y) => { if (n) { nodes[at(n)].y = y; deep(n.left, y + 1); deep(n.right, y + 1); } }; deep(root, 0);
      const cls = i => (row[i] === on ? c : row[i] === also ? 'r2' : '');
      return [
        nowCall(d, q),
        TR('the tree (from left to right the values are sorted)', { nodes, root: at(root) }, cls),
      ];
    };
    const v = n => (n ? n.val : 'null'), side = (x, n) => (x < n.val ? 'left' : 'right');
    const down = (line, x, n, vars = []) => { const go = side(x, n), other = go === 'left' ? 'right' : 'left';
      s(line, `${x} is ${go === 'left' ? 'smaller' : 'bigger'} than ${n.val}, so go ${go}. Every value on the ${other} is ${go === 'left' ? 'bigger' : 'smaller'} than ${n.val}: ${x} cannot be there.`, show(n), [['x', x], ['node', n.val], ...vars],
        once('side', { q: `x is ${x}, and this node holds ${n.val}. Where can ${x} be?`, right: `only on the ${go}`, wrong: [`only on the ${other}`, 'on both sides'] })); };
    s(4, root ? `The tree after inserting ${d.init[0].join(', ')}, one after the other. At every node, smaller values are on the left and bigger ones on the right.` : 'The tree is empty. root is null.', show(null), [['root', v(root)]]);
    const add = (n, x) => {
      if (!n) { const made = { val: x, left: null, right: null }; s(13, `This place is empty, so ${x} belongs here. Make its node. The caller stores it as ${root ? 'a child of the node above' : 'the root'}.`, show(null), [['x', x], ['node', 'null']], root ? once('leaf', { q: `The walk for ${x} has reached an empty place. What happens to the nodes above?`, right: `nothing, ${x} becomes a new leaf here`, wrong: ['they move down by one', 'the tree is sorted again'] }) : {}); return made; }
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
        s(!n.left ? 24 : 25, up ? `${x} has only a ${n.left ? 'left' : 'right'} child, ${up.val}. Return ${up.val}: it moves up to the place of ${x}, with everything below it.` : `${x} has no child. Return null, so the place becomes empty.`, show(n, 'bad', up), [['x', x], ['node', x]],
          up ? once('one', { q: `${x} has only one child, ${up.val}. What takes the place of ${x}?`, right: `${up.val}, with everything below it`, wrong: ['the next bigger value of the whole tree', 'nothing, the place stays empty'] }) : {});
        return up;
      }
      let next = n.right; while (next.left) next = next.left;
      let low = n.left; while (low.right) low = low.right;
      const wrong = sorted(n.left).concat(sorted(n.right)).filter(y => y !== next && y !== low).slice(-1).map(y => String(y.val)).concat('either of its children');
      s(27, `${x} has two children. Take the next bigger value: one step right, then left to the end. That is ${next.val}.`, show(n, 'bad', next), [['x', x], ['node', x], ['next', next.val]],
        wrong.length > 1 ? once('two', { q: `${x} has two children. Which value can take its place, so that the order stays right?`, right: `the next bigger one, ${next.val}`, wrong: wrong }) : {});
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
  fn: 'Heap',
  code: [
    'class Heap {',
    '  constructor(cmp = (a, b) => a - b) {     // below 0 means: a comes out first',
    '    this.cmp = cmp;',
    '    this.a = [];                           // children of i: 2i + 1 and 2i + 2',
    '  }',
    '  get size() { return this.a.length; }',
    '  peek() { return this.a[0]; }',
    '  push(x) {',
    '    const a = this.a;',
    '    a.push(x);                             // the next free place in the tree',
    '    let i = a.length - 1;',
    '    while (i > 0) {',
    '      const p = (i - 1) >> 1;              // the parent',
    '      if (this.cmp(a[p], a[i]) <= 0) break;',
    '      [a[p], a[i]] = [a[i], a[p]];         // the smaller value goes up',
    '      i = p;',
    '    }',
    '  }',
    '  pop() {',
    '    const a = this.a, top = a[0], last = a.pop();',
    '    if (!a.length) return top;             // last was the only value',
    '    a[0] = last;                           // the last value fills the hole',
    '    let i = 0;',
    '    for (;;) {',
    '      const l = 2 * i + 1, r = l + 1;',
    '      let m = i;                           // the smallest of the three',
    '      if (l < a.length && this.cmp(a[l], a[m]) < 0) m = l;',
    '      if (r < a.length && this.cmp(a[r], a[m]) < 0) m = r;',
    '      if (m === i) return top;             // no child is smaller',
    '      [a[i], a[m]] = [a[m], a[i]];         // the smaller child goes up',
    '      i = m;',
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
      nowCall(d, q),
      TR('the heap as a tree (small number = index in the array)', buildTree(a), cls, i => String(i)), A('the array a: the same values, level by level', a, { cls })]; };
    s(4, 'The heap starts empty. The tree is only a picture: the values stand in one array, level by level.', show(), [['size', 0]]);
    d.ops.forEach(([m, x], k) => {
      q = k;
      if (m === 'peek') { res.push(a[0]); s(7, `peek(): the smallest value is always at index 0. Return ${a[0]} and change nothing.`, show([0], 'hit'), [['size', a.length]]); return; }
      if (m === 'push') {
        a.push(x); let i = a.length - 1;
        s(10, `push(${x}): put ${x} at the end, index ${i}. ${i ? 'So the tree has no gap. Only the order may be wrong now.' : 'It is the only value.'}`, show([i]), [['size', a.length], ['i', i]]);
        while (i > 0) {
          const p = (i - 1) >> 1, ask = { q: `${a[i]} stands at index ${i}, and its parent at index ${p} is ${a[p]}. Swap them?`, right: a[p] <= a[i] ? 'no, the parent is not bigger' : 'yes, the parent is bigger', wrong: [a[p] <= a[i] ? 'yes, a new value must go up' : 'no, a new value stays at the end'] };
          if (a[p] <= a[i]) { s(14, `The parent ${a[p]} is not bigger than ${a[i]}, so stop. All parents above are not bigger either.`, show([i, p], 'hit'), [['i', i], ['p', p]], { ask }); break; }
          [a[p], a[i]] = [a[i], a[p]]; s(15, `The parent ${a[i]} is bigger than ${a[p]}: swap them. ${a[p]} is now at index ${p}${p ? '' : ', the top'}.`, show([p]), [['i', i], ['p', p]], { ask }); i = p;
        }
        res.push(null); return;
      }
      const top = a[0], last = a.pop();
      if (!a.length) { res.push(top); s(21, `pop(): ${top} was the only value. Return it. The heap is empty.`, show(), [['top', top], ['size', 0]]); return; }
      a[0] = last; let i = 0;
      s(22, `pop(): keep ${top} as the answer. The last value, ${last}, fills the hole at index 0, so the tree has no gap.`, show([0]), [['top', top], ['i', 0], ['size', a.length]]);
      for (;;) {
        const l = 2 * i + 1, r = l + 1, n = a.length; let c = i; if (l < n && a[l] < a[c]) c = l; if (r < n && a[r] < a[c]) c = r;
        const kids = l >= n ? 'has no child' : `is not bigger than its child${r < n ? `ren ${a[l]} and ${a[r]}` : ` ${a[l]}`}`;
        const ask = r < n && a[l] !== a[r] && c !== i ? { ask: { q: `${a[i]} has the children ${a[l]} and ${a[r]}. What happens?`, right: `${a[i]} changes places with ${a[c]}`, wrong: [`${a[i]} changes places with ${a[c === l ? r : l]}`, `${a[i]} stays`] } } : {};
        if (c === i) { res.push(top); s(29, `${a[i]} ${kids}, so it stays at index ${i}. Return ${top}.`, show([i], 'hit'), [['top', top], ['i', i]]); return; }
        [a[i], a[c]] = [a[c], a[i]]; s(30, `${a[i]} is ${r < n ? (a[l] === a[r] ? 'as small as the other child' : 'the smaller child') : 'the only child'} and smaller than ${a[c]}. Swap them: ${a[c]} sinks to index ${c}.`, show([c]), [['top', top], ['i', i], ['m', c]], ask); i = c;
      }
    });
    const got = res.filter(x => x !== null);
    s(F[F.length - 1].line, `All calls are done. ${got.length ? `The ${got.length > 1 ? 'answers are' : 'answer is'} ${got.join(', ')}. ` : ''}push returns nothing. Each push or pop moved one value along one path.`, show(), [['size', a.length]], { end: true });
    F.res = res; return F;
  },
};

// ---------- reverse a linked list ----------
OWN.reverse = {
  fn: 'reverseList',
  code: [
    'function reverseList(head) {',
    '  let prev = null, cur = head;',
    '  while (cur) {',
    '    const next = cur.next;     // save the rest first',
    '    cur.next = prev;           // turn the arrow',
    '    prev = cur;',
    '    cur = next;',
    '  }',
    '  return prev;                 // the old last node',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.head))),
  presets: [{ head: [7, 2, 9, 4] }, { head: [5, 8] }, { head: [3] }],
  gen: () => ({ head: R(rnd(8), 1, 20) }),
  tests: [[{ head: [] }, []], [{ head: [1] }, [1]], [{ head: [1, 2] }, [2, 1]], [{ head: [4, 4, 6] }, [6, 4, 4]]],
  brute: d => d.head.slice().reverse(),
  run(d) {
    const a = d.head, n = a.length, F = [], s = rec(F), nx = a.map((_, i) => (i + 1 < n ? i + 1 : -1));
    const show = (prev, cur, next) => [CH('the list (green = turned already)', a, nx.slice(), { cls: i => (i === cur ? 'on' : i <= prev ? 'hit' : ''), ptrs: [['prev', prev, 'p2'], ['cur', cur, 'p1'], ['next', next, 'p3']].filter(p => p[1] >= 0 && p[1] < n).map(([m, i, c]) => ({ n: m, i, c })) })];
    const v = i => (i >= 0 && i < n ? a[i] : 'null'), vars = (p, c, x) => [['prev', v(p)], ['cur', v(c)], ...(x === undefined ? [] : [['next', v(x)]])];
    s(2, n ? `Nothing is turned yet, so prev is null. cur is the head, ${a[0]}.` : 'The list is empty: cur is null at once.', show(-1, 0), vars(-1, 0));
    for (let i = 0; i < n; i++) {
      s(4, i + 1 < n ? `Save next = ${a[i + 1]}. The arrow of ${a[i]} is the only way to the rest, and it is about to change.` : `${a[i]} is the last node, so next is null.`, show(i - 1, i, i + 1), vars(i - 1, i, i + 1),
        i === 0 && n > 2 ? { ask: { q: `The arrow of ${a[0]} turns in the next step. What happens if nobody saves next now?`, right: `every node behind ${a[0]} is lost`, wrong: ['nothing, cur.next still leads there', `only node ${a[1]} is lost`] } } : {});
      nx[i] = i - 1;
      s(5, i ? `Turn the arrow: ${a[i]} now leads back to ${a[i - 1]}.` : `Turn the arrow: ${a[0]} now leads to null, because it will be the last node.`, show(i - 1, i, i + 1), vars(i - 1, i, i + 1),
        i === 1 ? { ask: { q: `cur is ${a[1]}, prev is ${a[0]}. Where does the arrow of ${a[1]} lead after this step?`, right: `back to prev, ${a[0]}`, wrong: ['to null', n > 2 ? `on to ${a[2]}, as before` : 'to itself'] } } : {});
      s(7, `Move both one node on: prev = ${a[i]}, cur = ${v(i + 1)}. ${i + 1 < n ? 'Everything up to prev is reversed, everything from cur on is untouched.' : 'No node is left.'}`, show(i, i + 1), vars(i, i + 1));
    }
    s(9, n ? `Return prev, ${a[n - 1]}. From there the arrows give ${a.slice().reverse().join(', ')}.` : 'Return prev, which is null: the empty list.', show(n - 1, n), vars(n - 1, n), { end: true, ...(n > 1 ? { ask: { q: 'cur is null and the loop ends. Which variable holds the new head?', right: 'prev, the node of the last round', wrong: ['cur, because it moved last', 'head, as at the start'] } } : {}) });
    F.res = a.slice().reverse(); return F;
  },
};

// ---------- Floyd: fast and slow ----------
const loopList = d => { const l = d.head.map(val => ({ val, next: null })); l.forEach((x, i) => { x.next = l[i + 1] || (d.pos >= 0 ? l[d.pos] : null); }); return l; };
OWN.floydlist = {
  fn: 'detectCycle',
  code: [
    'function detectCycle(head) {',
    '  let slow = head, fast = head;',
    '  while (fast && fast.next) {',
    '    slow = slow.next;            // one node',
    '    fast = fast.next.next;       // two nodes',
    '    if (slow === fast) {         // they met: there is a loop',
    '      slow = head;               // fast stays where it is',
    '      while (slow !== fast) {    // now both move one node',
    '        slow = slow.next;',
    '        fast = fast.next;',
    '      }',
    '      return slow;               // the first node of the loop',
    '    }',
    '  }',
    '  return null;                   // fast reached the end: no loop',
    '}',
  ],
  call: (f, d) => { const l = loopList(d); return l.indexOf(f(l[0] || null)); },
  presets: [{ head: [3, 8, 5, 1, 9, 6], pos: 2 }, { head: [4, 7, 2, 6], pos: -1 }, { head: [2, 5, 9], pos: 0 }],
  gen: () => { const head = R(rnd(8), 1, 20); return { head, pos: rnd(head.length + 1) - 1 }; },
  tests: [[{ head: [], pos: -1 }, -1], [{ head: [1], pos: -1 }, -1], [{ head: [1], pos: 0 }, 0], [{ head: [1, 2], pos: 1 }, 1], [{ head: [6, 6, 6, 6], pos: 1 }, 1]],
  brute: d => { const l = loopList(d), seen = new Set(); let x = l[0]; while (x) { if (seen.has(x)) return l.indexOf(x); seen.add(x); x = x.next; } return -1; },
  run(d) {
    const a = d.head, n = a.length, F = [], s = rec(F), nx = a.map((_, i) => (i + 1 < n ? i + 1 : d.pos)), uniq = new Set(a).size === n, at = i => (i < 0 ? 'null' : uniq ? `node ${a[i]}` : `index ${i}`), lap = d.pos < 0 ? 0 : n - d.pos;
    let slow = n ? 0 : -1, fast = slow, k = 0;
    const show = (c = 'on') => [CH('the list', a, nx, { cls: i => (i === slow && i === fast ? c : i === slow ? 'on' : i === fast ? 'r2' : ''), ptrs: [{ n: 'slow', i: slow, c: 'p1' }, { n: 'fast', i: fast, c: 'p2' }].filter(p => p.i >= 0) }), L('steps from the head', [`slow ${k}`, `fast ${2 * k}`])];
    const vars = () => [['slow', at(slow)], ['fast', at(fast)]];
    s(2, n ? 'Both start at the head. slow will move one node in each round, fast two.' + (d.pos >= 0 ? ` The last node leads back to ${at(d.pos)}, but the code does not know that yet.` : '') : 'The list is empty: fast is null at once.', show(), vars());
    while (fast >= 0 && nx[fast] >= 0) {
      const s0 = slow, f0 = fast, in0 = lap && s0 >= d.pos && f0 >= d.pos && k, gap = in0 ? (s0 - f0 + lap) % lap : 0;
      slow = nx[slow]; fast = nx[nx[fast]]; k++;
      if (slow === fast) {
        s(6, `Round ${k}: both stand on ${at(slow)}, so there is a loop. slow made ${k} steps and fast ${2 * k}. The ${k} extra steps of fast are whole laps of ${lap}.`, show('hit'), vars(), gap ? { ask: { q: `Both are in the loop, and fast is ${gap} ${gap === 1 ? 'node' : 'nodes'} behind slow. Can fast jump over slow in this round?`, right: 'no, it only comes one node closer', wrong: ['yes, because it moves two nodes', 'yes, if the loop is short'] } } : {});
        slow = 0; const w = [`slow 0`, `fast stays`];
        const show2 = c => { const p = show(c); p[1] = L('steps in the second walk', w.slice()); return p; };
        s(7, `Put slow back on the head. fast stays on ${at(fast)}. From now on both move one node at a time.`, show2(), vars(), { ask: { q: `slow and fast have met on ${at(fast)}. What comes next?`, right: 'slow goes back to the head, fast stays', wrong: ['return this node: the loop starts here', 'both go back to the head'] } });
        const goal = fast;
        if (slow !== fast) {
          s(7, `Where would slow stand after ${k} steps from the head? On ${at(goal)} again: it walked this very way before.`, show2(), vars());
          s(7, `And fast, ${k} steps on from ${at(goal)}? Also on ${at(goal)}, because ${k} steps are ${k === lap ? 'one whole lap' : `${k / lap} whole laps`}. So both would arrive there together.`, show2(), vars());
        }
        let j = 0;
        while (slow !== fast) {
          slow = nx[slow]; fast = nx[fast]; j++; w[0] = `slow ${j}`; w[1] = `fast ${j}`;
          s(10, `One node each: slow is on ${at(slow)}, fast on ${at(fast)}. ${slow === fast ? `slow has just entered the loop, and fast is there too.${slow === goal ? '' : ` Side by side they would go on to ${at(goal)}.`}` : 'slow is still in front of the loop.'}`, show2('hit'), vars(), slow === fast ? { ask: { q: 'Both take one step at a time and will meet again. Where is the first place they share?', right: 'on the first node of the loop', wrong: ['on the last node of the list', 'on the node where they met before'] } } : {});
        }
        s(12, `Return ${uniq ? `node ${a[slow]}, at index ${slow}` : `the node at index ${slow}`}. It is the first node of the loop.`, show2('hit'), vars(), { end: true });
        F.res = slow; return F;
      }
      s(6, `Round ${k}: slow is on ${at(slow)}, fast on ${at(fast)}. ${lap && slow >= d.pos ? `Both are in the loop now, and fast is ${(slow - fast + lap) % lap} behind.` : 'Not the same node, so go on.'}`, show(), vars());
    }
    s(15, n ? `${fast < 0 ? 'fast is null' : 'fast is on the last node'}: the list has an end, so there is no loop. Return null.` : 'Return null: no node, no loop.', show(), vars(), { end: true, ...(n > 1 ? { ask: { q: `${fast < 0 ? 'fast is null' : 'fast stands on the last node'}. What does that prove?`, right: 'the list ends, so it has no loop', wrong: ['the loop starts at the head', 'nothing yet, slow must go on'] } } : {}) });
    F.res = -1; return F;
  },
};

// ---------- tree traversal ----------
OWN.traverse = {
  fn: 'traverse',
  code: [
    'function traverse(root) {',
    '  const pre = [], ino = [], post = [];',
    '  const visit = node => {',
    '    if (!node) return;            // an empty place',
    '    pre.push(node.val);           // pre-order: before both sides',
    '    visit(node.left);',
    '    ino.push(node.val);           // in-order: between the sides',
    '    visit(node.right);',
    '    post.push(node.val);          // post-order: after both sides',
    '  };',
    '  visit(root);',
    '  return [pre, ino, post];        // keep only the line you need',
    '}',
  ],
  call: (f, d) => f(DSA.tree.from(d.lv)),
  presets: [{ lv: [6, 3, 8, 1, 5] }, { lv: [2, null, 7, 4] }, { lv: [] }],
  gen: () => ({ lv: rnd(12) ? randLevel(2 + rnd(7), 1, 20) : [] }),
  tests: [[{ lv: [] }, [[], [], []]], [{ lv: [4] }, [[4], [4], [4]]], [{ lv: [1, 2, 3] }, [[1, 2, 3], [2, 1, 3], [2, 3, 1]]], [{ lv: [1, null, 2, 3] }, [[1, 2, 3], [1, 3, 2], [3, 2, 1]]]],
  // Slow and different: every order is put together from the finished lists of the two sides.
  brute: d => { const f = n => { if (!n) return [[], [], []]; const [a, b, c] = f(n.left), [x, y, z] = f(n.right); return [[n.val, ...a, ...x], [...b, n.val, ...y], [...c, ...z, n.val]]; }; return f(DSA.tree.from(d.lv)); },
  run(d) {
    const tr = buildTree(d.lv), N = tr.nodes, F = [], s = rec(F), pre = [], ino = [], post = [], st = [], done = new Set(), asked = new Set();
    const show = (i, c = 'on') => [TR('the tree', tr, k => (k === i ? c : done.has(k) ? 'pre' : st.includes(k) ? 'sel' : '')), G('the three orders', [['pre', pre], ['in', ino], ['post', post]].map(([, l]) => Array.from({ length: Math.max(N.length, 1) }, (_, k) => ({ v: k < l.length ? l[k] : '', c: k === l.length - 1 ? 'hit' : '' }))), { rh: ['pre', 'in', 'post'] })];
    const vars = () => [['open calls', st.map(k => N[k].v).join(' → ') || 'none']], once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask }));
    s(2, N.length ? 'One walk visits every node. Each node is passed three times: before, between and after its two sides.' : 'The tree is empty.', show(-1), vars());
    const visit = i => {
      const x = N[i]; st.push(i); pre.push(x.v);
      s(5, `Enter ${x.v}. Pre-order writes it now, before its two sides.`, show(i), vars());
      if (x.l >= 0) visit(x.l);
      ino.push(x.v);
      s(7, `${x.l >= 0 ? `The left side of ${x.v} is done` : `${x.v} has no left side`}. In-order writes ${x.v} now.`, show(i), vars(),
        x.l >= 0 && x.r >= 0 && st.length > 1 ? once('in', { q: `The left side of ${x.v} is done. Its right side is still waiting. Which list gets ${x.v} now?`, right: 'the in-order list', wrong: ['the pre-order list', 'the post-order list'] }) : {});
      if (x.r >= 0) visit(x.r);
      post.push(x.v); st.pop(); done.add(i); const up = st.length ? N[st[st.length - 1]] : null;
      s(9, `${x.r >= 0 ? `Both sides of ${x.v} are done` : `${x.v} has no right side`}. Post-order writes ${x.v}. ${up ? `This call ends, and ${up.v} goes on.` : 'The first call ends.'}`, show(i, 'hit'), vars(),
        x.l < 0 && x.r < 0 && up ? once('back', { q: `${x.v} is finished. How does the walk know where to go on?`, right: 'the call of its parent is still open', wrong: ['it starts again at the root', 'the node has a link to its parent'] }) : !up && x.l >= 0 && x.r >= 0 ? once('last', { q: `The root ${x.v} is the last node written. In which list does it stand last?`, right: 'post-order: both sides came first', wrong: ['pre-order: it was entered first', 'in-order: it is in the middle'] }) : {});
    };
    if (N.length) visit(0);
    s(12, N.length ? `Pre-order: ${pre.join(', ')}. In-order: ${ino.join(', ')}. Post-order: ${post.join(', ')}. The walk was the same for all three.` : 'All three lists are empty.', show(-1), vars(), { end: true });
    F.res = [pre, ino, post]; return F;
  },
};

// ---------- level order ----------
OWN.levels = {
  fn: 'levelOrder',
  code: [
    'function levelOrder(root) {',
    '  if (!root) return [];',
    '  const out = [];',
    '  let q = [root];                    // exactly one level',
    '  while (q.length) {',
    '    const level = [], next = [];',
    '    for (const node of q) {',
    '      level.push(node.val);',
    '      if (node.left) next.push(node.left);',
    '      if (node.right) next.push(node.right);',
    '    }',
    '    out.push(level);',
    '    q = next;                        // one level down',
    '  }',
    '  return out;',
    '}',
  ],
  call: (f, d) => f(DSA.tree.from(d.lv)),
  presets: [{ lv: [6, 3, 9, 1, 5, 7, null, null, null, 4, null, null, 8] }, { lv: [2, null, 5, 8] }, { lv: [] }],
  gen: () => ({ lv: rnd(12) ? randLevel(2 + rnd(8), 1, 20) : [] }),
  tests: [[{ lv: [] }, []], [{ lv: [4] }, [[4]]], [{ lv: [1, 2, 3, null, 4] }, [[1], [2, 3], [4]]], [{ lv: [1, null, 1, null, 1] }, [[1], [1], [1]]]],
  // Slow and different: a deep walk that puts each value into the list of its depth.
  brute: d => { const out = [], f = (n, k) => { if (!n) return; (out[k] = out[k] || []).push(n.val); f(n.left, k + 1); f(n.right, k + 1); }; f(DSA.tree.from(d.lv), 0); return out; },
  run(d) {
    const tr = buildTree(d.lv), N = tr.nodes, F = [], s = rec(F), out = [], done = new Set(); let q = N.length ? [0] : [], dep = 0, askQ = 0, askGap = 0;
    const vals = l => l.map(i => N[i].v), show = (cur, next = []) => [TR('the tree', tr, i => (i === cur ? 'on' : next.includes(i) ? 'r2' : q.includes(i) ? 'sel' : done.has(i) ? 'pre' : '')), L('the two lists', [`q: ${vals(q).join(', ') || 'empty'}`, `next: ${vals(next).join(', ') || 'empty'}`])];
    const vars = () => [['out', `[${out.map(l => `[${l.join(', ')}]`).join(', ')}]`]];
    if (!N.length) { s(2, 'The tree is empty. Return an empty list.', show(-1), vars(), { end: true, ask: { q: 'The root is null. What must come back?', right: 'an empty list', wrong: ['a list with one empty level', 'null'] } }); F.res = out; return F; }
    s(4, `q starts with the root ${N[0].v}: that is all of level 0.`, show(-1), vars());
    while (q.length) {
      const next = [];
      q.forEach(i => {
        const x = N[i], kids = [x.l, x.r].filter(k => k >= 0); next.push(...kids);
        const half = kids.length === 1, ask = half && !askGap ? (askGap = 1, { q: `${x.v} has no ${x.l < 0 ? 'left' : 'right'} child. What goes into next for the empty place?`, right: 'nothing, it is skipped', wrong: ['null, to keep the place', `${x.v} once more`] }) : null;
        s(kids.length ? (x.r >= 0 ? 10 : 9) : 8, `Write down ${x.v}. ${kids.length === 2 ? `Its children ${N[x.l].v} and ${N[x.r].v} go into next.` : half ? `It has only a ${x.l < 0 ? 'right' : 'left'} child: ${N[kids[0]].v} goes into next.` : 'It has no child, so next stays as it is.'}`, show(i, next), vars(), ask ? { ask } : {});
      });
      out.push(vals(q)); q.forEach(i => done.add(i)); const old = vals(q); q = next; dep++;
      const last = !next.length, ask = last ? null : dep === 1 && next.length > 1 ? { q: `Suppose the children went into q itself, and the loop ran until q is empty. What would come out?`, right: 'one list with all levels mixed', wrong: ['the same result', 'the levels in reverse order'] } : dep > 1 && !askQ && next.length > 1 ? (askQ = 1, { q: `The level [${old.join(', ')}] is done. What does q hold in the next round?`, right: `[${vals(next).join(', ')}]`, wrong: [`[${vals(next).reverse().join(', ')}]`, `[${old.concat(vals(next)).join(', ')}]`] }) : null;
      s(13, last ? `Level ${dep - 1} is complete: [${old.join(', ')}]. next is empty, so the loop ends.` : `Level ${dep - 1} is complete: [${old.join(', ')}]. next becomes q: exactly level ${dep}.`, show(-1), vars(), ask && new Set([ask.right, ...ask.wrong]).size === 3 ? { ask } : {});
    }
    s(15, `Return ${out.length} ${out.length === 1 ? 'level' : 'levels'}: ${out.map(l => `[${l.join(', ')}]`).join(', ')}. Each node was in q once.`, show(-1), vars(), { end: true, ask: N.length === 1 ? { q: 'The only node is done. When does the loop stop?', right: 'when next is empty', wrong: ['when a leaf is met'] } : undefined });
    if (!F[F.length - 1].ask) delete F[F.length - 1].ask;
    F.res = out; return F;
  },
};

// ---------- lowest common ancestor ----------
OWN.ancestor = {
  fn: 'lca',
  code: [
    'function lca(root, p, q) {',
    '  if (!root || root === p || root === q) return root;',
    '  const L = lca(root.left, p, q);',
    '  const R = lca(root.right, p, q);',
    '  if (L && R) return root;       // one on each side: they meet here',
    '  return L || R;                 // pass up what was found, or null',
    '}',
  ],
  // p and q are the values of two nodes; all values are different.
  call: (f, d) => { const root = DSA.tree.from(d.lv), find = (n, v) => (!n || n.val === v ? n : find(n.left, v) || find(n.right, v)); return f(root, find(root, d.p), find(root, d.q)).val; },
  presets: [{ lv: [9, 4, 12, 7, 1, null, 3, null, null, 8, 5], p: 7, q: 5 }, { lv: [9, 4, 12, 7, 1, null, 3], p: 4, q: 1 }, { lv: [9, 4, 12, 7, 1, null, 3], p: 7, q: 3 }],
  gen: () => { const lv = randLevel(3 + rnd(7), 1, 9), free = Array.from({ length: 20 }, (_, i) => i + 1).sort(() => Math.random() - 0.5), l = lv.map(v => (v === null ? null : free.pop())), all = l.filter(v => v !== null), i = rnd(all.length), p = all.splice(i, 1)[0]; return { lv: l, p, q: all.length ? pick(all) : p }; },
  tests: [[{ lv: [1, 2], p: 1, q: 2 }, 1], [{ lv: [1, 2, 3], p: 3, q: 2 }, 1], [{ lv: [5, 3, null, 1, 4], p: 1, q: 4 }, 3], [{ lv: [5, 3, null, 1, 4], p: 4, q: 3 }, 3]],
  // Slow and different: write down both paths from the root and take the last node they share.
  brute: d => { const path = (n, v) => { if (!n) return null; if (n.val === v) return [v]; const t = path(n.left, v) || path(n.right, v); return t && [n.val, ...t]; }, root = DSA.tree.from(d.lv), a = path(root, d.p), b = path(root, d.q); return a.filter((v, i) => b[i] === v).pop(); },
  run(d) {
    const tr = buildTree(d.lv), N = tr.nodes, F = [], s = rec(F), back = {}, st = [], v = i => (i < 0 ? 'null' : N[i].v), asked = new Set();
    const show = (i, c = 'on') => [TR('p and q are orange. Under a node: what its call returned', tr, k => (k === i ? c : N[k].v === d.p || N[k].v === d.q ? 'r2' : st.includes(k) ? 'sel' : k in back ? 'pre' : ''), k => (k in back ? `→ ${v(back[k])}` : '')), L('open calls', st.map(v), 'stack')];
    const vars = (l, r) => [['p', d.p], ['q', d.q], ...(l === undefined ? [] : [['L', v(l)], ['R', v(r)]])], once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask }));
    s(2, `Find the lowest node that has both ${d.p} and ${d.q} below it, or is one of them. Each call answers: what did you find in your part?`, show(-1), vars());
    const f = i => {
      const x = N[i], me = x.v === d.p || x.v === d.q; st.push(i);
      if (me) { back[i] = i; s(2, `This is ${x.v === d.p ? 'p' : 'q'}, ${x.v}. Return it at once. If the other one is below, ${x.v} is the answer anyway.`, show(i, 'hit'), vars(), once('stop', { q: `The call has reached ${x.v}, which is ${x.v === d.p ? 'p' : 'q'}. Must it search below this node?`, right: 'no, it returns this node at once', wrong: ['yes, the other node may be below', 'yes, but only on the left'] })); st.pop(); return i; }
      if (x.l < 0 && x.r < 0) { back[i] = -1; s(6, `${x.v} is neither p nor q and has no children. Return null.`, show(i), vars(-1, -1)); st.pop(); return -1; }
      s(3, `${x.v} is neither p nor q. Ask its left side first, then its right side.`, show(i), vars());
      const l = x.l < 0 ? -1 : f(x.l), r = x.r < 0 ? -1 : f(x.r);
      if (l >= 0 && r >= 0) { back[i] = i; s(5, `The left side found ${v(l)}, the right side ${v(r)}. So p and q meet at ${x.v}: return ${x.v} itself.`, show(i, 'hit'), vars(l, r), once('split', { q: `At ${x.v}, the left side found ${v(l)} and the right side ${v(r)}. What does ${x.v} return?`, right: `itself, ${x.v}`, wrong: [`the left result, ${v(l)}`, `the right result, ${v(r)}`] })); }
      else { const g = l >= 0 ? l : r; back[i] = g; s(6, g < 0 ? `Neither side of ${x.v} found p or q. Return null.` : `Only the ${l >= 0 ? 'left' : 'right'} side of ${x.v} found something. Pass ${v(g)} up unchanged.`, show(i), vars(l, r), g < 0 ? {} : once('pass', { q: `At ${x.v}, one side found ${v(g)} and the other side null. What does ${x.v} return?`, right: `what was found: ${v(g)}`, wrong: [`itself, ${x.v}`, 'null, because one is missing'] })); }
      st.pop(); return back[i];
    };
    const g = f(0);
    s(F[F.length - 1].line, `The first call returns ${v(g)}: the lowest common ancestor of ${d.p} and ${d.q}.`, show(g, 'hit'), vars(), { end: true });
    F.res = v(g); return F;
  },
};

// ---------- trie ----------
OWN.trie = {
  fn: 'Trie',
  code: [
    'class Trie {',
    '  constructor() {',
    '    this.root = { kids: {}, end: false };',
    '  }',
    '  insert(word) {',
    '    let node = this.root;',
    '    for (const c of word) {',
    '      if (!node.kids[c]) node.kids[c] = { kids: {}, end: false };',
    '      node = node.kids[c];',
    '    }',
    '    node.end = true;               // a whole word ends here',
    '  }',
    '  walk(text) {                     // the node of the last letter, or null',
    '    let node = this.root;',
    '    for (const c of text) {',
    '      node = node.kids[c];',
    '      if (!node) return null;      // no stored word starts like this',
    '    }',
    '    return node;',
    '  }',
    '  search(word) {',
    '    const node = this.walk(word);',
    '    return node !== null && node.end;',
    '  }',
    '  startsWith(prefix) {',
    '    return this.walk(prefix) !== null;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['insert', 'car'], ['insert', 'cat'], ['search', 'ca'], ['startsWith', 'ca'], ['search', 'cot']] },
    { init: [], ops: [['insert', 'to'], ['insert', 'top'], ['search', 'to'], ['search', 'tops']] },
    { init: [], ops: [['insert', 'if'], ['search', 'i'], ['insert', 'i'], ['search', 'i']] },
  ],
  gen: () => ({ init: [], ops: Array.from({ length: 3 + rnd(4) }, () => [pick(['insert', 'insert', 'search', 'startsWith']), letters(1 + rnd(3), 'abc')]) }),
  tests: [
    [{ init: [], ops: [['search', 'a'], ['startsWith', 'a']] }, [false, false]],
    [{ init: [], ops: [['insert', 'apple'], ['search', 'app'], ['startsWith', 'app'], ['search', 'apple']] }, [null, false, true, true]],
    [{ init: [], ops: [['insert', 'ab'], ['insert', 'ab'], ['insert', 'b'], ['search', 'b'], ['search', 'a']] }, [null, null, null, true, false]],
  ],
  brute: d => { const all = []; return d.ops.map(([m, w]) => { if (m === 'insert') { all.push(w); return null; } return m === 'search' ? all.includes(w) : all.some(x => x.slice(0, w.length) === w); }); },
  run(d) {
    const F = [], s = rec(F), res = [], root = { c: '·', kids: {}, end: false }, asked = new Set(); let q = -1;
    const show = (at, c = 'on', path = []) => {
      const nodes = [], edges = []; let col = 0;
      const lay = (n, y) => { const id = nodes.length, me = { id, v: n.c, y, c: n === at ? c : path.includes(n) ? 'sel' : '', lab: n.end ? 'end' : '' }; nodes.push(me); const ks = Object.keys(n.kids).sort().map(k => { edges.push([id, nodes.length]); return lay(n.kids[k], y + 1); }); me.x = ks.length ? (ks[0].x + ks[ks.length - 1].x) / 2 : col++; return me; };
      lay(root, 0); return [nowCall(d, q), { t: 'tree', label: 'the trie (end = a word ends here)', nodes, edges }];
    };
    const once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask })), said = l => (l.length ? `“${l}”` : 'the root');
    s(3, 'The trie is only an empty root. Each step down will add one letter.', show(root));
    d.ops.forEach(([m, w], i) => {
      q = i; let n = root, sofar = ''; const path = [root], call = `${m}("${w}")`;
      if (m === 'insert') {
        for (const c of w) {
          const old = n.kids[c]; if (!old) n.kids[c] = { c, kids: {}, end: false }; n = n.kids[c]; sofar += c; path.push(n);
          s(9, old ? `${call}: the letter ${c} is there already. Use the same node and make nothing new.` : `${call}: ${said(sofar.slice(0, -1))} has no child ${c}. Make it and step down. This node stands for “${sofar}”.`, show(n, 'on', path), [['c', c], ['path', sofar]],
            old ? once('share', { q: `insert("${w}") needs the letter ${c}, and ${said(sofar.slice(0, -1))} has a child ${c} already. What happens?`, right: 'the old node is used again', wrong: ['a second node with this letter is made', 'the insert stops: the word is there'] }) : {});
        }
        n.end = true; s(11, `All letters of “${w}” are placed. Set the end mark on its last node.`, show(n, 'hit', path), [['path', w], ['end', true]]);
        res.push(null); return;
      }
      for (const c of w) {
        const k = n.kids[c];
        if (!k) { res.push(false); s(17, `${call}: ${said(sofar)} has no child ${c}. No stored word starts with “${sofar + c}”, so the answer is false.`, show(n, 'bad', path), [['c', c], ['answer', false]], once('break', { q: `The walk stands at ${said(sofar)}, and there is no child ${c}. What does this prove?`, right: `no stored word starts with “${sofar + c}”`, wrong: ['nothing yet, other branches must be searched', `“${sofar + c}” is a prefix, but no word`] })); return; }
        n = k; sofar += c; path.push(n); s(16, `${call}: go down to ${c}. The path spells “${sofar}”.`, show(n, 'on', path), [['c', c], ['path', sofar]]);
      }
      const ok = m === 'startsWith' || n.end; res.push(ok);
      s(m === 'search' ? 23 : 26, m === 'startsWith' ? `${call}: the walk reached the last letter, so some word starts like this. The answer is true.` : ok ? `${call}: the last node has an end mark. The answer is true.` : `${call}: the path exists, but its last node has no end mark. The answer is false.`, show(n, ok ? 'hit' : 'bad', path), [['answer', ok]],
        m === 'search' && !n.end ? once('mark', { q: `The walk for search("${w}") found every letter, but the last node has no end mark. The answer?`, right: 'false: it is only the start of a word', wrong: ['true: every letter was found', 'null: the walk broke off'] }) : {});
    });
    q = d.ops.length; const got = res.filter(x => x !== null);
    s(F[F.length - 1].line, `All calls are done. ${got.length ? `The ${got.length > 1 ? 'answers are' : 'answer is'} ${got.join(', ')}. ` : ''}Each call took one step per letter.`, show(null), [], { end: true, ...(asked.size ? {} : { ask: { q: 'What decides how long one call takes?', right: 'the length of its word', wrong: ['the number of stored words', 'the number of nodes'] } }) });
    F.res = res; return F;
  },
};

// ---------- two heaps ----------
OWN.median = {
  fn: 'MedianFinder', uses: ['Heap'],
  code: [
    'class MedianFinder {',
    '  constructor() {',
    '    this.lo = new Heap((a, b) => b - a);   // small half, biggest on top',
    '    this.hi = new Heap((a, b) => a - b);   // big half, smallest on top',
    '  }',
    '  addNum(x) {',
    '    this.lo.push(x);',
    '    this.hi.push(this.lo.pop());           // the biggest of lo moves over',
    '    if (this.hi.size > this.lo.size) this.lo.push(this.hi.pop());',
    '  }',
    '  findMedian() {',
    '    if (this.lo.size > this.hi.size) return this.lo.peek();',
    '    return (this.lo.peek() + this.hi.peek()) / 2;',
    '  }',
    '}',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [], ops: [['addNum', 6], ['addNum', 12], ['findMedian'], ['addNum', 2], ['findMedian'], ['addNum', 9], ['findMedian']] },
    { init: [], ops: [['addNum', 5], ['addNum', 1], ['addNum', 2], ['findMedian']] },
    { init: [], ops: [['addNum', 4], ['addNum', 4], ['findMedian'], ['addNum', -3], ['findMedian']] },
  ],
  gen: () => ({ init: [], ops: Array.from({ length: 3 + rnd(3) }, () => 1 + rnd(20)).flatMap(x => (rnd(2) ? [['addNum', x], ['findMedian']] : [['addNum', x]])).concat([['findMedian']]) }),
  tests: [
    [{ init: [], ops: [['addNum', 7], ['findMedian']] }, [null, 7]],
    [{ init: [], ops: [['addNum', 1], ['addNum', 2], ['findMedian'], ['addNum', 3], ['findMedian']] }, [null, null, 1.5, null, 2]],
    [{ init: [], ops: [['addNum', 5], ['addNum', 1], ['addNum', 2], ['findMedian']] }, [null, null, null, 2]],
    [{ init: [], ops: [['addNum', -1], ['addNum', -1], ['addNum', -4], ['addNum', 0], ['findMedian']] }, [null, null, null, null, -1]],
  ],
  brute: d => { const a = []; return d.ops.map(([m, x]) => { if (m === 'addNum') { a.push(x); return null; } const b = a.slice().sort((p, q) => p - q), h = b.length >> 1; return b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2; }); },
  run(d) {
    const F = [], s = rec(F), res = [], lo = [], hi = [], up = (a, b) => a - b, asked = new Set(); let q = -1;
    const show = (c = '') => { const row = (l, top) => [l.length ? l.map((v, i) => ({ v, c: i === top ? c || 'on' : '' })) : [{ v: '–', c: '' }]]; return [nowCall(d, q), G('lo: the small half (marked = its top, the biggest)', row(lo, lo.length - 1)), G('hi: the big half (marked = its top, the smallest)', row(hi, 0))]; };
    const vars = () => [['lo.size', lo.length], ['hi.size', hi.length]], once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask }));
    s(4, 'Two empty heaps. The picture shows each heap in sorted order, so you see that the two tops stand in the middle.', show(), vars());
    d.ops.forEach(([m, x], i) => {
      q = i;
      if (m === 'addNum') {
        lo.push(x); lo.sort(up); s(7, `Push ${x} into lo first, big or small. The top of lo is now ${lo[lo.length - 1]}.`, show(), vars());
        const t = lo.pop(); hi.push(t); hi.sort(up);
        s(8, `Move the top of lo, ${t}, to hi. ${t === x ? `It is the new number itself.` : `${x} stays: it belongs to the small half.`} Now nothing in lo is bigger than anything in hi.`, show(), vars(),
          lo.length && lo[0] !== t ? once('over', { q: `lo holds ${lo.concat(t).join(', ')}. Which value moves over to hi?`, right: `the top of lo: ${t}`, wrong: [`the smallest of lo: ${lo[0]}`, 'none, it is in the right half'] }) : {});
        if (hi.length > lo.length) { const b = hi.shift(); lo.push(b); lo.sort(up); s(9, `hi has more values than lo. Move its top, ${b}, back. lo may have one more value than hi, never less.`, show(), vars()); }
        res.push(null); return;
      }
      const a = lo[lo.length - 1], odd = lo.length > hi.length, v = odd ? a : (a + hi[0]) / 2; res.push(v);
      s(odd ? 12 : 13, odd ? `lo has one more value, so its top is the middle: the median is ${v}.` : `Both halves are equally big, so the middle is between the tops: (${a} + ${hi[0]}) / 2 = ${v}.`, show('hit'), [...vars(), ['median', v]],
        odd ? once('odd', { q: `lo has ${lo.length} and hi has ${hi.length} of the numbers. Where is the median?`, right: 'at the top of lo', wrong: ['at the top of hi', 'between the two tops'] }) : once('even', { q: `Both heaps hold ${lo.length}. Where is the median?`, right: 'halfway between the two tops', wrong: ['at the top of lo', 'at the top of hi'] }));
    });
    q = d.ops.length; const got = res.filter(x => x !== null);
    s(F[F.length - 1].line, `All calls are done. The medians were ${got.join(', ')}. Each one was read from the tops, without a search.`, show(), vars(), { end: true });
    F.res = res; return F;
  },
};

// ---------- k-way merge ----------
OWN.kway = {
  fn: 'mergeKLists', uses: ['Heap'],
  code: [
    'function mergeKLists(lists) {',
    '  const heap = new Heap((a, b) => a.val - b.val);',
    '  for (const node of lists) if (node) heap.push(node);',
    '  const dummy = { next: null };        // stands before the first node',
    '  let tail = dummy;',
    '  while (heap.size) {',
    '    const node = heap.pop();           // the smallest of all fronts',
    '    tail.next = node;',
    '    tail = node;',
    '    if (node.next) heap.push(node.next);',
    '  }',
    '  return dummy.next;',
    '}',
  ],
  call: (f, d) => DSA.ll.to(f(d.lists.map(DSA.ll.from))),
  presets: [{ lists: [[2, 6, 11], [3, 4], [1, 9]] }, { lists: [[5, 5], [], [1, 5]] }, { lists: [[]] }],
  gen: () => ({ lists: Array.from({ length: 1 + rnd(4) }, () => R(rnd(4), 1, 20).sort((a, b) => a - b)) }),
  tests: [[{ lists: [] }, []], [{ lists: [[], []] }, []], [{ lists: [[1, 3], [2]] }, [1, 2, 3]], [{ lists: [[-2, 0], [-2], [7]] }, [-2, -2, 0, 7]]],
  brute: d => d.lists.flat().sort((a, b) => a - b),
  run(d) {
    const ls = d.lists, F = [], s = rec(F), at = ls.map(() => 0), out = [], cmp = (a, b) => ls[a][at[a]] - ls[b][at[b]], h = new H(cmp), asked = new Set(), w = Math.max(1, ...ls.map(l => l.length));
    function H(c) { this.a = []; this.push = x => this.a.push(x); this.top = () => { let m = 0; this.a.forEach((x, i) => { if (c(x, this.a[m]) < 0) m = i; }); return this.a.splice(m, 1)[0]; }; }
    const val = i => ls[i][at[i]], name = i => `${val(i)} (list ${i})`;
    let popped = -1, inHeap = false;
    const show = () => [...(ls.length ? [G('the lists (marked = the front, in the heap)', ls.map((l, i) => Array.from({ length: w }, (_, k) => ({ v: k < l.length ? l[k] : '', c: k >= l.length ? 'none' : i === popped && k === at[i] ? 'hit' : k < at[i] ? 'out' : inHeap && k === at[i] ? 'on' : '' }))), { rh: ls.map((_, i) => `list ${i}`) })] : []), L('the heap: at most one node per list', h.a.slice().sort(cmp).map(name)), L('the result', out)];
    const once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask })), vars = () => [['heap.size', h.a.length]];
    s(2, 'Every list is sorted, so its smallest unused value is its front. The heap will hold only these fronts.', show(), vars());
    ls.forEach((l, i) => { if (l.length) h.push(i); }); inHeap = true;
    const none = ls.filter(l => !l.length).length;
    s(3, h.a.length ? `Push the front of every list: ${h.a.map(name).join(', ')}.${none ? ' An empty list has no front and is left out.' : ''}` : 'There is no node at all, so the heap stays empty.', show(), vars());
    while (h.a.length) {
      const all = h.a.slice().sort(cmp), i = h.top(), v = val(i), others = all.filter(k => k !== i && val(k) !== v); popped = i; out.push(v);
      s(9, `Pop the smallest front: ${name(i)}. Join it to the end of the result.`, show(), vars(),
        others.length > 1 ? once('min', { q: `The fronts are ${all.map(name).sort().join(', ')}. Why can no value deeper in a list come first?`, right: 'its own front is not bigger', wrong: ['the heap has seen all values', 'the lists have the same length'] }) : {});
      popped = -1; at[i]++;
      if (at[i] < ls[i].length) { const ask = once('next', { q: `${v} came from list ${i}. Which node goes into the heap now?`, right: `the next one of list ${i}: ${val(i)}`, wrong: ['the next one of the shortest list', 'the next ones of all lists'] }); h.push(i); s(10, `The next node of list ${i} is its new front: push ${val(i)}. The heap has one front per list again.`, show(), vars(), ask); }
      else s(10, `List ${i} is used up, so nothing is pushed. The heap gets smaller.`, show(), vars(), h.a.length ? once('empty', { q: `${v} was the last node of list ${i}. What is pushed now?`, right: 'nothing, the heap gets smaller', wrong: ['null, to keep the place', 'the front of another list'] }) : {});
    }
    s(12, out.length ? `The heap is empty, so all ${out.length} nodes are joined: ${out.join(', ')}.` : 'Return dummy.next, which is null: the empty list.', show(), vars(), { end: true });
    F.res = out; return F;
  },
};

// ---------- Fenwick tree ----------
OWN.fenwick = {
  fn: 'Fenwick',
  code: [
    'class Fenwick {',
    '  constructor(nums) {',
    '    this.n = nums.length;',
    '    this.tree = [0, ...nums];             // slot i ends at place i = index + 1',
    '    for (let i = 1; i <= this.n; i++) {   // give each sum to the next longer block',
    '      const up = i + (i & -i);            // i & -i is the lowest 1 bit of i',
    '      if (up <= this.n) this.tree[up] += this.tree[i];',
    '    }',
    '  }',
    '  add(index, change) {',
    '    for (let i = index + 1; i <= this.n; i += i & -i) this.tree[i] += change;',
    '  }',
    '  total(count) {                          // the sum of the first count values',
    '    let sum = 0;',
    '    for (let i = count; i > 0; i -= i & -i) sum += this.tree[i];',
    '    return sum;',
    '  }',
    '  range(l, r) {',
    '    return this.total(r + 1) - this.total(l);',
    '  }',
    '}',
    '// Why i & -i? -i turns all bits of i round and adds 1. Only the lowest 1 bit',
    '// is then 1 in both: 6 is 0110, -6 ends in 1010, together 0010.',
  ],
  call: (C, d) => DSA.ops(C, d),
  presets: [
    { init: [[4, 2, 7, 1, 3, 6, 5, 2]], ops: [['add', 2, 3], ['range', 1, 6]] },
    { init: [[5, 1, 4, 2]], ops: [['range', 1, 2], ['add', 0, -2], ['range', 0, 3]] },
    { init: [[9]], ops: [['add', 0, 1], ['range', 0, 0]] },
  ],
  gen: () => { const n = 1 + rnd(8); return { init: [R(n, 0, 9)], ops: Array.from({ length: 3 }, () => { if (rnd(2)) return ['add', rnd(n), rnd(9) - 4]; const l = rnd(n); return ['range', l, l + rnd(n - l)]; }) }; },
  tests: [[{ init: [[3]], ops: [['range', 0, 0]] }, [3]], [{ init: [[1, 2, 3]], ops: [['range', 0, 2], ['add', 1, 5], ['range', 1, 2], ['range', 0, 0]] }, [6, null, 10, 1]], [{ init: [[0, -2, 4, 4, -1]], ops: [['add', 4, 1], ['range', 3, 4], ['range', 0, 4]] }, [null, 4, 6]]],
  brute: d => { const a = d.init[0].slice(); return d.ops.map(([m, x, y]) => { if (m === 'add') { a[x] += y; return null; } return a.slice(x, y + 1).reduce((p, v) => p + v, 0); }); },
  run(d) {
    const a = d.init[0].slice(), n = a.length, t = [0, ...a], F = [], s = rec(F), res = [], low = i => i & -i, asked = new Set(); let q = -1;
    const wide = Math.max(2, n.toString(2).length), bits = i => `${i} = ${i.toString(2).padStart(wide, '0')}`, lens = []; for (let b = 1; b <= n; b *= 2) lens.unshift(b);
    const span = i => (low(i) === 1 ? `place ${i}` : `places ${i - low(i) + 1} to ${i}`);
    // marks: slot -> colour. path: the slots whose bits are shown.
    const show = (marks, path) => [G('each block shows its sum at its last place, the slot', lens.map(b => Array.from({ length: n }, (_, k) => { const i = Math.ceil((k + 1) / b) * b, mine = i <= n && low(i) === b; return { v: mine && i === k + 1 ? t[i] : '', c: mine ? marks[i] || 'pre' : 'none' }; })).concat([a.map(v => ({ v, c: '' }))]), { ch: a.map((_, k) => k + 1) }), L(path && path.length ? 'the way, in binary' : 'bottom row: the values. Top row: the places', path && path.length ? path.map(bits) : ['longest block first'])];
    const once = (k, ask) => (asked.has(k) ? {} : (asked.add(k), { ask }));
    s(4, `Slot i belongs to a block that ends at place i. The block is as long as the lowest 1 bit of i.${n > 5 ? ' 6 is 110: the lowest 1 bit is 2, so slot 6 will cover places 5 and 6.' : ''} Every slot starts with its own value.`, show({}), [['n', n]]);
    if (n > 5) s(6, 'How does i & -i find this bit? −6 turns all bits of 6 round and adds 1: 0110, 1001, 1010. Only the lowest 1 bit of 6 is 1 in both, so 6 & −6 = 0010 = 2.', [show({ 6: 'on' })[0], L('6 & −6', ['6 = 0110', '−6 = …1010', '& = 0010'])], [['i', 6], ['i & -i', 2]]);
    for (let i = 1; i <= n; i++) { const up = i + low(i); if (up > n) continue; t[up] += t[i]; s(7, `Build, i = ${i}: slot ${i} is complete. Give its ${t[i]} to slot ${up}, the next longer block, which covers ${span(up)}.`, show({ [i]: 'sel', [up]: 'on' }, [i, up]), [['i', i], ['up', up]]); }
    const total = (count, title) => {
      let i = count, sum = 0; const marks = {}, path = [];
      if (!i) s(14, `Now total(0), which is 0. Nothing stands in front.`, show({}), [['sum', 0]]);
      while (i > 0) { const from = path[path.length - 1]; sum += t[i]; marks[i] = 'hit'; path.push(i); const nx = i - low(i);
        s(15, `${title}: slot ${i} covers ${span(i)}: sum = ${sum}. ${nx ? `Remove the lowest 1 bit: ${i} − ${low(i)} = ${nx}, the end of the block before.` : 'Nothing is left in front.'}`, show({ ...marks }, path.slice()), [['i', i], ['sum', sum]],
          from ? once('down', { q: `Slot ${from} covered ${span(from)}. Which slot comes next in this total?`, right: `slot ${i}, right before that block`, wrong: [`slot ${from + 1}, the next one`, 'slot 1, the first one'] }) : {}); i = nx; }
      return sum;
    };
    d.ops.forEach(([m, x, y], k) => {
      q = k;
      if (m === 'add') {
        a[x] += y; const marks = {}, path = []; let i = x + 1;
        while (i <= n) { const from = path[path.length - 1]; t[i] += y; marks[i] = 'hit'; path.push(i); const nx = i + low(i), b = low(i);
          const skip = nx - i > 1 && nx <= n ? ` Slots ${i + 1} to ${nx - 1} are too short to reach back to place ${x + 1}.` : '';
          s(11, `add(${x}, ${y}): slot ${i} covers ${span(i)}${i === x + 1 ? '' : `, so also place ${x + 1}`}. It is now ${t[i]}. ${nx <= n ? `Next: ${i} + ${b} = ${nx}.${skip}` : `Next would be ${i} + ${b} = ${nx}, past the end.`}`, show({ ...marks }, path.slice()), [['i', i], ['change', y]],
            from && i - from === 1 ? once('up', { q: `Slot ${from} is changed. Its lowest 1 bit is 1. Which slot also covers place ${x + 1}?`, right: `slot ${i}, a longer block`, wrong: [`slot ${from - 1}, the one before`, 'no other slot'] }) : from && i - from > 1 ? once('skip', { q: `After slot ${from} comes slot ${i}. Why are the slots between them skipped?`, right: 'their blocks start after the changed place', wrong: ['they are changed later', 'they hold only zeros'] }) : {}); i = nx; }
        res.push(null); return;
      }
      const big = total(y + 1, `range(${x}, ${y}), first ${y + 1} ${y ? 'values' : 'value'}`), small = total(x, x === 1 ? 'Now the first value' : `Now the first ${x} values`), v = big - small; res.push(v);
      s(19, `range(${x}, ${y}) = ${big} − ${small} = ${v}. The values in front of index ${x} are taken away.`, show({}), [['answer', v]]);
    });
    const got = res.filter(v => v !== null);
    s(F[F.length - 1].line, `All calls are done. ${got.length ? `The ${got.length > 1 ? 'answers are' : 'answer is'} ${got.join(', ')}. ` : ''}Each walk took at most one step per bit of n.`, show({}), [], { end: true, ...(asked.size ? {} : { ask: { q: 'Why does a call need so few steps?', right: 'each step uses up one bit of the index', wrong: ['the values are sorted', 'the slots hold single values'] } }) });
    F.res = res; return F;
  },
};

add('Sorting', [
{ id: 'bubble-sort', n: 'Bubble sort', lv: 2, t: 'O(n²), O(n) when the list is sorted already', s: 'O(1)', own: OWN.bubble, ps: [75, 179], go: [1051, 3011, 75, 179],
  key: 'Swapping neighbours carries the biggest value to the end in every pass. A pass without a swap proves that the list is sorted.',
  one: 'Swap neighbours that are in the wrong order until a whole pass needs no swap.',
  when: 'The interviewer asks for it by name, or wants you to compare the simple sorts. In real work you would not choose it.',
  idea: 'The biggest value wins every comparison, so one pass carries it to the end: 6, 2, 9, 4 becomes 2, 6, 4, 9. The next pass does the same for the values that are left. If no neighbours are in the wrong order, the whole list is sorted.',
  why: 'A pass compares each pair of neighbours that is left, and up to n − 1 passes are needed. That is about n² / 2 comparisons. A sorted list needs one pass. The swaps happen inside the list.',
  steps: ['Go through the list and compare each value with its right neighbour.', 'The left one is bigger: swap them.', 'After the pass the biggest value is at the end. Leave it out of the next pass.', 'Stop when a pass makes no swap.'],
  trap: 'Swapping in two plain steps. The first step overwrites the left value, so the second one copies the right value back and one value is lost.',
  bug: { swap: ['[a[i], a[i + 1]] = [a[i + 1], a[i]];', 'a[i] = a[i + 1]; a[i + 1] = a[i];'], in: { nums: [2, 1] }, d: 'the list 2, 1', gives: '[1, 1]', right: '[1, 2]' },
  say: 'Bubble sort is stable but O(n²). The swapped flag makes a sorted list O(n). In real code I call sort((a, b) => a - b), because plain sort() compares as text.',
  vs: [['selection-sort', 'also O(n²), but it makes only one swap for each place'], ['insertion-sort', 'also moves values one step at a time, but stops when the value is in place']],
  pw: { 75: 'At most 300 values, so a bubble sort written by you is fast enough.', 179: 'The same loops with your own test: do these two neighbours stand right?' },
  ext: [[1051, 'Height Checker', 'Easy', 'height-checker', 'at most 100 heights: sort a copy yourself, then count the places that differ'], [3011, 'Find if Array Can Be Sorted', 'Medium', 'find-if-array-can-be-sorted', 'bubble sort itself, but some neighbours may not be swapped']] },
{ id: 'selection-sort', n: 'Selection sort', lv: 2, t: 'O(n²), also when the list is sorted already', s: 'O(1)', own: OWN.selection, ps: [1046, 75], go: [2418, 1046, 75, 969],
  key: 'The smallest value that is left belongs in the next place. Swap it there, and it never moves again.',
  one: 'Find the smallest value that is left and swap it to the front.',
  when: 'The interviewer asks for it by name, or swaps are expensive: it makes at most n − 1. Short on time? Learn insertion sort first.',
  idea: 'After round 1 the smallest value of all is at index 0. After round 2 the second smallest is at index 1. So the front is always sorted, and nothing that is left is smaller than the front. That is why no placed value has to move again.',
  why: 'To find the smallest value you must read all the values that are left: n, then n − 1, and so on. That is about n² / 2 reads, for every input. Only two indexes are stored.',
  steps: ['Start at the first place. Its own value is the smallest so far.', 'Read all values on its right and remember the index of the smallest.', 'Swap that value into the place.', 'Go to the next place and repeat.'],
  trap: 'Comparing a[j] with a[i] and not with a[min]. Then min is the last value smaller than a[i], not the smallest one.',
  bug: { swap: ['a[j] < a[min]', 'a[j] < a[i]'], in: { nums: [3, 1, 2] }, d: 'the list 3, 1, 2', gives: '[2, 1, 3]', right: '[1, 2, 3]' },
  say: 'At most n − 1 swaps, but always about n² / 2 comparisons. It is not stable: the first swap turns 2a, 2b, 1 into 1, 2b, 2a.',
  vs: [['bubble-sort', 'swaps neighbours many times, but it can stop early'], ['insertion-sort', 'finds the place for the next value. Selection sort finds the value for the next place'], ['heap-sort', 'the same idea with the biggest value, but a heap finds it in O(log n)']],
  pw: { 1046: 'At most 30 stones: each round, find the biggest one left with a scan.', 75: 'At most 300 values: write the whole sort and count your swaps.' },
  ext: [[2418, 'Sort the People', 'Easy', 'sort-the-people', 'pick the tallest that is left; each swap moves two lists'], [969, 'Pancake Sorting', 'Medium', 'pancake-sorting', 'bring the biggest value to its place, with flips and not swaps']] },
{ id: 'insertion-sort', n: 'Insertion sort', lv: 2, t: 'O(n²), O(n) when the list is almost sorted', s: 'O(1)', own: OWN.insertion, ps: [88, 75, 295], go: [88, 75, 147, 295],
  key: 'The left part is always sorted. Move its bigger values one step right, and the gap is exactly the place of the next value.',
  one: 'Take the next value and slide it left to its place among the sorted ones.',
  when: 'The list is short or almost sorted, or values arrive one by one. Many built-in sort functions use it for small pieces.',
  idea: 'The left part is always sorted. All values bigger than x stand together at its end: in 2, 5, 8 with x = 4 they are 5 and 8. Move them one step right, and the gap is exactly where x belongs. So the left part is sorted again, and one longer.',
  why: 'A value moves past every bigger value on its left. In a reversed list that is all of them, together about n² / 2 moves. In a sorted list each value needs one comparison. Only x is stored.',
  steps: ['Start with the first value: one value is sorted.', 'Take the next value and save it as x.', 'Move every bigger value on its left one step right.', 'Put x into the free place. Repeat for all values.'],
  trap: 'Comparing with a[i] and not with the saved x. The first move has already overwritten a[i], so the loop stops too early.',
  bug: { swap: ['a[j] > x', 'a[j] > a[i]'], in: { nums: [2, 3, 1] }, d: 'the list 2, 3, 1', gives: '[2, 1, 3]', right: '[1, 2, 3]' },
  say: 'It is O(n²) in the worst case, but close to O(n) on an almost sorted list. It is stable and needs no extra memory.',
  vs: [['selection-sort', 'always O(n²), but it needs at most n − 1 swaps'], ['merge-sort', 'much faster on long lists, but it needs extra memory']],
  pw: { 88: 'Insert the second list value by value. Then find the O(n) way.', 75: 'At most 300 values, so your own insertion sort is fast enough.', 295: 'First version: slide each new number into a sorted list. Then compare with heaps.' },
  ext: [[147, 'Insertion Sort List', 'Medium', 'insertion-sort-list', 'the algorithm itself on a linked list: change links, move no values']] },
{ id: 'merge-sort', n: 'Merge sort', lv: 1, t: 'O(n log n), always', s: 'O(n)', own: OWN.mergeSort, ps: [88, 912, 148, 23],
  key: 'Two sorted halves are easy to merge, because the smallest value left is always one of the two fronts. One value alone is sorted.',
  one: 'Cut the list in half, sort each half the same way, then merge the two sorted halves.',
  when: 'You need O(n log n) for every input, equal items must keep their order, or you sort a linked list.',
  idea: 'One value alone is sorted. In a sorted half the smallest value is at the front, so the smallest of both halves is one of the two fronts. With 3, 6, 9 and 2, 5, 6 that is 2. Take it, and the same is true for what is left. So every merge gives a sorted list.',
  why: 'Halving n values down to single ones takes about log n levels: 3 for 8 values, 20 for a million. The merges of one level read all n values once. The memory is for the merged copies, n values in the last merge.',
  steps: ['A list with fewer than two values is sorted: return it.', 'Cut the list in the middle and sort both halves with the same function.', 'Merge: compare the two fronts and take the smaller one. Take the left one when they are equal.', 'One half is used up: copy the rest of the other one.'],
  trap: 'Leaving out the loops that copy the rest. When one half is used up, the values left in the other half are lost.',
  bug: { swap: ['  while (i < L.length) out.push(L[i++]);   // the rest is sorted already', ''], in: { nums: [3, 1] }, d: 'the list 3, 1', gives: '[1]', right: '[1, 3]' },
  say: 'Merge sort is stable and always O(n log n), but it needs O(n) memory. JavaScript’s own sort is stable too. For numbers I write sort((a, b) => a - b).',
  vs: [['quick-sort', 'needs no second array, but its worst case is O(n²)'], ['heap-sort', 'the same time with O(1) memory, but not stable'], ['k-way-merge', 'merges many sorted lists at once. Here it is always two']],
  pw: { 88: 'Only the merge step, from the right end.', 912: 'The whole algorithm on an array.', 148: 'Find the middle of a linked list, then merge by changing links.', 23: 'Merge lists in pairs, as the levels of merge sort do.' },
  more: [{ n: 'Without recursion (bottom-up)', p: 'Write this when you are asked for a loop. Pieces of length 1 are sorted. Merge neighbours into pieces of length 2, 4, 8 and so on. It sorts the array itself.', fn: 'mergeSortLoop', code: [
    'function mergeSortLoop(a) {',
    '  for (let w = 1; w < a.length; w *= 2) {      // w = length of the sorted pieces',
    '    for (let lo = 0; lo + w < a.length; lo += 2 * w) {',
    '      const L = a.slice(lo, lo + w), R = a.slice(lo + w, lo + 2 * w);',
    '      let i = 0, j = 0, k = lo;',
    '      while (i < L.length && j < R.length) a[k++] = L[i] <= R[j] ? L[i++] : R[j++];',
    '      while (i < L.length) a[k++] = L[i++];',
    '      while (j < R.length) a[k++] = R[j++];',
    '    }',
    '  }',
    '  return a;',
    '}'] }] },
{ id: 'quick-sort', n: 'Quick sort', lv: 1, t: 'O(n log n) on average, O(n²) worst', s: 'O(log n) on average, O(n) worst', own: OWN.quick, ps: [75, 912, 215], go: [75, 2161, 912, 215],
  key: 'After one split the pivot is in its final place, and no value ever has to cross it. So both sides can be sorted alone.',
  one: 'Pick a random pivot, split into smaller, equal and bigger values, then sort both sides.',
  when: 'You sort an array without a second array, the average speed matters more than the worst case, and equal items may change their order.',
  idea: 'Split 5, 2, 8, 5, 1 with the pivot 5: smaller 2, 1, then 5, 5, then bigger 8. Sorting the left side cannot change where the 5s belong, and neither can the right side. So the copies of the pivot are done, and each side can be sorted alone.',
  why: 'A split reads its part once. Random pivots cut most parts into two useful sides, so there are about log n levels with n steps each. The unlucky case, always the smallest or biggest value, gives n levels. The memory is the open calls.',
  steps: ['Take a random value of the part as pivot.', 'Read the part with i. Swap smaller values to the front and bigger values to the end.', 'Equal values stay in the middle. They are now in their final places.', 'Do the same for the smaller side and for the bigger side, until a part has at most one value.'],
  trap: 'Moving i after a swap with the end. The value that came from the end was not compared yet, so it can stay on the wrong side.',
  bug: { swap: ['swap(a, i, gt--)', 'swap(a, i++, gt--)'], in: { nums: [2, 3, 1] }, d: 'the list 2, 3, 1 with the pivot 2', gives: '[2, 1, 3]', right: '[1, 2, 3]', call: (f, d) => { const r = Math.random; Math.random = () => 0; try { return f(d.nums); } finally { Math.random = r; } } },
  say: 'I take a random pivot, so sorted input is not slow. I split into three groups, so many equal values are fast too. It is not stable.',
  first: 'Can many values be equal? Then a split into two groups becomes O(n²), and I need three groups.',
  vs: [['merge-sort', 'never slower than O(n log n), but it needs O(n) memory'], ['quickselect', 'the same split, but it goes into one side only'], ['dutch-flag', 'only the split into three groups, once and with a fixed pivot']],
  pw: { 75: 'Only the split into three groups, with 1 as the pivot.', 912: 'The whole sort. Try it with sorted values and with many equal ones.', 215: 'The same split, but go on in one side only.' },
  ext: [[2161, 'Partition Array According to Given Pivot', 'Medium', 'partition-array-according-to-given-pivot', 'the three groups again, but equal items must keep their order']],
  more: [{ n: 'Split into two groups', p: 'Many books show this split. It is shorter, but many equal values make it O(n²). It calls itself only for the smaller side, so there are never more than about log n open calls.', fn: 'quickSortTwo', code: [
    'function quickSortTwo(a, lo = 0, hi = a.length - 1) {',
    '  while (lo < hi) {',
    '    const r = lo + Math.floor(Math.random() * (hi - lo + 1));',
    '    [a[r], a[hi]] = [a[hi], a[r]];             // park the pivot at the end',
    '    let w = lo;                                // place for the next smaller value',
    '    for (let i = lo; i < hi; i++) {',
    '      if (a[i] < a[hi]) { [a[i], a[w]] = [a[w], a[i]]; w++; }',
    '    }',
    '    [a[w], a[hi]] = [a[hi], a[w]];             // the pivot is in its final place',
    '    if (w - lo < hi - w) { quickSortTwo(a, lo, w - 1); lo = w + 1; }',
    '    else { quickSortTwo(a, w + 1, hi); hi = w - 1; }',
    '  }',
    '  return a;',
    '}'] }] },
{ id: 'heap-sort', n: 'Heap sort and heapify', lv: 2, t: 'O(n log n)', s: 'O(1)', own: OWN.heapsort, ps: [1046, 215, 973, 912],
  key: 'The top of a max heap is the biggest value left. Swap it to the end, let the new top sink, and repeat.',
  one: 'Turn the array into a max heap, then move the top to the end again and again.',
  when: 'You need O(n log n) in every case and no extra memory. Heapify, the first part, also builds a heap for other tasks.',
  idea: 'In a max heap no child is bigger than its parent, so the biggest value is at the top. Its final place is the end, so swap it there. Only the new top can now be wrong, and sinking repairs it. Heapify starts at the last parent, so the parts below are always heaps already.',
  why: 'Heapify is O(n), not O(n log n). Half of the values sink 0 levels, a quarter at most 1, an eighth at most 2. Together that is fewer than n swaps. Then n tops sink at most log n levels each.',
  steps: ['Heapify: from the last parent back to index 0, let each value sink.', 'To sink: swap with the bigger child until no child is bigger.', 'Swap the top with the last value of the heap. It is now in its final place.', 'Make the heap one shorter and let the new top sink. Repeat until one value is left.'],
  trap: 'Comparing the right child with the parent and not with the biggest so far. Then the smaller child can move up and stand above the bigger one.',
  bug: { swap: ['a[r] > a[big]', 'a[r] > a[i]'], in: { nums: [1, 3, 2] }, d: 'the list 1, 3, 2', gives: '[1, 3, 2]', right: '[1, 2, 3]' },
  say: 'Heap sort is O(n log n) in every case with O(1) memory. It is not stable, and quick sort is usually faster in practice.',
  vs: [['merge-sort', 'stable, but needs a second array'], ['quick-sort', 'usually faster, but O(n²) in the worst case'], ['binary-heap', 'the same tree in an array, but values come and go']],
  pw: { 1046: 'Take the top two, put their difference back into the heap, let it sink.', 215: 'Heapify, then take the top only k times. No full sort.', 973: 'Heapify by distance, with the smallest at the top. Take k times.', 912: 'The whole algorithm, in place.' } },
{ id: 'counting-sort', n: 'Counting sort and buckets', lv: 2, t: 'O(n + k), k = biggest value', s: 'O(k), plus the output', own: OWN.counting, ps: [75, 274, 347, 164], go: [1051, 75, 274, 347, 164],
  key: 'Use the value itself as an index. Indexes are in order already, so nothing has to be compared.',
  one: 'Count how often each value appears, then write the values out in order.',
  when: 'The values are whole numbers from 0 to a small limit, such as ages, letters or counts up to n.',
  idea: 'Every 3 adds 1 to the counter at index 3. Walk through the counters from index 0 up, and the values come out in order, because indexes are in order. No two values are ever compared. A bucket is the same idea, but each index holds a list of items and not a count.',
  why: 'One pass counts the n values. One pass goes over the k + 1 counters and writes n values. The counters are the extra memory. With values up to a billion there would be a billion counters.',
  steps: ['Find the biggest value.', 'Make one counter for each value from 0 up to it.', 'Walk through the list and count.', 'Walk through the counters. Write each value as often as it was counted.'],
  trap: 'Making max counters and not max + 1. The values 0 to max are max + 1 different values, so the biggest one has no counter and gets lost.',
  bug: { swap: ['Array(max + 1)', 'Array(max)'], in: { nums: [2, 0] }, d: 'the list 2, 0', gives: '[0]', right: '[0, 2]' },
  say: 'A sort that compares values cannot beat O(n log n). This one only counts, so it is O(n + k). I use it only when the range k is small.',
  first: 'How big can the values be, and can they be negative? Then I count at index x − min and write out v + min.',
  vs: [['quick-sort', 'works for any values, not only for a small range'], ['dutch-flag', 'sorts three kinds of values in one pass, with swaps and no counters']],
  pw: { 75: 'Three counters, then write the values back.', 274: 'One counter for each number of citations, all above n together.', 347: 'The bucket version below the code: the index is the count.', 164: 'Buckets for ranges of values. Only the borders of a bucket matter.' },
  ext: [[1051, 'Height Checker', 'Easy', 'height-checker', 'the algorithm itself: heights are only 1 to 100']],
  more: [{ n: 'Buckets: a list at each index', p: 'Write this when you sort items by a small number. Here values are sorted by how often they appear, the most frequent first. A value appears at most n times, so n + 1 buckets are enough.', fn: 'byFrequency', code: [
    'function byFrequency(a) {',
    '  const freq = new Map();',
    '  for (const x of a) freq.set(x, (freq.get(x) || 0) + 1);',
    '  const buckets = Array.from({ length: a.length + 1 }, () => []);',
    '  for (const [x, c] of freq) buckets[c].push(x);     // the index is the count',
    '  return buckets.reverse().flat();',
    '}'],
    tests: [[{ nums: [] }, []], [{ nums: [7, 3, 3] }, [3, 7]], [{ nums: [5, 2, 5, 2, 9] }, [5, 2, 9]]],
    brute: d => { const n = v => d.nums.filter(y => y === v).length; return d.nums.filter((v, i) => d.nums.indexOf(v) === i).sort((x, y) => n(y) - n(x)); } },
    { n: 'Negative values too: count from the smallest value', p: 'Write this when values can be negative, or when they all lie far from 0. Index 0 stands for the smallest value, so only the range from smallest to biggest costs memory.', fn: 'countingSortMin', code: [
    'function countingSortMin(a) {',
    '  if (a.length === 0) return [];',
    '  const min = a.reduce((m, x) => Math.min(m, x));',
    '  const max = a.reduce((m, x) => Math.max(m, x));',
    '  const count = Array(max - min + 1).fill(0);',
    '  for (const x of a) count[x - min]++;         // index 0 stands for min',
    '  const out = [];',
    '  for (let i = 0; i < count.length; i++) {',
    '    for (let c = 0; c < count[i]; c++) out.push(i + min);',
    '  }',
    '  return out;',
    '}'],
    gen: () => ({ nums: R(1 + rnd(8), 0, 12).map(x => x - 6) }), tests: [[{ nums: [] }, []], [{ nums: [3, -1, 2] }, [-1, 2, 3]], [{ nums: [-5, -5, -9] }, [-9, -5, -5]]] }] },
{ id: 'count-inversions', n: 'Counting inversions with merge sort', lv: 2, t: 'O(n log n)', s: 'O(n)', own: OWN.inversions, ps: [912, 315], go: [912, 775, 493, 315],
  key: 'In a merge, a smaller right value jumps over all left values still waiting. Each of them forms one inversion with it.',
  one: 'Merge sort, and each time a right value goes first, count the left values still waiting.',
  when: 'You count pairs where a bigger value stands before a smaller one, or you are asked how far a list is from sorted.',
  idea: 'Such a pair is called an inversion. Merge the left half 2, 5 with the right half 1, 3: the 1 goes first while 2 and 5 wait, so it forms 2 pairs at once. Any two values meet in exactly one merge, so no pair is missed or counted twice.',
  why: 'It is merge sort with one addition in the merge: log n levels of n steps. One addition can count many pairs, because the left half is sorted. The memory is for the merged copies.',
  steps: ['Sort the left half and the right half with the same function. That counts the pairs inside each half.', 'Merge. The left front is not bigger: take it and count nothing.', 'The right front is smaller: take it. Add the number of left values still waiting.', 'Copy the rest and count nothing. Those pairs are counted already.'],
  trap: 'Taking the right value when both fronts are equal. Two equal values are not an inversion, but this counts them as one.',
  bug: { swap: ['L[i] <= R[j]', 'L[i] < R[j]'], in: { nums: [2, 2] }, d: 'the list 2, 2', gives: '1', right: '0' },
  say: 'Comparing all pairs is O(n²). In a merge, one smaller right value forms a pair with all waiting left values, so I count them together in O(n log n).',
  first: 'Do two equal values count as a pair? Here they do not, so equal fronts take the left one.',
  vs: [['merge-sort', 'the same merges, but it counts nothing'], ['fenwick-tree', 'goes from the right and counts the smaller values seen so far']],
  pw: { 912: 'Write merge sort, add the counting line, test it against the slow version here.', 315: 'One count for each value, so carry the indexes along.' },
  ext: [[775, 'Global and Local Inversions', 'Medium', 'global-and-local-inversions', 'this exact count, compared with the count of neighbours in wrong order'], [493, 'Reverse Pairs', 'Hard', 'reverse-pairs', 'another rule for a pair, so count in a pass before the merge']],
  more: [{ n: 'The slow way first', p: 'Say this one first: it shows what an inversion is, and it is a good test for the fast version. With 100,000 values it compares about 5 billion pairs, which is too slow.', fn: 'countSlow', code: [
    'function countSlow(nums) {',
    '  let count = 0;',
    '  for (let i = 0; i < nums.length; i++)',
    '    for (let j = i + 1; j < nums.length; j++)',
    '      if (nums[i] > nums[j]) count++;',
    '  return count;',
    '}'] }] },
]);

add('Searching', [
{ id: 'binary-search', n: 'Binary search', lv: 1, t: 'O(log n)', s: 'O(1)', own: OWN.binary, ps: [704, 374, 74, 33],
  key: 'In a sorted list one look at the middle rules out half of it. The value can only be in the half that is left.',
  one: 'Look at the middle, then throw away the half that cannot hold the value.',
  when: 'The data is sorted, you can read any place at once, and you want to know if a value is there and where.',
  idea: 'One fact stays true: if x is in the list, it is between lo and hi. Say x is 29 and the middle value is 21. The list is sorted, so everything left of 21 is too small as well. You drop only places that cannot hold x, so the fact stays true.',
  why: 'Each round reads one value and drops at least half of the places. You can halve n only about log n times: 20 times for a million values. Only three indexes are stored.',
  steps: ['Set lo to the first index and hi to the last one.', 'While a place is left, look at the middle. If it is x, return its index.', 'The middle value is too small: go on right of it. Too big: go on left of it.', 'lo has passed hi: no place is left, so return −1.'],
  trap: 'Writing lo < hi in the loop. When one place is left, lo equals hi. The loop then stops before it looks there.',
  bug: { swap: ['lo <= hi', 'lo < hi'], in: { a: [4, 7], x: 7 }, d: 'the list 4, 7 and x = 7', gives: '−1', right: '1' },
  say: 'The list is sorted, so each comparison drops half of it. For one search in an unsorted list, a plain scan is cheaper than sorting first.',
  first: 'Can a value appear more than once, and which copy do you want? For the first or last copy I use lower bound.',
  vs: [['lower-bound', 'finds the first copy, or the place for a missing value. This one stops at any copy'], ['search-answer', 'halves a range of possible answers, not the places of a list']],
  pw: { 704: 'The algorithm itself.', 374: 'The same three cases, but a function call tells you which one.', 74: 'See the rows as one long sorted list.', 33: 'First find out which half is sorted, then drop one.' } },
{ id: 'lower-bound', n: 'Lower bound (first place that fits)', lv: 1, t: 'O(log n)', s: 'O(1)', own: OWN.lower, ps: [35, 278, 34, 981, 300],
  key: 'Do not stop when you see x. Keep that place and go on to the left, because an earlier copy may exist.',
  one: 'Binary search for the first index whose value is at least x.',
  when: 'The list is sorted, and you need the first or last copy of a value, or the place to insert it.',
  idea: 'Two facts stay true: every value left of lo is too small, and every value from hi on is big enough. When lo meets hi, no place is unknown. So this index is the first one that fits.',
  why: 'Each round reads one value and halves the part between lo and hi. So there are about log n rounds. It does not stop early when it sees x, because an earlier copy may exist. Only three indexes are stored.',
  steps: ['Set lo = 0 and hi = n, one past the end.', 'If the middle value is at least x, keep it: hi = mid.', 'If it is smaller, drop it: lo = mid + 1.', 'When lo equals hi, that index is the answer.'],
  trap: 'Starting with hi at the last index. When every value is smaller than x, the right place is after the end, and the loop can never reach it.',
  bug: { swap: ['hi = a.length; ', 'hi = a.length - 1; '], in: { a: [2, 4, 6], x: 9 }, d: 'the list 2, 4, 6 and x = 9', gives: '2', right: '3' },
  say: 'I search for a border, not for a value. The number of copies of x is upperBound minus lowerBound. If both are equal, x is not there.',
  first: 'What do you want when x is missing: −1, or the place to insert it? For −1 I check a[lo] at the end.',
  vs: [['binary-search', 'asks only if a value is there, and may stop at any copy'], ['search-answer', 'the same border search, but over possible answers']],
  pw: { 35: 'The algorithm itself.', 278: 'The same loop over yes or no, without a list. Start at 1.', 34: 'Lower bound for the first copy, upper bound minus 1 for the last.', 981: 'The last time that is not later: upper bound minus 1.', 300: 'Lower bound as the inner step of another algorithm.' },
  more: [{ n: 'Upper bound and the last copy', p: 'Upper bound is the first index with a value bigger than x. Only one sign changes: > in place of >=. The last copy of x stands right before it.', fn: 'lastCopy', code: [
    'function upperBound(a, x) {',
    '  let lo = 0, hi = a.length;',
    '  while (lo < hi) {',
    '    const mid = Math.floor((lo + hi) / 2);',
    '    if (a[mid] > x) hi = mid;                  // the only change',
    '    else lo = mid + 1;',
    '  }',
    '  return lo;',
    '}',
    'function lastCopy(a, x) {',
    '  const i = upperBound(a, x) - 1;',
    '  return a[i] === x ? i : -1;                  // -1: x is not in the list',
    '}'],
    tests: [[{ a: [], x: 4 }, -1], [{ a: [2, 4, 4, 7], x: 4 }, 2], [{ a: [2, 4], x: 1 }, -1], [{ a: [5, 5], x: 9 }, -1]], brute: d => d.a.lastIndexOf(d.x) }] },
{ id: 'search-answer', n: 'Binary search on the answer', lv: 1, t: 'O(n log r), r = number of possible answers', s: 'O(1)', num: 875, ps: [69, 875, 1011, 410], go: [69, 875, 1283, 1011, 410],
  key: 'Testing a guess is easy, and the tests go no, no, yes, yes. So binary search finds the first yes.',
  one: 'Guess the answer, test it in one pass, and halve the range of guesses.',
  when: 'You look for the smallest speed, size or number of days that is enough, and more of it is always enough too.',
  idea: 'If a speed is enough, every higher speed is enough. If it is too slow, every lower one is too slow. So the tests go no, no, yes, yes, and you look for the first yes. The task in the code: Koko eats from one pile each hour. Find the lowest speed that empties all piles within h hours.',
  why: 'Testing one guess reads all n items once. Each test halves the r possible answers, so there are about log r tests. A test keeps only a running sum, so the memory does not grow.',
  steps: ['Find the smallest and the biggest possible answer.', 'Write a check: is this guess enough?', 'Enough: keep this guess and try smaller. Not enough: go higher.', 'The point where both ends meet is the answer.'],
  trap: 'Writing hi = mid − 1 when a guess is enough. That guess may be the answer itself, and then it is thrown away.',
  bug: { swap: ['hi = mid;', 'hi = mid - 1;'], in: { p: [4], h: 2 }, d: 'one pile of 4 and 2 hours', gives: '1', right: '2', fn: 'minEatingSpeed', call: (f, d) => f(d.p, d.h) },
  say: 'I search the range of answers, not the list. This works because the check changes only once, from no to yes.',
  first: 'If a guess is enough, is every bigger guess enough too? If not, halving is not allowed.',
  vs: [['lower-bound', 'the same border search, but over places in a sorted list'], ['binary-search', 'needs a sorted list. Here the list may have any order']],
  pw: { 69: 'The last yes: find the first number whose square is too big, minus 1.', 875: 'The task shown here: the lowest speed that is enough.', 1011: 'Only the check changes: count the days for one ship size.', 410: 'The same check as 1011, but you must discover it yourself.' },
  ext: [[1283, 'Find the Smallest Divisor Given a Threshold', 'Medium', 'find-the-smallest-divisor-given-a-threshold', 'almost the same check as 875: write it without help']],
  more: [{ n: 'The same search with another check', p: 'Find the smallest ship that carries all weights, in the given order, within some days. The loop stays the same. Only the first range and the check change.', fn: 'smallestShip', code: [
    'function smallestShip(weights, days) {',
    '  let lo = weights.reduce((m, w) => Math.max(m, w), 0);   // the heaviest one must fit',
    '  let hi = weights.reduce((s, w) => s + w, 0); // big enough for one day',
    '  while (lo < hi) {',
    '    const mid = Math.floor((lo + hi) / 2);',
    '    if (daysFor(weights, mid) <= days) hi = mid;',
    '    else lo = mid + 1;',
    '  }',
    '  return lo;',
    '}',
    'function daysFor(weights, size) {',
    '  let days = 1, load = 0;',
    '  for (const w of weights) {',
    '    if (load + w > size) { days++; load = 0; } // full: the next day starts',
    '    load += w;',
    '  }',
    '  return days;',
    '}'],
    call: (f, d) => f(d.w, d.days), gen: () => { const w = R(1 + rnd(6), 1, 9); return { w, days: 1 + rnd(w.length) }; },
    tests: [[{ w: [5], days: 1 }, 5], [{ w: [3, 2, 2, 4], days: 2 }, 6], [{ w: [1, 2, 3], days: 3 }, 3]],
    brute: d => { const best = (i, k) => { if (i === d.w.length) return 0; if (!k) return Infinity; let r = Infinity, t = 0; for (let j = i; j < d.w.length; j++) { t += d.w[j]; r = Math.min(r, Math.max(t, best(j + 1, k - 1))); } return r; }; return best(0, d.days); } },
    { n: 'The last yes: the biggest guess that still works', p: 'Sometimes small guesses work and big ones fail: yes, yes, no, no. Find the first no with the same loop and take 1 away. Here: the biggest number whose square is at most x.', fn: 'rootDown', code: [
    'function rootDown(x) {',
    '  let lo = 0, hi = x + 1;                      // x + 1 is always too big',
    '  while (lo < hi) {',
    '    const mid = Math.floor((lo + hi) / 2);',
    '    if (mid * mid > x) hi = mid;               // a no: look for an earlier one',
    '    else lo = mid + 1;                         // a yes: the first no is later',
    '  }',
    '  return lo - 1;                               // right before the first no',
    '}'],
    call: (f, d) => f(d.x), gen: () => ({ x: rnd(500) }), tests: [[{ x: 0 }, 0], [{ x: 1 }, 1], [{ x: 24 }, 4], [{ x: 2147395599 }, 46339]],
    brute: d => { let r = 0; while ((r + 1) * (r + 1) <= d.x) r++; return r; } }] },
{ id: 'quickselect', n: 'Quickselect', lv: 2, t: 'O(n) on average, O(n²) worst', s: 'O(1)', own: OWN.select, ps: [215, 973, 347],
  key: 'After a split the pivot is at its sorted index. Compare it with the index you want, and drop the other side.',
  one: 'Split like quick sort, but go only into the side that holds the k-th value.',
  when: 'You need the k-th largest value or the k largest ones once, all values are in memory, and their order does not matter.',
  idea: 'Take 9, 4, 15, 7 with the pivot 9. After the split, 4 and 7 stand before it, so 9 is at index 2, as in the sorted list. If you want index 3, the value is on the right. The left side can never hold it, so you never sort it.',
  why: 'A split reads its part once, and only one side is left. If the parts halve, that is n + n/2 + n/4 and so on, below 2n. Very unlucky pivots drop one value each: n rounds. It is a loop, so no memory grows.',
  steps: ['The k-th largest value has the index n − k in sorted order. Call it want.', 'Take a random pivot and split into smaller, equal and bigger values.', 'want is among the equal values: return the pivot.', 'Otherwise repeat, only in the side that holds want.'],
  trap: 'Looking for index k. The list is split in rising order, so the k-th largest value has the index n − k.',
  bug: { swap: ['want = a.length - k; ', 'want = k; '], in: { nums: [3, 5, 8, 11], k: 1 }, d: 'the list 3, 5, 8, 11 and k = 1', gives: '5', right: '11' },
  say: 'I need one value, so I do not sort everything. It is O(n) on average. A random pivot protects against sorted input, the equal group against many equal values.',
  first: 'Do all values fit in memory, or do they keep coming? For a stream I use a heap of size k.',
  vs: [['quick-sort', 'sorts both sides, so it costs O(n log n) on average'], ['binary-heap', 'a heap of size k is better when the values keep coming: O(n log k)']],
  pw: { 215: 'The algorithm itself.', 973: 'Split by distance. The k closest points end up in front.', 347: 'Count first, then select by the count.' },
  ext: [[1985, 'Find the Kth Largest Integer in the Array', 'Medium', 'find-the-kth-largest-integer-in-the-array', 'the same split, but the values are long numbers written as texts']],
  more: [{ n: 'With a heap of size k', p: 'The usual first answer: O(n log k) in every case, and it works when values keep coming. The heap keeps the k biggest values, and its top is the smallest of them.', fn: 'kthLargestHeap', uses: ['Heap'], code: [
    'function kthLargestHeap(a, k) {',
    '  const heap = new Heap();                     // smallest value on top',
    '  for (const x of a) {',
    '    heap.push(x);',
    '    if (heap.size > k) heap.pop();             // more than k: drop the smallest',
    '  }',
    '  return heap.peek();',
    '}'] }] },
]);

add('Arrays and strings', [
{ id: 'two-pointers', n: 'Two pointers', lv: 1, t: 'O(n)', s: 'O(1)', num: 167, ps: [125, 283, 167, 11, 15, 42],
  one: 'Start at both ends and move the end that cannot help any more.',
  key: 'If the left value is too small even with the biggest partner, it is too small with all, so each step removes one value for good.',
  when: 'The array is sorted and you look for a pair, or you compare a text from both ends. Each look must rule out one end.',
  idea: 'Take [1, 4, 6, 9] and target 10. When the sum is too small, the left value is too small even with the biggest partner still open. So no pair needs it, and it can go for good. When the sum is too big, the same is true for the right value.',
  why: 'The pointers start n − 1 places apart, and each step brings them one place closer. So there are at most n − 1 steps, and a step is one addition. Memory is two indexes. If you must sort first, that costs O(n log n).',
  steps: ['Put l on the first value and r on the last one.', 'Add the two values. Is it the right sum? Then this is the pair.', 'Too small: move l to the right.', 'Too big: move r to the left.', 'Stop when l and r meet. No pair has this sum.'],
  more: [{ n: 'Read and write pointer (same direction)', p: 'For changing an array in place: remove values, or move them back. read looks at every value, write marks the next good place. O(n) time, O(1) memory, and the good values keep their order.',
    code: [
      'function zerosToEnd(nums) {',
      '  let write = 0;                          // before write: only good values',
      '  for (let read = 0; read < nums.length; read++) {',
      '    if (nums[read] === 0) continue;       // not wanted: only read moves',
      '    [nums[write], nums[read]] = [nums[read], nums[write]];',
      '    write++;',
      '  }',
      '  return nums;',
      '}',
    ], fn: 'zerosToEnd', call: (f, d) => f(d.nums), tests: [[{ nums: [] }, []], [{ nums: [0, 0, 5] }, [5, 0, 0]], [{ nums: [4, 0, 7, 0, 2] }, [4, 7, 2, 0, 0]]],
    gen: () => ({ nums: R(1 + rnd(8), 0, 3) }), brute: d => d.nums.filter(x => x).concat(d.nums.filter(x => !x)) }],
  trap: 'Writing l <= r. When the pointers meet, one value is used twice, but a pair needs two places.',
  bug: { fn: 'twoSum', call: (f, d) => f(d.a, d.t), swap: ['while (l < r)', 'while (l <= r)'], in: { a: [1, 4, 6], t: 8 }, d: '[1, 4, 6] with target 8', gives: '[2,2]', right: '[]' },
  first: 'Is the array sorted? If not, I use a hash map for the pair, or I sort first and lose the old indexes.',
  say: 'The array is sorted, so every step rules out one value. That is O(n) time and O(1) memory. A hash map would need O(n) memory.',
  pw: { 125: 'both ends move in; skip signs that are not letters or digits', 283: 'the other kind: read and write pointer in one direction', 167: 'the code of this page', 11: 'the lower wall cannot help any more, so it moves', 15: 'fix one value, then this page for the rest; skip copies', 42: 'the side with the lower wall is settled first' },
  vs: [['sliding-window', 'both pointers move to the right, and what lies between them matters'], ['binary-search', 'finds one value you know. Searching a partner for each value costs O(n log n)']] },
{ id: 'sliding-window', n: 'Sliding window', lv: 1, t: 'O(n)', s: 'O(1) for a sum, O(k) when you count k different letters', own: OWN.window, ps: [643, 209, 3, 1004, 424, 76],
  one: 'Grow a window on the right. Shrink it on the left while it breaks the rule.',
  key: 'A window that breaks the rule breaks it even more when it grows, so its left end is finished and never has to come back.',
  when: 'You need the longest or shortest piece without gaps that follows a rule. A piece that is too big must stay too big when it grows.',
  idea: 'When the window breaks the rule, every longer window from the same left end breaks it too. With limit 8 and [2, 4, 1, 3], nothing that starts at the 2 can work any more. So this left end is finished. As soon as the rule holds again, the window is the longest one that ends here.',
  why: 'The right end visits n values. The left end only moves forward, so the inner loop runs at most n times in total, not n times for each value. A sum is one number. Counting letters needs one counter for each different letter.',
  steps: ['Take the next value into the window and add it to sum.', 'While sum is over the limit, take the value at left out and move left.', 'The rule holds again. Update best with the length of the window.', 'Go on until right has visited every value.'],
  more: [{ n: 'Fixed size: biggest sum of k values', p: 'The easiest form. The window always has k places, so no while is needed: one value comes in and one goes out.',
    code: [
      'function maxSumOfSize(nums, k) {             // 1 <= k <= nums.length',
      '  let sum = 0, best = -Infinity;',
      '  for (let right = 0; right < nums.length; right++) {',
      '    sum += nums[right];                      // the next value comes in',
      '    if (right >= k) sum -= nums[right - k];  // the oldest one goes out',
      '    if (right >= k - 1) best = Math.max(best, sum);',
      '  }',
      '  return best;',
      '}',
    ], fn: 'maxSumOfSize', call: (f, d) => f(d.nums, d.k), tests: [[{ nums: [5], k: 1 }, 5], [{ nums: [-4, -1, -3], k: 2 }, -4], [{ nums: [2, 7, 1, 6, 3], k: 3 }, 14]],
    gen: () => { const n = 1 + rnd(8); return { nums: R(n, -6, 9), k: 1 + rnd(n) }; }, brute: d => Math.max(...Array.from({ length: d.nums.length - d.k + 1 }, (_, i) => d.nums.slice(i, i + d.k).reduce((x, y) => x + y, 0))) },
  { n: 'Shortest piece with a sum of at least target', p: 'Here the window is good when the sum is big enough. So shrink while it is good, and update best before each value leaves.',
    code: [
      'function shortestPiece(nums, target) {      // all values and target above 0',
      '  let left = 0, sum = 0, best = Infinity;',
      '  for (let right = 0; right < nums.length; right++) {',
      '    sum += nums[right];',
      '    while (sum >= target) {                 // good: note it, then try a shorter one',
      '      best = Math.min(best, right - left + 1);',
      '      sum -= nums[left];',
      '      left++;',
      '    }',
      '  }',
      '  return best === Infinity ? 0 : best;      // 0: no piece is big enough',
      '}',
    ], fn: 'shortestPiece', call: (f, d) => f(d.nums, d.target), tests: [[{ nums: [], target: 3 }, 0], [{ nums: [1, 1], target: 5 }, 0], [{ nums: [1, 6, 2, 5, 3], target: 8 }, 2], [{ nums: [4, 9], target: 9 }, 1]],
    gen: () => ({ nums: R(1 + rnd(8), 1, 9), target: 1 + rnd(25) }), brute: d => { let b = 0; d.nums.forEach((_, i) => { for (let j = i + 1; j <= d.nums.length; j++) if (d.nums.slice(i, j).reduce((x, y) => x + y, 0) >= d.target && (!b || j - i < b)) b = j - i; }); return b; } },
  { n: 'Counting letters: longest piece without a repeat', p: 'The version asked most often. The loop stays the same, and a Map of counts takes the place of the sum. For another rule, such as at most k different letters, only the while condition changes.',
    code: [
      'function longestNoRepeat(s) {',
      '  const count = new Map();                  // letter -> copies in the window',
      '  let left = 0, best = 0;',
      '  for (let right = 0; right < s.length; right++) {',
      '    count.set(s[right], (count.get(s[right]) || 0) + 1);',
      '    while (count.get(s[right]) > 1) {       // only the new letter can repeat',
      '      count.set(s[left], count.get(s[left]) - 1);',
      '      left++;',
      '    }',
      '    best = Math.max(best, right - left + 1);',
      '  }',
      '  return best;',
      '}',
    ], fn: 'longestNoRepeat', call: (f, d) => f(d.s), tests: [[{ s: '' }, 0], [{ s: 'noon' }, 2], [{ s: 'banker' }, 6]],
    gen: () => ({ s: letters(1 + rnd(9), 'abcd') }), brute: d => { let b = 0; for (let i = 0; i < d.s.length; i++) for (let j = i + 1; j <= d.s.length; j++) if (new Set(d.s.slice(i, j)).size === j - i) b = Math.max(b, j - i); return b; } }],
  trap: 'Moving left before its value goes out. Then the wrong value leaves the sum, and the sum no longer belongs to the window.',
  bug: { swap: ['sum -= nums[left];                      // the oldest value goes out\n      left++;', 'left++;\n      sum -= nums[left];'], in: { nums: [5, 1, 2], limit: 4 }, d: '[5, 1, 2] with limit 4', gives: '0', right: '2' },
  first: 'Can values be negative? Then a sum that is too big may shrink again, this window is wrong, and I need prefix sums.',
  say: 'No value is negative, so a sum that is too big stays too big. The left end never moves back, and that gives O(n), not O(n²).',
  pw: { 643: 'fixed size k: the biggest sum, divided by k', 209: 'the shortest piece: update the answer while you shrink', 3: 'count letters; shrink while the new one stands twice', 1004: 'the rule: at most k zeros in the window', 424: 'the rule: length minus the most common letter is at most k', 76: 'the shortest piece again, with a counter for each letter you need' },
  vs: [['two-pointers', 'the pointers start at both ends and come together'], ['prefix-sum', 'with a hash map it counts pieces with an exact sum, also with negative numbers'], ['kadane', 'the biggest sum without any limit, made for negative numbers']] },
{ id: 'prefix-sum', n: 'Prefix sums', lv: 1, t: 'O(n) to build, O(1) for each question', s: 'O(n)', own: OWN.prefix, ps: [303, 724, 560, 974, 304],
  one: 'Store the running totals once. A range sum is then one subtraction.',
  key: 'The total up to the right end minus the total before the left end leaves exactly the range, so no range is ever added up again.',
  when: 'Many questions about sums of ranges, and the values do not change. Or you count the pieces that have a certain sum.',
  idea: 'pre[i] is the sum of the first i values. For [4, 1, 6] the totals are 0, 4, 5, 11. The sum of 1 and 6 is 11 − 4 = 7: all three values, without the one before the range. The values before the left end are in both totals, so only the range stays.',
  why: 'Building visits each of the n values once and stores n + 1 totals. After that, a question is two reads and one subtraction, however long the range is. A loop over the range would cost O(n) for each question.',
  steps: ['Start pre with a 0: the sum of no values.', 'For each value, add it to the last total and store the new total.', 'The sum from left to right is pre[right + 1] − pre[left].'],
  more: [{ n: 'With a hash map: how many pieces have sum k?', p: 'A piece ends here and has sum k when an earlier total was total − k. So count the earlier totals. The first entry 0 → 1 stands for the empty start. Without it, pieces from index 0 are missed.',
    code: [
      'function countPieces(nums, k) {             // values may be negative',
      '  const seen = new Map([[0, 1]]);           // total -> how often it came before',
      '  let total = 0, count = 0;',
      '  for (const x of nums) {',
      '    total += x;',
      '    count += seen.get(total - k) || 0;      // each one starts a piece with sum k',
      '    seen.set(total, (seen.get(total) || 0) + 1);',
      '  }',
      '  return count;',
      '}',
    ], fn: 'countPieces', call: (f, d) => f(d.nums, d.k), tests: [[{ nums: [], k: 0 }, 0], [{ nums: [5], k: 5 }, 1], [{ nums: [2, -2, 2], k: 2 }, 3], [{ nums: [1, 4], k: 0 }, 0]],
    gen: () => ({ nums: R(1 + rnd(8), -3, 3), k: rnd(7) - 3 }), brute: d => { let c = 0; d.nums.forEach((_, i) => { for (let j = i + 1; j <= d.nums.length; j++) if (d.nums.slice(i, j).reduce((x, y) => x + y, 0) === d.k) c++; }); return c; } }],
  trap: 'Writing pre[right] − pre[left]. pre[right] holds the values before index right, so the last value of the range is missing.',
  bug: { swap: ['this.pre[right + 1]', 'this.pre[right]'], in: { init: [[4, 1, 6]], ops: [['sum', 0, 2]] }, d: 'sum(0, 2) of [4, 1, 6]', gives: '[5]', right: '[11]' },
  first: 'Do the values change between the questions? If they do, every change costs O(n) here, and I take a Fenwick tree.',
  say: 'I pay O(n) time and memory once, and then every range sum is O(1). With a hash map of the totals, I can also count pieces with sum k.',
  pw: { 303: 'the code of this page', 724: 'the sum on the left and on the right come from one total', 560: 'the hash map version', 974: 'store the remainder; add k when it is negative: −1 % 5 is −1', 304: 'the same on a grid: four reads for a rectangle' },
  vs: [['fenwick-tree', 'for values that change between the questions. Both then cost O(log n)'], ['difference-array', 'the other way round: many updates of ranges, one read at the end'], ['sliding-window', 'needs no extra array, but a sum with negative numbers breaks it']] },
{ id: 'difference-array', n: 'Difference array', lv: 2, t: 'O(n + m), n = places, m = updates', s: 'O(n)', own: OWN.difference, ps: [1094, 253],
  one: 'Write only the start and the end of each change, then add everything up once.',
  key: 'A running sum carries a number to all later places, so a range needs only two writes: one to begin it and one to stop it.',
  when: 'Many updates add a number to a whole range, and you read the values only at the end.',
  idea: 'The running sum carries a number on to every later place. So one write at the start of a range reaches all places after it. The opposite write, one place after the range, cancels it from there on. Add 5 to index 1 and 2 of four places: 0, 5, 0, −5 adds up to 0, 5, 5, 0.',
  why: 'Each of the m updates costs two writes, however long its range is. The running sum then visits the n places once. The array has n + 1 numbers. Changing every place of every range would cost O(n · m).',
  steps: ['Make diff with n + 1 zeros.', 'For each update, add the number at the start of its range.', 'Take the same number away one place after the end.', 'Walk once with a running sum. It gives the final value of each place.'],
  trap: 'Taking the number away at the last index of the range. The change then stops one place too early, and this index misses it.',
  bug: { swap: ['diff[to + 1] -= add', 'diff[to] -= add'], in: { n: 4, updates: [[1, 2, 5]] }, d: 'adding 5 to index 1 and 2 of four places', gives: '[0,5,0,0]', right: '[0,5,5,0]' },
  first: 'Does the end belong to the range? Here it does. If not, I take the number away at the end itself, not one place later.',
  say: 'Each update costs two writes, and one pass at the end gives all values. If questions come between the updates, I use a Fenwick tree.',
  go: [1854, 1109, 1094, 253, 2381],
  pw: { 1094: 'guests leave at the end, so subtract at that very place', 253: 'add 1 for each meeting; the biggest running sum is the answer' },
  ext: [[1854, 'Maximum Population Year', 'Easy', 'maximum-population-year', 'add 1 at birth, subtract 1 at death; the first biggest sum wins'], [1109, 'Corporate Flight Bookings', 'Medium', 'corporate-flight-bookings', 'exactly this code, with places that count from 1'], [2381, 'Shifting Letters II', 'Medium', 'shifting-letters-ii', 'updates of +1 and −1, then the sums move letters']],
  vs: [['prefix-sum', 'fast questions on fixed values, not fast updates'], ['fenwick-tree', 'when updates and questions are mixed'], ['sweep-line', 'the same idea with sorted events, when the numbers on the line are large']] },
{ id: 'kadane', n: 'Kadane’s algorithm', lv: 1, t: 'O(n)', s: 'O(1)', own: OWN.kadane, ps: [121, 53, 918, 152],
  one: 'Extend the piece, or start again here if the old sum only hurts.',
  key: 'A sum below zero can only make the next piece smaller, so drop it and start again; best remembers the top on the way.',
  when: 'You need the biggest sum of a piece without gaps, and values can be negative.',
  idea: 'A piece that ends here is this value alone, or this value after a piece that ended just before. For the second kind, the best earlier sum is always the right one. After a sum of −2, a 4 is better alone. The answer ends somewhere, so it is the biggest of these sums.',
  why: 'One pass, and each value costs one addition and two comparisons. Only cur and best are stored, not the earlier sums. Trying every start with every end would cost O(n²).',
  steps: ['Start with the first value as cur and as best.', 'At each next value: cur is the bigger one of the value alone and cur + value.', 'If cur is bigger than best, it is the new best.', 'After the last value, return best. cur may be smaller by then.'],
  more: [{ n: 'Return the piece itself', p: 'The usual follow-up question. Remember where the open piece began, and copy its two ends each time best grows.',
    code: [
      'function bestPiece(nums) {',
      '  let cur = nums[0], best = nums[0];',
      '  let from = 0, start = 0, end = 0;         // from: where the open piece began',
      '  for (let i = 1; i < nums.length; i++) {',
      '    if (cur < 0) { cur = nums[i]; from = i; }',
      '    else cur += nums[i];',
      '    if (cur > best) { best = cur; start = from; end = i; }',
      '  }',
      '  return nums.slice(start, end + 1);',
      '}',
    ], fn: 'bestPiece', call: (f, d) => { const p = f(d.nums), t = JSON.stringify(d.nums).slice(1, -1); return { real: p.length > 0 && `,${t},`.includes(`,${p.join()},`), sum: p.reduce((x, y) => x + y, 0) }; }, tests: [[{ nums: [-7] }, { real: true, sum: -7 }], [{ nums: [2, 3] }, { real: true, sum: 5 }], [{ nums: [4, -9, 1, 1, 1] }, { real: true, sum: 4 }]],
    brute: d => ({ real: true, sum: OWN.kadane.brute(d) }) }],
  trap: 'Starting with best = 0. When all values are negative, 0 wins, but no piece has that sum: a piece needs at least one value.',
  bug: { swap: ['best = nums[0]', 'best = 0'], in: { nums: [-3, -1, -2] }, d: '[−3, −1, −2]', gives: '0', right: '−1' },
  first: 'Must the piece have at least one value? If an empty piece is allowed, I return Math.max(0, best) at the end.',
  say: 'It is dynamic programming with one variable: the best sum that ends at this index. So it takes O(n) time and O(1) memory.',
  pw: { 121: 'the same pass: the biggest sum of the daily changes', 53: 'the code of this page', 918: 'round the end: total minus smallest sum, but not when all are negative', 152: 'products: a negative value turns the smallest into the biggest' },
  vs: [['prefix-sum', 'answers many ranges, or finds pieces with an exact sum'], ['sliding-window', 'for the longest or shortest piece under a limit, not for the biggest sum']] },
{ id: 'cyclic-sort', n: 'Cyclic sort (value to its index)', lv: 2, t: 'O(n)', s: 'O(1), without the answer', own: OWN.cyclic, ps: [448, 268, 41],
  one: 'Swap every value to the index that belongs to it. Wrong places show what is missing.',
  key: 'With values 1 to n, each value knows its own index, so the array is its own checklist: a wrong place names a missing value.',
  when: 'The values are 1 to n, and you look for missing or repeated ones without extra memory. You may change the array.',
  idea: 'Each value has one fixed place, so nothing must be compared to sort them. When the swaps end, every value that exists stands at its own place. So a place with another value tells you that its own value is missing. In [1, 3, 3] index 1 should hold 2, so 2 is missing.',
  why: 'Each swap brings one value home, and it never leaves again. So all rounds of the inner loop together make fewer than n swaps. The second walk visits n places. Everything happens inside the array.',
  steps: ['Look at the value at index i. Its home is index value − 1.', 'The home does not hold this value yet: swap it there.', 'Repeat with the value that came back, until the home of the value at i is right.', 'Then move i. Walk once more at the end: each wrong place names a missing value.'],
  more: [{ n: 'Any values: the first missing positive', p: 'Real inputs also hold 0, negative or very big values. They have no home, so leave them where they are. The first place that does not hold its own value is the answer.',
    code: [
      'function firstMissing(nums) {',
      '  const n = nums.length, hasHome = v => v >= 1 && v <= n;',
      '  for (let i = 0; i < n; i++) {',
      '    while (hasHome(nums[i]) && nums[nums[i] - 1] !== nums[i]) {',
      '      const home = nums[i] - 1;',
      '      [nums[i], nums[home]] = [nums[home], nums[i]];',
      '    }',
      '  }',
      '  for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;',
      '  return n + 1;                            // 1 to n are all there',
      '}',
    ], fn: 'firstMissing', call: (f, d) => f(d.nums), tests: [[{ nums: [] }, 1], [{ nums: [1, 2] }, 3], [{ nums: [4, -2, 1, 90] }, 2], [{ nums: [0, 0] }, 1]],
    gen: () => ({ nums: R(1 + rnd(7), -2, 9) }), brute: d => { let k = 1; while (d.nums.includes(k)) k++; return k; } }],
  trap: 'Swapping while nums[i] is not i + 1. Two equal values then change places for ever. Check what the home already holds.',
  bug: { swap: ['nums[nums[i] - 1] !== nums[i]', 'nums[i] !== i + 1'], in: { nums: [1, 1] }, d: '[1, 1]', gives: 'never ends', right: '[2]' },
  first: 'May I change the array? And are all values from 1 to n? A value outside has no home, so I must skip it.',
  say: 'There is a loop inside a loop, but each swap puts one value in its final place. So there are fewer than n swaps, and it is O(n).',
  go: [448, 268, 442, 41],
  pw: { 448: 'the code of this page', 268: 'values 0 to n: the home of v is index v; skip n', 41: 'the second version: skip values without a home' },
  ext: [[442, 'Find All Duplicates in an Array', 'Medium', 'find-all-duplicates-in-an-array', 'the same swaps; now collect the values in the wrong places']],
  vs: [['counting-sort', 'also uses the value as an index, but needs a second array for the counters'], ['fast-slow', 'finds a repeated value without changing the array'], ['xor', 'finds one missing number without changing the array']] },
{ id: 'dutch-flag', n: 'Dutch national flag', lv: 2, t: 'O(n)', s: 'O(1)', own: OWN.flag, ps: [283, 75, 912, 215],
  one: 'Three pointers split an array into three groups in one pass.',
  key: 'A value from low was read before, so mid may pass it; a value from high was never read, so mid must wait.',
  when: 'There are only three kinds of values and you sort them in place. Or a quick sort has many copies of the pivot.',
  idea: '0s stand before low, 1s from low up to mid, 2s after high. Only mid to high is unknown. A swap with low brings back a 1 that mid has read, or the 0 itself, so mid may move on. A swap with high brings back a value that nobody has read, so mid must wait.',
  why: 'Each step moves mid up or high down, so the unknown part gets one shorter. After n steps it is empty. Memory is three indexes, and all swaps stay inside the array.',
  steps: ['Set low and mid to the start, high to the end.', 'Small value (0) at mid: swap it with low, then move low and mid.', 'Middle value (1): move only mid.', 'Big value (2): swap it with high, then move only high.', 'Stop when mid passes high.'],
  more: [{ n: 'Any values, split around a pivot', p: 'The split inside quick sort and quickselect. The copies of the pivot end between low and high, in their final places, so only the two outer parts are left.',
    code: [
      'function splitAround(nums, pivot) {',
      '  let low = 0, mid = 0, high = nums.length - 1;',
      '  while (mid <= high) {',
      '    if (nums[mid] < pivot) {',
      '      [nums[low], nums[mid]] = [nums[mid], nums[low]];',
      '      low++; mid++;',
      '    } else if (nums[mid] > pivot) {',
      '      [nums[mid], nums[high]] = [nums[high], nums[mid]];',
      '      high--;',
      '    } else mid++;',
      '  }',
      '  return [low, high];                      // first and last copy of the pivot',
      '}',
    ], fn: 'splitAround', call: (f, d) => { const a = d.nums, [lo, hi] = f(a, d.pivot), up = l => l.slice().sort((x, y) => x - y); return [up(a.slice(0, lo)), a.slice(lo, hi + 1), up(a.slice(hi + 1))]; }, tests: [[{ nums: [7], pivot: 7 }, [[], [7], []]], [{ nums: [9, 5, 1, 5], pivot: 5 }, [[1], [5, 5], [9]]], [{ nums: [8, 6], pivot: 6 }, [[], [6], [8]]]],
    gen: () => { const nums = R(1 + rnd(8), 1, 6); return { nums, pivot: pick(nums) }; }, brute: d => { const a = d.nums.slice().sort((x, y) => x - y); return [a.filter(x => x < d.pivot), a.filter(x => x === d.pivot), a.filter(x => x > d.pivot)]; } }],
  trap: 'Moving mid after a swap with high. Nobody has looked at the value that came back, and it may be a 0.',
  bug: { swap: ['high--; ', 'high--; mid++; '], in: { nums: [1, 2, 0] }, d: '[1, 2, 0]', gives: '[1,0,2]', right: '[0,1,2]' },
  first: 'Must equal items keep their old order? The swaps break it, so then I need a second array.',
  say: 'One pass, in place. Counting the three kinds is also O(n), but it needs a second pass that writes all values again.',
  pw: { 283: 'the easy start: two groups with one border', 75: 'the code of this page', 912: 'quick sort with this split and a random pivot; equal values are no problem', 215: 'quickselect with this split: go on in one outer part only' },
  vs: [['quick-sort', 'sorts any values. Three groups help it when many values are equal'], ['counting-sort', 'counts any small range of whole numbers, with more memory']] },
{ id: 'boyer-moore', n: 'Boyer–Moore majority vote', lv: 2, t: 'O(n)', s: 'O(1)', own: OWN.vote, ps: [169],
  one: 'Different values cancel each other. A real majority is what stays.',
  key: 'Cancel two different values at a time: a majority has more copies than all the others together, so some of it must be left.',
  when: 'One value fills more than half of the list, and you may not use extra memory. Exactly half is not enough.',
  idea: 'The counter says how many copies of the candidate have no partner yet. At 0, all values so far are cancelled in pairs, so you may start again. A pair holds at most one copy of the majority. With 4 copies among 7 values, the 3 others cancel at most 3, so one is always left.',
  why: 'One pass, and each value costs two comparisons and one addition. Only the candidate and the counter are stored, however many different values there are. The check, if you need it, is one more pass.',
  steps: ['Keep one candidate and a counter that starts at 0.', 'Counter at 0: the current value becomes the candidate.', 'Same value as the candidate: add 1. Different value: take 1 away.', 'The last candidate is the majority. If none is promised, count it once more.'],
  more: [{ n: 'When no majority is promised', p: 'The vote always names someone, also when nobody has more than half. For [1, 1, 2, 2, 3] it names 3. So count the candidate in a second pass.',
    code: [
      'function majorityOrNull(nums) {',
      '  let cand = null, count = 0;',
      '  for (const x of nums) {',
      '    if (count === 0) cand = x;',
      '    count += x === cand ? 1 : -1;',
      '  }',
      '  let copies = 0;                          // second pass: is it true?',
      '  for (const x of nums) if (x === cand) copies++;',
      '  return copies > nums.length / 2 ? cand : null;',
      '}',
    ], fn: 'majorityOrNull', tests: [[{ nums: [] }, null], [{ nums: [1, 1, 2, 2, 3] }, null], [{ nums: [4, 9] }, null], [{ nums: [8, 5, 8] }, 8]],
    gen: () => ({ nums: R(1 + rnd(8), 1, 3) }), brute: d => { const m = [1, 2, 3, 4, 5, 6, 7, 8, 9].find(v => d.nums.filter(x => x === v).length * 2 > d.nums.length); return m === undefined ? null : m; } }],
  trap: 'Setting the count to 1 for a new candidate and then adding 1 for the same value. It is counted twice and can win.',
  bug: { swap: ['if (count === 0) cand = x;', 'if (count === 0) { cand = x; count = 1; }'], in: { nums: [1, 2, 2] }, d: '[1, 2, 2]', gives: '1', right: '2' },
  first: 'Is a majority promised, with more than half of the places? If not, I count the candidate in a second pass.',
  say: 'A hash map is also O(n) in time, but it needs O(n) memory. This needs two variables, as long as a majority exists.',
  pw: { 169: 'the code of this page' },
  ext: [[229, 'Majority Element II', 'Medium', 'majority-element-ii', 'more than a third: two candidates, and the second pass is a must'], [2780, 'Minimum Index of a Valid Split', 'Medium', 'minimum-index-of-a-valid-split', 'vote, count the winner, then compare counts on both sides']],
  vs: [['xor', 'cancels equal values, not different ones. It finds the value without a partner'], ['quickselect', 'the middle value in sorted order is the majority too, but finding it changes the array']] },
{ id: 'next-permutation', n: 'Next permutation', lv: 2, t: 'O(n)', s: 'O(1)', own: OWN.nextperm, ps: [31],
  one: 'Change the end of the list as little as possible to get the next bigger order.',
  key: 'A tail that never rises is at its biggest already, so the value before it must grow, by as little as possible.',
  when: 'You need the next order of the same values, or the next bigger number with the same digits.',
  idea: 'In [1, 4, 6, 5, 3, 2] the tail 6, 5, 3, 2 is at its biggest. So 4, the dip, must grow, to 5. The 4 lands between 6 and 3: values on its left are bigger, values on its right are not. So the tail still never rises, and reversing it gives its smallest order.',
  why: 'Two scans and one reversal come one after the other, and each passes over at most n values. Everything is a swap inside the array, so there is no second one.',
  steps: ['From the right, find the first value that is smaller than its right neighbour. Call it the dip.', 'From the right, find the first value bigger than the dip. Swap the two.', 'Reverse everything after the place of the dip.', 'No dip: this is the biggest order. Reverse the whole list to get the smallest.'],
  trap: 'Using < in the second scan. It then stops at a copy of the dip, the swap changes nothing, and the order gets smaller.',
  bug: { swap: ['nums[j] <= nums[i]', 'nums[j] < nums[i]'], in: { nums: [1, 5, 1] }, d: '[1, 5, 1]', gives: '[1,1,5]', right: '[5,1,1]' },
  first: 'What comes after the biggest order: the smallest one again, or no answer? With no answer, I return early when there is no dip.',
  say: 'The tail never rises, also after the swap, so I reverse it and need no sort. That makes it O(n). Listing all orders would take n! steps.',
  pw: { 31: 'the code of this page' },
  ext: [[556, 'Next Greater Element III', 'Medium', 'next-greater-element-iii', 'the same on digits; −1 without a dip or above 2³¹ − 1'], [1053, 'Previous Permutation With One Swap', 'Medium', 'previous-permutation-with-one-swap', 'mirror: swap with the biggest smaller one behind it, leftmost of equals; no reversal']],
  vs: [['permutations', 'lists all orders. This one goes a single step from one order to the next']] },
{ id: 'kmp', n: 'KMP (find a word in a text)', lv: 3, t: 'O(n + m), n = length of the text, m = length of the word', s: 'O(m)', own: OWN.kmp, ps: [28, 572],
  one: 'When a letter does not fit, use what already matched and never go back in the text.',
  key: 'The matched letters are part of the word itself, so a table made from the word alone says how many of them can stay.',
  when: 'You look for one word in a long text, and the time must be linear even in the worst case. Short on time? Learn only the simple search below.',
  idea: 'Say "aaa" matched and the next letter does not fit. A new match can start only where the end of "aaa" is also a start of the word. The longest such part is "aa", so fall says 2: keep these two and compare again. Still no fit: ask fall for "aa", and so on. So no match is skipped.',
  why: 'Each letter of the text raises k by at most 1, and each fall back lowers it. So there are at most n fall backs in total. Building the table works the same way in O(m). It stores m numbers.',
  steps: ['Build fall: for each place in the word, the length of the longest shorter start that also ends there.', 'Fill it with the same loop, because it asks the same about the word itself: which start ends here?', 'Read the text once. k is the number of matched letters.', 'The letter does not fit: set k to fall[k − 1] and compare again, until it fits or k is 0.', 'It fits: add 1 to k. When k is the full length, the word is found.'],
  more: [{ n: 'The simple search first: O(n · m)', p: 'Write this one first when nobody asks for linear time. It is enough for 28. After a letter that does not fit, it starts again one place further and reads letters twice. KMP saves exactly that.',
    code: [
      'function simpleSearch(text, word) {',
      '  for (let i = 0; i + word.length <= text.length; i++) {',
      '    let k = 0;                               // letters that match from index i',
      '    while (k < word.length && text[i + k] === word[k]) k++;',
      '    if (k === word.length) return i;',
      '  }',
      '  return -1;',
      '}',
    ], fn: 'simpleSearch' }],
  trap: 'Falling back with an if in place of the while. After one step back the letter may still not fit, but the old k stays too big.',
  bug: { swap: ['while (k > 0 && text[i]', 'if (k > 0 && text[i]'], in: { text: 'aabaa', word: 'aaa' }, d: 'the word "aaa" in "aabaa"', gives: '2', right: '−1' },
  first: 'Do you want the first place or all of them? For all, I note the place and go on with k = fall[k − 1].',
  say: 'The simple search costs O(n · m) in the worst case. KMP never goes back in the text, so it is O(n + m), with a table of m numbers.',
  go: [28, 459, 572, 1392],
  pw: { 28: 'the code of this page; the simple search passes too', 572: 'trees as texts: a comma before each value, a mark for empty places' },
  ext: [[459, 'Repeated Substring Pattern', 'Easy', 'repeated-substring-pattern', 'repeat length: n minus the last fall, if below n and it divides n'], [1392, 'Longest Happy Prefix', 'Hard', 'longest-happy-prefix', 'only the table: its last number says how many first letters to return']],
  vs: [['rabin-karp', 'compares numbers of whole windows. It can look for many words of one length at once'], ['trie', 'for many words that you look up from their first letter']] },
{ id: 'rabin-karp', n: 'Rabin–Karp (rolling hash)', lv: 2, t: 'O(n + m) on average, O(n · m) worst, n = length of the text, m = length of the word', s: 'O(1), or O(n) to find repeated pieces', own: OWN.rabin, ps: [28],
  one: 'Give each window a number and update it in O(1) when the window slides.',
  key: 'Equal texts always have equal numbers, so a different number rules a window out without reading it, and sliding changes only two letters.',
  when: 'You look for pieces that repeat, or for several words of one length. For one word, indexOf or KMP does it too.',
  idea: 'Read the letters like the digits of a number. In 4725, to go from 472 to 725, drop the 4, move the rest one place up and add the 5: nothing is read twice. Equal texts give equal numbers, so no match is lost. Only a remainder is kept, so two texts can share a number. Then the letters decide.',
  why: 'The first two numbers cost O(m). Each slide is a few operations, however long the word is. Letters are compared only when the numbers are equal, which is rare with a big prime. If it happens at every window, each check can cost O(m).',
  steps: ['Work out want, the number of the word, and have, the number of the first window.', 'The numbers differ: this window cannot match.', 'The numbers are equal: compare the letters to be sure.', 'Slide: take the first letter out of have and add the next one.'],
  more: [{ n: 'Pieces that repeat', p: 'Here it beats KMP: no word is given. Keep the number of every window in a Map and ask whether it came before. For short pieces, a Set of slices is enough. For long ones, this saves the copies.',
    code: [
      '// Every piece of length m that stands in s more than once.',
      'function repeatedPieces(s, m, B = 1000003, M = 1000000007) {',
      '  const seen = new Map(), twice = new Set();   // number -> starts of its pieces',
      '  let have = 0, top = 1;',
      '  for (let i = 1; i < m; i++) top = (top * B) % M;',
      '  for (let end = 0; end < s.length; end++) {',
      '    if (end >= m) have = (have + M - (s.charCodeAt(end - m) * top) % M) % M;',
      '    have = (have * B + s.charCodeAt(end)) % M;',
      '    const at = end - m + 1;',
      '    if (at < 0) continue;                      // the first window is not full',
      '    const starts = seen.get(have) || [];',
      '    const old = starts.find(j => s.slice(j, j + m) === s.slice(at, at + m));',
      '    if (old === undefined) seen.set(have, [...starts, at]);',
      '    else twice.add(old);                       // same number and same letters',
      '  }',
      '  return [...twice].map(j => s.slice(j, j + m));',
      '}',
    ], fn: 'repeatedPieces', same: DSA.same.unordered, call: (f, d) => f(d.s, d.m, d.B, d.M), tests: [[{ s: 'ab', m: 3 }, []], [{ s: 'xoxoxo', m: 3 }, ['xox', 'oxo']], [{ s: 'aaaa', m: 2 }, ['aa']], [{ s: 'cupcan', m: 3, B: 10, M: 101 }, []]],
    gen: () => Object.assign({ s: letters(3 + rnd(9), 'abc'), m: 1 + rnd(3) }, pick([{}, { B: 10, M: 101 }, { B: 7, M: 13 }])), brute: d => { const c = {}; for (let i = 0; i + d.m <= d.s.length; i++) { const p = d.s.slice(i, i + d.m); c[p] = (c[p] || 0) + 1; } return Object.keys(c).filter(p => c[p] > 1); } }],
  trap: 'Trusting equal numbers without the letter check: two words can share a number. Also leaving out + M: −3 % 101 is −3 in JavaScript, so a match can get lost.',
  bug: { swap: ['have === want && text.startsWith(word, i)', 'have === want'], in: { text: 'cupcan', word: 'can', B: 10, M: 101 }, d: '"can" in "cupcan" (B = 10, M = 101)', gives: '0', right: '3' },
  first: 'How long are the texts, and how long is one piece? For short pieces, a plain search or a Set of slices is enough.',
  say: 'The new number comes from the old one in O(1). Two texts can share a number, so I still compare the letters when the numbers are equal.',
  pw: { 28: 'the code of this page, for one word' },
  ext: [[187, 'Repeated DNA Sequences', 'Medium', 'repeated-dna-sequences', 'the second version, with pieces of length 10'], [1044, 'Longest Duplicate Substring', 'Hard', 'longest-duplicate-substring', 'binary search on the length, the second version for each length']],
  vs: [['kmp', 'compares letters, not numbers, so its worst case is linear too'], ['sliding-window', 'the same slide, but with a sum or counters, not one number for a whole text']] },
{ id: 'monotonic-stack', n: 'Monotonic stack', lv: 1, t: 'O(n)', s: 'O(n)', own: OWN.mstack, ps: [739, 503, 901, 402, 84],
  one: 'Values wait on a stack until a bigger one comes and answers them.',
  key: 'Whoever waits has seen nothing bigger yet, so the first bigger value that comes answers all smaller ones on top at once.',
  when: 'For each value you need the next bigger or smaller one, or how far away it is.',
  idea: 'A value stays on the stack only while nothing bigger has come. So the first bigger value that arrives is its answer. The values never rise from bottom to top. With 7, 4, 2 waiting, a 5 answers 2 and 4 and stops at 7: below a value that is not smaller, nothing is smaller.',
  why: 'Each index is pushed once and popped at most once. So the inner loop runs at most n times in total, not n times for each value. When the values never rise, all n indexes wait on the stack.',
  steps: ['Walk through the values with an empty stack of indexes.', 'While the new value is bigger than the top, pop the top: this is its answer.', 'Push the new index.', 'What is left at the end has no bigger value.'],
  more: [{ n: 'Distance to the next bigger value', p: 'The form in 739. Store i minus the popped index, and start with 0 for “no bigger value”. For the next smaller value, as in 84, write > in place of <.',
    code: [
      'function stepsToBigger(nums) {',
      '  const ans = Array(nums.length).fill(0);     // 0: no bigger value comes',
      '  const stack = [];',
      '  for (let i = 0; i < nums.length; i++) {',
      '    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {',
      '      const j = stack.pop();',
      '      ans[j] = i - j;                         // how far away, not which value',
      '    }',
      '    stack.push(i);',
      '  }',
      '  return ans;',
      '}',
    ], fn: 'stepsToBigger', tests: [[{ nums: [] }, []], [{ nums: [6, 6] }, [0, 0]], [{ nums: [30, 20, 40] }, [2, 1, 0]]], brute: d => d.nums.map((x, i) => d.nums.slice(i + 1).findIndex(v => v > x) + 1) }],
  trap: 'An if in place of the while. One value can answer many, but the if pops only the top one.',
  bug: { swap: ['while (stack.length', 'if (stack.length'], in: { nums: [30, 20, 40] }, d: '[30, 20, 40]', gives: '[−1,40,−1]', right: '[40,40,−1]' },
  first: 'Must the next value be really bigger, or is an equal one enough? For equal ones, I write <= in place of <.',
  say: 'Looking ahead from each value costs O(n²). On the stack each index goes in once and out at most once, so it is O(n).',
  go: [496, 739, 503, 901, 402, 84],
  ext: [[496, 'Next Greater Element I', 'Easy', 'next-greater-element-i', 'the code of this page, then look the answers up in a Map']],
  pw: { 739: 'store the distance, not the value', 503: 'the list is a circle: walk it twice', 901: 'look back, not ahead; values come one by one', 402: 'pop bigger digits while you may still remove some', 84: 'the next smaller bar on both sides ends the rectangle' },
  vs: [['monotonic-queue', 'for windows: old values also leave at the front'], ['two-pointers', 'solves a few of the same problems with O(1) memory, such as Trapping Rain Water']] },
{ id: 'monotonic-queue', n: 'Monotonic queue (window maximum)', lv: 2, t: 'O(n)', s: 'O(n) here, O(k) with a real deque, k = window size', own: OWN.mqueue, ps: [739, 239],
  one: 'A queue that keeps only values that can still become the biggest one.',
  key: 'Who is older and not bigger can never win again, so drop them at the back; the front is always the biggest.',
  when: 'You need the biggest or smallest value of every window while it slides.',
  idea: 'When 6 comes after 4 and 2, the 4 and the 2 are smaller and leave the window earlier. So they can never be the biggest again, and you may drop them. The values left get smaller from front to back, so the front is the biggest.',
  why: 'Each index goes in once and out at most once, so all windows together cost O(n), however big k is. A deque, a queue open at both ends, needs O(k). This code only moves head, so used indexes stay in the array.',
  steps: ['Drop values at the back that are not bigger than the new one.', 'Add the index of the new value at the back.', 'Drop the front when it has left the window.', 'The first window is full: from now on, the front is the biggest value of each window.', 'For the smallest value of each window, write >= in place of <= in the while.'],
  trap: 'Letting the front leave one step too late. The window has k places, so index i − k is already outside. Store indexes, or you cannot see this.',
  bug: { swap: ['queue[head] <= i - k', 'queue[head] < i - k'], in: { nums: [5, 1, 2], k: 2 }, d: '[5, 1, 2] with k = 2', gives: '[5,5]', right: '[5,2]' },
  first: 'Can k be bigger than the list? Then there is no full window, and I return an empty list or one value for all.',
  say: 'A heap gives O(n log n). Here each index goes in and out once: O(n). I move head, because shift() may move the whole array.',
  pw: { 739: 'the way in: dropping at the back alone, without a window', 239: 'the code of this page; marked Hard, but nothing more is needed' },
  ext: [[1438, 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit', 'Medium', 'longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit', 'two queues in one sliding window: the biggest and the smallest'], [862, 'Shortest Subarray with Sum at Least K', 'Hard', 'shortest-subarray-with-sum-at-least-k', 'the queue holds prefix sums, because values can be negative']],
  vs: [['monotonic-stack', 'the same idea without a window: only one end is used'], ['sliding-window', 'fine for a sum, which you can correct when a value leaves. A maximum needs this queue']] },
{ id: 'expand-centre', n: 'Expand around the centre', lv: 1, t: 'O(n²) worst, O(n) when no middle grows far', s: 'O(1)', own: OWN.centre, ps: [647, 5],
  one: 'Start at each middle and grow while both sides are equal.',
  key: 'Every palindrome grows from its middle, letter pair by letter pair, and a middle is a letter or a gap between two.',
  when: 'You look for the longest palindrome inside a text, or count all of them. A palindrome reads the same both ways.',
  idea: 'Take the two end letters off a palindrome, and the rest is still one with the same middle: "abba" comes from "bb". So growing from the middle never misses it. When two letters differ, nothing bigger around this middle can be a palindrome.',
  why: 'There are about 2n middles: the letters and the gaps between them. From one middle you can grow at most n/2 steps. In "aaaa" most middles grow far, so it is O(n²). Memory is only a few indexes.',
  steps: ['Take each letter as a middle, and each gap between two letters.', 'Move l and r outwards while both letters are equal.', 'If the piece is longer than the best one, keep its start and its length.', 'At the end, cut the best piece out of the text.'],
  trap: 'Growing only from letters. A palindrome of even length has its middle in a gap, so the code never finds it.',
  bug: { swap: ['grow(i, i + 1);                        // the middle is a gap', ''], in: { s: 'abba' }, d: '"abba"', gives: '"a"', right: '"abba"' },
  first: 'Do you want one longest piece, or the number of all? To count, I add 1 for every step of the growth.',
  say: 'A table over all pieces is also O(n²), but it needs O(n²) memory. This needs O(1). Manacher’s algorithm is O(n), but few interviewers expect it.',
  pw: { 647: 'count: every step of the growth is one palindrome', 5: 'the code of this page' },
  ext: [[696, 'Count Binary Substrings', 'Easy', 'count-binary-substrings', 'grow from the gaps only, where a 0 meets a 1'], [2472, 'Maximum Number of Non-overlapping Palindrome Substrings', 'Hard', 'maximum-number-of-non-overlapping-palindrome-substrings', 'stop growing at length k or more, then take the earliest end']],
  vs: [['two-pointers', 'checks if one whole text is a palindrome, from outside to inside'], ['lcs', 'for a palindrome with gaps: compare the text with its reverse']] },
{ id: 'merge-intervals', n: 'Merge intervals', lv: 1, t: 'O(n log n)', s: 'O(n)', num: 56, ps: [252, 56, 57, 1288],
  one: 'Sort by start. Then each interval joins the last one or starts a new one.',
  key: 'Sorted by start, a new interval can only touch the last merged one, so one comparison with its end decides everything.',
  when: 'You get time ranges that may overlap, such as meetings or bookings, and want them without overlaps.',
  idea: 'After sorting, nothing that comes later starts earlier. The merged ones stand apart and in order, so the last one has the biggest end. With [1, 3] and [5, 9], a [10, 12] starts after 9, so it touches none of them. So only the end of the last one matters.',
  why: 'Sorting n intervals costs O(n log n). The pass after it looks at each interval once, so the sort decides the time. If they come sorted, O(n) is enough. When nothing overlaps, the result holds all n intervals.',
  steps: ['Sort by start.', 'The first interval goes into the result.', 'The next one starts before the last one ends, or exactly there: the last one gets the bigger end.', 'Otherwise there is a gap, so it goes into the result as a new one.'],
  trap: 'Always taking the end of the next interval. A long interval can hold the next one completely, and then the end moves back.',
  bug: { fn: 'merge', call: (f, d) => f(d.iv), swap: ['Math.max(last[1], b)', 'b'], in: { iv: [[1, 9], [2, 4]] }, d: '[1, 9] and [2, 4]', gives: '[[1,4]]', right: '[[1,9]]' },
  first: 'Do ranges that only touch join? If not, I write <. May I sort your array in place? If not, I sort a copy: [...intervals].',
  say: 'I sort by start, so I only compare with the last merged interval. The sort costs O(n log n), and the merge is one pass.',
  pw: { 252: 'the first step alone: sort, then look for one overlap', 56: 'the code of this page', 57: 'sorted already, so one pass without a sort', 1288: 'equal starts: the longer one first, then watch the end' },
  vs: [['interval-scheduling', 'keeps some intervals and drops the others, so it sorts by end'], ['sweep-line', 'counts how many overlap at the same time']] },
{ id: 'interval-scheduling', n: 'Interval scheduling (earliest end first)', lv: 2, t: 'O(n log n)', s: 'O(1), without the memory of the sort', own: OWN.scheduling, ps: [435, 452],
  one: 'Always take the meeting that ends first. Skip what overlaps with it.',
  key: 'The meeting that ends first leaves the most time, so it can take the place of the first meeting in any best plan.',
  when: 'You have one room and want as many meetings as possible, or you remove as few as possible until none overlap.',
  idea: 'Say [2, 4] ends first of all. Take any best plan and put [2, 4] in place of its first meeting. That one ended at 4 or later, so the rest still fits, and the count is the same. So taking [2, 4] is never wrong. For the time after 4 the same is true again.',
  why: 'Sorting n meetings costs O(n log n). The pass after it looks at each one once, so the sort decides the time. The pass needs only two numbers: when the room is free, and the count.',
  steps: ['Sort the meetings by their end.', 'The next meeting starts when the room is free, or later: take it and count it.', 'The room is free again at its end.', 'It starts earlier: skip it.', 'To know how many to remove: all meetings minus the count.'],
  trap: 'Sorting by start. A long meeting that starts first then blocks many short ones.',
  bug: { swap: ['x[1] - y[1]', 'x[0] - y[0]'], in: { meetings: [[1, 10], [2, 3], [4, 5]] }, d: '[1, 10], [2, 3], [4, 5]', gives: '1', right: '2' },
  first: 'Do two that only touch overlap? Here they do not, so the test is >=. In 452 they do, and the test must be >.',
  say: 'This is a greedy algorithm: it takes the best next step and never changes it. The earliest end is safe, because it leaves the most time.',
  pw: { 435: 'the answer is all intervals minus the ones you keep', 452: 'touching counts as overlap: use >, because >= gives too many' },
  ext: [[646, 'Maximum Length of Pair Chain', 'Medium', 'maximum-length-of-pair-chain', 'the same code with > in place of >=']],
  vs: [['merge-intervals', 'sorts by start and joins what overlaps. Nothing is dropped'], ['sweep-line', 'keeps all meetings and counts the rooms they need']] },
{ id: 'sweep-line', n: 'Sweep line', lv: 1, t: 'O(n log n)', s: 'O(n)', own: OWN.sweep, ps: [253, 1094, 218],
  one: 'Turn each interval into a start and an end event, then walk through time.',
  key: 'The number of open intervals changes only at a start or an end, so looking at those moments in order is enough.',
  when: 'You ask how many things run at the same time: meetings, calls or guests.',
  idea: 'Between two events nothing changes, so look only at starts and ends. For [1, 5] and [3, 8] the sum goes 1, 2, 1, 0: what runs right now. You need as many rooms as the highest sum. They are also enough: never more meetings run at once, so a new one always finds a free room.',
  why: 'n intervals make 2n events, and they are stored in a list. Sorting them costs O(n log n). The walk after it is one pass, so the sort decides the time.',
  steps: ['Make an event +1 for each start and −1 for each end.', 'Sort the events by time. At the same time, ends come first.', 'Add them up one by one.', 'The highest sum on the way is the answer.'],
  more: [{ n: 'With a min heap of end times', p: 'Many interviewers expect this one, because it can also tell which room is free. The room that gets free first is on top. If even that one is busy, open a new room.',
    code: [
      'function minRooms(meetings) {',
      '  meetings.sort((x, y) => x[0] - y[0]);     // by start',
      '  const ends = new Heap();                  // when each room gets free',
      '  for (const [start, end] of meetings) {',
      '    if (ends.size && ends.peek() <= start) ends.pop();   // use this room again',
      '    ends.push(end);',
      '  }',
      '  return ends.size;                         // rooms are never closed',
      '}',
    ], fn: 'minRooms', uses: ['Heap'], call: (f, d) => f(d.iv), tests: [[{ iv: [] }, 0], [{ iv: [[1, 3], [3, 5]] }, 1], [{ iv: [[1, 9], [2, 4], [3, 6], [5, 7]] }, 3]],
    gen: () => ({ iv: Array.from({ length: 1 + rnd(7) }, () => { const a = rnd(12); return [a, a + 1 + rnd(6)]; }) }), brute: d => Math.max(0, ...d.iv.map(([a]) => d.iv.filter(([x, y]) => x <= a && a < y).length)) }],
  trap: 'No rule for equal times. A start may then come before the end of the same moment, and you count one room too many.',
  bug: { swap: [' || x[1] - y[1]', ''], in: { meetings: [[3, 5], [1, 3]] }, d: '[3, 5] and [1, 3]', gives: '2', right: '1' },
  first: 'Does a meeting that ends at 3 overlap one that starts at 3? If it does, starts must come before ends in the sort.',
  say: 'I sort the starts and ends as events and keep one counter. A min heap with the end times gives the same answer, also in O(n log n).',
  go: [253, 1094, 2406, 218],
  pw: { 253: 'the code of this page', 1094: 'an event adds the number of guests, not 1', 218: 'the hard one: keep the open heights in a heap' },
  ext: [[2406, 'Divide Intervals Into Minimum Number of Groups', 'Medium', 'divide-intervals-into-minimum-number-of-groups', 'touching counts as overlap: starts before ends']],
  vs: [['merge-intervals', 'joins ranges, but does not count how many overlap'], ['difference-array', 'the same idea without sorting, for whole numbers on a short line'], ['interval-scheduling', 'only one room: which meetings do you keep']] },
]);

add('Linked lists', [
{ id: 'reverse-list', n: 'Reverse a linked list', lv: 1, t: 'O(n)', s: 'O(1)', own: OWN.reverse, ps: [206, 234, 92, 143, 25],
  one: 'Turn one arrow at a time, and always save the next node first.',
  key: 'Everything behind cur is reversed already, so each round only turns one arrow. Save the next node first, or the rest is lost.',
  when: 'A list, or a part of it, must run backwards. Or its end must be compared with its start, and each node knows only the next one.',
  idea: 'One thing stays true: prev leads a list that is reversed already, and cur leads the untouched rest. Turning the arrow of cur moves one node from the rest to the reversed part: 7, then 2 → 7, then 9 → 2 → 7. When cur is null, the rest is empty, so prev leads the whole reversed list.',
  why: 'The loop visits each node once and turns one arrow there. That is n small steps. No node is copied: only the three variables prev, cur and next are needed.',
  steps: ['Set prev to null and cur to the head.', 'Save the next node.', 'Point cur back to prev.', 'Move prev and cur one node on. Repeat until cur is null.', 'Return prev, the new head.'],
  more: [{ n: 'Recursive version', p: 'For 1, 2, 3 the call turns 2, 3 into 3, 2. The arrow of 1 still leads to 2, so head.next.next = head puts 1 behind 2. It keeps n calls open, so long lists overflow the stack.', fn: 'reverseList', code: [
    'function reverseList(head) {',
    '  if (!head || !head.next) return head;',
    '  const newHead = reverseList(head.next);',
    '  head.next.next = head;       // the last node of the reversed rest',
    '  head.next = null;            // head is the end now',
    '  return newHead;',
    '}'] }],
  bug: { swap: ['const next = cur.next;     // save the rest first\n    cur.next = prev;           // turn the arrow', 'cur.next = prev;           // turn the arrow\n    const next = cur.next;'], in: { head: [1, 2, 3] }, d: 'the list 1, 2, 3', gives: '[1]', right: '[3, 2, 1]' },
  trap: 'Turning the arrow before saving the next node. cur.next then leads backwards, the rest of the list is lost, and the result has only one node.',
  say: 'I turn the arrows in one pass with O(1) memory. I can also write it with recursion, but that keeps n calls open.',
  first: 'May I change the list itself, or do you need the old one too? For the old one I would build new nodes.',
  pw: { 206: 'the plain algorithm', 234: 'reverse the second half, then compare both halves', 92: 'reverse only a part, then join its two ends again', 143: 'find the middle, reverse the second half, mix both', 25: 'the same turn again and again, in blocks of k' },
  vs: [['fast-slow', 'also walks a list with pointers, but it changes no arrow'], ['two-pointers', 'reverses an array by swapping from both ends. A list with only next links cannot walk back']] },
{ id: 'fast-slow', n: 'Floyd’s cycle detection (fast and slow)', lv: 1, t: 'O(n)', s: 'O(1)', own: OWN.floydlist, ps: [141, 876, 202, 142, 287],
  one: 'A fast pointer meets a slow one if there is a loop. A second walk finds its start.',
  key: 'In a loop, fast comes one node closer each round, so they meet. Then d steps from the head and d steps from there end together.',
  when: 'You must find a loop or its first node without extra memory. The first walk alone also finds the middle of a list.',
  idea: 'In the loop, fast comes one node closer each round, so they meet. slow made d steps, fast 2d. Both stand on one node, so the d extra steps are whole laps. Walk d steps from the head and from there: both walks end there. At equal speed, they are side by side from the loop’s first node on.',
  why: 'slow needs at most n steps until fast catches it. The second walk is not longer than the list. So the time is O(n), and the memory is two pointers.',
  steps: ['Start slow and fast at the head.', 'Move slow by one and fast by two.', 'Fast reaches the end: there is no loop.', 'They meet: put slow back at the head.', 'Move both by one. They meet at the start of the loop.'],
  more: [{ n: 'Middle of a list', p: 'The first walk alone. When fast is at the end, slow has gone half the way. With an even number of nodes, this gives the second of the two middle ones.', fn: 'middleNode',
    call: (f, d) => DSA.ll.to(f(DSA.ll.from(d.head))), brute: d => d.head.slice(d.head.length >> 1), gen: () => ({ head: R(rnd(9), 1, 20) }), tests: [[{ head: [] }, []], [{ head: [1, 2, 3] }, [2, 3]], [{ head: [1, 2, 3, 4] }, [3, 4]]], code: [
    'function middleNode(head) {',
    '  let slow = head, fast = head;',
    '  while (fast && fast.next) {',
    '    slow = slow.next;',
    '    fast = fast.next.next;',
    '  }',
    '  return slow;',
    '}'] }],
  bug: { swap: ['while (fast && fast.next)', 'while (fast.next)'], in: { head: [1, 2], pos: -1 }, call: (f, d) => { const x = f(DSA.ll.from(d.head)); return x === null ? 'null' : String(x.val); }, d: 'the list 1, 2 without a loop', gives: 'an error', right: 'null' },
  trap: 'Testing only fast.next in the loop. In a list without a loop and with an even number of nodes, fast itself becomes null, and the code throws.',
  say: 'A set of visited nodes is also O(n) in time, but it needs O(n) memory. This needs only two pointers and does not change the list.',
  first: 'Do you need only yes or no, or the node where the loop starts? For yes or no, the first walk is enough.',
  pw: { 141: 'only the first walk: do they meet?', 876: 'no loop: slow is in the middle when fast is done', 202: 'the same walk over numbers, without a list', 142: 'both walks: the plain algorithm', 287: 'read the array as links: index i leads to nums[i]' },
  vs: [['two-pointers', 'the pointers move because of the values they see, not at two fixed speeds'], ['cyclic-sort', 'also finds a repeated number, but it moves the values of the array'], ['topological-sort', 'finds a loop in a graph, where a node can have many arrows']] },
{ id: 'lru-cache', n: 'LRU cache with a doubly linked list', lv: 1, t: 'O(1) on average for get and put', s: 'O(capacity)', own: OWN.lru, ps: [146, 460], go: [707, 146, 460, 432],
  ext: [[707, 'Design Linked List', 'Medium', 'design-linked-list', 'a warm-up: only the list, with cut and add'], [432, 'All O`one Data Structure', 'Hard', 'all-oone-data-structure', 'the same list again: each node holds all keys with one count']],
  one: 'A map finds the node, and a doubly linked list keeps the nodes in order of last use.',
  key: 'The map jumps to a node, and two links let it move to the front without a walk. So the oldest key stands last.',
  when: 'A store has room for a fixed number of keys. The key that was not used for the longest time must go (LRU: least recently used).',
  idea: 'Every use moves a node to the front, so the list is always sorted by last use. The node before tail was used longest ago. A node with two links knows both neighbours, so it can leave the list without a walk.',
  why: 'The map finds a node in O(1) on average. cut changes two links and addFront four, however long the list is. Map and list hold one node per key, so the memory grows with the capacity.',
  steps: ['Make two empty nodes (sentinels), head and tail, and link them to each other.', 'cut: link the two neighbours of a node to each other.', 'addFront: put a node between head and the first node.', 'get and put: find the node, cut it, and add it at the front. A new key gets a new node.', 'Too many keys: cut the node before tail and delete its key from the map.'],
  more: [{ n: 'Short version with a JavaScript Map', p: 'A Map keeps its keys in the order they were added. Deleting a key and adding it again makes it the newest. Ask before you use it: many interviewers want to see the list.', fn: 'LRUCache', code: [
    'class LRUCache {',
    '  constructor(capacity) {',
    '    this.cap = capacity;',
    '    this.map = new Map();          // oldest key first, newest last',
    '  }',
    '  get(key) {',
    '    if (!this.map.has(key)) return -1;',
    '    const value = this.map.get(key);',
    '    this.map.delete(key);          // out, and in again as the newest',
    '    this.map.set(key, value);',
    '    return value;',
    '  }',
    '  put(key, value) {',
    '    this.map.delete(key);          // no harm when it is not there',
    '    this.map.set(key, value);',
    '    if (this.map.size > this.cap) {',
    '      const oldest = this.map.keys().next().value;',
    '      this.map.delete(oldest);',
    '    }',
    '  }',
    '}'] }],
  bug: { swap: ['this.map.delete(old.key);        // this is why a node stores its key', ''], in: { init: [1], ops: [['put', 1, 10], ['put', 2, 20], ['get', 1]] }, call: (C, d) => DSA.ops(C, d).pop(), d: 'get(1) after put(1, 10) and put(2, 20), with room for one key,', gives: '10', right: '-1' },
  trap: 'Cutting the old node from the list, but not deleting its key from the map. get then still finds a value that should be gone.',
  say: 'A map and a doubly linked list give O(1) for both calls. In JavaScript a Map alone also works, because it remembers insertion order. May I use that?',
  first: 'Does a put on a key that is there already count as a use? Here it does, so the node moves to the front.',
  pw: { 146: 'the plain algorithm', 460: 'counts uses: one such list for every count' },
  vs: [['binary-heap', 'a heap ordered by last use also finds the oldest key, but each use costs O(log n)'], ['reverse-list', 'has only next links, so a node cannot leave the list by itself']] },
]);

add('Trees and heaps', [
{ id: 'dfs-tree', n: 'Tree traversal (pre-, in- and post-order)', lv: 1, t: 'O(n)', s: 'O(h), h = height of the tree', own: OWN.traverse, ps: [94, 104, 543, 98, 173],
  one: 'One recursive walk. Only the place of one line decides the order.',
  key: 'The walk is always the same. Write the node before, between or after its two sides: that is pre-order, in-order or post-order.',
  when: 'You must visit every node. Pre-order copies a tree, in-order reads a search tree in sorted order, post-order is for answers that need both children first.',
  idea: 'Trust the call: visit(node.left) deals with the whole left part and only then comes back. So at the line between the two calls, everything on the left is written and nothing on the right. That is in-order. For 3 with the children 1 and 5: pre 3 1 5, in 1 3 5, post 1 5 3.',
  why: 'Each node gets one call and constant work, so O(n). Only the calls on the path from the root to the current node are open: at most h. In a chain, h is n.',
  steps: ['An empty place: return at once.', 'Pre-order: write the node here, before both sides.', 'Visit the left side. In-order: write the node after it.', 'Visit the right side. Post-order: write the node after it.'],
  more: [{ n: 'Post-order that returns an answer', p: 'Most tree problems have this shape: ask both sides, then join their answers. For the diameter, also keep the best left + right in a variable outside, and still return the height.', fn: 'height',
    call: (f, d) => f(DSA.tree.from(d.lv)), brute: d => { let q = [DSA.tree.from(d.lv)].filter(Boolean), k = 0; while (q.length) { k++; q = q.flatMap(n => [n.left, n.right]).filter(Boolean); } return k; }, tests: [[{ lv: [] }, 0], [{ lv: [5] }, 1], [{ lv: [1, 2, null, 3] }, 3]], code: [
    'function height(node) {',
    '  if (!node) return 0;',
    '  const left = height(node.left);',
    '  const right = height(node.right);',
    '  return 1 + Math.max(left, right);',
    '}'] },
  { n: 'In-order with your own stack', p: 'The usual follow-up: “and without recursion?” The stack holds the nodes that wait for their left side. The outer loop needs both tests: after a node without a right child, cur is null while others still wait.', fn: 'inorder',
    call: (f, d) => f(DSA.tree.from(d.lv)), brute: d => { const f = n => (n ? [...f(n.left), n.val, ...f(n.right)] : []); return f(DSA.tree.from(d.lv)); }, tests: [[{ lv: [] }, []], [{ lv: [1, null, 2, 3] }, [1, 3, 2]], [{ lv: [4, 2, 5, 1, 3] }, [1, 2, 3, 4, 5]]], code: [
    'function inorder(root) {',
    '  const out = [], stack = [];',
    '  let cur = root;',
    '  while (cur || stack.length) {',
    '    while (cur) {                 // left as far as possible',
    '      stack.push(cur);',
    '      cur = cur.left;',
    '    }',
    '    cur = stack.pop();            // its left side is done',
    '    out.push(cur.val);',
    '    cur = cur.right;',
    '  }',
    '  return out;',
    '}'] }],
  bug: { swap: ['if (!node) return;            // an empty place', 'if (!node.left && !node.right) return;'], in: { lv: [2, 1, 3] }, d: 'the root 2 with the children 1 and 3', gives: '[[2], [2], [2]]', right: '[[2, 1, 3], [1, 2, 3], [1, 3, 2]]' },
  trap: 'Stopping at a leaf in place of an empty place. The leaves are then never written, and a node with only one child makes the code throw.',
  say: 'I start with recursion: O(n) time, O(h) memory. If the tree can be very deep, I keep my own stack, because the call stack is limited.',
  first: 'How deep can the tree be? A chain of 100,000 nodes overflows the call stack, so there I need my own stack.',
  pw: { 94: 'in-order: write it with recursion, then with a stack', 104: 'post-order: join the answers of both sides', 543: 'post-order: return one thing, remember another', 98: 'in-order of a search tree must only grow', 173: 'the stack version, paused after each node' },
  vs: [['level-order', 'visits row by row with a queue'], ['dfs-flood', 'the same idea on a graph or grid. It must mark visited places, a tree need not']] },
{ id: 'level-order', n: 'Level order (BFS on a tree)', lv: 1, t: 'O(n)', s: 'O(w), w = widest level', own: OWN.levels, ps: [637, 102, 199, 103, 117],
  one: 'Visit the tree row by row with a queue.',
  key: 'The queue holds exactly one level. Its children, collected from left to right, are exactly the next level.',
  when: 'The question talks about levels, rows, the view from one side, or the leaf nearest to the root.',
  idea: 'At the start of each round, q holds one complete level from left to right. The children of these nodes are the whole next level, because every node there has its parent in q. They are collected parent by parent, so their order is right too.',
  why: 'Each node is in q once, and only its two children are looked at. The memory is one level and the next one. In a full tree the last level holds about half of all nodes, so w can be n / 2.',
  steps: ['Put the root into q. An empty tree has no level.', 'Go through q and write down each value: one whole level.', 'Collect the children in next, from left to right. Skip empty places.', 'Make next the new q. Repeat until q is empty.'],
  more: [{ n: 'One queue and a saved size', p: 'The version in most books. Save how many nodes the level has before you add children. The index head stands for the front, because shift() can be slow on a long array. The queue keeps all n nodes.', fn: 'levelOrder', code: [
    'function levelOrder(root) {',
    '  const out = [], q = root ? [root] : [];',
    '  let head = 0;                      // q[head] is the front',
    '  while (head < q.length) {',
    '    const size = q.length - head;    // save it: q grows below',
    '    const level = [];',
    '    for (let i = 0; i < size; i++) {',
    '      const node = q[head++];',
    '      level.push(node.val);',
    '      if (node.left) q.push(node.left);',
    '      if (node.right) q.push(node.right);',
    '    }',
    '    out.push(level);',
    '  }',
    '  return out;',
    '}'] }],
  bug: { swap: ['if (node.left) next.push(node.left);\n      if (node.right) next.push(node.right);', 'if (node.left) q.push(node.left);\n      if (node.right) q.push(node.right);'], in: { lv: [1, 2, 3] }, d: 'the root 1 with the children 2 and 3', gives: '[[1, 2, 3]]', right: '[[1], [2, 3]]' },
  trap: 'Adding the children to the same queue that the loop walks through. The queue grows inside the loop, so all levels end in one list.',
  say: 'I keep one list per level. That also avoids shift(), which can be slow on a long JavaScript array. The memory is the widest level.',
  first: 'Do you want the values grouped by level, or one flat list? For a flat list I need no border between levels.',
  pw: { 637: 'the same loop, but only one number per level', 102: 'the plain algorithm', 199: 'the last node of each level, or the first with right children first', 103: 'turn every second level round', 117: 'link the nodes of one level, without a queue' },
  vs: [['dfs-tree', 'goes deep first and needs memory for the height'], ['bfs', 'the same idea on a graph. It must mark visited nodes, a tree need not']] },
{ id: 'bst', n: 'Binary search tree (search, insert, delete)', lv: 1, t: 'O(h), h = height: log n if balanced, n in the worst case', s: 'O(1) for search, O(h) for insert and delete', own: OWN.bst, ps: [700, 701, 98, 230, 450],
  one: 'Smaller values go left, bigger ones go right, so one path leads to every value.',
  key: 'At every node, one comparison rules out a whole side. A deleted node with two children gets the next bigger value, which fits between both sides.',
  when: 'Values come and go, and you must search them and also keep them in order. The interviewer asks for “search, insert and delete in a BST”.',
  idea: 'At every node, all smaller values are on the left and all bigger ones on the right. So one comparison rules out a whole side. When a node with two children goes, the next bigger value takes its place. Nothing lies between the two values, so it fits between both sides.',
  why: 'Each step goes one level down, so a call costs at most the height: about log n in a balanced tree. Values inserted in sorted order make a chain of n levels. There the open calls of insert and delete can overflow the stack.',
  steps: ['Search: compare with the node, go left or right, until you find x or an empty place.', 'Insert: go the same way and put a new leaf into the empty place. If x is there already, change nothing.', 'Delete with at most one child: this child moves up.', 'Delete with two children: copy the next bigger value (the in-order successor) here, then delete it from the right side.'],
  more: [{ n: 'Insert with a loop', p: 'The same way down, but no call stays open: O(1) memory, and a chain of any length is safe. Stop one node early, because that node must get the new link.', fn: 'insert',
    call: (f, d) => DSA.tree.to(d.values.reduce((root, x) => f(root, x), null)), brute: d => { const f = l => (l.length ? { val: l[0], left: f(l.filter(x => x < l[0])), right: f(l.filter(x => x > l[0])) } : null); return DSA.tree.to(f(d.values)); }, gen: () => ({ values: R(rnd(9), 1, 15) }), tests: [[{ values: [] }, []], [{ values: [5, 3, 8, 3] }, [5, 3, 8]], [{ values: [1, 2, 3] }, [1, null, 2, null, 3]]], code: [
    'function insert(root, x) {',
    '  const leaf = { val: x, left: null, right: null };',
    '  if (!root) return leaf;',
    '  let node = root;',
    '  while (x !== node.val) {           // equal: x is here now',
    '    const side = x < node.val ? "left" : "right";',
    '    if (!node[side]) node[side] = leaf;',
    '    node = node[side];',
    '  }',
    '  return root;',
    '}'] }],
  bug: { swap: ['node.left = this.add(node.left, x)', 'this.add(node.left, x)'], in: { init: [[5]], ops: [['insert', 3], ['search', 3]] }, call: (C, d) => DSA.ops(C, d).pop(), d: 'search(3) after insert(3) into a tree with only 5', gives: 'false', right: 'true' },
  trap: 'Calling this.add(node.left, x) without storing the result in node.left. The new node is made, but nothing leads to it, so search does not find it.',
  say: 'All three calls cost the height. That is O(log n) only while the tree is balanced. Real libraries use trees that balance themselves, such as red-black trees.',
  first: 'Can a value come twice? Here a second one is ignored. Otherwise I would keep a counter in each node.',
  pw: { 700: 'only the way down', 701: 'the way down, then a new leaf', 98: 'every node needs a lower and an upper limit', 230: 'in-order gives sorted values: stop at the k-th', 450: 'all three delete cases' },
  vs: [['binary-search', 'the same halving in a sorted array, but there an insert moves up to n values'], ['binary-heap', 'only the top value is easy to find. The rest is not sorted']] },
{ id: 'lca', n: 'Lowest common ancestor', lv: 1, t: 'O(n)', s: 'O(h), h = height of the tree', own: OWN.ancestor, ps: [235, 236],
  ext: [[1123, 'Lowest Common Ancestor of Deepest Leaves', 'Medium', 'lowest-common-ancestor-of-deepest-leaves', 'each call also returns a depth'], [1644, 'Lowest Common Ancestor of a Binary Tree II', 'Medium', 'lowest-common-ancestor-of-a-binary-tree-ii', 'p or q may be missing. A Premium problem']],
  one: 'The lowest node that has both p and q in its part of the tree.',
  key: 'Each call reports what it found below. The node where both sides report something is the place where p and q meet.',
  when: 'You need the nearest shared parent of two nodes, or the path between them. A node counts as its own ancestor.',
  idea: 'Each call reports what it found in its part: p, q, the answer, or null. If both sides report something, p is on one side and q on the other. So no lower node has both. If q lies below p, the call stops at p, and p goes up as the answer. That is right, too.',
  why: 'In the worst case each node is visited once, and the work there is one small test. Only the calls on the current path are open: at most h. A very deep chain can overflow the call stack.',
  steps: ['Empty place, p or q: return it.', 'Ask the left side and the right side.', 'Both found something: this node is the answer.', 'Otherwise pass up the side that found something.'],
  more: [{ n: 'In a binary search tree', p: 'The values show the way, so one walk down is enough: O(h) time, O(1) memory. While both values are on the same side, go there. The first node that splits them is the answer.', fn: 'lcaBST',
    gen: () => { let root = null; const all = [...new Set(R(3 + rnd(6), 1, 20))], ins = (n, v) => (!n ? { val: v, left: null, right: null } : (n[v < n.val ? 'left' : 'right'] = ins(n[v < n.val ? 'left' : 'right'], v), n)); all.forEach(v => { root = ins(root, v); }); return { lv: DSA.tree.to(root), p: pick(all), q: pick(all) }; },
    tests: [[{ lv: [5, 3, 8, 1, 4], p: 1, q: 4 }, 3], [{ lv: [5, 3, 8, 1, 4], p: 4, q: 8 }, 5], [{ lv: [5, 3, 8, 1, 4], p: 3, q: 1 }, 3]], code: [
    'function lcaBST(root, p, q) {',
    '  let node = root;',
    '  while (node) {',
    '    if (p.val < node.val && q.val < node.val) node = node.left;',
    '    else if (p.val > node.val && q.val > node.val) node = node.right;',
    '    else return node;            // they split here, or this is p or q',
    '  }',
    '  return null;',
    '}'] },
  { n: 'When p or q may be missing', p: 'Do not stop at p or q: look below first, and count how many of the two you have seen. Only when both were there is the result an answer. p and q are two different nodes.', fn: 'lcaOrNull',
    call: (f, d) => { const root = DSA.tree.from(d.lv), find = (n, v) => (!n || n.val === v ? n : find(n.left, v) || find(n.right, v)), at = v => find(root, v) || { val: v }, x = f(root, at(d.p), at(d.q)); return x && x.val; },
    brute: d => { const path = (n, v) => { if (!n) return null; if (n.val === v) return [v]; const t = path(n.left, v) || path(n.right, v); return t && [n.val, ...t]; }, root = DSA.tree.from(d.lv), a = path(root, d.p), b = path(root, d.q); return a && b ? a.filter((v, i) => b[i] === v).pop() : null; },
    gen: () => { const free = Array.from({ length: 12 }, (_, i) => i + 1).sort(() => Math.random() - 0.5), all = free.slice(), lv = randLevel(3 + rnd(7), 1, 9).map(v => (v === null ? null : free.pop())); return { lv, p: all[11 - rnd(4)], q: all[rnd(8)] }; },
    tests: [[{ lv: [1, 2, 3], p: 2, q: 9 }, null], [{ lv: [1, 2, 3], p: 2, q: 3 }, 1], [{ lv: [5, 3, null, 1, 4], p: 3, q: 4 }, 3], [{ lv: [1], p: 8, q: 9 }, null]], code: [
    'function lcaOrNull(root, p, q) {',
    '  let seen = 0;',
    '  const walk = node => {',
    '    if (!node) return null;',
    '    const L = walk(node.left), R = walk(node.right);',
    '    if (node === p || node === q) {',
    '      seen++;',
    '      return node;',
    '    }',
    '    return L && R ? node : L || R;',
    '  };',
    '  const found = walk(root);',
    '  return seen === 2 ? found : null;',
    '}'] }],
  bug: { swap: ['const R = lca(root.right, p, q);', 'if (L) return L;\n  const R = lca(root.right, p, q);'], in: { lv: [4, 7, 5], p: 7, q: 5 }, d: 'the root 4 with the children 7 (p) and 5 (q)', gives: '7', right: '4' },
  trap: 'Returning as soon as the left side found something. The other node may be on the right, and then the answer is this node, not the left result.',
  say: 'Each call returns what it found below, so one walk is enough. In a binary search tree I would use the values and go down one path.',
  first: 'Are both nodes surely in the tree? If q is missing, this code returns p. Then I search the whole tree and count both.',
  pw: { 235: 'the search tree version: one walk down', 236: 'the plain algorithm' },
  vs: [['bst', 'there the values show the way, so the answer costs O(h), not O(n)'], ['dfs-tree', 'only visits the nodes. Here each call also returns what it found']] },
{ id: 'trie', n: 'Trie (prefix tree)', lv: 1, t: 'O(L) for each call, L = letters in the word', s: 'O(all letters stored)', own: OWN.trie, ps: [208, 648, 1268, 211, 212],
  one: 'A tree of letters: words with the same start share the same path.',
  key: 'A path from the root spells a prefix, shared by all words that start with it. The end mark tells a whole word from a prefix.',
  when: 'You search by the start of a word, such as in auto-complete, or test many words at once.',
  idea: 'Each prefix has exactly one path from the root, and all words that start with it use this path. So if the path for “co” breaks, no stored word starts with “co”. If it exists, at least one does. Whether “co” itself was stored, only the end mark tells.',
  why: 'A call takes one step per letter, and each step is one lookup in an object. The number of stored words does not matter. In the worst case no words share a start, so every letter gets its own node.',
  steps: ['Insert: walk letter by letter and create missing nodes.', 'Mark the last node as the end of a word.', 'Search: walk the letters. A missing node means no.', 'A full word also needs the end mark. A prefix does not.'],
  more: [{ n: 'All words with a prefix', p: 'What auto-complete needs: walk to the end of the prefix, then collect every end mark below it. The time also grows with the part of the tree below the prefix.', fn: 'wordsWith',
    call: (f, d) => { const T = new Function(`${OWN.trie.code.join('\n')}\nreturn Trie;`)(), t = new T(); d.words.forEach(w => t.insert(w)); return f(t, d.prefix).sort(); }, brute: d => [...new Set(d.words)].filter(w => w.startsWith(d.prefix)).sort(),
    gen: () => ({ words: Array.from({ length: rnd(9) }, () => letters(1 + rnd(4), 'abc')), prefix: letters(rnd(3), 'abc') }), tests: [[{ words: [], prefix: 'a' }, []], [{ words: ['car', 'cat', 'do'], prefix: 'ca' }, ['car', 'cat']], [{ words: ['a', 'ab', 'ab', 'b'], prefix: 'a' }, ['a', 'ab']]], code: [
    'function wordsWith(trie, prefix) {',
    '  const out = [];',
    '  const collect = (node, text) => {',
    '    if (node.end) out.push(text);',
    '    for (const c in node.kids) collect(node.kids[c], text + c);',
    '  };',
    '  const start = trie.walk(prefix);     // null: no word starts like this',
    '  if (start) collect(start, prefix);',
    '  return out;',
    '}'] }],
  bug: { swap: ['return node !== null && node.end;', 'return node !== null;'], in: { init: [], ops: [['insert', 'apple'], ['search', 'app']] }, call: (C, d) => DSA.ops(C, d).pop(), d: 'search("app") after insert("apple")', gives: 'true', right: 'false' },
  trap: 'Search returns true as soon as the walk works, without a look at the end mark. Then “app” is found when only “apple” was stored.',
  say: 'A hash set finds whole words as fast. But for “which words start with this” it must look at every word. The trie pays with many small nodes.',
  first: 'Which letters can come? For a to z only, an array of 26 places per node also works. An object takes any letter.',
  pw: { 208: 'the plain algorithm', 648: 'stop at the first end mark on the way', 1268: 'sort the words first (an object keeps insertion order), then take three per prefix', 211: 'a dot tries every child: walk plus recursion', 212: 'one walk over the grid tests all words at once' },
  vs: [['kmp', 'finds one word anywhere inside a long text'], ['binary-search', 'also finds a prefix, in a sorted list of words, but a new word is slow to insert']] },
{ id: 'binary-heap', n: 'Binary heap (priority queue)', lv: 1, t: 'O(log n) for push and pop, O(1) to peek', s: 'O(n) for the stored values', own: OWN.heap, ps: [1046, 703, 2336, 973],
  one: 'An array seen as a tree, with the smallest value always on top.',
  key: 'No parent is bigger than its children, so the smallest is on top. A push or pop breaks this once, and one path repairs it.',
  when: 'You need the smallest or biggest value again and again, while new values arrive. JavaScript has no heap of its own, so you may have to write it.',
  idea: 'The only rule: no parent is bigger than its children. So nothing is smaller than the top. A push or pop puts one value in a wrong place, and swaps along one path repair it. Going down, the smaller child moves up, because it must not be bigger than the other child. The rest stays right.',
  why: 'The tree has no gaps, so n values stand on about log n levels. One value moves up or down, at most one swap per level. The place of a child is calculated, so no links are stored.',
  steps: ['Put the tree into an array: the children of index i are at 2i + 1 and 2i + 2.', 'Push: add the value at the end. While its parent is bigger, swap them.', 'Pop: keep the top as the answer and move the last value to index 0.', 'Let it sink: swap it with the smaller child, until no child is smaller.', 'Any order: cmp decides. (a, b) => b - a puts the biggest on top.'],
  more: [{ n: 'The k biggest values', p: 'The most common use. Keep a min heap of size k: its top is the weakest of the best k, so it is the one to throw out. O(n log k) time, O(k) memory.', fn: 'kBiggest', uses: ['Heap'],
    call: (f, d) => f(d.nums, d.k).sort((a, b) => a - b), brute: d => d.nums.slice().sort((a, b) => a - b).slice(-d.k), gen: () => { const nums = R(1 + rnd(9), 1, 20); return { nums, k: 1 + rnd(nums.length) }; }, tests: [[{ nums: [4], k: 1 }, [4]], [{ nums: [5, 1, 9, 9, 3], k: 2 }, [9, 9]], [{ nums: [2, -1, 7], k: 3 }, [-1, 2, 7]]], code: [
    'function kBiggest(nums, k) {',
    '  const heap = new Heap();           // the smallest on top',
    '  for (const x of nums) {',
    '    heap.push(x);',
    '    if (heap.size > k) heap.pop();   // drop the weakest',
    '  }',
    '  return heap.a;                     // in no special order',
    '}'] },
  { n: 'Build a heap in O(n)', p: 'For values that are all known. Go from the last parent to the root and let each value sink. Half of all nodes are leaves and never move, a quarter sinks at most one level: together less than n swaps.', fn: 'heapify',
    call: (f, d) => { const a = f(d.nums); return a.every((x, i) => !i || a[(i - 1) >> 1] <= x) ? a.slice().sort((x, y) => x - y) : 'not a heap'; }, brute: d => d.nums.slice().sort((x, y) => x - y), gen: () => ({ nums: R(rnd(12), 1, 20) }), tests: [[{ nums: [] }, []], [{ nums: [2, 1] }, [1, 2]], [{ nums: [5, 4, 3, 2, 1, 0] }, [0, 1, 2, 3, 4, 5]]], code: [
    'function heapify(a, cmp = (x, y) => x - y) {',
    '  for (let k = (a.length >> 1) - 1; k >= 0; k--) {',
    '    let i = k;                       // let a[k] sink',
    '    for (;;) {',
    '      const l = 2 * i + 1, r = l + 1;',
    '      let m = i;',
    '      if (l < a.length && cmp(a[l], a[m]) < 0) m = l;',
    '      if (r < a.length && cmp(a[r], a[m]) < 0) m = r;',
    '      if (m === i) break;',
    '      [a[i], a[m]] = [a[m], a[i]];',
    '      i = m;',
    '    }',
    '  }',
    '  return a;',
    '}'] }],
  bug: { swap: ['if (!a.length) return top;             // last was the only value', ''], in: { init: [], ops: [['push', 3], ['pop'], ['size']] }, call: (C, d) => { const h = new C(); return d.ops.map(([m, x]) => (m === 'size' ? h.size : h[m](x))).pop(); }, d: 'size after push(3) and pop()', gives: '1', right: '0' },
  trap: 'Pop writes a[0] = last without a test for an empty array. With one value left, this puts it back, so the heap never gets empty.',
  say: 'JavaScript has no built-in heap, so I write a small one. It takes a compare function, so the same class is a min heap, a max heap or a heap of objects.',
  first: 'May I use a ready priority queue, or shall I write one? LeetCode may have one loaded, an interview often not.',
  pw: { 1046: 'a max heap: turn the compare function round', 703: 'a heap of size k: its top is the answer', 2336: 'numbers come back, so push them again', 973: 'a heap of points with your own compare function' },
  vs: [['heap-sort', 'uses the same sinking to sort a whole array in place'], ['bst', 'can search any value and gives all values in order. A heap cannot'], ['quickselect', 'finds the k-th value once, when all values are known']] },
{ id: 'two-heaps', n: 'Two heaps (running median)', lv: 1, t: 'O(log n) to add, O(1) to read', s: 'O(n)', own: OWN.median, uses: ['Heap'], ps: [703, 295, 480],
  ext: [[2102, 'Sequentially Ordinal Rank Tracker', 'Hard', 'sequentially-ordinal-rank-tracker', 'the border moves by one after each question']],
  one: 'One heap for the small half, one for the big half. The middle is on top.',
  key: 'The median needs only the two values at the border: the biggest of the small half and the smallest of the big half.',
  when: 'Numbers keep coming, and you need the median (the middle value in sorted order) after each one.',
  idea: 'Cut the sorted numbers in the middle: 2 6 | 9 12. The median needs only the two values at the cut, and those are the tops. Each new number passes through lo, and the biggest of lo moves over. So nothing in lo is ever bigger than anything in hi.',
  why: 'Adding a number makes at most three pushes and two pops, and each costs O(log n). The median is read from the two tops, without a search. All n numbers stay in the heaps.',
  steps: ['Keep a max heap lo for the small half and a min heap hi for the big half.', 'Push the new number into lo, then move the top of lo to hi.', 'If hi now has more values, move its top back to lo.', 'Read the median: the top of lo, or the mean of both tops when the sizes are equal.'],
  bug: { swap: ['this.lo.push(x);\n    this.hi.push(this.lo.pop());           // the biggest of lo moves over', 'this.hi.push(x);'], in: { init: [], ops: [['addNum', 5], ['addNum', 1], ['addNum', 2], ['findMedian']] }, call: (C, d) => DSA.ops(C, d).pop(), d: 'the median of 5, 1, 2', gives: '5', right: '2' },
  trap: 'Pushing each number straight into one half and repairing only the sizes. A small number can then stay in the big half, and the tops are not the middle.',
  say: 'A sorted array also reads the median in O(1), but every insert can move n values. Two heaps make the insert O(log n).',
  first: 'Do numbers also leave, as in a moving window? Then I must delete from a heap, for example late, when the value reaches the top.',
  pw: { 703: 'the first step: one heap, its top is the border', 295: 'the plain algorithm', 480: 'mark values that leave, delete them at the top, count only live ones' },
  vs: [['quickselect', 'finds the middle once, in O(n) on average, when all numbers are known'], ['binary-heap', 'one heap shows only the smallest or the biggest value, not the middle']] },
{ id: 'k-way-merge', n: 'K-way merge', lv: 1, t: 'O(N log k), N = all values, k = number of lists', s: 'O(k)', own: OWN.kway, uses: ['Heap'], ps: [21, 23, 373, 355], go: [21, 23, 378, 373, 355],
  ext: [[378, 'Kth Smallest Element in a Sorted Matrix', 'Medium', 'kth-smallest-element-in-a-sorted-matrix', 'the array form: each row is a sorted list']],
  one: 'A heap holds the front of each list. Take the smallest again and again.',
  key: 'The next smallest value must be the front of one of the lists. So the heap needs one value per list, never all of them.',
  when: 'Several sorted lists must become one, or you need the first few values of all of them.',
  idea: 'In a sorted list, nothing is smaller than its front. So the smallest value of all that are left is one of the k fronts, and the heap has it on top. After it is taken, only its own list has a new front, so one push makes the heap complete again.',
  why: 'Each of the N values goes into the heap once and comes out once. The heap holds at most one value per list, so a push or pop costs log k, not log N. The nodes are linked again, not copied.',
  steps: ['Put the first node of each list into a min heap. Leave out empty lists.', 'Pop the smallest and join it to the result.', 'Push the next node of the same list, if there is one.', 'Repeat until the heap is empty.'],
  more: [{ n: 'Sorted arrays', p: 'An array has no next link. So each entry in the heap also says where its value came from: the list and the index. Problems 373 and 378 need this form.', fn: 'mergeArrays', uses: ['Heap'], call: (f, d) => f(d.lists), code: [
    'function mergeArrays(lists) {',
    '  const heap = new Heap((a, b) => a.value - b.value), out = [];',
    '  lists.forEach((nums, list) => {',
    '    if (nums.length) heap.push({ value: nums[0], list, index: 0 });',
    '  });',
    '  while (heap.size) {',
    '    const { value, list, index } = heap.pop();',
    '    out.push(value);',
    '    const next = index + 1;',
    '    if (next < lists[list].length) {',
    '      heap.push({ value: lists[list][next], list, index: next });',
    '    }',
    '  }',
    '  return out;',
    '}'] },
  { n: 'Without a heap: merge in pairs', p: 'Each round merges the lists two by two, so after about log k rounds one is left: O(N log k) again. The usual second answer to problem 23, and JavaScript has no heap of its own.', fn: 'mergeInPairs', code: [
    'function mergeInPairs(lists) {',
    '  const merge = (a, b) => {',
    '    const dummy = { next: null };',
    '    let tail = dummy;',
    '    while (a && b) {',
    '      if (a.val <= b.val) { tail.next = a; a = a.next; }',
    '      else { tail.next = b; b = b.next; }',
    '      tail = tail.next;',
    '    }',
    '    tail.next = a || b;                // the rest is sorted already',
    '    return dummy.next;',
    '  };',
    '  while (lists.length > 1) {',
    '    const next = [];',
    '    for (let i = 0; i < lists.length; i += 2) {',
    '      next.push(merge(lists[i], lists[i + 1] || null));',
    '    }',
    '    lists = next;',
    '  }',
    '  return lists[0] || null;',
    '}'] }],
  bug: { swap: ['if (node) heap.push(node);', 'heap.push(node);'], in: { lists: [[], [5], [1, 3]] }, d: 'an empty list, the list 5 and the list 1, 3', gives: 'an error', right: '[1, 3, 5]' },
  trap: 'Pushing the front of an empty list. It is null, and the compare function throws when it reads null.val. Test each list first.',
  say: 'Comparing all fronts by hand costs k for each value. The heap makes it log k. It can also stop early when only the first few values are needed.',
  first: 'Can a list be empty? And do you need the whole result or only the first few values?',
  pw: { 21: 'two lists: two pointers are enough, no heap', 23: 'the plain algorithm. Marked Hard, but do it early', 373: 'the lists are not given: see them in the pairs', 355: 'the newest ten posts: stop early' },
  vs: [['merge-sort', 'splits one unsorted array first. Here the sorted lists are given'], ['binary-heap', 'the tool inside: here it holds only the fronts, never all values']] },
{ id: 'segment-tree', n: 'Segment tree', lv: 3, t: 'O(log n) for a question or a change, O(n) to build', s: 'O(n)', own: OWN.segment, ps: [307, 315], go: [307, 3479, 315],
  ext: [[3479, 'Fruits Into Baskets III', 'Medium', 'fruits-into-baskets-iii', 'a tree of maximums: walk down to the first big enough basket']],
  one: 'Each node knows the answer for one part of the array.',
  key: 'Any range is made of a few complete parts whose answers are stored. A change touches only the parts that contain its index.',
  when: 'You ask for the smallest, biggest or sum of ranges, and values change in between.',
  idea: 'A node keeps the smaller value of its two halves, so it is right when its children are. A change concerns only the nodes above one leaf, and they are repaired on the way up. A question joins complete parts: 0 to 2 is the part 0 to 1 and the leaf 2.',
  why: 'Building visits each of the about 2n nodes once. Each level halves the parts, so there are about log n levels. A change visits one node per level, a question at most four. The array t has room for 4n nodes.',
  steps: ['The root covers the whole array, each child one half.', 'Build: both halves first, then the smaller of their two values.', 'Change: go down to the leaf and write it. Repair the nodes on the way up.', 'Question: a part completely inside gives its value, a part outside gives ∞.', 'A part that is only partly inside asks its two children.'],
  more: [{ n: 'Short version without recursion', p: 'The leaves stand at n to 2n − 1, and the parent of i is i >> 1. l and r walk up, and take a node when its parent would reach outside the range.', fn: 'MinTree', code: [
    'class MinTree {',
    '  constructor(nums) {',
    '    const n = this.n = nums.length;',
    '    this.t = [...Array(n).fill(Infinity), ...nums];',
    '    for (let i = n - 1; i > 0; i--) this.pull(i);',
    '  }',
    '  pull(i) { this.t[i] = Math.min(this.t[2 * i], this.t[2 * i + 1]); }',
    '  update(i, value) {',
    '    i += this.n;',
    '    this.t[i] = value;',
    '    for (i >>= 1; i > 0; i >>= 1) this.pull(i);',
    '  }',
    '  query(l, r) {',
    '    let best = Infinity;',
    '    for (l += this.n, r += this.n + 1; l < r; l >>= 1, r >>= 1) {',
    '      if (l & 1) best = Math.min(best, this.t[l++]);',
    '      if (r & 1) best = Math.min(best, this.t[--r]);',
    '    }',
    '    return best;',
    '  }',
    '}'] }],
  bug: { swap: ['return Infinity;', 'return 0;'], in: { init: [[5, 2, 7, 4]], ops: [['query', 0, 2]] }, call: (C, d) => DSA.ops(C, d).pop(), d: 'the smallest of 5, 2, 7 in the array 5, 2, 7, 4', gives: '0', right: '2' },
  trap: 'Returning 0 for a part outside. In a tree of minimums, 0 beats every positive value. Return ∞ for a minimum and 0 for a sum.',
  say: 'It works for any operation that can join two halves, such as minimum or sum. For sums alone I would write a Fenwick tree, which is shorter.',
  first: 'Do the values change between the questions? If not, prefix sums are enough for sums, and no tree is needed.',
  pw: { 307: 'sums: + for Math.min in all three places, and 0 outside', 315: 'values can be negative: use their place in sorted order as index, then count' },
  vs: [['fenwick-tree', 'much shorter code, but made for sums'], ['prefix-sum', 'enough for sums when the values never change'], ['monotonic-queue', 'enough when a window of fixed size only moves to the right']] },
{ id: 'fenwick-tree', n: 'Fenwick tree (binary indexed tree)', lv: 3, t: 'O(log n) for a sum or a change, O(n) to build', s: 'O(n)', own: OWN.fenwick, ps: [307, 315],
  ext: [[1649, 'Create Sorted Array through Instructions', 'Hard', 'create-sorted-array-through-instructions', 'count smaller and bigger values while they arrive']],
  one: 'Running totals cut into blocks, so that one change touches few of them.',
  key: 'Slot i covers as many places as its lowest 1 bit. Take the bit away: the block before. Add it: the next longer block around it.',
  when: 'You need sums of ranges, and single values change in between.',
  idea: 'Slot i holds the sum of a block that ends at place i. The lowest 1 bit of i, call it b, is its length. The total of 7 places takes slots 7, 6 and 4: place 7, places 5 to 6, places 1 to 4. There is no gap, because the block before ends at i − b.',
  why: 'A total takes one 1 bit away in each step, and n has about log n bits. In a change the block length at least doubles each time, so it also takes about log n steps. Building looks at each slot once.',
  steps: ['Count places from 1: place = index + 1.', 'Build: from left to right, give each slot to slot i + b.', 'Change: add to slot i, then to i + b, the next longer block around it. Slots between start after i.', 'Total: add slot i, then go to i − b. Repeat down to 0.', 'The sum of a range is one total minus another.'],
  bug: { swap: ['let i = index + 1', 'let i = index'], in: { init: [[4, 2]], ops: [['add', 0, 5]] }, call: (C, d) => DSA.ops(C, d).pop() === null ? 'done' : '', d: 'add(0, 5)', gives: 'never ends', right: 'done' },
  trap: 'Starting a change at index 0. 0 has no 1 bit, so i & -i is 0, the index never grows, and the loop never ends.',
  say: 'It is a prefix sum that can change: about ten lines, and both calls are O(log n). For a minimum of any range I would take a segment tree.',
  first: 'Does a change add to the value or replace it? To replace it, I also keep the old values and add the difference.',
  more: [{ n: 'Replace a value (problem 307)', p: 'Keep the values too. To replace one, add only the difference. Paste this under the class above.', fn: 'NumArray',
    call: (C, d) => { globalThis.Fenwick = new Function(`${OWN.fenwick.code.join('\n')}\nreturn Fenwick;`)(); return DSA.ops(C, d); },
    brute: d => { const a = [...d.init[0]]; return d.ops.map(([m, x, y]) => { if (m === 'update') { a[x] = y; return null; } return a.slice(x, y + 1).reduce((p, q) => p + q, 0); }); },
    gen: () => { const n = 1 + rnd(8); return { init: [R(n, -5, 9)], ops: Array.from({ length: 6 }, () => { const l = rnd(n); return rnd(2) ? ['update', l, rnd(15) - 5] : ['sumRange', l, l + rnd(n - l)]; }) }; },
    tests: [[{ init: [[1, 3, 5]], ops: [['sumRange', 0, 2], ['update', 1, 2], ['sumRange', 0, 2]] }, [9, null, 8]], [{ init: [[7]], ops: [['update', 0, -1], ['sumRange', 0, 0]] }, [null, -1]], [{ init: [[2, 4]], ops: [['update', 0, 5], ['update', 0, 1], ['sumRange', 0, 1]] }, [null, null, 5]]], code: [
    'class NumArray {',
    '  constructor(nums) {',
    '    this.nums = [...nums];',
    '    this.sums = new Fenwick(nums);',
    '  }',
    '  update(index, val) {',
    '    this.sums.add(index, val - this.nums[index]);   // only the difference',
    '    this.nums[index] = val;',
    '  }',
    '  sumRange(left, right) {',
    '    return this.sums.range(left, right);',
    '  }',
    '}',
  ] }],
  pw: { 307: 'the plain algorithm; update replaces a value, so add the difference', 315: 'index = place in sorted order; go from right to left, ask for totals' },
  vs: [['segment-tree', 'longer, but also does minimum and maximum'], ['prefix-sum', 'O(1) for a question, but O(n) for a change']] },
]);

add('Graphs', [
{ id: 'dfs-flood', n: 'DFS and flood fill', lv: 1, t: 'O(V + E). On a grid: O(rows · columns)', s: 'O(V). On a grid: O(rows · columns)', own: OWN.flood, ps: [733, 200, 695, 547, 417],
  key: 'Mark a place when you arrive and visit all its new neighbours. One start then marks exactly one group.',
  pw: { 733: 'one walk only: colour one area', 200: 'count the starts, as in the code here', 695: 'each walk also returns how many cells it marked', 547: 'the same walk on a table of links, no grid', 417: 'turn it round: walk from the two coasts inland' },
  one: 'Start at one place and visit everything that is connected to it.',
  when: 'You count groups or islands, test if two places are connected, or fill an area. The shortest way is not asked.',
  idea: 'The walk goes only from neighbour to neighbour, so it never leaves the group. It tries every neighbour, so it misses no place of the group. One start marks one whole group. So the number of starts is the number of groups.',
  why: 'V is the number of places, E the number of links. Each place is marked once and looks at its links once. A cell has only four sides. In the worst case the marks and the open calls hold all places.',
  steps: ['Go through all places.', 'A place with no mark starts a new group: count it and visit it.', 'Visit: mark the place, then visit each neighbour that is new.', 'No new neighbour is left: go back to the call before.'],
  trap: 'No test for the mark. Two neighbours then call each other forever, and the call stack overflows.',
  bug: { swap: ["if (grid[r][c] !== '1' || seen[r][c]) return;   // water, or marked", "if (grid[r][c] !== '1') return;"], in: { grid: ['11'] }, d: 'a grid of two land cells side by side', gives: 'an error', right: '1' },
  say: 'Each cell is marked once, so it is O(rows · columns). Recursion is short to write. For a big grid I use my own stack, because calls can get too deep.',
  first: 'How big can the grid be? One island of about 90 × 90 cells can already be too deep for recursion.',
  more: [{ n: 'With your own stack', p: 'For big inputs. One island of about 90 × 90 cells can already overflow the call stack; the exact limit depends on the machine. Mark a cell when you push it, so no cell enters twice.', fn: 'countIslands', code: [
    'function countIslands(grid) {',
    '  const seen = grid.map(row => Array.from(row, () => false));',
    '  const stack = [];',
    '  const add = (r, c) => {                   // mark on push',
    "    if (!grid[r] || grid[r][c] !== '1' || seen[r][c]) return;",
    '    seen[r][c] = true;',
    '    stack.push([r, c]);',
    '  };',
    '  let count = 0;',
    '  for (let r = 0; r < grid.length; r++) {',
    '    for (let c = 0; c < grid[0].length; c++) {',
    "      if (grid[r][c] !== '1' || seen[r][c]) continue;",
    '      count++;',
    '      add(r, c);',
    '      while (stack.length) {',
    '        const [y, x] = stack.pop();',
    '        add(y + 1, x); add(y - 1, x); add(y, x + 1); add(y, x - 1);',
    '      }',
    '    }',
    '  }',
    '  return count;',
    '}',
  ] }, { n: 'On nodes and links', p: 'When you get a list of links and not a grid. First build the neighbour lists. The walk itself is two lines. A chain of some thousand nodes needs your own stack here too.', fn: 'countGroups', code: [
    'function countGroups(n, edges) {',
    '  const near = Array.from({ length: n }, () => []);',
    '  for (const [a, b] of edges) { near[a].push(b); near[b].push(a); }',
    '  const seen = Array(n).fill(false);',
    '  const visit = a => {',
    '    seen[a] = true;',
    '    for (const b of near[a]) if (!seen[b]) visit(b);',
    '  };',
    '  let count = 0;',
    '  for (let a = 0; a < n; a++) if (!seen[a]) { count++; visit(a); }',
    '  return count;',
    '}',
  ], call: (f, d) => f(d.n, d.edges), gen: OWN.bipartite.gen, tests: [[{ n: 1, edges: [] }, 1], [{ n: 4, edges: [[0, 1], [2, 3]] }, 2], [{ n: 3, edges: [[0, 1], [1, 2], [2, 0]] }, 1]],
    brute: d => { const g = Array.from({ length: d.n }, (_, i) => i); d.edges.forEach(([a, b]) => { const x = g[a], y = g[b]; g.forEach((v, i) => { if (v === y) g[i] = x; }); }); return new Set(g).size; } }],
  vs: [['bfs', 'visits the same places, but in order of distance'], ['union-find', 'better when links arrive one by one']] },
{ id: 'bfs', n: 'BFS (fewest steps)', lv: 1, t: 'O(V + E)', s: 'O(V + E)', own: OWN.bfs, ps: [1926, 994, 1091, 433, 127],
  key: 'The queue hands out near places before far ones, so the first time you reach a place is the shortest way to it.',
  pw: { 1926: 'one start on a grid, stop at the first exit', 994: 'several starts at once, and count the rounds', 1091: 'the same walk with eight directions', 433: 'no graph is given: a neighbour is one changed letter', 127: 'the same with words, and quick ways to find neighbours' },
  one: 'Spread out in rings: first all places one step away, then two steps.',
  when: 'You need the fewest steps, moves or changes, and every step costs the same.',
  idea: 'A place 2 steps away only adds places 3 steps away, and they go to the end of the queue. So near places always leave the queue before far ones. The first time you reach a place, no shorter way can come later.',
  why: 'V is the number of nodes, E the number of edges. Each node enters the queue once. Each edge is looked at twice, once from each end. The neighbour lists hold every edge twice, so they need O(V + E) memory.',
  steps: ['Give the start the number 0 and put it into the queue.', 'Take the node at the front of the queue.', 'Each neighbour without a number gets the number of this node + 1. This also marks it.', 'Put these neighbours at the end of the queue. Repeat until it is empty.'],
  trap: 'Taking the newest entry with pop(). Then it is a DFS, and a node can get its number over a long detour.',
  bug: { swap: ['  for (let head = 0; head < queue.length; head++) {\n    const a = queue[head];                  // the node that waits longest', '  while (queue.length) {\n    const a = queue.pop();'], in: { n: 5, edges: [[0, 1], [0, 2], [2, 3], [3, 4], [4, 1]], start: 0 }, d: 'a ring A–C–D–E–B–A with the start A (E is 2 steps away through B)', gives: '[0, 1, 1, 2, 3]', right: '[0, 1, 1, 2, 2]' },
  say: 'Every step costs the same, so BFS gives the shortest way. I read the queue with an index, because shift() can be slow on a long array.',
  first: 'Is there one start or several? Several starts all go into the queue at the beginning with 0 steps.',
  more: [{ n: 'On a grid, with several starts', p: 'S is a start, # is a wall. All starts enter the queue first. Mark a cell when you push it: marked later, a 10 × 10 grid gave 184,755 entries, not 100.', fn: 'stepsOnGrid', code: [
    'function stepsOnGrid(grid) {',
    '  const steps = grid.map(row => Array.from(row, () => -1));   // -1 = not reached',
    '  const queue = [];',
    '  grid.forEach((row, r) => Array.from(row).forEach((v, c) => {',
    "    if (v === 'S') { steps[r][c] = 0; queue.push([r, c]); }",
    '  }));',
    '  for (let head = 0; head < queue.length; head++) {',
    '    const [r, c] = queue[head];',
    '    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {',
    '      const y = r + dr, x = c + dc;',
    '      if (y < 0 || x < 0 || y >= grid.length || x >= grid[0].length) continue;',
    "      if (grid[y][x] === '#' || steps[y][x] !== -1) continue;",
    '      steps[y][x] = steps[r][c] + 1;          // mark on push',
    '      queue.push([y, x]);',
    '    }',
    '  }',
    '  return steps;',
    '}',
  ], call: (f, d) => f(d.grid), gen: () => { const cols = 1 + rnd(4); return { grid: Array.from({ length: 1 + rnd(4) }, () => letters(cols, 'S##.....')) }; },
    tests: [[{ grid: ['.'] }, [[-1]]], [{ grid: ['S.#.'] }, [[0, 1, -1, -1]]], [{ grid: ['S..', '.#.', '..S'] }, [[0, 1, 2], [1, -1, 1], [2, 1, 0]]]],
    brute: d => { const D = d.grid.map(r => Array.from(r, v => (v === 'S' ? 0 : 99))); for (let k = 0; k < 20; k++) D.forEach((r, i) => r.forEach((v, j) => { if (d.grid[i][j] !== '#') [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].forEach(([a, b]) => { if (D[a] && D[a][b] < 90) r[j] = Math.min(r[j], D[a][b] + 1); }); })); return D.map(r => r.map(v => (v > 90 ? -1 : v))); } }],
  vs: [['dijkstra', 'for steps with different costs'], ['dfs-flood', 'finds a way, but often not the shortest one']] },
{ id: 'cycle-directed', n: 'Cycle in a directed graph (three colours)', lv: 1, t: 'O(V + E)', s: 'O(V + E)', own: OWN.cycle, ps: [207, 210],
  key: 'An arrow back to a node on your own path closes a circle. An arrow to a done node is harmless.',
  pw: { 207: 'the answer is the opposite: true when there is no cycle', 210: '[a, b] means b before a. Arrow b→a, write done nodes down, then reverse' },
  ext: [[802, 'Find Eventual Safe States', 'Medium', 'find-eventual-safe-states', 'the done state itself: safe nodes are those that never reach a cycle'], [2360, 'Longest Cycle in a Graph', 'Hard', 'longest-cycle-in-a-graph', 'also store the place on the path, to get the length']],
  one: 'Walk with DFS. An arrow back to a node on your own path closes a cycle.',
  when: 'Things depend on each other, and you must find out whether they wait in a circle. Words: deadlock, circular import, impossible order.',
  idea: 'A node on the path leads to the node where you are now. So an arrow back to it closes a circle. A node that is done had all its ways checked, and none led to a cycle. So it is safe to skip it.',
  why: 'V is the number of nodes, E the number of arrows. Each node is visited once, because it is new only once. Each arrow is looked at once. The lists hold all arrows, and the path can hold all nodes.',
  steps: ['Give every node one of three states: new, on the path, or done. Books call them white, grey and black.', 'Arrive at a node: it is now on the path.', 'Look at each arrow. New: go there. On the path: it is a cycle. Done: skip it.', 'All arrows checked: the node is done.', 'Start again from every node that is still new.'],
  trap: 'Never setting a node to done. Then every visited node seems to be on the path, and two ways to one node look like a cycle.',
  bug: { swap: ['    state[a] = 2;                          // no cycle can be reached from a\n', ''], in: { n: 4, edges: [[0, 1], [0, 2], [1, 3], [2, 3]] }, d: 'A→B, A→C, B→D, C→D (two ways to D, no cycle)', gives: 'true', right: 'false' },
  say: 'I need three states: a done node is fine, a node on my path is a cycle. A chain of about 5,000 nodes can overflow the recursion, then I take Kahn.',
  first: 'Do the links have a direction? Without one, the link you came by would look like a cycle, and Union-Find is simpler.',
  vs: [['topological-sort', 'also finds a cycle, and gives an order of the tasks. It needs no recursion'], ['union-find', 'finds cycles only when the links have no direction'], ['fast-slow', 'enough when each node has only one next node, as in a linked list']] },
{ id: 'topological-sort', n: 'Topological sort (Kahn)', lv: 1, t: 'O(V + E)', s: 'O(V + E)', own: OWN.topo, ps: [207, 210, 310, 269],
  key: 'A task that waits for nothing can always come next. If tasks are left and none is free, they wait in a circle.',
  pw: { 207: 'only yes or no: do all tasks get into the queue?', 210: 'the order itself. [a, b] means b before a: turn each pair round', 310: 'the same peeling without directions: remove the leaves in rounds', 269: 'first find the arrows between letters, then sort' },
  one: 'Always take a task that waits for nothing.',
  when: 'Tasks depend on other tasks, and you need an order: courses, build steps, or the order of letters. An order exists only without a cycle.',
  idea: 'A task that waits for nothing can safely come next. Taking it may free others. If no task is free, each one left waits for another one left. Follow these waits, and you must come back to a task: a cycle.',
  why: 'V is the number of tasks, E the number of arrows. Each task enters the queue once, and each arrow lowers a count once. The lists hold every arrow, so the memory is O(V + E) too.',
  steps: ['Count for each task how many tasks must come before it. This count is called the in-degree.', 'Put all tasks with count 0 into a queue.', 'Take the next one. Lower the count of each task that waited for it.', 'A count that reaches 0 goes into the queue.', 'The queue is the order. Fewer tasks in it than in the input: there is a cycle.'],
  trap: 'No test of the length at the end. With a cycle, some tasks are missing, and the short order looks fine.',
  bug: { swap: ['return queue.length === n ? queue : [];   // fewer than n: a cycle', 'return queue;'], in: { n: 3, edges: [[0, 1], [1, 2], [2, 1]] }, d: 'A→B, B→C, C→B', gives: '[0]', right: '[]' },
  say: 'Kahn gives an order and finds a cycle in one pass. I read the queue with an index, because shift() can be slow on a long array.',
  first: 'Which way does a pair point: [a, b] as "a before b" or "a needs b"? And does any right order do?',
  more: [{ n: 'With DFS', p: 'Also common. A node is done after everything behind it, so the done list turned round is an order. An arrow back to the path (state 1) is a cycle. A chain of about 5,000 nodes can overflow the recursion.', fn: 'topoSortDfs', code: [
    'function topoSortDfs(n, edges) {',
    '  const next = Array.from({ length: n }, () => []);',
    '  for (const [a, b] of edges) next[a].push(b);',
    '  const state = Array(n).fill(0);           // 0 = new, 1 = on the path, 2 = done',
    '  const done = [];',
    '  const visit = a => {                      // false = a cycle was found',
    '    state[a] = 1;',
    '    for (const b of next[a]) {',
    '      if (state[b] === 1) return false;',
    '      if (state[b] === 0 && !visit(b)) return false;',
    '    }',
    '    state[a] = 2;',
    '    done.push(a);                           // everything behind a is in the list',
    '    return true;',
    '  };',
    '  for (let a = 0; a < n; a++) if (state[a] === 0 && !visit(a)) return [];',
    '  return done.reverse();',
    '}',
  ] }],
  vs: [['cycle-directed', 'enough when only yes or no is asked'], ['bfs', 'also uses a queue, but a node goes in at first sight, not when nothing is missing']] },
{ id: 'bipartite', n: 'Bipartite check (two colours)', lv: 2, t: 'O(V + E)', s: 'O(V + E)', own: OWN.bipartite, ps: [785],
  key: 'After the first colour, every other colour is forced. So one clash proves that two groups are impossible.',
  pw: { 785: 'the check itself, without the first two lines: neighbour lists are given' },
  ext: [[886, 'Possible Bipartition', 'Medium', 'possible-bipartition', 'find the graph in the story, people start at 1, then the same check'], [1042, 'Flower Planting With No Adjacent', 'Medium', 'flower-planting-with-no-adjacent', 'the opposite case: three neighbours at most, so one of four colours is free'], [2493, 'Divide Nodes Into the Maximum Number of Groups', 'Hard', 'divide-nodes-into-the-maximum-number-of-groups', 'two parts: this check, then BFS from every node. Do the BFS page first']],
  one: 'Give neighbours the other colour. A clash means that two groups are not possible.',
  when: 'You must split things into two groups, and some pairs may not be together. Words: two teams, enemies, two colours.',
  idea: 'After the first colour, all other colours in that piece are forced: B must differ from A, C from B, and so on. So a clash cannot be repaired by a better choice. Starting with the other colour only swaps all colours.',
  why: 'V is the number of nodes, E the number of edges. Each node gets a colour once and enters the queue once. Each edge is looked at from both ends. The neighbour lists hold every edge twice.',
  steps: ['Take a node without a colour and give it colour 0.', 'Take the next node from the queue and look at its neighbours.', 'A neighbour has the same colour: a clash, the answer is no.', 'A neighbour has no colour: give it the other one and put it into the queue.', 'Start again for each piece that has no colour yet.'],
  trap: 'Starting only at node 0. The graph may have several pieces, and a triangle in another piece is never seen.',
  bug: { swap: ['s < n;', 's < 1;'], in: { n: 4, edges: [[1, 2], [2, 3], [3, 1]] }, d: 'node A alone and a triangle B, C, D', gives: 'true', right: 'false' },
  say: 'The first colour is free and all others are forced, so one pass is enough. It fails exactly when a cycle has an odd number of nodes.',
  first: 'Do I get a list of edges, or ready neighbour lists? With ready lists the first two lines fall away.',
  vs: [['bfs', 'the same walk, but it counts steps. Even and odd steps are the two colours'], ['union-find', 'can do it too: join all neighbours of a node. The node itself must stay outside']] },
{ id: 'union-find', n: 'Union-Find (disjoint set)', lv: 1, t: 'almost O(1) per call on average, O(log n) for a single one', s: 'O(n)', own: OWN.union, ps: [547, 323, 684, 721],
  key: 'Two things are in one group exactly when they have the same leader. To join two groups, join their leaders.',
  pw: { 547: 'join every linked pair, then count the leaders', 323: 'start with n groups, minus one for each true union', 684: 'the first false closes the cycle. Nodes start at 1: use DSU(n + 1)', 721: 'join accounts that share an email, then collect by leader' },
  one: 'Each group has one leader. Joining two groups means one leader follows the other.',
  when: 'Links arrive one by one, links are never removed, and you ask whether two things are in one group.',
  idea: 'Each member points towards its leader, so all members of a group find the same one. When one leader points to the other, all members of its group move with it. So two things are in one group exactly when their leaders are equal.',
  why: 'The smaller group goes under the bigger one. A path gets longer only when the group at least doubles, so it has at most log n steps. find also shortens paths, so later calls are almost direct. Memory: two numbers per node.',
  steps: ['Everybody starts as their own leader, with size 1.', 'Find: follow the parents up to the leader, and let the nodes on the way point straight to it.', 'Union: find both leaders. If they are equal, the link would close a cycle.', 'If they differ, the leader of the smaller group follows the other one. Add the sizes.'],
  trap: 'Joining the two nodes, not their leaders. A node then leaves its old leader, and the old group is cut in two.',
  bug: { swap: ['    a = this.find(a);\n    b = this.find(b);\n', ''], in: { n: 4, ops: [['union', 0, 1], ['union', 2, 3], ['union', 1, 3], ['same', 1, 2]] }, d: 'union(0, 1), union(2, 3), union(1, 3), then same(1, 2)', gives: '[true, true, true, false]', right: '[true, true, true, true]' },
  say: 'I shorten paths and join by size, so a call is almost constant. The number of groups is n minus the unions that returned true.',
  first: 'Can links be removed later? Union-Find cannot split a group. Then I would go through the links backwards or use DFS.',
  vs: [['dfs-flood', 'simpler when all links are known from the start'], ['cycle-directed', 'for cycles when the links have a direction'], ['kruskal', 'uses Union-Find inside to build the cheapest tree']] },
{ id: 'dijkstra', n: 'Dijkstra', lv: 1, t: 'O((V + E) log V)', s: 'O(V + E)', own: OWN.dijkstra, uses: ['Heap'], ps: [743, 1631, 778],
  key: 'The cheapest open node is final: every other way is as expensive already, and no step can make it cheaper.',
  pw: { 743: 'nodes start at 1: subtract 1. The largest cost, or −1 for ∞', 1631: 'the cost of a way is its biggest step, not the sum', 778: 'on a grid: the cost of a way is its highest cell' },
  ext: [[1514, 'Path with Maximum Probability', 'Medium', 'path-with-maximum-probability', 'links go both ways; multiply, and take the largest first']],
  go: [743, 1514, 1631, 778],
  one: 'Always finish the cheapest open node. Its cost is final.',
  when: 'You need the cheapest, shortest or fastest way from one start. The costs differ, and none is negative.',
  idea: 'Say B with cost 5 is the cheapest open node. Any other way to B must first pass another open node, which costs 5 or more already. No step has a negative cost, so the detour cannot get below 5. So 5 is final.',
  why: 'V nodes, E edges. Each edge pushes at most one entry, so the heap holds about E. E is below V², so log E is at most 2 · log V. A push or pop costs O(log V). The neighbour lists hold all edges.',
  steps: ['Give the start cost 0 and put it into a min heap. All others cost ∞.', 'Pop the cheapest entry. Skip it if a cheaper way to this node is known already.', 'For each neighbour, add the cost of the edge.', 'Cheaper than before: write it down and push the neighbour.'],
  trap: 'Keeping the first cost a node gets, as in BFS. A longer way with cheaper steps can still come before the node is popped.',
  bug: { swap: ['if (cost + w < dist[b]) {', 'if (dist[b] === Infinity) {'], in: { n: 3, edges: [[0, 1, 5], [0, 2, 1], [2, 1, 1]], start: 0 }, d: 'A→B 5, A→C 1, C→B 1, start A', gives: '[0, 5, 1]', right: '[0, 2, 1]' },
  say: 'The costs differ and none is negative, so I take Dijkstra. JavaScript has no heap, so I would ask if I may assume one.',
  first: 'Can a cost be negative? Then Dijkstra is wrong and I need Bellman–Ford. Do all steps cost the same? Then BFS is enough.',
  more: [{ n: 'Give back the way itself', p: 'Remember from where each node got its best cost. At the end, walk back from the goal to the start and reverse. Stop as soon as the goal is popped.', uses: ['Heap'], fn: 'cheapestPath', code: [
    'function cheapestPath(n, edges, start, goal) {',
    '  const next = Array.from({ length: n }, () => []);',
    '  for (const [a, b, w] of edges) next[a].push([b, w]);',
    '  const dist = Array(n).fill(Infinity), from = Array(n).fill(-1);',
    '  dist[start] = 0;',
    '  const heap = new Heap((x, y) => x[0] - y[0]);',
    '  heap.push([0, start]);',
    '  while (heap.size) {',
    '    const [cost, a] = heap.pop();',
    '    if (a === goal) break;                  // its cost is final',
    '    if (cost > dist[a]) continue;',
    '    for (const [b, w] of next[a]) {',
    '      if (cost + w >= dist[b]) continue;',
    '      dist[b] = cost + w;',
    '      from[b] = a;                          // the best way to b comes from a',
    '      heap.push([dist[b], b]);',
    '    }',
    '  }',
    '  if (dist[goal] === Infinity) return [];',
    '  const path = [];',
    '  for (let a = goal; a !== -1; a = from[a]) path.push(a);',
    '  return path.reverse();',
    '}',
  ], call: (f, d) => f(d.n, d.edges, d.start, d.goal), gen: cheapWay.gen, tests: cheapWay.tests, same: cheapWay.same, brute: cheapWay.brute }],
  vs: [['bfs', 'enough when every step costs the same'], ['bellman-ford', 'also works with negative costs, but slower'], ['prim', 'looks alike, but compares single edges and builds the cheapest tree']] },
{ id: 'bellman-ford', n: 'Bellman–Ford', lv: 2, t: 'O(V · E), O(V + E) at best', s: 'O(V)', own: OWN.bellman, ps: [743, 787],
  key: 'Each round makes ways with one more edge right. V − 1 rounds are enough, unless a circle costs less than 0.',
  pw: { 743: 'the plain rounds. Nodes start at 1, so subtract 1 first', 787: 'second version with k + 1 rounds, because k counts stops. ∞ becomes −1' },
  ext: [[1514, 'Path with Maximum Probability', 'Medium', 'path-with-maximum-probability', 'use each link in both directions, multiply, keep the larger value']],
  go: [743, 1514, 787],
  one: 'Try every edge again and again: V − 1 rounds are enough.',
  when: 'You need the cheapest way from one start, and costs can be negative or the number of steps is limited.',
  idea: 'Take the way A→C→B→D. Round 1 uses its first arrow at the latest, round 2 the second, round 3 the third. Without a circle, a way has at most V − 1 edges, so V − 1 rounds are enough. If one more round still improves something, a circle must cost less than 0.',
  why: 'V is the number of nodes, E the number of edges. Each round looks at all edges, and there are at most V − 1 rounds. It stops early when a round changes nothing. Only one cost per node is stored.',
  steps: ['Give the start cost 0 and all others ∞.', 'Go through all edges. If a way becomes cheaper, write it down.', 'Do this V − 1 times, or stop when a round changes nothing.', 'Check all edges once more. If one still improves something, there is a negative cycle: a circle with a sum below 0.'],
  trap: 'Leaving out the last check. With a negative cycle the costs could fall forever, but the code returns numbers that look fine.',
  bug: { swap: ['    if (dist[a] + w < dist[b]) return null;    // a cycle that gets cheaper forever\n', ''], in: { n: 3, edges: [[0, 1, 4], [1, 2, 1], [2, 1, -3]], start: 0 }, d: 'A→B 4, B→C 1, C→B −3, start A', gives: '[0, 0, 3]', right: 'null' },
  say: 'It is slower than Dijkstra, so I take it only for negative costs, or when at most k edges are allowed.',
  first: 'Can there be a negative cycle that the start reaches? If yes, what should I return then?',
  more: [{ n: 'With at most k edges', p: 'For a limited number of steps. Each round reads the old row and writes into a copy. Without the copy, one round could use two edges in a row.', fn: 'cheapestWithin', code: [
    'function cheapestWithin(n, edges, start, k) {',
    '  let dist = Array(n).fill(Infinity);         // costs with 0 edges',
    '  dist[start] = 0;',
    '  for (let round = 1; round <= k; round++) {',
    '    const next = dist.slice();                // costs with one more edge',
    '    for (const [a, b, w] of edges) {',
    '      next[b] = Math.min(next[b], dist[a] + w);   // read old, write new',
    '    }',
    '    dist = next;',
    '  }',
    '  return dist;',
    '}',
  ], call: (f, d) => f(d.n, d.edges, d.start, d.k).map(show8), gen: () => Object.assign(OWN.bellman.gen(), { k: rnd(4) }),
    tests: [[{ n: 1, edges: [], start: 0, k: 0 }, [0]], [{ n: 3, edges: [[0, 1, 1], [1, 2, 1], [0, 2, 5]], start: 0, k: 1 }, [0, 1, 5]], [{ n: 3, edges: [[0, 1, 1], [1, 2, 1], [0, 2, 5]], start: 0, k: 2 }, [0, 1, 2]]],
    brute: d => { const best = Array(d.n).fill(Infinity), go = (a, sum, left) => { best[a] = Math.min(best[a], sum); if (left) d.edges.forEach(([x, b, w]) => { if (x === a) go(b, sum + w, left - 1); }); }; go(d.start, 0, d.k); return best.map(show8); } }],
  vs: [['dijkstra', 'faster, but only without negative costs'], ['floyd-warshall', 'also allows negative costs, and gives all pairs']] },
{ id: 'floyd-warshall', n: 'Floyd–Warshall', lv: 2, t: 'O(V³)', s: 'O(V²)', own: OWN.floyd, ps: [1334, 399],
  key: 'Allow one more node k as a stop. The best way avoids k or goes i to k to j, and both parts are known.',
  pw: { 1334: 'roads go both ways: enter each twice, then count near cities', 399: 'the same loops: multiply in place of adding. Unknown letter or no way: −1' },
  ext: [[1462, 'Course Schedule IV', 'Medium', 'course-schedule-iv', 'only yes or no: can i reach j through k?'], [2976, 'Minimum Cost to Convert String I', 'Medium', 'minimum-cost-to-convert-string-i', 'the 26 letters are the nodes, and one arrow can come twice']],
  go: [1462, 1334, 2976, 399],
  one: 'Allow one more node as a stop, and improve every pair.',
  when: 'You need the cheapest way between all pairs, and there are at most a few hundred nodes. Negative costs are allowed, negative cycles are not.',
  idea: 'Say the table is right for all ways that stop only at A. Now B is allowed too. The best way from i to j either avoids B, or goes from i to B and then from B to j. Both parts stop only at A, so the table has them already.',
  why: 'V is the number of nodes. Three loops of V are inside each other, and the work inside is one sum and one comparison. The table holds one cost for each of the V² pairs.',
  steps: ['Fill a table with the direct costs, 0 on the diagonal and ∞ elsewhere. Two arrows for one pair: keep the cheaper.', 'Take each node k as a new stop.', 'For each pair i and j, add the cost from i to k and from k to j.', 'If this is cheaper, write it into the table.', 'A value below 0 on the diagonal at the end means: a negative cycle.'],
  trap: 'The loop over the stop k is not the outermost one. Then a pair is closed before its best stops are ready.',
  bug: { swap: ['for (let k = 0; k < n; k++) {               // k may now be a stop\n    for (let i = 0; i < n; i++) {\n      for (let j = 0; j < n; j++) {', 'for (let i = 0; i < n; i++) {\n    for (let j = 0; j < n; j++) {\n      for (let k = 0; k < n; k++) {'], in: { n: 4, edges: [[0, 3, 1], [3, 2, 1], [2, 1, 1]] }, d: 'the way from A to B with A→D 1, D→C 1, C→B 1', call: (f, d) => String(show8(f(d.n, d.edges)[0][1])), gives: '∞', right: '3' },
  say: 'For 400 nodes this is 64 million short steps, which is fine. For a big graph with few edges I would run Dijkstra from each node.',
  first: 'How many nodes are there? Above a few hundred, V³ is too slow. And do you need the ways, or only the costs?',
  more: [{ n: 'Give back the way itself', p: 'Also store the first step for each pair. When the way through k is cheaper, the first step from i to j becomes the first step from i to k. Then follow the steps.', fn: 'cheapestWay', code: [
    'function cheapestWay(n, edges, start, goal) {',
    '  const dist = Array.from({ length: n }, () => Array(n).fill(Infinity));',
    '  const step = Array.from({ length: n }, () => Array(n).fill(-1));',
    '  for (let i = 0; i < n; i++) dist[i][i] = 0;',
    '  for (const [a, b, w] of edges) {',
    '    if (w < dist[a][b]) { dist[a][b] = w; step[a][b] = b; }',
    '  }',
    '  for (let k = 0; k < n; k++) {',
    '    for (let i = 0; i < n; i++) {',
    '      for (let j = 0; j < n; j++) {',
    '        if (dist[i][k] + dist[k][j] >= dist[i][j]) continue;',
    '        dist[i][j] = dist[i][k] + dist[k][j];',
    '        step[i][j] = step[i][k];       // go towards k first',
    '      }',
    '    }',
    '  }',
    '  if (dist[start][goal] === Infinity) return [];',
    '  const path = [start];',
    '  for (let a = start; a !== goal;) { a = step[a][goal]; path.push(a); }',
    '  return path;',
    '}',
  ], call: (f, d) => f(d.n, d.edges, d.start, d.goal), gen: cheapWay.gen, tests: cheapWay.tests, same: cheapWay.same, brute: cheapWay.brute }],
  vs: [['dijkstra', 'one start only, but much faster on big graphs with few edges'], ['bellman-ford', 'one start only, also with negative costs']] },
{ id: 'prim', n: 'Prim (cheapest tree)', lv: 2, t: 'O((V + E) log V)', s: 'O(V + E)', own: OWN.prim, uses: ['Heap'], ps: [1584, 778],
  key: 'Something must join the tree with the rest, and the cheapest edge that does it is never a mistake.',
  pw: { 1584: 'every pair has an edge: use the version for points', 778: 'add the lowest cell, stop at the last corner; answer: highest cell taken' },
  ext: [[1168, 'Optimize Water Distribution in a Village', 'Hard', 'optimize-water-distribution-in-a-village', 'add one node for the wells, then grow the tree. Needs a paid account']],
  one: 'Grow one tree. Always add the node that is cheapest to reach from it.',
  when: 'All places must be connected for the lowest total cost. The links have no direction. Words: cables, roads, minimum spanning tree.',
  idea: 'Take the cheapest edge between the tree and the rest. Say a best solution does not use it. Add it: now there is a circle, and it crosses to the rest a second time. That edge costs at least as much. Take it out: all stays connected, and the total is not higher.',
  why: 'V is the number of nodes, E the number of edges. Each edge is pushed at most once, and each push and pop costs O(log V). The neighbour lists and the heap hold the edges.',
  steps: ['Start with node 0. It costs nothing.', 'Pop the cheapest edge. Skip it if its node is in the tree already.', 'Otherwise add the node and the cost.', 'Push all edges from this node to nodes outside. Repeat until all nodes are in.'],
  trap: 'Pushing the whole way from the start, as in Dijkstra. Only the single edge counts, the rest of the tree is paid already.',
  bug: { swap: ['heap.push([cost, b])', 'heap.push([w + cost, b])'], in: { n: 3, edges: [[0, 1, 2], [1, 2, 3]] }, d: 'A–B 2 and B–C 3', gives: '7', right: '5' },
  say: 'With a heap it is O(E log V). If every pair has an edge, as with points on a map, I search the minimum with a loop: O(V²).',
  first: 'Do I get a list of edges, or points where every pair can be joined? For points the plain loop is better than a heap.',
  more: [{ n: 'For points, without a heap: O(V²)', p: 'When every pair can be joined. cost[i] is the cheapest edge from the tree to point i. A heap would hold about V² edges here, so the loop is faster and shorter.', fn: 'joinPoints', code: [
    'function joinPoints(points) {',
    '  const n = points.length, cost = Array(n).fill(Infinity);',
    '  const inTree = Array(n).fill(false);',
    '  cost[0] = 0;',
    '  let total = 0;',
    '  for (let round = 0; round < n; round++) {',
    '    let a = -1;                       // the cheapest point outside the tree',
    '    for (let i = 0; i < n; i++) {',
    '      if (!inTree[i] && (a === -1 || cost[i] < cost[a])) a = i;',
    '    }',
    '    inTree[a] = true;',
    '    total += cost[a];',
    '    for (let i = 0; i < n; i++) {     // is it nearer to the new point?',
    '      const [x, y] = points[a], [u, v] = points[i];',
    '      const d = Math.abs(x - u) + Math.abs(y - v);',
    '      if (!inTree[i] && d < cost[i]) cost[i] = d;',
    '    }',
    '  }',
    '  return total;',
    '}',
  ], call: (f, d) => f(d.points), gen: () => ({ points: Array.from({ length: 1 + rnd(5) }, () => [rnd(9), rnd(9)]) }),
    tests: [[{ points: [[1, 1]] }, 0], [{ points: [[0, 0], [2, 3]] }, 5], [{ points: [[0, 0], [5, 0], [1, 0]] }, 5]],
    brute: d => { const p = d.points, edges = []; p.forEach((a, i) => p.forEach((b, j) => { if (i < j) edges.push([i, j, Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])]); })); return OWN.kruskal.brute({ n: p.length, edges }); } }],
  vs: [['kruskal', 'sorts all edges first. Easier to write when you get a list of edges'], ['dijkstra', 'cheapest ways from one start, not the cheapest tree']] },
{ id: 'kruskal', n: 'Kruskal (cheapest tree)', lv: 2, t: 'O(V + E log E)', s: 'O(V + E)', own: OWN.kruskal, uses: ['DSU'], ps: [684, 1584],
  key: 'Go from cheap to expensive. The cheapest edge between two groups is never a mistake; an edge inside one group closes a cycle.',
  pw: { 684: 'only the cycle test, without costs. Nodes start at 1', 1584: 'first make an edge for every pair of points' },
  ext: [[1135, 'Connecting Cities With Minimum Cost', 'Medium', 'connecting-cities-with-minimum-cost', 'the same code. Cities start at 1: subtract 1. Needs a paid account'], [1489, 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', 'Hard', 'find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree', 'run it again without an edge, or with it first']],
  go: [684, 1135, 1584, 1489],
  one: 'Take the cheapest edge that does not close a cycle.',
  when: 'All places must be connected for the lowest total cost, and you get a list of edges without a direction. Words: minimum spanning tree.',
  idea: 'Take the cheapest edge between two groups. Say a best solution does not use it. Add it: now there is a circle, and it leaves the first group a second time. That edge costs at least as much. Take it out: all stays connected, and the total is not higher.',
  why: 'V is the number of nodes, E the number of edges. Sorting costs O(E log E), and that is the biggest part. Union-Find then checks each edge in almost constant time. The sorted copy and the groups need the memory.',
  steps: ['Sort the edges by cost.', 'Take the next edge.', 'Both ends in one group: skip it.', 'Otherwise take it and join the groups. Stop after V − 1 edges.', 'Fewer than V − 1 edges at the end: the graph is not connected.'],
  trap: 'Marking visited nodes in place of joining groups. Two parts can both be visited and still need the edge between them.',
  bug: { swap: ["const groups = new DSU(n);                 // Union-Find: who is connected?\n  let total = 0, used = 0;\n  for (const [a, b, w] of sorted) {\n    if (!groups.union(a, b)) continue;       // same group: this edge makes a cycle", "const seen = new Set();\n  let total = 0, used = 0;\n  for (const [a, b, w] of sorted) {\n    if (seen.has(a) && seen.has(b)) continue;\n    seen.add(a).add(b);"], in: { n: 4, edges: [[0, 1, 1], [2, 3, 1], [1, 2, 5]] }, d: 'A–B 1, C–D 1 and B–C 5', gives: '-1', right: '7' },
  say: 'I sort the edges and use Union-Find, also called DSU, for the cycle check. I write this small class too: find, and a union that returns false inside one group.',
  first: 'Can the graph be in several pieces, and what should I return then? Do the nodes start at 0 or at 1?',
  vs: [['prim', 'grows one tree from a start. Better when there are very many edges'], ['union-find', 'the helper inside it: it only knows the groups, not the costs']] },
{ id: 'bridges', n: 'Tarjan’s bridges', lv: 3, t: 'O(V + E)', s: 'O(V + E)', own: OWN.bridges, ps: [261, 1192],
  key: 'An edge is a bridge when the part behind it cannot reach the node before the edge, or an older one, another way.',
  pw: { 261: 'warm-up: DFS that skips only the edge it came by', 1192: 'the code of this page. One piece, no double links' },
  ext: [[1568, 'Minimum Number of Days to Disconnect Island', 'Hard', 'minimum-number-of-days-to-disconnect-island', 'the second version here: is there one cell that cuts the land?']],
  one: 'An edge is a bridge if nothing behind it can come back another way.',
  when: 'You look for links whose loss cuts a network in two. The links have no direction. Words: critical connection, single point of failure.',
  idea: 'Number the nodes in visiting order. low is the smallest number a part can reach without the edge you came by. Stand at the node with number 1 and look behind one edge. low is 1 or less: that part has another way back. low is 2 or more: this edge is its only way, so it is a bridge.',
  why: 'V is the number of nodes, E the number of links. One DFS visits each node once and looks at each link from both ends. The neighbour lists need O(V + E) memory, the numbers and the call stack O(V).',
  steps: ['Walk with DFS and give each node the next number. Its low starts with the same number.', 'Skip the edge you came by.', 'A neighbour with a number already: low may go down to that number.', 'A new neighbour: visit it, then take over its low if it is smaller.', 'low of the neighbour is bigger than your own number: the edge to it is a bridge.'],
  trap: 'Not skipping the edge you came by: no edge looks like a bridge. Skipping the whole parent node is wrong too: a second link to it is a way back.',
  bug: { swap: ['      if (id === from) continue;        // skip this edge only, not the node\n', ''], in: { n: 2, edges: [[0, 1]] }, d: 'one link A–B', gives: '[]', right: '[[0, 1]]' },
  say: 'Removing each edge and testing again costs O(E · (V + E)). Tarjan needs one DFS. A chain of about 5,000 nodes can overflow the recursion, then I use my own stack.',
  first: 'Can two nodes have two links between them, and can the network have several pieces? This code allows both.',
  more: [{ n: 'Cut nodes (articulation points)', p: 'The same numbers, but for a node whose loss cuts the graph. Now low may equal num: the part comes back only to this node. The start is a cut when two or more parts hang on it.', fn: 'cutNodes', code: [
    'function cutNodes(n, edges) {',
    '  const near = Array.from({ length: n }, () => []);',
    '  for (const [a, b] of edges) { near[a].push(b); near[b].push(a); }',
    '  const num = Array(n).fill(-1), low = Array(n).fill(-1), cuts = [];',
    '  let count = 0;',
    '  const visit = (a, isStart) => {',
    '    num[a] = low[a] = count++;',
    '    let parts = 0;                       // parts that hang on a',
    '    for (const b of near[a]) {',
    '      if (num[b] !== -1) { low[a] = Math.min(low[a], num[b]); continue; }',
    '      visit(b, false);',
    '      low[a] = Math.min(low[a], low[b]);',
    '      if (low[b] >= num[a]) parts++;     // b gets no further than a',
    '    }',
    '    if (parts > (isStart ? 1 : 0)) cuts.push(a);',
    '  };',
    '  for (let a = 0; a < n; a++) if (num[a] === -1) visit(a, true);',
    '  return cuts;',
    '}',
  ], tests: [[{ n: 1, edges: [] }, []], [{ n: 3, edges: [[0, 1], [1, 2]] }, [1]], [{ n: 3, edges: [[0, 1], [0, 2]] }, [0]], [{ n: 5, edges: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4]] }, [2, 3]]],
    // Slow and independent: take each node away and count the pieces.
    brute: d => { const pieces = skip => { const g = Array.from({ length: d.n }, (_, i) => i); d.edges.forEach(([a, b]) => { if (a === skip || b === skip) return; const x = g[a], y = g[b]; g.forEach((v, i) => { if (v === y) g[i] = x; }); }); return new Set(g.filter((_, i) => i !== skip)).size; }, all = pieces(-1); return Array.from({ length: d.n }, (_, i) => i).filter(i => pieces(i) > all); } }],
  vs: [['scc', 'for arrows with a direction: which nodes reach each other both ways'], ['union-find', 'tells if two nodes are connected, not which link they depend on']] },
{ id: 'scc', n: 'Strongly connected components (Kosaraju)', lv: 3, t: 'O(V + E)', s: 'O(V + E)', own: OWN.scc, ps: [207],
  key: 'The node done last is in a group nobody leads into. So a walk against the arrows from there stays inside the group.',
  pw: { 207: 'a cycle test is enough; for training, check that every group has one node' },
  ext: [[1683, 'Planets and Kingdoms', '', 'https://cses.fi/problemset/task/1683', 'the algorithm itself: give each node the number of its group'], [2360, 'Longest Cycle in a Graph', 'Hard', 'longest-cycle-in-a-graph', 'a simple walk is enough; for training, find the biggest group'], [3383, 'Minimum Runes to Add to Cast Spell', 'Hard', 'minimum-runes-to-add-to-cast-spell', 'the real use: count dark groups nobody leads into. Needs a paid account']],
  one: 'Two DFS rounds, one along the arrows and one against them, find the groups that reach each other.',
  when: 'The arrows have a direction, and you need the groups in which every node reaches every other. Words: circular imports, mutual reach.',
  idea: 'Say an arrow leads from group X into group Y. Y cannot lead back, or both would be one. Start in X: its first node waits for all of Y. Start in Y: X comes later. So the node done last is in a group nobody leads into. Against the arrows you cannot leave it. Remove it, repeat.',
  why: 'V is the number of nodes, E the number of arrows. Each of the two rounds visits every node once and looks at every arrow once. Both lists of arrows, forwards and backwards, are stored: O(V + E).',
  steps: ['Walk along the arrows with DFS. Write a node down when all its ways are done.', 'Take the written nodes from the last to the first.', 'No group yet? Walk from it against the arrows. All new nodes are one group.', 'Go on until every node has a group.'],
  trap: 'Writing a node down when you arrive, not when it is done. The last one written may then lie in a group others lead into.',
  bug: { swap: ['    for (const b of next[a]) if (!seen.has(b)) walk(b, next, seen, list);\n    list.push(a);                                     // all ways from a are done', '    list.push(a);\n    for (const b of next[a]) if (!seen.has(b)) walk(b, next, seen, list);'], in: { n: 3, edges: [[0, 1], [0, 2], [1, 0]] }, d: 'A→B, A→C, B→A (C leads nowhere)', gives: '[[2, 0, 1]]', right: '[[1, 0], [2]]' },
  say: 'One DFS along the arrows, one against them. Tarjan needs only one, but Kosaraju is easier to explain. A chain of about 5,000 nodes can overflow the recursion.',
  first: 'Do you need the groups, or only a yes or no for a cycle? For a cycle, one DFS with three states is enough.',
  vs: [['cycle-directed', 'only says if a cycle exists. A group of two or more nodes always holds one'], ['bridges', 'for links without a direction: which one holds two parts together'], ['union-find', 'joins nodes too, but it knows no direction']] },
{ id: 'euler-path', n: 'Eulerian path (Hierholzer)', lv: 3, t: 'O(V + E)', s: 'O(V + E)', own: OWN.euler, ps: [332],
  key: 'Walk until you are stuck, and write nodes down only then. Going back, each round trip lands in its right place.',
  pw: { 332: 'begin here, with the short version: start given, smallest order asked' },
  ext: [[2097, 'Valid Arrangement of Pairs', 'Hard', 'valid-arrangement-of-pairs', 'numbers are huge: keep lists and counts in a Map, then the same walk'], [753, 'Cracking the Safe', 'Hard', 'cracking-the-safe', 'build the graph yourself: each code is one arrow']],
  one: 'Use every edge once: walk until stuck, and write the way backwards.',
  when: 'Every ticket, road or edge must be used exactly once. Words: itinerary, chain of pairs, draw without lifting the pen.',
  idea: 'Every visit uses one arrow in and one out. So only the start has one more out, and only the end one more in. The first time you are stuck, you are at the end. Arrows left over form round trips. Going back, you walk each round trip first, then write the node where it starts.',
  why: 'V is the number of nodes, E the number of arrows. Each arrow is pushed once and popped once. The lists, the stack and the path hold at most about E entries.',
  steps: ['Count arrows out minus arrows in. One node may have 1 and one −1, all others 0. Otherwise no path exists.', 'Start at the node with 1. If there is none, start at any arrow: a round trip.', 'Go along unused arrows as long as you can.', 'Stuck: write this node down and go back one. Go on from there if arrows are left.', 'Reverse the list. Fewer than E + 1 nodes: the graph has two pieces.'],
  trap: 'Starting at any node. Only the node with one more arrow out can be the start, unless the way is a round trip.',
  bug: { swap: ['extra.indexOf(1); ', 'edges[0][0]; '], in: { n: 3, edges: [[1, 2], [0, 1]] }, d: 'B→C and A→B', gives: 'null', right: '[0, 1, 2]' },
  say: 'All edges once is an Euler path: linear time. All nodes once is a different, very hard problem. Without directions, zero or two nodes may have an odd number of links.',
  first: 'Do the links have a direction? Is a path promised? If several paths are possible, which one is wanted?',
  more: [{ n: 'Short version: names, smallest order', p: 'When a path is promised, the start is known, and the first path in the alphabet is asked. Sorting makes it O(E log E). Some thousand tickets can overflow the recursion.', fn: 'itinerary', code: [
    'function itinerary(tickets, start) {',
    '  const next = new Map();',
    '  for (const [from, to] of tickets) {',
    '    if (!next.has(from)) next.set(from, []);',
    '    next.get(from).push(to);',
    '  }',
    '  for (const list of next.values()) list.sort().reverse();   // smallest is last',
    '  const path = [];',
    '  const visit = a => {',
    '    const list = next.get(a) || [];',
    '    while (list.length) visit(list.pop());',
    '    path.push(a);                            // no ticket left: write it',
    '  };',
    '  visit(start);',
    '  return path.reverse();',
    '}',
  ], call: (f, d) => f(d.tickets, d.start), same: (a, b) => JSON.stringify(a) === JSON.stringify(b),
    gen: () => { const start = pick([...'ABC']); let a = start; const tickets = Array.from({ length: 1 + rnd(6) }, () => { const b = pick([...'ABCD'].filter(x => x !== a)), t = [a, b]; a = b; return t; }); return { start, tickets: tickets.sort(() => Math.random() - 0.5) }; },
    tests: [[{ start: 'A', tickets: [['A', 'B']] }, ['A', 'B']], [{ start: 'A', tickets: [['A', 'B'], ['A', 'C'], ['C', 'A']] }, ['A', 'C', 'A', 'B']], [{ start: 'B', tickets: [['B', 'C'], ['C', 'B'], ['B', 'A']] }, ['B', 'C', 'B', 'A']]],
    // Slow and independent: try the tickets in the order of the alphabet, the first way that uses all of them wins.
    brute: d => { const go = (a, left, way) => { if (!left.length) return way; for (const t of left.filter(x => x[0] === a).sort((x, y) => (x[1] < y[1] ? -1 : 1))) { const r = go(t[1], left.filter(x => x !== t), way.concat(t[1])); if (r) return r; } return null; }; return go(d.start, d.tickets, [d.start]); } }],
  vs: [['dfs-flood', 'visits every node once. Here every edge is used once, and nodes may repeat'], ['topological-sort', 'orders the nodes. Here the edges must form one path']] },
]);

add('Backtracking', [
{ id: 'subsets', n: 'Subsets', lv: 1, t: 'O(n · 2ⁿ)', s: 'O(n), plus the output', own: OWN.subsets, ps: [78, 90, 494],
  key: 'Every value answers one question, in or out. So each list of answers is one subset, and one more value doubles their number.',
  pw: { 78: 'the plain algorithm', 90: 'equal values: sort, then skip copies when you leave one out', 494: 'the same two choices for each value: plus or minus' },
  first: 'Can a value come twice? Then I sort first and skip its copies, or the same subset comes twice.',
  one: 'Two choices for each value: take it or leave it.',
  when: 'The problem says “all subsets”, “every possible group” or “power set”. There are few values: n is at most about 20.',
  idea: 'A subset is a list of answers: in or out, one for each value. For 3 and 5 there are four lists: both, only 3, only 5, none. If all values are different, two different lists give two different subsets. The recursion goes through every list once. So no subset is missing, and none comes twice.',
  why: 'Each value doubles the number of subsets, so there are 2ⁿ. Copying one costs up to n steps. That makes n · 2ⁿ. The path and the recursion are at most n deep.',
  steps: ['No value is left: store a copy of the path.', 'Take the next value: add it to the path and decide about the values after it.', 'Remove it again.', 'Leave it out, and decide about the values after it once more.'],
  more: [{ n: 'With equal values (Subsets II)', p: 'Sort, so that equal values stand together. When you leave a value out, leave out all its copies too. Otherwise [2] comes once from each 2.', fn: 'subsetsWithDup',
    code: ['function subsetsWithDup(nums) {', '  nums.sort((a, b) => a - b);', '  const out = [], path = [];', '  const go = i => {', '    if (i === nums.length) { out.push([...path]); return; }', '    path.push(nums[i]);', '    go(i + 1);', '    path.pop();', '    while (nums[i + 1] === nums[i]) i++;   // leave out all copies', '    go(i + 1);', '  };', '  go(0);', '  return out;', '}'],
    gen: () => ({ nums: R(rnd(6), 1, 3) }), tests: [[{ nums: [] }, [[]]], [{ nums: [2, 2] }, [[2, 2], [2], []]], [{ nums: [2, 1, 2] }, [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]]],
    brute: d => [...new Set(every(d.nums.length, () => true).map(at => JSON.stringify(at.map(i => d.nums[i]).sort())))].map(x => JSON.parse(x)) },
  { n: 'With a loop, as in Combinations', p: 'Many people write this form. Every path is a subset, so save it at every call, not only at the end. Then try each later value as the next one.', fn: 'subsetsLoop',
    code: ['function subsetsLoop(nums) {', '  const out = [], path = [];', '  const go = start => {', '    out.push([...path]);                 // every path counts', '    for (let i = start; i < nums.length; i++) {', '      path.push(nums[i]);', '      go(i + 1);', '      path.pop();', '    }', '  };', '  go(0);', '  return out;', '}'] }],
  bug: { swap: ['out.push([...path])', 'out.push(path)'], in: { nums: [3, 5] }, d: 'the list 3, 5', gives: '[[],[],[],[]]', right: '[[3,5],[3],[5],[]]' },
  trap: 'Storing the path itself and not a copy. It is one list that keeps changing. At the end it is empty, and so is every stored result.',
  say: 'For each value I decide: in or out. There are 2ⁿ subsets to list, so no method can avoid that. For n = 20 it is about a million.',
  vs: [['permutations', 'the order matters there: [1, 2] and [2, 1] are two results'], ['combinations', 'lists only the groups of one fixed size'], ['knapsack', 'asks only for the best value, so it need not list the groups']] },
{ id: 'combinations', n: 'Combinations', lv: 1, t: 'O(k · G), G = number of groups of size k', s: 'O(k), plus the output', own: OWN.combinations, ps: [77, 216, 39, 40],
  key: 'Build every group from small to large. Then it can be written in one way only, so no check for doubles is needed.',
  pw: { 77: 'the plain algorithm', 216: 'a fixed size and a fixed sum together', 39: 'a value may be used again: pass i, not i + 1', 40: 'each value once: pass i + 1, and skip equal values' },
  first: 'May a value be used more than once? That decides between passing i and i + 1.',
  one: 'Choose k values from left to right, so that no group comes twice.',
  when: 'You need all groups of a fixed size, or all groups with a given sum. The order inside a group does not matter.',
  idea: 'The group of 2 and 4 can be written in two orders: [2, 4] and [4, 2]. We allow only the first one: after a value, only later values may follow. So each group is built in exactly one way, and none is missing.',
  why: 'The loop stops when too few values are left, so every choice leads to at least one full group. Each group costs at most k choices and a copy of k values. The path and the recursion are k deep.',
  steps: ['The path has k values: store a copy and go back.', 'Try each value from start on, while enough values are left to fill the group.', 'Choose it. The next choice starts one place after it.', 'Remove it and try the next one.'],
  more: [{ n: 'Groups with a given sum (Combination Sum)', p: 'All values are above 0 and may be used again. Carry the open sum, and pass i, not i + 1. The number of groups can grow very fast; the recursion is at most target / smallest value deep.', fn: 'combinationSum',
    code: ['function combinationSum(values, target) {', '  const out = [], path = [];', '  const go = (start, open) => {        // open = the sum that is still missing', '    if (open === 0) { out.push([...path]); return; }', '    for (let i = start; i < values.length; i++) {', '      if (values[i] > open) continue;  // too big', '      path.push(values[i]);', '      go(i, open - values[i]);         // i again: it may repeat', '      path.pop();', '    }', '  };', '  go(0, target);', '  return out;', '}'],
    call: (f, d) => f(d.values, d.target), gen: () => ({ values: some(1 + rnd(3), 7), target: 1 + rnd(12) }), same: DSA.same.unordered2,
    tests: [[{ values: [3, 4], target: 10 }, [[3, 3, 4]]], [{ values: [2, 5], target: 10 }, [[2, 2, 2, 2, 2], [5, 5]]], [{ values: [4], target: 6 }, []]],
    brute: d => { let sets = [[]]; for (const v of d.values) sets = sets.flatMap(p => Array.from({ length: Math.floor(d.target / v) + 1 }, (_, k) => [...p, ...Array(k).fill(v)])); return sets.filter(p => p.reduce((a, b) => a + b, 0) === d.target); } },
  { n: 'Each value once, with equal values (Combination Sum II)', p: 'Sort first. At one place of the group, use equal values only once: skip a value that equals the one before it in the same loop. Deeper down, its copy is still allowed.', fn: 'combinationSum2',
    code: ['function combinationSum2(values, target) {', '  values.sort((a, b) => a - b);', '  const out = [], path = [];', '  const go = (start, open) => {', '    if (open === 0) { out.push([...path]); return; }', '    for (let i = start; i < values.length; i++) {', '      if (values[i] > open) break;                          // sorted: all too big', '      if (i > start && values[i] === values[i - 1]) continue;', '      path.push(values[i]);', '      go(i + 1, open - values[i]);', '      path.pop();', '    }', '  };', '  go(0, target);', '  return out;', '}'],
    call: (f, d) => f(d.values, d.target), gen: () => ({ values: R(1 + rnd(6), 1, 5), target: 1 + rnd(10) }), same: DSA.same.unordered2,
    tests: [[{ values: [2, 2, 3], target: 5 }, [[2, 3]]], [{ values: [2, 2, 4], target: 4 }, [[2, 2], [4]]], [{ values: [3], target: 6 }, []]],
    brute: d => [...new Set(every(d.values.length, at => at.reduce((a, i) => a + d.values[i], 0) === d.target).map(at => JSON.stringify(at.map(i => d.values[i]).sort())))].map(x => JSON.parse(x)) }],
  bug: { swap: ['go(i + 1);', 'go(start + 1);'], in: { n: 3, k: 2 }, d: 'n = 3 and k = 2', gives: '[[1,2],[1,3],[2,2],[2,3]]', right: '[[1,2],[1,3],[2,3]]' },
  trap: 'Going deeper with start + 1 in place of i + 1. Start does not move with the loop, so a value can follow itself: [2, 2].',
  say: 'The start index keeps each group in one order, so I need no check for doubles. If a value may be used again, I pass i, not i + 1.',
  vs: [['permutations', 'has no start index, because there every order counts'], ['subsets', 'lists the groups of every size'], ['unbounded-knapsack', 'asks for one number, such as the fewest coins, not for the groups']] },
{ id: 'permutations', n: 'Permutations', lv: 1, t: 'O(n · n!)', s: 'O(n), plus the output', own: OWN.permutations, ps: [46, 47, 51],
  key: 'Every place may take any value that is still free. So the loop starts from the left each time, and a mark shows what is used.',
  pw: { 46: 'the plain algorithm', 47: 'equal values: use the left copy first', 51: 'an order of the columns, with a rule that cuts bad starts' },
  first: 'Can a value come twice? Then equal orders must come only once, and I sort and skip copies.',
  one: 'Fill the places one by one with any value that is still free.',
  when: 'The problem asks for “all orders” or “all arrangements” of the values. n is at most about 9.',
  idea: 'Every order starts with some value, and the loop gives each value its turn there. The free values then fill the other places in the same way. The used marks keep a value from coming twice. So each order is built exactly once.',
  why: 'There are n! orders (n · (n − 1) · … · 1), and copying one costs n steps. The loops over all values add a similar amount. The path, the marks and the recursion hold at most n entries each.',
  steps: ['All places are full: store a copy and go back.', 'Go through all values and skip the used ones.', 'Take one: mark it as used and add it to the path.', 'Fill the next place in the same way.', 'Go back: remove the value and its mark, then try the next one.'],
  more: [{ n: 'With equal values (Permutations II)', p: 'Sort first. Take a copy only when the equal value on its left is in use. For 2, 2 the second 2 may not start, because the first is still free. So [2, 2] is built once, not twice.', fn: 'permuteUnique',
    code: ['function permuteUnique(nums) {', '  nums.sort((a, b) => a - b);', '  const out = [], path = [], used = Array(nums.length).fill(false);', '  const go = () => {', '    if (path.length === nums.length) { out.push([...path]); return; }', '    for (let i = 0; i < nums.length; i++) {', '      if (used[i]) continue;', '      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;   // a copy', '      used[i] = true; path.push(nums[i]);', '      go();', '      used[i] = false; path.pop();', '    }', '  };', '  go();', '  return out;', '}'],
    gen: () => ({ nums: R(1 + rnd(5), 1, 3) }), tests: [[{ nums: [5] }, [[5]]], [{ nums: [4, 4] }, [[4, 4]]], [{ nums: [2, 1, 2] }, [[1, 2, 2], [2, 1, 2], [2, 2, 1]]]],
    brute: d => [...new Set(ordersOf(d.nums.length).map(p => JSON.stringify(p.map(i => d.nums[i]))))].map(x => JSON.parse(x)) }],
  bug: { swap: ['used[i] = false; path.pop();', 'path.pop();'], in: { nums: [4, 7] }, d: 'the list 4, 7', gives: '[[4,7]]', right: '[[4,7],[7,4]]' },
  trap: 'Removing the value from the path but not its used mark. The value is then never free again, so only the first order comes out.',
  say: 'There are n! orders. For n = 10 that is already 3.6 million, so I first ask how large n can be.',
  vs: [['combinations', 'has a start index, so each group comes in one order only'], ['subsets', 'the order does not matter there, and values may be left out']] },
{ id: 'n-queens', n: 'N-Queens', lv: 2, t: 'O(n!) at most', s: 'O(n), plus the boards', own: OWN.queens, ps: [22, 51, 52],
  key: 'Place one thing at a time and check it at once. A broken rule never heals, so everything below that choice can be skipped.',
  pw: { 22: 'an easier start: skip a bracket that breaks the rule', 51: 'the algorithm itself', 52: 'only count the boards: no need to store them' },
  ext: [[37, 'Sudoku Solver', 'Hard', 'sudoku-solver', 'the same search with three rules; stop at the first solution']],
  first: 'Do you want all boards, their number, or just one? For one board I stop at the first.',
  one: 'One queen per row. Skip squares that are attacked, and go back when stuck.',
  when: 'You place things one by one under strict rules, and you need one full solution or all of them. Sudoku works the same way.',
  idea: 'Every free column of a row gets its turn, so no board is missed. Later queens never free an attacked square, so skipping it is safe. One step down to the right adds 1 to row and column, so row − column stays the same. Down to the left, row + column stays. So one number names each diagonal.',
  why: 'The first row has n columns, the next one at most n − 1, because one is taken. So there are at most n! ways, and the diagonals remove many more. The sets and the recursion hold one entry per row.',
  steps: ['All rows are full: store the board.', 'Try each column of the row. Skip it if the column or a diagonal is taken.', 'Place the queen: mark its column and its two diagonals.', 'Do the same for the next row.', 'Take the queen and its three marks away, then try the next column.'],
  more: [{ n: 'Only one solution: stop at the first', p: 'The call says whether it worked. On true, nothing is taken back, and all calls end. Sudoku uses exactly this pattern. The result is the column of each row.', fn: 'oneBoard',
    code: ['function oneBoard(n) {', '  const cols = new Set(), down = new Set(), up = new Set(), queens = [];', '  const place = r => {', '    if (r === n) return true;                 // every row has a queen', '    for (let c = 0; c < n; c++) {', '      if (cols.has(c) || down.has(r - c) || up.has(r + c)) continue;', '      cols.add(c); down.add(r - c); up.add(r + c); queens.push(c);', '      if (place(r + 1)) return true;          // keep it', '      cols.delete(c); down.delete(r - c); up.delete(r + c); queens.pop();', '    }', '    return false;                             // stuck: go back', '  };', '  return place(0) ? queens : null;', '}'],
    tests: [[{ n: 1 }, [0]], [{ n: 3 }, null], [{ n: 4 }, [1, 3, 0, 2]]], same: DSA.same.exact, brute: d => ordersOf(d.n).find(cutsNone) || null }],
  bug: { swap: [' || up.has(r + c)', ''], in: { n: 2 }, d: 'a board of 2 × 2', gives: '[[".Q","Q."]]', right: '[]' },
  trap: 'Checking only one diagonal direction. You need row − column for one and row + column for the other.',
  say: 'Three sets tell me in one step if a square is attacked. For n = 8 the search places about 2,000 queens. Trying every order of the columns means 40,320 boards.',
  vs: [['permutations', 'has one rule only: use each value once. Here the diagonals count too'], ['bitmask-dp', 'keeps one result per set of used items. Here the exact squares matter, not only the set']] },
]);

add('Dynamic programming', [
{ id: 'memoization', n: 'Memoization and table (Fibonacci)', lv: 1, t: 'O(n)', s: 'O(n), or O(1) with two variables', own: OWN.memo, ps: [70, 1137, 746, 198],
  key: 'The same question always has the same answer. So work each one out once, store it, and read it every other time.',
  pw: { 70: 'the same rule in a story: add the last two', 1137: 'three start values, and three numbers to keep', 746: 'the cheaper of two smaller answers', 198: 'take or leave: the best of two smaller answers' },
  first: 'How large can n be? Deep recursion can fill the call stack, and above fib(78) plain numbers are not exact. Then I use BigInt.',
  one: 'Solve each smaller question once and keep its answer. Fibonacci is the plainest example.',
  when: 'A recursion asks the same smaller questions again and again, and each answer depends only on its input. Interviewers say: “Can you make this recursion faster?”',
  idea: 'fib(4) is the same number each time you ask for it. So you may store it and read it later. The table gets the same answers without recursion. It goes from small to large, so the two answers that a cell needs are always ready.',
  why: 'There are only n + 1 different questions, and each is worked out once. Without the memo, fib(30) takes about 2.7 million calls; with it, 59. The memo or the table holds n + 1 numbers at most, and the recursion is n deep.',
  steps: ['Write the recursion with its start values: fib(0) = 0 and fib(1) = 1.', 'Memo (top-down): look there first. If the answer is stored, return it.', 'If not, work it out and store it. Pass the same memo to both calls.', 'Table (bottom-up): write down the start values, then fill the cells from small to large.'],
  more: [{ n: '3. Two variables: O(1) memory', p: 'The usual next question. A cell reads only the two cells before it, so keep only these two and move them one step in each round.', fn: 'fibTwo', call: (f, d) => f(d.n),
    code: ['function fibTwo(n) {', '  let a = 0, b = 1;                  // fib(0) and fib(1)', '  for (let i = 0; i < n; i++) {', '    [a, b] = [b, a + b];             // one step further', '  }', '  return a;', '}'] }],
  bug: { swap: ['if (n < 2) return n;', 'if (n === 1) return n;'], in: { n: 3 }, d: 'n = 3', gives: 'an error', right: '2' },
  trap: 'Forgetting a start value. fib(2) also asks for fib(0). Without a stop there it asks for fib(−1), fib(−2) and so on, until the call stack is full.',
  say: 'The recursion with a memo is top-down. The table is bottom-up and avoids a deep call stack. Here each cell reads only the last two, so two variables are enough.',
  vs: [['unbounded-knapsack', 'the same idea, but each answer has to try every coin'], ['subsets', 'also a recursion, but every path is different, so no answer can be used again']] },
{ id: 'knapsack', n: '0/1 knapsack', lv: 1, t: 'O(n · limit)', s: 'O(n · limit), or O(limit) with one row', own: OWN.knapsack, ps: [416, 494],
  key: 'Leave the item, or take it and fill the rest with older items only. Reading the row above is what makes each item count once.',
  pw: { 416: 'can some numbers reach half of the sum? An odd sum: false', 494: 'count the ways to reach a sum: the last version here' },
  ext: [[1049, 'Last Stone Weight II', 'Medium', 'last-stone-weight-ii', 'find out alone that it asks for a sum near the half'], [474, 'Ones and Zeroes', 'Medium', 'ones-and-zeroes', 'two limits at the same time']],
  first: 'Can an item be used more than once? If yes, I read the same row, not the row above.',
  one: 'For each item: take it or leave it, and remember the best value for every limit.',
  when: 'Each item can be used once or not at all (1 or 0 times). There is a weight limit or an exact sum, and it is not a huge number.',
  idea: 'The best choice leaves the last item out or takes it. Left out: the answer stands one row above, with the same limit. Taken: the older items must be the best choice for the limit that is left, also one row above. Both answers are ready, so the larger one is right.',
  why: 'The table has a row for each of the n items and a cell for each limit. A cell compares two numbers, so it costs one step. The memory is the table. A row reads only the one above, so one row can be enough.',
  steps: ['Row 0: without items the value is 0 for every limit.', 'Add the items one by one, a new row for each.', 'Leave the item: copy the cell above.', 'It fits: value + the cell above for the limit that is left. Keep the better one.', 'The last cell is the answer.'],
  more: [{ n: 'One row: O(limit) memory', p: 'Write each new row over the old one. Go from high to low: the smaller limits that you read then still hold the old row, without this item.', fn: 'knapsackRow',
    code: ['function knapsackRow(weights, values, limit) {', '  const best = Array(limit + 1).fill(0);', '  for (let i = 0; i < weights.length; i++) {', '    for (let c = limit; c >= weights[i]; c--) {     // from high to low', '      best[c] = Math.max(best[c], best[c - weights[i]] + values[i]);', '    }', '  }', '  return best[limit];', '}'] },
  { n: 'Can some values reach an exact sum? (Subset Sum)', p: 'No values, only yes or no: can[c] is true when some items make exactly c. At the start only 0 can be made. Again from high to low, so each item counts once.', fn: 'canReach',
    code: ['function canReach(nums, sum) {', '  const can = Array(sum + 1).fill(false);', '  can[0] = true;                            // take nothing', '  for (const x of nums) {', '    for (let c = sum; c >= x; c--) {', '      if (can[c - x]) can[c] = true;', '    }', '  }', '  return can[sum];', '}'],
    call: (f, d) => f(d.nums, d.sum), gen: () => ({ nums: R(rnd(6), 1, 9), sum: rnd(20) }), tests: [[{ nums: [3, 5, 8], sum: 11 }, true], [{ nums: [3, 5, 8], sum: 10 }, false], [{ nums: [2], sum: 4 }, false], [{ nums: [], sum: 0 }, true]], brute: d => every(d.nums.length, at => at.reduce((a, i) => a + d.nums[i], 0) === d.sum).length > 0 },
  { n: 'Count the ways (Target Sum)', p: 'Each number gets plus or minus. plus − minus = target and plus + minus = total, so the plus numbers must make (total + target) / 2. Count the ways to make that sum: add, in place of true.', fn: 'targetWays',
    code: ['function targetWays(nums, target) {', '  const total = nums.reduce((a, b) => a + b, 0);', '  const sum = (total + target) / 2;         // what the plus numbers make', '  if (!Number.isInteger(sum) || Math.abs(target) > total) return 0;', '  const ways = Array(sum + 1).fill(0);', '  ways[0] = 1;                              // one way: take nothing', '  for (const x of nums) {', '    for (let c = sum; c >= x; c--) ways[c] += ways[c - x];', '  }', '  return ways[sum];', '}'],
    call: (f, d) => f(d.nums, d.target), gen: () => ({ nums: R(rnd(7), 0, 5), target: rnd(25) - 12 }), tests: [[{ nums: [1, 2, 3], target: 0 }, 2], [{ nums: [2, 2], target: -4 }, 1], [{ nums: [0, 3], target: 3 }, 2], [{ nums: [3], target: 2 }, 0], [{ nums: [], target: 0 }, 1]], brute: d => every(d.nums.length, () => true).filter(at => d.nums.reduce((a, x, i) => a + (at.includes(i) ? x : -x), 0) === d.target).length }],
  bug: { swap: ['best[i - 1][c - w] + v', 'best[i][c - w] + v'], in: { weights: [2], values: [3], limit: 4 }, d: 'one item of weight 2 and value 3, with limit 4,', gives: '6', right: '3' },
  trap: 'Reading the same row when you take the item. That cell may hold the item already, so it counts twice. With one row, going from low to high does the same.',
  say: 'For each item I keep the better of leaving and taking it. That is n · limit steps, not 2ⁿ groups. A limit of a billion is too large for this.',
  vs: [['unbounded-knapsack', 'items can repeat, so you may read the row that already holds the item'], ['subsets', 'needed when all groups must be listed']] },
{ id: 'unbounded-knapsack', n: 'Unbounded knapsack (coin change)', lv: 1, t: 'O(coins · amount)', s: 'O(amount)', own: OWN.coins, ps: [322, 518, 139],
  key: 'Some coin is the last one. Try each as the last coin; what remains is a smaller amount, and its best answer is ready.',
  pw: { 322: 'the plain algorithm', 518: 'count the ways: the coins go outside', 139: 'the same table with words as coins and the text as amount' },
  ext: [[377, 'Combination Sum IV', 'Medium', 'combination-sum-iv', 'order counts: the amounts go outside']],
  first: 'Do you want the fewest coins or the number of ways? If ways: do 1 + 2 and 2 + 1 count as one?',
  one: 'The best result for an amount comes from the best results for smaller amounts.',
  when: 'You may use each coin or item as often as you want. You need the fewest, the best, or the number of ways for an exact amount.',
  idea: 'Take one coin away from the best way to pay an amount. The other coins must be the best way to pay the smaller amount. We do not know which coin it is, so we try each one. Small amounts come first, so their answers are ready.',
  why: 'Each amount from 1 up tries every coin once, and one try is an addition and a comparison. The table has one number for each amount.',
  steps: ['Amount 0 needs 0 coins. All others start at ∞, which means “no way yet”.', 'Go through the amounts from low to high.', 'Try each coin that fits: 1 + the best for amount − coin. Keep the smallest.', 'Still ∞ at the end: no mix of coins fits, so return −1.'],
  more: [{ n: 'Count the ways (Coin Change II)', p: 'The coins go outside. A way then uses the coins in one fixed order, so 1 + 2 and 2 + 1 count once. With the amounts outside they count twice.', fn: 'countWays',
    code: ['function countWays(coins, amount) {', '  const ways = Array(amount + 1).fill(0);', '  ways[0] = 1;                               // one way: take nothing', '  for (const coin of coins) {                // coins outside', '    for (let s = coin; s <= amount; s++) {', '      ways[s] += ways[s - coin];', '    }', '  }', '  return ways[amount];', '}'],
    call: (f, d) => f(d.coins, d.amount), gen: () => ({ coins: some(1 + rnd(3), 6), amount: rnd(13) }), tests: [[{ coins: [1, 2], amount: 3 }, 2], [{ coins: [1, 3, 4], amount: 6 }, 4], [{ coins: [5], amount: 3 }, 0], [{ coins: [2], amount: 0 }, 1]],
    brute: d => { let sums = [0]; for (const c of d.coins) sums = sums.flatMap(x => Array.from({ length: Math.floor(d.amount / c) + 1 }, (_, k) => x + k * c)); return sums.filter(x => x === d.amount).length; } }],
  bug: { swap: ['fill(Infinity)', 'fill(0)'], in: { coins: [1, 3, 4], amount: 6 }, d: 'the amount 6 with the coins 1, 3 and 4', gives: '0', right: '2' },
  trap: 'Starting every amount at 0. That says “no coins needed”, and no real answer is smaller, so nothing ever changes. An amount without a way must start at ∞.',
  say: 'The biggest coin first can fail: for 6 from 1, 3 and 4 it takes three coins, not 3 + 3. So I try every coin in a table.',
  vs: [['knapsack', 'each item only once, so it reads the row without the item'], ['combinations', 'lists the groups. Here one number is enough']] },
{ id: 'lis', n: 'Longest increasing subsequence', lv: 1, t: 'O(n²) plain, O(n log n) fast', s: 'O(n)', own: OWN.lis, ps: [334, 300, 673],
  key: 'For each length, keep only the smallest last value. A small end lets more values follow, so a bigger one is never needed.',
  pw: { 334: 'only length 3: the list of ends becomes two variables', 300: 'the algorithm itself: write both versions', 673: 'count them too: build on the plain version' },
  ext: [[354, 'Russian Doll Envelopes', 'Hard', 'russian-doll-envelopes', 'sort by width, equal widths taller first; then the longest rise in height']],
  go: [334, 300, 673, 354],
  first: 'Must the values really rise, or may equal ones stand in the sequence? For equal ones I search with <= in place of <.',
  one: 'For each length, remember the smallest value that can end such a sequence.',
  when: 'You need the longest rising sequence. You may leave values out, but you may not change their order.',
  idea: 'Take 4, 9, 5. Length 2 can end with 9 or with 5. The 5 is better: whatever can follow 9 can follow 5 too, and a 7 only fits after 5. A longer sequence needs a bigger end. So the ends are always sorted, and binary search works on them.',
  why: 'Plain: each of the n values looks at all values before it. Fast: each value needs one binary search in the list of ends, about log n steps, and one write. Both lists hold at most n entries.',
  steps: ['Plain: for each value, take the longest rise that ends with an earlier, smaller value, and add 1.', 'Fast: start with an empty list of ends (tails).', 'For each value, find the first end that is not smaller.', 'Put the value in its place. If there is no such end, add the value at the back.', 'The length of the list is the answer. The list itself may not be a real sequence.'],
  more: [{ n: 'Give back the sequence itself', p: 'The usual next question. Keep the index of each end, and for each value the index of the one before it. At the end, walk back from the last end.', fn: 'lisItself',
    code: ['function lisItself(nums) {', '  const tails = [];                       // indexes of the ends, not values', '  const before = Array(nums.length).fill(-1);', '  for (let i = 0; i < nums.length; i++) {', '    let lo = 0, hi = tails.length;', '    while (lo < hi) {', '      const mid = (lo + hi) >> 1;', '      if (nums[tails[mid]] < nums[i]) lo = mid + 1;', '      else hi = mid;', '    }', '    if (lo > 0) before[i] = tails[lo - 1];  // the value in front of it', '    tails[lo] = i;', '  }', '  const out = [];', '  let i = tails.length ? tails[tails.length - 1] : -1;', '  while (i !== -1) { out.push(nums[i]); i = before[i]; }', '  return out.reverse();', '}'],
    call: (f, d) => f(d.nums), tests: [[{ nums: [] }, []], [{ nums: [4, 9, 5, 7, 2, 8] }, [4, 5, 7, 8]], [{ nums: [3, 3] }, [3]]], same: (got, want, d) => Array.isArray(got) && got.length === want.length && inside(got, d.nums) && got.every((x, k) => !k || got[k - 1] < x),
    brute: d => every(d.nums.length, at => at.every((x, k) => !k || d.nums[at[k - 1]] < d.nums[x])).reduce((a, b) => (b.length > a.length ? b : a), []).map(i => d.nums[i]) }],
  bug: { swap: ['tails[mid] < x', 'tails[mid] <= x'], call: (f, d) => f(d.nums), fn: 'lisFast', in: { nums: [7, 7, 7] }, d: 'the list 7, 7, 7', gives: '3', right: '1' },
  trap: 'Searching with <= in place of <. An equal value then goes behind its twin and makes the list longer, but equal values do not rise.',
  say: 'I start with the O(n²) version: for each value, look at all earlier smaller ones. Then I keep only the best end for each length, and binary search gives O(n log n).',
  vs: [['lower-bound', 'is the search used inside: the first end that is not smaller'], ['lcs', 'compares two lists. Here there is only one'], ['sliding-window', 'finds a run of neighbours. Here values may be left out']] },
{ id: 'lcs', n: 'Longest common subsequence', lv: 1, t: 'O(m · n), m and n = lengths of the two texts', s: 'O(m · n), or O(n) with two rows', own: OWN.lcs, ps: [1143, 516, 97, 115],
  key: 'Only the last letters matter: equal, use both; different, at least one is useless, so drop each in turn and keep the better result.',
  pw: { 1143: 'the plain algorithm', 516: 'compare the text with itself, read backwards', 97: 'the same table, with yes or no in each cell', 115: 'the same table, but count the ways' },
  first: 'Are gaps allowed? Without gaps it is the longest common substring: different letters then give 0, and the biggest cell is the answer.',
  one: 'Compare the last letters of two texts: use both, or drop one.',
  when: 'You want what two texts or lists share in the same order, and gaps are allowed. Tools that show the changes in a file use it.',
  idea: 'Equal last letters: pair them. If one was paired with an earlier twin, the last one serves just as well, because nothing comes after it. Different last letters: at least one of them is not used, so we may drop it. We try both and keep the longer result. Each case leaves shorter texts, which are already solved.',
  why: 'The table has a cell for every pair: the first i letters of one text and the first j of the other. A cell reads at most two others, so it costs one step.',
  steps: ['Make a table with one extra row and one extra column, filled with 0.', 'Equal letters: the diagonal cell plus 1.', 'Different: the bigger of the cell above and the cell on the left.', 'The last cell is the answer.'],
  more: [{ n: 'Give back the text itself', p: 'Fill the same table, then walk back from the last cell. Equal letters belong to the answer. Otherwise go to the bigger neighbour.', fn: 'lcsText',
    code: ['function lcsText(s, t) {', '  const dp = Array.from({ length: s.length + 1 }, () => Array(t.length + 1).fill(0));', '  for (let i = 1; i <= s.length; i++)', '    for (let j = 1; j <= t.length; j++)', '      dp[i][j] = s[i - 1] === t[j - 1]', '        ? dp[i - 1][j - 1] + 1', '        : Math.max(dp[i - 1][j], dp[i][j - 1]);', '  let i = s.length, j = t.length, text = \'\';', '  while (i > 0 && j > 0) {', '    if (s[i - 1] === t[j - 1]) { text = s[i - 1] + text; i--; j--; }', '    else if (dp[i - 1][j] >= dp[i][j - 1]) i--;', '    else j--;', '  }', '  return text;', '}'],
    tests: [[{ s: 'plane', t: 'lane' }, 'lane'], [{ s: 'ab', t: 'c' }, ''], [{ s: 'cart', t: 'art' }, 'art']], same: (got, want, d) => typeof got === 'string' && got.length === want.length && inside(got, d.s) && inside(got, d.t),
    brute: d => partsOf(d.s).filter(p => inside(p, d.t)).reduce((a, b) => (b.length > a.length ? b : a), '') },
  { n: 'Two rows: O(n) memory', p: 'Enough for the length. A cell reads only its own row and the row above, so older rows can go.', fn: 'lcsTwoRows',
    code: ['function lcsTwoRows(s, t) {', '  let above = Array(t.length + 1).fill(0);', '  for (const letter of s) {', '    const row = [0];', '    for (let j = 1; j <= t.length; j++) {', '      row[j] = letter === t[j - 1] ? above[j - 1] + 1 : Math.max(above[j], row[j - 1]);', '    }', '    above = row;', '  }', '  return above[t.length];', '}'] }],
  bug: { swap: ['if (s[i - 1] === t[j - 1]) {', 'if (s[i] === t[j]) {'], in: { s: 'ab', t: 'cd' }, d: '"ab" and "cd"', gives: '1', right: '0' },
  trap: 'Comparing s[i] with t[j]. Row i belongs to s[i − 1], because row 0 is the empty text. Past the end, undefined even equals undefined.',
  say: 'A cell reads only its own row and the one above. So two rows are enough for the length. To give back the text itself, I keep the whole table.',
  vs: [['edit-distance', 'counts the changes, not the shared letters'], ['lis', 'looks for rising values in one list']] },
{ id: 'edit-distance', n: 'Edit distance (Levenshtein)', lv: 1, t: 'O(m · n), m and n = lengths of the two words', s: 'O(m · n), or O(n) with two rows', own: OWN.edit, ps: [1143, 72],
  key: 'Only the last letters matter: equal costs nothing; different needs one edit, and each of the three edits leads to a smaller, solved pair.',
  go: [1143, 583, 72, 712],
  pw: { 1143: 'the same table without costs: solve it first', 72: 'the algorithm itself' },
  ext: [[583, 'Delete Operation for Two Strings', 'Medium', 'delete-operation-for-two-strings', 'only deletes: solve it before 72'], [712, 'Minimum ASCII Delete Sum for Two Strings', 'Medium', 'minimum-ascii-delete-sum-for-two-strings', 'every delete has its own price']],
  first: 'Do all three edits cost the same? If not, each one adds its own price in place of 1.',
  one: 'The fewest inserts, deletes and replacements that turn one word into another.',
  when: 'You need the fewest single-letter changes between two texts, or how similar they are. Spell checkers use it.',
  idea: 'Equal last letters are free. Different ones need one edit. Delete: the last letter of the first word is gone, so look one row up. Insert: the last letter of the second word is made, so look one column left. Replace: both are done, so look at the diagonal. These smaller pairs are solved. The cheapest wins.',
  why: 'The table has a cell for every pair: the first i letters of one word and the first j of the other. A cell reads at most three others, so it costs one step.',
  steps: ['First row and column: 0, 1, 2 and so on, because one word is empty.', 'Equal letters: copy the diagonal cell.', 'Different: 1 + the smallest of diagonal, above and left.', 'The last cell is the answer.'],
  more: [{ n: 'Two rows: O(n) memory', p: 'The usual follow-up. A cell reads only its own row and the row above. Each new row starts with i: delete all letters so far.', fn: 'editTwoRows',
    code: ['function editTwoRows(s, t) {', '  let above = Array.from({ length: t.length + 1 }, (_, j) => j);', '  for (let i = 1; i <= s.length; i++) {', '    const row = [i];', '    for (let j = 1; j <= t.length; j++) {', '      row[j] = s[i - 1] === t[j - 1]', '        ? above[j - 1]', '        : 1 + Math.min(above[j - 1], above[j], row[j - 1]);', '    }', '    above = row;', '  }', '  return above[t.length];', '}'] }],
  bug: { swap: ['dp[i][0] = i;', 'dp[i][0] = 0;'], in: { s: 'abc', t: '' }, d: 'turning "abc" into an empty word', gives: '0', right: '3' },
  trap: 'Leaving the first row or column at 0. It says that deleting or inserting whole words is free, and every other cell builds on it.',
  say: 'The diagonal means replace, above means delete, left means insert. A cell needs only its own row and the one above, so two rows are enough.',
  vs: [['lcs', 'finds the letters that stay. Here we count the changes, and a replacement counts as one']] },
{ id: 'bitmask-dp', n: 'Bitmask DP (DP over sets)', lv: 3, t: 'O(n · 2ⁿ)', s: 'O(2ⁿ)', own: OWN.jobs, ps: [698],
  key: 'What comes next depends only on which items are used, not on their order. So all orders of one set share one result.',
  go: [526, 698, 847],
  pw: { 698: 'the second version here: solve 526 before it' },
  ext: [[526, 'Beautiful Arrangement', 'Medium', 'beautiful-arrangement', 'the easier start: count the ways for each set'], [847, 'Shortest Path Visiting All Nodes', 'Hard', 'shortest-path-visiting-all-nodes', 'the set alone is not enough: add the current node']],
  first: 'How large is n? Above about 20 the table is too big, and I need another way.',
  one: 'One result for each set of used items. The set is written as the bits of a number.',
  when: 'Each item is used exactly once, and n is at most about 16 to 20. For the rest of the work, only the set of used items matters.',
  idea: 'The example: each worker gets one job, for the lowest total cost. When jobs A and B are given, worker 2 is next, whoever did A and B. So only the cheapest way to reach this set counts, and one number is enough. A new job makes the mask larger, so each set is finished before we use it.',
  why: 'Each job is in or out, so there are 2ⁿ sets. From each set we count its jobs and try to add each of the n jobs. That makes n · 2ⁿ steps, not n! orders. The table holds one number for each set.',
  steps: ['Give the empty set the cost 0, and all other sets ∞.', 'Go through the sets as numbers (masks) from 0 to 2ⁿ − 1.', 'Count the given jobs: that is the number of the next worker.', 'Add every free job, and keep the lower cost for the larger set.', 'Read the answer at the mask with all bits 1.'],
  more: [{ n: 'Split numbers into k groups with equal sums', p: 'Fill one group after the other. The sum of the used numbers fixes how full the open group is, in every order. So one number per set is enough again. All numbers must be above 0.', fn: 'canPartition',
    code: ['function canPartition(nums, k) {', '  const n = nums.length, target = nums.reduce((a, b) => a + b, 0) / k;', '  if (!Number.isInteger(target)) return false;', '  const open = Array(1 << n).fill(-1);     // sum of the open group, -1 = no way', '  open[0] = 0;', '  for (let mask = 0; mask < 1 << n; mask++) {', '    if (open[mask] === -1) continue;', '    for (let i = 0; i < n; i++) {', '      if (mask >> i & 1) continue;         // number i is used already', '      const sum = open[mask] + nums[i];', '      if (sum > target) continue;          // it does not fit', '      open[mask | 1 << i] = sum % target;  // a full group: start again at 0', '    }', '  }', '  return open[(1 << n) - 1] === 0;', '}'],
    call: (f, d) => f(d.nums, d.k), gen: () => ({ nums: R(1 + rnd(6), 1, 4), k: 1 + rnd(3) }), tests: [[{ nums: [4, 1, 3, 2], k: 2 }, true], [{ nums: [3, 5, 4], k: 2 }, false], [{ nums: [5], k: 1 }, true], [{ nums: [1, 1, 1, 5], k: 2 }, false]],
    brute: d => { const go = (i, sums) => (i === d.nums.length ? sums.every(x => x === sums[0]) : sums.some((_, g) => go(i + 1, sums.map((x, h) => (h === g ? x + d.nums[i] : x))))); return go(0, Array(d.k).fill(0)); } }],
  bug: { swap: ['best[(1 << n) - 1]', 'best[1 << n - 1]'], in: { cost: [[1, 2], [1, 5]] }, d: 'the costs 1, 2 for worker 0 and 1, 5 for worker 1', gives: '2', right: '3' },
  trap: 'Leaving out the brackets. JavaScript subtracts first, so 1 << n − 1 is 1 << (n − 1): only the last job, not all.',
  say: 'n is small and every item is used once, so I store one result per set. That is a million steps for n = 16, but too slow for n = 30.',
  vs: [['permutations', 'tries all n! orders. Here orders with the same items share one result'], ['subsets', 'lists all groups. Here each set keeps one result'], ['knapsack', 'keeps only a sum. That is enough when you fill a single group']] },
]);

add('Numbers and bits', [
{ id: 'euclid', n: 'Euclid’s algorithm (GCD)', lv: 2, t: 'O(log of the smaller number)', s: 'O(1)', own: OWN.gcd, ps: [1071, 149],
  key: 'Taking whole copies of b away from a keeps every common divisor. So the small rest can take the place of the big number.',
  go: [1979, 1071, 914, 149],
  pw: { 1071: 'check a + b = b + a, then the GCD of lengths', 149: 'a side use: shorten a slope so that equal slopes match' },
  ext: [[1979, 'Find Greatest Common Divisor of Array', 'Easy', 'find-greatest-common-divisor-of-array', 'a warm-up: solve it first'], [914, 'X of a Kind in a Deck of Cards', 'Easy', 'x-of-a-kind-in-a-deck-of-cards', 'the GCD of many numbers, one after the other']],
  first: 'Can a number be 0 or negative? gcd(a, 0) is a. For negative numbers I take Math.abs first, or the answer can be negative.',
  one: 'Replace the pair by the smaller number and the rest of the division, until the rest is 0.',
  when: 'You need the greatest common divisor (GCD), the biggest number that divides both. For example, to shorten a fraction.',
  idea: 'Take 84 and 30: 84 = 2 · 30 + 24. A number that divides 84 and 30 also divides the rest 24. One that divides 30 and 24 also divides 84. So both pairs have the same common divisors, while the numbers shrink. With 0 left, the other number is the answer.',
  why: 'The rest of a / b is always less than half of a, when a is the bigger number. So the numbers halve at least every two rounds, and the number of rounds is O(log n). Only three numbers are stored.',
  steps: ['Divide a by b and keep the rest.', 'b becomes the new a, and the rest becomes the new b.', 'Repeat until b is 0.', 'Then a is the answer.'],
  more: [{ n: 'Recursive GCD, and the smallest common multiple (LCM)', p: 'The GCD in one line, good when it is only a helper. Divide before you multiply, so that the number stays small. Both inputs must be above 0.', fn: 'lcm',
    code: ['const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));', 'const lcm = (a, b) => a / gcd(a, b) * b;'], gen: () => ({ a: 1 + rnd(30), b: 1 + rnd(30) }), tests: [[{ a: 4, b: 6 }, 12], [{ a: 5, b: 7 }, 35], [{ a: 8, b: 8 }, 8]], brute: d => { let x = d.a; while (x % d.b) x += d.a; return x; } }],
  bug: { swap: ['b = rest;', 'b = a % b;'], in: { a: 48, b: 18 }, d: '48 and 18', gives: '18', right: '6' },
  trap: 'Working out the rest after a = b. The old a is lost, so a % b is always 0 and the loop ends at once. Save the rest first.',
  say: 'The rest is less than half of a, so it takes only O(log n) rounds. The smallest common multiple is then a / gcd · b.',
  vs: [['sieve', 'finds prime numbers. For a GCD you need no primes at all'], ['fast-power', 'also needs only log n rounds, but it halves a power. Here a division shrinks the pair']] },
{ id: 'sieve', n: 'Sieve of Eratosthenes', lv: 2, t: 'O(n log log n), almost O(n)', s: 'O(n)', num: 204, ps: [204],
  key: 'Do not test numbers: let each prime cross out its multiples. A number that is not prime always has a small prime that hits it.',
  pw: { 204: 'the plain algorithm' },
  ext: [[2523, 'Closest Prime Numbers in Range', 'Medium', 'closest-prime-numbers-in-range', 'sieve once, then compare neighbouring primes'], [2601, 'Prime Subtraction Operation', 'Medium', 'prime-subtraction-operation', 'sieve first, then look for the best prime each time']],
  first: 'Is n itself included? “Below n” and “up to n” differ by one cell in the table and by the loop ends.',
  one: 'Each prime crosses out its multiples. What stays is prime.',
  when: 'You need all primes below n, or you test many numbers. For one number, try the divisors up to its square root.',
  idea: 'A number that is not prime is a product, such as 21 = 3 · 7. Both parts cannot be above the square root, so it has a small prime factor. That prime crosses it out. A prime has no such factor, so nobody crosses it out.',
  why: 'The prime p crosses out about n / p numbers. The sum n/2 + n/3 + n/5 and so on, over the primes, is about n log log n: for ten million, below 3n. The memory is one mark for each number.',
  steps: ['Mark all numbers below n as prime.', 'Take the next number p, from 2 on, that is still marked.', 'Cross out its multiples, starting at p · p. Smaller ones have a cross from smaller primes.', 'Stop when p · p reaches n. Count the marks from 2 on.'],
  more: [{ n: 'Is one number prime?', p: 'For a single number no table is needed. Try the divisors up to the square root: O(√n) time, O(1) memory. A bigger divisor always has a smaller partner.', fn: 'isPrime',
    code: ['function isPrime(n) {', '  if (n < 2) return false;', '  for (let p = 2; p * p <= n; p++) {', '    if (n % p === 0) return false;', '  }', '  return true;', '}'], call: (f, d) => f(d.n), gen: () => ({ n: rnd(130) }), tests: [[{ n: 1 }, false], [{ n: 2 }, true], [{ n: 49 }, false], [{ n: 97 }, true]], brute: d => { let k = 0; for (let x = 1; x <= d.n; x++) if (d.n % x === 0) k++; return k === 2; } },
  { n: 'The primes themselves, as a list', p: 'Problems often need the primes, not their number. Here 1 means crossed out. A Uint8Array takes one byte for each number, good for a large n.', fn: 'primesBelow',
    code: ['function primesBelow(n) {', '  const crossed = new Uint8Array(n), primes = [];   // all 0', '  for (let p = 2; p < n; p++) {', '    if (crossed[p]) continue;', '    primes.push(p);', '    for (let x = p * p; x < n; x += p) crossed[x] = 1;', '  }', '  return primes;', '}'], call: (f, d) => f(d.n), gen: () => ({ n: rnd(130) }), tests: [[{ n: 0 }, []], [{ n: 2 }, []], [{ n: 12 }, [2, 3, 5, 7, 11]]], brute: d => { const out = []; for (let x = 2; x < d.n; x++) { let y = 2; while (x % y) y++; if (y === x) out.push(x); } return out; } }],
  bug: { swap: ['let x = p * p;', 'let x = p;'], call: (f, d) => f(d.n), fn: 'countPrimes', in: { n: 30 }, d: 'n = 30', gives: '7', right: '10' },
  trap: 'Starting the crossing at p. That crosses out the prime itself: 2, 3 and 5 are lost. Start at p · p.',
  say: 'Testing each number alone costs up to √n steps for each. The sieve does all of them together in almost linear time, for O(n) memory.',
  vs: [['euclid', 'finds the common divisor of two numbers, without any primes']] },
{ id: 'fast-power', n: 'Fast power (repeated squaring)', lv: 2, t: 'O(log n), n = the power', s: 'O(1)', own: OWN.power, ps: [50],
  key: 'Six threes multiplied are three nines multiplied. Pairing the factors halves the power, and an odd one goes into the result.',
  pw: { 50: 'the plain algorithm, with negative powers' },
  ext: [[372, 'Super Pow', 'Medium', 'super-pow', 'the rest version, with the power given digit by digit'], [1922, 'Count Good Numbers', 'Medium', 'count-good-numbers', 'find the formula, then use powerRest; multiply the two rests as BigInt too']],
  first: 'Can the power be negative? Do you want the number itself or only its rest after dividing by m?',
  one: 'Square the base and halve the power.',
  when: 'You need x to a high power, or only the rest of it divided by m, and n multiplications are too many.',
  idea: 'Pair the factors: 3⁶ is 9³, because every two threes make a nine. If the power is odd, one factor has no partner, so we put it into the result: 9³ is 9 · 81¹. Result times x to the power n never changes. At n = 0 the result is the answer.',
  why: 'Each round halves the power, so there are about log n rounds: 30 for a power of a billion. A round makes at most two multiplications. Only the result, the base and the power are stored.',
  steps: ['The power is negative: use 1 / x and make the power positive.', 'Start with result 1.', 'Power is odd: multiply the result by the base.', 'Square the base and halve the power, rounded down.', 'Stop when the power is 0.'],
  more: [{ n: 'The rest of a power divided by m', p: 'Take the rest after each multiplication: the last rest stays the same. BigInt keeps the products exact. Plain numbers are safe only for m up to about 94 million.', fn: 'powerRest',
    code: ['function powerRest(x, n, m) {              // whole numbers, x and n not negative', '  const M = BigInt(m);', '  let base = BigInt(x) % M, result = 1n % M;', '  while (n > 0) {', '    if (n % 2 === 1) result = result * base % M;', '    base = base * base % M;', '    n = Math.floor(n / 2);', '  }', '  return Number(result);', '}'],
    call: (f, d) => f(d.x, d.n, d.m), gen: () => ({ x: rnd(1e9), n: rnd(40), m: 1 + rnd(1.5e9) }), tests: [[{ x: 3, n: 100, m: 7 }, 4], [{ x: 2, n: 10, m: 1000 }, 24], [{ x: 5, n: 0, m: 1 }, 0], [{ x: 2, n: 1000000, m: 1000000007 }, 235042059]], brute: d => Number(BigInt(d.x) ** BigInt(d.n) % BigInt(d.m)), same: DSA.same.exact },
  { n: 'Recursive version', p: 'Shorter, and easy to explain: solve half of the power once and multiply it by itself. It needs O(log n) memory for the calls.', fn: 'powerHalf',
    code: ['function powerHalf(x, n) {', '  if (n === 0) return 1;', '  if (n < 0) return 1 / powerHalf(x, -n);', '  const half = powerHalf(x, Math.floor(n / 2));    // call it once, not twice', '  return n % 2 === 0 ? half * half : half * half * x;', '}'] }],
  bug: { swap: ['if (n < 0) { x = 1 / x; n = -n; }', ''], in: { x: 2, n: -2 }, d: 'x = 2 and n = −2', gives: '1', right: '0.25' },
  trap: 'Forgetting negative powers. The loop never starts, so the result stays 1. Use 1 / x and −n before the loop.',
  say: 'The plain loop needs n multiplications. I square the base and halve the power, so a power of a billion needs only about 30 rounds.',
  vs: [['memoization', 'stores the answers of many questions. Here only one half is needed, so nothing is stored'], ['binary-search', 'also halves in each round, but it throws one half away. Here both halves are equal']] },
{ id: 'xor', n: 'XOR trick', lv: 1, t: 'O(n)', s: 'O(1)', own: OWN.xor, ps: [136, 268],
  key: 'Doing the same flip twice changes nothing. So two equal numbers disappear, and only the one without a partner stays.',
  pw: { 136: 'the plain algorithm', 268: 'make the pairs yourself: each index with its value' },
  ext: [[389, 'Find the Difference', 'Easy', 'find-the-difference', 'the same with letters: XOR their codes'], [260, 'Single Number III', 'Medium', 'single-number-iii', 'two single numbers: split the list by one bit']],
  first: 'Do all others come exactly twice? Do the numbers fit into 32 bits? ^ keeps only 32 bits, so larger ones need BigInt.',
  one: 'Equal numbers cancel each other, so the single one stays.',
  when: 'Every number appears twice except one. Or one number from 0 to n is missing: XOR all indexes and all values.',
  idea: 'XOR flips the bits where the number has a 1. The same number a second time flips them back. The order does not matter, so every pair disappears, wherever its two numbers stand. Only the single number is left.',
  why: 'Each number is read once, and one XOR is one step. All numbers go into one variable, so nothing else is stored.',
  steps: ['Start with 0, because 0 XOR x is x.', 'XOR every number into it.', 'What is left is the single number.'],
  more: [{ n: 'The missing number', p: 'The list holds the numbers 0 to n, but one is missing. Put every index and every value into the XOR. Each number then has a partner, except the missing one.', fn: 'missingNumber',
    code: ['function missingNumber(nums) {', '  let left = nums.length;          // n has no index of its own', '  for (let i = 0; i < nums.length; i++) {', '    left ^= i ^ nums[i];           // an index and its value cancel', '  }', '  return left;', '}'], gen: () => { const n = 1 + rnd(8), gap = rnd(n + 1); return { nums: Array.from({ length: n + 1 }, (_, k) => k).filter(k => k !== gap).sort(() => Math.random() - 0.5) }; }, tests: [[{ nums: [2, 0, 3] }, 1], [{ nums: [0] }, 1], [{ nums: [1] }, 0]], brute: d => { let k = 0; while (d.nums.includes(k)) k++; return k; } }],
  bug: { swap: ['let left = 0;', 'let left = nums[0];'], in: { nums: [6, 4, 6] }, d: 'the list 6, 4, 6', gives: '2', right: '4' },
  trap: 'Starting with the first number and then looping over all of them. The first number then goes in twice and loses its partner. Start with 0.',
  say: 'A set also finds it in O(n) time, but it needs O(n) memory. XOR needs one variable, because pairs cancel.',
  vs: [['boyer-moore', 'finds the value that fills more than half of the list. Here all others come in pairs'], ['cyclic-sort', 'also finds a missing number, but it moves the values to their own index']] },
{ id: 'shuffle', n: 'Fisher–Yates shuffle', lv: 2, t: 'O(n)', s: 'O(1)', own: OWN.shuffle, ps: [],
  key: 'Fill the places from the end. Each place draws from all values that are still open, its own included, so no order is preferred.',
  ext: [[384, 'Shuffle an Array', 'Medium', 'shuffle-an-array', 'the algorithm itself: start here'], [519, 'Random Flip Matrix', 'Medium', 'random-flip-matrix', 'the same swaps, stored in a map because the list is huge'], [710, 'Random Pick with Blacklist', 'Hard', 'random-pick-with-blacklist', 'trains only the move to the end, not the whole shuffle']],
  first: 'May I change the list? If not, I shuffle a copy, and the extra memory is O(n).',
  one: 'From the end, swap each place with a random place that is still open.',
  when: 'You need a fair random order: every possible order must have the same chance. For example, cards or a playlist.',
  idea: 'The last place draws from all n values, the next one from the n − 1 others, and so on. Three values: 3 · 2 · 1 = 6 equal ways, one for each order, so it is fair. Drawing from all 3 each time gives 27 ways: three orders come 5 times, three only 4 times.',
  why: 'Each place needs one random number and one swap, and a finished place is never touched again. The swaps happen inside the list, so no second list is needed.',
  steps: ['Start at the last place.', 'Pick a random index from 0 up to this place, this place included.', 'Swap the two values.', 'Go one place left and repeat.'],
  bug: { swap: ['(i + 1)', 'i'], in: { nums: [1, 2], random: [0.9] }, d: 'the list 1, 2 and the random number 0.9', gives: '[2,1]', right: '[1,2]' },
  trap: 'Leaving out the + 1. Then j is never i, so no value can stay in its place. The list 1, 2 becomes 2, 1 every single time.',
  say: 'Each place picks only from the open places. Picking from all n, or sorting with a random compare function, is unfair: some orders come more often.',
  vs: [['reservoir-sampling', 'picks a few items while they arrive. It does not need the whole list in memory'], ['permutations', 'lists every order. Here you need only one, by chance']] },
{ id: 'reservoir-sampling', n: 'Reservoir sampling', lv: 2, t: 'O(n), n = number of items', s: 'O(1) for one pick, O(m) for m picks', own: OWN.reservoir, ps: [382, 528],
  key: 'Item number k takes over with the chance 1/k. That is exactly what the older ones lose, so all stay equal after every item.',
  go: [382, 398, 528],
  pw: { 382: 'the plain algorithm, on a linked list', 528: 'chance = weight / sum so far. For many picks, running sums are better' },
  ext: [[398, 'Random Pick Index', 'Medium', 'random-pick-index', 'count only the items that match the target']],
  first: 'Do you need one pick or several? And does the length stay unknown? With a known length, one random index is enough.',
  one: 'Keep one pick. Item number k takes over with the chance 1/k.',
  when: 'You choose fairly from a stream or a linked list, and you do not know how many items will come.',
  idea: 'Two items: each is the pick with the chance 1/2. Item 3 takes over with 1/3, so the old pick stays with 2/3. Each older item now has 1/2 · 2/3 = 1/3, the same as item 3. The next item repeats this with 1/4. So all are equal after every item.',
  why: 'Without the length you must look at every item once, with one random number for each. Only the pick and a counter are stored, however many items come.',
  steps: ['Start with no pick and a counter of 0.', 'A new item comes: add 1 to the counter, now k.', 'With the chance 1/k the new item becomes the pick. The first one always does.', 'At the end, return the pick.'],
  more: [{ n: 'Several picks (m) from a stream', p: 'The usual next question. Keep the first m items. Item k draws a place from 0 to k − 1. If that is one of the m places, it moves in there.', fn: 'pickMany',
    code: ['function pickMany(stream, m, random = Math.random) {', '  const picks = [];', '  let seen = 0;', '  for (const item of stream) {', '    seen++;', '    if (picks.length < m) { picks.push(item); continue; }', '    const j = Math.floor(random() * seen);     // 0 to seen − 1', '    if (j < m) picks[j] = item;                // the chance is m / seen', '  }', '  return picks;', '}'],
    call: (f, d) => { let k = 0; return f(d.stream, d.m, () => d.random[k++]); }, gen: () => { const n = rnd(9), m = 1 + rnd(3); return { stream: Array.from({ length: n }, (_, i) => i + 1), m, random: Array.from({ length: n }, () => rnd(100) / 100) }; },
    tests: [[{ stream: [], m: 2, random: [] }, []], [{ stream: [1, 2, 3], m: 2, random: [0.4] }, [1, 3]], [{ stream: [1, 2, 3], m: 2, random: [0.9] }, [1, 2]]],
    brute: d => d.stream.slice(0, d.m).map((x, p) => { for (let k = d.stream.length; k > d.m; k--) if (Math.floor(d.random[k - d.m - 1] * k) === p) return d.stream[k - 1]; return x; }) }],
  bug: { swap: ['1 / seen', '1 / 2'], in: { stream: ['A', 'B', 'C'], random: [0.2, 0.1, 0.4] }, d: 'the stream A, B, C with the random numbers 0.2, 0.1 and 0.4', gives: 'C', right: 'B' },
  trap: 'Using the same chance for every item. With 1/2 each time, the last item wins half of all runs, however long the stream is.',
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
