// Examples: turns one input of a problem and its answer into readable "Input" and "Output" text.
// The answer is F.res from the animation, which check.js proves equal to the shown code and to brute force.
//
//   DSA.example(a, d, F) -> { input: [[name, text], ...], output: text }        most problems
//                        -> { calls: [[call, text or ''], ...] }                class-design problems
//
// SPEC holds what cannot be worked out: better names for short keys, and problems whose stored
// input or answer has another form than the one the problem talks about. Key: the problem number,
// or the animation id for a strategy animation that is not a bank problem (its LeetCode number is tried last).
// No DOM here, so check.js can load it.
(() => {
const INF = 2147483647;   // "no distance yet" in Walls and Gates
const txt = v => {
  if (v === null || v === undefined) return 'null';
  if (Array.isArray(v)) return `[${v.map(txt).join(', ')}]`;
  if (typeof v === 'number') return v === Infinity ? '∞' : v === INF ? 'INF' : Number.isInteger(v) ? String(v) : String(+v.toFixed(5));
  return typeof v === 'string' ? JSON.stringify(v) : String(v);
};
// A long list of lists reads better with one inner list per line.
const wide = v => { const s = txt(v); return s.length > 70 && Array.isArray(v) && v.length > 1 && v.every(Array.isArray) ? `[${v.map(txt).join(',\n ')}]` : s; };
// A grid is written one row per line, with the columns under each other.
const gridText = rows => {
  if (!rows.length || !rows.every(Array.isArray)) return rows.length > 1 ? `[${rows.map(txt).join(',\n ')}]` : txt(rows);
  const cells = rows.map(r => r.map(txt)), width = Math.max(0, ...cells.flat().map(x => x.length));
  return `[${cells.map(r => `[${r.map(x => x.padStart(width)).join(', ')}]`).join(',\n ')}]`;
};
const GRIDS = ['matrix', 'grid', 'board', 'rooms', 'heights', 'maze', 'isConnected', 'triangle'];
const isGrid = (name, v) => GRIDS.includes(name) && Array.isArray(v) && v.length > 0 && (Array.isArray(v[0]) || typeof v[0] === 'string') && (name === 'triangle' || v.every(r => r.length === v[0].length));
const call = (name, args) => `${name}(${args.map(txt).join(', ')})`;

const nums = { a: 'nums' }, intervals = { iv: 'intervals' }, head = { a: 'head' };
const kept = (d, res) => `k = ${res.length}, nums = ${txt(res)}`;   // "return k; the first k places hold the answer"
// { flat: true when a grid name holds plain lists, names: { key: shown name }, input: d => [[name, value], ...], output: (d, res, F) => text, calls: (d, res) => [[call, text], ...] }
const SPEC = {
  1: { names: { a: 'nums', t: 'target' } }, 49: { names: { w: 'strs' } }, 347: { names: nums }, 128: { names: nums }, 239: { names: nums },
  150: { names: { t: 'tokens' } }, 84: { names: { h: 'heights' } }, 875: { names: { p: 'piles' } }, 33: { names: { a: 'nums', x: 'target' } },
  4: { names: { A: 'nums1', B: 'nums2' } }, 206: { names: head }, 21: { names: { a: 'list1', b: 'list2' } }, 19: { names: head }, 23: { names: { ls: 'lists' } },
  143: { names: head }, 92: { names: head }, 82: { names: head }, 61: { names: head }, 86: { names: head }, 148: { names: head }, 2095: { names: head },
  328: { names: head }, 2130: { names: head }, 234: { names: head }, 25: { names: head }, 141: { names: head }, 2: { names: { a: 'l1', b: 'l2' } },
  1046: { names: { st: 'stones' } }, 215: { names: nums }, 78: { names: nums }, 46: { names: nums }, 90: { names: nums },
  39: { names: { c: 'candidates', t: 'target' } }, 40: { names: { c: 'candidates' } }, 200: { names: { g: 'grid' } }, 994: { names: { g: 'grid' } },
  417: { names: { h: 'heights' } }, 210: { names: { n: 'numCourses', pre: 'prerequisites' } }, 207: { names: { n: 'numCourses', pre: 'prerequisites' } },
  684: { names: { e: 'edges' } }, 198: { names: nums }, 322: { names: { c: 'coins', amt: 'amount' } }, 300: { names: nums },
  309: { names: { p: 'prices' } }, 55: { names: nums }, 45: { names: nums },
  134: { names: { g: 'gas', c: 'cost' } }, 57: { names: { iv: 'intervals', nw: 'newInterval' } }, 56: { names: intervals }, 435: { names: intervals },
  252: { names: intervals }, 253: { names: intervals }, 1288: { names: intervals }, 1851: { names: { iv: 'intervals', qs: 'queries' } },
  73: { names: { m: 'matrix' } }, 48: { names: { m: 'matrix' } }, 136: { names: nums }, 191: { names: { x: 'n' } }, 169: { names: nums }, 189: { names: nums },
  274: { names: { c: 'citations' } }, 135: { names: { r: 'ratings' } }, 35: { names: { a: 'nums', x: 'target' } }, 162: { names: nums }, 64: { names: { g: 'grid' } },
  1268: { names: { p: 'products', w: 'searchWord' } }, 448: { names: nums }, 560: { names: nums }, 912: { names: nums }, 179: { names: { a: 'nums' } },
  43: { names: { a: 'num1', b: 'num2' } }, 383: { names: { note: 'ransomNote' } }, 28: { names: { hay: 'haystack' } }, 139: { names: { words: 'wordDict' } },
  127: { names: { begin: 'beginWord', end: 'endWord', list: 'wordList' } }, 433: { names: { start: 'startGene', end: 'endGene' } }, 846: { names: { k: 'groupSize' } },
  605: { names: { bed: 'flowerbed' } }, 735: { names: { a: 'asteroids' } }, 572: { names: { sub: 'subRoot' } }, 872: { names: { a: 'root1', b: 'root2' } },
  112: { names: { target: 'targetSum' } }, 437: { names: { target: 'targetSum' } }, 547: { names: { m: 'isConnected' } }, 1431: { names: { extra: 'extraCandies' } },
  1235: { names: { start: 'startTime', end: 'endTime' } }, 648: { names: { dict: 'dictionary', s: 'sentence' } }, 986: { names: { first: 'firstList', second: 'secondList' } },
  212: { input: d => [['board', d.b.map(r => r.split(''))], ['words', d.w]] }, 374: { names: { pick: 'pick (hidden)' } }, 278: { names: { bad: 'bad (hidden)' } }, 455: { names: { g: 'greed', s: 'cookies' } }, 133: { names: { adj: 'adjList' } },
  841: { flat: true },
  117: { output: (d, res) => txt(res).replace(/"#"/g, '#') },
  // The code returns a count k and leaves the answer in the first k places.
  26: { output: kept }, 27: { output: kept }, 80: { output: kept },
  443: { output: (d, res) => `k = ${res.length}, chars = ${txt(res.split(''))}` },
  // Stored in a shorter form than the problem uses.
  54: { input: d => [['matrix', Array.from({ length: d.r }, (_, i) => Array.from({ length: d.c }, (_, j) => i * d.c + j + 1))]] },
  105: { names: { pre: 'preorder', ino: 'inorder' }, output: d => {
    const at = new Map(d.ino.map((v, i) => [v, i])); let p = 0;
    const build = (lo, hi) => { if (lo > hi) return null; const val = d.pre[p++], m = at.get(val), left = build(lo, m - 1); return { val, left, right: build(m + 1, hi) }; };
    return txt(DSA.tree.to(build(0, d.ino.length - 1)));
  } },
  138: { input: d => [['head [value, index of random]', d.a.map((v, i) => [v, d.rnd[i]])]] },
  160: { input: d => [['listA', d.a.concat(d.common)], ['listB', d.b.concat(d.common)]], output: (d, res) => (res.length ? `the shared node with value ${res[0]}` : 'null (no shared node)') },
  236: { input: d => { const t = buildTree(d.lv).nodes, v = i => t[Math.min(i, t.length - 1)].v; return [['root', d.lv], ['p', v(d.p)], ['q', v(d.q)]]; }, output: (d, res, F) => txt(F.tr.nodes[res].v) },
  297: { output: (d, res) => `serialize → ${txt(res[0])}\ndeserialize → ${txt(res[1])}` },
  427: { output: (d, res) => `${txt(res)}\n(a number is a leaf; a list is a node with top left, top right, bottom left, bottom right)` },
  785: { input: d => [['graph', Array.from({ length: d.n }, (_, i) => d.e.filter(e => e.includes(i)).map(([a, b]) => (a === i ? b : a)))]] },
  // Class design with its own input form.
  208: { calls: (d, res) => d.words.map(w => [call('insert', [w]), '']).concat(d.q.flatMap((w, i) => { const [s, p] = res[i].match(/true|false/g).slice(-2); return [[call('search', [w]), s], [call('startsWith', [w]), p]]; })) },
  295: { calls: (d, res) => d.xs.flatMap((x, i) => [[call('addNum', [x]), ''], ['findMedian()', txt(res[i])]]) },
  380: { calls: (d, res) => { const has = new Set(); return d.ops.map(([m, x]) => { const ok = (m === 'insert') !== has.has(x); if (m === 'insert') has.add(x); else has.delete(x); return [call(m, [x]), txt(ok)]; }).concat([['getRandom()', res.length ? `one of ${res.join(', ')}` : '']]); } },
  // Strategy animations that are not bank problems.
  ngreater: { names: nums }, heapk: { names: nums }, gcd: { names: nums }, countsort: { names: { a: 'arr1', o: 'arr2' } },
  floydll: { names: { a: 'head', pos: 'pos (where the last node points)' }, output: (d, res) => (res < 0 ? 'null (no cycle)' : `the node at index ${res}`) },
  dijk: { names: { e: 'edges (two-way)' }, output: (d, res) => `distances from node 0: ${txt(res)}` },
  diffarr: { names: { u: 'updates' } },
};

DSA.txt = txt; DSA.isGrid = isGrid;
DSA.example = (a, d, F) => {
  const spec = SPEC[a.num] || SPEC[a.id] || SPEC[a.lc] || {}, res = F.res;
  if (spec.calls || d.ops) return { calls: [[`new ${(a.code.join('\n').match(/class (\w+)/) || [])[1]}(${(d.init || []).map(txt).join(', ')})`, '']].concat(spec.calls ? spec.calls(d, res) : d.ops.map(([m, ...args], i) => [call(m, args), res[i] === null ? '' : txt(res[i])])) };
  const names = Object.assign({ lv: 'root' }, spec.names);
  const input = spec.input ? spec.input(d) : Object.keys(d).map(k => [names[k] || k, d[k]]);
  // An answer with the shape of an input grid is a grid too.
  const grid = (n, v) => !spec.flat && isGrid(n, v), like = input.find(([n, v]) => grid(n, v) && Array.isArray(res) && res.length === v.length && res.every((r, i) => r !== null && r.length === v[i].length));
  return { raw: input, out: spec.output ? undefined : res, like: like && like[1], flat: !!spec.flat, input: input.map(([n, v]) => [n, grid(n, v) ? gridText(v) : wide(v)]), output: spec.output ? spec.output(d, res, F) : like ? gridText(res) : wide(res) };
};
// The same as HTML, for the Examples section of a problem page.
DSA.exampleHTML = (ex, pic = '') => {
  if (ex.calls) return `<table class="excalls"><thead><tr><th>Input (calls in order)</th><th>Output</th></tr></thead><tbody>${ex.calls.map(([c, o]) => `<tr><td>${esc(c)}</td><td>${o === '' ? '<span class="muted">–</span>' : esc(o)}</td></tr>`).join('')}</tbody></table>`;
  if (typeof valueHTML !== 'function') { const named = ex.input.map(([n, v]) => `${n} = ${v}`).join('\n'); return `<pre>${esc(named)}</pre><pre class="out">${esc(ex.output)}</pre>`; }   // node: the text only
  const LISTS = /^(head|l1|l2|list1|list2|listA|listB)$/, chain = ex.raw.some(([n]) => LISTS.test(n));
  // Intervals are drawn on one time line, the same scale for input and output.
  const TIME = /^(intervals|firstList|secondList|newInterval)$/, pairs = v => Array.isArray(v) && v.length > 0 && v.length <= 8 && v.every(x => Array.isArray(x) && x.length === 2 && x.every(Number.isFinite) && x[0] <= x[1]);
  const spans = (n, v) => (n === 'newInterval' ? [v] : v), timed = ex.raw.filter(([n, v]) => TIME.test(n) && pairs(spans(n, v))), ends = timed.flatMap(([n, v]) => spans(n, v)).concat(timed.length && pairs(ex.out) ? ex.out : []).flat();
  const line = v => rPanel({ t: 'time', label: '', items: v.map(([a, b]) => ({ a, b, c: '', lab: `${a} – ${b}` })), lo: Math.min(...ends), hi: Math.max(...ends) });
  const box = (n, v, i) => timed.some(t => t[0] === n) ? `<div class="exv"><span class="exn">${esc(n)}</span>${line(spans(n, v))}</div>` : `<div class="exv"><span class="exn">${esc(n)}</span>${valueHTML(v, { grid: !ex.flat && isGrid(n, v), chain: LISTS.test(n), idx: !LISTS.test(n), text: ex.input[i][1] })}</div>`;
  const old = ex.like, res = ex.out, changed = (i, j) => (old && String(old[i][j]) !== String(res[i][j]) ? 'hit' : '');
  const out = timed.length && pairs(res) && ex.input.some(([n]) => n !== 'queries') ? line(res) : res === undefined || typeof res === 'string' ? valueHTML(null, { text: ex.output }) : valueHTML(res, { grid: !!old, cls: changed, chain, text: ex.output });
  return `<div class="exin">${ex.raw.map(([n, v], i) => box(n, v, i)).join('')}${pic}</div><div class="exout"><span class="exn">Output</span>${out}</div>`;
};
// One line each, for the input that the Playground is playing. hide: do not give the answer away in Predict mode.
DSA.exampleLine = (ex, hide) => {
  const flat = s => esc(s.replace(/\n\s*/g, ' ').replace(/\[ +/g, '[').replace(/, +/g, ', ')), secret = '<span class="muted">shown at the end (questions are on)</span>';
  const line = (name, html) => `<div><b>${name}</b><code>${html}</code></div>`;
  if (ex.calls) return line('Input', ex.calls.map(c => esc(c[0])).join('; ')) + line('Output', hide ? secret : ex.calls.filter(c => c[1] !== '').map(c => `${esc(c[0])} → ${esc(c[1])}`).join('; '));
  return line('Input', ex.input.map(([n, v]) => `${esc(n)} = ${flat(v)}`).join(', ')) + line('Output', hide ? secret : flat(ex.output));
};
})();
